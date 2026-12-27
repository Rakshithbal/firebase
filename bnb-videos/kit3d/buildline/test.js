// BNB Build Line · six still test frames for M01 "How to build a house in Karnataka". renderAt(t), t = 1..6.
// No real numbers, prices, sizes, brands or faces. Documents are blank samples.
import { THREE, PAL, M, FONT, createStage, initMaterials, buildTable, block, span, tree, rock, buildHouse, storey, snap, explode, ghostGuides,
  secBox, cut, flowLine, unfoldSheet, sheetPoint, stack, printPlane, printText, printLine, createOverlay, rng } from './buildline.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await document.fonts.load(`800 80px ${FONT.sans}`); await document.fonts.load(`400 20px ${FONT.sans}`); await document.fonts.load(`700 20px ${FONT.sans}`); await document.fonts.load(`500 20px ${FONT.sans}`);
await document.fonts.load(`500 20px ${FONT.mono}`); await document.fonts.load(`600 20px ${FONT.mono}`); await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = createStage(); initMaterials(); const O = createOverlay(document.getElementById('c'));
const RAIL = { 1: 'M01 · ACT 1 · BEFORE YOU BUILD · PART 1', 2: 'M01 · ACT 1 · BEFORE YOU BUILD · PART 2', 5: 'M01 · ACT 2 · THE STRUCTURE · PART 5', 6: 'M01 · ACT 2 · THE STRUCTURE · PART 6', 7: 'M01 · ACT 3 · FINISHING · PART 7' };

// ---------- shared drawings ----------
const inkA = (a) => `rgba(20,20,20,${a})`;
function bars(x, X0, y, w, h = 7, a = 0.16) { x.fillStyle = inkA(a); x.fillRect(X0, y, w, h); }
// blank sample deed: title, filler bars, SELLER / BUYER rows (rows the chain touches outlined in orange), schedule sketch, SAMPLE stamp
function deed(title, link, { seller = false, buyer = false } = {}) {
  return (x, W, H) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, W, H); const m = W * 0.09, f = (w, s, fam = FONT.mono) => `${w} ${s}px ${fam}`;
    x.strokeStyle = inkA(0.18); x.lineWidth = 2; x.strokeRect(m * 0.5, m * 0.5, W - m, H - m);
    x.fillStyle = inkA(0.55); x.font = f(500, W * 0.032); x.letterSpacing = `${W * 0.006}px`; x.fillText(`TITLE DOCUMENT · ${link}`, m, m * 1.45);
    x.fillStyle = PAL.ink; x.font = f(800, W * 0.085, FONT.sans); x.letterSpacing = `${-W * 0.003}px`; x.fillText(title, m, m * 2.55);
    x.fillStyle = inkA(0.85); x.fillRect(m, m * 2.95, W - 2 * m, 3);
    let y = m * 3.5; for (let i = 0; i < 5; i++) { bars(x, m, y, (W - 2 * m) * (i === 4 ? 0.55 : 0.92 - (i % 2) * 0.08)); y += H * 0.028; }
    const row = (lab, v, hot) => { const yy = H * (1 - v); x.font = f(600, W * 0.034); x.letterSpacing = `${W * 0.006}px`; x.fillStyle = PAL.ink; x.fillText(lab, m, yy + W * 0.012);
      x.fillStyle = inkA(0.07); x.fillRect(W * 0.36, yy - H * 0.022, W * 0.55, H * 0.044); bars(x, W * 0.39, yy - 3, W * 0.38, 7, 0.28);
      if (hot) { x.strokeStyle = PAL.orange; x.lineWidth = 5; x.strokeRect(W * 0.36, yy - H * 0.022, W * 0.55, H * 0.044); } };
    row('SELLER', 0.55, seller); row('BUYER', 0.42, buyer);
    y = H * 0.66; for (let i = 0; i < 3; i++) { bars(x, m, y, (W - 2 * m) * (0.9 - i * 0.1)); y += H * 0.026; }
    // schedule: plot sketch with boundary sides (letters only)
    const sx = m, sy = H * 0.73, sw = W * 0.34; x.strokeStyle = inkA(0.6); x.lineWidth = 3; x.strokeRect(sx + 20, sy + 20, sw - 40, sw - 40);
    x.font = f(500, W * 0.03); x.fillStyle = inkA(0.6); x.textAlign = 'center'; x.fillText('N', sx + sw / 2, sy + 12); x.fillText('S', sx + sw / 2, sy + sw + 8); x.fillText('W', sx + 6, sy + sw / 2 + 8); x.fillText('E', sx + sw - 6, sy + sw / 2 + 8); x.textAlign = 'left';
    for (let i = 0; i < 4; i++) bars(x, sx + sw + 24, sy + 24 + i * H * 0.03, W * 0.4 - i * 20);
    // stamp
    x.save(); x.translate(W * 0.6, H * 0.86); x.rotate(-0.12); x.strokeStyle = inkA(0.62); x.lineWidth = 4; const sw2 = W * 0.62, sh = W * 0.13; x.strokeRect(-sw2 / 2, -sh / 2, sw2, sh); x.lineWidth = 1.5; x.strokeRect(-sw2 / 2 + 7, -sh / 2 + 7, sw2 - 14, sh - 14);
    x.fillStyle = inkA(0.68); x.font = f(600, W * 0.034); x.letterSpacing = `${W * 0.004}px`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE · NOT A REAL DOCUMENT', 0, 1); x.restore(); };
}
const miniDoc = (x, W, H) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, W, H); x.fillStyle = inkA(0.8); x.fillRect(W * 0.12, H * 0.1, W * 0.5, H * 0.05); for (let i = 0; i < 9; i++) bars(x, W * 0.12, H * (0.24 + i * 0.07), W * (0.76 - (i % 3) * 0.1), H * 0.022, 0.2); };
function planDrawing(x, W, H) { x.strokeStyle = inkA(0.75); x.lineWidth = 5; const r = (a, b, c, d) => x.strokeRect(W * a, H * b, W * c, H * d);
  r(0.1, 0.12, 0.8, 0.76); x.lineWidth = 3; r(0.1, 0.12, 0.42, 0.44); r(0.52, 0.12, 0.38, 0.3); r(0.52, 0.42, 0.38, 0.46); r(0.1, 0.56, 0.24, 0.32);
  x.strokeStyle = PAL.ink; x.lineWidth = 2; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(W * 0.05, H * 0.5); x.lineTo(W * 0.95, H * 0.5); x.stroke(); x.setLineDash([]); }

