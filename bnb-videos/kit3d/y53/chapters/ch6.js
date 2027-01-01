// Y53 chapter 6 — Close (S6_1–S6_3). A checklist board ticks its five steps on the words (see their work · written scope · sensible advance, stage
// payments · inspections · change rule); the half-built house finishes rising on the tile beside the payment ladder, all rungs teal; slow pull-back
// to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'see'), w('S6_1', 'write'), w('S6_1', 'advance'), w('S6_1', 'inspected'), w('S6_1', 'changes')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, cam(K.checklist, { s: 48, pitch: 1.2 })), HOLD(tk[3] - 0.3, cam(K.checklist, { s: 46, yaw: -0.25, pitch: 1.2 })), HOLD(s2 + 0.2, cam(K.hero, { s: 21, yaw: -0.25, fy: 14 })), HOLD(s3 + 0.4, cam(K.wide, { s: 16, fy: 14, fz: 4 })), HOLD(to + 0.5, cam(K.wide, { s: 15.5, fy: 14, fz: 4, yaw: -0.15 }))];
  return { from, to, keys, words: ['see', 'write', 'advance', 'stages', 'inspected', 'changes', 'brick', 'engineer', 'advocate'],
    update(t) { if (t < from) return; const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      S.checklist.set(P(t, from, from + 0.8) * (1 - P(t, s2 + 0.2, s2 + 1.0))); S.checklist.redraw('n' + Math.round(n * 20), n);
      const g = P(t, s2 - 1.5, s2 + 3.0); S.house.set(2.5 + 2.5 * g);
      S.strip.set(P(t, s2 - 0.8, s2), [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, s2 - 0.3, s2 + 0.1) * (1 - P(t, s3 - 0.3, s3)) * fade; note(env, a, 'FIVE STEPS', [['all before the first brick', TEAL]], { w: 600 });
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'TAKE THIS LIST', [['to your next contractor meeting', INK], ['agreement: your engineer + an advocate', BRAND.orange, P(t, tEng - 0.4, tEng)]], { w: 700 }); } };
}
