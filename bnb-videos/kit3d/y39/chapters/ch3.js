// Y39 chapter 3 — Living areas (S3_1–S3_4). Cool soft light over the north front; the Living block rises at the north front and its wide road-side
// windows light up in cool light (no heat); a study desk slides into the west corner of the living block; the Kitchen block rises on the east side,
// the sun ball sits low in the east and an orange morning shaft enters the kitchen window (the one idea); smoke arrows leave through the window;
// the sink snaps to the teal plumbing line; the Dining block slides in between and an orange dotted path links kitchen → dining → living.
// [VERIFY: north light even / low glare; east side as a common kitchen choice — architect].
import { W, gcard, chip, win, blk, bare, FOOT, TEAL, COOLC } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { gift: w('S3_1', 'gift'), even: w('S3_1', 'even'), glare: w('S3_1', 'glare'), rooms: w('S3_1', 'rooms'),
    s2: tl.start('S3_2'), living: w('S3_2', 'living'), wide: w('S3_2', 'wide'), road: w('S3_2', 'road'), open: w('S3_2', 'open'), oven: w('S3_2', 'oven'), works: w('S3_2', 'works'), study: w('S3_2', 'study'), screens: w('S3_2', 'screens'),
    s3: tl.start('S3_3'), kitchen: w('S3_3', 'kitchen'), morning: w('S3_3', 'morning'), east: w('S3_3', 'east'), choice: w('S3_3', 'choice'), bright: w('S3_3', 'bright'), breakfast: w('S3_3', 'breakfast'), aft: w('S3_3', 'afternoon'), lunch: w('S3_3', 'lunch'),
    s4: tl.start('S3_4'), window: w('S3_4', 'window'), smoke: w('S3_4', 'smoke'), sink: w('S3_4', 'sink'), plumbing: w('S3_4', 'plumbing'), dining: w('S3_4', 'dining'), between: w('S3_4', 'between'), food: w('S3_4', 'food'), short: w('S3_4', 'short') };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 13, yaw: -0.4, pitch: 1.0 })), HOLD(B.even, Object.assign({}, C.wide, { s: 14, yaw: -0.25, pitch: 1.0, fy: 12 })),
    HOLD(B.rooms, Object.assign({}, C.living, { s: 18, yaw: -0.45 })), HOLD(B.living + 0.6, Object.assign({}, C.living, { s: 19, yaw: -0.35 })),
    HOLD(B.wide + 0.6, Object.assign({}, C.living, { s: 22, yaw: -0.2, pitch: 1.25, fy: 14, fz: 3.5 })), HOLD(B.oven + 0.2, Object.assign({}, C.living, { s: 22, yaw: -0.05, pitch: 1.25, fy: 14, fz: 3.5 })),
    HOLD(B.study + 0.2, Object.assign({}, C.living, { s: 30, fx: 23.5, fy: 16, fz: 6, yaw: -0.7, pitch: 0.85 })), HOLD(B.screens + 0.3, Object.assign({}, C.living, { s: 30, fx: 23.5, fy: 16, fz: 6, yaw: -0.55, pitch: 0.85 })),
    HOLD(B.morning + 0.3, Object.assign({}, C.east, { s: 18, fz: 6, yaw: 0.95 })), HOLD(B.breakfast, Object.assign({}, C.east, { s: 21, yaw: 1.1 })), HOLD(B.lunch, Object.assign({}, C.east, { s: 21, yaw: 1.2 })),
    HOLD(B.window + 0.4, Object.assign({}, C.east, { s: 23, fx: 3, fy: 19, fz: 4, yaw: 0.35, pitch: 1.0 })), HOLD(B.plumbing + 0.4, Object.assign({}, C.east, { s: 22, fx: 5, fy: 25, yaw: 0.8, pitch: 0.85 })),
    HOLD(B.dining + 0.4, Object.assign({}, C.top, { s: 17, fy: 21, yaw: -0.2 })), HOLD(to + 0.3, Object.assign({}, C.top, { s: 17, fy: 21, yaw: -0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); E.door.set(18, 1); E.porch.set(1, 1); E.car.set(1, 9, 8.8);
    ['bed1', 'bed2'].forEach((k) => blk(E, k, 1, FOOT, [0, 0], k === 'bed2' ? E.ROOMS.bed2.wide : null));
    blk(E, 'living', 1, U.lerp(FOOT, 1, U.easeInOut(pr(t, B.living - 0.3, B.living + 0.8))));
    blk(E, 'kitchen', 1, U.lerp(FOOT, 1, U.easeInOut(pr(t, B.kitchen - 0.3, B.kitchen + 0.8))));
    const dIn = pr(t, B.dining - 0.4, B.dining + 0.6); blk(E, 'dining', 1, U.lerp(FOOT, 1, U.easeInOut(dIn)));
    E.tints.north.set(0.5 * pr(t, from, from + 0.8) * (1 - pr(t, B.s3 - 0.5, B.s3 + 0.5)));
    const lw = pr(t, B.wide - 0.3, B.wide + 0.4) * (1 - 0.6 * pr(t, B.s3, B.s3 + 1)); E.wins.livN.glow(lw); E.wins.livN3.glow(lw);
    E.desk.set(pr(t, B.study - 0.4, B.study + 0.2), pr(t, B.study - 0.2, B.study + 0.6));
    // morning sun from the east → kitchen; it moves on by lunch
    const sa = win(env, t, B.morning - 0.6, B.window, 0.8); const su = U.lerp(0.12, 0.62, pr(t, B.aft - 0.4, B.lunch + 0.4));
    E.sun.arc(sa); E.sun.ball(su, sa); env.sunTo(su, sa);
    E.shaft.set(win(env, t, B.bright - 0.6, B.aft + 0.2, 0.6)); E.blocks.kitchen.glow(0.35 * win(env, t, B.bright - 0.3, B.aft + 0.2, 0.5), '#FFB347');
    E.wins.kitE.glow(0.9 * win(env, t, B.bright - 0.3, B.aft + 0.2) + 0.7 * win(env, t, B.window - 0.3, B.sink), '#FFD9A0');
    const sm = win(env, t, B.smoke - 0.2, B.sink + 0.2);
    E.arrow.set(0, sm * pr(t, B.smoke - 0.2, B.smoke + 0.8), [3.0, 17.4, 3.4], [-3.8, 16.2, 8.6], '#9CB8D8', 1.3); E.arrow.set(1, sm * pr(t, B.smoke, B.smoke + 1.0), [3.0, 20.4, 3.2], [-3.8, 21.6, 8.0], '#9CB8D8', 1.3);
    E.plumbing.set(pr(t, B.sink - 0.2, B.plumbing + 0.6), pr(t, B.sink - 0.5, B.sink), pr(t, B.sink, B.plumbing + 0.3), win(env, t, B.plumbing, B.dining));
    E.path.set(pr(t, B.food - 0.5, B.short + 0.4), [[6.5, 20, 5.6], [10.5, 24.5, 5.6], [15.5, 25.5, 5.6], [17.5, 22.2, 5.6], [18.5, 18, 5.6]]);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The living areas', from + 0.4);
    const na = win(env, t, B.even - 0.3, B.s2 + 0.2) * f;
    gcard(env, na, 'NORTH LIGHT', [['fairly even through the day', INK], ['rarely glare or heat', COOLC_L(), pr(t, B.glare - 0.4, B.glare)]], { size: 44 });
    chip(env, 'soft north light', [15, 7, 0.5], win(env, t, B.gift, B.living) * f, COOLC, 26);
    const la = win(env, t, B.living - 0.2, B.s3 - 0.2) * f;
    gcard(env, la, 'LIVING ROOM', [['at the north front', INK], ['wide windows to the road', INK, pr(t, B.wide - 0.3, B.wide)], ['without the oven effect', TEAL, pr(t, B.oven - 0.6, B.oven)]], { size: 44 });
    chip(env, 'study corner', [24.3, 16, 8.2], win(env, t, B.study + 0.3, B.s3 - 0.2) * f, BRAND.orange, 24);
    const ka = win(env, t, B.kitchen - 0.2, B.s4) * f;
    gcard(env, ka, 'KITCHEN', [['many families like', INK], ['the morning sun', BRAND.orange, pr(t, B.morning - 0.3, B.morning)], ['so: the east side', INK, pr(t, B.east - 0.3, B.east)]], { size: 44 });
    chip(env, 'morning sun', [-2, 19, 6], win(env, t, B.bright, B.aft) * f, BRAND.orange, 26);
    const ta = win(env, t, B.s4, to) * f;
    gcard(env, ta, 'KITCHEN BASICS', [['a window for smoke and air', INK], ['sink near the plumbing line', TEAL, pr(t, B.sink - 0.3, B.sink)], ['dining in between', BRAND.orange, pr(t, B.dining - 0.3, B.dining)]], { size: 42 });
    chip(env, 'plumbing line', [1.9, 33, 0.6], win(env, t, B.plumbing, B.dining) * f, TEAL, 24);
  }
  const COOLC_L = () => '#9CC4F0';
  return { from, to, keys, update, draw, words: ['north', 'even', 'living', 'wide', 'study', 'kitchen', 'morning', 'east', 'smoke', 'sink', 'dining'] };
};
