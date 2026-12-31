// Y28 chapter 4 — Parking (S4_1–S4_3). Option A: the car rolls into the front strip (dashed footprint), its nose under the sit-out — the covered
// bay glows teal. Option B (split view): two scooters line up by the side passage, a red one blocks it, then shifts aside (teal); the gate arc swings
// clear. S4_3: back on A, the car doors open with teal clearance strips + the 3D board "measure your car"; card "front setback · ask your local
// authority". [VERIFY: car in the front setback on 30x50; covered parking and built-up area — local authority / engineer].
import { W, gcard, chip, chip2, win, SPLIT, on2, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, P2 } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { layout: w('S4_1', 'layout'), front: w('S4_1', 'front'), car: w('S4_1', 'car'), covered: w('S4_1', 'covered'), house: w('S4_1', 'house'),
    s2: tl.start('S4_2'), two: w('S4_2', 'two'), tenant: w('S4_2', "tenant's"), plan: w('S4_2', 'plan'), blocks: w('S4_2', 'blocks'), entry: w('S4_2', 'entry'), gate: w('S4_2', 'gate'),
    s3: tl.start('S4_3'), measure: w('S4_3', 'measure'), doors: w('S4_3', 'doors'), check: w('S4_3', 'check'), auth: w('S4_3', 'authority') };
  const B2 = (c) => on2(env, c);
  const keys = [HOLD(from + 0.8, Object.assign({}, C.front, { s: 19, yaw: -0.3, fy: 9 })), HOLD(B.covered - 0.3, Object.assign({}, C.front, { s: 19, yaw: -0.5, fy: 9 })),
    HOLD(B.covered + 0.8, Object.assign({}, C.front, { s: 22, yaw: 0.35, fx: 7, fy: 11 })), HOLD(B.s2 - 0.3, Object.assign({}, C.front, { s: 22, yaw: 0.25, fx: 7, fy: 11 })),
    HOLD(B.s2 + 1.0, Object.assign({}, SPLIT, { s: 14, yaw: -0.25, fy: 18 })), HOLD(B.plan - 0.3, Object.assign({}, SPLIT, { s: 14, yaw: -0.18, fy: 18 })),
    HOLD(B.plan + 0.8, B2(Object.assign({}, C.gate, { fx: 22, s: 22, yaw: -0.55 }))), HOLD(B.s3 - 0.3, B2(Object.assign({}, C.gate, { fx: 20, s: 22, yaw: -0.35 }))),
    HOLD(B.s3 + 0.9, Object.assign({}, C.gate, { fx: 8, fy: 6, s: 23, yaw: 0.25 })), HOLD(B.check - 0.3, Object.assign({}, C.gate, { fx: 8, fy: 6, s: 23, yaw: 0.1 })),
    HOLD(B.check + 0.7, P.boardCam(P.boards.measure, { yaw: -0.15, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.measure, { yaw: -0.3, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    env.split(pr(t, B.s2 - 0.2, B.s2 + 1.0) * (1 - pr(t, B.s3 + 0.2, B.s3 + 1.0)));
    P.parking.setCar(pr(t, B.car - 0.6, B.car + 0.6), 7.0, pr(t, B.doors - 0.3, B.doors + 0.6)); P.parking.carLine.set(pr(t, B.front - 0.2, B.front + 0.8), 1 - pr(t, B.s2, B.s2 + 0.5));
    P.gates.swing(1, pr(t, B.car - 1.0, B.car - 0.5) * (1 - pr(t, B.car + 0.8, B.car + 1.4)));
    P.parking.bay.set(pr(t, B.covered - 0.2, B.covered + 0.5), 1 - pr(t, B.s2 + 0.2, B.s2 + 0.8));
    P.parking.clear.forEach((z, i) => z.set(pr(t, B.doors + 0.1 + i * 0.15, B.doors + 0.6 + i * 0.15)));
    P2.parking.setCar(pr(t, B.two - 0.4, B.two + 0.6)); P2.passage.set(pr(t, B.s2, B.s2 + 0.6), 0.8);
    P2.parking.scoot.set(pr(t, B.tenant - 0.3, B.tenant + 0.8), pr(t, B.blocks - 0.6, B.blocks), pr(t, B.entry + 0.2, B.entry + 1.0));
    P2.gates.swing(1, pr(t, B.gate - 0.2, B.gate + 0.6), pr(t, B.gate - 0.2, B.gate + 0.3), TEAL);
    P.boards.measure.set(pr(t, B.check + 0.1, B.check + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking for everyone', from + 0.4);
    const fa = win(env, t, B.layout, B.s2) * f;
    gcard(env, fa, 'FAMILY HOME', [['a car in the front setback', INK, pr(t, B.front - 0.3, B.front)], ['or a covered bay under the house', TEAL, pr(t, B.covered - 0.3, B.covered)]], { size: 42 });
    chip(env, 'covered bay', [6.5, 14.5, 6.4], win(env, t, B.covered + 0.3, B.s2) * f, TEAL, 26);
    const ra = win(env, t, B.s2, B.s3) * f;
    gcard(env, ra, 'WITH A RENTAL', [['parking for two households', INK, pr(t, B.two - 0.3, B.two)], ['keep the tenant\u2019s entry clear', INK, pr(t, B.blocks - 0.3, B.blocks)], ['and your gate', BRAND.orange, pr(t, B.gate - 0.3, B.gate)]], { size: 42 });
    chip2(env, 'blocks the passage', [28.5, 5.4, 3.2], win(env, t, B.blocks, B.entry + 0.3) * f, '#D93A2B'); chip2(env, 'entry clear', [28.5, 9, 2.6], win(env, t, B.entry + 0.8, B.s3) * f, TEAL);
    chip(env, 'doors open', [6.5, 4, 4.6], win(env, t, B.doors + 0.3, B.check) * f, TEAL);
    const ca = win(env, t, B.check - 0.2, to) * f;
    gcard(env, ca, 'FRONT SETBACK', ['what\u2019s allowed there?', ['[check with your local authority]', BRAND.orange, pr(t, B.auth - 0.4, B.auth)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['parking', 'covered', 'households', 'blocks', 'gate', 'measure', 'authority'] };
};
