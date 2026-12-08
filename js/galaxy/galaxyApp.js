// =============================================================================
// GALAXY APP — scene assembly, rendering, picking, and the public API that
// the rest of the application (UI, intro, main.js) drives the 3D universe
// through. This is the one place that owns the renderer/composer/camera.
// =============================================================================

import { THREE, EffectComposer, RenderPass, UnrealBloomPass, OutputPass } from '../three-deps.js';
import { Emitter, prefersReducedMotion } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';
import { createBackgroundStars, createNebulae } from './starfield.js';
import { IdeaStar } from './ideaStar.js';
import { SatellitesManager, triggerAsteroidBreak } from './satellitesAndAsteroids.js';
import { layoutIdeas, buildRelationLines, HALL_OF_INNOVATION_POSITION, OVERVIEW_CAMERA_POSITION, OVERVIEW_LOOK_AT } from './constellations.js';
import { CameraRig } from './cameraRig.js';
import { createSpotlightFlight } from './spotlightRocket.js';

export class GalaxyApp {
  constructor({ container, clusterLabelLayer, ideas, quality = 'high' }) {
    this.container = container;
    this.clusterLabelLayer = clusterLabelLayer;
    this.ideas = ideas;
    this.ideaById = new Map(ideas.map(i => [i.id, i]));
    this.quality = quality;
    this.emitter = new Emitter();
    this.activeBursts = [];
    this.hoveredId = null;
    this.selectedId = null;
    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.bigBangStartTime = null;

    this._buildScene();
    this._buildIdeas();
    this._buildRelationLines();
    this._buildClusterLabels();
    this._buildPicking();
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  on(event, fn) { return this.emitter.on(event, fn); }

  // ---------------------------------------------------------------- scene --
  _buildScene() {
    const width = this.container.clientWidth, height = this.container.clientHeight;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05061c);
    this.scene.fog = new THREE.FogExp2(0x05061c, 0.0014);

    this.camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 2200);

    this.renderer = new THREE.WebGLRenderer({ antialias: this.quality !== 'low', powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality === 'low' ? 1.3 : 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.95;
    this.container.appendChild(this.renderer.domElement);

    this.scene.add(new THREE.AmbientLight(0x8893ff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 0.6);
    key.position.set(40, 80, 60);
    this.scene.add(key);

    this.cameraRig = new CameraRig(this.camera, this.renderer.domElement);
    this.cameraRig.onWarp = () => this.emitter.emit('warp');

    this.bloomEnabled = this.quality !== 'low';
    if (this.bloomEnabled) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.55, 0.45, 0.32);
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new OutputPass());
    }

