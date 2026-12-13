import * as THREE from 'three';
import { createAtlas } from './textures.js';
import {
  World, BLOCKS, PLACEABLE, WX, WY, WZ, CHUNK, CX, CZ, SEA, AIR, WATER,
  GRASS, DIRT, STONE, COBBLE, SAND, SNOW, PLANKS, LOG, GLASS, BRICK, GLOWSTONE,
  LEAVES, isSolid, isPlant,
} from './world.js';
import { SoundEngine } from './audio.js';
import { SkySystem } from './sky.js';
import { HUD } from './hud.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const raf = () => new Promise((r) => requestAnimationFrame(r));

const isTouch = matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch', isTouch);
const STORAGE_KEY = 'miniclone.world.v1';
const EYE = 1.62, HALF = 0.3, BODY = 1.8, REACH = 6, EPS = 0.001;
const DAY_LENGTH = 600; // seconds for one full day

// ------------------------------------------------------------------ renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
$('game').appendChild(renderer.domElement);
renderer.domElement.tabIndex = 0;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbcd9ee, 46, 128);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.08, 900);
camera.rotation.order = 'YXZ';
scene.add(camera);
let baseFov = 72;

const skySystem = new SkySystem(scene, renderer);

// ----------------------------------------------------------------- materials
const atlasCanvas = createAtlas();
const atlasTex = new THREE.CanvasTexture(atlasCanvas);
atlasTex.magFilter = THREE.NearestFilter;
atlasTex.minFilter = THREE.NearestFilter;
atlasTex.generateMipmaps = false;
atlasTex.colorSpace = THREE.SRGBColorSpace;

const solidMat = new THREE.MeshBasicMaterial({ map: atlasTex, vertexColors: true, alphaTest: 0.5 });
const waterMat = new THREE.MeshBasicMaterial({
  map: atlasTex,
  vertexColors: true,
  transparent: true,
  opacity: 0.74,
  depthWrite: false,
  side: THREE.DoubleSide,
});
const plantMat = new THREE.MeshLambertMaterial({
  map: atlasTex,
  vertexColors: true,
  alphaTest: 0.5,
  side: THREE.DoubleSide,
});

function makeOceanTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3f76e4';
  ctx.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(105,155,245,0.55)' : 'rgba(47,95,196,0.5)';
    ctx.fillRect(Math.random() * 64, Math.random() * 64, 4 + Math.random() * 12, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.08, 0.08);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// An endless-looking ocean beyond the finite world.
const oceanShape = new THREE.Shape();
oceanShape.moveTo(-900, -900);
oceanShape.lineTo(900, -900);
oceanShape.lineTo(900, 900);
oceanShape.lineTo(-900, 900);
oceanShape.closePath();
const oceanHole = new THREE.Path();
oceanHole.moveTo(-4, -4);
oceanHole.lineTo(WX + 4, -4);
oceanHole.lineTo(WX + 4, WZ + 4);
oceanHole.lineTo(-4, WZ + 4);
oceanHole.closePath();
oceanShape.holes.push(oceanHole);
const oceanGeo = new THREE.ShapeGeometry(oceanShape);
oceanGeo.rotateX(-Math.PI / 2);
const oceanTex = makeOceanTexture();
const oceanMat = new THREE.MeshBasicMaterial({
  map: oceanTex,
  transparent: true,
  opacity: 0.9,
  depthWrite: false,
});
const ocean = new THREE.Mesh(oceanGeo, oceanMat);
ocean.position.y = SEA + 0.87;
ocean.renderOrder = 3;
scene.add(ocean);

// --------------------------------------------------------------------- save
function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (typeof s?.seed !== 'number' || !Array.isArray(s.edits)) return null;
    return s;
  } catch {
    return null;
  }
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const params = new URLSearchParams(location.search);
const urlSeed = params.get('seed');
const urlSeedValue = urlSeed
  ? (/^-?\d+$/.test(urlSeed) ? Number(urlSeed) & 0x7fffffff : hashSeed(urlSeed))
  : null;
const stored = loadSave();
// A seed in the URL starts a world, but reloading that same URL should resume it.
const useStored = !!stored && (urlSeedValue === null || stored.seed === urlSeedValue);
const saved = useStored ? stored : null;
let seed;
if (saved) seed = saved.seed | 0;
else if (urlSeedValue !== null) seed = urlSeedValue;
else seed = Math.floor(Math.random() * 90000000 + 10000000);

const world = new World(seed);
world.noCaves = params.get('caves') === '0';
if (saved?.edits) {
  for (const pair of saved.edits) {
    if (Array.isArray(pair) && typeof pair[0] === 'string') world.edits.set(pair[0], pair[1] | 0);
  }
}

const audio = new SoundEngine();
const hud = new HUD(atlasCanvas, BLOCKS, PLACEABLE);

let clockTime = typeof saved?.time === 'number' ? saved.time : 0.33;
let dayCount = typeof saved?.day === 'number' ? saved.day : 1;

const player = {
  pos: new THREE.Vector3(world.spawn.x, world.spawn.y, world.spawn.z),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: -0.06,
  onGround: false,
  flying: false,
  inWater: false,
  headWater: false,
  health: 20,
  hunger: 20,
  air: 20,
  dead: false,
  bob: 0,
  walkDist: 0,
};
let playing = false;
let locked = false;
let started = false;
let paused = false;
let selectedIndex = 0;

const keys = new Set();
const touchMove = { x: 0, y: 0 };
let jumpHeld = false;
let mineHeld = false;
let placeHeld = false;
let jumpQueued = false;
let lastSpaceTap = 0;
let lockStartedAt = 0;
let placeCooldown = 0;
let mining = { x: 0, y: 0, z: 0, progress: 0, active: false };

// -------------------------------------------------------------- chunk meshes
const chunks = new Map();
const chunkKey = (cx, cz) => `${cx},${cz}`;

