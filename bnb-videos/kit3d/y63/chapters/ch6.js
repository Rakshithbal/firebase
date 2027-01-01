// Y63 chapter 6 — Close (S6_1–S6_2). The three wall samples settle side by side, a slow orbit, "none of them wins everywhere" (S6_1); the checklist board rises
// in front and ticks on the words (what it's made of · weight on the structure · heat · how it's laid · plaster and cracks), "decide wall by wall, with your
// engineer, before the design is final" and a slow pull-back to the wide view (S6_2); then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s2 = tl.start('S6_2'), tLoad = w('S6_2', 'load'), tHeat = w('S6_2', 'heat'), tMas = w('S6_2', 'masons'), tFix = w('S6_2', 'fixings'), tWall = w('S6_2', 'wall'), tEng = w('S6_2', 'engineer');
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 30, yaw: -0.44 })), HOLD(s2 + 0.1, cam(K.board, { s: 44, yaw: -0.2, pitch: 1.1 })),
    HOLD(tWall - 0.5, cam(K.board, { s: 56, yaw: -0.08 })), HOLD(tEng + 0.2, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.5, cam(K.wide, { s: 14.5, yaw: -0.16 }))];
  return { from, to, keys, words: ['none', 'everywhere', 'load', 'heat', 'masons', 'fixings', 'wall', 'engineer', 'final'],
    update(t) { if (t < from) return;
      S.forEach((s, i) => s.set({ show: 1, hi: P(t, from + 0.4 + i * 0.3, from + 0.9 + i * 0.3) * (1 - P(t, s2, s2 + 0.6)) + 0.6 * P(t, tWall - 0.3, tWall + 0.3), hiCol: i === 1 && t < s2 ? BRAND.orange : TEAL }));
      const n = [s2 + 0.3, tLoad, tHeat, tMas, tFix].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.checklist.set(P(t, s2 - 0.3, s2 + 0.5)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.4, from + 0.8) * (1 - P(t, s2 - 0.3, s2)) * fade, 'RED · FLY-ASH · AAC', [['none of them wins everywhere', BRAND.orange]], { w: 640 });
      note(env, P(t, tWall - 0.5, tWall) * fade, 'DECIDE WALL BY WALL', [['with your engineer', TEAL, P(t, tEng - 0.4, tEng)], ['before the design is final', INK, P(t, tEng + 0.3, tEng + 0.7)]], { w: 580 }); } };
}
