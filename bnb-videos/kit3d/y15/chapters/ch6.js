// Y15 chapter 6 — Close (S6_1–S6_2 + end card). The house settles on the tile, slow orbit; the future-floor ghost fades in once more on "floor";
// the 3D checklist board (buildable line first · three zones · light in the middle · plan for G+1 · measure the car) on the left of the tile;
// S6_2 card "take these ideas to your engineer · check the final plan with your local authority". BNB end card comes from the framework.
import { W, gcard, chip, win } from './_ui.js';
export default (env) => {
  const { U, tl, T, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { line: w('S6_1', 'line'), living: w('S6_1', 'living'), beds: w('S6_1', 'bedrooms'), parking: w('S6_1', 'parking'), floor: w('S6_1', 'floor'), s2: tl.start('S6_2'), eng: w('S6_2', 'engineer'), auth: w('S6_2', 'authority'), fin: w('S6_2', 'final') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 12.5, yaw: -0.9, pitch: 1.0 })), HOLD(B.line + 0.2, P.boardCam(P.boards.check, { s: 34, yaw: -0.25, tx: 1160 })), HOLD(B.parking + 0.2, P.boardCam(P.boards.check, { s: 34, yaw: -0.1, tx: 1160 })),
    HOLD(B.floor + 0.8, Object.assign({}, C.ghost, { s: 20, yaw: -0.35, tx: 1180, ty: 600 })), HOLD(B.s2 + 0.6, Object.assign({}, C.ghost, { s: 21, yaw: 0.0, tx: 1180, ty: 600 })), HOLD(to + 1, Object.assign({}, C.ghost, { s: 21.5, yaw: 0.2, tx: 1180, ty: 600 }))];
  const inWin = (t) => t >= from && t < to + 0.5;
  function update(t) {
    if (!inWin(t)) return;
    P.buildLine.set(pr(t, B.line - 0.2, B.line + 1.0), 1 - pr(t, B.living + 0.4, B.living + 1.0));
    P.ghost.set(pr(t, B.floor - 0.3, B.floor + 0.6), 1);
    P.boards.check.set(pr(t, B.line - 0.6, B.line - 0.1) * (1 - pr(t, B.floor + 0.6, B.floor + 1.2)));
  }
  function draw(t) {
    if (!inWin(t)) return;
    chip(env, 'living in front', [12, 14, 6.4], win(env, t, B.living, B.s2), '#5A2A12'); chip(env, 'bedrooms at the back', [15, 33, 6.4], win(env, t, B.beds, B.s2), '#5A2A12');
    chip(env, 'the floor you\u2019ll add one day', [15, 23.5, 13.4], win(env, t, B.floor + 0.2, to - 0.3), BRAND.orange, 24);
    gcard(env, pr(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - pr(t, to - 0.5, to - 0.1)), 'BEFORE YOU BUILD', [['take these ideas to your engineer', INK, pr(t, B.eng - 0.5, B.eng)], ['check the final plan with', INK, pr(t, B.fin - 0.5, B.fin)], ['your local authority', BRAND.orange, pr(t, B.auth - 0.4, B.auth)]], { size: 42, y: 560 });
  }
  return { from, to, keys, update, draw, words: ['buildable', 'line', 'floor', 'engineer', 'authority'] };
};
