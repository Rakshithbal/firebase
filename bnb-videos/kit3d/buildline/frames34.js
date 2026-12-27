// BNB Build Line · still frames 3 and 4 for M01. renderAt(3) = S09 budget (Stack + Print), renderAt(4) = S24 plinth / DPC (Cut + Turn).
// Uses buildline.js read-only. No real numbers, prices, sizes, brands or faces: stacks and chart are demo values.
import { THREE, PAL, M, FONT, createStage, initMaterials, buildTable, block, tree, secBox, cut, flowLine, stack, printPlane, printText, createOverlay, rng } from './buildline.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (const w of [800, 400, 500, 700]) await document.fonts.load(`${w} 40px ${FONT.sans}`);
for (const w of [500, 600]) await document.fonts.load(`${w} 20px ${FONT.mono}`);
await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = createStage(); initMaterials(); const O = createOverlay(document.getElementById('c'));
const inkA = (a) => `rgba(20,20,20,${a})`;

// ---------- frame 3 helpers ----------
// cost groups: name, demo height (blocks), material, note printed under the chart column
const GROUPS = [['STRUCTURE', 7, 'NEVER CUT HERE'], ['SERVICES', 4, 'PIPES · WIRES · WATER'], ['FINISHES', 5, 'MOST CHOICE HERE'], ['BUFFER', 2, 'KEEP · DON’T SPEND']];
const STACK_X = [-3.0, -1.0, 1.0, 3.0];          // stack centres relative to the station
const CH_W = 9.0, CH_H = 3.6;                     // printed chart size (world units), centred on the station

// flat chart printed on the table: one column per stack (same order, same x), buffer column orange, structure hatched.
// Under it, one share bar for the whole budget. No numbers, no axis values.
function budgetChart(x, W, H) {
  const u = W / CH_W, X = (wx) => (wx + CH_W / 2) * u, mono = (w, s) => `${w} ${s * u}px ${FONT.mono}`;
  x.fillStyle = PAL.ink; x.font = mono(600, 0.22); x.letterSpacing = `${0.03 * u}px`; x.fillText('BUDGET · SHARE BY GROUP', 0.25 * u, 0.42 * u);
  x.fillStyle = inkA(0.6); x.font = mono(500, 0.15); x.fillText('DEMO VALUES · NOT A QUOTE', 0.25 * u, 0.7 * u);
    // columns
  const base = 2.25 * u, unit = 0.2 * u, cw = 1.05 * u; const fills = ['#B3ADA3', '#C6C0B6', '#D6D1C8'];
  x.strokeStyle = inkA(0.85); x.lineWidth = 0.025 * u; x.beginPath(); x.moveTo(0.25 * u, base); x.lineTo(W - 0.25 * u, base); x.stroke();
  GROUPS.forEach(([n, v, note], i) => { const cx = X(STACK_X[i]), h = v * unit, x0 = cx - cw / 2;
    x.fillStyle = i === 3 ? PAL.orange : fills[i]; x.fillRect(x0, base - h, cw, h); if (i < 3) { x.strokeStyle = inkA(0.6); x.lineWidth = 0.018 * u; x.strokeRect(x0, base - h, cw, h); }
    if (i === 0) { x.save(); x.beginPath(); x.rect(x0, base - h, cw, h); x.clip(); x.strokeStyle = inkA(0.32); x.lineWidth = 0.022 * u; for (let k = -12; k < 20; k++) { x.beginPath(); x.moveTo(x0 + k * 0.12 * u, base); x.lineTo(x0 + k * 0.12 * u + h, base - h); x.stroke(); } x.restore(); }
    x.fillStyle = PAL.ink; x.font = mono(600, 0.15); x.textAlign = 'center'; x.fillText(n, cx, base + 0.3 * u);
    x.fillStyle = inkA(0.6); x.font = mono(500, 0.11); x.fillText(note, cx, base + 0.52 * u); x.textAlign = 'left'; });
  // share bar: the whole budget, buffer segment orange at the end
  const by = 3.12 * u, bh = 0.24 * u, bx0 = 0.25 * u, bw = W - 0.5 * u, tot = GROUPS.reduce((s, g) => s + g[1], 0); let bx = bx0;
  GROUPS.forEach(([, v], i) => { const w = bw * v / tot; x.fillStyle = i === 3 ? PAL.orange : fills[i]; x.fillRect(bx, by, w - 0.035 * u, bh); bx += w; });
  x.strokeStyle = inkA(0.8); x.lineWidth = 0.02 * u; [bx0, bx0 + bw].forEach((xx) => { x.beginPath(); x.moveTo(xx, by - 0.1 * u); x.lineTo(xx, by + bh + 0.1 * u); x.stroke(); });
  x.fillStyle = inkA(0.65); x.font = mono(500, 0.11); x.fillText('WHOLE BUDGET', bx0 + 0.08 * u, by - 0.12 * u);
}

