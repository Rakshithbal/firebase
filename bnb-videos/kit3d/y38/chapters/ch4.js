// Y38 chapter 4 — Open space (S4_1–S4_4), hero tile with house B. S4_1 the house steps aside and an oversized room block flashes red, then shrinks
// to a sensible room; the freed space turns into teal pieces (a skylight, a storage wall, a sit-out). S4_2 the house returns and the open ground gets
// jobs: lawn + sit-out in front, a back utility yard with a drying line, a tree with a dashed clearance ring. S4_3 two cars + two scooters slide into
// the front strip, car doors open with teal clearance strips, the 3D board "doors open · measure your cars", the gate swings over the drive, clear of
// the lawn. S4_4 rain on the roof and yard, teal arrows into a soak pit. [VERIFY: tree distance, two cars in the front, rainwater rules — engineer /
// local authority]. No distances or sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { leftover: w('S4_1', 'leftover'), bigger: w('S4_1', 'bigger'), cost: w('S4_1', 'cost'), clean: w('S4_1', 'clean'), put: w('S4_1', 'put'), light: w('S4_1', 'light', 1), storage: w('S4_1', 'storage'), open: w('S4_1', 'open'),
    s2: tl.start('S4_2'), jobs: w('S4_2', 'jobs'), garden: w('S4_2', 'garden'), sit: w('S4_2', 'sitout'), utility: w('S4_2', 'utility'), drying: w('S4_2', 'drying'), trees: w('S4_2', 'trees'), clear: w('S4_2', 'clear'), roots: w('S4_2', 'roots'), eng: w('S4_2', 'engineer'),
    s3: tl.start('S4_3'), parking: w('S4_3', 'parking'), cars: w('S4_3', 'cars'), bikes: w('S4_3', 'bikes'), measure: w('S4_3', 'measure'), doors: w('S4_3', 'doors'), garden3: w('S4_3', 'garden'), drive: w('S4_3', 'driveway'),
    s4: tl.start('S4_4'), rain: w('S4_4', 'rainwater'), roof: w('S4_4', 'roof'), soak: w('S4_4', 'soak'), stored: w('S4_4', 'stored'), rules: w('S4_4', 'rules') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 11.2, yaw: -0.5 })), HOLD(B.bigger - 0.4, Object.assign({}, C.hero, { s: 11.5, yaw: -0.65 })),
    HOLD(B.bigger + 0.8, Object.assign({}, C.wide, { s: 13.5, fy: 30, yaw: -0.4, tx: 1180 })), HOLD(B.s2 - 0.3, Object.assign({}, C.wide, { s: 13.5, fy: 30, yaw: -0.6, tx: 1180 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.front, { s: 15, fy: 10, yaw: 0.3 })), HOLD(B.utility - 0.4, Object.assign({}, C.front, { s: 15, fy: 10, yaw: 0.15 })),
    HOLD(B.utility + 0.8, Object.assign({}, C.back, { s: 17, fx: 14, fy: 50, yaw: 0.25, pitch: 0.78 })), HOLD(B.s3 - 0.3, Object.assign({}, C.back, { s: 17, fx: 14, fy: 50, yaw: 0.05, pitch: 0.78 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.gate, { s: 17, fx: 24, yaw: -0.35 })), HOLD(B.measure - 0.2, Object.assign({}, C.gate, { s: 17, fx: 24, yaw: -0.2 })),
    HOLD(B.measure + 0.9, P.boardCam(P.boards.measure, { yaw: -0.15, tx: 1260 })), HOLD(B.garden3 - 0.2, P.boardCam(P.boards.measure, { yaw: -0.25, tx: 1260 })),
    HOLD(B.garden3 + 0.8, Object.assign({}, C.gate, { s: 16, fx: 22, yaw: 0.25, pitch: 0.9 })), HOLD(B.s4 - 0.1, Object.assign({}, C.gate, { s: 16, fx: 22, yaw: 0.1, pitch: 0.9 })),
    HOLD(B.s4 + 1.1, Object.assign({}, C.wide, { s: 12.6, fy: 36, yaw: -0.75, pitch: 0.88, tx: 1180 })), HOLD(to + 0.3, Object.assign({}, C.wide, { s: 12.6, fy: 36, yaw: -0.5, pitch: 0.88, tx: 1180 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.houses.A.build(0);
    const kB = 1 - pr(t, B.bigger - 0.6, B.bigger) + pr(t, B.s2 - 0.5, B.s2 + 0.6); P.houses.B.build(Math.min(1, kB));
    P.bigRoom.set(pr(t, B.bigger - 0.2, B.bigger + 0.4) * (1 - pr(t, B.s2 - 0.6, B.s2 - 0.1)), pr(t, B.put - 0.2, B.put + 1.0), pr(t, B.light - 0.2, B.open + 0.4));
    const g = pr(t, B.s2 - 0.3, B.s2 + 0.4);
    P.lawn.set(Math.max(g * pr(t, B.garden - 0.6, B.garden + 0.6), 1 - pr(t, B.bigger - 0.6, B.bigger)));
    P.sitOut.set(Math.max(pr(t, B.sit - 0.3, B.sit + 0.3), 1 - pr(t, B.bigger - 0.6, B.bigger)));
    P.yardB.set(Math.max(pr(t, B.utility - 0.3, B.utility + 0.4), 1 - pr(t, B.bigger - 0.6, B.bigger))); P.drying.set(pr(t, B.drying - 0.3, B.drying + 0.4));
    P.treeSpot.set(pr(t, B.trees - 0.3, B.trees + 0.5), pr(t, B.clear - 0.2, B.clear + 0.8) * (1 - pr(t, B.s3 + 0.5, B.s3 + 1.0)));
    P.parking.setCars(pr(t, B.cars - 0.4, B.cars + 0.8), pr(t, B.doors - 0.2, B.doors + 0.5) * (1 - pr(t, B.garden3 - 0.4, B.garden3)));
    P.parking.scoot(pr(t, B.bikes - 0.3, B.bikes + 0.6)); P.parking.clearSet(win(env, t, B.doors, B.garden3));
    P.boards.measure.set(pr(t, B.measure + 0.1, B.measure + 0.6) * (1 - pr(t, B.garden3 - 0.2, B.garden3 + 0.2)));
    P.gates.swing(1, pr(t, B.garden3 - 0.2, B.garden3 + 0.7), win(env, t, B.garden3, B.s4 + 0.3), TEAL);
    const ra = win(env, t, B.rain - 0.3, to - 0.2, 0.6); env.rain(ra); P.rain.set(ra, t, pr(t, B.soak - 0.6, B.soak + 0.6), pr(t, B.soak - 0.4, B.soak + 0.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Using the open space', from + 0.4);
    gcard(env, win(env, t, B.bigger - 0.2, B.s2) * f, 'BIGGER ISN\u2019T ALWAYS BETTER', [['costs more to build, light, clean', RED, pr(t, B.cost - 0.3, B.cost) * (1 - 0.5 * pr(t, B.put, B.put + 0.4))], ['spend it on light, air, storage', TEAL, pr(t, B.light - 0.3, B.light)], ['and open areas you use', BRAND.orange, pr(t, B.open - 0.3, B.open)]], { size: 42 });
    const fa = win(env, t, B.light, B.s2 - 0.3) * f; chip(env, 'skylight', [28, 34, 7.4], fa, TEAL); chip(env, 'storage wall', [23.1, 35, 6.2], fa * pr(t, B.storage - 0.2, B.storage + 0.2), TEAL); chip(env, 'sit-out', [15, 12, 1.6], fa * pr(t, B.open - 0.4, B.open), TEAL);
    gcard(env, win(env, t, B.jobs - 0.3, B.s3) * f, 'GIVE THE OPEN SPACE JOBS', [['garden or sit-out in front', INK, pr(t, B.garden - 0.3, B.garden)], ['utility yard at the back', INK, pr(t, B.utility - 0.3, B.utility)], ['trees, kept clear of the house', INK, pr(t, B.trees - 0.3, B.trees)], ['[safe distance: ask your engineer]', BRAND.orange, pr(t, B.eng - 0.5, B.eng - 0.1)]], { size: 40 });
    chip(env, 'garden', [7, 5, 1.2], win(env, t, B.garden, B.utility) * f, '#3E7A3A'); chip(env, 'sit-out', [15, 12, 1.4], win(env, t, B.sit, B.utility) * f, LABEL);
    chip(env, 'utility yard', [8, 46, 1.2], win(env, t, B.utility + 0.3, B.s3) * f, LABEL); chip(env, 'out of sight from the road', [8, 56, 6.2], win(env, t, B.drying + 0.4, B.trees) * f, '#2F5F92', 22);
    chip(env, 'kept clear', [32.5, 45.8, 1.4], win(env, t, B.clear, B.s3) * f, BRAND.orange);
    gcard(env, win(env, t, B.parking - 0.3, B.measure + 0.4) * f, 'PARKING IS OPEN SPACE TOO', [['two cars + a couple of bikes', INK, pr(t, B.cars - 0.3, B.cars)], ['may fit on a 40 ft front', INK, pr(t, B.cars, B.cars + 0.3)]], { size: 42 });
    chip(env, 'doors open', [30.5, 6, 3.4], win(env, t, B.doors, B.measure + 0.6) * f, TEAL);
    gcard(env, win(env, t, B.garden3 - 0.2, B.s4) * f, 'KEEP THE GARDEN', [['from becoming a driveway', INK], ['gate swings over the drive', TEAL, pr(t, B.drive - 0.2, B.drive + 0.2)]], { size: 44 });
    gcard(env, win(env, t, B.rain - 0.2, to) * f, 'PLAN RAINWATER', [['a big roof + a big yard', INK, pr(t, B.roof - 0.3, B.roof)], ['let it soak in, or store it', TEAL, pr(t, B.soak - 0.3, B.soak)], ['[ask your engineer · local rules]', BRAND.orange, pr(t, B.rules - 0.6, B.rules - 0.2)]], { size: 42 });
    chip(env, 'soak pit', [22.5, 49, 1.6], win(env, t, B.soak + 0.2, to - 0.2) * f, TEAL);
  }
  return { from, to, keys, update, draw, words: ['bigger', 'light', 'storage', 'jobs', 'garden', 'utility', 'trees', 'engineer', 'parking', 'doors', 'driveway', 'rainwater', 'soak'] };
};
