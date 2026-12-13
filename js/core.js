'use strict';

/* ── Menu / selection ──────────────────────────────────────── */
function selectCount(n) {
  state.count = n;
  pcountBtns.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.count) === n)));
  startMeta.textContent = `${n} PLAYER${n > 1 ? 'S' : ''} · 60S`;
  ckRows.forEach(r => { r.style.display = Number(r.dataset.p) <= n ? '' : 'none'; });
  csNote.textContent = n === 1 ? 'P1 can also use arrows' : 'Shared keyboard';
}

function updateBestLine() {
  if (state.best > 0) bestLine.innerHTML = `SOLO BEST · <b>${state.best}</b>`;
  else bestLine.textContent = '60-second rounds · highest score wins';
}

/* ── HUD ───────────────────────────────────────────────────── */
function buildHud() {
  chipsEl.innerHTML = '';
  state.hudEls = state.players.map(p => {
    const el = document.createElement('div');
    el.className = 'chip';
    el.style.setProperty('--c', p.color);
    el.innerHTML = `<div class="chip-top"><span class="chip-dot"></span><span>${p.name}</span><span class="chip-combo"></span></div><div class="chip-score">0</div>`;
    chipsEl.appendChild(el);
    return {
      el,
      score: el.querySelector('.chip-score'),
      combo: el.querySelector('.chip-combo'),
      lastScore: -1,
      lastCombo: -1,
    };
  });
}

function updateHud(force) {
  state.players.forEach((p, i) => {
    const h = state.hudEls[i];
    if (!h) return;
    if (p.score !== h.lastScore) {
      h.lastScore = p.score;
      h.score.textContent = String(p.score);
      if (!force && !state.reduceMotion && h.score.animate) {
        h.score.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.16)' }, { transform: 'scale(1)' }],
          { duration: 220, easing: 'ease-out' }
        );
      }
    }
    const mult = p.combo > 1 ? Math.min(p.combo, MAX_MULT) : 0;
    if (mult !== h.lastCombo) {
      h.lastCombo = mult;
      h.combo.textContent = mult ? '×' + mult : '';
      h.combo.classList.toggle('on', mult > 0);
    }
  });

  const secs = String(Math.max(0, Math.ceil(state.timeLeft)));
  if (timerEl.textContent !== secs) timerEl.textContent = secs;
  timerWrapEl.classList.toggle('warn', state.frenzy || state.timeLeft <= 15);
  timerWrapEl.classList.toggle('danger', state.timeLeft <= 5);
  timerWrapEl.classList.toggle('frenzy', state.frenzy);
  const lbl = state.frenzy ? 'DOUBLE POINTS' : 'SECONDS';
  if (timerLabelEl.textContent !== lbl) timerLabelEl.textContent = lbl;
}

/* ── Announcements ─────────────────────────────────────────── */
let announceTimer = 0;

function showCountdown(text, go) {
  cdEl.classList.remove('hidden');
  cdEl.classList.toggle('go', !!go);
  cdEl.textContent = text;
  cdEl.classList.remove('pop');
  void cdEl.offsetWidth;
  cdEl.classList.add('pop');
}

function announce(text) {
  clearTimeout(announceTimer);
  announceEl.textContent = text;
  announceEl.classList.remove('hidden', 'show');
  void announceEl.offsetWidth;
  announceEl.classList.add('show');
  announceTimer = setTimeout(() => announceEl.classList.add('hidden'), 1900);
}

