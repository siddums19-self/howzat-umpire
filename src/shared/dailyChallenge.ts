import { hashSeed, mulberry32 } from './prng';
import { BallAge, CallMode, CameraView, Conditions, MatchFormat, PitchType } from './types';

export type DailyGoalType = 'points' | 'streak' | 'correct' | 'fastCalls';
export type DailyBowlerFilter = 'all' | 'spin' | 'seam';

export interface DailyChallengeSpec {
  dateKey: string;
  seed: number;
  title: string;
  description: string;
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  callMode: CallMode;
  bowlerFilter: DailyBowlerFilter;
  streakMode: boolean;
  /** Max legal balls (for non-streak challenges) */
  maxBalls: number;
  /** Optional custom decision timer override (e.g. 1.5s blitz) */
  decisionLimitSec?: number;
  /** For streak challenges: false = no DRS lives, true = DRS lives from ball 1 */
  drsLivesEnabled?: boolean;
  /** Optional locked camera view (hides view switcher in HUD) */
  cameraLock?: CameraView;
  /** Optional max wrong calls allowed before immediate fail */
  maxWrong?: number;
  /** Optional Test Match Day (1-5) for pitch wear */
  testDay?: 1 | 2 | 3 | 4 | 5;
  /** Optional ball age (new = extra swing/seam, old = low swing) */
  ballAge?: BallAge;
  /** Optional bowler arm filter */
  bowlerArmFilter?: 'left' | 'right';
  /** If true, any overturned DRS fails the challenge immediately */
  failOnOverturnedDrs?: boolean;
  goalType: DailyGoalType;
  goalValue: number;
}

/** Returns current calendar date key (YYYY-MM-DD) in IST (UTC+5:30). */
export function getIstDateKey(now: Date = new Date()): string {
  const istMs = now.getTime() + 5.5 * 3600_000;
  return new Date(istMs).toISOString().slice(0, 10);
}

/** Returns the previous calendar date key (YYYY-MM-DD) before `dateKey`. */
export function prevIstDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d - 1));
  return utc.toISOString().slice(0, 10);
}

