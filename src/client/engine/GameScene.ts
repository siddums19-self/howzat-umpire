import * as THREE from 'three';
import { BALL_RADIUS, UMPIRE_EYE_HEIGHT, UMPIRE_Z } from '@shared/constants';
import {
  CameraView,
  Conditions,
  DeliveryParams,
  LbwVerdict,
  MatchFormat,
  PitchType,
  SimulationResult,
  TrajectorySample,
} from '@shared/types';
import { AudioEngine } from '../audio/AudioEngine';
import { CameraController } from './CameraController';
import { PlayerManager } from './PlayerManager';
import { QualityConfig, QualityManager } from './QualityManager';
import { ReplayVisualizer } from './ReplayVisualizer';
import { StadiumBuilder } from './StadiumBuilder';

export type ScenePhase =
  | 'idle'
  | 'runup'
  | 'delivery'
  | 'appeal'
  | 'decision'
  | 'replay'
  | 'result';

export interface SceneCallbacks {
  onBallDead: () => void;
  onAppeal: (intensity: number) => void;
  onContextLost: (lost: boolean) => void;
  onFpsUpdate: (fps: number, tier: string) => void;
  onResultOrbitStart?: () => void;
}

export class GameScene {
  private canvas: HTMLCanvasElement;
  private renderer!: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private qualityManager: QualityManager;
  private callbacks: SceneCallbacks;
  public readonly audio: AudioEngine;

  private stadium!: StadiumBuilder;
  private players!: PlayerManager;
  private cameraCtrl!: CameraController;
  private replayVis!: ReplayVisualizer;

  private ballMesh!: THREE.Mesh;
  private rafId = 0;
  private isPaused = false;
  private isContextLost = false;
  private lastTimeMs = 0;

  private phase: ScenePhase = 'idle';
  private phaseElapsed = 0;
  private runupDuration = 1.6;
  private currentSim: SimulationResult | null = null;
  private currentParams: DeliveryParams | null = null;
  private bounceTriggered = false;
  private impactTriggered = false;
  private appealTriggered = false;
  private deadTriggered = false;
  private lastFootstepAt = 0;
  private replayDuration = 2.6;
  private replaySpeed = 0.4;
  private onReplayComplete?: () => void;

  private currentConditions: Conditions = 'day';
  private currentPitch: PitchType = 'flat';
  private currentFormat: MatchFormat = 'test';

