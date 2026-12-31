// Y26 chapter 1 — Why online (S1_1–S1_5). A "big website" card shrinks away (struck through); three cards stand up over the yard
// (easy to find · easy to understand · easy to order); dotted paths run to the yard from a house (homeowners) and the big house (site, contractors);
// question bubbles ride in; S1_5 the shop pin pulses and the phone shows this shop at the top.
import { W } from './_ui.js'; import { search, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { site: w('S1_1', 'website'), s2: tl.start('S1_2'), find: w('S1_2', 'find'), und: w('S1_2', 'understand'), ord: w('S1_2', 'order'), s3: tl.start('S1_3'), check: w('S1_3', 'check'), talk: w('S1_3', 'talk'),
    s4: tl.start('S1_4'), quick: w('S1_4', 'quick'), s5: tl.start('S1_5'), see: w('S1_5', 'see'), ahead: w('S1_5', 'ahead') };
  const keys = [HOLD(from + 1.0, Object.assign({}, C.front, { s: 32, fx: 12, fy: 11.5, fz: 14.5, tx: 1240, ty: 560 })), HOLD(B.s3 - 0.5, Object.assign({}, C.front, { s: 32, fx: 12, fy: 11.5, fz: 14.5, tx: 1230, ty: 560, yaw: -0.32 })), HOLD(B.s3 + 0.8, Object.assign({}, C.front, { s: 23, fx: 18, fy: 16, fz: 9, yaw: -0.62, tx: 1150 })),
    HOLD(B.s5 - 0.2, Object.assign({}, C.front, { s: 23, fx: 18, fy: 16, fz: 9, yaw: -0.5, tx: 1150 })), HOLD(B.s5 + 1.1, C.shop), HOLD(to + 0.6, Object.assign({}, C.shop, { yaw: -0.36, s: 29 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.pins[0].set(1, D.PINAT.shop, t > B.s5 ? (t - B.s5) * 0.8 : 0); D.phone.paint('s31', (x, W2, H2) => search(x, W2, H2, 3, 1));
    const big = D.cards[0], st = P(t, B.s2 - 0.6, B.s2 - 0.1); big.paint('big' + (st > 0.99 ? 's' : Math.round(st * 6)), (x, W2, H2) => face(x, W2, H2, { kicker: 'not needed', title: 'a big\nwebsite', strike: st }));
    big.set(P(t, B.site - 0.6, B.site - 0.1), [12, 11, 14], { w: 9.0, h: 9.0, scale: 1 - 0.85 * Math.pow(P(t, B.s2, B.s2 + 0.8), 2), color: st > 0.5 ? '#4A4F57' : undefined });
    const out = 1 - P(t, B.s3 - 0.3, B.s3 + 0.2);
    [['easy to', 'find', B.find], ['easy to', 'understand', B.und], ['easy to', 'order', B.ord]].forEach(([k, s, t0], i) => { const c = D.cards[1 + i]; c.paint('e' + i, (x, W2, H2) => face(x, W2, H2, { kicker: k, title: s, sub: i === 0 ? 'found' : i === 1 ? 'clear' : 'simple', accent: i === 0 ? BRAND.orange : '#1FA39A' }));
      c.set(P(t, t0 - 0.15, t0 + 0.35) * out, [2 + i * 9.6, 10 + i * 1.4, 14 + (i % 2) * 1.4], { w: 8.6, h: 8.6 }); });
    S.paths.B.set(P(t, B.s3, B.s3 + 1.4)); S.paths.main.set(P(t, B.s4, B.s4 + 1.4));
    const q1 = D.cards[4]; q1.paint('q1', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'homeowner', title: 'what do\nyou have?', accent: 'rgba(255,255,255,0.16)' }));
    q1.set(P(t, B.check - 0.2, B.check + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), [21, 8, 13], { w: 7.6, h: 7.6 });
    const q2 = D.cards[5]; q2.paint('q2', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'contractor', title: 'quick\nanswer?', accent: 'rgba(255,255,255,0.16)' }));
    q2.set(P(t, B.quick - 0.2, B.quick + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), [24, 30, 17], { w: 7.6, h: 7.6 });
    const sa = D.cards[6]; sa.paint('sa', (x, W2, H2) => face(x, W2, H2, { kicker: 'online', title: 'stock seen\n+ reachable', sub: '\u2713 ahead', accent: '#1FA39A' }));
    sa.set(P(t, B.see - 0.2, B.see + 0.3), [18, 25, 14], { w: 8.6, h: 8.6, color: '#14524C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Why sell online', from + 0.4);
    hl(env, 'SELLING ONLINE MEANS', 'easy to find, understand, order', P(t, B.find - 0.3, B.find) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, BRAND.orange);
    hl(env, 'HOMEOWNERS', 'check stock before the trip', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'ENGINEERS + CONTRACTORS', 'quick answers between sites', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'SEEN + REACHABLE', 'ahead of a shop they can\u2019t find', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['website', 'find', 'understand', 'order', 'quick', 'ahead'] };
};
