import * as THREE from 'three';
import './style.css';
import { createWorld } from './world.js';
import { createPlayer, createTeacher } from './characters.js';
import { GameAudio } from './audio.js';

const $ = (sel) => document.querySelector(sel);
const TAU = Math.PI * 2;

const app = $('#app');
const renderHost = $('#render-host');
const startScreen = $('#start-screen');
const pauseScreen = $('#pause-screen');
const endScreen = $('#end-screen');
const loadingScreen = $('#loading-screen');
const hud = $('#hud');
const promptEl = $('#prompt');
const promptAction = $('#prompt-action');
const promptDetail = $('#prompt-detail');
const promptKey = $('#prompt-key');
const toast = $('#toast');
const toastKicker = $('#toast-kicker');
const toastText = $('#toast-text');
const dangerMeter = $('#danger-meter');
const dangerFill = $('#danger-fill');
const dangerLabel = $('.danger-label');
const mapFloor = $('#map-floor');
const objectiveTitle = $('#objective-title');
const objectiveSub = $('#objective-sub');
const slipPips = [...document.querySelectorAll('#slip-pips i')];
const nerves = [...document.querySelectorAll('#nerves .nerve')];
const staminaFill = $('#stamina-fill');
const hideOverlay = $('#hide-overlay');
const crosshair = $('#crosshair');
const vignette = $('#vignette');
const flash = $('#flash');
const caughtCaption = $('#caught-caption');
const isTouchLayout = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900;
function syncTouchCopy() {
  const touch = isTouchLayout();
  promptKey.textContent = touch ? 'USE' : 'E';
  const hideHint = $('#hide-overlay small');
  if (hideHint) hideHint.textContent = touch ? 'Tap USE to leave the locker' : 'Press E to leave the locker';
}
syncTouchCopy();

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
let renderScale = Math.min(window.devicePixelRatio || 1, 1.7);
{
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  if (/llvmpipe|swiftshader|software/i.test(gpuName)) renderScale = .5;
}
renderer.setPixelRatio(renderScale);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.46;
renderer.setClearColor(0x070b09, 1);
renderHost.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070b09);
scene.fog = new THREE.FogExp2(0x08100d, 0.022);

const camera = new THREE.PerspectiveCamera(61, window.innerWidth / window.innerHeight, 0.05, 90);
camera.position.set(-6, 2, 1);
scene.add(camera);
const cameraFill = new THREE.PointLight(0xc8d2b5, 7, 11, 2);
cameraFill.position.set(0, .1, .6);
camera.add(cameraFill);

const hemi = new THREE.HemisphereLight(0x78908b, 0x1b2118, 1.78);
scene.add(hemi);
const ambient = new THREE.AmbientLight(0x41564d, 1.0);
scene.add(ambient);

const world = createWorld(scene);
const player = createPlayer();
scene.add(player.root);
const teacher = createTeacher();
scene.add(teacher.root);
const audio = new GameAudio();

player.root.position.copy(world.playerStart);
player.reset(world.playerStart.x, world.playerStart.z, Math.PI / 2);
teacher.reset(world.teacherStart.x, world.teacherStart.z, -Math.PI / 2);
player.setVisible(false);

const PATROL = [
  { x: 8.3, z: 0 },
  { x: 9.75, z: 0 },
  { x: 9.75, z: 4.7 },
  { x: 8.2, z: 7.8 },
  { x: 9.75, z: 4.7 },
  { x: 9.75, z: 0 },
  { x: 5.75, z: 0 },
  { x: 5.75, z: -4.4 },
  { x: 9.5, z: -5.0 },
  { x: 15.2, z: -5.0 },
  { x: 5.75, z: -4.4 },
  { x: 5.75, z: 0 },
  { x: -7.5, z: 0 },
  { x: -15.2, z: 0 },
  { x: -15.2, z: -4.3 },
  { x: -18.0, z: -5.1 },
  { x: -12.0, z: -5.1 },
  { x: -15.2, z: -4.3 },
  { x: -15.2, z: 0 },
  { x: -15.2, z: 4.8 },
  { x: -15.2, z: 8.3 },
  { x: -18.5, z: 7.3 },
  { x: -12.5, z: 8.0 },
  { x: -15.2, z: 4.8 },
  { x: -15.2, z: 0 },
  { x: -6.0, z: 0 },
  { x: 2.0, z: 0 },
  { x: 10.0, z: 0 },
  { x: 18.0, z: 0 },
];

const game = {
  state: 'menu',
  elapsed: 0,
  collected: 0,
  nervesMax: 3,
  nervesLeft: 3,
  caughtCount: 0,
  stamina: 1,
  exhausted: false,
  stepping: 0,
  sprinting: false,
  hiding: null,
  interact: null,
  invuln: 0,
  catchTimer: 0,
  toastUntil: 0,
  lastChaseToast: 0,
  camYaw: -Math.PI / 2,
  camPitch: 0.16,
  lookId: null,
  lookLastX: 0,
  lookLastY: 0,
  joystickId: null,
  touchX: 0,
  touchY: 0,
  touchSprint: false,
  frame: 0,
  teacherStepTimer: 0,
  creakTimer: 18,
};

const ai = {
  mode: 'patrol',
  patrolIndex: 0,
  wait: 1.2,
  path: [],
  pathIndex: 0,
  pathGoal: new THREE.Vector3(9999, 0, 9999),
  repathTimer: 0,
  suspicion: 0,
  lastSeen: new THREE.Vector3(),
  lostSight: 0,
  searchTimer: 0,
  staring: false,
  hearCooldown: 0,
  speed: 0,
  target: new THREE.Vector3(),
  chaseNotified: false,
};

const keys = new Set();
const playerPos = player.root.position;
const tmpV = new THREE.Vector3();
const cameraTarget = new THREE.Vector3();
const desiredCam = new THREE.Vector3();

/* ---------------- Setup / loop ---------------- */

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(renderScale);
  renderer.setSize(window.innerWidth, window.innerHeight);
  syncTouchCopy();
});

setTimeout(() => {
  loadingScreen.style.opacity = '0';
  setTimeout(() => loadingScreen.classList.add('hidden'), 800);
}, 650);

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000;
  last = now;
  const dt = Math.min(0.05, Math.max(0.0001, rawDt));
  const t = now / 1000;
  game.frame++;

  world.update(t, dt);

  if (game.state === 'menu') {
    updateMenu(t, dt);
  } else if (game.state === 'playing') {
    game.elapsed += dt;
    updatePlayer(dt, t);
    updateTeacherAI(dt, t);
    updateCamera(dt);
    updateInteraction();
    updateHUD(t);
    if (game.invuln > 0) game.invuln -= dt;
    updateHeartbeat(t);
  } else if (game.state === 'paused') {
    teacher.update(dt, 0, t, false);
    updatePausedCamera(dt);
  } else if (game.state === 'caught') {
    updateCaught(dt, t);
    teacher.update(dt, 0, t, true);
  } else if (game.state === 'won' || game.state === 'over') {
    updateEndBackground(t, dt);
  }

  updateToast(now);
  renderer.render(scene, camera);
}

