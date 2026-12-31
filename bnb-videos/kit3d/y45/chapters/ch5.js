// Y45 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat: 1 side windows on the right wall turn red as the neighbour
// block rises, then the light comes from the light well instead; 2 a walking line through bed 1 (red) reroutes to the side passage (teal); 3 a
// dark middle gets a light well; 4 two scattered baths with their own red pipe runs gather into one stack beside the duct (teal); 5 a car blocking
// the door shifts and a teal path clears; S5_7 the 3D board "on paper: easy to fix · in concrete: hard".
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const end = (i) => tl.start('S5_' + (i + 3)) - 0.35;
  const s7 = tl.start('S5_7');
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.62;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.right, { s: 18.5, yaw: -1.0 })), HOLD(S[0] + 0.6, Object.assign({}, C.right, { s: 18.5, yaw: -1.15 })),
    HOLD(fx(0), Object.assign({}, C.right, { s: 18.5, yaw: -0.9, pitch: 0.95 })),
    HOLD(S[1] + 0.5, Object.assign({}, C.top, { s: 18, yaw: -0.3, pitch: 0.62, fy: 21 })), HOLD(S[2] - 0.2, Object.assign({}, C.top, { s: 18, yaw: -0.4, pitch: 0.62, fy: 21 })),
    HOLD(S[2] + 0.6, Object.assign({}, C.mid, { s: 22, yaw: -0.4 })), HOLD(S[3] - 0.2, Object.assign({}, C.mid, { s: 22, yaw: -0.55 })),
    HOLD(S[3] + 0.6, Object.assign({}, C.wide, { s: 17.5, yaw: -0.75, pitch: 0.92, tx: 1150 })), HOLD(S[4] - 0.2, Object.assign({}, C.wide, { s: 17.5, yaw: -0.6, pitch: 0.92, tx: 1150 })),
    HOLD(S[4] + 0.6, Object.assign({}, C.gate, { s: 24, yaw: 0.25, pitch: 0.85, fx: 7 })), HOLD(s7 - 0.2, Object.assign({}, C.gate, { s: 24, yaw: 0.1, pitch: 0.85, fx: 7 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // 1 side windows vs the neighbour
    const b1 = pr(t, S[0] + 0.1, S[0] + 0.7) * (1 - pr(t, S[1] - 0.3, S[1] + 0.1));
    P.sideWin.set(b1 * (1 - pr(t, fx(0), fx(0) + 0.6)), pr(t, S[0] + 2.0, S[0] + 3.2));
    P.neighbours.set(0.42, 1, 0.42 * (1 - pr(t, from + 0.6, S[0] + 0.1)) + pr(t, S[0] + 1.6, S[0] + 3.4) * (1 - pr(t, S[1] + 0.2, S[1] + 1.0)) * 0.9 + 0.42 * pr(t, S[1] + 0.2, S[1] + 1.0), '#7D8796');
    P.well.set(pr(t, fx(0), fx(0) + 0.7) * (1 - pr(t, S[1] - 0.3, S[1] + 0.1)) + pr(t, fx(2), fx(2) + 0.7) * (1 - pr(t, S[3] + 0.2, S[3] + 0.6)));
    P.house.glowWindows(0.6 * win(env, t, fx(0) + 0.3, S[1]));
    // 2 path through a bedroom
    P.paths.set(pr(t, S[1] + 0.1, S[1] + 1.2) * (1 - pr(t, fx(1), fx(1) + 0.4)), pr(t, fx(1), fx(1) + 0.8) * (1 - pr(t, S[2] + 0.1, S[2] + 0.5)), 0, win(env, t, S[1] + 0.4, fx(1) + 0.3));
    P.passage.set(pr(t, fx(1), fx(1) + 0.5) * (1 - pr(t, S[2] + 0.1, S[2] + 0.5)), 1, TEAL);
    // 3 dark middle
    P.dark.set(0, pr(t, S[2] + 0.1, S[2] + 0.6) * (1 - pr(t, fx(2), fx(2) + 0.7)), 0);
    // 4 scattered baths
    P.scatter.set(pr(t, S[3] + 0.1, S[3] + 0.7) * (1 - pr(t, S[4] - 0.2, S[4] + 0.2)), pr(t, fx(3), fx(3) + 0.9));
    P.service.set(pr(t, fx(3) - 0.2, fx(3) + 0.5) * (1 - pr(t, S[4] - 0.2, S[4] + 0.2)), 0, 0, 0);
    // 5 car blocking the door
    const b5 = pr(t, S[4] + 0.1, S[4] + 0.7);
    P.parking.setCar(b5, 4.7 + 5.7 * U.easeInOut(pr(t, fx(4) - 0.3, fx(4) + 0.6)), 5.85, 0); P.parking.scoot.set(b5, 15.4); if (b5 > 0) P.gates.swing(1, 1);
    P.parking.blockPath.set(pr(t, S[4] + 0.5, S[4] + 0.9) * (1 - pr(t, fx(4) - 0.3, fx(4))), 1); P.parking.clearPath.set(pr(t, fx(4) + 0.2, fx(4) + 0.6), 1);
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['side windows, then a wall next door', 'light from the well + the ends'], ['through a bedroom to the kitchen', 'one side passage'], ['a dark middle', 'a light well or a skylight'],
    ['baths scattered, pipes everywhere', 'one stack beside a duct'], ['a car with no way past', 'keep a clear path']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx(i), fx(i) + 0.4)], [TXT[i][1], TEAL, pr(t, fx(i), fx(i) + 0.4)]], { size: 42, w: 520 }); });
    chip(env, 'neighbour builds up', [21.8, 26, 13.5], win(env, t, S[0] + 2.4, fx(0) + 0.6) * f, '#2A3B52', 24);
  }
  return { from, to, keys, update, draw, words: ['windows', 'boundary', 'bedroom', 'dark', 'skylight', 'scattered', 'pipe', 'car', 'paper', 'concrete'] };
};
