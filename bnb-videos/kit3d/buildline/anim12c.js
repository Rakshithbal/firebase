// BNB Build Line · anim12 in palette colours (default ?pal=B, navy studio) with true material types (as anim34c / anim56c).
// window.renderAt(t), t in seconds 0..10. Same timing, cameras and copy as anim12.js.
// Scene 1 (0–5): S01 opening, Hold + Travel — slow dolly down the table from the plot toward the house.
// Scene 2 (5–10): S04 title documents, Unfold — three deeds fold up, the orange chain draws, stamps land last.
// Deterministic: every frame is a pure function of t (no Math.random, no clocks, all animated state set per frame).
import { THREE, PAL, M, FONT, GRID, createStage, initMaterials, buildTable, block, span, tree, rock, buildHouse, storey,
  unfoldSheet, sheetPoint, stack, printPlane, printLine, createOverlay as baseOverlay, clamp01, lerp, ease, easeOut } from './buildline.js';
import { palKey, setupPalette, stylizeStage, paletteMats, paletteOverlay } from './palettes.js';
if (!palKey()) history.replaceState(null, '', location.pathname + '?pal=B');   // palette B is the default for this file (locked for M01)
const PP = setupPalette({ PAL, M }); const createOverlay = paletteOverlay(baseOverlay, PP);
// the white kit parts used inside buildHouse / storey (no material argument there) take the palette's model colours
if (PP) { M.model.color.set(PP.model); M.warm.color.set(PP.concrete); M.core.color.set(PP.core); }

const V = (x, y, z) => new THREE.Vector3(x, y, z);
await document.fonts.load(`800 80px ${FONT.sans}`); await document.fonts.load(`400 20px ${FONT.sans}`); await document.fonts.load(`700 20px ${FONT.sans}`); await document.fonts.load(`500 20px ${FONT.sans}`);
await document.fonts.load(`500 20px ${FONT.mono}`); await document.fonts.load(`600 20px ${FONT.mono}`); await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP); const O = createOverlay(document.getElementById('c'));
const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
const MX = PP ? { timber: std(PP.timber, 0.7), soilTop: std(PP.soil, 1, { flatShading: true }), stone: std(PP.concrete, 0.9, { flatShading: true }), sand: std('#C9A46E', 1, { flatShading: true }),
  stacks: [MAT.budget[0], MAT.budget[1], MAT.budget[2], MAT.brick], st17: [MAT.brick, MAT.aac, MAT.brick] }
  : { timber: M.model, soilTop: M.treeWarm, stone: M.treeWarm, sand: M.treeWarm, stacks: [M.model, M.model, M.model, M.warm], st17: [M.model, M.model, M.model] };
const BG = PP ? PP.fog : '#FCFAF5';
const layer = document.createElement('canvas'); layer.width = 1920; layer.height = 1080; const OL = createOverlay(layer);   // per-element alpha compositing
const RAIL = 'M01 · ACT 1 · BEFORE YOU BUILD · PART 1';

// ---------- timing helpers ----------
const prog = (t, a, d) => clamp01((t - a) / d);            // 0..1 linear
const inOut = (t, a, d) => ease(prog(t, a, d));             // slow-in / slow-out
const out = (t, a, d) => easeOut(prog(t, a, d));            // ease out (no overshoot)
const fade = (t, a, d = 0.45) => { const k = out(t, a, d); return { a: k, dy: 8 * (1 - k) }; };   // overlay: fade + 8 px slide up

