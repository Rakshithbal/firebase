// S26 · Slab day checks (lead verb HOLD — calm glide over the slab-day model; support SNAP + TURN). Script: scripts/M01/part_6.md § S26.
// Station 26 sits at env.X; everything is built in station-local coordinates on `root`. Part 6 opener: the soil base and the
// six columns are there from t = 0 (the cinematic opener ends on this framing).
// Beats (all on the narrator's word via env.tl):
//   S26_1–4   the biggest day: props + shuttering panels SNAP up under the slab area, the mixer arrives; "hidden for good";
//             orange chip "BEFORE THE POUR"
//   S26_5–13  the steel grid lands on cover blocks; one orange check at a time: number of bars (sweep), size (one bar),
//             spacing (dimension, no digits), extra bars over supports, laps, cover blocks (close, low); teal engineer sign-off
//   S26_14–18 camera drops under the deck: orange deck edge (temporary floor: level · firm · tight), props orange, planks + braces;
//             one prop (no plank) sinks in red and its panel sags; a plank snaps under it (teal) and it comes back
//   S26_19–22 services: light-blue conduits (TURN flow lines) with fan/light boxes (orange), blue pipe sleeves; teal walk-through chips
//   S26_23–26 the pour: concrete spreads across the deck, mixer drum turns; grade / mix chips; test cubes (teal if your engineer asks);
//             orange poker compacts behind the front; red "+ WATER" crossed out
//   S26_27–30 a low-poly rain cloud drifts over; tarp roll "covers ready" (teal); the pour ends, the cloud leaves, calm hold
// After its window the station keeps the finished slab on its props, the mixer and the tarp; labels, chips, poker, cloud are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, flowLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.55, { metalness: 0.35 });
  const redMat = std(PAL.red || COL.red, 0.6), wetMat = std('#8C8780', 0.35), conduitBox = MAT.model;
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#9FAAB8', roughness: 0.95, flatShading: true, transparent: true, opacity: 0 });
  const tarpMat = std('#4E6E8E', 0.7);
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const grow = (o, u, axis = 'y') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(Math.min(1, u))); if (axis === 'y') o.scale.set(1, s, 1); else if (axis === 'x') o.scale.set(s, 1, 1); else if (axis === 'z') o.scale.set(1, 1, s); else o.scale.setScalar(s); };
  const setMat = (o, m) => o.traverse((c) => { if (c.isMesh) c.material = m; });

  // ---------- the frame: soil base, six columns (visible from t = 0) ----------
  const SX0 = -4.1, SX1 = 4.1, SZ0 = -4.1, SZ1 = -0.7, Y1 = 1.9, DT = 0.07;      // slab extents, deck top (= slab underside), deck thickness
  root.add(span(-4.7, 4.7, 0, 0.1, -4.6, -0.45, MAT.soilSide, 0.03));
  const CX = [-3.6, 0, 3.6], CZ = [-3.6, -1.2];
  CX.forEach((x) => CZ.forEach((z) => root.add(span(x - 0.15, x + 0.15, 0.1, Y1, z - 0.15, z + 0.15, MAT.concrete, 0.015))));

  // ---------- props (12) + planks + braces; one front prop sinks (no plank until the fix) ----------
  const PXS = [-2.6, -1.2, 1.2, 2.6], PZS = [-3.0, -2.1, -1.2];
  const props = [], planks = []; let sinkProp = null, sinkPlank = null;
  PZS.forEach((z) => PXS.forEach((x) => { const g = new THREE.Group(); g.position.set(x, 0, z);
    g.add(block(0.08, Y1 - DT - 0.1 - 0.05, 0.08, timberMat, { r: 0.008, at: V(0, 0.1 + (Y1 - DT - 0.15) / 2, 0) }), block(0.26, 0.05, 0.12, timberMat, { r: 0.008, at: V(0, Y1 - DT - 0.025, 0) }));
    root.add(g); props.push(g);
    const pl = block(0.5, 0.035, 0.2, timberMat, { r: 0.006, at: V(x, 0.1 + 0.0175, z) }); root.add(pl);
    if (x === 1.2 && z === -1.2) { sinkProp = g; sinkPlank = pl; } else planks.push(pl); }));
  const braces = [[-2.6, -1.2], [1.2, 2.6]].map(([a, b]) => { const g = new THREE.Group(); const L = Math.hypot(b - a, Y1 - 0.6);
    const m = block(L, 0.04, 0.03, timberMat, { r: 0.005 }); m.rotation.z = Math.atan2(Y1 - 0.6 - 0.2, b - a); m.position.set((a + b) / 2, (0.3 + Y1 - 0.4) / 2, -1.2 + 0.07); g.add(m);
    const m2 = block(L, 0.04, 0.03, timberMat, { r: 0.005 }); m2.rotation.z = -Math.atan2(Y1 - 0.6 - 0.2, b - a); m2.position.set((a + b) / 2, (0.3 + Y1 - 0.4) / 2, -1.2 + 0.1); g.add(m2);
    root.add(g); return g; });

  // ---------- shuttering: 4 × 2 timber deck panels (the front one over the sinking prop can sag) + orange edge ----------
  const XE = [SX0, -2.05, 0, 2.05, SX1], ZE = [SZ0, -2.4, SZ1];
  const panels = []; let sagPanel = null;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const g = new THREE.Group();
    g.add(span(XE[i] + 0.006, XE[i + 1] - 0.006, Y1 - DT, Y1 - 0.004, ZE[j] + 0.006, ZE[j + 1] - 0.006, std(j ? '#A88A68' : '#9E805F', 0.9), 0.01)); root.add(g); panels.push(g);
    if (i === 2 && j === 1) sagPanel = g; }
  const edge = new THREE.Group(); { const y0 = Y1 - DT - 0.01, y1 = Y1 + 0.005, o = 0.03, w = 0.035;
    edge.add(span(SX0 - o - w, SX1 + o + w, y0, y1, SZ1 + o, SZ1 + o + w, M.orange, 0.005), span(SX0 - o - w, SX1 + o + w, y0, y1, SZ0 - o - w, SZ0 - o, M.orange, 0.005),
      span(SX0 - o - w, SX0 - o, y0, y1, SZ0 - o, SZ1 + o, M.orange, 0.005), span(SX1 + o, SX1 + o + w, y0, y1, SZ0 - o, SZ1 + o, M.orange, 0.005)); } root.add(edge);

  // ---------- steel: cover blocks, bottom x-bars, z-bars, laps, extra bars over supports ----------
  const CB = 0.05, YB1 = Y1 + CB + 0.011, YB2 = YB1 + 0.022, BR = 0.022;
  const covers = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const c = block(0.09, CB, 0.09, MAT.concrete, { r: 0.008, at: V(-3.5 + i * 1.4, Y1 + CB / 2, -3.6 + j * 1.25) }); root.add(c); covers.push(c); }
  const zRows = []; for (let z = -3.95; z <= -0.84; z += 0.31) zRows.push(z);
  const xCols = []; for (let x = -3.95; x <= 3.96; x += 0.316) xCols.push(x);
  const barsX = zRows.map((z) => { const b = block(SX1 - SX0 - 0.2, BR, BR, steelMat, { r: 0.004, at: V(0, YB1, z) }); root.add(b); return b; });
  const barsZ = xCols.map((x) => { const b = block(BR, BR, SZ1 - SZ0 - 0.2, steelMat, { r: 0.004, at: V(x, YB2, (SZ0 + SZ1) / 2) }); root.add(b); return b; });
  const laps = [2, 5, 8].map((k) => { const b = block(0.85, BR, BR, steelMat, { r: 0.004, at: V(1.15, YB1, zRows[k] + 0.03) }); root.add(b); return b; });
  const extras = []; CZ.forEach((cz) => { for (let x = -3.8; x <= 3.81; x += 0.632) { const z0 = Math.max(SZ0 + 0.1, cz - 0.55), z1 = Math.min(SZ1 - 0.08, cz + 0.55);
    const b = block(BR, BR, z1 - z0, steelMat, { r: 0.004, at: V(x + 0.158, YB2 + BR + 0.002, (z0 + z1) / 2) }); root.add(b); extras.push(b); } });
  const KS = 12;                                                    // the bar shown for "size"
  const sizeBar = block(0.05, 0.05, SZ1 - SZ0 - 0.2, M.orange, { r: 0.01, at: V(xCols[KS], YB2 + 0.014, (SZ0 + SZ1) / 2) }); root.add(sizeBar);
  const dimG = new THREE.Group(); { const xa = xCols[17], xb = xCols[18], y = YB2 + 0.07, z = SZ1 - 0.05;
    dimG.add(block(xb - xa, 0.018, 0.018, M.orange, { at: V((xa + xb) / 2, y, z) }), block(0.018, 0.1, 0.018, M.orange, { at: V(xa, y - 0.03, z) }), block(0.018, 0.1, 0.018, M.orange, { at: V(xb, y - 0.03, z) })); } root.add(dimG);

  // ---------- services (TURN): light-blue conduit runs to fan / light boxes, blue pipe sleeves ----------
  const yS = YB2 + 0.03, nUp = V(0, 1, 0);
  const runs = [[V(-3.9, yS, -1.0), V(-2.2, yS, -1.05), V(-1.6, yS, -2.2), V(-1.6, yS, -3.0)], [V(-1.6, yS, -2.2), V(0.9, yS, -2.25), V(1.9, yS, -2.4)], [V(0.9, yS, -2.25), V(0.95, yS, -3.3), V(2.6, yS, -3.35)]]
    .map((pts) => { const f = flowLine(pts, { color: PP.label, width: 0.05, dash: 0.14, gap: 0.07, normal: nUp, opacity: 0.999 }); root.add(f); return f; });
  const boxes = [[-1.6, -3.0], [-1.6, -2.2], [1.9, -2.4], [2.6, -3.35]].map(([x, z]) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), conduitBox); b.castShadow = true; b.position.set(x, Y1 + 0.04, z); root.add(b); return b; });
  const sleeves = [[2.9, -1.4], [3.2, -1.4], [-3.0, -3.3]].map(([x, z]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.26, 18), std(PP.water, 0.4)); s.castShadow = true; s.position.set(x, Y1 + 0.13, z); root.add(s); return s; });

  // ---------- the pour: wet concrete spreads from −x, then cures to slab grey ----------
  const slab = span(SX0, SX1, Y1, Y1 + 0.2, SZ0, SZ1, wetMat, 0.02); root.add(slab);
  const poker = new THREE.Group(); poker.add(block(0.05, 0.9, 0.05, M.orange, { r: 0.012, at: V(0, 0.45, 0) }), block(0.05, 0.05, 0.6, M.orange, { r: 0.012, at: V(0, 0.9, 0.3) })); root.add(poker);

  // ---------- mixer (no brand), test cubes, tarp roll, cloud ----------
  const mixer = new THREE.Group(); mixer.position.set(6.4, 0, -2.6); root.add(mixer);
  mixer.add(span(-0.75, 0.75, 0.18, 0.28, -0.4, 0.4, std(PP.concrete, 0.7), 0.02));
  [[-0.55, -0.42], [-0.55, 0.42], [0.55, -0.42], [0.55, 0.42]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 18), std('#3A3F47', 0.9)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.18, z); w.castShadow = true; mixer.add(w); });
  mixer.add(block(0.08, 0.9, 0.08, std(PP.concrete, 0.7), { r: 0.01, at: V(-0.4, 0.7, 0) }), block(0.08, 0.9, 0.08, std(PP.concrete, 0.7), { r: 0.01, at: V(0.4, 0.7, 0) }));
  const drumPivot = new THREE.Group(); drumPivot.position.set(0, 1.25, 0); drumPivot.rotation.z = 0.55; mixer.add(drumPivot);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.55, 1.0, 9, 1), std(PP.model || '#F4EDE2', 0.6, { flatShading: true })); drum.castShadow = true; drumPivot.add(drum);
  const cubes = [0, 1, 2].map((i) => { const c = block(0.18, 0.18, 0.18, MAT.concrete, { r: 0.012, at: V(5.9 + i * 0.3, 0.09, -0.95) }); root.add(c); return c; });
  const tarp = new THREE.Group(); tarp.position.set(-6.1, 0, -1.7); root.add(tarp);
  { const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.5, 18), tarpMat); roll.rotation.x = Math.PI / 2; roll.position.set(0, 0.17, 0); roll.castShadow = true; tarp.add(roll);
    tarp.add(span(0.3, 1.2, 0, 0.06, -0.6, 0.6, tarpMat, 0.02), span(0.34, 1.16, 0.06, 0.11, -0.55, 0.55, tarpMat, 0.02)); }
  const cloud = new THREE.Group(); root.add(cloud);
  [[0, 0, 0, 0.9], [0.9, -0.15, 0.2, 0.7], [-0.85, -0.2, -0.1, 0.65], [0.35, 0.35, -0.2, 0.62], [-0.4, 0.25, 0.25, 0.55]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), cloudMat); m.position.set(x, y, z); cloud.add(m); });

  // ---------- timing ----------
  const tProps = at('S26_2'), tDeck = at('S26_2', 'concrete'), tMixer = at('S26_2', 'mixer');
  const tSteel = at('S26_5', 'steel');
  const tCount = at('S26_7', 'number'), tSize = at('S26_8', 'size'), tSpace = at('S26_9', 'spacing'), tExtra = at('S26_10', 'extra'), tLaps = at('S26_11', 'laps'), tCover = at('S26_12', 'cover'), tSign = at('S26_13', 'sign');
  const tTemp = at('S26_15', 'temporary'), tProp = at('S26_17', 'props'), tPlanks = at('S26_17', 'planks'), tBraced = at('S26_17', 'braced');
  const tSink = at('S26_18', 'sinks'), tSag = at('S26_18', 'sag'), tFix = tl.end('S26_18') - 0.6;
  const tCond = at('S26_20', 'conduits'), tBoxes = at('S26_20', 'boxes'), tSleeve = at('S26_21', 'sleeves'), tWalk = at('S26_22', 'walk');
  const tGrade = at('S26_23', 'grade'), tMix = at('S26_23', 'mix'), tPour0 = at('S26_23', 'concrete'), tPour1 = at('S26_27') - 0.3;
  const tSamples = at('S26_24', 'samples'), tCompact = at('S26_25', 'compacted'), tWater = at('S26_26', 'water');
  const tSky = at('S26_27', 'sky'), tCovers = at('S26_28', 'covers'), tEnds = at('S26_29', 'ends'), tBegin = at('S26_30', 'beginning');
  const pourU = (t) => ease(prog(t, tPour0, tPour1 - tPour0));

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    // props: snap up, orange while "props" is the idea, the front one sinks red (no plank), plank snaps under it, it comes back
    props.forEach((g, i) => { pop(g, tt, tProps + i * 0.06, 0.45, 0.6); setMat(g, t >= tProp && t < tSink ? M.orange : timberMat); });
    planks.forEach((p, i) => pop(p, tt, tPlanks + i * 0.03, 0.35, 0.3));
    braces.forEach((b, i) => pop(b, tt, tBraced + i * 0.15, 0.45, 0.5));
    const sink = ease(prog(t, tSink, 0.8)) * (1 - ease(prog(t, tFix + 0.25, 0.6)));
    if (sinkProp.visible) { sinkProp.position.y = sinkProp.position.y - 0.16 * sink; if (t >= tSink && t < tFix + 0.5) setMat(sinkProp, redMat); }
    pop(sinkPlank, tt, tFix, 0.4, 0.4);
    // deck panels; the one over the sinking prop sags with it
    panels.forEach((g, i) => pop(g, tt, tDeck + i * 0.07, 0.45, 0.8));
    { const s = sink * ease(prog(t, tSink + 0.2, 0.6)); sagPanel.position.y = sagPanel.position.y - 0.22 * s; }
    { const a = vis(t, tTemp, tProp, 0.3, 0.35); edge.visible = on && a > 0.5; }
    // steel lands on "steel"; one orange check at a time
    covers.forEach((c, i) => pop(c, tt, tSteel - 0.3 + i * 0.015, 0.35, 0.3));
    barsX.forEach((b, i) => grow(b, on ? prog(t, tSteel + i * 0.05, 0.6) : 0, 'x'));
    barsZ.forEach((b, i) => { grow(b, on ? prog(t, tSteel + 0.5 + i * 0.03, 0.6) : 0, 'z');
      const sw = t >= tCount && t < at('S26_8') && t >= tCount + i * 0.035 && t < tCount + i * 0.035 + 0.55;      // counting sweep
      const sp = t >= tSpace && t < at('S26_10') && (i === 17 || i === 18);
      b.material = sw || sp ? M.orange : steelMat; });
    { const a = vis(t, tSize, at('S26_9'), 0.25, 0.25); sizeBar.visible = on && a > 0.02; sizeBar.scale.set(Math.max(0.001, a), Math.max(0.001, a), 1); }
    { const a = vis(t, tSpace, at('S26_10'), 0.25, 0.3); dimG.visible = on && a > 0.02; dimG.scale.set(Math.max(0.001, a), 1, 1); dimG.position.x = (1 - Math.max(0.001, a)) * (xCols[17] + xCols[18]) / 2; }
    extras.forEach((b, i) => { pop(b, tt, tExtra + i * 0.025, 0.35, 0.4); b.material = t < at('S26_11') ? M.orange : steelMat; });
    laps.forEach((b, i) => { grow(b, on ? prog(t, tSteel + 0.8 + i * 0.1, 0.5) : 0, 'x'); b.material = t >= tLaps && t < at('S26_12') ? M.orange : steelMat; });
    covers.forEach((c) => { c.material = t >= tCover && t < tSign ? M.orange : MAT.concrete; });
    // services
    runs.forEach((f, i) => { const a = on ? ease(prog(t, tCond + i * 0.3, 0.5)) : 0; f.visible = a > 0.01; f.children.forEach((m) => (m.material.opacity = a)); });
    boxes.forEach((b, i) => { pop(b, tt, tBoxes + i * 0.1, 0.35, 0.4); b.material = t >= tBoxes && t < at('S26_22') ? M.orange : conduitBox; });
    sleeves.forEach((s, i) => pop(s, tt, tSleeve + i * 0.12, 0.4, 0.5));
    // pour
    { const u = on ? pourU(t) : 0; slab.visible = u > 0.002; slab.scale.set(Math.max(0.001, u), 1, 1); slab.position.x = SX0 + (SX1 - SX0) * Math.max(0.001, u) / 2 - (SX0 + SX1) / 2 + (SX0 + SX1) / 2;
      slab.material = t < tEnds + 1.0 ? wetMat : MAT.slab; }
    { const a = vis(t, tCompact - 0.4, tWater, 0.4, 0.4); poker.visible = on && a > 0.02 && t < to; const u = pourU(t); const dip = 0.5 + 0.5 * Math.sin((t - tCompact) * 5.0);
      poker.position.set(SX0 + (SX1 - SX0) * u - 1.1, Y1 - 0.1 + (1 - a) * 0.9 + 0.08 * dip, -2.0); }
    // mixer + drum (turns during the pour), test cubes, tarp, cloud
    pop(mixer, tt, tMixer, 0.6, 0.7); drum.rotation.y = 2.2 * Math.max(0, Math.min(t, tEnds) - tPour0) * (t > tPour0 ? 1 : 0);
    cubes.forEach((c, i) => pop(c, tt, tSamples + i * 0.15, 0.4, 0.5));
    pop(tarp, tt, tCovers, 0.5, 0.6);
    { const a = vis(t, tSky - 0.3, tBegin, 0.9, 1.2); cloud.visible = on && a > 0.01 && t < to; cloudMat.opacity = 0.9 * a;
      cloud.position.set(lerp(-7.5, -1.2, easeOut(prog(t, tSky - 0.3, 2.2))) + 6.0 * ease(prog(t, tEnds, 3.0)), 5.0, -2.4); }
  }

  // ---------- 2D: callouts / chips on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, W = (x, y, z) => V(X + x, y, z);
    // opener
    L(W(-3.6, Y1 - 0.3, -1.05), { dx: -60, dy: -140 }, 'COLUMNS UP', { side: -1, sub: 'STATION 26' }, vis(t, from + 0.6, tProps, 0.4, 0.4));
    L(W(2.0, Y1 - 0.4, -0.9), { dx: 70, dy: -150 }, 'SHUTTERING + PROPS', { side: 1 }, vis(t, tDeck + 0.4, at('S26_3'), 0.3, 0.35));
    L(W(6.4, 1.6, -2.6), { dx: 40, dy: -150 }, 'MIXER OR READY-MIX', { side: 1 }, vis(t, tMixer + 0.4, at('S26_3'), 0.3, 0.35));
    L(W(-1.2, Y1 - 0.5, -1.0), { dx: 60, dy: -200 }, 'UNDERNEATH: HIDDEN FOR GOOD', { side: 1 }, vis(t, at('S26_3', 'hidden'), at('S26_5'), 0.3, 0.35));
    env.chip('BEFORE THE POUR', 1180, 250, { kind: 'orange', a: vis(t, at('S26_4', 'before'), at('S26_5'), 0.3, 0.35), size: 24 });
    env.chip('NOT AFTER', 1180, 310, { kind: 'label', a: vis(t, at('S26_4', 'after'), at('S26_5'), 0.3, 0.35), size: 24 });
    // steel checks: numbered manual callouts, the live one hot (orange)
    L(W(-2.0, YB2 + 0.05, -1.4), { dx: 60, dy: -180 }, 'SLAB + BEAM STEEL', { side: 1, sub: 'AGAINST THE STRUCTURAL DRAWING' }, vis(t, tSteel + 0.6, tCount, 0.4, 0.3));
    const checks = [[tCount, at('S26_8'), 'NUMBER OF BARS', W(-3.0, YB2, -0.85)], [tSize, at('S26_9'), 'BAR SIZE', W(xCols[KS], YB2 + 0.04, -0.85)], [tSpace, at('S26_10'), 'SPACING', W((xCols[17] + xCols[18]) / 2, YB2 + 0.08, -0.75)],
      [tExtra, at('S26_11'), 'EXTRA BARS OVER SUPPORTS', W(-0.84, YB2 + 0.04, -1.2)], [tLaps, at('S26_12'), 'LAPS · WHERE TWO BARS JOIN', W(1.15, YB1, zRows[8])], [tCover, tSign, 'COVER BLOCKS UNDER THE STEEL', W(-0.7, Y1 + 0.03, -1.1)]];
    checks.forEach(([t0, t1, s, p], i) => { const a = vis(t, t0 + 0.1, t1 + 0.15, 0.25, 0.25); if (a <= 0) return; L(p, { dx: 70, dy: -150 - (i % 3) * 22 }, s, { side: 1, num: i + 1, hot: true }, a); });
    { const a = vis(t, tSign, at('S26_14'), 0.3, 0.35); if (a > 0) { const q = env.proj(W(0, YB2 + 0.1, -2.4)); env.ring(q, t, tSign, COL.teal, 12, 90); env.tick(q[0], q[1], 24, ease(prog(t, tSign, 0.45)) * a, COL.teal, 5);
      L(q, { dx: 90, dy: -110 }, 'ENGINEER SIGN-OFF', { side: 1, color: COL.teal, sub: 'BEFORE THE CONCRETE IS ORDERED' }, a * ease(prog(t, tSign + 0.3, 0.3))); } }
    // shuttering + props (under the deck)
    { const a = vis(t, tTemp + 0.3, tProp, 0.3, 0.35); L(W(-2.8, Y1 - 0.04, -0.68), { dx: 60, dy: -130 }, 'TEMPORARY FLOOR', { side: 1, sub: 'HOLDS THE WET CONCRETE' }, a);
      ['LEVEL', 'FIRM', 'TIGHT · NO GAPS'].forEach((s, i) => env.chip(s, 1180 + [0, 140, 270][i], 250, { a: vis(t, at('S26_16', ['level', 'firm', 'tight'][i]), tProp, 0.3, 0.35), size: 24 })); }
    { const a = vis(t, tProp + 0.2, tSink, 0.3, 0.3); L(W(-1.2, 1.0, -1.2), { dx: 60, dy: -130 }, 'PROPS', { side: 1, sub: 'FIRM GROUND OR PLANKS · STRAIGHT · BRACED' }, a); }
    { const a = vis(t, tSink + 0.2, tFix + 0.2, 0.3, 0.3); if (a > 0) { L(W(1.2, 0.5, -1.2), { dx: 90, dy: -60 }, 'PROP SINKS', { side: 1, color: COL.red }, a);
      L(W(1.0, Y1 - DT - 0.15, -0.75), { dx: 110, dy: -120 }, 'SAG IN YOUR CEILING', { side: 1, color: COL.red }, a * ease(prog(t, tSag, 0.3))); } }
    { const a = vis(t, tFix + 0.2, at('S26_19') + 0.4, 0.3, 0.35); L(W(1.2, 0.14, -1.1), { dx: 100, dy: -90 }, 'PLANK UNDER IT', { side: 1, color: COL.teal, sub: 'STANDS FIRM AGAIN' }, a); }
    // services
    L(W(-2.2, yS, -1.05), { dx: -60, dy: -140 }, 'CONDUITS', { side: -1 }, vis(t, tCond + 0.3, tGrade, 0.3, 0.35));
    L(W(1.9, Y1 + 0.08, -2.4), { dx: 80, dy: -150 }, 'BOXES · LIGHTS + FANS', { side: 1 }, vis(t, tBoxes + 0.3, tGrade, 0.3, 0.35));
    L(W(3.05, Y1 + 0.26, -1.4), { dx: 90, dy: -90 }, 'PIPE SLEEVES', { side: 1 }, vis(t, tSleeve + 0.3, tGrade, 0.3, 0.35));
    { const a = vis(t, tWalk, tGrade, 0.3, 0.35); env.chip('WALK IT WITH YOUR ELECTRICIAN', 1180, 250, { kind: 'teal', a, size: 24 }); env.chip('AND YOUR PLUMBER · THE DAY BEFORE', 1180, 306, { kind: 'teal', a: a * ease(prog(t, at('S26_22', 'plumber'), 0.35)), size: 24 }); }
    // the pour
    env.chip('GRADE → FROM THE DRAWING', 1180, 250, { kind: 'label', a: vis(t, tGrade, at('S26_24'), 0.3, 0.35), size: 24 });
    env.chip('HOW IS THE MIX CONTROLLED?', 1180, 306, { kind: 'label', a: vis(t, tMix, at('S26_24'), 0.3, 0.35), size: 24 });
    L(W(6.2, 0.2, -0.95), { dx: 60, dy: -130 }, 'TEST SAMPLES', { side: 1, color: COL.teal, sub: 'IF YOUR ENGINEER WANTS THEM' }, vis(t, tSamples + 0.3, at('S26_25'), 0.3, 0.35));
    { const a = vis(t, tCompact + 0.2, tWater, 0.3, 0.3); if (a > 0) L(poker.position.clone().add(V(X, 0.6, 0)), { dx: -60, dy: -120 }, 'COMPACT PROPERLY', { side: -1, sub: 'NO HOLLOW POCKETS INSIDE' }, a); }
    { const a = vis(t, tWater - 0.2, at('S26_27'), 0.3, 0.35); if (a > 0) { const w = env.chip('+ EXTRA WATER', 1180, 250, { kind: 'red', a, size: 24 }); env.cross(1180 + w / 2, 250, 22, a * ease(prog(t, tWater + 0.35, 0.3)), COL.red, 5);
      env.chip('NOT TO MAKE IT FLOW', 1180, 310, { kind: 'red', a: a * ease(prog(t, at('S26_26', 'flow'), 0.3)), size: 24 }); } }
    // sky + covers
    L(W(-1.2, 4.4, -2.4), { dx: -60, dy: -40 }, 'WATCH THE SKY', { side: -1 }, vis(t, tSky + 0.5, tEnds, 0.3, 0.4));
    L(W(-6.1, 0.35, -1.7), { dx: -50, dy: -130 }, 'COVERS READY', { side: -1, color: COL.teal }, vis(t, tCovers + 0.3, tEnds + 0.4, 0.3, 0.4));
    L(W(-1.0, Y1 + 0.2, -0.75), { dx: 70, dy: -150 }, 'POUR DONE BY EVENING', { side: 1 }, vis(t, tEnds + 0.4, to - 0.2, 0.4, 0.4));
  }

  const k = (t, o) => K(t, N, Object.assign({ tx: 1180, ty: 590 }, o));
  return {
    from, to, update, draw,
    verbs: ['HOLD', 'SNAP', 'TURN'],
    keys: [
      k(from, { dx: 1.0, fy: 1.0, fz: -2.0, yaw: -26, pitch: 27, dist: 31 }),
      k(at('S26_2', 'mixer'), { dx: 1.4, fy: 1.0, fz: -2.0, yaw: -26, pitch: 27, dist: 30 }),
      k(at('S26_3'), { dx: 0.4, fy: 1.2, fz: -2.2, yaw: -26, pitch: 25, dist: 25 }),
      k(at('S26_4') + 0.8, { dx: 0.3, fy: 1.2, fz: -2.2, yaw: -26, pitch: 25, dist: 24 }),
      k(tSteel, { dx: -0.4, fy: Y1, fz: -2.4, yaw: -22, pitch: 44, dist: 20.5, tx: 1230, ty: 570 }),
      k(tCount, { dx: -0.2, fy: Y1, fz: -2.3, yaw: -22, pitch: 43, dist: 19.5, tx: 1230, ty: 575 }),
      k(tLaps - 0.2, { dx: 0.4, fy: Y1, fz: -2.2, yaw: -22, pitch: 42, dist: 18.5, tx: 1230, ty: 575 }),
      k(tCover - 0.3, { dx: 0.6, fy: Y1, fz: -1.2, yaw: -20, pitch: 22, dist: 14.5, tx: 1260, ty: 560 }),
      k(tSign, { dx: 0.0, fy: Y1, fz: -2.3, yaw: -23, pitch: 36, dist: 19 }),
      k(at('S26_14'), { dx: 0.4, fy: 1.0, fz: -1.8, yaw: -22, pitch: 3, dist: 18.5, tx: 1300, ty: 590 }),
      k(at('S26_16') + 1.2, { dx: 0.5, fy: 1.0, fz: -1.8, yaw: -22, pitch: 3, dist: 17.5, tx: 1300, ty: 590 }),
      k(tProp, { dx: 0.6, fy: 0.9, fz: -1.8, yaw: -23, pitch: 4, dist: 16.5, tx: 1300, ty: 595 }),
      k(tSink - 0.3, { dx: 1.2, fy: 1.0, fz: -1.4, yaw: -20, pitch: 6, dist: 14, tx: 1320, ty: 600 }),
      k(tFix + 0.4, { dx: 1.2, fy: 1.0, fz: -1.4, yaw: -20, pitch: 6, dist: 14, tx: 1320, ty: 600 }),
      k(at('S26_19'), { dx: 0.0, fy: Y1, fz: -2.4, yaw: -22, pitch: 46, dist: 20, tx: 1220, ty: 580 }),
      k(at('S26_22') + 0.4, { dx: 0.3, fy: Y1, fz: -2.4, yaw: -22, pitch: 45, dist: 19.5, tx: 1220, ty: 580 }),
      k(at('S26_23'), { dx: 1.8, fy: 1.1, fz: -2.0, yaw: -25, pitch: 30, dist: 26 }),
      k(tSamples - 0.3, { dx: 2.6, fy: 1.0, fz: -1.8, yaw: -25, pitch: 29, dist: 24 }),
      k(tCompact - 0.4, { dx: -0.6, fy: Y1, fz: -2.2, yaw: -23, pitch: 33, dist: 20, tx: 1240, ty: 570 }),
      k(tWater + 0.6, { dx: -0.3, fy: Y1, fz: -2.2, yaw: -23, pitch: 32, dist: 19.5, tx: 1240, ty: 570 }),
      k(at('S26_27'), { dx: -1.4, fy: 2.0, fz: -2.2, yaw: -24, pitch: 21, dist: 29, ty: 620 }),
      k(tEnds, { dx: 0.6, fy: 1.1, fz: -2.0, yaw: -26, pitch: 27, dist: 30 }),
      k(Math.max(tEnds + 1.4, tl.end('S26_30') + 0.3), { dx: 0.8, fy: 1.1, fz: -2.0, yaw: -26, pitch: 26.5, dist: 29 }),
    ],
    heads: [
      [from, 'Slab day: the *biggest* day.', 'Many workers, a mixer or a ready-mix truck, a lot of concrete, a few hours.'],
      [at('S26_3'), 'Check *before* the pour.', 'Once it is poured, everything underneath is hidden for good.'],
      [at('S26_5'), 'Start with the *steel*.', 'Your engineer checks slab and beam steel against the structural drawing.'],
      [tCount, 'What to *check* on steel.', 'Number of bars, size, spacing, extra bars over supports, laps.'],
      [at('S26_12'), '*Cover* blocks underneath.', 'So the steel never sits directly on the shuttering.'],
      [at('S26_13'), 'Engineer signs off *first*.', 'Before the concrete is ordered.'],
      [at('S26_14'), 'Shuttering and *props*.', 'A temporary floor: level, firm and tight, no gaps for slurry.'],
      [at('S26_17'), 'Firm, straight, *braced*.', 'Props stand on firm ground or on planks.'],
      [at('S26_18'), 'A sinking prop *sags*.', 'It can leave a sag in your ceiling.'],
      [at('S26_19'), 'Services go in *now*.', 'Conduits and boxes for lights and fans, sleeves for pipes.'],
      [at('S26_22'), 'Walk it the day *before*.', 'With your electrician and your plumber.'],
      [at('S26_23'), 'On the day: the *mix*.', 'Which grade the drawing calls for, and how the mix is controlled.'],
      [at('S26_24'), 'Test *samples*, if asked.', 'If your engineer wants them taken, make sure it happens.'],
      [at('S26_25'), 'Compact it *properly*.', 'No hollow pockets left inside.'],
      [at('S26_26'), 'No extra *water*.', 'Not even to make it flow easier.'],
      [at('S26_27'), 'Watch the *sky*.', 'Keep covers ready in case it rains.'],
      [at('S26_29'), 'The *real* work begins.', 'The pour ends by evening.'],
    ],
    figs: [
      [from, 'Station 26 · slab day: columns, shuttering, props · not to scale'],
      [at('S26_5'), 'Slab steel on cover blocks · sample layout, no sizes · not to scale'],
      [at('S26_14'), 'Under the slab: shuttering and props · not to scale'],
      [at('S26_19'), 'Services cast into the slab · not to scale'],
      [at('S26_23'), 'The pour · not to scale'],
      [at('S26_27'), 'Slab day ends · not to scale'],
    ],
    notes: [
      [at('S26_6') + 0.5, at('S26_14'), '[CONFIRM STEEL CHECKS WITH YOUR ENGINEER]'],
      [tGrade, at('S26_27'), '[GRADE, TEST SAMPLES, COMPACTION, WATER: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['slab', 'before', 'steel', 'engineer', 'cover', 'shuttering', 'props', 'sag', 'services', 'sleeves', 'grade', 'samples', 'compacted', 'water', 'covers'],
  };
}
