// Scene, environment, models, particles and weather for Nova Rush.
import * as THREE from "./vendor/three.module.min.js";
import { THEMES, CHARS, OUTFITS, BOARDS } from "./data.js";

export const LANE_W = 2.4;
export const laneX = (l) => (l - 1) * LANE_W;
export const SPAWN_Z = -150;

export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("game"), antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 600);
scene.fog = new THREE.Fog("#bcd9f5", 40, 165);

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

// ---------- Lights ----------
export const hemi = new THREE.HemisphereLight("#ffffff", "#444444", 1.2);
export const sunLight = new THREE.DirectionalLight("#ffffff", 1.6);
sunLight.position.set(-20, 40, 10);
export const playerLight = new THREE.PointLight("#ffffff", 0, 18, 1.5);
scene.add(hemi, sunLight, playerLight);

// ---------- Environment map (for chrome) ----------
const envScene = new THREE.Scene();
{
  const c = document.createElement("canvas");
  c.width = 16; c.height = 256;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#ffffff"); g.addColorStop(0.45, "#8fb8ff"); g.addColorStop(0.5, "#222233"); g.addColorStop(1, "#665544");
  x.fillStyle = g; x.fillRect(0, 0, 16, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
}
const pmrem = new THREE.PMREMGenerator(renderer);
export const envMap = pmrem.fromScene(envScene).texture;

// ---------- Helpers ----------
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}
const unitBox = new THREE.BoxGeometry(1, 1, 1);
export const hitboxGeo = new THREE.EdgesGeometry(unitBox);
export const hitboxMat = new THREE.LineBasicMaterial({ color: "#ff2050", depthTest: false, transparent: true });

// ---------- Sky ----------
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() } },
  vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
  fragmentShader: "uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6+0.15,0.0,1.0); gl_FragColor = vec4(mix(bot, top, h),1.0); }",
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(450, 32, 16), skyMat);
scene.add(sky);
const sunMat = new THREE.MeshBasicMaterial({ color: "#fff3c4", fog: false, transparent: true });
const sun = new THREE.Mesh(new THREE.CircleGeometry(30, 48), sunMat);
sun.position.set(-60, 70, -380);
scene.add(sun);
const sunStripes = canvasTex(64, 64, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#fff36b"); g.addColorStop(1, "#ff3d9a");
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 6; i++) x.fillRect(0, h * 0.55 + i * 5, w, 1 + i * 0.6);
});

// ---------- Ground ----------
function trackTexture(gravel) {
  return canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = gravel; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(${Math.random() > 0.5 ? "255,255,255" : "0,0,0"},${Math.random() * 0.12})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    const toPx = (u) => ((u + 4.4) / 8.8) * w;
    for (let l = 0; l < 3; l++) {
      const cx = laneX(l);
      for (let s = 0; s < 4; s++) { x.fillStyle = "#4a3426"; x.fillRect(toPx(cx - 1.05), s * 64 + 20, toPx(cx + 1.05) - toPx(cx - 1.05), 18); }
      for (const r of [-0.72, 0.72]) {
        x.fillStyle = "#3a3a40"; x.fillRect(toPx(cx + r) - 4, 0, 8, h);
        x.fillStyle = "#c8ccd6"; x.fillRect(toPx(cx + r) - 2, 0, 4, h);
      }
    }
  }, true);
}
const trackMat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
const track = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 400), trackMat);
track.rotation.x = -Math.PI / 2; track.position.z = -180;
scene.add(track);
const gridTex = canvasTex(128, 128, (x, w, h) => {
  x.fillStyle = "#1a0033"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#ff3df0"; x.lineWidth = 4; x.strokeRect(0, 0, w, h);
}, true);
gridTex.repeat.set(20, 80);
const sideMat = new THREE.MeshStandardMaterial({ roughness: 1 });
const sideGround = new THREE.Mesh(new THREE.PlaneGeometry(240, 400), sideMat);
sideGround.rotation.x = -Math.PI / 2; sideGround.position.set(0, -0.02, -180);
scene.add(sideGround);

