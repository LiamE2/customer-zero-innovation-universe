// =============================================================================
// APP STATE — central store for ideas, filters, selection + UI flags.
// =============================================================================

import { Emitter } from './utils.js';
import { sessionStore } from './sessionStore.js';

export class AppState {
  constructor(ideas) {
    this.emitter = new Emitter();
    this.ideas = ideas;
    this.ideaById = new Map(ideas.map(i => [i.id, i]));
    this.selectedId = null;
    this.hoveredId = null;
    this.filters = { search: '', categoryId: null, stage: null };
    this.listViewOpen = false;
    this.presentationMode = false;
    this.categoriesExplored = new Set();
  }

  on(event, fn) { return this.emitter.on(event, fn); }

  getIdea(id) { return this.ideaById.get(id) || null; }

  select(id) {
    if (this.selectedId === id) return;
    this.selectedId = id;
    if (id) {
      sessionStore.markVisited(id);
      const idea = this.getIdea(id);
      if (idea) {
        this.categoriesExplored.add(idea.category.id);
        sessionStore.notifyCategoriesExplored(this.categoriesExplored.size);
      }
    }
    this.emitter.emit('selectionChanged', id);
  }

  hover(id) {
    if (this.hoveredId === id) return;
    this.hoveredId = id;
    this.emitter.emit('hoverChanged', id);
  }

  setSearch(text) {
    this.filters.search = text || '';
    this.emitter.emit('filtersChanged', this.filters);
  }

  setCategoryFilter(categoryId) {
    this.filters.categoryId = categoryId || null;
    this.emitter.emit('filtersChanged', this.filters);
  }

  setStageFilter(stage) {
    this.filters.stage = stage || null;
    this.emitter.emit('filtersChanged', this.filters);
  }

  resetFilters() {
    this.filters = { search: '', categoryId: null, stage: null };
    this.emitter.emit('filtersChanged', this.filters);
  }

  /** Returns true if an idea currently matches the active filters. */
  matchesFilters(idea) {
    const f = this.filters;
    if (f.categoryId && idea.category.id !== f.categoryId) return false;
    if (f.stage) {
      const stage = sessionStore.demoPreviewEnabled ? idea.simulatedStage : 'submitted';
      if (stage !== f.stage) return false;
    }
    if (f.search) {
      const q = f.search.toLowerCase();
      const hay = `${idea.title} ${idea.summary} ${idea.whoItHelps}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  get visibleIdeas() {
    return this.ideas.filter(i => this.matchesFilters(i));
  }

  setListViewOpen(open) {
    this.listViewOpen = open;
    this.emitter.emit('listViewChanged', open);
  }

  setPresentationMode(on) {
    this.presentationMode = on;
    this.emitter.emit('presentationModeChanged', on);
  }
}
