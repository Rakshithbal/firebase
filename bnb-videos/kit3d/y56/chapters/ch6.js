// Y56 chapter 6 — Close (S6_1–S6_3). The compact home settles on the square tile, slow orbit; the four corner windows glow and the G+1 ghost
// fades in once more; each point lights its prop (buildable line + open sides, the core stair + duct, corner quarters, car in one front corner);
// the checklist 3D board (buildable area + open sides · think in quarters · core: stair + bathrooms · corners for living · the car in one corner)
// lands in front; then the framework's BNB end card. "Take these ideas to your engineer, confirm with your local authority".
import { W, gcard, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { square: w('S6_1', 'square'), buildable: w('S6_1', 'buildable'), open: w('S6_1', 'open'),
    s2: tl.start('S6_2'), stair: w('S6_2', 'stair'), corners: w('S6_2', 'corners'), car: w('S6_2', 'car'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 18, yaw: -0.85 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 18, yaw: -0.55 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, C.hero, { s: 16, yaw: -0.4, tx: 1200 })), HOLD(to, Object.assign({}, C.hero, { s: 16, yaw: -0.2, tx: 1200 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.core.set(0, 1, 0, 1, 0, 0, '#CFC7BA');
    P.parking.scoot.set(1); P.parking.setCar(1); P.parking.walkPath.set(win(env, t, B.car - 0.2, B.s3 + 0.6), 0.8);
    P.house.glowWindows(0.7 * pr(t, from + 0.6, from + 1.6));
    P.future.set(win(env, t, B.square - 0.3, B.buildable), 0, 0, 0, 0.8);
    P.buildLine.set(pr(t, B.buildable - 0.3, B.buildable + 1.0) * (1 - pr(t, B.s2 + 0.2, B.s2 + 0.6)));
    P.quarters.set(win(env, t, B.corners - 0.3, B.car + 0.2) * 0.9, 0);
    P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    gcard(env, win(env, t, B.square - 0.6, B.s2 + 0.3) * f, 'A GOOD 30×30', [['planned like a square', BRAND.orange], ['mark the buildable area', INK, pr(t, B.buildable - 0.3, B.buildable)], ['and the open sides', INK, pr(t, B.open - 0.3, B.open)]], { size: 42 });
    gcard(env, win(env, t, B.s3 + 1.2, to) * f, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['square', 'buildable', 'open', 'stair', 'corners', 'car', 'engineer', 'authority'] };
};
