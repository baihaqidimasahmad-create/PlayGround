// Tiny synthesized sound effects (no audio assets needed).
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noise = null;
    this.muted = false;
    this.ambience = null;
    this.nextChirp = 0;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.5;
      this.master.connect(this.ctx.destination);
      this.noise = this.makeNoise(1.2);
      this.startAmbience();
    } catch {
      this.ctx = null;
    }
  }

  makeNoise(seconds) {
    const ctx = this.ctx;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  startAmbience() {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.4;
    const gain = ctx.createGain();
    gain.gain.value = 0.012;
    src.connect(filter).connect(gain).connect(this.master);
    src.start();
    this.ambience = gain;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.5, this.ctx.currentTime, 0.02);
    }
  }

  tick(nextChirp) { this.nextChirp = nextChirp; }

  maybeChirp(now) {
    if (!this.ctx || this.muted || now < this.nextChirp) return;
    this.nextChirp = now + 9000 + Math.random() * 16000;
    const t = this.ctx.currentTime;
    const base = 1600 + Math.random() * 900;
    for (let i = 0; i < 2; i++) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(base + i * 240, t + i * 0.09);
      o.frequency.exponentialRampToValueAtTime(base + 500 + i * 240, t + i * 0.09 + 0.055);
      g.gain.setValueAtTime(0.0001, t + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.014, t + i * 0.09 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.08);
      o.connect(g).connect(this.master);
      o.start(t + i * 0.09);
      o.stop(t + i * 0.09 + 0.09);
    }
  }

  tone(freq, endFreq, dur, gain = 0.16, type = 'sine', delay = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  burst(dur, freq, gain = 0.16, type = 'bandpass', q = 0.9, delay = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.4, dur + 0.02);
  }

  play(kind, hard = 1) {
    if (!this.ctx || this.muted) return;
    switch (kind) {
      case 'break':
        this.burst(0.13, hard > 1.4 ? 1400 : 700, 0.2, 'lowpass', 0.6);
        this.tone(hard > 1.4 ? 190 : 130, 55, 0.16, 0.18);
        break;
      case 'place':
        this.burst(0.06, 1100, 0.12, 'bandpass', 0.8);
        this.tone(180, 92, 0.09, 0.12);
        break;
      case 'step':
        this.burst(0.055, 900 + Math.random() * 500, 0.07, 'bandpass', 0.5);
        break;
      case 'jump':
        this.tone(320, 440, 0.08, 0.035);
        break;
      case 'splash':
        this.burst(0.4, 1000, 0.16, 'lowpass', 0.5);
        this.burst(0.22, 2400, 0.06, 'bandpass', 0.7, 0.03);
        break;
      case 'hurt':
        this.tone(220, 90, 0.2, 0.16, 'sawtooth');
        break;
      case 'click':
        this.tone(760, 520, 0.04, 0.05, 'square');
        break;
      case 'tick':
        this.tone(420 + Math.random() * 60, 300, 0.035, 0.03, 'square');
        break;
      case 'pickup':
        this.tone(720, 1180, 0.11, 0.07, 'triangle');
        this.tone(1080, 1440, 0.09, 0.045, 'triangle', 0.06);
        break;
      case 'death':
        this.tone(180, 40, 0.9, 0.22, 'sawtooth');
        break;
      default:
        break;
    }
  }
}
