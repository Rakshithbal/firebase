// Y59 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat: 1 a long corridor (red) dissolves into a through-the-middle
// route (teal); 2 the front band glows red for "bedrooms at the front" with a dark middle, then the back band glows teal (bedrooms at the back) and
// the courtyard lights the middle; 3 the courtyard is closed and the middle is dark, then it opens with a sun shaft; 4 a side driveway (red) folds
// away and the rooms widen (teal); 5 a cluttered dumping yard (red) clears into a lawn the bedroom doors open onto; S5_7 the 3D board
// "today: a line on a drawing · tomorrow: a wall to break".
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const s7 = tl.start('S5_7');
  const end = (i) => (i < 4 ? S[i + 1] : s7) - 0.3;
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.55;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.top, { s: 16.5, yaw: 0.45, pitch: 0.62, tx: 1080 })), HOLD(S[0] + 0.5, Object.assign({}, C.top, { s: 16.5, yaw: 0.35, pitch: 0.62, tx: 1080 })),
    HOLD(S[1] + 0.4, Object.assign({}, C.wide, { s: 15.2, yaw: -0.5, pitch: 0.9, tx: 1120 })), HOLD(S[2] - 0.2, Object.assign({}, C.wide, { s: 15.2, yaw: -0.6, pitch: 0.9, tx: 1120 })),
    HOLD(S[2] + 0.5, Object.assign({}, C.court, { s: 19, yaw: -0.85, pitch: 1.0, fx: 17, fy: 27, fz: 4 })), HOLD(S[3] - 0.2, Object.assign({}, C.court, { s: 19, yaw: -0.7, pitch: 1.0, fx: 17, fy: 27, fz: 4 })),
    HOLD(S[3] + 0.5, Object.assign({}, C.top, { s: 16.5, yaw: -0.2, pitch: 0.62, fx: 18 })), HOLD(S[4] - 0.2, Object.assign({}, C.top, { s: 16.5, yaw: -0.3, pitch: 0.62, fx: 18 })),
    HOLD(S[4] + 0.5, Object.assign({}, C.back, { s: 17.5, yaw: 2.75, pitch: 0.85, fy: 50, tx: 1100 })), HOLD(s7 - 0.2, Object.assign({}, C.back, { s: 17.5, yaw: 2.9, pitch: 0.85, fy: 50, tx: 1100 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 38, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 39, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.court.set(1, 1); P.parking.setCar(1);
    // 1 corridor → through the middle
    const b1 = win(env, t, S[0] + 0.05, S[1] + 0.1);
    P.corridor.set(b1, pr(t, fx(0) - 0.1, fx(0) + 0.6), b1);
    P.through.set(b1 * pr(t, fx(0), fx(0) + 0.8), b1 * pr(t, fx(0) + 0.2, fx(0) + 0.6), b1 * pr(t, fx(0) + 0.4, fx(0) + 0.8));
    // 2 bedrooms at the front + a buried dark kitchen → bedrooms at the back, a lit middle
    const b2 = win(env, t, S[1] + 0.05, S[2] + 0.1), x2 = pr(t, fx(1), fx(1) + 0.5);
    P.bands.set(b2 * (1 - x2), 0, b2 * x2, 0.7); P.bands.list[0].set(b2 * (1 - x2), 0.7, RED); P.bands.list[2].set(b2 * x2, 0.7, TEAL);
    // 3 no courtyard: closed + dark middle → open + shaft
    const b3 = win(env, t, S[2] + 0.05, S[3] + 0.1), x3 = pr(t, fx(2), fx(2) + 0.6);
    const closed = Math.max(b2 * (1 - x2), b3 * (1 - x3));
    P.courtFill.set(closed, 0); P.dark.set(0, closed * 0.9); if (closed > 0.01) P.court.set(1 - closed, 1);
    // 4 side driveway → folds away, rooms widen
    const b4 = win(env, t, S[3] + 0.05, S[4] + 0.1);
    P.driveway.set(b4, pr(t, fx(3), fx(3) + 0.6)); P.widen.set(b4 * U.bump(t, fx(3) + 0.9, 0.5), 1);
    if (b4 > 0.01) P.parking.setCar(1 - b4);
    // 5 dumping yard → lawn + bedroom doors open
    const b5 = t > S[4] - 0.1 ? 1 : 0, x5 = pr(t, fx(4), fx(4) + 0.6);
    if (b5) { P.outdoor.set(1, 1, x5, 1 - x5); const d = 0.04 + 0.9 * pr(t, fx(4) + 0.3, fx(4) + 0.9); P.house.ground.doors[6].open = d; P.house.ground.doors[7].open = d; }
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['a corridor the length of the house', 'connect through the middle'], ['bedrooms at the front, a dark kitchen', 'bedrooms at the back, a lit middle'], ['no courtyard or light well', 'light from above'],
    ['a side driveway to the back', 'cars at the front'], ['the back as a dumping yard', 'a garden the bedrooms open onto']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx(i), fx(i) + 0.4)], [TXT[i][1], TEAL, pr(t, fx(i), fx(i) + 0.4)]], { size: 40, w: 560 }); });
  }
  return { from, to, keys, update, draw, words: ['corridor', 'length', 'bedrooms', 'noise', 'dark', 'courtyard', 'lights', 'driveway', 'width', 'dumping', 'garden', 'line', 'wall'] };
};
