// =============================================================================
// AUDIO ENGINE — tiny synthesized ambient/rocket sound via Web Audio API.
// =============================================================================
// No external audio assets are used (keeps the prototype self-contained and
// license-clean). Sound is OFF by default everywhere and only ever starts
// from an explicit user gesture (clicking the sound toggle), satisfying both
// the brief's requirement and browser autoplay policy.

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this._ambientNodes = null;
  }

  _ensureContext() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  enable() {
    this.enabled = true;
    const ctx = this._ensureContext();
    if (this._ambientNodes) return;

    const master = ctx.createGain();
    master.gain.value = 0.05;
    master.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine'; osc1.frequency.value = 55;
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine'; osc2.frequency.value = 82.5;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);

    osc1.connect(master); osc2.connect(master);
    osc1.start(); osc2.start(); lfo.start();
    this._ambientNodes = { master, osc1, osc2, lfo };
  }

  disable() {
    this.enabled = false;
    if (this._ambientNodes) {
      const { master, osc1, osc2, lfo } = this._ambientNodes;
      const now = this.ctx.currentTime;
      master.gain.setTargetAtTime(0, now, 0.3);
      setTimeout(() => { try { osc1.stop(); osc2.stop(); lfo.stop(); } catch { /* already stopped */ } }, 600);
      this._ambientNodes = null;
    }
  }

  toggle() { this.enabled ? this.disable() : this.enable(); return this.enabled; }

  /** One-shot synthesized liftoff rumble (noise through a sweeping lowpass). */
  playLiftoff() {
    if (!this.enabled) return;
    const ctx = this._ensureContext();
    const duration = 2.2;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(90, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 1.4);
    filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + duration);
  }
}

export const audioEngine = new AudioEngine();