// ---------- models reused across frames ----------
function plotTile(seed = 2) {
  const g = new THREE.Group(); g.add(span(-3.2, 3.2, 0, 0.12, -2.6, 2.6, M.warm, 0.04)); g.add(span(-3.0, 3.0, 0.12, 0.16, -2.4, 2.4, M.paper, 0.02));
  [[-3, -2.4], [3, -2.4], [3, 2.4], [-3, 2.4]].forEach(([px, pz]) => g.add(block(0.09, 0.42, 0.09, M.model, { r: 0.015, at: V(px, 0.37, pz) })));
  const t1 = tree(seed, 1.7); t1.position.set(-2.2, 0.16, -1.6); const t2 = tree(seed + 3, 1.3); t2.position.set(2.3, 0.16, -1.8); const t3 = tree(seed + 5, 1.1, { kind: 'cone' }); t3.position.set(2.5, 0.16, 1.7);
  const mound = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 1), M.treeWarm); mound.scale.set(1.3, 0.28, 1); mound.position.set(-0.6, 0.16, 0.6); mound.castShadow = mound.receiveShadow = true;
  const r1 = rock(4, 0.22); r1.position.set(0.9, 0.16, 1.4); g.add(t1, t2, t3, mound, r1); return g;
}
function frameMini(stage) {   // stages 1 footings · 2 columns · 3 half walls · 4 shell; built at house scale, shrunk
  const g = new THREE.Group(); const w = 6, d = 5;
  if (stage === 1) { g.add(span(-3.6, 3.6, 0, 0.15, -3, 3, M.warm, 0.04)); [-2.6, 0, 2.6].forEach((x) => [-2, 2].forEach((z) => g.add(span(x - 0.55, x + 0.55, 0.15, 0.5, z - 0.55, z + 0.55, M.model, 0.04)))); }
  else { g.add(span(-w / 2 - 0.25, w / 2 + 0.25, 0, 0.35, -d / 2 - 0.25, d / 2 + 0.25, M.warm, 0.03));
    if (stage === 2) [-2.85, 0, 2.85].forEach((x) => [-2.35, 2.35].forEach((z) => g.add(span(x - 0.18, x + 0.18, 0.35, 2.7, z - 0.18, z + 0.18, M.model, 0.03))));
    if (stage === 3) { const s = storey(w, d, 1.2, {}); s.position.y = 0.35; g.add(s); [-2.85, 0, 2.85].forEach((x) => [-2.35, 2.35].forEach((z) => g.add(span(x - 0.18, x + 0.18, 0.35, 2.7, z - 0.18, z + 0.18, M.model, 0.03)))); }
    if (stage === 4) { const s = storey(w, d, 2.3, { front: [{ x0: -0.5, x1: 0.4, y0: 0, y1: 1.9 }, { x0: -2.3, x1: -1.3, y0: 0.8, y1: 1.9 }, { x0: 1.2, x1: 2.4, y0: 0.8, y1: 1.9 }], left: [{ x0: -0.5, x1: 0.5, y0: 0.8, y1: 1.9 }] });
      s.position.y = 0.35; g.add(s, span(-w / 2 - 0.3, w / 2 + 0.3, 2.65, 2.87, -d / 2 - 0.3, d / 2 + 0.3, M.model, 0.03)); } }
  return g;
}
function orangeKey() {
  const g = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 10, 28), M.orange); ring.position.y = 1.55; g.add(ring);
  g.add(span(-0.06, 0.06, 0.25, 1.26, -0.045, 0.045, M.orange, 0.02), span(0.06, 0.26, 0.3, 0.42, -0.045, 0.045, M.orange, 0.015), span(0.06, 0.2, 0.52, 0.62, -0.045, 0.045, M.orange, 0.015));
  g.add(span(-0.35, 0.35, 0, 0.25, -0.25, 0.25, M.model, 0.04)); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return g;
}

// ---------- the six frames ----------
const F = {};

