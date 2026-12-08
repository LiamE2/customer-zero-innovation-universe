// =============================================================================
// CATEGORIES — explicit keyword-matched innovation clusters
// =============================================================================
// Per the brief: "For the prototype, use explicit category and keyword
// matching. Any future AI-powered similarity matching must be explainable and
// clearly labelled." Nothing here is inferred by a model — every idea's
// category is the highest-scoring keyword match, fully deterministic and
// reproducible. These are illustrative groupings, not confirmed Idea Gallery
// taxonomy (the live gallery does not expose a category field).

export const CATEGORIES = [
  {
    id: 'copilot-ai',
    label: 'Copilot & AI Agents',
    short: 'Copilot & AI',
    color: 0x5b8cff,
    keywords: ['copilot', 'agent', ' ai ', 'ai-powered', 'ai powered', 'llm', 'artificial intelligence', 'genai', 'claude', 'chatgpt', 'gpt']
  },
  {
    id: 'automation',
    label: 'Automation & Process',
    short: 'Automation',
    color: 0x21c795,
    keywords: ['automat', 'workflow', 'auto-input', 'auto populate', 'streamlin', 'trigger', 'process']
  },
  {
    id: 'knowledge',
    label: 'Knowledge & Deliverables',
    short: 'Knowledge',
    color: 0xf5c451,
    keywords: ['deliverable', 'library', 'reuse', 'reusable', 'template', 'knowledge', 'document', 'case stud', 'sanitis', 'catalogue', 'proposal', 'sow', 'backlog', 'user stor']
  },
  {
    id: 'people-skills',
    label: 'People, Skills & Resourcing',
    short: 'People & Skills',
    color: 0xd96bd9,
    keywords: ['staffing', 'resourc', 'skills', 'capability', 'matching', 'allocation', 'utilisation', 'utilization', 'availability', 'passion project']
  },
  {
    id: 'client-sales',
    label: 'Client & Sales Experience',
    short: 'Client & Sales',
    color: 0xff8a5c,
    keywords: ['client', 'sales', 'bid', 'prospect', 'pre-sales', 'presales', 'hubspot', 'customer', 'proposal']
  },
  {
    id: 'performance-growth',
    label: 'Performance & Growth',
    short: 'Performance',
    color: 0x6bd9c7,
    keywords: ['performance', 'career', 'kpi', 'appraisal', 'professional development', ' pd ', 'training', 'learning', 'development charter', 'promotion']
  },
  {
    id: 'collaboration',
    label: 'Collaboration & Comms',
    short: 'Collaboration',
    color: 0x8f9bff,
    keywords: ['teams chat', 'meeting', 'calendar', 'scheduling', 'briefing', 'outlook', 'onboard', 'whiteboard', 'lesson', 'decision summar']
  },
  {
    id: 'finance-commercial',
    label: 'Finance & Commercial',
    short: 'Finance',
    color: 0x4fd1ff,
    keywords: ['budget', 'cost model', 'margin', 'revenue', 'rate', 'burn', 'timesheet', 'projectworks', 'invoice', 'pricing']
  },
  {
    id: 'culture-wellbeing',
    label: 'Culture & Wellbeing',
    short: 'Culture',
    color: 0xff6b8a,
    keywords: ['candy', 'beer', 'culture', 'morale', 'engagement program', 'retention', 'fun', 'wellbeing']
  },
  {
    id: 'platform-emerging',
    label: 'Platform & Emerging Tech',
    short: 'Platform',
    color: 0xb0231b,
    keywords: ['mcp server', 'mcp ', 'platform', 'infrastructure', 'duplicate', 'ranking board', 'reckoner', 'skill hosting', 'devops', 'azure devops']
  },
  {
    id: 'ways-of-working',
    label: 'Ways of Working',
    short: 'Ways of Working',
    color: 0xd9dbf5,
    keywords: ['way we work', 'how it works', 'visibility', 'transparent', 'friction']
  }
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

/**
 * Score + classify a blob of idea text against the category keyword sets.
 * Deterministic, explainable, weighted by field (title > summary > body).
 */
export function classifyCategory(idea) {
  const title = ` ${(idea.title || '').toLowerCase()} `;
  const summary = ` ${(idea.summary || '').toLowerCase()} `;
  const body = ` ${Object.values(idea.sections || {}).join(' ').toLowerCase()} `;

  let best = null;
  let bestScore = 0;
  const scores = [];

  for (const cat of CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      const k = kw.toLowerCase();
      if (title.includes(k)) score += 3;
      if (summary.includes(k)) score += 2;
      if (body.includes(k)) score += 1;
    }
    scores.push({ id: cat.id, score });
    if (score > bestScore) {
      bestScore = score;
      best = cat;
    }
  }

  if (!best || bestScore === 0) {
    best = CATEGORY_BY_ID['ways-of-working'];
  }

  return { category: best, scores };
}
