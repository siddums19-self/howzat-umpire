import * as THREE from 'three';
import { BALL_RADIUS, PITCH_LENGTH } from '@shared/constants';
import { DeliveryParams, MatchFormat, SimulationResult } from '@shared/types';
import {
  BAT_READY,
  BAT_STANCE,
  batImpactPose,
  buildShotClip,
  DeliveryAction,
  FIELDER_APPEAL,
  FIELDER_CROUCH,
  FIELDER_STAND,
  FIELDER_WALK_A,
  FIELDER_WALK_B,
  gaitPose,
  isBackFootShot,
  KEEPER_APPEAL,
  KEEPER_HANDS_ON_KNEES,
  KEEPER_READY,
  KEEPER_SQUAT,
  NON_STRIKER_BASE,
  PACE_ACTION,
  SPIN_ACTION,
  STAND,
  UMPIRE_STAND,
  WALK,
  wrapJointAngles,
} from '../animation/clips';
import { bakeFigure, BODY, createKit, HumanRig, KitMaterials, RigMaterialLibrary } from '../animation/HumanRig';
import { loadModelTemplate, ModelTemplate } from '../animation/ModelBody';
import { C, Clip, J, lerpPose, Pose, POSE_SIZE, smoothstep } from '../animation/Pose';

const UP = new THREE.Vector3(0, 1, 0);

interface FielderSlot {
  mesh: THREE.Mesh;
  base: THREE.Vector3;
  dir: THREE.Vector3;
  slip: boolean;
}

type FigureKey = 'stand' | 'walkA' | 'walkB' | 'crouch' | 'appeal';

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Owns every on-field character and animates them as a pure function of the
 * delivery timeline (`tr` = seconds relative to ball release). Because poses are
 * stateless functions of time, the slow-motion replay re-runs the exact same
 * motion as the live ball.
 */
export class PlayerManager {
  private scene: THREE.Scene;
  private lib = new RigMaterialLibrary();
  private batKit: KitMaterials;
  private fieldKit: KitMaterials;
  private umpireKit: KitMaterials;

  private bowler: HumanRig;
  private batsman: HumanRig;
  private nonStriker: HumanRig;
  private keeper: HumanRig;
  private fielders: FielderSlot[] = [];
  private figures: Partial<Record<FigureKey, { geometry: THREE.BufferGeometry; materials: THREE.Material[] }>> = {};
  private squareLegUmpire: THREE.Mesh | null = null;

  private params: DeliveryParams | null = null;
  private action: DeliveryAction = PACE_ACTION;
  private shotClip: Clip = buildShotClip('forward_defence');
  private runupStart = -2.6;
  private runDistance = 9;
  private veer = 1;
  private bowlerDy = 0;
  private strideOffset = new THREE.Vector3();
  private batEdgeShift = 0;
  private impactTime = 0.5;
  private keeperStandsUp = false;
  private nsStartZ = 0;

  private appealTr = Infinity;
  private appealIntensity = 0.5;
  /** world-x side the bowler delivers from (-1 / +1) */
  private bowlerSide = -1;

  // scratch poses (no allocation per frame)
  private pA = new Float32Array(POSE_SIZE);
  private pB = new Float32Array(POSE_SIZE);
  private pC = new Float32Array(POSE_SIZE);
  private readonly tmp = new THREE.Vector3();
  private readonly tmp2 = new THREE.Vector3();
  private readonly tmp3 = new THREE.Vector3();

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.batKit = createKit(0xf4f2ea, 0xf1efe6, 0x1e3a5f, 0x1b2f52);
    this.fieldKit = createKit(0xf4f2ea, 0xf1efe6, 0x7a1f2b, 0x7a1f2b);
    this.umpireKit = createKit(0xc9d6e6, 0x23272f, 0x23272f, 0xefe9d8);

