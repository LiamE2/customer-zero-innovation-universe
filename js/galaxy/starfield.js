// =============================================================================
// STARFIELD — thousands of decorative background stars + nebula backdrops.
// =============================================================================
// IMPORTANT distinction preserved from the brief: everything in this module
// is decorative. Real, interactive idea-stars live in ideaStar.js.

import { THREE } from '../three-deps.js';
import { starDotTexture, nebulaTexture } from './textures.js';

export function createBackgroundStars(quality = 'high') {
  const count = quality === 'low' ? 2500 : quality === 'medium' ? 6000 : 11000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const palette = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xd9dbf5),
    new THREE.Color(0x9ec3ff),
    new THREE.Color(0xfff2d0)
  ];

  for (let i = 0; i < count; i++) {
    // Distribute across a large shell (not a filled sphere) so stars read as
    // a distant backdrop rather than clutter near the galaxy content.
    const radius = 420 + Math.random() * 520;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.6;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const c = palette[(Math.random() * palette.length) | 0];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    sizes[i] = Math.random() * 2.2 + 0.4;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 1.6,
    map: starDotTexture(),
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });

  const points = new THREE.Points(geometry, material);
  points.renderOrder = -10;
  points.frustumCulled = false;

  // A handful of these background stars twinkle gently for the "galaxy
  // pulse"/living-universe feel. We fake twinkle via opacity oscillation on
  // the whole field (cheap) rather than per-star (expensive).
  const twinkle = { phase: Math.random() * Math.PI * 2 };

  function update(dt, elapsed) {
    material.opacity = 0.75 + Math.sin(elapsed * 0.4 + twinkle.phase) * 0.15;
  }

  return { points, update };
}

/**
 * Soft, slowly drifting nebula "cloud" sprites placed behind each category
 * cluster, tinted with that cluster's colour for an immediate sense of place.
 */
export function createNebulae(clusters) {
  const group = new THREE.Group();
  group.name = 'nebulae';
  const sprites = [];

  for (const cluster of clusters.values()) {
    const material = new THREE.SpriteMaterial({
      map: nebulaTexture(cluster.category.color),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.22
    });
    const sprite = new THREE.Sprite(material);
    const scale = cluster.radius * 2.1;
    sprite.scale.set(scale, scale, 1);
    sprite.position.set(cluster.center.x, cluster.center.y, cluster.center.z);
    sprite.renderOrder = -5;
    group.add(sprite);
    sprites.push({ sprite, baseScale: scale, phase: Math.random() * Math.PI * 2 });
  }

  function update(dt, elapsed) {
    for (const s of sprites) {
      const breathe = 1 + Math.sin(elapsed * 0.08 + s.phase) * 0.04;
      s.sprite.scale.set(s.baseScale * breathe, s.baseScale * breathe, 1);
    }
  }

  return { group, update };
}
