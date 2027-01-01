// Y53 chapter 3 — Payments (S3_1–S3_6). A tall stack of blank coin-discs (the big advance) stands on the start pad of the payment ladder, then slides off
// and piles up beside the half-built house in red while the house stays unfinished. S3_3 rewind: one small blank advance token sits on the first rung
// with an "[agree with your engineer]" tag; S3_4 the rungs (foundation · plinth · walls · slab · finishing) light up one by one and a token climbs only
// after its rung turns teal (the house grows with the stages); S3_5 a receipt stack grows; S3_6 a card points to the budget-mistakes video.
// [VERIFY: that a limited advance may be normal and how it is decided; payments linked to checked stages, not dates; agreement wording (engineer / advocate)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o), SX = S.at.SX, SY = S.at.SYc;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), advance: w('S3_1', 'advance'), large: w('S3_1', 'large'), book: w('S3_1', 'book'),
    s2: tl.start('S3_2'), most: w('S3_2', 'most'), little: w('S3_2', 'little'), slows: w('S3_2', 'slows'), stops: w('S3_2', 'stops'),
    s3: tl.start('S3_3'), normal: w('S3_3', 'normal'), site: w('S3_3', 'site'), much: w('S3_3', 'much'), engineer: w('S3_3', 'engineer'), advocate: w('S3_3', 'advocate'),
    s4: tl.start('S3_4'), link: w('S3_4', 'link'), stages: w('S3_4', 'stages'), dates: w('S3_4', 'dates'), finished: w('S3_4', 'finished'), checked: w('S3_4', 'checked'), released: w('S3_4', 'released'),
    s5: tl.start('S3_5'), bank: w('S3_5', 'bank'), bill: w('S3_5', 'bill'), receipt: w('S3_5', 'receipt'),
    s6: tl.start('S3_6'), budget: w('S3_6', 'budget'), earlier: w('S3_6', 'earlier'), rules: w('S3_6', 'rules'), request: w('S3_6', 'request') };
  // good path: lamp i lights at L[i], rung turns teal right after, then a token climbs onto it
  const L = [B.stages, B.dates + 0.5, B.finished, B.checked, B.released - 0.2];
  const SIDE = [16.6, 12.6, S.at.B];
  const keys = [HOLD(from + 0.6, cam(K.strip, { s: 30, yaw: -0.45, fx: 7, fy: 8, fz: 3.5 })), HOLD(B.large - 0.3, cam(K.strip, { s: 34, yaw: -0.2, fx: 5, fy: 7, fz: 4.5 })),
    HOLD(B.most - 0.2, cam(K.hero, { s: 22, yaw: -0.15, fx: 12, fy: 14, fz: 4 })), HOLD(B.slows - 0.2, cam(K.hero, { s: 24, yaw: 0.15, fx: 12, fy: 14, fz: 4 })),
    HOLD(B.s3 + 0.3, cam(K.strip, { s: 44, yaw: -0.35, fx: 5.5, fy: 7.5, fz: 2 })), HOLD(B.much - 0.3, cam(K.strip, { s: 46, yaw: 0.1, fx: 5, fy: 7.5, fz: 2.4 })),
    HOLD(B.s4 + 0.2, cam(K.strip, { s: 28, yaw: -0.25 })), HOLD(B.finished - 0.3, cam(K.strip, { s: 30, yaw: 0.2, fx: 17 })),
    HOLD(B.s5 + 0.2, cam(K.strip, { s: 36, yaw: 0.35, fx: 26.2, fy: 6, fz: 1.4 })), HOLD(B.s6 + 0.2, cam(K.hero, { s: 21, fy: 14, fz: 3, yaw: -0.2 })), HOLD(to + 0.5, cam(K.hero, { s: 22, fy: 14, fz: 3, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s3 - 0.2, B.s3 + 0.6);
    S.strip.set(P(t, from + 0.2, from + 1.0), L.map((t0) => P(t, t0 + 0.3, t0 + 0.7) * rw), L.map((t0) => P(t, t0 - 0.2, t0 + 0.2) * rw));
    const gGood = 0.8 + L.reduce((a, t0) => a + P(t, t0 + 0.3, t0 + 1.3), 0) * 0.84;
    S.house.set(rw < 0.5 ? 2.5 : Math.min(5, gGood), P(t, B.slows, B.stops + 0.3) * (1 - rw));
    // bad path: the big advance stack, then it slides off the pad to beside the house and spills (red)
    const sl = U.easeInOut(P(t, B.most - 0.2, B.most + 1.2)), pad = S.strip.pad;
    const pos = [pad[0] + (SIDE[0] - pad[0]) * sl, pad[1] + (SIDE[1] - pad[1]) * sl, SIDE[2] + 0.004 + (pad[2] - SIDE[2]) * (1 - sl) + Math.sin(Math.PI * sl) * 1.5];
    S.money.set(1, 'red', P(t, B.book, B.s2) + P(t, B.most, B.little), P(t, B.advance - 0.5, B.advance + 0.1) * (1 - rw), pos, P(t, B.most + 0.9, B.little + 0.4));
    const list = [];
    if (rw > 0.5) {
      list.push([SX[0], SY, 0, 'orange', P(t, B.normal - 0.2, B.normal + 0.4), 0, 1]);   // the small advance token on the first rung
      for (let i = 0; i < 5; i++) { const k = P(t, L[i] + 0.7, L[i] + 1.3); const x = pad[0] + (SX[i] - pad[0]) * U.easeInOut(k); list.push([x, SY, k > 0.99 ? (i === 0 ? 1 : 0) : (k > 0 ? 0 : 4 - i), 'teal', P(t, L[i] + 1.1, L[i] + 1.5), k > 0 && k < 1 ? k : 0]); }
    }
    S.tokens.set(list.map((s) => s.slice(0, 6)));
    S.advTag.set(P(t, B.normal - 0.3, B.normal + 0.3) * (1 - P(t, B.s4 + 0.5, B.s4 + 1.2)));
    S.receipts.set(Math.min(7, 7 * P(t, B.bank - 0.2, B.receipt + 0.6)));
    env.counter(3, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s3 - 0.3, B.s3);
    env.chapterCard(t, 3, 'Payments', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.large - 0.5, B.large - 0.1)), 'MISTAKE THREE', [['a big advance, up front', '#FFD2CA']]);
    note(env, P(t, B.large - 0.3, B.large + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), '"A LARGE AMOUNT NOW"', [['to book material and workers', INK]]);
    note(env, P(t, B.most - 0.4, B.most) * (1 - rw), 'ONCE MOST OF THE MONEY IS PAID', [['you have very little say', '#FFD2CA', P(t, B.little - 0.4, B.little)], ['if the work slows down, or stops', INK, P(t, B.slows - 0.4, B.slows)]], { w: 700 });
    chip(env, 'paid up front', S.money.top(), P(t, B.little - 0.2, B.little + 0.2) * (1 - rw), RED, 20, 26);
    chip(env, 'house unfinished', S.house.top(), P(t, B.slows, B.slows + 0.3) * (1 - rw), RED, 30, 24);
    note(env, P(t, B.normal - 0.4, B.normal) * (1 - P(t, B.s4 - 0.3, B.s4)), 'SOME ADVANCE MAY BE NORMAL', [['to set up the site', INK], ['how much: agree it carefully', BRAND.orange, P(t, B.much - 0.4, B.much)]], { w: 680, sub: '[with your engineer and your advocate]' });
    note(env, P(t, B.link - 0.4, B.link) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THEN LINK PAYMENTS', [['to stages of work, not to dates', TEAL], ['finished and checked, then released', INK, P(t, B.checked - 0.4, B.checked)]], { w: 680 });
    ['done + checked', 'done + checked', 'done + checked', 'done + checked', 'done + checked'].forEach((s, i) => chip(env, s, S.strip.lamp(i), P(t, L[i] - 0.1, L[i] + 0.2) * (1 - P(t, L[i] + 1.6, L[i] + 2.0)), TEAL, 20, 20));
    note(env, P(t, B.bank - 0.4, B.bank) * (1 - P(t, B.s6 - 0.3, B.s6)), 'PAY THROUGH THE BANK', [['against a written bill', INK, P(t, B.bill - 0.4, B.bill)], ['keep every receipt', TEAL, P(t, B.receipt - 0.4, B.receipt)]]);
    note(env, P(t, B.budget - 0.5, B.budget - 0.1) * (1 - P(t, B.rules - 0.6, B.rules - 0.2)), 'TRACKING MONEY DURING THE BUILD', [['see our budget mistakes video', INK], ['this step is earlier', BRAND.orange, P(t, B.earlier - 0.4, B.earlier)]], { w: 700 });
    note(env, P(t, B.rules - 0.4, B.rules) * f, 'AGREE THE PAYMENT RULES', [['before you sign', TEAL], ['not after the first request', INK, P(t, B.request - 0.4, B.request)]]);
  }
  return { from, to, keys, update, draw, words: ['advance', 'large', 'little', 'stops', 'normal', 'engineer', 'advocate', 'stages', 'dates', 'checked', 'bank', 'receipt', 'earlier', 'sign'] };
};
