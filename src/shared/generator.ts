import {
  BALL_DIAMETER,
  BALL_RADIUS,
  HALF_STUMP_WIDTH,
  PITCH_LENGTH,
  STUMP_HEIGHT,
  WIDE_CHECK_Z,
  WIDE_LEG_OFFSET,
  WIDE_OFF_OFFSET,
} from './constants';
import { intoBatsmanSign, LENGTH_LABEL, LengthKey, lengthRange, pickLength, pickVariation } from './bowling';
import { evaluateLBW } from './lbw';
import { simulateDelivery } from './physics';
import { hashSeed, mulberry32, pick, randBool, randInt, randRange } from './prng';
import {
  BallAge,
  BatsmanHand,
  BowlerProfile,
  BowlingSide,
  CallMode,
  Conditions,
  DeliveryParams,
  Difficulty,
  LbwTruth,
  LbwVerdict,
  MatchFormat,
  PitchType,
  ShotType,
  SimulationResult,
} from './types';

export const BOWLER_POOL: readonly BowlerProfile[] = [
  { name: 'M. Siddu', arm: 'right', style: 'fast', isSpinner: false },
  { name: 'M. Vance', arm: 'left', style: 'fast', isSpinner: false },
  { name: 'T. Sterling', arm: 'right', style: 'fast_medium', isSpinner: false },
  { name: 'R. Kalyan', arm: 'right', style: 'medium_fast', isSpinner: false },
  { name: 'D. Morales', arm: 'left', style: 'medium_fast', isSpinner: false },
  { name: 'A. Perera', arm: 'right', style: 'off_spin', isSpinner: true },
  { name: 'K. Thorne', arm: 'left', style: 'off_spin', isSpinner: true },
  { name: 'S. Naidoo', arm: 'right', style: 'leg_spin', isSpinner: true },
  { name: 'J. Vance-Kerr', arm: 'left', style: 'leg_spin', isSpinner: true },
];

export interface OverPlan {
  bowler: BowlerProfile;
  initialSide: BowlingSide;
  /** 1-based ball index (2..6) where side switches, or null if no switch */
  switchAtBall: number | null;
  batsmanHand: BatsmanHand;
  /** Per-over outcome balance: shuffled 3 x 'A' / 3 x 'B' and which way round they map */
  balance: ('A' | 'B')[];
  aIsOut: boolean;
  /** Realistic only: the ball (1..6) that is built as an umpire's-call delivery */
  ucBall: number;
}

export function planOver(overSeed: number): OverPlan {
  const rng = mulberry32(overSeed);
  const bowler = pick(rng, BOWLER_POOL);
  const initialSide: BowlingSide = randBool(rng, 0.5) ? 'over' : 'around';
  const switchAtBall = randBool(rng, 0.25) ? randInt(rng, 2, 6) : null;
  const batsmanHand: BatsmanHand = randBool(rng, 0.72) ? 'right' : 'left';
  // Outcome balance across the over (drawn after the fields above so they are unchanged)
  const balance: ('A' | 'B')[] = ['A', 'A', 'A', 'B', 'B', 'B'];
  for (let i = balance.length - 1; i > 0; i--) {
    const j = randInt(rng, 0, i);
    [balance[i], balance[j]] = [balance[j], balance[i]];
  }
  const aIsOut = randBool(rng, 0.5);
  const ucBall = randInt(rng, 1, 6);
  return { bowler, initialSide, switchAtBall, batsmanHand, balance, aIsOut, ucBall };
}

/**
 * Target verdict for ball `ballInOver` (1..6) so OUT / NOT OUT are balanced within
 * every over (guessing never pays). Realistic overs contain one umpire's-call ball.
 */
export function targetForBall(plan: OverPlan, ballInOver: number, difficulty: Difficulty): LbwTruth {
  const idx = Math.min(6, Math.max(1, ballInOver)) - 1;
  if (difficulty === 'realistic' && ballInOver === plan.ucBall) return 'UMPIRES_CALL';
  const sym = plan.balance[idx];
  return (sym === 'A') === plan.aIsOut ? 'OUT' : 'NOT_OUT';
}

