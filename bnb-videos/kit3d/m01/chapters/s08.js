// S08 · Soil test and site survey — lead verb TURN (thin orange flow lines move inside the cut), support CUT (the soil profile cut open,
// hatched caps) and PRINT (sample report, ground-vs-documents card and the "base" lines printed flat on the table).
// Script: scripts/M01/part_2.md § S08. Station 08 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S08_1–4   a block of ground rises, cut open (CUT): soil layers under a small wall on a strip footing · "what is the soil like?" ·
//             the plot + road appear to the right · "exactly what land?"
//   S08_5–8   layers named: firm and steady (bottom), loose (middle)
//   S08_9     black cotton soil (example, top layer): blue drops, orange moisture flow lines run DOWN into it (TURN) → it swells, the
//             footing tilts, a red hairline crack opens in the wall · "shrinks when it dries": the flow lines run UP, the layer shrinks
//   S08_10    "designed for it": teal fix — a pier grows from the footing down to the firm layer, the tilt settles, the crack closes
//   S08_11–14 two test pits on the plot, sample jars rise and land on a printed SAMPLE soil report (type of foundation / depth / strength)
//   S08_15–19 does it need a full test? site / soil around / size chips · ask your engineer (teal) · skipping it = red mistake chips
//   S08_20–26 survey: boundaries (orange dashed line) → corners (orange pegs) → road width (orange bar) → levels: orange rain-flow lines
//             run from the high corner to the low corner, blue drops · trees, poles, drains pop in
//   S08_27–29 ground vs documents card: one corner mismatched (red ring + cross) → "find out why before the drawings" (teal tick)
//   S08_30–34 report + survey joined by a printed base line; orange flow branches run to DESIGN / FOUNDATION / ESTIMATE on the word
//   S08_35    bridge: camera pulls back over the whole station
// After `to`: the cut profile, the plot and the printed cards stay (static); flows, drops, crack, marks and labels are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, tree, secBox, cut, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const W3 = (x, y, z) => V(X + x, y, z);
  const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const tex = (draw, n = 256) => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n, n); const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  const grains = (x, n, col, r0, r1, seed) => { const r = rng(seed); for (let i = 0; i < 260; i++) { x.fillStyle = col(r()); x.beginPath(); x.arc(r() * n, r() * n, r0 + r() * (r1 - r0), 0, 7); x.fill(); } };
  // section caps (true material colours, palette B soil family): firm = dense mid-brown with stones, loose = sandy with grains,
  // black cotton (example) = near-black with polygon shrink cracks
  const firmCap = std('#FFFFFF', 1, { map: tex((x, n) => { x.fillStyle = '#76593C'; x.fillRect(0, 0, n, n); grains(x, n, (a) => `rgba(60,42,26,${0.35 + a * 0.3})`, 1, 2.2, 3);
    const r = rng(9); for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(170,160,145,${0.55 + r() * 0.3})`; x.beginPath(); x.ellipse(r() * n, r() * n, 5 + r() * 8, 3 + r() * 5, r() * 3, 0, 7); x.fill(); } }) });
  const looseCap = std('#FFFFFF', 1, { map: tex((x, n) => { x.fillStyle = '#B38955'; x.fillRect(0, 0, n, n); grains(x, n, (a) => (a > 0.5 ? `rgba(225,196,150,${a})` : `rgba(110,78,42,${0.4 + a})`), 1, 2.6, 5); }) });
  const blackCap = std('#FFFFFF', 1, { map: tex((x, n) => { x.fillStyle = '#3A2D24'; x.fillRect(0, 0, n, n); grains(x, n, (a) => `rgba(20,14,10,${0.3 + a * 0.4})`, 0.8, 1.8, 7);
    x.strokeStyle = 'rgba(16,11,8,0.9)'; x.lineWidth = 2.2; const r = rng(11); for (let i = 0; i < 14; i++) { let px = r() * n, py = r() * n; x.beginPath(); x.moveTo(px, py);
      for (let k = 0; k < 3; k++) { px += (r() - 0.5) * 70; py += (r() - 0.5) * 70; x.lineTo(px, py); } x.stroke(); } }) });
  const firmSide = std('#76593C', 1), looseSide = std('#B38955', 1), blackSide = std('#3A2D24', 1);
  const brickCap = MAT.brickCut || M.section, concCap = MAT.concreteCut || M.section;

  // ---------- CUT: the example soil profile (station-local x −9.2 … −1.8), cut at z = ZC (section face toward the camera) ----------
  const SX0 = -9.2, SX1 = -1.8, ZB = -3.6, ZF = -0.8, ZC = -1.2;
  const F1 = 0.75, L1 = 1.25, E1 = 1.85, T1 = 2.0, G1 = 2.04;            // firm | loose | black cotton | topsoil | grass (heights)
  const FX0 = -6.3, FX1 = -4.3, FY0 = 1.45;                              // strip footing (top = E1)
  const PX0 = -5.6, PX1 = -5.0;                                          // the pier the fix adds (FY0 → F1)
  const WX0 = -6.0, WX1 = -4.6, WY1 = 3.05;                               // small brick wall on the footing
  const sec = new THREE.Group(); root.add(sec);
  const SB = (x0, x1, y0, y1, mat, cap, parent = sec) => { const b = secBox([x0, y0, ZB], [x1, y1, ZF], mat, cap); parent.add(b); return b; };
  SB(SX0, SX1, 0, F1, firmSide, firmCap);
  SB(SX0, PX0, F1, L1, looseSide, looseCap); SB(PX1, SX1, F1, L1, looseSide, looseCap);
  const fillL = SB(PX0, PX1, F1, L1, looseSide, looseCap);
  const EL = SB(SX0, FX0, L1, E1, blackSide, blackCap); SB(FX1, SX1, L1, E1, blackSide, blackCap);
  SB(FX0, PX0, L1, FY0, blackSide, blackCap); SB(PX1, FX1, L1, FY0, blackSide, blackCap);
  const fillE = SB(PX0, PX1, L1, FY0, blackSide, blackCap);
  const TL = SB(SX0, WX0, E1, T1, MAT.soilSide, MAT.soilCut); SB(WX1, SX1, E1, T1, MAT.soilSide, MAT.soilCut);
  const GL = SB(SX0, WX0, T1, G1, MAT.grass || MAT.soilSide, MAT.grass || MAT.soilCut); SB(WX1, SX1, T1, G1, MAT.grass || MAT.soilSide, MAT.grass || MAT.soilCut);
  const fw = new THREE.Group(); sec.add(fw);                             // footing + wall + pier (tilts as the black cotton layer moves)
  SB(FX0, FX1, FY0, E1, MAT.concrete, concCap, fw); SB(WX0, WX1, E1, WY1, MAT.brick, brickCap, fw);
  const pier = SB(PX0, PX1, F1, FY0, MAT.concrete, concCap, fw);
  cut(sec, { axis: 'z', at: ZC, keep: -1 });
  const home = (o) => { o.userData.y0 = o.position.y; o.userData.h0 = o.geometry.parameters ? o.geometry.parameters.height : 1; };
  [EL, TL, GL, pier, fillL, fillE].forEach(home);
  // red hairline crack on the wall's cut face (inside fw, so it tilts with the wall)
  const crack = flowLine([V(-5.18, WY1 - 0.02, ZC + 0.004), V(-5.3, WY1 - 0.3, ZC + 0.004), V(-5.2, WY1 - 0.55, ZC + 0.004), V(-5.36, WY1 - 0.82, ZC + 0.004), V(-5.28, E1 + 0.12, ZC + 0.004)],
    { color: PAL.red, width: 0.03, dash: 5, gap: 0.0001, opacity: 0.999 }); fw.add(crack);
  // TURN: moisture flow lines on the section face, running down into (wet) / up out of (dry) the black cotton layer
  const FLX = [-8.75, -8.05, -7.35, -6.7];
  const mkFlows = (down) => { const g = new THREE.Group(); FLX.forEach((x, i) => { const yA = G1 + 0.55 - (i % 2) * 0.12, yB = L1 + 0.12;
    g.add(flowLine(down ? [V(x, yA, ZC + 0.006), V(x, yB, ZC + 0.006)] : [V(x, yB, ZC + 0.006), V(x, yA, ZC + 0.006)], { color: PP.orange, width: 0.045, dash: 0.13, gap: 0.09, arrows: 1, opacity: 0.999 })); });
    root.add(g); return g; };
  const flowDown = mkFlows(true), flowUp = mkFlows(false);
  const setFlow = (g, a, dy) => { g.visible = a > 0.01; g.position.y = dy; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };

  // drops (blue water) — reused over the section (wet) and over the plot (rainwater)
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const mkDrops = (x0, x1, z0, z1, y0, seed, n) => { const r = rng(seed), arr = []; for (let i = 0; i < n; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.26, 0.016), rainMat);
    d.userData.p = [lerp(x0, x1, r()), lerp(z0, z1, r()), r(), 0.8 + r() * 0.5, y0]; root.add(d); arr.push(d); } return arr; };
  const dropsSec = mkDrops(SX0 + 0.2, FX0 - 0.2, ZB + 0.3, ZC - 0.15, G1, 21, 22);

  // ---------- the plot (survey) at x 0.8 … 8.4, road behind it ----------
  const PL = { x0: 0.8, x1: 8.4, z0: -3.8, z1: -0.9 }, GY = 0.2;
  const plot = new THREE.Group(); root.add(plot);
  plot.add(span(PL.x0, PL.x1, 0, 0.16, PL.z0, PL.z1, MAT.soilSide, 0.03), span(PL.x0 + 0.06, PL.x1 - 0.06, 0.16, GY, PL.z0 + 0.06, PL.z1 - 0.06, MAT.grass || MAT.soilSide, 0.02));
  const road = span(0.3, 8.9, 0, 0.05, -5.55, -4.3, MAT.concrete, 0.02); plot.add(road);
  const roadLines = [0, 1, 2, 3, 4, 5].map((i) => printLine(0.8 + i * 1.4, -4.93, 1.5 + i * 1.4, -4.93, 0.035, PAL.ink, 0.6, 0.054)); roadLines.forEach((l) => plot.add(l));
  // test pits + mounds
  const PITS = [[2.7, -2.1], [6.1, -3.0]];
  const pits = PITS.map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z);
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 28), std('#24170D', 1))); g.children[0].position.y = GY - 0.005;
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 9), MAT.soilSide); m.position.set(0.38, GY + 0.06, 0.1); m.castShadow = true; g.add(m); plot.add(g); return g; });
  // sample jars: glass + soil inside, rise from the pits and land on the report card
  const glass = new THREE.MeshStandardMaterial({ color: '#CFE7F5', roughness: 0.1, transparent: true, opacity: 0.45 });
  const jars = PITS.map((p, i) => { const g = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.3, 20), glass); gl.position.y = 0.15; g.add(gl);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.19, 20), i ? std('#3A2D24', 1) : std('#B38955', 1)); s.position.y = 0.1; s.castShadow = true; g.add(s);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.04, 20), std(PP.steel || '#6A4434', 0.6)); lid.position.y = 0.32; g.add(lid); root.add(g); return g; });
  // survey: boundary (4 dashed sides), corner pegs (timber / orange), road-width bar, rain-flow lines, tree / pole / drain
  const BI = { x0: PL.x0 + 0.25, x1: PL.x1 - 0.25, z0: PL.z0 + 0.25, z1: PL.z1 - 0.25 };
  const COR = [[BI.x0, BI.z1], [BI.x1, BI.z1], [BI.x1, BI.z0], [BI.x0, BI.z0]];
  const bound = new THREE.Group(); plot.add(bound); const boundMats = [];
  COR.forEach((c, i) => { const d = COR[(i + 1) % 4]; const f = flowLine([V(c[0], GY + 0.012, c[1]), V(d[0], GY + 0.012, d[1])], { color: PP.orange, width: 0.05, dash: 0.2, gap: 0.12, normal: V(0, 1, 0), opacity: 0.999 }); bound.add(f); boundMats.push(f.children[0].material); });
  const pegs = (mat) => { const g = new THREE.Group(); COR.forEach(([x, z]) => g.add(block(0.09, 0.5, 0.09, mat, { r: 0.012, at: V(x, GY + 0.25, z) }))); plot.add(g); return g; };
  const pegsT = pegs(std(PP.timber, 0.8)), pegsO = pegs(M.orange);
  const RWX = 7.7; const roadBar = new THREE.Group(); plot.add(roadBar);
  roadBar.add(printLine(RWX, -5.48, RWX, -4.37, 0.06, PP.orange, 0.999, 0.056), printLine(RWX - 0.18, -5.48, RWX + 0.18, -5.48, 0.05, PP.orange, 0.999, 0.056), printLine(RWX - 0.18, -4.37, RWX + 0.18, -4.37, 0.05, PP.orange, 0.999, 0.056));
  const HI = V(1.35, GY + 0.014, -3.35), LO = V(7.85, GY + 0.014, -1.35), FD = LO.clone().sub(HI).normalize();
  const rainFlow = new THREE.Group(); plot.add(rainFlow);
  [-0.55, 0, 0.55].forEach((o) => { const n = V(-FD.z, 0, FD.x).multiplyScalar(o); const a = HI.clone().add(n).addScaledVector(FD, Math.abs(o) * 0.6), b = LO.clone().add(n).addScaledVector(FD, -Math.abs(o) * 0.6 - 0.2);
    rainFlow.add(flowLine([a, b], { color: PP.orange, width: 0.05, dash: 0.2, gap: 0.12, normal: V(0, 1, 0), arrows: 2, opacity: 0.999 })); });
  const dropsPlot = mkDrops(PL.x0 + 0.3, PL.x1 - 0.3, PL.z0 + 0.3, PL.z1 - 0.3, GY, 33, 30);
  const treeG = tree(4, 1.3); treeG.position.set(1.55, GY, -3.25); plot.add(treeG);
  const pole = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.7, 10), MAT.concrete); c.position.y = 0.85; c.castShadow = true; pole.add(c);
    pole.add(block(0.5, 0.04, 0.05, MAT.concrete, { r: 0.01, at: V(0, 1.55, 0) })); } pole.position.set(8.15, 0, -4.05); plot.add(pole);
  const drain = span(0.4, 8.8, 0, 0.035, -4.27, -4.1, std('#2B3440', 0.7), 0.01); plot.add(drain);

  // ---------- PRINT: sample soil report (in front of the plot) ----------
  const REP = { x: 4.6, z: 2.65, w: 2.7, h: 1.8 };
  const report = printPlane(REP.w, REP.h, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.88); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('SOIL REPORT', w * 0.06, h * 0.15);
    ['TYPE OF FOUNDATION', 'DEPTH', 'STRENGTH', 'NOTES'].forEach((s, i) => { const y = h * (0.32 + i * 0.15); x.fillStyle = ink(0.62); x.font = `500 ${Math.round(h * 0.052)}px Plex`; x.fillText(s, w * 0.06, y);
      x.fillStyle = ink(0.16); x.fillRect(w * 0.06, y + h * 0.03, w * 0.5, h * 0.012); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.04)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.06, h * 0.95); }, { px: 220, y: 0.004 });
  report.position.set(REP.x, 0.004, REP.z); report.material.opacity = 0; root.add(report);
  const JAR_END = [[REP.x + 0.75, REP.z - 0.35], [REP.x + 1.05, REP.z - 0.05]];
  const repRow = (i) => W3(REP.x - REP.w * 0.44 + 0.5, 0.02, REP.z - REP.h / 2 + REP.h * (0.32 + i * 0.15));

  // ---------- PRINT: ground vs documents card (in front of the section) ----------
  const CMP = { x: -5.6, z: 2.85, w: 3.3, h: 2.15 };
  const cmpCard = printPlane(CMP.w, CMP.h, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.fillText('GROUND VS DOCUMENTS', w * 0.05, h * 0.12);
    x.strokeStyle = ink(0.85); x.lineWidth = 4; x.beginPath(); x.moveTo(w * 0.72, h * 0.2); x.lineTo(w * 0.8, h * 0.2); x.stroke(); x.fillStyle = ink(0.7); x.font = `500 ${Math.round(h * 0.048)}px Plex`; x.fillText('GROUND', w * 0.82, h * 0.215);
    x.lineWidth = 2.5; x.setLineDash([8, 6]); x.beginPath(); x.moveTo(w * 0.72, h * 0.29); x.lineTo(w * 0.8, h * 0.29); x.stroke(); x.setLineDash([]); x.fillText('DOCUMENTS', w * 0.82, h * 0.305);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.95); }, { px: 220, y: 0.004 });
  cmpCard.position.set(CMP.x, 0.004, CMP.z); cmpCard.material.opacity = 0; root.add(cmpCard);
  const GO = { x0: CMP.x - 1.15, x1: CMP.x + 0.55, z0: CMP.z - 0.55, z1: CMP.z + 0.45 };     // ground outline
  const ground = new THREE.Group(); root.add(ground);
  [[GO.x0, GO.z0, GO.x1, GO.z0], [GO.x1, GO.z0, GO.x1, GO.z1], [GO.x1, GO.z1, GO.x0, GO.z1], [GO.x0, GO.z1, GO.x0, GO.z0]].forEach(([a, b, c, d]) => ground.add(printLine(a, b, c, d, 0.035, '#151515', 0.999, 0.016)));
  ground.children.forEach((m) => (m.renderOrder = 5));
  const MIS = [GO.x1 + 0.28, GO.z1 + 0.2];                                // the documents' front-right corner sits elsewhere
  const docs = new THREE.Group(); root.add(docs);
  const dashed = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 0.16)); for (let i = 0; i < n; i += 2) { const a = i / n, b = Math.min(1, (i + 1) / n);
    docs.add(printLine(lerp(x0, x1, a), lerp(z0, z1, a), lerp(x0, x1, b), lerp(z0, z1, b), 0.022, '#151515', 0.999, 0.018)); } docs.children.forEach((m) => (m.renderOrder = 5)); };
  dashed(GO.x0 + 0.02, GO.z0 + 0.02, GO.x1 - 0.02, GO.z0 + 0.02); dashed(GO.x1 - 0.02, GO.z0 + 0.02, MIS[0], MIS[1]); dashed(MIS[0], MIS[1], GO.x0 + 0.02, GO.z1 - 0.02); dashed(GO.x0 + 0.02, GO.z1 - 0.02, GO.x0 + 0.02, GO.z0 + 0.02);

  // ---------- PRINT + TURN: the base line and its three branches ----------
  const BZ = 2.75, BR = [-2.5, 0.0, 2.4], WZ = 4.35;
  const busA = printLine(CMP.x + CMP.w / 2 + 0.05, BZ, REP.x - REP.w / 2 - 0.05, BZ, 0.05, PP.orange, 0.999, 0.004); root.add(busA);
  const branches = BR.map((x) => { const f = flowLine([V(x, 0.008, BZ + 0.05), V(x, 0.008, WZ - 0.32)], { color: PP.orange, width: 0.05, dash: 0.16, gap: 0.1, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }); root.add(f); return f; });
  const WORDS = ['DESIGN', 'FOUNDATION', 'ESTIMATE'];
  const words = WORDS.map((s, i) => { const g = new THREE.Group(); const a = printText(s, { size: 0.34, weight: 600, spacing: 0.12, color: PAL.ink }), b = printText(s, { size: 0.34, weight: 600, spacing: 0.12, color: PP.orange });
    b.position.y = 0.0006; g.add(a, b); g.position.set(BR[i], 0.005, WZ); root.add(g); return { g, a, b }; });

  // ---------- timing ----------
  const tSwell = at('S08_9', 'swells'), tShrink = at('S08_9', 'shrinks'), tFix = at('S08_10', 'designed');
  const tJar = at('S08_13', 'samples'), tRep = at('S08_14', 'report');
  const tB = at('S08_22'), tC = at('S08_23'), tR = at('S08_24', 'road'), tL = at('S08_25', 'levels'), tRain = at('S08_25', 'rainwater');
  const tNear = [at('S08_26', 'trees'), at('S08_26', 'poles'), at('S08_26', 'drains')];
  const tCmp = at('S08_27'), tMis = at('S08_28', 'match'), tWhy = at('S08_29', 'why');
  const tBase = at('S08_30', 'base'), tW = [at('S08_31'), at('S08_32'), at('S08_33')];
  const opa = (o, a) => { o.visible = a > 0.003; o.traverse((m) => { if (m.material && !Array.isArray(m.material)) m.material.opacity = a; }); };
  const setY = (o, y0, y1) => { const h = Math.max(0.0005, y1 - y0); o.visible = y1 - y0 > 0.001; o.scale.y = h / o.userData.h0; o.position.y = (y0 + y1) / 2; };
  const fall = (arr, t, a) => { arr.forEach((d) => { const [x, z, ph, sp, y0] = d.userData.p; d.visible = a > 0.01; const y = 2.6 - ((((t * sp * 2.2 + ph * 2.6) % 2.6) + 2.6) % 2.6); d.position.set(x, y0 + 0.13 + y, z); }); };

  function update(t) {
    const on = t >= from, live = on && t < to;
    root.visible = on;
    if (!on) return;
    // the cut profile rises at the start of the window
    { const u = easeOut(prog(t, from + 0.1, 0.9)); sec.scale.set(1, Math.max(0.001, u), 1); }
    // black cotton: swell (wet) → shrink (dry) → settle once the footing is designed for it
    const sw = live ? lerp(lerp(0, 1, ease(prog(t, tSwell + 0.2, 1.1))), -0.6, ease(prog(t, tShrink + 0.1, 1.1))) * (1 - ease(prog(t, tFix + 0.3, 1.4))) : 0;
    const dy = 0.6 * 0.2 * sw;
    setY(EL, L1, E1 + dy); TL.position.y = TL.userData.y0 + dy; GL.position.y = GL.userData.y0 + dy;
    { const th = -Math.asin(clamp01(Math.abs(dy) / (FX1 - FX0)) * Math.sign(dy) * 0.5), px = FX1, py = FY0; fw.rotation.z = th;
      fw.position.x = px - (px * Math.cos(th) - py * Math.sin(th)); fw.position.y = py - (px * Math.sin(th) + py * Math.cos(th)); }
    // the fix: a pier grows down from the footing to the firm layer (teal leader in draw)
    { const u = ease(prog(t, tFix, 1.1)); const pb = FY0 - (FY0 - F1) * u; setY(pier, pb, FY0); pier.visible = u > 0.002;
      setY(fillE, L1, Math.min(FY0, pb)); setY(fillL, F1, Math.min(L1, pb)); }
    // crack: opens with the movement, closes with the fix
    opa(crack, live ? ease(prog(t, tSwell + 0.7, 0.4)) * (1 - ease(prog(t, tFix + 0.6, 0.8))) : 0);
    // TURN: moisture flows (down while wetting, up while drying)
    const per = 0.22;
    setFlow(flowDown, live ? vis(t, tSwell - 0.3, tShrink + 0.1, 0.35, 0.35) : 0, -((t * 0.32) % per));
    setFlow(flowUp, live ? vis(t, tShrink, at('S08_10') + 0.2, 0.35, 0.35) : 0, (t * 0.32) % per);
    { const a = live ? vis(t, tSwell - 0.4, tShrink, 0.3, 0.4) : 0; fall(dropsSec, t, a); rainMat.opacity = 0.75 * Math.max(a, live ? vis(t, tRain, at('S08_26') + 0.3, 0.3, 0.5) : 0); }
    // plot + road from "exactly what land"
    { const u = easeOut(prog(t, at('S08_4', 'land') - 0.3, 0.8)); plot.visible = u > 0.002; plot.scale.set(1, Math.max(0.001, u), 1); }
    // pits + jars + report
    pits.forEach((p, i) => { const u = easeOut(prog(t, at('S08_12', 'pits') + i * 0.25, 0.5)); p.visible = u > 0.002; p.scale.setScalar(Math.max(0.001, u)); });
    jars.forEach((j, i) => { const u = prog(t, tJar + i * 0.3, 1.7); j.visible = u > 0; if (!j.visible) return; const [px, pz] = PITS[i], [qx, qz] = JAR_END[i];
      const u1 = easeOut(clamp01(u / 0.25)), u2 = ease(clamp01((u - 0.25) / 0.75));
      j.position.set(lerp(px, qx, u2), lerp(lerp(GY - 0.25, GY + 0.4, u1), 0.01, u2) + 1.0 * Math.sin(Math.PI * u2), lerp(pz, qz, u2)); });
    { const away = vis(t, at('S08_20'), at('S08_30', 'soil'), 0.5, 0.5); report.material.opacity = ease(prog(t, tRep - 0.6, 0.7)) * (1 - away); report.visible = report.material.opacity > 0.003;
      if (away > 0.5) jars.forEach((j) => (j.visible = false)); }
    // survey: boundary (orange) → calm, corner pegs (orange) → timber, road bar (orange) → calm, rain-flow lines (orange)
    { const a = ease(prog(t, tB, 0.6)); bound.visible = a > 0.01; const hot = t < tC; boundMats.forEach((m) => { m.opacity = a; m.color.set(hot ? PP.orange : PP.label); }); }
    { const u = prog(t, tC, 0.5); pegsO.visible = u > 0 && t < tR && live; pegsT.visible = u > 0 && !pegsO.visible; [pegsO, pegsT].forEach((g) => g.children.forEach((c) => snap(c, Math.min(1, u), { drop: 0.6, settle: 0.02 }))); }
    { const a = ease(prog(t, tR, 0.5)); roadBar.visible = a > 0.01; roadBar.children.forEach((m) => { m.material.opacity = a; m.material.color.set(t < tL ? PP.orange : PP.label); }); }
    { const a = live ? vis(t, tL, tCmp, 0.5, 0.5) : 0; opa(rainFlow, a); const off = (t * 0.45) % 0.32; rainFlow.position.set(FD.x * off, 0, FD.z * off); }
    fall(dropsPlot, t, live ? vis(t, tRain, at('S08_26') + 0.3, 0.3, 0.5) : 0);
    [treeG, pole, drain].forEach((o, i) => { const u = easeOut(prog(t, tNear[i], 0.5)); o.visible = u > 0.002; o.scale.set(1, Math.max(0.001, u), 1); });
    // compare card + outlines
    { const a = ease(prog(t, tCmp - 0.2, 0.7)); cmpCard.material.opacity = a; cmpCard.visible = a > 0.003; opa(ground, ease(prog(t, tCmp + 0.4, 0.6)) * 0.999); opa(docs, ease(prog(t, at('S08_28', 'documents'), 0.6)) * 0.999); }
    // base line + branches + words
    { const a = ease(prog(t, tBase - 0.2, 0.6)); busA.visible = a > 0.01; busA.material.opacity = a; busA.material.color.set(t < tW[0] ? PP.orange : PP.label);
      branches.forEach((f, i) => { const u = ease(prog(t, tW[i] - 0.15, 0.6)); const cur = i < 2 ? t < tW[i + 1] : t < at('S08_34'); const a2 = live ? u : 0; opa(f, a2 * 0.999);
        f.children.forEach((m) => m.material.color.set(cur ? PP.orange : PP.label)); f.position.z = cur && live ? (t * 0.4) % 0.26 - 0.13 : 0; });
      words.forEach((w, i) => { const u = ease(prog(t, tW[i], 0.5)); opa(w.a, u); const hot = live && t >= tW[i] && (i < 2 ? t < tW[i + 1] : t < at('S08_34')); opa(w.b, hot ? u : 0); }); }
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, end = to - 0.2;
    // the two questions
    L(W3(-3.2, G1 + 0.05, -2.2), { dx: 50, dy: -120 }, 'WHAT IS THE SOIL LIKE?', { side: 1 }, vis(t, at('S08_3') - 0.1, at('S08_5'), 0.3, 0.35));
    L(W3(5.4, GY + 0.05, -2.6), { dx: 40, dy: -130 }, 'EXACTLY WHAT LAND?', { side: 1 }, vis(t, at('S08_4', 'land'), at('S08_5'), 0.3, 0.35));
    // layers
    L(W3(-2.6, F1 * 0.5, ZC), { dx: 80, dy: 40 }, 'FIRM · STEADY', { side: 1, sub: 'EXAMPLE LAYER' }, vis(t, at('S08_7', 'firm'), at('S08_11'), 0.3, 0.4));
    L(W3(-2.4, (F1 + L1) / 2, ZC), { dx: 90, dy: -20 }, 'LOOSE', { side: 1, sub: 'EXAMPLE LAYER' }, vis(t, at('S08_8', 'loose'), at('S08_11'), 0.3, 0.4));
    L(W3(-2.3, (L1 + E1) / 2, ZC), { dx: 100, dy: -80 }, 'BLACK COTTON SOIL', { side: 1, sub: 'EXPANSIVE · EXAMPLE' }, vis(t, at('S08_9', 'black'), at('S08_11'), 0.3, 0.4));
    { const q = env.proj(W3(-8.0, G1 + 0.9, ZC)); const a1 = vis(t, tSwell, tShrink, 0.3, 0.3), a2 = vis(t, tShrink, at('S08_10') + 0.4, 0.3, 0.3);
      env.chip('SWELLS WHEN WET', q[0], q[1] - 30, { a: a1, align: 'center', size: 16 }); env.chip('SHRINKS WHEN DRY', q[0], q[1] - 30, { a: a2, align: 'center', size: 16 }); }
    // crack (red) → fix (teal)
    L(W3(-5.3, WY1 - 0.4, ZC), { dx: -60, dy: -120 }, 'CRACK', { side: -1, color: COL.red, sub: 'WALLS AND FLOORS' }, vis(t, tSwell + 0.9, tFix + 0.4, 0.3, 0.35));
    { const a = vis(t, tFix + 0.5, at('S08_11'), 0.3, 0.4); L(W3(-5.3, (F1 + FY0) / 2, ZC), { dx: -50, dy: 120 }, 'FOOTING DESIGNED FOR THE SOIL', { side: -1, color: COL.teal, sub: 'YOUR ENGINEER DECIDES' }, a);
      if (a > 0) { const q = env.proj(W3(-5.3, FY0 - 0.1, ZC)); env.ring(q, t, tFix + 0.4, COL.teal, 10, 60); } }
    // pits, samples, report rows
    L(W3(PITS[0][0], GY, PITS[0][1]), { dx: -50, dy: -120 }, 'TEST PITS / BORE HOLES', { side: -1 }, vis(t, at('S08_12', 'pits') + 0.3, at('S08_14'), 0.3, 0.35));
    L(W3(JAR_END[1][0], 0.34, JAR_END[1][1]), { dx: 70, dy: -110 }, 'SAMPLES TESTED', { side: 1 }, vis(t, at('S08_13', 'tested'), at('S08_15'), 0.3, 0.35));
    [['type', 'TYPE OF FOUNDATION'], ['deep', 'HOW DEEP'], ['strong', 'HOW STRONG']].forEach(([w, s], i) => L(repRow(i), { dx: -150, dy: -40 + i * 20 }, s, { side: -1, num: i + 1 }, vis(t, at('S08_14', w), at('S08_15'), 0.3, 0.35)));
    // does it need a full test? → ask your engineer (teal) · skipping it (red)
    { const t0 = at('S08_16'); ['THE SITE', 'THE SOIL AROUND YOU', 'THE SIZE OF THE HOUSE'].forEach((s, i) => env.chip(s, 1180, 250 + i * 46, { a: vis(t, at('S08_16', ['site', 'soil', 'size'][i]), at('S08_18'), 0.3, 0.35), size: 17 }));
      const ta = vis(t, at('S08_17', 'engineer') - 0.1, at('S08_20'), 0.3, 0.4); env.chip('ASK YOUR ENGINEER', 1180, 250 + 3 * 46, { kind: 'teal', a: ta, size: 17 }); if (ta > 0) env.tick(1160, 250 + 3 * 46, 12, ease(prog(t, at('S08_17', 'engineer'), 0.45)) * ta, COL.teal, 4);
      const ra = vis(t, at('S08_18', 'skip'), at('S08_20'), 0.3, 0.4); env.chip('SKIPPING THE TEST TO SAVE A LITTLE', 1180, 250, { kind: 'red', a: ra, size: 17 }); if (ra > 0) env.cross(1158, 250, 10, ra, COL.red, 4);
      const wa = vis(t, at('S08_19', 'wrong'), at('S08_20'), 0.3, 0.4); env.chip('WRONG FOUNDATION · HARD TO FIX LATER', 1180, 296, { kind: 'red', a: wa, size: 17 }); void t0; }
    // survey labels
    L(W3(BI.x0 + 1.6, GY, BI.z1), { dx: -40, dy: 110 }, 'BOUNDARIES', { side: -1 }, vis(t, tB + 0.3, tC + 0.2, 0.3, 0.3));
    L(W3(BI.x1, GY + 0.5, BI.z1), { dx: 60, dy: -110 }, 'CORNERS', { side: 1 }, vis(t, tC + 0.3, tR + 0.2, 0.3, 0.3));
    L(W3(RWX, 0.06, -4.9), { dx: 80, dy: -90 }, 'ROAD WIDTH', { side: 1 }, vis(t, tR + 0.3, tL + 0.2, 0.3, 0.3));
    { const a = vis(t, tL + 0.3, at('S08_26'), 0.3, 0.35); const q1 = env.proj(W3(HI.x, GY, HI.z)), q2 = env.proj(W3(LO.x, GY, LO.z));
      env.chip('HIGHER', q1[0], q1[1] - 40, { a, align: 'center', size: 16 }); env.chip('LOWER · RAIN FLOWS HERE', q2[0], q2[1] + 40, { a, align: 'center', size: 16 }); }
    [['TREES', W3(1.55, GY + 1.1, -3.25), { dx: -40, dy: -90 }, -1], ['POLES', W3(8.15, 1.5, -4.05), { dx: 60, dy: -80 }, 1], ['DRAINS', W3(4.5, 0.04, -4.18), { dx: 30, dy: -120 }, 1]]
      .forEach(([s, p, d, side], i) => L(p, d, s, { side }, vis(t, tNear[i] + 0.3, tCmp, 0.3, 0.35)));
    // ground vs documents: mismatch (red) → find out why (teal)
    { const q = env.proj(W3(MIS[0], 0.01, MIS[1])); const ra = vis(t, tMis, tWhy + 0.2, 0.25, 0.35);
      if (ra > 0) { env.ring(q, t, tMis, COL.red, 10, 70); env.cross(q[0], q[1], 13, ra, COL.red, 4); L(q, { dx: 70, dy: -70 }, 'CORNER DOES NOT MATCH', { side: 1, color: COL.red }, ra); }
      const ta = vis(t, tWhy, at('S08_30'), 0.3, 0.4); if (ta > 0) { env.ring(q, t, tWhy, COL.teal, 10, 70); env.tick(q[0], q[1], 16, ease(prog(t, tWhy, 0.45)) * ta, COL.teal, 4);
        L(q, { dx: 70, dy: -70 }, 'FIND OUT WHY', { side: 1, color: COL.teal, sub: 'BEFORE THE DRAWINGS BEGIN' }, ta); } }
    // base: report + survey drawing
    L(W3(REP.x, 0.02, REP.z - REP.h / 2), { dx: 60, dy: -90 }, 'SOIL REPORT', { side: 1 }, vis(t, at('S08_30', 'soil'), tW[0], 0.3, 0.35));
    L(W3(CMP.x, 0.02, CMP.z - CMP.h / 2), { dx: -40, dy: -90 }, 'SURVEY DRAWING', { side: -1 }, vis(t, at('S08_30', 'survey'), tW[0], 0.3, 0.35));
    // confirm with your engineer (teal)
    L(W3(-3.4, G1, -2.0), { dx: 60, dy: -110 }, 'CONFIRM WITH YOUR ENGINEER', { side: 1, color: COL.teal }, vis(t, at('S08_34', 'confirm') - 0.1, end, 0.3, 0.4));
  }

  const SEC = (SX0 + SX1) / 2, PLX = (PL.x0 + PL.x1) / 2;
  return {
    from, to, update, draw,
    verbs: ['TURN', 'CUT', 'PRINT'],
    keys: [
      K(from, 8, { dx: SEC, fy: 1.3, fz: -1.6, yaw: -18, pitch: 22, dist: 21, tx: 1190, ty: 560 }),
      K(at('S08_2', 'foundation'), 8, { dx: SEC, fy: 1.3, fz: -1.6, yaw: -18, pitch: 21.5, dist: 20, tx: 1190, ty: 560 }),
      K(at('S08_4'), 8, { dx: -0.6, fy: 0.9, fz: -1.6, yaw: -20, pitch: 28, dist: 33, tx: 1190, ty: 560 }),
      K(at('S08_5'), 8, { dx: SEC + 0.3, fy: 1.2, fz: -1.4, yaw: -12, pitch: 16, dist: 18, tx: 1190, ty: 560 }),
      K(at('S08_9'), 8, { dx: SEC + 0.2, fy: 1.4, fz: -1.4, yaw: -12, pitch: 16, dist: 16.5, tx: 1190, ty: 560 }),
      K(at('S08_10') + 1.5, 8, { dx: SEC + 0.2, fy: 1.3, fz: -1.4, yaw: -13, pitch: 17, dist: 16, tx: 1190, ty: 560 }),
      K(at('S08_11') - 0.1, 8, { dx: SEC + 0.2, fy: 1.3, fz: -1.4, yaw: -13, pitch: 17, dist: 16, tx: 1190, ty: 560 }),   // hold on the fix
      K(at('S08_11'), 8, { dx: PLX - 0.6, fy: 0.3, fz: -1.4, yaw: -22, pitch: 32, dist: 21, tx: 1190, ty: 540 }),
      K(at('S08_13', 'samples') + 0.6, 8, { dx: PLX - 0.2, fy: 0.2, fz: 0.4, yaw: -20, pitch: 38, dist: 20, tx: 1190, ty: 540 }),
      K(at('S08_14', 'report'), 8, { dx: REP.x - 0.3, fy: 0.0, fz: REP.z - 0.6, yaw: -14, pitch: 50, dist: 15, tx: 1200, ty: 560 }),
      K(at('S08_15'), 8, { dx: SEC + 0.5, fy: 1.2, fz: -1.5, yaw: -16, pitch: 20, dist: 20, tx: 1250, ty: 640 }),
      K(at('S08_19') + 0.8, 8, { dx: SEC + 0.5, fy: 1.2, fz: -1.5, yaw: -16, pitch: 20, dist: 19.5, tx: 1250, ty: 640 }),
      K(at('S08_20'), 8, { dx: PLX, fy: 0.2, fz: -2.6, yaw: -22, pitch: 36, dist: 21, tx: 1190, ty: 560 }),
      K(tR, 8, { dx: PLX + 0.4, fy: 0.1, fz: -3.3, yaw: -20, pitch: 40, dist: 21, tx: 1190, ty: 560 }),
      K(tL, 8, { dx: PLX, fy: 0.1, fz: -2.6, yaw: -18, pitch: 48, dist: 20, tx: 1190, ty: 560 }),
      K(tNear[0] - 0.2, 8, { dx: PLX, fy: 0.3, fz: -3.0, yaw: -22, pitch: 36, dist: 22, tx: 1190, ty: 560 }),
      K(tCmp, 8, { dx: CMP.x + 0.2, fy: 0.0, fz: CMP.z - 0.2, yaw: -14, pitch: 54, dist: 13.5, tx: 1190, ty: 540 }),
      K(tWhy + 0.8, 8, { dx: CMP.x + 0.2, fy: 0.0, fz: CMP.z - 0.2, yaw: -14, pitch: 54, dist: 13, tx: 1190, ty: 540 }),
      K(at('S08_30'), 8, { dx: -0.5, fy: 0.0, fz: 2.0, yaw: -12, pitch: 48, dist: 30, tx: 1190, ty: 500 }),
      K(at('S08_33') + 0.5, 8, { dx: -0.5, fy: 0.0, fz: 2.0, yaw: -12, pitch: 47, dist: 29, tx: 1190, ty: 500 }),
      K(at('S08_35'), 8, { dx: 0.0, fy: 0.6, fz: -0.6, yaw: -20, pitch: 32, dist: 38, tx: 1190, ty: 560 }),
      K(Math.max(at('S08_35') + 1.3, to - 0.3), 8, { dx: 0.4, fy: 0.6, fz: -0.6, yaw: -21, pitch: 31, dist: 37, tx: 1190, ty: 560 }),
    ],
    heads: [
      [from, 'It all stands on *soil*.', 'Your house will stand on it for its whole life.'],
      [at('S08_2'), 'Two things to *know*.', 'What is the soil like? And exactly what land do you have?'],
      [at('S08_5'), 'Soil does not behave *alike*.', 'Some is firm and steady. Some is loose.'],
      [at('S08_9'), 'Some soil *swells*.', 'Black cotton soil swells when it gets wet and shrinks when it dries.'],
      [at('S08_10'), 'Design the *footing* for it.', 'That movement can crack walls and floors.'],
      [at('S08_11'), 'Test what is *under*.', 'A few pits or bore holes. Samples taken and tested.'],
      [at('S08_14'), 'The *report* guides the design.', 'Type of foundation, how deep, how strong.'],
      [at('S08_15'), 'Need a full *test*?', 'It depends on the site, the soil around you and the size of the house.'],
      [at('S08_18'), "Don't skip it to *save*.", 'A wrong foundation is very hard to fix later.'],
      [at('S08_20'), 'Now the *survey*.', 'It measures the actual plot on the ground.'],
      [tL, 'Where does rain *flow*?', 'The levels: which side is higher.'],
      [tNear[0] - 0.4, 'Note what is *near*.', 'Trees, poles, drains and anything else on or near the site.'],
      [tCmp, 'Ground versus *documents*.', "If they don't match, find out why before the drawings begin."],
      [at('S08_30'), 'The *base* for everything.', 'Your design. Your foundation. Your estimate.'],
      [at('S08_35'), 'Next, the *cost*.', 'With the ground understood.'],
    ],
    figs: [
      [from, 'Example soil profile, cut open · not to scale'],
      [at('S08_11'), 'Test pits, samples and a sample report · not to scale'],
      [at('S08_15'), 'Example soil profile, cut open · not to scale'],
      [at('S08_20'), 'Site survey of the plot · not to scale'],
      [tCmp, 'Ground vs documents · sample'],
      [at('S08_30'), 'Soil report + survey drawing → design, foundation, estimate'],
    ],
    notes: [
      [at('S08_9'), at('S08_11'), '[SOIL BEHAVIOUR AND FOOTINGS · CONFIRM WITH YOUR ENGINEER]'],
      [at('S08_12'), at('S08_20'), '[WHAT A SOIL TEST INVOLVES · ASK YOUR ENGINEER]'],
      [at('S08_21'), at('S08_30'), '[WHAT THE SURVEY RECORDS · CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['soil', 'swells', 'shrinks', 'survey', 'levels', 'documents', 'base', 'engineer'],
  };
}