const wallTex = canvasTex(128, 64, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(0,0,0,.15)";
  for (let i = 0; i < w; i += 32) x.fillRect(i, 0, 2, h);
  x.fillRect(0, h - 6, w, 6);
}, true);
wallTex.repeat.set(100, 1);
const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9 });
const walls = [-1, 1].map((s) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.4, 400), wallMat);
  m.position.set(s * 4.6, 1.7, -180);
  scene.add(m);
  return m;
});

// ---------- Buildings & decor ----------
const winTex = canvasTex(64, 128, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#5a6070";
  for (let yy = 6; yy < h; yy += 16) for (let xx = 5; xx < w; xx += 14) x.fillRect(xx, yy, 8, 10);
});
const winLitTex = canvasTex(64, 128, (x, w, h) => {
  x.fillStyle = "#000"; x.fillRect(0, 0, w, h);
  for (let yy = 6; yy < h; yy += 16) for (let xx = 5; xx < w; xx += 14) if (Math.random() < 0.55) { x.fillStyle = "#fff"; x.fillRect(xx, yy, 8, 10); }
});
const buildings = [];
const props = [];
const signGeo = new THREE.PlaneGeometry(1, 1);
const lampGeo = new THREE.CylinderGeometry(0.08, 0.1, 4.5, 6);
const bulbGeo = new THREE.SphereGeometry(0.28, 10, 8);
const pumpkinGeo = new THREE.SphereGeometry(0.55, 12, 8);
const cactusGeo = new THREE.BoxGeometry(0.5, 2.6, 0.5);
const lanternGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.7, 10);
const poleMat = new THREE.MeshStandardMaterial({ color: "#333" });
export const bulbMat = new THREE.MeshStandardMaterial({ color: "#fff8d0", emissive: "#ffe9a0", emissiveIntensity: 0.3 });
const pumpkinMat = new THREE.MeshStandardMaterial({ color: "#ff7b1c", emissive: "#ff5a00", emissiveIntensity: 0.6, roughness: 0.6 });
const cactusMat = new THREE.MeshStandardMaterial({ color: "#3f7d3a", roughness: 0.8 });
const lanternMat = new THREE.MeshStandardMaterial({ color: "#ff2a2a", emissive: "#ff3030", emissiveIntensity: 1.2 });
const snowcapMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9 });

for (const side of [-1, 1]) {
  let z = 20;
  for (let i = 0; i < 22; i++) {
    const mat = new THREE.MeshStandardMaterial({ map: winTex, emissiveMap: winLitTex, emissive: "#ffe7a0", emissiveIntensity: 0.1, roughness: 0.8 });
    const m = new THREE.Mesh(unitBox, mat);
    const cap = new THREE.Mesh(unitBox, snowcapMat);
    cap.scale.set(1.02, 0.04, 1.02); cap.position.y = 0.5;
    m.add(cap);
    const signMat = new THREE.MeshBasicMaterial({ color: "#ff3d7f", side: THREE.DoubleSide, fog: true });
    const sign = new THREE.Mesh(signGeo, signMat);
    m.add(sign);
    scene.add(m);
    const b = { m, cap, sign, side, d: 8 };
    buildings.push(b);
    sizeBuilding(b, "city");
    b.m.position.z = z - b.d / 2;
    z -= b.d + 1 + Math.random() * 3;
  }
  for (let i = 0; i < 14; i++) {
    const g = new THREE.Group();
    const lamp = new THREE.Group();
    const pole = new THREE.Mesh(lampGeo, poleMat); pole.position.y = 2.25;
    const bulb = new THREE.Mesh(bulbGeo, bulbMat); bulb.position.set(-side * 0.5, 4.5, 0);
    lamp.add(pole, bulb);
    const pumpkin = new THREE.Mesh(pumpkinGeo, pumpkinMat); pumpkin.scale.y = 0.75; pumpkin.position.y = 0.4;
    const cactus = new THREE.Group();
    const c1 = new THREE.Mesh(cactusGeo, cactusMat); c1.position.y = 1.3;
    const c2 = new THREE.Mesh(cactusGeo, cactusMat); c2.scale.set(0.7, 0.4, 0.7); c2.position.set(0.45, 1.6, 0);
    cactus.add(c1, c2);
    const lantern = new THREE.Mesh(lanternGeo, lanternMat); lantern.position.y = 3.6;
    g.add(lamp, pumpkin, cactus, lantern);
    g.position.set(side * 5.6, 0, 20 - i * 16);
    scene.add(g);
    props.push({ g, lamp, pumpkin, cactus, lantern });
  }
}

