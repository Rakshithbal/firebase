// Y05 FULL — Vaastu basics for building a house: one 30×40 single-storey 2BHK (plans/30x40_y05.json; road on the y=0 side = EAST by default) + kit/vaastu.js pieces.
// light strip, city block + garden around it, dark glass cards, held camera framings joined by slow pushes.
// Every part of the video (opening included) is a chapter module: chapters/ch0.js … ch7.js. Contract: ../y01/chapters/README.md,
// plus the Y02 notes in chapters/README.md here.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, camSpline, monoSkin, BRAND } from '../kit/core.js';
import { buildHouse, overlays } from '../kit/house.js';
import { makeFurniture } from '../kit/furniture.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { compassRose, zones, kolam, road, sump, overheadTank, beam } from '../kit/vaastu.js';
import { createOverlay, timeline, U } from '../kit/ui.js';

const T = await (await fetch('timing.json')).json();
const plan = await (await fetch('../plans/30x40_y05.json')).json();
const PW = plan.plot[0], PD = plan.plot[1];
const stage = createStage({ look: 'sand' });
const O = createOverlay(document.getElementById('c')); const ctx = O.ctx; const mark = document.getElementById('mark');
const tl = timeline(T); const house = buildHouse(plan); const W = house.W;
const WARM = { dark: '#8E4524', light: '#FFE1C2', mint: '#B3A35E' }, WARM2 = { dark: '#B5714A', light: '#EDBD92', mint: '#BDAE70' };
monoSkin(house.plot, WARM); house.trees.forEach((tr) => monoSkin(tr.g, WARM)); (house.hedge || []).forEach((h) => monoSkin(h.g, WARM));
const city = buildCity(W, { pw: PW, pd: PD }), garden = buildGarden(W, { pw: PW, pd: PD }); stage.scene.add(city.group, garden.group);
city.group.scale.x = -1; garden.group.scale.x = -1;   // mirrored: the tall neighbour sits on the far side
monoSkin(city.group, WARM2); monoSkin(garden.group, WARM2);
const sun0 = stage.sun.intensity, hemi0 = stage.hemi.intensity;
const INK = '#FFFFFF', DEEP = '#5A2A12', BROWN = '#4A2410';
const smooth = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)));

// ---- hero tile: rounded slab under the plot + inset light strip
const FT = W(0, 0, 0).distanceTo(W(1, 0, 0));
const ax = W(1, 0, 0).sub(W(0, 0, 0)).normalize(), az = W(0, 1, 0).sub(W(0, 0, 0)).normalize();
const tileRoot = new THREE.Group(); tileRoot.add(house.root); stage.scene.add(tileRoot);
const M = 3.2, TH = 2.4, TW = (PW + 2 * M) * FT, TD = (PD + 2 * M) * FT;
const tile = new THREE.Mesh(new RoundedBoxGeometry(TW, TH * FT, TD, 6, 1.4 * FT), new THREE.MeshStandardMaterial({ color: '#F2B88A', roughness: 0.5 })); tile.castShadow = tile.receiveShadow = true;
tile.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ax, new THREE.Vector3(0, 1, 0), az));
const C0 = W(PW / 2, PD / 2, 0); tile.position.copy(C0).add(new THREE.Vector3(0, -TH * FT / 2 - 0.02 * FT, 0)); tileRoot.add(tile);
{ const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
  const ow = TW - 2.2 * FT, od = TD - 2.2 * FT, lw = 0.32 * FT; const sh = rr(ow, od, 2.2 * FT); sh.holes.push(rr(ow - 2 * lw, od - 2 * lw, 2.2 * FT - lw));
  const g = new THREE.ShapeGeometry(sh, 24); const pos = g.attributes.position, col = []; const c1 = new THREE.Color('#FFC044'), c2 = new THREE.Color('#FF3A1C');
  for (let i = 0; i < pos.count; i++) { const k = (pos.getX(i) / ow + 0.5) * 0.6 + (pos.getY(i) / od + 0.5) * 0.4; const c = c1.clone().lerp(c2, k); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const strip = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); strip.rotation.x = -Math.PI / 2;
  const holder = new THREE.Group(); holder.quaternion.copy(tile.quaternion); holder.position.copy(C0).add(new THREE.Vector3(0, 0.03 * FT, 0)); holder.add(strip); tileRoot.add(holder); }