// ---------- shared drawings (copied from test.js) ----------
const inkA = (a) => `rgba(20,20,20,${a})`;          // remapped to the palette ink (chalk on navy)
const pInk = (a) => `rgba(21,21,21,${a})`;          // ink on cream paper: never remapped
const P_INK = '#151515';
function bars(x, X0, y, w, h = 7, a = 0.16) { x.fillStyle = pInk(a); x.fillRect(X0, y, w, h); }
// blank sample deed WITHOUT the stamp (the stamp is a separate plane so it can land last)
function deed(title, link, { seller = false, buyer = false } = {}) {
  return (x, W, H) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, W, H); const m = W * 0.09, f = (w, s, fam = FONT.mono) => `${w} ${s}px ${fam}`;
    x.strokeStyle = pInk(0.18); x.lineWidth = 2; x.strokeRect(m * 0.5, m * 0.5, W - m, H - m);
    x.fillStyle = pInk(0.55); x.font = f(500, W * 0.032); x.letterSpacing = `${W * 0.006}px`; x.fillText(`TITLE DOCUMENT · ${link}`, m, m * 1.45);
    x.fillStyle = P_INK; x.font = f(800, W * 0.085, FONT.sans); x.letterSpacing = `${-W * 0.003}px`; x.fillText(title, m, m * 2.55);
    x.fillStyle = pInk(0.85); x.fillRect(m, m * 2.95, W - 2 * m, 3);
    let y = m * 3.5; for (let i = 0; i < 5; i++) { bars(x, m, y, (W - 2 * m) * (i === 4 ? 0.55 : 0.92 - (i % 2) * 0.08)); y += H * 0.028; }
    const row = (lab, v, hot) => { const yy = H * (1 - v); x.font = f(600, W * 0.034); x.letterSpacing = `${W * 0.006}px`; x.fillStyle = P_INK; x.fillText(lab, m, yy + W * 0.012);
      x.fillStyle = pInk(0.07); x.fillRect(W * 0.36, yy - H * 0.022, W * 0.55, H * 0.044); bars(x, W * 0.39, yy - 3, W * 0.38, 7, 0.28);
      if (hot) { x.strokeStyle = PAL.orange; x.lineWidth = 5; x.strokeRect(W * 0.36, yy - H * 0.022, W * 0.55, H * 0.044); } };
    row('SELLER', 0.55, seller); row('BUYER', 0.42, buyer);
    y = H * 0.66; for (let i = 0; i < 3; i++) { bars(x, m, y, (W - 2 * m) * (0.9 - i * 0.1)); y += H * 0.026; }
    const sx = m, sy = H * 0.73, sw = W * 0.34; x.strokeStyle = pInk(0.6); x.lineWidth = 3; x.strokeRect(sx + 20, sy + 20, sw - 40, sw - 40);
    x.font = f(500, W * 0.03); x.fillStyle = pInk(0.6); x.textAlign = 'center'; x.fillText('N', sx + sw / 2, sy + 12); x.fillText('S', sx + sw / 2, sy + sw + 8); x.fillText('W', sx + 6, sy + sw / 2 + 8); x.fillText('E', sx + sw - 6, sy + sw / 2 + 8); x.textAlign = 'left';
    for (let i = 0; i < 4; i++) bars(x, sx + sw + 24, sy + 24 + i * H * 0.03, W * 0.4 - i * 20); };
}
// the SAMPLE stamp as its own plane on the sheet face (same size / place / tilt as in test.js deed())
function stampPlane(sheetW, px = 280) {
  const W = sheetW * px, sw2 = W * 0.62, sh = W * 0.13, pad = 10; const c = document.createElement('canvas'); c.width = Math.round(sw2 + 2 * pad); c.height = Math.round(sh + 2 * pad);
  const x = c.getContext('2d'); x.translate(c.width / 2, c.height / 2); x.strokeStyle = pInk(0.7); x.lineWidth = 4; x.strokeRect(-sw2 / 2, -sh / 2, sw2, sh); x.lineWidth = 1.5; x.strokeRect(-sw2 / 2 + 7, -sh / 2 + 7, sw2 - 14, sh - 14);
  x.fillStyle = pInk(0.75); x.font = `600 ${W * 0.034}px ${FONT.mono}`; x.letterSpacing = `${W * 0.004}px`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE · NOT A REAL DOCUMENT', 0, 1);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  const me = new THREE.Mesh(new THREE.PlaneGeometry(c.width / px, c.height / px), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  me.receiveShadow = true; return me;
}
const miniDoc = (x, W, H) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, W, H); x.fillStyle = pInk(0.8); x.fillRect(W * 0.12, H * 0.1, W * 0.5, H * 0.05); for (let i = 0; i < 9; i++) bars(x, W * 0.12, H * (0.24 + i * 0.07), W * (0.76 - (i % 3) * 0.1), H * 0.022, 0.2); };
function planDrawing(x, W, H) { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, W, H); x.strokeStyle = pInk(0.75); x.lineWidth = 5; const r = (a, b, c, d) => x.strokeRect(W * a, H * b, W * c, H * d);
  r(0.1, 0.12, 0.8, 0.76); x.lineWidth = 3; r(0.1, 0.12, 0.42, 0.44); r(0.52, 0.12, 0.38, 0.3); r(0.52, 0.42, 0.38, 0.46); r(0.1, 0.56, 0.24, 0.32);
  x.strokeStyle = P_INK; x.lineWidth = 2; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(W * 0.05, H * 0.5); x.lineTo(W * 0.95, H * 0.5); x.stroke(); x.setLineDash([]); }

