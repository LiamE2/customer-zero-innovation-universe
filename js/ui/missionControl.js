// =============================================================================
// MISSION CONTROL — the floating observatory HUD: stats, search, filters,
// quick views, settings, badges, and galaxy-wide actions.
// =============================================================================

import { el, clearChildren } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';
import { CATEGORIES } from '../data/categories.js';
import { REAL_IDEAS_SOURCE } from '../data/realIdeas.js';
import { formatSnapshotDate } from '../core/utils.js';
import { mountBadgeShelf } from './badges.js';
import { showToast } from './toastAndModals.js';

export function initMissionControl({ appState, galaxyApp, hall, spotlight, presentation, introController, legend, listView }) {
  const root = document.getElementById('mission-control');
  if (!root) return null;

  let collapsed = false;
  let activeQuickView = null; // 'engaged' | 'recent' | 'implemented' | null

  function statCard(num, label) {
    return el('div', { className: 'mc-stat' }, [
      el('div', { className: 'num', text: String(num) }),
      el('div', { className: 'lbl', text: label })
    ]);
  }

  function categoryCount(catId) {
    return appState.ideas.filter(i => i.category.id === catId).length;
  }

  function render() {
    clearChildren(root);

    // ---- Header ----
    root.appendChild(el('div', { className: 'mc-header' }, [
      el('img', { attrs: { src: 'assets/e2-logo-white.svg', alt: 'Engage Squared' }, style: { height: '16px' } }),
      el('span', { className: 'mc-title', text: 'Mission Control' }),
      el('button', {
        className: 'cz-btn cz-btn-icon', text: collapsed ? '▸' : '▾',
        style: { marginLeft: 'auto', width: '28px', height: '28px', fontSize: '13px' },
        attrs: { 'aria-label': collapsed ? 'Expand Mission Control' : 'Collapse Mission Control' },
        on: { click: () => { collapsed = !collapsed; root.classList.toggle('collapsed', collapsed); render(); } }
      })
    ]));

    const body = el('div', { className: 'mc-body cz-scroll' });
    root.appendChild(body);
    if (collapsed) return;

    // ---- Demo banner ----
    if (sessionStore.demoPreviewEnabled) {
      body.appendChild(el('div', {
        className: 'mc-demo-banner',
        text: '⚠ Demo lifecycle preview is ON. Star halos now show a simulated stage for storytelling — not real Idea Gallery status.'
      }));
    }

    // ---- Stats ----
    const totalIdeas = appState.ideas.length;
    const contributed = sessionStore.totalSupports + sessionStore.totalFeedback + sessionStore.totalImprovements;
    body.appendChild(el('div', { className: 'mc-section' }, [
      el('h4', { text: `Live snapshot · ${formatSnapshotDate(REAL_IDEAS_SOURCE.capturedAt)}` }),
      el('div', { className: 'mc-stat-grid' }, [
        statCard(totalIdeas, 'Ideas in the gallery'),
        statCard(CATEGORIES.length, 'Innovation clusters'),
        statCard(sessionStore.visitedCount, 'Ideas you\u2019ve explored'),
        statCard(contributed, 'Your contributions')
      ])
    ]));

    // ---- Search ----
    body.appendChild(el('div', { className: 'mc-section' }, [
      el('h4', { text: 'Search' }),
      (() => {
        const input = el('input', { className: 'cz-input', attrs: { type: 'search', placeholder: 'Search ideas, e.g. "Copilot", "timesheet"…', 'aria-label': 'Search ideas', id: 'mc-search-input' } });
        input.value = appState.filters.search;
        input.addEventListener('input', () => { appState.setSearch(input.value); });
        return input;
      })()
    ]));

    // ---- Category filter ----
    const catRow = el('div', { className: 'mc-chip-row' });
    CATEGORIES.forEach(cat => {
      const count = categoryCount(cat.id);
      if (!count) return;
      const active = appState.filters.categoryId === cat.id;
      const colorHex = `#${cat.color.toString(16).padStart(6, '0')}`;
      catRow.appendChild(el('button', {
        className: `cz-chip${active ? ' active' : ''}`,
        style: { '--chip-color': colorHex },
        on: { click: () => appState.setCategoryFilter(active ? null : cat.id) }
      }, [
        el('span', { className: 'dot', style: { '--dot-color': colorHex } }),
        document.createTextNode(`${cat.short} (${count})`)
      ]));
    });
    body.appendChild(el('div', { className: 'mc-section' }, [el('h4', { text: 'Filter by cluster' }), catRow]));

    // ---- Quick views ----
    const quickRow = el('div', { className: 'mc-chip-row' });
    const quickViews = [
      { id: 'engaged', label: '✨ Most engaged' },
      { id: 'recent', label: '🕒 Recently active' },
      { id: 'implemented', label: '🏆 Implemented', requiresDemo: true }
    ];
    quickViews.forEach(qv => {
      const disabled = qv.requiresDemo && !sessionStore.demoPreviewEnabled;
      quickRow.appendChild(el('button', {
        className: `cz-chip${activeQuickView === qv.id ? ' active' : ''}`,
        attrs: disabled ? { disabled: true, title: 'Switch on Demo lifecycle preview to use this view' } : {},
        on: { click: () => applyQuickView(qv.id) }
      }, [qv.label]));
    });
    body.appendChild(el('div', { className: 'mc-section' }, [el('h4', { text: 'Quick views' }), quickRow]));

    // ---- Galaxy actions ----
    body.appendChild(el('div', { className: 'mc-section' }, [
      el('h4', { text: 'Explore' }),
      el('div', { style: { display: 'flex', flexDirection: 'column', gap: '6px' } }, [
        rowButton('🔭 Mission Spotlight', () => spotlight.run()),
        rowButton('🏆 Hall of Innovation', () => hall.open()),
        rowButton('🎬 Presentation mode', () => presentation.toggle()),
        rowButton('🛸 Replay launch sequence', () => introController.replay())
      ])
    ]));

    // ---- Settings ----
    body.appendChild(el('div', { className: 'mc-section' }, [
      el('h4', { text: 'Settings' }),
      toggleRow('Demo lifecycle preview', sessionStore.demoPreviewEnabled, (v) => {
        sessionStore.setDemoPreview(v);
        showToast({ title: v ? 'Demo preview enabled' : 'Demo preview disabled', subtext: v ? 'Showing simulated lifecycle stages for storytelling.' : 'Back to live, honest data only.', type: 'info' });
      }),
      toggleRow('Simplified rendering (low power)', galaxyApp.quality === 'low', (v) => {
        showToast({ title: 'Reloading in ' + (v ? 'simplified' : 'full') + ' mode…', type: 'info', duration: 2000 });
        localStorage.setItem('cz_force_quality', v ? 'low' : '');
        setTimeout(() => window.location.reload(), 500);
      })
    ]));

    // ---- Badges ----
    const badgeShelf = el('div', { className: 'badge-shelf' });
    body.appendChild(el('div', { className: 'mc-section' }, [el('h4', { text: 'Your badges' }), badgeShelf]));
    mountBadgeShelf(badgeShelf);

    // ---- Footer ----
    body.appendChild(el('div', { className: 'mc-footer-actions' }, [
      el('button', {
        className: 'cz-btn cz-btn-ghost', text: '🧭 Reset view',
        on: {
          click: () => {
            activeQuickView = null;
            appState.resetFilters();
            galaxyApp.clearFilterDim();
            appState.select(null);
            galaxyApp.flyToOverview();
            render();
          }
        }
      }),
      el('button', { className: 'cz-btn cz-btn-ghost', text: listView.isOpen() ? '🖼️ 3D view' : '📋 List view', on: { click: () => { listView.toggle(); render(); } } })
    ]));
  }

  function rowButton(label, onClick) {
    return el('button', { className: 'cz-btn cz-btn-ghost cz-btn-sm', text: label, style: { justifyContent: 'flex-start' }, on: { click: onClick } });
  }

  function toggleRow(label, checked, onChange) {
    const input = el('input', { attrs: { type: 'checkbox' } });
    input.checked = checked;
    input.addEventListener('change', () => onChange(input.checked));
    return el('div', { className: 'mc-toggle-row' }, [
      el('span', { text: label }),
      el('label', { className: 'cz-switch' }, [input, el('span', { className: 'track' }, [el('span', { className: 'thumb' })])])
    ]);
  }

  function applyQuickView(id) {
    activeQuickView = activeQuickView === id ? null : id;
    if (!activeQuickView) { galaxyApp.clearFilterDim(); render(); return; }

    if (id === 'engaged') {
      galaxyApp.applyFilters(idea => {
        const a = sessionStore.getIdeaActivity(idea.id);
        return (a.supports + a.feedback.length + a.improvements.length) > 0;
      });
    } else if (id === 'recent') {
      galaxyApp.applyFilters(idea => {
        const a = sessionStore.getIdeaActivity(idea.id);
        return !!(a.lastActivityAt && (Date.now() - a.lastActivityAt) < 10 * 60 * 1000);
      });
    } else if (id === 'implemented') {
      galaxyApp.applyFilters(idea => idea.simulatedStage === 'implemented');
    }
    render();
  }

  appState.on('filtersChanged', () => {
    galaxyApp.applyFilters(i => appState.matchesFilters(i));
  });
  sessionStore.on('demoPreviewChanged', render);
  sessionStore.on('activity', () => { if (!collapsed) render(); });

  render();
  return { render, refocusSearch: () => document.getElementById('mc-search-input')?.focus() };
}
