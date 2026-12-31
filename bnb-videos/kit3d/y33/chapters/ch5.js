// Y33 chapter 5 — Products (S5_1–S5_8). Blank tins, a roll and a mixing bucket pop up in front of the house; "different areas": a tin drops onto the
// open terrace under a hot orange sun and glows red; two tins pour into one bucket and a red spark shows where they meet; "instructions" card;
// shortcuts: a jug pours extra water into the bucket (red ring), one thick coat cracks (red) beside thin coats stacking (teal), footprints appear on
// the terrace coat (red); "keep the tins and the bill": bill + WARRANTY · SAMPLE boards rise (teal); a card links to the waterproofing solutions video.
// [VERIFY: products differ by area / some don't suit exposed terraces; compatibility; effects of extra water, fewer thicker coats, early foot traffic; warranty coverage — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { wrongP: w('S5_1', 'wrong'), s2: tl.start('S5_2'), types: w('S5_2', 'types'), bathroom: w('S5_2', 'bathroom'), open: w('S5_2', 'open'), sun: w('S5_2', 'sun'),
    s3: tl.start('S5_3'), two: w('S5_3', 'two'), together: w('S5_3', 'together'), meet: w('S5_3', 'meet'), s4: tl.start('S5_4'), mix: w('S5_4', 'mix'), protect: w('S5_4', 'protect'),
    s5: tl.start('S5_5'), water: w('S5_5', 'water'), thick: w('S5_5', 'thick'), coats: w('S5_5', 'coats'), walking: w('S5_5', 'walking'), readyW: w('S5_5', "it's"),
    s6: tl.start('S5_6'), weaken: w('S5_6', 'weaken'), s7: tl.start('S5_7'), tins: w('S5_7', 'tins'), bill: w('S5_7', 'bill'), warranty: w('S5_7', 'warranty'), covered: w('S5_7', 'covered'),
    s8: tl.start('S5_8'), solutions: w('S5_8', 'solutions') };
  const keys = [HOLD(from + 0.6, cam(K.props, { s: 30, yaw: -0.2 })), HOLD(B.s2 + 0.2, cam(K.top, { s: 22, yaw: -0.3, fz: 11 })), HOLD(B.s3 + 0.1, cam(K.props, { s: 40, fx: 15, fy: 9.2, fz: 1.4, yaw: 0.05, pitch: 1.08, ty: 580 })),
    HOLD(B.s4 + 0.3, cam(K.props, { s: 34, yaw: 0.1 })), HOLD(B.water - 0.5, cam(K.props, { s: 40, fx: 16.8, fy: 9.2, fz: 1.4, yaw: -0.1, pitch: 1.08, ty: 580 })), HOLD(B.thick - 0.3, cam(K.props, { s: 40, fx: 23.7, fy: 9.4, fz: 1.0, yaw: 0.1, pitch: 1.08, ty: 580 })),
    HOLD(B.walking - 0.4, cam(K.terrace, { s: 40, yaw: -0.2 })), HOLD(B.s7 + 0.2, cam(K.props, { s: 40, fx: 11.5, fy: 4, fz: 2, yaw: -0.05 })), HOLD(B.s8 + 0.2, cam(K.props, { s: 30, yaw: 0.15, fy: 7 })),
    HOLD(to + 0.5, cam(K.props, { s: 28, yaw: 0.05, fy: 7 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    C.coatT.set(1); C.coatB.set(1); C.fillet.set(1, 1); C.upturn.set(1);
    C.tins.set(P(t, from + 0.6, from + 1.8) * f); C.bucket.set(P(t, B.s3 - 0.4, B.s3 + 0.2) * f);
    C.sun.set(P(t, B.sun - 0.5, B.sun + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)), t); C.terraceTin.set(P(t, B.open - 0.5, B.open + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)), P(t, B.sun - 0.2, B.sun + 0.3));
    C.pour.set(P(t, B.two - 0.3, B.two + 0.3) * (1 - P(t, B.s4, B.s4 + 0.5)), P(t, B.two + 0.2, B.together), P(t, B.together - 0.2, B.together + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)));
    C.spark.set(P(t, B.meet - 0.2, B.meet + 0.2) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.6)), t);
    C.jugMix.set(P(t, B.water - 0.5, B.water) * (1 - P(t, B.thick - 0.4, B.thick)), P(t, B.water - 0.1, B.water + 0.4), P(t, B.water + 0.2, B.water + 0.5) * (1 - P(t, B.thick - 0.6, B.thick - 0.3)));
    C.extra.set(P(t, B.water + 0.3, B.water + 0.6) * (1 - P(t, B.thick - 0.4, B.thick)));
    C.samples.set(P(t, B.thick - 0.6, B.thick) * (1 - P(t, B.s7 - 0.3, B.s7 + 0.2)), P(t, B.thick - 0.3, B.thick + 0.3), P(t, B.thick + 0.4, B.thick + 1.2), 3 * P(t, B.coats - 0.4, B.coats + 0.9));
    C.footprints.set(P(t, B.walking - 0.1, B.readyW + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7)));
    C.billB.set(P(t, B.bill - 0.4, B.bill + 0.3) * f); C.warrantyB.set(P(t, B.warranty - 0.4, B.warranty + 0.3) * f);
    env.counter(5, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Wrong product, or used wrong', from + 0.4);
    note(env, P(t, B.types - 0.4, B.types) * (1 - P(t, B.s3 - 0.3, B.s3)), 'DIFFERENT AREAS', [['need different types', INK]]);
    chip(env, 'inside, under tiles', [20.8, 22, 10.2], P(t, B.bathroom - 0.2, B.bathroom + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 30, 24);
    chip(env, 'open terrace · full sun', C.terraceTin.at, P(t, B.sun - 0.2, B.sun + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 40, 24);
    note(env, P(t, B.together - 0.4, B.together) * (1 - P(t, B.s4 - 0.3, B.s4)), 'NOT MADE TO WORK TOGETHER?', [['they can fail where they meet', RED, P(t, B.meet - 0.4, B.meet)]]);
    note(env, P(t, B.mix - 0.5, B.mix - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), "FOLLOW THE MAKER'S INSTRUCTIONS", [['mixing · number of coats', INK], ['time between coats · protection', INK, P(t, B.protect - 0.5, B.protect - 0.1)]]);
    chip(env, 'extra water', C.bucket.at, P(t, B.water + 0.1, B.water + 0.4) * (1 - P(t, B.thick - 0.6, B.thick - 0.3)), RED, 20, 24);
    chip(env, 'one thick coat', C.samples.A, P(t, B.thick, B.thick + 0.3) * (1 - P(t, B.walking - 0.6, B.walking - 0.3)), RED, 30, 24);
    chip(env, 'the coats the maker asks for', C.samples.B, P(t, B.coats, B.coats + 0.3) * (1 - P(t, B.walking - 0.6, B.walking - 0.3)), TEAL, 60, 24, 90);
    chip(env, 'walked on too soon', C.footprints.at, P(t, B.walking, B.walking + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)), RED, 40, 24);
    note(env, P(t, B.weaken - 0.5, B.weaken - 0.1) * (1 - P(t, B.s7 - 0.3, B.s7)), 'EVERY SHORTCUT', [['can weaken it', RED]]);
    const a7 = P(t, B.tins - 0.4, B.tins) * (1 - P(t, B.s8 - 0.3, B.s8));
    note(env, a7, 'KEEP', [['the empty tins and the bill', INK], ['a written warranty: what is covered', TEAL, P(t, B.warranty - 0.4, B.warranty)]]);
    note(env, P(t, B.s8 - 0.2, B.s8 + 0.2) * f, 'WHICH TYPE FOR WHICH AREA?', [['watch: Waterproofing solutions', BRAND.orange, P(t, B.solutions - 0.4, B.solutions)]]);
  }
  return { from, to, keys, update, draw, words: ['wrong', 'types', 'sun', 'meet', 'instructions', 'water', 'thick', 'walking', 'weaken', 'bill', 'warranty', 'solutions'] };
};
