// =============================================================================
// CORE UTILITIES — small, dependency-free helpers shared across the app.
// =============================================================================

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;

/** Smooth, pleasant default easing for camera + UI tweens. */
export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
export function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Minimal, dependency-free tween runner. Returns a handle with .cancel().
 * onUpdate receives the eased progress [0,1]; onComplete fires once.
 */
export function tween({ duration = 1000, easing = easeInOutCubic, onUpdate, onComplete }) {
  let raf = null;
  let cancelled = false;
  const start = performance.now();
  function frame(now) {
    if (cancelled) return;
    const t = clamp((now - start) / duration, 0, 1);
    onUpdate(easing(t), t);
    if (t < 1) {
      raf = requestAnimationFrame(frame);
    } else if (onComplete) {
      onComplete();
    }
  }
  raf = requestAnimationFrame(frame);
  return { cancel: () => { cancelled = true; if (raf) cancelAnimationFrame(raf); } };
}

/** Safe, textContent-only element builder — never interprets strings as HTML. */
export function el(tag, opts = {}, children = []) {
  const node = document.createElement(tag);
  if (opts.className) node.className = opts.className;
  if (opts.id) node.id = opts.id;
  if (opts.text !== undefined) node.textContent = opts.text;
  if (opts.attrs) {
    for (const [k, v] of Object.entries(opts.attrs)) {
      if (v !== undefined && v !== null && v !== false) node.setAttribute(k, v === true ? '' : String(v));
    }
  }
  if (opts.style) Object.assign(node.style, opts.style);
  if (opts.on) {
    for (const [evt, handler] of Object.entries(opts.on)) node.addEventListener(evt, handler);
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  }
  return node;
}

export function clearChildren(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}

export function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCoarsePointer() {
  return window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
}

export function isLowPowerDevice() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4; // not supported everywhere; default optimistic
  const smallViewport = Math.min(window.innerWidth, window.innerHeight) < 540;
  return cores <= 4 || mem <= 4 || smallViewport;
}

/** Formats an ISO-ish date snapshot string for display, e.g. "8 Dec 2026". */
export function formatSnapshotDate(isoDate) {
  try {
    const d = new Date(isoDate + 'T00:00:00');
    return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return isoDate;
  }
}

export function truncate(text, max = 160) {
  if (!text) return '';
  return text.length > max ? text.slice(0, max - 1).trim() + '…' : text;
}

/** Tiny pub/sub emitter used by state.js and sessionStore.js. */
export class Emitter {
  constructor() { this._listeners = new Map(); }
  on(event, fn) {
    if (!this._listeners.has(event)) this._listeners.set(event, new Set());
    this._listeners.get(event).add(fn);
    return () => this._listeners.get(event)?.delete(fn);
  }
  emit(event, payload) {
    this._listeners.get(event)?.forEach(fn => {
      try { fn(payload); } catch (e) { console.error(`[CZ] listener error for "${event}"`, e); }
    });
  }
}
