// =============================================================================
// ENRICHMENT — derives presentation data from the real ideas, honestly.
// =============================================================================
// Everything in this file is either:
//   (a) a deterministic, explainable transform of REAL text (category,
//       related ideas, risk notes), or
//   (b) clearly namespaced as "simulated" and only ever used when the user
//       has explicitly switched on the demo lifecycle preview — never shown
//       by default, never mixed silently with real fields.
// See README.md "Design explanation" for the full rationale.

import { classifyCategory } from './categories.js';

const STOPWORDS = new Set(['the','and','for','with','that','this','from','into','their','a','an','to','of','in','on','is','are','it','as','by','or','be','we','our','can','so','at','will','they','them','who','what','when','how','not','no','if','than','then','which','its','also','more','most','get','gets','getting']);

// A curated vocabulary of meaningful, matchable terms (beyond generic English)
// used to detect genuine topical overlap between ideas for the constellation
// "related ideas" lines — explicit keyword overlap, per the brief's
// requirement that any similarity matching be explainable.
const SIGNIFICANT_TERMS = [
  'copilot', 'agent', 'ai', 'teams', 'sharepoint', 'outlook', 'projectworks',
  'raven', 'hubspot', 'budget', 'timesheet', 'proposal', 'sow', 'deliverable',
  'library', 'resourcing', 'skills', 'capability', 'onboarding', 'kpi',
  'performance', 'review', 'client', 'sales', 'bid', 'automation', 'dashboard',
  'planner', 'devops', 'knowledge', 'lessons', 'branding', 'scheduling',
  'meeting', 'transcript', 'reporting', 'margin', 'revenue', 'quality'
];

function tokenSet(text) {
  const words = (text.toLowerCase().match(/[a-z²]+/g) || []).filter(w => w.length > 3 && !STOPWORDS.has(w));
  return new Set(words);
}

function significantTermHits(text) {
  const lower = text.toLowerCase();
  return new Set(SIGNIFICANT_TERMS.filter(t => lower.includes(t)));
}

/** Simple deterministic string hash -> 32-bit unsigned int. */
export function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic pseudo-random float in [0,1) seeded from a string. */
export function seededFloat(str, salt = '') {
  const h = hashString(str + '::' + salt);
  return (h % 1000000) / 1000000;
}

/**
 * Extracts a verbatim "risk" note from an idea's own Value text, if the
 * contributor wrote one (many do, e.g. "Risk: using the wrong version...").
 * This is REAL, quoted text -- not fabricated -- used to power the asteroid
 * (challenge) visualisation honestly.
 */
function extractRiskNote(valueText) {
  if (!valueText) return null;
  const re = /Risk\s*[:\-]\s*([\s\S]*?)(?=\n\s*[A-Z][A-Za-z /]{2,40}\s*[:\-]|$)/i;
  const m = valueText.match(re);
  if (!m) return null;
  const note = m[1].trim().replace(/\s+/g, ' ');
  if (note.length < 8) return null;
  return note.length > 320 ? note.slice(0, 317).trim() + '…' : note;
}

const STAGES = ['submitted', 'voting', 'review', 'experimentation', 'implemented'];
const STAGE_WEIGHTS = [0.30, 0.25, 0.17, 0.08, 0.20]; // illustrative distribution only

function simulatedStageFor(id) {
  const r = seededFloat(id, 'stage');
  let acc = 0;
  for (let i = 0; i < STAGES.length; i++) {
    acc += STAGE_WEIGHTS[i];
    if (r < acc) return STAGES[i];
  }
  return STAGES[0];
}

/**
 * Turns the raw scraped idea records into the fully-enriched objects the
 * galaxy renders. `raw` is the array from js/data/realIdeas.js.
 */
export function enrichIdeas(raw) {
  const prepared = raw.map(idea => {
    const sections = idea.sections || {};
    const fullText = [idea.title, idea.summary, ...Object.values(sections)].join('\n\n');
    const { category } = classifyCategory(idea);
    const riskNote = extractRiskNote(sections['Value']);
    return {
      id: idea.id,
      galleryUrl: `https://ai-frontdoor.azurewebsites.net${idea.href}`,
      title: idea.title || 'Untitled idea',
      summary: idea.summary || '',
      whoItHelps: sections['Who it helps'] || '',
      problem: sections['Problem'] || '',
      value: sections['Value'] || '',
      toolsAndData: sections['Tools and data'] || '',
      currentProcess: sections['Current process'] || '',
      newProcess: sections['New process'] || '',
      category,
      riskNote,
      simulatedStage: simulatedStageFor(idea.id),
      seed: seededFloat(idea.id, 'layout'),
      sizeSeed: seededFloat(idea.id, 'size'),
      hueSeed: seededFloat(idea.id, 'hue'),
      _tokens: tokenSet(fullText),
      _terms: significantTermHits(fullText)
    };
  });

  // Compute related ideas via explicit keyword/category overlap.
  for (const idea of prepared) {
    const scored = [];
    for (const other of prepared) {
      if (other.id === idea.id) continue;
      let score = 0;
      if (other.category.id === idea.category.id) score += 2;
      let sharedTerms = 0;
      for (const t of idea._terms) {
        if (other._terms.has(t)) sharedTerms++;
      }
      score += sharedTerms;
      if (score > 0) scored.push({ id: other.id, score, crossCategory: other.category.id !== idea.category.id });
    }
    scored.sort((a, b) => b.score - a.score);
    idea.relatedIds = scored.slice(0, 4).map(s => s.id);
    idea.relatedCrossCategory = scored.slice(0, 4).filter(s => s.crossCategory).map(s => s.id);
  }

  // Strip internal working fields before returning.
  return prepared.map(({ _tokens, _terms, ...rest }) => rest);
}
