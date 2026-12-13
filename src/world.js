import { fbm2, fbm3, ridged2, hash2, hash3, mulberry32 } from './noise.js';
import { TILES, COLS, ROWS, TILE } from './textures.js';

export const WX = 128;
export const WY = 64;
export const WZ = 128;
export const CHUNK = 32;
export const CX = WX / CHUNK;
export const CZ = WZ / CHUNK;
export const SEA = 27;

// Block ids -----------------------------------------------------------------
export const AIR = 0;
export const GRASS = 1;
export const DIRT = 2;
export const STONE = 3;
export const COBBLE = 4;
export const SAND = 5;
export const LOG = 6;
export const LEAVES = 7;
export const PLANKS = 8;
export const GLASS = 9;
export const BRICK = 10;
export const BEDROCK = 11;
export const SNOW = 12;
export const COAL = 13;
export const IRON = 14;
export const GOLD = 15;
export const WATER = 16;
export const FLOWER_RED = 17;
export const FLOWER_YELLOW = 18;
export const TALLGRASS = 19;
export const GRAVEL = 20;
export const STONE_BRICKS = 21;
export const GLOWSTONE = 22;
export const OBSIDIAN = 23;
export const SANDSTONE = 24;

const T = TILES;

export const BLOCKS = {
  [GRASS]: { name: 'Grass Block', faces: { top: T.grassTop, side: T.grassSide, bottom: T.dirt }, solid: true, hard: 0.65, color: '#6cae51' },
  [DIRT]: { name: 'Dirt', faces: { top: T.dirt, side: T.dirt, bottom: T.dirt }, solid: true, hard: 0.5, color: '#8b5e3c' },
  [STONE]: { name: 'Stone', faces: { top: T.stone, side: T.stone, bottom: T.stone }, solid: true, hard: 1.2, color: '#8a8a8a' },
  [COBBLE]: { name: 'Cobblestone', faces: { top: T.cobble, side: T.cobble, bottom: T.cobble }, solid: true, hard: 1.3, color: '#8f8f8f' },
  [SAND]: { name: 'Sand', faces: { top: T.sand, side: T.sand, bottom: T.sand }, solid: true, hard: 0.4, color: '#e3d59b' },
  [LOG]: { name: 'Oak Log', faces: { top: T.logTop, side: T.logSide, bottom: T.logTop }, solid: true, hard: 1.0, color: '#8a6339' },
  [LEAVES]: { name: 'Leaves', faces: { top: T.leaves, side: T.leaves, bottom: T.leaves }, solid: true, hard: 0.25, color: '#4f9238' },
  [PLANKS]: { name: 'Oak Planks', faces: { top: T.planks, side: T.planks, bottom: T.planks }, solid: true, hard: 0.9, color: '#b0855a' },
  [GLASS]: { name: 'Glass', faces: { top: T.glass, side: T.glass, bottom: T.glass }, solid: true, hard: 0.35, color: '#cfe8ef', clear: true },
  [BRICK]: { name: 'Bricks', faces: { top: T.brick, side: T.brick, bottom: T.brick }, solid: true, hard: 1.2, color: '#a85442' },
  [BEDROCK]: { name: 'Bedrock', faces: { top: T.bedrock, side: T.bedrock, bottom: T.bedrock }, solid: true, hard: Infinity, color: '#3a3a3a' },
  [SNOW]: { name: 'Snow Block', faces: { top: T.snow, side: T.snow, bottom: T.snow }, solid: true, hard: 0.5, color: '#f4f8ff' },
  [COAL]: { name: 'Coal Ore', faces: { top: T.coalOre, side: T.coalOre, bottom: T.coalOre }, solid: true, hard: 1.6, color: '#3c3c3c' },
  [IRON]: { name: 'Iron Ore', faces: { top: T.ironOre, side: T.ironOre, bottom: T.ironOre }, solid: true, hard: 1.8, color: '#cf9f6e' },
  [GOLD]: { name: 'Gold Ore', faces: { top: T.goldOre, side: T.goldOre, bottom: T.goldOre }, solid: true, hard: 1.9, color: '#e8b93e' },
  [WATER]: { name: 'Water', faces: { top: T.water, side: T.water, bottom: T.water }, solid: false, liquid: true, hard: Infinity, color: '#3f76e4' },
  [FLOWER_RED]: { name: 'Poppy', faces: { top: T.flowerRed, side: T.flowerRed, bottom: T.flowerRed }, solid: false, plant: true, hard: 0.05, color: '#d23c3c', crop: T.flowerRed },
  [FLOWER_YELLOW]: { name: 'Dandelion', faces: { top: T.flowerYellow, side: T.flowerYellow, bottom: T.flowerYellow }, solid: false, plant: true, hard: 0.05, color: '#e8c33a', crop: T.flowerYellow },
  [TALLGRASS]: { name: 'Tall Grass', faces: { top: T.tallgrass, side: T.tallgrass, bottom: T.tallgrass }, solid: false, plant: true, hard: 0.05, color: '#5fa845', crop: T.tallgrass },
  [GRAVEL]: { name: 'Gravel', faces: { top: T.gravel, side: T.gravel, bottom: T.gravel }, solid: true, hard: 0.6, color: '#8a8078' },
  [STONE_BRICKS]: { name: 'Stone Bricks', faces: { top: T.stoneBricks, side: T.stoneBricks, bottom: T.stoneBricks }, solid: true, hard: 1.4, color: '#8f8f8f' },
  [GLOWSTONE]: { name: 'Glowstone', faces: { top: T.glowstone, side: T.glowstone, bottom: T.glowstone }, solid: true, hard: 0.6, color: '#ffd76a', glow: true },
  [OBSIDIAN]: { name: 'Obsidian', faces: { top: T.obsidian, side: T.obsidian, bottom: T.obsidian }, solid: true, hard: 2.6, color: '#2a1f3a' },
  [SANDSTONE]: { name: 'Sandstone', faces: { top: T.sandstone, side: T.sandstone, bottom: T.sandstone }, solid: true, hard: 0.9, color: '#d5c181' },
};