function sizeBuilding(b, themeId) {
  const th = THEMES[themeId];
  const h = th.low ? 3 + Math.random() * 7 : th.tall ? 14 + Math.random() * 32 : 6 + Math.random() * 20;
  const w = 6 + Math.random() * 8;
  b.d = 6 + Math.random() * 10;
  b.m.scale.set(w, h, b.d);
  b.m.position.set(b.side * (7 + w / 2 + Math.random() * 2), h / 2, b.m.position.z);
  b.m.material.color.set(th.bld[(Math.random() * th.bld.length) | 0]);
  b.cap.visible = th.decor === "snowcaps";
  b.sign.visible = !!th.glow && Math.random() < 0.7;
  if (b.sign.visible) {
    const sw = 0.5 + Math.random() * 0.4, sh = Math.min(0.35, 4 / h);
    b.sign.scale.set(sw, sh, 1);
    b.sign.rotation.y = b.side > 0 ? -Math.PI / 2 : Math.PI / 2;
    b.sign.position.set(-b.side * 0.505, 0.5 - Math.random() * 0.5, 0);
    b.sign.material.color.set(Math.random() < 0.5 ? th.win : th.win2 || th.win);
  }
}

// ---------- Theme & lighting ----------
export const env = { theme: "city", night: false, weather: "clear", fogBoost: 0, flash: 0 };

export function setTheme(id) {
  if (!THEMES[id]) id = "city";
  env.theme = id;
  const th = THEMES[id];
  if (trackMat.map) trackMat.map.dispose();
  trackMat.map = trackTexture(th.gravel);
  trackMat.map.repeat.set(1, 50);
  trackMat.needsUpdate = true;
  if (th.side === "grid") { sideMat.map = gridTex; sideMat.color.set("#ffffff"); }
  else { sideMat.map = null; sideMat.color.set(th.side); }
  sideMat.needsUpdate = true;
  wallMat.color.set(th.wall);
  for (const b of buildings) sizeBuilding(b, id);
  for (const p of props) {
    p.lamp.visible = th.decor === "lamps" || th.decor === "snowcaps" || th.decor === "signs";
    p.pumpkin.visible = th.decor === "pumpkins";
    p.cactus.visible = th.decor === "cactus";
    p.lantern.visible = th.decor === "lanterns";
  }
  sunMat.map = th.bigSun ? sunStripes : null;
  sunMat.needsUpdate = true;
  sun.scale.setScalar(th.bigSun ? 2.6 : 1);
  sun.position.y = th.bigSun ? 40 : 70;
  applyLighting();
}

