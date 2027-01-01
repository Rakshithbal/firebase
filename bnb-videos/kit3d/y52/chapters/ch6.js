// Y52 part 6 — CLOSE (S6_1–S6_2) + end card. The walls lift fully once more and settle back into the flat sheet; the 3D board "READ IN THIS
// ORDER" (title block + north · scale · walls + openings · symbols · dimensions · your walk-through); on "mark your questions on a copy" three
// orange pen rings draw themselves on the sheet; slow orbit; card "go through them with your engineer"; the framework's BNB end card follows.
import { W, gcard, win, lift, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, INK, HOLD, P, T } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S6_1') - 0.4, to = T.total;
  const B = { order: w('S6_1', 'order'), walk: w('S6_1', 'walkthrough'), s2: tl.start('S6_2'), mark: w('S6_2', 'mark'), copy: w('S6_2', 'copy'), eng: w('S6_2', 'engineer'), sign: w('S6_2', 'sign') };
  const END = T.endcard;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 13.5, yaw: -0.75 })), HOLD(B.order + 0.6, P.boardCam(P.boards.order, { s: 34, yaw: -0.25, tx: 1180, ty: 500 })),
    HOLD(B.walk + 0.2, P.boardCam(P.boards.order, { s: 35, yaw: -0.1, tx: 1180, ty: 500 })), HOLD(B.s2 + 0.4, Object.assign({}, C.top, { s: 14, yaw: -0.35, pitch: 0.48, tx: 1150 })),
    HOLD(END - 0.4, Object.assign({}, C.top, { s: 13.5, yaw: -0.1, pitch: 0.5, tx: 1150 }))];
  const inWin = (t) => t >= from && t < to + 1;
  function update(t) {
    if (!inWin(t)) return;
    const up = pr(t, from + 0.2, from + 1.6) * (1 - pr(t, B.s2 - 0.6, B.s2 + 0.6));
    lift(P, up, 0.6 * up); P.stair.set(up);
    P.boards.order.set(pr(t, B.order - 0.4, B.order + 0.2) * (1 - pr(t, B.s2, B.s2 + 0.5)));
    P.pen.set([0, 1, 2].map((i) => pr(t, B.copy - 0.2 + i * 0.5, B.copy + 0.5 + i * 0.5)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, END - 0.5, END);
    const ea = win(env, t, B.eng - 0.5, END) * f; gcard(env, ea, 'YOUR QUESTIONS', [['marked on a copy', INK], ['go through them with your engineer', TEAL, pr(t, B.eng - 0.3, B.eng)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['order', 'north', 'scale', 'walls', 'openings', 'symbols', 'dimensions', 'walkthrough', 'copy', 'engineer'] };
};