// ---------- models (copied from test.js) ----------
function plotTile(seed = 2) {
  const g = new THREE.Group(); g.add(span(-3.2, 3.2, 0, 0.12, -2.6, 2.6, MAT.soilSide, 0.04)); g.add(span(-3.0, 3.0, 0.12, 0.16, -2.4, 2.4, MAT.grass || M.paper, 0.02));
  [[-3, -2.4], [3, -2.4], [3, 2.4], [-3, 2.4]].forEach(([px, pz]) => g.add(block(0.09, 0.42, 0.09, MX.timber, { r: 0.015, at: V(px, 0.37, pz) })));
  const t1 = tree(seed, 1.7); t1.position.set(-2.2, 0.16, -1.6); const t2 = tree(seed + 3, 1.3); t2.position.set(2.3, 0.16, -1.8); const t3 = tree(seed + 5, 1.1, { kind: 'cone' }); t3.position.set(2.5, 0.16, 1.7);
  const mound = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 1), MX.soilTop); mound.scale.set(1.3, 0.28, 1); mound.position.set(-0.6, 0.16, 0.6); mound.castShadow = mound.receiveShadow = true;
  const r1 = rock(4, 0.22, MX.stone); r1.position.set(0.9, 0.16, 1.4); g.add(t1, t2, t3, mound, r1); return g;
}
function frameMini(stage) {
  const g = new THREE.Group(); const w = 6, d = 5;
  if (stage === 1) { g.add(span(-3.6, 3.6, 0, 0.15, -3, 3, MAT.soilSide, 0.04)); [-2.6, 0, 2.6].forEach((x) => [-2, 2].forEach((z) => g.add(span(x - 0.55, x + 0.55, 0.15, 0.5, z - 0.55, z + 0.55, MAT.concrete, 0.04)))); }
  else { g.add(span(-w / 2 - 0.25, w / 2 + 0.25, 0, 0.35, -d / 2 - 0.25, d / 2 + 0.25, MAT.plinthBase, 0.03));
    const cols = () => [-2.85, 0, 2.85].forEach((x) => [-2.35, 2.35].forEach((z) => g.add(span(x - 0.18, x + 0.18, 0.35, 2.7, z - 0.18, z + 0.18, MAT.concrete, 0.03))));
    if (stage === 2) cols();
    if (stage === 3) { const s = storey(w, d, 1.2, { mat: MAT.brick }); s.position.y = 0.35; g.add(s); cols(); }
    if (stage === 4) { const s = storey(w, d, 2.3, { mat: MAT.brick, front: [{ x0: -0.5, x1: 0.4, y0: 0, y1: 1.9 }, { x0: -2.3, x1: -1.3, y0: 0.8, y1: 1.9 }, { x0: 1.2, x1: 2.4, y0: 0.8, y1: 1.9 }], left: [{ x0: -0.5, x1: 0.5, y0: 0.8, y1: 1.9 }] });
      s.position.y = 0.35; g.add(s, span(-w / 2 - 0.3, w / 2 + 0.3, 2.65, 2.87, -d / 2 - 0.3, d / 2 + 0.3, MAT.slab, 0.03)); } }
  return g;
}
function orangeKey() {
  const g = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 10, 28), M.orange); ring.position.y = 1.55; g.add(ring);
  g.add(span(-0.06, 0.06, 0.25, 1.26, -0.045, 0.045, M.orange, 0.02), span(0.06, 0.26, 0.3, 0.42, -0.045, 0.045, M.orange, 0.015), span(0.06, 0.2, 0.52, 0.62, -0.045, 0.045, M.orange, 0.015));
  g.add(span(-0.35, 0.35, 0, 0.25, -0.25, 0.25, MAT.model, 0.04)); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); return g;
}

