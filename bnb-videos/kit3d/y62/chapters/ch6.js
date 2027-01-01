// Y62 chapter 6 — Close (S6_1–S6_3). The cut-away house holds with every run glowing in its colour (S6_1, "ask which pipe goes where", orange);
// the closing checklist board rises and ticks on the words: hot lines · outdoor (sun + burial) · drainage separate · joints · test + photograph (S6_2);
// "confirm the plan with your plumber and your engineer" (teal) and a slow pull-back to the wide view (S6_3); then the BNB end card.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, C } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s2 = tl.start('S6_2'), s3 = tl.start('S6_3');
  const tk = [w('S6_2', 'hot'), w('S6_2', 'outside'), w('S6_2', 'underground'), w('S6_2', 'joints'), w('S6_2', 'tested')];
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 21, yaw: -0.35 })), HOLD(s2 + 0.2, cam(K.board, { s: 62, fz: 3.0, yaw: -0.1 })), HOLD(s3 + 0.1, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.5, cam(K.wide, { s: 14.5, yaw: -0.18 }))];
  return { from, to, keys, words: ['best', 'where', 'hot', 'outside', 'underground', 'joints', 'tested', 'plumber', 'engineer'],
    update(t) { if (t < from) return; const g = P(t, from + 0.3, from + 1.0); C.lines.all(1); C.lines.look([g, g, g, g], [0, 0, 0, 0]); C.cover.set(1);
      const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.4), 0); C.checklist.set(P(t, s2 - 0.3, s2 + 0.5)); C.checklist.redraw('n' + Math.round(n * 20), n); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      note(env, P(t, from + 0.3, from + 0.7) * (1 - P(t, s2 - 0.3, s2)) * fade, "DON'T ASK WHICH IS BEST", [['ask which pipe goes where', BRAND.orange]], { w: 640 });
      note(env, P(t, s3 - 0.2, s3 + 0.2) * fade, 'CONFIRM THE PLAN', [['with your plumber', TEAL], ['and your engineer', TEAL]], { w: 560 }); } };
}
