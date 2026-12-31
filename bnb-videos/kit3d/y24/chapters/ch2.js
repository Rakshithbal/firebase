// Y24 chapter 2 — Stamp duty (S2_1–S2_5). A SAMPLE receipt card: "stamp duty + registration fee". Two price tags on stands (guidance value / sale price,
// no numbers) rise beside a balance scale: "worked out on the higher of two". S2_3 the scale tips to the deed-price side (orange glow, a blank receipt
// drops), then to the guidance-value side. S2_4 red "lower deal = lower duty?" ✕ → teal "duty on the higher value". S2_5 "ask about the current rates".
// [VERIFY: higher-of rule, current rates — advocate / sub-registrar office]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { duty: w('S2_1', 'stamp'), fee: w('S2_1', 'fee'), s2: tl.start('S2_2'), higher: w('S2_2', 'higher'), gv: w('S2_2', 'guidance'), deed: w('S2_2', 'deed'),
    s3: tl.start('S2_3'), above: w('S2_3', 'above'), yourp: w('S2_3', 'price', 1), below: w('S2_3', 'below'), gv2: w('S2_3', 'guidance', 1),
    s4: tl.start('S2_4'), lower: w('S2_4', 'lower'), always: w('S2_4', 'always'), s5: tl.start('S2_5'), rates: w('S2_5', 'rates') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 45, yaw: -0.15, fz: 6 })), HOLD(B.fee + 0.2, Object.assign({}, K.front, { s: 51, yaw: -0.3, fz: 6 })),
    HOLD(B.s2 + 0.5, Object.assign({}, K.scale, { s: 39, yaw: -0.25 })), HOLD(B.deed + 0.3, Object.assign({}, K.scale, { s: 40, yaw: -0.1 })),
    HOLD(B.above, Object.assign({}, K.scale, { s: 45, yaw: 0.1, fx: 17.5 })), HOLD(B.below + 0.2, Object.assign({}, K.scale, { s: 45, yaw: -0.4, fx: 12.5 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.front, { s: 36, yaw: -0.3 })), HOLD(B.s5 + 0.3, Object.assign({}, K.scale, { s: 36, yaw: -0.45 })), HOLD(to + 0.5, Object.assign({}, K.scale, { s: 38, yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  const TAGS = [[4.6, 13.5], [25.4, 13.5]];
  function update(t) {
    if (!inWin(t)) return;
    const rc = G.cards[0]; rc.paint('rec0', (x, cw, ch) => G.paintReceipt(x, cw, ch));
    rc.set(P(t, B.duty - 0.5, B.duty + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.3)), [15, 12, 4.4], { w: 4.2, h: 5.4, rotY: 0.05, color: '#E5DCCD' });
    const sp = P(t, B.s2 - 0.2, B.s2 + 0.6); G.scale.set(sp);
    const tl1 = P(t, B.above - 0.2, B.above + 0.8) - 2 * P(t, B.below - 0.2, B.below + 0.9) + P(t, B.s4 - 0.2, B.s4 + 0.8);
    G.scale.tilt(tl1); G.scale.glow(1, P(t, B.above, B.above + 0.4) * (1 - P(t, B.below - 0.2, B.below + 0.2))); G.scale.glow(0, P(t, B.below + 0.3, B.below + 0.7) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)));
    const t0 = G.tags[0], t1 = G.tags[1]; t0.redraw('gv', 'GUIDANCE VALUE', '#2F5F92'); t1.redraw('sp', 'SALE PRICE', BRAND.orange);
    t0.set(P(t, B.gv - 0.4, B.gv + 0.3), TAGS[0], 4.8, 0.25, 0.03 * Math.sin(t * 1.7)); t1.set(P(t, B.deed - 0.4, B.deed + 0.3), TAGS[1], 4.8, 0.05, 0.03 * Math.sin(t * 1.5 + 1));
    t1.glow(P(t, B.above, B.above + 0.4) * (1 - P(t, B.below - 0.2, B.below + 0.2))); t0.glow(P(t, B.below + 0.3, B.below + 0.7) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)));
    // a blank receipt drops from the heavier pan (deed side first, then guidance side)
    [[1, B.yourp, G.cards[1]], [0, B.gv2, G.cards[2]]].forEach(([side, t0d, cd]) => { const d = P(t, t0d - 0.2, t0d + 0.8); const pa = G.scale.panAt(side);
      cd.paint('rec' + side, (x, cw, ch) => G.paintReceipt(x, cw, ch)); cd.set(P(t, t0d - 0.3, t0d) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), [pa[0] + (side ? 1.2 : -1.2) * U.easeOut(d), pa[1] - 2.6 * U.easeOut(d), U.lerp(pa[2] + 1, 1.6, U.easeOut(d))],
        { w: 2.2, h: 2.8, rotY: side ? -0.3 : 0.3, tilt: -0.35 * d, color: '#E5DCCD' }); });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Stamp duty', from + 0.4);
    note(env, P(t, B.duty - 0.4, B.duty) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WHEN YOU REGISTER A SALE', [['stamp duty', BRAND.orange], ['+ a registration fee', INK, P(t, B.fee - 0.4, B.fee)]]);
    note(env, P(t, B.higher - 0.5, B.higher) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IN GENERAL, WORKED OUT ON', [['the higher of two numbers', BRAND.orange]], { sub: '[confirm with an advocate]' });
    const c1 = P(t, B.above, B.above + 0.4) * (1 - P(t, B.below - 0.3, B.below));
    chip(env, 'duty usually on your price', G.tags[1].top, c1, BRAND.orange, 10, 26);
    const c2 = P(t, B.gv2 - 0.3, B.gv2 + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    chip(env, 'duty usually on the guidance value', G.tags[0].top, c2, BRAND.orange, 10, 26);
    const r = P(t, B.lower - 0.4, B.lower) * (1 - P(t, B.always + 0.6, B.always + 1.0));
    if (r > 0.01) { note(env, r, 'THE SURPRISE', [['lower deal = lower duty?', '#FFD2CA']], { kc: '#FF8A7A' }); cross(ctx, 600, 400, P(t, B.always - 0.1, B.always + 0.3), RED, 1.6); }
    note(env, P(t, B.always + 0.7, B.always + 1.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'USUALLY', [['duty on the higher value', '#7FE0D6']], { kc: TEAL });
    note(env, P(t, B.rates - 0.5, B.rates) * f, 'BEFORE YOU FIX YOUR BUDGET', [['ask about the current rates', BRAND.orange]], { sub: '[advocate / sub-registrar office]' });
  }
  return { from, to, keys, update, draw, words: ['stamp', 'fee', 'higher', 'above', 'below', 'surprise', 'rates'] };
};
