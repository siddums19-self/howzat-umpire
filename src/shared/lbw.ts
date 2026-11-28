import { BALL_RADIUS, HALF_STUMP_WIDTH, STUMP_HEIGHT } from './constants';
import {
  BatsmanHand,
  DeliveryParams,
  ImpactZone,
  LbwVerdict,
  PitchingZone,
  SimulationResult,
  WicketZone,
} from './types';

/**
 * Signed lateral coordinate relative to batsman's handedness:
 * positive = leg side, negative = off side.
 */
function toLegSignedX(x: number, hand: BatsmanHand): number {
  return hand === 'right' ? x : -x;
}

export function classifyPitching(
  bounceX: number | null,
  hand: BatsmanHand
): { zone: PitchingZone; margin: number } {
  if (bounceX === null) {
    return { zone: 'full_toss', margin: 1.0 };
  }
  const legX = toLegSignedX(bounceX, hand);
  if (legX > HALF_STUMP_WIDTH) {
    return { zone: 'outside_leg', margin: legX - HALF_STUMP_WIDTH };
  }
  if (legX < -HALF_STUMP_WIDTH) {
    return { zone: 'outside_off', margin: -HALF_STUMP_WIDTH - legX };
  }
  const margin = Math.min(HALF_STUMP_WIDTH - Math.abs(legX));
  return { zone: 'in_line', margin };
}

export function classifyImpact(
  impactX: number,
  hand: BatsmanHand,
  shotOffered: boolean
): { zone: ImpactZone; margin: number } {
  const legX = toLegSignedX(impactX, hand);

  // Clearly outside leg stump
  if (legX >= HALF_STUMP_WIDTH + BALL_RADIUS) {
    return { zone: 'outside_leg', margin: legX - (HALF_STUMP_WIDTH + BALL_RADIUS) };
  }

  // Marginal leg side (< 50% of ball inside stump line)
  if (legX > HALF_STUMP_WIDTH) {
    const margin = Math.min(legX - HALF_STUMP_WIDTH, HALF_STUMP_WIDTH + BALL_RADIUS - legX);
    return { zone: 'umpires_call', margin };
  }

  // Off side
  if (legX < -HALF_STUMP_WIDTH) {
    const offDist = -legX - HALF_STUMP_WIDTH;
    if (offDist >= BALL_RADIUS) {
      return { zone: 'outside_off', margin: offDist - BALL_RADIUS };
    }
    // Less than 50% of ball inside off-stump line
    if (shotOffered) {
      const margin = Math.min(offDist, BALL_RADIUS - offDist);
      return { zone: 'umpires_call', margin };
    }
    // No shot offered: impact outside off does not save the batter
    return { zone: 'outside_off', margin: offDist };
  }

  // Center of ball is within [-HALF_STUMP_WIDTH, HALF_STUMP_WIDTH] -> >= 50% inside
  const margin = HALF_STUMP_WIDTH - Math.abs(legX);
  return { zone: 'in_line', margin };
}

export function classifyWickets(
  stumpsX: number,
  stumpsY: number
): { zone: WicketZone; margin: number } {
  const absX = Math.abs(stumpsX);
  const inX = absX <= HALF_STUMP_WIDTH;
  const inY = stumpsY >= 0 && stumpsY <= STUMP_HEIGHT;

  if (inX && inY) {
    const marginX = HALF_STUMP_WIDTH - absX;
    const marginY = Math.min(stumpsY, STUMP_HEIGHT - stumpsY);
    return { zone: 'hitting', margin: Math.min(marginX, marginY) };
  }

  const dx = Math.max(0, absX - HALF_STUMP_WIDTH);
  const dy = stumpsY < 0 ? -stumpsY : Math.max(0, stumpsY - STUMP_HEIGHT);
  const dist = Math.hypot(dx, dy);

  if (dist < BALL_RADIUS) {
    return { zone: 'umpires_call', margin: Math.min(dist, BALL_RADIUS - dist) };
  }

  return { zone: 'missing', margin: dist - BALL_RADIUS };
}

/**
 * Pure LBW decision engine (Section 5).
 * Evaluates rules in strict order:
 * 1. Bat first -> NOT OUT (pad first then bat is still eligible)
 * 2. Pitching outside leg -> NOT OUT (full toss is fine)
 * 3. Impact outside leg -> NOT OUT; outside off with shot -> NOT OUT; marginal -> Umpire's call
 * 4. Wickets missing -> NOT OUT; <50% hitting -> Umpire's call; >=50% hitting -> continue
 * 5. Result: OUT, NOT_OUT, or UMPIRES_CALL
 */
export function evaluateLBW(sim: SimulationResult, params: DeliveryParams): LbwVerdict {
  const shotOffered = params.shot !== 'no_shot';
  const pitchRes = classifyPitching(sim.bouncePos ? sim.bouncePos.x : null, params.batsmanHand);
  const impactRes = classifyImpact(sim.impactPos.x, params.batsmanHand, shotOffered);
  const wicketRes = classifyWickets(sim.stumpsPos.x, sim.stumpsPos.y);

  const minMargin = Math.min(pitchRes.margin, impactRes.margin, wicketRes.margin);

  // 1. Bat first?
  if (sim.batFirst) {
    return {
      truth: 'NOT_OUT',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: true,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: 'NOT OUT — bat before pad (inside edge)',
      minMargin,
    };
  }

  // 2. Pitching outside leg?
  if (pitchRes.zone === 'outside_leg') {
    return {
      truth: 'NOT_OUT',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: 'NOT OUT — pitched outside leg',
      minMargin,
    };
  }

  // 3. Impact
  if (impactRes.zone === 'outside_leg') {
    return {
      truth: 'NOT_OUT',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: 'NOT OUT — impact outside leg',
      minMargin,
    };
  }

  if (impactRes.zone === 'outside_off' && shotOffered) {
    return {
      truth: 'NOT_OUT',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: 'NOT OUT — impact outside off (shot offered)',
      minMargin,
    };
  }

  // 4. Wickets
  if (wicketRes.zone === 'missing') {
    return {
      truth: 'NOT_OUT',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: 'NOT OUT — missing the stumps',
      minMargin,
    };
  }

  // 5. Umpire's call checks
  if (impactRes.zone === 'umpires_call' || wicketRes.zone === 'umpires_call') {
    const ucPart =
      impactRes.zone === 'umpires_call' && wicketRes.zone === 'umpires_call'
        ? 'impact & wickets'
        : impactRes.zone === 'umpires_call'
          ? 'impact'
          : 'wickets';
    return {
      truth: 'UMPIRES_CALL',
      pitching: pitchRes.zone,
      impact: impactRes.zone,
      wickets: wicketRes.zone,
      batFirst: false,
      batAfterPad: sim.batAfterPad,
      shotOffered,
      reason: `UMPIRE'S CALL — marginal on ${ucPart}`,
      minMargin,
    };
  }

  // OUT!
  // Describe what actually happened (pitching outside off or a full toss is still OUT)
  const pitchText =
    pitchRes.zone === 'full_toss' ? 'full toss' : pitchRes.zone === 'outside_off' ? 'pitched outside off' : 'pitched in line';
  const impactText =
    impactRes.zone === 'outside_off' && !shotOffered ? 'impact outside off (no shot offered)' : 'impact in line';
  const reason = `OUT — ${pitchText}, ${impactText}, hitting stumps`;

  return {
    truth: 'OUT',
    pitching: pitchRes.zone,
    impact: impactRes.zone,
    wickets: wicketRes.zone,
    batFirst: false,
    batAfterPad: sim.batAfterPad,
    shotOffered,
    reason,
    minMargin,
  };
}
