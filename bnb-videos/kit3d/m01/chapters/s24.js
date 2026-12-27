// S24 · Plinth beam, DPC, termite treatment — lead verb CUT (manual + teardown), support TURN + SNAP.
// Script: scripts/M01/part_5.md § S24. Station 24 sits at env.X; everything is built in station-local coordinates on `root`.
// One section model (ideas from buildline/anim34c.js plinth scene): a wall line running away from the camera (along −z), cut at z = 0 so the
// hatched cap shows the manual section — outside ground | strip footing, plinth stem, plinth beam, DPC, brick wall | inside soil + filling.
// Beats (all on the narrator's word via env.tl):
//   S24_1–2   the uncut plinth block; on "ground" a section plane slides in and the front comes away (CUT); GL strip in orange;
//             "three things" → three numbered manual callouts (plinth beam, damp protection, termite treatment)
//   S24_3–6   PLINTH BEAM: the cage snaps in (orange), the beam pours over it (orange); "tying the columns" → the cross beam grows to the
//             second column; "engineer's design" → teal callout + note; "steel … before the pour" → teardown: the beam lifts off the cage,
//             the cage takes the orange, teal tick on "checked", the beam drops back on "pour"
//   S24_7–10  DAMP: walls rise straight on the beam (no DPC); TURN: moisture lines climb from the soil into the wall; a red damp patch
//             creeps up the paint, paint flakes peel, salt specks; "hard to cure later" (red = the mistake)
//   S24_11–13 DPC: teardown — the walls lift, the DPC band (orange) slides in at plinth level, the damp reverses, moisture now stops at a
//             bar under the DPC (teal callout); "no gaps" → corner + doorway pieces missing in red, they slide in, teal tick; walls drop
//   S24_14–19 TERMITES: a red dotted trail climbs from the soil up the plinth to the door frame; a teal treated-soil layer spreads on the
//             ground and on the cut; the trail stops (red cross → teal tick); engineer / trained applicator; a sample "record" card (2D)
//   S24_20–21 FILL: four layers snap in inside the plinth; water dashes on "watered"; a small compactor plate pulses on "compacted"
//   S24_22–24 floor slab covers it all; the four callouts come back with teal ticks ("check before it's covered"); engineer note
//   S24_25    bridge: the columns take the orange and rise above the wall
// After `to` the station keeps its settled model (cut plinth, DPC, walls, filling, floor, column stubs) — overlays, red, teal and orange gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PP, K, X, prog, vis } = env;
  const { span, block, secBox, flowLine, snap, ease, easeOut, lerp, rng, worldUV } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), dpcMat = std('#2C2E33', 0.55);
  const redSolid = std(COL.red, 0.7);
  const flat = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const redFlat = flat(COL.red, 0.5), tealFlat = flat(COL.teal, 0.55), tealCap = flat(COL.teal, 0.75);
  const A6 = (m) => Array(6).fill(m); const OR6 = A6(M.orange);
  const grow = (o, u) => { o.visible = u > 0.001; return Math.max(0.001, easeOut(Math.min(1, u))); };

  // ---------- section model (sec-local; the cut plane is z = 0 after the opening) ----------
  const ZS = -1.0, FRONT = 0.5, ZB = -2.4;                            // sec group depth, uncut front face, back face
  const GL = 1.0, PB0 = 1.15, PB1 = 1.40, DPT = 0.04, D1 = PB1 + DPT, TOP = 2.6;
  const DZ0 = -1.35, DZ1 = -0.75;                                     // doorway in the wall line
  const C1 = [-0.17, 0.17, -2.2, -1.85], C2 = [2.4, 2.74, -2.2, -1.85]; // column footprints [x0,x1,z0,z1]
  const sec = new THREE.Group(); sec.position.set(0.3, 0, ZS); root.add(sec);
  const W3 = (x, y, z = 0) => V(X + 0.3 + x, y, ZS + z);
  const boxes = [];
  const sb = (parent, a, b, m, c) => { const o = secBox(a, b, m, c); parent.add(o); boxes.push(o); return o; };

  // ground, strip footing, plinth stem, columns (there from `from`)
  const base = new THREE.Group(); sec.add(base);
  const soil = (x0, x1, y0, y1) => sb(base, [x0, y0, ZB], [x1, y1, FRONT], MAT.soilSide, MAT.soilCut);
  soil(-3.2, -0.75, 0, GL); soil(-0.75, -0.2, 0.45, GL); soil(-0.75, 0.75, 0, 0.05); soil(-0.75, -0.65, 0.12, 0.45); soil(0.65, 0.75, 0.12, 0.45); soil(0.2, 0.75, 0.45, GL); soil(0.75, 3.2, 0, GL);
  sb(base, [-0.75, 0.05, ZB], [0.75, 0.12, FRONT], MAT.pcc, MAT.pccCut);
  sb(base, [-0.65, 0.12, ZB], [0.65, 0.45, FRONT], MAT.concrete, MAT.concreteCut);
  sb(base, [-0.2, 0.45, C1[3]], [0.2, PB0, FRONT], MAT.plinthBase, MAT.concreteCut); sb(base, [-0.2, 0.45, ZB], [0.2, PB0, C1[2]], MAT.plinthBase, MAT.concreteCut);
  sb(base, [C1[0], 0.45, C1[2]], [C1[1], TOP, C1[3]], MAT.concrete, MAT.concreteCut);
  sb(base, [C2[0], 0.45, C2[2]], [C2[1], TOP, C2[3]], MAT.concrete, MAT.concreteCut);
  sb(base, [0.17, GL, C1[2]], [C2[0], PB0, C1[3]], MAT.plinthBase, MAT.concreteCut);
  // plinth beam (main line) + cross beam to the second column
  const beamG = new THREE.Group(); sec.add(beamG);
  const beams = [sb(beamG, [-0.17, PB0, C1[3]], [0.17, PB1, FRONT], MAT.concrete, MAT.concreteCut), sb(beamG, [-0.17, PB0, ZB], [0.17, PB1, C1[2]], MAT.concrete, MAT.concreteCut)];
  const crossG = new THREE.Group(); sec.add(crossG); const crossB = sb(crossG, [0.17, PB0, C1[2]], [C2[0], PB1, C1[3]], MAT.concrete, MAT.concreteCut);
  // the cage inside the main beam (bars stop 0.02 short of the cut: never coplanar with the cap)
  const cageG = new THREE.Group(); sec.add(cageG); const cage = [];
  const bar = (x0, x1, y0, y1, z0, z1) => { const m = span(x0, x1, y0, y1, z0, z1, steelMat, 0.004); cageG.add(m); cage.push(m); };
  [[-0.11, PB0 + 0.05], [0.11, PB0 + 0.05], [-0.11, PB1 - 0.05], [0.11, PB1 - 0.05]].forEach(([x, y]) => bar(x - 0.014, x + 0.014, y - 0.014, y + 0.014, C1[3], -0.02));
  for (let z = C1[3] + 0.12; z < -0.05; z += 0.24) { bar(-0.125, 0.125, PB0 + 0.03, PB0 + 0.045, z - 0.008, z + 0.008); bar(-0.125, 0.125, PB1 - 0.045, PB1 - 0.03, z - 0.008, z + 0.008);
    bar(-0.125, -0.11, PB0 + 0.03, PB1 - 0.03, z - 0.008, z + 0.008); bar(0.11, 0.125, PB0 + 0.03, PB1 - 0.03, z - 0.008, z + 0.008); }
  const capDots = new THREE.Group(); sec.add(capDots);               // bar ends drawn on the cap face (0.003 proud)
  [[-0.11, PB0 + 0.05], [0.11, PB0 + 0.05], [-0.11, PB1 - 0.05], [0.11, PB1 - 0.05]].forEach(([x, y]) => capDots.add(span(x - 0.018, x + 0.018, y - 0.018, y + 0.018, 0.003, 0.008, steelMat, 0.004)));
  // DPC on top of the beams: main runs + the two pieces people skip (corner, doorway)
  const dpcG = new THREE.Group(); sec.add(dpcG);
  const dpcMain = [sb(dpcG, [-0.17, PB1, C1[3]], [0.17, D1, DZ0], dpcMat, dpcMat), sb(dpcG, [-0.17, PB1, DZ1], [0.17, D1, FRONT], dpcMat, dpcMat), sb(dpcG, [0.75, PB1, C1[2]], [C2[0], D1, C1[3]], dpcMat, dpcMat)];
  const dpcDoor = sb(dpcG, [-0.17, PB1, DZ0], [0.17, D1, DZ1], dpcMat, dpcMat), dpcCorner = sb(dpcG, [0.17, PB1, C1[2]], [0.75, D1, C1[3]], dpcMat, dpcMat);
  const dpcAll = [...dpcMain, dpcDoor, dpcCorner];
  // walls (brick, paint skin outside with a 0.01 gap), lintel over the doorway, timber door frame
  const wallG = new THREE.Group(); sec.add(wallG);
  [[C1[3], DZ0], [DZ1, FRONT]].forEach(([z0, z1]) => { sb(wallG, [-0.12, D1, z0], [0.12, TOP, z1], MAT.brick, MAT.brickCut); sb(wallG, [-0.15, D1, z0], [-0.13, TOP, z1], MAT.house, MAT.mortar); });
  sb(wallG, [-0.12, 2.25, DZ0], [0.12, TOP, DZ1], MAT.lintel || MAT.concrete, MAT.concreteCut); sb(wallG, [-0.15, 2.25, DZ0], [-0.13, TOP, DZ1], MAT.house, MAT.mortar);
  sb(wallG, [0.17, D1, -2.15], [C2[0], TOP, -1.9], MAT.brick, MAT.brickCut);
  const frame = new THREE.Group(); wallG.add(frame);
  frame.add(span(-0.1, 0.1, D1, 2.25, DZ0, DZ0 + 0.06, timberMat, 0.006), span(-0.1, 0.1, D1, 2.25, DZ1 - 0.06, DZ1, timberMat, 0.006), span(-0.1, 0.1, 2.19, 2.25, DZ0, DZ1, timberMat, 0.006));
  const frameRed = span(-0.108, -0.102, D1 + 0.02, 1.95, DZ0 + 0.005, DZ0 + 0.055, redSolid, 0.002); wallG.add(frameRed);
  // damp on the paint face (red = the mistake), salt specks, paint flakes
  const damp = [[-0.375, 0.7], [(C1[3] + DZ0) / 2, DZ0 - C1[3] - 0.04]].map(([zc, w]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1), redFlat); p.rotation.y = -Math.PI / 2; p.position.set(-0.156, D1, zc); wallG.add(p); return p; });
  const r = rng(24); const saltMat = std('#F4F1EA', 0.9);
  const salt = []; for (let i = 0; i < 26; i++) { const s = block(0.022, 0.022, 0.022, saltMat, { r: 0.004 }); const seg = r() < 0.65; s.userData.y = D1 + 0.08 + r() * 0.62;
    s.position.set(-0.162, s.userData.y, seg ? lerp(-0.7, -0.05, r()) : lerp(C1[3] + 0.05, DZ0 - 0.05, r())); wallG.add(s); salt.push(s); }
  const flakes = []; for (let i = 0; i < 10; i++) { const f = new THREE.Group(); const m = block(0.008, 0.07, 0.09, MAT.house, { r: 0.003 }); m.position.y = -0.035; f.add(m);
    f.userData.y = D1 + 0.12 + r() * 0.5; f.userData.z = i < 7 ? lerp(-0.68, -0.08, r()) : lerp(C1[3] + 0.06, DZ0 - 0.06, r()); f.userData.k = r(); wallG.add(f); flakes.push(f); }
  // inside: filling in four layers, floor slab
  const LY = [GL, 1.08, 1.165, 1.25, 1.335];
  const layers = [0, 1, 2, 3].map((i) => { const g = new THREE.Group(); sec.add(g); sb(g, [0.2, LY[i] + 0.004, C1[3]], [3.2, LY[i + 1], FRONT], MAT.soilSide, MAT.soilCut); return g; });
  const floorG = new THREE.Group(); sec.add(floorG); sb(floorG, [0.2, LY[4] + 0.004, C1[3]], [3.2, 1.42, FRONT], MAT.slab, MAT.slabCut);
  // compactor plate (small, faceless): plate + handle
  const comp = new THREE.Group(); sec.add(comp); comp.add(block(0.55, 0.05, 0.42, steelMat, { r: 0.01, at: V(0, 0.025, 0) }), block(0.18, 0.16, 0.16, std('#3C4450', 0.6), { r: 0.02, at: V(0, 0.13, 0) }));
  { const h = span(-0.02, 0.02, 0.2, 0.75, -0.02, 0.02, steelMat, 0.006); h.rotation.z = -0.5; h.position.set(-0.22, 0.42, 0); comp.add(h); }
  comp.position.set(1.8, 0, -0.55);
  // columns rising (bridge)
  const colTop = [C1, C2].map(([x0, x1, z0, z1]) => { const g = new THREE.Group(); g.position.y = TOP; sec.add(g); const m = span(x0, x1, 0, 0.8, z0, z1, MAT.concrete, 0.01); g.add(m); return { g, m }; });
  // orange ground-level strip on the cap (S24_1)
  const glStrip = span(-3.2, 3.2, GL - 0.018, GL + 0.018, 0.004, 0.014, M.orange, 0.004); sec.add(glStrip);

  // ---------- TURN: moisture lines on the cap face (water colour), built whole, revealed bottom-up ----------
  const wav = (x, y0, y1, ph, n = 9) => { const p = []; for (let k = 0; k <= n; k++) p.push(V(x + Math.sin(k * 1.3 + ph) * 0.025 * (k < n ? 1 : 0), y0 + ((y1 - y0) * k) / n, 0.012)); return p; };
  const mkLines = (defs, stop) => defs.map(([x, y0, y1, d], i) => { const fl = flowLine(wav(x, y0, y1, i * 1.7), { color: PP.water, width: 0.028, dash: 0.1, gap: 0.07, arrows: 2, stopBar: stop ? 0.3 : 0 }); sec.add(fl); return { fl, y0, y1, d }; });
  const soilLines = mkLines([[-2.3, 0.15, 0.94, 0], [-1.5, 0.2, 0.94, 0.25], [1.3, 0.15, 0.94, 0.15], [2.3, 0.2, 0.94, 0.4]], false);
  const wetLines = mkLines([[-0.07, 0.2, 2.25, 0.1], [0.07, 0.25, 2.1, 0.35]], false);
  const dryLines = mkLines([[-0.07, 0.2, PB1 - 0.03, 0.1], [0.07, 0.25, PB1 - 0.03, 0.35]], true);
  const showLines = (L, t, t0, dur, a) => L.forEach((q) => { const head = lerp(q.y0, q.y1, ease((t - t0 - q.d) / dur)); const on = a > 0.02 && t > t0 + q.d; q.fl.visible = on;
    if (on) q.fl.children.forEach((c) => { c.visible = c.position.y <= head + 1e-3; }); });

  // ---------- termites: a red dotted trail from the soil up the plinth to the door frame ----------
  const trailCurve = new THREE.CatmullRomCurve3([V(-2.0, GL + 0.012, -0.25), V(-1.2, GL + 0.012, -0.7), V(-0.45, GL + 0.012, -1.0), V(-0.222, GL + 0.05, -1.05), V(-0.222, PB0 + 0.1, -1.05), V(-0.19, D1 + 0.01, -1.07), V(-0.12, D1 + 0.03, DZ0 + 0.03), V(-0.112, 1.75, DZ0 + 0.03)]);
  const antMat = std(COL.red, 0.6); const ants = []; for (let i = 0; i < 46; i++) { const u = i / 45; const p = trailCurve.getPointAt(u); const a = block(0.03, 0.022, 0.03, antMat, { r: 0.006 });
    a.position.set(p.x + (r() - 0.5) * 0.03, p.y, p.z + (r() - 0.5) * 0.03); a.userData.u = u; sec.add(a); ants.push(a); }
  // treated soil (teal = the fix): ground planes outside + inside, bands on the cap face
  const plane = (w, h, mat) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  const tOut = plane(1.6, 2.33, tealFlat); tOut.rotation.x = -Math.PI / 2; tOut.position.set(-1.0, GL + 0.006, -1.185); sec.add(tOut);
  const tIn = plane(2.96, 1.81, tealFlat); tIn.rotation.x = -Math.PI / 2; tIn.position.set(1.7, GL + 0.006, -0.945); sec.add(tIn);
  const tBands = new THREE.Group(); sec.add(tBands);
  [[-3.2, -0.2, 0.93, GL], [0.2, 3.2, 0.93, GL], [-0.27, -0.2, 0.45, 0.93], [0.2, 0.27, 0.45, 0.93]].forEach(([x0, x1, y0, y1]) => { const p = plane(x1 - x0, y1 - y0, tealCap); p.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.008); tBands.add(p); });

  // ---------- section plane sheet (slides from the front face to z = 0) ----------
  const PW = 7.0, PHh = TOP + 0.6;
  const sheet = new THREE.Group(); const pf = new THREE.Mesh(new THREE.PlaneGeometry(PW, PHh), new THREE.MeshBasicMaterial({ color: '#EEF3FA', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  const pe = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(PW, PHh)), new THREE.LineBasicMaterial({ color: PP.ink, transparent: true, opacity: 0 }));
  sheet.add(pf, pe); sheet.position.set(0, PHh / 2 - 0.1, 0); sec.add(sheet);

  // idempotent cut: rebuild a box only when its trimmed extent changes (cache, not progress state)
  function recut(cz) {
    boxes.forEach((o) => { const a = o.userData.aabb; const lo = a.min, hi = a.max.slice();
      if (lo[2] >= cz) { o.userData.cutOff = true; return; } o.userData.cutOff = false; let capped = false; if (hi[2] > cz) { hi[2] = cz; capped = true; }
      const key = hi[2].toFixed(4) + capped; if (o.userData.key === key) return; o.userData.key = key;
      const c = V((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2); if (o.userData.own) o.geometry.dispose();
      o.geometry = worldUV(new THREE.BoxGeometry(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), c, 0.9); o.userData.own = true; o.position.copy(c);
      const mats = A6(a.mat); if (capped) mats[4] = a.capMat || M.section; o.userData.def = mats; o.material = mats; o.castShadow = o.receiveShadow = true; });
  }
  recut(FRONT + 0.05);

  // ---------- timing ----------
  const tCut = at('S24_1', 'ground') - 0.2;
  const tCage = at('S24_3', 'beam'), tPour = at('S24_4', 'beam'), tTie = at('S24_4', 'tying');
  const tSteel = at('S24_6', 'steel'), tChecked = at('S24_6', 'checked'), tRepour = at('S24_6', 'pour');
  const tWalls = at('S24_8', 'walls') - 0.6, tRise = at('S24_8', 'rise'), tPeel = at('S24_9', 'peeling'), tSalt = at('S24_9', 'salt');
  const tLift = at('S24_11', 'why'), tDPC = at('S24_11', 'dpc'), tDry = at('S24_12'), tGaps = at('S24_13', 'laid'), tCorner = at('S24_13', 'corners'), tDoor = at('S24_13', 'doorways'), tDrop = at('S24_14') - 0.3;
  const tAnts = at('S24_15', 'soil'), tTreat = at('S24_17', 'treatment'), tStop = tTreat + 1.4;
  const tFill = [at('S24_20', 'filling'), at('S24_21', 'layers'), at('S24_21', 'watered'), at('S24_21', 'compacted')], tWater = at('S24_21', 'watered'), tComp = at('S24_21', 'compacted');
  const tFloor = at('S24_22', 'covered'), tCols = at('S24_25', 'columns');
  const waterDrops = flowLine([V(0.6, 2.0, -0.4), V(0.6, LY[3] + 0.05, -0.4)], { color: PP.water, width: 0.03, dash: 0.12, gap: 0.1, arrows: 1 }); sec.add(waterDrops);
  const waterDrops2 = [1.3, 2.0, 2.7].map((x) => { const f = flowLine([V(x, 2.0 - (x % 0.4), -0.6), V(x, LY[3] + 0.05, -0.6)], { color: PP.water, width: 0.03, dash: 0.12, gap: 0.1, arrows: 1 }); sec.add(f); return f; });

  function update(t) {
    root.visible = t >= from; if (!root.visible) return;
    const end = t >= to;                                               // after the window: settled, calm model only
    // CUT: the section plane slides from the front face to z = 0
    const cz = lerp(FRONT + 0.05, 0, ease(prog(t, tCut, 1.3)));
    recut(cz); boxes.forEach((o) => { o.visible = !o.userData.cutOff; });
    { const pa = vis(t, tCut - 0.1, tCut + 1.5, 0.3, 0.4); sheet.visible = pa > 0.003; sheet.position.z = cz + 0.006; pf.material.opacity = 0.18 * pa; pe.material.opacity = 0.7 * pa; }
    glStrip.visible = !end && vis(t, tCut + 1.1, at('S24_3'), 0.3, 0.3) > 0.5;
    // plinth beam: cage snaps in, concrete pours over it (grow up from PB0), teardown lift for the steel check
    { const u = prog(t, tCage, 0.5); cageG.visible = u > 0; snap(cageG, Math.max(0, u), { drop: 0.6, settle: 0.01 });
      const hotC = (t >= tCage && t < tPour + 0.3) || (t >= tSteel && t < tRepour); cage.forEach((m) => (m.material = hotC && !end ? M.orange : steelMat)); }
    const lift = ease(prog(t, tSteel - 0.2, 0.9)) * (1 - ease(prog(t, tRepour, 0.8)));
    { const s = grow(beamG, prog(t, tPour, 0.9)); beamG.scale.set(1, s, 1); beamG.position.y = PB0 * (1 - s) + 0.75 * lift;
      const hot = t >= tPour && t < tSteel && !end; beams.forEach((o) => (o.material = hot ? OR6 : o.userData.def)); }
    { const s = grow(crossG, prog(t, tTie - 0.1, 1.0)); crossG.scale.set(s, 1, 1); crossG.position.x = 0.17 * (1 - s); crossB.material = t < tSteel && !end ? OR6 : crossB.userData.def; }
    capDots.visible = t >= tPour + 0.9 && lift < 0.02 && cz < 0.01;
    // walls: rise straight on the beam (no DPC), lift for the DPC (teardown), drop back on the continuous DPC
    const dpcOn = t >= tDPC; const wl = ease(prog(t, tLift, 0.9)) * (1 - ease(prog(t, tDrop, 0.8)));
    { const s = grow(wallG, prog(t, tWalls, 1.1)); wallG.scale.set(1, s, 1); wallG.position.y = (dpcOn ? 0 : -DPT) + D1 * (1 - s) + 0.85 * wl; }
    // DPC: slides in from the back (scale z about the back face), orange while it is the idea; corner + doorway pieces arrive on their words
    { const s = grow(dpcG, prog(t, tDPC, 1.0)); dpcG.scale.set(1, 1, s); dpcG.position.z = ZB * (1 - s);
      dpcCorner.visible = dpcCorner.visible && t >= tCorner; dpcDoor.visible = dpcDoor.visible && t >= tDoor;
      const hot = t >= tDPC && t < at('S24_14') && !end; dpcAll.forEach((o) => (o.material = hot ? OR6 : o.userData.def)); }
    // moisture (TURN): soil + into the wall while there is no DPC; after the DPC it stops at the bar under it
    const wetA = vis(t, tRise - 0.2, tDPC + 0.6, 0.2, 0.5) * (end ? 0 : 1), dryA = vis(t, tDry, at('S24_14') + 0.3, 0.2, 0.4) * (end ? 0 : 1);
    showLines(soilLines, t, tRise - 0.2, 1.8, Math.max(wetA, dryA)); showLines(wetLines, t, tRise, 3.2, wetA); showLines(dryLines, t, tDry, 1.6, dryA);
    // damp patch on the paint: creeps up, then reverses as the DPC goes in
    const dh = 0.85 * ease(prog(t, at('S24_8', 'walls'), 5.0)) * (1 - ease(prog(t, tDPC, 1.2)));
    damp.forEach((p) => { p.visible = dh > 0.01 && !end; p.scale.y = Math.max(0.001, dh); p.position.y = D1 + dh / 2; });
    salt.forEach((s, i) => { s.visible = !end && t >= tSalt + i * 0.04 && s.userData.y < D1 + dh; });
    flakes.forEach((f, i) => { const u = ease(prog(t, tPeel + i * 0.12, 0.8)); f.visible = !end && f.userData.y < D1 + dh + 0.05 && t >= tPeel - 0.2;
      f.position.set(-0.158 - 0.06 * u, f.userData.y - 0.12 * u * u * f.userData.k, f.userData.z); f.rotation.z = -1.1 * u; });
    // termites: the trail creeps along, stops (fades) once the treated layer is down
    { const head = ease(prog(t, tAnts - 0.3, 7.5)); const fadeA = 1 - ease(prog(t, tStop, 0.8)); ants.forEach((a) => { a.visible = !end && t >= tAnts - 0.3 && a.userData.u <= head && fadeA > 0.02; a.scale.setScalar(Math.max(0.001, fadeA)); }); }
    frameRed.visible = !end && t >= at('S24_16', 'inside') && t < tStop + 0.6;
    { const s = ease(prog(t, tTreat - 0.2, 1.4)), a = s * (1 - ease(prog(t, at('S24_20'), 0.8))) * (end ? 0 : 1);
      tOut.visible = tIn.visible = a > 0.01; tOut.scale.x = tIn.scale.x = Math.max(0.001, s); tOut.position.x = -0.21 - 0.8 * s; tIn.position.x = 0.21 + 1.48 * s; tealFlat.opacity = 0.5 * a;
      const ab = s * (1 - ease(prog(t, at('S24_24'), 0.8))) * (end ? 0 : 1); tBands.visible = ab > 0.01; tealCap.opacity = 0.75 * ab; }
    // filling: four layers snap in; water dashes; compactor pulses on the top layer
    layers.forEach((g, i) => { const u = prog(t, tFill[i], 0.5); g.visible = u > 0; snap(g, Math.max(0, u), { drop: 0.45, settle: 0.01 }); });
    { const wa = !end && t >= tWater && t < tWater + 1.6; waterDrops.visible = wa; waterDrops2.forEach((f) => (f.visible = wa)); }
    { let n = 0; tFill.forEach((t0) => { if (t >= t0 + 0.5) n++; }); const on = !end && t >= tFill[1] && t < tFloor - 0.2; comp.visible = on;
      const bob = t >= tComp && t < tComp + 2.2 ? 0.07 * Math.abs(Math.sin((t - tComp) * 11)) : 0; comp.position.y = LY[Math.max(1, n)] + 0.002 + bob; }
    { const u = prog(t, tFloor, 0.55); floorG.visible = u > 0; snap(floorG, Math.max(0, u), { drop: 0.5, settle: 0.01 }); }
    // bridge: columns rise in orange, calm after the window
    colTop.forEach((c, i) => { const s = grow(c.g, prog(t, tCols + i * 0.15, 0.9)); c.g.scale.set(1, s, 1); c.m.material = end ? MAT.concrete : M.orange; });
  }

  // ---------- 2D: numbered manual callouts on cue (24 px labels, elbows on the right of the model) ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = env.proj; const RX = 1480;
    const R = (p, dy, s, o, a) => { if (a <= 0.002) return; const q = P(p); L(q, [Math.max(RX, q[0] + 60), q[1] + dy], s, Object.assign({ side: 1 }, o), a); };
    const U = (p, dx, dy, s, o, a) => L(p, { dx, dy }, s, o, a);
    // S24_1–2
    U(W3(-1.9, GL, 0.02), -40, -170, 'GROUND LEVEL', { side: -1, hot: true, sub: 'THE PLINTH STARTS HERE' }, vis(t, tCut + 1.2, at('S24_2', 'three'), 0.3, 0.3));
    const three = [[W3(0.17, (PB0 + PB1) / 2, 0.02), -150, 'PLINTH BEAM'], [W3(0.17, PB1 + 0.02, 0.02), -60, 'DAMP PROTECTION'], [W3(0.6, 0.9, 0.02), 40, 'TERMITE TREATMENT']];
    three.forEach(([p, dy, s], i) => R(p, dy, s, { num: i + 1 }, vis(t, at('S24_2', 'three') + 0.2 + i * 0.25, at('S24_3') + 0.2, 0.3, 0.35)));
    // beam
    R(W3(0.17, (PB0 + PB1) / 2, 0.02), -120, 'PLINTH BEAM', { num: 1, hot: true, sub: 'RUNS ALONG THE WALLS' }, vis(t, tPour + 0.6, tSteel, 0.3, 0.3));
    R(W3(1.4, PB1, -2.03), -80, 'TIES THE COLUMNS', {}, vis(t, tTie + 0.5, at('S24_5') + 1.0, 0.3, 0.3));
    R(W3(C2[0], 2.2, C2[3]), 30, 'YOUR ENGINEER', { color: COL.teal, sub: 'NEEDED? SIZE? STEEL?' }, vis(t, at('S24_5', 'design') - 0.3, tSteel, 0.3, 0.3));
    { const a = vis(t, tSteel + 0.6, tRepour + 0.8, 0.3, 0.3); R(W3(0.125, PB0 + 0.75 * 0 + 0.05, -0.4), -40, 'STEEL', { hot: true, sub: 'CHECK IT BEFORE THE POUR' }, a);
      if (a > 0) { const q = P(W3(0.0, PB1, -0.6)); env.tick(q[0] - 40, q[1] - 40, 22, ease(prog(t, tChecked, 0.5)) * a, COL.teal, 5); } }
    // damp
    U(W3(-1.5, 0.75, 0.02), -60, -260, 'GROUND MOISTURE', { side: -1 }, vis(t, tRise + 0.4, tDPC, 0.3, 0.3));
    { const pw = W3(-0.16, D1 + 0.55, -0.4); const st = [['S24_9', 'peeling', 'PEELING PAINT', -110], ['S24_9', 'salt', 'SALT MARKS', -40], ['S24_9', 'musty', 'MUSTY SMELL', 30]];
      st.forEach(([id, w, s, dy]) => R(pw, dy, s, { color: COL.red }, vis(t, at(id, w) + 0.1, tLift, 0.3, 0.3)));
      R(pw, 110, 'HARD TO CURE LATER', { color: COL.red }, vis(t, at('S24_10', 'cure') - 0.2, tLift, 0.3, 0.3)); }
    // DPC
    R(W3(0.17, PB1 + 0.02, -0.3), -110, 'DPC', { num: 2, hot: true, sub: 'DAMP PROOF COURSE' }, vis(t, tDPC + 0.6, tGaps, 0.3, 0.3));
    R(W3(0.0, PB1 - 0.06, 0.02), 60, 'MOISTURE STOPS HERE', { color: COL.teal }, vis(t, tDry + 1.4, tGaps, 0.3, 0.3));
    R(W3(C2[0], 2.6 + 0.85, C2[3]), 0, 'YOUR ENGINEER', { color: COL.teal, sub: 'WHICH DAMP PROTECTION? HOW?' }, vis(t, at('S24_12', 'engineer') - 0.2, tGaps, 0.3, 0.3));
    { const pc = W3(0.45, D1, -2.03), pd = W3(0, D1, -1.05);
      const mis = (tw) => vis(t, tGaps + 0.1, tw + 0.2, 0.25, 0.25), fix = (tw) => vis(t, tw + 0.3, tDrop + 0.6, 0.3, 0.3);
      R(pc, -90, 'GAP AT A CORNER', { color: COL.red }, mis(tCorner)); R(pd, 40, 'GAP AT A DOORWAY', { color: COL.red }, mis(tDoor));
      [[pc, tCorner], [pd, tDoor]].forEach(([p, tw]) => { const q = P(p); env.cross(q[0], q[1] - 26, 12, mis(tw), COL.red, 4); env.tick(q[0], q[1] - 26, 16, ease(prog(t, tw + 0.3, 0.5)) * fix(tw), COL.teal, 4); });
      R(pd, -40, 'CONTINUOUS', { color: COL.teal, sub: 'NO GAPS AT CORNERS OR DOORWAYS' }, fix(tDoor)); }
    // termites
    { const head = trailCurve.getPointAt(Math.min(1, ease(prog(t, tAnts - 0.3, 7.5)))); const ha = vis(t, tAnts + 0.4, tTreat, 0.3, 0.3);
      U(W3(head.x, head.y, head.z), -60, -180, 'TERMITES', { side: -1, color: COL.red, sub: 'UP THROUGH TINY GAPS' }, ha); }
    { const pf = W3(-0.11, 1.8, DZ0 + 0.03); R(pf, -120, 'DOORS · FRAMES', { color: COL.red, sub: 'DAMAGED FROM THE INSIDE' }, vis(t, at('S24_16', 'doors'), tTreat, 0.3, 0.3));
      const q = P(pf); const mr = vis(t, at('S24_16', 'inside'), tStop + 0.3, 0.3, 0.2); env.cross(q[0] - 30, q[1] - 30, 12, mr, COL.red, 4);
      env.tick(q[0] - 30, q[1] - 30, 16, ease(prog(t, tStop + 0.3, 0.5)) * vis(t, tStop + 0.3, at('S24_18') + 0.5, 0.2, 0.3), COL.teal, 4); }
    R(W3(0.6, 0.95, 0.02), 50, 'TREATED SOIL', { num: 3, color: COL.teal, sub: 'BEFORE THE FLOOR IS FILLED' }, vis(t, tTreat + 0.8, at('S24_20'), 0.3, 0.3));
    R(W3(C2[0], 2.3, C2[3]), -60, 'YOUR ENGINEER', { color: COL.teal, sub: 'ADVISED FOR YOUR PLOT?' }, vis(t, at('S24_18', 'engineer') - 0.2, at('S24_19', 'record') - 0.1, 0.3, 0.3));
    R(W3(C2[0], 1.9, C2[3]), 10, 'TRAINED APPLICATOR', { color: COL.teal }, vis(t, at('S24_18', 'applicator') - 0.1, at('S24_19', 'record') - 0.1, 0.3, 0.3));
    // record card (2D sample, blank fields)
    { const a = vis(t, at('S24_19', 'record') - 0.2, at('S24_20') + 0.4, 0.3, 0.35); if (a > 0) { const x = 1240, y = 250;
      env.chip('ANTI-TERMITE RECORD', x, y, { kind: 'orange', a, size: 24 });
      [['WHAT WAS DONE', 'record'], ['WHEN', 'when'], ['BY WHOM', 'when']].forEach(([s, w], i) => env.chip(s + '  ______', x, y + 58 + i * 54, { a: a * ease(prog(t, at('S24_19', w) + i * 0.2, 0.4)), size: 22 }));
      env.txt('SAMPLE · NOT A REAL DOCUMENT', x, y + 58 + 3 * 54, { f: `500 16px ${env.FONT.mono}`, spacing: 1.6, alpha: a * 0.7 }); } }
    // filling
    R(W3(2.6, LY[2], 0.02), -40, 'PLINTH FILLING', { num: 4, hot: true, sub: 'IN LAYERS' }, vis(t, tFill[0] + 0.5, tFloor, 0.3, 0.3));
    [['WATERED', tWater], ['COMPACTED', tComp]].forEach(([s, t0], i) => env.chip(s, 1560, 700 + i * 56, { a: vis(t, t0, tFloor, 0.3, 0.3), size: 22 }));
    // covered: the four checks come back, each ticks teal
    { const t0 = at('S24_22', 'covered') + 0.5, t1 = at('S24_24') + 0.2;
      const pts = [[W3(0.17, (PB0 + PB1) / 2, 0.02), -170, 'PLINTH BEAM'], [W3(0.17, PB1 + 0.02, 0.02), -100, 'DPC'], [W3(0.6, 0.95, 0.02), 60, 'TERMITE TREATMENT'], [W3(2.6, 1.38, 0.02), -30, 'FILLING']];
      pts.forEach(([p, dy, s], i) => { const a = vis(t, t0 + i * 0.2, t1, 0.3, 0.3); R(p, dy, s, { num: i + 1 }, a);
        if (a > 0) { const q = P(p); env.tick(Math.max(RX, q[0] + 60) - 22, q[1] + dy - 2, 13, ease(prog(t, at('S24_23', 'check') + i * 0.35, 0.45)) * a, COL.teal, 4); } }); }
    R(W3(C2[0], 2.3, C2[3]), -40, 'YOUR ENGINEER', { color: COL.teal, sub: 'EVERY PLINTH DETAIL' }, vis(t, at('S24_24', 'engineer') - 0.3, at('S24_25'), 0.3, 0.3));
    R(W3(C2[0], TOP + 0.7, C2[3]), -30, 'COLUMNS', { hot: true, sub: 'NEXT · THEY RISE FROM HERE' }, vis(t, tCols + 0.6, to - 0.1, 0.3, 0.3));
  }

  const k = (t, o) => K(t, 24, Object.assign({ tx: 1180, ty: 590 }, o));
  return {
    from, to, update, draw,
    verbs: ['CUT', 'TURN', 'SNAP'],
    keys: [
      k(from, { dx: 0.4, fy: 1.2, fz: -1.8, yaw: -24, pitch: 28, dist: 24 }),
      k(tCut, { dx: 0.5, fy: 1.2, fz: -1.4, yaw: -20, pitch: 24, dist: 19 }),
      k(at('S24_3'), { dx: 0.6, fy: 1.3, fz: -1.5, yaw: -24, pitch: 27, dist: 15.5 }),
      k(tTie, { dx: 0.9, fy: 1.3, fz: -1.7, yaw: -24, pitch: 30, dist: 16 }),
      k(tSteel - 0.3, { dx: 0.4, fy: 1.5, fz: -1.2, yaw: -22, pitch: 30, dist: 12.5 }),
      k(at('S24_7'), { dx: 0.1, fy: 1.6, fz: -1.3, yaw: -28, pitch: 18, dist: 14.5 }),
      k(at('S24_9', 'salt'), { dx: 0.0, fy: 1.7, fz: -1.3, yaw: -30, pitch: 17, dist: 13.6, ty: 545 }),   // review: block corner was in the bottom band
      k(tLift, { dx: 0.4, fy: 1.8, fz: -1.5, yaw: -24, pitch: 22, dist: 15.5 }),
      k(at('S24_13'), { dx: 0.5, fy: 1.6, fz: -1.7, yaw: -26, pitch: 34, dist: 15, ty: 560 }),
      k(at('S24_14'), { dx: -0.2, fy: 1.3, fz: -1.3, yaw: -32, pitch: 26, dist: 14.5 }),
      k(at('S24_16'), { dx: -0.1, fy: 1.5, fz: -1.4, yaw: -32, pitch: 25, dist: 13 }),
      k(tTreat, { dx: 0.3, fy: 1.2, fz: -1.4, yaw: -26, pitch: 32, dist: 16 }),
      k(at('S24_19'), { dx: 0.3, fy: 1.2, fz: -1.4, yaw: -26, pitch: 31, dist: 16.5 }),
      k(at('S24_20'), { dx: 1.2, fy: 1.2, fz: -1.0, yaw: -18, pitch: 26, dist: 13.5 }),
      k(at('S24_22'), { dx: 0.6, fy: 1.4, fz: -1.5, yaw: -24, pitch: 27, dist: 18 }),
      k(at('S24_24'), { dx: 0.6, fy: 1.4, fz: -1.5, yaw: -24, pitch: 26, dist: 18.5 }),
      k(tCols, { dx: 0.8, fy: 1.9, fz: -1.8, yaw: -25, pitch: 22, dist: 20 }),
      k(Math.max(tCols + 1.3, to - 0.2), { dx: 0.8, fy: 2.0, fz: -1.8, yaw: -25, pitch: 21, dist: 20.5 }),
    ],
    heads: [
      [from, 'Where the house meets the *ground*.'],
      [at('S24_2'), 'Three steps at the *plinth*.', 'Easy to skip, and hard to fix later.'],
      [at('S24_3'), 'First, the plinth *beam*.', 'It ties the columns together. Need, size and steel: your engineer’s design.'],
      [tSteel, 'Check the *steel* first.', 'Like every concrete member, before the pour.'],
      [at('S24_7'), 'Second, *damp* protection.', 'Moisture from the ground can rise slowly into the walls.'],
      [at('S24_9'), 'Hard to cure *later*.', 'Peeling paint, salt marks, a musty smell.'],
      [at('S24_11'), 'Lay the *DPC* first.', 'A damp proof course at plinth level, before the walls start.'],
      [at('S24_13'), 'Laid *continuously*.', 'No gaps at the corners or doorways.'],
      [at('S24_14'), 'Third, *termite* treatment.', 'Termites travel up from the soil through tiny gaps.'],
      [tTreat, 'Treat the soil *first*.', 'Usually at foundation and plinth stage, before the floor is filled.'],
      [at('S24_19'), 'Ask for a *record*.', 'A trained applicator. What was done, and when.'],
      [at('S24_20'), 'Fill in *layers*.', 'Watered and compacted, so the floor doesn’t sink later.'],
      [at('S24_22'), 'Check before it’s *covered*.', 'Each step hides the one before it, within days.'],
      [at('S24_25'), 'Next, the *columns*.'],
    ],
    figs: [
      [from, 'Section through footing, plinth and wall · not to scale'],
      [at('S24_3'), 'Plinth beam tying the columns · not to scale'],
      [at('S24_7'), 'Rising damp without a DPC · not to scale'],
      [at('S24_11'), 'DPC at plinth level, laid before the walls · not to scale'],
      [at('S24_14'), 'Termite path and treated soil · not to scale'],
      [at('S24_20'), 'Plinth filling in layers · not to scale'],
      [at('S24_22'), 'Each step is covered within days · not to scale'],
    ],
    notes: [
      [at('S24_4'), at('S24_7'), '[PLINTH BEAM: CONFIRM WITH YOUR ENGINEER]'],
      [at('S24_11', 'dpc'), at('S24_14'), '[DPC METHOD + PLACEMENT: CONFIRM WITH YOUR ENGINEER]'],
      [at('S24_17'), at('S24_20'), '[ANTI-TERMITE: CONFIRM WITH YOUR ENGINEER / PEST-CONTROL PROFESSIONAL]'],
      [at('S24_21'), at('S24_22'), '[FILLING + COMPACTION: CONFIRM WITH YOUR ENGINEER]'],
      [at('S24_24'), to, '[CONFIRM EVERY PLINTH DETAIL WITH YOUR ENGINEER]'],
    ],
    words: ['ground', 'plinth', 'beam', 'steel', 'DPC', 'continuously', 'termite', 'record', 'layers', 'covered', 'engineer', 'columns'],
  };
}
