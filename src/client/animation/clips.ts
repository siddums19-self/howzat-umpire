import { ShotType } from '@shared/types';
import { C, Clip, J, lerpPose, makePose, mirrorPose, Pose, POSE_SIZE, smoothstep, variant } from './Pose';

/*
 * Authored poses & clips.
 *
 * Frames (all right-handed / right-arm; left variants are mirrored at runtime):
 *  - Batsman: root yawed so local +Z faces the OFF side, +X points at the bowler.
 *  - Bowler / non-striker / keeper / fielders: local +Z is the direction they face/run.
 */

// ---------------------------------------------------------------------------
// BATSMAN
// ---------------------------------------------------------------------------
export const BAT_STANCE = makePose({
  legIK: 1,
  armIK: 1,
  hipsPos: [-0.01, 0.885, -0.02],
  hips: [0.14, 0.18, 0],
  spine: [0.16, 0.06, 0.02],
  chest: [0.1, 0.06, 0],
  neck: [0.06, 0.55, 0],
  head: [0.14, 0.72, -0.05],
  footL: [0.24, 0, 0.04, 0.35],
  footR: [-0.23, 0, 0.0, 0.08],
  batGrip: [0.0, 0.84, 0.29],
  batTip: [-0.1, -0.95, -0.04],
  batFace: [1, 0, 0.15],
  poleL: [0.9, -0.5, -0.1],
  poleR: [-0.5, -0.9, 0.3],
});

export const BAT_READY = variant(BAT_STANCE, {
  hipsPos: [-0.04, 0.875, 0.0],
  hips: [0.15, 0.22, 0],
  spine: [0.15, 0.06, 0.02],
  chest: [0.08, 0.07, 0],
  neck: [0.04, 0.55, 0],
  head: [0.14, 0.68, -0.05],
  footR: [-0.3, 0, 0.07, 0.05],
  footL: [0.21, 0, 0.07, 0.35],
  batGrip: [-0.1, 1.06, 0.25],
  batTip: [-0.4, 0.86, 0.2],
  batFace: [0.15, -0.35, 1],
  poleL: [0.8, -0.2, -0.4],
  poleR: [-0.6, -0.8, 0.2],
});

const FRONT_FOOT_BASE = {
  footR: [-0.3, 0, 0.06, 0.05] as [number, number, number, number],
};

