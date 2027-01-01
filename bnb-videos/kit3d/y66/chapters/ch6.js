// Y66 chapter 6 — Close (S6_1–S6_2). The finished counter holds on the tile with both samples back on their stands; a 3D checklist board rises between
// them and ticks on stains · heat · edges · joints · "quotes" (stain test · heat habit · rounded edge · joints planned · full support);
// "test a sample the way you cook · confirm with your supplier", slow pull-back to the wide view; then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const B = { best: w('S6_1', 'best'), stains: w('S6_1', 'stains'), heat: w('S6_1', 'heat'), edges: w('S6_1', 'edges'), joints: w('S6_1', 'joints'), s2: tl.start('S6_2'), test: w('S6_2', 'test'), cook: w('S6_2', 'cook'),
    quotes: w('S6_2', 'quotes'), confirm: w('S6_2', 'confirm'), supplier: w('S6_2', 'supplier') };
  const keys = [HOLD(from + 0.6, cam(K.wide, { s: 16, yaw: -0.42 })), HOLD(B.stains - 0.3, cam(K.board, { s: 50, yaw: -0.16, pitch: 1.12 })),
    HOLD(B.s2 + 0.1, cam(K.board, { s: 56, yaw: -0.06 })), HOLD(B.confirm - 0.6, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.5, cam(K.wide, { s: 14.5, yaw: -0.18 }))];
  return { from, to, keys, words: ['best', 'stains', 'heat', 'edges', 'joints', 'test', 'sample', 'cook', 'quotes', 'supplier'],
    update(t) { if (t < from) return; S.forEach((s, i) => s.set({ show: P(t, from + 0.1 + i * 0.2, from + 1.0 + i * 0.2) }));
      const n = [B.stains, B.heat, B.edges, B.joints, B.quotes].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0);
      C.checklist.set(P(t, B.best - 0.6, B.best + 0.3)); C.checklist.redraw('n' + Math.round(n * 20), n); C.counter.set({ flame: 0, t }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.3, from + 0.7) * (1 - P(t, B.stains - 0.3, B.stains)) * fade, 'GRANITE OR QUARTZ', [['not about which one is best', BRAND.orange]], { w: 640 });
      note(env, P(t, B.test - 0.4, B.test) * fade, 'TEST A SAMPLE', [['the way you actually cook', INK], ['confirm with your supplier', TEAL, P(t, B.confirm - 0.4, B.confirm)]], { w: 600 }); } };
}
