// Y22 chapter 1 — Inputs (S1_1–S1_5). Orange tape lines run along the wall's length and up its height ("you enter" chips); the face fills with a soft
// orange glow: "length × height = area". The camera turns to the wall's edge (thickness), a thin partition and a thick outer wall slide in side by side.
// Calculator board: length / height ticked, thickness active ("from your drawing", "many walls: one by one"); ft / m chips clash in red, one unit in teal.
import { W, chip, note, TEAL, RED, GREY } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { len: w('S1_1', 'length'), hgt: w('S1_1', 'height'), s2: tl.start('S1_2'), mul: w('S1_2', 'multiply'), area: w('S1_2', 'area'), face: w('S1_2', 'face'),
    s3: tl.start('S1_3'), thick: w('S1_3', 'thickness'), part: w('S1_3', 'partition'), outer: w('S1_3', 'outer'), diff: w('S1_3', 'different'), same: w('S1_3', 'same'),
    s4: tl.start('S1_4'), draw: w('S1_4', 'drawing'), many: w('S1_4', 'many'), one: w('S1_4', 'one'), s5: tl.start('S1_5'), unit: w('S1_5', 'unit'), mix: w('S1_5', 'mixing'), wrong: w('S1_5', 'wrong') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 42, yaw: -0.3, fy: 18 })), HOLD(B.len + 0.2, Object.assign({}, K.front, { s: 43, yaw: -0.2, fy: 18, fz: 4.4 })),
    HOLD(B.face + 0.4, Object.assign({}, K.front, { s: 44, yaw: -0.05, fy: 18, fz: 4.4 })),
    HOLD(B.thick + 0.2, K.edge), HOLD(B.part - 0.2, Object.assign({}, K.twins, { s: 56 })), HOLD(B.same + 0.4, Object.assign({}, K.twins, { s: 58, yaw: -0.15 })),
    HOLD(B.s4 + 0.4, K.calc), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 80, yaw: -0.46 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const tf = 1 - P(t, B.s3 - 0.2, B.s3 + 0.4);
    C.tapes.length.set(P(t, B.len - 0.3, B.len + 0.9) * tf); C.tapes.height.set(P(t, B.hgt - 0.3, B.hgt + 0.9) * tf);
    C.area.set(0.9 * P(t, B.mul - 0.2, B.area + 0.3) * tf);
    const tw = 1 - P(t, B.s4 + 0.2, B.s4 + 0.9); C.twins.set(P(t, B.part - 0.4, B.part + 0.3) * tw, P(t, B.outer - 0.4, B.outer + 0.5) * tw);
    C.calc.set(P(t, B.s4 - 0.6, B.s4 + 0.2));
    const active = t < B.s5 ? 2 : -1, done = t < B.s5 ? 2 : 3; C.calc.redraw('c1' + active + done, active, done);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'The inputs', from + 0.4);
    const ta = 1 - P(t, B.s2 - 0.2, B.s2 + 0.2);
    chip(env, 'length \u00B7 you enter', C.tapes.length.mid, P(t, B.len + 0.3, B.len + 0.7) * ta, BRAND.orange, 34, 24);
    chip(env, 'height \u00B7 you enter', C.tapes.height.mid, P(t, B.hgt + 0.3, B.hgt + 0.7) * ta, BRAND.orange, 0, 24, -130);
    const a1 = P(t, B.mul - 0.4, B.mul) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'WALL AREA', [['length \u00D7 height', INK], ['= the face you cover with bricks', BRAND.orange, P(t, B.area - 0.4, B.area)]]);
    const a2 = P(t, B.thick - 0.3, B.thick + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'THEN THE THICKNESS', [['same face', INK, P(t, B.same - 0.5, B.same)], ['very different number of bricks', BRAND.orange, P(t, B.diff - 0.4, B.diff)]]);
    const ca = 1 - P(t, B.s4 - 0.3, B.s4);
    chip(env, 'thin partition', [7.5, 12, 4.8], P(t, B.part, B.part + 0.3) * ca, '#2F5F92', 10, 24);
    chip(env, 'thick outer wall', [13.1, 12, 4.8], P(t, B.outer, B.outer + 0.3) * ca, '#2F5F92', 10, 24);
    const a3 = P(t, B.draw - 0.5, B.draw - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'THICKNESS', [['take it from your drawing', INK], ['many walls? enter them one by one', INK, P(t, B.many - 0.4, B.many)]]);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a4, 'ONE UNIT THROUGHOUT', [['mixing feet and metres', RED, P(t, B.mix - 0.4, B.mix)], ['= a wrong order', RED, P(t, B.wrong - 0.4, B.wrong)]]);
    const clash = P(t, B.mix - 0.3, B.mix + 0.1), fix = P(t, B.wrong + 0.6, B.wrong + 1.0);
    chip(env, 'ft', [25.2, 12.5, 8.4], clash * (1 - fix) * f, RED, 0, 30, -90);
    chip(env, 'm', [25.2, 12.5, 8.4], clash * (1 - fix) * f, RED, 0, 30, 90);
    chip(env, 'one unit', [25.2, 12.5, 8.4], fix * f, TEAL, 0, 30);
    void GREY;
  }
  return { from, to, keys, update, draw, words: ['length', 'height', 'area', 'thickness', 'drawing', 'unit', 'wrong'] };
};
