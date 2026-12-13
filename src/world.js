import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
const WORLD_BOUNDS = { minX: -21.55, maxX: 21.55, minZ: -12.55, maxZ: 12.55 };

function surface(opts = {}) {
  const { roughness, metalness, ...rest } = opts;
  return new THREE.MeshLambertMaterial(rest);
}

function canvasTexture(w, h, draw, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

function noiseOn(ctx, w, h, amount, alpha = 0.05) {
  for (let i = 0; i < amount; i++) {
    const v = Math.random() * 255;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    const r = Math.random() * 2.4;
    ctx.fillRect(Math.random() * w, Math.random() * h, r, r);
  }
}

function makeFloorTexture() {
  return canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#4a554b';
    c.fillRect(0, 0, w, h);
    const tile = 128;
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        const alt = (x + y) % 2 === 0;
        c.fillStyle = alt ? '#4f5b50' : '#3f4a43';
        c.fillRect(x * tile, y * tile, tile, tile);
        c.fillStyle = 'rgba(15,23,19,.2)';
        for (let n = 0; n < 7; n++) {
          c.beginPath();
          c.ellipse(x * tile + Math.random() * tile, y * tile + Math.random() * tile, Math.random() * 24 + 3, Math.random() * 5 + 1, Math.random() * 3, 0, TAU);
          c.fill();
        }
      }
    }
    c.strokeStyle = 'rgba(18,26,22,.55)';
    c.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      c.beginPath(); c.moveTo(i * tile, 0); c.lineTo(i * tile, h); c.stroke();
      c.beginPath(); c.moveTo(0, i * tile); c.lineTo(w, i * tile); c.stroke();
    }
    noiseOn(c, w, h, 1400, 0.08);
  }, 11, 7);
}

function makeWallTexture() {
  return canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#7c816d';
    c.fillRect(0, 0, w, h);
    noiseOn(c, w, h, 900, 0.09);
    c.globalAlpha = 0.08;
    for (let i = 0; i < 24; i++) {
      c.strokeStyle = '#2e382f';
      c.lineWidth = Math.random() * 1.5 + .3;
      c.beginPath();
      const x = Math.random() * w;
      c.moveTo(x, 0);
      c.bezierCurveTo(x + 8, h * .3, x - 12, h * .7, x + 3, h);
      c.stroke();
    }
    c.globalAlpha = 1;
  }, 2, 2);
}

function makeWoodTexture() {
  return canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#6e4a2e';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 55; i++) {
      c.strokeStyle = `rgba(${30 + Math.random() * 30},${18 + Math.random() * 20},${8 + Math.random() * 15},${.12 + Math.random() * .3})`;
      c.lineWidth = Math.random() * 2.2 + .4;
      c.beginPath();
      const y = Math.random() * h;
      c.moveTo(0, y);
      c.bezierCurveTo(w * .3, y + Math.random() * 7, w * .6, y - Math.random() * 8, w, y + Math.random() * 4);
      c.stroke();
    }
    c.fillStyle = 'rgba(20,10,4,.23)';
    c.fillRect(0, 0, w, 4);
  }, 1, 1);
}

function makeChalkTexture() {
  return canvasTexture(1024, 320, (c, w, h) => {
    c.fillStyle = '#16221d';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 130; i++) {
      c.fillStyle = `rgba(190,205,190,${Math.random() * .028})`;
      c.fillRect(Math.random() * w, Math.random() * h, Math.random() * 90, Math.random() * 24);
    }
    c.strokeStyle = 'rgba(211,220,204,.14)';
    c.lineWidth = 2;
    c.strokeRect(18, 16, w - 36, h - 32);
    c.fillStyle = 'rgba(225,229,213,.79)';
    c.font = 'italic 48px Georgia, serif';
    c.fillText('DETENTION IS FOREVER.', 50, 92);
    c.font = '30px "Courier New", monospace';
    c.fillStyle = 'rgba(222,225,207,.57)';
    c.fillText('Do not run. Do not speak. Do not look back.', 50, 144);
    c.font = 'bold 34px "Courier New", monospace';
    c.fillStyle = 'rgba(196,49,49,.66)';
    c.fillText('SHE SEES ALL', 55, 214);
    c.strokeStyle = 'rgba(206,209,193,.5)';
    c.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(56 + i * 28, 236);
      c.lineTo(68 + i * 28, 292);
      c.stroke();
    }
    c.beginPath();
    c.arc(885, 208, 48, 0, TAU);
    c.stroke();
    c.beginPath();
    c.arc(868, 199, 5, 0, TAU);
    c.fillStyle = 'rgba(210,50,50,.8)';
    c.fill();
    c.beginPath();
    c.arc(902, 199, 5, 0, TAU);
    c.fill();
    c.beginPath();
    c.arc(885, 214, 26, .2, Math.PI - .2);
    c.strokeStyle = 'rgba(206,209,193,.55)';
    c.stroke();
    noiseOn(c, w, h, 900, .13);
  });
}

function makePosterTexture(title, body, color = '#c5b889') {
  return canvasTexture(256, 384, (c, w, h) => {
    c.fillStyle = color;
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.17)';
    c.fillRect(14, 14, w - 28, h - 28);
    c.strokeStyle = 'rgba(20,24,20,.48)';
    c.lineWidth = 3;
    c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = '#1a231e';
    c.textAlign = 'center';
    c.font = 'bold 28px "Courier New", monospace';
    c.fillText(title, w / 2, 62);
    c.font = '15px "Courier New", monospace';
    const lines = body.split('\n');
    lines.forEach((line, i) => c.fillText(line, w / 2, 110 + i * 24));
    c.strokeStyle = 'rgba(130,27,27,.55)';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(w / 2, 268, 56, 0, TAU);
    c.stroke();
    c.font = 'bold 19px "Courier New", monospace';
    c.fillStyle = 'rgba(130,27,27,.75)';
    c.fillText('MISS GRADY', w / 2, 262);
    c.fillText('IS WATCHING', w / 2, 286);
    noiseOn(c, w, h, 500, .16);
  });
}

function makeSignTexture(text, color = '#b43a32', bg = '#111814') {
  return canvasTexture(512, 160, (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,.12)';
    c.lineWidth = 8;
    c.strokeRect(12, 12, w - 24, h - 24);
    c.fillStyle = color;
    c.font = 'bold 84px "Oswald", "Arial Narrow", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, w / 2, h / 2 + 5);
  });
}

function makeClockTexture() {
  return canvasTexture(256, 256, (c, w, h) => {
    c.translate(w / 2, h / 2);
    c.fillStyle = '#ded9c6';
    c.beginPath(); c.arc(0, 0, 114, 0, TAU); c.fill();
    c.strokeStyle = '#1b1f1b'; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU;
      c.strokeStyle = '#242c26';
      c.lineWidth = i % 3 === 0 ? 6 : 3;
      c.beginPath();
      c.moveTo(Math.sin(a) * 84, -Math.cos(a) * 84);
      c.lineTo(Math.sin(a) * 99, -Math.cos(a) * 99);
      c.stroke();
    }
    c.strokeStyle = '#181d19'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(-34, -50); c.stroke();
    c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(45, 26); c.stroke();
    c.strokeStyle = '#a52424'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -78); c.stroke();
    c.beginPath(); c.arc(0, 0, 8, 0, TAU); c.fillStyle = '#1b211d'; c.fill();
    c.setTransform(1, 0, 0, 1, 0, 0);
  });
}

function makePaperTexture() {
  return canvasTexture(128, 160, (c, w, h) => {
    c.fillStyle = '#e2dcc5';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(83,78,57,.5)';
    c.lineWidth = 2;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = '#552020';
    c.font = 'bold 16px "Courier New", monospace';
    c.textAlign = 'center';
    c.fillText('DETENTION', w / 2, 32);
    c.fillStyle = 'rgba(40,46,38,.5)';
    c.font = '8px "Courier New", monospace';
    c.fillText('R A V E N W O O D  H I G H', w / 2, 48);
    for (let i = 0; i < 4; i++) {
      c.fillStyle = 'rgba(40,46,38,.25)';
      c.fillRect(19, 70 + i * 14, w - 38, 1.5);
    }
    c.fillStyle = 'rgba(137,30,30,.72)';
    c.save();
    c.translate(93, 134);
    c.rotate(-.2);
    c.strokeStyle = 'rgba(137,30,30,.72)';
    c.lineWidth = 2;
    c.strokeRect(-22, -10, 44, 20);
    c.font = 'bold 9px "Courier New" monospace';
    c.fillText('LATE', 0, 2);
    c.restore();
    noiseOn(c, w, h, 200, .14);
  });
}

