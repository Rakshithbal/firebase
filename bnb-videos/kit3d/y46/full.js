// Y46 FULL — East facing house plan basics. Locked warm tile v3 style on the M01 navy palette, Y09–Y19 framework incl. flicker fixes.
// A raised sand plot with a road strip on the tile's front margin = the EAST side, a compass rose on a pedestal, an orange sun arc (east/front →
// west/back, leaning south), a 3D day dial (morning / afternoon) beside the plot, sun rays, room blocks that rise and slide, windows, a sunshade,
// a verandah, car, fins, pergola, tree, clothesline, sit-out, roof with a courtyard opening and 3D boards (kit/eastplan46.js).
// Base: Y39's full.js (itself from Y19). env.sunTo(u, k) swings the key light to the sun ball (k = blend) so shadows follow it.
// No setbacks, sizes, depths, angles, times, temperatures or costs anywhere: sun path, heat and Vaastu are general [VERIFY]; the layout is a generic example.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, camSpline, monoSkin, BRAND } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, timeline, U } from '../kit/ui.js';
import { buildEast46 } from '../kit/eastplan46.js';

import { navyEarly, applyNavy } from '../kit/navy.js';
navyEarly();   // M01 Navy studio palette (default); ?pal=warm for the original warm tile
const T = await (await fetch('timing.json')).json();
const stage = createStage({ look: 'sand' });
stage.sun.shadow.bias = -0.0008; stage.sun.shadow.normalBias = 0.05;   // firmer bias: no shadow streaks crawling on the ground
const O = createOverlay(document.getElementById('c')); const ctx = O.ctx; const mark = document.getElementById('mark');
const tl = timeline(T);
const PW = 30, PD = 40, FT = 1; const W = (x, y, z = 0) => new THREE.Vector3(x - PW / 2, z, PD / 2 - y);
const LIFT = new THREE.Vector3(0, 1.6, 0), WL = (x, y, z = 0) => W(x, y, z).add(LIFT);
const WARM2 = { dark: '#B5714A', light: '#EDBD92', mint: '#BDAE70' };
const city = buildCity(W, { pw: PW, pd: PD }), garden = buildGarden(W, { pw: PW, pd: PD }); stage.scene.add(city.group, garden.group);
city.group.scale.x = -1; garden.group.scale.x = -1; monoSkin(city.group, WARM2); monoSkin(garden.group, WARM2);
// hero tile + light strip (as y03)
const M = 3.2, MF = 15, TH = 2.4, TW = PW + 2 * M, TD = PD + M + MF, TCY = (PD + M - MF) / 2;   // deeper front margin: the road lies on the tile
const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
const tileRoot = new THREE.Group(); tileRoot.position.copy(LIFT); stage.scene.add(tileRoot);
{ const tile = new THREE.Mesh(new RoundedBoxGeometry(TW, TH, TD, 6, 1.4), new THREE.MeshStandardMaterial({ color: '#F2B88A', roughness: 0.5 })); tile.castShadow = tile.receiveShadow = true;
  tile.position.copy(W(PW / 2, TCY, 0)).add(new THREE.Vector3(0, -TH / 2 - 0.35, 0)); tileRoot.add(tile);
  const ow = TW - 2.2, od = TD - 2.2, lw = 0.32; const sh = rr(ow, od, 2.2); sh.holes.push(rr(ow - 2 * lw, od - 2 * lw, 2.2 - lw));
  const g = new THREE.ShapeGeometry(sh, 24); const pos = g.attributes.position, col = []; const c1 = new THREE.Color('#FFC044'), c2 = new THREE.Color('#FF3A1C');
  for (let k = 0; k < pos.count; k++) { const q = (pos.getX(k) / ow + 0.5) * 0.6 + (pos.getY(k) / od + 0.5) * 0.4; const c = c1.clone().lerp(c2, q); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const strip = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); strip.rotation.x = -Math.PI / 2;
  strip.position.copy(W(PW / 2, TCY, 0)).add(new THREE.Vector3(0, -0.31, 0)); tileRoot.add(strip); }