stage.ground.position.y = tile.position.y - TH * FT / 2 - 0.01;
// ---- Vaastu pieces: plan-level pieces ride on the tile; the big compass ring lies just below the tile top around the plot
const rose = compassRose(W, [15, 20], 31, { letterR: 1.0, letterSize: 0.2 }); rose.g.position.y = -0.7; tileRoot.add(rose.g);
const Z = zones(W, plan.foot); tileRoot.add(Z.g);
const K = kolam(W, [16.5, 1.95], 3.7); tileRoot.add(K.g);
const RD = road(W, [PW, PD]); RD.g.position.y = -0.1; tileRoot.add(RD.g);
const SUMP = sump(W, [26.5, 1.9]); tileRoot.add(SUMP.g);
const TANK = overheadTank(W, [5, 34], 5.6); tileRoot.add(TANK.g);
const BEAM = beam(W, 1, 30.5, 15, 30.5, 4.9); tileRoot.add(BEAM.g);
const LIFT = new THREE.Vector3(0, 1.6 * FT, 0), WL = (x, y, z = 0) => W(x, y, z).add(LIFT);

// ---- floating glass panel (canvas texture, faces the camera)
const pc = document.createElement('canvas'); pc.width = 1200; pc.height = 600; const px = pc.getContext('2d');
const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
const panel = new THREE.Mesh(new THREE.PlaneGeometry(18 * FT, 9 * FT), new THREE.MeshBasicMaterial({ map: ptex, transparent: true, toneMapped: false, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
panel.renderOrder = 5; stage.scene.add(panel); let lastPanel = '';
function drawPanel(big, small, bigColor, key) {
  if (key === lastPanel) return; lastPanel = key; px.clearRect(0, 0, 1200, 600);
  px.save(); px.fillStyle = 'rgba(74,32,12,0.94)'; px.strokeStyle = 'rgba(255,222,190,0.6)'; px.lineWidth = 3; px.beginPath(); px.roundRect(20, 20, 1160, 560, 48); px.fill(); px.stroke(); px.restore();
  px.strokeStyle = BRAND.orange; px.lineWidth = 10; px.lineCap = 'round'; const b = 70;
  [[60, 60, 1, 1], [1140, 60, -1, 1], [60, 540, 1, -1], [1140, 540, -1, -1]].forEach(([x, y, sx, sy]) => { px.beginPath(); px.moveTo(x, y + sy * b); px.lineTo(x, y); px.lineTo(x + sx * b, y); px.stroke(); });
  px.fillStyle = bigColor; px.textAlign = 'center'; px.textBaseline = 'middle'; px.font = '700 230px Cormorant'; px.shadowColor = 'rgba(40,15,5,0.35)'; px.shadowBlur = 18; px.fillText(big, 600, small ? 250 : 300);
  if (small) { px.shadowBlur = 0; px.font = '800 64px Inter'; px.fillStyle = 'rgba(255,255,255,0.9)'; px.letterSpacing = '10px'; px.fillText(small, 600, 455); px.letterSpacing = '0px'; }
  ptex.needsUpdate = true; }

// ---- 2D helpers
function ring(p, t, t0, col = BRAND.orange, r0 = 18, r1 = 160) { const u = U.prog(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha *= (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = 7 * (1 - u) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], U.lerp(r0, r1, U.easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }
function slam(s, x, y, size, t, t0, color = INK, font = 'Cormorant', align = 'center') {
  const a = U.prog(t, t0 - 0.02, t0 + 0.12); if (a <= 0) return; const e = U.prog(t, t0, t0 + 0.4), sc = U.lerp(1.25, 1, U.easeOut(e));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px "${font}"`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.globalAlpha *= a;
  ctx.shadowColor = 'rgba(0,40,45,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6; ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore(); }
function flash(t, t0, a = 0.12) { const b = U.bump(t, t0 + 0.05, 0.1); if (b < 0.01) return; ctx.save(); ctx.globalAlpha *= a * b; ctx.fillStyle = '#FFF6EC'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
function card(x, y, w, h, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(74,32,12,0.88)'; ctx.strokeStyle = 'rgba(255,222,190,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.stroke(); ctx.restore(); }
function chapterCard(t, n, title, t0, dur = 3.2) { const a = U.prog(t, t0, t0 + 0.4) * (1 - U.prog(t, t0 + dur - 0.4, t0 + dur)); if (a <= 0) return; const e = U.easeOut(U.prog(t, t0, t0 + 0.5));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(-40 * (1 - e), 0); card(70, 120, 560, 150, 1); O.text('CHAPTER ' + n, 110, 165, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text(title, 110, 225, 58, INK, 700, 'left', 1, 'Cormorant');
  ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 252, 120 * e, 4); ctx.restore(); }

// ---- chapters + camera
const HOLD = (t, k) => Object.assign({ t }, k);
let panelSpec = null, cityOverride = null;
const env = { THREE, U, BRAND, stage, house, plan, W, WL, FT, LIFT, PW, PD, tl, T, O, ctx, city, garden, ov: overlays(house), HOLD, smooth, INK, DEEP, BROWN, makeFurniture,
  tileRoot, tile, rose, Z, K, RD, SUMP, TANK, BEAM, ring, slam, flash, card, chapterCard, scr: (x, y, z = 0) => stage.project(WL(x, y, z)),
  panel: (spec) => { panelSpec = spec; }, setCity: (v) => { cityOverride = v; }, mono: (obj, pal) => monoSkin(obj, pal || WARM2) };
const CH = (await Promise.all([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => import(`./chapters/ch${n}.js`).then((m) => m.default(env)).catch((e) => { console.warn('chapter', n, e); return null; })))).filter(Boolean);
const keys = CH.flatMap((c) => c.keys || []).sort((a, b) => a.t - b.t);
const DEF = { s: 16, yaw: -0.8, pitch: 0.92, tx: 960, ty: 560 };
const rig = camSpline(keys.length ? [...keys, HOLD(1000, Object.assign({}, keys[keys.length - 1], { t: 1000 }))] : [HOLD(0, DEF), HOLD(1000, DEF)]);
env.rig = rig;

const acc = document.createElement('canvas'); acc.width = 1920; acc.height = 1080; const axc = acc.getContext('2d');
let DIM = 0;
function sceneAt(t) {
  panelSpec = null; cityOverride = null; env.free = null; DIM = 0;
  // defaults each frame (chapters override in update): everything built, tile in place, upper storey seated, doors resting nearly closed
  city.set(t); garden.set(t); city.group.scale.y = t < 29 ? 1 : 0.05;   // after the opening the street rests very low so the compass letters around the plot stay visible
  tileRoot.visible = true; tileRoot.position.set(0, 1.6 * FT, 0); tileRoot.rotation.set(0, 0, 0); tileRoot.scale.setScalar(1);
  house.ground.doors.forEach((d, i) => (d.open = i === 0 ? 0.35 : 0.06));
  house.buildIn(1000, { slab: [0, 0.1], shell: [0, 0.1], rooms: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], door: [0, 0.1], window: [0, 0.1], landscape: [0, 0.1] });
  // Vaastu defaults: compass ring in place (north = plan +x), zones off, kolam drawn after the opening, road on the east (y=0) side, no sump/tank/beam
  rose.set(1); rose.setAlpha(1); rose.setNorth(0); rose.rotate(0); Z.setNorth(0); Z.reset(); K.set(t < 29 ? 0 : 1); K.setAlpha(1); RD.setSide(0);
  SUMP.set(0); TANK.set(0); TANK.load(0); BEAM.set(0, 0);
  house.trees.forEach((tr, i) => (tr.g.rotation.z = Math.sin(t * 1.4 + i * 1.7) * 0.025));
  house.glowWalls(0); house.glowWindows(0); house.ground.doorMaterial.emissiveIntensity = 0.25; stage.setAO(1);
  stage.sun.intensity = sun0; stage.hemi.intensity = hemi0;
  CH.forEach((c) => c.update && c.update(t));
  if (cityOverride != null) city.group.scale.y = Math.max(0.001, cityOverride);
  // camera: a chapter may take a free camera for a moment (env.free = { pos, look, fov }); otherwise the held-framing rig
  if (env.free) stage.setFree(env.free); else stage.setCam(rig(t));
  if (panelSpec) { const s = panelSpec; panel.visible = (s.alpha ?? 1) > 0.01; panel.position.copy(WL(...(s.pos || [PW / 2, PD / 2, 20])));
    panel.scale.setScalar(Math.max(0.0001, (s.scale ?? 1) * Math.min(2.8, Math.max(1, 27 / rig(t).s)))); drawPanel(s.big || '', s.small || '', s.color || INK, s.key || (s.big + '|' + s.small)); }
  else panel.visible = false;
  panel.quaternion.copy(stage.camera.quaternion);
}
window.renderAt = function (t) {
  sceneAt(t - 1 / 60); const p0 = stage.camera.position.clone(); sceneAt(t); const moved = p0.distanceTo(stage.camera.position);
  const n = moved > 0.35 ? 6 : 1;
  for (let i = 0; i < n; i++) { if (i) sceneAt(t - i / 540); const img = stage.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
  axc.globalAlpha = 1; if (n > 1) sceneAt(t);
  O.base(acc);
  CH.forEach((c) => { if (t >= c.from - 0.4 && t < c.to + 0.4 && c.draw) { ctx.save(); c.draw(t); ctx.restore(); } });
  O.note('Traditional guidance · confirm with your consultant and engineer', U.prog(t, 1.5, 2.2), 'rgba(90,40,15,0.85)');
  { const g = ctx.createRadialGradient(960, 540, 560, 960, 540, 1200); g.addColorStop(0, 'rgba(60,25,8,0)'); g.addColorStop(1, 'rgba(60,25,8,0.28)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
  O.captions(T, t, new Set(CH.flatMap((c) => c.words || [])));
  O.endCard(document.getElementById('logo'), t, T.endcard, '#F3E3CF');
  O.mark(mark); O.grain(t);
};
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready;
window.READY = true; window.GPU = stage.gpu;
