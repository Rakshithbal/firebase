// Y22 chapter 5 — Ordering (S5_1–S5_5). One total = one huge pile (red when it's all bought at once) that cracks and spreads over the site, then becomes
// six tidy pallets that pull apart into batches ("round up to what they deliver"); the truck drives in and out. The order board fills its batch slots
// (ground floor walls first) while the wall rises again in teal. Same batch for the same walls. First load: the sample brick against the tape —
// whole · clean edges · the size you entered. [VERIFY: delivered in loads or fixed lots; the delivery checks — supplier / engineer]. No truck sizes.
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { total: w('S5_1', 'total'), once: w('S5_1', 'once'), s2: tl.start('S5_2'), loads: w('S5_2', 'loads'), round: w('S5_2', 'round'), deliver: w('S5_2', 'deliver', 1),
    s3: tl.start('S5_3'), batch: w('S5_3', 'batches'), ground: w('S5_3', 'ground'), next: w('S5_3', 'next'), s4: tl.start('S5_4'), same: w('S5_4', 'same'), colour: w('S5_4', 'colour'),
    s5: tl.start('S5_5'), check: w('S5_5', 'check'), whole: w('S5_5', 'whole'), clean: w('S5_5', 'clean'), size: w('S5_5', 'size') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.pile, { s: 46, yaw: -0.35 })), HOLD(B.once + 0.2, Object.assign({}, K.pile, { s: 36, yaw: -0.15, fy: 9 })),
    HOLD(B.s2 + 0.6, Object.assign({}, K.pallets, { s: 36, yaw: -0.3, fy: 9, fz: 1.5 })), HOLD(B.s3 + 0.4, K.board), HOLD(B.next + 0.4, Object.assign({}, K.wide, { s: 30, yaw: -0.48, fy: 15, fz: 3.5, tx: 1080 })),
    HOLD(B.s4 + 1.2, Object.assign({}, K.pallets, { s: 38, yaw: -0.1, fy: 10 })), HOLD(B.s5 + 0.2, Object.assign({}, K.hero, { s: 84, yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.hero, { s: 88, yaw: -0.45 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const pileA = P(t, from, B.total + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.4));
    C.bigPile.set(pileA, P(t, B.once - 0.1, B.once + 1.6), RED, 0.6 * P(t, B.once - 0.5, B.once));
    const nP = 6 * P(t, B.s2 - 0.1, B.s2 + 1.4) * (1 - P(t, B.s5 - 0.6, B.s5)), split = P(t, B.round - 0.3, B.round + 0.9);
    C.pallets.set(nP, split, t > B.same - 0.5 ? '#E6B48A' : null, P(t, B.same - 0.5, B.same + 0.4) * 0.35);
    // truck drives in (loads) and out again; again for the ground-floor batch
    const tin = P(t, B.loads - 0.6, B.loads + 0.6), tout = P(t, B.deliver + 0.4, B.deliver + 1.6);
    C.truck.set(tin * (1 - tout), 9.5 - 4 * (1 - U.easeOut(tin)) + 5 * U.easeOut(tout), 0, 1);
    C.orderBoard.set(P(t, B.s3 - 0.6, B.s3) * (1 - P(t, B.s5 - 0.6, B.s5))); C.orderBoard.redraw('ob' + Math.round(P(t, B.ground - 0.2, B.ground + 0.4) * 10 + P(t, B.next - 0.2, B.next + 0.4) * 10 + P(t, B.s4, B.s4 + 0.6) * 10), P(t, B.ground - 0.2, B.ground + 0.4) + P(t, B.next - 0.2, B.next + 0.4) + P(t, B.s4, B.s4 + 0.6));
    const reb = P(t, B.ground - 0.3, B.next + 0.6); C.wall.set(t > B.ground - 0.3 ? Math.max(0.002, 0.5 * reb + 0.5 * P(t, B.next, B.s4)) : 1, 1, { tint: TEAL, tk: 0.5 * P(t, B.ground - 0.3, B.ground) * (1 - P(t, B.s4 + 0.6, B.s4 + 1.4)) });
    const ha = P(t, B.s5 - 0.4, B.s5 + 0.4); C.hero.set(ha, 1, -0.25, { tapes: [P(t, B.size - 0.6, B.size + 0.2), 0, 0] });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Ordering', from + 0.4);
    const a1 = P(t, B.total - 0.4, B.total) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'ONE TOTAL', [['the calculator gives one number', INK], ['no need to buy it all at once', BRAND.orange, P(t, B.once - 0.5, B.once)]]);
    chip(env, 'all at once: breaks and spreads', C.bigPile.at, P(t, B.once + 0.2, B.once + 0.6) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, 30, 24);
    const a2 = P(t, B.loads - 0.4, B.loads) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'SUPPLIERS USUALLY DELIVER', [['in loads or fixed lots', INK], ['round up to what they deliver', BRAND.orange, P(t, B.round - 0.4, B.round)]]);
    [0, 2, 4].forEach((i, k) => chip(env, 'batch', [C.pallets.at(i, 1)[0] + 1.37, 10.5, 2.9], P(t, B.round + 0.6 + k * 0.2, B.round + 1.0 + k * 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 10, 22));
    const a3 = P(t, B.batch - 0.4, B.batch) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'ORDER IN BATCHES', [['that match the work', INK], ['ground floor walls first', TEAL, P(t, B.ground - 0.4, B.ground)]]);
    const a4 = P(t, B.same - 0.4, B.same) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'SAME BATCH \u00B7 SAME WALLS', [['ask for the same batch', INK], ['so size and colour stay even', TEAL, P(t, B.colour - 0.4, B.colour)]], { w: 640 });
    const a5 = P(t, B.check - 0.4, B.check) * f;
    note(env, a5, 'FIRST LOAD: CHECK A FEW', [['whole \u00B7 clean edges', TEAL, P(t, B.whole - 0.4, B.whole)], ['the size you entered', BRAND.orange, P(t, B.size - 0.4, B.size)]]);
    chip(env, 'size you entered', C.hero.top, P(t, B.size, B.size + 0.4) * f, BRAND.orange, 10, 26);
  }
  return { from, to, keys, update, draw, words: ['total', 'once', 'round', 'batches', 'ground', 'same', 'check', 'whole'] };
};
