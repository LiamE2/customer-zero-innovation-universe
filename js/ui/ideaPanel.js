// =============================================================================
// IDEA PANEL — the glass detail panel shown when a star is selected.
// =============================================================================
// HONESTY CONTRACT: every field here is either (a) real text scraped from
// the live Idea Gallery, (b) a verbatim quote extracted from that real text
// (riskNote), or (c) explicitly local session data clearly labelled as such.
// Nothing is fabricated. See data/realIdeas.js and data/enrich.js headers.

import { el, clearChildren, truncate } from '../core/utils.js';
import { sessionStore } from '../core/sessionStore.js';
import { showToast, showTextInputModal, showConfirmModal } from './toastAndModals.js';

const JOURNEY_STEPS = [
  { id: 'submitted', label: 'Idea\nSubmitted' },
  { id: 'voting', label: 'Community\nVoting' },
  { id: 'review', label: 'Panel\nReview' },
  { id: 'experimentation', label: 'Experimen-\ntation' },
  { id: 'implemented', label: 'Implemen-\ntation' }
];

export function initIdeaPanel({ appState, galaxyApp }) {
  const panel = document.getElementById('idea-panel');
  if (!panel) return null;

  let currentId = null;
  let spotlightMode = false;
  let pendingSpotlight = false;

  // All opening/closing funnels through appState.select() so the rest of the
  // app (visited tracking, badges, list view) stays in sync — this listener
  // is the ONLY place that actually mutates the panel DOM, which avoids any
  // re-entrant open()-calls-select()-calls-open() loop.
  appState.on('selectionChanged', (id) => {
    if (id) {
      spotlightMode = pendingSpotlight;
      pendingSpotlight = false;
      currentId = id;
      render();
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
    } else {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
      currentId = null;
    }
  });

  sessionStore.on('activity', ({ id }) => { if (id === currentId) render(); });
  sessionStore.on('demoPreviewChanged', () => { if (currentId) render(); });

  /** Normal open (e.g. clicking a star, or a list-view card). */
  function open(id) { appState.select(id); }

  /** Open flagged as the Mission Spotlight feature — skips the panel's own
   *  camera flyTo since the spotlight sequence drives the camera itself. */
  function openAsSpotlight(id) { pendingSpotlight = true; appState.select(id); }

  function close() { appState.select(null); }

  function section(label, value) {
    return el('div', { className: 'ip-section' }, [
      el('h4', { text: label }),
      value
        ? el('p', { text: value })
        : el('p', { className: 'ip-missing', text: 'Not provided in the original idea submission.' })
    ]);
  }

  function buildJourney(idea) {
    const demo = sessionStore.demoPreviewEnabled;
    const currentStage = demo ? idea.simulatedStage : 'submitted';
    const currentIndex = JOURNEY_STEPS.findIndex(s => s.id === currentStage);

    const row = el('div', { className: 'ip-journey' });
    JOURNEY_STEPS.forEach((step, i) => {
      const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : '';
      const stepEl = el('div', { className: `ip-journey-step ${state}`.trim() }, [
        el('div', { className: 'line' }),
        el('div', { className: 'dot' }),
        el('span', { text: step.label })
      ]);
      row.appendChild(stepEl);
    });
    return row;
  }

  function buildActivityList(idea) {
    const activity = sessionStore.getIdeaActivity(idea.id);
    const items = [];
    if (activity.supports > 0) {
      items.push({ label: `👍 ${activity.supports} support${activity.supports === 1 ? '' : 's'} from you (this session)`, at: activity.lastActivityAt });
    }
    activity.feedback.forEach(f => items.push({ label: `💬 "${f.text}"`, at: f.at }));
    activity.improvements.forEach(f => items.push({ label: `💡 "${f.text}"`, at: f.at }));

    if (!items.length) {
      return el('p', { className: 'ip-missing', text: 'No contributions yet in this session. Be the first to support or comment below.' });
    }
    const list = el('div', { className: 'ip-activity-list' });
    items.sort((a, b) => (b.at || 0) - (a.at || 0)).forEach(it => {
      list.appendChild(el('div', { className: 'ip-activity-item' }, [
        el('div', { text: it.label }),
        el('div', { className: 'meta', text: it.at ? new Date(it.at).toLocaleString('en-AU', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : 'this session' })
      ]));
    });
    return list;
  }

  function render() {
    if (!currentId) return;
    const idea = appState.getIdea(currentId);
    if (!idea) return;
    clearChildren(panel);

    const catColor = `#${idea.category.color.toString(16).padStart(6, '0')}`;

    const header = el('div', { className: 'ip-header' }, [
      el('button', { className: 'cz-btn cz-btn-icon ip-close', text: '✕', attrs: { 'aria-label': 'Close idea panel' }, on: { click: close } })
    ]);

    const scroll = el('div', { className: 'ip-scroll cz-scroll' });

    if (spotlightMode) scroll.appendChild(el('span', { className: 'ip-ribbon spotlight', text: '🔭 Mission Spotlight' }));
    if (sessionStore.demoPreviewEnabled) scroll.appendChild(el('span', { className: 'ip-ribbon simulated', text: '⚠ Demo lifecycle preview — simulated stage' }));

    scroll.appendChild(el('span', { className: 'ip-cat-chip', text: idea.category.label, style: { background: catColor } }));
    scroll.appendChild(el('h2', { className: 'ip-title', text: idea.title }));
    scroll.appendChild(el('p', { className: 'ip-summary', text: idea.summary || '' }));

    scroll.appendChild(el('div', { className: 'ip-section' }, [
      el('h4', { text: 'Innovation journey' }),
      buildJourney(idea)
    ]));

    scroll.appendChild(section('Who it helps', idea.whoItHelps));
    scroll.appendChild(section('Problem being solved', idea.problem));
    scroll.appendChild(section('Potential benefits (value)', idea.value));
    scroll.appendChild(section('Tools and data used today', idea.toolsAndData));
    scroll.appendChild(section('Current process', idea.currentProcess));
    scroll.appendChild(section('Proposed new process', idea.newProcess));

    if (idea.riskNote) {
      scroll.appendChild(el('div', { className: 'ip-risk-note' }, [
        el('strong', { text: '⚠ Noted risk (from the idea\u2019s own submission): ' }),
        document.createTextNode(idea.riskNote)
      ]));
    }

    scroll.appendChild(el('div', { className: 'ip-section' }, [
      el('h4', { text: 'Community contributions' }),
      buildActivityList(idea)
    ]));

    const actions = el('div', { className: 'ip-actions' }, [
      el('button', {
        className: 'cz-btn cz-btn-primary', text: '👍 Support this idea',
        on: {
          click: () => {
            sessionStore.addSupport(idea.id);
            galaxyApp.refreshStar(idea.id);
            showToast({ title: 'Support added', subtext: 'Saved on this device only — not sent to the live Idea Gallery.', type: 'support' });
          }
        }
      }),
      el('button', {
        className: 'cz-btn cz-btn-accent', text: '💡 Suggest an improvement',
        on: {
          click: () => showTextInputModal({
            kind: 'improvement', ideaTitle: idea.title,
            onSubmit: (text) => {
              sessionStore.addImprovement(idea.id, text);
              galaxyApp.refreshStar(idea.id);
              render();
              showToast({ title: 'Suggestion saved', subtext: 'Visible as an orbiting satellite — local to this device.', type: 'improvement' });
            }
          })
        }
      }),
      el('button', {
        className: 'cz-btn cz-btn-ghost', text: '💬 Leave feedback',
        on: {
          click: () => showTextInputModal({
            kind: 'feedback', ideaTitle: idea.title,
            onSubmit: (text) => {
              sessionStore.addFeedback(idea.id, text);
              galaxyApp.refreshStar(idea.id);
              render();
              showToast({ title: 'Feedback saved', subtext: 'Visible as an orbiting satellite — local to this device.', type: 'feedback' });
            }
          })
        }
      }),
      el('button', {
        className: 'cz-btn cz-btn-ghost', text: '🚀 Explore related ideas',
        attrs: idea.relatedIds?.length ? {} : { disabled: true, title: 'No related ideas were found by keyword matching.' },
        on: { click: () => { if (idea.relatedIds?.length) appState.select(idea.relatedIds[0]); } }
      }),
      el('button', {
        className: 'cz-btn cz-btn-ghost', text: '🔗 Open in Idea Gallery',
        on: { click: () => window.open(idea.galleryUrl, '_blank', 'noopener') }
      })
    ]);
    scroll.appendChild(actions);

    scroll.appendChild(el('p', {
      className: 'ip-demo-note',
      text: 'Title, summary, and all process/value text above are real content from the live Customer Zero Idea Gallery. Lifecycle stage, votes and contributions reflect this prototype session only, unless Demo lifecycle preview is switched on in Mission Control.'
    }));

    panel.appendChild(header);
    panel.appendChild(scroll);

    if (!spotlightMode) galaxyApp.flyToIdea(idea.id);
  }

  return { open, openAsSpotlight, close, isOpen: () => !!currentId };
}
