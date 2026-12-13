'use strict';

/* ── Keyboard ──────────────────────────────────────────────── */
const HANDLED = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyI', 'KeyJ', 'KeyK', 'KeyL',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
  'Space', 'Enter', 'Escape', 'KeyP', 'KeyM',
  'Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3',
]);

window.addEventListener('keydown', e => {
  if (HANDLED.has(e.code)) e.preventDefault();
  audio.ensure();

  if (e.code === 'KeyM' && !e.repeat) audio.toggle();
  if (e.repeat) return;

  if (state.mode === 'menu') {
    if (document.activeElement && document.activeElement.classList.contains('pcount') &&
        (e.code === 'Enter' || e.code === 'Space')) return;
    if (e.code === 'Digit1' || e.code === 'Numpad1') selectCount(1);
    else if (e.code === 'Digit2' || e.code === 'Numpad2') selectCount(2);
    else if (e.code === 'Digit3' || e.code === 'Numpad3') selectCount(3);
    else if (e.code === 'Enter' || e.code === 'Space') startGame(state.count);
    return;
  }

  if (state.mode === 'results') {
    if (e.code === 'Enter' || e.code === 'Space') startGame(state.count);
    else if (e.code === 'Escape') backToMenu();
    return;
  }

  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (state.mode === 'playing') setPaused(true);
    else if (state.mode === 'paused') setPaused(false);
    return;
  }

  keys.add(e.code);
});

window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => {
  keys.clear();
  sticks.clear();
});

/* ── Touch / pointer steering ──────────────────────────────── */
function laneForPointer(clientX) {
  if (state.count <= 1) return 0;
  return clamp(Math.floor((clientX / W) * state.count), 0, state.count - 1);
}

canvas.addEventListener('pointerdown', e => {
  audio.ensure();
  if (e.target !== canvas) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (state.mode !== 'playing' && state.mode !== 'countdown') return;
  if (!state.players.length) return;

  const player = e.pointerType === 'mouse' ? 0 : laneForPointer(e.clientX);
  for (const s of sticks.values()) if (s.player === player) return;

  sticks.set(e.pointerId, {
    player,
    ox: e.clientX,
    oy: e.clientY,
    x: e.clientX,
    y: e.clientY,
  });
  e.preventDefault();
});

window.addEventListener('pointermove', e => {
  const s = sticks.get(e.pointerId);
  if (!s) return;
  s.x = e.clientX;
  s.y = e.clientY;
  if (e.cancelable) e.preventDefault();
}, { passive: false });

function releasePointer(e) {
  sticks.delete(e.pointerId);
}
window.addEventListener('pointerup', releasePointer);
window.addEventListener('pointercancel', releasePointer);
canvas.addEventListener('contextmenu', e => e.preventDefault());

/* ── Buttons ───────────────────────────────────────────────── */
pcountBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.mode !== 'menu') return;
    audio.ensure();
    selectCount(Number(btn.dataset.count));
    btn.blur();
  });
});

startBtn.addEventListener('click', () => {
  if (state.mode !== 'menu') return;
  startGame(state.count);
});

rematchBtn.addEventListener('click', () => {
  if (state.mode === 'results') startGame(state.count);
});

changeBtn.addEventListener('click', () => backToMenu());
muteBtn.addEventListener('click', () => audio.toggle());
pauseBtn.addEventListener('click', () => setPaused(true));
resumeBtn.addEventListener('click', () => setPaused(false));
quitBtn.addEventListener('click', () => backToMenu());

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.mode === 'playing') setPaused(true);
});

window.addEventListener('resize', () => {
  resize();
  computeTop();
  for (const p of state.players) {
    p.r = playerRadius();
    p.speed = playerSpeed();
    clampPlayer(p);
  }
  sticks.clear();
});

/* ── Loop ──────────────────────────────────────────────────── */
let lastTime = performance.now();

function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
  lastTime = now;
  state.t += dt;

  if (state.mode !== 'paused') update(dt);
  render();
}

/* ── Boot ──────────────────────────────────────────────────── */
audio.syncUi();
selectCount(1);
updateBestLine();
resize();
computeTop();
requestAnimationFrame(loop);