/* ── Round lifecycle ───────────────────────────────────────── */
function startGame(n) {
  audio.ensure();
  state.roundId++;
  state.count = n;
  state.mode = 'countdown';
  state.timeLeft = ROUND_TIME;
  state.playElapsed = 0;
  state.frenzy = false;
  state.stars = [];
  state.bombs = [];
  state.particles = [];
  state.floats = [];
  state.shake = 0;
  state.flash = 0;
  state.cd = 3;
  state.lastCount = 3;
  keys.clear();
  sticks.clear();

  menuEl.classList.add('hidden');
  resultsEl.classList.add('hidden');
  pauseScreenEl.classList.add('hidden');
  announceEl.classList.add('hidden');
  cdEl.classList.remove('hidden', 'go');
  hudEl.classList.remove('hidden');
  hudEl.removeAttribute('aria-hidden');

  computeTop();
  const b = bounds();
  const r = playerRadius();
  const speed = playerSpeed();
  const cy = (b.t + b.b) / 2;
  const xs = n === 1 ? [0.5] : n === 2 ? [0.28, 0.72] : [0.2, 0.5, 0.8];
  const ys = n === 3 ? [cy + 32, cy - 38, cy + 32] : [cy, cy, cy];

  state.players = PLAYER_DEFS.slice(0, n).map((d, i) => {
    const x = clamp(W * xs[i], b.l + r, b.r - r);
    const y = clamp(ys[i], b.t + r, b.b - r);
    return {
      id: i,
      name: d.name,
      color: d.color,
      deep: d.deep,
      x, y,
      vx: 0, vy: 0,
      r, speed,
      score: 0,
      stars: 0,
      hits: 0,
      combo: 0,
      comboTimer: 0,
      bestCombo: 0,
      stun: 0,
      face: { x: 0, y: -1 },
      trail: [],
      codes: d.codes,
    };
  });

  buildHud();

  // Re-measure now that the HUD chips exist, then place everyone inside the arena.
  computeTop();
  const fb = bounds();
  const fcy = (fb.t + fb.b) / 2;
  const fys = n === 3 ? [fcy + 32, fcy - 38, fcy + 32] : [fcy, fcy, fcy];
  state.players.forEach((p, i) => {
    p.x = clamp(W * xs[i], fb.l + r, fb.r - r);
    p.y = clamp(fys[i], fb.t + r, fb.b - r);
  });

  for (let i = 0; i < 8; i++) spawnStar(true);
  state.starTimer = 0.35;
  state.bombTimer = 2.6;

  updateHud(true);
  showCountdown('3');
  audio.tick(1);
  updateBestLine();
}

function updateCountdown(dt) {
  state.cd -= dt;
  if (state.cd > 0) {
    const n = Math.ceil(state.cd);
    if (n !== state.lastCount) {
      state.lastCount = n;
      showCountdown(String(n));
      audio.tick(4 - n);
    }
  } else {
    state.mode = 'playing';
    state.playElapsed = 0;
    showCountdown('GO!', true);
    audio.go();
    const rid = state.roundId;
    setTimeout(() => {
      if (rid === state.roundId && state.mode !== 'countdown') cdEl.classList.add('hidden');
    }, 850);
    updateHud(true);
  }
}

function endGame() {
  if (state.mode !== 'playing') return;
  state.mode = 'results';
  state.timeLeft = 0;
  updateHud(true);
  hudEl.classList.add('hidden');
  cdEl.classList.add('hidden');
  announceEl.classList.add('hidden');
  audio.end();
  spawnConfetti();
  renderResults();
  resultsEl.classList.remove('hidden');
}

function setPaused(v) {
  if (v) {
    if (state.mode !== 'playing') return;
    state.mode = 'paused';
    pauseScreenEl.classList.remove('hidden');
    keys.clear();
  } else {
    if (state.mode !== 'paused') return;
    state.mode = 'playing';
    pauseScreenEl.classList.add('hidden');
    audio.ensure();
  }
}

function backToMenu() {
  state.roundId++;
  state.mode = 'menu';
  state.players = [];
  state.stars = [];
  state.bombs = [];
  state.particles = [];
  state.floats = [];
  state.shake = 0;
  state.flash = 0;
  state.frenzy = false;
  state.hudEls = [];
  sticks.clear();
  keys.clear();
  hudEl.classList.add('hidden');
  resultsEl.classList.add('hidden');
  pauseScreenEl.classList.add('hidden');
  cdEl.classList.add('hidden');
  announceEl.classList.add('hidden');
  menuEl.classList.remove('hidden');
  selectCount(state.count);
  updateBestLine();
  computeTop();
}