const IMPACT: Record<ShotType, Pose> = {
  forward_defence: variant(BAT_STANCE, {
    ...FRONT_FOOT_BASE,
    hipsPos: [0.3, 0.8, 0.05],
    hips: [0.15, 0.6, 0],
    spine: [0.32, 0.12, 0],
    chest: [0.16, 0.12, 0],
    neck: [0.15, 0.3, 0],
    head: [0.36, 0.33, -0.04],
    footL: [0.8, 0, 0.14, 0.6],
    batGrip: [0.84, 0.84, 0.3],
    batTip: [-0.12, -1, -0.02],
    batFace: [1, -0.25, -0.1],
    poleL: [0.8, 0.5, -0.4],
    poleR: [-0.1, -1, 0.5],
  }),
  back_defence: variant(BAT_STANCE, {
    hipsPos: [-0.14, 0.92, 0.13],
    hips: [0.08, 0.38, 0],
    spine: [0.1, 0.1, 0],
    chest: [0.06, 0.08, 0],
    neck: [0.1, 0.45, 0],
    head: [0.34, 0.55, -0.03],
    footR: [-0.4, 0, 0.2, 0.15],
    footL: [0.16, 0, 0.16, 0.45],
    batGrip: [0.22, 1.02, 0.36],
    batTip: [0.06, -1, -0.06],
    batFace: [1, -0.1, -0.15],
    poleL: [0.6, 0.8, -0.2],
    poleR: [-0.3, -1, 0.5],
  }),
  flick_miss: variant(BAT_STANCE, {
    ...FRONT_FOOT_BASE,
    hipsPos: [0.28, 0.8, 0.08],
    hips: [0.16, 0.45, 0],
    spine: [0.26, 0.18, -0.04],
    chest: [0.14, 0.16, -0.03],
    neck: [0.1, 0.2, 0],
    head: [0.34, 0.28, 0],
    footL: [0.72, 0, 0.14, 0.55],
    footR: [-0.28, 0, 0.08, 0.1],
    batGrip: [0.64, 0.84, 0.14],
    batTip: [0.42, -0.42, -0.68],
    batFace: [0.35, -0.25, -0.9],
    poleL: [0.75, 0.45, -0.5],
    poleR: [-0.15, -0.95, 0.45],
  }),
  drive_miss: variant(BAT_STANCE, {
    ...FRONT_FOOT_BASE,
    hipsPos: [0.36, 0.78, 0.07],
    hips: [0.18, 0.55, 0],
    spine: [0.35, 0.1, 0],
    chest: [0.15, 0.1, 0],
    neck: [0.15, 0.35, 0],
    head: [0.38, 0.35, -0.03],
    footL: [0.9, 0, 0.18, 0.65],
    batGrip: [0.86, 0.86, 0.42],
    batTip: [0.35, -0.92, 0.15],
    batFace: [0.9, 0, 0.4],
    poleL: [0.8, 0.5, -0.3],
    poleR: [-0.1, -1, 0.5],
  }),
  sweep_miss: variant(BAT_STANCE, {
    hipsPos: [0.16, 0.48, 0.12],
    hips: [0.38, 0.42, 0],
    spine: [0.42, 0.12, -0.04],
    chest: [0.18, 0.1, -0.04],
    neck: [0.1, 0.3, 0],
    head: [0.28, 0.42, 0],
    footL: [0.78, 0, 0.18, 0.58],
    footR: [-0.34, 0.02, 0.04, 0.08],
    batGrip: [0.58, 0.58, 0.14],
    batTip: [0.65, -0.22, -0.72],
    batFace: [0.4, -0.88, -0.2],
    poleL: [0.82, 0.55, -0.35],
    poleR: [0, -0.95, 0.45],
  }),
  slog_sweep_miss: variant(BAT_STANCE, {
    hipsPos: [0.2, 0.46, 0.14],
    hips: [0.42, 0.52, 0],
    spine: [0.38, 0.16, -0.06],
    chest: [0.16, 0.14, -0.04],
    neck: [0.08, 0.25, 0],
    head: [0.26, 0.36, 0],
    footL: [0.82, 0, 0.2, 0.62],
    footR: [-0.36, 0.02, 0.06, 0.12],
    batGrip: [0.58, 0.72, 0.12],
    batTip: [0.58, 0.22, -0.78],
    batFace: [0.4, -0.1, -0.9],
    poleL: [0.78, 0.6, -0.35],
    poleR: [-0.1, -0.9, 0.5],
  }),
  reverse_sweep_miss: variant(BAT_STANCE, {
    hipsPos: [0.14, 0.5, 0.1],
    hips: [0.36, 0.32, 0],
    spine: [0.38, -0.12, 0.04],
    chest: [0.18, -0.14, 0.04],
    neck: [0.1, 0.45, 0],
    head: [0.28, 0.58, 0],
    footL: [0.74, 0, 0.14, 0.52],
    footR: [-0.34, 0.02, 0.04, 0.08],
    batGrip: [0.56, 0.62, 0.18],
    batTip: [0.52, -0.14, 0.84],
    batFace: [0.42, -0.82, 0.38],
    poleL: [0.65, 0.45, 0.45],
    poleR: [-0.35, -0.9, -0.25],
  }),
  pull_miss: variant(BAT_STANCE, {
    hipsPos: [-0.14, 0.88, 0.12],
    hips: [0.08, 0.52, 0],
    spine: [0.1, 0.22, -0.04],
    chest: [0.06, 0.18, -0.03],
    neck: [0.06, 0.24, 0],
    head: [0.26, 0.32, 0],
    footR: [-0.36, 0, 0.16, 0.18],
    footL: [0.26, 0, 0.08, 0.65],
    batGrip: [0.26, 1.06, 0.12],
    batTip: [0.54, 0.06, -0.84],
    batFace: [0.35, -0.45, -0.82],
    poleL: [0.75, 0.4, -0.5],
    poleR: [-0.2, -0.85, 0.45],
  }),
  no_shot: variant(BAT_STANCE, {
    ...FRONT_FOOT_BASE,
    hipsPos: [0.28, 0.82, 0.04],
    hips: [0.12, 0.55, 0],
    spine: [0.22, 0.12, 0],
    chest: [0.1, 0.1, 0],
    neck: [0.12, 0.35, 0],
    head: [0.3, 0.4, -0.03],
    footL: [0.78, 0, 0.12, 0.55],
    batGrip: [0.05, 1.42, 0.24],
    batTip: [-0.55, 0.75, 0.12],
    batFace: [0, 0.2, 1],
    poleL: [0.5, -0.6, 0.5],
    poleR: [-0.6, -0.6, 0.4],
  }),
};