function makeMesh(data, material, order = 0) {
  if (!data.index) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(data.position, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(data.normal, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(data.uv, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(data.color, 3));
  geo.setIndex(new THREE.BufferAttribute(data.index, 1));
  const mesh = new THREE.Mesh(geo, material);
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  mesh.renderOrder = order;
  scene.add(mesh);
  return mesh;
}

function buildChunk(cx, cz) {
  const key = chunkKey(cx, cz);
  const old = chunks.get(key);
  if (old) {
    for (const mesh of old) {
      if (!mesh) continue;
      scene.remove(mesh);
      mesh.geometry.dispose();
    }
  }
  const data = world.buildChunk(cx, cz);
  const group = [
    makeMesh(data.solid, solidMat, 0),
    makeMesh(data.water, waterMat, 2),
    makeMesh(data.plant, plantMat, 1),
  ];
  chunks.set(key, group);
}

function rebuildAround(x, z) {
  const cx = Math.floor(x / CHUNK);
  const cz = Math.floor(z / CHUNK);
  const list = [[cx, cz]];
  if (x % CHUNK === 0) list.push([cx - 1, cz]);
  if (x % CHUNK === CHUNK - 1) list.push([cx + 1, cz]);
  if (z % CHUNK === 0) list.push([cx, cz - 1]);
  if (z % CHUNK === CHUNK - 1) list.push([cx, cz + 1]);
  for (const [ax, az] of list) {
    if (ax >= 0 && az >= 0 && ax < CX && az < CZ) buildChunk(ax, az);
  }
}

// ------------------------------------------------------------------ particles
const particleGeo = new THREE.BoxGeometry(0.13, 0.13, 0.13);
const particleMats = new Map();
const particles = [];

function particleMat(color) {
  if (!particleMats.has(color)) {
    particleMats.set(color, new THREE.MeshBasicMaterial({ color }));
  }
  return particleMats.get(color);
}

function burstParticles(x, y, z, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(particleGeo, particleMat(color));
    mesh.position.set(x + 0.2 + Math.random() * 0.6, y + 0.2 + Math.random() * 0.6, z + 0.2 + Math.random() * 0.6);
    mesh.scale.setScalar(0.6 + Math.random() * 0.9);
    scene.add(mesh);
    particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 3.6,
      vy: 1.8 + Math.random() * 3.2,
      vz: (Math.random() - 0.5) * 3.6,
      life: 0.55 + Math.random() * 0.5,
      max: 1,
    });
  }
}

function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    if (p.life <= 0) {
      scene.remove(p.mesh);
      particles.splice(i, 1);
      continue;
    }
    p.vy -= 22 * dt;
    p.mesh.position.x += p.vx * dt;
    p.mesh.position.y += p.vy * dt;
    p.mesh.position.z += p.vz * dt;
    p.mesh.rotation.x += dt * 5;
    p.mesh.rotation.y += dt * 3;
    p.mesh.scale.multiplyScalar(1 - dt * 0.7);
  }
}

// --------------------------------------------------------------- held item
const heldGroup = new THREE.Group();
const heldMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(0.19, 0.19),
  new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.35, depthTest: false, depthWrite: false, side: THREE.DoubleSide })
);
heldMesh.position.set(0.31, -0.27, -0.52);
heldMesh.rotation.set(-0.1, -0.18, -0.16);
heldMesh.renderOrder = 100;
heldGroup.add(heldMesh);
heldGroup.visible = false;
camera.add(heldGroup);
const heldTexCache = new Map();

// --------------------------------------------------------------- save world
let saveTimer = 0;
let discardSave = false;
function saveWorld() {
  if (discardSave) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      v: 1,
      seed: world.seed,
      edits: Array.from(world.edits.entries()),
      spawn: [world.spawn.x, world.spawn.y, world.spawn.z],
      p: [player.pos.x, player.pos.y, player.pos.z],
      yaw: player.yaw,
      pitch: player.pitch,
      time: clockTime,
      day: dayCount,
      flying: player.flying,
      health: player.health,
      hunger: player.hunger,
    }));
  } catch {
    // storage may be full or disabled; play continues
  }
}
function queueSave() {
  saveTimer = 2;
}

// -------------------------------------------------------------- view / spawn
function chooseView() {
  const x = player.pos.x, z = player.pos.z;
  const eyeY = Math.floor(player.pos.y + 1.4);
  let best = { score: -1e9, a: -0.6 };
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const dx = Math.cos(a), dz = Math.sin(a);
    let minH = 999, maxH = 0, water = 0, blocked = false;
    for (let d = 3; d <= 44; d += 3) {
      const bx = Math.floor(x + dx * d), bz = Math.floor(z + dz * d);
      if (bx < 1 || bz < 1 || bx >= WX - 1 || bz >= WZ - 1) continue;
      const h = world.height[bz * WX + bx];
      minH = Math.min(minH, h);
      maxH = Math.max(maxH, h);
      if (h < SEA) water++;
      if (d < 9) {
        const b = world.get(bx, eyeY, bz);
        if (isSolid(b)) blocked = true;
      }
    }
    let score = (maxH - minH) * 0.42 + water * 0.42 + (maxH > SEA + 9 ? 3 : 0);
    if (blocked) score -= 14;
    if (score > best.score) best = { score, a };
  }
  player.yaw = Math.atan2(-Math.cos(best.a), -Math.sin(best.a));
  player.pitch = -0.07;
}

function collidesAt(px, py, pz) {
  const minX = Math.floor(px - HALF + EPS), maxX = Math.floor(px + HALF - EPS);
  const minY = Math.floor(py + EPS), maxY = Math.floor(py + BODY - EPS);
  const minZ = Math.floor(pz - HALF + EPS), maxZ = Math.floor(pz + HALF - EPS);
  for (let y = minY; y <= maxY; y++) {
    for (let z = minZ; z <= maxZ; z++) {
      for (let x = minX; x <= maxX; x++) {
        if (isSolid(world.get(x, y, z))) return true;
      }
    }
  }
  return false;
}


