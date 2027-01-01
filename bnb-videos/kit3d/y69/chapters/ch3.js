// Y69 chapter 3 — Missing links (S3_1–S3_5). The partition deed (card 2) drops out of its plinth: the plinth stands empty and the chain on both sides
// hangs broken in red ("red flag 1 · a missing link"); ghost question cards flicker over the gap ("heirs?", "partition?", "lost papers?"); a faceless
// translucent ghost pawn stands beside the gap ("another claim?"); S3_5 a locked TOKEN card waits by the plot while a teal card slots into the empty
// plinth and the links reconnect teal ("ask for the missing paper · before you pay").
// [VERIFY: that gaps from undocumented inheritance or partition, or lost deeds, can leave claims open; how gaps are usually closed — advocate]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { red: w('S3_1', 'red'), missing: w('S3_1', 'missing'), jumps: w('S3_1', 'jumps'), paper: w('S3_1', 'paper'), s2: tl.start('S3_2'), heirs: w('S3_2', 'heirs'),
    s3: tl.start('S3_3'), partition: w('S3_3', 'partition'), lost: w('S3_3', 'lost'), s4: tl.start('S3_4'), fraud: w('S3_4', 'fraud'), claim: w('S3_4', 'claim'),
    s5: tl.start('S3_5'), ask: w('S3_5', 'ask'), closed: w('S3_5', 'closed'), pay: w('S3_5', 'pay') };
  const K = G.cams, GAP = 2;
  const out = P, tOut = B.missing - 0.1, tIn = B.closed - 0.3;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.chain, { s: 26, yaw: -0.5 })), HOLD(B.missing - 0.3, Object.assign({}, K.gap, { s: 40, fx: 19.1, fy: 28.7, fz: 3.2 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.gap, { s: 50, fx: 19.1, fy: 28.7, fz: 4.2, yaw: -0.35 })), HOLD(B.s4 + 0.1, Object.assign({}, K.gap, { s: 40, fx: 17.8, fy: 27.5, fz: 3.2, yaw: -0.55 })),
    HOLD(B.claim + 0.4, Object.assign({}, K.gap, { s: 44, fx: 18.6, fy: 27.0, fz: 3.0, yaw: -0.5 })), HOLD(B.s5 + 0.9, Object.assign({}, K.chain, { s: 24, yaw: -0.45, fx: 15, fy: 22 })), HOLD(B.closed, Object.assign({}, K.gap, { s: 36, fx: 18.5, fy: 27.5, fz: 3.4, yaw: -0.4 })),
    HOLD(to + 0.4, Object.assign({}, K.gap, { s: 34, fx: 18, fy: 27, fz: 3.4, yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const gone = out(t, tOut, tOut + 0.5), back = P(t, tIn, tIn + 0.6);
    const d = G.deeds[GAP]; if (back > 0) d.set(back, {}, { glow: 0.9 * (1 - P(t, to - 1.0, to - 0.2)), glowCol: TEAL, drop: 3.5, color: '#1C4F4A' }); else d.set(1 - gone, {}, { drop: -3 });
    const br = P(t, tOut + 0.2, tOut + 0.8) * (1 - back);
    [GAP - 1, GAP].forEach((j) => { if (back > 0) G.segs[j].set(1, 1, back); else G.segs[j].set(1, br > 0 ? 2 : 0, br); });
    G.segs.forEach((s, j) => { if (j !== GAP - 1 && j !== GAP) s.set(1, 1, 1 - P(t, tOut, tOut + 0.6)); });
    const gx = G.SLOT(GAP), GH = [['heirs?', B.heirs, [-1.2, 0.5, 6.6]], ['partition?', B.partition, [1.4, 1.2, 7.4]], ['lost papers?', B.lost, [0.2, -1.0, 8.4]]];
    GH.forEach(([s, tt, o], k) => { const c = G.wide[k]; c.paint('gh' + s, (x, cw, ch) => G.paint.ghost(x, cw, ch, s)); const fl = 0.75 + 0.25 * Math.sin(t * 23 + k * 2);
      c.set(P(t, tt - 0.2, tt + 0.3) * (1 - P(t, tt + 2.0, tt + 2.8)), [gx[0] + o[0], gx[1] + o[1], o[2] - 2], { w: 3.2, alpha: 0.9 * fl, color: '#5A4A48', tilt: -0.08 }); });
    G.pawn.set(P(t, B.claim - 0.6, B.claim) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.8)), [gx[0] + 2.6, gx[1] - 2.4, PLHZ()], 0.8 + 0.2 * Math.sin(t * 9));
    const tk = G.cards[0]; tk.paint('tok0', (x, cw, ch) => G.paint.token(x, cw, ch, 0)); tk.set(P(t, B.s5 + 0.2, B.s5 + 0.7) * (1 - P(t, to - 0.5, to)), [9.5, 12.5, 5.0], { w: 3.2, tilt: -0.1 });
  }
  const PLHZ = () => 0.05;
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Missing links', from + 0.4);
    note(env, P(t, B.red - 0.4, B.red) * (1 - P(t, B.s2 - 0.3, B.s2)), 'RED FLAG 1', [['a missing link', RED, P(t, B.missing - 0.4, B.missing)], ['no paper between two owners', INK, P(t, B.paper - 0.6, B.paper)]], { kc: '#FF9C8C', w: 660 });
    chip(env, 'no paper', G.deeds[GAP].plinth(), P(t, B.jumps, B.jumps + 0.3) * (1 - P(t, B.claim - 0.5, B.claim - 0.2)), RED, 30, 24);
    note(env, P(t, B.heirs - 0.6, B.heirs - 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'WHY THE GAP?', [['heirs never shown', INK, P(t, B.heirs - 0.4, B.heirs)], ['partition not written', INK, P(t, B.partition - 0.4, B.partition)], ['\u201Cold papers are lost\u201D', INK, P(t, B.lost - 0.4, B.lost)]]);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'NOT ALWAYS FRAUD', [['but someone else', INK, P(t, B.fraud + 0.2, B.fraud + 0.6)], ['may still have a claim', RED, P(t, B.claim - 0.5, B.claim)]], { kc: '#FF9C8C' });
    const gx = G.SLOT(GAP); chip(env, 'another claim?', [gx[0] + 2.6, gx[1] - 2.4, 4.4], P(t, B.claim, B.claim + 0.3) * (1 - P(t, B.s5, B.s5 + 0.5)), RED, 10, 22);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.2) * f, 'BEFORE YOU PAY', [['ask for the missing paper', '#7FE0D6', P(t, B.ask - 0.3, B.ask + 0.2)], ['or how the gap can be closed', INK, P(t, B.closed - 0.5, B.closed)]], { kc: TEAL, w: 680 });
    chip(env, 'token waits', G.cards[0].top(), P(t, B.pay - 0.2, B.pay + 0.2) * f, RED, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['red', 'flag', 'missing', 'link', 'paper', 'heirs', 'partition', 'lost', 'fraud', 'claim', 'closed', 'pay'] };
};