export function applyLighting() {
  const th = THEMES[env.theme];
  const n = env.night;
  skyMat.uniforms.top.value.set(n ? th.ntop : th.top);
  skyMat.uniforms.bot.value.set(n ? th.nbot : th.bot);
  const fogC = new THREE.Color(n ? th.nfog : th.fog);
  if (env.weather === "rain" || env.weather === "storm") fogC.lerp(new THREE.Color("#556070"), 0.5);
  scene.fog.color.copy(fogC);
  scene.background = fogC;
  const fogW = env.weather === "fog" ? 0.25 : env.weather === "rain" || env.weather === "storm" ? 0.65 : env.weather === "snow" ? 0.75 : 1;
  scene.fog.near = 30 * fogW; scene.fog.far = 165 * fogW + 10;
  const dim = env.weather === "storm" || env.weather === "rain" ? 0.7 : 1;
  hemi.intensity = (n ? 0.35 : 1.25) * dim;
  hemi.color.set(n ? "#8090ff" : "#ffffff");
  hemi.groundColor.set(n ? "#201830" : "#5a5048");
  sunLight.intensity = (n ? 0.25 : 1.7) * dim;
  sunLight.color.set(n ? "#9ab0ff" : th.sun);
  sunMat.color.set(n ? "#e8ecff" : th.sun);
  sun.scale.setScalar((th.bigSun ? 2.6 : 1) * (n ? 0.45 : 1));
  playerLight.intensity = n ? 30 : 0;
  const glow = n ? 1.4 : th.glow ? 0.7 : 0.05;
  for (const b of buildings) { b.m.material.emissive.set(th.win); b.m.material.emissiveIntensity = glow; }
  bulbMat.emissiveIntensity = n ? 2.5 : 0.3;
  renderer.toneMappingExposure = n ? 1.15 : 1;
}

export function scrollEnv(dz, dist) {
  if (trackMat.map) trackMat.map.offset.y = (dist / 8) % 1;
  wallTex.offset.x = -(dist / 4) % 1;
  if (sideMat.map === gridTex) gridTex.offset.y = (dist / 5) % 1;
  for (const b of buildings) {
    b.m.position.z += dz;
    if (b.m.position.z - b.d / 2 > 25) {
      let minZ = Infinity;
      for (const o of buildings) if (o.side === b.side) minZ = Math.min(minZ, o.m.position.z - o.d / 2);
      sizeBuilding(b, env.theme);
      b.m.position.z = minZ - 1 - Math.random() * 3 - b.d / 2;
    }
  }
  for (const p of props) {
    p.g.position.z += dz;
    if (p.g.position.z > 25) p.g.position.z -= 14 * 16;
  }
}

// ---------- Weather ----------
const RAIN_N = 1400, SNOW_N = 1600;
const rainPos = new Float32Array(RAIN_N * 6);
const rainGeo = new THREE.BufferGeometry();
rainGeo.setAttribute("position", new THREE.BufferAttribute(rainPos, 3));
const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: "#aac8ff", transparent: true, opacity: 0.55 }));
rain.frustumCulled = false;
for (let i = 0; i < RAIN_N; i++) {
  const x = (Math.random() - 0.5) * 50, y = Math.random() * 30, z = -Math.random() * 80 + 10;
  rainPos.set([x, y, z, x, y + 0.9, z + 0.25], i * 6);
}
const snowPos = new Float32Array(SNOW_N * 3);
for (let i = 0; i < SNOW_N; i++) snowPos.set([(Math.random() - 0.5) * 50, Math.random() * 30, -Math.random() * 80 + 10], i * 3);
const snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.18, transparent: true, opacity: 0.9 }));
snow.frustumCulled = false;
scene.add(rain, snow);

export function setWeather(w) {
  env.weather = w;
  rain.visible = w === "rain" || w === "storm";
  snow.visible = w === "snow";
  applyLighting();
}

let boltTimer = 4;
export function updateWeather(dt, speed, onFlash) {
  if (rain.visible) {
    for (let i = 0; i < RAIN_N; i++) {
      const o = i * 6;
      rainPos[o + 1] -= 38 * dt; rainPos[o + 4] -= 38 * dt;
      rainPos[o + 2] += speed * dt * 0.6; rainPos[o + 5] += speed * dt * 0.6;
      if (rainPos[o + 1] < 0 || rainPos[o + 2] > 12) {
        const x = (Math.random() - 0.5) * 50, y = 22 + Math.random() * 8, z = -Math.random() * 80 + 10;
        rainPos.set([x, y, z, x, y + 0.9, z + 0.25], o);
      }
    }
    rainGeo.attributes.position.needsUpdate = true;
  }
  if (snow.visible) {
    const t = performance.now() / 1000;
    for (let i = 0; i < SNOW_N; i++) {
      const o = i * 3;
      snowPos[o + 1] -= 2.5 * dt;
      snowPos[o] += Math.sin(t + i) * dt * 0.6;
      snowPos[o + 2] += speed * dt * 0.5;
      if (snowPos[o + 1] < 0 || snowPos[o + 2] > 12) { snowPos[o] = (Math.random() - 0.5) * 50; snowPos[o + 1] = 25 + Math.random() * 5; snowPos[o + 2] = -Math.random() * 80 + 10; }
    }
    snowGeo.attributes.position.needsUpdate = true;
  }
  if (env.weather === "storm") {
    boltTimer -= dt;
    if (boltTimer <= 0) { boltTimer = 2.5 + Math.random() * 5; env.flash = 0.25; onFlash && onFlash(); }
  }
  if (env.flash > 0) {
    env.flash -= dt;
    hemi.intensity += 3 * Math.max(0, env.flash);
  }
}