    [this.bowler, this.batsman, this.nonStriker, this.keeper] = this.createRigs(null);
    this.bakeFigures();
    this.buildFielders();
    this.poseIdle();

    // Upgrade to the CC0 human body as soon as it has loaded (procedural meanwhile).
    void loadModelTemplate().then((tpl) => {
      if (tpl) this.useModel(tpl);
    });
  }

  private createRigs(model: ModelTemplate | null): [HumanRig, HumanRig, HumanRig, HumanRig] {
    const bowler = new HumanRig(this.lib, this.fieldKit, { skinIndex: 2, model });
    const batsman = new HumanRig(this.lib, this.batKit, {
      helmet: true,
      pads: true,
      gloves: 'batting',
      bat: 'grip',
      skinIndex: 1,
      model,
    });
    const nonStriker = new HumanRig(this.lib, this.batKit, {
      helmet: true,
      pads: true,
      gloves: 'batting',
      bat: 'handR',
      skinIndex: 3,
      model,
    });
    const keeper = new HumanRig(this.lib, this.fieldKit, {
      pads: true,
      gloves: 'keeping',
      cap: true,
      skinIndex: 0,
      model,
    });
    // the striker keeps his stance look down the pitch; nobody else turns the head
    batsman.headLock = [BAT_STANCE[J.neck * 3 + 1], BAT_STANCE[J.neck * 3 + 2], BAT_STANCE[J.head * 3 + 1], BAT_STANCE[J.head * 3 + 2]];
    for (const rig of [bowler, batsman, nonStriker, keeper]) {
      for (const idx of [J.hips, J.spine, J.chest, J.neck, J.head]) rig.joints[idx].rotation.order = 'YXZ';
      rig.setShadows(this.shadowsOn);
      this.scene.add(rig.root);
    }
    return [bowler, batsman, nonStriker, keeper];
  }

  private model: ModelTemplate | null = null;
  private shadowsOn = true;
  private lastReset: [DeliveryParams, SimulationResult, number] | null = null;
  private keeperVisible = true;

  /** Swap every character to the CC0 human body. */
  private useModel(tpl: ModelTemplate): void {
    this.model = tpl;
    Object.assign(BODY, tpl.dims);
    for (const rig of [this.bowler, this.batsman, this.nonStriker, this.keeper]) {
      this.scene.remove(rig.root);
      rig.body.geometry.dispose();
      rig.body.skeleton.dispose();
    }
    [this.bowler, this.batsman, this.nonStriker, this.keeper] = this.createRigs(tpl);
    this.keeper.root.visible = this.keeperVisible;
    this.bakeFigures();
    for (const f of this.fielders) {
      f.mesh.geometry = this.figures.stand!.geometry;
      f.mesh.material = this.figures.stand!.materials;
    }
    if (this.squareLegUmpire) {
      this.squareLegUmpire.geometry.dispose();
      const ump = bakeFigure(this.lib, this.umpireKit, UMPIRE_STAND, { cap: true, skinIndex: 3, darkShoes: true, model: tpl });
      this.squareLegUmpire.geometry = ump.geometry;
      this.squareLegUmpire.material = ump.materials;
    }
    if (this.lastReset) this.resetForDelivery(...this.lastReset);
    else this.poseIdle();
  }

  // -------------------------------------------------------------------------
  // Setup
  // -------------------------------------------------------------------------
  private bakeFigures(): void {
    for (const f of Object.values(this.figures)) f?.geometry.dispose();
    const opts = { cap: true, skinIndex: 2, model: this.model };
    this.figures = {
      stand: bakeFigure(this.lib, this.fieldKit, FIELDER_STAND, opts),
      walkA: bakeFigure(this.lib, this.fieldKit, FIELDER_WALK_A, opts),
      walkB: bakeFigure(this.lib, this.fieldKit, FIELDER_WALK_B, opts),
      crouch: bakeFigure(this.lib, this.fieldKit, FIELDER_CROUCH, opts),
      appeal: bakeFigure(this.lib, this.fieldKit, FIELDER_APPEAL, opts),
    };
  }

  private buildFielders(): void {
    for (let i = 0; i < 9; i++) {
      const fig = this.figures.stand!;
      const mesh = new THREE.Mesh(fig.geometry, fig.materials);
      mesh.castShadow = false;
      this.scene.add(mesh);
      this.fielders.push({ mesh, base: new THREE.Vector3(), dir: new THREE.Vector3(), slip: false });
    }
    const ump = bakeFigure(this.lib, this.umpireKit, UMPIRE_STAND, { cap: true, skinIndex: 3, darkShoes: true, model: this.model });
    this.squareLegUmpire = new THREE.Mesh(ump.geometry, ump.materials);
    this.scene.add(this.squareLegUmpire);
  }

  private setFigure(slot: FielderSlot, key: FigureKey): void {
    const fig = this.figures[key]!;
    if (slot.mesh.geometry !== fig.geometry) {
      slot.mesh.geometry = fig.geometry;
      slot.mesh.material = fig.materials;
    }
  }

  public setShadowQuality(enabled: boolean): void {
    this.shadowsOn = enabled;
    for (const rig of [this.bowler, this.batsman, this.nonStriker, this.keeper]) rig.setShadows(enabled);
  }

  public applyFormat(format: MatchFormat): void {
    const set = (k: KitMaterials, shirt: number, trousers: number, trim: number, helmet: number, pad: number, glove: number) => {
      k.shirt.color.setHex(shirt);
      k.trousers.color.setHex(trousers);
      k.trim.color.setHex(trim);
      k.helmet.color.setHex(helmet);
      k.pad.color.setHex(pad);
      k.glove.color.setHex(glove);
    };
    if (format === 'test') {
      set(this.batKit, 0xf4f2ea, 0xf1efe6, 0x1e3a5f, 0x1b2f52, 0xffffff, 0xf3f3ee);
      set(this.fieldKit, 0xf4f2ea, 0xf1efe6, 0x7a1f2b, 0x7a1f2b, 0xffffff, 0xe9e4d6);
    } else {
      // Limited overs: sky-blue batting side with darker trim, contrasting maroon fielding side.
      // Pads/gloves are a lighter tint of the trousers so they still read as pads.
      set(this.batKit, 0x5ab4ea, 0x1f4e79, 0x163a5c, 0x163a5c, 0x4f7fb0, 0xd7e9f7);
      set(this.fieldKit, 0x9b1d3a, 0x4a0f22, 0xf2c14e, 0x4a0f22, 0x8a3150, 0xf0d9a0);
    }
  }

  private poseIdle(): void {
    this.bowler.root.visible = false;
    this.placeDefaultField(true);
    this.batsman.mirrored = false;
    this.batsman.root.position.set(0.14, 0, 1.0);
    this.batsman.root.rotation.y = -Math.PI / 2;
    this.batsman.applyPose(BAT_STANCE);
    this.keeper.root.position.set(-0.6, 0, -16.5);
    this.keeper.applyPose(KEEPER_HANDS_ON_KNEES);
    this.nonStriker.root.position.set(1.25, 0, PITCH_LENGTH - 0.9);
    this.nonStriker.root.rotation.y = Math.PI;
    this.nonStriker.applyPose(NON_STRIKER_BASE);
  }

  private placeDefaultField(pace: boolean, legSign = 1): void {
    // positions for a right-hander (off side = -x); mirrored for left-handers
    const pacePos: [number, number, boolean][] = [
      [-1.9, -16.2, true],
      [-3.1, -15.6, true],
      [-4.3, -14.8, true],
      [-8.5, -10.5, true],
      [-24, 2, false],
      [-26, 18, false],
      [-12, 34, false],
      [12, 33, false],
      [26, 2, false],
    ];
    const spinPos: [number, number, boolean][] = [
      [-1.2, -1.9, true],
      [3.0, 2.3, true],
      [-15, 1, false],
      [-21, 15, false],
      [-10, 30, false],
      [10, 30, false],
      [21, 15, false],
      [38, -6, false],
      [-30, -30, false],
    ];
    const list = pace ? pacePos : spinPos;
    for (let i = 0; i < this.fielders.length; i++) {
      const s = this.fielders[i];
      const [x, z, slip] = list[i];
      s.base.set(x * legSign, 0, z);
      s.slip = slip;
      s.dir.set(0 - s.base.x, 0, 1.2 - s.base.z).normalize();
      s.mesh.position.copy(s.base);
      s.mesh.rotation.y = Math.atan2(s.dir.x, s.dir.z);
      this.setFigure(s, slip ? 'crouch' : 'stand');
    }
    if (this.squareLegUmpire) {
      this.squareLegUmpire.position.set(22 * legSign, 0, 1.3);
      this.squareLegUmpire.rotation.y = legSign > 0 ? -Math.PI / 2 : Math.PI / 2;
    }
  }

  // -------------------------------------------------------------------------
  // Per-delivery preparation (alignment of hand -> release and pad -> ball)
  // -------------------------------------------------------------------------
  public resetForDelivery(params: DeliveryParams, sim: SimulationResult, runupDuration: number): void {
    this.lastReset = [params, sim, runupDuration];
    this.params = params;
    this.impactTime = sim.impactTime;
    this.appealTr = Infinity;
    this.runupStart = -runupDuration;
    const spin = params.bowler.isSpinner;
    this.action = spin ? SPIN_ACTION : PACE_ACTION;
    const legSign = params.batsmanHand === 'right' ? 1 : -1;

    // Skin tones & looks derived from names/seed (deterministic)
    const h = hashString(params.bowler.name);
    this.bowler.setSkin(h % 5);
    this.batsman.setSkin((params.seed >>> 3) % 5);
    this.nonStriker.setSkin((params.seed >>> 7) % 5);

    // ---------------- Bowler: align bowling hand with release point -------------
    const b = this.bowler;
    b.root.visible = true;
    b.mirrored = params.bowler.arm === 'left';
    b.root.rotation.set(0, Math.PI, 0);
    b.root.position.set(0, 0, 0);
    b.applyPose(this.action.releasePose);
    const wrist = b.bowlingWrist();
    b.jointWorld(wrist, 0, -0.08, 0.02, this.tmp);
    b.root.position.set(params.releasePos.x - this.tmp.x, 0, params.releasePos.z - this.tmp.z);
    this.bowlerDy = THREE.MathUtils.clamp(params.releasePos.y - this.tmp.y, -0.09, 0.09);
    // veer away from the danger area after release (over: toward bowler's non-arm side)
    this.veer = params.bowlingSide === 'over' ? 1 : -1;
    this.bowlerSide = b.root.position.x < 0 ? -1 : 1;
    this.bowler.setOpacity(1);
    this.batsman.setOpacity(1);
    this.batsman.setMouth(0);

    const run = this.action.run;
    const tRun = this.action.gatherT - this.runupStart;
    // position profile f(u) = a u + (1-a) u^2 with end speed = runEndSpeed
    this.runDistance = (this.action.runEndSpeed * tRun) / 1.5;
    void run;

    // ---------------- Batsman: align struck pad with the impact point ----------
    const bat = this.batsman;
    bat.mirrored = params.batsmanHand === 'left';
    bat.root.rotation.set(0, legSign > 0 ? -Math.PI / 2 : Math.PI / 2, 0);
    bat.root.position.set(0.14 * legSign, 0, 1.0);
    this.shotClip = buildShotClip(params.shot);
    bat.applyPose(batImpactPose(params.shot));
    const knee = bat.jointWorld(bat.frontKnee(), 0, 0, 0, this.tmp);
    const ankle = bat.jointWorld(bat.frontAnkle(), 0, 0, 0, this.tmp2);
    const hip = bat.jointWorld(bat.mirrored ? J.hipR : J.hipL, 0, 0, 0, this.tmp3);
    let px: number;
    let pz: number;
    if (sim.impactPos.y <= knee.y + 0.03) {
      // shin / knee-roll of the pad
      const hImpact = Math.max(sim.impactPos.y, ankle.y + 0.04);
      const s = THREE.MathUtils.clamp((knee.y - hImpact) / Math.max(0.05, knee.y - ankle.y), -0.1, 0.95);
      px = knee.x + (ankle.x - knee.x) * s;
      pz = knee.z + (ankle.z - knee.z) * s;
    } else {
      // higher balls (back of a length / short) strike the thigh: align that point instead,
      // so the ball visibly meets the body exactly where the tracking says it did
      const s = THREE.MathUtils.clamp((sim.impactPos.y - knee.y) / Math.max(0.05, hip.y - knee.y), 0, 0.92);
      px = knee.x + (hip.x - knee.x) * s;
      pz = knee.z + (hip.z - knee.z) * s;
    }
    const dx = sim.impactPos.x - px;
    const dz = sim.impactPos.z - (BALL_RADIUS + 0.07) - pz;
    // world delta -> root-local -> authoring space
    if (params.missesBody) {
      this.strideOffset.set(0, 0, 0);
    } else {
      this.strideOffset.set(dx, 0, dz).applyAxisAngle(UP, -bat.root.rotation.y);
      if (bat.mirrored) this.strideOffset.x = -this.strideOffset.x;
      this.strideOffset.x = THREE.MathUtils.clamp(this.strideOffset.x, -0.6, 0.6);
      // Keep the batsman anchored tight around the stumps rather than drifting far leg-side
      this.strideOffset.z = THREE.MathUtils.clamp(this.strideOffset.z, -0.36, 0.42);
    }
    // Faint edges: bring the inside edge of the bat close to the line of the ball
    this.batEdgeShift = params.batFirst ? -0.15 : params.batAfterPad ? -0.1 : 0;

    // ---------------- Keeper -----------------------------------------------
    this.keeperStandsUp = spin;
    const offSign = -legSign;
    if (spin) this.keeper.root.position.set(offSign * 0.5, 0, -0.8);
    else this.keeper.root.position.set(offSign * 0.65, 0, -16.8);
    this.keeper.root.rotation.set(0, 0, 0);

    // ---------------- Non-striker (opposite side to the bowler) --------------
    const nsSide = params.releasePos.x > 0 ? -1 : 1;
    this.nonStriker.root.position.set(nsSide * 1.25, 0, PITCH_LENGTH - 0.9);
    this.nonStriker.root.rotation.set(0, Math.PI, 0);
    this.nsStartZ = 0;

    this.placeDefaultField(!spin, legSign);
    this.update(this.runupStart);
  }

  // -------------------------------------------------------------------------
  // Timeline
  // -------------------------------------------------------------------------
  public triggerAppeal(tr: number, intensity: number): void {
    this.appealTr = tr;
    this.appealIntensity = intensity;
  }

  public clearAppeal(): void {
    this.appealTr = Infinity;
  }

  /** Pose everyone for time `tr` (seconds relative to release). Allocation-free. */
  public update(tr: number): void {
    if (!this.params) return;
    this.updateBowler(tr);
    this.updateBatsman(tr);
    this.updateKeeper(tr);
    this.updateNonStriker(tr);
    this.updateFielders(tr);
    if (this.everyoneHidden) this.applyEveryoneHidden();
  }

  private bowlerPose(tr: number, out: Pose): Pose {
    const act = this.action;
    const gatherT = act.gatherT;
    const blendStart = gatherT - act.blend;
    const tRun = gatherT - this.runupStart;

    const runPathZ = (t: number) => {
      const u = (t - this.runupStart) / tRun;
      if (u <= 0) return act.gatherZ - this.runDistance;
      if (u <= 1) {
        const f = 0.5 * u + 0.5 * u * u;
        return act.gatherZ - this.runDistance + this.runDistance * f;
      }
      return act.gatherZ + (t - gatherT) * act.runEndSpeed; // extrapolate
    };

    if (tr < blendStart) {
      const u = THREE.MathUtils.clamp((tr - this.runupStart) / tRun, 0, 1);
      const amp = smoothstep(u * 5);
      gaitPose(runPathZ(tr), act.run, amp, STAND, out);
    } else if (tr < gatherT) {
      gaitPose(runPathZ(tr), act.run, 1, STAND, this.pB);
      act.clip.sample(gatherT, this.pC);
      const w = smoothstep((tr - blendStart) / act.blend);
      lerpPose(this.pB, this.pC, w, out);
      out[C.hipsPos + 2] = runPathZ(tr);
    } else {
      act.clip.sample(Math.min(tr, act.endT), out);
    }

    // small height correction so the hand meets the true release height
    const dyW = smoothstep((tr - gatherT) / 0.2) * (1 - smoothstep((tr - 0.15) / 0.3));
    out[C.hipsPos + 1] += this.bowlerDy * dyW;

    // run in well wide of the umpire (clear of his eye-line), angling onto the
    // crease only once past him, for the bound
    if (tr < -0.22) {
      const wide = 1.55 * (1 - smoothstep((tr + 0.65) / 0.43));
      const local = -this.bowlerSide * wide * (this.bowler.mirrored ? -1 : 1);
      out[C.hipsPos] += local;
      out[C.footL] += local;
      out[C.footR] += local;
    }

    // veer off the pitch after release
    if (tr > 0) {
      const v = this.veer * 1.25 * smoothstep(tr / (act.endT * 0.9));
      out[C.hipsPos] += v;
      out[C.footL] += v;
      out[C.footR] += v;
    }

    // appeal: no turning round — he stays as he finished his follow-through, facing
    // down the pitch, stands up and raises the bowling arm (finger up)
    if (tr > this.appealTr) {
      const w = smoothstep((tr - this.appealTr) / 0.38);
      wrapJointAngles(out);
      const k = this.appealIntensity;
      const pc = this.pC;
      pc.set(out);
      for (const j of [J.spine, J.chest]) {
        pc[j * 3] = -0.04;
        pc[j * 3 + 1] = 0;
        pc[j * 3 + 2] = 0;
      }
      pc[J.hips * 3] = 0.02;
      pc[J.neck * 3] = 0.02;
      pc[J.head * 3] = 0.02;
      // bowling arm: straight up on a big appeal, a raised bent arm on a soft one
      pc[J.shoulderR * 3] = -0.15 - 0.25 * (1 - k);
      pc[J.shoulderR * 3 + 1] = 0;
      pc[J.shoulderR * 3 + 2] = -2.98 + 0.4 * (1 - k);
      pc[J.elbowR * 3] = -0.1 - 0.4 * (1 - k);
      pc[J.elbowR * 3 + 1] = 0;
      pc[J.elbowR * 3 + 2] = 0;
      // other arm relaxed by the side
      pc[J.shoulderL * 3] = 0.05;
      pc[J.shoulderL * 3 + 1] = 0;
      pc[J.shoulderL * 3 + 2] = 0.12;
      pc[J.elbowL * 3] = -0.3;
      pc[J.elbowL * 3 + 1] = 0;
      pc[J.elbowL * 3 + 2] = 0;
      pc[C.hipsPos + 1] = Math.max(pc[C.hipsPos + 1], 0.95);
      // a little hop on big appeals
      const at = tr - this.appealTr;
      pc[C.hipsPos + 1] += k > 0.6 ? Math.max(0, Math.sin(Math.min(1, at / 0.45) * Math.PI)) * 0.08 * k : 0;
      lerpPose(out, pc, w, out);
    }
    return out;
  }

  private updateBowler(tr: number): void {
    if (tr < this.runupStart - 0.01) {
      this.bowler.root.visible = false;
      return;
    }
    this.bowler.root.visible = true;
    this.bowler.applyPose(this.bowlerPose(tr, this.pA));
    // appeal shout: mouth open while appealing
    const at = tr - this.appealTr;
    this.bowler.setMouth(at > 0 ? Math.min(1, at / 0.15) * (at < 1.6 ? 1 : Math.max(0, 1 - (at - 1.6) / 0.3)) : 0);
    this.keeper.setMouth(at > 0.05 ? Math.min(1, (at - 0.05) / 0.15) * (at < 1.4 ? 0.9 : 0) : 0);

  }

  private updateBatsman(tr: number): void {
    const out = this.pA;
    const ti = tr - this.impactTime;
    if (tr < -0.5) {
      out.set(BAT_STANCE);
      // gentle breathing / bat tap while waiting
      const breathe = Math.sin(tr * 2.2) * 0.006;
      out[C.hipsPos + 1] += breathe;
    } else if (tr < 0) {
      lerpPose(BAT_STANCE, BAT_READY, smoothstep((tr + 0.5) / 0.5), out);
    } else {
      this.shotClip.sample(ti, out);
    }
    if (tr >= 0) {
      const w = smoothstep((ti + 0.3) / 0.22);
      const ox = this.strideOffset.x * w;
      const oz = this.strideOffset.z * w;
      const backFoot = isBackFootShot(this.params!.shot);
      const kBack = backFoot ? 0.85 : 0.25;
      const kHipZ = backFoot ? 0.9 : 0.65;
      out[C.hipsPos] += ox;
      out[C.hipsPos + 2] += oz * kHipZ;
      out[C.footL] += ox;
      out[C.footL + 2] += oz;
      out[C.footR] += ox * kBack;
      out[C.footR + 2] += oz * kBack;
      out[C.batGrip] += ox;
      out[C.batGrip + 2] += oz * kHipZ + this.batEdgeShift * smoothstep((ti + 0.25) / 0.2);
    }
    this.batsman.applyPose(out);
  }

  private updateKeeper(tr: number): void {
    const out = this.pA;
    if (this.keeperStandsUp) {
      // squat while the spinner approaches, rise into a half-crouch at release
      const w = smoothstep((tr + 0.25) / 0.35);
      lerpPose(KEEPER_SQUAT, KEEPER_READY, w, out);
    } else {
      const w = smoothstep((tr + 0.7) / 0.55);
      lerpPose(KEEPER_HANDS_ON_KNEES, KEEPER_SQUAT, w, out);
      // rise slightly as the ball arrives
      const r = smoothstep((tr - this.impactTime + 0.25) / 0.3);
      if (r > 0) lerpPose(out, KEEPER_READY, r * 0.8, out);
    }
    if (tr > this.appealTr + 0.05) {
      const w = smoothstep((tr - this.appealTr - 0.05) / 0.35) * (0.6 + 0.4 * this.appealIntensity);
      lerpPose(out, KEEPER_APPEAL, w, out);
    }
    this.keeper.applyPose(out);
  }

  private updateNonStriker(tr: number): void {
    // backs up ~1.6 m as the bowler delivers
    const u = smoothstep((tr + 1.1) / 1.45);
    const d = this.nsStartZ + 1.6 * u;
    const speed = Math.sin(Math.PI * THREE.MathUtils.clamp((tr + 1.1) / 1.45, 0, 1));
    gaitPose(d, WALK, Math.min(1, speed * 1.6), NON_STRIKER_BASE, this.pA);
    // the right arm carries the bat; don't let it swing
    this.pA[J.shoulderR * 3] = -0.3;
    this.pA[J.elbowR * 3] = -0.35;
    this.nonStriker.applyPose(this.pA);
  }

  private updateFielders(tr: number): void {
    const walkT = THREE.MathUtils.clamp((tr + 1.4) / 1.3, 0, 1);
    const walkIn = smoothstep(walkT) * 1.6;
    const walking = walkT > 0 && walkT < 1;
    const appeal = tr > this.appealTr + 0.1;
    for (let i = 0; i < this.fielders.length; i++) {
      const s = this.fielders[i];
      if (s.slip) {
        s.mesh.position.copy(s.base);
        this.setFigure(s, appeal ? 'appeal' : 'crouch');
        continue;
      }
      s.mesh.position.copy(s.base).addScaledVector(s.dir, walkIn);
      if (appeal && i % 2 === 0) this.setFigure(s, 'appeal');
      else if (walking) this.setFigure(s, Math.floor((tr + 10) * 3.4 + i) % 2 === 0 ? 'walkA' : 'walkB');
      else this.setFigure(s, 'stand');
    }
  }

  // -------------------------------------------------------------------------
  // Queries for camera / ball
  // -------------------------------------------------------------------------
  /** Ball position while held by the bowler (run-up). */
  public getBallInHand(out: THREE.Vector3): THREE.Vector3 {
    return this.bowler.jointWorld(this.bowler.bowlingWrist(), 0, -0.08, 0.02, out);
  }

  /** Keeper eye position & a point to look at (down the pitch). */
  public getKeeperEye(outPos: THREE.Vector3, outTarget: THREE.Vector3): void {
    this.keeper.jointWorld(J.head, 0, 0.11, 0.09, outPos);
    if (this.keeperStandsUp) {
      outTarget.set(outPos.x * 0.5, Math.max(0.55, outPos.y * 0.6), PITCH_LENGTH * 0.62);
    } else {
      // standing back: eyes on the batsman, bowler framed above
      outTarget.set(outPos.x * 0.3, 1.0, 5.5);
    }
  }

  public setBatsmanOpacity(a: number): void {
    this.batsman.setOpacity(a);
  }

  private everyoneHidden = false;

  /** Hide / show every figure on the field (end-of-over trajectory view). */
  public setEveryoneVisible(v: boolean): void {
    this.everyoneHidden = !v;
    this.applyEveryoneHidden();
  }

  private applyEveryoneHidden(): void {
    const v = !this.everyoneHidden;
    this.bowler.root.visible = v;
    this.batsman.root.visible = v;
    this.nonStriker.root.visible = v;
    this.keeper.root.visible = v && this.keeperVisible;
    for (const f of this.fielders) f.mesh.visible = v;
    if (this.squareLegUmpire) this.squareLegUmpire.visible = v;
  }

  public setNonStrikerVisible(v: boolean): void {
    this.nonStriker.root.visible = v;
  }

  public setBowlerOpacity(a: number): void {
    this.bowler.setOpacity(a);
  }

  public getBowlerChest(out: THREE.Vector3): THREE.Vector3 {
    return this.bowler.jointWorld(J.chest, 0, 0.1, 0, out);
  }

  public getStrikerCentre(out: THREE.Vector3): THREE.Vector3 {
    return this.batsman.jointWorld(J.hips, 0, 0.2, 0, out);
  }

  public get deliverySide(): number {
    return this.bowlerSide;
  }

  public get bowlerVisible(): boolean {
    return this.bowler.root.visible;
  }

  public setKeeperVisible(visible: boolean): void {
    this.keeperVisible = visible;
    this.keeper.root.visible = visible;
  }

  public getLegSign(): number {
    return this.params?.batsmanHand === 'left' ? -1 : 1;
  }

  public get keeperUp(): boolean {
    return this.keeperStandsUp;
  }
}

export { BAT_READY };
