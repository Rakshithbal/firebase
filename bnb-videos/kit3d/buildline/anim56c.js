// BNB Build Line · 10 s animation of still frames 5 → 6 for a video preview. window.renderAt(t), t in [0, 10].
// Scene 1 (0–5)  S28 walls  · Snap + Explode: courses snap in course by course, the orange block lands last (~3.5 s), the layer over
//                the window lifts apart (4–4.8 s) with callouts 1–3.
// Scene 2 (5–10) S34 waterproofing · Travel + Explode: four trays ride the track in order (5–7.5 s), the terrace layers lift apart
//                (8–9.5 s) with callouts 1–4, the orange waterproof coat last. Cut at t = 5 with a 0.3 s paper-white dip.
// Deterministic: every animated property is set from t alone on each call. Imports buildline.js read-only (copied from frames56.js).
import { THREE, PAL, M, FONT, createStage, initMaterials, buildTable, block, span, tree, storey, snap, explode, ghostGuides,
  printPlane, printText, createOverlay as baseOverlay, ease, clamp01, lerp } from './buildline.js';
import { setupPalette, stylizeStage, paletteMats, paletteOverlay } from './palettes.js';
const PP = setupPalette({ PAL, M }); const createOverlay = paletteOverlay(baseOverlay, PP);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await document.fonts.load(`800 80px ${FONT.sans}`); await document.fonts.load(`400 20px ${FONT.sans}`); await document.fonts.load(`500 20px ${FONT.sans}`); await document.fonts.load(`700 20px ${FONT.sans}`);
await document.fonts.load(`500 20px ${FONT.mono}`); await document.fonts.load(`600 20px ${FONT.mono}`); await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP); const main = document.getElementById('c'); const O = createOverlay(main); const ctx = main.getContext('2d');
const RAIL = { 6: 'M01 · ACT 2 · THE STRUCTURE · PART 6', 7: 'M01 · ACT 3 · FINISHING · PART 7' };
const tileGrid = (nx, ny, a = 0.24) => (c, W, H) => { c.strokeStyle = a; c.lineWidth = 3;
  for (let k = 1; k < nx; k++) { c.beginPath(); c.moveTo(W * k / nx, 0); c.lineTo(W * k / nx, H); c.stroke(); }
  for (let k = 1; k < ny; k++) { c.beginPath(); c.moveTo(0, H * k / ny); c.lineTo(W, H * k / ny); c.stroke(); } };
const seg = (s, a, d) => clamp01((s - a) / d);              // linear 0..1 progress of s over [a, a + d]
const guideMat = (g) => { let m = null; g.traverse((o) => { if (o.material) m = o.material; }); return m; };
// guides built from y0 to y1; show only y0 .. y0 + k·(y1 − y0)
const stretch = (g, y0, k) => { const kk = Math.max(1e-3, k); g.scale.y = kk; g.position.y = y0 * (1 - kk); g.visible = k > 0.005; };

const F = {};

