import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { J, JOINT_COUNT } from './Pose';

/**
 * CC0 human body ("Animated Human" by Quaternius, public domain) driven by the
 * procedural IK rig. The rig stays the source of truth for poses / IK; every
 * frame its joint world rotations are copied onto the model's bones
 * (rotation-offset retargeting computed from a matched T-pose).
 *
 * Material slots come from the model's palette UV bands, so kit colours and
 * skin tones keep using the shared game materials.
 */

export const MODEL_URL = '/models/cricketer.glb';

/** Driver joint -> model bone name. */
const BONE_MAP: Partial<Record<number, string>> = {
  [J.hips]: 'Hips',
  [J.spine]: 'Spine',
  [J.chest]: 'Spine2',
  [J.neck]: 'Neck',
  [J.head]: 'Head',
  [J.shoulderL]: 'LeftArm',
  [J.elbowL]: 'LeftForeArm',
  [J.wristL]: 'LeftHand',
  [J.shoulderR]: 'RightArm',
  [J.elbowR]: 'RightForeArm',
  [J.wristR]: 'RightHand',
  [J.hipL]: 'LeftUpLeg',
  [J.kneeL]: 'LeftLeg',
  [J.ankleL]: 'LeftFoot',
  [J.hipR]: 'RightUpLeg',
  [J.kneeR]: 'RightLeg',
  [J.ankleR]: 'RightFoot',
};

/** Driver segment (joint -> child joint) aimed along the model's (bone -> child bone). */
const AIM_PAIRS: [number, number, string, string][] = [
  [J.neck, J.head, 'Neck', 'Head'],
  [J.shoulderL, J.elbowL, 'LeftArm', 'LeftForeArm'],
  [J.elbowL, J.wristL, 'LeftForeArm', 'LeftHand'],
  [J.shoulderR, J.elbowR, 'RightArm', 'RightForeArm'],
  [J.elbowR, J.wristR, 'RightForeArm', 'RightHand'],
  [J.hipL, J.kneeL, 'LeftUpLeg', 'LeftLeg'],
  [J.kneeL, J.ankleL, 'LeftLeg', 'LeftFoot'],
  [J.hipR, J.kneeR, 'RightUpLeg', 'RightLeg'],
  [J.kneeR, J.ankleR, 'RightLeg', 'RightFoot'],
];

/** Order matters: parents before children. */
const RETARGET_ORDER = [
  J.hips,
  J.spine,
  J.chest,
  J.neck,
  J.head,
  J.shoulderL,
  J.elbowL,
  J.wristL,
  J.shoulderR,
  J.elbowR,
  J.wristR,
  J.hipL,
  J.kneeL,
  J.ankleL,
  J.hipR,
  J.kneeR,
  J.ankleR,
];

export const enum Slot {
  Skin = 0,
  Eyes = 1,
  Hair = 2,
  Shirt = 3,
  Trousers = 4,
  Shoe = 5,
  Sole = 6,
  Hand = 7,
}
const SLOT_COUNT = 8;
/** Heads on the base model are stylised-large; shrink toward natural proportions. */
const HEAD_SCALE = 0.87;

export interface BodyDims {
  thigh: number;
  shin: number;
  upperArm: number;
  forearm: number;
  hipX: number;
  shoulderX: number;
  shoulderY: number;
  ankleY: number;
}

export interface ModelTemplate {
  scene: THREE.Object3D;
  /** uniform scale so the hip joints sit at the rig's hip height */
  scale: number;
  /** skeleton proportions (metres, rig frame) so IK matches the model */
  dims: BodyDims;
}

let templatePromise: Promise<ModelTemplate | null> | null = null;

/** Hip-joint height of the procedural driver (BODY.hipY + hips rest height). */
const DRIVER_HIP_JOINT_Y = 0.91;

export function loadModelTemplate(): Promise<ModelTemplate | null> {
  if (!templatePromise) {
    templatePromise = new GLTFLoader()
      .loadAsync(MODEL_URL)
      .then((gltf) => prepareTemplate(gltf.scene))
      .catch((err) => {
        console.warn('Player model failed to load; using procedural bodies.', err);
        return null;
      });
  }
  return templatePromise;
}