// 1 · S01 opening — Hold + Travel: the long table receding along the build line, plot near, finished house far
F[1] = () => {
  const g = new THREE.Group(); const T = buildTable({ from: 1, to: 45, spacing: 3.2, width: 16, before: 16, after: 20, edge: -1, numberUp: 'far', active: 1 }); g.add(T.group);
  const plot = plotTile(2); plot.position.set(T.X(1) + 1.5, 0, 0); g.add(plot);
  // 04 papers standing up
  [-0.8, 0, 0.8].forEach((dx, i) => { const s = unfoldSheet({ w: 0.62, h: 0.9, angle: [90, 80, 64][i], base: 0.35, draw: miniDoc, px: 200 }); s.position.set(T.X(4) + dx, 0, 0.1); g.add(s); });
  // 09 budget stacks
  [5, 4, 3, 2].forEach((n, i) => { const s = stack({ n, w: 0.42, d: 0.42, unit: 0.2, gap: 0.02, mat: i === 3 ? M.warm : M.model }); s.position.set(T.X(9) - 0.75 + i * 0.5, 0, 0); g.add(s); });
  // 14 a drawing printed on the table
  const pl = printPlane(2.2, 1.6, planDrawing, { px: 160, up: 'far' }); pl.position.set(T.X(14), 0.003, 0); g.add(pl);
  // 21 footings · 25 columns · 28 walls · 33 shell
  [[21, 1], [25, 2], [28, 3], [33, 4]].forEach(([st, k]) => { const m = frameMini(k); m.scale.setScalar(0.42); m.position.set(T.X(st), 0, 0); m.rotation.y = -Math.PI / 2; g.add(m); });
  // 45 finished house, trees, key
  const h = buildHouse({ s: 1.7 }); h.position.set(T.X(45) + 1, 0, 0.4); h.rotation.y = -Math.PI / 2 + 0.25; g.add(h);
  [[3, -3.5, 4.2, 2.2], [7, 4.8, 3.8, 1.8], [9, -1, -5.6, 1.6], [11, 6.5, -2.5, 2.0]].forEach(([s, dx, dz, hh]) => { const t = tree(s, hh); t.position.set(T.X(45) + dx, 0, dz); g.add(t); });
  const key = orangeKey(); key.scale.setScalar(1.25); key.position.set(T.X(45) - 4.6, 0, -3.4); key.rotation.y = -1.2; g.add(key);
  const t2 = tree(13, 1.3); t2.position.set(T.X(36), 0, 4.5); const t3 = tree(17, 1.1, { kind: 'cone' }); t3.position.set(T.X(17), 0, -4.8); g.add(t2, t3);
  return { group: g, fog: [160, 700], light: { center: V(70, 0, 0), extent: 92, softness: 8, aoRadius: 1.4, keyI: 3.4, hemiI: 0.95 },
    cam: { target: V(26, 0, -4), yaw: -90, pitch: 9, dist: 51.1, fov: 30, tx: 1180, ty: 480 },
    labels: [
      { p: V(T.X(1) - 1.6, 0.16, -2.4), dx: -150, dy: 40, text: '01 · THE PLOT', side: -1 },
      { p: V(T.X(4) - 0.8, 0.8, 0.1), dx: -170, dy: -10, text: '04 · PAPERS', side: -1 },
      { p: V(T.X(9) - 0.75, 1.0, 0), dx: -160, dy: -30, text: '09 · BUDGET', side: -1 },
      { p: V(T.X(25), 1.1, -1), dx: -140, dy: -45, text: '25 · FRAME', side: -1 },
      { p: V(T.X(45) - 4.6, 2.4, -3.4), dx: -130, dy: -55, text: '45 · KEYS', side: -1 } ],
    pts: [['plot', V(T.X(1) + 1.5, 0, 0)], ['plotL', V(T.X(1) + 1.5, 0, -2.6)], ['house', V(T.X(45) + 1, 3, 0.4)], ['edgeNear', V(-8, 0, -8)], ['st10', V(T.X(10), 0, -6)]],
    chrome: { rail: RAIL[1], station: '01', title: 'THE WHOLE\nJOURNEY', headline: 'From plot to *keys.*', deck: 'One table, one line. Every stage of the build is a station on it.', verbs: ['HOLD', 'TRAVEL'], size: 100 },
    band: { fig: 'FIG. 01', figText: 'The build line: one table, plot to keys', station: 1, caption: 'From the day you look at a plot to the day you get the keys.', hot: ['plot', 'keys'] } };
};

// 2 · S04 title documents — Unfold: three deeds stand up from the table, the chain in orange
F[2] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [1, 8], spacing: 4, width: 9, active: 4, before: 14, after: 10 }); g.add(T.group); const cx = T.X(4);
  const specs = [['Mother deed', 'LINK A', { buyer: true }, 90], ['Earlier deed', 'LINK B', { seller: true, buyer: true }, 84], ['Sale deed', 'LINK C', { seller: true }, 58]];
  const sheets = specs.map(([t, l, o, a], i) => { const s = unfoldSheet({ w: 2.1, h: 2.97, angle: a, base: 1.25, draw: deed(t, l, o) }); s.position.set(cx - 3 + i * 3, 0, -0.4); g.add(s); return s; });
  const chain = (a, b) => { const p0 = sheetPoint(a, 0.9, 0.42, 0.03), p1 = sheetPoint(b, 0.36, 0.55, 0.03); const mid = p0.clone().lerp(p1, 0.5).add(V(0, -0.15, 0.55));
    const c = new THREE.CatmullRomCurve3([p0, p0.clone().lerp(mid, 0.5).add(V(0, 0, 0.12)), mid, p1.clone().lerp(mid, 0.5).add(V(0, 0, 0.12)), p1]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.03, 8), M.orange); tube.castShadow = true; g.add(tube);
    [p0, p1].forEach((p) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), M.orange); s.position.copy(p); s.castShadow = true; g.add(s); }); return mid; };
  const m1 = chain(sheets[0], sheets[1]); chain(sheets[1], sheets[2]);
  const t1 = tree(21, 1.5); t1.position.set(cx + 6.2, 0, -3.2); const t2 = tree(23, 1.1, { kind: 'cone' }); t2.position.set(cx + 7.3, 0, -1.6); g.add(t1, t2);
  return { group: g, fog: [60, 220], light: { center: V(cx + 1, 0, 0), extent: 12, softness: 14, keyI: 3.0, hemiI: 1.3 },
    cam: { target: V(cx + 0.3, 1.45, 0), yaw: -14, pitch: 17, dist: 18.5, fov: 30, tx: 1230, ty: 470 },
    labels: [
      { p: sheetPoint(sheets[0], 0.5, 1.0, 0), dx: 0, dy: -80, text: 'MOTHER DEED' },
      { p: sheetPoint(sheets[1], 0.5, 1.0, 0), dx: 30, dy: -95, text: 'DEED IN BETWEEN' },
      { p: sheetPoint(sheets[2], 0.7, 0.95, 0), dx: 70, dy: -60, text: 'SALE DEED' },
      { p: m1, dx: -110, dy: 250, side: -1, text: 'SELLER = EARLIER BUYER', sub: 'EVERY LINK SHOULD CONNECT' } ],
    chrome: { rail: RAIL[1], station: '04', title: 'TITLE\nDOCUMENTS', headline: 'Every link should *connect.*', deck: 'Ask for every deed, not just the latest one. Your advocate checks the chain.', verbs: ['UNFOLD'] },
    band: { fig: 'FIG. 04', figText: 'Chain of title · sample sheets, not real documents', station: 4, caption: 'Each seller should be the buyer in the deed before.', hot: ['seller', 'buyer'] } };
};

