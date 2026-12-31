// Y43 chapter 3 — Reading results (S3_1–S3_5). The schedule stands at the back; each row turns into a small 3D bundle of its bars (three thicknesses)
// with a BLANK weight tag; the bundles slide together into one stack with a blank TOTAL tag (budget); they separate again, each tag lit teal (the split:
// what to order); a unit chip flips between kg and tonnes. [VERIFY: how the BNB calculator displays results (per diameter, total, units) — BNB tool owner]
import { W, chip, note, pill, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), mult: w('S3_1', 'multiplies'), wpm: w('S3_1', 'weight'), len: w('S3_1', 'length'), num: w('S3_1', 'number'), s2: tl.start('S3_2'), each: w('S3_2', 'each'),
    add: w('S3_2', 'add'), total: w('S3_2', 'total'), s3: tl.start('S3_3'), budget: w('S3_3', 'budget'), s4: tl.start('S3_4'), split: w('S3_4', 'split'), order: w('S3_4', 'order'),
    sep: w('S3_4', 'separately'), s5: tl.start('S3_5'), units: w('S3_5', 'units'), kg: w('S3_5', 'kilograms'), tonnes: w('S3_5', 'tonnes') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.bundles, { s: 30, yaw: -0.45, fy: 23, fz: 2.5 })), HOLD(B.wpm - 0.2, Object.assign({}, K.bundles, { fy: 22, fz: 2.2 })),
    HOLD(B.add - 0.3, K.stack), HOLD(B.s3 + 0.4, Object.assign({}, K.stack, { s: 50, yaw: -0.12 })), HOLD(B.s4 + 0.1, Object.assign({}, K.bundles, { s: 36, yaw: -0.2 })),
    HOLD(B.s5 + 0.2, Object.assign({}, K.bundles, { s: 38, yaw: -0.36 })), HOLD(to + 0.6, Object.assign({}, K.bundles, { s: 40, yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const back = 1 - P(t, B.s4 - 0.5, B.s4 - 0.1);
    C.schedule.set(P(t, from, B.s1 + 0.3) * (1 - P(t, B.add - 0.5, B.add)), { lit: 3 * P(t, B.mult, B.num + 0.3) }, [15, 30]);
    const a = [0, 1, 2].map((i) => P(t, B.mult + i * 0.5 - 0.2, B.mult + i * 0.5 + 0.3));
    const merge = P(t, B.add - 0.2, B.add + 0.8) * back;
    const glow = P(t, B.split - 0.2, B.split + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5));
    C.bundles.set(a, merge, P(t, B.each - 0.4, B.each + 0.1), P(t, B.total - 0.3, B.total + 0.2) * back, { glow: [glow, glow, glow], totalGlow: P(t, B.budget - 0.4, B.budget) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Reading the result', from + 0.4);
    const a1 = P(t, B.mult - 0.3, B.mult + 0.1) * (1 - P(t, B.add - 0.3, B.add));
    note(env, a1, 'FOR EACH DIAMETER', [['kg per metre \u00D7 length', INK, P(t, B.wpm - 0.3, B.wpm)], ['\u00D7 number of bars', INK, P(t, B.num - 0.3, B.num)]]);
    const a2 = P(t, B.add - 0.3, B.add + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'ADD THEM UP', [['the total', BRAND.orange], ['roughly what to budget', INK, P(t, B.budget - 0.4, B.budget)]]);
    const a3 = P(t, B.split - 0.3, B.split + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'THE SPLIT BY DIAMETER', [['what to order', TEAL], ['each size is stocked and priced apart', INK, P(t, B.sep - 0.5, B.sep)]], { w: 680 });
    const a4 = P(t, B.units - 0.3, B.units + 0.1) * f;
    note(env, a4, 'WATCH THE UNITS', [['kilograms, or tonnes', INK]]);
    const flip = P(t, B.tonnes - 0.15, B.tonnes + 0.15), p = env.scr(...C.bundles.top(1));
    pill(env, 'kg', p[0], p[1] - 70, P(t, B.kg - 0.3, B.kg) * (1 - flip) * f, BRAND.orange, 40);
    pill(env, 'tonnes', p[0], p[1] - 70, flip * f, BRAND.orange, 40);
    void chip;
  }
  return { from, to, keys, update, draw, words: ['multiplies', 'diameter', 'total', 'budget', 'split', 'order', 'units', 'tonnes'] };
};
