// BNB Build Line · 10 s animation from still frames 3 → 4 (video preview).
// renderAt(t), t in [0, 10]: scene 1 (0–5) = S09 budget [Stack + Print], scene 2 (5–10) = S24 plinth / DPC [Cut + Turn].
// Cut at t = 5 through a 0.3 s paper-white dip. Deterministic: every frame is computed from t alone (no state carried between calls).
// Uses buildline.js read-only; scene content copied from frames34.js (demo values only).
import { THREE, PAL, M, FONT, GRID, createStage, initMaterials, buildTable, block, tree, secBox, flowLine, printPlane, printText, createOverlay as baseOverlay, worldUV, rng, ease, lerp, clamp01 } from './buildline.js';
import { setupPalette, stylizeStage, paletteMats, paletteOverlay } from './palettes.js';
const PP = setupPalette({ PAL, M }); const createOverlay = paletteOverlay(baseOverlay, PP);

const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (const w of [800, 400, 500, 700]) await document.fonts.load(`${w} 40px ${FONT.sans}`);
for (const w of [500, 600]) await document.fonts.load(`${w} 20px ${FONT.mono}`);
await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP);
const main = document.getElementById('c'); const O = createOverlay(main); const mctx = O.ctx;
const inkA = (a) => `rgba(20,20,20,${a})`;
const span01 = (t, a, b) => clamp01((t - a) / (b - a));
const E = (t, a, d = 0.45) => ease((t - a) / d);           // slow-in / slow-out reveal

// ---------- overlay layers: each element is drawn on an offscreen canvas, then composited with its own alpha + 8 px slide ----------
const off = document.createElement('canvas'); off.width = main.width; off.height = main.height; const O2 = createOverlay(off); const octx = O2.ctx;
function layer(a, dy, fn) { if (a <= 0.002) return; octx.clearRect(0, 0, off.width, off.height); fn(O2); mctx.save(); mctx.globalAlpha = Math.min(1, a); mctx.drawImage(off, 0, dy); mctx.restore(); }
const reveal = (t, at, d = 0.45) => { const a = E(t, at, d); return [a, 8 * (1 - a)]; };
const scratch = createOverlay(Object.assign(document.createElement('canvas'), { width: main.width, height: main.height }));
const mono = (w, s) => `${w} ${s}px ${FONT.mono}`, sans = (w, s) => `${w} ${s}px ${FONT.sans}`;

// text column (copy of O.chrome, split so each element animates in on its own beat)
function chromeAnim(c, t0, t) {
  const x = GRID.m; if (c._yEnd == null) c._yEnd = scratch.headline(c.headline, x, 232 + 30 + c.size * 0.82, { size: c.size });
  let r = reveal(t, t0); layer(r[0], r[1], (o) => o.text(c.rail, x, 78, { f: mono(500, 15), spacing: 2.6, color: inkA(0.62) }));
  r = reveal(t, t0 + 0.1); layer(r[0], r[1], (o) => { const nw = o.text(c.station + '/', x - 4, 196, { f: mono(600, 92), spacing: -3 });
    c.title.split('\n').forEach((s, i) => o.text(s, x + nw + 18, 158 + i * 26, { f: mono(500, 19), spacing: 2.4 })); });
  r = reveal(t, t0 + 0.15, 0.6); layer(1, 0, (o) => o.hair(x, 232, x + GRID.w4 * r[0], 232, 0.5, 1.25));
  r = reveal(t, t0 + 0.25); layer(r[0], r[1], (o) => o.headline(c.headline, x, 232 + 30 + c.size * 0.82, { size: c.size }));
  const deckY = c._yEnd + 62;
  if (c._deckEnd == null) c._deckEnd = scratch.wrap(c.deck, x, deckY, GRID.w4 - 30, sans(400, 25), 35) + 54;   // measured once on a scratch canvas
  r = reveal(t, t0 + 0.4); layer(r[0], r[1], (o) => o.wrap(c.deck, x, deckY, GRID.w4 - 30, sans(400, 25), 35, inkA(0.72)));
  const vy = c._deckEnd;
  r = reveal(t, t0 + 0.55); layer(r[0], r[1], (o) => { o.text('VERB', x, vy, { f: mono(500, 14), spacing: 2.4, color: inkA(0.5) }); let cx = x + 64; const k = o.ctx;
    c.verbs.forEach((v, i) => { const lead = i === 0; const vw = o.measure(v, mono(600, 14), 2.4) + 22; k.save(); k.strokeStyle = PAL.ink; k.lineWidth = 1.2; if (lead) { k.fillStyle = PAL.ink; k.fillRect(cx, vy - 19, vw, 28); } else k.strokeRect(cx + 0.5, vy - 18.5, vw - 1, 27); k.restore();
      o.text(v, cx + 11, vy, { f: mono(600, 14), spacing: 2.4, color: lead ? PAL.paper : PAL.ink }); cx += vw + 10; }); });
}
// bottom band (hairline, FIG, station ticks) + the caption line, which slides in on its own
function bandAnim(b, t0, tc, t) {
  let r = reveal(t, t0); layer(r[0], 0, (o) => o.band(Object.assign({}, b, { caption: '' })));
  r = reveal(t, tc, 0.5); layer(r[0], r[1], (o) => { const f = sans(500, 34), fb = sans(700, 34); const words = b.caption.split(' '); const sp = o.measure(' ', f); let tot = 0;
    const ws = words.map((w) => { const bold = b.hot.includes(w.replace(/[.,]/g, '')); const ww = o.measure(w, bold ? fb : f); tot += ww; return { w, bold, ww }; }); tot += sp * (words.length - 1);
    let cx = main.width / 2 - tot / 2; ws.forEach((q) => { o.text(q.w, cx, 1030, { f: q.bold ? fb : f, color: q.bold ? PAL.ink : inkA(0.78) }); cx += q.ww + sp; }); });
}
function leaderAnim(l, t) { const [a, dy] = reveal(t, l.at); if (a <= 0.002) return; const p = S.project(l.p); const to = l.toX != null ? [l.toX, p[1] + (l.dy || 0)] : [p[0] + l.dx, p[1] + l.dy];
  layer(a, dy, (o) => o.leader(p, to, l.text, l)); }