requestAnimationFrame(frame);

/* ---------------- Menu ---------------- */

function updateMenu(t, dt) {
  player.root.visible = false;
  player.setVisible(false);
  teacher.root.visible = true;
  teacher.root.position.set(9.3, 0, 0);
  teacher.root.rotation.y = -Math.PI / 2 + Math.sin(t * .12) * .14;
  teacher.update(dt, 0, t, false);
  teacher.setAlert('none');
  teacher.spot.intensity = 52 + Math.sin(t * 1.9) * 8;
  const drift = Math.sin(t * .055) * .7;
  camera.position.set(1.05 + drift, 1.82 + Math.sin(t * .3) * .022, 1.12 + Math.cos(t * .07) * .12);
  camera.lookAt(9.1, 1.55 + Math.sin(t * .2) * .035, 0);
  camera.fov = 58;
  camera.updateProjectionMatrix();
  teacher.visual.rotation.z = Math.sin(t * .37) * .008;
}

function updatePausedCamera(dt) {
  // Keep the camera where it was while paused.
  camera.lookAt(cameraTarget);
}

function updateEndBackground(t, dt) {
  teacher.update(dt, 0, t, false);
  teacher.root.rotation.y += Math.sin(t * .5) * 0.0003;
  cameraTarget.set(playerPos.x, 1.25, playerPos.z);
  camera.lookAt(cameraTarget);
}

/* ---------------- Player ---------------- */

function updatePlayer(dt, t) {
  if (game.hiding) {
    player.setVisible(false);
    player.root.position.copy(game.hiding.stand);
    player.update(dt, 0, 3, t);
    player.flashlight.visible = false;
    game.sprinting = false;
    game.stamina = Math.min(1, game.stamina + dt * .2);
    updateStaminaUI();
    return;
  }

  player.root.visible = true;
  player.setVisible(true);
  player.flashlight.visible = true;

  let f = 0, r = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) r += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) r -= 1;
  if (Math.abs(game.touchX) > .04 || Math.abs(game.touchY) > .04) {
    f += -game.touchY;
    r += game.touchX;
  }

  let mag = Math.hypot(f, r);
  if (mag > 1) { f /= mag; r /= mag; mag = 1; }

  const moving = mag > .08;
  const wantSprint = keys.has('ShiftLeft') || keys.has('ShiftRight') || game.touchSprint;
  if (wantSprint && moving && game.stamina > .015 && !game.exhausted) {
    game.sprinting = true;
  } else {
    game.sprinting = false;
  }
  if (game.sprinting) {
    game.stamina = Math.max(0, game.stamina - dt * .26);
    if (game.stamina <= 0) {
      game.exhausted = true;
      game.sprinting = false;
    }
  } else {
    game.stamina = Math.min(1, game.stamina + dt * (moving ? .12 : .18));
    if (game.stamina > .27) game.exhausted = false;
  }
  updateStaminaUI();

  const speed = game.sprinting ? 5.15 : 3.05;

  if (moving) {
    const yaw = game.camYaw;
    const forwardX = -Math.sin(yaw);
    const forwardZ = -Math.cos(yaw);
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    let dx = forwardX * f + rightX * r;
    let dz = forwardZ * f + rightZ * r;
    const len = Math.hypot(dx, dz) || 1;
    dx /= len; dz /= len;

    playerPos.x += dx * speed * dt;
    playerPos.z += dz * speed * dt;
    world.resolveCollisions(playerPos, .34);

    const targetYaw = Math.atan2(dx, dz);
    player.root.rotation.y = dampAngle(player.root.rotation.y, targetYaw, 12, dt);

    game.stepping -= dt;
    if (game.stepping <= 0) {
      game.stepping = game.sprinting ? .255 : .42;
      audio.footstep(game.sprinting, isWood(playerPos.x, playerPos.z));
      emitNoise(game.sprinting ? 9.8 : 3.2);
      player.root.position.y = 0;
    }
  } else {
    game.stepping = Math.min(game.stepping, .12);
  }

  player.update(dt, moving ? speed : 0, 5.2, t);
  player.root.position.set(playerPos.x, 0, playerPos.z);

  if (playerPos.x > 19.6 && Math.abs(playerPos.z) < 2.5 && !game.hiding) {
    // The exit approach is intentionally lit and tense.
    vignette.classList.toggle('danger', ai.mode === 'chase');
  }
}

function isWood(x, z) {
  return !(z > -2.72 && z < 2.72) || Math.abs(x) < 1;
}

/* ---------------- Teacher AI ---------------- */

function resetAI() {
  ai.mode = 'patrol';
  ai.patrolIndex = 0;
  ai.wait = 1.5;
  ai.path = [];
  ai.pathIndex = 0;
  ai.pathGoal.set(9999, 0, 9999);
  ai.repathTimer = 0;
  ai.suspicion = 0;
  ai.lastSeen.copy(playerPos);
  ai.lostSight = 0;
  ai.searchTimer = 0;
  ai.staring = false;
  ai.hearCooldown = 1.5;
  ai.speed = 0;
  ai.target.set(8.3, 0, 0);
  ai.chaseNotified = false;
  teacher.setAlert('none');
  dangerMeter.classList.add('hidden');
  vignette.classList.remove('danger');
}

