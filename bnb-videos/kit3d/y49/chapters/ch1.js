// Y49 chapter 1 — Grades (S1_1–S1_5). Two blank grade stands rise: "M20" and "M25", each with a blank RECIPE (cement · sand · stone rows, "—"); the
// richer one shows a thicker grey cement band (no ratio, no strength). S1_2 "M = mix", "the number: how strong it should become" (no figure). S1_3 the M25
// stand lights: "higher grade → richer recipe, more cement". S1_4 the SAMPLE structural drawing rises, its "grade · per drawing" callouts light; a grade
// tag flies from the drawing onto the slab and one onto the column, each glowing as it lands. S1_5 calculator board: GRADE active, "from your drawing".
// [VERIFY: "M" = mix and the number is linked to the target strength (no figures); higher grades usually use more cement; the grade list in the BNB
// calculator — engineer / BNB tool owner]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { grade: w('S1_1', 'grade'), m20: w('S1_1', 'm20'), m25: w('S1_1', 'm25'), s2: tl.start('S1_2'), mix: w('S1_2', 'mix'), number: w('S1_2', 'number'), strong: w('S1_2', 'strong'),
    s3: tl.start('S1_3'), higher: w('S1_3', 'higher'), richer: w('S1_3', 'richer'), more: w('S1_3', 'more'), s4: tl.start('S1_4'), feel: w('S1_4', 'feel'), eng: w('S1_4', 'engineer'), part: w('S1_4', 'part'),
    drawing: w('S1_4', 'drawing'), s5: tl.start('S1_5'), pick: w('S1_5', 'pick'), sets: w('S1_5', 'sets'), recipe: w('S1_5', 'recipe') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.stands, { s: 52, yaw: -0.25 })), HOLD(B.m20, Object.assign({}, K.stands, { s: 58, yaw: -0.1 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.stands, { s: 74, yaw: 0.05, fx: 11.4, tx: 1340 })), HOLD(B.higher, Object.assign({}, K.stands, { s: 74, yaw: -0.15, fx: 17.6, tx: 1180 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.drawing)), HOLD(B.part - 0.2, Object.assign({}, K.site, { s: 42, yaw: -0.2, fx: 14.5, fy: 24, fz: 4.5, tx: 1150, ty: 560 })),
    HOLD(B.s5, Object.assign({}, K.site, { s: 44, yaw: -0.05, fx: 14.5, fy: 24, fz: 4.5, tx: 1150, ty: 560 })), HOLD(B.pick, Object.assign({}, K.calc, { yaw: 0.25 })), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 82, yaw: 0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const sOut = P(t, B.s4 + 0.3, B.s4 + 1.0);
    C.stands.m20.set(P(t, B.m20 - 0.5, B.m20 + 0.2) * (1 - sOut)); C.stands.m25.set(P(t, B.m25 - 0.5, B.m25 + 0.2) * (1 - sOut));
    C.stands.m20.redraw('a' + (t > B.mix - 0.1 && t < B.s3), t > B.mix - 0.1 && t < B.s3 ? 1 : 0); C.stands.m25.redraw('b' + (t > B.higher - 0.1), t > B.higher - 0.1 ? 1 : 0);
    const da = P(t, B.s4 - 0.3, B.s4 + 0.4) * (1 - P(t, B.s5 + 0.5, B.s5 + 1.2)); C.drawing.set(da); C.drawing.redraw('d' + (t > B.eng), t > B.eng ? 1 : 0);
    const k1 = P(t, B.part - 0.3, B.part + 1.0), k2 = P(t, B.part + 0.2, B.part + 1.5);
    C.tags.slab.set(P(t, B.part - 0.5, B.part - 0.2) * (1 - P(t, B.pick, B.pick + 0.5)), k1); C.tags.column.set(P(t, B.part - 0.3, B.part) * (1 - P(t, B.pick, B.pick + 0.5)), k2);
    C.slab.set(1, U.bump(t, B.part + 1.1, 1.4)); C.column.set(1, U.bump(t, B.part + 1.6, 1.4));
    C.calc.set(P(t, B.pick - 0.6, B.pick + 0.1)); C.calc.redraw('c1' + (t > B.sets), t > B.sets ? -1 : 0, t > B.sets ? 1 : 0, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Grades', from + 0.4);
    const a1 = P(t, B.mix - 0.3, B.mix + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'THE NAME', [['M stands for mix', INK], ['the number: how strong it should become', INK, P(t, B.number - 0.3, B.number + 0.1)]], { w: 720 });
    const a2 = P(t, B.higher - 0.3, B.higher + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'HIGHER GRADE', [['a richer recipe', BRAND.orange, P(t, B.richer - 0.4, B.richer)], ['with more cement in it', INK, P(t, B.more - 0.4, B.more)]]);
    chip(env, 'more cement', C.stands.m25.top, P(t, B.more, B.more + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 6, 24);
    const a3 = P(t, B.feel - 0.3, B.feel + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'NOT BY FEEL', [['your structural engineer chooses it', INK, P(t, B.eng - 0.4, B.eng)], ['and it\u2019s on the drawing', TEAL, P(t, B.drawing - 0.4, B.drawing)]], { w: 680 });
    chip(env, 'slab', C.tags.slab.at, P(t, B.part + 1.0, B.part + 1.3) * (1 - P(t, B.s5, B.s5 + 0.3)), '#2F5F92', -40, 22);
    chip(env, 'column', C.tags.column.at, P(t, B.part + 1.5, B.part + 1.8) * (1 - P(t, B.s5, B.s5 + 0.3)), '#2F5F92', -40, 22);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a4, 'IN THE CALCULATOR', [['grade \u2192 mix', BRAND.orange], ['pick it, and it sets the recipe', INK, P(t, B.sets - 0.4, B.sets)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['grade', 'm20', 'm25', 'mix', 'number', 'strong', 'higher', 'richer', 'cement', 'engineer', 'drawing', 'recipe'] };
};
