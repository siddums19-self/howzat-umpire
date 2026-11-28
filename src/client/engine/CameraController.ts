import * as THREE from 'three';
import { PITCH_LENGTH, UMPIRE_EYE_HEIGHT, UMPIRE_Z } from '@shared/constants';
import { CameraView } from '@shared/types';

export interface CameraRigSource {
  /** Keeper's eye position and look target (world). */
  getKeeperEye(outPos: THREE.Vector3, outTarget: THREE.Vector3): void;
  /** +1 when the leg side is +x (right-hander), -1 for a left-hander. */
  getLegSign(): number;
  /** World-x side (-1/+1) the bowler delivered from. */
  readonly deliverySide: number;
  readonly keeperUp: boolean;
}

/**
 * Camera views (Section 9). The keeper view is driven from the keeper's actual
 * head each frame (squat -> rise), lightly smoothed, and the keeper's own body is
 * hidden by GameScene while it is active so nothing blocks the view.
 */
export class CameraController {
  private camera: THREE.PerspectiveCamera;
  private view: CameraView = 'fpv';
  private replayMode: 'lbw' | 'wide' = 'lbw';
  private src: CameraRigSource;
  private readonly eye = new THREE.Vector3();
  private readonly target = new THREE.Vector3();
  private readonly smoothEye = new THREE.Vector3();
  private readonly smoothTarget = new THREE.Vector3();
  private hasSmooth = false;
  private portrait = false;

  constructor(camera: THREE.PerspectiveCamera, src: CameraRigSource) {
    this.camera = camera;
    this.src = src;
  }

  public setView(view: CameraView): void {
    this.view = view;
    this.hasSmooth = false;
  }

  public setReplayMode(mode: 'lbw' | 'wide'): void {
    this.replayMode = mode;
  }

  public getView(): CameraView {
    return this.view;
  }

  public setPortrait(portrait: boolean): void {
    this.portrait = portrait;
  }

  private setFov(landscapeFov: number): void {
    // Portrait: widen slightly so the pitch stays framed without shrinking the batsman
    const fov = this.portrait ? Math.min(80, landscapeFov * 1.4) : landscapeFov;
    if (Math.abs(this.camera.fov - fov) > 0.01) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }

  public update(nowMs: number, isReplay: boolean, replayProgress: number, dt: number): void {
    if (isReplay) {
      const e = replayProgress * replayProgress * (3 - 2 * replayProgress);
      if (this.replayMode === 'wide') {
        this.setFov(46 - e * 12);
        this.camera.position.set(0, UMPIRE_EYE_HEIGHT + e * 0.55, UMPIRE_Z - e * 10.5);
        this.camera.lookAt(0, 0.35 + e * 0.3, 0.2);
        return;
      }
      // Umpire FPV at release, then a smooth zoom down the pitch for a close look
      // ...a straight, square-on view down the middle of the pitch (no sideways
      // offset), rising slightly so it looks over the ball's path at the stumps.
      this.setFov(44 - e * 14);
      this.camera.position.set(0, UMPIRE_EYE_HEIGHT + e * 0.75, UMPIRE_Z - e * 11.5);
      this.camera.lookAt(0, 0.55 + e * 0.75, 0.3 * e);
      return;
    }

    switch (this.view) {
      case 'fpv': {
        // very subtle breathing / weight shift; no sway that could cause sickness
        const breathY = Math.sin(nowMs * 0.0016) * 0.005;
        const breathX = Math.cos(nowMs * 0.0009) * 0.004;
        this.setFov(46);
        this.camera.position.set(breathX, UMPIRE_EYE_HEIGHT + breathY, UMPIRE_Z);
        this.camera.lookAt(0, 0.8, 0);
        break;
      }
      case 'broadcast':
        // high, static, telephoto behind the bowler's arm
        this.setFov(15);
        this.camera.position.set(0.9, 9.5, PITCH_LENGTH + 36);
        this.camera.lookAt(0, 0.9, 3.0);
        break;
      case 'keeper': {
        this.src.getKeeperEye(this.eye, this.target);
        if (!this.hasSmooth) {
          this.smoothEye.copy(this.eye);
          this.smoothTarget.copy(this.target);
          this.hasSmooth = true;
        } else {
          const k = 1 - Math.exp(-dt * 12);
          this.smoothEye.lerp(this.eye, k);
          this.smoothTarget.lerp(this.target, k);
        }
        // Standing back the keeper focuses down a long way; standing up, wide.
        this.setFov(this.src.keeperUp ? 56 : 25);
        this.camera.position.copy(this.smoothEye);
        this.camera.lookAt(this.smoothTarget);
        break;
      }
      case 'square_leg': {
        const leg = this.src.getLegSign();
        this.setFov(30);
        this.camera.position.set(leg * 17, 1.65, 1.4);
        this.camera.lookAt(0, 0.85, 1.4);
        break;
      }
    }
  }
}
