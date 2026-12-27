// S09 · Budget: how to think about cost — lead verb STACK (data physicalization), support UNFOLD (calculator + quote cards) and
// TURN (money streams into the work timeline). Script: scripts/M01/part_2.md § S09. Demo values only: no digits, rates or percentages.
// Beats (all on the narrator's word via env.tl):
//   S09_1–10  a sand house massing on a plot; "it depends" — size (footprint grows), floors (it gets taller), city, soil, finishes:
//             factor chips light orange one by one · prices change · "one number" crossed red → "think in parts" teal
//   S09_11–19 the massing lifts apart into three slices that slide into three stacks: structure (concrete), services (water blue),
//             finishes (sand); one block drops per item named · structure gets the orange padlock ("never cut corners") · finishes
//             fan out three swatches ("most choice")
//   S09_20–29 eight "usually left out" items drop onto tiles one by one (plot, papers, approval, soil test + drawings, wall + gate,
//             sump + tank, meter + tap, sofa) · "add each one separately": a white EXTRAS stack rises, one block per item
//   S09_30–34 the stacks lift and a dark-glass BUFFER slides under them (orange edges) · prices move, small slivers add up,
//             surprises on site · decided before you start (teal) · not for upgrades (red cross)
//   S09_35–39 calculator card unfolds with a range bar (demo values · no real rates) · three sample quotes unfold, compared line
//             by line · the cheap one has a missing row (red, flashing) → the row is added (teal)
//   S09_40–46 cards fold flat · own savings + loan stacks feed a work timeline printed in front (orange flow lines) · tranches land
//             on the work stages · cost first, contractors second · the loan stack takes the orange, released step by step
// After its window the station keeps its stacks, buffer, extras, flat cards and timeline; chips, red/orange marks are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printLine, printText, flowLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), paperMat = std('#F3EFE6', 0.9), brassMat = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const steelMat = std(PP.steel, 0.55, { metalness: 0.3 }), plasticMat = std('#3E4A57', 0.6), fabricMat = std('#8C7B6A', 0.95);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const dropY = (u, drop) => { u = clamp01(u); const land = 0.82; return u < land ? drop * (1 - easeOut(u / land)) : -0.02 * Math.sin(Math.PI * (u - land) / (1 - land)); };
  const wire = (color) => new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1 }));

  // ---------- layout (station-local) ----------
  const ZL = -2.0, HX = -6.3;                       // depth of the models · house plot
  const SXk = [-3.3, -1.8, -0.3];                    // the three cost stacks
  const EX = [1.6, 3.2, 4.8, 6.4], EZ = [-3.1, -1.2]; // eight "left out" tiles (back row, then front row)
  const XS = 8.5;                                    // EXTRAS stack
  const ZC = 2.3, CX = [1.5, 3.5, 5.1, 6.7];        // calculator + three quotes (front row)
  const ZT = 3.4, TK = [-7.0, -5.0, -3.0, -1.0];    // money timeline (front, left) and its four work-stage ticks

  // ---------- A · plot + sand massing (three slices that later become the base block of each stack) ----------
  const plot = new THREE.Group(); plot.position.set(HX, 0, ZL); root.add(plot);
  plot.add(span(-1.7, 1.7, 0, 0.12, -1.4, 1.4, MAT.soilSide, 0.03), span(-1.62, 1.62, 0.12, 0.16, -1.32, 1.32, MAT.grass, 0.02));
  const SL_H = [0.5, 0.42, 0.42], SL_MAT = [MAT.concrete, MAT.budget[1], MAT.house];
  const slices = SL_H.map(() => { const m = block(1, 1, 1, MAT.house, { r: 0.02 }); root.add(m); return m; });

  // ---------- B · item blocks per group (one per item named) ----------
  const U0 = 0.36, U = 0.2, GAP = 0.03;
  const GROUPS = [
    { name: 'STRUCTURE', nt: ['S09_12', 'structure'], items: [['S09_13', 'Foundation'], ['S09_13', 'columns'], ['S09_13', 'beams'], ['S09_13', 'slabs'], ['S09_13', 'walls']] },
    { name: 'SERVICES', nt: ['S09_14', 'services'], items: [['S09_15', 'Plumbing'], ['S09_15', 'electrical'], ['S09_15', 'water']] },
    { name: 'FINISHES', nt: ['S09_16', 'finishes'], items: [['S09_17', 'Flooring'], ['S09_17', 'doors'], ['S09_17', 'windows'], ['S09_17', 'paint'], ['S09_17', 'kitchen'], ['S09_17', 'bathrooms']] } ];
  GROUPS.forEach((G, i) => { G.t = at(...G.nt); G.blocks = G.items.map(([id, w], k) => { const b = block(1.02, U, 1.02, SL_MAT[i], { r: 0.025 }); root.add(b);
    return { b, t0: at(id, w), y: U0 + GAP + k * (U + GAP) + U / 2, name: w.toUpperCase() }; }); });
  const topOf = (i, t, lift) => { let n = 0; GROUPS[i].blocks.forEach((q) => { if (t >= q.t0 + 0.3) n++; }); return lift + U0 + n * (U + GAP) + (i === 2 ? slivTop(t) : 0); };
  // padlock on the structure stack (orange while "never cut corners", then brass)
  const lock = new THREE.Group(); const lockMeshes = [];
  { const body = block(0.3, 0.24, 0.08, M.orange, { r: 0.02 }); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 8, 20, Math.PI), M.orange); sh.position.y = 0.12;
    lock.add(body, sh); lockMeshes.push(body, sh); } root.add(lock);
  // finish swatches (most choice): three tiles fan out in front of the finishes stack
  const sw = [MAT.tile, timberMat, MAT.house].map((m, k) => { const s = block(0.42, 0.04, 0.42, m, { r: 0.01 }); s.position.set(SXk[2] - 0.5 + k * 0.5, 0.02, ZL + 1.05); root.add(s); return s; });
  // "small changes add up": slivers on the finishes stack
  const sliv = [0, 1, 2].map(() => { const s = block(1.02, 0.06, 1.02, MAT.house, { r: 0.01 }); root.add(s); return s; });
  const slivT = [at('S09_32', 'small'), at('S09_32', 'changes'), at('S09_32', 'add')];
  function slivTop(t) { let n = 0; slivT.forEach((s) => { if (t >= s + 0.3) n++; }); return n * 0.07; }
  const hot = wire(PP.orange); hot.visible = false; root.add(hot);          // orange outline box (structure stack, then EXTRAS)

  // ---------- C · eight usually-excluded items, each on a tile ----------
  const exT = ['S09_21', 'S09_22', 'S09_23', 'S09_24', 'S09_25', 'S09_26', 'S09_27', 'S09_28'].map((id) => at(id) + 0.1);
  const exName = ['THE PLOT', 'DOCUMENTS · ADVOCATE', 'APPROVAL FEES', 'SOIL TEST · DRAWINGS', 'COMPOUND WALL · GATE', 'SUMP · TANK · BOREWELL', 'POWER · WATER CONNECTIONS', 'INTERIORS · FURNITURE'];
  const sampleDoc = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.fillText(title, w * 0.1, h * 0.17);
    for (let i = 0; i < 7; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.3 + i * 0.075), w * (0.8 - (i % 3) * 0.12), h * 0.025); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };
  const ex = exT.map((_, k) => { const g = new THREE.Group(); const tile = new THREE.Group(); tile.position.set(EX[k % 4], 0, EZ[k < 4 ? 0 : 1]); root.add(tile);
    tile.add(span(-0.62, 0.62, 0, 0.05, -0.62, 0.62, MAT.tile, 0.015)); g.position.y = 0.05; tile.add(g); return { tile, g }; });
  { const g = ex[0].g; g.add(span(-0.45, 0.45, 0, 0.1, -0.4, 0.4, MAT.soilSide, 0.02), span(-0.42, 0.42, 0.1, 0.13, -0.37, 0.37, MAT.grass, 0.01));
    [[-0.38, -0.33], [0.38, -0.33], [0.38, 0.33], [-0.38, 0.33]].forEach(([x, z]) => g.add(block(0.05, 0.26, 0.05, timberMat, { r: 0.008, at: V(x, 0.23, z) }))); }
  { const g = ex[1].g; [0, 1, 2, 3].forEach((i) => { const s = block(0.62, 0.025, 0.82, paperMat, { r: 0.005, at: V(0, 0.013 + i * 0.03, 0) }); s.rotation.y = (i - 1.5) * 0.1; g.add(s); }); }
  { const s = unfoldSheet({ w: 0.62, h: 0.82, angle: 72, base: 0.3, px: 200, draw: sampleDoc('APPROVAL') }); s.position.z = 0.1; ex[2].g.add(s); }
  { const g = ex[3].g; const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 24), new THREE.MeshStandardMaterial({ color: '#DDE8F0', roughness: 0.1, transparent: true, opacity: 0.35 })); jar.position.set(-0.2, 0.25, 0); g.add(jar);
    [[PP.soilDark, 0.0, 0.14], [PP.soil, 0.14, 0.28], ['#B99A6E', 0.28, 0.4]].forEach(([c, y0, y1]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, y1 - y0, 24), std(c, 1)); m.position.set(-0.2, (y0 + y1) / 2 + 0.01, 0); g.add(m); });
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 18), paperMat); roll.rotation.z = Math.PI / 2; roll.rotation.y = 0.5; roll.position.set(0.22, 0.06, 0.15); g.add(roll); }
  { const g = ex[4].g; g.add(span(-0.5, -0.1, 0, 0.42, -0.08, 0.08, MAT.brick, 0.01), span(-0.5, -0.1, 0.42, 0.47, -0.1, 0.1, MAT.concrete, 0.01), span(0.38, 0.48, 0, 0.5, -0.06, 0.06, MAT.concrete, 0.01));
    for (let i = 0; i < 4; i++) g.add(span(-0.05 + i * 0.1, -0.03 + i * 0.1, 0.04, 0.4, -0.02, 0.02, steelMat, 0.004)); g.add(span(-0.06, 0.36, 0.33, 0.36, -0.025, 0.025, steelMat, 0.004)); }
  { const g = ex[5].g; g.add(span(-0.5, 0.05, 0, 0.14, -0.4, 0.3, MAT.concrete, 0.015)); const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.46, 24), plasticMat); tank.position.set(0.28, 0.23, -0.1); g.add(tank);
    const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 12), steelMat); bore.position.set(-0.3, 0.29, 0.38); g.add(bore); }
  { const g = ex[6].g; g.add(span(-0.32, -0.26, 0, 0.62, -0.03, 0.03, MAT.concrete, 0.006), span(-0.46, -0.12, 0.34, 0.6, 0.03, 0.15, std('#C9CDD2', 0.6), 0.015), span(-0.4, -0.18, 0.44, 0.54, 0.151, 0.16, std('#2B3440', 0.3), 0.004));
    g.add(span(0.2, 0.26, 0, 0.42, -0.03, 0.03, steelMat, 0.008), span(0.2, 0.46, 0.38, 0.43, -0.03, 0.03, steelMat, 0.008), span(0.42, 0.47, 0.3, 0.42, -0.03, 0.03, steelMat, 0.008)); }
  { const g = ex[7].g; g.add(span(-0.5, 0.3, 0.04, 0.2, -0.25, 0.15, fabricMat, 0.03), span(-0.5, 0.3, 0.2, 0.44, -0.25, -0.12, fabricMat, 0.03), span(-0.56, -0.44, 0.04, 0.3, -0.25, 0.15, fabricMat, 0.02), span(0.24, 0.36, 0.04, 0.3, -0.25, 0.15, fabricMat, 0.02));
    g.add(span(0.12, 0.48, 0.14, 0.18, 0.25, 0.5, timberMat, 0.01), span(0.15, 0.19, 0, 0.14, 0.28, 0.32, timberMat, 0.005), span(0.41, 0.45, 0, 0.14, 0.43, 0.47, timberMat, 0.005)); }
  // EXTRAS stack (white): one block per item, on "add each one separately"
  const xT0 = at('S09_29', 'add');
  const xs = exT.map((_, k) => { const b = block(1.0, 0.16, 1.0, M.model, { r: 0.02, at: V(XS, 0.08 + k * 0.185, ZL - 0.2) }); root.add(b); return b; });
  const xsTop = 8 * 0.185;

  // ---------- D · buffer (dark glass) slides under the three stacks ----------
  const BH = 0.32, BW = 4.5, BD = 1.5, BXc = (SXk[0] + SXk[2]) / 2;
  const glass = new THREE.MeshStandardMaterial({ color: '#16263C', roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.8 });
  const buffer = new THREE.Group(); buffer.add(new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BD), glass));
  const bEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(BW, BH, BD)), new THREE.LineBasicMaterial({ color: PP.orange, transparent: true, opacity: 1 })); buffer.add(bEdge);
  buffer.children[0].castShadow = true; buffer.children[0].receiveShadow = true; root.add(buffer);
  const tBuf = at('S09_30', 'buffer');

  // ---------- E · calculator card + three sample quotes (UNFOLD) ----------
  const calc = unfoldSheet({ w: 1.3, h: 1.0, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`;
    x.fillText('COST CALCULATOR', w * 0.08, h * 0.16); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.055)}px Plex`; x.fillText('ROUGH STARTING RANGE', w * 0.08, h * 0.3);
    for (let i = 0; i < 3; i++) { x.fillStyle = ink(0.14); x.fillRect(w * 0.08, h * (0.38 + i * 0.08), w * (0.62 - i * 0.1), h * 0.03); }
    x.strokeStyle = ink(0.6); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.08, h * 0.72); x.lineTo(w * 0.92, h * 0.72); x.stroke();
    x.fillStyle = PP.orange; x.fillRect(w * 0.34, h * 0.69, w * 0.34, h * 0.06); x.fillStyle = ink(0.8); x.fillRect(w * 0.34 - 2, h * 0.66, 4, h * 0.12); x.fillRect(w * 0.68 - 2, h * 0.66, 4, h * 0.12);
    x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText('DEMO VALUES · NO REAL RATES', w * 0.08, h * 0.86);
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); } });
  calc.position.set(CX[0], 0, ZC); root.add(calc);
  const QROWS = ['STRUCTURE', 'SERVICES', 'FINISHES', 'COMPOUND WALL', 'SUMP · TANK', 'CONNECTIONS'];
  const rowV = (k) => 1 - (0.3 + k * 0.1);           // row k centre, as v from the hinge (0) to the top edge (1)
  const quote = (name, skip) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText(name, w * 0.08, h * 0.13);
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAME SCOPE · DEMO VALUES', w * 0.08, h * 0.2);
    QROWS.forEach((r, k) => { if (k === skip) return; const y = h * (0.3 + k * 0.1); x.fillStyle = ink(0.75); x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText(r, w * 0.08, y + h * 0.015);
      x.fillStyle = ink(0.16); x.fillRect(w * 0.66, y - h * 0.012, w * 0.26, h * 0.026); x.fillStyle = ink(0.12); x.fillRect(w * 0.08, y + h * 0.035, w * 0.84, 2); });
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const QW = 1.05, QH = 1.35;
  const quotes = ['QUOTE A', 'QUOTE B', 'QUOTE C'].map((n, i) => { const s = unfoldSheet({ w: QW, h: QH, angle: 0, base: 0.4, px: 240, draw: quote(n, i === 2 ? 3 : -1) }); s.position.set(CX[i + 1], 0, ZC); root.add(s); return s; });
  const rowMesh = (color) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(QW * 0.84, QH * 0.06), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0 })); m.position.set(0, QH * rowV(3), 0.005); quotes[2].userData.pivot.add(m); return m; };
  const redRow = rowMesh(COL.red), tealRow = rowMesh(COL.teal);
  const tQ = at('S09_37', 'quotes'), tLine = at('S09_38', 'line'), tMiss = at('S09_39', 'cheaper'), tFix = at('S09_39', 'out') + 0.15, tFold = at('S09_40', 'budget');

  // ---------- F · money: own savings + loan stacks, timeline of work stages, tranches (TURN) ----------
  const tl0 = printLine(-8.6, ZT, -0.3, ZT, 0.05, PAL.ink, 0.999, 0.004); root.add(tl0);
  const ticks = TK.map((x) => { const l = printLine(x, ZT - 0.22, x, ZT + 0.22, 0.04, PAL.ink, 0.999, 0.005); root.add(l); return l; });
  const tlText = printText('WORK STAGES', { size: 0.26, weight: 600, spacing: 0.14, color: PP.label }); tlText.position.set(-4.0, 0.005, ZT + 0.75); root.add(tlText);
  const mStack = (x, z, n) => { const g = new THREE.Group(); g.position.set(x, 0, z); for (let i = 0; i < n; i++) g.add(block(0.8, 0.18, 0.6, M.model, { r: 0.02, at: V(0, 0.09 + i * 0.205, 0) })); root.add(g); return g; };
  const sav = mStack(-9.3, ZT - 1.25, 3), loan = mStack(-9.3, ZT + 1.25, 4);
  const loanMeshes = loan.children;
  const fSav = flowLine([V(-8.85, 0.012, ZT - 1.05), V(-8.4, 0.012, ZT - 0.25), V(-7.4, 0.012, ZT - 0.12), V(-0.4, 0.012, ZT - 0.12)], { color: PP.orange, width: 0.05, dash: 0.16, gap: 0.1, normal: V(0, 1, 0), arrows: 3 });
  const fLoan = flowLine([V(-8.85, 0.012, ZT + 1.05), V(-8.4, 0.012, ZT + 0.25), V(-7.4, 0.012, ZT + 0.12), V(-0.4, 0.012, ZT + 0.12)], { color: PP.orange, width: 0.05, dash: 0.16, gap: 0.1, normal: V(0, 1, 0), arrows: 3 });
  root.add(fSav, fLoan);
  const flowMat = (f) => { let m = null; f.traverse((o) => { if (o.material && !m) m = o.material; }); return m; };
  const fmS = flowMat(fSav), fmL = flowMat(fLoan); [fmS, fmL].forEach((m) => { m.transparent = true; });
  const tr = TK.map((x) => { const b = block(0.42, 0.14, 0.42, M.model, { r: 0.02, at: V(x, 0.07 + 0.004, ZT - 0.55) }); root.add(b); return b; });
  const trT = [at('S09_43', 'each'), at('S09_43', 'part'), at('S09_43', 'money'), at('S09_43', 'available')];
  const tStep = at('S09_46', 'released');
  const calm = new THREE.Color(PP.label), orangeC = new THREE.Color(PP.orange);

  function update(t) {
    root.visible = t >= from - 0.01;
    if (!root.visible) return;
    const live = t < to;
    // ---- A: massing, then slices → stacks ----
    const fs = lerp(0.84, 1, ease(prog(t, at('S09_4', 'size'), 0.7))), fh = lerp(0.72, 1, ease(prog(t, at('S09_5', 'floors'), 0.7)));
    const tSplit = at('S09_11', 'splitting'), ue = ease(prog(t, tSplit, 0.8));
    const lift = 0.34 * ease(prog(t, tBuf - 0.15, 0.5));
    let yb = 0.16;
    slices.forEach((m, i) => { const h = SL_H[i] * fh; const hy = yb + h / 2 + i * 0.32 * ue; yb += h;
      const um = ease(prog(t, GROUPS[i].t, 0.9));
      const px = lerp(HX, SXk[i], um), py = lerp(hy, lift + U0 / 2, um) + Math.sin(Math.PI * um) * 0.5, pz = ZL;
      m.position.set(px, py, pz); m.scale.set(lerp(2.6 * fs, 1.1, um), lerp(h, U0, um), lerp(2.0 * fs, 1.1, um));
      m.material = ue > 0.3 ? SL_MAT[i] : MAT.house; m.visible = true; });
    // item blocks
    GROUPS.forEach((G, i) => G.blocks.forEach((q) => { const u = (t - q.t0) / 0.45; q.b.visible = u > 0; if (u <= 0) return; q.b.position.set(SXk[i], lift + q.y + dropY(u, 0.8), ZL); }));
    sliv.forEach((s, k) => { const u = (t - slivT[k]) / 0.4; s.visible = u > 0; if (u <= 0) return; const base = lift + U0 + GROUPS[2].blocks.length * (U + GAP); s.position.set(SXk[2], base + 0.035 + k * 0.07 + dropY(u, 0.6), ZL); });
    // padlock + swatches
    { const t0 = at('S09_18', 'never'); const u = prog(t, t0 - 0.1, 0.45); lock.visible = u > 0; lock.scale.setScalar(Math.max(0.001, easeOut(u)));
      lock.position.set(SXk[0], lift + 0.62, ZL + 0.58); const m = t < at('S09_19') ? M.orange : brassMat; lockMeshes.forEach((o) => (o.material = m)); }
    sw.forEach((s, k) => { const u = prog(t, at('S09_19', 'choice') - 0.2 + k * 0.12, 0.45); s.visible = u > 0; s.position.y = 0.02 + dropY(u, 0.5); s.rotation.y = (k - 1) * 0.25 * ease(u); });
    // orange outline: structure stack (S09_18 → S09_19), EXTRAS stack ("separately" → buffer)
    { const sT = at('S09_18'), sE = at('S09_19'); const xA = at('S09_29', 'separately'), xB = tBuf - 0.2;
      if (t >= sT && t < sE) { const top = topOf(0, t, lift); hot.visible = true; hot.position.set(SXk[0], top / 2, ZL); hot.scale.set(1.2, top + 0.08, 1.2); }
      else if (t >= xA && t < xB) { hot.visible = true; hot.position.set(XS, xsTop / 2, ZL - 0.2); hot.scale.set(1.12, xsTop + 0.08, 1.12); }
      else hot.visible = false; }
    // ---- C: the eight items drop onto their tiles; EXTRAS stack ----
    ex.forEach((e, k) => { const u = prog(t, exT[k] - 0.35, 0.35); e.tile.visible = u > 0; e.tile.scale.setScalar(Math.max(0.001, easeOut(u))); pop(e.g, t, exT[k], 0.5, 0.8); });
    xs.forEach((b, k) => pop(b, t, xT0 + k * 0.16, 0.4, 0.7));
    // ---- D: buffer slides in from the front under the lifted stacks ----
    { const u = ease(prog(t, tBuf + 0.15, 1.1)); buffer.visible = t >= tBuf; buffer.position.set(BXc, BH / 2, lerp(ZL + 5.2, ZL, u));
      const hotB = t >= tBuf && t < at('S09_35') && live; bEdge.material.color.copy(hotB ? orangeC : calm); bEdge.material.opacity = hotB ? 1 : 0.55; }
    // ---- E: calculator + quotes unfold, fold flat on "match the budget" ----
    { const tc = at('S09_36', 'calculator'); grow(calc, prog(t, tc - 0.35, 0.35)); setAngle(calc, 78 * ease(prog(t, tc, 0.8)) * (1 - ease(prog(t, tFold, 0.8)))); }
    quotes.forEach((q, i) => { const t0 = tQ + i * 0.18; grow(q, prog(t, t0 - 0.35, 0.35)); setAngle(q, 80 * ease(prog(t, t0, 0.8)) * (1 - ease(prog(t, tFold + 0.1 * (i + 1), 0.8)))); });
    { const flash = 0.55 + 0.45 * Math.cos((t - tMiss) * 2 * Math.PI * 1.6); const a = vis(t, tMiss, tFix, 0.2, 0.25); redRow.material.opacity = a * flash; redRow.visible = a > 0.01;
      const b = ease(prog(t, tFix, 0.5)); tealRow.visible = b > 0.01; tealRow.material.opacity = b * 0.9; tealRow.material.color.set(live ? COL.teal : '#8E99A6'); }
    // ---- F: money ----
    { const tm = at('S09_40', 'money'); const a = ease(prog(t, tm - 0.2, 0.6)); [tl0, ...ticks].forEach((l) => { l.visible = a > 0.01; l.material.opacity = 0.999 * a; }); tlText.visible = a > 0.01; tlText.material.opacity = a; }
    pop(sav, t, at('S09_41', 'savings'), 0.55, 0.8); pop(loan, t, at('S09_42', 'loan'), 0.55, 0.8);
    { const aS = ease(prog(t, at('S09_41', 'savings') + 0.3, 0.6)), aL = ease(prog(t, at('S09_42', 'loan') + 0.3, 0.6)); fSav.visible = aS > 0.01; fLoan.visible = aL > 0.01;
      const oS = t < at('S09_42') && live, oL = live && ((t >= at('S09_42') && t < at('S09_43')) || t >= at('S09_46', 'loan'));
      fmS.color.copy(oS ? orangeC : calm); fmL.color.copy(oL ? orangeC : calm); fmS.opacity = aS * (oS ? 1 : 0.7); fmL.opacity = aL * (oL ? 1 : 0.7);
      const loanHot = live && t >= at('S09_46', 'loan'); loanMeshes.forEach((m) => (m.material = loanHot ? M.orange : M.model)); }
    tr.forEach((b, k) => { pop(b, t, trT[k], 0.45, 0.7); const s = tStep + k * 0.45; b.material = live && t >= s && t < s + 0.6 ? M.orange : M.model; });
  }

  // ---------- 2D ----------
  const ctx = env.ctx;
  const KC = { label: COL.label, teal: COL.teal, red: COL.red, orange: COL.orange, chalk: COL.chalk };
  // tag: dot on the 3D point, thin line to an elbow, chip (≥ 24 px mono caps) at the elbow
  const tag = (p, d, text, kind = 'label', a = 1, size = 22) => { if (a <= 0.002) return null; const q = Array.isArray(p) ? p : env.proj(p); const e = [q[0] + d[0], q[1] + d[1]]; const c = KC[kind];
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); ctx.restore();
    const w = env.chip(text, e[0] + (d[0] >= 0 ? 6 : -6), e[1], { kind, a, align: d[0] >= 0 ? 'left' : 'right', size }); return [e[0] + (d[0] >= 0 ? 6 + w / 2 : -6 - w / 2), e[1], w]; };
  const P3 = (x, y, z) => V(X + x, y, z);

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const lift = 0.34 * ease(prog(t, tBuf - 0.15, 0.5));
    // A · factors (top-right row, each lit orange as it is named)
    { const F = [['S09_4', 'size', 'SIZE'], ['S09_5', 'floors', 'FLOORS'], ['S09_6', 'city', 'CITY'], ['S09_7', 'soil', 'SOIL'], ['S09_8', 'finishes', 'FINISHES']]; const out = at('S09_11');
      let x = 820; F.forEach(([id, w, s], i) => { const t0 = at(id, w); const a = vis(t, t0 - 0.05, out, 0.3, 0.4); const next = i < 4 ? at(F[i + 1][0], F[i + 1][1]) : at('S09_9');
        const kind = t >= t0 && t < next ? 'chalk' : 'label'; x += env.chip(s, x, 262, { kind, a, size: 24 }) + 14; });
      const hpt = P3(HX, 1.6, ZL); if (t < out) { env.ring(hpt, t, at('S09_4', 'size'), COL.label, 20, 130); env.ring(hpt, t, at('S09_5', 'floors'), COL.label, 20, 130); }
      env.chip('PRICES CHANGE OVER TIME', 820, 330, { a: vis(t, at('S09_9', 'change'), out, 0.35, 0.4), size: 24 });
      const a1 = vis(t, at('S09_10', 'one'), out, 0.3, 0.4); const w1 = env.chip('ONE NUMBER', 820, 398, { kind: 'red', a: a1, size: 24 }); env.cross(820 + w1 / 2, 398, 20, a1 * ease(prog(t, at('S09_10', 'number'), 0.35)));
      env.chip('THINK ABOUT COST IN PARTS', 820 + w1 + 30, 398, { kind: 'teal', a: vis(t, at('S09_10', 'think'), out + 0.6, 0.35, 0.4), size: 24 }); }
    // B · group names + the item being named
    GROUPS.forEach((G, i) => { const a = vis(t, G.t + 0.5, i === 2 ? at('S09_20') : at('S09_19'), 0.35, 0.4); if (a <= 0) return; const top = topOf(i, t, lift);
      tag(P3(SXk[i], top + 0.05, ZL), [(i - 1) * 50, -150 - (i % 2) * 52], G.name, 'label', a, 24);
      G.blocks.forEach((q, k) => { const t1 = k < G.blocks.length - 1 ? G.blocks[k + 1].t0 : (i < 2 ? GROUPS[i + 1].t : at('S09_18')); const b = vis(t, q.t0 + 0.2, t1 + 0.15, 0.2, 0.2);
        if (b > 0) tag(P3(SXk[i] + 0.52, lift + q.y, ZL + 0.52), [150, 36], q.name, 'label', b, 22); }); });
    { const a = vis(t, at('S09_18', 'never') + 0.2, at('S09_19'), 0.3, 0.3); tag(P3(SXk[0] + 0.15, lift + 0.7, ZL + 0.62), [-170, 120], 'NEVER CUT CORNERS HERE', 'orange', a, 24);
      const b = vis(t, at('S09_19', 'choice'), at('S09_20'), 0.3, 0.35); tag(P3(SXk[2] + 0.5, 0.05, ZL + 1.05), [170, -30], 'MOST CHOICE HERE', 'orange', b, 24); }
    // C · the item being named; then "add separately" (teal = the right habit)
    exT.forEach((t0, k) => { const t1 = k < 7 ? exT[k + 1] : at('S09_29'); const a = vis(t, t0 + 0.25, t1 + 0.1, 0.25, 0.25); if (a <= 0) return;
      const p = P3(EX[k % 4], 0.6, EZ[k < 4 ? 0 : 1]); tag(p, [k % 4 < 2 ? -60 : 60, -150], exName[k], 'label', a, 24); });
    { const a = vis(t, at('S09_29', 'separately'), tBuf, 0.35, 0.4); tag(P3(XS, xsTop + 0.05, ZL - 0.2), [60, -140], 'EXTRAS · ADDED SEPARATELY', 'orange', a, 24);
      env.chip('USUALLY OUTSIDE A CONSTRUCTION ESTIMATE', 820, 262, { a: vis(t, at('S09_20', 'leaves'), at('S09_29'), 0.35, 0.4), size: 22 }); }
    // D · buffer
    { const out = at('S09_35'); const bp = P3(BXc + 1.6, BH + lift * 0, ZL + 0.75);
      tag(bp, [90, 120], 'BUFFER', 'orange', vis(t, tBuf + 1.0, out, 0.35, 0.4), 24);
      [['S09_31', 'move', 'PRICES MOVE'], ['S09_32', 'small', 'SMALL CHANGES ADD UP'], ['S09_33', 'unexpected', 'SURPRISES ON SITE']].forEach(([id, w, s], i) => env.chip(s, 820, 262 + i * 62, { a: vis(t, at(id, w), at('S09_34'), 0.35, 0.4), size: 24 }));
      env.chip('DECIDED BEFORE YOU START', 820, 262, { kind: 'teal', a: vis(t, at('S09_34', 'before'), out, 0.35, 0.4), size: 24 });
      const a = vis(t, at('S09_34', 'upgrades') - 0.1, out + 0.3, 0.3, 0.4); const w = env.chip('SPEND IT ON UPGRADES', 820, 324, { kind: 'red', a, size: 24 }); env.cross(820 + w / 2, 324, 20, a * ease(prog(t, at('S09_34', 'upgrades') + 0.2, 0.35))); }
    // E · calculator + quotes
    { const tc = at('S09_36', 'calculator'); tag(sheetPoint(calc, 0.51, 0.28, 0.02), [110, -150], 'ROUGH STARTING RANGE', 'label', vis(t, tc + 0.6, tQ, 0.3, 0.35), 24);
      env.chip('DEMO VALUES · NO REAL RATES', 820, 262, { a: vis(t, tc + 0.4, tFold, 0.35, 0.4), size: 22 });
      quotes.forEach((q, i) => tag(sheetPoint(q, 0.5, 1.0, 0.02), [(i - 1) * 40, -90 - i * 20], ['A', 'B', 'C'][i], 'label', vis(t, tQ + 0.6 + i * 0.18, tLine, 0.3, 0.3), 24));
      env.chip('SAME SCOPE', 820, 324, { a: vis(t, at('S09_37', 'same'), tFold, 0.35, 0.4), size: 24 });
      // line by line: an orange rule steps down the rows across all three quotes
      const ua = vis(t, tLine - 0.2, tMiss, 0.25, 0.3); if (ua > 0) { const k = Math.min(5, Math.floor(prog(t, tLine - 0.2, Math.max(0.6, tMiss - tLine)) * 6)); const v = rowV(k);
        const a0 = env.proj(sheetPoint(quotes[0], 0.04, v, 0.03)), a1 = env.proj(sheetPoint(quotes[2], 0.96, v, 0.03));
        ctx.save(); ctx.globalAlpha *= ua; ctx.strokeStyle = COL.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke(); ctx.restore(); }
      const mp = sheetPoint(quotes[2], 0.96, rowV(3), 0.03); const am = vis(t, tMiss + 0.2, tFix, 0.25, 0.25); tag(mp, [110, -60], 'ROW MISSING', 'red', am, 24);
      const af = vis(t, tFix + 0.2, tFold + 0.4, 0.3, 0.35); tag(mp, [110, -60], 'ROW ADDED · SAME SCOPE', 'teal', af, 24);
      if (af > 0) { const q = env.proj(mp); env.tick(q[0] - 40, q[1], 16, ease(prog(t, tFix + 0.2, 0.45)) * af, COL.teal, 4); } }
    // F · money
    { const out = to - 0.4;
      tag(P3(-9.3, 0.65, ZT - 1.25), [70, -80], 'OWN SAVINGS', t >= at('S09_41') && t < at('S09_42') ? 'orange' : 'label', vis(t, at('S09_41', 'savings') + 0.3, out, 0.3, 0.4), 24);
      tag(P3(-9.3, 0.85, ZT + 1.25), [150, 20], 'LOAN', (t >= at('S09_42') && t < at('S09_43')) || t >= at('S09_46', 'loan') ? 'orange' : 'label', vis(t, at('S09_42', 'loan') + 0.3, out, 0.3, 0.4), 24);
      const aw = vis(t, at('S09_43', 'when'), at('S09_45'), 0.35, 0.4); tag(P3(TK[1], 0.2, ZT - 0.55), [80, -150], 'WHEN DOES EACH PART ARRIVE?', 'label', aw, 24);
      const ac = vis(t, at('S09_44', 'cash'), at('S09_45') + 0.4, 0.35, 0.4); if (ac > 0) { TK.forEach((x, k) => { const q = env.proj(P3(x, 0.2, ZT)); env.tick(q[0], q[1] + 34, 13, ease(prog(t, at('S09_44', 'work') + k * 0.15, 0.45)) * ac, COL.teal, 4); });
        env.chip('CASH ARRIVES WHEN THE WORK NEEDS IT', 820, 262, { kind: 'teal', a: ac, size: 22 }); }
      const a1 = vis(t, at('S09_45', 'cost'), at('S09_46') + 0.2, 0.3, 0.4), a2 = vis(t, at('S09_45', 'contractors'), at('S09_46') + 0.2, 0.3, 0.4);
      const w = env.chip('FIRST · THE COST', 820, 262, { kind: 'teal', a: a1, size: 24 }); env.chip('SECOND · CONTRACTORS', 820 + w + 20, 262, { a: a2, size: 24 });
      const al = vis(t, at('S09_46', 'step') - 0.2, out, 0.3, 0.4); env.chip('RELEASED STEP BY STEP · NEXT STATION', 820, 200, { kind: 'orange', a: al, size: 22 }); }
  }

  return {
    from, to, update, draw,
    verbs: ['STACK', 'UNFOLD', 'TURN'],
    keys: [
      K(from, 9, { dx: -2.0, fy: 0.6, fz: -0.6, yaw: -24, pitch: 30, dist: 34, ty: 600 }),
      K(at('S09_1') + 0.4, 9, { dx: HX, fy: 0.8, fz: ZL + 0.4, yaw: -28, pitch: 27, dist: 19, tx: 1200, ty: 620 }),
      K(at('S09_4'), 9, { dx: HX, fy: 0.8, fz: ZL + 0.4, yaw: -28, pitch: 26, dist: 17.5, tx: 1200, ty: 640 }),
      K(at('S09_9'), 9, { dx: HX + 0.3, fy: 0.8, fz: ZL + 0.4, yaw: -28, pitch: 26, dist: 17, tx: 1200, ty: 640 }),
      K(at('S09_11'), 9, { dx: -3.6, fy: 0.8, fz: ZL + 0.4, yaw: -26, pitch: 27, dist: 21, tx: 1200, ty: 640 }),
      K(at('S09_12'), 9, { dx: -2.0, fy: 0.9, fz: ZL + 0.3, yaw: -26, pitch: 26, dist: 18.5, tx: 1210, ty: 640 }),
      K(at('S09_17'), 9, { dx: -1.8, fy: 1.0, fz: ZL + 0.3, yaw: -26, pitch: 25, dist: 18, tx: 1210, ty: 650 }),
      K(at('S09_18'), 9, { dx: -2.6, fy: 0.8, fz: ZL + 0.4, yaw: -26, pitch: 24, dist: 15.5, tx: 1200, ty: 640 }),
      K(at('S09_19'), 9, { dx: -0.9, fy: 0.6, fz: ZL + 0.5, yaw: -26, pitch: 26, dist: 15.5, tx: 1200, ty: 640 }),
      K(at('S09_20'), 9, { dx: 4.2, fy: 0.4, fz: ZL + 0.2, yaw: -24, pitch: 32, dist: 21, tx: 1200, ty: 640 }),
      K(at('S09_28'), 9, { dx: 4.4, fy: 0.4, fz: ZL + 0.2, yaw: -24, pitch: 31, dist: 20, tx: 1200, ty: 640 }),
      K(at('S09_29'), 9, { dx: 5.4, fy: 0.5, fz: ZL + 0.1, yaw: -24, pitch: 30, dist: 21.5, tx: 1200, ty: 640 }),
      K(at('S09_30'), 9, { dx: -2.0, fy: 0.8, fz: ZL + 0.8, yaw: -26, pitch: 27, dist: 19, tx: 1210, ty: 640 }),
      K(at('S09_34'), 9, { dx: -2.0, fy: 0.7, fz: ZL + 0.8, yaw: -26, pitch: 26, dist: 17.5, tx: 1210, ty: 640 }),
      K(at('S09_35'), 9, { dx: 4.0, fy: 0.5, fz: ZC - 0.3, yaw: -22, pitch: 30, dist: 18, tx: 1210, ty: 640 }),
      K(at('S09_38'), 9, { dx: 5.0, fy: 0.6, fz: ZC - 0.3, yaw: -20, pitch: 27, dist: 15, tx: 1200, ty: 640 }),
      K(at('S09_39') + 2.0, 9, { dx: 5.3, fy: 0.6, fz: ZC - 0.3, yaw: -20, pitch: 27, dist: 14.5, tx: 1200, ty: 640 }),
      K(at('S09_40'), 9, { dx: 5.3, fy: 0.6, fz: ZC - 0.3, yaw: -20, pitch: 27, dist: 14.5, tx: 1200, ty: 640 }),
      K(at('S09_41') - 0.1, 9, { dx: -5.0, fy: 0.2, fz: ZT - 0.2, yaw: -20, pitch: 42, dist: 20.5, tx: 1300, ty: 650 }),
      K(at('S09_44'), 9, { dx: -4.6, fy: 0.2, fz: ZT - 0.2, yaw: -20, pitch: 42, dist: 19.5, tx: 1300, ty: 650 }),
      K(at('S09_45'), 9, { dx: -0.6, fy: 0.5, fz: 0.0, yaw: -20, pitch: 33, dist: 37, tx: 1200, ty: 600 }),
      K(at('S09_46', 'loan'), 9, { dx: -5.0, fy: 0.3, fz: ZT, yaw: -22, pitch: 36, dist: 22, tx: 1300, ty: 600 }),
      K(Math.max(at('S09_46', 'loan') + 1.3, tl.end('S09_46') + 0.2), 9, { dx: -3.0, fy: 0.3, fz: ZT - 0.4, yaw: -22, pitch: 34, dist: 24, tx: 1300, ty: 600 }),
    ],
    heads: [
      [from, 'How much will it *cost*?', 'The first question everyone asks.'],
      [at('S09_3'), 'Honestly, it *depends*.', 'On size, floors, city, soil and finishes. Prices also change over time.'],
      [at('S09_10'), 'Learn to *think* about cost.', 'Instead of chasing one number.'],
      [at('S09_11'), 'Split the budget into *parts*.', 'Structure, services, finishes.'],
      [at('S09_18'), 'Never cut the *structure*.', 'The finishes are where you have the most choice.'],
      [at('S09_19'), 'Finishes give you *choice*.', 'The structure is where you never cut corners.'],
      [at('S09_20'), 'What estimates usually leave *out*.', 'Plot, papers, approvals, soil test, wall, water, connections, interiors.'],
      [at('S09_29'), 'Add each one *separately*.', 'So nothing surprises you halfway through.'],
      [at('S09_30'), 'Then keep a *buffer*.', 'Decide it before you start, and don’t spend it on upgrades.'],
      [at('S09_35'), 'Calculator first, then *quotes*.', 'A rough range, then proper quotes for the same scope.'],
      [at('S09_38'), 'Compare them line by *line*.', 'A much cheaper quote usually leaves something out.'],
      [at('S09_40'), 'Match the budget to the *money*.', 'Own savings, the loan, and when each part arrives.'],
      [at('S09_45'), 'Cost first, contractors *second*.'],
      [at('S09_46'), 'Next, the home *loan*.', 'Released step by step.'],
    ],
    figs: [
      [from, 'Station 09 · the budget as stacks · demo values · not to scale'],
      [at('S09_11'), 'Cost groups as stacks · one block per item named · demo values, not shares'],
      [at('S09_20'), 'Usually outside a construction estimate · add each one separately'],
      [at('S09_30'), 'A buffer under the stacks · no percentage shown'],
      [at('S09_35'), 'Calculator range and three sample quotes · demo values · no real rates'],
      [at('S09_40'), 'Money in, matched to the work stages · demo values'],
    ],
    notes: [
      [at('S09_11'), at('S09_20'), '[CONFIRM THE SCOPE OF EACH GROUP WITH YOUR ENGINEER]'],
      [at('S09_20') + 0.6, at('S09_30'), '[CHECK THIS LIST AGAINST THE BNB CALCULATOR NOTES / YOUR ENGINEER]'],
      [at('S09_30'), at('S09_40'), '[DEMO VALUES · NO REAL RATES OR BUFFER %]'],
      [at('S09_42'), to, '[ASK YOUR BANK / CA ABOUT THE LOAN AND ITS TIMING]'],
    ],
    words: ['cost', 'depends', 'think', 'structure', 'services', 'finishes', 'separately', 'buffer', 'calculator', 'quotes', 'savings', 'loan'],
  };
}
