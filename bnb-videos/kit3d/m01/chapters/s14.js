// S14 · Plan approval: what to submit — lead verb UNFOLD (paper pop-up), support PRINT (rules printed on the plot, the dashed slot)
// and TRAVEL (the file rides the track to the office). Script: scripts/M01/part_3.md § S14. Station 14 sits at env.X.
// Beats (on the narrator's word via env.tl):
//   S14_1–2   a generic local-authority building (no logo, no name) + the approved plan unfolds (orange) · PLAN SANCTION / BUILDING LICENCE
//   S14_3–4   which office: four alternative names light one by one (corporation, municipality, development authority, gram panchayat)
//   S14_5–6   not just paperwork: rules PRINTed on the plot — setback line, height ghost, plot coverage hatch
//   S14_7–8   banks: an orange link from the plan to a generic bank block · trouble later (red): sell, connections, add a floor
//   S14_9–13  the file: six sample sheets lie flat, each UNFOLDs on its word (ownership, khata, tax receipts, site plan, building plan,
//             application form) · dashed slot "extra papers?" (structural details, stability certificate) · "online" chip
//   S14_14–15 the architect prepares and submits: the file TRAVELs the track to the office · you check: teal ticks on every name line
//   S14_16–19 three question cards unfold in the front row, each lights orange as it is asked
//   S14_20–21 build what was approved: the house rises inside the approved outline · changes → architect → revised approval
//   S14_22–24 mistake: the pit is dug while the file reads PENDING (red) · fix: the orange APPROVED · SAMPLE stamp lands, then the pit (teal)
//   S14_25    bridge: the camera glides on toward station 15
// After `to` the station keeps: office, bank, stamped plan, the standing file, the plot with its pit (dug after approval).
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, FONT } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(clamp01(u)))); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };

  // sample paper: title, a NAME line (checked later), grey text rows, optional drawing, footer
  const doc = (title, extra) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.88); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.09, h * 0.13);
    x.fillStyle = ink(0.6); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('NAME', w * 0.09, h * 0.235); x.fillStyle = ink(0.32); x.fillRect(w * 0.3, h * 0.225, w * 0.5, h * 0.012);
    if (extra) extra(x, w, h); else for (let i = 0; i < 8; i++) { x.fillStyle = ink(0.17); x.fillRect(w * 0.09, h * (0.33 + i * 0.07), w * (0.82 - (i % 3) * 0.13), h * 0.022); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.09, h * 0.95); };
  const planLines = (x0, y0, pw, ph, lw) => (x) => { x.strokeStyle = ink(0.78); x.lineWidth = lw; x.strokeRect(x0, y0, pw, ph); x.lineWidth = lw * 0.6; x.beginPath();
    x.moveTo(x0 + pw * 0.55, y0); x.lineTo(x0 + pw * 0.55, y0 + ph * 0.6); x.moveTo(x0, y0 + ph * 0.6); x.lineTo(x0 + pw, y0 + ph * 0.6); x.moveTo(x0 + pw * 0.3, y0 + ph * 0.6); x.lineTo(x0 + pw * 0.3, y0 + ph); x.stroke(); };

  // ---------- layout (x offsets from X) ----------
  const P = { office: -8.2, plan: -4.4, plot: -0.9, bank: 1.35, file0: 3.0, slot: 9.65 };
  const ZB = -2.3;

  // the local authority: a generic civic block (podium, body, front columns, roof slab) — no logo, no name
  const office = new THREE.Group(); office.position.set(P.office, 0, ZB - 0.3); root.add(office);
  office.add(span(-1.35, 1.35, 0, 0.14, -0.95, 1.05, MAT.concrete, 0.02), span(-1.1, 1.1, 0.14, 1.35, -0.8, 0.45, MAT.house, 0.02), span(-1.3, 1.3, 1.35, 1.48, -0.92, 0.9, MAT.slab, 0.02));
  for (let i = 0; i < 5; i++) office.add(span(-0.95 + i * 0.475 - 0.06, -0.95 + i * 0.475 + 0.06, 0.14, 1.35, 0.66, 0.78, MAT.concrete, 0.012));
  office.add(span(-0.6, 0.6, 0.0, 0.07, 1.05, 1.3, MAT.concrete, 0.01));
  for (let i = 0; i < 4; i++) office.add(span(-0.9 + i * 0.5, -0.65 + i * 0.5, 0.5, 1.05, 0.452, 0.47, std('#2B3A4E', 0.6), 0.004));

  // the approved plan (big sheet, UNFOLD) + the stamp that lands on it later
  const planSheet = unfoldSheet({ w: 1.9, h: 1.35, angle: 0, base: 0.5, px: 260, draw: doc('BUILDING PLAN', (x, w, h) => {
    planLines(w * 0.09, h * 0.32, w * 0.5, h * 0.52, 5)(x);
    x.strokeStyle = ink(0.6); x.lineWidth = 3; x.strokeRect(w * 0.66, h * 0.32, w * 0.25, h * 0.2); x.beginPath(); x.moveTo(w * 0.64, h * 0.32); x.lineTo(w * 0.785, h * 0.25); x.lineTo(w * 0.93, h * 0.32); x.stroke();
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.035)}px Plex`; x.fillText('ELEVATION', w * 0.66, h * 0.57); x.fillText('SECTION', w * 0.66, h * 0.82);
    x.strokeRect(w * 0.66, h * 0.62, w * 0.25, h * 0.14); }) });
  planSheet.position.set(P.plan, 0, ZB + 0.25); root.add(planSheet);
  const stamp = (() => { const c = document.createElement('canvas'); c.width = 520; c.height = 200; const x = c.getContext('2d'); x.strokeStyle = '#EF4B06'; x.lineWidth = 12; x.strokeRect(10, 10, 500, 180);
    x.fillStyle = '#EF4B06'; x.font = '700 64px Plex'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('APPROVED', 260, 82); x.font = '600 34px Plex'; x.fillText('SAMPLE', 260, 148);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const me = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.28), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    me.rotation.z = 0.12; me.position.set(0.48, 1.35 * 0.72, 0.012); planSheet.userData.pivot.add(me); return me; })();

  // the plot (PRINT of rules on top; later the pit): soil frame around a removable plug
  const plot = new THREE.Group(); plot.position.set(P.plot, 0, ZB + 0.4); root.add(plot);
  const PX = 1.3, PZ = 1.1, HX = 0.55, HZ = 0.45, TOP = 0.34;
  plot.add(span(-PX, PX, 0, 0.04, -PZ, PZ, MAT.soilSide, 0.02));
  [[-PX, -HX, -PZ, PZ], [HX, PX, -PZ, PZ], [-HX, HX, -PZ, -HZ], [-HX, HX, HZ, PZ]].forEach(([a, b, c, d]) => { plot.add(span(a, b, 0.04, 0.3, c, d, MAT.soilSide, 0.005), span(a, b, 0.3, TOP, c, d, MAT.grass, 0.005)); });
  const plug = new THREE.Group(); const plugSoil = span(-HX + 0.004, HX - 0.004, 0.04, 0.3, -HZ + 0.004, HZ - 0.004, MAT.soilSide, 0.003), plugGrass = span(-HX + 0.004, HX - 0.004, 0.3, TOP, -HZ + 0.004, HZ - 0.004, MAT.grass, 0.003);
  plug.add(plugSoil, plugGrass); plot.add(plug);
  const spoil = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.26, 7), MAT.soilSide); spoil.position.set(0.92, TOP + 0.13, 0.7); spoil.castShadow = true; plot.add(spoil);
  // rules printed on the plot: setback line (dashed), coverage hatch, height ghost
  const Y = TOP + 0.004; const setback = new THREE.Group();
  { const r = [[-1.05, -0.88], [1.05, -0.88], [1.05, 0.88], [-1.05, 0.88], [-1.05, -0.88]]; for (let k = 0; k < 4; k++) { const [a, b] = r[k], [c, d] = r[k + 1]; const L = Math.hypot(c - a, d - b), n = Math.floor(L / 0.16);
    for (let i = 0; i < n; i += 1) { const u0 = i / n, u1 = (i + 0.55) / n; setback.add(printLine(lerp(a, c, u0), lerp(b, d, u0), lerp(a, c, u1), lerp(b, d, u1), 0.035, PP.label, 0.999, Y)); } } }
  plot.add(setback);
  const cover = printPlane(1.5, 1.2, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 4; x.strokeRect(3, 3, w - 6, h - 6); x.lineWidth = 2.2;
    for (let s = -h; s < w; s += 18) { x.beginPath(); x.moveTo(s, h); x.lineTo(s + h, 0); x.stroke(); } }, { px: 160, y: Y + 0.002 });
  cover.position.set(0, Y + 0.002, 0); plot.add(cover);
  const ghostMat = new THREE.MeshBasicMaterial({ color: PP.label, transparent: true, opacity: 0.1, depthWrite: false });
  const ghost = new THREE.Group(); { const bx = new THREE.BoxGeometry(1.5, 1.2, 1.2); const m = new THREE.Mesh(bx, ghostMat); const e = new THREE.LineSegments(new THREE.EdgesGeometry(bx), new THREE.LineBasicMaterial({ color: PP.label, transparent: true, opacity: 0.8 }));
    ghost.add(m, e); ghost.position.set(0, TOP + 0.6 + 0.01, 0); } plot.add(ghost);
  // the house that was approved: rises inside the outline (S14_20)
  const house = new THREE.Group(); house.add(span(-0.74, 0.74, TOP + 0.01, 1.12, -0.59, 0.59, MAT.house, 0.02), span(-0.8, 0.8, 1.12, 1.2, -0.65, 0.65, MAT.slab, 0.02),
    span(-0.12, 0.14, TOP + 0.01, 0.82, 0.592, 0.61, std(PP.timber, 0.8), 0.005)); plot.add(house);

  // the bank: a generic block, printed BANK on the table (no brand)
  const bank = new THREE.Group(); bank.position.set(P.bank, 0, ZB - 0.9); root.add(bank);
  bank.add(span(-0.6, 0.6, 0, 0.1, -0.45, 0.5, MAT.concrete, 0.02), span(-0.5, 0.5, 0.1, 0.85, -0.4, 0.38, MAT.house, 0.02), span(-0.58, 0.58, 0.85, 0.95, -0.46, 0.44, MAT.slab, 0.02));
  for (let i = 0; i < 3; i++) bank.add(span(-0.36 + i * 0.36 - 0.045, -0.36 + i * 0.36 + 0.045, 0.1, 0.85, 0.4, 0.46, MAT.concrete, 0.008));
  const bankTxt = printText('BANK', { size: 0.26, weight: 600, color: PAL.ink, spacing: 0.2 }); bankTxt.position.set(0, 0.005, 0.95); bank.add(bankTxt);
  // link plan → bank (orange, flat on the table)
  const link = flowLine([V(P.plan + 0.9, 0.012, ZB + 0.75), V(P.plan + 2.6, 0.012, ZB + 1.25), V(P.bank - 0.9, 0.012, ZB + 0.75), V(P.bank - 0.2, 0.012, ZB + 0.15)], { color: PP.orange, width: 0.06, dash: 0.18, gap: 0.1, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 });
  root.add(link);

  // the file: six sample sheets, flat first, each unfolds on its word
  const FT = [['OWNERSHIP', 'S14_11', 'ownership'], ['KHATA', 'S14_11', 'khata'], ['TAX RECEIPT', 'S14_11', 'tax'], ['SITE PLAN', 'S14_11', 'site'], ['BUILDING PLAN', 'S14_11', 'building'], ['APPLICATION', 'S14_11', 'application']];
  const FX = FT.map((_, i) => P.file0 + i * 1.1);
  const extras = { 'SITE PLAN': (x, w, h) => { x.strokeStyle = ink(0.7); x.lineWidth = 3; x.setLineDash([10, 7]); x.strokeRect(w * 0.12, h * 0.34, w * 0.76, h * 0.5); x.setLineDash([]); x.strokeRect(w * 0.3, h * 0.45, w * 0.4, h * 0.27); },
    'BUILDING PLAN': (x, w, h) => { planLines(w * 0.12, h * 0.34, w * 0.76, h * 0.34, 3)(x); x.strokeStyle = ink(0.5); x.lineWidth = 2; x.strokeRect(w * 0.12, h * 0.74, w * 0.34, h * 0.14); x.strokeRect(w * 0.54, h * 0.74, w * 0.34, h * 0.14); } };
  const files = FT.map(([title], i) => { const s = unfoldSheet({ w: 0.9, h: 1.2, angle: 0, base: 0.42, px: 230, draw: doc(title, extras[title]) }); s.position.set(FX[i], 0, -1.75); root.add(s); return s; });
  const tFile = FT.map(([, id, w]) => at(id, w));
  // dashed slot: extra papers (PRINT)
  const slot = printPlane(0.95, 1.25, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 5; x.setLineDash([16, 11]); x.strokeRect(5, 5, w - 10, h - 10); x.setLineDash([]);
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `700 ${Math.round(w * 0.32)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h / 2); }, { px: 150, y: 0.005 });
  slot.position.set(P.slot, 0.005, -1.35); root.add(slot);

  // the file travels to the office (TRAVEL): an orange puck carrying a small stack of papers
  const carrier = new THREE.Group(); root.add(carrier);
  { const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.07, 40), M.orange); puck.position.y = 0.035; puck.castShadow = true; carrier.add(puck);
    for (let i = 0; i < 4; i++) { const b = block(0.36, 0.025, 0.46, std('#F3EFE6', 0.9), { r: 0.005, at: V(0, 0.085 + i * 0.03, 0) }); b.rotation.y = (i - 1.5) * 0.06; carrier.add(b); } }

  // three question cards (front row, UNFOLD)
  const QX = [3.7, 5.75, 7.8];
  const cards = [1, 2, 3].map((k, i) => { const s = unfoldSheet({ w: 1.25, h: 0.85, angle: 0, base: 0.35, px: 220, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.88); x.font = `800 ${Math.round(h * 0.55)}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(k), w * 0.3, h * 0.5); x.fillText('?', w * 0.68, h * 0.5);
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.textAlign = 'left'; x.fillText('QUESTION · SAMPLE', w * 0.06, h * 0.92); } });
    s.position.set(QX[i], 0, 2.2); root.add(s); return s; });
  const tQ = [at('S14_17'), at('S14_18'), at('S14_19')];

  // ---------- timing ----------
  const T = {
    plan: at('S14_1', 'approved'), auth: at('S14_1', 'authority'), sanction: at('S14_2', 'sanction'), licence: at('S14_2', 'licence'),
    offices: [at('S14_4', 'corporation'), at('S14_4', 'municipality'), at('S14_4', 'development'), at('S14_4', 'panchayat')],
    paper: at('S14_5', 'paperwork'), rules: [at('S14_6', 'setbacks'), at('S14_6', 'height'), at('S14_6', 'cover')],
    banks: at('S14_7', 'banks'), loan: at('S14_7', 'loan'), trouble: [at('S14_8', 'sell'), at('S14_8', 'connections'), at('S14_8', 'floor')],
    file: at('S14_9', 'file'), more: at('S14_12', 'more'), struct: at('S14_12', 'structural'), stab: at('S14_12', 'stability'), online: at('S14_13', 'online'),
    prep: at('S14_14', 'prepares'), submit: at('S14_14', 'submits'), quest: at('S14_14', 'questions'), complete: at('S14_15', 'complete'), names: at('S14_15', 'names'),
    three: at('S14_16', 'three'), build: at('S14_20', 'build'), changes: at('S14_21', 'changes'), revised: at('S14_21', 'revised'),
    dig: at('S14_22', 'starting'), promise: at('S14_22', 'promise'), stamp: at('S14_23', 'approved'), hand: at('S14_23', 'hand'), check: at('S14_24', 'check'), next: at('S14_25'),
  };
  const tPit2 = T.hand + 0.5;

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    // office + plan + plot + bank are part of the station from `from`
    grow(office, prog(t, from + 0.1, 0.6));
    grow(planSheet, prog(t, T.plan - 0.5, 0.45)); setAngle(planSheet, 76 * ease(prog(t, T.plan, 0.9)));
    { const u = prog(t, T.stamp, 0.45); stamp.visible = u > 0; stamp.material.opacity = clamp01(u * 2); stamp.scale.setScalar(lerp(1.7, 1, easeOut(u))); }
    grow(plot, prog(t, T.paper - 0.6, 0.6));
    // rules: each prints on its word, gone when the file starts
    const rOut = 1 - ease(prog(t, T.file - 0.2, 0.5));
    setOp(setback, ease(prog(t, T.rules[0], 0.6)) * rOut);
    { const u = ease(prog(t, T.rules[1], 0.7)) * rOut; ghost.visible = u > 0.01; ghost.scale.set(1, Math.max(0.001, u), 1); ghost.position.y = TOP + 0.01 + 0.6 * Math.max(0.001, u); }
    cover.visible = true; cover.material.opacity = ease(prog(t, T.rules[2], 0.6)) * rOut; cover.visible = cover.material.opacity > 0.01;
    // bank + link
    grow(bank, prog(t, T.banks - 0.3, 0.55));
    { const a = vis(t, T.loan - 0.3, T.file, 0.5, 0.5); link.visible = a > 0.01; link.children.forEach((m) => (m.material.opacity = a)); }
    // file sheets: slide in flat on "file", unfold one by one
    files.forEach((s, i) => { grow(s, prog(t, T.file + i * 0.08, 0.45)); setAngle(s, 78 * ease(prog(t, tFile[i] - 0.05, 0.8))); });
    { const a = ease(prog(t, T.more, 0.6)); slot.visible = a > 0.01; slot.material.opacity = a; }
    // the travelling file (prepares → submits → back after questions)
    { const a = vis(t, T.prep - 0.2, T.complete, 0.3, 0.4); carrier.visible = a > 0.02; carrier.scale.setScalar(Math.max(0.001, a));
      const x0 = 5.75, x1 = P.office + 1.6; const go = ease(prog(t, T.submit - 0.2, 2.2)); carrier.position.set(lerp(x0, x1, go), 0, 0); }
    // question cards
    cards.forEach((s, i) => { grow(s, prog(t, T.three + i * 0.1, 0.45)); setAngle(s, 78 * ease(prog(t, tQ[i] - 0.05, 0.75))); });
    // build what was approved: the house rises inside the outline, sinks before the mistake beat
    { const u = ease(prog(t, T.build, 0.9)) * (1 - ease(prog(t, T.dig - 0.6, 0.5))); house.visible = u > 0.01; house.scale.set(1, Math.max(0.001, u), 1); }
    // the pit: dug too early (mistake) → filled back when the stamp lands → dug after approval (fix)
    { const d1 = ease(prog(t, T.dig, 0.8)) * (1 - ease(prog(t, T.stamp - 0.4, 0.4))); const d2 = ease(prog(t, tPit2, 0.8)); const d = Math.max(d1, d2);
      plug.position.y = -0.25 * d; plugGrass.visible = d < 0.06; spoil.visible = d > 0.02; spoil.scale.setScalar(Math.max(0.001, d)); }
  }

  // ---------- 2D: callouts (chip ≥ 22 px at the end of a thin leader) ----------
  const KC = { label: COL.label, orange: COL.orange, red: COL.red, teal: COL.teal, chalk: COL.chalk };
  const call = (p, dx, dy, text, kind, a, size = 22, abs = null) => { if (a <= 0.002) return; const ctx = env.ctx; const q = Array.isArray(p) ? p : env.proj(p);
    const wEst = text.length * size * 0.74 + size * 1.3; let ex = abs ? abs[0] : q[0] + dx, ey = abs ? abs[1] : Math.min(850, Math.max(150, q[1] + dy)); const right = abs ? false : dx < 0;
    if (right && ex - wEst < 700) ex = 700 + wEst; if (!right && ex + wEst > 1830) ex = 1830 - wEst;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = KC[kind]; ctx.fillStyle = KC[kind]; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], 4.5, 0, 7); ctx.fill(); ctx.restore(); env.chip(text, ex + (right ? -4 : 4), ey, { kind, a, align: right ? 'right' : 'left', size }); };
  const W3 = (x, y, z) => V(X + x, y, z);

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    // S14_1–2: the approved plan (the one idea) + its names
    const pTop = () => sheetPoint(planSheet, 0.5, 1.0, 0.02);
    call(pTop(), 70, -120, 'APPROVED PLAN', 'orange', vis(t, T.plan + 0.4, at('S14_3'), 0.3, 0.35), 24);
    call(W3(P.office, 1.5, ZB - 0.3), -40, -150, 'LOCAL AUTHORITY', 'label', vis(t, T.auth, at('S14_3'), 0.3, 0.35));
    [[T.sanction, 'PLAN SANCTION', -180], [T.licence, 'BUILDING LICENCE', -125]].forEach(([t0, s, dy]) => call(pTop(), 90, dy, s, 'label', vis(t, t0, at('S14_3'), 0.3, 0.35)));
    // S14_3–4: which office — four names, each orange as it is said, then calm
    ['CITY CORPORATION', 'MUNICIPALITY', 'DEVELOPMENT AUTHORITY', 'GRAM PANCHAYAT'].forEach((s, i) => { const t0 = T.offices[i], t1 = i < 3 ? T.offices[i + 1] : T.paper;
      const a = vis(t, t0, T.paper + 0.2, 0.3, 0.35); if (a <= 0) return; call(W3(P.office + 0.6, 1.5, ZB - 0.3), 160, -210 + i * 62, s, t < t1 ? 'orange' : 'label', a); });
    // S14_5–6: the rules printed on the plot
    [['SETBACKS', V(-1.05, Y, 0.88), -150, -120], ['HEIGHT', V(0.75, TOP + 1.21, -0.6), 120, -110], ['PLOT COVERAGE', V(0.5, Y, 0.3), 160, 40]].forEach(([s, p, dx, dy], i) => {
      const t0 = T.rules[i], t1 = i < 2 ? T.rules[i + 1] : T.banks; const a = vis(t, t0 + 0.2, T.banks + 0.2, 0.3, 0.35); if (a <= 0) return;
      call(W3(P.plot + p.x, p.y, ZB + 0.4 + p.z), dx, dy, s, t < t1 ? 'orange' : 'label', a); });
    // S14_7–8: bank needs the approved plan · trouble later (mistakes, red)
    call(W3(P.bank, 1.0, ZB - 0.9), 90, -110, 'HOME LOAN', 'orange', vis(t, T.loan, at('S14_8'), 0.3, 0.35));
    call(W3(P.bank, 1.0, ZB - 0.9), 90, -110, 'BANK · HOME LOAN', 'label', vis(t, at('S14_8'), at('S14_9'), 0.2, 0.35));
    { const pt = W3(P.plot, TOP + 0.1, ZB + 0.4); const a0 = vis(t, at('S14_8'), at('S14_9'), 0.3, 0.35); if (a0 > 0) { const q = env.proj(pt); env.cross(q[0], q[1] - 10, 16, a0 * ease(prog(t, at('S14_8') + 0.2, 0.4)), COL.red, 4);
      call(pt, -40, -170, 'NO APPROVAL · OR BUILT DIFFERENTLY', 'red', a0, 20); }
      ['WHEN YOU SELL', 'CONNECTIONS', 'ADDING A FLOOR'].forEach((s, i) => call(pt, 150, -60 + i * 58, s, 'red', vis(t, T.trouble[i], at('S14_9'), 0.3, 0.35))); }
    // S14_9–13: the file — the newest sheet named in orange
    FT.forEach(([s], i) => { const t1 = i < FT.length - 1 ? tFile[i + 1] : T.more; const a = vis(t, tFile[i] + 0.25, t1 + 0.05, 0.25, 0.25); if (a <= 0) return;
      call(sheetPoint(files[i], 0.5, 1.0, 0.02), i < 3 ? 40 : -40, -110, i === 2 ? 'TAX RECEIPTS' : i === 4 ? 'BUILDING PLAN · SECTIONS · ELEVATIONS' : i === 5 ? 'APPLICATION FORM' : s, 'orange', a, 24); });
    { const p = W3(P.slot, 0.02, -1.35 - 0.6); const a = vis(t, T.more + 0.2, T.prep, 0.3, 0.35); call(p, -60, -170, 'EXTRA PAPERS? ASK YOUR OFFICE', 'label', a);
      call(p, -60, -110, 'STRUCTURAL DETAILS', 'label', vis(t, T.struct, T.prep, 0.3, 0.35)); call(p, -60, -56, 'STABILITY CERTIFICATE', 'label', vis(t, T.stab, T.prep, 0.3, 0.35)); }
    env.chip('MANY AUTHORITIES: APPLY ONLINE', 1180, 250, { kind: 'label', a: vis(t, T.online, T.prep, 0.3, 0.35), size: 22 });
    // S14_14–15: architect prepares + submits; you check every name (teal ticks)
    { const cp = () => carrier.position.clone().add(V(X, 0.25, 0)); const cq = env.proj(cp()); if (cq[0] > 720 && cq[0] < 1800) call(cq, 60, -150, 'ARCHITECT PREPARES + SUBMITS', 'orange', vis(t, T.prep + 0.2, at('S14_15') - 0.4, 0.3, 0.35), 22);
      call(W3(P.office, 1.5, ZB - 0.3), 60, -110, 'QUESTIONS? ARCHITECT ANSWERS', 'label', vis(t, T.quest, T.complete, 0.3, 0.35)); }
    { const a = vis(t, at('S14_15'), T.three, 0.3, 0.35); if (a > 0) { files.forEach((s, i) => { const q = env.proj(sheetPoint(s, 0.86, 0.77, 0.03)); env.tick(q[0], q[1], 14, ease(prog(t, T.names + i * 0.16, 0.45)) * a, COL.teal, 4); });
      call(sheetPoint(files[2], 0.5, 1.0, 0.02), -40, -130, 'YOU CHECK: COMPLETE?', 'teal', vis(t, T.complete - 0.3, T.three, 0.3, 0.35)); call(sheetPoint(files[3], 0.5, 1.0, 0.02), 40, -130, 'NAMES MATCH?', 'teal', vis(t, T.names, T.three, 0.3, 0.35)); } }
    // S14_16–19: three questions, each orange while asked
    ['WHICH OFFICE APPROVES MY PLOT?', 'CURRENT LIST OF DOCUMENTS + FEES?', 'HOW LONG? HOW WILL I KNOW?'].forEach((s, i) => { const t1 = i < 2 ? tQ[i + 1] : at('S14_20');
      const a = vis(t, tQ[i] + 0.15, at('S14_20') + 0.2, 0.3, 0.35); if (a <= 0) return; call(sheetPoint(cards[i], 0.5, 1.0, 0.02), 0, 0, `${i + 1} · ${s}`, t < t1 ? 'orange' : 'label', a, 22, [980, 300 + i * 62]); });
    // S14_20–21: build what was approved · changes → architect → revised approval
    call(W3(P.plot + 0.6, 1.2, ZB + 0.4), 120, -130, 'BUILD WHAT WAS APPROVED', 'orange', vis(t, T.build + 0.4, T.changes, 0.3, 0.35), 24);
    call(W3(P.plot + 0.6, 1.2, ZB + 0.4), 120, -130, 'BUILT AS APPROVED', 'label', vis(t, T.changes, T.dig - 0.4, 0.2, 0.35));
    { const pTopP = pTop(); call(pTopP, -40, -150, 'CHANGES? ARCHITECT FIRST', 'label', vis(t, T.changes, T.dig - 0.3, 0.3, 0.35)); call(pTopP, -40, -94, 'MAY NEED A REVISED APPROVAL', 'label', vis(t, T.revised, T.dig - 0.3, 0.3, 0.35)); }
    // S14_22: the mistake — digging while the file is pending (red)
    { const a = vis(t, T.dig + 0.3, T.stamp - 0.1, 0.3, 0.3); const pit = W3(P.plot, 0.2, ZB + 0.4); if (a > 0) { const q = env.proj(pit); env.cross(q[0], q[1], 18, a * ease(prog(t, T.dig + 0.6, 0.4)), COL.red, 5); }
      call(pit, 120, -230, 'WORK STARTED TOO EARLY', 'red', a); call(sheetPoint(planSheet, 0.75, 0.72, 0.03), -40, -150, 'FILE: PENDING', 'red', vis(t, T.promise - 0.2, T.stamp - 0.1, 0.3, 0.3)); }
    // S14_23–24: the fix — approved plan in your hand, then dig (teal) · check with your local authority (teal)
    { const q = sheetPoint(planSheet, 0.75, 0.72, 0.03); env.ring(env.proj(q), t, T.stamp, COL.orange, 12, 90); call(q, -40, -150, 'APPROVED PLAN IN HAND', 'orange', vis(t, T.stamp + 0.35, T.check, 0.3, 0.35), 24);
      const pit = W3(P.plot, 0.2, ZB + 0.4); const a = vis(t, tPit2 + 0.5, T.next + 0.4, 0.3, 0.4); if (a > 0) { const pq = env.proj(pit); env.tick(pq[0], pq[1], 20, ease(prog(t, tPit2 + 0.5, 0.5)) * a, COL.teal, 5); }
      call(pit, 120, -230, 'THEN WORK STARTS', 'teal', a); call(W3(P.office, 1.5, ZB - 0.3), -40, -140, 'CHECK EVERY DETAIL WITH YOUR LOCAL AUTHORITY', 'teal', vis(t, T.check, T.next + 0.6, 0.3, 0.4), 20); }
  }

  return {
    from, to, update, draw,
    verbs: ['UNFOLD', 'PRINT', 'TRAVEL'],
    keys: [
      K(from, N, { dx: 0.4, fy: 0.6, fz: -0.6, yaw: -22, pitch: 32, dist: 40, tx: 1200, ty: 580 }),
      K(T.plan - 0.6, N, { dx: (P.office + P.plan) / 2 + 0.3, fy: 0.7, fz: ZB + 0.5, yaw: -28, pitch: 27, dist: 21, tx: 1180, ty: 610 }),
      K(at('S14_3'), N, { dx: P.office + 0.9, fy: 0.7, fz: ZB + 0.3, yaw: -28, pitch: 26, dist: 19, tx: 1100, ty: 640 }),
      K(T.offices[3] + 0.6, N, { dx: P.office + 1.0, fy: 0.7, fz: ZB + 0.3, yaw: -27, pitch: 26, dist: 18.2, tx: 1100, ty: 640 }),
      K(T.paper - 0.4, N, { dx: P.plot, fy: 0.5, fz: ZB + 0.5, yaw: -26, pitch: 36, dist: 17.5, tx: 1180, ty: 620 }),
      K(T.rules[2] + 0.8, N, { dx: P.plot + 0.1, fy: 0.5, fz: ZB + 0.5, yaw: -26, pitch: 37, dist: 16.8, tx: 1180, ty: 620 }),
      K(T.banks - 0.3, N, { dx: (P.plan + P.bank) / 2, fy: 0.6, fz: ZB + 0.6, yaw: -25, pitch: 31, dist: 23, tx: 1190, ty: 620 }),
      K(at('S14_9') - 0.9, N, { dx: (P.plan + P.bank) / 2, fy: 0.6, fz: ZB + 0.6, yaw: -25, pitch: 31, dist: 22.4, tx: 1190, ty: 620 }),
      K(T.file + 0.3, N, { dx: FX[2] + 0.6, fy: 0.6, fz: -1.3, yaw: -26, pitch: 27, dist: 20, tx: 1180, ty: 640 }),
      K(tFile[5] + 0.8, N, { dx: FX[3], fy: 0.6, fz: -1.3, yaw: -25, pitch: 27, dist: 19.5, tx: 1180, ty: 640 }),
      K(T.more - 0.2, N, { dx: (FX[3] + P.slot) / 2, fy: 0.6, fz: -1.2, yaw: -25, pitch: 28, dist: 21, tx: 1180, ty: 640 }),
      K(T.submit - 0.4, N, { dx: -1.2, fy: 0.5, fz: -0.8, yaw: -18, pitch: 31, dist: 41, tx: 1200, ty: 600 }),
      K(at('S14_15') - 0.2, N, { dx: FX[2] + 0.55, fy: 0.6, fz: -1.3, yaw: -25, pitch: 26, dist: 18.5, tx: 1180, ty: 650 }),
      K(T.three - 0.2, N, { dx: QX[1] - 0.2, fy: 0.4, fz: 0.6, yaw: -22, pitch: 33, dist: 22, tx: 1190, ty: 660 }),
      K(tQ[2] + 1.2, N, { dx: QX[1] - 0.1, fy: 0.4, fz: 0.8, yaw: -22, pitch: 33, dist: 21, tx: 1190, ty: 660 }),
      K(T.build - 0.6, N, { dx: (P.plan + P.plot) / 2, fy: 0.7, fz: ZB + 0.6, yaw: -27, pitch: 28, dist: 19.5, tx: 1180, ty: 630 }),
      K(T.dig - 0.3, N, { dx: (P.plan + P.plot) / 2 + 0.2, fy: 0.6, fz: ZB + 0.6, yaw: -27, pitch: 29, dist: 18.5, tx: 1180, ty: 630 }),
      K(T.check - 0.3, N, { dx: (P.office + P.plot) / 2, fy: 0.6, fz: ZB + 0.5, yaw: -25, pitch: 29, dist: 24, tx: 1190, ty: 620 }),
      K(T.next, N, { dx: 6.5, fy: 0.6, fz: -0.6, yaw: -22, pitch: 30, dist: 34, tx: 1200, ty: 600 }),
    ],
    heads: [
      [from, 'First, an approved *plan*.', 'From the local authority, before work starts.'],
      [at('S14_2'), 'First, an approved *plan*.', 'Often called plan sanction or a building licence.'],
      [at('S14_3'), 'Which *office* approves it?', 'It depends on where your plot is.'],
      [T.paper, 'More than *paperwork*.', 'It checks local rules: setbacks, height, how much of the plot you cover.'],
      [at('S14_7'), 'Banks often ask for *it*.', 'Built without it, or differently, trouble comes later.'],
      [at('S14_9'), 'What goes in the *file*.', 'It varies by place. Usually these papers.'],
      [at('S14_12'), 'Some offices ask *more*.', 'Structural details or a stability certificate. Many take applications online.'],
      [at('S14_14'), 'Your architect *submits*.', 'Your job: every document complete, the names matching everywhere.'],
      [at('S14_16'), 'Three *questions* before applying.'],
      [at('S14_20'), 'Build what was *approved*.', 'Changes? Talk to your architect first. Some need a revised approval.'],
      [at('S14_22'), 'Never dig on a *promise*.', 'Wait until the approved plan is in your hand.'],
      [T.next, 'Next: the Act 1 *checklist*.'],
    ],
    figs: [
      [from, 'Station 14 · a generic local authority and the approved plan · sample only · not to scale'],
      [T.paper, 'Rules the plan is checked against · no values shown'],
      [at('S14_9'), 'The approval file · sample papers · the list varies by place'],
      [at('S14_14'), 'Who submits, who checks'],
      [at('S14_16'), 'Three questions to ask before you apply'],
      [at('S14_20'), 'Approved plan first, then work · sample stamp'],
    ],
    notes: [
      [at('S14_1') + 0.6, T.paper, '[CONFIRM WITH YOUR LOCAL AUTHORITY]'],
      [at('S14_7'), T.file, '[ASK YOUR BANK]'],
      [at('S14_8'), T.file, '[CONFIRM WITH YOUR LOCAL AUTHORITY / ADVOCATE]'],
      [at('S14_9') + 0.4, at('S14_14'), '[DOCUMENT LIST: ASK YOUR LOCAL AUTHORITY / ARCHITECT]'],
      [T.online, at('S14_14'), '[ONLINE? ASK YOUR LOCAL AUTHORITY]'],
      [tQ[1], at('S14_20'), '[FEES AND TIMELINES: ASK YOUR LOCAL AUTHORITY]'],
      [T.revised, at('S14_22'), '[REVISED APPROVAL: CONFIRM WITH YOUR LOCAL AUTHORITY]'],
      [T.check, to, '[CONFIRM WITH YOUR LOCAL AUTHORITY]'],
    ],
    words: ['approved', 'sanction', 'licence', 'paperwork', 'file', 'khata', 'architect', 'questions', 'promise'],
  };
}
