// S11 · Architect, engineer, contractor: who does what — lead verb CUT (manual + teardown), support SNAP + PRINT.
// Script: scripts/M01/part_3.md § S11. Station 11 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S11_1–5   a sand plot with a ghost house; three dark-glass role cards SNAP up as each role is named (edge lights orange in turn);
//             "titles similar / jobs different" → role + job chips; "slip through the gaps" → red crosses in the gaps between the cards
//   S11_6–10  ARCHITECT: orange line card → the plan PRINTED on the table; rooms / light / stairs / front callouts on their words;
//             plan approval drawings print in the front row (sample) + [CONFIRM WITH YOUR LOCAL AUTHORITY]; "how you will live"
//   S11_11–16 ENGINEER: orange line card → the frame. CUT: the front strip of house + ground lifts away, the section shows hatched caps;
//             footings, columns, beams, slab snap in on their words (numbered manual callouts, current one orange); steel inside lights
//             orange on "steel"; structural drawings print (sample, no sizes); teal stage check "before the concrete" + [CONFIRM WITH YOUR ENGINEER]
//   S11_17–21 CONTRACTOR: the cut closes, brick walls rise, scaffold / materials / wheelbarrow SNAP in (labour, materials, daily work);
//             teal "follows the drawings" vs red "builds from memory"
//   S11_22–24 one firm, two jobs (architect card slides beside the engineer's); "whose name?" chips on each drawing (the orange idea)
//   S11_25–28 mistake: the engineer card sinks, columns turn red, red speech chips "I've built many houses / no drawing needed";
//             your plot / soil / plan are new; fix: the card returns, columns teal → "its own structural design"
//   S11_29–30 a three-line sample card PRINTED in the front row: name · role · what they hand you; teal: local authority → who may sign
//   S11_31    bridge: the plan print takes the orange ("the next step is the plan")
// After `to` the station keeps its settled model (plan print, closed house with walls, scaffold, materials, cards); overlays are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx, FONT } = env;
  const { span, block, secBox, cut, printPlane, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), chalkMat = std(PP.ink, 0.7), labelMat = std(PP.label, 0.6);
  const redMat = std(COL.red, 0.7), tealMat = std(COL.teal, 0.7);
  const glassMat = std('#17324F', 0.25, { metalness: 0.15, transparent: true, opacity: 0.9 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.set(1, Math.max(0.001, easeOut(Math.min(1, u))), 1); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };

  // ---------- layout (station-local) ----------
  const HX = 1.2, ZH = -2.9;                                 // house centre
  const PA = { x: -7.2, z: -2.4, w: 3.4, h: 2.5 };           // architect's plan print
  const CARD = [{ x: -7.2, z: -4.6 }, { x: -3.0, z: -4.4 }, { x: 7.6, z: -4.6 }];
  const ROLE = ['ARCHITECT', 'ENGINEER', 'CONTRACTOR'], JOB = ['HOW YOU LIVE', 'WHAT HOLDS IT UP', 'BUILDS THE DRAWINGS'];
  const H3 = (x, y, z) => V(X + HX + x, y, ZH + z);          // house-local → world

  // ---------- role cards (SNAP up): dark glass slab, calm / orange edge, a small block icon ----------
  const cards = CARD.map((c, i) => {
    const g = new THREE.Group(); g.position.set(c.x, 0, c.z); root.add(g);
    g.add(span(-0.75, 0.75, 0, 2.0, -0.035, 0.035, glassMat, 0.02));
    const calm = span(-0.75, 0.75, 2.0, 2.07, -0.045, 0.045, labelMat, 0.01), hot = span(-0.75, 0.75, 2.0, 2.07, -0.045, 0.045, M.orange, 0.01); g.add(calm, hot);
    const ic = new THREE.Group(); ic.position.set(0, 1.2, 0.058); g.add(ic);
    if (i === 0) { [[-0.35, 0.35, 0.31, 0.35], [-0.35, 0.35, -0.35, -0.31], [-0.35, -0.31, -0.35, 0.35], [0.31, 0.35, -0.35, 0.35], [-0.02, 0.02, -0.35, 0.35], [-0.35, -0.02, -0.02, 0.02]]
      .forEach(([x0, x1, y0, y1]) => ic.add(span(x0, x1, y0, y1, -0.015, 0.015, chalkMat, 0.004))); }
    if (i === 1) { ic.add(span(-0.06, 0.06, -0.32, 0.26, -0.015, 0.015, MAT.concrete, 0.006), span(-0.36, 0.36, 0.26, 0.38, -0.015, 0.015, MAT.concrete, 0.006), span(-0.18, 0.18, -0.42, -0.32, -0.015, 0.015, MAT.concrete, 0.006)); }
    if (i === 2) { [[-0.32, -0.02, 0.0], [0.02, 0.32, 0.0], [-0.15, 0.15, 0.15], [-0.32, -0.17, -0.15], [-0.13, 0.17, -0.15]]
      .forEach(([x0, x1, y]) => ic.add(span(x0, x1, y - 0.06, y + 0.06, -0.02, 0.02, MAT.brick, 0.008))); }
    return { g, calm, hot, top: () => V(X + g.position.x, 2.2, c.z) };
  });

  // ---------- the architect's plan, printed flat (PRINT): rooms, light, stairs, front ----------
  const plan = printPlane(PA.w, PA.h, (x, w, h) => {
    const L = w * 0.06, T = h * 0.06, R = w * 0.94, B = h * 0.82, mx = w * 0.5, my = (T + B) / 2;
    x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 6; x.strokeRect(L, T, R - L, B - T); x.lineWidth = 4;
    x.beginPath(); x.moveTo(mx, T); x.lineTo(mx, B); x.moveTo(L, my); x.lineTo(R, my); x.moveTo(w * 0.68, my); x.lineTo(w * 0.68, B); x.stroke();
    x.lineWidth = 2.5; for (let i = 1; i < 7; i++) { const yy = my + ((B - my) * i) / 7; x.beginPath(); x.moveTo(mx, yy); x.lineTo(w * 0.68, yy); x.stroke(); }   // stairs
    x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 7; [[L, h * 0.2, L, h * 0.32], [L, h * 0.56, L, h * 0.7], [w * 0.2, B, w * 0.32, B], [w * 0.78, B, w * 0.88, B], [w * 0.72, T, w * 0.84, T]]
      .forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });                                                  // windows
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `600 ${Math.round(h * 0.062)}px Plex`;
    x.fillText('BED', w * 0.15, h * 0.26); x.fillText('BED', w * 0.62, h * 0.26); x.fillText('LIVING', w * 0.12, h * 0.66); x.fillText('KITCHEN', w * 0.7, h * 0.66);
    x.fillStyle = 'rgba(238,243,250,0.9)'; x.font = `600 ${Math.round(h * 0.07)}px Plex`; x.textAlign = 'center'; x.fillText('FRONT', w * 0.5, h * 0.93);
    x.beginPath(); x.moveTo(w * 0.42, h * 0.905); x.lineTo(w * 0.39, h * 0.905); x.stroke(); x.textAlign = 'left';
  }, { px: 170, y: 0.004 });
  plan.position.set(PA.x, 0.004, PA.z); plan.material.opacity = 0; root.add(plan);
  const PL = (u, v) => V(X + PA.x + (u - 0.5) * PA.w, 0.02, PA.z + (v - 0.5) * PA.h);   // plan canvas (u, v) → world (v = 0 is the back edge)
  const planHot = printPlane(PA.w + 0.16, PA.h + 0.16, (x, w, h) => { x.strokeStyle = 'rgba(239,75,6,1)'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); }, { px: 120, y: 0.005 });
  planHot.position.set(PA.x, 0.005, PA.z); planHot.material.opacity = 0; root.add(planHot);

  // sample documents printed in the front row (cream paper, ink, SAMPLE line)
  const paper = (title, body) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.fillText(title, w * 0.07, h * 0.15);
    body(x, w, h); x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.06)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.94); };
  const apprSheet = printPlane(2.3, 1.55, paper('PLAN APPROVAL DRAWINGS', (x, w, h) => { x.strokeStyle = ink(0.75); x.lineWidth = 3;
    x.strokeRect(w * 0.08, h * 0.25, w * 0.42, h * 0.55); x.beginPath(); x.moveTo(w * 0.29, h * 0.25); x.lineTo(w * 0.29, h * 0.8); x.moveTo(w * 0.08, h * 0.52); x.lineTo(w * 0.5, h * 0.52); x.stroke();
    x.strokeRect(w * 0.58, h * 0.42, w * 0.34, h * 0.38); x.beginPath(); x.moveTo(w * 0.55, h * 0.42); x.lineTo(w * 0.75, h * 0.28); x.lineTo(w * 0.95, h * 0.42); x.stroke();
    x.fillStyle = ink(0.2); x.fillRect(w * 0.58, h * 0.84, w * 0.34, h * 0.025); }), { px: 220, y: 0.004 });
  apprSheet.position.set(PA.x, 0.004, 2.2); apprSheet.material.opacity = 0; root.add(apprSheet);
  const strSheet = printPlane(2.5, 1.6, paper('STRUCTURAL DRAWINGS', (x, w, h) => { x.strokeStyle = ink(0.75); x.lineWidth = 3;
    const gx = [0.12, 0.38, 0.64], gy = [0.3, 0.7]; gx.forEach((u) => gy.forEach((v) => { x.strokeRect(w * (u - 0.04), h * (v - 0.07), w * 0.08, h * 0.14); x.fillStyle = ink(0.8); x.fillRect(w * (u - 0.012), h * (v - 0.02), w * 0.024, h * 0.04); }));
    x.beginPath(); gy.forEach((v) => { x.moveTo(w * 0.12, h * v); x.lineTo(w * 0.64, h * v); }); gx.forEach((u) => { x.moveTo(w * u, h * 0.3); x.lineTo(w * u, h * 0.7); }); x.stroke();
    x.lineWidth = 2; x.strokeRect(w * 0.74, h * 0.28, w * 0.18, h * 0.46); x.setLineDash([6, 5]); x.beginPath(); x.moveTo(w * 0.76, h * 0.34); x.lineTo(w * 0.76, h * 0.7); x.moveTo(w * 0.9, h * 0.34); x.lineTo(w * 0.9, h * 0.7); x.stroke(); x.setLineDash([]);
    x.fillStyle = ink(0.2); x.fillRect(w * 0.74, h * 0.8, w * 0.18, h * 0.025); }), { px: 220, y: 0.004 });
  strSheet.position.set(HX, 0.004, 2.25); strSheet.material.opacity = 0; root.add(strSheet);
  const NC = { x: -2.5, z: 2.95, w: 6.6, h: 2.8 };
  const namesCard = printPlane(NC.w, NC.h, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    const c0 = w * 0.05, c1 = w * 0.31, c2 = w * 0.58; x.fillStyle = ink(0.55); x.font = `600 ${Math.round(h * 0.07)}px Plex`;
    x.fillText('NAME', c0, h * 0.14); x.fillText('ROLE', c1, h * 0.14); x.fillText('WHAT THEY HAND YOU', c2, h * 0.14);
    x.fillStyle = ink(0.35); x.fillRect(c0, h * 0.19, w * 0.9, 3);
    const rows = [['ARCHITECT', '', 'THE PLAN +', 'APPROVAL DRAWINGS'], ['STRUCTURAL', 'ENGINEER', 'STRUCTURAL DRAWINGS +', 'STAGE CHECKS'], ['CONTRACTOR', '', 'THE BUILD,', 'AS DRAWN']];
    rows.forEach(([r, r2, a, b], i) => { const y = h * (0.33 + i * 0.22); x.fillStyle = ink(0.4); x.fillRect(c0, y + h * 0.02, w * 0.22, 3);
      x.fillStyle = ink(0.88); x.font = `600 ${Math.round(h * 0.072)}px Plex`; if (r2) { x.fillText(r, c1, y - h * 0.025); x.fillText(r2, c1, y + h * 0.06); } else x.fillText(r, c1, y); x.font = `500 ${Math.round(h * 0.066)}px Plex`; x.fillText(a, c2, y - h * 0.025); x.fillText(b, c2, y + h * 0.06); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', c0, h * 0.96); }, { px: 170, y: 0.006 });
  namesCard.position.set(NC.x, 0.006, NC.z); namesCard.material.opacity = 0; root.add(namesCard);

  // ---------- the house, built twice and CUT at z = AT: back half stays, front strip (house + ground) lifts away ----------
  const AT = 1.1, SAT = AT - 0.03, CXs = [-1.8, 0, 1.8], CZs = [-1.1, 1.1];
  const Y0 = 0.24, PB0 = 0.45, PB1 = 0.62, RB0 = 1.55, Y1 = 1.75, SL = 1.89;
  function buildHouse(g) {
    const R = { foot: [], cols: [], beams: [], walls: [], fill: [], slab: [] };
    const sb = (arr, a, b, m, c) => { const o = secBox(a, b, m, c); g.add(o); arr.push(o); return o; };
    CXs.forEach((x) => CZs.forEach((z) => { sb(R.foot, [x - 0.3, 0.06, z - 0.3], [x + 0.3, Y0, z + 0.3], MAT.concrete, MAT.concreteCut); sb(R.cols, [x - 0.12, Y0, z - 0.12], [x + 0.12, Y1, z + 0.12], MAT.concrete, MAT.concreteCut); }));
    [[PB0, PB1], [RB0, Y1]].forEach(([y0, y1]) => {
      CZs.forEach((z) => { for (let i = 0; i < 2; i++) sb(R.beams, [CXs[i] + 0.12, y0, z - 0.08], [CXs[i + 1] - 0.12, y1, z + 0.08], MAT.concrete, MAT.concreteCut); });
      CXs.forEach((x) => sb(R.beams, [x - 0.08, y0, -1.1 + 0.12], [x + 0.08, y1, 1.1 - 0.12], MAT.concrete, MAT.concreteCut)); });
    sb(R.fill, [-1.68, PB0, -0.98], [1.68, 0.6, 0.98], MAT.plinthBase, MAT.concreteCut);
    sb(R.slab, [-2.05, Y1, -1.35], [2.05, SL, 1.35], MAT.slab, MAT.slabCut);
    // brick walls between the columns, with window / door openings (pieces around each opening)
    const wall = (along, c0, c1, k, open) => { const box = (a0, a1, y0, y1) => (along === 'x' ? sb(R.walls, [a0, y0, k - 0.06], [a1, y1, k + 0.06], MAT.brick, MAT.brickCut) : sb(R.walls, [k - 0.06, y0, a0], [k + 0.06, y1, a1], MAT.brick, MAT.brickCut));
      if (!open) { box(c0, c1, PB1, RB0); return; } const m = (c0 + c1) / 2, [hw, oy0, oy1] = open;
      box(c0, m - hw, PB1, RB0); box(m + hw, c1, PB1, RB0); if (oy0 > PB1 + 0.01) box(m - hw, m + hw, PB1, oy0); box(m - hw, m + hw, oy1, RB0); };
    wall('x', -1.68, -0.12, 1.1, [0.24, PB1, 1.32]); wall('x', 0.12, 1.68, 1.1, [0.3, 0.95, 1.35]);               // front: door + window
    wall('x', -1.68, -0.12, -1.1, [0.3, 0.95, 1.35]); wall('x', 0.12, 1.68, -1.1, [0.3, 0.95, 1.35]);              // back: windows
    wall('z', -0.98, 0.98, -1.8, [0.3, 0.95, 1.35]); wall('z', -0.98, 0.98, 1.8, [0.3, 0.95, 1.35]);              // sides
    return R;
  }
  const soilBox = (g) => { g.add(secBox([-2.6, 0, -1.9], [2.6, PB0, 1.9], MAT.soilSide, MAT.soilCut), secBox([-2.6, PB0, -1.9], [2.6, PB0 + 0.03, 1.9], MAT.grass || MAT.soilSide, MAT.soilCut)); return g; };
  const back = new THREE.Group(); back.position.set(HX, 0, ZH); root.add(back);
  const hB = new THREE.Group(), sB = soilBox(new THREE.Group()); back.add(hB, sB); const RB = buildHouse(hB);
  cut(hB, { axis: 'z', at: AT, keep: -1 }); cut(sB, { axis: 'z', at: SAT, keep: -1 });
  const front = new THREE.Group(); front.position.set(HX, 0, ZH); root.add(front);
  const hF = new THREE.Group(), sF = soilBox(new THREE.Group()); front.add(hF, sF); const RF = buildHouse(hF);
  cut(hF, { axis: 'z', at: AT, keep: 1 }); cut(sF, { axis: 'z', at: SAT, keep: 1 });
  const live = (R) => { Object.keys(R).forEach((k) => (R[k] = R[k].filter((o) => o.parent))); return R; }; live(RB); live(RF);
  const fMats = []; front.traverse((o) => { if (!o.isMesh) return; const cl = (m) => { const c = m.clone(); c.transparent = true; fMats.push(c); return c; }; o.material = Array.isArray(o.material) ? o.material.map(cl) : cl(o.material); });
  const allCols = [...RB.cols, ...RF.cols]; allCols.forEach((o) => (o.userData.m0 = o.material));
  [...RB.walls, ...RF.walls].forEach((o) => (o.userData.cy = o.position.y)); allCols.forEach((o) => (o.userData.cy = o.position.y));
  // steel inside the frame, shown on the cut face (thin bars just proud of the section, never coplanar)
  const steelG = new THREE.Group(); steelG.position.set(HX, 0, ZH); root.add(steelG); const zs = AT + 0.009;
  const bar = (x0, x1, y0, y1) => { const m = span(x0, x1, y0, y1, zs - 0.006, zs + 0.006, steelMat, 0.003); m.castShadow = false; steelG.add(m); return m; };
  CXs.forEach((x) => { bar(x - 0.085, x - 0.065, 0.1, Y1 + 0.08); bar(x + 0.065, x + 0.085, 0.1, Y1 + 0.08); bar(x - 0.25, x + 0.25, 0.09, 0.11); });
  for (let i = 0; i < 2; i++) { const a = CXs[i] + 0.05, b = CXs[i + 1] - 0.05; bar(a, b, PB0 + 0.03, PB0 + 0.05); bar(a, b, PB1 - 0.05, PB1 - 0.03); bar(a, b, RB0 + 0.03, RB0 + 0.05); bar(a, b, Y1 - 0.05, Y1 - 0.03); }
  bar(-1.98, 1.98, Y1 + 0.03, Y1 + 0.05);
  const steelMeshes = steelG.children.slice();
  // ghost house (before the frame exists): translucent volume + chalk edges
  const ghostMat = new THREE.MeshStandardMaterial({ color: PP.ink, roughness: 0.6, transparent: true, opacity: 0.1, depthWrite: false });
  const gBox = new THREE.BoxGeometry(4.1, SL - PB0 - 0.03, 2.7); const ghost = new THREE.Mesh(gBox, ghostMat); ghost.position.set(HX, (SL + PB0 + 0.03) / 2, ZH); root.add(ghost);
  const gEdgeMat = new THREE.LineBasicMaterial({ color: PP.ink, transparent: true, opacity: 0.55 }); const gEdge = new THREE.LineSegments(new THREE.EdgesGeometry(gBox), gEdgeMat); ghost.add(gEdge);

  // ---------- contractor's site: scaffold, materials, wheelbarrow (SNAP) ----------
  const scaf = new THREE.Group(); scaf.position.set(HX, 0, ZH); root.add(scaf);
  [2.3, 2.62].forEach((x) => { [-1.4, -0.47, 0.47, 1.4].forEach((z) => scaf.add(span(x - 0.018, x + 0.018, PB0 + 0.03, 2.18, z - 0.018, z + 0.018, steelMat, 0.006)));
    [0.95, 1.45, 1.95].forEach((y) => scaf.add(span(x - 0.016, x + 0.016, y - 0.016, y + 0.016, -1.42, 1.42, steelMat, 0.005))); });
  [1.45, 1.95].forEach((y) => scaf.add(span(2.27, 2.65, y + 0.016, y + 0.05, -1.38, 1.38, timberMat, 0.008)));
  const bricks = new THREE.Group(); bricks.position.set(6.2, 0, -2.7); root.add(bricks);
  for (let l = 0; l < 4; l++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const rot = l % 2; const b = block(0.26, 0.085, 0.125, MAT.brick, { r: 0.008 });
    if (rot) { b.rotation.y = Math.PI / 2; b.position.set(-0.14 + j * 0.28, 0.045 + l * 0.09, -0.27 + i * 0.27); } else b.position.set(-0.14 + j * 0.28, 0.045 + l * 0.09, -0.27 + i * 0.27); bricks.add(b); }
  const bagMat = std('#D9D2C3', 0.95); const bags = new THREE.Group(); bags.position.set(7.4, 0, -2.5); root.add(bags);
  [[0, 0, 0], [0.48, 0, 0.05], [0.24, 1, 0.02]].forEach(([x, l, z]) => bags.add(block(0.44, 0.13, 0.3, bagMat, { r: 0.05, at: V(x, 0.065 + l * 0.135, z) })));
  const barrow = new THREE.Group(); root.add(barrow); { const bm = std('#6F7C86', 0.6, { metalness: 0.2 });
    barrow.add(block(0.52, 0.16, 0.38, bm, { r: 0.03, at: V(0, 0.3, 0) }));
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20), std('#2A2F36', 0.8)); wh.rotation.x = Math.PI / 2; wh.position.set(0.34, 0.1, 0); wh.castShadow = true; barrow.add(wh);
    [-0.13, 0.13].forEach((z) => { barrow.add(span(-0.62, 0.3, 0.22, 0.25, z - 0.015, z + 0.015, timberMat, 0.006), span(-0.2, -0.17, 0, 0.23, z - 0.015, z + 0.015, steelMat, 0.004)); }); }
  const BW = { x0: 5.6, x1: 4.75, z: -0.85 };

  // ---------- timing ----------
  const tCard = [at('S11_2', 'architect'), at('S11_2', 'engineer'), at('S11_2', 'contractor')];
  const tF = { foot: at('S11_13', 'footings'), cols: at('S11_13', 'columns'), beams: at('S11_13', 'beams'), slab: at('S11_13', 'slab') };
  const tCut = at('S11_12', 'holds'), tClose = at('S11_17'), tWalls = at('S11_18', 'builds');
  const tSteel = at('S11_14', 'steel'), tMis = at('S11_25', 'skipping'), tFix = at('S11_28', 'own');

  function update(t) {
    root.visible = t >= from;
    if (!root.visible) return;
    // cards rise in turn; edge orange while its role is the idea; engineer card sinks in the mistake and returns on the fix
    const hotWin = [[tCard[0], tCard[1]], [tCard[1], tCard[2]], [tCard[2], at('S11_3')]];
    const own = [[at('S11_6'), at('S11_8')], [at('S11_11'), at('S11_13')], [at('S11_17'), at('S11_19')]];
    cards.forEach((c, i) => { let u = prog(t, tCard[i] - 0.1, 0.6);
      if (i === 1) u *= 1 - ease(prog(t, tMis, 0.7)) * (1 - ease(prog(t, tFix - 0.2, 0.7)));
      grow(c.g, u); const hot = (t >= hotWin[i][0] && t < hotWin[i][1]) || (t >= own[i][0] && t < own[i][1]); c.hot.visible = hot; c.calm.visible = !hot;
      if (i === 0) { const s = ease(prog(t, at('S11_22', 'firm'), 0.9)) * (1 - ease(prog(t, at('S11_25'), 0.9))); c.g.position.x = lerp(CARD[0].x, -4.75, s); } });
    // architect: plan prints on "plan", approval drawings on "drawings"; the plan takes the orange in the bridge
    op(plan, ease(prog(t, at('S11_7', 'plan') - 0.2, 0.8)));
    op(planHot, vis(t, at('S11_31', 'plan'), 1e9, 0.4) * (1 - ease(prog(t, to - 0.6, 0.5))));
    op(apprSheet, Math.max(vis(t, at('S11_9', 'drawings') - 0.2, at('S11_11') + 0.8, 0.6, 0.6), vis(t, at('S11_22'), at('S11_29'), 0.6, 0.6)));
    op(strSheet, Math.max(vis(t, at('S11_14', 'structural') - 0.2, at('S11_17') + 0.6, 0.6, 0.6), vis(t, at('S11_22'), at('S11_29'), 0.6, 0.6)));
    op(namesCard, vis(t, at('S11_29') + 0.3, at('S11_31') + 0.4, 0.8, 0.7));   // printed as the camera arrives (was blank until "names")
    // ghost: dims as the engineer talks, gone once the slab lands
    { const g = (1 - 0.5 * ease(prog(t, at('S11_12'), 0.6))) * (1 - ease(prog(t, tF.slab, 0.6))); ghost.visible = g > 0.01; ghostMat.opacity = 0.1 * g; gEdgeMat.opacity = 0.55 * g; }
    // CUT: front strip lifts away on "holds", returns when the contractor builds
    const L = ease(prog(t, tCut, 1.1)) * (1 - ease(prog(t, tClose, 1.0)));
    front.position.set(HX, 1.4 * L, ZH + 0.7 * L); front.visible = L < 0.985; fMats.forEach((m) => (m.opacity = 1 - L));
    // frame in order: footings, columns, beams, slab (both halves)
    [RB, RF].forEach((R) => {
      R.foot.forEach((o, i) => pop(o, t, tF.foot + i * 0.05, 0.45, 0.5));
      R.cols.forEach((o, i) => { const u = easeOut(Math.min(1, Math.max(0, prog(t, tF.cols + i * 0.05, 0.55)))); o.visible = u > 0.001; const s = Math.max(0.001, u); o.scale.set(1, s, 1); o.position.y = Y0 + (o.userData.cy - Y0) * s; });
      R.beams.forEach((o, i) => pop(o, t, tF.beams + (i % 5) * 0.06, 0.45, 0.5)); R.fill.forEach((o) => pop(o, t, tF.beams + 0.3, 0.45, 0.4));
      R.slab.forEach((o) => pop(o, t, tF.slab, 0.55, 0.8));
      R.walls.forEach((o) => { const u = easeOut(Math.min(1, Math.max(0, prog(t, tWalls, 1.0)))); o.visible = u > 0.001; const s = Math.max(0.001, u); o.scale.set(1, s, 1); o.position.y = PB1 + (o.userData.cy - PB1) * s; }); });
    // columns: red in the mistake, teal on the fix, back to concrete
    { const red = t >= tMis + 0.3 && t < tFix, teal = t >= tFix && t < at('S11_29'); allCols.forEach((o) => (o.material = red ? redMat : teal ? tealMat : o.userData.m0)); }
    // steel inside (only while the section is open); orange on "steel" until the stage-check line
    { const a = prog(t, tSteel - 0.1, 0.4); steelG.visible = a > 0 && L > 0.3; const m = t < at('S11_15') ? M.orange : steelMat; steelMeshes.forEach((o) => { o.material = m; o.scale.setScalar(1); }); }
    // contractor's site
    pop(scaf, t, at('S11_19', 'labour'), 0.6, 0.9);
    bricks.children.forEach((b, i) => { b.visible = t >= at('S11_19', 'materials') + i * 0.02; });
    pop(bags, t, at('S11_19', 'materials') + 0.3, 0.5, 0.6);
    { const u = ease(prog(t, at('S11_19', 'daily'), 1.6)); barrow.visible = t >= at('S11_19', 'daily') - 0.3; barrow.position.set(lerp(BW.x0, BW.x1, u), 0, BW.z); barrow.rotation.y = Math.PI; }
  }

  // ---------- 2D: manual callouts (24 px), chips, orange cue lines ----------
  const F24 = `600 24px ${FONT.mono}`;
  function call(p, to2, s, o = {}, a = 1) {
    if (a <= 0.002) return; const q = Array.isArray(p) ? p : env.proj(p); const e = Array.isArray(to2) ? to2 : [q[0] + (to2.dx || 0), q[1] + (to2.dy || 0)];
    const dir = o.side ?? (e[0] >= q[0] ? 1 : -1), c = o.color || COL.chalk;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 8 * (1 - a)); ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(e[0] + dir * 30, e[1]); ctx.stroke();
    ctx.beginPath(); ctx.arc(q[0], q[1], 5.5, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(9,26,47,0.9)'; ctx.lineWidth = 1.5; ctx.stroke();
    let tx = e[0] + dir * 40;
    if (o.num != null) { const cx = tx + dir * 18; ctx.beginPath(); ctx.arc(cx, e[1], 18, 0, 7); ctx.fillStyle = o.hot ? COL.orange : 'rgba(9,26,47,0.9)'; ctx.fill(); ctx.strokeStyle = o.hot ? COL.orange : c; ctx.lineWidth = 2; ctx.stroke();
      env.txt(String(o.num), cx, e[1] + 1, { f: `600 22px ${FONT.mono}`, color: o.hot ? '#FFFFFF' : c, align: 'center', base: 'middle' }); tx += dir * 46; }
    env.txt(s, tx, e[1] + 1, { f: F24, color: c, align: dir > 0 ? 'left' : 'right', base: 'middle', spacing: 2, shadow: 8 });
    ctx.restore();
  }
  const cueLine = (a3, b3, k, alpha, color = COL.orange) => { if (alpha <= 0.002 || k <= 0) return; const p = env.proj(a3), q = env.proj(b3);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(lerp(p[0], q[0], k), lerp(p[1], q[1], k)); ctx.stroke(); ctx.setLineDash([]);
    if (k > 0.97) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, 7); ctx.fill(); } ctx.restore(); };
  const chip = (s, x, y, o = {}) => env.chip(s, x, y, Object.assign({ size: 24, align: 'center' }, o));

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    // role chips: all three while introduced (S11_2–S11_5), then each during its own beat
    const roleA = (i) => Math.max(vis(t, tCard[i] + 0.3, at('S11_6'), 0.3, 0.4), vis(t, [at('S11_6'), at('S11_11'), at('S11_17')][i], [at('S11_11'), at('S11_17'), at('S11_22')][i], 0.4, 0.4));
    cards.forEach((c, i) => { const a = roleA(i); if (a <= 0.002) return; const q = env.proj(c.top()); if (q[0] < 780 || q[0] > 1800 || q[1] < 230) return; chip(ROLE[i], q[0], q[1] - 28, { a });
      const ja = Math.max(vis(t, at('S11_4', 'different') + i * 0.15, at('S11_6'), 0.3, 0.4), vis(t, [at('S11_10'), at('S11_16'), at('S11_18')][i], [at('S11_11'), at('S11_17'), at('S11_22')][i], 0.3, 0.4));
      chip(JOB[i], q[0], q[1] - (i === 1 ? 144 : 88), { a: ja * a, kind: 'chalk' }); });
    // gaps: red crosses between the cards (mixing roles up = the mistake)
    { const a = vis(t, at('S11_5', 'gaps'), at('S11_6'), 0.3, 0.4); if (a > 0) { for (let i = 0; i < 2; i++) { const m = c3mid(i); const q = env.proj(m); env.cross(q[0], q[1], 16, a, COL.red, 4); }
      const q = env.proj(c3mid(0)); chip('ROLES MIXED UP', q[0], q[1] + 60, { a, kind: 'red' }); } }
    // architect: orange cue line card → plan; plan callouts on their words; approval drawings; "how you live"
    cueLine(cards[0].top(), PL(0.5, 0.45), ease(prog(t, at('S11_7', 'plan'), 0.7)), vis(t, at('S11_7'), at('S11_8'), 0.2, 0.4));
    [['rooms', 'ROOMS', PL(0.25, 0.3), { dx: -90, dy: -150 }], ['light', 'LIGHT', PL(0.06, 0.62), { dx: -120, dy: -40 }], ['stairs', 'STAIRS', PL(0.59, 0.7), { dx: 160, dy: -170 }], ['front', 'FRONT', PL(0.5, 0.86), { dx: 150, dy: 40 }]]
      .forEach(([w, s, p, d]) => call(p, d, s, { side: d.dx < 0 ? -1 : 1 }, vis(t, at('S11_8', w) + 0.1, at('S11_9'), 0.3, 0.4)));
    call(V(X + PA.x + 0.6, 0.02, 2.2 - 0.3), { dx: 150, dy: -120 }, 'APPROVAL DRAWINGS', { side: 1 }, vis(t, at('S11_9', 'approval') + 0.1, at('S11_11'), 0.3, 0.4));
    // engineer: cue line card → frame; numbered manual callouts (current one orange); steel; structural drawings; teal stage check
    cueLine(cards[1].top(), H3(-1.8, 1.2, AT), ease(prog(t, at('S11_12', 'holds'), 0.7)), vis(t, at('S11_12'), tF.foot, 0.2, 0.4));
    const nb = [[tF.foot, 'FOOTINGS', H3(-1.8, 0.15, AT + 0.02)], [tF.cols, 'COLUMNS', H3(-1.8, 1.05, AT + 0.02)], [tF.beams, 'BEAMS', H3(-0.9, 1.65, AT + 0.02)], [tF.slab, 'SLAB', H3(0.9, 1.82, AT + 0.02)]];
    nb.forEach(([t0, s, p], i) => { const a = vis(t, t0 + 0.25, at('S11_14', 'steel'), 0.3, 0.4); const hot = t >= t0 && (i === 3 ? t < at('S11_14') : t < nb[i + 1][0]);
      call(p, [1520, 330 + i * 66], s, { side: 1, num: i + 1, hot }, a); });
    call(H3(0.0, 1.0, AT + 0.02), [1520, 330], 'STEEL INSIDE', { side: 1 }, vis(t, tSteel + 0.2, at('S11_15'), 0.3, 0.4));
    call(H3(-0.0, 0.62, AT + 0.02), [1520, 396], 'SIZES', { side: 1 }, vis(t, at('S11_14', 'sizes') + 0.2, at('S11_15'), 0.3, 0.4));
    call(V(X + HX + 0.7, 0.02, 2.25 - 0.3), { dx: 160, dy: -110 }, 'STRUCTURAL DRAWINGS', { side: 1 }, vis(t, at('S11_14', 'structural') + 0.3, at('S11_15') + 0.5, 0.3, 0.4));
    { const t0 = at('S11_15', 'check'), a = vis(t, t0, at('S11_17'), 0.3, 0.4); if (a > 0) { const q = env.proj(H3(0, 0.16, AT + 0.02)); env.ring(q, t, t0, COL.teal, 10, 70); env.tick(q[0], q[1] - 34, 20, ease(prog(t, t0, 0.45)) * a, COL.teal, 5);
      call(q, [1500, 360], 'STAGE CHECK', { side: 1, color: COL.teal }, a * ease(prog(t, t0 + 0.2, 0.3))); call(q, [1500, 424], 'BEFORE THE CONCRETE', { side: 1, color: COL.teal }, vis(t, at('S11_15', 'concrete'), at('S11_17'), 0.3, 0.4)); } }
    call(H3(1.8, 1.3, AT + 0.02), [1520, 300], 'KEEPS IT STANDING', { side: 1 }, vis(t, at('S11_16', 'standing'), at('S11_17'), 0.3, 0.3));
    // contractor: cue line card → scaffold; labour / materials / daily work; follows the drawings (teal) vs memory (red)
    cueLine(cards[2].top(), H3(2.46, 1.7, 0), ease(prog(t, at('S11_18', 'builds'), 0.7)), vis(t, at('S11_18'), at('S11_19'), 0.2, 0.4));
    [['labour', 'LABOUR', H3(2.46, 1.5, 1.4), { dx: -40, dy: -170 }], ['materials', 'MATERIALS', V(X + 6.3, 0.4, -2.7), { dx: 40, dy: -150 }], ['daily', 'DAILY WORK', V(X + BW.x1, 0.4, BW.z), { dx: 70, dy: 70 }]]
      .forEach(([w, s, p, d]) => call(p, d, s, { side: d.dx < 0 ? -1 : 1 }, vis(t, at('S11_19', w) + 0.15, at('S11_20'), 0.3, 0.4)));
    { const a = vis(t, at('S11_20', 'follows'), at('S11_22'), 0.3, 0.4); if (a > 0) { const q = env.proj(H3(0.9, 1.1, AT + 0.08)); env.tick(q[0], q[1], 20, ease(prog(t, at('S11_20', 'follows'), 0.45)) * a, COL.teal, 5); call(q, [1480, 330], 'FOLLOWS THE DRAWINGS', { side: 1, color: COL.teal }, a); } }
    { const a = vis(t, at('S11_21', 'memory'), at('S11_22'), 0.25, 0.4); if (a > 0) { const q = env.proj(H3(-0.9, 1.1, AT + 0.08)); env.cross(q[0], q[1], 16, a, COL.red, 4); call(q, [1480, 400], 'BUILDS FROM MEMORY', { side: 1, color: COL.red }, a); } }
    // one firm, two jobs; whose name? (orange: the name on each drawing)
    { const a = vis(t, at('S11_22', 'firm') + 0.6, at('S11_23') + 0.6, 0.3, 0.4); if (a > 0) { const p = env.proj(V(X - 3.9, 2.2, -4.5)); chip('ONE FIRM · TWO JOBS', p[0], p[1] - 40, { a }); } }
    { const a = vis(t, at('S11_24', 'name'), at('S11_25'), 0.3, 0.4); if (a > 0) [PL(0.5, 0.5), V(X + PA.x, 0.02, 2.2), V(X + HX, 0.02, 2.25)].forEach((p) => { const q = env.proj(p); if (q[1] > 860) return; chip('WHOSE NAME?', q[0], q[1] - 20, { a, kind: 'orange' }); }); }
    { const a = vis(t, at('S11_24'), at('S11_25'), 0.3, 0.4); if (a > 0) { const p = env.proj(V(X + 6.8, 2.2, -2.6)); chip('WHO IS RESPONSIBLE?', p[0], p[1] - 30, { a }); } }
    // mistake: "I've built many houses, no drawing needed" (red), columns red; your plot / soil / plan are new; fix (teal)
    { const a = vis(t, tMis, at('S11_26') + 0.4, 0.3, 0.4); if (a > 0) { const q = env.proj(H3(-1.2, SL + 0.3, 0)); chip('“I’VE BUILT MANY HOUSES”', q[0], q[1] - 90, { a, kind: 'red' });
      chip('“NO DRAWING NEEDED”', q[0], q[1] - 40, { a: a * ease(prog(t, at('S11_25', 'drawing'), 0.35)), kind: 'red' }); const p = env.proj(H3(-1.8, 1.0, AT + 0.15)); env.cross(p[0], p[1], 18, a, COL.red, 5); } }
    { const a = vis(t, at('S11_26'), at('S11_27'), 0.3, 0.3); chip('EXPERIENCE IS VALUABLE', 1300, 250, { a }); }
    [['plot', 'YOUR PLOT', H3(-2.3, 0.5, 1.2), { dx: -60, dy: -160 }], ['soil', 'YOUR SOIL', H3(1.6, 0.25, 1.92), { dx: 120, dy: 60 }], ['plan', 'YOUR PLAN', PL(0.5, 0.5), { dx: -40, dy: -150 }]]
      .forEach(([w, s, p, d]) => call(p, d, s, { side: d.dx < 0 ? -1 : 1 }, vis(t, at('S11_27', w) + 0.1, tFix, 0.3, 0.4)));
    { const a = vis(t, tFix, at('S11_29'), 0.3, 0.4); if (a > 0) { const q = env.proj(H3(1.8, 1.1, 1.3)); env.ring(q, t, tFix, COL.teal, 10, 70); env.tick(q[0], q[1] - 30, 20, ease(prog(t, tFix, 0.45)) * a, COL.teal, 5);
      call(q, [1300, 236], 'ITS OWN STRUCTURAL DESIGN', { side: -1, color: COL.teal }, a); } }
    // three names (printed card) + who may sign (teal: local authority)
    { const a = vis(t, at('S11_29', 'hand'), at('S11_30', 'local'), 0.3, 0.3); if (a > 0) { const q = env.proj(V(X + NC.x + NC.w * 0.2, 0.02, NC.z - NC.h / 2)); chip('BEFORE YOU SIGN', q[0], q[1] - 40, { a }); } }
    { const a = vis(t, at('S11_30', 'local'), at('S11_31') + 0.4, 0.3, 0.4); if (a > 0) { chip('WHO MAY SIGN APPROVAL DRAWINGS?', 1240, 300, { a, kind: 'teal' }); chip('→ ASK YOUR LOCAL AUTHORITY', 1240, 360, { a: a * ease(prog(t, at('S11_30', 'local') + 0.3, 0.35)), kind: 'teal' }); } }
    // bridge: the plan is next
    { const a = vis(t, at('S11_31', 'plan') + 0.2, to + 0.3, 0.3, 0.4); call(PL(0.5, 0.0), { dx: 140, dy: -110 }, 'NEXT: THE PLAN', { side: 1, color: COL.orange }, a); }
  }
  const c3mid = (i) => { const a = cards[i].g.position, b = cards[i + 1].g.position; return V(X + (a.x + b.x) / 2, 1.0, (a.z + b.z) / 2); };

  const n = env.n;
  return {
    from, to, update, draw,
    verbs: ['CUT', 'SNAP', 'PRINT'],
    keys: [
      K(from, n, { dx: 0.2, fy: 0.8, fz: -2.4, yaw: -22, pitch: 30, dist: 36, tx: 1200, ty: 580 }),
      K(at('S11_2'), n, { dx: 0.2, fy: 0.8, fz: -2.6, yaw: -22, pitch: 29, dist: 33.5, tx: 1200, ty: 580 }),
      K(at('S11_5'), n, { dx: 0.0, fy: 0.8, fz: -2.6, yaw: -22, pitch: 29, dist: 32, tx: 1200, ty: 590 }),
      K(at('S11_6'), n, { dx: PA.x + 0.2, fy: 0.6, fz: -2.8, yaw: -22, pitch: 34, dist: 19.5, tx: 1180, ty: 590 }),
      K(at('S11_8', 'rooms'), n, { dx: PA.x + 0.2, fy: 0.2, fz: -2.4, yaw: -18, pitch: 44, dist: 17, tx: 1180, ty: 600 }),
      K(at('S11_9', 'drawings'), n, { dx: PA.x + 0.3, fy: 0.1, fz: -0.4, yaw: -18, pitch: 44, dist: 20, tx: 1180, ty: 580 }),
      K(at('S11_10'), n, { dx: PA.x + 0.3, fy: 0.3, fz: -1.4, yaw: -20, pitch: 38, dist: 20.5, tx: 1180, ty: 590 }),
      K(at('S11_11'), n, { dx: HX - 0.6, fy: 0.9, fz: ZH + 0.4, yaw: -24, pitch: 27, dist: 20, tx: 1170, ty: 600 }),
      K(tCut, n, { dx: HX, fy: 0.9, fz: ZH + 0.9, yaw: -20, pitch: 22, dist: 16, tx: 1120, ty: 600 }),
      K(at('S11_14', 'structural'), n, { dx: HX, fy: 0.5, fz: -0.9, yaw: -18, pitch: 33, dist: 19, tx: 1150, ty: 600 }),
      K(at('S11_15'), n, { dx: HX, fy: 0.8, fz: ZH + 0.9, yaw: -20, pitch: 23, dist: 15.5, tx: 1120, ty: 610 }),
      K(at('S11_17'), n, { dx: 4.4, fy: 0.8, fz: -2.6, yaw: -24, pitch: 27, dist: 21.5, tx: 1180, ty: 600 }),
      K(at('S11_20'), n, { dx: 3.4, fy: 0.9, fz: -2.6, yaw: -22, pitch: 26, dist: 20, tx: 1160, ty: 600 }),
      K(at('S11_22'), n, { dx: 0.0, fy: 0.8, fz: -2.2, yaw: -20, pitch: 33, dist: 34, tx: 1200, ty: 600 }),
      K(at('S11_24') + 1.0, n, { dx: -0.4, fy: 0.6, fz: -1.4, yaw: -18, pitch: 36, dist: 33, tx: 1200, ty: 600 }),
      K(at('S11_25'), n, { dx: HX - 0.5, fy: 0.9, fz: ZH + 0.5, yaw: -24, pitch: 25, dist: 19.5, tx: 1170, ty: 610 }),
      K(at('S11_27'), n, { dx: -2.6, fy: 0.6, fz: -2.6, yaw: -21, pitch: 32, dist: 28, tx: 1190, ty: 610 }),
      K(at('S11_28'), n, { dx: HX - 0.3, fy: 0.9, fz: ZH + 0.5, yaw: -23, pitch: 25, dist: 18.5, tx: 1170, ty: 610 }),
      K(at('S11_29') - 0.5, n, { dx: HX - 0.3, fy: 0.9, fz: ZH + 0.5, yaw: -23, pitch: 25, dist: 18.2, tx: 1170, ty: 610 }),
      K(at('S11_29') + 1.1, n, { dx: NC.x + 0.4, fy: 0.0, fz: NC.z - 0.1, yaw: -12, pitch: 63, dist: 14.6, tx: 1230, ty: 560 }),
      K(at('S11_31') - 0.5, n, { dx: NC.x + 0.4, fy: 0.0, fz: NC.z - 0.1, yaw: -12, pitch: 62, dist: 14.2, tx: 1230, ty: 570 }),
      K(at('S11_31') + 1.1, n, { dx: PA.x + 0.3, fy: 0.2, fz: -2.4, yaw: -19, pitch: 44, dist: 18.5, tx: 1180, ty: 600 }),
      K(Math.max(at('S11_31') + 2.6, tl.end('S11_31') + 0.2), n, { dx: PA.x + 0.3, fy: 0.2, fz: -2.4, yaw: -19, pitch: 43, dist: 18, tx: 1180, ty: 600 }),
    ],
    heads: [
      [from, 'Three people, three *jobs*.', 'The architect, the structural engineer, and the contractor.'],
      [at('S11_3'), 'Similar titles, different *jobs*.'],
      [at('S11_5'), 'Mix them up, things *slip*.', 'Things slip through the gaps.'],
      [at('S11_6'), 'The architect: how you *live*.', 'Rooms, light, stairs, and how the front looks.'],
      [at('S11_9'), 'Drawings for plan *approval*.', 'Usually prepared by the architect.'],
      [at('S11_11'), 'The engineer: what *holds* it.', 'Footings, columns, beams and the slab.'],
      [at('S11_14'), 'Sizes and *steel*, on paper.', 'Written on the structural drawings.'],
      [at('S11_15'), 'Checked before the *concrete*.', 'Key stages, checked on site by the engineer.'],
      [at('S11_17'), 'The contractor *builds* the drawings.', 'Labour, materials, and the daily work on site.'],
      [at('S11_20'), 'Drawings, not *memory*.', 'A good contractor follows the drawings.'],
      [at('S11_22'), 'One firm, two *jobs*?', 'Ask who is responsible for each part.'],
      [at('S11_24'), 'Whose *name* is on it?', 'Whose name goes on each drawing?'],
      [at('S11_25'), 'The common *mistake*.', '“I’ve built many houses, no drawing needed.”'],
      [at('S11_27'), 'Your plot is *new*.', 'Your plot, your soil and your plan are new.'],
      [at('S11_28'), 'Its own structural *design*.', 'Every house deserves one.'],
      [at('S11_29'), 'Three names, three *handovers*.', 'Write down who hands you what, before you sign.'],
      [at('S11_30'), 'Who may *sign*?', 'Check with your local authority who signs the approval drawings.'],
      [at('S11_31'), 'Next: the *plan*.', 'Rooms, light, and Vaastu.'],
    ],
    figs: [
      [from, 'Three roles around one plot · not to scale'],
      [at('S11_6'), 'The architect’s plan · sample · not to scale'],
      [at('S11_11'), 'Section through the frame: footings, columns, beams, slab · not to scale'],
      [at('S11_17'), 'On site: labour, materials, daily work · not to scale'],
      [at('S11_22'), 'Who is responsible for each part'],
      [at('S11_25'), 'The common mistake: no structural design'],
      [at('S11_29'), 'Name · role · what they hand you · sample'],
    ],
    notes: [
      [at('S11_9'), at('S11_11') + 0.5, '[APPROVAL DRAWINGS · CONFIRM WITH YOUR LOCAL AUTHORITY]'],
      [at('S11_15'), at('S11_17') + 0.5, '[STAGE CHECKS · CONFIRM WITH YOUR ENGINEER]'],
      [at('S11_22'), at('S11_25'), '[SPLIT OF ROLES · CONFIRM WITH YOUR LOCAL AUTHORITY]'],
      [at('S11_29'), to, '[WHO MAY SIGN · CONFIRM WITH YOUR LOCAL AUTHORITY]'],
    ],
    words: ['architect', 'engineer', 'contractor', 'gaps', 'plan', 'approval', 'steel', 'concrete', 'memory', 'name', 'design', 'sign', 'Vaastu'],
  };
}