/** Formats an ISO timestamp as `h:mm AM/PM` in IST. */
export function formatIstTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const ist = new Date(d.getTime() + 5.5 * 3600_000);
  let h = ist.getUTCHours();
  const m = String(ist.getUTCMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

function dateKeyToSeed(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick<T>(rng: () => number, items: T[]): T {
  return items[Math.floor(rng() * items.length)];
}

export function getDailyChallenge(dateKey: string = getIstDateKey()): DailyChallengeSpec {
  const baseSeed = dateKeyToSeed(dateKey);
  const rng = mulberry32(hashSeed(baseSeed, 99));

  const builders: Array<() => Omit<DailyChallengeSpec, 'dateKey' | 'seed'>> = [
    () => {
      const balls = pick(rng, [12, 15]);
      const pts = balls === 12 ? pick(rng, [50, 55, 60]) : pick(rng, [65, 70, 75]);
      const day = pick(rng, [4, 5] as const);
      return {
        title: 'Spin Trap',
        description: `Score ${pts}+ pts in ${balls} balls on a Day ${day} Dusty pitch (Old ball · Spinners only · Max 2 wrong)`,
        conditions: 'night',
        pitch: 'dusty',
        format: 'test',
        callMode: 'lbw_wides',
        bowlerFilter: 'spin',
        streakMode: false,
        maxBalls: balls,
        maxWrong: 2,
        testDay: day,
        ballAge: 'old',
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [10, 12, 14]);
      return {
        title: 'Seam Sudden Death',
        description: `Reach a Streak of ${target} on a Day 1 Green pitch (New ball · Overcast · Seamers only · No lives)`,
        conditions: 'overcast',
        pitch: 'green',
        format: 'test',
        callMode: 'lbw_only',
        bowlerFilter: 'seam',
        streakMode: true,
        maxBalls: 30,
        drsLivesEnabled: false,
        testDay: 1,
        ballAge: 'new',
        goalType: 'streak',
        goalValue: target,
      };
    },
    () => {
      const pts = pick(rng, [40, 45, 50]);
      return {
        title: '1.5-Second Blitz',
        description: `Score ${pts}+ pts in 12 balls with a 1.5s timer from Ball 1 (Bouncy · Day)`,
        conditions: 'day',
        pitch: 'bouncy',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        decisionLimitSec: 1.5,
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [13, 15, 17]);
      return {
        title: 'DRS Lifeline',
        description: `Reach a Streak of ${target} on a Flat pitch with DRS Lives unlocked from Ball 1`,
        conditions: 'day',
        pitch: 'flat',
        format: 'test',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: true,
        maxBalls: 30,
        drsLivesEnabled: true,
        goalType: 'streak',
        goalValue: target,
      };
    },
    () => ({
      title: 'Perfect Over',
      description: 'Judge all 6 balls correctly in 1 Over (Overcast · Green · 0 mistakes)',
      conditions: 'overcast',
      pitch: 'green',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 6,
      maxWrong: 0,
      goalType: 'correct',
      goalValue: 6,
    }),
    () => {
      const balls = pick(rng, [15, 18]);
      const pts = balls === 15 ? pick(rng, [65, 70]) : pick(rng, [75, 80, 85]);
      return {
        title: 'Night Eagle Eye',
        description: `Score ${pts}+ pts in ${balls} balls under floodlights (Bouncy · Night · LBW & Wides)`,
        conditions: 'night',
        pitch: 'bouncy',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: balls,
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const pts = pick(rng, [50, 55, 60]);
      return {
        title: "Keeper's Eye",
        description: `Score ${pts}+ pts in 12 balls locked to Keeper View (Dusty · Spinners only · Max 2 wrong)`,
        conditions: 'day',
        pitch: 'dusty',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'spin',
        streakMode: false,
        maxBalls: 12,
        cameraLock: 'keeper',
        maxWrong: 2,
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const maxW = pick(rng, [1, 2]);
      return {
        title: 'Broadcast Booth',
        description: `Get ${12 - maxW}+ correct in 12 balls locked to Broadcast View (Bouncy · Max ${maxW} wrong)`,
        conditions: 'day',
        pitch: 'bouncy',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        cameraLock: 'broadcast',
        maxWrong: maxW,
        goalType: 'correct',
        goalValue: 12 - maxW,
      };
    },
    () => {
      const target = pick(rng, [10, 12]);
      return {
        title: "Umpire's Stand",
        description: `Reach a Streak of ${target} locked to Umpire FPV (Day 1 Green · New ball · No lives)`,
        conditions: 'day',
        pitch: 'green',
        format: 'test',
        callMode: 'lbw_only',
        bowlerFilter: 'seam',
        streakMode: true,
        maxBalls: 30,
        cameraLock: 'fpv',
        drsLivesEnabled: false,
        testDay: 1,
        ballAge: 'new',
        goalType: 'streak',
        goalValue: target,
      };
    },
    () => {
      const pts = pick(rng, [45, 50, 55]);
      return {
        title: 'TV Umpire Blitz',
        description: `Score ${pts}+ pts in 12 balls with a 2.0s timer in Broadcast View (Flat · Night)`,
        conditions: 'night',
        pitch: 'flat',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        decisionLimitSec: 2.0,
        cameraLock: 'broadcast',
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [11, 13, 15]);
      const day = pick(rng, [4, 5] as const);
      return {
        title: "Keeper's Stump Mic",
        description: `Reach a Streak of ${target} in Keeper View on Day ${day} Dusty pitch (Old ball · Spinners · DRS Lives from Ball 1)`,
        conditions: 'overcast',
        pitch: 'dusty',
        format: 'test',
        callMode: 'lbw_only',
        bowlerFilter: 'spin',
        streakMode: true,
        maxBalls: 30,
        cameraLock: 'keeper',
        drsLivesEnabled: true,
        testDay: day,
        ballAge: 'old',
        goalType: 'streak',
        goalValue: target,
      };
    },
    () => ({
      title: 'Deadeye 1.5',
      description: 'Get 8+ correct in 9 balls with a 1.5s timer in Umpire FPV (Flat · Seamers · Max 1 wrong)',
      conditions: 'day',
      pitch: 'flat',
      format: 'limited',
      callMode: 'lbw_only',
      bowlerFilter: 'seam',
      streakMode: false,
      maxBalls: 9,
      decisionLimitSec: 1.5,
      cameraLock: 'fpv',
      maxWrong: 1,
      goalType: 'correct',
      goalValue: 8,
    }),
    () => {
      const maxW = pick(rng, [1, 2]);
      return {
        title: 'Floodlight Survival',
        description: `Get ${12 - maxW}+ correct in 12 balls under lights (Green · Night · Max ${maxW} wrong)`,
        conditions: 'night',
        pitch: 'green',
        format: 'test',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        maxWrong: maxW,
        goalType: 'correct',
        goalValue: 12 - maxW,
      };
    },
    () => {
      const balls = pick(rng, [12, 15]);
      const pts = balls === 12 ? pick(rng, [55, 60]) : pick(rng, [70, 75]);
      return {
        title: 'Bouncer Barrage',
        description: `Score ${pts}+ pts in ${balls} balls vs Seamers on a Bouncy pitch (Overcast · Max 2 wrong)`,
        conditions: 'overcast',
        pitch: 'bouncy',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'seam',
        streakMode: false,
        maxBalls: balls,
        maxWrong: 2,
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [12, 14, 16]);
      const day = pick(rng, [3, 4] as const);
      return {
        title: 'Floodlight Lifeline',
        description: `Reach a Streak of ${target} on Day ${day} Dusty pitch at Night (2.0s timer · DRS Lives from Ball 1)`,
        conditions: 'night',
        pitch: 'dusty',
        format: 'test',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: true,
        maxBalls: 30,
        decisionLimitSec: 2.0,
        drsLivesEnabled: true,
        testDay: day,
        ballAge: 'semi',
        goalType: 'streak',
        goalValue: target,
      };
    },
    () => {
      const pts = pick(rng, [50, 55, 60]);
      return {
        title: 'Day 5 Flat Grind',
        description: `Score ${pts}+ pts in 12 balls on a Day 5 Flat pitch (Old ball · Very little swing · Max 2 wrong)`,
        conditions: 'day',
        pitch: 'flat',
        format: 'test',
        callMode: 'lbw_only',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        maxWrong: 2,
        testDay: 5,
        ballAge: 'old',
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [7, 8]);
      return {
        title: 'Reflex Gauntlet',
        description: `Make ${target}+ Fast Calls (<= 1.5s) in 12 balls (Bouncy · Day · LBW & Wides)`,
        conditions: 'day',
        pitch: 'bouncy',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 12,
        goalType: 'fastCalls',
        goalValue: target,
      };
    },
    () => {
      const pts = pick(rng, [22, 24, 26]);
      return {
        title: 'Super Over Shootout',
        description: `Score ${pts}+ pts in 1 Over (6 balls) with a 1.5s timer & 0 mistakes (Day 1 Green · New ball)`,
        conditions: 'overcast',
        pitch: 'green',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        streakMode: false,
        maxBalls: 6,
        decisionLimitSec: 1.5,
        maxWrong: 0,
        testDay: 1,
        ballAge: 'new',
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => ({
      title: 'No-Mercy DRS',
      description: 'Get 10+ correct in 12 balls on a Day 3 Dusty pitch — any overturned DRS fails immediately',
      conditions: 'day',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 12,
      testDay: 3,
      ballAge: 'semi',
      failOnOverturnedDrs: true,
      goalType: 'correct',
      goalValue: 10,
    }),
    () => {
      const pts = pick(rng, [50, 55, 60]);
      return {
        title: 'Left-Arm Rough',
        description: `Score ${pts}+ pts in 12 balls vs Left-Arm bowlers on Day 5 Dusty pitch (Old ball · Max 2 wrong)`,
        conditions: 'day',
        pitch: 'dusty',
        format: 'test',
        callMode: 'lbw_wides',
        bowlerFilter: 'all',
        bowlerArmFilter: 'left',
        streakMode: false,
        maxBalls: 12,
        maxWrong: 2,
        testDay: 5,
        ballAge: 'old',
        goalType: 'points',
        goalValue: pts,
      };
    },
    () => {
      const target = pick(rng, [6, 7]);
      return {
        title: 'Keeper Reflex Blitz',
        description: `Make ${target}+ Fast Calls (<= 1.5s) in 10 balls locked to Keeper View (Max 2 wrong)`,
        conditions: 'night',
        pitch: 'dusty',
        format: 'limited',
        callMode: 'lbw_wides',
        bowlerFilter: 'spin',
        streakMode: false,
        maxBalls: 10,
        cameraLock: 'keeper',
        maxWrong: 2,
        goalType: 'fastCalls',
        goalValue: target,
      };
    },
    () => ({
      title: 'Broadcast Zero-Error',
      description: 'Judge all 9 balls correctly in Broadcast View (Day 2 Flat · 0 wrong · No overturned DRS)',
      conditions: 'day',
      pitch: 'flat',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 9,
      cameraLock: 'broadcast',
      maxWrong: 0,
      testDay: 2,
      ballAge: 'semi',
      failOnOverturnedDrs: true,
      goalType: 'correct',
      goalValue: 9,
    }),
  ];

  // 18 elite hand-picked showcase challenges for 5th, 10th, 15th, 20th, 25th, 30th (non-regularly picked)
  const handpickedBuilders: Array<() => Omit<DailyChallengeSpec, 'dateKey' | 'seed'>> = [
    builders[17], // Super Over Shootout
    builders[19], // Left-Arm Rough
    builders[16], // Reflex Gauntlet
    builders[18], // No-Mercy DRS
    builders[20], // Keeper Reflex Blitz
    builders[21], // Broadcast Zero-Error
    () => ({
      title: 'Ashes Morning Session',
      description: 'Reach a Streak of 14 on Day 1 Green pitch (New ball · Overcast · Umpire FPV · No lives)',
      conditions: 'overcast',
      pitch: 'green',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'seam',
      streakMode: true,
      maxBalls: 30,
      cameraLock: 'fpv',
      drsLivesEnabled: false,
      testDay: 1,
      ballAge: 'new',
      goalType: 'streak',
      goalValue: 14,
    }),
    () => ({
      title: 'Day 5 Rank Turner',
      description: 'Get 11+ correct in 12 balls on Day 5 Dusty pitch (Old ball · Spinners · Keeper View · Max 1 wrong)',
      conditions: 'day',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'spin',
      streakMode: false,
      maxBalls: 12,
      cameraLock: 'keeper',
      maxWrong: 1,
      testDay: 5,
      ballAge: 'old',
      goalType: 'correct',
      goalValue: 11,
    }),
    () => ({
      title: 'Lightning TV Umpire',
      description: 'Make 8+ Fast Calls (<= 1.5s) in 12 balls in Broadcast View (Night · LBW & Wides · Max 2 wrong)',
      conditions: 'night',
      pitch: 'bouncy',
      format: 'limited',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 12,
      cameraLock: 'broadcast',
      maxWrong: 2,
      goalType: 'fastCalls',
      goalValue: 8,
    }),
    () => ({
      title: 'Right-Arm Swing Clinic',
      description: 'Score 60+ pts in 12 balls vs Right-Arm Seamers (Day 1 Green · New ball · Overcast · Max 2 wrong)',
      conditions: 'overcast',
      pitch: 'green',
      format: 'test',
      callMode: 'lbw_wides',
      bowlerFilter: 'seam',
      bowlerArmFilter: 'right',
      streakMode: false,
      maxBalls: 12,
      maxWrong: 2,
      testDay: 1,
      ballAge: 'new',
      goalType: 'points',
      goalValue: 60,
    }),
    () => ({
      title: 'Midnight Sudden Death',
      description: 'Reach a Streak of 15 at Night with 1.5s timer & no DRS Lives (Bouncy · All bowlers)',
      conditions: 'night',
      pitch: 'bouncy',
      format: 'limited',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: true,
      maxBalls: 30,
      decisionLimitSec: 1.5,
      drsLivesEnabled: false,
      goalType: 'streak',
      goalValue: 15,
    }),
    () => ({
      title: 'DRS Lifeline Marathon',
      description: 'Reach a Streak of 18 on Day 4 Dusty pitch with DRS Lives from Ball 1 (Old ball · No overturned DRS)',
      conditions: 'day',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: true,
      maxBalls: 30,
      drsLivesEnabled: true,
      failOnOverturnedDrs: true,
      testDay: 4,
      ballAge: 'old',
      goalType: 'streak',
      goalValue: 18,
    }),
    () => ({
      title: 'Left-Arm Spin Trap',
      description: 'Get 10+ correct in 12 balls vs Left-Arm Spinners on Day 5 Dusty (Old ball · Keeper View)',
      conditions: 'overcast',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_only',
      bowlerFilter: 'spin',
      bowlerArmFilter: 'left',
      streakMode: false,
      maxBalls: 12,
      cameraLock: 'keeper',
      maxWrong: 2,
      testDay: 5,
      ballAge: 'old',
      goalType: 'correct',
      goalValue: 10,
    }),
    () => ({
      title: 'Zero-Tolerance Over',
      description: 'Score 28+ pts in 6 balls with 1.5s timer, 0 mistakes & no overturned DRS (Umpire FPV)',
      conditions: 'night',
      pitch: 'bouncy',
      format: 'limited',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 6,
      decisionLimitSec: 1.5,
      cameraLock: 'fpv',
      maxWrong: 0,
      failOnOverturnedDrs: true,
      goalType: 'points',
      goalValue: 28,
    }),
    () => ({
      title: 'Bouncy Fortress',
      description: 'Score 75+ pts in 15 balls on a Day 2 Bouncy pitch (Semi ball · Seamers · Max 2 wrong)',
      conditions: 'day',
      pitch: 'bouncy',
      format: 'test',
      callMode: 'lbw_wides',
      bowlerFilter: 'seam',
      streakMode: false,
      maxBalls: 15,
      maxWrong: 2,
      testDay: 2,
      ballAge: 'semi',
      goalType: 'points',
      goalValue: 75,
    }),
    () => ({
      title: 'Pure Instincts',
      description: 'Make 9+ Fast Calls (<= 1.5s) in 12 balls in Umpire FPV (Day 3 Flat · Semi ball)',
      conditions: 'day',
      pitch: 'flat',
      format: 'limited',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 12,
      cameraLock: 'fpv',
      testDay: 3,
      ballAge: 'semi',
      goalType: 'fastCalls',
      goalValue: 9,
    }),
    () => ({
      title: 'Keeper Night Watch',
      description: 'Score 65+ pts in 15 balls locked to Keeper View at Night (Spinners · Day 4 Dusty · Old ball)',
      conditions: 'night',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_wides',
      bowlerFilter: 'spin',
      streakMode: false,
      maxBalls: 15,
      cameraLock: 'keeper',
      maxWrong: 2,
      testDay: 4,
      ballAge: 'old',
      goalType: 'points',
      goalValue: 65,
    }),
    () => ({
      title: 'Grand Finale Gauntlet',
      description: 'Get 14+ correct in 15 balls in Broadcast View (Day 5 Dusty · Old ball · Max 1 wrong · No overturned DRS)',
      conditions: 'overcast',
      pitch: 'dusty',
      format: 'test',
      callMode: 'lbw_wides',
      bowlerFilter: 'all',
      streakMode: false,
      maxBalls: 15,
      cameraLock: 'broadcast',
      maxWrong: 1,
      failOnOverturnedDrs: true,
      testDay: 5,
      ballAge: 'old',
      goalType: 'correct',
      goalValue: 14,
    }),
  ];

  // Hand-picked showcase challenges on the 5th, 10th, 15th, 20th, 25th, and 30th (non-regularly chosen)
  const dayOfMonth = Number(dateKey.slice(8, 10));
  const isHandpickedDay = dayOfMonth % 5 === 0 && dayOfMonth >= 5 && dayOfMonth <= 30;
  const hpRng = mulberry32(hashSeed(baseSeed, 555));

  const chosenBuilder = isHandpickedDay
    ? handpickedBuilders[Math.floor(hpRng() * handpickedBuilders.length)]
    : builders[Math.floor(rng() * builders.length)];
  return {
    dateKey,
    seed: hashSeed(baseSeed, 12345),
    ...chosenBuilder(),
  };
}
