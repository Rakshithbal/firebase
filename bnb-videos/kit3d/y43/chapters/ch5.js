// Y43 chapter 5 — Quotes (S5_1–S5_5). Three dark-glass SAMPLE quote cards rise: by weight, by bar count, by bundle. Each converts into columns of bars
// by thickness in front of it; the calculator's result draws across as a teal reference rod; one quote falls short (orange "what's missing?"), one
// overshoots (orange "why?"); close: "confirm the final quantity with your engineer". [VERIFY: suppliers quote in different units — supplier / engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), weight: w('S5_1', 'weight'), bar: w('S5_1', 'bar'), bundle: w('S5_1', 'bundle'), s2: tl.start('S5_2'), fairly: w('S5_2', 'fairly'), same: w('S5_2', 'same'),
    each: w('S5_2', 'each'), s3: tl.start('S5_3'), yard: w('S5_3', 'yardstick'), s4: tl.start('S5_4'), below: w('S5_4', 'below'), missing: w('S5_4', "what's"), above: w('S5_4', 'above'),
    why: w('S5_4', 'why'), s5: tl.start('S5_5'), eng: w('S5_5', 'engineer') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.quotes, { s: 36, yaw: -0.4 })), HOLD(B.weight, K.quotes), HOLD(B.s2 + 0.3, Object.assign({}, K.quotes, { s: 46, yaw: -0.15, fy: 13, fz: 2 })),
    HOLD(B.s3, Object.assign({}, K.quotes, { s: 46, yaw: -0.3, fy: 13, fz: 2 })), HOLD(B.below - 0.3, Object.assign({}, K.quotes, { s: 58, yaw: -0.2, fx: 17, fy: 13, fz: 2.2 })),
    HOLD(B.above - 0.2, Object.assign({}, K.quotes, { s: 58, yaw: -0.35, fx: 21, fy: 13, fz: 2.4 })), HOLD(B.s5 + 0.2, Object.assign({}, K.quotes, { s: 42, yaw: -0.25 })), HOLD(to + 0.6, Object.assign({}, K.quotes, { s: 43, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const a = [B.weight, B.bar, B.bundle].map((t0) => P(t, t0 - 0.4, t0 + 0.1)), conv = [0, 1, 2].map((i) => P(t, B.same + i * 0.4 - 0.2, B.same + i * 0.4 + 0.8));
    C.quotes.set(a, conv, P(t, B.yard - 0.6, B.yard + 0.4), [0, P(t, B.below - 0.2, B.below + 0.2), P(t, B.above - 0.2, B.above + 0.2)]);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Comparing quotes', from + 0.4);
    const a1 = P(t, B.weight - 0.3, B.weight) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'QUOTES COME IN DIFFERENT UNITS', [['by weight \u00B7 by bar \u00B7 by bundle', INK]], { w: 660 });
    const a2 = P(t, B.fairly - 0.3, B.fairly + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'TO COMPARE FAIRLY', [['turn each into weight', INK, P(t, B.same - 0.3, B.same)], ['for each diameter', BRAND.orange, P(t, B.each - 0.3, B.each)]]);
    chip(env, 'your calculator result', C.quotes.rodPt, P(t, B.yard - 0.1, B.yard + 0.3) * f, TEAL, -34, 24, -40);
    const fl = 1 - P(t, B.s5 - 0.4, B.s5);
    chip(env, "far below: what's missing?", C.quotes.colTop(1), P(t, B.below, B.below + 0.3) * fl, BRAND.orange, 20, 24);
    chip(env, 'far above: why?', C.quotes.colTop(2), P(t, B.above, B.above + 0.3) * fl, BRAND.orange, 20, 24);
    const a3 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'THE CALCULATOR IS THE YARDSTICK', [["far below? ask what's missing", INK, P(t, B.missing - 0.3, B.missing)], ['far above? ask why', INK, P(t, B.why - 0.3, B.why)]], { w: 660 });
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a4, 'THEN', [['confirm the final quantity', TEAL], ['with your engineer', INK, P(t, B.eng - 0.4, B.eng)]]);
  }
  return { from, to, keys, update, draw, words: ['quotes', 'weight', 'bundle', 'fairly', 'diameter', 'yardstick', 'missing', 'why', 'engineer'] };
};
