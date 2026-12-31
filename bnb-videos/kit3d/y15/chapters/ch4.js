// Y15 chapter 4 — Parking (S4_1–S4_5). Two scooters roll into the front strip; a dashed car footprint, then the car itself; the 3D tape-measure
// board "measure your car"; doors open to show the clearance (teal strips); S4_3 a covered bay cuts into the house corner in teal (the car footprint
// moves into it); S4_4 a sliding gate runs along the wall on its rail, then a swing gate sweeps its arcs; S4_5 "check with your local authority".
// [VERIFY: car in the front setback — engineer; covered parking inside the house / built-up area — local authority]. No sizes.
import { W, gcard, chip, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, K = P.parking;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { front: w('S4_1', 'front'), bike: w('S4_1', 'bike'), car: w('S4_1', 'car'), planning: w('S4_1', 'planning'), s2: tl.start('S4_2'), setback: w('S4_2', 'setback'), measure: w('S4_2', 'measure'),
    doors: w('S4_2', 'doors'), itself: w('S4_2', 'itself'), guess: w('S4_2', 'guess'), s3: tl.start('S4_3'), covered: w('S4_3', 'covered'), area: w('S4_3', 'area'), early: w('S4_3', 'early'),
    s4: tl.start('S4_4'), gate: w('S4_4', 'gate'), sliding: w('S4_4', 'sliding'), swing: w('S4_4', 'swing'), s5: tl.start('S4_5'), auth: w('S4_5', 'authority') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.front, { s: 22, yaw: -0.7 })), HOLD(B.car - 0.3, Object.assign({}, C.front, { s: 23, yaw: -0.55 })),
    HOLD(B.car + 0.9, Object.assign({}, C.front, { s: 25, yaw: 0.45, tx: 1180 })), HOLD(B.itself - 0.6, Object.assign({}, C.front, { s: 25, yaw: 0.4, tx: 1180 })), HOLD(B.itself + 0.6, P.boardCam(P.boards.measure, { yaw: 0.15 })), HOLD(B.doors - 0.1, P.boardCam(P.boards.measure, { yaw: 0.02 })),
    HOLD(B.doors + 1.2, Object.assign({}, C.top, { s: 24, fy: 8, yaw: 0.1, pitch: 0.62, tx: 1180 })), HOLD(B.covered - 0.6, Object.assign({}, C.top, { s: 24, fy: 8, yaw: 0.0, pitch: 0.62, tx: 1180 })),
    HOLD(B.covered + 0.7, Object.assign({}, C.left, { s: 21, fy: 15, yaw: 0.75 })), HOLD(B.s4 - 0.3, Object.assign({}, C.left, { s: 21, fy: 15, yaw: 0.6 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.gate)), HOLD(to + 0.3, Object.assign({}, C.gate, { yaw: 0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    K.scoot.set(pr(t, B.bike - 0.4, B.bike + 0.8) * (1 - pr(t, B.s4 - 0.2, B.s4 + 0.3)));
    const toBay = pr(t, B.covered - 0.2, B.covered + 1.2);
    K.carLine.set(pr(t, B.car - 0.2, B.car + 0.8), 1 - pr(t, B.s4 - 0.3, B.s4)); K.carLine.g.position.z = -11 * U.easeOut(toBay);
    const carIn = pr(t, B.setback - 0.4, B.setback + 0.9) * (1 - pr(t, B.covered - 0.6, B.covered - 0.1)); K.setCar(carIn, 6.9, pr(t, B.doors + 0.2, B.doors + 1.1));
    K.clear.forEach((c, i) => c.set(pr(t, B.doors + 0.5 + i * 0.1, B.doors + 1.1 + i * 0.1) * (1 - pr(t, B.covered - 0.6, B.covered - 0.2))));
    P.boards.measure.set(pr(t, B.itself - 0.3, B.itself + 0.2) * (1 - pr(t, B.doors + 0.6, B.doors + 1.1)));
    K.bay.set(pr(t, B.covered - 0.1, B.covered + 0.7), 1 + 0.4 * U.bump(t, B.area, 0.3) - pr(t, B.s4 - 0.3, B.s4));
    const sl = pr(t, B.sliding - 0.4, B.sliding + 0.2) * (1 - pr(t, B.swing - 0.4, B.swing - 0.1)); P.gates.slide(sl, pr(t, B.sliding + 0.3, B.sliding + 1.6), sl * pr(t, B.sliding, B.sliding + 0.8));
    P.gates.swing(pr(t, B.swing - 0.2, B.swing + 0.3), pr(t, B.swing + 0.3, B.swing + 1.3), pr(t, B.swing + 0.5, B.swing + 1.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking', from + 0.4);
    chip(env, 'a bike or two: easy', [21, 4.4, 3.4], win(env, t, B.bike + 0.2, B.car + 1.2) * f, '#5A2A12');
    const ca = win(env, t, B.car, B.s3 - 0.1) * f; gcard(env, ca, 'A CAR NEEDS REAL PLANNING', [['it depends on', INK], ['the setback · the gate · the car', '#E9DED3', pr(t, B.setback - 0.3, B.setback)]], { size: 42 });
    chip(env, 'room to open the doors', [9, 5.4, 4.6], win(env, t, B.doors + 1.2, B.covered - 0.3) * f, TEAL);
    const ba = win(env, t, B.covered, B.s4) * f; chip(env, 'covered parking bay', [7.4, 17, 7.2], ba, TEAL);
    gcard(env, ba, 'IF THE SETBACK ISN\u2019T ENOUGH', [['a covered bay uses floor area', INK], ['decide it before the rooms are fixed', BRAND.orange, pr(t, B.early - 0.5, B.early)]], { size: 40 });
    chip(env, 'sliding gate: a clear wall', [21, 1.5, 4.4], win(env, t, B.sliding, B.swing - 0.1) * f, BRAND.orange); chip(env, 'swing gate: room to open', [9.5, 6.5, 3.6], win(env, t, B.swing + 0.2, to) * f, BRAND.orange);
    gcard(env, pr(t, B.s5 - 0.2, B.s5 + 0.2) * f, 'WHAT\u2019S ALLOWED IN THE SETBACK?', [['check with your', INK], ['local authority', BRAND.orange]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['car', 'measure', 'doors', 'covered', 'gate', 'authority'] };
};
