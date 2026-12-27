// S04 · Title documents: mother deed, sale deed — lead verb UNFOLD (paper pop-up book), support SNAP.
// Script: scripts/M01/part_1.md § S04. Station 04 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S04_1    the plot on its tile; a sample paper lies flat beside it ("perfect on the ground, a problem on paper")
//   S04_2–3  title documents: five blank sample deeds appear flat in a row; the SALE DEED and the MOTHER DEED (far end) fold up
//   S04_4–5  sale deed: SELLER → BUYER (orange arrow); a plain office block + dashed line: registered at the sub-registrar's office
//   S04_6    three fields light orange one at a time (survey / site no., measurements, boundaries); boundary lines run to the plot's sides
//   S04_7–10 the deeds in between fold up, stepping back; orange links SNAP between them, seller slot → buyer slot of the deed before
//   S04_11–14 check 1: "named owner" + "who takes your money" cards slide together → teal tick; on the owner's behalf → advocate (teal)
//   S04_15–18 check 2: the details strip copies across every deed (one red where it differs); the plot boundary lights; a faceless
//            figure walks the boundary with a card in hand
//   S04_19–21 check 3: every deed, not just the latest; a link turns red and drops out (gap), name / area changes in red, teal "ask"
//   S04_22–24 check 4: a family-tree card unfolds; "every legal heir agreed?" → advocate (teal)
//   S04_25–26 certified copies snap down; a token-advance block stays locked until "advocate has seen the full set" (teal), then opens
//   S04_27   the title looks clean (the missing link snaps back) · bridge: a single sample card "KHATA" folds up
// After its window the station keeps its standing deeds, calm links, cards and the khata card; overlays, the figure and mistakes are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printLine, flowLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const basic = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.5, { metalness: 0.4 }), paperMat = std('#F3EFE6', 0.9);
  const calmMat = std('#D8C9A4', 0.45, { metalness: 0.4 }), redMat = std(PAL.red, 0.6), tealMat = std(PAL.teal, 0.6);
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(clamp01(u)))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const ink = (a) => `rgba(21,21,21,${a})`;
  const A = 80;                                              // standing angle of a deed
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };

  // ---------- sample documents (blank, ink on cream, "SAMPLE · NOT A REAL DOCUMENT") ----------
  const YN = 1.12, YD = 0.6;                                 // world heights of the name row (links) and the details row (check 2)
  const fyOf = (h, y) => 1 - y / (h * Math.sin(A * D2R));   // canvas row (0 = top) that sits at world height y when standing
  const nameBoxes = (x, w, h, fy) => { const bh = h * 0.075; [['BUYER', 0.08], ['SELLER', 0.54]].forEach(([s, u]) => { x.strokeStyle = ink(0.7); x.lineWidth = 2.5; x.strokeRect(w * u, h * fy - bh / 2, w * 0.38, bh);
    x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.032)}px Plex`; x.fillText(s, w * u + 6, h * fy - bh / 2 + h * 0.034); x.fillStyle = ink(0.16); x.fillRect(w * u + 6, h * fy + bh * 0.12, w * 0.26, h * 0.012); }); };
  const footer = (x, w, h) => { x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.03)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.955); };
  const fieldRow = (x, w, h, fy, label) => { x.fillStyle = ink(0.62); x.font = `600 ${Math.round(h * 0.03)}px Plex`; x.fillText(label, w * 0.1, h * fy - h * 0.008); x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * fy + h * 0.012, w * 0.78, h * 0.014); };
  const SW = 1.5, SH = 2.0, CW = 1.25, CH = 1.7;
  const SFY = { name: fyOf(SH, YN), survey: 0.585, meas: fyOf(SH, YD), bound: 0.80 };
  const CFY = { name: fyOf(CH, YN), det: fyOf(CH, YD) };
  const saleDraw = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.06)}px Plex`; x.fillText('SALE DEED', w * 0.08, h * 0.1);
    for (let i = 0; i < 4; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.08, h * (0.17 + i * 0.045), w * (0.84 - (i % 2) * 0.2), h * 0.013); }
    nameBoxes(x, w, h, SFY.name); fieldRow(x, w, h, SFY.survey, 'SURVEY / SITE NO.'); fieldRow(x, w, h, SFY.meas, 'MEASUREMENTS'); fieldRow(x, w, h, SFY.bound, 'BOUNDARIES · N  S  E  W');
    for (let i = 0; i < 2; i++) { x.fillStyle = ink(0.14); x.fillRect(w * 0.08, h * (0.86 + i * 0.035), w * (0.7 - i * 0.2), h * 0.012); } footer(x, w, h); };
  const chainDraw = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.062)}px Plex`; x.fillText(title, w * 0.08, h * 0.11);
    for (let i = 0; i < 3; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.08, h * (0.17 + i * 0.045), w * (0.84 - (i % 2) * 0.22), h * 0.013); }
    nameBoxes(x, w, h, CFY.name); fieldRow(x, w, h, CFY.det, 'SURVEY NO. · AREA · BOUNDARIES');
    for (let i = 0; i < 4; i++) { x.fillStyle = ink(0.14); x.fillRect(w * 0.08, h * (0.72 + i * 0.045), w * (0.8 - (i % 3) * 0.16), h * 0.012); } footer(x, w, h); };

  // ---------- layout (x offsets from X) ----------
  const PX = -7.4, PZ = -2.0, PW = 1.6, PD = 1.3;            // plot tile
  const DK = [                                              // the deeds, newest (sale deed) → oldest (mother deed), stepping back
    { x: -3.4, z: -1.3, w: SW, h: SH, draw: saleDraw }, { x: -1.2, z: -1.5, w: CW, h: CH, draw: chainDraw('DEED · EARLIER') },
    { x: 0.9, z: -1.7, w: CW, h: CH, draw: chainDraw('DEED · EARLIER') }, { x: 3.0, z: -1.9, w: CW, h: CH, draw: chainDraw('DEED · EARLIER') },
    { x: 5.1, z: -2.1, w: CW, h: CH, draw: chainDraw('MOTHER DEED') }];
  const FZ = 2.1;                                           // front row of cards / props

  // plot: soil slab + grass, timber pegs, boundary string (orange boundary bars on cue)
  const plot = new THREE.Group(); plot.position.set(PX, 0, PZ); root.add(plot);
  plot.add(span(-PW, PW, 0, 0.14, -PD, PD, MAT.soilSide, 0.03), span(-PW + 0.08, PW - 0.08, 0.14, 0.18, -PD + 0.08, PD - 0.08, MAT.grass, 0.02));
  const PG = [[-PW + 0.25, -PD + 0.25], [PW - 0.25, -PD + 0.25], [PW - 0.25, PD - 0.25], [-PW + 0.25, PD - 0.25]];
  PG.forEach(([x, z]) => plot.add(block(0.07, 0.42, 0.07, timberMat, { r: 0.01, at: V(x, 0.39, z) })));
  const sides = PG.map((p, i) => [p, PG[(i + 1) % 4]]);
  const bar = (a, b, mat, th) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const m = new THREE.Mesh(new THREE.BoxGeometry(l, th, th), mat); m.position.set((a[0] + b[0]) / 2, 0.5, (a[1] + b[1]) / 2); m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); return m; };
  sides.forEach(([a, b]) => plot.add(bar(a, b, std(PP.mortar, 0.9), 0.012)));
  const bOrange = new THREE.Group(); sides.forEach(([a, b]) => bOrange.add(bar(a, b, M.orange, 0.04))); plot.add(bOrange);
  const loosePaper = printPlane(0.7, 0.92, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.8); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText('PAPERS', w * 0.1, h * 0.15);
    for (let i = 0; i < 8; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.26 + i * 0.075), w * (0.8 - (i % 3) * 0.14), h * 0.022); } footer(x, w, h); }, { px: 220, y: 0.006 });
  loosePaper.position.set(PX + PW + 0.75, 0.006, PZ + 0.9); loosePaper.rotation.y = 0.18; loosePaper.material.opacity = 0; root.add(loosePaper);

  // the deeds (UNFOLD): lie flat, fold up on cue
  const deeds = DK.map((d) => { const s = unfoldSheet({ w: d.w, h: d.h, angle: 0, base: 0.42, px: 260, draw: d.draw }); s.position.set(d.x, 0, d.z); root.add(s); return s; });
  // field highlights on the sale deed (pivot children, 0.004 off the face): orange (the idea) + calm (label blue) twins
  const hl = (sheet, w, h, fy, hh, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.84, h * hh), basic(c)); m.position.set(0, h * (1 - fy), 0.0045); m.renderOrder = 3; sheet.userData.pivot.add(m); return m; };
  const fields = ['survey', 'meas', 'bound'].map((k) => ({ o: hl(deeds[0], SW, SH, SFY[k] - 0.004, 0.07, PP.orange), c: hl(deeds[0], SW, SH, SFY[k] - 0.004, 0.07, PP.label) }));
  // details strips (check 2): one per deed; the sale deed's covers its three fields; the strip on deed 3 also has a red twin
  const strips = DK.map((d, i) => { const fy = i ? CFY.det - 0.004 : (SFY.survey + SFY.bound) / 2 - 0.004, hh = i ? 0.07 : SFY.bound - SFY.survey + 0.08;
    return { o: hl(deeds[i], d.w, d.h, fy, hh, PP.orange), c: hl(deeds[i], d.w, d.h, fy, hh, PP.label), r: i === 3 ? hl(deeds[i], d.w, d.h, fy, hh, PAL.red) : null }; });
  // world (root-local) point on a standing deed
  const dp = (i, u, y, off = 0.04) => { const d = DK[i]; return V(d.x + (u - 0.5) * d.w, 0.02 + y, d.z - y / Math.tan(A * D2R) + off); };

  // links (SNAP): seller slot of deed i → buyer slot of deed i+1, a bar with a ring in the middle
  const links = [0, 1, 2, 3].map((i) => { const p0 = dp(i, 0.9, YN), p1 = dp(i + 1, 0.1, YN); const g = new THREE.Group(); g.position.copy(p0).add(p1).multiplyScalar(0.5); root.add(g);
    const l = p0.distanceTo(p1); const b = new THREE.Mesh(new THREE.BoxGeometry(l, 0.05, 0.05), M.orange); b.rotation.y = -Math.atan2(p1.z - p0.z, p1.x - p0.x); g.add(b);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 28), M.orange); g.add(r);
    const ms = []; g.traverse((o) => { if (o.isMesh) { o.castShadow = true; ms.push(o); } }); g.userData.ms = ms; return g; });
  const setMat = (g, m) => g.userData.ms.forEach((o) => (o.material = m));

  // sale deed → plot: four orange boundary lines (one to each side of the plot), arcing over the table
  const toPlot = new THREE.Group(); root.add(toPlot);
  { const s0 = dp(0, 0.2, 0.02 + SH * Math.sin(A * D2R) * (1 - SFY.bound), 0.06);
    sides.forEach(([a, b]) => { const e = V(PX + (a[0] + b[0]) / 2, 0.5, PZ + (a[1] + b[1]) / 2); const m = s0.clone().lerp(e, 0.5); m.y = Math.max(s0.y, e.y) + 0.55;
      toPlot.add(flowLine([s0, m, e], { color: PP.orange, width: 0.03, dash: 0.12, gap: 0.07, normal: V(0, 1, 0), opacity: 0.999 })); }); }

  // sub-registrar's office: a plain block building (no signs), dashed line to the sale deed
  const office = new THREE.Group(); office.position.set(-5.7, 0, FZ - 0.2); root.add(office);
  office.add(span(-0.55, 0.55, 0, 0.7, -0.38, 0.38, MAT.house, 0.02), span(-0.65, 0.65, 0.7, 0.8, -0.46, 0.46, MAT.slab, 0.02), span(-0.12, 0.12, 0, 0.42, 0.38, 0.4, timberMat, 0.005));
  [-0.36, 0.3].forEach((x) => office.add(span(x - 0.1, x + 0.1, 0.36, 0.56, 0.38, 0.395, std(PP.water, 0.3), 0.004)));
  const officeLine = flowLine([V(-5.7 + 0.6, 0.008, FZ - 0.2), V(-4.6, 0.008, 0.9), V(DK[0].x - 0.3, 0.008, DK[0].z + 0.45)], { color: PP.label, width: 0.035, dash: 0.12, gap: 0.08, normal: V(0, 1, 0), opacity: 0.999 }); root.add(officeLine);

  // check 1: two small cards in the front row slide together
  const card = (title) => unfoldSheet({ w: 0.8, h: 1.05, angle: 0, base: 0.32, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.075)}px Plex`;
    title.split('\n').forEach((s, i) => x.fillText(s, w * 0.1, h * (0.14 + i * 0.09))); x.strokeStyle = ink(0.7); x.lineWidth = 2.5; x.strokeRect(w * 0.1, h * 0.4, w * 0.8, h * 0.12);
    x.fillStyle = ink(0.55); x.font = `600 ${Math.round(h * 0.04)}px Plex`; x.fillText('NAME', w * 0.13, h * 0.445); for (let i = 0; i < 4; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.1, h * (0.62 + i * 0.065), w * (0.78 - (i % 2) * 0.2), h * 0.02); } footer(x, w, h); } });
  const cOwner = card('NAMED\nOWNER'), cMoney = card('TAKES THE\nMONEY'); cOwner.position.set(2.6, 0, FZ); cMoney.position.set(4.6, 0, FZ); root.add(cOwner, cMoney);
  // check 2: the faceless figure walks the boundary, a card in hand
  const fig = new THREE.Group(); root.add(fig);
  fig.add(block(0.17, 0.3, 0.12, MAT.model, { r: 0.03, at: V(0, 0.25, 0) }), block(0.06, 0.12, 0.06, MAT.model, { r: 0.015, at: V(-0.045, 0.06, 0) }), block(0.06, 0.12, 0.06, MAT.model, { r: 0.015, at: V(0.045, 0.06, 0) }));
  { const hd = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 0), MAT.model); hd.position.y = 0.48; fig.add(hd); fig.add(block(0.13, 0.17, 0.012, paperMat, { r: 0.003, at: V(0, 0.3, 0.12) })); fig.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
  const WX = PW + 0.18, WZ = PD + 0.18; const WP = [[-WX, WZ], [WX, WZ], [WX, -WZ], [-WX, -WZ], [-WX, WZ]];   // front edge first, counter-clockwise seen from above
  const WL = WP.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - WP[i][0], p[1] - WP[i][1]), 0);
  const walkAt = (s) => { let d = s * WL; for (let i = 1; i < WP.length; i++) { const a = WP[i - 1], b = WP[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || i === WP.length - 1) { const k = clamp01(d / l); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[0] - a[0], b[1] - a[1])]; } d -= l; } return [WP[0][0], WP[0][1], 0]; };
  // check 4: family-tree card (boxes + lines only, no faces, no names)
  const famCard = unfoldSheet({ w: 1.15, h: 1.0, angle: 0, base: 0.36, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.07)}px Plex`; x.fillText('FAMILY PROPERTY', w * 0.07, h * 0.12);
    x.strokeStyle = ink(0.7); x.lineWidth = 2.5; const bx = (cx, cy, s) => { x.strokeRect(cx - w * 0.11, cy - h * 0.055, w * 0.22, h * 0.11); x.fillStyle = ink(0.55); x.font = `600 ${Math.round(h * 0.04)}px Plex`; x.textAlign = 'center'; x.fillText(s, cx, cy + h * 0.015); x.textAlign = 'left'; };
    bx(w * 0.5, h * 0.3, 'OWNER'); x.beginPath(); x.moveTo(w * 0.5, h * 0.355); x.lineTo(w * 0.5, h * 0.47); x.moveTo(w * 0.2, h * 0.47); x.lineTo(w * 0.8, h * 0.47); [0.2, 0.5, 0.8].forEach((u) => { x.moveTo(w * u, h * 0.47); x.lineTo(w * u, h * 0.545); }); x.stroke();
    [0.2, 0.5, 0.8].forEach((u) => bx(w * u, h * 0.6, 'HEIR')); x.beginPath(); x.moveTo(w * 0.8, h * 0.655); x.lineTo(w * 0.8, h * 0.72); x.stroke(); bx(w * 0.8, h * 0.775, 'HEIR'); footer(x, w, h); } });
  famCard.position.set(5.5, 0, FZ); root.add(famCard);
  // certified copies: a small fanned stack of sample sheets
  const copies = [0, 1, 2].map((i) => { const b = block(0.7, 0.025, 0.92, paperMat, { r: 0.005, at: V(7.2 + i * 0.06, 0.014 + i * 0.03, FZ - 0.25) }); b.rotation.y = (i - 1) * 0.1; root.add(b); return b; });
  const copyTop = printPlane(0.66, 0.88, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.07)}px Plex`; x.fillText('CERTIFIED', w * 0.1, h * 0.14); x.fillText('COPY', w * 0.1, h * 0.23);
    for (let i = 0; i < 7; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.33 + i * 0.075), w * (0.8 - (i % 3) * 0.14), h * 0.022); } footer(x, w, h); }, { px: 240, y: 0 });
  copyTop.position.set(0, 0.0135, 0); copies[2].add(copyTop);
  // token advance: a plain block with a padlock that stays shut until the advocate has seen the full set
  const token = new THREE.Group(); token.position.set(9.0, 0, FZ - 0.2); root.add(token);
  token.add(block(1.0, 0.28, 0.62, MAT.budget[0], { r: 0.03, at: V(0, 0.14, 0) }));
  const lock = new THREE.Group(); lock.position.set(0, 0.28, 0.12); token.add(lock); lock.add(block(0.3, 0.24, 0.13, steelMat, { r: 0.025, at: V(0, 0.12, 0) }));
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.026, 10, 24, Math.PI), steelMat); shackle.position.set(0, 0.24, 0); lock.add(shackle);
  lock.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  // bridge: a single sample card, KHATA
  const khata = unfoldSheet({ w: 1.15, h: 1.5, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText('KHATA', w * 0.1, h * 0.13);
    for (let i = 0; i < 9; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.24 + i * 0.065), w * (0.8 - (i % 3) * 0.13), h * 0.02); } footer(x, w, h); } });
  khata.position.set(8.6, 0, -1.9); root.add(khata);

  // ---------- timing ----------
  const T = {
    docs: at('S04_2', 'title'), sale: at('S04_3', 'sale'), mother: at('S04_3', 'mother'), xfer: at('S04_4', 'transfers'), reg: at('S04_5', 'registered'),
    fs: [at('S04_6', 'survey'), at('S04_6', 'measurements'), at('S04_6', 'boundaries')], s7: at('S04_7'), between: at('S04_8', 'deeds'), chain: at('S04_8', 'chain'),
    connect: at('S04_9', 'connect'), s10: at('S04_10', 'seller'), s11: at('S04_11'), c1: at('S04_12', 'seller'), named: at('S04_13', 'named'), owner: at('S04_13', 'owner'),
    behalf: at('S04_14', 'behalf'), adv1: at('S04_14', 'advocate'), s15: at('S04_15'), det: at('S04_16', 'survey'), every: at('S04_16', 'every'), ground: at('S04_17', 'ground'),
    walk: at('S04_18', 'walk'), s19: at('S04_19'), everyDeed: at('S04_20', 'every'), latest: at('S04_20', 'latest'), missing: at('S04_21', 'missing'), name: at('S04_21', 'name'),
    area: at('S04_21', 'area'), question: at('S04_21', 'question'), s22: at('S04_22'), family: at('S04_22', 'family'), heir: at('S04_23', 'heir'), adv2: at('S04_24', 'advocate'),
    copies: at('S04_25', 'certified'), token: at('S04_26', 'token'), adv3: at('S04_26', 'advocate'), set: at('S04_26', 'set'), clean: at('S04_27', 'clean'), record: at('S04_27', 'record'),
  };
  const standT = [T.sale, T.between, T.between + 0.25, T.between + 0.5, T.mother];

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    // plot + loose paper (S04_1), boundary bars orange on "boundaries" (S04_6) and on "the plot on the ground" (S04_17–18)
    op(loosePaper, ease(prog(t, from + 0.5, 0.6)) * (1 - ease(prog(t, T.docs, 0.5))));
    { const a = Math.max(vis(t, T.fs[2] + 0.4, T.s7 + 0.4, 0.4, 0.4), vis(t, T.ground, T.s19 + 0.3, 0.3, 0.4)); bOrange.visible = a > 0.5; }
    // deeds appear flat, then fold up (UNFOLD)
    deeds.forEach((s, i) => { grow(s, prog(t, T.docs + i * 0.12, 0.45)); setAngle(s, A * ease(prog(t, standT[i], 0.85))); });
    // sale-deed fields: the one being named is orange, earlier ones calm; all fade at S04_7
    const fOut = 1 - ease(prog(t, T.s7 + 0.2, 0.5));
    fields.forEach((f, i) => { const inA = ease(prog(t, T.fs[i], 0.3)), next = i < 2 ? ease(prog(t, T.fs[i + 1], 0.3)) : ease(prog(t, T.s7, 0.4)); op(f.o, 0.55 * inA * (1 - next) * fOut); op(f.c, 0.35 * inA * next * fOut); });
    setOp(toPlot, vis(t, T.fs[2] + 0.3, T.s7 + 0.4, 0.5, 0.4));
    // sub-registrar's office
    { const u = prog(t, T.reg - 0.15, 0.5), out = 1 - ease(prog(t, T.fs[0] + 0.2, 0.5)); office.visible = u > 0 && out > 0.001; snap(office, Math.min(1, u), { drop: 0.7, settle: 0.02 }); office.scale.set(1, Math.max(0.001, out), 1);
      setOp(officeLine, ease(prog(t, T.reg + 0.3, 0.5)) * out); }
    // links (SNAP): orange while the chain is the idea, calm from check 2; link 1 turns red and drops on "a missing link", returns on "clean"
    links.forEach((g, i) => { const t0 = T.chain + i * 0.3; const u = (t - t0) / 0.5; g.visible = u > 0; if (!g.visible) return; snap(g, Math.min(1, u), { drop: 0.6, settle: 0.02 });
      setMat(g, t < T.s11 ? M.orange : calmMat); g.rotation.set(0, 0, 0); g.scale.setScalar(1);
      if (i === 1 && t >= T.missing) { const back = prog(t, T.clean, 0.5);
        if (back > 0) { g.visible = true; snap(g, back, { drop: 0.6, settle: 0.02 }); setMat(g, back < 1 && t < T.clean + 1.2 ? tealMat : calmMat); return; }
        const d = ease(prog(t, T.missing, 0.7)), gone = 1 - ease(prog(t, T.s22 - 0.2, 0.5)); setMat(g, redMat); const h = g.userData.home;
        g.position.set(h.x + 0.1 * d, lerp(h.y, 0.06, d), h.z + 0.5 * d); g.rotation.set(0.0, 0.3 * d, 1.2 * d); g.visible = gone > 0.001; g.scale.setScalar(Math.max(0.001, gone)); } });
    // check 2 strips: copy across every deed (orange), one red where it differs, calm from "the plot on the ground", gone at check 3
    const sOut = 1 - ease(prog(t, T.s19, 0.5));
    strips.forEach((s, i) => { const inA = ease(prog(t, T.det + i * 0.3, 0.3)) * sOut, calm = ease(prog(t, T.ground, 0.4)), red = s.r ? vis(t, T.every, T.ground, 0.25, 0.3) : 0;
      op(s.o, 0.55 * inA * (1 - calm) * (1 - red)); op(s.c, 0.35 * inA * calm); if (s.r) op(s.r, 0.6 * red); });
    // the figure walks the boundary (S04_18), three sides, gone at check 3
    { const t0 = T.walk - 0.3, t1 = T.s19 + 0.6; const a = vis(t, t0, t1, 0.3, 0.4); fig.visible = a > 0.01; if (fig.visible) { const s = 0.75 * prog(t, t0, t1 - t0); const [x, z, yaw] = walkAt(s);
      fig.position.set(PX + x, 0.14 + Math.abs(Math.sin(t * 9)) * 0.02, PZ + z); fig.rotation.y = yaw; fig.scale.setScalar(Math.max(0.001, a)); } }
    // check 1 cards: appear and fold up, then slide together on "named"
    [cOwner, cMoney].forEach((c, i) => { grow(c, prog(t, T.c1 + i * 0.15, 0.4)); setAngle(c, 76 * ease(prog(t, T.c1 + i * 0.15, 0.8))); });
    cMoney.position.x = lerp(4.6, 3.6, ease(prog(t, T.named, 0.8)));
    // check 4 family card; copies; token + lock; khata
    grow(famCard, prog(t, T.family - 0.1, 0.4)); setAngle(famCard, 76 * ease(prog(t, T.family, 0.85)));
    copies.forEach((b, i) => pop(b, t, T.copies + i * 0.15, 0.45, 0.6));
    pop(token, t, T.token - 0.1, 0.5, 0.7);
    { const o = ease(prog(t, T.set + 0.3, 0.6)); shackle.position.y = 0.24 + 0.1 * o; shackle.rotation.y = 0.9 * o; }
    grow(khata, prog(t, T.record - 0.3, 0.45)); setAngle(khata, 78 * ease(prog(t, T.record - 0.1, 0.9)));
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = env.proj, ctx = env.ctx, W3 = (v) => v.clone().add(V(X, 0, 0));
    const vN = (i) => (1 - (i ? CFY.name : SFY.name));        // name row, as v from the hinge
    // S04_1: the plot
    L(V(X + PX, 0.55, PZ), { dx: -50, dy: -150 }, 'THE PLOT', { side: -1, sub: 'LOOKS PERFECT ON THE GROUND' }, vis(t, at('S04_1') + 0.4, T.docs, 0.4, 0.4));
    // S04_2–3: title documents, sale deed, mother deed
    L(sheetPoint(deeds[2], 0.5, 0.05, 0.02), { dx: 20, dy: -170 }, 'TITLE DOCUMENTS', { side: 1, sub: 'SAMPLE PAPERS ONLY' }, vis(t, T.docs + 0.4, T.sale, 0.35, 0.35));
    L(sheetPoint(deeds[0], 0.5, 1.0, 0.02), { dx: -40, dy: -90 }, 'SALE DEED', { side: -1 }, vis(t, T.sale + 0.5, T.xfer, 0.3, 0.35));
    L(sheetPoint(deeds[4], 0.5, 1.0, 0.02), { dx: 40, dy: -90 }, 'MOTHER DEED', { side: 1 }, vis(t, T.mother + 0.5, T.xfer, 0.3, 0.35));
    // S04_4: seller → buyer (orange arrow between the two name slots)
    { const a = vis(t, T.xfer, T.reg + 0.4, 0.35, 0.4); if (a > 0) { const qs = P(sheetPoint(deeds[0], 0.73, vN(0), 0.04)), qb = P(sheetPoint(deeds[0], 0.27, vN(0), 0.04));
      L(qs, { dx: 70, dy: -120 }, 'SELLER', { side: 1 }, a); L(qb, { dx: -70, dy: -120 }, 'BUYER', { side: -1 }, a);
      const k = ease(prog(t, T.xfer + 0.2, 0.6)); const y = Math.min(qs[1], qb[1]) - 46, x0 = qs[0], x1 = lerp(qs[0], qb[0], k);
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.orange; ctx.fillStyle = COL.orange; ctx.lineWidth = 4; ctx.shadowColor = COL.orange; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      if (k > 0.2) { ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 + 14, y - 9); ctx.lineTo(x1 + 14, y + 9); ctx.closePath(); ctx.fill(); } ctx.restore(); } }
    // S04_5: sub-registrar's office
    L(W3(V(-5.7, 0.85, FZ - 0.2)), { dx: -60, dy: -150 }, "SUB-REGISTRAR'S OFFICE", { side: -1, sub: 'WHERE THE SALE DEED IS REGISTERED' }, vis(t, T.reg + 0.3, T.fs[0] + 0.3, 0.35, 0.35));
    // S04_6: the three fields
    [['SURVEY / SITE NO.', 'survey'], ['MEASUREMENTS', 'meas'], ['BOUNDARIES', 'bound']].forEach(([s, k], i) => { const a = vis(t, T.fs[i] + 0.15, T.s7 + 0.2, 0.3, 0.35); if (a <= 0) return;
      L(sheetPoint(deeds[0], 0.93, 1 - SFY[k], 0.04), { dx: 150, dy: -60 - (2 - i) * 46 }, s, { side: 1, num: i + 1, hot: t < (i < 2 ? T.fs[i + 1] : T.s7) }, a); });
    { const a = vis(t, T.fs[2] + 0.6, T.s7 + 0.2, 0.3, 0.35); L(V(X + PX + PW - 0.25, 0.5, PZ - PD + 0.25), { dx: 60, dy: -200 }, 'EACH SIDE OF THE PLOT', { side: 1 }, a); }
    // S04_7–10: mother deed, deeds in between, chain
    L(sheetPoint(deeds[4], 0.5, 1.0, 0.02), { dx: 40, dy: -100 }, 'MOTHER DEED', { side: 1, sub: 'HOW THE PROPERTY CAME TO THE SELLER' }, vis(t, T.s7 + 0.3, T.chain, 0.35, 0.35));
    L(sheetPoint(deeds[2], 0.5, 1.0, 0.02), { dx: -30, dy: -110 }, 'THE DEEDS IN BETWEEN', { side: -1 }, vis(t, T.between + 0.4, T.connect, 0.35, 0.35));
    links.forEach((g, i) => env.ring(P(W3(g.userData.home || g.position)), t, T.connect + i * 0.25, COL.orange, 10, 60));
    { const a = vis(t, T.s10, T.s11 + 0.3, 0.35, 0.35); if (a > 0) L(P(W3(links[0].userData.home)), { dx: 30, dy: -150 }, 'SELLER = EARLIER BUYER', { side: 1, hot: true }, a); }
    // check 1: the seller
    { const a = vis(t, T.c1 + 0.4, T.s15, 0.35, 0.4); L(sheetPoint(cOwner, 0.5, 1.0, 0.02), { dx: -60, dy: -110 }, 'NAMED OWNER', { side: -1 }, a); L(sheetPoint(cMoney, 0.5, 1.0, 0.02), { dx: 60, dy: -110 }, 'WHO TAKES YOUR MONEY', { side: 1 }, a);
      const tk = vis(t, T.owner + 0.2, T.s15, 0.2, 0.4); if (tk > 0) { const q = P(sheetPoint(cMoney, 0.0, 0.62, 0.05)); env.ring(q, t, T.owner + 0.2, COL.teal, 10, 70); env.tick(q[0] - 40, q[1] - 10, 24, ease(prog(t, T.owner + 0.2, 0.45)) * tk, COL.teal, 5);
        L(q, { dx: 40, dy: 120 }, 'SAME PERSON?', { side: 1, color: COL.teal }, tk * ease(prog(t, T.owner + 0.5, 0.3))); } }
    { const a = vis(t, T.behalf + 0.2, T.s15, 0.35, 0.4); L(sheetPoint(cMoney, 1.0, 0.8, 0.02), { dx: 120, dy: -40 }, "ON THE OWNER'S BEHALF?", { side: 1, sub: 'ASK WHY · ASK YOUR ADVOCATE' }, a);
      env.chip('ADVOCATE: WHAT PAPERS IT NEEDS', 1180, 300, { kind: 'teal', a: vis(t, T.adv1, T.s15, 0.3, 0.4), size: 18 }); }
    // check 2: the property details
    { const a = vis(t, T.det + 0.3, T.ground, 0.3, 0.35); L(sheetPoint(deeds[0], 0.05, 1 - SFY.meas, 0.04), { dx: -80, dy: -170 }, 'SURVEY NO. · AREA · BOUNDARIES', { side: -1, sub: 'SAME ON EVERY DEED', hot: true }, a);
      const r = vis(t, T.every + 0.2, T.ground, 0.25, 0.3); if (r > 0) { const q = P(sheetPoint(deeds[3], 0.5, 1 - CFY.det, 0.05)); env.cross(q[0], q[1] - 70, 16, r, COL.red); L(q, { dx: 60, dy: -150 }, "DOESN'T MATCH? ASK", { side: 1, color: COL.red }, r); } }
    L(V(X + PX, 0.6, PZ - PD + 0.25), { dx: 40, dy: -170 }, 'MATCH THE PLOT ON THE GROUND', { side: 1, hot: true }, vis(t, T.ground + 0.2, T.s19, 0.3, 0.35));
    { const a = vis(t, T.walk + 0.3, T.s19 + 0.4, 0.3, 0.35); if (a > 0) L(P(fig.position.clone().add(V(X, 0.55, 0))), { dx: -50, dy: -120 }, 'PAPERS IN HAND', { side: -1 }, a); }
    // check 3: the chain
    { const a = vis(t, T.everyDeed, T.missing, 0.3, 0.35); deeds.forEach((s, i) => env.ring(P(sheetPoint(s, 0.5, 0.55, 0.04)), t, T.everyDeed + i * 0.15, COL.label, 10, 60));
      L(sheetPoint(deeds[4], 0.5, 1.0, 0.02), { dx: 40, dy: -100 }, 'COPIES OF EVERY DEED', { side: 1 }, a);
      L(sheetPoint(deeds[0], 0.5, 1.0, 0.02), { dx: -40, dy: -100 }, 'NOT JUST THE LATEST', { side: -1 }, vis(t, T.latest, T.missing, 0.3, 0.35)); }
    { const t1 = T.s22; const m = vis(t, T.missing + 0.2, t1, 0.25, 0.35); if (m > 0) { const q = P(W3(links[1].userData.home)); env.cross(q[0], q[1], 18, m, COL.red); L(q, { dx: -40, dy: -150 }, 'MISSING LINK', { side: -1, color: COL.red }, m); }
      L(sheetPoint(deeds[2], 0.27, vN(2), 0.04), { dx: 50, dy: -190 }, 'NAME CHANGES', { side: 1, color: COL.red }, vis(t, T.name + 0.1, t1, 0.25, 0.35));
      L(sheetPoint(deeds[3], 0.6, 1 - CFY.det, 0.04), { dx: 90, dy: -150 }, 'AREA GROWS OR SHRINKS', { side: 1, color: COL.red }, vis(t, T.area + 0.1, t1, 0.25, 0.35));
      env.chip('A QUESTION TO ASK BEFORE YOU GO FURTHER', 1100, 300, { kind: 'teal', a: vis(t, T.question, t1 + 0.2, 0.3, 0.4), size: 18 }); }
    // check 4: family property
    { const a = vis(t, T.heir, T.copies, 0.3, 0.4); L(sheetPoint(famCard, 0.5, 1.0, 0.02), { dx: 50, dy: -120 }, 'EVERY LEGAL HEIR AGREED?', { side: 1 }, a);
      env.chip('YOUR ADVOCATE: WHAT IS NEEDED', 1180, 300, { kind: 'teal', a: vis(t, T.adv2, T.copies, 0.3, 0.4), size: 18 }); }
    // certified copies, token advance
    L(W3(V(7.3, 0.12, FZ - 0.25)), { dx: -40, dy: -150 }, 'CERTIFIED COPIES', { side: -1, sub: 'WHERE YOU CAN' }, vis(t, T.copies + 0.4, T.token + 0.2, 0.3, 0.4));
    { const a = vis(t, T.token + 0.3, T.record + 0.4, 0.3, 0.4); L(W3(V(9.0, 0.62, FZ - 0.08)), { dx: 50, dy: -150 }, 'TOKEN ADVANCE', { side: 1, sub: ease(prog(t, T.set + 0.3, 0.3)) > 0.5 ? 'AFTER THE CHECK' : 'LOCKED' }, a);
      const c = vis(t, T.adv3, T.record + 0.4, 0.3, 0.4); if (c > 0) { env.chip('ADVOCATE HAS SEEN THE FULL SET', 1180, 300, { kind: 'teal', a: c, size: 18 }); const q = P(W3(V(9.0, 0.75, FZ - 0.08)));
        env.tick(q[0] - 60, q[1] - 40, 22, ease(prog(t, T.set, 0.45)) * c, COL.teal, 5); } }
    // title looks clean: the missing link returns (teal tick) · bridge: KHATA
    { const a = vis(t, T.clean + 0.3, to, 0.2, 0.4); if (a > 0) { const q = P(W3(links[1].userData.home)); env.ring(q, t, T.clean + 0.3, COL.teal, 10, 70); env.tick(q[0], q[1] - 46, 20, ease(prog(t, T.clean + 0.3, 0.45)) * a, COL.teal, 5); } }
    L(sheetPoint(khata, 0.5, 1.0, 0.02), { dx: 40, dy: -110 }, 'KHATA', { side: 1, sub: 'NEXT' }, vis(t, T.record + 0.6, to + 0.3, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['UNFOLD', 'SNAP'],
    keys: [
      K(from, 4, { dx: -1.0, fy: 0.8, fz: -0.6, yaw: -24, pitch: 30, dist: 36, ty: 560 }),
      K(at('S04_1') + 1.0, 4, { dx: -6.4, fy: 0.5, fz: PZ + 0.5, yaw: -28, pitch: 28, dist: 19, tx: 1170, ty: 590 }),
      K(T.docs, 4, { dx: -2.4, fy: 0.8, fz: -1.2, yaw: -25, pitch: 28, dist: 28, tx: 1180, ty: 580 }),
      K(T.mother + 1.0, 4, { dx: -1.6, fy: 0.8, fz: -1.3, yaw: -24, pitch: 27, dist: 27, tx: 1180, ty: 590 }),
      K(T.xfer, 4, { dx: -3.5, fy: 1.0, fz: -1.1, yaw: -25, pitch: 22, dist: 15.5, tx: 1170, ty: 600 }),
      K(T.reg, 4, { dx: -4.3, fy: 0.8, fz: 0.0, yaw: -26, pitch: 27, dist: 19, tx: 1170, ty: 590 }),
      K(T.fs[0], 4, { dx: -3.6, fy: 1.0, fz: -1.1, yaw: -25, pitch: 23, dist: 15.5, tx: 1160, ty: 600 }),
      K(T.fs[2], 4, { dx: -5.3, fy: 0.7, fz: -1.4, yaw: -24, pitch: 31, dist: 22, tx: 1180, ty: 590 }),
      K(T.s7, 4, { dx: 1.0, fy: 1.0, fz: -1.6, yaw: -22, pitch: 24, dist: 25, tx: 1180, ty: 600 }),
      K(T.s10 + 1.0, 4, { dx: 0.6, fy: 1.0, fz: -1.6, yaw: -22, pitch: 23.5, dist: 22.5, tx: 1180, ty: 600 }),
      K(T.c1, 4, { dx: 3.4, fy: 0.5, fz: FZ - 0.6, yaw: -24, pitch: 29, dist: 16, tx: 1170, ty: 600 }),
      K(T.behalf + 1.0, 4, { dx: 3.4, fy: 0.5, fz: FZ - 0.6, yaw: -24, pitch: 28.5, dist: 15.2, tx: 1160, ty: 600 }),
      K(T.s15, 4, { dx: 0.9, fy: 1.0, fz: -1.6, yaw: -22, pitch: 24, dist: 24, tx: 1180, ty: 600 }),
      K(T.ground, 4, { dx: PX + 0.3, fy: 0.4, fz: PZ + 0.3, yaw: -26, pitch: 34, dist: 17, tx: 1170, ty: 600 }),
      K(T.s19 - 0.2, 4, { dx: PX + 0.3, fy: 0.4, fz: PZ + 0.3, yaw: -26, pitch: 33, dist: 16, tx: 1170, ty: 600 }),
      K(T.s19 + 0.4, 4, { dx: 0.9, fy: 1.0, fz: -1.6, yaw: -22, pitch: 24, dist: 25, tx: 1180, ty: 600 }),
      K(T.question + 0.4, 4, { dx: 0.9, fy: 1.0, fz: -1.6, yaw: -22, pitch: 24, dist: 23.5, tx: 1180, ty: 600 }),
      K(T.family, 4, { dx: 5.5, fy: 0.5, fz: FZ - 0.6, yaw: -24, pitch: 28, dist: 15, tx: 1160, ty: 600 }),
      K(T.copies, 4, { dx: 7.3, fy: 0.4, fz: FZ - 0.6, yaw: -24, pitch: 30, dist: 15, tx: 1160, ty: 600 }),
      K(T.token, 4, { dx: 8.6, fy: 0.4, fz: FZ - 0.6, yaw: -24, pitch: 30, dist: 15, tx: 1160, ty: 600 }),
      K(T.clean, 4, { dx: 4.6, fy: 0.9, fz: -0.8, yaw: -22, pitch: 27, dist: 30, tx: 1180, ty: 590 }),
      K(Math.max(T.clean + 1.4, tl.end('S04_27') + 0.3), 4, { dx: 5.2, fy: 0.9, fz: -0.9, yaw: -22, pitch: 27, dist: 28.5, tx: 1180, ty: 590 }),
    ],
    heads: [
      [from, 'A problem on *paper*.', 'A plot can look perfect on the ground.'],
      [at('S04_2'), 'Title *documents*.', 'The papers that show ownership.'],
      [at('S04_3'), 'Sale deed, mother *deed*.', "The two you'll often hear."],
      [at('S04_4'), 'The sale deed *transfers*.', "From seller to buyer. Registered at the sub-registrar's office."],
      [at('S04_6'), 'What it *describes*.', 'Survey or site number, measurements, boundaries on each side.'],
      [at('S04_7'), 'The mother *deed*.', 'The earlier document: how the property came to the seller.'],
      [at('S04_8'), 'A chain of *ownership*.', 'Every link should connect: each seller is the buyer in the deed before.'],
      [at('S04_11'), 'Check 1: the *seller*.', 'Is the person taking your money the person named as owner?'],
      [at('S04_14'), "On the owner's *behalf*?", 'Ask why, and ask your advocate what papers that needs.'],
      [at('S04_15'), 'Check 2: the *details*.', 'Survey number, area and boundaries match across every document.'],
      [at('S04_17'), 'Walk the *boundary*.', 'With the papers in your hand.'],
      [at('S04_19'), 'Check 3: the *chain*.', 'Copies of every deed, not just the latest one.'],
      [at('S04_21'), 'Gaps are *questions*.', 'A missing link, a changed name or area: ask before you go further.'],
      [at('S04_22'), 'Check 4: family *property*.', 'Has every legal heir agreed to the sale?'],
      [at('S04_25'), 'Get certified *copies*.', 'Where you can.'],
      [at('S04_26'), 'No token *advance* yet.', 'Not before your advocate has seen the full set.'],
      [at('S04_27'), 'One more *record*.', "You'll be asked for it again and again."],
    ],
    figs: [
      [from, 'Station 04 · title documents · sample papers only · not to scale'],
      [at('S04_7'), 'The chain of ownership · sample deeds · not to scale'],
      [at('S04_11'), 'Four checks before you pay · sample papers · not to scale'],
      [at('S04_27'), 'Next: one more record'],
    ],
    notes: [
      [at('S04_4'), at('S04_7'), '[DEFINITIONS AND REGISTRATION: CONFIRM WITH AN ADVOCATE]'],
      [at('S04_8'), at('S04_11'), '[HOW FAR BACK TO CHECK THE CHAIN: ASK YOUR ADVOCATE]'],
      [at('S04_14'), at('S04_15'), "[SALE ON THE OWNER'S BEHALF (POWER OF ATTORNEY): CONFIRM WITH AN ADVOCATE]"],
      [at('S04_19'), at('S04_22'), '[HOW FAR BACK TO CHECK THE CHAIN: ASK YOUR ADVOCATE]'],
      [at('S04_22'), at('S04_25'), "[FAMILY PROPERTY, LEGAL HEIRS' CONSENT: CONFIRM WITH AN ADVOCATE]"],
      [at('S04_25'), at('S04_26'), "[CERTIFIED COPIES: ASK YOUR ADVOCATE / THE SUB-REGISTRAR'S OFFICE]"],
    ],
    words: ['paper', 'title', 'sale', 'mother', 'chain', 'seller', 'boundary', 'heir', 'certified', 'token', 'record'],
  };
}