function makeHandTexture() {
  return canvasTexture(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = 'rgba(77,17,17,.46)';
    c.beginPath();
    c.ellipse(128, 150, 46, 58, .1, 0, TAU);
    c.fill();
    for (let i = 0; i < 5; i++) {
      c.save();
      c.translate(83 + i * 21, 112);
      c.rotate(-.5 + i * .25);
      c.beginPath();
      c.ellipse(0, 0, 12, 55, 0, 0, TAU);
      c.fill();
      c.restore();
    }
    c.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 50; i++) {
      c.beginPath();
      c.arc(Math.random() * w, Math.random() * h, Math.random() * 4, 0, TAU);
      c.fill();
    }
  });
}


function makeMapTexture() {
  return canvasTexture(640, 360, (c, w, h) => {
    c.fillStyle = '#9ca58d'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#748b86';
    c.beginPath(); c.ellipse(145, 125, 95, 66, -.1, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(305, 255, 30, 80, .1, 0, TAU); c.fill();
    c.fillStyle = '#9b9b70';
    c.beginPath(); c.ellipse(360, 120, 85, 56, .2, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(470, 240, 76, 42, -.12, 0, TAU); c.fill();
    c.fillStyle = '#b7ad80';
    c.beginPath(); c.ellipse(488, 107, 54, 35, .1, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(40,53,46,.37)'; c.lineWidth = 2;
    for (let i = 0; i < 11; i++) {
      c.beginPath(); c.moveTo(0, i * h / 10); c.lineTo(w, i * h / 10); c.stroke();
    }
    for (let i = 0; i < 19; i++) {
      c.beginPath(); c.moveTo(i * w / 18, 0); c.lineTo(i * w / 18, h); c.stroke();
    }
    c.strokeStyle = 'rgba(55,39,26,.8)'; c.lineWidth = 12; c.strokeRect(5, 5, w - 10, h - 10);
    c.fillStyle = 'rgba(31,39,32,.76)';
    c.font = 'bold 30px "Courier New", monospace'; c.textAlign = 'center';
    c.fillText('THE WORLD', w / 2, 44);
    c.font = '15px "Courier New", monospace';
    c.fillText('MR. HOLLOWAY — GEOGRAPHY', w / 2, h - 22);
    noiseOn(c, w, h, 400, .12);
  });
}

function makeAlphabetTexture() {
  return canvasTexture(1024, 96, (c, w, h) => {
    c.fillStyle = '#ded6b6'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(55,63,45,.3)'; c.lineWidth = 3; c.strokeRect(7, 7, w - 14, h - 14);
    const text = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z';
    c.fillStyle = '#2e3d32';
    c.font = 'bold 41px "Courier New", monospace';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, w / 2, h / 2 + 2, w - 35);
    noiseOn(c, w, h, 240, .1);
  });
}

function makeRulesTexture() {
  return canvasTexture(320, 440, (c, w, h) => {
    c.fillStyle = '#c8bd9b'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(34,41,32,.6)'; c.lineWidth = 5; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = '#263229'; c.textAlign = 'center';
    c.font = 'bold 31px "Courier New", monospace';
    c.fillText('CLASSROOM', w / 2, 76);
    c.fillText('RULES', w / 2, 113);
    c.font = '19px "Courier New", monospace';
    ['1. SIT DOWN', '2. STAY QUIET', '3. NO RUNNING', '4. NO QUESTIONS', '5. NEVER LEAVE', '   AFTER DARK'].forEach((line, i) => c.fillText(line, w / 2, 175 + i * 35));
    c.strokeStyle = 'rgba(127,33,28,.65)'; c.lineWidth = 4;
    c.beginPath(); c.arc(w / 2, 370, 38, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(127,33,28,.75)';
    c.font = 'bold 13px "Courier New", monospace';
    c.fillText('APPROVED', w / 2, 365);
    c.fillText('M. GRADY', w / 2, 383);
    noiseOn(c, w, h, 300, .13);
  });
}


function makeBannerTexture() {
  return canvasTexture(1024, 320, (c, w, h) => {
    c.fillStyle = '#263a31'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(203,190,143,.6)'; c.lineWidth = 6; c.strokeRect(15, 15, w - 30, h - 30);
    c.strokeStyle = 'rgba(203,190,143,.24)'; c.lineWidth = 2; c.strokeRect(27, 27, w - 54, h - 54);
    c.fillStyle = '#d0c69f'; c.textAlign = 'center';
    c.font = 'bold 89px "Oswald", "Arial Narrow", sans-serif';
    c.fillText('RAVENWOOD HIGH', w / 2, 146);
    c.font = '25px "Courier New", monospace';
    c.fillStyle = 'rgba(214,203,166,.66)';
    c.fillText('HOME OF THE RAVENS  •  EST. 1923', w / 2, 198);
    // raven silhouette
    c.save();
    c.translate(w / 2, 257);
    c.fillStyle = 'rgba(216,205,170,.63)';
    c.beginPath();
    c.moveTo(-58, 8); c.quadraticCurveTo(-25, -20, 0, 0);
    c.quadraticCurveTo(25, -20, 58, 8);
    c.quadraticCurveTo(21, 2, 9, 15); c.lineTo(18, 33); c.lineTo(0, 22);
    c.lineTo(-18, 33); c.lineTo(-9, 15); c.quadraticCurveTo(-21, 2, -58, 8);
    c.fill();
    c.restore();
    noiseOn(c, w, h, 500, .14);
  });
}

export function createWorld(scene) {
  const colliders = [];
  const wallColliders = [];
  const lights = [];
  const slipMeshes = [];
  const items = [];
  const root = new THREE.Group();
  scene.add(root);

  const floorTex = makeFloorTexture();
  const wallTex = makeWallTexture();
  const woodTex = makeWoodTexture();
  const paperTex = makePaperTexture();

  const matFloor = surface({ map: floorTex, color: 0x8a9488, roughness: .94, metalness: .02 });
  const matUpperWall = surface({ map: wallTex, color: 0x9da38d, roughness: .95 });
  const matLowerWall = surface({ color: 0x34443c, roughness: .92 });
  const matWood = surface({ map: woodTex, color: 0x9b7a55, roughness: .78 });
  const matDarkWood = surface({ map: woodTex, color: 0x5b3b27, roughness: .85 });
  const matMetal = surface({ color: 0x58645e, roughness: .58, metalness: .55 });
  const matDarkMetal = surface({ color: 0x252f2b, roughness: .66, metalness: .35 });
  const matBlack = surface({ color: 0x0b0e0d, roughness: .94 });
  const matPaper = surface({ map: paperTex, color: 0xdcd5bd, roughness: .92 });
  const matChalk = surface({ map: makeChalkTexture(), roughness: 1 });
  const matCeiling = surface({ color: 0x272d28, roughness: .98 });

  // Floor + ceiling
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 26), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 0);
  floor.receiveShadow = true;
  root.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(44, 26), matCeiling);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.38;
  root.add(ceiling);

  function box(w, h, d, mat, x, y, z, parent = root) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function addCollider(cx, cz, w, d, tag = 'prop') {
    const c = { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, tag };
    colliders.push(c);
    if (tag === 'wall' || tag === 'tall') wallColliders.push(c);
    return c;
  }

  function wallBox(cx, cz, w, d, h = 3.4) {
    box(w, h, d, matUpperWall, cx, h / 2, cz);
    box(w, 1.02, d + .035, matLowerWall, cx, .51, cz);
    box(w + .035, .08, d + .035, matDarkMetal, cx, 1.04, cz);
    // baseboard
    box(w + .02, .12, d + .04, matDarkWood, cx, .06, cz);
    addCollider(cx, cz, w, d, 'wall');
  }

  function wallX(x1, x2, z, thickness = .34) {
    wallBox((x1 + x2) / 2, z, x2 - x1, thickness);
  }
  function wallZ(z1, z2, x, thickness = .34) {
    wallBox(x, (z1 + z2) / 2, thickness, z2 - z1);
  }

  // Outer shell
  wallX(-22, 22, -13);
  wallX(-22, 22, 13);
  wallZ(-13, 13, -22);
  // East wall with exit gap
  wallZ(-13, -1.45, 22);
  wallZ(1.45, 13, 22);

  // Corridor walls with door gaps
  wallX(-22, -16.55, -2.72);
  wallX(-13.85, 4.35, -2.72);
  wallX(7.15, 22, -2.72);
  wallX(-22, -16.55, 2.72);
  wallX(-13.85, 8.35, 2.72);
  wallX(11.15, 22, 2.72);

  // Room dividers
  wallZ(-13, -2.72, -1);
  wallZ(2.72, 13, -5);

  function doorway(x, z, rotation = 0, width = 2.7) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotation;
    const trim = matDarkWood;
    box(.16, 2.66, .46, trim, -width / 2, 1.33, 0, g);
    box(.16, 2.66, .46, trim, width / 2, 1.33, 0, g);
    box(width + .32, .18, .46, trim, 0, 2.64, 0, g);
    box(.11, 2.43, .05, matUpperWall, -width / 2 + .16, 1.21, 0, g);
    box(.11, 2.43, .05, matUpperWall, width / 2 - .16, 1.21, 0, g);
    root.add(g);
    return g;
  }

  doorway(-15.2, -2.72, 0);
  doorway(5.75, -2.72, 0);
  doorway(-15.2, 2.72, 0);
  doorway(9.75, 2.72, 0);

  // Chalkboards
  function chalkboard(x, z, width = 7.5, rotation = 0) {
    const group = new THREE.Group();
    group.position.set(x, 1.94, z);
    group.rotation.y = rotation;
    box(width + .25, 2.45, .11, matDarkWood, 0, 0, 0, group);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(width, 2.08), matChalk);
    board.position.z = .062;
    group.add(board);
    box(width + .45, .09, .22, matDarkWood, 0, -1.27, .05, group);
    const chalk = box(.09, .05, .03, surface({ color: 0xe2e0cf, roughness: 1 }), width * .26, -1.19, .11, group);
    chalk.rotation.z = .08;
    root.add(group);
    return group;
  }
  chalkboard(-11, -12.78, 8.2);
  chalkboard(15, -12.78, 5.6);
  chalkboard(-11, 12.78, 6.0, Math.PI);

  // Windows on west wall, moonlit
  const moonMat = surface({ color: 0x8fa6ad, emissive: 0x526d7a, emissiveIntensity: .85, roughness: .35 });
  function windowPanel(z) {
    const g = new THREE.Group();
    g.position.set(-21.78, 2.04, z);
    g.rotation.y = Math.PI / 2;
    box(2.3, 1.75, .06, moonMat, 0, 0, 0, g);
    for (let i = -1; i <= 1; i++) box(.065, 1.8, .13, matDarkMetal, i * .76, 0, .02, g);
    box(2.42, .08, .14, matDarkMetal, 0, .9, .02, g);
    box(2.42, .1, .16, matDarkWood, 0, -.92, .02, g);
    box(2.5, .1, .15, matDarkWood, 0, .96, .02, g);
    root.add(g);
  }
  windowPanel(-9.4);
  windowPanel(-6.3);

  // ========== CLASSROOM A ==========
  const deskMatBook = surface({ color: 0x6c3227, roughness: .88 });
  const deskMatNotebook = surface({ color: 0xc3b789, roughness: 1 });
  function schoolDesk(x, z, rot = 0, tipped = false) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    const top = box(1.35, .09, .7, matWood, 0, .76, 0, g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      box(.07, .73, .07, matMetal, sx * .58, .37, sz * .26, g);
    }
    box(.5, .025, .32, deskMatNotebook, -.1, .815, .02, g).rotation.y = .12;
    box(.24, .03, .17, deskMatBook, .38, .82, -.12, g).rotation.z = -.05;
    const chair = new THREE.Group();
    chair.position.set(0, 0, .72);
    box(.48, .075, .45, matWood, 0, .49, 0, chair);
    box(.46, .55, .07, matWood, 0, .8, .23, chair);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.055, .49, .055, matMetal, sx * .19, .245, sz * .16, chair);
    g.add(chair);
    if (tipped) {
      g.rotation.z = Math.PI * .42;
      g.position.y = .28;
    }
    root.add(g);
    addCollider(x, z + (tipped ? 0 : .25), 1.55, 1.45, 'prop');
    return g;
  }

  schoolDesk(-17, -6.4, .04);
  schoolDesk(-17, -9.1, -.03);
  schoolDesk(-17, -11.35, .05);
  schoolDesk(-9.6, -6.4, -.07);
  schoolDesk(-9.6, -9.1, .02);
  schoolDesk(-9.6, -11.35, .04);
  schoolDesk(2.8, -9.8, .5, true);

  // Teacher's desk and chair
  const teacherDesk = new THREE.Group();
  teacherDesk.position.set(-3.9, 0, -10.55);
  teacherDesk.rotation.y = .05;
  box(2.3, .12, 1.02, matDarkWood, 0, .82, 0, teacherDesk);
  box(2.1, .8, .86, matDarkWood, 0, .41, 0, teacherDesk);
  box(1.7, .42, .04, matWood, 0, .45, -.45, teacherDesk);
  box(.17, .08, .04, matMetal, 0, .58, -.48, teacherDesk);
  box(.17, .08, .04, matMetal, 0, .42, -.48, teacherDesk);
  box(.36, .03, .27, deskMatNotebook, -.45, .9, .06, teacherDesk).rotation.y = -.12;
  // apple
  const apple = new THREE.Mesh(new THREE.SphereGeometry(.11, 12, 10), surface({ color: 0x74221f, roughness: .55 }));
  apple.scale.y = .86; apple.position.set(.57, .93, .12); teacherDesk.add(apple);
  box(.02, .1, .02, matDarkWood, .57, 1.02, .12, teacherDesk);
  root.add(teacherDesk);
  addCollider(-3.9, -10.55, 2.5, 1.2, 'prop');
  // Chair
  const tchair = new THREE.Group();
  tchair.position.set(-3.9, 0, -9.35);
  box(.58, .09, .55, matDarkWood, 0, .52, 0, tchair);
  box(.56, .85, .08, matDarkWood, 0, .95, .27, tchair);
  box(.08, .5, .08, matMetal, -.24, .25, .2, tchair);
  box(.08, .5, .08, matMetal, .24, .25, .2, tchair);
  box(.08, .25, .08, matMetal, 0, .13, -.2, tchair);
  root.add(tchair);
  addCollider(-3.9, -9.35, .72, .75, 'prop');

  // Bookshelf
  function bookshelf(x, z, rot = 0, w = 1.8) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
    box(w, 2.4, .44, matDarkWood, 0, 1.2, 0, g);
    box(w - .16, 2.2, .05, matBlack, 0, 1.22, .2, g);
    for (let s = 0; s < 4; s++) {
      box(w - .1, .07, .4, matWood, 0, .38 + s * .55, .02, g);
      let bx = -w / 2 + .14;
      for (let i = 0; i < 7; i++) {
        const bw = .07 + Math.random() * .06;
        const bh = .32 + Math.random() * .19;
        const cols = [0x7c2f2b, 0x2c4850, 0x776d35, 0x3d4d38, 0x563c5d, 0x9b8750];
        box(bw, bh, .27, surface({ color: cols[(i + s) % cols.length], roughness: .9 }), bx, .42 + s * .55 + bh / 2, .08, g);
        bx += bw + .015;
      }
    }
    root.add(g);
    addCollider(x, z, Math.abs(Math.cos(rot)) * w + .5, Math.abs(Math.sin(rot)) * w + .5, 'tall');
  }
  bookshelf(-21.35, -7.8, Math.PI / 2, 2.1);
  bookshelf(-21.35, -5.3, Math.PI / 2, 1.4);

  // Classroom A clutter
  const globe = new THREE.Group();
  globe.position.set(-19.8, 0, -11.4);
  box(.8, .08, .8, matDarkWood, 0, .8, 0, globe);
  box(.09, .8, .09, matMetal, 0, .4, 0, globe);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(.38, 20, 14), surface({ color: 0x476d6f, roughness: .7 }));
  sphere.position.y = 1.24; globe.add(sphere);
  root.add(globe);
  addCollider(-19.8, -11.4, .9, .9, 'prop');

  // Floor papers and handprint
  const paperMat = surface({ map: paperTex, color: 0xbcb398, roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < 16; i++) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(.28 + Math.random() * .3, .4 + Math.random() * .28), paperMat);
    p.rotation.x = -Math.PI / 2;
    p.rotation.z = Math.random() * TAU;
    p.position.set(-20 + Math.random() * 16, .012, -12 + Math.random() * 8);
    root.add(p);
  }
  const handMat = new THREE.MeshBasicMaterial({ map: makeHandTexture(), transparent: true, opacity: .7, depthWrite: false });
  const hand = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), handMat);
  hand.rotation.x = -Math.PI / 2;
  hand.rotation.z = -.7;
  hand.position.set(-2.2, .018, -6.1);
  root.add(hand);

  // Geography map and classroom rules on the interior wall
  const worldMap = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 1.86), surface({ map: makeMapTexture(), roughness: .94 }));
  worldMap.position.set(-1.19, 2.03, -7.9);
  worldMap.rotation.y = -Math.PI / 2;
  root.add(worldMap);
  const rulesPoster = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.62), surface({ map: makeRulesTexture(), roughness: .94 }));
  rulesPoster.position.set(-1.19, 2.04, -5.6);
  rulesPoster.rotation.y = -Math.PI / 2;
  root.add(rulesPoster);
  const alphabet = new THREE.Mesh(new THREE.PlaneGeometry(8.15, .32), surface({ map: makeAlphabetTexture(), roughness: .9 }));
  alphabet.position.set(-11, 3.24, -12.74);
  root.add(alphabet);

  // Cubby unit under the map
  const cubby = new THREE.Group(); cubby.position.set(-1.55, 0, -8.1);
  box(1.42, 1.55, .55, matDarkWood, 0, .78, 0, cubby);
  for (let r = 0; r < 3; r++) for (let cci = 0; cci < 3; cci++) {
    box(.38, .4, .05, matBlack, -.45 + cci * .44, .45 + r * .44, -.3, cubby);
  }
  box(1.5, .07, .62, matDarkWood, 0, 1.58, 0, cubby);
  // a few folders and a skull toy
  box(.28, .32, .18, surface({ color: 0x743a2f, roughness: .95 }), -.44, .66, -.22, cubby).rotation.z = .1;
  const cubbySkull = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), surface({ color: 0xd3ccb2, roughness: .9 }));
  cubbySkull.position.set(.43, 1.1, -.22); cubby.add(cubbySkull);
  root.add(cubby);
  addCollider(-1.55, -8.1, 1.5, .66, 'tall');

  // Fire extinguisher and bin
  const extinguisher = new THREE.Group(); extinguisher.position.set(-20.9, 0, -4.2);
  box(.22, .55, .22, surface({ color: 0x8b2a24, roughness: .55 }), 0, .3, 0, extinguisher);
  box(.08, .16, .08, matBlack, 0, .64, 0, extinguisher);
  box(.18, .05, .06, matBlack, .06, .72, .02, extinguisher);
  root.add(extinguisher);
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, .58, 12), surface({ color: 0x334238, roughness: .8 }));
  bin.position.set(-2.0, .29, -4.0); root.add(bin);

  // Clock
  const clock = new THREE.Group();
  clock.position.set(.1, 2.63, -12.76);
  const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .08, 24), matDarkMetal);
  clockRim.rotation.x = Math.PI / 2;
  clock.add(clockRim);
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(.28, 24), surface({ map: makeClockTexture(), roughness: .8 }));
  clockFace.position.z = .05;
  clock.add(clockFace);
  root.add(clock);

  // ========== SCIENCE LAB ==========
  const matGlass = surface({ color: 0x9fc8c2, transparent: true, opacity: .32, roughness: .15, metalness: .1 });
  const chemColors = [0x7fcac5, 0xd9b24e, 0xa64b48, 0x6a9c4f, 0xc3c6b6];
  function labBench(x, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
    box(2.7, .08, .9, matWood, 0, .88, 0, g);
    box(2.45, .76, .72, matBlack, 0, .4, 0, g);
    for (let i = 0; i < 5; i++) {
      const cx = -1 + i * .48;
      box(.08, .26, .08, matGlass, cx, 1.08, -.2, g);
      const fluid = box(.06, .13, .06, surface({ color: chemColors[i], emissive: chemColors[i], emissiveIntensity: .25, transparent: true, opacity: .8 }), cx, 1.02, -.2, g);
      fluid.scale.set(1, 1, 1);
      box(.09, .02, .09, matGlass, cx, 1.22, -.2, g);
    }
    // microscope
    box(.2, .03, .16, matMetal, .65, .94, .1, g);
    box(.04, .33, .04, matMetal, .65, 1.08, .11, g);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(.055, .04, .27, 10), matDarkMetal);
    lens.rotation.z = .65; lens.position.set(.59, 1.26, .11); g.add(lens);
    root.add(g);
    addCollider(x, z, rot ? .95 : 2.85, rot ? 2.85 : .95, 'prop');
  }
  labBench(3.5, -6.6);
  labBench(9.6, -6.6);
  labBench(15.7, -6.6);
  labBench(3.5, -10.1);
  labBench(9.6, -10.1);

  // Lab teacher desk with slip
  const labDesk = new THREE.Group();
  labDesk.position.set(16.2, 0, -10.8);
  box(1.9, .09, .85, matDarkWood, 0, .86, 0, labDesk);
  box(1.7, .78, .68, matBlack, 0, .39, 0, labDesk);
  box(.36, .04, .28, deskMatNotebook, -.3, .94, .1, labDesk).rotation.y = .2;
  // skull on desk
  const skull = new THREE.Group();
  skull.position.set(.36, 1.05, .05);
  const skullMesh = new THREE.Mesh(new THREE.SphereGeometry(.17, 14, 10), surface({ color: 0xd5cfb6, roughness: 1 }));
  skullMesh.scale.set(.86, 1, .9);
  skull.add(skullMesh);
  box(.17, .1, .16, surface({ color: 0xbfb69a, roughness: 1 }), 0, -.13, .06, skull);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.048, 8, 6), matBlack);
    eye.position.set(sx * .07, .02, .135); skull.add(eye);
  }
  labDesk.add(skull);
  root.add(labDesk);
  addCollider(16.2, -10.8, 2.05, 1.0, 'prop');

  // Skeleton on a stand
  const skeletonMat = surface({ color: 0xc9c3a8, roughness: .9 });
  const skeleton = new THREE.Group();
  skeleton.position.set(19.6, 0, -11.4);
  skeleton.rotation.y = -.4;
  box(.06, 1.45, .06, matMetal, 0, .72, 0, skeleton);
  box(.5, .06, .4, matMetal, 0, .03, 0, skeleton);
  const skully = new THREE.Mesh(new THREE.SphereGeometry(.21, 14, 10), skeletonMat);
  skully.position.y = 2.03; skully.scale.set(.84, 1, .9); skeleton.add(skully);
  box(.18, .16, .18, skeletonMat, 0, 1.8, 0, skeleton);
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(.25 - i * .018, .022, 5, 16, Math.PI), skeletonMat);
    rib.rotation.x = Math.PI / 2; rib.rotation.z = Math.PI;
    rib.position.set(0, 1.63 - i * .13, 0); skeleton.add(rib);
  }
  box(.055, .72, .055, skeletonMat, 0, 1.3, 0, skeleton);
  box(.055, .52, .055, skeletonMat, -.27, 1.43, 0, skeleton).rotation.z = -.18;
  box(.055, .52, .055, skeletonMat, .27, 1.43, 0, skeleton).rotation.z = .18;
  root.add(skeleton);
  addCollider(19.6, -11.4, .8, .8, 'prop');

  // Science poster
  const poster1 = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.85), surface({ map: makePosterTexture('LAB RULES', '1. GOGGLES ON\n2. NO SCREAMING\n3. NEVER STAY\n   AFTER DARK', '#a9af8d'), roughness: .9 }));
  poster1.position.set(1.4, 2.05, -12.76);
  root.add(poster1);

  // ========== MUSIC ROOM ==========
  const piano = new THREE.Group();
  piano.position.set(-18.4, 0, 9.7);
  piano.rotation.y = -.06;
  box(3.1, 1.16, 1.12, surface({ color: 0x141816, roughness: .38, metalness: .1 }), 0, .62, 0, piano);
  box(3.05, .07, .4, surface({ color: 0xd8d3b9, roughness: .5 }), 0, .93, .62, piano);
  for (let i = 0; i < 16; i++) box(.13, .08, .33, i % 7 === 2 || i % 7 === 6 ? matBlack : surface({ color: 0xd6d3c3, roughness: .6 }), -1.36 + i * .18, .99, .64, piano);
  box(1.55, .13, .85, matDarkWood, 0, .55, 1.1, piano);
  box(.1, .6, .1, matBlack, -.29, .27, 1.06, piano);
  box(.1, .6, .1, matBlack, .29, .27, 1.06, piano);
  // music sheet
  box(.46, .02, .33, matPaper, -.6, .99, -.28, piano).rotation.y = .06;
  root.add(piano);
  addCollider(-18.4, 9.7, 3.25, 2.25, 'prop');

  function musicStand(x, z, r) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r;
    box(.06, 1.45, .06, matMetal, 0, .72, 0, g);
    box(.5, .02, .34, matMetal, 0, 1.42, 0, g).rotation.x = -.4;
    box(.43, .01, .27, matPaper, 0, 1.43, .01, g).rotation.x = -.4;
    box(.45, .06, .32, matMetal, 0, .03, 0, g);
    root.add(g);
    addCollider(x, z, .55, .55, 'prop');
  }
  musicStand(-12.5, 7.3, .9);
  musicStand(-9.5, 9.8, -.7);
  musicStand(-13.8, 11.1, 2.1);

  // Stacked chairs
  const chairs = new THREE.Group();
  chairs.position.set(-7.2, 0, 11.8);
  for (let i = 0; i < 4; i++) {
    box(1.15, .06, .5, matWood, 0, .14 + i * .15, 0, chairs);
    box(1.1, .5, .06, matWood, 0, .39 + i * .15, .22, chairs);
    for (const sx of [-1, 1]) box(.055, .14, .055, matMetal, sx * .47, .07 + i * .15, -.2, chairs);
  }
  root.add(chairs);
  addCollider(-7.2, 11.8, 1.3, .72, 'prop');

  // ========== LOUNGE ==========
  function sofa(x, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
    const fabric = surface({ color: 0x4b3b32, roughness: 1 });
    box(2.35, .38, .85, fabric, 0, .45, 0, g);
    box(2.35, .78, .26, fabric, 0, .86, .38, g);
    box(.22, .58, .86, fabric, -1.19, .68, 0, g);
    box(.22, .58, .86, fabric, 1.19, .68, 0, g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.1, .25, .1, matDarkWood, sx * 1.01, .12, sz * .3, g);
    root.add(g);
    addCollider(x, z, rot ? 1.05 : 2.55, rot ? 2.55 : 1.05, 'prop');
  }
  sofa(7.1, 10.9, 0);
  const coffee = new THREE.Group(); coffee.position.set(7.1, 0, 8.4);
  box(1.5, .08, .78, matWood, 0, .44, 0, coffee);
  for (const sx of [-1, 1]) box(.08, .42, .08, matDarkWood, sx * .62, .21, 0, coffee);
  box(.18, .23, .18, surface({ color: 0xbbb49a, roughness: .8 }), -.2, .6, 0, coffee);
  root.add(coffee);
  addCollider(7.1, 8.4, 1.65, .9, 'prop');

  // Kitchen cabinets
  const counter = new THREE.Group(); counter.position.set(18.3, 0, 11.6);
  box(5.2, .9, 1.1, matDarkWood, 0, .45, 0, counter);
  box(5.3, .07, 1.18, surface({ color: 0x9c9988, roughness: .32 }), 0, .93, 0, counter);
  for (let i = 0; i < 3; i++) box(.06, .38, .02, matMetal, -1.4 + i * 1.4, .55, -.56, counter);
  const kettle = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .3, 12), matMetal); kettle.position.set(-1.4, 1.12, 0); counter.add(kettle);
  const fridge = box(1.0, 1.95, .88, surface({ color: 0x9fa59a, roughness: .6, metalness: .2 }), 20.8, .975, 9.5);
  box(.04, .7, .03, matMetal, 20.25, 1.16, 8.98);
  root.add(counter);
  addCollider(18.3, 11.6, 5.4, 1.25, 'prop');
  addCollider(20.8, 9.5, 1.1, 1.0, 'prop');

  // Vending machine
  const vend = new THREE.Group(); vend.position.set(20.55, 0, 5.4);
  box(1.45, 2.05, .82, surface({ color: 0x202923, roughness: .5, metalness: .3 }), 0, 1.02, 0, vend);
  const vendGlass = box(1.15, 1.34, .04, surface({ color: 0x6b9483, emissive: 0x36574a, emissiveIntensity: .7, transparent: true, opacity: .62, roughness: .2 }), 0, 1.22, -.43, vend);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) box(.13, .18, .06, surface({ color: [0x80352e, 0xc39f4a, 0x4c6b4b][r], roughness: .5 }), -.42 + i * .29, .76 + r * .38, -.5, vend);
  box(.72, .22, .12, matBlack, 0, .35, -.43, vend);
  root.add(vend);
  addCollider(20.55, 5.4, 1.55, .95, 'tall');

  // Staff room table
  const table = new THREE.Group(); table.position.set(2.2, 0, 8.9);
  box(2.2, .1, 1.05, matWood, 0, .78, 0, table);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.08, .76, .08, matMetal, sx * .9, .38, sz * .38, table);
  box(.3, .02, .22, matPaper, -.2, .84, .12, table).rotation.y = -.15;
  root.add(table);
  addCollider(2.2, 8.9, 2.35, 1.2, 'prop');

  // Slip cabinet
  const cabinet = new THREE.Group(); cabinet.position.set(16.9, 0, 11.1);
  box(1.9, 1.55, .65, matDarkWood, 0, .78, 0, cabinet);
  for (let i = 0; i < 4; i++) box(.38, .22, .02, matMetal, -.66 + i * .44, 1.12, -.34, cabinet);
  for (let i = 0; i < 4; i++) box(.38, .42, .02, matMetal, -.66 + i * .44, .62, -.34, cabinet);
  box(.26, .4, .02, matPaper, .42, .62, -.355, cabinet).rotation.z = -.1;
  root.add(cabinet);
  addCollider(16.9, 11.1, 2.05, .8, 'prop');

  // ========== CORRIDOR ==========
  // Locker banks
  const lockerMat = surface({ color: 0x41544c, roughness: .55, metalness: .35 });
  const lockerDark = surface({ color: 0x263630, roughness: .6, metalness: .3 });
  function lockerBank(x, count, z, facing = 1) {
    const total = count * .66;
    const g = new THREE.Group();
    g.position.set(x - total / 2 + .33, 0, z);
    for (let i = 0; i < count; i++) {
      const lx = i * .66;
      box(.63, 2.25, .46, lockerMat, lx, 1.125, 0, g);
      box(.52, 2.05, .02, lockerDark, lx, 1.12, .24 * facing, g);
      for (let v = 0; v < 3; v++) box(.31, .025, .02, matBlack, lx, 1.95 - v * .075, .252 * facing, g);
      box(.055, .12, .035, matMetal, lx + .22, 1.14, .265 * facing, g);
      box(.22, .055, .012, matPaper, lx, 1.72, .262 * facing, g);
    }
    root.add(g);
    addCollider(x, z, total, .55, 'tall');
    return { x, z, total, facing };
  }
  const lockers1 = lockerBank(-8.8, 7, -2.42, 1);
  const lockers2 = lockerBank(15.7, 5, -2.42, 1);
  const lockers3 = lockerBank(-2.7, 4, 2.42, -1);

  // Bulletin board with creepy notes
  const boardTex = canvasTexture(512, 320, (c, w, h) => {
    c.fillStyle = '#68553c'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#3b2c1d'; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12);
    const colors = ['#d6cba7', '#c9bd97', '#d8d0b2'];
    for (let i = 0; i < 8; i++) {
      c.save();
      c.translate(40 + Math.random() * (w - 120), 38 + Math.random() * (h - 120));
      c.rotate((Math.random() - .5) * .3);
      c.fillStyle = colors[i % colors.length];
      c.fillRect(0, 0, 72 + Math.random() * 45, 58 + Math.random() * 35);
      c.fillStyle = 'rgba(35,38,30,.45)';
      for (let k = 0; k < 4; k++) c.fillRect(10, 16 + k * 9, 42 + Math.random() * 20, 2);
      c.fillStyle = 'rgba(136,25,25,.75)';
      c.beginPath(); c.arc(48, 18, 5, 0, TAU); c.fill();
      c.restore();
    }
  });
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 2.1), surface({ map: boardTex, roughness: .95 }));
  board.position.set(-1.2, 1.95, -2.53);
  board.rotation.y = Math.PI;
  root.add(board);

  // Trophy case, south wall
  const caseG = new THREE.Group(); caseG.position.set(4.3, 0, 2.38);
  box(3.8, .16, .55, matDarkWood, 0, 1.48, 0, caseG);
  box(3.8, .16, .55, matDarkWood, 0, .3, 0, caseG);
  for (const sx of [-1, 1]) box(.16, 1.34, .55, matDarkWood, sx * 1.82, .85, 0, caseG);
  box(3.5, 1.04, .05, surface({ color: 0x8ba09a, transparent: true, opacity: .22, roughness: .15 }), 0, .88, -.18, caseG);
  for (let i = 0; i < 3; i++) {
    const trophy = new THREE.Mesh(new THREE.CylinderGeometry(.09, .13, .42, 8), surface({ color: 0xb89948, metalness: .75, roughness: .28 }));
    trophy.position.set(-1.05 + i * 1.05, .72, 0); caseG.add(trophy);
    box(.3, .07, .3, matDarkWood, -1.05 + i * 1.05, .46, 0, caseG);
  }
  root.add(caseG);
  addCollider(4.3, 2.38, 3.9, .7, 'tall');

  // Bench
  const bench = new THREE.Group(); bench.position.set(-11.8, 0, 1.65);
  box(2.4, .09, .48, matWood, 0, .46, 0, bench);
  box(.1, .46, .45, matMetal, -.95, .23, 0, bench);
  box(.1, .46, .45, matMetal, .95, .23, 0, bench);
  box(2.3, .06, .07, matMetal, 0, .08, 0, bench);
  root.add(bench);
  addCollider(-11.8, 1.65, 2.55, .62, 'prop');

  // Wet floor sign and bucket
  const wet = new THREE.Group(); wet.position.set(18.7, 0, 1.8); wet.rotation.y = -.35;
  const yellow = surface({ color: 0xbfa53b, roughness: .8 });
  box(.45, .8, .04, yellow, 0, .45, -.1, wet).rotation.x = .25;
  box(.45, .8, .04, yellow, 0, .45, .1, wet).rotation.x = -.25;
  box(.05, .8, .05, yellow, 0, .45, 0, wet);
  root.add(wet);
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, .38, 12), surface({ color: 0x4e5b51, roughness: .5, metalness: .2 }));
  bucket.position.set(19.5, .19, 2.1); root.add(bucket);
  // mop
  box(.04, 1.5, .04, matWood, 19.6, .82, 2.1);
  box(.3, .2, .12, surface({ color: 0x716c56, roughness: 1 }), 19.6, .13, 2.1);

  // Posters on corridor wall
  const poster2 = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.55), surface({ map: makePosterTexture('QUIET PLEASE', 'AFTER 3 PM\nNO RUNNING\nNO TALKING\nNO SCREAMING', '#c4b68f'), roughness: .9 }));
  poster2.position.set(1.9, 2.0, 2.52);
  poster2.rotation.y = Math.PI;
  root.add(poster2);
  const poster3 = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.55), surface({ map: makePosterTexture('MISSING', 'TOMMY REID\nAGE 12\nLAST SEEN IN\nCLASSROOM 13', '#b7ad8c'), roughness: .9 }));
  poster3.position.set(-12.7, 2.0, 2.52);
  poster3.rotation.y = Math.PI;
  root.add(poster3);

  // Big school banner opposite the lockers
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 1.59), surface({ map: makeBannerTexture(), roughness: .94 }));
  banner.position.set(-7.8, 2.07, 2.53);
  banner.rotation.y = Math.PI;
  root.add(banner);
  for (const bx of [-10.12, -5.48]) {
    const rod = box(.1, 1.8, .08, matDarkWood, bx, 2.07, 2.5);
  }

  // Exit door assembly
  const exitGroup = new THREE.Group();
  exitGroup.position.set(21.68, 0, 0);
  const doorMat = surface({ color: 0x47362b, map: woodTex, roughness: .7 });
  for (const z of [-.72, .72]) {
    box(.13, 2.56, 1.34, doorMat, 0, 1.28, z, exitGroup);
    box(.04, 1.9, .08, matMetal, -.08, 1.2, z + (z < 0 ? .45 : -.45), exitGroup);
    const kick = box(.15, .32, 1.31, matMetal, -.02, .18, z, exitGroup);
  }
  box(.2, 3.0, .2, matDarkWood, 0, 1.5, -1.5, exitGroup);
  box(.2, 3.0, .2, matDarkWood, 0, 1.5, 1.5, exitGroup);
  box(.2, .2, 3.2, matDarkWood, 0, 2.98, 0, exitGroup);
  root.add(exitGroup);

  const exitSignLockedTex = makeSignTexture('EXIT', '#bf3b31', '#101714');
  const exitSignUnlockedTex = makeSignTexture('EXIT', '#d7f18d', '#142116');
  const exitSignMat = surface({ map: exitSignLockedTex, emissive: 0x7a1a13, emissiveIntensity: .7, roughness: .6 });
  const exitSign = new THREE.Mesh(new THREE.PlaneGeometry(1.65, .52), exitSignMat);
  exitSign.position.set(21.48, 3.0, 0);
  exitSign.userData.noMerge = true;
  exitSign.rotation.y = -Math.PI / 2;
  root.add(exitSign);
  const exitGlow = new THREE.PointLight(0xb33124, 0, 1, 2);
  exitGlow.position.set(20.2, 2.6, 0);

  // Chained padlock on exit door for locked state
  const chainMat = surface({ color: 0x8a8c7d, metalness: .75, roughness: .42 });
  const lock = new THREE.Group(); lock.position.set(21.52, 1.3, 0);
  for (let i = 0; i < 5; i++) {
    const link = new THREE.Mesh(new THREE.TorusGeometry(.11, .025, 5, 8), chainMat);
    link.rotation.z = i % 2 ? 0 : Math.PI / 2;
    link.position.set(0, 0, -.44 + i * .22);
    lock.add(link);
  }
  const padlock = box(.32, .4, .16, surface({ color: 0x99893c, metalness: .6, roughness: .4 }), 0, -.1, .02, lock);
  box(.16, .15, .05, matBlack, 0, .06, .1, lock);
  lock.userData.noMerge = true;
  root.add(lock);

  // Ceiling fixtures + lights
  function ceilingLight(x, z, color = 0xd9e4cb, power = 16, flicker = 0) {
    const fixture = new THREE.Group();
    fixture.position.set(x, 3.3, z);
    box(2.3, .09, .42, matDarkMetal, 0, 0, 0, fixture);
    const panel = box(2.05, .025, .27, surface({ color: 0xe8e9d2, emissive: color, emissiveIntensity: 1.15, roughness: .45 }), 0, -.06, 0, fixture);
    panel.userData.noMerge = true;
    root.add(fixture);
    const light = new THREE.PointLight(color, power, 11, 2);
    light.position.set(x, 2.98, z);
    root.add(light);
    lights.push({ light, panel, base: power, flicker, phase: Math.random() * 100 });
    return light;
  }
  ceilingLight(-11, -8.2, 0xdbe1c2, 20, .14);
  ceilingLight(10.5, -8.2, 0xcfdfc2, 18, 0);
  ceilingLight(-11.5, 7.9, 0xd6d9bc, 18, .2);
  ceilingLight(9.7, 7.9, 0xe0d6b6, 18, 0);
  ceilingLight(-8, 0, 0xbfd0b9, 16, .55);
  ceilingLight(4.4, 0, 0xcbd8ba, 16, 0);
  ceilingLight(16.2, 0, 0xd2dcc2, 18, .04);

  // Extra directional fill from the moon
  const moon = new THREE.DirectionalLight(0x7895a2, 1.25);
  moon.position.set(-15, 8, -5);
  root.add(moon);

  // ========== SLIPS ==========
  const glowTex = canvasTexture(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(238,224,151,.9)');
    g.addColorStop(.3, 'rgba(208,188,92,.36)');
    g.addColorStop(1, 'rgba(160,130,30,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });

  function createSlip(id, x, y, z, quote) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const paper = new THREE.Mesh(new THREE.BoxGeometry(.36, .48, .012), surface({ map: paperTex, color: 0xe6dfc0, emissive: 0x514a28, emissiveIntensity: .35, roughness: .8 }));
    paper.rotation.x = -.1;
    g.add(paper);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffe08a, transparent: true, opacity: .62, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.set(2.15, 2.15, 1);
    glow.position.z = -.04;
    g.add(glow);
    // red thread ribbon
    box(.05, .35, .005, surface({ color: 0x7e1b1b, roughness: .8 }), 0, .12, .01, g);
    g.userData.noMerge = true;
    root.add(g);
    const def = { id, pos: new THREE.Vector3(x, y, z), group: g, quote, collected: false, baseY: y };
    slipMeshes.push(def);
    return def;
  }

  const slips = [
    createSlip(0, -4.3, 1.12, -10.45, '“You forgot to be quiet.”'),
    createSlip(1, 16.0, 1.22, -10.75, '“The lab is no place to hide.”'),
    createSlip(2, -17.0, 1.34, 9.75, '“I can hear your heartbeat.”'),
    createSlip(3, 16.7, 1.72, 10.98, '“Teachers never stop watching.”'),
    createSlip(4, .8, .62, -.95, '“One more slip and you disappear.”'),
  ];

  // Interactable hide lockers: two open locker doors, highlighted
  const hideGlowMat = new THREE.MeshBasicMaterial({ color: 0x95b985, transparent: true, opacity: .18, side: THREE.DoubleSide, depthWrite: false });
  const hidingSpots = [
    { id: 'lockerA', pos: new THREE.Vector3(-8.15, 0, -1.55), stand: new THREE.Vector3(-8.15, 0, -1.55), yaw: -2.2, label: 'LOCKER 06' },
    { id: 'lockerB', pos: new THREE.Vector3(15.4, 0, -1.55), stand: new THREE.Vector3(15.4, 0, -1.55), yaw: 2.2, label: 'LOCKER 31' },
    { id: 'lockerC', pos: new THREE.Vector3(-2.75, 0, 1.78), stand: new THREE.Vector3(-2.75, 0, 1.78), yaw: -.85, label: 'LOCKER 12' },
  ];
  for (const spot of hidingSpots) {
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(.72, 2.0), hideGlowMat);
    halo.position.set(spot.pos.x, 1.15, spot.pos.z + (spot.pos.z > 0 ? -.28 : .28));
    halo.rotation.y = spot.pos.z > 0 ? Math.PI : 0;
    root.add(halo);
    // Handle
    box(.06, .15, .04, matMetal, spot.pos.x + .2, 1.1, spot.pos.z + (spot.pos.z > 0 ? -.2 : .2));
  }

  // Dust motes
  const dustCount = 320;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = -21 + Math.random() * 42;
    dustPos[i * 3 + 1] = .2 + Math.random() * 2.8;
    dustPos[i * 3 + 2] = -12 + Math.random() * 24;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ color: 0xd9dcbe, size: .025, transparent: true, opacity: .3, depthWrite: false, sizeAttenuation: true });
  const dust = new THREE.Points(dustGeo, dustMat);
  root.add(dust);

  // Blood trail near classroom exit for tone
  const trailMat = new THREE.MeshBasicMaterial({ map: makeHandTexture(), color: 0x5d1717, transparent: true, opacity: .24, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const print = new THREE.Mesh(new THREE.PlaneGeometry(.42, .42), trailMat);
    print.rotation.x = -Math.PI / 2;
    print.rotation.z = Math.random();
    print.position.set(-14.2 + i * .4, .016, -3.1 - i * .26);
    root.add(print);
  }

  // ========== NAV GRID ==========
  const nav = createNavGrid(colliders);

  function isWalkable(x, z, radius = .46) {
    if (x < WORLD_BOUNDS.minX + radius || x > WORLD_BOUNDS.maxX - radius || z < WORLD_BOUNDS.minZ + radius || z > WORLD_BOUNDS.maxZ - radius) return false;
    for (const c of colliders) {
      const nx = Math.max(c.minX, Math.min(x, c.maxX));
      const nz = Math.max(c.minZ, Math.min(z, c.maxZ));
      const dx = x - nx, dz = z - nz;
      if (dx * dx + dz * dz < radius * radius) return false;
    }
    return true;
  }

  function resolveCollisions(pos, radius = .35) {
    for (let pass = 0; pass < 3; pass++) {
      for (const c of colliders) {
        const nx = Math.max(c.minX, Math.min(pos.x, c.maxX));
        const nz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
        let dx = pos.x - nx, dz = pos.z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 < radius * radius) {
          if (d2 > .00001) {
            const d = Math.sqrt(d2);
            pos.x += dx / d * (radius - d);
            pos.z += dz / d * (radius - d);
          } else {
            // Center inside box: push out shortest axis
            const left = pos.x - c.minX, right = c.maxX - pos.x;
            const top = pos.z - c.minZ, bottom = c.maxZ - pos.z;
            const min = Math.min(left, right, top, bottom);
            if (min === left) pos.x = c.minX - radius;
            else if (min === right) pos.x = c.maxX + radius;
            else if (min === top) pos.z = c.minZ - radius;
            else pos.z = c.maxZ + radius;
          }
        }
      }
    }
    pos.x = THREE.MathUtils.clamp(pos.x, WORLD_BOUNDS.minX + radius, WORLD_BOUNDS.maxX - radius);
    pos.z = THREE.MathUtils.clamp(pos.z, WORLD_BOUNDS.minZ + radius, WORLD_BOUNDS.maxZ - radius);
  }

  function lineOfSight(a, b) {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const dist = Math.hypot(dx, dz);
    if (dist < .001) return true;
    const steps = Math.ceil(dist / .22);
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = a.x + dx * t;
      const z = a.z + dz * t;
      for (const c of wallColliders) {
        if (x > c.minX && x < c.maxX && z > c.minZ && z < c.maxZ) return false;
      }
    }
    return true;
  }

  function update(time, dt) {
    // Lights flicker in an uneasy rhythm
    for (const l of lights) {
      const n = Math.sin(time * (2.2 + l.flicker) + l.phase) * Math.sin(time * 17.3 + l.phase * 2.7);
      let f = 1;
      if (l.flicker > 0) {
        f = .82 + .18 * Math.sin(time * 5 + l.phase);
        if (n > .78) f = Math.random() > .5 ? .12 : 1.1;
        if (l.flicker > 2) f *= .75 + .25 * Math.sin(time * 2.1 + l.phase);
      } else {
        f = .96 + .04 * Math.sin(time * 6 + l.phase);
      }
      l.light.intensity = l.base * 3.45 * f;
      l.panel.material.emissiveIntensity = .55 + f * .55;
    }
    for (const s of slipMeshes) {
      if (s.collected) continue;
      s.group.position.y = s.baseY + Math.sin(time * 1.7 + s.id * 2.1) * .055;
      s.group.rotation.y = Math.sin(time * .7 + s.id) * .23;
      const glow = s.group.children[1];
      glow.material.opacity = .42 + .18 * Math.sin(time * 2 + s.id);
    }
    exitGlow.intensity = 12 + Math.sin(time * 1.5) * 5.2;

    // Dust drifts
    const arr = dust.geometry.attributes.position.array;
    for (let i = 0; i < dustCount; i++) {
      arr[i * 3 + 1] += dt * .02 * (1 + (i % 5));
      if (arr[i * 3 + 1] > 3.1) arr[i * 3 + 1] = .15;
      arr[i * 3] += Math.sin(time * .2 + i) * dt * .01;
    }
    dust.geometry.attributes.position.needsUpdate = true;
  }

  function setExitUnlocked(unlocked) {
    if (unlocked) {
      exitSignMat.map = exitSignUnlockedTex;
      exitSignMat.emissive.set(0x6a8f3e);
      exitSignMat.emissiveIntensity = 1.4;
      exitGlow.color.set(0x9fd15e);
      lock.visible = false;
    } else {
      exitSignMat.map = exitSignLockedTex;
      exitSignMat.emissive.set(0x7a1a13);
      exitSignMat.emissiveIntensity = .7;
      exitGlow.color.set(0xb33124);
      lock.visible = true;
    }
    exitSignMat.needsUpdate = true;
  }

  mergeStaticWorld(root);

  return {
    root, colliders, wallColliders, slips, hidingSpots, lights, nav,
    bounds: WORLD_BOUNDS,
    playerStart: new THREE.Vector3(-12.4, 0, -4.7),
    playerStartYaw: Math.PI * 0.63,
    teacherStart: new THREE.Vector3(13.2, 0, 0),
    exitPos: new THREE.Vector3(20.7, 0, 0),
    isWalkable, resolveCollisions, lineOfSight, update, setExitUnlocked, exitSign,
    roomAt(x, z) {
      if (z > -2.72 && z < 2.72) return x > 19 ? 'EAST EXIT' : 'SECOND FLOOR HALL';
      if (z <= -2.72) return x < -1 ? 'CLASSROOM 13' : 'SCIENCE LAB';
      return x < -5 ? 'MUSIC ROOM' : 'STAFF LOUNGE';
    }
  };
}


