// Y51 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat: 1 the setbacks as grey dead strips, then they turn into the
// court, the yard and the passage; 2 walls everywhere with dark small rooms, then they lift into one space; 3 a blank plate at the end of the view
// (red sightline stub), then the back window glows with green beyond; 4 a vent low on the court wall facing bed 2 (red) moves high (teal) and the
// open courtyard gets its cover while rain stops on it; 5 a tall solid front wall (red) drops to a low wall with a grille; S5_7 the 3D board
// "on paper: easy to fix · in concrete: hard".
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const end = (i) => tl.start('S5_' + (i + 3)) - 0.35;
  const s7 = tl.start('S5_7');
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.6;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.top, { s: 19.2, yaw: -0.5 })), HOLD(S[0] + 0.5, Object.assign({}, C.top, { s: 19.2, yaw: -0.4 })),
    HOLD(S[1] + 0.4, Object.assign({}, C.wide, { s: 19.2, yaw: -0.4, pitch: 0.9 })), HOLD(S[2] - 0.2, Object.assign({}, C.wide, { s: 19.2, yaw: -0.5, pitch: 0.9 })),
    HOLD(S[2] + 0.5, { s: 24.3, yaw: -0.12, pitch: 0.62, tx: 1100, ty: 560, fx: 12.1, fy: 24, fz: 2 }), HOLD(S[3] - 0.2, { s: 24.3, yaw: 0.0, pitch: 0.62, tx: 1100, ty: 560, fx: 12.1, fy: 24, fz: 2 }),
    HOLD(S[3] + 0.6, Object.assign({}, C.court, { s: 24.6, yaw: -1.0, pitch: 1.0, fz: 4 })), HOLD(S[4] - 0.2, Object.assign({}, C.court, { s: 24.6, yaw: -0.85, pitch: 1.0, fz: 4 })),
    HOLD(S[4] + 0.5, Object.assign({}, C.gate, { s: 21.8, yaw: -0.1, pitch: 0.75, fy: 10, fz: 3 })), HOLD(s7 - 0.2, Object.assign({}, C.gate, { s: 21.8, yaw: 0.05, pitch: 0.75, fy: 10, fz: 3 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.courtFill.set(0); P.court.set(1, 1);
    P.parking.scoot.set(1);
    // 1 dead strips → jobs
    const b1 = win(env, t, S[0] + 0.1, S[1] + 0.1);
    const o1 = t < S[0] ? 1 : t < S[1] ? pr(t, fx(0), fx(0) + 0.7) : 1;
    P.outdoor.set(o1, o1, o1);
    const grey = b1 * (1 - pr(t, fx(0) - 0.1, fx(0) + 0.5)); ['front', 'back', 'left'].forEach((k) => P.strips[k].set(grey, grey, '#5B6676'));
    // 2 walls everywhere
    const b2 = pr(t, S[1] + 0.1, S[1] + 0.6) * (1 - pr(t, fx(1), fx(1) + 0.7));
    P.inner.set(b2); if (b2 > 0.01) P.counter.set(1 - b2); P.dark.set(b2 * 0.9, b2);
    // 3 blank end wall
    const b3 = win(env, t, S[2] + 0.05, S[3] + 0.1);
    P.sight.set(b3, 0, b3 * pr(t, fx(2), fx(2) + 0.4)); P.endWall.set(pr(t, S[2], S[2] + 0.4) * (1 - pr(t, fx(2) - 0.2, fx(2) + 0.3)));
    P.outdoor.plant.scale.setScalar(Math.max(0.001, t > S[2] && t < S[3] ? backOut(pr(t, fx(2), fx(2) + 0.5)) : 1));
    // 4 vent facing the bedroom + courtyard without a cover
    const b4 = win(env, t, S[3] + 0.05, S[4] + 0.1);
    P.badVent.set(b4, pr(t, fx(3), fx(3) + 0.7));
    if (t > S[3] - 0.3 && t < S[4] + 0.2) P.court.set(1, pr(t, fx(3) + 0.3, fx(3) + 1.0), b4, t);
    // 5 solid front wall
    const b5 = pr(t, S[4] + 0.1, S[4] + 0.6) * (1 - pr(t, fx(4), fx(4) + 0.7));
    P.frontWall.set(b5, 1 - Math.min(1, b5 * 1.4), 1);
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const backOut = (x) => U.backOut(Math.max(0, Math.min(1, x)));
  const TXT = [['every foot for rooms, dead strips', 'give each strip a job'], ['walls everywhere, dark rooms', 'one open space'], ['a blank wall at the end of the view', 'a window + green'],
    ['a vent facing a bedroom, rain inside', 'vent up high, a covered courtyard'], ['a solid front wall', 'a low wall + a grille']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx(i), fx(i) + 0.4)], [TXT[i][1], TEAL, pr(t, fx(i), fx(i) + 0.4)]], { size: 40, w: 560 }); });
  }
  return { from, to, keys, update, draw, words: ['rooms', 'dead', 'walls', 'dark', 'blank', 'privacy', 'rain', 'solid', 'paper', 'concrete'] };
};