function updateTeacherAI(dt, t) {
  ai.hearCooldown = Math.max(0, ai.hearCooldown - dt);
  const dist = Math.hypot(playerPos.x - teacher.root.position.x, playerPos.z - teacher.root.position.z);
  const toX = playerPos.x - teacher.root.position.x;
  const toZ = playerPos.z - teacher.root.position.z;
  const fwdX = Math.sin(teacher.root.rotation.y);
  const fwdZ = Math.cos(teacher.root.rotation.y);
  const dot = dist > .001 ? (toX / dist) * fwdX + (toZ / dist) * fwdZ : 1;
  const los = dist < 18 && world.lineOfSight(teacher.root.position, playerPos);
  const inCone = dot > 0.33 || dist < 2.9;
  const canSee = !game.hiding && game.invuln <= 0 && los && inCone && dist < 17;
  const inBeam = canSee && dot > 0.83 && dist < 14;
  const sprintFactor = game.sprinting ? 1.35 : 1;
  const flashlightFactor = player.flashlight.visible ? 1.15 : 1;
  const proximityFactor = Math.max(.15, 1 - dist / 16);

  if (canSee) {
    const base = 0.26 + proximityFactor * 1.25;
    ai.suspicion = Math.min(1, ai.suspicion + dt * base * sprintFactor * flashlightFactor * (inBeam ? 1.12 : 1));
    ai.lastSeen.copy(playerPos);
    ai.lostSight = 0;
  } else {
    ai.suspicion = Math.max(0, ai.suspicion - dt * (ai.mode === 'chase' ? .015 : .2));
    if (ai.mode === 'chase') ai.lostSight += dt;
  }

  if (ai.mode === 'chase') {
    updateChase(dt, dist, canSee);
  } else if (ai.mode === 'investigate') {
    updateInvestigate(dt, canSee, dist, t);
  } else {
    updatePatrol(dt, canSee, dist, t);
  }

  // Face the player while spotting them, before a full chase.
  if (canSee && ai.mode !== 'chase' && ai.suspicion > .16) {
    ai.staring = true;
    const want = Math.atan2(toX, toZ);
    teacher.root.rotation.y = dampAngle(teacher.root.rotation.y, want, 6, dt);
    if (ai.suspicion > .43 && game.invuln <= 0) enterChase();
  }

  if (ai.mode !== 'chase') {
    if (ai.suspicion < .03) ai.staring = false;
    if (ai.suspicion > .14 && ai.mode === 'patrol' && !ai.staring) {
      // small interest turn, she may have heard something
      const want = Math.atan2(toX, toZ);
      teacher.root.rotation.y = dampAngle(teacher.root.rotation.y, want, 2.2, dt);
    }
  }

  const walkSpeed = ai.speed;
  teacher.update(dt, walkSpeed, t, ai.mode === 'chase');
  teacher.spot.intensity = ai.mode === 'chase' ? 95 : 58;

  game.teacherStepTimer -= dt;
  if (walkSpeed > .2 && game.teacherStepTimer <= 0 && dist < 15) {
    game.teacherStepTimer = ai.mode === 'chase' ? .38 : .72;
    const pan = Math.max(-.85, Math.min(.85, (teacher.root.position.x - playerPos.x) / 8));
    audio.teacherFootstep(dist, pan);
  }
  game.creakTimer -= dt;
  if (game.creakTimer <= 0) {
    game.creakTimer = 18 + Math.random() * 24;
    audio.creak();
  }

  if (ai.mode === 'chase') {
    dangerMeter.classList.remove('hidden');
    dangerFill.style.width = '100%';
    dangerLabel.textContent = 'SHE SEES YOU';
    vignette.classList.add('danger');
    if (dist < 1.22 && canSee) triggerCaught();
  } else if (ai.mode === 'investigate' || ai.suspicion > .02) {
    dangerMeter.classList.remove('hidden');
    dangerFill.style.width = `${Math.round(Math.max(ai.suspicion, ai.mode === 'investigate' ? .25 : 0) * 100)}%`;
    dangerLabel.textContent = ai.mode === 'investigate' ? 'DID SHE HEAR THAT?' : 'SHE IS WATCHING';
    vignette.classList.toggle('danger', ai.suspicion > .58);
  } else {
    dangerMeter.classList.add('hidden');
    vignette.classList.remove('danger');
  }

  if (game.hiding) {
    const hideDist = Math.hypot(playerPos.x - teacher.root.position.x, playerPos.z - teacher.root.position.z);
    if (hideDist < 3.3) {
      // The camera shivers a little while she passes.
      desiredCam.set(0, 0, 0);
    }
  }
}

function updatePatrol(dt, canSee, dist, t) {
  if (ai.staring) {
    ai.speed = 0;
    return;
  }
  ai.speed = 1.5;
  if (ai.wait > 0) {
    ai.wait -= dt;
    ai.speed = 0;
    teacher.root.rotation.y += Math.sin(t * .9) * dt * .16;
    return;
  }
  const target = PATROL[ai.patrolIndex];
  const arrived = moveTeacherTo(target, 1.5, dt);
  if (arrived) {
    ai.patrolIndex = (ai.patrolIndex + 1) % PATROL.length;
    ai.wait = 1.1 + Math.random() * 2.1;
    ai.path = [];
  }
}

function updateInvestigate(dt, canSee, dist, t) {
  if (ai.staring) {
    ai.speed = 0;
    if (ai.suspicion > .43 && game.invuln <= 0) enterChase();
    return;
  }
  const arrived = moveTeacherTo(ai.target, 2.15, dt);
  ai.speed = 2.15;
  if (arrived) {
    ai.speed = 0;
    ai.searchTimer += dt;
    teacher.root.rotation.y += Math.sin(t * 1.4) * dt * .65;
    if (ai.searchTimer > 3.8) {
      ai.mode = 'patrol';
      ai.searchTimer = 0;
      ai.wait = .7;
      teacher.setAlert('none');
      ai.chaseNotified = false;
    }
  }
  if (canSee && ai.suspicion > .28) {
    ai.searchTimer = 0;
    ai.staring = true;
  }
}

function updateChase(dt, dist, canSee) {
  if (canSee) {
    ai.lastSeen.copy(playerPos);
    ai.staring = false;
  }
  const chaseSpeed = 4.02;
  if (canSee && dist < 7 && world.lineOfSight(teacher.root.position, playerPos)) {
    // Direct pursuit feels more dangerous than following waypoint centres.
    moveTeacherDirect(playerPos, chaseSpeed, dt);
  } else {
    moveTeacherTo(ai.lastSeen, chaseSpeed, dt);
  }
  ai.speed = chaseSpeed;
  if (ai.lostSight > (game.hiding ? 1.9 : 4.3)) {
    ai.mode = 'investigate';
    ai.target.copy(ai.lastSeen);
    ai.searchTimer = 0;
    ai.path = [];
    ai.suspicion = .34;
    ai.lostSight = 0;
    ai.staring = false;
    teacher.setAlert('question');
    ai.chaseNotified = false;
    setTimeout(() => {
      if (game.state === 'playing') showToast('MISS GRADY', 'The footsteps stop. She is still close.', 2600);
    }, 200);
  }
}

function enterChase() {
  if (ai.mode === 'chase') return;
  ai.mode = 'chase';
  ai.lostSight = 0;
  ai.path = [];
  ai.repathTimer = 0;
  ai.staring = false;
  teacher.setAlert('hunt');
  audio.alert();
  flash.classList.add('fire');
  setTimeout(() => flash.classList.remove('fire'), 460);
  if (!ai.chaseNotified) {
    ai.chaseNotified = true;
    showToast('MISS GRADY SAW YOU', 'RUN. HIDE. DO NOT LOOK BACK.', 2800);
  }
}