// 3 · S09 budget — Stack + Print: white stacks for cost groups, buffer in orange, a chart printed on the table
function costChart(x, W, H) {
  const u = W / 8.8, mono = (w, s) => `${w} ${s * u}px ${FONT.mono}`; x.fillStyle = PAL.ink; x.font = mono(600, 0.16); x.letterSpacing = `${0.03 * u}px`;
  x.fillText('COST GROUPS · SHARE OF BUDGET', 0.3 * u, 0.42 * u); x.fillStyle = inkA(0.55); x.font = mono(500, 0.12); x.fillText('DEMO VALUES · NOT A QUOTE', 0.3 * u, 0.66 * u);
  x.fillStyle = inkA(0.9); x.fillRect(0.3 * u, 0.82 * u, 4.6 * u, 0.03 * u);
  const parts = [['STRUCTURE', 8], ['FINISHES', 6], ['SERVICES', 4], ['BUFFER', 2]], tot = 20; let bx = 0.3 * u; const by = 1.15 * u, bh = 0.62 * u, bw = 4.6 * u;
  parts.forEach(([n, v], i) => { const w = bw * v / tot; if (i === 3) { x.fillStyle = PAL.orange; x.fillRect(bx, by, w - 0.04 * u, bh); }
    else { x.fillStyle = ['#BDB8AF', '#D6D1C8', '#E6E2DA'][i]; x.fillRect(bx, by, w - 0.04 * u, bh); if (i === 0) { x.save(); x.beginPath(); x.rect(bx, by, w - 0.04 * u, bh); x.clip(); x.strokeStyle = inkA(0.3); x.lineWidth = 0.025 * u; for (let k = -10; k < 40; k++) { x.beginPath(); x.moveTo(bx + k * 0.12 * u, by + bh); x.lineTo(bx + k * 0.12 * u + bh, by); x.stroke(); } x.restore(); } }
    x.fillStyle = PAL.ink; x.font = mono(500, 0.11); x.fillText(n, bx, by + bh + 0.3 * u); x.fillStyle = inkA(0.9); x.fillRect(bx, by - 0.12 * u, 0.02 * u, 0.1 * u); bx += w; });
  x.fillStyle = inkA(0.5); x.font = mono(500, 0.1); x.fillText('NEVER CUT CORNERS HERE', 0.3 * u, by + bh + 0.55 * u); x.fillText('MOST CHOICE HERE', 0.3 * u + bw * 8 / 20, by + bh + 0.55 * u); x.fillText("DON'T SPEND ON UPGRADES", 0.3 * u + bw * 16.5 / 20 - 0.6 * u, by + bh + 0.8 * u);
  // right: when the money is needed (stages, no numbers)
  const ox = 5.4 * u, oy = 2.75 * u, cw = 3.1 * u, ch = 1.75 * u; x.fillStyle = PAL.ink; x.font = mono(600, 0.13); x.fillText('CASH VS WORK', ox, 0.42 * u); x.fillStyle = inkA(0.55); x.font = mono(500, 0.1); x.fillText('WHEN EACH PART IS NEEDED', ox, 0.64 * u);
  x.strokeStyle = inkA(0.85); x.lineWidth = 0.025 * u; x.beginPath(); x.moveTo(ox, oy - ch); x.lineTo(ox, oy); x.lineTo(ox + cw, oy); x.stroke();
  const st = ['PLOT', 'DESIGN', 'FRAME', 'FINISH', 'KEYS']; x.font = mono(500, 0.085); x.fillStyle = inkA(0.75); st.forEach((s, i) => x.fillText(s, ox + i * cw / 5 + 0.02 * u, oy + 0.2 * u));
  const work = [0.12, 0.2, 0.62, 0.88, 1], cash = [0.3, 0.3, 0.55, 0.78, 1]; const step = (arr, dash) => { x.setLineDash(dash); x.beginPath(); arr.forEach((v, i) => { const xx = ox + i * cw / 5, yy = oy - v * ch * 0.92; if (i) x.lineTo(xx, yy); else x.moveTo(xx, yy); x.lineTo(xx + cw / 5, yy); }); x.stroke(); x.setLineDash([]); };
  x.lineWidth = 0.03 * u; x.strokeStyle = PAL.ink; step(work, []); x.strokeStyle = inkA(0.55); step(cash, [0.08 * u, 0.06 * u]);
  x.fillStyle = PAL.ink; x.font = mono(500, 0.085); x.fillText('WORK NEEDS', ox + 0.1 * u, oy - ch + 0.05 * u); x.fillStyle = inkA(0.55); x.fillText('- - MONEY ARRIVES', ox + 1.25 * u, oy - ch + 0.05 * u);
}
F[3] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [5, 13], spacing: 4, width: 18, active: 9 }); g.add(T.group); const cx = T.X(9);
  const groups = [['STRUCTURE', 8, M.model], ['FINISHES', 6, M.model], ['SERVICES', 4, M.model], ['BUFFER', 2, M.orange]];
  const tops = groups.map(([n, k, m], i) => { const s = stack({ n: k, w: 1.05, d: 1.05, unit: 0.34, gap: 0.035, mat: m, landing: i === 3 ? 0.62 : i === 1 ? 0.9 : null }); s.position.set(cx - 3.0 + i * 1.75, 0, -1.9); g.add(s);
    const lb = printText(n, { size: 0.2, weight: 600, spacing: 0.14 }); lb.position.set(cx - 3.0 + i * 1.75, 0.004, -0.95); g.add(lb); return V(cx - 3.0 + i * 1.75, s.userData.top + (i === 3 ? 0.9 : 0), -1.9); });
  const tag = printText('DEMO VALUES', { size: 0.16, weight: 500, spacing: 0.16, color: 'rgba(20,20,20,0.6)' }); tag.position.set(cx + 4.0, 0.004, -2.6); g.add(tag);
  const ch = printPlane(8.8, 3.4, costChart, { px: 190 }); ch.position.set(cx + 0.2, 0.003, 1.55); g.add(ch);
  const t1 = tree(31, 1.6); t1.position.set(cx + 6.6, 0, -3.6); g.add(t1);
  return { group: g, fog: [60, 220], light: { center: V(cx, 0, 0), extent: 12, softness: 16 },
    cam: { target: V(cx + 0.4, 0.9, 0.2), yaw: -12, pitch: 33, dist: 21, fov: 30, tx: 1250, ty: 500 },
    labels: [
      { p: tops[0], dx: 0, dy: -90, text: 'STRUCTURE', side: 1 },
      { p: tops[1], dx: 0, dy: -100, text: 'FINISHES', side: 1 },
      { p: tops[2], dx: 0, dy: -110, text: 'SERVICES', side: 1 },
      { p: tops[3], dx: 0, dy: -60, text: 'BUFFER', side: 1, sub: 'SET BEFORE YOU START' } ],
    pts: [['chFL', V(cx - 4.2, 0, 3.25)], ['chFR', V(cx + 4.6, 0, 3.25)], ['chBR', V(cx + 4.6, 0, -0.15)]],
    chrome: { rail: RAIL[2], station: '09', title: 'BUDGET', headline: 'Keep a *buffer.* Don’t spend it.', deck: 'Split the cost into groups first. The structure is where you never cut corners.', verbs: ['STACK', 'PRINT'] },
    band: { fig: 'FIG. 09', figText: 'Cost groups as stacks · demo values, not a quote', station: 9, caption: 'Decide on a buffer before you start, and don’t spend it on upgrades.', hot: ['buffer'] } };
};

