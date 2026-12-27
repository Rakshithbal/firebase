// S01 · The whole journey — GOLDEN REFERENCE chapter for the M01 Build Line framework (lead verb HOLD, support TRAVEL).
// Script: scripts/M01/part_1.md § S01. Station 01 sits at env.X (= env.SX(1)); everything here is built in station-local coordinates
// on `root` (x along the line, z toward the camera, track at z = 0, objects of the line stand behind it at z ≈ −1 … −3).
// Beats (all on the narrator's word via env.tl):
//   S01_1–2  hold on the empty plot (it is there from t = 0: the cinematic opener ends on it)
//   S01_3–6  four quiet mistakes snap up in the front row, one per line, red mono callouts (red = mistakes only) · S01_7 they sink
//   S01_8–22 the whole journey on one line: an orange puck TRAVELs the track station to station as each stage is named —
//            plot (pegs) → papers unfold (owner? records? can you build?) → soil core, survey grid, budget stack → plan print,
//            drawing unfolds, teal approval tick → the house rises in order (footings, plinth, steel, columns, slab, walls, wires + pipes,
//            plaster, waterproofing, paint) → the orange key lands at the door → checks, last payments, papers, first monsoon
//   S01_23–28 three act brackets printed on the table, each lights orange as it is named; nine part notches ("every part stands alone")
//   S01_29–35 the promise (no prices / rates / rules) · who answers what: teal callouts advocate / engineer / local authority
//   S01_36   bridge: the camera drops back to the empty plot
// After its window the station keeps its finished journey model (the line remembers); the mistakes, puck and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, smooth, vis } = env;
  const { span, block, storey, wallWithOpenings, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8);
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.85 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0.0 });
  // grow helpers (pure: set from u only)
  const grow = (o, u, axis = 'xyz') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(u)); if (axis === 'y') o.scale.set(1, s, 1); else o.scale.setScalar(s); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const ink = (a) => `rgba(21,21,21,${a})`;                 // ink on cream paper (rgba(21,…) is never remapped by the palette)
  const sampleDoc = (title) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText(title, w * 0.1, h * 0.15);
    for (let i = 0; i < 9; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (0.25 + i * 0.065), w * (0.8 - (i % 3) * 0.12), h * 0.02); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.94); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };

  // ---------- layout along the station (x offsets from X) ----------
  const ZL = -1.9;                                           // depth of the journey models (behind the track)
  const P = { plot: -8.6, papers: -5.2, soil: -2.9, survey: -1.7, budget: -0.55, plan: 0.9, draw: 2.25, house: 5.2, hand: 9.1 };

  // plot (visible from t = 0): soil slab + grass, timber pegs (orange pegs while the plot is "the idea")
  const plot = new THREE.Group(); plot.position.set(P.plot, 0, ZL + 0.3); root.add(plot);
  plot.add(span(-1.6, 1.6, 0, 0.14, -1.3, 1.3, MAT.soilSide, 0.03), span(-1.52, 1.52, 0.14, 0.18, -1.22, 1.22, MAT.grass, 0.02));
  const pegs = (mat) => { const g = new THREE.Group(); [[-1.35, -1.05], [1.35, -1.05], [1.35, 1.05], [-1.35, 1.05]].forEach(([x, z]) => g.add(block(0.07, 0.42, 0.07, mat, { r: 0.01, at: V(x, 0.18 + 0.21, z) }))); return g; };
  const pegsT = pegs(timberMat), pegsO = pegs(M.orange); plot.add(pegsT, pegsO);
  const str = new THREE.Group(); [[-1.35, -1.05, 1.35, -1.05], [1.35, -1.05, 1.35, 1.05], [1.35, 1.05, -1.35, 1.05], [-1.35, 1.05, -1.35, -1.05]].forEach(([a, b, c, d]) => {
    const l = Math.hypot(c - a, d - b); const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.012, 0.012), std(PP.mortar, 0.9)); m.position.set((a + c) / 2, 0.5, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); str.add(m); }); plot.add(str);

  // four quiet mistakes (front row, z ≈ +4.2): paper, flooding plot, early payment, uncured slab
  const ZF = 4.2, VX = [-7.0, -3.6, -0.2, 3.2];
  const mis = VX.map((x) => { const g = new THREE.Group(); g.position.set(x, 0, ZF); root.add(g); return g; });
  { const s = unfoldSheet({ w: 0.85, h: 1.15, angle: 74, base: 0.45, draw: sampleDoc('DEED'), px: 220 }); mis[0].add(s); }
  mis[1].add(span(-0.9, 0.9, 0, 0.06, -0.7, 0.7, MAT.soilSide, 0.02), span(-1.2, -0.9, 0, 0.32, -0.7, 0.7, MAT.soilSide, 0.02), span(0.9, 1.2, 0, 0.32, -0.7, 0.7, MAT.soilSide, 0.02));
  const flood = span(-0.88, 0.88, 0.061, 0.2, -0.68, 0.68, waterMat, 0.01); mis[1].add(flood);
  [0, 1, 2].forEach((i) => mis[2].add(block(0.7, 0.2, 0.5, MAT.budget[0], { r: 0.025, at: V(0, 0.1 + i * 0.22, 0) })));
  mis[3].add(span(-0.9, 0.9, 0, 0.16, -0.65, 0.65, MAT.slab, 0.02));
  { const cr = [[-0.6, -0.3], [-0.25, -0.05], [0.0, -0.22], [0.3, 0.08], [0.62, 0.0]]; for (let i = 0; i < cr.length - 1; i++) mis[3].add(printLine(cr[i][0], cr[i][1], cr[i + 1][0], cr[i + 1][1], 0.025, '#3A332C', 1, 0.162)); }
  const misT = ['S01_3', 'S01_4', 'S01_5', 'S01_6'];
  const misText = ['PAPER NOT CHECKED', 'PLOT FLOODS', 'PAID TOO EARLY', 'SLAB NOT CURED'];

  // papers: three sample sheets lying flat, each stands up on its question
  const papers = [-0.95, 0, 0.95].map((dx, i) => { const s = unfoldSheet({ w: 0.82, h: 1.12, angle: 0, base: 0.42, draw: sampleDoc(['OWNER', 'RECORDS', 'PERMIT'][i]), px: 220 }); s.position.set(P.papers + dx, 0, ZL + 0.5); root.add(s); return s; });
  const paperQ = [['S01_11', 'owns', 'OWNER?'], ['S01_12', 'records', 'RECORDS?'], ['S01_13', 'build', 'CAN YOU BUILD?']];

  // soil core (strata), survey grid printed on the table, budget stack
  const soil = block(0.9, 0.95, 0.9, MAT.soilCut, { r: 0.03, at: V(0, 0.475, 0) }); const soilG = new THREE.Group(); soilG.position.set(P.soil, 0, ZL); soilG.add(soil); root.add(soilG);
  const survey = printPlane(1.5, 1.5, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.85)'; x.lineWidth = 3; x.strokeRect(4, 4, w - 8, h - 8); x.lineWidth = 1.5;
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo((w * i) / 6, 4); x.lineTo((w * i) / 6, h - 4); x.moveTo(4, (h * i) / 6); x.lineTo(w - 4, (h * i) / 6); x.stroke(); }
    x.fillStyle = 'rgba(238,243,250,0.9)'; for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) { x.beginPath(); x.arc((w * i) / 6, (h * j) / 6, 3.5, 0, 7); x.fill(); } }, { px: 160, y: 0.004 });
  survey.position.set(P.survey, 0.004, ZL); survey.material.opacity = 0; root.add(survey);
  const budget = [0, 1, 2, 3].map((i) => { const b = block(0.62, 0.2, 0.62, MAT.budget[0], { r: 0.025, at: V(P.budget, 0.1 + i * 0.22, ZL) }); root.add(b); return b; });

  // design: room plan printed flat (PRINT), elevation drawing unfolds (UNFOLD), approval = teal tick (2D)
  const plan = printPlane(1.7, 1.25, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.92)'; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 3;
    x.beginPath(); x.moveTo(w * 0.55, 6); x.lineTo(w * 0.55, h * 0.62); x.moveTo(6, h * 0.62); x.lineTo(w - 6, h * 0.62); x.moveTo(w * 0.3, h * 0.62); x.lineTo(w * 0.3, h - 6); x.stroke();
    x.fillStyle = 'rgba(143,179,218,0.9)'; x.font = `500 ${Math.round(h * 0.07)}px Plex`; x.fillText('LIVING', w * 0.08, h * 0.2); x.fillText('BED', w * 0.62, h * 0.2); x.fillText('KITCHEN', w * 0.35, h * 0.8); x.fillText('BATH', w * 0.06, h * 0.8); }, { px: 180, y: 0.004 });
  plan.position.set(P.plan, 0.004, ZL); plan.material.opacity = 0; root.add(plan);
  const drawing = unfoldSheet({ w: 1.15, h: 0.85, angle: 0, base: 0.4, px: 240, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.75); x.lineWidth = 3;
    x.strokeRect(w * 0.18, h * 0.4, w * 0.64, h * 0.42); x.beginPath(); x.moveTo(w * 0.14, h * 0.4); x.lineTo(w * 0.86, h * 0.4); x.moveTo(w * 0.18, h * 0.82); x.lineTo(w * 0.82, h * 0.82); x.stroke();
    x.strokeRect(w * 0.26, h * 0.5, w * 0.12, h * 0.14); x.strokeRect(w * 0.6, h * 0.5, w * 0.12, h * 0.14); x.strokeRect(w * 0.45, h * 0.58, w * 0.1, h * 0.24);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.fillText('ELEVATION · SAMPLE', w * 0.18, h * 0.22); } });
  drawing.position.set(P.draw, 0, ZL + 0.45); root.add(drawing);

  // the house rises in order (SNAP), at P.house
  const hs = new THREE.Group(); hs.position.set(P.house, 0, ZL); root.add(hs);
  hs.add(span(-1.95, 1.95, 0, 0.1, -1.6, 1.6, MAT.soilSide, 0.03));
  const CX = [-1.45, 0, 1.45], CZ = [-1.12, 1.12], PH = 0.38, Y1 = 1.55;
  const foot = [], bars = [], cols = [];
  CX.forEach((x) => CZ.forEach((z) => { foot.push(span(x - 0.27, x + 0.27, 0.1, 0.22, z - 0.27, z + 0.27, MAT.concrete, 0.02));
    const b = new THREE.Group(); [[-0.05, -0.05], [0.05, -0.05], [0.05, 0.05], [-0.05, 0.05]].forEach(([dx, dz]) => b.add(block(0.022, Y1 - 0.22, 0.022, steelMat, { r: 0.004, at: V(x + dx, 0.22 + (Y1 - 0.22) / 2, z + dz) }))); bars.push(b);
    cols.push(span(x - 0.11, x + 0.11, PH, Y1, z - 0.11, z + 0.11, MAT.concrete, 0.015)); }));
  foot.forEach((o) => hs.add(o)); bars.forEach((o) => hs.add(o)); cols.forEach((o) => hs.add(o));
  const plinth = span(-1.62, 1.62, 0.22, PH, -1.3, 1.3, MAT.plinthBase, 0.02); hs.add(plinth);
  const slab = span(-1.78, 1.78, Y1, Y1 + 0.13, -1.46, 1.46, MAT.slab, 0.02); hs.add(slab);
  const HWd = 3.04, HDd = 2.44, WH = Y1 - PH;
  const OPEN = { front: [{ x0: -0.25, x1: 0.35, y0: 0, y1: 0.95 }, { x0: -1.2, x1: -0.62, y0: 0.42, y1: 0.92 }, { x0: 0.72, x1: 1.3, y0: 0.42, y1: 0.92 }], left: [{ x0: -0.3, x1: 0.3, y0: 0.42, y1: 0.92 }], right: [{ x0: -0.3, x1: 0.3, y0: 0.42, y1: 0.92 }], back: [{ x0: -0.4, x1: 0.4, y0: 0.42, y1: 0.92 }] };
  const walls = storey(HWd, HDd, WH, { t: 0.1, mat: MAT.brick, ...OPEN }); walls.position.y = PH; hs.add(walls);
  // outer skins (plaster, then paint): four walls just outside the brick (gap 0.02, never coplanar)
  const skin = (mat, off) => { const g = new THREE.Group(); const w = HWd + 2 * off, d = HDd + 2 * off, t = 0.02;
    const f = wallWithOpenings(w, WH, t, OPEN.front, mat); f.position.z = d / 2 - t / 2; g.add(f);
    const b = wallWithOpenings(w, WH, t, OPEN.back, mat); b.position.z = -d / 2 + t / 2; b.rotation.y = Math.PI; g.add(b);
    const l = wallWithOpenings(d - 2 * t, WH, t, OPEN.left, mat); l.position.x = -w / 2 + t / 2; l.rotation.y = -Math.PI / 2; g.add(l);
    const r = wallWithOpenings(d - 2 * t, WH, t, OPEN.right, mat); r.position.x = w / 2 - t / 2; r.rotation.y = Math.PI / 2; g.add(r);
    g.position.y = PH; hs.add(g); return g; };
  const plaster = skin(MAT.mortar, 0.03), paint = skin(MAT.house, 0.06);
  const wp = span(-1.74, 1.74, Y1 + 0.13, Y1 + 0.16, -1.42, 1.42, MAT.screed, 0.01); hs.add(wp);
  const door = span(-0.24, 0.34, PH, PH + 0.94, HDd / 2 + 0.065, HDd / 2 + 0.1, timberMat, 0.01); hs.add(door);
  const zw = HDd / 2 + 0.008;                               // services traced on the brick face (later covered by plaster)
  const wire = flowLine([V(-1.35, PH + 0.15, zw), V(-1.35, PH + 1.0, zw), V(-0.45, PH + 1.05, zw), V(0.55, PH + 1.05, zw), V(0.55, PH + 0.6, zw)], { color: PP.orange, width: 0.035, dash: 0.1, gap: 0.06, opacity: 0.999 }); hs.add(wire);
  const pipe = flowLine([V(1.45, PH + 1.12, zw), V(1.45, PH + 0.2, zw), V(1.1, PH + 0.12, zw)], { color: PP.water, width: 0.05, dash: 0.6, gap: 0.001, opacity: 0.999 }); hs.add(pipe);
  // the key (orange): lands on the step at the door
  const key = new THREE.Group(); { const km = M.orange; const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 10, 28), km); bow.rotation.x = Math.PI / 2; bow.position.x = -0.16; key.add(bow);
    key.add(block(0.26, 0.035, 0.04, km, { r: 0.008, at: V(0.04, 0, 0) }), block(0.03, 0.035, 0.07, km, { r: 0.006, at: V(0.12, 0, 0.04) }), block(0.03, 0.035, 0.05, km, { r: 0.006, at: V(0.06, 0, 0.035) }));
    key.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
  const keyMeshes = []; key.traverse((o) => { if (o.isMesh) keyMeshes.push(o); }); const keyCalm = std('#D8C9A4', 0.45, { metalness: 0.4 });   // the key goes brass once the next idea takes the orange
  key.position.set(P.house + 0.05, 0.13, ZL + HDd / 2 + 0.5); key.rotation.y = 0.5; root.add(key);
  const step = span(P.house - 0.4, P.house + 0.5, 0, 0.1, ZL + HDd / 2 + 0.12, ZL + HDd / 2 + 0.75, MAT.concrete, 0.02); root.add(step);

  // handover zone: gate, checklist sheet, last payment, papers kept, first monsoon (rain)
  const hd = new THREE.Group(); hd.position.set(P.hand, 0, ZL); root.add(hd);
  const gate = new THREE.Group(); gate.add(span(-1.25, -1.05, 0, 0.75, 0.7, 0.9, MAT.concrete, 0.02), span(1.05, 1.25, 0, 0.75, 0.7, 0.9, MAT.concrete, 0.02));
  for (let i = 0; i < 8; i++) gate.add(span(-1.0 + i * 0.27, -0.97 + i * 0.27, 0.06, 0.62, 0.78, 0.82, timberMat, 0.005)); gate.add(span(-1.02, 1.02, 0.52, 0.56, 0.77, 0.83, timberMat, 0.005), span(-1.02, 1.02, 0.12, 0.16, 0.77, 0.83, timberMat, 0.005)); hd.add(gate);
  const check = unfoldSheet({ w: 0.7, h: 0.95, angle: 0, base: 0.35, px: 200, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.08)}px Plex`; x.fillText('CHECKS', w * 0.12, h * 0.16);
    for (let i = 0; i < 5; i++) { x.strokeStyle = ink(0.6); x.lineWidth = 2; x.strokeRect(w * 0.12, h * (0.27 + i * 0.13), h * 0.07, h * 0.07); x.fillStyle = ink(0.2); x.fillRect(w * 0.32, h * (0.29 + i * 0.13), w * 0.5, h * 0.03); } } });
  check.position.set(-0.75, 0, -0.55); hd.add(check);
  const pay = [0, 1].map((i) => { const b = block(0.45, 0.16, 0.45, MAT.budget[0], { r: 0.02, at: V(0.25, 0.08 + i * 0.18, -0.8) }); hd.add(b); return b; });
  const kept = [0, 1, 2].map((i) => { const b = block(0.62, 0.03, 0.82, std('#F3EFE6', 0.9), { r: 0.006, at: V(1.05, 0.016 + i * 0.034, -0.75) }); b.rotation.y = (i - 1) * 0.12; hd.add(b); return b; });
  const drops = []; { const r = rng(5); for (let i = 0; i < 34; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.32, 0.014), rainMat); d.userData.p = [lerp(-6.4, 1.6, r()), lerp(-1.8, 1.4, r()), r(), 0.8 + r() * 0.5]; hd.add(d); drops.push(d); } }

  // the travelling puck (TRAVEL): an orange disc riding the printed track from stage to stage
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.07, 40), M.orange); puck.castShadow = true; root.add(puck);
  const stops = [[at('S01_9'), P.plot], [at('S01_10'), P.papers], [at('S01_14'), (P.soil + P.budget) / 2], [at('S01_15'), (P.plan + P.draw) / 2], [at('S01_16'), P.house], [at('S01_21'), P.hand - 0.6]];

  // act brackets (PRINT) + part notches, printed in front of the track
  const ZB = 1.45; const ACTX = [[-10.4, 2.95], [3.25, 7.15], [7.45, 10.8]]; const ACTN = ['ACT 1 · BEFORE YOU BUILD', 'ACT 2 · THE STRUCTURE', 'ACT 3 · FINISHING AND MOVING IN'];
  const acts = ACTX.map(([x0, x1], i) => { const g = new THREE.Group(); root.add(g);
    const mk = (color, w) => { const h = new THREE.Group(); h.add(printLine(x0, ZB, x1, ZB, w, color, 0.999, 0.003), printLine(x0, ZB - 0.28, x0, ZB + 0.02, w, color, 0.999, 0.003), printLine(x1, ZB - 0.28, x1, ZB + 0.02, w, color, 0.999, 0.003)); return h; };
    const base = mk(PAL.ink, 0.035), hot = mk(PP.orange, 0.06); g.add(base, hot);
    const label = (color) => { const h = new THREE.Group(); const [a, b] = ACTN[i].split(' · ');
      const t1 = printText(a, { size: 0.32, weight: 600, align: 'left', spacing: 0.12, color }); t1.position.set(x0 + t1.userData.w / 2, 0.005, ZB + 0.5); h.add(t1);
      const t2 = printText(b, { size: 0.17, weight: 500, align: 'left', spacing: 0.14, color }); t2.position.set(x0 + t2.userData.w / 2, 0.005, ZB + 0.9); h.add(t2); return h; };
    const lb = label(PAL.ink), lo = label(PP.orange); lo.position.y = 0.0005; g.add(lb, lo);
    const parts = new THREE.Group(); for (let k = 0; k < 3; k++) { const a = lerp(x0, x1, k / 3), b = lerp(x0, x1, (k + 1) / 3); if (k) parts.add(printLine(a, ZB - 0.22, a, ZB + 0.02, 0.03, PAL.ink, 0.999, 0.004));
      const pt = printText('PART ' + (i * 3 + k + 1), { size: 0.2, weight: 500, spacing: 0.14, color: PP.label }); pt.position.set((a + b) / 2, 0.005, ZB - 0.45); parts.add(pt); } g.add(parts);
    return { g, base, hot, lb, lo, parts }; });
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const actT = [at('S01_24'), at('S01_25'), at('S01_26')];

  // ---------- timing of the house build ----------
  const tHouse = { foot: at('S01_18', 'foundation'), steel: at('S01_18', 'steel'), cols: at('S01_19', 'columns'), slab: at('S01_19', 'slabs'), walls: at('S01_19', 'walls'),
    wire: at('S01_20', 'wires'), pipe: at('S01_20', 'pipes'), plaster: at('S01_20', 'plaster'), wp: at('S01_20', 'waterproofing'), paint: at('S01_20', 'paint') };
  const tKey = at('S01_21', 'handover');
  const tHand = { check: at('S01_22', 'checks'), pay: at('S01_22', 'payments'), papers: at('S01_22', 'papers'), rain: at('S01_22', 'monsoon') };

  function update(t) {
    const on = t >= from;
    // plot: always there; orange pegs while the plot is named
    const po = vis(t, at('S01_9'), at('S01_10'), 0.25, 0.3); pegsO.visible = po > 0.5; pegsT.visible = !pegsO.visible;
    // mistakes: snap up on their line, sink after "avoid them"
    const sink = ease(prog(t, at('S01_7', 'avoid'), 0.9));
    mis.forEach((g, i) => { const t0 = at(misT[i]); const u = (t - t0) / 0.55; g.visible = on && u > 0 && sink < 0.999; if (!g.visible) return; snap(g, Math.min(1, u), { drop: 0.8, settle: 0.02 }); g.scale.set(1, Math.max(0.001, 1 - sink), 1); });
    { const f = ease(prog(t, at('S01_4') + 0.35, 1.2)); flood.visible = f > 0.01; flood.scale.y = Math.max(0.01, f); flood.position.y = 0.061 + 0.139 * Math.max(0.01, f) / 2; }
    // papers
    papers.forEach((s, i) => { const a0 = at('S01_10', 'papers'); grow(s, on ? prog(t, a0 + i * 0.12, 0.45) : 0); const [id, w] = paperQ[i]; setAngle(s, 80 * ease(prog(t, at(id, w) - 0.1, 0.8))); });
    // soil / survey / budget
    grow(soilG, on ? prog(t, at('S01_14', 'soil'), 0.6) : 0, 'y');
    { const u = on ? ease(prog(t, at('S01_14', 'survey'), 0.7)) : 0; op(survey, u * 0.95); survey.scale.set(Math.max(0.001, u), 1, 1); }
    budget.forEach((b, i) => pop(b, on ? t : -1e9, at('S01_14', 'budget') + i * 0.13, 0.45, 0.7));
    // design
    { const u = on ? ease(prog(t, at('S01_15', 'rooms'), 0.7)) : 0; op(plan, u); }
    grow(drawing, on ? prog(t, at('S01_15', 'drawings') - 0.2, 0.4) : 0); setAngle(drawing, 78 * ease(prog(t, at('S01_15', 'drawings'), 0.8)));
    // house, in build order
    const tt = on ? t : -1e9; hs.visible = on && t >= at('S01_16') - 0.2; hs.children[0].visible = true;
    foot.forEach((o, i) => pop(o, tt, tHouse.foot + i * 0.06, 0.45, 0.6)); pop(plinth, tt, tHouse.foot + 0.45, 0.5, 0.5);
    bars.forEach((o, i) => { const u = prog(tt, tHouse.steel + i * 0.05, 0.4); o.visible = u > 0; o.scale.set(1, Math.max(0.001, easeOut(u)), 1); o.position.y = 0.22 * (1 - Math.max(0.001, easeOut(u))); });
    cols.forEach((o, i) => pop(o, tt, tHouse.cols + i * 0.07, 0.5, 0.9)); pop(slab, tt, tHouse.slab, 0.55, 0.9);
    { const u = prog(tt, tHouse.walls, 0.9); walls.visible = u > 0; walls.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    { const a = ease(prog(tt, tHouse.wire, 0.4)); wire.visible = a > 0.01; wire.children.forEach((m) => (m.material.opacity = a)); }
    { const a = ease(prog(tt, tHouse.pipe, 0.4)); pipe.visible = a > 0.01; pipe.children.forEach((m) => (m.material.opacity = a)); }
    { const u = prog(tt, tHouse.plaster, 0.8); plaster.visible = u > 0; plaster.scale.set(1, Math.max(0.001, ease(u)), 1); }
    { const u = prog(tt, tHouse.wp, 0.5); wp.visible = u > 0; wp.scale.set(Math.max(0.001, ease(u)), 1, 1); }
    { const u = prog(tt, tHouse.paint, 0.8); paint.visible = u > 0; paint.scale.set(1, Math.max(0.001, ease(u)), 1); door.visible = u > 0.6; }
    // key + step
    step.visible = on && t >= tHouse.paint; pop(key, tt, tKey, 0.55, 1.0); { const m = t < at('S01_23') ? M.orange : keyCalm; keyMeshes.forEach((o) => (o.material = m)); }
    // handover zone
    hd.visible = on && t >= tKey - 0.2; pop(gate, tt, tKey + 0.35, 0.5, 0.8);
    grow(check, prog(tt, tHand.check - 0.25, 0.35)); setAngle(check, 76 * ease(prog(tt, tHand.check, 0.7)));
    pay.forEach((b, i) => pop(b, tt, tHand.pay + i * 0.12, 0.45, 0.6)); kept.forEach((b, i) => pop(b, tt, tHand.papers + i * 0.1, 0.4, 0.5));
    { const ra = vis(tt, tHand.rain, at('S01_23') + 0.6, 0.4, 0.8); rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 3.4 - (((t * sp * 2.2 + ph * 3.4) % 3.4) + 3.4) % 3.4; d.position.set(x, y + 0.16, z); }); }
    // puck
    { let x = stops[0][1]; for (let i = 1; i < stops.length; i++) x = lerp(x, stops[i][1], ease(prog(t, stops[i][0] - 0.1, 1.0)));
      const a = vis(t, at('S01_9') - 0.3, at('S01_23') + 0.3, 0.3, 0.5); puck.visible = on && a > 0.02; puck.scale.set(Math.max(0.001, a), 1, Math.max(0.001, a)); puck.position.set(x, 0.035, 0); }
    // act brackets: printed on "three acts", each lights orange as it is named; part notches on "every part"
    const ba = on ? ease(prog(t, at('S01_23', 'acts') - 0.3, 0.6)) : 0;
    acts.forEach((A, i) => { const ap = ease(prog(t, at('S01_23', 'acts') - 0.3 + i * 0.15, 0.6)) * (on ? 1 : 0); setOp(A.base, ap); setOp(A.lb, ap);
      const hot = vis(t, actT[i], i < 2 ? actT[i + 1] : at('S01_27'), 0.3, 0.3); setOp(A.hot, hot * ap); setOp(A.lo, hot * ap); setOp(A.parts, ap * ease(prog(t, at('S01_27', 'part') - 0.2, 0.6))); A.g.visible = ba > 0.003; });
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, out = (t1) => 1 - ease(prog(t, t1 - 0.3, 0.3));
    // mistakes (red)
    const mOut = out(at('S01_7', 'avoid') + 0.3);
    mis.forEach((g, i) => { const a = ease(prog(t, at(misT[i]) + 0.3, 0.3)) * mOut; if (a <= 0) return; const p = g.position.clone().add(V(X, i === 2 ? 0.75 : 0.5, 0)); L(p, { dx: i < 2 ? -40 : 40, dy: -120 - (i % 2) * 40 }, misText[i], { color: COL.red, side: i < 2 ? -1 : 1 }, a); });
    // plot
    L(V(X + P.plot, 0.55, ZL), { dx: -60, dy: -150 }, 'EMPTY PLOT', { side: -1, sub: 'STATION 01' }, vis(t, at('S01_9') + 0.15, at('S01_10') + 0.4));
    // paper questions
    paperQ.forEach(([id, w, s], i) => { const a = vis(t, at(id, w) + 0.3, at('S01_14'), 0.3, 0.35); if (a <= 0) return; L(sheetPoint(papers[i], 0.5, 1.0, 0.02), { dx: (i - 1) * 70, dy: -110 - i * 34 }, s, { side: i === 0 ? -1 : 1 }, a); });
    // soil / survey / budget
    [['soil', V(P.soil, 1.0, ZL), 'SOIL'], ['survey', V(P.survey, 0.02, ZL - 0.6), 'SURVEY'], ['budget', V(P.budget, 0.92, ZL), 'BUDGET']].forEach(([w, p, s], i) => {
      L(p.clone().add(V(X, 0, 0)), { dx: -30 + i * 40, dy: -110 - i * 30 }, s, { side: i ? 1 : -1 }, vis(t, at('S01_14', w) + 0.25, at('S01_15'), 0.3, 0.35)); });
    // design + approval tick (teal)
    L(V(X + P.plan - 0.3, 0.02, ZL - 0.4), { dx: -60, dy: -120 }, 'ROOMS', { side: -1 }, vis(t, at('S01_15', 'rooms') + 0.3, at('S01_16'), 0.3, 0.35));
    L(sheetPoint(drawing, 0.5, 1.0, 0.02), { dx: 40, dy: -120 }, 'DRAWINGS', { side: 1 }, vis(t, at('S01_15', 'drawings') + 0.5, at('S01_16'), 0.3, 0.35));
    { const a = vis(t, at('S01_15', 'approval'), at('S01_16') + 0.3, 0.2, 0.4); if (a > 0) { const q = env.proj(sheetPoint(drawing, 0.78, 0.72, 0.04)); env.ring(q, t, at('S01_15', 'approval'), COL.teal, 10, 70); env.tick(q[0], q[1], 22, ease(prog(t, at('S01_15', 'approval'), 0.45)) * a, COL.teal, 5);
      L(q, { dx: 70, dy: -70 }, 'APPROVAL', { side: 1, color: COL.teal, sub: 'PLAN APPROVED · SAMPLE' }, a * ease(prog(t, at('S01_15', 'approval') + 0.3, 0.3))); } }
    // contract + payment schedule (label chips by the house)
    { const a = vis(t, at('S01_17', 'contract'), at('S01_18'), 0.3, 0.35); const q = env.proj(V(X + P.house - 2.3, 0.4, ZL + 1.4));
      env.chip('CONTRACT', q[0] - 10, q[1] - 40, { a, align: 'right' }); env.chip('PAYMENT SCHEDULE', q[0] - 10, q[1] + 4, { a: vis(t, at('S01_17', 'schedule'), at('S01_18'), 0.3, 0.35), align: 'right' }); }
    // house stage callout: the latest stage named
    const st = [[tHouse.foot, 'FOUNDATION', 0.25], [tHouse.steel, 'STEEL', 0.9], [tHouse.cols, 'COLUMNS', 1.1], [tHouse.slab, 'SLAB', Y1 + 0.1], [tHouse.walls, 'WALLS', 1.0], [tHouse.wire, 'WIRES + PIPES', 1.1],
      [tHouse.plaster, 'PLASTER', 0.9], [tHouse.wp, 'WATERPROOFING', Y1 + 0.16], [tHouse.paint, 'PAINT', 0.9]];
    st.forEach(([t0, s, y], i) => { const t1 = i < st.length - 1 ? st[i + 1][0] : at('S01_21'); const a = vis(t, t0 + 0.2, t1 + 0.1, 0.25, 0.25); if (a <= 0) return;
      L(V(X + P.house + 1.6, PH + (y - PH) * 0.9, ZL + 1.2), { dx: 110, dy: -130 }, s, { side: 1, num: i + 1 }, a); });
    // handover
    { const a = vis(t, tKey + 0.3, at('S01_23'), 0.3, 0.4); L(key.position.clone().add(V(X, 0.05, 0)), { dx: -40, dy: -150 }, 'KEYS', { side: -1, sub: 'HANDOVER' }, a); }
    [['check', 'CHECKS', sheetPoint(check, 0.5, 1.0, 0.02)], ['pay', 'LAST PAYMENTS', V(X + P.hand + 0.25, 0.4, ZL - 0.8)], ['papers', 'PAPERS YOU KEEP', V(X + P.hand + 1.05, 0.12, ZL - 0.75)], ['rain', 'FIRST MONSOON', V(X + P.hand + 0.2, 2.2, ZL + 0.3)]]
      .forEach(([k, s, p], i) => L(p, { dx: 60 + (i % 2) * 30, dy: -100 - i * 38 }, s, { side: 1 }, vis(t, tHand[k] + 0.25, at('S01_23'), 0.3, 0.35)));
    // the promise: no prices, rates or rules (struck through in label grey — not a mistake, a promise)
    { const t1 = at('S01_32'); [['prices', 'PRICES'], ['rates', 'RATES'], ['rules', 'RULES']].forEach(([w, s], i) => { const a = vis(t, at('S01_30', w), t1, 0.3, 0.4); if (a <= 0) return;
      const x = 1180 + i * 190, y = 250; const cw = env.chip(s, x, y, { a, size: 18 }); const k = ease(prog(t, at('S01_30', w) + 0.25, 0.35));
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x - 6 + (cw + 12) * k, y); ctx.stroke(); ctx.restore(); });
      const a2 = vis(t, at('S01_31', 'town'), t1, 0.3, 0.4); ['YOUR TOWN', 'YOUR PLOT', 'THE YEAR'].forEach((s, i) => env.chip(s, 1180 + i * 205, 312, { a: a2 * ease(prog(t, at('S01_31', ['town', 'plot', 'year'][i]), 0.35)), size: 14 })); }
    // who answers what (teal = the fix: the right person)
    [['S01_33', 'advocate', 'PAPERS → ADVOCATE', sheetPoint(papers[1], 0.5, 1.0, 0.02), [880, 330], 1], ['S01_34', 'engineer', 'STRUCTURE → ENGINEER', V(X + P.house, Y1 + 0.2, ZL), [1480, 330], 1],
      ['S01_35', 'authority', 'APPROVALS → LOCAL AUTHORITY', sheetPoint(drawing, 0.5, 1.0, 0.02), [1180, 262], 1]]
      .forEach(([id, w, s, p, d, side]) => L(p, d, s, { side, color: COL.teal }, vis(t, at(id, w) - 0.1, at('S01_36') + 0.3, 0.3, 0.4)));
  }

  return {
    from, to, update, draw,
    verbs: ['HOLD', 'TRAVEL'],
    keys: [
      K(from, 1, { dx: -2.0, fy: 0.6, fz: 1.4, yaw: -24, pitch: 29, dist: 31, ty: 560 }),
      K(at('S01_2', 'quietly'), 1, { dx: -2.0, fy: 0.6, fz: 1.6, yaw: -24, pitch: 28, dist: 28.5, ty: 560 }),
      K(at('S01_7'), 1, { dx: -2.0, fy: 0.6, fz: 1.6, yaw: -25, pitch: 27, dist: 27, ty: 560 }),
      K(at('S01_8'), 1, { dx: 0.4, fy: 0.8, fz: -0.6, yaw: -20, pitch: 33, dist: 42, tx: 1200, ty: 560 }),
      K(at('S01_9'), 1, { dx: P.plot, fy: 0.5, fz: ZL + 0.6, yaw: -30, pitch: 28, dist: 19.5, tx: 1160, ty: 580 }),
      K(at('S01_10', 'papers'), 1, { dx: P.papers, fy: 0.6, fz: ZL + 0.6, yaw: -30, pitch: 27, dist: 19.5, tx: 1160, ty: 600 }),
      K(at('S01_13') + 1.0, 1, { dx: P.papers + 0.3, fy: 0.6, fz: ZL + 0.6, yaw: -29, pitch: 26.5, dist: 18.5, tx: 1160, ty: 600 }),
      K(at('S01_14'), 1, { dx: (P.soil + P.budget) / 2, fy: 0.6, fz: ZL + 0.5, yaw: -30, pitch: 27, dist: 19.5, tx: 1160, ty: 600 }),
      K(at('S01_15'), 1, { dx: (P.plan + P.draw) / 2, fy: 0.5, fz: ZL + 0.4, yaw: -30, pitch: 28, dist: 19.5, tx: 1160, ty: 600 }),
      K(at('S01_16'), 1, { dx: P.house, fy: 0.9, fz: ZL + 0.4, yaw: -30, pitch: 26, dist: 21, tx: 1170, ty: 590 }),
      K(at('S01_19', 'walls'), 1, { dx: P.house, fy: 0.9, fz: ZL + 0.3, yaw: -29, pitch: 25, dist: 19.5, tx: 1170, ty: 590 }),
      K(at('S01_20', 'plaster'), 1, { dx: P.house, fy: 0.9, fz: ZL + 0.3, yaw: -28, pitch: 23, dist: 17.5, tx: 1170, ty: 590 }),
      K(at('S01_21'), 1, { dx: (P.house + P.hand) / 2 + 0.6, fy: 0.8, fz: ZL + 0.4, yaw: -28, pitch: 26, dist: 22, tx: 1180, ty: 590 }),
      K(at('S01_23'), 1, { dx: 0.3, fy: 0.0, fz: 0.2, yaw: -14, pitch: 46, dist: 44, tx: 1180, ty: 560 }),
      K(actT[0], 1, { dx: -3.8, fy: 0.0, fz: 0.4, yaw: -16, pitch: 42, dist: 31, tx: 1180, ty: 560 }),
      K(actT[1], 1, { dx: P.house, fy: 0.2, fz: 0.2, yaw: -18, pitch: 40, dist: 29, tx: 1180, ty: 560 }),
      K(actT[2], 1, { dx: P.hand - 0.2, fy: 0.2, fz: 0.2, yaw: -18, pitch: 40, dist: 29, tx: 1180, ty: 560 }),
      K(at('S01_27'), 1, { dx: 0.3, fy: 0.0, fz: 0.2, yaw: -14, pitch: 45, dist: 46, tx: 1180, ty: 570 }),
      K(at('S01_29'), 1, { dx: 0.6, fy: 0.4, fz: -0.6, yaw: -20, pitch: 36, dist: 41, tx: 1200, ty: 600 }),
      K(at('S01_33'), 1, { dx: 0.2, fy: 0.6, fz: -1.0, yaw: -22, pitch: 31, dist: 35, tx: 1190, ty: 620 }),
      K(at('S01_35') + 1.2, 1, { dx: 0.4, fy: 0.6, fz: -1.0, yaw: -22, pitch: 30.5, dist: 34, tx: 1190, ty: 620 }),
      K(at('S01_36', 'begin'), 1, { dx: P.plot, fy: 0.5, fz: ZL + 0.6, yaw: -30, pitch: 27, dist: 18, tx: 1160, ty: 600 }),
      K(Math.max(at('S01_36', 'begin') + 1.3, tl.end('S01_36') + 0.3), 1, { dx: P.plot + 0.2, fy: 0.5, fz: ZL + 0.6, yaw: -30, pitch: 27, dist: 17.5, tx: 1160, ty: 600 }),
    ],
    heads: [
      [from, 'Your biggest *project*.'],
      [at('S01_2'), 'Mistakes happen *quietly*.', 'Long before anyone notices.'],
      [at('S01_3'), 'Four *quiet* mistakes.'],
      [at('S01_7'), 'From plot to *keys*.', 'This guide helps you avoid them, step by step.'],
      [at('S01_8'), 'The whole *journey*, one line.'],
      [at('S01_10'), 'First, the *papers*.', 'Who owns it? What do the records say? Can you build on it at all?'],
      [at('S01_14'), 'Soil, survey, *budget*.'],
      [at('S01_15'), 'Design, then *approval*.', 'Rooms, drawings, and the plan approval.'],
      [at('S01_16'), 'Then the house *rises*.', 'Contract and payments, foundation and steel, columns, slabs and walls.'],
      [at('S01_20'), 'Services and *finishes*.', 'Wires and pipes, plaster and waterproofing, floors, kitchen, bathrooms, paint.'],
      [at('S01_21'), 'Finally, the *handover*.', 'Checks, last payments, the papers you keep, your first monsoon.'],
      [at('S01_23'), 'Three *acts*, one line.'],
      [at('S01_27'), 'Every part stands *alone*.', 'Watch it end to end, or jump to your stage.'],
      [at('S01_29'), 'One *promise*.', 'No prices, rates or rules that change from place to place.'],
      [at('S01_32'), 'Ask the right *person*.', 'The questions to ask, and who should answer them.'],
      [at('S01_36'), 'Begin with the *plot*.'],
    ],
    figs: [
      [from, 'Station 01 · the empty plot · not to scale'],
      [at('S01_3'), 'Four quiet mistakes · not to scale'],
      [at('S01_8'), 'The whole journey on one line, plot to keys · not to scale'],
      [at('S01_23'), 'Three acts, nine parts, one line'],
      [at('S01_29'), 'Who answers what'],
    ],
    notes: [
      [at('S01_8') + 0.6, at('S01_23'), '[CONFIRM THE USUAL ORDER FOR YOUR TOWN WITH YOUR ENGINEER / ARCHITECT]'],
    ],
    words: ['quietly', 'keys', 'journey', 'papers', 'handover', 'acts', 'advocate', 'engineer', 'authority', 'plot'],
  };
}
