// S30 · Act 2 recap: engineer vs supervisor — lead verb PRINT (Swiss data: role panels, three questions and the Act 2 checklist printed
// flat on the table, the camera tilts down to read), support SNAP (the structure recap) + UNFOLD (papers and the record).
// Script: scripts/M01/part_6.md § S30 (checklist lines cross-checked against part_4.md S16–S20 and part_5.md / part_6.md S21–S29).
// Station 30 sits at env.X; all coordinates are station-local on `root`.
// Beats (on the narrator's word via env.tl):
//   S30_1      "from the contract to the walls": papers and materials snap in behind the track, then the whole structure snaps up in build
//              order (footings, plinth + DPC, columns, slab, walls, lintel band, sunshades, stair, upper storey, roof slab)
//   S30_2–3    "who was actually checking?": orange ring + callout on the finished shell
//   S30_4–5    two role panels PRINT in front of the track: ENGINEER = SUPERVISOR? … "they don't": an orange slash makes it ≠
//   S30_6      engineer rows print on their words: designs · drawings · inspects key stages (footings · steel before every pour ·
//              design changes) + a sparse "on site" strip (key stages only, no numbers)
//   S30_7–8    supervisor rows: on site more often (dense strip) · daily work · materials (callout on the pile) · labour · curing · workmanship
//   S30_9–10   bracket "one person may do both" → turns orange: "know who does what"
//   S30_11–15  three questions print on a third panel, each lights orange as asked · "get the answers in writing" (teal)
//   S30_16–30  the Act 2 checklist prints in two columns (S16–S20 contract and money · S21–S29 foundation, frame and walls); an orange
//              cursor rides to each line as it is read, the line ticks teal at its end and the matching stage on the model (papers,
//              materials, site shed + tank, footings, steel, slab, plinth + DPC, columns, roof slab, curing water, walls, lintels/sunshades/
//              stair) glows teal while it is read
//   S30_31     every line ticked · S30_32–33 the record: photo sheet + sign-off sheet UNFOLD next to the papers, "YOUR RECORD" (orange)
//   S30_34–35  "the structure is up": push in on the shell; faint blue pipe + conduit lines appear inside the walls (Act 3 teaser)
// After `to` the station keeps the finished shell, papers, record sheets and the ticked checklist; panels, cursor, orange and callouts go.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, FONT } = env;
  const { span, block, storey, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), bagMat = std('#C9C2B4', 0.95), dpcMat = std('#3B3E44', 0.7);
  const tankMat = std('#3F5D78', 0.6), roofSheet = std('#9AA3AB', 0.5, { metalness: 0.3 });
  const tealMat = std(COL.teal, 0.55, { emissive: COL.teal, emissiveIntensity: 0.28 });
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.32, transparent: true, opacity: 0.0 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const pop = (o, t, t0, dur = 0.45, drop = 0.7) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const meshes = (list) => { const a = []; list.forEach((g) => g.traverse((o) => { if (o.isMesh) { o.userData.orig = o.material; a.push(o); } })); return a; };
  // printed text on the table, left-aligned at (x, z) (or centred), shrunk to fit maxW
  const ptxt = (s, size, color, x, z, { align = 'left', spacing = 0.04, weight = 600, font = FONT.mono, maxW = 0, y = 0.006, parent = root } = {}) => {
    const p = printText(s, { size, weight, align, spacing, color, font }); const k = maxW && p.userData.w > maxW ? maxW / p.userData.w : 1; p.scale.setScalar(k);
    p.position.set(align === 'left' ? x + (p.userData.w * k) / 2 : x, y, z); p.renderOrder = 3; parent.add(p); return p; };
  const pline = (x0, z0, x1, z1, w, color, parent = root, y = 0.005) => { const l = printLine(x0, z0, x1, z1, w, color, 0.999, y); parent.add(l); return l; };
  const grp = (parent = root) => { const g = new THREE.Group(); parent.add(g); return g; };

  // ---------- times ----------
  const tL = (i) => at('S30_' + i);
  const tContract = at('S30_1', 'contract'), tWalls = at('S30_1', 'walls'), tCheck = at('S30_3', 'checking');
  const tEng = at('S30_4', 'engineer'), tSup = at('S30_4', 'supervisor'), tSame = at('S30_4', 'same'), tDont = tL(5);
  const tE = [at('S30_6', 'designs'), at('S30_6', 'drawings'), at('S30_6', 'inspect'), at('S30_6', 'footings'), at('S30_6', 'steel'), at('S30_6', 'changes')];
  const tS = [at('S30_7', 'often'), at('S30_8', 'daily'), at('S30_8', 'materials'), at('S30_8', 'labour'), at('S30_8', 'curing'), at('S30_8', 'workmanship')];
  const tBoth = at('S30_9', 'both'), tResp = at('S30_10', 'responsible'), tQ0 = at('S30_11', 'three'), tQ = [tL(12), tL(13), tL(14)], tWrite = at('S30_15', 'writing');
  const tList = at('S30_16', 'checklist');
  const tRow = Array.from({ length: 14 }, (_, i) => tL(17 + i)), tRowEnd = Array.from({ length: 14 }, (_, i) => tl.end('S30_' + (17 + i)));
  const tTick = tRowEnd.map((e) => e - 0.35);
  const tAll = tL(31), tPhotos = at('S30_32', 'photos'), tSign = at('S30_32', 'sign-offs'), tRecord = at('S30_33', 'record'), tUp = tL(34), tAct3 = tL(35);
  const tWires = at('S30_35', 'wires'), tPipes = at('S30_35', 'pipes');
  // build order for the snap recap (S30_1): spread from the line start to just after "walls"
  const b0 = tL(1) + 0.25, b1 = Math.max(b0 + 2.4, tWalls + 0.6), bs = (k) => lerp(b0, b1, k / 10);

  // ---------- behind the track: papers · materials + site · the structure ----------
  const ZB = -2.3;
  // papers (S16–S18) + record (S30_32): five sample sheets in a row, lying flat until their cue
  const sheetDraw = (title, kind) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.1, h * 0.14);
    if (kind === 'photos') { for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { x.fillStyle = ink(0.16); x.fillRect(w * (0.1 + c * 0.42), h * (0.22 + r * 0.22), w * 0.36, h * 0.17); x.strokeStyle = ink(0.4); x.lineWidth = 2; x.strokeRect(w * (0.1 + c * 0.42), h * (0.22 + r * 0.22), w * 0.36, h * 0.17); } }
    else if (kind === 'sign') { for (let i = 0; i < 7; i++) { x.strokeStyle = ink(0.6); x.lineWidth = 2; x.strokeRect(w * 0.1, h * (0.24 + i * 0.085), h * 0.045, h * 0.045); x.fillStyle = ink(0.2); x.fillRect(w * 0.26, h * (0.255 + i * 0.085), w * 0.36, h * 0.022); x.fillStyle = ink(0.32); x.fillRect(w * 0.7, h * (0.262 + i * 0.085), w * 0.2, h * 0.008); } }
    else { for (let i = 0; i < 9; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.24 + i * 0.065), w * (0.8 - (i % 3) * 0.12), h * 0.02); } }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.034)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.95); };
  const SHX = [-9.2, -8.2, -7.2, -6.2, -5.2];
  const sheets = [['CONTRACT', 'doc'], ['QUOTES', 'doc'], ['AGREEMENT', 'doc'], ['PHOTOS', 'photos'], ['SIGN-OFFS', 'sign']].map(([s, k], i) => {
    const sh = unfoldSheet({ w: 0.82, h: 1.12, angle: 0, base: 0.4, px: 220, draw: sheetDraw(s, k) }); sh.position.set(SHX[i], 0, ZB + 0.35); root.add(sh); return sh; });
  // materials (S19): cement bags, steel bundle (S22), brick stack · site (S20): a small store shed + a water tank
  const mats = grp(); mats.position.set(-3.5, 0, ZB - 0.2);
  const bags = grp(mats); [[0, 0, 0], [0, 0, 0.36], [0, 0.17, 0.18]].forEach(([x, y, z]) => bags.add(block(0.52, 0.16, 0.33, bagMat, { r: 0.05, at: V(x - 0.75, 0.08 + y, z - 0.18) })));
  const bars = grp(mats); for (let i = 0; i < 6; i++) bars.add(block(1.1, 0.035, 0.035, steelMat, { r: 0.006, at: V(0.25, 0.02 + (i % 2) * 0.035, -0.45 + i * 0.05) }));
  const bricks = grp(mats); for (let l = 0; l < 2; l++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) bricks.add(block(0.24, 0.1, 0.12, MAT.brick, { r: 0.008, at: V(0.0 + i * 0.26, 0.05 + l * 0.105, 0.2 + j * 0.14) }));
  const site = grp(); site.position.set(-1.25, 0, ZB - 0.35);
  site.add(span(-0.55, 0.55, 0, 0.82, -0.45, 0.45, timberMat, 0.02), span(-0.65, 0.65, 0.82, 0.87, -0.55, 0.55, roofSheet, 0.01), span(-0.2, 0.2, 0.02, 0.62, 0.455, 0.47, steelMat, 0.005));
  { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.78, 28), tankMat); tk.position.set(0.95, 0.39, 0.25); tk.castShadow = true; site.add(tk);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20), tankMat); lid.position.set(0.95, 0.81, 0.25); site.add(lid); }

  // the structure (house at HX): footings, plinth + DPC, columns, slab, brick walls, lintel band, sunshades, stair, upper storey, roof
  const HX = 5.2, HZ = -2.9;
  const hs = grp(); hs.position.set(HX, 0, HZ);
  hs.add(span(-2.7, 2.7, 0, 0.1, -2.0, 2.0, MAT.soilSide, 0.03), span(-2.62, 2.62, 0.1, 0.105, -1.92, 1.92, MAT.grass, 0.01));
  const CX = [-2.0, 0, 2.0], CZ = [-1.3, 1.3];
  const foot = [], colsG = [], colsU = [];
  CX.forEach((x) => CZ.forEach((z) => { foot.push(span(x - 0.35, x + 0.35, 0.105, 0.22, z - 0.35, z + 0.35, MAT.concrete, 0.02));
    colsG.push(span(x - 0.17, x + 0.17, 0.53, 2.1, z - 0.17, z + 0.17, MAT.concrete, 0.012)); colsU.push(span(x - 0.17, x + 0.17, 2.24, 3.7, z - 0.17, z + 0.17, MAT.concrete, 0.012)); }));
  foot.forEach((o) => hs.add(o)); colsG.forEach((o) => hs.add(o)); colsU.forEach((o) => hs.add(o));
  const plinth = span(-2.15, 2.15, 0.22, 0.5, -1.45, 1.45, MAT.plinthBase, 0.02); hs.add(plinth);
  const dpc = span(-2.17, 2.17, 0.5, 0.53, -1.47, 1.47, dpcMat, 0.005); hs.add(dpc);
  const OPEN_G = { front: [{ x0: -1.55, x1: -0.6, y0: 0.5, y1: 1.1 }, { x0: 0.45, x1: 1.05, y0: 0, y1: 1.1 }], back: [{ x0: 0.6, x1: 1.5, y0: 0.5, y1: 1.1 }],
    left: [{ x0: -0.35, x1: 0.35, y0: 0.5, y1: 1.1 }], right: [{ x0: -0.35, x1: 0.35, y0: 0.5, y1: 1.1 }] };
  const OPEN_U = { front: [{ x0: -1.55, x1: -0.6, y0: 0.45, y1: 1.05 }, { x0: 0.6, x1: 1.55, y0: 0.45, y1: 1.05 }], back: [{ x0: 0.6, x1: 1.5, y0: 0.45, y1: 1.05 }],
    left: [{ x0: -0.35, x1: 0.35, y0: 0.45, y1: 1.05 }], right: [] };
  const wallsG = storey(4.3, 2.9, 1.57, { t: 0.12, mat: MAT.brick, ...OPEN_G }); wallsG.position.y = 0.53; hs.add(wallsG);
  const slab1 = span(-2.3, 2.3, 2.1, 2.24, -1.6, 1.6, MAT.slab, 0.02); hs.add(slab1);
  const lintel = grp(hs); lintel.add(span(-2.19, 2.19, 1.63, 1.75, 1.45, 1.49, MAT.lintel, 0.008), span(-2.19, 2.19, 1.63, 1.75, -1.49, -1.45, MAT.lintel, 0.008),
    span(-2.19, -2.15, 1.63, 1.75, -1.45, 1.45, MAT.lintel, 0.008), span(2.15, 2.19, 1.63, 1.75, -1.45, 1.45, MAT.lintel, 0.008));
  const chajja = grp(hs); chajja.add(span(-1.72, -0.43, 1.69, 1.745, 1.49, 1.88, MAT.lintel, 0.008), span(0.3, 1.2, 1.69, 1.745, 1.49, 1.8, MAT.lintel, 0.008));
  const stair = grp(hs); for (let i = 0; i < 8; i++) stair.add(span(2.32, 2.95, 0.0, (i + 1) * 0.2625, 1.45 - (i + 1) * 0.36, 1.45 - i * 0.36, MAT.concrete, 0.008));
  const wallsU = storey(4.3, 2.9, 1.46, { t: 0.12, mat: MAT.aac, ...OPEN_U }); wallsU.position.y = 2.24; hs.add(wallsU);
  const roof = span(-2.3, 2.3, 3.7, 3.84, -1.6, 1.6, MAT.slab, 0.02); hs.add(roof);
  // curing (S27): water ponded in small bunded squares on the roof slab
  const cure = grp(hs); const pond = span(-2.18, 2.18, 3.845, 3.865, -1.48, 1.48, waterMat, 0.004); cure.add(pond);
  [-0.73, 0.73].forEach((x) => cure.add(span(x - 0.025, x + 0.025, 3.84, 3.885, -1.48, 1.48, MAT.mortar, 0.005)));
  cure.add(span(-2.18, 2.18, 3.84, 3.885, -0.025, 0.025, MAT.mortar, 0.005));
  [[-2.2, -2.16, -1.5, 1.5], [2.16, 2.2, -1.5, 1.5]].forEach(([a, b, c, d]) => cure.add(span(a, b, 3.84, 3.885, c, d, MAT.mortar, 0.005)));
  [[-2.2, 2.2, -1.5, -1.46], [-2.2, 2.2, 1.46, 1.5]].forEach(([a, b, c, d]) => cure.add(span(a, b, 3.84, 3.885, c, d, MAT.mortar, 0.005)));
  // Act 3 teaser: services traced on the outer faces (pipe = water blue, conduit = pale label blue), faint
  const zf = 1.45 + 0.012;
  const conduit = flowLine([V(-1.9, 0.75, zf), V(-1.9, 1.5, zf), V(-0.35, 1.52, zf), V(0.25, 1.52, zf), V(0.25, 0.9, zf)], { color: PP.label, width: 0.04, dash: 0.12, gap: 0.07, opacity: 0.999 }); hs.add(conduit);
  const conduitU = flowLine([V(-0.3, 2.5, zf), V(-0.3, 3.3, zf), V(1.9, 3.3, zf)], { color: PP.label, width: 0.04, dash: 0.12, gap: 0.07, opacity: 0.999 }); hs.add(conduitU);
  const pipe = flowLine([V(1.88, 3.6, zf), V(1.88, 0.62, zf), V(1.4, 0.58, zf)], { color: PP.water, width: 0.06, dash: 0.6, gap: 0.001, opacity: 0.999 }); hs.add(pipe);

  // build-order snap recap (S30_1)
  const build = [[foot, 0], [[plinth, dpc], 1], [colsG, 2], [[slab1], 3], [[wallsG], 4], [[lintel], 5], [[chajja], 5.6], [[stair], 6.2], [colsU, 7], [[wallsU], 8], [[roof], 9]];

  // ---------- stage highlights (teal while the checklist line is read) ----------
  const HL = [null, null, null, meshes([mats]), meshes([site]), meshes(foot), meshes([bars]), meshes([slab1]), meshes([plinth, dpc]), meshes([...colsG, ...colsU]),
    meshes([roof]), null, meshes([wallsG, wallsU]), meshes([lintel, chajja, stair])];
  // a point on each stage for the teal ring (station-local)
  const HP = [() => sheetPoint(sheets[0], 0.5, 0.8, 0.03), () => sheetPoint(sheets[1], 0.5, 0.8, 0.03), () => sheetPoint(sheets[2], 0.5, 0.8, 0.03), V(-3.5, 0.3, ZB - 0.2), V(-1.25, 0.9, ZB - 0.35),
    V(HX - 2.0, 0.2, HZ + 1.6), V(-3.25, 0.1, ZB - 0.35), V(HX, 2.2, HZ + 1.6), V(HX - 1.0, 0.45, HZ + 1.5), V(HX - 2.0, 1.4, HZ + 1.5), V(HX, 3.84, HZ + 1.6), V(HX, 3.9, HZ),
    V(HX - 1.2, 1.2, HZ + 1.46), V(HX - 1.1, 1.72, HZ + 1.8)];

  // ---------- front of the track: role panels (S30_4–10) ----------
  const PZ0 = 1.95, PZ1 = 7.15;
  const panelBg = (w, h) => printPlane(w, h, (x, W, H) => { x.fillStyle = 'rgba(143,179,218,0.07)'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(143,179,218,0.55)'; x.lineWidth = 3; x.strokeRect(2, 2, W - 4, H - 4); }, { px: 60, y: 0.0035 });
  const mkPanel = (x0, x1, head, sub, rows, strip) => {
    const P = { g: grp() };
    const bg = panelBg(x1 - x0, PZ1 - PZ0); bg.position.set((x0 + x1) / 2, 0.0035, (PZ0 + PZ1) / 2); P.g.add(bg); P.bg = bg;
    P.head = grp(P.g); ptxt(head, 0.46, PAL.ink, x0 + 0.3, PZ0 + 0.5, { parent: P.head, spacing: 0.08 }); ptxt(sub, 0.2, PP.label, x0 + 0.32, PZ0 + 0.98, { parent: P.head, spacing: 0.14, weight: 500 });
    P.head.add(printLine(x0 + 0.3, PZ0 + 1.25, x1 - 0.3, PZ0 + 1.25, 0.02, PP.label, 0.999, 0.005));
    P.rows = rows.map((s, i) => { const g = grp(P.g); ptxt(s, 0.25, PAL.ink, x0 + (s.startsWith('·') ? 0.6 : 0.32), PZ0 + 1.62 + i * 0.42, { parent: g, maxW: x1 - x0 - 0.8 }); return g; });
    // "on site" strip: a baseline and ticks (relative only, no numbers)
    const sz = PZ1 - 0.45; P.strip = grp(P.g); ptxt('ON SITE · ' + strip.label, 0.17, PP.label, x0 + 0.32, sz - 0.4, { parent: P.strip, spacing: 0.14, weight: 500 });
    P.strip.add(printLine(x0 + 0.3, sz, x1 - 0.3, sz, 0.02, PP.label, 0.999, 0.005));
    P.ticks = strip.at.map((f) => { const x = lerp(x0 + 0.4, x1 - 0.4, f); const l = printLine(x, sz - 0.17, x, sz + 0.17, 0.05, PAL.ink, 0.999, 0.006); P.g.add(l); return l; });
    return P; };
  const PE = mkPanel(-9.7, -4.45, 'ENGINEER', 'STRUCTURAL ENGINEER', ['Designs the structure', 'Prepares the drawings', 'Inspects key stages:', '· Footings', '· Steel before every pour', '· Design changes'],
    { label: 'KEY STAGES', at: [0.08, 0.3, 0.55, 0.83] });
  const PS = mkPanel(-3.55, 1.7, 'SUPERVISOR', 'SITE SUPERVISOR', ['On site more often', 'Daily work', 'Materials coming in', 'Labour', 'Curing', 'Workmanship'],
    { label: 'MORE OFTEN', at: Array.from({ length: 22 }, (_, i) => i / 21) });
  // = / ≠ between the panel heads
  const EQX = -4.0, EQZ = PZ0 + 0.5;
  const eq = grp(); eq.add(printLine(EQX - 0.22, EQZ - 0.09, EQX + 0.22, EQZ - 0.09, 0.05, PAL.ink, 0.999, 0.006), printLine(EQX - 0.22, EQZ + 0.09, EQX + 0.22, EQZ + 0.09, 0.05, PAL.ink, 0.999, 0.006));
  const slashO = grp(), slashC = grp(); slashO.add(printLine(EQX + 0.16, EQZ - 0.3, EQX - 0.16, EQZ + 0.3, 0.06, PP.orange, 0.999, 0.007)); slashC.add(printLine(EQX + 0.16, EQZ - 0.3, EQX - 0.16, EQZ + 0.3, 0.06, PAL.ink, 0.999, 0.007));
  // bracket over both panels: "one person may do both" → orange "know who does what"
  const BRZ = PZ0 - 0.35;
  const mkBracket = (color) => { const g = grp(); g.add(printLine(-9.7, BRZ, 1.7, BRZ, 0.045, color, 0.999, 0.006), printLine(-9.7, BRZ, -9.7, BRZ + 0.25, 0.045, color, 0.999, 0.006), printLine(1.7, BRZ, 1.7, BRZ + 0.25, 0.045, color, 0.999, 0.006)); return g; };
  const brC = mkBracket(PAL.ink), brO = mkBracket(PP.orange);
  const brT1 = grp(), brT2 = grp(), brT3 = grp(); ptxt('ONE PERSON MAY DO BOTH', 0.22, PAL.ink, -4.0, BRZ - 0.32, { parent: brT1, align: 'center', spacing: 0.12 });
  ptxt('KNOW WHO DOES WHAT', 0.24, PP.orange, -4.0, BRZ - 0.32, { parent: brT2, align: 'center', spacing: 0.12 }); ptxt('KNOW WHO DOES WHAT', 0.24, PAL.ink, -4.0, BRZ - 0.32, { parent: brT3, align: 'center', spacing: 0.12 });

  // ---------- three questions (S30_11–15) ----------
  const QX0 = 2.5, QX1 = 10.6, QZ0 = 1.95;
  const QP = grp(); { const bg = panelBg(QX1 - QX0, 4.6); bg.position.set((QX0 + QX1) / 2, 0.0035, QZ0 + 2.3); QP.add(bg);
    ptxt('ASK THREE QUESTIONS', 0.3, PAL.ink, QX0 + 0.3, QZ0 + 0.45, { parent: QP, spacing: 0.1 }); QP.add(printLine(QX0 + 0.3, QZ0 + 0.8, QX1 - 0.3, QZ0 + 0.8, 0.02, PP.label, 0.999, 0.005)); }
  const QTXT = [['Who will be on site,', 'and how often?'], ['Which stages will the engineer', 'inspect in person?'], ['Who signs off', 'before each payment?']];
  const Qs = QTXT.map((ls, i) => { const z = QZ0 + 1.3 + i * 1.0; const g = grp(QP); ptxt(String(i + 1), 0.34, PP.label, QX0 + 0.35, z + 0.15, { parent: g });
    const mk = (color) => { const h = grp(g); ls.forEach((s, k) => ptxt(s, 0.3, color, QX0 + 1.0, z + k * 0.4, { parent: h, font: FONT.sans, spacing: 0, maxW: QX1 - QX0 - 1.4 })); return h; };
    return { g, c: mk(PAL.ink), o: mk(PP.orange) }; });
  const QW = grp(QP); ptxt('GET THE ANSWERS IN WRITING', 0.26, COL.teal, QX0 + 1.0, QZ0 + 4.25, { parent: QW, spacing: 0.1 });
  QW.add(printLine(QX0 + 0.35, QZ0 + 4.1, QX0 + 0.55, QZ0 + 4.3, 0.05, COL.teal, 0.999, 0.006), printLine(QX0 + 0.55, QZ0 + 4.3, QX0 + 0.85, QZ0 + 3.98, 0.05, COL.teal, 0.999, 0.006));

  // ---------- the Act 2 checklist (S30_16–30): two printed columns ----------
  const ROWS = ['Contract type: labour or full', 'Quotes compared, gaps filled in', 'Written agreement, staged payments', 'Who buys which materials', 'Site: water, storage, monsoon plan',
    'Excavation and footings to drawing', 'Steel: grade, size and count', 'Concrete grade known, mix controlled', 'Plinth, DPC, termite: in order', 'Columns straight and plumb',
    'Steel + shuttering signed off', 'Curing assigned, logged, full period', 'Walls true, level, right material', 'Lintels, sunshades, stairs checked'];
  const COLX = [-10.0, 0.4], CW = 9.4, RZ0 = 2.55, RDZ = 0.66;
  const rowPos = (i) => (i < 5 ? [COLX[0], RZ0 + i * RDZ] : [COLX[1], RZ0 + (i - 5) * RDZ]);
  const CL = grp();
  const colHead = [['PART 4 · CONTRACT AND MONEY', COLX[0]], ['PARTS 5–6 · FOUNDATION, FRAME AND WALLS', COLX[1]]].map(([s, x]) => { const g = grp(CL);
    ptxt(s, 0.24, PP.label, x + 0.05, RZ0 - 0.85, { parent: g, spacing: 0.12, weight: 500, maxW: CW }); g.add(printLine(x, RZ0 - 0.55, x + CW, RZ0 - 0.55, 0.025, PP.label, 0.999, 0.005)); return g; });
  const rows = ROWS.map((s, i) => { const [x, z] = rowPos(i); const g = grp(CL);
    ptxt(String(16 + i), 0.3, PP.label, x + 0.05, z, { parent: g, spacing: 0.02 });
    const bx = x + 0.95, bs2 = 0.17; [[bx - bs2, z - bs2, bx + bs2, z - bs2], [bx + bs2, z - bs2, bx + bs2, z + bs2], [bx + bs2, z + bs2, bx - bs2, z + bs2], [bx - bs2, z + bs2, bx - bs2, z - bs2]]
      .forEach(([a, b, c, d]) => g.add(printLine(a, b, c, d, 0.035, PAL.ink, 0.999, 0.005)));
    ptxt(s, 0.42, PAL.ink, x + 1.35, z, { parent: g, font: FONT.sans, spacing: -0.01, weight: 600, maxW: CW - 1.45 });
    const tk = grp(); root.add(tk); tk.add(printLine(bx - 0.17, z - 0.02, bx - 0.04, z + 0.14, 0.07, COL.teal, 0.999, 0.007), printLine(bx - 0.04, z + 0.14, bx + 0.24, z - 0.26, 0.07, COL.teal, 0.999, 0.007));
    return { g, tk, x, z }; });
  // the orange cursor that rides to the line being read
  const cursor = block(0.12, 0.05, 0.5, M.orange, { r: 0.015 }); root.add(cursor);
  // the record title (S30_33)
  const recO = grp(), recC = grp(); ptxt('YOUR RECORD', 0.3, PP.orange, -7.2, ZB + 1.25, { parent: recO, align: 'center', spacing: 0.16 }); ptxt('YOUR RECORD', 0.3, PAL.ink, -7.2, ZB + 1.25, { parent: recC, align: 'center', spacing: 0.16 });
  recO.add(printLine(-9.6, ZB + 0.98, -4.8, ZB + 0.98, 0.035, PP.orange, 0.999, 0.006)); recC.add(printLine(-9.6, ZB + 0.98, -4.8, ZB + 0.98, 0.035, PAL.ink, 0.999, 0.006));

  // ---------- update ----------
  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const tt = t;
    // papers + materials + site snap in on "contract"
    sheets.forEach((s, i) => { if (i < 3) { grow(s, prog(tt, tContract + i * 0.12, 0.4)); setAngle(s, 78 * ease(prog(tt, tRow[i] + 0.2, 0.8))); }
      else { grow(s, prog(tt, (i === 3 ? tPhotos : tSign) - 0.35, 0.4)); setAngle(s, 78 * ease(prog(tt, (i === 3 ? tPhotos : tSign) - 0.05, 0.8))); } });
    pop(mats, tt, tContract + 0.35, 0.45, 0.6); pop(site, tt, tContract + 0.55, 0.45, 0.6);
    // the structure snaps up in build order
    hs.visible = true; hs.children[0].visible = hs.children[1].visible = true;
    build.forEach(([list, k]) => list.forEach((o, j) => pop(o, tt, bs(k) + j * 0.04, 0.42, 0.6)));
    // curing water (S27) ponds and stays
    { const u = ease(prog(tt, tRow[11] + 0.3, 1.2)); cure.visible = u > 0.003; waterMat.opacity = 0.55 * u; cure.children.forEach((m, i) => { if (i) m.visible = u > 0.2; }); }
    // Act 3 teaser services (faint), gone after `to`
    { const a = tt < to ? 0.75 * vis(tt, tWires - 0.2, to + 0.5, 0.8, 0.3) : 0, b = tt < to ? 0.75 * vis(tt, tPipes - 0.2, to + 0.5, 0.8, 0.3) : 0;
      [conduit, conduitU].forEach((g) => { g.visible = a > 0.01; g.children.forEach((m) => (m.material.opacity = a)); }); pipe.visible = b > 0.01; pipe.children.forEach((m) => (m.material.opacity = b)); }
    // teal highlight of the stage whose line is being read
    HL.forEach((list, i) => { if (!list) return; const hot = tt >= tRow[i] + 0.15 && tt < (i < 13 ? tRow[i + 1] : tAll) + 0.05; list.forEach((o) => (o.material = hot ? tealMat : o.userData.orig)); });

    // role panels: in on their words, out when the checklist starts
    const pOut = 1 - ease(prog(tt, tList - 0.2, 0.6)), rOut = 1 - ease(prog(tt, tQ0 - 0.3, 0.6));
    const dim = 1 - 0.84 * ease(prog(tt, tPhotos - 0.6, 0.8));
    const inP = (t0) => ease(prog(tt, t0, 0.45)) * rOut;
    setOp(PE.bg, inP(tEng - 0.3)); setOp(PS.bg, inP(tSup - 0.3)); setOp(PE.head, inP(tEng)); setOp(PS.head, inP(tSup));
    PE.rows.forEach((g, i) => setOp(g, inP(tE[i]))); PS.rows.forEach((g, i) => setOp(g, inP(tS[i])));
    setOp(PE.strip, inP(tE[2] + 0.2)); setOp(PS.strip, inP(tS[0] + 0.2));
    PE.ticks.forEach((l, i) => setOp(l, inP(tE[2] + 0.5 + i * 0.35))); PS.ticks.forEach((l, i) => setOp(l, inP(tS[0] + 0.4 + i * 0.06)));
    setOp(eq, inP(tSame)); const sl = inP(tDont); const slHot = tt < tE[0]; setOp(slashO, slHot ? sl : 0); setOp(slashC, slHot ? 0 : sl);
    { const a = inP(tBoth), hot = tt >= tResp && tt < tQ0; setOp(brC, hot ? 0 : a); setOp(brO, hot ? a : 0); setOp(brT1, tt < tResp ? a : 0); setOp(brT2, hot ? a : 0); setOp(brT3, tt >= tQ0 ? a : 0); }
    // questions panel
    { const a = ease(prog(tt, tQ0 - 0.2, 0.5)) * pOut; setOp(QP, a);
      Qs.forEach((q, i) => { const qa = ease(prog(tt, tQ[i] - 0.1, 0.45)); const hot = tt >= tQ[i] && tt < (i < 2 ? tQ[i + 1] : tWrite); setOp(q.g, a * qa); setOp(q.c, hot ? 0 : a * qa); setOp(q.o, hot ? a * qa : 0); });
      setOp(QW, a * ease(prog(tt, tWrite - 0.1, 0.45))); }
    // checklist: column heads on "checklist", rows print as read, ticks at the end of each line; stays after `to`
    // while the second column is read, the first one steps back (it would sit under the text column); full again on "every line"
    const c1 = 1 - 0.82 * vis(tt, tRow[5] - 0.4, tAll, 0.6, 0.6), cf = (i) => (i < 5 ? c1 : 1);
    colHead.forEach((g, i) => setOp(g, dim * (i ? 1 : c1) * ease(prog(tt, tList + 0.2 + i * 0.25, 0.6))));
    rows.forEach((r, i) => { const a = ease(prog(tt, tRow[i] - 0.15, 0.45)); setOp(r.g, a * dim * cf(i)); r.g.position.z = 0.15 * (1 - a); const k = ease(prog(tt, tTick[i], 0.35)); setOp(r.tk, k * dim * cf(i)); });
    // cursor
    { let k = -1; for (let i = 0; i < 14; i++) if (tt >= tRow[i] - 0.2) k = i; const a = k >= 0 ? vis(tt, tRow[0] - 0.2, tAll + 0.2, 0.3, 0.4) : 0; cursor.visible = a > 0.01;
      if (cursor.visible) { const [x, z] = [rows[k].x, rows[k].z]; let px = x - 0.25, pz = z, s = 1;
        if (k > 0 && k !== 5) { const u = ease(prog(tt, tRow[k] - 0.2, 0.45)); px = lerp(rows[k - 1].x - 0.25, px, u); pz = lerp(rows[k - 1].z, z, u); }
        else if (k === 5) s = ease(prog(tt, tRow[5] - 0.2, 0.35));
        cursor.position.set(px, 0.03, pz); cursor.scale.set(Math.max(0.001, a * s), 1, Math.max(0.001, a * s)); } }
    // record title: orange on "record", calm after "the structure is up"
    { const a = ease(prog(tt, tRecord - 0.15, 0.45)); const hot = tt < tUp; setOp(recO, hot ? a : 0); setOp(recC, hot ? 0 : a); }
  }

  // ---------- 2D: callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, W3 = (p) => (p.isVector3 ? p.clone().add(V(X, 0, 0)) : p);
    // who was checking? (orange ring = the headline idea)
    { const p = V(X + HX - 1.2, 3.9, HZ + 1.0); const a = vis(t, tCheck, tEng, 0.3, 0.4); if (a > 0) { env.ring(p, t, tCheck, COL.orange, 14, 140); L(p, { dx: -60, dy: -110 }, 'WHO WAS CHECKING?', { side: -1 }, a); } }
    // supervisor: materials coming in (callout on the pile)
    L(V(X - 3.5, 0.45, ZB - 0.2), { dx: 40, dy: -120 }, 'MATERIALS COMING IN', { side: 1 }, vis(t, tS[2] + 0.2, tBoth, 0.3, 0.4));
    // checklist: a teal ring on the matching stage when its line ticks
    HP.forEach((p, i) => { const q = typeof p === 'function' ? p() : W3(p); if (t > tTick[i] - 0.1 && t < tTick[i] + 0.8) env.ring(q, t, tTick[i], COL.teal, 10, 70); });
    // every line ticked
    { const a = vis(t, tAll + 0.3, tPhotos - 0.2, 0.35, 0.4); if (a > 0) { const q = env.proj(V(X + COLX[1] + CW, 0.01, RZ0 + 9 * RDZ - 0.1)); env.chip('EVERY LINE TICKED', q[0], q[1], { kind: 'teal', a, align: 'right', size: 18 }); } }
    // the record: photos, sign-offs
    L(sheetPoint(sheets[3], 0.5, 1.0, 0.02), { dx: -40, dy: -110 }, 'PHOTOS', { side: -1 }, vis(t, tPhotos + 0.4, tUp, 0.3, 0.4));
    L(sheetPoint(sheets[4], 0.5, 1.0, 0.02), { dx: 60, dy: -140 }, 'SIGN-OFFS', { side: 1 }, vis(t, tSign + 0.4, tUp, 0.3, 0.4));
    // Act 3 teaser
    L(V(X + HX - 1.1, 1.52 + 0.53, HZ + zf), { dx: -80, dy: -120 }, 'WIRES', { side: -1, sub: 'ACT 3' }, vis(t, tWires + 0.5, to, 0.4, 0.4));
    L(V(X + HX + 1.88, 1.6, HZ + zf), { dx: 90, dy: -100 }, 'PIPES', { side: 1, sub: 'ACT 3' }, vis(t, tPipes + 0.5, to, 0.4, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['PRINT', 'SNAP', 'UNFOLD'],
    keys: [
      K(from, N, { dx: 0.5, fy: 0.8, fz: -1.2, yaw: -24, pitch: 31, dist: 41, tx: 1200, ty: 560 }),
      K(tL(1) + 1.4, N, { dx: 3.6, fy: 1.5, fz: -2.4, yaw: -28, pitch: 27, dist: 27, tx: 1180, ty: 600 }),
      K(tCheck - 0.4, N, { dx: 4.4, fy: 1.7, fz: -2.6, yaw: -28, pitch: 26, dist: 24, tx: 1180, ty: 600 }),
      K(tEng - 0.2, N, { dx: -3.9, fy: 0.2, fz: 3.0, yaw: -14, pitch: 50, dist: 29, tx: 1230, ty: 560 }),
      K(tE[0], N, { dx: -4.6, fy: 0.2, fz: 3.5, yaw: -14, pitch: 52, dist: 25, tx: 1230, ty: 560 }),
      K(tE[5] + 0.6, N, { dx: -4.4, fy: 0.2, fz: 3.5, yaw: -14, pitch: 52, dist: 24.5, tx: 1230, ty: 560 }),
      K(tL(7), N, { dx: -1.3, fy: 0.2, fz: 3.2, yaw: -15, pitch: 50, dist: 27, tx: 1230, ty: 560 }),
      K(tL(9), N, { dx: -3.7, fy: 0.2, fz: 3.2, yaw: -14, pitch: 50, dist: 30, tx: 1230, ty: 560 }),
      K(tL(10) + 1.5, N, { dx: -3.7, fy: 0.2, fz: 3.2, yaw: -14, pitch: 50, dist: 29, tx: 1230, ty: 560 }),
      K(tQ0, N, { dx: 6.4, fy: 0.2, fz: 3.9, yaw: -12, pitch: 52, dist: 22, tx: 1230, ty: 560 }),
      K(tWrite + 1.0, N, { dx: 6.5, fy: 0.2, fz: 4.1, yaw: -12, pitch: 53, dist: 21, tx: 1230, ty: 560 }),
      K(tList + 0.2, N, { dx: -5.4, fy: 0.0, fz: 3.9, yaw: -11, pitch: 56, dist: 21, tx: 1240, ty: 560 }),
      K(tRow[4] + 1.5, N, { dx: -5.2, fy: 0.0, fz: 4.1, yaw: -11, pitch: 56, dist: 20.5, tx: 1240, ty: 560 }),
      K(tRow[5] - 0.2, N, { dx: 5.0, fy: 0.0, fz: 3.9, yaw: -12, pitch: 55, dist: 22, tx: 1240, ty: 540 }),
      K(tRow[8], N, { dx: 5.1, fy: 0.0, fz: 4.6, yaw: -12, pitch: 55, dist: 21.5, tx: 1240, ty: 540 }),
      K(tRow[13] + 1.0, N, { dx: 5.2, fy: 0.0, fz: 5.3, yaw: -12, pitch: 55, dist: 21.5, tx: 1240, ty: 540 }),
      K(tAll, N, { dx: 0.4, fy: 0.4, fz: 1.6, yaw: -16, pitch: 41, dist: 38, tx: 1210, ty: 560 }),
      K(tPhotos - 0.4, N, { dx: -6.3, fy: 0.6, fz: -2.3, yaw: -26, pitch: 31, dist: 17, tx: 1190, ty: 660 }),
      K(tUp - 0.2, N, { dx: -6.0, fy: 0.6, fz: -2.3, yaw: -26, pitch: 30.5, dist: 16.5, tx: 1190, ty: 660 }),
      K(tAct3 - 0.3, N, { dx: 4.6, fy: 1.8, fz: -2.8, yaw: -27, pitch: 25, dist: 24, tx: 1180, ty: 640 }),
      K(to, N, { dx: 4.9, fy: 1.8, fz: -2.8, yaw: -27, pitch: 23, dist: 20.5, tx: 1180, ty: 640 }),
    ],
    heads: [
      [from, 'From contract to *walls*.', 'A lot happened in this act.'],
      [tL(2), 'Who was actually *checking*?', 'One question runs through all of it.'],
      [tL(4), 'Engineer and supervisor: the *same*?', 'People often use the two words as if they mean the same thing.'],
      [tL(5), 'Two different *jobs*.'],
      [tL(6), 'Engineer: designs, *inspects*.', 'Drawings, then the key stages: footings, steel before every pour, design changes.'],
      [tL(7), 'Supervisor: on site more *often*.', 'Daily work, materials coming in, labour, curing, workmanship.'],
      [tL(9), 'One person can do *both*.', 'That can work on a small house.'],
      [tResp, 'Know who does *what*.', 'As long as everyone knows who is responsible for what.'],
      [tL(11), 'Ask three *questions*.'],
      [tL(15), 'Get the answers in *writing*.'],
      [tL(16), 'Your Act 2 *checklist*.'],
      [tL(17), 'Tick every *line*.', 'One line for each station, 16 to 29.'],
      [tAll, 'A *skeleton* in good shape.', 'If you can tick every line.'],
      [tL(32), 'Photos and sign-offs: your *record*.', 'Keep them.'],
      [tUp, 'The structure is *up*.', 'In Act 3: the wires and pipes inside the walls.'],
    ],
    figs: [
      [from, 'Station 30 · the structure, footings to roof slab · not to scale'],
      [tL(4), 'Engineer vs supervisor · who checks what · relative, not a schedule'],
      [tL(11), 'Three questions · get the answers in writing'],
      [tList, 'Act 2 checklist · stations 16–29 · tick each line'],
      [tL(32), 'Your record · sample documents only'],
      [tUp, 'Next: Act 3 · finishing and moving in'],
    ],
    notes: [
      [tL(6), tL(11), '[CONFIRM ROLES AND INSPECTION STAGES WITH YOUR ENGINEER]'],
      [tRow[5], tAll + 2.0, '[STRUCTURAL LINES: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['checking', 'engineer', 'supervisor', 'responsible', 'writing', 'checklist', 'record'],
  };
}
