// Y56 chapter 1 — Plot and setbacks (S1_1–S1_5). The house sinks away to the bare square plot; orange setback strips peel in around it (glass card
// "set by your local authority"); S1_2 the front strip grows and takes a visible bite out of the depth ("the front setback"), the buildable area
// glows orange as a smaller square, then settles as a slightly wide rectangle; S1_3 the neighbour blocks rise on the left and right, chips "road"
// (front) and "neighbour" (sides) — "that decides the windows"; S1_4 corner plot: the right neighbour sinks, a second road slides in along the
// right side, the right strip widens and the buildable area shrinks a little; S1_5 the dashed buildable line + 3D board "before any room: the
// buildable area + the open sides". [VERIFY: setbacks for 30x30; corner plots leaving space on both road sides — local authority / engineer].
import { W, gcard, chip, win, buildK, LABEL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, R = P.RECTS, SR = P.SR, lr = P.lerpR;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { setbacks: w('S1_1', 'setbacks'), auth: w('S1_1', 'authority'), house: w('S1_1', 'house'), s2: tl.start('S1_2'), shallow: w('S1_2', 'shallow'), front: w('S1_2', 'front'), bite: w('S1_2', 'bite'),
    depth: w('S1_2', 'depth'), buildable: w('S1_2', 'buildable'), smaller: w('S1_2', 'smaller'), rect: w('S1_2', 'rectangle'), s3: tl.start('S1_3'), sides: w('S1_3', 'sides'), road: w('S1_3', 'road'),
    neighbour: w('S1_3', 'neighbour'), windows: w('S1_3', 'windows'), s4: tl.start('S1_4'), corner: w('S1_4', 'corner'), light: w('S1_4', 'light'), gate: w('S1_4', 'gate'), both: w('S1_4', 'both'), roads: w('S1_4', 'roads'),
    s5: tl.start('S1_5'), eng: w('S1_5', 'engineer'), build5: w('S1_5', 'buildable'), open: w('S1_5', 'open'), auth5: w('S1_5', 'authority') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 17, yaw: -0.5 })), HOLD(B.setbacks + 0.2, Object.assign({}, C.top, { s: 17.5, yaw: -0.35 })),
    HOLD(B.s2 + 0.5, Object.assign({}, C.wide, { s: 17, yaw: -0.15, pitch: 0.88, tx: 1150, fy: 12 })), HOLD(B.rect, Object.assign({}, C.wide, { s: 17.5, yaw: 0.05, pitch: 0.88, tx: 1150, fy: 13 })),
    HOLD(B.s3 + 0.7, Object.assign({}, C.hero, { s: 15.5, yaw: -0.55, pitch: 0.92, tx: 1150 })), HOLD(B.windows, Object.assign({}, C.hero, { s: 15.5, yaw: -0.75, pitch: 0.92, tx: 1150 })),
    HOLD(B.corner + 0.3, Object.assign({}, C.wide, { s: 16, yaw: -1.05, pitch: 0.9, tx: 1150, fx: 18 })), HOLD(B.s5 - 0.3, Object.assign({}, C.wide, { s: 16, yaw: -1.2, pitch: 0.9, tx: 1150, fx: 18 })),
    HOLD(B.s5 + 0.9, P.boardCam(P.boards.engineer, { yaw: -0.25 })), HOLD(to + 0.3, P.boardCam(P.boards.engineer, { yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    buildK(P.house, 1 - pr(t, from + 0.4, B.setbacks)); const k = 1 - pr(t, from + 0.4, from + 1.4); P.gates.wall(k); P.gates.slide(k);
    const sf = 1 - 0.55 * pr(t, B.s5, B.s5 + 0.8);
    const pre = pr(t, B.setbacks - 0.2, B.setbacks + 0.6);
    // front strip: a thin strip first, then the bite into the depth
    P.strips.front.set(pre, 0.6 + 0.4 * pr(t, B.front - 0.3, B.front), undefined, lr([0.45, 0.45, 29.55, 1.5], SR.front, U.easeInOut(pr(t, B.bite - 0.5, B.depth + 0.2)))); if (sf < 1) P.strips.front.set(1, sf);
    P.strips.left.set(pre, 0.6 * sf); P.strips.back.set(pre, 0.6 * sf);
    const cor = pr(t, B.both - 0.3, B.roads + 0.4) * (1 - pr(t, B.s5 + 0.2, B.s5 + 1.0));
    P.strips.right.set(pre, (0.6 + 0.4 * cor) * sf, undefined, lr(SR.right, SR.rightCorner, U.easeInOut(cor)));
    // buildable: the whole plot → a smaller square → a slightly wide rectangle (→ a little smaller on a corner plot)
    const sq = [4.5, 8, 25.5, 28.5], r0 = lr(lr(R.full, sq, U.easeInOut(pr(t, B.buildable, B.smaller + 0.3))), R.foot, U.easeInOut(pr(t, B.rect - 0.4, B.rect + 0.4)));
    P.buildable.set(pr(t, B.buildable - 0.3, B.buildable + 0.4), 1, undefined, lr(r0, R.corner, U.easeInOut(cor)));
    P.buildLine.set(pr(t, B.build5 - 0.3, B.build5 + 1.2));
    P.dims.side.set(pr(t, B.shallow - 0.3, B.shallow + 0.5) * (1 - pr(t, B.s3 - 0.4, B.s3 + 0.2)));
    P.neighbours.set(0.5 * pr(t, B.neighbour - 0.6, B.neighbour + 0.4), 1, 0.5 * pr(t, B.neighbour - 0.6, B.neighbour + 0.4) * (1 - pr(t, B.corner - 0.4, B.corner + 0.3) * (1 - pr(t, B.s5 + 0.2, B.s5 + 1.0))));
    P.road2.set(pr(t, B.corner - 0.2, B.corner + 0.8) * (1 - pr(t, B.s5 + 0.2, B.s5 + 1.0)));
    P.boards.engineer.set(pr(t, B.eng + 0.2, B.eng + 0.7));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    gcard(env, win(env, t, B.setbacks + 0.2, B.s2 + 0.3) * f, 'SETBACKS', [['open space to leave', INK], ['set by your local authority', BRAND.orange, pr(t, B.auth - 0.3, B.auth)]], { size: 44 });
    chip(env, 'front setback', [15, 4.2, 0.6], win(env, t, B.front, B.buildable) * f, BRAND.orange, 26);
    chip(env, 'a bite out of the depth', [-1.6, 4.5, 0.6], win(env, t, B.bite, B.buildable + 0.4) * f, LABEL, 24);
    chip(env, 'buildable area', [15, 18, 1.2], win(env, t, B.buildable + 0.2, B.s3 + 0.5) * f, BRAND.orange, 26);
    chip(env, 'a slightly wide rectangle', [15, 24.5, 1.2], win(env, t, B.rect - 0.1, B.s3 + 0.5) * f, LABEL, 24);
    const sa = win(env, t, B.road - 0.2, B.corner) * f;
    chip(env, 'road', [15, -2.6, 0.4], sa, '#2A3B52', 26); chip(env, 'neighbour', [-1.75, 15, 8], sa * pr(t, B.neighbour - 0.2, B.neighbour + 0.2), '#5B6676', 24); chip(env, 'neighbour', [31.75, 15, 8], sa * pr(t, B.neighbour - 0.2, B.neighbour + 0.2), '#5B6676', 24);
    gcard(env, win(env, t, B.sides + 0.2, B.s4 - 0.1) * f, 'OPEN SIDES', [['road or neighbour?', INK], ['that decides the windows', BRAND.orange, pr(t, B.windows - 0.4, B.windows)]], { size: 44 });
    chip(env, 'corner plot: a second road', [31.6, 10, 1.2], win(env, t, B.corner + 0.4, B.s5) * f, '#2A3B52', 24);
    gcard(env, win(env, t, B.s4 + 0.6, B.s5 + 0.2) * f, 'CORNER PLOT', [['more light, more gate choice', INK, pr(t, B.light - 0.3, B.light)], ['space along both roads?', BRAND.orange, pr(t, B.both - 0.3, B.both)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['setbacks', 'authority', 'front', 'bite', 'buildable', 'rectangle', 'road', 'neighbour', 'windows', 'corner', 'both', 'engineer', 'open'] };
};
