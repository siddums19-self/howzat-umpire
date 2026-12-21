export type Conditions = 'day' | 'night' | 'overcast';
export type PitchType = 'green' | 'dusty' | 'bouncy' | 'flat';
export type MatchFormat = 'test' | 'limited';
export type Difficulty = 'easy' | 'realistic';
export type CameraView = 'fpv' | 'broadcast' | 'keeper';
export type CallMode = 'lbw_only' | 'lbw_wides';
export type BallAge = 'new' | 'semi' | 'old';

export type BowlerArm = 'right' | 'left';
/** fast | fast-medium | seam (medium-fast) | finger spin | wrist spin */
export type BowlerStyle = 'fast' | 'fast_medium' | 'medium_fast' | 'off_spin' | 'leg_spin';
export type BowlingSide = 'over' | 'around';
export type BatsmanHand = 'right' | 'left';

export type ShotType =
  | 'forward_defence'
  | 'back_defence'
  | 'flick_miss'
  | 'drive_miss'
  | 'sweep_miss'
  | 'slog_sweep_miss'
  | 'reverse_sweep_miss'
  | 'pull_miss'
  | 'no_shot';

export type PitchingZone = 'in_line' | 'outside_off' | 'outside_leg' | 'full_toss';
export type ImpactZone = 'in_line' | 'outside_off' | 'outside_leg' | 'umpires_call';
export type WicketZone = 'hitting' | 'missing' | 'umpires_call';
export type LbwTruth = 'OUT' | 'NOT_OUT' | 'UMPIRES_CALL' | 'WIDE' | 'FAIR';
export type UmpireDecision = 'OUT' | 'NOT_OUT' | 'WIDE' | 'FAIR';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface BowlerProfile {
  name: string;
  arm: BowlerArm;
  style: BowlerStyle;
  isSpinner: boolean;
}

export interface DeliveryParams {
  seed: number;
  bowler: BowlerProfile;
  bowlingSide: BowlingSide;
  batsmanHand: BatsmanHand;
  shot: ShotType;
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  difficulty: Difficulty;
  /** Release position in world coordinates */
  releasePos: Vec3;
  /** Initial velocity vector in m/s */
  releaseVel: Vec3;
  /** Lateral swing acceleration factor (pacers) */
  swingAccel: number;
  /** Late swing multiplier near batsman */
  lateSwingFactor: number;
  /** Seam deviation impulse on bounce (m/s lateral) */
  seamDeviation: number;
  /** Spin turn impulse on bounce (m/s lateral) */
  spinDeviation: number;
  /** Magnus drift acceleration in air for spinners */
  driftAccel: number;
  /** Spin revolutions per second for visual rotation */
  spinRpm: number;
  /** Bounce restitution coefficient */
  restitution: number;
  /** Pace retention factor on bounce (0..1) */
  paceRetention: number;
  /** Pad target position where the ball strikes the batsman's pad */
  padTarget: Vec3;
  /** Whether the ball hits the bat before the pad */
  batFirst: boolean;
  /** Whether the ball hits the bat after the pad */
  batAfterPad: boolean;
  /** Whether there is a faint edge deflection */
  hasEdge: boolean;
  /** Edge deflection velocity delta */
  edgeDeflection: Vec3;
  /** Appeal intensity 0..1 (uncorrelated or very weakly correlated with truth) */
  appealIntensity: number;
  /** Delivery type, e.g. "Off-break", "Doosra", "Leg-cutter" */
  variation?: string;
  /** Length bucket, e.g. "Good length" */
  lengthLabel?: string;
  /** True when the ball misses the batsman's body and passes to the keeper (Wide or Fair check) */
  missesBody?: boolean;
  /** True when the ball is bowled outside the wide guideline */
  isWide?: boolean;
  /** X coordinate of the relevant wide guideline */
  wideLineX?: number;
}

export interface TrajectorySample {
  t: number;
  pos: Vec3;
  vel: Vec3;
}

export interface SimulationResult {
  samples: TrajectorySample[];
  /** Natural path without swing/seam/spin (for replay dotted line) */
  naturalSamples: TrajectorySample[];
  /** Predicted path from pad impact to stumps plane (z=0) */
  predictedSamples: TrajectorySample[];
  bouncePos: Vec3 | null;
  bounceTime: number | null;
  impactPos: Vec3;
  impactTime: number;
  /** Time when ball is declared dead (0.6-1.0s after impact once speed < threshold) */
  ballDeadTime: number;
  /** Position where ball crosses stumps plane (z=0) in predicted path */
  stumpsPos: Vec3;
  /** Whether ball hits bat before pad */
  batFirst: boolean;
  /** Whether ball hits bat after pad */
  batAfterPad: boolean;
}

export interface LbwVerdict {
  truth: LbwTruth;
  pitching: PitchingZone;
  impact: ImpactZone;
  wickets: WicketZone;
  batFirst: boolean;
  batAfterPad: boolean;
  shotOffered: boolean;
  /** Human-readable reason, e.g. "NOT OUT — pitched outside leg" */
  reason: string;
  /** Minimum distance in metres from any boundary (for Easy mode / DRS obviousness) */
  minMargin: number;
  /** True when the ball missed the batsman's body (Wide vs Fair) */
  missesBody?: boolean;
  /** True when the ball passed outside the wide guideline */
  isWide?: boolean;
  /** X coordinate of the relevant wide guideline */
  wideLineX?: number;
}

export interface MatchSettings {
  conditions: Conditions;
  pitch: PitchType;
  format: MatchFormat;
  overs: 1 | 3 | 5;
  difficulty: Difficulty;
  camera: CameraView;
  callMode?: CallMode;
  streakMode?: boolean;
  testDay?: 1 | 2 | 3 | 4 | 5;
  ballAge?: BallAge;
}