stage.ground.position.y = LIFT.y - TH - 0.38;
const E = buildEast46(W); tileRoot.add(E.root);
// keep the compass pedestal and the day dial clear: hide street trees / lamps / blocks of the neighbourhood within 11 ft of it
{ const cpos = W(E.compass.pos[0], E.compass.pos[1], 0), dpos = W(E.dial.pos[0], E.dial.pos[1], 0); stage.scene.updateMatrixWorld(true); const v = new THREE.Vector3();
  [city.group, garden.group].forEach((g) => g.traverse((o) => { if (!o.isMesh) return; o.getWorldPosition(v); if (Math.hypot(v.x - cpos.x, v.z - cpos.z) < 11 || (Math.abs(v.x - dpos.x) < 7 && Math.abs(v.z - dpos.z) < 16)) o.visible = false; })); }
applyNavy({ stage, tileRoot, city, garden, monoSkin });
const SUN0 = stage.sun.position.clone(); const sun0 = stage.sun.intensity, hemi0 = stage.hemi.intensity, bg0 = stage.scene.background, fog0 = stage.scene.fog.color.clone(), NIGHT = new THREE.Color('#050A14'), DAYBG = new THREE.Color('#EDB284');
const RIM0 = stage.__rim ? stage.__rim.intensity : 0, ENV0 = stage.scene.environmentIntensity ?? 1;   // Y46: evening dims the navy rim light + env light too
const INK = '#FFFFFF', DEEP = '#5A2A12', BROWN = '#4A2410';
const smooth = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)));

// ---- floating glass panel (canvas texture, faces the camera)
const pc = document.createElement('canvas'); pc.width = 1200; pc.height = 600; const px = pc.getContext('2d');
const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace;
const panel = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map: ptex, transparent: true, toneMapped: false, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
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
  ctx.save(); ctx.globalAlpha = a; ctx.translate(-40 * (1 - e), 0); ctx.font = '700 58px "Cormorant"'; const cw = Math.max(560, ctx.measureText(title).width + 90); card(70, 120, cw, 150, 1); O.text('CHAPTER ' + n, 110, 165, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text(title, 110, 225, 58, INK, 700, 'left', 1, 'Cormorant');
  ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 252, 120 * e, 4); ctx.restore(); }

// ---- chapters + camera
const HOLD = (t, k) => Object.assign({ t }, k);
let panelSpec = null, cityOverride = null, nightN = 0, rainA = 0, counterSpec = null;
// key light follows the sun ball: u along the arc (0 = east, 1 = west), k = blend from the studio spot
const sunTo = (u, k) => { if (k <= 0.001) return; const [x, y, z] = E.sun.at(u); const d = WL(x, y, Math.max(4, z)).sub(WL(15, 20, 0)).normalize().multiplyScalar(SUN0.length());
  stage.sun.position.copy(SUN0).lerp(d, Math.min(1, k)); };
const env = { THREE, U, BRAND, stage, W, WL, FT, LIFT, PW, PD, tl, T, O, ctx, city, garden, HOLD, smooth, INK, DEEP, BROWN, E, tileRoot, sunTo, counter: (n, a = 1) => { counterSpec = { n, a }; },
  ring, slam, flash, card, chapterCard, scr: (x, y, z = 0) => stage.project(WL(x, y, z)),
  panel: (spec) => { panelSpec = spec; }, setCity: (v) => { cityOverride = v; }, mono: (obj, pal) => monoSkin(obj, pal || WARM2),
  night: (n) => { nightN = n; }, rain: (a) => { rainA = a; } };