// ---------- Particles ----------
const P_N = 2500;
const pPos = new Float32Array(P_N * 3), pCol = new Float32Array(P_N * 3);
const pVel = new Float32Array(P_N * 3), pLife = new Float32Array(P_N), pMax = new Float32Array(P_N), pBase = new Float32Array(P_N * 3);
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
const dotTex = canvasTex(32, 32, (x) => {
  const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "#fff"); g.addColorStop(0.4, "rgba(255,255,255,.6)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 32, 32);
});
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.45, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
particles.frustumCulled = false;
scene.add(particles);
let pNext = 0;
for (let i = 0; i < P_N; i++) pPos[i * 3 + 1] = -100;
const tmpC = new THREE.Color();
export function emit(x, y, z, vx, vy, vz, color, life = 0.6) {
  const i = pNext; pNext = (pNext + 1) % P_N;
  pPos.set([x, y, z], i * 3); pVel.set([vx, vy, vz], i * 3);
  tmpC.set(color);
  pBase.set([tmpC.r, tmpC.g, tmpC.b], i * 3);
  pLife[i] = pMax[i] = life;
}
export function burst(x, y, z, color, n = 20, spd = 6) {
  for (let i = 0; i < n; i++) emit(x, y, z, (Math.random() - 0.5) * spd, Math.random() * spd, (Math.random() - 0.5) * spd, color, 0.4 + Math.random() * 0.5);
}
export function updateParticles(dt, worldSpeed) {
  for (let i = 0; i < P_N; i++) {
    if (pLife[i] <= 0) continue;
    pLife[i] -= dt;
    const o = i * 3;
    if (pLife[i] <= 0) { pPos[o + 1] = -100; pCol[o] = pCol[o + 1] = pCol[o + 2] = 0; continue; }
    pPos[o] += pVel[o] * dt; pPos[o + 1] += pVel[o + 1] * dt; pPos[o + 2] += (pVel[o + 2] + worldSpeed) * dt;
    const f = pLife[i] / pMax[i];
    pCol[o] = pBase[o] * f; pCol[o + 1] = pBase[o + 1] * f; pCol[o + 2] = pBase[o + 2] * f;
  }
  pGeo.attributes.position.needsUpdate = true;
  pGeo.attributes.color.needsUpdate = true;
}

// Lightning trail line
const boltPts = new Float32Array(16 * 3);
const boltGeo = new THREE.BufferGeometry();
boltGeo.setAttribute("position", new THREE.BufferAttribute(boltPts, 3));
export const boltLine = new THREE.Line(boltGeo, new THREE.LineBasicMaterial({ color: "#bfe4ff", transparent: true, blending: THREE.AdditiveBlending }));
boltLine.frustumCulled = false;
boltLine.visible = false;
scene.add(boltLine);
export function updateBolt(x, y, z) {
  for (let i = 0; i < 16; i++) {
    const j = i === 0 ? 0 : 0.35;
    boltPts.set([x + (Math.random() - 0.5) * j * 2, y + (Math.random() - 0.5) * j * 2, z + i * 0.55], i * 3);
  }
  boltGeo.attributes.position.needsUpdate = true;
}