function prepareTemplate(scene: THREE.Object3D): ModelTemplate {
  let mesh: THREE.SkinnedMesh | null = null;
  scene.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh) mesh = o as THREE.SkinnedMesh;
  });
  if (!mesh) throw new Error('no skinned mesh');
  const m = mesh as THREE.SkinnedMesh;
  m.skeleton.pose();

  // --- split triangles into material groups by palette band (UV v) ---
  let geo = m.geometry;
  if (geo.index) geo = geo.toNonIndexed();
  const uv = geo.attributes.uv;
  const triCount = geo.attributes.position.count / 3;
  const slotOf = (v: number): Slot =>
    v > 0.82 ? Slot.Skin : v > 0.65 ? Slot.Eyes : v > 0.47 ? Slot.Hair : v > 0.28 ? Slot.Shirt : Slot.Trousers;
  // Bind-pose geometry in scene space to find feet (-> white shoes) and hands (-> gloves)
  scene.updateMatrixWorld(true);
  const bbox = new THREE.Box3().setFromObject(scene, true);
  const footTop = bbox.min.y + (bbox.max.y - bbox.min.y) * 0.058; // ~10 cm on a 1.8 m figure
  const soleTop = bbox.min.y + (bbox.max.y - bbox.min.y) * 0.012;
  const wristZ = Math.abs(m.skeleton.getBoneByName('LeftHand')!.getWorldPosition(new THREE.Vector3()).z) - 0.004 * (bbox.max.y - bbox.min.y);
  const pos = geo.attributes.position;
  const c = new THREE.Vector3();
  const tmpV = new THREE.Vector3();
  const buckets: number[][] = Array.from({ length: SLOT_COUNT }, () => []);
  for (let t = 0; t < triCount; t++) {
    c.set(0, 0, 0);
    for (let v = 0; v < 3; v++) c.add(tmpV.fromBufferAttribute(pos, t * 3 + v).applyMatrix4(m.matrixWorld));
    c.multiplyScalar(1 / 3);
    let slot = slotOf(uv.getY(t * 3));
    if (c.y < soleTop) slot = Slot.Sole;
    else if (c.y < footTop && slot !== Slot.Eyes) slot = Slot.Shoe;
    else if (Math.abs(c.z) > wristZ && c.y > bbox.min.y + (bbox.max.y - bbox.min.y) * 0.5) slot = Slot.Hand;
    buckets[slot].push(t);
  }
  const order = buckets.flat();
  const src = geo;
  const out = new THREE.BufferGeometry();
  for (const name of Object.keys(src.attributes)) {
    if (name === 'uv' || name === 'normal') continue;
    const a = src.attributes[name] as THREE.BufferAttribute;
    const isz = a.itemSize;
    const Arr = a.array.constructor as new (n: number) => THREE.TypedArray;
    const arr = new Arr(order.length * 3 * isz);
    order.forEach((t, k) => {
      for (let v = 0; v < 3; v++) {
        for (let c = 0; c < isz; c++) arr[(k * 3 + v) * isz + c] = a.array[(t * 3 + v) * isz + c];
      }
    });
    out.setAttribute(name, new THREE.BufferAttribute(arr, isz, a.normalized));
  }
  let start = 0;
  buckets.forEach((b, slot) => {
    out.addGroup(start * 3, b.length * 3, slot);
    start += b.length;
  });
  smoothNormals(out);
  m.geometry = out;
  m.frustumCulled = false;
  m.castShadow = true;

  // --- normalise size so the hip joints match the driver ---
  scene.updateMatrixWorld(true);
  const lUp = m.skeleton.getBoneByName('LeftUpLeg')!;
  const hipY = lUp.getWorldPosition(new THREE.Vector3()).y;
  const box = new THREE.Box3().setFromObject(scene, true);
  const scale = DRIVER_HIP_JOINT_Y / Math.max(0.01, hipY - box.min.y);
  const P = (n: string) => m.skeleton.getBoneByName(n)!.getWorldPosition(new THREE.Vector3());
  const d = (a: string, b: string) => P(a).distanceTo(P(b)) * scale;
  const arm = P('LeftArm');
  const upLeg = P('LeftUpLeg');
  const dims: BodyDims = {
    thigh: d('LeftUpLeg', 'LeftLeg'),
    shin: d('LeftLeg', 'LeftFoot'),
    upperArm: d('LeftArm', 'LeftForeArm'),
    forearm: d('LeftForeArm', 'LeftHand'),
    // model faces +X, its left is -Z
    hipX: Math.abs(upLeg.z) * scale,
    shoulderX: Math.abs(arm.z) * scale,
    shoulderY: (arm.y - box.min.y) * scale - 1.24,
    ankleY: (P('LeftFoot').y - box.min.y) * scale,
  };
  return { scene, scale, dims };
}

