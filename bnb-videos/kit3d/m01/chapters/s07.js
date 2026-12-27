// S07 · Land use, conversion, approved layouts — lead verb UNFOLD (paper pop-up: "zoning pops up"), support SNAP + PRINT.
// Script: scripts/M01/part_2.md § S07. Station 07 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S07_1–6   four PERMITTED USE cards pop up one per word (farming, housing, commercial, industrial); housing takes the orange on "paperwork"
//   S07_7–10  the plot snaps in (soil, grass), then pegs and a road; on "agricultural" a green FARM tile prints under it — red callout
//   S07_11–15 CONVERSION ORDER · SAMPLE unfolds (orange tab = the idea); FARM → HOUSING print; plan approval + home loan cards jam half-way
//             (red STUCK); survey no. / area / owner's name tick teal one by one and match the two other sample documents
//   S07_16–19 MASTER PLAN print: zones, roads, open space pop up from the sheet; the residential zone goes orange; a dashed red
//             future-road line crosses a second plot; park ring; teal: the local planning authority checks
//   S07_20–27 APPROVED LAYOUT PLAN · SAMPLE unfolds; roads / drains / open space / civic site callouts; orange box finds "PLOT __";
//             a ghost outline drops from the plan onto the real plot; same size · same shape · same road tick teal
//   S07_28–29 two broker speech cards pop up (red), then fold down flat on "check more"
//   S07_30–33 wide hold, teal "confirm with an advocate before you pay"; bridge to the real plot: house allowed on paper → the ground
// After its window the station keeps its finished paper model (cards, order, plan, layout, plot); stuck cards, bubbles, ghost, callouts go.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, n = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), calm = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const sandMat = std('#D9C49A', 0.9), commMat = std('#A9B8C6', 0.85), markMat = std('#F3EFE6', 0.9);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const grow = (o, u, axis = 'xyz') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(u)); if (axis === 'y') o.scale.set(1, s, 1); else o.scale.setScalar(s); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const foot = (x, w, h) => { x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };

  // ---------- layout along the station ----------
  const P = { use: -7.6, conv: -2.2, plan: 3.4, lay: 8.4 };

  // ===== A · four PERMITTED USE cards (pop-up) + the plot =====
  const icon = {
    FARMING: (x, w, h) => { x.strokeStyle = '#5E9A43'; x.lineWidth = h * 0.03; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(w * 0.2, h * (0.32 + i * 0.07)); x.lineTo(w * 0.8, h * (0.32 + i * 0.07)); x.stroke(); } },
    HOUSING: (x, w, h) => { x.strokeStyle = ink(0.8); x.lineWidth = h * 0.025; x.beginPath(); x.moveTo(w * 0.25, h * 0.45); x.lineTo(w * 0.5, h * 0.26); x.lineTo(w * 0.75, h * 0.45); x.stroke(); x.strokeRect(w * 0.31, h * 0.45, w * 0.38, h * 0.2); x.strokeRect(w * 0.45, h * 0.53, w * 0.1, h * 0.12); },
    COMMERCIAL: (x, w, h) => { x.strokeStyle = ink(0.8); x.lineWidth = h * 0.025; x.strokeRect(w * 0.24, h * 0.36, w * 0.52, h * 0.29); x.beginPath(); for (let i = 0; i < 4; i++) { x.moveTo(w * (0.24 + i * 0.13), h * 0.28); x.lineTo(w * (0.24 + i * 0.13), h * 0.36); } x.moveTo(w * 0.22, h * 0.28); x.lineTo(w * 0.78, h * 0.28); x.stroke(); },
    INDUSTRIAL: (x, w, h) => { x.strokeStyle = ink(0.8); x.lineWidth = h * 0.025; x.beginPath(); x.moveTo(w * 0.2, h * 0.65); x.lineTo(w * 0.2, h * 0.42); x.lineTo(w * 0.38, h * 0.32); x.lineTo(w * 0.38, h * 0.42); x.lineTo(w * 0.56, h * 0.32); x.lineTo(w * 0.56, h * 0.42); x.lineTo(w * 0.8, h * 0.42); x.lineTo(w * 0.8, h * 0.65); x.closePath(); x.stroke(); x.strokeRect(w * 0.66, h * 0.2, w * 0.07, h * 0.22); },
  };
  const USES = ['FARMING', 'HOUSING', 'COMMERCIAL', 'INDUSTRIAL'], useWord = [['S07_2', 'Farming'], ['S07_3', 'Housing'], ['S07_4', 'Commercial'], ['S07_5', 'Industrial']];
  const cards = USES.map((s, i) => { const c = unfoldSheet({ w: 1.15, h: 1.4, angle: 0, base: 0.38, px: 220, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
      x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.fillText('PERMITTED USE', w * 0.1, h * 0.12); icon[s](x, w, h);
      x.fillStyle = ink(0.9); x.font = `600 ${Math.round(h * (s.length > 8 ? 0.085 : 0.1))}px Plex`; x.textAlign = 'center'; x.fillText(s, w / 2, h * 0.84); } });
    c.position.set(P.use - 2.1 + i * 1.4, 0, -3.3); root.add(c); return c; });
  const houseTab = block(1.15, 0.07, 0.05, M.orange, { r: 0.01, at: V(0, 1.4 + 0.035, 0.0) }); cards[1].userData.pivot.add(houseTab);

  const plot = new THREE.Group(); plot.position.set(P.use, 0, -1.55); root.add(plot);
  const pSoil = span(-1.3, 1.3, 0, 0.14, -0.62, 0.62, MAT.soilSide, 0.03), pGrass = span(-1.22, 1.22, 0.14, 0.18, -0.55, 0.55, MAT.grass, 0.02);
  const pBody = new THREE.Group(); pBody.add(pSoil, pGrass); plot.add(pBody);
  const pegs = [[-1.1, -0.42], [1.1, -0.42], [1.1, 0.42], [-1.1, 0.42]].map(([x, z]) => { const p = block(0.07, 0.42, 0.07, timberMat, { r: 0.01, at: V(x, 0.39, z) }); plot.add(p); return p; });
  const road = span(-1.9, 1.9, 0, 0.04, 0.72, 1.02, MAT.concrete, 0.01); plot.add(road);
  const farmTile = printPlane(3.1, 1.55, (x, w, h) => { x.fillStyle = 'rgba(119,169,87,0.55)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(119,169,87,1)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    x.strokeStyle = 'rgba(94,154,67,0.75)'; x.lineWidth = 3; for (let i = 1; i < 7; i++) { x.beginPath(); x.moveTo(0, (h * i) / 7); x.lineTo(w, (h * i) / 7); x.stroke(); } }, { px: 120, y: 0.004 });
  farmTile.position.set(P.use, 0.004, -1.55); farmTile.material.opacity = 0; root.add(farmTile);
  const farmTxt = printText('ON PAPER · FARM', { size: 0.26, weight: 600, color: PAL.ink, spacing: 0.12 }); farmTxt.position.set(P.use, 0.006, -2.55); farmTxt.material.opacity = 0; root.add(farmTxt);

  // ===== B · conversion order + use change + stuck cards + other documents =====
  const convDraw = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.9); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText('CONVERSION ORDER', w * 0.08, h * 0.12);
    x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · PERMITTED USE CHANGE', w * 0.08, h * 0.19);
    x.fillStyle = ink(0.8); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText('FROM ______   TO ______', w * 0.08, h * 0.3);
    [["SURVEY NO.", 0.45], ['AREA', 0.57], ["OWNER'S NAME", 0.69]].forEach(([s, y]) => { x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.052)}px Plex`; x.fillText(s, w * 0.08, h * y);
      x.fillStyle = ink(0.35); x.fillRect(w * 0.08, h * (y + 0.025), w * 0.7, h * 0.006); });
    for (let i = 0; i < 3; i++) { x.fillStyle = ink(0.15); x.fillRect(w * 0.08, h * (0.78 + i * 0.04), w * (0.8 - i * 0.15), h * 0.014); } foot(x, w, h); };
  const conv = unfoldSheet({ w: 1.6, h: 2.1, angle: 0, base: 0.42, px: 260, draw: convDraw }); conv.position.set(P.conv, 0, -2.6); root.add(conv);
  const convTab = block(0.5, 0.06, 0.06, M.orange, { r: 0.01, at: V(0.45, 2.1 + 0.03, 0.0) }); conv.userData.pivot.add(convTab);
  const FIELD_V = [1 - 0.45 + 0.018, 1 - 0.57 + 0.018, 1 - 0.69 + 0.018];
  const change = printPlane(2.8, 0.62, (x, w, h) => { x.fillStyle = 'rgba(119,169,87,0.9)'; x.fillRect(4, 4, w * 0.34, h - 8); x.fillStyle = 'rgba(217,196,154,0.95)'; x.fillRect(w * 0.62, 4, w * 0.38 - 4, h - 8);
    x.fillStyle = '#0E2440'; x.font = `600 ${Math.round(h * 0.34)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FARM', w * 0.17 + 2, h / 2); x.fillText('HOUSING', w * 0.81, h / 2);
    x.strokeStyle = '#EEF3FA'; x.fillStyle = '#EEF3FA'; x.lineWidth = h * 0.07; x.beginPath(); x.moveTo(w * 0.38, h / 2); x.lineTo(w * 0.56, h / 2); x.stroke(); x.beginPath(); x.moveTo(w * 0.6, h / 2); x.lineTo(w * 0.54, h * 0.25); x.lineTo(w * 0.54, h * 0.75); x.fill(); }, { px: 160, y: 0.004 });
  change.position.set(P.conv, 0.004, -1.45); change.material.opacity = 0; root.add(change);
  const smallDoc = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.fillText(title, w * 0.1, h * 0.16);
    for (let i = 0; i < 7; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.27 + i * 0.085), w * (0.8 - (i % 3) * 0.12), h * 0.025); } x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE', w * 0.1, h * 0.94); };
  const docs = ['DEED', 'KHATA'].map((s, i) => { const d = unfoldSheet({ w: 0.72, h: 0.98, angle: 0, base: 0.3, px: 220, draw: smallDoc(s) }); d.position.set(P.conv - 2.15 + i * 0.85, 0, -2.4); root.add(d); return d; });
  const stuckDraw = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.9); x.font = `700 ${Math.round(h * 0.13)}px Plex`; x.textAlign = 'center'; x.fillText(title, w / 2, h * 0.22);
    for (let i = 0; i < 4; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.12, h * (0.36 + i * 0.12), w * (0.76 - (i % 2) * 0.14), h * 0.035); } x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.07)}px Plex`; x.fillText('SAMPLE', w / 2, h * 0.93); };
  const stuck = ['PLAN APPROVAL', 'HOME LOAN'].map((s, i) => { const c = unfoldSheet({ w: 1.5, h: 0.95, angle: 0, base: 0.3, px: 220, draw: stuckDraw(s) }); c.position.set(P.conv - 1.0 + i * 2.0, 0, 2.6); root.add(c); return c; });

  // ===== C · master plan: a printed sheet, zones pop up from it =====
  const planBase = printPlane(4.8, 3.3, (x, w, h) => { x.fillStyle = 'rgba(251,250,247,0.94)'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.6); x.lineWidth = 4; x.strokeRect(6, 6, w - 12, h - 12);
    x.strokeStyle = ink(0.08); x.lineWidth = 1.5; for (let i = 1; i < 16; i++) { x.beginPath(); x.moveTo((w * i) / 16, 0); x.lineTo((w * i) / 16, h); x.stroke(); } for (let i = 1; i < 11; i++) { x.beginPath(); x.moveTo(0, (h * i) / 11); x.lineTo(w, (h * i) / 11); x.stroke(); }
    x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.05)}px Plex`; x.fillText('MASTER PLAN · SAMPLE', w * 0.04, h * 0.07); foot(x, w, h); }, { px: 120, y: 0.004 });
  const PZ = -2.4; planBase.material.polygonOffsetFactor = -1; planBase.material.polygonOffsetUnits = -1; planBase.position.set(P.plan, 0.004, PZ); planBase.material.opacity = 0; root.add(planBase);
  const plan = new THREE.Group(); plan.position.set(P.plan, 0, PZ); root.add(plan);
  const zb = (x0, x1, z0, z1, mat, h = 0.05) => { const b = span(x0, x1, 0.03, 0.03 + h, z0, z1, mat, 0.01); plan.add(b); return b; };
  const R1 = zb(-2.1, -0.35, -1.25, -0.15, sandMat), R2 = zb(-2.1, -0.35, 0.25, 1.3, sandMat), R3 = zb(0.15, 1.0, 0.25, 1.3, sandMat), COMM = zb(0.15, 1.0, -1.25, -0.15, commMat);
  const PARK = zb(1.4, 2.15, -1.25, 1.3, MAT.grass, 0.06);
  const zones = [R1, COMM, R2, R3];
  const roads = [zb(-2.25, 2.25, -0.08, 0.18, MAT.concrete, 0.025), zb(-0.27, 0.07, -1.4, 1.42, MAT.concrete, 0.026), zb(1.08, 1.32, -1.4, 1.42, MAT.concrete, 0.027)];
  const r1Mats = R1.material; const plotA = block(0.42, 0.06, 0.32, markMat, { r: 0.01, at: V(-1.25, 0.11, -0.7) }); plan.add(plotA);
  const plotB = block(0.42, 0.06, 0.32, markMat, { r: 0.01, at: V(-1.25, 0.11, 0.78) }); plan.add(plotB);
  const future = new THREE.Group(); for (let i = 0; i < 6; i++) { const z0 = 0.25 + i * 0.18; future.add(printLine(-1.25, z0, -1.25, z0 + 0.1, 0.07, PAL.red, 0.999, 0.15)); }
  future.add(printLine(-1.4, 0.25, -1.4, 1.3, 0.02, PAL.red, 0.999, 0.15), printLine(-1.1, 0.25, -1.1, 1.3, 0.02, PAL.red, 0.999, 0.15)); plan.add(future);

  // ===== D · approved layout plan + the real plot + ghost outline =====
  const LC = { x0: 0.06, x1: 0.72, cw: 0.132, rA: [0.2, 0.46], road: [0.47, 0.56], rB: [0.57, 0.83] }, HL = { col: 2, row: 'B' };
  const layDraw = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.9); x.font = `700 ${Math.round(h * 0.065)}px Plex`; x.fillText('APPROVED LAYOUT PLAN · SAMPLE', w * 0.06, h * 0.12);
    x.fillStyle = 'rgba(160,156,150,0.55)'; x.fillRect(w * LC.x0, h * LC.road[0], w * (LC.x1 - LC.x0), h * (LC.road[1] - LC.road[0])); x.fillRect(w * 0.725, h * 0.2, w * 0.02, h * 0.63);
    x.strokeStyle = 'rgba(79,163,214,0.95)'; x.lineWidth = h * 0.008; x.setLineDash([h * 0.02, h * 0.012]); [LC.road[0] - 0.006, LC.road[1] + 0.006].forEach((y) => { x.beginPath(); x.moveTo(w * LC.x0, h * y); x.lineTo(w * LC.x1, h * y); x.stroke(); }); x.setLineDash([]);
    x.strokeStyle = ink(0.75); x.lineWidth = h * 0.006; x.font = `600 ${Math.round(h * 0.032)}px Plex`; x.textAlign = 'center';
    for (const [y0, y1] of [LC.rA, LC.rB]) for (let i = 0; i < 5; i++) { const xa = w * (LC.x0 + i * LC.cw); x.strokeRect(xa, h * y0, w * LC.cw, h * (y1 - y0)); x.fillStyle = ink(0.6); x.fillText('PLOT __', xa + (w * LC.cw) / 2, h * (y0 + y1) / 2 + h * 0.012); }
    x.fillStyle = 'rgba(119,169,87,0.8)'; x.fillRect(w * 0.76, h * 0.2, w * 0.18, h * 0.34); x.strokeRect(w * 0.76, h * 0.58, w * 0.18, h * 0.25);
    x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.03)}px Plex`; x.fillText('OPEN SPACE', w * 0.85, h * 0.38); x.fillText('CIVIC SITE', w * 0.85, h * 0.715); x.textAlign = 'left'; foot(x, w, h); };
  const lay = unfoldSheet({ w: 2.3, h: 1.75, angle: 0, base: 0.4, px: 300, draw: layDraw }); lay.position.set(P.lay, 0, -2.75); root.add(lay);
  const hlU = LC.x0 + (HL.col + 0.5) * LC.cw, hlV = 1 - (LC.rB[0] + LC.rB[1]) / 2;
  const real = new THREE.Group(); real.position.set(P.lay, 0, -1.4); root.add(real);
  const RW = 1.2, RD = 0.78;
  real.add(span(-RW / 2, RW / 2, 0, 0.12, -RD / 2, RD / 2, MAT.soilSide, 0.02), span(-RW / 2 + 0.06, RW / 2 - 0.06, 0.12, 0.155, -RD / 2 + 0.06, RD / 2 - 0.06, MAT.grass, 0.015));
  const realPegs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const p = block(0.06, 0.34, 0.06, timberMat, { r: 0.01, at: V(a * (RW / 2 - 0.08), 0.32, b * (RD / 2 - 0.08)) }); real.add(p); return p; });
  const realRoad = span(-1.4, 1.4, 0, 0.035, RD / 2 + 0.1, RD / 2 + 0.36, MAT.concrete, 0.01); real.add(realRoad);
  const ghostMat = new THREE.MeshBasicMaterial({ color: PP.label, transparent: true, opacity: 0 });
  const ghost = new THREE.Group(); [[RW + 0.06, 0.03, 0, -RD / 2 - 0.03], [RW + 0.06, 0.03, 0, RD / 2 + 0.03], [0.03, RD + 0.06, -RW / 2 - 0.03, 0], [0.03, RD + 0.06, RW / 2 + 0.03, 0]].forEach(([w, d, x, z]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), ghostMat); m.position.set(x, 0, z); ghost.add(m); }); real.add(ghost);

  // ===== E · broker speech cards =====
  const bubble = (l1, l2) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.7); x.lineWidth = h * 0.025; x.beginPath(); x.roundRect(w * 0.05, h * 0.08, w * 0.9, h * 0.62, h * 0.12); x.stroke();
    x.beginPath(); x.moveTo(w * 0.18, h * 0.7); x.lineTo(w * 0.14, h * 0.9); x.lineTo(w * 0.32, h * 0.7); x.stroke();
    x.fillStyle = ink(0.9); x.font = `700 ${Math.round(h * 0.15)}px Plex`; x.textAlign = 'center'; x.fillText(l1, w / 2, h * 0.34); x.fillText(l2, w / 2, h * 0.55); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.07)}px Plex`; x.fillText('“…”', w * 0.85, h * 0.92); };
  const bub = [['"CONVERSION WILL', 'COME LATER"'], ['"EVERYONE HERE', 'BUILT WITHOUT IT"']].map(([a, b], i) => { const s = unfoldSheet({ w: 2.2, h: 1.1, angle: 0, base: 0.3, px: 240, draw: bubble(a, b) }); s.position.set(P.plan + 0.9 + i * 2.6, 0, 2.6); root.add(s); return s; });

  // ---------- cue times ----------
  const tPaper = at('S07_6', 'paperwork'), tAg = at('S07_10', 'agricultural');
  const tConv = at('S07_11', 'conversion'), tChange = at('S07_12', 'changes'), tStuck = at('S07_13', 'stuck'), tSeller = at('S07_14', 'seller');
  const tField = [at('S07_15', 'survey'), at('S07_15', 'area'), at('S07_15', "owner's")], tDocs = at('S07_15', 'documents');
  const tMP = at('S07_16', 'master'), tZones = at('S07_17', 'zones'), tRoads = at('S07_17', 'roads'), tOpen = at('S07_17', 'open');
  const tRes = at('S07_18', 'residential'), tFut = at('S07_18', 'road'), tPark = at('S07_18', 'park'), tAuth = at('S07_19', 'authority');
  const tLay = at('S07_20', 'layout'), tApp = at('S07_21', 'approved'), tLeg = [at('S07_22', 'roads'), at('S07_22', 'drains'), at('S07_22', 'open'), at('S07_22', 'civic')];
  const tFind = at('S07_23', 'find'), tGround = at('S07_24', 'ground'), tSame = [at('S07_25'), at('S07_26'), at('S07_27')];
  const tB1 = at('S07_28', 'conversion'), tB2 = at('S07_28', 'everyone'), tSlow = at('S07_28', 'slow'), tMore = at('S07_29', 'more');
  const tAdv = at('S07_32', 'advocate'), tAllowed = at('S07_33', 'allowed');

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9, done = t >= to;
    // A · use cards pop up one per word
    cards.forEach((c, i) => { const t0 = at(...useWord[i]); grow(c, prog(tt, t0 - 0.15, 0.35)); setAngle(c, 80 * ease(prog(tt, t0, 0.75))); });
    houseTab.visible = on && !done && t >= tPaper && t < at('S07_7');
    // the plot: body on "plot", pegs + road on S07_9
    plot.visible = on && t >= at('S07_8', 'plot') - 0.05; pop(pBody, tt, at('S07_8', 'plot'), 0.5, 0.7);
    pegs.forEach((p, i) => pop(p, tt, at('S07_9', 'pegs') + i * 0.08, 0.45, 0.6)); { const u = ease(prog(tt, at('S07_9', 'road'), 0.6)); road.visible = u > 0.01; road.scale.set(Math.max(0.001, u), 1, 1); }
    { const a = ease(prog(tt, tAg - 0.1, 0.7)); op(farmTile, a * 0.95); op(farmTxt, a); }
    // B · conversion order
    grow(conv, prog(tt, tConv - 0.3, 0.35)); setAngle(conv, 82 * ease(prog(tt, tConv, 0.9)));
    convTab.material = t < at('S07_13') ? M.orange : calm;   // calm once 'stuck' takes the headline orange
    op(change, ease(prog(tt, tChange, 0.7)) * 0.95);
    stuck.forEach((c, i) => { const t0 = at('S07_13', i ? 'loans' : 'plan'); const out = done ? 1 : ease(prog(t, at('S07_14') - 0.1, 0.45)); c.visible = on && t >= t0 - 0.2 && out < 0.999;
      if (!c.visible) return; c.scale.setScalar(Math.max(0.001, easeOut(prog(t, t0 - 0.2, 0.35)) * (1 - out))); setAngle(c, 34 * easeOut(prog(t, t0, 0.5)) - 3 * Math.sin(Math.PI * prog(t, t0 + 0.5, 0.4))); });
    docs.forEach((d, i) => { const t0 = tDocs - 0.5 + i * 0.12; grow(d, prog(tt, t0, 0.35)); setAngle(d, 72 * ease(prog(tt, t0 + 0.1, 0.7))); });
    // C · master plan
    op(planBase, ease(prog(tt, tMP, 0.7)));
    zones.forEach((z, i) => { const u = prog(tt, tZones - 0.1 + i * 0.12, 0.5); z.visible = u > 0; z.scale.set(1, Math.max(0.001, easeOut(u)), 1); z.position.y = 0; });
    roads.forEach((r, i) => { const u = prog(tt, tRoads - 0.1 + i * 0.1, 0.45); r.visible = u > 0; r.scale.set(1, Math.max(0.001, easeOut(u)), 1); });
    { const u = prog(tt, tOpen - 0.1, 0.5); PARK.visible = u > 0; PARK.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    R1.material = t >= tRes && t < tAuth ? M.orange : r1Mats;
    pop(plotA, tt, tRes + 0.15, 0.45, 0.5); pop(plotB, tt, tFut - 0.25, 0.45, 0.5);
    { const a = done ? 0 : vis(tt, tFut, tLay, 0.4, 0.4); future.visible = a > 0.01; future.children.forEach((m) => (m.material.opacity = a)); }
    // D · layout plan + ghost
    grow(lay, prog(tt, tLay - 0.3, 0.35)); setAngle(lay, 80 * ease(prog(tt, tApp - 0.2, 0.9)));
    real.visible = on && t >= tLay - 0.2; real.children[0].visible = real.children[1].visible = true;
    { const u = ease(prog(tt, tGround - 0.6, 1.1)); const a = done ? 0 : vis(tt, tGround - 0.6, tB1, 0.3, 0.5); ghostMat.opacity = 0.95 * a; ghost.visible = a > 0.01; ghost.position.y = lerp(1.9, 0.2, u); ghost.scale.setScalar(lerp(0.85, 1, u)); }
    // E · broker cards: pop up red, fold flat on "check more"
    bub.forEach((s, i) => { const t0 = i ? tB2 : tB1; const down = ease(prog(t, tMore - 0.2, 0.8)); s.visible = on && !done && t >= t0 - 0.2 && ease(prog(t, tMore + 0.6, 0.5)) < 0.999;
      if (!s.visible) return; grow(s, prog(t, t0 - 0.2, 0.35) * (1 - ease(prog(t, tMore + 0.6, 0.5)))); setAngle(s, 78 * ease(prog(t, t0, 0.7)) * (1 - down)); });
  }

  // ---------- 2D ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    // A · uses
    { const a = vis(t, tPaper + 0.2, at('S07_7'), 0.3, 0.35); if (a > 0) L(sheetPoint(cards[1], 0.5, 1.05, 0.02), { dx: 50, dy: -90 }, 'A HOUSE GOES HERE', { side: 1, sub: 'ONLY WHERE THE PAPERWORK ALLOWS' }, a); }
    L(V(X + P.use + 1.1, 0.6, -1.55 - 0.42), { dx: 120, dy: -120 }, 'PEGS + A ROAD', { side: 1, sub: 'LOOKS LIKE A PLOT' }, vis(t, at('S07_9', 'road') + 0.3, tAg, 0.3, 0.3));
    { const a = vis(t, tAg + 0.3, tConv, 0.3, 0.35); L(V(X + P.use - 0.6, 0.02, -0.75), { dx: 300, dy: -30 }, 'STILL AGRICULTURAL ON PAPER', { side: 1, color: COL.red }, a);
      if (a > 0) { const q = env.proj(V(X + P.use, 0.2, -1.55)); env.cross(q[0], q[1], 22, a * ease(prog(t, tAg + 0.2, 0.4)), COL.red, 5); } }
    // B · conversion order
    L(sheetPoint(conv, 0.85, 1.0, 0.02), { dx: 70, dy: -70 }, 'CONVERSION ORDER', { side: 1, sub: 'CHANGES THE PERMITTED USE' }, vis(t, tConv + 0.6, tStuck - 0.3, 0.3, 0.35));
    stuck.forEach((c, i) => { const t0 = at('S07_13', i ? 'loans' : 'plan'); const a = vis(t, t0 + 0.5, at('S07_14'), 0.3, 0.3); if (a <= 0) return;
      const q = env.proj(sheetPoint(c, 0.5, 0.9, 0.03)); env.chip('STUCK', q[0], q[1] - 40, { kind: 'red', a, align: 'center', size: 20 }); });
    { const a = vis(t, tSeller + 0.1, tField[0], 0.3, 0.3); if (a > 0) L(sheetPoint(conv, 0.85, 1.0, 0.02), { dx: 70, dy: -70 }, 'ASK THE SELLER · READ IT', { side: 1 }, a); }
    tField.forEach((t0, i) => { const a = vis(t, t0, tMP, 0.25, 0.4); if (a <= 0) return; const q = env.proj(sheetPoint(conv, 0.86, FIELD_V[i], 0.03)); env.ring(q, t, t0, COL.teal, 8, 50); env.tick(q[0], q[1], 16, ease(prog(t, t0, 0.45)) * a, COL.teal, 4); });
    { const a = vis(t, tDocs + 0.1, tMP, 0.35, 0.4); if (a > 0) { docs.forEach((d, j) => { const q0 = env.proj(sheetPoint(d, 0.95, 0.6, 0.03)); for (let i = 0; i < 3; i++) { const q1 = env.proj(sheetPoint(conv, 0.06, FIELD_V[i], 0.03));
        ctx.save(); ctx.globalAlpha *= a * 0.85; ctx.strokeStyle = COL.teal; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke(); ctx.restore(); } });
      L(sheetPoint(docs[0], 0.5, 1.0, 0.02), { dx: -40, dy: -90 }, 'MATCHES YOUR OTHER PAPERS', { side: -1, color: COL.teal }, a); } }
    // C · master plan
    const PW = (x, y, z) => V(X + P.plan + x, y, PZ + z);
    L(PW(-1.6, 0.1, -0.7), { dx: -70, dy: -110 }, 'ZONES', { side: -1 }, vis(t, tZones + 0.3, tRes, 0.3, 0.3));
    L(PW(0.6, 0.06, 0.05), { dx: 40, dy: -150 }, 'ROADS', { side: 1 }, vis(t, tRoads + 0.3, tRes, 0.3, 0.3));
    L(PW(1.8, 0.1, -0.6), { dx: 80, dy: -90 }, 'OPEN SPACE', { side: 1 }, vis(t, tOpen + 0.3, tRes, 0.3, 0.3));
    L(PW(-1.25, 0.12, -0.7), { dx: -80, dy: -110 }, 'RESIDENTIAL ZONE', { side: -1 }, vis(t, tRes + 0.4, tLay, 0.3, 0.35));
    L(PW(-1.25, 0.12, 0.78), { dx: -90, dy: 90 }, 'MARKED FOR A FUTURE ROAD', { side: -1, color: COL.red }, vis(t, tFut + 0.3, tLay, 0.3, 0.35));
    { const q = env.proj(PW(1.78, 0.1, 0.0)); env.ring(q, t, tPark, COL.label, 10, 90); L(PW(1.78, 0.1, 0.6), { dx: 90, dy: 60 }, 'OR A PARK', { side: 1 }, vis(t, tPark + 0.2, tLay, 0.3, 0.35)); }
    L(PW(2.0, 0.1, -1.4), { dx: 60, dy: -120 }, 'CHECK: LOCAL PLANNING AUTHORITY', { side: 1, color: COL.teal, sub: 'YOUR ARCHITECT OR ADVOCATE' }, vis(t, at('S07_19') + 0.4, tLay, 0.3, 0.35));
    // D · layout
    { const pts = [[0.3, 1 - 0.515, 'ROADS'], [0.55, 1 - LC.road[1] - 0.01, 'DRAINS'], [0.85, 1 - 0.3, 'OPEN SPACES'], [0.85, 1 - 0.75, 'CIVIC SITES']];
      pts.forEach(([u, v, s], i) => L(sheetPoint(lay, u, v, 0.02), { dx: i < 2 ? -110 + i * 40 : 120, dy: i % 2 ? 80 : -110 }, s, { side: i < 2 ? -1 : 1, num: i + 1 }, vis(t, tLeg[i] + 0.2, tFind, 0.3, 0.35))); }
    { const a = vis(t, tFind, tB1, 0.3, 0.4); if (a > 0) { const c0 = env.proj(sheetPoint(lay, hlU - LC.cw / 2, 1 - LC.rB[0], 0.03)), c1 = env.proj(sheetPoint(lay, hlU + LC.cw / 2, 1 - LC.rB[1], 0.03));
      const k = ease(prog(t, tFind, 0.5)); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.orange; ctx.lineWidth = 5; const cx = (c0[0] + c1[0]) / 2, cy = (c0[1] + c1[1]) / 2, w = Math.abs(c1[0] - c0[0]) * lerp(1.8, 1.1, k), h = Math.abs(c1[1] - c0[1]) * lerp(1.8, 1.1, k);
      ctx.strokeRect(cx - w / 2, cy - h / 2, w, h); ctx.restore(); L([cx - w / 2, cy], { dx: -230, dy: 40 }, 'YOUR PLOT NUMBER', { side: -1 }, a * ease(prog(t, tFind + 0.4, 0.3))); } }
    L(V(X + P.lay - RW / 2, 0.3, -1.4 - RD / 2), { dx: -90, dy: -110 }, 'PLAN = GROUND', { side: -1, sub: 'THE PLOT ON THE PLAN, ON THE PLOT' }, vis(t, tGround + 0.5, tSame[0], 0.3, 0.3));
    ['SAME SIZE', 'SAME SHAPE', 'SAME ROAD'].forEach((s, i) => { const a = vis(t, tSame[i], tB1, 0.25, 0.4); if (a <= 0) return; const x = 1240, y = 300 + i * 52; env.tick(x - 26, y, 13, ease(prog(t, tSame[i], 0.4)) * a, COL.teal, 4); env.chip(s, x, y, { kind: 'teal', a, size: 20 }); });
    // E · brokers (red), then "check more"
    bub.forEach((s, i) => { const t0 = i ? tB2 : tB1; L(sheetPoint(s, 0.9, 0.75, 0.03), { dx: 60, dy: -80 - i * 30 }, i ? 'NOT A REASON TO SKIP' : 'A PROMISE, NOT A PAPER', { side: 1, color: COL.red }, vis(t, t0 + 0.5, tMore, 0.3, 0.3)); });
    { const a = vis(t, tSlow, at('S07_30'), 0.3, 0.4); env.chip('SLOW DOWN · CHECK MORE', 1180, 240, { kind: 'teal', a, size: 20 }); }
    // F · rules change, advocate, bridge
    { const a = vis(t, at('S07_30') + 0.2, at('S07_33'), 0.3, 0.4); env.chip('THIS PLOT · TODAY', 1180, 300, { kind: 'label', a: a * ease(prog(t, at('S07_31', 'specific'), 0.4)), size: 20 }); }
    L(sheetPoint(conv, 0.5, 1.0, 0.02), { dx: 60, dy: -110 }, 'CONFIRM WITH AN ADVOCATE', { side: 1, color: COL.teal, sub: 'BEFORE YOU PAY' }, vis(t, tAdv - 0.2, at('S07_33'), 0.3, 0.4));
    { const a = vis(t, tAllowed, to + 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(V(X + P.lay, 0.5, -1.4)); env.tick(q[0], q[1] - 30, 20, ease(prog(t, tAllowed, 0.45)) * a, COL.teal, 5);
      L(V(X + P.lay + RW / 2, 0.3, -1.4), { dx: 90, dy: -100 }, 'HOUSE ALLOWED ON PAPER', { side: 1, color: COL.teal, sub: 'NEXT: THE GROUND ITSELF' }, a); } }
  }

  return {
    from, to, update, draw,
    verbs: ['UNFOLD', 'SNAP', 'PRINT'],
    keys: [
      K(from, n, { dx: P.use + 0.2, fy: 0.6, fz: -2.2, yaw: -27, pitch: 27, dist: 20, tx: 1170, ty: 600 }),
      K(at('S07_5') + 0.6, n, { dx: P.use + 0.2, fy: 0.6, fz: -2.2, yaw: -27, pitch: 26.5, dist: 19, tx: 1170, ty: 600 }),
      K(at('S07_7'), n, { dx: P.use, fy: 0.5, fz: -1.6, yaw: -28, pitch: 28, dist: 17.5, tx: 1170, ty: 610 }),
      K(tAg + 0.5, n, { dx: P.use, fy: 0.4, fz: -1.4, yaw: -28, pitch: 31, dist: 16.5, tx: 1170, ty: 610 }),
      K(at('S07_11'), n, { dx: P.conv - 0.6, fy: 0.9, fz: -2.0, yaw: -26, pitch: 25, dist: 18, tx: 1170, ty: 600 }),
      K(at('S07_13'), n, { dx: P.conv - 0.4, fy: 0.6, fz: -0.2, yaw: -24, pitch: 30, dist: 21, tx: 1180, ty: 580 }),
      K(at('S07_14') + 0.6, n, { dx: P.conv - 0.9, fy: 1.0, fz: -2.2, yaw: -24, pitch: 22, dist: 14.5, tx: 1180, ty: 600 }),
      K(at('S07_15') + 2.2, n, { dx: P.conv - 1.2, fy: 1.0, fz: -2.2, yaw: -22, pitch: 24, dist: 15, tx: 1180, ty: 600 }),
      K(at('S07_16'), n, { dx: P.plan, fy: 0.0, fz: PZ + 0.2, yaw: -20, pitch: 46, dist: 17.5, tx: 1180, ty: 600 }),
      K(tRes, n, { dx: P.plan - 0.3, fy: 0.0, fz: PZ + 0.3, yaw: -20, pitch: 47, dist: 16, tx: 1180, ty: 600 }),
      K(at('S07_19') + 1.5, n, { dx: P.plan - 0.2, fy: 0.0, fz: PZ + 0.3, yaw: -20, pitch: 46, dist: 16.5, tx: 1180, ty: 600 }),
      K(at('S07_20'), n, { dx: P.lay, fy: 0.8, fz: -2.2, yaw: -26, pitch: 27, dist: 16.5, tx: 1170, ty: 600 }),
      K(tFind, n, { dx: P.lay - 0.2, fy: 0.9, fz: -2.5, yaw: -24, pitch: 23, dist: 13.5, tx: 1170, ty: 600 }),
      K(tGround - 0.3, n, { dx: P.lay, fy: 0.5, fz: -1.8, yaw: -24, pitch: 33, dist: 15, tx: 1170, ty: 620 }),
      K(at('S07_27') + 0.6, n, { dx: P.lay, fy: 0.5, fz: -1.8, yaw: -24, pitch: 34, dist: 14.5, tx: 1170, ty: 620 }),
      K(at('S07_28'), n, { dx: P.plan + 2.2, fy: 0.6, fz: 1.4, yaw: -22, pitch: 28, dist: 19, tx: 1180, ty: 600 }),
      K(at('S07_29') + 1.2, n, { dx: P.plan + 2.2, fy: 0.6, fz: 1.4, yaw: -22, pitch: 28.5, dist: 18.5, tx: 1180, ty: 600 }),
      K(at('S07_30') + 0.4, n, { dx: 0.4, fy: 0.6, fz: -1.0, yaw: -20, pitch: 33, dist: 38, tx: 1200, ty: 600 }),
      K(at('S07_32') + 0.8, n, { dx: 0.4, fy: 0.6, fz: -1.0, yaw: -20, pitch: 32.5, dist: 36.5, tx: 1200, ty: 600 }),
      K(at('S07_33'), n, { dx: P.lay, fy: 0.5, fz: -1.6, yaw: -27, pitch: 28, dist: 17, tx: 1170, ty: 610 }),
      K(tl.end('S07_33') + 0.4, n, { dx: P.lay + 0.3, fy: 0.5, fz: -1.6, yaw: -27, pitch: 27.5, dist: 16.5, tx: 1170, ty: 610 }),
    ],
    heads: [
      [from, 'Every plot has a *use*.', 'Farming, housing, commercial, industrial — on paper.'],
      [tPaper - 0.2, 'Houses only where *allowed*.', 'A house can generally be built only where the paperwork allows it.'],
      [at('S07_7'), 'Looks like a *plot*.', 'Pegs and a road. But on paper, it may still be agricultural land.'],
      [at('S07_11'), 'The *conversion* order.', 'An official order that changes the permitted use.'],
      [at('S07_13'), 'Without it, things *stick*.', 'Plan approval and home loans can get stuck.'],
      [at('S07_14'), 'Read it *carefully*.', 'Survey number, area and owner\u2019s name must match your other documents.'],
      [at('S07_16'), 'Then the master *plan*.', 'Zones, roads and open spaces.'],
      [tRes - 0.2, 'Check the *zone*.', 'Residential zone, or a future road, or a park?'],
      [at('S07_20'), 'Is the layout *approved*?', 'Checked for roads, drains, open spaces and civic sites.'],
      [tFind - 0.2, 'Find your *plot*.', 'The plot on the ground should match the plot on the plan.'],
      [at('S07_28'), 'Promises? *Slow* down.', 'Those are reasons to check more, not less.'],
      [at('S07_30'), 'Rules and procedures *change*.', 'Check the current position for this specific plot.'],
      [at('S07_33'), 'Now, the *ground* itself.'],
    ],
    figs: [
      [from, 'Station 07 · permitted use on paper · not to scale'],
      [at('S07_11'), 'Conversion order · sample, blank fields'],
      [at('S07_16'), 'Master plan · sample zones, not a real town'],
      [at('S07_20'), 'Approved layout plan · sample · plan vs ground'],
      [at('S07_28'), 'Promises are not papers'],
      [at('S07_30'), 'Check this plot, today, with an advocate'],
    ],
    notes: [
      [tConv + 0.4, at('S07_16'), '[CONFIRM THE ORDER\u2019S NAME AND ISSUING AUTHORITY WITH AN ADVOCATE]'],
      [tStuck, at('S07_14') + 0.4, '[EFFECT ON APPROVAL AND LOANS: ASK YOUR ADVOCATE / BANK]'],
      [tMP + 0.4, at('S07_20'), '[CHECK ZONING WITH YOUR LOCAL PLANNING AUTHORITY]'],
      [tApp + 0.3, at('S07_28'), '[WHO APPROVES LAYOUTS: CONFIRM WITH THE PLANNING AUTHORITY]'],
      [at('S07_30') + 0.3, to, '[CONFIRM WITH AN ADVOCATE BEFORE YOU PAY]'],
    ],
    words: ['agricultural', 'conversion', 'master', 'approved', 'layout', 'advocate'],
  };
}