/* ── Entities ──────────────────────────────────────────────── */
function randomPoint(minPlayerDist, avoidBombs) {
  const b = bounds();
  const pad = 22;
  const x0 = b.l + pad, x1 = Math.max(b.l + pad, b.r - pad);
  const y0 = b.t + pad, y1 = Math.max(b.t + pad, b.b - pad);
  let best = { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  for (let attempt = 0; attempt < 24; attempt++) {
    const x = rand(x0, x1);
    const y = rand(y0, y1);
    let ok = true;
    for (const p of state.players) {
      if (dist(x, y, p.x, p.y) < minPlayerDist) { ok = false; break; }
    }
    if (ok && avoidBombs) {
      for (const bm of state.bombs) {
        if (dist(x, y, bm.x, bm.y) < 34) { ok = false; break; }
      }
    }
    if (ok) return { x, y };
    best = { x, y };
  }
  return best;
}

function spawnStar(initial) {
  const pos = randomPoint(initial ? 110 : 70, false);
  const gold = Math.random() < (initial ? 0.14 : 0.08);
  state.stars.push({
    x: pos.x,
    y: pos.y,
    gold,
    rot: rand(0, TAU),
    spin: rand(-1.6, 1.6),
    phase: rand(0, TAU),
  });
}

function spawnBomb() {
  const pos = randomPoint(170, true);
  const r = clamp(Math.min(W, H) * 0.019, 11, 15);
  state.bombs.push({
    x: pos.x,
    y: pos.y,
    r,
    vx: rand(-58, 58),
    vy: rand(-58, 58),
    phase: rand(0, TAU),
    rot: rand(0, TAU),
  });
}

/* ── Feedback ──────────────────────────────────────────────── */
function addFloat(x, y, text, color, size) {
  state.floats.push({ x, y, text, color, size: size || 17, life: 1, max: 1 });
}

function spawnBurst(x, y, color, count, power, size) {
  for (let i = 0; i < count; i++) {
    const a = rand(0, TAU);
    const sp = rand(0.25, 1) * power;
    const life = rand(0.3, 0.85);
    state.particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      g: 60,
      r: rand(1.4, size),
      color,
      life,
      max: life,
    });
  }
}

function spawnConfetti() {
  const colors = PLAYER_DEFS.map(d => d.color).concat(['#ffd166', '#ffffff']);
  const n = state.reduceMotion ? 40 : 150;
  for (let i = 0; i < n; i++) {
    const life = rand(2.6, 4.4);
    state.particles.push({
      kind: 'confetti',
      x: rand(0, W),
      y: rand(-H * 0.5, 0),
      vx: rand(-70, 70),
      vy: rand(80, 280),
      g: 240,
      rot: rand(0, TAU),
      vr: rand(-7, 7),
      size: rand(3, 7),
      color: colors[i % colors.length],
      life,
      max: life,
      shape: i % 3,
    });
  }
}

/* ── Simulation ────────────────────────────────────────────── */
function keyboardDir(p) {
  const c = p.codes;
  const solo = state.count === 1;
  let x = 0, y = 0;
  if (keys.has(c[1]) || (solo && keys.has('ArrowLeft'))) x -= 1;
  if (keys.has(c[3]) || (solo && keys.has('ArrowRight'))) x += 1;
  if (keys.has(c[0]) || (solo && keys.has('ArrowUp'))) y -= 1;
  if (keys.has(c[2]) || (solo && keys.has('ArrowDown'))) y += 1;
  return { x, y };
}

function findStick(playerId) {
  for (const s of sticks.values()) if (s.player === playerId) return s;
  return null;
}

