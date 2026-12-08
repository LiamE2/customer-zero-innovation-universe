// =============================================================================
// ACCESSIBILITY — list view (non-3D alternative) + global keyboard shortcuts.
// =============================================================================
// The 3D galaxy is the headline experience, but every idea and every action
// (support / improve / feedback / open in gallery / view details) is also
// reachable through this plain, semantic, keyboard- and screen-reader-
// friendly list — nobody needs the 3D canvas or the rocket cursor to
// participate fully.

import { el, clearChildren } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';
import { showToast } from './toastAndModals.js';

export function initListView({ appState, galaxyApp, ideaPanel }) {
  const root = document.getElementById('list-view');
  if (!root) return null;

  function cardFor(idea) {
    const activity = sessionStore.getIdeaActivity(idea.id);
    const engagement = activity.supports + activity.feedback.length + activity.improvements.length;
    const catColor = `#${idea.category.color.toString(16).padStart(6, '0')}`;

    return el('article', { className: 'lv-card cz-glass' }, [
      el('span', { className: 'ip-cat-chip', text: idea.category.label, style: { background: catColor, width: 'fit-content' } }),
      el('h3', { text: idea.title }),
      el('p', { text: idea.summary }),
      el('div', { className: 'lv-meta' }, [
        el('span', { text: idea.whoItHelps ? `Helps: ${idea.whoItHelps}` : 'Who it helps: not specified' }),
        engagement ? el('span', { text: `${engagement} contribution${engagement === 1 ? '' : 's'} from you` }) : null
      ]),
      el('div', { className: 'lv-actions' }, [
        el('button', {
          className: 'cz-btn cz-btn-sm cz-btn-primary', text: 'View details',
          on: { click: () => { closeListView(); ideaPanel.open(idea.id); } }
        }),
        el('button', {
          className: 'cz-btn cz-btn-sm cz-btn-ghost', text: '👍 Support',
          on: {
            click: () => {
              sessionStore.addSupport(idea.id);
              galaxyApp.refreshStar(idea.id);
              showToast({ title: 'Support added', subtext: 'Saved on this device only.', type: 'support' });
            }
          }
        }),
        el('button', {
          className: 'cz-btn cz-btn-sm cz-btn-ghost', text: '🔗 Gallery',
          on: { click: () => window.open(idea.galleryUrl, '_blank', 'noopener') }
        })
      ])
    ]);
  }

  function render() {
    clearChildren(root);
    const list = appState.visibleIdeas.length ? appState.visibleIdeas : appState.ideas;
    root.appendChild(el('div', { className: 'lv-header' }, [
      el('h2', { text: `All ideas — list view (${list.length})` }),
      el('button', { className: 'cz-btn cz-btn-ghost', text: '✕ Close list view', on: { click: closeListView } })
    ]));
    const grid = el('div', { className: 'lv-grid' });
    list.forEach(idea => grid.appendChild(cardFor(idea)));
    root.appendChild(grid);
  }

  function openListView() {
    render();
    root.classList.add('open');
    document.body.classList.add('list-view-active');
    appState.setListViewOpen(true);
  }
  function closeListView() {
    root.classList.remove('open');
    document.body.classList.remove('list-view-active');
    appState.setListViewOpen(false);
  }

  appState.on('filtersChanged', () => { if (root.classList.contains('open')) render(); });
  sessionStore.on('activity', () => { if (root.classList.contains('open')) render(); });

  return {
    open: openListView,
    close: closeListView,
    toggle: () => (root.classList.contains('open') ? closeListView() : openListView()),
    isOpen: () => root.classList.contains('open')
  };
}

export function initKeyboardShortcuts({ appState, listView, legend }) {
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'TEXTAREA' || tag === 'INPUT') return; // never hijack typing
    if (e.key === 'Escape' && appState.selectedId) {
      appState.select(null);
    } else if (e.key.toLowerCase() === 'l' && !e.metaKey && !e.ctrlKey) {
      listView?.toggle();
    } else if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey) {
      legend?.toggle();
    }
  });
}
