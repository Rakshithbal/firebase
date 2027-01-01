// Y40 chapter 6 — Close (S6_1–S6_2 + end card). The final composed front holds in warm light with neighbours on each side; the sun arc passes
// overhead; a 3D checklist board on the road strip ticks the six points on the narration's words.
import { say } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, stage } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S6_1') - 0.4, to = env.T.endcard;
  const s2 = tl.start('S6_2');
  const TICKS = [w('S6_1', 'bands'), w('S6_1', 'vertical'), w('S6_1', 'purpose'), w('S6_1', 'job'), w('S6_1', 'shape'), w('S6_2', 'drawings')];
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 14, pitch: 1.08, fy: 12, fz: 12, yaw: -0.2, tx: 1080 })), HOLD(TICKS[0] - 0.2, Object.assign({}, C.wide, { s: 14.5, pitch: 1.08, fy: 12, fz: 12, yaw: -0.42, tx: 1080 })),
    HOLD(TICKS[0] + 1.1, Object.assign({}, C.board, { s: 52, fx: 5.4, fz: 6.2, tx: 1280 })), HOLD(to + 0.4, Object.assign({}, C.board, { s: 53, fx: 5.4, fz: 6.2, tx: 1280, yaw: -0.48 }))];
  const inWin = (t) => t >= from && t < to + 0.3;
  function update(t) {
    if (!inWin(t)) return;
    const n = TICKS.filter((x) => t > x).length; B.boards.check.set(P(t, TICKS[0] - 0.6, TICKS[0] + 0.4), n);
    env.fs({ rowNb: 1, nbTint: 1 });
    B.sun.set(P(t, from, from + 1.2) * (1 - P(t, TICKS[0] - 0.2, TICKS[0] + 0.6)), U.lerp(0.3, 0.7, P(t, from, to)));
    stage.sun.color.lerp(new env.THREE.Color('#FFD7A0'), 0.6 * P(t, from, from + 2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    say(env, U.win(t, from + 0.6, TICKS[0] + 0.4, 0.3) * f, 'A GOOD 30\u00D740 FRONT', 'is composed, not collected');
    say(env, P(t, s2 - 0.2, s2 + 0.2) * f, 'BEFORE THE DRAWINGS ARE FINAL', 'take these ideas', 'to your engineer', { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['composed', 'bands', 'vertical', 'purpose', 'job', 'colour', 'engineer'] };
}
