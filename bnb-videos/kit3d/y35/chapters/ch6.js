// Y35 chapter 6 — Close (S6_1–S6_3). The three zones glow together in teal on the house (S6_1); chips name what each area needs on the words
// (terrace: flexible + sun · bathroom: bond + corners · foundation: DPC + drainage) while the checklist board ticks them (S6_2); "applied right"
// and "tested" tick on "apply" and "test", then a slow pull-back to the wide view (S6_3); then the BNB end card.
import { W, chip, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_2', 'terrace'), w('S6_2', 'bathroom'), w('S6_2', 'foundation'), w('S6_3', 'apply'), w('S6_3', 'test')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tList = w('S6_3', 'list');
  const keys = [HOLD(from + 0.6, cam(K.wide, { s: 15, yaw: -0.45 })), HOLD(s2 + 0.2, cam(K.house, { s: 20, yaw: -0.3, fz: 10, ty: 600 })),
    HOLD(s3 + 0.2, cam(K.board, { s: 72, fy: 1.2, fz: 3.4, yaw: -0.1 })), HOLD(tList - 0.2, cam(K.wide, { s: 14.5, yaw: -0.25 })), HOLD(to + 0.5, cam(K.wide, { s: 14, yaw: -0.12 }))];
  return { from, to, keys, words: ['best', 'terrace', 'bathroom', 'foundation', 'area', 'apply', 'test', 'engineer'],
    update(t) { if (t < from) return; const g = P(t, from + 0.3, from + 1.0);
      C.zones.set([g, g, g], 1); C.terrace.strips([1, 1, 1, 1, 1, 1].map((v, i) => P(t, from + 0.2 + i * 0.1, from + 0.8 + i * 0.1))); C.terrace.protect(1);
      C.found.set({ dpcA: 1, apron: 1, bit: 1, mem: 1, back: 0 });
      const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0); C.checklist.set(P(t, s2 - 0.2, s2 + 0.6)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.3, from + 0.7) * (1 - P(t, s2 - 0.3, s2)) * fade, 'NO SINGLE TYPE', [['is best everywhere', BRAND.orange]]);
      const lab = ['flexible + sun-proof', 'bonded + corners sealed', 'DPC + drainage'];
      lab.forEach((s, i) => chip(env, s, C.zones.at[i], P(t, tk[i] - 0.1, tk[i] + 0.3) * (1 - P(t, s3 - 0.3, s3)) * fade, TEAL, [40, -30, 20][i], 24, [0, 200, -60][i]));
      const b = P(t, tList - 0.5, tList - 0.1) * fade; note(env, b, 'TAKE THIS LIST', [['to your engineer', TEAL]], { sub: 'choose by area · apply it properly · test before you cover it' }); } };
}
