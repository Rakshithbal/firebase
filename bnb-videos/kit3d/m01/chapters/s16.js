// S16 · Labour contract or full contract — lead verb PRINT (Swiss data: a flat comparison chart printed on the table), support TRAVEL + UNFOLD.
// Script: scripts/M01/part_4.md § S16 (opens Act 2). Station 16 sits at env.X; all coordinates are station-local on `root`.
// Beats (on the narrator's word via env.tl):
//   S16_1–2   "ACT 2 · THE STRUCTURE" printed in front of the track; a small structure frame (footings, columns, slab) rises on the plot
//   S16_3–4   a materials pile (cement bags, steel, bricks) appears on the track: "cement / steel" struck through · the crew's tools land
//             on the contractor pad (orange = "who builds")
//   S16_5     the comparison chart PRINTs in front of the track: LABOUR CONTRACT | FULL CONTRACT
//   S16_6–8   labour: you buy → the materials TRAVEL the track to the OWNER pad; contractor brings masons, helpers, tools
//   S16_9–11  full: the contractor supplies both → materials TRAVEL to the CONTRACTOR pad; you pay for finished work, stage by stage
//   S16_12–19 neither is always better · labour = more control (materials ride back to the owner), every bill, but your time:
//             order / check deliveries / store safely / pour day → "a lot to carry"
//   S16_20–24 full = simpler to run, one person responsible · only with a clear quote: a vague quote UNFOLDs ("good quality" = red),
//             a clear quote UNFOLDs beside it (type · grade · quantity = teal)
//   S16_25–27 mixed: a third column prints; the cement bags ride back to the owner ("a few key items"); "write it down" in teal
//   S16_28–31 three honest questions printed on a dark card behind the line, each lights orange as asked
//   S16_32–33 get it in writing (scope · materials · payment stages): a sample agreement UNFOLDs, teal advocate tick
//   S16_34    bridge: wide pull-back toward station 17 (comparing quotes)
// After `to` the station keeps a calm, finished model (plot frame, pads, materials, printed chart, sheets, card); orange and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), bagMat = std('#C9C2B4', 0.95), calmMat = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };
  const setMat = (list, m) => list.forEach((o) => (o.material = m));
  // printed text, left-aligned at (x, z), shrunk to fit maxW
  const ptxt = (s, size, color, x, z, { align = 'left', spacing = 0.06, weight = 600, maxW = 0, y = 0.006, parent = root } = {}) => {
    const p = printText(s, { size, weight, align, spacing, color }); const k = maxW && p.userData.w > maxW ? maxW / p.userData.w : 1; p.scale.setScalar(k);
    p.position.set(align === 'left' ? x + (p.userData.w * k) / 2 : x, y, z); p.renderOrder = 3; parent.add(p); return p; };

  // ---------- times ----------
  const tStruct = at('S16_2', 'structure'), tCem = at('S16_3', 'cement'), tSteel = at('S16_3', 'steel'), tHire = at('S16_4', 'hire'), tPeople = at('S16_4', 'people');
  const tTwo = at('S16_5', 'two'), tLab = at('S16_6'), tBuy = at('S16_7', 'buy'), tMasons = at('S16_8', 'masons');
  const tFull = at('S16_9'), tSupp = at('S16_10', 'supplies'), tStage = at('S16_11', 'stage');
  const tNeither = at('S16_12'), tCtrl = at('S16_14', 'control'), tChoose = at('S16_15', 'choose'), tBill = at('S16_16', 'bill'), tTime = at('S16_17', 'time');
  const tTasks = [at('S16_18', 'order'), at('S16_18', 'check'), at('S16_18', 'store'), at('S16_18', 'pour')], tCarry = at('S16_19', 'carry'), tFar = at('S16_19', 'far');
  const tSimp = at('S16_20', 'simpler'), tResp = at('S16_21', 'responsible'), tClear = at('S16_22', 'clear');
  const tTGQ = [at('S16_23', 'type'), at('S16_23', 'grade'), at('S16_23', 'quantity')], tGood = at('S16_24', 'good');
  const tMix = at('S16_25', 'mix'), tMixLab = at('S16_26', 'labour'), tOwnerBuys = at('S16_26', 'owner'), tWritten = at('S16_27', 'written'), tWorkWell = at('S16_27', 'work');
  const tQ = at('S16_28'), tQs = [at('S16_29'), at('S16_30'), at('S16_31')];
  const tWrite = at('S16_32', 'writing'), tAdv = at('S16_33', 'advocate'), tNext = at('S16_34');

  // ---------- behind the track: owner pad · plot with the structure frame · contractor pad ----------
  const ZP = -2.4;
  const PADS = { owner: -5.5, contr: 2.4 };
  const pad = (cx, label) => { const g = new THREE.Group(); root.add(g);
    const pl = printPlane(2.9, 2.2, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.8)'; x.lineWidth = 4; x.setLineDash([18, 10]); x.strokeRect(4, 4, w - 8, h - 8); }, { px: 90, y: 0.004 });
    pl.position.set(cx, 0.004, ZP); g.add(pl);
    ptxt(label, 0.36, PP.label, cx - 1.3, ZP + 1.45, { spacing: 0.14, weight: 600, parent: g }); return g; };
  const padO = pad(PADS.owner, 'OWNER'), padC = pad(PADS.contr, 'CONTRACTOR');
  // plot + structure frame (footings, columns, slab) in concrete
  const PX = -1.55;
  const plot = new THREE.Group(); plot.position.set(PX, 0, ZP - 0.1); root.add(plot);
  plot.add(span(-1.25, 1.25, 0, 0.12, -1.15, 1.15, MAT.soilSide, 0.03), span(-1.18, 1.18, 0.12, 0.15, -1.08, 1.08, MAT.grass, 0.02));
  const fr = { foot: [], cols: [] }; const FY = 1.3;
  [-0.85, 0.85].forEach((x) => [-0.75, 0.75].forEach((z) => { fr.foot.push(span(x - 0.2, x + 0.2, 0.15, 0.26, z - 0.2, z + 0.2, MAT.concrete, 0.02)); fr.cols.push(span(x - 0.08, x + 0.08, 0.26, FY, z - 0.08, z + 0.08, MAT.concrete, 0.012)); }));
  fr.foot.forEach((o) => plot.add(o)); fr.cols.forEach((o) => plot.add(o));
  const frSlab = span(-1.05, 1.05, FY, FY + 0.11, -0.95, 0.95, MAT.slab, 0.02); plot.add(frSlab);
  // the crew's tools (no people): toolbox, spirit level, bucket, on the back of the contractor pad
  const tools = new THREE.Group(); tools.position.set(PADS.contr + 0.75, 0, ZP - 0.55); root.add(tools);
  const tbox = block(0.62, 0.26, 0.3, timberMat, { r: 0.02, at: V(0, 0.13, 0) }); tools.add(tbox);
  const tHandle = block(0.36, 0.05, 0.05, steelMat, { r: 0.01, at: V(0, 0.32, 0) }); tools.add(tHandle);
  tools.add(block(0.08, 0.06, 0.05, steelMat, { r: 0.01, at: V(-0.17, 0.28, 0) }), block(0.08, 0.06, 0.05, steelMat, { r: 0.01, at: V(0.17, 0.28, 0) }));
  tools.add(block(0.9, 0.06, 0.08, std('#B8BEC4', 0.5, { metalness: 0.3 }), { r: 0.012, at: V(-0.15, 0.03, 0.36) }));
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.3, 24), std('#7D8790', 0.7)); b.position.set(0.55, 0.15, 0.25); b.castShadow = true; tools.add(b); }
  const tboxMs = [tbox];
  // materials pile: A = steel + bricks (stays with the contractor in the mix), B = cement bags (rides back to the owner)
  const matA = new THREE.Group(), matB = new THREE.Group(); root.add(matA, matB);
  for (let i = 0; i < 5; i++) matA.add(block(1.0, 0.035, 0.035, steelMat, { r: 0.006, at: V(-0.05, 0.02 + (i % 2) * 0.035, -0.3 + i * 0.045) }));
  for (let l = 0; l < 2; l++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) matA.add(block(0.24, 0.1, 0.12, MAT.brick, { r: 0.008, at: V(-0.3 + i * 0.26, 0.05 + l * 0.105, 0.05 + j * 0.14) }));
  [[0, 0, 0], [0, 0, 0.36], [0, 0.17, 0.18]].forEach(([x, y, z]) => matB.add(block(0.52, 0.16, 0.33, bagMat, { r: 0.05, at: V(x, 0.08 + y, z - 0.18) })));
  const OFF = { A: -0.45, B: 0.55 };
  const START = { x: -1.6, z: 0 };                               // first on the track itself, in front of the plot
  const P = (k) => ({ x: PADS[k], z: ZP + 0.25 });
  const movesA = [[tBuy, P('owner')], [tSupp, P('contr')], [tChoose, P('owner')], [tSimp, P('contr')]];
  const movesB = [...movesA, [tOwnerBuys, P('owner')]];
  const DUR = 1.7;
  const path = (a, b, u) => { const s1 = 0.28, s2 = 0.72; let x, z; if (u < s1) { const k = ease(u / s1); x = a.x; z = lerp(a.z, 0, k); }
    else if (u < s2) { const k = ease((u - s1) / (s2 - s1)); x = lerp(a.x, b.x, k); z = 0; } else { const k = ease((u - s2) / (1 - s2)); x = b.x; z = lerp(0, b.z, k); }
    return [x, z, 0.05 * Math.sin(Math.PI * u)]; };
  const posAt = (t, moves) => { let cur = START; for (const [t0, tg] of moves) { if (t < t0) break; const u = prog(t, t0, DUR); if (u < 1) return path(cur, tg, u); cur = tg; } return [cur.x, cur.z, 0]; };

  // ---------- ACT 2 title printed in front of the track ----------
  const act = new THREE.Group(); root.add(act);
  ptxt('ACT 2', 1.05, PAL.ink, -3.6, 2.4, { spacing: 0.04, parent: act });
  const actSub = ptxt('THE STRUCTURE', 0.46, PAL.ink, -3.5, 3.55, { spacing: 0.16, parent: act });
  const actSubO = ptxt('THE STRUCTURE', 0.46, PP.orange, -3.5, 3.55, { spacing: 0.16, y: 0.0068, parent: root });
  const actRule = printLine(-3.5, 2.98, 3.2, 2.98, 0.04, PP.label, 0.999, 0.005); act.add(actRule);

  // ---------- the comparison chart (PRINT), in front of the track ----------
  const CW = 4.7, CX0 = -7.4, colX = (i) => CX0 + CW * i;                    // columns: 0 labour · 1 full · 2 mixed
  const RZ = [1.0, 2.05, 3.0, 3.95, 4.9, 5.85];                                  // header + 4 rows
  const gridPlane = (c0, c1) => { const x0 = colX(c0), x1 = colX(c1), z0 = RZ[0], z1 = RZ[5];
    const p = printPlane(x1 - x0, z1 - z0, (x, w, h) => { const U = (xx) => ((xx - x0) / (x1 - x0)) * w, Vv = (zz) => ((zz - z0) / (z1 - z0)) * h;
      x.strokeStyle = 'rgba(143,179,218,0.8)'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6);
      x.lineWidth = 4; x.strokeStyle = 'rgba(238,243,250,0.55)'; x.beginPath(); x.moveTo(3, Vv(RZ[1])); x.lineTo(w - 3, Vv(RZ[1])); x.stroke();
      x.lineWidth = 2; x.strokeStyle = 'rgba(143,179,218,0.45)'; for (let r = 2; r < 5; r++) { x.beginPath(); x.moveTo(3, Vv(RZ[r])); x.lineTo(w - 3, Vv(RZ[r])); x.stroke(); }
      for (let c = c0 + 1; c < c1; c++) { x.lineWidth = 3; x.strokeStyle = 'rgba(143,179,218,0.8)'; x.beginPath(); x.moveTo(U(colX(c)), 3); x.lineTo(U(colX(c)), h - 3); x.stroke(); } }, { px: 90, y: 0.004 });
    p.position.set((x0 + x1) / 2, 0.004, (z0 + z1) / 2); p.renderOrder = -1; root.add(p); return p; };
  const gridA = gridPlane(0, 2), gridB = gridPlane(2, 3); gridB.position.y = 0.0042;
  // a cell = main line (chalk, optional orange/teal copy) + sub line (label blue)
  const cell = (c, r, main, sub, { hot = false, color = PAL.ink } = {}) => { const g = new THREE.Group(); root.add(g); const x0 = colX(c) + 0.25, z0 = RZ[r], maxW = CW - 0.5;
    const big = r === 0 ? 0.46 : 0.42; const m = ptxt(main, big, color, x0, z0 + 0.36, { maxW, parent: g, spacing: r === 0 ? 0.08 : 0.04 });
    if (sub) ptxt(sub, 0.3, PP.label, x0, z0 + 0.76, { maxW, parent: g, weight: 500, spacing: 0.08 });
    let o = null; if (hot) o = ptxt(main, big, PP.orange, x0, z0 + 0.36, { maxW, parent: root, spacing: r === 0 ? 0.08 : 0.04, y: 0.0068 });
    return { g, m, o }; };
  const H0 = cell(0, 0, 'LABOUR CONTRACT', 'YOU BUY MATERIALS', { hot: true });
  const H1 = cell(1, 0, 'FULL CONTRACT', 'MATERIAL + LABOUR', { hot: true });
  const H2 = cell(2, 0, 'MIXED', 'SOME OF EACH', { hot: true });
  const C = {
    l1: cell(0, 1, 'YOU BUY', 'THE MATERIALS'), l2: cell(0, 2, 'CONTRACTOR WORKS', 'MASONS · HELPERS · TOOLS'), l3: cell(0, 3, 'YOU SEE', 'EVERY BILL'), l4: cell(0, 4, 'MORE CONTROL', 'BUT IT TAKES YOUR TIME', { hot: true }),
    f1: cell(1, 1, 'CONTRACTOR', 'SUPPLIES BOTH'), f2: cell(1, 2, 'YOU PAY', 'FINISHED WORK · STAGE BY STAGE'), f3: cell(1, 3, 'ONE PERSON', 'RESPONSIBLE FOR MOST THINGS'), f4: cell(1, 4, 'SIMPLER TO RUN', 'ONLY WITH A VERY CLEAR QUOTE', { hot: true }),
    m1: cell(2, 1, 'CONTRACTOR', 'LABOUR + SOME MATERIALS'), m2: cell(2, 2, 'OWNER', 'BUYS A FEW KEY ITEMS'), m3: cell(2, 3, 'WRITE IT DOWN', 'WHO BUYS WHAT', { color: COL.teal }), m4: cell(2, 4, 'CAN WORK WELL', 'IF THE SPLIT IS WRITTEN'),
  };
  // the sub lines of l4 / f4 arrive later than their main lines
  const subOf = (c) => c.g.children[1];

  // ---------- quotes (UNFOLD): a vague one and a clear one, behind the contractor pad ----------
  const ZQ = ZP - 1.55;
  const vagueQ = unfoldSheet({ w: 1.0, h: 1.3, angle: 0, base: 0.42, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('QUOTE', w * 0.1, h * 0.14);
    ['CEMENT', 'STEEL', 'BRICKS', 'SAND'].forEach((s, i) => { const y = h * (0.3 + i * 0.13); x.fillStyle = ink(0.7); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText(s, w * 0.1, y); x.fillText('GOOD QUALITY', w * 0.48, y); x.fillStyle = ink(0.15); x.fillRect(w * 0.1, y + h * 0.03, w * 0.8, h * 0.006); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); } });
  vagueQ.position.set(PADS.contr - 0.65, 0, ZQ); root.add(vagueQ);
  const clearQ = unfoldSheet({ w: 1.0, h: 1.3, angle: 0, base: 0.42, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('QUOTE', w * 0.1, h * 0.14);
    x.font = `600 ${Math.round(h * 0.04)}px Plex`; x.fillStyle = ink(0.75); ['ITEM', 'TYPE', 'GRADE', 'QTY'].forEach((s, i) => x.fillText(s, w * (0.1 + i * 0.21), h * 0.27));
    x.fillStyle = ink(0.6); x.fillRect(w * 0.1, h * 0.295, w * 0.8, h * 0.006);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { x.fillStyle = ink(0.2); x.fillRect(w * (0.1 + c * 0.21), h * (0.36 + r * 0.1), w * (c ? 0.14 : 0.17), h * 0.022); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); } });
  clearQ.position.set(PADS.contr + 0.65, 0, ZQ); root.add(clearQ);

  // ---------- three questions (PRINT) on a dark card + the agreement (UNFOLD), behind the line on the right ----------
  const QX0 = 4.6, QX1 = 10.1, QZ0 = -4.5, QZ1 = -0.95;
  const qcard = printPlane(QX1 - QX0, QZ1 - QZ0, (x, w, h) => { x.fillStyle = 'rgba(7,20,38,0.72)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(143,179,218,0.7)'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); }, { px: 90, y: 0.004 });
  qcard.position.set((QX0 + QX1) / 2, 0.004, (QZ0 + QZ1) / 2); qcard.renderOrder = -2; root.add(qcard);
  const qTitle = ptxt('ASK YOURSELF', 0.3, PP.label, QX0 + 0.3, QZ0 + 0.42, { spacing: 0.16, weight: 500 });
  const QS = ['1  HOW OFTEN CAN I BE ON SITE?', '2  WHO WILL CHECK MATERIALS?', "3  DO I TRUST THEIR PAST WORK?"];
  const qLines = QS.map((s, i) => { const z = QZ0 + 1.0 + i * 0.6; const maxW = QX1 - QX0 - 0.5; return { c: ptxt(s, 0.3, PAL.ink, QX0 + 0.3, z, { spacing: 0.02, maxW }), o: ptxt(s, 0.3, PP.orange, QX0 + 0.3, z, { spacing: 0.02, maxW, y: 0.0068 }) }; });
  const qW1 = ptxt('GET IT IN WRITING', 0.3, COL.teal, QX0 + 0.3, QZ1 - 0.78, { spacing: 0.08 });
  const qW2 = ptxt('SCOPE · MATERIALS · PAYMENT STAGES', 0.26, COL.teal, QX0 + 0.3, QZ1 - 0.36, { spacing: 0.04, weight: 500, maxW: QX1 - QX0 - 0.5 });
  const agree = unfoldSheet({ w: 0.95, h: 1.25, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText('AGREEMENT', w * 0.1, h * 0.14);
    ['SCOPE', 'MATERIALS', 'PAYMENT STAGES'].forEach((s, i) => { const y = h * (0.27 + i * 0.2); x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.04)}px Plex`; x.fillText(s, w * 0.1, y);
      for (let k = 0; k < 3; k++) { x.fillStyle = ink(0.17); x.fillRect(w * 0.1, y + h * (0.035 + k * 0.04), w * (0.78 - (k % 2) * 0.15), h * 0.016); } });
    x.strokeStyle = ink(0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.1, h * 0.86); x.lineTo(w * 0.45, h * 0.86); x.moveTo(w * 0.55, h * 0.86); x.lineTo(w * 0.9, h * 0.86); x.stroke();
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.95); } });
  agree.position.set(QX1 + 0.85, 0, -2.4); root.add(agree);

  // ---------- per frame ----------
  function update(t) {
    const on = t >= from, done = t >= to; root.visible = on;
    if (!on) return;
    const live = (a) => (done ? 0 : a);
    // plot + structure frame rises on "structure"
    fr.foot.forEach((o, i) => { const u = prog(t, tStruct - 0.5 + i * 0.05, 0.4); o.visible = u > 0; o.scale.set(1, Math.max(0.001, easeOut(u)), 1); o.position.y = 0.15 * (1 - Math.max(0.001, easeOut(u))); });
    fr.cols.forEach((o, i) => { const u = prog(t, tStruct - 0.2 + i * 0.07, 0.5); o.visible = u > 0; o.scale.set(1, Math.max(0.001, easeOut(u)), 1); o.position.y = 0.26 * (1 - Math.max(0.001, easeOut(u))); });
    { const u = prog(t, tStruct + 0.35, 0.5); frSlab.visible = u > 0; frSlab.position.y = 0.7 * (1 - easeOut(u)); }
    // pads print with the chart's people (owner / contractor)
    setOp(padC, ease(prog(t, tHire - 0.2, 0.6)) * 0.999); setOp(padO, ease(prog(t, tBuy - 0.4, 0.6)) * 0.999);
    // tools land on "hire" (orange toolbox = who builds), calm from S16_5
    { const u = prog(t, tHire, 0.55); tools.visible = u > 0; tools.position.y = 0.8 * (1 - easeOut(u)); setMat(tboxMs, t < tTwo ? M.orange : timberMat); }
    // materials: appear on the track, then ride it between the pads
    { const u = prog(t, tCem - 0.3, 0.5);
      const [ax, az, ay] = posAt(t, movesA), [bx, bz, by] = posAt(t, movesB);
      matA.position.set(ax + OFF.A, ay, az); matB.position.set(bx + OFF.B, by, bz); grow(matA, u); grow(matB, u); }
    // ACT 2 title: in on "Act", orange on "structure", gone as the camera pushes in on S16_3 (it would sit under the caption band)
    { const a = vis(t, from + 0.2, at('S16_3') + 0.5, 0.6, 0.6); setOp(act, a * 0.999); const o = a * vis(t, tStruct, tCem, 0.25, 0.4); setOp(actSubO, o * 0.999); setOp(actSub, a * (1 - o) * 0.999); }
    // chart grid wipes in on "two"; the mixed column on "mix"
    { const u = ease(prog(t, tTwo - 0.3, 0.9)); setOp(gridA, u * 0.999); gridA.scale.set(Math.max(0.001, u), 1, 1); gridA.position.x = colX(0) + (colX(2) - colX(0)) * u / 2; }
    { const u = ease(prog(t, tMix - 0.2, 0.7)); setOp(gridB, u * 0.999); gridB.scale.set(Math.max(0.001, u), 1, 1); gridB.position.x = colX(2) + CW * u / 2; }
    // headers: printed, orange while their contract is being described
    const head = (Hc, tIn, hot0, hot1) => { const a = ease(prog(t, tIn, 0.5)); const o = live(a * vis(t, hot0, hot1, 0.3, 0.3)); setOp(Hc.g, a * 0.999); setOp(Hc.m, a * (1 - o) * 0.999); setOp(Hc.o, o * 0.999); };
    head(H0, tTwo + 0.2, tLab, tFull); head(H1, tTwo + 0.5, tFull, tNeither); head(H2, tMix, tMix, tQ);
    // cells on their words
    const show = (c, t0) => setOp(c.g, ease(prog(t, t0, 0.5)) * 0.999);
    show(C.l1, tBuy); show(C.l2, tMasons); show(C.l3, tBill); show(C.f1, tSupp); show(C.f2, tStage); show(C.f3, tResp); show(C.m1, tMixLab); show(C.m2, tOwnerBuys); show(C.m3, tWritten); show(C.m4, tWorkWell);
    const hotCell = (c, t0, tSub, t1) => { const a = ease(prog(t, t0, 0.5)); const o = live(a * vis(t, t0, t1, 0.25, 0.35)); c.g.visible = a > 0.003; setOp(c.m, a * (1 - o) * 0.999); setOp(c.o, o * 0.999); setOp(subOf(c), ease(prog(t, tSub, 0.5)) * 0.999); };
    hotCell(C.l4, tCtrl, tTime, tSimp); hotCell(C.f4, tSimp, tClear, tClear + 0.6);
    // quotes: vague one stands on "clear", the clear one on "type"
    grow(vagueQ, prog(t, tClear - 0.3, 0.4)); setAngle(vagueQ, 78 * ease(prog(t, tClear, 0.8)));
    grow(clearQ, prog(t, tTGQ[0] - 0.3, 0.4)); setAngle(clearQ, 78 * ease(prog(t, tTGQ[0], 0.8)));
    // questions card + writing + agreement
    { const u = ease(prog(t, tQ - 0.2, 0.7)); setOp(qcard, u * 0.999); setOp(qTitle, u * 0.95);
      qLines.forEach(({ c, o }, i) => { const a = ease(prog(t, tQs[i] - 0.15, 0.45)); const h = live(a * vis(t, tQs[i] - 0.15, i < 2 ? tQs[i + 1] : at('S16_32'), 0.3, 0.3)); setOp(c, a * (1 - h)); setOp(o, h); });
      setOp(qW1, ease(prog(t, tWrite - 0.2, 0.5))); setOp(qW2, ease(prog(t, at('S16_32', 'scope'), 0.5))); }
    grow(agree, prog(t, tWrite - 0.2, 0.4)); setAngle(agree, 78 * ease(prog(t, tWrite + 0.1, 0.8)));
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, W3 = (x, y, z) => V(X + x, y, z), ctx = env.ctx;
    // not about cement or steel (struck through in chalk: a point, not a mistake)
    { const a = vis(t, tCem + 0.1, tPeople + 0.4, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(START.x, 0.5, 0));
      [['CEMENT', tCem], ['STEEL', tSteel]].forEach(([s, t0], i) => { const x = q[0] + 60 + i * 170, y = q[1] - 150; const b = a * ease(prog(t, t0, 0.3)); const cw = env.chip(s, x, y, { a: b, size: 18 });
        const k = ease(prog(t, at('S16_3', 'not') + 0.2 + i * 0.1, 0.35)) * (t > at('S16_3', 'not') ? 1 : 0); if (b > 0) { ctx.save(); ctx.globalAlpha = b; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + (cw + 12) * Math.max(k, ease(prog(t, tPeople - 0.6, 0.35))), y); ctx.stroke(); ctx.restore(); } }); } }
    // who builds (the orange idea)
    L(W3(PADS.contr + 0.75, 0.42, ZP - 0.55), { dx: -90, dy: -110 }, 'WHO BUILDS IT', { side: -1, color: COL.orange, sub: 'HOW YOU HIRE THE PEOPLE' }, vis(t, tPeople, tTwo + 0.2, 0.3, 0.35));
    // materials ride to the owner / to the contractor
    const mp = (moves, off) => { const [x, z, y] = posAt(t, moves); return W3(x + off, 0.55 + y, z); };
    L(mp(movesA, OFF.A), { dx: -110, dy: -50 }, 'MATERIALS', { side: -1, sub: 'YOU BUY THEM' }, vis(t, tBuy + DUR - 0.2, tMasons + 0.8, 0.3, 0.35));
    L(W3(PADS.contr + 0.75, 0.42, ZP - 0.55), { dx: 90, dy: -60 }, 'MASONS · HELPERS · TOOLS', { side: 1, sub: 'THE CONTRACTOR BRINGS' }, vis(t, tMasons + 0.2, tFull, 0.3, 0.35));
    L(mp(movesA, OFF.A), { dx: -130, dy: -45 }, 'MATERIALS + LABOUR', { side: -1, sub: 'THE CONTRACTOR SUPPLIES BOTH' }, vis(t, tSupp + DUR - 0.2, tStage + 1.2, 0.3, 0.35));
    L(mp(movesA, OFF.A), { dx: -110, dy: -50 }, 'YOU CHOOSE', { side: -1, sub: 'THE MATERIALS' }, vis(t, tChoose + DUR - 0.3, tBill + 0.8, 0.3, 0.35));
    // what a labour contract asks of you
    { const a = vis(t, tTasks[0] - 0.1, at('S16_20'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3(PADS.owner + 0.6, 0.6, ZP));
      ['ORDER', 'CHECK DELIVERIES', 'STORE SAFELY', 'NOTHING RUNS OUT ON POUR DAY'].forEach((s, i) => env.chip(s, q[0] - 330, Math.max(110, q[1] - 140) + i * 46, { a: a * ease(prog(t, tTasks[i], 0.35)), size: 18 }));
      L(W3(PADS.owner - 0.6, 0.3, ZP + 0.6), { dx: -60, dy: 120 }, 'A LOT TO CARRY', { side: -1, sub: 'FAR FROM SITE · FULL-TIME JOB' }, a * ease(prog(t, tFar, 0.4))); } }
    // quotes: type · grade · quantity (teal) vs "good quality" (red)
    { const a = vis(t, tTGQ[0] + 0.5, at('S16_25'), 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(clearQ, 1.0, 0.75, 0.02));
      ['TYPE', 'GRADE', 'QUANTITY'].forEach((s, i) => { const b = a * ease(prog(t, tTGQ[i], 0.35)); const y = q[1] - 60 + i * 46; env.chip(s, q[0] + 70, y, { kind: 'teal', a: b, size: 18 }); env.tick(q[0] + 48, y, 11, b * ease(prog(t, tTGQ[i] + 0.25, 0.4)), COL.teal, 3.5); }); } }
    { const a = vis(t, tGood, at('S16_25'), 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(vagueQ, 0.6, 0.6, 0.03)); env.cross(q[0], q[1], 20, a * ease(prog(t, tGood + 0.2, 0.35)), COL.red);
      L(sheetPoint(vagueQ, 0.0, 0.85, 0.02), { dx: -80, dy: -110 }, '"GOOD QUALITY" = ?', { side: -1, color: COL.red, sub: 'WHATEVER IS CHEAPEST THAT WEEK' }, a * ease(prog(t, tGood + 0.3, 0.35))); } }
    // mixed: a few key items ride back to the owner
    { const [x, z, y] = posAt(t, movesB); L(W3(x + OFF.B, 0.6 + y, z), { dx: -50, dy: -130 }, 'A FEW KEY ITEMS', { side: -1, sub: 'BOUGHT BY THE OWNER' }, vis(t, tOwnerBuys + DUR - 0.3, tQ, 0.3, 0.35)); }
    // advocate reads the agreement (teal); the leader leaves before the pull-back (it ran off the right edge)
    { const a = vis(t, tAdv, tNext + 0.4, 0.3, 0.4), aL = vis(t, tAdv, tNext - 1.15, 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(agree, 0.75, 0.25, 0.04)); env.ring(q, t, tAdv, COL.teal, 10, 60); env.tick(q[0], q[1], 20, a * ease(prog(t, tAdv + 0.1, 0.45)), COL.teal, 5);
      L(sheetPoint(agree, 1.0, 0.9, 0.02), { dx: 60, dy: -110 }, 'ADVOCATE READS IT', { side: 1, color: COL.teal, sub: 'BEFORE YOU SIGN' }, aL * ease(prog(t, tAdv + 0.3, 0.35))); } }
  }

  const KS = (t, o) => K(t, N, o);
  return {
    from, to, update, draw,
    verbs: ['PRINT', 'TRAVEL', 'UNFOLD'],
    keys: [
      KS(from, { dx: -0.6, fy: 0.5, fz: 0.6, yaw: -22, pitch: 36, dist: 31, tx: 1200, ty: 560 }),
      KS(tStruct, { dx: -0.8, fy: 0.5, fz: 0.6, yaw: -22, pitch: 35, dist: 29, tx: 1200, ty: 560 }),
      KS(at('S16_3'), { dx: 0.2, fy: 0.5, fz: -1.4, yaw: -24, pitch: 29, dist: 21, tx: 1190, ty: 600 }),
      KS(at('S16_4') + 0.9, { dx: 0.4, fy: 0.5, fz: -1.4, yaw: -24, pitch: 29, dist: 20, tx: 1190, ty: 600 }),
      KS(tTwo, { dx: -2.4, fy: 0.2, fz: 3.2, yaw: -16, pitch: 54, dist: 27, tx: 1230, ty: 480 }),
      KS(tLab, { dx: -4.2, fy: 0.3, fz: 1.6, yaw: -18, pitch: 48, dist: 23, tx: 1200, ty: 470 }),
      KS(at('S16_8') + 0.8, { dx: -3.0, fy: 0.3, fz: 1.6, yaw: -18, pitch: 48, dist: 25, tx: 1200, ty: 470 }),
      KS(tFull, { dx: -1.2, fy: 0.3, fz: 1.6, yaw: -18, pitch: 48, dist: 26, tx: 1210, ty: 470 }),
      KS(at('S16_11') + 0.6, { dx: -1.0, fy: 0.3, fz: 2.0, yaw: -18, pitch: 49, dist: 25, tx: 1210, ty: 470 }),
      KS(tNeither, { dx: -2.6, fy: 0.1, fz: 3.4, yaw: -16, pitch: 56, dist: 26, tx: 1230, ty: 480 }),
      KS(at('S16_13') + 0.6, { dx: -2.6, fy: 0.1, fz: 3.4, yaw: -16, pitch: 56, dist: 25.5, tx: 1230, ty: 480 }),
      KS(at('S16_14'), { dx: -5.0, fy: 0.2, fz: 2.4, yaw: -18, pitch: 50, dist: 21, tx: 1200, ty: 490 }),
      KS(at('S16_17') + 0.4, { dx: -5.0, fy: 0.2, fz: 2.5, yaw: -18, pitch: 50, dist: 20.5, tx: 1200, ty: 490 }),
      KS(at('S16_18'), { dx: -5.0, fy: 0.3, fz: 2.5, yaw: -18, pitch: 44, dist: 21, tx: 1150, ty: 540 }),   // whole chart above the caption band, pads clear of the BNB mark
      KS(at('S16_19') + 1.2, { dx: -5.0, fy: 0.3, fz: 2.5, yaw: -18, pitch: 44, dist: 20.6, tx: 1150, ty: 540 }),
      KS(at('S16_20'), { dx: -0.2, fy: 0.2, fz: 3.0, yaw: -17, pitch: 51, dist: 21, tx: 1180, ty: 490 }),
      KS(at('S16_21') + 0.6, { dx: -0.2, fy: 0.2, fz: 3.0, yaw: -17, pitch: 51, dist: 20.5, tx: 1180, ty: 490 }),
      KS(at('S16_22'), { dx: PADS.contr + 0.1, fy: 0.6, fz: ZQ + 0.9, yaw: -22, pitch: 26, dist: 14.5, tx: 1200, ty: 600 }),
      KS(at('S16_24') + 1.0, { dx: PADS.contr + 0.1, fy: 0.6, fz: ZQ + 0.9, yaw: -22, pitch: 26, dist: 14, tx: 1200, ty: 600 }),
      KS(at('S16_25'), { dx: 1.2, fy: 0.2, fz: 3.2, yaw: -15, pitch: 54, dist: 30, tx: 1290, ty: 480 }),
      KS(tOwnerBuys, { dx: 1.6, fy: 0.2, fz: 3.0, yaw: -15, pitch: 53, dist: 25, tx: 1240, ty: 480 }),
      KS(at('S16_27') + 1.0, { dx: 1.6, fy: 0.2, fz: 3.2, yaw: -15, pitch: 54, dist: 24.5, tx: 1240, ty: 480 }),
      KS(tQ - 1.25, { dx: 1.6, fy: 0.2, fz: 3.2, yaw: -15, pitch: 54, dist: 24.3, tx: 1240, ty: 480 }),   // hold on the mixed column until the questions
      KS(tQ, { dx: (QX0 + QX1) / 2 + 0.4, fy: 0.1, fz: -2.6, yaw: -14, pitch: 56, dist: 15.5, tx: 1330, ty: 540 }),
      KS(at('S16_31') + 1.0, { dx: (QX0 + QX1) / 2 + 0.4, fy: 0.1, fz: -2.6, yaw: -14, pitch: 56, dist: 15, tx: 1330, ty: 540 }),
      KS(at('S16_32'), { dx: (QX0 + QX1) / 2 + 1.2, fy: 0.3, fz: -2.4, yaw: -18, pitch: 46, dist: 17.5, tx: 1300, ty: 560 }),
      KS(at('S16_33') + 1.2, { dx: (QX0 + QX1) / 2 + 1.2, fy: 0.3, fz: -2.4, yaw: -18, pitch: 46, dist: 17, tx: 1300, ty: 560 }),
      KS(tNext - 1.25, { dx: (QX0 + QX1) / 2 + 1.2, fy: 0.3, fz: -2.4, yaw: -18, pitch: 46, dist: 16.8, tx: 1300, ty: 560 }),   // hold until the bridge
      KS(tNext, { dx: 1.5, fy: 0.5, fz: 0.4, yaw: -22, pitch: 36, dist: 38, tx: 1210, ty: 550 }),
      KS(Math.max(tNext + 1.4, to - 0.2), { dx: 2.0, fy: 0.5, fz: 0.4, yaw: -22, pitch: 35, dist: 40, tx: 1210, ty: 550 }),
    ],
    heads: [
      [from, 'Act two: the *structure*.', 'Now we build the structure.'],
      [at('S16_3'), 'First choice: who *builds*.', 'Not cement or steel, but how you hire the people who build.'],
      [at('S16_5'), 'Two kinds of *contract*.', 'In Karnataka you will mostly hear about these two.'],
      [at('S16_6'), 'Labour contract: you *buy*.', 'You buy the materials. The contractor brings masons, helpers and tools.'],
      [at('S16_9'), 'Full contract: they *supply*.', 'Material and labour. You pay for finished work, stage by stage.'],
      [at('S16_12'), 'Neither is always *better*.', 'Each suits a different kind of owner.'],
      [at('S16_14'), 'Labour: more *control*.', 'You choose the materials and see every bill. But it takes your time.'],
      [at('S16_18'), 'A lot to *carry*.', 'Order, check deliveries, store safely, never run out on a pour day.'],
      [at('S16_20'), 'Full: simpler to *run*.', 'One person is responsible for most things.'],
      [at('S16_22'), 'Only with a *clear* quote.', 'Every material needs a type, a grade and a quantity written against it.'],
      [at('S16_25'), 'Or *mix* the two.', 'Labour and some materials from the contractor, a few key items from you.'],
      [at('S16_28'), 'Three honest *questions*.'],
      [at('S16_32'), 'Get it in *writing*.', 'Scope, materials and payment stages. Have an advocate read it before you sign.'],
      [tNext, 'Next: compare the *quotes*.', 'Once the quotes come in, how do you compare them fairly?'],
    ],
    figs: [
      [from, 'Act 2 opens · the structure · not to scale'],
      [at('S16_5'), 'Labour contract vs full contract · printed comparison'],
      [at('S16_18'), 'What a labour contract asks of the owner'],
      [at('S16_22'), 'A vague quote vs a clear quote · sample documents only'],
      [at('S16_25'), 'Labour, full or mixed · write the split down'],
      [at('S16_28'), 'Three questions to ask yourself · sample agreement only'],
    ],
    notes: [
      [at('S16_5'), at('S16_28'), '[CONFIRM CONTRACT TYPES AND LOCAL TERMS WITH AN ADVOCATE]'],
      [at('S16_32'), to, '[HAVE AN ADVOCATE READ THE AGREEMENT BEFORE YOU SIGN]'],
    ],
    words: ['structure', 'contract', 'control', 'simpler', 'clear', 'type', 'grade', 'quantity', 'mix', 'questions', 'writing', 'advocate'],
  };
}