function startInvestigate(pos, heard = false) {
  if (ai.mode === 'chase') return;
  ai.mode = 'investigate';
  ai.target.set(pos.x + (Math.random() - .5) * 1.4, 0, pos.z + (Math.random() - .5) * 1.4);
  ai.path = [];
  ai.pathGoal.set(9999, 0, 9999);
  ai.searchTimer = 0;
  ai.staring = false;
  teacher.setAlert('question');
  if (heard) audio.suspicious();
}

function emitNoise(radius) {
  if (ai.mode === 'chase' || game.hiding || game.invuln > 0 || ai.hearCooldown > 0) return;
  const dist = Math.hypot(playerPos.x - teacher.root.position.x, playerPos.z - teacher.root.position.z);
  if (dist > radius) return;
  ai.hearCooldown = 2.1;
  startInvestigate(playerPos, false);
}

function moveTeacherDirect(target, speed, dt) {
  const dx = target.x - teacher.root.position.x;
  const dz = target.z - teacher.root.position.z;
  const d = Math.hypot(dx, dz);
  if (d < .03) return true;
  const step = Math.min(d, speed * dt);
  teacher.root.position.x += dx / d * step;
  teacher.root.position.z += dz / d * step;
  world.resolveCollisions(teacher.root.position, .38);
  const want = Math.atan2(dx, dz);
  teacher.root.rotation.y = dampAngle(teacher.root.rotation.y, want, 8, dt);
  return d < .3;
}

function moveTeacherTo(target, speed, dt) {
  ai.repathTimer -= dt;
  const dx = target.x - teacher.root.position.x;
  const dz = target.z - teacher.root.position.z;
  const dist = Math.hypot(dx, dz);
  const straight = world.lineOfSight(teacher.root.position, target);
  if (straight && dist < 11) {
    return moveTeacherDirect(target, speed, dt);
  }

  const goalMoved = ai.pathGoal.distanceToSquared(new THREE.Vector3(target.x, 0, target.z)) > 1.2;
  if (!ai.path.length || goalMoved || ai.repathTimer <= 0 || ai.pathIndex >= ai.path.length) {
    ai.path = world.nav.path(teacher.root.position, target);
    ai.pathIndex = 0;
    ai.pathGoal.set(target.x, 0, target.z);
    ai.repathTimer = .55;
  }
  if (!ai.path.length) {
    return moveTeacherDirect(target, speed, dt);
  }
  while (ai.pathIndex < ai.path.length) {
    const p = ai.path[ai.pathIndex];
    if (Math.hypot(p.x - teacher.root.position.x, p.z - teacher.root.position.z) > .48) break;
    ai.pathIndex++;
  }
  if (ai.pathIndex >= ai.path.length) return moveTeacherDirect(target, speed, dt);

  // Smooth the grid path by advancing to the furthest visible node.
  let look = ai.pathIndex;
  for (let i = ai.pathIndex + 1; i < Math.min(ai.path.length, ai.pathIndex + 5); i++) {
    if (world.lineOfSight(teacher.root.position, ai.path[i])) look = i;
    else break;
  }
  const wp = ai.path[look];
  const wx = wp.x - teacher.root.position.x;
  const wz = wp.z - teacher.root.position.z;
  const wd = Math.hypot(wx, wz);
  if (wd < .001) return false;
  const step = Math.min(wd, speed * dt);
  teacher.root.position.x += wx / wd * step;
  teacher.root.position.z += wz / wd * step;
  world.resolveCollisions(teacher.root.position, .38);
  const want = Math.atan2(wx, wz);
  teacher.root.rotation.y = dampAngle(teacher.root.rotation.y, want, 6, dt);
  return false;
}

