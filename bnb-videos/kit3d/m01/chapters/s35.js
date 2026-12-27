// S35 · Doors and windows (lead verb HOLD — calm glide over one room wall; support SNAP + TURN). Script: scripts/M01/part_7.md § S35.
// Station 35 sits at env.X; everything is built in station-local coordinates on `root`. We look at one plastered room wall from inside the
// room: a main door, a window and a bathroom door, on a floor slab behind the track. Last segment of Part 7: `to` = the end card.
// Beats (all on the narrator's word via env.tl):
//   S35_1–3   hold on the wall with three bare openings; chips light · breeze · security · noise; water + air TURN in at the window edge
//   S35_4–8   the openings glow orange; a tape measure (orange) snaps across the window; drawing size (dashed) vs real size (teal)
//   S35_9–15  four generic frame samples SNAP up in the front row (wood, steel, aluminium, uPVC — none is best); three question chips;
//             the orange outline moves door → bathroom door → window (strength + locks · wet areas · seals + drip edges)
//   S35_16–21 the window frame SNAPs in, door frames follow; spirit level bubble centres (teal); the frame tips out of line (red, rubs /
//             gaps) and comes back; the frame-to-wall joint glows orange, rain tracks in (red flow), a sealant bead closes it (teal);
//             anchors on the main door frame (teal: ask your engineer)
//   S35_22–23 shutters arrive; grill and mosquito mesh slide in; the door swing arc prints on the floor (orange), clear of furniture
//             and the switch (teal)
//   S35_24–27 every shutter opens and closes; teal checks smooth · latch · tight; first heavy rain behind the wall, teal rings: look for damp
//   S35_28    calm wide hold, bridge chip to Part 8
// After its window the station keeps the finished wall (frames, shutters shut, grill, mesh, cabinet, switch); samples, tape, rain,
// arc, labels and mistakes are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, wallWithOpenings, flowLine, printLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std('#5A626C', 0.5, { metalness: 0.45 });
  const aluMat = std('#C3C8CE', 0.35, { metalness: 0.55 }), upvcMat = std('#EEEDE8', 0.5), furnMat = std('#CFCBC3', 0.85);
  const glassMat = new THREE.MeshStandardMaterial({ color: '#BFD6E6', roughness: 0.1, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
  const beadMat = std('#9AA3AD', 0.55), tapeMat = std('#E8DFC4', 0.6), bubbleTeal = std(COL.teal, 0.4, { emissive: COL.teal, emissiveIntensity: 0.3 }), bubbleRed = std(COL.red, 0.4, { emissive: COL.red, emissiveIntensity: 0.3 });
  const vialMat = new THREE.MeshStandardMaterial({ color: '#E6EEF4', roughness: 0.1, transparent: true, opacity: 0.45 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const pop = (o, t, t0, dur = 0.5, drop = 0.9) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const W3 = (x, y, z) => V(X + x, y, z);

  // ---------- the room wall (plastered), floor slab, cut ends ----------
  const FL = 0.12, WH = 2.4, WT = 0.2, ZW = -1.75, ZF = ZW + WT / 2, WX = -1.5, WL = 8;   // wall centre x, length; ZF = front face (room side)
  const OP = { door: { x0: -4.9, x1: -3.8, y0: 0, y1: 1.75 }, win: { x0: -2.5, x1: -0.9, y0: 0.75, y1: 1.75 }, bath: { x0: 0.1, x1: 0.9, y0: 0, y1: 1.65 } };
  const wl = (o) => ({ x0: o.x0 - WX, x1: o.x1 - WX, y0: o.y0, y1: o.y1 });
  const room = new THREE.Group(); root.add(room);
  room.add(span(-6.2, 3.2, 0, FL, -3.3, -0.55, MAT.screed, 0.02));
  const wall = wallWithOpenings(WL, WH, WT, [wl(OP.door), wl(OP.win), wl(OP.bath)], MAT.mortar); wall.position.set(WX, FL, ZW); room.add(wall);
  room.add(span(WX - WL / 2 - 0.02, WX - WL / 2 - 0.005, FL + 0.01, FL + WH - 0.01, ZW - 0.08, ZW + 0.08, MAT.brickCut, 0.004));
  room.add(span(WX + WL / 2 + 0.005, WX + WL / 2 + 0.02, FL + 0.01, FL + WH - 0.01, ZW - 0.08, ZW + 0.08, MAT.brickCut, 0.004));

  // opening outlines on the wall face (orange = the idea "openings"; later the frame-to-wall joint)
  const outline = (o, mat, w = 0.05, z0 = ZF + 0.01, z1 = ZF + 0.03) => { const g = new THREE.Group(); const y0 = FL + o.y0, y1 = FL + o.y1;
    g.add(span(o.x0 - w, o.x0, y0, y1 + w, z0, z1, mat, 0.004), span(o.x1, o.x1 + w, y0, y1 + w, z0, z1, mat, 0.004), span(o.x0, o.x1, y1, y1 + w, z0, z1, mat, 0.004));
    if (o.y0 > 0) g.add(span(o.x0 - w, o.x1 + w, y0 - w, y0, z0, z1, mat, 0.004)); root.add(g); return g; };
  const glow = { door: outline(OP.door, M.orange), win: outline(OP.win, M.orange), bath: outline(OP.bath, M.orange) };
  // sealant bead: four strips around the window frame, grown one after another
  const bead = outline(OP.win, beadMat, 0.04, ZF + 0.012, ZF + 0.05);

  // ---------- frames (SNAP), anchors, shutters ----------
  const g0 = 0.015, PR = 0.085;                                    // fitting gap to the reveal, frame profile
  const winW = OP.win.x1 - OP.win.x0, winH = OP.win.y1 - OP.win.y0;
  const wf = new THREE.Group(); wf.position.set(OP.win.x0, FL + OP.win.y0, ZW); root.add(wf);     // origin = bottom-left corner (tilt pivot)
  wf.add(span(g0, g0 + PR, g0, winH - g0, -0.08, 0.08, MAT.model, 0.008), span(winW - g0 - PR, winW - g0, g0, winH - g0, -0.08, 0.08, MAT.model, 0.008),
    span(g0, winW - g0, g0, g0 + PR, -0.08, 0.08, MAT.model, 0.008), span(g0, winW - g0, winH - g0 - PR, winH - g0, -0.08, 0.08, MAT.model, 0.008));
  // spirit level on the sill (tilts with the frame), bubble centred = teal, off = red
  const level = new THREE.Group(); level.position.set(winW / 2, g0 + PR + 0.03, 0.035); wf.add(level);
  level.add(block(0.72, 0.06, 0.06, std('#D9D4C8', 0.6), { r: 0.01 }));
  level.add(block(0.16, 0.035, 0.03, vialMat, { r: 0.008, at: V(0, 0.01, 0.031) }));
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.014, 14, 10), bubbleTeal); bubble.position.set(0, 0.012, 0.047); level.add(bubble);
  const doorFrame = (o, hingeLeft) => { const g = new THREE.Group(); const x0 = o.x0 + g0, x1 = o.x1 - g0, y1 = FL + o.y1 - g0;
    g.add(span(x0, x0 + PR, FL, y1, ZW - 0.09, ZW + 0.09, timberMat, 0.008), span(x1 - PR, x1, FL, y1, ZW - 0.09, ZW + 0.09, timberMat, 0.008), span(x0, x1, y1 - PR, y1, ZW - 0.09, ZW + 0.09, timberMat, 0.008));
    root.add(g); return g; };
  const dfMain = doorFrame(OP.door), dfBath = doorFrame(OP.bath);
  const anchors = []; [OP.door.x0 + g0 + PR / 2, OP.door.x1 - g0 - PR / 2].forEach((x) => [0.35, 0.95, 1.5].forEach((y) => {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 14), steelMat); a.rotation.x = Math.PI / 2; a.position.set(x, FL + y, ZW + 0.105); root.add(a); anchors.push(a); }));
  // shutters: hinged groups (rotation.y opens toward the room, +z)
  const shutter = (hx, w, h, hingeLeft, mat, glass = false) => { const p = new THREE.Group(); p.position.set(hx, 0, 0); root.add(p); const s = hingeLeft ? 1 : -1;
    if (!glass) p.add(span(Math.min(0, s * w), Math.max(0, s * w), 0, h, -0.02, 0.02, mat, 0.008));
    else { const f = 0.04; p.add(span(Math.min(0, s * w), Math.max(0, s * w), 0, f, -0.02, 0.02, mat, 0.005), span(Math.min(0, s * w), Math.max(0, s * w), h - f, h, -0.02, 0.02, mat, 0.005),
      span(Math.min(0, s * f), Math.max(0, s * f), 0, h, -0.02, 0.02, mat, 0.005), span(Math.min(s * (w - f), s * w), Math.max(s * (w - f), s * w), 0, h, -0.02, 0.02, mat, 0.005));
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * f, h - 2 * f), glassMat); gl.position.set(s * w / 2, h / 2, 0); p.add(gl); }
    p.userData.s = s; return p; };
  const shMainW = OP.door.x1 - OP.door.x0 - 2 * (g0 + PR) - 0.01, shBathW = OP.bath.x1 - OP.bath.x0 - 2 * (g0 + PR) - 0.01;
  const shMain = shutter(OP.door.x0 + g0 + PR + 0.005, shMainW, OP.door.y1 - g0 - PR - 0.02, true, timberMat); shMain.position.y = FL + 0.01; shMain.position.z = ZW + 0.06;
  const shBath = shutter(OP.bath.x1 - g0 - PR - 0.005, shBathW, OP.bath.y1 - g0 - PR - 0.02, false, upvcMat); shBath.position.y = FL + 0.01; shBath.position.z = ZW + 0.06;
  const leafW = (winW - 2 * (g0 + PR)) / 2 - 0.006, leafH = winH - 2 * (g0 + PR) - 0.01;
  const leafL = shutter(OP.win.x0 + g0 + PR + 0.003, leafW, leafH, true, MAT.model, true), leafR = shutter(OP.win.x1 - g0 - PR - 0.003, leafW, leafH, false, MAT.model, true);
  [leafL, leafR].forEach((l) => { l.position.y = FL + OP.win.y0 + g0 + PR + 0.005; l.position.z = ZW + 0.045; });
  // grill (behind the leaves) and mosquito mesh (between grill and leaves)
  const grill = new THREE.Group(); root.add(grill); { const ix0 = OP.win.x0 + g0 + PR, ix1 = OP.win.x1 - g0 - PR, y0 = FL + OP.win.y0 + g0 + PR, y1 = FL + OP.win.y1 - g0 - PR;
    for (let i = 1; i < 7; i++) { const x = lerp(ix0, ix1, i / 7); grill.add(span(x - 0.012, x + 0.012, y0, y1, ZW - 0.072, ZW - 0.048, steelMat, 0.004)); }
    [0.33, 0.67].forEach((k) => grill.add(span(ix0, ix1, lerp(y0, y1, k) - 0.012, lerp(y0, y1, k) + 0.012, ZW - 0.075, ZW - 0.045, steelMat, 0.004))); }
  const meshTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.strokeStyle = 'rgba(60,66,74,0.9)'; x.lineWidth = 1.4;
    for (let i = 0; i <= 256; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; })();
  const meshPl = new THREE.Mesh(new THREE.PlaneGeometry(winW - 2 * (g0 + PR), winH - 2 * (g0 + PR)), new THREE.MeshBasicMaterial({ map: meshTex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
  meshPl.position.set((OP.win.x0 + OP.win.x1) / 2, FL + (OP.win.y0 + OP.win.y1) / 2, ZW - 0.02); root.add(meshPl);

  // switch (latch side of the main door) and a cabinet clear of the door swing
  const sw = block(0.1, 0.15, 0.02, MAT.model, { r: 0.005, at: V(-3.6, FL + 1.15, ZF + 0.014) }); root.add(sw);
  const cab = span(-3.5, -2.85, FL, FL + 0.55, -1.6, -1.18, furnMat, 0.02); root.add(cab);
  // door swing arc printed on the floor (orange while it is the idea, chalk after)
  const hx = OP.door.x0 + g0 + PR + 0.005, hz = ZW + 0.06, R = shMainW;
  const arc = (color, w) => { const g = new THREE.Group(); const n = 18; for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI / 2, a1 = ((i + 1) / n) * Math.PI / 2;
    g.add(printLine(hx + R * Math.cos(a0), hz + R * Math.sin(a0), hx + R * Math.cos(a1), hz + R * Math.sin(a1), w, color, 0.999, FL + 0.005)); }
    g.add(printLine(hx, hz, hx, hz + R, w, color, 0.999, FL + 0.005)); root.add(g); return g; };
  const arcO = arc(PP.orange, 0.045), arcC = arc(PAL.ink, 0.03); arcC.position.y = 0.0006;

  // ---------- tape measure (orange housing) across the window ----------
  const tape = new THREE.Group(); root.add(tape); const TY = FL + 1.25, TZ = ZF + 0.07;
  const tapeBox = block(0.2, 0.2, 0.09, M.orange, { r: 0.03, at: V(OP.win.x0 - 0.16, TY, TZ) }); tape.add(tapeBox);
  const blade = block(1, 0.035, 0.008, tapeMat, { r: 0.002 }); blade.position.set(OP.win.x0, TY, TZ); tape.add(blade);
  const bladeHook = block(0.012, 0.06, 0.03, steelMat, { r: 0.002, at: V(OP.win.x1, TY, TZ) }); tape.add(bladeHook);

  // ---------- generic frame samples (front row) ----------
  const SAMPX = [-4.2, -2.6, -1.0, 0.6], SAMPZ = 2.2, SN = ['WOOD', 'STEEL', 'ALUMINIUM', 'uPVC'], SW = ['wood', 'steel', 'aluminium', 'uPVC'];
  const samples = [timberMat, steelMat, aluMat, upvcMat].map((m, i) => { const g = new THREE.Group(); g.position.set(SAMPX[i], 0, SAMPZ); root.add(g);
    g.add(span(-0.5, 0.5, 0, 0.06, -0.22, 0.22, MAT.concrete, 0.015)); const s = 0.8, p = 0.1, y0 = 0.06;
    g.add(span(-s / 2, -s / 2 + p, y0, y0 + s, -0.06, 0.06, m, 0.01), span(s / 2 - p, s / 2, y0, y0 + s, -0.06, 0.06, m, 0.01), span(-s / 2, s / 2, y0, y0 + p, -0.06, 0.06, m, 0.01), span(-s / 2, s / 2, y0 + s - p, y0 + s, -0.06, 0.06, m, 0.01));
    return g; });

  // ---------- TURN: water + air sneaking in (S35_3), rain tracking round the unsealed frame (S35_20) ----------
  const sneakW = flowLine([V(OP.win.x0 + 0.03, FL + OP.win.y1 + 0.35, ZF + 0.02), V(OP.win.x0 + 0.03, FL + OP.win.y0 + 0.2, ZF + 0.02), V(OP.win.x0 + 0.25, FL + OP.win.y0 - 0.3, ZF + 0.02)], { color: PP.water, width: 0.035, dash: 0.1, gap: 0.06, arrows: 1, opacity: 0.999 });
  const sneakA = flowLine([V(OP.win.x1 + 0.35, FL + OP.win.y1 - 0.15, ZF + 0.02), V(OP.win.x1 - 0.05, FL + OP.win.y1 - 0.3, ZF + 0.02), V(OP.win.x1 - 0.35, FL + OP.win.y1 - 0.25, ZF + 0.02)], { color: COL.chalk, width: 0.03, dash: 0.08, gap: 0.06, arrows: 1, opacity: 0.999 });
  const leak = flowLine([V(OP.win.x0 - 0.02, FL + OP.win.y1 + 0.45, ZF + 0.035), V(OP.win.x0 - 0.02, FL + OP.win.y1 - 0.2, ZF + 0.035), V(OP.win.x0 - 0.02, FL + OP.win.y0, ZF + 0.035), V(OP.win.x0 - 0.15, FL + OP.win.y0 - 0.45, ZF + 0.035)], { color: PP.water, width: 0.04, dash: 0.12, gap: 0.06, arrows: 2, opacity: 0.999 });
  root.add(sneakW, sneakA, leak);

  // rain behind the wall (first heavy rain)
  const drops = []; { const r = rng(35); for (let i = 0; i < 46; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(-6, 2.8, r()), lerp(-3.2, -2.2, r()), r(), 0.8 + r() * 0.5]; root.add(d); drops.push(d); } }

  // ---------- timing ----------
  const tOpen = at('S35_4', 'openings'), tMeas = at('S35_6', 'measure'), tMat = at('S35_9'), tDoorM = at('S35_13'), tBathD = at('S35_14'), tWinM = at('S35_15'), tFit = at('S35_16');
  const tFrame = at('S35_17', 'frames'), tLevel = at('S35_18', 'level'), tOut = at('S35_19', 'out'), tBack = Math.max(tOut + 2.2, tl.end('S35_19') - 0.2);
  const tJoint = at('S35_20', 'joint'), tRain = at('S35_20', 'rain'), tSeal = Math.max(tRain + 0.9, tl.end('S35_20') - 0.4), tAnch = at('S35_21', 'anchored');
  const tExtra = at('S35_22'), tGrill = at('S35_23', 'grills'), tMesh = at('S35_23', 'mesh'), tSwing = at('S35_23', 'opens'), tTest = at('S35_24');
  const tOC = at('S35_25', 'open'), tRain2 = at('S35_27', 'rain'), tEnd = at('S35_28');
  const sinkS = (t) => ease(prog(t, tDoorM - 0.2, 0.8));

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    room.visible = on;
    // orange outlines: all three on "openings" → off on "measure"; then one at a time (door, bath, window) during S35_13–15; window joint at S35_20
    const all = vis(tt, tOpen, tMeas, 0.35, 0.35);
    setOp(glow.door, Math.max(all, vis(tt, tDoorM, tBathD, 0.3, 0.3)));
    setOp(glow.bath, Math.max(all, vis(tt, tBathD, tWinM, 0.3, 0.3)));
    setOp(glow.win, Math.max(all, vis(tt, tWinM, tFit, 0.3, 0.3), vis(tt, tJoint, tSeal, 0.3, 0.25)));
    // sealant bead: four strips in sequence
    bead.children.forEach((c, i) => { const u = easeOut(prog(tt, tSeal + i * 0.18, 0.4)); c.visible = u > 0.01; c.scale.set(1, 1, Math.max(0.01, u)); });
    // window frame: snaps in on "frames", tips out of line on "out" and comes back
    pop(wf, tt, tFrame, 0.55, 0.6);
    { const tip = ease(prog(tt, tOut, 0.6)) * (1 - ease(prog(tt, tBack, 0.6))); wf.rotation.z = -3.2 * D2R * tip;
      const lv = vis(tt, tLevel - 0.3, tBack + 0.9, 0.35, 0.35); level.visible = lv > 0.02; level.scale.setScalar(Math.max(0.001, lv));
      bubble.position.x = 0.055 * tip; bubble.material = tip > 0.25 ? bubbleRed : bubbleTeal; }
    pop(dfMain, tt, tFrame + 0.5, 0.5, 0.6); pop(dfBath, tt, tFrame + 0.7, 0.5, 0.6);
    anchors.forEach((a, i) => { const u = easeOut(prog(tt, tAnch + i * 0.08, 0.35)); a.visible = u > 0.01; a.scale.setScalar(Math.max(0.001, u)); });
    // shutters: arrive on "extras"; door swings open on "opens" (stays open while the arc reads), every shutter opens + closes on the test
    const shIn = prog(tt, tExtra - 0.2, 0.5);
    [shMain, shBath, leafL, leafR].forEach((p, i) => { p.visible = shIn > 0 && on; p.scale.set(1, Math.max(0.001, easeOut(Math.min(1, shIn * 1.0 - i * 0.0))), 1); });
    const pulse = (t0, d) => Math.sin(Math.PI * Math.max(0, Math.min(1, (tt - t0) / d)));
    const aMain = Math.max(84 * ease(prog(tt, tSwing, 1.2)) * (1 - ease(prog(tt, tTest - 0.2, 1.1))), 80 * pulse(tOC, 2.4));
    shMain.rotation.y = -aMain * D2R;
    shBath.rotation.y = 75 * pulse(tOC + 0.5, 2.4) * D2R;
    const aWin = 70 * pulse(tOC + 1.0, 2.6); leafL.rotation.y = -aWin * D2R; leafR.rotation.y = aWin * D2R;
    // grill drops in, mesh slides in from behind the right pier
    { const u = prog(tt, tGrill, 0.6); grill.visible = u > 0; snap(grill, Math.max(0, Math.min(1, u)), { drop: 0.35, settle: 0.01 }); }
    { const u = ease(prog(tt, tMesh, 0.7)); meshPl.visible = u > 0.001; meshPl.position.x = (OP.win.x0 + OP.win.x1) / 2 + (1 - u) * (winW + 0.1); }
    pop(sw, tt, tSwing - 0.3, 0.4, 0.2); pop(cab, tt, tSwing - 0.1, 0.5, 0.5);
    { const a = vis(tt, tSwing, tTest, 0.4, 0.4); setOp(arcO, a); setOp(arcC, (on ? ease(prog(tt, tTest - 0.4, 0.4)) : 0) * vis(tt, tTest - 0.4, to, 0.01, 0.6) * 0.8); }
    // tape measure
    { const a = vis(tt, tMeas - 0.15, at('S35_9') - 0.2, 0.3, 0.4); tape.visible = a > 0.01; tapeBox.scale.setScalar(Math.max(0.001, a));
      const u = easeOut(prog(tt, tMeas + 0.2, 0.6)) * a; blade.visible = u > 0.01; blade.scale.x = Math.max(0.001, winW * u); blade.position.x = OP.win.x0 + winW * u / 2;
      bladeHook.visible = u > 0.95; }
    // samples: snap up on their word, sink at S35_13
    samples.forEach((g, i) => { const u = (tt - at('S35_10', SW[i])) / 0.5; const s = sinkS(tt); g.visible = on && u > 0 && s < 0.999; if (!g.visible) return; snap(g, Math.min(1, u), { drop: 0.8, settle: 0.02 }); g.scale.set(1, Math.max(0.001, 1 - s), 1); });
    // flows
    { const a = vis(tt, at('S35_3', 'water'), at('S35_4'), 0.3, 0.4); sneakW.visible = a > 0.01; sneakW.children.forEach((m) => (m.material.opacity = a)); }
    { const a = vis(tt, at('S35_3', 'air'), at('S35_4'), 0.3, 0.4); sneakA.visible = a > 0.01; sneakA.children.forEach((m) => (m.material.opacity = a)); }
    { const a = vis(tt, tRain, tSeal + 0.5, 0.3, 0.4); leak.visible = a > 0.01; leak.children.forEach((m) => (m.material.opacity = a)); }
    // first heavy rain behind the wall
    { const ra = vis(tt, tRain2, tEnd + 0.4, 0.4, 0.8); rainMat.opacity = 0.7 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 4.2 - ((((t * sp * 2.2 + ph * 4.2) % 4.2) + 4.2) % 4.2); d.position.set(x, y + FL, z); }); }
  }

  // ---------- 2D ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    // S35_2: what doors and windows decide
    [['light', 'LIGHT'], ['breeze', 'BREEZE'], ['security', 'SECURITY'], ['noise', 'NOISE']].forEach(([w, s], i) =>
      env.chip(s, [1150, 1290, 1448, 1641][i], 236, { a: vis(t, at('S35_2', w), at('S35_4'), 0.3, 0.4), size: 24 }));
    L(W3(OP.win.x0 + 0.03, FL + OP.win.y0 + 0.5, ZF), { dx: 150, dy: -170 }, 'WATER + AIR SNEAK IN', { side: 1, sub: 'IF THE FITTING IS CARELESS' }, vis(t, at('S35_3', 'water') + 0.3, at('S35_4'), 0.3, 0.4));
    // S35_4–5: openings fixed in the drawings
    L(W3((OP.door.x0 + OP.door.x1) / 2, FL + OP.door.y1 + 0.05, ZF), { dx: 60, dy: -150 }, 'OPENINGS', { side: 1, sub: 'SIZE + POSITION FROM THE DRAWINGS' }, vis(t, tOpen + 0.3, tMeas, 0.3, 0.3));
    // S35_6–8: measure; drawing size (dashed) vs real opening (teal)
    L(W3(OP.win.x0 - 0.16, TY + 0.1, TZ), { dx: -40, dy: -150 }, 'MEASURE ON SITE', { side: 1, sub: 'EVERY OPENING' }, vis(t, tMeas + 0.4, at('S35_7'), 0.3, 0.3));
    { const a = vis(t, at('S35_7'), tMat - 0.1, 0.4, 0.3); if (a > 0) { const e = 0.07, p = (x, y) => env.proj(W3(x, FL + y, ZF + 0.02));
        const c = [p(OP.win.x0 - e, OP.win.y0 - e), p(OP.win.x1 + e * 0.6, OP.win.y0 - e * 1.4), p(OP.win.x1 + e * 0.6, OP.win.y1 + e), p(OP.win.x0 - e, OP.win.y1 + e)];
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = COL.label; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); c.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke(); ctx.restore();
        L(c[2], { dx: 120, dy: -90 }, 'DRAWING SIZE', { side: 1 }, a); }
      const a2 = vis(t, at('S35_8', 'real'), tMat - 0.1, 0.3, 0.3); if (a2 > 0) { const p = (x, y) => env.proj(W3(x, FL + y, ZF + 0.02));
        const c = [p(OP.win.x0, OP.win.y0), p(OP.win.x1, OP.win.y0), p(OP.win.x1, OP.win.y1), p(OP.win.x0, OP.win.y1)];
        ctx.save(); ctx.globalAlpha *= a2; ctx.strokeStyle = COL.teal; ctx.lineWidth = 4; ctx.beginPath(); c.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke(); ctx.restore();
        L(c[1], { dx: 130, dy: 70 }, 'ORDER TO THE REAL SIZE', { side: 1, color: COL.teal }, a2); } }
    // S35_10–12: samples + questions
    const sOut = 1 - ease(prog(t, tDoorM - 0.4, 0.4));
    samples.forEach((g, i) => L(W3(SAMPX[i], 0.95, SAMPZ), { dx: 20 + i * 10, dy: -90 - (i % 2) * 46 }, SN[i], { side: 1 }, ease(prog(t, at('S35_10', SW[i]) + 0.35, 0.3)) * sOut));
    env.chip('NO SINGLE BEST', 1180, 236, { a: vis(t, at('S35_11'), tDoorM, 0.3, 0.4), size: 24, kind: 'chalk' });
    [['sun', 'SUN · RAIN · TERMITES'], ['care', 'CARE'], ['warranty', 'WARRANTY']].forEach(([w, s], i) => env.chip(s, [1180, 1180, 1310][i], [300, 362, 362][i], { a: vis(t, at('S35_12', w), tDoorM, 0.3, 0.4), size: 24 }));
    // S35_13–15: each opening, its need
    L(W3(OP.door.x1, FL + 1.2, ZF), { dx: 150, dy: -150 }, 'MAIN DOOR', { side: 1, sub: 'STRENGTH · GOOD LOCKS' }, vis(t, tDoorM + 0.3, tBathD, 0.3, 0.3));
    L(W3(OP.bath.x0, FL + 1.2, ZF), { dx: 130, dy: -150 }, 'BATHROOM DOOR', { side: 1, sub: 'MADE FOR WET AREAS' }, vis(t, tBathD + 0.3, tWinM, 0.3, 0.3));
    L(W3(OP.win.x1, FL + OP.win.y1, ZF), { dx: 140, dy: -110 }, 'MONSOON-SIDE WINDOW', { side: 1, sub: 'GOOD SEALS · DRIP EDGES' }, vis(t, tWinM + 0.3, tFit, 0.3, 0.3));
    // S35_17–19: plumb + level; out of line (red)
    L(W3(OP.win.x1 - 0.05, FL + OP.win.y1 - 0.05, ZW + 0.08), { dx: 110, dy: -120 }, 'FIXED FIRMLY', { side: 1, sub: 'PLUMB · SQUARE' }, vis(t, tFrame + 0.5, tLevel, 0.3, 0.3));
    { const a = vis(t, tLevel + 0.3, tOut, 0.3, 0.25); const q = env.proj(W3((OP.win.x0 + OP.win.x1) / 2, FL + OP.win.y0 + 0.16, ZW + 0.1));
      if (a > 0) { env.tick(q[0] + 40, q[1] - 40, 18, ease(prog(t, tLevel + 0.3, 0.45)) * a, COL.teal, 5); L(q, { dx: 150, dy: 90 }, 'SPIRIT LEVEL', { side: 1, color: COL.teal, sub: 'BUBBLE CENTRED' }, a); } }
    { const a = vis(t, tOut + 0.4, tBack + 0.2, 0.3, 0.3); if (a > 0) { const q0 = env.proj(W3(OP.win.x1 - 0.05, FL + OP.win.y0, ZW + 0.1)), q1 = env.proj(W3(OP.win.x1 - 0.05, FL + OP.win.y1, ZW + 0.1));
        ctx.save(); ctx.globalAlpha *= a * 0.9; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(q0[0], q0[1] + 30); ctx.lineTo(q1[0], q1[1] - 30); ctx.stroke(); ctx.restore();
        const q = env.proj(W3(OP.win.x1 - 0.1, FL + OP.win.y1 - 0.2, ZW + 0.1)); env.cross(q[0] + 36, q[1], 14, a, COL.red);
        L(q, { dx: 150, dy: -90 }, 'OUT OF LINE', { side: 1, color: COL.red, sub: 'SHUTTER RUBS OR LEAVES GAPS' }, a); } }
    // S35_20: joint, rain tracks in (red), sealed inside + out (teal)
    L(W3(OP.win.x1 + 0.03, FL + OP.win.y0 + 0.4, ZF + 0.02), { dx: 90, dy: -120 }, 'FRAME-TO-WALL JOINT', { side: 1 }, vis(t, tJoint + 0.3, tRain, 0.3, 0.3));
    L(W3(OP.win.x0 - 0.02, FL + OP.win.y0 + 0.3, ZF + 0.03), { dx: -60, dy: 170 }, 'UNSEALED · RAIN TRACKS IN', { side: 1, color: COL.red }, vis(t, tRain + 0.3, tSeal + 0.3, 0.3, 0.3));
    L(W3(OP.win.x1 + 0.03, FL + OP.win.y1 + 0.03, ZF + 0.04), { dx: 90, dy: -120 }, 'SEALED · INSIDE AND OUT', { side: 1, color: COL.teal }, vis(t, tSeal + 0.5, tSeal + 2.6, 0.3, 0.3));
    // S35_21: anchoring (teal: who answers)
    L(W3(OP.door.x1 - 0.06, FL + 0.95, ZW + 0.12), { dx: 100, dy: -130 }, 'ANCHORING', { side: 1, color: COL.teal, sub: 'ASK YOUR ENGINEER · HEAVY DOORS' }, vis(t, tAnch + 0.3, tExtra, 0.3, 0.3));
    // S35_23: grill, mesh, swing clear of furniture + switch
    L(W3(OP.win.x0 + 0.5, FL + OP.win.y1 - 0.2, ZW - 0.06), { dx: 150, dy: -150 }, 'GRILL · SECURITY', { side: 1 }, vis(t, tGrill + 0.4, tSwing, 0.3, 0.3));
    L(W3(OP.win.x1 - 0.3, FL + OP.win.y0 + 0.3, ZW - 0.02), { dx: 150, dy: 60 }, 'MESH · MOSQUITOES', { side: 1 }, vis(t, tMesh + 0.5, tSwing + 0.6, 0.3, 0.3));
    L(W3(hx + R * 0.7, FL + 0.01, hz + R * 0.7), { dx: 160, dy: 110 }, 'WHICH WAY IT OPENS', { side: 1 }, vis(t, tSwing + 0.4, tTest, 0.3, 0.3));
    { const a = vis(t, at('S35_23', 'furniture') + 0.2, tTest, 0.3, 0.3); const q = env.proj(W3(-3.17, FL + 0.6, -1.4)); if (a > 0) { env.tick(q[0], q[1] - 30, 16, a, COL.teal, 4); L(q, { dx: 150, dy: -170 }, 'CLEAR OF FURNITURE', { side: 1, color: COL.teal }, a); } }
    { const a = vis(t, at('S35_23', 'switch') + 0.1, tTest + 0.4, 0.3, 0.3); const q = env.proj(W3(-3.6, FL + 1.25, ZF + 0.03)); if (a > 0) { env.tick(q[0] + 4, q[1] - 30, 16, a, COL.teal, 4); L(q, { dx: 170, dy: -110 }, 'CLEAR OF THE SWITCH', { side: 1, color: COL.teal }, a); } }
    // S35_25–26: test (teal checks)
    [['smoothly', 'MOVES SMOOTHLY'], ['latch', 'LATCHES EASILY'], ['tight', 'SITS TIGHT WHEN SHUT']].forEach(([w, s], i) => { const a = vis(t, at('S35_26', w), at('S35_27'), 0.3, 0.4); if (a <= 0) return;
      const y = 236 + i * 60; const cw = env.chip(s, 1210, y, { a, size: 24, kind: 'teal' }); env.tick(1180, y, 13, ease(prog(t, at('S35_26', w), 0.45)) * a, COL.teal, 4); });
    // S35_27: look around every frame for damp
    { const a = vis(t, at('S35_27', 'damp') - 0.3, tEnd + 0.2, 0.3, 0.4); const pts = [W3((OP.door.x0 + OP.door.x1) / 2, FL + 0.9, ZF), W3((OP.win.x0 + OP.win.x1) / 2, FL + 1.25, ZF), W3((OP.bath.x0 + OP.bath.x1) / 2, FL + 0.85, ZF)];
      pts.forEach((p, i) => env.ring(p, t, at('S35_27', 'damp') + i * 0.25, COL.teal, 20, 110));
      L(pts[2], { dx: 150, dy: -170 }, 'LOOK FOR DAMP', { side: 1, color: COL.teal, sub: 'AROUND EVERY FRAME' }, a); }
    // S35_28: bridge
    env.chip('NEXT · PART 8 · FINISHES', 1180, 250, { a: vis(t, at('S35_28', 'finishes') - 0.4, to + 1, 0.4, 0.3), size: 24, kind: 'chalk' });
  }

  const wx = (OP.win.x0 + OP.win.x1) / 2;
  return {
    from, to, update, draw,
    verbs: ['HOLD', 'SNAP', 'TURN'],
    keys: [
      K(from, N, { dx: -1.6, fy: 1.1, fz: -1.4, yaw: -24, pitch: 24, dist: 27, tx: 1200, ty: 560 }),
      K(at('S35_3'), N, { dx: -1.6, fy: 1.1, fz: -1.4, yaw: -23, pitch: 23, dist: 24, tx: 1200, ty: 560 }),
      K(tOpen, N, { dx: -1.8, fy: 1.1, fz: -1.5, yaw: -22, pitch: 22, dist: 22, tx: 1200, ty: 560 }),
      K(tMeas, N, { dx: wx, fy: FL + 1.25, fz: -1.6, yaw: -16, pitch: 15, dist: 12.5, tx: 1280, ty: 520 }),
      K(at('S35_8'), N, { dx: wx, fy: FL + 1.25, fz: -1.6, yaw: -16, pitch: 15, dist: 12, tx: 1280, ty: 520 }),
      K(tMat, N, { dx: -1.6, fy: 0.6, fz: 0.4, yaw: -20, pitch: 30, dist: 24, tx: 1200, ty: 520 }),
      K(at('S35_12') + 2, N, { dx: -1.6, fy: 0.6, fz: 0.4, yaw: -20, pitch: 29, dist: 23, tx: 1200, ty: 520 }),
      K(tDoorM, N, { dx: -2.0, fy: 1.0, fz: -1.6, yaw: -22, pitch: 21, dist: 19.5, tx: 1190, ty: 560 }),
      K(tWinM + 1.5, N, { dx: -2.0, fy: 1.0, fz: -1.6, yaw: -22, pitch: 21, dist: 19, tx: 1190, ty: 560 }),
      K(tFit, N, { dx: wx, fy: FL + 1.2, fz: -1.6, yaw: -16, pitch: 15, dist: 12.5, tx: 1260, ty: 540 }),
      K(tJoint, N, { dx: wx, fy: FL + 1.2, fz: -1.6, yaw: -16, pitch: 15, dist: 12, tx: 1260, ty: 540 }),
      K(tSeal + 1.2, N, { dx: wx, fy: FL + 1.2, fz: -1.6, yaw: -16, pitch: 15, dist: 12, tx: 1260, ty: 540 }),
      K(Math.max(tAnch + 0.2, tSeal + 2.4), N, { dx: (OP.door.x0 + OP.door.x1) / 2 + 0.3, fy: FL + 1.0, fz: -1.6, yaw: -18, pitch: 16, dist: 12.5, tx: 1260, ty: 540 }),
      K(tExtra, N, { dx: wx, fy: FL + 1.2, fz: -1.6, yaw: -16, pitch: 16, dist: 13, tx: 1260, ty: 540 }),
      K(tMesh + 1.1, N, { dx: wx, fy: FL + 1.2, fz: -1.6, yaw: -16, pitch: 16, dist: 12.5, tx: 1260, ty: 540 }),
      K(Math.max(tSwing - 0.2, tMesh + 2.3), N, { dx: -3.8, fy: 0.6, fz: -1.1, yaw: -18, pitch: 34, dist: 14.5, tx: 1160, ty: 560 }),
      K(tTest, N, { dx: -1.8, fy: 1.0, fz: -1.4, yaw: -22, pitch: 23, dist: 20, tx: 1190, ty: 560 }),
      K(tRain2, N, { dx: -1.6, fy: 1.3, fz: -1.6, yaw: -22, pitch: 26, dist: 23, tx: 1200, ty: 580 }),
      K(tEnd, N, { dx: -1.4, fy: 1.1, fz: -1.4, yaw: -24, pitch: 25, dist: 27, tx: 1200, ty: 560 }),
      K(Math.max(tEnd + 1.3, to - 0.2), N, { dx: -1.4, fy: 1.1, fz: -1.4, yaw: -24, pitch: 25, dist: 28, tx: 1200, ty: 560 }),
    ],
    heads: [
      [from, 'Touched every *day*.', 'Doors and windows decide light, breeze, security and noise.'],
      [at('S35_3'), 'Where water *sneaks* in.', 'If the fitting is careless.'],
      [at('S35_4'), 'Start with the *openings*.', 'Sizes and positions fixed in your drawings.'],
      [tMeas, '*Measure* every opening.', 'Walls are never perfectly true. Order to the real size.'],
      [tMat, 'Next, *material*.', 'Wood, steel, aluminium, uPVC. There is no single best.'],
      [at('S35_12'), 'Ask the right *questions*.', 'Sun, rain and termites where you live. Care. Warranty.'],
      [tDoorM, 'Each opening, its *need*.', 'Main door, bathroom door, monsoon-side window.'],
      [tFit, 'Fixed firmly and *plumb*.', 'Square in the wall. Check with a spirit level.'],
      [at('S35_19'), 'Out of line *rubs*.', 'The shutter rubs or leaves gaps.'],
      [at('S35_20'), 'Seal the *joint*.', 'Inside and out, or rain tracks in around it.'],
      [at('S35_21'), 'Ask how it is *anchored*.', 'Especially for heavy doors.'],
      [tExtra, 'Think about the *extras*.', 'Grills, mesh, and which way each shutter opens.'],
      [tTest, '*Test* before you accept.', 'Open and close every door and window.'],
      [at('S35_27'), 'Check after the first *rain*.', 'Look around every frame for damp.'],
      [tEnd, 'Ready for its *finishes*.', 'Services sealed inside the walls.'],
    ],
    figs: [
      [from, 'Station 35 · one room wall, three openings · not to scale'],
      [tMat, 'Frame materials · generic samples · none is best'],
      [tFit, 'Window frame fitting · spirit level check · not to scale'],
      [tExtra, 'Grill, mesh and door swing · not to scale'],
      [tTest, 'Open, close, latch · every door and window'],
    ],
    notes: [
      [at('S35_10'), tFit, '[CONFIRM MATERIAL FOR YOUR CLIMATE AND TERMITES WITH YOUR FABRICATOR]'],
      [at('S35_20'), tExtra, '[CONFIRM FRAME ANCHORING AND SEALING WITH YOUR ENGINEER]'],
    ],
    words: ['openings', 'measure', 'real', 'best', 'plumb', 'level', 'sealing', 'engineer', 'grills', 'mesh', 'damp', 'finishes'],
  };
}
