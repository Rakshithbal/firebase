// Y58 chapter 2 — Layout (S2_1–S2_6). The house steps off; the buildable line stays; 3D board "three common shapes: block · L · U"; the massing
// morphs: a compact block in the middle (its centre goes dark, red chip "no outside wall") → an L with a green corner garden and glowing faces that look
// onto it → a U around a teal courtyard ("light and air from the inside", "private from the road"). S2_4 the courtyard house builds back with room chips
// (Entrance, Living, Kitchen, Dining, Bedrooms); S2_5 two bathroom blocks slide together with one glowing wet wall and a drain line; S2_6 3D board
// "three bedrooms? test it on paper with your engineer". [VERIFY: three bedrooms on one floor after setbacks; bathroom grouping wording — engineer].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { three: w('S2_1', 'three'), one: w('S2_1', 'one'), compact: w('S2_1', 'compact'), round: w('S2_1', 'round'), simple: w('S2_1', 'simple'), centre: w('S2_1', 'centre'), outside: w('S2_1', 'outside'),
    s2: tl.start('S2_2'), l: w('S2_2', 'l'), sides: w('S2_2', 'sides'), corner: w('S2_2', 'corner'), garden: w('S2_2', 'garden'), look: w('S2_2', 'look'),
    s3: tl.start('S2_3'), u: w('S2_3', 'u'), court: w('S2_3', 'courtyard'), light: w('S2_3', 'light'), priv: w('S2_3', 'private'),
    s4: tl.start('S2_4'), order: w('S2_4', 'order'), entrance: w('S2_4', 'entrance'), living: w('S2_4', 'living'), kitchen: w('S2_4', 'kitchen'), dining: w('S2_4', 'dining'), gathers: w('S2_4', 'gathers'), beds: w('S2_4', 'bedrooms'), quiet: w('S2_4', 'quieter'),
    s5: tl.start('S2_5'), group: w('S2_5', 'group'), wet: w('S2_5', 'wet'), drain: w('S2_5', 'drain'),
    s6: tl.start('S2_6'), fit: w('S2_6', 'fit'), test: w('S2_6', 'test'), eng: w('S2_6', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 14.5, yaw: -0.4 })), HOLD(B.three - 0.2, Object.assign({}, C.wide, { s: 14.5, yaw: -0.3 })),
    HOLD(B.three + 0.9, P.boardCam(P.boards.shapes, { yaw: 0.05 })), HOLD(B.one - 0.2, P.boardCam(P.boards.shapes, { yaw: -0.05 })),
    HOLD(B.one + 1.0, Object.assign({}, C.hero, { s: 13.9, yaw: -0.6, pitch: 0.98, tx: 1200 })), HOLD(B.s2 - 0.2, Object.assign({}, C.hero, { s: 13.9, yaw: -0.45, pitch: 0.98, tx: 1200 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.hero, { s: 13.9, yaw: -1.0, pitch: 0.98, tx: 1200 })), HOLD(B.s3 - 0.2, Object.assign({}, C.hero, { s: 13.9, yaw: -1.15, pitch: 0.98, tx: 1200 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.hero, { s: 13.9, yaw: -0.2, pitch: 0.98, tx: 1200, fy: 24 })), HOLD(B.s4 - 0.2, Object.assign({}, C.hero, { s: 13.9, yaw: -0.05, pitch: 0.98, tx: 1200, fy: 24 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.top, { s: 18, yaw: -0.2, pitch: 0.62, tx: 1180, fx: 17 })), HOLD(B.s5 - 0.2, Object.assign({}, C.top, { s: 18, yaw: -0.35, pitch: 0.62, tx: 1180, fx: 17 })),
    HOLD(B.s5 + 0.8, Object.assign({}, C.court, { s: 21.8, fx: 16, fy: 31, yaw: -0.3, pitch: 0.85, fz: 2.5 })), HOLD(B.s6 - 0.2, Object.assign({}, C.court, { s: 21.8, fx: 16, fy: 31, yaw: -0.15, pitch: 0.85, fz: 2.5 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.wide, { s: 14.5, yaw: -0.5, tx: 1180 })), HOLD(B.test - 0.2, Object.assign({}, C.wide, { s: 14.5, yaw: -0.4, tx: 1180 })),
    HOLD(B.test + 0.9, P.boardCam(P.boards.paper, { yaw: -0.2 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const back = pr(t, B.s4 - 0.3, B.s4 + 1.6);
    P.houses.A.build(Math.max(1 - pr(t, from + 0.3, B.three), back));
    P.buildLine.set(pr(t, from + 0.5, from + 1.5) * (1 - pr(t, B.s4 - 0.3, B.s4 + 0.2)), 0.8);
    P.boards.shapes.set(pr(t, B.three - 0.3, B.three + 0.2) * (1 - pr(t, B.one + 0.2, B.one + 0.6)));
    const mp = pr(t, B.compact - 0.4, B.compact + 0.4) * (1 - pr(t, B.s4 - 0.5, B.s4));
    const u1 = pr(t, B.l - 0.2, B.l + 0.9), u2 = pr(t, B.u - 0.2, B.u + 0.9);
    const core = win(env, t, B.centre - 0.2, B.s2 + 0.2, 0.4);
    if (u2 > 0) P.massing.set(mp, 'L', 'U', u2); else P.massing.set(mp, 'block', 'L', u1, { core });
    P.shapeFx.L(pr(t, B.corner - 0.2, B.corner + 0.6) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.3)), pr(t, B.look - 0.3, B.look + 0.4) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.3)));
    P.shapeFx.U(pr(t, B.court - 0.2, B.court + 0.6) * (1 - pr(t, B.s4 - 0.5, B.s4)), pr(t, B.light - 0.3, B.light + 0.4) * (1 - pr(t, B.s4 - 0.5, B.s4)));
    P.bathCluster.set(win(env, t, B.group - 0.6, B.s6 + 0.3, 0.5), pr(t, B.group, B.group + 0.9), pr(t, B.wet - 0.2, B.wet + 0.4), pr(t, B.drain - 0.2, B.drain + 0.8));
    P.boards.paper.set(pr(t, B.test - 0.3, B.test + 0.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The layout', from + 0.4);
    gcard(env, win(env, t, B.one - 0.2, B.s2) * f, 'ONE · A COMPACT BLOCK', [['open space all round', INK], ['simple to build', INK, pr(t, B.simple - 0.3, B.simple)], ['centre rooms: no outside wall', RED, pr(t, B.centre - 0.3, B.centre)]], { size: 42 });
    chip(env, 'no outside wall', [20, 25.5, 6.2], win(env, t, B.centre + 0.2, B.s2) * f, RED, 24);
    gcard(env, win(env, t, B.s2 - 0.1, B.s3) * f, 'TWO · AN L SHAPE', [['the house takes two sides', INK, pr(t, B.sides - 0.3, B.sides)], ['rooms look onto the garden', BRAND.orange, pr(t, B.garden - 0.3, B.garden)]], { size: 42 });
    chip(env, 'corner garden', [26, 29, 1.2], win(env, t, B.corner + 0.3, B.s3) * f, '#3E7A3A', 24);
    gcard(env, win(env, t, B.s3 - 0.1, B.s4) * f, 'THREE · U OR COURTYARD', [['light and air from the inside', INK, pr(t, B.light - 0.3, B.light)], ['private from the road', TEAL, pr(t, B.priv - 0.3, B.priv)]], { size: 42 });
    chip(env, 'courtyard', [20, 29, 1.2], win(env, t, B.court + 0.3, B.s4) * f, TEAL, 24);
    const ra = win(env, t, B.entrance - 0.2, B.s5) * f;
    chip(env, 'Entrance', [23, 17.5, 6.4], ra, LABEL); chip(env, 'Living', [12, 17.5, 6.4], ra * pr(t, B.living - 0.1, B.living + 0.2), LABEL);
    chip(env, 'Kitchen', [8.5, 33, 6.4], ra * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), BRAND.orange); chip(env, 'Dining', [8.5, 25, 6.4], ra * pr(t, B.dining - 0.1, B.dining + 0.2), BRAND.orange);
    chip(env, 'Bedrooms', [23.5, 29, 6.4], ra * pr(t, B.beds - 0.1, B.beds + 0.2), LABEL);
    gcard(env, win(env, t, B.order - 0.3, B.s5) * f, 'A CLEAR ORDER', [['entrance + living near the road', INK, pr(t, B.entrance - 0.3, B.entrance)], ['kitchen + dining where the family gathers', BRAND.orange, pr(t, B.kitchen - 0.3, B.kitchen)], ['bedrooms on the quieter side', INK, pr(t, B.beds - 0.3, B.beds)]], { size: 38 });
    chip(env, 'one wet wall', [16, 31, 6.3], win(env, t, B.wet, B.s6 + 0.2) * f, TEAL, 24); chip(env, 'one drain line', [16, 38.6, 0.8], win(env, t, B.drain + 0.2, B.s6 + 0.2) * f, TEAL, 22);
    gcard(env, win(env, t, B.group - 0.3, B.s6 + 0.2) * f, 'GROUP THE BATHROOMS', [['side by side, not scattered', INK], ['shared wet walls', TEAL, pr(t, B.wet - 0.3, B.wet)], ['shared drain lines', TEAL, pr(t, B.drain - 0.3, B.drain)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['three', 'compact', 'centre', 'l', 'garden', 'u', 'courtyard', 'entrance', 'living', 'kitchen', 'dining', 'bedrooms', 'group', 'wet', 'drain', 'test', 'engineer'] };
};
