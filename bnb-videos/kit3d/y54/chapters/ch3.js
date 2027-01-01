// Y54 chapter 3 — Tenure (S3_1–S3_5). "Where many families get caught": the TENURE dial glows. S3_2 the dial turns up: the blocks shrink, the rail stretches
// far and the total-interest coin stack grows tall in red ("smaller EMI, more interest"). S3_3 the dial turns back: the blocks grow, the rail shortens and the
// stack drops in teal. S3_4 "look at the total interest line, not just the EMI". S3_5 a dark "your age at the end?" card at the end of the rail.
// [VERIFY: a longer tenure usually raises total interest; banks consider the borrower's age at the end of the tenure — bank]
import { W, note, chip, TEAL, RED } from './_ui.js';
import { ask } from './_paint.js';
const mix = (a, b, k) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), Bc = h(b); return `rgb(${A.map((v, i) => Math.round(v + (Bc[i] - v) * k)).join(',')})`; };
export default (env) => {
  const { U, tl, BRAND, INK, G, E, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), ten: w('S3_1', 'tenure'), caught: w('S3_1', 'caught'), s2: tl.start('S3_2'), longer: w('S3_2', 'longer'), smaller: w('S3_2', 'smaller'), years: w('S3_2', 'years'), total: w('S3_2', 'total'), up: w('S3_2', 'up'),
    s3: tl.start('S3_3'), shorter: w('S3_3', 'shorter'), less: w('S3_3', 'less'), s4: tl.start('S3_4'), total2: w('S3_4', 'total'), s5: tl.start('S3_5'), age: w('S3_5', 'age'), banks: w('S3_5', 'banks') };
  const K = E.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.calc, { s: 55, yaw: -0.15, fx: 10 })), HOLD(B.longer - 0.2, Object.assign({}, K.calc, { s: 57.5, yaw: -0.02, fx: 10.2 })),
    HOLD(B.longer + 1.2, Object.assign({}, K.railLong, { s: 33.6, yaw: -0.4, fx: 16, fy: 16, fz: 2.5 })), HOLD(B.years + 0.2, Object.assign({}, K.railLong, { s: 33.6, yaw: -0.3, fx: 16, fy: 16, fz: 2.5 })),
    HOLD(B.up + 0.4, Object.assign({}, K.coins, { s: 48, yaw: -0.5 })), HOLD(B.s3 + 0.2, Object.assign({}, K.coins, { s: 48, yaw: -0.4 })),
    HOLD(B.less + 0.4, Object.assign({}, K.railLong, { s: 38.4, yaw: -0.3, fx: 15, fy: 16 })), HOLD(B.s4 + 0.2, Object.assign({}, K.railLong, { s: 38.4, yaw: -0.22, fx: 15, fy: 16 })),
    HOLD(B.total2 + 0.4, Object.assign({}, K.coins, { s: 54.4, yaw: -0.35, fx: 23, fy: 17 })), HOLD(B.s5 + 0.2, Object.assign({}, K.coins, { s: 54.4, yaw: -0.3, fx: 23, fy: 17 })),
    HOLD(B.age + 0.6, { s: 50, yaw: -0.2, pitch: 1.05, tx: 1180, ty: 560, fx: 23.5, fy: 15.5, fz: 3.8 }), HOLD(to + 0.5, { s: 51.2, yaw: -0.05, pitch: 1.05, tx: 1180, ty: 560, fx: 23.5, fy: 15.5, fz: 3.8 })];
  const inWin = (t) => t >= from && t < to;
  const L = (t) => U.easeInOut(P(t, B.longer - 0.2, B.longer + 1.0)) * (1 - U.easeInOut(P(t, B.shorter - 0.3, B.shorter + 0.6)));
  const S = (t) => U.easeInOut(P(t, B.shorter - 0.2, B.shorter + 0.8)) * (1 - U.easeInOut(P(t, B.s5 - 0.4, B.s5 + 0.4)));
  function update(t) {
    if (!inWin(t)) return;
    const l = L(t), s = S(t);
    E.calc.set(1, [0, 0, P(t, B.ten - 0.3, B.ten + 0.2) * (1 - P(t, B.s4, B.s4 + 0.5))], [0, 0, 1.3 * l - 1.0 * s], 0.3 * (l + s));
    E.rail.set({ k: 1, n: 12 + 8 * l - 3 * s, len: 20 + 7 * l - 5 * s, h: 3.0 * (1 - 0.3 * l + 0.3 * s), endA: P(t, B.s5 - 0.6, B.s5) + P(t, B.longer, B.longer + 0.6) * (1 - P(t, B.s4, B.s4 + 0.4)) > 0.01 ? Math.min(1, P(t, B.s5 - 0.6, B.s5) + P(t, B.longer, B.longer + 0.6) * (1 - P(t, B.s4, B.s4 + 0.4))) : 0 });
    const col = l > s ? mix('#EF6A1E', '#D93A2B', l) : mix('#EF6A1E', '#2BB3A8', s);
    E.coinStack.set(P(t, B.years - 0.6, B.years + 0.2), 10 + 12 * l - 4 * s, col, U.bump(t, B.up + 0.2, 0.5) + U.bump(t, B.total2 + 0.3, 0.6));
    const ac = G.cards[3]; ac.paint('age', ask('AT THE END OF THE LOAN', ['your age?'], 'BANKS USUALLY CHECK'));
    ac.set(P(t, B.age - 0.6, B.age) * (1 - P(t, to - 0.5, to)), [21.2, 19.8, 5.4], { w: 4.8, h: 4.8, rotY: -0.12, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Tenure', from + 0.4);
    note(env, P(t, B.caught - 0.4, B.caught) * (1 - P(t, B.s2 - 0.3, B.s2)), 'TENURE', [['where many families', INK], ['get caught', BRAND.orange]]);
    note(env, P(t, B.longer - 0.2, B.longer + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'LONGER TENURE', [['smaller EMI', INK, P(t, B.smaller - 0.4, B.smaller)], ['more interest', '#FF8A7A', P(t, B.total - 0.4, B.total)]], { kc: '#FF8A7A', sub: 'usually \u00B7 [confirm with your bank]' });
    chip(env, 'total interest', E.coinStack.top(0.5), P(t, B.total, B.total + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 10, 24);
    note(env, P(t, B.shorter - 0.3, B.shorter + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'SHORTER TENURE', [['bigger EMI', INK], ['less interest overall', '#7FE0D6', P(t, B.less - 0.4, B.less)]], { kc: TEAL });
    chip(env, 'less interest', E.coinStack.top(0.5), P(t, B.less, B.less + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 10, 24);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ON THE CALCULATOR', [['look at total interest', BRAND.orange, P(t, B.total2 - 0.4, B.total2)], ['not just the EMI', INK]]);
    note(env, P(t, B.age - 0.4, B.age) * f, 'AND CHECK', [['your age when', INK], ['the loan would end', BRAND.orange]], { sub: '[banks usually look at it \u00B7 confirm with your bank]' });
  }
  return { from, to, keys, update, draw, words: ['tenure', 'caught', 'longer', 'smaller', 'total', 'interest', 'shorter', 'less', 'age'] };
};
