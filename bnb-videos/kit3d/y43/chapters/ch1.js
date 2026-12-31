// Y43 chapter 1 — The formula (S1_1–S1_6). A big bar end on a stand; its face slices open into a glowing circle; an orange diameter line draws across
// ("diameter · mm"); the line copies itself into a square on the circle ("× itself"); headline card "diameter × diameter ÷ 162 = kg per metre".
// The circle stretches into a one-metre bar segment with a BLANK "kg per metre" tag; where 162 comes from (circle area + how heavy steel is) in words;
// then a thin and a slightly thicker bar side by side — the thicker one's tag swells. [VERIFY: BNB calculator uses d² ÷ 162 (d in mm) — BNB tool owner / engineer]
import { W, chip, note, GREY } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), rule: w('S1_1', 'rule'), s2: tl.start('S1_2'), dia: w('S1_2', 'diameter'), mm: w('S1_2', 'millimetres'), mul: w('S1_2', 'multiply'), itself: w('S1_2', 'itself'),
    div: w('S1_2', 'divide'), s3: tl.start('S1_3'), weight: w('S1_3', 'weight'), metre: w('S1_3', 'metre'), kg: w('S1_3', 'kilograms'), s4: tl.start('S1_4'), cyl: w('S1_4', 'cylinder'),
    s5: tl.start('S1_5'), area: w('S1_5', 'area'), heavy: w('S1_5', 'heavy'), folds: w('S1_5', 'folds'), single: w('S1_5', 'single'), s6: tl.start('S1_6'), sq: w('S1_6', 'squared'), thicker: w('S1_6', 'thicker'), lot: w('S1_6', 'lot') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.section, { s: 60, yaw: -0.45 })), HOLD(B.rule, K.section), HOLD(B.dia - 0.2, K.face), HOLD(B.div + 0.3, Object.assign({}, K.face, { s: 90, yaw: -0.2 })),
    HOLD(B.weight - 0.2, K.segment), HOLD(B.s4 + 0.3, Object.assign({}, K.segment, { s: 60, yaw: -0.12, fx: 15 })), HOLD(B.s5 + 0.5, Object.assign({}, K.segment, { s: 64, yaw: -0.02, fx: 14 })),
    HOLD(B.s6 + 0.2, K.twins), HOLD(to + 0.6, Object.assign({}, K.twins, { s: 56, yaw: -0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const gone = P(t, B.s6 - 0.5, B.s6);
    C.section.set(P(t, from + 0.2, B.rule) * (1 - gone), P(t, B.dia - 0.4, B.dia + 0.3), P(t, B.dia, B.mm + 0.4), P(t, B.mul - 0.1, B.itself + 0.5), P(t, B.weight - 0.3, B.metre + 0.2));
    C.segTag.redraw('k'); C.segTag.set(P(t, B.kg - 0.4, B.kg + 0.1) * (1 - gone), C.section.segEnd.map((v, i) => v + [0.9, 0, 2.4][i]), 1, -0.25, 1.6);
    C.twins.set(P(t, B.s6 - 0.3, B.s6 + 0.3), P(t, B.thicker - 0.4, B.thicker + 0.2), P(t, B.thicker, B.thicker + 0.4), P(t, B.lot - 0.3, B.lot + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'The formula', from + 0.4);
    const pre = 1 - P(t, B.weight - 0.3, B.weight);
    chip(env, 'diameter \u00B7 mm', C.section.lineEnd(), P(t, B.mm - 0.2, B.mm + 0.2) * pre, BRAND.orange, -10, 24, 110);
    chip(env, '\u00D7 itself', C.section.top, P(t, B.itself - 0.1, B.itself + 0.2) * pre, BRAND.orange, 10, 26);
    const a1 = P(t, B.div - 0.3, B.div + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a1, "THE CALCULATOR'S RULE", [['diameter \u00D7 diameter \u00F7 162', INK], ['= kg per metre', BRAND.orange, P(t, B.weight - 0.2, B.weight + 0.2)]], { sub: 'diameter in millimetres', w: 640 });
    chip(env, 'one metre of bar', C.section.segEnd.map((v, i) => v - [7, 0, 0][i]), P(t, B.metre, B.metre + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 40, 24);
    const a2 = P(t, B.cyl - 0.3, B.cyl + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a2, 'WHERE 162 COMES FROM', [['the area of the circle', INK, P(t, B.area - 0.4, B.area)], ['+ how heavy steel is \u2192 one number', BRAND.orange, P(t, B.heavy - 0.4, B.heavy)]], { sub: 'a bar is a long cylinder of steel', w: 660 });
    const a3 = P(t, B.sq - 0.4, B.sq) * f;
    note(env, a3, 'THE DIAMETER IS SQUARED', [['a slightly thicker bar', INK, P(t, B.thicker - 0.4, B.thicker)], ['weighs a lot more', BRAND.orange, P(t, B.lot - 0.4, B.lot)]]);
    chip(env, 'a little thicker', C.twins.tagAt(1).map((v, i) => v - [8.5, 0, 0.6][i]), P(t, B.thicker, B.thicker + 0.3) * f, '#2F5F92', 30, 24);
    void GREY;
  }
  return { from, to, keys, update, draw, words: ['rule', 'diameter', 'itself', 'divide', 'metre', 'kilograms', 'cylinder', 'area', 'heavy', 'squared', 'thicker', 'lot'] };
};
