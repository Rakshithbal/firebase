// Y40 chapter 3 — Materials (S3_1–S3_10). A plain painted front; three 3D swatch slabs pop up beside the house and snap on one at a time
// (stone on the base band, a grooved texture on the stair tower, a wood-look panel inside the recessed balcony); rain falls and splashes the
// base while the recessed panel stays dry (teal); then a red version with a different material on every surface, which peels back to the
// composed one; finally a 3D fixing-detail board for upper-floor cladding (ask your engineer).
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const S = (id) => tl.start(id); const s2 = S('S3_2'), s3 = S('S3_3'), s4 = S('S3_4'), s5 = S('S3_5'), s6 = S('S3_6'), s7 = S('S3_7'), s8 = S('S3_8'), s9 = S('S3_9'), s10 = S('S3_10');
  const tPanels = w('S3_1', 'panels'), tPlaster = w('S3_2', 'plaster'), tAccent = w('S3_3', 'accent'), tStone = w('S3_4', 'stone'), tTex = w('S3_5', 'texture'), tWood = w('S3_6', "woodenlook");
  const tJob = w('S3_7', 'job'), tSplash = w('S3_8', 'splashes'), tRecess = w('S3_8', 'recess'), tFight = w('S3_9', 'fighting'), tCheap = w('S3_9', 'cheap'), tFixed = w('S3_10', 'fixed'), tClad = w('S3_10', 'cladding');
  const C = B.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 20 })), HOLD(s2 - 0.3, Object.assign({}, C.wide, { s: 20.5, yaw: -0.36 })),
    HOLD(s2 + 1.0, Object.assign({}, C.front, { s: 21, yaw: -0.1 })), HOLD(s3 - 0.3, Object.assign({}, C.front, { s: 21.5, yaw: -0.16 })),
    HOLD(s3 + 1.0, Object.assign({}, C.wide, { s: 19, yaw: -0.44, fx: 17, tx: 1120 })), HOLD(s4 - 0.3, Object.assign({}, C.wide, { s: 19.5, yaw: -0.48, fx: 17, tx: 1120 })),
    HOLD(s4 + 0.9, Object.assign({}, C.base, { s: 30 })), HOLD(s5 - 0.3, Object.assign({}, C.base, { s: 30.5, yaw: -0.42 })),
    HOLD(s5 + 0.9, Object.assign({}, C.tower, { s: 27 })), HOLD(s6 - 0.3, Object.assign({}, C.tower, { s: 27.5, yaw: -0.56 })),
    HOLD(s6 + 0.9, Object.assign({}, C.balcony, { s: 38, yaw: -0.26, pitch: 1.18 })), HOLD(s7 - 0.3, Object.assign({}, C.balcony, { s: 38.5, yaw: -0.32, pitch: 1.18 })),
    HOLD(s7 + 1.0, Object.assign({}, C.wide, { s: 20, yaw: -0.3 })), HOLD(s8 - 0.3, Object.assign({}, C.wide, { s: 20.5, yaw: -0.36 })),
    HOLD(s8 + 1.0, Object.assign({}, C.base, { s: 32, yaw: -0.3 })), HOLD(tRecess - 0.6, Object.assign({}, C.base, { s: 32.5, yaw: -0.34 })),
    HOLD(tRecess + 0.6, Object.assign({}, C.balcony, { s: 34, yaw: -0.3, pitch: 1.16 })), HOLD(s9 - 0.3, Object.assign({}, C.balcony, { s: 34.5, yaw: -0.34, pitch: 1.16 })),
    HOLD(s9 + 1.0, Object.assign({}, C.wide, { s: 21, yaw: -0.2 })), HOLD(s10 - 0.3, Object.assign({}, C.wide, { s: 21.5, yaw: -0.28 })),
    HOLD(s10 + 1.0, Object.assign({}, C.board, { s: 56 })), HOLD(to + 0.4, Object.assign({}, C.board, { s: 57, yaw: -0.46 }))];
  const inWin = (t) => t >= from && t < to;
  const sw = (t, tA, tF) => 0.15 * P(t, tA - 0.3, tA + 0.3) + 0.85 * P(t, tF - 0.2, tF + 1.1);
  function update(t) {
    if (!inWin(t)) return;
    const busy = P(t, s9 + 0.1, s9 + 1.5) * (1 - P(t, tCheap + 0.6, s10 - 0.2));
    env.fs({ paintBody: 0, paintBase: 0, paintTower: 0, stone: sw(t, tAccent, tStone), texture: sw(t, tAccent + 0.2, tTex), wood: sw(t, tAccent + 0.4, tWood),
      busy, busyRed: busy * P(t, tFight, tFight + 0.4) });
    env.rain(U.win(t, s8 - 0.2, s9 - 0.2, 0.5) * 0.85);
    B.front.splash(t, U.win(t, tSplash - 0.3, tRecess, 0.4));
    B.boards.fix.set(P(t, tFixed - 0.6, tFixed + 0.4) * (1 - P(t, to - 0.6, to)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'Materials', from + 0.4);
    say(env, win(env, t, from + 3.6, s2 - 0.1) * f, 'MATERIALS', 'panels you place', 'not a list you add');
    say(env, win(env, t, s2 + 0.1, s3 - 0.1) * f, 'ONE MAIN FINISH', 'for most of the front', 'usually plaster and paint');
    chip(env, 'plaster + paint', [15, 4.4, 17.4], win(env, t, tPlaster, s3) * f, '#4A5F7A', -16, 22);
    say(env, win(env, t, s3 + 0.1, s7 - 0.1) * f, 'ONE OR TWO ACCENTS', 'where they mean something');
    chip(env, 'stone on the base', [12, 4.4, 2.6], win(env, t, tStone + 0.9, s6 - 0.2) * f, ORANGE, 0, 22);
    chip(env, 'texture on the tower', [24, 3.8, 24.5], win(env, t, tTex + 0.9, s6 + 0.4) * f, ORANGE, -16, 22);
    chip(env, 'wood-look in the recess', [8.2, 6.4, 18.6], win(env, t, tWood + 0.9, s7 - 0.2) * f, ORANGE, -16, 22);
    say(env, win(env, t, s7 + 0.1, s9 - 0.1) * f, 'ACCENTS WITH A JOB', 'a harder finish takes splashes', 'a delicate one stays out of the weather', { kc: '#9FE3D6' });
    chip(env, 'takes splashes', [9, 3.6, 4.6], win(env, t, tSplash + 0.2, tRecess + 0.4) * f, TEAL, -16, 22);
    chip(env, 'stays dry', [8.2, 6.4, 17.6], win(env, t, tRecess + 0.6, s9 - 0.2) * f, TEAL, -16, 22);
    say(env, win(env, t, s9 + 0.1, s10 - 0.1) * f, 'THREE OR FOUR MATERIALS', 'fighting each other look cheap', 'however much they cost', { kc: '#FF8A7A' });
    chip(env, 'too many', [12, 3.0, 23.2], win(env, t, tFight + 0.4, tCheap + 0.8) * f, RED, -16, 24);
    say(env, win(env, t, s10 + 0.1, to) * f, 'HEAVY CLADDING UP HIGH?', 'ask your engineer', 'how each material is fixed', { kc: '#9FE3D6' });
  }
  return { from, to, keys, update, draw, words: ['panels', 'plaster', 'accent', 'stone', 'texture', 'job', 'splashes', 'cheap', 'engineer'] };
}