// ---------------------------------------------------------- scenic spawn
function pickScenicSpawn() {
  let best = null;
  for (let z = 22; z < WZ - 22; z += 4) {
    for (let x = 22; x < WX - 22; x += 4) {
      const h = world.height[z * WX + x];
      if (h < SEA + 3 || h > SEA + 20) continue;
      const ground = world.get(x, h, z);
      if (ground !== GRASS && ground !== SAND && ground !== SNOW) continue;
      let clear = true;
      for (let dy = 1; dy <= 3; dy++) {
        if (world.get(x, h + dy, z) !== AIR) { clear = false; break; }
      }
      if (!clear) continue;
      // small flat plateau, not a slope
      let bumps = 0;
      for (let ox = -4; ox <= 4; ox += 4) {
        for (let oz = -4; oz <= 4; oz += 4) {
          if (ox === 0 && oz === 0) continue;
          const nx = x + ox, nz = z + oz;
          if (nx < 1 || nz < 1 || nx >= WX - 1 || nz >= WZ - 1) continue;
          if (Math.abs(world.height[nz * WX + nx] - h) > 1) bumps++;
        }
      }
      if (bumps > 2) continue;
      // open sky above the spawn clearing
      let canopy = false;
      for (let ox = -7; ox <= 7 && !canopy; ox++) {
        for (let oz = -7; oz <= 7 && !canopy; oz++) {
          if (ox * ox + oz * oz > 52) continue;
          for (let dy = 3; dy <= 10; dy++) {
            const b = world.get(x + ox, h + dy, z + oz);
            if (b === LEAVES || b === LOG) { canopy = true; break; }
          }
        }
      }
      if (canopy) continue;
      // water in sight (lakes or the sea)
      let waterNear = 0;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        for (let d = 12; d <= 44; d += 6) {
          const bx = Math.floor(x + 0.5 + Math.cos(a) * d);
          const bz = Math.floor(z + 0.5 + Math.sin(a) * d);
          if (bx < 1 || bz < 1 || bx >= WX - 1 || bz >= WZ - 1) continue;
          if (world.height[bz * WX + bx] <= SEA) waterNear++;
        }
      }
      if (waterNear < 1) continue;
      // nearby trees are a plus, but not in the way
      let trees = 0;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        for (let d = 10; d <= 34; d += 12) {
          const bx = Math.floor(x + 0.5 + Math.cos(a) * d);
          const bz = Math.floor(z + 0.5 + Math.sin(a) * d);
          if (bx < 1 || bz < 1 || bx >= WX - 1 || bz >= WZ - 1) continue;
          const top = world.height[bz * WX + bx];
          for (let dy = 2; dy <= 8; dy += 2) {
            const b = world.get(bx, top + dy, bz);
            if (b === LEAVES || b === LOG) { trees++; break; }
          }
        }
      }
      const eye = Math.floor(h + 1.05 + EYE);
      let bestView = { score: -1e9, a: 0 };
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        let score = 0;
        let blocked = 0, uphill = 0, water = 0;
        for (const off of [-0.45, 0, 0.45]) {
          const ang = a + off;
          const dx = Math.cos(ang), dz = Math.sin(ang);
          for (let d = 3; d <= 48; d += 3) {
            const bx = Math.floor(x + 0.5 + dx * d);
            const bz = Math.floor(z + 0.5 + dz * d);
            if (bx < 1 || bz < 1 || bx >= WX - 1 || bz >= WZ - 1) continue;
            const hh = world.height[bz * WX + bx];
            if (hh <= SEA) { water++; score += 0.5; }
            else {
              score += clamp((h - hh) * 0.14, -0.8, 1.6);
              if (hh > h + 1) uphill++;
            }
            if (d <= 24) {
              if (isSolid(world.get(bx, eye, bz))) blocked++;
              if (isSolid(world.get(bx, eye + 2, bz))) blocked += 0.5;
            }
          }
        }
        score += water * 0.35 + trees * 0.25 - uphill * 1.1 - blocked * 1.8;
        if (score > bestView.score) bestView = { score, a };
      }
      const centerDist = Math.hypot(x - WX / 2, z - WZ / 2);
      const total = bestView.score - centerDist * 0.018 + (h - SEA) * 0.22 + waterNear * 0.1;
      if (!best || total > best.score) best = { score: total, x, z, h, a: bestView.a };
    }
  }
  if (!best) return;
  world.spawn = { x: best.x + 0.5, y: best.h + 1.05, z: best.z + 0.5 };
  player.pos.set(world.spawn.x, world.spawn.y, world.spawn.z);
  player.yaw = Math.atan2(-Math.cos(best.a), -Math.sin(best.a));
  player.pitch = -0.06;
}

function safePlayerPosition() {
  if (
    !Number.isFinite(player.pos.x) || !Number.isFinite(player.pos.y) || !Number.isFinite(player.pos.z) ||
    player.pos.x < 2 || player.pos.x > WX - 2 || player.pos.z < 2 || player.pos.z > WZ - 2 ||
    player.pos.y < 1 || player.pos.y > WY - 3 ||
    collidesAt(player.pos.x, player.pos.y, player.pos.z)
  ) {
    player.pos.set(world.spawn.x, world.spawn.y, world.spawn.z);
  }
  const ground = world.surfaceY(Math.floor(player.pos.x), Math.floor(player.pos.z));
  if (player.pos.y < ground + 1) player.pos.y = ground + 2.05;
}

// ------------------------------------------------------------------ physics
function moveAxis(axis, amount) {
  if (!amount) return;
  const p = player.pos;
  p[axis] += amount;
  const minX = Math.floor(p.x - HALF + EPS), maxX = Math.floor(p.x + HALF - EPS);
  const minY = Math.floor(p.y + EPS), maxY = Math.floor(p.y + BODY - EPS);
  const minZ = Math.floor(p.z - HALF + EPS), maxZ = Math.floor(p.z + HALF - EPS);

  if (axis === 'x') {
    let edge = null;
    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          if (!isSolid(world.get(x, y, z))) continue;
          if (amount > 0) edge = edge === null ? x : Math.min(edge, x);
          else edge = edge === null ? x + 1 : Math.max(edge, x + 1);
        }
      }
    }
    if (edge !== null) {
      p.x = amount > 0 ? edge - HALF - EPS : edge + HALF + EPS;
      player.vel.x = 0;
    }
  } else if (axis === 'z') {
    let edge = null;
    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          if (!isSolid(world.get(x, y, z))) continue;
          if (amount > 0) edge = edge === null ? z : Math.min(edge, z);
          else edge = edge === null ? z + 1 : Math.max(edge, z + 1);
        }
      }
    }
    if (edge !== null) {
      p.z = amount > 0 ? edge - HALF - EPS : edge + HALF + EPS;
      player.vel.z = 0;
    }
  } else if (axis === 'y') {
    player.onGround = false;
    let edge = null;
    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          if (!isSolid(world.get(x, y, z))) continue;
          if (amount > 0) edge = edge === null ? y : Math.min(edge, y);
          else edge = edge === null ? y + 1 : Math.max(edge, y + 1);
        }
      }
    }
    if (edge !== null) {
      if (amount > 0) p.y = edge - BODY - EPS;
      else { p.y = edge + EPS; player.onGround = true; }
      player.vel.y = 0;
    }
  }
}

