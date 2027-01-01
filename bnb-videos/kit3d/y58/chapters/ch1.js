// Y58 chapter 1 — Plot and setbacks (S1_1–S1_4). The house sinks to the bare square plot; orange setback strips peel in (front, sides, back) + the
// 3D board "set by your local authority"; S1_2 a full-cover block rises inside the line ("rules may also limit cover") and the thin ring of open land
// around it flashes red ("hard to use"); S1_3 the buildable area glows with a dashed line, "you don't have to build on every foot": the block steps back;
// S1_4 the thin green ring strips slide together into one bigger garden piece on the side (teal chip), 3D board "the idea: gather the open space".
// No setback sizes, coverage or figures anywhere.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { square: w('S1_1', 'square'), shrink: w('S1_1', 'shrink'), auth: w('S1_1', 'authority'), setbacks: w('S1_1', 'setbacks'), front: w('S1_1', 'front'), sides: w('S1_1', 'sides'), back: w('S1_1', 'back'),
    s2: tl.start('S1_2'), cover: w('S1_2', 'cover'), thin: w('S1_2', 'thin'), four: w('S1_2', 'four'), hard: w('S1_2', 'hard'),
    s3: tl.start('S1_3'), eng: w('S1_3', 'engineer'), build: w('S1_3', 'buildable'), inside: w('S1_3', 'inside'), every: w('S1_3', 'every'),
    s4: tl.start('S1_4'), gathered: w('S1_4', 'gathered'), useful: w('S1_4', 'useful'), strips: w('S1_4', 'strips') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 15.4, yaw: -0.5 })), HOLD(B.setbacks - 0.2, Object.assign({}, C.top, { s: 15.4, yaw: -0.3 })),
    HOLD(B.setbacks + 1.0, Object.assign({}, C.wide, { s: 14.5, yaw: 0.35, pitch: 0.9, tx: 1150 })), HOLD(B.back + 0.6, Object.assign({}, C.wide, { s: 14.5, yaw: 0.5, pitch: 0.9, tx: 1150 })),
    HOLD(B.s2 + 0.6, P.boardCam(P.boards.authority, { yaw: 0.1 })), HOLD(B.cover - 0.3, P.boardCam(P.boards.authority, { yaw: -0.05 })),
    HOLD(B.cover + 0.9, Object.assign({}, C.hero, { s: 13.9, yaw: -0.75, pitch: 1.0, tx: 1200, fz: 3 })), HOLD(B.s3 - 0.2, Object.assign({}, C.hero, { s: 13.9, yaw: -0.6, pitch: 1.0, tx: 1200, fz: 3 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.top, { s: 15.4, yaw: -0.2, tx: 1180 })), HOLD(B.s4 - 0.2, Object.assign({}, C.top, { s: 15.4, yaw: -0.35, tx: 1180 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.hero, { s: 14.2, yaw: -0.95, pitch: 0.98, tx: 1200, fx: 24 })), HOLD(to - 2.0, Object.assign({}, C.hero, { s: 14.2, yaw: -1.05, pitch: 0.98, tx: 1200, fx: 24 })),
    HOLD(to - 0.7, P.boardCam(P.boards.gather, { yaw: -0.25 })), HOLD(to + 0.3, P.boardCam(P.boards.gather, { yaw: -0.32 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.houses.A.build(1 - pr(t, from + 0.4, B.shrink));
    const ringRed = win(env, t, B.thin, B.s3 + 0.4, 0.4);
    const sa = 1 - 0.55 * pr(t, B.gathered, B.gathered + 0.8);
    const col = ringRed > 0.5 ? RED : undefined;
    P.strips.front.set(pr(t, B.front - 0.3, B.front + 0.3), sa, col); P.strips.left.set(pr(t, B.sides - 0.3, B.sides + 0.3), sa, col); P.strips.right.set(pr(t, B.sides - 0.1, B.sides + 0.5), sa, col); P.strips.back.set(pr(t, B.back - 0.3, B.back + 0.3), sa, col);
    P.boards.authority.set(pr(t, B.auth - 0.4, B.auth + 0.2) * (1 - pr(t, B.cover + 0.1, B.cover + 0.5)));
    // full-cover block (rules may limit cover) → steps back to the house footprint ("don't have to build on every foot")
    const mp = pr(t, B.cover - 0.2, B.cover + 0.6) * (1 - pr(t, to - 1.0, to - 0.5));
    P.massing.set(mp, 'full', 'hero', pr(t, B.every - 0.2, B.every + 1.0), { op: 0.92 });
    P.buildable.set(pr(t, B.build - 0.2, B.build + 0.5) * (1 - pr(t, B.every, B.every + 0.6)), 1); P.buildLine.set(pr(t, B.build, B.build + 1.4));
    P.gather.set(pr(t, B.s4 - 0.6, B.s4), pr(t, B.gathered - 0.2, B.gathered + 1.6));
    P.boards.gather.set(pr(t, to - 0.9, to - 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Plot and setbacks', from + 0.4);
    const sa = win(env, t, B.front, B.s2 + 0.6) * f; chip(env, 'front', [20, 6, 0.6], sa, BRAND.orange); chip(env, 'side', [1.8, 26, 0.6], sa * pr(t, B.sides, B.sides + 0.3), BRAND.orange);
    chip(env, 'side', [38.2, 26, 0.6], sa * pr(t, B.sides + 0.2, B.sides + 0.5), BRAND.orange); chip(env, 'back', [20, 38.8, 0.6], sa * pr(t, B.back, B.back + 0.3), BRAND.orange);
    gcard(env, win(env, t, B.setbacks - 0.3, B.s2 + 0.2) * f, 'SETBACKS', [['open space around the house', INK], ['[set by your local authority]', BRAND.orange, pr(t, B.auth - 0.3, B.auth)]], { size: 42 });
    gcard(env, win(env, t, B.cover - 0.3, B.s3) * f, 'RULES MAY ALSO LIMIT', [['how much of the plot you cover', INK], ['a thin ring on all four sides', RED, pr(t, B.thin - 0.3, B.thin)]], { size: 42 });
    chip(env, 'hard to use', [20, 6.5, 0.8], win(env, t, B.hard - 0.2, B.s3 + 0.4) * f, RED, 26); chip(env, 'hard to use', [38.2, 26, 0.8], win(env, t, B.hard, B.s3 + 0.4) * f, RED, 24);
    chip(env, 'buildable area', [20, 25, 1.2], win(env, t, B.build + 0.2, B.every) * f, BRAND.orange, 26);
    gcard(env, win(env, t, B.inside - 0.3, B.s4) * f, 'INSIDE THE LINE', [['you don\u2019t have to build', INK], ['on every foot', BRAND.orange, pr(t, B.every - 0.3, B.every)]], { size: 44 });
    chip(env, 'one useful piece', [34, 26, 1.2], win(env, t, B.useful - 0.2, to - 0.7) * f, TEAL, 26);
    gcard(env, win(env, t, B.gathered - 0.3, to - 0.7) * f, 'GATHER IT', [['one bigger, useful piece', TEAL], ['not more thin strips', INK, pr(t, B.strips - 0.5, B.strips - 0.1)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['square', 'setbacks', 'authority', 'cover', 'thin', 'hard', 'buildable', 'engineer', 'gathered', 'useful'] };
};
