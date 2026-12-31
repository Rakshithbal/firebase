// Y22 chapter 3 — Brick size (S3_1–S3_5). One brick lifts out of the wall, grows and turns slowly; tape lines run along its three edges ("your brick");
// a thin translucent mortar shell grows around it: "brick + joint". Back on the wall, every brick gets its shell: "wall volume ÷ (brick + joint) = number
// of bricks". Calculator board: brick size + joint fields; "joint thickness: ask your engineer or mason". No sizes anywhere.
// [VERIFY: volume ÷ brick-plus-joint matches the BNB calculator logic — BNB tool owner; joint thickness guidance — engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { brick: w('S3_1', 'brick'), size: w('S3_1', 'size'), vary: w('S3_1', 'vary'), s2: tl.start('S3_2'), enter: w('S3_2', 'enter'), buying: w('S3_2', 'buying'), sample: w('S3_2', 'sample'),
    s3: tl.start('S3_3'), mortar: w('S3_3', 'mortar'), space: w('S3_3', 'space'), s4: tl.start('S3_4'), plus: w('S3_4', 'plus'), vol: w('S3_4', "volume"), num: w('S3_4', 'number'),
    s5: tl.start('S3_5'), eng: w('S3_5', 'engineer'), joint: w('S3_5', 'joint') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 44, yaw: 0.2, fx: 19, fz: 6 })), HOLD(B.brick + 0.8, Object.assign({}, K.hero, { s: 70, yaw: -0.3 })),
    HOLD(B.s2 + 0.4, Object.assign({}, K.hero, { s: 86, yaw: -0.45 })), HOLD(B.s3 + 0.6, Object.assign({}, K.hero, { s: 92, yaw: -0.2 })),
    HOLD(B.s4 + 0.8, Object.assign({}, K.front, { s: 42, yaw: -0.25, fy: 17 })), HOLD(B.s5, Object.assign({}, K.calc, { yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.calc, { s: 82, yaw: -0.46 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const lift = P(t, B.brick - 0.4, B.brick + 1.4), ha = 1 - P(t, B.s4 + 0.2, B.s4 + 0.9);
    C.hero.set(ha, lift, 0.5 * Math.sin((t - from) * 0.45) - 0.2, { tapes: [P(t, B.enter - 0.2, B.enter + 0.6), P(t, B.enter + 0.2, B.enter + 1.0), P(t, B.enter + 0.6, B.enter + 1.4)].map((v) => v * (1 - P(t, B.s3, B.s3 + 0.5))),
      shell: P(t, B.mortar - 0.3, B.mortar + 0.9) });
    C.shells.set(P(t, B.vol - 0.6, B.num + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5 + 0.2)));
    C.calc.set(P(t, B.s5 - 0.9, B.s5 - 0.1)); C.calc.redraw('c3' + (t > B.joint - 1.2 ? 5 : 4), t > B.s5 - 0.6 ? 5 : 4, t > B.s5 - 0.6 ? 5 : 4);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The brick size', from + 0.4);
    const a1 = P(t, B.size - 0.4, B.size) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'BRICKS VARY', [['not all one size', INK], ['by type and by maker', BRAND.orange, P(t, B.vary - 0.4, B.vary)]]);
    const a2 = P(t, B.enter - 0.4, B.enter) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'ENTER THE BRICK YOU\u2019RE BUYING', [['measure a sample', INK, P(t, B.sample - 0.4, B.sample)], ['from your supplier', INK, P(t, B.sample - 0.2, B.sample + 0.2)]]);
    const ta = P(t, B.enter + 1.0, B.enter + 1.4) * (1 - P(t, B.s3, B.s3 + 0.4));
    chip(env, 'your brick', C.hero.top, ta, BRAND.orange, 10, 26);
    const a3 = P(t, B.mortar - 0.4, B.mortar) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'THE MORTAR JOINT', [['brick + joint', TEAL], ['mortar takes up space too', INK, P(t, B.space - 0.4, B.space)]]);
    chip(env, 'joint', C.hero.top, P(t, B.mortar + 0.4, B.mortar + 0.8) * (1 - P(t, B.s4, B.s4 + 0.4)), TEAL, 10, 26);
    const a4 = P(t, B.plus - 0.4, B.plus) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'NUMBER OF BRICKS', [['wall volume \u00F7 (brick + joint)', BRAND.orange, P(t, B.vol - 0.4, B.vol)], ['the space one brick fills', INK]]);
    const a5 = P(t, B.s5 - 0.2, B.s5 + 0.2) * f;
    note(env, a5, 'JOINT THICKNESS', [['ask your engineer', INK, P(t, B.eng - 0.4, B.eng)], ['or your mason', INK, P(t, B.eng - 0.1, B.eng + 0.3)]]);
  }
  return { from, to, keys, update, draw, words: ['brick', 'vary', 'buying', 'sample', 'mortar', 'joint', 'volume', 'engineer'] };
};
