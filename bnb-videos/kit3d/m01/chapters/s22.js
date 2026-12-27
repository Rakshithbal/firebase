// S22 · Steel: grades, quantity, checking bars — lead verb TURN (precise mechanism: thin orange flow lines in the cut, a turning bar, a small
// geared balance), support UNFOLD (sample drawing, quote, test certificate, sign-off sheet) and PRINT (bar bending schedule printed flat).
// Script: scripts/M01/part_5.md § S22. Station 22 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S22_1–2   a concrete beam on two supports, cut open (hatched cap): "squeeze" → label-blue arrows press its ends (strong) ·
//             "pulled or bent" → a load arrow, the beam sags and a grey crack opens underneath (not red: physics, not a mistake)
//   S22_3–4   "steel goes inside": bars slide into the cut, the crack closes · "pulling forces": orange tension flow lines run outward
//             along the bottom bar (TURN) — "steel takes the pull"
//   S22_5     wide: footings, columns, beams, slab — leaders to the footing mat / column cage at the end of the station and to the beam
//   S22_6–12  grade: a ribbed bar turns close to camera, an orange GRADE MARK band (no number) · "not a shop decision" (struck chip) ·
//             a sample drawing unfolds: the engineer chooses, writes it on the drawing (teal) · "buy exactly": orange link drawing → bar ·
//             dealer's different bar: red cross, then teal "ask your engineer first"
//   S22_13–21 quantity: drawing + quote cards face each other; billed by weight; how many / size / long / bent chips; the bar bending
//             schedule prints row by row between them (PRINT), expected weight lights orange; an orange geared balance compares
//             schedule vs quote, tips either way: too little = safety (red), too much = your money (red)
//   S22_22–30 delivery: bundles land on timber supports; teal ticks for markings = drawing grade, sizes = bill, test certificate (sheet
//             unfolds) · surface: a lightly tanned bar stays neutral, a heavily flaking bar is the red mistake → ask your engineer (teal) ·
//             storage: off the ground, on supports, a tarp drops over, rain runs off
//   S22_31–35 in place: footing mat on cover blocks + column cage with a lap; an orange check line traces the cage, then teal ticks for
//             count, size, spacing, laps, cover blocks · engineer sign-off sheet (teal) · bridge: ghost concrete wraps the steel
// No grade numbers, bar sizes, weights or spacings anywhere: every value field is a blank dash, every document a sample.
// After `to`: the beam, bundles under the tarp and the cage (with its ghost concrete) stay static; flows, orange, rust, marks are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, secBox, cut, flowLine, gear, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const W3 = (x, y, z) => V(X + x, y, z);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.5, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8);
  const calm = std('#D8C9A4', 0.45, { metalness: 0.4 });          // the orange goes brass once the next idea takes it
  const grow = (o, u, axis = 'xyz') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(clamp01(u))); if (axis === 'y') o.scale.set(1, s, 1); else o.scale.setScalar(s); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setFlow = (g, a) => { if (!g) return; g.visible = a > 0.01; g.traverse((m) => { if (m.material) m.material.opacity = Math.max(0.001, a); }); };
  const ink = (a) => `rgba(21,21,21,${a})`;
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const docBase = (x, w, h, title) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.08, h * 0.13);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const lines = (x, w, h, y0, n, step = 0.065) => { for (let i = 0; i < n; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.08, h * (y0 + i * step), w * (0.78 - (i % 3) * 0.12), h * 0.018); } };
  const field = (x, w, h, label, y) => { x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText(label, w * 0.08, h * y); x.strokeStyle = ink(0.6); x.lineWidth = 2;
    x.strokeRect(w * 0.55, h * (y - 0.05), w * 0.36, h * 0.07); x.fillStyle = ink(0.45); x.fillText('—', w * 0.7, h * y); };
  const barX = (len, r, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat); m.rotation.z = Math.PI / 2; m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const barZ = (len, r, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const barY = (len, r, mat, x, y0, z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat); m.position.set(x, y0 + len / 2, z); m.castShadow = m.receiveShadow = true; return m; };

  // ---------- zones along the station (x offsets from X) ----------
  const BX = -6.6, BZ = -2.0;            // beam demo
  const GX = -1.7;                       // grade
  const QX = 3.4;                        // quantity
  const DX = 7.4, DZ = -2.2;             // delivery + storage
  const CX = 10.9, CZ = -2.0;            // in-place check (footing mat + column cage)

  // ===== A. beam demo (TURN in a CUT) =====
  const BL = 4.2, BH = 0.5, BD = 0.5, BTOP = 1.0;
  const sup = [-1.9, 1.9].map((dx) => { const s = span(BX + dx - 0.22, BX + dx + 0.22, 0, BTOP - BH, BZ - 0.32, BZ + 0.32, MAT.concrete, 0.02); root.add(s); return s; });
  const beamG = new THREE.Group(); beamG.position.set(BX, BTOP, BZ); root.add(beamG);
  const half = (sgn) => { const g = new THREE.Group(); beamG.add(g); const x0 = sgn < 0 ? -BL / 2 : 0, x1 = sgn < 0 ? 0 : BL / 2;
    const b = secBox([x0, -BH, -BD / 2], [x1, 0, BD / 2], MAT.concrete, MAT.concreteCut); g.add(b); cut(g, { axis: 'z', at: 0, keep: -1, capMat: MAT.concreteCut }); return g; };
  const hL = half(-1), hR = half(1);
  // steel that slides into the cut (lies just in front of the cap face): bottom bar (the hero), a thin top bar, stirrups
  const bars = new THREE.Group(); beamG.add(bars);
  bars.add(barX(BL - 0.2, 0.04, steelMat, 0, -BH + 0.09, 0.045), barX(BL - 0.2, 0.022, steelMat, 0, -0.09, 0.03));
  for (let i = 0; i < 13; i++) bars.add(span(-1.8 + i * 0.3 - 0.009, -1.8 + i * 0.3 + 0.009, -BH + 0.06, -0.06, 0.012, 0.024, steelMat, 0.003));
  // arrows: squeeze (label blue, ends pressed inward), load (label blue, down at mid-span), tension (orange, outward along the bottom bar)
  const squeeze = new THREE.Group(); root.add(squeeze);
  [-1, 1].forEach((s) => squeeze.add(flowLine([V(BX + s * 3.05, BTOP - BH / 2, BZ + 0.05), V(BX + s * 2.2, BTOP - BH / 2, BZ + 0.05)], { color: PP.label, width: 0.07, dash: 0.2, gap: 0.08, arrows: 1, opacity: 0.999 })));
  const load = flowLine([V(BX, BTOP + 1.25, BZ + 0.05), V(BX, BTOP + 0.08, BZ + 0.05)], { color: PP.label, width: 0.07, dash: 0.2, gap: 0.08, arrows: 1, opacity: 0.999 }); root.add(load);
  const tens = [-1, 1].map((s) => { const g = new THREE.Group(); const f = flowLine([V(s * 0.1, -BH + 0.09, 0.095), V(s * 1.95, -BH + 0.09, 0.095)], { color: PP.orange, width: 0.055, dash: 0.16, gap: 0.1, arrows: 2, opacity: 0.999 });
    g.add(f); beamG.add(g); return { g, f }; });
  const crackLine = new THREE.Group(); beamG.add(crackLine);      // a thin grey line marking the opened crack on the cap face
  { const pts = [[0, -BH + 0.01], [0.03, -BH + 0.12], [-0.02, -BH + 0.22], [0.02, -BH + 0.3]]; const m = new THREE.MeshBasicMaterial({ color: '#2B2B2B', transparent: true, opacity: 0.9 });
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1]; const l = Math.hypot(c - a, d - b); const me = new THREE.Mesh(new THREE.PlaneGeometry(0.018, l), m); me.position.set((a + c) / 2, (b + d) / 2, 0.004); me.rotation.z = -Math.atan2(c - a, d - b); crackLine.add(me); } }

  // ===== C/E (built early so S22_5 can point at it): in-place cage =====
  const cg = new THREE.Group(); cg.position.set(CX, 0, CZ); root.add(cg);
  cg.add(span(-1.0, 1.0, 0, 0.08, -1.0, 1.0, MAT.pcc, 0.02));
  const covers = []; [-0.6, 0, 0.6].forEach((x) => [-0.6, 0, 0.6].forEach((z) => { const b = block(0.09, 0.09, 0.09, MAT.concrete, { r: 0.01, at: V(x, 0.125, z) }); cg.add(b); covers.push(b); }));
  const matG = new THREE.Group(); cg.add(matG);
  const MATN = 7; for (let i = 0; i < MATN; i++) { const p = -0.78 + (i * 1.56) / (MATN - 1); matG.add(barX(1.75, 0.02, steelMat, 0, 0.19, p), barZ(1.75, 0.02, steelMat, p, 0.23, 0)); }
  const colG = new THREE.Group(); cg.add(colG);
  const CS = 0.15, CI = 0.115, LAP0 = 1.15, LAP1 = 1.55;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { colG.add(barY(LAP1 - 0.2, 0.022, steelMat, a * CS, 0.2, b * CS)); colG.add(barY(2.75 - LAP0, 0.022, steelMat, a * CI, LAP0, b * CI)); });
  const ties = new THREE.Group(); colG.add(ties);
  for (let y = 0.4; y <= 2.65; y += 0.22) { const r = y < LAP1 ? CS + 0.025 : CI + 0.025; [[0, r], [0, -r]].forEach(([dx, dz]) => ties.add(span(-r, r, y - 0.008, y + 0.008, dz - 0.008, dz + 0.008, steelMat, 0.003)));
    [[r], [-r]].forEach(([dx]) => ties.add(span(dx - 0.008, dx + 0.008, y - 0.008, y + 0.008, -r, r, steelMat, 0.003))); }
  const colCovers = []; [0.75, 2.05].forEach((y) => { const r = y < LAP1 ? CS + 0.06 : CI + 0.06; [[0, r, 0], [r, 0, Math.PI / 2]].forEach(([dx, dz, ry]) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 14), MAT.concrete); c.rotation.x = Math.PI / 2; c.rotation.z = ry; c.position.set(dx, y, dz); c.castShadow = true; colG.add(c); colCovers.push(c); }); });
  // orange check line: around the mat, then up the cage (the one idea at S22_31)
  const scan = flowLine([V(-0.85, 0.27, 0.86), V(0.85, 0.27, 0.86), V(0.85, 0.27, 0.2), V(0.2, 0.4, 0.2), V(0.2, 1.4, 0.2), V(0.16, 2.6, 0.16)], { color: PP.orange, width: 0.05, dash: 0.14, gap: 0.08, normal: V(0.3, 0.3, 1), opacity: 0.999 }); cg.add(scan);
  // ghost concrete that will wrap the cage (bridge to S23)
  const ghostMat = new THREE.MeshStandardMaterial({ color: PP.concrete, roughness: 0.9, transparent: true, opacity: 0, depthWrite: false });
  const ghost = new THREE.Group(); ghost.add(span(-0.92, 0.92, 0.09, 0.5, -0.92, 0.92, ghostMat, 0.02), span(-0.24, 0.24, 0.5, 2.72, -0.24, 0.24, ghostMat, 0.02)); cg.add(ghost);
  ghost.children.forEach((m) => (m.castShadow = false));
  const signoff = unfoldSheet({ w: 0.75, h: 0.95, angle: 0, base: 0.35, px: 220, draw: (x, w, h) => { docBase(x, w, h, 'INSPECTION'); lines(x, w, h, 0.24, 3);
    ['COUNT', 'SIZE', 'SPACING', 'LAPS', 'COVER'].forEach((s, i) => { const y = 0.46 + i * 0.075; x.strokeStyle = ink(0.6); x.lineWidth = 2; x.strokeRect(w * 0.08, h * (y - 0.04), h * 0.05, h * 0.05); x.fillStyle = ink(0.7); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText(s, w * 0.22, h * y); });
    x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.045)}px Plex`; x.fillText('ENGINEER · SIGN-OFF', w * 0.08, h * 0.88); } });
  signoff.position.set(CX + 2.6, 0, CZ + 1.0); signoff.rotation.y = -0.3; root.add(signoff);

  // ===== B. grade =====
  const gb = new THREE.Group(); gb.position.set(GX, 1.3, -1.1); root.add(gb);
  const gbody = new THREE.Group(); gb.add(gbody);
  gbody.add(barX(3.0, 0.1, steelMat, 0, 0, 0));
  for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.03, 16), steelMat); r.rotation.z = Math.PI / 2; r.rotation.y = 0.35; r.position.x = -1.42 + i * 0.112; r.castShadow = true; gbody.add(r); }
  gbody.add(span(-1.5, 1.5, -0.016, 0.016, 0.095, 0.125, steelMat, 0.006), span(-1.5, 1.5, -0.016, 0.016, -0.125, -0.095, steelMat, 0.006));
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.128, 0.46, 20), M.orange); band.rotation.z = Math.PI / 2; band.position.x = 0.65; gbody.add(band);
  const gDraw = unfoldSheet({ w: 1.5, h: 1.1, angle: 0, base: 0.45, px: 240, draw: (x, w, h) => { docBase(x, w, h, 'STRUCTURAL DRAWING');
    x.strokeStyle = ink(0.75); x.lineWidth = 3; x.strokeRect(w * 0.08, h * 0.22, w * 0.84, h * 0.2); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.1, h * 0.38); x.lineTo(w * 0.9, h * 0.38); x.moveTo(w * 0.1, h * 0.26); x.lineTo(w * 0.9, h * 0.26); x.stroke();
    for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(w * (0.12 + i * 0.065), h * 0.24); x.lineTo(w * (0.12 + i * 0.065), h * 0.4); x.stroke(); }
    lines(x, w, h, 0.5, 2); field(x, w, h, 'STEEL GRADE', 0.7); x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('AS SPECIFIED BY THE ENGINEER', w * 0.08, h * 0.82); } });
  gDraw.position.set(GX + 2.55, 0, -2.5); root.add(gDraw);
  const dealer = new THREE.Group(); dealer.position.set(GX - 0.3, 0.085, 1.55); root.add(dealer);
  dealer.add(barX(2.3, 0.075, steelMat, 0, 0, 0)); { const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.36, 18), std(PP.label, 0.6)); b2.rotation.z = Math.PI / 2; b2.position.x = 0.55; dealer.add(b2); }

  // ===== C. quantity =====
  const qDraw = unfoldSheet({ w: 1.3, h: 1.0, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { docBase(x, w, h, 'DRAWING');
    x.strokeStyle = ink(0.75); x.lineWidth = 3; [[0.1, 0.25, 0.8, 0.25], [0.1, 0.36, 0.55, 0.36], [0.55, 0.36, 0.55, 0.5]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(w * a, h * b); x.lineTo(w * c, h * d); x.stroke(); });
    x.strokeRect(w * 0.66, h * 0.33, w * 0.16, h * 0.18); lines(x, w, h, 0.62, 3); } });
  qDraw.position.set(QX - 1.95, 0, -2.15); qDraw.rotation.y = 0.5; root.add(qDraw);
  const qQuote = unfoldSheet({ w: 1.3, h: 1.0, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { docBase(x, w, h, 'QUOTE'); lines(x, w, h, 0.24, 5); field(x, w, h, 'STEEL · BY WEIGHT', 0.66); field(x, w, h, 'RATE', 0.8); } });
  qQuote.position.set(QX + 1.95, 0, -2.15); qQuote.rotation.y = -0.5; root.add(qQuote);
  // the bar bending schedule, printed flat between them, row by row
  const LW = 2.3, RH = 0.27, LZ0 = -0.78;
  const rowPlane = (draw, i) => { const p = printPlane(LW, RH, draw, { px: 220, y: 0.004 }); p.position.set(QX, 0.004, LZ0 - RH / 2 - (6 - i) * RH); p.material.opacity = 0; root.add(p); return p; };
  const chalkA = (a) => `rgba(238,243,250,${a})`, labelA = (a) => `rgba(143,179,218,${a})`;
  const COLS = [0.04, 0.2, 0.5, 0.66, 0.82];
  const head = rowPlane((x, w, h) => { x.fillStyle = chalkA(0.95); x.font = `600 ${Math.round(h * 0.42)}px Plex`; x.fillText('BAR BENDING SCHEDULE · SAMPLE', w * 0.03, h * 0.62); x.fillStyle = chalkA(0.8); x.fillRect(0, h - 3, w, 3); }, 0);
  const colsRow = rowPlane((x, w, h) => { x.fillStyle = labelA(0.95); x.font = `500 ${Math.round(h * 0.34)}px Plex`; ['MARK', 'SHAPE', 'NO.', 'SIZE', 'LENGTH'].forEach((s, i) => x.fillText(s, w * COLS[i], h * 0.62)); x.fillStyle = labelA(0.5); x.fillRect(0, h - 2, w, 2); }, 1);
  const shapes = [(x, a, b, c) => { x.moveTo(a, c); x.lineTo(b, c); }, (x, a, b, c, h) => { x.moveTo(a, c - h * 0.3); x.lineTo(a, c); x.lineTo(b, c); }, (x, a, b, c, h) => { x.moveTo(a, c - h * 0.3); x.lineTo(a, c); x.lineTo(b, c); x.lineTo(b, c - h * 0.3); },
    (x, a, b, c, h) => { x.rect(a + (b - a) * 0.25, c - h * 0.42, (b - a) * 0.5, h * 0.42); }];
  const rows = ['A', 'B', 'C', 'D'].map((mk, i) => rowPlane((x, w, h) => { x.fillStyle = chalkA(0.92); x.font = `600 ${Math.round(h * 0.38)}px Plex`; x.fillText(mk, w * 0.06, h * 0.64);
    x.strokeStyle = chalkA(0.92); x.lineWidth = 4; x.beginPath(); shapes[i](x, w * 0.2, w * 0.42, h * 0.72, h); x.stroke();
    x.fillStyle = chalkA(0.6); [2, 3, 4].forEach((k) => x.fillText('—', w * COLS[k] + 6, h * 0.64)); x.fillStyle = labelA(0.3); x.fillRect(0, h - 2, w, 2); }, 2 + i));
  const wRow = (c) => (x, w, h) => { x.fillStyle = c; x.font = `600 ${Math.round(h * 0.4)}px Plex`; x.fillText('EXPECTED WEIGHT', w * 0.04, h * 0.64); x.fillText('—', w * 0.82, h * 0.64); x.strokeStyle = c; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); };
  const weightC = rowPlane(wRow(chalkA(0.95)), 6), weightO = rowPlane(wRow('rgba(239,75,6,1)'), 6); weightO.position.y = 0.0048;
  // the geared balance (orange: the comparison) behind the schedule
  const bal = new THREE.Group(); bal.position.set(QX, 0, -3.55); root.add(bal);
  bal.add(span(-0.45, 0.45, 0, 0.08, -0.3, 0.3, MAT.concrete, 0.02), span(-0.05, 0.05, 0.08, 1.75, -0.05, 0.05, steelMat, 0.01));
  const BTY = 1.78, BAR = 1.0;
  const balBeam = new THREE.Group(); balBeam.position.set(0, BTY, 0); bal.add(balBeam);
  const beamMesh = block(2 * BAR + 0.1, 0.06, 0.08, M.orange, { r: 0.012 }); balBeam.add(beamMesh);
  const gr = gear({ r: 0.17, teeth: 10, thick: 0.05, hole: 0.04, mat: M.orange }); gr.position.set(0, BTY, 0.07); bal.add(gr);
  const pans = [-1, 1].map((s) => { const g = new THREE.Group(); bal.add(g);
    g.add(span(-0.006, 0.006, -0.62, 0, -0.006, 0.006, steelMat, 0.002)); const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.05, 28), steelMat); pan.position.y = -0.64; pan.castShadow = true; g.add(pan);
    if (s < 0) for (let i = 0; i < 6; i++) g.add(barX(0.5, 0.018, steelMat, 0, -0.595 + (i % 2) * 0.034, -0.08 + Math.floor(i / 2) * 0.08));
    else g.add(block(0.42, 0.06, 0.3, std('#F3EFE6', 0.9), { r: 0.006, at: V(0, -0.585, 0) }));
    return g; });
  const balMeshes = [beamMesh, gr];

  // ===== D. delivery + storage =====
  const dl = new THREE.Group(); dl.position.set(DX, 0, DZ); root.add(dl);
  const sleepers = [-1.0, 0, 1.0].map((x) => { const s = span(x - 0.13, x + 0.13, 0, 0.16, -0.75, 0.75, timberMat, 0.02); dl.add(s); return s; });
  const bundles = [-0.36, 0.36].map((z) => { const g = new THREE.Group(); g.position.set(0, 0, z); dl.add(g);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.add(barX(2.8, 0.026, steelMat, (i % 2) * 0.05 - 0.02, 0.19 + j * 0.054, -0.09 + i * 0.058 + (j % 2) * 0.02));
    [-0.7, 0.7].forEach((x) => g.add(span(x - 0.02, x + 0.02, 0.15, 0.35, -0.15, 0.15, std('#3C3A36', 0.7), 0.01)));
    const tag = span(1.42, 1.45, 0.2, 0.34, -0.08, 0.08, std(PP.label, 0.6), 0.004); g.add(tag); return g; });
  const cert = unfoldSheet({ w: 0.72, h: 0.95, angle: 0, base: 0.35, px: 220, draw: (x, w, h) => { docBase(x, w, h, 'TEST CERTIFICATE'); lines(x, w, h, 0.25, 7); field(x, w, h, 'GRADE', 0.8); } });
  cert.position.set(DX + 2.0, 0, DZ + 0.35); cert.rotation.y = -0.25; root.add(cert);
  const tarpMat = std('#4E6A5F', 0.85, { side: THREE.DoubleSide });
  const tarp = new THREE.Group(); tarp.position.set(0, 0, 0); dl.add(tarp);
  tarp.add(span(-1.55, 1.55, 0.4, 0.425, -0.66, 0.66, tarpMat, 0.01));
  [-1, 1].forEach((s) => { const d = span(-1.55, 1.55, -0.13, 0.13, -0.012, 0.012, tarpMat, 0.005); d.rotation.x = s * 0.5; d.position.set(0, 0.29, s * 0.72); tarp.add(d); });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const drops = []; { const r = rng(22); for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(-1.5, 1.5, r()), lerp(-0.6, 0.6, r()), r(), 0.8 + r() * 0.5]; dl.add(d); drops.push(d); } }
  // surface: a lightly tanned bar (neutral) and a heavily flaking bar (the mistake) in the front row
  const SZ = 1.75;
  const light = new THREE.Group(); light.position.set(DX - 0.7, 0.06, SZ); root.add(light); light.add(barX(1.9, 0.055, std('#8D7462', 0.6, { metalness: 0.2 }), 0, 0, 0));
  const rusty = new THREE.Group(); rusty.position.set(DX + 1.0, 0.06, SZ + 0.1); root.add(rusty); rusty.add(barX(1.9, 0.055, std('#6E3418', 0.95), 0, 0, 0));
  { const r = rng(9); const fm = [std('#9A4A22', 0.95), std('#5A2812', 0.95), std('#B0602C', 0.95)];
    for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, x = lerp(-0.9, 0.9, r()); const f = new THREE.Mesh(new THREE.BoxGeometry(0.04 + r() * 0.05, 0.012, 0.03 + r() * 0.04), fm[i % 3]);
      f.position.set(x, Math.cos(a) * 0.058, Math.sin(a) * 0.058); f.rotation.set(a, r() * 2, 0); f.rotation.order = 'XYZ'; rusty.add(f); } }

  // ---------- timing ----------
  const tSq = at('S22_1', 'squeeze'), tPull = at('S22_2', 'pulled'), tSteel = at('S22_3', 'steel'), tTens = at('S22_4', 'pulling');
  const tGrade = at('S22_6', 'grade'), tMark = at('S22_7', 'marked'), tEng = at('S22_10', 'engineer'), tDrw = at('S22_10', 'drawing'), tExact = at('S22_11', 'exactly'), tDealer = at('S22_12', 'dealer'), tAsk = at('S22_12', 'ask');
  const tQty = at('S22_13', 'quantity'), tWeight = at('S22_14', 'weight'), tBBS = at('S22_16', 'schedule'), tList = at('S22_17', 'list'), tExp = at('S22_17', 'expected'), tQuote = at('S22_18', 'quote');
  const tGap = at('S22_19', 'gap'), tLittle = at('S22_20', 'little'), tMuch = at('S22_21', 'much');
  const tArr = at('S22_22', 'arrives'), tMarks = at('S22_23', 'markings'), tSizes = at('S22_24', 'sizes'), tCert = at('S22_25', 'certificate');
  const tSurf = at('S22_26', 'surface'), tFilm = at('S22_27', 'film'), tRust = at('S22_28', 'rust'), tEng2 = at('S22_29', 'engineer');
  const tGround = at('S22_30', 'ground'), tCover = at('S22_30', 'covered'), tRain = at('S22_30', 'rain');
  const tCheck = at('S22_31', 'checked'), tC = ['count', 'size', 'spacing', 'laps', 'blocks'].map((w) => at('S22_32', w)), tSign = at('S22_33', 'sign'), tWrap = at('S22_35', 'concrete');

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9, live = on && t < to;
    // ----- beam -----
    [...sup].forEach((s) => (s.visible = on)); beamG.visible = on;
    const bend = 4.2 * ease(prog(tt, tPull, 0.9)) * (1 - ease(prog(tt, tSteel + 0.35, 1.0))) + 0.7 * vis(tt, tTens - 0.1, at('S22_5') + 0.4, 0.6, 0.8);
    const th = bend * D2R; hL.rotation.z = -th; hR.rotation.z = th; beamG.position.y = BTOP - (BL / 2) * Math.sin(th);
    crackLine.visible = live && bend > 1.2; crackLine.scale.set(1, clamp01((bend - 1.2) / 2.5), 1);
    { const u = ease(prog(tt, tSteel, 0.9)); bars.visible = u > 0.001; bars.position.x = -4.6 * (1 - u); }
    setFlow(squeeze, live ? vis(t, tSq - 0.25, tPull - 0.1, 0.35, 0.3) : 0);
    { const a = live ? vis(t, tPull - 0.25, tSteel + 0.5, 0.35, 0.4) + vis(t, tTens - 0.3, at('S22_5') + 0.3, 0.35, 0.4) : 0; setFlow(load, Math.min(1, a)); }
    tens.forEach(({ g, f }, i) => { const a = live ? vis(t, tTens - 0.1, at('S22_6'), 0.4, 0.5) : 0; setFlow(f, a); g.position.x = (i ? 1 : -1) * (((t * 0.32) % 0.26 + 0.26) % 0.26); });
    // ----- grade -----
    { const u = on ? prog(t, tGrade - 0.3, 0.6) : 0; const out = ease(prog(t, tQty, 0.7)); gb.visible = u > 0.001 && out < 0.999; gb.scale.setScalar(Math.max(0.001, easeOut(u) * (1 - out)));
      gbody.rotation.x = t * 0.75; band.visible = t >= tMark - 0.1; band.material = t < tQty ? M.orange : calm; }
    grow(gDraw, on ? prog(t, tEng - 0.2, 0.4) * (1 - ease(prog(t, tQty + 0.4, 0.6))) : 0); setAngle(gDraw, 80 * ease(prog(tt, tEng, 0.8)) * (1 - ease(prog(t, tQty - 0.2, 0.7))));
    { const u = prog(tt, tDealer, 0.55); const out = ease(prog(t, tQty - 0.2, 0.5)); dealer.visible = live && u > 0 && out < 0.999; snap(dealer, Math.min(1, Math.max(0, u)), { drop: 0.6, settle: 0.015 }); dealer.scale.set(1, Math.max(0.001, 1 - out), 1); }
    // ----- quantity -----
    grow(qDraw, on ? prog(t, tQty - 0.1, 0.4) : 0); setAngle(qDraw, 78 * ease(prog(tt, tQty + 0.1, 0.8)));
    grow(qQuote, on ? prog(t, tWeight - 0.4, 0.4) : 0); setAngle(qQuote, 78 * ease(prog(tt, tWeight - 0.2, 0.8)));
    const rp = (p, t0) => { const a = on ? ease(prog(t, t0, 0.5)) : 0; p.visible = a > 0.003; p.material.opacity = a; };
    rp(head, tBBS - 0.2); rp(colsRow, tBBS + 0.15); rows.forEach((p, i) => rp(p, tList + i * 0.22)); rp(weightC, tExp);
    { const a = on ? vis(t, tExp, tQuote + 0.2, 0.4, 0.4) : 0; weightO.visible = a > 0.003; weightO.material.opacity = a; }
    { const u = on ? prog(t, tWeight - 0.2, 0.6) : 0; grow(bal, u, 'y'); balMeshes.forEach((m) => (m.material = t >= tQuote - 0.1 && t < tArr ? M.orange : calm));
      const e = (a, d = 0.6) => ease(prog(tt, a, d)); const phi = 0.16 * (e(tGap) - 2 * e(tGap + 0.75) + e(tGap + 1.5)) + 0.14 * e(tLittle) - 0.28 * e(tMuch) + 0.14 * e(tArr);
      balBeam.rotation.z = phi; gr.rotation.z = phi * 6; pans.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * BAR * Math.cos(phi), BTY + s * BAR * Math.sin(phi), 0); }); }
    // ----- delivery -----
    dl.visible = on && t >= tArr - 0.3; sleepers.forEach((s, i) => pop(s, tt, tArr - 0.3 + i * 0.08, 0.4, 0.5)); bundles.forEach((g, i) => pop(g, tt, tArr + 0.1 + i * 0.18, 0.55, 0.9));
    grow(cert, on ? prog(t, tCert - 0.3, 0.4) : 0); setAngle(cert, 78 * ease(prog(tt, tCert - 0.1, 0.8)));
    { const u = on ? prog(t, tSurf - 0.2, 0.5) : 0; grow(light, u); }
    { const u = on ? prog(t, tSurf, 0.5) : 0; const out = ease(prog(t, at('S22_30') - 0.2, 0.5)); grow(rusty, u * (1 - out)); }
    pop(tarp, tt, tCover - 0.15, 0.6, 1.2);
    { const ra = live ? vis(t, tRain - 0.1, at('S22_31') - 0.2, 0.3, 0.5) : 0; rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 2.2 - ((((t * sp * 2.0 + ph * 2.2) % 2.2) + 2.2) % 2.2); d.position.set(x, y + 0.45, z); }); }
    // ----- cage -----
    cg.visible = on; setFlow(scan, live ? vis(t, tCheck - 0.2, tC[0] + 0.2, 0.4, 0.4) : 0);
    grow(signoff, on ? prog(t, tSign - 0.3, 0.4) : 0); setAngle(signoff, 78 * ease(prog(tt, tSign - 0.1, 0.8)));
    { const a = on ? ease(prog(t, tWrap - 0.1, 1.2)) : 0; ghostMat.opacity = 0.32 * a; ghost.visible = a > 0.003; }
  }

  // ---------- 2D ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, end = to - 0.1;
    // beam
    L(W3(BX + 2.2, BTOP - 0.1, BZ + 0.1), { dx: 70, dy: -120 }, 'SQUEEZED · STRONG', { side: 1 }, vis(t, tSq + 0.1, tPull, 0.3, 0.3));
    { const a = vis(t, tPull + 0.3, tSteel + 0.4, 0.3, 0.3); L(W3(BX, BTOP - BH - 0.05, BZ + 0.1), { dx: 60, dy: 90 }, 'PULLED · CRACKS', { side: 1, sub: 'BENT UNDER LOAD' }, a); }
    L(W3(BX - 1.2, BTOP - BH + 0.09, BZ + 0.1), { dx: -40, dy: -170 }, 'STEEL TAKES THE PULL', { side: -1, color: COL.orange }, vis(t, tTens + 0.2, at('S22_4') + 1.6, 0.3, 0.4));
    // S22_5: everything depends on the bars
    [['footings', W3(CX - 0.6, 0.25, CZ + 0.8), { dx: -40, dy: -150 }, 'FOOTINGS'], ['columns', W3(CX + 0.15, 2.3, CZ), { dx: 40, dy: -90 }, 'COLUMNS'], ['beams', W3(BX, BTOP + 0.05, BZ), { dx: 40, dy: -130 }, 'BEAMS']]
      .forEach(([w, p, d, s]) => L(p, d, s, { side: d.dx < 0 ? -1 : 1 }, vis(t, at('S22_5', w), at('S22_6') + 0.2, 0.3, 0.35)));
    env.chip('SLAB', 1190, 300, { a: vis(t, at('S22_5', 'slab'), at('S22_6') + 0.2, 0.3, 0.35), size: 20 });
    // grade
    { const a = vis(t, tMark + 0.2, tQty, 0.3, 0.4); L(W3(GX + 0.65, 1.45, -1.1), { dx: 60, dy: -130 }, 'GRADE MARK', { side: 1, color: COL.orange, sub: 'USUALLY ON THE BAR ITSELF' }, a); }
    { const a = vis(t, at('S22_8', 'strength'), at('S22_9'), 0.3, 0.35); L(W3(GX - 1.0, 1.2, -1.1), { dx: -40, dy: 120 }, 'THE STRENGTH IT IS MADE FOR', { side: -1 }, a); }
    { const a = vis(t, at('S22_9', 'shop'), at('S22_10') + 0.5, 0.3, 0.4); if (a > 0) { const x = 1240, y = 250, cw = env.chip('SHOP DECISION', x, y, { a, size: 20 }); const k = ease(prog(t, at('S22_9', 'not'), 0.4));
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + (cw + 12) * k, y); ctx.stroke(); ctx.restore(); } }
    L(sheetPoint(gDraw, 0.5, 1.0, 0.02), { dx: 50, dy: -110 }, 'YOUR ENGINEER CHOOSES', { side: 1, color: COL.teal, sub: 'WRITTEN ON THE DRAWING' }, vis(t, tEng + 0.4, tDealer, 0.3, 0.4));
    { const a = vis(t, tExact, tDealer + 0.2, 0.3, 0.4); if (a > 0) { const p = env.proj(sheetPoint(gDraw, 0.73, 0.33, 0.03)), q = env.proj(W3(GX + 0.65, 1.3, -1.0)); const k = ease(prog(t, tExact, 0.6));
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.orange; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(lerp(p[0], q[0], k), lerp(p[1], q[1], k)); ctx.stroke(); ctx.restore();
      env.ring(p, t, tExact, COL.orange, 10, 60); env.chip('BUY EXACTLY THIS', (p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 50, { a: a * k, kind: 'orange', align: 'center', size: 18 }); } }
    { const a = vis(t, tDealer + 0.4, at('S22_13') - 0.3, 0.3, 0.3); if (a > 0) { const q = env.proj(W3(GX - 0.3 + 0.55, 0.2, 1.55)); env.cross(q[0], q[1] - 40, 16, a * ease(prog(t, at('S22_12', 'different'), 0.4)));
      L(W3(GX - 0.3 - 0.6, 0.15, 1.55), { dx: -40, dy: -170 }, 'DEALER: DIFFERENT GRADE', { side: -1, color: COL.red }, a); } }
    L(W3(GX - 0.3 + 0.9, 0.15, 1.55), { dx: 80, dy: -140 }, 'ASK YOUR ENGINEER FIRST', { side: 1, color: COL.teal }, vis(t, tAsk + 0.2, at('S22_13') - 0.3, 0.3, 0.3));
    // quantity
    env.chip('BILLED BY WEIGHT', 1180, 250, { a: vis(t, tWeight, tBBS, 0.3, 0.4), size: 20 });
    { const q = env.proj(sheetPoint(qDraw, 0.5, 1.0, 0.02)); [['many', 'HOW MANY'], ['size', 'WHAT SIZE'], ['long', 'HOW LONG'], ['bent', 'HOW BENT']].forEach(([w, s], i) =>
      env.chip(s, q[0] - 30, q[1] - 170 + i * 44, { a: vis(t, at('S22_15', w), tBBS + 0.3, 0.25, 0.4), align: 'right', size: 18 })); }
    L(W3(QX - 0.9, 0.01, LZ0 - 6.5 * RH), { dx: -60, dy: -120 }, 'BAR BENDING SCHEDULE', { side: -1, sub: 'ASK YOUR ENGINEER' }, vis(t, tBBS + 0.3, tQuote, 0.3, 0.4));
    L(W3(QX + 0.95, 0.01, LZ0 - 0.5 * RH), { dx: 90, dy: 50 }, 'EXPECTED WEIGHT', { side: 1, color: COL.orange }, vis(t, tExp + 0.3, tQuote + 0.2, 0.3, 0.4));
    { const a = vis(t, tQuote + 0.1, tArr, 0.3, 0.4); L(W3(QX - BAR, BTY - 0.66, -3.55), { dx: -50, dy: -110 }, 'SCHEDULE', { side: -1 }, a); L(W3(QX + BAR, BTY - 0.66, -3.55), { dx: 50, dy: -110 }, 'QUOTE', { side: 1 }, a); }
    env.chip('A BIG GAP IS WORTH A QUESTION', 1180, 250, { a: vis(t, tGap, tLittle, 0.3, 0.3), size: 18 });
    { const a = vis(t, tLittle + 0.2, tArr, 0.3, 0.4); const q = env.proj(W3(QX - BAR, BTY - 0.2, -3.55)); env.chip('TOO LITTLE · SAFETY PROBLEM', q[0] + 40, q[1] - 190, { a, kind: 'red', align: 'center', size: 18 }); }
    { const a = vis(t, tMuch + 0.2, tArr, 0.3, 0.4); const q = env.proj(W3(QX + BAR, BTY - 0.2, -3.55)); env.chip('TOO MUCH · YOUR MONEY', q[0] + 20, q[1] - 200, { a, kind: 'red', align: 'center', size: 18 }); }
    // delivery checks (teal ticks)
    const chk = (p, t0, t1, text, d, side) => { const a = vis(t, t0, t1, 0.3, 0.4); if (a <= 0) return; const q = env.proj(p); env.ring(q, t, t0, COL.teal, 8, 50); env.tick(q[0], q[1], 16, ease(prog(t, t0, 0.45)) * a, COL.teal, 4); L(q, d, text, { side, color: COL.teal }, a * ease(prog(t, t0 + 0.25, 0.3))); };
    chk(W3(DX + 1.46, 0.3, DZ + 0.36), tMarks, tSurf, 'MARKINGS = DRAWING GRADE', { dx: 60, dy: -150 }, 1);
    chk(W3(DX - 1.4, 0.27, DZ + 0.36), tSizes, tSurf, 'SIZES = BILL', { dx: -50, dy: -120 }, -1);
    chk(sheetPoint(cert, 0.5, 0.75, 0.03), tCert + 0.2, tSurf, 'TEST CERTIFICATE', { dx: 60, dy: -110 }, 1);
    L(W3(DX - 0.7, 0.12, SZ), { dx: 30, dy: 110 }, 'LIGHT BROWN FILM · COMMON', { side: 1 }, vis(t, tFilm, at('S22_30'), 0.3, 0.4));
    { const a = vis(t, tRust, at('S22_30') - 0.1, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(DX + 1.0, 0.2, SZ + 0.1)); env.cross(q[0], q[1] - 50, 16, a); L(W3(DX + 1.5, 0.12, SZ + 0.1), { dx: 60, dy: -150 }, 'HEAVY, FLAKING RUST', { side: 1, color: COL.red }, a); } }
    L(W3(DX + 0.4, 0.12, SZ + 0.1), { dx: 20, dy: -240 }, 'ASK YOUR ENGINEER BEFORE USING IT', { side: 1, color: COL.teal }, vis(t, tEng2, at('S22_30') - 0.1, 0.3, 0.4));
    L(W3(DX + 1.0, 0.08, DZ + 0.75), { dx: 60, dy: -60 }, 'OFF THE GROUND · ON SUPPORTS', { side: 1, color: COL.teal }, vis(t, tGround, at('S22_31'), 0.3, 0.4));
    L(W3(DX - 0.6, 0.44, DZ), { dx: -60, dy: -130 }, 'COVERED FROM RAIN', { side: -1, color: COL.teal }, vis(t, tCover + 0.4, at('S22_31'), 0.3, 0.4));
    // in place
    L(W3(CX + 0.2, 1.4, CZ + 0.2), { dx: 80, dy: -150 }, 'CHECKED IN PLACE', { side: 1, color: COL.orange, sub: 'BEFORE ANY CONCRETE' }, vis(t, tCheck + 0.2, tC[0] + 0.2, 0.3, 0.3));
    const pts = [[W3(CX + 0.4, 0.23, CZ + 0.78), 'COUNT', { dx: 70, dy: 90 }, 1], [W3(CX - 0.78, 0.2, CZ + 0.6), 'SIZE', { dx: -40, dy: 90 }, -1], [W3(CX - 0.2, 1.9, CZ + 0.17), 'SPACING', { dx: -90, dy: -60 }, -1],
      [W3(CX + 0.15, (LAP0 + LAP1) / 2, CZ + 0.15), 'LAPS', { dx: 110, dy: -40 }, 1], [W3(CX + 0.21, 0.75, CZ), 'COVER BLOCKS', { dx: 110, dy: 30 }, 1]];
    pts.forEach(([p, s, d, side], i) => chk(p, tC[i], end, s, d, side));
    { const a = vis(t, tSign, end, 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(signoff, 0.55, 0.12, 0.03)); env.tick(q[0], q[1], 20, ease(prog(t, tSign + 0.2, 0.5)) * a, COL.teal, 5);
      L(sheetPoint(signoff, 0.5, 1.0, 0.02), { dx: -30, dy: -140 }, 'ENGINEER SIGNS OFF', { side: -1, color: COL.teal }, a); } }
  }

  return {
    from, to, update, draw,
    verbs: ['TURN', 'UNFOLD', 'PRINT'],
    keys: [
      K(from, 22, { dx: BX + 0.4, fy: 0.8, fz: BZ + 0.3, yaw: -24, pitch: 22, dist: 17, tx: 1190, ty: 590 }),
      K(at('S22_2'), 22, { dx: BX + 0.4, fy: 0.75, fz: BZ + 0.3, yaw: -24, pitch: 21, dist: 16, tx: 1190, ty: 590 }),
      K(at('S22_3'), 22, { dx: BX + 0.3, fy: 0.7, fz: BZ + 0.3, yaw: -23, pitch: 20, dist: 14.8, tx: 1190, ty: 590 }),
      K(at('S22_4') + 1.6, 22, { dx: BX + 0.3, fy: 0.7, fz: BZ + 0.3, yaw: -23, pitch: 20, dist: 14.5, tx: 1190, ty: 590 }),
      K(at('S22_5'), 22, { dx: 1.8, fy: 0.6, fz: -1.4, yaw: -20, pitch: 30, dist: 40, tx: 1200, ty: 600 }),
      K(at('S22_6'), 22, { dx: GX + 0.6, fy: 1.0, fz: -1.3, yaw: -24, pitch: 20, dist: 13, tx: 1190, ty: 590 }),
      K(at('S22_9'), 22, { dx: GX + 1.0, fy: 0.9, fz: -1.4, yaw: -24, pitch: 22, dist: 14.5, tx: 1190, ty: 600 }),
      K(at('S22_12'), 22, { dx: GX + 0.6, fy: 0.6, fz: 0.8, yaw: -22, pitch: 27, dist: 15.5, tx: 1190, ty: 520 }),
      K(at('S22_13') - 0.7, 22, { dx: GX + 0.6, fy: 0.6, fz: 0.8, yaw: -22, pitch: 27, dist: 15.2, tx: 1190, ty: 520 }),   // review: hold on the dealer's bar (camera used to leave mid-line)
      K(at('S22_13'), 22, { dx: QX, fy: 0.5, fz: -2.0, yaw: -22, pitch: 32, dist: 17, tx: 1190, ty: 600 }),
      K(at('S22_16'), 22, { dx: QX, fy: 0.2, fz: -1.6, yaw: -18, pitch: 46, dist: 14.5, tx: 1190, ty: 580 }),
      K(at('S22_18'), 22, { dx: QX, fy: 0.9, fz: -2.6, yaw: -20, pitch: 30, dist: 17, tx: 1190, ty: 620 }),
      K(at('S22_21') + 1.0, 22, { dx: QX, fy: 0.9, fz: -2.6, yaw: -20, pitch: 30, dist: 16.5, tx: 1190, ty: 620 }),
      K(at('S22_22'), 22, { dx: DX + 0.3, fy: 0.4, fz: DZ + 0.5, yaw: -24, pitch: 30, dist: 15.5, tx: 1190, ty: 600 }),
      K(at('S22_26'), 22, { dx: DX + 0.2, fy: 0.1, fz: SZ, yaw: -18, pitch: 34, dist: 10.5, tx: 1190, ty: 600 }),
      K(at('S22_29') + 0.8, 22, { dx: DX + 0.2, fy: 0.1, fz: SZ, yaw: -18, pitch: 34, dist: 10.2, tx: 1190, ty: 600 }),
      K(at('S22_30'), 22, { dx: DX + 0.2, fy: 0.4, fz: DZ + 0.4, yaw: -24, pitch: 28, dist: 14.5, tx: 1190, ty: 610 }),
      K(at('S22_31'), 22, { dx: CX - 0.5, fy: 1.1, fz: CZ + 0.3, yaw: -28, pitch: 24, dist: 14.5, tx: 1190, ty: 600 }),
      K(at('S22_33'), 22, { dx: CX - 0.1, fy: 1.0, fz: CZ + 0.3, yaw: -28, pitch: 24, dist: 15.5, tx: 1190, ty: 600 }),
      K(at('S22_35'), 22, { dx: CX - 0.3, fy: 1.2, fz: CZ, yaw: -28, pitch: 23, dist: 13.5, tx: 1190, ty: 600 }),
      K(Math.max(at('S22_35') + 1.3, tl.end('S22_35')), 22, { dx: CX - 0.3, fy: 1.2, fz: CZ, yaw: -28, pitch: 23, dist: 13.2, tx: 1190, ty: 600 }),
    ],
    heads: [
      [from, 'Strong when *squeezed*.', 'Concrete is strong when you squeeze it.'],
      [at('S22_2'), 'Weak when *pulled*.', 'It cracks easily when it is pulled or bent.'],
      [at('S22_3'), 'Steel takes the *pull*.', 'The bars carry the pulling forces concrete can’t.'],
      [at('S22_5'), 'Everything rests on *steel*.', 'Footings, columns, beams and slab.'],
      [at('S22_6'), 'Start with the *grade*.', 'Usually marked on the bar itself.'],
      [at('S22_9'), 'Your *engineer* chooses it.', 'Written on the drawing. Buy exactly what it says.'],
      [at('S22_12'), 'Different grade? *Ask* first.', 'If the dealer suggests another grade, ask your engineer.'],
      [at('S22_13'), 'Next, *quantity*.', 'Billed by weight, but drawn as bars.'],
      [at('S22_16'), 'Ask for the *schedule*.', 'A bar bending schedule: a list of bars and an expected weight.'],
      [at('S22_18'), 'Compare with the *quote*.', 'A big gap either way is worth a question.'],
      [at('S22_22'), 'When steel arrives, *check*.', 'Markings, sizes, a test certificate.'],
      [at('S22_26'), 'Look at the *surface*.', 'A light brown film is common. Heavy, flaking rust is not.'],
      [at('S22_30'), 'Store it *dry*.', 'Off the ground, on supports, covered from rain.'],
      [at('S22_31'), 'Check it *before* concrete.', 'Count, size, spacing, laps and cover blocks.'],
      [at('S22_33'), 'Your engineer *signs* off.', 'Confirm every steel detail with your engineer.'],
      [at('S22_35'), 'Next, the *concrete*.'],
    ],
    figs: [
      [from, 'Steel in concrete · a beam under load, cut open · not to scale'],
      [at('S22_6'), 'The grade mark on a bar · sample, no grade shown'],
      [at('S22_13'), 'Drawing, bar bending schedule, quote · sample documents, no values'],
      [at('S22_22'), 'Delivery check and storage · not to scale'],
      [at('S22_31'), 'Steel checked in place before concrete · not to scale'],
    ],
    notes: [
      [at('S22_7'), at('S22_13'), '[GRADE MARKING AND WHO SELECTS THE GRADE · CONFIRM WITH YOUR ENGINEER]'],
      [at('S22_16'), at('S22_22'), '[BAR BENDING SCHEDULE AS A QUANTITY CHECK · CONFIRM WITH YOUR ENGINEER]'],
      [at('S22_25'), at('S22_26'), '[TEST CERTIFICATE PRACTICE · ASK YOUR ENGINEER / SUPPLIER]'],
      [at('S22_26'), at('S22_30'), '[ACCEPTABLE VS HEAVY RUST · CONFIRM WITH YOUR ENGINEER]'],
      [at('S22_30'), at('S22_31'), '[STEEL STORAGE · CONFIRM WITH YOUR ENGINEER]'],
      [at('S22_31'), to - 0.2, '[IN-PLACE CHECKS · YOUR ENGINEER INSPECTS AND SIGNS OFF]'],
    ],
    words: ['grade', 'engineer', 'schedule', 'quote', 'rust', 'covered', 'blocks'],
  };
}
