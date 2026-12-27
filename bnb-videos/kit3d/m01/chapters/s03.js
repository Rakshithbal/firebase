// S03 · Plot size and what fits — lead verb STACK (data physicalization), support PRINT (setbacks, one-page sketch, zone map) and
// UNFOLD (the bridge document). Script: scripts/M01/part_1.md § S03. Station 03 sits at env.X; everything is built on `root` in
// station-local coordinates (plot behind the track, road strip between plot and track, prints in front of the track).
// Beats (all on the narrator's word via env.tl):
//   S03_1–3   the plot with orange pegs ("plot size", no numbers) · a ghost house filling the whole plot gets a red cross · it shrinks
//   S03_4–8   setbacks peel in from the front, sides, back (orange prints) · light + air, off the road and the neighbours · the centre
//             lights as the buildable area
//   S03_9–11  STACK: footprint (how much it covers) → floors stack up (total floor area) → height gauge (how tall) · depends on plot
//             size, road, zone (rings + a sample zone map printed in front)
//   S03_12–14 three town stacks of demo blocks (no digits); town B changes over time · "never assume" (red) · teal: check current rules
//   S03_15–19 what fits: upper floors fade; a stair flight drops into every floor · parking path from the gate · sump, septic tank, drain
//             connection · a long red corridor shrinks (teal)
//   S03_20–23 PRINT: the one-page sketch slides out from under the plot, the camera tilts down to read it · teal "before any advance"
//   S03_24–27 a ghost future floor hovers on the stack; footings + columns glow orange · teal: confirm with your engineer
//   S03_28    bridge: a blank sample title document stands up beside the plot (UNFOLD) — who owns it?
// After its window the station keeps its settled model (plot, calm setbacks, the stack, town stacks, the sketch, the document);
// labels, rings, the ghost future floor and the mistakes are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, FONT, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const W3 = (x, y, z) => V(X + x, y, z);                     // station-local → world (for projections in draw)
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const glass = (o) => new THREE.MeshStandardMaterial({ color: '#DCE6F3', roughness: 0.5, metalness: 0, transparent: true, opacity: o, depthWrite: false });
  const timberMat = std(PP.timber, 0.8), roadMat = std('#3A414C', 0.95), calmMat = std(PP.ink, 0.6), lidMat = std(PP.water, 0.35);
  const land = (u, drop = 0.9, settle = 0.02) => { u = clamp01(u); const l = 0.82; return u < l ? drop * (1 - easeOut(u / l)) : -settle * Math.sin(Math.PI * (u - l) / (1 - l)); };
  const setOp = (o, a) => { o.visible = a > 0.003; o.traverse((m) => { if (m.material) m.material.opacity = a; }); };
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); };
  const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };

  // ---------- layout (station-local) ----------
  const TY = 0.18;                                             // grass top
  const PX0 = -2.3, PX1 = 2.3, PZ0 = -6.8, PZ1 = -1.6;         // the plot (front faces the road / track)
  const BX0 = -1.75, BX1 = 1.75, BZ0 = -6.2, BZ1 = -2.7;       // buildable area (inside the setbacks) — proportions only, no sizes
  const FX0 = -1.55, FX1 = 1.55, FZ0 = -6.0, FZ1 = -2.9;       // footprint (how much it covers)
  const NF = 3, FH = 0.9, GAP = 0.04, PLT = 0.08;              // demo floors of the stack
  const fy = (i) => TY + 0.02 + i * (FH + GAP);
  const TOP = fy(NF) - GAP;
  const TOWN = [6.3, 7.7, 9.1], TZ = -3.3;

  // plot tile, pegs, road, neighbours, gate posts
  const plot = new THREE.Group(); root.add(plot);
  plot.add(span(PX0 - 0.15, PX1 + 0.15, 0, 0.14, PZ0 - 0.15, PZ1 + 0.15, MAT.soilSide, 0.03), span(PX0, PX1, 0.14, TY, PZ0, PZ1, MAT.grass, 0.02));
  const pegs = (mat) => { const g = new THREE.Group(); [[PX0, PZ0], [PX1, PZ0], [PX1, PZ1], [PX0, PZ1]].forEach(([x, z]) => g.add(block(0.08, 0.46, 0.08, mat, { r: 0.012, at: V(x, TY + 0.23, z) }))); return g; };
  const pegsT = pegs(timberMat), pegsO = pegs(M.orange); plot.add(pegsT, pegsO);
  const road = new THREE.Group(); root.add(road);
  road.add(span(-5.4, 5.4, 0, 0.03, -1.34, -0.62, roadMat, 0.01));
  for (let i = 0; i < 9; i++) road.add(printLine(-5.0 + i * 1.2, -0.98, -4.45 + i * 1.2, -0.98, 0.05, PAL.ink, 0.55, 0.034));
  const nbL = span(-4.7, -2.8, 0, 1.25, -6.5, -2.3, std(PP.concrete, 0.9), 0.03), nbR = span(2.8, 4.6, 0, 0.95, -6.3, -2.5, std(PP.concrete, 0.9), 0.03); root.add(nbL, nbR);
  const gate = new THREE.Group(); gate.add(span(0.78, 0.92, TY, TY + 0.5, PZ1 - 0.07, PZ1 + 0.07, MAT.concrete, 0.01), span(1.88, 2.02, TY, TY + 0.5, PZ1 - 0.07, PZ1 + 0.07, MAT.concrete, 0.01)); plot.add(gate);

  // ghost "house = plot" (the wrong assumption), shrinks to the buildable area
  const ghostMat = glass(0.3); const ghost = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), ghostMat); root.add(ghost);
  const ghostEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: PP.ink, transparent: true, opacity: 0.6 })); ghost.add(ghostEdge);

  // setbacks: hatched strips printed on the grass (hot = orange while they are the idea, calm = label blue after)
  const hatch = (hex, fillA, lineA) => (x, w, h) => { x.fillStyle = hexA(hex, fillA); x.fillRect(0, 0, w, h); x.strokeStyle = hexA(hex, lineA); x.lineWidth = 3;
    for (let k = -h; k < w + h; k += 22) { x.beginPath(); x.moveTo(k, h); x.lineTo(k + h, 0); x.stroke(); } x.lineWidth = 5; x.strokeRect(2, 2, w - 4, h - 4); };
  const SB = [ // [name, x0, x1, z0, z1, axis it grows along, sign (from the boundary inward)]
    ['front', PX0, PX1, BZ1, PZ1, 'z', -1], ['left', PX0, BX0, BZ0, BZ1, 'x', 1], ['right', BX1, PX1, BZ0, BZ1, 'x', -1], ['back', PX0, PX1, PZ0, BZ0, 'z', 1]];
  const strips = SB.map(([n, x0, x1, z0, z1, ax, sg]) => { const w = x1 - x0, d = z1 - z0;
    const hot = printPlane(w, d, hatch(PP.orange, 0.28, 0.75), { px: 90, y: TY + 0.006 }), calm = printPlane(w, d, hatch(PP.label, 0.10, 0.35), { px: 90, y: TY + 0.004 });
    [hot, calm].forEach((p) => { p.position.set((x0 + x1) / 2, p.position.y, (z0 + z1) / 2); root.add(p); });
    return { n, x0, x1, z0, z1, ax, sg, w, d, hot, calm }; });
  const growStrip = (s, p, u) => { u = Math.max(0.001, u); if (s.ax === 'z') { p.scale.set(1, u, 1); const edge = s.sg < 0 ? s.z1 : s.z0; p.position.z = edge + s.sg * (s.d * u) / 2; }
    else { p.scale.set(u, 1, 1); const edge = s.sg > 0 ? s.x0 : s.x1; p.position.x = edge + s.sg * (s.w * u) / 2; } };
  // buildable area: dashed outline + soft fill
  const area = (hex, fillA) => (x, w, h) => { x.fillStyle = hexA(hex, fillA); x.fillRect(0, 0, w, h); x.strokeStyle = hexA(hex, 0.95); x.lineWidth = 6; x.setLineDash([26, 16]); x.strokeRect(4, 4, w - 8, h - 8); };
  const buildHot = printPlane(BX1 - BX0, BZ1 - BZ0, area(PP.orange, 0.22), { px: 90, y: TY + 0.008 }), buildCalm = printPlane(BX1 - BX0, BZ1 - BZ0, area(PP.label, 0.06), { px: 90, y: TY + 0.007 });
  [buildHot, buildCalm].forEach((p) => { p.position.set((BX0 + BX1) / 2, p.position.y, (BZ0 + BZ1) / 2); root.add(p); });
  // footprint (how much it covers)
  const cover = printPlane(FX1 - FX0, FZ1 - FZ0, (x, w, h) => { x.fillStyle = hexA(PP.orange, 0.55); x.fillRect(0, 0, w, h); x.strokeStyle = hexA(PP.orange, 1); x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }, { px: 90, y: TY + 0.011 });
  cover.position.set((FX0 + FX1) / 2, cover.position.y, (FZ0 + FZ1) / 2); root.add(cover);

  // STACK: demo floors (plate + glass volume + edges), each its own materials so they can fade / glow
  const floors = []; for (let i = 0; i < NF; i++) { const g = new THREE.Group(); root.add(g);
    const pm = MAT.slab.clone(); pm.transparent = true; const plate = span(FX0, FX1, 0, PLT, FZ0, FZ1, pm, 0.02); g.add(plate);
    const vm = glass(0.24), h = FH - PLT - 0.02; const vol = new THREE.Mesh(new THREE.BoxGeometry(FX1 - FX0 - 0.04, h, FZ1 - FZ0 - 0.04), vm); vol.position.set((FX0 + FX1) / 2, PLT + 0.01 + h / 2, (FZ0 + FZ1) / 2); g.add(vol);
    const em = new THREE.LineBasicMaterial({ color: PP.ink, transparent: true, opacity: 0.5 }); const edge = new THREE.LineSegments(new THREE.EdgesGeometry(vol.geometry), em); edge.position.copy(vol.position); g.add(edge);
    // a stair flight in every floor (5 steps), dropped in on "staircase … every floor"
    const stair = new THREE.Group(); const steps = []; for (let k = 0; k < 5; k++) { const sh = (k + 1) * 0.16; const s = block(0.45, sh, 0.2, MAT.concrete, { r: 0.01, at: V(1.07, PLT + sh / 2, -5.05 - k * 0.2) }); stair.add(s); steps.push(s); } g.add(stair);
    floors.push({ g, plate, pm, vol, vm, edge, em, stair, steps }); }
  // room lines + corridor printed on the ground-floor plate
  const GY = fy(0) + PLT + 0.004;
  const rooms = new THREE.Group(); [[FX0 + 0.1, -4.15, FX1 - 0.1, -4.15], [FX0 + 0.1, -4.65, FX1 - 0.1, -4.65], [-0.2, FZ1 - 0.1, -0.2, -4.15], [0.5, -4.65, 0.5, FZ0 + 0.1]]
    .forEach(([a, b, c, d]) => rooms.add(printLine(a, b, c, d, 0.035, PP.label, 0.999, GY))); root.add(rooms);
  const corrRed = printLine(-1.35, -4.4, 1.35, -4.4, 0.36, PAL.red, 0.999, GY + 0.002), corrTeal = printLine(-1.35, -4.4, -0.45, -4.4, 0.36, '#2BB3A8', 0.999, GY + 0.003); root.add(corrRed, corrTeal);
  // height gauge (how tall): bar + end ticks at the front-right corner
  const gauge = new THREE.Group(); gauge.position.set(FX1 + 0.42, 0, FZ1 + 0.05); root.add(gauge);
  const gBar = block(0.05, TOP - TY, 0.05, M.orange, { r: 0.01, at: V(0, TY + (TOP - TY) / 2, 0) }); const gT1 = block(0.3, 0.04, 0.05, M.orange, { r: 0.01, at: V(0, TY + 0.02, 0) }), gT2 = block(0.3, 0.04, 0.05, M.orange, { r: 0.01, at: V(0, TOP, 0) });
  gauge.add(gBar, gT1, gT2);
  // columns + footing pads (glow orange on "foundation and columns")
  const CXs = [-1.45, 0, 1.45], CZs = [-3.0, -5.9]; const colMat = MAT.concrete;
  const cols = [], foots = []; CXs.forEach((x) => CZs.forEach((z) => { const f = span(x - 0.2, x + 0.2, TY, TY + 0.03, z - 0.2, z + 0.2, colMat, 0.008); root.add(f); foots.push(f);
    const c = span(x - 0.06, x + 0.06, TY + 0.03, TOP, z - 0.06, z + 0.06, colMat, 0.01); root.add(c); cols.push(c); }));
  // ghost future floor (dashed outline) hovering above the stack
  const fut = new THREE.Group(); root.add(fut);
  { const h = FH - 0.04, geo = new THREE.BoxGeometry(FX1 - FX0, h, FZ1 - FZ0); const v = new THREE.Mesh(geo, glass(0.12)); fut.add(v);
    const ls = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineDashedMaterial({ color: PP.ink, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.9 })); ls.computeLineDistances(); fut.add(ls);
    fut.userData.h = h; }
  // services in the front setback: sump lid, septic tank lid, drain connection to the road
  const sump = block(0.44, 0.05, 0.44, lidMat, { r: 0.01, at: V(-1.45, TY + 0.025, -2.15) });
  const septic = block(0.62, 0.05, 0.42, MAT.concrete, { r: 0.01, at: V(-0.55, TY + 0.025, -2.2) });
  const drain = new THREE.Group(); drain.add(block(0.2, 0.05, 0.2, MAT.concrete, { r: 0.008, at: V(0.2, TY + 0.025, -1.85) }), printLine(-0.24, -2.2, 0.1, -1.85, 0.07, PP.water, 0.999, TY + 0.006), printLine(0.2, -1.75, 0.2, -1.3, 0.07, PP.water, 0.999, 0.04));
  root.add(sump, septic, drain);
  // parking path from the gate to the building face (hot orange, then calm)
  const pathDraw = (hex) => (x, w, h) => { x.strokeStyle = hexA(hex, 0.95); x.lineWidth = 7; x.setLineDash([22, 14]); x.beginPath(); x.moveTo(8, 0); x.lineTo(8, h); x.moveTo(w - 8, 0); x.lineTo(w - 8, h); x.stroke();
    x.setLineDash([]); x.lineWidth = 6; for (let y = h * 0.82; y > 10; y -= h * 0.28) { x.beginPath(); x.moveTo(w * 0.3, y); x.lineTo(w * 0.5, y - 18); x.lineTo(w * 0.7, y); x.stroke(); } };
  const pathHot = printPlane(0.9, PZ1 - FZ1, pathDraw(PP.orange), { px: 120, y: TY + 0.013 }), pathCalm = printPlane(0.9, PZ1 - FZ1, pathDraw(PP.label), { px: 120, y: TY + 0.012 });
  [pathHot, pathCalm].forEach((p) => { p.position.set(1.4, p.position.y, (PZ1 + FZ1) / 2); root.add(p); });

  // town stacks (demo values, no digits): A, B, C; B changes over time (its top two blocks lift off)
  const TH = [4, 6, 3], U = 0.3, UG = 0.03;
  const towns = TOWN.map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, TZ); root.add(g); const bl = [];
    for (let k = 0; k < TH[i]; k++) { const mat = i === 1 && k >= 4 ? std(PP.orange, 0.5, { transparent: true, opacity: 1, emissive: PP.orange, emissiveIntensity: 0.25 }) : MAT.model;
      const b = block(0.8, U, 0.8, mat, { r: 0.03, at: V(0, U / 2 + k * (U + UG), 0) }); g.add(b); bl.push(b); }
    const lb = printText('TOWN ' + 'ABC'[i], { size: 0.26, weight: 600, spacing: 0.14, color: PP.label }); lb.position.set(0, 0.005, 0.85); g.add(lb);
    return { g, bl }; });
  const townCalm = MAT.model;
  // zone map (sample) printed in front of the track
  const zone = printPlane(2.6, 2.0, (x, w, h) => { x.fillStyle = 'rgba(9,26,47,0.55)'; x.fillRect(0, 0, w, h);
    const zs = [[[0, 0], [w * 0.55, 0], [w * 0.42, h * 0.55], [0, h * 0.62]], [[w * 0.55, 0], [w, 0], [w, h * 0.48], [w * 0.42, h * 0.55]], [[0, h * 0.62], [w * 0.42, h * 0.55], [w, h * 0.48], [w, h], [0, h]]];
    zs.forEach((pts, i) => { x.beginPath(); pts.forEach(([a, b], k) => (k ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = hexA(PP.label, [0.16, 0.32, 0.08][i]); x.fill(); x.strokeStyle = hexA(PP.label, 0.85); x.lineWidth = 3; x.stroke(); });
    x.fillStyle = hexA(PP.ink, 0.95); x.fillRect(w * 0.47, h * 0.36, w * 0.07, h * 0.09);
    x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillStyle = hexA(PP.ink, 0.92); x.fillText('ZONE MAP · SAMPLE', w * 0.05, h * 0.93); }, { px: 160, y: 0.008 });
  zone.position.set(5.7, 0.008, 2.6); root.add(zone);

  // the one-page sketch (sample), slides out from under the plot to the front of the track
  const SKW = 4.4, SKH = 3.4, SKZ = 2.65, SKX = 0.2;
  const sk = { px0: 0.2, px1: 0.8, py0: 0.21, py1: 0.76, sl: 0.07, sr: 0.07, sb: 0.06, sf: 0.12 };
  const sketch = printPlane(SKW, SKH, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    const X0 = w * sk.px0, X1 = w * sk.px1, Y0 = h * sk.py0, Y1 = h * sk.py1, bx0 = X0 + w * sk.sl, bx1 = X1 - w * sk.sr, by0 = Y0 + h * sk.sb, by1 = Y1 - h * sk.sf;
    x.save(); x.beginPath(); x.rect(X0, Y0, X1 - X0, Y1 - Y0); x.rect(bx0, by0, bx1 - bx0, by1 - by0); x.clip('evenodd'); x.strokeStyle = ink(0.32); x.lineWidth = 2.5;
    for (let k = -h; k < w + h; k += 18) { x.beginPath(); x.moveTo(k, h); x.lineTo(k + h, 0); x.stroke(); } x.restore();
    x.strokeStyle = ink(0.85); x.lineWidth = 5; x.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
    x.lineWidth = 4; x.setLineDash([18, 12]); x.strokeRect(bx0, by0, bx1 - bx0, by1 - by0); x.setLineDash([]);
    x.fillStyle = ink(0.12); x.fillRect(w * 0.08, Y1 + h * 0.035, w * 0.84, h * 0.07);
    x.fillStyle = ink(0.88); const f = (s, wt = 600) => (x.font = `${wt} ${Math.round(h * s)}px Plex`);
    f(0.068); x.fillText('ONE-PAGE SKETCH', w * 0.05, h * 0.09);
    f(0.05, 500); x.fillText('PLOT', X0 + 8, Y0 - h * 0.018); x.textAlign = 'center'; x.fillText('BUILDABLE AREA', (bx0 + bx1) / 2, (by0 + by1) / 2 - h * 0.02);
    f(0.044, 500); x.fillText('FLOORS ALLOWED: __', (bx0 + bx1) / 2, (by0 + by1) / 2 + h * 0.06); f(0.05, 500); x.fillText('SETBACK', (X0 + X1) / 2, by1 + h * 0.07); x.fillText('ROAD', w / 2, Y1 + h * 0.088);
    x.textAlign = 'left'; f(0.036, 500); x.fillStyle = ink(0.55); x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.95); }, { px: 220, y: 0.014 });
  root.add(sketch);
  const skPt = (u, v) => W3(SKX + (u - 0.5) * SKW, 0.02, SKZ + (v - 0.5) * SKH);   // u → +x, v → +z (canvas top = back)

  // bridge: a blank sample title document stands up beside the plot
  const docDraw = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('TITLE DEED', w * 0.1, h * 0.15);
    for (let i = 0; i < 9; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.25 + i * 0.065), w * (0.8 - (i % 3) * 0.12), h * 0.02); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };
  const doc = unfoldSheet({ w: 1.1, h: 1.45, angle: 0, base: 0.5, draw: docDraw, px: 240 }); doc.position.set(-4.3, 0, 1.4); root.add(doc);

  // ---------- cues ----------
  const T = {
    size: at('S03_1', 'size'), house: at('S03_2', 'house'), shrink: at('S03_3', 'shrinks'),
    front: at('S03_6', 'front'), sides: at('S03_6', 'sides'), back: at('S03_6', 'back'), setb: at('S03_5', 'setbacks'),
    light: at('S03_7', 'light'), road: at('S03_7', 'road'), nb: at('S03_7', "neighbour's"), mid: at('S03_8', 'middle'), area: at('S03_8', 'area'),
    limits: at('S03_9', 'limits'), cover: at('S03_10', 'cover'), floor: at('S03_10', 'floor'), tall: at('S03_10', 'tall'),
    dep: at('S03_11', 'depend'), zPlot: at('S03_11', 'plot'), zRoad: at('S03_11', 'road'), zZone: at('S03_11', 'zone'),
    differ: at('S03_12', 'differ'), towns: at('S03_12', 'towns'), time: at('S03_12', 'time'), assume: at('S03_13', 'assume'), check: at('S03_14', 'check'), exact: at('S03_14', 'exact'),
    fit: at('S03_15', 'fit'), stair: at('S03_16', 'staircase'), every: at('S03_16', 'every'), park: at('S03_17', 'parking'), gate: at('S03_17', 'gate'),
    sump: at('S03_18', 'sump'), septic: at('S03_18', 'septic'), drain: at('S03_18', 'drain'), corr: at('S03_19', 'corridor'), eats: at('S03_19', 'eats'), rooms: at('S03_19', 'rooms'),
    sketch: at('S03_21', 'onepage'), skPlot: at('S03_22', 'plot'), skSet: at('S03_22', 'setbacks'), skBuild: at('S03_22', 'buildable'), skFloors: at('S03_22', 'floors'), advance: at('S03_23', 'advance'),
    ahead: at('S03_24'), fFloor: at('S03_25', 'floor'), rental: at('S03_25', 'rental'), now: at('S03_25', 'now'), found: at('S03_26', 'foundation'), colsW: at('S03_26', 'columns'),
    confirm: at('S03_27', 'confirm'), bridge: at('S03_28'), seller: at('S03_28', 'seller'), owns: at('S03_28', 'owns'),
  };
  const flrT = [T.floor, T.floor + 0.6, T.floor + 1.2];

  function update(t) {
    const on = t >= from;
    root.visible = on;
    if (!on) return;
    // plot fades up as the camera arrives
    { const u = Math.max(0.001, easeOut(prog(t, from, 0.5))); plot.scale.set(1, u, 1); }
    pegsO.visible = t < T.shrink; pegsT.visible = !pegsO.visible;
    // ghost house = whole plot, shrinks to the buildable area, then fades as the setbacks arrive
    { const a = vis(t, T.house - 0.15, T.front, 0.4, 0.5); ghost.visible = a > 0.01; ghostMat.opacity = 0.3 * a; ghostEdge.material.opacity = 0.65 * a;
      const k = ease(prog(t, T.shrink - 0.1, 1.1)); const x0 = lerp(PX0 + 0.03, BX0, k), x1 = lerp(PX1 - 0.03, BX1, k), z0 = lerp(PZ0 + 0.03, BZ0, k), z1 = lerp(PZ1 - 0.03, BZ1, k);
      ghost.scale.set(x1 - x0, 0.9, z1 - z0); ghost.position.set((x0 + x1) / 2, TY + 0.46, (z0 + z1) / 2); }
    // setbacks peel in on their words; orange until "middle"
    strips.forEach((s) => { const t0 = s.n === 'front' ? T.front : s.n === 'back' ? T.back : T.sides; const u = ease(prog(t, t0 - 0.15, 0.8));
      const hot = 1 - ease(prog(t, T.mid - 0.1, 0.6)); growStrip(s, s.hot, u); growStrip(s, s.calm, u); setOp(s.hot, u > 0.002 ? hot : 0); setOp(s.calm, u > 0.002 ? 0.999 * (1 - hot * 0.85) : 0); });
    { const u = ease(prog(t, T.mid - 0.1, 0.7)), hot = 1 - ease(prog(t, T.cover - 0.6, 0.6)); setOp(buildHot, u * hot); setOp(buildCalm, u * 0.999); }
    setOp(cover, ease(prog(t, T.cover - 0.15, 0.5)) * (1 - ease(prog(t, T.floor + 0.2, 0.6))));
    // floors stack up (orange plates while "total floor area" is the idea); upper floors fade while we look inside
    const peek = vis(t, T.fit - 0.4, at('S03_21'), 0.9, 0.9);
    const hotF = t >= T.floor && t < T.tall;
    floors.forEach((F, i) => { const u = prog(t, flrT[i], 0.55); F.g.visible = u > 0; if (!F.g.visible) return; F.g.position.y = fy(i) + land(u, 1.1, 0.02);
      F.plate.material = hotF ? M.orange : F.pm; const up = i > 0 ? peek : peek * 0.75;
      F.pm.opacity = i > 0 ? 1 - 0.85 * peek : 1; F.pm.depthWrite = F.pm.opacity > 0.9; F.vm.opacity = 0.24 * (1 - 0.8 * up); F.em.opacity = 0.5 * (1 - 0.75 * up);
      // stair flight: ground floor on "staircase", the floors above on "every floor"; orange until "parking"
      const st = i === 0 ? T.stair : T.every + (i - 1) * 0.35; const su = prog(t, st - 0.1, 0.5); F.stair.visible = su > 0; F.stair.position.y = land(su, 0.7, 0.015);
      const sm = t < T.park ? M.orange : MAT.concrete; F.steps.forEach((s) => (s.material = sm)); });
    rooms.visible = peek > 0.05; rooms.children.forEach((m) => (m.material.opacity = 0.999 * peek));
    { const r = vis(t, T.corr - 0.1, at('S03_21'), 0.4, 0.6), k = ease(prog(t, T.rooms, 0.8)); corrRed.visible = r * (1 - k) > 0.01; corrRed.material.opacity = 0.999 * r * (1 - k);
      corrRed.scale.x = Math.max(0.001, lerp(1, 0.34, k)); corrRed.position.x = lerp(0, -0.9, k); corrTeal.visible = r * k > 0.01; corrTeal.material.opacity = 0.999 * r * k; }
    // height gauge: rises on "tall", orange until S03_11, then calm chalk; gone before the "what fits" close-up
    { const u = ease(prog(t, T.tall - 0.1, 0.7)), a = 1 - ease(prog(t, T.fit - 0.5, 0.5)); gauge.visible = u > 0.01 && a > 0.01; gauge.scale.set(1, Math.max(0.001, u * a), 1);
      const m = t < at('S03_11') ? M.orange : calmMat; [gBar, gT1, gT2].forEach((o) => (o.material = m)); }
    // columns + footings: calm once the stack stands; orange on "foundation" / "columns" until the bridge
    { const show = t >= flrT[NF - 1] + 0.4; const fm = t >= T.found && t < T.bridge ? M.orange : colMat, cm = t >= T.colsW && t < T.bridge ? M.orange : colMat;
      foots.forEach((o) => { o.visible = show; o.material = fm; }); cols.forEach((o) => { o.visible = show; o.material = cm; }); }
    // ghost future floor hovers above the stack (gone at the end of the window)
    { const a = vis(t, T.fFloor - 0.2, to - 0.2, 0.6, 0.5); setOp(fut, a); fut.children[0].material.opacity = 0.12 * a; fut.children[1].material.opacity = 0.9 * a;
      fut.position.set((FX0 + FX1) / 2, TOP + 0.3 + fut.userData.h / 2 + 0.06 * Math.sin((t - T.fFloor) * 1.6) + 0.6 * (1 - ease(prog(t, T.fFloor - 0.2, 0.9))), (FZ0 + FZ1) / 2); }
    // services
    [[sump, T.sump], [septic, T.septic], [drain, T.drain]].forEach(([o, t0]) => { const u = prog(t, t0 - 0.1, 0.45); o.visible = u > 0; if (!o.userData.y0) o.userData.y0 = o.position.y; o.position.y = o.userData.y0 + land(u, 0.5, 0.01); });
    { const u = ease(prog(t, T.park - 0.1, 0.7)), hot = 1 - ease(prog(t, T.sump - 0.3, 0.5)); [pathHot, pathCalm].forEach((p) => { p.scale.set(1, Math.max(0.001, u), 1); p.position.z = PZ1 - ((PZ1 - FZ1) * Math.max(0.001, u)) / 2; });
      setOp(pathHot, u > 0.002 ? hot : 0); setOp(pathCalm, u > 0.002 ? 0.999 * (1 - hot) : 0); }
    // town stacks rise on "differ … towns"; B's top two blocks lift off on "time"
    towns.forEach((Tn, i) => { const t0 = [T.differ, T.differ + 0.45, T.towns][i] - 0.1; Tn.g.visible = t >= t0;
      Tn.bl.forEach((b, k) => { if (!b.userData.y0) b.userData.y0 = U / 2 + k * (U + UG); const u = prog(t, t0 + k * 0.07, 0.4); b.visible = u > 0; let y = b.userData.y0 + land(u, 0.8, 0.015);
        if (i === 1 && k >= 4) { const lu = ease(prog(t, T.time - 0.1 + (k - 4) * 0.12, 1.0)); y += 1.1 * lu; b.material.opacity = 1 - lu; b.visible = b.visible && lu < 0.995; b.material.depthWrite = lu < 0.5;
          b.material.color.set(t >= T.time - 0.1 ? PP.orange : townCalm.color); b.material.emissiveIntensity = t >= T.time - 0.1 ? 0.25 : 0; }
        b.position.y = y; }); });
    setOp(zone, ease(prog(t, T.zZone - 0.3, 0.6)) * (1 - ease(prog(t, at('S03_15') - 0.5, 0.8))) * 0.999);
    // the sketch slides out from under the plot
    { const u = ease(prog(t, T.sketch - 0.1, 1.3)) * (1 - ease(prog(t, T.ahead - 0.2, 1.3))); sketch.visible = t >= T.sketch - 0.1 && u > 0.001; sketch.position.set(SKX, 0.014, lerp(-4.2, SKZ, u)); }
    // bridge document stands up
    { const g = ease(prog(t, T.bridge - 0.1, 0.45)); doc.visible = g > 0.001; doc.scale.setScalar(Math.max(0.001, g)); setAngle(doc, 80 * ease(prog(t, T.seller - 0.3, 0.9))); }
  }

  // ---------- 2D: labels ≥ 24 px on cue (leader line + dot from env.leader, bigger mono text drawn here) ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const ctx = env.ctx;
    const lab = (p, d, text, o = {}, a = 1) => { if (a <= 0.003) return; const q = Array.isArray(p) ? p : env.proj(p); const e = Array.isArray(d) ? d : [q[0] + (d.dx || 0), q[1] + (d.dy || 0)];
      const side = o.side ?? (e[0] >= q[0] ? 1 : -1); const color = o.color || COL.label; env.leader(q, e, '', { side, color }, a);
      const x = e[0] + side * 36, y = e[1] + 8 * (1 - a) + 0.5, al = side > 0 ? 'left' : 'right';
      env.txt(text, x, y, { f: `600 24px ${FONT.mono}`, spacing: 1.6, align: al, base: 'middle', color, alpha: a, shadow: 6 });
      if (o.sub) env.txt(o.sub, x, y + 30, { f: `500 19px ${FONT.mono}`, spacing: 1.4, align: al, base: 'middle', color: 'rgba(238,243,250,0.78)', alpha: a, shadow: 6 }); };
    const end = (t1) => 1 - ease(prog(t, t1 - 0.3, 0.3));
    // plot size (orange pegs) · the wrong assumption (red)
    lab(W3(PX0, TY + 0.46, PZ1), { dx: -60, dy: -150 }, 'PLOT SIZE', { color: COL.orange, sub: 'EVERYONE QUOTES IT' }, vis(t, T.size + 0.1, T.shrink, 0.3, 0.35));
    { const a = vis(t, T.house + 0.15, T.shrink + 0.9, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(0, TY + 0.95, -4.2)); env.cross(q[0], q[1], 22, a * ease(prog(t, T.house + 0.2, 0.4)), COL.red, 5);
      lab(q, { dx: 90, dy: -90 }, 'PLOT ≠ HOUSE', { color: COL.red, sub: 'NOT THE SIZE OF YOUR HOUSE' }, a); } }
    // setbacks
    const sbEnd = T.mid + 0.2;
    lab(W3(0.6, TY, (BZ1 + PZ1) / 2 + 0.2), { dx: -160, dy: 120 }, 'FRONT SETBACK', { side: -1 }, vis(t, T.front + 0.35, sbEnd, 0.3, 0.35));
    lab(W3((PX1 + BX1) / 2, TY, -4.6), { dx: 40, dy: -200 }, 'SIDE SETBACKS', { side: 1 }, vis(t, T.sides + 0.35, sbEnd, 0.3, 0.35));
    lab(W3(-0.6, TY, (PZ0 + BZ0) / 2), { dx: -40, dy: -110 }, 'BACK SETBACK', { side: 1 }, vis(t, T.back + 0.35, sbEnd, 0.3, 0.35));
    lab(W3(0.8, TY, (PZ0 + BZ0) / 2), { dx: 0, dy: -190 }, 'LIGHT + AIR', { side: 1 }, vis(t, T.light, T.mid, 0.3, 0.35));
    lab(W3(3.4, 0.04, -0.98), { dx: 20, dy: 110 }, 'OFF THE ROAD', { side: 1 }, vis(t, T.road, T.mid + 0.3, 0.3, 0.35));
    lab(W3(3.7, 0.95, -4.4), { dx: 20, dy: -200 }, 'OFF THE NEIGHBOURS', { side: 1 }, vis(t, T.nb, T.mid + 0.3, 0.3, 0.35));
    lab(W3(-0.9, TY + 0.01, -3.2), { dx: -60, dy: -170 }, 'BUILDABLE AREA', { color: COL.orange, side: -1, sub: 'WHAT YOU CAN BUILD ON' }, vis(t, T.area, T.cover, 0.3, 0.35));
    // the three limits (STACK)
    const limEnd = at('S03_12');
    lab(W3(FX0, TY + 0.02, FZ1), { dx: -70, dy: 90 }, 'HOW MUCH IT COVERS', { side: -1 }, vis(t, T.cover + 0.2, limEnd, 0.3, 0.35));
    lab(W3(FX0, fy(1) + 0.4, FZ1), { dx: -90, dy: -60 }, 'TOTAL FLOOR AREA', { side: -1, sub: 'ACROSS ALL FLOORS · DEMO' }, vis(t, T.floor + 0.3, limEnd, 0.3, 0.35));
    lab(W3(FX1 + 0.42, TOP, FZ1 + 0.05), { dx: 80, dy: -70 }, 'HOW TALL', { side: 1 }, vis(t, T.tall + 0.4, limEnd, 0.3, 0.35));
    // depends on: plot size · road · zone (rings on each word)
    { const pts = [[T.zPlot, W3(PX0, TY + 0.46, PZ1), 'PLOT SIZE', { dx: -50, dy: -120 }, -1], [T.zRoad, W3(-2.0, 0.04, -0.98), 'ROAD IN FRONT', { dx: -40, dy: 50 }, -1], [T.zZone, W3(5.7, 0.01, 2.0), 'ZONE', { dx: 60, dy: -110 }, 1]];
      pts.forEach(([t0, p, s, d, side]) => { env.ring(p, t, t0, COL.orange, 10, 80); lab(p, d, s, { side }, vis(t, t0 + 0.15, limEnd, 0.3, 0.35)); });
      env.chip('DEPENDS ON: PLOT · ROAD · ZONE', 1220, 200, { a: vis(t, T.dep, limEnd, 0.3, 0.35), size: 20 }); }
    // towns differ, change over time · never assume (red) · check (teal)
    env.chip('DEMO VALUES · NO DIGITS', 1180, 200, { a: vis(t, T.differ + 0.3, T.check, 0.3, 0.35), size: 20 });
    lab(W3(TOWN[1], 4 * (U + UG) + 0.3, TZ), { dx: 90, dy: -90 }, 'CHANGES OVER TIME', { side: 1 }, vis(t, T.time + 0.2, T.check, 0.3, 0.35));
    { const a = vis(t, T.assume - 0.1, T.check + 0.2, 0.3, 0.35); if (a > 0) { const q = env.proj(W3(TOWN[2], 1.3, TZ)); env.chip('NEVER ASSUME', q[0] + 60, q[1] - 40, { kind: 'red', a, size: 22 }); env.cross(q[0], q[1], 20, a, COL.red, 5); } }
    { const a = vis(t, T.check - 0.1, at('S03_15'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3(0.4, TOP + 0.2, -4.4)); env.tick(q[0], q[1], 22, ease(prog(t, T.exact, 0.45)) * a, COL.teal, 5);
      lab(q, { dx: 120, dy: -90 }, 'CHECK THE CURRENT RULES', { color: COL.teal, side: 1, sub: 'LOCAL AUTHORITY OR ENGINEER · YOUR EXACT PLOT' }, a); } }
    // what fits
    const fitEnd = at('S03_21');
    lab(W3(1.07, fy(2) + 0.6, -5.4), { dx: 110, dy: -100 }, 'STAIRCASE', { side: 1, sub: 'A FIXED PIECE OF EVERY FLOOR' }, vis(t, T.stair + 0.3, T.park + 0.6, 0.3, 0.35));
    lab(W3(1.4, TY, -2.0), { dx: 150, dy: 60 }, 'PARKING PATH', { side: 1, sub: 'CLEAR FROM THE GATE' }, vis(t, T.park + 0.3, T.sump + 0.4, 0.3, 0.35));
    [[T.sump, W3(-1.45, TY + 0.05, -2.15), 'SUMP', { dx: -90, dy: 110 }, -1], [T.septic, W3(-0.55, TY + 0.05, -2.2), 'SEPTIC TANK', { dx: 40, dy: 150 }, 1], [T.drain, W3(0.2, 0.05, -1.4), 'DRAIN CONNECTION', { dx: 160, dy: 60 }, 1]]
      .forEach(([t0, p, s, d, side]) => { env.ring(p, t, t0, COL.orange, 8, 60); lab(p, d, s, { side }, vis(t, t0 + 0.2, T.corr, 0.3, 0.35)); });
    { const r = vis(t, T.corr + 0.2, fitEnd, 0.3, 0.4), k = ease(prog(t, T.rooms + 0.2, 0.6)); const q = env.proj(W3(0, GY, -4.4));
      env.cross(q[0], q[1], 18, r * (1 - k) * ease(prog(t, T.eats, 0.4)), COL.red, 5);
      lab(q, { dx: 420, dy: 200 }, 'LONG CORRIDOR', { color: COL.red, side: 1, sub: 'EATS INTO YOUR ROOMS' }, r * (1 - k));
      lab(env.proj(W3(-0.9, GY, -4.4)), { dx: 480, dy: 200 }, 'SHORTER CORRIDOR', { color: COL.teal, side: 1, sub: 'MORE ROOM FOR ROOMS' }, r * k); }
    // the one-page sketch
    { const skEnd = T.ahead; const a0 = vis(t, T.sketch + 0.9, skEnd, 0.3, 0.4);
      env.ring(skPt(0.5, 0.45), t, T.sketch + 1.1, COL.orange, 20, 160);
      lab(skPt(0.06, 0.12), { dx: 0, dy: -70 }, 'ONE-PAGE SKETCH', { color: COL.orange, side: -1, sub: 'FROM YOUR ENGINEER' }, a0);
      const L = [[T.skPlot, skPt(sk.px0, 0.32), 'PLOT', { dx: -90, dy: 0 }, -1], [T.skSet, skPt(0.72, sk.py1 - sk.sf / 2), 'SETBACKS', { dx: 130, dy: 100 }, 1],
        [T.skBuild, skPt(0.66, 0.42), 'BUILDABLE AREA', { dx: 200, dy: -40 }, 1], [T.skFloors, skPt(0.62, 0.52), 'FLOORS ALLOWED', { dx: 290, dy: 20 }, 1]];
      L.forEach(([t0, p, s, d, side]) => lab(p, d, s, { side }, vis(t, t0 + 0.1, skEnd, 0.3, 0.35)));
      const a = vis(t, T.advance - 0.2, skEnd + 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(skPt(0.86, 0.12)); env.tick(q[0], q[1], 22, ease(prog(t, T.advance, 0.45)) * a, COL.teal, 5);
        env.chip('BEFORE ANY ROOM LAYOUT OR ADVANCE', q[0] - 20, q[1] - 56, { kind: 'teal', a, size: 20, align: 'right' }); } }
    // future floor · designed for it from the start · confirm with your engineer
    { const fa = vis(t, T.fFloor + 0.4, T.bridge, 0.3, 0.4); const p = W3(FX1, TOP + 0.75, FZ1);
      lab(p, { dx: 110, dy: -80 }, 'A FLOOR LATER?', { side: 1, sub: t >= T.rental ? 'OR A RENTAL UNIT · SAY SO NOW' : ' ' }, fa);
      lab(W3(FX0, TY + 0.9, FZ1), { dx: -80, dy: 90 }, 'FOUNDATION + COLUMNS', { color: COL.orange, side: -1, sub: 'DESIGNED FOR IT FROM THE START' }, vis(t, T.found + 0.2, T.bridge, 0.3, 0.4));
      const ca = vis(t, T.confirm - 0.1, T.bridge + 0.4, 0.3, 0.4); if (ca > 0) { const q = env.proj(W3(0, TOP + 0.05, -4.4)); env.tick(q[0], q[1], 22, ease(prog(t, T.confirm, 0.45)) * ca, COL.teal, 5);
        lab(q, { dx: 150, dy: -190 }, 'CONFIRM WITH YOUR ENGINEER', { color: COL.teal, side: 1 }, ca); } }
    // bridge: who owns the plot?
    { const a = vis(t, T.owns - 0.1, to, 0.3, 0.35) * end(to); if (a > 0) { const p = sheetPoint(doc, 0.5, 1.0, 0.03); env.ring(p, t, T.owns - 0.1, COL.orange, 10, 80);
      lab(p, { dx: 90, dy: -110 }, 'WHO OWNS THE PLOT?', { color: COL.orange, side: 1, sub: 'BEFORE YOU DESIGN ANYTHING' }, a); } }
  }

  return {
    from, to, update, draw,
    verbs: ['STACK', 'PRINT', 'UNFOLD'],
    keys: [
      K(from, 3, { dx: 0.3, fy: 0.4, fz: -3.4, yaw: -26, pitch: 34, dist: 25, tx: 1180, ty: 600 }),
      K(T.house, 3, { dx: 0.3, fy: 0.4, fz: -3.5, yaw: -26, pitch: 35, dist: 23.5, tx: 1180, ty: 600 }),
      K(at('S03_4'), 3, { dx: 0.2, fy: 0.2, fz: -3.8, yaw: -24, pitch: 44, dist: 21, tx: 1180, ty: 590 }),
      K(T.mid, 3, { dx: 0.2, fy: 0.2, fz: -3.8, yaw: -24, pitch: 45, dist: 20, tx: 1180, ty: 590 }),
      K(T.limits, 3, { dx: 0.5, fy: 1.2, fz: -3.6, yaw: -27, pitch: 29, dist: 23, tx: 1190, ty: 620 }),
      K(T.tall, 3, { dx: 0.5, fy: 1.3, fz: -3.6, yaw: -27, pitch: 28, dist: 22, tx: 1190, ty: 620 }),
      K(T.dep, 3, { dx: 2.4, fy: 0.6, fz: -1.4, yaw: -22, pitch: 36, dist: 33, tx: 1200, ty: 590 }),
      K(at('S03_12'), 3, { dx: 7.6, fy: 0.9, fz: -2.6, yaw: -26, pitch: 28, dist: 17, tx: 1190, ty: 640 }),
      K(T.assume + 0.6, 3, { dx: 7.6, fy: 0.9, fz: -2.6, yaw: -26, pitch: 28, dist: 16.4, tx: 1190, ty: 640 }),
      K(at('S03_14'), 3, { dx: 0.8, fy: 0.9, fz: -3.6, yaw: -25, pitch: 32, dist: 25, tx: 1180, ty: 620 }),
      K(T.fit, 3, { dx: 0.2, fy: 0.5, fz: -3.8, yaw: -24, pitch: 44, dist: 20, tx: 1180, ty: 610 }),
      K(T.park, 3, { dx: 0.5, fy: 0.3, fz: -3.2, yaw: -24, pitch: 46, dist: 18.5, tx: 1180, ty: 600 }),
      K(T.sump - 0.3, 3, { dx: 0.5, fy: 0.3, fz: -3.2, yaw: -24, pitch: 46, dist: 18.5, tx: 1180, ty: 500 }),
      K(at('S03_19'), 3, { dx: 0.0, fy: 0.4, fz: -4.1, yaw: -20, pitch: 54, dist: 17, tx: 1180, ty: 600 }),
      K(T.sketch, 3, { dx: 0.4, fy: 0.0, fz: 2.3, yaw: -16, pitch: 60, dist: 16.5, tx: 1190, ty: 570 }),
      K(T.advance, 3, { dx: 0.4, fy: 0.0, fz: 2.4, yaw: -16, pitch: 61, dist: 16.0, tx: 1190, ty: 570 }),
      K(T.ahead, 3, { dx: 0.3, fy: 2.0, fz: -4.0, yaw: -26, pitch: 25, dist: 25, tx: 1190, ty: 640 }),
      K(T.found, 3, { dx: 0.3, fy: 1.9, fz: -4.0, yaw: -26, pitch: 25, dist: 23.5, tx: 1190, ty: 640 }),
      K(T.bridge, 3, { dx: -1.4, fy: 0.8, fz: -1.6, yaw: -24, pitch: 29, dist: 25, tx: 1190, ty: 610 }),
      K(Math.max(T.bridge + 1.3, to - 0.2), 3, { dx: -1.5, fy: 0.8, fz: -1.4, yaw: -24, pitch: 29, dist: 24, tx: 1190, ty: 610 }),
    ],
    heads: [
      [from, 'Everyone quotes the *plot*.'],
      [at('S03_2'), "Your plot isn't your *house*.", 'Before you plan a single room, the plot shrinks.'],
      [at('S03_4'), 'Open space, called *setbacks*.', 'Usually at the front, often at the sides and back too.'],
      [at('S03_8'), "What's left is *buildable*.", 'The area you can actually build on.'],
      [at('S03_9'), 'Limits on the *total*.', 'How much it covers, total floor area, how tall.'],
      [at('S03_11'), 'It *depends* on your plot.', 'Plot size, the road in front, the zone.'],
      [at('S03_12'), 'Rules differ. Never *assume*.', 'They differ between towns and change over time.'],
      [at('S03_14'), 'Check your exact *plot*.', 'Ask your local authority, or have your engineer check the current rules.'],
      [at('S03_15'), 'What has to *fit*.', 'Staircase, parking, sump or septic tank, corridors.'],
      [at('S03_21'), 'Ask for a one-page *sketch*.', 'Plot, setbacks, buildable area, floors allowed. Before any room layout or advance.'],
      [at('S03_24'), 'Think *ahead*.', 'A floor later, or a rental unit? Say so now.'],
      [at('S03_26'), 'Designed for it from the *start*.', 'Foundation and columns. Confirm with your engineer.'],
      [at('S03_28'), 'First, who *owns* it?', 'Before you design anything, be sure the seller owns the plot.'],
    ],
    figs: [
      [from, 'Station 03 · the plot and its setbacks · not to scale'],
      [at('S03_9'), 'Coverage, floor area and height · demo values · not to scale'],
      [at('S03_12'), 'Rules by town · demo values, no digits'],
      [at('S03_15'), 'What has to fit inside · not to scale'],
      [at('S03_21'), 'The one-page sketch · sample'],
      [at('S03_24'), 'A future floor, designed in from the start · not to scale'],
    ],
    notes: [
      [at('S03_5'), at('S03_9'), '[SET BY YOUR LOCAL AUTHORITY]'],
      [at('S03_10'), at('S03_15'), '[CONFIRM WITH YOUR LOCAL AUTHORITY / ARCHITECT]'],
      [at('S03_25'), at('S03_28') + 0.5, '[CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['setbacks', 'buildable', 'sketch', 'staircase', 'foundation', 'columns', 'owns'],
  };
}
