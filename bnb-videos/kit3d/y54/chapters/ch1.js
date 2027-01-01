// Y54 chapter 1 — The formula (S1_1–S1_5). "Equated monthly instalment": the rail of identical blocks glows. S1_2 the three dials turn on "amount",
// "rate", "tenure" and feed one glowing block out of the calculator ("amount + rate + tenure → EMI"). S1_3 the block splits into two layers: orange
// interest, teal principal. S1_4 the camera glides along the rail: early blocks mostly orange, later blocks mostly teal, while the balance column shrinks.
// S1_5 "same EMI, different mix" + a blank repayment-schedule card.
// [VERIFY: EMI usually stays the same; worked out on the reducing balance; early EMIs mostly interest — bank / CA]
import { W, note, chip, TEAL } from './_ui.js';
import { schedule } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, E, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), eq: w('S1_1', 'equated'), same: w('S1_1', 'same'), s2: tl.start('S1_2'), amt: w('S1_2', 'amount'), rate: w('S1_2', 'rate'), ten: w('S1_2', 'tenure'),
    s3: tl.start('S1_3'), parts: w('S1_3', 'parts'), int: w('S1_3', 'interest'), owe: w('S1_3', 'owe'), prin: w('S1_3', 'principal'),
    s4: tl.start('S1_4'), early: w('S1_4', 'early'), bal: w('S1_4', 'balance'), prin2: w('S1_4', 'principal'), s5: tl.start('S1_5'), mix: w('S1_5', 'mix'), sched: w('S1_5', 'schedule') };
  const K = E.cams, ONE = [15.2, 23.5, 0.4];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.rail, { s: 41.6, yaw: -0.3, fy: 17 })), HOLD(B.same + 0.4, Object.assign({}, K.rail, { s: 43.2, yaw: -0.2, fy: 17 })),
    HOLD(B.s2 + 0.6, Object.assign({}, K.calc, { s: 50, yaw: -0.25, fx: 10 })), HOLD(B.ten + 0.8, Object.assign({}, K.calc, { s: 52.5, yaw: -0.12, fx: 10.5 })),
    HOLD(B.parts + 0.2, { s: 85, yaw: -0.3, pitch: 1.05, tx: 1200, ty: 600, fx: ONE[0], fy: ONE[1], fz: 2.0 }), HOLD(B.prin + 0.6, { s: 88, yaw: -0.18, pitch: 1.05, tx: 1200, ty: 600, fx: ONE[0], fy: ONE[1], fz: 2.0 }),
    HOLD(B.early + 0.2, Object.assign({}, K.rail, { s: 55, yaw: -0.45, fx: 5.5, fy: 14, fz: 2.0, tx: 1150 })), HOLD(B.s5 - 0.2, Object.assign({}, K.rail, { s: 55, yaw: -0.15, fx: 23, fy: 14, fz: 2.0, tx: 1150 })),
    HOLD(B.sched + 0.2, Object.assign({}, K.wide, { s: 33.6, yaw: -0.35, tx: 1020, ty: 600, fx: 16, fy: 17, fz: 3.5 })), HOLD(to + 0.5, Object.assign({}, K.wide, { s: 35.2, yaw: -0.25, tx: 1020, ty: 600, fx: 16, fy: 17, fz: 3.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const lit = [P(t, B.amt - 0.2, B.amt + 0.2), P(t, B.rate - 0.2, B.rate + 0.2), P(t, B.ten - 0.2, B.ten + 0.2)].map((v) => v * (1 - P(t, B.s3, B.s3 + 0.6)));
    const ang = [B.amt, B.rate, B.ten].map((t0) => 0.9 * U.easeInOut(P(t, t0 - 0.2, t0 + 0.5)) - 0.9 * U.easeInOut(P(t, B.s3, B.s3 + 0.8)));
    E.calc.set(1, lit, ang, P(t, B.ten + 0.2, B.ten + 0.6) * (1 - P(t, B.s4, B.s4 + 0.6)));
    // the rail: identical blocks (glow on "equated"), highlight sweeping left → right through S1_4
    const sw = P(t, B.early - 0.2, B.s5 - 0.4), hl = t > B.early - 0.2 && t < B.s5 ? Math.round(sw * 11) : -1;
    E.rail.set({ k: 1, glow: U.bump(t, B.eq + 0.3, 0.5) + U.bump(t, B.same + 0.2, 0.4) + 0.6 * U.bump(t, B.mix, 0.5), hl });
    E.balance.set(P(t, B.early - 0.6, B.early), 1 - 0.75 * U.easeInOut(sw), P(t, B.bal - 0.2, B.bal + 0.3) * (1 - P(t, B.s5, B.s5 + 0.5)));
    // the one block fed out of the calculator, then split
    E.one.set(P(t, B.ten + 0.2, B.ten + 0.8) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.7)), ONE, P(t, B.parts - 0.1, B.parts + 0.6), 1.1);
    const sc = G.cards[0]; const n = Math.round(8 * P(t, B.sched - 0.2, B.sched + 1.4)); sc.paint('s' + n, schedule(n));
    sc.set(P(t, B.sched - 0.6, B.sched), [21.5, 17, 4.6], { w: 5.0, h: 5.0, rotY: -0.2, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'The formula', from + 0.4);
    note(env, P(t, B.eq - 0.4, B.eq) * (1 - P(t, B.s2 - 0.3, B.s2)), 'EMI', [['equated monthly instalment', INK], ['usually the same each month', BRAND.orange, P(t, B.same - 0.4, B.same)]], { w: 640 });
    note(env, P(t, B.amt - 0.4, B.amt) * (1 - P(t, B.s3 - 0.3, B.s3)), 'THREE THINGS DECIDE IT', [['amount + rate + tenure', INK], ['\u2192 EMI', BRAND.orange, P(t, B.ten + 0.2, B.ten + 0.6)]], { w: 620 });
    ['amount', 'rate', 'tenure'].forEach((s, i) => chip(env, s, E.calc.dialAt(i, 1.2), P(t, [B.amt, B.rate, B.ten][i] - 0.2, [B.amt, B.rate, B.ten][i] + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 70, 24));
    note(env, P(t, B.parts - 0.4, B.parts) * (1 - P(t, B.s4 - 0.3, B.s4)), 'EACH EMI = TWO PARTS', [['interest \u00B7 on what you owe', '#FFB37E', P(t, B.int - 0.4, B.int)], ['principal \u00B7 the loan itself', '#7FE0D6', P(t, B.prin - 0.4, B.prin)]], { w: 640 });
    chip(env, 'interest', [ONE[0] - 1.0, ONE[1], 1.6], P(t, B.int - 0.1, B.int + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 0, 26, -70);
    chip(env, 'principal', [ONE[0] + 1.0, ONE[1], 3.4], P(t, B.prin - 0.1, B.prin + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 0, 26, 80);
    note(env, P(t, B.early - 0.4, B.early) * (1 - P(t, B.s5 - 0.3, B.s5)), 'EARLY YEARS', [['mostly interest', '#FFB37E'], ['later: more principal', '#7FE0D6', P(t, B.prin2 - 0.5, B.prin2)]]);
    chip(env, 'balance', E.balance.top(0.4), P(t, B.bal - 0.2, B.bal + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#7D7770', 10, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'SAME EMI', [['different mix', BRAND.orange], ['see your bank\u2019s schedule', INK, P(t, B.sched - 0.4, B.sched)]], { sub: '[confirm with your bank]' });
  }
  return { from, to, keys, update, draw, words: ['equated', 'monthly', 'instalment', 'amount', 'rate', 'tenure', 'interest', 'principal', 'balance', 'mix', 'schedule'] };
};