// =====================================================================================================
// scene 1 · S09 budget — Stack + Print
// =====================================================================================================
const GROUPS = [['STRUCTURE', 7, 'NEVER CUT HERE'], ['SERVICES', 4, 'PIPES · WIRES · WATER'], ['FINISHES', 5, 'MOST CHOICE HERE'], ['BUFFER', 2, 'KEEP · DON’T SPEND']];
const STACK_X = [-3.0, -1.0, 1.0, 3.0];
const CH_W = 9.0, CH_H = 3.6;

// chart printed on the table; P = progress of each printed element (header, baseline, columns, labels, share bar)
function budgetChart(x, W, H, P) {
  x.clearRect(0, 0, W, H); x.textAlign = 'left';
  const u = W / CH_W, X = (wx) => (wx + CH_W / 2) * u, mf = (w, s) => `${w} ${s * u}px ${FONT.mono}`; x.letterSpacing = `${0.03 * u}px`;
  x.save(); x.globalAlpha = P.h; x.fillStyle = PAL.ink; x.font = mf(600, 0.22); x.fillText('BUDGET · SHARE BY GROUP', 0.25 * u, 0.42 * u);
  x.fillStyle = inkA(0.6); x.font = mf(500, 0.15); x.fillText('DEMO VALUES · NOT A QUOTE', 0.25 * u, 0.7 * u); x.restore();
  const base = 2.25 * u, unit = 0.2 * u, cw = 1.05 * u; const fills = MAT.chart;
  if (P.base > 0) { x.strokeStyle = inkA(0.85); x.lineWidth = 0.025 * u; x.beginPath(); x.moveTo(0.25 * u, base); x.lineTo(0.25 * u + (W - 0.5 * u) * P.base, base); x.stroke(); }
  GROUPS.forEach(([n, v, note], i) => { const cx = X(STACK_X[i]), H0 = v * unit, h = H0 * P.col[i], x0 = cx - cw / 2;
    if (h > 0.5) { x.fillStyle = i === 3 ? PAL.orange : fills[i]; x.fillRect(x0, base - h, cw, h); if (i < 3) { x.strokeStyle = inkA(0.6); x.lineWidth = 0.018 * u; x.strokeRect(x0, base - h, cw, h); }
      if (i === 0) { x.save(); x.beginPath(); x.rect(x0, base - h, cw, h); x.clip(); x.strokeStyle = inkA(0.32); x.lineWidth = 0.022 * u; for (let k = -12; k < 20; k++) { x.beginPath(); x.moveTo(x0 + k * 0.12 * u, base); x.lineTo(x0 + k * 0.12 * u + H0, base - H0); x.stroke(); } x.restore(); } }
    x.save(); x.globalAlpha = P.lab[i]; x.fillStyle = PAL.ink; x.font = mf(600, 0.15); x.textAlign = 'center'; x.fillText(n, cx, base + 0.3 * u);
    x.fillStyle = inkA(0.6); x.font = mf(500, 0.11); x.fillText(note, cx, base + 0.52 * u); x.restore(); });
  const by = 3.12 * u, bh = 0.24 * u, bx0 = 0.25 * u, bw = W - 0.5 * u, tot = GROUPS.reduce((s, g) => s + g[1], 0);
  if (P.bar > 0) { x.save(); x.beginPath(); x.rect(0, 0, bx0 + bw * P.bar + 0.05 * u, H); x.clip(); let bx = bx0;
    GROUPS.forEach(([, v], i) => { const w = bw * v / tot; x.fillStyle = i === 3 ? PAL.orange : fills[i]; x.fillRect(bx, by, w - 0.035 * u, bh); bx += w; });
    x.strokeStyle = inkA(0.8); x.lineWidth = 0.02 * u; [bx0, bx0 + bw].forEach((xx) => { x.beginPath(); x.moveTo(xx, by - 0.1 * u); x.lineTo(xx, by + bh + 0.1 * u); x.stroke(); }); x.restore();
    x.save(); x.globalAlpha = P.bar; x.fillStyle = inkA(0.65); x.font = mf(500, 0.11); x.fillText('WHOLE BUDGET', bx0 + 0.08 * u, by - 0.12 * u); x.restore(); }
}