const FOLLOW: Partial<Record<ShotType, Pose>> = {
  flick_miss: variant(IMPACT.flick_miss, {
    hips: [0.12, 0.62, 0],
    spine: [0.2, 0.22, -0.04],
    chest: [0.1, 0.2, -0.03],
    batGrip: [0.58, 1.12, -0.04],
    batTip: [0.52, 0.12, -0.84],
    batFace: [-0.25, -0.3, -0.92],
  }),
  drive_miss: variant(IMPACT.drive_miss, {
    hips: [0.12, 0.75, 0],
    spine: [0.2, 0.25, 0],
    chest: [0.05, 0.1, 0],
    batGrip: [0.6, 1.5, 0.22],
    batTip: [-0.3, 0.85, -0.35],
    batFace: [-0.5, 0, 1],
    poleL: [0.3, 1, 0],
    poleR: [0, -0.5, 1],
  }),
  sweep_miss: variant(IMPACT.sweep_miss, {
    hips: [0.35, 0.56, 0],
    spine: [0.36, 0.18, -0.05],
    batGrip: [0.54, 0.68, -0.02],
    batTip: [-0.08, -0.05, -0.99],
    batFace: [0.2, -0.92, -0.3],
  }),
  slog_sweep_miss: variant(IMPACT.slog_sweep_miss, {
    hips: [0.32, 0.62, 0],
    spine: [0.24, 0.22, -0.06],
    chest: [0.08, 0.2, -0.04],
    batGrip: [0.46, 1.1, -0.04],
    batTip: [-0.42, 0.62, -0.66],
    batFace: [-0.3, -0.3, -0.9],
  }),
  reverse_sweep_miss: variant(IMPACT.reverse_sweep_miss, {
    hips: [0.34, 0.22, 0],
    spine: [0.34, -0.22, 0.04],
    chest: [0.16, -0.22, 0.04],
    batGrip: [0.52, 0.7, 0.24],
    batTip: [0.05, 0.1, 0.99],
    batFace: [0.25, -0.85, 0.45],
  }),
  pull_miss: variant(IMPACT.pull_miss, {
    hips: [0.08, 0.66, 0],
    spine: [0.12, 0.26, -0.04],
    chest: [0.06, 0.24, -0.03],
    batGrip: [0.22, 1.14, -0.04],
    batTip: [-0.36, 0.25, -0.9],
    batFace: [-0.25, -0.35, -0.9],
  }),
};

export const FRONT_FOOT_SHOTS: ShotType[] = [
  'forward_defence',
  'flick_miss',
  'drive_miss',
  'sweep_miss',
  'slog_sweep_miss',
  'reverse_sweep_miss',
  'no_shot',
];

export const BACK_FOOT_SHOTS: ShotType[] = ['back_defence', 'pull_miss'];

export function isBackFootShot(shot: ShotType): boolean {
  return BACK_FOOT_SHOTS.includes(shot);
}

/** Shots played with a horizontal or closed-face cross-bat swing. */
export const CROSS_BAT_SHOTS: ShotType[] = [
  'flick_miss',
  'sweep_miss',
  'slog_sweep_miss',
  'reverse_sweep_miss',
  'pull_miss',
];

/** Impact pose (used to align the struck pad with the ball). */
export function batImpactPose(shot: ShotType): Pose {
  return IMPACT[shot];
}