// ================= scene 1 · S01 opening (Hold + Travel) =================
function scene1() {
  const g = new THREE.Group(); const T = buildTable({ from: 1, to: 45, spacing: 3.2, width: 16, before: 16, after: 20, edge: -1, numberUp: 'far', active: 1 }); g.add(T.group);
  const plot = plotTile(2); plot.position.set(T.X(1) + 1.5, 0, 0); g.add(plot);
  [-0.8, 0, 0.8].forEach((dx, i) => { const s = unfoldSheet({ w: 0.62, h: 0.9, angle: [90, 80, 64][i], base: 0.35, draw: miniDoc, px: 200 }); s.position.set(T.X(4) + dx, 0, 0.1); g.add(s); });
  [5, 4, 3, 2].forEach((n, i) => { const s = stack({ n, w: 0.42, d: 0.42, unit: 0.2, gap: 0.02, mat: MX.stacks[i] }); s.position.set(T.X(9) - 0.75 + i * 0.5, 0, 0); g.add(s); });
  // new middle stations so the line never reads empty while the camera travels
  // 12 · marking: four pegs + string outline printed on the table
  { const x = T.X(12); [[-1, -1.2], [1, -1.2], [1, 1.2], [-1, 1.2]].forEach(([dx, dz]) => g.add(block(0.08, 0.5, 0.08, MX.timber, { r: 0.012, at: V(x + dx, 0.25, dz) })));
    g.add(printLine(x - 1, -1.2, x + 1, -1.2, 0.025), printLine(x + 1, -1.2, x + 1, 1.2, 0.025), printLine(x + 1, 1.2, x - 1, 1.2, 0.025), printLine(x - 1, 1.2, x - 1, -1.2, 0.025)); }
  // 14 · drawings: printed plan on the table + a standing plan board turned to the camera
  const pl = printPlane(2.2, 1.6, planDrawing, { px: 160, up: 'far' }); pl.position.set(T.X(14), 0.003, 0); g.add(pl);
  const board = unfoldSheet({ w: 1.9, h: 1.35, angle: 76, base: 0.4, draw: planDrawing, px: 160 }); board.rotation.y = -Math.PI / 2; board.position.set(T.X(14) + 1.4, 0, -1.3); g.add(board);
  // 17 · materials: block stacks + a sand heap
  [3, 2, 3].forEach((n, i) => { const s = stack({ n, w: 0.55, d: 0.55, unit: 0.24, gap: 0.02, mat: MX.st17[i] }); s.position.set(T.X(17) - 0.5 + i * 0.62, 0, -0.9 + (i % 2) * 0.5); g.add(s); });
  { const heap = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), MX.sand); heap.scale.set(1.2, 0.55, 1); heap.position.set(T.X(17) + 0.4, 0, 1.2); heap.castShadow = heap.receiveShadow = true; g.add(heap); }
  // 21 footings · 25 columns · 28 walls · 33 shell · 38 shell + slab
  [[21, 1], [25, 2], [28, 3], [33, 4], [38, 4]].forEach(([st, k]) => { const m = frameMini(k); m.scale.setScalar(0.42); m.position.set(T.X(st), 0, 0); m.rotation.y = -Math.PI / 2; g.add(m); });
  const h = buildHouse({ s: 1.7 }); h.position.set(T.X(45) + 1, 0, 0.4); h.rotation.y = -Math.PI / 2 + 0.25; g.add(h);
  [[3, -3.5, 4.2, 2.2], [7, 4.8, 3.8, 1.8], [9, -1, -5.6, 1.6], [11, 6.5, -2.5, 2.0]].forEach(([s, dx, dz, hh]) => { const t = tree(s, hh); t.position.set(T.X(45) + dx, 0, dz); g.add(t); });
  const key = orangeKey(); key.position.set(T.X(45) - 4.6, 0, -3.4); key.rotation.y = -1.2; g.add(key);
  const t2 = tree(13, 1.3); t2.position.set(T.X(36), 0, 4.5); const t3 = tree(17, 1.1, { kind: 'cone' }); t3.position.set(T.X(17), 0, -4.8); const t4 = tree(19, 1.2); t4.position.set(T.X(26), 0, -5.2); g.add(t2, t3, t4);
  return { group: g, key, keyHome: key.position.clone(), fog: [160, 700], light: { center: V(70, 0, 0), extent: 92, softness: 8, aoRadius: 1.4, keyI: 3.4, hemiI: 0.95 },
    // camera: from just lower than the still (near the plot) dolly forward + down, gentle push, toward the house
    camA: { target: V(24, 0, -4), yaw: -90, pitch: 8.2, dist: 48, fov: 29, tx: 1180, ty: 480 },
    camB: { target: V(66, 0, -3), yaw: -90, pitch: 4.6, dist: 72, fov: 22, tx: 1180, ty: 480 },
    labels: [
      { at: 1.0, p: V(T.X(1) - 1.6, 0.16, -2.4), dx: -150, dy: 40, text: '01 · THE PLOT', side: -1 },
      { at: 1.5, p: V(T.X(4) - 0.8, 0.8, 0.1), dx: -170, dy: -10, text: '04 · PAPERS', side: -1 },
      { at: 2.0, p: V(T.X(9) - 0.75, 1.0, 0), dx: -160, dy: -30, text: '09 · BUDGET', side: -1 },
      { at: 2.5, p: V(T.X(14) + 1.4, 1.3, -1.3), dx: -170, dy: -30, text: '14 · DRAWINGS', side: -1 },
      { at: 3.0, p: V(T.X(25), 1.1, -1), dx: -150, dy: -40, text: '25 · FRAME', side: -1 },
      { at: 3.75, p: V(T.X(45) - 4.6, 2.4, -3.4), dx: -130, dy: -55, text: '45 · KEYS', side: -1 } ],
    chrome: { rail: RAIL, station: '01', title: 'THE WHOLE\nJOURNEY', headline: 'From plot to *keys.*', deck: 'One table, one line. Every stage of the build is a station on it.', verbs: ['HOLD', 'TRAVEL'], size: 100 },
    band: { fig: 'FIG. 01', figText: 'The build line: one table, plot to keys', station: 1, caption: 'From the day you look at a plot to the day you get the keys.', hot: ['plot', 'keys'] } };
}
function animate1(f, s) {
  const k = inOut(s, 0, 5); const A = f.camA, B = f.camB;
  S.setCam({ target: A.target.clone().lerp(B.target, k), yaw: -90, pitch: lerp(A.pitch, B.pitch, k), dist: lerp(A.dist, B.dist, k), fov: lerp(A.fov, B.fov, k), tx: 1180, ty: 480 });
  // the orange key arrives at 3.5 s: grows from its base and settles down (ease out, no bounce)
  const e = out(s, 3.5, 0.55); f.key.visible = e > 0; f.key.scale.setScalar(Math.max(1e-3, 1.25 * e)); f.key.position.copy(f.keyHome).add(V(0, 0.5 * (1 - e), 0));
}