function damage(amount, message) {
  if (player.dead || amount <= 0) return;
  player.health = Math.max(0, player.health - amount);
  hud.hurt();
  audio.play('hurt');
  if (player.health <= 0) die(message);
}

function die(message) {
  if (player.dead) return;
  player.dead = true;
  mineHeld = false;
  placeHeld = false;
  player.vel.set(0, 0, 0);
  $('deathMsg').textContent = message || 'The world got the better of you.';
  $('death').classList.remove('hidden');
  if (document.pointerLockElement) document.exitPointerLock();
  heldGroup.visible = false;
  hud.setHint(false);
  audio.play('death');
  queueSave();
}

function respawn() {
  player.dead = false;
  player.health = 20;
  player.hunger = 20;
  player.air = 20;
  player.vel.set(0, 0, 0);
  player.flying = false;
  player.pos.set(world.spawn.x, world.spawn.y, world.spawn.z);
  $('death').classList.add('hidden');
  hud.updateBars(player.health, player.hunger, player.air);
  audio.play('click');
  if (!isTouch) requestLock();
  updateHint();
}

let wasInWater = false;
let stepAcc = 0;
let splashCooldown = 0;
let starveTimer = 0;
let regenTimer = 0;

function updatePlayer(dt) {
  const canControl = (isTouch || locked) && !uiOpen() && !player.dead;
  let f = 0, s = 0;
  if (canControl) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) s += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) s -= 1;
    f -= touchMove.y;
    s += touchMove.x;
  }
  const mag = Math.hypot(f, s);
  if (mag > 1) { f /= mag; s /= mag; }

  const sprinting = canControl && (keys.has('ShiftLeft') || keys.has('ShiftRight')) && !player.flying;
  const sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
  const dx = -sin * f + cos * s;
  const dz = -cos * f - sin * s;

  const speed = player.flying ? (sprinting ? 16 : 9) : player.inWater ? 3.4 : sprinting ? 6.9 : 4.4;
  const accel = player.flying ? 8 : player.onGround || player.inWater ? 15 : 5.5;
  const k = 1 - Math.exp(-accel * dt);
  player.vel.x = lerp(player.vel.x, dx * speed, k);
  player.vel.z = lerp(player.vel.z, dz * speed, k);

  const jumping = canControl && (jumpHeld || keys.has('Space') || jumpQueued);
  if (player.flying) {
    let vy = 0;
    if (canControl) {
      if (jumpHeld || keys.has('Space')) vy = 7.5;
      if (keys.has('ShiftLeft') || keys.has('ShiftRight')) vy = -8.5;
    }
    player.vel.y = lerp(player.vel.y, vy, 1 - Math.exp(-10 * dt));
    jumpQueued = false;
  } else if (player.inWater) {
    player.vel.y -= 7.5 * dt;
    player.vel.y *= 1 - Math.min(0.7, dt * 1.5);
    if (jumping) player.vel.y = Math.min(3.4, player.vel.y + 24 * dt);
    jumpQueued = false;
  } else {
    player.vel.y -= 26 * dt;
    if (jumping && player.onGround) {
      player.vel.y = 8.4;
      player.onGround = false;
      jumpQueued = false;
      audio.play('jump');
    }
    jumpQueued = false;
  }
  player.vel.y = clamp(player.vel.y, -52, 18);

  // sub-step motion so we never tunnel through blocks
  const speedLen = Math.hypot(player.vel.x, player.vel.y, player.vel.z);
  const steps = clamp(Math.ceil((speedLen * dt) / 0.32), 1, 8);
  const sdt = dt / steps;
  const wasAirborne = !player.onGround;
  let landedHard = 0;
  for (let i = 0; i < steps; i++) {
    const impact = player.vel.y;
    moveAxis('y', player.vel.y * sdt);
    if (wasAirborne && player.onGround && impact < -14 && !player.inWater) {
      landedHard = Math.max(landedHard, Math.abs(impact));
    }
    moveAxis('x', player.vel.x * sdt);
    moveAxis('z', player.vel.z * sdt);
  }
  if (landedHard > 0) {
    damage((landedHard - 13.5) * 0.85, 'fell from a high place');
    audio.play('step');
  }

  // world border (invisible wall at the edge of the map)
  player.pos.x = clamp(player.pos.x, 1.5, WX - 1.5);
  player.pos.z = clamp(player.pos.z, 1.5, WZ - 1.5);
  if (player.pos.y < -4) {
    damage(100, 'fell out of the world');
  }

  // water state
  const bx = Math.floor(player.pos.x), bz = Math.floor(player.pos.z);
  const bodyBlock = world.get(bx, Math.floor(player.pos.y + 0.9), bz);
  const headBlock = world.get(bx, Math.floor(player.pos.y + EYE), bz);
  const nowInWater = bodyBlock === WATER || world.get(bx, Math.floor(player.pos.y + 0.1), bz) === WATER;
  player.inWater = nowInWater;
  player.headWater = headBlock === WATER;
  if (nowInWater && !wasInWater) {
    audio.play('splash');
    burstParticles(player.pos.x - 0.3, player.pos.y, player.pos.z - 0.3, '#4f88e8', 8);
  }
  wasInWater = nowInWater;
  hud.setUnderwater(player.headWater);

  // footstep audio + hunger drain
  const horiz = Math.hypot(player.vel.x, player.vel.z);
  if (canControl && player.onGround && horiz > 0.8) {
    player.walkDist += horiz * dt;
    if (player.walkDist > 1.9) {
      player.walkDist = 0;
      audio.play('step');
      if (!player.flying) player.hunger = Math.max(0, player.hunger - (sprinting ? 0.035 : 0.012));
    }
  } else {
    player.walkDist = Math.min(player.walkDist, 1.7);
  }

  // head bob
  if (player.onGround && horiz > 0.4) {
    player.bob += dt * horiz * 1.35;
  }

  // air / drowning
  if (player.headWater) {
    player.air = Math.max(0, player.air - dt * 1.7);
    if (player.air <= 0) {
      if (splashCooldown <= 0) {
        damage(2, 'drowned');
        splashCooldown = 1.3;
      }
    }
  } else {
    player.air = Math.min(20, player.air + dt * 9);
    splashCooldown = Math.max(0, splashCooldown);
  }
  splashCooldown = Math.max(0, splashCooldown - dt);

  // regen / starvation
  regenTimer -= dt;
  if (player.hunger > 16 && player.health < 20 && regenTimer <= 0) {
    player.health = Math.min(20, player.health + 1);
    player.hunger = Math.max(0, player.hunger - 0.6);
    regenTimer = 3.2;
  }
  if (player.hunger <= 0) {
    starveTimer -= dt;
    if (starveTimer <= 0) {
      damage(1, 'starved to death');
      starveTimer = 4;
    }
  } else {
    starveTimer = 4;
  }
}

