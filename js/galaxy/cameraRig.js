// =============================================================================
// CAMERA RIG — OrbitControls + cinematic flyTo tweening + warp-speed hook.
// =============================================================================

import { THREE, OrbitControls } from '../three-deps.js';
import { tween, easeInOutCubic, prefersReducedMotion } from '../core/utils.js';
import { OVERVIEW_CAMERA_POSITION, OVERVIEW_LOOK_AT } from './constellations.js';

export class CameraRig {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 14;
    this.controls.maxDistance = 560;
    this.controls.maxPolarAngle = Math.PI * 0.94;
    this.controls.autoRotate = !prefersReducedMotion();
    this.controls.autoRotateSpeed = 0.22;
    this.controls.target.set(OVERVIEW_LOOK_AT.x, OVERVIEW_LOOK_AT.y, OVERVIEW_LOOK_AT.z);
    this.camera.position.set(OVERVIEW_CAMERA_POSITION.x, OVERVIEW_CAMERA_POSITION.y, OVERVIEW_CAMERA_POSITION.z);
    this.controls.update();

    this.onWarp = null; // set externally: () => void, triggers the warp CSS overlay
    this._resumeTimer = null;
    this._activeTween = null;

    this.controls.addEventListener('start', () => {
      this.controls.autoRotate = false;
      if (this._resumeTimer) clearTimeout(this._resumeTimer);
    });
    this.controls.addEventListener('end', () => {
      if (this._resumeTimer) clearTimeout(this._resumeTimer);
      this._resumeTimer = setTimeout(() => {
        if (!prefersReducedMotion()) this.controls.autoRotate = true;
      }, 5000);
    });
  }

  update() {
    this.controls.update();
  }

  /** Cinematic camera move. position/target are plain {x,y,z}. */
  flyTo({ position, target, duration = 1800, warp = false, onComplete }) {
    if (this._activeTween) this._activeTween.cancel();
    const reduced = prefersReducedMotion();
    const startPos = this.camera.position.clone();
    const startTarget = this.controls.target.clone();
    const endPos = new THREE.Vector3(position.x, position.y, position.z);
    const endTarget = new THREE.Vector3(target.x, target.y, target.z);
    const distance = startPos.distanceTo(endPos);

    if (warp && distance > 70 && !reduced && this.onWarp) this.onWarp();

    this.controls.autoRotate = false;
    this.controls.enabled = false;

    this._activeTween = tween({
      duration: reduced ? 300 : duration,
      easing: easeInOutCubic,
      onUpdate: (t) => {
        this.camera.position.lerpVectors(startPos, endPos, t);
        this.controls.target.lerpVectors(startTarget, endTarget, t);
        this.controls.update();
      },
      onComplete: () => {
        this.controls.enabled = true;
        this._activeTween = null;
        onComplete && onComplete();
      }
    });
  }

  resetToOverview(onComplete) {
    this.flyTo({ position: OVERVIEW_CAMERA_POSITION, target: OVERVIEW_LOOK_AT, duration: 2200, warp: true, onComplete });
  }
}
