// S20 · Site setup, start date, monsoon — lead verb SNAP (low poly + brick toy), support PRINT (season strip on the table).
// Script: scripts/M01/part_4.md § S20 (last segment of Part 4; `to` = the end card). Station 20 sits at env.X; everything is built in
// station-local coordinates on `root` (x along the line, z toward the camera, track at z = 0, the site tile stands behind it).
// Beats (on the narrator's word via env.tl):
//   S20_1–3   the sand site tile snaps up behind the track; "contract signed / materials plan clear" ticked off
//   S20_4–9   water and power: tap and power pole snap in, orange "APPLY EARLY" on "early"; borewell / tanker snap; who pays → agreement
//   S20_10–13 storage: a small shed snaps together (orange padlock on "lockable"), pallet, cement bags snap on it, off the ground;
//             red beat: two bags left on wet ground ("lost bags add up")
//   S20_14–17 marking: pegs + string lines snap to the house outline; orange setback arrows to each boundary on "setbacks";
//             red beat: the outline slides over the right boundary; teal fix snaps it back, "CHECK SETBACKS"
//   S20_18    the approved drawing in a clear sleeve snaps onto a post by the outline
//   S20_19–25 PRINT: a relative season strip (no months, no dates) printed in front of the track; RAINS goes orange on "monsoon";
//             clouds drift over a freshly dug pit, water pools (red); teal "ask your engineer"; an orange foundation bar snaps
//             onto the dry stretch on "foundation"; red "don't rush"; a teal tarp snaps over the pit on "protect"
//   S20_26–28 a blank sample site board and a first-aid box snap in
//   S20_29–31 wide: contract / money / site ticked teal; the outline lights orange on "foundation" (next: below the ground)
// After `to` (the end card) the station keeps its settled site (tile, utilities, shed, marking, covered pit, sleeve, board, kit).
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.55, { metalness: 0.35 });
  const sandMat = std('#CDB991', 0.95), sheetMat = std('#8E979E', 0.6, { metalness: 0.3 }), bagMat = std('#BDB7AC', 0.95);
  const tankMat = std('#2E3B47', 0.6), boxMat = std('#F2F1EC', 0.7), crossMat = std(PP.grass, 0.7), stringMat = std('#F1F1EC', 0.7);
  const tarpMat = std(COL.teal, 0.75), cloudMat = std('#C9D2DC', 0.95, { flatShading: true });
  const calmMat = std('#D8C9A4', 0.45, { metalness: 0.4 });                       // brass: an orange part goes calm when the idea moves on
  const redMat = std(PAL.red, 0.7);
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.85 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const setMat = (list, m) => list.forEach((o) => (o.material = m));
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };

  // ---------- the site tile (a lifted sand plot) with a plugged pit hole ----------
  const TOP = 0.5, X0 = -8.2, X1 = 4.2, Z0 = -4.7, Z1 = -0.75;            // tile extent
  const PX0 = 0.4, PX1 = 1.8, PZ0 = -3.0, PZ1 = -2.2;                       // pit hole (inside the house outline)
  const tile = new THREE.Group(); root.add(tile);
  [[X0, PX0, Z0, Z1], [PX1, X1, Z0, Z1], [PX0, PX1, PZ1, Z1], [PX0, PX1, Z0, PZ0]].forEach(([a, b, c, d]) => {
    tile.add(span(a, b, 0, TOP - 0.04, c, d, MAT.soilSide, 0.002), span(a, b, TOP - 0.04, TOP, c, d, sandMat, 0.002)); });
  const plug = span(PX0 + 0.002, PX1 - 0.002, 0, TOP, PZ0 + 0.002, PZ1 - 0.002, sandMat, 0.002); tile.add(plug);
  // plot boundary printed on the sand
  const BX0 = X0 + 0.25, BX1 = X1 - 0.25, BZ0 = Z0 + 0.25, BZ1 = Z1 - 0.25, YP = TOP + 0.004;
  const bound = new THREE.Group(); tile.add(bound);
  [[BX0, BZ0, BX1, BZ0], [BX1, BZ0, BX1, BZ1], [BX1, BZ1, BX0, BZ1], [BX0, BZ1, BX0, BZ0]].forEach(([a, b, c, d]) => bound.add(printLine(a, b, c, d, 0.04, PP.label, 0.9, YP)));
  const bLab = printText('PLOT BOUNDARY', { size: 0.2, weight: 500, spacing: 0.14, color: PP.label }); bLab.position.set(BX1 - bLab.userData.w / 2 - 0.1, YP, BZ0 + 0.25); tile.add(bLab);

  // ---------- water and power (left end of the plot) ----------
  const tap = new THREE.Group(); tap.position.set(-6.2, TOP, -1.5); root.add(tap);
  tap.add(block(0.18, 0.06, 0.18, MAT.concrete, { at: V(0, 0.03, 0) }), block(0.05, 0.62, 0.05, steelMat, { r: 0.01, at: V(0, 0.37, 0) }), block(0.2, 0.045, 0.045, steelMat, { r: 0.01, at: V(0.08, 0.66, 0) }));
  { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 16), std(PP.water, 0.5)); h.position.set(0.0, 0.72, 0); h.castShadow = true; tap.add(h); }
  const pole = new THREE.Group(); pole.position.set(-6.7, TOP, -3.95); root.add(pole);
  pole.add(block(0.12, 2.6, 0.12, MAT.concrete, { r: 0.015, at: V(0, 1.3, 0) }), block(0.85, 0.06, 0.07, timberMat, { r: 0.01, at: V(0, 2.45, 0) }),
    block(0.28, 0.36, 0.12, boxMat, { r: 0.02, at: V(0, 1.1, 0.12) }));
  [-0.34, 0.34].forEach((x) => pole.add(block(0.05, 0.09, 0.05, boxMat, { r: 0.01, at: V(x, 2.53, 0) })));
  pole.add(flowLine([V(-0.34, 2.58, 0), V(-0.9, 2.3, 0.02), V(-1.6, 2.2, 0.04)], { color: '#1E2328', width: 0.022, dash: 9, gap: 0.001, opacity: 0.999, normal: V(0, 0, 1) }));
  pole.add(flowLine([V(0.02, 2.4, 0.07), V(0.02, 1.28, 0.19)], { color: '#1E2328', width: 0.018, dash: 9, gap: 0.001, opacity: 0.999, normal: V(0, 0, 1) }));
  const bore = new THREE.Group(); bore.position.set(-7.5, TOP, -3.15); root.add(bore);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.38, 18), steelMat); c.position.y = 0.19; c.castShadow = true; bore.add(c);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 18), std(PP.water, 0.5)); cap.position.y = 0.4; bore.add(cap); bore.add(block(0.4, 0.04, 0.4, MAT.concrete, { at: V(0, 0.02, 0) })); }
  const tank = new THREE.Group(); tank.position.set(-5.55, TOP, -3.95); root.add(tank);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.72, 28), tankMat); c.position.y = 0.36; c.castShadow = true; tank.add(c);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 20), tankMat); l.position.y = 0.745; tank.add(l); }

  // ---------- storage: a small lockable shed, pallet, cement bags off the ground ----------
  const shed = new THREE.Group(); shed.position.set(-4.0, TOP, -3.6); root.add(shed);
  const shedParts = [span(-0.85, 0.85, 0, 1.0, -0.6, -0.56, sheetMat, 0.01), span(-0.85, -0.81, 0, 1.0, -0.56, 0.6, sheetMat, 0.01), span(0.81, 0.85, 0, 1.0, -0.56, 0.6, sheetMat, 0.01)];
  const roof = span(-0.98, 0.98, 1.0, 1.05, -0.72, 0.78, sheetMat, 0.01); roof.rotation.x = 0.06; shedParts.push(roof);
  const door = new THREE.Group(); door.position.set(0.85, 0, 0.6); { const d = new THREE.Group(); d.rotation.y = 1.6; d.add(span(-0.95, 0, 0.02, 0.98, -0.02, 0.02, sheetMat, 0.01)); door.add(d);
    const hasp = new THREE.Group(); hasp.position.set(-0.9, 0.55, 0.05); d.add(hasp);
    hasp.add(block(0.09, 0.1, 0.05, M.orange, { r: 0.012, at: V(0, 0, 0) })); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 8, 18, Math.PI), M.orange); sh.position.y = 0.05; hasp.add(sh); door.userData.lock = meshes(hasp); }
  shedParts.push(door); shedParts.forEach((o) => shed.add(o));
  const pallet = span(-0.7, 0.7, 0, 0.08, -0.48, 0.3, timberMat, 0.01); shed.add(pallet);
  const bags = []; for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const b = block(0.4, 0.13, 0.32, bagMat, { r: 0.04, at: V(-0.45 + i * 0.45, 0.08 + 0.066 + k * 0.136, -0.27 + j * 0.37) }); shed.add(b); bags.push(b); }
  const tools = block(0.36, 0.14, 0.18, steelMat, { r: 0.02, at: V(0.55, 0.07, 0.42) }); shed.add(tools);
  // red beat: bags left on wet ground
  const lost = new THREE.Group(); lost.position.set(-2.45, TOP, -1.55); root.add(lost);
  const puddle = printPlane(1.3, 0.8, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(90,150,210,0.75)'); g.addColorStop(1, 'rgba(90,150,210,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, { px: 80, y: 0.004 });
  lost.add(puddle); const lostBags = [block(0.4, 0.11, 0.32, bagMat, { r: 0.05, at: V(-0.22, 0.055, 0.02) }), block(0.4, 0.11, 0.32, bagMat, { r: 0.05, at: V(0.25, 0.055, -0.08) })]; lostBags[1].rotation.y = 0.5; lostBags.forEach((b) => lost.add(b));

  // ---------- marking: pegs + strings on the house outline (white / red / orange sets), setback arrows ----------
  const HX0 = -0.4, HX1 = 2.6, HZ0 = -3.5, HZ1 = -1.75;
  const mark = new THREE.Group(); root.add(mark);
  const corners = [[HX0, HZ0], [HX1, HZ0], [HX1, HZ1], [HX0, HZ1]];
  const pegs = corners.map(([x, z]) => { const p = block(0.07, 0.42, 0.07, timberMat, { r: 0.01, at: V(x, TOP + 0.21, z) }); mark.add(p); return p; });
  const strings = (mat) => { const g = new THREE.Group(); corners.forEach(([a, b], i) => { const [c, d] = corners[(i + 1) % 4]; const l = Math.hypot(c - a, d - b);
    const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.022, 0.022), mat); m.position.set((a + c) / 2, TOP + 0.32, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); g.add(m); }); mark.add(g); return g; };
  const strW = strings(stringMat), strR = strings(redMat), strO = strings(M.orange);
  const arrow = (x0, z0, x1, z1, color) => { const g = new THREE.Group(); const y = TOP + 0.006; g.add(printLine(x0, z0, x1, z1, 0.05, color, 0.999, y));
    const L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, hs = 0.18;
    [[x0, z0, 1], [x1, z1, -1]].forEach(([px, pz, s]) => [[0.5], [-0.5]].forEach(([k]) => { const ax = px + s * (ux * hs) - uz * hs * k, az = pz + s * (uz * hs) + ux * hs * k; g.add(printLine(px, pz, ax, az, 0.045, color, 0.999, y + 0.001)); }));
    return g; };
  const ZA = -2.45;                                                      // left arrow runs between the shed and the front edge
  const setbacks = new THREE.Group(); root.add(setbacks);
  setbacks.add(arrow(1.1, HZ1, 1.1, BZ1, PP.orange), arrow(1.1, HZ0, 1.1, BZ0, PP.orange), arrow(HX1, -2.6, BX1, -2.6, PP.orange), arrow(HX0, ZA, BX0, ZA, PP.orange));

  // ---------- the approved drawing in a clear sleeve, pinned to a post ----------
  const sleeveG = new THREE.Group(); sleeveG.position.set(3.55, TOP, -1.3); root.add(sleeveG);
  sleeveG.add(block(0.08, 1.35, 0.08, timberMat, { r: 0.01, at: V(0, 0.675, -0.06) }));
  const dwg = unfoldSheet({ w: 0.62, h: 0.82, angle: 90, base: 0, px: 300, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.06)}px Plex`; x.fillText('APPROVED DRAWING', w * 0.08, h * 0.1);
    x.strokeStyle = ink(0.75); x.lineWidth = 3; x.strokeRect(w * 0.14, h * 0.2, w * 0.72, h * 0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.5, h * 0.2); x.lineTo(w * 0.5, h * 0.52); x.moveTo(w * 0.14, h * 0.52); x.lineTo(w * 0.86, h * 0.52); x.stroke();
    x.setLineDash([6, 6]); x.strokeStyle = ink(0.45); x.strokeRect(w * 0.06, h * 0.15, w * 0.88, h * 0.62); x.setLineDash([]);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.035)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.92); } });
  dwg.position.set(0, 0.4, 0.0); sleeveG.add(dwg);
  { const s = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.05), new THREE.MeshStandardMaterial({ color: '#E8F1FA', roughness: 0.1, transparent: true, opacity: 0.28, depthWrite: false })); s.position.set(0, 0.4 + 0.02 + 0.41, -0.004); sleeveG.add(s); }

  // ---------- season strip (PRINT), relative only: no months, no dates ----------
  const SZ = 2.35, SX0 = -5.6, SX1 = 2.8, SW = SX1 - SX0, R0 = 0.38, R1 = 0.72;
  const strip = printPlane(SW, 1.1, (x, w, h) => { x.fillStyle = 'rgba(205,185,145,0.30)'; x.fillRect(4, h * 0.18, w - 8, h * 0.5); x.fillStyle = 'rgba(90,150,210,0.55)'; x.fillRect(w * R0, h * 0.18, w * (R1 - R0), h * 0.5);
    x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 4; x.strokeRect(4, h * 0.18, w - 8, h * 0.5); x.beginPath(); x.moveTo(w * R0, h * 0.18); x.lineTo(w * R0, h * 0.68); x.moveTo(w * R1, h * 0.18); x.lineTo(w * R1, h * 0.68); x.stroke();
    x.fillStyle = 'rgba(238,243,250,0.95)'; x.font = `600 ${Math.round(h * 0.16)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('DRY', w * R0 / 2, h * 0.5); x.fillText('RAINS', w * (R0 + R1) / 2, h * 0.5); x.fillText('DRY', w * (R1 + 1) / 2, h * 0.5);
    x.fillStyle = 'rgba(143,179,218,0.9)'; x.font = `500 ${Math.round(h * 0.1)}px Plex`; x.textAlign = 'left'; x.fillText('SEASON STRIP · RELATIVE · NOT TO SCALE', 6, h * 0.86); }, { px: 160, y: 0.004 });
  strip.position.set((SX0 + SX1) / 2, 0.004, SZ); root.add(strip);
  const sx = (u) => SX0 + SW * u, sz0 = SZ - 0.55 + 1.1 * 0.18, sz1 = SZ - 0.55 + 1.1 * 0.68;   // canvas rows → world z (canvas top = −Z)
  const rainsHot = new THREE.Group(); root.add(rainsHot);
  [[sx(R0), sz0, sx(R1), sz0], [sx(R1), sz0, sx(R1), sz1], [sx(R1), sz1, sx(R0), sz1], [sx(R0), sz1, sx(R0), sz0]].forEach(([a, b, c, d]) => rainsHot.add(printLine(a, b, c, d, 0.07, PP.orange, 0.999, 0.007)));
  const fbar = new THREE.Group(); fbar.position.set(sx(0.22), 0, (sz0 + sz1) / 2 - 0.05); root.add(fbar);
  const fbarM = block(SW * 0.26, 0.16, 0.34, M.orange, { r: 0.03, at: V(0, 0.09, 0) }); fbar.add(fbarM);
  const fLab = printText('FOUNDATION', { size: 0.2, weight: 600, spacing: 0.14, color: PAL.ink }); fLab.position.set(0, 0.006, -0.42); fbar.add(fLab);

  // ---------- the pit, clouds + rain, water, tarp ----------
  const water = span(PX0 + 0.02, PX1 - 0.02, 0, 1, PZ0 + 0.02, PZ1 - 0.02, waterMat, 0.005); root.add(water);
  const clouds = [0, 1].map((i) => { const g = new THREE.Group(); const r = rng(11 + i);
    for (let k = 0; k < 5; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32 + r() * 0.22, 0), cloudMat); m.position.set((k - 2) * 0.34, r() * 0.14, (r() - 0.5) * 0.3); m.scale.y = 0.7; m.castShadow = true; g.add(m); }
    root.add(g); return g; });
  const drops = []; { const r = rng(7); for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(-0.9, 1.4, r()), lerp(-3.4, -1.9, r()), r(), 0.8 + r() * 0.5]; root.add(d); drops.push(d); } }
  const tarp = new THREE.Group(); root.add(tarp);
  tarp.add(span(PX0 - 0.18, PX1 + 0.18, TOP + 0.012, TOP + 0.032, PZ0 - 0.15, PZ1 + 0.15, tarpMat, 0.006));
  [[PX0 - 0.1, PZ0 - 0.08], [PX1 + 0.1, PZ0 - 0.08], [PX1 + 0.1, PZ1 + 0.08], [PX0 - 0.1, PZ1 + 0.08]].forEach(([x, z]) => tarp.add(block(0.2, 0.07, 0.1, MAT.brick, { r: 0.01, at: V(x, TOP + 0.067, z) })));

  // ---------- site board (blank sample) + first-aid box ----------
  const board = new THREE.Group(); board.position.set(-7.35, TOP, -1.25); root.add(board);
  [-0.48, 0.48].forEach((x) => board.add(block(0.07, 1.3, 0.07, timberMat, { r: 0.01, at: V(x, 0.65, -0.05) })));
  const bsheet = unfoldSheet({ w: 0.9, h: 0.62, angle: 90, base: 0, px: 300, draw: (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.1)}px Plex`; x.fillText('SITE BOARD', w * 0.07, h * 0.17);
    x.font = `500 ${Math.round(h * 0.065)}px Plex`; [['OWNER', 0.36], ['APPROVAL REF.', 0.54], ['ENGINEER', 0.72]].forEach(([s, y]) => { x.fillStyle = ink(0.6); x.fillText(s, w * 0.07, h * y); x.fillStyle = ink(0.18); x.fillRect(w * 0.42, h * y - h * 0.01, w * 0.5, h * 0.025); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.92); } });
  bsheet.position.set(0, 0.6, 0); board.add(bsheet);
  const kit = new THREE.Group(); kit.position.set(-2.35, TOP, -1.35); root.add(kit);
  kit.add(block(0.44, 0.3, 0.3, boxMat, { r: 0.03, at: V(0, 0.15, 0) }), block(0.18, 0.05, 0.012, crossMat, { r: 0.004, at: V(0, 0.16, 0.152) }), block(0.05, 0.18, 0.012, crossMat, { r: 0.004, at: V(0, 0.16, 0.152) }), block(0.14, 0.03, 0.04, steelMat, { r: 0.008, at: V(0, 0.315, 0) }));

  // ---------- cue times ----------
  const tTile = from + 0.15;
  const tTap = at('S20_5', 'water'), tPole = at('S20_5', 'electricity'), tEarly = at('S20_7', 'early'), tBore = at('S20_8', 'borewell'), tTank = at('S20_8', 'tanker');
  const tShed = at('S20_11', 'shed'), tLock = at('S20_11', 'lockable'), tPallet = at('S20_11', 'covered'), tBags = at('S20_11', 'cement'), tTools = at('S20_11', 'tools'), tDry = at('S20_12', 'dry'), tLost = at('S20_13', 'lost');
  const tPegs = at('S20_15', 'marks'), tStr = at('S20_15', 'ground'), tSet = at('S20_16', 'setbacks'), tMis = at('S20_17', 'mistake'), tFix = at('S20_17', 'undo') + 0.35;
  const tSleeve = at('S20_18', 'sleeve'), tStrip = at('S20_19', 'start'), tMon = at('S20_20', 'monsoon'), tPit = at('S20_21', 'excavation'), tRain = at('S20_21', 'rain'), tPool = at('S20_21', 'pits');
  const tEng = at('S20_22', 'engineer'), tFound = at('S20_23', 'foundation'), tRush = at('S20_24', 'rush'), tProt = at('S20_25', 'protect');
  const tBoard = at('S20_27', 'board'), tKit = at('S20_28', 'first-aid'), tNext = at('S20_31', 'foundation');
  const lockM = door.userData.lock;

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    root.visible = on;
    // tile + boundary
    pop(tile, tt, tTile, 0.6, 0.7);
    // pit: the plug sinks on "excavation" (the pit stays dug after the window)
    { const u = ease(prog(tt, tPit, 0.9)); const h = lerp(TOP, 0.14, u); plug.scale.y = h / TOP; plug.position.y = h / 2; }
    // utilities
    pop(tap, tt, tTap, 0.5, 0.8); pop(pole, tt, tPole, 0.55, 1.0); pop(bore, tt, tBore, 0.45, 0.7); pop(tank, tt, tTank, 0.5, 0.9);
    // shed: walls, roof, door, then pallet and bags, one by one
    shed.visible = on && t >= tShed - 0.05; shedParts.forEach((o, i) => pop(o, tt, tShed + i * 0.12, 0.45, 0.8));
    setMat(lockM, t < tDry ? M.orange : calmMat); lockM.forEach((m) => (m.visible = t >= tLock - 0.1));
    pop(pallet, tt, tPallet, 0.4, 0.6); bags.forEach((b, i) => pop(b, tt, tBags + i * 0.075, 0.35, 0.6)); pop(tools, tt, tTools, 0.4, 0.6);
    // lost bags (red beat) — gone by "marking"
    { const a = vis(tt, tLost - 0.1, at('S20_14'), 0.3, 0.4); lost.visible = a > 0.01; lostBags.forEach((b) => b.scale.set(1, Math.max(0.05, a * (1 - 0.25 * ease(prog(t, tLost + 0.3, 1.0)))), 1)); puddle.material.opacity = a * 0.9; }
    // marking: pegs, strings; red shift and teal fix; orange outline on the closing "foundation"
    pegs.forEach((p, i) => pop(p, tt, tPegs + i * 0.1, 0.4, 0.7));
    const su = ease(prog(tt, tStr, 0.7)); [strW, strR, strO].forEach((g) => g.children.forEach((m) => m.scale.set(Math.max(0.001, su), 1, 1)));
    const shift = 1.6 * ease(prog(t, tMis, 0.8)) * (1 - ease(prog(t, tFix, 0.55)));
    mark.position.x = shift; if (t > tFix + 0.55) mark.position.x = 0;
    const red = t >= tMis + 0.1 && t < tFix + 0.3, hot = t >= tNext && t < to;
    strR.visible = on && su > 0.01 && red; strO.visible = on && su > 0.01 && !red && hot; strW.visible = on && su > 0.01 && !red && !hot;
    setOp(setbacks, on ? ease(prog(t, tSet, 0.6)) * (1 - ease(prog(t, tMis - 0.2, 0.4))) : 0);
    // sleeve
    pop(sleeveG, tt, tSleeve, 0.55, 1.0);
    // season strip (PRINT) + RAINS orange + foundation bar
    { const sa = vis(tt, tStrip, at('S20_29'), 0.6, 0.6); strip.visible = sa > 0.003; strip.material.opacity = sa; strip.scale.set(Math.max(0.001, ease(prog(tt, tStrip, 0.8))), 1, 1);
      strip.position.x = SX0 + SW * Math.max(0.001, ease(prog(tt, tStrip, 0.8))) / 2;
      setOp(rainsHot, sa * vis(tt, tMon, tFound, 0.3, 0.3));
      const fa = vis(tt, tFound - 0.05, at('S20_29'), 0.05, 0.6); pop(fbar, tt, tFound, 0.5, 0.9); fbar.visible = fbar.visible && fa > 0.003; fbar.scale.set(1, Math.max(0.001, fa), 1);
      fbarM.material = t < at('S20_26') ? M.orange : MAT.concrete; fLab.material.opacity = fa; }
    // clouds + rain over the pit, water pools; the tarp snaps over on "protect"
    { const ca = vis(tt, tRain - 0.4, at('S20_23'), 0.6, 0.8); clouds.forEach((g, i) => { g.visible = ca > 0.01; g.scale.setScalar(Math.max(0.001, ca)); g.position.set(lerp(-3.2, 0.6, ease(prog(t, tRain - 0.4, 3.5))) + i * 1.3, 2.9 + i * 0.25, -2.6 - i * 0.5); });
      const ra = vis(tt, tRain, at('S20_22', 'engineer') + 1.0, 0.4, 0.8); rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 2.4 - (((t * sp * 2.2 + ph * 2.4) % 2.4) + 2.4) % 2.4; d.position.set(x, TOP + 0.15 + y, z); }); }
    { const wl = ease(prog(tt, tPool, 1.4)) * (1 - ease(prog(tt, tProt + 0.45, 0.3))); water.visible = wl > 0.01; const h = 0.25 * Math.max(0.01, wl); water.scale.y = h; water.position.y = 0.14 + h / 2; }
    pop(tarp, tt, tProt, 0.55, 1.1);
    // board + first-aid
    pop(board, tt, tBoard, 0.55, 1.0); pop(kit, tt, tKit, 0.45, 0.8);
  }

  // ---------- 2D: labels (chips ≥ 24 px) on cue ----------
  const KIND = { label: COL.label, teal: COL.teal, red: COL.red, orange: COL.orange, chalk: COL.chalk };
  const tag = (p, dx, dy, text, kind, a) => { if (a <= 0.002) return; const q = env.proj(p); const side = dx < 0 ? -1 : 1; env.leader(q, { dx, dy }, '', { color: KIND[kind], side }, a);
    env.chip(text, q[0] + dx + side * 34, q[1] + dy, { kind, a, size: 24, align: side < 0 ? 'right' : 'left' }); };
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const end = (t1) => t1;
    // S20_1–2: done (label chips with teal ticks)
    [['S20_1', 'signed', 'CONTRACT SIGNED'], ['S20_2', 'clear', 'MATERIALS PLAN CLEAR']].forEach(([id, w, s], i) => { const a = vis(t, at(id, w), at('S20_4'), 0.3, 0.4); if (a <= 0) return;
      const y = 250 + i * 64; const cw = env.chip(s, 1240, y, { a, size: 24 }); env.tick(1240 + cw + 30, y, 18, a * ease(prog(t, at(id, w) + 0.2, 0.4)), COL.teal); });
    // water + power
    tag(W3(-6.2, TOP + 0.75, -1.5), -60, -150, 'WATER', 'label', vis(t, tTap + 0.3, at('S20_10'), 0.3, 0.4));
    tag(W3(-6.7, TOP + 2.5, -3.95), 60, -90, 'POWER', 'label', vis(t, tPole + 0.3, at('S20_10'), 0.3, 0.4));
    { const a = vis(t, tEarly, at('S20_10'), 0.25, 0.4); if (a > 0) { const q = env.proj(W3(-6.4, TOP + 1.4, -2.7)); env.ring(q, t, tEarly, COL.orange, 10, 60); env.chip('APPLY EARLY', q[0] + 150, q[1] - 40, { kind: 'orange', a, size: 26 }); } }
    tag(W3(-7.5, TOP + 0.45, -3.15), -50, -110, 'BOREWELL', 'label', vis(t, tBore + 0.3, at('S20_10'), 0.3, 0.4));
    tag(W3(-5.55, TOP + 0.78, -3.95), 70, -170, 'TANKER WATER', 'label', vis(t, tTank + 0.3, at('S20_10'), 0.3, 0.4));
    { const a = vis(t, at('S20_9', 'agreement'), at('S20_10'), 0.3, 0.4); env.chip('WHO PAYS? WRITE IT IN THE AGREEMENT', 1180, 840, { kind: 'teal', a, size: 24, align: 'center' }); }
    // storage
    tag(W3(-3.95, TOP + 1.1, -3.6), 70, -130, 'LOCKABLE SHED', 'label', vis(t, tShed + 0.5, at('S20_14'), 0.3, 0.4));
    tag(W3(-4.0, TOP + 0.4, -3.4), 70, 150, 'OFF THE GROUND · DRY', 'teal', vis(t, tDry, at('S20_14'), 0.3, 0.4));
    { const a = vis(t, tLost + 0.25, at('S20_14'), 0.3, 0.4); if (a > 0) { const q = env.proj(W3(-2.45, TOP + 0.15, -1.55)); env.cross(q[0], q[1] - 30, 16, a, COL.red);
      tag(W3(-2.45, TOP + 0.15, -1.55), 80, -110, 'LOST BAGS ADD UP', 'red', a); } }
    // marking
    tag(W3(HX0, TOP + 0.42, HZ1), -60, -120, 'PEGS + STRING', 'label', vis(t, tStr + 0.3, tSet, 0.3, 0.3));
    { const a = vis(t, tSet + 0.3, tMis, 0.3, 0.3); tag(W3(1.1, TOP + 0.01, (HZ1 + BZ1) / 2), 90, 90, 'SETBACK', 'orange', a); tag(W3((HX0 + BX0) / 2 + 1.2, TOP + 0.01, ZA), 40, 110, 'SETBACK', 'orange', a); }
    { const a = vis(t, tMis + 0.5, tFix, 0.3, 0.2); if (a > 0) { const q = env.proj(W3(BX1, TOP + 0.3, -2.6)); env.cross(q[0], q[1], 18, a, COL.red); tag(W3(BX1, TOP + 0.3, -2.6), 60, -130, 'OVER THE BOUNDARY', 'red', a); } }
    { const a = vis(t, tFix + 0.3, at('S20_18') + 0.6, 0.3, 0.4); if (a > 0) { const q = env.proj(W3(HX1, TOP + 0.35, HZ1)); env.tick(q[0], q[1] - 26, 20, a, COL.teal); tag(W3(HX1, TOP + 0.35, HZ1), 70, -120, 'CHECK SETBACKS', 'teal', a); } }
    tag(sheetPoint(dwg, 0.5, 1.0, 0.03), 60, -110, 'DRAWING ON SITE · IN A SLEEVE', 'label', vis(t, tSleeve + 0.5, at('S20_19'), 0.3, 0.4));
    // season + pit
    { const a = vis(t, tRain + 0.4, tEng, 0.3, 0.4); if (a > 0) tag(W3(1.1, 2.9, -2.6), 80, -60, 'HEAVY RAIN', 'label', a); }
    { const a = vis(t, tPool + 0.6, tEng + 0.6, 0.3, 0.4); if (a > 0) { const p = W3((PX0 + PX1) / 2, 0.36, (PZ0 + PZ1) / 2); env.ring(env.proj(p), t, tPool + 0.6, COL.red, 10, 70); tag(p, -90, 110, 'PIT FILLS WITH WATER', 'red', a); } }
    { const a = vis(t, tEng, at('S20_23'), 0.3, 0.4); env.chip('ASK YOUR ENGINEER WHEN TO START', 1180, 250, { kind: 'teal', a, size: 24 }); env.chip('YOUR PLOT · YOUR SOIL', 1180, 310, { kind: 'label', a: a * ease(prog(t, at('S20_22', 'plot'), 0.4)), size: 24 }); }
    { const a = vis(t, tRush, tProt - 0.2, 0.3, 0.4); if (a > 0) { env.chip("DON'T RUSH TO BEAT THE WEATHER", 1180, 250, { kind: 'red', a, size: 24 }); } }
    { const a = vis(t, tProt + 0.5, at('S20_26'), 0.3, 0.4); if (a > 0) tag(W3(PX1 + 0.1, TOP + 0.05, PZ1), 60, -120, 'COVER OPEN PITS', 'teal', a); { const a2 = a * ease(prog(t, at('S20_25', 'steel'), 0.4)); env.chip('PITS · STEEL · FRESH CONCRETE', 1180, 250, { kind: 'teal', a: a2, size: 24 }); env.chip('ASK YOUR ENGINEER HOW', 1180, 310, { kind: 'teal', a: a2, size: 24 }); } }
    // board + kit
    tag(sheetPoint(bsheet, 0.5, 1.0, 0.03), 40, -170, 'SITE BOARD · IF REQUIRED', 'label', vis(t, tBoard + 0.5, at('S20_29'), 0.3, 0.4));
    tag(W3(-2.35, TOP + 0.34, -1.35), 70, -120, 'FIRST-AID KIT', 'label', vis(t, tKit + 0.4, at('S20_29'), 0.3, 0.4));
    // wrap: part 4 complete
    { let x = 1180; [['contract', 'CONTRACT'], ['money', 'MONEY'], ['site', 'SITE']].forEach(([w, s]) => { const t0 = at('S20_30', w); const a = vis(t, t0, end(to) + 0.1, 0.3, 0.3); const y = 250;
      const cw = env.chip(s, x, y, { kind: 'teal', a, size: 24 }) || s.length * 22 + 31; env.tick(x + cw + 24, y, 16, a * ease(prog(t, t0 + 0.2, 0.4)), COL.teal); x += cw + 72; }); }
    tag(W3(HX0, TOP + 0.32, (HZ0 + HZ1) / 2), -70, -120, 'NEXT · BELOW THE GROUND', 'orange', vis(t, tNext + 0.2, to + 0.1, 0.3, 0.3));
  }

  // camera: each framing holds (slow 0.4-unit push) until 1.3 s before the next move, so the spline glides only between beats
  const holdKeys = (F) => { const out = []; F.forEach(([t, o], i) => { out.push(K(t, env.n, o)); const nx = F[i + 1];
    if (nx && nx[0] - t > 2.8) out.push(K(nx[0] - 1.3, env.n, Object.assign({}, o, { dist: o.dist - 0.4 }))); }); return out; };
  const SITE = -2.0;
  return {
    from, to, update, draw,
    verbs: ['SNAP', 'PRINT'],
    keys: holdKeys([
      [from, { dx: SITE, fy: 0.6, fz: -2.3, yaw: -24, pitch: 32, dist: 34, tx: 1190, ty: 600 }],
      [at('S20_3', 'ready'), { dx: SITE, fy: 0.6, fz: -2.3, yaw: -25, pitch: 31, dist: 31, tx: 1190, ty: 600 }],
      [at('S20_5'), { dx: -6.4, fy: 1.0, fz: -2.7, yaw: -28, pitch: 26, dist: 18.5, tx: 1180, ty: 600 }],
      [at('S20_9'), { dx: -6.3, fy: 1.0, fz: -2.7, yaw: -28, pitch: 25.5, dist: 17.5, tx: 1180, ty: 600 }],
      [at('S20_10'), { dx: -3.7, fy: 0.9, fz: -2.9, yaw: -28, pitch: 30, dist: 16.5, tx: 1180, ty: 600 }],
      [at('S20_13'), { dx: -3.3, fy: 0.8, fz: -2.6, yaw: -28, pitch: 31, dist: 17, tx: 1180, ty: 600 }],
      [at('S20_14'), { dx: 1.1, fy: 0.6, fz: -2.6, yaw: -26, pitch: 36, dist: 20, tx: 1180, ty: 600 }],
      [tSet, { dx: -1.8, fy: 0.5, fz: -2.6, yaw: -20, pitch: 46, dist: 30, tx: 1180, ty: 600 }],
      [tMis, { dx: 1.8, fy: 0.6, fz: -2.6, yaw: -24, pitch: 38, dist: 21, tx: 1170, ty: 600 }],
      [at('S20_18'), { dx: 3.1, fy: 1.0, fz: -1.6, yaw: -28, pitch: 24, dist: 14.5, tx: 1170, ty: 600 }],
      [at('S20_19'), { dx: -1.4, fy: 0.0, fz: 1.4, yaw: -16, pitch: 50, dist: 22, tx: 1190, ty: 560 }],
      [at('S20_21'), { dx: -0.5, fy: 0.9, fz: -1.0, yaw: -12, pitch: 30, dist: 23.2, tx: 1300, ty: 520 }],   // pit + clouds; the season strip stays above the caption band, the tile's left end right of the text column
      [at('S20_22'), { dx: -0.5, fy: 0.9, fz: -1.0, yaw: -12, pitch: 30, dist: 22.9, tx: 1300, ty: 520 }],
      [at('S20_23'), { dx: -1.4, fy: 0.0, fz: 1.4, yaw: -16, pitch: 50, dist: 22, tx: 1190, ty: 560 }],
      [at('S20_25'), { dx: -0.5, fy: 0.9, fz: -1.0, yaw: -12, pitch: 30, dist: 23, tx: 1300, ty: 520 }],
      [at('S20_26'), { dx: -6.0, fy: 0.9, fz: -1.5, yaw: -28, pitch: 24, dist: 17, tx: 1180, ty: 520 }],   // board + kit; the strip falls below the frame
      [at('S20_29'), { dx: SITE, fy: 0.6, fz: -2.2, yaw: -22, pitch: 34, dist: 35, tx: 1190, ty: 610 }],
      [at('S20_31', 'below'), { dx: 1.0, fy: 0.5, fz: -2.6, yaw: -24, pitch: 40, dist: 22, tx: 1180, ty: 620 }],
      [Math.max(at('S20_31', 'below') + 1.4, to - 0.2), { dx: 1.0, fy: 0.5, fz: -2.6, yaw: -24, pitch: 40.5, dist: 21, tx: 1180, ty: 620 }],
    ]),
    heads: [
      [from, 'Get the *site* ready.', 'Before the first spade goes in.'],
      [at('S20_4'), 'Water and *power* first.', 'Steady water for mixing and curing. Ask about a temporary connection, and apply early.'],
      [at('S20_10'), 'Keep cement *dry*.', 'A small lockable shed or a covered corner, for cement, tools and fittings.'],
      [at('S20_14'), 'Mark it, check *setbacks*.', 'From the approved drawing, before digging starts.'],
      [at('S20_18'), 'Drawings stay on *site*.', 'In a plastic sleeve, where the mason can see them.'],
      [at('S20_19'), 'Plan around the *monsoon*.', 'Heavy rain can fill pits, soften the soil and stop work.'],
      [at('S20_22'), 'Ask your *engineer* when.', 'Given your plot and your soil.'],
      [at('S20_23'), 'Often, *foundation* before rains.', "But don't rush the work to beat the weather."],
      [at('S20_25'), 'Protect open *pits*.', 'Ask your engineer how to protect pits, steel and fresh concrete.'],
      [at('S20_26'), 'Site board, *first-aid* kit.', 'A board where local rules require one. A kit for the workers.'],
      [at('S20_29'), 'Part 4, *complete*.', 'Contract, money and site in place. Next: the foundation.'],
    ],
    figs: [
      [from, 'Station 20 · the site, ready to dig · not to scale'],
      [at('S20_4'), 'Site water and power · not to scale'],
      [at('S20_10'), 'Storage: cement off the ground, under cover · not to scale'],
      [at('S20_14'), 'Marking the house from the approved drawing · not to scale'],
      [at('S20_19'), 'Season strip · relative, no dates · not to scale'],
      [at('S20_26'), 'Site board and first-aid kit · sample only'],
      [at('S20_29'), 'Part 4 complete · next: foundation'],
    ],
    notes: [
      [at('S20_7'), at('S20_10'), '[TEMPORARY CONNECTIONS: ASK YOUR LOCAL BODY / ELECTRICITY SUPPLIER]'],
      [at('S20_11'), at('S20_14'), '[CEMENT STORAGE: CONFIRM WITH YOUR ENGINEER]'],
      [at('S20_15'), at('S20_18'), '[SETBACK RULES: CONFIRM WITH YOUR LOCAL BODY / ARCHITECT]'],
      [at('S20_20'), at('S20_26'), '[START SEASON + MONSOON PROTECTION: CONFIRM WITH YOUR ENGINEER]'],
      [at('S20_27'), at('S20_29'), '[SITE BOARD RULES: CONFIRM WITH YOUR LOCAL BODY / ADVOCATE]'],
    ],
    words: ['early', 'dry', 'setbacks', 'monsoon', 'engineer', 'foundation', 'first-aid'],
  };
}
