// =============================================================================
// CONSTELLATIONS — cluster layout, idea positioning, and relation lines.
// =============================================================================
// Pure math/data module (no Three.js objects created here) so the layout is
// easy to reason about and unit-test independently of rendering.

import { CATEGORIES } from '../data/categories.js';
import { seededFloat } from '../data/enrich.js';

export const RING_RADIUS = 150;
export const HALL_OF_INNOVATION_POSITION = { x: 0, y: 95, z: -260 };
export const OVERVIEW_CAMERA_POSITION = { x: 0, y: 70, z: 300 };
export const OVERVIEW_LOOK_AT = { x: 0, y: 0, z: 0 };

/**
 * Computes a center + radius for every category cluster, arranged on a
 * gently undulating ring (feels like a galactic disc rather than a flat
 * carousel), sized a little larger for categories with more ideas.
 */
export function computeClusterCenters(ideas) {
  const counts = new Map();
  for (const idea of ideas) counts.set(idea.category.id, (counts.get(idea.category.id) || 0) + 1);

  const n = CATEGORIES.length;
  const clusters = new Map();
  CATEGORIES.forEach((cat, i) => {
    const angle = (i / n) * Math.PI * 2;
    const count = counts.get(cat.id) || 0;
    const radius = 22 + Math.min(count, 10) * 2.2;
    clusters.set(cat.id, {
      category: cat,
      center: {
        x: Math.cos(angle) * RING_RADIUS,
        y: Math.sin(angle * 2.3 + i) * 16,
        z: Math.sin(angle) * RING_RADIUS
      },
      radius,
      count,
      angle
    });
  });
  return clusters;
}

/** Deterministically places every idea near its cluster center. */
export function layoutIdeas(ideas) {
  const clusters = computeClusterCenters(ideas);
  for (const idea of ideas) {
    const cluster = clusters.get(idea.category.id);
    const theta = seededFloat(idea.id, 'theta') * Math.PI * 2;
    const phi = Math.acos(2 * seededFloat(idea.id, 'phi') - 1);
    const rNorm = Math.cbrt(0.3 + 0.7 * seededFloat(idea.id, 'r'));
    const r = cluster.radius * rNorm;
    const lx = r * Math.sin(phi) * Math.cos(theta);
    const ly = r * Math.cos(phi) * 0.45; // flatten the cluster vertically
    const lz = r * Math.sin(phi) * Math.sin(theta);
    idea.position = {
      x: cluster.center.x + lx,
      y: cluster.center.y + ly,
      z: cluster.center.z + lz
    };
    idea.clusterId = cluster.category.id;
  }
  return clusters;
}

/** De-duplicated relation line list: [{ a, b, crossCategory }]. */
export function buildRelationLines(ideas) {
  const byId = new Map(ideas.map(i => [i.id, i]));
  const seen = new Set();
  const lines = [];
  for (const idea of ideas) {
    for (const relId of idea.relatedIds || []) {
      const key = [idea.id, relId].sort().join('::');
      if (seen.has(key)) continue;
      seen.add(key);
      const other = byId.get(relId);
      if (!other) continue;
      lines.push({ a: idea, b: other, crossCategory: idea.category.id !== other.category.id });
    }
  }
  return lines;
}