function dampAngle(current, target, lambda, dt) {
  let d = ((target - current + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return current + d * Math.min(1, lambda * dt);
}

/* ---------------- Camera ---------------- */

function updateCamera(dt) {
  if (game.hiding) {
    const spot = game.hiding;
    const fwdX = -Math.sin(game.camYaw);
    const fwdZ = -Math.cos(game.camYaw);
    const bob = Math.sin(performance.now() * .0014) * .012;
    camera.position.set(
      spot.stand.x + fwdX * .12,
      1.62 + bob,
      spot.stand.z + fwdZ * .12
    );
    cameraTarget.set(
      spot.stand.x + fwdX * 5,
      1.36 + Math.sin(performance.now() * .0007) * .04,
      spot.stand.z + fwdZ * 5
    );
    camera.lookAt(cameraTarget);
    camera.fov = 64;
    camera.updateProjectionMatrix();
    return;
  }

  const elev = Math.max(.055, Math.min(.9, .035 + game.camPitch));
  const portrait = window.innerWidth / window.innerHeight < .78;
  const dist = portrait ? 5.9 : 4.55;
  const hd = Math.cos(elev) * dist;
  const y = 1.22 + Math.sin(elev) * dist;
  cameraTarget.set(playerPos.x, 1.28, playerPos.z);
  desiredCam.set(
    playerPos.x + Math.sin(game.camYaw) * hd,
    y,
    playerPos.z + Math.cos(game.camYaw) * hd
  );

  // Pull the camera in when a wall or tall locker would block the view.
  let allowed = 1;
  const samples = 18;
  for (let i = 3; i <= samples; i++) {
    const t = i / samples;
    const x = THREE.MathUtils.lerp(cameraTarget.x, desiredCam.x, t);
    const z = THREE.MathUtils.lerp(cameraTarget.z, desiredCam.z, t);
    let hit = false;
    for (const c of world.wallColliders) {
      if (x > c.minX - .11 && x < c.maxX + .11 && z > c.minZ - .11 && z < c.maxZ + .11) {
        hit = true;
        break;
      }
    }
    if (hit) { allowed = Math.max(.24, (i - 1) / samples); break; }
  }
  if (allowed < 1) {
    desiredCam.x = THREE.MathUtils.lerp(cameraTarget.x, desiredCam.x, allowed);
    desiredCam.z = THREE.MathUtils.lerp(cameraTarget.z, desiredCam.z, allowed);
    desiredCam.y = THREE.MathUtils.lerp(1.55, desiredCam.y, allowed);
  }

  desiredCam.y = Math.max(.95, desiredCam.y);
  camera.position.copy(desiredCam);
  camera.lookAt(cameraTarget);
  camera.fov = portrait ? (game.sprinting ? 73 : 69) : (game.sprinting ? 64 : 61);
  camera.updateProjectionMatrix();
}

/* ---------------- Interaction ---------------- */

function updateInteraction() {
  if (game.hiding) {
    promptEl.classList.add('hidden');
    crosshair.classList.remove('active');
    return;
  }

  let interact = null;
  const exitDist = Math.hypot(playerPos.x - 21.0, playerPos.z);
  if (playerPos.x > 19.2 && Math.abs(playerPos.z) < 2.1) {
    interact = {
      type: 'exit',
      action: game.collected === 5 ? 'OPEN THE EXIT' : 'CHAINED',
      detail: game.collected === 5 ? 'The east doors are unlocked.' : `${5 - game.collected} detention slip${5 - game.collected === 1 ? '' : 's'} still missing`,
    };
  }

  if (!interact) {
    let nearest = null, nd = 1.75;
    for (const s of world.slips) {
      if (s.collected) continue;
      const d = Math.hypot(playerPos.x - s.pos.x, playerPos.z - s.pos.z);
      if (d < nd) { nd = d; nearest = s; }
    }
    if (nearest) {
      interact = { type: 'slip', target: nearest, action: 'PICK UP SLIP', detail: nearest.quote };
    }
  }

  if (!interact) {
    let nearest = null, nd = 1.55;
    for (const s of world.hidingSpots) {
      const d = Math.hypot(playerPos.x - s.stand.x, playerPos.z - s.stand.z);
      if (d < nd) { nd = d; nearest = s; }
    }
    if (nearest) {
      interact = { type: 'hide', target: nearest, action: 'HIDE INSIDE', detail: nearest.label };
    }
  }

  game.interact = interact;
  if (interact) {
    promptKey.textContent = isTouchLayout() ? 'USE' : 'E';
    promptEl.classList.remove('hidden');
    promptAction.textContent = interact.action;
    promptDetail.textContent = interact.detail;
    crosshair.classList.add('active');
  } else {
    promptEl.classList.add('hidden');
    crosshair.classList.remove('active');
  }
}

function interact() {
  if (game.state !== 'playing') return;
  if (game.hiding) {
    leaveHide();
    return;
  }
  const i = game.interact;
  if (!i) return;
  if (i.type === 'slip') collectSlip(i.target);
  else if (i.type === 'hide') enterHide(i.target);
  else if (i.type === 'exit') tryExit();
}

function collectSlip(slip) {
  if (slip.collected) return;
  slip.collected = true;
  slip.group.visible = false;
  game.collected++;
  audio.pickup();
  for (let i = 0; i < slipPips.length; i++) slipPips[i].classList.toggle('got', i < game.collected);
  if (game.collected >= 5) {
    objectiveTitle.innerHTML = 'GET TO THE <span>EAST EXIT</span>';
    objectiveSub.textContent = 'The chain just fell off the doors.';
    world.setExitUnlocked(true);
    audio.unlock();
    setTimeout(() => {
      if (game.state === 'playing') {
        showToast('ALL FIVE DETENTION SLIPS', '“You finally learned to listen. Now run.”', 4200);
      }
    }, 500);
    if (ai.mode === 'patrol') {
      ai.target.copy(playerPos);
      ai.mode = 'investigate';
      teacher.setAlert('question');
      ai.searchTimer = 0;
      ai.path = [];
    }
  } else {
    objectiveSub.textContent = `${5 - game.collected} slip${5 - game.collected === 1 ? '' : 's'} left. Then the east exit.`;
    showToast(`DETENTION SLIP ${game.collected} / 5`, slip.quote, 3400);
  }
}

function enterHide(spot) {
  game.hiding = spot;
  game.camYaw = spot.yaw;
  player.root.position.copy(spot.stand);
  player.setVisible(false);
  hideOverlay.classList.remove('hidden');
  hud.classList.add('hiding-ui');
  promptEl.classList.add('hidden');
  crosshair.classList.remove('active');
  audio.hideBreath();
  game.touchX = 0; game.touchY = 0;
}

function leaveHide() {
  if (!game.hiding) return;
  game.hiding = null;
  hideOverlay.classList.add('hidden');
  hud.classList.remove('hiding-ui');
  player.setVisible(true);
  player.root.position.copy(playerPos);
  game.invuln = Math.max(game.invuln, .3);
  audio.ui();
}

function tryExit() {
  if (game.collected >= 5) {
    game.state = 'won';
    audio.win();
    world.setExitUnlocked(true);
    document.exitPointerLock?.();
    showEnd(true);
  } else {
    audio.locked();
    showToast('LOCKED FROM THE OUTSIDE', `The chain is still on. ${5 - game.collected} slip${5 - game.collected === 1 ? '' : 's'} unaccounted for.`, 3000);
  }
}

/* ---------------- Caught / game over ---------------- */

function triggerCaught() {
  if (game.state !== 'playing') return;
  game.state = 'caught';
  game.catchTimer = 0;
  game.hiding = null;
  hideOverlay.classList.add('hidden');
  player.setVisible(false);
  game.touchX = 0; game.touchY = 0;
  game.touchSprint = false;
  game.sprinting = false;
  document.exitPointerLock?.();
  audio.scream();
  cameraFill.intensity = 2.1;
  app.classList.add('jumpscare', 'caught-shake');
  flash.classList.add('fire');
  vignette.classList.add('danger');
  teacher.setAlert('none');
  teacher.root.rotation.y = Math.atan2(playerPos.x - teacher.root.position.x, playerPos.z - teacher.root.position.z);
  caughtCaption.classList.remove('hidden');
  setTimeout(() => flash.classList.remove('fire'), 540);
}

function updateCaught(dt, t) {
  game.catchTimer += dt;
  const yaw = teacher.root.rotation.y;
  const fx = Math.sin(yaw);
  const fz = Math.cos(yaw);
  const distance = game.catchTimer < .55 ? 1.5 - game.catchTimer * .5 : 1.14;
  const shake = Math.max(0, .06 - game.catchTimer * .03);
  camera.position.set(
    teacher.root.position.x + fx * distance + (Math.random() - .5) * shake,
    2.34 + (Math.random() - .5) * shake * .7,
    teacher.root.position.z + fz * distance + (Math.random() - .5) * shake
  );
  camera.lookAt(
    teacher.root.position.x + (Math.random() - .5) * shake * .3,
    2.3 + Math.sin(t * 9) * .015,
    teacher.root.position.z
  );
  camera.fov = 55;
  camera.updateProjectionMatrix();

  if (game.catchTimer > 2.35) {
    resolveCaught();
  }
}

function resolveCaught() {
  cameraFill.intensity = 7;
  app.classList.remove('jumpscare', 'caught-shake');
  caughtCaption.classList.add('hidden');
  vignette.classList.remove('danger');
  flash.classList.remove('fire');
  game.nervesLeft--;
  game.caughtCount++;
  updateNervesUI();
  if (game.nervesLeft <= 0) {
    game.state = 'over';
    audio.lose();
    showEnd(false);
    return;
  }
  game.state = 'playing';
  game.invuln = 2.8;
  game.stamina = 1;
  game.exhausted = false;
  ai.suspicion = 0;
  game.hiding = null;
  hideOverlay.classList.add('hidden');
  hud.classList.remove('hiding-ui');
  player.setVisible(true);
  player.reset(world.playerStart.x, world.playerStart.z, Math.PI / 2);
  playerPos.copy(player.root.position);
  game.camYaw = -Math.PI / 2;
  game.camPitch = .16;
  teacher.root.position.copy(world.teacherStart);
  teacher.root.rotation.y = -Math.PI / 2;
  resetAI();
  showToast('SHE FOUND YOU', `One nerve left behind. ${game.nervesLeft} remaining. The slips are still yours.`, 4000);
}

/* ---------------- HUD ---------------- */

function updateStaminaUI() {
  staminaFill.style.width = `${Math.round(game.stamina * 100)}%`;
  staminaFill.classList.toggle('tired', game.stamina < .28 || game.exhausted);
}

function updateNervesUI() {
  for (let i = 0; i < nerves.length; i++) {
    nerves[i].classList.toggle('lost', i >= game.nervesLeft);
  }
}

function updateHUD(t) {
  const room = world.roomAt(playerPos.x, playerPos.z);
  mapFloor.textContent = room === 'SECOND FLOOR HALL' ? 'HALL' : room.replace('CLASSROOM', 'CLASS');
  // draw minimap at a relaxed cadence
  if (game.frame % 4 === 0) drawMinimap();
}

function updateHeartbeat(t) {
  const dist = Math.hypot(playerPos.x - teacher.root.position.x, playerPos.z - teacher.root.position.z);
  let intensity = 0;
  if (ai.mode === 'chase') intensity = .95;
  else if (ai.mode === 'investigate') intensity = .24 + Math.max(0, 1 - dist / 13) * .35;
  else if (dist < 8) intensity = Math.max(0, 1 - dist / 8) * .4;
  if (game.hiding && dist < 4) intensity = Math.max(intensity, .65);
  if (intensity > .05) audio.heartbeat(intensity, t);
}

function showToast(kicker, text, duration = 3200) {
  toastKicker.textContent = kicker;
  toastText.textContent = text;
  toast.classList.remove('hidden');
  toast.style.animation = 'none';
  void toast.offsetWidth;
  toast.style.animation = '';
  game.toastUntil = performance.now() + duration;
}

function updateToast(now) {
  if (game.toastUntil && now > game.toastUntil) {
    toast.classList.add('hidden');
    game.toastUntil = 0;
  }
}

const minimap = $('#minimap');
const mctx = minimap.getContext('2d');
function drawMinimap() {
  const w = minimap.width, h = minimap.height;
  const px = 9, py = 8;
  const sx = (x) => px + (x + 22) / 44 * (w - px * 2);
  const sz = (z) => py + (z + 13) / 26 * (h - py * 2);
  mctx.clearRect(0, 0, w, h);
  mctx.fillStyle = '#cfc5a6';
  mctx.fillRect(0, 0, w, h);
  // rooms
  mctx.fillStyle = '#c9bfa0';
  mctx.fillRect(sx(-22), sz(-13), sx(22) - sx(-22), sz(2.72) - sz(-13));
  mctx.fillRect(sx(-22), sz(2.72), sx(22) - sx(-22), sz(13) - sz(2.72));
  mctx.fillStyle = '#d7ceb0';
  mctx.fillRect(sx(-22), sz(-2.72), sx(22) - sx(-22), sz(2.72) - sz(-2.72));

  // room labels
  mctx.fillStyle = 'rgba(37,45,37,.45)';
  mctx.font = 'bold 6px "Courier New", monospace';
  mctx.textAlign = 'center';
  mctx.fillText('CLASS 13', sx(-11.5), sz(-7.5));
  mctx.fillText('LAB', sx(10), sz(-7.5));
  mctx.fillText('MUSIC', sx(-13), sz(8));
  mctx.fillText('STAFF', sx(7), sz(8));

  // walls
  mctx.strokeStyle = 'rgba(27,37,30,.72)';
  mctx.lineWidth = 2;
  const line = (x1, z1, x2, z2) => {
    mctx.beginPath(); mctx.moveTo(sx(x1), sz(z1)); mctx.lineTo(sx(x2), sz(z2)); mctx.stroke();
  };
  line(-22, -13, 22, -13);
  line(-22, 13, 22, 13);
  line(-22, -13, -22, 13);
  line(22, -13, 22, -1.45);
  line(22, 1.45, 22, 13);
  line(-22, -2.72, -16.55, -2.72);
  line(-13.85, -2.72, 4.35, -2.72);
  line(7.15, -2.72, 22, -2.72);
  line(-22, 2.72, -16.55, 2.72);
  line(-13.85, 2.72, 8.35, 2.72);
  line(11.15, 2.72, 22, 2.72);
  line(-1, -13, -1, -2.72);
  line(-5, 2.72, -5, 13);

  // exit
  mctx.strokeStyle = game.collected >= 5 ? '#4f7e35' : '#8a3c30';
  mctx.lineWidth = 3.5;
  line(22, -1.45, 22, 1.45);
  if (game.collected >= 5) {
    mctx.fillStyle = 'rgba(86,133,57,.2)';
    mctx.fillRect(sx(19), sz(-1.4), sx(22) - sx(19), sz(1.4) - sz(-1.4));
  }

  // slips
  for (const s of world.slips) {
    if (s.collected) continue;
    mctx.save();
    mctx.translate(sx(s.pos.x), sz(s.pos.z));
    mctx.rotate(Math.PI / 4);
    mctx.fillStyle = '#8f241f';
    mctx.fillRect(-2.6, -2.6, 5.2, 5.2);
    mctx.restore();
  }

  // player
  const ppx = sx(playerPos.x), ppz = sz(playerPos.z);
  mctx.save();
  mctx.translate(ppx, ppz);
  mctx.rotate(-player.root.rotation.y);
  mctx.fillStyle = '#1e5846';
  mctx.beginPath();
  mctx.moveTo(0, -6);
  mctx.lineTo(4.4, 4.6);
  mctx.lineTo(0, 2.4);
  mctx.lineTo(-4.4, 4.6);
  mctx.closePath();
  mctx.fill();
  mctx.restore();

  // teacher and her view cone
  const tx = sx(teacher.root.position.x), tz = sz(teacher.root.position.z);
  mctx.save();
  mctx.translate(tx, tz);
  mctx.rotate(Math.PI - teacher.root.rotation.y);
  mctx.fillStyle = ai.mode === 'chase' ? 'rgba(151,25,20,.34)' : 'rgba(70,50,40,.16)';
  mctx.beginPath();
  mctx.moveTo(0, 0);
  mctx.arc(0, 0, ai.mode === 'chase' ? 24 : 16, -0.48, 0.48);
  mctx.closePath();
  mctx.fill();
  mctx.restore();
  mctx.beginPath();
  mctx.fillStyle = ai.mode === 'chase' ? '#a51d18' : '#26211c';
  mctx.arc(tx, tz, ai.mode === 'chase' ? 4.4 : 3.4, 0, TAU);
  mctx.fill();
  if (ai.mode === 'chase') {
    mctx.strokeStyle = 'rgba(155,25,20,.8)';
    mctx.lineWidth = 1.2;
    mctx.beginPath(); mctx.arc(tx, tz, 7 + Math.sin(performance.now() * .008) * 2, 0, TAU); mctx.stroke();
  }
}

/* ---------------- Menu / game transitions ---------------- */

function startGame() {
  audio.init();
  audio.startAmbient();
  resetGame();
  game.state = 'playing';
  startScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  hud.classList.remove('hidden');
  app.classList.remove('jumpscare', 'caught-shake');
  caughtCaption.classList.add('hidden');
  vignette.classList.remove('danger');
  showToast('3:13 AM — DETENTION', 'Find five slips. The east exit is your only way out.', 3800);
  setTimeout(() => {
    if (game.state === 'playing' && !game.hiding) {
      renderer.domElement.requestPointerLock?.().catch?.(() => {});
    }
  }, 120);
}

function resetGame() {
  cameraFill.intensity = 7;
  game.elapsed = 0;
  game.collected = 0;
  game.nervesLeft = game.nervesMax;
  game.caughtCount = 0;
  game.stamina = 1;
  game.exhausted = false;
  game.stepping = 0;
  game.teacherStepTimer = 0;
  game.creakTimer = 18 + Math.random() * 10;
  game.sprinting = false;
  game.hiding = null;
  game.interact = null;
  game.invuln = 3;
  game.catchTimer = 0;
  game.toastUntil = 0;
  game.camYaw = -Math.PI / 2;
  game.camPitch = .16;
  game.touchX = 0; game.touchY = 0; game.touchSprint = false;
  for (const s of world.slips) {
    s.collected = false;
    s.group.visible = true;
  }
  world.setExitUnlocked(false);
  player.root.visible = true;
  player.setVisible(true);
  player.reset(world.playerStart.x, world.playerStart.z, Math.PI / 2);
  playerPos.copy(player.root.position);
  teacher.root.visible = true;
  teacher.reset(world.teacherStart.x, world.teacherStart.z, -Math.PI / 2);
  resetAI();
  for (const p of slipPips) p.classList.remove('got');
  objectiveTitle.innerHTML = 'FIND THE <span>5</span> SLIPS';
  objectiveSub.textContent = 'Then get to the east exit.';
  updateNervesUI();
  updateStaminaUI();
  hideOverlay.classList.add('hidden');
  hud.classList.remove('hiding-ui');
  promptEl.classList.add('hidden');
  crosshair.classList.remove('active');
  dangerMeter.classList.add('hidden');
  vignette.classList.remove('danger');
  teacher.root.position.copy(world.teacherStart);
}

function pauseGame() {
  if (game.state !== 'playing') return;
  game.state = 'paused';
  pauseScreen.classList.remove('hidden');
  document.exitPointerLock?.();
  audio.ui();
}

function resumeGame() {
  if (game.state !== 'paused') return;
  game.state = 'playing';
  pauseScreen.classList.add('hidden');
  audio.ui();
  setTimeout(() => {
    if (game.state === 'playing') renderer.domElement.requestPointerLock?.().catch?.(() => {});
  }, 100);
}

function quitToTitle() {
  game.state = 'menu';
  hud.classList.add('hidden');
  startScreen.classList.remove('hidden');
  endScreen.classList.add('hidden');
  pauseScreen.classList.add('hidden');
  hideOverlay.classList.add('hidden');
  hud.classList.remove('hiding-ui');
  vignette.classList.remove('danger');
  app.classList.remove('jumpscare', 'caught-shake');
  caughtCaption.classList.add('hidden');
  player.setVisible(false);
  teacher.root.position.set(13.2, 0, 0);
  teacher.root.rotation.y = -Math.PI / 2;
  teacher.setAlert('none');
  document.exitPointerLock?.();
  game.camYaw = -Math.PI / 2;
}

function showEnd(won) {
  hud.classList.add('hidden');
  endScreen.classList.remove('hidden');
  hideOverlay.classList.add('hidden');
  document.exitPointerLock?.();
  app.classList.remove('jumpscare', 'caught-shake');
  caughtCaption.classList.add('hidden');
  vignette.classList.remove('danger');
  const title = $('#end-title');
  const kicker = $('#end-kicker');
  const copy = $('#end-copy');
  const stats = $('#end-stats');
  if (won) {
    kicker.textContent = 'THE BELL RINGS TOMORROW';
    title.textContent = 'YOU ESCAPED';
    title.className = '';
    copy.textContent = 'You shoulder through the east doors and don’t look back. Behind you, the hallway lights go out one by one. Miss Grady is already writing your name on tomorrow’s detention slip.';
    stats.innerHTML = `
      <div class="stat">TIME<b>${formatTime(game.elapsed)}</b></div>
      <div class="stat">SLIPS<b>${game.collected} / 5</b></div>
      <div class="stat">NERVE<b>${game.nervesLeft} / 3</b></div>`;
  } else {
    kicker.textContent = 'SHE KEPT YOU AFTER CLASS';
    title.textContent = 'DETENTION FOREVER';
    title.className = 'bad';
    copy.textContent = 'The bell never rang. The door never opened. Somewhere in Classroom 13, a new desk has been added. It has your name on it.';
    stats.innerHTML = `
      <div class="stat">TIME<b>${formatTime(game.elapsed)}</b></div>
      <div class="stat">SLIPS<b>${game.collected} / 5</b></div>
      <div class="stat">CAUGHT<b>×${game.caughtCount}</b></div>`;
  }
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* ---------------- Input ---------------- */

window.addEventListener('keydown', (e) => {
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (e.repeat) {
    if (['KeyW','KeyA','KeyS','KeyD'].includes(e.code)) keys.add(e.code);
    return;
  }
  keys.add(e.code);
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (game.state === 'playing') pauseGame();
    else if (game.state === 'paused') resumeGame();
  }
  if (e.code === 'KeyE') interact();
  if (e.code === 'KeyM') toggleMute();
  if (e.code === 'Enter' && game.state === 'menu') startGame();
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});
window.addEventListener('blur', () => {
  keys.clear();
  game.touchX = 0; game.touchY = 0;
  game.touchSprint = false;
  if (game.state === 'playing') pauseGame();
});

let pointerLocked = false;
document.addEventListener('pointerlockchange', () => {
  pointerLocked = document.pointerLockElement === renderer.domElement;
});

renderer.domElement.addEventListener('mousedown', (e) => {
  if (game.state !== 'playing' || e.button !== 0) return;
  if (!pointerLocked && !('ontouchstart' in window)) {
    renderer.domElement.requestPointerLock?.();
  }
  game.dragging = true;
  game.lookLastX = e.clientX;
  game.lookLastY = e.clientY;
});
window.addEventListener('mouseup', () => { game.dragging = false; });
window.addEventListener('mousemove', (e) => {
  if (game.state !== 'playing') return;
  let dx = 0, dy = 0;
  if (pointerLocked) {
    dx = e.movementX; dy = e.movementY;
  } else if (game.dragging) {
    dx = e.clientX - game.lookLastX;
    dy = e.clientY - game.lookLastY;
    game.lookLastX = e.clientX;
    game.lookLastY = e.clientY;
  } else return;
  game.camYaw -= dx * .00235;
  game.camPitch += dy * .00195;
  if (game.hiding) game.camPitch = .16;
  game.camPitch = THREE.MathUtils.clamp(game.camPitch, -.08, .76);
});

// Touch look
window.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'touch' || game.state !== 'playing') return;
  if (e.target.closest('button, #joystick, #touch-buttons')) return;
  if (e.clientX < window.innerWidth * .24) return;
  game.lookId = e.pointerId;
  game.lookLastX = e.clientX;
  game.lookLastY = e.clientY;
}, { passive: true });

