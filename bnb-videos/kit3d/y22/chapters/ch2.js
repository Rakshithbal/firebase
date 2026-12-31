// Y22 chapter 2 — Openings (S2_1–S2_5). The window and door openings glow as 3D blocks, then lift out of the wall and float aside; the area glow on the face
// gets its holes: "wall area − openings". Skip it: the openings brick up again in red ("too many bricks"), then drop away in teal. The column and lintels
// inside the wall tint pale: "no bricks here". Calculator board: openings field active, "not final yet? use your drawing · recalculate later".
import { W, chip, note, TEAL, RED, GREY } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { open: w('S2_1', 'openings'), doors: w('S2_1', 'doors'), wins: w('S2_1', 'windows'), gap: w('S2_1', 'gap'), s2: tl.start('S2_2'), size: w('S2_2', 'size'), away: w('S2_2', 'away'),
    s3: tl.start('S2_3'), minus: w('S2_3', 'minus'), needs: w('S2_3', 'needs'), skip: w('S2_3', 'skip'), many: w('S2_3', 'many'), s4: tl.start('S2_4'), col: w('S2_4', 'columns'), lin: w('S2_4', 'lintels'),
    either: w('S2_4', 'either'), s5: tl.start('S2_5'), draw: w('S2_5', 'drawing'), recalc: w('S2_5', 'recalculate') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.window, { s: 56, fx: 13.5, yaw: -0.35 })), HOLD(B.wins + 0.2, Object.assign({}, K.window, { s: 52, fx: 13.5, fy: 18, yaw: -0.2 })),
    HOLD(B.away + 0.4, Object.assign({}, K.front, { s: 40, yaw: -0.25, fy: 16, fz: 5 })), HOLD(B.s3 + 0.6, Object.assign({}, K.front, { s: 42, yaw: -0.1, fy: 18 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.front, { s: 50, yaw: 0.2, fx: 15.5, fz: 6 })), HOLD(B.s5 + 0.3, Object.assign({}, K.calc, { yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 82, yaw: -0.46 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const ba = 1 - P(t, B.minus + 0.4, B.minus + 1.0);
    C.openBlocks[0].set(P(t, B.wins - 0.3, B.wins + 0.1) * ba, P(t, B.away - 0.4, B.away + 1.0)); C.openBlocks[1].set(P(t, B.doors - 0.3, B.doors + 0.1) * ba, P(t, B.away - 0.2, B.away + 1.2));
    const back = P(t, B.skip - 0.2, B.skip + 0.5) * (1 - P(t, B.s4 - 0.9, B.s4 - 0.2));   // openings brick up again in red, then drop away (teal flash)
    C.wall.set(1, 1 - back, { openTint: t < B.s4 - 0.9 ? RED : TEAL, openTk: 0.75, conc: P(t, B.col - 0.3, B.col + 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)) });
    C.area.set(0.85 * P(t, B.s3 - 0.3, B.s3 + 0.2) * (1 - P(t, B.skip - 0.3, B.skip)), P(t, B.minus - 0.2, B.minus + 0.5));
    C.calc.set(P(t, B.s5 - 0.9, B.s5 - 0.1)); C.calc.redraw('c2', t > B.s5 - 0.6 ? 3 : -1, 3);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The openings', from + 0.4);
    const oa = 1 - P(t, B.s3 - 0.3, B.s3);
    chip(env, 'window', [9, C.at.YF - 0.4, C.at.WIN.z1 + 0.6], P(t, B.wins - 0.2, B.wins + 0.2) * (1 - P(t, B.away - 0.4, B.away)), BRAND.orange, 20, 24);
    chip(env, 'door', [18.5, C.at.YF - 0.4, C.at.DOOR.z1 + 0.6], P(t, B.doors - 0.2, B.doors + 0.2) * (1 - P(t, B.away - 0.4, B.away)), BRAND.orange, 20, 24);
    const a1 = P(t, B.size - 0.4, B.size) * oa;
    note(env, a1, 'EACH OPENING', [['you enter its size', INK], ['its area is taken away', BRAND.orange, P(t, B.away - 0.4, B.away)]]);
    const a2 = P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'THE AREA THAT NEEDS BRICKS', [['wall area \u2212 openings', BRAND.orange], ['skip it: too many bricks', RED, P(t, B.skip - 0.4, B.skip)]]);
    chip(env, 'extra bricks', [9, C.at.YF, C.at.WIN.z1 + 0.6], P(t, B.many - 0.3, B.many + 0.1) * (1 - P(t, B.s4 - 0.9, B.s4 - 0.5)), RED, 20, 24);
    chip(env, 'extra bricks', [18.5, C.at.YF, C.at.DOOR.z1 + 0.6], P(t, B.many - 0.2, B.many + 0.2) * (1 - P(t, B.s4 - 0.9, B.s4 - 0.5)), RED, 20, 24);
    const ca = 1 - P(t, B.s5 - 0.3, B.s5);
    chip(env, 'column', [14, C.at.YF, C.at.ZT + 0.3], P(t, B.col - 0.2, B.col + 0.2) * ca, '#7D7770', 16, 24);
    chip(env, 'lintel', [9, C.at.YF, C.at.LZ1 + 0.2], P(t, B.lin - 0.2, B.lin + 0.2) * ca, '#7D7770', 16, 24);
    chip(env, 'lintel', [18.5, C.at.YF, C.at.LZ1 + 0.2], P(t, B.lin - 0.1, B.lin + 0.3) * ca, '#7D7770', 16, 24);
    const a3 = P(t, B.col - 0.4, B.col) * ca;
    note(env, a3, 'CONCRETE PARTS', [['columns and lintels', INK], ['no bricks here', '#E9E4DA', P(t, B.either - 0.4, B.either)]]);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a4, 'FRAME SIZES NOT FINAL?', [['use your drawing', INK, P(t, B.draw - 0.4, B.draw)], ['recalculate when they are', TEAL, P(t, B.recalc - 0.4, B.recalc)]]);
  }
  return { from, to, keys, update, draw, words: ['openings', 'minus', 'skip', 'many', 'columns', 'lintels', 'recalculate'] };
};
