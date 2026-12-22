// Y01 opening test v2: vivid 3D + bigger punch + FPV. 0–20 s on the same timing.json.
// FPV 1: low skim over the ground that rises over the front wall into the iso rig. FPV 2: eye-height fly-through
// (front door → living → passage → bedroom → up and out). Key words dim the scene so the glowing part pops.
import * as THREE from 'three';
import { createStage, camSpline, BRAND } from '../kit/core.js';
import { buildHouse } from '../kit/house.js';
import { createOverlay, timeline, U } from '../kit/ui.js';

const T = await (await fetch('timing.json')).json();
const plan = await (await fetch('../plans/20x30_2bhk.json')).json();
const stage = createStage({ look: 'vivid' });
const O = createOverlay(document.getElementById('c')); const ctx = O.ctx; const mark = document.getElementById('mark');
const tl = timeline(T); const house = buildHouse(plan); stage.scene.add(house.root); const W = house.W;
const sun0 = stage.sun.intensity, hemi0 = stage.hemi.intensity;

const K = { L2: tl.start('L2'), L3: tl.start('L3'), L4: tl.start('L4'), L5: tl.start('L5'),
  d20: tl.word('L1', 'twenty'), d30: tl.word('L1', 'thirty'), six: tl.word('L1', 'six'), hundred: tl.wordEnd('L1', 'hundred'),
  think: tl.word('L2', 'think'), too: tl.word('L2', 'too'), trick: tl.word('L4', 'trick'), space: tl.word('L4', 'space'),
  wall: tl.word('L4', 'wall'), door: tl.word('L4', 'door'), window: tl.word('L4', 'window'), work: tl.word('L5', 'work'), mistakes: tl.word('L5', 'mistakes') };
K.rooms = [0, 1, 2, 3, 4, 5].map((i) => K.L3 + 0.18 + i * 0.17);
const F1 = [0, 2.0];                          // FPV reveal
const F2 = [K.rooms[5] + 0.1, K.wall - 0.55]; // FPV fly-through
const BACK = [F2[1], K.wall + 0.5];          // whip back to the rig
const KEYW = [K.hundred, K.too, K.wall, K.door, K.window, K.L5 + 0.5];

// ---- rig moves (bolder: faster swoops with a quick settle)
const settle = (x) => 1 - Math.pow(1 - x, 4);
const rig = camSpline([
  { t: F1[1], s: 26.0, yaw: -0.55, pitch: 0.80, tx: 980, ty: 720 },
  { t: K.six, s: 28.3, yaw: -0.66, pitch: 0.84, tx: 1080, ty: 700 },
  { t: K.L2, s: 30.7, yaw: -0.78, pitch: 0.84, tx: 1100, ty: 620 },
  { t: K.too + 0.4, s: 36.6, yaw: -0.88, pitch: 0.80, tx: 1100, ty: 600 },
  { t: K.L3 + 0.2, s: 31.9, yaw: -0.95, pitch: 0.88, tx: 1100, ty: 560 },
  { t: F2[0], s: 33.0, yaw: -1.02, pitch: 0.88, tx: 1100, ty: 560 },
  { t: BACK[1], s: 29.5, yaw: -1.30, pitch: 0.84, tx: 1250, ty: 590 },
  { t: K.window + 0.5, s: 31.9, yaw: -1.40, pitch: 0.82, tx: 1250, ty: 590 },
  { t: K.L5 + 0.15, s: 31.9, yaw: -1.44, pitch: 0.84, tx: 1230, ty: 590 },
  { t: K.L5 + 1.2, s: 28, yaw: -1.2, pitch: 0.96, tx: 960, ty: 370 },
  { t: K.L5 + 6, s: 30, yaw: -0.45, pitch: 0.9, tx: 960, ty: 360 },
  { t: 30, s: 30.5, yaw: -0.2, pitch: 0.9, tx: 960, ty: 360 }]);

