// Y18 chapter 6 — Close (S6_1–S6_2 + end card). The final budget front (one band, two colours, sunshades, sloped parapet top) holds in warm light
// on the tile while the camera orbits; a 3D checklist board ticks "simple shape · one idea · two colours · low upkeep".
import { say } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H, stage } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S6_1') - 0.4, to = env.T.endcard;
  const s2 = tl.start('S6_2'), tSimple = w('S6_1', 'simple'), tShaded = w('S6_1', 'shaded'), tIdea = w('S6_2', 'idea'), tCol = w('S6_2', 'colours'), tNeat = w('S6_2', 'neatly'), tEng = w('S6_2', 'engineer');
  const C = B.cams; const TICKS = [tSimple, tIdea, tCol, tNeat];
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 21, yaw: -0.3 })), HOLD(s2 - 0.3, Object.assign({}, C.wide, { s: 22, yaw: -0.55 })), HOLD(s2 + 1.0, Object.assign({}, C.board, { s: 40, fx: 7, fz: 6.5, tx: 1200 })), HOLD(to + 0.4, Object.assign({}, C.board, { s: 42, fx: 7, fz: 6.5, tx: 1200, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to + 0.3;
  function update(t) {
    if (!inWin(t)) return;
    const n = TICKS.filter((x) => t > x).length; B.boards.check.set(P(t, s2 - 0.6, s2 + 0.4), n);
    stage.sun.color.lerp(new env.THREE.Color('#FFD7A0'), 0.6 * P(t, from, from + 2));   // the framework resets the sun colour every frame
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    say(env, U.win(t, tSimple - 0.3, s2, 0.3) * f, 'A BUDGET FRONT WORKS', 'simple \u00B7 shaded \u00B7 easy to look after');
    say(env, P(t, tEng - 0.4, tEng) * f, 'BEFORE WORK STARTS', 'confirm the details', 'with your engineer', { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['simple', 'shaded', 'idea', 'colours', 'engineer'] };
}
