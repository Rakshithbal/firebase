// Y34 chapter 2 — Mix ratio (S2_1–S2_5). A "parts" row of 3D cubes: one grey cement cube, then sand cubes that fade into ghosts (counts left blank,
// "[ratio · from your engineer]"); for concrete a stone row joins. Each job gets its own ratio (chips on the three jobs, "your engineer chooses").
// "Adds up all the parts": the share bar (the dry volume as one block) slices into cement / sand / stone and the grey slice glows orange ("cement's
// share"). "A richer mix": the row swaps to fewer sand cubes and the grey slice grows thicker. Calculator board: MIX RATIO active ("not a guess").
// [VERIFY: ratios differ for plaster, mortar and concrete and are chosen by the engineer; the calculator takes cement's share of the total parts — BNB tool owner / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { ratio: w('S2_1', 'ratio'), parts: w('S2_1', 'parts'), cement: w('S2_1', 'cement'), sand: w('S2_1', 'sand'), conc: w('S2_1', 'concrete'), stone: w('S2_1', 'stone'),
    s2: tl.start('S2_2'), diff: w('S2_2', 'different'), eng: w('S2_2', 'engineer'), s3: tl.start('S2_3'), adds: w('S2_3', 'adds'), takes: w('S2_3', 'takes'), share: w('S2_3', "cement's"), dry: w('S2_3', 'dry'),
    s4: tl.start('S2_4'), richer: w('S2_4', 'richer'), fewer: w('S2_4', 'fewer'), more: w('S2_4', 'more'), s5: tl.start('S2_5'), enter: w('S2_5', 'enter'), guess: w('S2_5', 'guess') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.parts, { s: 56, yaw: -0.4 })), HOLD(B.sand, Object.assign({}, K.parts, { s: 62, yaw: -0.25 })), HOLD(B.stone - 0.2, Object.assign({}, K.parts, { s: 58, yaw: -0.1, fy: 12, pitch: 1.0 })),
    HOLD(B.s2 + 0.4, Object.assign({}, K.jobs, { s: 42, yaw: -0.3, fy: 17.5, fz: 2.4 })), HOLD(B.eng, Object.assign({}, K.jobs, { s: 44, yaw: -0.15, fy: 17.5, fz: 2.4 })),
    HOLD(B.adds - 0.2, Object.assign({}, K.share)), HOLD(B.share, Object.assign({}, K.share, { s: 66, yaw: -0.35 })),
    HOLD(B.richer, Object.assign({}, K.parts, { s: 46, yaw: -0.2, fx: 14.5, fy: 10, fz: 1.2 })), HOLD(B.s5 + 0.2, Object.assign({}, K.calc, { yaw: 0.25 })), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 82, yaw: 0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const rowOut = P(t, B.adds - 0.3, B.adds + 0.4), richIn = P(t, B.richer - 0.3, B.richer + 0.5);
    C.parts.sand.set(P(t, B.parts - 0.5, B.sand + 0.8) * (1 - rowOut), U.bump(t, B.cement + 0.2, 1.0));
    C.parts.stone.set(P(t, B.stone - 0.4, B.stone + 0.9) * (1 - rowOut));
    C.parts.rich.set(richIn * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)), P(t, B.more - 0.3, B.more + 0.3));
    const sa = P(t, B.adds - 0.2, B.adds + 0.8) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3));
    C.share.set(sa, P(t, B.takes - 0.2, B.takes + 0.5), P(t, B.share - 0.3, B.share + 0.3), P(t, B.more - 0.4, B.more + 0.6), 1 - P(t, B.richer - 0.2, B.richer + 0.6));
    C.calc.set(P(t, B.s5 - 0.6, B.s5 + 0.2)); C.calc.redraw('c2', -1, 2, 2);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The mix ratio', from + 0.4);
    const a1 = P(t, B.parts - 0.3, B.parts + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'WRITTEN AS PARTS', [['one part cement', INK, P(t, B.cement - 0.4, B.cement)], ['to so many parts sand', INK, P(t, B.sand - 0.4, B.sand)], ['+ stone, for concrete', '#B9C4D2', P(t, B.stone - 0.4, B.stone)]]);
    const ca = 1 - P(t, B.s2 - 0.3, B.s2);
    chip(env, 'cement', C.parts.at.cement, P(t, B.cement, B.cement + 0.3) * ca, BRAND.orange, 10, 24);
    chip(env, 'ratio \u00B7 from your engineer', C.parts.at.sandEnd, P(t, B.sand + 0.4, B.sand + 0.8) * ca, '#2F5F92', 10, 24);
    chip(env, 'stone (concrete)', C.parts.at.stone, P(t, B.stone + 0.3, B.stone + 0.7) * ca, '#2F5F92', 10, 22);
    const a2 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'A DIFFERENT RATIO PER JOB', [['your engineer chooses it', TEAL, P(t, B.eng - 0.4, B.eng)]]);
    const ja = P(t, B.diff - 0.3, B.diff + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    chip(env, 'plaster \u00B7 its ratio', C.plaster.top, ja, '#2F5F92', 10, 22); chip(env, 'mortar \u00B7 its ratio', C.course.top, ja, '#2F5F92', 10, 22); chip(env, 'concrete \u00B7 its ratio', C.slab.top, ja, '#2F5F92', 10, 22);
    const a3 = P(t, B.adds - 0.3, B.adds + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'ADD UP ALL THE PARTS', [['then take', INK, P(t, B.takes - 0.4, B.takes)], ['cement\u2019s share of the dry volume', BRAND.orange, P(t, B.share - 0.4, B.share)]]);
    chip(env, 'cement\u2019s share', C.share.at.cement, P(t, B.share, B.share + 0.3) * (1 - P(t, B.richer - 0.3, B.richer)), BRAND.orange, 10, 26);
    const a4 = P(t, B.richer - 0.3, B.richer + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'A RICHER MIX', [['fewer parts of sand', INK, P(t, B.fewer - 0.4, B.fewer)], ['= more cement, same wall', BRAND.orange, P(t, B.more - 0.4, B.more)]]);
    chip(env, 'thicker cement share', C.share.at.cement, P(t, B.more, B.more + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), BRAND.orange, 10, 24);
    const a5 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a5, 'ENTER THE RATIO', [['from your engineer', TEAL, P(t, B.enter - 0.3, B.enter + 0.1)], ['not a guess', RED, P(t, B.guess - 0.4, B.guess)]]);
  }
  return { from, to, keys, update, draw, words: ['ratio', 'parts', 'cement', 'sand', 'stone', 'different', 'engineer', "cement's", 'share', 'richer', 'more', 'guess'] };
};