// ---- FPV paths (plan coords x, y, z)
const P = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => W(x, y, z)), false, 'centripetal');
const end1 = stage.rigPose(rig(F1[1]));
const path1 = new THREE.CatmullRomCurve3([W(-2, -26, 3.2), W(2, -16, 4.5), W(6, -8, 8), end1.clone().multiplyScalar(0.5), end1], false, 'centripetal');
const look1 = new THREE.CatmullRomCurve3([W(6, 4, 1), W(9, 10, 0.5), W(10, 14, 0), W(10, 15, 0), new THREE.Vector3(0, 0, 0)], false, 'centripetal');
const smooth = (x) => 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, x)));   // sine ease: gentle start and stop
// lens follows distance: far = 16° (the rig), close = 60° (FPV); so zoom changes are gradual, never a jump
const fovFor = (pos) => { const d = pos.length(); return 16 + 44 * smooth((85 - d) / 55); };
const O3 = new THREE.Vector3(0, 0, 0), BED = W(5.5, 25, 0);
const rA = rig(F2[0]), rB = rig(BACK[1]);
const path2 = new THREE.CatmullRomCurve3([stage.rigPose(rA), W(6.3, -7, 7), W(6.4, -0.5, 4.3), W(6.8, 5, 4.2), W(8.4, 9.6, 4.2), W(11.0, 12.0, 4.2), W(11.5, 14.2, 4.2),
  W(11.5, 17.0, 4.2), W(11.2, 19.8, 4.2), W(9.6, 22.8, 4.8), W(9.4, 24.2, 9.5), W(10, 28, 17), stage.rigPose(rB)], false, 'centripetal');
house.ground.doors.forEach((d, i) => (d.open = i === 0 ? 1 : i === 4 ? -1 : 0.06));   // doors on the route open fully; the rest stay nearly shut so none swings into the camera's path
const BEATS = [[W(6.4, -0.5, 4.3), 0.55], [W(9.7, 11.0, 4.2), 0.45], [W(11.5, 15.5, 4.2), 0.5], [W(9.4, 24.2, 9.5), 0.4]];   // front doorway, passage, bed from above
const WARP = (() => { const N = 600, pts = [], cum = [0], FT = W(0, 0, 0).distanceTo(W(1, 0, 0)), C = W(10, 15, 0);
  for (let i = 0; i <= N; i++) pts.push(path2.getPoint(i / N));
  for (let i = 1; i <= N; i++) { const d = pts[i].distanceTo(pts[i - 1]), r = (pts[i].distanceTo(C) + pts[i - 1].distanceTo(C)) / 2 / FT; const mid = pts[i].clone().add(pts[i - 1]).multiplyScalar(0.5); let hold = 0; BEATS.forEach(([b, k]) => { const q = mid.distanceTo(b) / FT; hold = Math.max(hold, k * Math.exp(-(q * q) / 9)); });
    const speed = (1 + 9 * smooth((r - 20) / 36)) * (1 - hold); cum.push(cum[i - 1] + d / speed); }
  const tot = cum[N]; return (u) => { const target = u * tot; let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] < target) lo = m; else hi = m; }
    const f = (target - cum[lo]) / Math.max(1e-9, cum[hi] - cum[lo]); return (lo + f) / N; }; })();
function camAt(t) {
  if (t < F1[1]) { const u = smooth(U.prog(t, F1[0], F1[1])); const pos = path1.getPoint(u), look = look1.getPoint(u);
    stage.setFree({ pos, look, fov: fovFor(pos), near: pos.length() > 120 ? 20 : 0.3 }); return 'free'; }
  if (t >= F2[0] && t < BACK[1]) { const v = WARP(smooth(U.prog(t, F2[0], BACK[1]))); const pos = path2.getPoint(v), ahead = new THREE.Vector3(); [0.02, 0.035, 0.05, 0.065].forEach((k) => ahead.add(path2.getPoint(Math.min(1, v + k)))); ahead.multiplyScalar(0.25);
    // look at the house centre at both ends, look ahead while flying through
    const w = Math.max(1 - smooth(v / 0.12), smooth((v - 0.74) / 0.14)); const look = ahead.clone().lerp(BED, smooth((v - 0.5) / 0.2)).lerp(O3, w);
    const edge = Math.max(1 - smooth(v / 0.12), smooth((v - 0.88) / 0.12)); const tx = U.lerp(960, v < 0.5 ? rA.tx : rB.tx, edge), ty = U.lerp(540, v < 0.5 ? rA.ty : rB.ty, edge);
    const lens = smooth(v / 0.22) * (1 - smooth((v - 0.8) / 0.2)); stage.setFree({ pos, look, fov: 16 + (fovFor(pos) - 16) * lens, near: pos.length() > 120 ? 20 : 0.3, tx, ty }); stage.camera.rotateZ(Math.sin(v * Math.PI * 2) * 0.03 * (1 - w) * (1 - smooth((v - 0.6) / 0.15))); return 'free'; }
  stage.setCam(rig(t)); return 'rig';
}