// 4 · S24 plinth / DPC — Cut + Turn: section through footing, column, plinth beam and wall; damp stopped at the orange DPC
F[4] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [20, 28], spacing: 4, width: 18, active: 24 }); g.add(T.group); const cx = T.X(24), Z0 = 1.6;
  const sec = new THREE.Group(); sec.position.set(cx, 0, Z0); g.add(sec);
  const soil = new THREE.Group(), body = new THREE.Group(), core = new THREE.Group(); sec.add(soil, body, core);
  const XL = 4.6, GL = 2.4, CW = 0.26;
  soil.add(secBox([-XL, 0, -3.4], [XL, GL, -0.004], M.warm, M.soil));
  const sb = (a, b, m = M.model, cap = M.section) => body.add(secBox(a, b, m, cap));
  sb([-1.25, 0.25, -1.25], [1.25, 0.4, 1.25], M.warm, M.sectionLight);    // lean bed
  sb([-1.0, 0.4, -1.0], [1.0, 0.85, 1.0]); sb([-0.55, 0.85, -0.55], [0.55, 1.1, 0.55]);   // footing + pedestal
  sb([-CW, 1.1, -CW], [CW, 6.0, CW]);                                              // column
  [[-XL, -CW], [CW, XL]].forEach(([a, b]) => {
    sb([a, 1.4, -0.45], [b, 1.6, 0.45], M.warm, M.sectionLight);                   // strip bed under plinth masonry
    for (let k = 0; k < 4; k++) { const y0 = 1.6 + k * 0.25, off = k % 2 ? 0.3 : 0; for (let x = a - off; x < b; x += 0.6) { const x0 = Math.max(a, x) + 0.012, x1 = Math.min(b, x + 0.6) - 0.012; if (x1 - x0 > 0.05) sb([x0, y0 + 0.012, -0.3], [x1, y0 + 0.238, 0.3], M.model, M.sectionLight); } }
    core.add(secBox([a, 1.6, -0.29], [b, 2.6, -0.003], M.core, M.core));
    sb([a, 2.6, -0.3], [b, 3.0, 0.3]);                                              // plinth beam
    body.add(secBox([a, 3.0, -0.31], [b, 3.075, 0.31], M.orange, M.orange));        // DPC
    for (let k = 0; k < 9; k++) { const y0 = 3.075 + k * 0.325, off = k % 2 ? 0.4 : 0; for (let x = a - off; x < b; x += 0.8) { const x0 = Math.max(a, x) + 0.014, x1 = Math.min(b, x + 0.8) - 0.014; if (x1 - x0 > 0.05) sb([x0, y0 + 0.014, -0.2], [x1, y0 + 0.311, 0.2], M.model, M.sectionLight); } }
    core.add(secBox([a, 3.075, -0.19], [b, 6.0, -0.003], M.core, M.core));
  });
  // inside floor behind the wall: plinth fill + floor
  body.add(secBox([-XL, GL, -3.4], [XL, 2.95, -0.3], M.warm, M.soil)); body.add(secBox([-XL, 2.95, -3.4], [XL, 3.07, -0.3], M.model, M.section));
  cut(soil, { axis: 'z', at: -0.004, keep: -1, capMat: M.soil }); cut(core, { axis: 'z', at: -0.003, keep: -1, capMat: M.core }); cut(body, { axis: 'z', at: 0, keep: -1, period: 0.9 });
  // ground moisture: grey dashed flow lines rising on the cut face, stopped under the DPC
  const r = rng(5); [-3.9, -3.0, -2.1, 2.1, 3.0, 3.9].forEach((x, i) => { const pts = []; for (let k = 0; k <= 8; k++) { const y = 0.35 + (2.96 - 0.35) * k / 8; pts.push(V(x + Math.sin(k * 1.3 + i) * 0.09 * (k < 8 ? 1 : 0), y, 0.012)); }
    sec.add(flowLine(pts, { color: '#7E786F', width: 0.035, dash: 0.13, gap: 0.09, arrows: 2, stopBar: 0.34 })); });
  const t1 = tree(41, 1.5); t1.position.set(cx + 6.3, 0, -2.6); g.add(t1);
  const W = (x, y, z = 0) => V(cx + x, y, Z0 + z);
  return { group: g, fog: [60, 220], light: { center: V(cx, 2, 0), extent: 11, softness: 14 },
    cam: { target: V(cx + 0.3, 2.9, Z0 - 0.6), yaw: -22, pitch: 15, dist: 24.5, fov: 30, tx: 1150, ty: 470 },
    labels: [
      { p: W(0.75, 0.62), to: [1545, 760], text: 'FOOTING', num: 1 },
      { p: W(0.05, 5.2), to: [1545, 250], text: 'COLUMN', num: 2 },
      { p: W(3.1, 2.8), to: [1545, 520], text: 'PLINTH BEAM', num: 3 },
      { p: W(3.6, 3.04), to: [1545, 440], text: 'DPC · CONTINUOUS', num: 4, hot: true },
      { p: W(2.6, 4.9), to: [1545, 330], text: 'WALL', num: 5 },
      { p: W(-3.0, 1.15, 0.012), to: [880, 845], text: 'GROUND MOISTURE', side: 1, sub: 'STOPS AT THE DPC' } ],
    pts: [['secR', W(4.6, 6.0)], ['secRb', W(4.6, 0)], ['secL', W(-4.6, 0)], ['secLt', W(-4.6, 6, -3.4)]],
    chrome: { rail: RAIL[5], station: '24', title: 'PLINTH, DPC,\nTERMITE', headline: 'Damp stops at the *DPC.*', deck: 'Laid at plinth level, before the walls start, with no gaps at corners or doorways.', verbs: ['CUT', 'TURN'] },
    band: { fig: 'FIG. 24', figText: 'Section through footing, column, plinth beam and wall · not to scale', station: 24, caption: 'A damp proof course, often called DPC, is laid at plinth level, before the walls start.', hot: ['DPC'] } };
};

