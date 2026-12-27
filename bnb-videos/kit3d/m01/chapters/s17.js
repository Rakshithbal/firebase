// S17 · Comparing quotes, what's missing — lead verb STACK (data physicalization), support UNFOLD (sample quote cards, drawings) and
// PRINT (the compare table). Script: scripts/M01/part_4.md § S17. Demo values only: no digits, prices or quantities anywhere.
// Each quote is a stack: one block per quote line, every stack in the same row order (site water + power, cement, steel, curing,
// plastering, plumbing, scaffolding, debris). A missing line = a gap in the stack.
// Beats (all on the narrator's word via env.tl):
//   S17_1     three sample quote cards unfold upright (A, B, C)
//   S17_2–5   the cards fold flat, three stacks rise behind them; C is clearly lower (orange frame, briefly) · "Don't" red cross
//   S17_6–7   same work? C's blocks slide up to their true rows: the gaps open (red outline slots) — cheaper because lines are missing
//   S17_8–10  the same approved drawing unfolds beside every stack (orange "same" line joins them) · a rough ghost house is crossed red
//   S17_11–12 an orange reading ring scans each stack line by line · three things to look for
//   S17_13–17 vague lines: B's cement + steel blocks go translucent (red: as required / as per need) → teal fix: each splits into
//             three solid slices (type · grade · quantity)
//   S17_18–20 lump sums: A's one tall plastering + plumbing block (red) → teal fix: it splits into materials / labour / quantity
//   S17_21–27 missing lines: C's gap slots are named one by one (who? site water + power, curing, scaffolding, debris) · extra bill
//   S17_28–31 PRINT: a compare table on the table, same items, same order; orange "?" where a quote is silent → teal ticks, and the
//             stacks' gaps fill
//   S17_32–34 engineer checks quantities against the drawing · a big gap is worth a question · totals compared last (bars, no digits)
//   S17_35–37 lowest number is not the goal (struck) · the clearest quote takes the orange · bridge to the agreement
// After `to` the station keeps its full stacks, flat cards, drawings and the printed table; chips, red slots and orange are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.3 }), timberMat = std(PP.timber, 0.8), hessianMat = std('#8C7B6A', 0.95), cableMat = std('#3E4A57', 0.6);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const dropY = (u, drop) => { u = clamp01(u); const land = 0.82; return u < land ? drop * (1 - easeOut(u / land)) : -0.02 * Math.sin(Math.PI * (u - land) / (1 - land)); };
  const wire = (color, w, h, d) => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1 })); return l; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };

  // ---------- layout (station-local) ----------
  const SXs = [-4.2, -1.2, 1.8], ZS = -2.5;              // the three quote stacks
  const U = 0.22, G = 0.03, Y0 = 0.08;                     // row height, gap, plinth top
  const rowY = (r) => Y0 + G + r * (U + G) + U / 2;
  const ROWS = ['SITE WATER · POWER', 'CEMENT', 'STEEL', 'CURING', 'PLASTERING', 'PLUMBING', 'SCAFFOLDING', 'DEBRIS'];
  const RMAT = [cableMat, MAT.concrete, steelMat, hessianMat, MAT.mortar, MAT.budget[1], timberMat, MAT.soilSide];
  // presence per quote: 1 line written · 'V' vague (no quantity) · 'L' part of a lump sum · 0 missing
  const PRES = [[1, 1, 1, 1, 'L', 'L', 1, 1], [1, 'V', 'V', 1, 1, 1, 1, 0], [0, 1, 1, 0, 1, 1, 0, 0]];
  const tRise = at('S17_2') - 0.25, tExpand = at('S17_7', 'missing');

  // plinths
  SXs.forEach((x) => root.add(span(x - 0.64, x + 0.64, 0, Y0, ZS - 0.64, ZS + 0.64, MAT.tile, 0.015)));

  // ---------- stacks ----------
  const plain = [], vague = [], gaps = [];
  PRES.forEach((P, i) => { let slot = 0;
    P.forEach((p, r) => {
      if (p === 1) { const b = block(1.0, U, 1.0, RMAT[r], { r: 0.02 }); root.add(b); plain.push({ b, i, r, slot: slot++ }); }
      else if (p === 'V') { const m = RMAT[r].clone(); m.transparent = true; const b = block(1.0, U, 1.0, m, { r: 0.02 }); root.add(b);
        const rw = wire(PAL.red, 1.03, U + 0.02, 1.03); rw.position.set(SXs[i], rowY(r), ZS); root.add(rw);
        const sh = (U - 2 * 0.02) / 3; const sl = [0, 1, 2].map((k) => { const s = block(1.0, sh, 1.0, RMAT[r], { r: 0.012 }); s.position.set(SXs[i], rowY(r) - U / 2 + sh / 2 + k * (sh + 0.02), ZS); root.add(s); return s; });
        vague.push({ b, m, rw, sl, i, r, slot: slot++ }); }
      else if (p === 0) { const w = wire(PAL.red, 1.0, U, 1.0); w.position.set(SXs[i], rowY(r), ZS); root.add(w);
        const f = new THREE.Mesh(new THREE.BoxGeometry(0.96, U - 0.02, 0.96), new THREE.MeshBasicMaterial({ color: PAL.red, transparent: true, opacity: 0, depthWrite: false })); f.position.copy(w.position); root.add(f);
        const fill = block(1.0, U, 1.0, RMAT[r], { r: 0.02 }); fill.position.copy(w.position); root.add(fill);
        gaps.push({ w, f, fill, i, r }); }
    });
  });
  // A's lump sum: one tall block over plastering + plumbing, later split into 3 slices per row (materials / labour / quantity)
  const lumpY0 = rowY(4) - U / 2, lumpY1 = rowY(5) + U / 2;
  const lump = block(1.0, lumpY1 - lumpY0, 1.0, MAT.mortar, { r: 0.02 }); lump.position.set(SXs[0], (lumpY0 + lumpY1) / 2, ZS); root.add(lump);
  const lumpW = wire(PAL.red, 1.03, lumpY1 - lumpY0 + 0.02, 1.03); lumpW.position.copy(lump.position); root.add(lumpW);
  const lumpSl = []; [4, 5].forEach((r) => { const sh = (U - 2 * 0.02) / 3; [0, 1, 2].forEach((k) => { const s = block(1.0, sh, 1.0, RMAT[r], { r: 0.012 }); s.position.set(SXs[0], rowY(r) - U / 2 + sh / 2 + k * (sh + 0.02), ZS); root.add(s); lumpSl.push({ s, k }); }); });
  // gaps sorted for the fill-in order
  const gapOrder = gaps.slice().sort((a, b) => a.i - b.i || a.r - b.r);

  // ---------- orange frames (printed around a plinth): C "clearly lower", later B "clearest" ----------
  const frame = (x) => { const g = new THREE.Group(); const h = 0.82, z = ZS;
    g.add(printLine(x - h, z - h, x + h, z - h, 0.06, PP.orange, 0.999, 0.006), printLine(x + h, z - h, x + h, z + h, 0.06, PP.orange, 0.999, 0.006),
      printLine(x + h, z + h, x - h, z + h, 0.06, PP.orange, 0.999, 0.006), printLine(x - h, z + h, x - h, z - h, 0.06, PP.orange, 0.999, 0.006)); root.add(g); return g; };
  const frameC = frame(SXs[2]), frameB = frame(SXs[1]);
  // orange reading ring: a thin plate a little wider than the blocks, scanning up each stack row by row
  const ring = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.028, 1.14), M.orange); root.add(ring);

  // ---------- sample quote cards (UNFOLD): stand up on "three quotes", then lie flat in front of their stacks ----------
  const quoteDoc = (L, n) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.2)}px Plex`; x.fillText(L, w * 0.08, h * 0.24);
    x.font = `600 ${Math.round(h * 0.062)}px Plex`; x.fillText('SAMPLE QUOTE', w * 0.34, h * 0.13); x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.048)}px Plex`; x.fillText('FOR ILLUSTRATION', w * 0.34, h * 0.21);
    for (let k = 0; k < n; k++) { x.fillStyle = ink(0.2); x.fillRect(w * 0.08, h * (0.34 + k * 0.068), w * (0.56 - (k % 3) * 0.08), h * 0.022); x.fillStyle = ink(0.12); x.fillRect(w * 0.74, h * (0.34 + k * 0.068), w * 0.16, h * 0.022); }
    x.strokeStyle = ink(0.4); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.08, h * 0.88); x.lineTo(w * 0.92, h * 0.88); x.stroke();
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const cards = ['A', 'B', 'C'].map((L, i) => { const s = unfoldSheet({ w: 0.92, h: 1.0, angle: 0, base: 0.1, px: 240, draw: quoteDoc(L, [7, 7, 4][i]) }); s.position.set(SXs[i], 0, -0.62); root.add(s); return s; });

  // ---------- the same approved drawing beside every stack (UNFOLD) + the orange "same" line + a rough ghost house ----------
  const drawDoc = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.75); x.lineWidth = 3; x.strokeRect(w * 0.1, h * 0.28, w * 0.5, h * 0.56);
    x.beginPath(); x.moveTo(w * 0.35, h * 0.28); x.lineTo(w * 0.35, h * 0.84); x.moveTo(w * 0.1, h * 0.56); x.lineTo(w * 0.35, h * 0.56); x.stroke();
    x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.strokeRect(w * (0.66 + (k % 2) * 0.14), h * (0.3 + Math.floor(k / 2) * 0.28), w * 0.1, h * 0.2); }
    x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('APPROVED PLAN · STRUCTURAL', w * 0.1, h * 0.17);
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.95); };
  const DX = -1.16, DZ = ZS + 0.25;
  const draws = SXs.map((x) => { const s = unfoldSheet({ w: 0.74, h: 0.56, angle: 0, base: 0.12, px: 300, draw: drawDoc }); s.position.set(x + DX, 0, DZ); root.add(s); return s; });
  const sameLine = printLine(SXs[0] + DX, ZS + 0.86, SXs[2] + DX, ZS + 0.86, 0.06, PP.orange, 0.999, 0.006); root.add(sameLine);
  const sameDots = SXs.map((x) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24), M.orange); d.position.set(x + DX, 0.012, ZS + 0.86); root.add(d); return d; });
  const ghost = new THREE.Group(); ghost.position.set(4.9, 0, ZS); root.add(ghost);
  { const gm = new THREE.LineDashedMaterial({ color: PP.label, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.9 });
    const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.7, 0.95, 1.3)), gm); box.position.y = 0.475; box.computeLineDistances(); ghost.add(box);
    const pts = [[-0.85, 0.95, 0.65], [0, 1.5, 0.65], [0, 1.5, 0.65], [0.85, 0.95, 0.65], [-0.85, 0.95, -0.65], [0, 1.5, -0.65], [0, 1.5, -0.65], [0.85, 0.95, -0.65], [0, 1.5, 0.65], [0, 1.5, -0.65]];
    const geo = new THREE.BufferGeometry().setFromPoints(pts.map((p) => V(...p))); const roof = new THREE.LineSegments(geo, gm.clone()); roof.computeLineDistances(); ghost.add(roof); }

  // ---------- the compare table (PRINT), in front of the track ----------
  const TX0 = -5.6, TZ0 = 1.2, LW = 3.0, CW = 1.6, RH = 0.36, NR = 10, TW = LW + 3 * CW, TH = NR * RH;
  const colX = (c) => TX0 + LW + CW * (c + 0.5), rowZ = (k) => TZ0 + RH * (k + 0.5);       // k = 0 header, 1..8 items, 9 total
  const chalk = (a) => `rgba(238,243,250,${a})`, blue = (a) => `rgba(143,179,218,${a})`;
  const table = printPlane(TW, TH, (x, w, h) => { const s = w / TW;
    x.strokeStyle = blue(0.75); x.lineWidth = 2; x.strokeRect(2, 2, w - 4, h - 4);
    for (let k = 1; k < NR; k++) { x.lineWidth = k === 1 || k === NR - 1 ? 2.5 : 1.2; x.beginPath(); x.moveTo(4, k * RH * s); x.lineTo(w - 4, k * RH * s); x.stroke(); }
    for (let c = 0; c < 3; c++) { x.lineWidth = 1.5; x.beginPath(); x.moveTo((LW + c * CW) * s, 4); x.lineTo((LW + c * CW) * s, h - 4); x.stroke(); }
    x.textBaseline = 'middle'; x.fillStyle = blue(0.95); x.font = `600 ${Math.round(RH * s * 0.5)}px Plex`; x.fillText('ITEM', 0.18 * s, 0.5 * RH * s);
    ['QUOTE A', 'QUOTE B', 'QUOTE C'].forEach((q, c) => { x.textAlign = 'center'; x.fillText(q, (LW + CW * (c + 0.5)) * s, 0.5 * RH * s); }); x.textAlign = 'left';
    x.fillStyle = chalk(0.95); x.font = `500 ${Math.round(RH * s * 0.46)}px Plex`; ROWS.forEach((r, k) => x.fillText(r, 0.18 * s, (k + 1.5) * RH * s));
    x.fillStyle = blue(0.95); x.font = `600 ${Math.round(RH * s * 0.46)}px Plex`; x.fillText('TOTAL', 0.18 * s, (NR - 0.5) * RH * s);
    PRES.forEach((P, c) => P.forEach((p, r) => { if (p === 0) return; const cx = (LW + CW * (c + 0.5)) * s, cy = (r + 1.5) * RH * s, q = RH * s * 0.36; x.fillStyle = chalk(0.85); x.fillRect(cx - q / 2, cy - q / 2, q, q); })); },
  { px: 160, y: 0.004 });
  table.position.set(TX0 + TW / 2, 0.004, TZ0 + TH / 2); root.add(table);
  const qMarks = [], ticks = [], fills = [];
  const tickTex = (x, w, h) => { x.strokeStyle = COL.teal; x.lineWidth = w * 0.13; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(w * 0.2, h * 0.55); x.lineTo(w * 0.42, h * 0.76); x.lineTo(w * 0.82, h * 0.26); x.stroke(); };
  const sqTex = (x, w, h) => { x.fillStyle = chalk(0.85); x.fillRect(w * 0.32, h * 0.32, w * 0.36, h * 0.36); };
  gapOrder.forEach((gp) => { const q = printText('?', { size: 0.3, weight: 700, color: PP.orange }); q.position.set(colX(gp.i), 0.007, rowZ(gp.r + 1)); root.add(q); qMarks.push(q);
    const tk = printPlane(0.34, 0.34, tickTex, { px: 160, y: 0.008 }); tk.position.set(colX(gp.i), 0.008, rowZ(gp.r + 1)); root.add(tk); ticks.push(tk);
    const sq = printPlane(0.36, 0.36, sqTex, { px: 120, y: 0.006 }); sq.position.set(colX(gp.i), 0.006, rowZ(gp.r + 1)); root.add(sq); fills.push(sq); });
  const totals = [0.74, 0.66, 0.8].map((f, c) => { const p = printLine(colX(c) - (CW * f) / 2, rowZ(NR - 1), colX(c) + (CW * f) / 2, rowZ(NR - 1), 0.13, PAL.ink, 0.999, 0.007); root.add(p); return p; });

  // ---------- timing ----------
  const tCards = at('S17_1', 'three'), tFold = at('S17_2') - 0.45;
  const tV = at('S17_13', 'vague'), tVfix = [at('S17_17', 'type'), at('S17_17', 'grade'), at('S17_17', 'quantity')];
  const tL = at('S17_19', 'big'), tLfix = [at('S17_20', 'materials'), at('S17_20', 'labour'), at('S17_20', 'quantity')];
  const tQ = at('S17_30', 'question'), tFill = at('S17_31', 'fill'), tTot = at('S17_34', 'totals');
  const fillT = (k) => tFill + 0.2 + k * 0.32;

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    // cards: unfold upright on "three quotes", fold flat as the stacks rise
    cards.forEach((s, i) => { const up = ease(prog(t, tCards + i * 0.18, 0.6)), down = ease(prog(t, tFold + i * 0.1, 0.6)); setAngle(s, 80 * up * (1 - down)); s.visible = t >= tCards - 0.1;
      s.scale.setScalar(Math.max(0.001, easeOut(prog(t, tCards - 0.1 + i * 0.18, 0.3)))); });
    // stacks rise row by row; C's blocks first sit packed (lower), then slide up to their true rows
    const ex = ease(prog(t, tExpand, 1.0));
    plain.forEach(({ b, i, r, slot }) => { const u = prog(t, tRise + i * 0.22 + slot * 0.09, 0.45); b.visible = u > 0; const yTrue = rowY(r), yPack = rowY(slot);
      b.position.set(SXs[i], lerp(yPack, yTrue, i === 2 ? ex : 1) + dropY(u, 0.9), ZS); });
    vague.forEach(({ b, m, rw, sl, i, r, slot }) => { const u = prog(t, tRise + i * 0.22 + slot * 0.09, 0.45); const fix = ease(prog(t, tVfix[0], 0.4));
      const vg = ease(prog(t, tV, 0.6)); m.opacity = (1 - 0.65 * vg) * (1 - fix); b.visible = u > 0 && fix < 0.999; b.position.set(SXs[i], rowY(r) + dropY(u, 0.9), ZS);
      setOp(rw, vis(t, tV + 0.3, tVfix[0] + 0.3, 0.3, 0.3));
      sl.forEach((s, k) => { const v = prog(t, tVfix[k], 0.4); s.visible = v > 0; if (!s.visible) return; s.position.y = rowY(r) - U / 2 + ((U - 0.04) / 3) / 2 + k * ((U - 0.04) / 3 + 0.02) + dropY(v, 0.35); }); });
    { const u = prog(t, tRise + 4 * 0.09, 0.45); const fix = ease(prog(t, tLfix[0], 0.35)); lump.visible = u > 0 && fix < 0.999; lump.scale.set(1, Math.max(0.001, 1 - fix), 1);
      lump.position.y = (lumpY0 + lumpY1) / 2 + dropY(u, 0.9) - (lumpY1 - lumpY0) * fix / 2; setOp(lumpW, vis(t, tL + 0.1, tLfix[0] + 0.2, 0.3, 0.3));
      lumpSl.forEach(({ s, k }, j) => { const v = prog(t, tLfix[k] + (j > 2 ? 0.08 : 0), 0.4); s.visible = v > 0; if (!s.visible) return; const r = j > 2 ? 5 : 4;
        s.position.y = rowY(r) - U / 2 + ((U - 0.04) / 3) / 2 + k * ((U - 0.04) / 3 + 0.02) + dropY(v, 0.35); }); }
    // gaps: red slots open with the expand (B's top slot too), red fill on "extra bill", then filled after the calls
    gapOrder.forEach((gp, k) => { const ft = fillT(k); const a = vis(t, tExpand + 0.6, ft + 0.3, 0.4, 0.3); setOp(gp.w, a);
      gp.f.visible = true; gp.f.material.opacity = 0.32 * vis(t, at('S17_27', 'extra'), at('S17_28'), 0.3, 0.4) * a; gp.f.visible = gp.f.material.opacity > 0.003;
      const u = prog(t, ft, 0.45); gp.fill.visible = u > 0; gp.fill.position.y = rowY(gp.r) + dropY(u, 0.8); });
    // orange: C lower (briefly) · drawings "same" · reading ring · B clearest
    setOp(frameC, vis(t, at('S17_2', 'lower'), at('S17_4'), 0.25, 0.4));
    setOp(frameB, vis(t, at('S17_36', 'clearest'), at('S17_37'), 0.3, 0.4));
    { const a = vis(t, at('S17_9', 'same'), at('S17_11'), 0.3, 0.4), g = ease(prog(t, at('S17_9', 'same'), 0.8)); sameLine.visible = a > 0.01; sameLine.material.opacity = a; sameLine.scale.x = Math.max(0.001, g);
      sameLine.position.x = SXs[0] + DX + (SXs[2] - SXs[0]) * g / 2; sameDots.forEach((d, i) => { d.visible = a > 0.01 && g >= i / 2 - 0.01; d.scale.setScalar(Math.max(0.001, a)); }); }
    { const t0 = at('S17_11', 'line'), t1 = at('S17_13') - 0.2, a = vis(t, t0, t1, 0.25, 0.3); ring.visible = a > 0.02;
      if (ring.visible) { const u = clamp01((t - t0) / Math.max(0.5, t1 - t0 - 0.3)) * 3; const si = Math.min(2, Math.floor(u)), f = u - si; ring.position.set(SXs[si], lerp(Y0 + 0.02, rowY(7) + U / 2 + 0.02, ease(f)), ZS); ring.scale.setScalar(Math.max(0.001, a)); } }
    // drawings: unfold beside each stack on "same approved plan", stay standing
    draws.forEach((s, i) => { const u = prog(t, at('S17_8', 'drawings') + i * 0.2, 0.5); s.visible = u > 0; s.scale.setScalar(Math.max(0.001, easeOut(u))); setAngle(s, 76 * ease(prog(t, at('S17_9', 'same') + i * 0.15, 0.8))); });
    setOp(ghost, 0.9 * vis(t, at('S17_10', 'rough') - 0.2, at('S17_11'), 0.4, 0.4));
    // the compare table: printed on "table", "?" where silent, ticks on the calls, chalk squares once filled; totals last
    { const a = ease(prog(t, at('S17_28', 'table'), 0.9)); table.visible = a > 0.003; table.material.opacity = a; }
    qMarks.forEach((q, k) => { const a = ease(prog(t, tQ + k * 0.15, 0.35)) * (1 - ease(prog(t, fillT(k), 0.3))); q.visible = a > 0.003; q.material.opacity = a; });
    ticks.forEach((tk, k) => { const a = ease(prog(t, fillT(k), 0.35)) * (1 - ease(prog(t, tTot - 0.4, 0.4))); tk.visible = a > 0.003; tk.material.opacity = a; });
    fills.forEach((sq, k) => { const a = ease(prog(t, tTot - 0.4, 0.4)); sq.visible = a > 0.003; sq.material.opacity = a; });
    totals.forEach((p, c) => { const a = ease(prog(t, tTot + c * 0.2, 0.6)); p.visible = a > 0.003; p.scale.x = Math.max(0.001, a); });
  }

  // ---------- 2D: chips with a thin leader (24 px mono, readable) ----------
  const ctx = env.ctx; const LC = { label: COL.label, red: COL.red, teal: COL.teal, orange: COL.orange, chalk: COL.chalk };
  function lab(p, dx, dy, s, kind, a, size = 24) { if (a <= 0.002) return; const q = Array.isArray(p) ? p : env.proj(p); const ex = q[0] + dx, ey = q[1] + dy;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = LC[kind]; ctx.fillStyle = LC[kind]; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); ctx.restore(); env.chip(s, ex, ey, { kind, a, align: dx < 0 ? 'right' : 'left', size }); }
  const topY = (i) => (i === 0 ? rowY(7) : i === 1 ? rowY(6) : rowY(5)) + U / 2;
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    // three quotes
    ['QUOTE A', 'QUOTE B', 'QUOTE C'].forEach((s, i) => { const a = vis(t, tRise + 0.6 + i * 0.2, at('S17_6'), 0.3, 0.35); const q = env.proj(W3(SXs[i], topY(i) + 0.05, ZS)); env.chip(s, q[0], q[1] - 40, { a, align: 'center', size: 22 }); });
    { const a = vis(t, at('S17_2', 'lower') + 0.2, at('S17_4'), 0.3, 0.3); lab(W3(SXs[2] + 0.5, rowY(3), ZS + 0.5), 90, -150, 'CLEARLY LOWER', 'orange', a); }
    { const a = vis(t, at('S17_4'), at('S17_6'), 0.15, 0.4); const q = env.proj(W3(SXs[2], rowY(2), ZS + 0.5)); env.cross(q[0], q[1], 34, a, COL.red, 6); }
    { const a = vis(t, at('S17_6', 'same'), at('S17_8'), 0.3, 0.4); const q = env.proj(W3(SXs[1], rowY(7) + 0.5, ZS)); env.chip('SAME WORK?', q[0], q[1] - 50, { a, align: 'center', size: 24 }); }
    { const a = vis(t, tExpand + 0.7, at('S17_8'), 0.3, 0.4); lab(W3(SXs[2] + 0.5, rowY(6), ZS + 0.5), 110, -70, 'LINES MISSING', 'red', a); }
    // drawings: the fix (teal), the rough idea (red)
    { const a = vis(t, at('S17_9', 'same') + 0.5, at('S17_11'), 0.3, 0.4); lab(sheetPoint(draws[1], 0.5, 1.0, 0.02), 40, -200, 'SAME DRAWINGS FOR ALL', 'teal', a); }
    { const a = vis(t, at('S17_10', 'rough') + 0.2, at('S17_11'), 0.3, 0.4); const q = env.proj(W3(4.9, 0.9, ZS)); env.cross(q[0], q[1], 38, a, COL.red, 6); lab(W3(5.5, 1.3, ZS), 60, -110, 'ROUGH IDEA', 'red', a); }
    // the three things (index chips, the current one filled)
    { const a = vis(t, at('S17_12', 'three'), at('S17_28'), 0.3, 0.4); const cur = t >= at('S17_21') ? 2 : t >= at('S17_18') ? 1 : t >= at('S17_13') ? 0 : -1; let x = 1060;
      ['1 VAGUE', '2 LUMP SUM', '3 MISSING'].forEach((s, i) => { x += env.chip(s, x, 214, { kind: i === cur ? 'chalk' : 'label', fill: i === cur, a: a * ease(prog(t, at('S17_12', 'three') + i * 0.25, 0.35)), size: 22 }) + 14; }); }
    // vague lines (B)
    { const out = at('S17_17'); lab(W3(SXs[1] + 0.5, rowY(1), ZS + 0.5), 130, 50, '"CEMENT, AS REQUIRED"', 'red', vis(t, at('S17_14') + 0.1, out, 0.3, 0.3));
      lab(W3(SXs[1] + 0.5, rowY(2), ZS + 0.5), 130, -40, '"STEEL AS PER NEED"', 'red', vis(t, at('S17_15') + 0.1, out, 0.3, 0.3));
      lab(W3(SXs[1] + 0.5, rowY(2), ZS + 0.5), 130, -140, 'NO QUANTITY · CAN\'T CHECK', 'red', vis(t, at('S17_16') + 0.1, out, 0.3, 0.3));
      lab(W3(SXs[1] + 0.5, rowY(1), ZS + 0.5), 130, -60, 'TYPE · GRADE · QUANTITY', 'teal', vis(t, tVfix[0] + 0.3, at('S17_18') - 0.2, 0.3, 0.35));
      lab(W3(SXs[1] + 0.5, rowY(2), ZS + 0.5), 130, -150, 'HOW IT WAS WORKED OUT', 'teal', vis(t, at('S17_17', 'worked'), at('S17_18') - 0.2, 0.3, 0.35)); }
    // lump sums (A)
    { lab(W3(SXs[0] + 0.5, rowY(5), ZS + 0.5), 130, -120, 'ONE BIG NUMBER', 'red', vis(t, tL + 0.2, tLfix[0], 0.3, 0.3));
      lab(W3(SXs[0] + 0.5, rowY(4) + 0.1, ZS + 0.5), 130, -80, 'MATERIALS · LABOUR · QUANTITY', 'teal', vis(t, tLfix[0] + 0.3, at('S17_21') - 0.2, 0.3, 0.35)); }
    // missing lines (C): who arranges it?
    [['S17_23', 0, 'WHO? SITE WATER · POWER', 40], ['S17_24', 3, 'WHO? CURING', 0], ['S17_25', 6, 'WHO? SCAFFOLDING', -40], ['S17_26', 7, 'WHO? DEBRIS', -95]].forEach(([id, r, s, dy]) => {
      lab(W3(SXs[2] + 0.5, rowY(r), ZS + 0.5), 70, dy, s, 'red', vis(t, at(id) + 0.15, at('S17_28'), 0.3, 0.4)); });
    { const a = vis(t, at('S17_27', 'extra'), at('S17_28'), 0.3, 0.4); lab(W3(SXs[2] - 0.5, rowY(7) + U / 2, ZS), -140, -90, 'EXTRA BILL LATER', 'red', a); }
    // the table
    { const a = vis(t, at('S17_29'), at('S17_31'), 0.3, 0.4); lab(W3(TX0 + 0.3, 0.01, rowZ(0)), 10, -120, 'SAME ITEMS · SAME ORDER', 'label', a); }
    { const a = vis(t, tFill + 0.2, at('S17_32'), 0.3, 0.4); lab(W3(colX(2), 0.01, rowZ(0)), 30, -50, 'FILL EVERY GAP', 'teal', a); }
    { const a = vis(t, at('S17_32', 'engineer'), at('S17_34'), 0.3, 0.4); lab(sheetPoint(draws[0], 0.5, 1.0, 0.02), 60, -170, 'ENGINEER CHECKS QUANTITIES', 'teal', a); }
    { const a = vis(t, at('S17_33', 'gap'), at('S17_34'), 0.3, 0.4); lab(W3(colX(1), 0.01, rowZ(3)), 200, -60, 'BIG GAP EITHER WAY? ASK', 'label', a); }
    { const a = vis(t, tTot + 0.3, at('S17_35'), 0.3, 0.4); lab(W3(colX(2) + 0.7, 0.01, rowZ(NR - 1)), 90, -40, 'TOTALS · LAST', 'label', a); }
    // lowest is not the goal (struck, label grey — a reminder); the clearest quote (orange)
    { const t0 = at('S17_35', 'lowest'), a = vis(t, t0, at('S17_37'), 0.3, 0.4); if (a > 0) { const x = 1180, y = 214; const cw = env.chip('LOWEST NUMBER', x, y, { a, size: 24 }); const k = ease(prog(t, t0 + 0.3, 0.4));
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + (cw + 12) * k, y); ctx.stroke(); ctx.restore(); } }
    { const a = vis(t, at('S17_36', 'clearest') + 0.2, at('S17_37'), 0.3, 0.4); lab(W3(SXs[1] + 0.5, topY(1), ZS + 0.5), 120, -130, 'CLEAREST QUOTE', 'orange', a); }
  }

  const KB = { fy: 0.9, fz: ZS + 0.4, yaw: -22, pitch: 22, dist: 13.5, tx: 1230, ty: 600 };
  return {
    from, to, update, draw,
    verbs: ['STACK', 'UNFOLD', 'PRINT'],
    keys: [
      K(from, 17, { dx: -1.2, fy: 0.8, fz: -1.4, yaw: -24, pitch: 28, dist: 24, tx: 1200, ty: 600 }),
      K(at('S17_2'), 17, { dx: -1.0, fy: 0.9, fz: -1.6, yaw: -24, pitch: 27, dist: 21.5, tx: 1200, ty: 600 }),
      K(at('S17_6'), 17, { dx: -1.0, fy: 0.9, fz: -1.7, yaw: -24, pitch: 26, dist: 20.5, tx: 1200, ty: 600 }),
      K(at('S17_8'), 17, { dx: 0.2, fy: 0.8, fz: -1.6, yaw: -22, pitch: 27, dist: 24, tx: 1200, ty: 600 }),
      K(at('S17_10') + 1.2, 17, { dx: 0.4, fy: 0.8, fz: -1.6, yaw: -22, pitch: 27, dist: 23.5, tx: 1200, ty: 600 }),
      K(at('S17_11'), 17, { dx: -1.2, fy: 1.0, fz: -1.8, yaw: -23, pitch: 25, dist: 19.5, tx: 1200, ty: 600 }),
      K(at('S17_13'), 17, Object.assign({ dx: SXs[1] }, KB)),
      K(at('S17_17') + 0.5, 17, Object.assign({ dx: SXs[1] + 0.1 }, KB, { dist: 13 })),
      K(at('S17_18') - 0.3, 17, Object.assign({ dx: SXs[1] + 0.1 }, KB, { dist: 12.9 })),   // hold on B until "Second" (its chips fade first)
      K(at('S17_18') + 0.9, 17, Object.assign({ dx: SXs[0] }, KB)),
      K(at('S17_20') + 0.8, 17, Object.assign({ dx: SXs[0] + 0.1 }, KB, { dist: 13 })),
      K(at('S17_21') - 0.3, 17, Object.assign({ dx: SXs[0] + 0.1 }, KB, { dist: 12.9 })),   // hold on A until "Third" (its chips fade first)
      K(at('S17_21') + 0.9, 17, Object.assign({ dx: 1.0 }, KB, { yaw: -12, dist: 17.5, tx: 1200, ty: 660 })),   // stack A stays clear of the text column
      K(at('S17_26') + 0.5, 17, Object.assign({ dx: 1.0 }, KB, { yaw: -12, dist: 17, tx: 1200, ty: 660 })),
      K(at('S17_27'), 17, { dx: -0.6, fy: 0.9, fz: -1.6, yaw: -23, pitch: 26, dist: 20.5, tx: 1200, ty: 600 }),
      K(at('S17_28', 'table') - 1.3, 17, { dx: -0.6, fy: 0.9, fz: -1.6, yaw: -23, pitch: 26, dist: 20.3, tx: 1200, ty: 600 }),   // hold until the table prints
      K(at('S17_28', 'table'), 17, { dx: -1.6, fy: 0, fz: TZ0 + TH / 2 + 0.4, yaw: -12, pitch: 56, dist: 15.5, tx: 1250, ty: 540 }),
      K(at('S17_30') + 1.0, 17, { dx: -1.5, fy: 0, fz: TZ0 + TH / 2 + 0.4, yaw: -12, pitch: 56, dist: 15, tx: 1250, ty: 540 }),
      K(at('S17_31'), 17, { dx: -1.4, fy: 0.3, fz: 0.4, yaw: -16, pitch: 40, dist: 23, tx: 1220, ty: 560 }),
      K(at('S17_33'), 17, { dx: -1.4, fy: 0.2, fz: 0.6, yaw: -16, pitch: 42, dist: 22, tx: 1220, ty: 560 }),
      K(at('S17_34'), 17, { dx: -1.6, fy: 0, fz: TZ0 + TH / 2 + 0.5, yaw: -12, pitch: 56, dist: 15.5, tx: 1250, ty: 540 }),
      K(at('S17_35') - 1.25, 17, { dx: -1.6, fy: 0, fz: TZ0 + TH / 2 + 0.5, yaw: -12, pitch: 56, dist: 15.3, tx: 1250, ty: 540 }),   // hold on the totals
      K(at('S17_35'), 17, { dx: -1.0, fy: 0.8, fz: -0.6, yaw: -22, pitch: 32, dist: 23, tx: 1200, ty: 590 }),
      K(at('S17_36') + 1.2, 17, { dx: -1.0, fy: 0.8, fz: -0.8, yaw: -22, pitch: 30, dist: 21.5, tx: 1200, ty: 590 }),
      K(at('S17_37') + 0.3, 17, { dx: 3.5, fy: 0.8, fz: -1.0, yaw: -24, pitch: 28, dist: 25, tx: 1200, ty: 600 }),
    ],
    heads: [
      [from, 'Three *quotes* on the table.', 'Demo values · one block per quote line.'],
      [at('S17_2'), 'One is clearly *lower*.', "It's tempting to pick it and move on."],
      [at('S17_4'), "*Don't* pick it yet.", 'Quotes are only comparable when they cover the same work.'],
      [at('S17_7'), "Cheaper because something's *missing*."],
      [at('S17_8'), 'Same *drawings* for everyone.', 'The same approved plan and structural drawings, not a rough idea.'],
      [at('S17_11'), 'Read it *line* by line.', 'Look for three things.'],
      [at('S17_13'), 'First, *vague* lines.', 'A line with no quantity can\'t be checked.'],
      [at('S17_18'), 'Second, *lump* sums.', 'Break big lines into materials, labour and quantity.'],
      [at('S17_21'), 'Third, *missing* lines.', 'If it isn\'t written, it can come back as an extra bill.'],
      [at('S17_28'), 'Side by side, same *order*.', 'Where one quote is silent, write a question mark.'],
      [at('S17_31'), 'Fill every *gap*.', 'Call each contractor. Your engineer checks the quantities.'],
      [at('S17_34'), 'Then compare the *totals*.', 'Only when every line is filled in.'],
      [at('S17_35'), 'The *clearest* quote wins.', 'The lowest number is not the goal.'],
      [at('S17_37'), 'Next, the *agreement*.'],
    ],
    figs: [
      [from, 'Three sample quotes as stacks · one block per line · demo values, not real quotes'],
      [at('S17_8'), 'The same approved drawings beside every quote · sample'],
      [at('S17_13'), 'Vague lines, lump sums, missing lines · sample quote lines'],
      [at('S17_28'), 'Compare table · same items, same order · sample, no real figures'],
      [at('S17_35'), 'Clearest quote, not lowest'],
    ],
    notes: [
      [at('S17_21') + 0.4, at('S17_28'), '[COMMONLY MISSED ITEMS · CONFIRM WITH YOUR ENGINEER]'],
      [at('S17_32'), at('S17_35'), '[CHECK QUANTITIES AGAINST THE DRAWINGS · YOUR ENGINEER]'],
    ],
    words: ['quotes', 'lower', 'missing', 'drawings', 'vague', 'lump', 'question', 'engineer', 'totals', 'clearest'],
  };
}
