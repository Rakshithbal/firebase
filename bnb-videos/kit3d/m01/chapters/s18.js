// S18 · Agreement, payment schedule, advances — lead verb UNFOLD (paper pop-up), support SNAP (house stages, receipts, file)
// and PRINT (the stage payment bar printed on the table). Script: scripts/M01/part_4.md § S18. Station 18 sits at env.X.
// Beats (on the narrator's word via env.tl):
//   S18_1–2   a faceless block handshake on the table; it sinks away on "memories change"
//   S18_3     the sample AGREEMENT sheet unfolds (orange edge) — a written agreement protects both sides
//   S18_4–18  four part sheets unfold one by one, each takes the orange edge while it is named:
//             WORK (included / not included, the final agreed quote snaps in beside it) · MATERIALS (type · grade · who supplies) ·
//             MONEY (payment schedule: the mini house snaps up footings → plinth → slab → walls while the PRINTed bar names each stage;
//             on "complete and checked" a teal tick lands on each stage, then its bar segment fills) · CHANGES (in writing, before)
//   S18_19–20 four more clause chips by the agreement · teal leader: ask your advocate
//   S18_21–30 ADVANCE sheet unfolds; labour + materials snap beside it ("that's normal") · red beat: a second bar fills before the work,
//             no ticks, it cracks · don't answer with a number (red) · orange "what is it for?" then "how is it adjusted?" · the note is written
//   S18_31–33 bank transfer (printed arrow) · signed receipts SNAP into a stack · one file settles on them (orange tab)
//   S18_34    the camera returns to the agreement: teal "have an advocate read it" · S18_35 bridge toward station 19
// After `to` the station keeps: the agreement + four sheets, the house with its filled bar, the advance sheet, receipts + file.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(clamp01(u)))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const calm = std('#D8C9A4', 0.5, { metalness: 0.3 });     // an orange edge goes brass once the next idea takes the orange

  // sample paper: title, rows (label + blank line), footer
  const doc = (title, rows, extra) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.88); x.font = `700 ${Math.round(h * 0.085)}px Plex`; x.fillText(title, w * 0.09, h * 0.14);
    x.fillStyle = ink(0.25); x.fillRect(w * 0.09, h * 0.18, w * 0.82, h * 0.006);
    rows.forEach((r, i) => { const y = h * (0.29 + i * 0.12); x.fillStyle = ink(0.62); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText(r, w * 0.09, y);
      x.fillStyle = ink(0.17); x.fillRect(w * 0.09, y + h * 0.03, w * 0.82, h * 0.016); });
    if (extra) extra(x, w, h);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.09, h * 0.95); };
  // orange edge strip along the sheet's top edge (rides the pivot)
  const edge = (sheet) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sheet.userData.w * 0.94, 0.07, 0.045), M.orange); m.position.set(0, sheet.userData.h + 0.035, -0.013); m.castShadow = true; sheet.userData.pivot.add(m); return m; };

  // ---------- layout (x offsets from X) ----------
  const P = { hand: -8.9, agree: -6.9, parts: [-4.5, -2.5, -0.5, 1.5], house: 4.6, adv: 8.0, file: 10.1 };
  const ZB = -2.0, SW = 1.5, SH = 1.95;

  // handshake: two faceless block forearms meeting over the table
  const hand = new THREE.Group(); hand.position.set(P.hand, 0, ZB + 0.6); root.add(hand);
  [-1, 1].forEach((s) => { const g = new THREE.Group(); g.add(block(1.0, 0.22, 0.26, MAT.model, { r: 0.06, at: V(s * 0.72, 0.62, 0) }), block(0.34, 0.26, 0.3, MAT.core, { r: 0.08, at: V(s * 0.13, 0.64, s * 0.04) }));
    g.rotation.z = s * -0.12; hand.add(g); });
  hand.add(span(-0.08, 0.08, 0, 0.52, -0.08, 0.08, MAT.concrete, 0.02));  // a small stand so it reads as a model, not a person

  // the agreement (big sheet) + four part sheets
  const agree = unfoldSheet({ w: 1.7, h: 2.2, angle: 0, base: 0.5, px: 240, draw: doc('AGREEMENT', ['1 · WORK', '2 · MATERIALS', '3 · MONEY', '4 · CHANGES'], (x, w, h) => {
    x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('OWNER', w * 0.09, h * 0.84); x.fillText('CONTRACTOR', w * 0.55, h * 0.84);
    x.fillStyle = ink(0.3); x.fillRect(w * 0.09, h * 0.8, w * 0.33, h * 0.006); x.fillRect(w * 0.55, h * 0.8, w * 0.36, h * 0.006); }) });
  agree.position.set(P.agree, 0, ZB + 0.2); root.add(agree); const agreeEdge = edge(agree);
  const PARTS = [
    ['WORK', ['DRAWINGS', 'FLOORS', 'INCLUDED', 'NOT INCLUDED']],
    ['MATERIALS', ['MATERIAL', 'TYPE', 'GRADE', 'WHO SUPPLIES']],
    ['MONEY', ['TOTAL', 'STAGE 1 · FOOTINGS', 'STAGE 2 · PLINTH', 'STAGE 3 · SLAB']],
    ['CHANGES', ['WHAT CHANGES', 'HOW IT IS PRICED', 'APPROVED BY', 'SIGNED BEFORE WORK']]];
  const parts = PARTS.map(([t, rows], i) => { const s = unfoldSheet({ w: SW, h: SH, angle: 0, base: 0.45, px: 240, draw: doc(t, rows) }); s.position.set(P.parts[i], 0, ZB + 0.25); root.add(s); return s; });
  const partEdges = parts.map(edge);
  const tPart = [at('S18_6', 'work'), at('S18_9', 'materials'), at('S18_11', 'money'), at('S18_15', 'change')];
  const tPartEnd = [at('S18_9'), at('S18_11'), at('S18_15'), at('S18_19')];
  // the final agreed quote: a smaller sheet that snaps in, leaning in front of WORK
  const quote = unfoldSheet({ w: 0.95, h: 1.2, angle: 0, base: 0.3, px: 240, draw: doc('FINAL QUOTE', ['ITEM', 'QTY', 'AGREED']) });
  quote.position.set(P.parts[0] + 0.55, 0, ZB + 1.05); quote.rotation.y = -0.25; root.add(quote);

  // the mini house (SNAP, stage by stage) + the payment bar (PRINT) in front of the track
  const hs = new THREE.Group(); hs.position.set(P.house, 0, ZB); root.add(hs);
  hs.add(span(-1.7, 1.7, 0, 0.08, -1.3, 1.3, MAT.soilSide, 0.03));
  const CX = [-1.15, 1.15], CZ = [-0.85, 0.85], PH = 0.32, Y1 = 1.3;
  const foot = []; CX.forEach((x) => CZ.forEach((z) => foot.push(span(x - 0.24, x + 0.24, 0.08, 0.18, z - 0.24, z + 0.24, MAT.concrete, 0.02)))); foot.forEach((o) => hs.add(o));
  const plinth = span(-1.36, 1.36, 0.18, PH, -1.05, 1.05, MAT.plinthBase, 0.02); hs.add(plinth);
  const slabG = new THREE.Group(); CX.forEach((x) => CZ.forEach((z) => slabG.add(span(x - 0.09, x + 0.09, PH, Y1, z - 0.09, z + 0.09, MAT.concrete, 0.015))));
  slabG.add(span(-1.48, 1.48, Y1, Y1 + 0.12, -1.16, 1.16, MAT.slab, 0.02)); hs.add(slabG);
  const wallsG = new THREE.Group(); { const t = 0.09, y0 = PH, y1 = Y1 - 0.005; wallsG.add(span(-1.06, 1.06, y0, y1, 0.85 - t / 2, 0.85 + t / 2, MAT.brick, 0.01), span(-1.06, 1.06, y0, y1, -0.85 - t / 2, -0.85 + t / 2, MAT.brick, 0.01),
    span(-1.15 - t / 2, -1.15 + t / 2, y0, y1, -0.76, 0.76, MAT.brick, 0.01), span(1.15 - t / 2, 1.15 + t / 2, y0, y1, -0.76, 0.76, MAT.brick, 0.01)); } hs.add(wallsG);
  const STAGES = ['FOOTINGS', 'PLINTH', 'SLAB', 'WALLS'];
  const tStage = [at('S18_13', 'footings'), at('S18_13', 'plinth'), at('S18_13', 'slab'), at('S18_13', 'walls')];
  const tRel = at('S18_14', 'released'), tChk = at('S18_14', 'checked');
  const BZ = 1.55, BX0 = P.house - 2.4, BW = 1.2, BH = 0.42, bx = (i) => BX0 + i * BW;
  const barOutline = (color, z) => { const g = new THREE.Group(); for (let i = 0; i < 4; i++) { const a = bx(i) + 0.04, b = bx(i + 1) - 0.04;
    g.add(printLine(a, z - BH / 2, b, z - BH / 2, 0.025, color, 0.999, 0.004), printLine(a, z + BH / 2, b, z + BH / 2, 0.025, color, 0.999, 0.004), printLine(a, z - BH / 2, a, z + BH / 2, 0.025, color, 0.999, 0.004), printLine(b, z - BH / 2, b, z + BH / 2, 0.025, color, 0.999, 0.004)); } root.add(g); return g; };
  const bar = barOutline(PAL.ink, BZ);
  const barLbl = STAGES.map((s, i) => { const t = printText(s, { size: 0.19, weight: 600, spacing: 0.12, color: PP.label }); t.position.set(bx(i) + BW / 2, 0.005, BZ + BH / 2 + 0.24); root.add(t); return t; });
  const fillMat = MAT.budget[0];
  const fills = [0, 1, 2, 3].map((i) => { const b = block(BW - 0.14, 0.03, BH - 0.1, fillMat, { r: 0.01, at: V(0, 0.017, 0) }); const g = new THREE.Group(); g.add(b); b.position.x = (BW - 0.14) / 2; g.position.set(bx(i) + 0.07, 0, BZ); root.add(g); return g; });
  // the red version: a second bar that fills before the work is done
  const RZ = BZ + 1.25; const rbar = barOutline(PAL.ink, RZ);
  const redMat = std(PAL.red, 0.7); const rfill = new THREE.Group(); { const b = block(4 * BW - 0.14, 0.03, BH - 0.1, redMat, { r: 0.01, at: V((4 * BW - 0.14) / 2, 0.017, 0) }); rfill.add(b); } rfill.position.set(BX0 + 0.07, 0, RZ); root.add(rfill);
  const rLbl = printText('PAID', { size: 0.17, weight: 600, spacing: 0.12, color: PAL.red }); rLbl.position.set(BX0 - 0.45, 0.005, RZ); root.add(rLbl);
  const pLbl = printText('PAID', { size: 0.17, weight: 600, spacing: 0.12, color: PP.label }); pLbl.position.set(BX0 - 0.45, 0.005, BZ); root.add(pLbl);
  const tRed = at('S18_26', 'too'), tRedEnd = at('S18_27');

  // the advance sheet + what an advance is for (labour, materials) + the written note
  const adv = unfoldSheet({ w: 1.45, h: 1.85, angle: 0, base: 0.45, px: 240, draw: doc('ADVANCE', ['WHAT IT IS FOR', 'ADJUSTED AGAINST', 'STAGE BILLS']) });
  adv.position.set(P.adv, 0, ZB + 0.25); root.add(adv); const advEdge = edge(adv);
  const note = (() => { const c = document.createElement('canvas'); c.width = 348; c.height = 444; const x = c.getContext('2d'); x.strokeStyle = 'rgba(21,21,21,0.7)'; x.lineWidth = 3; x.lineCap = 'round';
    [[0.29, 0.62], [0.41, 0.7], [0.53, 0.5]].forEach(([v, len]) => { const y0 = c.height * (v + 0.022); x.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40; const xx = c.width * (0.1 + u * len); const yy = y0 + Math.sin(u * 38) * 3 - (k % 7 === 0 ? 4 : 0); k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); });
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const me = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.85), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, depthWrite: false }));
    me.position.set(0, 1.85 / 2, 0.006); adv.userData.pivot.add(me); return me; })();
  const bags = [0, 1, 2].map((i) => { const b = block(0.5, 0.17, 0.34, MAT.concrete, { r: 0.05, at: V(P.adv + 1.35, 0.09 + i * 0.18, ZB + 0.9) }); root.add(b); return b; });
  const bricks = [0, 1, 2, 3].map((i) => { const b = block(0.42, 0.13, 0.2, MAT.brick, { r: 0.015, at: V(P.adv - 1.35 + (i % 2) * 0.03, 0.07 + i * 0.14, ZB + 0.9) }); b.rotation.y = (i % 2) * 0.12; root.add(b); return b; });

  // receipts (SNAP into a stack) + one file + the printed bank-transfer arrow
  const recMat = std('#F3EFE6', 0.9), folderMat = std('#CDB68A', 0.85);
  const recs = [0, 1, 2, 3, 4].map((i) => { const b = block(0.62, 0.025, 0.85, recMat, { r: 0.005, at: V(P.file, 0.014 + i * 0.03, ZB + 0.5) }); b.rotation.y = ((i * 37) % 5 - 2) * 0.05; root.add(b); return b; });
  const folder = new THREE.Group(); folder.add(block(0.86, 0.025, 1.1, folderMat, { r: 0.01, at: V(0, 0.013, 0) }), block(0.86, 0.025, 1.1, folderMat, { r: 0.01, at: V(0, 0.2, 0) }), block(0.025, 0.2, 1.1, folderMat, { r: 0.005, at: V(-0.43, 0.1, 0) }));
  const folderTab = block(0.3, 0.025, 0.14, M.orange, { r: 0.005, at: V(0.18, 0.2, -0.6) }); folderTab.castShadow = true; folder.add(folderTab);
  folder.position.set(P.file, 0, ZB + 0.5); root.add(folder);
  const arrow = new THREE.Group(); { const z = 0.95, a = P.adv + 0.9, b = P.file - 0.55; arrow.add(printLine(a, z, b, z, 0.035, PP.label, 0.999, 0.004), printLine(b - 0.22, z - 0.15, b, z, 0.035, PP.label, 0.999, 0.004), printLine(b - 0.22, z + 0.15, b, z, 0.035, PP.label, 0.999, 0.004));
    const t = printText('BANK TRANSFER', { size: 0.17, weight: 600, spacing: 0.12, color: PP.label }); t.position.set((a + b) / 2, 0.005, z + 0.3); arrow.add(t); } root.add(arrow);
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };

  const T = { hand: at('S18_1', 'handshake'), fadeHand: at('S18_2', 'memories'), agree: at('S18_3', 'agreement'), four: at('S18_5', 'four'), quote: at('S18_8', 'attach'),
    sched: at('S18_12', 'schedule'), more: at('S18_19'), ask: at('S18_20', 'advocate'), adv: at('S18_21', 'advances'), normal: at('S18_23'), labour: at('S18_24', 'labour'), mats: at('S18_24', 'materials'),
    size: at('S18_25', 'size'), number: at('S18_27', 'number'), forQ: at('S18_28', 'for'), adjQ: at('S18_29', 'adjusted'), write: at('S18_30', 'write'),
    bank: at('S18_31', 'bank'), receipt: at('S18_32', 'receipt'), file: at('S18_33', 'file'), advocate: at('S18_34', 'advocate'), next: at('S18_35') };

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    // handshake: rises at the start, sinks on "memories change"; gone after
    { const u = prog(tt, from + 0.1, 0.6), d = ease(prog(t, T.fadeHand, 0.9)); hand.visible = on && u > 0 && d < 0.999 && t < to; snap(hand, u, { drop: 0.6, settle: 0.02 }); hand.scale.set(1, Math.max(0.001, 1 - d), 1); }
    // agreement
    grow(agree, prog(tt, T.agree - 0.3, 0.35)); setAngle(agree, 80 * ease(prog(tt, T.agree, 0.9)));
    agreeEdge.material = t < tPart[0] ? M.orange : calm; agreeEdge.visible = t >= T.agree;
    // four parts unfold on their word; each takes the orange edge while named
    parts.forEach((s, i) => { grow(s, prog(tt, tPart[i] - 0.35, 0.35)); setAngle(s, 78 * ease(prog(tt, tPart[i], 0.85)));
      partEdges[i].visible = t >= tPart[i]; partEdges[i].material = t < tPartEnd[i] ? M.orange : calm; });
    grow(quote, prog(tt, T.quote - 0.2, 0.3)); setAngle(quote, 74 * ease(prog(tt, T.quote, 0.7)));
    // house stages + bar
    hs.visible = on && t >= tStage[0] - 0.6; { const u = prog(tt, T.sched - 0.2, 0.5); hs.children[0].visible = u > 0; }
    foot.forEach((o, i) => pop(o, tt, tStage[0] + i * 0.06, 0.45, 0.6)); pop(plinth, tt, tStage[1], 0.5, 0.5); pop(slabG, tt, tStage[2], 0.55, 0.9);
    { const u = prog(tt, tStage[3], 0.7); wallsG.visible = u > 0; wallsG.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    { const a = on ? ease(prog(t, T.sched, 0.6)) : 0; setOp(bar, a); setOp(pLbl, a); barLbl.forEach((l, i) => setOp(l, a * (0.35 + 0.65 * ease(prog(t, tStage[i], 0.4))))); }
    fills.forEach((g, i) => { const u = ease(prog(tt, tRel + 0.6 + i * 0.6, 0.45)); g.visible = u > 0.001; g.scale.set(Math.max(0.001, u), 1, 1); });
    // red bar: fills before the work, then goes (mistake overlays are gone well before `to`)
    { const a = vis(t, tRed - 0.4, tRedEnd + 0.6, 0.4, 0.5); setOp(rbar, a); setOp(rLbl, a); const u = ease(prog(t, tRed, 1.0)); rfill.visible = a > 0.01 && u > 0.001; rfill.scale.set(Math.max(0.001, u), 1, 1); redMat.opacity = a; redMat.transparent = true; }
    // advance sheet, labour + materials, the written note
    grow(adv, prog(tt, T.adv - 0.3, 0.35)); setAngle(adv, 78 * ease(prog(tt, T.adv, 0.85)));
    advEdge.visible = t >= T.adv; advEdge.material = t < T.forQ ? M.orange : calm;
    bricks.forEach((b, i) => pop(b, tt, T.labour + i * 0.1, 0.4, 0.6)); bags.forEach((b, i) => pop(b, tt, T.mats + i * 0.1, 0.4, 0.6));
    note.material.opacity = ease(prog(tt, T.write, 0.8)); note.visible = note.material.opacity > 0.003;
    // bank transfer, receipts, one file
    setOp(arrow, on ? ease(prog(t, T.bank, 0.6)) : 0);
    recs.forEach((b, i) => pop(b, tt, T.receipt + i * 0.14, 0.4, 0.6)); pop(folder, tt, T.file, 0.55, 0.9);
    folderTab.material = t < T.advocate ? M.orange : calm;
  }

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    // handshake
    L(V(X + P.hand, 0.9, ZB + 0.6), { dx: -40, dy: -130 }, 'HANDSHAKE', { side: -1, sub: 'MEMORIES CHANGE' }, vis(t, T.hand + 0.2, T.fadeHand + 0.6, 0.3, 0.4));
    // agreement: protects both
    L(sheetPoint(agree, 0.5, 1.0, 0.05), { dx: -30, dy: -110 }, 'WRITTEN AGREEMENT', { side: -1, sub: 'PROTECTS YOU AND THE CONTRACTOR' }, vis(t, T.agree + 0.5, T.four, 0.3, 0.4));
    // part callouts (numbered)
    const sub = ['INCLUDED · NOT INCLUDED', 'TYPE · GRADE · WHO SUPPLIES', 'TOTAL · PAID BY STAGE', 'AGREED IN WRITING FIRST'];
    PARTS.forEach(([s], i) => L(sheetPoint(parts[i], 0.5, 1.0, 0.05), { dx: 50, dy: -105 }, s, { side: 1, num: i + 1, sub: sub[i] }, vis(t, tPart[i] + 0.5, tPartEnd[i], 0.3, 0.35)));
    L(sheetPoint(quote, 0.85, 0.8, 0.04), { dx: 90, dy: 40 }, 'FINAL AGREED QUOTE', { side: 1, sub: 'ATTACHED' }, vis(t, T.quote + 0.5, tPartEnd[0], 0.3, 0.35));
    // payment schedule: teal ticks on each stage on "checked", in order
    { const a = vis(t, tRel, at('S18_15') + 0.4, 0.2, 0.4); if (a > 0) for (let i = 0; i < 4; i++) { const q = env.proj(V(X + bx(i) + BW / 2, 0.05, BZ)); const t0 = tRel + 0.2 + i * 0.6;
      env.ring(q, t, t0, COL.teal, 8, 46); env.tick(q[0], q[1] - 34, 18, ease(prog(t, t0, 0.4)) * a, COL.teal, 4); } }
    L(V(X + P.house + 1.5, Y1 * 0.6, ZB + 1.2), { dx: 90, dy: -120 }, 'STAGE COMPLETE + CHECKED', { side: 1, color: COL.teal, sub: 'THEN THAT PAYMENT' }, vis(t, tChk + 0.2, at('S18_15'), 0.3, 0.35));
    // changes: before (teal) not after (red)
    { const a = vis(t, at('S18_18', 'writing'), T.more, 0.3, 0.4); const q = env.proj(sheetPoint(parts[3], 0.5, 0.35, 0.05));
      env.chip('IN WRITING · BEFORE', q[0] + 70, q[1] - 30, { kind: 'teal', a, size: 24 }); env.chip('AFTER', q[0] + 70, q[1] + 34, { kind: 'red', a: a * ease(prog(t, at('S18_18', 'after'), 0.3)), size: 24 });
      env.cross(q[0] + 50, q[1] + 34, 12, a * ease(prog(t, at('S18_18', 'after') + 0.2, 0.3))); }
    // more clauses + ask your advocate (teal)
    { const q = env.proj(V(X + P.agree + 1.2, 1.2, ZB + 0.6)); [['S18_19', 'start', 'START DATE'], ['S18_19', 'target', 'TARGET FINISH'], ['S18_19', 'stops', 'IF WORK STOPS'], ['S18_19', 'disagreements', 'DISPUTES']]
      .forEach(([id, w, s], i) => env.chip(s, q[0] + 30, q[1] - 90 + i * 56, { a: vis(t, at(id, w), T.adv, 0.3, 0.4), size: 24 }));
      L(sheetPoint(agree, 0.3, 0.6, 0.05), { dx: -60, dy: 150 }, 'ASK YOUR ADVOCATE', { side: -1, color: COL.teal, sub: 'WHICH OF THESE YOU NEED' }, vis(t, T.ask, T.adv, 0.3, 0.4)); }
    // advance: normal, labour + materials
    L(sheetPoint(adv, 0.5, 1.0, 0.05), { dx: -40, dy: -105 }, 'ADVANCE', { side: -1, sub: 'USUAL AT THE START' }, vis(t, T.normal, T.size, 0.3, 0.4));
    L(V(X + P.adv - 1.35, 0.6, ZB + 0.9), { dx: -60, dy: 90 }, 'LABOUR', { side: -1 }, vis(t, T.labour + 0.3, T.size, 0.3, 0.4));
    L(V(X + P.adv + 1.35, 0.55, ZB + 0.9), { dx: 60, dy: 90 }, 'MATERIALS', { side: 1 }, vis(t, T.mats + 0.3, T.size, 0.3, 0.4));
    // red beat: paid before the work, no ticks, the bar cracks
    { const a = vis(t, tRed + 0.6, tRedEnd + 0.4, 0.3, 0.4); if (a > 0) { const p0 = env.proj(V(X + bx(1) + 0.3, 0.04, RZ)), k = ease(prog(t, tRed + 0.9, 0.4));
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.red; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.beginPath(); const pts = [[0, -26], [10, -10], [-6, 2], [12, 16], [2, 30]];
      pts.forEach(([dx, dy], i) => { const xx = p0[0] + dx * k, yy = p0[1] + dy * k; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }); ctx.stroke(); ctx.restore();
      L(V(X + bx(3) + BW * 0.6, 0.05, RZ), { dx: 90, dy: -110 }, 'PAID BEFORE THE WORK', { side: 1, color: COL.red, sub: 'NO CHECKS · CONTROL LOST' }, a); } }
    // don't answer with a number (red), then the two questions (orange, one at a time)
    { const q = env.proj(sheetPoint(adv, 0.5, 0.55, 0.05)); const a0 = vis(t, T.number, T.forQ + 0.2, 0.3, 0.3);
      const w0 = env.chip('A NUMBER', q[0] + 110, q[1] - 120, { kind: 'red', a: a0, size: 24 }); env.cross(q[0] + 110 + w0 / 2, q[1] - 120, 16, a0 * ease(prog(t, T.number + 0.25, 0.3)));
      const aQ = vis(t, T.forQ, T.bank, 0.3, 0.4), aA = vis(t, T.adjQ, T.bank, 0.3, 0.4);
      env.chip('WHAT IS IT FOR?', q[0] + 110, q[1] - 60, { kind: t < T.adjQ ? 'orange' : 'label', a: aQ, size: 24 });
      env.chip('HOW IS IT ADJUSTED?', q[0] + 110, q[1] + 4, { kind: 'orange', a: aA, size: 24 });
      env.chip('WRITTEN DOWN', q[0] + 110, q[1] + 68, { kind: 'teal', a: vis(t, T.write + 0.4, T.bank, 0.3, 0.4), size: 24 }); }
    // receipts, one file
    L(V(X + P.file, 0.18, ZB + 0.5), { dx: 70, dy: 80 }, 'SIGNED RECEIPTS', { side: 1, sub: 'ONE FOR EVERY PAYMENT' }, vis(t, T.receipt + 0.4, T.advocate - 0.3, 0.3, 0.4));
    L(V(X + P.file, 0.24, ZB + 0.2), { dx: 60, dy: -120 }, 'ONE FILE', { side: 1 }, vis(t, T.file + 0.5, T.advocate - 0.3, 0.3, 0.4));
    // before you sign: an advocate reads the agreement (teal)
    { const a = vis(t, T.advocate, T.next + 0.5, 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(agree, 0.72, 0.55, 0.05)); env.ring(q, t, T.advocate, COL.teal, 10, 70);
      env.tick(q[0], q[1], 22, ease(prog(t, T.advocate + 0.2, 0.45)) * a, COL.teal, 5);
      L(sheetPoint(agree, 0.5, 1.0, 0.05), { dx: 70, dy: -110 }, 'ADVOCATE READS IT', { side: 1, color: COL.teal, sub: 'BEFORE YOU SIGN' }, a); } }
  }

  const wideK = (t, o = {}) => K(t, N, Object.assign({ dx: 0.6, fy: 0.6, fz: -0.6, yaw: -22, pitch: 32, dist: 40, tx: 1200, ty: 580 }, o));
  const doc1 = (t, dx, o = {}) => K(t, N, Object.assign({ dx, fy: 0.9, fz: ZB + 0.5, yaw: -26, pitch: 25, dist: 17.5, tx: 1180, ty: 570 }, o));
  return {
    from, to, update, draw,
    verbs: ['UNFOLD', 'SNAP', 'PRINT'],
    keys: [
      wideK(from),
      doc1(at('S18_1'), P.hand + 0.6, { fy: 0.7, dist: 17 }),
      doc1(T.agree - 0.3, P.agree + 0.2, { dist: 18 }),
      doc1(at('S18_4'), (P.agree + P.parts[3]) / 2 + 0.4, { dist: 27, pitch: 28, ty: 600 }),
      doc1(tPart[0] - 0.2, P.parts[0] + 0.2),
      doc1(T.quote + 0.4, P.parts[0] + 0.35, { dist: 16.5 }),
      doc1(tPart[1] - 0.2, P.parts[1]),
      doc1(tPart[2] - 0.2, P.parts[2]),
      doc1(T.sched + 0.2, P.house - 0.2, { fy: 0.4, fz: BZ - 1.2, yaw: -20, pitch: 38, dist: 19.5, tx: 1220, ty: 650 }),   // sheets stay below the deck, bar above the band
      doc1(tRel - 0.3, P.house - 0.2, { fy: 0.4, fz: BZ - 1.2, yaw: -20, pitch: 40, dist: 18.5, tx: 1220, ty: 650 }),
      doc1(tPart[3] - 0.2, P.parts[3]),
      doc1(T.more - 1.25, P.parts[3] + 0.05, { dist: 17.3 }),   // hold on CHANGES through "in writing, before"
      doc1(T.more, P.agree + 1.3, { dist: 21, pitch: 27 }),
      doc1(T.adv - 1.45, P.agree + 1.3, { dist: 20.8, pitch: 27 }),   // hold on the clauses + advocate
      // advance: framed higher and to the right, so the payment bar in front of the track stays above the caption band
      // and the house stays right of the text column
      doc1(T.adv - 0.2, P.adv - 0.2, { fy: 0.9, fz: -1.5, yaw: -22, pitch: 25, dist: 21, tx: 1300, ty: 420 }),
      doc1(T.size - 1.65, P.adv - 0.2, { fy: 0.9, fz: -1.5, yaw: -22, pitch: 25, dist: 20.8, tx: 1300, ty: 420 }),
      doc1(T.size - 0.4, P.house - 0.3, { fy: 0.3, fz: RZ - 0.5, pitch: 44, dist: 20, tx: 1280, ty: 560 }),
      doc1(tRedEnd - 1.15, P.house - 0.3, { fy: 0.3, fz: RZ - 0.5, pitch: 44, dist: 19.7, tx: 1280, ty: 560 }),   // hold on the red beat
      doc1(tRedEnd + 0.1, P.adv - 0.2, { fy: 0.9, fz: -1.5, yaw: -22, pitch: 25, dist: 20.5, tx: 1300, ty: 420 }),
      doc1(T.write + 0.6, P.adv - 0.2, { fy: 0.9, fz: -1.5, yaw: -22, pitch: 25, dist: 20.2, tx: 1300, ty: 420 }),
      doc1(T.bank - 0.3, P.file - 2.0, { fy: 0.5, fz: 0.5, pitch: 38, dist: 22, tx: 1300, ty: 500 }),   // house + bars + file, all clear of text and band
      doc1(T.file + 0.6, P.file - 1.9, { fy: 0.5, fz: 0.5, pitch: 38, dist: 21, tx: 1300, ty: 500 }),
      doc1(T.advocate - 0.3, P.agree + 0.6, { dist: 19 }),
      wideK(T.next, { dx: 4.0, dist: 36 }),
    ],
    heads: [
      [from, 'A handshake *fades*.', 'A house takes months, and memories change.'],
      [at('S18_3'), 'Put it in *writing*.', 'A written agreement protects you and the contractor.'],
      [at('S18_5'), 'Four *parts*.', 'Work, materials, money, changes.'],
      [tPart[0], 'One, the *work*.', 'Which drawings, floors and items. Attach the final agreed quote.'],
      [tPart[1], 'Two, the *materials*.', 'The type and grade of each main material, and who supplies it.'],
      [tPart[2], 'Three, the *money*.', 'The total, and a payment schedule tied to stages of work.'],
      [at('S18_14'), 'Pay after the *check*.', 'Each payment only when that stage is complete and checked.'],
      [tPart[3], 'Four, the rules for *change*.', 'Every change agreed in writing, before it is done.'],
      [T.more, 'Ask what else *belongs*.', 'Start, finish, stoppages, disputes. Ask your advocate.'],
      [at('S18_21'), 'Now, *advances*.', 'Usual at the start: labour and materials need arranging.'],
      [at('S18_25'), 'The *size* matters.', 'Pay too much before the work, and you lose control.'],
      [at('S18_27'), 'Ask before you *answer*.', 'What is it for? How will it be adjusted against stage bills?'],
      [at('S18_31'), 'Keep one *file*.', 'Bank transfer where you can, a signed receipt for every payment.'],
      [at('S18_34'), 'An advocate reads it *first*.', 'Before you sign anything.'],
      [T.next, 'Next: who buys *materials*?'],
    ],
    figs: [
      [from, 'Station 18 · the agreement, part by part · sample documents only'],
      [T.sched, 'Payment schedule tied to stages · demo, no amounts · not to scale'],
      [at('S18_21'), 'Advances, receipts and one file · sample documents only'],
    ],
    notes: [
      [at('S18_5'), T.more, '[CONFIRM AGREEMENT CONTENTS WITH YOUR ADVOCATE]'],
      [T.more, T.adv, '[DELAY + DISPUTE CLAUSES, STAMP DUTY / REGISTRATION: ASK YOUR ADVOCATE]'],
      [T.adv, T.bank, '[ADVANCE PRACTICE + ADJUSTMENT: ASK YOUR ADVOCATE / CA]'],
      [T.bank, T.advocate, '[PAYMENTS AND RECEIPTS: CONFIRM WITH YOUR CA]'],
      [T.advocate, to, '[HAVE AN ADVOCATE READ THE AGREEMENT]'],
    ],
    words: ['agreement', 'work', 'materials', 'money', 'change', 'advances', 'advance', 'receipt', 'file', 'advocate'],
  };
}