// ---------- Materials for skins ----------
const toonRamp = (() => {
  const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
})();
const graffitiTex = canvasTex(128, 128, (x, w, h) => {
  x.fillStyle = "#f0f0f0"; x.fillRect(0, 0, w, h);
  const cols = ["#ff3d7f", "#29e0ff", "#ffe600", "#05ffa1", "#7b2cff", "#ff6a00"];
  for (let i = 0; i < 40; i++) {
    x.fillStyle = cols[i % cols.length]; x.globalAlpha = 0.6;
    x.beginPath(); x.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 16, 0, 7); x.fill();
  }
  x.globalAlpha = 1; x.font = "bold 28px Impact, sans-serif"; x.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    x.save(); x.translate(Math.random() * w, Math.random() * h); x.rotate((Math.random() - 0.5) * 1.2);
    x.strokeStyle = "#111"; x.fillStyle = cols[(Math.random() * cols.length) | 0];
    const tag = ["NOVA", "RUSH", "ZAP", "YO", "GO"][(Math.random() * 5) | 0];
    x.strokeText(tag, 0, 0); x.fillText(tag, 0, 0); x.restore();
  }
  for (let i = 0; i < 300; i++) { x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(Math.random() * w, Math.random() * h, 1, 1); }
});

export function makeMat(color, skin) {
  const c = new THREE.Color(color);
  switch (skin) {
    case "neon": return new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(0.25), emissive: c, emissiveIntensity: 1.5, roughness: 0.4 });
    case "chrome": return new THREE.MeshStandardMaterial({ color: c.clone().lerp(new THREE.Color("#ffffff"), 0.6), metalness: 1, roughness: 0.08, envMap, envMapIntensity: 1.4 });
    case "glitch": return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35, roughness: 0.5 });
    case "anime": return new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp });
    case "graffiti": return new THREE.MeshStandardMaterial({ color: c.clone().lerp(new THREE.Color("#ffffff"), 0.35), map: graffitiTex, roughness: 0.7 });
    default: return new THREE.MeshStandardMaterial({ color: c, roughness: 0.65 });
  }
}
const outlineMat = new THREE.MeshBasicMaterial({ color: "#111111", side: THREE.BackSide });

