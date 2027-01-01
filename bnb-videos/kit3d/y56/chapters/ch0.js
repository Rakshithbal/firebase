// Y56 part 0 — OPENING (L1–L3). The square sand plot rises on the lifted tile with "30 ft / 30 ft" bars (chip "a square plot"); L1 "most
// plots are long": a long-plot plan of three bands (front · middle · back) lands on the square, stretched long, and spills off the back of the
// tile (red); L2 "doesn't work that way": the bands lift away, the compact plan settles in — the house rises, four teal corner quarters and the
// orange centre glow, the windows glow on two sides ("light from more than one side"), the car rolls into one front corner; L3 topic card;
// the 3D title board "30×30 · Best layout ideas" (30×30 in orange) lands in front.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tThirty = w('L1', 'thirty'), tThirty2 = w('L1', 'thirty', 1), tSquare = w('L1', 'square'), tLong = w('L1', 'long'), tRoad = w('L1', 'road'), tBack = w('L1', 'back'),
    tDoesnt = w('L2', "doesn't"), tRooms = w('L2', 'rooms'), tCompact = w('L2', 'compact'), tCentre = w('L2', 'centre'), tLight = w('L2', 'light'), tCar = w('L2', 'car');
  const TOP = [['setbacks', w('L3', 'setbacks')], ['the layout', w('L3', 'layout')], ['light', w('L3', 'light')], ['parking', w('L3', 'parking')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9, R0 = tRooms - 0.3;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 13, yaw: -0.95, pitch: 0.98 })), HOLD(tSquare, Object.assign({}, C.hero, { s: 14.5, yaw: -0.7 })),
    HOLD(tLong + 0.2, Object.assign({}, C.wide, { s: 12.5, yaw: -0.5, pitch: 0.9, fy: 19, tx: 1080 })), HOLD(tBack + 0.2, Object.assign({}, C.wide, { s: 12.5, yaw: -0.35, pitch: 0.9, fy: 19, tx: 1080 })),
    HOLD(tRooms, Object.assign({}, C.hero, { s: 18, yaw: -0.6, tx: 1120 })), HOLD(tCar - 0.6, Object.assign({}, C.hero, { s: 18.5, yaw: -0.45, tx: 1150, fy: 13 })),
    HOLD(L3 + 0.6, Object.assign({}, C.hero, { s: 16, yaw: -0.4, tx: 1220 })),
    HOLD(TITLE - 0.3, Object.assign({}, C.hero, { s: 16, yaw: -0.3, tx: 1220 })), HOLD(TITLE + 0.6, P.boardCam(P.boards.title, { s: 44, yaw: -0.2, tx: 1180, ty: 500 })),
    HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 45, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.3, R0 + 0.9], rooms: [R0, R0 + 0.15, R0 + 0.3, R0 + 0.45, R0 + 0.55, R0 + 0.65, R0 + 0.8, R0 + 0.95], door: [R0 + 1.3, R0 + 1.8], window: [R0 + 1.1, R0 + 1.7], landscape: [tCentre, tCentre + 1.0] });
    P.gates.wall(pr(t, R0 + 1.0, R0 + 1.8)); P.gates.slide(pr(t, R0 + 1.2, R0 + 1.8));
    P.neighbours.set(pr(t, tSquare - 0.3, tSquare + 0.8) * 0.42, 1);
    const dimA = 1 - pr(t, tLong, tLong + 0.4); P.dims.front.set(pr(t, tThirty - 0.2, tThirty + 0.6) * dimA); P.dims.side.set(pr(t, tThirty2 - 0.2, tThirty2 + 0.7) * dimA);
    // the long-plot plan: bands stretched long, spilling off the tile; they lift away on "doesn't"
    const lift = pr(t, tDoesnt - 0.2, tDoesnt + 0.7);
    P.bands.set(pr(t, tLong - 0.2, tLong + 0.6) * (1 - lift), 1, RED, 3.4, 0.2 + 6 * U.easeInOut(lift));
    P.quarters.set(pr(t, tCompact - 0.2, tCompact + 0.7) * (1 - pr(t, L3 + 0.2, L3 + 0.8)), pr(t, tCentre - 0.3, tCentre + 0.3) * (1 - pr(t, L3 + 0.2, L3 + 0.8)));
    P.house.glowWindows(0.7 * win(env, t, tLight, L3 + 0.6));
    P.parking.setCar(pr(t, tCar - 0.7, tCar + 0.5));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tThirty + 0.3, tLong); chip(env, '30 ft', [15, -1.6, -0.2], da, LABEL, 26); chip(env, '30 ft', [-1.6, 15, -0.2], da * pr(t, tThirty2, tThirty2 + 0.3), LABEL, 26);
    chip(env, 'a square plot', [15, 15, 3], win(env, t, tSquare, tLong), BRAND.orange, 28);
    const ba = win(env, t, tRoad - 0.3, tDoesnt + 0.2);
    chip(env, 'a long-plot plan', [15, 8, 5.5], win(env, t, tLong + 0.4, tDoesnt + 0.2), RED, 26); chip(env, "doesn't fit", [15, 36, 5.5], ba * pr(t, tBack - 0.2, tBack + 0.2), RED, 26);
    chip(env, 'rooms around a compact centre', [15, 18, 8], win(env, t, tCentre - 0.2, tLight + 0.2), TEAL, 26);
    chip(env, 'light from more than one side', [28.5, 15, 7], win(env, t, tLight + 0.2, tCar - 0.2), BRAND.orange, 24);
    chip(env, 'a corner for the car', [23.75, 3, 4.5], win(env, t, tCar + 0.2, L3 + 0.6), BRAND.orange, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 1 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'square', 'long', "doesn't", 'compact', 'centre', 'light', 'corner', 'car', 'setbacks', 'layout', 'parking', 'mistakes'] };
}
