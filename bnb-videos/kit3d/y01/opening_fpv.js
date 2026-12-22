// Y01 opening test v2: vivid 3D + bigger punch + FPV. 0–20 s on the same timing.json.
// FPV 1: low skim over the ground that rises over the front wall into the iso rig. FPV 2: eye-height fly-through
// (front door → living → passage → bedroom → up and out). Key words dim the scene so the glowing part pops.
import * as THREE from 'three';
import { createStage, camTrack, BRAND } from '../kit/core.js';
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
K.rooms = [0, 1, 2, 3, 4, 5].map((i) => K.L3 + 0.25 + i * 0.3);
const F1 = [0, 2.0];                          // FPV reveal
const F2 = [K.rooms[5] + 0.45, K.wall - 0.55]; // FPV fly-through
const BACK = [F2[1], K.wall - 0.05];          // whip back to the rig
const KEYW = [K.hundred, K.too, K.wall, K.door, K.window, K.L5 + 0.5];

// ---- rig moves (bolder: faster swoops with a quick settle)
const settle = (x) => 1 - Math.pow(1 - x, 4);
const rig = camTrack([
  { t: F1[1], s: 20, yaw: -0.62, pitch: 0.80, tx: 960, ty: 540 },
  { t: K.six, s: 22, yaw: -0.72, pitch: 0.86, tx: 1060, ty: 560 },
  { t: K.L2, s: 24, yaw: -0.80, pitch: 0.84, tx: 1080, ty: 560 },
  { t: K.too + 0.4, s: 30, yaw: -0.86, pitch: 0.80, tx: 1080, ty: 580 },
  { t: K.L3 + 0.2, s: 21, yaw: -0.95, pitch: 0.90, tx: 1080, ty: 540 },
  { t: F2[0], s: 20, yaw: -1.0, pitch: 0.92, tx: 1080, ty: 540 },
  { t: BACK[1], s: 21, yaw: -1.30, pitch: 0.84, tx: 1260, ty: 580 },
  { t: K.window + 0.5, s: 24, yaw: -1.42, pitch: 0.82, tx: 1250, ty: 580 },
  { t: K.L5 + 0.15, s: 24, yaw: -1.45, pitch: 0.84, tx: 1230, ty: 580 },
  { t: K.L5 + 1.2, s: 15.5, yaw: -1.05, pitch: 1.0, tx: 960, ty: 420 },
  { t: 40, s: 15, yaw: -0.95, pitch: 1.0, tx: 960, ty: 420 }], settle);

