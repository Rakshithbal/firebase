// Y34 chapter 5 — Checking quotes (S5_1–S5_5). A dark-glass board "SAMPLE QUOTE · FOR ILLUSTRATION" rises: one vague line "Cement — as required"
// glows red; it splits into three teal lines (plaster · masonry · concrete, quantities blank); calculator results slide in beside each line ("compare"),
// the masonry line flags orange "ask how". S5_5: the camera turns to the three jobs: "your engineer can check it against the drawing". No numbers.
// [VERIFY: estimating cement quantity from the drawing for quote checks — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { result: w('S5_1', 'result'), quote: w('S5_1', 'quote'), s2: tl.start('S5_2'), required: w('S5_2', 'required'), nothing: w('S5_2', 'nothing'),
    s3: tl.start('S5_3'), each: w('S5_3', 'each'), plaster: w('S5_3', 'plaster'), masonry: w('S5_3', 'masonry'), concrete: w('S5_3', 'concrete'), sep: w('S5_3', 'separately'),
    s4: tl.start('S5_4'), compare: w('S5_4', 'compare'), higher: w('S5_4', 'higher'), ask: w('S5_4', 'ask'), s5: tl.start('S5_5'), eng: w('S5_5', 'engineer'), drawing: w('S5_5', 'drawing') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.quote, { s: 74, yaw: -0.3, pitch: 1.25 })), HOLD(B.s2, Object.assign({}, K.quote, { s: 86, yaw: -0.18 })), HOLD(B.nothing, Object.assign({}, K.quote, { s: 92, yaw: -0.1 })),
    HOLD(B.s3 + 0.4, Object.assign({}, K.quote, { s: 86, yaw: 0.12 })), HOLD(B.s4 + 0.2, Object.assign({}, K.quote, { s: 90, yaw: -0.05 })), HOLD(B.higher, Object.assign({}, K.quote, { s: 96, yaw: 0.1 })),
    HOLD(B.s5 + 0.1, Object.assign({}, K.jobs, { s: 46, yaw: -0.25, fy: 19, fz: 2.6 })), HOLD(to + 0.6, Object.assign({}, K.jobs, { s: 48, yaw: -0.1, fy: 19, fz: 2.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.quote.set(P(t, from + 0.2, B.quote) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.4)));
    const sp = P(t, B.each - 0.3, B.plaster + 0.2), rs = P(t, B.compare - 0.3, B.compare + 1.2), fl = P(t, B.higher - 0.2, B.higher + 0.2);
    C.quote.redraw('q' + Math.round(sp * 20) + '|' + Math.round(rs * 30) + '|' + (fl > 0.5), sp, rs, fl);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Checking your quote', from + 0.4);
    const a1 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'A VAGUE LINE', [['\u201Ccement, as required\u201D', RED, P(t, B.required - 0.5, B.required)], ['gives you nothing to check', INK, P(t, B.nothing - 0.4, B.nothing)]]);
    const a2 = P(t, B.each - 0.3, B.each + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'ASK FOR EACH JOB SEPARATELY', [['plaster \u00B7 masonry \u00B7 concrete', TEAL, P(t, B.plaster - 0.3, B.concrete)]]);
    const a3 = P(t, B.compare - 0.3, B.compare + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'COMPARE EACH LINE', [['with your calculator result', INK], ['much higher? ask how', BRAND.orange, P(t, B.higher - 0.4, B.higher)]]);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a4, 'YOUR ENGINEER', [['can check it against the drawing', TEAL, P(t, B.drawing - 0.6, B.drawing)]]);
    const ja = P(t, B.drawing - 0.2, B.drawing + 0.2) * f;
    chip(env, 'plaster', C.plaster.top, ja, TEAL, 10, 22); chip(env, 'masonry', C.course.top, ja, TEAL, 10, 22); chip(env, 'concrete', C.slab.top, ja, TEAL, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['quote', 'required', 'nothing', 'each', 'separately', 'compare', 'higher', 'engineer', 'drawing'] };
};
