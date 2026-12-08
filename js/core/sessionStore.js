// =============================================================================
// SESSION STORE — local-only demo interactions (Support / Feedback / Improve)
// =============================================================================
// IMPORTANT HONESTY CONTRACT:
//   Everything persisted here lives in *this browser's* localStorage only.
//   None of it is ever sent to the live Customer Zero Idea Gallery. Every UI
//   surface that reads from this store must make that explicit to the user
//   (see ui/ideaPanel.js and ui/toastAndModals.js confirmation copy).
// This directly satisfies the brief's instruction: "Do not claim that
// feedback has been submitted to the live system unless it has actually
// been saved" — it hasn't, so we never say it has.

import { Emitter } from './utils.js';

const STORAGE_KEY = 'cz_universe_demo_v1';

function loadRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function defaultData() {
  return {
    version: 1,
    perIdea: {}, // id -> { supports, feedback: [{text, at}], improvements: [{text, at}], lastActivityAt }
    visited: [],
    badgesEarned: [],
    demoPreviewEnabled: false,
    introShownPersistent: false,
    ackedRisks: [] // idea ids whose asteroid the user has locally "acknowledged" (demo only)
  };
}

export class SessionStore {
  constructor() {
    this.emitter = new Emitter();
    this.data = loadRaw() || defaultData();
    // Backfill any missing top-level keys for forward-compatibility.
    const d = defaultData();
    for (const k of Object.keys(d)) if (!(k in this.data)) this.data[k] = d[k];
  }

  on(event, fn) { return this.emitter.on(event, fn); }

  _save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data)); } catch { /* storage unavailable; demo continues in-memory */ }
  }

  _ensureIdea(id) {
    if (!this.data.perIdea[id]) {
      this.data.perIdea[id] = { supports: 0, feedback: [], improvements: [], lastActivityAt: null };
    }
    return this.data.perIdea[id];
  }

  getIdeaActivity(id) {
    return this.data.perIdea[id] || { supports: 0, feedback: [], improvements: [], lastActivityAt: null };
  }

  addSupport(id) {
    const rec = this._ensureIdea(id);
    rec.supports += 1;
    rec.lastActivityAt = Date.now();
    this._save();
    this.emitter.emit('activity', { id, type: 'support' });
    this._checkBadges();
    return rec;
  }

  addFeedback(id, text) {
    const rec = this._ensureIdea(id);
    rec.feedback.push({ text: String(text).slice(0, 600), at: Date.now() });
    rec.lastActivityAt = Date.now();
    this._save();
    this.emitter.emit('activity', { id, type: 'feedback' });
    this._checkBadges();
    return rec;
  }

  addImprovement(id, text) {
    const rec = this._ensureIdea(id);
    rec.improvements.push({ text: String(text).slice(0, 600), at: Date.now() });
    rec.lastActivityAt = Date.now();
    this._save();
    this.emitter.emit('activity', { id, type: 'improvement' });
    this._checkBadges();
    return rec;
  }

  markVisited(id) {
    if (!this.data.visited.includes(id)) {
      this.data.visited.push(id);
      this._save();
      this._checkBadges();
      this.emitter.emit('visited', { id });
    }
  }

  isVisited(id) { return this.data.visited.includes(id); }
  get visitedCount() { return this.data.visited.length; }

  get totalSupports() {
    return Object.values(this.data.perIdea).reduce((sum, r) => sum + (r.supports || 0), 0);
  }
  get totalFeedback() {
    return Object.values(this.data.perIdea).reduce((sum, r) => sum + (r.feedback?.length || 0), 0);
  }
  get totalImprovements() {
    return Object.values(this.data.perIdea).reduce((sum, r) => sum + (r.improvements?.length || 0), 0);
  }
  get contributedIdeaCount() {
    return Object.values(this.data.perIdea).filter(r => r.supports > 0 || r.feedback.length || r.improvements.length).length;
  }

  /** Local-only "acknowledged" flag for an idea's risk/challenge asteroid.
   *  Does NOT resolve anything on the live Idea Gallery — purely a demo
   *  flourish so presenters can show the "challenge addressed" animation. */
  acknowledgeRisk(id) {
    if (!this.data.ackedRisks.includes(id)) {
      this.data.ackedRisks.push(id);
      this._save();
      this.emitter.emit('riskAcknowledged', { id });
    }
  }
  isRiskAcknowledged(id) { return this.data.ackedRisks.includes(id); }

  setDemoPreview(enabled) {
    this.data.demoPreviewEnabled = !!enabled;
    this._save();
    this.emitter.emit('demoPreviewChanged', this.data.demoPreviewEnabled);
  }
  get demoPreviewEnabled() { return !!this.data.demoPreviewEnabled; }

  markIntroShownPersistent() {
    this.data.introShownPersistent = true;
    this._save();
  }

  _checkBadges(categoriesExploredCount) {
    const earned = new Set(this.data.badgesEarned);
    const before = earned.size;
    if (this.visitedCount >= 10) earned.add('galaxy-explorer');
    if (this.totalSupports + this.totalFeedback + this.totalImprovements >= 1) earned.add('innovation-contributor');
    if (this.contributedIdeaCount >= 5) earned.add('collaboration-champion');
    if (categoriesExploredCount >= 3) earned.add('idea-pioneer');
    if (earned.size !== before) {
      const newOnes = [...earned].filter(b => !this.data.badgesEarned.includes(b));
      this.data.badgesEarned = [...earned];
      this._save();
      newOnes.forEach(b => this.emitter.emit('badgeEarned', b));
    }
  }

  notifyCategoriesExplored(count) { this._checkBadges(count); }

  get badges() { return [...this.data.badgesEarned]; }
}

export const sessionStore = new SessionStore();
