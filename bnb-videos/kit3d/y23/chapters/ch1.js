// Y23 chapter 1 — Grades (S1_1–S1_9). A big cut-away bar spins slowly: teal hard outer ring ("hard skin") and orange core ("flexible core").
// Then the three bundles with BLANK grade tags; an orange "?" letter chip clicks onto the middle tag ("ask your engineer"); the myth card
// "higher grade = always better?" in red; a SAMPLE drawing unrolls on a slanted table and its "steel grade · as per design" box lights orange.
// [VERIFY: TMT explanation, grade number meaning, suffix letters, higher grade not automatically better — engineer]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), treated: w('S1_1', 'thermomechanically'), s2: tl.start('S1_2'), cooled: w('S1_2', 'cooled'), hard: w('S1_2', 'hard'), core: w('S1_2', 'core'),
    s3: tl.start('S1_3'), load: w('S1_3', 'load'), bend: w('S1_3', 'bend'), s4: tl.start('S1_4'), grades: w('S1_4', 'grades'), number: w('S1_4', 'number'), strength: w('S1_4', 'strength'),
    s5: tl.start('S1_5'), letters: w('S1_5', 'letters'), flex: w('S1_5', 'flexibility'), rust: w('S1_5', 'rust'), s6: tl.start('S1_6'), eng6: w('S1_6', 'engineer'),
    s7: tl.start('S1_7'), myth: w('S1_7', 'myth'), isnt: w('S1_7', "isn't"), less: w('S1_7', 'less'), one: w('S1_7', 'one'),
    s8: tl.start('S1_8'), drawing: w('S1_8', 'drawing'), buy: w('S1_8', 'buy'), s9: tl.start('S1_9'), dealer: w('S1_9', 'dealer'), sw: w('S1_9', 'switch') };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.cut, { s: 70, yaw: -0.5 })), HOLD(B.s2, K.cut), HOLD(B.s3 + 0.3, Object.assign({}, K.cut, { s: 84, yaw: -0.12 })),
    HOLD(B.s4 + 0.4, K.tags), HOLD(B.letters - 0.3, Object.assign({}, K.tags, { s: 80, fx: 15, fz: 2.0 })), HOLD(B.s6 + 1.2, Object.assign({}, K.tags, { s: 80, fx: 15, fz: 2.0, yaw: 0.1 })),
    HOLD(B.s7 + 0.4, Object.assign({}, K.bundles, { s: 28, yaw: -0.6 })), HOLD(B.s8 - 0.2, Object.assign({}, K.bundles, { s: 30, yaw: -0.3 })),
    HOLD(B.s8 + 1.0, K.drawing), HOLD(to + 0.6, Object.assign({}, K.drawing, { s: 80, yaw: 0.12 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const cutA = P(t, B.s1 - 0.2, B.s1 + 0.6) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.4));
    S.cutaway.set(cutA, (t - from) * 0.35, P(t, B.hard - 0.3, B.hard + 0.3), P(t, B.core - 0.3, B.core + 0.3));
    const drawA = P(t, B.s8 - 0.3, B.s8 + 0.4);
    S.bundles.forEach((b, i) => b.set({ a: 1, x: S.BX[i], q: i === 1 ? P(t, B.letters - 0.2, B.letters + 0.2) * (1 - P(t, B.s7 - 0.3, B.s7)) : 0, tone: U.bump(t, B.myth + 0.4, 0.5) * 0.6, tag: 1 - P(t, B.s8 - 0.6, B.s8 - 0.2) }));
    S.drawing.set(drawA, P(t, B.s8 + 0.1, B.drawing + 0.2), P(t, B.drawing - 0.1, B.drawing + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Grades', from + 0.4);
    note(env, P(t, B.treated - 0.4, B.treated) * (1 - P(t, B.s2 - 0.3, B.s2)), 'TMT', [['thermo-mechanically treated', INK]]);
    note(env, P(t, B.cooled - 0.4, B.cooled) * (1 - P(t, B.s3 - 0.3, B.s3)), 'HOT BAR, CONTROLLED COOLING', [['hard outer layer', TEAL, P(t, B.hard - 0.3, B.hard)], ['softer, flexible core', BRAND.orange, P(t, B.core - 0.3, B.core)]], { sub: '[VERIFY with your engineer]' });
    const ca = (1 - P(t, B.s4 - 0.4, B.s4));
    chip(env, 'hard skin', S.cutaway.ringPt, P(t, B.hard, B.hard + 0.3) * ca, TEAL, 20, 24, 110);
    chip(env, 'flexible core', S.cutaway.corePt, P(t, B.core, B.core + 0.3) * ca, BRAND.orange, -10, 24);
    note(env, P(t, B.load - 0.4, B.load) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THAT MIX', [['carries load', INK], ['bends a little before it breaks', BRAND.orange, P(t, B.bend - 0.3, B.bend)]]);
    note(env, P(t, B.grades - 0.4, B.grades) * (1 - P(t, B.s5 - 0.3, B.s5)), 'SOLD IN GRADES', [['the number shows the strength', INK, P(t, B.number - 0.3, B.number)], ['the bar is made for', INK, P(t, B.strength - 0.3, B.strength)]]);
    S.bundles.forEach((b, i) => chip(env, 'grade: ?', b.tagTop(), P(t, B.grades + i * 0.2, B.grades + 0.3 + i * 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F5F92', 10, 22));
    note(env, P(t, B.letters - 0.4, B.letters) * (1 - P(t, B.s6 - 0.3, B.s6)), 'EXTRA LETTERS', [['usually a different property', INK], ['more flexibility · less rust', BRAND.orange, P(t, B.flex - 0.3, B.flex)]], { sub: '[VERIFY with your engineer]' });
    chip(env, 'ask your engineer', S.bundles[1].tagTop(), P(t, B.eng6 - 0.3, B.eng6 + 0.1) * (1 - P(t, B.s7 - 0.3, B.s7)), BRAND.orange, 20, 26);
    const am = P(t, B.myth - 0.4, B.myth) * (1 - P(t, B.s8 - 0.3, B.s8));
    note(env, am, 'MYTH', [['higher grade = always better?', '#FFD2CA'], ['the design is made for one grade', INK, P(t, B.one - 0.4, B.one)]], { kc: '#FF8A7A', w: 660 });
    if (am > 0) { ctx.save(); ctx.globalAlpha *= am; cross(ctx, 640, 400, P(t, B.isnt, B.isnt + 0.3), RED, 1.2); ctx.restore(); }
    note(env, P(t, B.drawing - 0.4, B.drawing) * (1 - P(t, B.s9 - 0.3, B.s9)), 'YOUR ENGINEER PICKS THE GRADE', [['buy what the drawing says', BRAND.orange, P(t, B.buy - 0.3, B.buy)]], { w: 640 });
    chip(env, 'grade: as per design', S.drawing.gradePt(), P(t, B.drawing + 0.1, B.drawing + 0.4) * f, BRAND.orange, 120, 26);
    note(env, P(t, B.dealer - 0.4, B.dealer) * f, 'DEALER SUGGESTS ANOTHER GRADE?', [['ask your engineer first', TEAL, P(t, B.sw - 0.6, B.sw - 0.2)]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['thermomechanically', 'hard', 'core', 'bend', 'grades', 'strength', 'letters', 'engineer', 'myth', "isn't", 'drawing', 'switch'] };
};
