// Y24 chapter 4 — Market vs guidance value (S4_1–S4_4). Three tags on stands, each at its own height: market value / guidance value / bank valuation
// (no numbers); the market tag rises above, then sinks below the guidance tag; the bank tag joins and all three drift independently. S4_3 "a starting
// point for duty, not a guide to the fair price". S4_4 teal "ask an advocate", then a pen scribbles a lower price on a SAMPLE deed — it turns red.
// [VERIFY: market vs guidance value, bank valuations, options when market < guidance — advocate]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, ctx, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { market: w('S4_1', 'market'), higher: w('S4_1', 'higher'), lower: w('S4_1', 'lower'), s2: tl.start('S4_2'), bank: w('S4_2', 'bank'), both: w('S4_2', 'both'),
    s3: tl.start('S4_3'), start: w('S4_3', 'starting'), fair: w('S4_3', 'fair'), s4: tl.start('S4_4'), adv: w('S4_4', 'advocate'), write: w('S4_4', 'write'), deed: w('S4_4', 'deed') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 36, yaw: -0.2, fz: 6.5 })), HOLD(B.higher, Object.assign({}, K.front, { s: 40, yaw: -0.05, fz: 6.5, fx: 13 })),
    HOLD(B.bank + 0.2, Object.assign({}, K.front, { s: 40, yaw: -0.4, fz: 6.5 })), HOLD(B.s3 + 0.3, Object.assign({}, K.front, { s: 38, yaw: -0.25, fz: 6.5 })),
    HOLD(B.s4 + 0.6, Object.assign({}, K.deed, { s: 51, yaw: -0.3, ty: 600 })), HOLD(B.write + 0.2, Object.assign({}, K.deed, { s: 69, yaw: -0.1, fz: 4.4, ty: 600 })), HOLD(to + 0.5, Object.assign({}, K.deed, { s: 66, yaw: 0.05, fz: 4.4, ty: 600 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const out = 1 - P(t, B.s4 - 0.2, B.s4 + 0.6);
    const [tm, tg, tb] = G.tags; tm.redraw('mv', 'MARKET VALUE', BRAND.orange); tg.redraw('gv', 'GUIDANCE VALUE', '#2F5F92'); tb.redraw('bv', 'BANK VALUATION', '#2F7F6E');
    const sh = P(t, B.both - 0.3, B.s4); const wob = (ph) => 1.1 * Math.sin(Math.PI * 2 * sh * 1.2 + ph) * Math.min(1, sh * 4);
    const hm = 4.6 + 2.6 * U.easeOut(P(t, B.higher - 0.3, B.higher + 0.5)) - 4.2 * U.easeOut(P(t, B.lower - 0.3, B.lower + 0.5)) + 1.6 * U.easeOut(P(t, B.s2, B.s2 + 0.8)) + wob(0);
    tm.set(P(t, B.market - 0.5, B.market + 0.2) * out, [6.5, 13.5], Math.max(1.2, hm), 0.25, 0.03 * Math.sin(t * 1.6));
    tg.set(P(t, from + 0.4, from + 1.2) * out, [15, 12.5], 4.6 + wob(2.1) * 0.6, 0.05, 0.03 * Math.sin(t * 1.3 + 1));
    tb.set(P(t, B.bank - 0.5, B.bank + 0.2) * out, [23.5, 13.5], 6.6 + wob(4.2), 0.1, 0.03 * Math.sin(t * 1.4 + 2));
    const dS = P(t, B.write - 0.2, B.write + 1.6), red = P(t, B.deed - 0.6, B.deed - 0.1);
    G.deed.set(P(t, B.s4 - 0.1, B.s4 + 0.7)); G.deed.redraw('d' + Math.round(dS * 40) + '_' + (red > 0.5 ? 1 : 0) + Math.round(red * 5), dS, red);
    G.pen.set(P(t, B.write - 0.6, B.write - 0.2) * (1 - P(t, B.deed + 0.2, B.deed + 0.6)), dS);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Market vs guidance value', from + 0.4);
    note(env, P(t, B.market - 0.4, B.market) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MARKET VALUE', [['what buyers and sellers agree', INK], ['often higher \u00B7 sometimes lower', BRAND.orange, P(t, B.higher - 0.4, B.higher)]]);
    note(env, P(t, B.bank - 0.4, B.bank) * (1 - P(t, B.s3 - 0.3, B.s3)), 'YOUR BANK', [['may make its own valuation', INK], ['it can differ from both', BRAND.orange, P(t, B.both - 0.4, B.both)]]);
    note(env, P(t, B.start - 0.4, B.start) * (1 - P(t, B.s4 - 0.3, B.s4)), 'GUIDANCE VALUE IS', [['a starting point for duty', BRAND.orange], ['not a guide to the fair price', INK, P(t, B.fair - 0.4, B.fair)]]);
    note(env, P(t, B.adv - 0.4, B.adv) * (1 - P(t, B.write - 0.4, B.write)), 'MARKET BELOW GUIDANCE?', [['ask an advocate', '#7FE0D6'], ['what options apply', INK]], { kc: TEAL });
    const r = P(t, B.write - 0.3, B.write + 0.1) * f;
    if (r > 0.01) { note(env, r, 'DON\u2019T', [['write a lower price in the deed', '#FFD2CA']], { kc: '#FF8A7A' }); const p = env.scr(...G.deed.at(0.78, 0.79)); cross(ctx, p[0], p[1] - 70, P(t, B.deed - 0.3, B.deed + 0.2), RED, 3); }
    chip(env, 'sample deed', G.deed.top(), P(t, B.s4 + 0.4, B.s4 + 0.8) * (1 - P(t, B.write - 0.3, B.write)), '#4C4A47', 10, 24);
  }
  return { from, to, keys, update, draw, words: ['market', 'higher', 'lower', 'bank', 'starting', 'advocate', 'deed'] };
};
