// S19 · Buy materials yourself or not (lead verb TRAVEL, support UNFOLD + STACK). Script: scripts/M01/part_4.md § S19.
// Station 19 = a small assembly line: SUPPLIER depot (left) → OWNER BAY → CONTRACTOR BAY → SITE STORE (right). Three carts ride the
// printed track (cement bags · steel bars · small items) behind an orange puck ("the materials"), and the route they take tells the story.
// Beats (on the narrator's word via env.tl):
//   S19_1–4   the carts wait at the supplier; "OWNER BUYS" / "CONTRACTOR BUYS" print in front of the two bays; "either can work"
//   S19_5–7   owner buys: the convoy TRAVELs to the owner bay (source), a sample bill UNFOLDs (bills), grade callouts on bags and bars
//   S19_8–11  buying is not just paying: quantities · order on time · check delivery vs bill (label chips)
//   S19_11–13 the convoy rides on to the site store; red: bags on bare ground in rain, steel on wet soil → teal: raised platform +
//             cover, steel lifted onto timber blocks
//   S19_14    red: short on a pour day, faceless crew waiting by the mixer
//   S19_15–17 contractor buys: a fresh convoy rides to the contractor bay, a sample quote UNFOLDs, TYPE · GRADE · QTY light orange
//             one by one; "check what arrived" — a teal tick on the delivered carts
//   S19_18–20 split: cement + steel stop at the owner bay, small items ride on to the contractor bay; WHO BUYS WHAT prints orange
//   S19_21–25 habits: a sample site register UNFOLDs, its columns fill on "date · material · quantity · who received it", rows ticked
//             teal on "match"; a phone frame snaps the delivery
//   S19_26–27 engineer: grade + type (teal), ticks on bags and bars
//   S19_28–29 every bill STACKs into a file (orange) · loan · warranties · peace of mind
//   S19_30    bridge: the carts roll on toward station 20 (site setup)
// After `to`: depot, sheets (bill, quote, register), the store (platform, cover, steel on blocks) and the calm bill file stay;
// carts, puck, crew, rain, orange print and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, unfoldSheet, sheetPoint, printText, printLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), bagMat = std('#BDB6AA', 0.95), cartonMat = std('#A8865C', 0.9);
  const wheelMat = std('#2B3542', 0.7), pipeMat = std(PP.water, 0.5), tarpMat = std('#56708A', 0.75), paperMat = std('#F3EFE6', 0.9);
  const wetMat = std(PP.soilDark || '#4A3A2C', 0.35), crewMat = std('#7D8A99', 0.85), headMat = std('#B9AE9C', 0.85), drumMat = std('#9AA0A6', 0.5, { metalness: 0.2 });
  const calm = std('#D8C9A4', 0.45, { metalness: 0.4 });                 // ex-orange goes brass when the next idea takes the orange
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.8 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0.0 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; if (u > 0) snap(o, Math.min(1, u), { drop, settle: 0.02 }); };
  const growY = (o, u) => { o.visible = u > 0.001; o.scale.set(1, Math.max(0.001, easeOut(u)), 1); };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const doc = (title, body) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.07, h * 0.12);
    body(x, w, h); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.038)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.95); };

  // ---------- layout (x offsets from X) ----------
  const SUP = -8.0, OWN = -4.5, CON = 0.8, STO = 7.0, ZB = -2.3, ZF = 1.25, GAP = 1.15;

  // supplier depot (the source): a plain concrete shed with a few bags beside it
  const depot = new THREE.Group(); depot.position.set(-9.0, 0, ZB); root.add(depot);
  depot.add(span(-0.8, 0.8, 0, 0.9, -0.6, 0.6, MAT.concrete, 0.03), span(-0.92, 0.92, 0.9, 0.98, -0.72, 0.72, MAT.slab, 0.02), span(-0.3, 0.3, 0, 0.62, 0.6, 0.63, wheelMat, 0.01));
  [[0.95, 0], [1.4, 0], [1.18, 0.15]].forEach(([dx, dy], i) => depot.add(block(0.42, 0.14, 0.3, bagMat, { r: 0.05, at: V(dx, 0.07 + dy, 0.25 + (i % 2) * 0.05) })));

  // printed bay labels in front of the track
  const lbl = (s, x, color = PP.label, size = 0.26) => { const m = printText(s, { size, weight: 600, spacing: 0.14, color }); m.position.set(x, 0.005, ZF); root.add(m); return m; };
  const lSup = lbl('SUPPLIER', -9.0), lOwn = lbl('OWNER BUYS', OWN), lCon = lbl('CONTRACTOR BUYS', CON), lSto = lbl('SITE STORE', STO);
  const wbwO = printText('WHO BUYS WHAT · IN WRITING', { size: 0.32, weight: 600, spacing: 0.14, color: PP.orange }); wbwO.position.set((OWN + CON) / 2, 0.006, ZF + 0.9); root.add(wbwO);
  const wbwC = printText('WHO BUYS WHAT · IN WRITING', { size: 0.32, weight: 600, spacing: 0.14, color: PAL.ink }); wbwC.position.set((OWN + CON) / 2, 0.005, ZF + 0.9); root.add(wbwC);

  // ---------- the three carts (TRAVEL) ----------
  const mkCart = () => { const g = new THREE.Group(); g.add(block(1.0, 0.06, 0.7, MAT.tray, { r: 0.015, at: V(0, 0.07, 0) }));
    [[-0.38, -0.3], [0.38, -0.3], [0.38, 0.3], [-0.38, 0.3]].forEach(([x, z]) => g.add(block(0.12, 0.06, 0.05, wheelMat, { r: 0.01, at: V(x, 0.03, z) }))); root.add(g); return g; };
  const carts = [mkCart(), mkCart(), mkCart()];
  // cart 0: cement bags (2 × 2 + 1)
  [[-0.22, -0.16, 0], [0.22, -0.16, 0], [-0.22, 0.16, 0], [0.22, 0.16, 0], [0, 0, 1]].forEach(([x, z, l]) => carts[0].add(block(0.42, 0.14, 0.3, bagMat, { r: 0.05, at: V(x, 0.17 + l * 0.15, z) })));
  // cart 1: steel bars bundle, tied with two timber bands
  for (let i = 0; i < 9; i++) { const r = i % 3, l = Math.floor(i / 3); carts[1].add(block(0.95, 0.03, 0.03, steelMat, { r: 0.006, at: V(0, 0.12 + l * 0.034, -0.05 + r * 0.05) })); }
  carts[1].add(block(0.04, 0.12, 0.18, timberMat, { r: 0.008, at: V(-0.3, 0.16, 0) }), block(0.04, 0.12, 0.18, timberMat, { r: 0.008, at: V(0.3, 0.16, 0) }));
  // cart 2: small items (a carton, short blue pipes, a few fittings)
  carts[2].add(block(0.42, 0.28, 0.36, cartonMat, { r: 0.02, at: V(-0.2, 0.24, 0) }));
  [0, 1, 2].forEach((i) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.5, 14), pipeMat); p.rotation.z = Math.PI / 2; p.position.set(0.24, 0.13 + i * 0.058, -0.1 + i * 0.02); p.castShadow = true; carts[2].add(p); });
  [[0.2, 0.18], [0.34, 0.2]].forEach(([x, z]) => carts[2].add(block(0.08, 0.08, 0.08, std(PP.tile || '#D9D4CA', 0.6), { r: 0.012, at: V(x, 0.14, z) })));
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 40), M.orange); puck.castShadow = true; root.add(puck);

  // ---------- owner bay: sample bill (UNFOLD), site register (UNFOLD), bill file (STACK) ----------
  const bill = unfoldSheet({ w: 0.8, h: 1.05, angle: 0, base: 0.4, px: 240, draw: doc('BILL', (x, w, h) => {
    for (let i = 0; i < 6; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.07, h * (0.24 + i * 0.08), w * (0.62 - (i % 2) * 0.14), h * 0.022); x.fillRect(w * 0.76, h * (0.24 + i * 0.08), w * 0.16, h * 0.022); }
    x.strokeStyle = ink(0.6); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.07, h * 0.75); x.lineTo(w * 0.93, h * 0.75); x.stroke();
    x.fillStyle = ink(0.7); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText('TOTAL', w * 0.07, h * 0.82); }) });
  bill.position.set(OWN - 1.3, 0, ZB + 0.3); root.add(bill);
  const RW = 1.6, RH = 1.15, RCOL = [0.07, 0.27, 0.55, 0.72], RNAME = ['DATE', 'MATERIAL', 'QTY', 'RECEIVED BY'], RROW = [0.36, 0.49, 0.62, 0.75];
  const reg = unfoldSheet({ w: RW, h: RH, angle: 0, base: 0.4, px: 260, draw: doc('SITE REGISTER', (x, w, h) => {
    x.fillStyle = ink(0.8); x.font = `600 ${Math.round(h * 0.045)}px Plex`; RNAME.forEach((s, i) => x.fillText(s, w * RCOL[i], h * 0.25));
    x.strokeStyle = ink(0.45); x.lineWidth = 2; for (let r = 0; r < 5; r++) { const y = h * (0.28 + r * 0.13); x.beginPath(); x.moveTo(w * 0.05, y); x.lineTo(w * 0.95, y); x.stroke(); }
    x.lineWidth = 1.2; [0.25, 0.53, 0.7].forEach((u) => { x.beginPath(); x.moveTo(w * u, h * 0.2); x.lineTo(w * u, h * 0.8); x.stroke(); }); }) });
  reg.position.set(OWN + 0.5, 0, ZB + 0.3); root.add(reg);
  // register cells: thin ink strips on the sheet face (pivot-local, 0.006 in front of the face), one column per spoken word
  const inkMat = new THREE.MeshBasicMaterial({ color: '#2A2A2A' });
  const cells = RCOL.map((u, c) => RROW.map((v, r) => { const cw = RW * [0.15, 0.2, 0.1, 0.18][c] * (0.75 + 0.25 * ((r + c) % 2)); const m = new THREE.Mesh(new THREE.BoxGeometry(cw, RH * 0.028, 0.003), inkMat);
    m.position.set(-RW / 2 + RW * u + cw / 2, RH * (1 - v), 0.006); reg.userData.pivot.add(m); return m; }));
  const file = new THREE.Group(); file.position.set(OWN - 2.45, 0, ZB + 0.15); root.add(file);
  const fr = rng(19); const fsheets = []; for (let i = 0; i < 9; i++) { const b = block(0.7, 0.026, 0.9, paperMat, { r: 0.005, at: V(0, 0.014 + i * 0.03, 0) }); b.rotation.y = (fr() - 0.5) * 0.16; file.add(b); fsheets.push(b); }
  const binderO = block(0.76, 0.05, 0.96, M.orange, { r: 0.012, at: V(0, 0.3, 0) }), binderC = block(0.76, 0.05, 0.96, calm, { r: 0.012, at: V(0, 0.3, 0) }); file.add(binderO, binderC);

  // ---------- contractor bay: sample quote (UNFOLD) ----------
  const QW = 1.6, QH = 1.15, QCOL = [0.07, 0.4, 0.6, 0.8], QNAME = ['ITEM', 'TYPE', 'GRADE', 'QTY'];
  const quote = unfoldSheet({ w: QW, h: QH, angle: 0, base: 0.4, px: 260, draw: doc('QUOTE', (x, w, h) => {
    x.fillStyle = ink(0.8); x.font = `600 ${Math.round(h * 0.05)}px Plex`; QNAME.forEach((s, i) => x.fillText(s, w * QCOL[i], h * 0.25));
    x.strokeStyle = ink(0.45); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.05, h * 0.28); x.lineTo(w * 0.95, h * 0.28); x.stroke();
    for (let r = 0; r < 6; r++) { const y = h * (0.35 + r * 0.085); x.fillStyle = ink(0.2); x.fillRect(w * 0.07, y, w * 0.25, h * 0.022); x.fillStyle = ink(0.12); [0.4, 0.6, 0.8].forEach((u) => x.fillRect(w * u, y, w * 0.12, h * 0.022)); } }) });
  quote.position.set(CON, 0, ZB + 0.3); root.add(quote);

  // ---------- site store: soil patch, bags (mistake → raised + covered), steel (wet soil → timber blocks), crew ----------
  const sg = new THREE.Group(); sg.position.set(STO, 0, ZB); root.add(sg);
  sg.add(span(-2.3, 2.5, 0, 0.035, -1.05, 1.05, MAT.soilSide, 0.02));
  const plat = new THREE.Group(); plat.add(span(-0.82, 0.82, 0, 0.04, -0.52, 0.52, timberMat, 0.01)); [-0.66, 0, 0.66].forEach((x) => plat.add(span(x - 0.09, x + 0.09, 0.04, 0.2, -0.5, 0.5, timberMat, 0.01)));
  plat.add(span(-0.82, 0.82, 0.2, 0.23, -0.52, 0.52, timberMat, 0.01)); plat.position.set(-1.15, 0.035, 0); sg.add(plat);
  const pile = new THREE.Group(); pile.position.set(-1.15, 0.035, 0); sg.add(pile);
  [[-0.44, -0.16, 0], [0, -0.16, 0], [0.44, -0.16, 0], [-0.44, 0.16, 0], [0, 0.16, 0], [0.44, 0.16, 0], [-0.22, 0, 1], [0.22, 0, 1]].forEach(([x, z, l]) => pile.add(block(0.42, 0.14, 0.3, bagMat, { r: 0.05, at: V(x, 0.075 + l * 0.15, z) })));
  const tarp = new THREE.Group(); tarp.add(span(-0.78, 0.78, 0.0, 0.02, -0.38, 0.38, tarpMat, 0.006), span(-0.78, 0.78, -0.3, 0.0, 0.36, 0.38, tarpMat, 0.004), span(-0.78, 0.78, -0.3, 0.0, -0.38, -0.36, tarpMat, 0.004),
    span(-0.8, -0.78, -0.3, 0.02, -0.38, 0.38, tarpMat, 0.004), span(0.78, 0.8, -0.3, 0.02, -0.38, 0.38, tarpMat, 0.004)); sg.add(tarp);
  const wet = new THREE.Group(); wet.add(span(0.3, 1.9, 0.035, 0.047, -0.45, 0.45, wetMat, 0.01)); const pud = span(0.5, 1.2, 0.047, 0.055, -0.3, 0.12, waterMat, 0.005); wet.add(pud); sg.add(wet);
  const tblocks = [0.6, 1.1, 1.6].map((x) => { const b = span(x - 0.08, x + 0.08, 0.047, 0.17, -0.25, 0.25, timberMat, 0.01); sg.add(b); return b; });
  const bars = new THREE.Group(); for (let i = 0; i < 9; i++) bars.add(block(1.4, 0.03, 0.03, steelMat, { r: 0.006, at: V(1.1, 0.016 + Math.floor(i / 5) * 0.032, -0.14 + (i % 5) * 0.07) })); sg.add(bars);
  const drops = []; { const r = rng(1919); for (let i = 0; i < 30; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.3, 0.012), rainMat); d.userData.p = [lerp(-2.1, 0.0, r()), lerp(-0.8, 0.8, r()), r(), 0.8 + r() * 0.5]; sg.add(d); drops.push(d); } }
  const crew = new THREE.Group(); crew.position.set(3.25, 0, 0.1); sg.add(crew);
  { const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.5, 18), drumMat); drum.rotation.z = 0.5; drum.position.set(-0.55, 0.42, -0.25); drum.castShadow = true; crew.add(drum, span(-0.8, -0.3, 0.0, 0.2, -0.45, -0.05, wheelMat, 0.02)); }
  [[0, 0.15], [0.35, -0.2], [0.62, 0.22]].forEach(([x, z]) => { crew.add(block(0.22, 0.5, 0.16, crewMat, { r: 0.03, at: V(x, 0.25, z) }), block(0.14, 0.14, 0.14, headMat, { r: 0.03, at: V(x, 0.6, z) })); });

  // ---------- timing ----------
  const T = {
    mats: at('S19_1', 'materials'), myself: at('S19_1', 'myself'), contr: at('S19_1', 'contractor'), either: at('S19_3', 'either'), clear: at('S19_4', 'clear'),
    buy: at('S19_5', 'buy'), source: at('S19_5', 'source'), bills: at('S19_6', 'bills'), grade: at('S19_7', 'grade'), steel: at('S19_7', 'steel'),
    paying: at('S19_8'), qty: at('S19_9', 'quantities'), order: at('S19_10', 'order'), check: at('S19_11', 'check'), go: at('S19_11', 'against'),
    plat: at('S19_12', 'ground'), rain: at('S19_12', 'rain'), s13: at('S19_13'), soff: at('S19_13', 'off'), soil: at('S19_13', 'soil'),
    s14: at('S19_14'), short: at('S19_14', 'short'), pour: at('S19_14', 'pour'), team: at('S19_14', 'team'),
    s15: at('S19_15'), cbuys: at('S19_15', 'buys'), quote: at('S19_16', 'quote'), type: at('S19_16', 'type'), cgrade: at('S19_16', 'grade'), cqty: at('S19_16', 'quantity'),
    arrived: at('S19_17', 'check'), s18: at('S19_18'), split: at('S19_18', 'split'), sbuy: at('S19_19', 'buy'), quality: at('S19_19', 'quality'), large: at('S19_19', 'large'), small: at('S19_19', 'small'),
    s20: at('S19_20'), who: at('S19_20', 'who'), s21: at('S19_21'), register: at('S19_22', 'register'), s23: at('S19_23'), cw: [at('S19_23', 'date'), at('S19_23', 'material'), at('S19_23', 'quantity'), at('S19_23', 'received')],
    match: at('S19_24', 'match'), photo: at('S19_25', 'photo'), s26: at('S19_26'), eng: at('S19_26', 'engineer'), bags: at('S19_27', 'bags'), bars: at('S19_27', 'bars'),
    s28: at('S19_28'), every: at('S19_28', 'every'), bill: at('S19_28', 'bill'), loan: at('S19_29', 'loan'), warr: at('S19_29', 'warranties'), peace: at('S19_29', 'peace'),
    s30: at('S19_30'), site: at('S19_30', 'site'),
  };
  const tStore = T.go + 1.1;
  // cart moves: [t0, dur, x] in order; teleports (dur ≈ 0) happen only while the carts are faded out
  const P3S = [SUP - GAP, SUP - 2 * GAP, SUP], P3O = [OWN + 0.6, OWN - 0.55, OWN + 1.85];
  const moves = [0, 1, 2].map((i) => {
    const m = [[-1e9, 0.001, SUP - i * GAP], [T.buy, 1.6, OWN + GAP - i * GAP], [T.go, 1.2, STO + GAP - i * GAP],
      [tStore + 0.8, 0.001, SUP - i * GAP], [T.cbuys, 1.6, CON + GAP - i * GAP],
      [T.s18 + 0.1, 0.001, P3S[i]], [T.sbuy, 1.6, P3O[i]]];
    if (i === 2) m.push([T.small, 1.4, CON]);
    m.push([T.s30, 2.6, (i === 2 ? CON : P3O[i]) + 15]); return m; });
  const cartX = (i, t) => { const m = moves[i]; let x = m[0][2]; for (let k = 1; k < m.length; k++) x = lerp(x, m[k][2], ease(prog(t, m[k][0], m[k][1]))); return x; };
  const cartA = (t) => Math.max(vis(t, T.mats - 0.6, tStore + 0.3, 0.4, 0.4), vis(t, T.s15 + 0.3, T.s18, 0.4, 0.4), vis(t, T.split - 0.2, T.site + 0.6, 0.4, 0.8));

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const fin = t >= to;                                                    // settled "finished" model after the window
    // labels
    setOp(lSup, 0.95 * vis(t, from + 0.2, 1e9, 0.5)); setOp(lOwn, 0.95 * vis(t, T.myself - 0.2, 1e9, 0.5)); setOp(lCon, 0.95 * vis(t, T.contr - 0.2, 1e9, 0.5)); setOp(lSto, 0.95 * vis(t, tStore - 0.6, 1e9, 0.5));
    { const a = ease(prog(t, T.who - 0.1, 0.5)); setOp(wbwO, a * (1 - ease(prog(t, T.s21, 0.6)))); setOp(wbwC, 0.9 * a * ease(prog(t, T.s21, 0.6))); }
    // carts + puck
    const ca = fin ? 0 : cartA(t);
    carts.forEach((c, i) => { c.visible = ca > 0.02; c.position.set(cartX(i, t), 0, 0); c.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * ca)); });
    { const lead = t < T.s18 ? 0 : 2; puck.visible = ca > 0.02; puck.position.set(cartX(lead, t) + 0.85, 0.035, 0); puck.scale.set(Math.max(0.001, ca), 1, Math.max(0.001, ca));
      puck.material = (t < T.paying || t >= T.s30) ? M.orange : calm; }
    // owner bay
    grow(bill, prog(t, T.bills - 0.3, 0.35)); setAngle(bill, 78 * ease(prog(t, T.bills - 0.1, 0.8)));
    grow(reg, prog(t, T.register - 0.3, 0.35)); setAngle(reg, 80 * ease(prog(t, T.register - 0.1, 0.8)));
    cells.forEach((col, c) => col.forEach((m, r) => { const u = ease(prog(t, T.cw[c] + r * 0.09, 0.35)); m.visible = u > 0.01; m.scale.set(Math.max(0.001, u), 1, 1); }));
    fsheets.forEach((b, i) => pop(b, t, T.every + i * 0.07, 0.35, 0.5));
    { const u = prog(t, T.bill, 0.45); const hot = t < T.s30; binderO.visible = u > 0 && hot; binderC.visible = u > 0 && !hot; if (u > 0) { snap(binderO, Math.min(1, u), { drop: 0.6, settle: 0.02 }); binderC.position.copy(binderO.position); } }
    // contractor bay
    grow(quote, prog(t, T.quote - 0.6, 0.35)); setAngle(quote, 80 * ease(prog(t, T.quote - 0.4, 0.8)));
    // store: bags + steel arrive with the carts; platform rises under the bags on "ground", cover drops on "rain"; steel lifts on "off"
    { const arr = prog(t, tStore, 0.5); pile.visible = arr > 0; bars.visible = arr > 0; if (arr > 0) { snap(pile, Math.min(1, arr), { drop: 0.5, settle: 0.02 }); }
      const pu = ease(prog(t, T.plat, 1.0)); growY(plat, pu); if (arr >= 1) pile.position.y = 0.035 + 0.23 * pu;
      const tu = ease(prog(t, T.rain - 0.2, 0.8)); tarp.visible = tu > 0.01; tarp.position.set(-1.15, 0.035 + 0.23 + 0.3 + 0.01 + 1.4 * (1 - tu), 0);
      const su = ease(prog(t, T.soff, 0.8)); tblocks.forEach((b, i) => growY(b, ease(prog(t, T.soff - 0.1 + i * 0.06, 0.5)))); bars.position.y = 0.047 + 0.125 * su;
      pud.visible = true; wet.visible = true; }
    { const ra = vis(t, tStore + 0.2, T.rain + 0.6, 0.4, 0.6); rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 3.2 - (((t * sp * 2.2 + ph * 3.2) % 3.2) + 3.2) % 3.2; d.position.set(x, y + 0.2, z); }); }
    { const cv = fin ? 0 : vis(t, T.pour - 0.3, T.cbuys, 0.5, 0.5); crew.visible = cv > 0.01; crew.scale.set(1, Math.max(0.001, cv), 1); }
  }

  // ---------- 2D: label chips (≥ 22 px) with thin leaders ----------
  const KC = { label: COL.label, red: COL.red, teal: COL.teal, orange: COL.orange, chalk: COL.chalk };
  const W3 = (x, y, z) => V(X + x, y, z);
  function lab(p, dx, dy, text, kind, a, size = 22) {
    if (a <= 0.002) return; const q = Array.isArray(p) ? p : env.proj(p); const e = [q[0] + dx, q[1] + dy]; const c = KC[kind] || kind;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); ctx.restore();
    env.chip(text, e[0] + (dx < 0 ? 6 : -6), e[1], { kind, a, align: dx < 0 ? 'right' : 'left', size });
  }
  const cartTop = (i, t, y = 0.42) => W3(cartX(i, t), y, 0);

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    // S19_1–4: the question and "either can work"
    lab(W3(-9.0, 1.0, ZB), 40, -150, 'SOURCE · YOU CHOOSE', 'label', vis(t, T.source, T.bills + 0.1, 0.3, 0.3));
    { const a = vis(t, T.either, T.buy, 0.3, 0.35); env.chip('EITHER CAN WORK', 1180, 250, { kind: 'chalk', a, size: 24 }); }
    // S19_5–7: owner buys — bills, grades known
    lab(sheetPoint(bill, 0.5, 1.0, 0.02), -30, -190, 'YOU SEE THE BILLS', 'label', vis(t, T.bills + 0.3, T.paying + 0.4, 0.3, 0.35));
    lab(cartTop(0, t), 40, -130, 'CEMENT GRADE · KNOWN', 'label', vis(t, T.grade + 0.2, T.paying + 0.4, 0.3, 0.35));
    lab(cartTop(1, t, 0.25), -40, -170, 'STEEL GRADE · KNOWN', 'label', vis(t, T.steel + 0.1, T.paying + 0.4, 0.3, 0.35));
    // S19_8–11: buying is not just paying (three tasks)
    [[T.qty, 'WORK OUT QUANTITIES'], [T.order, 'ORDER AT THE RIGHT TIME'], [T.check, 'CHECK DELIVERY AGAINST BILL']].forEach(([t0, s], i) =>
      env.chip(s, 1180, 238 + i * 56, { kind: 'label', a: vis(t, t0, tStore + 0.2, 0.3, 0.4), size: 22 }));
    // S19_12–13: storage mistakes (red) → fixes (teal)
    { const p = W3(STO - 1.15, 0.45, ZB); lab(p, 70, -170, 'BAGS ON BARE GROUND · RAIN', 'red', vis(t, tStore + 0.3, T.plat + 0.5, 0.3, 0.3));
      { const a = vis(t, tStore + 0.5, T.plat + 0.4, 0.3, 0.3); if (a > 0) { const q = env.proj(p); env.cross(q[0], q[1] - 40, 16, a, COL.red); } }
      lab(W3(STO - 1.15, 0.85, ZB), 70, -170, 'RAISED · COVERED · DRY', 'teal', vis(t, T.rain + 0.2, T.s14 + 0.2, 0.3, 0.35));
      { const a = vis(t, T.rain + 0.4, T.s14 + 0.2, 0.3, 0.35); if (a > 0) { const q = env.proj(W3(STO - 1.15, 0.85, ZB)); env.tick(q[0], q[1] - 34, 18, ease(prog(t, T.rain + 0.4, 0.45)) * a, COL.teal); } } }
    { const p = W3(STO + 1.1, 0.1, ZB); lab(p, 60, -120, 'STEEL ON WET SOIL', 'red', vis(t, T.s13, T.soff + 0.5, 0.3, 0.3));
      lab(W3(STO + 1.1, 0.25, ZB), 60, -120, 'ON TIMBER BLOCKS', 'teal', vis(t, T.soil, T.s15, 0.3, 0.35)); }
    // S19_14: short on a pour day, crew waiting
    lab(W3(STO + 3.5, 0.75, ZB + 0.1), -40, -150, 'SHORT ON A POUR DAY · TEAM WAITS', 'red', vis(t, T.short, T.cbuys, 0.3, 0.35));
    // S19_15–17: contractor buys — the quote names type · grade · qty (the orange idea, one column at a time)
    lab(sheetPoint(quote, 0.5, 1.0, 0.02), -40, -100, 'QUOTE · SAMPLE', 'label', vis(t, T.quote + 0.2, T.type, 0.3, 0.3));
    [[T.type, 1, 'TYPE'], [T.cgrade, 2, 'GRADE'], [T.cqty, 3, 'QTY']].forEach(([t0, c, s], i) => { const a = vis(t, t0, T.s18, 0.25, 0.4); if (a <= 0) return;
      const q = env.proj(sheetPoint(quote, QCOL[c] + 0.06, 0.78, 0.03)), top = env.proj(sheetPoint(quote, 0.5, 1.0, 0.03)); const e = [top[0] + (i - 1) * 175, top[1] - 90];
      env.ring(q, t, t0, COL.orange, 10, 60); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.orange; ctx.fillStyle = COL.orange; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(e[0], e[1] + 22); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); ctx.restore();
      env.chip(s, e[0], e[1], { kind: 'orange', a, align: 'center', size: 22 }); });
    { const a = vis(t, T.arrived, T.s18, 0.3, 0.35); lab(cartTop(1, t, 0.3), 30, -150, 'CHECK WHAT ARRIVED', 'teal', a);
      if (a > 0) [0, 1, 2].forEach((i) => { const q = env.proj(cartTop(i, t, 0.5)); env.tick(q[0], q[1] - 20, 14, ease(prog(t, T.arrived + 0.3 + i * 0.2, 0.45)) * a, COL.teal); }); }
    // S19_18–20: split
    lab(cartTop(0, t), -30, -150, 'QUALITY MATTERS MOST', 'label', vis(t, T.quality, T.s20, 0.3, 0.35));
    lab(cartTop(1, t, 0.25), -50, -90, 'LARGE BILL', 'label', vis(t, T.large, T.s20, 0.3, 0.35));
    lab(cartTop(2, t, 0.45), 40, -130, 'SMALL ITEMS', 'label', vis(t, T.small, T.s20 + 0.6, 0.3, 0.35));
    // S19_22–25: register, match, photo
    lab(sheetPoint(reg, 0.85, 1.0, 0.02), 50, -90, 'SITE REGISTER', vis(t, T.register, T.match, 0.3, 0.3) > 0 && t < T.match ? 'orange' : 'label', vis(t, T.register + 0.3, T.photo, 0.3, 0.35));
    { const a = vis(t, T.match, T.photo + 0.4, 0.3, 0.35); if (a > 0) { RROW.forEach((v, r) => { const q = env.proj(sheetPoint(reg, 0.97, 1 - v, 0.03)); env.tick(q[0] + 14, q[1], 11, ease(prog(t, T.match + 0.2 + r * 0.25, 0.4)) * a, COL.teal, 3.5); });
      env.chip('DELIVERIES = BILLS · EVERY TIME', 1180, 250, { kind: 'teal', a, size: 22 }); } }
    { const a = vis(t, T.photo - 0.1, T.s26, 0.25, 0.4); if (a > 0) { const c = env.proj(W3((cartX(0, t) + cartX(1, t)) / 2, 0.25, 0)); const fw = 330, fh = 210, k = 1 + 0.08 * (1 - ease(prog(t, T.photo - 0.1, 0.35)));
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(c[0] - fw * k / 2, c[1] - fh * k / 2, fw * k, fh * k, 22); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c[0] + fw * k / 2 - 18, c[1], 6, 0, 7); ctx.stroke(); ctx.restore(); env.ring([c[0], c[1]], t, T.photo + 0.15, COL.chalk, 30, 190);
      env.chip('PHOTO · BAGS + BARS VISIBLE', c[0] - fw / 2, c[1] + fh / 2 + 30, { kind: 'label', a, align: 'left', size: 22 }); } }   // chip under the frame: beside it, it ran off the right edge
    // S19_26–27: engineer (teal = who answers) + ticks on bags and bars
    { const a = vis(t, T.eng, T.s28, 0.3, 0.4); env.chip('GRADE + TYPE → ASK YOUR ENGINEER', 1180, 250, { kind: 'teal', a, size: 22 });
      [[0, T.bags, 0.5], [1, T.bars, 0.3]].forEach(([i, t0, y]) => { const b = vis(t, t0, T.s28, 0.3, 0.4); if (b <= 0) return; const q = env.proj(cartTop(i, t, y)); env.tick(q[0], q[1] - 28, 16, ease(prog(t, t0, 0.45)) * b, COL.teal); env.ring(q, t, t0, COL.teal, 8, 50); }); }
    // S19_28–29: keep every bill
    { const base = W3(OWN - 2.45, 0.35, ZB + 0.15); lab(base, -50, -130, 'EVERY BILL · ONE FILE', 'label', vis(t, T.bill + 0.3, T.s30, 0.3, 0.4));
      [[T.loan, 'LOAN'], [T.warr, 'WARRANTIES'], [T.peace, 'PEACE OF MIND']].forEach(([t0, s], i) => env.chip(s, 1180 + [0, 120, 340][i], 250, { kind: 'label', a: vis(t, t0, T.s30 + 0.4, 0.3, 0.4), size: 22 })); }
  }

  return {
    from, to, update, draw,
    verbs: ['TRAVEL', 'UNFOLD', 'STACK'],
    keys: [
      K(from, 19, { dx: -2.0, fy: 0.6, fz: -0.6, yaw: -22, pitch: 31, dist: 36, tx: 1190, ty: 580 }),
      K(T.either, 19, { dx: -2.0, fy: 0.6, fz: -0.6, yaw: -22, pitch: 30.5, dist: 34, tx: 1190, ty: 580 }),
      K(T.buy, 19, { dx: OWN - 0.4, fy: 0.6, fz: -1.0, yaw: -28, pitch: 28, dist: 21, tx: 1170, ty: 600 }),
      K(T.go - 0.2, 19, { dx: OWN - 0.3, fy: 0.6, fz: -1.0, yaw: -28, pitch: 27.5, dist: 20, tx: 1170, ty: 600 }),
      K(T.go + 1.0, 19, { dx: STO + 0.2, fy: 0.6, fz: -1.3, yaw: -28, pitch: 29, dist: 20.5, tx: 1170, ty: 600 }),
      K(T.s13, 19, { dx: STO + 0.5, fy: 0.6, fz: -1.3, yaw: -28, pitch: 28.5, dist: 19.5, tx: 1170, ty: 600 }),
      K(T.pour - 0.3, 19, { dx: STO + 1.4, fy: 0.6, fz: -1.3, yaw: -27, pitch: 28, dist: 22, tx: 1170, ty: 600 }),
      K(T.s15 + 0.2, 19, { dx: CON - 0.2, fy: 0.7, fz: -1.2, yaw: -28, pitch: 27, dist: 19.5, tx: 1170, ty: 600 }),
      K(T.type - 0.4, 19, { dx: CON, fy: 0.8, fz: -1.7, yaw: -24, pitch: 24, dist: 14.5, tx: 1180, ty: 600 }),
      K(T.arrived - 0.3, 19, { dx: CON - 0.3, fy: 0.6, fz: -1.0, yaw: -26, pitch: 27, dist: 18.5, tx: 1170, ty: 600 }),
      K(T.split - 0.3, 19, { dx: -3.0, fy: 0.6, fz: -0.8, yaw: -22, pitch: 31, dist: 31, tx: 1190, ty: 590 }),
      K(T.who - 0.6, 19, { dx: -2.2, fy: 0.3, fz: 0.4, yaw: -18, pitch: 40, dist: 29, tx: 1190, ty: 570 }),
      K(T.s21 + 0.6, 19, { dx: OWN + 0.4, fy: 0.7, fz: -1.4, yaw: -26, pitch: 25, dist: 16.5, tx: 1170, ty: 600 }),
      K(T.match, 19, { dx: OWN + 0.3, fy: 0.7, fz: -1.4, yaw: -26, pitch: 25, dist: 16, tx: 1170, ty: 600 }),
      K(T.photo - 0.6, 19, { dx: OWN, fy: 0.4, fz: -0.6, yaw: -26, pitch: 28, dist: 17, tx: 1170, ty: 600 }),
      K(T.s28 - 0.2, 19, { dx: OWN - 1.4, fy: 0.5, fz: -1.2, yaw: -28, pitch: 29, dist: 17, tx: 1170, ty: 600 }),
      K(T.s30, 19, { dx: 2.0, fy: 0.6, fz: -0.6, yaw: -24, pitch: 30, dist: 30, tx: 1190, ty: 590 }),
      K(Math.max(T.s30 + 1.3, tl.end('S19_30') + 0.2), 19, { dx: 5.0, fy: 0.6, fz: -0.6, yaw: -24, pitch: 30, dist: 29, tx: 1190, ty: 590 }),
    ],
    heads: [
      [from, 'Who buys the *materials*?'],
      [at('S19_3'), 'Either works, if it\'s *clear*.', 'The honest answer: either can work.'],
      [at('S19_5'), 'Buy yourself, control the *source*.', 'You see the bills. You know the grade of cement and steel.'],
      [T.paying, 'Buying is not just *paying*.', 'Quantities, ordering on time, checking every delivery.'],
      [at('S19_12'), 'Keep it off the *ground*.', 'Cement away from rain. Steel off wet soil.'],
      [T.s14, 'Never short on a *pour*.', 'The whole team waits when something runs out.'],
      [T.s15, 'Contractor buys? Name every *material*.', 'Type, grade and quantity in the quote. Then check what arrived.'],
      [T.s18, 'Many owners *split* it.', 'Key or large items yourself, small items to the contractor.'],
      [T.s20, 'Write down *who* buys what.', 'In the agreement, clearly.'],
      [T.s21, 'Keep a site *register*.', 'Date, material, quantity, who received it.'],
      [at('S19_24'), 'Match bills, *photograph* deliveries.', 'Every time, with the bags or bars visible.'],
      [T.s26, 'Ask your engineer for *grades*.', 'Then check the bags and bars on site match.'],
      [T.s28, 'Keep every *bill*.', 'For your loan, warranties and peace of mind.'],
      [T.s30, 'Next: setting up the *site*.'],
    ],
    figs: [
      [from, 'Station 19 · supplier, owner bay, contractor bay, site store · not to scale'],
      [at('S19_12'), 'Site store · cement raised and covered, steel on timber blocks · not to scale'],
      [T.s15, 'Sample quote · type, grade and quantity columns · not a real quote'],
      [T.s18, 'Split purchasing · who buys what, written down'],
      [T.s21, 'Sample site register · not a real document'],
    ],
    notes: [
      [at('S19_12'), T.s15, '[CONFIRM STORAGE PRACTICE WITH YOUR ENGINEER]'],
      [T.s26, T.s28, '[GRADES FOR EACH PART OF THE STRUCTURE: CONFIRM WITH YOUR ENGINEER]'],
      [T.loan - 0.2, T.s30 + 0.6, '[BILLS NEEDED FOR LOAN RELEASES: ASK YOUR BANK / CA]'],
    ],
    words: ['materials', 'clear', 'source', 'bills', 'paying', 'quantities', 'pour', 'type', 'grade', 'quantity', 'split', 'register', 'photo', 'engineer', 'bill'],
  };
}