  private readonly tmpVec = new THREE.Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    qualityManager: QualityManager,
    callbacks: SceneCallbacks,
    audio: AudioEngine
  ) {
    this.canvas = canvas;
    this.qualityManager = qualityManager;
    this.callbacks = callbacks;
    this.audio = audio;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, 1, 0.08, 1100);
    this.camera.position.set(0, UMPIRE_EYE_HEIGHT, UMPIRE_Z);

    this.initRenderer();
    this.stadium = new StadiumBuilder(this.scene);
    this.players = new PlayerManager(this.scene);
    this.cameraCtrl = new CameraController(this.camera, this.players);
    this.replayVis = new ReplayVisualizer(this.scene);
    this.buildBall();

    this.applyQuality(this.qualityManager.getConfig());
    this.applyMatchEnvironment('day', 'flat', 'test');
    this.handleResize();

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);
    window.addEventListener('pointerdown', this.handleOrbitPointerDown);
    window.addEventListener('pointermove', this.handleOrbitPointerMove);
    window.addEventListener('pointerup', this.handleOrbitPointerUp);
    window.addEventListener('pointercancel', this.handleOrbitPointerUp);
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);

    this.lastTimeMs = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private initRenderer(): void {
    const cfg = this.qualityManager.getConfig();
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: cfg.antialias,
        powerPreference: 'high-performance',
      });
    } catch {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: false,
      });
    }
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = cfg.shadowsEnabled;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  public applyQuality(cfg: QualityConfig): void {
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.dprCap);
    const shadowsChanged = this.renderer.shadowMap.enabled !== cfg.shadowsEnabled;
    this.renderer.setPixelRatio(dpr);
    this.renderer.shadowMap.enabled = cfg.shadowsEnabled;
    this.renderer.shadowMap.type = cfg.tier === 'high' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
    this.stadium?.setShadowMapSize(cfg.shadowMapSize);
    this.stadium?.buildCrowd(Math.round(18000 * cfg.crowdMultiplier));
    this.stadium?.applyEnvironment(
      this.currentConditions,
      this.currentPitch,
      this.currentFormat,
      cfg.shadowsEnabled,
      cfg.tier === 'high'
    );
    this.players?.setShadowQuality(cfg.shadowsEnabled);
    // Only recompile shaders when shadow-map state actually toggles on/off
    if (shadowsChanged) {
      this.scene.traverse((o) => {
        const m = (o as THREE.Mesh).material;
        if (Array.isArray(m)) m.forEach((x) => (x.needsUpdate = true));
        else if (m) (m as THREE.Material).needsUpdate = true;
      });
    }
    this.handleResize();
  }

  public applyMatchEnvironment(
    conditions: Conditions,
    pitch: PitchType,
    format: MatchFormat
  ): void {
    this.currentConditions = conditions;
    this.currentPitch = pitch;
    this.currentFormat = format;
    const cfg = this.qualityManager.getConfig();
    this.stadium.applyEnvironment(conditions, pitch, format, cfg.shadowsEnabled, cfg.tier === 'high');
    this.players.applyFormat(format);
    if (this.ballMesh) {
      const bMat = this.ballMesh.material as THREE.MeshStandardMaterial;
      bMat.map = format === 'test' ? this.ballTexRed : this.ballTexWhite;
      bMat.needsUpdate = true;
    }
  }

  public setCameraView(view: CameraView): void {
    this.holdReplayView = false;
    this.resetOrbitDrag();
    this.cameraCtrl.setView(view);
    this.players.setKeeperVisible(view !== 'keeper');
  }

  public setResultOrbitEnabled(enabled: boolean): void {
    this.allowResultOrbit = enabled;
    if (!enabled) this.resetOrbitDrag();
  }

  /** Big-screen scoreboard content (over.ball, umpire points, decision timer). */
  public updateScoreboard(overBall: string, points: number, timer: number | null, speedKmh: number | null = null): void {
    this.stadium.updateScoreboard(overBall, points, timer, speedKmh);
  }

  public getCameraView(): CameraView {
    return this.cameraCtrl.getView();
  }

  private ballTexRed = GameScene.makeBallTexture('#9e1424', '#f3e6c8');
  private ballTexWhite = GameScene.makeBallTexture('#f4f4ef', '#1f2937');

  private static makeBallTexture(leather: string, seam: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = leather;
    ctx.fillRect(0, 0, 128, 64);
    // primary seam (equator band) with stitching
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(0, 29, 128, 6);
    ctx.fillStyle = seam;
    for (let x = 0; x < 128; x += 4) {
      ctx.fillRect(x, 28, 2, 2);
      ctx.fillRect(x + 1, 34, 2, 2);
    }
    // quarter seams
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.moveTo(32, 0);
    ctx.lineTo(32, 64);
    ctx.moveTo(96, 0);
    ctx.lineTo(96, 64);
    ctx.stroke();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private buildBall(): void {
    const ballGeo = new THREE.SphereGeometry(BALL_RADIUS, 20, 14);
    const ballMat = new THREE.MeshStandardMaterial({
      map: this.ballTexRed,
      roughness: 0.32,
      metalness: 0.05,
    });
    this.ballMesh = new THREE.Mesh(ballGeo, ballMat);
    this.ballMesh.castShadow = true;
    this.ballMesh.visible = false;
    this.scene.add(this.ballMesh);
  }

  public startDelivery(params: DeliveryParams, sim: SimulationResult): void {
    this.replayVis.hide();
    this.currentParams = params;
    this.currentSim = sim;
    this.phase = 'runup';
    this.phaseElapsed = 0;
    this.runupDuration = params.bowler.isSpinner ? 1.6 : 2.6;
    this.bounceTriggered = false;
    this.impactTriggered = false;
    this.appealTriggered = false;
    this.deadTriggered = false;
    this.lastFootstepAt = 0;
    this.ballMesh.visible = true;
    this.stadium.hidePitchMark();
    this.stadium.resetStumps();
    this.holdReplayView = false;
    this.overView = false;
    this.resetOrbitDrag();

    this.applyMatchEnvironment(params.conditions, params.pitch, params.format);
    this.players.resetForDelivery(params, sim, this.runupDuration);
    this.players.setKeeperVisible(this.cameraCtrl.getView() !== 'keeper');
  }

  /** End-of-over view: every ball's actual path, seen straight down the pitch. */
  public showOverSummary(balls: { samples: TrajectorySample[]; color: string; label: string }[]): void {
    this.overView = true;
    this.replayVis.showOver(balls, this.currentParams?.batsmanHand ?? 'right');
    this.ballMesh.visible = false;
    // nothing on the field but the stumps and the six paths
    this.players.setEveryoneVisible(false);
    this.stadium.resetStumps();
    // high and straight behind the bowler's arm: the whole of every path in view
    const portrait = this.camera.aspect < 1;
    this.camera.fov = portrait ? 46 : 22;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(0, portrait ? 4.0 : 3.4, UMPIRE_Z + (portrait ? 3.5 : 4.0));
    this.camera.lookAt(0, portrait ? 0.6 : 1.05, 7.5);
  }

  /** Leaving the match: stop the ball / replay so nothing fires behind the menu. */
  public abortToIdle(): void {
    this.clearOverSummary();
    this.phase = 'idle';
    this.onReplayComplete = undefined;
    this.replayVis.hide();
    this.ballMesh.visible = false;
    this.holdReplayView = false;
    this.players.setBatsmanOpacity(1);
  }

  public clearOverSummary(): void {
    if (!this.overView) return;
    this.overView = false;
    this.replayVis.hide();
    this.players.setEveryoneVisible(true);
    this.holdReplayView = false;
  }

  private overView = false;

  public setPhase(phase: ScenePhase): void {
    this.phase = phase;
  }

  public setPaused(paused: boolean): void {
    this.isPaused = paused;
    if (!paused) {
      this.lastTimeMs = performance.now();
    }
  }

  public startReplay(verdict: LbwVerdict, onComplete: () => void, replaySpeed = 0.4): void {
    if (!this.currentSim || !this.currentParams) {
      onComplete();
      return;
    }
    this.phase = 'replay';
    this.phaseElapsed = 0;
    this.replaySpeed = replaySpeed;
    this.onReplayComplete = onComplete;
    this.ballMesh.visible = true;
    // Replay is always Umpire FPV: show the keeper again, re-run the action without appeals
    this.players.setKeeperVisible(true);
    this.players.clearAppeal();
    const rMode = verdict.missesBody ? 'wide' : 'lbw';
    this.cameraCtrl.setReplayMode(rMode);
    this.replayVis.show(this.currentSim, verdict, this.currentParams.batsmanHand);
    this.replayVerdict = verdict;
    this.stumpsHit = false;
    this.stadium.resetStumps();
    // slow motion (0.4x normally, 0.5x in Time Attack) from release until the ball crosses the stumps, then a short hold
    this.replayDuration = Math.max(2.0, this.replayVis.endTime / this.replaySpeed + 1.1);
    // ghost the batsman so the ball's path behind the pad is visible
    this.players.setBatsmanOpacity(rMode === 'lbw' ? 0.35 : 1.0);
  }

  private sampleTrajectory(samples: TrajectorySample[], t: number, out: THREE.Vector3): void {
    if (samples.length === 0) return;
    if (t <= samples[0].t) {
      out.set(samples[0].pos.x, samples[0].pos.y, samples[0].pos.z);
      return;
    }
    const last = samples[samples.length - 1];
    if (t >= last.t) {
      out.set(last.pos.x, last.pos.y, last.pos.z);
      return;
    }
    let lo = 0;
    let hi = samples.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].t <= t) lo = mid;
      else hi = mid;
    }
    const a = samples[lo];
    const b = samples[hi];
    const alpha = (t - a.t) / Math.max(1e-6, b.t - a.t);
    out.set(
      a.pos.x + alpha * (b.pos.x - a.pos.x),
      a.pos.y + alpha * (b.pos.y - a.pos.y),
      a.pos.z + alpha * (b.pos.z - a.pos.z)
    );
  }

  private update(dt: number, nowMs: number): void {
    this.phaseElapsed += dt;
    this.stadium.updateCrowd(nowMs);
    this.stadium.updateDust(dt);
    this.stadium.updateStumps(dt);

    const isReplay = this.phase === 'replay';

    if (isReplay && this.currentSim) {
      const slowT = Math.min(this.replayVis.endTime, this.phaseElapsed * this.replaySpeed);
      if (slowT <= this.currentSim.impactTime) this.sampleTrajectory(this.currentSim.samples, slowT, this.tmpVec);
      else this.sampleTrajectory(this.currentSim.predictedSamples, slowT, this.tmpVec);
      this.ballMesh.position.copy(this.tmpVec);
      this.replayVis.setProgress(slowT, this.tmpVec.z);
      if (!this.stumpsHit && this.replayVerdict && !this.replayVerdict.missesBody && slowT >= this.replayVis.endTime - 1e-3 && this.replayVerdict.wickets !== 'missing') {
        this.stumpsHit = true;
        this.stadium.dislodgeStumps(this.currentSim.stumpsPos.x, this.currentSim.stumpsPos.y, this.replayVerdict.wickets === 'umpires_call');
        this.audio.playStumpsHit();
      }
      this.players.update(slowT);
      this.cameraCtrl.update(nowMs, true, Math.min(1, (this.phaseElapsed * this.replaySpeed) / Math.max(0.1, this.replayVis.endTime)), dt);
      this.updateBowlerClearance(dt);
      if (this.phaseElapsed >= this.replayDuration) {
        this.phase = 'result';
        this.holdReplayView = true;
        this.stadium.resetStumps();
        this.initResultOrbit();
        const cb = this.onReplayComplete;
        this.onReplayComplete = undefined;
        cb?.();
      }
      return;
    }

    if (this.phase === 'runup' && this.currentParams) {
      const p = Math.min(1, this.phaseElapsed / this.runupDuration);
      this.players.update(this.phaseElapsed - this.runupDuration);
      this.players.getBallInHand(this.tmpVec);
      this.ballMesh.position.copy(this.tmpVec);
      const stepInterval = this.currentParams.bowler.isSpinner ? 0.28 : 0.24 - p * 0.08;
      if (this.phaseElapsed - this.lastFootstepAt >= stepInterval) {
        this.lastFootstepAt = this.phaseElapsed;
        this.audio.playFootstep(true);
      }
      if (p >= 1) {
        this.phase = 'delivery';
        this.phaseElapsed = 0;
        this.ballMesh.visible = true;
        const v = this.currentParams.releaseVel;
        this.audio.playRelease(this.currentParams.bowler.isSpinner, Math.hypot(v.x, v.y, v.z) * 3.6);
      }
    } else if (
      (this.phase === 'delivery' || this.phase === 'appeal' || this.phase === 'decision') &&
      this.currentSim &&
      this.currentParams
    ) {
      const t = this.phaseElapsed;
      this.sampleTrajectory(this.currentSim.samples, t, this.tmpVec);
      this.ballMesh.position.copy(this.tmpVec);
      this.ballMesh.rotation.x -= dt * (this.currentParams.spinRpm / 60) * 2;

      this.players.update(t);

      if (
        !this.bounceTriggered &&
        this.currentSim.bounceTime !== null &&
        this.currentSim.bouncePos !== null &&
        t >= this.currentSim.bounceTime
      ) {
        this.bounceTriggered = true;
        const v = this.currentParams.releaseVel;
        this.audio.playPitchBounce(this.currentParams.pitch, Math.hypot(v.x, v.y, v.z) * 3.6);
        this.stadium.showPitchMark(this.currentSim.bouncePos);
        if (this.currentParams.pitch === 'dusty') {
          this.stadium.triggerDustPuff(this.currentSim.bouncePos);
        }
      }

      if (!this.impactTriggered && t >= this.currentSim.impactTime) {
        this.impactTriggered = true;
        if (!this.currentParams.missesBody) {
          this.audio.playPadImpact(
            this.currentParams.hasEdge,
            this.currentParams.difficulty === 'easy'
          );
        }
      }

      if (!this.appealTriggered && t >= this.currentSim.impactTime + 0.15) {
        this.appealTriggered = true;
        this.phase = 'appeal';
        this.players.triggerAppeal(t, this.currentParams.appealIntensity);
        this.stadium.triggerCrowdSurge(nowMs);
        this.audio.playHowzat();
        this.callbacks.onAppeal(this.currentParams.appealIntensity);
      }

      if (!this.deadTriggered && t >= this.currentSim.ballDeadTime) {
        this.deadTriggered = true;
        this.phase = 'decision';
        this.callbacks.onBallDead();
      }
    }
    // After the replay, hold the zoomed replay view until the next ball (or a view change)
    if (this.overView) return;
    if (this.phase === 'result' && this.holdReplayView) {
      if (this.allowResultOrbit && this.orbitStarted) {
        const horiz = Math.cos(this.orbitElevation) * this.orbitDist;
        this.camera.position.set(
          this.orbitTarget.x + Math.sin(this.orbitAzimuth) * horiz,
          this.orbitTarget.y + Math.sin(this.orbitElevation) * this.orbitDist,
          this.orbitTarget.z + Math.cos(this.orbitAzimuth) * horiz
        );
        this.camera.lookAt(this.orbitTarget);
      }
      return;
    }
    this.cameraCtrl.update(nowMs, false, 0, dt);
    this.updateBowlerClearance(dt);
  }

  private holdReplayView = false;
  private allowResultOrbit = false;
  private draggingOrbit = false;
  private orbitStarted = false;
  private orbitPointerId: number | null = null;
  private orbitLastX = 0;
  private orbitLastY = 0;
  private orbitDownX = 0;
  private orbitDownY = 0;
  private orbitAzimuth = 0;
  private orbitElevation = 0.12;
  private orbitDist = 1;
  private readonly orbitTarget = new THREE.Vector3(0, 1.3, 0.3);

  private initResultOrbit(): void {
    const isWide = this.replayVerdict?.missesBody ?? false;
    this.orbitTarget.set(0, isWide ? 0.65 : 1.3, isWide ? 0.2 : 0.3);
    const dx = this.camera.position.x - this.orbitTarget.x;
    const dy = this.camera.position.y - this.orbitTarget.y;
    const dz = this.camera.position.z - this.orbitTarget.z;
    const horiz = Math.max(0.5, Math.hypot(dx, dz));
    this.orbitDist = Math.max(1, Math.hypot(horiz, dy));
    this.orbitAzimuth = Math.atan2(dx, dz);
    this.orbitElevation = Math.max(0.04, Math.min(0.72, Math.atan2(dy, horiz)));
    this.orbitStarted = false;
    this.draggingOrbit = false;
    this.orbitPointerId = null;
  }

  private resetOrbitDrag(): void {
    this.draggingOrbit = false;
    this.orbitStarted = false;
    this.orbitPointerId = null;
  }

  private handleOrbitPointerDown = (e: PointerEvent): void => {
    if (
      this.phase !== 'result' ||
      !this.holdReplayView ||
      !this.allowResultOrbit ||
      this.overView
    ) {
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, input, select, a, .hud-pill, .hud-top-actions, .bottom-actions, .result-card')) {
      return;
    }
    this.draggingOrbit = true;
    this.orbitPointerId = e.pointerId;
    this.orbitDownX = e.clientX;
    this.orbitDownY = e.clientY;
    this.orbitLastX = e.clientX;
    this.orbitLastY = e.clientY;
  };

  private handleOrbitPointerMove = (e: PointerEvent): void => {
    if (!this.draggingOrbit || e.pointerId !== this.orbitPointerId) return;
    if (this.phase !== 'result' || !this.holdReplayView || !this.allowResultOrbit) {
      this.draggingOrbit = false;
      this.orbitPointerId = null;
      return;
    }
    const dx = e.clientX - this.orbitLastX;
    const dy = e.clientY - this.orbitLastY;
    this.orbitLastX = e.clientX;
    this.orbitLastY = e.clientY;
    this.orbitAzimuth -= dx * 0.008;
    this.orbitElevation = Math.max(0.04, Math.min(0.72, this.orbitElevation + dy * 0.005));
    if (!this.orbitStarted && Math.hypot(e.clientX - this.orbitDownX, e.clientY - this.orbitDownY) > 4) {
      this.orbitStarted = true;
      this.callbacks.onResultOrbitStart?.();
    }
  };

  private handleOrbitPointerUp = (e: PointerEvent): void => {
    if (e.pointerId === this.orbitPointerId) {
      this.draggingOrbit = false;
      this.orbitPointerId = null;
    }
  };
  private stumpsHit = false;
  private replayVerdict: LbwVerdict | null = null;

  private bowlerFade = 1;
  private readonly tmpA = new THREE.Vector3();
  private readonly tmpB = new THREE.Vector3();

  /** Fade the bowler if he would block the umpire's line to the striker (last resort). */
  private updateBowlerClearance(dt: number): void {
    let target = 1;
    const fpvLike = this.phase === 'replay' || this.cameraCtrl.getView() === 'fpv';
    if (fpvLike && this.players.bowlerVisible && this.currentParams) {
      const cam = this.camera.position;
      const toBat = this.players.getStrikerCentre(this.tmpA).sub(cam);
      const toBowl = this.players.getBowlerChest(this.tmpB).sub(cam);
      const dBat = toBat.length();
      const dBowl = toBowl.length();
      if (dBowl < 1.2) target = 0.25;
      else if (dBowl < dBat - 1.0) {
        const ang = toBat.angleTo(toBowl);
        if (ang < 0.2) target = 0.3 + 0.7 * Math.max(0, (ang - 0.1) / 0.1);
      }
    }
    const k = 1 - Math.exp(-dt * 10);
    this.bowlerFade += (target - this.bowlerFade) * k;
    this.players.setBowlerOpacity(this.bowlerFade > 0.98 ? 1 : this.bowlerFade);
  }

  private loop = (nowMs: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    if (this.isPaused || this.isContextLost || this.debugHold) return;

    const dt = Math.min(0.05, Math.max(0.0001, (nowMs - this.lastTimeMs) / 1000));
    this.lastTimeMs = nowMs;

    this.qualityManager.recordFrame(nowMs);
    this.callbacks.onFpsUpdate(
      this.qualityManager.getFps(),
      this.qualityManager.getConfig().tier
    );

    this.update(dt, nowMs);
    this.renderer.render(this.scene, this.camera);
  };

  private handleResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w === 0 || h === 0) return;

    const aspect = w / h;
    this.cameraCtrl?.setPortrait(aspect < 1);
    this.stadium?.setPortrait(aspect < 1);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  };

  private handleVisibility = (): void => {
    this.isPaused = document.hidden;
    if (!this.isPaused) {
      this.lastTimeMs = performance.now();
    }
  };

  private handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.isContextLost = true;
    this.callbacks.onContextLost(true);
  };

  private handleContextRestored = (): void => {
    this.isContextLost = false;
    this.lastTimeMs = performance.now();
    this.callbacks.onContextLost(false);
  };

  // ---------------------------------------------------------------------------
  // Dev-only helpers (used by automated visual checks; stripped from behaviour in prod)
  // ---------------------------------------------------------------------------
  private debugHold = false;

  public debugPause(hold: boolean): void {
    this.debugHold = hold;
    this.lastTimeMs = performance.now();
  }

  /** Advance the simulation deterministically by `seconds` at 60 Hz and render once. */
  public debugStep(seconds: number): void {
    const steps = Math.max(1, Math.round(seconds * 60));
    let now = performance.now();
    for (let i = 0; i < steps; i++) {
      now += 1000 / 60;
      this.update(1 / 60, now);
    }
    if (this.debugCam) {
      const c = this.debugCam;
      this.camera.position.set(c[0], c[1], c[2]);
      this.camera.lookAt(c[3], c[4], c[5]);
      this.camera.fov = c[6] ?? 40;
      this.camera.updateProjectionMatrix();
      this.players.setKeeperVisible(true);
    }
    this.renderer.render(this.scene, this.camera);
  }

  private debugCam: number[] | null = null;

  /** Override the camera (eye xyz, target xyz); pass null to release. */
  public debugCamera(v: number[] | null): void {
    this.debugCam = v;
  }

  public debugInfo(): { calls: number; triangles: number; textures: number; geometries: number; phase: string } {
    const i = this.renderer.info;
    return {
      calls: i.render.calls,
      triangles: i.render.triangles,
      textures: i.memory.textures,
      geometries: i.memory.geometries,
      phase: this.phase,
    };
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibility);
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);
    this.renderer.dispose();
  }
}