export const PLACEABLE = Object.keys(BLOCKS).map(Number).filter((id) => id !== WATER && id !== BEDROCK);

export function isSolid(id) {
  return id !== AIR && !!BLOCKS[id]?.solid;
}
export function isOpaque(id) {
  const b = BLOCKS[id];
  return !!b && b.solid && !b.clear;
}
export function isPlant(id) {
  return !!BLOCKS[id]?.plant;
}

// World ---------------------------------------------------------------------
export class World {
  constructor(seed) {
    this.seed = seed | 0;
    this.blocks = new Uint8Array(WX * WY * WZ);
    this.edits = new Map();
    this.noCaves = false;
    this.height = new Uint8Array(WX * WZ);
    this.spawn = { x: WX / 2, y: 40, z: WZ / 2 };
  }

  idx(x, y, z) {
    return (y * WZ + z) * WX + x;
  }

  get(x, y, z) {
    if (y < 0) return BEDROCK;
    if (y >= WY || x < 0 || z < 0 || x >= WX || z >= WZ) return AIR;
    return this.blocks[(y * WZ + z) * WX + x];
  }

  rawGet(x, y, z) {
    if (x < 0 || z < 0 || x >= WX || z >= WZ || y < 0 || y >= WY) return AIR;
    return this.blocks[(y * WZ + z) * WX + x];
  }

  set(x, y, z, id, record = true) {
    if (x < 0 || z < 0 || x >= WX || z >= WZ || y < 0 || y >= WY) return false;
    const i = (y * WZ + z) * WX + x;
    if (this.blocks[i] === id) return false;
    this.blocks[i] = id;
    if (record) this.edits.set(`${x},${y},${z}`, id);
    return true;
  }

  surfaceY(x, z) {
    for (let y = WY - 1; y > 0; y--) {
      const b = this.get(x, y, z);
      if (b !== AIR && b !== WATER && !isPlant(b)) return y;
    }
    return 0;
  }

