'use strict';

/* ── Background ────────────────────────────────────────────── */
function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#080d1c');
  g.addColorStop(0.55, '#060a16');
  g.addColorStop(1, '#04060e');
  ctx.fillStyle = g;
  ctx.fillRect(-30, -30, W + 60, H + 60);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  glow(W * 0.12, H * 0.08, Math.max(W, H) * 0.5, 'rgba(63,232,255,.09)');
  glow(W * 0.9, H * 0.9, Math.max(W, H) * 0.55, 'rgba(255,95,216,.075)');
  glow(W * 0.62, H * 0.36, Math.max(W, H) * 0.4, 'rgba(90,120,255,.05)');

  // drifting dust
  for (const d of dust) {
    const x = (((d.x + state.t * d.vx) % 1) + 1) % 1 * W;
    const y = (((d.y + state.t * d.vy) % 1) + 1) % 1 * H;
    const tw = 0.5 + 0.5 * Math.sin(state.t * 1.3 + d.phase);
    ctx.globalAlpha = 0.08 + tw * 0.2;
    ctx.fillStyle = d.hue;
    ctx.beginPath();
    ctx.arc(x, y, d.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // dot grid
  const gap = 48;
  ctx.fillStyle = 'rgba(140,180,255,.085)';
  ctx.beginPath();
  for (let y = gap * 0.6; y < H; y += gap) {
    for (let x = gap * 0.6; x < W; x += gap) {
      ctx.moveTo(x + 1.1, y);
      ctx.arc(x, y, 1.1, 0, TAU);
    }
  }
  ctx.fill();
}

/* ── Menu ambience ─────────────────────────────────────────── */
function drawMenuScene() {
  // drifting stars
  menuStars.forEach((s, i) => {
    const x = s.x * W + Math.sin(state.t * 0.4 + i * 2) * 14;
    const y = ((s.y - state.t * s.vy) % 1 + 1) % 1 * H;
    if (y < -20 || y > H + 20) return;
    drawStar({ x, y, r: s.r, gold: i % 3 === 0, rot: s.rot + state.t * s.spin, phase: s.phase, alpha: 0.5 });
  });

  const spots = W < 640
    ? [[0.08, 0.84], [0.94, 0.14], [0.9, 0.92]]
    : [[0.12, 0.74], [0.9, 0.28], [0.88, 0.82]];
  const r = clamp(Math.min(W, H) * 0.055, 18, 44);
  for (let i = 0; i < state.count; i++) {
    const d = PLAYER_DEFS[i];
    const [fx, fy] = spots[i];
    const x = W * fx + Math.sin(state.t * 0.7 + i * 2.1) * 13;
    const y = H * fy + Math.cos(state.t * 0.9 + i * 1.3) * 11;
    drawOrb(x, y, r, d.color, d.deep, {
      x: Math.sin(state.t * 0.55 + i * 2) * 0.6,
      y: Math.cos(state.t * 0.7 + i * 1.4) * 0.4,
    }, { alpha: 0.92 });
  }
}

/* ── Star pickup ───────────────────────────────────────────── */
function drawStar(s) {
  const gold = !!s.gold;
  const bob = Math.sin(state.t * 2.3 + s.phase) * 2.6;
  const y = s.y + bob;
  const r = gold ? 17 : 11;
  const alpha = s.alpha == null ? 1 : s.alpha;

  ctx.save();
  ctx.globalAlpha = alpha;
  glow(s.x, y, r * 3.6, rgba(gold ? '#ffd166' : '#ffd166', gold ? 0.24 : 0.15));

  ctx.save();
  ctx.translate(s.x, y);
  ctx.rotate(s.rot + state.t * s.spin);
  const g = ctx.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, '#fff9dc');
  g.addColorStop(0.5, gold ? '#ffe08a' : '#ffd166');
  g.addColorStop(1, gold ? '#ff8f4d' : '#ff9a3c');
  starPath(0, 0, r, 0, 0.46);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255,255,255,.55)';
  ctx.stroke();
  ctx.restore();

  if (gold) {
    for (let i = 0; i < 4; i++) {
      const a = state.t * 1.6 + (i * TAU) / 4;
      const px = s.x + Math.cos(a) * r * 1.45;
      const py = y + Math.sin(a) * r * 1.45;
      ctx.fillStyle = 'rgba(255,240,190,.85)';
      ctx.beginPath();
      ctx.arc(px, py, 1.6, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}

/* ── Bomb ──────────────────────────────────────────────────── */
function drawBomb(b) {
  const pulse = 0.5 + 0.5 * Math.sin(state.t * 5 + b.phase);
  const r = b.r;

  ctx.save();
  glow(b.x, b.y, r * 3.5, rgba('#ff5f7a', 0.2 + pulse * 0.2));
  ctx.strokeStyle = `rgba(255,95,122,${0.32 + pulse * 0.3})`;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(b.x, b.y, r * 1.52, 0, TAU);
  ctx.stroke();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.rot + state.t * 0.6);

  // spikes
  ctx.beginPath();
  const spikes = 8;
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i * Math.PI) / spikes;
    const rr = i % 2 === 0 ? r * 1.34 : r * 0.94;
    const px = Math.cos(a) * rr;
    const py = Math.sin(a) * rr;
    if (i) ctx.lineTo(px, py);
    else ctx.moveTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#241b30';
  ctx.fill();
  ctx.strokeStyle = `rgba(255,95,122,${0.42 + pulse * 0.3})`;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.rotate(-state.t * 0.6);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.05);
  g.addColorStop(0, '#625873');
  g.addColorStop(0.55, '#322844');
  g.addColorStop(1, '#150d20');
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255,120,140,.45)';
  ctx.stroke();

  // glowing core
  glow(0, 0, r * 0.9, rgba('#ff5f7a', 0.35 + pulse * 0.3));
  ctx.fillStyle = `rgba(255,110,125,${0.55 + pulse * 0.4})`;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.33, 0, TAU);
  ctx.fill();
  ctx.fillStyle = `rgba(255,224,180,${0.5 + pulse * 0.4})`;
  ctx.beginPath();
  ctx.arc(-r * 0.08, -r * 0.08, r * 0.13, 0, TAU);
  ctx.fill();

  // fuse spark
  const fa = state.t * 2.4 + b.phase;
  const fx = Math.cos(fa) * r * 1.55;
  const fy = Math.sin(fa) * r * 1.55;
  glow(fx, fy, 9, rgba('#ffc45c', 0.5 + pulse * 0.3));
  ctx.fillStyle = `rgba(255,210,120,${0.7 + pulse * 0.3})`;
  ctx.beginPath();
  ctx.arc(fx, fy, 2.8, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* ── Orbs / players ────────────────────────────────────────── */
function drawOrb(x, y, r, color, deep, face, opts = {}) {
  const alpha = opts.alpha == null ? 1 : opts.alpha;
  const stunned = opts.stun || 0;

  ctx.save();
  ctx.globalAlpha = alpha;

  glow(x, y, r * 2.6, rgba(color, stunned > 0 ? 0.08 : 0.2));

  const g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.4, r * 0.1, x, y, r * 1.06);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.26, color);
  g.addColorStop(1, deep);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = g;
  ctx.fill();

  ctx.lineWidth = Math.max(1.5, r * 0.09);
  ctx.strokeStyle = 'rgba(255,255,255,.72)';
  ctx.stroke();

  // gloss
  ctx.globalAlpha = alpha * 0.3;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x - r * 0.3, y - r * 0.42, r * 0.3, r * 0.15, -0.6, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = alpha;

  // eyes
  const lookX = (face.x || 0) * r * 0.1;
  const lookY = (face.y || 0) * r * 0.1;
  for (const sx of [-1, 1]) {
    const ex = x + sx * r * 0.34;
    const ey = y - r * 0.06;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.21, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#06101f';
    ctx.beginPath();
    ctx.arc(ex + lookX, ey + lookY, r * 0.105, 0, TAU);
    ctx.fill();
  }

  // smile
  ctx.strokeStyle = 'rgba(6,16,31,.72)';
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.beginPath();
  ctx.arc(x, y + r * 0.26, r * 0.2, Math.PI * 0.18, Math.PI * 0.82);
  ctx.stroke();

  ctx.restore();
}

