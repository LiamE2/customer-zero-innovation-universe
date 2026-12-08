// =============================================================================
// LAUNCH INTRO — the cinematic rocket-launch opening sequence.
// =============================================================================
// Expects the static DOM skeleton already present in index.html (see that
// file for structure/IDs). This module only sequences timing + state.
//
// Requirements implemented here:
//  - ~8-12s cinematic sequence with a Skip Intro option always available.
//  - Respects prefers-reduced-motion (jumps straight to the welcome screen).
//  - Does not replay unnecessarily within the same browser session
//    (sessionStorage guard) but can be explicitly replayed from Mission
//    Control for demos/presentations.
//  - Sound is OFF by default; the user must opt in via the sound toggle.

import { prefersReducedMotion } from '../core/utils.js';
import { createIntroCanvas } from './introCanvas.js';
import { audioEngine } from './audioEngine.js';

const SESSION_KEY = 'cz_intro_played_v1';

export function initLaunchIntro({ onBeginExploring }) {
  const root = document.getElementById('launch-intro');
  const canvasEl = document.getElementById('intro-canvas');
  const rocketWrap = document.getElementById('intro-rocket-wrap');
  const countdownNum = document.getElementById('intro-countdown-num');
  const welcome = document.getElementById('intro-welcome');
  const skipBtn = document.getElementById('intro-skip-btn');
  const soundBtn = document.getElementById('intro-sound-btn');
  const beginBtn = document.getElementById('begin-exploring-btn');
  const introCopy = document.getElementById('intro-copy');

  const canvas = createIntroCanvas(canvasEl);
  canvas.start();

  let timers = [];
  let finished = false;
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const after = (ms, fn) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

  function setSoundIcon() {
    soundBtn.textContent = audioEngine.enabled ? '🔊' : '🔈';
    soundBtn.setAttribute('aria-pressed', String(audioEngine.enabled));
    soundBtn.setAttribute('aria-label', audioEngine.enabled ? 'Mute ambient sound' : 'Enable ambient sound');
  }
  soundBtn.addEventListener('click', () => { audioEngine.toggle(); setSoundIcon(); });
  setSoundIcon();

  function showWelcome() {
    finished = true;
    clearTimers();
    rocketWrap.style.display = 'none';
    introCopy.style.display = 'none';
    welcome.classList.add('visible');
  }

  function finishAndReveal() {
    root.classList.add('fading-out');
    canvas.stop();
    after(900, () => { root.style.display = 'none'; });
    sessionStorage.setItem(SESSION_KEY, '1');
    onBeginExploring && onBeginExploring({ animated: true });
  }

  beginBtn.addEventListener('click', finishAndReveal);
  skipBtn.addEventListener('click', () => { if (!finished) showWelcome(); });

  function runCountdownThenLaunch() {
    const steps = ['3', '2', '1'];
    steps.forEach((label, i) => {
      after(1200 + i * 1000, () => {
        countdownNum.textContent = label;
        countdownNum.classList.remove('count-tick');
        void countdownNum.offsetWidth; // restart CSS animation
        countdownNum.classList.add('count-tick');
      });
    });
    const ignitionAt = 1200 + steps.length * 1000;
    after(ignitionAt, () => {
      countdownNum.textContent = '';
      rocketWrap.classList.add('ignite');
      audioEngine.playLiftoff();
      const rect = rocketWrap.getBoundingClientRect();
      const exhaustX = rect.left + rect.width / 2;
      const exhaustY = rect.bottom - 6;
      let exhaustTicks = 0;
      const exhaustTimer = setInterval(() => {
        canvas.spawnExhaust(exhaustX, exhaustY, 8);
        exhaustTicks++;
        if (exhaustTicks > 40) clearInterval(exhaustTimer);
      }, 70);
    });
    after(ignitionAt + 650, () => {
      rocketWrap.classList.remove('ignite');
      rocketWrap.classList.add('ascend');
    });
    after(ignitionAt + 650 + 3600, showWelcome);
  }

  // --- Entry point -----------------------------------------------------
  const alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === '1';

  if (alreadyPlayed) {
    canvas.stop();
    root.style.display = 'none';
    onBeginExploring && onBeginExploring({ animated: false });
    return { replay: () => replay() };
  }

  if (prefersReducedMotion()) {
    introCopy.style.display = 'none';
    rocketWrap.style.display = 'none';
    showWelcome();
  } else {
    runCountdownThenLaunch();
  }

  function replay() {
    clearTimers();
    finished = false;
    root.style.display = 'flex';
    root.classList.remove('fading-out');
    welcome.classList.remove('visible');
    rocketWrap.style.display = '';
    introCopy.style.display = '';
    rocketWrap.classList.remove('ignite', 'ascend');
    countdownNum.textContent = '';
    canvas.start();
    if (prefersReducedMotion()) showWelcome();
    else runCountdownThenLaunch();
  }

  return { replay };
}
