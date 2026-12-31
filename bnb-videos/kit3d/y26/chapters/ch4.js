// Y26 chapter 4 — Quick replies (S4_1–S4_5). Town view: message bubbles fly from three houses to three shop pins (this one + two others);
// this shop's teal reply flies back first and lands on the house; S4_3 a stack of ready-answer cards (in stock · today's rate · delivery areas ·
// payment) beside the phone; S4_4 two question bubbles (building what? · how much?); S4_5 a written quote card (SAMPLE, blank lines) settles.
import { W } from './_ui.js'; import { chat, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, S = D.S, C = D.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { msg: w('S4_1', 'message'), sev: w('S4_1', 'several'), s2: tl.start('S4_2'), first: w('S4_2', 'first'), call: w('S4_2', 'call'), s3: tl.start('S4_3'), ready: w('S4_3', 'ready'),
    stock: w('S4_3', 'stock'), rate: w('S4_3', 'rate'), del: w('S4_3', 'delivery'), pay: w('S4_3', 'pay'), s4: tl.start('S4_4'), build: w('S4_4', 'building'), much: w('S4_4', 'much'), s5: tl.start('S4_5'), quote: w('S4_5', 'quote') };
  const roof = (h) => [h.roof[0], h.roof[1], h.roof[2] + 1.5];
  const HS = [roof(S.house), roof(S.houses.B), roof(S.houses.C)];
  const PS = [[D.PINAT.shop[0], D.PINAT.shop[1], D.PINAT.shop[2] + 4], [D.PINAT.A[0], D.PINAT.A[1], D.PINAT.A[2] + 4], [D.PINAT.B[0], D.PINAT.B[1], D.PINAT.B[2] + 4]];
  const arc = (a, b, u, lift = 7) => [U.lerp(a[0], b[0], u), U.lerp(a[1], b[1], u), U.lerp(a[2], b[2], u) + Math.sin(Math.PI * u) * lift];
  const keys = [HOLD(from + 1.0, Object.assign({}, C.town, { fz: 5 })), HOLD(B.s3 - 0.6, Object.assign({}, C.town, { s: 17, fz: 5, yaw: -0.4 })), HOLD(B.s3 + 0.8, Object.assign({}, C.phone, { s: 32, fz: 12, fx: 22, fy: 8, tx: 1180, ty: 580 })),
    HOLD(B.s5 - 0.3, Object.assign({}, C.phone, { s: 32, fz: 12, fx: 22, fy: 8, tx: 1180, ty: 580, yaw: -0.22 })), HOLD(B.s5 + 0.9, Object.assign({}, C.phone, { s: 34, fz: 11, fx: 20, fy: 8, tx: 1120, ty: 600 })), HOLD(to + 0.6, Object.assign({}, C.phone, { s: 34, fz: 11, fx: 20, fy: 8, tx: 1120, ty: 600, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const town = 1 - P(t, B.s3 - 0.3, B.s3);
    D.pins[0].set(1, D.PINAT.shop, t > B.first ? (t - B.first) * 0.8 : 0); [1, 2].forEach((i) => D.pins[i].set(town, i === 1 ? D.PINAT.A : D.PINAT.B, 0, 1));
    const s = t > B.quote ? 4 : t > B.build - 0.1 ? 3 : t > B.ready ? 2 : 1; D.phone.paint('ch' + s, (x, W2, H2) => chat(x, W2, H2, s));
    // 3 houses × 3 pins = bubbles flying out (one per house, fanned to each pin), shown as small white bubbles
    for (let h = 0; h < 3; h++) { const c = D.cards[h]; c.paint('m', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: '', accent: 'rgba(255,255,255,0.3)' }));
      const t0 = B.msg - 0.3 + h * 0.35, u = U.easeInOut(P(t, t0, t0 + 1.6)), tgt = PS[h % 3]; c.set(P(t, t0, t0 + 0.2) * (u < 1 ? 1 : 0) * town, arc(HS[h], tgt, u), { w: 4.6, h: 4.6 }); }
    for (let h = 0; h < 3; h++) { const c = D.cards[3 + h]; c.paint('m', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: '', accent: 'rgba(255,255,255,0.3)' }));
      const t0 = B.sev - 0.2 + h * 0.3, u = U.easeInOut(P(t, t0, t0 + 1.6)), tgt = PS[(h + 1) % 3]; c.set(P(t, t0, t0 + 0.2) * (u < 1 ? 1 : 0) * town, arc(HS[h], tgt, u), { w: 4.6, h: 4.6 }); }
    const rp = D.cards[6]; rp.paint('rp', (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: 'clear\nanswer', accent: '#1FA39A' }));
    const ur = U.easeInOut(P(t, B.s2 + 0.1, B.first + 0.2)); rp.set(P(t, B.s2, B.s2 + 0.3) * town, arc(PS[0], HS[0], ur, 9), { w: 6.6, h: 6.6, color: '#14524C' });
    [['in stock', B.stock], ['today\u2019s rate', B.rate], ['delivery areas', B.del], ['payment', B.pay]].forEach(([s2, t0], i) => { const c = D.cards[7 + i]; c.paint('ra' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'ready answer', title: s2.replace(' ', '\n') }));
      c.set(P(t, t0 - 0.15, t0 + 0.35) * (1 - P(t, B.s4 - 0.4, B.s4)), [(i % 2) ? 27.5 : 19.5, (i % 2) ? 9 : 7, i < 2 ? 16 : 9.2], { w: 7.4, h: 5.8 }); });
    [['building\nwhat?', B.build], ['how\nmuch?', B.much]].forEach(([s2, t0], i) => { const c = D.cards[11 + i]; c.paint('aq' + i, (x, W2, H2) => face(x, W2, H2, { kind: 'bubble', title: s2, accent: '#1FA39A' }));
      c.set(P(t, t0 - 0.15, t0 + 0.35) * (1 - P(t, B.s5 - 0.3, B.s5)), [20 + i * 8, 7 + i * 2, 13 - i * 1.5], { w: 7.0, h: 7.0 }); });
    const q = D.cards[13]; q.paint('qt', (x, W2, H2) => face(x, W2, H2, { kind: 'quote' })); const uq = U.easeOut(P(t, B.quote, B.quote + 1.0));
    q.set(P(t, B.quote - 0.3, B.quote + 0.1), [24 - 1.5 * uq, 8, 14 - 1.5 * uq], { w: 9.4, h: 9.4 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Quick replies', from + 0.4);
    hl(env, 'BUYERS MESSAGE', 'several shops at once', P(t, B.msg - 0.3, B.msg) * (1 - P(t, B.s2 - 0.3, B.s2)) * f);
    hl(env, 'CLEAR + FIRST', 'usually gets the call', P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, BRAND.orange);
    hl(env, 'READY ANSWERS', 'for the common questions', P(t, B.ready - 0.3, B.ready) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'THEN THE DETAILS', 'what are they building? how much?', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'WRITE THE QUOTE', 'in the chat, so nothing is forgotten', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['several', 'first', 'ready', 'building', 'quote'] };
};
