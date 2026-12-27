// S41 · Water: sump, tank, rainwater — lead verb TURN (thin flow lines draw on along the pipes and one water drop rides them: supply
// line / borewell → sump → pump → terrace tank → taps → drain), support CUT (the finished house, its soil tile, the sump, septic tank and
// recharge pit are cut open on one section plane at z = ZC, hatched cut caps) and PRINT (a blank "size for your house" card printed on the
// table, the camera tilts down to read it).
// Script: scripts/M01/part_9.md § S41. Station 41 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S41_1–3    cut-away house on its tile: taps go orange on "tap" · the drain line to the septic tank takes the orange on "out" ·
//              "one drop": a water drop appears at the supply line (ring)
//   S41_4–8    SUMP / TANK labels (orange one at a time) · supply line flow (orange) / borewell flow · the sump fills · pump + riser flow
//              (orange) lifts the drop to the terrace tank, which fills · "gravity": the down flow to the taps takes the orange
//   S41_9–12   close on the sump in section · red arrows: leaking out, dirty water leaking in · waterproofing coat grows on the walls ·
//              "tested": the lid opens, water rises to the brim, orange level line holds, teal tick
//   S41_13–14  red ghost septic box right next to the sump (red cross) · it dissolves; teal dimension sump ↔ real septic tank,
//              "safe distance · ask your engineer" (no figure)
//   S41_15–17  raised collar goes orange · rainwater / dust / small animals kept out (chips) · the lid opens, teal "open · clean"
//   S41_18–21  PRINT: blank size card on the table (family / supply / space, rows light orange in turn, no numbers) · "one standard size"
//              crossed red · "copy a neighbour's" crossed red · teal: engineer or plumber sizes it
//   S41_22–27  rain falls on the terrace · roof flow → downpipe → filter → sump, or → recharge pit that feeds the ground (orange in turn)
//   S41_28–30  every tap runs (streams), teal ticks one by one · the tank fills, a ring checks the ceiling below it for damp (teal)
//   S41_31–32  water stored, water tested · the camera pulls back over the whole station
// After its window the station keeps the cut-away house, sump (lid closed, coat on), tank, septic tank, pit and pipes — static; the drop,
// flows, rain, ghost, card, streams and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printLine, flowLine, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const sh = (m) => { m.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return m; };
  const add = (...o) => { o.forEach((m) => root.add(sh(m))); return o[0]; };

  // ---------- materials ----------
  const pvc = std('#D9D5CC', 0.55), steel = std('#A7ACB1', 0.4, { metalness: 0.5 }), lidMat = std('#8E9296', 0.6, { metalness: 0.3 });
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.82 });
  const waterTank = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.82 });
  const streamMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const sewMat = std('#6E675B', 0.6);
  const ghostMat = new THREE.MeshBasicMaterial({ color: PAL.red, transparent: true, opacity: 0, depthWrite: false });
  const dropMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.1, emissive: PP.water, emissiveIntensity: 0.35 });
  const stone = std('#7E7A74', 0.95), pebble = std('#A39A8C', 0.9), sand = std('#CDBB97', 0.95);
  const collarCalm = MAT.concrete;

  // ---------- section plane + key levels ----------
  const ZC = -1.0, ZB = -3.6, GY = 1.4, GG = GY + 0.04;           // cut face, back of tile, ground, grass top
  const cap = (x0, x1, y0, y1, mat) => add(span(x0, x1, y0, y1, ZC, ZC + 0.012, mat, 0.002));   // hatched cut face, proud of the plane

  // soil tile (cut open at ZC): holes for the sump, the septic tank and the recharge pit
  const S = { x0: -7.6, x1: -5.2, y0: 0.3, z0: -3.0, t: 0.12 };      // sump outer box
  const SP_ = { x0: 3.6, x1: 5.4, y0: 0.25, y1: 0.95, z0: -3.0, t: 0.12 };   // septic tank
  const PT = { x0: 6.3, x1: 7.3, y0: 0.1, z0: -2.6 };                // recharge pit
  const soil = MAT.soilCut;
  add(span(-10, S.x0, 0, GY, ZB, ZC, soil, 0.01), span(S.x0, S.x1, 0, S.y0, ZB, ZC, soil, 0), span(S.x0, S.x1, S.y0, GY, ZB, S.z0, soil, 0),
    span(S.x1, SP_.x0, 0, GY, ZB, ZC, soil, 0), span(SP_.x0, SP_.x1, 0, SP_.y0, ZB, ZC, soil, 0), span(SP_.x0, SP_.x1, SP_.y1, GY, ZB, ZC, soil, 0),
    span(SP_.x0, SP_.x1, SP_.y0, SP_.y1, ZB, SP_.z0, soil, 0), span(SP_.x1, PT.x0, 0, GY, ZB, ZC, soil, 0), span(PT.x0, PT.x1, 0, PT.y0, ZB, ZC, soil, 0),
    span(PT.x0, PT.x1, PT.y0, GY, ZB, PT.z0, soil, 0), span(PT.x1, 8, 0, GY, ZB, ZC, soil, 0.01));
  add(span(-10, S.x0, GY, GG, ZB, ZC, MAT.grass, 0.005), span(S.x1, PT.x0, GY, GG, ZB, ZC, MAT.grass, 0.005), span(PT.x1, 8, GY, GG, ZB, ZC, MAT.grass, 0.005));

  // ---------- the sump: concrete box in the soil, roof slab with a manhole, raised collar, lid ----------
  const sIn = { x0: S.x0 + S.t, x1: S.x1 - S.t, y0: S.y0 + S.t, z0: S.z0 + S.t };
  add(span(S.x0, sIn.x0, S.y0, GY - 0.12, S.z0, ZC, MAT.concrete, 0), span(sIn.x1, S.x1, S.y0, GY - 0.12, S.z0, ZC, MAT.concrete, 0),
    span(sIn.x0, sIn.x1, S.y0, GY - 0.12, S.z0, sIn.z0, MAT.concrete, 0), span(sIn.x0, sIn.x1, S.y0, sIn.y0, sIn.z0, ZC, MAT.concrete, 0));
  const MH = { x0: -6.95, x1: -6.15, z0: -2.45, z1: -1.65 };
  add(span(S.x0, MH.x0, GY - 0.12, GY, S.z0, ZC, MAT.concrete, 0), span(MH.x1, S.x1, GY - 0.12, GY, S.z0, ZC, MAT.concrete, 0),
    span(MH.x0, MH.x1, GY - 0.12, GY, S.z0, MH.z0, MAT.concrete, 0), span(MH.x0, MH.x1, GY - 0.12, GY, MH.z1, ZC, MAT.concrete, 0));
  cap(S.x0, sIn.x0, S.y0, GY, MAT.concreteCut); cap(sIn.x1, S.x1, S.y0, GY, MAT.concreteCut); cap(sIn.x0, sIn.x1, S.y0, sIn.y0, MAT.concreteCut); cap(sIn.x0, sIn.x1, GY - 0.12, GY, MAT.concreteCut);
  const CH = 0.16, ct = 0.08;                                         // raised collar around the manhole
  const collar = [span(MH.x0 - ct, MH.x1 + ct, GY, GY + CH, MH.z0 - ct, MH.z0, collarCalm, 0.01), span(MH.x0 - ct, MH.x1 + ct, GY, GY + CH, MH.z1, MH.z1 + ct, collarCalm, 0.01),
    span(MH.x0 - ct, MH.x0, GY, GY + CH, MH.z0, MH.z1, collarCalm, 0.01), span(MH.x1, MH.x1 + ct, GY, GY + CH, MH.z0, MH.z1, collarCalm, 0.01)];
  add(...collar);
  const lidPiv = new THREE.Group(); lidPiv.position.set((MH.x0 + MH.x1) / 2, GY + CH, MH.z0 - ct); root.add(lidPiv);
  const lid = sh(span(-(MH.x1 - MH.x0) / 2 - ct, (MH.x1 - MH.x0) / 2 + ct, 0.003, 0.06, 0, MH.z1 - MH.z0 + 2 * ct, lidMat, 0.01)); lidPiv.add(lid);
  lidPiv.add(sh(block(0.16, 0.03, 0.03, steel, { r: 0.008, at: V(0, 0.075, MH.z1 - MH.z0 + ct * 2 - 0.12) })));
  // waterproofing coat (inner skin, 0.01 off the walls) — grows on "waterproofed", stays
  const coat = new THREE.Group(); root.add(coat);
  [[sIn.x0 + 0.01, sIn.x0 + 0.035, sIn.y0, GY - 0.14, sIn.z0 + 0.01, ZC], [sIn.x1 - 0.035, sIn.x1 - 0.01, sIn.y0, GY - 0.14, sIn.z0 + 0.01, ZC],
    [sIn.x0 + 0.035, sIn.x1 - 0.035, sIn.y0, GY - 0.14, sIn.z0 + 0.01, sIn.z0 + 0.035], [sIn.x0 + 0.035, sIn.x1 - 0.035, sIn.y0 + 0.01, sIn.y0 + 0.035, sIn.z0 + 0.035, ZC]]
    .forEach(([a, b, c, d, e, f]) => coat.add(sh(span(a, b, c, d, e, f, MAT.screed, 0))));
  const W = { x0: sIn.x0 + 0.045, x1: sIn.x1 - 0.045, y0: sIn.y0 + 0.045, z0: sIn.z0 + 0.045 };
  const sumpWater = new THREE.Mesh(new THREE.BoxGeometry(W.x1 - W.x0, 1, ZC - 0.012 - W.z0), waterMat); sumpWater.position.set((W.x0 + W.x1) / 2, 0, (W.z0 + ZC - 0.012) / 2); root.add(sumpWater);
  const setLevel = (m, y0, y1) => { const h = Math.max(0.002, y1 - y0); m.scale.y = h; m.position.y = y0 + h / 2; };

  // ---------- septic tank (closed, cut open), its contents ----------
  { const s = SP_, t = s.t;
    add(span(s.x0, s.x0 + t, s.y0, s.y1, s.z0, ZC, MAT.concrete, 0), span(s.x1 - t, s.x1, s.y0, s.y1, s.z0, ZC, MAT.concrete, 0), span(s.x0 + t, s.x1 - t, s.y0, s.y1, s.z0, s.z0 + t, MAT.concrete, 0),
      span(s.x0 + t, s.x1 - t, s.y0, s.y0 + t, s.z0 + t, ZC, MAT.concrete, 0), span(s.x0 + t, s.x1 - t, s.y1 - t, s.y1, s.z0 + t, ZC, MAT.concrete, 0),
      span((s.x0 + s.x1) / 2 - 0.04, (s.x0 + s.x1) / 2 + 0.04, s.y0 + t, s.y1 - t - 0.12, s.z0 + t, ZC, MAT.concrete, 0),
      span(s.x0 + t, s.x1 - t, s.y0 + t, s.y0 + 0.36, s.z0 + t + 0.01, ZC - 0.012, sewMat, 0));
    cap(s.x0, s.x0 + t, s.y0, s.y1, MAT.concreteCut); cap(s.x1 - t, s.x1, s.y0, s.y1, MAT.concreteCut); cap(s.x0 + t, s.x1 - t, s.y0, s.y0 + t, MAT.concreteCut); cap(s.x0 + t, s.x1 - t, s.y1 - t, s.y1, MAT.concreteCut); }
  const ghost = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 2.0), ghostMat); ghost.position.set(-4.4, 0.65, ZC + 0.04 - 1.0); root.add(ghost);

  // ---------- recharge pit: brick walls, stone / pebble / sand layers ----------
  add(span(PT.x0, PT.x0 + 0.1, PT.y0, GY, PT.z0, ZC, MAT.brick, 0), span(PT.x1 - 0.1, PT.x1, PT.y0, GY, PT.z0, ZC, MAT.brick, 0), span(PT.x0 + 0.1, PT.x1 - 0.1, PT.y0, GY, PT.z0, PT.z0 + 0.1, MAT.brick, 0));
  cap(PT.x0, PT.x0 + 0.1, PT.y0, GY, MAT.brickCut); cap(PT.x1 - 0.1, PT.x1, PT.y0, GY, MAT.brickCut);
  add(span(PT.x0 + 0.1, PT.x1 - 0.1, PT.y0, 0.45, PT.z0 + 0.1, ZC - 0.006, stone, 0), span(PT.x0 + 0.1, PT.x1 - 0.1, 0.45, 0.8, PT.z0 + 0.1, ZC - 0.006, pebble, 0),
    span(PT.x0 + 0.1, PT.x1 - 0.1, 0.8, 1.0, PT.z0 + 0.1, ZC - 0.006, sand, 0));

  // ---------- the finished house, cut open at ZC (front wall removed) ----------
  const H = { x0: -3.9, x1: 1.9, z0: -3.4, fy: 1.7, wt: 3.1, ty: 3.24 };
  add(span(H.x0, H.x1, GG, H.fy, H.z0, ZC, MAT.plinthBase, 0.01), span(H.x0 + 0.15, H.x1 - 0.15, H.fy, H.fy + 0.03, H.z0 + 0.15, ZC, MAT.tile, 0));
  add(span(H.x0, H.x1, H.fy, H.wt, H.z0, H.z0 + 0.15, MAT.house, 0), span(H.x0, H.x0 + 0.15, H.fy, H.wt, H.z0 + 0.15, ZC, MAT.house, 0),
    span(H.x1 - 0.15, H.x1, H.fy, H.wt, H.z0 + 0.15, ZC, MAT.house, 0), span(-1.1, -0.98, H.fy + 0.03, H.wt, H.z0 + 0.15, ZC, MAT.house, 0));
  add(span(H.x0 - 0.1, H.x1 + 0.1, H.wt, H.ty, H.z0 - 0.1, ZC, MAT.slab, 0.01), span(H.x0 - 0.1, H.x1 + 0.1, H.ty, H.ty + 0.28, H.z0 - 0.1, H.z0 + 0.02, MAT.parapet, 0.01));
  cap(H.x0, H.x0 + 0.15, H.fy, H.wt, MAT.brickCut); cap(H.x1 - 0.15, H.x1, H.fy, H.wt, MAT.brickCut); cap(-1.1, -0.98, H.fy + 0.03, H.wt, MAT.brickCut);
  cap(H.x0 - 0.1, H.x1 + 0.1, H.wt, H.ty, MAT.slabCut); cap(H.x0, H.x1, GG, H.fy, MAT.concreteCut);
  // terrace tank (RCC box, cut open) on the left of the terrace
  const TK = { x0: -3.2, x1: -1.6, y0: H.ty, y1: H.ty + 0.62, z0: -2.9, t: 0.09 };
  add(span(TK.x0, TK.x0 + TK.t, TK.y0, TK.y1, TK.z0, ZC, MAT.concrete, 0), span(TK.x1 - TK.t, TK.x1, TK.y0, TK.y1, TK.z0, ZC, MAT.concrete, 0),
    span(TK.x0 + TK.t, TK.x1 - TK.t, TK.y0, TK.y1, TK.z0, TK.z0 + TK.t, MAT.concrete, 0), span(TK.x0 + TK.t, TK.x1 - TK.t, TK.y0, TK.y0 + TK.t, TK.z0 + TK.t, ZC, MAT.concrete, 0),
    span(TK.x0, TK.x1, TK.y1, TK.y1 + 0.07, TK.z0, ZC, MAT.concrete, 0));
  cap(TK.x0, TK.x0 + TK.t, TK.y0, TK.y1 + 0.07, MAT.concreteCut); cap(TK.x1 - TK.t, TK.x1, TK.y0, TK.y1 + 0.07, MAT.concreteCut); cap(TK.x0 + TK.t, TK.x1 - TK.t, TK.y0, TK.y0 + TK.t, MAT.concreteCut); cap(TK.x0 + TK.t, TK.x1 - TK.t, TK.y1, TK.y1 + 0.07, MAT.concreteCut);
  const tankWater = new THREE.Mesh(new THREE.BoxGeometry(TK.x1 - TK.x0 - 2 * TK.t - 0.02, 1, ZC - 0.012 - (TK.z0 + TK.t + 0.01)), waterTank);
  tankWater.position.set((TK.x0 + TK.x1) / 2, 0, (TK.z0 + TK.t + 0.01 + ZC - 0.012) / 2); root.add(tankWater);
  const TW0 = TK.y0 + TK.t + 0.005;

  // ---------- pipes (true material colours) ----------
  const YA = V(0, 1, 0);
  const pipe = (pts, r = 0.045, mat = pvc) => { const g = new THREE.Group();
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 14), mat);
      m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(YA, d.normalize()); g.add(m);
      if (i) { const j = new THREE.Mesh(new THREE.SphereGeometry(r * 1.15, 12, 8), mat); j.position.copy(a); g.add(j); } }
    return add(g); };
  const ZP = -1.6, ZD = -1.15, FT = H.fy + 0.9, SPOUT = H.fy + 0.72;               // above-ground pipe depth, tap feed height, spout height
  pipe([V(-10, 1.0, ZC), V(-7.25, 1.0, ZC)], 0.05);                   // supply line into the sump (half in the cut)
  pipe([V(-9.0, 0.06, ZC), V(-9.0, GG + 0.25, ZC)], 0.06, steel); add(block(0.2, 0.06, 0.2, steel, { r: 0.01, at: V(-9.0, GG + 0.28, ZC) }));   // borewell casing
  pipe([V(-5.75, 0.5, ZP), V(-5.75, GG + 0.22, ZP), V(-4.85, GG + 0.22, ZP)], 0.04);   // suction
  pipe([V(-4.35, GG + 0.22, ZP), V(-4.05, GG + 0.22, ZP), V(-4.05, 3.55, ZP), V(-3.2, 3.55, ZP)], 0.04);   // riser to the tank
  add(block(0.6, 0.06, 0.36, steel, { r: 0.01, at: V(-4.6, GG + 0.03, ZP) }));                      // pump (plain, no brand)
  { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.4, 20), steel); m.rotation.z = Math.PI / 2; m.position.set(-4.62, GG + 0.22, ZP); add(m);
    add(block(0.12, 0.2, 0.26, std(PP.steel, 0.6, { metalness: 0.2 }), { r: 0.02, at: V(-4.36, GG + 0.18, ZP) })); }
  pipe([V(-2.0, 3.42, TK.z0), V(-2.0, 3.42, -3.2), V(-2.0, FT, -3.2)], 0.035); pipe([V(-2.6, FT, -3.2), V(0.6, FT, -3.2)], 0.035);   // tank → taps (back wall)
  const TAPX = [-2.6, -0.4, 0.6];
  const taps = TAPX.map((x) => { const g = new THREE.Group(); g.add(block(0.05, FT - SPOUT, 0.05, steel, { r: 0.01, at: V(x, (FT + SPOUT) / 2 + 0.02, -3.2) }), block(0.05, 0.05, 0.16, steel, { r: 0.01, at: V(x, SPOUT + 0.04, -3.12) }));
    add(g); add(block(0.42, 0.1, 0.3, MAT.tile, { r: 0.02, at: V(x, H.fy + 0.4, -3.07) })); return g; });
  const tapMeshes = []; taps.forEach((g) => g.traverse((o) => { if (o.isMesh) tapMeshes.push(o); }));
  const streams = TAPX.map((x) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, SPOUT - (H.fy + 0.45), 0.03), streamMat); m.position.set(x, (SPOUT + H.fy + 0.45) / 2, -3.04); root.add(m); return m; });
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 20), steel)).position.set(0.1, H.fy + 0.036, -1.2);   // floor trap
  pipe([V(0.1, H.fy, ZC), V(0.1, 0.8, ZC), V(SP_.x0, 0.8, ZC)], 0.05);   // drain to the septic tank
  // rainwater: downpipe, filter, to the sump, to the recharge pit
  pipe([V(2.1, H.ty + 0.05, ZD), V(2.1, GG + 0.32, ZD), V(2.37, GG + 0.32, ZD)], 0.045); pipe([V(1.85, H.ty + 0.05, ZD), V(2.1, H.ty + 0.05, ZD)], 0.045);
  add(block(0.42, 0.42, 0.42, std('#8C8F94', 0.7), { r: 0.03, at: V(2.58, GG + 0.21, ZD) }));
  pipe([V(2.58, GG, ZC), V(2.58, 1.15, ZC), V(S.x1, 1.15, ZC)], 0.045); pipe([V(2.58, 1.15, ZC), V(6.8, 1.15, ZC), V(6.8, 1.02, ZC)], 0.045);

  // ---------- TURN: flow lines that draw on along a path (orange = the idea, label blue = calm) ----------
  const flowPoly = (pts, o = {}) => { const g = new THREE.Group(); const mats = []; let tot = 0; const segs = [];
    for (let i = 0; i < pts.length - 1; i++) { const L = pts[i].distanceTo(pts[i + 1]); segs.push([pts[i], pts[i + 1], L, tot]); tot += L; }
    segs.forEach(([a, b, L, s0]) => { const fl = flowLine([a, b], { color: PP.orange, width: o.width || 0.05, dash: 0.16, gap: 0.1, normal: o.normal || V(0, 0, 1), arrows: L > 1.1 ? 1 : 0, opacity: 0.999 });
      const dir = b.clone().sub(a).normalize(); fl.children.forEach((m) => { m.userData.s = (s0 + Math.min(L, Math.max(0, m.position.clone().sub(a).dot(dir)))) / tot; if (!mats.includes(m.material)) mats.push(m.material); }); g.add(fl); });
    g.userData.mats = mats; root.add(g); return g; };
  const setFlow = (g, a, hot, u = 1) => { g.visible = a > 0.003; if (!g.visible) return; g.userData.mats.forEach((m) => { m.opacity = a * (hot ? 1 : 0.6); m.color.set(hot ? PP.orange : PP.label); });
    g.children.forEach((fl) => fl.children.forEach((m) => (m.visible = m.userData.s <= u + 1e-4))); };
  const zf = ZC + 0.07, zp = ZP + 0.07, zw = -3.14;
  const F = {
    supply: flowPoly([V(-10, 1.0, zf), V(-7.3, 1.0, zf)]),
    bore: flowPoly([V(-9.0, 0.1, zf), V(-9.0, 1.0, zf), V(-7.3, 1.0, zf)]),
    riser: flowPoly([V(-5.75, 0.5, zp), V(-5.75, GG + 0.22, zp), V(-4.05, GG + 0.22, zp), V(-4.05, 3.55, zp), V(-3.2, 3.55, zp)]),
    down: flowPoly([V(-2.0, H.wt - 0.04, zw), V(-2.0, FT, zw), V(0.6, FT, zw)]),
    kitchen: flowPoly([V(-2.0, FT, zw), V(-2.6, FT, zw)]),
    drain: flowPoly([V(0.1, H.fy, zf), V(0.1, 0.8, zf), V(SP_.x0, 0.8, zf)]),
    roof: new THREE.Group(), filter: flowPoly([V(2.1, H.ty + 0.05, ZD + 0.07), V(2.1, GG + 0.32, ZD + 0.07), V(2.37, GG + 0.32, ZD + 0.07)]),
    toSump: flowPoly([V(2.58, GG, zf), V(2.58, 1.15, zf), V(S.x1, 1.15, zf)]),
    toPit: flowPoly([V(2.58, 1.15, zf), V(6.8, 1.15, zf), V(6.8, 0.98, zf)]),
    ground: flowPoly([V(6.8, 0.45, zf), V(6.8, 0.04, zf)]),
  };
  root.remove(F.roof); F.roof = flowPoly([V(-1.3, H.ty + 0.012, -2.9), V(0.4, H.ty + 0.012, -2.2), V(1.85, H.ty + 0.012, ZD)], { normal: V(0, 1, 0) });
  F.roof2 = flowPoly([V(-1.3, H.ty + 0.012, -1.15), V(0.5, H.ty + 0.012, -1.4), V(1.85, H.ty + 0.012, ZD + 0.04)], { normal: V(0, 1, 0) });

  // ---------- the drop (one drop, three legs) ----------
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), dropMat); drop.scale.set(1, 1.15, 1); root.add(drop);
  const mkPath = (pts) => { const L = [0]; for (let i = 0; i < pts.length - 1; i++) L.push(L[i] + pts[i].distanceTo(pts[i + 1])); return { pts, L, tot: L[L.length - 1] }; };
  const along = (P, u, out) => { const d = clamp01(u) * P.tot; let i = 0; while (i < P.pts.length - 2 && P.L[i + 1] < d) i++; const k = (d - P.L[i]) / Math.max(1e-6, P.L[i + 1] - P.L[i]); return out.copy(P.pts[i]).lerp(P.pts[i + 1], clamp01(k)); };
  const leg1 = mkPath([V(-10, 1.0, ZC + 0.1), V(-7.3, 1.0, ZC + 0.1), V(-7.0, 0.72, -1.3), V(-5.9, 0.55, -1.5), V(-5.75, 0.5, ZP + 0.1)]);
  const leg2 = mkPath([V(-5.75, 0.5, ZP + 0.1), V(-5.75, GG + 0.22, ZP + 0.1), V(-4.05, GG + 0.22, ZP + 0.1), V(-4.05, 3.55, ZP + 0.1), V(-3.1, 3.55, ZP + 0.1), V(-2.5, 3.45, -2.0)]);
  const leg3 = mkPath([V(-2.5, 3.45, -2.0), V(-2.0, 3.42, -2.8), V(-2.0, 3.42, -3.1), V(-2.0, FT, -3.1), V(0.6, FT, -3.1), V(0.6, SPOUT - 0.02, -3.06), V(0.6, H.fy + 0.48, -3.06)]);

  // rain over the terrace
  const drops = []; { const r = rng(41); for (let i = 0; i < 46; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.34, 0.016), rainMat); d.userData.p = [lerp(-4.3, 2.4, r()), lerp(-3.3, -1.1, r()), r(), 0.8 + r() * 0.5]; root.add(d); drops.push(d); } }

  // ---------- PRINT: the size card on the table (blank fields, no numbers) ----------
  const CW = 6.0, CHh = 2.4, CX = -0.9, CZ = 2.75, ROWS = [0.42, 0.62, 0.82], FX0 = 0.6, FX1 = 0.95;
  const card = printPlane(CW, CHh, (x, w, h) => { const chalk = 'rgba(238,243,250,0.94)', lab = 'rgba(143,179,218,0.92)';
    x.strokeStyle = lab; x.lineWidth = 3; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = chalk; x.font = `600 ${Math.round(h * 0.1)}px Plex`; x.fillText('SIZE THE SUMP AND TANK FOR YOUR HOUSE', w * 0.05, h * 0.2);
    ['YOUR FAMILY', 'HOW OFTEN SUPPLY COMES', 'THE SPACE YOU HAVE'].forEach((s, i) => { x.fillStyle = chalk; x.font = `500 ${Math.round(h * 0.075)}px Plex`; x.fillText(s, w * 0.05, h * (ROWS[i] + 0.025));
      x.strokeStyle = lab; x.lineWidth = 2.5; x.setLineDash([10, 7]); x.strokeRect(w * FX0, h * (ROWS[i] - 0.065), w * (FX1 - FX0), h * 0.12); x.setLineDash([]); });
    x.fillStyle = lab; x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('BLANK FIELDS · NO STANDARD SIZE · ASK YOUR ENGINEER OR PLUMBER', w * 0.05, h * 0.955); }, { px: 160, y: 0.004 });
  card.position.set(CX, 0.004, CZ); card.material.opacity = 0; root.add(card);
  const rowHot = ROWS.map((r) => { const x0 = CX - CW / 2 + CW * FX0, x1 = CX - CW / 2 + CW * FX1, z0 = CZ - CHh / 2 + CHh * (r - 0.065), z1 = z0 + CHh * 0.12, g = new THREE.Group();
    g.add(printLine(x0, z0, x1, z0, 0.04, PP.orange, 0.999, 0.008), printLine(x0, z1, x1, z1, 0.04, PP.orange, 0.999, 0.008), printLine(x0, z0, x0, z1, 0.04, PP.orange, 0.999, 0.008), printLine(x1, z0, x1, z1, 0.04, PP.orange, 0.999, 0.008));
    g.visible = false; root.add(g); return g; });
  const op = (m, a) => { m.visible = a > 0.003; m.material.opacity = a; };

  // ---------- timing ----------
  const T = {
    tap: at('S41_1', 'tap'), out: at('S41_2', 'out'), drop: at('S41_3', 'drop'), two: at('S41_4', 'two'), sump: at('S41_5', 'sump'), tank: at('S41_5', 'tank'),
    supply: at('S41_6', 'supply'), bore: at('S41_6', 'borewell'), fills: at('S41_6', 'fills'), pump: at('S41_7', 'pump'), tankUp: at('S41_7', 'tank'), grav: at('S41_8', 'gravity'), taps: at('S41_8', 'taps'),
    box: at('S41_9', 'concrete'), two2: at('S41_10'), lout: at('S41_11', 'out'), lin: at('S41_11', 'in'), wp: at('S41_12', 'waterproofed'), test: at('S41_12', 'tested'),
    septic: at('S41_13', 'septic'), dist: at('S41_14', 'distance'), raised: at('S41_15', 'raised'), rainw: at('S41_16', 'rainwater'), dust: at('S41_16', 'dust'), animals: at('S41_16', 'animals'),
    open: at('S41_17', 'open'), clean: at('S41_17', 'clean'), big: at('S41_18', 'big'), single: at('S41_19', 'single'), family: at('S41_20', 'family'), supplyW: at('S41_20', 'supply'), space: at('S41_20', 'space'),
    size: at('S41_21', 'size'), copy: at('S41_21', 'copy'), rain: at('S41_22', 'rain'), rwh: at('S41_23', 'harvesting'), differ: at('S41_24', 'differ'), approval: at('S41_25', 'approval'), worth: at('S41_26', 'worth'),
    roof: at('S41_27', 'roof'), filter: at('S41_27', 'filter'), intoSump: at('S41_27', 'sump'), pit: at('S41_27', 'recharge'), ground: at('S41_27', 'ground'),
    last: at('S41_28'), run: at('S41_29', 'run'), pressure: at('S41_29', 'pressure'), fillT: at('S41_30', 'fill'), damp: at('S41_30', 'damp'), stored: at('S41_31'), next: at('S41_32'),
  };
  const tmp = V(0, 0, 0);

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const live = t < to;
    // taps orange on "tap" (the first idea), calm steel after "out"
    { const hot = live && t >= T.tap - 0.1 && t < T.out; tapMeshes.forEach((m) => (m.material = hot ? M.orange : steel)); }
    // water levels (pure functions of t)
    const sl = lerp(lerp(lerp(0.62, 1.0, ease(prog(t, T.fills, 1.4))), 1.22, ease(prog(t, T.test, 1.3))), 1.0, ease(prog(t, T.septic, 1.2)));
    setLevel(sumpWater, W.y0, sl);
    setLevel(tankWater, TW0, lerp(lerp(TW0 + 0.12, TK.y1 - 0.14, ease(prog(t, T.tankUp, 1.4))), TK.y1 - 0.06, ease(prog(t, T.fillT, 1.4))));
    // waterproofing coat grows up the walls
    { const u = ease(prog(t, T.wp, 1.0)); coat.visible = u > 0.002; coat.scale.y = Math.max(0.002, u); coat.position.y = sIn.y0 * (1 - Math.max(0.002, u)); }
    // lid: opens for the test, closes on "septic"; opens again on "open", closes before the card
    { const a = Math.max(ease(prog(t, T.test - 0.6, 0.9)) * (1 - ease(prog(t, T.septic - 0.4, 0.9))), ease(prog(t, T.open, 0.9)) * (1 - ease(prog(t, T.big - 0.2, 0.9))));
      lidPiv.rotation.x = -72 * D2R * a; }
    // raised collar: orange on "raised", calm once the lid opens
    { const hot = live && t >= T.raised && t < T.open + 0.6; collar.forEach((m) => (m.material = hot ? M.orange : collarCalm)); }
    // ghost septic box next to the sump (the mistake)
    { const a = vis(t, T.septic, T.dist + 0.6, 0.35, 0.8); ghostMat.opacity = 0.42 * a; ghost.visible = a > 0.01; }
    // flows
    const F_ = (g, t0, tHot1, t1, dur = 0.9) => setFlow(g, live ? vis(t, t0, t1, 0.2, 0.5) : 0, t >= t0 && t < tHot1, ease(prog(t, t0, dur)));
    F_(F.drain, T.out, T.drop, T.drop + 1.2, 1.0);
    F_(F.supply, T.supply, T.bore, T.box, 0.9); F_(F.bore, T.bore, T.fills, T.box, 0.7);
    F_(F.riser, T.pump, T.grav, T.box, 1.3); F_(F.down, T.grav, T.box - 0.3, T.box, 1.0); F_(F.kitchen, T.grav + 0.6, T.box - 0.3, T.box, 0.4);
    F_(F.roof, T.roof, T.filter, T.stored, 0.8); F_(F.roof2, T.roof + 0.15, T.filter, T.stored, 0.8); F_(F.filter, T.filter - 0.2, T.intoSump, T.stored, 0.8);
    F_(F.toSump, T.intoSump, T.pit, T.stored, 1.0); F_(F.toPit, T.pit, T.last, T.stored, 0.9); F_(F.ground, T.ground, T.last, T.stored, 0.6);
    // the drop: appears on "drop", rides three legs, gone at the sump close-up
    { const a = live ? vis(t, T.drop, T.box, 0.3, 0.4) : 0; drop.visible = a > 0.01;
      if (drop.visible) { if (t < T.pump) along(leg1, ease(prog(t, T.supply, T.fills + 0.5 - T.supply)), tmp); else if (t < T.grav) along(leg2, ease(prog(t, T.pump, T.tankUp + 0.4 - T.pump)), tmp);
        else along(leg3, ease(prog(t, T.grav, T.taps + 0.4 - T.grav)), tmp); drop.position.copy(tmp); const s = Math.max(0.001, easeOut(a)); drop.scale.set(s, s * 1.15, s); } }
    // rain on the terrace (S41_22–27)
    { const ra = live ? vis(t, T.rain, T.last, 0.5, 0.8) : 0; rainMat.opacity = 0.7 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; if (!d.visible) return; const y = 3.0 - ((((t * sp * 2.2 + ph * 3.0) % 3.0) + 3.0) % 3.0); d.position.set(x, H.ty + 0.25 + y, z); }); }
    // streams: every tap runs on "run every tap" (and briefly on "taps" in S41_8 for the last tap only)
    { let a = 0; streams.forEach((m, i) => { const s = live ? Math.max(vis(t, T.run + i * 0.4, T.stored, 0.25, 0.5), i === 2 ? vis(t, T.taps + 0.3, T.box, 0.2, 0.4) : 0) : 0; m.visible = s > 0.01; m.scale.y = Math.max(0.01, s); a = Math.max(a, s); }); streamMat.opacity = 0.85 * a; }
    // PRINT: the size card
    { const a = live ? vis(t, T.big - 0.1, T.rain + 0.4, 0.6, 0.6) : 0; op(card, a * 0.98);
      const rt = [T.family, T.supplyW, T.space, T.size]; rowHot.forEach((g, i) => (g.visible = a > 0.5 && t >= rt[i] - 0.05 && t < rt[i + 1])); }
  }

  // ---------- 2D: callouts on cue ----------
  const P = (x, y, z) => V(X + x, y, z);
  function arrow(p0, p1, color, a, w = 3.5) { if (a <= 0.01) return; const c = env.ctx, q0 = env.proj(p0), q1 = env.proj(p1); const dx = q1[0] - q0[0], dy = q1[1] - q0[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    c.save(); c.globalAlpha *= a; c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(q1[0] - ux * 10, q1[1] - uy * 10); c.stroke();
    c.beginPath(); c.moveTo(q1[0], q1[1]); c.lineTo(q1[0] - ux * 16 - uy * 8, q1[1] - uy * 16 + ux * 8); c.lineTo(q1[0] - ux * 16 + uy * 8, q1[1] - uy * 16 - ux * 8); c.closePath(); c.fill(); c.restore(); }
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, c = env.ctx;
    // S41_1–3: taps, the way out, the drop
    L(P(0.6, SPOUT + 0.05, -3.1), { dx: 90, dy: -140 }, 'EVERY TAP', { side: 1, hot: true }, vis(t, T.tap + 0.15, T.out, 0.25, 0.3));
    L(P(SP_.x0 + 0.9, SP_.y1, ZC), { dx: 60, dy: -150 }, 'SEPTIC TANK', { side: 1, sub: 'USED WATER OUT, SAFELY' }, vis(t, T.out + 0.3, T.drop + 1.0, 0.3, 0.35));
    { const a = vis(t, T.drop, T.two, 0.2, 0.4); if (a > 0) { const q = env.proj(P(-10, 1.0, ZC + 0.1)); env.ring(q, t, T.drop, COL.water, 10, 60); L(q, { dx: 70, dy: -120 }, 'ONE DROP', { side: 1 }, a); } }
    // S41_4–8: two stores, the journey
    L(P(-6.55, GY + 0.2, -2.0), { dx: -40, dy: -170 }, 'SUMP', { side: 1, hot: t < T.tank, sub: 'BELOW THE GROUND' }, vis(t, T.sump + 0.1, T.box, 0.3, 0.35));
    L(P(-2.4, TK.y1 + 0.08, -2.0), { dx: 70, dy: -110 }, 'TANK', { side: 1, hot: t >= T.tank && t < T.supply, sub: 'ON THE TERRACE' }, vis(t, T.tank + 0.1, T.box, 0.3, 0.35));
    L(P(-9.6, 1.0, ZC), { dx: 30, dy: 150 }, 'SUPPLY LINE', { side: 1 }, vis(t, T.supply + 0.2, T.pump, 0.3, 0.35));
    L(P(-9.0, GG + 0.3, ZC), { dx: 60, dy: -110 }, 'OR A BOREWELL', { side: 1 }, vis(t, T.bore + 0.2, T.pump, 0.3, 0.35));
    L(P(-4.6, GG + 0.36, ZP), { dx: -110, dy: -220 }, 'PUMP', { side: -1, hot: t < T.grav, sub: 'LIFTS IT UP' }, vis(t, T.pump + 0.15, T.box, 0.3, 0.35));
    L(P(-0.4, SPOUT + 0.05, -3.1), { dx: 120, dy: -60 }, 'GRAVITY → TAPS', { side: 1 }, vis(t, T.taps - 0.2, T.box, 0.3, 0.35));
    // S41_9–12: the sump in section, leaks (red), coat, water test
    L(P(sIn.x0 + 0.3, S.y0 + 0.1, ZC), { dx: 60, dy: 140 }, 'CONCRETE BOX IN SOIL', { side: 1 }, vis(t, T.box + 0.1, T.lout, 0.3, 0.35));
    { const a = vis(t, T.lout, T.wp, 0.3, 0.4), b = vis(t, T.lin, T.wp, 0.3, 0.4), z = ZC + 0.05;
      [[S.x0, 0.95, -1], [S.x0, 0.6, -1], [S.x1, 0.95, 1], [S.x1, 0.6, 1]].forEach(([x, y, s]) => arrow(P(x - s * 0.05, y, z), P(x + s * 0.6, y, z), COL.red, a));
      arrow(P(-6.4, S.y0, z), P(-6.4, S.y0 - 0.32, z), COL.red, a);
      [[S.x0 - 0.75, 0.78, 1], [S.x1 + 0.75, 0.78, -1]].forEach(([x, y, s]) => arrow(P(x, y, z), P(x + s * 0.62, y, z), COL.red, b));
      L(P(S.x0 - 0.3, 0.95, ZC), { dx: -30, dy: -170 }, 'MUST NOT LEAK OUT', { side: 1, color: COL.red }, a * vis(t, T.lout + 0.2, T.wp, 0.3, 0.4));
      L(P(S.x1 + 0.5, 0.78, ZC), { dx: 80, dy: -150 }, 'DIRTY WATER MUST NOT LEAK IN', { side: 1, color: COL.red }, b * vis(t, T.lin + 0.2, T.wp, 0.3, 0.4)); }
    L(P(sIn.x1 - 0.03, 0.75, ZC), { dx: 120, dy: -120 }, 'WATERPROOFING', { side: 1, sub: 'ASK HOW IT WAS DONE' }, vis(t, T.wp + 0.3, T.test + 0.3, 0.3, 0.3));
    { const a = vis(t, T.test + 0.4, T.septic, 0.3, 0.4); if (a > 0) { const q0 = env.proj(P(W.x0, 1.22, ZC + 0.02)), q1 = env.proj(P(W.x1, 1.22, ZC + 0.02)); const k = ease(prog(t, T.test + 0.4, 0.6));
      c.save(); c.globalAlpha *= a; c.strokeStyle = COL.orange; c.lineWidth = 4; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(lerp(q0[0], q1[0], k), lerp(q0[1], q1[1], k)); c.stroke(); c.restore();
      L(P(W.x0 + 0.2, 1.22, ZC + 0.02), { dx: -20, dy: -150 }, 'TESTED WITH WATER', { side: 1, hot: true, sub: 'BEFORE IT IS CLOSED' }, a);
      const qt = env.proj(P(W.x1 - 0.2, 1.22, ZC)); env.tick(qt[0] + 30, qt[1] - 34, 20, ease(prog(t, T.test + 1.6, 0.5)) * a, COL.teal, 5); } }
    // S41_13–14: septic next to the sump (red) → safe distance (teal)
    { const a = vis(t, T.septic + 0.2, T.dist + 0.4, 0.3, 0.4); if (a > 0) { const q = env.proj(P(-4.4, 0.65, ZC + 0.05)); env.cross(q[0], q[1], 22, a * ease(prog(t, T.septic + 0.3, 0.4)), COL.red, 5);
      L(P(-4.0, 0.95, ZC + 0.05), { dx: 60, dy: -200 }, 'SUMP NEXT TO SEPTIC LINE', { side: 1, color: COL.red }, a); } }
    { const a = vis(t, T.dist, T.raised - 0.2, 0.3, 0.4); if (a > 0) { const y = 0.62, q0 = env.proj(P(S.x1, y, ZC + 0.03)), q1 = env.proj(P(SP_.x0, y, ZC + 0.03)); const k = ease(prog(t, T.dist, 0.9));
      c.save(); c.globalAlpha *= a; c.strokeStyle = COL.teal; c.lineWidth = 3.5; c.beginPath(); c.moveTo(q0[0], q0[1]); c.lineTo(lerp(q0[0], q1[0], k), lerp(q0[1], q1[1], k));
      [q0, q1].forEach((q, i) => { if (i && k < 0.98) return; c.moveTo(q[0], q[1] - 16); c.lineTo(q[0], q[1] + 16); }); c.stroke(); c.restore();
      env.chip('KEEP A SAFE DISTANCE · ASK YOUR ENGINEER', (q0[0] + q1[0]) / 2, Math.min(q0[1], q1[1]) - 40, { kind: 'teal', a: a * ease(prog(t, T.dist + 0.5, 0.4)), align: 'center', size: 20 }); } }
    // S41_15–17: raised collar (orange), kept out, open + clean (teal)
    L(P(MH.x1 + 0.08, GY + CH, MH.z1), { dx: 90, dy: -150 }, 'TIGHT LID, RAISED A LITTLE', { side: 1, hot: true }, vis(t, T.raised + 0.15, T.open + 0.2, 0.3, 0.3));
    { const q = env.proj(P(-6.55, GY + CH, -2.0)); [['rainw', 'RAINWATER'], ['dust', 'DUST'], ['animals', 'SMALL ANIMALS']].forEach(([k, s], i) => {
      env.chip(s, q[0] - 150, q[1] - 250 + i * 46, { a: vis(t, T[k], T.open, 0.3, 0.4), align: 'right', size: 18 }); }); }
    { const a = vis(t, T.clean, T.big - 0.3, 0.3, 0.35); if (a > 0) { const q = env.proj(P(-6.55, GY + 0.9, -2.3)); env.tick(q[0] + 60, q[1] - 10, 20, ease(prog(t, T.clean, 0.5)) * a, COL.teal, 5);
      env.chip('OPEN IT · CLEAN IT', q[0] + 95, q[1] - 10, { kind: 'teal', a, size: 18 }); } }
    // S41_18–21: size card chips
    { const a = vis(t, T.single, T.family, 0.3, 0.4); if (a > 0) { const w = env.chip('ONE STANDARD SIZE', 1180, 250, { kind: 'red', a, size: 20 }); env.cross(1180 + w + 30, 250, 16, a * ease(prog(t, T.single + 0.2, 0.4)), COL.red, 5); } }
    { const a = vis(t, T.copy, T.rain, 0.3, 0.4); if (a > 0) { const w = env.chip("COPY A NEIGHBOUR'S", 1180, 250, { kind: 'red', a, size: 20 }); env.cross(1180 + w + 30, 250, 16, a * ease(prog(t, T.copy + 0.2, 0.4)), COL.red, 5); } }
    env.chip('YOUR ENGINEER OR PLUMBER SIZES THEM', 1180, 306, { kind: 'teal', a: vis(t, T.size, T.rain, 0.3, 0.4), size: 20 });
    // S41_22–27: rainwater harvesting
    env.chip('MANY LOCAL BODIES ASK FOR IT', 1180, 250, { a: vis(t, T.rwh, T.approval, 0.3, 0.4), size: 20 });
    env.chip('RULES AND SIZES DIFFER BY PLACE', 1180, 302, { a: vis(t, T.differ, T.approval, 0.3, 0.4), size: 20 });
    env.chip('CHECK AT PLAN APPROVAL', 1180, 250, { kind: 'teal', a: vis(t, T.approval, T.roof, 0.3, 0.4), size: 20 });
    L(P(0.4, H.ty + 0.02, -2.2), { dx: 60, dy: -150 }, 'ROOF WATER', { side: 1, hot: t < T.filter }, vis(t, T.roof + 0.2, T.last, 0.3, 0.35));
    L(P(2.58, GG + 0.42, ZD), { dx: 70, dy: -120 }, 'FILTER', { side: 1, hot: t >= T.filter && t < T.intoSump }, vis(t, T.filter + 0.1, T.last, 0.3, 0.35));
    L(P(S.x1 + 0.4, 1.15, ZC), { dx: 40, dy: 80 }, 'INTO THE SUMP', { side: 1, hot: t >= T.intoSump && t < T.pit }, vis(t, T.intoSump + 0.2, T.last, 0.3, 0.35));
    L(P(6.8, 0.6, ZC), { dx: -40, dy: -190 }, 'RECHARGE PIT', { side: -1, hot: t >= T.pit, sub: 'FEEDS THE GROUND' }, vis(t, T.pit + 0.2, T.last, 0.3, 0.35));
    // S41_28–30: last check — every tap, then damp below the full tank
    { const a = vis(t, T.run, T.stored + 0.6, 0.3, 0.4); if (a > 0) TAPX.forEach((x, i) => { const q = env.proj(P(x, SPOUT + 0.22, -3.1)); env.tick(q[0], q[1] - 20, 18, ease(prog(t, T.run + i * 0.4 + 0.3, 0.45)) * a, COL.teal, 5); }); }
    env.chip('WATCH THE PRESSURE', 1180, 250, { a: vis(t, T.pressure, T.fillT, 0.3, 0.4), size: 20 });
    { const a = vis(t, T.damp, T.next, 0.3, 0.4); if (a > 0) { const q = env.proj(P(-2.4, H.wt - 0.01, -2.0)); env.ring(q, t, T.damp, COL.teal, 10, 64);
      L(q, { dx: 110, dy: 90 }, 'DAMP PATCHES BELOW THE TANK?', { side: 1, color: COL.teal, sub: 'LOOK AFTER IT IS FULL' }, a); } }
  }

  // ---------- camera ----------
  const k = (t, o) => K(t, N, o);
  return {
    from, to, update, draw,
    verbs: ['TURN', 'CUT', 'PRINT'],
    keys: [
      k(from, { dx: -1.2, fy: 1.6, fz: -1.8, yaw: -22, pitch: 26, dist: 38, tx: 1190, ty: 560 }),
      k(T.tap, { dx: -1.0, fy: 1.7, fz: -1.8, yaw: -22, pitch: 25, dist: 33, tx: 1190, ty: 560 }),
      k(T.drop - 0.3, { dx: -6.8, fy: 1.1, fz: -1.4, yaw: -24, pitch: 22, dist: 20, tx: 1180, ty: 570 }),
      k(at('S41_4'), { dx: -3.8, fy: 1.8, fz: -1.6, yaw: -22, pitch: 23, dist: 27, tx: 1180, ty: 560 }),
      k(T.supply - 0.2, { dx: -7.0, fy: 1.2, fz: -1.4, yaw: -24, pitch: 22, dist: 19, tx: 1180, ty: 580 }),
      k(T.pump - 0.3, { dx: -4.4, fy: 2.0, fz: -1.6, yaw: -22, pitch: 22, dist: 24, tx: 1180, ty: 560 }),
      k(T.grav - 0.2, { dx: -1.6, fy: 2.3, fz: -1.8, yaw: -20, pitch: 22, dist: 21, tx: 1180, ty: 560 }),
      k(at('S41_9'), { dx: -6.4, fy: 0.85, fz: -1.4, yaw: -18, pitch: 20, dist: 15, tx: 1180, ty: 580 }),
      k(T.wp - 0.2, { dx: -6.3, fy: 0.95, fz: -1.4, yaw: -18, pitch: 21, dist: 14, tx: 1180, ty: 580 }),
      k(at('S41_13') - 0.3, { dx: -6.3, fy: 0.95, fz: -1.4, yaw: -18, pitch: 21, dist: 14, tx: 1180, ty: 580 }),   // hold on the tested sump
      k(at('S41_13') + 1.0, { dx: -1.2, fy: 0.8, fz: -1.4, yaw: -14, pitch: 22, dist: 30, tx: 1190, ty: 580 }),
      k(at('S41_15'), { dx: -6.5, fy: 1.5, fz: -1.8, yaw: -22, pitch: 33, dist: 14.5, tx: 1180, ty: 520 }),
      k(T.open + 0.8, { dx: -6.5, fy: 1.5, fz: -1.8, yaw: -22, pitch: 34, dist: 14, tx: 1180, ty: 520 }),
      k(at('S41_18'), { dx: CX, fy: 0.0, fz: CZ - 0.2, yaw: -10, pitch: 57, dist: 16, tx: 1190, ty: 520 }),
      k(at('S41_22') - 0.2, { dx: CX, fy: 0.0, fz: CZ - 0.2, yaw: -10, pitch: 56, dist: 15.5, tx: 1190, ty: 520 }),   // hold through "not to copy a neighbour's"
      k(at('S41_22') + 1.0, { dx: 0.6, fy: 2.0, fz: -1.8, yaw: -18, pitch: 26, dist: 30, tx: 1190, ty: 560 }),
      k(at('S41_26'), { dx: 0.8, fy: 2.0, fz: -1.8, yaw: -18, pitch: 25, dist: 28, tx: 1190, ty: 560 }),
      k(at('S41_27'), { dx: 2.0, fy: 1.6, fz: -1.6, yaw: -16, pitch: 24, dist: 26, tx: 1190, ty: 570 }),
      k(T.last, { dx: -1.0, fy: 2.4, fz: -2.2, yaw: -14, pitch: 18, dist: 17, tx: 1180, ty: 560 }),
      k(T.fillT - 0.2, { dx: -2.0, fy: 3.0, fz: -2.0, yaw: -14, pitch: 18, dist: 15, tx: 1180, ty: 560 }),
      k(T.stored, { dx: -1.2, fy: 1.6, fz: -1.8, yaw: -22, pitch: 27, dist: 38, tx: 1190, ty: 560 }),
      k(Math.max(T.stored + 1.3, tl.end('S41_32')), { dx: -1.0, fy: 1.6, fz: -1.8, yaw: -22, pitch: 27, dist: 37, tx: 1190, ty: 560 }),
    ],
    heads: [
      [from, 'Until water reaches every *tap*.'],
      [at('S41_2'), 'And leaves the house *safely*.'],
      [at('S41_3'), 'Follow one *drop*.'],
      [at('S41_4'), 'Two stores of *water*.', 'A sump below the ground, and a tank on the terrace.'],
      [at('S41_6'), 'Supply fills the *sump*.', 'From the supply line, or a borewell.'],
      [at('S41_7'), 'The pump *lifts* it.'],
      [at('S41_8'), '*Gravity* carries it down.', 'From the terrace tank to the taps.'],
      [at('S41_9'), 'A concrete box in *soil*.', 'That means two things matter.'],
      [at('S41_11'), 'Nothing out, nothing *in*.', 'It must not leak out, and dirty water must not leak in.'],
      [at('S41_12'), 'See it *tested* with water.', 'Ask how it was waterproofed, and watch the test before it is closed.'],
      [at('S41_13'), 'Away from the *septic*.', 'Keep it away from the septic tank or drainage line.'],
      [at('S41_14'), 'Ask for a safe *distance*.', 'Your engineer can tell you the safe distance for your plot.'],
      [at('S41_15'), 'A tight, *raised* lid.', 'It keeps out rainwater, dust and small animals.'],
      [at('S41_17'), 'Can you *open* it?', 'Check you can open it and clean it.'],
      [at('S41_18'), 'How *big* should they be?', 'There is no single answer.'],
      [at('S41_20'), 'Sized for *your* house.', 'Your family, how often supply comes, and the space you have.'],
      [at('S41_22'), 'Now the *rain*.'],
      [at('S41_23'), 'Rainwater *harvesting*.', 'Many local bodies ask for it on new houses. Rules and sizes differ.'],
      [at('S41_25'), 'Check at plan *approval*.', 'See what applies to your plot.'],
      [at('S41_26'), 'Worth doing *anyway*.', 'Even where it is optional.'],
      [at('S41_27'), 'Roof, *filter*, sump or pit.', 'Into the sump, or into a recharge pit that feeds the ground.'],
      [at('S41_28'), 'Last *check*.', 'Run every tap and watch the pressure. Fill the tank, look for damp below it.'],
      [at('S41_31'), 'Water stored, water *tested*.', 'Next: walk the house with a pen and a list.'],
    ],
    figs: [
      [from, 'Station 41 · water: sump, tank, taps · cut-away · not to scale'],
      [at('S41_9'), 'The sump in section · not to scale'],
      [at('S41_18'), 'Size card · blank fields, no standard size'],
      [at('S41_22'), 'Rainwater: roof, filter, sump or recharge pit · not to scale'],
      [at('S41_28'), 'Last check: every tap, then the full tank'],
    ],
    notes: [
      [at('S41_12'), at('S41_13'), '[CONFIRM WATERPROOFING AND TEST METHOD WITH YOUR ENGINEER]'],
      [at('S41_13'), at('S41_15'), '[SAFE DISTANCE FROM SEPTIC / DRAIN · ASK YOUR ENGINEER]'],
      [at('S41_19'), at('S41_22'), '[SUMP AND TANK SIZE · ASK YOUR ENGINEER OR PLUMBER]'],
      [at('S41_23'), at('S41_27'), '[RAINWATER HARVESTING RULES · CHECK WITH YOUR LOCAL BODY / ARCHITECT]'],
    ],
    words: ['tap', 'drop', 'sump', 'tank', 'pump', 'gravity', 'waterproofed', 'tested', 'septic', 'engineer', 'raised', 'plumber', 'rainwater', 'filter', 'recharge', 'pressure', 'damp'],
  };
}
