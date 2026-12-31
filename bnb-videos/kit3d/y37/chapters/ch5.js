// Y37 chapter 5 — Keeping trust (S5_1–S5_5). The shield on the phone's listing dims ("a badge can also be lost"); S5_2 three red complaint
// bubbles rise from the houses (late · wrong item · no reply) and the shield dims again; S5_3 a SAMPLE document's date line turns to a teal
// "details updated"; S5_4 a teal "honest review" bubble rises from a house, a red "fake reviews" card is struck through; S5_5 one red
// complaint is answered by a teal reply bubble and the shield holds steady in teal.
import { W } from './_ui.js'; import { listing, face, doc } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { lost: w('S5_1', 'lost'), s2: tl.start('S5_2'), late: w('S5_2', 'late'), wrong: w('S5_2', 'wrong'), ign: w('S5_2', 'ignored'), bad: w('S5_2', 'bad'), away: w('S5_2', 'away'), s3: tl.start('S5_3'), docs: w('S5_3', 'documents'), chg: w('S5_3', 'changes'),
    s4: tl.start('S5_4'), happy: w('S5_4', 'happy'), fake: w('S5_4', 'fake'), s5: tl.start('S5_5'), wrong2: w('S5_5', 'wrong'), reply: w('S5_5', 'reply'), fix: w('S5_5', 'fix') };
  const PHB = { s: 30, yaw: -0.4, pitch: 0.86, tx: 1150, ty: 560, fx: 17, fy: 10, fz: 9 };
  const keys = [HOLD(from + 0.9, Object.assign({}, D.cams.phone, { s: 52, fz: 7, tx: 1150 })), HOLD(B.s2 - 0.1, Object.assign({}, D.cams.phone, { s: 52, fz: 7, tx: 1150, yaw: -0.24 })), HOLD(B.s2 + 1.0, Object.assign({}, C.wide, { s: 23, fx: 16, fy: 15, fz: 11, tx: 1100, ty: 560 })),
    HOLD(B.s3 - 0.3, Object.assign({}, C.wide, { s: 23, fx: 16, fy: 15, fz: 11, tx: 1100, ty: 560, yaw: -0.42 })), HOLD(B.s3 + 0.9, PHB), HOLD(B.s5 - 0.3, Object.assign({}, PHB, { yaw: -0.3 })),
    HOLD(B.s5 + 0.9, Object.assign({}, PHB, { s: 36, fx: 16, fy: 9, fz: 10, yaw: -0.46 })), HOLD(to + 0.6, Object.assign({}, PHB, { s: 36, fx: 16, fy: 9, fz: 10, yaw: -0.36 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.phone.paint('l1', (x, W2, H2) => listing(x, W2, H2, { badge: 1 }));
    const dim = Math.max(0.8 * U.bump(t, B.lost + 0.3, 0.9), 0.85 * P(t, B.away - 0.2, B.away + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.4)), 0.5 * P(t, B.wrong2 - 0.2, B.wrong2 + 0.2) * (1 - P(t, B.fix - 0.1, B.fix + 0.3)));
    const pb = D.phone.at(0.83, 0.12, 0.42); D.badge.set(1, pb, { scale: 0.62 + 0.15 * U.bump(t, B.fix + 0.2, 0.35), tilt: -0.14, dim, roll: 0.06 * Math.sin((t - B.lost) * 9) * U.bump(t, B.lost + 0.3, 0.6) });
    const tgt = D.phone.at(0.5, -0.15, 1.5);
    [['late?', S.houses.B.roof, B.late], ['wrong\nitem?', S.houses.C.roof, B.wrong], ['no\nreply?', S.house.roof, B.ign]].forEach(([s, r, t0], i) => { const c = D.cards[i];
      c.paint('cp' + i, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'complaint', title: s, accent: '#B8322A' }));
      const u = U.easeInOut(P(t, t0 - 0.1, t0 + 1.4)), end = [tgt[0] - 9 + i * 9, tgt[1] + 4 + i * 2, tgt[2] + 4 + (i % 2) * 2]; const pos = [U.lerp(r[0], end[0], u), U.lerp(r[1], end[1], u), U.lerp(r[2] + 1, end[2], u)];
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.1)), pos, { w: 6.2, h: 6.2 }); });
    const dc = D.cards[3], up = t > B.chg - 0.1; dc.paint('dc' + up, (x, W2, H2) => doc(x, W2, H2, { title: 'business\nregistration', date: up ? 'updated' : 'old' }));
    dc.set(P(t, B.docs - 0.4, B.docs) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)), [6, 9, 12.5], { w: 7.6, h: 7.6 });
    const hr = D.cards[4], hu = U.easeInOut(P(t, B.happy - 0.1, B.happy + 1.2)), r = S.houses.C.roof; hr.paint('hr', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'happy buyer', title: 'honest\nreview', accent: '#1FA39A' }));
    hr.set(P(t, B.happy - 0.2, B.happy + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), [U.lerp(r[0], 23, hu), U.lerp(r[1], 12, hu), U.lerp(r[2] + 1, 14, hu)], { w: 6.6, h: 6.6 });
    const fk = D.cards[5], sk = P(t, B.fake + 0.1, B.fake + 0.6); fk.paint('fk' + Math.round(sk * 8), (x, W2, H2) => face(x, W2, H2, { kicker: 'never post', title: 'fake\nreviews', strike: sk }));
    fk.set(P(t, B.fake - 0.4, B.fake) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), [6.5, 9, 12.5], { w: 7.4, h: 7.4, color: '#7A2418' });
    const cq = D.cards[6]; cq.paint('cq', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'complaint', title: 'wrong\nitem', accent: '#B8322A' }));
    cq.set(P(t, B.wrong2 - 0.3, B.wrong2 + 0.2), [6, 9, 15], { w: 6.2, h: 6.2 });
    const rp = D.cards[7]; rp.paint('rp', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', kicker: 'reply calmly', title: 'we\u2019ll\nfix it', accent: '#1FA39A' }));
    rp.set(P(t, B.reply - 0.2, B.reply + 0.3), [24, 11, 12.5], { w: 6.4, h: 6.4 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Keeping the trust', from + 0.4);
    hl(env, 'A BADGE', 'can also be lost', P(t, B.lost - 0.4, B.lost) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.1)) * f, '#FF8A7A');
    hl(env, 'LATE \u00B7 WRONG \u00B7 IGNORED', 'usually leads to bad reviews', P(t, B.s2 + 0.1, B.s2 + 0.5) * (1 - P(t, B.away - 0.8, B.away - 0.4)) * f, '#FF8A7A');
    hl(env, 'SOMETIMES', 'a platform can take the badge away', P(t, B.away - 0.6, B.away - 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, '#FF8A7A');
    hl(env, 'SOMETHING CHANGED?', 'update your documents', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'ASK FOR HONEST REVIEWS', 'never post fake ones', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'SOMETHING WENT WRONG?', 'reply calmly, and fix it', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['lost', 'reviews', 'away', 'documents', 'honest', 'fake', 'calmly', 'fix'] };
};