function mergeStaticWorld(root) {
  root.updateMatrixWorld(true);
  const buckets = new Map();
  const remove = [];
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    let p = obj;
    while (p) {
      if (p.userData && p.userData.noMerge) return;
      p = p.parent;
    }
    const mat = obj.material;
    if (!mat || Array.isArray(mat)) return;
    let key;
    if (mat.map || mat.alphaMap || mat.emissiveMap || mat.normalMap) {
      key = `tex:${mat.uuid}`;
    } else {
      key = `mat:${mat.type}:${mat.color ? mat.color.getHexString() : ''}:${mat.roughness || 0}:${mat.metalness || 0}:${mat.emissive ? mat.emissive.getHexString() : ''}:${mat.emissiveIntensity || 0}:${mat.transparent ? 1 : 0}:${mat.opacity}:${mat.side}`;
    }
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { material: mat, geoms: [] };
      buckets.set(key, bucket);
    }
    let geom = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    geom.applyMatrix4(obj.matrixWorld);
    bucket.geoms.push(geom);
    remove.push(obj);
  });

  for (const o of remove) {
    if (o.parent) o.parent.remove(o);
  }

  for (const bucket of buckets.values()) {
    if (!bucket.geoms.length) continue;
    const merged = bucket.geoms.length === 1 ? bucket.geoms[0] : mergeGeometries(bucket.geoms, false);
    if (!merged) {
      for (const g of bucket.geoms) {
        const m = new THREE.Mesh(g, bucket.material);
        m.matrixAutoUpdate = false;
        root.add(m);
      }
      continue;
    }
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.matrixAutoUpdate = false;
    root.add(mesh);
  }
}