// ================= scene 2 · S04 title documents (Unfold) =================
function scene2() {
  const g = new THREE.Group(); const T = buildTable({ range: [1, 8], spacing: 4, width: 9, active: 4, before: 14, after: 10 }); g.add(T.group); const cx = T.X(4);
  const specs = [['Mother deed', 'LINK A', { buyer: true }, 90], ['Earlier deed', 'LINK B', { seller: true, buyer: true }, 84], ['Sale deed', 'LINK C', { seller: true }, 58]];
  const sheets = specs.map(([t, l, o, a], i) => { const s = unfoldSheet({ w: 2.1, h: 2.97, angle: a, base: 1.25, draw: deed(t, l, o) }); s.position.set(cx - 3 + i * 3, 0, -0.4); s.userData.target = a; g.add(s);
    const st = stampPlane(2.1); st.position.set(0.1 * 2.1, 0.14 * 2.97, 0.005); st.rotation.z = 0.12; s.userData.pivot.add(st); s.userData.stamp = st; return s; });
  // chains computed with the sheets at their final angles; drawn progressively via drawRange
  const chains = []; const chain = (a, b) => { const p0 = sheetPoint(a, 0.9, 0.42, 0.03), p1 = sheetPoint(b, 0.36, 0.55, 0.03); const mid = p0.clone().lerp(p1, 0.5).add(V(0, -0.15, 0.55));
    const c = new THREE.CatmullRomCurve3([p0, p0.clone().lerp(mid, 0.5).add(V(0, 0, 0.12)), mid, p1.clone().lerp(mid, 0.5).add(V(0, 0, 0.12)), p1]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.03, 8), M.orange); tube.castShadow = true; g.add(tube);
    const dots = [p0, p1].map((p) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), M.orange); s.position.copy(p); s.castShadow = true; g.add(s); return s; });
    chains.push({ tube, dots }); return mid; };
  const m1 = chain(sheets[0], sheets[1]); chain(sheets[1], sheets[2]);
  const labels = [
    { at: 1.35, p: sheetPoint(sheets[0], 0.5, 1.0, 0), dx: 0, dy: -80, text: 'MOTHER DEED' },
    { at: 2.0, p: sheetPoint(sheets[1], 0.5, 1.0, 0), dx: 30, dy: -95, text: 'DEED IN BETWEEN' },
    { at: 2.65, p: sheetPoint(sheets[2], 0.7, 0.95, 0), dx: 70, dy: -60, text: 'SALE DEED' },
    { at: 3.55, p: m1, dx: -110, dy: 250, side: -1, text: 'SELLER = EARLIER BUYER', sub: 'EVERY LINK SHOULD CONNECT' } ];
  const t1 = tree(21, 1.5); t1.position.set(cx + 6.2, 0, -3.2); const t2 = tree(23, 1.1, { kind: 'cone' }); t2.position.set(cx + 7.3, 0, -1.6); g.add(t1, t2);
  return { group: g, sheets, chains, fog: [60, 220], light: { center: V(cx + 1, 0, 0), extent: 12, softness: 14, keyI: 3.0, hemiI: 1.3 },
    camA: { target: V(cx + 0.3, 1.45, 0), yaw: -17, pitch: 18.5, dist: 20.8, fov: 30, tx: 1230, ty: 470 },
    camB: { target: V(cx + 0.3, 1.45, 0), yaw: -13, pitch: 16.5, dist: 18.2, fov: 30, tx: 1230, ty: 470 },
    labels,
    chrome: { rail: RAIL, station: '04', title: 'TITLE\nDOCUMENTS', headline: 'Every link should *connect.*', deck: 'Ask for every deed, not just the latest one. Your advocate checks the chain.', verbs: ['UNFOLD'] },
    band: { fig: 'FIG. 04', figText: 'Chain of title · sample sheets, not real documents', station: 4, caption: 'Each seller should be the buyer in the deed before.', hot: ['seller', 'buyer'] } };
}
const D2R = Math.PI / 180;
function animate2(f, s) {
  const k = inOut(s, 0, 5); const A = f.camA, B = f.camB;   // slow push in
  S.setCam({ target: A.target, yaw: lerp(A.yaw, B.yaw, k), pitch: lerp(A.pitch, B.pitch, k), dist: lerp(A.dist, B.dist, k), fov: 30, tx: 1230, ty: 470 });
  f.sheets.forEach((sh, i) => {   // fold up from flat, one after another, ease out; crease shadow follows the angle
    const u = out(s, 0.35 + 0.65 * i, 1.1); const ang = lerp(1.5, sh.userData.target, u);
    sh.userData.pivot.rotation.x = -(Math.PI / 2 - ang * D2R); sh.children[3].material.opacity = Math.sin(ang * D2R) * 0.9;
    const st = sh.userData.stamp; const e = out(s, 4.15 + 0.15 * i, 0.3); st.visible = e > 0; st.material.opacity = e; st.scale.setScalar(lerp(1.12, 1, e));   // stamp lands last
  });
  f.chains.forEach((c, i) => {   // orange chain draws after the deeds stand: earlier deed's buyer → next deed's seller
    const u = inOut(s, 2.85 + 0.6 * i, 0.6); const n = Math.round(u * 60); c.tube.visible = n > 0; c.tube.geometry.setDrawRange(0, n * 8 * 6);
    c.dots[0].visible = u > 0; c.dots[1].visible = u >= 1; });
}

