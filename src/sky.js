import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function makeCloudTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.filter = 'blur(1.4px)';
  // large soft blocky cloud puffs, tiled by the texture wrap
  for (let i = 0; i < 46; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    const w = 16 + Math.random() * 34;
    const h = 9 + Math.random() * 16;
    ctx.fillStyle = `rgba(255,255,255,${0.38 + Math.random() * 0.42})`;
    ctx.fillRect(x - w / 2, y - h / 2, w, h);
  }
  ctx.filter = 'none';
  // erase a few gaps for a puffy silhouette
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.2 + Math.random() * 0.35})`;
    ctx.fillRect(Math.random() * 128, Math.random() * 128, 5 + Math.random() * 10, 4 + Math.random() * 6);
  }
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,240,1)');
  g.addColorStop(0.16, 'rgba(255,246,196,0.95)');
  g.addColorStop(0.4, 'rgba(255,224,140,0.4)');
  g.addColorStop(0.72, 'rgba(255,205,120,0.12)');
  g.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class SkySystem {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.time = 0.31;

    this.dayTop = new THREE.Color('#4b8fd6');
    this.dayHorizon = new THREE.Color('#c9e4f4');
    this.nightTop = new THREE.Color('#04070f');
    this.nightHorizon = new THREE.Color('#111b31');
    this.duskTop = new THREE.Color('#2b3568');
    this.duskHorizon = new THREE.Color('#ff9b5e');
    this.sunColor = new THREE.Color('#fff2c4');
    this.moonColor = new THREE.Color('#cfdcff');
    this.fogColor = new THREE.Color(0xbcd9ee);
    this.sunDir = new THREE.Vector3(0.4, 0.8, 0.4).normalize();
    this.dayFactor = 1;
    this.nightFactor = 0;

    this.skyUniforms = {
      uTop: { value: new THREE.Color('#4b8fd6') },
      uHorizon: { value: new THREE.Color('#c9e4f4') },
      uSun: { value: new THREE.Color('#fff2c4') },
      uSunDir: { value: this.sunDir.clone() },
    };
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uSun;
        uniform vec3 uSunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.35, 1.0);
          vec3 col = mix(uHorizon, uTop, smoothstep(-0.03, 0.6, h));
          float s = max(dot(d, uSunDir), 0.0);
          col += uSun * pow(s, 300.0) * 1.6;
          col += uSun * pow(s, 14.0) * 0.11;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 18), skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -20;
    scene.add(this.sky);

    // stars
    const starPos = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const u = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      starPos[i * 3] = Math.cos(a) * r * 520;
      starPos[i * 3 + 1] = u * 520;
      starPos[i * 3 + 2] = Math.sin(a) * r * 520;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.7,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false,
    });
    this.stars = new THREE.Points(starGeo, this.starMat);
    this.stars.frustumCulled = false;
    this.stars.renderOrder = 6;
    scene.add(this.stars);

    // sun + moon
    this.sun = new THREE.Mesh(
      new THREE.SphereGeometry(17, 18, 12),
      new THREE.MeshBasicMaterial({ color: 0xfff5c9, fog: false, depthWrite: false })
    );
    this.sun.renderOrder = 5;
    scene.add(this.sun);
    this.sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture(),
      color: 0xffe8a8,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      opacity: 0.65,
    }));
    this.sunGlow.scale.set(150, 150, 1);
    this.sunGlow.renderOrder = 4;
    scene.add(this.sunGlow);
    this.moon = new THREE.Mesh(
      new THREE.SphereGeometry(11, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xdfe9ff, fog: false, depthWrite: false })
    );
    this.moon.renderOrder = 5;
    scene.add(this.moon);
    this.moonGlow = new THREE.Mesh(
      new THREE.SphereGeometry(18, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x9fb6e8, transparent: true, opacity: 0.18, fog: false, depthWrite: false })
    );
    this.moonGlow.renderOrder = 4;
    scene.add(this.moonGlow);

    // clouds
    const cloudTex = makeCloudTexture();
    this.cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide,
      color: 0xffffff,
      fog: false,
    });
    this.clouds = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500), this.cloudMat);
    this.clouds.rotation.x = -Math.PI / 2;
    this.clouds.position.y = 82;
    this.clouds.frustumCulled = false;
    this.clouds.renderOrder = 4;
    scene.add(this.clouds);

    // lights
    this.hemi = new THREE.HemisphereLight(0xb7d8f2, 0x4a3b2c, 0.8);
    scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0xffffff, 0.24);
    scene.add(this.ambient);
    this.sunLight = new THREE.DirectionalLight(0xfff3dd, 1.35);
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    this._v = new THREE.Vector3();
    this._top = new THREE.Color();
    this._horizon = new THREE.Color();
    this._lightColor = new THREE.Color();
    this._cloudColor = new THREE.Color();
  }

  update(camera, time, dt) {
    this.time = time;
    const theta = time * Math.PI * 2 - Math.PI / 2;
    this.sunDir.set(Math.cos(theta), Math.sin(theta), 0.38).normalize();
    const sy = this.sunDir.y;
    const dayF = smoothstep(-0.07, 0.22, sy);
    const nightF = 1 - dayF;
    const twilight = Math.max(0, 1 - Math.abs(sy) / 0.24) * (0.35 + 0.65 * dayF);
    this.dayFactor = dayF;
    this.nightFactor = nightF;
    this.twilightFactor = twilight;

    this._top.copy(this.nightTop).lerp(this.dayTop, dayF).lerp(this.duskTop, twilight * 0.55);
    this._horizon.copy(this.nightHorizon).lerp(this.dayHorizon, dayF).lerp(this.duskHorizon, twilight * 0.75);
    this.skyUniforms.uTop.value.copy(this._top);
    this.skyUniforms.uHorizon.value.copy(this._horizon);
    this.skyUniforms.uSun.value.copy(this.sunColor).lerp(this.duskHorizon, twilight * 0.6);
    this.skyUniforms.uSunDir.value.copy(this.sunDir);

    this.fogColor.copy(this._horizon).lerp(this._top, 0.14);
    this.scene.fog.color.copy(this.fogColor);
    this.scene.fog.near = 46;
    this.scene.fog.far = 128 + nightF * 12;

    this.sky.position.copy(camera.position);
    this.stars.position.copy(camera.position);
    this.stars.rotation.y += dt * 0.004;
    this.stars.rotation.x = 0.12;
    this.starMat.opacity = clamp(nightF * 1.15 - 0.08, 0, 0.95);

    const sunPos = this._v.copy(this.sunDir).multiplyScalar(430).add(camera.position);
    this.sun.position.copy(sunPos);
    this.sun.scale.setScalar(1);
    this.moon.position.copy(camera.position).addScaledVector(this.sunDir, -430);
    this.moonGlow.position.copy(this.moon.position);
    this.moon.scale.setScalar(1);
    this.moonGlow.scale.setScalar(1.1);
    this.sunGlow.position.copy(sunPos);
    this.sunGlow.material.color.copy(this.sunColor).lerp(this.duskHorizon, twilight * 0.55);
    this.sunGlow.material.opacity = 0.28 + 0.24 * dayF;
    this.sunGlow.scale.setScalar(160 - twilight * 25);
    this.sun.material.color.copy(this.sunColor).lerp(this.duskHorizon, twilight * 0.5);
    this.sun.material.opacity = 1;
    this.moon.material.opacity = 1;

    const lightDir = this._v.copy(this.sunDir);
    if (this.sunDir.y < -0.02) lightDir.multiplyScalar(-1);
    this.sunLight.position.copy(camera.position).addScaledVector(lightDir, 110);
    this.sunLight.target.position.copy(camera.position);
    this.sunLight.target.updateMatrixWorld();
    this.sunLight.intensity = 0.22 + 1.18 * smoothstep(-0.02, 0.24, sy);
    this._lightColor.copy(this.sunColor).lerp(new THREE.Color(0xfff6e8), smoothstep(0, 0.4, sy));
    if (sy < 0) this._lightColor.lerp(new THREE.Color('#93a7d6'), smoothstep(0, -0.2, sy));
    this.sunLight.color.copy(this._lightColor);

    this.hemi.intensity = 0.3 + 0.62 * dayF;
    this.hemi.color.copy(this._horizon);
    this.hemi.groundColor.setHex(0x4a3b2c).multiplyScalar(0.45 + 0.55 * dayF);
    this.ambient.intensity = 0.16 + 0.1 * dayF;

    this.clouds.position.x = camera.position.x;
    this.clouds.position.z = camera.position.z;
    this.clouds.material.map.offset.x = (this.clouds.material.map.offset.x + dt * 0.00055) % 1;
    this.clouds.material.map.offset.y = (this.clouds.material.map.offset.y + dt * 0.00018) % 1;
    this._cloudColor.setRGB(1, 1, 1).multiplyScalar(0.42 + 0.58 * dayF);
    this._cloudColor.lerp(new THREE.Color('#ffc9a0'), twilight * 0.28);
    this.cloudMat.color.copy(this._cloudColor);
    this.cloudMat.opacity = 0.34 + 0.24 * dayF;

    return { dayF, nightF, sunDir: this.sunDir };
  }
}