window.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'touch' || e.pointerId !== game.lookId || game.state !== 'playing') return;
  const dx = e.clientX - game.lookLastX;
  const dy = e.clientY - game.lookLastY;
  game.lookLastX = e.clientX;
  game.lookLastY = e.clientY;
  game.camYaw -= dx * .005;
  game.camPitch += dy * .004;
  game.camPitch = THREE.MathUtils.clamp(game.camPitch, -.08, .76);
}, { passive: true });

window.addEventListener('pointerup', (e) => {
  if (e.pointerId === game.lookId) game.lookId = null;
}, { passive: true });

// Joystick
const joystick = $('#joystick');
const joystickKnob = $('#joystick-knob');
function updateJoystick(e) {
  const r = joystick.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const max = r.width * .34;
  const d = Math.hypot(dx, dy);
  if (d > max) { dx = dx / d * max; dy = dy / d * max; }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  game.touchX = dx / max;
  game.touchY = dy / max;
}
joystick.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  joystick.setPointerCapture?.(e.pointerId);
  game.joystickId = e.pointerId;
  updateJoystick(e);
});
joystick.addEventListener('pointermove', (e) => {
  if (e.pointerId !== game.joystickId) return;
  e.stopPropagation();
  updateJoystick(e);
});
function releaseJoystick(e) {
  if (e.pointerId !== game.joystickId) return;
  game.joystickId = null;
  game.touchX = 0; game.touchY = 0;
  joystickKnob.style.transform = 'translate(0px, 0px)';
}
joystick.addEventListener('pointerup', releaseJoystick);
joystick.addEventListener('pointercancel', releaseJoystick);