// ---------- overlay: animated chrome, labels, caption ----------
const font = (w, s, f = FONT.sans) => `${w} ${s}px ${f}`;
function chromeAnim(c, s) {
  const ctx = O.ctx, x = GRID.m, mono = (w, z) => font(w, z, FONT.mono); const size = c.size || 88;
  let e = fade(s, 0.1); O.text(c.rail, x, 78 + e.dy, { f: mono(500, 15), spacing: 2.6, color: 'rgba(20,20,20,0.62)', alpha: e.a });
  e = fade(s, 0.25); const nw = O.text(c.station + '/', x - 4, 196 + e.dy, { f: mono(600, 92), spacing: -3, alpha: e.a });
  c.title.split('\n').forEach((t, i) => { const ee = fade(s, 0.35 + 0.08 * i); O.text(t, x + nw + 18, 158 + i * 26 + ee.dy, { f: mono(500, 19), spacing: 2.4, alpha: ee.a }); });
  const hk = inOut(s, 0.3, 0.7); if (hk > 0) O.hair(x, 232, x + GRID.w4 * hk, 232, 0.5, 1.25);
  // headline types in word by word from ~0.6 s (fade + 8 px slide)
  const f = font(800, size), sp = -size * 0.035, maxW = GRID.w4 + 20, lh = 0.98; const words = c.headline.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), hot: /\*/.test(w) }));
  const lines = [[]]; let lw = 0; const space = O.measure(' ', f, sp);
  for (const w of words) { const ww = O.measure(w.t, f, sp); if (lines[lines.length - 1].length && lw + space + ww > maxW) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += (lw ? space : 0) + ww; }
  const y0 = 232 + 30 + size * 0.82; let wi = 0;
  lines.forEach((ln, li) => { let cx = x; ln.forEach((w) => { const ee = fade(s, 0.6 + 0.14 * wi++, 0.4); cx += O.text(w.t, cx, y0 + li * size * lh + ee.dy, { f, spacing: sp, color: w.hot ? PAL.orange : PAL.ink, alpha: ee.a }) + space; }); });
  const tDeck = 0.6 + 0.14 * wi + 0.2; let y = y0 + (lines.length - 1) * size * lh + 62;
  { const ee = fade(s, tDeck); const df = font(400, 25); const dw = c.deck.split(' '); let line = '', yy = y; const maxD = GRID.w4 - 30;
    const put = (str) => O.text(str, x, yy + ee.dy, { f: df, color: 'rgba(20,20,20,0.72)', alpha: ee.a });
    for (const w of dw) { const t = line ? line + ' ' + w : w; if (O.measure(t, df) > maxD && line) { put(line); line = w; yy += 35; } else line = t; } if (line) put(line); y = yy + 54; }
  { const ee = fade(s, tDeck + 0.4); if (ee.a > 0) { const yv = y + ee.dy; O.text('VERB', x, yv, { f: mono(500, 14), spacing: 2.4, color: 'rgba(20,20,20,0.5)', alpha: ee.a }); let cx = x + 64;
    c.verbs.forEach((v, i) => { const lead = i === 0; const vw = O.measure(v, mono(600, 14), 2.4) + 22; ctx.save(); ctx.globalAlpha = ee.a; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; if (lead) { ctx.fillStyle = PAL.ink; ctx.fillRect(cx, yv - 19, vw, 28); } else ctx.strokeRect(cx + 0.5, yv - 18.5, vw - 1, 27); ctx.restore();
      O.text(v, cx + 11, yv, { f: mono(600, 14), spacing: 2.4, color: lead ? PAL.paper : PAL.ink, alpha: ee.a }); cx += vw + 10; }); } }
}
function captionAnim(b, s) {   // bottom caption line: changes per scene, fades + slides in
  const e = fade(s, 0.35, 0.5); if (e.a <= 0) return; const W = 1920, f = font(500, 34), fb = font(700, 34); const words = b.caption.split(' '); const sp = O.measure(' ', f); let tot = 0;
  const ws = words.map((w) => { const bb = b.hot.includes(w.replace(/[.,]/g, '')); const ww = O.measure(w, bb ? fb : f); tot += ww; return { w, b: bb, ww }; }); tot += sp * (words.length - 1);
  let cx = W / 2 - tot / 2; ws.forEach((o) => { O.text(o.w, cx, 1030 + e.dy, { f: o.b ? fb : f, color: o.b ? PAL.ink : 'rgba(20,20,20,0.78)', alpha: e.a }); cx += o.ww + sp; });
}
const tmpV = new THREE.Vector3();
function labelsAnim(labels, s) {
  const ctx = O.ctx;
  labels.forEach((l) => { const e = fade(s, l.at, 0.5); if (e.a <= 0) return;
    tmpV.copy(l.p).applyMatrix4(S.camera.matrixWorldInverse); if (tmpV.z > -1) return;   // behind the camera
    const p = S.project(l.p); const vis = e.a * (1 - clamp01((p[1] - 820) / 60)) * clamp01((p[0] - 700) / 80); if (vis <= 0.004) return;   // leaves the frame / text column → fades out
    OL.ctx.clearRect(0, 0, 1920, 1080); OL.leader(p, [p[0] + l.dx, p[1] + l.dy], l.text, l);
    ctx.save(); ctx.globalAlpha = vis; ctx.drawImage(layer, 0, e.dy); ctx.restore(); });
}

