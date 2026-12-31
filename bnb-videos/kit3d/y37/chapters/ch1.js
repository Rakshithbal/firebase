// Y37 chapter 1 — Why verification (S1_1–S1_5). A row of four identical listing cards floats over the tile ("every shop looks the same size");
// S1_2 one card gains the 3D teal shield, its edge sharpens, the others dim; S1_3 the card moves to the centre and three 3D chips orbit it
// (real business · real address · real bank account); S1_4 a teal arc links a house to it ("that check matters"); S1_5 "a first chance" glows
// over the house (the one orange idea).
import { W } from './_ui.js'; import { listing, listCard, face, stripText } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { same: w('S1_1', 'same'), s2: tl.start('S1_2'), badge: w('S1_2', 'badge'), checked: w('S1_2', 'checked'), s3: tl.start('S1_3'), exist: w('S1_3', 'exist'), where: w('S1_3', 'where'), pay: w('S1_3', 'payments'),
    s4: tl.start('S1_4'), sav: w('S1_4', 'savings'), s5: tl.start('S1_5'), repl: w('S1_5', 'replace'), helps: w('S1_5', 'helps'), chance: w('S1_5', 'chance') };
  const ROW = (i) => [1.5 + i * 8.8, 15 + i * 0.9, 13.5], CEN = [14.5, 15, 13.5], PICK = 1;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.front, { s: 22, fx: 15, fy: 15, fz: 12, tx: 1060, ty: 560 })), HOLD(B.s3 - 0.3, Object.assign({}, C.front, { s: 22, fx: 15, fy: 15, fz: 12, tx: 1060, ty: 560, yaw: -0.34 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.front, { s: 30, fx: 15, fy: 14, fz: 13, tx: 1150, ty: 540 })), HOLD(B.s4 - 0.2, Object.assign({}, C.front, { s: 30, fx: 15, fy: 14, fz: 13, tx: 1150, ty: 540, yaw: -0.5 })),
    HOLD(B.s4 + 1.1, Object.assign({}, C.front, { s: 24, fx: 19, fy: 10, fz: 9, tx: 1180, ty: 590, yaw: -0.56 })), HOLD(B.chance - 0.4, Object.assign({}, C.front, { s: 24, fx: 19, fy: 10, fz: 9, tx: 1180, ty: 590, yaw: -0.44 })),
    HOLD(to + 0.6, Object.assign({}, C.front, { s: 28, fx: 21, fy: 8, fz: 10, tx: 1180, ty: 560, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.phone.set(0); D.badge.set(0);
    const got = t > B.badge + 0.15, mv = U.easeInOut(P(t, B.s3 - 0.2, B.s3 + 0.9)), others = 1 - P(t, B.s3 - 0.3, B.s3 + 0.3);
    for (let i = 0; i < 4; i++) { const c = D.cards[i], me = i === PICK; c.paint('row' + i + (me && got ? 'b' : ''), (x, W2, H2) => listCard(x, W2, H2, { prod: ['cement', 'steel', 'bricks', 'tiles'][i], title: ['cement', 'steel', 'bricks', 'tiles'][i], unit: ['per bag', 'per kilo', 'per piece', 'per piece'][i], badge: me && got, edge: me && got ? '#1FA39A' : '' }));
      const r = ROW(i), pos = me ? [U.lerp(r[0], CEN[0], mv), U.lerp(r[1], CEN[1], mv), U.lerp(r[2], CEN[2], mv)] : r;
      const p = P(t, from + 0.5 + i * 0.25, from + 1.0 + i * 0.25) * (me ? 1 : others) * (me ? 1 - P(t, B.s4 + 0.6, B.s4 + 1.2) * 0 : 1);
      c.set(p, pos, { w: 7.6, h: 7.6, scale: me ? 1 + 0.12 * P(t, B.badge, B.badge + 0.4) + 0.15 * mv : 1, color: got && !me ? '#26303D' : undefined });
      if (me) { const sc = 1 + 0.12 * P(t, B.badge, B.badge + 0.4) + 0.15 * mv, bp = D.onCard(pos, 0.32, 2.5 * sc, 2.55 * sc, 0.45); D.badge.set(P(t, B.badge - 0.2, B.badge + 0.25), bp, { scale: 0.62 + 0.1 * mv }); } }
    // three chips orbit the chosen card
    [['real', 'business', B.exist], ['real', 'address', B.where], ['real', 'bank account', B.pay]].forEach(([k, s, t0], i) => { const st = D.strips[i]; st.paint('ch' + i, (x, W2, H2) => stripText(x, W2, H2, k, s, '#14524C'));
      const a = 2.1 + i * 2.09 + (t - B.s3) * 0.35, R = 9.4; const pos = [CEN[0] + R * Math.cos(a) * Math.cos(0.32) + 2 * Math.sin(0.32), CEN[1] + R * Math.cos(a) * Math.sin(0.32) - 2 * Math.cos(0.32), CEN[2] + 0.62 * R * Math.sin(a)];
      st.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, B.s4 + 0.4, B.s4 + 0.9)), pos, { scale: 2.6, color: '#14524C' }); });
    const roof = S.houses.B.roof; D.arcs[0].set(P(t, B.s4 + 0.2, B.sav + 0.4) * (1 - P(t, B.s5 + 1.5, B.s5 + 2.0)), [roof[0], roof[1], roof[2] + 0.4], [CEN[0], CEN[1], CEN[2] - 3.6], { h: 4, col: '#1FA39A' });
    const fc = D.cards[5]; fc.paint('fc', (x, W2, H2) => face(x, W2, H2, { kicker: 'it helps', title: 'a first\nchance', sub: 'not a replacement', accent: 'rgba(255,255,255,0.16)' }));
    fc.set(P(t, B.chance - 0.5, B.chance), [roof[0] - 1, roof[1] - 1, roof[2] + 5.4], { w: 7.4, h: 7.4, color: '#7A2E0C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Why verification matters', from + 0.4);
    hl(env, 'ONLINE', 'every shop looks the same size', P(t, B.same - 0.4, B.same) * (1 - P(t, B.s2 - 0.3, B.s2 + 0.1)) * f);
    hl(env, 'A \u201CVERIFIED\u201D MARK', 'someone has checked you', P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, '#9FE3D6');
    hl(env, 'CHECKED', 'you, your shop, your account', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'SPENDING THEIR SAVINGS', 'that check matters', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'IT DOESN\u2019T REPLACE', 'a good product, honest service', P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.helps - 0.4, B.helps)) * f);
    hl(env, 'IT HELPS A NEW BUYER', 'give you a first chance', P(t, B.helps - 0.1, B.helps + 0.3) * f, BRAND.orange);
    if (t > B.chance - 0.2) { const r = S.houses.B.roof; env.ring(env.scr(r[0] - 1, r[1] - 1, r[2] + 5.4), t, B.chance, BRAND.orange, 30, 240); }
  }
  return { from, to, keys, update, draw, words: ['same', 'verified', 'checked', 'exist', 'payments', 'savings', 'chance'] };
};
