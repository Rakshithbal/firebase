// Y59 part 0 — OPENING (L1–L4). The long sand plot rises on the lifted tile with "30 ft / 60 ft" bars between two plain grey neighbour blocks;
// L2 a long box house builds with a red corridor down one side and a dark inside ("a dark tunnel"); L3 the corridor sinks, the house splits into
// three glowing bands (front · middle · back), the courtyard opens with a sun shaft in the middle and the rear garden greens up (teal);
// L4 topic card; the 3D title board "30×60 · Best layout ideas" lands in front (30×60 in orange).
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tThirty = w('L1', 'thirty'), tSixty = w('L1', 'sixty'), tDeep = w('L1', 'deep'),
    tTunnel = w('L2', 'tunnel'), tCorr = w('L2', 'corridor'),
    tZoning = w('L3', 'zoning'), tFront = w('L3', 'front'), tMiddle = w('L3', 'middle'), tBack = w('L3', 'back');
  const TOP = [['setbacks', w('L4', 'setbacks')], ['the layout', w('L4', 'layout')], ['light', w('L4', 'light')], ['parking', w('L4', 'parking')], ['five mistakes', w('L4', 'mistakes')]];
  const TITLE = to - 2.6, R0 = L2 - 0.3;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 12.8, yaw: -0.95, pitch: 0.98 })), HOLD(tDeep, Object.assign({}, C.hero, { s: 13.6, yaw: -0.7 })),
    HOLD(tTunnel - 0.3, Object.assign({}, C.top, { s: 16, yaw: 0.35, pitch: 0.62, tx: 1060 })), HOLD(tCorr + 0.8, Object.assign({}, C.top, { s: 16.5, yaw: 0.5, pitch: 0.62, tx: 1080 })),
    HOLD(tZoning + 0.3, Object.assign({}, C.wide, { s: 15.2, yaw: -0.75, pitch: 0.9, tx: 1120 })), HOLD(tBack + 0.2, Object.assign({}, C.wide, { s: 15.2, yaw: -0.6, pitch: 0.9, tx: 1120 })),
    HOLD(L4 + 0.5, Object.assign({}, C.hero, { s: 14.6, yaw: -0.45, tx: 1220 })), HOLD(TITLE - 0.3, Object.assign({}, C.hero, { s: 14.6, yaw: -0.3, tx: 1220 })),
    HOLD(TITLE + 0.6, P.boardCam(P.boards.title, { s: 42, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 43, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const rk = (i) => R0 + i * 0.1;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.3, R0 + 0.8], rooms: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(rk), door: [R0 + 1.3, R0 + 1.8], window: [R0 + 1.1, R0 + 1.7], landscape: [tBack, tBack + 0.8] });
    P.neighbours.set(0.3 + pr(t, tThirty - 0.2, tDeep) * 0.08, pr(t, tThirty - 0.2, tDeep + 0.2));
    P.dims.front.set(pr(t, tThirty - 0.2, tThirty + 0.6) * (1 - pr(t, L2 - 0.2, L2 + 0.3))); P.dims.side.set(pr(t, tSixty - 0.2, tSixty + 1.0) * (1 - pr(t, L2 - 0.2, L2 + 0.3)));
    // the tunnel: a long corridor down one side + a dark inside; it goes at "zoning"
    const tun = pr(t, R0 + 0.5, R0 + 1.3) * (1 - pr(t, tZoning - 0.3, tZoning + 0.6));
    P.corridor.set(pr(t, R0 + 0.5, R0 + 1.3), pr(t, tZoning - 0.3, tZoning + 0.6), pr(t, tCorr - 0.3, tCorr + 0.9));
    P.dark.set(pr(t, tTunnel - 0.6, tTunnel) * tun);
    P.courtFill.set(pr(t, R0 + 0.2, R0 + 0.9) * (1 - pr(t, tMiddle - 0.4, tMiddle + 0.2)));
    P.court.set(pr(t, tMiddle - 0.2, tMiddle + 0.6) * (1 - pr(t, TITLE - 0.6, TITLE)), 0);
    const bo = 1 - pr(t, L4 + 0.2, L4 + 0.8);
    P.bands.set(pr(t, tFront - 0.3, tFront + 0.3) * bo, pr(t, tMiddle - 0.3, tMiddle + 0.3) * bo, pr(t, tBack - 0.3, tBack + 0.3) * bo, 0.9);
    const g = pr(t, tBack - 0.1, tBack + 0.7); P.outdoor.set(0, pr(t, R0 + 1.2, R0 + 1.8), g);
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
    P.stair.set(pr(t, rk(5), rk(5) + 0.6));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tThirty + 0.3, L2); chip(env, '30 ft', [15, -1.8, -0.2], da, LABEL, 26); chip(env, '60 ft', [-1.8, 30, -0.2], da * pr(t, tSixty, tSixty + 0.3), LABEL, 26);
    chip(env, 'a dark tunnel', [15, 30, 7], win(env, t, tTunnel - 0.1, tZoning), RED, 26);
    chip(env, 'a corridor down one side', [4.9, 17, 6.2], win(env, t, tCorr, tZoning), RED, 24);
    const ba = win(env, t, tFront - 0.1, L4 + 0.5);
    chip(env, 'front', [15, 16, 3], ba, BRAND.orange, 26); chip(env, 'middle', [15, 28.5, 3], ba * pr(t, tMiddle - 0.1, tMiddle + 0.2), BRAND.orange, 26);
    chip(env, 'back', [15, 41.5, 3], ba * pr(t, tBack - 0.1, tBack + 0.2), BRAND.orange, 26);
    chip(env, 'a rear garden', [15, 55, 2.4], win(env, t, tBack + 0.5, L4 + 0.5), TEAL, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 1 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'sixty', 'long', 'deep', 'tunnel', 'corridor', 'zoning', 'front', 'middle', 'back', 'setbacks', 'layout', 'parking', 'mistakes'] };
}