/** Shot clip in time relative to pad impact. */
export function buildShotClip(shot: ShotType): Clip {
  const impact = IMPACT[shot];
  const backFoot = isBackFootShot(shot);

  const lift = lerpPose(BAT_READY, impact, 0.45, new Float32Array(POSE_SIZE));
  if (backFoot) {
    lift[C.footR + 1] = 0.1;
  } else {
    lift[C.footL] = (BAT_READY[C.footL] + impact[C.footL]) * 0.5;
    lift[C.footL + 1] = 0.14;
    lift[C.hipsPos + 1] = Math.min(BAT_READY[C.hipsPos + 1], impact[C.hipsPos + 1]) + 0.04;
  }
  const setBat = (p: Pose, grip: number[], tip: number[], face: number[]) => {
    for (let i = 0; i < 3; i++) {
      p[C.batGrip + i] = grip[i];
      p[C.batTip + i] = tip[i];
      p[C.batFace + i] = face[i];
    }
  };
  const ig = [impact[C.batGrip], impact[C.batGrip + 1], impact[C.batGrip + 2]];
  const land = lerpPose(lift, impact, 0.78, new Float32Array(POSE_SIZE));

  // Cross-bat shots swing across the line early (by `land` -> `impact` -> `follow`);
  // straight-bat shots keep the bat in a vertical plane during the downswing.
  switch (shot) {
    case 'flick_miss':
      setBat(lift, [0.12, 1.12, 0.34], [-0.15, 0.85, 0.45], [0.4, -0.2, -0.9]);
      setBat(land, [0.54, 0.9, 0.38], [0.45, -0.58, 0.42], [0.55, -0.15, -0.82]);
      break;
    case 'sweep_miss':
      setBat(lift, [0.18, 1.02, 0.4], [-0.25, 0.55, 0.8], [0.55, -0.65, -0.5]);
      setBat(land, [0.5, 0.68, 0.38], [0.22, -0.08, 0.96], [0.5, -0.82, -0.2]);
      break;
    case 'slog_sweep_miss':
      setBat(lift, [0.05, 0.9, 0.42], [-0.45, 0.2, 0.86], [0.7, -0.45, -0.5]);
      setBat(land, [0.5, 0.68, 0.38], [0.5, -0.25, 0.82], [0.65, -0.35, -0.65]);
      break;
    case 'reverse_sweep_miss':
      setBat(lift, [0.18, 0.94, 0.06], [-0.28, 0.55, -0.78], [0.5, -0.6, 0.6]);
      setBat(land, [0.42, 0.66, 0.14], [0.3, -0.15, -0.94], [0.45, -0.78, 0.4]);
      break;
    case 'pull_miss':
      setBat(lift, [-0.12, 1.24, 0.32], [-0.38, 0.82, 0.42], [0.3, -0.3, -0.9]);
      setBat(land, [0.18, 1.12, 0.34], [0.32, -0.02, 0.94], [0.45, -0.4, -0.8]);
      break;
    case 'no_shot':
      break;
    default:
      setBat(lift, [-0.06 + ig[0] * 0.15, 1.16, 0.27], [-0.32, 0.9, 0.18], [0.2, -0.3, 1]);
      setBat(
        land,
        [ig[0] * 0.75, Math.max(ig[1], 0.95) + 0.08, ig[2]],
        [-0.75, -0.6, 0.0],
        [0.6, -0.2, 0.6]
      );
      break;
  }
  // planted foot is fully down at landing
  const foot = backFoot ? C.footR : C.footL;
  for (let i = 0; i < 4; i++) land[foot + i] = impact[foot + i];

  const follow = FOLLOW[shot] ?? variant(impact, {});
  const settle = variant(follow, {});
  settle[C.hipsPos + 1] = Math.min(0.9, follow[C.hipsPos + 1] + 0.07);
  settle[J.spine * 3] *= 0.6;
  settle[J.hips * 3] *= 0.7;
  settle[C.batGrip + 1] = 0.92;
  settle[C.batTip] = 0.05;
  settle[C.batTip + 1] = -1;
  settle[C.batTip + 2] = 0.08;
  settle[C.batFace] = 1;
  settle[C.batFace + 1] = 0;
  settle[C.batFace + 2] = 0.2;

  return new Clip([
    { t: -0.42, pose: BAT_READY },
    { t: -0.24, pose: lift },
    { t: -0.1, pose: land },
    { t: 0, pose: impact },
    { t: 0.3, pose: follow },
    { t: 1.0, pose: settle },
    { t: 1.8, pose: settle },
  ]);
}

