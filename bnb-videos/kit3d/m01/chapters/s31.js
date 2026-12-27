// S31 · Electrical planning and conduits — opens ACT 3. Lead verb CUT (manual + teardown), support PRINT + SNAP.
// Script: scripts/M01/part_7.md § S31. Station 31 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S31_1–2   the house rises on its tile, closed; orange card "ACT 3 · FINISHING AND MOVING IN" + "S31 · ELECTRICAL PLANNING"
//   S31_3–4   CUT: the front strip of the house (walls, floor, soil, slab) lifts away → hatched section caps; on "wiring" orange routes
//             draw on the back wall from the distribution board to switches, sockets, a light and the fan point
//   S31_5–7   the mistake: plaster grows over the wall ("every wire is buried"); a socket added later → a chase is cut (red), patched,
//             the wall repainted — red callouts on "cutting / patching / repainting"
//   S31_8     "on paper": plaster, chase and paint fall away, the wall is bare brick again, the routes are gone (not chased yet)
//   S31_9–15  PRINT: a room plan prints flat on the table; SNAP: bed, TV, fridge, mixer, washing machine, phone drop in on their words,
//             each spawns an orange point on the plan's wall ("every one needs a point")
//   S31_16–17 PRINT: a sample electrical layout prints in the front row; numbered manual callouts switch / socket / light / fan
//   S31_18–19 chalk marks appear on the bare wall at the same points; heights + positions dashed guides; teal "still easy to change"
//   S31_20–23 heavy appliances SNAP in (AC, geyser, pump, cooking appliance), each gets its own orange dashed line from the board;
//             teal: the licensed electrician decides wire / circuit / protection; red "don't guess"
//   S31_24–26 CUT close-up: conduits are laid (wall + slab), conduits show in the section caps; a wire slides out of the slab conduit
//             and a new one (orange) slides in — "without breaking the wall"; couplers on "joined"; teal ticks neat / joined / clear
//   S31_27–28 the main distribution board takes the orange; earthing rod shows in the soil section; spare ways → "room for more?"
//   S31_29–30 a phone camera frame flashes over each wall: "photo before plaster"; red cross where not to drill
//   S31_31–32 bridge: the wiring network glows orange once more, then a water-blue pipe preview: "next: the pipes"
// After `to` the station keeps its settled cut-away house (conduits, board, appliances, plan + layout prints); overlays are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis, ctx } = env;
  const { span, block, secBox, cut, printPlane, printText, flowLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, n = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.8), chalkMat = std(PP.ink, 0.95);
  const pvcMat = std('#C9CED3', 0.6), pvcJoint = std('#A9B1B9', 0.6), boxMat = std('#8C939A', 0.6, { metalness: 0.2 });
  const dbMat = std('#3B4450', 0.6, { metalness: 0.15 }), whiteMat = std('#E7EAEE', 0.5), darkMat = std('#2A2F36', 0.6), copperMat = std('#B87333', 0.45, { metalness: 0.5 });
  const gougeMat = std('#4A3F36', 0.95), patchMat = std('#D3C9B6', 0.95), paintMat = MAT.house;
  const ink = (a) => `rgba(21,21,21,${a})`;
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const pop = (o, t, t0, dur = 0.5, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const growY = (o, u) => { o.visible = u > 0.001; o.scale.set(1, Math.max(0.001, easeOut(Math.min(1, u))), 1); };

  // ---------- layout (station-local) ----------
  const HX = 2.0, ZH = -2.7;                                  // house centre
  const AT = 0.55, SAT = AT - 0.03, ZSL = -0.45;              // cut planes: walls/floor, soil, slab (slab cut further back so the wall stays readable)
  const ZW = -1.28;                                           // inner face of the back wall (house-local z)
  const Y0 = 0.3, Y1 = 1.7, SL = 1.84, YM = 1.5;              // wall bottom, wall top / slab underside, slab top, main conduit run
  const PA = { x: -6.4, z: -2.3, w: 3.8, h: 2.6 };            // room plan print (behind the track)
  const LS = { x: -5.2, z: 2.6, w: 3.2, h: 2.1 };             // electrical layout print (front row)
  const H3 = (x, y, z) => V(X + HX + x, y, ZH + z);           // house-local → world
  const PLl = (u, v, y = 0) => V(PA.x + (u - 0.5) * PA.w, y, PA.z + (v - 0.5) * PA.h);   // plan (u, v) → station-local
  const PLw = (u, v, y = 0.02) => PLl(u, v, y).add(V(X, 0, 0));
  const LSw = (u, v) => V(X + LS.x + (u - 0.5) * LS.w, 0.02, LS.z + (v - 0.5) * LS.h);

  // ---------- the house, built twice and CUT: back half stays, front strip lifts away ----------
  function buildHouse() {
    const gW = new THREE.Group(), gS = new THREE.Group(), gB = new THREE.Group();
    gB.add(secBox([-2.7, 0, -1.9], [2.7, 0.22, 1.9], MAT.soilSide, MAT.soilCut));
    gW.add(secBox([-2.25, 0.22, -1.45], [2.25, Y0, 1.45], MAT.plinthBase, MAT.concreteCut), secBox([-2.08, Y0, -1.28], [2.08, Y0 + 0.02, 1.28], MAT.screed, MAT.concreteCut));
    const wb = (a, b) => gW.add(secBox(a, b, MAT.brick, MAT.brickCut));
    wb([-2.2, Y0, -1.4], [2.2, Y1, -1.28]);                                                 // back wall (solid: the wall we wire)
    wb([-2.2, Y0, -1.28], [-2.08, Y1, 1.28]); wb([2.08, Y0, -1.28], [2.2, Y1, 1.28]);        // sides
    wb([0.24, Y0, -1.28], [0.36, Y1, 1.28]);                                                // partition (bedroom | living + kitchen)
    // front wall with a door and a window (lives only in the front strip)
    wb([-2.2, Y0, 1.28], [-1.3, Y1, 1.4]); wb([-0.7, Y0, 1.28], [0.5, Y1, 1.4]); wb([-1.3, Y0, 1.28], [-0.7, 0.85, 1.4]); wb([-1.3, 1.35, 1.28], [-0.7, Y1, 1.4]);
    wb([1.1, Y0, 1.28], [2.2, Y1, 1.4]); wb([0.5, 1.4, 1.28], [1.1, Y1, 1.4]);
    gS.add(secBox([-2.32, Y1, -1.52], [2.32, SL, 1.52], MAT.slab, MAT.slabCut));
    return { gW, gS, gB };
  }
  const back = new THREE.Group(); back.position.set(HX, 0, ZH); root.add(back);
  const front = new THREE.Group(); front.position.set(HX, 0, ZH); root.add(front);
  { const b = buildHouse(); back.add(b.gW, b.gS, b.gB); cut(b.gW, { axis: 'z', at: AT, keep: -1 }); cut(b.gS, { axis: 'z', at: ZSL, keep: -1 }); cut(b.gB, { axis: 'z', at: SAT, keep: -1 }); }
  { const f = buildHouse(); front.add(f.gW, f.gS, f.gB); cut(f.gW, { axis: 'z', at: AT, keep: 1 }); cut(f.gS, { axis: 'z', at: ZSL, keep: 1 }); cut(f.gB, { axis: 'z', at: SAT, keep: 1 }); }
  const fMats = []; front.traverse((o) => { if (!o.isMesh) return; const cl = (m) => { const c = m.clone(); c.transparent = true; fMats.push(c); return c; }; o.material = Array.isArray(o.material) ? o.material.map(cl) : cl(o.material); });

  // services live on `svc` (house-local, never cut: everything sits behind the cut planes or pokes 0.004 through a cap on purpose)
  const svc = new THREE.Group(); svc.position.set(HX, 0, ZH); root.add(svc);
  const WP = [                                                // wall points (house-local x, y on the back wall), in wiring order
    { k: 'SWITCH', x: -1.6, y: 1.0 }, { k: 'SOCKET', x: -0.95, y: 0.5 }, { k: 'LIGHT', x: -0.25, y: 1.3 },
    { k: 'TV SOCKET', x: 0.65, y: 0.75 }, { k: 'SWITCH', x: 0.95, y: 1.05 }, { k: 'SOCKET', x: 1.3, y: 0.95 }];
  const FANX = -0.6, FANZ = -0.85, DB = { x0: 1.7, x1: 2.0, y0: 0.9, y1: 1.3 };
  // routes (polylines on the wall) — main run from the board, then one drop per point, then the rise to the fan point in the slab
  const R = [[[1.85, DB.y1], [1.85, YM], [-1.6, YM]], ...WP.map((p) => [[p.x, YM], [p.x, p.y + 0.06]]), [[FANX, YM], [FANX, Y1]]];
  // tight corners for the Catmull-Rom flow lines: add points 0.03 before / after every corner
  const dens = (pts) => { const o = []; pts.forEach((p, i) => { if (i === 0 || i === pts.length - 1) { o.push(p); return; } const a = pts[i - 1], c = pts[i + 1];
    const d1 = Math.hypot(p[0] - a[0], p[1] - a[1]), d2 = Math.hypot(c[0] - p[0], c[1] - p[1]); o.push([p[0] + (a[0] - p[0]) * 0.03 / d1, p[1] + (a[1] - p[1]) * 0.03 / d1], p, [p[0] + (c[0] - p[0]) * 0.03 / d2, p[1] + (c[1] - p[1]) * 0.03 / d2]); }); return o; };
  const wallLine = (pts, o) => flowLine(dens(pts).map(([x, y]) => V(x, y, ZW + 0.042)), Object.assign({ normal: V(0, 0, 1), opacity: 0.999 }, o));
  const wires = R.map((pts) => { const l = wallLine(pts, { color: PP.orange, width: 0.03, dash: 0.07, gap: 0.035 }); svc.add(l); return l; });
  // conduit pipes (PVC, laid at S31_24) along the same routes, plus back boxes at every point
  const conduits = [];
  R.forEach((pts) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; const m = Math.abs(x1 - x0) > Math.abs(y1 - y0)
    ? span(Math.min(x0, x1) - 0.02, Math.max(x0, x1) + 0.02, y0 - 0.02, y0 + 0.02, ZW + 0.004, ZW + 0.032, pvcMat, 0.008)
    : span(x0 - 0.02, x0 + 0.02, Math.min(y0, y1), Math.max(y0, y1), ZW + 0.004, ZW + 0.032, pvcMat, 0.008); svc.add(m); conduits.push(m); } });
  const boxes = WP.map((p) => { const b = span(p.x - 0.06, p.x + 0.06, p.y - 0.06, p.y + 0.06, ZW + 0.004, ZW + 0.036, boxMat, 0.01); svc.add(b); return b; });
  // conduits inside the cut: vertical pipes in the left wall + partition (half proud of the cap), one along z in the slab (end shows on the slab cap)
  const capPipes = [-2.14, 0.3].map((x) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, Y1 - Y0 - 0.06, 16), pvcMat); c.position.set(x, (Y0 + Y1) / 2, AT); c.castShadow = true; svc.add(c); return c; });
  const slabPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, ZSL + 0.004 - (ZW + 0.02), 18), pvcMat); slabPipe.rotation.x = Math.PI / 2; slabPipe.position.set(FANX, 1.77, (ZSL + 0.004 + ZW + 0.02) / 2); svc.add(slabPipe);
  const fanHook = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.012, 20), boxMat); fanHook.position.set(FANX, Y1 - 0.007, FANZ); svc.add(fanHook);
  const couplers = [[1.0, YM, 'h'], [-0.25, YM, 'h'], [-1.2, YM, 'h'], [-0.95, 1.0, 'v'], [0.65, 1.12, 'v']].map(([x, y, d]) => {
    const m = d === 'h' ? span(x - 0.04, x + 0.04, y - 0.03, y + 0.03, ZW + 0.003, ZW + 0.038, pvcJoint, 0.008) : span(x - 0.03, x + 0.03, y - 0.04, y + 0.04, ZW + 0.003, ZW + 0.038, pvcJoint, 0.008); svc.add(m); return m; });
  // the wire that is pulled out of the slab conduit (copper) and the new one that goes in (orange)
  const wireGeo = new THREE.CylinderGeometry(0.013, 0.013, 1.1, 10); wireGeo.rotateX(Math.PI / 2);
  const oldWire = new THREE.Mesh(wireGeo, copperMat), newWire = new THREE.Mesh(wireGeo, M.orange); [oldWire, newWire].forEach((w) => { w.position.set(FANX, 1.77, 0); svc.add(w); });
  // distribution board: body + breakers (three ways left empty = room for more)
  const db = new THREE.Group(); svc.add(db); const dbBody = span(DB.x0, DB.x1, DB.y0, DB.y1, ZW + 0.004, ZW + 0.075, dbMat, 0.012); db.add(dbBody);
  for (let i = 0; i < 6; i++) if (i < 4) db.add(span(1.725 + i * 0.042, 1.757 + i * 0.042, 1.06, 1.16, ZW + 0.075, ZW + 0.095, chalkMat, 0.004));
  db.add(span(1.72, 1.98, 1.2, 1.215, ZW + 0.075, ZW + 0.085, chalkMat, 0.002));
  // plaster (the mistake), the chase, the patch, the repaint — two panels, never coplanar with the side walls / partition
  const plaster = new THREE.Group(); plaster.position.y = Y0; svc.add(plaster);
  plaster.add(span(-2.075, 0.235, 0, Y1 - Y0, ZW + 0.002, ZW + 0.05, MAT.mortar, 0.005), span(0.365, 1.69, 0, Y1 - Y0, ZW + 0.002, ZW + 0.05, MAT.mortar, 0.005), span(2.01, 2.075, 0, Y1 - Y0, ZW + 0.002, ZW + 0.05, MAT.mortar, 0.005));
  const CH = { x: -0.25, y0: 0.42, y1: YM };
  const gouge = span(CH.x - 0.05, CH.x + 0.05, CH.y0, CH.y1, ZW + 0.05, ZW + 0.056, gougeMat, 0.004); svc.add(gouge);
  const patch = span(CH.x - 0.09, CH.x + 0.09, CH.y0 - 0.04, CH.y1 + 0.04, ZW + 0.057, ZW + 0.063, patchMat, 0.004); svc.add(patch);
  const repaint = new THREE.Group(); repaint.position.y = Y0; svc.add(repaint); repaint.add(span(-2.07, 0.23, 0, Y1 - Y0, ZW + 0.064, ZW + 0.07, paintMat, 0.004));
  // chalk marks at every point (S31_18): a square + cross, 0.004 off the brick
  const chalk = WP.map((p) => { const g = new THREE.Group(); g.position.set(p.x, p.y, 0); const z0 = ZW + 0.003, z1 = ZW + 0.008, s = 0.085, w = 0.009;
    g.add(span(-s, s, s - w, s, z0, z1, chalkMat, 0.002), span(-s, s, -s, -s + w, z0, z1, chalkMat, 0.002), span(-s, -s + w, -s, s, z0, z1, chalkMat, 0.002), span(s - w, s, -s, s, z0, z1, chalkMat, 0.002));
    const c1 = span(-0.07, 0.07, -w / 2, w / 2, z0, z1, chalkMat, 0.002); c1.rotation.z = Math.PI / 4; const c2 = c1.clone(); c2.rotation.z = -Math.PI / 4; g.add(c1, c2); svc.add(g); return g; });
  // heavy appliances (SNAP): AC high on the wall, geyser, pump outside on a pad, cooking appliance on the counter
  const ac = new THREE.Group(); ac.add(block(0.6, 0.22, 0.2, whiteMat, { r: 0.04, at: V(0, 0, 0) }), span(-0.26, 0.26, -0.09, -0.075, 0.1, 0.104, darkMat, 0.002)); ac.position.set(0.9, 1.29, ZW + 0.11); svc.add(ac);
  const gy = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.42, 24), whiteMat); c.castShadow = true; gy.add(c); gy.add(block(0.03, 0.08, 0.06, darkMat, { r: 0.005, at: V(0, -0.25, 0.05) })); } gy.position.set(-1.88, 1.15, ZW + 0.14); svc.add(gy);
  const pad = span(-2.68, -2.22, 0.22, Y0 + 0.02, -0.85, -0.35, MAT.concrete, 0.015); svc.add(pad);
  const pump = new THREE.Group(); { pump.add(block(0.24, 0.14, 0.2, steelMat, { r: 0.02, at: V(-0.04, 0.07, 0) })); const mo = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 20), std('#4F6F8F', 0.5, { metalness: 0.3 })); mo.rotation.z = Math.PI / 2; mo.position.set(0.15, 0.08, 0); mo.castShadow = true; pump.add(mo); }
  pump.position.set(-2.45, Y0 + 0.02, -0.6); pump.rotation.y = Math.PI; svc.add(pump);
  const counter = span(1.0, 1.65, Y0, 0.72, ZW + 0.004, ZW + 0.42, MAT.concrete, 0.015); svc.add(counter);
  const cook = new THREE.Group(); cook.add(block(0.44, 0.05, 0.3, darkMat, { r: 0.012, at: V(0, 0, 0) })); [-0.1, 0.1].forEach((x) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 20), steelMat); r.rotation.x = Math.PI / 2; r.position.set(x, 0.027, 0); cook.add(r); });
  cook.position.set(1.32, 0.747, ZW + 0.21); svc.add(cook);
  const APP = [ac, gy, pump, cook];
  const appLines = [
    wallLine([[DB.x0, 1.25], [1.2, 1.25]], { color: PP.orange, width: 0.045, dash: 0.09, gap: 0.045 }),
    wallLine([[1.85, DB.y1], [1.85, 1.62], [-1.88, 1.62], [-1.88, 1.37]], { color: PP.orange, width: 0.045, dash: 0.09, gap: 0.045 }),
    null,
    wallLine([[1.8, DB.y0], [1.8, 0.8], [1.4, 0.8], [1.4, 0.74]], { color: PP.orange, width: 0.045, dash: 0.09, gap: 0.045 })];
  { const g = new THREE.Group(); g.add(wallLine([[1.95, DB.y0], [1.95, Y0 + 0.04]], { color: PP.orange, width: 0.045, dash: 0.09, gap: 0.045 }));
    g.add(flowLine(dens([[1.95, ZW + 0.045], [-1.95, ZW + 0.045], [-1.95, -0.6], [-2.32, -0.6]]).map(([x, z]) => V(x, Y0 + 0.026, z)), { color: PP.orange, width: 0.045, dash: 0.09, gap: 0.045, normal: V(0, 1, 0), opacity: 0.999 })); appLines[2] = g; }
  appLines.forEach((l) => svc.add(l));
  // earthing: a steel rod in the soil, crossing the soil cut plane so it reads in the hatched section
  const rod = new THREE.Group(); { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.34, 14), steelMat); r.position.y = 0.19; r.castShadow = true; rod.add(r); rod.add(block(0.09, 0.03, 0.09, steelMat, { r: 0.006, at: V(0, 0.33, 0) })); }
  rod.position.set(2.45, 0, SAT); svc.add(rod);
  // next: a water pipe preview (water blue, true material) for the bridge
  const pipe = wallLine([[-1.25, Y0 + 0.04], [-1.25, 1.2], [-1.76, 1.2]], { color: PP.water, width: 0.05, dash: 0.6, gap: 0.001 }); svc.add(pipe);

  // ---------- the room plan, printed flat (PRINT) + icons that drop in (SNAP) + orange points on its walls ----------
  const plan = printPlane(PA.w, PA.h, (x, w, h) => {
    const L = w * 0.04, T = h * 0.06, Rr = w * 0.96, B = h * 0.94; x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 7; x.strokeRect(L, T, Rr - L, B - T); x.lineWidth = 5;
    x.beginPath(); x.moveTo(w * 0.45, T); x.lineTo(w * 0.45, B); x.moveTo(L, h * 0.62); x.lineTo(w * 0.45, h * 0.62); x.moveTo(w * 0.45, h * 0.5); x.lineTo(Rr, h * 0.5); x.stroke();
    x.fillStyle = '#16324F'; x.fillRect(w * 0.45 - 5, h * 0.36, 10, h * 0.1); x.fillRect(w * 0.2, h * 0.62 - 5, w * 0.1, 10); x.fillRect(w * 0.62, h * 0.5 - 5, w * 0.1, 10); x.fillRect(w * 0.12, B - 6, w * 0.12, 12);
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `600 ${Math.round(h * 0.06)}px Plex`;
    x.fillText('BEDROOM', w * 0.08, h * 0.56); x.fillText('BATH', w * 0.26, h * 0.86); x.fillText('LIVING', w * 0.52, h * 0.44); x.fillText('KITCHEN', w * 0.52, h * 0.88);
  }, { px: 170, y: 0.004 });
  plan.position.set(PA.x, 0.004, PA.z); plan.material.opacity = 0; root.add(plan);
  const ICON = [                                              // icon, plan spot, its point on a plan wall, cue
    { k: 'BED', u: 0.22, v: 0.3, pu: 0.04, pv: 0.34, cue: ['S31_11', 'bed'] }, { k: 'TV', u: 0.7, v: 0.1, pu: 0.62, pv: 0.06, cue: ['S31_12', 'tv'] },
    { k: 'FRIDGE', u: 0.9, v: 0.62, pu: 0.96, pv: 0.62, cue: ['S31_13', 'fridge'] }, { k: 'MIXER', u: 0.72, v: 0.86, pu: 0.72, pv: 0.94, cue: ['S31_13', 'mixer'] },
    { k: 'WASHING MACHINE', u: 0.12, v: 0.84, pu: 0.04, pv: 0.84, cue: ['S31_13', 'washing'] }, { k: 'PHONE CHARGER', u: 0.36, v: 0.14, pu: 0.4, pv: 0.06, cue: ['S31_14', 'phone'] }];
  const icons = ICON.map((c, i) => { const g = new THREE.Group(); const p = PLl(c.u, c.v, 0.006); g.position.copy(p); root.add(g);
    if (i === 0) { g.add(block(0.62, 0.12, 0.85, timberMat, { r: 0.03, at: V(0, 0.06, 0) }), block(0.56, 0.06, 0.62, whiteMat, { r: 0.03, at: V(0, 0.15, 0.08) }), block(0.42, 0.06, 0.14, whiteMat, { r: 0.03, at: V(0, 0.15, -0.3) })); }
    if (i === 1) { g.add(block(0.5, 0.3, 0.03, darkMat, { r: 0.01, at: V(0, 0.2, 0) }), block(0.18, 0.04, 0.1, darkMat, { r: 0.01, at: V(0, 0.02, 0) })); }
    if (i === 2) g.add(block(0.24, 0.5, 0.24, whiteMat, { r: 0.025, at: V(0, 0.25, 0) }));
    if (i === 3) { const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.14, 16), whiteMat); c2.position.y = 0.1; c2.castShadow = true; g.add(block(0.14, 0.05, 0.14, darkMat, { r: 0.01, at: V(0, 0.025, 0) }), c2); }
    if (i === 4) { g.add(block(0.28, 0.3, 0.28, whiteMat, { r: 0.03, at: V(0, 0.15, 0) })); const d = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.01, 20), darkMat); d.rotation.x = Math.PI / 2; d.position.set(0, 0.15, 0.142); g.add(d); }
    if (i === 5) g.add(block(0.08, 0.012, 0.15, darkMat, { r: 0.004, at: V(0, 0.006, 0) }));
    return g; });
  const ptOn = M.orange, ptCalm = std(PP.label, 0.6);
  const points = ICON.map((c) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 20), ptOn); m.position.copy(PLl(c.pu, c.pv, 0.02)); m.castShadow = true; root.add(m); return m; });

  // ---------- the electrician's layout: a sample sheet printed in the front row (PRINT) ----------
  const SYM = { switch: (x, cx, cy, r) => { x.strokeRect(cx - r, cy - r, 2 * r, 2 * r); x.beginPath(); x.moveTo(cx - r * 0.6, cy + r * 0.6); x.lineTo(cx + r * 0.6, cy - r * 0.6); x.stroke(); },
    socket: (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.moveTo(cx - r, cy); x.lineTo(cx + r, cy); x.stroke(); },
    light: (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); const k = r * 0.7; x.moveTo(cx - k, cy - k); x.lineTo(cx + k, cy + k); x.moveTo(cx + k, cy - k); x.lineTo(cx - k, cy + k); x.stroke(); },
    fan: (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); for (let i = 0; i < 3; i++) { const a = i * 2.094 - 1.57; x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85); } x.stroke(); } };
  const LEG = [['switch', 'SWITCH', 0.3], ['socket', 'SOCKET', 0.45], ['light', 'LIGHT', 0.6], ['fan', 'FAN', 0.75]];
  const layout = printPlane(LS.w, LS.h, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('ELECTRICAL LAYOUT', w * 0.05, h * 0.12);
    const L = w * 0.05, T = h * 0.2, Rr = w * 0.58, B = h * 0.86; x.strokeStyle = ink(0.8); x.lineWidth = 4; x.strokeRect(L, T, Rr - L, B - T); x.lineWidth = 3;
    const mx = (L + Rr) * 0.47; x.beginPath(); x.moveTo(mx, T); x.lineTo(mx, B); x.moveTo(mx, (T + B) / 2); x.lineTo(Rr, (T + B) / 2); x.stroke();
    x.strokeStyle = ink(0.85); x.lineWidth = 3; const r = h * 0.03;
    [[L + 22, T + (B - T) * 0.35, 'switch'], [mx + 22, T + (B - T) * 0.2, 'switch'], [mx - 22, B - 30, 'socket'], [L + 22, B - 40, 'socket'], [Rr - 22, T + 40, 'socket'], [Rr - 22, B - 34, 'socket'],
      [(L + mx) / 2, T + (B - T) * 0.32, 'light'], [(mx + Rr) / 2, T + (B - T) * 0.72, 'light'], [(L + mx) / 2, T + (B - T) * 0.62, 'fan'], [(mx + Rr) / 2, T + (B - T) * 0.25, 'fan']].forEach(([cx, cy, k]) => SYM[k](x, cx, cy, r));
    x.setLineDash([7, 6]); x.strokeStyle = ink(0.45); x.lineWidth = 2; x.beginPath(); x.moveTo(L + 22, T + (B - T) * 0.35); x.lineTo((L + mx) / 2, T + (B - T) * 0.32); x.moveTo(mx + 22, T + (B - T) * 0.2); x.lineTo((mx + Rr) / 2, T + (B - T) * 0.25); x.stroke(); x.setLineDash([]);
    LEG.forEach(([k, s, v]) => { x.strokeStyle = ink(0.85); x.lineWidth = 3; SYM[k](x, w * 0.68, h * v, h * 0.035); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.062)}px Plex`; x.fillText(s, w * 0.74, h * v + h * 0.022); });
    x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.95); }, { px: 220, y: 0.004 });
  layout.position.set(LS.x, 0.004, LS.z); layout.material.opacity = 0; root.add(layout);

  // ---------- timing ----------
  const tCut = at('S31_3', 'hides'), tWire = at('S31_4', 'wiring'), tPlas = at('S31_6', 'plastered');
  const tMis = { cut: at('S31_7', 'cutting'), patch: at('S31_7', 'patching'), paint: at('S31_7', 'repainting') }, tPaper = at('S31_8', 'paper');
  const tPlan = at('S31_9', 'live'), tIcon = ICON.map((c) => at(c.cue[0], c.cue[1])), tPoint = at('S31_15', 'point');
  const tLay = at('S31_17', 'layout'), tSym = [at('S31_17', 'switch'), at('S31_17', 'socket'), at('S31_17', 'light'), at('S31_17', 'fan')];
  const tChalk = at('S31_18', 'chalk'), tApp = [at('S31_21', 'air'), at('S31_21', 'geyser'), at('S31_21', 'pump'), at('S31_21', 'cooking')];
  const tCond = at('S31_24', 'conduit'), tPull = at('S31_25', 'pulled'), tRepl = at('S31_25', 'replaced'), tJoin = at('S31_26', 'joined');
  const tDB = at('S31_27', 'distribution'), tEarth = at('S31_27', 'earthing'), tPhoto = at('S31_29', 'photograph'), tNet = at('S31_31', 'network'), tPipe = at('S31_32', 'pipes');
  const lineAlpha = (l, a) => { l.visible = a > 0.01; l.traverse((o) => { if (o.material) o.material.opacity = Math.min(0.999, a); }); };
  const reveal = (l, k) => { const ch = l.children; const m = Math.ceil(ch.length * k); ch.forEach((c, i) => (c.visible = i < m)); l.visible = k > 0.001; };
  const tint = (l, c) => l.traverse((o) => { if (o.material) o.material.color.set(c); });

  function update(t) {
    root.visible = t >= from; if (!root.visible) return;
    // the house rises on its tile from `from`; the front strip lifts away on "hides" and never returns
    { const u = Math.max(0.001, easeOut(Math.min(1, prog(t, from, 1.3)))); back.scale.set(1, u, 1); front.scale.set(1, u, 1); svc.scale.set(1, u, 1); }
    const Lf = ease(prog(t, tCut, 1.2)); front.position.set(HX, 1.5 * Lf, ZH + 0.8 * Lf); front.visible = Lf < 0.985; fMats.forEach((m) => (m.opacity = 1 - Lf));
    // wiring preview (orange) on "wiring" → buried under plaster → gone on "paper"; network glows again in the bridge
    const wOut = 1 - ease(prog(t, tPlas + 0.4, 0.6)), wNet = Math.max(vis(t, tNet - 0.2, tPipe + 0.2, 0.4, 0.5), 0);
    wires.forEach((l, i) => { const k = ease(prog(t, tWire - 0.2 + i * 0.14, 0.7)); if (t < tPaper) { reveal(l, k); lineAlpha(l, wOut * (k > 0 ? 1 : 0)); if (wOut <= 0.01) l.visible = false; }
      else { reveal(l, 1); lineAlpha(l, wNet); } });
    // plaster grows, chase / patch / repaint, all gone on "paper"
    const pOff = 1 - ease(prog(t, tPaper, 0.7));
    { const u = prog(t, tPlas - 0.1, 0.9) * pOff; growY(plaster, u); }
    { const a = (t >= tMis.cut ? 1 : 0) * pOff; gouge.visible = a > 0.01; gouge.scale.set(1, Math.max(0.001, easeOut(Math.min(1, prog(t, tMis.cut, 0.5)))), 1); gouge.position.y = 0; }
    patch.visible = t >= tMis.patch && pOff > 0.02; patch.scale.setScalar(Math.max(0.001, pOff * easeOut(Math.min(1, prog(t, tMis.patch, 0.35)))));
    { const u = prog(t, tMis.paint, 0.8) * pOff; growY(repaint, u); }
    // conduits, back boxes, couplers: laid as the wires are shown (S31_4 preview) and again for good on "conduit"
    const condA = t < tPaper ? (t >= tWire - 0.2 ? 1 : 0) : 0, condB = t >= tCond ? 1 : 0;
    conduits.forEach((m, i) => { const u = t < tPaper ? (condA ? Math.min(1, prog(t, tWire - 0.2 + i * 0.03, 0.4)) : 0) : (condB ? Math.min(1, prog(t, tCond + i * 0.05, 0.4)) : 0); m.visible = u > 0.001; m.scale.setScalar(Math.max(0.001, easeOut(u))); });
    boxes.forEach((b, i) => pop(b, t < tPaper ? t : (t >= tCond ? t : -1e9), t < tPaper ? tWire + i * 0.12 : tCond + 0.5 + i * 0.08, 0.35, 0.2));
    capPipes.forEach((c, i) => { const u = prog(t, at('S31_24', 'walls') + i * 0.15, 0.5); c.visible = u > 0; c.scale.set(1, Math.max(0.001, easeOut(Math.min(1, u))), 1); });
    { const u = prog(t, at('S31_24', 'slab'), 0.5); slabPipe.visible = u > 0; slabPipe.scale.set(1, Math.max(0.001, easeOut(Math.min(1, u))), 1); fanHook.visible = u > 0 || (t > tWire && t < tPaper); }
    couplers.forEach((m, i) => pop(m, t, tJoin + i * 0.08, 0.35, 0.15));
    // the wire: old copper slides out of the slab conduit's cut end, the new orange one slides in (calm copper after the line)
    { const zIn = ZSL - 0.62, zOut = ZSL + 0.75; const uo = ease(prog(t, tPull, 1.2)); oldWire.visible = t >= tPull - 0.05 && uo < 0.999 && t < tRepl + 1.5; oldWire.position.z = lerp(zIn + 0.1, zOut + 0.3, uo);
      const ui = ease(prog(t, tRepl, 1.3)); newWire.visible = t >= tRepl; newWire.position.z = lerp(zOut + 0.2, zIn + 0.2, ui); newWire.material = t < at('S31_26') ? M.orange : copperMat; }
    // chalk marks on the bare wall
    chalk.forEach((g, i) => { const u = prog(t, tChalk + i * 0.12, 0.3); g.visible = u > 0 && t >= tPaper; g.scale.setScalar(Math.max(0.001, easeOut(Math.min(1, u)))); });
    // heavy appliances drop in on their words; their own lines draw orange, calm after "don't guess"
    APP.forEach((o, i) => pop(o, t, tApp[i] - 0.05, 0.5, 0.6));
    counter.visible = t >= tApp[3] - 0.4; pad.visible = t >= tApp[2] - 0.2;
    appLines.forEach((l, i) => { const k = ease(prog(t, tApp[i] + 0.2, 0.7)); const lines = l.children[0] && l.children[0].isGroup ? l.children : [l]; lines.forEach((x) => reveal(x, k)); l.visible = k > 0.001;
      tint(l, t < at('S31_24') ? PP.orange : PP.label); });
    // board: there from the wiring preview on; orange while it is the idea (S31_27–28)
    db.visible = t >= tWire - 0.3; dbBody.material = t >= tDB - 0.1 && t < at('S31_29') ? M.orange : dbMat;
    pop(rod, t, tEarth, 0.5, 0.5);
    // pipe preview
    { const k = ease(prog(t, tPipe - 0.1, 0.8)); reveal(pipe, k); lineAlpha(pipe, k > 0 ? 1 : 0); }
    // plan + icons + points
    op(plan, ease(prog(t, Math.min(tPlan - 0.2, tPaper + 1.0), 0.8)));
    icons.forEach((g, i) => pop(g, t, tIcon[i] - 0.05, 0.5, 0.7));
    points.forEach((m, i) => { pop(m, t, tIcon[i] + 0.35, 0.35, 0.3); m.material = t < at('S31_16') ? ptOn : ptCalm; });
    op(layout, ease(prog(t, tLay - 0.2, 0.8)));
  }

  // ---------- 2D: manual callouts, chips, marks ----------
  const L = env.leader, chip = (s, x, y, o = {}) => env.chip(s, x, y, Object.assign({ size: 24, align: 'center' }, o));
  const dash = (a3, b3, alpha, color = COL.chalk) => { if (alpha <= 0.002) return; const p = env.proj(a3), q = env.proj(b3); ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.setLineDash([10, 7]);
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
  const rect3 = (x0, y0, x1, y1, z, alpha, color, lw = 3) => { if (alpha <= 0.002) return; const ps = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => env.proj(H3(x, y, z)));
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.beginPath(); ps.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); ctx.restore(); };
  const finder = (x0, y0, x1, y1, z, alpha, flash) => { if (alpha <= 0.002) return; const a = env.proj(H3(x0, y1, z)), b = env.proj(H3(x1, y0, z)); const l = Math.min(a[0], b[0]) - 14, r = Math.max(a[0], b[0]) + 14, tp = Math.min(a[1], b[1]) - 14, bt = Math.max(a[1], b[1]) + 14, k = 34;
    ctx.save(); ctx.globalAlpha *= alpha; if (flash > 0) { ctx.fillStyle = `rgba(238,243,250,${0.35 * flash})`; ctx.fillRect(l, tp, r - l, bt - tp); } ctx.strokeStyle = COL.chalk; ctx.lineWidth = 4; ctx.beginPath();
    [[l, tp, 1, 1], [r, tp, -1, 1], [r, bt, -1, -1], [l, bt, 1, -1]].forEach(([x, y, sx, sy]) => { ctx.moveTo(x + sx * k, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * k); }); ctx.stroke();
    ctx.beginPath(); ctx.arc((l + r) / 2, (tp + bt) / 2, 10, 0, 7); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); };

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    // Act 3 card + segment card
    { const a = vis(t, at('S31_1') - 0.1, tCut, 0.4, 0.5); chip('ACT 3 · FINISHING AND MOVING IN', 1300, 300, { a, kind: 'orange', fill: true }); chip('S31 · ELECTRICAL PLANNING', 1300, 362, { a: a * ease(prog(t, at('S31_2'), 0.4)), kind: 'chalk' }); }
    // wiring preview: board + routes
    { const a = vis(t, tWire + 0.3, at('S31_5'), 0.3, 0.4); L(H3(1.85, DB.y1, ZW + 0.08), [1420, 300], 'DISTRIBUTION BOARD', { side: 1 }, a);
      L(H3(-1.0, YM, ZW + 0.04), [1420, 362], 'WIRING ROUTES', { side: 1, color: COL.orange }, vis(t, tWire + 0.6, at('S31_5'), 0.3, 0.4));
      L(H3(-1.6, 1.0, ZW + 0.04), [1420, 424], 'SWITCHES · SOCKETS', { side: 1 }, vis(t, tWire + 0.9, at('S31_5'), 0.3, 0.4));
      L(H3(FANX, Y1 - 0.02, FANZ), [1420, 486], 'LIGHTS · FANS', { side: 1 }, vis(t, tWire + 1.2, at('S31_5'), 0.3, 0.4)); }
    // buried, then the mistake (red): cutting, patching, repainting
    chip('EVERY WIRE BURIED', 1420, 300, { a: vis(t, at('S31_6', 'buried'), tMis.cut, 0.3, 0.3), kind: 'chalk' });
    { const a = vis(t, tMis.cut, tPaper, 0.25, 0.4); rect3(CH.x - 0.11, CH.y0 - 0.06, CH.x + 0.11, CH.y1 + 0.06, ZW + 0.07, a, COL.red);
      [['cut', 'CUTTING', 300], ['patch', 'PATCHING', 362], ['paint', 'REPAINTING', 424]].forEach(([k, s, y], i) => L(H3(CH.x + (i === 2 ? -1.0 : 0.05), i === 0 ? 0.9 : i === 1 ? 0.6 : 1.1, ZW + 0.07), [1420, y], s, { side: 1, color: COL.red, num: i + 1 }, vis(t, tMis[k] + 0.15, tPaper, 0.25, 0.4)));
      chip('SOCKET ADDED AFTER PLASTER', 1300, 236, { a: vis(t, tMis.cut + 0.3, tPaper, 0.3, 0.4), kind: 'red' }); }
    chip('ON PAPER · BEFORE ANY CHASE', 1360, 300, { a: vis(t, tPaper + 0.3, tPlan, 0.3, 0.4), kind: 'teal' });
    // icons on the plan (labels) and the points
    ICON.forEach((c, i) => { const a = vis(t, tIcon[i] + 0.25, at('S31_16'), 0.3, 0.4); if (a <= 0) return; const dy = [-130, -110, -120, 110, 100, -200][i], dx = [-40, 190, 80, 90, -60, -40][i];
      L(PLw(c.u, c.v, 0.25), { dx, dy }, c.k, { side: dx < 0 ? -1 : 1 }, a); });
    points.forEach((m, i) => { const a = vis(t, tPoint, at('S31_16'), 0.2, 0.3); if (a > 0) env.ring(env.proj(PLw(ICON[i].pu, ICON[i].pv)), t, tPoint + i * 0.08, COL.orange, 8, 50); });
    chip('EVERY ONE NEEDS A POINT', 1360, 300, { a: vis(t, tPoint + 0.2, at('S31_16'), 0.3, 0.4), kind: 'orange' });
    // layout: numbered manual callouts to the legend, current one orange
    LEG.forEach(([k, s, v], i) => { const t0 = tSym[i], a = vis(t, t0 + 0.1, tChalk, 0.3, 0.4); if (a <= 0) return; const hot = t >= t0 && t < (i < 3 ? tSym[i + 1] : at('S31_17', 'room'));
      L(LSw(0.68, v), [1420, 300 + i * 62], s, { side: 1, num: i + 1, hot }, a); });
    chip('ROOM BY ROOM', 1360, 560, { a: vis(t, at('S31_17', 'room'), tChalk, 0.3, 0.4), kind: 'chalk' });
    // chalk marks, heights, positions, still easy to change (teal)
    L(H3(-0.95, 0.5, ZW + 0.01), [1420, 300], 'CHALK MARKS', { side: 1 }, vis(t, tChalk + 0.4, at('S31_20'), 0.3, 0.4));
    { const a = vis(t, at('S31_19', 'heights'), at('S31_20'), 0.3, 0.4); if (a > 0) { const m1 = dash(H3(-1.6, Y0 + 0.02, ZW + 0.02), H3(-1.6, 0.92, ZW + 0.02), a), m2 = dash(H3(-0.95, Y0 + 0.02, ZW + 0.02), H3(-0.95, 0.42, ZW + 0.02), a);
      if (m1) chip('HEIGHT', m1[0] - 70, m1[1], { a, kind: 'chalk' }); } }
    { const a = vis(t, at('S31_19', 'positions'), at('S31_20'), 0.3, 0.4); if (a > 0) { const m = dash(H3(-2.08, 1.0, ZW + 0.02), H3(-1.68, 1.0, ZW + 0.02), a); if (m) chip('POSITION', m[0], m[1] - 46, { a, kind: 'chalk' }); } }
    { const t0 = at('S31_19', 'change'), a = vis(t, t0, at('S31_20'), 0.3, 0.4); if (a > 0) { chip('STILL EASY TO CHANGE', 1420, 362, { a, kind: 'teal' }); env.tick(1260, 362, 16, ease(prog(t, t0, 0.45)) * a, COL.teal, 4); } }
    // heavy appliances
    [[H3(0.9, 1.4, ZW + 0.2), 'AIR CONDITIONER'], [H3(-1.88, 1.37, ZW + 0.2), 'GEYSER'], [H3(-2.45, 0.45, -0.6), 'PUMP'], [H3(1.32, 0.78, ZW + 0.25), 'COOKING APPLIANCE']]
      .forEach(([p, s], i) => L(p, [1420, 300 + i * 62], s, { side: 1, num: i + 1 }, vis(t, tApp[i] + 0.3, at('S31_22'), 0.3, 0.4)));
    chip('CAN DRAW A LOT OF POWER', 1360, 560, { a: vis(t, at('S31_21', 'power'), at('S31_22'), 0.3, 0.4), kind: 'orange' });
    { const t1 = at('S31_24'); [['wire', 'THE WIRE', 362], ['circuit', 'THE CIRCUIT', 424], ['protection', 'THE PROTECTION', 486]].forEach(([w, s, y]) => chip(s, 1420, y, { a: vis(t, at('S31_22', w), at('S31_23'), 0.3, 0.4), kind: 'teal' }));
      chip('DECIDED BY YOUR LICENSED ELECTRICIAN', 1300, 300, { a: vis(t, at('S31_22', 'licensed'), t1, 0.3, 0.4), kind: 'teal' });
      const a = vis(t, at('S31_23', 'guess'), t1, 0.25, 0.4); if (a > 0) { chip('DON’T GUESS', 1420, 380, { a, kind: 'red' }); env.cross(1270, 380, 14, a, COL.red, 4); chip('DON’T LET ANYONE ELSE GUESS', 1360, 442, { a: vis(t, at('S31_23', 'anyone'), t1, 0.3, 0.4), kind: 'red' }); } }
    // conduits in the cut (numbered manual callouts)
    { const t1 = tPull; L(H3(-2.14, 1.1, AT + 0.03), [1420, 300], 'CONDUIT IN THE WALL', { side: 1, num: 1, hot: t < at('S31_24', 'slab') }, vis(t, at('S31_24', 'walls') + 0.3, at('S31_26'), 0.3, 0.4));
      L(H3(FANX, 1.77, ZSL + 0.01), [1420, 362], 'CONDUIT IN THE SLAB', { side: 1, num: 2, hot: t >= at('S31_24', 'slab') && t < t1 }, vis(t, at('S31_24', 'slab') + 0.3, at('S31_26'), 0.3, 0.4));
      L(H3(FANX, 1.77, ZSL + 0.5), [1420, 424], 'WIRE PULLED OUT', { side: 1, num: 3, hot: t >= t1 && t < tRepl }, vis(t, t1 + 0.3, at('S31_26'), 0.3, 0.4));
      const a = vis(t, tRepl + 0.6, at('S31_26') + 0.2, 0.3, 0.4); if (a > 0) { chip('REPLACED · WALL NOT BROKEN', 1400, 500, { a, kind: 'teal' }); env.tick(1200, 500, 16, ease(prog(t, tRepl + 0.6, 0.45)) * a, COL.teal, 4); } }
    [['neatly', 'LAID NEATLY'], ['joined', 'JOINED PROPERLY'], ['clear', 'KEPT CLEAR BEFORE PLASTER']].forEach(([w, s], i) => { const t0 = at('S31_26', w), a = vis(t, t0, at('S31_27'), 0.3, 0.4); if (a <= 0) return;
      env.chip(s, 1290, 300 + i * 62, { a, kind: 'teal', size: 24 }); env.tick(1262, 300 + i * 62, 14, ease(prog(t, t0, 0.45)) * a, COL.teal, 4); });
    // board + earthing + room for more
    L(H3(2.45, 0.2, SAT + 0.03), [1420, 362], 'EARTHING', { side: 1 }, vis(t, tEarth + 0.3, at('S31_29'), 0.3, 0.4));
    L(H3(1.75, DB.y1, ZW + 0.08), [1420, 300], 'MAIN DISTRIBUTION BOARD', { side: 1, color: COL.orange }, vis(t, tDB + 0.2, at('S31_29'), 0.3, 0.4));
    chip('WHERE WILL IT SIT?', 1360, 470, { a: vis(t, at('S31_28', 'sit'), at('S31_29'), 0.3, 0.4), kind: 'chalk' });
    L(H3(1.93, 1.11, ZW + 0.09), [1420, 424], 'ROOM FOR MORE CIRCUITS?', { side: 1 }, vis(t, at('S31_28', 'room'), at('S31_29'), 0.3, 0.4));
    // photo before plaster: a camera frame flashes over each wall in turn
    { const walls = [[-2.08, Y0, 0.24, Y1, ZW + 0.05], [0.36, Y0, 2.08, Y1, ZW + 0.05], [-2.2, Y0, 2.2, Y1, AT]]; const t1 = at('S31_31');
      walls.forEach((w, i) => { const t0 = tPhoto + 0.2 + i * 0.95, a = vis(t, t0, i < 2 ? t0 + 0.95 : at('S31_30') + 0.6, 0.15, 0.25); finder(w[0], w[1], w[2], w[3], w[4], a, 1 - prog(t, t0 + 0.1, 0.35)); });
      chip('PHOTO BEFORE PLASTER', 1360, 300, { a: vis(t, tPhoto + 0.3, t1, 0.3, 0.4), kind: 'orange' });
      const a = vis(t, at('S31_30', 'drill'), t1, 0.3, 0.4); if (a > 0) { const q = env.proj(H3(-1.2, YM, ZW + 0.05)); env.cross(q[0], q[1], 14, a, COL.red, 4); L(q, [1420, 424], 'NOT HERE: CONDUIT', { side: 1, color: COL.red }, a); chip('WHERE NOT TO DRILL', 1360, 362, { a, kind: 'chalk' }); } }
    // bridge
    L(H3(-1.0, YM, ZW + 0.05), [1420, 300], 'WIRES · ONE NETWORK', { side: 1, color: COL.orange }, vis(t, tNet, tPipe, 0.3, 0.3));
    L(H3(-1.25, 0.8, ZW + 0.05), [1420, 362], 'NEXT: THE PIPES', { side: 1 }, vis(t, tPipe + 0.3, to + 0.3, 0.3, 0.4));
  }

  return {
    from, to, update, draw,
    verbs: ['CUT', 'PRINT', 'SNAP'],
    keys: [
      K(from, n, { dx: HX - 0.4, fy: 0.9, fz: ZH + 0.3, yaw: -22, pitch: 26, dist: 22, tx: 1180, ty: 600 }),
      K(at('S31_2'), n, { dx: HX - 0.4, fy: 0.9, fz: ZH + 0.3, yaw: -21, pitch: 25, dist: 20, tx: 1180, ty: 600 }),
      K(tCut, n, { dx: HX - 0.2, fy: 1.0, fz: ZH - 0.3, yaw: -17, pitch: 17, dist: 15, tx: 1160, ty: 600 }),
      K(at('S31_5'), n, { dx: HX - 0.4, fy: 1.0, fz: ZH - 0.6, yaw: -16, pitch: 15, dist: 13.5, tx: 1160, ty: 610 }),
      K(at('S31_7') + 0.6, n, { dx: HX - 0.6, fy: 1.0, fz: ZH - 0.6, yaw: -16, pitch: 15, dist: 13, tx: 1160, ty: 610 }),
      K(tPaper + 0.5, n, { dx: HX - 0.6, fy: 1.0, fz: ZH - 0.6, yaw: -16, pitch: 15, dist: 13, tx: 1160, ty: 610 }),
      K(Math.min(tPlan - 0.6, tPaper + 2.0), n, { dx: PA.x + 0.3, fy: 0.2, fz: PA.z + 0.2, yaw: -16, pitch: 44, dist: 15.5, tx: 1180, ty: 610 }),
      K(at('S31_14'), n, { dx: PA.x + 0.3, fy: 0.2, fz: PA.z + 0.2, yaw: -16, pitch: 45, dist: 15, tx: 1180, ty: 610 }),
      K(at('S31_16'), n, { dx: LS.x, fy: 0.0, fz: LS.z - 0.1, yaw: -10, pitch: 58, dist: 12.5, tx: 1220, ty: 560 }),
      K(at('S31_17', 'fan') + 0.6, n, { dx: LS.x, fy: 0.0, fz: LS.z - 0.1, yaw: -10, pitch: 58, dist: 12.2, tx: 1220, ty: 560 }),
      K(at('S31_18', 'site'), n, { dx: HX - 0.9, fy: 1.0, fz: ZH - 0.7, yaw: -14, pitch: 14, dist: 11.5, tx: 1160, ty: 600 }),
      K(at('S31_19') + 1.2, n, { dx: HX - 0.9, fy: 1.0, fz: ZH - 0.7, yaw: -14, pitch: 14, dist: 11.2, tx: 1160, ty: 600 }),
      K(at('S31_20'), n, { dx: HX - 0.2, fy: 0.9, fz: ZH - 0.4, yaw: -12, pitch: 18, dist: 16, tx: 1160, ty: 610 }),
      K(at('S31_22'), n, { dx: HX - 0.2, fy: 0.9, fz: ZH - 0.4, yaw: -12, pitch: 18, dist: 15.5, tx: 1160, ty: 610 }),
      K(tCond, n, { dx: HX - 1.0, fy: 1.1, fz: ZH, yaw: -22, pitch: 17, dist: 12.5, tx: 1150, ty: 610 }),
      K(tPull - 0.3, n, { dx: HX - 1.1, fy: 1.3, fz: ZH + 0.3, yaw: -26, pitch: 18, dist: 10.5, tx: 1150, ty: 600 }),
      K(at('S31_26'), n, { dx: HX - 0.4, fy: 1.1, fz: ZH - 0.4, yaw: -18, pitch: 16, dist: 13, tx: 1160, ty: 610 }),
      K(at('S31_27'), n, { dx: HX + 0.6, fy: 0.8, fz: ZH - 0.2, yaw: -20, pitch: 18, dist: 13, tx: 1190, ty: 610 }),
      K(at('S31_28') + 1.0, n, { dx: HX + 0.6, fy: 0.8, fz: ZH - 0.2, yaw: -20, pitch: 18, dist: 12.7, tx: 1190, ty: 610 }),
      K(tPhoto - 0.3, n, { dx: HX - 0.2, fy: 1.0, fz: ZH - 0.5, yaw: -16, pitch: 15, dist: 14.5, tx: 1160, ty: 610 }),
      K(at('S31_31'), n, { dx: HX - 0.6, fy: 0.9, fz: ZH, yaw: -20, pitch: 22, dist: 18, tx: 1180, ty: 600 }),
      K(Math.max(at('S31_31') + 1.4, tl.end('S31_32') + 0.2), n, { dx: HX - 0.6, fy: 0.9, fz: ZH, yaw: -20, pitch: 22, dist: 17.5, tx: 1180, ty: 600 }),
    ],
    heads: [
      [from, 'Act 3: make it *home*.', 'The structure is up. Now, a home you can live in.'],
      [at('S31_3'), 'The first job hides *inside*.', 'Electrical wiring, inside the walls.'],
      [at('S31_5'), 'Plaster buries every *wire*.', 'Changing it later means cutting, patching and repainting.'],
      [at('S31_8'), 'The real work is on *paper*.', 'Before a single wall is chased.'],
      [at('S31_9'), 'Start with how you *live*.', 'Walk through each room in your head.'],
      [at('S31_15'), 'Every use needs a *point*.', 'In the right place.'],
      [at('S31_16'), 'Then *mark* it.', 'A layout of every switch, socket, light and fan, room by room.'],
      [at('S31_18'), 'Chalk it on the *wall*.', 'Check heights and positions while you can still change them.'],
      [at('S31_20'), 'Heavy appliances need *thought*.', 'Air conditioner, geyser, pump, cooking appliance.'],
      [at('S31_22'), 'Your electrician *decides*.', 'The wire, the circuit and the protection for each one.'],
      [at('S31_24'), 'Wires run in *conduits*.', 'Laid in the walls and the slab.'],
      [at('S31_25'), 'Wires can be *replaced*.', 'Pulled out and replaced later, without breaking the wall.'],
      [at('S31_26'), 'Neat, joined, kept *clear*.', 'Ask for this before plaster.'],
      [at('S31_27'), 'Earthing and the *board*.', 'Where will it sit? Is there room for more circuits later?'],
      [at('S31_29'), 'Photograph every *wall*.', 'Before plaster. The photos show where not to drill, for years.'],
      [at('S31_31'), 'Next network: the *pipes*.', 'Wires are one network in the walls. Pipes are the other.'],
    ],
    figs: [
      [from, 'Station 31 · the cut-away house · Act 3 begins · not to scale'],
      [at('S31_3'), 'Section through the walls: wiring routes · not to scale'],
      [at('S31_5'), 'The mistake: a socket added after plaster · not to scale'],
      [at('S31_9'), 'Room plan · how you will live · sample'],
      [at('S31_16'), 'Electrical layout · sample · no sizes'],
      [at('S31_18'), 'Chalk marks on the bare wall · not to scale'],
      [at('S31_20'), 'Heavy appliances, each with its own line · no sizes'],
      [at('S31_24'), 'Conduits in the wall and slab · section · not to scale'],
      [at('S31_27'), 'Earthing and the main distribution board · not to scale'],
      [at('S31_29'), 'Photo before plaster'],
    ],
    notes: [
      [at('S31_4'), at('S31_8'), '[USE A LICENSED ELECTRICIAN]'],
      [at('S31_22'), at('S31_24') + 0.5, '[WIRE · CIRCUIT · PROTECTION · ASK YOUR LICENSED ELECTRICIAN]'],
      [at('S31_27'), at('S31_29'), '[EARTHING + BOARD · CONFIRM WITH A LICENSED ELECTRICIAN]'],
      [at('S31_29'), to, '[ANY CERTIFICATE REQUIRED · ASK YOUR ELECTRICITY SUPPLY COMPANY]'],
    ],
    words: ['Act', 'walls', 'plastered', 'paper', 'live', 'point', 'chalk', 'licensed', 'conduit', 'earthing', 'photograph', 'pipes'],
  };
}
