// =============================================================================
// THREE.JS DEPENDENCIES — single pinned version, re-exported for every module.
// =============================================================================
// Loaded from jsdelivr's CDN as native ES modules. Centralising the version
// here means every galaxy module imports from this one file instead of
// hard-coding a CDN URL + version number everywhere.
//
// NOTE: requires the page to be served over http(s) — ES module imports of
// remote URLs are blocked under file:// in most browsers. Use serve.ps1
// (see README.md) to run a tiny local static server.

const THREE_VERSION = '0.165.0';
const BASE = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}`;

export * as THREE from 'three';
export { OrbitControls } from 'three/addons/controls/OrbitControls.js';
export { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
export { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
export { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
export { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const THREE_CDN_BASE = BASE;
