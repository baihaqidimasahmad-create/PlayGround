import { makeIcon } from './textures.js';

const $ = (id) => document.getElementById(id);

// 9x8 pixel-art sprites ------------------------------------------------------
const HEART = [
  '..XX.XX..',
  '.XWXXXXX.',
  'XWXXXXXXX',
  'XXXXXXXXX',
  '.XXXXXXX.',
  '..XXXXX..',
  '...XXX...',
  '....X....',
];
const HUNGER = [
  '....XX...',
  '...XXXX..',
  '..XXXXXX.',
  '.XXXXXXX.',
  '.XXXXXX..',
  '..XXXX...',
  '.WW......',
  'WW.......',
];
const BUBBLE = [
  '..XXXX..',
  '.XXXXXX.',
  'XXWXXXXX',
  'XWXXXXXX',
  'XXXXXXXX',
  'XXXXXXXX',
  '.XXXXXX.',
  '..XXXX..',
];

function paintArt(ctx, rows, palette) {
  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      const color = palette[rows[y][x]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * 2, y * 2 + 1, 2, 2);
    }
  }
}

function drawArt(rows, palette) {
  const c = document.createElement('canvas');
  c.width = 18;
  c.height = 18;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  paintArt(ctx, rows, palette);
  return c.toDataURL();
}

function makeSprites() {
  const heartFull = drawArt(HEART, { X: '#e03b3b', W: '#ff8a8a' });
  const heartEmpty = drawArt(HEART, { X: '#3a3f46', W: '#4e545c' });
  const heartHalf = (() => {
    const c = document.createElement('canvas');
    c.width = 18;
    c.height = 18;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    paintArt(ctx, HEART, { X: '#3a3f46', W: '#4e545c' });
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 9, 18);
    ctx.clip();
    paintArt(ctx, HEART, { X: '#e03b3b', W: '#ff8a8a' });
    ctx.restore();
    return c.toDataURL();
  })();
  const hungerFull = drawArt(HUNGER, { X: '#c9823f', W: '#efe6d5' });
  const hungerEmpty = drawArt(HUNGER, { X: '#3a3f46', W: '#4e545c' });
  const bubbleFull = drawArt(BUBBLE, { X: '#63b6ee', W: '#d8f3ff' });
  const bubbleEmpty = drawArt(BUBBLE, { X: '#2e3945', W: '#3d4a57' });
  return { heartFull, heartEmpty, heartHalf, hungerFull, hungerEmpty, bubbleFull, bubbleEmpty };
}

export class HUD {
  constructor(atlasCanvas, blocks, placeable) {
    this.atlas = atlasCanvas;
    this.blocks = blocks;
    this.placeable = placeable;
    this.iconCache = new Map();
    this.selected = 0;
    this.slots = [1, 2, 3, 4, 8, 6, 9, 10, 22];
    this.onSelect = null;
    this.onPick = null;
    this.onInventoryToggle = null;
    this.sprites = makeSprites();
    this._lastBars = '';
    this._toastTimer = 0;
    this._labelTimer = 0;
    this._hurtTimer = 0;

    this.crosshair = $('crosshair');
    this.hint = $('hint');
    this.toastEl = $('toast');
    this.labelEl = $('blockLabel');
    this.hotbarEl = $('hotbar');
    this.heartsEl = $('hearts');
    this.hungerEl = $('hunger');
    this.airEl = $('air');
    this.statsEl = $('stats');
    this.clockEl = $('clockText');
    this.clockIcon = $('clockIcon');

    this.buildHotbar();
    this.buildInventory();
    this.buildBars();
    this.setSelected(0, false);

    $('invGrid').addEventListener('click', (e) => {
      const item = e.target.closest('.inv-item');
      if (!item) return;
      const id = Number(item.dataset.id);
      if (this.onPick) this.onPick(id);
    });
    for (const btn of document.querySelectorAll('[data-close]')) {
      btn.addEventListener('click', () => this.closeInventory());
    }
    $('inventory').addEventListener('click', (e) => {
      if (e.target.id === 'inventory') this.closeInventory();
    });
  }

  iconURL(id, size = 'slot') {
    const key = `${id}:${size}`;
    if (this.iconCache.has(key)) return this.iconCache.get(key);
    const def = this.blocks[id];
    const canvas = makeIcon(this.atlas, def.faces, def.crop ?? null);
    const url = canvas.toDataURL();
    this.iconCache.set(key, url);
    return url;
  }

  buildHotbar() {
    this.hotbarEl.innerHTML = '';
    this.slotEls = [];
    this.slots.forEach((id, i) => {
      const slot = document.createElement('div');
      slot.className = 'slot';
      slot.dataset.index = String(i);
      slot.title = this.blocks[id]?.name ?? '';
      const img = document.createElement('img');
      img.src = this.iconURL(id);
      img.alt = this.blocks[id]?.name ?? '';
      img.draggable = false;
      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = String(i + 1);
      slot.append(img, num);
      slot.addEventListener('click', () => {
        this.setSelected(i);
        if (this.onSelect) this.onSelect(i, id);
      });
      this.hotbarEl.appendChild(slot);
      this.slotEls.push(slot);
    });
  }

