// Y58 chapter 4 — Parking (S4_1–S4_4). Two cars slide into the front strip ("two cars may fit"); doors open with the 3D board "doors open · measure your
// cars"; a walking line squeezes red between the cars, then the cars spread and it widens teal; S4_2 the garden piece starts in the front corner (red chip
// "fighting for the same ground") and slides to the side; S4_3 a porch roof extends from the house corner over one car ("uses floor area · decide first");
// S4_4 a sliding gate runs along a clear stretch of wall (teal), then a pair of swing gates opens with arcs that reach the car bumpers (red chips) and the
// card "[check what's allowed in the front setback: your local authority]". [VERIFY: two cars in the front setback — engineer; covered porch and built-up
// area, what's allowed in the setback — local authority]. No sizes.
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { front: w('S4_1', 'fortyfoot'), cars: w('S4_1', 'cars'), may: w('S4_1', 'may', 1), depends: w('S4_1', 'depends'), gate: w('S4_1', 'gate'), measure: w('S4_1', 'measure'), doors: w('S4_1', 'doors'), walk: w('S4_1', 'walk'),
    s2: tl.start('S4_2'), front2: w('S4_2', 'front'), side: w('S4_2', 'side'), fight: w('S4_2', 'fighting'), ground: w('S4_2', 'ground'),
    s3: tl.start('S4_3'), porch: w('S4_3', 'porch'), shade: w('S4_3', 'shade'), floor: w('S4_3', 'floor'), decide: w('S4_3', 'decide'),
    s4: tl.start('S4_4'), sliding: w('S4_4', 'sliding'), clear: w('S4_4', 'clear'), swing: w('S4_4', 'swing'), hitting: w('S4_4', 'hitting'), check: w('S4_4', 'check'), auth: w('S4_4', 'authority') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.front, { s: 18.8, yaw: -0.5 })), HOLD(B.depends - 0.2, Object.assign({}, C.front, { s: 18.8, yaw: -0.35 })),
    HOLD(B.depends + 0.9, P.boardCam(P.boards.measure, { s: 38, yaw: -0.15, tx: 1150 })), HOLD(B.doors + 0.3, P.boardCam(P.boards.measure, { s: 38, yaw: -0.25, tx: 1150 })),
    HOLD(B.doors + 1.5, Object.assign({}, C.front, { s: 24.6, fx: 11, fy: 7, yaw: -0.15, pitch: 1.05 })), HOLD(B.s2 - 0.2, Object.assign({}, C.front, { s: 24.6, fx: 11, fy: 7, yaw: -0.05, pitch: 1.05 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.wide, { s: 14.2, yaw: -0.75, tx: 1180 })), HOLD(B.s3 - 0.2, Object.assign({}, C.wide, { s: 14.2, yaw: -0.9, tx: 1180 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.front, { s: 20.3, fx: 9, fy: 9, yaw: 0.55, pitch: 0.9, fz: 2.5 })), HOLD(B.s4 - 0.2, Object.assign({}, C.front, { s: 20.3, fx: 9, fy: 9, yaw: 0.4, pitch: 0.9, fz: 2.5 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.front, { s: 18.1, fx: 20, fy: 6, yaw: -0.2, pitch: 0.95 })), HOLD(B.swing - 0.2, Object.assign({}, C.front, { s: 18.1, fx: 20, fy: 6, yaw: -0.1, pitch: 0.95 })),
    HOLD(B.swing + 0.9, Object.assign({}, C.front, { s: 21.8, fx: 11, fy: 5, yaw: 0.05, pitch: 1.1 })), HOLD(to + 0.3, Object.assign({}, C.front, { s: 21.8, fx: 11, fy: 5, yaw: 0.15, pitch: 1.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const spread = pr(t, B.walk + 0.6, B.walk + 1.5);
    P.parking.setCars(pr(t, B.cars - 0.8, B.cars + 0.8), win(env, t, B.doors - 0.2, B.s2 + 0.2, 0.5), spread);
    P.boards.measure.set(pr(t, B.measure - 0.4, B.measure + 0.1) * (1 - pr(t, B.doors + 0.8, B.doors + 1.2)));
    P.parking.walk(win(env, t, B.walk - 0.3, B.s2 + 0.3, 0.5), spread);
    // garden: front corner (clash) → side; the side garden is hidden while the front patch shows
    const g = win(env, t, B.s2 - 0.2, B.s3 + 0.5, 0.5);
    P.sideGarden.set(1, g > 0.01 ? pr(t, B.side + 0.2, B.side + 1.0) : 1);
    if (g > 0.01) P.garden.slide(1, pr(t, B.side - 0.4, B.side + 0.9));
    P.porch.set(pr(t, B.porch - 0.4, B.porch + 0.5));
    const sl = win(env, t, B.sliding - 0.4, B.swing, 0.4);
    P.gates.slide(sl, pr(t, B.sliding + 0.2, B.sliding + 1.8)); P.gates.clear(win(env, t, B.clear - 0.2, B.swing, 0.4));
    P.gates.swing(1 - sl, pr(t, B.swing - 0.1, B.swing + 1.0) * (1 - pr(t, to - 1.2, to - 0.6)), pr(t, B.swing, B.swing + 0.8) * (1 - pr(t, to - 1.2, to - 0.6)), pr(t, B.hitting - 0.2, B.hitting) > 0.5 ? RED : BRAND.orange);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Parking for two', from + 0.4);
    gcard(env, win(env, t, B.cars - 0.3, B.measure - 0.2) * f, 'TWO CARS MAY FIT', [['\u201cmay\u201d is the key word', BRAND.orange, pr(t, B.may - 0.3, B.may)], ['setback · gate · your cars', INK, pr(t, B.depends - 0.3, B.depends)]], { size: 44 });
    chip(env, 'room to walk?', [10.8, 4.0, 1.2], win(env, t, B.walk - 0.1, B.walk + 0.8) * f, RED, 24); chip(env, 'room to walk', [11.1, 4.0, 1.2], win(env, t, B.walk + 1.0, B.s2 + 0.2) * f, TEAL, 24);
    chip(env, 'fighting for the same ground', [32, 7, 1.4], win(env, t, B.front2 - 0.2, B.side - 0.2) * f, RED, 24);
    gcard(env, win(env, t, B.s2 - 0.2, B.s3) * f, 'CARS AT THE FRONT?', [['put the garden on another side', TEAL, pr(t, B.side - 0.3, B.side)]], { size: 44 });
    gcard(env, win(env, t, B.porch - 0.3, B.s4) * f, 'A COVERED CAR PORCH', [['attached to the house', INK], ['gives shade', INK, pr(t, B.shade - 0.3, B.shade)], ['but uses floor area', RED, pr(t, B.floor - 0.3, B.floor)], ['decide it before the rooms', TEAL, pr(t, B.decide - 0.3, B.decide)]], { size: 42 });
    chip(env, 'clear wall to slide along', [30, 1.6, 3.6], win(env, t, B.clear, B.swing) * f, TEAL, 24);
    const ha = win(env, t, B.hitting - 0.1, to - 0.6) * f; chip(env, 'room to open?', [7.4, 1.6, 3.6], ha, RED, 24);
    gcard(env, win(env, t, B.sliding - 0.3, to) * f, 'THINK ABOUT THE GATE', [['sliding: a clear wall', INK, pr(t, B.sliding - 0.3, B.sliding)], ['swing: room to open', INK, pr(t, B.swing - 0.3, B.swing)], ['[front setback: check locally]', BRAND.orange, pr(t, B.check - 0.3, B.check)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['cars', 'may', 'measure', 'doors', 'walk', 'side', 'fighting', 'porch', 'decide', 'sliding', 'swing', 'authority'] };
};
