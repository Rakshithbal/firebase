// BNB Build Line · still frames 5 and 6 for M01. renderAt(5) = S28 walls (Snap + Explode), renderAt(6) = S34 waterproofing (Travel + Explode).
// Imports buildline.js read-only. No real numbers, sizes, brands or faces.
import { THREE, PAL, M, FONT, createStage, initMaterials, buildTable, block, span, tree, storey, snap, explode, ghostGuides,
  printPlane, printText, createOverlay } from './buildline.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await document.fonts.load(`800 80px ${FONT.sans}`); await document.fonts.load(`400 20px ${FONT.sans}`); await document.fonts.load(`500 20px ${FONT.sans}`); await document.fonts.load(`700 20px ${FONT.sans}`);
await document.fonts.load(`500 20px ${FONT.mono}`); await document.fonts.load(`600 20px ${FONT.mono}`); await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = createStage(); initMaterials(); const O = createOverlay(document.getElementById('c'));
const RAIL = { 6: 'M01 · ACT 2 · THE STRUCTURE · PART 6', 7: 'M01 · ACT 3 · FINISHING · PART 7' };
const tileGrid = (nx, ny, a = 0.24) => (c, W, H) => { c.strokeStyle = `rgba(20,20,20,${a})`; c.lineWidth = 3;
  for (let k = 1; k < nx; k++) { c.beginPath(); c.moveTo(W * k / nx, 0); c.lineTo(W * k / nx, H); c.stroke(); }
  for (let k = 1; k < ny; k++) { c.beginPath(); c.moveTo(0, H * k / ny); c.lineTo(W, H * k / ny); c.stroke(); } };

const F = {};