function createNavGrid(colliders) {
  const cell = .6;
  const minX = WORLD_BOUNDS.minX, maxX = WORLD_BOUNDS.maxX;
  const minZ = WORLD_BOUNDS.minZ, maxZ = WORLD_BOUNDS.maxZ;
  const cols = Math.floor((maxX - minX) / cell) + 1;
  const rows = Math.floor((maxZ - minZ) / cell) + 1;
  const walk = new Uint8Array(cols * rows);
  const radius = .43;

  const blocked = (x, z) => {
    for (const c of colliders) {
      const nx = Math.max(c.minX, Math.min(x, c.maxX));
      const nz = Math.max(c.minZ, Math.min(z, c.maxZ));
      const dx = x - nx, dz = z - nz;
      if (dx * dx + dz * dz < radius * radius) return true;
    }
    return false;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = minX + c * cell;
      const z = minZ + r * cell;
      walk[r * cols + c] = blocked(x, z) ? 0 : 1;
    }
  }

  function idx(c, r) { return r * cols + c; }
  function pos(i) { return { x: minX + (i % cols) * cell, z: minZ + Math.floor(i / cols) * cell }; }

  function nearest(x, z) {
    let best = -1, bd = Infinity;
    const cc = Math.round((x - minX) / cell);
    const rr = Math.round((z - minZ) / cell);
    for (let radiusCells = 0; radiusCells < 15 && best < 0; radiusCells++) {
      for (let r = rr - radiusCells; r <= rr + radiusCells; r++) {
        for (let c = cc - radiusCells; c <= cc + radiusCells; c++) {
          if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
          if (!walk[idx(c, r)]) continue;
          const p = pos(idx(c, r));
          const d = (p.x - x) ** 2 + (p.z - z) ** 2;
          if (d < bd) { bd = d; best = idx(c, r); }
        }
      }
    }
    return best;
  }

  function astar(startIdx, goalIdx) {
    if (startIdx < 0 || goalIdx < 0) return [];
    const open = [startIdx];
    const came = new Int32Array(cols * rows).fill(-1);
    const gScore = new Float32Array(cols * rows).fill(Infinity);
    const fScore = new Float32Array(cols * rows).fill(Infinity);
    const closed = new Uint8Array(cols * rows);
    gScore[startIdx] = 0;
    const gp = pos(goalIdx);
    const h = (i) => { const p = pos(i); return Math.hypot(p.x - gp.x, p.z - gp.z); };
    fScore[startIdx] = h(startIdx);
    let guard = 0;
    while (open.length && guard++ < 18000) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (fScore[open[i]] < fScore[open[bi]]) bi = i;
      const current = open.splice(bi, 1)[0];
      if (current === goalIdx) {
        const path = [];
        let n = current;
        while (n !== -1) { path.push(n); n = came[n]; }
        return path.reverse();
      }
      closed[current] = 1;
      const cc = current % cols, cr = Math.floor(current / cols);
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nc = cc + dc, nr = cr + dr;
          if (nc < 0 || nr < 0 || nc >= cols || nr >= rows) continue;
          const ni = idx(nc, nr);
          if (!walk[ni] || closed[ni]) continue;
          if (dc && dr && (!walk[idx(cc + dc, cr)] || !walk[idx(cc, cr + dr)])) continue;
          const step = dc && dr ? 1.414 : 1;
          const tentative = gScore[current] + step;
          if (tentative < gScore[ni]) {
            came[ni] = current;
            gScore[ni] = tentative;
            fScore[ni] = tentative + h(ni) * 1.08;
            if (!open.includes(ni)) open.push(ni);
          }
        }
      }
    }
    return [];
  }

  return {
    cell, cols, rows, walk,
    point(i) { return pos(i); },
    nearest,
    path(start, end) {
      const a = nearest(start.x, start.z);
      const b = nearest(end.x, end.z);
      if (a < 0 || b < 0) return [];
      return astar(a, b).map(pos);
    }
  };
}