// ---- FPV paths (plan coords x, y, z)
const P = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => W(x, y, z)), false, 'centripetal');
const end1 = stage.rigPose(rig(F1[1]));
const path1 = new THREE.CatmullRomCurve3([W(-6, -34, 1.4), W(-2, -22, 1.8), W(4, -10, 3.5), W(8, -2, 9), end1.clone().multiplyScalar(0.55), end1], false, 'centripetal');
const look1 = new THREE.CatmullRomCurve3([W(6, 4, 1), W(9, 10, 0.5), W(10, 14, 0), W(10, 15, 0), new THREE.Vector3(0, 0, 0)], false, 'centripetal');
const path2 = P([[5.5, -9, 6.5], [5.5, -1, 4.4], [5.6, 4.5, 4.2], [6.5, 9.5, 4.2], [9.6, 12.2, 4.2], [11.2, 14.5, 4.2], [11.3, 18.4, 4.2], [11.3, 21.5, 4.3], [10.5, 25.5, 5.6], [10, 29, 12], [10, 31, 22]]);
const start2 = stage.rigPose(rig(F2[0]));
function camAt(t) {
  if (t < F1[1]) { const u = U.easeInOut(U.prog(t, F1[0], F1[1])); const pos = path1.getPoint(u), look = look1.getPoint(u);
    stage.setFree({ pos, look, fov: U.lerp(58, 16, U.easeInOut(U.prog(u, 0.55, 1))), near: U.lerp(0.3, 20, U.prog(u, 0.85, 1)) }); return 'free'; }
  if (t >= F2[0] && t < BACK[1]) {
    if (t < F2[1]) { const u = U.prog(t, F2[0], F2[1]); const ue = U.easeInOut(u);
      // lead-in: dive from the rig pose to the path start in the first 18%
      if (ue < 0.18) { const k = U.easeInOut(ue / 0.18); const pos = start2.clone().lerp(path2.getPoint(0), k), look = new THREE.Vector3().lerp(path2.getPoint(0.06), k);
        stage.setFree({ pos, look, fov: U.lerp(16, 64, k), near: U.lerp(20, 0.3, k) }); return 'free'; }
      const v = (ue - 0.18) / 0.82, pos = path2.getPoint(v), ahead = path2.getPoint(Math.min(1, v + 0.06)); const turn = U.easeInOut(U.prog(v, 0.62, 0.95)); const look = ahead.lerp(new THREE.Vector3(0, 0, 0), turn); const bank = Math.sin(v * Math.PI * 2) * 0.08;
      stage.setFree({ pos, look, fov: 64 }); stage.camera.rotateZ(bank); return 'free'; }
    // whip back: blend from the path end to the rig pose
    const k = settle(U.prog(t, BACK[0], BACK[1])), r = rig(BACK[1]), rp = stage.rigPose(r);
    stage.setFree({ pos: path2.getPoint(1).lerp(rp, k), look: new THREE.Vector3(0, 0, 0).lerp(new THREE.Vector3(0, 0, 0), k), fov: U.lerp(64, 16, k), near: U.lerp(0.3, 20, k) }); return 'free';
  }
  stage.setCam(rig(t)); return 'rig';
}

