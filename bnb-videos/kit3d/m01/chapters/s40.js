// S40 · Compound wall, gate, outdoor tiles — lead verb EXPLODE (teardown), support SNAP + TURN.
// Script: scripts/M01/part_8.md § S40. Station 40 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S40_1–3   the plot with its house; the money stack runs low; the compound wall SNAPs up last ("first thing anyone sees") ·
//             "the line of your plot": corner pegs + the boundary line light orange
//   S40_4–8   two sample sheets stand up in front (approved plan, survey sketch); a dashed plan outline drops onto the pegs and aligns
//             (teal tick) · red: the side wall drawn over the line onto the neighbour's side · teal: a surveyor marks it again, the wall
//             snaps back onto the line
//   S40_9–13  a compound-wall piece rises in a soil block (section end face) · EXPLODE along Y on "footing": footing (orange), stem,
//             wall, coping lift apart with ghost guides, then settle · drain holes ring orange, water-blue flow lines pass through ·
//             red: holes plugged, water piles up behind, the wall leans · engineer (teal) resets it, water passes again
//   S40_14–20 gate zone snaps up · posts light orange and EXPLODE off their footings ("strong enough for that weight") · swing: two leaves
//             open inward, orange arcs sweep the clear space · slide: one leaf runs along a straight printed track behind the wall ·
//             width: an orange bracket across the opening, car outlines NOW / LATER printed in front (relative, no numbers)
//   S40_21–27 a simple car rolls in onto the parking · glossy indoor tile cracks red under it · textured outdoor pavers snap in (teal) ·
//             a sample carton "check the box" (teal tick) · EXPLODE the outdoor floor sample: pavers / base (orange: "ask your tiler") / ground
//   S40_28    orange slope arrows run away from the house toward the gate (plot and parking) · S40_29 wide hold, bridge to handover
// After the window the station keeps the plot with its wall, the wall piece, the gate zone with pavers and the car, the floor sample;
// glows, ghosts, red versions, arcs, brackets, water and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, storey, wallWithOpenings, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, snap, ghostGuides, explode, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const steelMat = std(PP.steel, 0.5, { metalness: 0.4 }), timberMat = std(PP.timber, 0.8);
  const tealMat = std(COL.teal, 0.55), redMat = std(PAL.red, 0.6);
  const brassMat = std('#D8C9A4', 0.5, { metalness: 0.3 });
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.78 });
  const paverA = std('#A39B8E', 0.97), paverB = std('#8F887D', 0.97), gravelMat = std('#857D72', 1.0);
  const glossMat = std('#E7E2D9', 0.12, { metalness: 0.05 });
  const carBody = std('#A7B2C0', 0.45, { metalness: 0.15 }), carGlass = std('#2A384B', 0.25), carTyre = std('#1D242D', 0.85);
  const drainMat = std('#2A3038', 0.9);
  const sampleDoc = (title, drawFn) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.08, h * 0.13);
    drawFn(x, w, h); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(Math.min(1, u)))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const setMat = (g, m) => g.traverse((o) => { if (o.isMesh) o.material = m; });
  const flat = (pts, y, color, opt = {}) => flowLine(pts.map(([x, z]) => V(x, y, z)), Object.assign({ color, width: 0.05, dash: 0.16, gap: 0.09, normal: V(0, 1, 0), opacity: 0.999 }, opt));

  // ================= A · the plot: ground, house, pegs, boundary line, compound wall =================
  const A = { x0: -9.4, x1: -3.0, z0: -4.5, z1: -0.95, gy: 0.15 };      // boundary line (wall centre line)
  const plot = new THREE.Group(); root.add(plot);
  plot.add(span(A.x0 - 0.35, A.x1 + 0.35, 0, 0.12, A.z0 - 0.3, A.z1 + 0.25, MAT.soilSide, 0.03), span(A.x0 - 0.3, A.x1 + 0.3, 0.12, A.gy, A.z0 - 0.25, A.z1 + 0.2, MAT.grass, 0.02));
  const house = new THREE.Group(); house.position.set(-7.0, A.gy, -3.3); plot.add(house);
  house.add(storey(3.0, 1.7, 1.05, { t: 0.1, mat: MAT.house, front: [{ x0: 0.55, x1: 0.95, y0: 0, y1: 0.8 }, { x0: -1.05, x1: -0.45, y0: 0.38, y1: 0.78 }], left: [{ x0: -0.25, x1: 0.25, y0: 0.38, y1: 0.78 }] }));
  house.add(span(-1.62, 1.62, 1.05, 1.15, -0.95, 0.95, MAT.slab, 0.02), span(0.5, 1.0, 0, 0.05, 0.85, 1.25, MAT.concrete, 0.01));
  const HF = -3.3 + 0.85;                                     // house front face z
  // parking pad + path inside the gate (plot)
  const padA = span(-5.0, -3.2, A.gy, A.gy + 0.02, HF + 0.12, A.z1 - 0.12, paverA, 0.01); plot.add(padA);
  // pegs (timber / orange) at the four corners
  const PEG = [[A.x0, A.z0], [A.x1, A.z0], [A.x1, A.z1], [A.x0, A.z1]];
  const pegs = (mat) => { const g = new THREE.Group(); PEG.forEach(([x, z]) => g.add(block(0.08, 0.78, 0.08, mat, { r: 0.012, at: V(x, A.gy + 0.39, z) }))); return g; };
  const pegsT = pegs(timberMat), pegsO = pegs(M.orange), pegsC = pegs(tealMat); plot.add(pegsT, pegsO, pegsC);
  const line = (color, w) => { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const [a, b] = PEG[i], [c, d] = PEG[(i + 1) % 4]; g.add(printLine(a, b, c, d, w, color, 0.999, A.gy + 0.006)); } return g; };
  const lineO = line(PP.orange, 0.07), lineC = line(PAL.ink, 0.03); plot.add(lineO, lineC);
  // compound wall (plastered), snaps up last; gate gap in the front wall
  const WT = 0.1, WY0 = A.gy, WY1 = A.gy + 0.48, GX0 = -4.6, GX1 = -3.55;
  const cw = {
    front1: span(A.x0 - WT / 2, GX0, WY0, WY1, A.z1 - WT / 2, A.z1 + WT / 2, MAT.mortar, 0.015),
    front2: span(GX1, A.x1 + WT / 2, WY0, WY1, A.z1 - WT / 2, A.z1 + WT / 2, MAT.mortar, 0.015),
    back: span(A.x0 - WT / 2, A.x1 + WT / 2, WY0, WY1, A.z0 - WT / 2, A.z0 + WT / 2, MAT.mortar, 0.015),
    right: span(A.x1 - WT / 2, A.x1 + WT / 2, WY0, WY1, A.z0 + WT / 2, A.z1 - WT / 2, MAT.mortar, 0.015),
  };
  const leftWall = new THREE.Group(); const leftMesh = span(A.x0 - WT / 2, A.x0 + WT / 2, WY0, WY1, A.z0 + WT / 2, A.z1 - WT / 2, MAT.mortar, 0.015); leftWall.add(leftMesh);
  const cwList = [cw.back, cw.right, leftWall, cw.front1, cw.front2]; cwList.forEach((o) => plot.add(o));
  const gateA = new THREE.Group(); for (let i = 0; i < 7; i++) gateA.add(span(GX0 + 0.05 + i * 0.145, GX0 + 0.075 + i * 0.145, A.gy + 0.04, A.gy + 0.42, A.z1 - 0.06, A.z1 - 0.035, steelMat, 0.004));
  gateA.add(span(GX0 + 0.03, GX1 - 0.03, A.gy + 0.36, A.gy + 0.39, A.z1 - 0.065, A.z1 - 0.03, steelMat, 0.004)); plot.add(gateA);
  const neighbour = printText('NEIGHBOUR', { size: 0.24, weight: 600, spacing: 0.2, color: PP.label, up: 'far' }); neighbour.position.set(A.x0 - 0.95, 0.006, (A.z0 + A.z1) / 2); root.add(neighbour);
  // money running low: three budget blocks, two sink away
  const money = [0, 1, 2].map((i) => { const b = block(0.6, 0.2, 0.6, MAT.budget[0], { r: 0.025, at: V(-1.9, 0.1 + i * 0.22, 2.2) }); root.add(b); return b; });
  // sample sheets: approved plan + survey sketch (front row), and the dashed plan outline that aligns onto the pegs
  const planDraw = (x, w, h) => { x.strokeStyle = ink(0.75); x.lineWidth = 4; x.setLineDash([]); x.strokeRect(w * 0.14, h * 0.24, w * 0.72, h * 0.56); x.lineWidth = 2.5; x.strokeRect(w * 0.2, h * 0.3, w * 0.34, h * 0.22);
    x.fillStyle = ink(0.2); for (let i = 0; i < 3; i++) x.fillRect(w * 0.14, h * (0.84 + i * 0.03), w * (0.6 - i * 0.12), h * 0.012); };
  const surveyDraw = (x, w, h) => { x.strokeStyle = ink(0.7); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.16, h * 0.26); x.lineTo(w * 0.84, h * 0.24); x.lineTo(w * 0.86, h * 0.78); x.lineTo(w * 0.14, h * 0.8); x.closePath(); x.stroke();
    x.fillStyle = ink(0.8); [[0.16, 0.26], [0.84, 0.24], [0.86, 0.78], [0.14, 0.8]].forEach(([u, v]) => { x.beginPath(); x.arc(w * u, h * v, h * 0.018, 0, 7); x.fill(); });
    x.fillStyle = ink(0.2); for (let i = 0; i < 2; i++) x.fillRect(w * 0.14, h * (0.86 + i * 0.03), w * 0.5, h * 0.012); };
  const sheets = [['APPROVED PLAN', planDraw, -7.7], ['SURVEY SKETCH', surveyDraw, -5.3]].map(([s, d, x]) => { const sh = unfoldSheet({ w: 1.45, h: 1.05, angle: 0, base: 0.42, px: 240, draw: sampleDoc(s, d) }); sh.position.set(x, 0, 1.55); root.add(sh); return sh; });
  const outline = printPlane(A.x1 - A.x0 + 0.3, A.z1 - A.z0 + 0.3, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 7; x.setLineDash([26, 18]); x.strokeRect(10, 10, w - 20, h - 20); }, { px: 90, y: 0 });
  outline.position.set((A.x0 + A.x1) / 2, 0.9, (A.z0 + A.z1) / 2); outline.material.opacity = 0; root.add(outline);
  // slope arrows on the plot parking (S40_28)
  const slopeA = new THREE.Group(); [-4.75, -4.1, -3.45].forEach((x) => slopeA.add(flat([[x, HF + 0.25], [x, A.z1 - 0.25]], A.gy + 0.026, PP.orange, { width: 0.06, dash: 0.2, gap: 0.08, arrows: 1 }))); plot.add(slopeA);

  // ================= B · the compound wall piece in a soil block (section end face) =================
  const B = new THREE.Group(); B.position.set(0.3, 0, -2.4); root.add(B);
  const GL = 0.7;                                             // ground level of the block
  const soil = span(-1.5, 1.5, 0, GL, -1.0, 1.0, MAT.soilCut, 0.02); B.add(soil);
  const grassB = span(-1.5, 1.5, GL, GL + 0.02, -1.0, 1.0, MAT.grass, 0.01); B.add(grassB);
  const footing = span(-1.53, 1.4, 0.12, 0.4, -0.4, 0.4, MAT.concreteCut, 0.015);
  const stem = span(-1.53, 1.4, 0.4, GL + 0.02, -0.12, 0.12, MAT.concreteCut, 0.01);
  B.add(footing, stem);
  const footO = span(-1.535, 1.405, 0.118, 0.402, -0.402, 0.402, M.orange, 0.015); footing.add(footO); footO.position.sub(footing.position);   // orange skin
  const pivot = new THREE.Group(); pivot.position.set(0, GL + 0.02, 0.11); B.add(pivot);
  const HOLES = [-1.1, -0.55, 0, 0.55, 1.1];
  const wallH = wallWithOpenings(2.9, 1.0, 0.22, HOLES.map((c) => ({ x0: c - 0.07, x1: c + 0.07, y0: 0.04, y1: 0.16 })), MAT.brick);
  const wallS = wallWithOpenings(2.9, 1.0, 0.22, [], MAT.brick);
  [wallH, wallS].forEach((w) => { w.position.set(-0.05, 0, -0.11); pivot.add(w); });
  const coping = span(-1.55, 1.45, 1.0, 1.08, -0.27, 0.05, MAT.concrete, 0.015); pivot.add(coping);
  const water = span(-1.42, 1.32, 0, 1, -0.98, -0.125, waterMat, 0.01); B.add(water);
  const flows = new THREE.Group(); HOLES.forEach((c) => flows.add(flowLine([V(c - 0.05, GL + 0.12, -0.75), V(c - 0.05, GL + 0.11, -0.05), V(c - 0.05, GL + 0.08, 0.45), V(c - 0.05, GL + 0.04, 0.95)],
    { color: PP.water, width: 0.06, dash: 0.14, gap: 0.08, normal: V(-0.3, 1, 0.15), arrows: 1, opacity: 0.999 }))); B.add(flows);
  const bGuides = ghostGuides([[-1.4, -0.4], [1.4, -0.4], [-1.4, 0.4], [1.4, 0.4]], 0.4, 2.9, { color: PAL.ink, opacity: 0.4 }); B.add(bGuides);

  // ================= C · gate zone: ground, wall stubs, posts on footings, swing + slide leaves =================
  const C = new THREE.Group(); root.add(C);
  const CZ = -0.95, CY = 0.2, PX0 = 3.55, PX1 = 6.05;       // wall line, ground top, post centres
  C.add(span(2.35, 8.85, 0, CY, -4.5, -0.72, MAT.soilSide, 0.03), span(2.4, 8.8, CY, CY + 0.02, -4.45, -0.77, MAT.grass, 0.01));
  const stubs = [span(2.4, PX0 - 0.1, CY, CY + 0.55, CZ - 0.05, CZ + 0.05, MAT.mortar, 0.015), span(PX1 + 0.1, 8.8, CY, CY + 0.55, CZ - 0.05, CZ + 0.05, MAT.mortar, 0.015),
    span(2.4, 2.5, CY, CY + 0.55, -4.4, CZ - 0.05, MAT.mortar, 0.015)];
  stubs.forEach((o) => C.add(o));
  const posts = [PX0, PX1].map((x) => { const f = span(x - 0.2, x + 0.2, 0.01, CY, CZ - 0.2, CZ + 0.2, MAT.concrete, 0.015); const p = span(x - 0.1, x + 0.1, CY, CY + 0.78, CZ - 0.1, CZ + 0.1, MAT.concrete, 0.015);
    const pO = span(x - 0.104, x + 0.104, CY - 0.002, CY + 0.782, CZ - 0.104, CZ + 0.104, M.orange, 0.015); p.add(pO); pO.position.sub(p.position); C.add(f, p); return { f, p, pO }; });
  const cGuides = ghostGuides([[PX0 - 0.2, CZ - 0.2], [PX0 + 0.2, CZ + 0.2], [PX1 - 0.2, CZ - 0.2], [PX1 + 0.2, CZ + 0.2]], 0.2, 1.4, { color: PAL.ink, opacity: 0.4 }); C.add(cGuides);
  const leaf = (w, dir) => { const g = new THREE.Group(); const x0 = dir > 0 ? 0 : -w, x1 = dir > 0 ? w : 0;
    g.add(span(x0, x1, 0.06, 0.1, -0.025, 0.025, steelMat, 0.005), span(x0, x1, 0.6, 0.64, -0.025, 0.025, steelMat, 0.005));
    const n = Math.round(w / 0.14); for (let i = 0; i <= n; i++) { const x = lerp(x0 + 0.02, x1 - 0.02, i / n); g.add(span(x - 0.012, x + 0.012, 0.06, 0.66, -0.012, 0.012, steelMat, 0.004)); } return g; };
  const GW = PX1 - PX0 - 0.2;                                 // clear opening between posts
  const swingL = new THREE.Group(), swingR = new THREE.Group(); swingL.position.set(PX0 + 0.1, CY, CZ - 0.1); swingR.position.set(PX1 - 0.1, CY, CZ - 0.1);
  swingL.add(leaf(GW / 2 - 0.02, 1)); swingR.add(leaf(GW / 2 - 0.02, -1)); C.add(swingL, swingR);
  const slideLeaf = leaf(GW + 0.1, 1); slideLeaf.position.set(PX0 + 0.05, CY, CZ - 0.16); C.add(slideLeaf);
  const arcs = new THREE.Group(); { const r = GW / 2 - 0.02; const q = (cx, s) => { const p = []; for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI / 2; p.push([cx + s * r * Math.cos(a), CZ - 0.1 - r * Math.sin(a)]); } return p; };
    arcs.add(flat(q(PX0 + 0.1, 1), CY + 0.07, PP.orange, { width: 0.05, arrows: 1 }), flat(q(PX1 - 0.1, -1), CY + 0.07, PP.orange, { width: 0.05, arrows: 1 })); } C.add(arcs);
  const track = printLine(PX0, CZ - 0.16, 8.7, CZ - 0.16, 0.06, PP.orange, 0.999, CY + 0.026); C.add(track);
  // width: orange bracket across the opening (front of the wall), car outlines NOW / LATER (relative sizes only)
  const ZW = 1.05; const bracket = new THREE.Group();
  bracket.add(printLine(PX0 + 0.1, ZW, PX1 - 0.1, ZW, 0.06, PP.orange, 0.999, 0.005), printLine(PX0 + 0.1, ZW - 0.22, PX0 + 0.1, ZW + 0.12, 0.06, PP.orange, 0.999, 0.005), printLine(PX1 - 0.1, ZW - 0.22, PX1 - 0.1, ZW + 0.12, 0.06, PP.orange, 0.999, 0.005));
  root.add(bracket);
  const carOut = (cx, w, l, label) => { const g = new THREE.Group(); const z0 = 1.75, z1 = z0 + l; [[cx - w / 2, z0, cx + w / 2, z0], [cx + w / 2, z0, cx + w / 2, z1], [cx + w / 2, z1, cx - w / 2, z1], [cx - w / 2, z1, cx - w / 2, z0]].forEach(([a, b, c, d]) => g.add(printLine(a, b, c, d, 0.035, PAL.ink, 0.999, 0.005)));
    const t = printText(label, { size: 0.22, weight: 600, spacing: 0.16, color: PP.label }); t.position.set(cx, 0.006, z1 + 0.3); g.add(t); root.add(g); return g; };
  const outNow = carOut(4.25, 0.8, 1.45, 'NOW'), outLater = carOut(5.55, 0.98, 1.8, 'LATER');

  // ================= D · parking floor behind the gate: glossy indoor tile → outdoor pavers; car; drain; slope =================
  const PD = { x0: PX0 + 0.12, x1: PX1 - 0.12, z0: -4.15, z1: -1.3 }, PY = CY + 0.02;
  const indoor = new THREE.Group(); indoor.add(span(PD.x0, PD.x1, PY, PY + 0.03, PD.z0, PD.z1, glossMat, 0.008));
  const joints = printPlane(PD.x1 - PD.x0, PD.z1 - PD.z0, (x, w, h) => { x.strokeStyle = 'rgba(120,112,100,0.6)'; x.lineWidth = 2; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo((w * i) / 4, 0); x.lineTo((w * i) / 4, h); x.stroke(); } for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(0, (h * j) / 5); x.lineTo(w, (h * j) / 5); x.stroke(); } }, { px: 120, y: 0 });
  joints.position.set((PD.x0 + PD.x1) / 2, PY + 0.034, (PD.z0 + PD.z1) / 2); indoor.add(joints); C.add(indoor);
  const cracks = printPlane(PD.x1 - PD.x0, PD.z1 - PD.z0, (x, w, h) => { x.strokeStyle = 'rgba(214,69,60,0.95)'; x.lineWidth = 5; x.lineJoin = 'round';
    [[[0.3, 0.35], [0.38, 0.45], [0.33, 0.55], [0.42, 0.68], [0.36, 0.8]], [[0.66, 0.3], [0.6, 0.42], [0.7, 0.52], [0.63, 0.66]], [[0.38, 0.45], [0.5, 0.5], [0.6, 0.42]]].forEach((pl) => { x.beginPath(); pl.forEach(([u, v], i) => (i ? x.lineTo(w * u, h * v) : x.moveTo(w * u, h * v))); x.stroke(); }); }, { px: 120, y: 0 });
  cracks.position.set((PD.x0 + PD.x1) / 2, PY + 0.038, (PD.z0 + PD.z1) / 2); cracks.material.opacity = 0; C.add(cracks);
  const pavers = []; { const nx = 8, nz = 10, sx = (PD.x1 - PD.x0) / nx, sz = (PD.z1 - PD.z0) / nz;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const b = block(sx - 0.025, 0.05, sz - 0.025, (i + j) % 3 ? paverA : paverB, { r: 0.01, at: V(PD.x0 + (i + 0.5) * sx, PY + 0.025, PD.z0 + (j + 0.5) * sz) }); b.userData.row = j; C.add(b); pavers.push(b); } }
  const drainD = span(PD.x0, PD.x1, PY, PY + 0.055, PD.z1 + 0.02, PD.z1 + 0.14, drainMat, 0.01); C.add(drainD);
  const slopeD = new THREE.Group(); [4.1, 4.8, 5.5].forEach((x) => slopeD.add(flat([[x, PD.z0 + 0.25], [x, PD.z1 - 0.2]], PY + 0.064, PP.orange, { width: 0.06, dash: 0.2, gap: 0.08, arrows: 1 }))); C.add(slopeD);
  // car: simple low-poly blocks, no brand
  const car = new THREE.Group(); car.add(span(-0.4, 0.4, 0.12, 0.38, -0.78, 0.78, carBody, 0.06), span(-0.34, 0.34, 0.38, 0.62, -0.38, 0.42, carBody, 0.06),
    span(-0.345, 0.345, 0.42, 0.58, 0.36, 0.425, carGlass, 0.01), span(-0.345, 0.345, 0.42, 0.58, -0.385, -0.32, carGlass, 0.01));
  [[-0.38, -0.5], [0.38, -0.5], [-0.38, 0.5], [0.38, 0.5]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 18), carTyre); w.rotation.z = Math.PI / 2; w.position.set(x, 0.13, z); w.castShadow = true; car.add(w); });
  car.traverse((o) => { if (o.isMesh) o.castShadow = true; }); C.add(car);

  // ================= E · the sample carton (front row) and the exploded outdoor-floor sample =================
  const carton = new THREE.Group(); carton.position.set(9.4, 0, 2.1); root.add(carton);
  carton.add(span(-0.5, 0.5, 0, 0.42, -0.36, 0.36, std('#B8976B', 0.95), 0.015));
  const cLabel = printPlane(0.86, 0.6, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.13)}px Plex`; x.fillText('FOR OUTDOOR USE', w * 0.07, h * 0.24);
    x.fillText('PARKING · GRIP', w * 0.07, h * 0.46); x.fillStyle = ink(0.2); x.fillRect(w * 0.07, h * 0.58, w * 0.6, h * 0.04); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.075)}px Plex`; x.fillText('SAMPLE LABEL · NOT A REAL PRODUCT', w * 0.07, h * 0.86); }, { px: 300, y: 0 });
  cLabel.position.set(0, 0.424, 0); carton.add(cLabel);
  const E = new THREE.Group(); E.position.set(10.0, 0, -2.6); root.add(E);
  const eSoil = span(-0.6, 0.6, 0, 0.3, -0.6, 0.6, MAT.soilSide, 0.02), eBase = span(-0.6, 0.6, 0.3, 0.5, -0.6, 0.6, gravelMat, 0.02);
  const eBaseO = span(-0.603, 0.603, 0.298, 0.502, -0.603, 0.603, M.orange, 0.02); eBase.add(eBaseO); eBaseO.position.sub(eBase.position);
  const ePav = new THREE.Group(); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) ePav.add(block(0.275, 0.1, 0.275, (i + j) % 3 ? paverA : paverB, { r: 0.012, at: V(-0.45 + i * 0.3, 0.55, -0.45 + j * 0.3) }));
  E.add(eSoil, eBase, ePav);
  const eGuides = ghostGuides([[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]], 0.3, 1.65, { color: PAL.ink, opacity: 0.4 }); E.add(eGuides);

  // ---------- cue times ----------
  const T = {
    wall: at('S40_1', 'last'), low: at('S40_1', 'low'), line: at('S40_3', 'line'), plan: at('S40_6', 'plan'), sketch: at('S40_6', 'sketch'),
    wrong: at('S40_7', 'wrong'), surveyor: at('S40_8', 'surveyor'), bIn: at('S40_9'), foot: at('S40_10', 'footing'), rain: at('S40_11', 'rainwater'),
    without: at('S40_12', 'without'), collect: at('S40_12', 'collect'), push: at('S40_12', 'push'), eng: at('S40_13', 'engineer'),
    gate: at('S40_14'), posts: at('S40_16', 'posts'), swing: at('S40_18', 'swinging'), slide: at('S40_19', 'sliding'), width: at('S40_20', 'width'), later: at('S40_20', 'later'),
    floor: at('S40_21'), car: at('S40_22', "car's"), crack: at('S40_24', 'crack'), slip: at('S40_24', 'slippery'), pavers: at('S40_25', 'pavers'), grips: at('S40_25', 'grips'),
    box: at('S40_26', 'box'), base: at('S40_27', 'base'), slope: at('S40_28', 'slope'), next: at('S40_29'),
  };

  function update(t) {
    const on = t >= from; root.visible = on;
    if (!on) return;
    // ---- A · plot
    const lineHot = vis(t, T.line, T.bIn - 0.2, 0.3, 0.4);            // calm before the footing takes the orange
    const tealPeg = vis(t, T.surveyor, T.surveyor + 1.6, 0.15, 0.4);
    pegsO.visible = lineHot > 0.5 && tealPeg < 0.5; pegsC.visible = tealPeg >= 0.5; pegsT.visible = !pegsO.visible && !pegsC.visible;
    setOp(lineO, lineHot); setOp(lineC, Math.max(0, ease(prog(t, T.line, 0.6)) - lineHot) * 0.9);
    cwList.forEach((o, i) => pop(o, t, T.wall + i * 0.12, 0.5, 0.7)); pop(gateA, t, T.wall + 0.7, 0.45, 0.5);
    money.forEach((b, i) => { b.visible = true; const s = i === 0 ? 1 : 1 - ease(prog(t, T.low + (2 - i) * 0.18, 0.5)); b.visible = s > 0.01; b.scale.set(1, Math.max(0.001, s), 1); b.position.y = 0.1 + i * 0.22 - (1 - s) * 0.1; });
    { const g = 1 - ease(prog(t, T.bIn, 0.6)); money.forEach((b) => { if (g < 0.999) { b.scale.y = Math.max(0.001, b.scale.y * g); b.visible = b.visible && g > 0.01; } }); }
    // wrong line: the left wall drawn over the line (red), then back on the line (teal flash)
    { const off = ease(prog(t, T.wrong, 0.7)) * (1 - ease(prog(t, T.surveyor + 0.2, 0.7))); leftWall.position.x = -0.38 * off;
      leftMesh.material = off > 0.05 ? redMat : (t > T.surveyor && t < T.surveyor + 1.5 ? tealMat : MAT.mortar); }
    setOp(neighbour, vis(t, T.wrong, T.bIn, 0.4, 0.4) * 0.9);
    // sample sheets + aligning outline
    sheets.forEach((s, i) => { const t0 = i ? T.sketch : T.plan; const a = vis(t, t0 - 0.3, T.wrong + 0.4, 0.4, 0.5); grow(s, a); setAngle(s, 78 * ease(prog(t, t0, 0.7))); });
    { const a = vis(t, T.sketch + 0.2, T.wrong + 0.2, 0.4, 0.4); const u = ease(prog(t, T.sketch + 0.3, 1.2)); outline.material.opacity = a * 0.95; outline.visible = a > 0.01;
      outline.position.set((A.x0 + A.x1) / 2 + 0.55 * (1 - u), lerp(0.95, A.gy + 0.01, u), (A.z0 + A.z1) / 2 + 0.3 * (1 - u)); outline.rotation.y = 0.07 * (1 - u); }
    // slope arrows (plot)
    setOp(slopeA, vis(t, T.slope, T.next + 1.5, 0.4, 0.6));

    // ---- B · wall piece: rises on "the wall itself", EXPLODE on "footing", drain holes, red version, fix
    const bOn = t >= T.bIn - 0.1; B.visible = bOn;
    if (bOn) {
      const rise = ease(prog(t, T.bIn, 0.8)); B.scale.set(1, Math.max(0.001, rise), 1);
      const eu = ease(prog(t, T.foot - 0.1, 0.9)) * (1 - ease(prog(t, T.rain - 0.9, 0.9)));
      footing.position.y = 0.26 + (0.75) * eu; stem.position.y = (0.4 + GL + 0.02) / 2 + 1.03 * eu; pivot.position.y = GL + 0.02 + 1.31 * eu;
      coping.position.y = 1.04 + 0.28 * eu;
      setOp(bGuides, eu * 0.9);
      footO.visible = vis(t, T.foot, T.rain, 0.2, 0.3) > 0.5;
      const plugged = t >= T.without && t < T.eng + 0.3; wallS.visible = plugged; wallH.visible = !plugged;
      const lean = ease(prog(t, T.push, 0.8)) * (1 - ease(prog(t, T.eng + 0.3, 0.8))); pivot.rotation.x = 7 * D2R * lean;
      const pile = ease(prog(t, T.collect - 0.3, 1.1)) * (1 - ease(prog(t, T.eng + 0.3, 1.0)));
      const wh = Math.max(0.03, 0.04 + 0.62 * pile); const wa = vis(t, T.rain, to, 0.4, 0.4); water.visible = wa > 0.01 && t < T.gate + 0.5;
      water.scale.set(1, wh, 1); water.position.y = GL + 0.02 + wh / 2; waterMat.opacity = 0.78 * wa;
      const fa = (vis(t, T.rain + 0.4, T.without, 0.3, 0.3) + vis(t, T.eng + 0.9, T.gate, 0.4, 0.4)); setOp(flows, Math.min(1, fa));
    }

    // ---- C/D · gate zone
    const cOn = t >= T.gate - 0.1; C.visible = cOn;
    if (cOn) {
      const cu = ease(prog(t, T.gate, 0.7)); C.scale.set(1, Math.max(0.001, cu), 1);
      // posts: orange on "posts", EXPLODE off their footings, then settle
      const pu = ease(prog(t, T.posts, 0.8)) * (1 - ease(prog(t, at('S40_17') - 0.2, 0.8)));
      posts.forEach(({ f, p, pO }) => { f.position.y = CY / 2 + 0.005 + 0.3 * pu; p.position.y = CY + 0.39 + 0.85 * pu; pO.visible = vis(t, T.posts - 0.1, at('S40_17') + 0.4, 0.2, 0.3) > 0.5; });
      setOp(cGuides, pu * 0.9);
      // swing: leaves open on "swinging"; slide replaces them on "sliding"
      const sw = ease(prog(t, T.swing, 1.1)); const toSlide = t >= T.slide;
      swingL.visible = swingR.visible = !toSlide; swingL.rotation.y = 88 * D2R * sw; swingR.rotation.y = -88 * D2R * sw;
      swingL.position.y = swingR.position.y = CY + 0.85 * pu;
      slideLeaf.visible = toSlide; slideLeaf.position.x = PX0 + 0.05 + 2.55 * ease(prog(t, T.slide + 0.3, 1.4));
      setOp(arcs, vis(t, T.swing + 0.2, T.slide + 0.2, 0.4, 0.4));
      track.visible = true; track.material.opacity = vis(t, T.slide, T.width, 0.4, 0.4); track.visible = track.material.opacity > 0.01; track.material.transparent = true;
      // floor: glossy indoor tile until the pavers snap in, cracks on "crack"
      const pv = t - T.pavers; pavers.forEach((b) => pop(b, t, T.pavers + (9 - b.userData.row) * 0.09, 0.4, 0.5));
      const indoorA = 1 - ease(prog(t, T.pavers + 0.9, 0.4)); indoor.visible = indoorA > 0.01; indoor.scale.set(1, Math.max(0.001, indoorA), 1); indoor.position.y = -PY * (1 - indoorA);
      cracks.material.opacity = ease(prog(t, T.crack, 0.4)) * (pv < 0.9 ? 1 : 0); cracks.visible = cracks.material.opacity > 0.01;
      drainD.visible = t >= T.slope - 0.2; setOp(slopeD, vis(t, T.slope, T.next + 1.5, 0.4, 0.6));
      // car rolls in through the open gate
      const cr = ease(prog(t, T.car - 0.4, 2.0)); car.visible = t >= T.car - 0.4; car.position.set((PX0 + PX1) / 2, PY + 0.05, lerp(4.2, -2.75, cr));
    }
    setOp(bracket, vis(t, T.width - 0.1, T.floor + 0.3, 0.35, 0.4));
    setOp(outNow, vis(t, at('S40_20', 'now'), T.floor + 0.3, 0.35, 0.4) * 0.95); setOp(outLater, vis(t, T.later - 0.1, T.floor + 0.3, 0.35, 0.4) * 0.95);

    // ---- E · carton + exploded floor sample
    pop(carton, t, T.grips + 0.2, 0.5, 0.7); carton.visible = t >= T.grips + 0.2 && t < T.slope + 0.4 ? carton.visible : false;
    E.visible = t >= T.pavers + 0.6; if (E.visible) { E.scale.setScalar(Math.max(0.001, easeOut(Math.min(1, prog(t, T.pavers + 0.6, 0.6))))); }
    { const eu = ease(prog(t, T.base - 0.6, 0.9)) * (1 - ease(prog(t, T.slope + 0.6, 0.9))); explode([eSoil, eBase, ePav], { axis: 'y', gap: 0.5, u: eu });
      setOp(eGuides, eu * 0.9); eBaseO.visible = vis(t, T.base, T.slope, 0.2, 0.3) > 0.5; }
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader;
    // A
    L(V(X - 6.6, A.gy + 0.5, A.z1), { dx: 40, dy: -150 }, 'COMPOUND WALL', { side: 1, sub: 'OFTEN BUILT LAST' }, vis(t, T.wall + 0.5, at('S40_3'), 0.3, 0.35));
    L(V(X + A.x1, A.gy + 0.8, A.z1), { dx: 90, dy: -150 }, 'BOUNDARY LINE', { side: 1, hot: true, sub: 'CONFIRM IT FIRST' }, vis(t, T.line + 0.3, T.plan, 0.3, 0.35));
    sheets.forEach((s, i) => L(sheetPoint(s, 0.5, 1.0, 0.02), { dx: 30 + i * 30, dy: -90 - i * 40 }, i ? 'SURVEY SKETCH' : 'APPROVED PLAN', { side: 1, sub: 'SAMPLE' }, vis(t, (i ? T.sketch : T.plan) + 0.5, T.wrong, 0.3, 0.35)));
    { const ta = T.sketch + 1.5; const a = vis(t, ta, T.wrong + 0.2, 0.2, 0.35); if (a > 0) { const q = env.proj(V(X + A.x1, A.gy + 0.85, A.z0)); env.ring(q, t, ta, COL.teal, 10, 60); env.tick(q[0], q[1] - 30, 22, ease(prog(t, ta, 0.4)) * a, COL.teal); } }
    { const a = vis(t, T.wrong + 0.5, T.surveyor, 0.3, 0.3); if (a > 0) { L(V(X + A.x0 - 0.38, WY1, -2.2), { dx: 60, dy: -170 }, 'OVER THE LINE', { side: 1, color: COL.red, sub: "ONTO THE NEIGHBOUR'S SIDE" }, a);
      const q = env.proj(V(X + A.x0 - 0.38, WY1 + 0.15, -2.7)); env.cross(q[0], q[1], 16, a, COL.red); } }
    { const a = vis(t, T.surveyor + 0.2, T.bIn, 0.3, 0.35); if (a > 0) { env.ring(env.proj(V(X + A.x0, A.gy + 0.8, A.z1)), t, T.surveyor, COL.teal, 10, 70);
      L(V(X + A.x0, A.gy + 0.8, A.z1), { dx: 160, dy: -140 }, 'SURVEYOR MARKS IT AGAIN', { side: 1, color: COL.teal }, a); } }
    // B
    const bx = X + B.position.x, bz = B.position.z;
    { const a = vis(t, T.foot + 0.4, T.rain - 0.6, 0.3, 0.3); if (a > 0) { const eu = ease(prog(t, T.foot - 0.1, 0.9)); L(V(bx + 1.4, 0.4 + 0.75 * eu, bz + 0.4), { dx: 90, dy: -40 }, 'FOOTING', { side: 1, hot: true, sub: 'JUST LIKE THE HOUSE' }, a);
      L(V(bx + 1.35, GL + 0.6 + 1.31 * eu, bz + 0.11), { dx: 100, dy: -50 }, 'WALL', { side: 1 }, a); } }
    { const a = vis(t, T.rain + 0.2, T.without, 0.3, 0.3); if (a > 0) { HOLES.forEach((c, i) => env.ring(env.proj(V(bx + c - 0.05, GL + 0.12, bz + 0.12)), t, T.rain + 0.1 + i * 0.08, COL.orange, 6, 34));
      L(V(bx + 0.55, GL + 0.12, bz + 0.12), { dx: 120, dy: -170 }, 'DRAIN HOLES', { side: 1, hot: true, sub: 'RAINWATER PASSES' }, a); } }
    { const a = vis(t, T.collect + 0.3, T.eng, 0.3, 0.35); if (a > 0) { L(V(bx - 0.8, GL + 0.55, bz - 0.6), { dx: -20, dy: -190 }, 'WATER COLLECTS · PUSHES', { side: 1, color: COL.red, sub: 'NO DRAIN HOLES' }, a);
      const q = env.proj(V(bx + 0.9, GL + 1.25, bz + 0.2)); env.cross(q[0], q[1], 16, a * ease(prog(t, T.push, 0.4)), COL.red); } }
    L(V(bx + 0.9, GL + 1.1, bz), { dx: 110, dy: -130 }, 'ASK YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'FOOTING + DRAINAGE FOR YOUR SOIL' }, vis(t, T.eng + 0.4, T.gate, 0.3, 0.35));
    // C
    L(V(X + PX1, CY + 0.8 + 0.85 * ease(prog(t, T.posts, 0.8)) * (1 - ease(prog(t, at('S40_17') - 0.2, 0.8))), CZ), { dx: 110, dy: -110 }, 'GATE POSTS', { side: 1, hot: true, sub: 'STRONG ENOUGH FOR THE WEIGHT' }, vis(t, T.posts + 0.3, at('S40_17'), 0.3, 0.35));
    L(V(X + PX0 + 0.9, CY + 0.03, CZ - 0.9), { dx: 160, dy: -150 }, 'CLEAR SPACE TO OPEN', { side: 1, sub: 'SWINGING GATE' }, vis(t, T.swing + 0.8, T.slide, 0.3, 0.35));
    L(V(X + 7.8, CY + 0.03, CZ - 0.16), { dx: 60, dy: -150 }, 'STRAIGHT RUN ALONG THE WALL', { side: 1, sub: 'SLIDING GATE' }, vis(t, T.slide + 0.6, T.width, 0.3, 0.35));
    L(V(X + PX1 - 0.1, 0.01, ZW), { dx: 100, dy: -60 }, 'GATE WIDTH', { side: 1, hot: true, sub: 'FOR THE CAR YOU MAY BUY LATER' }, vis(t, T.width + 0.3, T.floor, 0.3, 0.35));
    // D
    { const a = vis(t, T.car + 0.6, T.crack, 0.3, 0.3); if (a > 0) { const q = env.proj(V(X + PD.x1, PY + 0.7, -2.6)); env.chip("CAR'S WEIGHT · RAIN · SUN", q[0] + 60, q[1] - 90, { a }); } }
    { const a = vis(t, T.crack + 0.3, T.pavers, 0.3, 0.3); if (a > 0) { L(V(X + PD.x0 + 0.5, PY + 0.04, -3.4), { dx: 230, dy: -170 }, 'INDOOR TILE · CRACKS', { side: 1, color: COL.red, sub: t > T.slip ? 'SLIPPERY AFTER RAIN' : 'UNDER A CAR' }, a);
      const q = env.proj(V(X + PD.x0 + 0.6, PY + 0.05, -3.3)); env.cross(q[0], q[1], 16, a, COL.red); } }
    L(V(X + PD.x1 - 0.3, PY + 0.06, -3.7), { dx: 150, dy: -150 }, 'OUTDOOR PAVERS', { side: 1, color: COL.teal, sub: 'A SURFACE THAT GRIPS' }, vis(t, T.pavers + 1.0, T.box, 0.3, 0.35));
    { const a = vis(t, T.box, T.base, 0.2, 0.35); if (a > 0) { const p = V(X + carton.position.x, 0.45, carton.position.z); const q = env.proj(p); env.ring(q, t, T.box, COL.teal, 10, 60); env.tick(q[0], q[1] - 40, 22, ease(prog(t, T.box, 0.4)) * a, COL.teal);
      L(p, { dx: 90, dy: -140 }, 'CHECK THE BOX', { side: 1, color: COL.teal, sub: 'OUTDOOR · PARKING USE' }, a); } }
    { const a = vis(t, T.base + 0.4, T.slope, 0.3, 0.35); if (a > 0) { const eu = ease(prog(t, T.base - 0.6, 0.9)); const ex = X + E.position.x + 0.6, ez = E.position.z + 0.6;
      L(V(ex, 0.6 + 1.0 * eu, ez), { dx: 90, dy: -60 }, 'PAVERS', { side: 1 }, a);
      L(V(ex, 0.4 + 0.5 * eu, ez), { dx: 120, dy: -10 }, 'BASE', { side: 1, hot: true, sub: 'ASK YOUR TILER' }, a);
      L(V(ex, 0.15, ez), { dx: 140, dy: 30 }, 'GROUND', { side: 1 }, a); } }
    // slope
    L(V(X - 4.1, A.gy + 0.03, -1.4), { dx: 60, dy: -300 }, 'SLOPE AWAY', { side: 1, hot: true, sub: 'FROM THE HOUSE WALLS' }, vis(t, T.slope + 0.5, T.next, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['EXPLODE', 'SNAP', 'TURN'],
    keys: [
      K(from, 40, { dx: -6.0, fy: 0.5, fz: -2.4, yaw: -26, pitch: 30, dist: 25, tx: 1190, ty: 600 }),
      K(at('S40_2'), 40, { dx: -6.0, fy: 0.5, fz: -2.2, yaw: -24, pitch: 20, dist: 22, tx: 1190, ty: 620 }),
      K(at('S40_3'), 40, { dx: -6.2, fy: 0.3, fz: -2.6, yaw: -24, pitch: 38, dist: 22, tx: 1190, ty: 600 }),
      K(T.plan - 0.6, 40, { dx: -6.2, fy: 0.4, fz: -0.6, yaw: -22, pitch: 36, dist: 25, tx: 1190, ty: 580 }),
      K(T.wrong - 0.3, 40, { dx: -7.0, fy: 0.4, fz: -2.6, yaw: -26, pitch: 34, dist: 20, tx: 1200, ty: 600 }),
      K(T.surveyor + 1.5, 40, { dx: -6.8, fy: 0.4, fz: -2.6, yaw: -26, pitch: 34, dist: 21, tx: 1200, ty: 600 }),
      K(T.bIn, 40, { dx: 0.6, fy: 1.1, fz: -2.2, yaw: -32, pitch: 25, dist: 17, tx: 1250, ty: 590 }),
      K(T.foot - 0.3, 40, { dx: 0.8, fy: 1.9, fz: -2.2, yaw: -31, pitch: 23, dist: 21, tx: 1240, ty: 570 }),
      K(T.rain - 0.6, 40, { dx: 0.6, fy: 1.1, fz: -2.2, yaw: -31, pitch: 28, dist: 16, tx: 1250, ty: 590 }),
      K(T.collect - 0.5, 40, { dx: 0.5, fy: 1.0, fz: -2.5, yaw: -30, pitch: 42, dist: 16, tx: 1240, ty: 600 }),   // look over the wall: water piles up behind it
      K(T.eng - 0.3, 40, { dx: 0.5, fy: 1.0, fz: -2.5, yaw: -30, pitch: 41, dist: 16.4, tx: 1240, ty: 600 }),
      K(T.eng + 1.0, 40, { dx: 0.6, fy: 1.2, fz: -2.2, yaw: -30, pitch: 30, dist: 17, tx: 1250, ty: 590 }),
      K(T.gate, 40, { dx: 5.4, fy: 0.7, fz: -1.8, yaw: -28, pitch: 30, dist: 19, tx: 1180, ty: 600 }),
      K(T.posts - 0.3, 40, { dx: 5.2, fy: 1.0, fz: -1.4, yaw: -28, pitch: 26, dist: 18, tx: 1180, ty: 600 }),
      K(T.swing - 0.4, 40, { dx: 5.6, fy: 0.4, fz: -1.6, yaw: -22, pitch: 46, dist: 19, tx: 1180, ty: 600 }),
      K(T.width - 0.6, 40, { dx: 5.4, fy: 0.3, fz: 0.4, yaw: -20, pitch: 48, dist: 22, tx: 1180, ty: 560 }),
      K(T.later - 0.3, 40, { dx: 5.4, fy: 0.3, fz: 0.4, yaw: -20, pitch: 48, dist: 21.5, tx: 1180, ty: 560 }),
      K(T.floor, 40, { dx: 5.0, fy: 0.6, fz: -1.4, yaw: -26, pitch: 34, dist: 19, tx: 1180, ty: 600 }),
      K(T.crack - 0.4, 40, { dx: 4.9, fy: 0.4, fz: -2.6, yaw: -26, pitch: 40, dist: 15.5, tx: 1180, ty: 610 }),
      K(T.box - 0.8, 40, { dx: 9.0, fy: 0.6, fz: -0.4, yaw: -26, pitch: 32, dist: 18, tx: 1170, ty: 600 }),
      K(T.base - 0.6, 40, { dx: 9.6, fy: 1.0, fz: -2.2, yaw: -30, pitch: 22, dist: 15, tx: 1160, ty: 620 }),
      K(T.slope + 1.0, 40, { dx: -0.2, fy: 0.3, fz: -2.4, yaw: -22, pitch: 42, dist: 37, tx: 1190, ty: 580 }),
      K(T.next, 40, { dx: 0.4, fy: 0.5, fz: -1.8, yaw: -22, pitch: 34, dist: 41, tx: 1200, ty: 600 }),
      K(Math.max(T.next + 1.4, tl.end('S40_29')), 40, { dx: 0.6, fy: 0.5, fz: -1.8, yaw: -22, pitch: 33, dist: 40, tx: 1200, ty: 600 }),
    ],
    heads: [
      [from, 'Built *last*, seen first.', 'Often when the money is running low.'],
      [at('S40_3'), 'It marks your *line*.'],
      [at('S40_4'), 'Confirm the *boundary* first.', 'Check it against your approved plan and your survey sketch.'],
      [T.wrong - 0.2, 'A wrong line means *disputes*.', 'If anything is unclear, have a surveyor mark it again.'],
      [T.bIn, 'A wall needs a *footing*.', 'Just like the house.'],
      [at('S40_11'), 'Let the rain *pass*.', 'Drain holes or gaps at the bottom.'],
      [T.without, 'Trapped water *pushes*.', 'Ask your engineer how the footing and drainage suit your soil.'],
      [T.gate, 'The gate is *heavy*.', 'It swings or slides every day.'],
      [T.posts - 0.3, 'Strong *posts* carry it.'],
      [at('S40_17'), '*Swing* or slide? Decide early.', 'Swinging needs clear space. Sliding needs a straight run.'],
      [at('S40_20'), 'Plan the *width* ahead.', 'For the vehicle you have now, and the one you may buy later.'],
      [T.floor, 'Outdoor floors take *weight*.', "A car's weight, rain and sun."],
      [at('S40_23'), 'Indoor tiles *crack* outside.', 'Smooth tiles can crack under a car, or turn slippery after rain.'],
      [at('S40_25'), 'Made for *outdoor* use.', 'Tiles or pavers for parking, with a surface that grips.'],
      [at('S40_27'), 'Ask about the *base*.', 'What your tiler needs underneath.'],
      [at('S40_28'), 'Slope *away* from the house.', 'So rain never runs back toward the walls.'],
      [T.next, 'Next: *handover*.', 'Starting with the water that keeps the house running.'],
    ],
    figs: [
      [from, 'Station 40 · the plot and its compound wall · not to scale'],
      [at('S40_6'), 'Approved plan and survey sketch · sample documents only'],
      [T.bIn, 'Compound wall teardown · footing and drain holes · not to scale'],
      [T.gate, 'Gate posts, swing and slide · not to scale'],
      [T.floor, 'Parking floor · indoor tile vs outdoor paver · not to scale'],
      [at('S40_27'), 'Outdoor floor layers, exploded · sample only'],
      [at('S40_28'), 'Slope away from the house · not to scale'],
    ],
    notes: [
      [at('S40_5'), T.bIn, '[CONFIRM THE BOUNDARY WITH A SURVEYOR · DISPUTES: ASK AN ADVOCATE]'],
      [at('S40_10'), T.gate, '[CONFIRM FOOTING AND DRAIN HOLES WITH YOUR ENGINEER]'],
      [at('S40_16'), T.floor, '[GATE POSTS AND GATE SPACE: CONFIRM WITH YOUR ENGINEER / FABRICATOR]'],
      [at('S40_23'), T.next, '[OUTDOOR TILES AND BASE: CONFIRM WITH YOUR TILER / ENGINEER]'],
    ],
    words: ['boundary', 'surveyor', 'footing', 'drain', 'posts', 'swing', 'slide', 'width', 'outdoor', 'grips', 'box', 'base', 'slope', 'handover'],
  };
}