// ---------- scene 1 · S28 walls ----------
F[1] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [24, 32], spacing: 4, width: 28, active: 28, edge: 1 }); g.add(T.group); const cx = T.X(28);
  const m = new THREE.Group(); m.position.set(cx, 0, 0); g.add(m);
  const PH = 0.4, BL = 0.5, BH = 0.22, BT = 0.22, J = 0.028, CP = BH + J, CS = 0.17;
  m.add(span(-3.75, 3.75, 0, PH, -2.95, 2.95, MAT.plinthBase, 0.04));
  [-3.3, 0, 3.3].forEach((x) => [-2.5, 2.5].forEach((z) => m.add(span(x - CS, x + CS, PH, 3.55, z - CS, z + CS, MAT.concrete, 0.025))));
  const bedMesh = (a, b, y, f, along) => along === 'x' ? span(a, b, y, y + J, f - BT / 2 + 0.012, f + BT / 2 - 0.012, MAT.mortar, 0.004) : span(f - BT / 2 + 0.012, f + BT / 2 - 0.012, y, y + J, a, b, MAT.mortar, 0.004);
  // schedule: level k starts at K0 + k·DK; walls further back go first within a level; blocks stagger along the wall
  const K0 = 0.2, DK = 0.27, DUR = 0.42, ALONG = 0.18, blocks = [], beds = [];
  const t0 = (k, wo) => K0 + k * DK + wo;
  function course(a, b, k, f, along = 'x', { into = m, origin = null, bed = true, wo = 0, mat = MAT.brick } = {}) {
    const y = PH + k * CP + J, off = k % 2 ? (BL + J) / 2 : 0, out = []; let s = (origin ?? a) - off; while (s + BL < a) s += BL + J;
    for (; s < b - 0.02; s += BL + J) { const s0 = Math.max(a, s) + 0.004, s1 = Math.min(b, s + BL) - 0.004; if (s1 - s0 < 0.08) continue; const c = (s0 + s1) / 2, len = s1 - s0;
      const bk = along === 'x' ? block(len, BH, BT, mat, { r: 0.02, at: V(c, y + BH / 2, f) }) : block(BT, BH, len, mat, { r: 0.02, at: V(f, y + BH / 2, c) }); into.add(bk); out.push(bk); }
    const n = out.length; out.forEach((bk, i) => { bk.userData.home = bk.position.clone(); blocks.push({ b: bk, t: t0(k, wo) + (n > 1 ? i / (n - 1) : 0) * ALONG, dur: DUR }); });
    if (bed) { const bm = bedMesh(a, b, y - J, f, along); into.add(bm); beds.push({ b: bm, t: t0(k, wo) }); } return out; }
  const L0 = [-3.3 + CS, -CS], R0 = [CS, 3.3 - CS], Z0 = [-2.5 + CS, 2.5 - CS];
  for (let k = 0; k < 10; k++) { course(...L0, k, -2.5); course(...R0, k, -2.5); }                       // back wall
  for (let k = 0; k < 9; k++) course(...Z0, k, -3.3, 'z', { wo: 0.04 });                                     // left wall
  for (let k = 0; k < 8; k++) course(...Z0, k, 3.3, 'z', { wo: 0.04 });                                      // right wall
  for (let k = 0; k < 4; k++) course(...L0, k, 2.5, 'x', { wo: 0.08, mat: MAT.aac });                                      // front-left bay
  const now = course(...L0, 4, 2.5, 'x', { wo: 0.08, mat: MAT.aac });
  // the orange block: lands last, on the word (~3.5 s)
  const OR = { dur: 0.5 }; OR.t = 3.5 - 0.82 * OR.dur;
  const orange = now[4]; orange.material = M.orange; blocks.find((r) => r.b === orange).t = OR.t; blocks.find((r) => r.b === orange).dur = OR.dur;
  // front-right bay: window opening, wall up to the lintel line
  const W0 = 1.05, W1 = 2.25;
  for (let k = 0; k < 7; k++) { if (k < 2) course(...R0, k, 2.5, 'x', { wo: 0.08, mat: MAT.aac }); else { course(R0[0], W0, k, 2.5, 'x', { origin: R0[0], wo: 0.08, mat: MAT.aac }); course(W1, R0[1], k, 2.5, 'x', { origin: R0[0], wo: 0.12, mat: MAT.aac }); } }
  const yTop = PH + 7 * CP;
  // the layer that later lifts apart: lintel course (lintel + flanking blocks + bed), mortar bed, block course
  const pL = new THREE.Group(), pM = new THREE.Group(), pB = new THREE.Group();
  const lin = span(W0 - 0.32, W1 + 0.32, yTop + J, yTop + J + BH, 2.5 - BT / 2, 2.5 + BT / 2, MAT.lintel, 0.02); pL.add(lin); lin.userData.home = lin.position.clone();
  blocks.push({ b: lin, t: t0(7, 0.12), dur: DUR + 0.06 });
  course(R0[0], W0 - 0.35, 7, 2.5, 'x', { into: pL, origin: R0[0], bed: false, wo: 0.08, mat: MAT.aac }); course(W1 + 0.35, R0[1], 7, 2.5, 'x', { into: pL, origin: R0[0], bed: false, wo: 0.16, mat: MAT.aac });
  const lb = bedMesh(...R0, yTop, 2.5, 'x'); pL.add(lb); beds.push({ b: lb, t: t0(7, 0.08) });
  const mb = span(R0[0] + 0.01, R0[1] - 0.01, yTop + CP, yTop + CP + J * 2.2, 2.5 - BT / 2 + 0.012, 2.5 + BT / 2 - 0.012, MAT.mortar, 0.006); pM.add(mb); beds.push({ b: mb, t: t0(8, 0.08) });
  course(...R0, 8, 2.5, 'x', { into: pB, origin: R0[0], bed: false, wo: 0.08, mat: MAT.aac });
  m.add(pL, pM, pB); const GAP = 0.55, EB = 1.6, LAYERS = [pL, pM, pB]; explode(LAYERS, { gap: GAP, base: EB, u: 0 });
  const yHi = yTop + EB + 2 * GAP + 2 * CP + 0.05;
  const gg = ghostGuides([[R0[0], 2.5 + BT / 2], [R0[1], 2.5 + BT / 2], [R0[0], 2.5 - BT / 2], [R0[1], 2.5 - BT / 2]], yTop, yHi, { opacity: 0.4 }); m.add(gg); const ggm = guideMat(gg);
  const t1 = tree(51, 1.7); t1.position.set(cx + 5.7, 0, -3.6); const t2 = tree(55, 1.2, { kind: 'cone' }); t2.position.set(cx + 7.4, 0, -4.6); g.add(t1, t2);
  const sn = printText('28/', { size: 0.62, weight: 600, align: 'left', spacing: 0.04 }); sn.position.set(T.X(28) - 5.2, 0.004, 1.35); g.add(sn);
  const P = (x, y, z) => V(cx + x, y, z), zf = 2.5 + BT / 2;
  const EX = [4.0, 0.8];                                  // explode window
  const update = (t) => {
    blocks.forEach(({ b, t: st, dur }) => { const u = (t - st) / dur; b.visible = u > 0; if (u > 0) snap(b, u, { drop: 0.6, settle: 0.022 }); else b.position.copy(b.userData.home); });
    beds.forEach(({ b, t: st }) => { b.visible = t >= st + 0.25; });
    const u = seg(t, EX[0], EX[1]); explode(LAYERS, { gap: GAP, base: EB, u }); const e = ease(u);
    stretch(gg, yTop, e); ggm.opacity = 0.4 * clamp01(u * 3);
    const c = ease(t / 4.85);
    return { target: V(cx + 0.4, lerp(2.0, 2.3, c), 0.5), yaw: lerp(-30, -27, c), pitch: lerp(25.5, 23, c), dist: lerp(28, 24.5, c), fov: 30, tx: 1170, ty: 505 };
  };
  const e = () => ease(seg(S._t, EX[0], EX[1]));
  return { group: g, fog: [60, 220], light: { center: V(cx, 1.2, 0), extent: 11, softness: 16 }, update, t0: 0,
    labels: [
      { at: 1.75, p: () => P(-2.0, PH + 2 * CP + 0.12, zf), dx: -110, dy: 150, text: 'STAGGERED JOINTS', side: -1 },
      { at: 3.58, p: () => P(L0[0] + 4 * (BL + J) + BL / 2, PH + 4 * CP + J + BH + 0.06, zf), dx: -150, dy: -190, text: 'SETTLES INTO PLACE', side: -1, sub: 'ONE COURSE AT A TIME' },
      { at: 4.3, p: () => P(2.75, yTop + (EB + 2 * GAP) * e() + CP + J + BH * 0.6, zf), to: [1590, 180], text: 'BLOCK', num: 1 },
      { at: 4.42, p: () => P(2.9, yTop + (EB + GAP) * e() + CP + J * 1.1, zf - 0.01), to: [1590, 265], text: 'MORTAR BED', num: 2 },
      { at: 4.54, p: () => P(2.0, yTop + EB * e() + J + BH * 0.5, zf), to: [1590, 350], text: 'LINTEL', num: 3, sub: 'SPANS THE OPENING' } ],
    chrome: { rail: RAIL[6], station: '28', title: 'WALLS:\nBRICK VS BLOCK', headline: 'Walls go up *course* by course.', deck: 'Courses level and plumb, joints staggered and fully filled. The frame carries the house.', verbs: ['SNAP', 'EXPLODE'] },
    band: { fig: 'FIG. 28', figText: 'Infill walls on the frame · one layer lifted apart · not to scale', station: 28, caption: 'Workmanship matters more than the material.', hot: ['Workmanship'] } };
};

