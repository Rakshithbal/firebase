// Y30 chapter 2 — Five ideas (S2_1–S2_7). Starts from the cluttered narrow front (tank above the parapet, pipes across the face, meter box on
// the wall, flush door, three narrow windows, ornate gate). Each idea fixes one thing with an orange tag:
// 1 the parapet rises in front of the tank (then the alternative: a slatted tank screen); pipes slide to the side into a covered duct; the meter
// box drops into a recess in the gate pillar · 2 the door pushes back into the tower (shadow pocket) · 3 one projecting frame round the
// first-floor window · 4 three narrow windows merge into one larger opening · 5 the gate takes the tower's lines and colour.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const S = (id) => tl.start(id); const i1 = S('S2_2'), i1b = S('S2_3'), i2 = S('S2_4'), i3 = S('S2_5'), i4 = S('S2_6'), i5 = S('S2_7');
  const tTank = w('S2_2', 'tank'), tSee = w('S2_2', 'see'), tPar = w('S2_2', 'parapet'), tScreen = w('S2_2', 'screen'), tEng = w('S2_2', 'engineer');
  const tSide = w('S2_3', 'side'), tDuct = w('S2_3', 'duct'), tMeter = w('S2_3', 'meter'), tRecess = w('S2_3', 'recess');
  const tBack = w('S2_4', 'back'), tDepth = w('S2_4', 'depth', 1), tFrame = w('S2_5', 'frame'), tFocus = w('S2_5', 'focus'), tNot = w('S2_5', 'not');
  const tFewer = w('S2_6', 'fewer'), tLarger = w('S2_6', 'larger'), tLintel = w('S2_6', 'lintels'), tGate = w('S2_7', 'gate'), tLines = w('S2_7', 'lines');
  const C = B.cams;
  const keys = [HOLD(from + 0.5, Object.assign({}, C.wide, { s: 24 })), HOLD(i1 - 0.3, Object.assign({}, C.wide, { s: 24.5 })),
    HOLD(i1 + 0.9, Object.assign({}, C.roof, { s: 34, fz: 22 })), HOLD(tEng, Object.assign({}, C.roof, { s: 35, fz: 22, yaw: -0.4 })),
    HOLD(i1b + 0.8, Object.assign({}, C.front, { s: 27, yaw: -0.14 })), HOLD(tMeter - 0.5, Object.assign({}, C.front, { s: 27.5, yaw: -0.18 })),
    HOLD(tMeter + 0.8, Object.assign({}, C.gate, { s: 34, fx: 17.5, fz: 5 })), HOLD(i2 - 0.3, Object.assign({}, C.gate, { s: 35, fx: 17.5, fz: 5, yaw: -0.4 })),
    HOLD(i2 + 0.9, C.entry), HOLD(i3 - 0.3, Object.assign({}, C.entry, { s: 43, yaw: -0.24 })),
    HOLD(i3 + 0.9, C.ffwin), HOLD(i4 - 0.3, Object.assign({}, C.ffwin, { s: 41, yaw: -0.36 })),
    HOLD(i4 + 0.9, Object.assign({}, C.front, { s: 30, fz: 17 })), HOLD(i5 - 0.3, Object.assign({}, C.front, { s: 30.5, fz: 17, yaw: -0.24 })),
    HOLD(i5 + 0.9, Object.assign({}, C.gate, { s: 36 })), HOLD(to + 0.4, Object.assign({}, C.gate, { s: 34, yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const parUp = P(t, tPar - 0.2, tPar + 1.0), scr = P(t, tScreen - 0.2, tScreen + 0.9) * (1 - P(t, tEng + 0.6, tEng + 1.4));
    env.fs({ win: 1, fewer: P(t, tFewer - 0.3, tLarger + 0.6), parapet: parUp * (1 - scr), screen: scr, red: U.win(t, tTank - 0.2, tPar + 0.4, 0.4),
      pipes: 1, pipesSide: P(t, tSide - 0.3, tSide + 1.0), duct: P(t, tDuct - 0.3, tDuct + 1.0), meter: P(t, tRecess - 0.8, tRecess + 0.4),
      entry: P(t, tBack - 0.4, tBack + 0.8), frame: P(t, tFrame - 0.3, tFrame + 0.8), shade: P(t, tFrame - 0.3, tFrame + 0.8), plinth: 0,
      gateStyle: t > tLines - 0.1 ? 1 : 0, glowV: 0, fixGlow: U.win(t, tLines, to, 0.4) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Ideas', from + 0.4);
    say(env, win(env, t, from + 3.6, i1) * f, 'FIVE IDEAS', 'for a small front');
    say(env, win(env, t, i1 + 0.2, i2) * f, 'IDEA 1', 'Hide the clutter', 'tank \u00B7 pipes \u00B7 meter box');
    chip(env, 'first thing people see', [13.4, 8.7, 28], win(env, t, tSee, tPar + 0.2) * f, RED, -18, 22);
    chip(env, 'raised parapet', [13.2, 4.4, 29.4], win(env, t, tPar + 0.6, tScreen) * f, ORANGE, -14, 22);
    chip(env, 'or a simple screen', [13.4, 6.5, 28.8], win(env, t, tScreen + 0.6, tEng) * f, ORANGE, -14, 22);
    chip(env, 'if your engineer agrees', [13.2, 4.4, 22.2], win(env, t, tEng - 0.1, i1b) * f, '#4A5F7A', 16, 22);
    chip(env, 'pipes to the side', [9.5, 3.6, 17], win(env, t, tSide + 0.6, tMeter) * f, ORANGE, 0, 22);
    chip(env, 'covered duct', [9.5, 3.6, 9], win(env, t, tDuct + 0.8, tMeter) * f, TEAL, 0, 22);
    chip(env, 'meter in a recess', [20.8, 0.4, 5.6], win(env, t, tRecess + 0.4, i2) * f, ORANGE, -14, 22);
    say(env, win(env, t, i2 + 0.2, i3) * f, 'IDEA 2', 'Recess the entrance', 'depth makes it feel bigger');
    chip(env, 'door set back', [19.2, 5.5, 10.4], win(env, t, tBack + 0.6, i3) * f, ORANGE, -14, 22);
    chip(env, 'depth + shade', [19.2, 5, 3.2], win(env, t, tDepth, i3) * f, TEAL, 0, 22);
    say(env, win(env, t, i3 + 0.2, i4) * f, 'IDEA 3', 'One frame on the first floor', 'one frame, not three');
    chip(env, 'one frame', [13.2, 3.2, 21.4], win(env, t, tFrame + 0.6, i4) * f, ORANGE, -14, 22);
    chip(env, 'gives the front a focus', [13.2, 3.2, 12.4], win(env, t, tFocus, i4) * f, TEAL, 12, 22);
    say(env, win(env, t, i4 + 0.2, i5) * f, 'IDEA 4', 'Fewer, larger openings', 'calmer than many small ones');
    chip(env, 'fewer, larger', [13.2, 4, 21.2], win(env, t, tLarger, i5) * f, ORANGE, -14, 22);
    chip(env, 'sizes: ask your engineer', [13.2, 4, 12.6], win(env, t, tLintel - 0.6, i5) * f, '#4A5F7A', 12, 22);
    say(env, win(env, t, i5 + 0.2, to) * f, 'IDEA 5', 'Plan the gate with the house', 'same lines, same colour');
    chip(env, 'matches the tower', [15, 0.6, 5.8], win(env, t, tLines + 0.3, to) * f, TEAL, -14, 22);
  }
  return { from, to, keys, update, draw, words: ['clutter', 'parapet', 'screen', 'duct', 'recess', 'frame', 'fewer', 'larger', 'gate'] };
}
