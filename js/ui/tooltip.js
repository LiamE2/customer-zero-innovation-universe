// =============================================================================
// TOOLTIP — hover preview for an idea star.
// =============================================================================
// Only ever displays fields that are real or clearly session-local. No
// fabricated vote counts, contributor names, or dates are shown.

import { clearChildren, el } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';

export function initTooltip({ galaxyApp, appState }) {
  const tip = document.getElementById('star-tooltip');
  if (!tip) return;

  galaxyApp.on('pointerScreen', ({ x, y }) => {
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  });

  galaxyApp.on('hover', (ideaId) => {
    if (!ideaId) { tip.classList.remove('visible'); return; }
    const idea = appState.getIdea(ideaId);
    if (!idea) { tip.classList.remove('visible'); return; }
    render(idea);
    tip.classList.add('visible');
  });

  function render(idea) {
    clearChildren(tip);
    const activity = sessionStore.getIdeaActivity(idea.id);
    const engagementCount = activity.supports + activity.feedback.length + activity.improvements.length;
    const demo = sessionStore.demoPreviewEnabled;

    const statusLabel = demo
      ? `Demo preview stage: ${capitalize(idea.simulatedStage)}`
      : 'Status: Submitted (live gallery)';

    tip.appendChild(el('div', { className: 'tt-title', text: idea.title }));
    tip.appendChild(el('span', {
      className: 'tt-cat',
      text: idea.category.label,
      style: { background: `#${idea.category.color.toString(16).padStart(6, '0')}` }
    }));
    const row = el('div', { className: 'tt-row' });
    row.appendChild(el('span', { text: statusLabel }));
    if (engagementCount > 0) row.appendChild(el('span', { text: `• ${engagementCount} contribution${engagementCount === 1 ? '' : 's'} (this session)` }));
    tip.appendChild(row);
  }

  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
}