const F = {};

// 3 · S09 budget — Stack + Print: four white stacks for the cost groups, the buffer stack orange; the same split printed flat in front
F[3] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [5, 13], spacing: 4, width: 18, active: 9 }); g.add(T.group); const cx = T.X(9), SZ = -2.1;
  const tops = GROUPS.map(([n, k], i) => {
    const buf = i === 3; const s = stack({ n: buf ? k - 1 : k, w: 1.1, d: 1.1, unit: 0.36, gap: 0.035, mat: buf ? M.orange : M.model, landing: buf ? 0.9 : null });
    s.position.set(cx + STACK_X[i], 0, SZ); g.add(s);
    const lb = printText(n, { size: 0.19, weight: 600, spacing: 0.14 }); lb.position.set(cx + STACK_X[i], 0.004, SZ + 0.95); g.add(lb);
    return V(cx + STACK_X[i], k * 0.395, SZ); });
  const tag = printText('DEMO VALUES', { size: 0.19, weight: 500, spacing: 0.16, color: 'rgba(20,20,20,0.78)' }); tag.position.set(cx + 4.75, 0.004, SZ + 0.95); g.add(tag);
  const ch = printPlane(CH_W, CH_H, budgetChart, { px: 200 }); ch.position.set(cx, 0.003, 2.05); g.add(ch);
  return { group: g, fog: [60, 220], light: { center: V(cx, 0, 0), extent: 12, softness: 16 },
    cam: { target: V(cx + 0.3, 0.6, 0.3), yaw: -6, pitch: 44, dist: 19, fov: 30, tx: 1250, ty: 540 },
    labels: [
      { p: tops[0].clone().add(V(-0.3, 0, 0)), dx: -50, dy: -70, text: 'STRUCTURE', sub: 'PROTECT IT FIRST', side: -1 },
      { p: tops[3].clone().add(V(0.2, 0, 0)), dx: 70, dy: -120, text: 'BUFFER', sub: 'DECIDED BEFORE YOU START', hot: true },
      { p: V(cx - 4.3, 0.004, 0.5), dx: -70, dy: 150, text: 'PRINTED ON THE TABLE', sub: 'SAME SPLIT · SAME ORDER', side: -1 } ],
    chrome: { rail: 'M01 · ACT 1 · BEFORE YOU BUILD · PART 2', station: '09', title: 'BUDGET:\nHOW TO THINK', headline: 'Budget with a *buffer.*', deck: 'Split the cost into groups. Then set a buffer aside before you start.', verbs: ['STACK', 'PRINT'], size: 96 },
    band: { fig: 'FIG. 09', figText: 'Cost groups as stacks, the same split printed below · demo values', station: 9, caption: 'Decide on a buffer before you start, and don’t spend it on upgrades.', hot: ['buffer'] } };
};