const CH = (await Promise.all([0, 1, 2, 3, 4, 5, 6].map((n) => import(`./chapters/ch${n}.js`).then((m) => m.default(env)).catch((e) => { console.warn('chapter', n, e); return null; })))).filter(Boolean);
const DEF = Object.assign({ tx: 960, ty: 560 }, E.cams.wide);   // whole plot + road + compass
const keys = CH.flatMap((c) => c.keys || []).map((k) => Object.assign({}, DEF, k)).sort((a, b) => a.t - b.t);
// no camera whips: any two framings that differ get at least a 1.2 s glide (move the later key back in time when there is room, else the earlier one forward)
for (let i = 1; i < keys.length; i++) { const A = keys[i - 1], B = keys[i];
  const chg = Math.abs(Math.log(B.s / A.s)) + Math.abs(B.yaw - A.yaw) + Math.abs(B.pitch - A.pitch) + Math.hypot(B.fx - A.fx, B.fy - A.fy, B.fz - A.fz) / 10 + Math.hypot(B.tx - A.tx, B.ty - A.ty) / 400;
  if (chg < 0.08 || B.t - A.t >= 1.2) continue; const nx = keys[i + 1];
  if (!nx || nx.t - (A.t + 1.2) >= 0.3) B.t = A.t + 1.2; else { const pv = keys[i - 2]; A.t = Math.max(pv ? pv.t + 0.3 : 0, B.t - 1.2); } }
window.__keys = keys;
const rig0 = camSpline(keys.length ? [...keys, HOLD(1000, Object.assign({}, keys[keys.length - 1], { t: 1000 }))] : [HOLD(0, DEF), HOLD(1000, DEF)]);
// depth pass: a slow, continuous orbit sway around the framed subject (constant parallax so the scene always reads as 3D); off in the first second and near the end card
const STARTS = CH.slice(1).filter((c) => c.from < T.endcard - 6).map((c) => c.from);
const DRIFT = (t) => { const g = Math.min(1, Math.max(0, t - 0.5)) * Math.min(1, Math.max(0, (T.endcard - 0.6 - t) / 1.5));
  // one bigger move per chapter: an orbit sweep out and back over the chapter's first ~4.4 s (alternating direction)
  let sw = 0; STARTS.forEach((s0, i) => { const u = Math.max(0, Math.min(1, (t - s0 - 0.6) / 4.4)); sw += (i % 2 ? -1 : 1) * 0.26 * Math.sin(Math.PI * u) * Math.sin(Math.PI * u); });
  return { yaw: g * (0.085 * Math.sin(2 * Math.PI * t / 23) + 0.04 * Math.sin(2 * Math.PI * t / 9.3 + 1.1) + sw), pitch: g * 0.022 * Math.sin(2 * Math.PI * t / 17 + 0.6) }; };

const rig = (t) => { const k = rig0(t); const d = DRIFT(t); k.yaw += d.yaw; k.pitch += d.pitch; k.target = WL(k.fx, k.fy, k.fz); return k; };
env.rig = rig;

// the mistake counter (top-right under the BNB mark): chapters call env.counter(n, alpha)
function drawCounter(t) { if (!counterSpec || counterSpec.a <= 0.01) return; const { n, a } = counterSpec; ctx.save(); ctx.globalAlpha = a; card(1630, 150, 230, 100, 1);
  O.text(String(Math.floor(n)), 1700, 210, 64, BRAND.orange, 700, 'center', 1, 'Cormorant'); O.text('/ 5', 1790, 212, 34, INK, 700, 'center', 1, 'Cormorant');
  O.text('TIPS', 1745, 170, 16, '#FFB37E', 800, 'center', 1, 'Inter', 4); ctx.restore(); }
