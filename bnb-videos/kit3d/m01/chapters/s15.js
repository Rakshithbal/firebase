// S15 · Act 1 checklist before you break ground (lead verb TRAVEL, support SNAP + UNFOLD). Script: scripts/M01/part_3.md § S15.
// Station 15 = an assembly line of eleven gates over the printed track, one per checklist line. An orange puck (the start of the build)
// rides the track toward the first pit; each gate's boom only lifts (teal tick printed in front) once its line is ticked.
// Beats (on the narrator's word via env.tl):
//   S15_1–3   hold on the empty line: the printed pit outline and the shovel at the far end ("before the first pit is dug")
//   S15_4–5   "checklist": eleven gates snap up along the track, booms down; the puck appears at the start
//   S15_6–27  each line: the puck travels to its gate on the name, the gate's object snaps / unfolds on the detail words,
//             the boom lifts + teal tick at the end of the line — plot · title · khata · encumbrance · land use · ground · money ·
//             team · design · drawings · approval
//   S15_28    mistake: one gate goes blank (boom drops red), a red WAIT bar locks the pit; S15_29 fix: it ticks again, the bar turns
//             teal and lifts, the puck rides into the pit zone; red chips: stopping halfway / problems when you sell
//   S15_30–32 the papers ride over the track into one file folder; originals safe / copies to meetings; teal: advocate, engineer
//   S15_33–34 pull back: ACT 1 bracket printed under the whole line · S15_35 Act 2 kit (footing pegs, outlines) appears at the pit
// After `to`: the gates (booms up), objects and the folder stay; puck, wait bar, bracket and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), paperMat = std('#F3EFE6', 0.9), kraftMat = std('#C8A878', 0.85);
  const boomMat = std(PP.ink, 0.6), redMat = std(PAL.red, 0.6), tealMat = std(COL.teal, 0.6);
  const pawnMat = MAT.model || std(PP.ink, 0.7);
  const W3 = (x, y, z) => V(X + x, y, z);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const sampleDoc = (title, extra) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`;
    title.split('\n').forEach((s, i) => x.fillText(s, w * 0.1, h * (0.14 + i * 0.09)));
    const y0 = 0.3 + (title.split('\n').length - 1) * 0.06; for (let i = 0; i < 7; i++) { x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * (y0 + i * 0.07), w * (0.8 - (i % 3) * 0.12), h * 0.02); }
    if (extra) extra(x, w, h); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const opac = (o, a) => { o.visible = a > 0.003; o.traverse((m) => { if (m.material) m.material.opacity = a; }); };

  // ---------- layout ----------
  const ZL = -1.9;                                            // depth of the gate objects (behind the track)
  const NG = 11, GX = Array.from({ length: NG }, (_, i) => -9.4 + i * 1.78);
  const PIT = 10.35, BAR = 9.35;
  const nameT = GX.map((_, i) => at('S15_' + (6 + i * 2)));
  const lineId = GX.map((_, i) => 'S15_' + (7 + i * 2));
  const tickT = GX.map((_, i) => tl.end(lineId[i]) - 0.5);
  const tCheck = at('S15_4', 'checklist');
  const BAD = 9;                                              // the gate that "goes blank" in the mistake beat (drawings)
  const blankT = at('S15_28', 'blank'), waitT = at('S15_28', 'wait'), fixT = at('S15_29', 'fixing');
  const fileT = at('S15_30', 'file'), actT = at('S15_33', 'act'), act2T = at('S15_35', 'act');
  const G = [
    ['PLOT', 'LOCATION · ROAD · SHAPE · SETBACKS', 0.5], ['TITLE', 'MOTHER DEED · SALE DEED · CLEAN CHAIN', 0.95], ['KHATA', 'A OR B RECORD · LOAN · APPROVAL', 0.98],
    ['ENCUMBRANCE', 'CERTIFICATE CLEAR', 0.98], ['LAND USE', 'RESIDENTIAL · APPROVED LAYOUT', 0.05], ['GROUND', 'SOIL TEST · SURVEY MARKS MATCH', 0.8],
    ['MONEY', 'BUDGET + BUFFER · LOAN IN STAGES', 0.95], ['TEAM', 'ARCHITECT · ENGINEER · CONTRACTOR', 0.75], ['DESIGN', 'LAYOUT FOR YOUR FAMILY · VAASTU EARLY', 0.05],
    ['DRAWINGS', 'COMPLETE · MATCHED · SIGNED · DATED', 0.14], ['APPROVAL', 'APPROVED PLAN IN YOUR HAND', 0.98]];

  // ---------- the gates: two posts + a boom across the track (hinged at the back post), printed name + teal tick in front ----------
  const gates = GX.map((x, i) => {
    const g = new THREE.Group(); g.position.set(x, 0, 0); root.add(g);
    g.add(block(0.08, 0.72, 0.08, steelMat, { r: 0.01, at: V(0, 0.36, -0.74) }), block(0.08, 0.5, 0.08, steelMat, { r: 0.01, at: V(0, 0.25, 0.74) }));
    const pv = new THREE.Group(); pv.position.set(0, 0.5, -0.74); g.add(pv);
    const boom = block(0.06, 0.06, 1.5, boomMat, { r: 0.015, at: V(0, 0, 0.75) }); pv.add(boom);
    const lab = printText(G[i][0], { size: 0.2, weight: 600, spacing: 0.1, color: PAL.ink }); lab.position.set(0, 0.005, i % 2 ? 1.95 : 1.45); g.add(lab);
    const tk = new THREE.Group(); tk.add(printLine(-0.16, 0.86, -0.05, 0.98, 0.05, COL.teal, 0.999, 0.006), printLine(-0.05, 0.98, 0.17, 0.72, 0.05, COL.teal, 0.999, 0.006)); g.add(tk);
    return { g, pv, boom, lab, tk };
  });

  // ---------- gate objects (true materials), built at (GX[i], 0, ZL) ----------
  const obj = GX.map((x) => { const g = new THREE.Group(); g.position.set(x, 0, ZL); root.add(g); return g; });
  // 0 plot: soil + grass, pegs, road strip, setback line
  const plot = new THREE.Group(); obj[0].add(plot);
  plot.add(span(-0.72, 0.72, 0, 0.1, -0.6, 0.55, MAT.soilSide, 0.02), span(-0.66, 0.66, 0.1, 0.13, -0.54, 0.49, MAT.grass, 0.01));
  [[-0.6, -0.48], [0.6, -0.48], [0.6, 0.43], [-0.6, 0.43]].forEach(([a, b]) => plot.add(block(0.05, 0.28, 0.05, timberMat, { r: 0.008, at: V(a, 0.13 + 0.14, b) })));
  const road = span(-0.85, 0.85, 0, 0.03, 0.62, 0.9, MAT.concrete, 0.01); obj[0].add(road);
  const setback = printPlane(1.0, 0.68, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 5; x.setLineDash([14, 10]); x.strokeRect(6, 6, w - 12, h - 12); }, { px: 120, y: 0.004 });
  setback.position.set(0, 0.134, -0.03); setback.material.opacity = 0; obj[0].add(setback);
  // 1 title: two sample deeds
  const deeds = [-0.34, 0.34].map((dx, i) => { const s = unfoldSheet({ w: 0.6, h: 0.84, angle: 0, base: 0.3, px: 240, draw: sampleDoc(i ? 'SALE\nDEED' : 'MOTHER\nDEED') }); s.position.set(dx, 0, 0.25); obj[1].add(s); return s; });
  // 2 khata: one record card, boxes A / B
  const khata = unfoldSheet({ w: 0.8, h: 0.9, angle: 0, base: 0.3, px: 240, draw: sampleDoc('KHATA', (x, w, h) => { x.strokeStyle = ink(0.7); x.lineWidth = 3; x.font = `700 ${Math.round(h * 0.11)}px Plex`; x.fillStyle = ink(0.75);
    [[0.18, 'A'], [0.56, 'B']].forEach(([u, s]) => { x.strokeRect(w * u, h * 0.66, w * 0.24, h * 0.17); x.fillText(s, w * (u + 0.07), h * 0.79); }); }) });
  khata.position.set(0, 0, 0.25); obj[2].add(khata);
  // 3 encumbrance certificate
  const ec = unfoldSheet({ w: 0.8, h: 0.9, angle: 0, base: 0.3, px: 240, draw: sampleDoc('ENCUMBRANCE\nCERTIFICATE', (x, w, h) => { x.strokeStyle = ink(0.7); x.lineWidth = 3; x.strokeRect(w * 0.1, h * 0.7, w * 0.42, h * 0.13);
    x.fillStyle = ink(0.8); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText('CLEAR', w * 0.15, h * 0.795); }) });
  ec.position.set(0, 0, 0.25); obj[3].add(ec);
  // 4 land use: an approved layout printed flat (roads + plots, one plot marked)
  const layout = printPlane(1.35, 1.05, (x, w, h) => { x.fillStyle = 'rgba(251,250,247,0.08)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 4; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = 'rgba(143,179,218,0.35)'; x.fillRect(5, h * 0.45, w - 10, h * 0.12); x.fillRect(w * 0.48, 5, w * 0.1, h - 10);
    x.strokeStyle = 'rgba(238,243,250,0.6)'; x.lineWidth = 2; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const px = c < 2 ? 0.06 + c * 0.2 : 0.62 + (c - 2) * 0.17, py = r ? 0.62 : 0.08; x.strokeRect(w * px, h * py, w * 0.15, h * 0.3); }
    x.strokeStyle = 'rgba(238,243,250,1)'; x.lineWidth = 5; x.strokeRect(w * 0.26, h * 0.62, w * 0.15, h * 0.3); }, { px: 160, y: 0.004 });
  layout.position.set(0, 0.004, 0.05); layout.material.opacity = 0; obj[4].add(layout);
  // 5 ground: soil core with strata + three survey pegs
  const core = block(0.42, 0.7, 0.42, MAT.soilCut, { r: 0.02, at: V(-0.28, 0.35, -0.05) }); obj[5].add(core);
  const spegs = [[0.3, -0.35], [0.55, 0.1], [0.2, 0.35]].map(([a, b]) => { const p = new THREE.Group(); p.add(block(0.05, 0.3, 0.05, timberMat, { r: 0.008, at: V(0, 0.15, 0) }), block(0.07, 0.04, 0.07, std(PP.label, 0.6), { r: 0.01, at: V(0, 0.31, 0) })); p.position.set(a, 0, b); obj[5].add(p); return p; });
  // 6 money: budget stack, a lighter buffer block on top, loan released in stages (three steps)
  const bud = [0, 1, 2].map((i) => { const b = block(0.48, 0.17, 0.48, MAT.budget[0], { r: 0.02, at: V(-0.32, 0.085 + i * 0.19, 0) }); obj[6].add(b); return b; });
  const buffer = block(0.48, 0.17, 0.48, std(PP.label, 0.6, { transparent: true, opacity: 0.55 }), { r: 0.02, at: V(-0.32, 0.085 + 3 * 0.19, 0) }); obj[6].add(buffer);
  const steps = [0, 1, 2].map((i) => { const b = block(0.22, 0.12 + i * 0.14, 0.4, MAT.budget[0], { r: 0.015, at: V(0.2 + i * 0.25, (0.12 + i * 0.14) / 2, 0.05) }); obj[6].add(b); return b; });
  // 7 team: three faceless pawns
  const pawns = [-0.42, 0, 0.42].map((dx) => { const p = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.42, 16), pawnMat); body.position.y = 0.21; body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), pawnMat); head.position.y = 0.53; head.castShadow = true; p.add(body, head); p.position.set(dx, 0, 0); obj[7].add(p); return p; });
  // 8 design: room layout printed flat + a small compass (Vaastu decided early)
  const planP = printPlane(1.15, 0.85, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.92)'; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 3;
    x.beginPath(); x.moveTo(w * 0.5, 6); x.lineTo(w * 0.5, h * 0.6); x.moveTo(6, h * 0.6); x.lineTo(w - 6, h * 0.6); x.moveTo(w * 0.32, h * 0.6); x.lineTo(w * 0.32, h - 6); x.stroke(); }, { px: 170, y: 0.004 });
  planP.position.set(-0.15, 0.004, 0.05); planP.material.opacity = 0; obj[8].add(planP);
  const compass = printPlane(0.5, 0.5, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2, w * 0.36, 0, 7); x.stroke();
    x.fillStyle = 'rgba(238,243,250,0.95)'; x.beginPath(); x.moveTo(w / 2, h * 0.16); x.lineTo(w * 0.42, h / 2); x.lineTo(w * 0.58, h / 2); x.fill(); x.font = `700 ${Math.round(h * 0.2)}px Plex`; x.textAlign = 'center'; x.fillText('N', w / 2, h * 0.13 + 4); }, { px: 160, y: 0.005 });
  compass.position.set(0.62, 0.005, -0.3); compass.material.opacity = 0; obj[8].add(compass);
  // 9 drawings: three sheets landing in a set (plan, elevation, structural)
  const sheets = [0, 1, 2].map((i) => { const b = block(0.9, 0.018, 0.66, paperMat, { r: 0.004, at: V(-0.06 + i * 0.06, 0.01 + i * 0.024, 0.02 - i * 0.05) }); b.rotation.y = (i - 1) * 0.06; obj[9].add(b); return b; });
  const topSheet = printPlane(0.84, 0.6, (x, w, h) => { x.fillStyle = 'rgba(251,250,247,0)'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.75); x.lineWidth = 3; x.strokeRect(w * 0.12, h * 0.15, w * 0.6, h * 0.62);
    x.beginPath(); x.moveTo(w * 0.42, h * 0.15); x.lineTo(w * 0.42, h * 0.77); x.stroke(); x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.07)}px Plex`; x.fillText('SAMPLE · SIGNED · DATED', w * 0.08, h * 0.92); }, { px: 220, y: 0.004 });
  topSheet.position.set(0.06, 0.01 + 2 * 0.024 + 0.0125, -0.08); topSheet.rotation.y = 0.06; topSheet.material.opacity = 0; obj[9].add(topSheet);
  // 10 approval: the approved plan, standing
  const appr = unfoldSheet({ w: 0.8, h: 0.92, angle: 0, base: 0.3, px: 240, draw: sampleDoc('APPROVED\nPLAN', (x, w, h) => { x.strokeStyle = ink(0.65); x.lineWidth = 3; x.strokeRect(w * 0.12, h * 0.58, w * 0.5, h * 0.26); x.beginPath(); x.moveTo(w * 0.37, h * 0.58); x.lineTo(w * 0.37, h * 0.84); x.stroke(); }) });
  appr.position.set(0, 0, 0.25); obj[10].add(appr);

  // ---------- the pit zone: dashed pit outline + shovel; red WAIT bar; Act 2 kit ----------
  const pit = new THREE.Group(); pit.position.set(PIT, 0, ZL + 0.1); root.add(pit);
  const pitOut = printPlane(1.5, 1.3, (x, w, h) => { x.fillStyle = 'rgba(90,64,44,0.35)'; x.fillRect(8, 8, w - 16, h - 16); x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 5; x.setLineDash([16, 12]); x.strokeRect(8, 8, w - 16, h - 16); }, { px: 120, y: 0.004 });
  pit.add(pitOut);
  const shovel = new THREE.Group(); { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 10), timberMat); h.position.y = 0.6; h.castShadow = true; shovel.add(h);
    shovel.add(block(0.22, 0.03, 0.04, timberMat, { r: 0.008, at: V(0, 1.12, 0) }), block(0.24, 0.3, 0.03, steelMat, { r: 0.01, at: V(0, 0.08, 0) })); }
  shovel.position.set(0.95, 0, 0.35); pit.add(shovel);
  const a2 = new THREE.Group(); pit.add(a2);
  const a2pegs = [[-0.55, -0.45], [0.55, -0.45], [0.55, 0.45], [-0.55, 0.45]].map(([a, b]) => { const p = block(0.05, 0.3, 0.05, timberMat, { r: 0.008, at: V(a, 0.15, b) }); a2.add(p); return p; });
  const a2foot = printPlane(1.3, 1.1, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 4; [[0.08, 0.1], [0.68, 0.1], [0.68, 0.62], [0.08, 0.62]].forEach(([u, v]) => x.strokeRect(w * u, h * v, w * 0.24, h * 0.28)); }, { px: 140, y: 0.006 });
  a2foot.position.y = 0.006; a2foot.material.opacity = 0; a2.add(a2foot);
  const a2txt = printText('ACT 2 · THE STRUCTURE', { size: 0.22, weight: 600, spacing: 0.12, color: PP.orange }); a2txt.position.set(PIT - 0.2, 0.005, 2.75); a2txt.material.opacity = 0; root.add(a2txt);
  const bar = new THREE.Group(); bar.position.set(BAR, 0, 0); root.add(bar);
  bar.add(block(0.09, 0.7, 0.09, steelMat, { r: 0.01, at: V(0, 0.35, -0.74) }), block(0.09, 0.5, 0.09, steelMat, { r: 0.01, at: V(0, 0.25, 0.74) }));
  const barPv = new THREE.Group(); barPv.position.set(0, 0.46, -0.74); bar.add(barPv);
  const barBoom = block(0.11, 0.11, 1.55, redMat, { r: 0.02, at: V(0, 0, 0.77) }); barPv.add(barBoom);

  // ---------- the puck (TRAVEL) ----------
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 40), M.orange); puck.castShadow = true; root.add(puck);
  const stops = [[tCheck, GX[0] - 1.0, 0.6]];
  GX.forEach((x, i) => stops.push([nameT[i] - 0.1, x - 0.55, 1.0]));
  stops.push([at('S15_28'), BAR - 0.5, 1.0], [fixT + 0.9, PIT - 0.2, 1.1]);

  // ---------- papers ride into one file (TRAVEL over the track) ----------
  const FOLD = V(-0.6, 0, 3.3);
  const folder = new THREE.Group(); folder.position.copy(FOLD); root.add(folder);
  folder.add(span(-0.6, 0.6, 0, 0.03, -0.42, 0.42, kraftMat, 0.01));
  const flap = span(-0.6, 0.6, 0, 0.025, -0.84, 0, kraftMat, 0.01); const flapPv = new THREE.Group(); flapPv.position.set(0, 0.02, -0.42); flapPv.add(flap); flapPv.rotation.x = -0.35; folder.add(flapPv);
  const srcs = [[1, -0.34, 0.5], [1, 0.34, 0.5], [2, 0, 0.5], [3, 0, 0.5], [9, 0, 0.12], [10, 0, 0.5]];
  const flyers = srcs.map(() => { const b = block(0.62, 0.014, 0.44, paperMat, { r: 0.003 }); root.add(b); return b; });

  // ---------- ACT 1 bracket printed under the whole line ----------
  const ZB = 4.5, BX0 = -10.4, BX1 = 8.9;
  const mkBracket = (color, w) => { const h = new THREE.Group(); h.add(printLine(BX0, ZB, BX1, ZB, w, color, 0.999, 0.003), printLine(BX0, ZB - 0.3, BX0, ZB + 0.02, w, color, 0.999, 0.003), printLine(BX1, ZB - 0.3, BX1, ZB + 0.02, w, color, 0.999, 0.003));
    const t1 = printText('ACT 1', { size: 0.4, weight: 600, align: 'left', spacing: 0.12, color }); t1.position.set(BX0 + t1.userData.w / 2, 0.005, ZB + 0.55); h.add(t1);
    const t2 = printText('BEFORE YOU BUILD', { size: 0.22, weight: 500, align: 'left', spacing: 0.14, color }); t2.position.set(BX0 + t1.userData.w + 0.15 + t2.userData.w / 2, 0.005, ZB + 0.6); h.add(t2); root.add(h); return h; };
  const brCalm = mkBracket(PAL.ink, 0.035), brHot = mkBracket(PP.orange, 0.06);

  // ---------- update (pure in t) ----------
  function update(t) {
    const on = t >= from, live = on && t < to + 0.05;
    root.visible = on; if (!on) return;
    const tt = t;
    // gates: snap up in a quick sweep on "checklist"; booms lift when their line is ticked (the bad gate drops and lifts again)
    gates.forEach((G0, i) => { pop(G0.g, tt, tCheck - 0.2 + i * 0.07, 0.45, 0.7);
      let l = ease(prog(t, tickT[i], 0.6)); let tk = l;
      if (i === BAD) { const down = ease(prog(t, blankT, 0.5)), up = ease(prog(t, fixT, 0.6)); l = Math.max(l * (1 - down), up); tk = Math.max(tk * (1 - down), up); G0.boom.material = t >= blankT && t < fixT ? redMat : (t >= fixT && live ? tealMat : boomMat); }
      G0.pv.rotation.y = l * 88 * D2R; opac(G0.tk, tk * 0.999); });   // the boom swings open along the line (direction of travel), clear of the objects
    // objects
    const ow = (i) => obj[i].visible = t >= nameT[i] - 0.2;
    for (let i = 0; i < NG; i++) ow(i);
    pop(plot, tt, nameT[0] + 0.1, 0.5, 0.6);
    { const u = ease(prog(t, at(lineId[0], 'road'), 0.5)); road.visible = u > 0.01; road.scale.set(Math.max(0.001, u), 1, 1); }
    setback.material.opacity = 0.95 * ease(prog(t, at(lineId[0], 'setbacks'), 0.5)); setback.visible = setback.material.opacity > 0.01;
    deeds.forEach((s, i) => { grow(s, prog(t, nameT[1] + 0.1 + i * 0.12, 0.4)); setAngle(s, 78 * ease(prog(t, at(lineId[1], i ? 'sale' : 'mother') - 0.1, 0.7))); });
    grow(khata, prog(t, nameT[2] + 0.1, 0.4)); setAngle(khata, 78 * ease(prog(t, at(lineId[2]), 0.8)));
    grow(ec, prog(t, nameT[3] + 0.1, 0.4)); setAngle(ec, 78 * ease(prog(t, at(lineId[3], 'certificate') - 0.1, 0.8)));
    { const u = ease(prog(t, nameT[4] + 0.1, 0.6)); layout.material.opacity = u; layout.visible = u > 0.01; }
    { const u = prog(t, at(lineId[5], 'soil'), 0.6); core.visible = u > 0; core.scale.set(1, Math.max(0.001, easeOut(u)), 1); core.position.y = 0.35 * Math.max(0.001, easeOut(u)); }
    spegs.forEach((p, i) => pop(p, tt, at(lineId[5], 'survey') + i * 0.12, 0.4, 0.6));
    bud.forEach((b, i) => pop(b, tt, at(lineId[6], 'budget') + i * 0.12, 0.45, 0.6)); pop(buffer, tt, at(lineId[6], 'buffer'), 0.5, 0.7);
    steps.forEach((b, i) => pop(b, tt, at(lineId[6], 'stages') - 0.5 + i * 0.22, 0.45, 0.6));
    pawns.forEach((p, i) => pop(p, tt, at(lineId[7], ['architect', 'engineer', 'contractor'][i]), 0.45, 0.6));
    { const u = ease(prog(t, at(lineId[8], 'layout'), 0.6)); planP.material.opacity = u; planP.visible = u > 0.01; const c = ease(prog(t, at(lineId[8], 'vaastu'), 0.5)); compass.material.opacity = c; compass.visible = c > 0.01; }
    sheets.forEach((b, i) => pop(b, tt, at(lineId[9], ['plan', 'elevation', 'structural'][i]), 0.45, 0.6));
    { const u = ease(prog(t, at(lineId[9], 'signed'), 0.5)); topSheet.material.opacity = u; topSheet.visible = u > 0.01; }
    grow(appr, prog(t, nameT[10] + 0.1, 0.4)); setAngle(appr, 80 * ease(prog(t, at(lineId[10], 'approved') - 0.1, 0.8)));
    // pit zone: shovel lifts to dig once the wait bar is gone
    { const u = ease(prog(t, fixT + 1.3, 0.8)); shovel.rotation.z = lerp(0.32, 0.1, u); shovel.position.y = 0.12 * u * (1 - u) * 4 * 0.5; }
    // wait bar: drops in red on "wait", turns teal on "fixing" and lifts; gone after the window
    { pop(bar, tt, waitT - 0.25, 0.45, 0.8); bar.visible = bar.visible && live; barBoom.material = t < fixT ? redMat : tealMat; barPv.rotation.x = -82 * D2R * ease(prog(t, fixT + 0.35, 0.6)); }
    // act 2 kit at the pit
    a2pegs.forEach((p, i) => pop(p, tt, at('S15_35', 'building') + i * 0.1, 0.45, 0.6));
    { const u = ease(prog(t, at('S15_35', 'begins'), 0.6)); a2foot.material.opacity = 0.95 * u; a2foot.visible = u > 0.01; }
    { const u = ease(prog(t, act2T, 0.6)) * (live ? 1 : 0); a2txt.material.opacity = u; a2txt.visible = u > 0.01; }
    // puck
    { let x = stops[0][1]; for (let i = 1; i < stops.length; i++) x = lerp(x, stops[i][1], ease(prog(t, stops[i][0], stops[i][2])));
      const a = vis(t, tCheck, at('S15_30'), 0.35, 0.5); puck.visible = live && a > 0.02; puck.scale.set(Math.max(0.001, a), 1, Math.max(0.001, a)); puck.position.set(x, 0.036, 0); }
    // folder + papers flying over the track into it
    pop(folder, tt, fileT - 0.45, 0.5, 0.6);
    flyers.forEach((b, i) => { const [gi, dx, y0] = srcs[i]; const t0 = fileT - 0.1 + i * 0.16, u = ease(prog(t, t0, 0.95)); b.visible = u > 0.001;
      const p0 = V(GX[gi] + dx, y0, ZL + 0.2), p1 = V(FOLD.x + (i % 2 ? 0.02 : -0.02), 0.04 + i * 0.016, FOLD.z + 0.02);
      b.position.set(lerp(p0.x, p1.x, u), lerp(p0.y, p1.y, u) + Math.sin(Math.PI * u) * 1.4, lerp(p0.z, p1.z, u)); b.rotation.set(0, (i - 2.5) * 0.04 * u, Math.sin(Math.PI * u) * 0.25); });
    { const u = ease(prog(t, fileT + 1.3, 0.6)); flapPv.rotation.x = lerp(-0.35, -Math.PI + 0.06, u); }
    // act bracket (orange while "Act One" is the idea, calm when Act 2 takes over); gone after the window
    { const a = live ? ease(prog(t, actT - 0.2, 0.6)) : 0; const hot = vis(t, actT, act2T, 0.3, 0.4); opac(brCalm, a * 0.999); opac(brHot, a * hot * 0.999); brCalm.visible = a > 0.01 && hot < 0.98; }
  }

  // ---------- 2D ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader;
    // the first pit, waiting
    L(W3(PIT, 0.05, ZL + 0.1), { dx: 50, dy: -150 }, 'FIRST PIT', { side: 1, sub: 'NOT YET' }, vis(t, from + 0.5, tCheck, 0.4, 0.4));
    // the question
    { const a = vis(t, at('S15_3', 'safe'), tCheck + 0.6, 0.3, 0.4); if (a > 0) env.chip('SAFE TO START?', 1180, 300, { kind: 'chalk', a, size: 22 }); }
    // each gate: name callout while its line is read, teal tick + ring when it lifts
    GX.forEach((x, i) => { const t1 = i < NG - 1 ? nameT[i + 1] : at('S15_28'); const a = vis(t, nameT[i] + 0.1, t1 + 0.1, 0.3, 0.3); if (a > 0) L(W3(x, G[i][2], ZL), { dx: 70, dy: -150 }, G[i][0], { side: 1, num: i + 1, sub: G[i][1] }, a);
      const q = env.proj(W3(x, 0.95, -0.74)); env.ring(q, t, tickT[i], COL.teal, 10, 60);
      const ta = vis(t, tickT[i], t1 + 0.2, 0.2, 0.3); if (ta > 0) env.tick(q[0], q[1] - 26, 18, ease(prog(t, tickT[i], 0.45)) * ta, COL.teal, 5); });
    // who confirms (teal): the advocate check, the plan in your hand
    { const a = vis(t, at(lineId[3], 'advocate'), nameT[4], 0.3, 0.3); if (a > 0) { const q = env.proj(sheetPoint(ec, 0.5, 1.0, 0.02)); env.chip('ADVOCATE CHECKED', q[0] + 30, q[1] - 60, { kind: 'teal', a, size: 18 }); } }
    { const a = vis(t, at(lineId[10], 'hand'), at('S15_28'), 0.3, 0.3); if (a > 0) { const q = env.proj(sheetPoint(appr, 0.5, 1.0, 0.02)); env.chip('IN YOUR HAND', q[0] + 30, q[1] - 60, { kind: 'teal', a, size: 18 }); } }
    // mistake: a blank line + the wait bar (red) → fixed (teal)
    { const a = vis(t, blankT, fixT, 0.25, 0.3); const q = env.proj(W3(GX[BAD], 0.6, 0)); if (a > 0) { env.cross(q[0], q[1] - 70, 18, a, COL.red, 5); L(W3(GX[BAD], 0.5, 0), { dx: -60, dy: -170 }, 'BLANK LINE', { side: -1, color: COL.red }, a); }
      const b = vis(t, waitT, fixT + 0.2, 0.25, 0.3); if (b > 0) L(W3(BAR, 0.55, 0.3), { dx: 60, dy: -150 }, 'WAIT', { side: 1, color: COL.red, sub: 'DO NOT START THE PIT' }, b);
      const c = vis(t, fixT, at('S15_29', 'stopping'), 0.3, 0.3); if (c > 0) { env.tick(q[0], q[1] - 70, 20, ease(prog(t, fixT, 0.45)) * c, COL.teal, 5); L(W3(BAR, 0.55, 0.3), { dx: 60, dy: -150 }, 'FIXED FIRST', { side: 1, color: COL.teal, sub: 'NOW YOU CAN START' }, c); }
      const tEnd = at('S15_30'); const r1 = vis(t, at('S15_29', 'stopping'), tEnd, 0.3, 0.4), r2 = vis(t, at('S15_29', 'problems'), tEnd, 0.3, 0.4);
      if (r1 > 0) env.chip('STOPPED HALFWAY', 1180, 300, { kind: 'red', a: r1, size: 18 }); if (r2 > 0) env.chip('PROBLEMS WHEN YOU SELL', 1180, 352, { kind: 'red', a: r2, size: 18 }); }
    // one file: originals safe, copies to meetings; who confirms
    { const fp = W3(FOLD.x + 0.55, 0.1, FOLD.z); const tE = actT;
      L(fp, { dx: 80, dy: -140 }, 'ONE FILE', { side: 1, sub: 'ALL THE PAPERS' }, vis(t, fileT + 0.4, at('S15_31'), 0.3, 0.3));
      const o1 = vis(t, at('S15_31', 'originals'), at('S15_32'), 0.3, 0.3), o2 = vis(t, at('S15_31', 'copies'), at('S15_32'), 0.3, 0.3); const q = env.proj(fp);
      if (o1 > 0) env.chip('ORIGINALS · KEEP SAFE', q[0] + 70, q[1] - 150, { a: o1, size: 18 }); if (o2 > 0) env.chip('COPIES · TO MEETINGS', q[0] + 70, q[1] - 100, { a: o2, size: 18 });
      L(fp, { dx: 90, dy: -170 }, 'LEGAL PAPERS → ADVOCATE', { side: 1, color: COL.teal }, vis(t, at('S15_32', 'advocate') - 0.1, tE, 0.3, 0.4));
      L(W3(GX[5], 0.8, ZL), { dx: 60, dy: -150 }, 'STRUCTURE → ENGINEER', { side: 1, color: COL.teal }, vis(t, at('S15_32', 'engineer') - 0.1, tE, 0.3, 0.4)); }
    // act 2 begins
    { const a = vis(t, at('S15_35', 'contract'), to + 0.2, 0.3, 0.3); if (a > 0) { const q = env.proj(W3(PIT, 0.2, ZL + 0.1)); ['CONTRACT', 'MONEY', 'FIRST DAY ON SITE'].forEach((s, i) => env.chip(s, q[0] + 60, q[1] - 200 + i * 46, { a: a * ease(prog(t, at('S15_35', ['contract', 'money', 'first'][i]), 0.35)), size: 18 })); } }
  }

  const KG = (t, i) => K(t, env.n, { dx: GX[i] + 0.7, fy: 0.5, fz: -0.6, yaw: -26, pitch: 28, dist: 15.5, tx: 1170, ty: 580 });
  const keys = [
    K(from, env.n, { dx: 1.0, fy: 0.5, fz: 0.2, yaw: -22, pitch: 32, dist: 38, tx: 1190, ty: 560 }),
    K(at('S15_3'), env.n, { dx: 1.2, fy: 0.5, fz: 0.2, yaw: -22, pitch: 31, dist: 35, tx: 1190, ty: 560 }),
    K(tCheck + 0.8, env.n, { dx: -6.6, fy: 0.5, fz: -0.4, yaw: -26, pitch: 29, dist: 19, tx: 1170, ty: 580 }),
  ];
  GX.forEach((_, i) => { keys.push(KG(nameT[i] - 0.2, i)); keys.push(KG(Math.max(nameT[i] + 1.2, tickT[i] + 0.3), i)); });
  keys.push(K(at('S15_28'), env.n, { dx: 8.2, fy: 0.5, fz: -0.3, yaw: -24, pitch: 34, dist: 19, tx: 1160, ty: 590 }),
    K(at('S15_29', 'stopping'), env.n, { dx: 8.4, fy: 0.5, fz: -0.3, yaw: -24, pitch: 33.5, dist: 18, tx: 1160, ty: 590 }),
    K(at('S15_30'), env.n, { dx: 0.2, fy: 0.3, fz: 1.0, yaw: -16, pitch: 40, dist: 30, tx: 1190, ty: 560 }),
    K(at('S15_32'), env.n, { dx: 0.0, fy: 0.3, fz: 1.0, yaw: -16, pitch: 39, dist: 31, tx: 1190, ty: 560 }),
    K(at('S15_33'), env.n, { dx: 0.0, fy: 0.0, fz: 1.6, yaw: -14, pitch: 44, dist: 44, tx: 1190, ty: 520 }),
    K(at('S15_34') + 1.5, env.n, { dx: 0.2, fy: 0.0, fz: 1.6, yaw: -14, pitch: 43, dist: 42, tx: 1190, ty: 520 }),
    K(act2T, env.n, { dx: PIT - 0.2, fy: 0.4, fz: 0.2, yaw: -26, pitch: 35, dist: 18, tx: 1160, ty: 570 }),
    K(Math.max(act2T + 1.3, to - 0.2), env.n, { dx: PIT, fy: 0.4, fz: 0.2, yaw: -26, pitch: 34.5, dist: 17, tx: 1160, ty: 570 }));

  const HD = ['The *plot*.', 'The *title*.', 'The *khata*.', 'The *encumbrance*.', 'The land *use*.', 'The *ground*.', 'The *money*.', 'The *team*.', 'The *design*.', 'The *drawings*.', 'The *approval*.'];
  const DK = ['Location, road access, shape, what fits after setbacks.', 'Mother deed and sale deed: a clean chain to the seller.', 'A or B record, and what it means for loan and approval.',
    'Certificate clear, and an advocate has checked all the documents.', 'Cleared for residential use, in an approved layout.', 'Soil test done, survey marks match your documents.',
    'A budget with a buffer, and a loan that releases in stages.', 'Architect, engineer, contractor, and who signs what.', 'A layout for your family, Vaastu decided early if it matters.',
    'Plan, elevation and structural: complete, matched, signed, dated.', 'The approved plan in your hand, not just promised.'];
  return {
    from, to, update, draw, keys,
    verbs: ['TRAVEL', 'SNAP', 'UNFOLD'],
    heads: [
      [from, 'Pause before the first *pit*.'],
      [at('S15_2'), 'It all comes to *one* question.'],
      [at('S15_3'), 'Is it *safe* to start?'],
      [tCheck, 'The break-ground *checklist*.', "Tick every line, or find out why you can't."],
      ...GX.map((_, i) => [nameT[i], HD[i], DK[i]]),
      [at('S15_28'), 'One blank line? *Wait*.'],
      [at('S15_29'), 'Fix the paperwork *now*.', 'Far easier than stopping halfway, or problems when you sell.'],
      [at('S15_30'), 'All the papers, one *file*.', 'Keep originals safe. Carry copies to meetings.'],
      [at('S15_32'), 'Ask the right *person*.', 'Legal papers: your advocate. Structure: your engineer.'],
      [at('S15_33'), "That's Act *One*.", "What you're building, where, and with whose approval."],
      [act2T, 'Next, the building *begins*.', 'Act Two: the contract, the money, the first day on site.'],
    ],
    figs: [
      [from, 'Station 15 · the line before the first pit · not to scale'],
      [tCheck, 'The Act 1 checklist as gates on the line · sample documents only'],
      [at('S15_28'), 'One blank line holds the whole line'],
      [at('S15_30'), 'All the papers in one file · sample documents only'],
      [at('S15_33'), 'Act 1, everything before you build · not to scale'],
    ],
    notes: [
      [nameT[1], tickT[4] + 0.6, '[CONFIRM PAPER LINES WITH AN ADVOCATE]'],
      [nameT[5], tickT[5] + 0.6, '[CONFIRM WITH YOUR ENGINEER / LICENSED SURVEYOR]'],
      [at(lineId[6], 'loan'), tickT[6] + 0.6, '[ASK YOUR BANK ABOUT STAGED RELEASES]'],
      [nameT[10], tickT[10] + 0.6, '[SET BY YOUR LOCAL AUTHORITY]'],
    ],
    words: ['checklist', 'safe', 'khata', 'encumbrance', 'wait', 'file', 'advocate'],
  };
}
