// S23 · Concrete: grades, cement, sand (lead verb TRAVEL, support TURN + UNFOLD). Script: scripts/M01/part_5.md § S23.
// Station 23 = the mix line: an ingredient store behind the track (left) → four carts ride the printed track → a drum mixer (TURN) →
// the concrete it makes (right), then the members it goes into, the ready-mix papers and the curing footing.
// Beats (on the narrator's word via env.tl):
//   S23_1–2   four orange-rimmed carts wait on the track; cement · sand · aggregate · water named one by one
//   S23_3     the convoy TRAVELs into the mixer, each load tips into the drum, the drum turns; a concrete cube comes out (teal)
//   S23_4     a second, identical cube: looks the same on the day — but it isn't (red)
//   S23_5–7   grade: "M · ·" printed orange on the table, no number; "= designed strength"
//   S23_8–9   footing / column / slab samples snap up with blank grade tags; engineer decides (teal) · not changed on site (red)
//   S23_10–18 the store: cement bags on a pallet under cover (type + grade field highlighted), river sand vs manufactured sand,
//             two printed magnifier discs (clean load vs silt / dust / clay — red), engineer checks each load (teal), aggregate
//   S23_19–23 water: a bucket of extra water tips into the drum → red ring "weaker"; a teal measuring jug "measured, not by the bucket"
//   S23_24–25 teal gauge boxes TRAVEL down the track and line up at the mixer; loose shovel crossed red
//   S23_26    ready-mix: a sample delivery ticket and the order UNFOLD side by side; teal tick "check before the pour"
//   S23_27    small steel cube moulds beside the footing (orange: ask about cube samples)
//   S23_28–29 curing: water sprinkles over the fresh footing, wet sheen; engineer says how long (teal)
//   S23_30–31 wide hold, confirm with your engineer; the camera glides on toward the plinth
// After `to`: store, mixer, cubes, member samples, ready-mix sheets and calm moulds stay; carts, bucket, rain, prints and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const flat = (c, r = 0.95) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, flatShading: true });
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), bagMat = std('#BDB6AA', 0.95), wheelMat = std('#2B3542', 0.7);
  const drumMat = std('#8F979E', 0.5, { metalness: 0.25 }), drumDark = std('#3A4048', 0.8), tarpMat = std('#56708A', 0.75);
  const sandMat = flat('#C9A877'), msandMat = flat('#B3A68F'), aggMat = flat('#8C8882'), pebMat = flat('#77736D');
  const tankMat = std('#4F7FB0', 0.6), tealMat = std(COL.teal, 0.6), calm = std('#D8C9A4', 0.45, { metalness: 0.4 });
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.85 });
  const sheenMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.1, transparent: true, opacity: 0 });
  const streamMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const jugMat = new THREE.MeshStandardMaterial({ color: '#DDE6EE', roughness: 0.2, transparent: true, opacity: 0.35 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; if (u > 0) snap(o, Math.min(1, u), { drop, settle: 0.02 }); };
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(u))); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const pile = (r, h, mat) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 11, 2), mat); m.position.y = h / 2; m.castShadow = m.receiveShadow = true; return m; };
  const doc = (title, body) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText(title, w * 0.08, h * 0.13);
    body(x, w, h); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.036)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.95); };

  // ---------- layout (x offsets from X) ----------
  const ZS = -3.0, MX = 0.9, MZ = -1.8, CUBE = [3.2, 4.5], ZC = -1.9, MEM = [7.0, 8.6, 10.0];

  // ---------- the store (behind the track): cement on a pallet under cover, two sand piles, aggregate, water drum ----------
  const store = new THREE.Group(); root.add(store);
  const pallet = new THREE.Group(); pallet.position.set(-8.6, 0, ZS); store.add(pallet);
  pallet.add(span(-0.62, 0.62, 0, 0.04, -0.42, 0.42, timberMat, 0.01)); [-0.5, 0, 0.5].forEach((x) => pallet.add(span(x - 0.07, x + 0.07, 0.04, 0.14, -0.4, 0.4, timberMat, 0.01)));
  pallet.add(span(-0.62, 0.62, 0.14, 0.17, -0.42, 0.42, timberMat, 0.01));
  [[-0.3, -0.18, 0], [0.3, -0.18, 0], [-0.3, 0.18, 0], [0.3, 0.18, 0], [0, -0.18, 1], [0, 0.18, 1]].forEach(([x, z, l]) => pallet.add(block(0.5, 0.15, 0.32, bagMat, { r: 0.05, at: V(x, 0.245 + l * 0.16, z) })));
  const topY = 0.245 + 0.16 + 0.075;                                                      // top face of the upper bags
  // the cover: a tarp roof on four timber posts (stored dry)
  const cover = new THREE.Group(); pallet.add(cover);
  [[-0.72, -0.52], [0.72, -0.52], [0.72, 0.52], [-0.72, 0.52]].forEach(([x, z]) => cover.add(block(0.05, 0.95, 0.05, timberMat, { r: 0.01, at: V(x, 0.475, z) })));
  cover.add(span(-0.82, 0.82, 0.95, 0.98, -0.62, 0.62, tarpMat, 0.008));
  // sample bag label on the top bag: TYPE / GRADE fields (blank), orange frame on the type field when it is named
  const bagTag = printPlane(0.4, 0.26, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.17)}px Plex`;
    x.fillText('TYPE', w * 0.08, h * 0.3); x.fillText('GRADE', w * 0.08, h * 0.62); x.fillStyle = ink(0.25); x.fillRect(w * 0.5, h * 0.22, w * 0.4, h * 0.05); x.fillRect(w * 0.5, h * 0.54, w * 0.4, h * 0.05);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.1)}px Plex`; x.fillText('SAMPLE', w * 0.08, h * 0.88); }, { px: 400, y: 0 });
  bagTag.position.set(0, topY + 0.004, 0); pallet.add(bagTag);
  const typeHi = printPlane(0.4, 0.12, (x, w, h) => { x.strokeStyle = PP.orange; x.lineWidth = 6; x.strokeRect(4, 4, w - 8, h - 8); }, { px: 400, y: 0 });
  typeHi.position.set(0, topY + 0.007, -0.055); pallet.add(typeHi);
  const SAND = [-6.9, -5.3], AGG = -3.7, TANK = -2.3;
  const riverPile = pile(0.78, 0.5, sandMat), msandPile = pile(0.78, 0.5, msandMat), aggPile = pile(0.72, 0.48, aggMat);
  riverPile.position.set(SAND[0], 0.25, ZS); msandPile.position.set(SAND[1], 0.25, ZS); aggPile.position.set(AGG, 0.24, ZS); store.add(riverPile, msandPile, aggPile);
  { const r = rng(2323); for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 0.6 + r() * 0.25; const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05 + r() * 0.04, 0), pebMat); p.position.set(AGG + Math.cos(a) * d, 0.04, ZS + Math.sin(a) * d * 0.8); p.castShadow = true; store.add(p); } }
  const tank = new THREE.Group(); tank.position.set(TANK, 0, ZS); store.add(tank);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.8, 24), tankMat); c.position.y = 0.4; c.castShadow = c.receiveShadow = true; tank.add(c);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.01, 24), waterMat); w.position.y = 0.805; tank.add(w); }
  // printed store labels in front of the track
  const lbl = (s, x, z = -1.75, color = PP.label, size = 0.2) => { const m = printText(s, { size, weight: 600, spacing: 0.14, color }); m.position.set(x, 0.005, z); root.add(m); return m; };
  const storeLabels = [lbl('CEMENT', -8.6), lbl('RIVER SAND', SAND[0]), lbl('M-SAND', SAND[1]), lbl('AGGREGATE', AGG), lbl('WATER', TANK)];

  // ---------- magnifier discs (printed in front): a clean load vs a silty load ----------
  const lens = (silty, seed) => printPlane(1.5, 1.5, (x, w, h) => { const r = rng(seed); x.save(); x.beginPath(); x.arc(w / 2, h / 2, w * 0.47, 0, 7); x.clip();
    x.fillStyle = silty ? '#8E7A5E' : '#A8916C'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 230; i++) { const gx = r() * w, gy = r() * h, gr = w * (0.018 + r() * 0.03); x.fillStyle = ['#D9BE8E', '#C9A877', '#E4CFA6', '#B99A68'][i % 4]; x.beginPath(); x.ellipse(gx, gy, gr, gr * (0.7 + r() * 0.3), r() * 3, 0, 7); x.fill(); }
    if (silty) { x.fillStyle = 'rgba(92,70,48,0.55)'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${70 + r() * 40},${55 + r() * 30},${40 + r() * 20},0.8)`; x.fillRect(r() * w, r() * h, 2.5, 2.5); }
      for (let i = 0; i < 7; i++) { x.fillStyle = 'rgba(120,96,70,0.6)'; x.beginPath(); x.ellipse(r() * w, r() * h, w * 0.12, w * 0.06, r() * 3, 0, 7); x.fill(); } }
    x.restore(); x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 8; x.beginPath(); x.arc(w / 2, h / 2, w * 0.47, 0, 7); x.stroke(); }, { px: 220, y: 0.005 });
  const lensClean = lens(false, 11), lensSilt = lens(true, 12);
  lensClean.position.set(SAND[0] - 0.1, 0.005, 2.75); lensSilt.position.set(SAND[1] + 0.3, 0.005, 2.75); root.add(lensClean, lensSilt);

  // ---------- the four carts (TRAVEL), orange-rimmed trays: cement · sand · aggregate · water ----------
  const rims = [];
  const mkCart = () => { const g = new THREE.Group(); g.add(block(1.0, 0.06, 0.7, MAT.tray, { r: 0.015, at: V(0, 0.07, 0) }));
    [[-0.38, -0.3], [0.38, -0.3], [0.38, 0.3], [-0.38, 0.3]].forEach(([x, z]) => g.add(block(0.12, 0.06, 0.05, wheelMat, { r: 0.01, at: V(x, 0.03, z) })));
    [span(-0.5, 0.5, 0.1, 0.16, -0.36, -0.32, M.orange, 0.008), span(-0.5, 0.5, 0.1, 0.16, 0.32, 0.36, M.orange, 0.008), span(-0.5, -0.46, 0.1, 0.16, -0.32, 0.32, M.orange, 0.008), span(0.46, 0.5, 0.1, 0.16, -0.32, 0.32, M.orange, 0.008)]
      .forEach((m) => { g.add(m); rims.push(m); });
    root.add(g); return g; };
  const carts = [mkCart(), mkCart(), mkCart(), mkCart()];
  const loads = carts.map((c) => { const g = new THREE.Group(); root.add(g); return g; });
  loads[0].add(block(0.4, 0.13, 0.28, bagMat, { r: 0.045, at: V(-0.21, 0.065, 0) }), block(0.4, 0.13, 0.28, bagMat, { r: 0.045, at: V(0.21, 0.065, 0) }), block(0.4, 0.13, 0.28, bagMat, { r: 0.045, at: V(0, 0.19, 0) }));
  loads[1].add(pile(0.36, 0.26, sandMat));
  loads[2].add(pile(0.34, 0.24, aggMat)); { const r = rng(7); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), pebMat); p.position.set((r() - 0.5) * 0.6, 0.04, (r() - 0.5) * 0.4); loads[2].add(p); } }
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 20), tankMat); c.position.y = 0.18; c.castShadow = true; loads[3].add(c); const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.01, 20), waterMat); w.position.y = 0.365; loads[3].add(w); }
  const CART0 = [-3.6, -4.9, -6.2, -7.5];

  // ---------- the mixer (TURN): steel stand, tilted drum that spins on its axis ----------
  const mixer = new THREE.Group(); mixer.position.set(MX, 0, MZ); root.add(mixer);
  mixer.add(span(-0.75, 0.75, 0.12, 0.2, -0.45, -0.35, steelMat, 0.01), span(-0.75, -0.65, 0.12, 1.0, -0.42, -0.36, steelMat, 0.01), span(0.65, 0.75, 0.12, 1.0, -0.42, -0.36, steelMat, 0.01));
  [-0.62, 0.62].forEach((x) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 20), wheelMat); wh.rotation.z = Math.PI / 2; wh.position.set(x, 0.15, -0.4); wh.castShadow = true; mixer.add(wh); });
  mixer.add(span(-0.7, 0.7, 0.92, 0.98, -0.42, -0.36, steelMat, 0.01));
  const tilt = new THREE.Group(); tilt.position.set(0, 1.0, 0); tilt.rotation.x = 0.55; mixer.add(tilt);
  const drum = new THREE.Group(); tilt.add(drum);
  { const up = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.56, 0.55, 28, 1, true), drumMat); up.position.y = 0.06; up.material.side = THREE.DoubleSide; drum.add(up);
    const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.26, 0.34, 28), drumMat); lo.position.y = -0.385; drum.add(lo);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), drumDark); inner.rotation.x = -Math.PI / 2; inner.position.y = 0.2; drum.add(inner);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.025, 8, 28), drumMat); lip.rotation.x = Math.PI / 2; lip.position.y = 0.335; drum.add(lip);
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; const f = block(0.05, 0.42, 0.06, drumDark, { r: 0.01, at: V(Math.cos(a) * 0.47, -0.05, Math.sin(a) * 0.47) }); f.rotation.y = -a; f.rotation.z = Math.cos(a) * 0.35; f.rotation.x = -Math.sin(a) * 0.35; drum.add(f); }
    drum.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); }
  const MOUTH = V(MX, 1.0 + 0.33 * Math.cos(0.55), MZ + 0.33 * Math.sin(0.55));   // station-local mouth of the drum

  // ---------- what comes out: two identical cubes (right mix / wrong mix) ----------
  const cubes = CUBE.map((x) => { const c = block(0.72, 0.72, 0.72, MAT.concrete, { r: 0.03, at: V(x, 0.36, ZC) }); root.add(c); return c; });
  // grade printed on the table: "M · ·" (no number) and "= designed strength"
  const gradeO = printText('M · ·', { size: 0.62, weight: 600, spacing: 0.1, color: PP.orange }), gradeC = printText('M · ·', { size: 0.62, weight: 600, spacing: 0.1, color: PAL.ink });
  gradeO.position.set(3.85, 0.006, 1.55); gradeC.position.set(3.85, 0.005, 1.55); root.add(gradeO, gradeC);
  const gradeL = printText('GRADE = DESIGNED STRENGTH', { size: 0.22, weight: 600, spacing: 0.14, color: PAL.ink }); gradeL.position.set(3.85, 0.005, 2.35); root.add(gradeL);
  const gradeK = printText('GRADE', { size: 0.2, weight: 600, spacing: 0.14, color: PP.label }); gradeK.position.set(3.85, 0.005, 0.95); root.add(gradeK);

  // ---------- member samples: footing · column · slab, each with a blank grade tag ----------
  const footing = span(MEM[0] - 0.6, MEM[0] + 0.6, 0, 0.26, -2.5, -1.3, MAT.concrete, 0.025);
  const column = span(MEM[1] - 0.16, MEM[1] + 0.16, 0, 1.25, -2.06, -1.74, MAT.concrete, 0.02);
  const slabS = span(MEM[2] - 0.6, MEM[2] + 0.6, 0, 0.16, -2.35, -1.45, MAT.slab, 0.02);
  const members = [footing, column, slabS]; members.forEach((m) => root.add(m));
  const memTags = ['FOOTING', 'COLUMN', 'SLAB'].map((s, i) => { const g = new THREE.Group(); const a = printText(s, { size: 0.19, weight: 600, spacing: 0.14, color: PAL.ink }); a.position.set(MEM[i], 0.005, -0.95);
    const b = printText('GRADE · ·', { size: 0.17, weight: 500, spacing: 0.14, color: PP.label }); b.position.set(MEM[i], 0.005, -0.62); g.add(a, b); root.add(g); return g; });
  // cube moulds by the footing (orange while they are the idea, then plain steel)
  const moulds = [6.35, 6.75, 7.15].map((x) => { const g = new THREE.Group(); g.position.set(x, 0, -0.95);
    const s = 0.26, t = 0.025; [[0, s / 2, s / 2 - t / 2, s, s, t], [0, s / 2, -s / 2 + t / 2, s, s, t], [s / 2 - t / 2, s / 2, 0, t, s, s - 2 * t], [-s / 2 + t / 2, s / 2, 0, t, s, s - 2 * t], [0, t / 2, 0, s, t, s]]
      .forEach(([px, py, pz, w, h, d]) => g.add(block(w, h, d, M.orange, { r: 0.006, at: V(px, py, pz) }))); root.add(g); return g; });
  const mouldMeshes = []; moulds.forEach((g) => g.traverse((o) => { if (o.isMesh) mouldMeshes.push(o); }));
  // curing: wet sheen on the footing top + sprinkle drops
  const sheen = span(MEM[0] - 0.58, MEM[0] + 0.58, 0.262, 0.272, -2.48, -1.32, sheenMat, 0.005); root.add(sheen);
  const drops = []; { const r = rng(2328); for (let i = 0; i < 30; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.22, 0.012), rainMat); d.userData.p = [MEM[0] + (r() - 0.5) * 1.1, -1.9 + (r() - 0.5) * 1.1, r(), 0.8 + r() * 0.5]; root.add(d); drops.push(d); } }
  const can = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.3, 18), std('#5E8C6A', 0.7)); b.castShadow = true; can.add(b);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.42, 8), std('#5E8C6A', 0.7)); sp.rotation.z = -1.0; sp.position.set(0.24, 0.06, 0); can.add(sp); }
  can.position.set(MEM[0] - 0.75, 1.15, -1.9); root.add(can);

  // ---------- water: bucket of extra water (mistake) → stream into the drum; the measuring jug (fix) ----------
  const bucket = new THREE.Group(); bucket.position.set(MX + 0.75, 1.85, MZ + 0.3); root.add(bucket);
  const bucketIn = new THREE.Group(); bucket.add(bucketIn);
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.26, 18, 1, true), std('#7A848F', 0.6, { metalness: 0.2 })); b.material.side = THREE.DoubleSide; b.castShadow = true; bucketIn.add(b);
    const bt = new THREE.Mesh(new THREE.CircleGeometry(0.13, 18), std('#7A848F', 0.6)); bt.rotation.x = Math.PI / 2; bt.position.y = -0.13; bucketIn.add(bt);
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.15, 18), waterMat); w.rotation.x = -Math.PI / 2; w.position.y = 0.08; bucketIn.add(w); }
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1, 10), streamMat); root.add(stream);
  { const a = V(MX + 0.52, 1.83, MZ + 0.3), b = MOUTH.clone(); const mid = a.clone().add(b).multiplyScalar(0.5); stream.position.copy(mid); stream.scale.y = a.distanceTo(b);
    stream.quaternion.setFromUnitVectors(V(0, 1, 0), a.clone().sub(b).normalize()); }
  const jug = new THREE.Group(); jug.position.set(MX - 1.05, 0, MZ + 0.35); root.add(jug);
  { const j = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20, 1, true), jugMat); j.position.y = 0.25; jug.add(j); const w = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.3, 20), waterMat); w.position.y = 0.16; jug.add(w);
    [0.12, 0.24, 0.36].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.163, 0.008, 6, 24), tealMat); r.rotation.x = Math.PI / 2; r.position.y = y; jug.add(r); }); }
  // loose shovel (mistake) leaning by the mixer
  const shovel = new THREE.Group(); shovel.position.set(MX + 1.1, 0, MZ + 0.75); root.add(shovel);
  { const h = block(0.04, 1.0, 0.04, timberMat, { r: 0.01, at: V(0, 0.62, 0) }); shovel.add(h); shovel.add(block(0.26, 0.3, 0.025, steelMat, { r: 0.01, at: V(0, 0.15, 0) })); shovel.rotation.z = -0.22; }
  // gauge boxes (teal = the fix): timber boxes with teal rims, filled with cement · sand · aggregate — they ride the track and line up
  const gauge = [bagMat, sandMat, aggMat].map((fill) => { const g = new THREE.Group(); const s = 0.56, h = 0.3, t = 0.04;
    g.add(span(-s / 2, s / 2, 0, t, -s / 2, s / 2, timberMat, 0.008), span(-s / 2, s / 2, 0, h, -s / 2, -s / 2 + t, timberMat, 0.008), span(-s / 2, s / 2, 0, h, s / 2 - t, s / 2, timberMat, 0.008),
      span(-s / 2, -s / 2 + t, 0, h, -s / 2, s / 2, timberMat, 0.008), span(s / 2 - t, s / 2, 0, h, -s / 2, s / 2, timberMat, 0.008));
    g.add(span(-s / 2, s / 2, h, h + 0.03, -s / 2, -s / 2 + t, tealMat, 0.006), span(-s / 2, s / 2, h, h + 0.03, s / 2 - t, s / 2, tealMat, 0.006), span(-s / 2, -s / 2 + t, h, h + 0.03, -s / 2, s / 2, tealMat, 0.006), span(s / 2 - t, s / 2, h, h + 0.03, -s / 2, s / 2, tealMat, 0.006));
    g.add(span(-s / 2 + t, s / 2 - t, t, h - 0.03, -s / 2 + t, s / 2 - t, fill === bagMat ? std('#A9A49C', 0.95) : fill, 0.01)); root.add(g); return g; });
  const GSTART = [-4.4, -5.3, -6.2],   // review: start right of the text column (was −7.2…−9.0, under the notes)
        GEND = [-0.5, -1.35, -2.2];

  // ---------- ready-mix: the delivery ticket and the order stand up side by side (UNFOLD) ----------
  const fields = (x, w, h) => { ['GRADE', 'QUANTITY', 'MIX', 'TIME OUT'].forEach((s, i) => { const y = h * (0.3 + i * 0.13); x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText(s, w * 0.08, y);
    x.fillStyle = ink(0.22); x.fillRect(w * 0.5, y - h * 0.03, w * 0.4, h * 0.03); }); };
  const ticket = unfoldSheet({ w: 1.05, h: 1.3, angle: 0, base: 0.4, px: 240, draw: doc('DELIVERY TICKET', fields) });
  const order = unfoldSheet({ w: 1.05, h: 1.3, angle: 0, base: 0.4, px: 240, draw: doc('ORDER', fields) });
  ticket.position.set(CUBE[0] - 0.05, 0, -4.2); order.position.set(CUBE[1] + 0.25, 0, -4.2); root.add(ticket, order);

  // ---------- timing ----------
  const T = {
    s1: at('S23_1'), four: at('S23_1', 'four'), name: [at('S23_2', 'cement'), at('S23_2', 'sand'), at('S23_2', 'aggregate'), at('S23_2', 'water')],
    s3: at('S23_3'), strong: at('S23_3', 'strongest'), s4: at('S23_4'), same: at('S23_4', 'same'), isnt: at('S23_4', "isn't"),
    s5: at('S23_5'), grade: at('S23_5', 'grade'), M: at('S23_6', 'm'), strength: at('S23_7', 'strength'), s8: at('S23_8'), eng8: at('S23_8', 'engineer'), part: at('S23_8', 'part'), mix8: at('S23_8', 'mix'),
    s9: at('S23_9'), site: at('S23_9', 'site'), mason: at('S23_9', 'mason'),
    s10: at('S23_10'), s11: at('S23_11'), cement: at('S23_11', 'cement'), type: at('S23_11', 'type'), fresh: at('S23_11', 'fresh'), dry: at('S23_11', 'dry'),
    s12: at('S23_12'), river: at('S23_12', 'river'), manu: at('S23_12', 'manufactured'), good: at('S23_13', 'good'), poor: at('S23_13', 'poor'),
    s14: at('S23_14'), load: at('S23_14', 'load'), clean: at('S23_15', 'clean'), silt: at('S23_16', 'silt'), s17: at('S23_17'), check: at('S23_17', 'check'),
    s18: at('S23_18'), agg: at('S23_18', 'aggregate'), size: at('S23_18', 'size'),
    s19: at('S23_19'), s20: at('S23_20'), wrong: at('S23_20', 'wrong'), extra: at('S23_21', 'extra'), pourE: at('S23_21', 'pour'), weaker: at('S23_22', 'weaker'),
    s23: at('S23_23'), measured: at('S23_23', 'measured'), bucket: at('S23_23', 'bucket'),
    s24: at('S23_24'), boxes: at('S23_25', 'boxes'), batching: at('S23_25', 'batching'), shovels: at('S23_25', 'shovels'),
    s26: at('S23_26'), ticket: at('S23_26', 'ticket'), ordered: at('S23_26', 'ordered'), poured: at('S23_26', "it's"),
    s27: at('S23_27'), cube: at('S23_27', 'cube'), testing: at('S23_27', 'testing'),
    s28: at('S23_28'), moist: at('S23_28', 'moist'), gains: at('S23_28', 'gains'), s29: at('S23_29'), long: at('S23_29', 'long'),
    s30: at('S23_30'), eng30: at('S23_30', 'engineer'), s31: at('S23_31'), plinth: at('S23_31', 'plinth'),
  };
  // convoy: accelerates for 1 s, then 3 units/s; each load tips into the drum as its cart passes the mixer
  const VC = 3.0, conv = (t) => { const u = t - T.s3; return u <= 0 ? 0 : u < 1 ? VC * u * u / 2 : VC * (u - 0.5); };
  const tDump = CART0.map((x0) => T.s3 + 0.5 + (MX - x0) / VC);
  const tMixed = tDump[3] + 0.45;
  const spinW = 2.4;

  function update(t) {
    const on = t >= from, after = t >= to; root.visible = on;
    if (!on) return;
    const tt = t;
    // store (present from the start of the station; the line remembers it)
    store.visible = true; storeLabels.forEach((m) => setOp(m, vis(t, from + 0.6, to, 0.5, 0.4)));
    bagTag.visible = true; setOp(typeHi, vis(t, T.type, T.s12, 0.3, 0.4));
    cover.visible = true;
    // lenses: clean on "clean", silty on "silt"; gone with the water beat
    setOp(lensClean, vis(t, T.clean - 0.2, T.s19, 0.5, 0.5)); setOp(lensSilt, vis(t, T.silt - 0.2, T.s19, 0.5, 0.5));
    // carts: snap in on S23_1, ride on S23_3, fade out once past the cubes
    carts.forEach((c, i) => { const x = CART0[i] + conv(tt); const fadeOut = 1 - ease(prog(x, 5.0, 1.6)); const u = prog(t, T.s1 + i * 0.14, 0.5);
      c.visible = u > 0 && fadeOut > 0.01 && !after; if (!c.visible) return; c.position.set(x, 0, 0); if (u < 1) snap(c, u, { drop: 0.7, settle: 0.02 }), (c.position.x = x); c.scale.setScalar(Math.max(0.001, fadeOut)); });
    rims.forEach((m) => (m.material = t < T.s5 ? M.orange : calm));
    loads.forEach((g, i) => { const c = carts[i]; const td = tDump[i]; const u = prog(t, td, 0.7); g.visible = c.visible && u < 1; if (!g.visible) return;
      if (u <= 0) { g.position.set(c.position.x, c.position.y + 0.1, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(c.scale.x); return; }
      const e = ease(u); const p0 = V(MX, 0.1, 0); g.position.set(lerp(p0.x, MOUTH.x, e), lerp(p0.y, MOUTH.y, e) + Math.sin(Math.PI * e) * 0.7, lerp(p0.z, MOUTH.z, e)); g.rotation.set(-1.6 * e, 0, 0); g.scale.setScalar(Math.max(0.001, 1 - e * 0.85)); });
    // mixer: drum turns from the first load on (TURN)
    mixer.visible = true; { const tw = Math.min(Math.max(t, tDump[0]), to) - tDump[0]; drum.rotation.y = spinW * tw; }
    // cubes: right mix comes out after the last load, the wrong mix next to it on S23_4
    pop(cubes[0], tt, tMixed, 0.55, 0.8); pop(cubes[1], tt, T.s4 + 0.4, 0.55, 0.8);
    // grade print: "M · ·" orange on "M", calm after "Now the ingredients"; labels gone after the station
    { const gEnd = T.s10 + 1.2; const a = vis(t, T.M - 0.1, gEnd, 0.5, 0.6); setOp(gradeO, a); setOp(gradeC, 0); setOp(gradeK, vis(t, T.grade, gEnd, 0.5, 0.6)); setOp(gradeL, vis(t, T.strength - 0.1, gEnd, 0.5, 0.6)); }
    // member samples snap up on "each part"; tags print with them
    members.forEach((m, i) => pop(m, tt, T.part - 0.3 + i * 0.16, 0.5, 0.8)); memTags.forEach((g, i) => setOp(g, vis(t, T.part + i * 0.16, to, 0.5, 0.4)));
    // water: bucket tips extra water in, stream, then it is crossed and goes
    { const a = vis(t, T.extra - 0.5, T.s24, 0.4, 0.5); bucket.visible = a > 0.01; bucket.scale.setScalar(Math.max(0.001, a)); const k = ease(prog(t, T.extra, 0.9)) * (1 - ease(prog(t, T.weaker + 0.6, 0.8)));
      bucketIn.rotation.z = 1.75 * k; const s = vis(t, T.extra + 0.6, T.weaker + 0.9, 0.3, 0.4); streamMat.opacity = 0.75 * s; stream.visible = s > 0.01; }
    grow(jug, prog(t, T.measured - 0.3, 0.5));
    { const a = vis(t, T.s24 + 0.4, T.s26, 0.4, 0.5); shovel.visible = a > 0.01; shovel.scale.setScalar(Math.max(0.001, a)); }
    // gauge boxes ride the track and line up before the mixer
    gauge.forEach((g, i) => { const a = prog(t, T.s24 + i * 0.12, 0.45); g.visible = a > 0 && !after; if (!g.visible) return; const x = lerp(GSTART[i], GEND[i], ease(prog(t, T.boxes - 0.2 + i * 0.12, 1.8)));
      g.position.set(x, 0, 0); if (a < 1) { snap(g, a, { drop: 0.7, settle: 0.02 }); g.position.x = x; } });
    // ready-mix papers
    grow(ticket, prog(t, T.ticket - 0.5, 0.4)); setAngle(ticket, 82 * ease(prog(t, T.ticket - 0.2, 0.8)));
    grow(order, prog(t, T.ordered - 0.5, 0.4)); setAngle(order, 82 * ease(prog(t, T.ordered - 0.2, 0.8)));
    // cube moulds: orange on "cube", plain steel after "after the pour"
    moulds.forEach((g, i) => pop(g, tt, T.cube - 0.2 + i * 0.12, 0.45, 0.6)); { const m = t < T.s28 ? M.orange : steelMat; mouldMeshes.forEach((o) => (o.material = m)); }
    // curing: sprinkle + sheen on "moist"
    { const ra = vis(t, T.moist - 0.4, T.s30, 0.5, 0.8); rainMat.opacity = 0.75 * ra; sheenMat.opacity = 0.55 * ease(prog(t, T.moist, 1.2)) * (after ? 0 : 1); sheen.visible = sheenMat.opacity > 0.01;
      const ca = vis(t, T.moist - 0.6, T.s30, 0.4, 0.6); can.visible = ca > 0.01; can.scale.setScalar(Math.max(0.001, ca)); can.rotation.z = 0.45 * ca;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 1.0 - (((t * sp * 1.6 + ph * 1.0) % 1.0) + 1.0) % 1.0; d.position.set(x, 0.27 + y * 0.8, z); }); }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, end = to - 0.1;
    // the four ingredients, named one by one (on the carts)
    const NAMES = ['CEMENT', 'SAND', 'COARSE AGGREGATE', 'WATER'];
    carts.forEach((c, i) => { const a = vis(t, T.name[i] + 0.1, T.s3 + 0.4, 0.3, 0.35); if (a <= 0) return; L(W3(c.position.x, 0.45, 0), { dx: -20 + i * 10, dy: -120 - (i % 2) * 70 }, NAMES[i], { side: i < 2 ? -1 : 1 }, a); });
    // right mix (teal) vs wrong mix (red)
    { const a = vis(t, tMixed + 0.3, T.s5 + 0.2, 0.3, 0.4); if (a > 0) { L(W3(CUBE[0], 0.75, ZC), { dx: 30, dy: -190 }, 'RIGHT MIX', { side: -1, color: COL.teal, sub: 'ONE OF THE STRONGEST MATERIALS' }, a); } }
    { const a = vis(t, T.same, T.s5 + 0.2, 0.3, 0.4); if (a > 0) L(W3(CUBE[1], 0.75, ZC), { dx: 80, dy: -150 }, 'LOOKS THE SAME ON THE DAY', { side: 1 }, a);
      const b = vis(t, T.isnt, T.s5 + 0.2, 0.25, 0.4); if (b > 0) { const q = env.proj(W3(CUBE[1], 0.36, ZC + 0.37)); env.cross(q[0], q[1], 16, b); L(q, { dx: 90, dy: 70 }, "BUT IT ISN'T", { side: 1, color: COL.red }, b); } }
    // grade
    L(W3(3.85, 0.02, 1.4), { dx: 150, dy: -60 }, 'GRADE · NO NUMBER SHOWN', { side: 1, sub: 'OFTEN "M" + A NUMBER' }, vis(t, T.M + 0.4, T.s8, 0.3, 0.4));
    // engineer decides (teal) · not on site (red)
    L(W3(MEM[1], 1.3, -1.9), { dx: 60, dy: -110 }, 'ENGINEER DECIDES', { side: 1, color: COL.teal, sub: 'GRADE FOR EACH PART + THE MIX' }, vis(t, T.eng8 + 0.2, T.s9 + 0.2, 0.3, 0.4));
    { const a = vis(t, T.site - 0.2, T.s10, 0.3, 0.4), b = vis(t, T.mason - 0.1, T.s10, 0.3, 0.4); const p = W3(MX, 1.55, MZ);
      L(p, { dx: 60, dy: -150 }, 'NOT CHANGED ON SITE', { side: 1, color: COL.red }, a); L(W3(MX + 0.5, 0.6, MZ + 0.4), { dx: 160, dy: -40 }, '"WHAT EVERYONE USES"', { side: 1, color: COL.red, sub: 'NOT A REASON' }, b); }
    // cement
    { const a = vis(t, T.cement + 0.1, T.s12, 0.3, 0.4); L(W3(-8.6, topY + 0.02, ZS - 0.05), { dx: 90, dy: -140 }, 'CEMENT · TYPE + GRADE SPECIFIED', { side: 1, hot: t < T.dry, sub: 'FRESH · STORED DRY' }, a);
      const d = vis(t, T.dry, T.s12, 0.25, 0.4); if (d > 0) { const q = env.proj(W3(-8.6, 1.02, ZS)); env.tick(q[0] - 40, q[1] - 30, 18, ease(prog(t, T.dry, 0.45)) * d); } }
    // sand
    { const a = vis(t, T.river, T.s14, 0.3, 0.4), b = vis(t, T.manu, T.s14, 0.3, 0.4);
      L(W3(SAND[0], 0.52, ZS), { dx: -40, dy: -140 }, 'RIVER SAND', { side: -1, sub: t >= T.good ? 'CAN BE GOOD · CAN BE POOR' : null }, a);
      L(W3(SAND[1], 0.52, ZS), { dx: 60, dy: -190 }, 'MANUFACTURED SAND', { side: 1, sub: t >= T.good ? 'CAN BE GOOD · CAN BE POOR' : null }, b); }
    // the load in front of you
    { const a = vis(t, T.clean + 0.2, T.s18, 0.3, 0.4); if (a > 0) { L(W3(SAND[0] - 0.1, 0.02, 2.05), { dx: -30, dy: -120 }, 'CLEAN LOAD', { side: -1, color: COL.teal }, a); const q = env.proj(W3(SAND[0] - 0.1, 0.02, 2.75)); env.tick(q[0], q[1], 20, ease(prog(t, T.clean + 0.2, 0.45)) * a); }
      const b = vis(t, T.silt + 0.1, T.s18, 0.3, 0.4); if (b > 0) { L(W3(SAND[1] + 0.3, 0.02, 2.05), { dx: 120, dy: -110 }, 'SILT · DUST · CLAY', { side: 1, color: COL.red }, b); const q = env.proj(W3(SAND[1] + 0.3, 0.02, 2.75)); env.cross(q[0], q[1], 16, b); }
      L(W3(SAND[1], 0.52, ZS), { dx: 160, dy: -200 }, 'ASK YOUR ENGINEER', { side: 1, color: COL.teal, sub: 'WHICH SAND · HOW TO CHECK EACH LOAD' }, vis(t, T.s17 + 0.2, T.s18, 0.3, 0.4)); }
    // aggregate
    L(W3(AGG, 0.5, ZS), { dx: 80, dy: -140 }, 'AGGREGATE · CLEAN', { side: 1, hot: true, sub: 'OF THE SIZE SPECIFIED' }, vis(t, T.agg + 0.1, T.s19, 0.3, 0.4));
    // water
    { const a = vis(t, T.wrong - 0.1, T.extra, 0.3, 0.35); L(W3(MX, 1.55, MZ), { dx: -110, dy: -120 }, 'WHERE MOST SITE CONCRETE GOES WRONG', { side: -1, color: COL.red }, a);
      const b = vis(t, T.extra + 0.4, T.s23, 0.3, 0.4); L(W3(MX + 0.75, 2.0, MZ + 0.3), { dx: 110, dy: -100 }, 'EXTRA WATER', { side: 1, color: COL.red, sub: t >= T.weaker ? 'EASIER TO POUR · WEAKER' : 'EASIER TO POUR' }, b);
      if (t > T.weaker - 0.1 && t < T.weaker + 0.8) env.ring(W3(MOUTH.x, MOUTH.y, MOUTH.z), t, T.weaker, COL.red, 14, 110);
      const c = vis(t, T.measured, T.s24 + 0.3, 0.3, 0.4); L(W3(MX - 1.05, 0.55, MZ + 0.35), { dx: -120, dy: -120 }, 'MEASURED WATER', { side: -1, color: COL.teal, sub: 'NOT BY THE BUCKET' }, c);
      const d = vis(t, T.bucket, T.s24, 0.25, 0.4); if (d > 0) { const q = env.proj(W3(MX + 0.75, 1.85, MZ + 0.3)); env.cross(q[0], q[1], 18, d); } }
    // gauge boxes (teal) vs loose shovels (red)
    { const a = vis(t, T.boxes + 0.6, T.s26, 0.3, 0.4); L(W3(GEND[1], 0.4, 0), { dx: -60, dy: -150 }, 'BOXES OR BATCHING', { side: -1, color: COL.teal, sub: 'MEASURE EVERYTHING' }, a);
      const b = vis(t, T.shovels, T.s26, 0.25, 0.4); if (b > 0) { const q = env.proj(W3(MX + 1.05, 0.55, MZ + 0.75)); env.cross(q[0], q[1], 18, b); L(q, { dx: 120, dy: -80 }, 'LOOSE SHOVELS', { side: 1, color: COL.red }, b); } }
    // ready-mix: ticket against the order, before the pour
    { L(sheetPoint(ticket, 0.5, 1.0, 0.02), { dx: 60, dy: -230 }, 'READY-MIX TICKET', { side: 1 }, vis(t, T.ticket + 0.3, T.s27, 0.3, 0.4));
      L(sheetPoint(order, 0.5, 1.0, 0.02), { dx: 150, dy: -110 }, 'WHAT WAS ORDERED', { side: 1 }, vis(t, T.ordered + 0.3, T.s27, 0.3, 0.4));
      const a = vis(t, T.poured - 0.3, T.s27 + 0.2, 0.25, 0.4); if (a > 0) { const q = env.proj(W3((CUBE[0] + CUBE[1]) / 2 + 0.1, 0.9, -4.05)); env.ring(q, t, T.poured - 0.3, COL.teal, 10, 70); env.tick(q[0], q[1], 22, ease(prog(t, T.poured - 0.3, 0.45)) * a);
        L(q, { dx: 40, dy: 120 }, 'CHECK BEFORE THE POUR', { side: 1, color: COL.teal }, a * ease(prog(t, T.poured, 0.3))); } }
    // cube samples
    L(W3(6.75, 0.3, -0.95), { dx: 70, dy: -150 }, 'CUBE SAMPLES?', { side: 1, hot: true, sub: 'ASK WHETHER TO TAKE THEM FOR TESTING' }, vis(t, T.cube + 0.2, T.s28, 0.3, 0.4));
    // curing
    { L(W3(MEM[0], 0.3, -1.9), { dx: 120, dy: -170 }, 'KEEP IT MOIST', { side: 1, color: COL.teal, sub: 'WHILE IT GAINS STRENGTH' }, vis(t, T.moist + 0.2, T.s30, 0.3, 0.4));
      L(W3(MEM[1], 1.25, -1.9), { dx: 150, dy: -60 }, 'HOW LONG? → YOUR ENGINEER', { side: 1, color: COL.teal }, vis(t, T.long - 0.2, T.s30, 0.3, 0.4)); }
    // confirm
    L(W3(MX, 1.55, MZ), { dx: 120, dy: -150 }, 'EVERY CONCRETE DETAIL → ENGINEER', { side: 1, color: COL.teal }, vis(t, T.eng30 - 0.2, Math.min(T.plinth, end), 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['TRAVEL', 'TURN', 'UNFOLD'],
    keys: [
      K(from, 23, { dx: -2.4, fy: 0.6, fz: -0.6, yaw: -24, pitch: 30, dist: 30, ty: 580 }),
      K(T.name[0], 23, { dx: -5.0, fy: 0.5, fz: -0.4, yaw: -26, pitch: 29, dist: 21, tx: 1170, ty: 600 }),
      K(T.s3 + 0.6, 23, { dx: -1.6, fy: 0.7, fz: -0.8, yaw: -26, pitch: 28, dist: 21, tx: 1170, ty: 600 }),
      K(tMixed, 23, { dx: 2.0, fy: 0.8, fz: -1.2, yaw: -27, pitch: 27, dist: 19, tx: 1170, ty: 600 }),
      K(T.s4 + 0.3, 23, { dx: 3.4, fy: 0.6, fz: -1.3, yaw: -27, pitch: 26, dist: 16.5, tx: 1170, ty: 600 }),
      K(T.M - 0.6, 23, { dx: 3.8, fy: 0.3, fz: -0.2, yaw: -22, pitch: 38, dist: 18.5, tx: 1170, ty: 580 }),
      K(T.s8, 23, { dx: 6.2, fy: 0.6, fz: -1.1, yaw: -26, pitch: 30, dist: 23, tx: 1180, ty: 600 }),
      K(T.s9, 23, { dx: 4.8, fy: 0.8, fz: -1.1, yaw: -26, pitch: 29, dist: 25, tx: 1180, ty: 600 }),
      K(T.s10 - 1.3, 23, { dx: 4.8, fy: 0.8, fz: -1.1, yaw: -26, pitch: 29, dist: 24.6, tx: 1180, ty: 600 }),   // review: hold (was drifting off the members)
      K(T.s10, 23, { dx: -5.6, fy: 0.5, fz: -1.6, yaw: -26, pitch: 30, dist: 21, tx: 1170, ty: 600 }),
      K(T.cement - 0.2, 23, { dx: -8.1, fy: 0.5, fz: -2.4, yaw: -26, pitch: 34, dist: 15, tx: 1170, ty: 620 }),
      K(T.s12, 23, { dx: -6.0, fy: 0.4, fz: -2.2, yaw: -26, pitch: 30, dist: 17, tx: 1170, ty: 620 }),
      K(T.s14, 23, { dx: -6.0, fy: 0.2, fz: 0.3, yaw: -22, pitch: 40, dist: 19, tx: 1170, ty: 580 }),
      K(T.s17 + 0.5, 23, { dx: -5.8, fy: 0.2, fz: 0.2, yaw: -22, pitch: 39, dist: 18, tx: 1170, ty: 580 }),
      K(T.s18, 23, { dx: -3.8, fy: 0.4, fz: -2.2, yaw: -26, pitch: 30, dist: 16, tx: 1170, ty: 620 }),
      K(T.s19, 23, { dx: 0.5, fy: 0.9, fz: -1.4, yaw: -26, pitch: 26, dist: 17, tx: 1170, ty: 620 }),
      K(T.extra - 0.3, 23, { dx: 0.9, fy: 1.1, fz: -1.4, yaw: -26, pitch: 24, dist: 14.5, tx: 1170, ty: 620 }),
      K(T.s23 + 0.5, 23, { dx: 0.4, fy: 0.9, fz: -1.3, yaw: -26, pitch: 25, dist: 15.5, tx: 1170, ty: 620 }),
      K(T.s24, 23, { dx: -2.6, fy: 0.6, fz: -0.8, yaw: -25, pitch: 30, dist: 21, tx: 1180, ty: 600 }),
      K(T.s26 - 1.25, 23, { dx: -2.4, fy: 0.6, fz: -0.8, yaw: -25, pitch: 30, dist: 20.6, tx: 1180, ty: 600 }),   // review: hold on the gauge boxes
      K(T.s26, 23, { dx: 4.1, fy: 0.8, fz: -3.3, yaw: -24, pitch: 29, dist: 17, tx: 1200, ty: 620 }),
      K(T.s27, 23, { dx: 6.8, fy: 0.4, fz: -1.4, yaw: -26, pitch: 31, dist: 15, tx: 1170, ty: 620 }),
      K(T.s28 + 0.3, 23, { dx: 7.3, fy: 0.6, fz: -1.7, yaw: -26, pitch: 30, dist: 16.5, tx: 1170, ty: 620 }),
      K(T.s30 - 0.9, 23, { dx: 7.2, fy: 0.6, fz: -1.7, yaw: -26, pitch: 30, dist: 17, tx: 1170, ty: 620 }),
      K(T.s30 + 0.5, 23, { dx: 0.5, fy: 0.6, fz: -1.2, yaw: -23, pitch: 31, dist: 34, tx: 1190, ty: 600 }),
      K(T.plinth - 0.4, 23, { dx: 6.0, fy: 0.6, fz: -1.0, yaw: -24, pitch: 30, dist: 31, tx: 1190, ty: 600 }),
      K(Math.max(T.plinth + 1.3, to - 0.3), 23, { dx: 8.0, fy: 0.6, fz: -1.0, yaw: -24, pitch: 30, dist: 30, tx: 1190, ty: 600 }),
    ],
    heads: [
      [from, 'Concrete is a *mix*.', 'Cement, sand, coarse aggregate and water.'],
      [T.s3, 'Right mix, real *strength*.'],
      [T.s4, 'The wrong mix *looks* the same.', 'On the day you cannot tell. But it isn’t.'],
      [T.s5, 'The *grade* is designed strength.', 'Often the letter M followed by a number.'],
      [T.s8, 'Your *engineer* sets the grade.', 'Which grade each part needs, and the mix that achieves it.'],
      [T.s9, 'Never changed on *site*.', 'Not because a mason says everyone uses it.'],
      [T.s10, 'Now the *ingredients*.'],
      [T.s11, '*Cement*, as specified.', 'The type and grade specified, fresh, and stored dry.'],
      [T.s12, 'River or manufactured *sand*.', 'Both can be good, and both can be poor.'],
      [T.s14, 'Check the *load*.', 'Is it clean? Is there a lot of silt, dust or clay?'],
      [T.s18, 'Clean *aggregate*, right size.'],
      [T.s19, 'Then *water*.', 'This is where most site concrete goes wrong.'],
      [T.s23, '*Measure* the water.', 'Not by the bucket whenever the mix feels stiff.'],
      [T.s24, 'Measure *everything*.', 'Boxes or batching, not loose shovels.'],
      [T.s26, 'Check the *ticket*.', 'Ready-mix: the delivery ticket against the order, before the pour.'],
      [T.s27, 'Ask about *cube* samples.'],
      [T.s28, 'Keep it *moist*.', 'While it gains strength. Your engineer will tell you how long.'],
      [T.s30, 'Ask your *engineer*.', 'Confirm every concrete detail.'],
      [T.s31, 'Next, the *plinth*.'],
    ],
    figs: [
      [from, 'The mix line: four ingredients ride into the mixer · not to scale'],
      [T.s5, 'Grade = the strength the concrete is designed to reach · no numbers shown'],
      [T.s10, 'Ingredients at the store · sample labels only · not to scale'],
      [T.s19, 'Water: measured, not added by the bucket'],
      [T.s24, 'Gauge boxes, ready-mix ticket, cube moulds · sample documents'],
      [T.s28, 'Curing a fresh footing · not to scale'],
    ],
    notes: [
      [T.s5 + 0.5, T.s10, '[GRADE + MIX: CONFIRM WITH YOUR ENGINEER]'],
      [T.s12 + 0.5, T.s19, '[SAND + LOAD CHECKS: ASK YOUR ENGINEER]'],
      [T.s20 + 0.5, T.s28, '[WATER, BATCHING, TICKET + CUBE TESTS: CONFIRM WITH YOUR ENGINEER]'],
      [T.s28 + 0.5, to, '[CURING TIME + METHOD: ASK YOUR ENGINEER]'],
    ],
    words: ['mix', 'grade', 'engineer', 'cement', 'sand', 'aggregate', 'water', 'measure', 'ticket', 'moist'],
  };
}