// ------------------------------------------------------------------- target
const highlight = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)),
  new THREE.LineBasicMaterial({ color: 0x0b0d10, transparent: true, opacity: 0.55 })
);
highlight.visible = false;
scene.add(highlight);

const rayDir = new THREE.Vector3();
function raycast(maxDist = REACH) {
  const origin = camera.position;
  camera.getWorldDirection(rayDir);
  let x = Math.floor(origin.x), y = Math.floor(origin.y), z = Math.floor(origin.z);
  const sx = Math.sign(rayDir.x), sy = Math.sign(rayDir.y), sz = Math.sign(rayDir.z);
  const dX = sx !== 0 ? Math.abs(1 / rayDir.x) : Infinity;
  const dY = sy !== 0 ? Math.abs(1 / rayDir.y) : Infinity;
  const dZ = sz !== 0 ? Math.abs(1 / rayDir.z) : Infinity;
  let tX = sx !== 0 ? (sx > 0 ? x + 1 - origin.x : origin.x - x) / Math.abs(rayDir.x) : Infinity;
  let tY = sy !== 0 ? (sy > 0 ? y + 1 - origin.y : origin.y - y) / Math.abs(rayDir.y) : Infinity;
  let tZ = sz !== 0 ? (sz > 0 ? z + 1 - origin.z : origin.z - z) / Math.abs(rayDir.z) : Infinity;
  let nx = 0, ny = 0, nz = 0;
  let t = 0;
  for (let i = 0; i < 80 && t <= maxDist; i++) {
    const id = world.get(x, y, z);
    if (id !== AIR && id !== WATER) {
      return { x, y, z, id, normal: [nx, ny, nz] };
    }
    if (tX < tY && tX < tZ) {
      x += sx; t = tX; tX += dX; nx = -sx; ny = 0; nz = 0;
    } else if (tY < tZ) {
      y += sy; t = tY; tY += dY; nx = 0; ny = -sy; nz = 0;
    } else {
      z += sz; t = tZ; tZ += dZ; nx = 0; ny = 0; nz = -sz;
    }
  }
  return null;
}

function breakBlock(target) {
  const def = BLOCKS[target.id];
  if (!def || !Number.isFinite(def.hard)) {
    hud.showToast('Bedrock is unbreakable');
    return;
  }
  world.set(target.x, target.y, target.z, AIR);
  const above = world.get(target.x, target.y + 1, target.z);
  if (isPlant(above)) {
    world.set(target.x, target.y + 1, target.z, AIR);
    burstParticles(target.x, target.y + 1, target.z, BLOCKS[above].color, 5);
  }
  rebuildAround(target.x, target.z);
  burstParticles(target.x, target.y, target.z, def.color, target.id === LEAVES ? 18 : 11);
  audio.play('break', def.hard);
  mining.progress = 0;
  mining.active = false;
  hud.setMining(0);
  queueSave();
}

function blockOverlapsPlayer(x, y, z) {
  return (
    x + 1 > player.pos.x - HALF && x < player.pos.x + HALF &&
    y + 1 > player.pos.y && y < player.pos.y + BODY &&
    z + 1 > player.pos.z - HALF && z < player.pos.z + HALF
  );
}

function placeBlock(target) {
  const id = hud.selectedId;
  const def = BLOCKS[id];
  if (!def) return;
  const x = target.x + target.normal[0];
  const y = target.y + target.normal[1];
  const z = target.z + target.normal[2];
  if (x < 0 || z < 0 || x >= WX || z >= WZ || y < 0 || y >= WY) return;
  const current = world.get(x, y, z);
  if (current !== AIR && current !== WATER && !isPlant(current)) return;
  if (def.solid && blockOverlapsPlayer(x, y, z)) return;
  if (def.plant) {
    const below = world.get(x, y - 1, z);
    if (!isSolid(below)) {
      hud.showToast('That needs solid ground');
      return;
    }
  }
  world.set(x, y, z, id);
  rebuildAround(x, z);
  audio.play('place');
  burstParticles(x, y, z, def.color, 4);
  queueSave();
}

let target = null;
let tickTimer = 0;

function updateInteraction(dt) {
  placeCooldown = Math.max(0, placeCooldown - dt);
  const active = (isTouch || locked) && !uiOpen() && !player.dead;
  target = active ? raycast() : null;

  if (target) {
    highlight.visible = true;
    highlight.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
  } else {
    highlight.visible = false;
  }

  if (!active || !mineHeld || !target) {
    if (mining.active) {
      mining.active = false;
      mining.progress = 0;
      hud.setMining(0);
    }
    if (active && target && placeHeld && placeCooldown <= 0) {
      placeBlock(target);
      placeCooldown = 0.22;
    }
    return;
  }

  if (!mining.active || mining.x !== target.x || mining.y !== target.y || mining.z !== target.z) {
    mining = { x: target.x, y: target.y, z: target.z, progress: 0, active: true };
  }
  const def = BLOCKS[target.id];
  if (!def || !Number.isFinite(def.hard)) {
    hud.setMining(0);
    return;
  }
  const hardness = Math.max(0.06, def.hard);
  mining.progress += dt / hardness;
  hud.setMining(mining.progress);
  tickTimer -= dt;
  if (tickTimer <= 0 && mining.progress > 0.05) {
    tickTimer = 0.24;
    audio.play('tick');
    if (Math.random() < 0.5) burstParticles(target.x, target.y, target.z, def.color, 1);
  }
  if (mining.progress >= 1) {
    breakBlock(target);
  } else if (active && placeHeld && placeCooldown <= 0) {
    placeBlock(target);
    placeCooldown = 0.22;
  }
}