// 5 · S25/S28 walls — Snap + Explode: blocks snapping into courses inside the white frame, one exploded layer above
F[5] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [24, 32], spacing: 4, width: 18, active: 28 }); g.add(T.group); const cx = T.X(28);
  const m = new THREE.Group(); m.position.set(cx, 0, 0); g.add(m);
  const PH = 0.4, BL = 0.48, BH = 0.22, BT = 0.22, J = 0.025, CP = BH + J, colX = [-3.3, 0, 3.3], colZ = [-2.5, 2.5], CS = 0.17;
  m.add(span(-3.75, 3.75, 0, PH, -2.95, 2.95, M.warm, 0.04));
  colX.forEach((x) => colZ.forEach((z) => m.add(span(x - CS, x + CS, PH, 3.5, z - CS, z + CS, M.model, 0.025))));
  const bed = (x0, x1, y, z, along = 'x') => along === 'x' ? span(x0, x1, y, y + J, z - BT / 2 + 0.01, z + BT / 2 - 0.01, M.core, 0.004) : span(z - BT / 2 + 0.01, z + BT / 2 - 0.01, y, y + J, x0, x1, M.core, 0.004);
  // one course of running bond between a and b along x (at z) or along z (at x)
  function course(a, b, k, fixed, along = 'x', into = m) { const y = PH + k * CP + J, off = k % 2 ? BL / 2 : 0, out = [];
    for (let s = a - off; s < b - 0.02; s += BL + J) { const s0 = Math.max(a, s) + 0.004, s1 = Math.min(b, s + BL) - 0.004; if (s1 - s0 < 0.08) continue; const c = (s0 + s1) / 2, len = s1 - s0;
      const bk = along === 'x' ? block(len, BH, BT, M.model, { r: 0.018, at: V(c, y + BH / 2, fixed) }) : block(BT, BH, len, M.model, { r: 0.018, at: V(fixed, y + BH / 2, c) }); into.add(bk); out.push(bk); }
    into.add(along === 'x' ? bed(a, b, y - J, fixed) : bed(a, b, y - J, fixed, 'z')); return out; }
  const bays = { back: [[-3.3 + CS, -CS], [CS, 3.3 - CS]], front: [[-3.3 + CS, -CS], [CS, 3.3 - CS]] };
  for (let k = 0; k < 8; k++) bays.back.forEach(([a, b], i) => { if (!(i === 1 && k === 7)) course(a, b, k, -2.5); });
  for (let k = 0; k < 7; k++) course(-2.5 + CS, 2.5 - CS, k, -3.3, 'z');
  for (let k = 0; k < 6; k++) course(-2.5 + CS, 2.5 - CS, k, 3.3, 'z');
  for (let k = 0; k < 4; k++) course(bays.front[0][0], bays.front[0][1], k, 2.5);
  for (let k = 0; k < 3; k++) course(bays.front[1][0], bays.front[1][1], k, 2.5);
  // the course being laid now: blocks snapping in, left to right
  const now = course(bays.front[0][0], bays.front[0][1], 4, 2.5); const us = [1, 1, 0.93, 0.66, 0.42, 0.2, 0.05];
  now.forEach((b, i) => { if (us[i] < 1) snap(b, us[i], { drop: 1.5 }); if (us[i] < 0.12) b.visible = false; });
  // orange string line at the next course level, pinned to the two columns
  const sy = PH + 5 * CP + J * 0.5, sz = 2.5 + BT / 2 + 0.03; const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 3.3 - 2 * CS + 0.12, 8), M.orange); sl.rotation.z = Math.PI / 2; sl.position.set(-1.65, sy, sz); sl.castShadow = true; m.add(sl);
  [-3.3 + CS, -CS].forEach((x) => { const pin = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), M.orange); pin.position.set(x, sy, sz); m.add(pin); });
  // exploded layer above the back-right bay: mortar bed + top course lifted apart
  const ex = new THREE.Group(); m.add(ex); const top = new THREE.Group(); course(bays.back[1][0], bays.back[1][1], 7, -2.5, 'x', top);
  const bedM = top.children.pop(); const bedG = new THREE.Group(); bedG.add(bedM); bedM.material = M.warm; bedM.scale.y = 2.4;
  ex.add(bedG, top); explode([bedG, top], { gap: 0.55, base: 0.55, u: 1 });
  const yTop = PH + 7 * CP; ex.add(ghostGuides([[CS, -2.5 + BT / 2], [3.3 - CS, -2.5 + BT / 2], [CS, -2.5 - BT / 2], [3.3 - CS, -2.5 - BT / 2]], yTop, yTop + 1.1 + BH, { opacity: 0.4 }));
  const t1 = tree(51, 1.7); t1.position.set(cx + 5.6, 0, -3.4); const t2 = tree(53, 1.2, { kind: 'cone' }); t2.position.set(cx - 5.4, 0, -3.8); g.add(t1, t2);
  const W = (x, y, z) => V(cx + x, y, z);
  return { group: g, fog: [60, 220], light: { center: V(cx, 1, 0), extent: 11, softness: 16 },
    cam: { target: V(cx + 0.2, 1.35, 0.2), yaw: -30, pitch: 27, dist: 23, fov: 30, tx: 1210, ty: 500 },
    labels: [
      { p: W(1.65, yTop + 1.1 + BH, -2.5), dx: 0, dy: -80, text: 'BLOCK COURSE', side: 1 },
      { p: W(2.6, yTop + 0.55 + 0.03, -2.5 + 0.11), dx: 230, dy: 10, text: 'MORTAR BED' },
      { p: W(-1.0, sy, sz), to: [1000, 830], text: 'STRING LINE', sub: 'KEEPS EACH COURSE LEVEL', side: -1 },
      { p: W(-1.2, PH + 2 * CP + 0.1, 2.5 + 0.11), to: [1330, 860], text: 'STAGGERED JOINTS', side: 1 },
      { p: W(3.3, 3.5, 2.5), dx: -20, dy: -120, text: 'COLUMN', side: 1, sub: 'CARRIES THE LOAD' } ],
    chrome: { rail: RAIL[6], station: '28', title: 'WALLS:\nBRICK VS BLOCK', headline: 'Walls rise one *course* at a time.', deck: 'In a framed house many walls fill the gaps. Ask your engineer which walls carry load.', verbs: ['SNAP', 'EXPLODE'] },
    band: { fig: 'FIG. 28', figText: 'Infill walls laid course by course inside the frame', station: 28, caption: 'Once the frame is up, the walls fill in the gaps.', hot: ['frame', 'walls'] } };
};