// ---------- scene 2 · S34 waterproofing ----------
F[2] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [29, 38], spacing: 2.2, width: 28, active: 34, before: 12, after: 9, edge: 1 }); g.add(T.group);
  const L = [['BASE SLAB', 0.2, MAT.slab], ['WATERPROOF COAT', 0.07, M.orange], ['PROTECTION LAYER', 0.12, MAT.screed], ['TILE', 0.08, MAT.tile]];
  // trays ride the track in order: the base slab leads, the tile comes last
  const TRAVEL = 9.0, trays = [];
  L.forEach(([n, t, mat], i) => { const x = T.X(33.4 - i * 1.05); const tr = new THREE.Group();
    tr.add(block(1.5, 0.1, 1.5, MAT.tray, { r: 0.03, at: V(0, 0.05, 0) }));
    tr.add(block(1.15, t, 1.15, mat, { r: 0.012, at: V(0, 0.1 + t / 2, 0) }));
    if (n === 'TILE') { const tp = printPlane(1.15, 1.15, tileGrid(3, 3, MAT.tileLine(0.26)), { px: 120 }); tp.position.set(0, 0.1 + t + 0.002, 0); tr.add(tp); }
    g.add(tr);
    const lb = printText(`0${i + 1}  ${n}`, { size: 0.15, weight: 600, spacing: 0.1, color: n === 'WATERPROOF COAT' ? PAL.orange : PAL.ink }); lb.position.set(x, 0.004, 1.05 + (i % 2) * 0.36); g.add(lb);
    trays.push({ g: tr, x, lb, s0: 0.15 + i * 0.3, dur: 1.5 }); });
  const io = printText('IN THIS ORDER  →', { size: 0.21, weight: 500, spacing: 0.2, color: 'rgba(20,20,20,0.55)' }); io.position.set(T.X(31.8), 0.004, -1.05); g.add(io);
  // terrace corner on a short storey; layers start stacked, then lift apart
  const tc = new THREE.Group(); const TX = T.X(36.6), TZ = -0.9; tc.position.set(TX, 0, TZ); g.add(tc);
  const x0 = -2.1, x1 = 2.1, z0 = -1.7, z1 = 1.7, PT = 0.15, H1 = 1.25, SL = 0.26, PH = 0.7;
  const st = storey(x1 - x0 - 0.3, z1 - z0 - 0.3, H1, { front: [{ x0: -1.1, x1: 0.1, y0: 0.35, y1: 1.0 }], left: [{ x0: -0.5, x1: 0.5, y0: 0.35, y1: 1.0 }], mat: MAT.house }); tc.add(st);
  const ys = H1; tc.add(span(x0, x1, ys, ys + SL, z0, z1, MAT.termSlab, 0.03));
  const yb = ys + SL; tc.add(span(x0, x1, yb, yb + PH, z0, z0 + PT, MAT.parapet, 0.02), span(x1 - PT, x1, yb, yb + PH, z0, z1, MAT.parapet, 0.02));
  const ix1 = x1 - PT, iz0 = z0 + PT; let y = yb; const parts = [], tops = [];
  L.forEach(([n, t, mat]) => { const p = new THREE.Group(); p.add(span(x0, ix1, y, y + t, iz0, z1, mat, 0.012));
    if (n === 'WATERPROOF COAT') p.add(span(x0, ix1, y, y + 0.4, iz0, iz0 + 0.04, M.orange, 0.01), span(ix1 - 0.04, ix1, y, y + 0.4, iz0, z1, M.orange, 0.01));
    if (n === 'TILE') { const tp = printPlane(ix1 - x0, z1 - iz0, tileGrid(7, 6, MAT.tileLine(0.22)), { px: 120 }); tp.position.set((x0 + ix1) / 2, y + t + 0.002, (iz0 + z1) / 2); p.add(tp); }
    tc.add(p); parts.push(p); tops.push(y + t); y += t; });
  const GAP = 0.6, BASE = 0.45; const finalLift = (i) => (i === 0 ? 0 : BASE + (i - 1) * GAP);
  // lift windows (scene-local s): tile and protection clear the way first, the orange coat rises last
  const LIFT = { 3: [3.1, 0.7], 2: [3.25, 0.7], 1: [3.85, 0.6] };
  const finalTop = tops[3] + finalLift(3) + 0.05;
  const gg = ghostGuides([[x0, z1], [ix1, z1], [x0, iz0]], yb, finalTop, { opacity: 0.35 }); tc.add(gg); const ggm = guideMat(gg);
  const t1 = tree(61, 1.7); t1.position.set(TX + 4.0, 0, -4.4); const t2 = tree(65, 1.2, { kind: 'cone' }); t2.position.set(TX + 5.2, 0, -2.2); g.add(t1, t2);
  const sn = printText('34/', { size: 0.62, weight: 600, align: 'left', spacing: 0.04 }); sn.position.set(T.X(34) + 0.95, 0.004, -1.25); g.add(sn);
  const update = (t) => { const s = t - 5;
    trays.forEach(({ g: tr, x, lb, s0, dur }) => { const e = ease(seg(s, s0, dur)); tr.position.set(x - TRAVEL * (1 - e), 0, 0); lb.material.opacity = ease(seg(s, s0 + dur - 0.35, 0.4)); });
    io.material.opacity = ease(seg(s, 0.3, 0.6));
    parts.forEach((p, i) => { p.position.y = i === 0 ? 0 : finalLift(i) * ease(seg(s, ...LIFT[i])); });
    const k = (tops[3] + parts[3].position.y + 0.05 - yb) / (finalTop - yb), ls = seg(s, 3.1, 0.3); stretch(gg, yb, ls > 0 ? k : 0); ggm.opacity = 0.35 * ls;
    const d = ease(s / 3.2), pu = ease((s - 1.4) / 3.1);
    return { target: V(lerp(T.X(32.6), T.X(34.4), d), 1.3, -0.3), yaw: lerp(-28, -30, d), pitch: lerp(22.5, 25, pu), dist: lerp(26.5, 24.5, pu), fov: 30, tx: 1170, ty: 500 };
  };
  const lp = (i) => () => V(TX + x0, tops[i] + parts[i].position.y - 0.025, TZ + 0.3 - i * 0.15);
  return { group: g, fog: [60, 220], light: { center: V(T.X(34.5), 0.8, 0), extent: 12, softness: 16 }, update, t0: 5,
    labels: [
      { at: 7.55, p: () => V(trays[0].g.position.x, 0.28, 0.5), dx: -60, dy: 170, text: 'SAME ORDER ON THE LINE', side: -1, sub: 'EACH LAYER CURES FIRST' },
      { at: 8.0, p: lp(0), to: [1150, 455], text: 'BASE SLAB', num: 1, side: -1 },
      { at: 8.6, p: lp(2), to: [1150, 290], text: 'PROTECTION LAYER', num: 3, side: -1 },
      { at: 8.78, p: lp(3), to: [1150, 215], text: 'TILE', num: 4, side: -1 },
      { at: 9.2, p: lp(1), to: [1150, 365], text: 'WATERPROOF COAT', num: 2, hot: true, side: -1, sub: 'TURNS UP THE PARAPET' } ],
    chrome: { rail: RAIL[7], station: '34', title: 'WATERPROOFING:\nBATHS + TERRACE', headline: '*Waterproof* before you tile.', deck: 'On a clean, sound, dry surface, in the right order. Then a ponding test.', verbs: ['TRAVEL', 'EXPLODE'] },
    band: { fig: 'FIG. 34', figText: 'Terrace layers in order, bottom to top · not to scale', station: 34, caption: 'Far cheaper to protect during construction than to repair later.', hot: ['protect'] } };
};

