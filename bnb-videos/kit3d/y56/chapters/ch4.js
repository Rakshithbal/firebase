// Y56 chapter 4 — Parking (S4_1–S4_4). The front strip glows (the car and the entrance share it), then splits into two front corners; S4_2 the
// car rolls into the front-right corner, a teal walking path runs from the left corner to the door, the sliding gate lines up with the car and
// glows teal; S4_3 the car drifts in front of the living room's main window (red marker, window dims), shifts back (teal), its doors open with
// teal clearance strips and the 3D tape board "doors open · measure your car"; S4_4 two scooters line up along the right side, one corner quarter
// turns into a covered-parking bay with the 3D board "covered parking: decide early, before the rooms are fixed".
// [VERIFY: car in the front setback beside the entrance path — engineer; covered parking inside the house and built-up area — local authority].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, CAR = P.parking.CAR;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { front: w('S4_1', 'front'), car: w('S4_1', 'car'), strip: w('S4_1', 'strip'), corners: w('S4_1', 'corners'),
    s2: tl.start('S4_2'), park: w('S4_2', 'park'), entrance: w('S4_2', 'entrance'), path: w('S4_2', 'path'), gate: w('S4_2', 'gate'), straight: w('S4_2', 'straight'),
    s3: tl.start('S4_3'), living: w('S4_3', "living"), light: w('S4_3', 'light'), view: w('S4_3', 'view'), measure: w('S4_3', 'measure'), doors: w('S4_3', 'doors'),
    s4: tl.start('S4_4'), bikes: w('S4_4', 'bikes'), covered: w('S4_4', 'covered'), quarter: w('S4_4', 'quarter'), decide: w('S4_4', 'decide'), allowed: w('S4_4', 'allowed') };
  const stripZ = P.rz(P.SR.front.map((v, k) => (k === 1 ? 0.9 : k === 3 ? 7.5 : v)), 0.3, 0.38, BRAND.orange, 0.5);
  const cornerZ = [[1.3, 0.95, 11, 7.5], [19, 0.95, 28.7, 7.5]].map((r, i) => P.rz(r, 0.31 + i * 0.004, 0.39 + i * 0.004, i ? BRAND.orange : TEAL, 0.55));
  const keys = [HOLD(from + 0.6, Object.assign({}, C.gate, { s: 22, yaw: -0.25, pitch: 1.0 })), HOLD(B.corners, Object.assign({}, C.gate, { s: 22, yaw: -0.1, pitch: 1.0 })),
    HOLD(B.s2 + 0.8, Object.assign({}, C.gate, { s: 26, yaw: -0.55, fx: 17, pitch: 0.95 })), HOLD(B.gate - 0.3, Object.assign({}, C.gate, { s: 26, yaw: -0.4, fx: 17, pitch: 0.95 })),
    HOLD(B.gate + 0.8, Object.assign({}, C.gate, { s: 30, yaw: -0.9, fx: 22, fy: 3, pitch: 0.85 })), HOLD(B.s3 - 0.2, Object.assign({}, C.gate, { s: 30, yaw: -1.0, fx: 22, fy: 3, pitch: 0.85 })),
    HOLD(B.s3 + 0.9, Object.assign({}, C.front, { s: 28, yaw: 0.35, fx: 11, fy: 5, pitch: 0.9 })), HOLD(B.measure - 0.6, Object.assign({}, C.front, { s: 28, yaw: 0.2, fx: 12, fy: 5, pitch: 0.9 })),
    HOLD(B.measure + 0.5, P.boardCam(P.boards.measure, { s: 36, yaw: -0.45, fx: 19, fy: 1, tx: 1200, ty: 560 })), HOLD(B.s4 - 0.2, P.boardCam(P.boards.measure, { s: 36, yaw: -0.6, fx: 19, fy: 1, tx: 1200, ty: 560 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.kitchen, { s: 19, yaw: -1.05, fy: 13, pitch: 0.95 })), HOLD(B.decide - 0.6, Object.assign({}, C.kitchen, { s: 19, yaw: -0.85, fy: 13, pitch: 0.95 })),
    HOLD(B.decide + 0.5, P.boardCam(P.boards.early, { yaw: -0.25, tx: 1250 })), HOLD(to + 0.3, P.boardCam(P.boards.early, { yaw: -0.38, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.core.set(0, 1, 0, 0, 0, 0, '#CFC7BA');
    stripZ.set(pr(t, B.strip - 0.4, B.strip + 0.3) * (1 - pr(t, B.corners - 0.1, B.corners + 0.4)), 1);
    cornerZ.forEach((z, i) => z.set(pr(t, B.corners - 0.2, B.corners + 0.4) * (1 - pr(t, (i ? B.park : B.entrance) + 0.4, (i ? B.park : B.entrance) + 1.0)), 1));
    // car: front-right corner → drifts in front of the living window (red) → back (teal) → doors open
    const bad = U.easeInOut(pr(t, B.s3 + 0.2, B.living + 0.2)) * (1 - U.easeInOut(pr(t, B.view - 0.6, B.view + 0.3)));
    P.parking.setCar(pr(t, B.park - 0.6, B.park + 0.6), CAR.x + (CAR.bad - CAR.x) * bad, CAR.y, pr(t, B.doors - 0.3, B.doors + 0.5) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.2)));
    P.winMark.set(win(env, t, B.living - 0.2, B.view - 0.2) + 0.8 * win(env, t, B.view + 0.1, B.measure + 0.6), bad > 0.5 ? RED : TEAL);
P.parking.walkPath.set(pr(t, B.path - 0.4, B.path + 0.4) * (1 - pr(t, B.s3, B.s3 + 0.5)), 1);
    const gx = t < B.gate - 0.5 ? 14.5 : 14.5 + (CAR.x - 14.5) * U.easeInOut(pr(t, B.gate - 0.5, B.gate + 0.5));
    P.gates.slide(1, gx, win(env, t, B.gate + 0.2, B.s3 + 0.2));
    P.parking.scoot.set(pr(t, B.bikes - 0.5, B.bikes + 0.8));
    P.parking.bay.set(pr(t, B.covered - 0.3, B.quarter + 0.3), 1);
    P.boards.measure.set(pr(t, B.measure - 0.1, B.measure + 0.4) * (1 - pr(t, B.s4 + 0.4, B.s4 + 0.9)));
    P.boards.early.set(pr(t, B.decide - 0.1, B.decide + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking', from + 0.4);
    chip(env, 'one strip: car + entrance', [15, 4.2, 1.2], win(env, t, B.strip - 0.3, B.corners + 0.2) * f, BRAND.orange, 26);
    const ca = win(env, t, B.corners + 0.2, B.s3) * f;
    chip(env, 'car corner', [23.75, 4.2, 4.2], ca, BRAND.orange, 24); chip(env, 'entrance corner', [3.4, 4.2, 1.6], ca, TEAL, 24);
    gcard(env, win(env, t, B.s2 + 0.2, B.s3 + 0.2) * f, 'THINK IN CORNERS', [['car in one front corner', INK], ['gate lined up with the car', BRAND.orange, pr(t, B.gate - 0.3, B.gate)]], { size: 44 });
    chip(env, 'blocks the living window', [8.5, 4.5, 4.4], win(env, t, B.living, B.view - 0.3) * f, RED, 24);
    chip(env, 'bikes along a side', [29.6, 13.5, 3.0], win(env, t, B.bikes + 0.2, B.covered + 0.6) * f, LABEL, 24);
    chip(env, 'covered parking: one whole quarter', [23.75, 15, 6.6], win(env, t, B.quarter - 0.4, B.decide + 0.4) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['strip', 'corners', 'corner', 'gate', 'window', 'measure', 'doors', 'bikes', 'covered', 'quarter', 'decide'] };
};
