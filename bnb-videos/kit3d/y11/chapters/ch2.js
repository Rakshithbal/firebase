// Y11 chapter 2 — Payment channels (S2_1–S2_6). Globe + house framed (pipes view).
// S2_2: two orange pipes run from the globe into the house; S2_3 labels "bank transfer from abroad" / "NRE / NRO account" and beads flow.
// S2_4: a cash bundle pops up red with a cross ("cash"), then a "relative's account" pipe runs and flashes red, both fade.
// S2_5: teal bank-record folders settle beside the house. S2_6: beads flow back toward the globe ("sending money back abroad").
// [confirm with a CA / advocate]. No limits, no amounts.
import { cross, TEAL, SOFT, GREY, RED, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, N, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { slip: w('S2_1', 'slip'), s2: tl.start('S2_2'), bank: w('S2_2', 'banking'), s3: tl.start('S2_3'), abroad: w('S2_3', 'abroad'), nre: w('S2_3', 'nre'),
    s4: tl.start('S2_4'), cash: w('S2_4', 'cash'), mistake: w('S2_4', 'mistake'), rel: w('S2_4', "relative's"), paper: w('S2_4', 'paperwork'),
    s5: tl.start('S2_5'), rec: w('S2_5', 'record'), sell: w('S2_5', 'sell'), s6: tl.start('S2_6'), back: w('S2_6', 'back') };
  const C = N.cams;
  const V1 = Object.assign({}, C.pipes), V2 = Object.assign({}, C.pipes, { s: 16.5, yaw: -0.8 }), V3 = Object.assign({}, C.pipes, { s: 19, fx: 6, fy: 16, fz: 2, yaw: -0.75, tx: 1180, ty: 600 });
  const V4 = Object.assign({}, C.plot, { s: 22, yaw: -0.55, fx: 19, fy: 16, tx: 1180 }), V5 = Object.assign({}, C.pipes, { s: 14.5, yaw: -0.7 });
  const keys = [HOLD(from + 1.0, V1), HOLD(B.s4 - 0.5, V2), HOLD(B.s4 + 0.8, V3), HOLD(B.s5 - 0.4, Object.assign({}, V3, { s: 15.6 })), HOLD(B.s5 + 0.9, V4), HOLD(B.s6 + 0.2, Object.assign({}, V4, { s: 19.6 })), HOLD(B.s6 + 1.6, V5), HOLD(to + 0.6, Object.assign({}, V5, { s: 15 }))];
  const inWin = (t) => t >= from && t < to;

  function update(t) {
    if (!inWin(t)) return;
    const pa = 1 - P(t, B.s4 - 0.2, B.s4 + 0.3) * 0.75 + P(t, B.s5 - 0.3, B.s5 + 0.3) * 0.75;   // pipes dim while the mistakes are shown
    const fl = t > B.s6 + 0.4 ? -(t - B.s6 - 0.4) * 1.2 + (B.s6 + 0.4 - B.abroad) : t - B.abroad;  // reverse flow on "send the money back"
    const flow = t > B.abroad ? fl : 0;
    N.pipes.bank.set(P(t, B.bank - 0.3, B.bank + 1.0), flow, pa);
    N.pipes.account.set(P(t, B.bank, B.bank + 1.3), t > B.nre ? (t - B.nre) * 1.0 : 0, pa);
    const relA = 1 - P(t, B.s5 - 0.6, B.s5);
    N.pipes.relative.set(P(t, B.rel - 0.3, B.rel + 0.8), 0, relA, P(t, B.rel + 0.6, B.rel + 1.0));
    N.cash.set(P(t, B.cash - 0.2, B.cash + 0.4) * (1 - P(t, B.s5 - 0.6, B.s5)), P(t, B.cash + 0.2, B.cash + 0.6), P(t, B.mistake - 0.1, B.mistake + 0.3));
    N.records.set(P(t, B.rec - 0.3, B.rec + 1.4));
  }
  function label(s, pt, a, bg, size = 26) { if (a <= 0.01) return; const p = env.scr(...pt); O.tag(s, p[0], p[1], size, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Payment channels', from + 0.4);
    // generally through normal banking channels
    const a1 = P(t, B.bank - 0.5, B.bank) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (a1 > 0.01) {
      env.card(70, 300, 600, 290, a1);
      O.text('PAYMENTS GENERALLY GO THROUGH', 110, 345, 20, SOFT, 800, 'left', a1, 'Inter', 4);
      O.text('normal banking channels', 110, 402, 46, BRAND.orange, 700, 'left', a1, 'Cormorant');
      O.text('\u00B7 money sent from abroad', 112, 462, 36, INK, 700, 'left', a1 * P(t, B.abroad - 0.2, B.abroad + 0.3), 'Cormorant');
      O.text('\u00B7 your NRE / NRO account', 112, 510, 36, INK, 700, 'left', a1 * P(t, B.nre - 0.2, B.nre + 0.3), 'Cormorant');
      O.text('[confirm with a CA / advocate]', 112, 560, 20, GREY, 700, 'left', a1 * P(t, B.nre, B.nre + 0.4), 'Inter', 1);
      label('bank transfer from abroad', N.pipes.bank.at(0.5), a1 * P(t, B.abroad - 0.1, B.abroad + 0.3), BRAND.orange);
      label('NRE / NRO account', N.pipes.account.at(0.62), a1 * P(t, B.nre - 0.1, B.nre + 0.3), '#A8532C');
    }
    // mistakes
    const a2 = P(t, B.cash - 0.4, B.cash) * (1 - P(t, B.s5 - 0.4, B.s5)) * f;
    if (a2 > 0.01) {
      env.card(70, 300, 640, 260, a2);
      O.text('CLEAR MISTAKES', 110, 345, 22, '#FF8A7A', 800, 'left', a2, 'Inter', 5);
      cross(ctx, 126, 404, P(t, B.mistake - 0.1, B.mistake + 0.3) * a2); O.text('Paying in cash', 170, 406, 44, INK, 700, 'left', a2, 'Cormorant');
      const k = P(t, B.rel - 0.2, B.rel + 0.3) * a2; cross(ctx, 126, 470, P(t, B.rel + 0.4, B.rel + 0.8) * a2);
      O.text("A relative's account,", 170, 472, 44, INK, 700, 'left', k, 'Cormorant'); O.text('without proper paperwork', 170, 520, 36, '#E9DED3', 700, 'left', a2 * P(t, B.paper - 0.2, B.paper + 0.3), 'Cormorant');
      label('cash', [N.cash.pos[0] - 1.5, N.cash.pos[1] - 2, 8.5], P(t, B.cash + 0.1, B.cash + 0.4) * a2, RED, 28);
      label("relative's account", N.pipes.relative.at(0.22), P(t, B.rel + 0.5, B.rel + 0.9) * a2, RED, 26);
    }
    // keep every bank record
    const a3 = P(t, B.rec - 0.5, B.rec) * f;
    if (a3 > 0.01) {
      env.card(70, 300, 620, 270, a3);
      O.text('KEEP EVERY BANK RECORD', 110, 345, 22, '#9FE3D6', 800, 'left', a3, 'Inter', 5);
      O.text('You need them when you sell', 112, 405, 42, INK, 700, 'left', a3 * P(t, B.sell - 0.3, B.sell + 0.2), 'Cormorant');
      O.text('and to send the money back', 112, 460, 42, INK, 700, 'left', a3 * P(t, B.back - 0.5, B.back), 'Cormorant');
      O.text('[confirm with a CA / advocate]', 112, 530, 20, GREY, 700, 'left', a3 * P(t, B.back - 0.3, B.back + 0.2), 'Inter', 1);
      const k = P(t, B.rec + 0.2, B.rec + 0.6) * a3; label('bank records', N.records.top(6), k, TEAL, 26);
    }
  }
  return { from, to, keys, update, draw, words: ['banking', 'nre', 'cash', "relative's", 'record'] };
};