// ---- 2D punch helpers
function ring(p, t, t0, col = BRAND.orange, r0 = 18, r1 = 160) { const u = U.prog(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = 7 * (1 - u) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], U.lerp(r0, r1, U.easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }
function slam(s, x, y, size, t, t0, color = BRAND.ink, font = 'Cormorant', align = 'center', glow = 1, halo = false) {
  const a = U.prog(t, t0 - 0.02, t0 + 0.1); if (a <= 0) return; const e = U.prog(t, t0, t0 + 0.32), sc = U.lerp(1.4, 1, U.easeOut(e));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px "${font}"`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (e < 1) for (let k = 4; k >= 1; k--) { ctx.globalAlpha = a * 0.1 * (1 - e); ctx.fillStyle = color; ctx.fillText(s, 0, k * 14 * (1 - e)); }
  ctx.globalAlpha = a; if (halo) { ctx.save(); ctx.shadowColor = 'rgba(255,248,236,0.95)'; ctx.shadowBlur = 40; ctx.fillStyle = 'rgba(255,248,236,0.0)'; ctx.fillText(s, 0, 0); ctx.restore(); ctx.save(); ctx.globalAlpha = a * 0.55; ctx.filter = 'blur(26px)'; ctx.fillStyle = '#FBF1E2'; ctx.fillText(s, 0, 0); ctx.restore(); } ctx.shadowColor = 'rgba(239,75,6,0.65)'; ctx.shadowBlur = glow * (60 * U.bump(t, t0 + 0.15, 0.35) + 8); ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore(); }
function flash(t, t0, a = 0.2) { const b = U.bump(t, t0 + 0.05, 0.1); if (b < 0.01) return; ctx.save(); ctx.globalAlpha = a * b; ctx.fillStyle = '#FFF6E8'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
function pop(t, t0, s = 0.2) { const b = U.bump(t, t0 + 0.08, 0.18); if (b < 0.01) return; const g = ctx.createRadialGradient(960, 540, 260, 960, 540, 1100);
  g.addColorStop(0, 'rgba(239,75,6,0)'); g.addColorStop(1, `rgba(239,75,6,${s * b})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
function dust(p, t, t0, n = 7) { const u = U.prog(t, t0, t0 + 0.7); if (u <= 0 || u >= 1) return; ctx.save();
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 12 + 70 * U.easeOut(u); ctx.globalAlpha = 0.35 * (1 - u); ctx.fillStyle = '#D9C3A2'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.45 - 20 * u, 14 + 22 * u, 0, 7); ctx.fill(); } ctx.restore(); }
const scr = (x, y, z = 0) => stage.project(W(x, y, z));
let prevCam = null;