const touchRun = $('#touch-run');
const touchUse = $('#touch-use');
touchRun.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); game.touchSprint = true; touchRun.classList.add('pressed'); });
touchRun.addEventListener('pointerup', (e) => { e.preventDefault(); game.touchSprint = false; touchRun.classList.remove('pressed'); });
touchRun.addEventListener('pointercancel', () => { game.touchSprint = false; touchRun.classList.remove('pressed'); });
touchUse.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); interact(); });

function toggleMute() {
  const muted = $('#mute-btn').textContent.includes('ON');
  audio.setMuted(muted);
  $('#mute-btn').textContent = muted ? 'SOUND OFF' : 'SOUND ON';
  audio.ui();
}

/* ---------------- Buttons ---------------- */

$('#start-btn').addEventListener('click', startGame);
$('#resume-btn').addEventListener('click', resumeGame);
$('#pause-restart-btn').addEventListener('click', () => {
  pauseScreen.classList.add('hidden');
  resetGame();
  game.state = 'playing';
  showToast('A FRESH DETENTION', 'The clock has not moved. Find the five slips.', 2500);
});
$('#pause-quit-btn').addEventListener('click', quitToTitle);
$('#title-btn').addEventListener('click', quitToTitle);
$('#again-btn').addEventListener('click', startGame);
$('#pause-btn').addEventListener('click', pauseGame);
$('#mute-btn').addEventListener('click', toggleMute);

