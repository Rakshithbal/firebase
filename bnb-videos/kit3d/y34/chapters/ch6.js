// Y34 chapter 6 — Close (S6_1–S6_3). The three jobs stand complete (plastered wall, finished brick course, set slab); the calculator board beside them
// ticks every field, result "calculated". Four word-headlines stack on the left: wet → dry · cement's share · bags + margin · check the quote.
// "BNB cement calculator" chip on the board, "confirm with your engineer" chip.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tDry = w('S6_1', 'dry'), tShare = w('S6_1', "cement's"), tBags = w('S6_2', 'bags'), tCheck = w('S6_2', 'check'), tBnb = w('S6_3', 'bnb'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.jobs, { s: 45, yaw: -0.2, fx: 17.5, fy: 18, fz: 2.6, tx: 1300, ty: 580 })), HOLD(to + 0.5, Object.assign({}, C.cams.jobs, { s: 47, yaw: 0.08, fx: 17.5, fy: 18, fz: 2.6, tx: 1300, ty: 580 }))];
  const HL = [['wet \u2192 dry volume', tDry, INK], ['cement\u2019s share', tShare, INK], ['bags + a margin', tBags, INK], ['check the quote', tCheck, TEAL]];
  return { from, to, keys, words: ['job', 'dry', "cement's", 'share', 'bags', 'margin', 'quote', 'bnb', 'engineer'],
    update(t) { if (t < from) return; C.calc.set(1); const k = Math.min(5, Math.floor(P(t, from, tCheck + 0.5) * 5.99)); C.calc.redraw('c6' + k + (t > tBnb), -1, -1, k, t > tBnb - 0.3 ? 1 : 0); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; env.card(70, 250, 620, 360, 1); ctx.restore();
        O.text('THE METHOD', 110, 300, 22, '#FFB37E', 800, 'left', ka, 'Inter', 5);
        HL.forEach(([s, t0, c], i) => { const a = P(t, t0 - 0.3, t0 + 0.1) * ka; O.text(s, 112, 362 + i * 64, 44, c, 700, 'left', a, 'Cormorant'); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(84, 350 + i * 64, 10, 10); ctx.restore(); } }); }
      chip(env, 'BNB cement calculator', C.calc.top, P(t, tBnb - 0.3, tBnb + 0.1), BRAND.orange, 10, 26);
      chip(env, 'confirm with your engineer', [25.6, 10.5, 0.6], P(t, tEng - 0.3, tEng + 0.1), TEAL, 0, 24);
      ctx.restore(); } };
}