// 5 · S28 walls — Snap + Explode: plain blocks snapping into courses on the white frame; one layer over a window lifted apart
F[5] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [24, 32], spacing: 4, width: 28, active: 28, edge: 1 }); g.add(T.group); const cx = T.X(28);
  const m = new THREE.Group(); m.position.set(cx, 0, 0); g.add(m);
  const PH = 0.4, BL = 0.5, BH = 0.22, BT = 0.22, J = 0.028, CP = BH + J, CS = 0.17;
  m.add(span(-3.75, 3.75, 0, PH, -2.95, 2.95, M.warm, 0.04));
  [-3.3, 0, 3.3].forEach((x) => [-2.5, 2.5].forEach((z) => m.add(span(x - CS, x + CS, PH, 3.55, z - CS, z + CS, M.model, 0.025))));
  const bedMesh = (a, b, y, f, along) => along === 'x' ? span(a, b, y, y + J, f - BT / 2 + 0.012, f + BT / 2 - 0.012, M.core, 0.004) : span(f - BT / 2 + 0.012, f + BT / 2 - 0.012, y, y + J, a, b, M.core, 0.004);
  // one course of running bond on [a, b] (joints staggered from `origin`), along x at z = f or along z at x = f
  function course(a, b, k, f, along = 'x', { into = m, origin = null, bed = true } = {}) {
    const y = PH + k * CP + J, off = k % 2 ? (BL + J) / 2 : 0, out = []; let s = (origin ?? a) - off; while (s + BL < a) s += BL + J;
    for (; s < b - 0.02; s += BL + J) { const s0 = Math.max(a, s) + 0.004, s1 = Math.min(b, s + BL) - 0.004; if (s1 - s0 < 0.08) continue; const c = (s0 + s1) / 2, len = s1 - s0;
      const bk = along === 'x' ? block(len, BH, BT, M.model, { r: 0.02, at: V(c, y + BH / 2, f) }) : block(BT, BH, len, M.model, { r: 0.02, at: V(f, y + BH / 2, c) }); into.add(bk); out.push(bk); }
    if (bed) into.add(bedMesh(a, b, y - J, f, along)); return out; }
  const L0 = [-3.3 + CS, -CS], R0 = [CS, 3.3 - CS], Z0 = [-2.5 + CS, 2.5 - CS];
  for (let k = 0; k < 10; k++) { course(...L0, k, -2.5); course(...R0, k, -2.5); }          // back wall, nearly full
  for (let k = 0; k < 9; k++) course(...Z0, k, -3.3, 'z');                                      // left wall
  for (let k = 0; k < 8; k++) course(...Z0, k, 3.3, 'z');                                       // right wall
  const hov = course(...Z0, 8, 3.3, 'z', { bed: false }); hov.forEach((b, i) => { if (i < 3) b.visible = false; else if (i === 3) { b.position.y += 0.7; b.rotation.z = 0.04; } else b.visible = false; });
  // front-left bay: four courses down, the fifth landing now — one settling, two still in the air (the orange one lands on the word)
  for (let k = 0; k < 4; k++) course(...L0, k, 2.5);
  const now = course(...L0, 4, 2.5); const lift = [0, 0, 0, null, 0.2, 0.58];
  now.forEach((b, i) => { if (lift[i] == null) snap(b, 0.9, { drop: 1.2, settle: 0.03 }); else b.position.y += lift[i]; if (i === 5) b.rotation.z = -0.035; });
  if (now[4]) now[4].material = M.orange;
  // front-right bay: window opening, wall up to the lintel line
  const W0 = 1.05, W1 = 2.25;
  for (let k = 0; k < 7; k++) { if (k < 2) course(...R0, k, 2.5); else { course(R0[0], W0, k, 2.5, 'x', { origin: R0[0] }); course(W1, R0[1], k, 2.5, 'x', { origin: R0[0] }); } }
  const yTop = PH + 7 * CP;     // top of the wall under the exploded layer
  // exploded layer: lintel course (lintel over the opening + flanking blocks), mortar bed, block course
  const pL = new THREE.Group(), pM = new THREE.Group(), pB = new THREE.Group();
  pL.add(span(W0 - 0.32, W1 + 0.32, yTop + J, yTop + J + BH, 2.5 - BT / 2, 2.5 + BT / 2, M.warm, 0.02));
  course(R0[0], W0 - 0.35, 7, 2.5, 'x', { into: pL, origin: R0[0], bed: false }); course(W1 + 0.35, R0[1], 7, 2.5, 'x', { into: pL, origin: R0[0], bed: false });
  pL.add(bedMesh(...R0, yTop, 2.5, 'x'));
  pM.add(span(R0[0] + 0.01, R0[1] - 0.01, yTop + CP, yTop + CP + J * 2.2, 2.5 - BT / 2 + 0.012, 2.5 + BT / 2 - 0.012, M.core, 0.006));
  course(...R0, 8, 2.5, 'x', { into: pB, origin: R0[0], bed: false });
  m.add(pL, pM, pB); const GAP = 0.55, EB = 1.6; explode([pL, pM, pB], { gap: GAP, base: EB, u: 1 });
  const yHi = yTop + EB + 2 * GAP + 2 * CP + 0.05;
  m.add(ghostGuides([[R0[0], 2.5 + BT / 2], [R0[1], 2.5 + BT / 2], [R0[0], 2.5 - BT / 2], [R0[1], 2.5 - BT / 2]], yTop, yHi, { opacity: 0.4 }));
  const t1 = tree(51, 1.7); t1.position.set(cx + 5.7, 0, -3.6); const t2 = tree(55, 1.2, { kind: 'cone' }); t2.position.set(cx + 7.4, 0, -4.6); g.add(t1, t2);
  const sn = printText('28/', { size: 0.62, weight: 600, align: 'left', spacing: 0.04 }); sn.position.set(T.X(28) - 5.2, 0.004, 1.35); g.add(sn);
  // drop guides under the two blocks still in the air
  [4, 5].forEach((i) => { const b = now[i]; if (!b) return; const h = b.userData.home || b.position; const hw = (b.geometry.parameters.width || BL) / 2 - 0.03;
    m.add(ghostGuides([[b.position.x - hw, 2.5 + BT / 2], [b.position.x + hw, 2.5 + BT / 2]], PH + 4 * CP + J, b.position.y - BH / 2, { color: i === 4 ? PAL.orange : PAL.ink, opacity: 0.7 })); });
  const P = (x, y, z) => V(cx + x, y, z), zf = 2.5 + BT / 2;
  return { group: g, fog: [60, 220], light: { center: V(cx, 1.2, 0), extent: 11, softness: 16 },
    cam: { target: V(cx + 0.4, 2.3, 0.5), yaw: -27, pitch: 23, dist: 24.5, fov: 30, tx: 1170, ty: 505 },
    labels: [
      { p: P(2.75, yTop + EB + 2 * GAP + CP + J + BH * 0.6, zf), to: [1590, 180], text: 'BLOCK', num: 1 },
      { p: P(2.9, yTop + EB + GAP + CP + J * 1.1, zf - 0.01), to: [1590, 265], text: 'MORTAR BED', num: 2 },
      { p: P(2.0, yTop + EB + J + BH * 0.5, zf), to: [1590, 350], text: 'LINTEL', num: 3, sub: 'SPANS THE OPENING' },
      { p: P(L0[0] + 4 * (BL + J) + BL / 2, PH + 4 * CP + J + BH + 0.2, zf), dx: -150, dy: -190, text: 'SETTLES INTO PLACE', side: -1, sub: 'ONE COURSE AT A TIME' },
      { p: P(-2.0, PH + 2 * CP + 0.12, zf), dx: -110, dy: 150, text: 'STAGGERED JOINTS', side: -1 } ],
    chrome: { rail: RAIL[6], station: '28', title: 'WALLS:\nBRICK VS BLOCK', headline: 'Walls go up *course* by course.', deck: 'Courses level and plumb, joints staggered and fully filled. The frame carries the house.', verbs: ['SNAP', 'EXPLODE'] },
    band: { fig: 'FIG. 28', figText: 'Infill walls on the frame · one layer lifted apart · not to scale', station: 28, caption: 'Workmanship matters more than the material.', hot: ['Workmanship'] } };
};

