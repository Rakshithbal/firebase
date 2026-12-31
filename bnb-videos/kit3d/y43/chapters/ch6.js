// Y43 chapter 6 — Close (S6_1–S6_4). The three bundles lie sorted by thickness on the tile (blank tags); the generic "BNB Steel Calculator" card beside them
// ticks its fields. Four word-headlines stack on the left: d × d ÷ 162 · size, length, number · total + split · gate + quote. Then the BNB end card.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tDia = w('S6_1', 'diameter'), tSize = w('S6_2', 'size'), tTotal = w('S6_3', 'total'), tGate = w('S6_3', 'gate'), tBnb = w('S6_4', 'bnb'), tEng = w('S6_4', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.close, { s: 38, yaw: -0.4 })), HOLD(to + 0.5, Object.assign({}, C.cams.close, { s: 42, yaw: -0.05 }))];
  const HL = [['d \u00D7 d \u00F7 162', tDia, INK], ['size \u00B7 length \u00B7 number', tSize, INK], ['total + split', tTotal, INK], ['gate + every quote', tGate, TEAL]];
  return { from, to, keys, words: ['diameter', 'metre', 'schedule', 'total', 'split', 'gate', 'quote', 'bnb', 'engineer'],
    update(t) { if (t < from) return; C.bundles.set([1, 1, 1], 0, P(t, from, from + 0.6), 0, { x: [7.5, 12.5, 17.5] }); C.calc.set(P(t, from - 0.2, from + 0.6), P(t, tSize - 0.3, tTotal + 0.5) * 4); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; env.card(70, 250, 620, 360, 1); ctx.restore();
        O.text('THE STEEL CALCULATOR', 110, 300, 22, '#FFB37E', 800, 'left', ka, 'Inter', 5);
        HL.forEach(([s, t0, c], i) => { const a = P(t, t0 - 0.3, t0 + 0.1) * ka; O.text(s, 112, 362 + i * 64, 44, c, 700, 'left', a, 'Cormorant'); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(84, 350 + i * 64, 10, 10); ctx.restore(); } }); }
      chip(env, 'BNB steel calculator', C.calc.top, P(t, tBnb - 0.3, tBnb + 0.1), BRAND.orange, 10, 26);
      chip(env, 'check the final quantity with your engineer', [15, 14, 0.5], P(t, tEng - 0.3, tEng + 0.1), TEAL, 0, 24);
      ctx.restore(); } };
}