function getPitchPhysics(
  pitch: PitchType,
  isSpinner: boolean,
  rng: () => number,
  testDay?: 1 | 2 | 3 | 4 | 5
) {
  let base;
  switch (pitch) {
    case 'green':
      base = {
        restitution: randRange(rng, 0.5, 0.57),
        paceRetention: randRange(rng, 0.88, 0.93),
        seamMax: isSpinner ? 0.2 : 1.55,
        spinMult: 0.55,
      };
      break;
    case 'dusty':
      base = {
        // low and occasionally uneven
        restitution: randRange(rng, 0.42, 0.5) - (randBool(rng, 0.12) ? 0.08 : 0),
        paceRetention: randRange(rng, 0.78, 0.86),
        seamMax: isSpinner ? 0.25 : 0.6,
        spinMult: 1.35,
      };
      break;
    case 'bouncy':
      base = {
        restitution: randRange(rng, 0.64, 0.72),
        paceRetention: randRange(rng, 0.90, 0.95),
        seamMax: isSpinner ? 0.12 : 0.7,
        spinMult: 0.75,
      };
      break;
    case 'flat':
    default:
      base = {
        restitution: randRange(rng, 0.5, 0.55),
        paceRetention: randRange(rng, 0.86, 0.91),
        seamMax: isSpinner ? 0.1 : 0.35,
        spinMult: 0.7,
      };
      break;
  }

  // Test match pitch wear by day (1 = fresh/live, 3-5 = progressive spin & lower bounce)
  if (testDay === 1) {
    base.seamMax *= 1.25;
    base.spinMult *= 0.65;
    base.restitution += 0.02;
  } else if (testDay === 2) {
    base.spinMult *= 0.85;
  } else if (testDay === 3) {
    base.spinMult *= 1.25;
    base.seamMax *= 0.9;
  } else if (testDay === 4) {
    base.spinMult *= 1.48;
    base.seamMax *= 0.8;
    base.restitution -= 0.02;
  } else if (testDay === 5) {
    base.spinMult *= 1.65;
    base.seamMax *= 0.68;
    base.restitution -= 0.03;
    if (pitch === 'dusty' || pitch === 'flat') {
      base.paceRetention -= 0.02;
    }
  }

  base.restitution = Math.max(0.34, Math.min(0.76, base.restitution));
  base.paceRetention = Math.max(0.72, Math.min(0.96, base.paceRetention));
  return base;
}

function getSwingAccel(
  conditions: Conditions,
  format: MatchFormat,
  pitch: PitchType,
  isSpinner: boolean,
  rng: () => number,
  difficulty: Difficulty = 'easy',
  ballAge?: BallAge,
  testDay?: 1 | 2 | 3 | 4 | 5
): { swingAccel: number; lateSwingFactor: number } {
  if (isSpinner) return { swingAccel: 0, lateSwingFactor: 0 };

  let baseMax = 1.0;
  if (conditions === 'overcast') baseMax = 1.9;
  else if (conditions === 'night') baseMax = 1.35;
  // Realistic: visibly bigger, condition-driven movement (overcast hoops, day swings a little)
  if (difficulty === 'realistic') baseMax *= conditions === 'overcast' ? 1.75 : conditions === 'night' ? 1.6 : 1.45;

  const formatMult = format === 'test' ? 1.15 : 0.85;
  const effectiveAge: BallAge = ballAge ?? (testDay === 1 ? 'new' : 'semi');
  const ageSwingMult = effectiveAge === 'new' ? 1.35 : effectiveAge === 'old' ? 0.32 : 0.9;
  const ageLateBonus = effectiveAge === 'new' ? 0.12 : effectiveAge === 'old' ? -0.1 : 0;
  const daySwingMult = testDay === 5 && pitch === 'flat' ? 0.65 : 1.0;

  const rawLate =
    format === 'test'
      ? pitch === 'dusty' || pitch === 'flat'
        ? randBool(rng, 0.25)
          ? 0.5
          : 0.25
        : 0.25
      : 0.12;
  const lateSwingFactor = Math.max(0.05, rawLate + ageLateBonus);

  const dir = randBool(rng, 0.5) ? 1 : -1;
  const maxSwing = baseMax * formatMult * ageSwingMult * daySwingMult;
  return {
    swingAccel: dir * randRange(rng, Math.min(0.15, maxSwing * 0.4), Math.max(0.2, maxSwing)),
    lateSwingFactor,
  };
}