// ---------------------------------------------------------------------- UI
function uiOpen() {
  return paused || hud.inventoryOpen || player.dead;
}

function updateHint() {
  hud.setHint(!isTouch && !locked && !paused && !hud.inventoryOpen && !player.dead);
}

function updateHeldTexture() {
  const id = hud.selectedId;
  let tex = heldTexCache.get(id);
  if (!tex) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const img = new Image();
    tex = new THREE.CanvasTexture(c);
    img.onload = () => {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0);
      tex.needsUpdate = true;
    };
    img.src = hud.iconURL(id);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.colorSpace = THREE.SRGBColorSpace;
    heldTexCache.set(id, tex);
  }
  heldMesh.material.map = tex;
  heldMesh.material.needsUpdate = true;
}

hud.onSelect = (i) => {
  selectedIndex = i;
  updateHeldTexture();
  audio.play('click');
};

hud.onPick = (id) => {
  hud.setSlot(hud.selected, id);
  updateHeldTexture();
  hud.closeInventory();
  hud.flashLabel(BLOCKS[id].name);
  audio.play('click');
};

hud.onInventoryToggle = (open) => {
  if (open) {
    mineHeld = false;
    placeHeld = false;
    if (document.pointerLockElement) document.exitPointerLock();
  }
  updateHint();
};

function setHotbar(i) {
  hud.setSelected(i);
}

function toggleInventory() {
  if (player.dead || paused) return;
  if (hud.inventoryOpen) hud.closeInventory();
  else hud.openInventory();
}

function updateMuteButtons() {
  $('soundToggle').textContent = audio.muted ? '🔇' : '🔊';
  $('btnMute').textContent = audio.muted ? 'Sound: off' : 'Sound: on';
}

function toggleMute() {
  audio.unlock();
  audio.setMuted(!audio.muted);
  updateMuteButtons();
  audio.play('click');
}

function requestLock() {
  if (isTouch) return;
  audio.unlock();
  const el = renderer.domElement;
  if (el.requestPointerLock) {
    const p = el.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  }
}

function openPause() {
  if (paused || player.dead) return;
  paused = true;
  mineHeld = false;
  placeHeld = false;
  $('pause').classList.remove('hidden');
  $('seedInput').value = String(world.seed);
  updateMuteButtons();
  if (document.pointerLockElement) document.exitPointerLock();
  updateHint();
}

function closePause() {
  paused = false;
  $('pause').classList.add('hidden');
  if (!isTouch) requestLock();
  else updateHint();
}

function toggleFly() {
  if (uiOpen() || player.dead) return;
  player.flying = !player.flying;
  player.vel.y = 0;
  hud.showToast(player.flying ? 'Flying mode — Space up · Shift down' : 'Walking');
  audio.play('click');
}

$('hint').addEventListener('click', () => requestLock());
renderer.domElement.addEventListener('mousedown', (e) => {
  audio.unlock();
  if (isTouch) return;
  if (!locked) {
    if (!uiOpen()) requestLock();
    return;
  }
  if (uiOpen()) return;
  if (e.button === 0) mineHeld = true;
  if (e.button === 2) {
    e.preventDefault();
    placeHeld = true;
    placeCooldown = 0;
  }
});
window.addEventListener('mouseup', (e) => {
  if (e.button === 0) mineHeld = false;
  if (e.button === 2) placeHeld = false;
});
window.addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('blur', () => {
  mineHeld = false;
  placeHeld = false;
});
window.addEventListener('mousemove', (e) => {
  if (!locked || isTouch) return;
  if (performance.now() - lockStartedAt < 250) return;
  player.yaw -= e.movementX * 0.0022;
  player.pitch -= e.movementY * 0.0022;
  player.pitch = clamp(player.pitch, -Math.PI / 2 + 0.02, Math.PI / 2 - 0.02);
});
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === renderer.domElement;
  if (locked) {
    started = true;
    lockStartedAt = performance.now();
    heldGroup.visible = true;
    updateHeldTexture();
    audio.unlock();
  } else {
    mineHeld = false;
    placeHeld = false;
    if (started && !paused && !player.dead && !hud.inventoryOpen) openPause();
  }
  updateHint();
});
document.addEventListener('pointerlockerror', () => {
  updateHint();
});

document.addEventListener('keydown', (e) => {
  audio.unlock();
  const tag = e.target?.tagName;
  if (tag === 'INPUT') {
    if (e.code === 'Escape') e.target.blur();
    return;
  }
  if (e.code === 'Escape') {
    if (hud.inventoryOpen) hud.closeInventory();
    else if (paused) closePause();
    else if (player.dead) { /* respawn via button */ }
    else openPause();
    return;
  }
  if (e.code === 'KeyM') { toggleMute(); return; }
  if (paused || player.dead) return;
  if (e.code === 'KeyE') { toggleInventory(); return; }
  if (e.code === 'KeyF') { toggleFly(); return; }
  if (/^Digit[1-9]$/.test(e.code)) {
    setHotbar(Number(e.code.slice(5)) - 1);
    return;
  }
  if (['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
    e.preventDefault();
    keys.add(e.code);
    if (e.code === 'Space' && !e.repeat) {
      const now = performance.now();
      if (now - lastSpaceTap < 300) toggleFly();
      lastSpaceTap = now;
      jumpQueued = true;
    }
  }
});
document.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});
window.addEventListener('wheel', (e) => {
  if (uiOpen()) return;
  setHotbar(selectedIndex + (e.deltaY > 0 ? 1 : -1));
  e.preventDefault();
}, { passive: false });