function drawPlayer(p) {
  // trail
  for (let i = 0; i < p.trail.length; i++) {
    const q = p.trail[i];
    const k = (i + 1) / p.trail.length;
    ctx.fillStyle = rgba(p.color, 0.055 * k);
    ctx.beginPath();
    ctx.arc(q.x, q.y, p.r * (0.22 + 0.38 * k), 0, TAU);
    ctx.fill();
  }

  drawOrb(p.x, p.y, p.r, p.color, p.deep, p.face, { stun: p.stun });

  // stun halo + stars
  if (p.stun > 0) {
    ctx.save();
    ctx.strokeStyle = rgba('#ff5f7a', 0.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r + 5, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = state.t * 6 + (i * TAU) / 3;
      const sx = p.x + Math.cos(a) * (p.r + 10);
      const sy = p.y - p.r * 0.9 + Math.sin(a) * 4;
      starPath(sx, sy, 5, a, 0.5);
      ctx.fillStyle = '#ffd166';
      ctx.fill();
    }
    ctx.restore();
  }

  // name tag
  ctx.save();
  const fs = Math.max(9, Math.round(p.r * 0.5));
  ctx.font = `800 ${fs}px ui-monospace,"SF Mono",Menlo,monospace`;
  ctx.textAlign = 'center';
  ctx.fillStyle = rgba(p.color, 0.9);
  ctx.shadowColor = 'rgba(0,0,0,.9)';
  ctx.shadowBlur = 6;
  ctx.fillText(p.name, p.x, p.y + p.r + fs + 4);
  ctx.restore();
}

