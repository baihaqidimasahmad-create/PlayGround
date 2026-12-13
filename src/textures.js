// Procedurally painted 16x16 pixel-art block textures packed into one atlas.
// Atlas layout: 8 columns x 4 rows of 64px tiles (each tile is 16x16 art pixels scaled 4x).

export const TILE = 64;
export const COLS = 8;
export const ROWS = 4;

export const TILES = {
  grassTop: 0,
  grassSide: 1,
  dirt: 2,
  stone: 3,
  cobble: 4,
  sand: 5,
  logSide: 6,
  logTop: 7,
  planks: 8,
  leaves: 9,
  glass: 10,
  brick: 11,
  bedrock: 12,
  snow: 13,
  coalOre: 14,
  ironOre: 15,
  goldOre: 16,
  water: 17,
  flowerRed: 18,
  flowerYellow: 19,
  tallgrass: 20,
  gravel: 21,
  stoneBricks: 22,
  glowstone: 23,
  obsidian: 24,
  sandstone: 25,
};

function tileCanvas() {
  const c = document.createElement('canvas');
  c.width = TILE;
  c.height = TILE;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

function rngFor(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pixels(ctx, fn) {
  const u = TILE / 16;
  fn((x, y, color, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * u, y * u, w * u, h * u);
  });
}

function baseNoise(p, rand, palette, holes = 0) {
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (holes && rand() < holes) continue;
      p(x, y, palette[(rand() * palette.length) | 0]);
    }
  }
}

