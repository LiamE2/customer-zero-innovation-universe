// =============================================================================
// IDEA STAR — the visual representation of a single real idea.
// =============================================================================
// Visual encoding (see also ui/legend.js, kept in sync with this file):
//   - Core size   -> grows with real, local session engagement (supports +
//                    feedback + improvements you added this session).
//   - Pulsing     -> idea had session activity in the last 90 seconds.
//   - Halo (Live mode, default/honest view) -> neutral teal "session
//                    engagement" glow, intensity = your local engagement.
//                    This is NEVER coloured using the stage palette below,
//                    so it can never be mistaken for an official status.
//   - Halo (Demo lifecycle preview mode, opt-in + banner-labelled) -> stage
//                    colour per the brief's legend: voting=pale, review=blue,
//                    experimentation=purple, implemented=gold.
// Popularity is deliberately framed as "engagement", never "value" or
// "importance" (see ui/legend.js copy) per the brief's explicit caution.

import { THREE } from '../three-deps.js';
import { softGlowTexture } from './textures.js';
import { sessionStore } from '../core/sessionStore.js';

const STAGE_HALO_COLOR = {
  submitted: null,
  voting: 0xd9dbf5,
  review: 0x5b8cff,
  experimentation: 0xa06bff,
  implemented: 0xf5c451
};

const CORE_TEMPERATURES = [0xfff6e0, 0xeaf1ff, 0xfff0d6, 0xffffff, 0xe9f7ff];

export class IdeaStar {
  constructor(idea) {
    this.idea = idea;
    this.baseScale = 1;
    this.haloTargetOpacity = 0;
    this.recentActivity = false;
    this.hovered = false;
    this.filterDimmed = false;
    this.hoverDimmed = false;
    this.skipReveal = false;
    this.revealDelay = idea.seed * 2.4; // staggered "Big Bang" cascade, 0-2.4s

    const tempColor = CORE_TEMPERATURES[Math.floor(idea.hueSeed * CORE_TEMPERATURES.length) % CORE_TEMPERATURES.length];

    this.group = new THREE.Group();
    this.group.name = `ideaStar:${idea.id}`;
    this.group.position.set(idea.position.x, idea.position.y, idea.position.z);
    this.group.scale.setScalar(0.0001); // big-bang reveal starts hidden

    this.coreMaterial = new THREE.MeshBasicMaterial({ color: tempColor, transparent: true });
    this.core = new THREE.Mesh(new THREE.SphereGeometry(0.85, 18, 18), this.coreMaterial);
    this.group.add(this.core);

    // Generous invisible hit-area for comfortable, non-fiddly picking.
    this.hitArea = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 8, 8),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    this.hitArea.userData.ideaId = idea.id;
    this.hitArea.userData.isStarHitArea = true;
    this.group.add(this.hitArea);

    this.haloMaterial = new THREE.SpriteMaterial({
      map: softGlowTexture(tempColor), transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 0
    });
    this.halo = new THREE.Sprite(this.haloMaterial);
    this.halo.scale.set(3, 3, 1);
    this.group.add(this.halo);

    this.refresh();
  }

  /** Recompute size/colour/halo. Call on activity + demo-mode changes, not every frame. */
  refresh() {
    const idea = this.idea;
    const activity = sessionStore.getIdeaActivity(idea.id);
    const engagement = activity.supports + activity.feedback.length + activity.improvements.length;
    const demo = sessionStore.demoPreviewEnabled;

    const sizeBoost = Math.min(Math.log2(1 + engagement) * 0.32, 1.1);
    this.baseScale = 0.85 + sizeBoost + (demo ? idea.sizeSeed * 0.22 : 0);

    let haloColor = null, haloOpacity = 0, haloScale = 3;
    if (demo) {
      const stageColor = STAGE_HALO_COLOR[idea.simulatedStage];
      if (stageColor) {
        haloColor = stageColor;
        haloOpacity = idea.simulatedStage === 'implemented' ? 0.9 : 0.5;
        haloScale = idea.simulatedStage === 'implemented' ? 7 : 4.2;
      }
    } else if (engagement > 0) {
      haloColor = 0x8fe0ff;
      haloOpacity = Math.min(0.25 + engagement * 0.12, 0.7);
      haloScale = 3.4 + Math.min(engagement, 6) * 0.35;
    }

    if (haloColor !== null) {
      this.haloMaterial.map = softGlowTexture(haloColor);
      this.haloMaterial.needsUpdate = true;
    }
    this.haloTargetOpacity = haloOpacity;
    this.halo.scale.set(haloScale, haloScale, 1);
    this.recentActivity = !!(activity.lastActivityAt && (Date.now() - activity.lastActivityAt) < 90000);
  }

  setHovered(hovered) { this.hovered = hovered; }
  setFilterDimmed(dimmed) { this.filterDimmed = dimmed; }
  setHoverDimmed(dimmed) { this.hoverDimmed = dimmed; }
  setVisible(visible) { this.group.visible = visible; }

  /** Skips the Big Bang cascade and shows the star at full size immediately
   *  (used when the intro was already played earlier this session). */
  setRevealInstant() {
    this.skipReveal = true;
    this.group.scale.setScalar(1);
  }

  update(dt, elapsed, bigBangStartTime) {
    if (!this.skipReveal) {
      if (bigBangStartTime !== null && bigBangStartTime !== undefined) {
        const t = Math.max(0, Math.min(1, (elapsed - bigBangStartTime - this.revealDelay) / 1.1));
        const eased = 1 - Math.pow(1 - t, 3);
        this.group.scale.setScalar(Math.max(0.0001, eased));
      }
      // else: stays hidden (scale 0.0001) until the reveal is triggered.
    }

    const pulse = this.recentActivity ? (Math.sin(elapsed * 3.2 + this.idea.seed * 6) * 0.08 + 1) : 1;
    const hoverBoost = this.hovered ? 1.3 : 1;
    const dimFactor = (this.filterDimmed || this.hoverDimmed) ? (this.filterDimmed ? 0.18 : 0.35) : 1;

    this.core.scale.setScalar(this.baseScale * pulse * hoverBoost);
    this.coreMaterial.opacity = dimFactor;

    const target = this.haloTargetOpacity * (this.hovered ? 1.5 : 1) * dimFactor;
    this.haloMaterial.opacity += (target - this.haloMaterial.opacity) * Math.min(1, dt * 6);
    this.halo.material.rotation += dt * 0.04;

    // Gentle idle bob so the universe never feels static.
    this.group.position.y = this.idea.position.y + Math.sin(elapsed * 0.55 + this.idea.seed * 12) * 0.6;
  }

  /** Celebratory particle burst — only ever invoked for the demo lifecycle
   *  preview's illustrative "implemented" transition; never for real data
   *  since the live gallery exposes no real implementation signal yet. */
  triggerSupernova(scene) {
    const count = 70;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    const origin = this.group.position;
    for (let i = 0; i < count; i++) {
      positions[i * 3] = origin.x; positions[i * 3 + 1] = origin.y; positions[i * 3 + 2] = origin.z;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 6 + Math.random() * 10;
      velocities.push(new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)).multiplyScalar(speed));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color: 0xf5c451, size: 1.4, map: softGlowTexture(0xf5c451), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let t = 0;
    const duration = 1.3;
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
      if (t >= duration) {
        scene.remove(points);
        geo.dispose(); mat.dispose();
        return false;
      }
      return true;
    }
    return step;
  }

  dispose() {
    this.core.geometry.dispose(); this.coreMaterial.dispose();
    this.hitArea.geometry.dispose(); this.hitArea.material.dispose();
    this.haloMaterial.dispose();
  }
}
