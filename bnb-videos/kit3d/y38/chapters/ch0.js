// Y38 part 0 — OPENING (L1–L3). The broad sand plot on the lifted tile with "40 ft / 60 ft" bars; the wide single-floor house (A) builds;
// "or a duplex with a real garden": the option-B tile slides in beside it (split view) with the duplex, its lawn and sit-out (3D signs OPTION A / B);
// L2 "more ways to waste it": back on the hero tile, house A steps aside and one oversized room block flashes red, then shrinks; L3 topic card while
// house A returns; the 3D title board "40×60 · Best layout ideas" (40×60 in orange) lands in front.
import { W, gcard, chip, chip2, win, SPLIT, LABEL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, P2, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tForty = w('L1', 'forty'), tSixty = w('L1', 'sixty'), tGen = w('L1', 'generous'), tSpa = w('L1', 'spacious'), tFloor = w('L1', 'floor'), tDup = w('L1', 'duplex'), tGarden = w('L1', 'garden'),
    tMore = w('L2', 'more'), tWaste = w('L2', 'waste');
  const TOP = [['how setbacks shape the plot', w('L3', 'setbacks')], ['the single-floor option', w('L3', 'singlefloor')], ['the duplex option', w('L3', 'duplex')], ['using the open space', w('L3', 'open')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9, R0 = tGen - 0.2, SPL_OFF = L2 - 0.2;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 10.5, yaw: -0.95, pitch: 0.98 })), HOLD(tSpa - 0.3, Object.assign({}, C.hero, { s: 11, yaw: -0.7 })),
    HOLD(tDup + 0.4, Object.assign({}, SPLIT)), HOLD(SPL_OFF, Object.assign({}, SPLIT, { yaw: -0.2, tx: 1160 })),
    HOLD(L2 + 1.0, Object.assign({}, C.wide, { s: 12.2, yaw: -0.4, tx: 1120 })), HOLD(L3 + 2.5, Object.assign({}, C.wide, { s: 12.2, yaw: -0.25, tx: 1150 })),
    HOLD(TITLE + 0.3, P.boardCam(P.boards.title, { s: 38, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 39, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    // house A: builds in L1, steps aside for the oversized block in L2, returns in L3
    const kA = pr(t, R0, R0 + 2.4) * (1 - pr(t, tMore - 0.3, tMore + 0.4)) + pr(t, L3 + 0.4, L3 + 2.2) * pr(t, tMore, tMore + 0.1);
    P.houses.A.build(kA);
    P.dims.front.set(pr(t, tForty - 0.2, tForty + 0.6) * (1 - pr(t, tDup, tDup + 0.4))); P.dims.side.set(pr(t, tSixty - 0.2, tSixty + 0.9) * (1 - pr(t, tDup, tDup + 0.4)));
    P.frontGlow.forEach((z) => z.set(win(env, t, tFloor, tDup + 0.6), 1)); P.A.glowWindows(0.5 * win(env, t, tFloor, tDup + 0.6));
    const sp = pr(t, tDup - 0.3, tDup + 0.9) * (1 - pr(t, SPL_OFF, SPL_OFF + 0.9)); env.split(sp);
    P2.houses.A.build(0); P2.houses.B.build(pr(t, tDup, tGarden + 0.8)); P2.lawn.set(pr(t, tGarden - 0.2, tGarden + 0.9)); P2.sitOut.set(pr(t, tGarden, tGarden + 0.6)); P2.yardB.set(pr(t, tGarden + 0.2, tGarden + 0.9));
    P2.stairLight.set(pr(t, tGarden + 0.3, tGarden + 1.0));
    P.boards.single.set(pr(t, tSpa - 0.2, tSpa + 0.3) * (1 - pr(t, SPL_OFF, SPL_OFF + 0.4))); P2.boards.duplex.set(pr(t, tDup - 0.1, tDup + 0.4) * (1 - pr(t, SPL_OFF, SPL_OFF + 0.4)));
    P.bigRoom.set(pr(t, tMore, tMore + 0.5) * (1 - pr(t, L3 + 0.3, L3 + 0.9)), pr(t, tWaste + 0.2, tWaste + 1.2));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tForty + 0.3, tDup - 0.1); chip(env, '40 ft', [20, -1.6, -0.2], da, LABEL, 26); chip(env, '60 ft', [-1.6, 30, -0.2], da * pr(t, tSixty, tSixty + 0.3), LABEL, 26);
    chip2(env, 'garden', [6, 6, 1], win(env, t, tGarden + 0.3, SPL_OFF), '#3E7A3A', 24);
    chip(env, 'too big?', [20, 30, 8.5], win(env, t, tMore + 0.4, tWaste + 1.0), '#D93A2B', 26);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 3 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['forty', 'sixty', 'generous', 'duplex', 'garden', 'waste', 'setbacks', 'open', 'mistakes'] };
}
