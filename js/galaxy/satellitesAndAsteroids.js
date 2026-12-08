// =============================================================================
// SATELLITES & ASTEROIDS — collaboration (contributions) and challenges.
// =============================================================================
// Satellites visualise REAL session-local contributions (support / feedback /
// improvement) you add via the idea panel — see core/sessionStore.js. They
// are never fabricated. Smart-scaling: beyond MAX_INDIVIDUAL, extra
// contributions collapse into a soft "activity ring"; the full, itemised
// list is always available in the idea panel's "Community contributions"
// section regardless of what's rendered in 3D.
//
// An asteroid appears only when an idea's own Value text contains a
// real "Risk:" note (verbatim, see data/enrich.js). Acknowledging it is an
// explicitly local, demo-only action (sessionStore.acknowledgeRisk) — it
// does not resolve anything on the live Idea Gallery.

import { THREE } from '../three-deps.js';
import { softGlowTexture } from './textures.js';
import { sessionStore } from '../core/sessionStore.js';

export const TYPE_COLOR = { support: 0x21c795, improvement: 0x4fd1ff, feedback: 0xff6b8a };
export const TYPE_LABEL = { support: 'Support', improvement: 'Suggested improvement', feedback: 'Feedback' };
const MAX_INDIVIDUAL = 6;

export class SatellitesManager {
  constructor() {
    this.entries = new Map();
    sessionStore.on('activity', ({ id }) => this.sync(id));
    sessionStore.on('riskAcknowledged', ({ id }) => this._removeAsteroidMesh(id));
  }

  attachToStar(ideaId, starGroup, idea) {
    const container = new THREE.Group();
    container.name = `satellites:${ideaId}`;
    starGroup.add(container);
    this.entries.set(ideaId, { container, items: [], ringMesh: null, asteroid: null, idea });
    this.sync(ideaId);
  }

  _disposeMesh(mesh) {
    mesh.geometry?.dispose();
    if (Array.isArray(mesh.material)) mesh.material.forEach(m => m.dispose());
    else mesh.material?.dispose();
  }

  _buildAsteroid(entry) {
    const idea = entry.idea;
    if (!idea.riskNote || sessionStore.isRiskAcknowledged(idea.id)) return;

    const group = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(0.4, 0);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const n = Math.abs(Math.sin(i * 12.9898 + idea.seed * 78.233) * 43758.5453) % 1;
      const disp = 0.82 + n * 0.4;
      pos.setXYZ(i, pos.getX(i) * disp, pos.getY(i) * disp, pos.getZ(i) * disp);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a7866, roughness: 1, metalness: 0.05, emissive: 0x2a1f16, emissiveIntensity: 0.5 });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);

    const hitArea = new THREE.Mesh(new THREE.SphereGeometry(0.85, 8, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
    hitArea.userData.ideaId = idea.id;
    hitArea.userData.isAsteroid = true;
    group.add(hitArea);

    entry.container.add(group);
    entry.asteroid = { group, mesh, radius: 4.4, speed: 0.1, phase: idea.seed * 10, spin: 0.5 + idea.sizeSeed };
  }

  _removeAsteroidMesh(ideaId) {
    const entry = this.entries.get(ideaId);
    if (!entry || !entry.asteroid) return;
    entry.container.remove(entry.asteroid.group);
    this._disposeMesh(entry.asteroid.mesh);
    entry.asteroid = null;
  }

  /** Rebuilds the satellite/ring visuals for one idea from current session data. */
  sync(ideaId) {
    const entry = this.entries.get(ideaId);
    if (!entry) return;

    for (const it of entry.items) { entry.container.remove(it.group); this._disposeMesh(it.mesh); }
    entry.items = [];
    if (entry.ringMesh) { entry.container.remove(entry.ringMesh); this._disposeMesh(entry.ringMesh); entry.ringMesh = null; }

    const activity = sessionStore.getIdeaActivity(ideaId);
    const list = [
      ...Array(activity.supports).fill(null).map((_, i) => ({ type: 'support', text: null, at: activity.lastActivityAt })),
      ...activity.feedback.map(f => ({ type: 'feedback', text: f.text, at: f.at })),
      ...activity.improvements.map(f => ({ type: 'improvement', text: f.text, at: f.at }))
    ];

    const shown = list.slice(-MAX_INDIVIDUAL);
    shown.forEach((contribution, i) => {
      const group = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: TYPE_COLOR[contribution.type] });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), mat);
      group.add(mesh);
      const hitArea = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
      hitArea.userData.ideaId = ideaId;
      hitArea.userData.isSatellite = true;
      hitArea.userData.contribution = contribution;
      group.add(hitArea);
      entry.container.add(group);
      entry.items.push({ group, mesh, radius: 1.9 + i * 0.3, speed: 0.5 + i * 0.06, phase: i * 1.3, tilt: (i % 3 - 1) * 0.5 });
    });

    if (list.length > MAX_INDIVIDUAL) {
      const ringGeo = new THREE.RingGeometry(2.85, 2.98, 48);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xd9dbf5, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2.3;
      entry.container.add(ring);
      entry.ringMesh = ring;
    }

    if (!entry.asteroid) this._buildAsteroid(entry);
  }

  /** Returns the asteroid's current world position (for a break-apart burst) and removes it. */
  acknowledgeAsteroid(ideaId) {
    const entry = this.entries.get(ideaId);
    if (!entry || !entry.asteroid) return null;
    const worldPos = new THREE.Vector3();
    entry.asteroid.group.getWorldPosition(worldPos);
    return worldPos;
  }

  update(dt, elapsed) {
    for (const entry of this.entries.values()) {
      entry.items.forEach(it => {
        const a = elapsed * it.speed + it.phase;
        it.group.position.set(Math.cos(a) * it.radius, Math.sin(a * 0.6) * it.radius * 0.25 + it.tilt, Math.sin(a) * it.radius);
      });
      if (entry.ringMesh) entry.ringMesh.rotation.z += dt * 0.12;
      if (entry.asteroid) {
        const a = elapsed * entry.asteroid.speed + entry.asteroid.phase;
        const { radius } = entry.asteroid;
        entry.asteroid.group.position.set(Math.cos(a) * radius, Math.sin(a * 0.4) * 1.1, Math.sin(a) * radius);
        entry.asteroid.mesh.rotation.x += dt * entry.asteroid.spin * 0.4;
        entry.asteroid.mesh.rotation.y += dt * entry.asteroid.spin * 0.6;
      }
    }
  }
}

/** Small rocky break-apart burst, used when a user acknowledges a challenge. */
export function triggerAsteroidBreak(scene, worldPosition) {
  const count = 36;
  const positions = new Float32Array(count * 3);
  const velocities = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = worldPosition.x; positions[i * 3 + 1] = worldPosition.y; positions[i * 3 + 2] = worldPosition.z;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 2 + Math.random() * 4;
    velocities.push(new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)).multiplyScalar(speed));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0xc9a77a, size: 0.5, map: softGlowTexture(0xc9a77a), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let t = 0;
  const duration = 1.0;
  function step(dt) {
    t += dt;
    const arr = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i].x * dt;
      arr[i * 3 + 1] += velocities[i].y * dt;
      arr[i * 3 + 2] += velocities[i].z * dt;
    }
    geo.attributes.position.needsUpdate = true;
    mat.opacity = Math.max(0, 1 - t / duration);
    if (t >= duration) { scene.remove(points); geo.dispose(); mat.dispose(); return false; }
    return true;
  }
  return step;
}