// ---- 2D punch helpers
function ring(p, t, t0, col = BRAND.orange, r0 = 18, r1 = 160) { const u = U.prog(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = 7 * (1 - u) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], U.lerp(r0, r1, U.easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }
function slam(s, x, y, size, t, t0, color = BRAND.ink, font = 'Cormorant', align = 'center', glow = 1) {
  const a = U.prog(t, t0 - 0.02, t0 + 0.1); if (a <= 0) return; const e = U.prog(t, t0, t0 + 0.24), sc = U.lerp(1.9, 1, U.backOut(e));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px "${font}"`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (e < 1) for (let k = 4; k >= 1; k--) { ctx.globalAlpha = a * 0.1 * (1 - e); ctx.fillStyle = color; ctx.fillText(s, 0, k * 14 * (1 - e)); }
  ctx.globalAlpha = a; ctx.shadowColor = 'rgba(239,75,6,0.65)'; ctx.shadowBlur = glow * (60 * U.bump(t, t0 + 0.15, 0.35) + 8); ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore(); }
function flash(t, t0, a = 0.35) { const b = U.bump(t, t0 + 0.04, 0.07); if (b < 0.01) return; ctx.save(); ctx.globalAlpha = a * b; ctx.fillStyle = '#FFF6E8'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }
function pop(t, t0, s = 0.2) { const b = U.bump(t, t0 + 0.08, 0.18); if (b < 0.01) return; const g = ctx.createRadialGradient(960, 540, 260, 960, 540, 1100);
  g.addColorStop(0, 'rgba(239,75,6,0)'); g.addColorStop(1, `rgba(239,75,6,${s * b})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
function dust(p, t, t0, n = 7) { const u = U.prog(t, t0, t0 + 0.7); if (u <= 0 || u >= 1) return; ctx.save();
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 12 + 70 * U.easeOut(u); ctx.globalAlpha = 0.35 * (1 - u); ctx.fillStyle = '#D9C3A2'; ctx.beginPath(); ctx.arc(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r * 0.45 - 20 * u, 14 + 22 * u, 0, 7); ctx.fill(); } ctx.restore(); }
const scr = (x, y, z = 0) => stage.project(W(x, y, z));
let prevCam = null;

window.renderAt = function (t) {
  house.buildIn(t, { slab: [0.0, 0.8], shell: [K.L3 - 0.05, K.L3 + 0.6], rooms: K.rooms, door: [F2[0] - 0.6, F2[0] - 0.1], window: [K.window - 0.05, K.window + 0.45], landscape: [0.0, 1.0] });
  house.trees.forEach((tr, i) => (tr.g.rotation.z = Math.sin(t * 1.4 + i * 1.7) * 0.025));
  // key-moment dim: world lights drop, emissive glows stay bright
  const dim = Math.max(...KEYW.map((k) => U.bump(t, k + 0.2, 0.32))); stage.sun.intensity = sun0 * (1 - 0.45 * dim); stage.hemi.intensity = hemi0 * (1 - 0.5 * dim);
  house.glowWalls(3.2 * U.bump(t, K.wall + 0.15, 0.32)); house.glowWindows(1.4 * U.bump(t, K.window + 0.25, 0.35));
  house.ground.doorMaterial.emissiveIntensity = 0.3 + 2.2 * U.bump(t, K.door + 0.3, 0.35);
  stage.setAO(U.prog(t, K.L3 - 0.1, K.L3 + 0.5));
  const mode = camAt(t);
  // shake on slams (rig only)
  if (mode === 'rig') { let sx = 0, sy = 0; [K.d20, K.hundred, K.too, K.L5 + 0.5].forEach((s0, i) => { const b = U.bump(t, s0 + 0.03, 0.06); sx += b * Math.sin(t * 95 + i) * 7; sy += b * Math.cos(t * 81 + i) * 5; });
    if (sx || sy) { const r = rig(t); stage.setCam({ ...r, tx: r.tx + sx, ty: r.ty + sy }); } }
  // pseudo motion blur: when the camera moves fast, smear the frame along its motion
  const img = stage.render(); const cp = stage.camera.position.clone(); const spd = prevCam ? cp.distanceTo(prevCam) : 0; prevCam = cp;
  O.base(img);
  if (spd > 1.2) { const k = Math.min(1, (spd - 1.2) / 6); ctx.save(); for (let i = 1; i <= 3; i++) { ctx.globalAlpha = 0.16 * k; ctx.drawImage(img, -i * 7 * k, i * 3 * k, 1920, 1080); } ctx.restore(); }
  if (dim > 0.02) { ctx.save(); ctx.globalAlpha = 0.12 * dim; ctx.fillStyle = '#1A0F06'; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); }

  // hook: giant 20 × 30 with flash, 600 counter as the slab grows
  const hookOut = 1 - U.prog(t, K.L2 - 0.2, K.L2 + 0.1);
  if (hookOut > 0) { ctx.save(); ctx.globalAlpha = hookOut; slam('20 × 30', 960, 300, 300, t, K.d20 - 0.08); ctx.restore(); }
  flash(t, K.d20 - 0.06, 0.45);
  const ci = U.prog(t, K.six - 0.05, K.six + 0.12) * (1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.3));
  if (ci > 0) { const v = Math.round(600 * U.easeOut(U.prog(t, K.six, K.hundred))), land = U.bump(t, K.hundred, 0.12); O.bigNumber([380, 700], v, 'SQ FT', ci, land * 2); ring([380, 690], t, K.hundred, BRAND.orange, 60, 300); }
  if (mode === 'rig' && t < K.L3) { const fd = 1 - U.prog(t, K.L3 - 0.4, K.L3), e1 = scr(10, -2.6), e2 = scr(22.8, 15), d1 = U.prog(t, K.d20, K.d20 + 0.2) * fd, d2 = U.prog(t, K.d30, K.d30 + 0.2) * fd;
    O.tag('20 ft', e1[0], e1[1], 34, '#fff', BRAND.ink, d1, U.backOut(d1)); O.tag('30 ft', e2[0], e2[1], 34, '#fff', BRAND.ink, d2, U.backOut(d2)); }
  const qo = 1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.2), tg = U.prog(t, K.too - 0.06, K.too + 0.16);
  if (tg > 0 && qo > 0) { ctx.save(); ctx.globalAlpha = qo; O.tag('too small?', 430, 470, 86, '#fff', BRAND.orange, tg, U.backOut(tg) * (1 + 0.1 * U.bump(t, K.too + 0.2, 0.1))); ctx.restore(); }
  pop(t, K.hundred, 0.22); pop(t, K.too, 0.18);
  // walls rise with dust; rooms land with rings and floating labels
  if (mode === 'rig' && t < F2[0]) { PLAN_W.forEach(([x, y, own]) => { const t0 = own < 0 ? K.L3 : K.rooms[own]; dust(scr(x, y), t, t0); });
    plan.rooms.forEach((r, i) => { const [x0, y0, x1, y1] = r.r, b = scr((x0 + x1) / 2, (y0 + y1) / 2, 0.3); ring(b, t, K.rooms[i] + 0.05, BRAND.orange, 10, 100);
      const a = U.prog(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3) * (1 - U.prog(t, F2[0] - 0.3, F2[0])); if (a > 0) O.label(b, scr((x0 + x1) / 2, (y0 + y1) / 2, 8.6 + Math.sin(t * 2.2 + i) * 0.4), r.n, a); }); }
  // FPV: a small "walk-through" tag while flying
  const fa = U.prog(t, F2[0] + 0.4, F2[0] + 0.7) * (1 - U.prog(t, F2[1] - 0.3, F2[1])); if (fa > 0) O.tag('WALK-THROUGH', 960, 120, 24, '#fff', 'rgba(32,30,27,0.7)', fa);
  // placement + key words
  const lo = 1 - U.prog(t, K.L5 - 0.3, K.L5);
  if (lo > 0 && t > BACK[1] - 0.05) { ctx.save(); ctx.globalAlpha = lo; slam('placement.', 200, 340, 110, t, BACK[1], BRAND.ink, 'Cormorant', 'left'); ctx.restore();
    [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]].forEach(([s, tt], i) => { const a = U.prog(t, tt - 0.05, tt + 0.12); if (a <= 0) return; const y = 480 + i * 92, hot = U.bump(t, tt + 0.2, 0.45);
      ctx.save(); ctx.globalAlpha = a * lo; ctx.fillStyle = hot > 0.2 ? BRAND.orange : BRAND.ink; ctx.beginPath(); ctx.arc(250, y, 12 + hot * 7, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = lo; O.text(s, 284, y, 62, hot > 0.4 ? BRAND.orange : BRAND.ink, 700, 'left', a, 'Cormorant'); ctx.restore(); ring([250, y], t, tt, BRAND.orange, 10, 70); flash(t, tt, 0.12); }); }
  // title slam with flash and chips
  if (t > K.L5 + 0.45) { slam('20×30 House Plan', 960, 800, 140, t, K.L5 + 0.5); flash(t, K.L5 + 0.48, 0.3); const e = U.easeOut(U.prog(t, K.L5 + 0.7, K.L5 + 1.0));
    ctx.save(); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(239,75,6,0.7)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 330 * e, 878, 660 * e, 7); ctx.restore();
    const c1 = U.prog(t, K.work - 0.1, K.work + 0.12), c2 = U.prog(t, K.mistakes - 0.1, K.mistakes + 0.12);
    O.tag('✓ layout ideas that work', 680, 940, 34, '#fff', BRAND.teal, c1, U.backOut(c1)); O.tag('✗ mistakes that waste space', 1250, 940, 34, '#fff', BRAND.orange, c2, U.backOut(c2)); pop(t, K.L5 + 0.5, 0.2); }
  O.note('Example layout · check setbacks with your local authority', U.prog(t, K.rooms[0], K.rooms[0] + 0.4));
  O.captions(T, t, new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes']));
  O.mark(mark); O.grain(t);
};
const PLAN_W = plan.walls.map(([x0, y0, x1, y1, own]) => [(x0 + x1) / 2, (y0 + y1) / 2, own]);
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready;
window.READY = true; window.GPU = stage.gpu;