function buildBudget() {
  const g = new THREE.Group(); const T = buildTable({ range: [5, 13], spacing: 4, width: 18, active: 9 }); g.add(T.group); const cx = T.X(9), SZ = -2.1;
  const unit = 0.36, gap = 0.035;
  // blocks, one by one. White stacks build round-robin by level (1.8 → ~3.05 s), then the orange buffer (3.2 → 3.95 s).
  const blocks = []; const lastLand = [0, 0, 0, 0]; const DUR = 0.36;
  let order = 0; for (let lv = 0; lv < 7; lv++) for (let i = 0; i < 3; i++) if (lv < GROUPS[i][1]) { blocks.push({ i, lv, t0: 1.8 + order * 0.06 }); order++; }
  for (let lv = 0; lv < 2; lv++) blocks.push({ i: 3, lv, t0: 3.2 + lv * 0.36, dur: 0.4 });
  blocks.forEach((b) => { b.dur = b.dur || DUR; b.home = unit / 2 + b.lv * (unit + gap);
    b.mesh = block(1.1, unit, 1.1, b.i === 3 ? M.orange : MAT.budget[b.i], { r: 0.03, at: V(cx + STACK_X[b.i], b.home, SZ) }); g.add(b.mesh); lastLand[b.i] = Math.max(lastLand[b.i], b.t0 + b.dur); });
  const labels3d = GROUPS.map(([n], i) => { const lb = printText(n, { size: 0.19, weight: 600, spacing: 0.14 }); lb.position.set(cx + STACK_X[i], 0.004, SZ + 0.95); g.add(lb); return lb; });
  const tops = GROUPS.map(([, k], i) => V(cx + STACK_X[i], k * (unit + gap), SZ));
  const tag = printText('DEMO VALUES', { size: 0.19, weight: 500, spacing: 0.16, color: inkA(0.78) }); tag.position.set(cx + 4.75, 0.004, SZ + 0.95); g.add(tag);
  const zero = { h: 0, base: 0, col: [0, 0, 0, 0], lab: [0, 0, 0, 0], bar: 0 };
  const ch = printPlane(CH_W, CH_H, (x, W, H) => budgetChart(x, W, H, zero), { px: 200 }); ch.position.set(cx, 0.003, 2.05); g.add(ch);
  const chTex = ch.material.map, chCanvas = chTex.image; let chKey = '';
  const chrome = { rail: 'M01 · ACT 1 · BEFORE YOU BUILD · PART 2', station: '09', title: 'BUDGET:\nHOW TO THINK', headline: 'Budget with a *buffer.*', deck: 'Split the cost into groups. Then set a buffer aside before you start.', verbs: ['STACK', 'PRINT'], size: 96 };
  const band = { fig: 'FIG. 09', figText: 'Cost groups as stacks, the same split printed below · demo values', station: 9, caption: 'Decide on a buffer before you start, and don’t spend it on upgrades.', hot: ['buffer'] };
  const leaders = [
    { at: 2.25, p: V(cx - 4.3, 0.004, 0.5), dx: -70, dy: 150, text: 'PRINTED ON THE TABLE', sub: 'SAME SPLIT · SAME ORDER', side: -1 },
    { at: lastLand[0] + 0.05, p: tops[0].clone().add(V(-0.3, 0, 0)), dx: -50, dy: -70, text: 'STRUCTURE', sub: 'PROTECT IT FIRST', side: -1 },
    { at: lastLand[3] + 0.05, p: tops[3].clone().add(V(0.2, 0, 0)), dx: 70, dy: -120, text: 'BUFFER', sub: 'DECIDED BEFORE YOU START', hot: true } ];
  return {
    group: g, fog: [60, 220], light: { center: V(cx, 0, 0), extent: 12, softness: 16 },
    // slow push + slight tilt down to read the print; lands on the frame-3 camera just before the cut
    cam: (t) => { const k = ease(span01(t, 0, 4.9)); return { target: V(cx + 0.3, 0.6, 0.3), yaw: -6, pitch: lerp(48, 44, k), dist: lerp(23, 19, k), fov: 30, tx: 1250, ty: 540 }; },
    update(t) {
      // PRINT: header, baseline, columns growing up from the baseline (0.5–2 s), labels, share bar
      const P = { h: E(t, 0.25, 0.4), base: ease(span01(t, 0.35, 0.85)), col: [0, 1, 2, 3].map((i) => ease(span01(t, 0.5 + i * 0.25, 1.25 + i * 0.25))),
        lab: [0, 1, 2, 3].map((i) => E(t, 0.9 + i * 0.25, 0.35)), bar: ease(span01(t, 1.55, 2.15)) };
      const key = JSON.stringify(P, (k, v) => (typeof v === 'number' ? Math.round(v * 400) : v));
      if (key !== chKey) { chKey = key; budgetChart(chCanvas.getContext('2d'), chCanvas.width, chCanvas.height, P); chTex.needsUpdate = true; }
      // STACK: each block drops a short distance and settles (slow-in/slow-out, tiny settle, no bounce)
      blocks.forEach((b) => { const u = (t - b.t0) / b.dur; b.mesh.visible = u > 0; if (u <= 0) return; const uu = Math.min(1, u), land = 0.84;
        const y = uu < land ? 0.55 * (1 - ease(uu / land)) : -0.018 * Math.sin(Math.PI * (uu - land) / (1 - land)); b.mesh.position.y = b.home + y; });
      labels3d.forEach((lb, i) => { lb.material.opacity = E(t, lastLand[i] - 0.1, 0.4); });
      tag.material.opacity = E(t, 2.0, 0.5);
    },
    overlay(t) { leaders.forEach((l) => leaderAnim(l, t)); chromeAnim(chrome, 0.15, t); bandAnim(band, 0.35, 0.95, t); },
  };
}

