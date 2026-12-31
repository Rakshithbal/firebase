// Y47 chapter 6 — Close (S6_1–S6_2). A slow orbit around the settled house (bed turned, clutter cleared, curtain open, lamp on); the hammer lies
// untouched on the front yard; a 3D checklist board ticks five rows on the narrator's words; the compass turns once; the BNB end card follows.
import { wordOf, after } from './_y47.js';
export default (env) => {
  const { U, tl, K, HOLD, T } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { furniture: w('S6_1', 'furniture'), walls: w('S6_1', 'walls'), fix: w('S6_1', 'fix'), leaks: w('S6_1', 'leaks'), s2: tl.start('S6_2'), structural: w('S6_2', 'structural'), engineer: w('S6_2', 'engineer'), hammer: w('S6_2', 'hammer') };
  const V = Object.assign({}, C.house, { s: 33, yaw: -0.36, pitch: 0.76, fx: 18.5, fy: 9, fz: 4, tx: 1080, ty: 560 });
  const keys = [HOLD(from + 0.8, V), HOLD(B.s2 + 0.2, Object.assign({}, V, { yaw: -0.48, s: 32 })), HOLD(to, Object.assign({}, V, { yaw: -0.6, s: 30.5 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) { if (!inWin(t)) return; after(K, 3); K.light.living(P(t, from, from + 1.2) * 0.8); K.desk.lamp(0.6);
    K.compass.north(2 * Math.PI * env.smooth(P(t, B.furniture - 0.3, B.leaks + 1.0)));
    K.tools.hammer(1, 25.4, 3.6, 0.3, 0.9, Math.PI / 2, 0);
    const n = [B.furniture, B.fix, B.leaks, B.structural, B.engineer].filter((t0) => t > t0 - 0.1).length;
    K.board.set(P(t, from + 0.2, from + 1.0) * (1 - P(t, to - 0.5, to)), n, 19.6, 2.9, 0.36, 1.4); }
  function draw() {}
  return { from, to, keys, update, draw, words: ['furniture', 'walls', 'light', 'air', 'leaks', 'structural', 'engineer', 'hammer'] };
};
