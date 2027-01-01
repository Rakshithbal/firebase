// Y60 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat: 1 a stair chosen last slices bed 1 (red), then moves to its wall
// near the entrance (teal); 2 the only bathroom is reached through a bedroom (red path + red bath), then the common bath off the passage glows with
// the teal guest path; 3 a wash tub sits in the bathroom (red), then moves out to the utility yard (teal); 4 the car stands on the sump lid (red),
// then the sump slides aside (teal); 5 a scooter is trapped between the car and the house (red), then the bikes get their own side (teal);
// S5_7 the 3D board "on paper: easy to fix · in concrete: hard to fix".
import { W, gcard, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const end = (i) => tl.start('S5_' + (i + 3)) - 0.35;
  const s7 = tl.start('S5_7');
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.55;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.top, { s: 20, yaw: -0.5, pitch: 0.66, fy: 24 })), HOLD(S[0] + 0.3, Object.assign({}, C.top, { s: 29.4, yaw: -0.45, pitch: 0.66, fx: 14, fy: 24 })),
    HOLD(S[1] + 0.3, Object.assign({}, C.top, { s: 29.4, yaw: -0.35, pitch: 0.62, fx: 12, fy: 26 })), HOLD(S[2] - 0.2, Object.assign({}, C.top, { s: 29.4, yaw: -0.25, pitch: 0.62, fx: 12, fy: 26 })),
    HOLD(S[2] + 0.6, Object.assign({}, C.back, { s: 29.4, yaw: -0.2, pitch: 0.78, fx: 11, fy: 29 })), HOLD(S[3] - 0.2, Object.assign({}, C.back, { s: 29.4, yaw: -0.05, pitch: 0.78, fx: 11, fy: 29 })),
    HOLD(S[3] + 0.6, Object.assign({}, C.gate, { s: 37.8, yaw: -0.45, pitch: 0.95, fx: 16, fy: 6 })), HOLD(S[4] - 0.2, Object.assign({}, C.gate, { s: 37.8, yaw: -0.3, pitch: 0.95, fx: 16, fy: 6 })),
    HOLD(S[4] + 0.5, Object.assign({}, C.gate, { s: 35, yaw: -0.15, pitch: 1.05, fx: 13, fy: 7 })), HOLD(s7 - 0.2, Object.assign({}, C.gate, { s: 35, yaw: 0.0, pitch: 1.05, fx: 13, fy: 7 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // 1 stair chosen last slices a bedroom → moves to its wall
    const b1 = win(env, t, S[0] + 0.05, S[1] + 0.1), f1 = pr(t, fx(0), fx(0) + 0.7);
    if (b1 > 0.01) P.stair.set(1, P.stair.pose('bedroom', 'inside', f1), f1 > 0.02 ? TEAL : RED, b1);
    // 2 one bathroom only through a bedroom → a common bath off the passage
    const b2 = win(env, t, S[1] + 0.05, S[2] + 0.1), f2 = pr(t, fx(1), fx(1) + 0.5);
    P.through.set(b2 * (1 - f2) * pr(t, S[1], S[1] + 0.8), 1); P.zB1.set(b2 * (1 - f2), b2 * (1 - f2));
    P.guest.set(b2 * f2, 1); P.zCB.set(b2 * f2, b2 * f2); P.house.ground.doors[3].open = 0.06 + 0.8 * b2 * f2;
    // 3 washing in the bathroom → the utility yard
    const b3 = win(env, t, S[2] + 0.05, S[3] + 0.1), f3 = pr(t, fx(2), fx(2) + 0.8);
    P.tub.set(b3, f3); P.yard.set(1, b3 * f3);
    // 4 sump under the car → slides aside
    const b4 = win(env, t, S[3] + 0.05, S[4] + 0.1), f4 = pr(t, fx(3), fx(3) + 0.7);
    const moved = t < S[3] ? 1 : t < S[4] + 0.1 ? f4 : 1;
    P.sump.set(1, moved, b4 * (1 - f4) * pr(t, S[3], S[3] + 0.4));
    P.parking.setCar(1, undefined, undefined, 0, b4 * (1 - f4) * 0.8, U.bump(t, fx(3) + 0.35, 0.4) * b4);
    // 5 a bike trapped behind the car → its own side
    const b5 = win(env, t, S[4] + 0.05, s7 + 0.1), f5 = pr(t, fx(4), fx(4) + 0.8);
    P.parking.scoot.set(1, t > S[4] - 0.3 && t < s7 + 0.2 ? (1 - f5) * pr(t, S[4] - 0.3, S[4] + 0.2) : 0);
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['the stair chosen last, cutting a room', 'stair first, along a wall'], ['one bathroom, through a bedroom', 'a common bath off the passage'], ['no utility yard: washing in the bathroom', 'a utility yard behind the kitchen'],
    ['the sump where the car stands', 'services marked first'], ['a bike trapped behind the car', 'bikes on their own side']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx(i), fx(i) + 0.4)], [TXT[i][1], TEAL, pr(t, fx(i), fx(i) + 0.4)]], { size: 40, w: 560 }); });
  }
  return { from, to, keys, update, draw, words: ['stair', 'last', 'bathroom', 'bedroom', 'utility', 'yard', 'sump', 'meter', 'car', 'bike', 'trapped', 'paper', 'concrete'] };
};
