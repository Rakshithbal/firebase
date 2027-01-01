// Y60 chapter 4 — Parking (S4_1–S4_5). The car and two scooters share the front strip; S4_2 the car parks on one side, the scooters on the other,
// a scooter rolls out through the gate while the car stays put (teal); the car doors open with teal clearance strips + 3D board "doors open ·
// measure your car"; a teal path stays clear to the front door; S4_3 a small pedestrian gate beside the big car gate swings open while the big
// gate stays shut; S4_4 the house lifts on its plinth and a ramp slides out from the road (orange) + 3D board "plan the ramp · it takes space · ask
// your engineer"; S4_5 a power point near the bikes glows + 3D board "an electric scooter? a safe power point · ask your electrician".
// [VERIFY: car + bikes in the front setback — engineer; ramp from road level to plinth — engineer; power point — electrician]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { bikes: w('S4_1', 'bikes'), car: w('S4_1', 'car'), share: w('S4_1', 'share'),
    s2: tl.start('S4_2'), park: w('S4_2', 'park'), side: w('S4_2', 'side'), bikes2: w('S4_2', 'bikes'), leave: w('S4_2', 'leave'), moving: w('S4_2', 'moving'), measure: w('S4_2', 'measure'), doors: w('S4_2', 'doors'), open: w('S4_2', 'open'), clear: w('S4_2', 'clear'), path: w('S4_2', 'path'), fdoor: w('S4_2', 'door'),
    s3: tl.start('S4_3'), small: w('S4_3', 'small'), people: w('S4_3', 'people'), big: w('S4_3', 'big'), wide: w('S4_3', 'wide'), shut: w('S4_3', 'shut'), walks: w('S4_3', 'walks'),
    s4: tl.start('S4_4'), higher: w('S4_4', 'higher'), road: w('S4_4', 'road'), ramp: w('S4_4', 'ramp'), space: w('S4_4', 'space'), eng: w('S4_4', 'engineer'),
    s5: tl.start('S4_5'), electric: w('S4_5', 'electric'), electrician: w('S4_5', 'electrician'), power: w('S4_5', 'power'), walls: w('S4_5', 'walls') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.gate, { s: 32.2, yaw: -0.35, pitch: 0.82, fy: 7 })), HOLD(B.s2 - 0.2, Object.assign({}, C.gate, { s: 32.2, yaw: -0.25, pitch: 0.82, fy: 7 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.gate, { s: 35.7, yaw: -0.1, pitch: 0.78, fy: 6 })), HOLD(B.moving + 0.3, Object.assign({}, C.gate, { s: 35.7, yaw: 0.05, pitch: 0.78, fy: 6 })),
    HOLD(B.measure + 0.2, Object.assign({}, C.gate, { s: 39.2, yaw: -0.55, pitch: 0.9, fx: 16, fy: 6 })), HOLD(B.open + 0.2, Object.assign({}, C.gate, { s: 39.2, yaw: -0.45, pitch: 0.9, fx: 16, fy: 6 })),
    HOLD(B.open + 1.4, P.boardCam(P.boards.measure, { yaw: -0.25, tx: 1240 })), HOLD(B.clear - 0.2, P.boardCam(P.boards.measure, { yaw: -0.35, tx: 1240 })),
    HOLD(B.clear + 0.9, Object.assign({}, C.gate, { s: 37.8, yaw: 0.3, pitch: 0.9, fx: 7, fy: 6 })), HOLD(B.s3 + 2.2, Object.assign({}, C.gate, { s: 37.8, yaw: 0.2, pitch: 0.9, fx: 8, fy: 5 })),
    HOLD(B.wide, Object.assign({}, C.gate, { s: 33.6, yaw: 0.05, pitch: 0.82, fx: 12, fy: 5 })), HOLD(B.s4 - 0.2, Object.assign({}, C.gate, { s: 33.6, yaw: -0.05, pitch: 0.82, fx: 12, fy: 5 })),
    HOLD(B.s4 + 0.9, { s: 30.8, yaw: -0.85, pitch: 0.62, tx: 1150, ty: 620, fx: 14, fy: 6, fz: 0.5 }), HOLD(B.space - 0.2, { s: 30.8, yaw: -0.7, pitch: 0.62, tx: 1150, ty: 620, fx: 14, fy: 6, fz: 0.5 }),
    HOLD(B.eng + 0.1, P.boardCam(P.boards.ramp, { yaw: -0.25, tx: 1240 })), HOLD(B.s5 - 0.2, P.boardCam(P.boards.ramp, { yaw: -0.38, tx: 1240 })),
    HOLD(B.s5 + 0.9, { s: 46, yaw: 0.4, pitch: 0.8, tx: 1150, ty: 600, fx: 4, fy: 8.5, fz: 1.5 }), HOLD(B.power + 1.0, { s: 46, yaw: 0.28, pitch: 0.8, tx: 1150, ty: 600, fx: 4, fy: 8.5, fz: 1.5 }),
    HOLD(B.power + 2.3, P.boardCam(P.boards.power, { yaw: -0.25, tx: 1240 })), HOLD(to + 0.3, P.boardCam(P.boards.power, { yaw: -0.38, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.sump.set(1, 1); P.house.ground.doors[0].open = 0.35 + 0.5 * win(env, t, B.clear, B.s3 + 0.4);
    P.parking.setCar(pr(t, B.car - 0.6, B.car + 0.4) * 0.6 + 0.4 * pr(t, B.park - 0.3, B.side + 0.3), undefined, undefined, pr(t, B.doors - 0.3, B.open + 0.3) * (1 - pr(t, B.s3 - 0.4, B.s3)));
    // scooters: arrive, one leaves (teal), comes back in S4_3
    const back = pr(t, B.s3 + 1.5, B.s3 + 2.4);
    P.parking.scoot.set(pr(t, B.bikes - 0.3, B.bikes + 0.6), 0, back > 0 ? 1 - back : pr(t, B.leave - 0.3, B.moving + 0.9));
    P.frontWall.set(1, pr(t, B.small - 0.2, B.people + 0.3) * (1 - pr(t, B.walks + 0.2, B.walks + 0.9)), win(env, t, B.leave - 0.5, B.moving + 1.1), win(env, t, B.small - 0.2, B.walks + 0.6));
    P.parking.walkPath.set(pr(t, B.clear - 0.2, B.path + 0.3) * (1 - pr(t, B.s4 - 0.3, B.s4 + 0.3)), 1);
    P.boards.measure.set(pr(t, B.open + 0.4, B.open + 0.9) * (1 - pr(t, B.clear + 0.3, B.clear + 0.7)));
    // plinth + ramp
    P.stair.set(1, 'inside');
    P.plinth.set(pr(t, B.higher - 0.4, B.road + 0.4) * (1 - pr(t, to - 1.2, to - 0.2)));
    P.ramp.set(pr(t, B.ramp - 0.4, B.ramp + 0.6) * (1 - pr(t, to - 1.2, to - 0.2)), win(env, t, B.ramp, B.s5));
    P.boards.ramp.set(pr(t, B.eng - 0.3, B.eng + 0.2) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.6)));
    P.power.set(1, pr(t, B.power - 0.4, B.power + 0.2));
    P.boards.power.set(pr(t, B.power + 1.7, B.power + 2.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking', from + 0.4);
    const ga = win(env, t, B.bikes - 0.2, B.s2 - 0.1) * f;
    gcard(env, ga, 'EVERY DAY', [['bikes and a car', INK], ['share the front strip', BRAND.orange, pr(t, B.share - 0.3, B.share)]], { size: 46 });
    const pa = win(env, t, B.s2 + 0.2, B.measure - 0.2) * f;
    gcard(env, pa, 'CAR ON ONE SIDE', [['bikes on the other', INK, pr(t, B.bikes2 - 0.3, B.bikes2)], ['a bike leaves, the car stays', TEAL, pr(t, B.leave - 0.3, B.leave)]], { size: 42 });
    chip(env, 'car', [P.parking.CAR[0], P.parking.CAR[1], 4.0], win(env, t, B.side - 0.2, B.leave) * f, LABEL, 24); chip(env, 'bikes', [2.8, 6, 2.8], win(env, t, B.bikes2 - 0.2, B.leave) * f, LABEL, 24);
    chip(env, 'no need to move the car', [12.6, 4.5, 3.2], win(env, t, B.moving - 0.3, B.measure) * f, TEAL, 24);
    chip(env, 'a clear path to the door', [6.6, 5.5, 1.2], win(env, t, B.path - 0.3, B.s3 + 1.0) * f, TEAL, 24);
    chip(env, 'small gate · people', [6.5, 0.6, 5.4], win(env, t, B.small, B.s4) * f, TEAL, 24); chip(env, 'big gate · the car', [17, 0.6, 5.4], win(env, t, B.big, B.s4) * f, LABEL, 24);
    chip(env, 'the wide gate stays shut', [17, 0.6, 7.2], win(env, t, B.shut - 0.2, B.s4) * f, TEAL, 22);
    chip(env, 'house higher than the road', [5, 11, 2.2], win(env, t, B.higher, B.s5) * f, LABEL, 22);
    chip(env, 'a gentle ramp takes space', [17, -1.4, 0.8], win(env, t, B.ramp + 0.2, B.eng + 0.2) * f, BRAND.orange, 24);
    chip(env, 'a power point near the bikes', [3.0, 10.4, 4.2], win(env, t, B.power, B.power + 2.0) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['bikes', 'car', 'park', 'side', 'leave', 'measure', 'doors', 'path', 'small', 'gate', 'people', 'shut', 'higher', 'ramp', 'engineer', 'electric', 'electrician', 'power'] };
};
