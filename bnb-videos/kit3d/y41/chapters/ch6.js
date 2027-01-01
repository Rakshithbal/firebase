// Y41 chapter 6 — Close (S6_1–S6_2). The row of plots fades back except the chosen one (plot 1, soft orange glow); slow orbit; a 3D checklist board
// in front of it ticks five rows (shape · slope and water · road · papers first · consultant before advance); the compass turns once; BNB end card (framework).
import { chip, wordOf, TEAL } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, T, BRAND } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { papers: w('S6_1', 'papers'), advocate: w('S6_1', 'advocate'), ground: w('S6_1', 'ground'), engineer: w('S6_1', 'engineer'), shape: w('S6_1', 'shape'), slope: w('S6_1', 'slope'), road: w('S6_1', 'road'),
    consultant: w('S6_1', 'consultant'), s2: tl.start('S6_2'), build: w('S6_2', 'build'), confidence: w('S6_2', 'confidence') };
  const V = Object.assign({}, C.plot1, { s: 38, fx: 23, fy: 12, fz: 5, yaw: -0.3, pitch: 0.84, tx: 960 });
  const keys = [HOLD(from + 0.8, V), HOLD(B.s2 + 0.2, Object.assign({}, V, { yaw: -0.38, s: 37 })), HOLD(to, Object.assign({}, V, { yaw: -0.46, s: 36 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) { if (!inWin(t)) return; const fb = P(t, from, from + 1.4);
    K.plots.forEach((p, i) => { if (i !== 1) { p.fade(1 - 0.8 * fb); p.tilt(0, 0, 0, -0.5 * fb); } });
    K.P1.glow(0.4 * fb); K.compass.north(2 * Math.PI * env.smooth(P(t, B.shape - 0.3, B.consultant + 1.2)));
    const n = [B.shape, B.slope, B.road, B.s2 + 0.1, B.confidence].filter((t0) => t > t0 - 0.1).length;
    K.board.set(P(t, from + 0.3, from + 1.1) * (1 - P(t, to - 0.5, to)), n, 27.5, 8.0, 0.22, 1.6); }
  function draw(t) { if (!inWin(t)) return; const e = 1 - P(t, to - 0.8, to - 0.3);
    chip(env, 'papers · advocate', [12.5, 13.5, 1.0], P(t, B.papers, B.papers + 0.3) * (1 - P(t, B.ground - 0.2, B.ground + 0.1)) * e, TEAL, -70, 24);
    chip(env, 'ground · engineer', [15.5, 22, 1.0], P(t, B.ground, B.ground + 0.3) * (1 - P(t, B.shape - 0.2, B.shape + 0.1)) * e, TEAL, -70, 24);
    chip(env, 'shape · slope · road · consultant', [18, 20, 1.2], P(t, B.shape, B.shape + 0.3) * (1 - P(t, B.s2, B.s2 + 0.3)) * e, BRAND.orange, -80, 24); }
  return { from, to, keys, update, draw, words: ['papers', 'advocate', 'ground', 'engineer', 'shape', 'slope', 'road', 'consultant', 'build', 'confidence'] };
};