// ---------------------------------------------------------------------------
// GAIT (procedural, IK feet => no foot sliding)
// ---------------------------------------------------------------------------
export interface GaitParams {
  stepLen: number;
  stance: number; // fraction of cycle a foot is planted
  lift: number;
  width: number;
  bob: number;
  hipY: number;
  armSwing: number;
  elbow: number;
  lean: number;
}

export const RUN_PACE: GaitParams = {
  stepLen: 1.45,
  stance: 0.36,
  lift: 0.22,
  width: 0.08,
  bob: 0.045,
  hipY: 0.93,
  armSwing: 0.75,
  elbow: -1.45,
  lean: 0.16,
};
export const RUN_SPIN: GaitParams = {
  stepLen: 0.95,
  stance: 0.42,
  lift: 0.13,
  width: 0.09,
  bob: 0.03,
  hipY: 0.94,
  armSwing: 0.45,
  elbow: -1.2,
  lean: 0.1,
};
export const WALK: GaitParams = {
  stepLen: 0.55,
  stance: 0.6,
  lift: 0.07,
  width: 0.1,
  bob: 0.018,
  hipY: 0.95,
  armSwing: 0.3,
  elbow: -0.3,
  lean: 0.04,
};

const STAND_BASE = makePose({ legIK: 1, armIK: 0 });

/**
 * Writes a gait pose for hip distance `d` (root-space Z of the hips) into `out`.
 * `amp` (0..1) scales the swing amplitude so a standing start blends naturally.
 */
export function gaitPose(d: number, gp: GaitParams, amp: number, base: Pose, out: Pose): Pose {
  out.set(base);
  const S = gp.stepLen;
  const st = gp.stance;
  const c = d / (2 * S);
  let fL = 0;
  for (let k = 0; k < 2; k++) {
    const o = k === 0 ? 0 : 0.5;
    const ck = c - o;
    const n = Math.floor(ck);
    const f = ck - n;
    if (k === 0) fL = f;
    const plant = (n + st / 2 + o) * 2 * S;
    let z = plant;
    let y = 0;
    if (f >= st) {
      const s = (f - st) / (1 - st);
      z = plant + 2 * S * smoothstep(s);
      y = gp.lift * amp * Math.sin(Math.PI * s);
    }
    // blend toward a neutral stance when amp -> 0
    const neutral = d + (k === 0 ? 0.04 : -0.04);
    z = neutral + (z - neutral) * amp;
    const off = k === 0 ? C.footL : C.footR;
    out[off] = k === 0 ? gp.width : -gp.width;
    out[off + 1] = y;
    out[off + 2] = z;
    out[off + 3] = k === 0 ? 0.06 : -0.06;
  }
  const phase = 2 * Math.PI * fL;
  out[C.hipsPos] = 0;
  out[C.hipsPos + 1] = gp.hipY - gp.bob * amp * Math.cos(2 * phase - 2 * Math.PI * st);
  out[C.hipsPos + 2] = d;
  out[J.hips * 3] = gp.lean * amp;
  out[J.hips * 3 + 1] = 0.12 * amp * Math.cos(phase);
  out[J.chest * 3 + 1] = -0.14 * amp * Math.cos(phase);
  out[J.spine * 3] = 0.05 * amp;
  out[J.shoulderL * 3] = gp.armSwing * amp * Math.cos(phase);
  out[J.shoulderR * 3] = -gp.armSwing * amp * Math.cos(phase);
  out[J.elbowL * 3] = gp.elbow * (0.4 + 0.6 * amp);
  out[J.elbowR * 3] = gp.elbow * (0.4 + 0.6 * amp);
  out[C.legIK] = 1;
  return out;
}

export const STAND = STAND_BASE;

// ---------------------------------------------------------------------------
// BOWLER delivery stride (time relative to release), IK feet
// ---------------------------------------------------------------------------
export interface DeliveryAction {
  clip: Clip;
  gatherT: number; // start of the bound (end of run)
  gatherZ: number; // hips Z at gather (root space, release frame)
  blend: number; // crossfade duration from run gait
  run: GaitParams;
  runEndSpeed: number;
  releasePose: Pose;
  endT: number;
}