// Unlock audio on any first gesture for browsers that need it.
window.addEventListener('pointerdown', () => audio.init(), { once: true });

// Debug handle for automated visual checks; harmless in production.
window.__detention = {
  game, ai, world, player, teacher, camera, renderer,
  startGame, resetGame, collectSlip, enterHide, leaveHide, pauseGame, resumeGame,
  get playerPos() { return playerPos; },
  teleport(x, z) {
    playerPos.set(x, 0, z);
    player.root.position.copy(playerPos);
    world.resolveCollisions(playerPos, .34);
    player.root.position.copy(playerPos);
  },
  tick(seconds = 1) {
    let t = Math.min(seconds, 30);
    const step = 1 / 30;
    while (t > 0 && game.state === 'playing') {
      const dt = Math.min(step, t);
      game.elapsed += dt;
      updatePlayer(dt, performance.now() / 1000);
      updateTeacherAI(dt, performance.now() / 1000);
      updateCamera(dt);
      updateInteraction();
      updateHUD(performance.now() / 1000);
      if (game.invuln > 0) game.invuln = Math.max(0, game.invuln - dt);
      t -= dt;
    }
    return { state: game.state, mode: ai.mode, pos: playerPos.toArray(), teacher: teacher.root.position.toArray(), suspicion: ai.suspicion };
  },
};
