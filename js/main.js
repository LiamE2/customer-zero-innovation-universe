// =============================================================================
// MAIN — application bootstrap. Composition root: creates every module and
// wires them together. No rendering logic lives here, only wiring.
// =============================================================================

import { REAL_IDEAS, REAL_IDEAS_SOURCE } from './data/realIdeas.js';
import { enrichIdeas } from './data/enrich.js';
import { AppState } from './core/state.js';
import { sessionStore } from './core/sessionStore.js';
import { isLowPowerDevice, prefersReducedMotion } from './core/utils.js';
import { GalaxyApp } from './galaxy/galaxyApp.js';
import { initRocketCursor } from './cursor/rocketCursor.js';
import { initLaunchIntro } from './intro/launchIntro.js';
import { initTooltip } from './ui/tooltip.js';
import { initIdeaPanel } from './ui/ideaPanel.js';
import { initLegend } from './ui/legend.js';
import { initHallOfInnovation } from './ui/hallOfInnovation.js';
import { initMissionSpotlight, initPresentationMode } from './ui/missionSpotlightAndPresentation.js';
import { initBadges } from './ui/badges.js';
import { initListView, initKeyboardShortcuts } from './ui/accessibility.js';
import { initMissionControl } from './ui/missionControl.js';
import { showToast, showConfirmModal } from './ui/toastAndModals.js';

console.info(
  `%cCUSTOMER ZERO: INNOVATION UNIVERSE%c\n46 real ideas captured from ${REAL_IDEAS_SOURCE.sourceUrl} on ${REAL_IDEAS_SOURCE.capturedAt}.\nLifecycle stage, votes and contributions beyond "Submitted" are session-local or clearly-labelled demo data — see README.md.`,
  'font-weight:800;font-size:13px;color:#5b8cff', 'color:inherit'
);

function resolveQuality() {
  const forced = localStorage.getItem('cz_force_quality');
  if (forced === 'low') return 'low';
  if (forced === 'high') return 'high';
  return isLowPowerDevice() ? 'medium' : 'high';
}

