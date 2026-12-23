// Y01 FULL (4:39) — locked warm tile v3 opening (0–20 s) + chapters 1–6 from y01/chapters/chN.js.
// Chapter contract (see chapters/README.md): default export (env) => ({ from, to, keys, update(t), draw(t), words }).
// Rules: camera = held framings joined by slow pushes (env.HOLD keys only), objects move while the camera rests.
// (was: 10 s tile-style teaser v2 (reference camera rules: held framings, objects move, camera rests), warm one-colour world. City block + garden around the hero plot; warm interior.
// The plot is a floating rounded tile with a glowing inset line; the hook lives on a floating glass panel;
// the walk-through opens through a diamond "portal" in the tile, then cranes up over the bed back to the iso view.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, camSpline, monoSkin, BRAND } from '../kit/core.js';
import { buildHouse, overlays } from '../kit/house.js';
import { makeFurniture } from '../kit/furniture.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, timeline, U } from '../kit/ui.js';

const T = await (await fetch('timing.json')).json();
const plan = await (await fetch('../plans/20x30_2bhk.json')).json();
const stage = createStage({ look: 'sand' });
const O = createOverlay(document.getElementById('c')); const ctx = O.ctx; const mark = document.getElementById('mark');
const tl = timeline(T); const house = buildHouse(plan); const W = house.W;
const WARM = { dark: '#8E4524', light: '#FFE1C2', mint: '#B3A35E' };
monoSkin(house.plot, WARM); house.trees.forEach((tr) => monoSkin(tr.g, WARM)); (house.hedge || []).forEach((h) => monoSkin(h.g, WARM));   // outside goes one-colour; the inside of the home stays warm and natural
const city = buildCity(W), garden = buildGarden(W); stage.scene.add(city.group, garden.group); city.group.scale.x = -1; garden.group.scale.x = -1;   // mirror the block so the tall neighbour sits on the far side and never blocks the plot
const WARM2 = { dark: '#B5714A', light: '#EDBD92', mint: '#BDAE70' };   // quieter: low contrast so the hero plot leads
monoSkin(city.group, WARM2); monoSkin(garden.group, WARM2);
const sun0 = stage.sun.intensity, hemi0 = stage.hemi.intensity;
const INK = '#FFFFFF', DEEP = '#5A2A12', BROWN = '#4A2410';

const K = { L2: tl.start('L2'), L3: tl.start('L3'), L4: tl.start('L4'), L5: tl.start('L5'),
  d20: tl.word('L1', 'twenty'), d30: tl.word('L1', 'thirty'), six: tl.word('L1', 'six'), hundred: tl.wordEnd('L1', 'hundred'),
  too: tl.word('L2', 'too'), wall: tl.word('L4', 'wall'), door: tl.word('L4', 'door'), window: tl.word('L4', 'window'), work: tl.word('L5', 'work'), mistakes: tl.word('L5', 'mistakes') };
K.rooms = [0, 1, 2, 3, 4, 5].map((i) => K.L3 + 0.1 + i * 0.1);
const PORTAL = [K.rooms[5] + 0.25, K.rooms[5] + 0.65];   // diamond opens in the tile and swallows the view
const BACK = [K.wall - 0.55, K.wall + 0.85], END = BACK[1];   // walk-through runs from the portal until it cranes back out over the house
const KEYW = [K.hundred, K.too, K.wall, K.door, K.window, K.L5 + 0.5];
const smooth = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)));