  generate() {
    const seed = this.seed;
    const blocks = this.blocks;
    const heights = new Int16Array(WX * WZ);
    const sea = SEA;

    // Pass 1: heightmap + biome-ish surface material
    for (let z = 0; z < WZ; z++) {
      for (let x = 0; x < WX; x++) {
        const continent = fbm2(x * 0.009, z * 0.009, seed + 11, 4);
        const detail = fbm2(x * 0.045, z * 0.045, seed + 22, 3);
        const ridge = ridged2(x * 0.016, z * 0.016, seed + 33, 4);
        const mountainBand = Math.max(0, Math.min(1, (fbm2(x * 0.005, z * 0.005, seed + 44, 2) - 0.46) * 3.2));
        const mountain = Math.pow(ridge, 2.2) * mountainBand * 26;
        const hills = (fbm2(x * 0.021, z * 0.021, seed + 66, 3) - 0.5) * 9;
        let h = Math.floor(sea - 5 + continent * 15 + detail * 4.5 + hills + mountain);
        if (h < 4) h = 4;
        if (h > WY - 12) h = WY - 12;
        // drop the rim of the map below sea level so the surrounding ocean reads as endless
        const edge = Math.min(x, z, WX - 1 - x, WZ - 1 - z);
        if (edge < 24) {
          const t = edge / 24;
          const f = t * t * (3 - 2 * t);
          h = Math.round(sea - 8 + (h - (sea - 8)) * f);
        }
        heights[z * WX + x] = h;
        this.height[z * WX + x] = h;
      }
    }

    // Pass 2: columns
    for (let z = 0; z < WZ; z++) {
      for (let x = 0; x < WX; x++) {
        const h = heights[z * WX + x];
        const slope = Math.abs(heights[z * WX + Math.min(WX - 1, x + 1)] - h) + Math.abs(heights[Math.min(WZ - 1, z + 1) * WX + x] - h);
        const snowy = h > 43 + hash2(x >> 4, z >> 4, seed + 9) * 3;
        const desert = !snowy && h < 38 && fbm2(x * 0.011, z * 0.011, seed + 55, 2) > 0.62;
        const beach = h <= sea + 2 && h >= sea - 2;

        for (let y = 0; y <= h; y++) {
          let id = STONE;
          if (y <= 1 || (y <= 2 && hash3(x, y, z, seed) < 0.5)) id = BEDROCK;
          else if (y === h) {
            if (snowy) id = SNOW;
            else if (desert || beach) id = SAND;
            else if (slope >= 4 && h > sea + 6) id = STONE;
            else id = GRASS;
          } else if (y >= h - 3) {
            id = snowy ? STONE : desert ? SANDSTONE : beach ? SAND : DIRT;
            if (snowy && y === h - 1) id = STONE;
          } else {
            id = STONE;
            const oreNoise = hash3(x >> 1, y >> 1, z >> 1, seed + 77);
            if (oreNoise < 0.012) id = COAL;
            else if (y < 30 && oreNoise < 0.024) id = IRON;
            else if (y < 18 && oreNoise < 0.030) id = GOLD;
            else if (oreNoise > 0.995) id = GRAVEL;
          }

          if (y > 2 && y < h - 2) {
            const cave = fbm3(x * 0.052, y * 0.075, z * 0.052, seed + 88, 3);
            const cave2 = fbm3(x * 0.09, y * 0.11, z * 0.09, seed + 99, 2);
            if (!this.noCaves && cave > 0.63 && cave2 > 0.45) id = AIR;
          }
          blocks[this.idx(x, y, z)] = id;
        }

        // water
        for (let y = h + 1; y <= sea; y++) blocks[this.idx(x, y, z)] = WATER;
      }
    }

    // Pass 3: trees (forest patches via low-frequency noise)
    const forest = (x, z) => fbm2(x * 0.028, z * 0.028, seed + 123, 2);
    for (let gz = 3; gz < WZ - 3; gz += 6) {
      for (let gx = 3; gx < WX - 3; gx += 6) {
        if (hash2(gx, gz, seed + 321) > 0.5) continue;
        const x = gx + ((hash2(gx, gz, seed + 456) * 4) | 0);
        const z = gz + ((hash2(gz, gx, seed + 654) * 4) | 0);
        if (forest(x, z) < 0.52) continue;
        if (x < 4 || z < 4 || x >= WX - 4 || z >= WZ - 4) continue;
        const top = this.surfaceY(x, z);
        if (this.get(x, top, z) !== GRASS || top < SEA + 1 || top > 48) continue;
        this.plantTree(x, top + 1, z, hash2(x, z, seed + 888));
      }
    }

    // Pass 4: flowers + grass tufts
    for (let z = 1; z < WZ - 1; z++) {
      for (let x = 1; x < WX - 1; x++) {
        const h = heights[z * WX + x];
        if (h + 1 >= WY) continue;
        if (this.get(x, h, z) !== GRASS || this.get(x, h + 1, z) !== AIR) continue;
        const r = hash2(x, z, seed + 2468);
        if (r < 0.026) this.set(x, h + 1, z, TALLGRASS, false);
        else if (r < 0.036) this.set(x, h + 1, z, FLOWER_RED, false);
        else if (r < 0.045) this.set(x, h + 1, z, FLOWER_YELLOW, false);
      }
    }

    // Spawn point: nearest comfortable dry grass from center
    this.spawn = this.findSpawn();

    // Re-apply saved edits
    for (const [key, id] of this.edits) {
      const [x, y, z] = key.split(',').map(Number);
      if (x >= 0 && z >= 0 && x < WX && z < WZ && y >= 0 && y < WY) {
        blocks[this.idx(x, y, z)] = id;
      }
    }
  }

