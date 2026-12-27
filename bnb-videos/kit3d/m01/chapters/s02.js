// S02 · Choosing a plot: location, road, shape — lead verb SNAP (low poly + brick toy), support TURN (thin flow lines) + PRINT (compass).
// Script: scripts/M01/part_1.md § S02. Station 02 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S02_1–3   a sand miniature town on a lifted tile snaps together block by block; one empty plot outlined orange ·
//             a house snaps onto it and changes colour ("change almost anything") then lifts away ("except where it stands")
//   S02_4–8   location: pins snap up (school, work, hospital, market, bus) with thin orange distance lines (no numbers) ·
//             "growing or emptying": two houses snap in on the right, one sinks on the left
//   S02_9–10  visit at different times: an orange sun crosses the tile; morning traffic on the road, evening quiet
//   S02_11–17 the land: the plot sinks below the road and its neighbours (red: low land collects water) · rain, water pools ·
//             teal test card "go back after heavy rain", water flow lines · open drain, nala, tank snap in
//   S02_18–23 the road: the road in front lifts; public road (teal tick) vs path across someone else's land (red) · road width
//             (orange dimension, no number) → ask your local authority · water, drainage, power run from the layout gate to the plot
//   S02_24–29 shape (front row): rectangle (orange, rooms snap in), narrow strip, irregular plot (lost space hatched) ·
//             corner plot in the town: light + air arrows from two sides, open-space rules on both roads? [confirm]
//   S02_30–33 direction: printed compass; the road swings around the plot, the orange entrance marker follows; parking, living
//   S02_34    bridge: the chosen plot lifts off the town tile on its own
// After its window the station keeps the settled town (plot lifted); pins, lines, rain, cars, front-row plots and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, tree, printPlane, printText, printLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const sandMat = std('#C9B48C', 0.95), roadMat = std('#2E3846', 0.9), drainMat = std('#1A2430', 0.95), timberMat = std(PP.timber, 0.8);
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.85 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const pinMat = std(PP.label, 0.6);
  const oMat = () => { const m = M.orange.clone(); m.transparent = true; return m; };
  const bMat = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 1 });
  const wMat = () => new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.2, transparent: true, opacity: 1 });
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const W3 = (x, y, z) => V(X + x, y, z);
  // dashed thin tube along a curve (TURN flow line); reveal(g, u, a) shows the first u of it
  const dashTube = (pts, { r = 0.03, mat, dash = 0.2, gap = 0.1, arrow = false }) => {
    const g = new THREE.Group(); const c = new THREE.CatmullRomCurve3(pts); const L = c.getLength();
    for (let s = 0; s < L - 0.02; s += dash + gap) { const a = s / L, b = Math.min(1, (s + dash) / L); const sub = [0, 1, 2, 3].map((k) => c.getPointAt(a + ((b - a) * k) / 3));
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sub), 3, r, 6, false), mat)); }
    if (arrow) { const p = c.getPointAt(1), tg = c.getTangentAt(1); const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 3.2, r * 8, 12), mat); cone.position.copy(p); cone.quaternion.setFromUnitVectors(V(0, 1, 0), tg); g.add(cone); }
    g.userData.curve = c; return g; };
  const reveal = (g, u, a = 1) => { g.visible = u > 0.001 && a > 0.003; if (!g.visible) return; const n = g.children.length;
    g.children.forEach((m, i) => { m.visible = (i + 0.5) / n <= u + 1e-6; }); g.children[0].material.opacity = a; };

  // ---------- the town tile (sand), with a hole where the chosen plot sits ----------
  const TY = 0.3, PX0 = -1.05, PX1 = 1.05, PZ0 = -2.75, PZ1 = -1.35, PCZ = (PZ0 + PZ1) / 2;
  const town = new THREE.Group(); root.add(town);
  const tile = new THREE.Group(); town.add(tile);
  tile.add(span(-7.8, 8.9, 0, TY, -6.5, PZ0, sandMat, 0.02), span(-7.8, 8.9, 0, TY, PZ1, -0.8, sandMat, 0.02),
    span(-7.8, PX0, 0, TY, PZ0, PZ1, sandMat, 0.005), span(PX1, 8.9, 0, TY, PZ0, PZ1, sandMat, 0.005));
  // roads: main road behind the plot row (middle piece lifts in the road beat), two cross roads
  const RZ0 = -3.5, RZ1 = -2.9, RY = TY + 0.035;
  const roads = new THREE.Group(); town.add(roads);
  roads.add(span(-7.8, -1.2, TY, RY, RZ0, RZ1, roadMat, 0.008), span(1.2, 8.9, TY, RY, RZ0, RZ1, roadMat, 0.008));
  [[-3.9, -3.3], [3.3, 3.9]].forEach(([a, b]) => roads.add(span(a, b, TY, RY, -6.5, RZ0, roadMat, 0.008), span(a, b, TY, RY, RZ1, -0.8, roadMat, 0.008)));
  const roadMid = new THREE.Group(); roadMid.add(span(-1.2, 1.2, TY, RY, RZ0, RZ1, roadMat, 0.008)); town.add(roadMid);
  // road width dimension (orange, no number) rides on the lifted road piece
  const dimO = new THREE.Group(), dimC = new THREE.Group();
  [[dimO, PP.orange, 0.04], [dimC, PAL.ink, 0.03]].forEach(([g, c, w]) => { g.add(printLine(0.75, RZ0 + 0.04, 0.75, RZ1 - 0.04, w, c, 0.999, RY + 0.004),
    printLine(0.6, RZ0 + 0.04, 0.9, RZ0 + 0.04, w, c, 0.999, RY + 0.004), printLine(0.6, RZ1 - 0.04, 0.9, RZ1 - 0.04, w, c, 0.999, RY + 0.004)); roadMid.add(g); });
  // centre dashes on the main road
  for (let x = -7.4; x < 8.6; x += 0.7) { if (Math.abs(x - -3.6) < 0.5 || Math.abs(x - 3.6) < 0.5) continue; (Math.abs(x) < 1.1 ? roadMid : roads).add(printLine(x, (RZ0 + RZ1) / 2, x + 0.32, (RZ0 + RZ1) / 2, 0.025, PAL.ink, 0.6, RY + 0.003)); }

  // houses: plain blocks (brick toy, no studs), true material colours
  const BODY = [MAT.brick, MAT.aac, MAT.house, MAT.concrete];
  const R = rng(22);
  const mkHouse = (x0, x1, z0, z1, k, h) => { const g = new THREE.Group(); const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; g.position.set(cx, 0, cz);
    g.add(span(-w / 2, w / 2, TY, TY + 0.07, -d / 2, d / 2, MAT.plinthBase, 0.01));
    const bw = w * (0.62 + R() * 0.18), bd = d * (0.55 + R() * 0.2); const bx = (R() - 0.5) * (w - bw) * 0.6, bz = -(d - bd) * 0.25;
    g.add(span(bx - bw / 2, bx + bw / 2, TY + 0.07, TY + 0.07 + h, bz - bd / 2, bz + bd / 2, BODY[k % 4], 0.015));
    g.add(span(bx - bw / 2 - 0.05, bx + bw / 2 + 0.05, TY + 0.07 + h, TY + 0.07 + h + 0.07, bz - bd / 2 - 0.05, bz + bd / 2 + 0.05, MAT.slab, 0.012));
    if (h > 0.6 && R() > 0.4) g.add(span(bx - bw / 4, bx + bw / 4, TY + 0.14 + h, TY + 0.14 + h + 0.26, bz - bd / 4, bz + bd / 4, BODY[(k + 2) % 4], 0.012));
    town.add(g); return g; };
  const BZ0 = -5.95, BZ1 = -3.75;
  const back = [[-7.5, -5.85], [-5.7, -4.05], [-3.15, -1.7], [-1.55, -0.1], [0.05, 1.5], [1.65, 3.15]].map(([a, b], i) => mkHouse(a, b, BZ0, BZ1, i, 0.45 + R() * 0.5));
  const grow2 = [[4.05, 5.6], [5.75, 7.6]].map(([a, b], i) => mkHouse(a, b, BZ0, BZ1, i + 1, 0.5 + R() * 0.4));   // snap in on "growing"
  const front = [[-5.7, -4.05, 0.42], [-3.1, -1.25, 0.6], [5.75, 7.6, 0.55]].map(([a, b, h], i) => mkHouse(a, b, PZ0, PZ1, i + 2, h));
  const nb = mkHouse(1.25, 3.1, PZ0, -2.05, 3, 0.48);                 // neighbour: house at the back of its cell, open front yard (the path crosses it)
  const houses = [...back, ...front, nb];
  const trees = []; { const r = rng(9); for (let i = 0; i < 9; i++) { const tr = tree(30 + i, 0.55 + r() * 0.3); tr.position.set(lerp(-7.4, 8.4, i / 8) + (r() - 0.5) * 0.3, TY, -6.25 + (r() - 0.5) * 0.1); town.add(tr); trees.push(tr); } }

  // the chosen plot (fills the hole): soil body + grass top, outlines chalk / orange
  const plot = new THREE.Group(); plot.position.set(0, 0, PCZ); root.add(plot);
  const PW = (PX1 - PX0) / 2 - 0.01, PD = (PZ1 - PZ0) / 2 - 0.01, PT = TY + 0.04;
  plot.add(span(-PW, PW, -0.3, PT - 0.03, -PD, PD, MAT.soilSide, 0.01), span(-PW + 0.005, PW - 0.005, PT - 0.03, PT, -PD + 0.005, PD - 0.005, MAT.grass, 0.008));
  const outline = (c, w) => { const g = new THREE.Group(); const a = PW - 0.06, b = PD - 0.06, y = PT + 0.004;
    g.add(printLine(-a, -b, a, -b, w, c, 0.999, y), printLine(a, -b, a, b, w, c, 0.999, y), printLine(a, b, -a, b, w, c, 0.999, y), printLine(-a, b, -a, -b, w, c, 0.999, y)); plot.add(g); return g; };
  const plotC = outline(PAL.ink, 0.035), plotO = outline(PP.orange, 0.06);
  const pool = span(-PW + 0.02, PW - 0.02, PT, PT + 0.14, -PD + 0.02, PD - 0.02, waterMat, 0.01); plot.add(pool);
  // a house that snaps onto the plot and changes (materials), then lifts away
  const ph = new THREE.Group(); plot.add(ph);
  const phBody = span(-0.62, 0.62, PT, PT + 0.75, -0.45, 0.35, MAT.brick, 0.015); ph.add(phBody, span(-0.68, 0.68, PT + 0.75, PT + 0.82, -0.51, 0.41, MAT.slab, 0.012));
  const phMats = [MAT.brick, MAT.aac, MAT.house];

  // corner plot (empty) with its own outlines
  const cpx = 4.825, cpz = PCZ; const corner = new THREE.Group(); corner.position.set(cpx, 0, cpz); town.add(corner);
  corner.add(span(-0.76, 0.76, TY, TY + 0.04, -0.69, 0.69, MAT.grass, 0.008));
  const cOut = (c, w) => { const g = new THREE.Group(); const a = 0.66, b = 0.6, y = TY + 0.044; g.add(printLine(-a, -b, a, -b, w, c, 0.999, y), printLine(a, -b, a, b, w, c, 0.999, y), printLine(a, b, -a, b, w, c, 0.999, y), printLine(-a, b, -a, -b, w, c, 0.999, y)); corner.add(g); return g; };
  const cornC = cOut(PAL.ink, 0.03), cornO = cOut(PP.orange, 0.055);
  const lightA = dashTube([V(cpx, 1.6, RZ0 - 1.2), V(cpx, 1.05, RZ0 + 0.1), V(cpx, 0.62, cpz - 0.25)], { r: 0.035, mat: bMat(COL.chalk), dash: 0.22, gap: 0.12, arrow: true }); town.add(lightA);
  const lightB = dashTube([V(3.6 - 1.3, 1.6, cpz), V(3.6 + 0.1, 1.05, cpz), V(cpx - 0.25, 0.62, cpz)], { r: 0.035, mat: bMat(COL.chalk), dash: 0.22, gap: 0.12, arrow: true }); town.add(lightB);

  // location pins (plain blocks) + orange distance lines from the plot
  const PIN = [['S02_6', 'school', 'SCHOOL', -4.875, -4.85], ['S02_6', 'work', 'WORK', 6.675, -4.85], ['S02_6', 'hospital', 'HOSPITAL', -2.43, -4.85], ['S02_6', 'market', 'MARKET', 0.78, -4.85], ['S02_7', 'bus', 'BUS', -5.4, -3.2]];
  const PH = 1.95;
  const pins = PIN.map(([, , , x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(block(0.06, PH - TY, 0.06, MAT.concrete, { r: 0.01, at: V(0, TY + (PH - TY) / 2, 0) }), block(0.3, 0.3, 0.3, pinMat, { r: 0.04, at: V(0, PH + 0.12, 0) })); root.add(g); return g; });
  const dist = PIN.map(([, , , x, z]) => { const g = dashTube([V(0, PT + 0.1, PCZ), V(x * 0.5, PH + 0.5, (z + PCZ) / 2), V(x, PH + 0.12, z)], { r: 0.028, mat: oMat(), dash: 0.22, gap: 0.12 }); root.add(g); return g; });

  // the sun (orange: "different times") and cars (morning traffic)
  const sun = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 0), M.orange); root.add(sun);
  const cars = []; { const r = rng(4); const cm = [MAT.house, MAT.aac, std(PP.label, 0.6), MAT.concrete]; for (let i = 0; i < 9; i++) { const c = new THREE.Group(); c.add(block(0.34, 0.12, 0.18, cm[i % 4], { r: 0.03, at: V(0, RY + 0.08, 0) }), block(0.18, 0.08, 0.15, cm[(i + 1) % 4], { r: 0.025, at: V(-0.02, RY + 0.18, 0) }));
    c.userData.p = [r(), i % 2 ? -1 : 1, 0.7 + r() * 0.4]; root.add(c); cars.push(c); } }

  // rain + water flowing toward the low plot
  const drops = []; { const r = rng(7); for (let i = 0; i < 44; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(-2.2, 2.2, r()), lerp(-3.6, -0.9, r()), r(), 0.8 + r() * 0.5]; root.add(d); drops.push(d); } }
  const flowA = dashTube([V(-2.6, TY + 0.13, PCZ + 0.2), V(-1.4, TY + 0.06, PCZ + 0.1), V(-0.55, 0.2, PCZ)], { r: 0.03, mat: wMat(), dash: 0.18, gap: 0.1, arrow: true }); root.add(flowA);
  const flowB = dashTube([V(2.6, TY + 0.13, PCZ - 0.15), V(1.4, TY + 0.06, PCZ - 0.1), V(0.55, 0.2, PCZ)], { r: 0.03, mat: wMat(), dash: 0.18, gap: 0.1, arrow: true }); root.add(flowB);
  const flowC = dashTube([V(0.2, RY + 0.04, RZ0 + 0.2), V(0.1, RY + 0.02, RZ1 + 0.1), V(0.05, 0.2, PCZ - 0.25)], { r: 0.03, mat: wMat(), dash: 0.16, gap: 0.1, arrow: true }); root.add(flowC);
  // open drain along the road edge, a nala at the edge of town, a tank
  const drain = new THREE.Group(); drain.add(span(-7.6, 8.7, TY, TY + 0.018, RZ1 + 0.01, RZ1 + 0.13, drainMat, 0.004), printLine(-7.6, RZ1 + 0.07, 8.7, RZ1 + 0.07, 0.055, PP.water, 0.999, TY + 0.022)); drain.position.x = 0; town.add(drain);
  const nalaPts = []; for (let i = 0; i <= 12; i++) { const z = lerp(-6.4, -0.9, i / 12); nalaPts.push(V(8.3 + 0.22 * Math.sin(i * 1.3), TY + 0.03, z)); }
  const nala = dashTube(nalaPts, { r: 0.075, mat: wMat(), dash: 0.5, gap: 0.015 }); town.add(nala);
  const tank = new THREE.Group(); tank.position.set(-6.675, 0, PCZ); tank.add(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.7, 0.1, 9), MAT.concrete)); tank.children[0].position.y = TY + 0.05;
  { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.02, 9), waterMat); w.position.y = TY + 0.11; tank.add(w); } town.add(tank);

  // road beat: red path across the neighbour's yard; services from the layout gate to the plot
  const path = dashTube([V(3.55, TY + 0.06, -1.6), V(2.2, TY + 0.06, -1.55), V(PX1 - 0.1, PT + 0.03, -1.85)], { r: 0.035, mat: bMat(PAL.red), dash: 0.16, gap: 0.1, arrow: true }); root.add(path);
  const gate = new THREE.Group(); gate.position.set(-7.05, 0, 0); gate.add(span(-0.09, 0.09, TY, TY + 0.9, RZ0 - 0.2, RZ0 - 0.02, MAT.concrete, 0.015), span(-0.09, 0.09, TY, TY + 0.9, RZ1 + 0.02, RZ1 + 0.2, MAT.concrete, 0.015), span(-0.1, 0.1, TY + 0.9, TY + 1.0, RZ0 - 0.22, RZ1 + 0.22, MAT.concrete, 0.015)); root.add(gate);
  const SV = [[PP.water, RZ0 + 0.13, -0.3], [PP.soilDark, (RZ0 + RZ1) / 2, 0], [COL.chalk, RZ1 - 0.13, 0.3]];
  const serv = SV.map(([c, z, dx]) => { const g = dashTube([V(-7.05, RY + 0.04, z), V(-3.6, RY + 0.04, z), V(dx - 0.25, RY + 0.04, z), V(dx, RY + 0.04, z + 0.3), V(dx, PT + 0.05, PZ0 + 0.35)], { r: 0.03, mat: bMat(c), dash: 0.45, gap: 0.06, arrow: true }); root.add(g); return g; });

  // ---------- front row: three plot shapes, then the direction study (z ≈ 2.6, in front of the track) ----------
  const FZ = 2.6; const fr = new THREE.Group(); root.add(fr);
  const RX = -1.6, NX = 1.7, IX = 4.6;
  const base = (w, d) => { const g = new THREE.Group(); g.add(span(-w / 2, w / 2, 0, 0.1, -d / 2, d / 2, MAT.soilSide, 0.015), span(-w / 2 + 0.005, w / 2 - 0.005, 0.1, 0.14, -d / 2 + 0.005, d / 2 - 0.005, MAT.grass, 0.01)); return g; };
  const rectOut = (w, d, c, lw) => { const g = new THREE.Group(); const a = w / 2 - 0.05, b = d / 2 - 0.05, y = 0.145; g.add(printLine(-a, -b, a, -b, lw, c, 0.999, y), printLine(a, -b, a, b, lw, c, 0.999, y), printLine(a, b, -a, b, lw, c, 0.999, y), printLine(-a, b, -a, -b, lw, c, 0.999, y)); return g; };
  const rect = base(2.2, 1.5); rect.position.set(RX, 0, FZ); fr.add(rect); const rectC = rectOut(2.2, 1.5, PAL.ink, 0.03), rectO = rectOut(2.2, 1.5, PP.orange, 0.055); rect.add(rectC, rectO);
  const rooms = [[-1.0, -0.05, -0.65, -0.05, MAT.house], [0.05, 1.0, -0.65, -0.05, MAT.aac], [-1.0, -0.4, 0.05, 0.65, MAT.aac], [-0.3, 1.0, 0.05, 0.65, MAT.house]].map(([a, b, c, d, m]) => { const o = span(a, b, 0.14, 0.42, c, d, m, 0.015); rect.add(o); return o; });
  const narrow = base(0.7, 2.4); narrow.position.set(NX, 0, FZ); fr.add(narrow); narrow.add(rectOut(0.7, 2.4, PAL.ink, 0.03));
  const nRooms = [-1.12, -0.38, 0.36].map((z, i) => { const o = span(-0.28, 0.28, 0.14, 0.42, z, z + 0.7, i % 2 ? MAT.aac : MAT.house, 0.015); narrow.add(o); return o; });
  const POLY = [[-1.1, 0.75], [-1.1, -0.4], [-0.3, -0.85], [1.15, -0.85], [0.55, 0.75]];
  const irr = new THREE.Group(); irr.position.set(IX, 0, FZ); fr.add(irr);
  { const sh = new THREE.Shape(POLY.map(([x, z]) => new THREE.Vector2(x, -z))); const mk = (d, m, y) => { const ge = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); ge.rotateX(-Math.PI / 2); const me = new THREE.Mesh(ge, m); me.position.y = y; me.castShadow = me.receiveShadow = true; return me; };
    irr.add(mk(0.1, MAT.soilSide, 0), mk(0.04, MAT.grass, 0.1)); }
  const polyPrint = (fill) => printPlane(2.3, 1.7, (x, w, h) => { const P2 = POLY.map(([px, pz]) => [((px + 1.15) / 2.3) * w, ((pz + 0.85) / 1.7) * h]);
    x.beginPath(); P2.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath();
    if (fill) { x.save(); x.clip(); x.strokeStyle = 'rgba(143,179,218,0.9)'; x.lineWidth = 4; for (let k = -h; k < w; k += 18) { x.beginPath(); x.moveTo(k, h); x.lineTo(k + h, 0); x.stroke(); } x.restore(); }
    else { x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 6; x.stroke(); } }, { px: 160, y: 0.145 });
  const irrHatch = polyPrint(true); irrHatch.position.set(0, 0.145, 0); irrHatch.material.opacity = 0; irr.add(irrHatch);
  const irrOut = polyPrint(false); irrOut.position.set(0, 0.148, 0); irr.add(irrOut);
  const iRooms = [[-1.0, -0.12, -0.25, 0.65, MAT.house], [-0.05, 0.5, -0.25, 0.65, MAT.aac], [-0.22, 0.88, -0.78, -0.32, MAT.house]].map(([a, b, c, d, m]) => { const o = span(a, b, 0.14, 0.42, c, d, m, 0.015); irr.add(o); return o; });
  // direction: printed compass + the road that swings around the rectangle plot, the entrance marker follows
  const compass = printPlane(1.7, 1.7, (x, w, h) => { const c = w / 2, r = w * 0.4; x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 4; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke();
    x.lineWidth = 2; x.beginPath(); x.arc(c, c, r * 0.72, 0, 7); x.stroke();
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; x.fillStyle = i === 0 ? 'rgba(238,243,250,0.95)' : 'rgba(143,179,218,0.8)'; x.beginPath();
      x.moveTo(c + Math.sin(a) * r * 0.95, c - Math.cos(a) * r * 0.95); x.lineTo(c + Math.sin(a + 0.5) * r * 0.16, c - Math.cos(a + 0.5) * r * 0.16); x.lineTo(c + Math.sin(a - 0.5) * r * 0.16, c - Math.cos(a - 0.5) * r * 0.16); x.closePath(); x.fill(); }
    x.fillStyle = 'rgba(238,243,250,0.95)'; x.font = `600 ${Math.round(w * 0.11)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle';
    [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].forEach(([s, dx, dy]) => x.fillText(s, c + dx * w * 0.46, c + dy * w * 0.46)); }, { px: 200, y: 0.004 });
  compass.position.set(NX + 0.3, 0.004, FZ); compass.material.opacity = 0; fr.add(compass);
  const dirG = new THREE.Group(); dirG.position.set(RX, 0, FZ); fr.add(dirG);
  const dRoad = new THREE.Group(); dRoad.add(span(-1.6, 1.6, 0, 0.05, -1.3, -0.88, roadMat, 0.01)); for (let x = -1.4; x < 1.5; x += 0.55) dRoad.add(printLine(x, -1.09, x + 0.25, -1.09, 0.025, PAL.ink, 0.6, 0.054)); dirG.add(dRoad);
  const entr = block(0.36, 0.14, 0.1, M.orange, { r: 0.02, at: V(0.25, 0.21, -0.68) }); const entrCalm = std('#D8C9A4', 0.45, { metalness: 0.3 }); dirG.add(entr);
  const park = new THREE.Group(); park.add(span(-0.98, -0.3, 0.14, 0.17, -0.7, -0.1, MAT.concrete, 0.01), block(0.4, 0.14, 0.24, MAT.aac, { r: 0.04, at: V(-0.64, 0.25, -0.4) })); dirG.add(park);
  const living = span(-0.15, 0.95, 0.14, 0.4, -0.55, 0.15, MAT.house, 0.015); dirG.add(living);

  // ---------- timing ----------
  const tPlot = at('S02_1', 'plot');
  const tBuilt = at('S02_2', 'built'), tChg = [at('S02_2', 'change'), at('S02_2', 'almost'), at('S02_2', 'anything')], tExcept = at('S02_2', 'except');
  const tPins = PIN.map(([id, w]) => at(id, w));
  const tGrow = at('S02_8', 'growing'), tEmpty = at('S02_8', 'emptying');
  const tMorn = at('S02_10', 'morning'), tEve = at('S02_10', 'evening');
  const tLow = at('S02_12', 'lower'), tCollect = at('S02_13', 'collect'), tHeavy = at('S02_15', 'heavy'), tGoes = at('S02_15', 'goes');
  const tDrain = at('S02_17', 'drain'), tNala = at('S02_17', 'nala'), tTank = at('S02_17', 'tank');
  const tRoad = at('S02_18'), tAccess = at('S02_19', 'access'), tPublic = at('S02_20', 'public'), tPath = at('S02_20', 'path'), tWidth = at('S02_21', 'width'), tAuth = at('S02_22', 'authority');
  const tServ = at('S02_23', 'water'), tServEnd = at('S02_23', 'plot'), tGate = at('S02_23', 'gate');
  const tShape = at('S02_24'), tRect = at('S02_25', 'rectangle'), tRoom = at('S02_26', 'room'), tOdd = at('S02_27', 'odd'), tNarrow = at('S02_27', 'narrow'), tCare = at('S02_28', 'careful'), tLose = at('S02_28', 'lose');
  const tCorner = at('S02_29', 'corner'), tRules = at('S02_29', 'rules');
  const tDir = at('S02_30', 'direction'), tSide = at('S02_31', 'side'), tFace = at('S02_31', 'face'), tEntr = at('S02_32', 'entrance'), tPark = at('S02_32', 'parking'), tLiving = at('S02_32', 'living'), tVaastu = at('S02_33', 'vaastu');
  const tBridge = at('S02_34', 'plot'), tFrontOut = at('S02_34');
  // the house pieces snap in from the first frame of the window (staggered), the plot appears last
  const snapOrder = [...houses].map((h, i) => [h, from + 0.25 + i * 0.09]);

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const after = t >= to;
    // tile + houses + trees (stay after the window)
    pop(tile, t, from, 0.5, 0.5); roads.visible = t >= from + 0.2; drain.visible = t >= tDrain;
    snapOrder.forEach(([h, t0]) => pop(h, t, t0, 0.45, 0.9));
    trees.forEach((tr, i) => { const u = easeOut(prog(t, from + 0.5 + i * 0.05, 0.4)); tr.visible = u > 0.01; tr.scale.setScalar(Math.max(0.001, u)); });
    grow2.forEach((h, i) => pop(h, t, tGrow + i * 0.18, 0.5, 0.9));
    { const s = vis(t, tEmpty, at('S02_9') + 0.3, 0.6, 0.6); back[0].scale.set(1, Math.max(0.001, 1 - 0.97 * s), 1); }
    // chosen plot: lowers in the land beat, lifts off in the bridge
    const low = ease(prog(t, tLow - 0.1, 1.0)) * (1 - ease(prog(t, tRoad - 0.5, 0.9)));
    const lift = ease(prog(t, tBridge - 0.2, 1.4));
    plot.visible = t >= from + 0.6; plot.position.y = -0.22 * low + 0.75 * lift;
    { const o = Math.max(vis(t, tPlot - 0.1, at('S02_4') + 0.2, 0.3, 0.4), vis(t, tBridge, to, 0.4, 0.3)); setOp(plotO, o); setOp(plotC, 1 - o); }
    { const f = ease(prog(t, tCollect - 0.2, 1.6)) * (1 - ease(prog(t, tRoad - 1.5, 0.8))); pool.visible = f > 0.01; pool.scale.y = Math.max(0.01, f); pool.position.y = PT + 0.07 * Math.max(0.01, f); }
    // house on the plot: snaps on "built", changes material on change / almost / anything, lifts away on "except"
    { const u = prog(t, tBuilt, 0.5); const away = ease(prog(t, tExcept, 0.9)); ph.visible = u > 0 && away < 0.999;
      if (ph.visible) { snap(ph, Math.min(1, u), { drop: 0.9, settle: 0.02 }); ph.position.y += 1.6 * away; ph.scale.setScalar(Math.max(0.001, 1 - away * 0.6)); }
      let k = 0; tChg.forEach((tc, i) => { if (t >= tc) k = i; }); phBody.material = t < tChg[0] ? phMats[0] : phMats[(k + 1) % 3]; }
    // pins + distance lines (orange: the distances) — gone at "visit at different times"
    const pinOut = at('S02_9') + 0.2;
    pins.forEach((g, i) => { const u = prog(t, tPins[i], 0.5); const o = 1 - ease(prog(t, pinOut, 0.6)); g.visible = u > 0 && o > 0.01 && !after; if (!g.visible) return; snap(g, Math.min(1, u), { drop: 1.2, settle: 0.03 }); g.scale.set(1, Math.max(0.001, o), 1); });
    dist.forEach((g, i) => reveal(g, after ? 0 : ease(prog(t, tPins[i] + 0.15, 0.8)), 1 - ease(prog(t, pinOut - 0.2, 0.5))));
    // sun + cars
    { const a = vis(t, at('S02_9') - 0.1, at('S02_11'), 0.4, 0.6); sun.visible = a > 0.01 && !after; const u = prog(t, at('S02_9'), tl.end('S02_10') + 0.3 - at('S02_9'));
      sun.position.set(lerp(-7.5, 7.8, u), 2.0 + 2.4 * Math.sin(Math.PI * u), -5.4); sun.scale.setScalar(Math.max(0.001, a)); }
    cars.forEach((c, i) => { const [ph0, dir, sp] = c.userData.p; const a = i < 2 ? vis(t, tMorn - 0.3, tl.end('S02_10') + 0.5, 0.4, 0.5) : vis(t, tMorn - 0.3, tEve + 0.2, 0.4, 0.6);
      c.visible = a > 0.02 && !after; if (!c.visible) return; const Lr = 16.0; const s = (((t * sp + ph0 * Lr) % Lr) + Lr) % Lr; const x = dir > 0 ? -7.6 + s : 8.4 - s;
      c.position.set(x, 0, dir > 0 ? RZ0 + 0.15 : RZ1 - 0.15); c.rotation.y = dir > 0 ? 0 : Math.PI; c.scale.set(1, Math.max(0.001, a), 1); });
    // rain (land beat + the heavy-rain test), water flow lines
    { const ra = after ? 0 : Math.max(vis(t, tCollect - 0.5, at('S02_14'), 0.4, 0.6), vis(t, tHeavy, at('S02_16') + 0.3, 0.3, 0.6)); rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, p, sp] = d.userData.p; d.visible = ra > 0.01; if (!d.visible) return; const y = 3.0 - ((((t * sp * 2.4 + p * 3.0) % 3.0) + 3.0) % 3.0); d.position.set(x, y + TY, z); }); }
    { const a = after ? 0 : vis(t, tGoes - 0.2, tRoad - 0.4, 0.3, 0.5); [flowA, flowB, flowC].forEach((g, i) => reveal(g, ease(prog(t, tGoes - 0.2 + i * 0.2, 1.0)), a)); }
    // drain, nala, tank (stay as part of the town)
    { const u = ease(prog(t, tDrain, 0.8)); drain.visible = u > 0.01; drain.scale.set(Math.max(0.001, u), 1, 1); drain.position.x = 0.55 * (1 - Math.max(0.001, u)); }
    reveal(nala, ease(prog(t, tNala, 1.0)), 1);
    pop(tank, t, tTank, 0.5, 0.8);
    // road beat
    { const l = ease(prog(t, tAccess - 0.3, 0.8)) * (1 - ease(prog(t, tServ - 0.9, 0.8))); roadMid.position.y = 0.2 * l;
      const d = vis(t, tWidth - 0.1, tServ - 0.6, 0.4, 0.4); setOp(dimO, t < tAuth + 0.6 ? d : 0); setOp(dimC, t < tAuth + 0.6 ? 0 : d); }
    reveal(path, after ? 0 : ease(prog(t, tPath - 0.1, 0.9)), 1 - ease(prog(t, tWidth - 0.3, 0.5)));
    pop(gate, t, at('S02_23') - 0.1, 0.5, 0.8); gate.visible = gate.visible && t < tShape + 0.5 && !after; gate.scale.set(1, Math.max(0.001, 1 - ease(prog(t, tShape, 0.5))), 1);
    serv.forEach((g, i) => reveal(g, ease(prog(t, tServ + i * 0.35, Math.max(0.8, tServEnd - tServ))), after ? 0 : 1 - ease(prog(t, tShape, 0.6))));
    // corner plot: orange while named, light arrows from two sides
    { const o = vis(t, tCorner - 0.1, tDir, 0.3, 0.4); setOp(cornO, o); setOp(cornC, 1 - o); const a = after ? 0 : vis(t, at('S02_29', 'light') - 0.1, tDir + 0.2, 0.3, 0.5);
      reveal(lightA, ease(prog(t, at('S02_29', 'light') - 0.1, 0.8)), a); reveal(lightB, ease(prog(t, at('S02_29', 'two') - 0.2, 0.8)), a); }
    // front row
    const frOut = ease(prog(t, tFrontOut, 0.8)); const frGone = vis(t, at('S02_29') - 0.4, at('S02_30') - 0.1, 0.5, 0.6) > 0.98; fr.visible = t >= tShape - 0.3 && frOut < 0.999 && !after && !frGone;
    if (fr.visible) {
      const frHide = vis(t, at('S02_29') - 0.4, at('S02_30') - 0.1, 0.5, 0.6); fr.scale.set(1, Math.max(0.001, (1 - frOut) * (1 - frHide)), 1);
      pop(rect, t, tRect - 0.15, 0.5, 0.8); { const o = vis(t, tRect, tOdd, 0.3, 0.4); setOp(rectO, o); setOp(rectC, 1 - o); }
      const rIn = 1 - ease(prog(t, tDir - 0.6, 0.6));
      rooms.forEach((o, i) => { pop(o, t, tRoom + i * 0.16, 0.45, 0.7); o.scale.set(1, Math.max(0.001, rIn), 1); o.visible = o.visible && rIn > 0.01; });
      const sink = 1 - ease(prog(t, at('S02_29') - 0.4, 0.5));
      pop(narrow, t, tNarrow - 0.15, 0.5, 0.8); pop(irr, t, tOdd - 0.1, 0.5, 0.8);
      [narrow, irr].forEach((g) => { g.scale.set(Math.max(0.001, sink), Math.max(0.001, sink), Math.max(0.001, sink)); g.visible = g.visible && sink > 0.01; });
      nRooms.forEach((o, i) => pop(o, t, tNarrow + 0.4 + i * 0.14, 0.45, 0.7));
      iRooms.forEach((o, i) => pop(o, t, tCare + i * 0.16, 0.45, 0.7));
      { const a = vis(t, tLose - 0.1, at('S02_29'), 0.4, 0.4); irrHatch.visible = a > 0.01; irrHatch.material.opacity = a * 0.9; }
      // direction
      { const a = ease(prog(t, tDir - 0.2, 0.6)); compass.visible = a > 0.01; compass.material.opacity = a; }
      const ang = -90 * ease(prog(t, tSide - 0.2, 1.0)) - 90 * ease(prog(t, tFace - 0.3, 1.0));
      dirG.rotation.y = ang * D2R; const rd = ease(prog(t, at('S02_31') - 0.4, 0.6)); dRoad.visible = rd > 0.01; dRoad.scale.set(Math.max(0.001, rd), 1, 1);
      pop(entr, t, tEntr - 0.1, 0.45, 0.7); entr.material = t < tBridge - 0.2 ? M.orange : entrCalm;
      pop(park, t, tPark - 0.05, 0.45, 0.7); pop(living, t, tLiving - 0.05, 0.45, 0.7);
      dirG.visible = t >= at('S02_31') - 0.5;
    }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader;
    const plotTop = () => W3(0, plot.position.y + PT + 0.05, PCZ);
    // the plot (orange idea), where it stands
    L(plotTop(), { dx: -90, dy: 120 }, 'THE PLOT', { side: -1, hot: true, color: COL.orange }, vis(t, tPlot + 0.2, at('S02_2'), 0.3, 0.35));
    { const a = vis(t, tChg[0], tExcept, 0.3, 0.3); if (a > 0) L(W3(0.5, PT + 0.6, PCZ), { dx: 110, dy: -120 }, 'CHANGE ALMOST ANYTHING', { side: 1 }, a); }
    { const a = vis(t, at('S02_2', 'stands') - 0.2, at('S02_4'), 0.3, 0.4); if (a > 0) { env.ring(env.proj(plotTop()), t, at('S02_2', 'stands') - 0.2, COL.orange, 14, 110); L(plotTop(), { dx: 120, dy: 110 }, 'EXCEPT WHERE IT STANDS', { side: 1, color: COL.orange }, a); } }
    // location pins
    PIN.forEach(([, , s, x, z], i) => { const a = vis(t, tPins[i] + 0.35, at('S02_9') + 0.2, 0.3, 0.4); if (a <= 0) return; L(W3(x, PH + 0.3, z), { dx: i === 4 ? -40 : 30, dy: -60 - (i % 2) * 28 }, s, { side: i === 4 || i === 0 ? -1 : 1 }, a); });
    { const a = vis(t, tGrow + 0.3, at('S02_9') + 0.2, 0.3, 0.4); L(W3(5.6, 1.3, BZ0 + 0.3), { dx: 40, dy: -90 }, 'GROWING?', { side: 1 }, a); }
    { const a = vis(t, tEmpty + 0.3, at('S02_9') + 0.2, 0.3, 0.4); L(W3(-6.7, 0.6, BZ0 + 0.3), { dx: -30, dy: -120 }, 'EMPTYING?', { side: -1 }, a); }
    // different times
    { const a = vis(t, tMorn, tEve + 0.1, 0.3, 0.3); env.chip('MORNING · TRAFFIC', 1180, 300, { a, size: 18 }); const b = vis(t, tEve, at('S02_11') + 0.2, 0.3, 0.4); env.chip('EVENING · QUIET', 1180, 300, { a: b, size: 18 }); }
    // the land
    { const a = vis(t, tLow + 0.6, tCollect, 0.3, 0.3); L(W3(-0.4, plot.position.y + PT, PCZ + 0.5), { dx: -60, dy: 110 }, 'LOWER THAN THE ROAD', { side: -1 }, a); }
    { const a = vis(t, tCollect + 0.3, at('S02_14') + 0.4, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(0, plot.position.y + PT + 0.1, PCZ)); L(q, { dx: -80, dy: 120 }, 'LOW LAND COLLECTS WATER', { side: -1, color: COL.red }, a); } }
    { const a = vis(t, at('S02_14', 'test'), at('S02_17'), 0.3, 0.4); env.chip('THE TEST: GO BACK AFTER HEAVY RAIN', 1100, 196, { kind: 'teal', a, size: 18 }); }
    { const a = vis(t, tGoes + 0.2, at('S02_17'), 0.3, 0.4); L(W3(-1.4, TY + 0.1, PCZ + 0.1), { dx: -40, dy: 120 }, 'WHERE DOES THE WATER GO?', { side: -1 }, a); }
    { const a = vis(t, at('S02_16', 'neighbours'), tDrain, 0.3, 0.4); env.chip('ASK THE NEIGHBOURS: DOES THE STREET FLOOD?', 1100, 250, { a, size: 16 }); }
    [[tDrain, 'OPEN DRAIN', W3(-2.0, TY + 0.03, RZ1 + 0.07), { dx: -40, dy: 130 }, -1], [tNala, 'NALA', W3(8.3, TY + 0.05, -3.0), { dx: 40, dy: -110 }, 1], [tTank, 'TANK', W3(-6.675, TY + 0.12, PCZ), { dx: -30, dy: 110 }, -1]]
      .forEach(([t0, s, p, d, side]) => L(p, d, s, { side }, vis(t, t0 + 0.3, tRoad, 0.3, 0.4)));
    // the road
    { const a = vis(t, tAccess + 0.2, tPublic, 0.3, 0.3); L(W3(-0.6, RY + roadMid.position.y, RZ0 + 0.1), { dx: -60, dy: -110 }, 'ACCESS', { side: -1 }, a); }
    { const a = vis(t, tPublic, tWidth, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(-0.5, RY + roadMid.position.y + 0.02, (RZ0 + RZ1) / 2)); env.tick(q[0], q[1] - 30, 20, ease(prog(t, tPublic, 0.45)) * a, COL.teal, 5);
      L(q, { dx: -70, dy: -110 }, 'PUBLIC ROAD', { side: -1, color: COL.teal }, a * ease(prog(t, tPublic + 0.2, 0.3))); } }
    { const a = vis(t, tPath + 0.3, tWidth, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(2.2, TY + 0.08, -1.55)); env.cross(q[0], q[1], 14, a, COL.red, 4);
      L(q, { dx: 80, dy: 110 }, "PATH ACROSS SOMEONE ELSE'S LAND", { side: 1, color: COL.red }, a); } }
    { const a = vis(t, tWidth + 0.2, tAuth - 0.25, 0.3, 0.25); L(W3(0.75, RY + roadMid.position.y, RZ0 + 0.04), { dx: 70, dy: -110 }, 'ROAD WIDTH', { side: 1, color: COL.orange }, a); }
    { const a = vis(t, tAuth + 0.05, tServ - 0.3, 0.3, 0.4); L(W3(0.75, RY + roadMid.position.y, RZ0 + 0.04), { dx: 70, dy: -110 }, 'NOTE IT · ASK YOUR LOCAL AUTHORITY', { side: 1, color: COL.teal }, a); }
    { const a = vis(t, tServ + 0.2, tShape, 0.3, 0.4); if (a > 0) { L(W3(-7.05, TY + 1.0, RZ0 - 0.1), { dx: -20, dy: -100 }, 'LAYOUT GATE', { side: -1 }, vis(t, tGate - 0.2, tShape, 0.3, 0.4));
      ['WATER', 'DRAINAGE', 'POWER'].forEach((s, i) => env.chip(s, 1180 + i * 150, 300, { a: a * ease(prog(t, at('S02_23', s.toLowerCase()) + 0.1, 0.35)), size: 16 }));
      L(W3(0, PT + 0.08, PZ0 + 0.35), { dx: 90, dy: 120 }, 'TO YOUR PLOT?', { side: 1, color: COL.teal }, vis(t, tServEnd, tShape, 0.3, 0.4)); } }
    // shapes
    { const a = vis(t, tRect + 0.3, tOdd, 0.3, 0.4); L(W3(RX - 0.9, 0.45, FZ - 0.6), { dx: -40, dy: -110 }, 'EASY TO PLAN', { side: -1, color: COL.orange }, a); }
    { const a = vis(t, at('S02_26', 'wasted') - 0.2, tOdd, 0.3, 0.4); L(W3(RX + 0.5, 0.45, FZ), { dx: 40, dy: -130 }, 'STRAIGHT WALLS · LITTLE WASTED', { side: 1 }, a); }
    { const a = vis(t, tNarrow + 0.3, at('S02_29'), 0.3, 0.4); L(W3(NX, 0.45, FZ - 1.1), { dx: 30, dy: -110 }, 'NARROW', { side: 1 }, a); }
    { const a = vis(t, at('S02_27', 'corners') - 0.1, at('S02_29'), 0.3, 0.4); L(W3(IX + 1.15, 0.16, FZ - 0.85), { dx: 50, dy: -90 }, 'SHARP CORNER', { side: 1 }, a); }
    { const a = vis(t, tCare + 0.2, tLose, 0.3, 0.3); L(W3(IX, 0.45, FZ + 0.2), { dx: 70, dy: 90 }, 'NEEDS CAREFUL DESIGN', { side: 1 }, a); }
    { const a = vis(t, tLose + 0.2, at('S02_29'), 0.3, 0.4); L(W3(IX - 0.85, 0.16, FZ - 0.35), { dx: -40, dy: 110 }, 'LOST USABLE SPACE', { side: -1 }, a); }
    // corner plot
    { const a = vis(t, tCorner + 0.2, tDir, 0.3, 0.4); L(W3(cpx + 0.5, TY + 0.06, cpz + 0.45), { dx: 70, dy: 100 }, 'CORNER PLOT', { side: 1, color: COL.orange }, a);
      L(W3(cpx, 1.1, RZ0 + 0.1), { dx: 90, dy: 190 }, 'LIGHT + AIR · TWO SIDES', { side: 1 }, vis(t, at('S02_29', 'light') + 0.3, tDir, 0.3, 0.4));
      env.chip('OPEN-SPACE RULES ON BOTH ROADS?', 1180, 300, { a: vis(t, tRules - 0.1, tDir, 0.3, 0.4), size: 17 }); }
    // direction
    { const a = vis(t, tEntr + 0.25, tBridge - 0.2, 0.3, 0.4); if (a > 0) { const p = entr.getWorldPosition(V(0, 0, 0)); L(p, { dx: 90, dy: -150 }, 'ENTRANCE', { side: 1, color: COL.orange }, a); } }
    { const a = vis(t, tPark + 0.25, tBridge - 0.2, 0.3, 0.4); if (a > 0) { const p = park.children[1].getWorldPosition(V(0, 0, 0)); L(p, { dx: 70, dy: -150 }, 'PARKING', { side: 1 }, a); } }
    { const a = vis(t, tLiving + 0.25, tBridge - 0.2, 0.3, 0.4); if (a > 0) { const p = living.getWorldPosition(V(0, 0, 0)).add(V(0, 0.3, 0)); L(p, { dx: -60, dy: -110 }, 'LIVING ROOM', { side: -1 }, a); } }
    { const a = vis(t, tVaastu - 0.1, tBridge - 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(NX + 0.3, 0.01, FZ)); env.ring(q, t, tVaastu, COL.label, 20, 120); L(q, { dx: -40, dy: -150 }, 'VAASTU? THINK ABOUT IT NOW', { side: -1 }, a); } }
    // bridge
    { const a = vis(t, tBridge + 0.6, to, 0.3, 0.3); L(plotTop(), { dx: 90, dy: -110 }, 'HOW MUCH HOUSE FITS?', { side: 1, color: COL.orange }, a); }
  }

  const KT = (t, o) => K(t, 2, o);
  return {
    from, to, update, draw,
    verbs: ['SNAP', 'TURN', 'PRINT'],
    keys: [
      KT(from, { dx: 0.4, fy: 0.5, fz: -2.8, yaw: -22, pitch: 36, dist: 31, tx: 1190, ty: 560 }),
      KT(at('S02_2'), { dx: 0.2, fy: 0.5, fz: -2.4, yaw: -24, pitch: 33, dist: 24, tx: 1180, ty: 580 }),
      KT(at('S02_3') + 0.6, { dx: 0.1, fy: 0.5, fz: -2.3, yaw: -24, pitch: 32, dist: 22.5, tx: 1180, ty: 590 }),
      KT(at('S02_4'), { dx: 0.4, fy: 0.9, fz: -3.4, yaw: -20, pitch: 38, dist: 30, tx: 1190, ty: 590 }),
      KT(at('S02_8'), { dx: 0.4, fy: 0.9, fz: -3.4, yaw: -20, pitch: 37, dist: 31, tx: 1190, ty: 590 }),
      KT(at('S02_9'), { dx: 0.4, fy: 1.4, fz: -3.6, yaw: -18, pitch: 31, dist: 32, tx: 1190, ty: 600 }),
      KT(at('S02_11'), { dx: 0.0, fy: 0.3, fz: -2.3, yaw: -24, pitch: 36, dist: 21, tx: 1240, ty: 610 }),
      KT(at('S02_15'), { dx: 0.0, fy: 0.3, fz: -2.3, yaw: -24, pitch: 37, dist: 20, tx: 1240, ty: 610 }),
      KT(at('S02_17'), { dx: 0.8, fy: 0.5, fz: -3.4, yaw: -20, pitch: 38, dist: 30, tx: 1190, ty: 590 }),
      KT(tRoad, { dx: 0.3, fy: 0.4, fz: -2.7, yaw: -24, pitch: 37, dist: 21, tx: 1230, ty: 610 }),
      KT(tPublic - 0.4, { dx: 1.2, fy: 0.4, fz: -2.4, yaw: -24, pitch: 37, dist: 21, tx: 1220, ty: 610 }),
      KT(at('S02_21'), { dx: 0.4, fy: 0.4, fz: -3.0, yaw: -24, pitch: 40, dist: 20, tx: 1230, ty: 620 }),
      KT(at('S02_23'), { dx: -3.0, fy: 0.4, fz: -2.9, yaw: -20, pitch: 36, dist: 24, tx: 1170, ty: 600 }),
      KT(tShape, { dx: 1.4, fy: 0.2, fz: 2.9, yaw: -18, pitch: 50, dist: 18, tx: 1220, ty: 600 }),
      KT(tOdd, { dx: 1.6, fy: 0.2, fz: 2.9, yaw: -18, pitch: 50, dist: 19, tx: 1220, ty: 600 }),
      KT(at('S02_29') - 1.4, { dx: 1.6, fy: 0.2, fz: 2.9, yaw: -18, pitch: 50, dist: 19, tx: 1220, ty: 600 }),
      KT(at('S02_29'), { dx: 4.6, fy: 0.5, fz: -2.6, yaw: -24, pitch: 38, dist: 19, tx: 1220, ty: 620 }),
      KT(at('S02_30'), { dx: 0.2, fy: 0.2, fz: 3.1, yaw: -16, pitch: 54, dist: 15.5, tx: 1220, ty: 540 }),
      KT(at('S02_33'), { dx: 0.3, fy: 0.2, fz: 3.1, yaw: -16, pitch: 53, dist: 15, tx: 1220, ty: 540 }),
      KT(at('S02_34'), { dx: 0.0, fy: 0.8, fz: -2.3, yaw: -24, pitch: 30, dist: 20, tx: 1180, ty: 600 }),
      KT(Math.max(at('S02_34') + 1.4, tl.end('S02_34') + 0.3), { dx: 0.0, fy: 0.8, fz: -2.3, yaw: -24, pitch: 29.5, dist: 19, tx: 1180, ty: 600 }),
    ],
    heads: [
      [from, 'Every house sits on a *plot*.'],
      [at('S02_2'), 'Change anything, except *where*.', "Once it's built, you can change almost anything, except where it stands."],
      [at('S02_3'), 'Choose the plot *slowly*.'],
      [at('S02_4'), 'Start with *location*.', 'Think about daily life, not just the price.'],
      [at('S02_6'), 'How far is *everything*?', 'School, work, the hospital, the market. Is there a bus route?'],
      [at('S02_8'), 'Growing, or *emptying*?'],
      [at('S02_9'), 'Visit at different *times*.', 'Morning traffic and evening quiet tell you different things.'],
      [at('S02_11'), 'Then the land *itself*.'],
      [at('S02_12'), 'Lower than the *road*?', 'Or lower than its neighbours? Low land can collect rainwater.'],
      [at('S02_14'), 'Go back after *rain*.', 'See where the water goes. Ask the neighbours if the street floods.'],
      [at('S02_17'), 'Drains, nalas and *tanks*.', 'Look for an open drain, a nala or a tank nearby.'],
      [tRoad, 'Next, the *road*.', 'A plot needs proper access.'],
      [at('S02_20'), 'A *public* road, not a path.', "Not a path across someone else's land."],
      [at('S02_21'), 'Road width can *matter*.', "In many places it can affect what you're allowed to build. Note it, ask your local authority."],
      [at('S02_23'), 'Do services *reach* you?', 'Water supply, drainage and power, to your plot, not just the layout gate.'],
      [tShape, 'Now the *shape*.', 'A regular rectangle is the easiest to plan.'],
      [tOdd, 'Odd shapes need *care*.', 'They can still work, but they can lose usable space.'],
      [at('S02_29'), 'Corner plots: two *sides*.', 'Light and air from two sides, but they may face open-space rules on both roads.'],
      [at('S02_30'), 'Finally, *direction*.', 'Which side the road faces decides entrance, parking and living room.'],
      [at('S02_33'), 'Vaastu? Think about it *now*.'],
      [at('S02_34'), 'How much house *fits*?', 'Once you like a plot, the next question is how much house it can hold.'],
    ],
    figs: [
      [from, 'A miniature town, one empty plot · not to scale'],
      [at('S02_4'), 'Location: daily distances, no numbers · not to scale'],
      [at('S02_11'), 'The land: low plots collect rainwater · not to scale'],
      [tRoad, 'The road: access, width, services to the plot · not to scale'],
      [tShape, 'Plot shapes compared · not to scale'],
      [at('S02_30'), 'Road direction decides the layout · not to scale'],
    ],
    notes: [
      [tWidth, at('S02_24'), '[ROAD-WIDTH RULES · CONFIRM WITH YOUR LOCAL AUTHORITY]'],
      [tRules - 0.2, at('S02_30') + 0.6, '[CORNER-PLOT OPEN-SPACE RULES · ASK YOUR LOCAL AUTHORITY]'],
    ],
    words: ['plot', 'location', 'rain', 'road', 'width', 'shape', 'corner', 'direction', 'vaastu'],
  };
}
