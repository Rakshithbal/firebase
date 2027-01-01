// Y54 chapter 4 — Prepayment (S4_1–S4_5). The prepayment lever rises beside the rail (orange idea). S4_2 on "principal" the lever is pulled: a teal block
// flies into the balance column and it shrinks in one step ("less interest from then on"). S4_3 the choice on the rail: the rail's end slides closer
// ("finish sooner") or the blocks get smaller ("smaller EMI"); the total-interest stack drops more on the first path (S4_4). S4_5 a "prepayment charges?
// ask your bank" card settles by the lever.
// [VERIFY: prepayment reduces principal; choice between shorter tenure and smaller EMI; which usually saves more interest; when charges may apply — bank / CA]
import { W, note, chip, TEAL } from './_ui.js';
import { ask } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, E, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), pre: w('S4_1', 'prepayment'), early: w('S4_1', 'early'), s2: tl.start('S4_2'), prin: w('S4_2', 'principal'), less: w('S4_2', 'less'),
    s3: tl.start('S4_3'), choose: w('S4_3', 'choose'), sooner: w('S4_3', 'sooner'), smaller: w('S4_3', 'smaller'), s4: tl.start('S4_4'), more: w('S4_4', 'more'),
    s5: tl.start('S4_5'), charges: w('S4_5', 'charges'), ask: w('S4_5', 'ask') };
  const K = E.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.lever, { s: 57.6, yaw: -0.3 })), HOLD(B.s2 - 0.2, Object.assign({}, K.lever, { s: 60.8, yaw: -0.15 })),
    HOLD(B.prin + 0.6, { s: 43.2, yaw: -0.35, pitch: 1.0, tx: 1150, ty: 600, fx: 7.5, fy: 16.5, fz: 3.2 }), HOLD(B.s3 - 0.2, { s: 43.2, yaw: -0.22, pitch: 1.0, tx: 1150, ty: 600, fx: 7.5, fy: 16.5, fz: 3.2 }),
    HOLD(B.choose + 0.6, Object.assign({}, K.railLong, { s: 40, yaw: -0.32, fx: 16, fy: 15.5 })), HOLD(B.s4 - 0.2, Object.assign({}, K.railLong, { s: 40, yaw: -0.2, fx: 16, fy: 15.5 })),
    HOLD(B.s4 + 0.9, Object.assign({}, K.coins, { s: 48, yaw: -0.42, fx: 21, fy: 16 })), HOLD(B.s5 - 0.1, Object.assign({}, K.coins, { s: 48, yaw: -0.32, fx: 21, fy: 16 })),
    HOLD(B.charges + 0.4, { s: 60.8, yaw: -0.2, pitch: 1.04, tx: 1180, ty: 580, fx: 12.8, fy: 9.5, fz: 3.0 }), HOLD(to + 0.5, { s: 62.4, yaw: -0.05, pitch: 1.04, tx: 1180, ty: 580, fx: 12.8, fy: 9.5, fz: 3.0 })];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const pull = U.easeInOut(P(t, B.prin - 0.5, B.prin)) * (1 - P(t, B.prin + 1.6, B.prin + 2.4));
    E.lever.set(P(t, B.pre - 0.6, B.pre), pull, P(t, B.pre, B.pre + 0.3) * (1 - P(t, B.s3, B.s3 + 0.5)) + U.bump(t, B.s5 + 0.3, 0.6));
    E.balance.set(1, 0.55 - 0.2 * U.easeOut(P(t, B.prin + 1.05, B.prin + 1.35)), U.bump(t, B.prin + 1.3, 0.5));
    const fk = P(t, B.prin - 0.05, B.prin + 1.2); E.flyer.set(fk, E.lever.knob(), E.balance.top(0.8));
    const A = U.easeInOut(P(t, B.sooner - 0.4, B.sooner + 0.5)) * (1 - U.easeInOut(P(t, B.smaller - 0.9, B.smaller - 0.3))) + U.easeInOut(P(t, B.s4 - 0.3, B.s4 + 0.5));
    const Bm = U.easeInOut(P(t, B.smaller - 0.3, B.smaller + 0.5)) * (1 - U.easeInOut(P(t, B.s4 - 0.6, B.s4)));
    E.rail.set({ k: 1, n: 12 - 3 * A, len: 20 - 5 * A, h: 3.0 * (1 - 0.25 * Bm), endA: 1, glow: 0.3 * (A + Bm) });
    E.coinStack.set(P(t, B.less - 0.6, B.less), 13 - 6 * A - 3 * Bm, A + Bm > 0.3 ? '#2BB3A8' : '#EF6A1E', U.bump(t, B.more + 0.2, 0.6));
    const cc = G.cards[4]; cc.paint('chg', ask('PREPAYMENT CHARGES?', ['ask your', 'bank first'], 'DEPENDS ON LOAN TYPE + TERMS', '#6B4A34'));
    cc.set(P(t, B.charges - 0.5, B.charges) * (1 - P(t, to - 0.5, to)), [15.6, 8.8, 4.0], { w: 4.2, h: 4.2, rotY: -0.15, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Prepayment', from + 0.4);
    note(env, P(t, B.pre - 0.4, B.pre) * (1 - P(t, B.s2 - 0.3, B.s2)), 'PREPAYMENT', [['paying back part early', BRAND.orange], ['on top of your EMIs', INK]]);
    chip(env, 'prepay', E.lever.knob(), P(t, B.pre, B.pre + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 30, 24);
    note(env, P(t, B.prin - 0.4, B.prin) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IT GOES TO THE PRINCIPAL', [['less interest', '#7FE0D6', P(t, B.less - 0.4, B.less)], ['from then on', INK, P(t, B.less - 0.4, B.less)]], { kc: TEAL, w: 620 });
    chip(env, 'balance', E.balance.top(0.5), P(t, B.prin + 1.1, B.prin + 1.5) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 10, 24);
    note(env, P(t, B.choose - 0.4, B.choose) * (1 - P(t, B.s4 - 0.3, B.s4)), 'USUALLY YOU CHOOSE', [['keep the EMI \u2192 finish sooner', BRAND.orange, P(t, B.sooner - 0.5, B.sooner)], ['or keep the tenure \u2192 smaller EMI', INK, P(t, B.smaller - 0.5, B.smaller)]], { w: 700 });
    chip(env, 'finish sooner', E.rail.end(4.0), P(t, B.sooner + 0.2, B.sooner + 0.6) * (1 - P(t, B.smaller - 0.9, B.smaller - 0.5)), BRAND.orange, 20, 24);
    chip(env, 'smaller EMI', E.rail.blockAt(5, 0.5), P(t, B.smaller + 0.2, B.smaller + 0.6) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.2)), '#7D7770', 20, 24);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'FINISHING SOONER', [['often saves more interest', '#7FE0D6']], { kc: TEAL, sub: '[confirm with your bank / a CA]' });
    chip(env, 'total interest', E.coinStack.top(0.5), P(t, B.s4 + 0.3, B.s4 + 0.7) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 10, 24);
    note(env, P(t, B.charges - 0.4, B.charges) * f, 'SOME LOANS MAY HAVE', [['prepayment charges', BRAND.orange], ['ask before you pay', INK, P(t, B.ask - 0.4, B.ask)]], { sub: '[loan type + your bank\u2019s terms]' });
  }
  return { from, to, keys, update, draw, words: ['prepayment', 'early', 'principal', 'less', 'sooner', 'smaller', 'saves', 'charges', 'ask'] };
};
