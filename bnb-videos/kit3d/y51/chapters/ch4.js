// Y51 chapter 4 — Parking (S4_1–S4_5). A tall solid wall and a solid gate rise at the front (red) and the house disappears behind them; S4_2
// they drop to a low wall with a grille and the paved court shows as one space: the car parks along one side, a teal walking path runs beside it
// to the door, the car doors open with teal clearance strips + 3D board "doors open · measure your car"; S4_3 scooters tuck into a corner, the car
// drives out and the court becomes a sit-out (two chairs, a small table); S4_4 the wall rises red once more and drops to the low wall + grille
// (teal) + 3D board "wall + gate rules · they vary · check with your local authority"; S4_5 a 3D "watch next" board for the 20x40 video.
// [VERIFY: car + walking path in the front setback — engineer; compound wall and gate rules — local authority]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { decides: w('S4_1', 'decides'), shut: w('S4_1', 'shut'), tall: w('S4_1', 'tall'), gate: w('S4_1', 'gate'), box: w('S4_1', 'box'),
    s2: tl.start('S4_2'), court: w('S4_2', 'court'), paved: w('S4_2', 'paved'), park: w('S4_2', 'park'), side: w('S4_2', 'side'), walking: w('S4_2', 'walking'), other: w('S4_2', 'other'), measure: w('S4_2', 'measure'), doors: w('S4_2', 'doors'), open: w('S4_2', 'open'),
    s3: tl.start('S4_3'), bikes: w('S4_3', 'bikes'), corner: w('S4_3', 'corner'), out: w('S4_3', 'out'), sitting: w('S4_3', 'sitting'),
    s4: tl.start('S4_4'), partly: w('S4_4', 'partly'), grille: w('S4_4', 'grille'), low: w('S4_4', 'low'), light: w('S4_4', 'light'), rules: w('S4_4', 'rules'), check: w('S4_4', 'check'), auth: w('S4_4', 'authority'),
    s5: tl.start('S4_5') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.gate, { s: 21.8, yaw: -0.35, pitch: 0.95, fy: 10, fz: 3 })), HOLD(B.tall - 0.3, Object.assign({}, C.gate, { s: 21.8, yaw: -0.2, pitch: 0.95, fy: 10, fz: 3 })),
    HOLD(B.tall + 0.6, Object.assign({}, C.gate, { s: 21.8, yaw: -0.05, pitch: 0.72, fy: 10, fz: 3 })), HOLD(B.s2 - 0.2, Object.assign({}, C.gate, { s: 21.8, yaw: 0.05, pitch: 0.72, fy: 10, fz: 3 })),
    HOLD(B.s2 + 0.8, Object.assign({}, C.gate, { s: 24.6, yaw: -0.3, pitch: 0.95, fy: 6 })), HOLD(B.walking - 0.4, Object.assign({}, C.gate, { s: 24.6, yaw: -0.45, pitch: 0.95, fy: 6 })),
    HOLD(B.walking + 0.5, Object.assign({}, C.gate, { s: 26.9, yaw: 0.3, pitch: 0.85, fx: 15, fy: 6 })), HOLD(B.measure - 0.3, Object.assign({}, C.gate, { s: 26.9, yaw: 0.2, pitch: 0.85, fx: 15, fy: 6 })),
    HOLD(B.open + 0.4, P.boardCam(P.boards.measure, { yaw: -0.25, tx: 1260 })), HOLD(B.s3 - 0.2, P.boardCam(P.boards.measure, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s3 + 0.8, Object.assign({}, C.gate, { s: 26.9, yaw: -0.55, pitch: 0.88, fx: 11, fy: 5 })), HOLD(B.s4 - 0.3, Object.assign({}, C.gate, { s: 26.9, yaw: -0.35, pitch: 0.88, fx: 11, fy: 5 })),
    HOLD(B.s4 + 0.8, Object.assign({}, C.gate, { s: 23, yaw: -0.1, pitch: 0.75, fy: 10, fz: 3 })), HOLD(B.rules - 0.4, Object.assign({}, C.gate, { s: 23, yaw: 0.05, pitch: 0.75, fy: 10, fz: 3 })),
    HOLD(B.check - 0.1, P.boardCam(P.boards.rules, { yaw: -0.25, tx: 1260 })), HOLD(B.s5 - 0.2, P.boardCam(P.boards.rules, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s5 + 0.6, P.boardCam(P.boards.y45, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.y45, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.courtFill.set(0); P.court.set(1, 1);
    // tall solid front (red) → low wall + grille; once more in S4_4
    const tall = pr(t, B.tall - 0.3, B.gate + 0.3) * (1 - pr(t, B.s2 - 0.2, B.s2 + 0.6)) + pr(t, B.s4 - 0.2, B.s4 + 0.4) * (1 - pr(t, B.grille - 0.4, B.grille + 0.3));
    P.frontWall.set(tall, 1 - Math.min(1, tall * 1.4), pr(t, B.box - 0.4, B.box) + win(env, t, B.s4 + 0.2, B.grille));
    P.house.ground.doors[0].open = 0.35 + 0.5 * pr(t, B.walking, B.other);
    P.parking.setCar(pr(t, B.park - 0.5, B.side + 0.2), undefined, undefined, pr(t, B.doors - 0.3, B.open + 0.3) * (1 - pr(t, B.s3 - 0.3, B.s3)), pr(t, B.out - 0.6, B.out + 0.4));
    P.parking.walkPath.set(pr(t, B.walking - 0.2, B.walking + 0.5) * (1 - pr(t, B.sitting, B.sitting + 0.5)), 1);
    P.parking.scoot.set(pr(t, B.bikes - 0.2, B.corner + 0.2));
    P.parking.sit(pr(t, B.sitting - 0.4, B.sitting + 0.3));
    if (t > B.s4 - 0.5) { P.parking.scoot.set(1); P.parking.sit(1 - pr(t, B.s4 - 0.5, B.s4)); }
    P.boards.measure.set(pr(t, B.open - 0.1, B.open + 0.4) * (1 - pr(t, B.s3 + 0.3, B.s3 + 0.7)));
    P.boards.rules.set(pr(t, B.check - 0.3, B.check + 0.2) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.6)));
    P.boards.y45.set(pr(t, B.s5 + 0.1, B.s5 + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking and the front', from + 0.4);
    const ga = win(env, t, B.decides - 0.2, B.s2 - 0.1) * f;
    gcard(env, ga, 'THE FRONT DECIDES', [['open', TEAL], ['or shut', RED, pr(t, B.shut - 0.3, B.shut)]], { size: 48 });
    chip(env, 'boxed in', [16.5, 0.6, 7.6], win(env, t, B.box - 0.2, B.s2 + 0.2) * f, RED, 26);
    const pa = win(env, t, B.s2 + 0.2, B.measure - 0.2) * f;
    gcard(env, pa, 'ONE PAVED COURT', [['the car along one side', INK, pr(t, B.park - 0.3, B.park)], ['the path to the door on the other', TEAL, pr(t, B.walking - 0.3, B.walking)]], { size: 42 });
    chip(env, 'car along one side', [18.6, 8.6, 4.2], win(env, t, B.side, B.walking + 1.2) * f, LABEL, 24); chip(env, 'walking path', [11.9, 4.5, 1.2], win(env, t, B.walking + 0.3, B.s3) * f, TEAL, 26);
    chip(env, 'bikes in a corner', [2.4, 7.4, 3.6], win(env, t, B.corner - 0.3, B.s4) * f, LABEL, 24);
    chip(env, 'a sitting space', [18.6, 5.4, 4.2], win(env, t, B.sitting, B.s4) * f, TEAL, 26);
    const la = win(env, t, B.partly - 0.2, B.check - 0.2) * f;
    gcard(env, la, 'PARTLY OPEN', [['a grille above a low wall', TEAL, pr(t, B.grille - 0.3, B.grille)], ['lets light and the view through', INK, pr(t, B.light - 0.3, B.light)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['open', 'shut', 'tall', 'solid', 'box', 'court', 'car', 'walking', 'measure', 'doors', 'bikes', 'corner', 'sitting', 'grille', 'authority', 'twenty', 'forty'] };
};
