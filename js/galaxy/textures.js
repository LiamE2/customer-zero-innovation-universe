// =============================================================================
// PROCEDURAL TEXTURES — generated at runtime on <canvas>, no external image
// assets required (keeps the prototype self-contained and license-clean).
// =============================================================================

import { THREE } from '../three-deps.js';

const cache = new Map();

function toCss(colorHex) {
  const c = new THREE.Color(colorHex);
  return `rgb(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)})`;
}

/** Soft radial glow — used for star cores, halos, nebulae, satellite glow. */
export function softGlowTexture(colorHex = 0xffffff, size = 128) {
  const key = `glow-${colorHex}-${size}`;
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const r = size / 2;
  const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
  const css = toCss(colorHex);
  grad.addColorStop(0, css.replace('rgb', 'rgba').replace(')', ', 1)'));
  grad.addColorStop(0.35, css.replace('rgb', 'rgba').replace(')', ', 0.55)'));
  grad.addColorStop(1, css.replace('rgb', 'rgba').replace(')', ', 0)'));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

/** Large, very soft cloud texture for nebula backdrops behind each cluster. */
export function nebulaTexture(colorHex = 0x5b8cff, size = 256) {
  const key = `nebula-${colorHex}-${size}`;
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const r = size / 2;
  ctx.clearRect(0, 0, size, size);
  const blobs = 5;
  for (let i = 0; i < blobs; i++) {
    const ang = (i / blobs) * Math.PI * 2;
    const cx = r + Math.cos(ang) * r * 0.25;
    const cy = r + Math.sin(ang) * r * 0.22;
    const rad = r * (0.55 + 0.25 * Math.sin(i * 2.1));
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    const css = toCss(colorHex);
    grad.addColorStop(0, css.replace('rgb', 'rgba').replace(')', ', 0.22)'));
    grad.addColorStop(1, css.replace('rgb', 'rgba').replace(')', ', 0)'));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

/** Tiny soft dot for background starfield points sprite. */
export function starDotTexture() {
  const key = 'stardot';
  if (cache.has(key)) return cache.get(key);
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const r = size / 2;
  const grad = ctx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}
