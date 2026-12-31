// Y34 chapter 3 — Bags (S3_1–S3_5). The grey cement slice of the share bar glows and folds away as bags drop into a neat pile one by one. S3_2: close-up
// of one big upright bag, its plain label reads "CEMENT · weight: on the bag" (no number). S3_3: a ghost bag on top of the pile fills into a full bag
// ("round up · nobody sells half a bag"). S3_4–S3_5: the calculator board, BAG WEIGHT active: "the one on the bag, not one you remember".
// [VERIFY: how the BNB calculator converts cement volume to bags and which bag inputs it asks for — BNB tool owner]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { turns: w('S3_1', 'turns'), bags: w('S3_1', 'bags'), s2: tl.start('S3_2'), weight: w('S3_2', 'weight'), printed: w('S3_2', 'printed'), space: w('S3_2', 'space'),
    s3: tl.start('S3_3'), rounds: w('S3_3', 'rounds'), half: w('S3_3', 'half'), s4: tl.start('S3_4'), size: w('S3_4', 'size'), stock: w('S3_4', "supplier's"),
    s5: tl.start('S3_5'), bw: w('S3_5', 'weight'), bag: w('S3_5', 'bag', 1), remember: w('S3_5', 'remember') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.share, { s: 56, yaw: -0.3 })), HOLD(B.bags, Object.assign({}, K.pile, { s: 84, yaw: -0.35 })), HOLD(B.s2 - 0.1, Object.assign({}, K.pile, { s: 90, yaw: -0.2 })),
    HOLD(B.weight - 0.2, K.hero), HOLD(B.space, Object.assign({}, K.hero, { s: 90, yaw: -0.3 })),
    HOLD(B.s3, Object.assign({}, K.pile, { s: 104, yaw: -0.3, fz: 1.6 })), HOLD(B.half + 0.2, Object.assign({}, K.pile, { s: 112, yaw: -0.15, fz: 1.6 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.hero, { s: 84, yaw: 0.15 })), HOLD(B.s5 + 0.2, Object.assign({}, K.calc, { yaw: 0.25 })), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 82, yaw: 0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fold = P(t, B.turns - 0.2, B.bags + 0.2);
    C.share.set(1 - P(t, B.bags - 0.3, B.bags + 0.3), 1, 1 - 0.5 * fold, 0, 0);
    const n = 11 * P(t, B.bags - 0.3, B.s2 + 0.6);
    C.bagPile.set(n, { ghost: P(t, B.rounds - 0.5, B.rounds), full: P(t, B.half - 0.2, B.half + 0.6) });
    C.heroBag.set(P(t, B.weight - 0.6, B.weight) * (1 - P(t, B.s3 - 0.4, B.s3)) + P(t, B.s4 - 0.3, B.s4 + 0.2) * (1 - P(t, B.s5, B.s5 + 0.5)), 0.12 * Math.sin((t - from) * 0.5));
    C.calc.set(P(t, B.s5 - 0.5, B.s5 + 0.2)); C.calc.redraw('c3', -1, 3, 3);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Bags', from + 0.4);
    const a1 = P(t, B.bags - 0.4, B.bags) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'CEMENT \u2192 BAGS', [['the calculator turns', INK], ['that cement into bags', BRAND.orange]]);
    const a2 = P(t, B.weight - 0.4, B.weight) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'IT USES', [['the weight printed on your bag', INK], ['and the space that cement takes up', INK, P(t, B.space - 0.5, B.space)]]);
    chip(env, 'weight \u00B7 on the bag', C.heroBag.top, P(t, B.printed - 0.2, B.printed + 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)), BRAND.orange, 10, 26);
    const a3 = P(t, B.rounds - 0.4, B.rounds) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'THEN IT ROUNDS UP', [['nobody sells half a bag', INK, P(t, B.half - 0.5, B.half)]]);
    chip(env, 'round up', C.bagPile.slot, P(t, B.half + 0.2, B.half + 0.6) * (1 - P(t, B.s4 - 0.4, B.s4)), TEAL, 10, 26);
    const a4 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'CHECK THE BAG SIZE', [['on your supplier\u2019s stock', INK, P(t, B.stock - 0.4, B.stock)], ['before you enter it', INK, P(t, B.stock, B.stock + 0.4)]]);
    chip(env, 'check this bag', C.heroBag.top, P(t, B.size - 0.2, B.size + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)), BRAND.orange, 10, 26);
    const a5 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a5, 'BAG WEIGHT', [['use the one on the bag', TEAL, P(t, B.bag - 0.4, B.bag)], ['not one you remember', RED, P(t, B.remember - 0.5, B.remember)]]);
  }
  return { from, to, keys, update, draw, words: ['bags', 'weight', 'bag', 'rounds', 'half', 'size', 'remember'] };
};