const PAINT = {
  0: (p, rand) => {
    baseNoise(p, rand, ['#5f9c46', '#6cae51', '#558c3e', '#78ba5b']);
    for (let i = 0; i < 26; i++) {
      const x = (rand() * 16) | 0, y = (rand() * 16) | 0;
      p(x, y, rand() > 0.5 ? '#4d8037' : '#82c661', 1, rand() > 0.7 ? 2 : 1);
    }
  },
  1: (p, rand) => {
    baseNoise(p, rand, ['#7a5230', '#8b5e3c', '#6b4626', '#946a42']);
    for (let x = 0; x < 16; x++) {
      const h = 3 + ((rand() * 3) | 0);
      for (let y = 0; y < h; y++) {
        p(x, y, ['#5f9c46', '#6cae51', '#558c3e', '#78ba5b'][(rand() * 4) | 0]);
      }
      if (rand() > 0.4) p(x, h, '#4d8037');
      if (rand() > 0.7) p(x, h + 1, '#4a6b31');
    }
    for (let i = 0; i < 20; i++) {
      p((rand() * 16) | 0, 5 + ((rand() * 11) | 0), rand() > 0.5 ? '#5d3c22' : '#a2754c');
    }
  },
  2: (p, rand) => {
    baseNoise(p, rand, ['#7a5230', '#8b5e3c', '#6b4626', '#946a42']);
    for (let i = 0; i < 22; i++) {
      const x = (rand() * 16) | 0, y = (rand() * 16) | 0;
      p(x, y, rand() > 0.5 ? '#5d3c22' : '#a2754c', 1, rand() > 0.6 ? 2 : 1);
    }
  },
  3: (p, rand) => {
    baseNoise(p, rand, ['#7f7f7f', '#8a8a8a', '#757575', '#919191']);
    for (let i = 0; i < 14; i++) {
      let x = (rand() * 16) | 0, y = (rand() * 16) | 0;
      const len = 1 + ((rand() * 3) | 0);
      for (let j = 0; j < len; j++) {
        p(x, y, '#656565');
        x = (x + (rand() > 0.6 ? 1 : 0)) % 16;
        y = (y + 1) % 16;
      }
    }
  },
  4: (p, rand) => {
    baseNoise(p, rand, ['#5e5e5e', '#666666', '#565656']);
    const spots = [];
    for (let i = 0; i < 10; i++) spots.push([2 + ((rand() * 12) | 0), 2 + ((rand() * 12) | 0), rand()]);
    for (const [cx, cy, r] of spots) {
      const size = 1 + ((r * 2) | 0);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const c = ['#8f8f8f', '#a0a0a0', '#7c7c7c'][(rand() * 3) | 0];
          p((cx + x) % 16, (cy + y) % 16, c);
        }
      }
      p((cx + size) % 16, (cy + size) % 16, '#6b6b6b');
      p(cx % 16, cy % 16, '#b0b0b0');
    }
  },
  5: (p, rand) => {
    baseNoise(p, rand, ['#e3d59b', '#dccb8f', '#eddfa6', '#d5c286']);
    for (let i = 0; i < 30; i++) p((rand() * 16) | 0, (rand() * 16) | 0, '#c8b478');
  },
  6: (p, rand) => {
    baseNoise(p, rand, ['#6b4b2c', '#755333', '#5e4126']);
    for (let x = 0; x < 16; x += 2) {
      p(x, 0, '#4a321c', 1, 16);
    }
    for (let i = 0; i < 12; i++) {
      const x = (rand() * 16) | 0, y = (rand() * 16) | 0;
      p(x, y, rand() > 0.5 ? '#8a6339' : '#523821', 1, 1 + ((rand() * 3) | 0));
    }
  },
  7: (p, rand) => {
    baseNoise(p, rand, ['#a87f50', '#9c7447', '#b08757']);
    for (let r = 0; r < 7; r += 2) {
      const inset = r;
      if (inset > 7) break;
      for (let i = inset; i < 16 - inset; i++) {
        p(i, inset, '#7c5a33');
        p(i, 15 - inset, '#7c5a33');
        p(inset, i, '#7c5a33');
        p(15 - inset, i, '#7c5a33');
      }
    }
    p(7, 7, '#5e4326', 2, 2);
    for (let i = 0; i < 14; i++) p((rand() * 16) | 0, (rand() * 16) | 0, '#b88f5e');
  },
  8: (p, rand) => {
    baseNoise(p, rand, ['#b0855a', '#a87c50', '#b98e61']);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (y % 5 === 0) p(x, y, '#7a5530');
      }
    }
    for (let board = 0; board < 4; board++) {
      const y = board * 5 + 2;
      for (let i = 0; i < 2; i++) {
        p(2 + ((rand() * 12) | 0), y, '#8f6a42');
      }
      if (rand() > 0.5) p(4 + ((rand() * 8) | 0), y + 1, '#966f45', 3, 1);
    }
  },
  9: (p, rand) => {
    const palette = ['#3d7029', '#447a2f', '#356224', '#4d8736', '#40732b'];
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        p(x, y, palette[(rand() * palette.length) | 0]);
      }
    }
    for (let i = 0; i < 22; i++) {
      p((rand() * 16) | 0, (rand() * 16) | 0, rand() > 0.5 ? '#2f5f22' : '#63a94a', 1, 1);
    }
  },
  10: (p, rand) => {
    for (let x = 0; x < 16; x++) {
      p(x, 0, '#cfe8ef');
      p(x, 15, '#a9ccd6');
      p(0, x, '#cfe8ef');
      p(15, x, '#a9ccd6');
    }
    for (let i = 1; i < 15; i += 5) {
      p(i, i, 'rgba(255,255,255,0.65)', 1, 1);
      p(i + 1, i + 1, 'rgba(255,255,255,0.4)', 1, 1);
      p(i + 6, 14 - i, 'rgba(255,255,255,0.35)', 1, 1);
    }
    p(4, 2, '#eaf7fb', 2, 1);
  },
  11: (p, rand) => {
    baseNoise(p, rand, ['#c0ab98', '#b8a490']);
    for (let row = 0; row < 4; row++) {
      const y0 = row * 4;
      const offset = row % 2 === 0 ? 0 : 4;
      for (let bx = -8; bx < 16; bx += 8) {
        const x0 = bx + offset;
        for (let y = 1; y < 4; y++) {
          for (let x = 1; x < 8; x++) {
            const px = x0 + x;
            if (px < 0 || px > 15) continue;
            p(px, y0 + y, ['#9c4a3a', '#a85442', '#8f4234', '#b25c48'][(rand() * 4) | 0]);
          }
        }
        if (x0 >= 0 && x0 < 16) p(x0, y0, '#7e382c');
      }
    }
  },
  12: (p, rand) => {
    baseNoise(p, rand, ['#3a3a3a', '#2c2c2c', '#484848', '#222222']);
    for (let i = 0; i < 12; i++) {
      const x = (rand() * 15) | 0, y = (rand() * 15) | 0;
      p(x, y, rand() > 0.5 ? '#141414' : '#5a5a5a', 2, 2);
    }
  },
  13: (p, rand) => {
    baseNoise(p, rand, ['#f4f8ff', '#eaf1fb', '#e2ebf7', '#ffffff']);
    for (let i = 0; i < 18; i++) p((rand() * 16) | 0, (rand() * 16) | 0, '#d6e3f2');
  },
  14: (p, rand) => {
    PAINT[3](p, rand);
    for (let i = 0; i < 7; i++) {
      const x = 2 + ((rand() * 11) | 0), y = 2 + ((rand() * 11) | 0);
      p(x, y, '#242424', 1 + ((rand() * 2) | 0), 1 + ((rand() * 2) | 0));
      if (rand() > 0.5) p(x, y, '#3c3c3c');
    }
  },
  15: (p, rand) => {
    PAINT[3](p, rand);
    for (let i = 0; i < 7; i++) {
      const x = 2 + ((rand() * 11) | 0), y = 2 + ((rand() * 11) | 0);
      p(x, y, '#cf9f6e', 1 + ((rand() * 2) | 0), 1 + ((rand() * 2) | 0));
      if (rand() > 0.5) p(x, y, '#e5bd8f');
    }
  },
  16: (p, rand) => {
    PAINT[3](p, rand);
    for (let i = 0; i < 7; i++) {
      const x = 2 + ((rand() * 11) | 0), y = 2 + ((rand() * 11) | 0);
      p(x, y, '#e8b93e', 1 + ((rand() * 2) | 0), 1 + ((rand() * 2) | 0));
      if (rand() > 0.5) p(x, y, '#ffe27a');
    }
  },
  17: (p, rand) => {
    baseNoise(p, rand, ['#3f76e4', '#457de9', '#386dda', '#4a80e0']);
    for (let i = 0; i < 5; i++) {
      const y = (rand() * 15) | 0;
      p((rand() * 10) | 0, y, '#6b9bf5', 3 + ((rand() * 3) | 0), 1);
      p(4 + ((rand() * 10) | 0), (y + 8) % 16, '#2f5fc4', 2 + ((rand() * 3) | 0), 1);
    }
  },
  18: (p, rand) => {
    for (let y = 9; y < 16; y++) p(7, y, '#3f7a2a');
    p(6, 11, '#4f9238', 2, 1);
    p(10, 10, '#4f9238', 2, 1);
    p(4, 5, '#d23c3c', 3, 2);
    p(9, 5, '#d23c3c', 3, 2);
    p(6, 3, '#e05252', 4, 2);
    p(7, 2, '#ef6a6a', 2, 1);
    p(6, 7, '#b02e2e', 4, 1);
    p(7, 7, '#f2d24b');
  },
  19: (p, rand) => {
    for (let y = 9; y < 16; y++) p(7, y, '#3f7a2a');
    p(6, 11, '#4f9238', 2, 1);
    p(10, 10, '#4f9238', 2, 1);
    p(4, 5, '#e8c33a', 3, 2);
    p(9, 5, '#e8c33a', 3, 2);
    p(6, 3, '#f4d84f', 4, 2);
    p(7, 2, '#fbeb8a', 2, 1);
    p(6, 7, '#c9a22c', 4, 1);
    p(7, 7, '#8a6a1d');
  },
  20: (p, rand) => {
    for (let i = 0; i < 10; i++) {
      const x = 1 + ((rand() * 14) | 0);
      const h = 5 + ((rand() * 9) | 0);
      const c = ['#5da143', '#6fb84f', '#4c8a34', '#7cc95a'][(rand() * 4) | 0];
      for (let y = 16 - h; y < 16; y++) {
        if (rand() > 0.14) p(x + (y > 12 ? (rand() > 0.72 ? 1 : 0) : 0), y, c);
      }
    }
    for (let x = 0; x < 16; x++) p(x, 15, '#3c7829');
  },
  21: (p, rand) => {
    baseNoise(p, rand, ['#8a8078', '#797066', '#968b80', '#6e655d']);
    for (let i = 0; i < 22; i++) {
      const x = (rand() * 15) | 0, y = (rand() * 15) | 0;
      p(x, y, ['#a89c90', '#5f574f', '#b3a89c', '#6e655d'][(rand() * 4) | 0], 2, 2);
    }
  },
  22: (p, rand) => {
    baseNoise(p, rand, ['#767676', '#7f7f7f', '#6e6e6e']);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (y % 4 === 0 || x % 8 === 0) p(x, y, '#5b5b5b');
        else if (y % 4 === 1 && x % 8 === 1) p(x, y, '#969696');
      }
    }
  },
  23: (p, rand) => {
    baseNoise(p, rand, ['#b8812d', '#c98d34', '#a87225']);
    for (let i = 0; i < 20; i++) {
      const x = (rand() * 15) | 0, y = (rand() * 15) | 0;
      p(x, y, rand() > 0.5 ? '#ffd76a' : '#f0b547', 1 + ((rand() * 2) | 0), 1 + ((rand() * 2) | 0));
      if (rand() > 0.6) p(x, y, '#ffe9a8');
    }
  },
  24: (p, rand) => {
    baseNoise(p, rand, ['#1d1626', '#251c33', '#17101e']);
    for (let i = 0; i < 16; i++) {
      p((rand() * 16) | 0, (rand() * 16) | 0, rand() > 0.5 ? '#3a2a55' : '#4a3570', 1, 1 + ((rand() * 2) | 0));
    }
  },
  25: (p, rand) => {
    baseNoise(p, rand, ['#dccb92', '#d5c181', '#e5d6a2']);
    for (let y = 2; y < 16; y += 5) {
      for (let x = 0; x < 16; x++) p(x, y, '#c6b273');
    }
    for (let i = 0; i < 20; i++) p((rand() * 16) | 0, (rand() * 16) | 0, '#c0ab6e');
  },
};

