// S36 · Flooring and the tap test — lead verb CUT (manual + teardown), support SNAP + TURN.
// Script: scripts/M01/part_8.md § S36. Station 36 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S36_1–3   the house plan, walls CUT at low height (hatched brick caps), tiled floors; the floor outline lights on "floor";
//             room labels print room by room; a sample "showroom photo" card stands in the front row → red cross (one photo = mistake)
//   S36_4–9   two sample tiles SNAP in the front row, VITRIFIED / CERAMIC, same top; on "differently" each is CUT and the front strip
//             slides away: dense fine hatch vs lighter open body; a water drop sits on each — beads on one, soaks into the other
//             ("generally"; [CONFIRM WITH YOUR TILER / ENGINEER]); "often used on walls" callout
//   S36_10–15 top-down on the plan: orange footfall paths (TURN flow lines) through living + passage; water-blue zones on kitchen,
//             wash, bath; "most feet" / "most water" callouts; "a tile made for that job"
//   S36_16–19 finish: a glossy sample tilts, a highlight sweeps; faint scratches; a drop slides → red SLIPPERY WHEN WET;
//             a matt gripping sample snaps beside it → teal A SURFACE THAT GRIPS ([CONFIRM WITH YOUR TILER])
//   S36_20–23 the laying, in section (CUT): base, bed, tile SNAP in order, numbered manual callouts; red hollow pocket under the
//             tile (mistake) → a second specimen with a full bed, teal FULL BED · NO EMPTY POCKETS (fix)
//   S36_24–29 the tap test on the living-room floor: an orange coin hops tile to tile; solid taps pulse grey; one tile rings
//             with a red drum-like ripple; a chalk X is drawn on it ([CONFIRM WITH YOUR TILER / ENGINEER])
//   S36_30–33 joints light up (filled · even · straight, teal); camera drops to a low angle; one tile standing proud catches the light (red)
//   S36_34–36 the final payment (orange) waits behind three teal checks; "how will each marked tile be fixed?"; teal: engineer decides
//   S36_37    bridge: the kitchen floor takes the orange
// After `to` the station keeps the settled plan (walls cut, tiled floors, room labels); samples, overlays, coin and marks are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, secBox, cut, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, hatchTex, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.opacity = a; }); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const brass = std('#D8C9A4', 0.45, { metalness: 0.4 });

  // ---------- the plan: plinth, mortar bed, tiled floors, brick walls CUT at low height ----------
  const PL = 0.26, BT = 0.28, TT = 0.035, FT = BT + TT, WC = 0.62;      // plinth top, bed top, tile thickness, floor top, wall cut height
  const house = new THREE.Group(); root.add(house);
  house.add(span(-4.42, 4.42, 0, PL, -4.62, -0.68, MAT.plinthBase, 0.03));
  house.add(span(-4.36, 4.36, PL, BT, -4.56, -0.74, MAT.mortar, 0.005));
  const ROOMS = {
    living: { x: [-4.24, -1.06], z: [-4.44, -0.86], name: 'LIVING' }, passage: { x: [-0.94, 0.14], z: [-4.44, -0.86], name: 'PASSAGE' },
    kitchen: { x: [0.26, 2.54], z: [-4.44, -2.66], name: 'KITCHEN' }, wash: { x: [2.66, 4.24], z: [-4.44, -2.66], name: 'WASH' },
    bed: { x: [0.26, 2.84], z: [-2.54, -0.86], name: 'BEDROOM' }, bath: { x: [2.96, 4.24], z: [-2.54, -0.86], name: 'BATH' } };
  const cen = (r) => [(r.x[0] + r.x[1]) / 2, (r.z[0] + r.z[1]) / 2];
  const grid = (nx, nz, a) => (x, w, h) => { x.strokeStyle = MAT.tileLine(a); x.lineWidth = 3; x.beginPath();
    for (let i = 1; i < nx; i++) { x.moveTo((w * i) / nx, 0); x.lineTo((w * i) / nx, h); } for (let j = 1; j < nz; j++) { x.moveTo(0, (h * j) / nz); x.lineTo(w, (h * j) / nz); } x.stroke(); };
  // every room but the living room: one tile slab + printed joints
  ['passage', 'kitchen', 'wash', 'bed', 'bath'].forEach((k) => { const r = ROOMS[k]; const w = r.x[1] - r.x[0], d = r.z[1] - r.z[0];
    house.add(span(r.x[0], r.x[1], BT, FT, r.z[0], r.z[1], MAT.tile, 0.004));
    const g = printPlane(w, d, grid(Math.max(2, Math.round(w / 0.52)), Math.max(2, Math.round(d / 0.52)), 0.5), { px: 90 }); const [cx, cz] = cen(r); g.position.set(cx, FT + 0.003, cz); house.add(g); });
  // living room: separate tiles (the tap test happens here)
  const LV = ROOMS.living, NX = 6, NZ = 7, SXs = (LV.x[1] - LV.x[0]) / NX, SZs = (LV.z[1] - LV.z[0]) / NZ, GJ = 0.016;
  const tiles = []; const tileXZ = (i, j) => [LV.x[0] + SXs * (i + 0.5), LV.z[0] + SZs * (j + 0.5)];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const [x, z] = tileXZ(i, j); const b = block(SXs - GJ, TT, SZs - GJ, MAT.tile, { r: 0.006, at: V(x, BT + TT / 2, z) }); house.add(b); tiles.push(b); }
  const tileAt = (i, j) => tiles[j * NX + i];
  const HOL = [2, 4], PRD = [3, 1];                                       // the hollow tile · the tile standing proud
  { const p = tileAt(...PRD); p.position.y += 0.022; }
  // walls (secBox) built tall, then CUT horizontally at WC: hatched brick caps on top
  const wallG = new THREE.Group(); house.add(wallG); const WT = 0.06;
  const wall = (along, c, a0, a1, gaps = []) => { const cuts = [a0, ...gaps.flat(), a1];
    for (let k = 0; k < cuts.length; k += 2) { const p0 = cuts[k], p1 = cuts[k + 1]; if (p1 - p0 < 0.02) continue;
      wallG.add(along === 'x' ? secBox([p0, PL, c - WT], [p1, 1.4, c + WT], MAT.brick, MAT.brickCut) : secBox([c - WT, PL, p0], [c + WT, 1.4, p1], MAT.brick, MAT.brickCut)); } };
  wall('x', -4.5, -4.36, 4.36); wall('x', -0.8, -4.36, 4.36, [[-3.2, -2.45], [-0.85, 0.05]]);
  wall('z', -4.3, -4.44, -0.86); wall('z', 4.3, -4.44, -0.86);
  wall('z', -1.0, -4.44, -0.86, [[-2.95, -2.3]]); wall('z', 0.2, -4.44, -0.86, [[-3.85, -3.25], [-2.0, -1.4]]);
  wall('x', -2.6, 0.26, 4.24, [[3.2, 3.75]]); wall('z', 2.6, -4.44, -2.66, [[-3.7, -3.1]]); wall('z', 2.9, -2.54, -0.86, [[-2.2, -1.65]]);
  cut(wallG, { axis: 'y', at: WC, keep: -1 });
  // floor outline (lights on "floor"), room labels (printed room by room)
  const outline = new THREE.Group(); [[-4.36, -4.56, 4.36, -4.56], [4.36, -4.56, 4.36, -0.74], [4.36, -0.74, -4.36, -0.74], [-4.36, -0.74, -4.36, -4.56]]
    .forEach(([a, b, c, d]) => outline.add(printLine(a, b, c, d, 0.05, PP.label, 0.999, WC + 0.006))); root.add(outline);
  const labelOrder = ['living', 'passage', 'kitchen', 'wash', 'bed', 'bath'];
  const labels = labelOrder.map((k) => { const r = ROOMS[k]; const [cx, cz] = cen(r); const s = printText(r.name, { size: k === 'passage' ? 0.15 : 0.24, weight: 600, spacing: 0.12, color: PAL.ink, up: k === 'passage' ? 'far' : 'back' });
    s.position.set(cx, FT + 0.007, k === 'living' ? r.z[0] + 0.45 : cz); s.material.opacity = 0; root.add(s); return s; });

  // ---------- S36_3 mistake: one showroom photo (sample card, front row left) ----------
  const ZS = 2.7;
  const photo = unfoldSheet({ w: 1.3, h: 0.95, angle: 72, base: 0.4, px: 220, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.12); x.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.62); x.strokeStyle = ink(0.45); x.lineWidth = 2; x.beginPath();
    for (let i = 0; i <= 6; i++) { x.moveTo(w * (0.08 + 0.14 * i), h * 0.72); x.lineTo(w * (0.38 + 0.04 * i), h * 0.3); } for (let j = 0; j < 4; j++) { const y = h * (0.72 - j * 0.11); const k = j / 4; x.moveTo(w * (0.08 + 0.3 * k), y); x.lineTo(w * (0.92 - 0.3 * k), y); } x.stroke();
    x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('SHOWROOM PHOTO', w * 0.08, h * 0.83); x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.94); } });
  photo.position.set(-6.4, 0, ZS - 0.4); root.add(photo);

  // ---------- S36_4–9: two sample tiles, CUT open (front strip slides away) ----------
  const capV = std('#FFFFFF', 0.85, { map: hatchTex('#8C9AA3', 'rgba(21,21,21,0.5)', 14, 2) });          // denser body: fine, tight hatch
  const capC = std('#FFFFFF', 0.95, { map: hatchTex('#D7C3A6', 'rgba(21,21,21,0.26)', 4, 2.5) });          // lighter body: open hatch
  const waterMat = () => new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.12, transparent: true, opacity: 0.9 });
  const SXp = [1.3, 3.9], SH = 0.22, CZ = 0.15;
  const samples = SXp.map((sx, i) => { const g = new THREE.Group(); g.position.set(sx, 0, ZS); root.add(g);
    const back = new THREE.Group(), front = new THREE.Group(); g.add(back, front); const cap = i ? capC : capV;
    back.add(secBox([-0.9, 0, -0.9], [0.9, SH, 0.9], MAT.tile, cap)); front.add(secBox([-0.9, 0, -0.9], [0.9, SH, 0.9], MAT.tile, cap));
    cut(back, { axis: 'z', at: CZ, keep: -1 }); cut(front, { axis: 'z', at: CZ, keep: 1 });
    const fm = []; front.traverse((o) => { if (!o.isMesh) return; const cl = (m) => { const c = m.clone(); c.transparent = true; fm.push(c); return c; }; o.material = Array.isArray(o.material) ? o.material.map(cl) : cl(o.material); });
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), waterMat()); drop.scale.set(1, 0.55, 1); drop.position.set(-0.2, SH + 0.06, -0.35); g.add(drop);
    const soak = new THREE.Mesh(new THREE.PlaneGeometry(1.0, SH), new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0, depthWrite: false })); soak.position.set(-0.2, SH / 2, CZ + 0.006); g.add(soak);
    const name = printText(i ? 'CERAMIC' : 'VITRIFIED', { size: 0.26, weight: 600, spacing: 0.14, color: PAL.ink }); name.position.set(0, 0.005, 1.35); name.material.opacity = 0; g.add(name);
    return { g, back, front, fm, drop, soak, name }; });

  // ---------- S36_16–19: gloss vs grip ----------
  const glossMat = std(PP.tile, 0.08, { metalness: 0.15 });
  const gloss = new THREE.Group(); gloss.position.set(1.5, 0, ZS); root.add(gloss); const glossT = new THREE.Group(); gloss.add(glossT);
  glossT.add(block(1.8, 0.12, 1.8, glossMat, { r: 0.015, at: V(0, 0.06, 0) }));
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.76), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  shine.rotation.x = -Math.PI / 2; shine.position.y = 0.124; glossT.add(shine);
  const scratches = new THREE.Group(); [[-0.6, -0.4, -0.1, -0.55], [0.1, 0.3, 0.55, 0.12], [-0.3, 0.5, 0.2, 0.62]].forEach(([a, b, c, d]) => scratches.add(printLine(a, b, c, d, 0.012, PAL.ink, 0.6, 0.123))); glossT.add(scratches);
  const slide = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), waterMat()); slide.scale.set(1.3, 0.5, 1); glossT.add(slide);
  const grip = new THREE.Group(); grip.position.set(4.2, 0, ZS); root.add(grip);
  grip.add(block(1.8, 0.12, 1.8, std(PP.tile, 1.0), { r: 0.015, at: V(0, 0.06, 0) }));
  { const st = printPlane(1.74, 1.74, (x, w, h) => { const r = env.kit.rng(36); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(21,21,21,${0.08 + r() * 0.12})`; x.fillRect(r() * w, r() * h, 3, 3); } }, { px: 110 }); st.position.y = 0.124; grip.add(st); }
  const gName = [['GLOSSY', gloss], ['MATT · GRIP', grip]].map(([s, g]) => { const n = printText(s, { size: 0.24, weight: 600, spacing: 0.14, color: PAL.ink }); n.position.set(0, 0.005, 1.35); n.material.opacity = 0; g.add(n); return n; });

  // ---------- S36_20–23: the laying, in section (CUT): base · bed · tile; hollow pocket vs full bed ----------
  const spec = (xc, pocket) => { const g = new THREE.Group(); g.position.set(xc, 0, ZS); root.add(g); const L = { base: [], bed: [], tile: [] };
    const sb = (arr, a, b, m, c) => { const o = secBox(a, b, m, c); g.add(o); arr.push(o); };
    sb(L.base, [-1.1, 0, -0.6], [1.1, 0.28, 0.5], MAT.slab, MAT.slabCut);
    if (pocket) { sb(L.bed, [-1.1, 0.28, -0.6], [-0.25, 0.4, 0.5], MAT.mortar, MAT.pccCut); sb(L.bed, [0.45, 0.28, -0.6], [1.1, 0.4, 0.5], MAT.mortar, MAT.pccCut); sb(L.bed, [-0.25, 0.28, -0.6], [0.45, 0.3, 0.5], MAT.mortar, MAT.pccCut); }
    else sb(L.bed, [-1.1, 0.28, -0.6], [1.1, 0.4, 0.5], MAT.mortar, MAT.pccCut);
    sb(L.tile, [-1.1, 0.4, -0.6], [1.1, 0.48, 0.5], MAT.tile, capV);
    cut(g, { axis: 'z', at: 0.3, keep: -1 }); return { g, L }; };
  const specA = spec(1.4, true), specB = spec(4.2, false);

  // ---------- S36_24–33: the tap test on the living floor ----------
  const coin = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 36), M.orange); c.castShadow = true; c.rotation.z = 0.55; coin.add(c); } root.add(coin);
  const coinMesh = coin.children[0];
  const TAPS = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [4, 4], [3, 4], [2, 4]];
  const tA = at('S36_26', 'tap'), tH = at('S36_28', 'hollow');
  const tapT = TAPS.map((_, k) => lerp(tA, tH, k / (TAPS.length - 1)));
  const xH = tileXZ(...HOL);
  const chalkX = new THREE.Group(); { const s = 0.17; chalkX.add(printLine(-s, -s, s, s, 0.035, PAL.ink, 0.999, 0), printLine(-s, s, s, -s, 0.035, PAL.ink, 0.999, 0)); }
  chalkX.position.set(xH[0], FT + 0.004, xH[1]); root.add(chalkX);
  const joints = printPlane(LV.x[1] - LV.x[0], LV.z[1] - LV.z[0], (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 5; x.beginPath();
    for (let i = 1; i < NX; i++) { x.moveTo((w * i) / NX, 0); x.lineTo((w * i) / NX, h); } for (let j = 1; j < NZ; j++) { x.moveTo(0, (h * j) / NZ); x.lineTo(w, (h * j) / NZ); } x.stroke(); }, { px: 100 });
  { const [cx, cz] = cen(LV); joints.position.set(cx, FT + 0.004, cz); joints.material.opacity = 0; root.add(joints); }
  // the tile standing proud: a bright sliver on its lit edge (grazing light)
  const xP = tileXZ(...PRD); const edge = new THREE.Mesh(new THREE.PlaneGeometry(SXs - GJ, TT + 0.022), new THREE.MeshBasicMaterial({ color: '#FFF6E0', transparent: true, opacity: 0, depthWrite: false }));
  edge.position.set(xP[0], BT + (TT + 0.022) / 2 + 0.011, xP[1] + (SZs - GJ) / 2 + 0.004); root.add(edge);
  const glint = printLine(xP[0] - (SXs - GJ) / 2, xP[1] + (SZs - GJ) / 2 - 0.02, xP[0] + (SXs - GJ) / 2, xP[1] + (SZs - GJ) / 2 - 0.02, 0.05, '#FFF6E0', 0.999, FT + 0.022 + 0.003); root.add(glint);

  // ---------- S36_10–15: feet (orange flow lines) and water (blue zones) ----------
  const up = V(0, 1, 0), FY = FT + 0.012;
  const feet = new THREE.Group(); root.add(feet);
  [[V(-2.7, FY, -0.95), V(-2.7, FY, -1.8), V(-2.2, FY, -2.45), V(-1.3, FY, -2.62), V(-0.45, FY, -2.62)],
   [V(-0.45, FY, -0.95), V(-0.45, FY, -2.0), V(-0.45, FY, -3.2), V(-0.4, FY, -4.15)],
   [V(-3.7, FY, -1.6), V(-3.3, FY, -3.2), V(-2.2, FY, -3.7), V(-1.5, FY, -3.0)]]
    .forEach((pts) => feet.add(flowLine(pts, { color: PP.orange, width: 0.09, dash: 0.24, gap: 0.12, normal: up, arrows: 2, opacity: 0.999 })));
  const wetZone = (r) => { const w = r.x[1] - r.x[0], d = r.z[1] - r.z[0]; const p = printPlane(w, d, (x, W, H) => { x.fillStyle = 'rgba(47,159,216,0.34)'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(47,159,216,0.95)'; x.lineWidth = 6; x.strokeRect(3, 3, W - 6, H - 6);
    x.fillStyle = 'rgba(47,159,216,0.8)'; for (let k = 0; k < 5; k++) { const cx = W * (0.2 + 0.15 * k), cy = H * (0.75 - 0.1 * (k % 2)), s = Math.min(W, H) * 0.06; x.beginPath(); x.moveTo(cx, cy - s * 1.6); x.quadraticCurveTo(cx + s, cy, cx, cy + s * 0.8); x.quadraticCurveTo(cx - s, cy, cx, cy - s * 1.6); x.fill(); } }, { px: 90 });
    const [cx, cz] = cen(r); p.position.set(cx, FT + 0.005, cz); p.material.opacity = 0; root.add(p); return p; };
  const wet = [ROOMS.kitchen, ROOMS.wash, ROOMS.bath].map(wetZone);
  const wetT = [at('S36_14', 'kitchen'), at('S36_14', 'wash'), at('S36_14', 'bathrooms')];

  // ---------- S36_34: the final payment (demo blocks, no amounts) ----------
  const payG = new THREE.Group(); payG.position.set(5.6, 0, 1.45); root.add(payG);
  const pay = [0, 1].map((i) => { const b = block(0.9, 0.22, 0.65, MAT.budget[0], { r: 0.025, at: V(0, 0.11 + i * 0.24, 0) }); payG.add(b); return b; });
  const payName = printText('FINAL PAYMENT · TILER', { size: 0.2, weight: 600, spacing: 0.14, color: PP.label }); payName.position.set(0, 0.005, 0.95); payName.material.opacity = 0; payG.add(payName);
  // kitchen outline (bridge)
  const kitOut = new THREE.Group(); { const r = ROOMS.kitchen, y = FT + 0.009; [[r.x[0], r.z[0], r.x[1], r.z[0]], [r.x[1], r.z[0], r.x[1], r.z[1]], [r.x[1], r.z[1], r.x[0], r.z[1]], [r.x[0], r.z[1], r.x[0], r.z[0]]]
    .forEach(([a, b, c, d]) => kitOut.add(printLine(a, b, c, d, 0.07, PP.orange, 0.999, y))); } root.add(kitOut);

  // ---------- cue times ----------
  const T = {
    floor: at('S36_1', 'floor'), room0: at('S36_3', 'room', 0), room1: at('S36_3', 'room', 1), photo: at('S36_3', 'photo'),
    s4: at('S36_4'), vit: at('S36_5', 'vitrified'), cer: at('S36_5', 'ceramic'), diff: at('S36_7', 'differently'), water8: at('S36_8', 'water'), walls: at('S36_9', 'walls'),
    s10: at('S36_10'), walk: at('S36_11', 'walk'), water12: at('S36_12', 'water'), feet: at('S36_13', 'feet'), s14: at('S36_14'), job: at('S36_15', 'job'),
    s16: at('S36_16'), glossy: at('S36_17', 'glossy'), rich: at('S36_17', 'rich'), scr: at('S36_18', 'scratches'), slip: at('S36_18', 'slippery'), grips: at('S36_19', 'grips'),
    s20: at('S36_20'), laying: at('S36_21', 'laying'), badly: at('S36_22', 'badly'), bond: at('S36_23', 'bond'), pockets: at('S36_23', 'pockets'),
    s24: at('S36_24'), coin: at('S36_26', 'coin'), dull: at('S36_27', 'dull'), drum: at('S36_28', 'drum'), chalk: at('S36_29', 'chalk'),
    s30: at('S36_30'), filled: at('S36_31', 'filled'), low: at('S36_32', 'low'), proud: at('S36_33', 'proud'), light: at('S36_33', 'light'),
    s34: at('S36_34'), payment: at('S36_34', 'payment'), fixed: at('S36_35', 'fixed'), eng: at('S36_36', 'engineer'), s37: at('S36_37'), kitchen: at('S36_37', 'kitchen'),
  };

  function update(t) {
    const on = t >= from, live = on && t < to;
    // plan: always there (the part opener ends on it)
    setOp(outline, live ? vis(t, T.floor, T.s4, 0.4, 0.5) : 0);
    labels.forEach((s, i) => op(s, on ? 0.95 * ease(prog(t, lerp(T.room0, T.room1 + 0.2, i / (labels.length - 1)), 0.5)) : 0));
    // showroom photo
    { const a = live ? vis(t, T.photo - 0.6, T.s4 + 0.3, 0.4, 0.4) : 0; photo.visible = a > 0.01; photo.scale.set(1, Math.max(0.001, a), 1); }
    // samples: snap in, cut open on "differently", drops on "water", sink on S36_10
    samples.forEach((S, i) => { const t0 = i ? T.cer : T.vit, sink = ease(prog(t, T.s10 + 0.2, 0.6));
      const u = live ? (t - (t0 - 0.15)) / 0.5 : -1; S.g.visible = u > 0 && sink < 0.999; if (!S.g.visible) return; snap(S.g, Math.min(1, u), { drop: 0.9, settle: 0.02 }); S.g.scale.set(1, Math.max(0.001, 1 - sink), 1);
      const c = ease(prog(t, T.diff + i * 0.15, 0.9)); S.front.position.set(0, 0, 0.9 * c); S.fm.forEach((m) => (m.opacity = 1 - c)); S.front.visible = c < 0.995;
      op(S.name, ease(prog(t, t0, 0.4)) * 0.95);
      const d = ease(prog(t, T.water8 - 0.2 + i * 0.2, 0.4)); S.drop.visible = d > 0.01; const soakU = i ? ease(prog(t, T.water8 + 0.7, 1.6)) : 0;
      S.drop.position.y = SH + 0.06 + 0.6 * (1 - d); const ds = Math.max(0.001, 1 - soakU * 0.92); S.drop.scale.set(ds, 0.55 * ds, ds);
      S.soak.visible = soakU > 0.01; S.soak.material.opacity = 0.5 * soakU; S.soak.scale.y = Math.max(0.001, soakU); S.soak.position.y = SH - (SH * soakU) / 2; });
    // feet + water zones
    setOp(feet, live ? vis(t, T.walk, T.s16 + 0.2, 0.5, 0.5) : 0);
    wet.forEach((p, i) => op(p, live ? Math.max(ease(prog(t, T.water12, 0.5)) * 0.55, ease(prog(t, wetT[i], 0.4))) * (1 - ease(prog(t, T.s16 - 0.2, 0.5))) : 0));
    // gloss vs grip
    { const end = ease(prog(t, T.s20, 0.5)); const u = live ? (t - (T.glossy - 0.2)) / 0.5 : -1; gloss.visible = u > 0 && end < 0.999;
      if (gloss.visible) { snap(gloss, Math.min(1, u), { drop: 0.8, settle: 0.02 }); gloss.scale.set(1, Math.max(0.001, 1 - end), 1);
        const tilt = ease(prog(t, T.glossy + 0.3, 0.8)); glossT.rotation.set(-0.07 * tilt, 0, -0.09 * tilt); op(gName[0], 0.95 * ease(prog(t, T.glossy, 0.4)));
        const sw = prog(t, T.rich - 0.1, 1.1); shine.material.opacity = 0.55 * Math.sin(Math.PI * sw); shine.visible = sw > 0 && sw < 1; shine.position.x = lerp(-0.85, 0.85, sw);
        scratches.visible = t >= T.scr; scratches.children.forEach((m) => (m.material.opacity = 0.6 * ease(prog(t, T.scr, 0.5))));
        const s = prog(t, T.slip, 1.4); slide.visible = t >= T.slip - 0.3; slide.position.set(lerp(-0.6, 0.62, ease(s)), 0.12 + 0.05, 0.1); } }
    { const end = ease(prog(t, T.s20, 0.5)); const u = live ? (t - (T.grips - 0.2)) / 0.5 : -1; grip.visible = u > 0 && end < 0.999;
      if (grip.visible) { snap(grip, Math.min(1, u), { drop: 0.8, settle: 0.02 }); grip.scale.set(1, Math.max(0.001, 1 - end), 1); op(gName[1], 0.95 * ease(prog(t, T.grips, 0.4))); } }
    // section specimens: layers snap in order; sink on S36_24
    { const end = ease(prog(t, T.s24 - 0.1, 0.5)); [[specA, [T.s20 + 0.4, T.laying - 0.1, T.laying + 0.2]], [specB, [T.bond, T.bond + 0.28, T.bond + 0.56]]].forEach(([S, ts]) => { S.g.visible = live && t >= ts[0] - 0.1 && end < 0.999; if (!S.g.visible) return;
      S.g.scale.set(1, Math.max(0.001, 1 - end), 1); ['base', 'bed', 'tile'].forEach((k, li) => S.L[k].forEach((o) => pop(o, t, ts[li], 0.45, 0.7))); }); }
    // coin: hovers in on S36_24, hops tile to tile, rests on the hollow tile; orange while the tap test is the idea
    { const a = live ? vis(t, T.s24 + 0.3, T.s30 + 0.4, 0.4, 0.5) : 0; coin.visible = a > 0.01; coinMesh.material = t < T.s30 ? M.orange : brass;
      let p = tileXZ(...TAPS[0]), y = FT + 0.45 * (1 - ease(prog(t, T.s24 + 0.3, 0.8))) + 0.25 * (1 - ease(prog(t, tA - 0.6, 0.6)));
      for (let k = 1; k < TAPS.length; k++) { const u = prog(t, tapT[k - 1], tapT[k] - tapT[k - 1]); if (u <= 0) break; const q0 = tileXZ(...TAPS[k - 1]), q1 = tileXZ(...TAPS[k]);
        p = [lerp(q0[0], q1[0], ease(u)), lerp(q0[1], q1[1], ease(u))]; if (u < 1) y = FT + 0.22 * Math.sin(Math.PI * u); }
      if (t > tH) { const ph = ((t - tH) / 0.35) % 1; y = FT + (t < T.chalk ? 0.08 * Math.abs(Math.sin(Math.PI * ph)) : 0.12 * ease(prog(t, T.chalk, 0.4))); if (t > T.chalk) p = [xH[0] + 0.45 * ease(prog(t, T.chalk, 0.5)), xH[1]]; }
      coin.position.set(p[0], y + 0.07, p[1]); coin.scale.setScalar(Math.max(0.001, a)); }
    { const u = live ? ease(prog(t, T.chalk + 0.1, 0.6)) : 0; chalkX.visible = u > 0.01; chalkX.scale.set(Math.max(0.001, u), 1, Math.max(0.001, u)); }
    op(joints, live ? 0.85 * vis(t, at('S36_30', 'joints'), T.low + 0.2, 0.5, 0.5) : 0);
    { const a = live ? vis(t, T.light - 0.2, T.s34 + 0.2, 0.4, 0.5) : 0; edge.visible = glint.visible = a > 0.01; edge.material.opacity = 0.95 * a; glint.material.opacity = 0.9 * a; }
    // payment + kitchen bridge
    { const u = live ? (t - (T.s34 + 0.2)) / 0.5 : -1, gone = ease(prog(t, T.s37, 0.6)); payG.visible = u > 0 && gone < 0.999; if (payG.visible) { pay.forEach((b, i) => pop(b, t, T.s34 + 0.2 + i * 0.15, 0.45, 0.7)); op(payName, 0.95 * ease(prog(t, T.s34 + 0.4, 0.4)) * (1 - gone));
      payG.scale.set(1, Math.max(0.001, 1 - gone), 1); const m = t >= T.payment && t < at('S36_35') ? M.orange : MAT.budget[0]; pay.forEach((b) => (b.material = m)); } }   // a prop: sinks away before the kitchen takes the orange
    setOp(kitOut, live ? ease(prog(t, T.kitchen - 0.1, 0.5)) * (1 - ease(prog(t, to - 0.5, 0.5))) : 0);
  }

  // ---------- 2D: manual callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, proj = env.proj;
    // S36_3: one showroom photo (mistake)
    { const a = vis(t, T.photo + 0.2, T.s4 + 0.2, 0.3, 0.35); if (a > 0) { const q = proj(sheetPoint(photo, 0.5, 0.5, 0.04)); env.cross(q[0], q[1], 26, a * ease(prog(t, T.photo + 0.2, 0.4)), COL.red, 6);
      L(sheetPoint(photo, 0.5, 1.0, 0.02), { dx: 60, dy: -110 }, 'ONE SHOWROOM PHOTO', { side: 1, color: COL.red }, a); } }
    // samples
    [['VITRIFIED', T.vit, 0, 1], ['CERAMIC', T.cer, 1, 1]].forEach(([s, t0, i, side]) => L(W3(SXp[i] - 0.5, SH, ZS - 0.4), { dx: side * 50, dy: -130 }, s, { side, sub: 'SAMPLE · NO BRAND' }, vis(t, t0 + 0.3, T.diff, 0.3, 0.3)));
    { const a = vis(t, T.diff + 0.6, T.s10, 0.3, 0.4); L(W3(SXp[0] - 0.2, SH * 0.5, ZS + CZ), { dx: -40, dy: -130 }, 'DENSER BODY', { side: -1, num: 1, sub: 'TAKES IN LESS WATER' }, a);
      L(W3(SXp[1] - 0.5, SH * 0.5, ZS + CZ), { dx: -30, dy: -230 }, 'LIGHTER BODY', { side: -1, num: 2, sub: 'GENERALLY' }, a * (1 - ease(prog(t, T.walls - 0.3, 0.3)))); }
    L(W3(SXp[1] + 0.3, SH, ZS - 0.6), { dx: -30, dy: -150 }, 'OFTEN USED ON WALLS', { side: -1 }, vis(t, T.walls, T.s10, 0.3, 0.35));
    // feet + water
    L(W3(-2.6, FT, -2.0), { dx: -70, dy: -120 }, 'MOST FEET', { side: -1, sub: 'LIVING · PASSAGE' }, vis(t, T.feet - 0.3, T.s16, 0.3, 0.35));
    L(W3(3.4, FT, -3.5), { dx: 70, dy: -120 }, 'MOST WATER', { side: 1, sub: 'KITCHEN · WASH · BATH' }, vis(t, T.s14 + 0.3, T.s16, 0.3, 0.35));
    env.chip('A TILE MADE FOR THAT JOB', 1180, 250, { kind: 'chalk', a: vis(t, T.job, T.s16, 0.3, 0.35), size: 24 });
    // gloss vs grip
    L(W3(1.5, 0.2, ZS - 0.2), { dx: -40, dy: -150 }, 'GLOSSY', { side: -1, sub: 'LOOKS RICH' }, vis(t, T.glossy + 0.3, T.scr, 0.3, 0.3));
    L(W3(1.5, 0.2, ZS - 0.2), { dx: -40, dy: -150 }, 'SCRATCHES CAN SHOW', { side: -1 }, vis(t, T.scr + 0.2, T.slip, 0.3, 0.3));
    L(W3(1.9, 0.2, ZS + 0.1), { dx: -50, dy: -150 }, 'SLIPPERY WHEN WET', { side: -1, color: COL.red }, vis(t, T.slip + 0.3, T.s20, 0.3, 0.35));
    L(W3(4.2, 0.13, ZS - 0.2), { dx: 60, dy: -150 }, 'A SURFACE THAT GRIPS', { side: 1, color: COL.teal, sub: 'NEAR WATER' }, vis(t, T.grips + 0.3, T.s20, 0.3, 0.35));
    // section: numbered manual callouts, pocket (red), full bed (teal)
    { const a = vis(t, T.laying + 0.9, T.s24, 0.3, 0.35); [['TILE', 0.44, -150], ['BED', 0.36, -105], ['BASE', 0.14, -60]].forEach(([s, y, dy], i) => L(W3(1.4 - 0.85, y, ZS + 0.3), { dx: -40, dy }, s, { side: -1, num: i + 1 }, a)); }
    { const a = vis(t, T.badly, T.s24, 0.3, 0.35); if (a > 0) { const c = [[-0.25, 0.3], [0.45, 0.3], [0.45, 0.4], [-0.25, 0.4]].map(([x, y]) => proj(W3(1.4 + x, y, ZS + 0.302)));
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.red; ctx.lineWidth = 4; ctx.beginPath(); c.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke(); ctx.restore();
      L(W3(1.5, 0.35, ZS + 0.3), { dx: 40, dy: -170 }, 'HOLLOW POCKET', { side: 1, color: COL.red, sub: 'LAID BADLY' }, a); } }
    L(W3(4.6, 0.34, ZS + 0.3), { dx: 60, dy: -170 }, 'FULL BED', { side: 1, color: COL.teal, sub: 'NO EMPTY POCKETS' }, vis(t, T.pockets - 0.2, T.s24, 0.3, 0.35));
    // tap test
    L(coin.position.clone().add(V(X, 0.05, 0)), { dx: 80, dy: -120 }, 'COIN OR KEY HANDLE', { side: 1 }, vis(t, T.coin, T.dull, 0.3, 0.3));
    tapT.forEach((t0, k) => { if (k === TAPS.length - 1) return; const [x, z] = tileXZ(...TAPS[k]); env.ring(proj(W3(x, FT, z)), t, t0, COL.label, 6, 46); });
    { const [x, z] = tileXZ(1, 5); L(W3(x, FT, z), { dx: -80, dy: -130 }, 'DULL · SOLID', { side: -1 }, vis(t, T.dull, tH, 0.3, 0.3)); }
    { const q = W3(xH[0], FT, xH[1]); [tH, tH + 0.35, tH + 0.7, T.drum, T.drum + 0.35].forEach((t0) => env.ring(proj(q), t, t0, COL.red, 10, 95));
      L(q, { dx: 90, dy: -130 }, 'HOLLOW · DRUM-LIKE', { side: 1, color: COL.red }, vis(t, tH + 0.2, T.s30, 0.3, 0.35));
      L(q, { dx: -90, dy: 120 }, 'MARK IT WITH CHALK', { side: -1 }, vis(t, T.chalk + 0.3, T.s30, 0.3, 0.35));
      L(q, { dx: 90, dy: -130 }, 'HOW WILL IT BE FIXED?', { side: 1 }, vis(t, T.fixed - 0.3, T.s37, 0.3, 0.35));
      L(q, { dx: 90, dy: -60 }, 'ENGINEER: WHAT NEEDS REDOING', { side: 1, color: COL.teal }, vis(t, T.eng, T.s37 + 0.3, 0.3, 0.35)); }
    // joints + standing proud
    { const a = vis(t, T.filled, T.low + 0.2, 0.3, 0.35); const [x, z] = tileXZ(4, 2); const q = proj(W3(x + SXs / 2, FT, z));
      L(q, { dx: 90, dy: -120 }, 'FILLED · EVEN · STRAIGHT', { side: 1, color: COL.teal }, a); }
    { const q = W3(xP[0], FT + 0.03, xP[1] + SZs / 2); env.ring(proj(q), t, T.light, COL.red, 10, 80); L(q, { dx: 80, dy: -120 }, 'STANDING PROUD', { side: 1, color: COL.red, sub: 'CATCHES THE LIGHT' }, vis(t, T.proud, T.s34, 0.3, 0.35)); }
    // before the final payment: three checks, then the payment
    { const ca = vis(t, T.s34 + 0.4, T.s37, 0.3, 0.4); ['TAP TEST', 'JOINTS', 'LOW-ANGLE LOOK'].forEach((s, i) => { const a = ca * ease(prog(t, T.s34 + 0.4 + i * 0.35, 0.35)); const w = env.chip(s, 1180, 250 + i * 58, { kind: 'teal', a, size: 24 });
      env.tick(1180 + w + 30, 250 + i * 58, 13, a * ease(prog(t, T.s34 + 0.7 + i * 0.35, 0.4)), COL.teal); });
      L(W3(5.6, 0.5, 1.45), { dx: 40, dy: -140 }, 'FINAL PAYMENT', { side: 1, sub: 'AFTER THE CHECKS' }, vis(t, T.payment, T.s37, 0.3, 0.35)); }
  }

  return {
    from, to, update, draw,
    verbs: ['CUT', 'SNAP', 'TURN'],
    keys: [
      K(from, 36, { dx: 0.4, fy: 0.3, fz: -1.0, yaw: -26, pitch: 36, dist: 27, tx: 1190, ty: 560 }),
      K(at('S36_2'), 36, { dx: 0.2, fy: 0.3, fz: -1.2, yaw: -25, pitch: 37, dist: 25.5, tx: 1190, ty: 560 }),
      K(T.room0, 36, { dx: -0.6, fy: 0.3, fz: -0.8, yaw: -24, pitch: 38, dist: 24, tx: 1190, ty: 560 }),
      K(T.s4, 36, { dx: 2.6, fy: 0.2, fz: 2.7, yaw: -20, pitch: 36, dist: 13, tx: 1260, ty: 630 }),
      K(T.diff, 36, { dx: 2.6, fy: 0.15, fz: 2.9, yaw: -18, pitch: 33, dist: 12, tx: 1260, ty: 640 }),
      K(T.s10 - 1.4, 36, { dx: 2.7, fy: 0.15, fz: 2.9, yaw: -18, pitch: 34, dist: 11.6, tx: 1260, ty: 640 }),
      K(T.s10, 36, { dx: 0.0, fy: 0.3, fz: -2.65, yaw: -18, pitch: 54, dist: 20.5, tx: 1180, ty: 560 }),
      K(T.s16 - 1.4, 36, { dx: 0.3, fy: 0.3, fz: -2.65, yaw: -18, pitch: 54, dist: 19.5, tx: 1180, ty: 560 }),
      K(T.s16, 36, { dx: 2.85, fy: 0.2, fz: 2.7, yaw: -20, pitch: 36, dist: 12.5, tx: 1260, ty: 640 }),
      K(T.s20 - 1.4, 36, { dx: 2.85, fy: 0.2, fz: 2.7, yaw: -20, pitch: 35, dist: 12, tx: 1260, ty: 640 }),
      K(T.s20, 36, { dx: 2.8, fy: 0.3, fz: 2.9, yaw: -14, pitch: 24, dist: 11, tx: 1300, ty: 620 }),
      K(T.s24 - 1.4, 36, { dx: 2.8, fy: 0.3, fz: 2.9, yaw: -14, pitch: 24, dist: 10.5, tx: 1300, ty: 620 }),
      K(T.s24, 36, { dx: -2.65, fy: 0.3, fz: -2.65, yaw: -22, pitch: 50, dist: 13.5, tx: 1180, ty: 580 }),
      K(tH, 36, { dx: -2.65, fy: 0.3, fz: -2.5, yaw: -22, pitch: 50, dist: 12, tx: 1180, ty: 580 }),
      K(T.s30 + 0.4, 36, { dx: -2.65, fy: 0.3, fz: -2.6, yaw: -22, pitch: 52, dist: 12.5, tx: 1180, ty: 580 }),
      K(T.low, 36, { dx: -2.65, fy: 0.35, fz: -2.9, yaw: -30, pitch: 12, dist: 11, tx: 1180, ty: 560 }),
      K(T.s34 - 1.4, 36, { dx: -2.6, fy: 0.35, fz: -2.9, yaw: -30, pitch: 12, dist: 10.6, tx: 1180, ty: 560 }),
      K(T.s34, 36, { dx: 1.6, fy: 0.3, fz: -0.4, yaw: -24, pitch: 34, dist: 25, tx: 1190, ty: 590 }),
      K(at('S36_35') + 0.3, 36, { dx: 1.6, fy: 0.3, fz: -0.4, yaw: -24, pitch: 34, dist: 24.5, tx: 1190, ty: 590 }),
      K(T.fixed - 0.4, 36, { dx: -2.4, fy: 0.3, fz: -2.6, yaw: -22, pitch: 46, dist: 15, tx: 1180, ty: 590 }),
      K(T.s37, 36, { dx: -2.4, fy: 0.3, fz: -2.6, yaw: -22, pitch: 46, dist: 14.6, tx: 1180, ty: 590 }),
      K(T.kitchen - 0.6, 36, { dx: 1.4, fy: 0.3, fz: -3.55, yaw: -22, pitch: 46, dist: 22, tx: 1180, ty: 540 }),
      K(Math.max(T.kitchen + 0.8, tl.end('S36_37') + 0.3), 36, { dx: 1.4, fy: 0.3, fz: -3.55, yaw: -22, pitch: 46, dist: 21.2, tx: 1180, ty: 540 }),
    ],
    heads: [
      [from, 'The *floor* you touch most.', 'You walk on it every day, for years.'],
      [at('S36_3'), 'Choose it room by *room*.', 'Not from one showroom photo.'],
      [T.s4, 'Two common *words*.', 'Vitrified and ceramic.'],
      [at('S36_6'), 'Same look, different *body*.', 'Vitrified: generally denser, takes in less water. Ceramic: generally lighter.'],
      [T.s10, 'Where *feet* go, where water falls.', 'Ask two questions for every room.'],
      [T.job, 'A tile made for that *job*.'],
      [T.s16, 'Gloss looks rich. Ask for *grip*.', 'Glossy can show scratches and get slippery when wet.'],
      [T.s20, 'The *laying* makes the floor.', 'The tile must bond to the base, with no empty pockets.'],
      [T.s24, 'Then the *tap* test.', 'Once the floor has set: a coin or a key handle, tile by tile.'],
      [at('S36_28'), 'Hollow sounds like a *drum*.', 'Dull and solid is good. Mark every hollow tile with chalk.'],
      [T.s30, 'Check the *joints* too.', 'Filled, even and straight. Look along the floor at a low angle.'],
      [T.s34, 'Test before the final *payment*.', 'Then ask how each marked tile will be fixed.'],
      [T.s37, 'Next, the *kitchen*.'],
    ],
    figs: [
      [from, 'Station 36 · the floor plan, walls cut away · not to scale'],
      [T.vit, 'Two sample tiles, cut open · no brands · not to scale'],
      [T.s10, 'Feet and water, room by room · not to scale'],
      [T.s16, 'Gloss and grip · sample tiles'],
      [T.s20, 'A tile on its bed, in section · not to scale'],
      [T.s24, 'The tap test, tile by tile'],
      [T.s34, 'Checks before the final payment'],
    ],
    notes: [
      [T.water8, T.s10, '[CONFIRM WITH YOUR TILER / ENGINEER]'],
      [T.slip, T.s20, '[CONFIRM WITH YOUR TILER]'],
      [tH, T.s30, '[CONFIRM WITH YOUR TILER / ENGINEER]'],
    ],
    words: ['floor', 'vitrified', 'ceramic', 'feet', 'water', 'glossy', 'grips', 'laying', 'tap', 'hollow', 'chalk', 'joints', 'payment', 'engineer', 'kitchen'],
  };
}
