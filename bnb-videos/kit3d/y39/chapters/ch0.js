// Y39 part 0 — OPENING (L1–L3). The sand plot rises on the lifted tile; the road strip slides in along the NORTH edge ("the road runs along the
// north side"); the compass rises at the corner and its needle settles on N (the road); the door marker stands up on the north side ("front
// door will most likely face it"); the orange sun arc draws itself across the sky with the sun ball; L2 "the plan still decides" → room
// footprints pop up on the plot; L3 topic card; the 3D title board "North facing · House plan basics" lands on the road.
import { W, gcard, chip, win, blk, bare, FOOT } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, E, INK } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { road: w('L1', 'road'), north: w('L1', 'north', 1), door: w('L1', 'door'), face: w('L1', 'face'), good: w('L2', 'good'), plan: w('L2', 'plan'), feels: w('L2', 'feels'),
    l3: tl.start('L3') };
  const TOP = [['why facing matters', w('L3', 'facing')], ['the entrance', w('L3', 'entrance')], ['the living areas', w('L3', 'living')], ['the bedrooms', w('L3', 'bedrooms')], ['tips: bright and cool', w('L3', 'tips')]];
  const TITLE = to - 3.2;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 10, yaw: -0.95, pitch: 1.0 })), HOLD(B.road + 0.4, Object.assign({}, C.wide, { s: 12, yaw: -0.6 })),
    HOLD(B.north - 0.1, Object.assign({}, C.compass, { s: 19, yaw: -0.35 })), HOLD(B.face - 0.6, Object.assign({}, C.compass, { s: 19, yaw: -0.5 })),
    HOLD(B.good, Object.assign({}, C.sky, { yaw: -0.3 })), HOLD(B.l3 - 0.3, Object.assign({}, C.sky, { yaw: -0.12 })),
    HOLD(B.l3 + 1.2, Object.assign({}, C.hero, { yaw: -0.45, tx: 1120 })), HOLD(TITLE - 0.3, Object.assign({}, C.hero, { yaw: -0.3, tx: 1150 })),
    HOLD(TITLE + 0.9, E.boardCam(E.boards.title, { s: 36, yaw: -0.18, tx: 1180, ty: 520 })), HOLD(to + 0.4, E.boardCam(E.boards.title, { s: 37, yaw: -0.06, tx: 1180, ty: 520 }))];
  const FT = ['living', 'kitchen', 'dining', 'bed1', 'bed2'];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    bare(E); env.setCity(0.22 * pr(t, 0.6, 2.0));
    E.plot.set(pr(t, 0.05, 1.1)); E.plot.road(pr(t, B.road - 0.5, B.road + 0.6));
    E.compass.set(pr(t, B.north - 0.9, B.north)); E.compass.north(2.6 * (1 - U.easeOut(pr(t, B.north - 0.3, B.north + 1.6))));
    E.door.set(18, pr(t, B.door - 0.3, B.door + 0.4), win(env, t, B.door, B.good + 0.4, 0.4) * 0.9);
    E.sun.arc(pr(t, B.face - 0.4, B.good + 0.8)); E.sun.ball(U.lerp(0, 0.62, U.easeOut(pr(t, B.face - 0.4, B.plan))), pr(t, B.face - 0.4, B.face));
    FT.forEach((k, i) => blk(E, k, pr(t, B.plan - 0.2 + i * 0.12, B.plan + 0.4 + i * 0.12), FOOT, [0, 0], k === 'bed2' ? E.ROOMS.bed2.wide : null));
    E.gate.set(9, 0); E.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'road side = north', [24, -8, 0.4], win(env, t, B.road + 0.5, B.good), BRAND.orange, 26);
    chip(env, 'front door', [18, 14, 4.6], win(env, t, B.door + 0.3, B.good + 0.4), '#2F5F92', 24);
    chip(env, 'the plan decides', [15, 26, 1.4], win(env, t, B.plan + 0.4, B.l3 + 0.4), BRAND.orange, 26);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 0 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['north', 'road', 'door', 'plan', 'facing', 'entrance', 'living', 'bedrooms', 'tips'] };
}
