// Y49 chapter 6 — Close (S6_1–S6_3). Slab and column complete; the three piles and the bag stack in the yard; the calculator board ticks GRADE and SIZE,
// results "calculated". Four word-headlines stack on the left: grade → recipe · wet → dry · cement + sand + stone · measure + water to the mix.
// Chips "BNB concrete calculator" and "confirm with your engineer".
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tGr = w('S6_1', 'grade'), tSize = w('S6_1', 'size'), tSplit = w('S6_2', 'split'), tMeas = w('S6_2', 'measure'), tBnb = w('S6_3', 'bnb'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.site, { s: 30, yaw: -0.3, fx: 17, fy: 16, fz: 2.6, tx: 1280, ty: 600 })), HOLD(to + 0.5, Object.assign({}, C.cams.site, { s: 32, yaw: -0.05, fx: 17, fy: 16, fz: 2.6, tx: 1280, ty: 600 }))];
  const HL = [['grade \u2192 recipe', tGr, INK], ['wet \u2192 dry', tSize, INK], ['cement + sand + stone', tSplit, INK], ['measure + water to the mix', tMeas, TEAL]];
  return { from, to, keys, words: ['grade', 'recipe', 'size', 'volume', 'dry', 'split', 'cement', 'sand', 'stone', 'measure', 'water', 'mix', 'bnb', 'engineer'],
    update(t) { if (t < from) return; C.calc.set(1); C.piles.set([0, 1, 1]); C.bags.set(8);
      const k = Math.min(2, Math.floor(P(t, from, tSize + 0.5) * 2.99)); C.calc.redraw('c6' + k + (t > tSplit), -1, k, t > tSplit - 0.3 ? 1 : 0); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; env.card(70, 250, 660, 360, 1); ctx.restore();
        O.text('THE METHOD', 110, 300, 22, '#FFB37E', 800, 'left', ka, 'Inter', 5);
        HL.forEach(([s, t0, c], i) => { const a = P(t, t0 - 0.3, t0 + 0.1) * ka; O.text(s, 112, 362 + i * 64, 44, c, 700, 'left', a, 'Cormorant'); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(84, 350 + i * 64, 10, 10); ctx.restore(); } }); }
      chip(env, 'BNB concrete calculator', C.calc.top, P(t, tBnb - 0.3, tBnb + 0.1), BRAND.orange, 10, 26);
      chip(env, 'confirm with your engineer', [27.8, 2.2, 0.6], P(t, tEng - 0.3, tEng + 0.1), TEAL, 0, 24);
      ctx.restore(); } };
}