// 6 · S34 waterproofing — Travel + Explode: the layers ride the build line in order toward the terrace, which shows the same order lifted apart
F[6] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [29, 38], spacing: 2.2, width: 28, active: 34, before: 12, after: 9, edge: 1 }); g.add(T.group);
  const L = [['BASE SLAB', 0.2, M.warm], ['WATERPROOF COAT', 0.07, M.orange], ['PROTECTION LAYER', 0.12, M.core], ['TILE', 0.08, M.model]];
  // riding the track: the base slab leads, the tile comes last
  L.forEach(([n, t, mat], i) => { const x = T.X(33.4 - i * 1.05);
    g.add(block(1.5, 0.1, 1.5, M.model, { r: 0.03, at: V(x, 0.05, 0) }));
    g.add(block(1.15, t, 1.15, mat, { r: 0.012, at: V(x, 0.1 + t / 2, 0) }));
    if (n === 'TILE') { const tp = printPlane(1.15, 1.15, tileGrid(3, 3, 0.26), { px: 120 }); tp.position.set(x, 0.1 + t + 0.002, 0); g.add(tp); }
    const lb = printText(`0${i + 1}  ${n}`, { size: 0.15, weight: 600, spacing: 0.1, color: n === 'WATERPROOF COAT' ? PAL.orange : PAL.ink }); lb.position.set(x, 0.004, 1.05 + (i % 2) * 0.36); g.add(lb); });
  const io = printText('IN THIS ORDER  →', { size: 0.21, weight: 500, spacing: 0.2, color: 'rgba(20,20,20,0.55)' }); io.position.set(T.X(31.8), 0.004, -1.05); g.add(io);
  // terrace corner on a short storey, layers lifted apart
  const tc = new THREE.Group(); const TX = T.X(36.6), TZ = -0.9; tc.position.set(TX, 0, TZ); g.add(tc);
  const x0 = -2.1, x1 = 2.1, z0 = -1.7, z1 = 1.7, PT = 0.15, H1 = 1.25, SL = 0.26, PH = 0.7;
  const st = storey(x1 - x0 - 0.3, z1 - z0 - 0.3, H1, { front: [{ x0: -1.1, x1: 0.1, y0: 0.35, y1: 1.0 }], left: [{ x0: -0.5, x1: 0.5, y0: 0.35, y1: 1.0 }] }); tc.add(st);
  const ys = H1; tc.add(span(x0, x1, ys, ys + SL, z0, z1, M.model, 0.03));
  const yb = ys + SL; tc.add(span(x0, x1, yb, yb + PH, z0, z0 + PT, M.model, 0.02), span(x1 - PT, x1, yb, yb + PH, z0, z1, M.model, 0.02));
  const ix1 = x1 - PT, iz0 = z0 + PT; let y = yb; const parts = [], tops = [];
  L.forEach(([n, t, mat]) => { const p = new THREE.Group(); p.add(span(x0, ix1, y, y + t, iz0, z1, mat, 0.012));
    if (n === 'WATERPROOF COAT') p.add(span(x0, ix1, y, y + 0.4, iz0, iz0 + 0.04, M.orange, 0.01), span(ix1 - 0.04, ix1, y, y + 0.4, iz0, z1, M.orange, 0.01));
    if (n === 'TILE') { const tp = printPlane(ix1 - x0, z1 - iz0, tileGrid(7, 6, 0.22), { px: 120 }); tp.position.set((x0 + ix1) / 2, y + t + 0.002, (iz0 + z1) / 2); p.add(tp); }
    tc.add(p); parts.push(p); tops.push(y + t); y += t; });
  const GAP = 0.6, BASE = 0.45; explode(parts, { gap: GAP, base: BASE, u: 1 });
  // the base slab stays on the structure (it is the structure's top); lift only coat, protection, tile
  parts[0].position.y = 0; parts.slice(1).forEach((p, i) => { p.position.y = BASE + i * GAP; });
  const lift = (i) => (i === 0 ? 0 : BASE + (i - 1) * GAP);
  tc.add(ghostGuides([[x0, z1], [ix1, z1], [x0, iz0]], yb, tops[3] + lift(3) + 0.05, { opacity: 0.35 }));
  const t1 = tree(61, 1.7); t1.position.set(TX + 4.0, 0, -4.4); const t2 = tree(65, 1.2, { kind: 'cone' }); t2.position.set(TX + 5.2, 0, -2.2); g.add(t1, t2);
  const sn = printText('34/', { size: 0.62, weight: 600, align: 'left', spacing: 0.04 }); sn.position.set(T.X(34) + 0.95, 0.004, -1.25); g.add(sn);
  const lp = (i) => V(TX + x0, tops[i] + lift(i) - 0.025, TZ + 0.3 - i * 0.15);
  return { group: g, fog: [60, 220], light: { center: V(T.X(34.5), 0.8, 0), extent: 12, softness: 16 },
    cam: { target: V(T.X(34.4), 1.3, -0.3), yaw: -30, pitch: 25, dist: 24.5, fov: 30, tx: 1170, ty: 500 },
    labels: [
      { p: lp(3), to: [1150, 215], text: 'TILE', num: 4, side: -1 },
      { p: lp(2), to: [1150, 290], text: 'PROTECTION LAYER', num: 3, side: -1 },
      { p: lp(1), to: [1150, 365], text: 'WATERPROOF COAT', num: 2, hot: true, side: -1, sub: 'TURNS UP THE PARAPET' },
      { p: lp(0), to: [1150, 455], text: 'BASE SLAB', num: 1, side: -1 },
      { p: V(T.X(33.4), 0.28, 0.5), dx: -60, dy: 170, text: 'SAME ORDER ON THE LINE', side: -1, sub: 'EACH LAYER CURES FIRST' } ],
    chrome: { rail: RAIL[7], station: '34', title: 'WATERPROOFING:\nBATHS + TERRACE', headline: '*Waterproof* before you tile.', deck: 'On a clean, sound, dry surface, in the right order. Then a ponding test.', verbs: ['TRAVEL', 'EXPLODE'] },
    band: { fig: 'FIG. 34', figText: 'Terrace layers in order, bottom to top · not to scale', station: 34, caption: 'Far cheaper to protect during construction than to repair later.', hot: ['protect'] } };
};

// ---------- render ----------
const cache = {};
function setup(t) { const f = cache[t] || (cache[t] = F[t]()); S.clear(); S.content.add(f.group); S.light(f.light); S.fog(...f.fog); S.setCam(f.cam); return f; }
window.renderAt = (t) => {
  const f = setup(t); const img = S.render(); O.base(img);
  f.labels.forEach((l) => { const p = S.project(l.p); O.leader(p, l.to || [p[0] + l.dx, p[1] + l.dy], l.text, l); });
  O.chrome(f.chrome); O.band(f.band); O.mark(mark); O.grain();
};
window.READY = true; window.GPU = S.gpu;
