// S21 · Excavation and footings — lead verb EXPLODE (teardown), support SNAP + UNFOLD.
// Script: scripts/M01/part_5.md § S21 (opens Part 5 · Foundation). Station 21 sits at env.X; all coordinates are station-local on `root`.
// One raised sand tile with six footing pits (3 × 2); its front face is a section plane through the front row of pits (hatched caps).
// Beats (on the narrator's word via env.tl):
//   S21_1–4   a small house stands on the tile, the footings show in the cut · the house EXPLODEs up along y ("stands on something"),
//             footings turn orange on "foundation" · house closes on "walls" · lifts away on "look closely"
//   S21_5–7   the footings rewind into bare ground · a sample footing-layout drawing UNFOLDs · footprints print, orange centre lines
//             set out on the tile · pegs SNAP, strings, a reference level block
//   S21_8–9   mistake: red shifted lines + a red ghost house ("moves the whole house") · check against the drawing: slides back, teal ticks
//   S21_10–14 excavation: pits dig, spoil heap grows · orange depth / size bracket ("your engineer has designed") · soil, loads (ghost),
//             soil test core · two plots on one road (relative only) · red: copying a neighbour's depth
//   S21_15–19 pause: teal "engineer sees the pit bottom" · firm? · loose filling, water, soft patch (questions, label blue) · decide now
//   S21_20–22 cleaned · plain-concrete base pours · the centre pit EXPLODEs (pit bottom / base / steel / footing concrete, ghost guides,
//             numbered leaders) · steel SNAPs into every pit, teal "checked" · footings concreted, starter bars
//   S21_23–26 the quiet mistake: right footing smaller, shallower, lifts to show fewer bars (red) · springs back teal with a sample
//             written approval (UNFOLD) · ask your engineer
//   S21_27    bridge: starter bars light orange ("the steel inside"), camera drifts toward station 22
// After `to`: the finished foundation stays (tile, footings, starter bars, pegs, spoil, the two sheets); overlays and mistakes are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, secBox, cut, storey, unfoldSheet, sheetPoint, printText, printLine, explode, ghostGuides, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), redMat = std(COL.red, 0.7), tealMat = std(COL.teal, 0.6);
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0 });
  const stringMat = std(PP.mortar, 0.9, { transparent: true, opacity: 0 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.opacity = a; }); };
  const hp = (x, y, z) => V(X + x, y, z);

  // ---------- timing ----------
  const T = {
    stands: at('S21_1', 'stands'), found: at('S21_2', 'foundation'), walls: at('S21_3', 'walls'), look: at('S21_4', 'look'),
    mark: at('S21_5', 'marking'), pos: at('S21_6', 'positions'), foots: at('S21_6', 'footings'), draw: at('S21_6', 'drawing'), set: at('S21_6', 'set'),
    lines: at('S21_7', 'lines'), pegs: at('S21_7', 'pegs'), ref: at('S21_7', 'reference'),
    error: at('S21_8', 'error'), whole: at('S21_8', 'whole'), check: at('S21_9', 'check'), against: at('S21_9', 'drawing'),
    exc: at('S21_10', 'excavation'), depth: at('S21_11', 'depth'), designed: at('S21_11', 'designed'),
    soil: at('S21_12', 'soil'), loads: at('S21_12', 'loads'), test: at('S21_12', 'test'),
    two: at('S21_13', 'two'), road: at('S21_13', 'road'), copy: at('S21_14', 'copy'),
    pause: at('S21_15', 'pause'), bottom: at('S21_16', 'bottom'), firm: at('S21_17', 'firm'),
    loose: at('S21_18', 'loose'), water: at('S21_18', 'water'), soft: at('S21_18', 'soft'), decide: at('S21_19', 'decide'),
    clean: at('S21_20', 'cleaned'), plain: at('S21_21', 'plain'), steel: at('S21_21', 'steel'),
    placed: at('S21_22', 'placed'), checked: at('S21_22', 'checked'), concreted: at('S21_22', 'concreted'),
    quiet: at('S21_23', 'quiet'), smaller: at('S21_24', 'smaller'), shallower: at('S21_24', 'shallower'), fewer: at('S21_24', 'fewer'),
    never: at('S21_25', 'never'), written: at('S21_25', 'written'), confirm: at('S21_26'), eng: at('S21_26', 'engineer'), next: at('S21_27'), steel2: at('S21_27', 'steel'),
  };

  // ---------- the sand tile: soil cells around six pits, front face = section plane z = ZC ----------
  const TOP = 1.0, PB = 0.30, PC = 0.36, FT = 0.62, HP = 0.415, ZC = -1.3;
  const xs = [-4, -2.815, -1.985, -0.415, 0.415, 1.985, 2.815, 4], zs = [-4.3, -3.715, -2.885, -1.715, -1.0];
  const PXs = [-2.4, 0, 2.4];
  const secG = new THREE.Group(); root.add(secG);
  const sb = (x0, x1, y0, y1, z0, z1, mat, cap) => { const m = secBox([x0, y0, z0], [x1, y1, z1], mat, cap); secG.add(m); return m; };
  sb(-4, 4, 0, PB, -4.3, -1.0, MAT.soilSide, MAT.soilCut);
  const isPit = (i, j) => (i === 1 || i === 3 || i === 5) && (j === 1 || j === 3);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) if (!isPit(i, j)) sb(xs[i], xs[i + 1], PB, TOP, zs[j], zs[j + 1], MAT.soilSide, MAT.soilCut);
  // pits: 0..2 front row (left, centre, right; cut in half by the section), 3..5 back row
  const pits = [];
  [3, 1].forEach((j) => [1, 3, 5].forEach((i, k) => { const front = j === 3, x = PXs[k], z = front ? ZC : -3.3;
    const zLo = zs[j], zHi = zs[j + 1];
    const plug = sb(xs[i], xs[i + 1], PB, TOP, zLo, zHi, MAT.soilSide, MAT.soilCut);
    const pcc = sb(x - HP + 0.002, x + HP - 0.002, PB, PC, zLo + 0.002, front ? zHi : zHi - 0.002, MAT.pcc, MAT.pccCut);
    const foot = sb(x - HP + 0.002, x + HP - 0.002, PC, FT, zLo + 0.002, front ? zHi : zHi - 0.002, MAT.concrete, MAT.concreteCut);
    pits.push({ x, z, front, zLo, zHi: front ? ZC : zHi, plug, pcc, foot }); }));
  cut(secG, { axis: 'z', at: ZC, keep: -1 });
  pits.forEach((p) => { p.footMats = p.foot.material; p.pccMats = p.pcc.material; });
  const setY = (m, b, tp, hF) => { const h = tp - b; m.visible = h > 0.002; m.scale.y = Math.max(0.001, h / hF); m.position.y = (b + tp) / 2; };

  // steel mats (bars along x and z), a fewer-bars variant for the right pit, starter bars
  const makeMat = (p, every) => { const g = new THREE.Group(); const z0 = p.zLo + 0.085, z1 = p.front ? ZC - 0.012 : p.zHi - 0.085;
    const nz = Math.max(2, Math.round((z1 - z0) / 0.12)); for (let k = 0; k <= nz; k++) { if (k % every) continue; const z = lerp(z0, z1, k / nz); g.add(span(p.x - 0.33, p.x + 0.33, 0.375, 0.393, z - 0.009, z + 0.009, steelMat, 0.003)); }
    for (let k = 0; k <= 5; k++) { if (k % every) continue; const x = p.x - 0.3 + k * 0.12; g.add(span(x - 0.009, x + 0.009, 0.393, 0.411, z0, z1, steelMat, 0.003)); }
    root.add(g); return g; };
  pits.forEach((p) => { p.mat = makeMat(p, 1); });
  const fewMat = makeMat(pits[2], 2);
  const starterHot = []; pits.forEach((p) => { const g = new THREE.Group(); const zc = p.front ? ZC - 0.16 : p.z;
    [[-0.06, -0.06], [0.06, -0.06], [0.06, 0.06], [-0.06, 0.06]].forEach(([dx, dz]) => { const b = block(0.022, 1.05, 0.022, steelMat, { r: 0.004, at: V(p.x + dx, 0.4 + 0.525, zc + dz) }); g.add(b); starterHot.push(b); });
    root.add(g); p.starter = g; });

  // the opener house (EXPLODE): plinth, walls, roof slab — on the tile
  const houseG = new THREE.Group(); root.add(houseG);
  const plinthH = span(-2.9, 2.9, TOP, TOP + 0.12, -4.05, -1.5, MAT.plinthBase, 0.02);
  const wallsH = storey(5.6, 2.35, 1.05, { t: 0.1, mat: MAT.brick, front: [{ x0: -0.3, x1: 0.3, y0: 0, y1: 0.85 }, { x0: -2.0, x1: -1.3, y0: 0.38, y1: 0.82 }, { x0: 1.3, x1: 2.0, y0: 0.38, y1: 0.82 }] });
  wallsH.position.set(0, TOP + 0.12, -2.775);
  const roofH = span(-3.0, 3.0, TOP + 1.17, TOP + 1.29, -4.15, -1.4, MAT.slab, 0.02);
  houseG.add(plinthH, wallsH, roofH);
  const houseGuides = ghostGuides([[-3.0, -4.15], [3.0, -4.15], [3.0, -1.4], [-3.0, -1.4]], TOP, TOP + 2.9, { color: PAL.ink, opacity: 0.4 }); root.add(houseGuides);
  const hgMat = houseGuides.children[0].material;

  // setting out: footprints (label blue), centre lines (orange), red shifted copy, pegs + strings, reference level
  const YT = TOP + 0.004;
  const prints = new THREE.Group(); root.add(prints);
  pits.forEach((p) => { const z1 = p.front ? ZC - 0.03 : p.z + HP; const x0 = p.x - HP, x1 = p.x + HP, z0 = p.z - HP;
    prints.add(printLine(x0, z0, x1, z0, 0.03, PP.label, 0.999, YT), printLine(x0, z1, x1, z1, 0.03, PP.label, 0.999, YT), printLine(x0, z0, x0, z1, 0.03, PP.label, 0.999, YT), printLine(x1, z0, x1, z1, 0.03, PP.label, 0.999, YT)); });
  const lineSet = (color, w, y) => { const g = new THREE.Group(); g.add(printLine(-3.9, -3.3, 3.9, -3.3, w, color, 0.999, y), printLine(-3.9, ZC - 0.03, 3.9, ZC - 0.03, w, color, 0.999, y));
    PXs.forEach((x) => g.add(printLine(x, -4.2, x, ZC - 0.01, w, color, 0.999, y))); return g; };
  const cl = lineSet(PP.orange, 0.05, YT + 0.002); root.add(cl);
  const redG = new THREE.Group(); root.add(redG); redG.add(lineSet(COL.red, 0.04, YT + 0.004));
  const ghostBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.8, 1.3, 2.6)), new THREE.LineBasicMaterial({ color: COL.red, transparent: true, opacity: 0 }));
  ghostBox.position.set(0, TOP + 0.65, -2.75); redG.add(ghostBox);
  const pegSpots = [[-3.85, -3.3, TOP], [3.85, -3.3, TOP], [-4.3, ZC, 0], [4.3, ZC, 0], [-2.4, -4.15, TOP], [0, -4.15, TOP], [2.4, -4.15, TOP], [-2.4, -0.9, 0], [0, -0.9, 0], [2.4, -0.9, 0]];
  const YS = TOP + 0.24;
  const pegs = pegSpots.map(([x, z, y0]) => { const h = YS + 0.06 - y0; const b = block(0.06, h, 0.06, timberMat, { r: 0.01, at: V(x, y0 + h / 2, z) }); root.add(b); return b; });
  const strings = new THREE.Group(); root.add(strings);
  [[-3.85, -3.3, 3.85, -3.3], [-4.3, ZC, 4.3, ZC], [-2.4, -4.15, -2.4, -0.9], [0, -4.15, 0, -0.9], [2.4, -4.15, 2.4, -0.9]].forEach(([a, b, c, d]) => {
    const l = Math.hypot(c - a, d - b); const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.012, 0.012), stringMat); m.position.set((a + c) / 2, YS, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); strings.add(m); });
  const bench = new THREE.Group(); root.add(bench); bench.position.set(5.0, 0, -2.3);
  bench.add(block(0.34, 0.42, 0.34, MAT.concrete, { r: 0.02, at: V(0, 0.21, 0) }), block(0.36, 0.02, 0.02, std(PP.label, 0.6), { r: 0.004, at: V(0, 0.36, 0.175) }));

  // the sample drawing (UNFOLD) and the later written approval (UNFOLD)
  const drawing = unfoldSheet({ w: 1.55, h: 1.1, angle: 0, base: 0.45, px: 260, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText('FOOTING LAYOUT · SAMPLE', w * 0.07, h * 0.13);
    const gx = [0.22, 0.5, 0.78], gy = [0.36, 0.72]; x.strokeStyle = ink(0.45); x.lineWidth = 2; x.setLineDash([16, 6, 3, 6]);
    gx.forEach((g) => { x.beginPath(); x.moveTo(w * g, h * 0.22); x.lineTo(w * g, h * 0.84); x.stroke(); }); gy.forEach((g) => { x.beginPath(); x.moveTo(w * 0.1, h * g); x.lineTo(w * 0.9, h * g); x.stroke(); });
    x.setLineDash([]); x.strokeStyle = ink(0.8); x.lineWidth = 3; gx.forEach((g) => gy.forEach((v) => { x.strokeRect(w * g - h * 0.07, h * v - h * 0.07, h * 0.14, h * 0.14); x.fillStyle = ink(0.75); x.fillRect(w * g - h * 0.018, h * v - h * 0.018, h * 0.036, h * 0.036); }));
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.95); } });
  drawing.position.set(5.0, 0, 1.2); root.add(drawing);   // review: right front (was −5.9: sat under the text column + notes)
  const approval = unfoldSheet({ w: 0.82, h: 1.06, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.065)}px Plex`; x.fillText('WRITTEN APPROVAL', w * 0.09, h * 0.14);
    for (let i = 0; i < 6; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.09, h * (0.26 + i * 0.08), w * (0.8 - (i % 3) * 0.14), h * 0.02); }
    x.strokeStyle = ink(0.6); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.5, h * 0.84); x.lineTo(w * 0.9, h * 0.84); x.stroke();
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('ENGINEER', w * 0.5, h * 0.88); x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.09, h * 0.96); } });
  approval.position.set(3.55, 0, 1.6); root.add(approval);

  // excavation extras: spoil heap, loads ghost, soil test core
  const spoil = new THREE.Mesh(new THREE.ConeGeometry(1.0, 0.75, 28), MAT.soilSide); spoil.castShadow = spoil.receiveShadow = true; spoil.position.set(6.8, 0.375, -1.7); root.add(spoil);
  const loadsBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(5.8, 1.3, 2.6)), new THREE.LineDashedMaterial({ color: PP.label, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0 }));
  loadsBox.computeLineDistances(); loadsBox.position.set(0, TOP + 0.65, -2.75); root.add(loadsBox);
  const core = new THREE.Group(); core.position.set(5.1, 0, -3.6); root.add(core);
  [[0, 0.3, PP.soilDark], [0.3, 0.62, PP.soil], [0.62, 0.86, PP.soilDark]].forEach(([a, b, c]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, b - a, 24), std(c, 1)); m.position.y = (a + b) / 2; m.castShadow = true; core.add(m); });

  // two plots on the same road (front row, relative only)
  const ZP = 2.3;
  const mkPlot = (x, fy, soft) => { const g = new THREE.Group(); g.position.set(x, 0, ZP); root.add(g);
    const sg = new THREE.Group(); g.add(sg); const s1 = secBox([-0.8, 0, -0.5], [0.8, soft ? 0.55 : 1.1, 0.7], MAT.soilSide, MAT.soilCut); sg.add(s1);
    if (soft) { const s2 = secBox([-0.8, 0.55, -0.5], [0.8, 1.1, 0.7], std(PP.soilDark, 1), std(PP.soilDark, 1)); sg.add(s2); }
    cut(sg, { axis: 'z', at: 0.5, keep: -1 });
    const fg = new THREE.Group(); g.add(fg); fg.add(secBox([-0.36, fy, -0.3], [0.36, fy + 0.14, 0.7], MAT.concrete, MAT.concreteCut), secBox([-0.08, fy + 0.14, -0.08], [0.08, 1.1, 0.7], MAT.concrete, MAT.concreteCut));
    cut(fg, { axis: 'z', at: 0.53, keep: -1 });
    const lab = printText(soft ? 'PLOT B' : 'PLOT A', { size: 0.22, weight: 600, spacing: 0.14, color: PP.label }); lab.position.set(0, 0.005, 0.95); g.add(lab); lab.material.transparent = true;
    return { g, lab }; };
  const plotA = mkPlot(1.3, 0.78, false), plotB = mkPlot(3.9, 0.12, true);

  // pit-bottom questions: loose filling (left), soft patch (centre), water (right)
  const loose = new THREE.Group(); root.add(loose); { const r = rng(21); for (let i = 0; i < 9; i++) { const s = 0.05 + r() * 0.06; const b = block(s, s * 0.7, s, std(i % 2 ? PP.concrete : PP.soilDark, 0.95), { r: 0.01, at: V(-2.4 + lerp(-0.3, 0.3, r()), PB + s * 0.35, lerp(-1.66, -1.36, r())) }); b.rotation.y = r() * 3; loose.add(b); } }
  const softP = span(-0.26, 0.18, PB, PB + 0.03, -1.62, -1.36, std(PP.soilDark, 1), 0.012); root.add(softP);
  const water = span(2.4 - 0.41, 2.4 + 0.41, PB, PB + 0.05, -1.71, ZC - 0.004, waterMat, 0.005); root.add(water);

  // exploded-stack ghost guides for the centre pit
  const pitGuides = ghostGuides([[-HP, -1.715], [HP, -1.715], [HP, ZC], [-HP, ZC]], PB, 2.75, { color: PAL.ink, opacity: 0.4 }); root.add(pitGuides);
  const pgMat = pitGuides.children[0].material;
  const EX = { pcc: 1.0, mat: 1.5, foot: 2.0 };

  // ---------- update (pure in t) ----------
  function update(t) {
    const on = t >= from, after = t >= to;
    // opener house: explode on "stands", close on "walls", lift away on "look"
    { const eu = prog(t, T.stands, 1.3) * (1 - prog(t, T.walls, 1.0)); explode([plinthH, wallsH, roofH], { axis: 'y', gap: 0.5, u: eu, base: 0.45 });
      const out = ease(prog(t, T.look, 1.0)); houseG.visible = out < 0.999; const hs = Math.max(0.001, 1 - out); houseG.position.set(0, TOP * (1 - hs) + 2.2 * out, -2.75 * (1 - hs)); houseG.scale.setScalar(hs);
      const ga = ease(eu) * 0.45 * (1 - out); hgMat.opacity = ga; houseGuides.visible = ga > 0.01; }
    // footings: opener (present, orange on "foundation") → rewind on "marking" → base / footing pours later
    const of = 1 - ease(prog(t, T.mark, 0.9));
    const gPcc = ease(prog(t, T.plain - 0.1, 1.0)), gFoot = ease(prog(t, T.concreted, 0.8));
    const E = ease(prog(t, T.steel, 1.0)) * (1 - ease(prog(t, T.placed, 0.6))), Ef = ease(prog(t, T.steel, 1.0)) * (1 - ease(prog(t, T.concreted, 0.6)));
    const hotFoot = t >= T.found && t < T.walls;
    // the quiet mistake on the right footing
    const mS = ease(prog(t, T.smaller, 0.5)), mH = ease(prog(t, T.shallower, 0.5)), mL = ease(prog(t, T.fewer, 0.6)), back = ease(prog(t, T.written, 0.6));
    const mistake = t >= T.smaller && t < T.written + 0.3, teal = t >= T.written + 0.3 && t < T.confirm;
    pits.forEach((p, i) => {
      const pccS = Math.max(of, gPcc), b0 = PB + 0.06 * pccS;
      let footS = Math.max(of, gFoot); if (i === 1 && t >= T.steel) footS = 1;
      setY(p.pcc, PB, b0, 0.06);
      let fTop = b0 + 0.26 * footS; if (i === 2) fTop = b0 + 0.26 * footS * (1 - 0.4 * mH * (1 - back));
      setY(p.foot, b0, fTop, 0.26);
      p.foot.scale.x = i === 2 ? 1 - 0.3 * mS * (1 - back) : 1;
      if (i === 1) { p.pcc.position.y += EX.pcc * E; p.foot.position.y += EX.foot * Ef; }
      if (i === 2) p.foot.position.y += 0.75 * mL * (1 - back);
      p.foot.material = hotFoot ? M.orange : i === 2 && mistake ? redMat : i === 2 && teal ? tealMat : p.footMats;
      p.pcc.material = hotFoot ? M.orange : p.pccMats;
      // plug: fills from the stack top during the opener; dug out on "excavation"
      const dig = ease(prog(t, T.exc - 0.2 + i * 0.3, 1.8)); const plugTop = TOP - (TOP - PB) * dig; const plugBot = PB + (FT - PB) * of;
      setY(p.plug, plugBot, Math.max(plugBot, plugTop), TOP - PB);
      // steel mats
      const showFew = i === 2 && t >= T.fewer && t < T.written;
      if (i === 1) { p.mat.visible = on && t >= T.steel; p.mat.position.y = EX.mat * E; }
      else { const u = prog(t, T.placed + (i % 3) * 0.08 + (i > 2 ? 0.25 : 0), 0.5); p.mat.visible = u > 0 && !showFew; snap(p.mat, Math.max(0, u), { drop: 0.9, settle: 0.01 }); }
      // starter bars
      const su = ease(prog(t, T.concreted + 0.3 + i * 0.05, 0.6)); p.starter.visible = su > 0.001; p.starter.scale.set(1, Math.max(0.001, su), 1); p.starter.position.y = (i === 2 ? 0 : 0) + 0.4 * (1 - su);
    });
    fewMat.visible = t >= T.fewer && t < T.written; if (fewMat.visible) fewMat.position.y = 0;
    starterHot.forEach((b) => (b.material = t >= T.steel2 && t < to ? M.orange : steelMat));
    // setting out prints
    { const a = vis(t, T.foots, T.exc + 0.2, 0.5, 0.5); setOp(prints, a * 0.95); }
    { const u = ease(prog(t, T.set, 0.9)), a = u * (1 - ease(prog(t, T.exc - 0.1, 0.5))); setOp(cl, a); cl.scale.set(1, 1, 1); cl.children.forEach((m) => (m.scale.x = Math.max(0.001, u))); }
    { const a = vis(t, T.error, T.check + 1.2, 0.4, 0.4); setOp(redG, a * 0.95); ghostBox.material.opacity = a * vis(t, T.whole - 0.1, 1e9, 0.4, 0.1) * 0.95;
      redG.position.x = 0.38 * ease(prog(t, T.error, 0.8)) * (1 - ease(prog(t, T.check, 0.8))); }
    pegs.forEach((b, i) => { const u = prog(t, T.pegs + i * 0.06, 0.45); const out = pegSpots[i][2] === 0 ? ease(prog(t, T.exc - 0.4, 0.6)) : 0; b.visible = on && u > 0 && out < 0.999; snap(b, Math.max(0, u), { drop: 0.7, settle: 0.015 }); b.scale.set(1, Math.max(0.001, 1 - out), 1); });
    { const a = vis(t, T.pegs + 0.6, T.exc, 0.5, 0.4); stringMat.opacity = a; strings.visible = a > 0.01; }
    { const u = prog(t, T.ref, 0.5); bench.visible = on && u > 0; snap(bench, Math.max(0, u), { drop: 0.6, settle: 0.015 }); }
    // sheets
    grow(drawing, on ? prog(t, T.mark, 0.5) : 0); setAngle(drawing, 76 * ease(prog(t, T.pos, 0.9)));
    grow(approval, on ? prog(t, T.written - 0.3, 0.4) : 0); setAngle(approval, 76 * ease(prog(t, T.written, 0.8)));
    // excavation extras
    { const u = ease(prog(t, T.exc, 2.6)); spoil.visible = u > 0.01; spoil.scale.set(Math.max(0.001, 0.4 + 0.6 * u), Math.max(0.001, u), Math.max(0.001, 0.4 + 0.6 * u)); spoil.position.y = 0.375 * u; }
    { const a = vis(t, T.loads, T.two - 0.3, 0.4, 0.4); loadsBox.material.opacity = a * 0.9; loadsBox.visible = a > 0.01; }
    { const u = prog(t, at('S21_12', 'soil', 1) - 0.3, 0.5); core.visible = on && u > 0; snap(core, Math.max(0, u), { drop: 0.6, settle: 0.015 }); }
    // two plots: rise on "two plots", sink on "pause"
    [plotA, plotB].forEach((P, i) => { const u = prog(t, T.two + i * 0.3, 0.55), s = 1 - ease(prog(t, T.pause - 0.6, 0.7)); P.g.visible = on && u > 0 && s > 0.002;
      if (!P.g.visible) return; snap(P.g, Math.min(1, u), { drop: 0.8, settle: 0.02 }); P.g.scale.set(1, Math.max(0.001, s), 1); P.lab.material.opacity = ease(prog(t, T.two + 0.4 + i * 0.3, 0.4)) * s; });
    // pit-bottom questions (cleared on "cleaned")
    const clr = 1 - ease(prog(t, T.clean, 0.6));
    { const u = ease(prog(t, T.loose, 0.4)) * clr; loose.visible = u > 0.01; loose.scale.setScalar(Math.max(0.001, u)); loose.position.set(-2.4 * (1 - u), PB * (1 - u), -1.5 * (1 - u)); }
    { const u = ease(prog(t, T.soft, 0.4)) * clr; softP.visible = u > 0.01; softP.scale.set(1, Math.max(0.001, u), 1); }
    { const u = ease(prog(t, T.water, 0.5)) * clr; waterMat.opacity = 0.8 * u; water.visible = u > 0.01; }
    { const a = ease(E > 0 ? Math.max(E, Ef) : Ef) * 0.5; pgMat.opacity = a; pitGuides.visible = a > 0.01; }
    if (after) { prints.visible = false; cl.visible = false; redG.visible = false; strings.visible = false; loadsBox.visible = false; pitGuides.visible = false; houseGuides.visible = false; }
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    // S21_1–4
    L(hp(2.6, 0.48, ZC), { dx: 40, dy: -150 }, 'FOUNDATION', { side: 1, hot: true, sub: 'YOU WILL NEVER SEE IT AGAIN' }, vis(t, T.found + 0.1, T.walls + 0.4, 0.3, 0.4));
    L(hp(-3.4, 0.6, ZC), { dx: -40, dy: -230 }, 'FRONT FACE CUT AWAY', { side: -1 }, vis(t, T.stands + 0.6, T.found, 0.3, 0.3));
    // S21_5–7 setting out
    L(sheetPoint(drawing, 0.5, 1.0, 0.02), { dx: -40, dy: -120 }, 'STRUCTURAL DRAWING', { side: -1, sub: 'SAMPLE' }, vis(t, T.pos + 0.6, T.lines, 0.3, 0.4));
    L(hp(-2.4 + HP, YT, -3.3 - HP), { dx: 60, dy: -110 }, 'FOOTING POSITIONS', { side: 1 }, vis(t, T.foots + 0.3, T.set + 0.2, 0.3, 0.3));
    L(hp(1.2, YT, -3.3), { dx: 90, dy: -120 }, 'CENTRE LINES', { side: 1, hot: true }, vis(t, T.set + 0.5, T.error, 0.3, 0.3));
    L(hp(3.85, YS + 0.05, -3.3), { dx: 70, dy: -90 }, 'PEGS + LINES', { side: 1 }, vis(t, T.pegs + 0.4, T.error, 0.3, 0.3));
    L(hp(5.0, 0.42, -2.3), { dx: 80, dy: -60 }, 'REFERENCE LEVEL', { side: 1 }, vis(t, T.ref + 0.4, T.error, 0.3, 0.3));
    // S21_8–9 mistake → check
    { const a = vis(t, T.error + 0.4, T.check + 0.6, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(0.38 + 2.9, TOP + 1.3, -1.45)); L(q, { dx: 80, dy: -80 }, 'SET-OUT ERROR', { side: 1, color: COL.red, sub: 'THE WHOLE HOUSE MOVES' }, a); env.cross(q[0] - 30, q[1] + 40, 14, a, COL.red); } }
    { const a = vis(t, T.against - 0.2, T.exc, 0.3, 0.4); if (a > 0) {
      PXs.forEach((x, i) => [-3.3, ZC - 0.03].forEach((z, j) => { const q = env.proj(hp(x, YT, z)); env.tick(q[0], q[1] - 18, 13, ease(prog(t, T.against + (i + j * 3) * 0.1, 0.4)) * a, COL.teal, 4); }));
      const q = env.proj(sheetPoint(drawing, 0.82, 0.8, 0.04)); env.tick(q[0], q[1], 20, ease(prog(t, T.against, 0.45)) * a, COL.teal, 5);
      L(q, { dx: -60, dy: -100 }, 'CHECKED AGAINST THE DRAWING', { side: -1, color: COL.teal, sub: 'BEFORE THE FIRST PIT' }, a); } }
    // S21_10–12 excavation: depth + size bracket (the one orange idea), soil, loads, soil test
    { const a = vis(t, T.depth, T.soil, 0.3, 0.4); if (a > 0) { const q0 = env.proj(hp(HP + 0.12, TOP, ZC)), q1 = env.proj(hp(HP + 0.12, PB, ZC)), w0 = env.proj(hp(-HP, PB - 0.08, ZC)), w1 = env.proj(hp(HP, PB - 0.08, ZC));
      const kd = ease(prog(t, T.depth, 0.5)), ks = ease(prog(t, at('S21_11', 'size'), 0.5));
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.orange; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(q0[0] - 8, q0[1]); ctx.lineTo(q0[0] + 8, q0[1]); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(lerp(q0[0], q1[0], kd), lerp(q0[1], q1[1], kd)); if (kd > 0.98) { ctx.moveTo(q1[0] - 8, q1[1]); ctx.lineTo(q1[0] + 8, q1[1]); } ctx.stroke();
      if (ks > 0) { ctx.beginPath(); ctx.moveTo(w0[0], w0[1] - 8); ctx.lineTo(w0[0], w0[1] + 8); ctx.moveTo(w0[0], w0[1]); ctx.lineTo(lerp(w0[0], w1[0], ks), lerp(w0[1], w1[1], ks)); if (ks > 0.98) { ctx.moveTo(w1[0], w1[1] - 8); ctx.lineTo(w1[0], w1[1] + 8); } ctx.stroke(); }
      ctx.restore(); L([(q0[0] + q1[0]) / 2 + 4, (q0[1] + q1[1]) / 2], { dx: 110, dy: -150 }, 'DEPTH + SIZE', { side: 1, hot: true, sub: "YOUR ENGINEER'S DESIGN" }, a * ease(prog(t, T.designed - 0.3, 0.4))); } }
    L(hp(-3.4, 0.55, ZC), { dx: 20, dy: -240 }, 'YOUR SOIL', { side: 1 }, vis(t, T.soil + 0.1, T.two - 0.4, 0.3, 0.4));
    L(hp(-2.9, TOP + 1.3, -1.45), { dx: 40, dy: -110 }, 'LOADS OF YOUR HOUSE', { side: 1 }, vis(t, T.loads + 0.3, T.two - 0.4, 0.3, 0.4));
    L(hp(5.1, 0.88, -3.6), { dx: 60, dy: -110 }, 'SOIL TEST', { side: 1, sub: 'WHAT IT FOUND' }, vis(t, T.test, T.two - 0.4, 0.3, 0.4));
    // S21_13–14 two plots
    L(hp(1.3, 1.1, ZP + 0.5), { dx: -40, dy: -120 }, 'SHALLOWER HERE', { side: -1 }, vis(t, T.road, T.pause - 0.4, 0.3, 0.4));
    L(hp(3.9, 0.2, ZP + 0.53), { dx: 120, dy: -170 }, 'DEEPER HERE', { side: 1, sub: 'SAME ROAD · RELATIVE ONLY' }, vis(t, T.road + 0.5, T.pause - 0.4, 0.3, 0.4));
    { const a = vis(t, T.copy - 0.2, T.pause - 0.2, 0.3, 0.4); if (a > 0) { const w = env.chip("COPYING A NEIGHBOUR'S DEPTH", 1120, 250, { kind: 'red', a, size: 22 }); env.cross(1120 + w + 26, 250, 13, a * ease(prog(t, T.copy + 0.2, 0.3)), COL.red); } }
    // S21_15–19 pit bottom
    env.chip('PAUSE · BEFORE ANYTHING GOES IN', 1120, 250, { kind: 'label', a: vis(t, T.pause, T.firm, 0.3, 0.4), size: 22 });
    { const a = vis(t, T.bottom - 0.2, T.decide, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(0, PB + 0.01, -1.5)); env.ring(q, t, T.bottom, COL.teal, 10, 70);
      L(q, { dx: 60, dy: -230 }, 'ENGINEER SEES THE PIT BOTTOM', { side: 1, color: COL.teal }, a); } }
    L(hp(-0.15, PB + 0.02, -1.42), { dx: -70, dy: -170 }, 'FIRM, AS EXPECTED?', { side: -1 }, vis(t, T.firm, T.clean, 0.3, 0.4));
    L(hp(-2.4, PB + 0.06, -1.45), { dx: -60, dy: -140 }, 'LOOSE FILLING?', { side: -1 }, vis(t, T.loose + 0.2, T.clean, 0.3, 0.4));
    L(hp(2.4, PB + 0.05, -1.45), { dx: 120, dy: -40 }, 'WATER?', { side: 1 }, vis(t, T.water + 0.2, T.clean, 0.3, 0.4));
    L(hp(0.1, PB + 0.03, -1.55), { dx: 150, dy: -80 }, 'SOFT PATCH?', { side: 1 }, vis(t, T.soft + 0.2, T.clean, 0.3, 0.4));
    env.chip('DECIDE NOW · NOT AFTER THE POUR', 1120, 250, { kind: 'orange', a: vis(t, T.decide, T.clean, 0.3, 0.4), size: 22 });
    // S21_20–22 base, explode, steel, concrete
    L(hp(2.4 + HP, PC, ZC), { dx: 90, dy: -175 }, 'PLAIN CONCRETE BASE', { side: 1, sub: 'USUALLY A THIN LAYER' }, vis(t, T.plain + 0.4, T.steel, 0.3, 0.3));
    { const E = ease(prog(t, T.steel, 1.0)); const a0 = vis(t, T.steel + 0.5, T.placed, 0.3, 0.3);
      L(hp(HP, PB, ZC), { dx: 210, dy: 10 }, 'PIT BOTTOM · CLEAN, LEVEL', { side: 1, num: 1 }, a0);
      L(hp(HP, PC + EX.pcc * E, ZC), { dx: 200, dy: -20 }, 'PLAIN CONCRETE BASE', { side: 1, num: 2 }, a0 * ease(prog(t, T.steel + 0.7, 0.3)));
      L(hp(0.33, 0.41 + EX.mat * E, ZC - 0.05), { dx: 220, dy: -40 }, 'FOOTING STEEL', { side: 1, num: 3 }, a0 * ease(prog(t, T.steel + 0.9, 0.3)));
      L(hp(HP, FT + EX.foot * E, ZC), { dx: 190, dy: -60 }, 'FOOTING CONCRETE', { side: 1, num: 4 }, vis(t, T.steel + 1.1, T.concreted, 0.3, 0.3)); }
    { const a = vis(t, T.checked, T.quiet, 0.2, 0.4); if (a > 0) { [0, 2].forEach((i) => { const q = env.proj(hp(PXs[i], 0.42, -1.5)); env.tick(q[0], q[1] - 30, 16, ease(prog(t, T.checked + i * 0.06, 0.4)) * a, COL.teal, 4); });
      env.chip('STEEL CHECKED · BEFORE THE POUR', 1120, 250, { kind: 'teal', a, size: 22 }); } }
    // S21_23–25 the quiet mistake → written approval
    { const mk = [[T.smaller, 'A LITTLE SMALLER'], [T.shallower, 'A LITTLE SHALLOWER'], [T.fewer, 'FEWER BARS']]; mk.forEach(([t0, s], k) => {
      const a = vis(t, t0 + 0.2, T.written, 0.3, 0.4); if (a <= 0) return; const p = k === 2 ? hp(2.4 + 0.3, 0.41, -1.45) : hp(2.4 + 0.29, 0.5, ZC);
      L(p, { dx: 150 + k * 10, dy: -230 + k * 70 }, s, { side: 1, color: COL.red }, a); });
      const a = vis(t, T.fewer + 0.4, T.written, 0.3, 0.4); env.chip('"IT\'S ENOUGH"', 1120, 250, { kind: 'red', a, size: 22 }); }
    { const a = vis(t, T.written + 0.3, T.confirm + 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(approval, 0.72, 0.84, 0.04)); env.tick(q[0], q[1] - 6, 20, ease(prog(t, T.written + 0.5, 0.45)) * a, COL.teal, 5);
      L(q, { dx: -110, dy: -150 }, 'CHANGE ONLY WITH', { side: -1, color: COL.teal, sub: "YOUR ENGINEER'S WRITTEN APPROVAL" }, a); } }
    // S21_26–27
    L(hp(0, TOP + 0.02, -2.2), { dx: 60, dy: -200 }, 'YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'EVERY FOUNDATION DETAIL' }, vis(t, T.eng - 0.1, T.next + 0.3, 0.3, 0.4));
    L(hp(2.46, 1.45, ZC - 0.1), { dx: 80, dy: -120 }, 'STEEL INSIDE', { side: 1, hot: true, sub: 'NEXT' }, vis(t, T.steel2, to + 0.2, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['EXPLODE', 'SNAP', 'UNFOLD'],
    keys: [
      K(from, N, { dx: 0.6, fy: 1.5, fz: -2.4, yaw: -24, pitch: 26, dist: 23, tx: 1180, ty: 600 }),
      K(T.stands + 0.2, N, { dx: 0.6, fy: 2.0, fz: -2.4, yaw: -24, pitch: 25, dist: 22, tx: 1180, ty: 610 }),
      K(T.walls, N, { dx: 0.6, fy: 1.6, fz: -2.4, yaw: -23, pitch: 24, dist: 20.5, tx: 1180, ty: 610 }),
      K(T.look, N, { dx: 0.3, fy: 0.7, fz: -1.6, yaw: -18, pitch: 22, dist: 15.5, tx: 1180, ty: 600 }),
      K(T.mark, N, { dx: 1.4, fy: 0.8, fz: -0.6, yaw: -22, pitch: 34, dist: 24, tx: 1200, ty: 580 }),
      K(T.set - 0.4, N, { dx: 0.9, fy: 1.0, fz: -2.1, yaw: -20, pitch: 44, dist: 21, tx: 1190, ty: 550 }),
      K(T.ref, N, { dx: 0.8, fy: 1.0, fz: -2.4, yaw: -21, pitch: 42, dist: 20.5, tx: 1190, ty: 580 }),
      K(T.error, N, { dx: 0.5, fy: 1.1, fz: -2.4, yaw: -21, pitch: 41, dist: 21, tx: 1180, ty: 600 }),
      K(T.check, N, { dx: 1.6, fy: 0.9, fz: -0.8, yaw: -21, pitch: 38, dist: 24.5, tx: 1210, ty: 590 }),
      K(T.exc - 0.3, N, { dx: 0.0, fy: 0.8, fz: -2.2, yaw: -22, pitch: 31, dist: 19, tx: 1180, ty: 600 }),
      K(T.depth - 0.3, N, { dx: 0.4, fy: 0.6, fz: -1.5, yaw: -15, pitch: 17, dist: 12.5, tx: 1180, ty: 600 }),
      K(T.soil - 0.2, N, { dx: 0.8, fy: 1.3, fz: -2.3, yaw: -22, pitch: 25, dist: 21, tx: 1180, ty: 620 }),
      K(T.two - 1.3, N, { dx: 0.8, fy: 1.3, fz: -2.3, yaw: -22, pitch: 25, dist: 20.6, tx: 1180, ty: 620 }),   // review: hold (labels were dragged left under the text column)
      K(T.two, N, { dx: 2.6, fy: 0.5, fz: 1.6, yaw: -20, pitch: 28, dist: 14.5, tx: 1200, ty: 640 }),
      K(T.copy, N, { dx: 2.6, fy: 0.5, fz: 1.6, yaw: -20, pitch: 28, dist: 14, tx: 1200, ty: 650 }),
      K(T.pause - 0.2, N, { dx: 0.0, fy: 0.6, fz: -1.6, yaw: -16, pitch: 30, dist: 14.5, tx: 1180, ty: 640 }),
      K(T.firm, N, { dx: 0.0, fy: 0.5, fz: -1.6, yaw: -15, pitch: 33, dist: 13.5, tx: 1180, ty: 650 }),
      K(T.decide, N, { dx: 0.0, fy: 0.5, fz: -1.6, yaw: -15, pitch: 33, dist: 13, tx: 1180, ty: 650 }),
      K(T.clean, N, { dx: 0.4, fy: 0.6, fz: -1.6, yaw: -16, pitch: 28, dist: 14.5, tx: 1180, ty: 650 }),
      K(T.steel - 0.3, N, { dx: 0.7, fy: 1.35, fz: -1.5, yaw: -17, pitch: 20, dist: 13.5, tx: 1150, ty: 600 }),
      K(T.placed + 0.2, N, { dx: 0.5, fy: 0.9, fz: -1.6, yaw: -17, pitch: 26, dist: 14.5, tx: 1180, ty: 620 }),
      K(T.smaller - 0.4, N, { dx: 2.0, fy: 0.8, fz: -1.2, yaw: -17, pitch: 24, dist: 13.5, tx: 1150, ty: 640 }),
      K(T.written - 0.6, N, { dx: 2.8, fy: 0.7, fz: -0.6, yaw: -18, pitch: 25, dist: 14, tx: 1160, ty: 630 }),
      K(T.confirm, N, { dx: 0.6, fy: 1.0, fz: -1.4, yaw: -23, pitch: 30, dist: 23, tx: 1180, ty: 610 }),
      K(T.next, N, { dx: 2.2, fy: 1.0, fz: -1.4, yaw: -24, pitch: 29, dist: 24, tx: 1180, ty: 600 }),
      K(Math.max(T.next + 1.4, to - 0.2), N, { dx: 3.2, fy: 1.0, fz: -1.3, yaw: -25, pitch: 29, dist: 25, tx: 1180, ty: 600 }),
    ],
    heads: [
      [from, 'It all stands on *something*.', 'Something you will never see again.'],
      [at('S21_2'), 'That is the *foundation*.'],
      [at('S21_3'), 'Hidden once the walls *rise*.', 'Once the walls go up, nobody looks at it.'],
      [at('S21_4'), 'So look *closely* now.'],
      [at('S21_5'), 'It starts with *marking* out.', 'Column and footing positions, from the structural drawing.'],
      [at('S21_7'), 'Lines, pegs, a *level*.', 'Fixed before anyone digs.'],
      [at('S21_8'), 'Small error, whole house *moves*.'],
      [at('S21_9'), 'Check the centre *lines*.', 'Against the drawing, before the first pit is opened.'],
      [at('S21_10'), 'Then comes *excavation*.', 'Depth and size as your engineer designed.'],
      [at('S21_12'), 'The design *depends*.', "On your soil, your house's loads, and sometimes the soil test."],
      [at('S21_13'), 'Same road, different *foundations*.', 'No standard depth to copy from a neighbour.'],
      [at('S21_15'), 'Pits dug? *Pause*.', 'Ask your engineer to see the pit bottom.'],
      [at('S21_17'), 'Firm, as *expected*?', 'Or loose filling, water, a soft patch?'],
      [at('S21_19'), 'Decide *now*, not later.', 'Not after the concrete is poured.'],
      [at('S21_20'), 'Level, clean, then the *base*.', 'Usually a thin layer of plain concrete first.'],
      [T.steel, 'What goes *inside* the pit.', 'Base, steel, footing concrete, layer by layer.'],
      [at('S21_22'), 'Placed, checked, *concreted*.'],
      [at('S21_23'), 'The common mistake is *quiet*.', 'Smaller, shallower, fewer bars, because "it\'s enough".'],
      [at('S21_25'), 'Only with written *approval*.', "Never accept a footing change without your engineer's written approval."],
      [at('S21_26'), 'Ask your *engineer*.', 'Confirm every foundation detail.'],
      [at('S21_27'), 'Next: the *steel* inside.'],
    ],
    figs: [
      [from, 'Station 21 · the foundation, front face cut away · not to scale'],
      [at('S21_5'), 'Setting out from a sample footing layout · not to scale'],
      [at('S21_10'), 'Excavation, front pits shown in section · not to scale'],
      [at('S21_13'), 'Two plots, one road · relative only, not to scale'],
      [at('S21_15'), 'Pit-bottom check · not to scale'],
      [T.steel, 'Footing exploded: pit bottom, base, steel, concrete · not to scale'],
      [at('S21_23'), 'The quiet mistake · not to scale'],
      [at('S21_26'), 'Foundation ready for the steel checks · not to scale'],
    ],
    notes: [
      [at('S21_5') + 0.6, at('S21_10'), '[CONFIRM THE SETTING-OUT SEQUENCE WITH YOUR ENGINEER]'],
      [at('S21_11') + 0.6, at('S21_15'), '[FOOTING DEPTH AND SIZE: CONFIRM WITH YOUR ENGINEER]'],
      [at('S21_16') + 0.4, at('S21_20'), '[WHEN TO INSPECT THE PIT BOTTOM: CONFIRM WITH YOUR ENGINEER]'],
      [at('S21_21') + 0.4, at('S21_23'), '[PLAIN CONCRETE BASE LAYER: CONFIRM WITH YOUR ENGINEER]'],
      [at('S21_25') + 0.4, to, '[CONFIRM EVERY FOUNDATION DETAIL WITH YOUR ENGINEER]'],
    ],
    words: ['foundation', 'marking', 'centre', 'excavation', 'designed', 'pause', 'decide', 'plain', 'approval', 'engineer', 'steel'],
  };
}