const acc = document.createElement('canvas'); acc.width = 1920; acc.height = 1080; const axc = acc.getContext('2d');
function sceneAt(t) {
  panelSpec = null; cityOverride = null; env.free = null; nightN = 0; rainA = 0; counterSpec = null;
  // defaults each frame (chapters override in update): house whole (no cut-away), dry terrace, nothing highlighted, daylight, street low
  city.set(1000); garden.set(1000); city.group.scale.y = 0.22;
  tileRoot.visible = true; tileRoot.position.copy(LIFT); tileRoot.rotation.set(0, 0, 0); tileRoot.scale.setScalar(1);
  E.reset();
  // default: plot + road + compass, the finished example house (blocks, windows, porch, car), no roof, sun arc hidden, key light in its studio spot
  stage.sun.position.copy(SUN0);
  stage.setAO(1); stage.sun.intensity = sun0; stage.hemi.intensity = hemi0;
  CH.forEach((c) => c.update && c.update(t));
  E.after();
  stage.sun.intensity *= (1 - 0.4 * rainA) * (1 - 0.97 * nightN); stage.hemi.intensity *= (1 - 0.15 * rainA) * (1 - 0.8 * nightN);
  if (stage.__rim) stage.__rim.intensity = RIM0 * (1 - 0.85 * nightN); stage.scene.environmentIntensity = ENV0 * (1 - 0.7 * nightN);
  stage.scene.background = nightN > 0.01 ? bg0.clone().lerp(NIGHT, nightN) : bg0; stage.scene.fog.color.copy(fog0).lerp(NIGHT, nightN);
  if (cityOverride != null) city.group.scale.y = Math.max(0.001, cityOverride);
  if (env.free) stage.setFree(env.free); else stage.setCam(rig(t));
  E.face(stage.camera);
  if (panelSpec) { const s = panelSpec; panel.visible = (s.alpha ?? 1) > 0.01; panel.position.copy(WL(...(s.pos || [15, 6, 24])));
    panel.scale.setScalar(Math.max(0.0001, (s.scale ?? 1) * Math.min(2.8, Math.max(1, 25 / rig(t).s)))); drawPanel(s.big || '', s.small || '', s.color || INK, s.key || (s.big + '|' + s.small)); }
  else panel.visible = false;
  panel.quaternion.copy(stage.camera.quaternion);
}
window.renderAt = function (t) {
  sceneAt(t - 1 / 60); const p0 = stage.camera.position.clone(); sceneAt(t); const moved = p0.distanceTo(stage.camera.position);
  // every frame is an average of sub-frames with sub-pixel jitter (anti-aliasing: no shimmer on bricks, labels, thin edges); fast moves get more sub-frames
  // spread over a half-frame shutter (motion blur). Always >= 3 samples, so frames never alternate between sharp and blurred.
  const n = moved > 0.02 ? 8 : 3, JIT = [[0, 0], [0.5, 0.25], [-0.25, 0.5], [0.25, -0.5], [-0.5, -0.25], [0.35, 0.35], [-0.35, 0.1], [0.1, -0.35]], cam = stage.camera;
  for (let i = 0; i < n; i++) { if (i) sceneAt(t - i * (1 / 30) / n);   // full-frame shutter: repetitive textures (bricks, labels) blur instead of strobing cam.setViewOffset(1920, 1080, JIT[i][0], JIT[i][1], 1920, 1080); cam.updateProjectionMatrix();
    const img = stage.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
  cam.clearViewOffset(); cam.updateProjectionMatrix(); axc.globalAlpha = 1; sceneAt(t);
  O.base(acc);
  CH.forEach((c) => { if (t >= c.from - 0.4 && t < c.to + 0.4 && c.draw) { ctx.save(); c.draw(t); ctx.restore(); } });
  drawCounter(t);
  O.note('Example layout · confirm with your architect, engineer and local authority', U.prog(t, 1.5, 2.2), 'rgba(90,40,15,0.85)');
  { const g = ctx.createRadialGradient(960, 540, 560, 960, 540, 1200); g.addColorStop(0, 'rgba(60,25,8,0)'); g.addColorStop(1, 'rgba(60,25,8,0.28)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
  O.captions(T, t, new Set(CH.flatMap((c) => c.words || [])));
  O.endCard(document.getElementById('logo'), t, T.endcard, '#F3E3CF');
  O.mark(mark); O.grain(t);
};
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready;
window.__E = E; window.READY = true; window.GPU = stage.gpu;
