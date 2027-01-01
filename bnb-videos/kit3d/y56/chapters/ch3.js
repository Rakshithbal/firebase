// Y56 chapter 3 — Light (S3_1–S3_5). The neighbour blocks press close on the left and right; two orange arrows mark the light sources, front
// and back; S3_2 the windows of the corner rooms glow and teal breeze arrows cross the kitchen and bed 2 diagonally (in one window, out the
// other); S3_3 a high window strip lights the bed-1 wall that faces the neighbour ("high windows: light + privacy, if your local rules allow");
// S3_4 the core dims, a red living-room block in the centre slides out to its corner (teal), a skylight opens over the dining with a light fall;
// S3_5 a dashed G+1 ghost stacks on the square, the stair core rises through it with a teal "own entry" arrow, the columns glow orange, 3D
// board "a floor later? design for the future floor now". [VERIFY: openings near a side neighbour — local authority / engineer; skylight over
// the core — engineer; foundation/columns for a future floor and floors allowed — engineer / local authority].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, R = P.RECTS, lr = P.lerpR;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { neighbours: w('S3_1', 'neighbours'), front: w('S3_1', 'front'), back: w('S3_1', 'back'), most: w('S3_1', 'most'),
    s2: tl.start('S3_2'), breeze: w('S3_2', 'breeze'), crosses: w('S3_2', 'crosses'), air: w('S3_2', 'air'),
    s3: tl.start('S3_3'), high: w('S3_3', 'high'), privacy: w('S3_3', 'privacy'), rules: w('S3_3', 'rules'),
    s4: tl.start('S3_4'), darkest: w('S3_4', 'darkest'), stair: w('S3_4', 'stair'), living: w('S3_4', 'living'), dining: w('S3_4', 'dining'), skylight: w('S3_4', 'skylight'), help: w('S3_4', 'help'),
    s5: tl.start('S3_5'), stacks: w('S3_5', 'stacks'), floor: w('S3_5', 'floor'), stair5: w('S3_5', 'stair'), levels: w('S3_5', 'levels'), own: w('S3_5', 'own'), eng: w('S3_5', 'engineer'), designed: w('S3_5', 'designed') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 14, yaw: -0.75, pitch: 0.82 })), HOLD(B.back, Object.assign({}, C.wide, { s: 14, yaw: -0.6, pitch: 0.82 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.kitchen, { s: 22, yaw: -1.0, fy: 17, pitch: 0.95 })), HOLD(B.s3 - 0.2, Object.assign({}, C.kitchen, { s: 22, yaw: -1.2, fy: 17, pitch: 0.95 })),
    HOLD(B.s3 + 0.9, Object.assign({}, C.left, { s: 28, yaw: 0.85, fy: 17 })), HOLD(B.s4 - 0.2, Object.assign({}, C.left, { s: 28, yaw: 0.65, fy: 17 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.core, { s: 22, yaw: -0.45, fy: 15, pitch: 0.95 })), HOLD(B.skylight - 0.6, Object.assign({}, C.core, { s: 22, yaw: -0.6, fy: 15, pitch: 0.95 })),
    HOLD(B.skylight + 0.4, Object.assign({}, C.core, { s: 28, yaw: -0.75, fy: 17, fz: 4, pitch: 0.8 })), HOLD(B.s5 - 0.1, Object.assign({}, C.core, { s: 28, yaw: -0.85, fy: 17, fz: 4, pitch: 0.8 })),
    HOLD(B.s5 + 1.2, Object.assign({}, C.ghost, { s: 17 })), HOLD(B.eng - 0.6, Object.assign({}, C.ghost, { s: 17.5, yaw: -0.4 })),
    HOLD(B.designed + 0.3, P.boardCam(P.boards.future, { yaw: -0.25, tx: 1250 })), HOLD(to + 0.3, P.boardCam(P.boards.future, { yaw: -0.38, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const nb = 0.42 + 0.25 * pr(t, B.neighbours - 0.4, B.neighbours + 0.6) * (1 - pr(t, B.s2 - 0.2, B.s2 + 0.6));   // low where the camera looks past them
    P.neighbours.set(nb - 0.22 * win(env, t, B.s3 + 0.2, B.s4 + 0.4, 0.8), 1, nb - 0.3 * win(env, t, B.s2 + 0.2, B.s3 + 0.4, 0.8));
    P.sources.set(pr(t, B.front - 0.3, B.front + 0.3) * (1 - pr(t, B.s2 + 0.4, B.s2 + 1.0)), pr(t, B.back - 0.3, B.back + 0.3) * (1 - pr(t, B.s2 + 0.4, B.s2 + 1.0)));
    P.house.glowWindows(0.7 * win(env, t, B.s2 + 0.3, B.s3 + 0.4));
    P.breeze.set(pr(t, B.breeze - 0.3, B.crosses + 0.5) * (1 - pr(t, B.s3 + 0.2, B.s3 + 0.7)), pr(t, B.air - 0.3, B.air + 0.6) * (1 - pr(t, B.s3 + 0.2, B.s3 + 0.7)));
    P.hiWin.set(pr(t, B.high - 0.5, B.high + 0.2) * (1 - pr(t, B.s4 + 0.3, B.s4 + 0.9)), pr(t, B.high, B.privacy) * (1 - pr(t, B.s4 + 0.3, B.s4 + 0.9)));
    P.core.set(0, 1, 0, 0, 0, 0, '#CFC7BA');
    P.coreDark.set(pr(t, B.darkest - 0.4, B.darkest + 0.3) * (1 - pr(t, B.skylight - 0.2, B.skylight + 0.6)));
    const mv = U.easeInOut(pr(t, B.living + 0.5, B.living + 1.6));
    P.blocks.living.set(pr(t, B.living - 0.4, B.living) * (1 - pr(t, B.skylight - 0.5, B.skylight)), lr([12, 14.6, 18.6, 19.2], [2.3, 8.6, 18.4, 13.6], mv), mv > 0.5 ? TEAL : RED, 3.6);
    P.skylight.set(pr(t, B.skylight - 0.4, B.skylight + 0.3) * (1 - pr(t, B.s5 + 0.3, B.s5 + 0.9)), pr(t, B.skylight, B.help + 0.2) * (1 - pr(t, B.s5 + 0.3, B.s5 + 0.9)));
    P.future.set(pr(t, B.stacks - 0.3, B.stacks + 0.6), pr(t, B.stair5 - 0.4, B.stair5 + 0.6), pr(t, B.own - 0.3, B.own + 0.5) * (1 - pr(t, B.designed + 0.4, B.designed + 0.9)), pr(t, B.eng - 0.3, B.eng + 0.6));
    P.boards.future.set(pr(t, B.designed - 0.1, B.designed + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Light', from + 0.4);
    const sa = win(env, t, B.front - 0.1, B.s2 + 0.6) * f;
    chip(env, 'light: front', [15, -7.5, 13.2], sa, BRAND.orange, 26); chip(env, 'light: back', [15, 38, 13.2], sa * pr(t, B.back - 0.2, B.back + 0.2), BRAND.orange, 26);
    chip(env, 'neighbour', [-1.75, 20, 10], win(env, t, B.neighbours, B.s2 + 0.3) * f, '#5B6676', 24); chip(env, 'neighbour', [31.75, 20, 10], win(env, t, B.neighbours, B.s2 + 0.3) * f, '#5B6676', 24);
    gcard(env, win(env, t, B.s2 + 0.3, B.s3 + 0.1) * f, 'CORNER ROOMS', [['windows on two walls', INK], ['a breeze across the room', TEAL, pr(t, B.breeze - 0.3, B.breeze)]], { size: 44 });
    chip(env, 'in', [29.6, 15, 4.6], win(env, t, B.air - 0.2, B.s3 + 0.2) * f, TEAL, 24); chip(env, 'out', [23.3, 5.2, 4.6], win(env, t, B.air + 0.5, B.s3 + 0.2) * f, TEAL, 24);
    chip(env, 'high window', [-2.8, 16.7, 4.3], win(env, t, B.high, B.s4 + 0.4) * f, BRAND.orange, 26);
    gcard(env, win(env, t, B.s3 + 0.3, B.s4 + 0.2) * f, 'FACING A NEIGHBOUR', [['high windows: light + privacy', INK], ['if your local rules allow', BRAND.orange, pr(t, B.rules - 0.3, B.rules)]], { size: 44 });
    chip(env, 'the darkest spot', [15, 18, 6.6], win(env, t, B.darkest, B.living - 0.2) * f, '#2A3B52', 26);
    chip(env, 'living room here?', [15, 17, 5.6], win(env, t, B.living - 0.2, B.living + 0.6) * f, RED, 24); chip(env, 'living in a corner', [9.5, 11, 5.4], win(env, t, B.living + 1.4, B.skylight - 0.3) * f, TEAL, 24);
    chip(env, 'skylight over the dining', [16.3, 16.8, 8], win(env, t, B.skylight, B.s5 + 0.3) * f, BRAND.orange, 24);
    chip(env, 'stair core serves both levels', [12.3, 16.8, 13.6], win(env, t, B.stair5 + 0.3, B.eng) * f, BRAND.orange, 24);
    chip(env, 'own entry', [12.3, 1, 3.2], win(env, t, B.own, B.designed) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['neighbours', 'front', 'back', 'corner', 'breeze', 'high', 'privacy', 'darkest', 'living', 'skylight', 'stacks', 'stair', 'own', 'engineer', 'designed'] };
};