// ---------- overlay layers: static text drawn once per scene to offscreen canvases, composited with fade + 8 px slide ----------
const mk = () => { const c = document.createElement('canvas'); c.width = main.width; c.height = main.height; return c; };
const scratch = mk(), OS = createOverlay(scratch), sctx = scratch.getContext('2d');
function textLayers(f) {
  const ch = mk(), oc = createOverlay(ch); oc.chrome(f.chrome); const bd = mk(), ob = createOverlay(bd); ob.band(f.band);
  // split the text column into horizontal bands (rail, number, rule, headline lines, deck lines, verbs) by scanning empty rows
  const W = 1000, H = 900, d = ch.getContext('2d').getImageData(0, 0, W, H).data, rows = [];
  for (let yy = 0; yy < H; yy++) { let on = false; for (let x = 0; x < W && !on; x++) if (d[(yy * W + x) * 4 + 3] > 8) on = true; rows.push(on); }
  const bands = []; for (let yy = 0; yy < H; yy++) { if (!rows[yy]) continue; const last = bands[bands.length - 1]; if (last && yy - last[1] <= 6) last[1] = yy; else bands.push([yy, yy]); }
  return { ch, bd, bands: bands.map(([a, b]) => [a - 4, b + 5]) };
}
const fade = (s, at, dur = 0.42) => { const e = ease(seg(s, at, dur)); return { a: e, dy: 8 * (1 - e) }; };
function blit(src, y0, y1, { a, dy }, x0 = 0, x1 = main.width) {
  if (a <= 0.002) return; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(src, x0, y0, x1 - x0, y1 - y0, x0, y0 + dy, x1 - x0, y1 - y0); ctx.restore(); }

