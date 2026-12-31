// Y18 chapter 2 — Four budget ideas (S2_1–S2_9). One plain front; each idea replaces the last with an orange tag:
// 1 a strong band slides across · 2 one deep frame pushes out round the upper right window · 3 ordinary blocks fly from a stack into a gap
// pattern on the stair wall, teal air arrows pass through ("ask your engineer") · 4 a narrow stone strip grows beside the door.
// A 3D "EXTRA COST" board on the right of the tile keeps its knob low throughout (no numbers). The last second grows in the default budget front.
import { say, chip, win, ORANGE, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const S = (id) => tl.start(id); const i1 = S('S2_2'), i2 = S('S2_4'), i3 = S('S2_6'), i4 = S('S2_8');
  const tBand = w('S2_2', 'band'), tShade = w('S2_3', 'shades'), tFrame = w('S2_4', 'frame'), tFocus = w('S2_5', 'focus'), tBlocks = w('S2_6', 'blocks'), tAir = w('S2_6', 'air'), tEng = w('S2_7', 'engineer');
  const tStrip = w('S2_8', 'strip'), tLittle = S('S2_9');
  const C = B.cams;
  const near = (fx, fy, fz, s, yaw, pitch = 1.1, tx = 1150) => ({ s, yaw, pitch, tx, ty: 560, fx, fy, fz });
  const keys = [HOLD(from + 0.5, Object.assign({}, C.wide, { s: 21, fx: 17 })), HOLD(i1 - 0.4, Object.assign({}, C.wide, { s: 22, fx: 17 })),
    HOLD(i1 + 0.8, near(15, 4, 11.5, 27, -0.3)), HOLD(i2 - 0.4, near(15, 4, 11.5, 28, -0.36)),
    HOLD(i2 + 0.8, near(23.5, 3, 15.5, 31, -0.55)), HOLD(i3 - 0.4, near(23.5, 3, 15.5, 32, -0.6)),
    HOLD(i3 + 0.9, Object.assign({}, C.stair)), HOLD(tEng - 0.2, Object.assign({}, C.stair, { s: 31, yaw: -0.7 })),
    HOLD(i4 + 0.8, near(14.5, 3, 8, 32, -0.32)), HOLD(tLittle - 0.4, near(14.5, 3, 8, 33, -0.36)), HOLD(to - 0.2, Object.assign({}, C.wide, { s: 22 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 22.5, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  const IDEA = (t) => (t < i1 ? 0 : t < i2 ? 1 : t < i3 ? 2 : t < i4 ? 3 : 4);
  function update(t) {
    if (!inWin(t)) return;
    B.band.set(P(t, tBand - 0.4, tBand + 0.8) * (1 - P(t, i2 - 0.2, i2 + 0.5)) + P(t, to - 1.3, to - 0.1));
    B.frame.set(P(t, tFrame - 0.3, tFrame + 0.7) * (1 - P(t, i3 - 0.2, i3 + 0.5)));
    B.screen.set(P(t, tBlocks - 1.2, tBlocks + 1.6) * (1 - P(t, i4 - 0.2, i4 + 0.6)), t, P(t, tAir - 0.2, tAir + 0.4) * (1 - P(t, i4 - 0.4, i4)));
    B.stone.set(P(t, tStrip - 0.4, tStrip + 0.8) * (1 - P(t, to - 1.0, to - 0.3)));
    H.chajjas.set(P(t, to - 1.2, to - 0.1)); H.parapetDrip.set(P(t, to - 1.0, to - 0.1));
    const k = IDEA(t); B.boards.budget.set(P(t, from + 0.6, from + 1.5), k + '|' + (k ? Math.round(2 * Math.sin(k * 1.7)) : 0));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Budget ideas', from + 0.4);
    say(env, win(env, t, from + 3.8, i1) * f, 'FOUR IDEAS', 'Good looks, little extra cost');
    say(env, win(env, t, i1 + 0.2, i2) * f, 'IDEA 1', 'A strong band', 'ties the front together');
    chip(env, 'one band', [6, 1.2, 12.6], win(env, t, tBand + 0.5, i2 - 0.1) * f, ORANGE, -12);
    chip(env, 'shades the windows below', [24.7, 2, 9], win(env, t, tShade, i2 - 0.1) * f, TEAL);
    say(env, win(env, t, i2 + 0.2, i3) * f, 'IDEA 2', 'One deep frame', 'same plaster + paint');
    chip(env, 'one bold frame', [24.75, 2.5, 21.2], win(env, t, tFrame + 0.4, i3 - 0.1) * f, ORANGE, -14);
    chip(env, 'gives the front a focus', [24.75, 2.5, 12.6], win(env, t, tFocus, i3 - 0.1) * f, TEAL, 10, 22);
    say(env, win(env, t, i3 + 0.2, i4) * f, 'IDEA 3', 'A block pattern', 'ordinary blocks, laid with gaps');
    chip(env, 'air through', [5.5, 1.5, 19], win(env, t, tAir + 0.2, tEng) * f, TEAL);
    chip(env, 'confirm with your engineer', [5.5, 2.5, 9.5], win(env, t, tEng - 0.1, i4 - 0.1) * f, '#4A5F7A', 0, 22);
    say(env, win(env, t, i4 + 0.2, to - 0.6) * f, 'IDEA 4', 'A small natural accent', 'not a whole wall');
    chip(env, 'brick around the door', [15.4, 4, 6], win(env, t, tStrip + 0.5, to - 0.6) * f, ORANGE, -12);
    chip(env, 'a little goes a long way', [12.3, 3, 12.4], win(env, t, tLittle, to - 0.6) * f, TEAL, 24, 22);
  }
  return { from, to, keys, update, draw, words: ['band', 'frame', 'pattern', 'blocks', 'accent', 'strip'] };
}