  buildInventory() {
    const grid = $('invGrid');
    grid.innerHTML = '';
    for (const id of this.placeable) {
      const def = this.blocks[id];
      const btn = document.createElement('button');
      btn.className = 'inv-item';
      btn.dataset.id = String(id);
      btn.title = def.name;
      btn.setAttribute('aria-label', def.name);
      const img = document.createElement('img');
      img.src = this.iconURL(id);
      img.alt = '';
      img.draggable = false;
      btn.appendChild(img);
      grid.appendChild(btn);
    }
  }

  buildBars() {
    this.heartsEl.innerHTML = '';
    this.hungerEl.innerHTML = '';
    this.airEl.innerHTML = '';
    this.heartImgs = [];
    this.hungerImgs = [];
    this.airImgs = [];
    for (let i = 0; i < 10; i++) {
      const h = document.createElement('img');
      h.src = this.sprites.heartFull;
      h.alt = '';
      this.heartsEl.appendChild(h);
      this.heartImgs.push(h);
      const f = document.createElement('img');
      f.src = this.sprites.hungerFull;
      f.alt = '';
      this.hungerEl.appendChild(f);
      this.hungerImgs.push(f);
      const b = document.createElement('img');
      b.src = this.sprites.bubbleFull;
      b.alt = '';
      this.airEl.appendChild(b);
      this.airImgs.push(b);
    }
    this.updateBars(20, 20, 20);
  }

  updateBars(health, hunger, air) {
    const hp = Math.max(0, Math.round(health * 2) / 2);
    const hun = Math.max(0, Math.round(hunger * 2) / 2);
    const a = Math.max(0, Math.round(air));
    const key = `${hp}|${hun}|${a}`;
    if (key === this._lastBars) return;
    this._lastBars = key;
    for (let i = 0; i < 10; i++) {
      const v = hp - i * 2;
      this.heartImgs[i].src = v >= 2 ? this.sprites.heartFull : v > 0.5 ? this.sprites.heartHalf : this.sprites.heartEmpty;
      this.hungerImgs[i].src = hun - i * 2 > 0.75 ? this.sprites.hungerFull : this.sprites.hungerEmpty;
      this.airImgs[i].src = a - i * 2 > 0.75 ? this.sprites.bubbleFull : this.sprites.bubbleEmpty;
    }
    this.airEl.classList.toggle('hidden', a >= 19.5);
  }

  updateStats(x, y, z, fps = null) {
    this.statsEl.innerHTML = `XYZ ${Math.floor(x)} ${Math.floor(y)} ${Math.floor(z)}` + (fps === null ? '' : `<br />FPS ${fps}`);
  }

  updateClock(time, day) {
    const total = (time % 1 + 1) % 1;
    const hours = Math.floor(total * 24);
    const minutes = Math.floor((total * 24 % 1) * 60);
    this.clockEl.textContent = `D${day} ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    this.clockIcon.textContent = total > 0.25 && total < 0.76 ? '☀' : '🌙';
  }

  setSelected(i, notify = true) {
    this.selected = (i + this.slots.length) % this.slots.length;
    if (!this.slotEls) return;
    this.slotEls.forEach((el, idx) => el.classList.toggle('sel', idx === this.selected));
    if (notify) this.flashLabel(this.blocks[this.slots[this.selected]]?.name ?? '');
    if (notify && this.onSelect) this.onSelect(this.selected, this.slots[this.selected]);
  }

  setSlot(i, id) {
    this.slots[i] = id;
    const el = this.slotEls[i];
    if (!el) return;
    const img = el.querySelector('img');
    img.src = this.iconURL(id);
    img.alt = this.blocks[id].name;
    el.title = this.blocks[id].name;
    if (i === this.selected) this.flashLabel(this.blocks[id].name);
  }

  get selectedId() {
    return this.slots[this.selected];
  }

  flashLabel(text) {
    this.labelEl.textContent = text;
    this.labelEl.classList.add('show');
    clearTimeout(this._labelTimer);
    this._labelTimer = setTimeout(() => this.labelEl.classList.remove('show'), 1200);
  }

  showToast(text, ms = 1800) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }

  setMining(progress) {
    this.crosshair.classList.toggle('mining', progress > 0);
    this.crosshair.style.setProperty('--p', String(Math.min(1, Math.max(0, progress))));
  }

  setHint(visible) {
    this.hint.classList.toggle('hidden', !visible);
  }

  setUnderwater(on) {
    $('waterTint').style.opacity = on ? '1' : '0';
  }

  hurt() {
    const el = $('hurtFlash');
    el.style.transition = 'none';
    el.style.opacity = '0.9';
    clearTimeout(this._hurtTimer);
    this._hurtTimer = setTimeout(() => {
      el.style.transition = 'opacity 0.45s';
      el.style.opacity = '0';
    }, 60);
  }

  openInventory() {
    $('inventory').classList.remove('hidden');
    if (this.onInventoryToggle) this.onInventoryToggle(true);
  }

  closeInventory() {
    $('inventory').classList.add('hidden');
    if (this.onInventoryToggle) this.onInventoryToggle(false);
  }

  get inventoryOpen() {
    return !$('inventory').classList.contains('hidden');
  }
}
