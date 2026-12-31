// Y46 chapter 1 — Why facing matters (S1_1–S1_4). The 3D day dial rises beside the plot ("two halves"); its gold MORNING half glows while the
// sun ball sits low in the east and gold rays cross the front of the plot; by "midday" the pointer and the sun climb overhead. S1_2: the
// AFTERNOON half glows hot, the sun swings low to the west and hot rays strike the back wall head-on; the back rooms stand up. S1_3: the west wall
// soaks up heat (hot skin builds), the sun sets, the scene dims to evening and the heat creeps from the west wall over the back rooms (red).
// S1_4: daylight returns — the front gets the best light (gold tint), the back the hardest job (red) — and the orange 3D board "plan the back
// first" lands behind the plot. [VERIFY: afternoon west sun harsher than morning sun; walls store heat and release it in the evening — architect / engineer].
import { W, gcard, chip, win, blk, bare, FOOT, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { halves: w('S1_1', 'halves'), mornings: w('S1_1', 'mornings'), east: w('S1_1', 'east'), low: w('S1_1', 'low'), midday: w('S1_1', 'midday'), overhead: w('S1_1', 'overhead'),
    s2: tl.start('S1_2'), west: w('S1_2', 'west'), hotter: w('S1_2', 'hotter'), strikes: w('S1_2', 'strikes'), wall: w('S1_2', 'wall'), head: w('S1_2', 'headon'),
    s3: tl.start('S1_3'), soaks: w('S1_3', 'soaks'), back: w('S1_3', 'back'), evening: w('S1_3', 'evening'), home: w('S1_3', 'home'),
    s4: tl.start('S1_4'), front: w('S1_4', 'front'), best: w('S1_4', 'best'), hardest: w('S1_4', 'hardest'), plan: w('S1_4', 'plan'), care: w('S1_4', 'care') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.dial, { yaw: -0.85 })), HOLD(B.midday - 0.2, Object.assign({}, C.dial, { yaw: -1.0 })),
    HOLD(B.overhead + 0.4, Object.assign({}, C.dial, { yaw: -1.25, s: 14, fx: 28, fy: 24, pitch: 1.05 })), HOLD(B.hotter, Object.assign({}, C.dial, { yaw: -1.4, s: 14, fx: 28, fy: 24, pitch: 1.05 })),
    HOLD(B.wall + 0.3, Object.assign({}, C.north, { s: 15, yaw: -2.0, pitch: 1.0, fx: 16, fy: 33 })), HOLD(B.soaks, Object.assign({}, C.north, { s: 15, yaw: -2.15, pitch: 1.0, fx: 16, fy: 33 })),
    HOLD(B.back + 0.4, Object.assign({}, C.north, { s: 16, yaw: -2.5, pitch: 1.12, fx: 15, fy: 31 })), HOLD(B.s4 - 0.3, Object.assign({}, C.north, { s: 16, yaw: -2.62, pitch: 1.12, fx: 15, fy: 31 })),
    HOLD(B.front + 0.5, Object.assign({}, C.north, { s: 12, yaw: -1.55, pitch: 1.05, fx: 16, fy: 22 })), HOLD(B.plan - 0.5, Object.assign({}, C.north, { s: 12, yaw: -1.35, pitch: 1.05, fx: 16, fy: 22 })),
    HOLD(B.plan + 0.6, E.boardCam(E.boards.back, { s: 30, yaw: -0.9, tx: 1150, ty: 520 })), HOLD(to + 0.3, E.boardCam(E.boards.back, { s: 31, yaw: -0.75, tx: 1150, ty: 520 }))];
  const BACKR = ['bed1', 'bed2'];
  // sun along the arc over the chapter (0 = east/front, 1 = west/back)
  const sunU = (t) => { let u = U.lerp(0.1, 0.5, U.easeInOut(pr(t, B.midday - 0.6, B.overhead)));
    u = U.lerp(u, 0.88, U.easeInOut(pr(t, B.s2 - 0.2, B.hotter))); u = U.lerp(u, 1.0, pr(t, B.back, B.evening)); u = U.lerp(u, 0.1, pr(t, B.s4 - 0.4, B.front)); return u; };
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); const u = sunU(t);
    E.dial.set(pr(t, from + 0.3, B.halves + 0.3)); E.dial.pointer(u, pr(t, B.halves, B.mornings));
    const mA = win(env, t, B.mornings - 0.2, B.midday + 0.2, 0.4) + win(env, t, B.front - 0.3, to, 0.4), aA = win(env, t, B.s2 + 0.2, B.s4, 0.5); E.dial.halves(mA, aA);
    const night = win(env, t, B.evening - 0.6, B.s4 + 0.4, 0.8); env.night(0.75 * night);
    const sunA = 1 - 0.85 * night; E.sun.arc(0.6 * sunA * (1 - pr(t, B.plan - 0.8, B.plan))); E.sun.ball(u, sunA * pr(t, from, B.mornings), pr(t, B.s2, B.hotter) * (1 - pr(t, B.s4 - 0.4, B.front)));
    env.sunTo(u, (pr(t, from, from + 1.2) * (1 - pr(t, to - 1.0, to))) * (1 - night));
    // low morning rays across the front; later hot rays head-on at the west wall
    const mr = win(env, t, B.east - 0.2, B.midday, 0.5) + win(env, t, B.front - 0.2, B.plan, 0.5);
    const hr = win(env, t, B.strikes - 0.4, B.evening - 0.5, 0.5);
    if (hr > 0.01) E.rays.set(hr, u, [[5, E.WY + 0.2, 1.5], [10, E.WY + 0.2, 2.8], [15, E.WY + 0.2, 1.8], [20, E.WY + 0.2, 3], [25, E.WY + 0.2, 2]], E.HOT, pr(t, B.strikes - 0.4, B.head + 0.3));
    else E.rays.set(mr, u, [[4, 9, 0.3], [9, 12, 0.3], [15, 13, 0.3], [21, 12, 0.3], [26, 9, 0.3]], E.GOLD, pr(t, B.east - 0.2, B.low + 0.6));
    E.tints.east.set(0.5 * win(env, t, B.east, B.midday, 0.5) + 0.55 * win(env, t, B.best - 0.4, to, 0.5));
    // the back rooms stand up for the west wall; heat builds on it, then creeps in at night
    const br = pr(t, B.west - 0.3, B.strikes); BACKR.forEach((k) => blk(E, k, br, 1, [0, 0], E.ROOMS[k].deep));
    blk(E, 'living', br, FOOT); blk(E, 'kitchen', br, FOOT); blk(E, 'prayer', br, FOOT); blk(E, 'dining', br, FOOT);
    const wh = pr(t, B.wall - 0.2, B.soaks + 0.8) * (1 - 0.35 * pr(t, B.home, B.s4 + 0.6)) * (1 - pr(t, B.front - 0.3, B.front + 0.4)) + 0.6 * win(env, t, B.hardest - 0.3, B.plan + 0.4, 0.4);
    E.westHeat.set(wh);
    const creep = pr(t, B.evening - 0.6, B.home + 0.6), ca = creep * (1 - pr(t, B.front - 0.3, B.front + 0.4)) + 0.5 * win(env, t, B.hardest - 0.3, B.plan + 0.4, 0.4);
    BACKR.forEach((k) => { E.blocks[k].heat(ca, U.lerp(0.15, 0.85, creep)); E.blocks[k].glow(0.6 * ca, RED); });
    E.boards.back.set(pr(t, B.plan - 0.3, B.plan + 0.2));
    env.setCity(0.22);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Why facing matters', from + 0.4);
    const ma = win(env, t, B.mornings - 0.2, B.s2 - 0.1) * f;
    gcard(env, ma, 'MORNINGS', [['belong to the east', INK], ['low, gentle and bright', BRAND.orange, pr(t, B.low - 0.3, B.low)]], { size: 44 });
    const DP = E.dial.pos;   // chips on the two halves of the 3D day dial
    chip(env, 'morning', [DP[0], DP[1] - 9.2, 9.5], win(env, t, B.halves + 0.2, B.s3) * f, '#B8741E', 24);
    chip(env, 'afternoon', [DP[0], DP[1] + 9.2, 9.5], win(env, t, B.halves + 0.5, B.s3) * f, RED, 24);
    const aa = win(env, t, B.s2 + 0.3, B.s3 - 0.1) * f;
    gcard(env, aa, 'AFTERNOONS', [['belong to the west', INK], ['low again, but hotter', RED, pr(t, B.hotter - 0.3, B.hotter)]], { size: 44, kc: '#FF9A8A' });
    chip(env, 'west wall', [15, E.WY + 0.4, 6.4], win(env, t, B.wall - 0.1, B.s3 + 0.4) * f, RED, 26);
    const ea = win(env, t, B.soaks - 0.2, B.s4 - 0.1) * f;
    gcard(env, ea, 'THE WEST WALL', [['soaks up heat all afternoon', INK], ['gives it back in the evening', RED, pr(t, B.evening - 0.4, B.evening)]], { size: 44, kc: '#FF9A8A' });
    chip(env, 'family is home', [15, 30, 6.6], win(env, t, B.home - 0.3, B.s4) * f, RED, 24);
    chip(env, 'best light', [15, 6, 0.4], win(env, t, B.best - 0.2, B.plan + 0.2) * f, BRAND.orange, 26);
    chip(env, 'hardest job', [15, 34, 6.4], win(env, t, B.hardest - 0.2, B.plan + 0.2) * f, RED, 26);
  }
  return { from, to, keys, update, draw, words: ['halves', 'mornings', 'east', 'afternoons', 'west', 'hotter', 'heat', 'evening', 'front', 'back', 'care'] };
};
