// =============================================================================
// BADGES — lightweight, non-competitive gamification.
// =============================================================================
// No leaderboards, no rankings between people — purely personal, local
// milestones that reward exploration and collaboration.

import { el, clearChildren } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';
import { showToast } from './toastAndModals.js';

export const BADGE_DEFS = [
  { id: 'galaxy-explorer', icon: '🧭', label: 'Galaxy Explorer', hint: 'Explore 10 different ideas' },
  { id: 'innovation-contributor', icon: '💡', label: 'Innovation Contributor', hint: 'Support or comment on an idea' },
  { id: 'collaboration-champion', icon: '🤝', label: 'Collaboration Champion', hint: 'Contribute to 5 different ideas' },
  { id: 'idea-pioneer', icon: '🚀', label: 'Idea Pioneer', hint: 'Explore 3 different categories' }
];

export function initBadges() {
  sessionStore.on('badgeEarned', (badgeId) => {
    const def = BADGE_DEFS.find(b => b.id === badgeId);
    if (!def) return;
    showToast({ title: `Badge earned: ${def.label}`, subtext: def.hint, type: 'badge', duration: 5500 });
  });
}

export function mountBadgeShelf(container) {
  function render() {
    clearChildren(container);
    const earned = new Set(sessionStore.badges);
    for (const def of BADGE_DEFS) {
      const has = earned.has(def.id);
      container.appendChild(el('span', {
        className: `badge-pill${has ? ' just-earned' : ' locked'}`,
        text: `${def.icon} ${def.label}`,
        attrs: { title: def.hint }
      }));
    }
  }
  sessionStore.on('badgeEarned', render);
  render();
}
