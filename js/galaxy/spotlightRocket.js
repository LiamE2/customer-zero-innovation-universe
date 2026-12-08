// =============================================================================
// SPOTLIGHT ROCKET — a simple 3D rocket that flies a cinematic bezier path
// between clusters for Mission Spotlight. (Distinct from the HTML rocket
// cursor in js/cursor/rocketCursor.js, which lives in screen space.)
// =============================================================================

import { THREE } from '../three-deps.js';
import { softGlowTexture } from './textures.js';
import { tween, easeInOutCubic } from '../core/utils.js';

function buildRocketMesh() {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.35, 1.6, 10),
    new THREE.MeshBasicMaterial({ color: 0xe8ecff })
  );
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 0.7, 10),
    new THREE.MeshBasicMaterial({ color: 0xff8a5c })
  );
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 1.15;
  group.add(nose);

  const flame = new THREE.Sprite(new THREE.SpriteMaterial({
    map: softGlowTexture(0x5b8cff), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  flame.scale.set(1.6, 3.2, 1);
  flame.position.z = -1.6;
  group.add(flame);

  return group;
}

/**
 * Flies a simple rocket mesh from `start` to `end` ({x,y,z}) along an
 * elevated quadratic bezier, calling onComplete when it arrives. Returns a
 * step(dt) function to be called from the render loop, plus a dispose fn.
 */
export function createSpotlightFlight(scene, start, end, { duration = 3200, onComplete } = {}) {
  const rocket = buildRocketMesh();
  scene.add(rocket);

  const p0 = new THREE.Vector3(start.x, start.y, start.z);
  const p2 = new THREE.Vector3(end.x, end.y, end.z);
  const mid = p0.clone().lerp(p2, 0.5);
  mid.y += Math.max(30, p0.distanceTo(p2) * 0.25);
  const p1 = mid;

  const tmp = new THREE.Vector3();
  const tmpNext = new THREE.Vector3();

  function pointAt(t) {
    const a = p0.clone().lerp(p1, t);
    const b = p1.clone().lerp(p2, t);
    return a.lerp(b, t);
  }

  const handle = tween({
    duration,
    easing: easeInOutCubic,
    onUpdate: (t) => {
      tmp.copy(pointAt(t));
      tmpNext.copy(pointAt(Math.min(1, t + 0.01)));
      rocket.position.copy(tmp);
      rocket.lookAt(tmpNext);
    },
    onComplete: () => {
      scene.remove(rocket);
      rocket.traverse(obj => { obj.geometry?.dispose(); obj.material?.dispose(); });
      onComplete && onComplete();
    }
  });

  return { cancel: () => handle.cancel() };
}
