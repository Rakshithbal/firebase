// Y50 chapter 3 — Guidance value (S3_1–S3_5), a short recap that links to the Y24 video. Two price tags on stands rise in front of the cost tower
// ("guidance value" / "sale price", blank ₹ lines, no numbers); the taller one glows orange and an orange arrow drops from it into the top of the tower.
// S3_3 a chip points to the earlier guidance-value video. S3_4 teal "check the guidance value for your exact property". S3_5 the sale-price tag sinks lower,
// the arrow still comes from the higher tag: red "lower price = lower charges?" ✕ → teal "charges usually follow the higher value".
// [VERIFY: duty and fee generally calculated on the higher of guidance value and deed price — advocate / sub-registrar office]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, C, HOLD, ctx } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { which: w('S3_1', 'which'), s2: tl.start('S3_2'), higher: w('S3_2', 'higher'), gv: w('S3_2', 'guidance'), price: w('S3_2', 'price'), deed: w('S3_2', 'deed'),
    s3: tl.start('S3_3'), video: w('S3_3', 'video'), s4: tl.start('S3_4'), check: w('S3_4', 'check'), exact: w('S3_4', 'exact'), before: w('S3_4', 'before'),
    s5: tl.start('S3_5'), lower: w('S3_5', 'lower'), always: w('S3_5', 'always'), charges: w('S3_5', 'charges') };
  const both = { s: 34, yaw: -0.25, pitch: 1.1, tx: 1200, ty: 600, fx: 16, fy: 20, fz: 6 };
  const keys = [HOLD(from + 0.6, Object.assign({}, both, { s: 36, yaw: -0.4 })), HOLD(B.s2 + 0.3, Object.assign({}, both, { s: 44, fx: 15, fy: 20, fz: 5 })),
    HOLD(B.deed + 0.4, Object.assign({}, both, { s: 38, yaw: -0.15, fz: 6.6 })), HOLD(B.s3 + 1.0, Object.assign({}, both, { s: 38, yaw: -0.3, fz: 6.6 })),
    HOLD(B.s4 + 0.4, Object.assign({}, both, { s: 56, fx: 18.6, fy: 16, fz: 6.5, yaw: -0.1 })), HOLD(B.before, Object.assign({}, both, { s: 56, fx: 18.6, fy: 16, fz: 6.5, yaw: -0.25 })),
    HOLD(B.s5 + 0.3, Object.assign({}, both, { s: 38, fx: 17, fy: 19, fz: 5.6, yaw: 0.0 })), HOLD(to + 0.5, Object.assign({}, both, { s: 36, fx: 17, fy: 19, fz: 5.6, yaw: -0.15 }))];
  const inWin = (t) => t >= from && t < to;
  const TG = [[18.6, 15], [24.2, 14.5]];
  function update(t) {
    if (!inWin(t)) return;
    const t0 = G.tags[0], t1 = G.tags[1]; t0.redraw('gv', 'GUIDANCE VALUE', '#2F5F92'); t1.redraw('sp', 'SALE PRICE', '#6B4A34');
    const hs = 4.0 - 1.4 * U.easeInOut(P(t, B.lower - 0.2, B.lower + 0.6));
    t0.set(P(t, B.gv - 0.5, B.gv + 0.3), TG[0], 6.0, 0.2, 0); t1.set(P(t, B.price - 0.5, B.price + 0.3), TG[1], hs, 0.05, 0);
    const gl = P(t, B.deed, B.deed + 0.4); t0.glow(gl);
    if (t > B.deed) { const a = t0.top; C.arrow.path([[a[0], a[1], a[2] + 0.2], [13.5, 22, a[2] + 2.0], [C.tower.pos[0], C.tower.pos[1] - 0.6, C.tower.top()[2] + 0.6]]);
      C.arrow.set(P(t, B.deed + 0.2, B.deed + 1.2), 1, BRAND.orange); }
    C.tower.stack([1, 1, 1, 1, 1, 1], { glow: [0, 0.6 * U.bump(t, B.deed + 1.3, 0.5), 0.6 * U.bump(t, B.deed + 1.3, 0.5), 0, 0, 0] });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Guidance value', from + 0.4);
    note(env, P(t, B.which - 0.2, B.which + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WHICH VALUE?', [['are these worked out on', INK]]);
    note(env, P(t, B.higher - 0.5, B.higher) * (1 - P(t, B.s3 - 0.3, B.s3)), 'USUALLY THE HIGHER OF TWO', [['the guidance value', INK, P(t, B.gv - 0.4, B.gv)], ['or the price in your deed', INK, P(t, B.price - 0.4, B.price)]],
      { sub: '[confirm with an advocate]' });
    chip(env, 'the higher value', G.tags[0].top, P(t, B.deed + 0.1, B.deed + 0.4) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.1)), BRAND.orange, 10, 26);
    chip(env, '\u25B6 our guidance value video', G.tags[0].top, P(t, B.s3 + 0.1, B.s3 + 0.5) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.1)), '#2F5F92', 10, 26, 150);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'EXPLAINED IN ITS OWN VIDEO', [['what guidance value is', INK], ['and where to check it', INK]]);
    note(env, P(t, B.check - 0.4, B.check) * (1 - P(t, B.s5 - 0.3, B.s5)), 'BEFORE YOU FIX THE BUDGET', [['check the guidance value', '#7FE0D6'], ['for your exact property', INK, P(t, B.exact - 0.4, B.exact)]], { kc: TEAL });
    const r = P(t, B.lower - 0.4, B.lower) * (1 - P(t, B.charges - 0.3, B.charges));
    if (r > 0.01) { note(env, r, 'A LOWER AGREED PRICE', [['= lower charges?', '#FFD2CA']], { kc: '#FF8A7A' }); cross(ctx, 610, 400, P(t, B.always - 0.1, B.always + 0.3), RED, 1.6); }
    chip(env, 'lower agreed price', G.tags[1].top, P(t, B.lower + 0.4, B.lower + 0.8) * f, '#7D7770', 10, 24);
    note(env, P(t, B.charges - 0.2, B.charges + 0.2) * f, 'NOT ALWAYS', [['charges usually follow', '#7FE0D6'], ['the higher value', '#7FE0D6']], { kc: TEAL, sub: '[advocate / sub-registrar office]' });
  }
  return { from, to, keys, update, draw, words: ['value', 'higher', 'guidance', 'deed', 'video', 'exact', 'lower', 'charges'] };
};
