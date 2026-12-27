// S25 · Columns — lead verb SNAP (low poly + brick toy: plain blocks drop in and click with a short settle), support TURN (orange load
// flow lines) and CUT-free close-up. Script: scripts/M01/part_5.md § S25 (last segment of Part 5; `to` = the end card).
// Station 25 sits at env.X; everything is built in station-local coordinates on `root` (x along the line, z toward the camera).
// Beats (on the narrator's word via env.tl):
//   S25_1–3   zone A: footings, columns snap up ("legs"); ghost slab / beams / walls on their words; orange load lines run from the slab
//             down one column to its footing on "carry"; a red ghost column in the wrong place, then thinner on "size"
//   S25_4–7   zone B: footing pads with column kickers; centre-line strings (orange on "centre lines"); a sample column-layout plan card
//             printed in front; the middle column turns the wrong way in red on "rotated" (clashes with a future door), snaps back in teal
//   S25_8–14  zone C close-up: the cage — vertical bars snap in, ties snap on (evenly), bars counted with teal ticks, bar size ring,
//             end ties slide closer and glow orange on "ends", lap bars glow orange on "laps", cover blocks snap on (teal callout)
//   S25_15–18 timber formwork snaps around the cage, braces, a teal plumb line; a second form with loose joints leaks grey slurry
//             (red); a third form leans (red) and then sinks away
//   S25_19–20 concrete fills the forms; an orange-headed vibrator pulses in the pour; teal "drop height · ask your engineer"
//   S25_21–24 the forms lift off: clean face with small blemishes (teal tick), honeycombed patch with a peeking bar (red), teal
//             "ask your engineer before any plaster"
//   S25_25–26 wet hessian sacks snap around the columns and darken; "cure as advised"
//   S25_27–28 teal "confirm with your engineer"; bridge: back to the frame, the ghost slab returns (next: the slab)
// After `to` the station keeps its settled columns (frame, kickers, the two cured columns in sacks); overlays and mistakes are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, flowLine, snap, ease, easeOut, lerp, clamp01 } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), stringMat = std('#F1F1EC', 0.7);
  const redMat = std(PAL.red, 0.7), tealMat = std(COL.teal, 0.6);
  const sackMat = std('#A8865A', 0.97); const sackDry = new THREE.Color('#A8865A'), sackWet = new THREE.Color('#6E5536');
  const ghost = (c, o = 0.2) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, transparent: true, opacity: o, depthWrite: false });
  const W3 = (x, y, z) => V(X + x, y, z);
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); return u; };
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };
  const setMat = (list, m) => list.forEach((o) => (o.material = m));
  const flowOp = (f, a) => { f.visible = a > 0.01; f.children.forEach((m) => (m.material.opacity = a)); };
  // vertical canvas plane on a +Z face (printPlane is flat; the wrapper stands it up, canvas top = +Y)
  const facePlane = (w, h, draw, px = 200) => { const g = new THREE.Group(); const p = printPlane(w, h, draw, { px, y: 0 }); g.add(p); g.rotation.x = Math.PI / 2; return g; };

  // ======================= zone A: the frame (columns = legs) =======================
  const A = { cx: [-8.2, -7.0, -5.8], cz: [-3.0, -1.6], y0: 0.15, y1: 1.6 };
  const frame = new THREE.Group(); root.add(frame);
  frame.add(span(-8.75, -5.25, 0, 0.06, -3.55, -1.05, MAT.soilSide, 0.02));
  const fPads = [], fCols = [];
  A.cx.forEach((x) => A.cz.forEach((z) => { const p = span(x - 0.3, x + 0.3, 0.06, A.y0, z - 0.3, z + 0.3, MAT.concrete, 0.02); frame.add(p); fPads.push(p);
    const c = span(x - 0.1, x + 0.1, A.y0, A.y1, z - 0.1, z + 0.1, MAT.concrete, 0.015); frame.add(c); fCols.push(c); }));
  const gSlabM = ghost(PP.concrete, 0.0), gBeamM = ghost(PP.concrete, 0.0), gWallM = ghost(PP.brick, 0.0);
  const gSlab = span(-8.55, -5.45, A.y1 + 0.18, A.y1 + 0.3, -3.35, -1.25, gSlabM, 0.02); frame.add(gSlab);
  const gBeams = new THREE.Group(); A.cz.forEach((z) => gBeams.add(span(-8.3, -5.7, A.y1, A.y1 + 0.18, z - 0.09, z + 0.09, gBeamM, 0.01)));
  A.cx.forEach((x) => gBeams.add(span(x - 0.09, x + 0.09, A.y1, A.y1 + 0.18, -2.91, -1.69, gBeamM, 0.01))); frame.add(gBeams);
  const gWalls = new THREE.Group(); [[-8.1, -7.1], [-6.9, -5.9]].forEach(([a, b]) => gWalls.add(span(a, b, A.y0, A.y1, -3.06, -2.94, gWallM, 0.01))); frame.add(gWalls);
  // load path (TURN): orange flow lines from the slab into the front-middle column and down to its footing
  const LX = -7.0, LZ = -1.6;
  const loadDown = flowLine([V(LX, A.y1 + 0.3, LZ + 0.115), V(LX, 0.9, LZ + 0.115), V(LX, A.y0 + 0.02, LZ + 0.115)], { color: PP.orange, width: 0.05, dash: 0.14, gap: 0.08, arrows: 2, opacity: 0.999 });
  const loadL = flowLine([V(-8.35, A.y1 + 0.305, LZ), V(-7.7, A.y1 + 0.305, LZ), V(LX - 0.12, A.y1 + 0.305, LZ)], { color: PP.orange, width: 0.05, dash: 0.14, gap: 0.08, arrows: 1, normal: V(0, 1, 0), opacity: 0.999 });
  const loadR = flowLine([V(-5.65, A.y1 + 0.305, LZ), V(-6.3, A.y1 + 0.305, LZ), V(LX + 0.12, A.y1 + 0.305, LZ)], { color: PP.orange, width: 0.05, dash: 0.14, gap: 0.08, arrows: 1, normal: V(0, 1, 0), opacity: 0.999 });
  frame.add(loadDown, loadL, loadR);
  // the wrong column (red ghost, mistake only)
  const wrongM = ghost(PAL.red, 0.0); const wrongCol = span(-0.1, 0.1, A.y0, A.y1, -0.1, 0.1, wrongM, 0.015); wrongCol.position.set(-5.4, 0, -2.55); frame.add(wrongCol);

  // ======================= zone B: position (centre lines, plan card, rotation) =======================
  const B = { cx: [-3.6, -2.3, -1.0], z: -2.2 };
  const posG = new THREE.Group(); root.add(posG);
  posG.add(span(-4.6, 0.0, 0, 0.06, -3.3, -1.1, MAT.soilSide, 0.02));
  const bPads = B.cx.map((x) => { const p = span(x - 0.36, x + 0.36, 0.06, 0.2, B.z - 0.36, B.z + 0.36, MAT.concrete, 0.02); posG.add(p); return p; });
  const kick = B.cx.map((x) => { const g = new THREE.Group(); g.position.set(x, 0, B.z); g.add(span(-0.08, 0.08, 0.2, 0.55, -0.3, 0.3, MAT.concrete, 0.012)); posG.add(g); return g; });
  const kickMeshes = kick.map((g) => g.children[0]);
  const strings = new THREE.Group(); posG.add(strings);
  const strMeshes = [], pegs = [];
  const addString = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0); const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.016, 0.016), stringMat); m.position.set((x0 + x1) / 2, 0.66, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); strings.add(m); strMeshes.push(m);
    [[x0, z0], [x1, z1]].forEach(([x, z]) => { const p = block(0.06, 0.7, 0.06, timberMat, { r: 0.01, at: V(x, 0.35, z) }); strings.add(p); pegs.push(p); }); };
  addString(-4.45, B.z, -0.15, B.z); B.cx.forEach((x) => addString(x, B.z - 0.95, x, B.z + 0.95));
  // a future door wall next to the middle column (ghost brick; the rotated column would cut into its opening)
  const doorM = ghost(PP.brick, 0.0); const doorW = new THREE.Group(); posG.add(doorW);
  doorW.add(span(-1.62, -1.3, 0.2, 1.05, B.z - 0.06, B.z + 0.06, doorM, 0.01), span(-2.18, -1.3, 0.92, 1.05, B.z - 0.06, B.z + 0.06, doorM, 0.01));
  // sample plan card printed flat in front of the track
  const ink = (a) => `rgba(21,21,21,${a})`;
  const plan = printPlane(3.2, 1.5, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('COLUMN LAYOUT', w * 0.05, h * 0.14);
    x.strokeStyle = ink(0.55); x.lineWidth = 2; x.setLineDash([14, 8]); x.beginPath(); x.moveTo(w * 0.05, h * 0.52); x.lineTo(w * 0.95, h * 0.52);
    [0.22, 0.5, 0.78].forEach((u) => { x.moveTo(w * u, h * 0.24); x.lineTo(w * u, h * 0.8); }); x.stroke(); x.setLineDash([]);
    x.fillStyle = ink(0.8); [0.22, 0.5, 0.78].forEach((u) => x.fillRect(w * u - w * 0.012, h * 0.52 - h * 0.13, w * 0.024, h * 0.26));
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.055)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.93); }, { px: 220, y: 0.004 });
  plan.position.set(-2.3, 0.004, 1.65); plan.material.opacity = 0; root.add(plan);

  // ======================= zone C/D: the cage column (D0), a leaky form (D1), a leaning form (D2) =======================
  const CH = 3.2, Y0 = 0.25, HH = CH - Y0;                       // column from the pad top (0.25) to 3.2
  const DX = [2.6, 4.6, 6.4], DZ = -2.0;
  const cols = DX.map((x) => { const g = new THREE.Group(); g.position.set(x, 0, DZ); root.add(g); g.add(span(-0.55, 0.55, 0, Y0, -0.55, 0.55, MAT.concrete, 0.02)); return g; });
  const padsD = cols.map((g) => g.children[0]);
  // cage (D0): 8 vertical bars, 11 ties, lap bars on the front face, cover blocks
  const cage = new THREE.Group(); cols[0].add(cage);
  const BP = [[-0.19, -0.19], [0, -0.19], [0.19, -0.19], [0.19, 0], [0.19, 0.19], [0, 0.19], [-0.19, 0.19], [-0.19, 0]];
  const bars = BP.map(([x, z]) => { const b = block(0.035, CH + 0.12 - 0.05, 0.035, steelMat, { r: 0.006, at: V(x, 0.05 + (CH + 0.07) / 2, z) }); cage.add(b); return b; });
  const laps = [[-0.19, 0.19], [0, 0.19], [0.19, 0.19]].map(([x, z]) => { const b = block(0.03, 0.75, 0.03, steelMat, { r: 0.005, at: V(x + 0.042, 1.05 + 0.375, z) }); cage.add(b); return b; });
  const TU0 = Array.from({ length: 11 }, (_, i) => 0.04 + (i * 0.92) / 10);
  const TU1 = [0.03, 0.07, 0.11, 0.15, 0.32, 0.5, 0.68, 0.85, 0.89, 0.93, 0.97];
  const isEnd = (i) => i < 4 || i > 6;
  const ties = TU0.map(() => { const g = new THREE.Group(); const a = 0.215, th = 0.02;
    g.add(block(2 * a + th, th, th, steelMat, { r: 0.004, at: V(0, 0, a) }), block(2 * a + th, th, th, steelMat, { r: 0.004, at: V(0, 0, -a) }), block(th, th, 2 * a, steelMat, { r: 0.004, at: V(a, 0, 0) }), block(th, th, 2 * a, steelMat, { r: 0.004, at: V(-a, 0, 0) }));
    cage.add(g); return g; });
  const tieMeshes = ties.map((g) => meshes(g));
  const covers = [];
  [0.6, 1.7, 2.8].forEach((y) => { covers.push(block(0.08, 0.08, 0.035, MAT.mortar, { r: 0.008, at: V(0, Y0 + y, 0.238) }), block(0.035, 0.08, 0.08, MAT.mortar, { r: 0.008, at: V(0.238, Y0 + y, 0) })); });
  covers.forEach((c) => cage.add(c));
  // formwork: four timber panels, yokes, two raking props; `split` = loose front joint
  const form = (split) => { const g = new THREE.Group(); const y0 = Y0, y1 = CH + 0.05; const panels = [];
    const front = new THREE.Group(); if (split) { front.add(span(-0.31, -0.012, y0, y1, 0.25, 0.29, timberMat, 0.008), span(0.012, 0.31, y0, y1, 0.252, 0.292, timberMat, 0.008)); } else front.add(span(-0.31, 0.31, y0, y1, 0.25, 0.29, timberMat, 0.008));
    [0.7, 1.7, 2.7].forEach((y) => front.add(span(-0.35, 0.35, Y0 + y, Y0 + y + 0.07, 0.29, 0.33, timberMat, 0.006)));
    const back = new THREE.Group(); back.add(span(-0.31, 0.31, y0, y1, -0.29, -0.25, timberMat, 0.008)); [0.7, 1.7, 2.7].forEach((y) => back.add(span(-0.35, 0.35, Y0 + y, Y0 + y + 0.07, -0.33, -0.29, timberMat, 0.006)));
    const left = new THREE.Group(); left.add(span(-0.29, -0.25, y0, y1, -0.25, 0.25, timberMat, 0.008));
    const right = new THREE.Group(); right.add(span(0.25, 0.29, y0, y1, -0.25, 0.25, timberMat, 0.008));
    [[left, -1], [right, 1]].forEach(([p, s]) => { const bx = 0.95, by = 1.9, l = Math.hypot(bx - 0.29, by); const pr = block(0.045, l, 0.045, timberMat, { r: 0.008 }); pr.position.set(s * (0.29 + bx) / 2, by / 2, 0); pr.rotation.z = s * Math.atan2(bx - 0.29, by); p.add(pr); });
    [back, left, right, front].forEach((p) => { g.add(p); panels.push(p); }); return { g, panels }; };
  const forms = [form(false), form(true), form(false)];
  forms.forEach((f, i) => cols[i].add(f.g));
  // D2 leans: everything of D2 above the pad sits in a pivot at the pad top
  const leanPivot = new THREE.Group(); leanPivot.position.set(0, Y0, 0); cols[2].add(leanPivot); cols[2].remove(forms[2].g); leanPivot.add(forms[2].g); forms[2].g.position.y = -Y0;
  // concrete fills (become the columns once the forms come off)
  const fills = [0, 1].map((i) => { const b = block(0.49, HH, 0.49, MAT.concrete, { r: 0.02 }); cols[i].add(b); return b; });
  // plumb line (teal: the right check) beside D0's front-left corner
  const plumb = new THREE.Group(); cols[0].add(plumb);
  plumb.add(block(0.22, 0.03, 0.03, tealMat, { r: 0.006, at: V(-0.4, CH + 0.02, 0.31) }), block(0.008, CH - 0.55, 0.008, tealMat, { r: 0.002, at: V(-0.5, (CH + 0.55) / 2, 0.31) }));
  { const bob = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 16), tealMat); bob.rotation.x = Math.PI; bob.position.set(-0.5, 0.5, 0.31); plumb.add(bob); }
  // slurry drips from D1's loose joint (true grey; the callout carries the red)
  const drips = [[0.0, 1.9, 0.8], [-0.03, 1.5, 0.55], [0.03, 2.4, 0.7]].map(([x, y, l]) => { const d = block(0.03, l, 0.012, MAT.mortar, { r: 0.004 }); d.userData.p = [x, y, l]; cols[1].add(d); return d; });
  // vibrator: orange head (the one idea while compacting), steel poker, dark hose
  const vib = new THREE.Group(); cols[0].add(vib);
  vib.add(block(0.035, 1.1, 0.035, steelMat, { r: 0.008, at: V(0.05, CH + 0.6, 0.02) }));
  { const head = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 18), M.orange); head.position.set(0.05, CH - 0.05, 0.02); vib.add(head); }
  vib.add(block(0.04, 0.04, 0.9, std('#262B31', 0.8), { r: 0.012, at: V(0.05, CH + 1.15, 0.47) }));
  // surface after stripping: D0 small blemishes, D1 honeycombing + a peeking bar
  const blem = facePlane(0.3, 0.5, (x, w, h) => { const r = env.kit.rng(25); for (let i = 0; i < 14; i++) { x.fillStyle = `rgba(70,64,58,${0.35 + r() * 0.3})`; x.beginPath(); x.arc(r() * w, r() * h, 1.5 + r() * 2.5, 0, 7); x.fill(); } }, 160);
  blem.position.set(0.05, 1.9, 0.251); cols[0].add(blem);
  const honey = facePlane(0.44, 0.58, (x, w, h) => { const r = env.kit.rng(7); x.fillStyle = 'rgba(128,121,112,0.95)'; x.beginPath(); x.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0, 0, 7); x.fill();
    for (let i = 0; i < 110; i++) { const a = r() * 7, d = Math.sqrt(r()) * 0.42; x.fillStyle = `rgba(${48 + r() * 40},${45 + r() * 36},${40 + r() * 32},0.95)`; x.beginPath(); x.arc(w / 2 + Math.cos(a) * d * w, h / 2 + Math.sin(a) * d * h, 4 + r() * 9, 0, 7); x.fill(); }
    for (let i = 0; i < 40; i++) { const a = r() * 7, d = Math.sqrt(r()) * 0.4; x.fillStyle = 'rgba(170,163,152,0.9)'; x.beginPath(); x.arc(w / 2 + Math.cos(a) * d * w, h / 2 + Math.sin(a) * d * h, 3 + r() * 5, 0, 7); x.fill(); } }, 220);
  honey.position.set(-0.02, 1.2, 0.252); cols[1].add(honey);
  const peek = block(0.28, 0.035, 0.05, steelMat, { r: 0.006, at: V(-0.02, 1.16, 0.25) }); cols[1].add(peek);
  // wet sacks: three hessian bands on D0 and D1
  const sacks = [0, 1].map((i) => [0.15, 1.1, 2.05].map((y) => { const s = span(-0.285, 0.285, Y0 + y, Y0 + y + 0.85, -0.285, 0.285, sackMat, 0.03); cols[i].add(s); return s; }));

  // ======================= timing =======================
  const tLegs = at('S25_1', 'legs'), tSlab = at('S25_2', 'slabs'), tBeam = at('S25_2', 'beams'), tWall = at('S25_2', 'walls'), tCarry = at('S25_2', 'carry');
  const tPlace = at('S25_3', 'place'), tSize = at('S25_3', 'size'), tAbove = at('S25_3', 'everything');
  const tPos = at('S25_4'), tCentre = at('S25_5', 'centre'), tDraw = at('S25_6', 'drawing'), tWay = at('S25_6', 'way'), tRot = at('S25_7', 'rotated'), tClash = at('S25_7', 'clash'), tFix = tl.end('S25_7') - 0.9;
  const tCage = at('S25_8', 'cage'), tBars = at('S25_9', 'vertical'), tTies = at('S25_9', 'ties'), tCount = at('S25_10', 'count'), tSizeB = at('S25_11', 'size');
  const tEnds = at('S25_12', 'ends'), tCloser = at('S25_12', 'closer'), tLaps = at('S25_13', 'laps'), tCover = at('S25_14', 'cover');
  const tForm = at('S25_15', 'formwork'), tPlumb = at('S25_16', 'plumb'), tLoose = at('S25_17', 'loose'), tLeaks = at('S25_17', 'leaks'), tLean = at('S25_18', 'leans'), tHard = at('S25_18', 'hard');
  const tPour = at('S25_19', 'placed'), tVib = at('S25_19', 'vibrator'), tComp = at('S25_19', 'compacted'), tDrop = at('S25_20', 'dropped');
  const tStrip = at('S25_21', 'removed'), tSurf = at('S25_21', 'surface'), tBlem = at('S25_22', 'blemishes'), tHoney = at('S25_23', 'honeycombing'), tAsk = at('S25_24', 'ask'), tPlaster = at('S25_24', 'plasters');
  const tMoist = at('S25_25', 'moist'), tSacks = at('S25_26', 'sacks'), tConfirm = at('S25_27', 'confirm'), tNext = at('S25_28'), tSlabNext = at('S25_28', 'slab');

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const live = t < to;                                            // overlays / mistakes only inside the window
    // ---- zone A
    fCols.forEach((c, i) => pop(c, t, tLegs - 0.3 + i * 0.1, 0.5, 1.0));
    { const ga = live ? vis(t, tSlab, tPos + 0.4, 0.35, 0.5) + vis(t, tSlabNext, 1e9, 0.5, 0.4) : 0;
      gSlabM.opacity = 0.32 * clamp01(ga); gSlab.visible = gSlabM.opacity > 0.003;
      gBeamM.opacity = live ? 0.3 * (vis(t, tBeam, tPos + 0.4, 0.35, 0.5) + vis(t, tSlabNext, 1e9, 0.5, 0.4)) : 0; gBeams.visible = gBeamM.opacity > 0.003;
      gWallM.opacity = live ? 0.3 * vis(t, tWall, tPos + 0.4, 0.35, 0.5) : 0; gWalls.visible = gWallM.opacity > 0.003; }
    { const a = live ? vis(t, tCarry - 0.1, tPos, 0.5, 0.5) : 0; flowOp(loadL, a); flowOp(loadR, live ? vis(t, tCarry + 0.15, tPos, 0.5, 0.5) : 0); flowOp(loadDown, live ? vis(t, tCarry + 0.4, tPos, 0.6, 0.5) : 0); }
    { const a = live ? vis(t, tPlace, tPos, 0.35, 0.4) : 0; wrongM.opacity = 0.55 * a; wrongCol.visible = a > 0.01; const s = lerp(1, 0.55, ease(prog(t, tSize, 0.45))); wrongCol.scale.set(s, 1, s); }
    // ---- zone B
    posG.visible = t >= tPos - 0.6;
    bPads.forEach((p, i) => pop(p, t, tPos - 0.5 + i * 0.1, 0.45, 0.7));
    kick.forEach((g, i) => pop(g, t, tPos - 0.1 + i * 0.12, 0.45, 0.8));
    strings.visible = t >= tCentre - 0.4; pegs.forEach((p, i) => pop(p, t, tCentre - 0.4 + (i % 4) * 0.05, 0.4, 0.6));
    { const s = ease(prog(t, tCentre, 0.6)); strMeshes.forEach((m) => { m.visible = s > 0.01; m.scale.set(Math.max(0.001, s), 1, 1); });
      setMat(strMeshes, live && t >= tCentre && t < tDraw ? M.orange : stringMat); }
    { const a = live ? ease(prog(t, tDraw - 0.3, 0.6)) * (1 - ease(prog(t, tCage, 0.6))) : 0; plan.material.opacity = a; plan.visible = a > 0.003; }
    // rotation mistake: the middle column turns the wrong way (red), snaps back (teal), then calm concrete
    { const r = ease(prog(t, tRot - 0.1, 0.6)) * (1 - ease(prog(t, tFix, 0.5))); kick[1].rotation.y = (Math.PI / 2) * r;
      kickMeshes[1].material = live && t >= tRot - 0.1 && t < tFix ? redMat : live && t >= tFix && t < tFix + 1.6 ? tealMat : MAT.concrete;
      doorM.opacity = live ? 0.32 * vis(t, tRot, tFix + 1.4, 0.4, 0.5) : 0; doorW.visible = doorM.opacity > 0.003; }
    // ---- zone C/D
    cols[0].visible = t >= tCage - 0.6; pop(padsD[0], t, tCage - 0.6, 0.45, 0.7);
    bars.forEach((b, i) => pop(b, t, tBars + i * 0.09, 0.5, 1.6));
    laps.forEach((b, i) => pop(b, t, tBars + 0.8 + i * 0.09, 0.5, 1.2));
    setMat(laps, live && t >= tLaps && t < tCover ? M.orange : steelMat); if (t >= tStrip) laps.forEach((b) => (b.visible = false));
    { const k = ease(prog(t, tCloser - 0.4, 1.0));
      ties.forEach((g, i) => { const u = (t - (tTies + i * 0.08)) / 0.4; g.visible = u > 0; const y = Y0 + HH * lerp(TU0[i], TU1[i], k); g.position.set(0, y + 0.8 * (1 - easeOut(clamp01(u))), 0);
        setMat(tieMeshes[i], live && isEnd(i) && t >= tEnds && t < tLaps ? M.orange : steelMat); }); }
    covers.forEach((c, i) => { pop(c, t, tCover + 0.1 + i * 0.1, 0.4, 0.5); if (t >= tStrip) c.visible = false; });   // inside the concrete once poured
    // formwork
    const strip = (i, k) => ease(prog(t, tStrip + 0.15 + i * 0.35 + k * 0.08, 0.7));
    forms.forEach((f, i) => { const t0 = i === 0 ? tForm : i === 1 ? tLoose - 0.4 : tLean - 1.0;
      f.panels.forEach((p, k) => { pop(p, t, t0 + k * 0.12, 0.5, 1.2); if (i < 2) { const s = strip(i, k); p.position.y += 2.6 * s; if (s >= 0.999) p.visible = false; } }); });
    cols[1].visible = t >= tLoose - 0.5; pop(padsD[1], t, tLoose - 0.5, 0.45, 0.7);
    { const sink = ease(prog(t, tPour - 0.2, 0.7)); cols[2].visible = t >= tLean - 1.1 && sink < 0.999 && live; pop(padsD[2], t, tLean - 1.1, 0.45, 0.7);
      leanPivot.rotation.z = -7 * D2R * ease(prog(t, tLean, 0.7)); cols[2].scale.set(1, Math.max(0.001, 1 - sink), 1); }
    plumb.visible = live && t >= tPlumb && t < tStrip; plumb.scale.set(1, 1, 1); { const u = ease(prog(t, tPlumb, 0.6)); plumb.children[1].scale.y = Math.max(0.001, u); plumb.children[1].position.y = CH - (CH - 0.55) * u / 2; plumb.children[2].position.y = CH - (CH - 0.55) * u + 0.03; }
    drips.forEach((d, i) => { const [x, y, l] = d.userData.p; const u = ease(prog(t, tLeaks + i * 0.25, 1.2)); d.visible = live && u > 0.01 && t < tStrip + 0.6; d.scale.y = Math.max(0.001, u); d.position.set(x, y - (l * u) / 2, 0.305); });
    // pour: fills rise; vibrator pulses in D0
    fills.forEach((b, i) => { const u = ease(prog(t, tPour + i * 0.5, 3.6)); b.visible = u > 0.002; b.scale.y = Math.max(0.002, u); b.position.y = Y0 + (HH * Math.max(0.002, u)) / 2; });
    { const a = live && t >= tComp - 0.6 && t < tl.end('S25_20') + 0.4; vib.visible = a; const dn = ease(prog(t, tComp - 0.6, 0.6)) * (1 - ease(prog(t, tl.end('S25_20'), 0.4)));
      vib.position.set(0.012 * Math.sin(t * 71), 1.2 * (1 - dn) + 0.01 * Math.sin(t * 53), 0); }
    // surface
    blem.visible = t >= tStrip + 0.6; blem.children[0].material.opacity = ease(prog(t, tBlem - 0.2, 0.5)) * 0.9;
    { const a = live ? ease(prog(t, tHoney - 0.3, 0.5)) * (1 - ease(prog(t, tSacks + 0.6, 0.4))) : 0; honey.visible = a > 0.01; honey.children[0].material.opacity = a; peek.visible = a > 0.5; }
    // curing: sacks snap on, then darken (wet)
    sacks.forEach((list, i) => list.forEach((s, k) => pop(s, t, tMoist + 0.2 + i * 0.35 + (2 - k) * 0.12, 0.5, 0.6)));
    sackMat.color.lerpColors(sackDry, sackWet, ease(prog(t, tSacks, 1.0)));
  }

  // ======================= 2D: callouts on cue =======================
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader;
    // zone A
    L(W3(LX, 0.9, LZ + 0.12), { dx: 120, dy: -150 }, 'COLUMNS', { side: 1, sub: 'THE LEGS OF THE HOUSE' }, vis(t, tLegs + 0.3, tSlab, 0.3, 0.3));
    L(W3(-6.1, A.y1 + 0.3, -2.3), { dx: 90, dy: -110 }, 'SLAB · BEAMS · WALLS', { side: 1 }, vis(t, tSlab + 0.2, tCarry, 0.3, 0.3));
    L(W3(LX, A.y0 + 0.05, LZ + 0.3), { dx: 140, dy: 70 }, 'DOWN TO THE FOOTING', { side: 1, hot: true }, vis(t, tCarry + 1.0, tPlace, 0.3, 0.3));
    { const a = vis(t, tPlace + 0.3, tPos, 0.3, 0.35); if (a > 0) { const q = env.proj(W3(-5.4, A.y1 + 0.05, -2.55)); env.cross(q[0], q[1] - 26, 13, a); L(W3(-5.4, 1.0, -2.55), { dx: 130, dy: -150 }, 'WRONG PLACE OR SIZE', { side: 1, color: COL.red, sub: t > tAbove ? 'AFFECTS EVERYTHING ABOVE' : '' }, a); } }
    // zone B
    L(W3(-0.6, 0.66, B.z), { dx: 120, dy: -140 }, 'CENTRE LINES', { side: 1, sub: 'SAME AS THE FOOTINGS' }, vis(t, tCentre + 0.4, tDraw, 0.3, 0.3));
    L(W3(-1.6, 0.01, 1.2), { dx: 60, dy: -190 }, 'AS THE DRAWING SHOWS', { side: 1 }, vis(t, tDraw + 0.3, tRot, 0.3, 0.3));
    { const a = vis(t, tRot + 0.4, tFix, 0.3, 0.3); L(W3(-2.3, 0.55, B.z + 0.3), { dx: 150, dy: -150 }, 'TURNED THE WRONG WAY', { side: 1, color: COL.red, sub: t > tClash ? 'CLASHES WITH DOORS · WINDOWS · BEAMS' : '' }, a); }
    { const a = vis(t, tFix + 0.2, tCage, 0.3, 0.35); if (a > 0) { const q = env.proj(W3(-2.3, 0.75, B.z)); env.tick(q[0], q[1] - 20, 18, ease(prog(t, tFix + 0.2, 0.45)) * a); L(W3(-2.3, 0.55, B.z + 0.3), { dx: 150, dy: -150 }, 'CHECKED · RIGHT WAY ROUND', { side: 1, color: COL.teal }, a); } }
    // zone C: cage
    const C0 = (x, y, z) => W3(DX[0] + x, y, DZ + z);
    L(C0(0.19, 2.3, 0.19), { dx: 150, dy: -110 }, 'VERTICAL BARS + TIES', { side: 1, sub: 'AS IN THE STRUCTURAL DRAWING' }, vis(t, tTies + 0.4, tCount, 0.3, 0.3));
    { const a = vis(t, tCount, tEnds, 0.2, 0.35); if (a > 0) BP.forEach(([x, z], i) => { const q = env.proj(C0(x, CH + 0.2, z)); env.tick(q[0], q[1] - 14, 9, ease(prog(t, tCount + 0.15 + i * 0.12, 0.3)) * a, COL.teal, 3); });
      L(C0(0.19, CH + 0.05, 0.19), { dx: 150, dy: -40 }, 'COUNT THE BARS', { side: 1, color: COL.teal }, vis(t, tCount + 0.3, tSizeB, 0.3, 0.3)); }
    { const p = C0(-0.19, 1.6, 0.19); const a = vis(t, tSizeB, tEnds, 0.2, 0.3); if (a > 0) { env.ring(p, t, tSizeB, COL.label, 8, 50); L(p, { dx: -130, dy: -120 }, 'BAR SIZE', { side: -1, sub: 'AS DRAWN' }, a); } }
    L(C0(0.22, Y0 + HH * 0.94, 0.22), { dx: 150, dy: -60 }, 'CLOSER TIES NEAR THE ENDS', { side: 1, hot: true, sub: 'IF THE DRAWING ASKS' }, vis(t, tEnds + 0.3, tLaps, 0.3, 0.3));
    L(C0(0.06, 1.45, 0.2), { dx: 160, dy: -120 }, 'LAPS AS DESIGNED', { side: 1, hot: true, sub: 'WHERE BARS ARE JOINED' }, vis(t, tLaps + 0.2, tCover, 0.3, 0.3));
    L(C0(0.25, Y0 + 1.7, 0.0), { dx: 150, dy: -100 }, 'COVER BLOCKS', { side: 1, color: COL.teal, sub: 'STEEL AWAY FROM THE FORMWORK' }, vis(t, tCover + 0.5, tForm, 0.3, 0.3));
    // formwork
    { const a = vis(t, tPlumb + 0.4, tLoose, 0.3, 0.3); if (a > 0) { const q = env.proj(C0(-0.5, 0.45, 0.31)); env.tick(q[0], q[1] + 30, 16, a); }
      L(C0(0.31, 1.6, 0.31), { dx: 150, dy: -150 }, 'PLUMB · BRACED · TIGHT', { side: 1, color: COL.teal }, a); }
    L(W3(DX[1], 1.6, DZ + 0.3), { dx: 120, dy: -180 }, 'LOOSE JOINTS LEAK SLURRY', { side: 1, color: COL.red, sub: 'ROUGH, HONEYCOMBED PATCHES' }, vis(t, tLeaks + 0.5, tLean - 0.4, 0.3, 0.3));
    { const a = vis(t, tLean + 0.4, tPour - 0.1, 0.3, 0.3); if (a > 0) { const q = env.proj(W3(DX[2] + 0.3, CH + 0.2, DZ)); env.cross(q[0], q[1] - 20, 13, a); }
      L(W3(DX[2] + 0.15, 2.4, DZ + 0.3), { dx: 110, dy: -150 }, 'A LEANING COLUMN', { side: 1, color: COL.red, sub: t > tHard ? 'VERY HARD TO CORRECT' : '' }, a); }
    // pour
    { const p = C0(0.05, CH + 0.05, 0.02); const a = vis(t, tComp, tDrop - 0.2, 0.3, 0.3); if (a > 0) { for (let k = 0; k < 9; k++) env.ring(p, t, tComp + 0.2 + k * 0.7, COL.orange, 8, 46); }
      L(p, { dx: 150, dy: -90 }, 'VIBRATOR', { side: 1, hot: true, sub: 'NO HIDDEN VOIDS' }, a); }
    L(W3(DX[1], CH, DZ), { dx: 130, dy: -110 }, 'DROP HEIGHT', { side: 1, color: COL.teal, sub: 'ASK YOUR ENGINEER' }, vis(t, tDrop - 0.4, tStrip, 0.3, 0.3));
    // surface
    { const a = vis(t, tBlem, tHoney, 0.3, 0.3); if (a > 0) { const q = env.proj(C0(0.05, 2.25, 0.25)); env.tick(q[0] - 50, q[1], 14, a); }
      L(C0(0.05, 1.9, 0.25), { dx: -150, dy: -130 }, 'SMALL BLEMISHES', { side: -1, sub: 'COMMON' }, a); }
    { const a = vis(t, tHoney + 0.2, tAsk, 0.3, 0.3); if (a > 0) { const q = env.proj(W3(DX[1], 1.15, DZ + 0.26)); env.cross(q[0] + 62, q[1] - 40, 12, a); }
      L(W3(DX[1] + 0.1, 1.15, DZ + 0.26), { dx: 150, dy: -120 }, 'LARGE HONEYCOMBING', { side: 1, color: COL.red, sub: 'OR EXPOSED STEEL' }, a); }
    L(W3(DX[1] + 0.1, 1.15, DZ + 0.26), { dx: 150, dy: -120 }, 'ASK YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'BEFORE ANYONE PLASTERS' }, vis(t, tAsk, tMoist, 0.3, 0.3));
    // curing + confirm
    L(W3(DX[1] + 0.29, 2.9, DZ + 0.2), { dx: 140, dy: -120 }, 'WET SACKS', { side: 1, sub: 'CURE AS ADVISED' }, vis(t, tSacks, tConfirm, 0.3, 0.3));
    L(W3(DX[0], CH + 0.15, DZ), { dx: 120, dy: -130 }, 'CONFIRM WITH YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'EVERY COLUMN DETAIL' }, vis(t, tConfirm, tNext + 0.2, 0.3, 0.3));
    L(W3(-6.1, A.y1 + 0.3, -2.3), { dx: 110, dy: -120 }, 'NEXT · THE SLAB', { side: 1 }, vis(t, tSlabNext + 0.3, to, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['SNAP', 'TURN'],
    keys: [
      K(from, 25, { dx: -2.0, fy: 0.8, fz: -1.4, yaw: -26, pitch: 30, dist: 36, tx: 1190, ty: 560 }),
      K(tLegs, 25, { dx: -6.9, fy: 0.85, fz: -2.3, yaw: -28, pitch: 27, dist: 16.5, tx: 1180, ty: 600 }),
      K(at('S25_3'), 25, { dx: -6.7, fy: 0.85, fz: -2.3, yaw: -28, pitch: 26, dist: 17.5, tx: 1180, ty: 600 }),
      K(tPos - 1.3, 25, { dx: -6.7, fy: 0.85, fz: -2.3, yaw: -28, pitch: 26, dist: 17.5, tx: 1180, ty: 600 }),
      K(tPos, 25, { dx: -2.3, fy: 0.4, fz: -1.6, yaw: -26, pitch: 31, dist: 15.5, tx: 1170, ty: 610 }),
      K(tDraw - 0.3, 25, { dx: -2.2, fy: 0.2, fz: -0.2, yaw: -22, pitch: 42, dist: 17.5, tx: 1180, ty: 500 }),
      K(Math.max(tDraw + 0.9, tRot - 1.6), 25, { dx: -2.2, fy: 0.2, fz: -0.2, yaw: -22, pitch: 42, dist: 17.2, tx: 1180, ty: 500 }),   // review: hold on the plan card (it drifted into the bottom band)
      K(tRot - 0.3, 25, { dx: -2.3, fy: 0.5, fz: -1.9, yaw: -26, pitch: 30, dist: 13.5, tx: 1170, ty: 620 }),
      K(at('S25_8') - 1.3, 25, { dx: -2.3, fy: 0.5, fz: -1.9, yaw: -26, pitch: 30, dist: 13, tx: 1170, ty: 620 }),
      K(at('S25_8'), 25, { dx: DX[0], fy: 1.75, fz: DZ, yaw: -26, pitch: 20, dist: 13.5, tx: 1180, ty: 560 }),
      K(tEnds - 0.2, 25, { dx: DX[0], fy: 1.85, fz: DZ, yaw: -26, pitch: 21, dist: 12.5, tx: 1180, ty: 560 }),
      K(tCover, 25, { dx: DX[0], fy: 1.75, fz: DZ, yaw: -27, pitch: 20, dist: 12, tx: 1180, ty: 560 }),
      K(at('S25_15') - 1.2, 25, { dx: DX[0], fy: 1.75, fz: DZ, yaw: -27, pitch: 20, dist: 12, tx: 1180, ty: 560 }),
      K(at('S25_15'), 25, { dx: 4.3, fy: 1.55, fz: DZ, yaw: -26, pitch: 22, dist: 19, tx: 1180, ty: 560 }),
      K(at('S25_18') + 1.0, 25, { dx: 4.5, fy: 1.55, fz: DZ, yaw: -26, pitch: 22, dist: 18.5, tx: 1180, ty: 560 }),
      K(at('S25_19'), 25, { dx: 3.6, fy: 1.9, fz: DZ, yaw: -26, pitch: 31, dist: 15.5, tx: 1180, ty: 560 }),
      K(at('S25_21') - 1.3, 25, { dx: 3.6, fy: 1.9, fz: DZ, yaw: -26, pitch: 31, dist: 15.2, tx: 1180, ty: 560 }),
      K(at('S25_21'), 25, { dx: 3.6, fy: 1.6, fz: DZ, yaw: -26, pitch: 22, dist: 15, tx: 1180, ty: 570 }),
      K(tHoney - 0.3, 25, { dx: 4.4, fy: 1.35, fz: DZ, yaw: -24, pitch: 19, dist: 11.5, tx: 1160, ty: 580 }),
      K(at('S25_25') - 1.3, 25, { dx: 4.4, fy: 1.35, fz: DZ, yaw: -24, pitch: 19, dist: 11.2, tx: 1160, ty: 580 }),
      K(at('S25_25'), 25, { dx: 3.6, fy: 1.6, fz: DZ, yaw: -26, pitch: 23, dist: 15.5, tx: 1180, ty: 570 }),
      K(tConfirm - 1.3, 25, { dx: 3.6, fy: 1.6, fz: DZ, yaw: -26, pitch: 23, dist: 15, tx: 1180, ty: 570 }),
      K(tConfirm, 25, { dx: -0.6, fy: 1.0, fz: -1.6, yaw: -24, pitch: 29, dist: 31, tx: 1190, ty: 580 }),
      K(tNext + 0.2, 25, { dx: -6.8, fy: 0.95, fz: -2.3, yaw: -28, pitch: 28, dist: 18.5, tx: 1180, ty: 600 }),
      K(Math.max(tNext + 1.6, tl.end('S25_28') + 0.3), 25, { dx: -6.8, fy: 0.95, fz: -2.3, yaw: -28, pitch: 28, dist: 18, tx: 1180, ty: 600 }),
    ],
    heads: [
      [from, 'Columns are the *legs*.', 'They carry the slabs, beams and walls down to the footings.'],
      [at('S25_3'), 'One column affects *everything*.', 'In a framed house, a wrong place or size affects all above it.'],
      [tPos, 'It starts with *position*.', 'Set out from the same centre lines as the footings.'],
      [at('S25_6'), 'Check it is turned *right*.', 'Where the drawing shows it, the right way round, before the cage goes up.'],
      [at('S25_8'), 'Next, the steel *cage*.', 'Count the bars. Check the size, the ties, the laps.'],
      [at('S25_12'), 'Closer ties near the *ends*.', 'Where the drawing may ask for closer spacing.'],
      [at('S25_13'), 'Laps, as *designed*.', 'Check where bars are joined.'],
      [at('S25_14'), 'Cover blocks give *space*.', 'So the steel sits away from the formwork.'],
      [at('S25_15'), 'Formwork: plumb and *tight*.', 'Straight, firmly braced, tight at the joints.'],
      [at('S25_17'), 'Loose joints leak *slurry*.', 'Rough, honeycombed patches. A leaning column is very hard to correct.'],
      [at('S25_19'), 'Place it, then *compact*.', 'Usually with a vibrator, so there are no hidden voids.'],
      [at('S25_21'), 'Look at the *surface*.', 'Small blemishes are common. Large honeycombing or exposed steel is not.'],
      [at('S25_24'), 'Ask before anyone *plasters*.'],
      [at('S25_25'), 'Keep the columns *moist*.', 'Wet sacks are commonly used.'],
      [tConfirm, 'Confirm with your *engineer*.', 'Next: the slab, and the checks on pour day.'],
    ],
    figs: [
      [from, 'Columns carry the load down to the footings · not to scale'],
      [tPos, 'Setting out from the footing centre lines · sample plan'],
      [at('S25_8'), 'Column cage: bars, ties, laps, cover blocks · no sizes shown'],
      [at('S25_15'), 'Formwork, pour and compaction · not to scale'],
      [at('S25_21'), 'After the formwork comes off: blemish vs honeycombing'],
      [at('S25_25'), 'Curing with wet sacks · as advised'],
    ],
    notes: [
      [tEnds, at('S25_15'), '[TIE SPACING NEAR ENDS · CONFIRM WITH YOUR ENGINEER]'],
      [tLaps, at('S25_15'), '[LAP LOCATIONS + COVER · CONFIRM WITH YOUR ENGINEER]'],
      [tComp, at('S25_21'), '[COMPACTION + SAFE DROP HEIGHT · ASK YOUR ENGINEER]'],
      [tHoney, at('S25_25'), '[HONEYCOMBING + REPAIR · ASK YOUR ENGINEER]'],
      [tMoist, to, '[CURING METHOD + DURATION · CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['legs', 'position', 'cage', 'ties', 'laps', 'cover', 'formwork', 'plumb', 'vibrator', 'honeycombing', 'moist'],
  };
}
