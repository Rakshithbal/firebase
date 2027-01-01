// Y58 part 0 — OPENING (L1–L3). The square sand plot on the lifted tile with "40 ft / 40 ft" bars; L2 the single-floor courtyard house builds,
// the roof drops on with its hole over the courtyard, a sun shaft falls into it, the side garden grows ("green in view"); L3 topic card while two cars
// roll into the front strip; the 3D title board "40×40 · Best layout ideas" (40×40 in orange) lands in front.
import { W, gcard, chip, win, LABEL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const B = { forty: w('L1', 'forty'), forty2: w('L1', 'forty', 1), square: w('L1', 'square'), wide: w('L1', 'wide'), deep: w('L1', 'deep'),
    narrow: w('L2', 'narrow'), wrap: w('L2', 'wrap'), open: w('L2', 'open'), floor: w('L2', 'floor'), green: w('L2', 'green'), parking: w('L3', 'parking') };
  const TOP = [['setbacks on a square plot', w('L3', 'setbacks')], ['the layout', w('L3', 'layout')], ['open space', w('L3', 'open')], ['parking for two', w('L3', 'parking')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 12.5, yaw: -0.95, pitch: 0.98 })), HOLD(B.wide - 0.3, Object.assign({}, C.top, { s: 14.8, yaw: -0.45 })),
    HOLD(B.wrap + 0.2, Object.assign({}, C.hero, { s: 13.9, yaw: -0.7 })), HOLD(B.floor + 0.2, Object.assign({}, C.court, { s: 21, yaw: -0.55, pitch: 0.98, fx: 18, fy: 24 })),
    HOLD(L3 - 0.2, Object.assign({}, C.court, { s: 21, yaw: -0.75, pitch: 0.98, fx: 20, fy: 24 })), HOLD(L3 + 1.4, Object.assign({}, C.wide, { s: 14.5, yaw: -0.3, tx: 1160 })),
    HOLD(TITLE - 0.3, Object.assign({}, C.wide, { s: 14.5, yaw: -0.15, tx: 1160 })),
    HOLD(TITLE + 0.5, P.boardCam(P.boards.title, { s: 36, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 37, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const kA = pr(t, B.wrap - 0.4, B.wrap + 2.0); P.houses.A.build(kA);
    P.dims.front.set(pr(t, B.forty - 0.2, B.forty + 0.6) * (1 - pr(t, B.wrap - 0.4, B.wrap))); P.dims.side.set(pr(t, B.forty2 - 0.2, B.forty2 + 0.8) * (1 - pr(t, B.wrap - 0.4, B.wrap)));
    P.roof.set(pr(t, B.open, B.open + 0.8));
    P.court.sun(pr(t, B.floor - 0.2, B.floor + 0.6));
    P.sideGarden.set(pr(t, B.green - 0.3, B.green + 0.6));
    P.parking.setCars(pr(t, B.parking - 0.8, B.parking + 0.8));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, B.forty + 0.3, B.wrap - 0.2); chip(env, '40 ft', [20, -1.6, -0.2], da, LABEL, 26); chip(env, '40 ft', [-1.6, 20, -0.2], da * pr(t, B.forty2, B.forty2 + 0.3), LABEL, 26);
    chip(env, 'square', [20, 20, 0.6], win(env, t, B.square, B.wrap - 0.3), BRAND.orange, 26);
    chip(env, 'open to the sky', [16, 25, 7.2], win(env, t, B.floor + 0.2, L3 + 0.3), '#B8862F', 24);
    chip(env, 'green in view', [34, 26, 1.5], win(env, t, B.green + 0.3, L3 + 0.6), '#3E7A3A', 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, TITLE - 0.3, TITLE + 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 2 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['forty', 'square', 'wrap', 'open', 'green', 'setbacks', 'layout', 'parking', 'mistakes'] };
}