/* ── Touch overlays ────────────────────────────────────────── */
function drawTouchUi() {
  const active = state.mode === 'playing' || state.mode === 'countdown';
  if (!active) return;

  // lane hints fade out
  const hint = state.isTouch ? clamp(1 - state.playElapsed / 7, 0, 1) : 0;
  if (hint > 0.02 && state.count > 1) {
    const b = bounds();
    ctx.save();
    ctx.setLineDash([5, 9]);
    ctx.strokeStyle = `rgba(170,205,255,${0.13 * hint})`;
    ctx.lineWidth = 1;
    for (let i = 1; i < state.count; i++) {
      const x = (W / state.count) * i;
      ctx.beginPath();
      ctx.moveTo(x, b.t);
      ctx.lineTo(x, b.b);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.textAlign = 'center';
    ctx.font = '800 10px ui-monospace,"SF Mono",Menlo,monospace';
    for (let i = 0; i < state.count; i++) {
      const p = state.players[i];
      if (!p) continue;
      const x = (W / state.count) * (i + 0.5);
      ctx.fillStyle = rgba(p.color, 0.6 * hint);
      ctx.fillText(`${p.name} · DRAG`, x, H - 42);
    }
    ctx.restore();
  }

  // active joysticks
  for (const s of sticks.values()) {
    const p = state.players[s.player];
    if (!p) continue;
    let dx = s.x - s.ox;
    let dy = s.y - s.oy;
    const m = Math.hypot(dx, dy);
    const max = 46;
    if (m > max) { dx = (dx / m) * max; dy = (dy / m) * max; }
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = rgba(p.color, 0.8);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(s.ox, s.oy, 30, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = rgba(p.color, 0.18);
    ctx.beginPath();
    ctx.arc(s.ox, s.oy, 30, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = rgba(p.color, 0.9);
    ctx.beginPath();
    ctx.arc(s.ox + dx, s.oy + dy, 13, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.stroke();
    ctx.restore();
  }
}

/* ── Particles & floating score text ───────────────────────── */
function drawParticles() {
  for (const p of state.particles) {
    const k = clamp(p.life / p.max, 0, 1);
    if (p.kind === 'ring') {
      ctx.strokeStyle = rgba(p.color, 0.5 * k);
      ctx.lineWidth = 2.5 * k + 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TAU);
      ctx.stroke();
    } else if (p.kind === 'confetti') {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = k;
      ctx.fillStyle = p.color;
      if (p.shape === 0) {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else if (p.shape === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.5, 0, TAU);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size * 0.15, -p.size, p.size * 0.3, p.size * 2);
      }
      ctx.restore();
    } else {
      ctx.fillStyle = rgba(p.color, k);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * k), 0, TAU);
      ctx.fill();
    }
  }
}

function drawFloats() {
  for (const f of state.floats) {
    const k = clamp(f.life / f.max, 0, 1);
    ctx.save();
    ctx.globalAlpha = Math.min(1, k * 2);
    ctx.font = `900 ${f.size}px ui-monospace,"SF Mono",Menlo,monospace`;
    ctx.textAlign = 'center';
    ctx.lineWidth = Math.max(2, f.size * 0.18);
    ctx.strokeStyle = 'rgba(4,8,18,.75)';
    ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
    ctx.restore();
  }
}

/* ── Game scene ────────────────────────────────────────────── */
function drawArenaFrame() {
  const b = bounds();
  const pad = 10;
  const x = b.l - pad, y = b.t - pad;
  const w = b.r - b.l + pad * 2, h = b.b - b.t + pad * 2;
  const rad = 26;
  ctx.save();
  ctx.strokeStyle = 'rgba(130,175,255,.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawGameScene() {
  drawArenaFrame();
  for (const b of state.bombs) drawBomb(b);
  for (const s of state.stars) drawStar(s);
  for (const p of state.players) drawPlayer(p);
}

/* ── Main render ───────────────────────────────────────────── */
function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);

  ctx.save();
  if (state.shake > 0.1 && !state.reduceMotion) {
    ctx.translate(rand(-state.shake, state.shake), rand(-state.shake, state.shake));
  }

  drawBackground();
  if (state.mode === 'menu') drawMenuScene();
  else drawGameScene();
  drawParticles();
  drawFloats();

  if (state.mode === 'playing' || state.mode === 'countdown') drawTouchUi();
  ctx.restore();

  if (state.flash > 0.01) {
    ctx.fillStyle = `rgba(255,70,90,${Math.min(0.5, state.flash) * 0.3})`;
    ctx.fillRect(0, 0, W, H);
  }

  if (state.frenzy && (state.mode === 'playing' || state.mode === 'countdown')) {
    const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.32, W / 2, H / 2, Math.max(W, H) * 0.78);
    g.addColorStop(0, 'rgba(255,150,60,0)');
    g.addColorStop(1, `rgba(255,150,60,${0.05 + 0.035 * Math.sin(state.t * 6)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
}