function getSpinParams(
  bowler: BowlerProfile,
  batsmanHand: BatsmanHand,
  pitchMult: number,
  rng: () => number
): { spinDeviation: number; driftAccel: number; spinRpm: number } {
  if (!bowler.isSpinner) {
    return { spinDeviation: 0, driftAccel: 0, spinRpm: randRange(rng, 900, 1400) };
  }

  let turnSign = 1;
  if (bowler.arm === 'right') {
    turnSign = bowler.style === 'off_spin' ? 1 : -1;
  } else {
    turnSign = bowler.style === 'off_spin' ? -1 : 1;
  }
  if (batsmanHand === 'left') turnSign *= -1;

  const isSkidder = randBool(rng, 0.14);
  const mag = isSkidder ? randRange(rng, 0.15, 0.4) : randRange(rng, 0.75, 1.85) * pitchMult;
  const spinDeviation = turnSign * mag;
  const driftAccel = -turnSign * randRange(rng, 0.08, 0.28);
  const spinRpm = randRange(rng, 1800, 2600);

  return { spinDeviation, driftAccel, spinRpm };
}

function getReleaseX(arm: 'right' | 'left', side: BowlingSide, rng: () => number): number {
  // Delivered from wide on the crease: well clear of the stumps and the umpire.
  const mag = side === 'over' ? randRange(rng, 0.55, 0.72) : randRange(rng, 0.68, 0.88);
  const sign = arm === 'right' ? (side === 'over' ? -1 : 1) : side === 'over' ? 1 : -1;
  return sign * mag;
}

export interface GeneratedDelivery {
  params: DeliveryParams;
  simulation: SimulationResult;
  verdict: LbwVerdict;
}

export function generateDelivery(options: {
  seed: number;
  bowler: BowlerProfile;
  bowlingSide: BowlingSide;
  batsmanHand: BatsmanHand;
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  difficulty: Difficulty;
  forcedTarget?: LbwTruth;
  callMode?: CallMode;
  tighterCalls?: boolean;
  testDay?: 1 | 2 | 3 | 4 | 5;
  ballAge?: BallAge;
}): GeneratedDelivery {
  const {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    forcedTarget,
    callMode = 'lbw_only',
    tighterCalls = false,
    testDay,
    ballAge,
  } = options;

  const rng = mulberry32(seed);
  const legSign = batsmanHand === 'right' ? 1 : -1;

  let missesBody = false;
  let isWide = false;
  let wideUmpiresCall = false;
  if (callMode === 'lbw_wides') {
    const extraRng = mulberry32(hashSeed(seed, 777));
    const r = extraRng();
    if (r < 0.13) {
      missesBody = true;
      isWide = true;
    } else if (r < 0.22) {
      missesBody = true;
      isWide = false;
      if (difficulty === 'realistic' && extraRng() < 0.25) {
        wideUmpiresCall = true;
      }
    }
  }

  // 1. Pick target outcome (~50% OUT, ~50% NOT OUT; 17% Umpire's Call in Realistic)
  let targetTruth: LbwTruth;
  if (forcedTarget && forcedTarget !== 'WIDE' && forcedTarget !== 'FAIR') {
    targetTruth = forcedTarget;
  } else if (difficulty === 'realistic' && randBool(rng, 0.17)) {
    targetTruth = 'UMPIRES_CALL';
  } else {
    targetTruth = randBool(rng, 0.5) ? 'OUT' : 'NOT_OUT';
  }

  return solveForTarget({
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    targetTruth,
    legSign,
    attempt: 0,
    missesBody,
    isWide,
    wideUmpiresCall,
    tighterCalls,
    testDay,
    ballAge,
  });
}

