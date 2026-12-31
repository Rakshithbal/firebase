// Y46 chapter 3 — Living areas (S3_1–S3_4). Which rooms want the morning most: Kitchen, Prayer and Living rise along the east front under the low
// gold sun. S3_2: a morning shaft lands in the kitchen's east window and the kitchen glows (the orange idea); the prayer corner catches the
// first light (gold); the living room shares the front behind the verandah. S3_3: the dial / sun swing to the afternoon; a Dining block placed
// on the west side glows hot (red) → it slides to the middle of the house and cools (teal); "front and the middle" chips. S3_4: the back rooms
// stand up (a deep house), the roof drops on, the courtyard cap slides away and a soft shaft of light drops into the centre.
// [VERIFY: kitchen and daytime rooms towards the east as a common practical choice — architect].
import { W, gcard, chip, win, blk, bare, FOOT, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { morning: w('S3_1', 'morning'), kitchen: w('S3_1', 'kitchen'), gathers: w('S3_1', 'gathers'),
    s2: tl.start('S3_2'), kitchen2: w('S3_2', 'kitchen'), early: w('S3_2', 'early'), breakfast: w('S3_2', 'breakfast'), cools: w('S3_2', 'cools'), prayer: w('S3_2', 'prayer'), first: w('S3_2', 'first'),
    living: w('S3_2', 'living'), verandah: w('S3_2', 'verandah'), glare: w('S3_2', 'glare'),
    s3: tl.start('S3_3'), afternoon: w('S3_3', 'afternoon'), lunch: w('S3_3', 'lunch'), back: w('S3_3', 'back'), dining: w('S3_3', 'dining'), west: w('S3_3', 'west'), warm: w('S3_3', 'warm'),
    keep: w('S3_3', 'keep'), front: w('S3_3', 'front'), middle: w('S3_3', 'middle'),
    s4: tl.start('S3_4'), deep: w('S3_4', 'deep'), court: w('S3_4', 'courtyard'), shaft: w('S3_4', 'shaft'), centre: w('S3_4', 'centre'), direct: w('S3_4', 'direct') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.front, { s: 16, yaw: -0.6, pitch: 0.9, fy: 12 })), HOLD(B.gathers, Object.assign({}, C.front, { s: 16, yaw: -0.45, pitch: 0.9, fy: 12 })),
    HOLD(B.kitchen2 + 0.3, Object.assign({}, C.kitchen, { yaw: -0.5 })), HOLD(B.cools, Object.assign({}, C.kitchen, { yaw: -0.38 })),
    HOLD(B.prayer + 0.2, Object.assign({}, C.kitchen, { s: 27, fx: 16, fy: 12, yaw: -0.25, pitch: 1.05 })), HOLD(B.living - 0.3, Object.assign({}, C.kitchen, { s: 27, fx: 16, fy: 12, yaw: -0.15, pitch: 1.05 })),
    HOLD(B.living + 0.6, Object.assign({}, C.porch, { s: 24, yaw: -0.35 })), HOLD(B.s3, Object.assign({}, C.porch, { s: 24, yaw: -0.25 })),
    HOLD(B.lunch + 0.2, Object.assign({}, C.dial, { yaw: -1.2, s: 16, fx: 31, fy: 25, pitch: 1.05 })), HOLD(B.dining - 0.2, Object.assign({}, C.dial, { yaw: -1.3, s: 16, fx: 31, fy: 25, pitch: 1.05 })),
    HOLD(B.west + 0.3, Object.assign({}, C.north, { s: 22, yaw: -1.6, pitch: 1.05, fx: 15, fy: 28 })), HOLD(B.middle + 0.4, Object.assign({}, C.north, { s: 22, yaw: -1.45, pitch: 1.05, fx: 15, fy: 25 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.mid, { s: 19, yaw: -0.75, pitch: 1.15, fx: 21, fy: 23, fz: 4 })), HOLD(to + 0.3, Object.assign({}, C.mid, { s: 19.5, yaw: -0.55, pitch: 1.15, fx: 21, fy: 23, fz: 4 }))];
  const FRONTR = ['kitchen', 'prayer', 'living'], BACKR = ['bed1', 'bed2', 'stair', 'toilet', 'store'];
  const sunU = (t) => { let u = 0.08; u = U.lerp(u, 0.86, U.easeInOut(pr(t, B.afternoon - 0.4, B.back))); u = U.lerp(u, 0.5, pr(t, B.keep - 0.3, B.middle + 0.5)); u = U.lerp(u, 0.3, pr(t, B.s4 - 0.3, B.deep + 0.5)); return u; };
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); const u = sunU(t);
    FRONTR.forEach((k, i) => blk(E, k, pr(t, B.morning - 0.3 + i * 0.25, B.morning + 0.4 + i * 0.25), 1, [0, -8]));
    E.door.set(12.5, pr(t, B.morning + 0.6, B.morning + 1.1));
    E.verandah.set(pr(t, B.morning + 0.6, B.morning + 1.3), 0, win(env, t, B.verandah - 0.3, B.s3, 0.5));
    E.sun.ball(u, 1, pr(t, B.afternoon - 0.2, B.back) * (1 - pr(t, B.keep, B.middle)));
    env.sunTo(u, 0.8 * pr(t, from, from + 1.2) * (1 - pr(t, to - 1.0, to)) * (1 - 0.6 * pr(t, B.s4 - 0.3, B.deep)));
    // the kitchen's morning shaft (orange idea) + prayer corner first light
    const ks = win(env, t, B.kitchen2 - 0.4, B.s3 + 0.3, 0.5); E.shaft.set(ks); E.wins.kitE.glow(ks, '#FFD9A0'); E.blocks.kitchen.glow(0.85 * win(env, t, B.kitchen2 - 0.2, B.prayer, 0.4), BRAND.orange);
    E.blocks.prayer.glow(0.95 * win(env, t, B.prayer - 0.2, B.living, 0.4), '#FFB347');
    E.rays.set(0.9 * win(env, t, B.first - 0.5, B.living + 0.2, 0.4), 0.06, [[17.25, E.HY0 + 0.6, 4.2], [16.4, E.HY0 + 1, 5.2], [18.1, E.HY0 + 1, 5.2]], E.GOLD, pr(t, B.first - 0.5, B.first + 0.4), 0.7);
    E.tints.east.set(0.4 * win(env, t, B.morning - 0.3, B.s3, 0.6));
    E.blocks.living.glow(0.5 * win(env, t, B.living - 0.2, B.s3, 0.4), '#FFD27A');
    // dining on the west (hot) → slides to the middle (cool)
    const dA = pr(t, B.dining - 0.5, B.dining + 0.2), mv = U.easeInOut(pr(t, B.keep, B.middle + 0.3));
    const R0 = E.ROOMS.dining.west, R1 = E.ROOMS.dining.r; const rect = R0.map((v, i) => v + (R1[i] - v) * mv);
    blk(E, 'dining', dA, 1, [0, 0], rect);
    const hot = win(env, t, B.west - 0.3, B.keep + 0.4, 0.4) * (1 - mv); E.blocks.dining.glow(Math.max(0.9 * hot, 0.7 * win(env, t, B.middle, B.s4 + 0.4, 0.4) * mv), mv > 0.5 ? TEAL : RED); E.blocks.dining.heat(hot, 0.75);
    E.wins.dinW.on = mv < 0.05 && dA > 0.95 ? 1 : 0; E.wins.dinW.glow(hot, '#FF8A5A');
    E.rays.set(Math.max(0, win(env, t, B.dining, B.keep + 0.2, 0.4)) * (u > 0.6 ? 1 : 0), u, [[14, E.WY + 0.2, 2.2], [16, E.WY + 0.2, 3.2]], E.HOT, 1, 0.8);
    if (u <= 0.6 && win(env, t, B.first - 0.5, B.living + 0.2, 0.4) > 0.01) E.rays.set(0.9 * win(env, t, B.first - 0.5, B.living + 0.2, 0.4), 0.06, [[17.25, E.HY0 + 0.6, 4.2], [16.4, E.HY0 + 1, 5.2], [18.1, E.HY0 + 1, 5.2]], E.GOLD, pr(t, B.first - 0.5, B.first + 0.4), 0.7);
    E.dial.set(win(env, t, B.s3 - 0.4, B.s4 + 0.4, 0.6)); E.dial.pointer(u, 1); E.dial.halves(u < 0.5 ? 0.6 : 0, u > 0.6 ? 0.8 : 0);
    // the deep house: back rooms stand up, roof drops on, courtyard opens and soft light drops into the centre
    BACKR.forEach((k, i) => blk(E, k, pr(t, B.deep - 0.6 + i * 0.08, B.deep + 0.1 + i * 0.08)));
    E.roof.set(pr(t, B.deep + 0.1, B.court - 0.1)); E.roof.shaft(pr(t, B.court, B.shaft), pr(t, B.shaft - 0.2, B.centre));
    E.tints.court.set(0.5 * pr(t, B.shaft, B.centre + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Living areas', from + 0.4);
    const qa = win(env, t, B.morning - 0.2, B.s2 + 0.6) * f;
    gcard(env, qa, 'WHO WANTS THE MORNING?', [['usually the kitchen', BRAND.orange, pr(t, B.kitchen - 0.3, B.kitchen)], ['and where the family gathers', INK, pr(t, B.gathers - 0.4, B.gathers)]], { size: 44 });
    chip(env, 'early light', [21, 10, 6.4], win(env, t, B.early - 0.2, B.prayer) * f, BRAND.orange, 24);
    chip(env, 'prayer corner', [17.25, 12, 6.4], win(env, t, B.prayer, B.living) * f, '#B8741E', 24);
    chip(env, 'living + verandah', [9.3, 9, 6.2], win(env, t, B.living, B.s3) * f, BRAND.orange, 24);
    chip(env, 'warm after lunch', [15, 34, 6.4], win(env, t, B.warm - 0.4, B.keep + 0.2) * f, RED, 24);
    const ka = win(env, t, B.keep - 0.2, B.s4 + 0.2) * f;
    gcard(env, ka, 'DAYTIME ROOMS', [['towards the front', INK], ['and the middle', TEAL, pr(t, B.middle - 0.3, B.middle)]], { size: 46, kc: '#7FE0D6' });
    const ca = win(env, t, B.court - 0.2, to) * f;
    gcard(env, ca, 'A DEEP HOUSE?', [['a courtyard or light shaft', INK], ['soft light, no direct sun', TEAL, pr(t, B.direct - 0.5, B.direct)]], { size: 44, kc: '#7FE0D6' });
  }
  return { from, to, keys, update, draw, words: ['morning', 'kitchen', 'early', 'prayer', 'living', 'afternoon', 'west', 'warm', 'front', 'middle', 'courtyard', 'shaft'] };
};
