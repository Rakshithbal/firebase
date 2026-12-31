// Y42 chapter 6 — Close (S6_1–S6_3). A checklist board ticks its five habits on the words (complete estimate · contingency · stage payments ·
// written changes · weekly tracking); the house finishes rising beside the money stack, both reaching the top together; the jar still holds a
// little teal; slow pull-back to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'complete'), w('S6_1', 'margin'), w('S6_1', 'checked'), w('S6_1', 'writing'), w('S6_1', 'track')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, cam(K.checklist, { s: 48, pitch: 1.2 })), HOLD(tk[3] - 0.3, cam(K.checklist, { s: 46, yaw: -0.25, pitch: 1.2 })), HOLD(s2 + 0.2, cam(K.hero, { s: 21, yaw: -0.25 })), HOLD(s3 + 0.4, cam(K.wide, { s: 16, fy: 16, fz: 4 })), HOLD(to + 0.5, cam(K.wide, { s: 15.5, fy: 16, fz: 4, yaw: -0.15 }))];
  return { from, to, keys, words: ['complete', 'margin', 'checked', 'writing', 'track', 'together', 'engineer'],
    update(t) { if (t < from) return; const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      S.checklist.set(P(t, from, from + 0.8) * (1 - P(t, s2 + 0.2, s2 + 1.0))); S.checklist.redraw('n' + Math.round(n * 20), n);
      const g = P(t, s2 - 1.5, s2 + 2.5); S.house.set(2.25 + 2.75 * g); S.money.set(0.45 + 0.55 * g, 'teal', U.bump(t, s2 + 2.6, 1.2), null, 1); S.jar.set(1, 0.3, 0, 0, 1); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, s2 - 0.3, s2 + 0.1) * (1 - P(t, s3 - 0.3, s3)) * fade; note(env, a, 'FIVE HABITS', [['money and house growing together', TEAL]], { w: 640 });
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'TALK THEM THROUGH', [['with your engineer', BRAND.orange, P(t, tEng - 0.4, tEng)], ['before the first payment', INK]]); } };
}
