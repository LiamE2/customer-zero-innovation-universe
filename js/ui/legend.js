// =============================================================================
// LEGEND — visible key explaining the galaxy's visual language.
// =============================================================================
// Framed carefully per the brief: engagement size/pulsing describes
// *community activity*, never implies an idea's importance or quality.

import { el, clearChildren } from '../core/utils.js';
import { CATEGORIES } from '../data/categories.js';
import { sessionStore } from '../core/sessionStore.js';

export function initLegend() {
  const panel = document.getElementById('legend-panel');
  if (!panel) return null;

  function render() {
    clearChildren(panel);
    panel.appendChild(el('h4', { text: '🗺️ Legend' }));

    const lifecycleNote = sessionStore.demoPreviewEnabled
      ? 'Demo lifecycle preview is ON — halo colours below show a simulated stage for illustration.'
      : 'Showing live data only. Every star is "Submitted" (confirmed) until Demo lifecycle preview is switched on.';
    panel.appendChild(el('p', { style: { fontSize: '11px', color: 'var(--cz-lavender-dim)', marginBottom: '10px', lineHeight: '1.5' }, text: lifecycleNote }));

    const rows = [
      { color: '#fff6e0', label: 'Star — a real submitted idea', glow: 'transparent' },
      { color: '#8fe0ff', label: 'Engagement glow — support/feedback you added this session', glow: '#8fe0ff' },
      { color: '#d9dbf5', label: 'Voting (demo preview only)', glow: '#d9dbf5' },
      { color: '#5b8cff', label: 'Panel review (demo preview only)', glow: '#5b8cff' },
      { color: '#a06bff', label: 'Experimentation (demo preview only)', glow: '#a06bff' },
      { color: '#f5c451', label: 'Implemented innovation (demo preview only)', glow: '#f5c451' }
    ];
    for (const r of rows) {
      panel.appendChild(el('div', { className: 'legend-row' }, [
        el('span', { className: 'legend-swatch', style: { background: r.color, '--glow': r.glow } }),
        el('span', { text: r.label })
      ]));
    }

    panel.appendChild(el('h4', { text: 'Orbiting objects', style: { marginTop: '14px' } }));
    const orbit = [
      { color: '#21c795', label: 'Satellite — your support' },
      { color: '#4fd1ff', label: 'Satellite — your suggested improvement' },
      { color: '#ff6b8a', label: 'Satellite — your feedback' },
      { color: '#8a7866', label: 'Asteroid — a risk noted in the idea\u2019s own submission' }
    ];
    for (const r of orbit) {
      panel.appendChild(el('div', { className: 'legend-row' }, [
        el('span', { className: 'legend-swatch', style: { background: r.color } }),
        el('span', { text: r.label })
      ]));
    }

    panel.appendChild(el('h4', { text: 'Clusters', style: { marginTop: '14px' } }));
    for (const cat of CATEGORIES) {
      panel.appendChild(el('div', { className: 'legend-row' }, [
        el('span', { className: 'legend-swatch', style: { background: `#${cat.color.toString(16).padStart(6, '0')}` } }),
        el('span', { text: cat.label })
      ]));
    }
  }

  sessionStore.on('demoPreviewChanged', render);
  render();

  function toggle(force) {
    const open = typeof force === 'boolean' ? force : !panel.classList.contains('open');
    panel.classList.toggle('open', open);
  }

  return { toggle };
}