/** Average normals across vertices that share a position (low-poly -> smooth). */
export function smoothNormals(geo: THREE.BufferGeometry): void {
  const pos = geo.attributes.position;
  const n = pos.count;
  const normals = new Float32Array(n * 3);
  const acc = new Map<string, THREE.Vector3>();
  const key = (i: number) => `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const fn = new THREE.Vector3();
  for (let t = 0; t < n; t += 3) {
    a.fromBufferAttribute(pos, t);
    b.fromBufferAttribute(pos, t + 1);
    c.fromBufferAttribute(pos, t + 2);
    fn.subVectors(c, b).cross(a.clone().sub(b));
    for (let v = 0; v < 3; v++) {
      const k = key(t + v);
      let s = acc.get(k);
      if (!s) {
        s = new THREE.Vector3();
        acc.set(k, s);
      }
      s.add(fn);
    }
  }
  for (let i = 0; i < n; i++) {
    const s = acc.get(key(i))!;
    const len = s.length() || 1;
    normals[i * 3] = s.x / len;
    normals[i * 3 + 1] = s.y / len;
    normals[i * 3 + 2] = s.z / len;
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
}

const _q = new THREE.Quaternion();
const _qp = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _m = new THREE.Matrix4();

/**
 * One model instance bound to a driver rig.
 */
export class ModelBody {
  readonly root = new THREE.Group();
  readonly mesh: THREE.SkinnedMesh;
  private readonly bones: (THREE.Bone | null)[] = [];
  private readonly offsets: THREE.Quaternion[] = [];
  private readonly hipsLocal = new THREE.Vector3();
  readonly headBone: THREE.Bone;

  constructor(template: ModelTemplate, driverJoints: THREE.Object3D[], driverRoot: THREE.Object3D, materials: THREE.Material[]) {
    const inst = SkeletonUtils.clone(template.scene);
    let mesh: THREE.SkinnedMesh | null = null;
    inst.traverse((o) => {
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) mesh = o as THREE.SkinnedMesh;
    });
    this.mesh = mesh!;
    this.mesh.material = materials;
    this.mesh.frustumCulled = false;
    // The model is authored facing +X; the rig faces +Z.
    this.root.rotation.y = -Math.PI / 2;
    this.root.scale.setScalar(template.scale);
    this.root.add(inst);
    driverRoot.add(this.root);

    const skel = this.mesh.skeleton;
    for (let j = 0; j < JOINT_COUNT; j++) {
      const name = BONE_MAP[j];
      this.bones.push(name ? skel.getBoneByName(name) ?? null : null);
      this.offsets.push(new THREE.Quaternion());
    }
    this.headBone = this.bones[J.head]!;
    this.headBone.scale.setScalar(HEAD_SCALE);
    this.calibrate(driverJoints, driverRoot);
  }

  /** Compute rotation offsets with the driver held in the model's bind T-pose. */
  private calibrate(driver: THREE.Object3D[], driverRoot: THREE.Object3D): void {
    const saved = driver.map((d) => d.quaternion.clone());
    const savedHips = driver[J.hips].position.clone();
    const savedRootPos = driverRoot.position.clone();
    const savedRootQ = driverRoot.quaternion.clone();
    driverRoot.position.set(0, 0, 0);
    driverRoot.quaternion.identity();
    for (const d of driver) d.quaternion.identity();
    driver[J.hips].position.set(0, 0.96, 0);
    driver[J.shoulderL].rotation.set(0, 0, Math.PI / 2);
    driver[J.shoulderR].rotation.set(0, 0, -Math.PI / 2);
    this.mesh.skeleton.pose();
    driverRoot.updateMatrixWorld(true);
    // The model's rest pose is not an exact T-pose (arms droop ~9°, legs splay): aim each
    // driver limb segment along the model's own segment so the chains coincide.
    const skel = this.mesh.skeleton;
    const A = new THREE.Vector3();
    const B = new THREE.Vector3();
    const cur = new THREE.Vector3();
    const want = new THREE.Vector3();
    const rq = new THREE.Quaternion();
    const wq = new THREE.Quaternion();
    const pq = new THREE.Quaternion();
    for (const [dj, dc, bone, child] of AIM_PAIRS) {
      const b0 = skel.getBoneByName(bone);
      const b1 = skel.getBoneByName(child);
      if (!b0 || !b1) continue;
      b0.getWorldPosition(A);
      b1.getWorldPosition(B);
      want.subVectors(B, A).normalize();
      driver[dj].getWorldPosition(A);
      driver[dc].getWorldPosition(B);
      cur.subVectors(B, A).normalize();
      rq.setFromUnitVectors(cur, want);
      driver[dj].getWorldQuaternion(wq);
      driver[dj].parent!.getWorldQuaternion(pq);
      driver[dj].quaternion.copy(pq.invert().multiply(rq.multiply(wq)));
      driver[dj].updateMatrixWorld(true);
    }

    for (let j = 0; j < JOINT_COUNT; j++) {
      const bone = this.bones[j];
      if (!bone) continue;
      driver[j].getWorldQuaternion(_qp);
      bone.getWorldQuaternion(_q);
      this.offsets[j].copy(_qp.invert()).multiply(_q);
    }
    // hips position offset in the driver hips frame
    const hb = this.bones[J.hips]!;
    hb.getWorldPosition(_v);
    this.hipsLocal.copy(driver[J.hips].worldToLocal(_v.clone()));

    driver.forEach((d, i) => d.quaternion.copy(saved[i]));
    driver[J.hips].position.copy(savedHips);
    driverRoot.position.copy(savedRootPos);
    driverRoot.quaternion.copy(savedRootQ);
    driverRoot.updateMatrixWorld(true);
  }

  /** Copy the driver's current pose onto the model (driver matrices must be current). */
  retarget(driver: THREE.Object3D[]): void {
    // hips position
    const hb = this.bones[J.hips]!;
    _v.copy(this.hipsLocal).applyMatrix4(driver[J.hips].matrixWorld);
    hb.parent!.updateWorldMatrix(true, false);
    _m.copy(hb.parent!.matrixWorld).invert();
    hb.position.copy(_v.applyMatrix4(_m));

    for (const j of RETARGET_ORDER) {
      const bone = this.bones[j];
      if (!bone) continue;
      if (j !== J.hips && j !== J.spine) {
        // Pin the bone onto the driver joint too: the model's undriven bones (clavicles,
        // Spine1) otherwise drift its hands/head/feet several cm off the rig, so gloves,
        // helmet, bat grip and planted feet would not sit on the body.
        _v.setFromMatrixPosition(driver[j].matrixWorld);
        _m.copy(bone.parent!.matrixWorld).invert();
        bone.position.copy(_v.applyMatrix4(_m));
      }
      _q.setFromRotationMatrix(_m.extractRotation(driver[j].matrixWorld)).multiply(this.offsets[j]);
      bone.parent!.getWorldQuaternion(_qp);
      bone.quaternion.copy(_qp.invert().multiply(_q));
      bone.updateMatrixWorld(true);
    }
  }
}
