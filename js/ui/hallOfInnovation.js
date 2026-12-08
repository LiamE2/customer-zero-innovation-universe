// =============================================================================
// HALL OF INNOVATION — the golden room celebrating implemented ideas.
// =============================================================================
// Honesty contract: in the default (live) view this is an honest EMPTY
// STATE, because the live Idea Gallery does not yet expose an "Implemented"
// signal for any of the 46 real ideas. Nothing is invented to fill it. The
// Demo lifecycle preview toggle can show an illustrative, clearly-labelled
// simulated version for storytelling/demo purposes only.

import { el, clearChildren } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';

export function initHallOfInnovation({ appState, galaxyApp }) {
  const overlay = document.getElementById('hall-overlay');
  if (!overlay) return null;

  function render() {
    clearChildren(overlay);
    const demo = sessionStore.demoPreviewEnabled;
    const implemented = demo ? appState.ideas.filter(i => i.simulatedStage === 'implemented') : [];

    overlay.appendChild(el('div', { className: 'hall-empty-icon', text: implemented.length ? '🏆' : '🌌' }));
    overlay.appendChild(el('h2', { text: 'THE HALL OF INNOVATION' }));

    if (!demo) {
      overlay.appendChild(el('p', {
        text: 'No ideas in the current Idea Gallery snapshot have reached Implemented status yet. When a real idea is marked Implemented in Customer Zero, it belongs here automatically — nothing is invented in the meantime.'
      }));
      overlay.appendChild(el('p', {
        style: { fontSize: '11px', color: 'var(--cz-lavender-dim)', marginTop: '10px' },
        text: 'Tip: switch on "Demo lifecycle preview" in Mission Control to see how this room looks once innovations start arriving.'
      }));
    } else if (!implemented.length) {
      overlay.appendChild(el('p', { text: 'No ideas landed in the simulated "Implemented" stage this run — toggle the preview off and on again, or just enjoy the view.' }));
    } else {
      overlay.appendChild(el('p', {
        style: { fontSize: '11.5px' },
        text: `${implemented.length} idea${implemented.length === 1 ? '' : 's'} below are SIMULATED as implemented, for demonstration only.`
      }));
      const list = el('div', { className: 'hall-card-list cz-scroll' });
      implemented.forEach(idea => {
        list.appendChild(el('div', { className: 'hall-card' }, [
          el('strong', { text: idea.title, style: { display: 'block', marginBottom: '4px', color: 'var(--cz-white)', fontSize: '13px' } }),
          el('span', { style: { fontSize: '11.5px', color: 'var(--cz-lavender)' }, text: idea.summary })
        ]));
      });
      overlay.appendChild(list);
    }

    overlay.appendChild(el('div', { style: { display: 'flex', gap: '8px', marginTop: '16px', justifyContent: 'center' } }, [
      el('button', { className: 'cz-btn cz-btn-ghost cz-btn-sm', text: '✕ Close', on: { click: close } }),
      el('button', {
        className: 'cz-btn cz-btn-gold cz-btn-sm', text: '🧭 Return to galaxy',
        on: { click: () => { close(); galaxyApp.flyToOverview(); } }
      })
    ]));
  }

  function open() {
    render();
    galaxyApp.flyToHall();
    overlay.classList.add('open');
  }
  function close() { overlay.classList.remove('open'); }

  sessionStore.on('demoPreviewChanged', () => { if (overlay.classList.contains('open')) render(); });

  return { open, close };
}
