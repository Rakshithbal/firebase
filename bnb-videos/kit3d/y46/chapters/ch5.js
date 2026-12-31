// Y46 chapter 5 — Five tips (S5_1–S5_5), counter "n / 5" top-right. One: the hot sun low over the west boundary and an orange "stand here"
// pin at the west boundary. Two: a big glass door on a west bedroom wall (red) shrinks to a small shaded window (teal). Three: a Utility block
// slides in on the west and a clothesline sways in the warm afternoon light. Four: a sit-out slab lifts from the west margin, moves to the east
// front and catches the morning rays. Five: the west wall's hot glow fades under a pale teal finish. Myth board (red) "East facing = cool
// house?" — the house with big west bedroom windows glows hot at evening → flips to the teal board "The plan keeps it cool."
// [VERIFY: finishes and other ways to cut heat gain on west walls — engineer].
import { W, gcard, chip, win, blk, bare, finished, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5].map((n) => tl.start('S5_' + n));
  const B = { visit: w('S5_1', 'visit'), late: w('S5_1', 'late'), stand: w('S5_1', 'stand'), boundary: w('S5_1', 'boundary'), heat: w('S5_1', 'heat'),
    glass: w('S5_2', 'glass'), doors: w('S5_2', 'doors'), often: w('S5_2', 'often'),
    utility: w('S5_3', 'utility'), smart: w('S5_3', 'smart'), clothes: w('S5_3', 'clothes'), dry: w('S5_3', 'dry'),
    four: w('S5_4', 'four'), sit: w('S5_4', 'sitout'), east: w('S5_4', 'east'), mornings: w('S5_4', 'mornings'), five: w('S5_4', 'five'), engineer: w('S5_4', 'engineer'), lighter: w('S5_4', 'lighter'), cut: w('S5_4', 'cut'), wall: w('S5_4', 'wall'),
    myth: w('S5_5', 'myth'), itself: w('S5_5', 'itself'), face: w('S5_5', 'face'), hot: w('S5_5', 'hot'), plan: w('S5_5', 'plan'), comfortable: w('S5_5', 'comfortable') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.north, { s: 14, yaw: -2.2, pitch: 0.9, fx: 15, fy: 33, fz: 4 })), HOLD(B.stand, Object.assign({}, C.north, { s: 15, yaw: -2.4, pitch: 0.9, fx: 15, fy: 34, fz: 3 })),
    HOLD(S[0] + 0.5, Object.assign({}, C.north, { s: 34, yaw: -2.95, pitch: 0.9, fx: 21, fy: 37, fz: 3 })), HOLD(S[1] - 0.3, Object.assign({}, C.north, { s: 34, yaw: -3.05, pitch: 0.9, fx: 21, fy: 37, fz: 3 })),
    HOLD(B.utility + 0.4, Object.assign({}, C.north, { s: 30, yaw: -2.75, pitch: 0.8, fx: 22, fy: 37, fz: 3 })), HOLD(S[2] - 0.3, Object.assign({}, C.north, { s: 30, yaw: -2.65, pitch: 0.8, fx: 22, fy: 37, fz: 3 })),
    HOLD(B.sit, Object.assign({}, C.north, { s: 13.5, yaw: -1.6, pitch: 1.05, fx: 17, fy: 22, fz: 3 })), HOLD(B.east + 0.3, Object.assign({}, C.front, { s: 21, yaw: -0.75, pitch: 1.0, fx: 20, fy: 9, fz: 2 })), HOLD(B.five - 0.3, Object.assign({}, C.front, { s: 21, yaw: -0.65, pitch: 1.0, fx: 20, fy: 9, fz: 2 })),
    HOLD(B.engineer + 0.2, Object.assign({}, C.north, { s: 20, yaw: -2.5, pitch: 0.95, fx: 15, fy: 36, fz: 3 })), HOLD(S[3] - 0.3, Object.assign({}, C.north, { s: 20, yaw: -2.65, pitch: 0.95, fx: 15, fy: 36, fz: 3 })),
    HOLD(B.myth + 0.6, E.boardCam(E.boards.myth, { s: 34, yaw: -0.9, tx: 1180, ty: 520 })), HOLD(B.itself + 0.3, E.boardCam(E.boards.myth, { s: 35, yaw: -0.75, tx: 1180, ty: 520 })),
    HOLD(B.face + 0.2, Object.assign({}, C.north, { s: 17, yaw: -2.2, pitch: 1.0, fx: 15, fy: 30 })), HOLD(B.plan - 0.4, Object.assign({}, C.north, { s: 17, yaw: -2.05, pitch: 1.0, fx: 15, fy: 30 })),
    HOLD(B.plan + 0.5, E.boardCam(E.boards.fact, { s: 34, yaw: -0.5, tx: 1180, ty: 520 })), HOLD(to + 0.3, E.boardCam(E.boards.fact, { s: 35, yaw: -0.35, tx: 1180, ty: 520 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    finished(E); env.counter(1 + (t >= S[0]) + (t >= S[1]) + (t >= B.four - 0.1) + (t >= B.five - 0.1), pr(t, from + 0.4, from + 0.8) * (1 - pr(t, B.myth - 0.6, B.myth - 0.2)));
    // sun: low hot west for tips 1–3, morning for four, back to the west for five and the myth
    let u = 0.92; u = U.lerp(u, 0.08, U.easeInOut(pr(t, B.sit - 0.6, B.east))); u = U.lerp(u, 0.9, U.easeInOut(pr(t, B.five - 0.4, B.engineer)));
    const hot = 1 - pr(t, B.sit - 0.6, B.east) + pr(t, B.five - 0.4, B.engineer);
    const sa = 1 - pr(t, B.myth - 0.6, B.myth) + pr(t, B.face - 0.4, B.face) * (1 - pr(t, B.plan - 0.2, B.plan + 0.3));
    E.sun.ball(u, sa, U.clamp(hot)); env.sunTo(u, 0.8 * sa * pr(t, from, from + 1.2));
    // one: stand at the west boundary
    E.pin.set(win(env, t, B.stand - 0.4, S[0] + 0.2, 0.4), 15, 38.7);
    E.rays.set(win(env, t, B.boundary - 0.4, S[0] + 0.1, 0.4), u, [[12, 39.2, 0.4], [15, 39.6, 0.6], [18, 39.2, 0.4]], E.HOT, pr(t, B.boundary - 0.4, B.heat), 0.8);
    E.tints.west.set(0.55 * win(env, t, B.boundary - 0.3, S[0] + 0.2, 0.4));
    // two: big glass door on the west of a bedroom (shown without its buffer for this tip) → small shaded window
    const two = win(env, t, S[0] - 0.2, S[1] + 0.1, 0.4), sh = U.easeInOut(pr(t, B.often - 0.2, B.often + 0.8));
    if (two > 0.01) { blk(E, 'store', 1 - two); blk(E, 'toilet', 1 - two); blk(E, 'bed2', 1, 1, [0, 0], E.ROOMS.bed2.deep.map((v, i) => v + (E.ROOMS.bed2.r[i] - v) * (1 - two)));
      const G = E.wins.bed2W; G.on = two > 0.9 ? 1 : 0; G.span(U.lerp(17.2, 20.2, sh), U.lerp(24.8, 22.8, sh), U.lerp(0.3, 2.4, sh), U.lerp(4.8, 4.0, sh)); G.glow((1 - sh) * 1.0, '#FF5A2A'); G.frame(1, sh > 0.5 ? TEAL : RED);
      E.wins.stW.on = 0; E.chajja.set(sh, 'bed2W', sh, TEAL);
      E.rays.set(two * (1 - sh) * pr(t, B.glass - 0.3, B.glass + 0.2), u, [[19, E.WY - 0.1, 1.4], [21, E.WY - 0.1, 2.6], [23, E.WY - 0.1, 1.8]], E.HOT, 1, 0.8); }
    // three: utility slides in on the west, clothesline in warm light
    const ut = pr(t, B.utility - 0.5, B.utility + 0.4); if (t >= S[1] - 0.3) { blk(E, 'store', 1 - ut); blk(E, 'utility', ut, 1, [12, 0]); E.wins.stW.on = 0; E.chajja.set(0); }
    E.blocks.utility.glow(win(env, t, B.utility, B.dry + 0.6, 0.4), BRAND.orange);
    E.clothes.set(pr(t, B.utility, B.utility + 0.7), t);
    // four: sit-out from the west to the east front, morning rays on it
    const so = pr(t, B.sit - 0.6, B.east); E.sitout.set(win(env, t, B.four - 0.2, B.five + 0.2, 0.4), so, 1.6 * win(env, t, B.east, B.five, 0.4), BRAND.orange);
    if (t >= B.east - 0.3 && t < B.five) E.rays.set(win(env, t, B.east - 0.3, B.five, 0.3), u, [[18, 8, 0.6], [21.3, 8, 0.6], [24.6, 8, 0.6]], E.GOLD, pr(t, B.east - 0.3, B.mornings), 0.8);
    E.car.set(0);
    // fins step aside for tips two–four (glass door, clothesline, sit-out) and come back for five ("other ways to cut heat")
    E.fins.set(1 - pr(t, S[0] - 0.6, S[0]) + pr(t, B.cut - 0.5, B.cut + 0.7), win(env, t, B.cut - 0.2, S[3] + 0.2, 0.4));
    E.tree.set(1 - pr(t, S[0] - 0.6, S[0]) + pr(t, B.cut - 0.2, B.cut + 0.8));
    // five: hot west wall → pale teal finish
    const fv = win(env, t, B.five - 0.2, S[3] + 0.2, 0.4), fin = pr(t, B.lighter - 0.2, B.cut + 0.4); E.westHeat.set(fv * (1 - 0.8 * fin)); E.westHeat.cool(fv * fin);
    // myth: big west bedroom windows, evening heat, red; then the plan (buffer) cools it
    const my = win(env, t, B.face - 0.4, B.plan + 0.3, 0.4);
    if (my > 0.01) { blk(E, 'store', 0); blk(E, 'utility', 1 - my); blk(E, 'stair', 1 - my); blk(E, 'toilet', 1 - my);
      ['bed1', 'bed2'].forEach((k) => { blk(E, k, 1, 1, [0, 0], E.ROOMS[k].deep); E.blocks[k].heat(my, 0.8); E.blocks[k].glow(0.6 * my, RED); });
      E.wins.bed1W.on = E.wins.bed2W.on = 1; E.wins.bed1W.span(4.8, 13.2, 1.0, 4.5); E.wins.bed2W.span(16.8, 25.2, 1.0, 4.5); E.wins.bed1W.glow(my, '#FF8A5A'); E.wins.bed2W.glow(my, '#FF8A5A');
      E.fins.set(1 - my); E.pergola.set(1 - my, 1 - my); E.clothes.set(0); E.chajja.set(0); env.night(0.6 * pr(t, B.face - 0.4, B.hot)); E.westHeat.set(my); }
    E.boards.myth.set(pr(t, B.myth - 0.4, B.myth + 0.1) * (1 - pr(t, B.face - 0.4, B.face)));
    E.boards.fact.set(pr(t, B.plan - 0.2, B.plan + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Tips', from + 0.4);
    gcard(env, win(env, t, B.visit - 0.2, S[0] - 0.1) * f, 'ONE', [['visit late in the afternoon', INK], ['stand at the west boundary', BRAND.orange, pr(t, B.stand - 0.3, B.stand)]], { size: 44 });
    chip(env, 'stand here', [15, 38.7, 3.6], win(env, t, B.stand, S[0]) * f, BRAND.orange, 24);
    gcard(env, win(env, t, S[0], S[1] - 0.1) * f, 'TWO', [['no big glass on the west', INK], ['of rooms you use often', RED, pr(t, B.often - 0.3, B.often)]], { size: 44, kc: '#FF9A8A' });
    gcard(env, win(env, t, S[1], S[2] - 0.1) * f, 'THREE', [['wash and utility on the west', INK], ['clothes dry quickly', BRAND.orange, pr(t, B.dry - 0.3, B.dry)]], { size: 44 });
    gcard(env, win(env, t, B.four - 0.1, B.five - 0.1) * f, 'FOUR', [['sit-out or terrace', INK], ['on the east, for mornings', BRAND.orange, pr(t, B.east - 0.3, B.east)]], { size: 44 });
    gcard(env, win(env, t, B.five - 0.1, S[3] - 0.1) * f, 'FIVE', [['ask your engineer', INK], ['ways to cut heat on the west wall', TEAL, pr(t, B.cut - 0.4, B.cut)]], { size: 42, kc: '#7FE0D6' });
    chip(env, 'big glass door', [21, E.WY + 0.4, 5.4], win(env, t, B.glass, B.often - 0.1) * f, RED, 24);
    chip(env, 'small and shaded', [21.5, E.WY + 0.4, 5.6], win(env, t, B.often + 0.6, S[1] - 0.1) * f, TEAL, 24);
    chip(env, 'utility', [22, 35.3, 6.4], win(env, t, B.utility + 0.3, S[2] - 0.2) * f, BRAND.orange, 24);
    chip(env, 'still hot', [15, 32, 6.6], win(env, t, B.hot - 0.3, B.plan) * f, RED, 26);
  }
  return { from, to, keys, update, draw, words: ['west', 'boundary', 'glass', 'often', 'utility', 'clothes', 'east', 'mornings', 'engineer', 'heat', 'myth', 'cool', 'plan'] };
};
