/**
 * Flat, allocation-free pose representation for the procedural human rig.
 *
 * Local character frame: the character faces +Z, +X is the character's LEFT, +Y is up.
 * All poses are authored for a right-handed batsman / right-arm bowler; left-handed
 * variants are produced with `mirrorPose` (reflection across the X=0 plane).
 */

export const J = {
  hips: 0,
  spine: 1,
  chest: 2,
  neck: 3,
  head: 4,
  shoulderL: 5,
  elbowL: 6,
  wristL: 7,
  shoulderR: 8,
  elbowR: 9,
  wristR: 10,
  hipL: 11,
  kneeL: 12,
  ankleL: 13,
  hipR: 14,
  kneeR: 15,
  ankleR: 16,
} as const;
export type JointName = keyof typeof J;
export const JOINT_COUNT = 17;

/** Channel offsets (after the 17 x 3 joint Euler rotations). */
export const C = {
  hipsPos: 51, // x, y, z
  footL: 54, // x, y, z, yaw
  footR: 58, // x, y, z, yaw
  batGrip: 62, // x, y, z  (top-hand grip, root space)
  batTip: 65, // direction from grip toward toe of bat
  batFace: 68, // direction the bat face points
  legIK: 71, // 0 = FK legs, 1 = IK feet
  armIK: 72, // 0 = FK arms, 1 = both hands on bat grip
  poleL: 73, // left elbow pole direction (root space)
  poleR: 76, // right elbow pole direction
} as const;
export const POSE_SIZE = 79;

export type Pose = Float32Array;

export const HIPS_REST_Y = 0.96;

export type Vec3T = [number, number, number];

export interface PoseSpec {
  hips?: Vec3T;
  spine?: Vec3T;
  chest?: Vec3T;
  neck?: Vec3T;
  head?: Vec3T;
  shoulderL?: Vec3T;
  elbowL?: Vec3T;
  wristL?: Vec3T;
  shoulderR?: Vec3T;
  elbowR?: Vec3T;
  wristR?: Vec3T;
  hipL?: Vec3T;
  kneeL?: Vec3T;
  ankleL?: Vec3T;
  hipR?: Vec3T;
  kneeR?: Vec3T;
  ankleR?: Vec3T;
  hipsPos?: Vec3T;
  footL?: [number, number, number, number];
  footR?: [number, number, number, number];
  batGrip?: Vec3T;
  batTip?: Vec3T;
  batFace?: Vec3T;
  legIK?: number;
  armIK?: number;
  poleL?: Vec3T;
  poleR?: Vec3T;
}

/** Relaxed standing pose (arms hang slightly away from the body). */
const DEFAULTS: PoseSpec = {
  shoulderL: [0, 0, 0.08],
  shoulderR: [0, 0, -0.08],
  elbowL: [-0.12, 0, 0],
  elbowR: [-0.12, 0, 0],
  hipsPos: [0, HIPS_REST_Y, 0],
  footL: [0.11, 0, 0.03, 0.1],
  footR: [-0.11, 0, 0.03, -0.1],
  batGrip: [0, 0.9, 0.3],
  batTip: [0, -1, 0],
  batFace: [0, 0, 1],
  poleL: [0.6, -0.4, -1],
  poleR: [-0.6, -0.4, -1],
};

export function makePose(spec: PoseSpec, base?: Pose): Pose {
  const p = base ? new Float32Array(base) : new Float32Array(POSE_SIZE);
  const all: PoseSpec = base ? spec : { ...DEFAULTS, ...spec };
  for (const key of Object.keys(J) as JointName[]) {
    const v = all[key];
    if (v) {
      const o = J[key] * 3;
      p[o] = v[0];
      p[o + 1] = v[1];
      p[o + 2] = v[2];
    }
  }
  const put = (off: number, v?: ArrayLike<number>) => {
    if (!v) return;
    for (let i = 0; i < v.length; i++) p[off + i] = v[i];
  };
  put(C.hipsPos, all.hipsPos);
  put(C.footL, all.footL);
  put(C.footR, all.footR);
  put(C.batGrip, all.batGrip);
  put(C.batTip, all.batTip);
  put(C.batFace, all.batFace);
  put(C.poleL, all.poleL);
  put(C.poleR, all.poleR);
  if (all.legIK !== undefined) p[C.legIK] = all.legIK;
  if (all.armIK !== undefined) p[C.armIK] = all.armIK;
  return p;
}

/** Variant of an existing pose: only the given channels change. */
export function variant(base: Pose, spec: PoseSpec): Pose {
  return makePose(spec, base);
}