// 6 · S34 waterproofing — Travel + Explode: layers ride the track in order; the terrace stack shows the same order
F[6] = () => {
  const g = new THREE.Group(); const T = buildTable({ range: [29, 38], spacing: 1.9, width: 18, active: 34, before: 10, after: 6 }); g.add(T.group);
  const L = [['BASE', 0.16, M.warm], ['WATERPROOF COAT', 0.07, M.orange], ['PROTECTION', 0.12, M.core], ['TILE', 0.09, M.model]];
  // riding the track: lead item furthest along
  L.forEach(([n, t, mat], i) => { const x = T.X(34 - i); m6tray(g, x, t, mat, n === 'TILE');
    const lb = printText(`${i + 1} ${n}`, { size: 0.17, weight: 600, spacing: 0.12 }); lb.position.set(x, 0.004, 1.15 + (i % 2) * 0.35); g.add(lb); });
  const io = printText('IN ORDER  →', { size: 0.16, weight: 500, spacing: 0.2, color: 'rgba(20,20,20,0.55)' }); io.position.set(T.X(31.5), 0.004, -1.15); g.add(io);
  // exploded terrace corner
  const tc = new THREE.Group(); const TX = T.X(36.4), TZ = -1.2; tc.position.set(TX, 0, TZ); g.add(tc);
  const x0 = -2.2, x1 = 2.2, z0 = -1.8, z1 = 1.8, PT = 0.16, SL = 0.42;
  tc.add(span(x0, x1, 0, SL, z0, z1, M.model, 0.03), span(x0, x1, SL, SL + 0.75, z0, z0 + PT, M.model, 0.02), span(x1 - PT, x1, SL, SL + 0.75, z0, z1, M.model, 0.02));
  const ix1 = x1 - PT, iz0 = z0 + PT; let y = SL; const parts = []; const tops = [];
  L.forEach(([n, t, mat], i) => { const p = new THREE.Group(); p.add(span(x0, ix1, y, y + t, iz0, z1, mat, 0.012));
    if (n === 'WATERPROOF COAT') { p.add(span(x0, ix1, y, y + 0.42, iz0, iz0 + 0.045, M.orange, 0.01), span(ix1 - 0.045, ix1, y, y + 0.42, iz0, z1, M.orange, 0.01)); }
    if (n === 'TILE') { const tp = printPlane(ix1 - x0, z1 - iz0, (c, W, H) => { c.strokeStyle = 'rgba(20,20,20,0.22)'; c.lineWidth = 3; const n2 = 7; for (let k = 1; k < n2; k++) { c.beginPath(); c.moveTo(W * k / n2, 0); c.lineTo(W * k / n2, H); c.stroke(); } for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(0, H * k / 6); c.lineTo(W, H * k / 6); c.stroke(); } }, { px: 120 });
      tp.position.set((x0 + ix1) / 2, y + t + 0.002, (iz0 + z1) / 2); p.add(tp); }
    tc.add(p); parts.push(p); tops.push(y + t); y += t; });
  explode(parts, { gap: 0.62, base: 0.5, u: 1 });
  tc.add(ghostGuides([[x0, z1], [ix1, z1], [x0, iz0]], SL, y + 0.5 + 3 * 0.62 + 0.1, { opacity: 0.35 }));
  const t1 = tree(61, 1.6); t1.position.set(TX + 4.2, 0, -4.2); g.add(t1);
  const lp = (i, x = -1.6, z = 1.8) => V(TX + x, tops[i] + 0.5 + i * 0.62, TZ + z);
  return { group: g, fog: [60, 220], light: { center: V(T.X(35), 0.5, 0), extent: 12, softness: 16 },
    cam: { target: V(T.X(34.6), 1.2, -0.4), yaw: -34, pitch: 27, dist: 24, fov: 30, tx: 1200, ty: 500 },
    labels: [
      { p: lp(3, -1.9), to: [1250, 250], text: 'TILE', num: 4, side: -1 },
      { p: lp(2, -1.7), to: [1250, 330], text: 'PROTECTION', num: 3, side: -1 },
      { p: lp(1, -1.5), to: [1250, 410], text: 'WATERPROOF COAT', num: 2, hot: true, sub: 'TURNS UP THE PARAPET', side: -1 },
      { p: lp(0, -1.3), to: [1250, 500], text: 'BASE', num: 1, side: -1 },
      { p: V(T.X(33), 0.3, 0), dx: 40, dy: 170, text: 'SAME ORDER ON THE LINE', side: 1 } ],
    pts: [['tray31', V(T.X(31), 0, 0.7)], ['tray34', V(T.X(34), 0, 0.7)], ['terrR', V(TX + 2.2, 3.5, TZ + 1.8)], ['terrB', V(TX, 0, TZ + 1.8)]],
    chrome: { rail: RAIL[7], station: '34', title: 'WATERPROOFING', headline: '*Seal* it before you tile.', deck: 'A clean, sound, dry surface. Each layer cures before the next.', verbs: ['TRAVEL', 'EXPLODE'] },
    band: { fig: 'FIG. 34', figText: 'Terrace layers in order, bottom to top · not to scale', station: 34, caption: 'Applied on a clean, sound, dry surface, in the right order.', hot: ['order'] } };
};
function m6tray(g, x, t, mat, tile) { g.add(block(1.45, 0.12, 1.45, M.model, { r: 0.03, at: V(x, 0.06, 0) })); g.add(block(1.1, t, 1.1, mat, { r: 0.012, at: V(x, 0.12 + t / 2, 0) }));
  if (tile) { const tp = printPlane(1.1, 1.1, (c, W, H) => { c.strokeStyle = 'rgba(20,20,20,0.25)'; c.lineWidth = 3; for (let k = 1; k < 3; k++) { c.beginPath(); c.moveTo(W * k / 3, 0); c.lineTo(W * k / 3, H); c.stroke(); c.beginPath(); c.moveTo(0, H * k / 3); c.lineTo(W, H * k / 3); c.stroke(); } }, { px: 120 }); tp.position.set(x, 0.12 + t + 0.002, 0); g.add(tp); } }

