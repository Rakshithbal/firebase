// Y01 Option 2 preview: real 3D (three.js) — soft sun shadows, ambient occlusion, PBR-ish materials, tilt-shift depth of field.
// Same plan, beats and opening as the 2D version. World: X = plan x - 10, Z = 15 - plan y (front of plot toward +Z), Y up (feet).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const T = await (await fetch('timing.json')).json();
const K = beats(T); const pg = L.prog, ease = L.easeInOut;
const W2 = (x, y, z = 0) => new THREE.Vector3(x - 10, z, 15 - y);
const ACC = 0xEF4B06, H = 5.2, TH = 0.55;

// ---------- renderer / scene ----------
const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
gl.setPixelRatio(1); gl.setSize(1920, 1080); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 0.95; gl.outputColorSpace = THREE.SRGBColorSpace;
gl.domElement.id = 'gl'; document.body.appendChild(gl.domElement);
const scene = new THREE.Scene(); const BG = new THREE.Color('#EFE2CC'); scene.background = BG; scene.fog = new THREE.Fog(BG, 420, 900);
const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(16, 1920 / 1080, 20, 2000);

scene.add(new THREE.HemisphereLight('#FFF4E2', '#B9A184', 1.25));
const sun = new THREE.DirectionalLight('#FFE0B0', 3.6); sun.position.set(-38, 52, 40); sun.target.position.set(0, 0, 0);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 1, far: 160 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 6; scene.add(sun, sun.target);

const std = (c, r = 0.85, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, extra));
const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), std('#EADBC2', 1)); ground.rotation.x = -Math.PI / 2; ground.position.y = -1.25; ground.receiveShadow = true; scene.add(ground);

// canvas textures for floors and grass
function texCanvas(draw, w = 512, h = 512) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const wood = (base) => texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) { const y = r * 32; for (let k = -(r * 97 % 160); k < w; k += 160 + (r % 3) * 30) {
  x.fillStyle = `rgba(${rnd() > .5 ? '255,240,220' : '90,55,25'},${0.04 + rnd() * 0.07})`; x.fillRect(k, y, 160, 32); x.strokeStyle = 'rgba(80,50,25,0.25)'; x.strokeRect(k + 0.5, y + 0.5, 160, 32); }
  for (let g = 0; g < 30; g++) { x.strokeStyle = 'rgba(90,60,30,0.06)'; x.beginPath(); x.moveTo(0, y + rnd() * 32); x.lineTo(w, y + rnd() * 32); x.stroke(); } } });