// ---------------------------------------------------------------------------
// Mirroring (right-handed <-> left-handed). Reflection across X=0:
//   positions (x, y, z) -> (-x, y, z); Euler XYZ (a, b, c) -> (a, -b, -c);
//   yaw -> -yaw; left/right joints swap.
// ---------------------------------------------------------------------------
const MIRROR_SWAP: [number, number][] = [
  [J.shoulderL, J.shoulderR],
  [J.elbowL, J.elbowR],
  [J.wristL, J.wristR],
  [J.hipL, J.hipR],
  [J.kneeL, J.kneeR],
  [J.ankleL, J.ankleR],
];
const mirrorJointSource = new Int8Array(JOINT_COUNT);
for (let i = 0; i < JOINT_COUNT; i++) mirrorJointSource[i] = i;
for (const [a, b] of MIRROR_SWAP) {
  mirrorJointSource[a] = b;
  mirrorJointSource[b] = a;
}

export function mirrorPose(src: Pose, out: Pose): Pose {
  for (let j = 0; j < JOINT_COUNT; j++) {
    const s = mirrorJointSource[j] * 3;
    const d = j * 3;
    out[d] = src[s];
    out[d + 1] = -src[s + 1];
    out[d + 2] = -src[s + 2];
  }
  const mirrorPos = (dst: number, s: number) => {
    out[dst] = -src[s];
    out[dst + 1] = src[s + 1];
    out[dst + 2] = src[s + 2];
  };
  mirrorPos(C.hipsPos, C.hipsPos);
  mirrorPos(C.footL, C.footR);
  out[C.footL + 3] = -src[C.footR + 3];
  mirrorPos(C.footR, C.footL);
  out[C.footR + 3] = -src[C.footL + 3];
  mirrorPos(C.batGrip, C.batGrip);
  mirrorPos(C.batTip, C.batTip);
  mirrorPos(C.batFace, C.batFace);
  mirrorPos(C.poleL, C.poleR);
  mirrorPos(C.poleR, C.poleL);
  out[C.legIK] = src[C.legIK];
  out[C.armIK] = src[C.armIK];
  return out;
}

// ---------------------------------------------------------------------------
// Blending / clip sampling
// ---------------------------------------------------------------------------
export function lerpPose(a: Pose, b: Pose, t: number, out: Pose): Pose {
  for (let i = 0; i < POSE_SIZE; i++) out[i] = a[i] + (b[i] - a[i]) * t;
  return out;
}

export function copyPose(src: Pose, out: Pose): Pose {
  out.set(src);
  return out;
}

export interface Keyframe {
  t: number;
  pose: Pose;
}

/** Keyframed clip. Sampled with Catmull-Rom so motion flows through the keys. */
export class Clip {
  readonly keys: Keyframe[];
  readonly loop: boolean;
  readonly duration: number;

  constructor(keys: Keyframe[], loop = false) {
    this.keys = keys;
    this.loop = loop;
    this.duration = keys[keys.length - 1].t;
  }

  sample(time: number, out: Pose): Pose {
    const keys = this.keys;
    const n = keys.length;
    if (n === 1) return copyPose(keys[0].pose, out);
    let t = time;
    if (this.loop) {
      t = ((t % this.duration) + this.duration) % this.duration;
    } else {
      if (t <= keys[0].t) return copyPose(keys[0].pose, out);
      if (t >= keys[n - 1].t) return copyPose(keys[n - 1].pose, out);
    }
    let i = 0;
    while (i < n - 2 && keys[i + 1].t <= t) i++;
    const k1 = keys[i];
    const k2 = keys[i + 1];
    const k0 = i > 0 ? keys[i - 1] : this.loop ? keys[n - 2] : k1;
    const k3 = i + 2 < n ? keys[i + 2] : this.loop ? keys[1] : k2;
    const span = Math.max(1e-6, k2.t - k1.t);
    const u = (t - k1.t) / span;
    const u2 = u * u;
    const u3 = u2 * u;
    const p0 = k0.pose;
    const p1 = k1.pose;
    const p2 = k2.pose;
    const p3 = k3.pose;
    for (let c = 0; c < POSE_SIZE; c++) {
      const a = p0[c];
      const b = p1[c];
      const cc = p2[c];
      const d = p3[c];
      // Centripetal-ish Catmull-Rom (uniform), tension 0.5
      out[c] =
        0.5 *
        (2 * b + (-a + cc) * u + (2 * a - 5 * b + 4 * cc - d) * u2 + (-a + 3 * b - 3 * cc + d) * u3);
    }
    return out;
  }
}

export function smoothstep(x: number): number {
  const t = x < 0 ? 0 : x > 1 ? 1 : x;
  return t * t * (3 - 2 * t);
}
