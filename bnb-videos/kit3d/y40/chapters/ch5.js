// Y40 chapter 5 — Budget (S5_1–S5_8). Structural pieces glow orange ("already being built": stair tower, balcony slab, sunshades, parapet);
// a 3D board where the elevation and structure sheets slide together and lock (teal tick); a late balcony change pushes the slab out in red
// and cracks it, then rewinds; three budget stacks rise in order (protect · one accent · decoration, faded), no numbers; an eye-level band
// lights the base and first floor from a street viewpoint; a "watch next" card links to Y30.
import { say, chip, win, watchNext, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S5_2'), s3 = S('S5_3'), s4 = S('S5_4'), s5 = S('S5_5'), s6 = S('S5_6'), s7 = S('S5_7'), s8 = S('S5_8');
  const tStruct = w('S5_1', 'structure'), tTower = w('S5_1', 'tower'), tSlab = w('S5_1', 'slab'), tShades = w('S5_1', 'sunshades'), tPar = w('S5_1', 'parapet');
  const tWith = w('S5_3', 'with'), tAfter = w('S5_3', 'after'), tLate = w('S5_4', 'late'), tBroken = w('S5_4', 'broken');
  const tProt = w('S5_5', 'protects'), tSun = w('S5_5', 'sunshades'), tDrip = w('S5_5', 'drip'), tWp = w('S5_5', 'waterproofed'), tAcc = w('S5_6', 'accent'), tDeco = w('S5_6', 'decoration');
  const tSee = w('S5_7', 'see'), tEye = w('S5_7', 'eye');
  const C = B.cams; const stk = C.stacks;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 20 })), HOLD(tStruct, Object.assign({}, C.wide, { s: 20.5, yaw: -0.4 })),
    HOLD(s3 - 0.4, Object.assign({}, C.wide, { s: 21, yaw: -0.46 })), HOLD(s3 + 0.8, Object.assign({}, C.board, { s: 56, fz: 5.4 })), HOLD(s4 - 0.3, Object.assign({}, C.board, { s: 57, fz: 5.4, yaw: -0.46 })),
    HOLD(s4 + 1.0, Object.assign({}, C.balside, { s: 30, yaw: -0.8 })), HOLD(s5 - 0.3, Object.assign({}, C.balside, { s: 30.5, yaw: -0.86 })),
    HOLD(s5 + 1.0, Object.assign({}, stk)), HOLD(s7 - 0.3, Object.assign({}, stk, { yaw: -0.28 })),
    HOLD(s7 + 1.1, Object.assign({}, C.street)), HOLD(s8 - 0.3, Object.assign({}, C.street, { yaw: -0.32 })),
    HOLD(s8 + 1.0, Object.assign({}, C.wide, { s: 20, yaw: -0.2 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 20.5, yaw: -0.26 }))];
  const inWin = (t) => t >= from && t < to;
  const T0 = [tProt - 0.3, tAcc - 0.3, tDeco - 0.3];
  function update(t) {
    if (!inWin(t)) return; const out = 1 - P(t, s7 - 0.4, s7 + 0.4);
    const late = P(t, tLate - 0.3, tLate + 0.5) * (1 - P(t, tBroken + 1.4, tBroken + 2.4));
    env.fs({ structGlow: U.win(t, tTower - 0.3, s3 - 0.1, 0.5), balP: U.lerp(0.35, 1, late), crack: P(t, tBroken - 0.2, tBroken + 0.3) * (1 - P(t, tBroken + 1.2, tBroken + 1.8)),
      eye: P(t, tEye - 0.5, tEye + 0.8) * (1 - P(t, to - 0.8, to)) });
    B.boards.draw.set(P(t, s3 - 0.5, s3 + 0.3) * (1 - P(t, s4 + 0.4, s4 + 1.1)), Math.round(P(t, tWith - 0.2, tWith + 1.2) * 20) / 20);
    B.stacks.forEach((st, i) => st.set(P(t, T0[i], T0[i] + 1.4) * out));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Budget', from + 0.4);
    say(env, win(env, t, from + 3.6, s3 - 0.1) * f, 'ALREADY IN THE STRUCTURE', 'tower \u00B7 balcony slab', 'sunshades \u00B7 parapet');
    chip(env, 'stair tower', [24, 3.8, 31], win(env, t, tTower + 0.2, s3 - 0.2) * f, ORANGE, -16, 22);
    chip(env, 'balcony slab', [8.2, 2.6, 11.0], win(env, t, tSlab + 0.2, s3 - 0.2) * f, ORANGE, 16, 22);
    chip(env, 'sunshades', [16.2, 3.6, 20.6], win(env, t, tShades + 0.2, s3 - 0.2) * f, ORANGE, -16, 22);
    chip(env, 'parapet', [12, 5.4, 26.4], win(env, t, tPar + 0.2, s3 - 0.2) * f, ORANGE, -16, 22);
    say(env, win(env, t, s3 + 0.1, s4 - 0.1) * f, 'DRAW THE ELEVATION', 'with the structural drawings', 'not after', { kc: '#9FE3D6' });
    say(env, win(env, t, s4 + 0.1, s5 - 0.1) * f, 'DECIDED LATE', 'can mean redesign', 'or broken concrete', { kc: '#FF8A7A' });
    chip(env, 'decided late', [8.2, 1.8, 13.6], win(env, t, tLate + 0.3, tBroken + 1.6) * f, RED, -16, 22);
    say(env, win(env, t, s5 + 0.1, s6 + 0.2) * f, 'SPEND IN ORDER', 'first what protects', 'sunshades \u00B7 drip edges \u00B7 waterproofed parapet', { kc: '#9FE3D6' });
    say(env, win(env, t, s6 + 0.2, s7 - 0.1) * f, 'THEN', 'the one accent, done properly', 'decoration last');
    ['protect', 'one accent', 'decoration'].forEach((s0, i) => chip(env, s0, [4.2 + i * 6.6, -1.7, [3, 2, 1][i] * 1.3 + 4.9], win(env, t, T0[i] + 1.0, s7 - 0.3) * f * (i === 2 ? 0.75 : 1), i === 2 ? '#7D8696' : (i === 0 ? TEAL : ORANGE), -10, 22));
    say(env, win(env, t, s7 + 0.1, s8 - 0.1) * f, 'WHERE PEOPLE SEE IT', 'the base and the first floor', 'at eye level from the road', { kc: '#9FE3D6' });
    watchNext(env, win(env, t, s8 + 0.1, to) * f, 'Small house front elevation ideas', 'for narrow plots');
  }
  return { from, to, keys, update, draw, words: ['structure', 'tower', 'slab', 'sunshades', 'parapet', 'late', 'protects', 'accent', 'decoration', 'eye'] };
}