function paintTile(ctx, index) {
  const { c, ctx: tctx } = tileCanvas();
  const fn = PAINT[index];
  if (fn) {
    pixels(tctx, (p) => fn(p, rngFor(0x9e3779b9 ^ (index * 7919))));
  }
  const tx = (index % COLS) * TILE;
  const ty = Math.floor(index / COLS) * TILE;
  ctx.drawImage(c, tx, ty);
}

export function createAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = COLS * TILE;
  canvas.height = ROWS * TILE;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  for (const index of Object.values(TILES)) paintTile(ctx, index);
  return canvas;
}

// Renders a little isometric cube icon from the atlas, Minecraft-inventory style.
export function makeIcon(atlas, faces, cropTile = null) {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (cropTile !== null) {
    const sx = (cropTile % COLS) * TILE;
    const sy = Math.floor(cropTile / COLS) * TILE;
    ctx.drawImage(atlas, sx, sy, TILE, TILE, 8, 8, 48, 48);
    return c;
  }

  const top = faces.top ?? faces.side;
  const side = faces.side ?? faces.top;
  const src = (tile) => [(tile % COLS) * TILE, Math.floor(tile / COLS) * TILE];

  // top
  ctx.save();
  ctx.setTransform(28 / TILE, -14 / TILE, 28 / TILE, 14 / TILE, 4, 16);
  const [tsx, tsy] = src(top);
  ctx.drawImage(atlas, tsx, tsy, TILE, TILE, 0, 0, TILE, TILE);
  ctx.restore();

  // left
  ctx.save();
  ctx.setTransform(28 / TILE, 14 / TILE, 0, 22 / TILE, 4, 16);
  const [lsx, lsy] = src(side);
  ctx.drawImage(atlas, lsx, lsy, TILE, TILE, 0, 0, TILE, TILE);
  ctx.restore();

  // right
  ctx.save();
  ctx.setTransform(28 / TILE, -14 / TILE, 0, 22 / TILE, 32, 30);
  const [rsx, rsy] = src(side);
  ctx.drawImage(atlas, rsx, rsy, TILE, TILE, 0, 0, TILE, TILE);
  ctx.restore();

  // shading
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.beginPath();
  ctx.moveTo(4, 16); ctx.lineTo(32, 30); ctx.lineTo(32, 52); ctx.lineTo(4, 38); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.moveTo(32, 30); ctx.lineTo(60, 16); ctx.lineTo(60, 38); ctx.lineTo(32, 52); ctx.closePath(); ctx.fill();
  return c;
}