function deliveryKeys(spin: boolean): DeliveryAction {
  const zs = spin ? 0.6 : 1; // stride lengths
  const ts = spin ? 1.25 : 1; // timing
  const side = spin ? 0.65 : 1; // how side-on
  const bound = spin ? 0.45 : 1;

  const gather = makePose({
    legIK: 1,
    hipsPos: [0.02, 0.96 + 0.14 * bound, -2.2 * zs],
    hips: [0.05, -0.45 * side, 0],
    spine: [0.05, -0.15 * side, 0],
    chest: [0, -0.2 * side, 0],
    neck: [0, 0.35 * side, 0],
    head: [0.05, 0.35 * side, 0],
    footL: [0.08, 0.3 * bound + 0.05, -1.95 * zs, -0.3],
    footR: [-0.05, 0.2 * bound + 0.05, -2.5 * zs, -0.6],
    shoulderL: [-1.4, 0, 0.3],
    elbowL: [-1.0, 0, 0],
    shoulderR: [-1.2, 0, -0.2],
    elbowR: [-1.4, 0, 0],
  });
  const bfc = makePose({
    legIK: 1,
    hipsPos: [0, 0.98, -1.05 * zs],
    hips: [0.05, -1.25 * side, 0.05],
    spine: [0.05, -0.2 * side, 0],
    chest: [-0.05, -0.15 * side, 0],
    neck: [0, 0.6 * side, 0],
    head: [0, 0.85 * side, 0],
    footR: [0, 0, -0.95 * zs, -1.35 * side],
    footL: [0.1, 0.32 * (spin ? 0.6 : 1), -0.45 * zs, -0.4],
    shoulderL: [-0.2, 0, 2.5],
    elbowL: [-0.25, 0, 0],
    shoulderR: [0.25, 0, -0.5],
    elbowR: [-0.3, 0, 0],
  });
  const ffc = makePose({
    legIK: 1,
    hipsPos: [0.04, 0.96, -0.5 * zs],
    hips: [0.1, -0.9 * side, 0],
    spine: [0.08, -0.25 * side, 0],
    chest: [0.05, -0.2 * side, 0],
    neck: [0, 0.5 * side, 0],
    head: [0.05, 0.7 * side, 0],
    footL: [0.12, 0, 0.02, -0.35 * side],
    footR: [0, 0, -0.95 * zs, -1.35 * side],
    shoulderL: [0.2, 0, 1.6],
    elbowL: [-0.8, 0, 0],
    shoulderR: [0, 0, -1.75],
    elbowR: [-0.05, 0, 0],
  });
  const release = makePose({
    legIK: 1,
    hipsPos: [0.06, 0.94, -0.32 * zs],
    hips: [0.18 * (spin ? 0.6 : 1), -0.35 * side, 0],
    spine: [0.15 * (spin ? 0.5 : 1), -0.1 * side, 0],
    chest: [0.1, 0, -0.05],
    neck: [0, 0.15 * side, 0],
    head: [0.05, 0.25 * side, 0],
    footL: [0.12, 0, 0.02, -0.35 * side],
    footR: [0, 0.12, -0.75 * zs, -1.1 * side],
    shoulderL: [0.7, 0, 0.45],
    elbowL: [-1.6, 0, 0],
    shoulderR: [0, 0, spin ? -3.05 : -2.95],
    elbowR: [0, 0, 0],
    wristR: [spin ? -0.7 : -0.3, 0, 0],
  });
  const fol1 = makePose({
    legIK: 1,
    hipsPos: [0.08, spin ? 0.9 : 0.84, 0.25 * zs],
    hips: [0.45 * (spin ? 0.5 : 1), 0.2, 0],
    spine: [0.35 * (spin ? 0.5 : 1), 0.15, 0],
    chest: [0.2 * (spin ? 0.6 : 1), 0.1, 0],
    neck: [-0.25, 0, 0],
    head: [-0.25, -0.1, 0],
    footL: [0.12, 0.02, 0.02, -0.35 * side],
    footR: [0.1, 0.28 * (spin ? 0.6 : 1), 0.55 * zs, -0.2],
    shoulderL: [1.0, 0, 0.35],
    elbowL: [-1.2, 0, 0],
    shoulderR: [-0.6, 0, -4.9],
    elbowR: [-0.3, 0, 0],
  });
  const fol2 = makePose({
    legIK: 1,
    hipsPos: [0.12, 0.9, 1.0 * zs],
    hips: [0.3 * (spin ? 0.5 : 1), 0.25, 0],
    spine: [0.2, 0.05, 0],
    chest: [0.1, 0, 0],
    neck: [-0.1, 0, 0],
    head: [-0.1, -0.2, 0],
    footL: [0.2, 0.18, 0.75 * zs, -0.1],
    footR: [0.1, 0, 1.15 * zs, 0.1],
    shoulderL: [0.5, 0, 0.25],
    elbowL: [-1.3, 0, 0],
    shoulderR: [-0.4, 0, -6.0],
    elbowR: [-0.9, 0, 0],
  });
  const fol3 = makePose({
    legIK: 1,
    hipsPos: [0.18, 0.95, 1.9 * zs],
    hips: [0.12, 0.3, 0],
    spine: [0.1, 0, 0],
    chest: [0.05, 0, 0],
    neck: [-0.05, 0, 0],
    head: [-0.05, -0.15, 0],
    footL: [0.3, 0, 2.0 * zs, 0.2],
    footR: [0.1, 0.05, 1.7 * zs, 0.3],
    shoulderL: [0.2, 0, 0.15],
    elbowL: [-0.8, 0, 0],
    shoulderR: [-0.2, 0, -6.2],
    elbowR: [-0.6, 0, 0],
  });

  const clip = new Clip([
    { t: -0.55 * ts, pose: gather },
    { t: -0.3 * ts, pose: bfc },
    { t: -0.1 * ts, pose: ffc },
    { t: 0, pose: release },
    { t: 0.22 * ts, pose: fol1 },
    { t: 0.5 * ts, pose: fol2 },
    { t: 0.9 * ts, pose: fol3 },
  ]);
  return {
    clip,
    gatherT: -0.55 * ts,
    gatherZ: -2.2 * zs,
    blend: 0.16 * ts,
    run: spin ? RUN_SPIN : RUN_PACE,
    runEndSpeed: spin ? 3.6 : 6.6,
    releasePose: release,
    endT: 0.9 * ts,
  };
}

