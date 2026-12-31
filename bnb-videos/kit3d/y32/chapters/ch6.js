// Y32 chapter 6 — Close (S6_1–S6_3). The dry, freshly painted cut-away closes back into the house (the front wall rises); a checklist board rises
// in the front yard and its four checks tick on the words (find the type · fix the water · let it dry · then paint); "ask an engineer" — slow
// pull-back to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s1 = tl.start('S6_1'), tk = [w('S6_2', 'find'), w('S6_2', 'fix'), w('S6_2', 'dry'), w('S6_2', 'paint')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tEng = w('S6_3', 'engineer'), tCr = w('S6_3', 'cracks');
  const keys = [HOLD(from + 0.6, cam(K.section, { s: 20, yaw: -0.15 })), HOLD(s2 - 0.2, cam(K.check, { s: 40 })), HOLD(s3 + 0.3, cam(K.wide, { s: 15, fy: 14, fz: 6, yaw: -0.3 })), HOLD(to + 0.5, cam(K.wide, { s: 14, fy: 14, fz: 6, yaw: -0.5 }))];
  return { from, to, keys, words: ['rising', 'leak', 'condensation', 'find', 'fix', 'dry', 'paint', 'spreading', 'cracks', 'engineer'],
    update(t) { if (t < from) return; const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.wall.set({ dry: 1 }); C.outside.set(1, 0, 0.45, 0, 0, 1); C.front.set(P(t, s1 + 1.2, s2 + 0.2));
      C.checklist.set(P(t, s2 - 0.8, s2)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, s1 - 0.2, s1 + 0.2) * (1 - P(t, s2 - 0.3, s2)) * fade; note(env, a, 'THREE TYPES', [['rising damp · leak · condensation', INK]]);
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'DAMP KEEPS SPREADING?', [['or comes with cracks', INK, P(t, tCr - 0.4, tCr)], ['ask an engineer to take a look', BRAND.orange, P(t, tEng - 0.4, tEng)]]); } };
}