// ---------- render ----------
const cache = {}, layers = {};
window.renderAt = (t) => {
  t = Math.max(0, Math.min(10, +t || 0)); const sc = t < 5 ? 1 : 2; const f = cache[sc] || (cache[sc] = F[sc]()); const L = layers[sc] || (layers[sc] = textLayers(f));
  S._t = t; S.clear(); S.content.add(f.group); S.light(f.light); S.fog(...f.fog); const cam = f.update(t); S.setCam(cam);
  const img = S.render(); O.base(img); const s = t - f.t0;
  // text column: bands fade/slide in one after another
  L.bands.forEach(([a, b], i) => blit(L.ch, a, b, fade(s, 0.12 + i * 0.07), 0, 1000));
  // bottom band: hairline + FIG row first, then this scene's caption line
  blit(L.bd, 915, 980, fade(s, 0.35)); blit(L.bd, 984, 1065, fade(s, 0.6, 0.5));
  // leader labels and callouts, each on its cue
  f.labels.forEach((l) => { const fd = fade(t, l.at, 0.3); if (fd.a <= 0.002) return; const p = S.project(l.p());
    sctx.clearRect(0, 0, scratch.width, scratch.height); OS.leader(p, l.to || [p[0] + l.dx, p[1] + l.dy], l.text, l);
    ctx.save(); ctx.globalAlpha = fd.a; ctx.drawImage(scratch, 0, fd.dy); ctx.restore(); });
  O.mark(mark);
  // cut at t = 5: quick 0.3 s paper-white dip
  const dip = 1 - Math.abs(t - 5) / 0.15; if (dip > 0) { ctx.save(); ctx.globalAlpha = ease(dip); ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, main.width, main.height); ctx.restore(); }
  O.grain();
};
window.READY = true; window.GPU = S.gpu;
