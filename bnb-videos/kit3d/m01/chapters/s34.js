// S34 · Waterproofing: bathrooms and terrace (lead verb TRAVEL, support CUT). Script: scripts/M01/part_7.md § S34.
// Station 34 = two cut-away models behind the track — a bathroom over a room below (left) and a terrace corner (right) — and numbered
// trays that ride the printed track to each model IN ORDER, each one becoming the next layer when it arrives ("this before that").
// Beats (on the narrator's word via env.tl):
//   S34_1–4   the room below the bathroom: damp patch spreads under the ceiling, musty smell, peeling paint near the floor (red = mistakes)
//   S34_5–7   two places: bathroom, then terrace, each takes the orange in turn · protect now (teal) vs repair later (red)
//   S34_8–10  bath trays wait on the track: 01 layer → 02 ponding test → 03 tile. Tray 01 rides in; the orange layer spreads on the floor
//             and turns up the walls, higher at the shower (height = your engineer, no number)
//   S34_11–12 the weak points take the orange: wall-floor corners, the floor trap, the pipe collar · ask your applicator (teal)
//   S34_13–16 tile tray stops at a bar (test before tile) · tray 02 rides in, water is held on the floor, the ceiling below stays dry
//             (teal tick) · bar lifts, tray 03 rides in, tiles go down · damp below = fix it now (red)
//   S34_17–21 terrace: sun, heat, heavy rain (rain) · three things · slope arrows run to the outlets (orange) · leaves cleared off the grates
//   S34_22    terrace trays ride in: 01 clean, sound, dry → 02 waterproofing layer (orange coat spreads, turns up the parapet) → 03 each cures
//   S34_23–25 the slab-parapet joint and the pipe opening take the orange (they move with heat) → flexible treatment (teal bead) ·
//             rigid filler cracks again (red zigzag + cross)
//   S34_26–27 tray 04: ponding on the terrace too · ask: what system, how many layers, written warranty (teal)
//   S34_28–29 protect it: a drill hovers over the finished terrace, red cross · ask how it will be resealed (teal)
//   S34_30–31 wide: both sealed (teal ticks), the camera glides on toward the openings of S35
// After `to`: both models stay finished (calm membrane + tiles, calm terrace coat + sealed joints); trays, water, rain, drill and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, storey, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const flat = (c, r = 0.95) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, flatShading: true });
  const calmMem = std('#5E7488', 0.6), sealGrey = std('#9AA3AD', 0.5), tealMat = std(COL.teal, 0.55), pvcMat = std('#D4D8DD', 0.5), steelMat = std('#8F979E', 0.5, { metalness: 0.3 });
  const darkMat = std('#2B3542', 0.7), leafMat = flat('#5E8A47'), drillMat = std('#4A5562', 0.6), wallMat = MAT.house, plasterMat = MAT.mortar;
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.12, transparent: true, opacity: 0.8 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const tileGrid = (nx, ny, a) => (c, w, h) => { c.fillStyle = 'rgba(0,0,0,0)'; c.strokeStyle = a; c.lineWidth = 3;
    for (let k = 1; k < nx; k++) { c.beginPath(); c.moveTo((w * k) / nx, 0); c.lineTo((w * k) / nx, h); c.stroke(); }
    for (let k = 1; k < ny; k++) { c.beginPath(); c.moveTo(0, (h * k) / ny); c.lineTo(w, (h * k) / ny); c.stroke(); } };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; if (u > 0) snap(o, Math.min(1, u), { drop, settle: 0.02 }); };
  const growY = (g, u) => { g.visible = u > 0.002; g.scale.set(1, Math.max(0.001, easeOut(u)), 1); };
  const growX = (g, u) => { g.visible = u > 0.002; g.scale.set(Math.max(0.001, easeOut(u)), 1, 1); };
  const setMat = (list, m) => list.forEach((o) => (o.material = m));
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };

  // ---------- layout (station-local) ----------
  const BX = -6.0, BZ = -2.4, TX = 6.2, TZ = -2.4;
  const BW = (x, y, z) => V(X + BX + x, y, BZ + z), TW3 = (x, y, z) => V(X + TX + x, y, TZ + z);

  // ================= BATHROOM over a room below (cut-away: front and right side open; hatched cut faces = CUT) =================
  const bath = new THREE.Group(); bath.position.set(BX, 0, BZ); root.add(bath);
  const bx0 = -1.8, bx1 = 1.8, bz0 = -1.4, bz1 = 1.4, WT = 0.15, Y0 = 0.1, YS = 1.5, YT = 1.66, YU = 2.9;
  bath.add(span(bx0, bx1, 0, Y0, bz0, bz1, MAT.concrete, 0.02));                                  // ground floor
  bath.add(span(bx0, bx1, Y0, YS, bz0, bz0 + WT, wallMat, 0.01), span(bx0, bx0 + WT, Y0, YS, bz0 + WT, bz1, wallMat, 0.01));   // room below
  bath.add(span(bx0, bx1, YS, YT, bz0, bz1, MAT.slab, 0.01));                                      // slab = bathroom floor = ceiling below
  bath.add(span(bx0, bx1, YT, YU, bz0, bz0 + WT, plasterMat, 0.01), span(bx0, bx0 + WT, YT, YU, bz0 + WT, bz1, plasterMat, 0.01)); // bathroom walls
  // hatched cut faces (CUT): slab front + right edges, wall ends
  bath.add(span(bx0, bx1, YS, YT, bz1, bz1 + 0.012, MAT.slabCut, 0.001), span(bx1, bx1 + 0.012, YS, YT, bz0, bz1, MAT.slabCut, 0.001));
  bath.add(span(bx0, bx0 + WT, Y0, YU, bz1, bz1 + 0.012, MAT.slabCut, 0.001), span(bx1, bx1 + 0.012, Y0, YS, bz0, bz0 + WT, MAT.slabCut, 0.001), span(bx1, bx1 + 0.012, YT, YU, bz0, bz0 + WT, MAT.slabCut, 0.001));
  const IX = bx0 + WT, IZ = bz0 + WT;                                                              // inner wall faces
  // damp patch under the ceiling (on the back wall of the room below) + peeling paint near the floor (left wall)
  const stain = printPlane(1.9, 0.9, (x, w, h) => { const g = x.createRadialGradient(w * 0.5, 0, 0, w * 0.5, 0, w * 0.55); g.addColorStop(0, 'rgba(92,70,48,0.85)'); g.addColorStop(0.55, 'rgba(110,86,60,0.55)'); g.addColorStop(1, 'rgba(110,86,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,60,40,0.6)'; x.lineWidth = 3; x.beginPath(); x.ellipse(w * 0.5, 0, w * 0.36, h * 0.62, 0, 0, Math.PI); x.stroke(); }, { px: 160, y: 0 });
  stain.rotation.set(0, 0, 0); stain.position.set(0.1, YS - 0.45, IZ + 0.006); stain.material.opacity = 0; bath.add(stain);
  const peel = printPlane(1.6, 0.42, (x, w, h) => { const r = rng(3404); for (let i = 0; i < 16; i++) { const px = r() * w, py = h * (0.35 + r() * 0.6), s = w * (0.03 + r() * 0.05);
    x.fillStyle = 'rgba(190,182,168,0.95)'; x.beginPath(); x.ellipse(px, py, s, s * 0.6, r() * 3, 0, 7); x.fill(); x.strokeStyle = 'rgba(70,58,46,0.7)'; x.lineWidth = 2; x.stroke(); } }, { px: 160, y: 0 });
  peel.rotation.set(0, Math.PI / 2, 0); peel.position.set(IX + 0.006, Y0 + 0.21, 0.2); peel.material.opacity = 0; bath.add(peel);
  // the waterproof layer: floor sheet (grows along x) + upstands (grow up), higher at the shower corner (back-left)
  const HU = 0.42, HS = 1.0, ym = YT + 0.005;
  const memFloor = new THREE.Group(); memFloor.position.set(IX, 0, 0); bath.add(memFloor);
  memFloor.add(span(0, bx1 - IX, ym, ym + 0.025, IZ + 0.005, bz1, M.orange, 0.004));
  const memUp = new THREE.Group(); memUp.position.y = ym; bath.add(memUp);
  memUp.add(span(IX + 0.02, -0.6, 0, HS, IZ + 0.005, IZ + 0.025, M.orange, 0.004), span(-0.6, bx1, 0, HU, IZ + 0.005, IZ + 0.025, M.orange, 0.004));
  memUp.add(span(IX + 0.005, IX + 0.025, 0, HS, IZ + 0.005, -0.25, M.orange, 0.004), span(IX + 0.005, IX + 0.025, 0, HU, -0.25, bz1, M.orange, 0.004));
  const memMeshes = [...meshes(memFloor), ...meshes(memUp)];
  // shower head on the back wall, floor trap, a pipe through the slab with its collar
  bath.add(span(-1.12, -1.08, YT + 0.3, YT + 1.12, IZ + 0.03, IZ + 0.07, steelMat, 0.008), span(-1.2, -1.0, YT + 1.08, YT + 1.13, IZ + 0.03, IZ + 0.24, steelMat, 0.01));
  const TRAP = V(0.35, ym + 0.031, 0.25), PIPE = V(1.15, 0, -0.55);
  const trap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.012, 28), darkMat); trap.position.copy(TRAP); bath.add(trap);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, YU - 0.5, 20), pvcMat); pipe.position.set(PIPE.x, Y0 + (YU - 0.5) / 2, PIPE.z); pipe.castShadow = true; bath.add(pipe);
  // weak points (orange while named): corner strips along both wall-floor junctions, trap ring, pipe collar
  const weak = new THREE.Group(); bath.add(weak);
  weak.add(span(IX + 0.03, bx1, ym + 0.026, ym + 0.07, IZ + 0.03, IZ + 0.075, M.orange, 0.01), span(IX + 0.03, IX + 0.075, ym + 0.026, ym + 0.07, IZ + 0.075, bz1, M.orange, 0.01));
  { const r = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 32), M.orange); r.rotation.x = Math.PI / 2; r.position.set(TRAP.x, ym + 0.045, TRAP.z); weak.add(r);
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.026, 8, 28), M.orange); c.rotation.x = Math.PI / 2; c.position.set(PIPE.x, ym + 0.05, PIPE.z); weak.add(c); }
  // ponding water (with a temporary mortar bund along the open edges), then floor tiles
  const bund = new THREE.Group(); bath.add(bund);
  bund.add(span(bx1 - 0.07, bx1 - 0.01, ym + 0.026, ym + 0.15, IZ + 0.03, bz1 - 0.01, plasterMat, 0.01), span(IX + 0.03, bx1 - 0.07, ym + 0.026, ym + 0.15, bz1 - 0.07, bz1 - 0.01, plasterMat, 0.01));
  const pond = new THREE.Group(); pond.position.y = ym + 0.03; bath.add(pond);
  pond.add(span(IX + 0.08, bx1 - 0.07, 0, 0.09, IZ + 0.08, bz1 - 0.07, waterMat, 0.004));
  const tiles = new THREE.Group(); bath.add(tiles);
  tiles.add(span(IX + 0.03, bx1, ym + 0.026, ym + 0.08, IZ + 0.03, bz1, MAT.tile, 0.006));
  { const tp = printPlane(bx1 - IX - 0.03, bz1 - IZ - 0.03, tileGrid(6, 6, MAT.tileLine(0.5)), { px: 120, y: 0 }); tp.position.set((IX + 0.03 + bx1) / 2, ym + 0.085, (IZ + 0.03 + bz1) / 2); tiles.add(tp); }

  // ================= TERRACE corner on a storey (front + left edges open) =================
  const ter = new THREE.Group(); ter.position.set(TX, 0, TZ); root.add(ter);
  const tx0 = -1.85, tx1 = 1.85, tz0 = -1.55, tz1 = 1.55, PT = 0.15, H1 = 1.25, YSl = 1.45, PH = 0.6;
  ter.add(storey(tx1 - tx0 - 0.3, tz1 - tz0 - 0.3, H1, { front: [{ x0: -1.0, x1: 0.0, y0: 0.35, y1: 0.95 }], left: [{ x0: -0.45, x1: 0.45, y0: 0.35, y1: 0.95 }], mat: MAT.house }));
  ter.add(span(tx0, tx1, H1, YSl, tz0, tz1, MAT.termSlab, 0.02));
  ter.add(span(tx0, tx1, YSl, YSl + PH, tz0, tz0 + PT, MAT.parapet, 0.015), span(tx1 - PT, tx1, YSl, YSl + PH, tz0 + PT, tz1, MAT.parapet, 0.015));
  const PIX = tx1 - PT, PIZ = tz0 + PT, yc = YSl + 0.005;                                         // parapet inner faces, coat base
  // outlets: two grates at the low (left) edge with spouts through the slab edge
  const OUT = [V(-1.55, 0, 1.05), V(-1.55, 0, -0.95)];
  const grate = (x, w, h) => { x.fillStyle = 'rgba(43,53,66,0.95)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,170,180,0.9)'; x.lineWidth = 4; x.strokeRect(3, 3, w - 6, h - 6);
    for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo((w * i) / 5, 4); x.lineTo((w * i) / 5, h - 4); x.stroke(); } };
  OUT.forEach((p) => { const g = printPlane(0.34, 0.34, grate, { px: 120, y: 0 }); g.position.set(p.x, yc + 0.03, p.z); ter.add(g);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 16), pvcMat); s.rotation.z = Math.PI / 2; s.position.set(tx0 - 0.15, YSl - 0.09, p.z); s.castShadow = true; ter.add(s); });
  // the waterproofing coat: floor (grows along −x → +x) + upstand on both parapet inner faces
  const coatF = new THREE.Group(); coatF.position.x = tx0; ter.add(coatF);
  coatF.add(span(0, PIX - 0.005 - tx0, yc, yc + 0.02, PIZ + 0.005, tz1, M.orange, 0.004));
  const coatU = new THREE.Group(); coatU.position.y = yc; ter.add(coatU);
  coatU.add(span(tx0, PIX - 0.005, 0, 0.3, PIZ + 0.005, PIZ + 0.022, M.orange, 0.004), span(PIX - 0.022, PIX - 0.005, 0, 0.3, PIZ + 0.022, tz1, M.orange, 0.004));
  const coatMeshes = [...meshes(coatF), ...meshes(coatU)];
  // pipe opening through the terrace, leaves on the front grate
  const PO = V(0.55, 0, 0.25);
  { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 20), pvcMat); p.position.set(PO.x, YSl + 0.27, PO.z); p.castShadow = true; ter.add(p); }
  const leaves = []; { const r = rng(3421); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), leafMat); l.scale.set(1, 0.3, 0.7); l.rotation.y = r() * 3;
    l.userData.p = [OUT[0].x + (r() - 0.5) * 0.36, OUT[0].z + (r() - 0.5) * 0.36, r()]; ter.add(l); leaves.push(l); } }
  // slope arrows (orange while "slope" is the idea, then calm label blue) running to the outlets
  const slopePts = [[V(1.35, 0, 1.15), V(0.2, 0, 1.1), V(-1.3, 0, 1.05)], [V(1.35, 0, 0.1), V(0.0, 0, 0.45), V(-1.3, 0, 1.0)], [V(1.35, 0, -0.35), V(0.0, 0, -0.65), V(-1.3, 0, -0.92)]];
  const mkSlope = (color) => { const g = new THREE.Group(); slopePts.forEach((ps) => g.add(flowLine(ps.map((p) => V(p.x, yc + 0.035, p.z)), { color, width: 0.05, dash: 0.2, gap: 0.1, normal: V(0, 1, 0), arrows: 2, opacity: 0.999 }))); ter.add(g); return g; };
  const slopeO = mkSlope(PP.orange), slopeC = mkSlope(PP.label);
  // the moving joints: slab-to-parapet corner + pipe collar (orange → teal flexible bead → calm sealant)
  const mkJoint = (mat) => { const g = new THREE.Group();
    g.add(span(tx0, PIX - 0.03, yc + 0.02, yc + 0.075, PIZ + 0.025, PIZ + 0.07, mat, 0.012), span(PIX - 0.07, PIX - 0.025, yc + 0.02, yc + 0.075, PIZ + 0.07, tz1, mat, 0.012));
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 28), mat); c.rotation.x = Math.PI / 2; c.position.set(PO.x, yc + 0.045, PO.z); g.add(c); ter.add(g); return g; };
  const jointO = mkJoint(M.orange), jointT = mkJoint(tealMat); const jointTM = meshes(jointT);
  const jCollarO = jointO.children[2];
  // terrace ponding: water held inside a temporary bund along the open edges
  const tbund = new THREE.Group(); ter.add(tbund);
  tbund.add(span(tx0, tx0 + 0.07, yc + 0.02, yc + 0.16, PIZ + 0.03, tz1, plasterMat, 0.01), span(tx0 + 0.07, PIX - 0.03, yc + 0.02, yc + 0.16, tz1 - 0.07, tz1, plasterMat, 0.01));
  const tpond = new THREE.Group(); tpond.position.y = yc + 0.022; ter.add(tpond);
  tpond.add(span(tx0 + 0.08, PIX - 0.08, 0, 0.1, PIZ + 0.08, tz1 - 0.08, waterMat, 0.004));
  // rain over the terrace (sun, heat, heavy rain)
  const drops = []; { const r = rng(3418); for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.32, 0.014), rainMat); d.userData.p = [lerp(tx0, tx1, r()), lerp(tz0, tz1, r()), r(), 0.8 + r() * 0.5]; ter.add(d); drops.push(d); } }
  // the drill (neutral, no brand) that must not touch the finished floor
  const drill = new THREE.Group(); ter.add(drill);
  drill.add(block(0.56, 0.2, 0.16, drillMat, { r: 0.04, at: V(0.0, 0.42, 0) }), block(0.13, 0.34, 0.14, drillMat, { r: 0.03, at: V(0.17, 0.2, 0) }));
  { const bit = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.36, 10), steelMat); bit.rotation.z = Math.PI / 2; bit.position.set(-0.46, 0.42, 0); drill.add(bit); }
  drill.rotation.z = Math.PI / 2; drill.traverse((o) => { if (o.isMesh) o.castShadow = true; });

  // ================= TRAVEL: numbered trays ride the printed track to each model, in order =================
  const mkTray = (n, fill) => { const g = new THREE.Group(); g.add(block(1.0, 0.08, 0.78, MAT.tray, { r: 0.02, at: V(0, 0.04, 0) })); fill(g);
    const num = printText(n, { size: 0.32, weight: 600, spacing: 0.08, color: PAL.ink }); num.position.set(0, 0.005, 0.82); g.add(num); g.userData.num = num; root.add(g); return g; };
  const sheetFill = (mat, flap) => (g) => { g.add(block(0.72, 0.03, 0.56, mat, { r: 0.006, at: V(0, 0.095, 0) })); if (flap) g.add(block(0.72, 0.26, 0.03, mat, { r: 0.006, at: V(0, 0.22, -0.265) })); };
  const waterFill = (g) => { g.add(span(-0.38, 0.38, 0.08, 0.16, -0.3, 0.3, plasterMat, 0.01)); g.add(span(-0.33, 0.33, 0.1, 0.17, -0.25, 0.25, waterMat, 0.004)); };
  const tileFill = (g) => { g.add(block(0.72, 0.05, 0.56, MAT.tile, { r: 0.006, at: V(0, 0.105, 0) })); const tp = printPlane(0.72, 0.56, tileGrid(3, 3, MAT.tileLine(0.55)), { px: 120, y: 0 }); tp.position.set(0, 0.134, 0); g.add(tp); };
  const slabFill = (top) => (g) => { g.add(block(0.72, 0.1, 0.56, MAT.termSlab, { r: 0.01, at: V(0, 0.13, 0) })); if (top) g.add(block(0.7, 0.025, 0.54, top, { r: 0.005, at: V(0, 0.195, 0) })); };
  const bT = [mkTray('01', sheetFill(M.orange, true)), mkTray('02', waterFill), mkTray('03', tileFill)];
  const tT = [mkTray('01', slabFill(null)), mkTray('02', slabFill(M.orange)), mkTray('03', slabFill(calmMem)), mkTray('04', waterFill)];
  const bTo = meshes(bT[0]).filter((m) => m.material === M.orange), tTo = meshes(tT[1]).filter((m) => m.material === M.orange);
  const BQ = [-8.8, -10.0, -11.2], BDEST = BX + 0.3, TQ = [3.4, 2.2, 1.0, -1.0], TDEST = TX - 0.5;
  const stopBar = printLine(-7.75, -0.62, -7.75, 0.62, 0.07, PP.label, 0.999, 0.006); root.add(stopBar);

  // ---------- cues ----------
  const c = {
    stain: at('S34_2', 'damp'), musty: at('S34_3', 'musty'), peel: at('S34_4', 'peeling'), two: at('S34_5'), bathO: at('S34_6', 'bathrooms'), terO: at('S34_6', 'terrace'),
    cheap: at('S34_7', 'cheaper'), repair: at('S34_7', 'repair'), b8: at('S34_8'),
    b1go: at('S34_9', 'waterproofing') - 0.35, memF: at('S34_9', 'floor') - 0.1, memU: at('S34_9', 'walls') - 0.2, height: at('S34_10', 'height'), shower: at('S34_10', 'shower'),
    weak: at('S34_11'), corners: at('S34_11', 'corners'), trapW: at('S34_11', 'trap'), pipeW: at('S34_11', 'pipe'), ask: at('S34_12', 'applicator'),
    pond: at('S34_13', 'ponding'), held: at('S34_14', 'held'), ceiling: at('S34_14', 'ceiling'), dry: at('S34_15', 'dry'), tile: at('S34_15', 'tile'), damp: at('S34_16', 'damp'),
    ter: at('S34_17'), rain: at('S34_18', 'sun'), three: at('S34_19'), slope: at('S34_20', 'slope'), outlets: at('S34_21', 'outlets'), clear: at('S34_21', 'clear'),
    sys: at('S34_22'), clean: at('S34_22', 'clean'), order: at('S34_22', 'order'), cure: at('S34_22', 'cure'),
    joint: at('S34_23', 'joint'), heat: at('S34_23', 'heat'), pipeO: at('S34_24', 'pipe'), flex: at('S34_25', 'flexible'), rigid: at('S34_25', 'rigid'),
    tpond: at('S34_26', 'ponding'), sysQ: at('S34_27', 'system'), layQ: at('S34_27', 'layers'), warQ: at('S34_27', 'warranty'),
    protect: at('S34_28'), drill: at('S34_29', 'drill'), reseal: at('S34_29', 'resealed'), sealed: at('S34_30'), next: at('S34_31'),
  };
  // tray timing: [go, gone] — gone = it has become the layer on the model
  const bGo = [c.b1go, c.pond - 0.55, c.tile - 0.55], bGone = [c.memU + 0.2, c.held + 0.1, c.tile + 1.1];
  const tGo = [c.clean - 0.75, c.order - 1.1, c.cure - 1.2, c.tpond - 0.9], tGone = [tGo[0] + 1.55, tGo[1] + 1.55, tGo[2] + 1.55, tGo[3] + 1.6];
  const coatCalm = tGone[2], tileIn = bGone[2] - 0.15;

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    root.visible = on;
    // ---- bathroom ----
    stain.material.opacity = 0.95 * (vis(tt, c.stain, c.two + 0.4, 0.9, 0.6) + 0.55 * vis(tt, c.damp, c.ter, 0.4, 0.5));
    stain.visible = stain.material.opacity > 0.003; stain.scale.set(Math.max(0.001, 0.4 + 0.6 * ease(prog(tt, c.stain, 1.6))), 1, 1);
    peel.material.opacity = vis(tt, c.peel, c.two + 0.4, 0.5, 0.6); peel.visible = peel.material.opacity > 0.003;
    growX(memFloor, prog(tt, c.memF, 0.9)); growY(memUp, prog(tt, c.memU, 0.8));
    { const k = Math.min(1, 0.45 + 0.55 * ease(prog(tt, c.shower - 0.3, 0.6))); memUp.children.forEach((m, i) => { if (i === 0 || i === 2) { m.scale.y = k; m.position.y = (HS / 2) * k; } }); }
    setMat(memMeshes, tt >= c.b1go && tt < c.weak ? M.orange : calmMem);
    { const a = vis(tt, c.corners - 0.1, c.pond, 0.3, 0.3); weak.visible = a > 0.02; weak.children.forEach((m, i) => { const t0 = i < 2 ? c.corners : i === 2 ? c.trapW : c.pipeW; m.visible = tt >= t0 - 0.1; }); }
    { const b = vis(tt, c.pond, c.dry + 0.9, 0.4, 0.5); bund.visible = b > 0.02; bund.scale.set(1, Math.max(0.001, b), 1); }
    { const w = ease(prog(tt, c.held, 1.4)) * (1 - ease(prog(tt, c.dry + 0.2, 0.7))); pond.visible = w > 0.005; pond.scale.set(1, Math.max(0.001, w), 1); }
    growY(tiles, prog(tt, tileIn, 0.6));
    // ---- terrace ----
    growX(coatF, prog(tt, tGone[1] - 0.25, 1.0)); growY(coatU, prog(tt, tGone[1] + 0.4, 0.7));
    setMat(coatMeshes, tt < coatCalm ? M.orange : calmMem);
    leaves.forEach((l) => { const [x, z, ph] = l.userData.p; const u = ease(prog(tt, c.clear + ph * 0.3, 0.9)); l.visible = u < 0.98; l.position.set(x - u * 1.2, yc + 0.06 + u * 0.9, z + u * 0.3); });
    { const a = vis(tt, c.slope - 0.1, c.outlets, 0.4, 0.3), b = vis(tt, c.outlets - 0.2, c.sys + 0.2, 0.3, 0.4);
      [[slopeO, a], [slopeC, b * 0.85]].forEach(([g, k]) => { g.visible = k > 0.01; g.traverse((o) => { if (o.material) o.material.opacity = k; }); }); }
    { const a = vis(tt, c.joint - 0.1, c.flex, 0.3, 0.25); jointO.visible = a > 0.02; jointO.children.forEach((m, i) => { m.visible = i < 2 || tt >= c.pipeO - 0.1; });
      const p = 1 + 0.35 * Math.max(0, Math.sin((tt - c.heat) * 9)) * vis(tt, c.heat, c.pipeO, 0.2, 0.3); jointO.children[0].scale.set(1, p, 1); jointO.children[1].scale.set(1, p, 1); jCollarO.scale.setScalar(1); }
    { const u = prog(tt, c.flex, 0.5); jointT.visible = u > 0.01; jointT.scale.set(1, Math.max(0.001, easeOut(u)), 1); setMat(jointTM, tt < c.protect ? tealMat : sealGrey); }
    { const b = vis(tt, tGone[3] - 0.4, c.protect + 0.6, 0.4, 0.5); tbund.visible = b > 0.02; tbund.scale.set(1, Math.max(0.001, b), 1);
      const w = ease(prog(tt, tGone[3] - 0.2, 1.3)) * (1 - ease(prog(tt, c.protect, 0.6))); tpond.visible = w > 0.005; tpond.scale.set(1, Math.max(0.001, w), 1); }
    { const ra = vis(tt, c.rain, c.slope, 0.4, 0.7); rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 3.2 - ((((t * sp * 2.2 + ph * 3.2) % 3.2) + 3.2) % 3.2); d.position.set(x, YSl + 0.1 + y, z); }); }
    { const a = vis(tt, c.protect + 0.4, c.sealed, 0.5, 0.5); drill.visible = a > 0.02; const dn = ease(prog(tt, c.drill, 0.9)) * (1 - ease(prog(tt, c.drill + 1.6, 0.8)));
      drill.position.set(-0.4, YSl + 0.95 - 0.45 * dn + 0.5 * (1 - a), 0.45); }
    // ---- trays (TRAVEL) ----
    const show = (g, t0, gone) => { const s = 1 - ease(prog(tt, gone, 0.45)); g.visible = on && tt >= t0 && s > 0.002; if (!g.visible) return false; g.scale.setScalar(Math.max(0.001, s)); return true; };
    bT.forEach((g, i) => { const t0 = c.b8 + i * 0.15; if (!show(g, t0, bGone[i])) return;
      let x = BQ[i]; if (i === 2) x = lerp(x, -8.45, ease(prog(tt, c.pond + 0.4, 1.2))); x = lerp(x, BDEST, ease(prog(tt, bGo[i], 1.3)));
      g.position.set(x, 0, 0); const u = Math.min(1, (tt - t0) / 0.5); g.position.y = u < 1 ? 0.7 * (1 - easeOut(u)) : 0; });
    tT.forEach((g, i) => { const t0 = c.sys + i * 0.15; if (!show(g, t0, tGone[i])) return;
      const x = lerp(TQ[i], TDEST, ease(prog(tt, tGo[i], 1.3))); g.position.set(x, 0, 0); const u = Math.min(1, (tt - t0) / 0.5); g.position.y = u < 1 ? 0.7 * (1 - easeOut(u)) : 0; });
    setMat(bTo, M.orange); setMat(tTo, M.orange);
    { const a = vis(tt, c.pond + 0.3, c.tile - 0.3, 0.4, 0.3); stopBar.visible = a > 0.01; stopBar.material.opacity = a; }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = env.proj;
    const end = to - 0.5;
    // symptoms (red = mistakes)
    L(BW(0.1, YS - 0.15, IZ + 0.05), { dx: 150, dy: -150 }, 'DAMP PATCH', { side: 1, color: COL.red, sub: 'CEILING BELOW THE BATHROOM' }, vis(t, c.stain + 0.4, c.two, 0.3, 0.35));
    { const a = vis(t, c.musty + 0.1, c.two, 0.3, 0.35); if (a > 0) { const q = P(BW(0.2, 0.75, 0.3)); ctx.save(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = COL.label; ctx.lineWidth = 3; ctx.lineCap = 'round';
        for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let s = 0; s <= 20; s++) { const yy = q[1] - s * 4.5 - ((t * 22) % 18); const xx = q[0] - 40 + k * 40 + Math.sin(s * 0.6 + t * 3 + k) * 7; s ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore();
        L([q[0] + 60, q[1] - 70], { dx: 170, dy: -20 }, 'MUSTY SMELL', { side: 1, color: COL.red, sub: 'AFTER THE FIRST MONSOON' }, a); } }
    L(BW(IX + 0.02, Y0 + 0.25, 0.5), { dx: 220, dy: 70 }, 'PEELING PAINT', { side: 1, color: COL.red, sub: 'NEAR THE FLOOR' }, vis(t, c.peel + 0.3, c.two, 0.3, 0.35));
    // two places: each takes the orange in turn
    { const ab = vis(t, c.bathO - 0.1, c.b8, 0.3, 0.4), at2 = vis(t, c.terO - 0.1, c.b8, 0.3, 0.4);
      env.ring(BW(0, YT, 0), t, c.bathO, COL.orange, 20, 160); env.ring(TW3(0, YSl, 0), t, c.terO, COL.orange, 20, 160);
      L(BW(0, YU + 0.1, -0.6), { dx: 30, dy: -120 }, 'BATHROOMS', { side: 1, num: 1, hot: t < c.terO }, ab);
      L(TW3(0, YSl + PH + 0.1, -0.8), { dx: 30, dy: -120 }, 'TERRACE', { side: 1, num: 2, hot: true }, at2); }
    env.chip('PROTECT DURING CONSTRUCTION', 1200, 760, { kind: 'teal', a: vis(t, c.cheap, c.b8, 0.3, 0.4), size: 18 });
    env.chip('REPAIR LATER', 1200, 812, { kind: 'red', a: vis(t, c.repair, c.b8, 0.3, 0.4), size: 18 });
    // bathroom: the trays, the layer, height, weak points, ponding, tile
    const trayNames = ['WATERPROOF LAYER', 'PONDING TEST', 'TILE'];
    // a waiting tray low in the frame would put its label in the caption band: fade it out there (labelY = elbow height)
    const bandFade = (p3, dy) => Math.max(0, Math.min(1, (820 - (P(p3)[1] + dy)) / 60));
    bT.forEach((g, i) => { const gp = g.position.clone().add(V(X, 0.3, 0)); const a = vis(t, i === 0 ? c.b8 + 0.5 : bGo[i - 1] + 1.0, bGo[i] + 1.3, 0.3, 0.3) * bandFade(gp, -70); if (a <= 0 || !g.visible) return;
      L(gp, { dx: 120, dy: -70 }, trayNames[i], { side: 1, num: i + 1, hot: i === 0 && t >= c.b1go }, a); });
    L(BW(0.9, ym + 0.03, 0.6), { dx: 120, dy: -170 }, 'FLOOR + UP THE WALLS', { side: 1, hot: true, sub: 'BEFORE TILES' }, vis(t, c.memF + 0.4, c.height, 0.3, 0.3));
    { const a = vis(t, c.height, c.weak, 0.3, 0.3); if (a > 0) { const p0 = P(BW(-0.25, ym, IZ + 0.03)), p1 = P(BW(-0.25, ym + HU, IZ + 0.03)), p2 = P(BW(-1.0, ym + HS, IZ + 0.03));
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(p0[0] + 26, p0[1]); ctx.lineTo(p1[0] + 26, p1[1]); ctx.moveTo(p0[0] + 16, p0[1]); ctx.lineTo(p0[0] + 36, p0[1]); ctx.moveTo(p1[0] + 16, p1[1]); ctx.lineTo(p1[0] + 36, p1[1]); ctx.stroke(); ctx.restore();
        L([p1[0] + 26, p1[1]], { dx: 160, dy: -90 }, 'HEIGHT · YOUR ENGINEER', { side: 1, sub: 'NO NUMBER HERE' }, a);
        L(p2, { dx: 90, dy: -110 }, 'HIGHER AT THE SHOWER', { side: 1, hot: true }, vis(t, c.shower, c.weak, 0.3, 0.3)); } }
    [[c.corners, BW(IX + 0.05, ym + 0.05, 0.4), 'CORNERS', { dx: 230, dy: 90 }], [c.trapW, BW(TRAP.x, ym + 0.05, TRAP.z), 'FLOOR TRAP', { dx: 250, dy: 40 }], [c.pipeW, BW(PIPE.x, ym + 0.06, PIPE.z), 'PIPE THROUGH', { dx: 170, dy: -110 }]]
      .forEach(([t0, p, s, d], i) => { env.ring(p, t, t0, COL.orange, 12, 70); L(p, d, s, { side: 1, num: i + 1, hot: true }, vis(t, t0 + 0.15, c.pond, 0.3, 0.3)); });
    L(BW(PIPE.x, YU - 0.5, PIPE.z), { dx: 140, dy: -60 }, 'ASK YOUR APPLICATOR', { side: 1, color: COL.teal, sub: 'HOW EACH ONE IS SEALED' }, vis(t, c.ask, c.pond, 0.3, 0.3));
    { const a = vis(t, c.pond + 0.5, c.tile - 0.2, 0.3, 0.3); if (a > 0) { const q = P(V(X - 7.75, 0, 0.7)); env.chip('TEST BEFORE TILE', q[0], q[1] + 34, { a, align: 'center', size: 16 }); } }
    L(BW(0.0, ym + 0.12, 0.6), { dx: 230, dy: -90 }, 'WATER HELD', { side: 1, sub: 'FOR A SET TIME' }, vis(t, c.held + 0.5, c.dry, 0.3, 0.3));
    { const a = vis(t, c.ceiling, c.damp, 0.3, 0.3); if (a > 0) { const q = P(BW(0.4, YS - 0.3, IZ + 0.05)); env.tick(q[0], q[1], 22, ease(prog(t, c.dry, 0.45)) * a, COL.teal, 5);
        L(q, { dx: 210, dy: 40 }, c.dry <= t ? 'DRY BELOW → TILE' : 'CHECK THE CEILING BELOW', { side: 1, color: c.dry <= t ? COL.teal : COL.label }, a); } }
    { const a = vis(t, c.damp, c.ter, 0.3, 0.35); if (a > 0) { const q = P(BW(0.1, YS - 0.25, IZ + 0.05)); env.cross(q[0] - 40, q[1] + 30, 14, a, COL.red);
        L(q, { dx: 210, dy: 90 }, 'DAMP BELOW', { side: 1, color: COL.red, sub: 'FIX IT NOW, WHILE IT IS EASY' }, a); } }
    // terrace: weather, three things, slope, outlets
    ['SUN', 'HEAT', 'HEAVY RAIN'].forEach((s, i) => env.chip(s, 1200 + i * 120 + (i > 1 ? 10 : 0), 250, { a: vis(t, at('S34_18', ['sun', 'heat', 'rain'][i]), c.three, 0.3, 0.35), size: 18 }));
    ['1  SLOPE', '2  OUTLETS', '3  THE SYSTEM'].forEach((s, i) => { const t0 = [c.slope, c.outlets, c.sys][i];
      env.chip(s, 1560, 250 + i * 46, { a: vis(t, c.three + i * 0.15, c.clean, 0.3, 0.4), size: 18, kind: t >= t0 ? 'chalk' : 'label' }); });
    L(TW3(0.2, yc + 0.04, 0.6), { dx: 60, dy: -200 }, 'SLOPE', { side: 1, hot: true, sub: 'WATER RUNS TO THE OUTLETS' }, vis(t, c.slope + 0.3, c.outlets, 0.3, 0.3));
    OUT.forEach((p, i) => env.ring(TW3(p.x, yc + 0.03, p.z), t, c.outlets + i * 0.15, COL.orange, 12, 70));
    L(TW3(OUT[0].x, yc + 0.03, OUT[0].z), { dx: 260, dy: 70 }, 'ENOUGH OUTLETS', { side: 1, hot: true, sub: 'KEPT CLEAR OF LEAVES' }, vis(t, c.outlets + 0.2, c.sys, 0.3, 0.35));
    // terrace trays: in order
    const tNames = ['CLEAN · SOUND · DRY', 'WATERPROOFING LAYER', 'EACH LAYER CURES', 'PONDING TEST'];
    tT.forEach((g, i) => { const gp = g.position.clone().add(V(X, 0.3, 0)); const a = vis(t, i === 0 ? c.sys + 0.5 : tGo[i - 1] + 1.0, tGo[i] + 1.35, 0.3, 0.3) * bandFade(gp, -80); if (a <= 0 || !g.visible) return;
      L(gp, { dx: 110, dy: -80 }, tNames[i], { side: 1, num: i + 1, hot: i === 1 && t >= tGo[1] }, a); });
    L(TW3(0.0, yc + 0.03, 0.9), { dx: 160, dy: -110 }, 'IN THE RIGHT ORDER', { side: 1, hot: t < coatCalm, sub: t < coatCalm ? 'ON A CLEAN, SOUND, DRY SURFACE' : 'EACH LAYER ALLOWED TO CURE' }, vis(t, tGone[1], c.joint, 0.3, 0.3));
    // joints
    L(TW3(-0.6, yc + 0.07, PIZ + 0.05), { dx: 40, dy: -170 }, 'SLAB-PARAPET JOINT', { side: 1, hot: t < c.flex, sub: 'MOVES MOST WITH HEAT' }, vis(t, c.joint + 0.2, c.rigid, 0.3, 0.3));
    L(TW3(PO.x, yc + 0.05, PO.z), { dx: 170, dy: 110 }, 'PIPE OPENING', { side: 1, hot: t < c.flex }, vis(t, c.pipeO + 0.1, c.rigid, 0.3, 0.3));
    L(TW3(PIX - 0.05, yc + 0.08, 0.6), { dx: 170, dy: -90 }, 'FLEXIBLE TREATMENT', { side: 1, color: COL.teal }, vis(t, c.flex + 0.3, c.tpond, 0.3, 0.35));
    { const a = vis(t, c.rigid, c.tpond, 0.25, 0.35); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.red; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.beginPath();
        const k = ease(prog(t, c.rigid, 0.8)), n = 12; for (let s = 0; s <= n * k; s++) { const q = P(TW3(lerp(tx0 + 0.2, PIX - 0.3, s / n), yc + 0.08, PIZ + 0.06 + (s % 2 ? 0.08 : -0.02))); s ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
        const q = P(TW3(-1.0, yc + 0.08, PIZ + 0.05)); env.cross(q[0], q[1] - 30, 14, a, COL.red); L(q, { dx: -40, dy: -160 }, 'RIGID FILLER', { side: 1, color: COL.red, sub: 'CRACKS AGAIN' }, a); } }
    // ponding again + the three questions
    L(TW3(-0.2, yc + 0.12, 0.7), { dx: 110, dy: -180 }, 'PONDING TEST · AGAIN', { side: 1, sub: 'BEFORE YOU CALL IT DONE' }, vis(t, tGone[3] + 0.3, c.protect, 0.3, 0.3));
    [['WHAT SYSTEM?', c.sysQ], ['HOW MANY LAYERS?', c.layQ], ['WRITTEN WARRANTY?', c.warQ]].forEach(([s, t0], i) => env.chip(s, 1500, 250 + i * 46, { kind: 'teal', a: vis(t, t0, c.protect, 0.3, 0.4), size: 18 }));
    // protect: no drilling without a reseal plan
    { const a = vis(t, c.drill, c.sealed - 1.25, 0.3, 0.3); if (a > 0) { const q = P(TW3(-0.4, YSl + 0.3, 0.45)); env.cross(q[0], q[1], 18, a, COL.red);
        L(TW3(-0.4, YSl + 1.0, 0.45), { dx: -20, dy: -120 }, "DON'T DRILL A FINISHED FLOOR", { side: 1, color: COL.red }, a); } }
    L(TW3(-0.4, yc + 0.03, 0.9), { dx: 120, dy: 90 }, 'ASK FIRST', { side: 1, color: COL.teal, sub: 'HOW WILL IT BE RESEALED?' }, vis(t, c.reseal - 0.2, c.sealed - 1.25, 0.3, 0.3));
    // sealed against water
    { const a = vis(t, c.sealed + 0.2, end, 0.4, 0.4); if (a > 0) { [BW(0, YU + 0.15, 0), TW3(0, YSl + PH + 0.15, 0)].forEach((p, i) => { const q = P(p); env.tick(q[0], q[1] - 20, 22, ease(prog(t, c.sealed + 0.2 + i * 0.3, 0.5)) * a, COL.teal, 5); });
        L(TW3(0, YSl + PH + 0.15, 0), { dx: 40, dy: -110 }, 'SEALED', { side: 1, color: COL.teal, sub: 'BATHROOMS + TERRACE' }, a); } }
  }

  return {
    from, to, update, draw,
    verbs: ['TRAVEL', 'CUT'],
    keys: [
      K(from, 34, { dx: BX + 0.6, fy: 1.3, fz: BZ + 0.6, yaw: -28, pitch: 22, dist: 20, tx: 1180, ty: 560 }),
      K(c.stain, 34, { dx: BX + 0.5, fy: 1.0, fz: BZ + 0.6, yaw: -27, pitch: 7, dist: 16.5, tx: 1170, ty: 600 }),
      K(c.peel + 1.0, 34, { dx: BX + 0.5, fy: 1.0, fz: BZ + 0.6, yaw: -27, pitch: 7.5, dist: 16, tx: 1170, ty: 600 }),
      K(c.two, 34, { dx: 0.4, fy: 1.0, fz: -1.4, yaw: -20, pitch: 28, dist: 36, tx: 1200, ty: 560 }),
      K(c.cheap + 1.5, 34, { dx: 0.4, fy: 1.0, fz: -1.4, yaw: -20, pitch: 28.5, dist: 35, tx: 1200, ty: 560 }),
      K(c.b8, 34, { dx: BX - 1.6, fy: 1.1, fz: -1.2, yaw: -24, pitch: 27, dist: 22, tx: 1170, ty: 580 }),
      K(c.memF, 34, { dx: BX + 0.2, fy: 1.7, fz: BZ + 0.4, yaw: -27, pitch: 30, dist: 16.5, tx: 1160, ty: 600 }),
      K(c.height, 34, { dx: BX - 0.2, fy: 2.1, fz: BZ + 0.2, yaw: -27, pitch: 24, dist: 15, tx: 1160, ty: 600 }),
      K(c.weak, 34, { dx: BX + 0.2, fy: 1.8, fz: BZ + 0.3, yaw: -27, pitch: 33, dist: 15, tx: 1160, ty: 610 }),
      K(c.ask + 1.0, 34, { dx: BX + 0.2, fy: 1.8, fz: BZ + 0.3, yaw: -27, pitch: 32, dist: 15.5, tx: 1160, ty: 610 }),
      K(c.pond, 34, { dx: BX - 1.4, fy: 1.2, fz: -1.3, yaw: -24, pitch: 24, dist: 21, tx: 1170, ty: 580 }),
      K(c.ceiling, 34, { dx: BX + 0.3, fy: 1.0, fz: BZ + 0.6, yaw: -26, pitch: 8, dist: 16.5, tx: 1170, ty: 600 }),
      K(c.tile, 34, { dx: BX - 0.6, fy: 1.3, fz: -1.4, yaw: -25, pitch: 25, dist: 19.5, tx: 1170, ty: 580 }),
      K(c.damp + 1.0, 34, { dx: BX + 0.2, fy: 1.0, fz: BZ + 0.6, yaw: -26, pitch: 8.5, dist: 17, tx: 1170, ty: 600 }),
      K(c.ter, 34, { dx: TX + 0.2, fy: 1.5, fz: TZ + 0.4, yaw: -28, pitch: 28, dist: 19, tx: 1170, ty: 600 }),
      K(c.three + 0.5, 34, { dx: TX + 0.2, fy: 1.5, fz: TZ + 0.4, yaw: -28, pitch: 29, dist: 18.5, tx: 1170, ty: 600 }),
      K(c.slope, 34, { dx: TX, fy: 1.5, fz: TZ + 0.2, yaw: -26, pitch: 42, dist: 15.5, tx: 1170, ty: 600 }),
      K(c.sys, 34, { dx: TX - 1.6, fy: 1.0, fz: -1.1, yaw: -22, pitch: 30, dist: 21, tx: 1200, ty: 560 }),
      K(c.cure, 34, { dx: TX - 0.8, fy: 1.2, fz: -1.5, yaw: -23, pitch: 31, dist: 19.5, tx: 1190, ty: 580 }),
      K(c.joint, 34, { dx: TX + 0.1, fy: 1.6, fz: TZ + 0.1, yaw: -27, pitch: 33, dist: 14.5, tx: 1160, ty: 600 }),
      K(c.rigid + 1.0, 34, { dx: TX + 0.1, fy: 1.6, fz: TZ + 0.1, yaw: -27, pitch: 34, dist: 14.5, tx: 1160, ty: 600 }),
      K(c.tpond - 0.8, 34, { dx: TX - 1.2, fy: 1.2, fz: -1.5, yaw: -25, pitch: 30, dist: 19.5, tx: 1170, ty: 600 }),
      K(c.protect, 34, { dx: TX, fy: 1.7, fz: TZ + 0.3, yaw: -27, pitch: 28, dist: 16.5, tx: 1170, ty: 610 }),
      K(c.sealed - 1.25, 34, { dx: TX, fy: 1.6, fz: TZ + 0.3, yaw: -27, pitch: 29, dist: 15.5, tx: 1170, ty: 610 }),
      K(c.sealed, 34, { dx: 0.4, fy: 1.0, fz: -1.4, yaw: -20, pitch: 28, dist: 36, tx: 1200, ty: 560 }),
      K(Math.max(c.next + 0.4, c.sealed + 1.3), 34, { dx: 2.6, fy: 1.0, fz: -1.4, yaw: -21, pitch: 28, dist: 35, tx: 1200, ty: 560 }),
    ],
    heads: [
      [from, 'Water damage is *slow*.', 'A damp patch, a musty smell, peeling paint near the floor.'],
      [c.two, 'Two places to *protect*.', 'Bathrooms and the terrace: far cheaper now than repairs later.'],
      [c.b8, 'The *layer* goes first.', 'On the floor and up the walls, before tiles.'],
      [c.height, 'Higher around the *shower*.', 'Up the wall to a height your engineer specifies.'],
      [c.weak, 'Seal the *weak* points.', 'Corners, the floor trap, every pipe through. Ask how each is sealed.'],
      [c.pond - 0.3, 'Then a *ponding* test.', 'Water held on the floor; someone checks the ceiling below.'],
      [c.dry, 'Dry below, then *tile*.', "Damp means fix it now, while it's still easy."],
      [c.ter, 'Now the *terrace*.', 'Sun, heat and heavy rain, every year.'],
      [c.slope, '*Slope* to clear outlets.', 'Water runs to enough outlets, kept clear of leaves.'],
      [c.sys, 'Layers in the right *order*.', 'On a clean, sound, dry surface. Each layer allowed to cure.'],
      [c.joint, 'Where the joint *moves*.', 'Slab to parapet, and pipe openings: flexible treatment, not rigid filler.'],
      [c.tpond, 'Test it, then *ask*.', "Ponding again. What system, how many layers, a written warranty?"],
      [c.protect, '*Protect* the finished floor.', "Don't drill without asking how it will be resealed."],
      [c.sealed, 'Sealed against *water*.', 'Next: the openings that let in light and air.'],
    ],
    figs: [
      [from, 'Bathroom over a room below · cut-away · not to scale'],
      [c.two, 'Station 34 · bathroom and terrace · not to scale'],
      [c.b8, 'Bathroom layers ride the line in order · not to scale'],
      [c.pond, 'Ponding test: water held, ceiling below checked · not to scale'],
      [c.ter, 'Terrace corner · slope, outlets, layers · not to scale'],
      [c.joint, 'Slab-to-parapet joint and pipe opening · not to scale'],
      [c.protect, 'A finished floor: ask before drilling · not to scale'],
    ],
    notes: [
      [c.height, c.pond, '[HEIGHT UP THE WALL: ASK YOUR ENGINEER]'],
      [c.pond, c.ter, '[PONDING TEST TIME: ASK YOUR ENGINEER / PLUMBER]'],
      [c.slope, c.sys, '[SLOPE + OUTLET COUNT: ASK YOUR ENGINEER]'],
      [c.sys, c.tpond, '[SYSTEM, LAYERS, CURING: ASK A SPECIALIST]'],
      [c.flex, c.tpond + 1.5, '[JOINT SEALANT TYPE: ASK YOUR ENGINEER]'],
    ],
    words: ['slow', 'bathrooms', 'terrace', 'layer', 'shower', 'ponding', 'tile', 'slope', 'outlets', 'order', 'flexible', 'warranty', 'protect', 'sealed'],
  };
}