function updatePlayer(p, dt) {
  if (p.stun > 0) p.stun = Math.max(0, p.stun - dt);
  if (p.comboTimer > 0) {
    p.comboTimer -= dt;
    if (p.comboTimer <= 0) {
      p.comboTimer = 0;
      p.combo = 0;
    }
  }

  let ix = 0, iy = 0;
  if (p.stun <= 0) {
    const kd = keyboardDir(p);
    ix += kd.x;
    iy += kd.y;
    const stick = findStick(p.id);
    if (stick) {
      let dx = stick.x - stick.ox;
      let dy = stick.y - stick.oy;
      const m = Math.hypot(dx, dy);
      if (m > 5) {
        const t = Math.min(1, (m - 5) / 42);
        ix += (dx / m) * t;
        iy += (dy / m) * t;
      }
    }
    const mag = Math.hypot(ix, iy);
    if (mag > 1) { ix /= mag; iy /= mag; }
  }

  const moving = p.stun <= 0 && Math.hypot(ix, iy) > 0.02;
  if (moving) {
    const acc = p.speed * 9;
    p.vx += ix * acc * dt;
    p.vy += iy * acc * dt;
  }
  const drag = Math.exp(-(moving ? 5.5 : 9) * dt);
  p.vx *= drag;
  p.vy *= drag;
  const v = Math.hypot(p.vx, p.vy);
  if (v > p.speed) {
    p.vx = (p.vx / v) * p.speed;
    p.vy = (p.vy / v) * p.speed;
  }

  p.x += p.vx * dt;
  p.y += p.vy * dt;

  if (v > 20) {
    const tx = p.vx / v, ty = p.vy / v;
    p.face.x += (tx - p.face.x) * Math.min(1, dt * 10);
    p.face.y += (ty - p.face.y) * Math.min(1, dt * 10);
  }

  const b = bounds();
  const r = p.r;
  if (p.x < b.l + r) { p.x = b.l + r; p.vx = Math.max(0, p.vx); }
  if (p.x > b.r - r) { p.x = b.r - r; p.vx = Math.min(0, p.vx); }
  if (p.y < b.t + r) { p.y = b.t + r; p.vy = Math.max(0, p.vy); }
  if (p.y > b.b - r) { p.y = b.b - r; p.vy = Math.min(0, p.vy); }

  const last = p.trail[p.trail.length - 1];
  if (!last || dist(last.x, last.y, p.x, p.y) > 4) {
    p.trail.push({ x: p.x, y: p.y });
    if (p.trail.length > 12) p.trail.shift();
  }
}

function separatePlayers() {
  const ps = state.players;
  for (let i = 0; i < ps.length; i++) {
    for (let j = i + 1; j < ps.length; j++) {
      const a = ps[i], b = ps[j];
      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let d = Math.hypot(dx, dy);
      const min = a.r + b.r + 1;
      if (d < min) {
        if (d < 0.001) { dx = 1; dy = 0; d = 1; }
        const push = (min - d) / 2;
        a.x -= (dx / d) * push;
        a.y -= (dy / d) * push;
        b.x += (dx / d) * push;
        b.y += (dy / d) * push;
        clampPlayer(a);
        clampPlayer(b);
      }
    }
  }
}

function updateBombs(dt) {
  const b = bounds();
  for (const bm of state.bombs) {
    bm.x += bm.vx * dt;
    bm.y += bm.vy * dt;
    const r = bm.r * 1.35;
    if (bm.x < b.l + r) { bm.x = b.l + r; bm.vx = Math.abs(bm.vx); }
    if (bm.x > b.r - r) { bm.x = b.r - r; bm.vx = -Math.abs(bm.vx); }
    if (bm.y < b.t + r) { bm.y = b.t + r; bm.vy = Math.abs(bm.vy); }
    if (bm.y > b.b - r) { bm.y = b.b - r; bm.vy = -Math.abs(bm.vy); }
    bm.rot += dt * 0.5;
  }
}

