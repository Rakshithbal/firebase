// Y61 chapter 6 — Close (S6_1–S6_3). The house floor settles with every zone in its tile, all glowing teal (S6_1); chips on the words (dense + grip where it's
// wet or busy · lighter where it's not) while the checklist board rises and ticks (S6_2); "take your room list to the supplier · check with your engineer",
// slow pull-back to the wide view (S6_3); then the BNB end card.
import { W, chip, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tDense = w('S6_2', 'dense'), tLight = w('S6_2', 'lighter'), tBox = w('S6_2', 'box'), tList = w('S6_3', 'list'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 22, yaw: -0.45 })), HOLD(s2 + 0.1, cam(K.board, { s: 44, yaw: -0.2, fy: 14, fz: 2, pitch: 1.0 })),
    HOLD(s3 + 0.1, cam(K.board, { s: 66, yaw: -0.08 })), HOLD(tEng - 0.6, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.5, cam(K.wide, { s: 14.5, yaw: -0.16 }))];
  return { from, to, keys, words: ['better', 'dense', 'gripping', 'wet', 'busy', 'lighter', 'box', 'list', 'supplier', 'engineer'],
    update(t) { if (t < from) return; const g = P(t, from + 0.3, from + 1.0) * (1 - P(t, s2 + 0.5, s2 + 1.5)) + 0.5 * P(t, tList - 0.3, tList + 0.5);
      const wetBusy = P(t, tDense - 0.2, tDense + 0.3) * (1 - P(t, tLight - 0.2, tLight + 0.2)), light = P(t, tLight - 0.1, tLight + 0.3) * (1 - P(t, tBox, tBox + 0.4));
      C.zones.set({ living: Math.max(g, wetBusy), kitchen: Math.max(g, wetBusy), bathroom: Math.max(g, wetBusy), balcony: Math.max(g, wetBusy), parking: Math.max(g, wetBusy), bedroom: Math.max(g, light) }, TEAL);
      const n = [from + 1.2, tDense, tDense + 0.9, tLight, tBox].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.checklist.set(P(t, s2 - 0.2, s2 + 0.6)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.3, from + 0.7) * (1 - P(t, s2 - 0.3, s2)) * fade, 'VITRIFIED OR CERAMIC', [['not about which one is better', BRAND.orange]], { w: 680 });
      note(env, P(t, tDense - 0.4, tDense) * (1 - P(t, s3 - 0.3, s3)) * fade, 'DENSE + GRIPPING', [['where it\'s wet or busy', TEAL], ['lighter where it\'s not', INK, P(t, tLight - 0.3, tLight)]], { w: 620, y: 260 });
      const b = P(t, tList - 0.5, tList - 0.1) * fade; note(env, b, 'TAKE YOUR ROOM LIST', [['to the supplier', INK], ['check it with your engineer', TEAL, P(t, tEng - 0.4, tEng)]], { w: 620 }); } };
}
