// Y45 part 0 — OPENING (L1–L3). The narrow sand plot rises on the lifted tile with "20 ft / 40 ft" bars, two plain grey neighbour blocks rise
// on both sides; a long box house builds and its inside goes dark (red chip "a dark tunnel"); L2 "planned well": the dark lifts, the light well
// opens with a sun shaft (teal chip), a teal breeze arrow runs front to back, a scooter rolls into the front strip; L3 topic card; the 3D title
// board "20×40 · Best layout ideas" (20×40 in orange) lands in front.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tTwenty = w('L1', 'twenty'), tForty = w('L1', 'forty'), tNeigh = w('L1', 'neighbours'), tHouse = w('L1', 'house'), tDark = w('L1', 'dark'), tTunnel = w('L1', 'tunnel'),
    tPlanned = w('L2', 'planned'), tBreathes = w('L2', 'breathes'), tLight = w('L2', 'light'), tAir = w('L2', 'air'), tVeh = w('L2', 'vehicle');
  const TOP = [['setbacks', w('L3', 'setbacks')], ['the layout', w('L3', 'layout')], ['light and air', w('L3', 'light')], ['parking', w('L3', 'parking')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9, R0 = tHouse - 0.4;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 12, yaw: -0.95, pitch: 0.98 })), HOLD(tNeigh, Object.assign({}, C.hero, { s: 13, yaw: -0.7 })),
    HOLD(tDark - 0.2, Object.assign({}, C.hero, { s: 15, yaw: -0.5, tx: 1080 })), HOLD(tPlanned + 0.3, Object.assign({}, C.mid, { s: 17, yaw: -0.6, pitch: 0.92, tx: 1150, fy: 20 })),
    HOLD(tVeh - 0.6, Object.assign({}, C.mid, { s: 17, yaw: -0.4, pitch: 0.92, tx: 1150, fy: 18 })), HOLD(L3 + 0.6, Object.assign({}, C.hero, { s: 14, yaw: -0.45, tx: 1220 })),
    HOLD(TITLE - 0.3, Object.assign({}, C.hero, { s: 14, yaw: -0.3, tx: 1220 })), HOLD(TITLE + 0.6, P.boardCam(P.boards.title, { s: 44, yaw: -0.2, tx: 1180, ty: 500 })),
    HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 45, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.3, R0 + 0.9], rooms: [R0, R0 + 0.15, R0 + 0.3, R0 + 0.45, R0 + 0.55, R0 + 0.65, R0 + 0.8, R0 + 0.95], door: [R0 + 1.3, R0 + 1.8], window: [R0 + 1.1, R0 + 1.7], landscape: [tPlanned, tPlanned + 1.0] });
    P.gates.wall(pr(t, R0 + 1.0, R0 + 1.8)); P.gates.swing(pr(t, R0 + 1.2, R0 + 1.8));
    P.neighbours.set(pr(t, tNeigh - 0.5, tNeigh + 0.8) * 0.55, pr(t, tNeigh - 0.5, tNeigh + 0.9));
    P.dims.front.set(pr(t, tTwenty - 0.2, tTwenty + 0.6) * (1 - pr(t, tDark, tDark + 0.4))); P.dims.side.set(pr(t, tForty - 0.2, tForty + 0.9) * (1 - pr(t, tDark, tDark + 0.4)));
    P.dark.set(pr(t, tDark - 0.2, tTunnel + 0.3) * (1 - pr(t, tPlanned, tPlanned + 0.8)));
    P.well.set(pr(t, tBreathes - 0.4, tLight + 0.4)); P.sources.set(0, 0, pr(t, tLight - 0.4, tLight + 0.3) * (1 - pr(t, L3, L3 + 0.5)));
    P.breeze.set(pr(t, tAir - 0.3, tAir + 1.0) * (1 - pr(t, TITLE - 0.6, TITLE)));
    P.parking.scoot.set(pr(t, tVeh - 0.6, tVeh + 0.6), 14.5);
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tTwenty + 0.3, tDark); chip(env, '20 ft', [10, -1.6, -0.2], da, LABEL, 26); chip(env, '40 ft', [-1.6, 20, -0.2], da * pr(t, tForty, tForty + 0.3), LABEL, 26);
    chip(env, 'neighbours on both sides', [21.8, 30, 6], win(env, t, tNeigh + 0.3, tDark), '#5B6676', 24);
    chip(env, 'a dark tunnel', [10, 24, 6.5], win(env, t, tTunnel - 0.2, tPlanned + 0.3), RED, 26);
    chip(env, 'light', [12.7, 24.75, 13], win(env, t, tLight, L3 - 0.2), TEAL, 26); chip(env, 'air moving through', [2.8, 39, 4.5], win(env, t, tAir + 0.3, L3 - 0.2), TEAL, 24);
    chip(env, 'a place for the vehicle', [15.5, 4.5, 3.6], win(env, t, tVeh + 0.2, L3 + 0.6), BRAND.orange, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 2 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['twenty', 'forty', 'neighbours', 'tunnel', 'breathes', 'light', 'air', 'vehicle', 'setbacks', 'parking', 'mistakes'] };
}
