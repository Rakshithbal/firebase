// Y31 chapter 6 — Close (S6_1–S6_2). A slow orbit around the cut-away kitchen: morning light on the counter, the flame steady, the tap still; a 3D
// checklist board in the house ticks five rows on the narrator's words; the compass turns once; the BNB end card follows (framework).
import { wordOf } from './_y31.js';
export default (env) => {
  const { U, tl, K, HOLD, T } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { consultant: w('S6_1', 'consultant'), light: w('S6_1', 'light'), architect: w('S6_1', 'architect'), fire: w('S6_1', 'fire'), gas: w('S6_1', 'gas'), apart: w('S6_1', 'apart'),
    s2: tl.start('S6_2'), tradition: w('S6_2', 'tradition'), years: w('S6_2', 'years') };
  const V = Object.assign({}, C.kitchen, { s: 36, yaw: -0.42, pitch: 0.82, fx: 13.5, fy: 25, fz: 5, tx: 960 });
  const keys = [HOLD(from + 0.8, V), HOLD(B.s2 + 0.2, Object.assign({}, V, { yaw: -0.56, s: 35 })), HOLD(to, Object.assign({}, V, { yaw: -0.7, s: 33 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) { if (!inWin(t)) return; k.stove.flame(1, t); k.lightShaft.set(P(t, from, from + 1.2), 0.5); k.gas.valve(0.6 * P(t, B.gas - 0.3, B.gas + 0.2));
    K.compass.north(2 * Math.PI * env.smooth(P(t, B.consultant - 0.3, B.architect + 1.0)));
    const n = [B.consultant, B.light, B.fire, B.gas, B.s2 + 0.2].filter((t0) => t > t0 - 0.1).length;
    K.board.set(P(t, from + 0.2, from + 1.0) * (1 - P(t, to - 0.5, to)), n, 20.0, 19.5, 0.55, 1.55); }
  function draw() {}
  return { from, to, keys, update, draw, words: ['kitchen', 'consultant', 'light', 'air', 'architect', 'fire', 'water', 'gas', 'apart', 'tradition'] };
};
