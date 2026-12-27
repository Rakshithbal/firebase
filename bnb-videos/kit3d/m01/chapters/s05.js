// S05 · Khata A vs B and e-khata — lead verb PRINT (Swiss data), support UNFOLD (sample cards / sheets stand up) and TRAVEL (the set rides to the advocate).
// Script: scripts/M01/part_1.md § S05. Station 05 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S05_1–3   the plot (orange pegs) and two blank sample cards stand up, KHATA · A and KHATA · B; chips LOAN / BUILDING PLAN / FUTURE SALE
//   S05_4–8   what a khata is: a local-body building links to a flat sample record (orange frame); fields PROPERTY / ASSESSED FOR TAX light up;
//             a sample deed stands beside it — DEED → OWNERSHIP, KHATA → RECORD FOR TAX (not title)
//   S05_9–15  the Swiss chart printed on the table, row by row: A-khata (orange) meets rules, usually easier for plan + loan; B-khata: a gap
//             (orange), tax collected, plan / loan may be harder, conversion rules change → teal "check the current position for your plot"
//   S05_16–20 the e-khata: a dark-glass sample screen stands up (orange bezel); fields PROPERTY ID / OWNER / DETAILS; an old printout greys (red ×)
//   S05_21–25 the check (PRINT, camera tilts down): e-khata card next to the sale deed, rows link and tick teal; tax receipts stack on;
//             "if anything differs" → one row flashes red, STOP AND ASK WHY
//   S05_26–28 before any advance (orange bar, locked): bank → "will you lend?", architect → "can a plan be approved?"
//   S05_29–30 the whole set TRAVELs the track to a teal ADVOCATE mark, the advance unlocks teal; an ENCUMBRANCE sample peeks in at the edge
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), paperMat = std('#F3EFE6', 0.9), tealMat = std(COL.teal, 0.6), calmMat = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  // blank sample document (cream paper, ink bars, SAMPLE line)
  const sampleDoc = (title, rows = 8) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText(title, w * 0.1, h * 0.15);
    for (let i = 0; i < rows; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.26 + i * 0.075), w * (0.8 - (i % 3) * 0.12), h * 0.022); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };
  // a flat sample card with labelled field rows (fractions f along the card, top = back)
  const fieldDoc = (title, fields, fs) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.5); x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText(title, w * 0.08, h * 0.15);
    fields.forEach((s, i) => { const y = h * fs[i]; x.fillStyle = ink(0.6); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText(s, w * 0.08, y - h * 0.02); x.fillStyle = ink(0.16); x.fillRect(w * 0.08, y + h * 0.005, w * 0.84, h * 0.03); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const cell = (s, x, z, { size = 0.27, color = PAL.ink, align = 'center', y = 0.005, weight = 600 } = {}) => { const m = printText(s, { size, weight, color, align, spacing: 0.08 });
    m.position.set(align === 'left' ? x + m.userData.w / 2 : x, y, z); root.add(m); return m; };

  // ---------- layout (x offsets from X) ----------
  const ZL = -1.9;
  // 1 · intro: plot with pegs + two khata cards
  const plot = new THREE.Group(); plot.position.set(-9.1, 0, -2.4); root.add(plot);
  plot.add(span(-1.2, 1.2, 0, 0.14, -1.0, 1.0, MAT.soilSide, 0.03), span(-1.12, 1.12, 0.14, 0.18, -0.92, 0.92, MAT.grass, 0.02));
  const pegs = (mat) => { const g = new THREE.Group(); [[-1.0, -0.78], [1.0, -0.78], [1.0, 0.78], [-1.0, 0.78]].forEach(([x, z]) => g.add(block(0.07, 0.42, 0.07, mat, { r: 0.01, at: V(x, 0.39, z) }))); return g; };
  const pegsT = pegs(timberMat), pegsO = pegs(M.orange); plot.add(pegsT, pegsO);
  const cards = ['KHATA · A', 'KHATA · B'].map((s, i) => { const c = unfoldSheet({ w: 0.82, h: 1.12, angle: 0, base: 0.42, px: 230, draw: sampleDoc(s) }); c.position.set(-7.35 + i * 1.05, 0, -1.75); root.add(c); return c; });

  // 2 · what a khata is: local-body building → flat record card; a sample deed stands beside it
  const civic = new THREE.Group(); civic.position.set(-5.05, 0, -3.55); root.add(civic);
  civic.add(span(-0.75, 0.75, 0, 0.12, -0.5, 0.5, MAT.concrete, 0.02), span(-0.6, 0.6, 0.12, 0.95, -0.38, 0.38, MAT.house, 0.02), span(-0.7, 0.7, 0.95, 1.05, -0.46, 0.46, MAT.concrete, 0.02));
  for (let i = 0; i < 4; i++) civic.add(span(-0.5 + i * 0.32 - 0.04, -0.5 + i * 0.32 + 0.04, 0.12, 0.95, 0.4, 0.46, MAT.concrete, 0.01));
  civic.add(span(-0.12, 0.12, 0.12, 0.6, 0.381, 0.392, timberMat, 0.005));
  const RC = { x: -4.55, z: -1.75, w: 1.8, h: 1.25 }, RF = [0.36, 0.58, 0.8];
  const rec = printPlane(RC.w, RC.h, fieldDoc('KHATA · SAMPLE', ['PROPERTY', 'ASSESSED FOR TAX', 'LOCAL BODY'], RF), { px: 220, y: 0.006 }); rec.position.set(RC.x, 0.006, RC.z); root.add(rec);
  const recBase = block(RC.w + 0.06, 0.012, RC.h + 0.06, paperMat, { r: 0.004, at: V(RC.x, 0.003, RC.z) }); root.add(recBase); rec.position.y = 0.014;
  const fz = (f) => RC.z - RC.h / 2 + f * RC.h;
  const hl = [0, 1].map((i) => { const p = printPlane(RC.w * 0.88, 0.17, (x, w, h) => { x.fillStyle = 'rgba(143,179,218,0.55)'; x.fillRect(0, 0, w, h); }, { px: 60, y: 0.02 }); p.position.set(RC.x, 0.02, fz(RF[i]) - 0.01); root.add(p); return p; });
  const recFrame = new THREE.Group(); { const x0 = RC.x - RC.w / 2 - 0.06, x1 = RC.x + RC.w / 2 + 0.06, z0 = RC.z - RC.h / 2 - 0.06, z1 = RC.z + RC.h / 2 + 0.06;
    recFrame.add(printLine(x0, z0, x1, z0, 0.05, PP.orange, 0.999, 0.024), printLine(x0, z1, x1, z1, 0.05, PP.orange, 0.999, 0.024), printLine(x0, z0, x0, z1, 0.05, PP.orange, 0.999, 0.024), printLine(x1, z0, x1, z1, 0.05, PP.orange, 0.999, 0.024)); } root.add(recFrame);
  const link = printLine(-5.05, -2.95, -4.75, -2.42, 0.03, PP.label, 0.999, 0.006); root.add(link);
  const deed = unfoldSheet({ w: 0.8, h: 1.1, angle: 0, base: 0.4, px: 230, draw: sampleDoc('SALE DEED') }); deed.position.set(-3.15, 0, -3.25); root.add(deed);

  // 3 · the Swiss chart: A-khata vs B-khata, printed row by row
  const CX = { l: -2.55, a: 1.45, b: 4.55, v1: -0.1, v2: 3.0, r: 6.1 }, CZ = { h: -4.5, top: -4.9, hb: -4.15, bot: -1.1 };
  const RZ = [-3.82, -3.22, -2.62, -2.02, -1.42];
  const grid = [printLine(CX.l, CZ.hb, CX.r, CZ.hb, 0.04, PAL.ink, 0.999, 0.004), printLine(CX.l, CZ.top, CX.r, CZ.top, 0.025, PP.label, 0.999, 0.004), printLine(CX.l, CZ.bot, CX.r, CZ.bot, 0.025, PP.label, 0.999, 0.004),
    printLine(CX.v1, CZ.top, CX.v1, CZ.bot, 0.025, PP.label, 0.999, 0.004), printLine(CX.v2, CZ.top, CX.v2, CZ.bot, 0.025, PP.label, 0.999, 0.004)];
  for (let i = 1; i < RZ.length; i++) grid.push(printLine(CX.l, (RZ[i - 1] + RZ[i]) / 2, CX.r, (RZ[i - 1] + RZ[i]) / 2, 0.015, PP.label, 0.999, 0.004));
  grid.forEach((g) => root.add(g));
  const headA = cell('A-KHATA', CX.a, CZ.h, { size: 0.34 }), headAo = cell('A-KHATA', CX.a, CZ.h, { size: 0.34, color: PP.orange, y: 0.0055 });
  const headB = cell('B-KHATA', CX.b, CZ.h, { size: 0.34, color: PP.label });
  const rowL = ['APPROVALS', 'PLAN', 'HOME LOAN', 'PROPERTY TAX', 'CONVERSION'].map((s, i) => cell(s, CX.l + 0.05, RZ[i], { size: 0.25, color: PP.label, align: 'left', weight: 500 }));
  const T9 = at('S05_9', 'A-khata');
  const cellsA = [['MEETS RULES', at('S05_9', 'approvals')], ['USUALLY EASIER', at('S05_10', 'plan')], ['USUALLY EASIER', at('S05_10', 'loans')], ['COLLECTED', at('S05_12', 'tax')], ['—', at('S05_14', 'change')]]
    .map(([s, t0], i) => ({ m: cell(s, CX.a, RZ[i]), t0 }));
  const cellsB = [['SOME GAP', at('S05_11', 'gap')], ['MAY BE HARDER', at('S05_13', 'plan')], ['MAY BE HARDER', at('S05_13', 'loan')], ['COLLECTED', at('S05_12', 'tax')], ['RULES CHANGE', at('S05_14', 'change')]]
    .map(([s, t0], i) => ({ m: cell(s, CX.b, RZ[i]), t0 }));
  const gapO = cell('SOME GAP', CX.b, RZ[0], { color: PP.orange, y: 0.0055 });
  const rowLT = [T9 + 0.4, at('S05_10', 'plan') - 0.2, at('S05_10', 'loans') - 0.2, at('S05_12', 'tax') - 0.2, at('S05_14') - 0.1];

  // 4 · the e-khata: dark-glass sample screen with an orange bezel; an old printout beside it
  const EF = [0.66, 0.46, 0.26];                                // field rows (v from the bottom edge of the screen)
  const ek = unfoldSheet({ w: 1.35, h: 0.98, angle: 0, base: 0.45, px: 240, draw: (x, w, h) => { x.fillStyle = '#132538'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(143,179,218,0.9)'; x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.fillText('e-KHATA · SAMPLE', w * 0.07, h * 0.14);
    ['PROPERTY ID', 'OWNER', 'PROPERTY DETAILS'].forEach((s, i) => { const y = h * (1 - EF[i]); x.fillStyle = 'rgba(238,243,250,0.75)'; x.font = `500 ${Math.round(h * 0.055)}px Plex`; x.fillText(s, w * 0.07, y - h * 0.03); x.fillStyle = 'rgba(143,179,218,0.28)'; x.fillRect(w * 0.07, y, w * 0.86, h * 0.05); });
    x.fillStyle = 'rgba(238,243,250,0.55)'; x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.94); } });
  ek.position.set(7.0, 0, -2.75); root.add(ek);
  const bezel = []; { const w = 1.35, h = 0.98, b = 0.045, pv = ek.userData.pivot;
    [[0, h + b / 2, w + 2 * b, b], [0, -b / 2, w + 2 * b, b], [-w / 2 - b / 2, h / 2, b, h], [w / 2 + b / 2, h / 2, b, h]].forEach(([x, y, bw, bh]) => { const m = block(bw, bh, 0.04, M.orange, { r: 0.006, at: V(x, y, -0.005) }); pv.add(m); bezel.push(m); }); }
  const oldP = new THREE.Group(); oldP.position.set(8.35, 0, -1.55); oldP.rotation.y = 0.18; root.add(oldP);
  oldP.add(block(0.84, 0.012, 1.1, paperMat, { r: 0.004, at: V(0, 0.006, 0) }));
  { const p = printPlane(0.8, 1.06, sampleDoc('KHATA · OLD'), { px: 200, y: 0.014 }); oldP.add(p); }
  const oldDim = printPlane(0.86, 1.12, (x, w, h) => { x.fillStyle = 'rgba(11,29,53,1)'; x.fillRect(0, 0, w, h); }, { px: 20, y: 0.02 }); oldDim.material.opacity = 0; oldP.add(oldDim);

  // 5 · the check: e-khata card next to the sale deed, rows link; tax receipts stack on
  const CK = { e: 9.35, d: 11.05, z: -3.0, w: 1.25, h: 1.6 }, CF = [0.36, 0.56, 0.76];
  const mkCard = (title, x) => { const g = new THREE.Group(); g.add(block(CK.w + 0.05, 0.012, CK.h + 0.05, paperMat, { r: 0.004, at: V(x, 0.006, CK.z) }));
    const p = printPlane(CK.w, CK.h, fieldDoc(title, ['NAME', 'AREA', 'DETAILS'], CF), { px: 200, y: 0.014 }); p.position.set(x, 0.014, CK.z); g.add(p); root.add(g); return g; };
  const ckE = mkCard('E-KHATA', CK.e), ckD = mkCard('SALE DEED', CK.d);
  const ckZ = (f) => CK.z - CK.h / 2 + f * CK.h;
  const links = CF.map((f) => { const l = printLine(CK.e + CK.w / 2 - 0.1, ckZ(f), CK.d - CK.w / 2 + 0.1, ckZ(f), 0.03, PP.label, 0.999, 0.024); root.add(l); return l; });
  const receipts = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.add(block(0.7, 0.02, 0.5, paperMat, { r: 0.004, at: V(0, 0.01, 0) }));
    const p = printPlane(0.66, 0.46, sampleDoc('TAX RECEIPT', 4), { px: 200, y: 0.022 }); g.add(p); g.position.set(10.2, i * 0.026, -1.45); g.rotation.y = (i - 1) * 0.1; root.add(g); return g; });

  // 6 · before any advance: bank, architect's plan sheet, the advance bar with its lock (front row)
  const bank = new THREE.Group(); bank.position.set(0.8, 0, 3.3); root.add(bank);
  bank.add(span(-0.7, 0.7, 0, 0.1, -0.45, 0.45, MAT.concrete, 0.02), span(-0.55, 0.55, 0.1, 0.8, -0.35, -0.05, MAT.house, 0.02));
  for (let i = 0; i < 4; i++) bank.add(span(-0.48 + i * 0.32 - 0.05, -0.48 + i * 0.32 + 0.05, 0.1, 0.8, 0.12, 0.22, MAT.concrete, 0.01));
  bank.add(span(-0.68, 0.68, 0.8, 0.9, -0.42, 0.3, MAT.concrete, 0.02), span(-0.5, 0.5, 0.9, 1.02, -0.32, 0.2, MAT.concrete, 0.02));
  const planS = unfoldSheet({ w: 0.95, h: 0.72, angle: 0, base: 0.38, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.75); x.lineWidth = 4; x.strokeRect(w * 0.12, h * 0.2, w * 0.76, h * 0.62); x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(w * 0.5, h * 0.2); x.lineTo(w * 0.5, h * 0.55); x.moveTo(w * 0.12, h * 0.55); x.lineTo(w * 0.88, h * 0.55); x.stroke(); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.fillText('PLAN · SAMPLE', w * 0.12, h * 0.13); } });
  planS.position.set(3.4, 0, 3.0); root.add(planS);
  const adv = new THREE.Group(); adv.position.set(6.2, 0, 3.15); root.add(adv);
  const advBar = block(1.9, 0.14, 0.5, M.orange, { r: 0.03, at: V(0, 0.07, 0) }); adv.add(advBar);
  const advTxt = printText('ADVANCE', { size: 0.26, weight: 600, color: COL.navy, spacing: 0.14 }); advTxt.position.set(-0.25, 0.145, 0.02); adv.add(advTxt);
  const lockBody = block(0.26, 0.2, 0.12, std(PP.steel, 0.5, { metalness: 0.4 }), { r: 0.02, at: V(0.7, 0.24, 0) }); adv.add(lockBody);
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 24, Math.PI), std(PP.steel, 0.5, { metalness: 0.4 })); shackle.position.set(0.7, 0.34, 0); shackle.castShadow = true; adv.add(shackle);

  // 7 · the whole set travels the track to the advocate; the encumbrance sample peeks in at the edge
  const set = new THREE.Group(); root.add(set);
  [['#FBFAF7', 0], ['#EDE7DA', 1], ['#F3EFE6', 2]].forEach(([c, i]) => set.add(block(0.62, 0.025, 0.82, std(c, 0.9), { r: 0.005, at: V((i - 1) * 0.03, 0.0125 + i * 0.03, (i - 1) * 0.02) })));
  const advoT = printText('ADVOCATE', { size: 0.3, weight: 600, color: COL.teal, spacing: 0.14 }); advoT.position.set(11.1, 0.005, 1.45); root.add(advoT);
  const advoRing = printLine(10.35, 0.95, 11.85, 0.95, 0.04, COL.teal, 0.999, 0.004); root.add(advoRing);
  const enc = unfoldSheet({ w: 0.85, h: 1.15, angle: 0, base: 0.42, px: 230, draw: sampleDoc('ENCUMBRANCE') }); enc.position.set(13.3, 0, -1.9); root.add(enc);

  // ---------- timing ----------
  const tCards = at('S05_1', 'A-khata'), tB = at('S05_1', 'B-khata');
  const tRec = at('S05_4', 'record'), tLB = at('S05_4', 'local');
  const tDeed = at('S05_6', 'deed'), tA = at('S05_9'), tB11 = at('S05_11');
  const tEk = at('S05_16', 'e-khata'), tOld = at('S05_20', 'old');
  const tChk = at('S05_21'), tNext = at('S05_22', 'next'), tRcpt = at('S05_24', 'receipts'), tDiff = at('S05_25', 'differs');
  const tAdv = at('S05_26', 'advance'), tBank = at('S05_27', 'bank'), tArch = at('S05_28', 'architect'), tSet = at('S05_29'), tAdvo = at('S05_29', 'advocate'), tEnc = at('S05_30', 'encumbrance');

  function update(t) {
    const on = t >= from, done = t >= to;                       // after `to`: settled models only (no orange, no overlays)
    root.visible = on;
    if (!on) return;
    const tt = t;
    // 1 · plot pegs orange while the khata question is posed; cards stand up on A / B
    const po = done ? 0 : vis(t, from + 0.2, tRec, 0.3, 0.3); pegsO.visible = po > 0.5; pegsT.visible = !pegsO.visible;
    cards.forEach((c, i) => { const t0 = i ? tB : tCards; grow(c, prog(t, t0 - 0.35, 0.35)); setAngle(c, 78 * ease(prog(t, t0 - 0.1, 0.8))); });
    // 2 · local body + record
    pop(civic, tt, tLB - 0.15, 0.55, 0.8);
    { const a = ease(prog(t, tRec - 0.3, 0.5)); setOp(rec, a); rec.material.transparent = true; recBase.visible = a > 0.01; setOp(link, ease(prog(t, tLB + 0.3, 0.5))); }
    setOp(recFrame, done ? 0 : vis(t, tRec, tA, 0.35, 0.4));
    hl.forEach((p, i) => { const t0 = at('S05_5', i ? 'tax' : 'property'); setOp(p, done ? 0 : vis(t, t0 - 0.05, tA, 0.3, 0.4) * 0.9); });
    grow(deed, prog(t, tDeed - 0.4, 0.35)); setAngle(deed, 78 * ease(prog(t, tDeed - 0.1, 0.8)));
    // 3 · the chart
    grid.forEach((g, i) => { const u = ease(prog(t, tA - 0.2 + i * 0.05, 0.6)); setOp(g, u * (1 - 0.6 * vis(t, tEk + 0.3, tAdv, 0.8, 0.8))); g.scale.x = Math.max(0.001, u); });
    { const a = ease(prog(t, T9 - 0.1, 0.35)); const hot = !done && t < tB11; setOp(headA, hot ? 0 : a); setOp(headAo, hot ? a : 0); }
    setOp(headB, ease(prog(t, at('S05_11', 'B-khata') - 0.1, 0.35)) * (1 - 0.72 * vis(t, tEk + 0.3, tAdv, 0.8, 0.8)));
    const dim = 1 - 0.72 * vis(t, tEk + 0.3, tAdv, 0.8, 0.8);    // the chart steps back while the e-khata and the check are read
    rowL.forEach((m, i) => setOp(m, dim * ease(prog(t, rowLT[i], 0.4))));
    cellsA.forEach((c) => setOp(c.m, dim * ease(prog(t, c.t0 - 0.05, 0.35))));
    cellsB.forEach((c, i) => { const a = dim * ease(prog(t, c.t0 - 0.05, 0.35)); if (i === 0) { const hot = !done && t < tEk - 0.2; setOp(c.m, hot ? 0 : a); setOp(gapO, hot ? a : 0); } else setOp(c.m, a); });
    // 4 · e-khata + old printout
    grow(ek, prog(t, tEk - 0.4, 0.35)); setAngle(ek, 76 * ease(prog(t, tEk - 0.1, 0.85)));
    { const m = !done && t < tChk ? M.orange : calmMat; bezel.forEach((b) => (b.material = m)); }
    pop(oldP, tt, at('S05_20') - 0.1, 0.5, 0.6); oldDim.visible = t > tOld; oldDim.material.opacity = 0.55 * ease(prog(t, tOld, 0.6));
    // 5 · the check
    [ckE, ckD].forEach((g, i) => pop(g, tt, at('S05_22', i ? 'deed' : 'e-khata') - 0.1, 0.5, 0.6));
    links.forEach((l, i) => { const u = ease(prog(t, tNext + 0.4 + i * 0.12, 0.45)); setOp(l, u); l.scale.x = Math.max(0.001, u); });
    receipts.forEach((r, i) => pop(r, tt, tRcpt - 0.1 + i * 0.12, 0.45, 0.6));
    // 6 · front row: bank, plan, advance bar (orange while locked → teal when the advocate has the set)
    pop(bank, tt, tBank - 0.2, 0.55, 0.8);
    grow(planS, prog(t, tArch - 0.4, 0.35)); setAngle(planS, 74 * ease(prog(t, tArch - 0.1, 0.8)));
    pop(adv, tt, tAdv - 0.15, 0.5, 0.6);
    { const open = ease(prog(t, tAdvo + 0.2, 0.6)); advBar.material = t >= tAdvo + 0.2 ? tealMat : ((done || t >= tBank - 0.2) ? calmMat : M.orange); shackle.position.y = 0.34 + 0.12 * open; shackle.rotation.y = open * 1.2; }
    // 7 · the set rides the track to the advocate
    { const a = ease(prog(t, tSet - 0.2, 0.4)); set.visible = a > 0.01; const u = ease(prog(t, tSet + 0.6, 1.4)); set.position.set(lerp(8.0, 11.1, u), 0.0, 0); set.scale.setScalar(Math.max(0.001, a)); }
    { const a = ease(prog(t, tAdvo - 0.2, 0.5)); setOp(advoT, a); setOp(advoRing, a); advoRing.scale.x = Math.max(0.001, a); }
    { const u = done ? 0 : prog(t, tEnc - 0.35, 0.35); grow(enc, u); setAngle(enc, 70 * ease(prog(t, tEnc - 0.1, 0.8))); }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = (x, y, z) => V(X + x, y, z);
    // 1 · what it can affect (chips above the cards)
    { const q = env.proj(P(-6.85, 1.3, -1.75)); [['loan', 'LOAN', -230], ['plan', 'BUILDING PLAN', 0], ['sale', 'FUTURE SALE', 250]].forEach(([w, s, dx], i) => env.chip(s, q[0] + dx, q[1] - 70 - (i % 2) * 44, { a: vis(t, at('S05_3', w), tRec, 0.3, 0.35), align: 'center', size: 18 })); }
    L(sheetPoint(cards[0], 0.5, 1.0, 0.02), { dx: -30, dy: -60 }, 'KHATA · A', { side: -1 }, vis(t, tCards + 0.5, at('S05_3'), 0.3, 0.3));
    L(sheetPoint(cards[1], 0.5, 1.0, 0.02), { dx: 40, dy: -60 }, 'KHATA · B', { side: 1 }, vis(t, tB + 0.5, at('S05_3'), 0.3, 0.3));
    // 2 · what a khata is
    L(P(-5.05, 1.1, -3.55), { dx: -40, dy: -110 }, 'LOCAL BODY', { side: -1, sub: 'CORPORATION · MUNICIPALITY' }, vis(t, tLB + 0.3, tDeed, 0.3, 0.35));
    [['property', 'PROPERTY'], ['tax', 'ASSESSED FOR TAX']].forEach(([w, s], i) => L(P(RC.x + RC.w / 2 - 0.1, 0.03, fz(RF[i])), { dx: 120, dy: -40 - i * 50 }, s, { side: 1 }, vis(t, at('S05_5', w) + 0.2, tDeed, 0.3, 0.35)));
    L(sheetPoint(deed, 0.5, 1.0, 0.02), { dx: 60, dy: -90 }, 'DEED → OWNERSHIP', { side: 1 }, vis(t, at('S05_7', 'ownership') - 0.2, tA, 0.3, 0.4));
    L(P(RC.x, 0.03, RC.z + RC.h / 2), { dx: 80, dy: 70 }, 'KHATA → RECORD FOR TAX', { side: 1, sub: 'NOT THE TITLE' }, vis(t, at('S05_8', 'record') - 0.2, tA, 0.3, 0.4));
    // 3 · the chart: ring on the A header, teal "check" on the conversion row
    env.ring(env.proj(P(CX.a, 0.02, CZ.h)), t, T9, COL.orange, 14, 110);
    env.ring(env.proj(P(CX.b, 0.02, RZ[0])), t, at('S05_11', 'gap'), COL.orange, 14, 100);
    L(P(CX.b + 1.25, 0.02, RZ[4]), { dx: -40, dy: 130 }, 'CHECK THE CURRENT POSITION', { side: 1, color: COL.teal, sub: 'FOR YOUR EXACT PLOT' }, vis(t, at('S05_15', 'check') - 0.1, tEk, 0.3, 0.4));
    // 4 · e-khata fields + old printout
    [['ID', 'PROPERTY ID'], ["owner's", 'OWNER'], ['details', 'PROPERTY DETAILS']].forEach(([w, s], i) => L(sheetPoint(ek, 0.96, EF[i] - 0.02, 0.03), { dx: 110, dy: -70 - i * 34 + i * 10 }, s, { side: 1 }, vis(t, at('S05_19', w) + 0.1, at('S05_20'), 0.3, 0.35)));
    L(sheetPoint(ek, 0.5, 1.0, 0.03), { dx: -50, dy: -90 }, 'e-KHATA', { side: -1, sub: 'DIGITAL RECORD · SAMPLE' }, vis(t, at('S05_18', 'digital'), at('S05_19'), 0.3, 0.35));
    { const a = vis(t, tOld + 0.2, tChk, 0.3, 0.35); if (a > 0) { const q = env.proj(P(8.35, 0.05, -1.55)); env.cross(q[0], q[1], 22, a * ease(prog(t, tOld + 0.2, 0.35)), COL.red, 5);
      L(q, { dx: 90, dy: 70 }, 'OLD PRINTOUT', { side: 1, color: COL.red }, a); env.chip('ASK FOR THE CURRENT ONE', q[0] + 40, q[1] - 150, { kind: 'teal', a: vis(t, at('S05_20', 'current'), tChk, 0.3, 0.35), size: 18 }); } }
    // 5 · the check: ticks per row, receipts, one mismatch → stop and ask
    [['name', 'NAME'], ['area', 'AREA'], ['details', 'DETAILS']].forEach(([w, s], i) => { const t0 = at('S05_23', w); const a = vis(t, t0, tAdv, 0.3, 0.4); if (a <= 0) return;
      const q = env.proj(P((CK.e + CK.d) / 2, 0.03, ckZ(CF[i]))); const bad = i === 1 && t >= tDiff && t < tAdv;
      if (bad) { const fl = 0.55 + 0.45 * Math.cos((t - tDiff) * 9); env.cross(q[0], q[1] - 2, 15, a * fl, COL.red, 4.5); } else env.tick(q[0], q[1] - 2, 15, ease(prog(t, t0, 0.45)) * a, COL.teal, 4.5);
      const qr = env.proj(P(CK.d + CK.w / 2 + 0.15, 0.03, ckZ(CF[i]))); env.chip(s, qr[0] + 6, qr[1], { kind: bad ? 'red' : 'teal', a, size: 15 }); });
    L(P(10.2, 0.1, -1.45), { dx: 90, dy: 90 }, 'TAX RECEIPTS · UP TO DATE?', { side: 1 }, vis(t, tRcpt + 0.3, tAdv, 0.3, 0.4));
    { const a = vis(t, tDiff + 0.2, tAdv, 0.3, 0.4); const q = env.proj(P(CK.e - CK.w / 2, 0.03, ckZ(CF[1]))); L(q, { dx: -60, dy: -150 }, 'STOP AND ASK WHY', { side: -1, color: COL.red, sub: 'IF ANYTHING DIFFERS' }, a); }
    // 6 · two people, one question each
    L(P(0.8, 1.05, 3.3), { dx: 30, dy: -100 }, 'YOUR BANK', { side: 1 }, vis(t, tBank + 0.2, tSet, 0.3, 0.4));
    { const q = env.proj(P(0.8, 1.05, 3.3)); env.chip('WILL YOU LEND ON THIS PROPERTY?', q[0] + 30, q[1] - 150, { a: vis(t, at('S05_27', 'lend'), tArch - 0.1, 0.3, 0.4), size: 18 }); }
    L(sheetPoint(planS, 0.5, 1.0, 0.02), { dx: 50, dy: -90 }, 'YOUR ARCHITECT', { side: 1 }, vis(t, tArch + 0.2, tSet, 0.3, 0.4));
    { const q = env.proj(sheetPoint(planS, 0.5, 1.0, 0.02)); env.chip('CAN A PLAN BE APPROVED HERE?', q[0] + 60, q[1] - 140, { a: vis(t, at('S05_28', 'approved'), tSet, 0.3, 0.4), size: 18 }); }
    L(P(6.9, 0.45, 3.15), { dx: 60, dy: -80 }, 'NO ADVANCE YET', { side: 1, sub: 'BEFORE ANY ADVANCE' }, vis(t, tAdv + 0.3, tAdvo, 0.3, 0.3));
    // 7 · the set goes to the advocate
    L(P(11.1, 0.1, 0), { dx: 70, dy: -110 }, 'THE WHOLE SET → ADVOCATE', { side: 1, color: COL.teal }, vis(t, tAdvo, tEnc + 0.2, 0.3, 0.4));
    L(P(6.9, 0.45, 3.15), { dx: 60, dy: 60 }, 'ADVANCE · AFTER THE CHECKS', { side: 1, color: COL.teal }, vis(t, tAdvo + 0.5, tEnc, 0.3, 0.4));
    L(sheetPoint(enc, 0.5, 1.0, 0.02), { dx: 50, dy: -80 }, 'NEXT · ENCUMBRANCE', { side: 1 }, vis(t, tEnc + 0.3, to, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['PRINT', 'UNFOLD', 'TRAVEL'],
    keys: [
      K(from, N, { dx: 0.5, fy: 0.4, fz: -1.0, yaw: -20, pitch: 33, dist: 38, tx: 1200, ty: 560 }),
      K(tCards, N, { dx: -7.9, fy: 0.6, fz: -1.9, yaw: -26, pitch: 28, dist: 16, tx: 1180, ty: 610 }),
      K(at('S05_3'), N, { dx: -7.7, fy: 0.6, fz: -1.9, yaw: -25, pitch: 27.5, dist: 15.2, tx: 1180, ty: 620 }),
      K(at('S05_4'), N, { dx: -4.6, fy: 0.3, fz: -2.4, yaw: -22, pitch: 36, dist: 17.5, tx: 1170, ty: 590 }),
      K(tDeed, N, { dx: -4.2, fy: 0.3, fz: -2.4, yaw: -20, pitch: 40, dist: 15.5, tx: 1170, ty: 600 }),
      K(tA, N, { dx: 1.75, fy: 0.0, fz: -3.0, yaw: -12, pitch: 50, dist: 17.5, tx: 1210, ty: 540 }),
      K(at('S05_12'), N, { dx: 1.8, fy: 0.0, fz: -3.0, yaw: -12, pitch: 51, dist: 17, tx: 1210, ty: 540 }),
      K(at('S05_15'), N, { dx: 2.2, fy: 0.0, fz: -2.9, yaw: -12, pitch: 50, dist: 16.8, tx: 1200, ty: 540 }),
      K(tEk, N, { dx: 7.6, fy: 0.5, fz: -2.2, yaw: -22, pitch: 30, dist: 15.5, tx: 1170, ty: 580 }),
      K(at('S05_20'), N, { dx: 7.8, fy: 0.4, fz: -2.0, yaw: -22, pitch: 32, dist: 15, tx: 1170, ty: 590 }),
      K(tChk, N, { dx: 10.2, fy: 0.0, fz: -2.4, yaw: -14, pitch: 52, dist: 13.5, tx: 1230, ty: 540 }),
      K(at('S05_25'), N, { dx: 10.2, fy: 0.0, fz: -2.4, yaw: -14, pitch: 52, dist: 13, tx: 1230, ty: 540 }),
      K(tAdv, N, { dx: 3.6, fy: 0.5, fz: 2.6, yaw: -20, pitch: 33, dist: 17.5, tx: 1180, ty: 610 }),
      K(at('S05_28') + 1.0, N, { dx: 3.8, fy: 0.5, fz: 2.6, yaw: -20, pitch: 32, dist: 17, tx: 1180, ty: 610 }),
      K(tSet, N, { dx: 8.6, fy: 0.3, fz: 1.6, yaw: -22, pitch: 36, dist: 19, tx: 1180, ty: 540 }),
      K(tEnc, N, { dx: 11.0, fy: 0.4, fz: -0.6, yaw: -24, pitch: 29, dist: 20, tx: 1160, ty: 590 }),
      K(Math.max(tEnc + 1.3, tl.end('S05_30') + 0.3), N, { dx: 11.3, fy: 0.4, fz: -0.6, yaw: -24, pitch: 29, dist: 19.5, tx: 1160, ty: 590 }),
    ],
    heads: [
      [from, 'A-khata or *B-khata*?', 'It sounds like paperwork. It can affect your loan, plan and sale.'],
      [at('S05_4'), 'A khata is a *record*.', 'Kept by your local body: the property and who is assessed for tax.'],
      [at('S05_6'), 'Not the title *deed*.', 'The deed shows ownership. The khata is the record for tax.'],
      [tA, '*A-khata*: the cleaner record.', 'Generally meets local rules and approvals. Usually easier for plans and loans.'],
      [tB11, 'B-khata: some *gap*.', 'Tax can be collected, but a plan or loan may be harder.'],
      [at('S05_14'), 'Conversion rules *change*.', 'Check the current position for your exact plot.'],
      [at('S05_16'), 'Then, the *e-khata*.', 'The digital record: property ID, owner, property details.'],
      [at('S05_20'), 'Ask for the *current* one.', 'Not an old printout.'],
      [tChk, "Here's the *check*.", 'E-khata next to the sale deed: name, area, details, tax receipts.'],
      [at('S05_25'), 'Differs? *Stop* and ask.'],
      [at('S05_26'), 'Before any *advance*: two people.', 'One question each: your bank and your architect.'],
      [tSet, 'Then, your *advocate*.', 'Next: the encumbrance check.'],
    ],
    figs: [
      [from, 'Khata A or B · sample cards · not to scale'],
      [at('S05_4'), 'What a khata is · sample record · not a real document'],
      [tA, 'A-khata vs B-khata · what each generally means · confirm for your plot'],
      [at('S05_16'), 'e-khata · sample screen · fields vary by local body'],
      [tChk, 'The check: e-khata next to the sale deed · sample'],
      [at('S05_26'), 'Before any advance · two people, one question each'],
      [tSet, 'The whole set goes to your advocate'],
    ],
    notes: [
      [at('S05_4') + 0.5, at('S05_14'), '[KHATA, A / B MEANING: CONFIRM WITH AN ADVOCATE / LOCAL BODY]'],
      [at('S05_14'), at('S05_16'), '[CURRENT B-KHATA CONVERSION RULES: ASK YOUR ADVOCATE / LOCAL BODY]'],
      [at('S05_16') + 0.3, tChk, '[E-KHATA: WHO ISSUES IT AND ITS FIELDS — CONFIRM WITH YOUR LOCAL BODY]'],
      [at('S05_10', 'loans'), at('S05_14'), '[LOAN STANCE ON A / B KHATA: ASK YOUR BANK]'],
      [tBank, tSet, '[LOAN STANCE ON A / B KHATA: ASK YOUR BANK]'],
    ],
    words: ['khata', 'A-khata', 'B-khata', 'e-khata', 'record', 'deed', 'current', 'check', 'bank', 'architect', 'advocate', 'encumbrance'],
  };
}
