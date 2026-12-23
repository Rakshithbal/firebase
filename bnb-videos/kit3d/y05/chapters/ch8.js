// Y05 chapter 8 — Other rooms: pooja, stairs and toilets (S8_1 … S8_8).
// Beats: the compass ring glows under the plan (zone grid) → pooja corner: NE zone + the pooja room glow, a soft daylight patch, calm
// → staircase: S / W / SW zones + the stairs glow; a red ghost stair through the middle of the living room is crossed out, the real one goes teal
// → toilets: the NE zone shows red ("usually advised away"), the real toilets on the north side glow; exhaust vents glow on the outer wall and
// one stacked pipe drops to a drain line → pull back: "Ask your consultant · let your architect make it work".
// Tone: traditional guidance, practical first. No deity images, no religious symbols — the pooja corner is just a calm, glowing corner.
export default function (env) {
  const { THREE, U, tl, W, WL, BRAND, ov, O, ctx, stage } = env;
  const S = (id) => tl.start(id), wd = (id, w) => tl.word(id, w);
  const from = S('S8_1') - 0.4, to = S('S9_1') - 0.4;
  const t1 = S('S8_1'), t2 = S('S8_2'), t3 = S('S8_3'), t4 = S('S8_4'), t5 = S('S8_5'), t6 = S('S8_6'), t7 = S('S8_7'), t8 = S('S8_8');
  const tPooja = wd('S8_2', 'pooja'), tNE = wd('S8_2', 'northeast') > t2 ? wd('S8_2', 'northeast') : t2 + 3.6;
  const tCalm = wd('S8_3', 'calm'), tAway = wd('S8_3', 'away'), tLight = wd('S8_3', 'light');
  const tStair = wd('S8_4', 'staircase'), tSouth = wd('S8_4', 'south'), tWest = wd('S8_4', 'west');
  const tReach = wd('S8_5', 'reach'), tCut = wd('S8_5', 'cut'), tLiving = wd('S8_5', 'living');
  const tToil = wd('S8_6', 'toilets'), tAwayNE = wd('S8_6', 'away');
  const tWin = wd('S8_7', 'window'), tExh = wd('S8_7', 'exhaust'), tPipes = wd('S8_7', 'pipes'), tDrain = wd('S8_7', 'drainage');
  const tAsk = wd('S8_8', 'consultant'), tArch = wd('S8_8', 'architect');
  const TEAL = '#2FA39A', RED = '#D93A2B', BLUE = '#3B7FC4';

  // ---- floor glow plates on the house (just above the floors, as in Y02)
  const glowMat = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  function plate(x0, y0, x1, y1, z, color) { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.5, 0.05, y1 - y0 - 0.5), glowMat(color));
    m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 3; m.visible = false; env.house.root.add(m); return m; }
  const pooja = plate(24, 4, 29, 9, 0.72, BRAND.orange);
  const daylight = plate(25.2, 4.6, 28.6, 7.2, 0.78, '#FFF0C8');          // soft daylight patch by the pooja window
  const stairs = plate(1, 14, 7, 25, 0.72, BRAND.orange);
  const toilets = [plate(24, 14, 29, 20, 0.72, BLUE), plate(24, 20, 29, 25, 0.72, BLUE)];
  const kitchenN = plate(1, 4, 11, 14, 0.72, '#8E7B6A');                   // kitchen + toilet, dimmed, for "away from noise"
  const set = (m, a, op = 0.55) => { m.visible = a > 0.01; m.material.opacity = op * U.clamp(a); };

  // ---- red ghost stair through the middle of the living room (a mistake, crossed out)
  const ghost = new THREE.Group(); env.house.root.add(ghost); ghost.visible = false;
  const ghostMat = new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.75, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
  for (let k = 0; k < 7; k++) { const h = 0.55 * (k + 1); const st = new THREE.Mesh(new THREE.BoxGeometry(3.2, h, 0.95), ghostMat); st.position.copy(W(17.5, 12.6 - k * 0.95, h / 2)); ghost.add(st); }

  // ---- exhaust vents on the toilets' outer (north) wall + one stacked pipe to a drain line along the side
  const ventMat = new THREE.MeshStandardMaterial({ color: '#F3E3CF', roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0 });
  const vents = [17, 22.5].map((y) => { const v = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 1.4), ventMat); v.position.copy(W(29.45, y, 4.1)); v.castShadow = true; v.visible = false; env.house.root.add(v); return v; });
  const pipe = ov.pipe([[28.3, 22.6, 4.8], [28.3, 22.6, 2.4], [28.3, 22.6, 0.6], [29.9, 22.6, 0.35], [29.9, 14, 0.3], [29.9, 2.2, 0.3]], BLUE, 0.3);

  // ---- camera helper: put plan point P at screen (X, Y) for a held framing (rig target = world origin = plot centre on the ground)
  const cam = new THREE.PerspectiveCamera(16, 1920 / 1080, 20, 4000);
  function at(P, X, Y, s, yaw, pitch) { const el = Math.PI / 2 - pitch, d = 1080 / (s * 2 * Math.tan(THREE.MathUtils.degToRad(8)));
    cam.position.set(d * Math.cos(el) * -Math.sin(yaw), d * Math.sin(el), d * Math.cos(el) * Math.cos(yaw)); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const p = WL(...P).project(cam), px = (p.x + 1) * 960, py = (1 - p.y) * 540; return { s, yaw, pitch, tx: 960 + (X - px), ty: 540 + (Y - py) }; }
  const WHOLE = { s: 14.2, yaw: -0.8, pitch: 0.86, tx: 1180, ty: 600 }, WHOLE2 = { s: 14.8, yaw: -0.84, pitch: 0.86, tx: 1180, ty: 600 };
  const POOJA = at([26.5, 6.5, 0], 1250, 600, 34, -0.72, 0.8), POOJA2 = at([26.5, 6.5, 0], 1250, 600, 36, -0.78, 0.8);
  const STAIR = at([8, 16, 0], 1230, 600, 26, -0.95, 0.78), STAIR2 = at([9, 15, 0], 1230, 600, 27.5, -1.0, 0.78);
  const TOIL = at([26.5, 20, 2], 1250, 590, 30, -0.55, 0.86), TOIL2 = at([26.5, 19.5, 2], 1250, 590, 31.5, -0.6, 0.86);
  const END = { s: 14, yaw: -0.82, pitch: 0.86, tx: 1180, ty: 600 }, END2 = { s: 14.5, yaw: -0.86, pitch: 0.86, tx: 1180, ty: 600 };
  const H = env.HOLD;
  const keys = [
    H(from + 0.9, WHOLE), H(t2 - 0.3, WHOLE2),                 // the compass ring under the plan
    H(tPooja + 1.0, POOJA), H(t4 - 0.6, POOJA2),               // pooja corner, NE
    H(tStair + 0.9, STAIR), H(t6 - 0.6, STAIR2),               // staircase + the ghost stair in the living room
    H(tToil + 1.0, TOIL), H(t8 - 0.5, TOIL2),                  // toilets, vents, stacked pipe
    H(t8 + 1.0, END), H(to + 0.4, END2),                       // pull back
  ];

  const live = (t) => t >= from - 0.05 && t < to + 0.05;
  const fo = (t) => 1 - U.prog(t, to - 0.7, to);
  function update(t) {
    [pooja, daylight, stairs, ...toilets, kitchenN].forEach((m) => (m.visible = false)); ghost.visible = false; vents.forEach((v) => (v.visible = false));
    if (!live(t)) { pipe.set(0); return; }
    const f = fo(t);
    // compass ring: the zone grid shows under the plan, the ring turns a touch and settles
    const ring = U.prog(t, t1 - 0.1, t1 + 0.8) * (1 - U.prog(t, t2 + 0.3, t2 + 1.2));
    env.Z.grid(ring); env.rose.rotate(0.22 * Math.sin(Math.PI * U.prog(t, t1, t2 + 0.6)));
    // pooja: NE zone + the room glow, then a calm daylight patch
    const pz = U.prog(t, tNE - 0.2, tNE + 0.4) * (1 - U.prog(t, t4 - 0.6, t4));
    env.Z.glow('NE', pz * 0.8);
    set(pooja, U.prog(t, tPooja - 0.1, tPooja + 0.5) * (1 - U.prog(t, t4 - 0.6, t4)), 0.5 + 0.08 * Math.sin(t * 2.4));
    set(daylight, U.prog(t, tLight - 0.4, tLight + 0.6) * (1 - U.prog(t, t4 - 0.6, t4)), 0.7);
    set(kitchenN, U.prog(t, tAway, tAway + 0.4) * (1 - U.prog(t, tLight, tLight + 0.6)), 0.35);
    set(toilets[0], U.prog(t, tAway, tAway + 0.4) * (1 - U.prog(t, tLight, tLight + 0.6)), 0.3);
    if (t > tLight - 0.4 && t < t4) env.house.glowWindows(0.9 * U.prog(t, tLight - 0.4, tLight + 0.4));
    // staircase: S / W / SW zones, the stairs glow; a ghost stair through the living room is crossed out; the real one goes teal
    const sz = U.prog(t, tSouth - 0.2, tWest + 0.4) * (1 - U.prog(t, t5 - 0.3, t5 + 0.4));
    ['S', 'SW', 'W'].forEach((n, i) => env.Z.glow(n, sz * (0.55 + 0.25 * (n === 'SW')) * U.prog(t, tSouth + i * 0.35, tSouth + i * 0.35 + 0.4)));
    const sg = U.prog(t, tStair - 0.1, tStair + 0.5) * (1 - U.prog(t, t6 - 0.5, t6));
    stairs.material.color.set(t > tReach - 0.2 ? TEAL : BRAND.orange); set(stairs, sg, 0.55);
    const gh = U.prog(t, tCut - 0.3, tCut + 0.3) * (1 - U.prog(t, tLiving + 1.4, tLiving + 2.0));
    ghost.visible = gh > 0.01; ghostMat.opacity = 0.75 * gh; ghost.scale.y = Math.max(0.001, U.easeOut(U.prog(t, tCut - 0.3, tCut + 0.3)));
    // toilets: NE in red (usually advised away), then the real toilets glow; vents + one stacked pipe to the drain line
    env.Z.glow('NE', U.prog(t, tAwayNE - 0.2, tAwayNE + 0.3) * (1 - U.prog(t, t7, t7 + 0.6)) * 0.9, RED);
    const tg = U.prog(t, tToil - 0.1, tToil + 0.5) * (1 - U.prog(t, t8 + 0.4, t8 + 1.0)) * f;
    toilets.forEach((m) => { m.material.color.set(BLUE); set(m, tg, 0.5); });
    const vg = U.prog(t, tWin - 0.2, tExh + 0.3) * (1 - U.prog(t, t8 + 0.4, t8 + 1.0)) * f;
    vents.forEach((v) => { v.visible = vg > 0.01; v.scale.setScalar(Math.max(0.001, U.easeOut(vg))); }); ventMat.emissiveIntensity = 0.9 * vg + 0.6 * U.bump(t, tExh + 0.2, 0.4);
    pipe.set(U.prog(t, tPipes - 0.2, tDrain + 0.4) * (1 - U.prog(t, t8 + 0.4, t8 + 1.0)) * f, 0.5 + 0.8 * U.bump(t, tDrain + 0.5, 0.5));
    // pull back: the compass ring once more under the whole plan
    env.Z.grid(0.6 * U.prog(t, t8 + 0.6, t8 + 1.4) * f);
  }

  // dark-glass card on the left: big line, sub-line, and (for direction lines) a small "confirm with your consultant"
  function info(t, a, b, big, small, note) {
    const al = U.prog(t, a, a + 0.35) * (1 - U.prog(t, b - 0.35, b)); if (al <= 0) return;
    const e = U.easeOut(U.prog(t, a, a + 0.4)); ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 780, note ? 218 : 180, al);
    O.text(big, 110, 368, 62, env.INK, 700, 'left', al, 'Cormorant'); ctx.fillStyle = BRAND.orange; ctx.globalAlpha = al; ctx.fillRect(110, 408, 90 * e, 4);
    O.text(small, 110, 444, 24, '#FFD2B0', 800, 'left', al, 'Inter', 5);
    if (note) O.text(note, 110, 486, 20, 'rgba(255,240,225,0.75)', 600, 'left', al, 'Inter', 1);
    ctx.restore(); }
  const NOTE = 'traditional guidance · confirm with your consultant';
  function cross(p, a) { if (a <= 0) return; const r = 46 * U.easeOut(a); ctx.save(); ctx.globalAlpha *= Math.min(1, a * 1.4); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p[0] - r, p[1] - r); ctx.lineTo(p[0] + r, p[1] + r); ctx.moveTo(p[0] + r, p[1] - r); ctx.lineTo(p[0] - r, p[1] + r); ctx.stroke(); ctx.restore(); }

  function draw(t) {
    if (!live(t)) return;
    env.chapterCard(t, 8, 'Pooja, stairs, toilets', from + 0.4);
    // pooja
    info(t, tPooja - 0.1, tCalm - 0.3, 'Pooja corner', 'OFTEN NORTH-EAST', NOTE);
    info(t, tCalm - 0.2, t4 - 0.2, 'Calm, clean, a little light', 'AWAY FROM TOILET + KITCHEN NOISE');
    { const a = U.prog(t, tNE, tNE + 0.3) * (1 - U.prog(t, t3 - 0.2, t3 + 0.2)); const p = env.scr(26.5, 6.5, 3); O.tag('NE', p[0], p[1] - 70, 30, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, tNE, BRAND.orange, 14, 130); }
    { const a = U.prog(t, tLight - 0.3, tLight + 0.2) * (1 - U.prog(t, t4 - 0.5, t4)); const p = env.scr(27, 6, 1); O.tag('a little daylight', p[0] + 20, p[1] + 64, 28, '#5A2A12', '#FFF0C8', a, U.backOut(a)); }
    // staircase
    info(t, tStair - 0.1, tReach - 0.3, 'Staircase', 'OFTEN SOUTH · WEST · SOUTH-WEST', NOTE);
    info(t, tReach - 0.2, t6 - 0.2, 'Easy to reach, well lit', 'NOT THROUGH THE MIDDLE OF THE LIVING');
    { const a = U.prog(t, tCut, tCut + 0.4) * (1 - U.prog(t, tLiving + 1.4, tLiving + 2.0)); const p = env.scr(17.5, 9.5, 2.5); cross(p, U.prog(t, tCut + 0.5, tCut + 0.9) * a);
      O.tag('✗ through the living room', p[0], p[1] - 86, 28, '#fff', RED, a, U.backOut(a)); }
    { const a = U.prog(t, tReach, tReach + 0.4) * (1 - U.prog(t, t6 - 0.5, t6)); const p = env.scr(4, 19.5, 3); O.tag('✓ easy to reach · well lit', p[0], p[1] - 70, 28, '#fff', TEAL, a, U.backOut(a)); }
    // toilets
    info(t, tToil - 0.1, tWin - 0.3, 'Toilets', 'USUALLY AWAY FROM NORTH-EAST', NOTE);
    info(t, tWin - 0.2, t8 - 0.2, 'Window or exhaust · pipes in line', 'EASY TO MAINTAIN');
    { const a = U.prog(t, tAwayNE, tAwayNE + 0.3) * (1 - U.prog(t, t7, t7 + 0.5)); const p = env.scr(25.5, 7.5, 2); O.tag('usually advised away from NE', p[0] + 10, p[1] - 60, 26, '#fff', RED, a, U.backOut(a)); }
    { const a = U.prog(t, tExh, tExh + 0.3) * (1 - U.prog(t, t8 - 0.4, t8)); const p = env.scr(29.5, 17, 4.6); O.tag('exhaust to the outside', p[0] + 20, p[1] - 56, 26, '#fff', BRAND.orange, a, U.backOut(a)); }
    { const a = U.prog(t, tDrain, tDrain + 0.3) * (1 - U.prog(t, t8 - 0.2, t8 + 0.2)); const p = env.scr(29.9, 12, 0.4); O.tag('one line to the drain', p[0] + 30, p[1] + 40, 26, '#fff', BLUE, a, U.backOut(a)); }
    // close
    info(t, t8 - 0.1, to - 0.1, 'Ask your consultant', 'LET YOUR ARCHITECT MAKE IT WORK');
  }

  return { from, to, keys, update, draw, words: ['pooja', 'northeast', 'calm', 'light', 'staircase', 'reach', 'lit', 'living', 'toilets', 'window', 'exhaust', 'pipes', 'drainage', 'consultant', 'architect'] };
}
