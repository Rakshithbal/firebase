// S45 · The ten rules (full recap) — THE FINALE of M01 (lead verb STACK, support SNAP + HOLD).
// Script: scripts/M01/part_9.md § S45. Station 45 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (all on the narrator's word via env.tl):
//   S45_1    the empty plot: four timber pegs and a string line on the table
//   S45_2    a ghost outline of the finished house appears over the plot, and a set of keys (orange) lands on the step
//   S45_3    "ten rules": the keys lift away, a printed index row 01 … 10 appears in front of the track
//   S45_4–37 ten blocks, one per rule, STACK up on the rule's spoken words into the finished house (each SNAPs with a short settle):
//            1 papers base sheet (sample) · 2 soil + grass (land) · 3 three footings, one per job (architect, engineer, contractor) ·
//            4 plinth (foundation after approval) · 5 brick walls (the whole house) · 6 lintel / ring band (stages in writing) ·
//            7 roof slab (structure) · 8 plaster skin, wet → dry (time) · 9 downpipe + terrace waterproofing (pipes before beauty) ·
//            10 parapet, door, the keys back on the step, one paper file kept beside the house
//            The active rule = the one orange idea: its index number + a hot numbered callout; the old one turns calm chalk.
//   S45_38–43 "Ten rules. One house." all ten numbers lit chalk; the three closing lines arrive one by one as teal chips
//   S45_40–45 wide pull-back along the whole Build Line from station 45 back toward 01 (dolly back + rise, no orbit)
//   S45_45   teal card: CONFIRM WITH YOUR ENGINEER AND YOUR ADVOCATE · S45_46–47 hold wide; the framework draws the BNB end card.
// After its window the station keeps the finished house (the line remembers); index row, chips and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, wallWithOpenings, printPlane, printText, printLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), pipeMat = std('#E6E1D8', 0.6), paperMat = std('#F3EFE6', 0.9);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, u), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };

  // ---------- timing ----------
  const RULE = ['S45_4', 'S45_7', 'S45_10', 'S45_14', 'S45_17', 'S45_20', 'S45_23', 'S45_27', 'S45_32', 'S45_35'];   // "Rule one." … "Rule ten."
  const tR = RULE.map((id) => at(id));
  const tEnd = (i) => (i < 9 ? tR[i + 1] : at('S45_38'));
  const tB = [at('S45_5', 'papers'), at('S45_8', 'land'), at('S45_11', 'team'), at('S45_15', 'foundation'), at('S45_18', 'budget'),
    at('S45_21', 'write'), at('S45_24', 'structure'), at('S45_28', 'time'), at('S45_33', 'pipes'), at('S45_36', 'walk')];
  const tFoot = [at('S45_12', 'architect'), at('S45_12', 'engineer'), at('S45_12', 'contractor')];
  const tDry = at('S45_30', 'dry'), tWP = at('S45_33', 'waterproofing'), tKeys = at('S45_36', 'keep'), tFile = at('S45_37', 'file');
  const tTen = at('S45_38'), tPull = at('S45_40'), tConfirm = at('S45_45', 'confirm');
  const t3 = [at('S45_41'), at('S45_42'), at('S45_43')];

  // ---------- the house, stacked in ten layers (hs local: x along the line, z toward camera) ----------
  const HX = 0.6, HZ = -2.3;
  const hs = new THREE.Group(); hs.position.set(HX, 0, HZ); root.add(hs);
  // the plot: pegs + string (there from `from`)
  const plot = new THREE.Group(); hs.add(plot);
  const PC = [[-2.25, -1.6], [2.25, -1.6], [2.25, 1.6], [-2.25, 1.6]];
  PC.forEach(([x, z]) => plot.add(block(0.08, 0.5, 0.08, timberMat, { r: 0.01, at: V(x, 0.25, z) })));
  for (let i = 0; i < 4; i++) { const [a, b] = PC[i], [c, d] = PC[(i + 1) % 4]; const l = Math.hypot(c - a, d - b);
    const m = new THREE.Mesh(new THREE.BoxGeometry(l, 0.014, 0.014), std(PP.mortar, 0.9)); m.position.set((a + c) / 2, 0.44, (b + d) / 2); m.rotation.y = -Math.atan2(d - b, c - a); plot.add(m); }

  const L = [];   // the ten rule blocks (groups), each snaps in on its word
  const mk = () => { const g = new THREE.Group(); hs.add(g); L.push(g); return g; };
  // 1 papers: a cream base sheet with blank sample lines on its rim
  { const g = mk(); g.add(span(-2.4, 2.4, 0, 0.06, -1.75, 1.75, paperMat, 0.01));
    const pr = printPlane(4.7, 3.4, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { x.fillStyle = ink(0.16); x.fillRect(w * 0.035, h * (0.03 + i * 0.037), w * (0.93 - (i % 4) * 0.05), h * 0.008); }
      x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.03)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.05, h * 0.975); }, { px: 120, y: 0.004 });
    pr.position.set(0, 0.064, 0); g.add(pr); }
  // 2 land: soil block + grass top
  { const g = mk(); g.add(span(-2.1, 2.1, 0.06, 0.4, -1.6, 1.6, MAT.soilSide, 0.03), span(-2.04, 2.04, 0.4, 0.44, -1.54, 1.54, MAT.grass, 0.015)); }
  // 3 team: three footing strips, one per job
  const foot = [-1.2, 0, 1.2].map((x) => { const f = span(x - 0.38, x + 0.38, 0.44, 0.62, -1.1, 1.1, MAT.concrete, 0.02); return f; });
  { const g = mk(); foot.forEach((f) => g.add(f)); }
  // 4 foundation: plinth
  { const g = mk(); g.add(span(-1.75, 1.75, 0.62, 0.92, -1.35, 1.35, MAT.plinthBase, 0.02)); }
  // 5 walls (brick) with openings
  const HW = 3.2, HD = 2.5, WH = 1.2, Y0 = 0.92, Y1 = Y0 + WH;
  const OPEN = { front: [{ x0: -0.3, x1: 0.3, y0: 0, y1: 0.95 }, { x0: -1.25, x1: -0.7, y0: 0.42, y1: 0.9 }, { x0: 0.7, x1: 1.25, y0: 0.42, y1: 0.9 }],
    left: [{ x0: -0.3, x1: 0.3, y0: 0.42, y1: 0.9 }], right: [{ x0: -0.3, x1: 0.3, y0: 0.42, y1: 0.9 }], back: [{ x0: -0.4, x1: 0.4, y0: 0.42, y1: 0.9 }] };
  const ring = (w, d, h, t, mat, open = {}, coreMat = null) => { const g = new THREE.Group();
    const f = wallWithOpenings(w, h, t, open.front || [], mat); f.position.z = d / 2 - t / 2; g.add(f);
    const b = wallWithOpenings(w, h, t, open.back || [], mat); b.position.z = -d / 2 + t / 2; b.rotation.y = Math.PI; g.add(b);
    const l = wallWithOpenings(d - 2 * t, h, t, open.left || [], mat); l.position.x = -w / 2 + t / 2; l.rotation.y = -Math.PI / 2; g.add(l);
    const r = wallWithOpenings(d - 2 * t, h, t, open.right || [], mat); r.position.x = w / 2 - t / 2; r.rotation.y = Math.PI / 2; g.add(r);
    if (coreMat) g.add(block(w - 2 * t - 0.02, h - 0.02, d - 2 * t - 0.02, coreMat, { r: 0.01, at: V(0, h / 2, 0) })); return g; };
  { const g = mk(); const w = ring(HW, HD, WH, 0.12, MAT.brick, OPEN, M.core); w.position.y = Y0; g.add(w); }
  // 6 written stages: lintel / ring band on the walls
  { const g = mk(); const r = ring(HW, HD, 0.12, 0.12, MAT.lintel); r.position.y = Y1; g.add(r); }
  // 7 structure: roof slab
  const YS = Y1 + 0.12;
  { const g = mk(); g.add(span(-1.85, 1.85, YS, YS + 0.16, -1.45, 1.45, MAT.slab, 0.02)); }
  // 8 time: plaster skin just outside the brick (gap 0.03), wet mortar → dry house colour
  const skinMeshes = [];
  { const g = mk(); const s = ring(HW + 0.06, HD + 0.06, WH + 0.1, 0.02, MAT.mortar, OPEN); s.position.y = Y0; g.add(s); s.traverse((o) => { if (o.isMesh) skinMeshes.push(o); }); }
  // 9 pipes + waterproofing: a rainwater downpipe on the left wall (faces the camera), screed on the terrace
  const YT = YS + 0.16;
  const screed = span(-1.8, 1.8, YT, YT + 0.03, -1.4, 1.4, MAT.screed, 0.01);
  const dpipe = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, YT - 0.44, 16), pipeMat); c.position.set(-1.72, (YT + 0.44) / 2, 0.85); c.castShadow = true; dpipe.add(c);
    dpipe.add(block(0.16, 0.04, 0.1, pipeMat, { r: 0.01, at: V(-1.72, 0.46, 0.92) })); }
  { const g = mk(); g.add(dpipe, screed); }
  // 10 walk + keep: parapet, door, step; keys + file handled separately
  const YP = YT + 0.03;
  const parapet = ring(3.7, 2.9, 0.3, 0.1, MAT.parapet); parapet.position.y = YP;
  const door = span(-0.28, 0.28, Y0, Y0 + 0.93, HD / 2 + 0.06, HD / 2 + 0.09, timberMat, 0.01);
  const step = span(-0.42, 0.42, 0.44, 0.62, 1.36, 1.6, MAT.concrete, 0.02);
  { const g = mk(); g.add(parapet, door, step); }

  // the keys (orange while they are the idea, brass after)
  const key = new THREE.Group(); { const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 10, 28), M.orange); bow.rotation.x = Math.PI / 2; bow.position.x = -0.16; key.add(bow);
    key.add(block(0.26, 0.035, 0.04, M.orange, { r: 0.008, at: V(0.04, 0, 0) }), block(0.03, 0.035, 0.07, M.orange, { r: 0.006, at: V(0.12, 0, 0.04) }), block(0.03, 0.035, 0.05, M.orange, { r: 0.006, at: V(0.06, 0, 0.035) }));
    key.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
  const keyMeshes = []; key.traverse((o) => { if (o.isMesh) keyMeshes.push(o); }); const keyCalm = std('#D8C9A4', 0.45, { metalness: 0.4 });
  key.position.set(0.05, 0.64, 1.48); key.rotation.y = 0.5; hs.add(key);
  // one paper file kept beside the house (rule 10)
  const file = [0, 1, 2].map((i) => { const b = block(0.62, 0.03, 0.82, paperMat, { r: 0.006, at: V(3.0, 0.016 + i * 0.034, 0.7) }); b.rotation.y = (i - 1) * 0.1; hs.add(b); return b; });

  // ghost outline of the finished house (edges only, never coplanar with a face: boxes 0.04 larger)
  const ghostMat = new THREE.LineBasicMaterial({ color: PP.label, transparent: true, opacity: 0 });
  const ghost = new THREE.Group(); hs.add(ghost);
  [[4.8, 0.06, 3.5, 0.03], [3.5, 0.3, 2.7, 0.77], [HW + 0.06, WH, HD + 0.06, Y0 + WH / 2], [3.7, 0.16, 2.9, YS + 0.08], [3.7, 0.3, 2.9, YP + 0.15]].forEach(([w, h, d, y]) => {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.04, h + 0.04, d + 0.04)), ghostMat); e.position.y = y; ghost.add(e); });

  // printed index row 01 … 10 in front of the track (chalk; the active number gets an orange copy on top)
  const ZI = 1.25, XI = (i) => -2.1 + i * 0.82;
  const idx = [...Array(10)].map((_, i) => { const s = String(i + 1).padStart(2, '0');
    const g = new THREE.Group(); root.add(g);
    const c = printText(s, { size: 0.34, weight: 600, spacing: 0.06, color: PAL.ink }); c.position.set(XI(i), 0.005, ZI); g.add(c);
    const o = printText(s, { size: 0.34, weight: 600, spacing: 0.06, color: PP.orange }); o.position.set(XI(i), 0.0058, ZI); g.add(o);
    const u = printLine(XI(i) - 0.26, ZI + 0.34, XI(i) + 0.26, ZI + 0.34, 0.05, PP.orange, 0.999, 0.006); g.add(u);
    return { g, c, o, u }; });
  const idxHead = printText('THE TEN RULES', { size: 0.2, weight: 500, spacing: 0.18, align: 'left', color: PP.label }); idxHead.position.set(XI(0) - 0.35 + idxHead.userData.w / 2, 0.005, ZI - 0.45); root.add(idxHead);

  const LABEL = ['PAPERS BEFORE PAYMENT', 'KNOW YOUR LAND', 'DESIGN WITH A TEAM', 'APPROVAL FIRST', 'BUDGET HONESTLY', 'WRITE IT DOWN',
    'CHECK THE STRUCTURE', 'GIVE IT TIME', 'PIPES BEFORE BEAUTY', 'WALK BEFORE YOU PAY'];
  const SUB = ['TITLE · KHATA · ENCUMBRANCE', 'LAND USE · SOIL TEST · SURVEY', 'ARCHITECT · ENGINEER · CONTRACTOR', 'THEN THE FOUNDATION', 'WHOLE HOUSE + A BUFFER',
    'SCOPE · MATERIALS · STAGES', 'STEEL · CONCRETE · COVER', 'CURE · LET IT DRY', 'WIRES · PLUMBING · WATERPROOFING', 'SNAG LIST · ONE FILE'];
  const ANCH = [[2.4, 0.06, 1.2], [2.1, 0.3, 1.0], [1.58, 0.55, 1.1], [1.75, 0.8, 1.0], [1.66, 1.5, 1.0], [1.66, Y1 + 0.06, 1.0], [1.85, YS + 0.1, 1.0], [1.66, 1.2, 1.28], [1.72, YT + 0.02, 1.2], [1.85, YP + 0.25, 1.2]];

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    root.visible = on;
    if (!on) return;
    plot.visible = true;
    // the ten blocks
    L.forEach((g, i) => { if (i === 2) { g.visible = t >= tB[2] - 0.05; foot.forEach((f, k) => pop(f, tt, Math.min(tB[2] + k * 0.25, tFoot[k]), 0.5, 0.9)); return; }
      if (i === 8) { g.visible = t >= tB[8] - 0.05; { const u = prog(tt, tB[8], 0.6); dpipe.visible = u > 0; dpipe.scale.set(1, Math.max(0.001, easeOut(u)), 1); dpipe.position.y = 0.44 * (1 - Math.max(0.001, easeOut(u))); } pop(screed, tt, tWP, 0.5, 0.7); return; }
      if (i === 9) { g.visible = t >= tB[9] - 0.05; pop(parapet, tt, tB[9], 0.55, 1.0); pop(door, tt, tB[9] + 0.35, 0.45, 0.4); pop(step, tt, tB[9] + 0.2, 0.45, 0.6); return; }
      if (i === 7) { const u = prog(tt, tB[7], 0.9); g.visible = u > 0; g.scale.set(1, Math.max(0.001, ease(u)), 1); g.position.y = Y0 * (1 - Math.max(0.001, ease(u))); return; }
      pop(g, tt, tB[i], 0.55, i === 0 ? 0.5 : 1.1); });
    // plaster: wet mortar until "dry", then the dry house colour
    { const m = t < tDry ? MAT.mortar : MAT.house; skinMeshes.forEach((o) => (o.material = m)); }
    // ghost outline: in on "house", fades as the blocks fill it
    ghostMat.opacity = 0.55 * vis(t, at('S45_2', 'house'), tB[6], 0.6, 1.2) * (1 - 0.6 * ease(prog(t, tB[1], 6)));
    ghost.visible = ghostMat.opacity > 0.01;
    // keys: land on "keys" (S45_2), lift away on "ten rules" (S45_3), land again on rule 10 "keep", go brass on "Ten rules."
    { const k1 = at('S45_2', 'keys'), away = at('S45_3', 'ten'); const a1 = ease(prog(t, k1, 0.5)) * (1 - ease(prog(t, away, 0.6)));
      const a2 = ease(prog(t, tKeys, 0.55)); const first = t < tKeys;
      const u = first ? a1 : a2; key.visible = u > 0.01; key.position.y = (first ? 0.03 : 0.64) + 0.9 * (1 - u); key.rotation.y = 0.5 + (1 - u) * 0.6;
      keyMeshes.forEach((o) => (o.material = t < tTen ? M.orange : keyCalm)); }
    file.forEach((b, i) => pop(b, tt, tFile + i * 0.12, 0.4, 0.5));
    // index row: appears on "ten rules", each number lights on its rule; the active one is orange; all calm chalk after "Ten rules."
    const rowIn = ease(prog(t, at('S45_3', 'ten'), 0.6)) * (1 - ease(prog(t, to - 0.5, 0.45)));
    setOp(idxHead, rowIn * 0.9);
    idx.forEach((I, i) => { const lit = t >= tR[i] - 0.05 || t >= tTen; const hot = t >= tR[i] - 0.05 && t < tEnd(i) && t < tTen;
      setOp(I.c, rowIn * (lit ? 0.999 : 0.28)); setOp(I.o, rowIn * (hot ? 0.999 : 0)); setOp(I.u, rowIn * (hot ? ease(prog(t, tR[i], 0.35)) : 0)); I.g.visible = rowIn > 0.003; });
    // wide pull-back: the shadow box widens so the far line keeps its shadows
    if (t > tPull - 0.5) env.light({ center: V(X - lerp(0, 34, ease(prog(t, tPull, 9))), 0, -1.5), extent: lerp(20, 60, ease(prog(t, tPull - 0.5, 6))) });
  }

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const Ld = env.leader, endA = 1 - ease(prog(t, to - 0.5, 0.45));
    // plot
    Ld(V(X + HX - 2.25, 0.5, HZ + 1.6), { dx: -40, dy: -130 }, 'EMPTY PLOT', { side: 1, sub: 'WHERE WE STARTED' }, vis(t, from + 0.4, at('S45_2'), 0.3, 0.35));
    Ld(key.position.clone().add(V(X + HX, 0.05, HZ)), { dx: 120, dy: -110 }, 'THE KEYS', { side: 1, sub: 'PLOT TO KEYS' }, vis(t, at('S45_2', 'keys') + 0.3, at('S45_3', 'ten'), 0.3, 0.3));
    // the active rule: one hot numbered callout
    for (let i = 0; i < 10; i++) { const a = vis(t, tB[i] + 0.25, tEnd(i) - 0.05, 0.3, 0.3) * endA; if (a <= 0) continue;
      const [ax, ay, az] = ANCH[i]; const q = env.proj(V(X + HX + ax, ay, HZ + az));
      Ld(q, [Math.max(q[0] + 70, 1370), Math.min(q[1] - 70, 700)], LABEL[i], { side: 1, num: i + 1, hot: true, sub: SUB[i] }, a); }
    // rule 3: who does what (small chips on the three footings)
    ['ARCHITECT', 'ENGINEER', 'CONTRACTOR'].forEach((s, k) => { const a = vis(t, tFoot[k] + 0.2, tEnd(2) - 0.05, 0.3, 0.3); if (a <= 0) return;
      const q = env.proj(V(X + HX + [-1.2, 0, 1.2][k], 0.62, HZ + 1.15)); env.chip(s, q[0], q[1] + 36 + (k % 2) * 40, { a, align: 'center', size: 14 }); });
    // rule 8: wet → dry chip
    { const a = vis(t, tB[7] + 0.4, tEnd(7) - 0.05, 0.3, 0.3); if (a > 0) { const q = env.proj(V(X + HX - 1.66, 1.4, HZ + 1.28)); env.chip(t < tDry ? 'PLASTER · WET' : 'PLASTER · DRY', q[0] - 20, q[1], { a, align: 'right', size: 14 }); } }
    // rule 10: keys + one file
    Ld(key.position.clone().add(V(X + HX, 0.05, HZ)), { dx: -90, dy: 70 }, 'KEYS', { side: -1 }, vis(t, tKeys + 0.3, tTen, 0.3, 0.35));
    Ld(V(X + HX + 3.0, 0.12, HZ + 0.7), { dx: 110, dy: -40 }, 'ONE FILE', { side: 1, sub: 'FOR THE LIFE OF THE HOUSE' }, vis(t, tFile + 0.3, tTen, 0.3, 0.35));
    // the three closing lines (teal = the right answer), then the confirm card
    const lineOut = 1 - ease(prog(t, tConfirm - 0.3, 0.4));
    ['VERIFY BEFORE YOU PAY', 'CHECK BEFORE YOU COVER', 'WRITE EVERYTHING DOWN'].forEach((s, i) => {
      const a = ease(prog(t, t3[i], 0.4)) * lineOut * endA; if (a <= 0) return; env.chip(s, 1180, 250 + i * 62, { kind: 'teal', a, size: 24 }); });
    { const a = ease(prog(t, tConfirm - 0.1, 0.5)) * endA; if (a > 0) {
      env.chip('CONFIRM WITH YOUR ENGINEER', 1180, 282, { kind: 'teal', a, size: 26, fill: false });
      env.chip('AND YOUR ADVOCATE', 1180, 350, { kind: 'teal', a: a * ease(prog(t, tConfirm + 0.4, 0.5)), size: 26 });
      env.tick(1150, 282, 20, a * ease(prog(t, at('S45_45', 'engineer'), 0.4)), COL.teal); env.tick(1150, 350, 20, a * ease(prog(t, at('S45_45', 'advocate'), 0.4)), COL.teal); } }
    // the line: station 45 back toward 01
    { const a = vis(t, tPull + 1.5, tConfirm - 0.2, 0.5, 0.4); if (a > 0) { const q = env.proj(V(X + HX, YP + 0.4, HZ)); env.chip('STATION 45 · THE FINISHED HOUSE', q[0], q[1] + 120, { a, align: 'center', size: 14 }); } }
  }

  const HF = HX;
  // wide pull-back as one continuous dolly: mid keys keep every gap ≤ 6 s, so full.js never inserts a hold inside the move
  const pullKeys = () => { const P = [K(tPull, 45, { dx: HF - 1.5, fy: 1.0, fz: -1.2, yaw: -26, pitch: 29, dist: 30, tx: 1180, ty: 600 }),
      K(at('S45_44'), 45, { dx: -16, fy: 0.0, fz: -1.5, yaw: -24, pitch: 30, dist: 70, tx: 1180, ty: 560 }),
      K(at('S45_46'), 45, { dx: -28, fy: 0.0, fz: -1.5, yaw: -23, pitch: 31, dist: 96, tx: 1180, ty: 560 }),
      K(to, 45, { dx: -30, fy: 0.0, fz: -1.5, yaw: -23, pitch: 31, dist: 100, tx: 1180, ty: 560 })];
    const out = [P[0]]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = Math.ceil((b.t - a.t) / 5.5);
      for (let k = 1; k < n; k++) { const u = k / n, m = {}; Object.keys(b).forEach((f) => (m[f] = typeof b[f] === 'number' ? lerp(a[f], b[f], u) : b[f])); out.push(m); } out.push(b); }
    return out; };
  return {
    from, to, update, draw,
    verbs: ['STACK', 'SNAP', 'HOLD'],
    keys: [
      K(from, 45, { dx: HF, fy: 0.5, fz: -1.2, yaw: -26, pitch: 31, dist: 25, tx: 1160, ty: 600 }),
      K(at('S45_2', 'house'), 45, { dx: HF, fy: 0.7, fz: -1.2, yaw: -26, pitch: 30, dist: 23.5, tx: 1160, ty: 600 }),
      K(at('S45_4'), 45, { dx: HF, fy: 0.6, fz: -1.0, yaw: -26, pitch: 29, dist: 21.5, tx: 1160, ty: 610 }),
      K(tR[3], 45, { dx: HF, fy: 0.9, fz: -1.1, yaw: -26, pitch: 28, dist: 21, tx: 1160, ty: 610 }),
      K(tR[6], 45, { dx: HF, fy: 1.2, fz: -1.2, yaw: -26, pitch: 27.5, dist: 21.5, tx: 1160, ty: 610 }),
      K(tR[8], 45, { dx: HF, fy: 1.3, fz: -1.2, yaw: -26, pitch: 27, dist: 20.5, tx: 1160, ty: 610 }),
      K(tTen, 45, { dx: HF + 0.2, fy: 1.1, fz: -1.0, yaw: -26, pitch: 29, dist: 24, tx: 1170, ty: 610 }),
      ...pullKeys(),
    ],
    heads: [
      [from, 'From empty plot to *keys*.', 'We started with an empty plot. Now there is a house, and a set of keys.'],
      [at('S45_3'), 'The whole guide, ten *rules*.'],
      [tR[0], 'Rule one: *papers* first.', 'Title, khata, encumbrance: your advocate verifies them before a rupee moves.'],
      [tR[1], 'Rule two: know your *land*.', 'Land use, layout approval, soil test and survey, before you design.'],
      [tR[2], 'Rule three: a design *team*.', 'Architect, engineer, contractor: know who does what. Proper structural drawings.'],
      [tR[3], 'Rule four: *approval* first.', 'Then the foundation. No digging on a plan that is not approved.'],
      [tR[4], 'Rule five: budget *honestly*.', 'Count the whole house, finishes and services, and keep a buffer.'],
      [tR[5], 'Rule six: write it *down*.', 'Scope, material list, payments tied to stages of work, not dates.'],
      [tR[6], 'Rule seven: check the *structure*.', 'Steel, concrete and cover. Your engineer on site on slab day.'],
      [tR[7], 'Rule eight: give it *time*.', 'Cure the concrete. Let plaster and walls dry. Do not rush stages.'],
      [tR[8], 'Rule nine: pipes before *beauty*.', 'Wires, plumbing and waterproofing before plaster and tiles hide them.'],
      [tR[9], 'Rule ten: walk, then *pay*.', 'Close the snag list, hold the last payment, keep one file for life.'],
      [tTen, 'Ten rules, one *house*.'],
      [at('S45_40'), 'Three lines to *remember*.'],
      [at('S45_44'), 'Every plot is *different*.', 'Every house and every plot is different.'],
      [at('S45_45'), 'Confirm before you *act*.', 'With your engineer and your advocate.'],
      [at('S45_46'), 'Thank you, plot to *keys*.', 'This was BNB.'],
    ],
    figs: [
      [from, 'Station 45 · the empty plot and the finished house · not to scale'],
      [tR[0], 'Ten rules, ten blocks, one house · demo stack, not to scale'],
      [tPull, 'The whole Build Line, station 45 back toward 01'],
    ],
    notes: [
      [tR[0], tR[1], '[CONFIRM PAPERS WITH YOUR ADVOCATE]'],
      [tR[3], tR[4], '[APPROVAL BEFORE FOUNDATION: CHECK WITH YOUR LOCAL BODY / ARCHITECT]'],
      [tR[6], tR[8], '[CONFIRM STRUCTURE AND STAGES WITH YOUR ENGINEER]'],
      [tTen, to, '[A SUMMARY OF THE GUIDE · CONFIRM WITH YOUR ENGINEER AND YOUR ADVOCATE]'],
    ],
    words: ['keys', 'rules', 'papers', 'land', 'team', 'approval', 'budget', 'agreement', 'structure', 'time', 'waterproofing', 'snag', 'verify', 'engineer', 'advocate'],
  };
}
