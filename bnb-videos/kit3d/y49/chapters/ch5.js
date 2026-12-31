// Y49 chapter 5 — Checks (S5_1–S5_6). Piles + bags in the yard. First: two timber measuring boxes fill level (teal rims) while a loose shovelled heap
// turns red. Second: a red bucket of extra water tips toward the mixer and a faint crack spreads on the slab; then the bucket lifts away and turns teal —
// "water · your engineer's mix" (no amount). Third: dashed "calculator" outlines over the piles; the stone pile was delivered short — orange gap flag;
// the calculator board shows "calculated" results. S5_6: three chips vibration · testing · curing "ask your engineer" (no days, no methods).
// [VERIFY: measuring by boxes; extra water can reduce strength and the engineer sets the water; vibration, testing and curing agreed with the engineer — engineer]
import { W, chip, note, TEAL, RED, cross, tick } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, O, ctx } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), site: w('S5_1', 'site'), s2: tl.start('S5_2'), measure: w('S5_2', 'measure'), boxes: w('S5_2', 'boxes'), shovel: w('S5_2', 'shovel'),
    s3: tl.start('S5_3'), water: w('S5_3', 'water'), extra: w('S5_3', 'extra'), easier: w('S5_3', 'easier'), weaker: w('S5_3', 'weaker'), sets: w('S5_3', 'sets'),
    s4: tl.start('S5_4'), follow: w('S5_4', 'follow'), mix: w('S5_4', 'mix'), conv: w('S5_4', 'convenience'), s5: tl.start('S5_5'), compare: w('S5_5', 'compare'), said: w('S5_5', 'said'), gap: w('S5_5', 'gap'), mistake: w('S5_5', 'mistake'),
    s6: tl.start('S5_6'), vib: w('S5_6', 'vibration'), test: w('S5_6', 'testing'), cur: w('S5_6', 'curing') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.piles, { s: 34, yaw: -0.3, fy: 9, fz: 2, tx: 1060 })), HOLD(B.s2 - 0.2, Object.assign({}, K.boxes, { s: 62, yaw: -0.35 })),
    HOLD(B.shovel - 0.3, Object.assign({}, K.boxes, { s: 70, yaw: -0.1, fx: 15.5 })), HOLD(B.s3 + 0.2, Object.assign({}, K.bucket)), HOLD(B.weaker, Object.assign({}, K.bucket, { s: 50, yaw: 0.05, fx: 15, fy: 21, ty: 520 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.bucket, { s: 64, yaw: 0.3, fx: 22.5, fy: 14.5, fz: 3.4, ty: 560 })), HOLD(B.compare - 0.2, Object.assign({}, K.piles, { s: 42, yaw: 0.0, fx: 18, fy: 8.5, fz: 2.4, tx: 1100 })),
    HOLD(B.gap - 0.2, Object.assign({}, K.piles, { s: 54, yaw: 0.15, fx: 22, fy: 9, fz: 2.0, tx: 1160 })), HOLD(B.s6 + 0.2, Object.assign({}, K.site, { s: 34, yaw: -0.3, fx: 15, fy: 18, fz: 2.4, tx: 1120 })),
    HOLD(to + 0.6, Object.assign({}, K.site, { s: 35, yaw: -0.4, fx: 15, fy: 18, fz: 2.4, tx: 1120 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.piles.set([0, 1, 1], { ghost: P(t, B.said - 0.3, B.said + 0.3), short: P(t, B.gap - 0.6, B.gap - 0.1) });
    C.bags.set(8);
    C.mixer.set(1, 1);
    const ma = P(t, B.measure - 0.4, B.measure + 0.2) * (1 - P(t, B.s3 + 0.3, B.s3 + 0.9));
    C.measure.set(ma, P(t, B.boxes - 0.3, B.boxes + 0.8), P(t, B.boxes + 0.4, B.boxes + 0.8), P(t, B.shovel - 0.6, B.shovel), P(t, B.shovel, B.shovel + 0.4));
    const ba = P(t, B.s3 - 0.2, B.s3 + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.4));
    C.bucket.set(ba, P(t, B.extra - 0.1, B.easier), P(t, B.s4 + 0.1, B.follow + 0.4), P(t, B.mix - 0.4, B.mix + 0.2));
    C.slab.set(1, 0, P(t, B.weaker - 0.2, B.sets + 0.3) * (1 - P(t, B.mix - 0.2, B.mix + 0.6)));
    C.calc.set(P(t, B.compare - 0.4, B.compare + 0.3)); C.calc.redraw('c5' + (t > B.said), -1, 2, t > B.said - 0.2 ? 1 : 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Checks on site', from + 0.4);
    const a0 = P(t, B.site - 0.3, B.site + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a0, 'THE NUMBERS ONLY HELP', [['if the site follows them', INK]]);
    const a1 = P(t, B.measure - 0.3, B.measure + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'FIRST', [['measure with boxes', TEAL], ['not by the shovel', RED, P(t, B.shovel - 0.4, B.shovel)]]);
    chip(env, 'boxes', C.measure.boxes, P(t, B.boxes + 0.5, B.boxes + 0.8) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 10, 24);
    chip(env, 'by the shovel', C.measure.heap, P(t, B.shovel + 0.1, B.shovel + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 10, 24);
    const a2 = P(t, B.water - 0.3, B.water + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'SECOND: WATER', [['extra water: easier to pour', INK, P(t, B.easier - 0.4, B.easier)], ['but it can set weaker', RED, P(t, B.weaker - 0.4, B.weaker)]]);
    chip(env, 'extra water', C.bucket.top, P(t, B.extra, B.extra + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 10, 24);
    const a3 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'THE AMOUNT FOLLOWS', [['your engineer\u2019s mix', TEAL, P(t, B.mix - 0.4, B.mix)], ['not the day\u2019s convenience', INK, P(t, B.conv - 0.5, B.conv)]]);
    chip(env, 'water \u00B7 your engineer\u2019s mix', C.bucket.top, P(t, B.mix, B.mix + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 10, 24);
    const a4 = P(t, B.compare - 0.3, B.compare + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a4, 'THIRD: COMPARE', [['what you bought vs. the calculator', INK], ['a big gap means a mistake', BRAND.orange, P(t, B.gap - 0.4, B.gap)]], { w: 680 });
    chip(env, 'gap', C.piles.gapAt || [21.8, 9.5, 3], P(t, B.gap, B.gap + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), BRAND.orange, 10, 28);
    const a5 = P(t, B.s6 - 0.2, B.s6 + 0.2) * f;
    if (a5 > 0) { note(env, a5, 'ASK YOUR ENGINEER ABOUT', [['vibration', INK, P(t, B.vib - 0.3, B.vib)], ['testing', INK, P(t, B.test - 0.3, B.test)], ['curing', INK, P(t, B.cur - 0.3, B.cur)]]); }
  }
  return { from, to, keys, update, draw, words: ['site', 'boxes', 'shovel', 'water', 'extra', 'weaker', 'engineer\'s', 'mix', 'compare', 'gap', 'mistake', 'vibration', 'testing', 'curing'] };
};
