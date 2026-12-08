// =============================================================================
// MISSION SPOTLIGHT & PRESENTATION MODE
// =============================================================================
// Mission Spotlight: a scripted cinematic flythrough highlighting one
// featured idea — designed from day one to double as the visual engine for
// Lucy's recurring "monthly innovation update" videos (see README roadmap).
// Presentation Mode: hides interactive chrome and favours clean, recordable
// camera motion, so the same universe can be used live in a leadership demo
// without rebuilding the story in a separate tool.

import { showToast } from './toastAndModals.js';
import { sessionStore } from '../core/sessionStore.js';

// Phase-3 note: in production this would be admin-configurable (see
// README.md "Integration guidance"). For the prototype it is one constant,
// chosen for having the richest, most quantified value statement in the
// current snapshot.
const DEFAULT_SPOTLIGHT_ID = '470f14de-0420-46e0-90f1-1e80a3486b8c'; // AI-Powered Resource & Skills Matching Agent

export function initMissionSpotlight({ appState, galaxyApp, ideaPanel }) {
  let running = false;

  function run(ideaId) {
    if (running) return;
    const idea = appState.getIdea(ideaId || DEFAULT_SPOTLIGHT_ID) || appState.ideas[0];
    running = true;
    showToast({ title: '🔭 Mission Spotlight', subtext: `Charting a course to "${idea.title}"…`, type: 'info', duration: 3000 });
    galaxyApp.spotlightFlightTo(idea.id, () => {
      ideaPanel.openAsSpotlight(idea.id);
      if (sessionStore.demoPreviewEnabled && idea.simulatedStage === 'implemented') {
        galaxyApp.triggerSupernova(idea.id);
        document.getElementById('supernova-flash')?.classList.add('active');
        setTimeout(() => document.getElementById('supernova-flash')?.classList.remove('active'), 1200);
        showToast({ title: '🌟 ANOTHER IDEA HAS TAKEN FLIGHT', subtext: idea.title, type: 'success', duration: 5000 });
      }
      running = false;
    });
  }

  return { run };
}

export function initPresentationMode({ appState, galaxyApp }) {
  const exitBtn = document.getElementById('presentation-exit-btn');

  function set(on) {
    appState.setPresentationMode(on);
    document.body.classList.toggle('presentation-mode', on);
    galaxyApp.setAutoRotate(on);
  }

  exitBtn?.addEventListener('click', () => set(false));

  return {
    toggle: () => set(!appState.presentationMode),
    set,
    isOn: () => appState.presentationMode
  };
}