const tile = (base) => texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(255,255,255,${rnd() * 0.08})`; x.fillRect(i * 64, j * 64, 64, 64); }
  x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
const grassT = texCanvas((x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#A9C08A'); g.addColorStop(1, '#93AD74'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { x.fillStyle = rnd() > .5 ? 'rgba(70,100,45,0.18)' : 'rgba(210,230,170,0.16)'; x.fillRect(rnd() * w, rnd() * h, 2, 3); } }, 1024, 1024);

// ---------- build the house ----------
const plot = new THREE.Group(); scene.add(plot);
const soil = std('#B49B7D', 0.95);
const slab = new THREE.Mesh(new THREE.BoxGeometry(20, 1.2, 30), [soil, soil, std('#FFFFFF', 0.95, { map: grassT }), soil, soil, soil]);
slab.position.y = -0.6; slab.receiveShadow = true; slab.castShadow = true; plot.add(slab);
const kerbM = std('#E6DFD2', 0.8);
[[10, 0.2, 20, 0.4], [10, 29.8, 20, 0.4], [0.2, 15, 0.4, 30], [19.8, 15, 0.4, 30]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), kerbM); m.position.copy(W2(x, y, 0.09)); m.receiveShadow = true; plot.add(m); });
const MATS = [wood('#CFA77C'), null, tile('#E7E1D6'), tile('#D2DFE0'), wood('#D6B892'), wood('#CDAF89')];
const floors = PLAN.rooms.map((r, i) => { const [x0, y0, x1, y1] = r.r, w = x1 - x0, d = y1 - y0;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), MATS[i] ? std('#FFFFFF', 0.6, { map: MATS[i].clone() }) : std('#CFCAC2', 0.8));
  if (MATS[i]) { m.material.map.repeat.set(w / 8, d / 8); m.material.map.needsUpdate = true; }
  m.position.copy(W2((x0 + x1) / 2, (y0 + y1) / 2, 0.06)); m.receiveShadow = true; plot.add(m); return m; });
// stairs treads
const stairs = new THREE.Group(); { const [x0, y0, x1] = PLAN.rooms[1].r; for (let k = 0; k < 8; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 1.6, 0.4 * (k + 1), 1), std(k % 2 ? '#C9C5BD' : '#BDB8AF', 0.7));
  s.position.copy(W2((x0 + x1) / 2, y0 + 1.5 + k, 0.2 * (k + 1))); s.castShadow = s.receiveShadow = true; stairs.add(s); } } plot.add(stairs);
// walls
const wallM = std('#F7F3EC', 0.9), capM = std('#4A4540', 0.6), capHot = std('#4A4540', 0.6, { emissive: new THREE.Color(ACC), emissiveIntensity: 0 });
const walls = PLAN.walls.map(([x0, y0, x1, y1, own]) => { const len = Math.hypot(x1 - x0, y1 - y0) + TH, g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, 1, TH), wallM); body.position.y = 0.5; body.castShadow = body.receiveShadow = true;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.01, 0.12, TH + 0.01), capHot); cap.castShadow = true;
  g.add(body, cap); g.position.copy(W2((x0 + x1) / 2, (y0 + y1) / 2)); g.rotation.y = -Math.atan2(-(y1 - y0), x1 - x0); g.rotation.y = Math.atan2(y1 - y0, x1 - x0) * 1; g.rotation.y = -Math.atan2(-(y1 - y0), (x1 - x0)) ; plot.add(g);
  return { g, body, cap, own }; });
// orientation fix: segment direction in world is (dx, -dy) on XZ; box length is along local X
walls.forEach((w, i) => { const [x0, y0, x1, y1] = PLAN.walls[i]; w.g.rotation.y = Math.atan2(y1 - y0, x1 - x0); });
// windows
const glassM = new THREE.MeshStandardMaterial({ color: '#9CC6E6', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.75, envMapIntensity: 1.5 });
const frameM = std('#3D3A36', 0.5);
const windows = PLAN.windows.map(([x0, y0, x1, y1]) => { const len = Math.hypot(x1 - x0, y1 - y0), g = new THREE.Group();
  const gl2 = new THREE.Mesh(new THREE.BoxGeometry(len, 2.6, TH + 0.08), glassM); gl2.position.y = 3.1; const fr = new THREE.Mesh(new THREE.BoxGeometry(len + 0.25, 0.18, TH + 0.12), frameM); fr.position.y = 1.75;
  const fr2 = fr.clone(); fr2.position.y = 4.45; g.add(gl2, fr, fr2); g.position.copy(W2((x0 + x1) / 2, (y0 + y1) / 2)); g.rotation.y = Math.atan2(y1 - y0, x1 - x0); plot.add(g); return g; });
// doors (pivot at hinge)
const doorM = std(ACC, 0.55);
const doors = PLAN.doors.map(([hx, hy, len, a0]) => { const pv = new THREE.Group(), d = new THREE.Mesh(new THREE.BoxGeometry(len, 4.6, 0.15), doorM); d.position.set(len / 2, 2.3, 0); d.castShadow = true; pv.add(d); pv.position.copy(W2(hx, hy)); plot.add(pv); return { pv, a0 }; });
// furniture
const FURN = [[0, 1.4, 7.6, 3.2, 12.2, 1.5, '#8A969A'], [0, 1.4, 7.6, 2.0, 12.2, 2.6, '#7C888C'], [0, 4.6, 8.8, 7.2, 11.0, 1.0, '#8B6A4E'], [0, 11.0, 8.2, 11.6, 11.8, 1.7, '#5E4E42'],
  [2, 1.3, 13.6, 3.3, 19.6, 2.8, '#F2EEE7'], [2, 5.8, 16.4, 9.2, 18.8, 2.4, '#9A7556'], [3, 17.2, 13.6, 18.6, 15.2, 2.4, '#F2EEE7'], [3, 17.6, 18.0, 18.6, 19.4, 1.3, '#FFFFFF'],
  [4, 3.8, 23.2, 9.0, 28.4, 1.5, '#EFE9DF'], [4, 3.8, 28.0, 9.0, 28.6, 3.0, '#8B6A4E'], [4, 1.3, 20.6, 2.9, 25.5, 4.6, '#BBA78F'], [5, 12.8, 23.5, 17.8, 28.4, 1.5, '#EFE9DF'], [5, 12.8, 28.0, 17.8, 28.6, 3.0, '#8B6A4E']];
const furn = FURN.map(([ri, x0, y0, x1, y1, h, c]) => { const m = new THREE.Mesh(new RoundedBoxGeometry(x1 - x0, h, y1 - y0, 3, Math.min(0.18, h / 4)), std(c, 0.75)); m.castShadow = m.receiveShadow = true;
  const g = new THREE.Group(); m.position.y = h / 2; g.add(m); g.position.copy(W2((x0 + x1) / 2, (y0 + y1) / 2)); plot.add(g); return { g, ri }; });
// pillows on beds
[[4, 4.4, 26.6, 8.4, 27.8], [5, 13.4, 26.8, 17.2, 27.8]].forEach(([ri, x0, y0, x1, y1]) => { const m = new THREE.Mesh(new RoundedBoxGeometry(x1 - x0, 0.45, y1 - y0, 3, 0.18), std('#FFFFFF', 0.9)); m.castShadow = true; const g = new THREE.Group(); m.position.y = 1.75; g.add(m); g.position.copy(W2((x0 + x1) / 2, (y0 + y1) / 2)); plot.add(g); furn.push({ g, ri }); });
// trees, hedge, plants
const leafM = [std('#6F9150', 0.9, { flatShading: true }), std('#7E9E5A', 0.9, { flatShading: true }), std('#5F8244', 0.9, { flatShading: true })], trunkM = std('#6B5340', 0.9);
function tree(x, y, r, h, k = 0) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.12, h, 8), trunkM); tr.position.y = h / 2; tr.castShadow = true; g.add(tr);
  [[0, 0, 0, 1], [-0.5, -0.2, 0.2, 0.72], [0.5, -0.15, -0.1, 0.75], [0.05, 0.35, -0.4, 0.7], [0, 0.55, 0.2, 0.6]].forEach(([dx, dy, dz, s], i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), leafM[(i + k) % 3]); m.position.set(dx * r, h + r * 0.5 + dy * r, dz * r); m.castShadow = true; m.receiveShadow = true; g.add(m); });
  g.position.copy(W2(x, y)); scene.add(g); return g; }
const trees = [tree(23.5, 11, 2.4, 4.2, 0), tree(6, 33.5, 2.2, 3.8, 1), tree(24, 27, 2.8, 5, 2), tree(-4, 31, 2.0, 3.6, 1)];
const hedge = []; for (let k = 0; k < 7; k++) hedge.push(tree(13.4 + k * 0.85, 0.5, 0.5, 0.15, k));
const plants = [tree(10.9, 4.2, 0.55, 0.9, 0), tree(10.6, 28.0, 0.5, 0.8, 1)];

// ---------- post ----------
const composer = new EffectComposer(gl, new THREE.WebGLRenderTarget(1920, 1080, { samples: 4, type: THREE.HalfFloatType }));
composer.addPass(new RenderPass(scene, camera));
const ao = new GTAOPass(scene, camera, 1920, 1080); ao.updateGtaoMaterial({ radius: 2.2, distanceExponent: 1.4, thickness: 2, scale: 1.2, samples: 12 }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); ao.blendIntensity = 0.9; composer.addPass(ao);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(960, 540), 0.18, 0.6, 0.92));
const hT = new ShaderPass(HorizontalTiltShiftShader), vT = new ShaderPass(VerticalTiltShiftShader); hT.uniforms.h.value = 0.8 / 1920; vT.uniforms.v.value = 0.8 / 1080; hT.uniforms.r.value = vT.uniforms.r.value = 0.52; composer.addPass(hT); composer.addPass(vT);
composer.addPass(new OutputPass());

// ---------- camera (same moves as the 2D opening) ----------
function camAt(t) { const intro = L.easeOut(pg(t, 0, 1.2)), orbit = ease(pg(t, K.L4 - 0.3, K.L5 + 0.4)), out = ease(pg(t, K.L5, K.L5 + 1.4));
  return { s: L.lerp(16, 21, intro) + 2 * ease(pg(t, K.L3, K.L4)) - 4.5 * out, yaw: -0.62 - 0.35 * orbit + 0.15 * (1 - intro), pitch: L.lerp(0.78, 0.9, intro) + 0.12 * out, tx: 960, ty: L.lerp(560, 470, out) }; }
function placeCam(c) { const el = Math.PI / 2 - c.pitch, d = 1080 / (c.s * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  const dx = -Math.sin(c.yaw), dz = Math.cos(c.yaw); camera.position.set(d * Math.cos(el) * dx, d * Math.sin(el), d * Math.cos(el) * dz); camera.lookAt(0, 0, 0);
  camera.setViewOffset(1920, 1080, -(c.tx - 960), -(c.ty - 540), 1920, 1080); camera.updateProjectionMatrix(); }
const scr = (x, y, z = 0) => { const v = W2(x, y, z).project(camera); return [(v.x + 1) * 960, (1 - v.y) * 540]; };

// ---------- animation state ----------
function update(t) {
  const sl = L.backOut(pg(t, 0.05, 0.75)); plot.scale.set(1, Math.max(0.001, sl), 1); plot.visible = sl > 0.01;
  floors.forEach((m, i) => { const a = pg(t, K.rooms[i] - 0.05, K.rooms[i] + 0.3); m.visible = a > 0.01; m.position.y = 0.06 + (1 - L.easeOut(a)) * 3; });
  stairs.visible = floors[1].visible; stairs.position.y = floors[1].position.y - 0.06;
  walls.forEach((w) => { const a = w.own < 0 ? L.easeOut(pg(t, K.L3 - 0.05, K.L3 + 0.7)) : L.easeOut(pg(t, K.rooms[w.own], K.rooms[w.own] + 0.55)); const h = Math.max(0.001, H * a);
    w.g.visible = a > 0.01; w.body.scale.y = h; w.body.position.y = h / 2; w.cap.position.y = h + 0.06; });
  capHot.emissiveIntensity = 2.2 * L.bump(t, K.wall + 0.15, 0.35);
  const wp = pg(t, K.window - 0.05, K.window + 0.5); windows.forEach((g, i) => { const p = L.easeOut(L.prog(wp, i * 0.08, i * 0.08 + 0.5)); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, p), 1); });
  glassM.emissive = new THREE.Color(ACC); glassM.emissiveIntensity = 0.6 * L.bump(t, K.window + 0.3, 0.4);
  const dp = pg(t, K.door - 0.05, K.door + 0.6); doors.forEach((d, i) => { const p = L.easeOut(L.prog(dp, i * 0.1, i * 0.1 + 0.5)); d.pv.visible = p > 0.01; d.pv.rotation.y = d.a0 + Math.PI / 2 * 0.75 * p; });
  furn.forEach((f) => { const a = pg(t, K.rooms[f.ri] + 0.15, K.rooms[f.ri] + 0.55); f.g.visible = a > 0.01; f.g.scale.setScalar(Math.max(0.001, L.backOut(a))); });
  trees.forEach((g, i) => { const a = L.backOut(pg(t, 0.4 + i * 0.12, 1.2 + i * 0.12)); g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, a)); });
  hedge.forEach((g, i) => { const a = L.backOut(pg(t, 0.9 + i * 0.05, 1.5 + i * 0.05)); g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, a)); });
  plants.forEach((g, i) => { const a = L.backOut(pg(t, K.rooms[i ? 4 : 0] + 0.3, K.rooms[i ? 4 : 0] + 0.7)); g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, a)); });
}

// ---------- 2D overlay ----------
const ctx = document.getElementById('c').getContext('2d'); const IMG = { markO: document.getElementById('markO'), logoO: document.getElementById('logoO') };
const INK = '#2B2A28', SOFT = '#7A7064';
let grain; { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d'), id = g.createImageData(512, 512); let r = 11; for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; id.data[i] = id.data[i + 1] = id.data[i + 2] = r % 256; id.data[i + 3] = 20; } g.putImageData(id, 0, 0); }
const KEY = new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes']);
function caps(t) { const l = T.lines.find((l) => t >= l.start - 0.15 && t <= l.end + 0.25); if (!l) return;
  const ch = []; let cur = []; l.words.forEach((w, i) => { cur.push(w); const n = l.words.length - i - 1; if ((cur.length >= 7 && n > 2) || (/[,:;]$/.test(w.w) && cur.length >= 4 && n > 2)) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
  let k = ch.findIndex((c) => t < c[c.length - 1].e + 0.05); if (k < 0) k = ch.length - 1; const words = ch[k], a = pg(t, l.start - 0.15, l.start + 0.05) * (1 - pg(t, l.end + 0.1, l.end + 0.25)), size = 38, y = 1008;
  ctx.save(); ctx.font = `700 ${size}px "Inter"`; const sp = size * 0.28, ws = words.map((w) => ctx.measureText(w.w).width), tot = ws.reduce((s, x) => s + x, 0) + sp * (ws.length - 1);
  ctx.globalAlpha = a; ctx.fillStyle = 'rgba(32,30,27,0.62)'; ctx.beginPath(); ctx.roundRect(960 - tot / 2 - 30, y - size * 0.85, tot + 60, size * 1.7, 999); ctx.fill(); let x = 960 - tot / 2; ctx.textBaseline = 'middle';
  words.forEach((w, i) => { const on = t >= w.s - 0.04, key = KEY.has(L.norm(w.w)), pop = L.bump(t, w.s + 0.05, 0.09); ctx.fillStyle = on ? (key ? B.orange : '#fff') : 'rgba(255,255,255,0.55)';
    ctx.save(); ctx.translate(x + ws[i] / 2, y - pop * 6); ctx.scale(1 + pop * 0.06, 1 + pop * 0.06); ctx.fillText(w.w, -ws[i] / 2, 0); ctx.restore(); x += ws[i] + sp; }); ctx.restore(); }
function overlay(t) {
  const fd = 1 - pg(t, K.L3, K.L3 + 0.4), d1 = pg(t, K.d20, K.d20 + 0.25) * fd, d2 = pg(t, K.d30, K.d30 + 0.25) * fd, e1 = scr(10, -2.6), e2 = scr(22.8, 15);
  L.tag(ctx, '20 ft', e1[0], e1[1], 34, '#fff', INK, d1, L.backOut(d1)); L.tag(ctx, '30 ft', e2[0], e2[1], 34, '#fff', INK, d2, L.backOut(d2));
  const ci = pg(t, K.six - 0.05, K.six + 0.2), cf = 1 - pg(t, K.L3 - 0.1, K.L3 + 0.3);
  if (ci > 0 && cf > 0) { const v = Math.round(600 * L.easeOut(pg(t, K.six, K.hundred))), land = L.bump(t, K.hundred, 0.12), p = scr(10, 15, 7 + Math.sin(t * 2) * 0.3);
    ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1); ctx.fillStyle = 'rgba(255,252,246,0.92)'; ctx.shadowColor = 'rgba(60,40,20,0.22)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.beginPath(); ctx.roundRect(-170, -95, 340, 190, 28); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1); L.text(ctx, String(v), 0, -14, 128, B.orange, 700, 'center', 1, 'Cormorant'); L.text(ctx, 'SQ FT', 0, 58, 22, SOFT, 600, 'center', pg(t, K.sq - 0.05, K.sq + 0.2), 'Inter', 6); ctx.restore(); }
  const qi = pg(t, K.think - 0.05, K.think + 0.3), qo = 1 - pg(t, K.L3 - 0.1, K.L3 + 0.2); if (qi > 0 && qo > 0) { const tg = pg(t, K.too - 0.08, K.too + 0.25); L.tag(ctx, 'too small?', 450, 430, 56, '#fff', B.orange, tg * qo, L.backOut(tg)); }
  const lab = pg(t, K.rooms[0], K.rooms[0] + 0.3) * (1 - pg(t, K.L4 + 0.2, K.L4 + 0.6));
  if (lab > 0) PLAN.rooms.forEach((r, i) => { const a = lab * pg(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3); if (a <= 0) return; const [x0, y0, x1, y1] = r.r, b = scr((x0 + x1) / 2, (y0 + y1) / 2, 0.3), p = scr((x0 + x1) / 2, (y0 + y1) / 2, H + 3.4);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(43,42,40,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(p[0], p[1] + 14); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(b[0], b[1], 3.5, 0, 7); ctx.fill();
    ctx.shadowColor = 'rgba(255,250,240,0.95)'; ctx.shadowBlur = 12; L.text(ctx, r.n.charAt(0) + r.n.slice(1).toLowerCase(), p[0], p[1], 34, INK, 700, 'center', 1, 'Cormorant'); ctx.restore(); });
  const lo = 1 - pg(t, K.L5 - 0.3, K.L5), ta = pg(t, K.trick - 0.05, K.trick + 0.3) * lo;
  if (ta > 0) { L.text(ctx, 'The trick:', 230, 330, 44, SOFT, 700, 'left', ta); L.text(ctx, 'placement.', 228, 396, 86, INK, 700, 'left', pg(t, K.space, K.space + 0.3) * lo, 'Cormorant'); }
  [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]].forEach(([s, tt], i) => { const a = pg(t, tt - 0.05, tt + 0.2) * lo; if (a <= 0) return; const y = 500 + i * 80, hot = L.bump(t, tt + 0.2, 0.4);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = hot > 0.2 ? B.orange : INK; ctx.beginPath(); ctx.arc(250, y, 10, 0, 7); ctx.fill(); ctx.restore(); L.text(ctx, s, 278, y, 50, INK, 700, 'left', a, 'Cormorant'); });
  const ti = pg(t, K.L5 + 0.5, K.L5 + 0.9);
  if (ti > 0) { const e = L.easeOut(ti); L.text(ctx, '20×30 House Plan', 960, 780 + (1 - e) * 30, 112, INK, 700, 'center', e, 'Cormorant'); ctx.save(); ctx.globalAlpha = e; ctx.fillStyle = B.orange; ctx.fillRect(960 - 260 * e, 846, 520 * e, 5); ctx.restore();
    const c1 = pg(t, K.work - 0.1, K.work + 0.2), c2 = pg(t, K.mistakes - 0.1, K.mistakes + 0.2); L.tag(ctx, '✓ layout ideas that work', 700, 902, 32, '#fff', INK, c1, L.backOut(c1)); L.tag(ctx, '✗ mistakes that waste space', 1230, 902, 32, '#fff', B.orange, c2, L.backOut(c2)); }
  const na = pg(t, K.rooms[0], K.rooms[0] + 0.4); if (na > 0) L.text(ctx, 'Example layout · check setbacks with your local authority', 60, 74, 24, SOFT, 600, 'left', na);
  caps(t); bnbMark(ctx, t, K, IMG.markO, 1);
}
window.renderAt = function (t) {
  update(t); placeCam(camAt(t)); composer.render();
  ctx.drawImage(gl.domElement, 0, 0, 1920, 1080);
  const vg = ctx.createRadialGradient(960, 520, 520, 960, 540, 1180); vg.addColorStop(0, 'rgba(60,40,15,0)'); vg.addColorStop(1, 'rgba(60,40,15,0.22)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, 1920, 1080);
  overlay(t);
  const f = Math.floor(t * 30); ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.5; ctx.translate(-((f * 137) % 512), -((f * 241) % 512)); ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.fillRect(0, 0, 2432, 1592); ctx.restore();
};
await document.fonts.load('700 40px Cormorant'); await document.fonts.ready;
await Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => (i.onload = r)))));
window.READY = true;
