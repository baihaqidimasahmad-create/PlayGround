export class GameAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambient = null;
    this.enabled = true;
    this.stepFlip = false;
    this.lastHeart = 0;
    this.lastCreak = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? .72 : 0;
    this.master.connect(this.ctx.destination);
    this.startAmbient();
  }

  setMuted(muted) {
    this.enabled = !muted;
    if (this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(muted ? 0 : .72, this.ctx.currentTime + .15);
    }
  }

  startAmbient() {
    if (!this.ctx || this.ambient) return;
    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = .16;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 170;
    filter.Q.value = 1.4;

    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth'; o1.frequency.value = 41;
    const o2 = ctx.createOscillator();
    o2.type = 'sine'; o2.frequency.value = 55.4;
    const o3 = ctx.createOscillator();
    o3.type = 'sine'; o3.frequency.value = 82.7;
    const g2 = ctx.createGain(); g2.gain.value = .36;
    const g3 = ctx.createGain(); g3.gain.value = .16;

    // slow breathing LFO
    const lfo = ctx.createOscillator();
    lfo.type = 'sine'; lfo.frequency.value = .11;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = .055;
    lfo.connect(lfoGain).connect(bus.gain);

    o1.connect(filter); o2.connect(g2).connect(filter); o3.connect(g3).connect(filter);
    filter.connect(bus).connect(this.master);
    o1.start(); o2.start(); o3.start(); lfo.start();

    // airy noise bed
    const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * .08;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf; noise.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 420; nf.Q.value = .5;
    const ng = ctx.createGain(); ng.gain.value = .055;
    noise.connect(nf).connect(ng).connect(this.master);
    noise.start();

    this.ambient = { bus, o1, o2, o3, lfo, noise };
  }

  stopAmbient() {
    if (!this.ambient) return;
    try {
      this.ambient.o1.stop(); this.ambient.o2.stop(); this.ambient.o3.stop();
      this.ambient.lfo.stop(); this.ambient.noise.stop();
    } catch {}
    this.ambient = null;
  }

  noiseBurst(duration = .12, gain = .14, freq = 900, q = 1, type = 'lowpass') {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(f).connect(g).connect(this.master);
    src.start();
  }

  tone(freq, duration, type = 'sine', gain = .1, slide = 0, delay = 0) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + duration);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + duration + .02);
  }

  footstep(sprint = false, onWood = false) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    this.stepFlip = !this.stepFlip;
    const gain = sprint ? .15 : .075;
    const len = Math.floor(ctx.sampleRate * .075);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = onWood ? 420 : 320;
    const g = ctx.createGain(); g.gain.value = gain;
    const p = ctx.createStereoPanner(); p.pan.value = this.stepFlip ? -.14 : .14;
    src.connect(f).connect(g).connect(p).connect(this.master);
    src.start();
    const thump = ctx.createOscillator(); thump.type = 'sine';
    thump.frequency.setValueAtTime(onWood ? 115 : 78, ctx.currentTime);
    thump.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + .06);
    const tg = ctx.createGain(); tg.gain.setValueAtTime(gain * .9, ctx.currentTime);
    tg.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .08);
    thump.connect(tg).connect(p);
    thump.start(); thump.stop(ctx.currentTime + .09);
  }

  pickup() {
    const notes = [659.25, 987.77, 1318.5];
    notes.forEach((n, i) => this.tone(n, 1.7, 'sine', .075, 0, i * .07));
    this.tone(329.63, 2.2, 'triangle', .05, 0, .05);
    this.noiseBurst(.18, .03, 3200, 2, 'highpass');
  }

  alert() {
    this.tone(118, .7, 'sawtooth', .075, -40);
    this.tone(156, .8, 'triangle', .06, 15);
    this.noiseBurst(.35, .04, 1200, .7);
  }

  suspicious() {
    this.tone(392, .45, 'triangle', .035, -30);
  }

  teacherFootstep(distance, pan = 0) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const volume = Math.max(0, .11 * Math.pow(1 - Math.min(1, distance / 15), 2));
    if (volume < .002) return;
    const len = Math.floor(ctx.sampleRate * .09);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 310;
    const g = ctx.createGain(); g.gain.value = volume;
    const p = ctx.createStereoPanner(); p.pan.value = Math.max(-.8, Math.min(.8, pan));
    src.connect(f).connect(g).connect(p).connect(this.master);
    src.start();
    const thump = ctx.createOscillator(); thump.type = 'sine';
    thump.frequency.setValueAtTime(58, ctx.currentTime);
    thump.frequency.exponentialRampToValueAtTime(38, ctx.currentTime + .11);
    const tg = ctx.createGain(); tg.gain.setValueAtTime(volume * 1.2, ctx.currentTime);
    tg.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .13);
    thump.connect(tg).connect(p);
    thump.start(); thump.stop(ctx.currentTime + .14);
  }

  heartbeat(intensity = 1, time = 0) {
    if (!this.ctx || !this.enabled) return;
    if (time - this.lastHeart < .55 - intensity * .25) return;
    this.lastHeart = time;
    const ctx = this.ctx;
    for (let i = 0; i < 2; i++) {
      const t = ctx.currentTime + i * .13;
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(62 - i * 5, t);
      o.frequency.exponentialRampToValueAtTime(35, t + .16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(.08 * intensity, t + .014);
      g.gain.exponentialRampToValueAtTime(.0001, t + .21);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + .23);
    }
  }

  hideBreath() {
    this.noiseBurst(.55, .022, 800, .6, 'bandpass');
    this.tone(180, .5, 'sine', .015, 20);
  }

  creak() {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(120 + Math.random() * 100, ctx.currentTime);
    o.frequency.linearRampToValueAtTime(55 + Math.random() * 40, ctx.currentTime + .7);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = 8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(.022, ctx.currentTime + .08);
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .75);
    o.connect(f).connect(g).connect(this.master);
    o.start(); o.stop(ctx.currentTime + .8);
  }

  scream() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // dissonant shriek
    for (const [freq, type, gain] of [[880, 'sawtooth', .12], [1120, 'square', .055], [443, 'sawtooth', .09]]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * .34, t + .48);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + .035);
      g.gain.exponentialRampToValueAtTime(.0001, t + .95);
      const p = ctx.createStereoPanner(); p.pan.value = (Math.random() - .5) * .6;
      o.connect(g).connect(p).connect(this.master);
      o.start(t); o.stop(t + 1);
    }
    this.noiseBurst(.7, .2, 1900, .7, 'bandpass');
    this.tone(49, 1.5, 'sine', .13, -10);
  }

  caughtDistant() {
    this.scream();
  }

  locked() {
    this.tone(1320, .07, 'square', .03);
    this.tone(880, .1, 'square', .025, 0, .08);
    this.noiseBurst(.08, .05, 2200, 3, 'highpass');
  }

  unlock() {
    this.tone(520, .3, 'triangle', .055);
    this.tone(780, .5, 'sine', .055, 0, .11);
    this.tone(1040, .8, 'sine', .04, 0, .24);
    this.noiseBurst(.15, .03, 1600, 2);
  }

  win() {
    const notes = [261.63, 329.63, 392, 523.25, 659.25];
    notes.forEach((n, i) => this.tone(n, 2.2, 'triangle', .05, 0, i * .22));
    this.tone(130.81, 3.5, 'sine', .055);
  }

  lose() {
    this.tone(130.81, 3.2, 'sawtooth', .06, -70);
    this.tone(98, 3.8, 'sine', .08, -30);
    this.noiseBurst(1.4, .035, 480, .5);
  }

  ui() {
    this.tone(720, .06, 'sine', .03);
  }
}
