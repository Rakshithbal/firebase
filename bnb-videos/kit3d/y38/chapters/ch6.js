// Y38 chapter 6 — Close (S6_1–S6_3). Split view: both versions settle side by side (A: one easy floor on the hero tile; B: the duplex with its lawn,
// sit-out, stair light shaft and two cars on the second tile); the lawn chip, the stair shaft and the cars pulse once; the checklist 3D board
// (choose first · the buildable area · plan it together · light, air, storage · measure the cars) lands in front of A; then the framework's BNB end card.
// "Take these ideas to your engineer · confirm with your local authority".
import { W, gcard, win, chip2, SPLIT } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, P2, T } = env;
  const w = W(env), pr = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { decide: w('S6_1', 'decide'), easy: w('S6_1', 'easy'), duplex: w('S6_1', 'duplex'), garden: w('S6_1', 'garden'), s2: tl.start('S6_2'), mark: w('S6_2', 'mark'), parking: w('S6_2', 'parking'), light: w('S6_2', 'light'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, SPLIT, { yaw: -0.45 })), HOLD(B.s2 - 0.3, Object.assign({}, SPLIT, { yaw: -0.25 })),
    HOLD(B.s2 + 0.9, P.boardCam(P.boards.check, { s: 33, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 0.3, P.boardCam(P.boards.check, { s: 34, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 1.5, Object.assign({}, SPLIT, { s: 12, yaw: -0.3 })), HOLD(to, Object.assign({}, SPLIT, { s: 12, yaw: -0.12 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    env.split(pr(t, from - 0.2, from + 1.0));
    P.houses.A.build(pr(t, from - 0.4, from + 0.8)); P.houses.B.build(0);
    P2.houses.A.build(0); P2.houses.B.build(1); P2.lawn.set(1); P2.sitOut.set(1); P2.yardB.set(1); P2.drying.set(1); P2.treeSpot.set(1, 0);
    P2.parking.setCars(1); P2.parking.scoot(1);
    P2.stairLight.set(0.7 + 0.3 * U.bump(t, B.garden + 0.4, 0.5));
    P.frontGlow.forEach((z) => z.set(1, 0.4 + 0.6 * U.bump(t, B.easy + 0.2, 0.5)));
    P.boards.single.set(pr(t, B.easy - 0.3, B.easy + 0.2) * (1 - pr(t, B.s2 + 0.1, B.s2 + 0.4))); P2.boards.duplex.set(pr(t, B.duplex - 0.3, B.duplex + 0.2) * (1 - pr(t, B.s2 + 0.1, B.s2 + 0.4)));
    P.boards.check.set(pr(t, B.s2 + 0.5, B.s2 + 1.0) * (1 - pr(t, B.s3 + 1.2, B.s3 + 1.6)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.decide - 0.2, B.s2 + 0.3) * f;
    gcard(env, da, 'ON 40×60, DECIDE FIRST', [['one easy floor', INK, pr(t, B.easy - 0.3, B.easy)], ['or a duplex with more garden', BRAND.orange, pr(t, B.duplex - 0.3, B.duplex)]], { size: 44 });
    const pa = win(env, t, B.garden, B.s2 + 0.2) * f; chip2(env, 'garden', [6, 5, 1.2], pa, '#3E7A3A'); chip2(env, 'stair light', [27, 17, 13], pa, '#B8862F'); chip2(env, 'two cars', [30.5, 7, 4.6], pa, '#2F5F92');
    const ca = win(env, t, B.s3 + 1.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['decide', 'easy', 'duplex', 'garden', 'buildable', 'parking', 'light', 'engineer', 'authority'] };
};
