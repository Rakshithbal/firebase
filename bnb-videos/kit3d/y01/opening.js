// Y01 opening on the 3D kit, vivid look, with the "punch" layer: camera swoop, type slams with glow, pulse rings,
// floating labels, colour pop on key words. Uses the same timing.json (Kokoro draft voice) as the 2D draft.
import * as THREE from 'three';
import { createStage, camTrack, BRAND } from '../kit/core.js';
import { buildHouse } from '../kit/house.js';
import { createOverlay, timeline, U } from '../kit/ui.js';

const T = await (await fetch('timing.json')).json();
const plan = await (await fetch('../plans/20x30_2bhk.json')).json();
const stage = createStage({ look: 'vivid' });
const O = createOverlay(document.getElementById('c')); const ctx = O.ctx; const mark = document.getElementById('mark');
const tl = timeline(T);
const house = buildHouse(plan); stage.scene.add(house.root);

// ---- beats
const K = { L2: tl.start('L2'), L3: tl.start('L3'), L4: tl.start('L4'), L5: tl.start('L5'), L5e: tl.end('L5'),
  d20: tl.word('L1', 'twenty'), d30: tl.word('L1', 'thirty'), six: tl.word('L1', 'six'), hundred: tl.wordEnd('L1', 'hundred'), sq: tl.word('L1', 'square'),
  think: tl.word('L2', 'think'), too: tl.word('L2', 'too'), trick: tl.word('L4', 'trick'), space: tl.word('L4', 'space'),
  wall: tl.word('L4', 'wall'), door: tl.word('L4', 'door'), window: tl.word('L4', 'window'), work: tl.word('L5', 'work'), mistakes: tl.word('L5', 'mistakes') };
K.rooms = [0, 1, 2, 3, 4, 5].map((i) => K.L3 + 0.25 + i * 0.3);
const SLAMS = [K.d20, K.hundred, K.too, ...K.rooms, K.wall, K.door, K.window, K.L5 + 0.5];

// ---- camera: high top-down swoop into iso, push on the doubt, orbit on placement, pull out for the title
const cam = camTrack([
  { t: 0.0, s: 30, yaw: -0.15, pitch: 0.12, tx: 960, ty: 560 },
  { t: 1.6, s: 21, yaw: -0.72, pitch: 0.86, tx: 1000, ty: 580 },
  { t: K.L2, s: 22, yaw: -0.78, pitch: 0.86, tx: 1060, ty: 570 },
  { t: K.L3 - 0.1, s: 25, yaw: -0.86, pitch: 0.84, tx: 1080, ty: 560 },
  { t: K.L3 + 1.6, s: 19.5, yaw: -0.97, pitch: 0.92, tx: 1080, ty: 540 },
  { t: K.L4, s: 20, yaw: -1.02, pitch: 0.92, tx: 1100, ty: 540 },
  { t: K.window + 0.6, s: 24, yaw: -1.32, pitch: 0.84, tx: 1120, ty: 560 },
  { t: K.L5 + 0.2, s: 23, yaw: -1.38, pitch: 0.86, tx: 1100, ty: 560 },
  { t: K.L5 + 1.8, s: 15.5, yaw: -1.05, pitch: 1.0, tx: 960, ty: 420 },
  { t: 40, s: 15, yaw: -0.95, pitch: 1.0, tx: 960, ty: 420 },
]);
const shake = (t) => { let x = 0, y = 0; SLAMS.forEach((s0, i) => { const b = U.bump(t, s0 + 0.03, 0.07); x += b * Math.sin(t * 90 + i) * 5; y += b * Math.cos(t * 77 + i) * 4; }); return [x, y]; };

