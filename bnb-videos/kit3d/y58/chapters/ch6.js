// Y58 chapter 6 — Close (S6_1–S6_2). The courtyard house settles on the tile with its roof, side garden, tree and two cars; the green corner and the
// courtyard sun shaft pulse once; the checklist 3D board (the buildable area · gather the open space · block, L or U · drain the courtyard · measure two
// cars) lands in front; "take these ideas to your engineer · confirm with your local authority"; then the framework's BNB end card.
import { W, gcard, chip, win } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { adv: w('S6_1', 'advantage'), mark: w('S6_1', 'mark'), gather: w('S6_1', 'gather'), court: w('S6_1', 'courtyard'), wrap: w('S6_1', 'wrap'), measure: w('S6_1', 'measure'),
    s2: tl.start('S6_2'), eng: w('S6_2', 'engineer'), auth: w('S6_2', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 13.6, yaw: -0.85 })), HOLD(B.mark - 0.2, Object.assign({}, C.hero, { s: 13.6, yaw: -0.6 })),
    HOLD(B.mark + 0.9, P.boardCam(P.boards.check, { s: 33, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s2 + 0.2, P.boardCam(P.boards.check, { s: 34, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s2 + 1.4, Object.assign({}, C.hero, { s: 13.3, yaw: -0.45 })), HOLD(to, Object.assign({}, C.hero, { s: 13.3, yaw: -0.2 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.roof.set(pr(t, from - 0.2, from + 0.8)); P.sideGarden.set(1, 1); P.parking.setCars(1);
    P.court.sun(0.7 + 0.3 * U.bump(t, B.court + 0.3, 0.5));
    P.boards.check.set(pr(t, B.mark + 0.3, B.mark + 0.8) * (1 - pr(t, B.s2 + 1.0, B.s2 + 1.4)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    gcard(env, win(env, t, B.adv - 0.4, B.mark + 0.5) * f, 'ON 40×40', [['the square is your advantage', BRAND.orange]], { size: 44 });
    chip(env, 'one useful piece', [34, 26, 1.5], U.bump(t, B.gather + 0.2, 0.9) * f, '#3E7A3A', 24);
    const ca = win(env, t, B.s2 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['advantage', 'buildable', 'gather', 'courtyard', 'measure', 'engineer', 'authority'] };
};
