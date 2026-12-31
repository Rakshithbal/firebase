// Y30 chapter 6 — Close (S6_1–S6_2 + end card). The final calm narrow front holds in warm light between its neighbours; the sun arc passes
// overhead (no rays); a 3D checklist board on the road-side strip ticks the six points on the narration's words.
import { say } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, stage } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S6_1') - 0.4, to = env.T.endcard;
  const s2 = tl.start('S6_2');
  const TICKS = [w('S6_1', 'calm'), w('S6_1', 'vertical'), w('S6_1', 'lined'), w('S6_1', 'hidden'), w('S6_1', 'shade'), w('S6_1', 'hardest') + 0.5];
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 22, yaw: -0.2, fz: 15 })), HOLD(TICKS[1] - 0.2, Object.assign({}, C.wide, { s: 22.5, yaw: -0.42, fz: 15 })),
    HOLD(TICKS[1] + 1.1, Object.assign({}, C.board, { s: 42, fx: 5.6, fz: 7.0, tx: 1260 })), HOLD(to + 0.4, Object.assign({}, C.board, { s: 43, fx: 5.6, fz: 7.0, tx: 1260, yaw: -0.48 }))];
  const inWin = (t) => t >= from && t < to + 0.3;
  function update(t) {
    if (!inWin(t)) return;
    const n = TICKS.filter((x) => t > x).length; B.boards.check.set(P(t, TICKS[1] - 0.6, TICKS[1] + 0.4), n);
    B.sun.set(P(t, from, from + 1.2) * (1 - P(t, TICKS[1] - 0.2, TICKS[1] + 0.6)), U.lerp(0.3, 0.7, P(t, from, to)), 0);
    stage.sun.color.lerp(new env.THREE.Color('#FFD7A0'), 0.6 * P(t, from, from + 2));   // the framework resets the sun colour every frame
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    say(env, U.win(t, from + 0.6, TICKS[1] + 0.4, 0.3) * f, 'A SMALL FRONT', 'looks bigger when it\u2019s calm');
    say(env, P(t, s2 - 0.2, s2 + 0.2) * f, 'BEFORE THE DRAWINGS ARE FINAL', 'take these ideas', 'to your engineer', { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['calm', 'vertical', 'horizontal', 'lined', 'hidden', 'shade', 'engineer'] };
}
