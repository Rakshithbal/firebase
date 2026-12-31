// Y23 chapter 6 — Close (S6_1–S6_2). The three bundles sit neatly on blocks under the teal tarp; the "take this to your engineer" board rises in
// front and its five rows tick on the VO: grade from the drawing · markings + certificate · weight check · stored dry · checked before the pour.
import { W, chip, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tName = w('S6_1', 'name'), tGrade = w('S6_1', 'grade'), tMark = w('S6_1', 'markings'), tWeight = w('S6_1', 'weight'), tStor = w('S6_1', 'storage'), tCheck = w('S6_1', 'check'), tTake = w('S6_2', 'take'), tEng = w('S6_2', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, K.summary, { yaw: -0.55, s: 40, fy: 14 })), HOLD(tGrade, K.summary), HOLD(to + 0.5, Object.assign({}, K.summary, { yaw: -0.1, s: 66 }))];
  return { from, to, keys, words: ['name', 'grade', 'markings', 'weight', 'storage', 'check', 'engineer'],
    update(t) { if (t < from) return;
      S.blocks.set(1); S.tarp.set(1); S.bundles.forEach((b, i) => b.set({ a: 1, x: S.BX[i], z: 0.9, label: 'GRADE' }));
      const n = [tGrade, tMark, tWeight, tStor, tCheck].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
      S.summary.set(P(t, from + 0.2, from + 1.0)); S.summary.redraw('s' + Math.round(n * 10), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      note(env, P(t, tName - 0.6, tName - 0.2) * (1 - P(t, tTake - 0.5, tTake - 0.1)), 'THE BEST TMT STEEL', [["isn't a name on a list", INK]], { w: 560 });
      note(env, P(t, tTake - 0.3, tTake + 0.1), 'BEFORE YOU ORDER', [['take this list to your engineer', BRAND.orange]], { w: 640 });
      ctx.restore(); } };
}
