'use strict';

/* ── Constants ─────────────────────────────────────────────── */
const TAU = Math.PI * 2;
const ROUND_TIME = 60;
const FRENZY_AT = 10;
const STUN_TIME = 1.15;
const COMBO_WINDOW = 3.2;
const MAX_MULT = 5;

/* ── DOM ───────────────────────────────────────────────────── */
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const hudEl = document.getElementById('hud');
const chipsEl = document.getElementById('chips');
const timerEl = document.getElementById('timer');
const timerLabelEl = document.getElementById('timerLabel');
const timerWrapEl = document.getElementById('timerWrap');
const muteBtn = document.getElementById('muteBtn');
const pauseBtn = document.getElementById('pauseBtn');
const cdEl = document.getElementById('countdown');
const announceEl = document.getElementById('announce');
const menuEl = document.getElementById('menu');
const resultsEl = document.getElementById('results');
const pauseScreenEl = document.getElementById('pauseScreen');
const startBtn = document.getElementById('startBtn');
const startMeta = document.getElementById('startMeta');
const csNote = document.getElementById('csNote');
const bestLine = document.getElementById('bestLine');
const resTitle = document.getElementById('resTitle');
const resKicker = document.getElementById('resKicker');
const resSub = document.getElementById('resSub');
const scoreRowsEl = document.getElementById('scoreRows');
const resBest = document.getElementById('resBest');
const rematchBtn = document.getElementById('rematchBtn');
const changeBtn = document.getElementById('changeBtn');
const resumeBtn = document.getElementById('resumeBtn');
const quitBtn = document.getElementById('quitBtn');
const pcountBtns = Array.from(document.querySelectorAll('.pcount'));
const ckRows = Array.from(document.querySelectorAll('.ck'));

/* ── Helpers ───────────────────────────────────────────────── */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[(Math.random() * arr.length) | 0];
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

const rgbCache = new Map();
function rgba(hex, a) {
  let c = rgbCache.get(hex);
  if (!c) {
    const h = hex.replace('#', '');
    c = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    rgbCache.set(hex, c);
  }
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}

function loadBest() {
  try {
    const n = parseInt(localStorage.getItem('rush.best.solo') || '0', 10);
    return Number.isFinite(n) ? n : 0;
  } catch { return 0; }
}
function saveBest(n) {
  try { localStorage.setItem('rush.best.solo', String(n)); } catch { /* ignore */ }
}

/* ── Player definitions ────────────────────────────────────── */
const PLAYER_DEFS = [
  { name: 'P1', color: '#3fe8ff', deep: '#0a6f8c', codes: ['KeyW', 'KeyA', 'KeyS', 'KeyD'] },
  { name: 'P2', color: '#ff5fd8', deep: '#8d146d', codes: ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'] },
  { name: 'P3', color: '#b7ff4a', deep: '#4d7a00', codes: ['KeyI', 'KeyJ', 'KeyK', 'KeyL'] },
];

/* ── Global state ──────────────────────────────────────────── */
const state = {
  mode: 'menu',          // menu | countdown | playing | paused | results
  count: 1,
  t: 0,                  // total clock (visuals)
  timeLeft: ROUND_TIME,
  playElapsed: 0,
  top: 84,
  players: [],
  stars: [],
  bombs: [],
  particles: [],
  floats: [],
  hudEls: [],
  starTimer: 0,
  bombTimer: 0,
  shake: 0,
  flash: 0,
  frenzy: false,
  roundId: 0,
  best: loadBest(),
  cd: 0,
  lastCount: 0,
  isTouch: (window.matchMedia && matchMedia('(hover: none)').matches) || navigator.maxTouchPoints > 0,
  reduceMotion: !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches),
};

const keys = new Set();
const sticks = new Map();   // pointerId -> { player, ox, oy, x, y }
let W = 0, H = 0, DPR = 1;

