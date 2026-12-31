// Y42 chapter 1 — Estimating (S1_1–S1_7). The estimate board on its easel shows one line "rate × area" and a TOTAL card floats in front (no figure);
// "leaves things out": the card splits open in red and the board shows dashed red MISSING? gaps; S1_3 five items drop in front of the board on their
// words (wall segment · tank · meter box · door · fan) while the rows fill with labelled blank lines; S1_4 "which area?"; S1_5 itemised estimate
// (teal) + "in writing" card (included / not included); S1_6 the drawing unrolls and links to the QTY column; S1_7 points to the cost calculator video.
// [VERIFY: items commonly left out of a per-square-foot figure; the area the rate applies to should be stated — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), s2: tl.start('S1_2'), figure: w('S1_2', 'figure'), rate: w('S1_2', 'rate'), guess: w('S1_2', 'guess'), out: w('S1_2', 'out'),
    s3: tl.start('S1_3'), compound: w('S1_3', 'compound'), sump: w('S1_3', 'sump'), conn: w('S1_3', 'connections'), appr: w('S1_3', 'approvals'), doors: w('S1_3', 'doors'), kitchen: w('S1_3', 'kitchen'), fans: w('S1_3', 'fans'),
    s4: tl.start('S1_4'), area: w('S1_4', 'area'), s5: tl.start('S1_5'), items: w('S1_5', 'items'), included: w('S1_5', 'included'), writing: w('S1_5', 'writing'),
    s6: tl.start('S1_6'), quantity: w('S1_6', 'quantity'), drawing: w('S1_6', 'drawing'), engineer: w('S1_6', 'engineer'), s7: tl.start('S1_7'), calc: w('S1_7', 'calculator'), honest: w('S1_7', 'honest') };
  const keys = [HOLD(from + 0.6, cam(K.board, { s: 40, yaw: -0.3, fz: 4 })), HOLD(B.s2 + 0.6, cam(K.board, { s: 46, fy: 1.8, fz: 4.4 })), HOLD(B.out - 0.2, cam(K.board, { s: 50, yaw: 0.12, fy: 1.8, fz: 4.2 })),
    HOLD(B.s3 + 0.3, cam(K.boards, { s: 40, fy: 1.6, fz: 2.6, yaw: -0.15 })), HOLD(B.doors - 0.3, cam(K.boards, { s: 42, fy: 1.6, fz: 2.4, yaw: 0.12 })),
    HOLD(B.s4 + 0.2, cam(K.board, { s: 52, fz: 4 })), HOLD(B.s5 + 0.3, cam(K.boards, { s: 30, yaw: -0.08 })), HOLD(B.s6 + 0.2, cam(K.boards, { s: 32, yaw: 0.2, fx: 12 })),
    HOLD(B.s7 + 0.3, cam(K.hero, { s: 24, fy: 14, fz: 3 })), HOLD(to + 0.5, cam(K.hero, { s: 25, fy: 14, fz: 3, yaw: -0.15 }))];
  const inWin = (t) => t >= from && t < to;
  const IT = () => [B.compound, B.sump, B.conn, B.appr, B.doors, B.kitchen, B.fans];
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    S.house.set(0); S.money.set(1, null, 0, null, P(t, B.s7 - 0.5, B.s7 + 0.3));
    const ea = P(t, from + 0.3, from + 1.1) * (1 - P(t, B.s7 + 1.5, B.s7 + 2.5));
    const n = IT().reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0), single = 1 - P(t, B.out - 0.1, B.out + 0.2);
    S.estimate.set(ea); S.estimate.redraw(['e', Math.round(n * 10), Math.round(single * 4), Math.round(P(t, B.out, B.out + 0.4) * 4), Math.round(P(t, B.quantity - 0.2, B.quantity + 0.2) * 2)].join('|'),
      { n, single: single > 0.5 ? 1 : 0, gaps: P(t, B.out, B.out + 0.4) * (1 - P(t, B.s5, B.s5 + 0.5)), qty: P(t, B.quantity - 0.2, B.quantity + 0.2) * (1 - P(t, B.s7, B.s7 + 0.4)) > 0.5 ? 1 : 0 });
    S.estimate.tint('teal', P(t, B.items - 0.3, B.items + 0.4) * (1 - P(t, B.s6, B.s6 + 0.6)));
    S.total.set(P(t, B.figure - 0.4, B.figure + 0.4) * (1 - P(t, B.s3 + 0.5, B.s3 + 1.2)), P(t, B.out - 0.1, B.out + 0.6), P(t, B.out - 0.1, B.out + 0.3));
    const drops = [B.compound, B.sump, B.conn, B.doors, B.fans];
    S.items.set(drops.map((t0) => P(t, t0 - 0.2, t0 + 0.5) * (1 - P(t, B.s5 + 0.2, B.s5 + 1.0))));
    S.split.set(P(t, B.included - 0.5, B.included + 0.3) * (1 - P(t, B.s7 + 1.5, B.s7 + 2.5))); S.split.redraw('s' + Math.round(P(t, B.included, B.writing + 0.4) * 8), P(t, B.included, B.writing + 0.4));
    S.drawing.set(P(t, B.s6 - 0.3, B.s6 + 0.4) * (1 - P(t, B.s7 + 1.5, B.s7 + 2.5)), 0.04 + 0.96 * U.easeOut(P(t, B.s6 + 0.2, B.quantity + 0.4)));
    env.counter(1, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Estimating', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE ONE', [['a number that isn\'t complete', '#FFD2CA']]);
    note(env, P(t, B.rate - 0.4, B.rate) * (1 - P(t, B.out - 0.3, B.out)), 'ONE FIGURE', [['rate per square foot × area', INK], ['a useful first guess', BRAND.orange, P(t, B.guess - 0.4, B.guess)]], { w: 640 });
    chip(env, 'often leaves things out', S.total.at, P(t, B.out, B.out + 0.3) * (1 - P(t, B.s3 + 0.3, B.s3 + 0.8)), RED, 140, 26);
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'OFTEN LEFT OUT', [['wall · tanks · connections · fees', INK], ['doors, windows, kitchen, fittings', INK, P(t, B.doors - 0.3, B.doors)]], { w: 640, sub: '[VERIFY with your engineer]' });
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ALSO ASK', [['which area is the rate for?', BRAND.orange]], { sub: '[confirm with your engineer]' });
    note(env, P(t, B.items - 0.5, B.items - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'ASK FOR AN ESTIMATE', [['that lists items, not one total', TEAL], ['included and not included, in writing', INK, P(t, B.writing - 0.4, B.writing)]], { w: 680 });
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.s7 - 0.3, B.s7)), 'EACH QUANTITY', [['how it was worked out, from which drawing', INK], ['then your engineer checks it', TEAL, P(t, B.engineer - 0.4, B.engineer)]], { w: 700 });
    const la = P(t, B.quantity, B.quantity + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7));
    if (la > 0.01) { const a = env.scr(7.4, 4.0, 2.6), b = env.scr(17.9, 2.9, 4.6); ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
      const e = U.easeOut(la); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e); ctx.stroke(); ctx.restore(); }
    note(env, P(t, B.calc - 0.5, B.calc - 0.1) * f, 'FIRST FIGURE', [['see our cost calculator video', INK], ['this step: make that figure honest', BRAND.orange, P(t, B.honest - 0.5, B.honest - 0.1)]], { w: 680 });
  }
  return { from, to, keys, update, draw, words: ['complete', 'figure', 'guess', 'out', 'items', 'writing', 'drawing', 'engineer', 'honest'] };
};