export const PACE_ACTION = deliveryKeys(false);
export const SPIN_ACTION = deliveryKeys(true);

// ---------------------------------------------------------------------------
// KEEPER (faces +Z towards the bowler), IK feet
// ---------------------------------------------------------------------------
export const KEEPER_SQUAT = makePose({
  legIK: 1,
  hipsPos: [0, 0.5, -0.1],
  hips: [0.55, 0, 0],
  spine: [0.22, 0, 0],
  chest: [0.1, 0, 0],
  neck: [-0.35, 0, 0],
  head: [-0.3, 0, 0],
  footL: [0.25, 0, 0.0, 0.4],
  footR: [-0.25, 0, 0.0, -0.4],
  shoulderL: [-1.0, 0, 0.12],
  elbowL: [-0.55, 0, 0],
  shoulderR: [-1.0, 0, -0.12],
  elbowR: [-0.55, 0, 0],
});
export const KEEPER_READY = variant(KEEPER_SQUAT, {
  hipsPos: [0, 0.76, -0.06],
  hips: [0.5, 0, 0],
  spine: [0.25, 0, 0],
  chest: [0.05, 0, 0],
  neck: [-0.35, 0, 0],
  head: [-0.3, 0, 0],
  footL: [0.3, 0, 0.0, 0.35],
  footR: [-0.3, 0, 0.0, -0.35],
  shoulderL: [-0.75, 0, 0.2],
  elbowL: [-1.05, 0, 0],
  wristL: [-0.25, -1.1, 0],
  shoulderR: [-0.75, 0, -0.2],
  elbowR: [-1.05, 0, 0],
  wristR: [-0.25, 1.1, 0],
});
export const KEEPER_HANDS_ON_KNEES = variant(KEEPER_SQUAT, {
  hipsPos: [0, 0.86, -0.06],
  hips: [0.5, 0, 0],
  spine: [0.25, 0, 0],
  neck: [-0.42, 0, 0],
  head: [-0.3, 0, 0],
  footL: [0.22, 0, 0.0, 0.25],
  footR: [-0.22, 0, 0.0, -0.25],
  shoulderL: [-0.5, 0, 0.18],
  elbowL: [-0.3, 0, 0],
  shoulderR: [-0.5, 0, -0.18],
  elbowR: [-0.3, 0, 0],
});
export const KEEPER_APPEAL = variant(KEEPER_SQUAT, {
  hipsPos: [0, 0.98, 0],
  hips: [-0.05, 0, 0],
  spine: [-0.1, 0, 0],
  chest: [-0.05, 0, 0],
  neck: [0.08, 0, 0],
  head: [0.1, 0, 0],
  footL: [0.18, 0, 0.02, 0.2],
  footR: [-0.18, 0, 0.0, -0.2],
  shoulderL: [-2.75, 0, 0.4],
  elbowL: [-0.3, 0, 0],
  shoulderR: [-2.75, 0, -0.4],
  elbowR: [-0.3, 0, 0],
});

