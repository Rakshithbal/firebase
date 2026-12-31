// Y20 chapter 6 — Close (S6_1–S6_2). The three sample panels stand in front of the wall; hairline gets a teal "fill & watch" tag, diagonal and
// horizontal get orange "engineer" tags; the helmet sits beside them. Top card: "Fine lines: fill and watch · Diagonal, horizontal or widening: engineer first".
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tFine = w('S6_1', 'fine'), tWatch = w('S6_1', 'watch'), tDiag = w('S6_2', 'diagonal'), tEng = w('S6_2', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.samples, { s: 36, yaw: -0.5, ty: 640, fy: 11, fz: 4.5 })), HOLD(to + 0.5, Object.assign({}, C.cams.samples, { s: 38, yaw: -0.25, ty: 640, fy: 11, fz: 4.5 }))];
  return { from, to, keys, words: ['fine', 'watch', 'diagonal', 'horizontal', 'widening', 'engineer'],
    update(t) { if (t < from) return; C.samples.forEach((s, i) => s.set(P(t, from + i * 0.2, from + 0.8 + i * 0.2))); C.helmet.set(P(t, tEng - 0.5, tEng + 0.3), 27.5, 9.5);
      C.diagonal.set(1); C.horizontal.set(1); C.hairline.set(1); C.roller.paint(0); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(330, y, 1260, 150, 1); ctx.restore();
        O.text('Fine lines: fill and watch', 960, y + 50, 42, INK, 700, 'center', P(t, tFine - 0.3, tFine + 0.1) * ka, 'Cormorant');
        O.text('Diagonal, horizontal or widening: engineer first', 960, y + 104, 42, BRAND.orange, 700, 'center', P(t, tDiag - 0.3, tDiag + 0.1) * ka, 'Cormorant'); }
      chip(env, 'fill & watch', C.samples[0].top, P(t, tWatch - 0.3, tWatch + 0.1), TEAL, 10, 24);
      chip(env, 'engineer', C.samples[1].top, P(t, tEng - 0.3, tEng + 0.1), BRAND.orange, 10, 24);
      chip(env, 'engineer', C.samples[2].top, P(t, tEng - 0.1, tEng + 0.3), BRAND.orange, 10, 24);
      ctx.restore(); } };
}
