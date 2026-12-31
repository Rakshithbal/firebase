// Y45 chapter 4 — Parking (S4_1–S4_4). The gate leaves swing (orange arcs), the front door and a car crowd the front strip; scooters slide in
// easily; the car rolls in and blocks the path to the door (red); S4_2 the car shifts, a teal path clears beside it, the car doors open with teal
// clearance strips + the 3D board "doors open: measure your car" (tape); S4_3 the ground storey lifts onto columns and the car rolls underneath
// (stilt view, teal bay) + 3D board "stilt parking: structure designed for it + check the local rules"; S4_4 the 3D "watch next" board for the
// small house elevation video. [VERIFY: car in the front setback — engineer; stilt design, height and built-up area — engineer / local authority].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { front: w('S4_1', 'front'), gate: w('S4_1', 'gate'), entrance: w('S4_1', 'entrance'), vehicle: w('S4_1', 'vehicle'), fight: w('S4_1', 'fight'), bike: w('S4_1', 'bike'), easily: w('S4_1', 'easily'),
    car: w('S4_1', 'car'), harder: w('S4_1', 'harder'), most: w('S4_1', 'most'), walk: w('S4_1', 'walk'), door: w('S4_1', 'door'),
    s2: tl.start('S4_2'), decide: w('S4_2', 'decide'), setback: w('S4_2', 'setback'), clear: w('S4_2', 'clear'), measure: w('S4_2', 'measure'), doors: w('S4_2', 'doors'), open: w('S4_2', 'open'),
    s3: tl.start('S4_3'), lift: w('S4_3', 'lift'), columns: w('S4_3', 'columns'), under: w('S4_3', 'underneath'), stilt: w('S4_3', 'stilt'), frees: w('S4_3', 'frees'), structure: w('S4_3', 'structure'), designed: w('S4_3', 'designed'),
    stilts: w('S4_3', 'stilts'), eng: w('S4_3', 'engineer'), auth: w('S4_3', 'authority'),
    s4: tl.start('S4_4'), elevation: w('S4_4', 'elevation') };
  const carX = (t) => 4.7 + (10.4 - 4.7) * U.easeInOut(pr(t, B.clear - 0.9, B.clear + 0.3));
  const keys = [HOLD(from + 0.6, Object.assign({}, C.gate, { s: 26, yaw: -0.35 })), HOLD(B.bike - 0.3, Object.assign({}, C.gate, { s: 26, yaw: -0.2 })),
    HOLD(B.car + 0.2, Object.assign({}, C.gate, { s: 24, yaw: 0.25, pitch: 0.85, fx: 7 })), HOLD(B.s2 - 0.3, Object.assign({}, C.gate, { s: 24, yaw: 0.35, pitch: 0.85, fx: 7 })),
    HOLD(B.s2 + 0.8, Object.assign({}, C.gate, { s: 25, yaw: -0.15, pitch: 0.75, fx: 8, fy: 6 })), HOLD(B.measure - 0.4, Object.assign({}, C.gate, { s: 25, yaw: -0.3, pitch: 0.75, fx: 8, fy: 6 })),
    HOLD(B.measure + 0.6, P.boardCam(P.boards.measure, { yaw: -0.25, tx: 1260 })), HOLD(B.s3 - 0.3, P.boardCam(P.boards.measure, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.right, { s: 19, yaw: -1.2, pitch: 1.12, fx: 10, fy: 18, fz: 4, tx: 1200, ty: 600 })), HOLD(B.frees - 0.3, Object.assign({}, C.right, { s: 19, yaw: -1.0, pitch: 1.12, fx: 10, fy: 18, fz: 4, tx: 1200, ty: 600 })),
    HOLD(B.frees + 0.6, P.boardCam(P.boards.stilt, { yaw: -0.25, tx: 1260 })), HOLD(B.s4 - 0.3, P.boardCam(P.boards.stilt, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s4 + 0.8, P.boardCam(P.boards.elevvid, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.elevvid, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.gates.swing(1, pr(t, B.gate - 0.3, B.gate + 0.5), win(env, t, B.gate, B.bike + 0.2));
    P.house.ground.doors[0].open = 0.35 + 0.5 * win(env, t, B.entrance - 0.2, B.bike);
    P.parking.scoot.set(pr(t, B.bike - 0.4, B.easily + 0.2), 15.4);
    const st = pr(t, B.lift - 0.4, B.columns + 0.4);
    P.parking.setCar(pr(t, B.car - 0.6, B.car + 0.6), t < B.s3 ? carX(t) : 10.4, 5.85 + 10.3 * U.easeInOut(pr(t, B.under - 0.6, B.under + 0.8)), pr(t, B.doors - 0.3, B.open + 0.4) * (1 - pr(t, B.s3 - 0.4, B.s3)));
    P.parking.blockPath.set(pr(t, B.walk - 0.3, B.walk + 0.3) * (1 - pr(t, B.clear - 0.7, B.clear - 0.2)), 1);
    P.parking.clearPath.set(pr(t, B.clear - 0.2, B.clear + 0.4) * (1 - pr(t, B.s3 - 0.3, B.s3 + 0.3)), 1);
    P.boards.measure.set(pr(t, B.measure - 0.1, B.measure + 0.4) * (1 - pr(t, B.s3 + 0.4, B.s3 + 0.8)));
    P.stilt.set(st, pr(t, B.columns - 0.2, B.columns + 0.4) * (1 - pr(t, B.under + 0.8, B.under + 1.4)), win(env, t, B.under - 0.2, B.s4));
    if (st > 0.01) { P.house.trees[0].set(0); P.parking.scoot.set(1, 15.4); }
    P.boards.stilt.set(pr(t, B.frees + 0.1, B.frees + 0.6) * (1 - pr(t, B.s4 + 0.3, B.s4 + 0.7)));
    P.boards.elevvid.set(pr(t, B.s4 + 0.3, B.s4 + 0.8));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking', from + 0.4);
    const fa = win(env, t, B.gate, B.bike) * f;
    chip(env, 'gate', [7.2, 3.5, 3.2], fa, BRAND.orange); chip(env, 'entrance', [3, 11, 5.6], fa * pr(t, B.entrance - 0.1, B.entrance + 0.2), LABEL); chip(env, 'vehicle', [10, 5.5, 2.4], fa * pr(t, B.vehicle - 0.1, B.vehicle + 0.2), LABEL);
    const ga = win(env, t, B.front - 0.1, B.s2 - 0.2) * f;
    gcard(env, ga, 'ON A NARROW FRONT', [['gate · entrance · vehicle', INK], ['all fight for the same space', BRAND.orange, pr(t, B.fight - 0.3, B.fight)]], { size: 42 });
    chip(env, 'a bike or two: easy', [16.4, 4, 3.6], win(env, t, B.easily - 0.3, B.car + 0.4) * f, TEAL, 24);
    chip(env, 'no room to walk past', [2.9, 6, 1.4], win(env, t, B.walk, B.clear - 0.3) * f, RED, 24);
    chip(env, 'a clear path beside the car', [2.9, 6, 1.4], win(env, t, B.clear + 0.2, B.measure) * f, TEAL, 24);
    const da = win(env, t, B.decide - 0.2, B.measure + 0.2) * f;
    gcard(env, da, 'DECIDE EARLY', [['park in the front setback?', INK], ['keep a clear path', TEAL, pr(t, B.clear - 0.3, B.clear)]], { size: 44 });
    chip(env, 'stilt parking', [10, 16, 1.8], win(env, t, B.stilt - 0.1, B.frees + 0.4) * f, BRAND.orange, 26); chip(env, 'columns', [18.8, 27, 4.5], win(env, t, B.columns, B.stilt) * f, LABEL);
    const sa = win(env, t, B.s3 + 0.4, B.stilt - 0.1) * f;
    gcard(env, sa, 'WITH A G+1', [['lift the house on columns', INK], ['park underneath', TEAL, pr(t, B.under - 0.3, B.under)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['gate', 'entrance', 'vehicle', 'bike', 'car', 'clear', 'doors', 'open', 'columns', 'stilt', 'engineer', 'authority', 'elevation'] };
};