function solveForTarget(ctx: {
  seed: number;
  bowler: BowlerProfile;
  bowlingSide: BowlingSide;
  batsmanHand: BatsmanHand;
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  difficulty: Difficulty;
  targetTruth: LbwTruth;
  legSign: number;
  attempt: number;
  missesBody: boolean;
  isWide: boolean;
  wideUmpiresCall: boolean;
  tighterCalls?: boolean;
  testDay?: 1 | 2 | 3 | 4 | 5;
  ballAge?: BallAge;
}): GeneratedDelivery {
  const {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    conditions,
    pitch,
    format,
    difficulty,
    targetTruth,
    legSign,
    attempt,
    missesBody,
    isWide,
    wideUmpiresCall,
    tighterCalls = false,
    testDay,
    ballAge,
  } = ctx;

  const rng = mulberry32(hashSeed(seed, attempt + 1));

  type NotOutReason =
    | 'missing_off'
    | 'missing_leg'
    | 'missing_high'
    | 'outside_leg_pitch'
    | 'outside_off_impact'
    | 'bat_first';

  let notOutReason: NotOutReason = 'missing_off';
  if (targetTruth === 'NOT_OUT') {
    const r = rng();
    if (r < 0.24) notOutReason = 'missing_off';
    else if (r < 0.44) notOutReason = 'missing_leg';
    else if (r < 0.66) notOutReason = 'missing_high';
    else if (r < 0.84) notOutReason = 'outside_leg_pitch';
    else notOutReason = 'outside_off_impact';
  }

  // Delivery type for this bowler (stock ~80%, specials ~20%) and the length bowled
  const variation = pickVariation(bowler, rng, difficulty);
  let lengthKey: LengthKey = variation.length ?? pickLength(bowler.isSpinner, rng, difficulty);
  if (notOutReason === 'missing_high') lengthKey = bowler.isSpinner ? 'back_of_length' : rng() < 0.5 ? 'back_of_length' : 'short';
  else if (lengthKey === 'short' && (targetTruth !== 'NOT_OUT')) lengthKey = 'back_of_length';

  // The batsman's shot suits the length (synced across difficulties and independent of verdict)
  const frontShots: ShotType[] = bowler.isSpinner
    ? ['forward_defence', 'sweep_miss', 'slog_sweep_miss', 'reverse_sweep_miss', 'flick_miss', 'drive_miss', 'no_shot']
    : ['forward_defence', 'drive_miss', 'flick_miss', 'no_shot'];
  const goodShots: ShotType[] = bowler.isSpinner
    ? ['forward_defence', 'back_defence', 'sweep_miss', 'slog_sweep_miss', 'reverse_sweep_miss', 'flick_miss', 'no_shot']
    : ['forward_defence', 'back_defence', 'flick_miss', 'pull_miss', 'no_shot'];
  const backShots: ShotType[] = bowler.isSpinner
    ? ['back_defence', 'flick_miss', 'no_shot']
    : ['back_defence', 'pull_miss', 'flick_miss', 'no_shot'];
  let shot: ShotType = pick(
    rng,
    lengthKey === 'yorker' ? backShots : lengthKey === 'full' ? frontShots : lengthKey === 'good' ? goodShots : backShots
  );
  if (notOutReason === 'outside_off_impact' && shot === 'no_shot') {
    shot = 'forward_defence';
  }

  const baseKmh =
    bowler.style === 'fast'
      ? randRange(rng, 138, 150)
      : bowler.style === 'fast_medium'
        ? randRange(rng, 130, 140)
        : bowler.style === 'medium_fast'
          ? randRange(rng, 120, 132)
          : randRange(rng, 78, 95);
  // spinners' quicker balls stay within the spinner range (78-95 km/h)
  const speedKmh = bowler.isSpinner
    ? Math.min(94, Math.max(78.5, baseKmh * variation.speedMult))
    : baseKmh * variation.speedMult;
  const speedMs = speedKmh / 3.6;
  const intoSign = intoBatsmanSign(batsmanHand);

  // retries progressively tame the movement so the target verdict stays reachable
  const damp = attempt >= 6 ? 0.35 : attempt >= 2 ? 0.65 : 1.0;
  const pitchPhys = getPitchPhysics(pitch, bowler.isSpinner, rng, testDay);
  pitchPhys.restitution += variation.bounceDelta;
  pitchPhys.paceRetention = Math.min(0.97, pitchPhys.paceRetention + variation.paceRetentionDelta);
  const swingRaw = getSwingAccel(
    conditions,
    format,
    pitch,
    bowler.isSpinner,
    rng,
    difficulty,
    ballAge,
    testDay
  );
  let swingAccel = swingRaw.swingAccel * variation.swingMult * damp;
  if (variation.swingDir) swingAccel = Math.abs(swingAccel) * variation.swingDir * intoSign;
  const lateSwingFactor = variation.lateSwing ?? swingRaw.lateSwingFactor;
  const realistic = difficulty === 'realistic';
  let { spinDeviation, driftAccel, spinRpm } = getSpinParams(
    bowler,
    batsmanHand,
    pitchPhys.spinMult,
    rng
  );
  if (realistic) {
    spinDeviation *= 1.3;
  }
  if (testDay && testDay >= 4) {
    driftAccel *= testDay === 5 ? 1.15 : 1.08;
  }
  const maxTurn = testDay !== undefined && testDay >= 4 ? 2.75 : 2.35;
  spinDeviation = Math.max(-maxTurn, Math.min(maxTurn, spinDeviation * variation.turnMult * damp));
  driftAccel = Math.max(-0.22, Math.min(0.22, driftAccel * variation.driftMult * damp));
  const ageSeamMult = ballAge === 'new' ? 1.15 : ballAge === 'old' ? 0.72 : 1.0;
  let seamDeviation = bowler.isSpinner
    ? 0
    : (randBool(rng, 0.5) ? 1 : -1) * randRange(rng, 0.05, pitchPhys.seamMax * (realistic ? 1.5 : 1) * ageSeamMult) * damp;
  seamDeviation *= variation.seamMult;
  if (variation.seamDir && !bowler.isSpinner) seamDeviation = Math.abs(seamDeviation) * variation.seamDir * intoSign;

  const releasePos = {
    x: getReleaseX(bowler.arm, bowlingSide, rng),
    y: randRange(rng, 1.94, 2.12),
    z: PITCH_LENGTH - 1.05,
  };

  let padZ =
    shot === 'forward_defence' ||
    shot === 'drive_miss' ||
    shot === 'sweep_miss' ||
    shot === 'slog_sweep_miss' ||
    shot === 'reverse_sweep_miss'
      ? randRange(rng, 1.65, 2.05)
      : shot === 'flick_miss'
        ? randRange(rng, 1.45, 1.75)
        : randRange(rng, 1.15, 1.5);

  const marginPad = difficulty === 'easy' ? BALL_DIAMETER + 0.025 : 0.025;

  // Target stumps plane (z=0) and bounceZ
  let targetStumpsX = 0;
  let wideLineX: number | undefined;
  // Length: pitching distance from the stumps for the chosen bucket, kept in front of the pad
  const [lenLo, lenHi] = lengthRange(lengthKey, bowler.isSpinner);
  let targetBounceZ = randRange(rng, lenLo, lenHi);
  if (targetBounceZ < padZ + 0.22) padZ = Math.max(1.05, targetBounceZ - 0.22);
  const isFullToss =
    realistic &&
    !missesBody &&
    !(targetTruth === 'NOT_OUT' && notOutReason === 'outside_leg_pitch') &&
    attempt < 4 &&
    randBool(rng, 0.10);
  if (isFullToss && bowler.isSpinner && notOutReason === 'missing_high') {
    notOutReason = randBool(rng, 0.5) ? 'missing_off' : 'missing_leg';
  }
  if (isFullToss) {
    targetBounceZ = -0.8;
    padZ = Math.min(padZ, 1.45);
    if (!bowler.isSpinner) {
      // Sweeping late inswing full toss (e.g. Bumrah to Pope)
      swingAccel = intoSign * randRange(rng, 2.2, 3.6) * damp;
    }
  }

  const bailClipUc = realistic && !missesBody && targetTruth === 'UMPIRES_CALL' && randBool(rng, tighterCalls ? 0.42 : 0.35);
  const bailClipOut = realistic && !missesBody && targetTruth === 'OUT' && randBool(rng, tighterCalls ? 0.28 : 0.22);

  if (missesBody) {
    // Keep wide/fair checks on the off side so deliveries never pass through the batsman's leg-side pads
    const offSide = true;
    const baseLine = WIDE_OFF_OFFSET;
    wideLineX = -legSign * WIDE_OFF_OFFSET;
    const tight = randBool(rng, 0.8);
    let offset: number;
    if (wideUmpiresCall) {
      // Clipping the wide line: Umpire's Call (either WIDE or FAIR is correct)
      offset = baseLine + randRange(rng, -0.015, 0.015);
    } else if (offSide) {
      // Off-side: mostly close to the 0.89m wide guideline (not obvious)
      offset = isWide
        ? baseLine + (tight ? randRange(rng, 0.03, 0.11) : randRange(rng, 0.12, 0.22))
        : baseLine - (tight ? randRange(rng, 0.03, 0.11) : randRange(rng, 0.12, 0.22));
    } else {
      // Leg-side: just outside leg stump (0.22m boundary; fair grazes 0.13-0.19m, wide is 0.25-0.34m)
      offset = isWide
        ? baseLine + (tight ? randRange(rng, 0.03, 0.09) : randRange(rng, 0.09, 0.14))
        : baseLine - (tight ? randRange(rng, 0.03, 0.08) : randRange(rng, 0.07, 0.10));
    }
    targetStumpsX = offSide ? -legSign * offset : legSign * offset;
    shot = 'no_shot';
  } else if (targetTruth === 'OUT') {
    const maxStumpX = difficulty === 'easy' ? HALF_STUMP_WIDTH * 0.55 : HALF_STUMP_WIDTH * 0.92;
    targetStumpsX = randRange(rng, -maxStumpX, maxStumpX);
  } else if (targetTruth === 'UMPIRES_CALL') {
    if (bailClipUc) {
      targetStumpsX = randRange(rng, -HALF_STUMP_WIDTH * 0.75, HALF_STUMP_WIDTH * 0.75);
    } else {
      const side = randBool(rng, 0.5) ? 1 : -1;
      targetStumpsX = side * (HALF_STUMP_WIDTH + randRange(rng, 0.008, BALL_RADIUS * 0.7));
    }
  } else {
    switch (notOutReason) {
      case 'missing_off':
        targetStumpsX = -legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad, HALF_STUMP_WIDTH + marginPad + (realistic ? (tighterCalls ? 0.055 : 0.09) : 0.14));
        break;
      case 'missing_leg':
        targetStumpsX = legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad, HALF_STUMP_WIDTH + marginPad + (realistic ? (tighterCalls ? 0.055 : 0.09) : 0.14));
        break;
      case 'missing_high':
        targetStumpsX = randRange(rng, -0.08, 0.08);
        break;
      case 'outside_leg_pitch':
        targetStumpsX = legSign * randRange(rng, 0.08, tighterCalls ? 0.15 : 0.22);
        break;
      case 'outside_off_impact':
        targetStumpsX = -legSign * randRange(rng, HALF_STUMP_WIDTH + marginPad + (tighterCalls ? 0.01 : 0.03), HALF_STUMP_WIDTH + marginPad + (tighterCalls ? 0.08 : 0.15));
        break;
    }
  }

  const batFirst = false;
  const batAfterPad = false;
  const hasEdge = false;
  const edgeDeflection = hasEdge
    ? {
        x: (randBool(rng, 0.5) ? 1 : -1) * (difficulty === 'easy' ? 0.9 : 0.35),
        y: difficulty === 'easy' ? 0.35 : 0.12,
        z: 0.4,
      }
    : { x: 0, y: 0, z: 0 };

  const totalFlightTime = releasePos.z / speedMs;
  let vx = (targetStumpsX - releasePos.x) / totalFlightTime;
  const vz = -speedMs;

  const computeVyForBounceZ = (bZ: number) => {
    const tB = Math.max(0.15, (releasePos.z - bZ) / speedMs);
    return -(releasePos.y - BALL_RADIUS) / tB - 0.5 * 9.81 * tB;
  };

  const computeVyForFullToss = (targetY: number) => {
    const tF = totalFlightTime * 1.12;
    return (targetY - releasePos.y) / tF + 0.5 * 9.81 * tF;
  };

  let vy = isFullToss
    ? computeVyForFullToss(notOutReason === 'missing_high' && targetTruth === 'NOT_OUT' ? 0.78 : 0.36)
    : computeVyForBounceZ(targetBounceZ);

  let params: DeliveryParams = {
    seed,
    bowler,
    bowlingSide,
    batsmanHand,
    shot,
    conditions,
    pitch,
    format,
    difficulty,
    releasePos,
    releaseVel: { x: vx, y: vy, z: vz },
    swingAccel,
    lateSwingFactor,
    seamDeviation,
    spinDeviation,
    driftAccel,
    spinRpm,
    restitution: pitchPhys.restitution,
    paceRetention: pitchPhys.paceRetention,
    padTarget: { x: targetStumpsX, y: 0.35, z: padZ },
    batFirst,
    batAfterPad,
    hasEdge,
    edgeDeflection,
    appealIntensity: missesBody ? rng() * 0.2 : rng(),
    variation: variation.name,
    missesBody,
    isWide,
    wideLineX,
  };

  let sim = simulateDelivery(params);

  // Pre-solve so the ball really pitches at the chosen length (drag makes the simple
  // ballistic estimate pitch short) and roughly at the target line.
  if (targetBounceZ > 1) {
    for (let k = 0; k < 8; k++) {
      if (!sim.bouncePos) {
        vy -= 0.4;
      } else {
        const errZ = targetBounceZ - sim.bouncePos.z;
        if (Math.abs(errZ) < 0.05) break;
        vy -= errZ * 0.22;
      }
      vx += ((targetStumpsX - sim.stumpsPos.x) / totalFlightTime) * 0.6;
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  } else if (isFullToss) {
    const desiredPadY = notOutReason === 'missing_high' && targetTruth === 'NOT_OUT' ? 0.78 : 0.42;
    for (let k = 0; k < 10; k++) {
      if (sim.bouncePos !== null) {
        vy += 0.8;
      } else {
        const errPadY = desiredPadY - sim.impactPos.y;
        if (Math.abs(errPadY) < 0.04) break;
        vy += Math.max(-0.6, Math.min(0.6, errPadY * 1.1));
      }
      vx += ((targetStumpsX - sim.stumpsPos.x) / totalFlightTime) * 0.6;
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  }

  // Iterative solver: converge stumpsPos.x -> targetStumpsX and stumpsPos.y -> targetStumpsY
  // Keep the bowled length: take the height this length naturally reaches at the
  // stumps, only nudging it into the band the target verdict needs.
  const natH = sim.stumpsPos.y;
  const highMin = STUMP_HEIGHT + BALL_RADIUS + (difficulty === 'easy' ? BALL_DIAMETER + 0.04 : 0.06);
  const lowBand: [number, number] = isFullToss
    ? [0.22, STUMP_HEIGHT * 0.86]
    : difficulty === 'easy'
      ? [0.14, STUMP_HEIGHT * 0.72]
      : [0.1, STUMP_HEIGHT * 0.86];
  const highMax = STUMP_HEIGHT + BALL_RADIUS + 0.04;
  const targetStumpsY = bailClipUc && !isFullToss
    ? STUMP_HEIGHT + randRange(rng, 0.006, BALL_RADIUS * 0.72)
    : bailClipOut && !isFullToss
      ? STUMP_HEIGHT - randRange(rng, 0.012, 0.055)
      : notOutReason === 'missing_high' && targetTruth === 'NOT_OUT'
        ? isFullToss
          ? Math.min(highMax, Math.max(natH, highMin))
          : Math.max(natH, highMin)
        : Math.min(Math.max(natH, lowBand[0]), lowBand[1]);

  for (let iter = 0; iter < 12; iter++) {
    const errX = targetStumpsX - sim.stumpsPos.x;
    const errY = targetStumpsY - sim.stumpsPos.y;
    if ((!isFullToss || sim.bouncePos === null) && Math.abs(errX) < 0.008 && Math.abs(errY) < 0.025) break;

    vx += (errX / totalFlightTime) * 0.75;

    if (sim.bouncePos !== null) {
      if (isFullToss) {
        // Keep full toss airborne past the pad
        vy += 0.8;
      } else {
        const maxAllowedBounceZ = bowler.isSpinner ? 5.6 : 9.6;
        if (sim.bouncePos.z > maxAllowedBounceZ) {
          // Never let height adjustment pull the bounce point back near the bowler
          vy += Math.min(0.8, (sim.bouncePos.z - targetBounceZ) * 0.22);
        } else {
          // Bounced: to lower stumpsPos.y, bounce closer to stumps -> vy less negative
          const deltaVy = Math.max(-0.55, Math.min(0.55, errY * 1.1));
          vy -= deltaVy;
        }
      }
    } else {
      // Full toss: gently adjust without overshooting into a bounce
      vy += Math.max(-0.4, Math.min(0.4, errY * 0.9));
    }

    params = {
      ...params,
      releaseVel: { x: vx, y: vy, z: vz },
      padTarget: { x: sim.impactPos.x, y: sim.impactPos.y, z: padZ },
    };
    sim = simulateDelivery(params);
  }

  // Ensure outside_leg_pitch actually bounces outside leg (LBW deliveries only)
  if (!missesBody && targetTruth === 'NOT_OUT' && notOutReason === 'outside_leg_pitch') {
    const desiredBounceX = legSign * (HALF_STUMP_WIDTH + marginPad + 0.05);
    if (sim.bouncePos && sim.bouncePos.x * legSign <= HALF_STUMP_WIDTH + 0.01) {
      vx += (desiredBounceX - sim.bouncePos.x) / Math.max(0.2, sim.bounceTime || 0.35);
      params = { ...params, releaseVel: { x: vx, y: vy, z: vz } };
      sim = simulateDelivery(params);
    }
  }

  let verdict = evaluateLBW(sim, params);

  if (missesBody) {
    // Evaluate wide/fair slightly behind the popping crease (z = WIDE_CHECK_Z = 1.0m)
    let wideCheckX = sim.stumpsPos.x;
    for (let i = 1; i < sim.samples.length; i++) {
      const a = sim.samples[i - 1].pos;
      const b = sim.samples[i].pos;
      if (a.z >= WIDE_CHECK_Z && b.z <= WIDE_CHECK_Z) {
        const denom = a.z - b.z;
        const alpha = denom > 1e-6 ? (a.z - WIDE_CHECK_Z) / denom : 0;
        wideCheckX = a.x + alpha * (b.x - a.x);
        break;
      }
    }
    const actualOffSide = wideCheckX * legSign <= 0;
    wideLineX = actualOffSide ? -legSign * WIDE_OFF_OFFSET : legSign * WIDE_LEG_OFFSET;
    const boundary = actualOffSide ? WIDE_OFF_OFFSET : WIDE_LEG_OFFSET;
    const dist = Math.abs(wideCheckX);
    const actualUc = wideUmpiresCall && Math.abs(dist - boundary) <= 0.025;
    const actualWide = !actualUc && dist > boundary;
    verdict = {
      truth: actualUc ? 'UMPIRES_CALL' : actualWide ? 'WIDE' : 'FAIR',
      pitching: 'outside_off',
      impact: 'outside_off',
      wickets: 'missing',
      batFirst: false,
      batAfterPad: false,
      shotOffered: false,
      reason: actualUc
        ? "UMPIRE'S CALL — ball clipped the wide line"
        : actualWide
          ? 'WIDE — ball passed outside the wide guideline'
          : 'FAIR DELIVERY — ball passed inside the wide guideline',
      minMargin: actualUc ? 0.01 : 0.15,
      missesBody: true,
      isWide: actualWide,
      wideLineX,
    };
  } else {
    const tooShortBounce =
      !isFullToss &&
      sim.bouncePos !== null &&
      sim.bouncePos.z > (bowler.isSpinner ? 6.0 : 10.2);
    // If the achieved verdict doesn't match targetTruth (or a full toss bounced / ball bounced near bowler), retry cleanly
    if ((verdict.truth !== targetTruth || (isFullToss && sim.bouncePos !== null) || tooShortBounce) && attempt < 12) {
      return solveForTarget({ ...ctx, attempt: attempt + 1 });
    }
    verdict = {
      ...verdict,
      missesBody: false,
      isWide: false,
    };
  }

  // Label the length actually bowled (after solving)
  let lengthLabel = 'Full toss';
  if (sim.bouncePos) {
    const d = sim.bouncePos.z;
    const keys: LengthKey[] = ['yorker', 'full', 'good', 'back_of_length', 'short'];
    lengthLabel = LENGTH_LABEL.short;
    for (const k of keys) {
      if (d <= lengthRange(k, bowler.isSpinner)[1]) {
        lengthLabel = LENGTH_LABEL[k];
        break;
      }
    }
  }
  params = { ...params, lengthLabel };
  return { params, simulation: sim, verdict };
}