// ---------- Runner model ----------
export function buildRunner(sel) {
  const ch = CHARS.find((c) => c.id === sel.char) || CHARS[0];
  const of = OUTFITS.find((o) => o.id === sel.outfit) || OUTFITS[0];
  const pal = { ...ch.pal, ...(of.top ? { top: of.top, bottom: of.bottom, accent: of.accent } : {}) };
  const skin = sel.skin;
  const meshes = [];
  const box = (w, h, d, color, parent, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), makeMat(color, skin));
    m.position.set(x, y, z);
    m.userData.baseColor = new THREE.Color(color);
    m.userData.basePos = m.position.clone();
    if (skin === "anime") { const o = new THREE.Mesh(m.geometry, outlineMat); o.scale.setScalar(1.12); m.add(o); }
    parent.add(m); meshes.push(m);
    return m;
  };
  const root = new THREE.Group();
  const pose = new THREE.Group(); pose.position.y = 0.9; root.add(pose);
  const body = new THREE.Group(); body.position.y = -0.9; pose.add(body);
  const legs = [-0.14, 0.14].map((x) => {
    const g = new THREE.Group(); g.position.set(x, 0.85, 0); body.add(g);
    box(0.2, 0.8, 0.22, pal.bottom, g, 0, -0.4, 0);
    box(0.24, 0.12, 0.34, pal.shoe, g, 0, -0.8, -0.05);
    return g;
  });
  const torso = new THREE.Group(); torso.position.y = 0.85; body.add(torso);
  box(0.56, 0.66, 0.32, pal.top, torso, 0, 0.33, 0);
  box(0.58, 0.08, 0.34, pal.accent, torso, 0, 0.12, 0);
  box(0.4, 0.45, 0.18, pal.accent, torso, 0, 0.36, 0.25);
  const arms = [-0.37, 0.37].map((x) => {
    const g = new THREE.Group(); g.position.set(x, 0.6, 0); torso.add(g);
    box(0.16, 0.56, 0.18, pal.top, g, 0, -0.26, 0);
    box(0.15, 0.14, 0.16, pal.skin, g, 0, -0.6, 0);
    return g;
  });
  const head = new THREE.Group(); head.position.y = 0.68; torso.add(head);
  box(0.4, 0.4, 0.38, pal.skin, head, 0, 0.2, 0);
  box(0.44, 0.14, 0.42, pal.hair, head, 0, 0.42, 0.01);
  box(0.42, 0.05, 0.22, pal.hair, head, 0, 0.36, -0.28);
  box(0.42, 0.22, 0.06, pal.hair, head, 0, 0.26, 0.2);
  // board
  const bd = BOARDS.find((b) => b.id === sel.board) || BOARDS[0];
  const board = new THREE.Group();
  const deckTex = canvasTex(64, 128, (x, w, h) => {
    x.fillStyle = bd.deck; x.fillRect(0, 0, w, h);
    x.fillStyle = bd.stripe; x.fillRect(w * 0.42, 0, w * 0.16, h);
    x.fillRect(0, h * 0.15, w, 6); x.fillRect(0, h * 0.85 - 6, w, 6);
  });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 1.9), new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.4, metalness: 0.2 }));
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.1), new THREE.MeshBasicMaterial({ color: bd.glow, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = -0.08;
  board.add(deck, glow);
  board.position.y = 0.1;
  board.visible = false;
  root.add(board);
  // shadow + shield
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.35, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  const shield = new THREE.Mesh(new THREE.SphereGeometry(1.25, 24, 16), new THREE.MeshBasicMaterial({ color: "#29e0ff", transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
  shield.position.y = 0.95; shield.visible = false;
  root.add(shield);
  const hitbox = new THREE.LineSegments(hitboxGeo, hitboxMat);
  hitbox.visible = false;
  return { root, pose, body, legs, arms, torso, head, board, shadow, shield, meshes, skin, hitbox };
}

// ---------- Obstacles & pickups ----------
const trainTex = canvasTex(64, 256, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#2a3040";
  for (let y = 10; y < h - 10; y += 28) x.fillRect(10, y, w - 20, 16);
  x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(0, 0, w, 4); x.fillRect(0, h - 4, w, 4);
});
const trainColors = ["#d64545", "#2f7fd6", "#f0b429", "#3aa76d", "#9b5de5", "#e2e2e2"].map((c) => new THREE.MeshStandardMaterial({ color: c, map: trainTex, roughness: 0.5, metalness: 0.3 }));
const trainFrontMat = new THREE.MeshStandardMaterial({ color: "#20242c", roughness: 0.4 });
const headMat = new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#fff6c0", emissiveIntensity: 2 });
const rampMat = new THREE.MeshStandardMaterial({ color: "#8a8f99", roughness: 0.6, metalness: 0.4 });
const stripeTex = canvasTex(64, 16, (x, w, h) => {
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#ffffff" : "#e02a2a"; x.fillRect(i * 8, 0, 8, h); }
});
const hazardTex = canvasTex(64, 64, (x, w, h) => {
  x.fillStyle = "#ffd400"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#111";
  for (let i = -64; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 8, 0); x.lineTo(i + 8 - 64, 64); x.lineTo(i - 64, 64); x.fill(); }
});
const barMat = new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.5 });
const postMat = new THREE.MeshStandardMaterial({ color: "#555", roughness: 0.6 });
const wallMatO = new THREE.MeshStandardMaterial({ map: hazardTex, roughness: 0.7 });
export const iceMat = new THREE.MeshStandardMaterial({ color: "#bfefff", transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0.2, emissive: "#3ab0ff", emissiveIntensity: 0.3 });

function add(parent, geo, mat, x, y, z, sx, sy, sz) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  parent.add(m);
  return m;
}

