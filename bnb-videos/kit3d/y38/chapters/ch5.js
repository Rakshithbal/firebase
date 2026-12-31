// Y38 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat on the hero tile: 1 an oversized room block (house B steps aside)
// deflates to a sensible room; 2 a lawn patch, a car and an extension ghost overlap in one front corner, then spread into their own zones (house B);
// 3 house A: the middle dims and the long red walk, then skylights + the short teal walk; 4 house B: a red stair block in the middle of the living room
// slides to the side (teal); 5 a thin footing grows into one designed for the extra floor under a faint ghost floor; S5_7 the 3D board "on paper: easy
// to fix · in concrete: hard". [VERIFY: structural wording in mistake five — engineer].
import { W, gcard, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, HOLD, P } = env;
  const pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const s7 = tl.start('S5_7');
  const end = (i) => (i < 4 ? S[i + 1] : s7) - 0.35;
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.6;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.wide, { s: 12.2, yaw: -0.4 })), HOLD(S[0] + 0.6, Object.assign({}, C.wide, { s: 12.2, yaw: -0.6 })),
    HOLD(S[1] + 0.6, Object.assign({}, C.front, { s: 15, fx: 14, fy: 14, yaw: -0.35 })), HOLD(S[2] - 0.3, Object.assign({}, C.front, { s: 15, fx: 16, fy: 16, yaw: -0.5 })),
    HOLD(S[2] + 0.7, Object.assign({}, C.top, { s: 13, fy: 32, yaw: -0.25 })), HOLD(S[3] - 0.3, Object.assign({}, C.top, { s: 13, fy: 32, yaw: -0.35 })),
    HOLD(S[3] + 0.7, Object.assign({}, C.stairs, { s: 16, fx: 21, fy: 20, yaw: -0.55 })), HOLD(S[4] - 0.3, Object.assign({}, C.stairs, { s: 16, fx: 21, fy: 20, yaw: -0.7 })),
    HOLD(S[4] + 0.7, Object.assign({}, C.gate, { fx: 8, fy: 10, s: 19, yaw: 0.3, pitch: 0.88, fz: 4 })), HOLD(s7 - 0.3, Object.assign({}, C.gate, { fx: 8, fy: 10, s: 19, yaw: 0.2, pitch: 0.88, fz: 4 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 38, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 39, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // which house stands on the tile: B (start) → aside for 1 → B for 2 → A for 3 → B for 4 and 5
    const kA = pr(t, S[2] - 0.5, S[2] + 0.3) * (1 - pr(t, S[3] - 0.5, S[3] + 0.1));
    const kB = (1 - pr(t, S[0] - 0.2, S[0] + 0.4)) + pr(t, S[1] - 0.5, S[1] + 0.2) * (1 - pr(t, S[2] - 0.6, S[2] - 0.1)) + pr(t, S[3] - 0.1, S[3] + 0.6);
    P.houses.A.build(kA); P.houses.B.build(Math.min(1, kB));
    const gB = 1 - pr(t, S[2] - 0.6, S[2] - 0.1) + pr(t, S[3] - 0.3, S[3] + 0.4);   // B's open-ground props hide while house A stands on the tile
    P.yardB.set(Math.min(1, gB)); P.sitOut.set(Math.min(1, kB, gB)); P.lawn.parts.forEach((l, i) => l.set(Math.min(1, gB) * (i === 0 ? (1 - pr(t, S[0] - 0.2, S[0] + 0.3)) + pr(t, S[3] - 0.2, S[3] + 0.4) : 1)));
    P.houses.B.upper(Math.min(1, kB) * (1 - win(env, t, S[3] + 0.1, end(3) + 0.2, 0.5)));
    P.bigRoom.set(pr(t, S[0] + 0.2, S[0] + 0.8) * (1 - pr(t, S[1] - 0.5, S[1] - 0.1)), pr(t, fx(0), fx(0) + 0.8));
    P.clash.set(pr(t, S[1] + 0.1, S[1] + 0.7) * (1 - pr(t, S[2] - 0.3, S[2] + 0.1)), pr(t, fx(1), fx(1) + 1.0));
    P.middle.set(pr(t, S[2] + 0.3, S[2] + 0.9) * (1 - pr(t, fx(2), fx(2) + 0.7)), pr(t, fx(2), fx(2) + 0.8) * (1 - pr(t, S[3] - 0.5, S[3])));
    P.walks.set(pr(t, S[2] + 0.5, S[2] + 1.5) * (1 - pr(t, fx(2), fx(2) + 0.4)), pr(t, fx(2) + 0.2, fx(2) + 0.9) * (1 - pr(t, S[3] - 0.5, S[3])));
    P.stair.set(pr(t, S[3] + 0.2, S[3] + 0.7) * (1 - pr(t, end(3), end(3) + 0.4)), pr(t, fx(3), fx(3) + 0.9), new env.THREE.Color(RED).lerp(new env.THREE.Color(TEAL), pr(t, fx(3), fx(3) + 0.9)).getStyle());
    P.footing.set(pr(t, S[4] + 0.2, S[4] + 1.0) * (1 - pr(t, s7 + 0.4, s7 + 0.8)), pr(t, fx(4), fx(4) + 0.9));
    P.ghostFuture.set(pr(t, S[4] + 0.4, S[4] + 1.2) * (1 - pr(t, s7 + 0.2, s7 + 0.7)), 0.5);
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['every room huge', 'sensible rooms, money for finishes'], ['garden, parking, extension: one corner', 'plan all three together'], ['dark middle, long walks', 'skylights, rooms kept close'],
    ['stair in the middle of the living', 'stair to the side'], ['extra floor decided too late', 'design the foundation first']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return; const k = fx(i);
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, k, k + 0.4)], [TXT[i][1], TEAL, pr(t, k, k + 0.4)]], { size: 42, w: 560 }); });
  }
  return { from, to, keys, update, draw, words: ['huge', 'corner', 'dark', 'middle', 'staircase', 'foundation', 'paper', 'concrete'] };
};
