// Y23 chapter 3 — Weight check (S3_1–S3_5). A platform scale and a cut sample bar; a BLANK chart board "weight per metre · from your engineer"
// (no numbers); a tape stretches along the sample, the bar settles on the scale and the display fills (no digits); "close to chart" teal vs
// "large gap" red; the middle bundle fans out to count; a SAMPLE delivery slip ticks and the pen signs only after the checks.
// [VERIFY: sold by weight; weight per metre and allowed variation (off screen); weighing method — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), weight1: w('S3_1', 'weight'), paid: w('S3_1', 'paid'), s2: tl.start('S3_2'), standard: w('S3_2', 'standard'), chart: w('S3_2', 'chart'),
    s3: tl.start('S3_3'), cut: w('S3_3', 'cut'), measure: w('S3_3', 'measure'), weigh: w('S3_3', 'weigh'), compare: w('S3_3', 'compare'),
    s4: tl.start('S3_4'), small: w('S3_4', 'small'), allows: w('S3_4', 'allows'), large: w('S3_4', 'large'), warning: w('S3_4', 'warning'),
    s5: tl.start('S3_5'), count: w('S3_5', 'count'), size: w('S3_5', 'size'), bill: w('S3_5', 'bill'), sign: w('S3_5', 'sign'), truck: w('S3_5', 'truck') };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.weigh, { s: 50, yaw: -0.55 })), HOLD(B.s1 + 1.4, K.weigh), HOLD(B.s2 + 0.6, K.chart), HOLD(B.s3 - 0.1, Object.assign({}, K.chart, { yaw: -0.45 })),
    HOLD(B.s3 + 1.0, Object.assign({}, K.weigh, { fx: 11 })), HOLD(B.weigh, Object.assign({}, K.weigh, { fx: 13.5, s: 58 })), HOLD(B.s4 + 0.4, Object.assign({}, K.weigh, { fx: 16, s: 66, yaw: -0.15 })),
    HOLD(B.s5 + 0.4, Object.assign({}, K.bundles, { s: 30, fy: 21 })), HOLD(B.bill - 0.3, Object.assign({}, K.bundles, { s: 30, fy: 21, yaw: -0.2 })), HOLD(B.bill + 0.9, K.slip), HOLD(to + 0.6, Object.assign({}, K.slip, { s: 78, yaw: 0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const wa = P(t, B.s1 - 0.2, B.s1 + 0.6) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.4));
    S.weigh.set(wa, P(t, B.measure - 0.4, B.measure + 0.6), P(t, B.weigh - 0.3, B.weigh + 0.6), P(t, B.weigh + 0.4, B.compare));
    S.chart.set(P(t, B.chart - 1.2, B.chart - 0.4) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.4)));
    const ba = P(t, B.s5 - 0.3, B.s5 + 0.3);
    S.bundles.forEach((b, i) => b.set({ a: ba, x: S.BX[i], fan: i === 1 ? P(t, B.count - 0.2, B.count + 0.9) : 0 }));
    const n = P(t, B.count + 0.6, B.count + 1.0) + P(t, B.size - 0.1, B.size + 0.3) + P(t, B.bill - 0.1, B.bill + 0.3);
    S.slip.set(P(t, B.bill - 0.2, B.bill + 0.5)); S.slip.redraw('s' + Math.round(Math.max(n, P(t, B.bill + 0.5, B.bill + 1.2) * 3) * 10), Math.max(n, P(t, B.bill + 0.5, B.bill + 1.2) * 3));
    S.pen.set(P(t, B.bill + 0.2, B.bill + 0.7), P(t, B.sign + 0.2, B.sign + 1.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Weight check', from + 0.4);
    note(env, P(t, B.weight1 - 0.4, B.weight1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'STEEL IS USUALLY SOLD BY WEIGHT', [['are you getting what you paid for?', BRAND.orange, P(t, B.paid - 0.6, B.paid - 0.2)]], { w: 680 });
    note(env, P(t, B.standard - 0.4, B.standard) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EACH BAR SIZE', [['has a standard weight per metre', INK], ['ask your engineer for the chart', BRAND.orange, P(t, B.chart - 0.4, B.chart)]], { w: 660 });
    const steps = [['cut a sample', B.cut], ['measure', B.measure], ['weigh', B.weigh], ['compare with the chart', B.compare]];
    const a3 = P(t, B.cut - 0.4, B.cut) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'AT DELIVERY', steps.map(([s, t0], i) => [(i + 1) + ' · ' + s, i === 3 ? BRAND.orange : INK, 0.25 + 0.75 * P(t, t0 - 0.2, t0 + 0.1)]));
    const sp = S.weigh.dispPt;
    chip(env, 'close to the chart', sp, P(t, B.small - 0.2, B.small + 0.2) * (1 - P(t, B.large - 0.3, B.large)), TEAL, 40, 26);
    chip(env, 'large gap = warning', sp, P(t, B.large - 0.1, B.large + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 40, 26);
    note(env, P(t, B.small - 0.4, B.small) * (1 - P(t, B.s5 - 0.3, B.s5)), 'A SMALL DIFFERENCE IS NORMAL', [['a large gap is a warning sign', '#FFD2CA', P(t, B.large - 0.3, B.large)]], { sub: '[allowed variation: ask your engineer]', w: 640 });
    chip(env, 'count the bars', S.bundles[1].top(), P(t, B.count + 0.3, B.count + 0.6) * (1 - P(t, B.bill + 0.3, B.bill + 0.8)), BRAND.orange, 30, 26);
    note(env, P(t, B.count - 0.4, B.count) * f, 'BEFORE YOU SIGN', [['count · check size against the bill', INK], ['not after the truck has left', BRAND.orange, P(t, B.truck - 0.5, B.truck - 0.1)]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['weight', 'paid', 'chart', 'measure', 'weigh', 'compare', 'small', 'large', 'warning', 'count', 'sign'] };
};
