import * as THREE from 'three';
import { BALL_RADIUS, HALF_STUMP_WIDTH, PITCH_LENGTH, WIDE_LEG_OFFSET, WIDE_OFF_OFFSET } from '@shared/constants';
import { BatsmanHand, LbwVerdict, SimulationResult, TrajectorySample } from '@shared/types';

function makeLabelSprite(text: string, color: string): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgba(15,23,42,0.85)';
  ctx.beginPath();
  ctx.arc(32, 32, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 34px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 32, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  sp.scale.set(0.16, 0.16, 1);
  sp.renderOrder = 5;
  return sp;
}

interface TubeInfo {
  mesh: THREE.Mesh;
  ringZ: Float32Array;
  segs: number;
  radial: number;
}

/** Tracking tubes are as wide as the ball itself. */
const TUBE_R = BALL_RADIUS * 0.95;

const COLOR_GREEN = 0x22c55e;
const COLOR_RED = 0xef4444;
const COLOR_AMBER = 0xf59e0b;

function zoneColor(zone: string): number {
  if (zone === 'in_line' || zone === 'hitting' || zone === 'full_toss') return COLOR_GREEN;
  if (zone === 'umpires_call') return COLOR_AMBER;
  return COLOR_RED;
}

/**
 * Renders Hawk-Eye style ball tracking for Replay & DRS (Section 12).
 * Reuses a single Group and disposes geometries cleanly on hide.
 */