const acc = document.createElement('canvas'); acc.width = 1920; acc.height = 1080; const ax = acc.getContext('2d');
let DIM = 0;
function sceneAt(t) {
  house.buildIn(t, { slab: [-0.6, 0.2], shell: [K.L3 - 0.05, K.L3 + 0.6], rooms: K.rooms, door: [F2[0] - 0.6, F2[0] - 0.1], window: [K.window - 0.05, K.window + 0.45], landscape: [-0.8, 0.4] });
  house.trees.forEach((tr, i) => (tr.g.rotation.z = Math.sin(t * 1.4 + i * 1.7) * 0.025));
  DIM = Math.max(...KEYW.map((k) => U.bump(t, k + 0.2, 0.34))); stage.sun.intensity = sun0 * (1 - 0.35 * DIM); stage.hemi.intensity = hemi0 * (1 - 0.4 * DIM);
  house.glowWalls(3.2 * U.bump(t, K.wall + 0.15, 0.34)); house.glowWindows(1.4 * U.bump(t, K.window + 0.25, 0.36));
  house.ground.doorMaterial.emissiveIntensity = 0.3 + 2.2 * U.bump(t, K.door + 0.3, 0.36);
  stage.setAO(U.prog(t, K.L3 - 0.1, K.L3 + 0.5)); return camAt(t);
}
window.renderAt = function (t) {
  // real motion blur: when the camera moves fast, render 3 sub-frames across half a frame and average them
  sceneAt(t - 1 / 60); const p0 = stage.camera.position.clone(); const mode = sceneAt(t); const moved = p0.distanceTo(stage.camera.position);
  const n = moved > 0.35 ? 6 : 1;
  for (let i = 0; i < n; i++) { if (i) sceneAt(t - i / 360); const img = stage.render(); ax.globalAlpha = 1 / (i + 1); ax.drawImage(img, 0, 0); }
  ax.globalAlpha = 1; if (n > 1) sceneAt(t);
  O.base(acc);
  const dim = DIM; if (dim > 0.02) { ctx.save(); ctx.globalAlpha = 0.1 * dim; ctx.fillStyle = '#1A0F06'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }

  // hook: giant 20 × 30 with flash, 600 counter as the slab grows
  const hookOut = 1 - U.prog(t, K.L2 - 0.2, K.L2 + 0.1);
  if (hookOut > 0) { ctx.save(); ctx.globalAlpha = hookOut; slam('20 × 30', 780, 150, 200, t, 0.0, BRAND.ink, 'Cormorant', 'center', 1, true); ctx.restore(); }
  flash(t, K.d20 - 0.06, 0.25);
  const ci = U.prog(t, K.six - 0.05, K.six + 0.12) * (1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.3));
  if (ci > 0) { const v = Math.round(600 * U.easeOut(U.prog(t, K.six, K.hundred))), land = U.bump(t, K.hundred, 0.12); O.bigNumber([380, 700], v, 'SQ FT', ci, land * 2); ring([380, 690], t, K.hundred, BRAND.orange, 60, 300); }
  if (mode === 'rig' && t < K.L3) { const fd = 1 - U.prog(t, K.L3 - 0.4, K.L3), e1 = scr(10, -2.6), e2 = scr(22.8, 15), d1 = U.prog(t, K.d20, K.d20 + 0.2) * fd, d2 = U.prog(t, K.d30, K.d30 + 0.2) * fd;
    const dl = (a, b, p) => { if (p <= 0) return; ctx.save(); ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(U.lerp(a[0], b[0], p), U.lerp(a[1], b[1], p)); ctx.stroke(); ctx.restore(); };
    ctx.save(); ctx.globalAlpha = fd; dl(scr(0, -1.4), scr(20, -1.4), U.easeOut(U.prog(t, K.d20 - 0.1, K.d20 + 0.5))); dl(scr(21.4, 0), scr(21.4, 30), U.easeOut(U.prog(t, K.d30 - 0.1, K.d30 + 0.5))); ctx.restore();
    O.tag('20 ft', e1[0], e1[1], 42, '#fff', BRAND.ink, d1, U.backOut(d1)); O.tag('30 ft', e2[0], e2[1], 42, '#fff', BRAND.ink, d2, U.backOut(d2)); }
  const qo = 1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.2), tg = U.prog(t, K.too - 0.06, K.too + 0.16);
  if (tg > 0 && qo > 0) { ctx.save(); ctx.globalAlpha = qo; O.tag('too small?', 430, 470, 86, '#fff', BRAND.orange, tg, U.backOut(tg) * (1 + 0.1 * U.bump(t, K.too + 0.2, 0.1))); ctx.restore(); }
  pop(t, K.hundred, 0.22); pop(t, K.too, 0.18);
  // walls rise with dust; rooms land with rings and floating labels
  if (mode === 'rig' && t < F2[0]) { PLAN_W.forEach(([x, y, own]) => { const t0 = own < 0 ? K.L3 : K.rooms[own]; dust(scr(x, y), t, t0); });
    plan.rooms.forEach((r, i) => { const [x0, y0, x1, y1] = r.r, b = scr((x0 + x1) / 2, (y0 + y1) / 2, 0.3); ring(b, t, K.rooms[i] + 0.05, BRAND.orange, 10, 100);
      const a = U.prog(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3) * (1 - U.prog(t, K.rooms[i] + 1.1, K.rooms[i] + 1.4)) * (1 - U.prog(t, F2[0] - 0.3, F2[0])); if (a > 0) O.label(b, scr((x0 + x1) / 2, (y0 + y1) / 2, 11 + Math.sin(t * 2.2 + i) * 0.4), r.n, a); }); }
  // FPV: a small "walk-through" tag while flying
  const fa = U.prog(t, F2[0] + 0.4, F2[0] + 0.7) * (1 - U.prog(t, F2[1] - 0.3, F2[1])); 
  // placement + key words
  const lo = 1 - U.prog(t, K.L5 - 0.3, K.L5);
  if (lo > 0 && t > BACK[1] - 0.05) { ctx.save(); ctx.globalAlpha = lo; slam('placement.', 200, 340, 110, t, BACK[1], BRAND.ink, 'Cormorant', 'left'); ctx.restore();
    [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]].forEach(([s, tt], i) => { const a = U.prog(t, tt - 0.05, tt + 0.12); if (a <= 0) return; const y = 480 + i * 92, hot = U.bump(t, tt + 0.2, 0.45);
      ctx.save(); ctx.globalAlpha = a * lo; ctx.fillStyle = hot > 0.2 ? BRAND.orange : BRAND.ink; ctx.beginPath(); ctx.arc(250, y, 12 + hot * 7, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = lo; O.text(s, 284, y, 62, hot > 0.4 ? BRAND.orange : BRAND.ink, 700, 'left', a, 'Cormorant'); ctx.restore(); ring([250, y], t, tt, BRAND.orange, 6, 34); flash(t, tt, 0.08); }); }
  // title slam with flash and chips
  if (t > K.L5 + 0.45) { slam('20×30 House Plan', 960, 820, 140, t, K.L5 + 0.5); flash(t, K.L5 + 0.48, 0.1); const e = U.easeOut(U.prog(t, K.L5 + 0.7, K.L5 + 1.0));
    ctx.save(); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(239,75,6,0.7)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 330 * e, 878, 660 * e, 7); ctx.restore();
    const c1 = U.prog(t, K.work - 0.1, K.work + 0.12), c2 = U.prog(t, K.mistakes - 0.1, K.mistakes + 0.12);
    O.tag('✓ layout ideas that work', 660, 930, 40, '#fff', BRAND.teal, c1, U.backOut(c1)); O.tag('✗ mistakes that waste space', 1270, 930, 40, '#fff', BRAND.orange, c2, U.backOut(c2)); pop(t, K.L5 + 0.5, 0.04); }
  O.note('Example layout · check setbacks with your local authority', U.prog(t, K.rooms[0], K.rooms[0] + 0.4));
  { const lb = smooth(U.prog(t, F2[0] - 0.1, F2[0] + 0.5)) * (1 - smooth(U.prog(t, BACK[1] - 0.6, BACK[1]))); if (lb > 0) { ctx.fillStyle = '#120C07'; const h = 120 * lb; ctx.fillRect(0, 0, 1920, h); ctx.fillRect(0, 1080 - h, 1920, h); O.text('WALK-THROUGH', 960, h - 60, 26, 'rgba(255,245,230,0.85)', 700, 'center', lb, 'Inter', 8); } }
  { const g = ctx.createRadialGradient(960, 540, 520, 960, 540, 1150); g.addColorStop(0, 'rgba(40,20,5,0)'); g.addColorStop(1, 'rgba(40,20,5,0.22)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
  { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 1920, 1080); g.addColorStop(0, 'rgba(255,170,90,0.35)'); g.addColorStop(1, 'rgba(60,110,120,0.22)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
  O.captions(T, t, new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes']));
  O.mark(mark); O.grain(t);
};
const PLAN_W = plan.walls.map(([x0, y0, x1, y1, own]) => [(x0 + x1) / 2, (y0 + y1) / 2, own]);
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready;
window.READY = true; window.GPU = stage.gpu;
