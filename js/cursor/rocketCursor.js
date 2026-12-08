// =============================================================================
// ROCKET CURSOR — replaces the system cursor inside the galaxy viewport only.
// =============================================================================
// Accessibility: menus, forms and panels always keep the normal system
// cursor and full keyboard support; this never becomes a required input
// method (see css/base.css — only #galaxy-viewport gets `cursor: none`, and
// only once this module confirms a fine pointer is present).

import { isCoarsePointer, prefersReducedMotion, clamp, lerp } from '../core/utils.js';

const ROCKET_SVG = `
<svg viewBox="0 0 40 100" xmlns="http://www.w3.org/2000/svg">
  <polygon points="20,0 32,30 20,23 8,30" fill="#ff8a5c"/>
  <rect x="10" y="22" width="20" height="46" rx="8" fill="#eef1ff"/>
  <circle cx="20" cy="38" r="4.5" fill="#165AF1"/>
  <polygon points="10,56 2,74 10,67" fill="#b0231b"/>
  <polygon points="30,56 38,74 30,67" fill="#b0231b"/>
  <polygon points="15,67 20,82 25,67" fill="#f5c451"/>
</svg>`;

export function initRocketCursor({ viewportEl }) {
  if (isCoarsePointer()) return null; // touch devices keep native tap interaction

  const cursor = document.createElement('div');
  cursor.id = 'rocket-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `<div class="glow"></div>${ROCKET_SVG}`;
  document.body.appendChild(cursor);
  cursor.style.opacity = '0';

  let target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let current = { x: target.x, y: target.y };
  let lastEmit = 0;
  let angle = 0;
  let active = false;
  let raf = null;

  function onMove(e) {
    target.x = e.clientX; target.y = e.clientY;
  }

  viewportEl.addEventListener('pointermove', onMove);
  viewportEl.addEventListener('pointerenter', () => {
    active = true;
    viewportEl.classList.add('rocket-cursor-active');
    cursor.style.opacity = '1';
  });
  viewportEl.addEventListener('pointerleave', () => {
    active = false;
    viewportEl.classList.remove('rocket-cursor-active');
    cursor.style.opacity = '0';
  });

  function frame(now) {
    const dx = target.x - current.x, dy = target.y - current.y;
    const dist = Math.hypot(dx, dy);
    const ease = reducedMotionSafeEase();
    current.x = lerp(current.x, target.x, ease);
    current.y = lerp(current.y, target.y, ease);

    if (dist > 1.5) {
      const targetAngle = Math.atan2(dx, -dy) * (180 / Math.PI);
      angle = lerpAngle(angle, targetAngle, 0.25);
    }

    const speed = clamp(dist / 24, 0, 1);
    cursor.style.transform = `translate(${current.x}px, ${current.y}px) rotate(${angle}deg) scale(${0.92 + speed * 0.18})`;
    const glow = cursor.querySelector('.glow');
    if (glow) glow.style.opacity = String(0.35 + speed * 0.5);

    if (active && dist > 6 && now - lastEmit > 45 && !prefersReducedMotion()) {
      lastEmit = now;
      spawnTrailParticle(current.x, current.y);
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  function reducedMotionSafeEase() { return prefersReducedMotion() ? 1 : 0.22; }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + 540) % 360) - 180;
    return a + diff * t;
  }

  function spawnTrailParticle(x, y) {
    const p = document.createElement('div');
    p.className = 'cursor-trail-particle';
    const size = 4 + Math.random() * 4;
    p.style.width = p.style.height = `${size}px`;
    p.style.left = `${x}px`; p.style.top = `${y + 14}px`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 720);
  }

  function setHovering(isHovering) {
    cursor.classList.toggle('hovering', !!isHovering);
  }

  function pulseSelecting() {
    cursor.classList.add('selecting');
    setTimeout(() => cursor.classList.remove('selecting'), 450);
  }

  function dispose() {
    if (raf) cancelAnimationFrame(raf);
    cursor.remove();
  }

  return { setHovering, pulseSelecting, dispose };
}
