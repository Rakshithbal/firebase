// Y02 chapter 3 — First floor (S3_1 … S3_9).
// Beats: the first floor settles onto the ground floor → upstairs bedrooms light up one by one (quiet, away from the road)
// → windows on two sides glow, cross-breeze arrows through the front bedroom → "stack the bathrooms": the first floor lifts,
// both toilets glow blue, one straight blue pipe drops through them → the floor seats again, the family lounge at the top of the
// stairs glows → a balcony slides out over the entrance with a glass rail, its shade grows on the ground below.
export default function (env) {
  const { THREE, U, tl, W, BRAND, ov, O, ctx, smooth, upper, upperY0 } = env;
  const S = (id) => tl.start(id), wd = (id, w) => tl.word(id, w);
  const from = S('S3_1') - 0.4, to = S('S4_1') - 0.4;
  const t1 = S('S3_1'), t2 = S('S3_2'), t3 = S('S3_3'), t4 = S('S3_4'), t5 = S('S3_5'), t6 = S('S3_6'), t7 = S('S3_7'), t8 = S('S3_8'), t9 = S('S3_9');
  const tBed = wd('S3_2', 'bedrooms'), tWin = wd('S3_3', 'window'), tSides = wd('S3_3', 'sides'), tStack = wd('S3_4', 'stack'),
    tPipes = wd('S3_6', 'pipes'), tLine = wd('S3_6', 'line'), tLounge = wd('S3_7', 'lounge'), tBal = wd('S3_8', 'balcony'), tShade = wd('S3_9', 'shades');
  const BLUE = '#3B7FC4', LIFT_FT = 12;

  // ---- glow planes on the upper floor (children of the upper storey so they move with it); local = W(x, y, z) relative to the storey
  const glowMat = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  function plate(parent, x0, y0, x1, y1, z, color) { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.6, 0.05, y1 - y0 - 0.6), glowMat(color));
    m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 3; m.visible = false; parent.add(m); return m; }
  const upBeds = [[2, 5, 17, 18], [2, 18, 14, 27], [2, 27, 16, 37]].map((r) => plate(upper.group, ...r, 0.45, BRAND.orange));
  const upLounge = plate(upper.group, 14, 13, 28, 27, 0.45, BRAND.orange);
  const upToilet = plate(upper.group, 16, 27, 28, 37, 0.45, BLUE);
  const groundToilet = plate(env.house.root, 16, 27, 28, 37, 0.45, BLUE);

  // cross-breeze arrows through the front bedroom upstairs (window side to window side)
  const breeze = [9, 13].map((y) => { const a = ov.arrow([0.5, y, 3.2], [18.5, y, 3.2], BRAND.orange, 0.2); a.g.removeFromParent(); upper.group.add(a.g); return a; });

  // ---- stacked pipe: one straight blue line from above the upper toilet down through the ground toilet (house root, sized for the lift)
  const pipe = ov.pipe([[24.5, 34.5, 10 + LIFT_FT + 4.5], [24.5, 34.5, 10 + LIFT_FT + 0.3], [24.5, 34.5, 5], [24.5, 34.5, 0.25]], BLUE, 0.42);

  // ---- balcony: rounded slab cantilevered at the first-floor level over the entrance, glass rail, shade on the ground
  const bal = new THREE.Group(); bal.position.copy(W(9.5, 5, 0)); bal.visible = false; upper.group.add(bal);
  { const RB = (w, h, d, r) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: '#EADCC8', roughness: 0.6 }));
    const slab = RB(14, 0.9, 3.8); slab.position.set(0, -0.45, 1.9); slab.castShadow = slab.receiveShadow = true; bal.add(slab);
    const railMat = new THREE.MeshStandardMaterial({ color: '#CFEFF0', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.6, depthWrite: false });
    const rail = new THREE.Mesh(new THREE.BoxGeometry(14, 3, 0.15), railMat); rail.position.set(0, 1.5, 3.7); bal.add(rail);
    [[-6.9, 1.9], [6.9, 1.9]].forEach(([x, z]) => { const side = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3, 3.8), railMat); side.position.set(x, 1.5, z); bal.add(side); });
    const cap = RB(14.2, 0.22, 0.34); cap.position.set(0, 3.05, 3.7); bal.add(cap);
    env.mono(slab); cap.material = new THREE.MeshStandardMaterial({ color: BRAND.orange, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.5, roughness: 0.4 }); }
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.8), new THREE.MeshBasicMaterial({ color: '#5A2A12', transparent: true, opacity: 0, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.copy(W(9.5, 3.1, 0.35)); shade.renderOrder = 2; shade.visible = false; env.house.root.add(shade);

  const out = (t) => 1 - U.prog(t, to - 0.6, to);
  const live = (t) => t >= from - 0.05 && t < to + 0.05;

  function update(t) {
    const on = live(t), fo = out(t);
    [...upBeds, upLounge, upToilet, groundToilet].forEach((m) => (m.visible = false)); bal.visible = false; shade.visible = false;
    if (!on) { breeze.forEach((a) => a.set(0)); pipe.set(0); return; }
    env.setCity(0.3);
    // the first floor floats down and settles at the start, then lifts for the stacked-bathroom beat and seats again for the lounge
    const settle = 1 - smooth(U.prog(t, from, t1 + 0.9));
    const lift = smooth(U.prog(t, tStack - 0.2, tStack + 1.1)) * (1 - smooth(U.prog(t, t7 - 0.3, t7 + 0.9)));
    upper.group.position.y = upperY0 + (14 * settle + LIFT_FT * lift) * env.FT;
    // bedrooms light up one by one
    upBeds.forEach((m, i) => { const a = U.prog(t, tBed + i * 0.4, tBed + i * 0.4 + 0.4) * (1 - U.prog(t, t4 - 0.4, t4)); m.visible = a > 0.01; m.material.opacity = 0.5 * a * fo; });
    // windows on two sides + cross breeze
    const wg = U.prog(t, tWin - 0.1, tWin + 0.4) * (1 - U.prog(t, t4 - 0.5, t4));
    env.house.glowWindows(1.5 * wg * fo);
    breeze.forEach((a, i) => a.set(U.prog(t, tSides + i * 0.25, tSides + i * 0.25 + 1.0) * (1 - U.prog(t, t4 - 0.5, t4))));
    // stacked bathrooms: both toilets glow blue, one straight pipe draws down through them
    const wet = U.prog(t, t5 - 0.2, t5 + 0.4) * (1 - U.prog(t, t7 - 0.5, t7));
    [upToilet, groundToilet].forEach((m) => { m.visible = wet > 0.01; m.material.opacity = 0.6 * wet; });
    pipe.set(U.prog(t, tPipes - 0.2, tLine + 0.2) * (1 - U.prog(t, t7 - 0.6, t7 - 0.1)), 0.6 + 0.9 * U.bump(t, tLine + 0.3, 0.5));
    // family lounge at the top of the stairs
    const lo = U.prog(t, tLounge - 0.1, tLounge + 0.4) * (1 - U.prog(t, t8 - 0.3, t8 + 0.2));
    upLounge.visible = lo > 0.01; upLounge.material.opacity = (0.48 + 0.12 * Math.sin(t * 3)) * lo;
    // balcony slides out over the entrance; its shade grows on the ground below
    const bp = U.easeOut(U.prog(t, tBal - 0.1, tBal + 0.9)) * fo; bal.visible = bp > 0.01; bal.scale.set(1, 1, Math.max(0.001, bp));
    const sh = U.prog(t, tShade - 0.2, tShade + 0.8) * fo; shade.visible = sh > 0.01; shade.material.opacity = 0.35 * sh;
  }

  // dark-glass text card on the left; the house is framed right
  function info(t, a, b, big, small, col = env.INK) {
    const al = U.prog(t, a, a + 0.35) * (1 - U.prog(t, b - 0.35, b)); if (al <= 0) return;
    const e = U.easeOut(U.prog(t, a, a + 0.4)); ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 780, 180, al);
    O.text(big, 110, 368, 62, col, 700, 'left', al, 'Cormorant'); ctx.fillStyle = BRAND.orange; ctx.globalAlpha = al; ctx.fillRect(110, 408, 90 * e, 4);
    O.text(small, 110, 444, 24, '#FFD2B0', 800, 'left', al, 'Inter', 5); ctx.restore(); }

  function draw(t) {
    env.chapterCard(t, 3, 'First floor', from + 0.4);
    info(t, tBed - 0.1, t3 - 0.1, 'Bedrooms upstairs', 'QUIET · AWAY FROM THE ROAD');
    info(t, t3 - 0.1, t4 - 0.2, 'Windows on two sides', 'AIR MOVES THROUGH');
    info(t, tStack - 0.1, t7 - 0.2, 'Stack wet areas', 'ONE STRAIGHT PIPE · FEWER JOINTS');
    info(t, tLounge - 0.1, t8 - 0.2, 'Family lounge', 'AT THE TOP OF THE STAIRS');
    info(t, tBal - 0.1, to - 0.4, 'Balcony over the entrance', 'SHADE · LIGHT · AN OUTDOOR CORNER');
  }

  const H = env.HOLD;
  const keys = [
    H(from + 1.0, { s: 14, yaw: -0.85, pitch: 0.92, tx: 1080, ty: 650 }),        // whole duplex: the first floor settles
    H(t2 + 0.2, { s: 14.4, yaw: -0.87, pitch: 0.92, tx: 1080, ty: 650 }),
    H(tBed + 0.6, { s: 19, yaw: -0.92, pitch: 0.84, tx: 1180, ty: 760 }),      // closer on the upstairs bedrooms
    H(t4 - 0.3, { s: 19.6, yaw: -0.96, pitch: 0.84, tx: 1180, ty: 760 }),
    H(tStack + 0.9, { s: 12.5, yaw: -1.05, pitch: 0.96, tx: 1200, ty: 640 }),  // wide: the lifted floor + the straight pipe
    H(t7 - 0.4, { s: 12.9, yaw: -1.08, pitch: 0.96, tx: 1200, ty: 640 }),
    H(tLounge + 0.7, { s: 20, yaw: -1.1, pitch: 0.82, tx: 1150, ty: 760 }),   // the lounge at the top of the stairs
    H(t8 - 0.2, { s: 20.5, yaw: -1.12, pitch: 0.82, tx: 1150, ty: 760 }),
    H(tBal + 0.6, { s: 16.5, yaw: -0.62, pitch: 0.98, tx: 1180, ty: 640 }),    // front view: balcony over the entrance
    H(to - 0.2, { s: 17, yaw: -0.58, pitch: 0.98, tx: 1180, ty: 640 }),
  ];
  return { from, to, keys, update, draw, words: ['quiet', 'bedrooms', 'window', 'stack', 'bathrooms', 'pipes', 'lounge', 'balcony'] };
}