function collectStar(p, s, index) {
  state.stars.splice(index, 1);
  p.combo += 1;
  p.comboTimer = COMBO_WINDOW;
  p.bestCombo = Math.max(p.bestCombo, p.combo);
  p.stars += 1;
  const mult = Math.min(p.combo, MAX_MULT);
  const base = s.gold ? 50 : 10;
  const gain = Math.round(base * mult * (state.frenzy ? 2 : 1));
  p.score += gain;
  addFloat(s.x, s.y - 8, '+' + gain, s.gold ? '#ffe9a8' : '#ffd166', s.gold ? 22 : 17);
  spawnBurst(s.x, s.y, '#ffd166', s.gold ? 22 : 9, s.gold ? 280 : 170, s.gold ? 3.4 : 2.4);
  state.particles.push({
    kind: 'ring', x: s.x, y: s.y, r: s.gold ? 16 : 8,
    vr: s.gold ? 250 : 150, life: 0.4, max: 0.4, color: '#ffd166',
  });
  if (s.gold) audio.gold();
  else audio.collect(mult);
  state.shake = Math.max(state.shake, s.gold ? 5 : 1.5);
}

function hitBomb(p, bm, index) {
  state.bombs.splice(index, 1);
  p.stun = STUN_TIME;
  p.combo = 0;
  p.comboTimer = 0;
  p.hits += 1;
  const before = p.score;
  p.score = Math.max(0, p.score - 10);
  addFloat(p.x, p.y - p.r - 10, before === p.score ? 'STUNNED' : '-10', '#ff9aa8', 16);
  spawnBurst(bm.x, bm.y, '#ff5f7a', 26, 320, 3.4);
  state.particles.push({
    kind: 'ring', x: bm.x, y: bm.y, r: 12,
    vr: 300, life: 0.45, max: 0.45, color: '#ff5f7a',
  });
  state.shake = state.reduceMotion ? 4 : 16;
  state.flash = 1;
  audio.bomb();
}

function triggerFrenzy() {
  state.frenzy = true;
  announce('FRENZY — DOUBLE POINTS!');
  audio.frenzy();
  outer:
  for (let i = 0; i < 6; i++) {
    if (state.stars.length >= starCap() + 2) break outer;
    spawnStar();
  }
  state.starTimer = 0;
}

function updateParticles(dt) {
  state.shake = Math.max(0, state.shake - dt * 42);
  state.flash = Math.max(0, state.flash - dt * 3.2);

  for (const p of state.particles) {
    p.life -= dt;
    if (p.kind === 'ring') {
      p.r += p.vr * dt;
    } else {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.g) p.vy += p.g * dt;
      if (p.kind === 'confetti') p.rot += p.vr * dt;
    }
  }
  if (state.particles.length) state.particles = state.particles.filter(p => p.life > 0);

  for (const f of state.floats) {
    f.life -= dt;
    f.y -= dt * 38;
  }
  if (state.floats.length) state.floats = state.floats.filter(f => f.life > 0);
}

function updatePlaying(dt) {
  state.playElapsed += dt;
  state.timeLeft -= dt;

  if (!state.frenzy && state.timeLeft <= FRENZY_AT) triggerFrenzy();
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    updateHud();
    endGame();
    return;
  }

  for (const p of state.players) updatePlayer(p, dt);
  separatePlayers();
  updateBombs(dt);

  for (let i = state.stars.length - 1; i >= 0; i--) {
    const s = state.stars[i];
    const reach = s.gold ? 17 : 11;
    for (const p of state.players) {
      if (dist(p.x, p.y, s.x, s.y) < p.r + reach + 4) {
        collectStar(p, s, i);
        break;
      }
    }
  }

  for (let i = state.bombs.length - 1; i >= 0; i--) {
    const bm = state.bombs[i];
    for (const p of state.players) {
      if (p.stun > 0) continue;
      if (dist(p.x, p.y, bm.x, bm.y) < p.r + bm.r) {
        hitBomb(p, bm, i);
        break;
      }
    }
  }

  state.starTimer -= dt;
  if (state.starTimer <= 0 && state.stars.length < starCap()) {
    spawnStar();
    state.starTimer = state.frenzy ? rand(0.22, 0.34) : rand(0.4, 0.62);
  }
  state.bombTimer -= dt;
  if (state.bombTimer <= 0 && state.bombs.length < 6) {
    spawnBomb();
    state.bombTimer = state.frenzy ? rand(1.4, 2.2) : rand(2.2, 3.4);
  }

  updateParticles(dt);
  updateHud();
}

