// S42 · Snag list: cracks and checks before handover — lead verb CUT (manual + teardown), support SNAP + PRINT.
// Script: scripts/M01/part_9.md § S42. Station 42 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S42_1–4   front row: pencil (orange), torch, phone SNAP in on their words; a sample SNAG LIST sheet stands up
//   S42_5–8   the house plan, walls CUT at low height (hatched brick caps); an orange walk path runs clockwise from the door;
//             numbered snag pins SNAP onto the door and windows; the doors swing open and shut (swing · lock · seal)
//   S42_9–12  a floor tile on its bed, CUT in section: an orange coin taps tile by tile, the tile over the empty pocket rings red
//             (hollow?), it is marked; joints light up; a bathroom floor slopes to its drain and water runs to it
//   S42_13–15 switchboard rows light up (lights · fans · sockets), the main board's blank label strips, a sink with a drip
//   S42_16–22 two walls CUT at their ends (teardown): left, a hairline in the plaster only (often cosmetic, numbered layers);
//             right, an RC frame: red numbered cracks — wide · keeps growing · in beam / column · at the window corner
//   S42_23–27 the wide crack: orange pencil ticks at both ends + DATE, a brass coin for scale inside a phone frame;
//             the crack grows past the mark (proof) → teal: show your engineer before anyone paints
//   S42_28–29 the terrace after a wash: ponding (red), parapet, pipe outlet, tank base (numbered)
//   S42_30–33 a sample snag sheet PRINTs flat on the table, row by row (room · item · photo · fix by); a copy slides to the
//             contractor; the FIX BY column takes the orange · then walk again: the pins come back teal and tick off
//   S42_34–35 bridge: the last payment takes the orange, a thin stack of papers beside it
// After `to` the station keeps the settled plan and the two cut walls (no cracks, pins, props or overlays).
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, secBox, cut, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, hatchTex, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const basic = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.opacity = a; }); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const sink = (o, s) => { o.scale.set(1, Math.max(0.001, 1 - s), 1); if (s > 0.999) o.visible = false; };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * Math.PI / 180); };
  const brass = std('#D8C9A4', 0.45, { metalness: 0.4 }), timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.5, { metalness: 0.35 });
  const tealMat = std(PAL.teal, 0.6), darkMat = std('#2A2F36', 0.5), whiteMat = std('#EEEAE2', 0.75);
  const glassMat = new THREE.MeshStandardMaterial({ color: '#BFD6E6', roughness: 0.1, transparent: true, opacity: 0.55 });
  const waterMat = () => new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.12, transparent: true, opacity: 0.88 });
  const ZF = 2.8;                                                         // front row depth

  // ---------- cue times ----------
  const T = {
    walk: at('S42_1', 'walk'), pencil: at('S42_2', 'pencil'), torch: at('S42_2', 'torch'), phone: at('S42_2', 'phone'), snag: at('S42_3', 'snag'), s4: at('S42_4'), site: at('S42_4', 'site'),
    s5: at('S42_5'), room: at('S42_5', 'room'), clock: at('S42_6', 'clockwise'), open: at('S42_7', 'open'), s8: at('S42_8'), swing: at('S42_8', 'swing'), lock: at('S42_8', 'lock'), seal: at('S42_8', 'seal'),
    s9: at('S42_9'), tap: at('S42_9', 'tap'), coin: at('S42_9', 'coin'), key: at('S42_9', 'key'), hollow: at('S42_10', 'hollow'), bedded: at('S42_10', 'bedded'), mark: at('S42_11'),
    s12: at('S42_12'), joints: at('S42_12', 'joints'), slopes: at('S42_12', 'slopes'), run: at('S42_12', 'run'),
    s13: at('S42_13'), light: at('S42_13', 'light'), fan: at('S42_13', 'fan'), socket: at('S42_13', 'socket'), board: at('S42_14', 'board'), labelled: at('S42_14', 'labelled'),
    s15: at('S42_15'), taps: at('S42_15', 'tap'), sinkw: at('S42_15', 'sink'), drips: at('S42_15', 'drips'),
    s16: at('S42_16'), hair: at('S42_17', 'hairline'), cosm: at('S42_18', 'cosmetic'), s19: at('S42_19'), eng19: at('S42_19', 'engineer'),
    wide: at('S42_20', 'wide'), grow: at('S42_21', 'growing'), beams: at('S42_22', 'beams'), slab: at('S42_22', 'slab'), corners: at('S42_22', 'corners'),
    s23: at('S42_23'), ends: at('S42_24', 'ends'), date: at('S42_24', 'date'), photo: at('S42_25', 'photo'), scale: at('S42_25', 'scale'), moves: at('S42_26', 'moves'), proof: at('S42_26', 'proof'),
    s27: at('S42_27'), eng27: at('S42_27', 'engineer'), paints: at('S42_27', 'paints'),
    s28: at('S42_28'), ponding: at('S42_28', 'ponding'), parapet: at('S42_29', 'parapet'), outlets: at('S42_29', 'outlets'), base: at('S42_29', 'base'),
    s30: at('S42_30'), item: at('S42_30', 'item'), pnum: at('S42_30', 'number'), s31: at('S42_31'), copy: at('S42_31', 'copy'), keep: at('S42_31', 'keep'),
    s32: at('S42_32'), fixdate: at('S42_32', 'date'), s33: at('S42_33'), again: at('S42_33', 'again'), s34: at('S42_34'), fixed: at('S42_34', 'fixed'),
    s35: at('S42_35'), payment: at('S42_35', 'payment'), papers: at('S42_35', 'papers'),
  };

  // ======================= S42_1–4: tools + the snag list sheet (front row left) =======================
  const tools = new THREE.Group(); root.add(tools);
  const pencil = new THREE.Group(); pencil.position.set(-7.2, 0, ZF);
  const pencilBody = block(1.0, 0.08, 0.08, M.orange, { r: 0.02, at: V(0, 0.05, 0) }); pencil.add(pencilBody);
  pencil.add(block(0.16, 0.06, 0.06, std('#E9D6B8', 0.8), { r: 0.015, at: V(0.57, 0.05, 0) }), block(0.06, 0.03, 0.03, darkMat, { r: 0.008, at: V(0.67, 0.05, 0) }));
  pencil.rotation.y = 0.35; tools.add(pencil);
  const torch = new THREE.Group(); torch.position.set(-5.9, 0, ZF + 0.1);
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.7, 28), steelMat); b.rotation.z = Math.PI / 2; b.position.y = 0.12; b.castShadow = true; torch.add(b);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.18, 28), steelMat); h.rotation.z = Math.PI / 2; h.position.set(0.42, 0.12, 0); h.castShadow = true; torch.add(h);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), basic('#FFF3D6', 1)); lens.rotation.y = Math.PI / 2; lens.position.set(0.515, 0.12, 0); torch.add(lens); }
  torch.rotation.y = -0.25; tools.add(torch);
  const phone = new THREE.Group(); phone.position.set(-4.6, 0, ZF + 0.1);
  phone.add(block(0.5, 0.05, 0.9, darkMat, { r: 0.04, at: V(0, 0.025, 0) }));
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.8), std('#3E4A58', 0.3)); s.rotation.x = -Math.PI / 2; s.position.y = 0.053; phone.add(s); }
  phone.rotation.y = 0.2; tools.add(phone);
  const snagSheet = unfoldSheet({ w: 1.3, h: 1.6, angle: 0, base: 0.45, px: 220, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.85); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText('SNAG LIST', w * 0.09, h * 0.12);
    x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.034)}px Plex`; ['ROOM', 'ITEM', 'PHOTO', 'FIX BY'].forEach((s, i) => x.fillText(s, w * (0.09 + i * 0.22), h * 0.2));
    for (let i = 0; i < 9; i++) { x.strokeStyle = ink(0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.09, h * (0.27 + i * 0.07)); x.lineTo(w * 0.91, h * (0.27 + i * 0.07)); x.stroke(); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.032)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.09, h * 0.95); } });
  snagSheet.position.set(-2.9, 0, ZF - 0.5); root.add(snagSheet);

  // ======================= S42_5–8 (+33–34): the house plan, walls CUT at low height =======================
  const PL = 0.26, FT = 0.3, WC = 0.66;                                // plinth top, floor top, wall cut height
  const house = new THREE.Group(); root.add(house);
  house.add(span(-8.62, -1.38, 0, PL, -4.57, -0.73, MAT.plinthBase, 0.03));
  house.add(span(-8.55, -1.45, PL, FT, -4.5, -0.8, MAT.tile, 0.006));
  const ROOMS = { living: { x: [-8.5, -5.0], z: [-2.65, -0.85], name: 'LIVING' }, kitchen: { x: [-8.5, -5.0], z: [-4.45, -2.65], name: 'KITCHEN' },
    bed: { x: [-5.0, -1.5], z: [-2.65, -0.85], name: 'BEDROOM' }, bath: { x: [-5.0, -3.2], z: [-4.45, -2.65], name: 'BATH' }, util: { x: [-3.2, -1.5], z: [-4.45, -2.65], name: 'UTILITY' } };
  const cen = (r) => [(r.x[0] + r.x[1]) / 2, (r.z[0] + r.z[1]) / 2];
  { const g = printPlane(6.9, 3.5, (x, w, h) => { x.strokeStyle = MAT.tileLine(0.4); x.lineWidth = 2; x.beginPath(); const n = 26, m = 13;
      for (let i = 1; i < n; i++) { x.moveTo((w * i) / n, 0); x.lineTo((w * i) / n, h); } for (let j = 1; j < m; j++) { x.moveTo(0, (h * j) / m); x.lineTo(w, (h * j) / m); } x.stroke(); }, { px: 90 });
    g.position.set(-5.0, FT + 0.003, -2.65); house.add(g); }
  const wallG = new THREE.Group(); house.add(wallG); const WT = 0.06;
  const glassG = new THREE.Group(); house.add(glassG);
  const wall = (along, c, a0, a1, gaps = [], wins = []) => { const cuts = [a0, ...[...gaps, ...wins].sort((p, q) => p[0] - q[0]).flat(), a1];
    for (let k = 0; k < cuts.length; k += 2) { const p0 = cuts[k], p1 = cuts[k + 1]; if (p1 - p0 < 0.02) continue;
      wallG.add(along === 'x' ? secBox([p0, PL, c - WT], [p1, 1.4, c + WT], MAT.brick, MAT.brickCut) : secBox([c - WT, PL, p0], [c + WT, 1.4, p1], MAT.brick, MAT.brickCut)); }
    wins.forEach(([p0, p1]) => { // low sill (brick) + glass pane, both cut with the wall
      wallG.add(along === 'x' ? secBox([p0, PL, c - WT], [p1, 0.46, c + WT], MAT.brick, MAT.brickCut) : secBox([c - WT, PL, p0], [c + WT, 0.46, p1], MAT.brick, MAT.brickCut));
      wallG.add(along === 'x' ? secBox([p0, 0.46, c - 0.015], [p1, 1.4, c + 0.015], glassMat, glassMat) : secBox([c - 0.015, 0.46, p0], [c + 0.015, 1.4, p1], glassMat, glassMat)); }); };
  const WIN = { front1: [-6.2, -5.5], front2: [-3.0, -2.2], back1: [-7.4, -6.6], back2: [-4.3, -3.8], left: [-2.0, -1.4], right: [-2.0, -1.4] };
  wall('x', -0.85, -8.56, -1.44, [[-7.7, -7.0]], [WIN.front1, WIN.front2]);
  wall('x', -4.45, -8.56, -1.44, [], [WIN.back1, WIN.back2]);
  wall('z', -8.5, -4.39, -0.91, [], [WIN.left]); wall('z', -1.5, -4.39, -0.91, [], [WIN.right]);
  wall('x', -2.65, -8.44, -1.56, [[-6.4, -5.8], [-4.5, -3.9], [-2.6, -2.0]]);
  wall('z', -5.0, -2.59, -0.91, [[-1.9, -1.3]]); wall('z', -5.0, -4.39, -2.71); wall('z', -3.2, -4.39, -2.71);
  cut(wallG, { axis: 'y', at: WC, keep: -1 });
  // door leaves (hinged timber, low like the cut walls) — they swing on "open and close"
  const DOORS = [[-7.7, -0.85, 0], [-6.4, -2.65, 0], [-5.0, -1.9, -Math.PI / 2], [-4.5, -2.65, 0], [-2.6, -2.65, 0]];
  const doors = DOORS.map(([x, z, r0]) => { const p = new THREE.Group(); p.position.set(x, 0, z); p.userData.r0 = r0; p.rotation.y = r0;
    p.add(span(0.02, 0.62, FT, WC - 0.02, -0.025, 0.025, timberMat, 0.008)); house.add(p); return p; });
  const labels = ['living', 'kitchen', 'bath', 'util', 'bed'].map((k) => { const r = ROOMS[k]; const [cx, cz] = cen(r); const s = printText(r.name, { size: k === 'util' || k === 'bath' ? 0.17 : 0.24, weight: 600, spacing: 0.12, color: PAL.ink });
    s.position.set(cx, FT + 0.008, cz + 0.35); s.material.opacity = 0; root.add(s); return s; });
  // the walk: one orange path, clockwise from the door, printed above the wall caps (plan overlay)
  const YP = WC + 0.012;
  const path = flowLine([V(-7.35, YP, -0.35), V(-7.2, YP, -1.6), V(-7.0, YP, -3.6), V(-5.6, YP, -3.9), V(-4.1, YP, -3.6), V(-2.35, YP, -3.6), V(-2.2, YP, -2.0), V(-3.4, YP, -1.4), V(-5.8, YP, -1.4), V(-6.7, YP, -1.15)],
    { color: PP.orange, width: 0.09, dash: 0.26, gap: 0.12, normal: V(0, 1, 0), arrows: 6, opacity: 0.999 }); root.add(path);
  // snag pins on the door and windows, numbered in walk order
  const PINS = [[-7.35, -0.85], [-8.5, -1.7], [-7.0, -4.45], [-4.05, -4.45], [-1.5, -1.7], [-2.6, -0.85], [-5.85, -0.85]];
  const pinHead = []; const pins = PINS.map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, WC, z);
    g.add(block(0.04, 0.34, 0.04, steelMat, { r: 0.008, at: V(0, 0.17, 0) })); const h = new THREE.Mesh(new THREE.SphereGeometry(0.08, 20, 14), M.orange); h.position.y = 0.36; h.castShadow = true; g.add(h); pinHead.push(h);
    root.add(g); return g; });
  const pinT = PINS.map((_, i) => lerp(T.clock, T.seal, i / (PINS.length - 1)));
  const pinT2 = PINS.map((_, i) => lerp(T.again + 0.3, T.again + 1.3, i / (PINS.length - 1)));

  // ======================= S42_9–12: floor tile CUT in section + bathroom slope =======================
  const capT = std('#FFFFFF', 0.85, { map: hatchTex('#8C9AA3', 'rgba(21,21,21,0.5)', 14, 2) });
  const SXT = -2.2;
  const spec = new THREE.Group(); spec.position.set(SXT, 0, ZF); root.add(spec);
  const specL = { base: [], bed: [], tile: [] }; { const sb = (arr, a, b, m, c) => { const o = secBox(a, b, m, c); spec.add(o); arr.push(o); };
    sb(specL.base, [-1.1, 0, -0.6], [1.1, 0.28, 0.5], MAT.slab, MAT.slabCut);
    sb(specL.bed, [-1.1, 0.28, -0.6], [-0.05, 0.4, 0.5], MAT.mortar, MAT.pccCut); sb(specL.bed, [0.6, 0.28, -0.6], [1.1, 0.4, 0.5], MAT.mortar, MAT.pccCut); sb(specL.bed, [-0.05, 0.28, -0.6], [0.6, 0.3, 0.5], MAT.mortar, MAT.pccCut);
    sb(specL.tile, [-1.1, 0.4, -0.6], [1.1, 0.48, 0.5], MAT.tile, capT); cut(spec, { axis: 'z', at: 0.3, keep: -1 }); }
  const TJ = [-0.55, 0, 0.55], TC = [-0.825, -0.275, 0.275, 0.825], HT = 2;            // joints · tile centres · the hollow tile (over the pocket)
  const jointsDim = new THREE.Group(), jointsHot = new THREE.Group();
  TJ.forEach((x) => { jointsDim.add(printLine(x, -0.6, x, 0.3, 0.02, '#8F8A82', 0.999, 0.483)); jointsHot.add(printLine(x, -0.6, x, 0.3, 0.045, PP.label, 0.999, 0.486)); });
  spec.add(jointsDim, jointsHot);
  const markX = new THREE.Group(); { const s = 0.15; markX.add(printLine(-s, -s, s, s, 0.03, PAL.ink, 0.999, 0), printLine(-s, s, s, -s, 0.03, PAL.ink, 0.999, 0)); }
  markX.position.set(TC[HT], 0.487, -0.15); spec.add(markX);
  const coin = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 36), M.orange); c.castShadow = true; c.rotation.z = 0.5; coin.add(c); } root.add(coin);
  const coinMesh = coin.children[0];
  const tapT = [T.tap, T.coin, T.key];
  // bathroom floor: sloped tile top to a drain, water runs to it
  const SXB = 1.1; const bathF = new THREE.Group(); bathF.position.set(SXB, 0, ZF); root.add(bathF);
  bathF.add(span(-0.95, 0.95, 0, 0.26, -0.7, 0.7, MAT.slab, 0.02));
  const tilt = 0.06; const bTop = block(1.9, 0.05, 1.4, MAT.tile, { r: 0.01, at: V(0, 0.3, 0) }); bTop.rotation.z = -tilt; bathF.add(bTop);
  const yTop = (x) => 0.3 + 0.025 - Math.tan(tilt) * x;
  { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), std('#4A5058', 0.5, { polygonOffset: true, polygonOffsetFactor: -2 })); d.rotation.order = 'ZXY'; d.rotation.x = -Math.PI / 2; d.rotation.z = -tilt; d.position.set(0.7, yTop(0.7) + 0.004, 0); bathF.add(d); }
  const flow = new THREE.Group(); [-0.35, 0, 0.35].forEach((z) => flow.add(flowLine([V(-0.8, yTop(-0.8) + 0.008, z), V(-0.1, yTop(-0.1) + 0.008, z * 0.7), V(0.6, yTop(0.6) + 0.008, z * 0.15)], { color: PP.water, width: 0.05, dash: 0.14, gap: 0.08, normal: V(Math.sin(tilt), Math.cos(tilt), 0), arrows: 1, opacity: 0.999 })));
  bathF.add(flow);

  // ======================= S42_13–15: switchboard, main board, sink =======================
  const elec = new THREE.Group(); root.add(elec);
  const sw = new THREE.Group(); sw.position.set(2.5, 0, ZF); elec.add(sw);
  sw.add(span(-0.75, 0.75, 0, 0.08, -0.3, 0.3, MAT.concrete, 0.02), span(-0.7, 0.7, 0.08, 1.15, -0.04, 0.04, whiteMat, 0.02));
  const offC = '#5A6470', onC = '#FFE7A8'; const swDots = [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => { const x = -0.45 + c * 0.3, y = 0.95 - r * 0.3;
    sw.add(block(0.14, 0.18, 0.04, std('#F7F5F0', 0.6), { r: 0.01, at: V(x, y, 0.06) })); const d = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), basic(offC)); d.position.set(x, y + 0.13, 0.042); sw.add(d); return d; }));
  const db = new THREE.Group(); db.position.set(4.0, 0, ZF); elec.add(db);
  db.add(span(-0.6, 0.6, 0, 0.08, -0.3, 0.3, MAT.concrete, 0.02), span(-0.55, 0.55, 0.08, 1.25, -0.06, 0.06, std('#D5D2CB', 0.6), 0.02));
  for (let i = 0; i < 6; i++) db.add(block(0.12, 0.28, 0.05, darkMat, { r: 0.012, at: V(-0.38 + i * 0.152, 0.9, 0.08) }));
  const dbLabels = []; for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.09), std('#FBFAF7', 0.9)); l.position.set(-0.38 + i * 0.152, 0.66, 0.062); db.add(l); dbLabels.push(l); }
  const sinkG = new THREE.Group(); sinkG.position.set(5.6, 0, ZF); elec.add(sinkG);
  sinkG.add(span(-0.6, 0.6, 0.82, 0.9, -0.38, 0.38, MAT.concrete, 0.02), span(-0.32, 0.32, 0.66, 0.82, -0.25, 0.25, whiteMat, 0.03));
  sinkG.add(span(-0.6, -0.5, 0, 0.82, -0.3, 0.3, MAT.concrete, 0.01), span(0.5, 0.6, 0, 0.82, -0.3, 0.3, MAT.concrete, 0.01));
  sinkG.add(block(0.05, 0.3, 0.05, steelMat, { r: 0.01, at: V(0, 1.05, -0.3) }), block(0.05, 0.05, 0.22, steelMat, { r: 0.01, at: V(0, 1.18, -0.2) }));
  sinkG.add(block(0.06, 0.24, 0.06, steelMat, { r: 0.01, at: V(0, 0.54, 0) }), block(0.06, 0.06, 0.3, steelMat, { r: 0.01, at: V(0, 0.42, -0.12) }));
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 10), waterMat()); stream.position.set(0, 0.97, -0.1); sinkG.add(stream);
  const drip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), waterMat()); sinkG.add(drip);

  // ======================= S42_16–27: two walls, CUT at their ends (teardown) =======================
  const ZW0 = -2.1, ZW1 = -1.9, ZP = 0.03;                              // brick core depth range, plaster skin thickness
  const wallA = new THREE.Group(); root.add(wallA);
  wallA.add(secBox([3.1, 0, ZW0], [5.6, 1.9, ZW1], MAT.brick, MAT.brickCut), secBox([3.1, 0, ZW1], [5.6, 1.9, ZW1 + ZP], MAT.mortar, MAT.pccCut), secBox([3.1, 0, ZW0 - ZP], [5.6, 1.9, ZW0], MAT.mortar, MAT.pccCut));
  cut(wallA, { axis: 'x', at: 3.3, keep: 1 });
  const wallB = new THREE.Group(); root.add(wallB);
  { const sb = (a, b, m, c) => wallB.add(secBox(a, b, m, c)); const zf = ZW1 + ZP;
    sb([6.0, 0, ZW0 - 0.05], [6.4, 2.0, ZW1 + 0.05], MAT.concrete, MAT.concreteCut); sb([9.3, 0, ZW0 - 0.05], [9.7, 2.0, ZW1 + 0.05], MAT.concrete, MAT.concreteCut);
    sb([6.4, 1.62, ZW0 - 0.05], [9.3, 2.0, ZW1 + 0.05], MAT.concrete, MAT.concreteCut); sb([5.9, 2.0, ZW0 - 0.4], [9.8, 2.12, ZW1 + 0.4], MAT.slab, MAT.slabCut);
    const inf = (x0, x1, y0, y1) => { sb([x0, y0, ZW0], [x1, y1, ZW1], MAT.brick, MAT.brickCut); sb([x0, y0, ZW1], [x1, y1, zf], MAT.mortar, MAT.pccCut); };
    inf(6.4, 7.4, 0, 1.62); inf(8.4, 9.3, 0, 1.62); inf(7.4, 8.4, 0, 0.7); inf(7.4, 8.4, 1.4, 1.62);
    sb([7.4, 0.7, ZW0 + 0.08], [8.4, 1.4, ZW0 + 0.11], glassMat, glassMat);
    sb([7.4, 0.7, ZW0 - 0.01], [8.4, 0.75, zf + 0.01], whiteMat, whiteMat); sb([7.4, 1.35, ZW0 - 0.01], [8.4, 1.4, zf + 0.01], whiteMat, whiteMat);   // window frame lines the reveals
    sb([7.4, 0.75, ZW0 - 0.01], [7.45, 1.35, zf + 0.01], whiteMat, whiteMat); sb([8.35, 0.75, ZW0 - 0.01], [8.4, 1.35, zf + 0.01], whiteMat, whiteMat); }
  cut(wallB, { axis: 'x', at: 6.2, keep: 1 });
  // cracks: thin boxes on a wall face (z), grow along their points (pure: set from u)
  const ZFACE = ZW1 + ZP + 0.006, ZCOL = ZW1 + 0.05 + 0.006;
  const crack = (pts, w, mat, z) => { const g = new THREE.Group(); let acc = 0; g.userData.segs = [];
    for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(new THREE.BoxGeometry(1, w, 0.004), mat);
      m.rotation.z = Math.atan2(y1 - y0, x1 - x0); g.add(m); g.userData.segs.push({ m, x0, y0, dx: (x1 - x0) / len, dy: (y1 - y0) / len, len, s0: acc }); acc += len; }
    g.userData.L = acc; g.position.z = z; root.add(g); return g; };
  const setCrack = (g, u) => { const vL = u * g.userData.L; g.visible = u > 0.001;
    g.userData.segs.forEach((s) => { const k = Math.max(0, Math.min(1, (vL - s.s0) / s.len)); s.m.visible = k > 0.001; const l = Math.max(0.001, k * s.len); s.m.scale.x = l; s.m.position.set(s.x0 + s.dx * l / 2, s.y0 + s.dy * l / 2, 0); }); };
  const hairM = basic('#3A332C', 0.95), redM = basic(PAL.red, 1);
  const cHair = crack([[3.9, 1.55], [4.05, 1.32], [4.0, 1.12], [4.25, 0.9], [4.2, 0.7], [4.45, 0.45]], 0.012, hairM, ZFACE);
  const WCP = [[7.4, 0.7], [7.22, 0.56], [7.17, 0.42], [6.98, 0.3], [6.92, 0.18], [6.74, 0.08]];   // the wide crack from the window corner (marked + photographed)
  const cWide = crack(WCP, 0.045, redM, ZFACE);
  const cBeam = crack([[7.0, 1.62], [7.04, 1.74], [6.99, 1.86], [7.03, 2.0]], 0.03, redM, ZCOL);
  const cCol = crack([[9.5, 1.2], [9.45, 1.0], [9.52, 0.8]], 0.03, redM, ZCOL);
  const cCorner = crack([[8.4, 1.4], [8.55, 1.5], [8.62, 1.58]], 0.035, redM, ZFACE);
  // where the wide crack is at each cue (fraction of its length): first "wide", then "keeps growing", then past the mark
  const uMark = 0.62, uPast = 1.0;
  const ptAt = (pts, u) => { let L = 0; const seg = []; for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; }
    let d = u * L; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const k = d / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= seg[i]; } return pts[pts.length - 1]; };
  const tipMark = ptAt(WCP, uMark);
  const tickMat = basic(PP.orange, 1), tickCalm = basic(PAL.ink, 0.95);
  const ticks = [WCP[0], tipMark].map(([x, y], i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.004), tickMat); m.position.set(x + (i ? -0.02 : 0.03), y, ZFACE + 0.002); m.rotation.z = i ? 0.95 : 0.85; root.add(m); return m; });
  const scaleCoin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 30), brass); scaleCoin.rotation.x = Math.PI / 2; scaleCoin.position.set(7.42, 0.36, ZFACE + 0.01); root.add(scaleCoin);

  // ======================= S42_28–29: the terrace after a wash =======================
  const terr = new THREE.Group(); terr.position.set(7.6, 0, ZF); root.add(terr);
  terr.add(span(-1.5, 1.5, 0, 0.16, -1.0, 1.0, MAT.slab, 0.02));
  terr.add(span(-1.5, 1.5, 0.16, 0.5, -1.0, -0.92, MAT.parapet, 0.01), span(-1.5, -1.42, 0.16, 0.5, -0.92, 1.0, MAT.parapet, 0.01), span(1.42, 1.5, 0.16, 0.5, -0.92, 1.0, MAT.parapet, 0.01));
  terr.add(span(-1.42, -0.2, 0.16, 0.36, 0.92, 1.0, MAT.parapet, 0.01), span(0.1, 1.42, 0.16, 0.36, 0.92, 1.0, MAT.parapet, 0.01));
  { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 18), std('#B9B4AA', 0.6)); p.rotation.x = Math.PI / 2; p.position.set(-0.05, 0.22, 1.08); p.castShadow = true; terr.add(p); }
  terr.add(span(0.55, 1.25, 0.16, 0.32, -0.85, -0.2, MAT.concrete, 0.015));
  { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.62, 30), std('#D9D4CA', 0.7)); tk.position.set(0.9, 0.63, -0.52); tk.castShadow = true; terr.add(tk); }
  const pond = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.1, transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -2 }));
  pond.rotation.x = -Math.PI / 2; pond.scale.set(1.3, 0.8, 1); pond.position.set(-0.55, 0.166, 0.05); terr.add(pond);

  // ======================= S42_30–33: the snag sheet, PRINTed flat on the table + its copy =======================
  const SW = 4.0, SD = 2.5, ROWS = 6, COLX = [0.05, 0.12, 0.33, 0.6, 0.8];        // # · ROOM · ITEM · PHOTO · FIX BY (fractions of width)
  const rowY = (i) => 0.33 + i * 0.1;
  const makeSheet = (y, ro) => { const g = new THREE.Group();
    const base = printPlane(SW, SD, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
      x.fillStyle = ink(0.88); x.font = `700 ${Math.round(h * 0.075)}px Plex`; x.fillText('SNAG LIST', w * 0.05, h * 0.12);
      x.fillStyle = ink(0.6); x.font = `600 ${Math.round(h * 0.042)}px Plex`; ['#', 'ROOM', 'ITEM', 'PHOTO NO.', 'FIX BY'].forEach((s, i) => x.fillText(s, w * COLX[i], h * 0.24));
      x.strokeStyle = ink(0.45); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.04, h * 0.27); x.lineTo(w * 0.96, h * 0.27); x.stroke();
      x.strokeStyle = ink(0.15); x.lineWidth = 2; for (let i = 0; i <= ROWS; i++) { x.beginPath(); x.moveTo(w * 0.04, h * (rowY(i) - 0.05)); x.lineTo(w * 0.96, h * (rowY(i) - 0.05)); x.stroke(); }
      x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.96); }, { px: 150, y });
    base.renderOrder = ro; g.add(base); const rows = [];
    for (let i = 0; i < ROWS; i++) { const r = printPlane(SW, SD * 0.1, (x, w, h) => { x.fillStyle = ink(0.8); x.font = `600 ${Math.round(h * 0.42)}px Plex`; x.fillText(String(i + 1), w * COLX[0], h * 0.62);
        x.fillStyle = ink(0.22); [[1, 0.17], [2, 0.24], [3, 0.1], [4, 0.12]].forEach(([c, ww]) => x.fillRect(w * COLX[c], h * 0.42, w * ww * (c === 2 ? 0.95 - (i % 3) * 0.12 : 1), h * 0.16)); }, { px: 150, y: y + 0.002 });
      r.position.z = -SD / 2 + SD * rowY(i); r.material.opacity = 0; r.renderOrder = ro + 1; g.add(r); rows.push(r); }
    return { g, base, rows }; };
  const sheetA = makeSheet(0.004, 2), sheetB = makeSheet(0.012, 6);
  sheetA.g.position.set(0.6, 0, 3.1); sheetB.g.position.set(0.6, 0, 3.1); root.add(sheetA.g, sheetB.g);
  const fixCol = new THREE.Group(); { const x0 = -SW / 2 + SW * 0.81, x1 = SW / 2 - SW * 0.03, z0 = -SD / 2 + SD * 0.2, z1 = -SD / 2 + SD * 0.9, y = 0.02;
    [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]].forEach(([a, b, c, d]) => fixCol.add(printLine(a, b, c, d, 0.05, PP.orange, 0.999, y))); }
  fixCol.traverse((o) => { if (o.isMesh) o.renderOrder = 4; }); sheetA.g.add(fixCol);

  // ======================= S42_35: bridge — the last payment, papers =======================
  const bridge = new THREE.Group(); bridge.position.set(10.2, 0, 1.7); root.add(bridge);
  const payB = [0, 1].map((i) => { const b = block(0.8, 0.2, 0.6, MAT.budget[0], { r: 0.025, at: V(0, 0.1 + i * 0.22, 0) }); bridge.add(b); return b; });
  const paperB = [0, 1, 2].map((i) => { const b = block(0.6, 0.03, 0.8, std('#F3EFE6', 0.9), { r: 0.006, at: V(0, 0.016 + i * 0.034, 1.2) }); b.rotation.y = (i - 1) * 0.12; bridge.add(b); return b; });

  function update(t) {
    const on = t >= from, live = on && t < to;
    root.visible = on;
    // ---- tools + snag sheet ----
    { const s = ease(prog(t, T.s5, 0.5)); tools.visible = live && s < 0.999;
      [[pencil, T.pencil], [torch, T.torch], [phone, T.phone]].forEach(([o, t0]) => { pop(o, live ? t : -1e9, t0 - 0.1, 0.5, 0.8); if (o.visible) sink(o, s); });
      pencilBody.material = t < T.snag ? M.orange : brass;
      const u = live ? prog(t, T.snag - 0.25, 0.35) : 0; snagSheet.visible = u > 0 && s < 0.999; snagSheet.scale.set(Math.max(0.001, easeOut(u)), Math.max(0.001, easeOut(u) * (1 - s)), Math.max(0.001, easeOut(u)));
      setAngle(snagSheet, 78 * ease(prog(t, T.snag, 0.8))); }
    // ---- house plan: from `from` on, settled after `to` ----
    labels.forEach((s, i) => op(s, on ? 0.95 * ease(prog(t, T.room + i * 0.25, 0.5)) : 0));
    doors.forEach((p, i) => { const a = live ? 80 * ease(prog(t, T.open + i * 0.18, 0.6)) * (1 - ease(prog(t, T.lock + i * 0.18, 0.7))) : 0; p.rotation.y = p.userData.r0 + a * Math.PI / 180; });
    { const a = live ? vis(t, T.clock - 0.2, T.s9 + 0.3, 0.6, 0.5) : 0; path.visible = a > 0.01; path.children.forEach((m) => (m.material.opacity = 0.999 * a)); }
    pins.forEach((g, i) => { const first = live && t < T.s9 + 0.6, second = live && t >= T.again && t < T.s35 + 1.2;
      if (first) { pop(g, t, pinT[i] - 0.1, 0.45, 0.6); g.scale.setScalar(Math.max(0.001, 1 - ease(prog(t, T.s9 + 0.1, 0.5)))); pinHead[i].material = t < T.s9 ? M.orange : brass; }
      else if (second) { pop(g, t, pinT2[i], 0.45, 0.6); g.scale.setScalar(Math.max(0.001, 1 - ease(prog(t, T.s35 + 0.6, 0.5)))); pinHead[i].material = tealMat; }
      else g.visible = false; });
    // ---- tile section + coin ----
    { const end = ease(prog(t, T.s13 + 0.1, 0.5)); spec.visible = live && t >= T.s9 - 0.2 && end < 0.999;
      if (spec.visible) { spec.scale.set(1, Math.max(0.001, 1 - end), 1); ['base', 'bed', 'tile'].forEach((k, li) => specL[k].forEach((o) => pop(o, t, T.s9 - 0.2 + li * 0.25, 0.45, 0.7)));
        jointsDim.visible = t >= T.s9 + 0.6; setOp(jointsHot, vis(t, T.joints, T.slopes + 0.4, 0.3, 0.4)); const m = ease(prog(t, T.mark, 0.5)); markX.visible = m > 0.01; markX.scale.set(Math.max(0.001, m), 1, Math.max(0.001, m)); } }
    { const a = live ? vis(t, T.s9 + 0.3, T.s12 + 0.3, 0.4, 0.4) : 0; coin.visible = a > 0.01; coinMesh.material = t < T.s12 ? M.orange : brass;
      let x = TC[0], y = 0.48 + 0.5 * (1 - ease(prog(t, T.s9 + 0.3, 0.7))) + 0.2 * (1 - ease(prog(t, T.tap - 0.4, 0.4)));
      const hops = [...tapT, T.hollow]; for (let k = 1; k < hops.length; k++) { const u = prog(t, hops[k - 1] + 0.1, Math.max(0.2, hops[k] - hops[k - 1] - 0.1)); if (u <= 0) break; x = lerp(TC[k - 1], TC[Math.min(k, 3)], ease(u)); if (u < 1) y = 0.48 + 0.2 * Math.sin(Math.PI * u); }
      if (t > T.hollow) { const ph = ((t - T.hollow) / 0.32) % 1; x = TC[HT]; y = t < T.mark ? 0.48 + 0.07 * Math.abs(Math.sin(Math.PI * ph)) : 0.48; if (t > T.mark) x = TC[HT] + 0.45 * ease(prog(t, T.mark, 0.5)); }
      coin.position.set(SXT + x, y + 0.035, ZF + 0.05); coin.scale.setScalar(Math.max(0.001, a)); }
    { const end = ease(prog(t, T.s13 + 0.1, 0.5)); const u = live ? (t - (T.slopes - 0.25)) / 0.5 : -1; bathF.visible = u > 0 && end < 0.999;
      if (bathF.visible) { snap(bathF, Math.min(1, u), { drop: 0.8, settle: 0.02 }); bathF.scale.set(1, Math.max(0.001, 1 - end), 1); setOp(flow, ease(prog(t, T.run, 0.5)) * 0.999);
        flow.children.forEach((fl, i) => { fl.position.x = 0.12 * (((t - T.run) * 0.8 + i * 0.3) % 1); }); } }
    // ---- switchboard, main board, sink ----
    { const end = ease(prog(t, T.s16, 0.5)); elec.visible = live && t >= T.s13 - 0.3 && end < 0.999;
      if (elec.visible) { [[sw, T.s13 - 0.25], [db, T.board - 0.3], [sinkG, T.s15 - 0.2]].forEach(([o, t0]) => { pop(o, t, t0, 0.5, 0.8); if (o.visible) sink(o, end); });
        const rowT = [T.light, T.fan, T.socket]; swDots.forEach((row, r) => row.forEach((d, c) => { d.material.color.set(t >= rowT[r] + c * 0.08 ? onC : offC); }));
        dbLabels.forEach((l, i) => { const u = ease(prog(t, T.labelled + i * 0.07, 0.35)); l.visible = u > 0.01; l.scale.set(Math.max(0.001, u), 1, 1); });
        { const u = vis(t, T.taps, T.sinkw + 0.2, 0.2, 0.3); stream.visible = u > 0.01; stream.scale.set(1, Math.max(0.001, u), 1); }
        { const show = t >= T.drips - 0.1; drip.visible = show; const ph = (((t - T.drips) / 0.8) % 1 + 1) % 1; drip.position.set(0, 0.38 - 0.36 * ph * ph, 0.02); } } }
    // ---- walls + cracks (walls stay after `to`, cracks go) ----
    const wOn = on && t >= T.s16 - 0.6; [wallA, wallB].forEach((g, i) => { g.visible = wOn; if (wOn) { g.position.y = t < to ? -2.2 * (1 - easeOut(prog(t, T.s16 - 0.6 + i * 0.25, 0.8))) : 0; } });
    const cEnd = live ? 1 : 0;
    setCrack(cHair, cEnd * ease(prog(t, T.hair, 1.2)));
    setCrack(cWide, cEnd * (t < T.grow ? 0.38 * ease(prog(t, T.wide, 0.6)) : t < T.moves ? lerp(0.38, uMark, ease(prog(t, T.grow, 1.0))) : lerp(uMark, uPast, ease(prog(t, T.moves + 0.2, 1.4)))));
    setCrack(cBeam, cEnd * ease(prog(t, T.beams, 0.6))); setCrack(cCol, cEnd * ease(prog(t, T.beams + 0.5, 0.6)));
    setCrack(cCorner, cEnd * ease(prog(t, T.corners, 0.6)));
    ticks.forEach((m, i) => { const u = live ? ease(prog(t, T.ends + i * 0.35, 0.4)) : 0; m.visible = u > 0.01; m.scale.set(Math.max(0.001, u), 1, 1); m.material = t < T.s27 ? tickMat : tickCalm; });
    { const u = live ? ease(prog(t, T.scale - 0.3, 0.4)) : 0; scaleCoin.visible = u > 0.01; scaleCoin.scale.setScalar(Math.max(0.001, u)); }
    // ---- terrace ----
    { const end = ease(prog(t, T.s30, 0.5)); const u = live ? (t - (T.s28 - 0.4)) / 0.55 : -1; terr.visible = u > 0 && end < 0.999;
      if (terr.visible) { snap(terr, Math.min(1, u), { drop: 0.9, settle: 0.02 }); terr.scale.set(1, Math.max(0.001, 1 - end), 1); const p = ease(prog(t, T.ponding - 0.2, 0.9)); pond.visible = p > 0.01; pond.material.opacity = 0.8 * p; pond.scale.set(1.3 * Math.max(0.05, p), 0.8 * Math.max(0.05, p), 1); } }
    // ---- snag sheet + copy ----
    { const end = ease(prog(t, T.s33 + 0.6, 0.6)); const a = live ? ease(prog(t, T.s30 - 0.1, 0.5)) * (1 - end) : 0;
      [sheetA, sheetB].forEach((S, k) => { const ak = k ? a * ease(prog(t, T.copy - 0.3, 0.4)) : a; S.g.visible = ak > 0.003; op(S.base, ak);
        S.rows.forEach((r, i) => op(r, ak * ease(prog(t, lerp(T.item - 0.2, T.pnum + 0.4, i / (ROWS - 1)), 0.4)))); });
      sheetB.g.position.x = 0.6 + 4.4 * ease(prog(t, T.copy, 1.0));
      setOp(fixCol, a * vis(t, T.fixdate - 0.1, T.s33 + 0.5, 0.4, 0.4)); }
    // ---- bridge ----
    { const u = live ? (t - (T.s35 - 0.2)) / 0.5 : -1; bridge.visible = u > 0;
      if (bridge.visible) { const out = ease(prog(t, to - 0.6, 0.5)); payB.forEach((b, i) => { pop(b, t, T.s35 - 0.2 + i * 0.15, 0.45, 0.7); b.material = t >= T.payment && t < to ? M.orange : MAT.budget[0]; });
        paperB.forEach((b, i) => pop(b, t, T.papers - 0.2 + i * 0.1, 0.4, 0.5)); bridge.scale.set(1, Math.max(0.001, 1 - out), 1); } }
  }

  // ---------- 2D: manual callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, proj = env.proj;
    // tools + sheet
    [[pencil, T.pencil, 'PENCIL', -1, 0.1], [torch, T.torch, 'TORCH', 1, 0.25], [phone, T.phone, 'PHONE', 1, 0.06]].forEach(([o, t0, s, side, y], i) =>
      L(W3(o.position.x, y, o.position.z), { dx: side * (50 + i * 10), dy: i === 2 ? 90 : -110 - i * 30 }, s, { side }, vis(t, t0 + 0.25, T.s4 + 1.6, 0.3, 0.35)));
    L(sheetPoint(snagSheet, 0.5, 1.0, 0.02), { dx: 60, dy: -90 }, 'SNAG LIST', { side: 1, sub: 'THINGS TO FIX' }, vis(t, T.snag + 0.5, T.s4 + 1.6, 0.3, 0.35));
    env.chip('WHILE THE BUILDER IS STILL ON SITE', 1180, 250, { kind: 'chalk', a: vis(t, T.site - 0.3, T.s5, 0.3, 0.35), size: 24 });
    // plan: start at the door, pins numbered in walk order, door checks
    L(W3(-7.35, WC, -0.5), { dx: -40, dy: 120 }, 'START AT THE DOOR', { side: -1, sub: 'CLOCKWISE' }, vis(t, T.clock + 0.2, T.open, 0.3, 0.35));
    { const a1 = live2(t) ? 1 : 0; const pa = vis(t, T.clock, T.s9 + 0.3, 0.3, 0.3), pb = vis(t, T.again - 0.2, T.s35 + 1.0, 0.3, 0.3);
      PINS.forEach(([x, z], i) => { const q = proj(W3(x, WC + 0.5, z));
        const a = a1 * Math.max(pa * ease(prog(t, pinT[i] + 0.2, 0.3)), pb * ease(prog(t, pinT2[i] + 0.3, 0.3))); if (a <= 0.01) return;
        const kind = t < T.s9 ? 'orange' : t >= T.again - 0.4 ? 'teal' : 'label'; env.chip(String(i + 1), q[0] - 9, q[1] - 22, { kind, a, size: 24 });
        if (t >= T.fixed - 0.2) env.tick(q[0] + 30, q[1] - 22, 12, a * ease(prog(t, T.fixed + i * 0.12, 0.35)), COL.teal); }); }
    [['SWINGS FREELY', T.swing], ['LOCKS PROPERLY', T.lock], ['SEALS AT THE EDGES', T.seal]].forEach(([s, t0], i) => env.chip(s, 1180, 250 + i * 56, { kind: 'label', a: vis(t, t0 - 0.1, T.s9, 0.3, 0.35), size: 24 }));
    // tile section: numbered manual callouts, the hollow tile (red), mark it
    { const a = vis(t, T.s9 + 0.9, T.hollow, 0.3, 0.3); [['TILE', 0.44, -150], ['BED', 0.34, -100], ['BASE', 0.14, -50]].forEach(([s, y, dy], i) => L(W3(SXT - 0.9, y, ZF + 0.3), { dx: -50, dy }, s, { side: -1, num: i + 1 }, a)); }
    tapT.forEach((t0, k) => env.ring(proj(W3(SXT + TC[k], 0.48, ZF)), t, t0 + 0.1, COL.label, 6, 44));
    { const q = W3(SXT + TC[HT], 0.48, ZF - 0.1); [T.hollow, T.hollow + 0.32, T.hollow + 0.64, T.hollow + 0.96].forEach((t0) => env.ring(proj(q), t, t0, COL.red, 10, 90));
      L(q, { dx: 80, dy: -140 }, 'HOLLOW?', { side: 1, color: COL.red, sub: 'NOT BEDDED WELL' }, vis(t, T.hollow + 0.2, T.mark, 0.3, 0.3));
      { const c = [[-0.05, 0.28], [0.6, 0.28], [0.6, 0.4], [-0.05, 0.4]].map(([x, y]) => proj(W3(SXT + x, y, ZF + 0.302))); const a = vis(t, T.bedded, T.s12, 0.3, 0.35);
        if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.red; ctx.lineWidth = 4; ctx.beginPath(); c.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); ctx.restore(); } }
      L(q, { dx: 80, dy: -140 }, 'MARK IT', { side: 1, sub: 'FIX: RE-BED · ASK YOUR TILER' }, vis(t, T.mark + 0.2, T.s12 + 0.2, 0.3, 0.35)); }
    L(W3(SXT + TJ[2], 0.49, ZF - 0.3), { dx: -30, dy: -150 }, 'JOINTS', { side: -1 }, vis(t, T.joints + 0.1, T.s13, 0.3, 0.35));
    L(W3(SXB - 0.5, yTop(-0.5), ZF - 0.3), { dx: 40, dy: -150 }, 'SLOPE TO THE DRAIN', { side: 1, sub: 'BATHROOM' }, vis(t, T.slopes + 0.2, T.s13, 0.3, 0.35));
    L(W3(SXB + 0.7, yTop(0.7), ZF), { dx: 70, dy: -90 }, 'WHERE DOES IT GO?', { side: 1 }, vis(t, T.run + 0.4, T.s13, 0.3, 0.35));
    // electrics + sink
    [['LIGHTS', T.light, 0.98], ['FANS', T.fan, 0.68], ['SOCKETS', T.socket, 0.38]].forEach(([s, t0, y], i) => L(W3(2.5 - 0.75, y, ZF), { dx: -60, dy: -40 - i * 10 }, s, { side: -1 }, vis(t, t0 + 0.1, T.s15 + 0.5, 0.3, 0.35)));
    L(W3(4.0, 0.66, ZF + 0.08), { dx: 40, dy: -200 }, 'MAIN BOARD LABELLED?', { side: 1 }, vis(t, T.board, T.taps, 0.3, 0.35));
    L(W3(5.6, 1.0, ZF - 0.1), { dx: 50, dy: -110 }, 'EVERY TAP AND FLUSH', { side: 1 }, vis(t, T.taps, T.sinkw, 0.3, 0.3));
    { const q = W3(5.6, 0.4, ZF); env.ring(proj(q), t, T.drips + 0.2, COL.red, 8, 60); L(q, { dx: 70, dy: -150 }, 'DRIPS UNDER THE SINK?', { side: 1, color: COL.red }, vis(t, T.sinkw + 0.1, T.s16, 0.3, 0.35)); }
    // cracks: the hairline (left wall), numbered section layers on its cut end
    L(W3(4.2, 1.0, ZFACE), { dx: -60, dy: -170 }, 'HAIRLINE · IN PLASTER', { side: -1, sub: t < T.cosm ? 'AS A NEW HOUSE DRIES' : 'OFTEN COSMETIC' }, vis(t, T.hair + 0.5, T.s19 + 0.3, 0.3, 0.35));
    { const a = vis(t, T.hair + 1.0, T.s19 + 0.3, 0.3, 0.35); L(W3(3.3, 0.5, ZW1 + ZP / 2), { dx: -70, dy: 60 }, 'PLASTER', { side: -1, num: 1 }, a); L(W3(3.3, 0.3, (ZW0 + ZW1) / 2), { dx: -70, dy: 120 }, 'BRICK', { side: -1, num: 2 }, a); }
    env.chip('SOME NEED AN ENGINEER', 1180, 150, { kind: 'teal', a: vis(t, T.eng19, T.s23, 0.3, 0.35), size: 24 });
    // the four warnings on the frame wall (red, numbered)
    const rOut = T.s23;
    L(W3(7.22, 0.56, ZFACE), { dx: -70, dy: -120 }, 'WIDE', { side: -1, num: 1, color: COL.red }, vis(t, T.wide + 0.3, rOut, 0.3, 0.35));
    L(W3(...ptAt(WCP, uMark), ZFACE), { dx: -90, dy: 80 }, 'KEEPS GROWING', { side: -1, num: 2, color: COL.red }, vis(t, T.grow + 0.3, rOut, 0.3, 0.35));
    L(W3(7.02, 1.8, ZCOL), { dx: 60, dy: -50 }, 'IN BEAM · COLUMN · SLAB', { side: 1, num: 3, color: COL.red }, vis(t, T.beams + 0.3, rOut, 0.3, 0.35));
    L(W3(8.55, 1.5, ZFACE), { dx: 100, dy: 330 }, 'AT DOOR + WINDOW CORNERS', { side: -1, num: 4, color: COL.red }, vis(t, T.corners + 0.2, rOut, 0.3, 0.35));
    // mark both ends + date, photo with scale, past the mark, show your engineer
    { const a = vis(t, T.date - 0.1, T.s27 + 1.0, 0.3, 0.4); [WCP[0], tipMark].forEach(([x, y], i) => { const q = proj(W3(x, y, ZFACE)); env.chip('DATE ____', q[0] + (i ? -190 : -230), q[1] + (i ? 30 : -100), { kind: 'chalk', a: a * ease(prog(t, T.date + i * 0.3, 0.35)), size: 24 }); }); }
    L(W3(7.4, 0.7, ZFACE), { dx: 80, dy: -120 }, 'MARK BOTH ENDS', { side: 1, sub: 'PENCIL' }, vis(t, T.ends + 0.2, T.photo, 0.3, 0.3));
    { const a = vis(t, T.photo, T.moves, 0.3, 0.35); if (a > 0) { const p0 = proj(W3(6.55, 0.0, ZFACE)), p1 = proj(W3(7.75, 0.9, ZFACE)); const x0 = Math.min(p0[0], p1[0]) - 20, y0 = Math.min(p0[1], p1[1]) - 20, w = Math.abs(p1[0] - p0[0]) + 40, h = Math.abs(p1[1] - p0[1]) + 40;
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 3; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y0, w, h, 18); else ctx.rect(x0, y0, w, h); ctx.stroke();
      ctx.strokeStyle = COL.label; ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x0 + w / 3, y0); ctx.lineTo(x0 + w / 3, y0 + h); ctx.moveTo(x0 + 2 * w / 3, y0); ctx.lineTo(x0 + 2 * w / 3, y0 + h); ctx.stroke(); ctx.restore();
      env.chip('PHOTO · SOMETHING FOR SCALE', x0 + w + 16, y0 + h - 16, { kind: 'label', a, size: 24 }); } }
    L(W3(...ptAt(WCP, 0.9), ZFACE), { dx: 90, dy: 70 }, 'PAST YOUR MARK', { side: 1, color: COL.red, sub: 'THAT IS PROOF' }, vis(t, T.moves + 1.0, T.s28, 0.3, 0.35));
    L(W3(7.6, 1.0, ZFACE), { dx: 110, dy: -150 }, 'SHOW YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'BEFORE ANYONE PAINTS OVER IT' }, vis(t, T.eng27, T.s28 + 0.2, 0.3, 0.35));
    // terrace
    { const tx = 7.6; L(W3(tx - 0.55, 0.17, ZF + 0.05), { dx: -60, dy: -140 }, 'PONDING AFTER A WASH', { side: -1, color: COL.red }, vis(t, T.ponding + 0.4, T.s30, 0.3, 0.35));
      [['PARAPET', T.parapet, [tx - 1.46, 0.5, ZF + 0.2], -70], ['PIPE OUTLETS', T.outlets, [tx - 0.05, 0.22, ZF + 1.12], 60], ['TANK BASE', T.base, [tx + 1.25, 0.3, ZF - 0.4], 70]].forEach(([s, t0, p, dx], i) =>
        L(W3(...p), { dx, dy: -120 - i * 30 }, s, { side: dx < 0 ? -1 : 1, num: i + 1 }, vis(t, t0 + 0.1, T.s30, 0.3, 0.35))); }
    // snag sheet
    L(W3(0.6 - SW * 0.2, 0.01, 3.1 - SD * 0.25), { dx: -40, dy: -110 }, 'ROOM · ITEM · PHOTO NO.', { side: -1 }, vis(t, T.item, T.s31, 0.3, 0.35));
    { const a = vis(t, T.copy + 0.6, T.s32, 0.3, 0.35); L(W3(sheetB.g.position.x, 0.02, 3.1 - SD * 0.4), { dx: 40, dy: -120 }, 'ONE COPY · CONTRACTOR', { side: 1 }, a);
      L(W3(0.6, 0.02, 3.1 - SD * 0.4), { dx: 40, dy: -150 }, 'ONE COPY · YOU', { side: 1 }, a * ease(prog(t, T.keep, 0.35))); }
    L(W3(0.6 + SW * 0.4, 0.02, 3.1 - SD * 0.3), { dx: 60, dy: -200 }, 'FIX BY', { side: 1, sub: 'A DATE FOR EACH ITEM' }, vis(t, T.fixdate, T.s33 + 0.3, 0.3, 0.35));
    // walk again → items fixed · bridge
    env.chip('ITEMS FIXED', 1180, 250, { kind: 'teal', a: vis(t, T.fixed, T.s35, 0.3, 0.35), size: 24 });
    L(W3(10.2, 0.45, 1.7), { dx: -50, dy: 50 }, 'LAST PAYMENT', { side: -1 }, vis(t, T.payment, to, 0.3, 0.3));
    L(W3(10.2, 0.1, 2.9), { dx: -60, dy: 70 }, 'PAPERS FOR LIFE', { side: -1 }, vis(t, T.papers + 0.2, to, 0.3, 0.3));
  }
  const live2 = (t) => t >= from && t < to;

  const KK = (t, o) => K(t, 42, o);
  return {
    from, to, update, draw,
    verbs: ['CUT', 'SNAP', 'PRINT'],
    keys: [
      KK(from, { dx: -3.0, fy: 0.5, fz: -0.4, yaw: -26, pitch: 32, dist: 30, tx: 1190, ty: 570 }),
      KK(T.walk, { dx: -3.2, fy: 0.5, fz: -0.2, yaw: -26, pitch: 31, dist: 28.5, tx: 1190, ty: 570 }),
      KK(T.pencil - 0.3, { dx: -4.9, fy: 0.3, fz: ZF - 0.1, yaw: -22, pitch: 30, dist: 13, tx: 1200, ty: 600 }),
      KK(T.s5 - 1.4, { dx: -4.7, fy: 0.3, fz: ZF - 0.2, yaw: -22, pitch: 29, dist: 12.2, tx: 1200, ty: 600 }),
      KK(T.s5, { dx: -5.0, fy: 0.3, fz: -2.65, yaw: -18, pitch: 54, dist: 19, tx: 1180, ty: 560 }),
      KK(T.s8 + 1.2, { dx: -5.0, fy: 0.3, fz: -2.65, yaw: -18, pitch: 54, dist: 17.5, tx: 1180, ty: 560 }),
      KK(T.s9, { dx: SXT + 0.2, fy: 0.3, fz: ZF, yaw: -20, pitch: 24, dist: 10.5, tx: 1220, ty: 610 }),
      KK(T.mark + 0.3, { dx: SXT + 0.3, fy: 0.3, fz: ZF, yaw: -20, pitch: 23, dist: 10, tx: 1220, ty: 610 }),
      KK(T.slopes - 0.3, { dx: (SXT + SXB) / 2, fy: 0.3, fz: ZF, yaw: -20, pitch: 30, dist: 12, tx: 1200, ty: 610 }),
      KK(T.s13, { dx: 4.0, fy: 0.6, fz: ZF, yaw: -20, pitch: 20, dist: 12.5, tx: 1190, ty: 600 }),
      KK(T.s15 + 1.0, { dx: 4.3, fy: 0.6, fz: ZF, yaw: -20, pitch: 20, dist: 12, tx: 1190, ty: 600 }),
      KK(T.s16, { dx: 6.3, fy: 1.0, fz: -1.8, yaw: -22, pitch: 13, dist: 15, tx: 1170, ty: 580 }),
      KK(T.s19, { dx: 7.7, fy: 1.0, fz: -1.8, yaw: -20, pitch: 12, dist: 12.5, tx: 1170, ty: 580 }),
      KK(T.s23, { dx: 7.2, fy: 0.5, fz: -1.8, yaw: -16, pitch: 10, dist: 8.2, tx: 1160, ty: 560 }),
      KK(T.s27, { dx: 7.4, fy: 0.7, fz: -1.8, yaw: -18, pitch: 11, dist: 9.6, tx: 1160, ty: 580 }),
      KK(T.s28, { dx: 7.6, fy: 0.2, fz: ZF, yaw: -22, pitch: 57, dist: 11, tx: 1250, ty: 580 }),   // steeper: the cut walls behind stay out of the text column
      KK(T.s30, { dx: 2.6, fy: 0.0, fz: 3.1, yaw: -12, pitch: 58, dist: 14.5, tx: 1190, ty: 580 }),
      KK(T.s33 - 0.4, { dx: 2.7, fy: 0.0, fz: 3.1, yaw: -12, pitch: 58, dist: 14, tx: 1190, ty: 580 }),
      KK(T.again + 0.4, { dx: -5.0, fy: 0.3, fz: -2.65, yaw: -18, pitch: 50, dist: 19, tx: 1180, ty: 560 }),
      KK(T.s35, { dx: 3.6, fy: 0.5, fz: -0.3, yaw: -24, pitch: 32, dist: 31, tx: 1190, ty: 570 }),
      KK(Math.max(T.s35 + 1.4, tl.end('S42_35') + 0.2), { dx: 4.0, fy: 0.5, fz: -0.3, yaw: -24, pitch: 32, dist: 30, tx: 1190, ty: 570 }),
    ],
    heads: [
      [from, 'Walk it before the *keys*.', 'Slowly, with a pencil, a torch and a phone.'],
      [at('S42_3'), 'This walk is a *snag* list.', 'Things to fix while the builder is still on site.'],
      [T.s5, 'Room by room, *clockwise*.', 'Open and close every door and window.'],
      [T.s9, 'Tap the floor *tiles*.', 'A hollow sound can mean a tile is not bedded well.'],
      [T.s12, 'Joints, slopes, *water*.', 'Run water and see where it goes.'],
      [T.s13, 'Switch on *everything*.', 'Lights, fans, sockets, a labelled main board, every tap and flush.'],
      [T.s16, 'Now the *cracks*.', 'Fine hairline cracks in plaster are often cosmetic.'],
      [T.s19, 'Some need an *engineer*.', 'Wide, growing, in beams, columns or slab, at door and window corners.'],
      [T.s23, 'Mark it and *date* it.', 'Pencil both ends. A photo with something beside it for scale.'],
      [T.s27, 'Show your *engineer* first.', 'Before anyone paints over it.'],
      [T.s28, 'Then the *terrace*.', 'Ponding after a wash, the parapet, pipe outlets, tank base.'],
      [T.s30, 'Write every item *down*.', 'Room, item, photo number. One copy each, a date to fix.'],
      [T.s33, 'Then walk *again*.'],
      [T.s35, 'Next, the last *payment*.', 'And the papers that stay with you for life.'],
    ],
    figs: [
      [from, 'Station 42 · the snag walk · not to scale'],
      [T.s5, 'The plan, walls cut away · walk clockwise from the door · not to scale'],
      [T.s9, 'A floor tile on its bed, in section · not to scale'],
      [T.s13, 'Switches, main board, taps · sample'],
      [T.s16, 'Two walls, cut at the end · plaster hairline vs structural cracks · not to scale'],
      [T.s28, 'The terrace after a wash · not to scale'],
      [T.s30, 'Snag list · sample, blank'],
      [T.s33, 'The plan · walk again'],
    ],
    notes: [
      [T.hollow, T.s13, '[CONFIRM WITH YOUR ENGINEER / TILER]'],
      [T.hair, T.s28, '[CONFIRM WITH YOUR ENGINEER]'],
      [T.ponding, T.s30, '[CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['snag', 'clockwise', 'hollow', 'cracks', 'engineer', 'pencil', 'date', 'ponding', 'copy', 'again', 'payment'],
  };
}
