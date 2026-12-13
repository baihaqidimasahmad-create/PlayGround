import * as THREE from 'three';

const TAU = Math.PI * 2;

function surface(opts = {}) {
  const { roughness, metalness, ...rest } = opts;
  return new THREE.MeshLambertMaterial(rest);
}

function makeBlobTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, 'rgba(0,0,0,.78)');
  g.addColorStop(.45, 'rgba(0,0,0,.38)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  return t;
}
const blobTexture = makeBlobTexture();

function blobShadow(size = 1.1) {
  const mat = new THREE.MeshBasicMaterial({ map: blobTexture, transparent: true, opacity: .6, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = .013;
  mesh.renderOrder = 1;
  return mesh;
}

function box(w, h, d, mat, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

function makeAlertTexture(char, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(7,11,9,.75)';
  ctx.beginPath(); ctx.arc(64, 64, 44, 0, TAU); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(64, 64, 45, 0, TAU); ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = 'bold 66px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(char, 64, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const alertMarks = {
  question: makeAlertTexture('?', '#d9cf94'),
  alert: makeAlertTexture('!', '#e65140'),
  hunt: makeAlertTexture('!!', '#e02f2f'),
};

export function createPlayer() {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  visual.scale.setScalar(.78);
  root.add(visual);
  const shadow = blobShadow(1.05);
  root.add(shadow);

  const skin = surface({ color: 0xc9a17f, roughness: .92 });
  const hoodie = surface({ color: 0x334c58, roughness: .92 });
  const hoodieDark = surface({ color: 0x22343e, roughness: .95 });
  const jeans = surface({ color: 0x29313d, roughness: .95 });
  const shoe = surface({ color: 0x1b1d1b, roughness: .8 });
  const hair = surface({ color: 0x2b2119, roughness: 1 });
  const backpack = surface({ color: 0x6d3d2f, roughness: .92 });

  const hips = new THREE.Group();
  hips.position.y = .88;
  visual.add(hips);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-.17, 0, 0);
  hips.add(leftLeg);
  box(.22, .76, .25, jeans, 0, -.38, 0, leftLeg);
  const leftShoe = box(.24, .13, .37, shoe, 0, -.79, .08, leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(.17, 0, 0);
  hips.add(rightLeg);
  box(.22, .76, .25, jeans, 0, -.38, 0, rightLeg);
  box(.24, .13, .37, shoe, 0, -.79, .08, rightLeg);

  const torso = new THREE.Group();
  torso.position.y = .36;
  hips.add(torso);
  box(.58, .67, .34, hoodie, 0, .28, 0, torso);
  const hood = new THREE.Mesh(new THREE.TorusGeometry(.2, .075, 7, 14, Math.PI), hoodieDark);
  hood.rotation.x = Math.PI / 2;
  hood.position.set(0, .63, -.14);
  torso.add(hood);
  // hoodie pocket
  box(.29, .16, .025, hoodieDark, 0, .1, -.18, torso);
  box(.44, .04, .02, hoodieDark, 0, .57, -.18, torso);

  // neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.075, .087, .16, 10), skin);
  neck.position.set(0, .68, 0);
  torso.add(neck);
  // rounded shoulders
  for (const sx of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), hoodie);
    shoulder.position.set(sx * .275, .55, 0);
    torso.add(shoulder);
  }
  const head = new THREE.Group();
  head.position.set(0, .94, .015);
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(.18, 18, 14), skin);
  face.scale.set(.94, 1.04, .96);
  head.add(face);
  // hair covering the back and crown, leaving the face clear
  const backHair = new THREE.Mesh(new THREE.SphereGeometry(.179, 16, 12), hair);
  backHair.position.set(0, .005, -.062);
  backHair.scale.set(.99, 1.03, .93);
  head.add(backHair);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(.185, 16, 12, 0, TAU, 0, Math.PI * .58), hair);
  hairCap.position.y = .035;
  head.add(hairCap);
  const fringe = box(.26, .09, .08, hair, 0, .1, .14, head);
  fringe.rotation.x = -.35;
  // eyes
  const eyeMat = surface({ color: 0x161918, roughness: .7 });
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.024, 8, 6), eyeMat);
    eye.position.set(sx * .064, .015, .166);
    head.add(eye);
  }
  // mouth
  box(.07, .012, .02, eyeMat, 0, -.065, .166, head);

  // backpack
  const bag = new THREE.Group();
  bag.position.set(0, .3, -.26);
  torso.add(bag);
  box(.34, .42, .13, backpack, 0, 0, 0, bag);
  box(.28, .12, .07, backpack, 0, -.07, -.05, bag);
  box(.25, .04, .025, surface({ color: 0xc4a66c, roughness: .8 }), 0, .1, .075, bag);

  // Arms with shoulder pivots
  const leftArm = new THREE.Group();
  leftArm.position.set(-.36, 1.48, 0);
  visual.add(leftArm);
  box(.13, .48, .13, hoodie, 0, -.22, 0, leftArm);
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(.065, 8, 6), skin);
  leftHand.position.set(0, -.49, .015);
  leftArm.add(leftHand);
  box(.14, .09, .14, hoodieDark, 0, -.43, 0, leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(.36, 1.48, 0);
  visual.add(rightArm);
  box(.13, .48, .13, hoodie, 0, -.22, 0, rightArm);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(.065, 8, 6), skin);
  rightHand.position.set(0, -.49, .015);
  rightArm.add(rightHand);
  box(.14, .09, .14, hoodieDark, 0, -.43, 0, rightArm);

  // Small keyring / detention pencil
  box(.025, .16, .025, surface({ color: 0xd7b84d, roughness: .5, metalness: .3 }), .09, -.5, .08, rightArm);

  // Flashlight in right hand, light attaches to visual
  const torch = new THREE.Group();
  torch.position.set(0, -.5, .09);
  rightArm.add(torch);
  const torchBody = new THREE.Mesh(new THREE.CylinderGeometry(.035, .043, .2, 10), surface({ color: 0x1b2320, roughness: .5, metalness: .5 }));
  torchBody.rotation.x = Math.PI / 2;
  torch.add(torchBody);
  const lensMat = surface({ color: 0xdde2b7, emissive: 0xf2e2a3, emissiveIntensity: 2.2 });
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.033, 12), lensMat);
  lens.position.z = .104;
  torch.add(lens);

  const flashlight = new THREE.SpotLight(0xffe6b0, 16, 13, .4, .62, 1.7);
  flashlight.position.set(0, 1.0, .1);
  flashlight.target.position.set(0, .15, 8);
  root.add(flashlight);
  root.add(flashlight.target);

  // subtle warm fill so the player never becomes a silhouette
  const fill = new THREE.PointLight(0xd9e0bc, 1.6, 3.2, 2);
  fill.position.set(0, 1.6, .8);
  root.add(fill);

  const state = {
    root, visual, hips, head, torso,
    leftArm, rightArm, leftLeg, rightLeg,
    flashlight, lensMat, fill,
    walkPhase: 0,
    moveAmount: 0,
    yaw: 0,
    visible: true,
  };

  state.update = (dt, movingSpeed, maxSpeed, time) => {
    const targetAmount = Math.min(1, movingSpeed / Math.max(.5, maxSpeed));
    state.moveAmount += (targetAmount - state.moveAmount) * Math.min(1, dt * 8);
    state.walkPhase += dt * (3.5 + movingSpeed * 1.1);
    const swing = state.moveAmount * Math.min(1, movingSpeed / 3.3);
    const s = Math.sin(state.walkPhase);
    const c = Math.cos(state.walkPhase);
    leftLeg.rotation.x = s * .62 * swing;
    rightLeg.rotation.x = -s * .62 * swing;
    leftArm.rotation.x = -s * .52 * swing - .08;
    rightArm.rotation.x = s * .34 * swing - .36;
    leftArm.rotation.z = .05;
    rightArm.rotation.z = -.08;
    hips.position.y = .88 + Math.abs(c) * .035 * swing;
    torso.rotation.x = .035 * swing;
    head.rotation.y = Math.sin(time * .8) * .03;
    head.rotation.z = Math.sin(time * .6) * .015;
    visual.rotation.z = (s * .012) * swing;
  };

  state.setVisible = (v) => {
    visual.visible = v;
    shadow.visible = v;
    flashlight.visible = v;
  };

  state.reset = (x, z, yaw) => {
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    state.walkPhase = 0;
    state.moveAmount = 0;
  };

  return state;
}

function makeEyeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,240,190,1)');
  g.addColorStop(.25, 'rgba(255,190,70,.8)');
  g.addColorStop(.6, 'rgba(255,150,30,.2)');
  g.addColorStop(1, 'rgba(255,120,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const eyeGlowTexture = makeEyeGlowTexture();

export function createTeacher() {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);
  root.add(blobShadow(1.5));

  const skin = surface({ color: 0xc7c0ac, roughness: .96 });
  const skinDark = surface({ color: 0x8f8774, roughness: 1 });
  const dress = surface({ color: 0x3b2b32, roughness: .92 });
  const cardigan = surface({ color: 0x605b4e, roughness: .98 });
  const blouse = surface({ color: 0x9b9987, roughness: .95 });
  const hairMat = surface({ color: 0x272322, roughness: 1 });
  const hairGray = surface({ color: 0x67625a, roughness: 1 });
  const black = surface({ color: 0x0b0c0b, roughness: .8 });
  const bone = surface({ color: 0xd4ceb4, roughness: .8 });

  // Long dress
  const dressMesh = new THREE.Mesh(new THREE.CylinderGeometry(.3, .58, 1.35, 18, 1, false), dress);
  dressMesh.position.y = .77;
  visual.add(dressMesh);
  // hem
  const hem = new THREE.Mesh(new THREE.TorusGeometry(.54, .028, 5, 30), surface({ color: 0x171416, roughness: 1 }));
  hem.rotation.x = Math.PI / 2;
  hem.position.y = .11;
  visual.add(hem);
  // dress buttons
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(.02, 6, 5), black);
    b.position.set(0, .72 + i * .17, .31 - i * .025);
    visual.add(b);
  }

  const torso = new THREE.Group();
  torso.position.y = 1.42;
  visual.add(torso);
  box(.56, .62, .34, blouse, 0, 0, 0, torso);
  const cardL = box(.21, .65, .37, cardigan, -.27, .01, 0, torso);
  cardL.rotation.z = -.04;
  const cardR = box(.21, .65, .37, cardigan, .27, .01, 0, torso);
  cardR.rotation.z = .04;
  box(.22, .03, .02, hairGray, -.15, .27, .185, torso);
  // ID badge
  box(.14, .18, .012, surface({ color: 0xd7d1b2, roughness: .8 }), -.19, -.02, .18, torso);
  box(.05, .06, .005, surface({ color: 0x522021, roughness: .8 }), -.19, .012, .188, torso);

  // Neck and head
  box(.16, .16, .16, skinDark, 0, .72, 0, torso);
  const head = new THREE.Group();
  head.position.set(0, .92, .025);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(.235, 20, 16), skin);
  skull.scale.set(.86, 1.06, .92);
  head.add(skull);
  // gaunt cheeks
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), skinDark);
    cheek.scale.set(.55, .8, .35);
    cheek.position.set(sx * .135, -.075, .12);
    head.add(cheek);
  }
  // Hair cap and bun
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(.247, 18, 14, 0, TAU, 0, Math.PI * .6), hairMat);
  hairCap.scale.set(.9, 1.02, .95);
  hairCap.position.set(0, .04, -.025);
  head.add(hairCap);
  const bun = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), hairGray);
  bun.position.set(0, .17, -.215);
  bun.scale.set(1, .85, .9);
  head.add(bun);
  // Uneven bangs across the forehead, plus long locks framing the jaw.
  for (let i = 0; i < 4; i++) {
    const length = .1 + Math.random() * .06;
    const bang = box(.022 + (i % 2) * .008, length, .01,
      i === 2 ? hairGray : hairMat,
      -.14 + i * .093, .17 - length * .5, .222 + Math.random() * .008, head);
    bang.rotation.z = -.22 + i * .14;
  }
  for (const sx of [-1, 1]) {
    const lock = box(.04, .36, .055, sx < 0 ? hairGray : hairMat, sx * .208, -.12, .07, head);
    lock.rotation.z = sx * .07;
  }
  // sunken eyes
  for (const sx of [-1, 1]) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(.074, 12, 8), black);
    socket.scale.set(1, 1.16, .42);
    socket.position.set(sx * .087, .01, .196);
    head.add(socket);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(.026, 10, 8), surface({ color: 0xffd27a, emissive: 0xff9418, emissiveIntensity: 2.7, roughness: .2 }));
    pupil.position.set(sx * .087, .012, .232);
    head.add(pupil);
    const eyeGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: eyeGlowTexture, color: 0xff8c1f, transparent: true, opacity: .3, depthWrite: false, blending: THREE.AdditiveBlending }));
    eyeGlow.scale.set(.115, .115, 1);
    eyeGlow.position.set(sx * .087, .012, .252);
    head.add(eyeGlow);
    // heavy brow
    const brow = box(.13, .026, .03, hairMat, sx * .088, .095, .21, head);
    brow.rotation.z = sx * -.22;
    // dark eye bags
    const bag = box(.11, .03, .02, skinDark, sx * .087, -.065, .216, head);
    bag.rotation.z = sx * .12;
    // cracked round glasses
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.09, .006, 4, 18), surface({ color: 0x4a4539, metalness: .5, roughness: .6 }));
    rim.position.set(sx * .087, .01, .236);
    head.add(rim);
  }
  const bridge = box(.075, .009, .009, surface({ color: 0x4a4539, metalness: .5, roughness: .6 }), 0, .01, .236, head);
  // nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.034, .13, 6), skinDark);
  nose.rotation.x = Math.PI * .52;
  nose.position.set(0, -.035, .235);
  head.add(nose);
  // mouth — a dark, uneven gash rather than a cartoon grin
  const mouth = box(.2, .062, .016, surface({ color: 0x1b0709, roughness: .95 }), 0, -.147, .218, head);
  mouth.rotation.z = .045;
  const lip = box(.17, .012, .009, surface({ color: 0x4c2c2a, roughness: .95 }), 0, -.187, .219, head);
  // sparse, crooked, stained teeth
  const toothMat = surface({ color: 0xa9a084, roughness: .9 });
  for (let i = 0; i < 5; i++) {
    const w = .014 + (i % 3 === 0 ? .008 : 0);
    const tooth = box(w, .022 + (i % 2) * .012, .007, toothMat, -.066 + i * .032, -.138 - (i % 2) * .005, .2275, head);
    tooth.rotation.z = -.1 + (i % 2) * .22;
  }
  // wrinkles
  for (let i = 0; i < 3; i++) {
    const wr = box(.09, .008, .006, skinDark, 0, -.095 + i * .015, .226, head);
    wr.rotation.z = -.06 + i * .06;
  }
  // earrings
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(.026, 6, 5), surface({ color: 0x8b7c4f, metalness: .6, roughness: .5 }));
    ear.position.set(sx * .215, -.03, .02);
    head.add(ear);
  }

  // Arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-.33, 1.72, 0);
  visual.add(leftArm);
  const leftSleeve = box(.15, .68, .15, cardigan, 0, -.31, 0, leftArm);
  leftSleeve.rotation.z = .02;
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(.085, 10, 8), skin);
  leftHand.scale.set(.8, 1.35, .65);
  leftHand.position.set(0, -.72, .02);
  leftArm.add(leftHand);
  for (let i = 0; i < 4; i++) {
    const finger = box(.018, .15, .018, skin, -.045 + i * .029, -.81, .035, leftArm);
    finger.rotation.z = -.08 + i * .04;
  }

  const rightArm = new THREE.Group();
  rightArm.position.set(.33, 1.72, 0);
  visual.add(rightArm);
  box(.15, .68, .15, cardigan, 0, -.31, 0, rightArm);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(.085, 10, 8), skin);
  rightHand.scale.set(.8, 1.35, .65);
  rightHand.position.set(0, -.72, .02);
  rightArm.add(rightHand);

  // Ruler
  const ruler = new THREE.Group();
  ruler.position.set(.02, -.77, .09);
  ruler.rotation.z = .12;
  rightArm.add(ruler);
  box(.09, .78, .025, surface({ color: 0x8a633c, roughness: .62 }), 0, -.27, 0, ruler);
  for (let i = 0; i < 8; i++) box(.045, .005, .003, surface({ color: 0x2e2419, roughness: .7 }), -.012, -.06 - i * .07, .015, ruler);
  box(.1, .14, .03, surface({ color: 0x8e8d7a, metalness: .5, roughness: .45 }), 0, -.73, 0, ruler);

  // Keys
  const keyRing = new THREE.Mesh(new THREE.TorusGeometry(.055, .006, 4, 10), surface({ color: 0xa3a084, metalness: .7, roughness: .4 }));
  keyRing.position.set(.3, 1.18, .19);
  visual.add(keyRing);
  for (let i = 0; i < 3; i++) {
    box(.025, .11, .012, surface({ color: 0x9a987e, metalness: .6, roughness: .45 }), .3 + (i - 1) * .035, 1.09, .19, visual);
  }

  // Lantern / flashlight in left hand
  const lantern = new THREE.Group();
  lantern.position.set(-.02, -.78, .1);
  leftArm.add(lantern);
  box(.12, .2, .12, surface({ color: 0x1d241f, roughness: .5, metalness: .5 }), 0, 0, 0, lantern);
  const lanternLens = box(.1, .13, .025, surface({ color: 0xe8d896, emissive: 0xf6d268, emissiveIntensity: 2.5 }), 0, 0, .068, lantern);

  const spot = new THREE.SpotLight(0xffdd99, 22, 13, .27, .62, 1.8);
  spot.position.set(-.35, 1.05, .2);
  spot.target.position.set(-.1, .1, 6);
  root.add(spot);
  root.add(spot.target);

  const faceGlow = new THREE.PointLight(0xff7a24, .55, .9, 2);
  faceGlow.position.set(0, -.02, .36);
  head.add(faceGlow);
  // Alert icon sprite
  const mark = new THREE.Sprite(new THREE.SpriteMaterial({ map: alertMarks.question, transparent: true, depthTest: false, opacity: .92 }));
  mark.position.set(0, 2.65, 0);
  mark.scale.set(.7, .7, 1);
  mark.visible = false;
  root.add(mark);

  const state = {
    root, visual, head, torso, dressMesh, leftArm, rightArm, mark, spot,
    walkPhase: 0,
    yaw: 0,
    alert: 'none',
    moveAmount: 0,
    twitch: Math.random() * 10,
  };

  state.setAlert = (type) => {
    state.alert = type;
    if (type === 'none') {
      mark.visible = false;
    } else {
      mark.visible = true;
      mark.material.map = alertMarks[type] || alertMarks.question;
      mark.material.needsUpdate = true;
    }
  };

  state.update = (dt, speed, time, hunting = false) => {
    const target = Math.min(1, speed / 3.8);
    state.moveAmount += (target - state.moveAmount) * Math.min(1, dt * 6);
    state.walkPhase += dt * (2.2 + speed * 2.0);
    const s = Math.sin(state.walkPhase);
    const c = Math.cos(state.walkPhase);
    const m = state.moveAmount;
    state.leftArm.rotation.x = -s * .42 * m;
    state.rightArm.rotation.x = s * .26 * m + .06;
    state.leftArm.rotation.z = -.04;
    state.rightArm.rotation.z = .05;
    state.visual.rotation.z = s * .025 * m;
    state.dressMesh.rotation.y = s * .04 * m;
    state.dressMesh.rotation.z = s * .012 * m;
    state.torso.rotation.x = .03 + m * .05;
    state.torso.position.y = 1.42 + Math.abs(c) * .015 * m;
    // unnatural head tilts and twitches
    state.twitch += dt;
    const tw = Math.sin(state.twitch * .7) * .06;
    const glitch = Math.sin(state.twitch * 10.7) > .995 ? (Math.random() - .5) * .3 : 0;
    state.head.rotation.z = tw + glitch;
    state.head.rotation.y = Math.sin(time * .45 + 1.7) * .08 + (hunting ? Math.sin(time * 2.2) * .035 : 0);
    state.head.rotation.x = hunting ? -.05 : Math.sin(time * .37) * .03;
    mark.material.opacity = .65 + Math.sin(time * 4) * .24;
    mark.position.y = 2.64 + Math.sin(time * 2.4) * .035;
    spot.target.position.z = 6;
    spot.intensity = 20 + Math.sin(time * 8.3) * 2;
  };

  state.reset = (x, z, yaw) => {
    root.position.set(x, 0, z);
    root.rotation.y = yaw;
    state.walkPhase = 0;
    state.moveAmount = 0;
    state.setAlert('none');
  };

  return state;
}