export class ReplayVisualizer {
  private group = new THREE.Group();
  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.group.visible = false;
    this.scene.add(this.group);
  }

  public show(sim: SimulationResult, verdict: LbwVerdict, batsmanHand: BatsmanHand): void {
    this.clear();
    this.group.visible = true;

    if (verdict.missesBody) {
      const legSign = batsmanHand === 'right' ? 1 : -1;
      const actualOffSide = sim.stumpsPos.x * legSign <= 0;
      const wx = verdict.wideLineX ?? (actualOffSide ? -legSign * WIDE_OFF_OFFSET : legSign * WIDE_LEG_OFFSET);
      const wideLine = new THREE.Mesh(
        new THREE.PlaneGeometry(0.06, 2.6),
        new THREE.MeshBasicMaterial({
          color: verdict.truth === 'UMPIRES_CALL' ? COLOR_AMBER : verdict.isWide ? COLOR_RED : COLOR_GREEN,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        })
      );
      wideLine.rotation.x = -Math.PI / 2;
      wideLine.position.set(wx, 0.016, 0.05);
      this.group.add(wideLine);
    } else {
      this.buildBands(batsmanHand);
    }

    // 2. Actual path (thick tube), white -> blue where it deviates from its natural line
    const actualPts: THREE.Vector3[] = [];
    for (const smp of sim.samples) {
      if (smp.t <= sim.impactTime + 1e-4) actualPts.push(new THREE.Vector3(smp.pos.x, smp.pos.y, smp.pos.z));
    }
    actualPts.push(new THREE.Vector3(sim.impactPos.x, sim.impactPos.y, sim.impactPos.z));
    const nat = sim.naturalSamples;
    const naturalXAt = (z: number): number => {
      if (nat.length === 0) return 0;
      for (let i = 1; i < nat.length; i++) {
        const a = nat[i - 1].pos;
        const b = nat[i].pos;
        if ((a.z - z) * (b.z - z) <= 0) {
          const f = (z - a.z) / ((b.z - a.z) || 1);
          return a.x + (b.x - a.x) * f;
        }
      }
      return nat[nat.length - 1].pos.x;
    };
    const white = new THREE.Color(0xffffff);
    const sky = new THREE.Color(0x38bdf8);
    const deep = new THREE.Color(0x1d4ed8);
    const tmpC = new THREE.Color();
    this.actual = this.buildTube(actualPts, TUBE_R, (p) => {
      const dev = Math.abs(p.x - naturalXAt(p.z));
      // white on its natural line -> sky blue (~10 cm off) -> deep blue (25 cm+)
      if (dev < 0.1) return tmpC.copy(white).lerp(sky, Math.max(0, (dev - 0.02) / 0.08));
      return tmpC.copy(sky).lerp(deep, Math.min(1, (dev - 0.1) / 0.15));
    }, 1);

    // 3. Thick dashed natural line (where the ball would have gone without movement)
    const natPts = nat.map((n) => new THREE.Vector3(n.pos.x, n.pos.y, n.pos.z));
    if (natPts.length >= 2) {
      const natClean: THREE.Vector3[] = [];
      for (const p of natPts) if (!natClean.length || natClean[natClean.length - 1].distanceToSquared(p) > 1e-6) natClean.push(p);
      if (natClean.length >= 2) {
        const curve = new THREE.CatmullRomCurve3(natClean, false, 'centripetal');
        const totalLen = curve.getLength();
        const dashLen = 0.24;
        const stepLen = 0.42;
        const count = Math.max(1, Math.floor(totalLen / stepLen));
        const dashGeo = new THREE.CylinderGeometry(BALL_RADIUS * 0.24, BALL_RADIUS * 0.24, dashLen, 8);
        dashGeo.rotateX(Math.PI / 2);
        const dashMat = new THREE.MeshBasicMaterial({
          color: 0xf1f5f9,
          transparent: true,
          opacity: 0.85,
        });
        const dashes = new THREE.InstancedMesh(dashGeo, dashMat, count);
        const dummy = new THREE.Object3D();
        const pt = new THREE.Vector3();
        const tan = new THREE.Vector3();
        for (let i = 0; i < count; i++) {
          const u = Math.min(1, ((i + 0.5) * stepLen) / Math.max(0.01, totalLen));
          curve.getPointAt(u, pt);
          curve.getTangentAt(u, tan);
          dummy.position.copy(pt);
          dummy.lookAt(pt.clone().add(tan));
          dummy.updateMatrix();
          dashes.setMatrixAt(i, dummy.matrix);
        }
        dashes.instanceMatrix.needsUpdate = true;
        dashes.renderOrder = 3;
        this.group.add(dashes);
      }
    }

    // 4. Predicted path from impact to the stumps (thick blue)
    const predPts = sim.predictedSamples.map((p) => new THREE.Vector3(p.pos.x, p.pos.y, p.pos.z));
    const blue = new THREE.Color(0x3b82f6);
    this.predicted = predPts.length >= 2 ? this.buildTube(predPts, TUBE_R, () => blue, 0.8) : null;

    // 5. Markers: pitching, impact, and translucent ball at stumps (revealed as the ball passes)
    this.pitchMarker = null;
    this.bounceT = 0;
    if (sim.bouncePos) {
      const pitchMarker = new THREE.Mesh(
        new THREE.CylinderGeometry(BALL_RADIUS * 1.6, BALL_RADIUS * 1.6, 0.006, 20),
        new THREE.MeshBasicMaterial({ color: zoneColor(verdict.pitching) })
      );
      pitchMarker.position.set(sim.bouncePos.x, 0.012, sim.bouncePos.z);
      this.group.add(pitchMarker);
      this.pitchMarker = pitchMarker;
      this.bounceT = sim.bounceTime ?? 0;
    }

    const impactMarker = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_RADIUS * 1.25, 14, 10),
      new THREE.MeshBasicMaterial({ color: zoneColor(verdict.impact) })
    );
    impactMarker.position.set(sim.impactPos.x, sim.impactPos.y, sim.impactPos.z);
    this.group.add(impactMarker);
    this.impactMarker = impactMarker;
    this.impactT = sim.impactTime;

    const stumpsBall = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_RADIUS * 1.15, 18, 14),
      new THREE.MeshBasicMaterial({
        color: zoneColor(verdict.wickets),
        transparent: true,
        opacity: 0.75,
      })
    );
    stumpsBall.position.set(sim.stumpsPos.x, sim.stumpsPos.y, 0);
    this.group.add(stumpsBall);
    this.stumpsBall = stumpsBall;
    this.endT = sim.predictedSamples.length ? sim.predictedSamples[sim.predictedSamples.length - 1].t : sim.impactTime;

    // 6. Offside Hawk-Eye status card (PITCHING / IMPACT / WICKETS) — LBW only
    if (!verdict.missesBody) {
      const offSign = batsmanHand === 'right' ? -1 : 1;
      const cardCanvas = document.createElement('canvas');
      cardCanvas.width = 512;
      cardCanvas.height = 280;
      const cardTex = new THREE.CanvasTexture(cardCanvas);
      cardTex.colorSpace = THREE.SRGBColorSpace;
      const cardSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: cardTex, transparent: true, depthTest: false })
      );
      cardSprite.scale.set(0.95, 0.52, 1);
      cardSprite.position.set(offSign * 0.72, 0.58, 2.8);
      cardSprite.renderOrder = 6;
      this.group.add(cardSprite);
      this.lbwCardCanvas = cardCanvas;
      this.lbwCardTex = cardTex;
      this.lbwCardVerdict = verdict;
      this.lbwCardStage = -1;
    }

    this.setProgress(0, 99);
  }

  // ---------------------------------------------------------------------------
  private actual: TubeInfo | null = null;
  private predicted: TubeInfo | null = null;
  private pitchMarker: THREE.Mesh | null = null;
  private impactMarker: THREE.Mesh | null = null;
  private stumpsBall: THREE.Mesh | null = null;
  private lbwCardCanvas: HTMLCanvasElement | null = null;
  private lbwCardTex: THREE.CanvasTexture | null = null;
  private lbwCardVerdict: LbwVerdict | null = null;
  private lbwCardStage = -1;
  private bounceT = 0;
  private impactT = 0;
  private endT = 0;

  private buildTube(
    pts: THREE.Vector3[],
    radius: number,
    colorAt: (p: THREE.Vector3) => THREE.Color,
    opacity: number
  ): TubeInfo {
    // de-duplicate near-identical points (Catmull-Rom dislikes zero-length segments)
    const clean: THREE.Vector3[] = [];
    for (const p of pts) if (!clean.length || clean[clean.length - 1].distanceToSquared(p) > 1e-6) clean.push(p);
    if (clean.length < 2) clean.push(clean[0].clone().add(new THREE.Vector3(0, 0, -0.01)));
    const curve = new THREE.CatmullRomCurve3(clean, false, 'centripetal');
    const segs = Math.min(400, Math.max(8, Math.round(curve.getLength() * 14)));
    const radial = 14;
    const geo = new THREE.TubeGeometry(curve, segs, radius, radial, false);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const ringZ = new Float32Array(segs + 1);
    const p = new THREE.Vector3();
    for (let i = 0; i <= segs; i++) {
      curve.getPointAt(i / segs, p);
      ringZ[i] = p.z;
      const c = colorAt(p);
      for (let r = 0; r <= radial; r++) {
        const vi = i * (radial + 1) + r;
        colors[vi * 3] = c.r;
        colors[vi * 3 + 1] = c.g;
        colors[vi * 3 + 2] = c.b;
      }
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    // lit material so the path reads as a solid, ball-width cylinder (Hawk-Eye style)
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.45,
        metalness: 0.05,
        emissive: 0x222222,
        transparent: opacity < 1,
        opacity,
        depthWrite: opacity >= 0.85,
      })
    );
    mesh.renderOrder = 2;
    this.group.add(mesh);
    return { mesh, ringZ, segs, radial };
  }

  /** Reveal the tracking up to simulation time `t` (ball at depth `ballZ`). */
  public setProgress(t: number, ballZ: number): void {
    const reveal = (tube: TubeInfo | null, z: number) => {
      if (!tube) return;
      let n = 0;
      while (n < tube.segs && tube.ringZ[n + 1] >= z) n++;
      tube.mesh.geometry.setDrawRange(0, n * tube.radial * 6);
    };
    reveal(this.actual, t <= this.impactT ? ballZ : -1e9);
    reveal(this.predicted, t <= this.impactT ? 1e9 : ballZ);
    if (this.pitchMarker) this.pitchMarker.visible = t >= this.bounceT;
    if (this.impactMarker) this.impactMarker.visible = t >= this.impactT;
    if (this.stumpsBall) this.stumpsBall.visible = t >= this.endT - 1e-3;
    this.updateLbwCard(t);
  }

  private updateLbwCard(t: number): void {
    if (!this.lbwCardCanvas || !this.lbwCardTex || !this.lbwCardVerdict) return;
    const v = this.lbwCardVerdict;
    const isFullToss = v.pitching === 'full_toss';
    const showPitched = !isFullToss && t >= this.bounceT;
    const showImpact = t >= this.impactT;
    const showWickets = t >= this.endT - 1e-3;
    const stage = (showPitched ? 1 : 0) | (showImpact ? 2 : 0) | (showWickets ? 4 : 0);
    if (stage === this.lbwCardStage) return;
    this.lbwCardStage = stage;

    const pitchLabel =
      v.pitching === 'in_line'
        ? 'IN LINE'
        : v.pitching === 'full_toss'
          ? 'FULL TOSS'
          : v.pitching === 'outside_off'
            ? 'OUTSIDE OFF'
            : 'OUTSIDE LEG';
    const pitchColor =
      v.pitching === 'in_line' || v.pitching === 'full_toss'
        ? '#ef4444'
        : v.pitching === 'outside_off'
          ? '#f59e0b'
          : '#22c55e';

    const impactLabel =
      v.impact === 'in_line'
        ? 'IN LINE'
        : v.impact === 'umpires_call'
          ? "UMPIRE'S CALL"
          : v.impact === 'outside_off'
            ? v.shotOffered
              ? 'OUTSIDE OFF'
              : 'NO SHOT · OFF'
            : 'OUTSIDE LEG';
    const impactColor =
      v.impact === 'in_line' || (v.impact === 'outside_off' && !v.shotOffered)
        ? '#ef4444'
        : v.impact === 'umpires_call'
          ? '#f59e0b'
          : '#22c55e';

    const wicketsLabel =
      v.wickets === 'hitting' ? 'HITTING' : v.wickets === 'umpires_call' ? "UMPIRE'S CALL" : 'MISSING';
    const wicketsColor =
      v.wickets === 'hitting' ? '#ef4444' : v.wickets === 'umpires_call' ? '#f59e0b' : '#22c55e';

    const rows = [
      { title: 'PITCHED', active: showPitched, value: pitchLabel, color: pitchColor },
      { title: 'IMPACT', active: showImpact, value: impactLabel, color: impactColor },
      { title: 'WICKETS', active: showWickets, value: wicketsLabel, color: wicketsColor },
    ];

    const ctx = this.lbwCardCanvas.getContext('2d')!;
    const W = this.lbwCardCanvas.width;
    const H = this.lbwCardCanvas.height;
    ctx.clearRect(0, 0, W, H);

    // Card background with subtle drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.90)';
    ctx.beginPath();
    ctx.roundRect(12, 10, W - 24, H - 22, 18);
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.roundRect(12, 10, W - 24, H - 22, 18);
    ctx.stroke();

    // Header strip + top accent bar
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.roundRect(28, 22, 48, 4, 2);
    ctx.fill();

    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('BALL TRACKING', 86, 25);

    const startY = 44;
    const rowH = (H - startY - 18) / 3;
    const pillW = 248;
    const pillX = W - 26 - pillW;

    rows.forEach((row, i) => {
      const y = startY + i * rowH;
      const boxY = y + 5;
      const boxH = rowH - 10;

      // Dark label row container
      ctx.fillStyle = 'rgba(30, 41, 59, 0.92)';
      ctx.beginPath();
      ctx.roundRect(24, boxY, W - 48, boxH, 10);
      ctx.fill();

      // Left title
      ctx.font = 'bold 23px Arial, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = row.active ? '#f8fafc' : '#94a3b8';
      ctx.fillText(row.title, 40, boxY + boxH / 2);

      // Right colored status pill
      ctx.fillStyle = row.active ? row.color : 'rgba(51, 65, 85, 0.65)';
      ctx.beginPath();
      ctx.roundRect(pillX, boxY + 4, pillW, boxH - 8, 8);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.font = 'bold 21px Arial, sans-serif';
      ctx.fillStyle = row.active ? '#ffffff' : '#94a3b8';
      ctx.fillText(row.active ? row.value : '—', pillX + pillW / 2, boxY + boxH / 2);
    });

    this.lbwCardTex.needsUpdate = true;
  }

  private buildBands(batsmanHand: BatsmanHand): void {
    // 1. Wicket-to-wicket pitch shade + off/leg tints
    const centerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const centerBand = new THREE.Mesh(
      new THREE.PlaneGeometry(HALF_STUMP_WIDTH * 2, PITCH_LENGTH),
      centerMat
    );
    centerBand.rotation.x = -Math.PI / 2;
    centerBand.position.set(0, 0.015, PITCH_LENGTH / 2);
    this.group.add(centerBand);

    const offSign = batsmanHand === 'right' ? -1 : 1;
    const offBand = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, PITCH_LENGTH),
      new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      })
    );
    offBand.rotation.x = -Math.PI / 2;
    offBand.position.set(offSign * (HALF_STUMP_WIDTH + 0.55), 0.014, PITCH_LENGTH / 2);
    this.group.add(offBand);

    const legBand = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, PITCH_LENGTH),
      new THREE.MeshBasicMaterial({
        color: 0xf87171,
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
      })
    );
    legBand.rotation.x = -Math.PI / 2;
    legBand.position.set(-offSign * (HALF_STUMP_WIDTH + 0.55), 0.014, PITCH_LENGTH / 2);
    this.group.add(legBand);

  }

  /** End-of-over view: the actual path of every ball in the over, one colour each. */
  public showOver(balls: { samples: TrajectorySample[]; color: string; label: string }[], batsmanHand: BatsmanHand): void {
    this.clear();
    this.group.visible = true;
    this.buildBands(batsmanHand);
    this.actual = null;
    this.predicted = null;
    for (const b of balls) {
      const pts = b.samples.map((s) => new THREE.Vector3(s.pos.x, s.pos.y, s.pos.z));
      if (pts.length < 2) continue;
      const col = new THREE.Color(b.color);
      this.buildTube(pts, TUBE_R * 0.8, () => col, 0.92);
      // number tag at the pad end
      const end = pts[pts.length - 1];
      const tag = makeLabelSprite(b.label, b.color);
      tag.position.set(end.x, end.y + 0.22, end.z + 0.05);
      this.group.add(tag);
      // pitching spot
      for (let i = 1; i < b.samples.length; i++) {
        if (b.samples[i].vel.y > 0 && b.samples[i - 1].vel.y <= 0) {
          const disc = new THREE.Mesh(
            new THREE.CylinderGeometry(BALL_RADIUS * 1.4, BALL_RADIUS * 1.4, 0.006, 18),
            new THREE.MeshBasicMaterial({ color: col })
          );
          disc.position.set(b.samples[i].pos.x, 0.012, b.samples[i].pos.z);
          this.group.add(disc);
          break;
        }
      }
    }
  }

  public get endTime(): number {
    return this.endT;
  }

  public hide(): void {
    this.group.visible = false;
    this.clear();
  }

  private clear(): void {
    this.lbwCardCanvas = null;
    this.lbwCardTex = null;
    this.lbwCardVerdict = null;
    this.lbwCardStage = -1;
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.group.remove(child);
      if (child instanceof THREE.Sprite) {
        child.material.map?.dispose();
        child.material.dispose();
      } else if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }
  }
}