// ---------- render ----------
const cache = {};
function setup(t) { const f = cache[t] || (cache[t] = F[t]()); S.floor.visible = false; S.scene.background.set('#FCFAF5'); S.scene.fog.color.set('#FCFAF5'); /* pre-compensated for tone mapping so it lands on paper */ S.clear(); S.content.add(f.group); S.light(f.light); S.fog(...f.fog); S.setCam(f.cam); return f; }
window.renderAt = (t) => {
  const f = setup(t); const img = S.render(); O.base(img);
  f.labels.forEach((l) => { const p = S.project(l.p); O.leader(p, l.to || [p[0] + l.dx, p[1] + l.dy], l.text, l); });
  { const c = O.ctx, gr = c.createLinearGradient(0, 880, 0, 930); gr.addColorStop(0, 'rgba(242,239,233,0)'); gr.addColorStop(1, 'rgba(242,239,233,0.96)'); c.fillStyle = gr; c.fillRect(0, 880, 1920, 50); c.fillStyle = 'rgba(242,239,233,0.96)'; c.fillRect(0, 930, 1920, 150); }   // calm paper bottom band
  O.chrome(f.chrome); O.band(f.band); O.mark(mark); O.grain();
};
// layout probe (no pixels): projected label anchors + screen bbox of the subject
window.probe = (t) => { const f = setup(t); const box = new THREE.Box3(); f.group.children.slice(1).forEach((c) => box.expandByObject(c)); const pts = [];
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) pts.push(S.project(V(x, y, z)));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { bbox: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map(Math.round), anchors: f.labels.map((l) => [l.text, ...S.project(l.p).map(Math.round)]), pts: (f.pts || []).map(([n, v]) => [n, ...S.project(v).map(Math.round)]) }; };
window.READY = true; window.GPU = S.gpu;
