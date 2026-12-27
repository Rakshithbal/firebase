// S12 · Room layout and Vaastu basics — lead verb HOLD (calm glide over the white layout model), support PRINT (zones / draft plan printed
// flat, the camera tilts down to read) and TURN (thin flow lines: air through two windows, the short pipe run).
// Script: scripts/M01/part_3.md § S12. Station 12 at env.X; built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S12_1–2   the plot with road + gate; the low cut-away walls of the house rise on "layout"; room names print on "room"
//   S12_3–6   public in front (living + dining zone lights ORANGE on "public"), private at the back (bedrooms, label blue);
//             living near the entrance, kitchen + dining together, bedrooms on the quiet side away from road and gate
//   S12_7–9   windows glow on "light"; ORANGE air lines (TURN) cross living and bedroom through windows on two sides; window rings
//   S12_10–11 kitchen, utility and bath tiles slide together (the wet cluster); a short ORANGE pipe run lights on "pipes"
//   S12_12–15 Vaastu as a tradition: the compass rises beside the plot; the draft plan prints in the front row (ORANGE frame on
//             "first drawing"); entrance, kitchen, main bedroom, pooja corner, water storage are named one by one on the model
//   S12_16–18 first meeting: plot direction (needle ORANGE) + road side; consultant's soft ORANGE marks on the draft plan
//   S12_19–22 road + plot shape set limits; four small homes face all four directions; consultant + engineer, one conversation (teal)
//   S12_23–24 MISTAKE (red): the kitchen jumps to another corner later, a long red pipe, its door and window move with it
//   S12_25    fix (teal "DECIDE ON DAY ONE"), the kitchen returns; camera eases back along the line toward S13
// After `to` the station keeps its settled layout model (plot, house, compass, homes, tank, draft plan); overlays, red and marks are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.5, { metalness: 0.35 });
  const glassMat = std('#BFD8EA', 0.15, { transparent: true, opacity: 0.6, emissive: new THREE.Color('#9CC4E4'), emissiveIntensity: 0 });
  const redMat = std(PAL.red || COL.red, 0.6);
  const ink = (a) => `rgba(21,21,21,${a})`;
  const op = (o, a) => { o.visible = a > 0.003; o.traverse((m) => { if (m.material) m.material.opacity = a; }); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const W3 = (x, y, z) => V(X + x, y, z);                     // station-local → world (for 2D leaders)

  // ---------- plot, road, gate (front of the house = −X side, facing the road) ----------
  const FL = 0.26, WH = 0.56;                                // floor top, low cut-away wall height
  root.add(span(-5.3, 5.3, 0, 0.14, -5.3, -0.75, MAT.soilSide, 0.03), span(-5.22, 5.22, 0.14, 0.18, -5.22, -0.83, MAT.grass, 0.02));
  const road = printPlane(2.1, 4.9, (x, w, h) => { x.fillStyle = 'rgba(70,78,90,0.95)'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(238,243,250,0.55)';
    for (let y = 10; y < h; y += 46) x.fillRect(w / 2 - 3, y, 6, 26); }, { px: 120, y: 0.004 });
  road.position.set(-6.55, 0.004, -3.03); root.add(road);
  const roadTxt = printText('ROAD', { size: 0.34, weight: 600, spacing: 0.2, color: PAL.ink, up: 'far' }); roadTxt.position.set(-6.0, 0.006, -3.03); roadTxt.renderOrder = 3; root.add(roadTxt);
  // low compound wall with a gate gap on the road side
  const cw = (x0, x1, z0, z1) => root.add(span(x0, x1, 0.18, 0.36, z0, z1, MAT.concrete, 0.01));
  cw(-5.3, -5.18, -5.3, -3.55); cw(-5.3, -5.18, -2.25, -0.75); cw(-5.3, 5.3, -5.3, -5.18); cw(5.18, 5.3, -5.3, -0.75);
  root.add(span(-5.34, -5.14, 0.18, 0.62, -3.62, -3.42, MAT.concrete, 0.02), span(-5.34, -5.14, 0.18, 0.62, -2.38, -2.18, MAT.concrete, 0.02));
  // plot boundary (printed, lights on "plot shape")
  const bound = new THREE.Group(); [[-5.3, -0.72, 5.3, -0.72], [5.33, -0.72, 5.33, -5.33], [5.3, -5.33, -5.3, -5.33]].forEach(([a, b, c, d]) => bound.add(printLine(a, b, c, d, 0.05, PP.label, 1, 0.006))); root.add(bound);

  // ---------- the house: floor + low walls (columns A | B | C along x, back row / front row along z) ----------
  const XA = -4, XB = -1.6, XC = 1.2, XE = 4, ZB = -4.6, ZM = -2.9, ZF = -1.2;
  const house = new THREE.Group(); root.add(house);
  house.add(span(XA - 0.08, XE + 0.08, 0.18, FL, ZB - 0.08, ZF + 0.08, MAT.model, 0.02));
  const walls = new THREE.Group(); walls.position.y = FL; house.add(walls);
  const SILL = 0.1;
  // run of wall along x (axis 'x', at z) or along z (axis 'z', at x) from a0 to a1, with gaps [g0,g1,kind] (kind 'w' window, 'd' door, 'o' open)
  const run = (axis, c0, c1, a0, a1, gaps = [], mat = MAT.model) => {
    const pts = [a0]; gaps.forEach(([g0, g1]) => pts.push(g0, g1)); pts.push(a1);
    const seg = (b0, b1, y0, y1, m) => walls.add(axis === 'x' ? span(b0, b1, y0, y1, c0, c1, m, 0.012) : span(c0, c1, y0, y1, b0, b1, m, 0.012));
    for (let i = 0; i < pts.length; i += 2) if (pts[i + 1] - pts[i] > 0.01) seg(pts[i], pts[i + 1], 0, WH, mat);
    gaps.forEach(([g0, g1, k]) => { if (k !== 'w') return; seg(g0, g1, 0, SILL, mat); const gl = axis === 'x' ? span(g0, g1, SILL + 0.01, WH - 0.02, (c0 + c1) / 2 - 0.015, (c0 + c1) / 2 + 0.015, glassMat, 0.004) : span((c0 + c1) / 2 - 0.015, (c0 + c1) / 2 + 0.015, SILL + 0.01, WH - 0.02, g0, g1, glassMat, 0.004); gl.castShadow = false; walls.add(gl); });
  };
  const WIN = { liv: [-3.3, -2.1], din: [-0.8, 0.4], bed1: [2.0, 3.2], livB: [-3.3, -2.3], kit: [-1.2, -0.3], bath: [1.5, 1.9], bed2: [2.7, 3.6], bed1R: [-2.4, -1.7], bed2R: [-4.0, -3.3] };
  run('x', ZF - 0.12, ZF, XA, XE, [[...WIN.liv, 'w'], [...WIN.din, 'w'], [...WIN.bed1, 'w']]);
  run('x', ZB, ZB + 0.12, XA, XE, [[...WIN.livB, 'w'], [...WIN.kit, 'w'], [...WIN.bath, 'w'], [...WIN.bed2, 'w']]);
  run('z', XA, XA + 0.12, ZB + 0.12, ZF - 0.12, [[-3.3, -2.5, 'd']]);
  run('z', XE - 0.12, XE, ZB + 0.12, ZF - 0.12, [[...WIN.bed2R, 'w'], [...WIN.bed1R, 'w']]);
  run('z', XB - 0.04, XB + 0.04, ZB + 0.12, ZF - 0.12, [[-2.6, -1.8, 'o']]);
  run('x', ZM - 0.04, ZM + 0.04, XB + 0.04, XE - 0.12, [[-1.2, -0.2, 'o'], [1.4, 1.9, 'd'], [2.8, 3.4, 'd']]);
  run('z', 0.16, 0.24, ZB + 0.12, ZM - 0.04, [[-3.9, -3.4, 'd']]);
  run('z', XC - 0.04, XC + 0.04, ZB + 0.12, ZF - 0.12, [[-2.4, -1.8, 'd']]);
  run('z', 2.16, 2.24, ZB + 0.12, ZM - 0.04, []);
  // entrance threshold (timber) at the door on the road side
  const thr = span(XA - 0.32, XA + 0.02, 0.18, FL + 0.01, -3.28, -2.52, timberMat, 0.01); house.add(thr);

  // zones printed on the floor (PRINT): white canvases tinted per frame (orange while "public" is the idea, then calm)
  const zonePlane = (x0, x1, z0, z1) => { const p = printPlane(x1 - x0 - 0.1, z1 - z0 - 0.1, (x, w, h) => { x.fillStyle = 'rgba(255,255,255,0.34)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); }, { px: 60, y: 0 });
    p.position.set((x0 + x1) / 2, FL + 0.005, (z0 + z1) / 2); house.add(p); return p; };
  const pub = [zonePlane(XA + 0.12, XB, ZB + 0.12, ZF - 0.12), zonePlane(XB, XC, ZM, ZF - 0.12)];
  const pri = [zonePlane(XC, XE - 0.12, ZM, ZF - 0.12), zonePlane(2.2, XE - 0.12, ZB + 0.12, ZM)];
  // room names printed on the floor
  const rl = (s, x, z, size = 0.3, up = 'back') => { const m = printText(s, { size, weight: 700, spacing: 0.12, color: ink(0.72), up }); m.position.set(x, FL + 0.02, z); m.renderOrder = 4; return m; };
  const kGroup = new THREE.Group(); house.add(kGroup);        // kitchen tile + name move together in the mistake beat
  const names = [rl('LIVING', (XA + XB) / 2, -3.3, 0.34), rl('DINING', (XB + XC) / 2, -2.05, 0.34), rl('BEDROOM', (XC + XE) / 2, -2.05, 0.34), rl('BEDROOM', 3.1, -3.75, 0.26), rl('BATH', 1.7, -3.75, 0.22), rl('UTILITY', 0.7, -3.75, 0.24, 'far')];
  names.forEach((m) => house.add(m)); const kName = rl('KITCHEN', -0.7, -3.75, 0.26); kGroup.add(kName); names.push(kName);

  // wet rooms: tile floors that slide together (kitchen · utility · bath)
  const tile = (x0, x1, z0, z1, mat = MAT.tile) => span(x0 + 0.06, x1 - 0.06, FL + 0.003, FL + 0.013, z0 + 0.06, z1 - 0.06, mat, 0.004);
  const kTile = tile(XB, 0.2, ZB + 0.12, ZM), kTileRed = tile(XB, 0.2, ZB + 0.12, ZM, redMat); kGroup.add(kTile, kTileRed);
  const uTile = tile(0.2, XC, ZB + 0.12, ZM), bTile = tile(XC, 2.2, ZB + 0.12, ZM); house.add(uTile, bTile);
  const wetFrom = [[-1.1, 0.7], [0, 0.7], [1.1, 0.7]];
  [kTile, uTile, bTile].forEach((m) => { m.userData.hx = m.position.x; m.userData.hy = m.position.y; });       // slide offsets (dx, lift) before they join

  // air (TURN): flat dashed lines through windows on two sides — orange while it is the idea, then calm label blue
  const airPts = [[V(-2.7, 0.62, -0.75), V(-2.7, 0.62, -2.9), V(-2.8, 0.62, -5.0)], [V(2.6, 0.62, -0.75), V(2.65, 0.62, -1.7), V(3.4, 0.62, -2.05), V(4.9, 0.62, -2.05)]];
  const airO = airPts.map((p) => { const g = flowLine(p, { color: PP.orange, width: 0.06, dash: 0.22, gap: 0.12, normal: V(0, 1, 0), arrows: 3, opacity: 0.999 }); root.add(g); return g; });
  const airC = airPts.map((p) => { const g = flowLine(p, { color: PP.label, width: 0.045, dash: 0.22, gap: 0.12, normal: V(0, 1, 0), arrows: 3, opacity: 0.999 }); root.add(g); return g; });
  // the short pipe run behind the wet cluster
  const pipePts = [V(-1.3, FL + 0.022, -4.22), V(1.85, FL + 0.022, -4.22), V(1.85, FL + 0.022, -3.3)];   // on the floor, inside the wet cluster (visible over the low walls)
  const pipeO = flowLine(pipePts, { color: PP.orange, width: 0.07, dash: 0.5, gap: 0.001, normal: V(0, 1, 0), opacity: 0.999 }); root.add(pipeO);
  const pipeC = flowLine(pipePts, { color: PP.water, width: 0.06, dash: 0.5, gap: 0.001, normal: V(0, 1, 0), opacity: 0.999 }); root.add(pipeC);
  // mistake: the long red pipe when the kitchen moves to the front corner
  const KM = [-2.3, 1.6];                                  // kitchen move offset (dx, dz): to the front-left corner of the living room
  const pipeR = flowLine([V(-2.9, 0.3, -1.9), V(-3.5, 0.3, -1.9), V(-3.5, 0.3, -4.3), V(1.8, 0.3, -4.3)], { color: PAL.red || COL.red, width: 0.06, dash: 0.2, gap: 0.1, normal: V(0, 1, 0), opacity: 0.999 }); root.add(pipeR);

  // Vaastu items on the model: pooja corner (small timber shelf), water storage (tank on the plot)
  const pooja = new THREE.Group(); pooja.add(span(-0.2, 0.2, 0, 0.1, -0.16, 0.16, timberMat, 0.015), span(-0.14, 0.14, 0.1, 0.16, -0.1, 0.1, timberMat, 0.01)); pooja.position.set(-2.0, FL, -4.18); house.add(pooja);
  const tank = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.62, 32), MAT.concrete); c.position.y = 0.31; c.castShadow = c.receiveShadow = true; tank.add(c);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.02, 32), std(PP.water, 0.3)); lid.position.y = 0.63; tank.add(lid); } tank.position.set(4.62, 0.18, -4.55); root.add(tank);

  // compass (rises beside the plot) + four small homes facing every direction
  const CPX = 6.7, CPZ = -2.9;
  const comp = new THREE.Group(); comp.position.set(CPX, 0, CPZ); root.add(comp);
  { const base = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.5, 0.1, 64), MAT.model); base.position.y = 0.05; base.castShadow = base.receiveShadow = true; comp.add(base); }
  const dial = printPlane(2.8, 2.8, (x, w, h) => { const c = w / 2; x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 5; x.beginPath(); x.arc(c, c, c - 8, 0, 7); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(c, c, c * 0.62, 0, 7); x.stroke();
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r0 = i % 4 ? c * 0.86 : c * 0.78; x.lineWidth = i % 4 ? 2 : 4; x.beginPath(); x.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0); x.lineTo(c + Math.sin(a) * (c - 10), c - Math.cos(a) * (c - 10)); x.stroke(); }
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `600 ${Math.round(w * 0.11)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle';
    [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].forEach(([s, dx, dy]) => x.fillText(s, c + dx * c * 0.7, c + dy * c * 0.7)); }, { px: 170, y: 0 });
  dial.position.y = 0.104; dial.renderOrder = 3; comp.add(dial);
  const needle = (mat) => { const sh = new THREE.Shape([new THREE.Vector2(0, -0.95), new THREE.Vector2(0.11, 0), new THREE.Vector2(0, 0.95), new THREE.Vector2(-0.11, 0)]);
    const me = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }), mat); me.rotation.x = -Math.PI / 2; me.position.y = 0.12; me.castShadow = true; return me; };
  const ndlC = needle(steelMat), ndlO = needle(M.orange); comp.add(ndlC, ndlO);
  const homes = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dz], i) => { const g = new THREE.Group(); g.add(span(-0.22, 0.22, 0, 0.3, -0.22, 0.22, MAT.model, 0.02), span(-0.26, 0.26, 0.3, 0.36, -0.26, 0.26, MAT.parapet || MAT.model, 0.015));
    g.add(span(-0.07, 0.07, 0.0, 0.2, 0.22, 0.245, timberMat, 0.005)); g.rotation.y = Math.atan2(dx, dz); g.position.set(CPX + dx * 1.95, 0, CPZ + dz * 1.95); root.add(g); return g; });

  // draft plan printed in the front row (PRINT): sample drawing of the same layout; orange frame; consultant's soft marks
  const DP = { x: 3.2, z: 3.0, w: 4.4, h: 2.9 };
  const pu = (x) => 0.12 + ((x - XA) / (XE - XA)) * 0.76, pv = (z) => 0.22 + ((z - ZB) / (ZF - ZB)) * 0.56;
  const draft = printPlane(DP.w, DP.h, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.8); x.lineWidth = 6;
    x.strokeRect(pu(XA) * w, pv(ZB) * h, (pu(XE) - pu(XA)) * w, (pv(ZF) - pv(ZB)) * h); x.lineWidth = 3; x.beginPath();
    [[XB, ZB, XB, ZF], [XC, ZB, XC, ZF], [XB, ZM, XE, ZM], [0.2, ZB, 0.2, ZM], [2.2, ZB, 2.2, ZM]].forEach(([a, b, c, d]) => { x.moveTo(pu(a) * w, pv(b) * h); x.lineTo(pu(c) * w, pv(d) * h); }); x.stroke();
    x.fillStyle = '#FBFAF7'; x.fillRect(pu(XA) * w - 6, pv(-3.3) * h, 12, (pv(-2.5) - pv(-3.3)) * h);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('DRAFT PLAN', w * 0.12, h * 0.13);
    x.fillStyle = ink(0.45); x.font = `500 ${Math.round(h * 0.042)}px Plex`; [['LIVING', -3.4, -2.9], ['KITCHEN', -1.3, -3.7], ['DINING', -0.9, -2.0], ['BEDROOM', 2.0, -2.0], ['BEDROOM', 2.5, -3.7]].forEach(([s, a, b]) => x.fillText(s, pu(a) * w, pv(b) * h));
    x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.06)}px Plex`; x.fillText('N', w * 0.9, h * 0.13); x.fillRect(w * 0.905, h * 0.15, 4, h * 0.07);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.12, h * 0.93); }, { px: 220, y: 0 });
  draft.position.set(DP.x, 0.004, DP.z); root.add(draft);
  const frame = printPlane(DP.w + 0.16, DP.h + 0.16, (x, w, h) => { x.strokeStyle = '#FFFFFF'; x.lineWidth = 9; x.strokeRect(5, 5, w - 10, h - 10); }, { px: 120, y: 0 });
  frame.position.set(DP.x, 0.007, DP.z); frame.renderOrder = 3; root.add(frame);
  const dpX = (x) => DP.x + (pu(x) - 0.5) * DP.w, dpZ = (z) => DP.z + (pv(z) - 0.5) * DP.h;
  const MK = [[XA + 0.05, -2.9, 'ENTRANCE'], [-0.7, -3.75, 'KITCHEN'], [-2.0, -4.15, 'POOJA CORNER']];
  const marks = MK.map(([x, z]) => { const p = printPlane(0.62, 0.62, (c, w, h) => { c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; c.setLineDash([16, 10]); c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 8, 0, 7); c.stroke(); }, { px: 120, y: 0 });
    p.position.set(dpX(x), 0.009, dpZ(z)); p.renderOrder = 4; root.add(p); return p; });

  // ---------- cues ----------
  const tWalls = at('S12_1', 'layout'), tNames = at('S12_2', 'room'), tPub = at('S12_3', 'public'), tPri = at('S12_3', 'private');
  const tLight = at('S12_7', 'light'), tAir = at('S12_7', 'air'), tWin = at('S12_8', 'window'), tTwo = at('S12_9', 'two');
  const tWet = [at('S12_10', 'kitchen'), at('S12_10', 'utility'), at('S12_10', 'bathrooms')], tPipe = at('S12_11', 'pipes');
  const tComp = at('S12_12', 'vaastu'), tDraft = at('S12_13', 'first'), tItems = ['entrance', 'kitchen', 'bedroom', 'pooja', 'water'].map((w) => at('S12_14', w));
  const tDir = at('S12_17', 'direction'), tRoad = at('S12_17', 'road'), tMark = [at('S12_18', 'mark'), at('S12_18', 'suggestions'), at('S12_18', 'draft')];
  const tLim = at('S12_19', 'road'), tShape = at('S12_19', 'shape'), tHomes = at('S12_20', 'every'), tTalk = at('S12_21', 'consultant'), tBoth = at('S12_22', 'both');
  const tMove = at('S12_23', 'moving'), tDoors = at('S12_24', 'doors'), tWins = at('S12_24', 'windows'), tPipes = at('S12_24', 'pipes'), tFix = tl.end('S12_24') + 0.1;

  function update(t) {
    const on = t >= from; root.visible = on; if (!on) return;
    const live = t < to;                                     // overlays only inside the window
    // walls rise on "layout" (HOLD: one calm move), room names print on "room"
    { const u = easeOut(prog(t, tWalls - 0.2, 1.2)); walls.scale.set(1, Math.max(0.001, u), 1); walls.visible = u > 0.002; }
    { const a = ease(prog(t, tNames, 0.7)); names.forEach((m) => op(m, a)); }
    // zones: public orange from "public" until the air takes the orange, then calm; private label blue
    { const a = ease(prog(t, tPub, 0.5)), hot = t < tAir; pub.forEach((p) => { op(p, a * (hot ? 0.95 : 0.5)); p.material.color.set(hot ? PP.orange : PP.label); });
      const b = ease(prog(t, tPri, 0.5)); pri.forEach((p) => { op(p, b * 0.5); p.material.color.set(PP.label); }); }
    // windows glow from "light"
    glassMat.emissiveIntensity = 0.55 * ease(prog(t, tLight, 0.6)) + 0.4 * vis(t, tWin, tTwo, 0.3, 0.5);
    // air lines: orange from "air" to the wet-rooms beat, then calm
    { const a = ease(prog(t, tAir, 0.6)), hot = t < at('S12_10'); airO.forEach((g) => op(g, hot ? a : 0)); airC.forEach((g) => op(g, hot ? 0 : a * 0.7)); }
    // wet tiles slide together
    const tiles = [kTile, uTile, bTile];
    tiles.forEach((m, i) => { const u = ease(prog(t, tWet[i], 0.4)), s = ease(prog(t, tWet[i] + 0.35, 0.8)); const [dx, lift] = wetFrom[i];
      m.visible = u > 0.002; m.scale.setScalar(Math.max(0.001, u)); m.position.x = m.userData.hx + dx * (1 - s); m.position.y = m.userData.hy + lift * (1 - s); });
    // short pipe: orange on "pipes", calm water blue from the Vaastu beat
    { const a = ease(prog(t, tPipe, 0.5)), hot = t < at('S12_12'); op(pipeO, hot ? a : 0); op(pipeC, hot ? 0 : a); }
    // compass, needle (orange on "direction")
    { const u = prog(t, tComp, 0.7); comp.visible = u > 0; comp.scale.set(1, Math.max(0.001, easeOut(u)), 1); const hot = t >= tDir && t < tMark[0] - 0.3; ndlO.visible = hot; ndlC.visible = !hot; }
    // draft plan prints on "first drawing", frame orange until the meeting beat, then a calm thin frame
    { const a = ease(prog(t, tDraft, 0.7)); op(draft, a); const hot = t < at('S12_14'); op(frame, a * (hot ? 1 : 0.35)); frame.material.color.set(hot ? PP.orange : PP.label); }
    // consultant's marks: orange while "mark … draft plan" is the idea, then gone after the window
    marks.forEach((m, i) => { const a = ease(prog(t, tMark[i], 0.45)) * (live ? 1 : 0); const hot = t < tLim; op(m, a * (hot ? 1 : 0.6)); m.material.color.set(hot ? PP.orange : PP.label); });
    // Vaastu items: pooja corner + water storage appear on their words (and stay)
    pop(pooja, t, tItems[3], 0.5, 0.5); pop(tank, t, tItems[4], 0.55, 0.8);
    // plot boundary lights on "plot shape"
    op(bound, vis(t, tShape - 0.2, tHomes + 0.4, 0.4, 0.5) * 0.9);
    // homes facing every direction
    homes.forEach((g, i) => pop(g, t, tHomes + i * 0.22, 0.5, 0.7));
    // mistake: kitchen jumps to the front corner (red), returns on the fix
    { const go = ease(prog(t, tMove, 0.8)), back = ease(prog(t, tFix, 0.9)), k = go * (1 - back); const hop = Math.sin(Math.PI * Math.min(1, prog(t, tMove, 0.8))) * (1 - back) + Math.sin(Math.PI * prog(t, tFix, 0.9)) * back * (t < tFix + 0.9 ? 1 : 0);
      kGroup.position.set(KM[0] * k, 0.5 * hop, KM[1] * k); const red = live && k > 0.02; kTileRed.visible = red && kTile.visible; kTile.visible = kTile.visible && !red;
      op(pipeR, live ? ease(prog(t, tPipes - 0.1, 0.5)) * (1 - back) : 0); }
  }

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, end = to - 0.2;
    // zones
    L(W3(-2.8, 0.9, -1.3), { dx: -90, dy: -230 }, 'PUBLIC · FRONT', { side: -1, sub: 'NEAR THE ROAD' }, vis(t, tPub + 0.25, at('S12_7'), 0.3, 0.4));
    L(W3(3.0, 0.9, -3.6), { dx: 60, dy: -150 }, 'PRIVATE · BACK', { side: 1, sub: 'THE QUIET SIDE' }, vis(t, tPri + 0.25, at('S12_7'), 0.3, 0.4));
    L(W3(XA - 0.15, 0.5, -2.9), { dx: -70, dy: 120 }, 'ENTRANCE', { side: -1, sub: 'LIVING ROOM BESIDE IT' }, vis(t, at('S12_4', 'entrance'), at('S12_5'), 0.3, 0.4));
    L(W3(-0.2, 0.5, -2.9), { dx: 40, dy: -170 }, 'KITCHEN + DINING', { side: 1, sub: 'TOGETHER' }, vis(t, at('S12_5', 'kitchen'), at('S12_6'), 0.3, 0.4));
    L(W3(2.6, 0.5, -2.5), { dx: 90, dy: -150 }, 'BEDROOMS', { side: 1, sub: 'AWAY FROM ROAD + GATE' }, vis(t, at('S12_6', 'bedrooms'), at('S12_7'), 0.3, 0.4));
    { const a = vis(t, at('S12_6', 'road'), at('S12_7'), 0.3, 0.4); if (a > 0) { L(W3(-6.55, 0.05, -4.2), { dx: -30, dy: -110 }, 'ROAD', { side: -1 }, a); L(W3(-5.24, 0.6, -2.9), { dx: -40, dy: 120 }, 'GATE', { side: -1 }, vis(t, at('S12_6', 'gate'), at('S12_7'), 0.3, 0.4)); } }
    // windows to the outside: a ring at each lived-in room's window
    [[-2.7, ZF], [-0.2, ZF], [2.6, ZF], [3.15, ZB], [-0.75, ZB]].forEach(([x, z], i) => { const t0 = tWin + i * 0.12, a = vis(t, t0, tTwo, 0.2, 0.4); if (a <= 0) return;
      const q = env.proj(W3(x, FL + 0.4, z)); env.ring(q, t, t0, COL.label, 8, 48); });
    L(W3(2.6, FL + 0.4, ZF), { dx: 70, dy: 130 }, 'WINDOW TO THE OUTSIDE', { side: 1 }, vis(t, tWin + 0.3, tTwo, 0.3, 0.4));
    L(W3(3.9, 0.62, -2.05), { dx: -40, dy: -210 }, 'WINDOWS ON TWO SIDES', { side: -1, sub: 'AIR FLOWS THROUGH' }, vis(t, tTwo + 0.2, at('S12_10'), 0.3, 0.4));
    // wet cluster + short pipes
    L(W3(0.3, 0.3, -3.7), { dx: 40, dy: -170 }, 'KITCHEN · UTILITY · BATH', { side: 1, sub: 'GROUPED' }, vis(t, tWet[2] + 0.6, at('S12_11'), 0.3, 0.4));
    L(W3(0.6, FL + 0.03, -4.22), { dx: 60, dy: -150 }, 'SHORT PIPE RUN', { side: 1, sub: 'EASIER TO MAINTAIN' }, vis(t, tPipe + 0.3, at('S12_12'), 0.3, 0.4));
    // Vaastu: compass + draft plan
    L(W3(CPX, 0.2, CPZ - 1.3), { dx: 40, dy: -130 }, 'VAASTU', { side: 1, sub: 'A TRADITION MANY FAMILIES VALUE' }, vis(t, tComp + 0.5, at('S12_14'), 0.3, 0.4));
    L(W3(DP.x + DP.w / 2, 0.02, DP.z - DP.h / 2), { dx: 60, dy: -90 }, 'PART OF THE FIRST DRAWING', { side: 1, sub: 'NOT ADDED AT THE END' }, vis(t, tDraft + 0.4, at('S12_14'), 0.3, 0.4));
    // where things go: five items, numbered, label blue
    const items = [[W3(XA - 0.15, 0.4, -2.9), 'ENTRANCE', { dx: 40, dy: 150 }, 1], [W3(-0.7, 0.35, -3.75), 'KITCHEN', [1070, 330], 1], [W3(3.1, 0.35, -3.75), 'MAIN BEDROOM', [1350, 250], 1],
      [W3(-2.0, FL + 0.16, -4.18), 'POOJA CORNER', [960, 250], 1], [W3(4.62, 0.82, -4.55), 'WATER STORAGE', [1480, 330], 1]];
    items.forEach(([p, s, d, side], i) => L(p, d, s, { side, num: i + 1 }, vis(t, tItems[i] + 0.15, at('S12_16'), 0.3, 0.4)));
    { const a = vis(t, at('S12_15', 'decisions'), at('S12_16'), 0.2, 0.4); if (a > 0) items.forEach(([p], i) => env.ring(env.proj(p), t, at('S12_15', 'decisions') + i * 0.1, COL.label, 8, 44)); }
    // first meeting: direction + road side
    env.chip('FIRST MEETING', 1240, 236, { a: vis(t, at('S12_16', 'meeting') - 0.2, tMark[0], 0.3, 0.4), size: 18 });
    L(W3(CPX, 0.2, CPZ - 0.9), { dx: 60, dy: -120 }, "PLOT'S DIRECTION", { side: 1 }, vis(t, tDir, tMark[0], 0.3, 0.4));
    L(W3(-6.55, 0.05, -2.2), { dx: -30, dy: -150 }, 'ROAD SIDE', { side: -1 }, vis(t, tRoad, tMark[0], 0.3, 0.4));
    // consultant's marks on the draft plan
    MK.forEach(([x, z, s], i) => L(W3(dpX(x), 0.02, dpZ(z) - 0.3), { dx: (i - 1) * 90 - 20, dy: -110 - i * 30 }, s, { side: i ? 1 : -1, sub: i ? '' : "CONSULTANT'S MARK" }, vis(t, tMark[i] + 0.25, tLim, 0.3, 0.4)));
    // limits: road + plot shape; homes facing every direction
    L(W3(-6.55, 0.05, -3.6), { dx: -30, dy: -150 }, 'ROAD', { side: -1, sub: 'A REAL LIMIT' }, vis(t, tLim, tHomes, 0.3, 0.4));
    L(W3(5.33, 0.05, -1.4), { dx: 70, dy: 110 }, 'PLOT SHAPE', { side: 1, sub: 'A REAL LIMIT' }, vis(t, tShape, tHomes + 0.4, 0.3, 0.4));
    L(W3(CPX + 1.95, 0.4, CPZ), { dx: 60, dy: -140 }, 'EVERY FACING', { side: 1, sub: 'HOMES WORK WELL' }, vis(t, tHomes + 0.9, at('S12_21'), 0.3, 0.4));
    // clash → one conversation (teal = who confirms)
    { const a1 = vis(t, at('S12_21', 'clashes'), at('S12_23'), 0.3, 0.4); env.chip('LIGHT · AIR · STRUCTURE', 1180, 206, { a: a1, size: 16 });
      const a = vis(t, tTalk - 0.1, at('S12_23'), 0.3, 0.4); if (a > 0) { const ac = ease(prog(t, at('S12_21', 'engineer'), 0.4)) * a, ao = ease(prog(t, at('S12_21', 'one'), 0.4)) * a;
        env.chip('CONSULTANT', 1150, 266, { kind: 'teal', a, size: 16 }); env.chip('ENGINEER', 1560, 266, { kind: 'teal', a: ac, size: 16 });
        const c = env.ctx; c.save(); c.globalAlpha = ao; c.strokeStyle = COL.teal; c.lineWidth = 2; c.beginPath(); c.moveTo(1230, 282); c.lineTo(1400, 326); c.lineTo(1600, 282); c.stroke(); c.restore();
        env.chip('ONE CONVERSATION', 1400, 344, { kind: 'teal', a: ao, size: 16, align: 'center' });
        env.tick(1520, 392, 22, ease(prog(t, tBoth, 0.45)) * a, COL.teal); } }
    // mistake (red): the kitchen moved later; its door, window and pipes follow
    { const a = vis(t, tMove + 0.3, tFix + 0.2, 0.3, 0.4); if (a > 0) {
      L(W3(-0.7 + KM[0], 0.55, -3.75 + KM[1]), { dx: 40, dy: -330 }, 'KITCHEN MOVED LATER', { side: 1, color: COL.red }, a);
      [[tDoors, W3(-2.6, FL + 0.3, ZM + 0.1), 'DOOR MOVES'], [tWins, W3(-2.7, FL + 0.35, ZF), 'WINDOW MOVES'], [tPipes, W3(-3.5, 0.3, -3.2), 'PIPES RE-RUN']].forEach(([t0, p, s], i) => {
        const b = vis(t, t0, tFix + 0.2, 0.2, 0.4) * a; if (b <= 0) return; const q = env.proj(p); env.ring(q, t, t0, COL.red, 8, 52); env.cross(q[0], q[1], 12, b, COL.red);
        L(q, { dx: 150 + i * 30, dy: -40 + i * 50 }, s, { side: 1, color: COL.red }, b * ease(prog(t, t0 + 0.2, 0.3))); }); } }
    // fix (teal)
    { const a = vis(t, tFix, end, 0.35, 0.3); if (a > 0) { env.chip('DECIDE ON DAY ONE', 1240, 236, { kind: 'teal', a, size: 20 }); const q = env.proj(W3(-0.7, 0.35, -3.75)); env.tick(q[0], q[1] - 30, 22, ease(prog(t, tFix + 0.6, 0.45)) * a, COL.teal); } }
  }

  return {
    from, to, update, draw,
    verbs: ['HOLD', 'PRINT', 'TURN'],
    keys: [
      K(from, 12, { dx: 0.4, fy: 0.4, fz: -2.4, yaw: -24, pitch: 34, dist: 33, ty: 540 }),
      K(at('S12_2'), 12, { dx: 0.4, fy: 0.4, fz: -2.6, yaw: -23, pitch: 36, dist: 30, ty: 540 }),
      K(tPub - 0.4, 12, { dx: 0.3, fy: 0.3, fz: -2.9, yaw: -18, pitch: 50, dist: 23, ty: 530 }),
      K(at('S12_6', 'road'), 12, { dx: 0.0, fy: 0.3, fz: -2.9, yaw: -19, pitch: 49, dist: 22.5, ty: 530 }),
      K(at('S12_7'), 12, { dx: 0.8, fy: 0.3, fz: -2.7, yaw: -22, pitch: 44, dist: 21, ty: 540 }),
      K(at('S12_10'), 12, { dx: 0.3, fy: 0.3, fz: -3.6, yaw: -20, pitch: 50, dist: 18, ty: 500 }),
      K(at('S12_11') + 1.6, 12, { dx: 0.3, fy: 0.3, fz: -3.7, yaw: -20, pitch: 51, dist: 17.5, ty: 500 }),
      K(at('S12_12'), 12, { dx: 2.2, fy: 0.3, fz: -2.6, yaw: -22, pitch: 40, dist: 30, ty: 540 }),
      K(tDraft - 0.5, 12, { dx: 2.4, fy: 0.2, fz: 0.0, yaw: -18, pitch: 47, dist: 30, ty: 520 }),
      K(at('S12_14'), 12, { dx: 0.4, fy: 0.3, fz: -2.9, yaw: -22, pitch: 44, dist: 24, ty: 540 }),
      K(at('S12_16'), 12, { dx: 1.8, fy: 0.3, fz: -2.4, yaw: -22, pitch: 40, dist: 31, ty: 540 }),
      K(at('S12_18'), 12, { dx: DP.x, fy: 0.0, fz: DP.z - 0.2, yaw: -14, pitch: 56, dist: 15.5, ty: 500 }),
      K(tLim - 0.2, 12, { dx: 0.9, fy: 0.3, fz: -2.2, yaw: -22, pitch: 40, dist: 33, ty: 540 }),
      K(tHomes - 0.3, 12, { dx: CPX - 0.4, fy: 0.2, fz: CPZ, yaw: -22, pitch: 46, dist: 24, tx: 1450, ty: 560 }),
      K(at('S12_21') - 0.6, 12, { dx: CPX - 0.4, fy: 0.2, fz: CPZ, yaw: -22, pitch: 46, dist: 23.6, tx: 1450, ty: 560 }),
      K(at('S12_21'), 12, { dx: 1.6, fy: 0.3, fz: -2.0, yaw: -22, pitch: 36, dist: 32, ty: 600 }),
      K(at('S12_23'), 12, { dx: -0.6, fy: 0.3, fz: -2.8, yaw: -20, pitch: 48, dist: 21, ty: 540 }),
      K(tFix + 0.6, 12, { dx: -0.3, fy: 0.3, fz: -2.8, yaw: -21, pitch: 46, dist: 22, ty: 540 }),
      K(at('S12_25', 'next'), 12, { dx: 3.0, fy: 0.4, fz: -1.8, yaw: -24, pitch: 33, dist: 34, ty: 560 }),
      K(to - 0.2, 12, { dx: 3.4, fy: 0.4, fz: -1.8, yaw: -24, pitch: 32, dist: 34.5, ty: 560 }),
    ],
    heads: [
      [from, 'Each room in its *place*.', "A good layout isn't about fitting more rooms."],
      [at('S12_3'), '*Public* in front, private behind.', 'One simple idea for any plot.'],
      [at('S12_4'), 'Living room by the *entrance*.', 'Where guests arrive.'],
      [at('S12_5'), 'Kitchen and dining *together*.', "So food doesn't travel far."],
      [at('S12_6'), 'Bedrooms on the *quiet* side.', 'Away from the road and the gate.'],
      [at('S12_7'), 'Follow the light and *air*.', 'Every room people live in needs a window to the outside.'],
      [at('S12_9'), 'Windows on two *sides*.', 'If you can, so air flows through.'],
      [at('S12_10'), 'Group the *wet* rooms.', 'Kitchen, bathrooms and utility close together.'],
      [at('S12_11'), 'Short *pipes*, easy upkeep.', 'Plumbing that is easier to maintain.'],
      [at('S12_12'), 'Vaastu, from the *first* drawing.', 'A tradition many households value.'],
      [at('S12_14'), 'Where things *go*.', 'Entrance, kitchen, main bedroom, pooja corner, water storage.'],
      [at('S12_15'), "The architect's first *decisions*."],
      [at('S12_16'), 'Say it at the first *meeting*.', "Share your plot's direction and the side your road is on."],
      [at('S12_18'), 'Marks on the *draft* plan.', 'If you work with a consultant.'],
      [at('S12_19'), 'Road and plot set *limits*.', 'Homes facing every direction work well.'],
      [at('S12_21'), 'One *conversation*, both voices.', "Consultant and engineer together. There's usually a way that suits both."],
      [at('S12_23'), "Don't move rooms *later*.", 'Move one room, and its doors, windows and pipes move with it.'],
      [tFix, 'Rooms first, then *drawings*.', 'Next: how the house looks, and how it stands.'],
    ],
    figs: [
      [from, 'Station 12 · room layout on the plot · not to scale'],
      [at('S12_7'), 'Light, air and grouped wet rooms · not to scale'],
      [at('S12_12'), 'Vaastu as a tradition · decisions of the first drawing · sample plan'],
      [at('S12_19'), 'Road, plot shape and one conversation · not to scale'],
      [at('S12_23'), 'Moving a room later moves its doors, windows and pipes'],
    ],
    notes: [
      [at('S12_3') + 0.6, at('S12_12'), '[CONFIRM LAYOUT ADVICE WITH YOUR ARCHITECT]'],
      [at('S12_14') + 0.4, at('S12_23'), '[VAASTU DETAILS: ASK A VAASTU CONSULTANT (OPTIONAL)]'],
    ],
    words: ['layout', 'public', 'private', 'window', 'pipes', 'Vaastu', 'first', 'consultant', 'engineer', 'later'],
  };
}
