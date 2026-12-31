// Y21 chapter 6 — Close (S6_1–S6_3). The cut-away settles: both houses on their blocks, footings in the pits. A checklist board rises in front
// and its five checks tick on the words (soil test · build to the drawing · cover blocks · curing · black soil plan); "save this video for the day
// your pit is dug" — slow pull-back to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'soil'), w('S6_1', 'drawing'), w('S6_1', 'covered'), w('S6_1', 'cure'), w('S6_1', 'respect')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tPit = w('S6_3', 'pit');
  const keys = [HOLD(from + 0.6, cam(K.checklist, { s: 66 })), HOLD(s2 + 0.3, cam(K.checklist, { s: 60, yaw: -0.2 })), HOLD(s3 + 0.4, cam(K.wide, { s: 16, fy: 10, fz: 5 })), HOLD(to + 0.5, cam(K.wide, { s: 15, fy: 10, fz: 5, yaw: -0.2 }))];
  return { from, to, keys, words: ['soil', 'drawing', 'covered', 'cure', 'respect', 'pit', 'engineer'],
    update(t) { if (t < from) return; const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.checklist.set(P(t, from, from + 0.8)); C.checklist.redraw('n' + Math.round(n * 20), n); C.helmet.set(P(t, tPit - 0.4, tPit + 0.4), 20.2, -0.6); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, s2 - 0.3, s2 + 0.1) * (1 - P(t, s3 - 0.3, s3)) * fade; note(env, a, 'FIVE CHECKS', [['all before your house goes up', TEAL]]);
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'SAVE THIS VIDEO', [['for the day your pit is dug', BRAND.orange, P(t, tPit - 0.4, tPit)], ['walk through it with your engineer', INK]]); } };
}