// ---------------------------------------------------------------------------
// FIELDERS (baked into static meshes)
// ---------------------------------------------------------------------------
export const FIELDER_STAND = makePose({
  legIK: 1,
  hipsPos: [0, 0.95, 0],
  hips: [0.04, 0, 0],
  footL: [0.13, 0, 0.02, 0.2],
  footR: [-0.13, 0, 0.0, -0.2],
  shoulderL: [0.05, 0, 0.12],
  elbowL: [-0.25, 0, 0],
  shoulderR: [0.05, 0, -0.12],
  elbowR: [-0.25, 0, 0],
});
export const FIELDER_WALK_A = variant(FIELDER_STAND, {
  hipsPos: [0, 0.94, 0],
  footL: [0.1, 0, 0.3, 0.05],
  footR: [-0.1, 0.03, -0.3, -0.05],
  shoulderL: [0.35, 0, 0.1],
  shoulderR: [-0.35, 0, -0.1],
});
export const FIELDER_WALK_B = mirrorPose(FIELDER_WALK_A, new Float32Array(POSE_SIZE));
export const FIELDER_CROUCH = makePose({
  legIK: 1,
  hipsPos: [0, 0.72, -0.08],
  hips: [0.55, 0, 0],
  spine: [0.25, 0, 0],
  neck: [-0.45, 0, 0],
  head: [-0.35, 0, 0],
  footL: [0.27, 0, 0.0, 0.3],
  footR: [-0.27, 0, 0.0, -0.3],
  shoulderL: [-0.95, 0, 0.12],
  elbowL: [-0.5, 0, 0],
  shoulderR: [-0.95, 0, -0.12],
  elbowR: [-0.5, 0, 0],
});
export const FIELDER_APPEAL = variant(FIELDER_STAND, {
  hipsPos: [0, 0.97, 0],
  spine: [-0.1, 0, 0],
  head: [0.08, 0, 0],
  shoulderL: [-2.7, 0, 0.35],
  elbowL: [-0.3, 0, 0],
  shoulderR: [-2.7, 0, -0.35],
  elbowR: [-0.3, 0, 0],
});
export const UMPIRE_STAND = variant(FIELDER_STAND, {
  shoulderL: [-0.35, 0, 0.2],
  elbowL: [-1.3, 0, 0],
  shoulderR: [-0.35, 0, -0.2],
  elbowR: [-1.3, 0, 0],
});

// ---------------------------------------------------------------------------
// NON-STRIKER (faces +Z towards the striker), bat in right hand
// ---------------------------------------------------------------------------
export const NON_STRIKER_BASE = makePose({
  legIK: 1,
  hipsPos: [0, 0.95, 0],
  hips: [0.05, 0, 0],
  spine: [0.04, 0, 0],
  footL: [0.12, 0, 0.03, 0.15],
  footR: [-0.12, 0, 0.0, -0.15],
  shoulderL: [0.05, 0, 0.14],
  elbowL: [-0.35, 0, 0],
  shoulderR: [-0.35, 0, -0.12],
  elbowR: [-0.35, 0, 0],
  wristR: [0.1, 0, 0],
});

/** Wrap joint Euler channels into (-PI, PI] so blends take the short way round. */
export function wrapJointAngles(p: Pose): Pose {
  for (let i = 0; i < 51; i++) {
    let a = p[i];
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    p[i] = a;
  }
  return p;
}
