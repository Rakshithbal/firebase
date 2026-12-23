// Y02 part 0 — OPENING (0 – ~33.3 s). Hero tile drops in while the street pops up; 30 ft / 40 ft tags; "1200 SQ FT" land panel;
// a single crowded ground floor builds fast; the first floor appears and lifts off, floats, then settles; "30×40 Duplex" title + agenda.
export default function (env) {
  const { U, tl, FT, BRAND, HOLD, smooth, house, upper, upperY0, tileRoot, O, ctx, INK, DEEP } = env;
  const w = (id, word) => tl.word(id, word);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const t30 = w('L1', 'thirty'), t40 = w('L1', 'forty'), t12 = w('L2', 'twelve'), tLand = w('L2', 'land'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5');
  const tStack = w('L4', 'stack'), tTwo = w('L4', 'two'), tDuplex = w('L5', 'duplex'), tWhy = w('L5', 'why'), tEach = w('L5', 'each'), tStair = w('L5', 'staircase'), tPlan = w('L5', 'plan');
  const TITLE = L5 - 0.1, TOUT = to - 0.5;

  // camera: wide establishing → slow push to the plot → hold on the single floor → pull up for the lift-off → title framing
  const A = { s: 7.2, yaw: -0.62, pitch: 0.98, tx: 960, ty: 560 }, A2 = { s: 7.7, yaw: -0.64, pitch: 0.98, tx: 960, ty: 565 };
  const B = { s: 13.5, yaw: -0.72, pitch: 0.94, tx: 1000, ty: 620 }, B2 = { s: 14.3, yaw: -0.76, pitch: 0.94, tx: 1000, ty: 620 };
  const C = { s: 15.5, yaw: -0.86, pitch: 0.9, tx: 1060, ty: 600 }, C2 = { s: 16, yaw: -0.9, pitch: 0.9, tx: 1060, ty: 600 };
  const D = { s: 11.5, yaw: -0.98, pitch: 0.86, tx: 1000, ty: 690 }, D2 = { s: 11.8, yaw: -1.02, pitch: 0.86, tx: 1000, ty: 690 };
  const E = { s: 11.2, yaw: -1.12, pitch: 0.96, tx: 960, ty: 430 }, E2 = { s: 11.5, yaw: -0.9, pitch: 0.96, tx: 960, ty: 430 };
  const keys = [HOLD(0, A), HOLD(1.3, A2), HOLD(2.6, B), HOLD(L3 + 0.2, B2), HOLD(L3 + 1.4, C), HOLD(tStack - 0.3, C2), HOLD(tTwo + 0.6, D), HOLD(L5 - 0.5, D2), HOLD(L5 + 1.0, E), HOLD(to + 0.2, E2)];

  // ground rooms in plan order: Living, Stairs, Kitchen, Dining, Bedroom, Toilet — crowded and quick on the "fills up fast" list
  const roomT = [w('L3', 'living'), w('L3', 'bedrooms') + 0.15, w('L3', 'kitchen'), w('L3', 'kitchen') + 0.3, w('L3', 'bedrooms'), w('L3', 'bathrooms')];
  const shell = [L3 + 0.6, L3 + 1.2];

  function update(t) {
    upper.group.scale.y = 1;   // the framework doesn't reset scale; ch0 runs first, so reset it here for every frame
    if (t < from || t >= to + 0.3) return;
    // hero tile drops in and settles with a small overshoot; the street/garden pop on their own around it
    const dr = U.prog(t, 0.5, 1.2); tileRoot.visible = dr > 0.001; tileRoot.position.y = (1 - U.backOut(dr)) * 14 * FT + 1.6 * FT;
    tileRoot.scale.setScalar(U.lerp(0.85, 1, U.easeOut(dr)));
    // ground floor: plot only until L3, then rooms land fast (crowded); upper storey hidden until "Stack"
    house.buildIn(t, { slab: [0.9, 1.4], shell, rooms: roomT, door: [w('L3', 'parking'), w('L3', 'parking') + 0.4], window: [w('L3', 'all'), w('L3', 'all') + 0.5], landscape: [1.0, 1.6], storeyDelay: 0 });
    // first floor: appears on "Stack", lifts off on "two floors", floats, settles back for the title
    const up = U.prog(t, tStack - 0.1, tStack + 0.5);
    upper.group.visible = up > 0.01;
    const lift = smooth(U.prog(t, tTwo - 0.1, tTwo + 0.9)) * (1 - smooth(U.prog(t, L5 - 0.3, L5 + 0.7)));
    const bob = Math.sin((t - tTwo) * 2.2) * 0.35 * lift;
    upper.group.position.y = upperY0 + (12 * lift + bob + (1 - U.easeOut(up)) * 8) * FT;
    upper.group.scale.y = Math.max(0.001, U.backOut(up));
    // crowding cue: the single floor's walls glow red-orange while the list runs, the upper floor's walls glow orange when it lifts
    const crowd = U.bump(t, w('L3', 'parking') + 0.5, 1.2);
    house.glowWalls(2.2 * crowd + 1.6 * U.bump(t, tTwo + 0.6, 0.7));
    env.stage.setAO(U.prog(t, L3 + 0.4, L3 + 1.0));
    // street stays at full height for the establishing shot, dips a little on the house framing so the lift reads
    env.setCity(1 - 0.55 * smooth(U.prog(t, tStack - 0.6, tStack + 0.6)));
    // 1200 SQ FT land panel counting up on L2, out as the house builds
    const pin = U.prog(t, t12 - 0.15, t12 + 0.3), pout = U.prog(t, L3 + 0.4, L3 + 0.9);
    if (pin > 0 && pout < 1) { const v = Math.round(1200 * U.easeOut(U.prog(t, t12, tLand))); env.panel({ big: String(v), small: 'SQ FT OF LAND', color: v === 1200 ? '#FFD9C2' : INK, pos: [15, 18, 22], scale: U.backOut(pin) * (1 - smooth(pout)) * (1 + 0.06 * U.bump(t, tLand, 0.12)), key: 'n' + v }); }
  }

  function draw(t) {
    // edge tags on "Thirty" / "forty"
    const fd = 1 - U.prog(t, L3 - 0.3, L3 + 0.1);
    if (fd > 0) { const d1 = U.prog(t, Math.max(t30, 1.2), Math.max(t30, 1.2) + 0.2) * fd, d2 = U.prog(t, Math.max(t40, 1.35), Math.max(t40, 1.35) + 0.2) * fd;
      const e1 = env.scr(15, -2.6, 0), e2 = env.scr(32.8, 20, 0);
      O.tag('30 ft', e1[0], e1[1], 40, '#fff', DEEP, d1, U.backOut(d1)); O.tag('40 ft', e2[0], e2[1], 40, '#fff', DEEP, d2, U.backOut(d2)); }
    // "one floor, every job" card while the ground floor crowds up (left, clear of the house)
    const ca = U.prog(t, w('L3', 'fills') - 0.1, w('L3', 'fills') + 0.3) * (1 - U.prog(t, tStack - 0.4, tStack));
    if (ca > 0) { env.card(70, 300, 560, 150, ca); ctx.save(); ctx.globalAlpha *= ca; O.text('ONE FLOOR', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text('fills up fast', 110, 405, 58, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
    // "two floors" card while the first floor floats
    const cb = U.prog(t, tTwo, tTwo + 0.35) * (1 - U.prog(t, L5 - 0.5, L5 - 0.1));
    if (cb > 0) { env.card(70, 300, 560, 150, cb); ctx.save(); ctx.globalAlpha *= cb; O.text('STACK IT', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text('two floors, no squeeze', 110, 405, 52, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
    // title + agenda chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 712, 1000, 180, 1); env.slam('30×40 Duplex', 960, 805, 140, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 300 * e, 862, 600 * e, 7); ctx.restore();
      const chips = [['why G+1', tWhy], ['each floor', tEach], ['the staircase', tStair], ['plan for later', tPlan]];
      chips.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, 555 + i * 270, 925, 34, '#fff', i === 2 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['thirty', 'forty', 'twelve', 'hundred', 'two', 'floors', 'duplex'] };
}
