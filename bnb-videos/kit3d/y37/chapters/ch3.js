// Y37 chapter 3 — Checks (S3_1–S3_6). A big grey shield floats beside the phone and fills in teal step by step as each check ticks:
// S3_2 the phone shows a code screen (dots only) + a "code sent ✓" bubble; a cream bank box rises, a coin drops into its slot, "test deposit ✓";
// S3_3 this shop's orange map pin drops onto the shop roof (stylised, no map) + "call or visit" bubble; S3_4 a calendar card "apply early";
// S3_5 "answer quickly · honestly" bubbles; S3_6 a red "borrowed papers" document is struck through.
import { W } from './_ui.js'; import { code, listing, face, doc } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, C = D.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { checks: w('S3_1', 'checks'), s2: tl.start('S3_2'), code: w('S3_2', 'code'), phone: w('S3_2', 'phone'), dep: w('S3_2', 'deposit'), bank: w('S3_2', 'bank'), s3: tl.start('S3_3'), call: w('S3_3', 'call'), visit: w('S3_3', 'visit'),
    conf: w('S3_3', 'confirm'), s4: tl.start('S3_4'), time: w('S3_4', 'time'), s5: tl.start('S3_5'), quick: w('S3_5', 'quickly'), hon: w('S3_5', 'honestly'), dont: w('S3_5', "don't"), s6: tl.start('S3_6'), borrow: w('S3_6', 'borrow'), faster: w('S3_6', 'faster') };
  const tCode = B.phone + 0.3, tDep = B.bank + 0.4, tVis = B.conf;
  const fill = (t) => 0.33 * (t > tCode ? 1 : 0) + 0.33 * (t > tDep ? 1 : 0) + 0.34 * (t > tVis ? 1 : 0);
  const BADGE = [24, 15, 14];
  const keys = [HOLD(from + 1.0, Object.assign({}, C.front, { s: 26, fx: 18, fy: 10, fz: 10, tx: 1150, ty: 560 })), HOLD(B.dep - 0.6, Object.assign({}, C.front, { s: 26, fx: 18, fy: 10, fz: 10, tx: 1150, ty: 560, yaw: -0.34 })),
    HOLD(B.dep + 0.6, Object.assign({}, C.bank, { s: 32, fx: 9, fy: 9, fz: 6, tx: 1180 })), HOLD(B.s3 - 0.1, Object.assign({}, C.bank, { s: 32, fx: 9, fy: 9, fz: 6, tx: 1180, yaw: -0.4 })),
    HOLD(B.s3 + 1.1, Object.assign({}, C.wide, { s: 19, fx: 15, fy: 20, fz: 7, tx: 1080, ty: 600 })), HOLD(B.s4 + 0.6, Object.assign({}, C.wide, { s: 19, fx: 15, fy: 20, fz: 7, tx: 1080, ty: 600, yaw: -0.4 })),
    HOLD(B.s5 + 0.3, Object.assign({}, C.front, { s: 25, fx: 17, fy: 11, fz: 11, tx: 1150, ty: 560 })), HOLD(B.s6 - 0.1, Object.assign({}, C.front, { s: 25, fx: 17, fy: 11, fz: 11, tx: 1150, ty: 560, yaw: -0.36 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.front, { s: 32, fx: 15, fy: 9, fz: 11, tx: 1120, ty: 560 })), HOLD(to + 0.6, Object.assign({}, C.front, { s: 32, fx: 15, fy: 9, fz: 11, tx: 1120, ty: 560, yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const cs = t > tCode ? 1 : 0; if (t > B.code - 0.3 && t < B.s3) D.phone.paint('code' + cs, (x, W2, H2) => code(x, W2, H2, cs)); else D.phone.paint('l0', (x, W2, H2) => listing(x, W2, H2, { badge: 0 }));
    const fl = fill(t), pulse = 1 + 0.12 * (U.bump(t, tCode + 0.1, 0.25) + U.bump(t, tDep + 0.1, 0.25) + U.bump(t, tVis + 0.1, 0.25));
    D.badge.set(P(t, B.checks - 0.4, B.checks + 0.1), BADGE, { scale: 2.4 * pulse, fill: fl });
    const cb = D.cards[0]; cb.paint('cb' + cs, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'code sent', title: cs ? '\u2713' : '\u2022 \u2022 \u2022', accent: cs ? '#1FA39A' : 'rgba(255,255,255,0.16)' }));
    cb.set(P(t, B.code - 0.2, B.code + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), [21.5, 7, 13.5], { w: 6.4, h: 6.4 });
    D.bank.set(P(t, B.dep - 0.9, B.dep - 0.1), P(t, B.bank - 0.4, tDep));
    const db = D.cards[1], ds = t > tDep ? 1 : 0; db.paint('db' + ds, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'test deposit', title: ds ? '\u2713' : '\u2022 \u2022 \u2022', accent: ds ? '#1FA39A' : 'rgba(255,255,255,0.16)' }));
    db.set(P(t, B.dep - 0.1, B.dep + 0.4) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)), [6.5, 8.5, 10.8], { w: 6.0, h: 6.0 });
    D.pins[0].set(P(t, B.call - 0.3, B.call + 0.4), D.PINAT.shop, t > B.visit ? (t - B.visit) * 0.8 : 0);
    const vb = D.cards[2], vs = t > tVis ? 1 : 0; vb.paint('vb' + vs, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'call or visit', title: vs ? '\u2713' : '\u2022 \u2022 \u2022', accent: vs ? '#1FA39A' : 'rgba(255,255,255,0.16)' }));
    vb.set(P(t, B.call - 0.1, B.call + 0.4) * (1 - P(t, B.s4 + 1.0, B.s4 + 1.4)), [1.5, 26, 16], { w: 6.4, h: 6.4 });
    const cal = D.cards[3]; cal.paint('cal', (x, W2, H2) => face(x, W2, H2, { kind: 'cal', sub: 'apply early', accent: BRAND.orange }));
    cal.set(P(t, B.time - 0.3, B.time + 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), [8, 15, 13], { w: 7.6, h: 7.6 });
    [['answer', 'quickly', B.quick], ['answer', 'honestly', B.hon]].forEach(([k, s, t0], i) => { const c = D.cards[4 + i]; c.paint('a' + i, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: k, title: s, accent: '#1FA39A' }));
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.1)), [6 + i * 1.5, 8 + i * 0.5, 17 - i * 6.2], { w: 6.0, h: 6.0 }); });
    const nh = D.cards[6]; nh.paint('nh', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'don\u2019t have it?', title: 'say so', accent: 'rgba(255,255,255,0.16)' }));
    nh.set(P(t, B.dont - 0.2, B.dont + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.1)), [24.5, 9, 9.5], { w: 6.0, h: 6.0 });
    const bp = D.cards[7], sk = P(t, B.borrow + 0.2, B.borrow + 0.7); bp.paint('bp' + Math.round(sk * 8), (x, W2, H2) => doc(x, W2, H2, { title: 'borrowed\npapers', strike: sk }));
    bp.set(P(t, B.borrow - 0.4, B.borrow), [7.5, 8, 12.5], { w: 8.0, h: 8.0, color: '#7A2418' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The checks', from + 0.4);
    hl(env, 'AFTER YOU APPLY', 'expect some checks', P(t, B.checks - 0.4, B.checks) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.1)) * f);
    hl(env, 'A CODE TO YOUR PHONE', 'a small test deposit', P(t, B.s2 + 0.1, B.s2 + 0.5) * (1 - P(t, B.s3 - 0.4, B.s3)) * f);
    hl(env, 'SOMETIMES', 'a call or a visit to the shop', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'THIS CAN TAKE TIME', 'apply well before you need it', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, BRAND.orange);
    hl(env, 'ANSWER QUICKLY', 'and answer honestly', P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)) * f, '#9FE3D6');
    hl(env, 'NEVER BORROW', 'someone else\u2019s papers or account', P(t, B.s6 - 0.1, B.s6 + 0.3) * f, '#FF8A7A');
  }
  return { from, to, keys, update, draw, words: ['checks', 'code', 'deposit', 'visit', 'time', 'quickly', 'honestly', 'borrow'] };
};
