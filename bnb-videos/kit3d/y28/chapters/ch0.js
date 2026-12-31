// Y28 part 0 — OPENING (L1–L3). The long sand plot rises on the lifted tile with "30 ft / 50 ft" bars; the family home builds in cut-away
// (courtyard sun shaft); L2 "a roomier family home" (3D sign OPTION A) → "or a home with a rental portion": the option-B tile slides in beside it
// (split view) with the sand rental unit and the orange side passage; L3 topic card; the 3D title board "30×50 · Best layout ideas" lands in front.
import { W, gcard, chip, chip2, win, buildK, SPLIT, on2, LABEL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, P, P2, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tThirty = w('L1', 'thirty'), tFifty = w('L1', 'fifty'), tDepth = w('L1', 'depth'), tChoice = w('L1', 'choice'), tFam = w('L2', 'family'), tOr = w('L2', 'or'), tRent = w('L2', 'rental'), tPays = w('L2', 'pays');
  const TOP = [['setbacks on a long plot', w('L3', 'setbacks')], ['a family layout', w('L3', 'family')], ['the rental option', w('L3', 'rental')], ['parking for everyone', w('L3', 'parking')], ['five mistakes', w('L3', 'mistakes')]];
  const TITLE = to - 2.9, R0 = tDepth - 0.3, SPL_OFF = TITLE - 1.3;
  const keys = [HOLD(0, Object.assign({}, C.hero, { s: 10, yaw: -0.95, pitch: 0.98 })), HOLD(tDepth, Object.assign({}, C.hero, { s: 11, yaw: -0.7 })),
    HOLD(tFam - 0.3, Object.assign({}, C.hero, { s: 12, yaw: -0.5, tx: 1100 })), HOLD(tOr + 0.4, Object.assign({}, SPLIT)), HOLD(L3 + 0.6, Object.assign({}, SPLIT, { yaw: -0.2, tx: 1180 })),
    HOLD(SPL_OFF - 0.2, Object.assign({}, SPLIT, { yaw: -0.15, tx: 1180 })), HOLD(TITLE + 0.3, P.boardCam(P.boards.title, { s: 40, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 41, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    P.house.buildIn(t, { slab: [0.15, 0.9], shell: [R0 - 0.4, R0 + 0.8], rooms: [R0, R0 + 0.1, R0 + 0.2, R0 + 0.35, R0 + 0.45, R0 + 0.55, R0 + 0.65, R0 + 0.75, R0 + 0.9, R0 + 1.0, R0 + 1.05, R0 + 1.1], door: [R0 + 1.4, R0 + 1.9], window: [R0 + 1.2, R0 + 1.8], landscape: [R0 + 1.4, R0 + 2.2] });
    P.gates.wall(pr(t, R0 + 1.2, R0 + 2.0)); P.gates.swing(pr(t, R0 + 1.4, R0 + 2.0));
    P.dims.front.set(pr(t, tThirty - 0.2, tThirty + 0.6) * (1 - pr(t, tFam, tFam + 0.4))); P.dims.side.set(pr(t, tFifty - 0.2, tFifty + 0.9) * (1 - pr(t, tFam, tFam + 0.4)));
    P.court.set(pr(t, tChoice - 0.3, tChoice + 0.6));
    const sp = pr(t, tOr - 0.3, tOr + 0.9) * (1 - pr(t, SPL_OFF, SPL_OFF + 0.9)); env.split(sp);
    buildK(P2.house, pr(t, tOr + 0.2, tRent + 0.6)); P2.court.set(pr(t, tRent, tRent + 0.6));
    P2.rentalUnit.set(pr(t, tRent - 0.1, tRent + 0.5)); P2.passage.set(pr(t, tPays - 0.4, tPays + 0.3)); P2.passArrow.set(pr(t, tPays - 0.2, tPays + 0.7));
    P.boards.family.set(pr(t, tFam - 0.2, tFam + 0.3) * (1 - pr(t, SPL_OFF, SPL_OFF + 0.4))); P2.boards.rental.set(pr(t, tRent - 0.2, tRent + 0.3));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const da = win(env, t, tThirty + 0.3, tFam - 0.1); chip(env, '30 ft', [15, -1.6, -0.2], da, LABEL, 26); chip(env, '50 ft', [-1.6, 25, -0.2], da * pr(t, tFifty, tFifty + 0.3), LABEL, 26);
    chip(env, 'courtyard', [14.5, 27.5, 7], win(env, t, tChoice + 0.2, tFam - 0.1), BRAND.orange, 24);
    chip2(env, 'side passage', [28.5, 14, 2], win(env, t, tPays + 0.2, L3 + 1.5), BRAND.orange, 24);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0], i) => [s, i === 2 ? BRAND.orange : INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['thirty', 'fifty', 'choice', 'family', 'rental', 'setbacks', 'parking', 'mistakes'] };
}
