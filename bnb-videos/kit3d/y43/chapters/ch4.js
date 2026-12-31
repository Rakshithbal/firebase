// Y43 chapter 4 — Delivery check (S4_1–S4_5). Gate posts rise; a plain flatbed truck (no logo, no driver) backs in through the gate with a load of bars.
// A sample bar is cut, a tape runs along it, it hops onto the platform scale (blank segment display). Two BLANK tags float beside it: "on the scale" and
// "calculator"; they settle close together in teal ("close: fine"), then the alternative: the scale tag drops well below, red ("thinner bar?").
// A SAMPLE delivery slip with a pen waits; ticks, then the pen signs. [VERIFY: on-site sample-weighing method; a small difference is allowed — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), gate: w('S4_1', 'gate'), s2: tl.start('S4_2'), pick: w('S4_2', 'pick'), measure: w('S4_2', 'measure'), weigh: w('S4_2', 'weigh'), scale: w('S4_2', 'scale'),
    s3: tl.start('S4_3'), should: w('S4_3', 'should'), calc: w('S4_3', 'calculator'), s4: tl.start('S4_4'), close: w('S4_4', 'close'), normal: w('S4_4', 'normal'), big: w('S4_4', 'big'),
    thinner: w('S4_4', 'thinner'), paid: w('S4_4', 'paid'), s5: tl.start('S4_5'), dia: w('S4_5', 'diameter'), bill: w('S4_5', 'bill'), sign: w('S4_5', 'sign'), load: w('S4_5', 'load') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.gate, { s: 36, yaw: 0.15 })), HOLD(B.gate, K.gate), HOLD(B.s2 + 0.1, K.weigh), HOLD(B.weigh + 0.3, Object.assign({}, K.weigh, { s: 66, yaw: -0.1, fx: 17.5 })),
    HOLD(B.s3 + 0.3, K.tags), HOLD(B.big - 0.2, Object.assign({}, K.tags, { s: 66, yaw: -0.25 })), HOLD(B.thinner + 0.8, Object.assign({}, K.tags, { s: 68, yaw: -0.2 })),
    HOLD(B.s5 + 0.4, K.slip), HOLD(to + 0.6, Object.assign({}, K.slip, { s: 76, yaw: 0.25 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const late = 1 - P(t, B.s5 - 0.6, B.s5);
    C.gate.set(P(t, from, B.s1 + 0.4)); C.truck.set(P(t, from + 0.2, B.s1 + 0.5), P(t, B.s1, B.gate + 1.2));
    C.weigh.set(P(t, B.s2 - 0.5, B.pick), P(t, B.measure - 0.2, B.measure + 0.6), P(t, B.weigh - 0.1, B.weigh + 0.7), P(t, B.scale - 0.2, B.scale + 0.8), 1);
    const close = P(t, B.close - 0.3, B.close + 0.4) * (1 - P(t, B.big - 0.3, B.big)), low = P(t, B.big - 0.1, B.thinner);
    C.tags2.set(P(t, B.should - 0.4, B.calc + 0.2) * late, close, low);
    C.slip.set(P(t, B.s5 - 0.6, B.s5), 0); C.slip.redraw('n' + Math.round(10 * (P(t, B.s5, B.s5 + 0.4) + P(t, B.bill - 0.3, B.bill) + P(t, B.sign - 0.4, B.sign))), P(t, B.s5, B.s5 + 0.4) + P(t, B.bill - 0.3, B.bill) + P(t, B.sign - 0.4, B.sign));
    C.pen.set(P(t, B.s5 - 0.2, B.s5 + 0.3), P(t, B.sign, B.load + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Checking a delivery', from + 0.4);
    const a1 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'AT THE GATE', [['pick a bar \u00B7 measure a length', INK, P(t, B.measure - 0.3, B.measure)], ['weigh it on a proper scale', INK, P(t, B.weigh - 0.3, B.weigh)]]);
    chip(env, 'measured length', C.weigh.cutPt, P(t, B.measure + 0.2, B.measure + 0.5) * (1 - P(t, B.weigh - 0.2, B.weigh)), '#2F5F92', 30, 24);
    const a2 = P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a2, 'THEN THE CALCULATOR', [['what that length should weigh', INK], ['close to it: fine', TEAL, P(t, B.close - 0.3, B.close) * (1 - P(t, B.big - 0.3, B.big))], ['big shortfall: thinner bars?', RED, P(t, B.big - 0.2, B.big + 0.2)]], { sub: 'a small difference is normal [confirm with your engineer]', w: 680 });
    chip(env, 'close: fine', C.tags2.top(), P(t, B.close, B.close + 0.3) * (1 - P(t, B.big - 0.3, B.big)), TEAL, 0, 24);
    chip(env, 'thinner bar?', C.tags2.lowPt, P(t, B.thinner - 0.2, B.thinner + 0.2) * (1 - P(t, B.s5 - 0.6, B.s5 - 0.3)), RED, -10, 24);
    const a3 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a3, 'BEFORE YOU SIGN', [['diameter on the bill = the bars', INK, P(t, B.bill - 0.3, B.bill)], ['then sign for the load', TEAL, P(t, B.sign - 0.3, B.sign)]]);
    void BRAND;
  }
  return { from, to, keys, update, draw, words: ['gate', 'measure', 'weigh', 'calculator', 'close', 'shortfall', 'thinner', 'bill', 'sign'] };
};