export function makeObstacleMesh(o) {
  const g = new THREE.Group();
  if (o.kind === "train") {
    const L = o.len;
    add(g, unitBox, trainColors[(Math.random() * trainColors.length) | 0], 0, 1.6, 0, 2.0, 2.8, L);
    add(g, unitBox, trainFrontMat, 0, 1.6, L / 2 + 0.05, 1.9, 2.6, 0.1);
    add(g, unitBox, trainFrontMat, 0, 0.1, 0, 1.6, 0.4, L - 0.6);
    for (const s of [-0.6, 0.6]) add(g, unitBox, headMat, s, 0.8, L / 2 + 0.12, 0.3, 0.2, 0.05);
    if (o.ramp) {
      const rl = Math.hypot(5, 3.0);
      const r = add(g, unitBox, rampMat, 0, 1.5, L / 2 + 2.5, 2.0, 0.15, rl);
      r.rotation.x = Math.atan2(3.0, 5);
      add(g, unitBox, postMat, 0, 0.75, L / 2 + 1.2, 1.8, 1.5, 0.15);
    }
  } else if (o.kind === "hurdle") {
    add(g, unitBox, barMat, 0, 0.75, 0, 2.0, 0.35, 0.15);
    for (const s of [-0.9, 0.9]) add(g, unitBox, postMat, s, 0.45, 0, 0.12, 0.9, 0.12);
  } else if (o.kind === "bar") {
    add(g, unitBox, barMat, 0, 2.1, 0, 2.0, 1.6, 0.15);
    for (const s of [-0.95, 0.95]) add(g, unitBox, postMat, s, 1.5, 0, 0.12, 3.0, 0.12);
  } else if (o.kind === "wall") {
    add(g, unitBox, wallMatO, 0, 1.5, 0, 2.0, 3.0, 1.0);
  }
  const hb = new THREE.LineSegments(hitboxGeo, hitboxMat);
  const top = o.top, bot = o.bot || 0;
  hb.scale.set(2.0, top - bot, o.kind === "train" ? o.len : o.depth * 2);
  hb.position.set(0, (top + bot) / 2, 0);
  hb.visible = false;
  g.add(hb);
  o.hb = hb;
  return g;
}

export function freezeMesh(o) {
  o.group.traverse((m) => { if (m.isMesh) m.material = iceMat; });
}

const coinGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.09, 18);
coinGeo.rotateX(Math.PI / 2);
const coinMat = new THREE.MeshStandardMaterial({ color: "#ffcc33", emissive: "#ff9900", emissiveIntensity: 0.45, metalness: 0.7, roughness: 0.25 });
export function makeCoin() { return new THREE.Mesh(coinGeo, coinMat); }

const keyMat = new THREE.MeshStandardMaterial({ color: "#29e0ff", emissive: "#29e0ff", emissiveIntensity: 1.2, metalness: 0.5, roughness: 0.2 });
const keyRing = new THREE.TorusGeometry(0.22, 0.07, 8, 16);
export function makeKey() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(keyRing, keyMat));
  const s = new THREE.Mesh(unitBox, keyMat); s.scale.set(0.09, 0.55, 0.09); s.position.y = -0.45; g.add(s);
  const t = new THREE.Mesh(unitBox, keyMat); t.scale.set(0.2, 0.09, 0.09); t.position.set(0.1, -0.62, 0); g.add(t);
  return g;
}

export const PU_COLORS = { magnet: "#ff3d3d", jetpack: "#ff9a1f", shield: "#29e0ff", multi: "#ffe600", boots: "#05ffa1" };
const puGeo = new THREE.IcosahedronGeometry(0.42, 0);
const ringGeo = new THREE.TorusGeometry(0.6, 0.05, 6, 24);
export function makePowerup(type) {
  const g = new THREE.Group();
  const c = PU_COLORS[type];
  g.add(new THREE.Mesh(puGeo, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.1, flatShading: true })));
  g.add(new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: c })));
  return g;
}

export { THREE };