function update(dt) {
  if (state.mode === 'countdown') {
    updateCountdown(dt);
    updateParticles(dt);
  } else if (state.mode === 'playing') {
    updatePlaying(dt);
  } else if (state.mode === 'results' || state.mode === 'menu') {
    updateParticles(dt);
  }
}

/* ── Results ───────────────────────────────────────────────── */
function soloRank(score) {
  if (score >= 2200) return ['SUPERNOVA', '#b7ff4a'];
  if (score >= 1300) return ['STAR CHASER', '#3fe8ff'];
  if (score >= 600) return ['STARGAZER', '#ff5fd8'];
  return ['ROOKIE', '#ffd166'];
}

function renderResults() {
  const ranked = [...state.players].sort((a, b) => b.score - a.score || a.id - b.id);
  const top = ranked.length ? ranked[0].score : 0;
  const tie = ranked.length > 1 && top > 0 && ranked.filter(p => p.score === top).length > 1;
  const panel = resultsEl.querySelector('.results-panel');

  let color = '#ffffff';
  if (state.count === 1) {
    const [label, col] = soloRank(top);
    color = col;
    resKicker.textContent = 'SOLO RUN COMPLETE';
    resTitle.textContent = label;
    resSub.textContent = `${top} points in 60 seconds`;
  } else {
    color = tie ? '#ffd166' : ranked[0].color;
    resKicker.textContent = 'FINAL SCORE';
    if (top === 0) {
      color = '#ffd166';
      resTitle.textContent = 'NO POINTS!';
      resSub.textContent = `${state.count} players · nobody scored — rematch?`;
    } else {
      resTitle.textContent = tie ? 'DEAD HEAT!' : `${ranked[0].name} WINS!`;
      resSub.textContent = `${state.count} players · 60-second star rush`;
    }
  }
  panel.style.setProperty('--wc', color);

  scoreRowsEl.innerHTML = ranked.map((p, i) => {
    const win = state.count > 1 && top > 0 && p.score === top;
    return `<div class="score-row${win ? ' win' : ''}" style="--c:${p.color}">
      <span class="rank">${i + 1}</span>
      <span class="sr-name"><span class="sr-dot"></span>${p.name}${win ? '<em>WINNER</em>' : ''}</span>
      <span class="sr-stats">${p.stars} ★ · best ×${p.bestCombo} · ${p.hits} hit${p.hits === 1 ? '' : 's'}</span>
      <span class="sr-score" data-score="${p.score}">0</span>
    </div>`;
  }).join('');

  scoreRowsEl.querySelectorAll('.sr-score').forEach(el => {
    const target = Number(el.dataset.score) || 0;
    if (state.reduceMotion) { el.textContent = String(target); return; }
    const t0 = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / 650);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    step();
  });

  if (state.count === 1) {
    const isNew = top > state.best;
    if (isNew) {
      state.best = top;
      saveBest(top);
    }
    resBest.classList.toggle('hidden', !isNew);
    resBest.textContent = isNew ? '★ NEW PERSONAL BEST ★' : '';
  } else {
    resBest.classList.add('hidden');
  }
}