// 4 · S24 plinth / DPC — Cut + Turn: one section through footing, column, plinth beam and wall; ground moisture rises and stops at the orange DPC
F[4] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [24, 24], before: 30, after: 30, spacing: 4, width: 18, active: 24, edge: -1 }); g.add(T.group); const cx = T.X(24), Z0 = 1.4;
  const sec = new THREE.Group(); sec.position.set(cx, 0, Z0); g.add(sec);
  const soil = new THREE.Group(), body = new THREE.Group(), back = new THREE.Group(); sec.add(soil, body, back);
  const XL = 4.4, GL = 2.3, COL = -2.2, CW = 0.28, PB0 = 2.55, PB1 = 2.95, DPC = 0.055, WT = 0.2, TOP = 5.7;
  soil.add(secBox([-XL, 0, -3.2], [XL, GL, -0.004], M.warm, M.soil));
  const sb = (a, b, m = M.model, cap = M.section) => body.add(secBox(a, b, m, cap));
  sb([COL - 1.2, 0.22, -1.2], [COL + 1.2, 0.36, 1.2], M.warm, M.sectionLight);     // lean bed
  sb([COL - 1.0, 0.36, -1.0], [COL + 1.0, 0.82, 1.0]);                              // footing
  sb([COL - 0.55, 0.82, -0.55], [COL + 0.55, 1.08, 0.55]);                          // pedestal
  sb([COL - CW, 1.08, -CW], [COL + CW, TOP, CW]);                                   // column
  const runs = [[-XL, COL - CW], [COL + CW, XL]];
  runs.forEach(([a, b]) => {
    sb([a, PB0, -0.3], [b, PB1, 0.3]);                                              // plinth beam
    body.add(secBox([a, PB1, -0.3], [b, PB1 + DPC, 0.3], M.orange, M.orange));      // DPC: thin, continuous
    for (let k = 0; k < 8; k++) { const y0 = PB1 + DPC + k * 0.34, off = k % 2 ? 0.4 : 0;               // block wall in courses
      for (let x = a - off; x < b; x += 0.8) { const x0 = Math.max(a, x) + 0.014, x1 = Math.min(b, x + 0.8) - 0.014; if (x1 - x0 > 0.05) sb([x0, y0 + 0.014, -WT], [x1, Math.min(TOP, y0 + 0.326), WT], M.model, M.sectionLight); } }
    back.add(secBox([a, PB1 + DPC, -WT + 0.01], [b, TOP, -0.003], M.core, M.core));  // mortar behind the joints
  });
  // inside: plinth filling and floor behind the wall
  body.add(secBox([-XL, GL, -3.2], [XL, PB1 - 0.05, -0.3], M.warm, M.soil)); body.add(secBox([-XL, PB1 - 0.05, -3.2], [XL, PB1 + 0.07, -0.3], M.model, M.section));
  cut(soil, { axis: 'z', at: -0.004, keep: -1, capMat: M.soil }); cut(back, { axis: 'z', at: -0.003, keep: -1, capMat: M.core }); cut(body, { axis: 'z', at: 0, keep: -1, period: 0.9 });
  // TURN: thin dashed grey moisture lines rising on the cut face, each stopped by a bar just under the DPC
  const r = rng(9); [-3.9, -1.3, -0.1, 1.1, 2.3, 3.5].forEach((x, i) => { const y0 = 0.3 + r() * 0.25, y1 = PB1 - 0.04, pts = [];
    for (let k = 0; k <= 8; k++) pts.push(V(x + Math.sin(k * 1.4 + i * 2) * 0.08 * (k < 8 ? 1 : 0), y0 + (y1 - y0) * k / 8, 0.012));
    sec.add(flowLine(pts, { color: '#857F76', width: 0.026, dash: 0.12, gap: 0.09, arrows: 2, stopBar: 0.3 })); });
  const t1 = tree(41, 1.5); t1.position.set(cx + 6.2, 0, -2.8); g.add(t1);
  const W = (x, y, z = 0) => V(cx + x, y, Z0 + z); const CX = 1612;
  return { group: g, fog: [60, 220], light: { center: V(cx, 2, 0), extent: 11, softness: 14 },
    cam: { target: V(cx + 0.1, 2.85, Z0 - 0.5), yaw: -16, pitch: 12, dist: 23, fov: 30, tx: 1150, ty: 500 },
    labels: [
      { p: W(2.9, 4.7), toX: CX, dy: -30, text: 'WALL', num: 4 },
      { p: W(3.4, PB1 + DPC / 2, 0.01), toX: CX, dy: -34, text: 'DPC', sub: 'CONTINUOUS · NO GAPS', num: 3, hot: true },
      { p: W(2.6, (PB0 + PB1) / 2 - 0.06), toX: CX, dy: 44, text: 'PLINTH BEAM', num: 2 },
      { p: W(COL + 0.7, 0.6), toX: CX, dy: 20, text: 'FOOTING', num: 1 },
      { p: W(-3.9, 1.3, 0.012), dx: -90, dy: 120, text: 'GROUND MOISTURE', sub: 'STOPS AT THE DPC', side: -1 } ],
    chrome: { rail: 'M01 · ACT 2 · THE STRUCTURE · PART 5', station: '24', title: 'PLINTH, DPC,\nTERMITE', headline: 'Stop damp at the *plinth.*', deck: 'A damp proof course goes on before the walls start, with no gaps at corners or doorways.', verbs: ['CUT', 'TURN'], size: 96 },
    band: { fig: 'FIG. 24', figText: 'Section through footing, column, plinth beam and wall · not to scale', station: 24, caption: 'Moisture from the ground can rise slowly into the walls.', hot: ['Moisture', 'walls'] } };
};

const cache = {};
function setup(t) { const f = cache[t] || (cache[t] = F[t]()); S.clear(); S.content.add(f.group); S.light(f.light); S.fog(...f.fog); S.setCam(f.cam); return f; }
window.renderAt = (t) => {
  t = Math.round(t); if (!F[t]) t = 3;
  const f = setup(t); const img = S.render(); O.base(img);
  f.labels.forEach((l) => { const p = S.project(l.p); const to = l.toX != null ? [l.toX, p[1] + (l.dy || 0)] : [p[0] + l.dx, p[1] + l.dy]; O.leader(p, to, l.text, l); });
  O.chrome(f.chrome); O.band(f.band); O.mark(mark); O.grain();
};
window.READY = true; window.GPU = S.gpu;