$('soundToggle').addEventListener('click', toggleMute);
$('menuBtn').addEventListener('click', () => {
  audio.unlock();
  if (paused) closePause();
  else openPause();
});
$('btnResume').addEventListener('click', closePause);
$('btnMute').addEventListener('click', toggleMute);
$('btnRespawn').addEventListener('click', respawn);
$('btnNewWorld').addEventListener('click', () => {
  const val = $('seedInput').value.trim();
  discardSave = true;
  localStorage.removeItem(STORAGE_KEY);
  const next = val ? (/^-?\d+$/.test(val) ? Number(val) & 0x7fffffff : hashSeed(val)) : Math.floor(Math.random() * 90000000 + 10000000);
  location.href = `${location.pathname}?seed=${next}`;
});
$('btnReset').addEventListener('click', () => {
  discardSave = true;
  localStorage.removeItem(STORAGE_KEY);
  location.href = `${location.pathname}?seed=${world.seed}`;
});
$('pause').addEventListener('click', (e) => {
  if (e.target.id === 'pause') closePause();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveWorld();
});

// --------------------------------------------------------------- touch input
function bindTouchButton(el, down, up) {
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    audio.unlock();
    if (el.setPointerCapture && e.pointerId !== undefined) {
      try { el.setPointerCapture(e.pointerId); } catch { /* pointer may already be gone */ }
    }
    down();
  });
  const release = () => {
    if (up) up();
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('lostpointercapture', release);
}
bindTouchButton($('btnBreak'), () => { mineHeld = true; }, () => { mineHeld = false; });
bindTouchButton($('btnPlace'), () => { placeHeld = true; }, () => { placeHeld = false; });
bindTouchButton($('btnJump'), () => { jumpHeld = true; jumpQueued = true; }, () => { jumpHeld = false; });
$('btnFly').addEventListener('click', (e) => { e.preventDefault(); audio.unlock(); toggleFly(); });
$('btnInv').addEventListener('click', (e) => { e.preventDefault(); audio.unlock(); toggleInventory(); });

const moveZone = $('moveZone');
const stickBase = $('stickBase');
const stickKnob = $('stickKnob');
let stickId = null;
let stickCenter = { x: 0, y: 0 };
const STICK_R = 42;
const stickHome = { left: '22px', bottom: '6px' };

moveZone.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (stickId !== null) return;
  const t = e.changedTouches[0];
  stickId = t.identifier;
  const rect = moveZone.getBoundingClientRect();
  stickCenter = { x: t.clientX, y: t.clientY };
  stickBase.style.left = `${clamp(t.clientX - rect.left - 59, 0, rect.width - 118)}px`;
  stickBase.style.bottom = `${clamp(rect.bottom - t.clientY - 59, 0, rect.height - 118)}px`;
}, { passive: false });

moveZone.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if (stickId === null) return;
  let t = null;
  for (const touch of e.changedTouches) if (touch.identifier === stickId) t = touch;
  if (!t) return;
  let dx = t.clientX - stickCenter.x;
  let dy = t.clientY - stickCenter.y;
  const len = Math.hypot(dx, dy);
  if (len > STICK_R) { dx = (dx / len) * STICK_R; dy = (dy / len) * STICK_R; }
  stickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  touchMove.x = dx / STICK_R;
  touchMove.y = dy / STICK_R;
}, { passive: false });

function releaseStick(e) {
  if (stickId === null) return;
  let ended = e.type === 'touchend' || e.type === 'touchcancel';
  for (const touch of e.changedTouches) if (touch.identifier === stickId) ended = true;
  if (!ended) return;
  stickId = null;
  touchMove.x = 0;
  touchMove.y = 0;
  stickKnob.style.transform = 'translate(0px, 0px)';
  stickBase.style.left = stickHome.left;
  stickBase.style.bottom = stickHome.bottom;
}
moveZone.addEventListener('touchend', releaseStick);
moveZone.addEventListener('touchcancel', releaseStick);

const canvas = renderer.domElement;
let lookId = null;
let lookX = 0, lookY = 0;
canvas.addEventListener('touchstart', (e) => {
  if (uiOpen()) return;
  if (lookId === null && e.changedTouches.length) {
    const t = e.changedTouches[0];
    lookId = t.identifier;
    lookX = t.clientX;
    lookY = t.clientY;
  }
  e.preventDefault();
}, { passive: false });
canvas.addEventListener('touchmove', (e) => {
  if (lookId === null) return;
  let t = null;
  for (const touch of e.changedTouches) if (touch.identifier === lookId) t = touch;
  if (!t) return;
  const dx = t.clientX - lookX;
  const dy = t.clientY - lookY;
  lookX = t.clientX;
  lookY = t.clientY;
  player.yaw -= dx * 0.0045;
  player.pitch = clamp(player.pitch - dy * 0.0045, -Math.PI / 2 + 0.02, Math.PI / 2 - 0.02);
  e.preventDefault();
}, { passive: false });
const endLook = (e) => {
  for (const touch of e.changedTouches) if (touch.identifier === lookId) lookId = null;
};
canvas.addEventListener('touchend', endLook);
canvas.addEventListener('touchcancel', endLook);