/* ── Audio ─────────────────────────────────────────────────── */
const audio = (() => {
  let ac = null;
  let noiseBuf = null;
  let muted = false;
  try { muted = localStorage.getItem('rush.muted') === '1'; } catch { /* ignore */ }

  function ensure() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { ac = new AC(); } catch { return null; }
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function tone(freq, dur, type = 'sine', vol = 0.1, slide = 0, delay = 0) {
    const a = ensure();
    if (!a || muted) return;
    const t0 = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur * 0.9);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(a.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.04);
  }

  function noise(dur = 0.3, vol = 0.16) {
    const a = ensure();
    if (!a || muted) return;
    const n = Math.floor(a.sampleRate * dur);
    if (!noiseBuf || noiseBuf.length < n) {
      noiseBuf = a.createBuffer(1, Math.max(n, a.sampleRate), a.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = a.createBufferSource();
    src.buffer = noiseBuf;
    const f = a.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 540;
    const g = a.createGain();
    g.gain.setValueAtTime(vol, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    src.connect(f);
    f.connect(g);
    g.connect(a.destination);
    src.start();
    src.stop(a.currentTime + dur + 0.02);
  }

  function syncUi() {
    muteBtn.classList.toggle('muted', muted);
    muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    muteBtn.title = muted ? 'Unmute (M)' : 'Mute (M)';
  }

  return {
    ensure,
    tone,
    get muted() { return muted; },
    toggle() {
      muted = !muted;
      try { localStorage.setItem('rush.muted', muted ? '1' : '0'); } catch { /* ignore */ }
      syncUi();
      if (!muted) tone(660, 0.08, 'sine', 0.06);
    },
    syncUi,
    collect(mult) {
      const f = 520 * Math.pow(1.06, Math.min(mult, MAX_MULT) * 2);
      tone(f, 0.09, 'triangle', 0.09);
      tone(f * 2, 0.06, 'sine', 0.035, 0, 0.02);
    },
    gold() {
      [660, 830, 990, 1320].forEach((f, i) => tone(f, 0.13, 'triangle', 0.075, 0, i * 0.055));
    },
    bomb() {
      tone(120, 0.34, 'sawtooth', 0.14, -70);
      noise(0.3, 0.15);
    },
    tick(n) { tone(300 + n * 90, 0.09, 'square', 0.045); },
    go() {
      tone(880, 0.22, 'square', 0.06);
      tone(1320, 0.34, 'triangle', 0.07, 0, 0.06);
    },
    frenzy() {
      [660, 880, 1100].forEach((f, i) => tone(f, 0.14, 'square', 0.05, 0, i * 0.07));
    },
    end() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.42, 'triangle', 0.075, 0, i * 0.12));
    },
  };
})();

/* ── Layout ────────────────────────────────────────────────── */
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function computeTop() {
  const r = hudEl.getBoundingClientRect();
  state.top = Math.round((r.height > 0 ? r.bottom : 0) + 12);
  state.top = Math.max(state.top, 64);
}

function bounds() {
  const pad = clamp(Math.min(W, H) * 0.035, 16, 42);
  return { l: pad, r: W - pad, t: state.top + 14, b: H - pad - (state.isTouch ? 12 : 0) };
}

function playerRadius() {
  return clamp(Math.min(W, H) * 0.036, 15, 26);
}

function starCap() {
  return W < 600 ? 16 : 22;
}

function playerSpeed() {
  return 430 * clamp(Math.min(W, H) / 760, 0.68, 1.1);
}

function clampPlayer(p) {
  const b = bounds();
  p.x = clamp(p.x, b.l + p.r, b.r - p.r);
  p.y = clamp(p.y, b.t + p.r, b.b - p.r);
}

/* ── Ambient decoration (normalized coords) ────────────────── */
const dust = Array.from({ length: 34 }, () => ({
  x: Math.random(), y: Math.random(),
  vx: rand(-0.004, 0.004), vy: rand(-0.012, -0.004),
  r: rand(0.6, 1.9), phase: rand(0, TAU), hue: pick(['#3fe8ff', '#ff5fd8', '#b7ff4a', '#ffd166']),
}));

const menuStars = Array.from({ length: 9 }, () => ({
  x: Math.random(), y: Math.random(),
  r: rand(4, 8), rot: rand(0, TAU), spin: rand(-0.5, 0.5),
  vy: rand(0.012, 0.03), phase: rand(0, TAU),
}));

/* ── Rendering helpers shared by screens ───────────────────── */
function starPath(x, y, r, rot, inner = 0.46) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
    const px = x + Math.cos(a) * rr;
    const py = y + Math.sin(a) * rr;
    if (i) ctx.lineTo(px, py);
    else ctx.moveTo(px, py);
  }
  ctx.closePath();
}

function glow(x, y, r, color) {
  if (r <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}