  plantTree(x, y, z, r) {
    const h = 4 + ((r * 3) | 0);
    for (let i = 0; i < h; i++) {
      if (y + i < WY) this.set(x, y + i, z, LOG, false);
    }
    const top = y + h;
    for (let dy = -2; dy <= 1; dy++) {
      const radius = dy >= 0 ? 1 : 2;
      for (let dx = -radius; dx <= radius; dx++) {
        for (let dz = -radius; dz <= radius; dz++) {
          if (dx === 0 && dz === 0 && dy < 1) continue;
          if (Math.abs(dx) === radius && Math.abs(dz) === radius && (dy > 0 || r < 0.5)) continue;
          const bx = x + dx, bz = z + dz, by = top + dy;
          if (bx < 0 || bz < 0 || bx >= WX || bz >= WZ || by >= WY) continue;
          if (this.get(bx, by, bz) === AIR) this.set(bx, by, bz, LEAVES, false);
        }
      }
    }
  }

  findSpawn() {
    let best = null;
    for (let radius = 0; radius < 44 && !best; radius += 2) {
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        const x = Math.round(WX / 2 + Math.cos(ang) * radius);
        const z = Math.round(WZ / 2 + Math.sin(ang) * radius);
        if (x < 6 || z < 6 || x >= WX - 6 || z >= WZ - 6) continue;
        const h = this.surfaceY(x, z);
        const ground = this.get(x, h, z);
        if ((ground === GRASS || ground === SAND || ground === SNOW) && h >= SEA + 1 && h <= 52) {
          let clear = true;
          for (let y = h + 1; y <= h + 3; y++) if (this.get(x, y, z) !== AIR) clear = false;
          if (clear) { best = { x: x + 0.5, y: h + 1.05, z: z + 0.5 }; break; }
        }
      }
    }
    if (!best) {
      const h = this.surfaceY(WX / 2, WZ / 2);
      best = { x: WX / 2 + 0.5, y: h + 1.05, z: WZ / 2 + 0.5 };
    }
    return best;
  }

  // Mesh a 16x16 column chunk. Returns plain geometry data.
  buildChunk(cx, cz) {
    const solid = { pos: [], nrm: [], uv: [], col: [], idx: [] };
    const water = { pos: [], nrm: [], uv: [], col: [], idx: [] };
    const plant = { pos: [], nrm: [], uv: [], col: [], idx: [] };
    const x0 = cx * CHUNK, z0 = cz * CHUNK;
    const invW = 1 / (COLS * TILE), invH = 1 / (ROWS * TILE);
    const epsU = 0.4 / (COLS * TILE), epsV = 0.4 / (ROWS * TILE);
    const aoLevels = [0.42, 0.62, 0.8, 1.0];
    const shades = [0.8, 0.8, 1.0, 0.5, 0.9, 0.9]; // +x,-x,+y,-y,+z,-z

    const tileUV = (tile) => {
      const tx = tile % COLS, ty = Math.floor(tile / COLS);
      return [tx / COLS + epsU, 1 - (ty + 1) / ROWS + epsV, (tx + 1) / COLS - epsU, 1 - ty / ROWS - epsV];
    };

    const addQuad = (buf, verts, n, tile, colors, shade, doubleSided = false) => {
      const start = buf.pos.length / 3;
      const [u0, v0, u1, v1] = tileUV(tile);
      for (let i = 0; i < 4; i++) {
        const [px, py, pz] = verts[i];
        buf.pos.push(px, py, pz);
        buf.nrm.push(n[0], n[1], n[2]);
        const u = i === 0 || i === 3 ? u0 : u1;
        const v = i === 0 || i === 1 ? v0 : v1;
        buf.uv.push(u, v);
        const c = shade * (colors ? colors[i] : 1);
        buf.col.push(c, c, c);
      }
      buf.idx.push(start, start + 1, start + 2, start, start + 2, start + 3);
      if (doubleSided) buf.idx.push(start, start + 2, start + 1, start, start + 3, start + 2);
    };

    const faceDefs = [
      { n: [1, 0, 0], verts: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
      { n: [-1, 0, 0], verts: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] },
      { n: [0, 1, 0], verts: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]] },
      { n: [0, -1, 0], verts: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
      { n: [0, 0, 1], verts: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
      { n: [0, 0, -1], verts: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] },
    ];

    const aoFor = (wx, wy, wz, face, vi) => {
      const [nx, ny, nz] = face.n;
      const p = face.verts[vi];
      const base = [wx + nx, wy + ny, wz + nz];
      const axes = [];
      if (nx === 0) axes.push(0);
      if (ny === 0) axes.push(1);
      if (nz === 0) axes.push(2);
      const s1 = p[axes[0]] === 1 ? 1 : -1;
      const s2 = p[axes[1]] === 1 ? 1 : -1;
      const off1 = [0, 0, 0]; off1[axes[0]] = s1;
      const off2 = [0, 0, 0]; off2[axes[1]] = s2;
      const a = isOpaque(this.get(base[0] + off1[0], base[1] + off1[1], base[2] + off1[2]));
      const b = isOpaque(this.get(base[0] + off2[0], base[1] + off2[1], base[2] + off2[2]));
      const c = isOpaque(this.get(base[0] + off1[0] + off2[0], base[1] + off1[1] + off2[1], base[2] + off1[2] + off2[2]));
      if (a && b) return 0;
      return 3 - (a + b + c);
    };

    for (let z = z0; z < z0 + CHUNK; z++) {
      for (let x = x0; x < x0 + CHUNK; x++) {
        for (let y = 0; y < WY; y++) {
          const id = this.get(x, y, z);
          if (id === AIR) continue;
          const def = BLOCKS[id];
          if (!def) continue;

          if (def.plant) {
            // two crossed quads
            const ox = (hash3(x, y, z, this.seed + 5) - 0.5) * 0.2;
            const oz = (hash3(z, y, x, this.seed + 6) - 0.5) * 0.2;
            const a = 0.24, b = 0.76;
            const ph = id === TALLGRASS ? 0.72 : 0.84;
            const quads = [
              [[x + a + ox, y, z + a + oz], [x + b + ox, y, z + b + oz], [x + b + ox, y + ph, z + b + oz], [x + a + ox, y + ph, z + a + oz]],
              [[x + b + ox, y, z + a + oz], [x + a + ox, y, z + b + oz], [x + a + ox, y + ph, z + b + oz], [x + b + ox, y + ph, z + a + oz]],
            ];
            for (const verts of quads) addQuad(solid, verts, [0, 1, 0], def.crop, null, 0.92, true);
            continue;
          }

          if (def.liquid) {
            const above = this.get(x, y + 1, z);
            const topY = above === WATER ? 1 : 0.88;
            for (let fi = 0; fi < 6; fi++) {
              const face = faceDefs[fi];
              const [nx, ny, nz] = face.n;
              const nb = this.get(x + nx, y + ny, z + nz);
              if (nb === WATER || isOpaque(nb)) continue;
              if (fi === 3) continue; // no bottom faces for water
              const verts = face.verts.map((v) => [x + v[0], y + (v[1] === 1 ? topY : 0), z + v[2]]);
              addQuad(water, verts, face.n, T.water, null, ny === 1 ? 1.0 : 0.82);
            }
            continue;
          }

          for (let fi = 0; fi < 6; fi++) {
            const face = faceDefs[fi];
            const [nx, ny, nz] = face.n;
            const nb = this.get(x + nx, y + ny, z + nz);
            if (isOpaque(nb)) continue;
            if (nb === WATER && fi === 3) continue;
            const tile = ny === 1 ? def.faces.top : ny === -1 ? def.faces.bottom : def.faces.side;
            const cols = [];
            const tint = id === LEAVES ? 0.88 + hash3(x, y, z, this.seed + 31) * 0.2 : 1;
            for (let vi = 0; vi < 4; vi++) cols.push(aoLevels[aoFor(x, y, z, face, vi)] * tint);
            const verts = face.verts.map((v) => [x + v[0], y + v[1], z + v[2]]);
            addQuad(solid, verts, face.n, tile, cols, shades[fi]);
          }
        }
      }
    }

    const pack = (o) => ({
      position: new Float32Array(o.pos),
      normal: new Float32Array(o.nrm),
      uv: new Float32Array(o.uv),
      color: new Float32Array(o.col),
      index: o.pos.length ? new Uint32Array(o.idx) : null,
    });
    return { solid: pack(solid), water: pack(water), plant: pack(plant) };
  }
}

export function serializeEdits(edits) {
  return Array.from(edits.entries());
}
