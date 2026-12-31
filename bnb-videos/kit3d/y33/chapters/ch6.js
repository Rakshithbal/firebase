// Y33 chapter 6 — Close (S6_1–S6_3). Tiles slide over the terrace and the bathroom floor; the room below stays dry. A checklist board rises in front
// and its five checks tick on the words (clean surface · corners first · slope to drain · test before tiles · right product, right way);
// "save this video for waterproofing day" — slow pull-back to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'clean'), w('S6_1', 'corners'), w('S6_1', 'slope'), w('S6_1', 'test'), w('S6_1', 'right')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tDay = w('S6_3', 'day');
  const keys = [HOLD(from + 0.6, cam(K.checklist, { s: 90, fz: 3.4 })), HOLD(s2 + 0.3, cam(K.top, { s: 24, yaw: -0.25 })), HOLD(s3 + 0.4, cam(K.wide, { s: 19, fz: 6 })), HOLD(to + 0.5, cam(K.wide, { s: 18, fz: 6, yaw: -0.2 }))];
  return { from, to, keys, words: ['clean', 'corners', 'slope', 'test', 'right', 'day', 'engineer'],
    update(t) { if (t < from) return; const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.coatT.set(1); C.coatB.set(1); C.fillet.set(1, 1); C.upturn.set(1); C.openings.set(1, 1, 1);
      C.tiles.set(P(t, s2 - 0.2, s2 + 0.8), P(t, s2 + 0.1, s2 + 1.1));
      C.checklist.set(P(t, from, from + 0.8) * (1 - P(t, s3 - 0.4, s3 + 0.4))); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, s2 - 0.3, s2 + 0.1) * (1 - P(t, s3 - 0.3, s3)) * fade; note(env, a, 'CHECK EACH ONE', [['before the tiles go down', TEAL], ["after that, you can't see it", INK]]);
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'SAVE THIS VIDEO', [['for waterproofing day', BRAND.orange, P(t, tDay - 0.4, tDay)], ['walk through it with your engineer', INK]]); } };
}
