// Y54 chapter 2 — Rate (S2_1–S2_5). "The price of borrowing": the RATE dial glows and turns up on "higher"; every block's orange layer thickens and the
// blocks grow. S2_2 a rate gauge rises, its needle drifts up and down ("floating"); a second gauge carries a teal padlock ("fixed for a period").
// S2_3 two outcomes on the rail: the blocks grow taller ("change your EMI") or the rail stretches longer ("change the tenure"). S2_4 "ask your bank which
// it does, and how you'll be told". S2_5 two offer cards: A with only a big RATE tag (red), B with TOTAL REPAID + FEES (teal).
// [VERIFY: floating vs fixed; a rate change may alter the EMI or the tenure and how borrowers are informed; fees to include when comparing — bank / CA]
import { W, note, chip, TEAL } from './_ui.js';
import { offer } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, E, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), price: w('S2_1', 'price'), higher: w('S2_1', 'higher'), bigger: w('S2_1', 'bigger'), s2: tl.start('S2_2'), float: w('S2_2', 'floating'), fixed: w('S2_2', 'fixed'),
    s3: tl.start('S2_3'), emi: w('S2_3', 'emi'), ten: w('S2_3', 'tenure'), s4: tl.start('S2_4'), told: w('S2_4', 'told'), s5: tl.start('S2_5'), total: w('S2_5', 'total'), fees: w('S2_5', 'fees'), head: w('S2_5', 'headline') };
  const K = E.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.calc, { s: 55, yaw: -0.2, fx: 8.6 })), HOLD(B.higher - 0.2, Object.assign({}, K.calc, { s: 57.5, yaw: -0.08, fx: 8.6 })),
    HOLD(B.higher + 1.2, Object.assign({}, K.rail, { s: 48, yaw: -0.38 })), HOLD(B.s2 - 0.2, Object.assign({}, K.rail, { s: 49.6, yaw: -0.25 })),
    HOLD(B.float + 0.4, Object.assign({}, K.gauges, { s: 52.5, yaw: -0.2 })), HOLD(B.s3 - 0.3, Object.assign({}, K.gauges, { s: 55, yaw: -0.02 })),
    HOLD(B.emi + 0.2, Object.assign({}, K.railLong, { s: 44.8, yaw: -0.35, fy: 16 })), HOLD(B.s5 - 0.4, Object.assign({}, K.railLong, { s: 46.4, yaw: -0.2, fy: 16 })),
    HOLD(B.s5 + 0.9, { s: 62, yaw: -0.12, pitch: 1.1, tx: 1230, ty: 540, fx: 14.4, fy: 18.5, fz: 4.4 }), HOLD(to + 0.5, { s: 64, yaw: 0.02, pitch: 1.1, tx: 1230, ty: 540, fx: 14.4, fy: 18.5, fz: 4.4 })];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const r = U.easeInOut(P(t, B.higher - 0.2, B.higher + 0.8)) * (1 - U.easeInOut(P(t, B.s2, B.s2 + 0.8)));
    const rl = P(t, B.price - 0.3, B.price + 0.2) * (1 - P(t, B.s2, B.s2 + 0.5));
    E.calc.set(1, [0, rl, 0], [0, 1.2 * r, 0], 0.5 * r);
    const up = U.easeInOut(P(t, B.emi - 0.2, B.emi + 0.6)) * (1 - U.easeInOut(P(t, B.ten - 0.5, B.ten)));
    const st = U.easeInOut(P(t, B.ten - 0.2, B.ten + 0.8)) * (1 - U.easeInOut(P(t, B.s5 - 0.2, B.s5 + 0.6)));
    E.rail.set({ k: 1, h: 3.0 * (1 + 0.22 * r) * (1 + 0.3 * up), f0: 0.82 + 0.08 * r, f1: 0.18 + 0.2 * r, n: 12 + 4 * st, len: 20 + 6.5 * st, glow: 0.4 * r + 0.4 * up, endA: st });
    const ga = P(t, B.float - 0.6, B.float) * (1 - P(t, B.s5 - 0.6, B.s5)), drift = P(t, B.float, B.float + 0.5) * (0.55 * Math.sin(2.2 * (t - B.float)) + 0.2 * Math.sin(5.1 * (t - B.float)));
    E.gauges[0].set(ga, drift, U.bump(t, B.float + 0.3, 0.4));
    E.gauges[1].set(P(t, B.fixed - 0.5, B.fixed) * (1 - P(t, B.s5 - 0.6, B.s5)), -0.15, 0, P(t, B.fixed, B.fixed + 0.5));
    const ka = P(t, B.s5 - 0.2, B.s5 + 0.4), bad = P(t, B.head - 0.3, B.head), good = P(t, B.total - 0.2, B.total + 0.2);
    const ca = G.cards[1]; ca.paint('a' + (bad > 0.5 ? 1 : 0), offer('rate', bad)); ca.set(ka, [11.2, 18.5, 4.4], { w: 5.4, h: 5.4, rotY: 0.18, tilt: -0.1, color: bad > 0.5 ? '#6E2A22' : '#20324A' });
    const cb = G.cards[2]; cb.paint('b' + (good > 0.5 ? 1 : 0), offer('total', good)); cb.set(P(t, B.s5, B.s5 + 0.6), [17.6, 18.5, 4.4], { w: 5.4, h: 5.4, rotY: -0.15, tilt: -0.1, color: good > 0.5 ? '#1B5550' : '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Rate', from + 0.4);
    note(env, P(t, B.price - 0.4, B.price) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THE RATE', [['the price of borrowing', INK], ['higher rate \u2192 bigger EMI', BRAND.orange, P(t, B.bigger - 0.4, B.bigger)]], { sub: '[same loan \u00B7 no rates shown]' });
    chip(env, 'more interest', E.rail.blockAt(3, 0.4), P(t, B.higher + 0.2, B.higher + 0.6) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 20, 24);
    note(env, P(t, B.float - 0.4, B.float) * (1 - P(t, B.s3 - 0.3, B.s3)), 'RATE TYPES', [['floating \u00B7 can move', BRAND.orange], ['fixed for a period', '#7FE0D6', P(t, B.fixed - 0.4, B.fixed)]], { sub: '[check your loan terms]' });
    chip(env, 'floating', E.gauges[0].top(), P(t, B.float, B.float + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 10, 24);
    chip(env, 'fixed for a period', E.gauges[1].top(), P(t, B.fixed + 0.2, B.fixed + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 10, 24);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'WHEN IT CHANGES, THE BANK MAY', [['change your EMI', BRAND.orange, P(t, B.emi - 0.4, B.emi)], ['or change the tenure', INK, P(t, B.ten - 0.4, B.ten)]],
      { w: 640, sub: P(t, B.s4 - 0.2, B.s4 + 0.2) > 0.5 ? 'ask your bank which \u2014 and how you\u2019ll be told' : '' });
    chip(env, 'bigger EMI', E.rail.blockAt(6, 0.4), P(t, B.emi, B.emi + 0.4) * (1 - P(t, B.ten - 0.5, B.ten - 0.2)), BRAND.orange, 20, 24);
    chip(env, 'longer tenure', E.rail.end(3.8), P(t, B.ten + 0.4, B.ten + 0.8) * (1 - P(t, B.s5 - 0.4, B.s5)), '#7D7770', 20, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'COMPARE OFFERS ON', [['the total you\u2019ll repay', '#7FE0D6', P(t, B.total - 0.4, B.total)], ['+ fees, not just the rate', INK, P(t, B.fees - 0.4, B.fees)]], { kc: TEAL, sub: '[bank / CA]' });
  }
  return { from, to, keys, update, draw, words: ['rate', 'borrowing', 'higher', 'bigger', 'floating', 'fixed', 'emi', 'tenure', 'total', 'fees'] };
};