// ---------- render ----------
let F1 = null, F2 = null;
window.renderAt = (t) => {
  t = Math.max(0, Math.min(10, +t || 0)); const second = t >= 5; const s = second ? t - 5 : t;
  const f = second ? (F2 || (F2 = scene2())) : (F1 || (F1 = scene1()));
  S.floor.visible = false; S.scene.background.set(BG); S.scene.fog.color.set(BG); S.clear(); S.content.add(f.group); S.light(f.light); S.fog(...f.fog);
  (second ? animate2 : animate1)(f, s);
  const img = S.render(); O.base(img);
  labelsAnim(f.labels, s);
  { const c = O.ctx, gr = c.createLinearGradient(0, 880, 0, 930); gr.addColorStop(0, 'rgba(242,239,233,0)'); gr.addColorStop(1, 'rgba(242,239,233,0.96)'); c.fillStyle = gr; c.fillRect(0, 880, 1920, 50); c.fillStyle = 'rgba(242,239,233,0.96)'; c.fillRect(0, 930, 1920, 150); }
  chromeAnim(f.chrome, s); O.band({ ...f.band, caption: ' ' }); captionAnim(f.band, s); O.mark(mark); O.grain();
  // cut at t = 5: quick 0.3 s dip to the table colour (white in the default look)
  const dip = 1 - clamp01(Math.abs(t - 5) / 0.15); if (dip > 0) { const c = O.ctx; c.save(); c.globalAlpha = ease(dip); c.fillStyle = PP ? PAL.paper : '#FFFFFF'; c.fillRect(0, 0, 1920, 1080); c.restore(); }
};
window.READY = true; window.GPU = S.gpu;
