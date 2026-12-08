// =============================================================================
// INTRO CANVAS — lightweight 2D particle backdrop for the launch sequence
// (twinkling stars + rocket exhaust). Deliberately NOT Three.js: it must be
// cheap to start instantly while the real galaxy initialises behind it.
// =============================================================================

export function createIntroCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let stars = [];
  let particles = [];
  let raf = null;
  let last = performance.now();

  function resize() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((width * height) / 3200);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3, phase: Math.random() * Math.PI * 2, speed: 0.6 + Math.random() * 1.2
    }));
  }
  window.addEventListener('resize', resize);
  resize();

  function spawnExhaust(cx, cy, count = 6) {
    for (let i = 0; i < count; i++) {
      const angle = Math.PI / 2 + (Math.random() - 0.5) * 1.1; // mostly downward
      const speed = 60 + Math.random() * 160;
      particles.push({
        x: cx + (Math.random() - 0.5) * 10,
        y: cy,
        vx: Math.cos(angle) * speed * 0.3,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.5,
        size: 2 + Math.random() * 4,
        hue: Math.random() < 0.5 ? '91,140,255' : '255,180,120'
      });
    }
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#fff';
    for (const s of stars) {
      const alpha = 0.4 + Math.sin(now * 0.001 * s.speed + s.phase) * 0.35;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    particles = particles.filter(p => p.life < p.maxLife);
    for (const p of particles) {
      p.life += dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += 40 * dt;
      const t = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = `rgba(${p.hue},${t})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.01, p.size * t), 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

  return { start, stop, spawnExhaust, resize, get width() { return width; }, get height() { return height; } };
}