// ---- the tile: rounded slab under the plot + glowing inset line (orange → red, like a light strip)
const FT = W(0, 0, 0).distanceTo(W(1, 0, 0));
const ax = W(1, 0, 0).sub(W(0, 0, 0)).normalize(), az = W(0, 1, 0).sub(W(0, 0, 0)).normalize();
const tileRoot = new THREE.Group(); tileRoot.add(house.root); stage.scene.add(tileRoot);
const M = 3.2, TH = 2.4, TW = (20 + 2 * M) * FT, TD = (30 + 2 * M) * FT;
const tileMat = new THREE.MeshStandardMaterial({ color: '#F2B88A', roughness: 0.5 });
const tile = new THREE.Mesh(new RoundedBoxGeometry(TW, TH * FT, TD, 6, 1.4 * FT), tileMat); tile.castShadow = tile.receiveShadow = true;
const basis = new THREE.Matrix4().makeBasis(ax, new THREE.Vector3(0, 1, 0), az); tile.quaternion.setFromRotationMatrix(basis);
const C0 = W(10, 15, 0); tile.position.copy(C0).add(new THREE.Vector3(0, -TH * FT / 2 - 0.02 * FT, 0)); tileRoot.add(tile);
{ // inset light strip
  const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
  const ow = TW - 2.2 * FT, od = TD - 2.2 * FT, lw = 0.32 * FT; const sh = rr(ow, od, 2.2 * FT); sh.holes.push(rr(ow - 2 * lw, od - 2 * lw, 2.2 * FT - lw));
  const g = new THREE.ShapeGeometry(sh, 24); const pos = g.attributes.position, col = []; const c1 = new THREE.Color('#FFC044'), c2 = new THREE.Color('#FF3A1C');
  for (let i = 0; i < pos.count; i++) { const k = (pos.getX(i) / ow + 0.5) * 0.6 + (pos.getY(i) / od + 0.5) * 0.4; const c = c1.clone().lerp(c2, k); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const strip = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); strip.rotation.x = -Math.PI / 2;
  const holder = new THREE.Group(); holder.quaternion.copy(tile.quaternion); holder.position.copy(C0).add(new THREE.Vector3(0, 0.03 * FT, 0)); holder.add(strip); tileRoot.add(holder);
  // keep the strip only on the rim (outside the plot): it is drawn on the tile top, the plot slab sits inside it
}
stage.ground.position.y = tile.position.y - TH * FT / 2 - 0.01;

