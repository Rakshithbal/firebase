// Y60 part 0 — OPENING (L1–L4). The sand plot rises on the lifted tile with "24 ft / 40 ft" bars between two plain grey neighbour blocks and a
// practical 2BHK builds; L3 quick morning beats: the common bath glows ("in time"), the wash area lights up in the utility yard behind the kitchen,
// a scooter rolls out past the parked car (teal), a stair block drops in and fits along the wall (orange); L4 topic card; the 3D title board
// "24×40 · Best layout ideas" lands in front. No numbers beyond the plot size.
import { W, gcard, chip, win, LABEL, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tTwenty = w('L1', 'twentyfour'), tForty = w('L1', 'forty'), tFam = w('L1', 'families'),
    tPract = w('L2', 'practical'), tHome = w('L2', 'home'), tMorning = w('L2', 'morning'),
    tBath = w('L3', 'bathroom'), tWash = w('L3', 'wash'), tBike = w('L3', 'bike'), tCar = w('L3', 'car'), tStair = w('L3', 'staircase'), tEat = w('L3', 'eat');
  const TOP = [['setbacks', w('L4', 'setbacks')], ['the layout', w('L4', 'layout')], ['light', w('L4', 'light')], ['parking', w('L4', 'parking')], ['five mistakes', w('L4', 'mistakes')]];
  const TITLE = to - 2.6, R0 = L2 - 0.6;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 14.7, yaw: -0.95, pitch: 0.98 })), HOLD(tFam, Object.assign({}, C.hero, { s: 16, yaw: -0.7 })),
    HOLD(tPract, Object.assign({}, C.hero, { s: 17.9, yaw: -0.5, tx: 1080 })), HOLD(L3 - 0.2, Object.assign({}, C.hero, { s: 18.6, yaw: -0.38, tx: 1120 })),
    HOLD(tBath - 0.2, Object.assign({}, C.top, { s: 30.8, yaw: -0.45, pitch: 0.6, fx: 13, fy: 27, tx: 1120 })), HOLD(tWash + 0.4, Object.assign({}, C.top, { s: 30.8, yaw: -0.25, pitch: 0.6, fx: 10, fy: 29, tx: 1120 })),
    HOLD(tBike + 0.2, Object.assign({}, C.front, { s: 33.6, yaw: -0.25, pitch: 0.9, fy: 7, tx: 1120 })), HOLD(tStair - 0.5, Object.assign({}, C.front, { s: 33.6, yaw: -0.4, pitch: 0.9, fy: 7, tx: 1120 })),
    HOLD(tStair + 0.7, { s: 39.2, yaw: 0.5, pitch: 0.75, tx: 1150, ty: 600, fx: 17, fy: 14, fz: 2 }), HOLD(L4 - 0.1, { s: 39.2, yaw: 0.4, pitch: 0.75, tx: 1150, ty: 600, fx: 17, fy: 14, fz: 2 }),
    HOLD(L4 + 1.2, Object.assign({}, C.hero, { s: 17.3, yaw: -0.45, tx: 1220 })), HOLD(TITLE - 0.3, Object.assign({}, C.hero, { s: 17.3, yaw: -0.3, tx: 1220 })),
    HOLD(TITLE + 0.6, P.boardCam(P.boards.title, { s: 44, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 45, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const rk = (i) => R0 + i * 0.15;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.3, R0 + 0.8], rooms: [0, 1, 2, 3, 4, 5, 6, 7].map(rk), door: [R0 + 1.4, R0 + 1.9], window: [R0 + 1.2, R0 + 1.8], landscape: [tHome, tHome + 0.8] });
    P.house.ground.doors[0].open = 0.35 + 0.4 * pr(t, tBike - 0.6, tBike);
    P.neighbours.set(0.3 + pr(t, tTwenty - 0.2, tFam) * 0.08, pr(t, tTwenty - 0.2, tFam + 0.2));
    P.dims.front.set(pr(t, tTwenty - 0.2, tTwenty + 0.6) * (1 - pr(t, tPract, tPract + 0.4))); P.dims.side.set(pr(t, tForty - 0.2, tForty + 0.9) * (1 - pr(t, tPract, tPract + 0.4)));
    P.court.set(pr(t, R0 + 0.2, R0 + 1.0)); P.yard.set(pr(t, R0 + 0.8, R0 + 1.6), win(env, t, tWash - 0.3, tBike + 0.3));
    P.meter.set(pr(t, tMorning, tMorning + 0.5)); P.drain.set(pr(t, tMorning + 0.1, tMorning + 0.6));
    // morning beats
    P.zCB.set(win(env, t, tBath - 0.2, tWash + 0.2), win(env, t, tBath - 0.2, tWash + 0.2));
    P.house.ground.doors[3].open = 0.06 + 0.7 * win(env, t, tBath - 0.2, tWash + 0.2);
    P.parking.setCar(pr(t, L3 - 0.8, L3 + 0.6)); P.parking.scoot.set(pr(t, L3 - 0.4, L3 + 0.6), 0, pr(t, tBike - 0.1, tCar + 1.4) * (1 - pr(t, L4 + 0.6, L4 + 2.2)));
    P.frontWall.set(pr(t, tHome, tHome + 0.7), 0, pr(t, tBike + 0.2, tBike + 0.8) * (1 - pr(t, tStair + 0.6, tStair + 1.2)));
    P.parking.walkPath.set(0);
    P.stair.set(pr(t, tStair - 0.1, tStair + 0.5), 'inside', BRAND.orange, win(env, t, tStair + 0.3, L4 + 0.8));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tTwenty + 0.3, tPract); chip(env, '24 ft', [12, -1.6, -0.2], da, LABEL, 26); chip(env, '40 ft', [-1.6, 20, -0.2], da * pr(t, tForty, tForty + 0.3), LABEL, 26);
    const pa = win(env, t, tPract - 0.2, L3 - 0.1);
    gcard(env, pa, 'THE GOAL', [['a practical two-bedroom home', INK], ['for a busy weekday morning', BRAND.orange, pr(t, tMorning - 0.4, tMorning)]], { size: 44 });
    chip(env, 'a bathroom free in time', [16.9, 20.7, 6.0], win(env, t, tBath + 0.1, tWash), TEAL, 24);
    chip(env, 'a place to wash', [8.9, 38.3, 4.4], win(env, t, tWash + 0.1, tBike - 0.1), TEAL, 24);
    chip(env, 'the bike leaves, the car stays', [9.5, 6, 3.2], win(env, t, tBike + 0.3, tStair - 0.2), TEAL, 24);
    chip(env, "the stair doesn't eat the house", [18.7, 15, 6.6], win(env, t, tEat - 0.2, L4 + 0.6), BRAND.orange, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 1 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['twentyfour', 'forty', 'practical', 'morning', 'bathroom', 'wash', 'bike', 'car', 'staircase', 'setbacks', 'layout', 'light', 'parking', 'mistakes'] };
}
