// Y22 chapter 6 — Close (S6_1–S6_3). The wall stands complete with its door and window; the calculator board beside it ticks every field, total "calculated".
// Four word-headlines stack on the left: wall area − openings · ÷ brick + joint · + wastage, once · order in batches. "BNB brick calculator" chip on the board.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tArea = w('S6_1', 'area'), tDiv = w('S6_1', 'divide'), tWaste = w('S6_2', 'wastage'), tOrder = w('S6_2', 'order'), tBnb = w('S6_3', 'bnb'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.wide, { s: 30, yaw: -0.2, fx: 17, fy: 15, fz: 4, tx: 1180, ty: 540 })), HOLD(to + 0.5, Object.assign({}, C.cams.wide, { s: 32, yaw: 0.05, fx: 17, fy: 15, fz: 4, tx: 1180, ty: 540 }))];
  const HL = [['wall area \u2212 openings', tArea, INK], ['\u00F7 brick + joint', tDiv, INK], ['+ wastage, once', tWaste, INK], ['order in batches', tOrder, TEAL]];
  return { from, to, keys, words: ['area', 'openings', 'brick', 'joint', 'wastage', 'once', 'batches', 'engineer'],
    update(t) { if (t < from) return; C.calc.set(1); const k = Math.min(7, Math.floor(P(t, from, tOrder + 0.5) * 7.99)); C.calc.redraw('c6' + k + (t > tBnb), -1, k, t > tBnb - 0.3 ? 1 : 0); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; env.card(70, 250, 620, 360, 1); ctx.restore();
        O.text('THE METHOD', 110, 300, 22, '#FFB37E', 800, 'left', ka, 'Inter', 5);
        HL.forEach(([s, t0, c], i) => { const a = P(t, t0 - 0.3, t0 + 0.1) * ka; O.text(s, 112, 362 + i * 64, 44, c, 700, 'left', a, 'Cormorant'); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(84, 350 + i * 64, 10, 10); ctx.restore(); } }); }
      chip(env, 'BNB brick calculator', C.calc.top, P(t, tBnb - 0.3, tBnb + 0.1), BRAND.orange, 10, 26);
      chip(env, 'check with your engineer or mason', [25.2, 12.5, 1.0], P(t, tEng - 0.3, tEng + 0.1), TEAL, 0, 24);
      ctx.restore(); } };
}