// =====================================================================================================
// scene 2 · S24 plinth / DPC — Cut + Turn
// =====================================================================================================
// idempotent section cut (same result as buildline cut() for keep = −1, but recomputed from the stored box every call)
function recut(group, at, period = 0.9) {
  group.traverse((o) => { const a = o.userData.aabb; if (!o.isMesh || !a) return;
    const lo = a.min.slice(), hi = a.max.slice(); if (o.userData.drawX != null) hi[0] = Math.min(hi[0], o.userData.drawX);
    if (lo[2] >= at || hi[0] - lo[0] < 1e-3) { o.visible = false; return; }
    let capped = false; if (hi[2] >= at) { hi[2] = at; capped = true; } o.visible = true;
    const key = lo.map((v) => v.toFixed(4)).join() + hi.map((v) => v.toFixed(4)).join() + capped; if (o.userData.key === key) return; o.userData.key = key;
    const c = V((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2); if (o.userData.own) o.geometry.dispose();
    o.geometry = worldUV(new THREE.BoxGeometry(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), c, period); o.userData.own = true; o.position.copy(c);
    const mats = Array(6).fill(a.mat); if (capped) mats[4] = a.capMat || M.section; o.material = mats; o.castShadow = o.receiveShadow = true; });
}

function buildPlinth() {
  const g = new THREE.Group(); const T = buildTable({ range: [24, 24], before: 30, after: 30, spacing: 4, width: 18, active: 24, edge: -1 }); g.add(T.group); const cx = T.X(24), Z0 = 1.4;
  const sec = new THREE.Group(); sec.position.set(cx, 0, Z0); g.add(sec);
  const soil = new THREE.Group(), body = new THREE.Group(), back = new THREE.Group(); sec.add(soil, body, back);
  const XL = 4.4, GL = 2.3, COL = -2.2, CW = 0.28, PB0 = 2.55, PB1 = 2.95, DPC = 0.055, WT = 0.2, TOP = 5.7, FRONT = 1.6;
  soil.add(secBox([-XL, 0, -3.2], [XL, GL, -0.004], MAT.soilSide, MAT.soilCut));
  soil.add(secBox([-XL, 0, 0.0], [XL, GL, FRONT], MAT.soilSide, MAT.soilCut));               // front half of the ground: the whole block before the cut
  const sb = (a, b, m = MAT.concrete, cap = MAT.concreteCut) => body.add(secBox(a, b, m, cap));
  sb([COL - 1.2, 0.22, -1.2], [COL + 1.2, 0.36, 1.2], MAT.pcc, MAT.pccCut);
  sb([COL - 1.0, 0.36, -1.0], [COL + 1.0, 0.82, 1.0]);
  sb([COL - 0.55, 0.82, -0.55], [COL + 0.55, 1.08, 0.55]);
  sb([COL - CW, 1.08, -CW], [COL + CW, TOP, CW]);
  const dpcs = [];
  [[-XL, COL - CW], [COL + CW, XL]].forEach(([a, b]) => {
    sb([a, PB0, -0.3], [b, PB1, 0.3]);
    const d = secBox([a, PB1, -0.3], [b, PB1 + DPC, 0.3], M.orange, M.orange); body.add(d); dpcs.push(d);
    for (let k = 0; k < 8; k++) { const y0 = PB1 + DPC + k * 0.34, off = k % 2 ? 0.4 : 0;
      for (let x = a - off; x < b; x += 0.8) { const x0 = Math.max(a, x) + 0.014, x1 = Math.min(b, x + 0.8) - 0.014; if (x1 - x0 > 0.05) sb([x0, y0 + 0.014, -WT], [x1, Math.min(TOP, y0 + 0.326), WT], MAT.brick, MAT.brickCut); } }
    back.add(secBox([a, PB1 + DPC, -WT + 0.01], [b, TOP, -0.003], MAT.brickBack, MAT.brickBack));
  });
  body.add(secBox([-XL, GL, -3.2], [XL, PB1 - 0.05, -0.3], MAT.soilSide, MAT.soilCut)); body.add(secBox([-XL, PB1 - 0.05, -3.2], [XL, PB1 + 0.07, -0.3], MAT.slab, MAT.slabCut));
  // section plane: a faint sheet with an ink edge that slides from the front to the cut
  const PH = TOP + 0.7, PW = 2 * XL + 0.8;
  const plane = new THREE.Group(); const pf = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  const pe = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(PW, PH)), new THREE.LineBasicMaterial({ color: PAL.ink, transparent: true, opacity: 0 }));
  plane.add(pf, pe); plane.position.y = PH / 2 - 0.2; sec.add(plane);
  // TURN: dashed moisture lines (built whole, revealed bottom-up)
  const r = rng(9); const lines = [-3.9, -1.3, -0.1, 1.1, 2.3, 3.5].map((x, i) => { const y0 = 0.3 + r() * 0.25, y1 = PB1 - 0.04, pts = [];
    for (let k = 0; k <= 8; k++) pts.push(V(x + Math.sin(k * 1.4 + i * 2) * 0.08 * (k < 8 ? 1 : 0), y0 + (y1 - y0) * k / 8, 0.012));
    const fl = flowLine(pts, { color: MAT.water, width: 0.026, dash: 0.12, gap: 0.09, arrows: 2, stopBar: 0.3 }); sec.add(fl);
    return { fl, y0, y1, t0: 7.5 + [0, 0.3, 0.15, 0.45, 0.2, 0.5][i], dur: 1.45 }; });
  const t1 = tree(41, 1.5); t1.position.set(cx + 6.2, 0, -2.8); g.add(t1);
  const W = (x, y, z = 0) => V(cx + x, y, Z0 + z); const CX = 1612;
  const DPC0 = 6.65, DPC1 = 7.35;
  const chrome = { rail: 'M01 · ACT 2 · THE STRUCTURE · PART 5', station: '24', title: 'PLINTH, DPC,\nTERMITE', headline: 'Stop damp at the *plinth.*', deck: 'A damp proof course goes on before the walls start, with no gaps at corners or doorways.', verbs: ['CUT', 'TURN'], size: 96 };
  const band = { fig: 'FIG. 24', figText: 'Section through footing, column, plinth beam and wall · not to scale', station: 24, caption: 'Moisture from the ground can rise slowly into the walls.', hot: ['Moisture', 'walls'] };
  const leaders = [
    { at: 6.4, p: W(COL + 0.7, 0.6), toX: CX, dy: 20, text: 'FOOTING', num: 1 },
    { at: 6.7, p: W(2.6, (PB0 + PB1) / 2 - 0.06), toX: CX, dy: 44, text: 'PLINTH BEAM', num: 2 },
    { at: 7.05, p: W(3.4, PB1 + DPC / 2, 0.01), toX: CX, dy: -34, text: 'DPC', sub: 'CONTINUOUS · NO GAPS', num: 3, hot: true },
    { at: 7.35, p: W(2.9, 4.7), toX: CX, dy: -30, text: 'WALL', num: 4 },
    { at: 9.05, p: W(-3.9, 1.3, 0.012), dx: -90, dy: 120, text: 'GROUND MOISTURE', sub: 'STOPS AT THE DPC', side: -1 } ];
  return {
    group: g, fog: [60, 220], light: { center: V(cx, 2, 0), extent: 11, softness: 14 },
    // dolly in + tilt down a touch (yaw fixed: no orbit); lands on the frame-4 camera
    cam: (t) => { const k = ease(span01(t, 5.0, 9.6)); return { target: V(cx + 0.1, 2.85, Z0 - 0.5), yaw: -16, pitch: lerp(16, 12, k), dist: lerp(26.5, 23, k), fov: 30, tx: 1150, ty: 500 }; },
    update(t) {
      // CUT: the section plane slides from the front face to z = 0 (5.15–6.5 s)
      const at = lerp(FRONT + 0.05, 0, ease(span01(t, 5.15, 6.5)));
      const xd = lerp(-XL, XL, ease(span01(t, DPC0, DPC1))); dpcs.forEach((d) => { d.userData.drawX = t < DPC0 ? -1e9 : xd; });
      recut(soil, at - 0.004); recut(back, at - 0.003); recut(body, at);
      plane.position.z = at + 0.006; const pa = E(t, 5.1, 0.25) * (1 - E(t, 6.3, 0.35)); plane.visible = pa > 0.002; pf.material.opacity = 0.2 * pa; pe.material.opacity = 0.75 * pa;
      // TURN: moisture rises from the soil and stops at the bar under the DPC
      lines.forEach((L) => { const head = lerp(L.y0, L.y1, ease((t - L.t0) / L.dur)); const on = t > L.t0;
        L.fl.children.forEach((c) => { c.visible = on && c.position.y <= head + 1e-3; }); });
    },
    overlay(t) { leaders.forEach((l) => leaderAnim(l, t)); chromeAnim(chrome, 5.15, t); bandAnim(band, 5.2, 5.6, t); },
  };
}

const SC = [buildBudget(), buildPlinth()];
window.renderAt = (tt) => {
  const t = Math.max(0, Math.min(10, Number(tt) || 0)); const sc = t < 5 ? SC[0] : SC[1];
  sc.update(t); S.clear(); S.content.add(sc.group); S.light(sc.light); S.fog(...sc.fog); S.setCam(sc.cam(t));
  const img = S.render(); O.base(img); sc.overlay(t); O.mark(mark);
  const dip = 1 - Math.abs(t - 5) / 0.15; if (dip > 0) { mctx.save(); mctx.globalAlpha = ease(dip); mctx.fillStyle = PAL.paper; mctx.fillRect(0, 0, main.width, main.height); mctx.restore(); }
  O.grain();
};
window.READY = true; window.GPU = S.gpu;