// ------------------------------------------------------------------- camera
function updateCamera(dt) {
  const horiz = Math.hypot(player.vel.x, player.vel.z);
  let bobY = 0;
  if (player.onGround && horiz > 0.4 && !player.flying) {
    bobY = Math.sin(player.bob * 2) * 0.028;
  }
  camera.position.set(player.pos.x, player.pos.y + EYE + bobY, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw + Math.sin(player.bob) * 0.0025, 0);
  const targetFov = baseFov + (horiz > 5.6 ? 5 : 0);
  if (Math.abs(camera.fov - targetFov) > 0.05) {
    camera.fov = lerp(camera.fov, targetFov, 1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();
  }
  if (heldGroup.visible) {
    const swing = mineHeld && target ? Math.sin(performance.now() * 0.012) * 0.05 : 0;
    heldMesh.position.set(0.31 + Math.sin(player.bob) * 0.008, -0.27 + Math.abs(Math.cos(player.bob)) * 0.006 + swing, -0.52);
    heldMesh.rotation.z = -0.16 + swing * 0.6;
  }
}

// --------------------------------------------------------------------- loop
let last = performance.now();
let fpsAcc = 0, fpsFrames = 0, fps = 60;
let hudAcc = 0;
let autosave = 0;
let quality = 2;
let qualityTimer = 0;

function applyQuality() {
  const cap = quality === 2 ? (isTouch ? 1.5 : 1.75) : quality === 1 ? 0.85 : 0.68;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  renderer.setSize(window.innerWidth, window.innerHeight);
  skySystem.clouds.visible = true;
}

function animate(now) {
  requestAnimationFrame(animate);
  const raw = (now - last) / 1000;
  last = now;
  const dt = Math.min(0.05, Math.max(0, raw));
  fpsAcc += raw;
  fpsFrames++;
  if (fpsAcc >= 0.5) {
    fps = Math.round(fpsFrames / fpsAcc);
    fpsAcc = 0;
    fpsFrames = 0;
  }

  const active = !uiOpen();
  if (active) {
    updatePlayer(dt);
    clockTime += dt / DAY_LENGTH;
    if (clockTime >= 1) { clockTime -= 1; dayCount += 1; }
  }
  updateCamera(dt);
  updateInteraction(dt);
  updateParticles(dt);
  skySystem.update(camera, clockTime, dt);
  const day = skySystem.dayFactor;
  const brightness = 0.4 + 0.6 * day;
  const tt = Math.max(0, 1 - Math.abs(skySystem.sunDir.y) / 0.3);
  solidMat.color.setRGB(
    Math.min(1, brightness * (1 + 0.1 * tt)),
    Math.min(1, brightness * (1 + 0.01 * tt)),
    Math.max(0, brightness * (1 - 0.14 * tt))
  );
  waterMat.color.setRGB(0.82 * brightness, 0.9 * brightness, Math.min(1, 1.06 * brightness));
  oceanMat.color.copy(waterMat.color);
  if (quality < 2) scene.fog.far = quality === 0 ? 100 : 116;
  qualityTimer += dt;
  if (qualityTimer > 2.5) {
    qualityTimer = 0;
    if (fps < 27 && quality > 0) {
      quality -= 1;
      applyQuality();
      if (quality === 1) hud.showToast('Performance mode on');
    }
  }
  if (player.headWater) {
    scene.fog.color.setHex(0x164a86);
    scene.fog.near = 0.1;
    scene.fog.far = 20;
  }
  oceanTex.offset.x = (oceanTex.offset.x + dt * 0.0015) % 1;
  oceanTex.offset.y = (oceanTex.offset.y + dt * 0.0007) % 1;
  ocean.position.x = 0;
  ocean.position.z = 0;

  if (saveTimer > 0) {
    saveTimer -= dt;
    if (saveTimer <= 0) saveWorld();
  }
  autosave += dt;
  if (autosave > 20) {
    autosave = 0;
    if (active) saveWorld();
  }

  hudAcc += dt;
  if (hudAcc > 0.2) {
    hudAcc = 0;
    hud.updateStats(player.pos.x, player.pos.y, player.pos.z, params.get('debug') === '1' ? fps : null);
    hud.updateClock(clockTime, dayCount);
    hud.updateBars(player.health, player.hunger, player.air);
  }

  audio.maybeChirp(now);
  updateHint();
  renderer.render(scene, camera);
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);

function restoreSavedPlayer() {
  if (!saved) return;
  if (Array.isArray(saved.spawn) && saved.spawn.length === 3 && saved.spawn.every((n) => Number.isFinite(n))) {
    world.spawn = { x: saved.spawn[0], y: saved.spawn[1], z: saved.spawn[2] };
  }
  if (Array.isArray(saved.p) && saved.p.length === 3 && saved.p.every((n) => Number.isFinite(n))) {
    player.pos.set(saved.p[0], saved.p[1], saved.p[2]);
  }
  if (Number.isFinite(saved.yaw)) player.yaw = saved.yaw;
  if (Number.isFinite(saved.pitch)) player.pitch = clamp(saved.pitch, -1.5, 1.5);
  player.flying = !!saved.flying;
  if (Number.isFinite(saved.health) && saved.health > 0) player.health = clamp(saved.health, 1, 20);
  if (Number.isFinite(saved.hunger)) player.hunger = clamp(saved.hunger, 0, 20);
}

async function boot() {
  $('loaderStatus').textContent = 'Generating terrain…';
  await raf();
  await raf();
  const t0 = performance.now();

  world.generate();
  restoreSavedPlayer();
  if (!saved) pickScenicSpawn();
  safePlayerPosition();

  $('loaderStatus').textContent = 'Carving caves & planting forests…';
  $('loaderBar').style.width = '38%';
  await raf();

  const order = [];
  const pcx = Math.floor(player.pos.x / CHUNK), pcz = Math.floor(player.pos.z / CHUNK);
  for (let cz = 0; cz < CZ; cz++) {
    for (let cx = 0; cx < CX; cx++) {
      order.push([cx, cz, Math.hypot(cx - pcx, cz - pcz)]);
    }
  }
  order.sort((a, b) => a[2] - b[2]);

  $('loaderStatus').textContent = 'Placing blocks…';
  for (let i = 0; i < order.length; i++) {
    buildChunk(order[i][0], order[i][1]);
    if (i % 7 === 0) {
      $('loaderBar').style.width = `${38 + Math.round((i / order.length) * 60)}%`;
      await raf();
    }
  }

  $('loaderBar').style.width = '100%';
  $('loaderStatus').textContent = 'Ready.';
  updateHeldTexture();
  hud.updateBars(player.health, player.hunger, player.air);
  hud.setSelected(0, false);
  updateMuteButtons();
  updateHint();
  updateCamera(0);
  scene.fog.far = 128;

  await raf();
  $('loading').classList.add('fade');
  setTimeout(() => $('loading').classList.add('hidden'), 500);
  $('hud').classList.remove('hidden');
  $('touchUI').classList.toggle('hidden', !isTouch);

  console.log(`MiniClone world ${world.seed} ready in ${Math.round(performance.now() - t0)} ms`);
  window.__miniclone = { world, player, camera, hud, chunks, seed, setHotbar, toggleFly, saveWorld, raycast };
  last = performance.now();
  requestAnimationFrame(animate);
}

window.addEventListener('beforeunload', saveWorld);
boot().catch((err) => {
  console.error(err);
  $('loaderStatus').textContent = 'Failed to start — see console';
});
