// Y15 part 0 — OPENING (L1–L3). The sand plot rises on the lifted tile with "30 ft / 40 ft" dimension bars; the single-floor house builds in
// cut-away; L2: a dashed "future floor" ghost fades in above and out again; L3: topic card (setbacks · layout · future floor · parking · mistakes);
// the 3D title board "30×40 · Best layout ideas" lands on the front of the tile.
import { W, gcard, chip, win } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, house, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tThirty = w('L1', 'thirty'), tComf = w('L1', 'comfortable'), tSecond = w('L2', 'second'), tBuilt = w('L2', 'built');
  const TOP = [['setbacks', w('L3', 'setbacks')], ['a single-floor layout', w('L3', 'singlefloor')], ['a future floor', w('L3', 'future')], ['parking', w('L3', 'parking')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9;
  const R0 = tThirty + 1.2;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 11.5, yaw: -0.95, pitch: 0.98 })), HOLD(tComf - 0.4, Object.assign({}, C.hero, { s: 13, yaw: -0.7 })),
    HOLD(L2 + 0.2, Object.assign({}, C.ghost)), HOLD(L3 - 0.2, Object.assign({}, C.ghost, { yaw: -0.45 })), HOLD(L3 + 1.2, Object.assign({}, C.wide, { s: 14.5, yaw: -0.35, tx: 1180 })),
    HOLD(TITLE - 1.2, Object.assign({}, C.wide, { s: 14.5, yaw: -0.3, tx: 1180 })), HOLD(TITLE + 0.3, P.boardCam(P.boards.title, { s: 40, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 41, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.4, R0 + 0.8], rooms: [R0, R0 + 0.15, R0 + 0.45, R0 + 0.6, R0 + 0.9, R0 + 1.0, R0 + 1.1, R0 + 1.2], door: [R0 + 1.4, R0 + 1.9], window: [R0 + 1.2, R0 + 1.8], landscape: [R0 + 1.4, R0 + 2.2] });
    P.gates.wall(pr(t, R0 + 1.2, R0 + 2.0));
    P.dims.front.set(pr(t, tThirty - 0.2, tThirty + 0.6) * (1 - pr(t, L2, L2 + 0.4))); P.dims.side.set(pr(t, tThirty + 0.2, tThirty + 1.0) * (1 - pr(t, L2, L2 + 0.4)));
    P.ghost.set(pr(t, tSecond - 0.3, tSecond + 0.6), 1 - pr(t, tBuilt + 0.6, tBuilt + 1.4));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tThirty + 0.3, L2 + 0.2); chip(env, '30 ft', [15, -1.6, -0.2], da, '#5A2A12', 26); chip(env, '40 ft', [-1.6, 20, -0.2], da * pr(t, tThirty + 0.5, tThirty + 0.8), '#5A2A12', 26);
    const ga = win(env, t, tSecond, tBuilt + 1.2); chip(env, 'future floor', [15, 23.5, 13.4], ga, BRAND.orange, 26);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 2 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'forty', 'second', 'setbacks', 'parking', 'mistakes'] };
}
