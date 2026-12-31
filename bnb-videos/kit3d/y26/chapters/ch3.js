// Y26 chapter 3 — Business profile (S3_1–S3_5). Camera to the shop: its orange pin pulses; a generic profile card unfolds beside it
// (stylised map strip, no logo) with rows location · phone · hours · photos · delivery areas, ticked as they are named; the phone shows the same
// profile; S3_4 a review bubble arrives and a teal "thank you" answers; a complaint gets a teal "reply calmly · fix it"; S3_5 "fake reviews" struck in red.
import { W } from './_ui.js'; import { profile, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, C = D.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const ROWS = ['location', 'phone', 'hours', 'photos', 'delivery areas'];
  const RT = [w('S3_2', 'location'), w('S3_2', 'phone'), w('S3_2', 'hours'), w('S3_3', 'photos'), w('S3_3', 'deliver')];
  const B = { prof: w('S3_1', 'profile'), maps: w('S3_1', 'maps'), s3: tl.start('S3_3'), hol: w('S3_3', 'holidays'), s4: tl.start('S3_4'), review: w('S3_4', 'review'), thank: w('S3_4', 'thank'), compl: w('S3_4', 'complaint'),
    reply: w('S3_4', 'reply'), fix: w('S3_4', 'fix'), s5: tl.start('S3_5'), fake: w('S3_5', 'fake') };
  const keys = [HOLD(from + 1.0, C.shop), HOLD(B.s4 - 0.5, Object.assign({}, C.shop, { yaw: -0.36 })), HOLD(B.s4 + 0.8, Object.assign({}, C.front, { s: 32, fx: 6.5, fy: 15.5, fz: 13.5, tx: 1220, ty: 560 })),
    HOLD(to + 0.6, Object.assign({}, C.front, { s: 32, fx: 6.5, fy: 15.5, fz: 13.5, tx: 1200, ty: 560, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.pins[0].set(1, D.PINAT.shop, t > B.prof ? (t - B.prof) * 0.8 : 0);
    const k = RT.filter((r) => t > r - 0.1).length; D.phone.paint('pf' + k, (x, W2, H2) => profile(x, W2, H2, k));
    const pc = D.cards[0]; pc.paint('pc' + k, (x, W2, H2) => face(x, W2, H2, { kind: 'profile', rows: ROWS, k }));
    const m = P(t, B.s4 - 0.4, B.s4); pc.set(P(t, B.maps - 0.3, B.maps + 0.3), [19 + 2 * m, 24 + 2 * m, 14 + 3 * m], { w: 11 - 4 * m, h: 11 - 4 * m });
    const rv = D.cards[1]; rv.paint('rv', (x, W2, H2) => face(x, W2, H2, { kind: 'review', title: 'a buyer\u2019s review' }));
    rv.set(P(t, B.review - 0.2, B.review + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)), [1.5, 15, 17], { w: 7.6, h: 7.6 });
    const ty = D.cards[2]; ty.paint('ty', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: 'thank you!', accent: '#1FA39A' }));
    ty.set(P(t, B.thank - 0.2, B.thank + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)), [10.5, 16, 18.5], { w: 6.8, h: 6.8 });
    const cp = D.cards[3]; cp.paint('cp', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'complaint', title: '', accent: '#7A2418' }));
    cp.set(P(t, B.compl - 0.2, B.compl + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)), [1.5, 15, 9], { w: 7.0, h: 7.0 });
    const rp = D.cards[4]; rp.paint('rp' + (t > B.fix ? 1 : 0), (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: t > B.fix ? 'calm reply\n+ fixed' : 'calm\nreply', accent: '#1FA39A' }));
    rp.set(P(t, B.reply - 0.2, B.reply + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)), [10.5, 16, 10.4], { w: 6.8, h: 6.8 });
    const st = P(t, B.fake + 0.2, B.fake + 0.7); const fk = D.cards[5]; fk.paint('fk' + (st > 0.99 ? 's' : Math.round(st * 6)), (x, W2, H2) => face(x, W2, H2, { kicker: 'never', title: 'fake\nreviews', strike: st }));
    fk.set(P(t, B.s5 - 0.2, B.s5 + 0.3), [6.5, 15, 13.5], { w: 9.6, h: 9.6, color: '#7A2418' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Your business profile', from + 0.4);
    hl(env, 'ON THE MAPS PEOPLE USE', 'location \u00B7 phone \u00B7 hours', P(t, B.maps - 0.3, B.maps) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, BRAND.orange);
    hl(env, 'REAL PHOTOS', 'and the areas you deliver to', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.hol - 0.6, B.hol - 0.2)) * f);
    hl(env, 'KEEP THE HOURS RIGHT', 'even on holidays', P(t, B.hol - 0.4, B.hol) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'REVIEWS', 'thank them \u00B7 fix complaints calmly', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, '#9FE3D6');
    hl(env, 'NEVER', 'post fake reviews', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, '#FF8A7A');
  }
  return { from, to, keys, update, draw, words: ['profile', 'maps', 'location', 'hours', 'deliver', 'thank', 'fake'] };
};