// ---- punch helpers (2D)
function ring(p, t, t0, col = BRAND.orange, r0 = 18, r1 = 150) { const u = U.prog(t, t0, t0 + 0.55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = 6 * (1 - u) + 1; ctx.beginPath(); ctx.arc(p[0], p[1], U.lerp(r0, r1, U.easeOut(u)), 0, 7); ctx.stroke(); ctx.restore(); }
function slamText(s, x, y, size, t, t0, color = BRAND.ink, font = 'Cormorant', align = 'center', hold = 99, glow = true) {
  const a = U.prog(t, t0 - 0.02, t0 + 0.12) * (1 - U.prog(t, t0 + hold, t0 + hold + 0.3)); if (a <= 0) return; const e = U.prog(t, t0, t0 + 0.28), sc = U.lerp(1.55, 1, U.backOut(e));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px "${font}"`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (e < 1) for (let k = 3; k >= 1; k--) { ctx.globalAlpha = a * 0.12 * (1 - e); ctx.fillStyle = color; ctx.fillText(s, 0, k * 10 * (1 - e)); }
  ctx.globalAlpha = a; if (glow) { ctx.shadowColor = 'rgba(239,75,6,0.55)'; ctx.shadowBlur = 40 * U.bump(t, t0 + 0.15, 0.35) + 6; } ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore(); }
function pop(t, t0, strength = 0.16) { const b = U.bump(t, t0 + 0.08, 0.16); if (b < 0.01) return; const g = ctx.createRadialGradient(960, 540, 300, 960, 540, 1100);
  g.addColorStop(0, 'rgba(239,75,6,0)'); g.addColorStop(1, `rgba(239,75,6,${strength * b})`); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); }
const scr = (x, y, z = 0) => stage.project(house.W(x, y, z));

// ---- frame
window.renderAt = function (t) {
  house.buildIn(t, { slab: [0.05, 0.75], shell: [K.L3 - 0.05, K.L3 + 0.7], rooms: K.rooms, door: [K.door - 0.05, K.door + 0.6], window: [K.window - 0.05, K.window + 0.5], landscape: [0.5, 1.5] });
  house.glowWalls(2.4 * U.bump(t, K.wall + 0.15, 0.35)); house.glowWindows(0.9 * U.bump(t, K.window + 0.3, 0.4));
  house.ground.doorMaterial.emissiveIntensity = 0.28 + 1.4 * U.bump(t, K.door + 0.35, 0.4);
  stage.setAO(U.prog(t, K.L3 - 0.1, K.L3 + 0.5));
  const c = cam(t), [sx, sy] = shake(t); stage.setCam({ ...c, tx: c.tx + sx, ty: c.ty + sy });
  O.base(stage.render());

  // hook: 20 × 30 slam, dimension tags, 600 counter with pulse
  const hookOut = 1 - U.prog(t, K.L2 - 0.2, K.L2 + 0.1);
  if (hookOut > 0) { ctx.save(); ctx.globalAlpha = hookOut; slamText('20 × 30', 400, 470, 210, t, K.d20 - 0.05, BRAND.ink); ctx.restore(); }
  const fd = 1 - U.prog(t, K.L3, K.L3 + 0.4), e1 = scr(10, -2.6), e2 = scr(22.8, 15), d1 = U.prog(t, K.d20, K.d20 + 0.2) * fd, d2 = U.prog(t, K.d30, K.d30 + 0.2) * fd;
  O.tag('20 ft', e1[0], e1[1], 34, '#fff', BRAND.ink, d1, U.backOut(d1)); O.tag('30 ft', e2[0], e2[1], 34, '#fff', BRAND.ink, d2, U.backOut(d2)); ring(e1, t, K.d20); ring(e2, t, K.d30);
  const ci = U.prog(t, K.six - 0.05, K.six + 0.15) * (1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.3));
  if (ci > 0) { const v = Math.round(600 * U.easeOut(U.prog(t, K.six, K.hundred))), land = U.bump(t, K.hundred, 0.12); O.bigNumber([400, 700], v, 'SQ FT', ci, land); ring([400, 690], t, K.hundred, BRAND.orange, 60, 260); }
  // doubt: "too small?" slams with a shake
  const qo = 1 - U.prog(t, K.L3 - 0.1, K.L3 + 0.2), tg = U.prog(t, K.too - 0.06, K.too + 0.18);
  if (tg > 0 && qo > 0) { ctx.save(); ctx.globalAlpha = qo; O.tag('too small?', 420, 470, 70, '#fff', BRAND.orange, tg, U.backOut(tg) * (1 + 0.08 * U.bump(t, K.too + 0.2, 0.1))); ctx.restore(); }
  pop(t, K.hundred); pop(t, K.too, 0.12);
  // rooms land: pulse rings + floating labels
  const labA = 1 - U.prog(t, K.L4 + 0.2, K.L4 + 0.6);
  plan.rooms.forEach((r, i) => { const [x0, y0, x1, y1] = r.r, b = scr((x0 + x1) / 2, (y0 + y1) / 2, 0.3); ring(b, t, K.rooms[i] + 0.05, BRAND.orange, 10, 90);
    const a = U.prog(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3) * labA; if (a > 0) { const p = scr((x0 + x1) / 2, (y0 + y1) / 2, 8.6 + Math.sin(t * 2.2 + i) * 0.35); O.label(b, p, r.n, a); } });
  // the trick: placement, with colour pop on each key word
  const lo = 1 - U.prog(t, K.L5 - 0.3, K.L5);
  if (lo > 0) { slamText('The trick:', 230, 330, 46, t, K.trick - 0.05, BRAND.soft, 'Inter', 'left', 99, false); slamText('placement.', 228, 400, 96, t, K.space, BRAND.ink, 'Cormorant', 'left');
    [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]].forEach(([s, tt], i) => { const a = U.prog(t, tt - 0.05, tt + 0.15); if (a <= 0) return; const y = 520 + i * 84, hot = U.bump(t, tt + 0.2, 0.45);
      ctx.save(); ctx.globalAlpha = a * lo; ctx.fillStyle = hot > 0.2 ? BRAND.orange : BRAND.ink; ctx.beginPath(); ctx.arc(250, y, 11 + hot * 5, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = lo; O.text(s, 280, y, 54, hot > 0.4 ? BRAND.orange : BRAND.ink, 700, 'left', a, 'Cormorant'); ctx.restore(); ring([250, y], t, tt, BRAND.orange, 10, 60); });
    pop(t, K.wall, 0.12); pop(t, K.door, 0.12); pop(t, K.window, 0.12); }
  // title slam
  const ti = U.prog(t, K.L5 + 0.5, K.L5 + 0.8);
  if (ti > 0) { slamText('20×30 House Plan', 960, 800, 124, t, K.L5 + 0.5, BRAND.ink); const e = U.easeOut(U.prog(t, K.L5 + 0.75, K.L5 + 1.1));
    ctx.save(); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(239,75,6,0.6)'; ctx.shadowBlur = 18; ctx.fillRect(960 - 300 * e, 870, 600 * e, 6); ctx.restore();
    const c1 = U.prog(t, K.work - 0.1, K.work + 0.15), c2 = U.prog(t, K.mistakes - 0.1, K.mistakes + 0.15);
    O.tag('✓ layout ideas that work', 690, 930, 32, '#fff', BRAND.teal, c1, U.backOut(c1)); O.tag('✗ mistakes that waste space', 1240, 930, 32, '#fff', BRAND.orange, c2, U.backOut(c2)); pop(t, K.L5 + 0.5, 0.14); }
  O.note('Example layout · check setbacks with your local authority', U.prog(t, K.rooms[0], K.rooms[0] + 0.4));
  O.captions(T, t, new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes']));
  O.mark(mark); O.grain(t);
};
await document.fonts.load('700 40px Cormorant'); await document.fonts.load('700 38px Inter'); await document.fonts.load('800 34px Inter'); await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