    const bg = createBackgroundStars(this.quality);
    this.scene.add(bg.points);
    this._updateStarfield = bg.update;
  }

  // ---------------------------------------------------------------- ideas --
  _buildIdeas() {
    this.clusters = layoutIdeas(this.ideas);

    const nebulae = createNebulae(this.clusters);
    this.scene.add(nebulae.group);
    this._updateNebulae = nebulae.update;

    this.stars = new Map();
    this.satellites = new SatellitesManager();
    this.starsGroup = new THREE.Group();
    this.scene.add(this.starsGroup);

    for (const idea of this.ideas) {
      const star = new IdeaStar(idea);
      this.starsGroup.add(star.group);
      this.stars.set(idea.id, star);
      this.satellites.attachToStar(idea.id, star.group, idea);
    }

    sessionStore.on('activity', ({ id }) => this.refreshStar(id));
    sessionStore.on('demoPreviewChanged', () => this.refreshAllStars());
    sessionStore.on('riskAcknowledged', () => { /* visual removal handled by satellites manager */ });
  }

  _buildRelationLines() {
    const lines = buildRelationLines(this.ideas);
    this.lineGroup = new THREE.Group();
    this.scene.add(this.lineGroup);
    this.relationLines = [];

    for (const { a, b, crossCategory } of lines) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(a.position.x, a.position.y, a.position.z),
        new THREE.Vector3(b.position.x, b.position.y, b.position.z)
      ]);
      const baseOpacity = crossCategory ? 0.22 : 0.1;
      const mat = new THREE.LineBasicMaterial({
        color: crossCategory ? 0xf5c451 : 0xd9dbf5,
        transparent: true,
        opacity: baseOpacity,
        blending: crossCategory ? THREE.AdditiveBlending : THREE.NormalBlending
      });
      const line = new THREE.Line(geo, mat);
      line.userData = { aId: a.id, bId: b.id, baseOpacity };
      this.lineGroup.add(line);
      this.relationLines.push(line);
    }
  }

  _buildClusterLabels() {
    this.clusterLabelEls = [];
    for (const cluster of this.clusters.values()) {
      const node = document.createElement('div');
      node.className = 'cluster-label';
      node.textContent = cluster.category.label;
      node.style.setProperty('--glow-color', `#${cluster.category.color.toString(16).padStart(6, '0')}`);
      this.clusterLabelLayer.appendChild(node);
      this.clusterLabelEls.push({ node, cluster });
    }
  }

  // -------------------------------------------------------------- picking --
  _buildPicking() {
    this.raycaster = new THREE.Raycaster();
    this.pointerNdc = new THREE.Vector2(-10, -10);
    this._pointerDown = null;

    const dom = this.renderer.domElement;
    dom.addEventListener('pointermove', (e) => this._onPointerMove(e));
    dom.addEventListener('pointerleave', () => { this.pointerNdc.set(-10, -10); this._setHover(null); });
    dom.addEventListener('pointerdown', (e) => { this._pointerDown = { x: e.clientX, y: e.clientY }; });
    dom.addEventListener('pointerup', (e) => {
      if (!this._pointerDown) return;
      const moved = Math.hypot(e.clientX - this._pointerDown.x, e.clientY - this._pointerDown.y);
      this._pointerDown = null;
      if (moved < 6) this._onClick(e); // ignore drags (orbit/pan), only treat as a click if pointer barely moved
    });
  }

  _getPickTargets() {
    const targets = [];
    for (const star of this.stars.values()) targets.push(star.hitArea);
    for (const entry of this.satellites.entries.values()) {
      for (const it of entry.items) {
        const hit = it.group.children.find(c => c.userData.isSatellite);
        if (hit) targets.push(hit);
      }
      if (entry.asteroid) {
        const hit = entry.asteroid.group.children.find(c => c.userData.isAsteroid);
        if (hit) targets.push(hit);
      }
    }
    return targets;
  }

  _ndcFromEvent(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    return new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  _raycastFirst(ndc) {
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this._getPickTargets(), false);
    if (!hits.length) return null;
    // Small orbiting objects (satellites/asteroids) are more specific targets
    // than the generous star hit-area they orbit near, so prefer them even
    // if the star's (larger) sphere happens to sit closer along this ray.
    const specific = hits.find(h => h.object.userData.isAsteroid || h.object.userData.isSatellite);
    return (specific || hits[0]).object;
  }

  _onPointerMove(e) {
    const ndc = this._ndcFromEvent(e);
    const hit = this._raycastFirst(ndc);
    this.emitter.emit('pointerScreen', { x: e.clientX, y: e.clientY });
    if (!hit) { this._setHover(null); return; }
    if (hit.userData.isStarHitArea) this._setHover(hit.userData.ideaId);
    else this._setHover(null);
  }

  _onClick(e) {
    const ndc = this._ndcFromEvent(e);
    const hit = this._raycastFirst(ndc);
    if (!hit) return;
    if (hit.userData.isStarHitArea) {
      this.emitter.emit('select', hit.userData.ideaId);
    } else if (hit.userData.isAsteroid) {
      this.emitter.emit('asteroidClick', hit.userData.ideaId);
    } else if (hit.userData.isSatellite) {
      this.emitter.emit('satelliteClick', { ideaId: hit.userData.ideaId, contribution: hit.userData.contribution });
    }
  }

  _setHover(ideaId) {
    if (this.hoveredId === ideaId) return;
    this.hoveredId = ideaId;
    const hoveredIdea = ideaId ? this.ideaById.get(ideaId) : null;
    const relatedSet = hoveredIdea ? new Set([hoveredIdea.id, ...(hoveredIdea.relatedIds || [])]) : null;

    for (const star of this.stars.values()) {
      star.setHovered(star.idea.id === ideaId);
      star.setHoverDimmed(!!relatedSet && !relatedSet.has(star.idea.id));
    }
    for (const line of this.relationLines) {
      if (!ideaId) { line.material.opacity = line.userData.baseOpacity; continue; }
      const touches = line.userData.aId === ideaId || line.userData.bId === ideaId;
      line.material.opacity = touches ? Math.min(0.75, line.userData.baseOpacity * 4) : line.userData.baseOpacity * 0.25;
    }
    this.emitter.emit('hover', ideaId);
  }

  // ------------------------------------------------------------- filtering --
  applyFilters(matchesFn) {
    for (const star of this.stars.values()) {
      star.setFilterDimmed(!matchesFn(star.idea));
    }
  }

  clearFilterDim() {
    for (const star of this.stars.values()) star.setFilterDimmed(false);
  }

  // --------------------------------------------------------------- camera --
  flyToOverview(onComplete) { this.cameraRig.resetToOverview(onComplete); }

  flyToIdea(ideaId, { onComplete } = {}) {
    const idea = this.ideaById.get(ideaId);
    if (!idea) return;
    const dir = new THREE.Vector3(idea.position.x, idea.position.y, idea.position.z).normalize();
    const camPos = {
      x: idea.position.x + dir.x * 9 + 4,
      y: idea.position.y + 3.5,
      z: idea.position.z + dir.z * 9 + 4
    };
    this.cameraRig.flyTo({ position: camPos, target: idea.position, duration: 1700, warp: true, onComplete });
  }

  flyToHall(onComplete) {
    const pos = HALL_OF_INNOVATION_POSITION;
    this.cameraRig.flyTo({
      position: { x: pos.x + 40, y: pos.y + 10, z: pos.z + 60 },
      target: pos,
      duration: 2400,
      warp: true,
      onComplete
    });
  }

  /** Mission Spotlight: 3D rocket flight + camera follow, arriving at idea. */
  spotlightFlightTo(ideaId, onArrive) {
    const idea = this.ideaById.get(ideaId);
    if (!idea) return;
    const startPos = { x: this.camera.position.x, y: this.camera.position.y, z: this.camera.position.z };
    this.flyToOverview(() => {
      createSpotlightFlight(this.scene, OVERVIEW_CAMERA_POSITION, idea.position, {
        duration: prefersReducedMotion() ? 200 : 3000,
        onComplete: () => this.flyToIdea(ideaId, { onComplete: onArrive })
      });
    });
  }

  // ---------------------------------------------------------------- stars --
  refreshStar(ideaId) { this.stars.get(ideaId)?.refresh(); }
  refreshAllStars() { for (const s of this.stars.values()) s.refresh(); }

  /** "Innovation Big Bang": stars cascade into existence, staggered. Call
   *  once, when the launch intro hands off to the galaxy for the first time
   *  in a session. */
  triggerBigBangReveal() { this.bigBangStartTime = this.elapsed; }

  /** Skips the cascade — used on repeat visits within the same session. */
  revealInstantly() { for (const s of this.stars.values()) s.setRevealInstant(); }

  triggerSupernova(ideaId) {
    const star = this.stars.get(ideaId);
    if (!star) return;
    this.activeBursts.push(star.triggerSupernova(this.scene));
  }

  acknowledgeAsteroid(ideaId) {
    const worldPos = this.satellites.acknowledgeAsteroid(ideaId);
    sessionStore.acknowledgeRisk(ideaId);
    if (worldPos) this.activeBursts.push(triggerAsteroidBreak(this.scene, worldPos));
  }

  setAutoRotate(on) { this.cameraRig.controls.autoRotate = on && !prefersReducedMotion(); }

  // --------------------------------------------------------------- resize --
  resize() {
    const width = this.container.clientWidth, height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.composer?.setSize(width, height);
  }

  // ----------------------------------------------------------- label pass --
  _updateClusterLabels() {
    const camPos = this.camera.position;
    for (const { node, cluster } of this.clusterLabelEls) {
      const v = new THREE.Vector3(cluster.center.x, cluster.center.y + cluster.radius + 10, cluster.center.z);
      const distance = camPos.distanceTo(v);
      v.project(this.camera);
      const behind = v.z > 1;
      if (behind || distance > 480) { node.style.opacity = '0'; continue; }
      const x = (v.x * 0.5 + 0.5) * this.container.clientWidth;
      const y = (-v.y * 0.5 + 0.5) * this.container.clientHeight;
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      const nearFade = distance < 55 ? Math.max(0, (distance - 30) / 25) : 1;
      node.style.opacity = String(Math.min(0.9, nearFade) * (distance > 420 ? (480 - distance) / 60 : 1));
    }
  }

  // ------------------------------------------------------------ main loop --
  start() {
    const loop = () => {
      const dt = Math.min(this.clock.getDelta(), 0.1);
      this.elapsed += dt;

      this._updateStarfield?.(dt, this.elapsed);
      this._updateNebulae?.(dt, this.elapsed);
      for (const star of this.stars.values()) star.update(dt, this.elapsed, this.bigBangStartTime);
      this.satellites.update(dt, this.elapsed);
      this.activeBursts = this.activeBursts.filter(step => step && step(dt));
      this.cameraRig.update();
      this._updateClusterLabels();

      if (this.bloomEnabled) this.composer.render();
      else this.renderer.render(this.scene, this.camera);

      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }

  dispose() {
    if (this._raf) cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
  }
}
