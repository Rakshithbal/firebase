// Y60 chapter 6 — Close (S6_1–S6_3). The practical home settles on the tile between its neighbours; each point lights its prop once: the services
// (sump, tank, meter, drain), the stair (orange), the utility yard, the common bath, every window, a scooter that leaves on its own; the checklist
// 3D board (services first · stair first · a utility yard · a common bath · a window in every room · bike and car apart) lands in front; then the
// framework's BNB end card. "Take these ideas to your engineer · confirm with your local authority".
import { W, gcard, chip, win, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { monday: w('S6_1', 'monday'), services: w('S6_1', 'services'), staircase: w('S6_1', 'staircase'), rooms: w('S6_1', 'rooms'),
    s2: tl.start('S6_2'), utility: w('S6_2', 'utility'), guests: w('S6_2', 'guests'), window: w('S6_2', 'window'), bike: w('S6_2', 'bike'), own: w('S6_2', 'own'),
    s3: tl.start('S6_3'), eng: w('S6_3', 'engineer'), auth: w('S6_3', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 22, yaw: -0.85 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 22, yaw: -0.5 })),
    HOLD(B.s2 + 0.9, Object.assign({}, C.hero, { s: 22, yaw: -0.35, tx: 1100 })), HOLD(B.own, Object.assign({}, C.hero, { s: 22, yaw: -0.25, tx: 1100 })),
    HOLD(B.own + 1.3, P.boardCam(P.boards.check, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.s3 + 2.2, P.boardCam(P.boards.check, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.s3 + 3.5, Object.assign({}, C.hero, { s: 19.8, yaw: -0.4, tx: 1200 })), HOLD(to, Object.assign({}, C.hero, { s: 19.8, yaw: -0.2, tx: 1200 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    P.sump.set(1, 1, 0); P.parking.setCar(1); P.tank.set(pr(t, B.services - 0.4, B.services + 0.4)); P.house.ground.doors[0].open = 0.6;
    P.stair.set(1, 'inside', BRAND.orange, U.bump(t, B.staircase + 0.3, 0.55));
    P.yard.set(1, U.bump(t, B.utility + 0.3, 0.55)); P.zCB.set(U.bump(t, B.guests + 0.3, 0.55), U.bump(t, B.guests + 0.3, 0.55));
    P.wins.all(U.bump(t, B.window + 0.3, 0.55));
    P.parking.scoot.set(1, 0, pr(t, B.bike - 0.2, B.own + 0.8) * (1 - pr(t, B.s3, B.s3 + 1.2)));
    P.frontWall.set(1, 0, win(env, t, B.bike - 0.4, B.s3 + 0.6));
    P.boards.check.set(pr(t, B.own + 0.8, B.own + 1.3) * (1 - pr(t, B.s3 + 3.0, B.s3 + 3.4)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.monday - 0.8, B.s2 + 0.3) * f;
    gcard(env, da, 'A GOOD 24×40', [['works on a busy Monday', BRAND.orange], ['services first', INK, pr(t, B.services - 0.3, B.services)], ['the stair before the rooms', INK, pr(t, B.staircase - 0.3, B.staircase)]], { size: 42 });
    chip(env, 'services', [P.SUMP_OK[0], P.SUMP_OK[1], 1.4], U.bump(t, B.services + 0.4, 0.7) * f, LABEL, 22);
    chip(env, 'utility yard', [5.5, 37.8, 2.2], U.bump(t, B.utility + 0.4, 0.7) * f, TEAL, 22);
    chip(env, 'common bath', [16.9, 20.7, 5.8], U.bump(t, B.guests + 0.4, 0.7) * f, TEAL, 22);
    const ca = win(env, t, B.s3 + 0.2, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your engineer', ['confirm with your local authority', BRAND.orange, pr(t, B.auth - 0.5, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['monday', 'services', 'staircase', 'utility', 'bathroom', 'window', 'bike', 'engineer', 'authority'] };
};
