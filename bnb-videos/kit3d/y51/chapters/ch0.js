// Y51 part 0 — OPENING (L1–L4). The narrow sand plot rises on the lifted tile with "25 ft / 40 ft" bars between two plain grey neighbour blocks;
// L2 a closed box house builds, full of small dark rooms (red floor glows, "one more room"); at "open" the inside walls lift away; L3 a teal
// sightline runs from the front door to a glowing back window ("see through"), the courtyard notch opens with a sun shaft ("light in the middle")
// and a low wall with a grille rises in front ("an open front"); L4 topic card; the 3D title board "25×40 · Best layout ideas" lands in front.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tTwenty = w('L1', 'twentyfive'), tForty = w('L1', 'forty'), tWider = w('L1', 'wider'),
    tExtra = w('L2', 'extra'), tRoom = w('L2', 'room'), tOpen = w('L2', 'open'),
    tSee = w('L3', 'see'), tLight = w('L3', 'light'), tMiddle = w('L3', 'middle'), tFront = w('L3', 'front');
  const TOP = [['setbacks', w('L4', 'setbacks')], ['the layout', w('L4', 'layout')], ['light', w('L4', 'light')], ['parking', w('L4', 'parking')], ['five mistakes', w('L4', 'mistakes')]];
  const TITLE = to - 2.6, R0 = L2 - 0.2;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 14.7, yaw: -0.95, pitch: 0.98 })), HOLD(tWider, Object.assign({}, C.hero, { s: 16, yaw: -0.7 })),
    HOLD(tRoom - 0.2, Object.assign({}, C.hero, { s: 17.9, yaw: -0.5, tx: 1080 })), HOLD(tOpen + 0.6, Object.assign({}, C.hero, { s: 18.6, yaw: -0.38, tx: 1120 })),
    HOLD(tSee + 0.3, Object.assign({}, C.mid, { s: 20.5, yaw: -0.3, pitch: 0.9, tx: 1150, fy: 20 })), HOLD(tFront - 0.5, Object.assign({}, C.mid, { s: 20.5, yaw: -0.5, pitch: 0.9, tx: 1150, fy: 18 })),
    HOLD(L4 + 0.5, Object.assign({}, C.hero, { s: 17.3, yaw: -0.45, tx: 1220 })), HOLD(TITLE - 0.3, Object.assign({}, C.hero, { s: 17.3, yaw: -0.3, tx: 1220 })),
    HOLD(TITLE + 0.6, P.boardCam(P.boards.title, { s: 44, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 45, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const rk = (i) => R0 + i * 0.13;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.3, R0 + 0.8], rooms: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(rk), door: [R0 + 1.3, R0 + 1.8], window: [R0 + 1.1, R0 + 1.7], landscape: [tMiddle, tMiddle + 0.8] });
    P.house.ground.doors[0].open = 0.35 + 0.55 * pr(t, tSee - 0.6, tSee);
    P.outdoor.set(0, 0, 0);
    P.neighbours.set(0.3 + pr(t, tTwenty - 0.2, tWider) * 0.08, pr(t, tTwenty - 0.2, tWider + 0.2));
    P.dims.front.set(pr(t, tTwenty - 0.2, tTwenty + 0.6) * (1 - pr(t, tExtra, tExtra + 0.4))); P.dims.side.set(pr(t, tForty - 0.2, tForty + 0.9) * (1 - pr(t, tExtra, tExtra + 0.4)));
    // the closed box: inside walls stand with the shell, the rooms go dark + red, then the walls lift away at "open"
    const shut = pr(t, R0 + 0.4, R0 + 1.2) * (1 - pr(t, tOpen - 0.1, tOpen + 0.9));
    P.inner.set(shut); P.counter.set(pr(t, tOpen + 0.3, tOpen + 0.9));
    P.dark.set(pr(t, tRoom - 0.6, tRoom) * (1 - pr(t, tOpen - 0.2, tOpen + 0.6)), win(env, t, tRoom - 0.4, tOpen + 0.2));
    P.sight.set(pr(t, tSee - 0.2, tSee + 1.2) * (1 - pr(t, TITLE - 0.6, TITLE)), 0, pr(t, tSee + 0.6, tSee + 1.3) * (1 - pr(t, TITLE - 0.6, TITLE)));
    P.courtFill.set(pr(t, R0 + 0.2, R0 + 0.9) * (1 - pr(t, tLight - 0.4, tMiddle + 0.2))); P.fan.set(pr(t, R0 + 0.6, R0 + 1.1)); P.court.set(pr(t, tMiddle - 0.3, tMiddle + 0.5));
    P.frontWall.set(0, pr(t, tFront - 0.4, tFront + 0.5));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tTwenty + 0.3, tExtra); chip(env, '25 ft', [12.5, -1.6, -0.2], da, LABEL, 26); chip(env, '40 ft', [-1.6, 20, -0.2], da * pr(t, tForty, tForty + 0.3), LABEL, 26);
    chip(env, 'small dark rooms', [12.5, 20, 6.6], win(env, t, tRoom - 0.2, tOpen + 0.2), RED, 26);
    chip(env, 'see through', [12.1, 30, 4.6], win(env, t, tSee + 0.3, L4 - 0.2), TEAL, 26);
    chip(env, 'light in the middle', [21.6, 21, 11], win(env, t, tMiddle, L4 - 0.2), BRAND.orange, 24);
    chip(env, 'an open front', [17, 0.6, 5.4], win(env, t, tFront + 0.2, L4 + 0.5), TEAL, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 1 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['twentyfive', 'forty', 'narrow', 'room', 'open', 'see', 'through', 'light', 'middle', 'front', 'setbacks', 'layout', 'parking', 'mistakes'] };
}