// ---- floating glass panel (canvas texture, always faces the camera)
const pc = document.createElement('canvas'); pc.width = 1200; pc.height = 600; const px = pc.getContext('2d');
const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
const panel = new THREE.Mesh(new THREE.PlaneGeometry(18 * FT, 9 * FT), new THREE.MeshBasicMaterial({ map: ptex, transparent: true, toneMapped: false, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
panel.renderOrder = 5; stage.scene.add(panel);
let lastPanel = '';
function drawPanel(big, small, bigColor, key) {
  if (key === lastPanel) return; lastPanel = key; px.clearRect(0, 0, 1200, 600);
  px.save(); px.fillStyle = 'rgba(74,32,12,0.94)'; px.strokeStyle = 'rgba(255,222,190,0.6)'; px.lineWidth = 3; px.beginPath(); px.roundRect(20, 20, 1160, 560, 48); px.fill(); px.stroke(); px.restore();
  px.strokeStyle = BRAND.orange; px.lineWidth = 10; px.lineCap = 'round'; const b = 70;   // corner brackets
  [[60, 60, 1, 1], [1140, 60, -1, 1], [60, 540, 1, -1], [1140, 540, -1, -1]].forEach(([x, y, sx, sy]) => { px.beginPath(); px.moveTo(x, y + sy * b); px.lineTo(x, y); px.lineTo(x + sx * b, y); px.stroke(); });
  px.fillStyle = bigColor; px.textAlign = 'center'; px.textBaseline = 'middle'; px.font = '700 230px Cormorant'; px.shadowColor = 'rgba(40,15,5,0.35)'; px.shadowBlur = 18; px.fillText(big, 600, small ? 250 : 300);
  if (small) { px.shadowBlur = 0; px.font = '800 64px Inter'; px.fillStyle = 'rgba(255,255,255,0.9)'; px.letterSpacing = '10px'; px.fillText(small, 600, 455); px.letterSpacing = '0px'; }
  ptex.needsUpdate = true;
}

// ---- camera: calm locked iso with slow drift (reference grammar), plus the walk-through
const HOLD = (t, k) => Object.assign({ t }, k);
const LIFT = new THREE.Vector3(0, 1.6 * FT, 0), WL = (x, y, z = 0) => W(x, y, z).add(LIFT);   // the hero tile is lifted
let panelSpec = null, cityOverride = null;
function card(x, y, w, h, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(74,32,12,0.88)'; ctx.strokeStyle = 'rgba(255,222,190,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.stroke(); ctx.restore(); }
function chapterCard(t, n, title, t0, dur = 3.2) { const a = U.prog(t, t0, t0 + 0.4) * (1 - U.prog(t, t0 + dur - 0.4, t0 + dur)); if (a <= 0) return; const e = U.easeOut(U.prog(t, t0, t0 + 0.5));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(-40 * (1 - e), 0); card(70, 120, 560, 150, 1); O.text('CHAPTER ' + n, 110, 165, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text(title, 110, 225, 58, INK, 700, 'left', 1, 'Cormorant');
  ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 252, 120 * e, 4); ctx.restore(); }
const env = { THREE, U, BRAND, stage, house, plan, W, WL, FT, LIFT, tl, T, O, ctx, city, garden, ov: overlays(house), HOLD, smooth, INK, DEEP, BROWN, makeFurniture,
  ring: (...a) => ring(...a), slam: (...a) => slam(...a), flash: (...a) => flash(...a), card, chapterCard, scr: (x, y, z = 0) => stage.project(WL(x, y, z)),
  panel: (spec) => { panelSpec = spec; }, setCity: (v) => { cityOverride = v; }, mono: (obj, pal) => monoSkin(obj, pal || WARM2), tile: null };
const CH = (await Promise.all([1, 2, 3, 4, 5, 6].map((n) => import(`./chapters/ch${n}.js`).then((m) => m.default(env)).catch((e) => { console.warn('chapter', n, e); return null; })))).filter(Boolean);
const chapterKeys = CH.flatMap((c) => c.keys || []).filter((k) => k.t > K.L5 + 6.6).sort((a, b) => a.t - b.t);
const A = { s: 8.0, yaw: -0.60, pitch: 0.98, tx: 960, ty: 560 }, A2 = { s: 8.5, yaw: -0.62, pitch: 0.98, tx: 960, ty: 565 };      // wide: the block
const B = { s: 17, yaw: -0.70, pitch: 0.95, tx: 960, ty: 640 }, B2 = { s: 18.2, yaw: -0.74, pitch: 0.95, tx: 960, ty: 640 };      // the plot + panel
const C = { s: 25, yaw: -0.84, pitch: 0.94, tx: 1000, ty: 600 }, C2 = { s: 25.6, yaw: -0.86, pitch: 0.94, tx: 1000, ty: 600 };    // the house
const D = { s: 27, yaw: -1.30, pitch: 0.86, tx: 1250, ty: 600 }, D2 = { s: 28, yaw: -1.38, pitch: 0.86, tx: 1250, ty: 600 };    // placement: house right, list left
const E = { s: 25, yaw: -1.28, pitch: 1.0, tx: 960, ty: 360 }, E2 = { s: 25.5, yaw: -0.95, pitch: 1.02, tx: 960, ty: 355 };       // title: slow orbit above the block
const rig = camSpline([HOLD(0, A), HOLD(1.6, A2), HOLD(2.7, B), HOLD(6.0, B2), HOLD(6.8, C), HOLD(PORTAL[0], C2), HOLD(BACK[1], D), HOLD(K.L5 - 0.3, D2), HOLD(K.L5 + 1.6, E), HOLD(K.L5 + 6.5, E2), ...(chapterKeys.length ? chapterKeys : [HOLD(400, E2)])]);
const fovFor = (pos) => { const d = pos.length(); return 16 + 44 * smooth((85 - d) / 55); };
const O3 = new THREE.Vector3(0, 0, 0);
const rB = rig(BACK[1]), BED = WL(5.5, 25, 0), OH = W(10, 15, 0).add(LIFT);
const path2 = new THREE.CatmullRomCurve3([WL(6.4, -8, 4.6), WL(6.4, -0.5, 4.3), WL(6.8, 5, 4.2), WL(8.4, 9.6, 4.2), WL(11.0, 12.0, 4.2), WL(11.5, 14.2, 4.2),
  WL(11.5, 17.0, 4.2), WL(11.2, 19.8, 4.2), WL(9.6, 22.8, 4.8), WL(9.4, 24.2, 9.5), WL(10, 28, 17), stage.rigPose(rB)], false, 'centripetal');
const WALK_DOORS = (i) => (i === 0 ? 1 : i === 4 ? -1 : 0.06);
const BEATS = [[WL(6.4, -2, 4.3), 0.3], [WL(9.7, 11.0, 4.2), 0.45], [WL(11.5, 15.5, 4.2), 0.5], [WL(9.4, 24.2, 9.5), 0.4]];
const WARP = (() => { const N = 600, pts = [], cum = [0], Cc = W(10, 15, 0);
  for (let i = 0; i <= N; i++) pts.push(path2.getPoint(i / N));
  for (let i = 1; i <= N; i++) { const d = pts[i].distanceTo(pts[i - 1]), r = (pts[i].distanceTo(Cc) + pts[i - 1].distanceTo(Cc)) / 2 / FT; const mid = pts[i].clone().add(pts[i - 1]).multiplyScalar(0.5); let hold = 0; BEATS.forEach(([b, k]) => { const q = mid.distanceTo(b) / FT; hold = Math.max(hold, k * Math.exp(-(q * q) / 9)); });
    const speed = (1 + 9 * smooth((r - 24) / 36)) * (1 - hold); cum.push(cum[i - 1] + d / speed); }
  const tot = cum[N]; return (u) => { const target = u * tot; let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] < target) lo = m; else hi = m; }
    return (lo + (target - cum[lo]) / Math.max(1e-9, cum[hi] - cum[lo])) / N; }; })();
function freeCam(t) { const v = WARP(smooth(U.prog(t, PORTAL[0], END))); const pos = path2.getPoint(v), ahead = new THREE.Vector3(); [0.02, 0.035, 0.05, 0.065].forEach((k) => ahead.add(path2.getPoint(Math.min(1, v + k)))); ahead.multiplyScalar(0.25);
  const w = smooth((v - 0.74) / 0.14); const look = ahead.clone().lerp(BED, smooth((v - 0.5) / 0.2)).lerp(OH, w);
  const edge = smooth((v - 0.88) / 0.12), tx = U.lerp(960, rB.tx, edge), ty = U.lerp(540, rB.ty, edge), lens = 1 - smooth((v - 0.8) / 0.2);
  stage.setFree({ pos, look, fov: 16 + (fovFor(pos) - 16) * lens, near: pos.length() > 120 ? 20 : 0.3, tx, ty }); }
function camAt(t) { if (t >= PORTAL[1] && t < BACK[1]) { freeCam(t); return 'free'; } stage.setCam(rig(t)); return 'rig'; }

// ---- 2D helpers
function ring(p, t, t0, col = BRAND.orange, r0 = 18, r1 = 160) { const u = U.prog(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = 7 * (1 - u) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], U.lerp(r0, r1, U.easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }
function slam(s, x, y, size, t, t0, color = INK, font = 'Cormorant', align = 'center') {
  const a = U.prog(t, t0 - 0.02, t0 + 0.12); if (a <= 0) return; const e = U.prog(t, t0, t0 + 0.4), sc = U.lerp(1.25, 1, U.easeOut(e));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px "${font}"`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,40,45,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6; ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore(); }
function flash(t, t0, a = 0.12) { const b = U.bump(t, t0 + 0.05, 0.1); if (b < 0.01) return; ctx.save(); ctx.globalAlpha = a * b; ctx.fillStyle = '#F2FFFF'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
const scr = (x, y, z = 0) => stage.project(W(x, y, z));

const acc = document.createElement('canvas'); acc.width = 1920; acc.height = 1080; const axc = acc.getContext('2d');
const tmp = document.createElement('canvas'); tmp.width = 1920; tmp.height = 1080; const tx2 = tmp.getContext('2d');
let DIM = 0;
const cityLevel = (t) => cityOverride != null ? cityOverride : 1 - smooth(U.prog(t, K.L5 + 0.2, K.L5 + 1.5)) + smooth(U.prog(t, 21.2, 22.4));
function sceneAt(t) {
  panelSpec = null; cityOverride = null; CH.forEach((c) => c.pre && c.pre(t));
  // tile drops in from above and settles with a small overshoot
  city.set(t); garden.set(t); city.group.scale.y = Math.max(0.001, cityLevel(t));   // neighbours sink away for the title: the hero house ends alone
  const dr = U.prog(t, 0.55, 1.25); tileRoot.visible = dr > 0.001; tileRoot.position.y = (1 - U.backOut(dr)) * 14 * FT + 1.6 * FT;   // hero tile floats a little above the neighbours
  tileRoot.scale.setScalar(U.lerp(0.85, 1, U.easeOut(dr)) * (1 - 0.06 * U.bump(t, K.too + 0.25, 0.45)));
  house.ground.doors.forEach((d, i) => (d.open = t < BACK[1] + 0.2 ? WALK_DOORS(i) : (i === 0 ? 0.35 : 0.06)));
  house.buildIn(t, { slab: [0.9, 1.4], shell: [K.L3, K.L3 + 0.55], rooms: K.rooms, door: [PORTAL[0] - 0.4, PORTAL[0]], window: [K.window - 0.05, K.window + 0.45], landscape: [1.1, 1.7] });
  house.trees.forEach((tr, i) => (tr.g.rotation.z = Math.sin(t * 1.4 + i * 1.7) * 0.025));
  DIM = Math.max(...KEYW.map((k) => U.bump(t, k + 0.2, 0.34))); stage.sun.intensity = sun0 * (1 - 0.3 * DIM); stage.hemi.intensity = hemi0 * (1 - 0.3 * DIM);
  house.glowWalls(3.2 * U.bump(t, K.wall + 0.15, 0.34)); house.glowWindows(1.4 * U.bump(t, K.window + 0.25, 0.36));
  house.ground.doorMaterial.emissiveIntensity = 0.25 + 2.2 * U.bump(t, K.door + 0.3, 0.36);
  stage.setAO(U.prog(t, K.L3 - 0.1, K.L3 + 0.5));
  // glass panel: 20 × 30 → 600 SQ FT → too small?, then it shrinks into the tile as the walls rise
  const pin = U.prog(t, 1.3, 1.7), pout = U.prog(t, K.L3 - 0.25, K.L3 + 0.15);
  const scl = Math.max(0.0001, U.backOut(pin) * (1 - smooth(pout))); panel.visible = scl > 0.01; panel.scale.setScalar(scl * Math.min(2.8, Math.max(1, 27 / rig(t).s)) * (1 + 0.06 * U.bump(t, K.hundred, 0.12) + 0.08 * U.bump(t, K.too + 0.1, 0.12)));
  panel.position.copy(W(12, 13, 21 + Math.sin(t * 1.6) * 0.5 - 14 * smooth(pout))); panel.quaternion.copy(stage.camera.quaternion);
  const r = camAt(t); CH.forEach((c) => c.update && c.update(t));
  if (t > 20 && panelSpec) { const s = panelSpec; panel.visible = (s.alpha ?? 1) > 0.01; panel.position.copy(WL(...(s.pos || [10, 15, 18]))); panel.scale.setScalar(Math.max(0.0001, (s.scale ?? 1) * Math.min(2.8, Math.max(1, 27 / rig(t).s)))); drawPanel(s.big || '', s.small || '', s.color || INK, s.key || (s.big + '|' + s.small)); }
  else if (t > 20) panel.visible = false;
  panel.quaternion.copy(stage.camera.quaternion);
  if (cityOverride != null) city.group.scale.y = Math.max(0.001, cityOverride);
  if (t > 20) return r;
  if (t < K.six) drawPanel('20 × 30', 'FEET', INK, 'a');
  else if (t < K.L2) { const v = Math.round(600 * U.easeOut(U.prog(t, K.six, K.hundred))); drawPanel(String(v), 'SQ FT', v === 600 ? '#FFD9C2' : INK, 'n' + v); }
  else drawPanel('too small?', '', '#FF7A3D', 'q');
  return r;
}
window.renderAt = function (t) {
  const inPortal = t >= PORTAL[0] && t < PORTAL[1];
  sceneAt(t - 1 / 60); const p0 = stage.camera.position.clone(); sceneAt(t); const moved = p0.distanceTo(stage.camera.position);
  const n = !inPortal && moved > 0.35 ? 6 : 1;
  for (let i = 0; i < n; i++) { if (i) sceneAt(t - i / 540); const img = stage.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
  axc.globalAlpha = 1; if (n > 1) sceneAt(t);
  if (inPortal) { // render the walk-through start and show it inside a growing diamond centred on the front door
    const u = smooth(U.prog(t, PORTAL[0], PORTAL[1])); const c = stage.project(W(5.5, 3, 1.6)); const R = U.lerp(0, 2600, Math.pow(u, 1.6));
    freeCam(PORTAL[1]); const img = stage.render(); tx2.clearRect(0, 0, 1920, 1080); tx2.drawImage(img, 0, 0); stage.setCam(rig(t));
    axc.save(); axc.beginPath(); axc.moveTo(c[0], c[1] - R * 0.58); axc.lineTo(c[0] + R, c[1]); axc.lineTo(c[0], c[1] + R * 0.58); axc.lineTo(c[0] - R, c[1]); axc.closePath();
    axc.save(); axc.clip(); axc.drawImage(tmp, 0, 0); axc.restore();
    axc.strokeStyle = BRAND.orange; axc.lineWidth = 14 * (1 - u) + 2; axc.shadowColor = 'rgba(255,90,20,0.9)'; axc.shadowBlur = 30; axc.stroke(); axc.restore(); }
  O.base(acc);
  if (DIM > 0.02) { ctx.save(); ctx.globalAlpha = 0.12 * DIM; ctx.fillStyle = '#2A1208'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
  flash(t, 0.6, 0.12); flash(t, K.hundred, 0.1); flash(t, K.too, 0.1);
  // edge measures on the tile
  const mode = t < PORTAL[0] ? 'rig' : 'free';
  if (mode === 'rig' && t < K.L3) { const fd = 1 - U.prog(t, K.L3 - 0.4, K.L3), e1 = scr(10, -2.6, 1.6), e2 = scr(22.8, 15, 1.6), d1 = U.prog(t, 1.3, 1.5) * fd, d2 = U.prog(t, 1.45, 1.65) * fd;
    O.tag('20 ft', e1[0], e1[1], 40, '#fff', DEEP, d1, U.backOut(d1)); O.tag('30 ft', e2[0], e2[1], 40, '#fff', DEEP, d2, U.backOut(d2)); }
  // rooms land with rings and white labels
  if (mode === 'rig' && t < PORTAL[0]) plan.rooms.forEach((r, i) => { const [x0, y0, x1, y1] = r.r, b = scr((x0 + x1) / 2, (y0 + y1) / 2, 0.3); ring(b, t, K.rooms[i] + 0.05, BRAND.orange, 10, 100);
    const a = U.prog(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3) * (1 - U.prog(t, K.rooms[i] + 1.1, K.rooms[i] + 1.4)) * (1 - U.prog(t, PORTAL[0] - 0.3, PORTAL[0]));  });
  // placement list
  const lo = 1 - U.prog(t, K.L5 - 0.3, K.L5);
  if (lo > 0 && t > BACK[1] - 0.05) card(140, 245, 640, 490, lo * U.easeOut(U.prog(t, BACK[1] - 0.05, BACK[1] + 0.3)));
  if (lo > 0 && t > BACK[1] - 0.05) { ctx.save(); ctx.globalAlpha = lo; slam('placement.', 200, 340, 110, t, BACK[1], INK, 'Cormorant', 'left'); ctx.restore();
    [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]].forEach(([s, tt], i) => { const a = U.prog(t, tt - 0.05, tt + 0.12); if (a <= 0) return; const y = 480 + i * 92, hot = U.bump(t, tt + 0.2, 0.45);
      ctx.save(); ctx.globalAlpha = a * lo; ctx.fillStyle = hot > 0.2 ? BRAND.orange : INK; ctx.beginPath(); ctx.arc(250, y, 12 + hot * 7, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = lo; O.text(s, 284, y, 62, hot > 0.4 ? '#FF8A4C' : INK, 700, 'left', a, 'Cormorant'); ctx.restore(); ring([250, y], t, tt, BRAND.orange, 6, 34); flash(t, tt, 0.05); }); }
  // title
  const TF = 1 - U.prog(t, 20.4, 21.1); ctx.save(); ctx.globalAlpha = TF;
  if (t > K.L5 + 0.45 && TF > 0) card(400, 728, 1120, 180, U.easeOut(U.prog(t, K.L5 + 0.4, K.L5 + 0.7)));
  if (t > K.L5 + 0.45 && TF > 0) { slam('20×30 House Plan', 960, 820, 140, t, K.L5 + 0.5); const e = U.easeOut(U.prog(t, K.L5 + 0.7, K.L5 + 1.0));
    ctx.save(); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 330 * e, 878, 660 * e, 7); ctx.restore();
    const c1 = U.prog(t, K.work - 0.1, K.work + 0.12), c2 = U.prog(t, K.mistakes - 0.1, K.mistakes + 0.12);
    O.tag('✓ layout ideas that work', 660, 930, 40, '#fff', DEEP, c1 * TF, U.backOut(c1)); O.tag('✗ mistakes that waste space', 1270, 930, 40, '#fff', BRAND.orange, c2 * TF, U.backOut(c2)); }
  ctx.restore();
  CH.forEach((c) => { if (t >= c.from - 0.4 && t < c.to + 0.4 && c.draw) { ctx.save(); c.draw(t); ctx.restore(); } });
  O.note('Example layout · check setbacks with your local authority', U.prog(t, K.rooms[0], K.rooms[0] + 0.4), 'rgba(90,40,15,0.85)');
  { const lb = smooth(U.prog(t, PORTAL[1] - 0.1, PORTAL[1] + 0.5)) * (1 - smooth(U.prog(t, BACK[1] - 0.6, BACK[1]))); if (lb > 0) { ctx.fillStyle = '#2A1208'; const h = 120 * lb; ctx.fillRect(0, 0, 1920, h); ctx.fillRect(0, 1080 - h, 1920, h); O.text('WALK-THROUGH', 960, h - 60, 26, 'rgba(255,236,215,0.85)', 700, 'center', lb, 'Inter', 8); } }
  { const g = ctx.createRadialGradient(960, 540, 560, 960, 540, 1200); g.addColorStop(0, 'rgba(60,25,8,0)'); g.addColorStop(1, 'rgba(60,25,8,0.28)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
  O.captions(T, t, new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes', ...CH.flatMap((c) => c.words || [])]));
  O.endCard(document.getElementById('logo'), t, T.endcard, '#F3E3CF');
  O.mark(mark); O.grain(t);
};
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready;
window.READY = true; window.GPU = stage.gpu;
