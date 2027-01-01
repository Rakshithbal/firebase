// Y59 chapter 4 — Parking (S4_1–S4_3). A red driveway runs down the full side of the plot to a garage block at the back, a red "lost width" slab
// and a narrowing wall eat into every room beside it; it folds away and the rooms widen back (teal flash). S4_2 a car slides into the front strip,
// its doors open with teal clearance strips + the 3D board "doors open · measure your car"; a covered bay glows teal in the front band. S4_3 a teal
// walking path runs clear from the gate to the front door + the 3D board "front setback · what is allowed there? · check with your local authority".
// [VERIFY: car in the front setback — engineer; covered bay vs built-up area and what's allowed in the setback — local authority]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { trap: w('S4_1', 'trap'), driveway: w('S4_1', 'driveway'), garage: w('S4_1', 'garage'), strip: w('S4_1', 'strip'), length: w('S4_1', 'length'), steals: w('S4_1', 'steals'), width: w('S4_1', 'width'), room: w('S4_1', 'room'),
    s2: tl.start('S4_2'), vehicles: w('S4_2', 'vehicles'), car: w('S4_2', 'car'), setback: w('S4_2', 'setback'), covered: w('S4_2', 'covered'), bay: w('S4_2', 'bay'), measure: w('S4_2', 'measure'), open: w('S4_2', 'open'),
    s3: tl.start('S4_3'), walking: w('S4_3', 'walking'), gate: w('S4_3', 'gate'), door: w('S4_3', 'door'), bonnet: w('S4_3', 'bonnet'), check: w('S4_3', 'check'), auth: w('S4_3', 'authority') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 14.6, yaw: 0.6, pitch: 0.95, tx: 1100 })), HOLD(B.driveway - 0.3, Object.assign({}, C.hero, { s: 14.6, yaw: 0.5, pitch: 0.95, tx: 1100 })),
    HOLD(B.garage + 0.6, Object.assign({}, C.hero, { s: 14.2, yaw: 0.15, pitch: 0.8, tx: 1100, fx: 18 })), HOLD(B.steals - 0.2, Object.assign({}, C.hero, { s: 14.2, yaw: 0.05, pitch: 0.8, tx: 1100, fx: 18 })),
    HOLD(B.steals + 0.8, Object.assign({}, C.top, { s: 16.5, yaw: -0.2, pitch: 0.6, fx: 18 })), HOLD(B.s2 - 0.1, Object.assign({}, C.top, { s: 16.5, yaw: -0.3, pitch: 0.6, fx: 18 })),
    HOLD(B.s2 + 0.9, Object.assign({}, C.gate, { s: 21, yaw: -0.35, pitch: 0.92, fx: 18, fy: 8 })), HOLD(B.measure - 0.5, Object.assign({}, C.gate, { s: 21, yaw: -0.5, pitch: 0.92, fx: 18, fy: 8 })),
    HOLD(B.open + 0.4, P.boardCam(P.boards.measure, { yaw: -0.25, tx: 1260 })), HOLD(B.s3 - 0.1, P.boardCam(P.boards.measure, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s3 + 0.9, Object.assign({}, C.gate, { s: 22, yaw: 0.35, pitch: 0.88, fx: 14, fy: 6 })), HOLD(B.check - 0.3, Object.assign({}, C.gate, { s: 22, yaw: 0.2, pitch: 0.88, fx: 14, fy: 6 })),
    HOLD(B.check + 0.6, P.boardCam(P.boards.setback, { yaw: -0.25, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.setback, { yaw: -0.38, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.outdoor.set(1, 1, 1);
    P.court.set(1, 1);
    // the side driveway (red) + garage + lost width → folds away; the rooms widen back (teal flash)
    P.driveway.set(pr(t, B.driveway - 0.3, B.garage + 0.3), pr(t, B.s2 - 0.6, B.s2 + 0.4));
    P.widen.set(win(env, t, B.s2 + 0.1, B.car - 0.1), 1);
    // the car at the front; doors open; a covered bay in the front band
    P.parking.sit(1);
    P.parking.setCar(pr(t, B.car - 0.6, B.car + 0.3), undefined, undefined, pr(t, B.measure, B.open + 0.3) * (1 - pr(t, B.s3 - 0.3, B.s3)));
    P.parking.bay(win(env, t, B.covered - 0.3, B.measure - 0.1));
    P.parking.walkPath.set(pr(t, B.walking - 0.3, B.walking + 0.4), 1);
    P.house.ground.doors[0].open = 0.35 + 0.5 * pr(t, B.door - 0.3, B.door + 0.3);
    P.boards.measure.set(pr(t, B.open - 0.2, B.open + 0.3) * (1 - pr(t, B.s3 + 0.3, B.s3 + 0.7)));
    P.boards.setback.set(pr(t, B.check - 0.2, B.check + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking', from + 0.4);
    gcard(env, win(env, t, B.trap - 0.3, B.length) * f, 'THE PARKING TRAP', [['a driveway down the side', RED, pr(t, B.driveway - 0.3, B.driveway)], ['to a garage at the back', INK, pr(t, B.garage - 0.3, B.garage)]], { size: 42 });
    chip(env, 'side driveway', [25.4, 4, 1.6], win(env, t, B.driveway + 0.2, B.s2) * f, RED, 24); chip(env, 'garage', [24.9, 54, 7.4], win(env, t, B.garage, B.s2) * f, RED, 24);
    chip(env, 'every room loses width', [24.1, 30, 6.4], win(env, t, B.steals - 0.1, B.s2 + 0.2) * f, RED, 24);
    chip(env, 'rooms widen back', [23, 30, 6.4], win(env, t, B.s2 + 0.3, B.car) * f, TEAL, 24);
    gcard(env, win(env, t, B.s2 - 0.1, B.measure - 0.2) * f, 'ON A 30-FOOT FRONT', [['keep the vehicles at the front', TEAL]], { size: 44 });
    chip(env, 'car in the front setback, if it fits', [23, 5.2, 5.2], win(env, t, B.car, B.covered) * f, LABEL, 22);
    chip(env, 'or a covered bay', [23, 15.8, 5.8], win(env, t, B.covered, B.measure) * f, TEAL, 24);
    const pa = win(env, t, B.walking - 0.2, B.check) * f;
    chip(env, 'clear walking path', [12.3, 5, 1.6], pa, TEAL, 24);
    gcard(env, pa, 'FROM THE GATE TO THE DOOR', [['a clear walking path', TEAL], ['nobody squeezes past the bonnet', INK, pr(t, B.bonnet - 0.5, B.bonnet)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['parking', 'trap', 'driveway', 'garage', 'steals', 'width', 'vehicles', 'front', 'car', 'covered', 'bay', 'measure', 'doors', 'walking', 'path', 'bonnet', 'authority'] };
};
