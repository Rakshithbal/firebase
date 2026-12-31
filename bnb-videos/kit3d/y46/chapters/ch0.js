// Y46 part 0 — OPENING (L1–L3). The sand plot rises on the lifted tile; the road strip slides in along the EAST edge; the compass rises at the
// corner and settles with E on the road; the door marker stands up on the east front ("your front door will usually face the sunrise"); a low
// gold sun lifts over the road and long golden shafts reach across the plot ("greets the morning sun"). L2 "the back of the house faces west" →
// the camera swings to the back and the west strip glows hot ("afternoon heat"). L3 topic card; the 3D title board "East facing · House plan
// basics" lands on the road.
import { W, gcard, chip, win, blk, bare, FOOT, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, E, INK } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { greets: w('L1', 'greets'), morning: w('L1', 'morning'), road: w('L1', 'road'), east: w('L1', 'east'), door: w('L1', 'door'), sunrise: w('L1', 'sunrise'),
    l2: tl.start('L2'), bright: w('L2', 'bright'), back: w('L2', 'back'), west: w('L2', 'west'), heat: w('L2', 'heat'), lands: w('L2', 'lands'), l3: tl.start('L3') };
  const TOP = [['why facing matters', w('L3', 'facing')], ['the entrance', w('L3', 'entrance')], ['the living areas', w('L3', 'living')], ['the bedrooms', w('L3', 'bedrooms')], ['a few tips', w('L3', 'tips')]];
  const TITLE = to - 3.2;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 10, yaw: -0.95, pitch: 1.0 })), HOLD(B.road - 0.2, Object.assign({}, C.wide, { s: 12, yaw: -0.6 })),
    HOLD(B.east + 0.4, Object.assign({}, C.compass, { s: 19, yaw: -0.35 })), HOLD(B.door - 0.2, Object.assign({}, C.compass, { s: 19, yaw: -0.5 })),
    HOLD(B.sunrise + 0.2, Object.assign({}, C.sky, { yaw: -0.35, s: 12, fy: 14, fz: 6, pitch: 1.0 })), HOLD(B.l2 + 0.6, Object.assign({}, C.sky, { yaw: -0.2, s: 12, fy: 14, fz: 6, pitch: 1.0 })),
    HOLD(B.back + 0.6, Object.assign({}, C.north, { s: 16, pitch: 1.05, fx: 17, fy: 28, yaw: -1.45 })), HOLD(B.l3 - 0.2, Object.assign({}, C.north, { s: 16, pitch: 1.05, fx: 17, fy: 28, yaw: -1.3 })),
    HOLD(B.l3 + 1.4, Object.assign({}, C.hero, { yaw: -0.45, tx: 1120 })), HOLD(TITLE - 0.3, Object.assign({}, C.hero, { yaw: -0.3, tx: 1150 })),
    HOLD(TITLE + 0.9, E.boardCam(E.boards.title, { s: 36, yaw: -0.18, tx: 1180, ty: 520 })), HOLD(to + 0.4, E.boardCam(E.boards.title, { s: 37, yaw: -0.06, tx: 1180, ty: 520 }))];
  const FT = ['living', 'prayer', 'kitchen', 'dining', 'bed1', 'bed2', 'stair', 'toilet', 'store'];
  const RAYS = [[4, 34, 0.3], [9.5, 37, 0.3], [15, 38, 0.3], [20.5, 37, 0.3], [26, 34, 0.3]];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    bare(E); env.setCity(0.22 * pr(t, 0.6, 2.0));
    E.plot.set(pr(t, 0.05, 1.1)); E.plot.road(pr(t, B.road - 0.5, B.road + 0.6));
    E.compass.set(pr(t, B.east - 0.6, B.east + 0.3)); E.compass.north(2.6 * (1 - U.easeOut(pr(t, B.east, B.east + 1.8))));
    // footprints first (so the door has a wall to sit on), then the door marker on the east front
    FT.forEach((k, i) => blk(E, k, pr(t, B.door - 0.9 + i * 0.06, B.door - 0.3 + i * 0.06), FOOT));
    blk(E, 'living', pr(t, B.door - 0.6, B.door + 0.2));
    E.door.set(12.5, pr(t, B.door - 0.1, B.door + 0.5), win(env, t, B.door + 0.2, B.l2 + 0.6, 0.4) * 0.9);
    // the low morning sun over the road + long golden shafts across the plot
    const sa = pr(t, B.greets - 0.4, B.morning + 0.3) * (1 - pr(t, B.back - 0.2, B.back + 0.6));
    const su = U.lerp(0.0, 0.1, U.easeOut(pr(t, B.greets - 0.4, B.sunrise + 1.2)));
    env.sunTo(su, 0.7 * sa);
    E.tints.east.set(0.45 * win(env, t, B.sunrise - 0.2, B.back, 0.6));
    // the back = west: the west strip glows hot
    const hw = win(env, t, B.west - 0.2, B.l3 + 1.2, 0.6); E.tints.west.set(0.6 * hw);
    E.sun.ball(U.lerp(su, 0.88, pr(t, B.back, B.heat)), Math.max(sa, hw), pr(t, B.back, B.heat));
    if (hw > 0.01) env.sunTo(U.lerp(su, 0.88, pr(t, B.back, B.heat)), 0.7 * hw);
    if (hw < 0.01) E.rays.set(sa * pr(t, B.sunrise - 0.4, B.sunrise + 0.4), su, RAYS, E.GOLD, pr(t, B.sunrise - 0.4, B.bright + 0.4));
    else E.rays.set(hw * pr(t, B.heat - 0.3, B.heat + 0.3), 0.88, [[6, 30, 0.3], [12, 30, 0.3], [18, 30, 0.3], [24, 30, 0.3]], E.HOT, pr(t, B.heat - 0.3, B.lands + 0.3));
    E.gate.set(23.5, 0); E.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'road side = east', [10, -8, 0.4], win(env, t, B.road + 0.5, B.sunrise + 0.4), BRAND.orange, 26);
    chip(env, 'front door', [12.5, 10, 4.8], win(env, t, B.door + 0.3, B.l2 + 0.4), '#2F5F92', 24);
    chip(env, 'morning sun', E.sun.at(0.1).map((v, i) => v + [0, 0, 2.6][i]), win(env, t, B.sunrise + 0.2, B.back), BRAND.orange, 26);
    chip(env, 'afternoon heat', [15, 37, 1.2], win(env, t, B.heat - 0.1, B.l3 + 1.0), RED, 26);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 0 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['east', 'road', 'door', 'sunrise', 'west', 'heat', 'facing', 'entrance', 'living', 'bedrooms', 'tips'] };
}