function boot() {
  const ideas = enrichIdeas(REAL_IDEAS);
  const appState = new AppState(ideas);

  const container = document.getElementById('galaxy-canvas-container');
  const clusterLabelLayer = document.getElementById('cluster-label-layer');
  const viewport = document.getElementById('galaxy-viewport');

  const galaxyApp = new GalaxyApp({ container, clusterLabelLayer, ideas, quality: resolveQuality() });
  galaxyApp.start();

  // Selection/hover bridge: 3D picking -> central app state.
  galaxyApp.on('select', (id) => appState.select(id));
  galaxyApp.on('hover', (id) => appState.hover(id));
  galaxyApp.on('asteroidClick', (ideaId) => {
    const idea = appState.getIdea(ideaId);
    if (!idea || !idea.riskNote) return;
    showConfirmModal({
      title: '⚠ Challenge noted in this idea',
      body: idea.riskNote,
      confirmLabel: 'Acknowledge (demo only)',
      onConfirm: () => {
        galaxyApp.acknowledgeAsteroid(ideaId);
        showToast({ title: 'Challenge acknowledged', subtext: 'Local to this device — does not change anything in the live Idea Gallery.', type: 'success' });
      }
    });
  });
  galaxyApp.on('satelliteClick', ({ contribution }) => {
    if (!contribution) return;
    if (contribution.text) {
      showToast({ title: `Your ${contribution.type}`, subtext: contribution.text, type: contribution.type, duration: 6000 });
    } else {
      showToast({ title: 'Your support', subtext: 'Added to this idea in this session.', type: 'support' });
    }
  });

  // Rocket cursor (desktop fine-pointer only; menus/forms keep native cursor).
  const cursor = initRocketCursor({ viewportEl: viewport });
  if (cursor) {
    galaxyApp.on('hover', (id) => cursor.setHovering(!!id));
    galaxyApp.on('select', () => cursor.pulseSelecting());
  }

  // Warp overlay flourish on long camera jumps.
  const warpOverlay = document.getElementById('warp-overlay');
  galaxyApp.on('warp', () => {
    if (!warpOverlay || prefersReducedMotion()) return;
    warpOverlay.classList.remove('active');
    void warpOverlay.offsetWidth;
    warpOverlay.classList.add('active');
  });

  initTooltip({ galaxyApp, appState });
  const ideaPanel = initIdeaPanel({ appState, galaxyApp });
  const legend = initLegend();
  const hall = initHallOfInnovation({ appState, galaxyApp });
  const spotlight = initMissionSpotlight({ appState, galaxyApp, ideaPanel });
  const presentation = initPresentationMode({ appState, galaxyApp });
  const listView = initListView({ appState, galaxyApp, ideaPanel });
  initBadges();

  // Lightweight debug handle (harmless in production: read/inspect only via
  // the browser console; no UI references this). Useful for QA/demo scripts.
  window.__cz = { appState, galaxyApp, sessionStore, ideaPanel, hall, spotlight, presentation, listView };

  // --- Launch intro -----------------------------------------------------
  const introController = initLaunchIntro({
    onBeginExploring: ({ animated }) => {
      if (animated && !prefersReducedMotion()) {
        galaxyApp.triggerBigBangReveal();
        runBigBangCaptions();
        if (!sessionStorage.getItem('cz_tour_shown_v1')) {
          sessionStorage.setItem('cz_tour_shown_v1', '1');
          setTimeout(() => runOnboardingTour(), 6600);
        }
      } else {
        // Repeat visit within the same session, OR the user prefers reduced
        // motion — show the fully-formed galaxy instantly, no cascade/
        // captions. The one-time tour (text only, no motion) can still run.
        galaxyApp.revealInstantly();
        if (animated && !sessionStorage.getItem('cz_tour_shown_v1')) {
          sessionStorage.setItem('cz_tour_shown_v1', '1');
          setTimeout(() => runOnboardingTour(), 800);
        }
      }
    }
  });

  function runBigBangCaptions() {
    const caption = document.getElementById('bigbang-caption');
    if (!caption) return;
    const lines = [
      'Every innovation starts with a single idea.',
      'Together, we\u2019re building a universe of possibilities.'
    ];
    const show = (text, delay, hold) => {
      setTimeout(() => {
        caption.textContent = text;
        caption.classList.add('visible');
        setTimeout(() => caption.classList.remove('visible'), hold);
      }, delay);
    };
    show(lines[0], 200, 2600);
    show(lines[1], 3400, 3000);
  }

  // --- Mission Control (composition root wires its action callbacks) ----
  initMissionControl({ appState, galaxyApp, hall, spotlight, presentation, introController, legend, listView });
  initKeyboardShortcuts({ appState, listView, legend });

  // --- Top toolbar --------------------------------------------------------
  document.getElementById('toolbar-list-btn')?.addEventListener('click', () => listView.toggle());
  document.getElementById('toolbar-legend-btn')?.addEventListener('click', () => legend.toggle());
  document.getElementById('toolbar-help-btn')?.addEventListener('click', () => runOnboardingTour());

  // --- Lightweight first-visit onboarding tour ---------------------------
  function runOnboardingTour() {
    const steps = [
      { text: 'This is Mission Control — search, filter by cluster, and track your own exploration.', anchor: '#mission-control' },
      { text: 'Click any glowing star to open its idea, support it, or leave feedback.', anchor: '#galaxy-viewport' },
      { text: 'No 3D needed — toggle List view any time for a fully accessible, keyboard-friendly list.', anchor: '#toolbar-list-btn' },
      { text: 'Check the Legend to understand what every colour and shape means.', anchor: '#toolbar-legend-btn' }
    ];
    let i = 0;
    const bubble = document.createElement('div');
    bubble.className = 'tour-bubble cz-glass';
    document.body.appendChild(bubble);

    function renderStep() {
      const step = steps[i];
      const anchorEl = document.querySelector(step.anchor);
      bubble.innerHTML = '';
      const h = document.createElement('h5'); h.textContent = `Welcome tour (${i + 1}/${steps.length})`;
      const p = document.createElement('p'); p.textContent = step.text;
      const actions = document.createElement('div'); actions.className = 'tour-actions';
      const skip = document.createElement('button'); skip.className = 'cz-btn cz-btn-ghost cz-btn-sm'; skip.textContent = 'Skip';
      skip.onclick = () => bubble.remove();
      const next = document.createElement('button'); next.className = 'cz-btn cz-btn-primary cz-btn-sm';
      next.textContent = i === steps.length - 1 ? 'Got it' : 'Next';
      next.onclick = () => { i++; if (i >= steps.length) bubble.remove(); else renderStep(); };
      actions.appendChild(skip); actions.appendChild(next);
      bubble.appendChild(h); bubble.appendChild(p); bubble.appendChild(actions);

      if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        bubble.style.left = `${Math.min(window.innerWidth - 300, rect.right + 16)}px`;
        bubble.style.top = `${Math.max(16, rect.top)}px`;
      } else {
        bubble.style.left = '50%'; bubble.style.top = '50%'; bubble.style.transform = 'translate(-50%,-50%)';
      }
    }
    renderStep();
  }


  window.addEventListener('beforeunload', () => cursor?.dispose());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
