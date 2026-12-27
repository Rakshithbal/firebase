// S10 · Home loan in stages — lead verb PRINT (Swiss data: a flat "loan stages vs bills" chart printed on the table), support STACK + UNFOLD.
// Script: scripts/M01/part_2.md § S10. Station 10 sits at env.X; all coordinates are station-local on `root`.
// Beats (on the narrator's word via env.tl):
//   S10_1–2   one big money stack (orange = the idea "one big amount") hovers over the empty plot
//   S10_3–4   it splits into four stacks ("in parts"); the chart PRINTs in front of the track and the stacks land on its release row
//             ("stage-wise release") — demo blocks, no amounts
//   S10_5–10  the bank checks you (applicant sheet UNFOLDs: income, repayment history, other loans) and the property (title, khata,
//             approved plan, cost estimate sheets UNFOLD) → teal ticks "in order" → the orange SANCTION stamp lands
//   S10_11    sanction ≠ money in hand: the stamp goes calm, the four stacks turn to ghosts (planned, not paid)
//   S10_12–14 the house grows stage by stage (foundation + plinth, slab, walls, finishing); on each stage word its column header prints,
//             the orange cell frame moves there and that stage's stack turns solid; inspection markers + clipboard (site visit, photos,
//             engineer's certificate)
//   S10_15–18 own contribution / margin: an orange stack lands first in its own column · how much? when? → ask your bank (teal)
//   S10_19–22 contractor bills print in the second row and match the releases (orange ties); the slab bill slides earlier than the
//             slab release (after inspection) → red CASH GAP → teal "plan your bridge" block fills it
//   S10_23–29 four questions printed on a dark card behind the line, each lights orange as asked; "get it in writing" in teal
//   S10_30    bridge: wide pull-back over the finished station
// After `to` the station keeps a calm, finished model (house, chart, stacks, card); gap, ties, labels and orange are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, wallWithOpenings, unfoldSheet, sheetPoint, printPlane, printText, printLine, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), paperMat = std('#F3EFE6', 0.9), calmMat = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const tealMat = std(COL.teal, 0.6), moneyMat = MAT.budget[0];
  const ghostMat = moneyMat.clone(); ghostMat.transparent = true; ghostMat.opacity = 0.22; ghostMat.depthWrite = false;
  const ink = (a) => `rgba(21,21,21,${a})`;
  const sampleDoc = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.08)}px Plex`; x.fillText(title, w * 0.1, h * 0.15);
    for (let i = 0; i < 8; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.26 + i * 0.07), w * (0.8 - (i % 3) * 0.12), h * 0.022); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };
  const setMat = (list, m) => list.forEach((o) => (o.material = m));

  // ---------- layout ----------
  const HX = -0.1, ZH = -2.4;                                   // house (behind the track)
  const CW = 2.7, CX0 = -6.75, colC = (i) => CX0 + CW * (i + 0.5);   // chart columns: 0 own money, 1 foundation+plinth, 2 slab, 3 walls, 4 finishing
  const ZA = 2.65, ZB = 4.05;                                  // chart rows: A bank releases, B contractor bills
  const RX = 0.75;                                             // release sits late in its column (after the inspection marker)

  // ---------- times ----------
  const tBig = at('S10_1'), tParts = at('S10_3', 'parts'), tSW = at('S10_4', 'stagewise'), tGhost = at('S10_11');
  const tStage = [null, at('S10_13', 'foundation'), at('S10_13', 'slab'), at('S10_13', 'walls'), at('S10_13', 'finishing')];
  const tPlinth = at('S10_13', 'plinth');
  const tInsp = at('S10_14', 'inspect'), tPhotos = at('S10_14', 'photos'), tCert = at('S10_14', 'certificate');
  const tOwn = at('S10_15', 'own'), tContr = at('S10_16', 'contribution');
  const tBills = at('S10_20', 'payment'), tMatch = at('S10_20', 'stages'), tSlabBill = at('S10_21', 'slab'), tGap = at('S10_21', 'inspection'), tBridge = at('S10_21', 'bridge');
  const tQ = at('S10_23', 'questions'), tQs = [at('S10_24'), at('S10_25'), at('S10_26'), at('S10_27')], tWrite = at('S10_29', 'writing');
  const tSanc = at('S10_10', 'sanctions'), tOrder = at('S10_10', 'order');

  // ---------- plot + house (grows stage by stage) ----------
  const hs = new THREE.Group(); hs.position.set(HX, 0, ZH); root.add(hs);
  hs.add(span(-1.95, 1.95, 0, 0.1, -1.55, 1.55, MAT.soilSide, 0.03));
  const HWd = 2.9, HDd = 2.3, PH = 0.36, Y1 = 1.42, WH = Y1 - PH;
  const foot = [], cols = [];
  [-1.3, 0, 1.3].forEach((x) => [-1.0, 1.0].forEach((z) => { foot.push(span(x - 0.25, x + 0.25, 0.1, 0.22, z - 0.25, z + 0.25, MAT.concrete, 0.02)); cols.push(span(x - 0.1, x + 0.1, PH, Y1, z - 0.1, z + 0.1, MAT.concrete, 0.015)); }));
  foot.forEach((o) => hs.add(o)); cols.forEach((o) => hs.add(o));
  const plinth = span(-1.55, 1.55, 0.22, PH, -1.25, 1.25, MAT.plinthBase, 0.02); hs.add(plinth);
  const slab = span(-1.7, 1.7, Y1, Y1 + 0.13, -1.4, 1.4, MAT.slab, 0.02); hs.add(slab);
  const OPEN = { front: [{ x0: -0.25, x1: 0.35, y0: 0, y1: 0.9 }, { x0: -1.15, x1: -0.6, y0: 0.4, y1: 0.85 }, { x0: 0.7, x1: 1.25, y0: 0.4, y1: 0.85 }], left: [{ x0: -0.3, x1: 0.3, y0: 0.4, y1: 0.85 }], right: [{ x0: -0.3, x1: 0.3, y0: 0.4, y1: 0.85 }], back: [] };
  const wall4 = (mat, off, t) => { const g = new THREE.Group(); const w = HWd + 2 * off, d = HDd + 2 * off;
    const f = wallWithOpenings(w, WH, t, OPEN.front, mat); f.position.z = d / 2 - t / 2; g.add(f);
    const b = wallWithOpenings(w, WH, t, OPEN.back, mat); b.position.z = -d / 2 + t / 2; b.rotation.y = Math.PI; g.add(b);
    const l = wallWithOpenings(d - 2 * t, WH, t, OPEN.left, mat); l.position.x = -w / 2 + t / 2; l.rotation.y = -Math.PI / 2; g.add(l);
    const r = wallWithOpenings(d - 2 * t, WH, t, OPEN.right, mat); r.position.x = w / 2 - t / 2; r.rotation.y = Math.PI / 2; g.add(r);
    g.position.y = PH; hs.add(g); return g; };
  const walls = wall4(MAT.brick, 0, 0.1), finish = wall4(MAT.house, 0.05, 0.025);
  const door = span(-0.24, 0.34, PH, PH + 0.89, HDd / 2 + 0.08, HDd / 2 + 0.11, timberMat, 0.01); hs.add(door);

  // ---------- money stacks (STACK): one big stack → four stage stacks; own contribution stack ----------
  const stg = [1, 2, 3, 4].map((i) => { const g = new THREE.Group(); [0, 1].forEach((j) => g.add(block(0.62, 0.2, 0.62, moneyMat, { r: 0.025, at: V(0, 0.1 + j * 0.225, 0) }))); root.add(g); return { g, i, ms: meshes(g) }; });
  const own = new THREE.Group(); [0, 1, 2].forEach((j) => own.add(block(0.8, 0.2, 0.7, M.orange, { r: 0.025, at: V(0, 0.1 + j * 0.225, 0) }))); own.position.set(colC(0), 0, ZA); root.add(own); const ownMs = meshes(own);

  // ---------- the chart (PRINT), in front of the track ----------
  const CXa = -9.75, CXb = 6.9, CZa = 0.95, CZb = 5.35;
  const grid = printPlane(CXb - CXa, CZb - CZa, (x, w, h) => { const U = (xx) => ((xx - CXa) / (CXb - CXa)) * w, Vv = (zz) => ((zz - CZa) / (CZb - CZa)) * h;
    x.strokeStyle = 'rgba(143,179,218,0.75)'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, Vv(4.75) - 3);
    x.lineWidth = 2; x.strokeStyle = 'rgba(143,179,218,0.5)';
    [1.9, 3.4].forEach((z) => { x.beginPath(); x.moveTo(3, Vv(z)); x.lineTo(w - 3, Vv(z)); x.stroke(); });
    for (let i = 0; i <= 5; i++) { const xx = U(CX0 + i * CW); x.beginPath(); x.moveTo(xx, 3); x.lineTo(xx, Vv(4.75)); x.stroke(); }
    // build-progress arrow along the bottom
    x.strokeStyle = 'rgba(238,243,250,0.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(U(CX0), Vv(5.05)); x.lineTo(U(6.6), Vv(5.05)); x.stroke();
    x.beginPath(); x.moveTo(U(6.6), Vv(5.05)); x.lineTo(U(6.35), Vv(4.93)); x.moveTo(U(6.6), Vv(5.05)); x.lineTo(U(6.35), Vv(5.17)); x.stroke(); }, { px: 110, y: 0.004 });
  grid.position.set((CXa + CXb) / 2, 0.004, (CZa + CZb) / 2); root.add(grid);
  const ptxt = (s, size, color, x, z, align = 'left', spacing = 0.06, weight = 600) => { const p = printText(s, { size, weight, align, spacing, color }); p.position.set(align === 'left' ? x + p.userData.w / 2 : x, 0.006, z); root.add(p); return p; };
  const rowA = new THREE.Group(), rowB = new THREE.Group(); root.add(rowA, rowB);
  [['BANK', 2.42], ['RELEASES', 2.88]].forEach(([s, z]) => { const p = ptxt(s, 0.36, PAL.ink, CXa + 0.2, z); root.remove(p); rowA.add(p); });
  [['CONTRACTOR', 3.82], ['BILLS', 4.28]].forEach(([s, z]) => { const p = ptxt(s, 0.36, PAL.ink, CXa + 0.2, z); root.remove(p); rowB.add(p); });
  const foot2 = ptxt('BUILD PROGRESS  ·  DEMO · NO AMOUNTS', 0.3, PP.label, CX0, 5.05 + 0.32);
  const HEAD = [['OWN MONEY', 'MARGIN'], ['FOUNDATION', '+ PLINTH'], ['SLAB', ''], ['WALLS', ''], ['FINISHING', '']];
  const heads = HEAD.map(([a, b], i) => { const g = new THREE.Group(); root.add(g); const x0 = CX0 + CW * i + 0.16;
    const p1 = ptxt(a, 0.36, PAL.ink, x0, 1.22); root.remove(p1); g.add(p1); if (b) { const p2 = ptxt(b, 0.3, PP.label, x0, 1.6); root.remove(p2); g.add(p2); } return g; });
  // orange frame on the live stage cell (one plane, moved per frame)
  const cellHot = printPlane(CW - 0.16, 1.4, (x, w, h) => { x.strokeStyle = PP.orange; x.lineWidth = 10; x.strokeRect(6, 6, w - 12, h - 12); }, { px: 90, y: 0.007 }); root.add(cellHot);
  // inspection markers (label-blue diamonds) before each release
  const diamonds = [1, 2, 3, 4].map((i) => { const d = printPlane(0.42, 0.42, (x, w, h) => { x.fillStyle = 'rgba(143,179,218,0.95)'; x.beginPath(); x.moveTo(w / 2, 4); x.lineTo(w - 4, h / 2); x.lineTo(w / 2, h - 4); x.lineTo(4, h / 2); x.closePath(); x.fill();
    x.fillStyle = 'rgba(14,36,64,1)'; x.beginPath(); x.arc(w / 2, h / 2, w * 0.1, 0, 7); x.fill(); }, { px: 120, y: 0.007 }); d.position.set(colC(i) + 0.02, 0.007, ZA); root.add(d); return d; });
  // contractor bills: cream cards in row B (slab bill slides earlier on the gap beat)
  const bills = [1, 2, 3, 4].map((i) => { const b = block(0.6, 0.035, 0.7, paperMat, { r: 0.008, at: V(colC(i) + RX, 0.018, ZB) }); root.add(b); return b; });
  // ties: orange lines bill ↔ release (match)
  const ties = [1, 2, 3, 4].map((i) => { const l = printLine(colC(i) + RX, 3.68, colC(i) + RX, 3.12, 0.07, PP.orange, 0.999, 0.008); root.add(l); return l; });
  // cash gap (red, translucent) and bridge (teal block)
  const GX0 = colC(2) - 0.5, GX1 = colC(2) + RX - 0.36;
  const gap = printPlane(GX1 - GX0, 2.5, (x, w, h) => { x.fillStyle = 'rgba(217,58,43,0.35)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(217,58,43,0.95)'; x.lineWidth = 6; x.setLineDash([16, 10]); x.strokeRect(3, 3, w - 6, h - 6); }, { px: 90, y: 0.009 });
  gap.position.set((GX0 + GX1) / 2, 0.009, 3.3); gap.material.color.set('#FFFFFF'); root.add(gap);
  const bridge = span(GX0 + 0.04, GX1 - 0.04, 0, 0.14, ZB - 0.36, ZB + 0.36, tealMat, 0.02); root.add(bridge);

  // ---------- the checks (UNFOLD): applicant + four property sheets behind the line, SANCTION stamp ----------
  const SZ = -2.25;
  const appl = unfoldSheet({ w: 0.95, h: 1.25, angle: 0, base: 0.4, px: 220, draw: sampleDoc('APPLICANT') }); appl.position.set(-9.2, 0, SZ); root.add(appl);
  const PROPX = [-7.75, -6.65, -5.55, -4.45], PROPN = ['TITLE', 'KHATA', 'PLAN', 'ESTIMATE'];
  const props = PROPX.map((x, i) => { const s = unfoldSheet({ w: 0.95, h: 1.25, angle: 0, base: 0.4, px: 220, draw: sampleDoc(PROPN[i]) }); s.position.set(x, 0, SZ); root.add(s); return s; });
  const stamp = new THREE.Group(); stamp.add(block(2.5, 0.1, 0.58, M.orange, { r: 0.02, at: V(0, 0.05, 0) })); const stampMs = meshes(stamp);
  { const p = printText('SANCTION', { size: 0.34, weight: 600, spacing: 0.2, color: PAL.ink }); p.position.set(0, 0.104, 0); stamp.add(p); }
  stamp.position.set(-6.1, 0, -1.08); root.add(stamp);
  // inspection clipboard beside the house
  const clip = unfoldSheet({ w: 0.7, h: 0.92, angle: 0, base: 0.32, px: 220, draw: sampleDoc('INSPECTION') }); clip.position.set(HX - 2.55, 0, -1.75); root.add(clip);

  // ---------- four questions (PRINT) on a dark card behind the line ----------
  // card pushed 2 units up the line (was 4.3 … 11.4) so the house stays out of the text column in the questions shot
  const QX0 = 6.3, QX1 = 13.4, QZ0 = -4.35, QZ1 = -0.95;
  const qcard = printPlane(QX1 - QX0, QZ1 - QZ0, (x, w, h) => { x.fillStyle = 'rgba(7,20,38,0.72)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(143,179,218,0.7)'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); }, { px: 90, y: 0.004 });
  qcard.position.set((QX0 + QX1) / 2, 0.004, (QZ0 + QZ1) / 2); root.add(qcard);
  const qTitle = ptxt('QUESTIONS FOR YOUR BANK', 0.28, PP.label, QX0 + 0.3, QZ0 + 0.45, 'left', 0.14, 500);
  const QS = ['1  WHAT ARE THE STAGES?', '2  WHAT IS NEEDED BEFORE EACH RELEASE?', '3  HOW LONG DOES A RELEASE TAKE?', '4  WHEN DOES REPAYMENT START?'];
  const qLines = QS.map((s, i) => { const z = QZ0 + 1.0 + i * 0.55; const c = ptxt(s, 0.27, PAL.ink, QX0 + 0.3, z, 'left', 0.0); const o = ptxt(s, 0.27, PP.orange, QX0 + 0.3, z, 'left', 0.0); o.position.y = 0.0068; return { c, o }; });
  const qWrite = ptxt('GET THE ANSWERS IN WRITING', 0.27, COL.teal, QX0 + 0.3, QZ1 - 0.32, 'left', 0.08);

  // ---------- per frame ----------
  function update(t) {
    const on = t >= from, done = t >= to; root.visible = on;
    if (!on) return;
    // house
    const pop = (o, t0, dur = 0.45, drop = 0.6) => { const u = prog(t, t0, dur); o.visible = u > 0; if (!o.userData.home) o.userData.home = o.position.clone(); const h = o.userData.home; o.position.set(h.x, h.y + drop * (1 - easeOut(u)), h.z); };
    foot.forEach((o, i) => pop(o, tStage[1] + i * 0.06)); pop(plinth, tPlinth, 0.5, 0.5);
    cols.forEach((o, i) => pop(o, tStage[2] - 0.2 + i * 0.05, 0.4, 0.8)); pop(slab, tStage[2] + 0.25, 0.5, 0.8);
    { const u = prog(t, tStage[3], 0.8); walls.visible = u > 0; walls.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    { const u = prog(t, tStage[4], 0.8); finish.visible = u > 0; finish.scale.set(1, Math.max(0.001, ease(u)), 1); door.visible = u > 0.6; }
    // stage stacks: merged over the plot → split → land on the release row → ghosts after sanction → solid on their stage word
    stg.forEach(({ g, i, ms }) => { const k = i - 1;
      const u0 = prog(t, tBig + k * 0.08, 0.6); const u1 = ease(prog(t, tParts + k * 0.06, 0.9)); const u2 = ease(prog(t, tSW + k * 0.15, 1.0));
      const ax = HX, ay = 2.9 + k * 0.47, bx = HX - 2.1 + k * 1.4, by = 2.9, cx = colC(i) + RX;
      let x = lerp(lerp(ax, bx, u1), cx, u2), y = lerp(lerp(ay, by, u1), 0, u2) + Math.sin(Math.PI * u2) * 0.9, z = lerp(ZH, ZA, u2);
      const ts = tStage[i]; const solid = t >= ts + 0.25; if (solid) y += 0.5 * (1 - easeOut(prog(t, ts + 0.25, 0.45)));
      g.position.set(x, y, z); g.visible = u0 > 0; g.scale.setScalar(Math.max(0.001, easeOut(u0)));
      setMat(ms, t < tParts ? M.orange : (t >= tGhost && !solid ? ghostMat : moneyMat)); });
    // own contribution: orange stack lands first in its own column; calm once the next idea comes
    { const u = prog(t, tOwn, 0.55); own.visible = u > 0; own.position.y = 0.9 * (1 - easeOut(u)); setMat(ownMs, t < at('S10_19') ? M.orange : moneyMat); }
    // chart print: grid wipes in on "stage-wise", row labels, headers per stage
    // while the camera is close on the bank's checks (S10_6–11) the chart lies under the caption band: dim its prints there
    { const u = ease(prog(t, tSW - 0.5, 0.9)), dim = 1 - vis(t, at('S10_6'), at('S10_12'), 0.6, 0.8); setOp(grid, u * (0.25 + 0.75 * dim) * 0.999); grid.scale.set(Math.max(0.001, u), 1, 1); grid.position.x = CXa + (CXb - CXa) * u / 2;
      setOp(foot2, u * 0.95 * dim); setOp(rowA, ease(prog(t, tSW, 0.6)) * dim); setOp(rowB, ease(prog(t, tBills - 0.4, 0.6))); }
    heads.forEach((g, i) => setOp(g, ease(prog(t, i === 0 ? tOwn : tStage[i], 0.5))));
    { let k = 0; for (let i = 1; i <= 4; i++) if (t >= tStage[i]) k = i; const a = k ? vis(t, tStage[1], at('S10_14'), 0.3, 0.4) : 0;
      setOp(cellHot, done ? 0 : a); cellHot.position.set(colC(Math.max(1, k)), 0.007, ZA); }
    diamonds.forEach((d, i) => setOp(d, ease(prog(t, tInsp + i * 0.12, 0.4)) * 0.999));
    // bills + ties + gap + bridge
    bills.forEach((b, i) => { const u = prog(t, tBills + i * 0.12, 0.45); b.visible = u > 0; let x = colC(i + 1) + RX; if (i === 1) x = lerp(x, colC(2) - 0.85, ease(prog(t, tSlabBill, 0.8)));
      b.position.set(x, 0.018 + 0.5 * (1 - easeOut(u)), ZB); });
    ties.forEach((l, i) => setOp(l, done ? 0 : vis(t, tMatch + i * 0.1, i === 1 ? tSlabBill : at('S10_21', 'inspection') + 0.6, 0.35, 0.35) * 0.999));
    setOp(gap, done ? 0 : vis(t, tGap, at('S10_23'), 0.35, 0.4) * (1 - 0.55 * ease(prog(t, tBridge + 0.3, 0.6))));
    { const u = prog(t, tBridge, 0.5); bridge.visible = !done && u > 0; bridge.scale.set(Math.max(0.001, easeOut(u)), 1, 1); }
    // checks
    grow(appl, prog(t, at('S10_6') - 0.3, 0.4)); setAngle(appl, 78 * ease(prog(t, at('S10_6', 'checks') - 0.2, 0.8)));
    props.forEach((s, i) => { grow(s, prog(t, at('S10_8', 'property') - 0.3 + i * 0.08, 0.4)); setAngle(s, 78 * ease(prog(t, at('S10_9', ['title', 'khata', 'plan', 'estimate'][i]) - 0.1, 0.7))); });
    { const u = prog(t, tSanc, 0.55); stamp.visible = u > 0; stamp.position.y = 1.0 * (1 - easeOut(u)) - (u > 0.82 ? 0.02 * Math.sin(Math.PI * (u - 0.82) / 0.18) : 0); setMat(stampMs, t < at('S10_12') ? M.orange : calmMat); }
    grow(clip, prog(t, tInsp - 0.3, 0.4)); setAngle(clip, 76 * ease(prog(t, tInsp, 0.7)));
    // questions card
    { const u = ease(prog(t, tQ - 0.2, 0.7)); setOp(qcard, u * 0.999); setOp(qTitle, u * 0.95);
      qLines.forEach(({ c, o }, i) => { const a = ease(prog(t, tQs[i] - 0.15, 0.45)); setOp(c, a); setOp(o, done ? 0 : a * vis(t, tQs[i] - 0.15, i < 3 ? tQs[i + 1] : at('S10_28'), 0.3, 0.3)); });
      setOp(qWrite, ease(prog(t, tWrite, 0.5))); }
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, W3 = (x, y, z) => V(X + x, y, z);
    // one big amount / in parts
    L(W3(HX + 0.3, 4.6, ZH), { dx: 90, dy: -60 }, 'ONE BIG AMOUNT?', { side: 1 }, vis(t, tBig + 0.6, tParts, 0.3, 0.3));
    L(W3(HX + 2.1, 3.4, ZH), { dx: 80, dy: -70 }, 'IN PARTS', { side: 1, sub: 'AS THE BUILDING GOES UP' }, vis(t, tParts + 0.6, tSW + 0.3, 0.3, 0.3));
    L(W3(colC(4) + RX, 0.5, ZA), { dx: -60, dy: -110 }, 'STAGE-WISE RELEASE', { side: -1, sub: 'DEMO BLOCKS · NO AMOUNTS' }, vis(t, tSW + 1.2, at('S10_5') + 0.6, 0.3, 0.4));
    // you: income, repayment history, other loans (teal ticks as each is named)
    { const a = vis(t, at('S10_6', 'checks') + 0.3, at('S10_8') + 0.2, 0.3, 0.35); if (a > 0) { const q = env.proj(sheetPoint(appl, 0.5, 1.0, 0.02));
      L(q, { dx: 40, dy: -150 }, 'YOU', { side: 1, sub: 'THE APPLICANT' }, a);
      [['income', 'INCOME'], ['repayment', 'REPAYMENT HISTORY'], ['loans', 'OTHER LOANS']].forEach(([w, s], i) => { const t0 = at('S10_7', w); const b = a * ease(prog(t, t0, 0.35)); const y = q[1] - 95 + i * 42;
        env.chip(s, q[0] + 150, y, { a: b, size: 17 }); env.tick(q[0] + 128, y, 11, b * ease(prog(t, t0 + 0.3, 0.4)), COL.teal, 3.5); }); } }
    // property: title, khata, approved plan, cost estimate → ticks on "in order"
    { const end = at('S10_11') + 0.3; const names = ['TITLE DOCUMENTS', 'KHATA', 'APPROVED PLAN', 'COST ESTIMATE'];
      props.forEach((s, i) => { const w = ['title', 'khata', 'plan', 'estimate'][i]; const a = vis(t, at('S10_9', w) + 0.3, end, 0.3, 0.35); if (a <= 0) return; const q = env.proj(sheetPoint(s, 0.5, 1.0, 0.02));
        L(q, { dx: (i - 1.5) * 30, dy: -70 - i * 40 }, names[i], { side: i < 2 ? -1 : 1 }, a); env.tick(q[0], q[1] + 40, 14, a * ease(prog(t, tOrder + i * 0.12, 0.45)), COL.teal, 4); }); }
    // sanction ≠ money in hand
    L(W3(-6.1 + 1.0, 0.12, -1.08), { dx: 130, dy: -60 }, 'SANCTION', { side: 1, sub: 'NOT YET MONEY IN HAND' }, vis(t, at('S10_11') + 0.2, at('S10_12') + 0.4, 0.3, 0.35));
    // inspection before each release
    { const a = vis(t, tInsp + 0.3, at('S10_15'), 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(clip, 0.5, 1.0, 0.02)); L(q, { dx: -30, dy: -120 }, 'BEFORE EACH RELEASE', { side: -1 }, a);
      [[tInsp, 'SITE VISIT'], [tPhotos, 'PHOTOS'], [tCert, "ENGINEER'S CERTIFICATE"]].forEach(([t0, s], i) => env.chip(s, q[0] - 210, q[1] - 70 + i * 42, { a: a * ease(prog(t, t0, 0.35)), size: 17, align: 'right' })); } }
    // own contribution
    { const a = vis(t, tContr, at('S10_19'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3(colC(0), 0.7, ZA)); L(q, { dx: -40, dy: -150 }, 'OWN CONTRIBUTION', { side: -1, sub: 'OR MARGIN', color: COL.orange }, a);
      env.chip('HOW MUCH?', q[0] + 40, q[1] - 200, { a: a * ease(prog(t, at('S10_17'), 0.35)), size: 17 }); env.chip('WHEN?', q[0] + 230, q[1] - 200, { a: a * ease(prog(t, at('S10_17', 'when'), 0.35)), size: 17 });
      env.chip('ASK YOUR BANK', q[0] + 40, q[1] - 152, { kind: 'teal', a: a * ease(prog(t, at('S10_18'), 0.35)), size: 17 }); } }
    // match bills to releases
    { const q = env.proj(W3(colC(4) + RX, 0.05, 3.4)); L(q, { dx: -60, dy: -190 }, 'MATCH BILLS TO RELEASES', { side: -1 }, vis(t, tMatch + 0.4, tSlabBill, 0.3, 0.35)); }
    // cash gap (red) → bridge (teal)
    { const a = vis(t, tGap + 0.3, at('S10_23'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3((GX0 + GX1) / 2, 0.02, 2.2)); L(q, { dx: 70, dy: -250 }, 'CASH GAP', { side: 1, color: COL.red, sub: 'BILL BEFORE RELEASE' }, a * (1 - 0.6 * ease(prog(t, tBridge + 0.4, 0.5)))); } }
    { const a = vis(t, tBridge + 0.35, at('S10_23'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3((GX0 + GX1) / 2, 0.15, ZB + 0.3)); L(q, { dx: -60, dy: 70 - 300 }, 'PLAN YOUR BRIDGE', { side: -1, color: COL.teal }, a); } }
    // get it in writing
    { const a = vis(t, tWrite + 0.3, at('S10_30') + 0.5, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(QX0 + 0.1, 0.02, QZ1 - 0.32)); env.tick(q[0] - 10, q[1], 16, a, COL.teal, 4.5); } }
  }

  const KS = (t, o) => K(t, N, o);
  return {
    from, to, update, draw,
    verbs: ['PRINT', 'STACK', 'UNFOLD'],
    keys: [
      KS(from, { dx: -0.5, fy: 1.2, fz: -0.8, yaw: -24, pitch: 27, dist: 30, tx: 1200, ty: 560 }),
      KS(at('S10_2'), { dx: -0.3, fy: 1.2, fz: -0.6, yaw: -24, pitch: 27, dist: 28.5, tx: 1200, ty: 560 }),
      KS(tParts, { dx: -1.3, fy: 0.6, fz: 1.0, yaw: -20, pitch: 38, dist: 33, tx: 1220, ty: 520 }),
      KS(at('S10_5'), { dx: -1.3, fy: 0.6, fz: 1.1, yaw: -20, pitch: 38, dist: 32, tx: 1220, ty: 520 }),
      KS(at('S10_6'), { dx: -7.0, fy: 0.6, fz: -1.6, yaw: -24, pitch: 32, dist: 16.5, tx: 1180, ty: 650 }),
      KS(at('S10_9'), { dx: -6.6, fy: 0.6, fz: -1.6, yaw: -24, pitch: 32, dist: 16.5, tx: 1180, ty: 650 }),
      KS(at('S10_11'), { dx: -6.4, fy: 0.5, fz: -1.4, yaw: -24, pitch: 33, dist: 16, tx: 1180, ty: 650 }),
      KS(at('S10_12'), { dx: -1.2, fy: 0.5, fz: 0.6, yaw: -20, pitch: 42, dist: 29, tx: 1230, ty: 540 }),
      KS(at('S10_14'), { dx: -1.0, fy: 0.5, fz: 0.8, yaw: -20, pitch: 43, dist: 28, tx: 1230, ty: 540 }),
      KS(tOwn, { dx: -4.6, fy: 0.3, fz: 1.8, yaw: -20, pitch: 46, dist: 21, tx: 1200, ty: 560 }),
      KS(at('S10_18') + 0.6, { dx: -4.4, fy: 0.3, fz: 1.8, yaw: -20, pitch: 46, dist: 20.5, tx: 1200, ty: 560 }),
      KS(at('S10_19'), { dx: -1.4, fy: 0.2, fz: 2.6, yaw: -18, pitch: 50, dist: 29.5, tx: 1240, ty: 520 }),
      KS(tSlabBill, { dx: -0.6, fy: 0.2, fz: 2.9, yaw: -16, pitch: 52, dist: 25, tx: 1290, ty: 540 }),
      KS(at('S10_22') - 0.2, { dx: -0.5, fy: 0.2, fz: 2.9, yaw: -16, pitch: 52, dist: 24.5, tx: 1290, ty: 540 }),
      KS(tQ, { dx: 9.85, fy: 0.1, fz: -2.65, yaw: -6, pitch: 58, dist: 15.5, tx: 1250, ty: 540 }),
      KS(Math.max(at('S10_27') + 0.8, at('S10_30') - 0.3), {   // hold on the questions card through 'get the answers in writing'
       dx: 9.85, fy: 0.1, fz: -2.65, yaw: -6, pitch: 58, dist: 15, tx: 1250, ty: 540 }),
      KS(at('S10_30'), { dx: 0.0, fy: 0.6, fz: 0.2, yaw: -22, pitch: 36, dist: 38, tx: 1220, ty: 540 }),
      KS(Math.max(at('S10_30') + 1.4, to - 0.2), { dx: 0.2, fy: 0.6, fz: 0.2, yaw: -22, pitch: 35, dist: 40, tx: 1220, ty: 540 }),
    ],
    heads: [
      [from, 'Not one big *amount*.', 'For building a house, a home loan usually arrives in parts.'],
      [at('S10_3'), 'Released in *stages*.', 'The bank generally releases money as the building goes up.'],
      [at('S10_5'), 'First, the bank *checks*.', 'You, then the property.'],
      [at('S10_10'), 'Then the *sanction*.', 'But sanction is not the same as money in hand.'],
      [at('S10_12'), 'Money follows the *work*.', 'Foundation and plinth, slab, walls, finishing. Progress may be inspected before each release.'],
      [at('S10_15'), 'Your own money *first*.', 'Own contribution, or margin. How much and when depends on your bank and your loan.'],
      [at('S10_19'), 'Match bills to *releases*.', 'Line up your contractor’s payment schedule with the bank’s stages.'],
      [at('S10_21'), 'Plan for the cash *gap*.', 'If a bill comes before the release, you need cash to bridge it.'],
      [at('S10_23'), 'Ask your bank *questions* early.'],
      [at('S10_28'), 'Get it in *writing*.', 'Rules and terms differ from bank to bank.'],
      [at('S10_30'), 'Next: the *team*.', 'The people who turn the plan into a house.'],
    ],
    figs: [
      [from, 'Home loan in stages · demo blocks, no amounts · not to scale'],
      [at('S10_5'), 'What the bank usually checks · sample documents only'],
      [at('S10_12'), 'Bank releases vs construction stages · demo chart, no amounts'],
      [at('S10_19'), 'Contractor bills vs bank releases · demo chart'],
      [at('S10_23'), 'Four questions for your bank'],
    ],
    notes: [
      [at('S10_3'), at('S10_15'), '[ASK YOUR BANK · STAGES, CHECKS, INSPECTION]'],
      [at('S10_15'), at('S10_19'), '[ASK YOUR BANK · OWN CONTRIBUTION / MARGIN]'],
      [at('S10_19'), at('S10_23'), '[ASK YOUR BANK · RELEASE TIMING]'],
      [at('S10_23'), to, '[ASK YOUR BANK OR CA · TERMS DIFFER BY BANK]'],
    ],
    words: ['stage-wise', 'sanctions', 'stages', 'contribution', 'margin', 'gap', 'writing'],
  };
}
