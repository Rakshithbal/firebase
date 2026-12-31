// Y30 chapter 1 — Principles (S1_1–S1_8). P1 fewer pieces: the front breaks into six material patches with red edges ("small bits"), then
// they fall away to a few large surfaces. P2: an orange outline rises along the stair tower (the vertical, which takes the accent colour) and a
// teal bar slides across the parapet line (the horizontal, a coping band). P3: scattered windows snap onto shared lines (teal guides).
// Ground floor: the gate and the car arrive, the first floor is outlined as "the real front", the gate gets a "part of the front" tag.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, ctx } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S1_2'), s3 = S('S1_3'), s4 = S('S1_4'), s5 = S('S1_5'), s6 = S('S1_6'), s7 = S('S1_7'), s8 = S('S1_8');
  const tFewer = w('S1_2', 'fewer'), tOne = w('S1_2', 'one'), tBits = w('S1_3', 'bits'), tSmaller = w('S1_3', 'smaller');
  const tVert = w('S1_4', 'vertical'), tHor = w('S1_4', 'horizontal'), tStair = w('S1_4', 'staircase'), tPar = w('S1_4', 'parapet');
  const tLine = w('S1_5', 'line'), tTop = w('S1_5', 'top'), tCalm = w('S1_6', 'calm'), tGate = w('S1_7', 'gate'), tPark = w('S1_7', 'parking'), tReal = w('S1_8', 'elevation'), tPart = w('S1_8', 'part');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 24 })), HOLD(s2 - 0.3, Object.assign({}, C.wide, { s: 24.5, yaw: -0.34 })),
    HOLD(s2 + 1.0, Object.assign({}, C.front, { s: 27 })), HOLD(s4 - 0.3, Object.assign({}, C.front, { s: 28, yaw: -0.26 })),
    HOLD(s4 + 1.0, Object.assign({}, C.wide, { s: 23, yaw: -0.42, fz: 15 })), HOLD(s5 - 0.3, Object.assign({}, C.wide, { s: 23.5, yaw: -0.46, fz: 15 })),
    HOLD(s5 + 1.0, Object.assign({}, C.front, { s: 29, yaw: -0.12, pitch: 1.22, fz: 15 })), HOLD(s7 - 0.3, Object.assign({}, C.front, { s: 29.5, yaw: -0.16, pitch: 1.22, fz: 15 })),
    HOLD(s7 + 1.0, Object.assign({}, C.gate, { s: 30, fz: 6, fy: 3 })), HOLD(s8 - 0.3, Object.assign({}, C.gate, { s: 31, fz: 6, fy: 3, yaw: -0.4 })),
    HOLD(s8 + 1.0, Object.assign({}, C.wide, { s: 24 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 24.5, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const busy = P(t, s2 + 0.4, s2 + 1.8) * (1 - P(t, tl.end('S1_3') - 0.4, s4 + 0.4));
    env.fs({ frame: 0, entry: 0, shade: 0, plinth: 0, fewer: 0, win: P(t, tLine - 0.2, tLine + 1.2), patches: busy, patchRed: P(t, tBits - 0.4, tBits + 0.3),
      accent: P(t, tStair - 0.3, tStair + 0.8), band: P(t, tPar - 0.3, tPar + 0.8),
      glowV: U.win(t, tVert - 0.2, s5, 0.4), glowVgrow: P(t, tVert - 0.2, tVert + 0.9), glowH: U.win(t, tHor - 0.2, s5, 0.4), glowHgrow: P(t, tHor - 0.2, tHor + 0.9),
      gate: P(t, tGate - 0.4, tGate + 0.4), gateStyle: 1, car: P(t, tPark - 0.6, tPark + 0.6), realFront: U.win(t, tReal - 0.2, to - 0.2, 0.4) });
  }
  // dashed teal guide lines on the front (2D, anchored to 3D points)
  function guide(a, b, k) { if (k <= 0.01) return; const A = env.scr(...a), Bp = env.scr(...b); ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = '#2BB3A8'; ctx.lineWidth = 4; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(A[0] + (Bp[0] - A[0]) * Math.min(1, k * 1.4), A[1] + (Bp[1] - A[1]) * Math.min(1, k * 1.4)); ctx.stroke(); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Principles', from + 0.4);
    say(env, win(env, t, s2 + 0.2, s4 - 0.1) * f, 'PRINCIPLE 1', 'Fewer pieces', 'a narrow front carries one idea, maybe two');
    chip(env, 'small bits', [13, 4.6, 16.5], win(env, t, tBits + 0.2, s4 - 0.6) * f, RED, 0, 24);
    chip(env, 'look smaller', [15.2, 4.6, 23.6], win(env, t, tSmaller, s4 - 0.6) * f, RED, -14, 22);
    say(env, win(env, t, s4 + 0.2, s5 - 0.1) * f, 'PRINCIPLE 2', 'One strong vertical', 'and one strong horizontal');
    chip(env, 'vertical: the staircase', [19.2, 4.2, 31.2], win(env, t, tVert + 0.4, s5 - 0.2) * f, ORANGE, -18, 22);
    chip(env, 'horizontal: the parapet line', [10, 3.2, 26.5], win(env, t, tHor + 0.4, s5 - 0.2) * f, TEAL, -18, 22);
    say(env, win(env, t, s5 + 0.2, s7 - 0.1) * f, 'PRINCIPLE 3', 'Line things up', 'top and sides on the same lines');
    const g = P(t, tTop - 0.2, tTop + 0.8) * (1 - P(t, s7 - 0.6, s7 - 0.1)) * f;
    guide([8.2, 4.5, 14.0], [22, 4.3, 14.0], g); guide([8.2, 4.5, 19.6], [22, 4.3, 19.6], g); guide([18.0, 4.3, 1.5], [18.0, 4.3, 28.5], g); guide([20.4, 4.3, 1.5], [20.4, 4.3, 28.5], g);
    chip(env, 'one calm surface', [13, 4.6, 22.4], win(env, t, tCalm, s7 - 0.2) * f, TEAL, -10, 22);
    say(env, win(env, t, s7 + 0.2, s8) * f, 'THE GROUND FLOOR', 'is mostly gate and parking');
    chip(env, 'parking', [13.4, 6, 6.8], win(env, t, tPark + 0.3, s8) * f, '#4A5F7A', -14, 22);
    say(env, win(env, t, s8 + 0.2, to) * f, 'THE REAL FRONT', 'is often the first floor', 'the gate is part of it', { kc: '#FFB37E' });
    chip(env, 'the real front', [13, 2.5, 25.6], win(env, t, tReal + 0.2, to - 0.2) * f, ORANGE, -18, 24);
    chip(env, 'part of the front', [13.7, 0.6, 5.6], win(env, t, tPart, to - 0.2) * f, TEAL, -14, 22);
  }
  return { from, to, keys, update, draw, words: ['fewer', 'vertical', 'horizontal', 'line', 'gate', 'elevation'] };
}
