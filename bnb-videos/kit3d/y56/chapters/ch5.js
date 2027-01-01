// Y56 chapter 5 — Five mistakes (S5_1–S5_7), counter "n / 5", red → teal per beat: 1 long-plot bands with a corridor (red) on the bare square
// regroup into four corners + a centre (teal); 2 a red living block in the dark centre slides to its corner (teal); 3 a red store block in a
// bright corner swaps with a teal bedroom block from the core; 4 a closed red bath block gets a duct and an "air out" arrow (teal); 5 a car
// parked across the living window (red marker) shifts to the other corner (teal); S5_7 the 3D board "on paper: easy to fix · in concrete: hard".
import { W, gcard, chip, win, buildK, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams, R = P.RECTS, lr = P.lerpR, CAR = P.parking.CAR;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((k) => tl.start('S5_' + k));
  const end = (i) => tl.start('S5_' + (i + 3)) - 0.35;
  const s7 = tl.start('S5_7');
  const fx = (i) => S[i] + (end(i) - S[i]) * 0.58;   // red first, teal fix in the second part of each beat
  const keys = [HOLD(from + 0.7, Object.assign({}, C.top, { s: 17, yaw: -0.4, pitch: 0.62 })), HOLD(S[0] + 0.6, Object.assign({}, C.top, { s: 17, yaw: -0.3, pitch: 0.62 })),
    HOLD(fx(0), Object.assign({}, C.top, { s: 17, yaw: -0.2, pitch: 0.62 })),
    HOLD(S[1] + 0.5, Object.assign({}, C.hero, { s: 18, yaw: -0.45, pitch: 1.02 })), HOLD(S[2] - 0.2, Object.assign({}, C.hero, { s: 18, yaw: -0.6, pitch: 1.02 })),
    HOLD(S[2] + 0.6, Object.assign({}, C.wide, { s: 21, yaw: 0.35, pitch: 0.98, tx: 1150, fy: 18 })), HOLD(S[3] - 0.2, Object.assign({}, C.wide, { s: 21, yaw: 0.2, pitch: 0.98, tx: 1150, fy: 18 })),
    HOLD(S[3] + 0.6, Object.assign({}, C.core, { s: 26, yaw: -0.9, fx: 17, fy: 20, fz: 5, pitch: 0.78 })), HOLD(S[4] - 0.2, Object.assign({}, C.core, { s: 26, yaw: -1.05, fx: 17, fy: 20, fz: 5, pitch: 0.78 })),
    HOLD(S[4] + 0.6, Object.assign({}, C.gate, { s: 24, yaw: 0.15, pitch: 0.9, fx: 15 })), HOLD(s7 - 0.2, Object.assign({}, C.gate, { s: 24, yaw: -0.05, pitch: 0.9, fx: 15 })),
    HOLD(s7 + 0.8, P.boardCam(P.boards.paper, { s: 40, yaw: -0.15, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.paper, { s: 41, yaw: -0.02, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // the house steps aside for beat 1 and comes back for beat 2
    const hk = 1 - pr(t, from + 0.5, S[0]) + pr(t, S[1] - 0.5, S[1] + 0.5); buildK(P.house, hk); const gk = 1 - pr(t, from + 0.5, from + 1.2) + pr(t, S[1], S[1] + 0.6); P.gates.wall(gk); P.gates.slide(gk);
    P.core.set(0, hk, 0, 0, 0, 0, '#CFC7BA');
    // 1 bands + corridor → quarters
    const b1 = pr(t, S[0] + 0.1, S[0] + 0.7) * (1 - pr(t, fx(0), fx(0) + 0.4));
    P.bands.set(b1, 0, RED, 2.0); P.corridor.set(b1, 1);
    P.quarters.set(pr(t, fx(0), fx(0) + 0.6) * (1 - pr(t, S[1] - 0.3, S[1] + 0.2)), pr(t, fx(0) + 0.2, fx(0) + 0.7) * (1 - pr(t, S[1] - 0.3, S[1] + 0.2)));
    // 2 living block in the dark centre → corner
    const m2 = U.easeInOut(pr(t, fx(1) - 0.2, fx(1) + 0.6));
    P.coreDark.set(pr(t, S[1] + 0.3, S[1] + 0.8) * (1 - pr(t, fx(1), fx(1) + 0.6)));
    P.blocks.living.set(pr(t, S[1] + 0.5, S[1] + 1.0) * (1 - pr(t, S[2] - 0.2, S[2] + 0.2)), lr([12, 14.6, 18.6, 19.2], [2.3, 8.6, 18.4, 13.6], m2), m2 > 0.5 ? TEAL : RED, 3.6);
    // 3 store in a bright corner ↔ bedroom from the core
    const m3 = U.easeInOut(pr(t, fx(2) - 0.2, fx(2) + 0.7)), a3 = pr(t, S[2] + 0.1, S[2] + 0.6) * (1 - pr(t, S[3] - 0.2, S[3] + 0.2));
    P.blocks.store.set(a3, lr([2.2, 22.6, 10.4, 28], [11.4, 19.9, 14.7, 21.7], m3), m3 > 0.5 ? TEAL : RED, 3.4);
    P.blocks.bed.set(a3, lr([11.4, 19.9, 14.7, 21.7], [2.2, 22.6, 10.4, 28], m3), TEAL, 3.4);
    // 4 closed bath → duct + air out
    const a4 = pr(t, S[3] + 0.1, S[3] + 0.6) * (1 - pr(t, S[4] - 0.2, S[4] + 0.2));
    P.blocks.bath.set(a4, [15.3, 19.8, 18.7, 21.7], pr(t, fx(3), fx(3) + 0.4) > 0.5 ? TEAL : RED, 4.2);
    if (a4 > 0) P.core.set(0, 1, 0, pr(t, fx(3) - 0.3, fx(3) + 0.4) * (1 - pr(t, S[4] - 0.2, S[4] + 0.2)), pr(t, fx(3) + 0.2, fx(3) + 0.8) * (1 - pr(t, S[4] - 0.2, S[4] + 0.2)), 0, '#CFC7BA');
    // 5 car across the living window → the other corner
    const b5 = pr(t, S[4] + 0.1, S[4] + 0.7), m5 = U.easeInOut(pr(t, fx(4) - 0.3, fx(4) + 0.6));
    P.parking.setCar(b5, CAR.bad + (CAR.x - CAR.bad) * m5, CAR.y, 0); if (b5 > 0) P.gates.slide(1, CAR.x);
    P.winMark.set(pr(t, S[4] + 0.5, S[4] + 0.9) * (1 - pr(t, s7 + 0.3, s7 + 0.8)), m5 > 0.5 ? TEAL : RED);
    P.boards.paper.set(pr(t, s7 + 0.2, s7 + 0.7));
  }
  const TXT = [['a long-plot plan: corridors', 'four corners + a centre'], ['living room in the dark centre', 'living in a bright corner'], ['bright corners for stores', 'corners for the rooms you live in'],
    ['baths with no way for air out', 'a duct or exhaust outside'], ['a car across the living window', 'the car in the other corner']];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five mistakes', from + 0.4);
    const n = S.filter((s) => t >= s - 0.1).length; env.counter(n, pr(t, from + 0.6, from + 1.0) * f);
    S.forEach((s0, i) => { const e = i < 4 ? S[i + 1] - 0.3 : s7 - 0.2, a = win(env, t, s0 - 0.05, e) * f; if (a <= 0.01) return;
      gcard(env, a, 'MISTAKE ' + (i + 1), [[TXT[i][0], RED, 1 - 0.55 * pr(t, fx(i), fx(i) + 0.4)], [TXT[i][1], TEAL, pr(t, fx(i), fx(i) + 0.4)]], { size: 42, w: 540 }); });
    chip(env, 'store', [6.3, 25.3, 5.2], win(env, t, S[2] + 0.4, fx(2) - 0.2) * f, RED, 24); chip(env, 'bedroom', [6.3, 25.3, 5.2], win(env, t, fx(2) + 0.6, S[3] - 0.2) * f, TEAL, 24);
    chip(env, 'air out', [18.35, 21.3, 13], win(env, t, fx(3) + 0.5, S[4] - 0.2) * f, TEAL, 24);
  }
  return { from, to, keys, update, draw, words: ['corridors', 'centre', 'corners', 'stores', 'air', 'window', 'paper', 'concrete'] };
};
