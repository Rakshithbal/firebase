// Y66 chapter 5 — Joints (S5_1–S5_3). The L-counter's top lifts off and lowers again in two pieces (S5_1, "limited sizes"); the joint lands right beside
// the sink, glows red and water splashes on "sink" (S5_2); it shifts to a calmer spot at the corner in teal; filler runs into the seam and fades to match
// the stone on "filler"; the door panels fade (x-ray) and the partitions, rails and the frame around the sink cut-out light teal on "supported" (S5_3).
// [VERIFY: slab size limits and joints on long / L-shaped counters; joint placement away from sink and stove; matched filler; full support under the slab
// and around cut-outs — supplier / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), Cn = C.counter;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { joints: w('S5_1', 'joints'), limited: w('S5_1', 'limited'), lsh: w('S5_1', 'lshaped'), joint: w('S5_1', 'joint'), s2: tl.start('S5_2'), many: w('S5_2', 'many'), fall: w('S5_2', "they'll"),
    next: w('S5_2', 'next'), sink: w('S5_2', 'sink'), stove: w('S5_2', 'stove'), water: w('S5_2', 'water'), heat: w('S5_2', 'heat'), s3: tl.start('S5_3'), tight: w('S5_3', 'tight'), filler: w('S5_3', 'filler'),
    supported: w('S5_3', 'supported'), under: w('S5_3', 'underneath'), sink2: w('S5_3', 'sink'), cut: w('S5_3', 'cutout') };
  const shift = [B.heat - 0.3, B.heat + 0.9];
  const jx = (t) => U.lerp(Cn.jRed, Cn.jTeal, env.smooth(P(t, shift[0], shift[1])));
  const keys = [HOLD(from + 0.5, cam(K.counter, { s: 32, yaw: -0.34, fy: 30, fz: 4 })), HOLD(B.lsh - 0.2, cam(K.counter, { s: 36, yaw: -0.2, pitch: 1.1, fy: 30, fz: 2.5 })),
    HOLD(B.next - 0.4, cam(K.sink, { s: 50, yaw: -0.26, pitch: 1.04, fx: 18.6, fy: 33 })), HOLD(shift[0], cam(K.sink, { s: 44, yaw: -0.3, pitch: 1.04, fx: 16, fy: 33 })),
    HOLD(shift[1] + 0.2, cam(K.counter, { s: 46, yaw: -0.38, pitch: 1.04, fx: 9.5, fy: 32.5, fz: 2.4 })), HOLD(B.supported - 0.3, cam(K.counter, { s: 34, yaw: -0.18, pitch: 0.74, fx: 17, fy: 31, fz: 1.0 })),
    HOLD(to + 0.4, cam(K.counter, { s: 36, yaw: -0.1, pitch: 0.74, fx: 19.5, fy: 31, fz: 1.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const up = P(t, from + 0.2, from + 1.4);
    const dA = t < B.limited - 0.6 ? up : 1 - P(t, B.limited - 0.6, B.limited + 0.6), dB = t < B.joint - 1.0 ? up : 1 - P(t, B.joint - 1.0, B.joint + 0.2);
    const red = P(t, B.next - 0.2, B.sink + 0.2) * (1 - P(t, shift[0], shift[0] + 0.5)), teal = P(t, shift[1] - 0.4, shift[1]) * (1 - P(t, B.filler + 0.6, B.filler + 1.6));
    Cn.set({ jx: jx(t), dropA: dA, dropB: dB, jline: Math.max(red, teal, 0.6 * P(t, B.joint, B.joint + 0.3) * (1 - P(t, B.next - 0.2, B.next))), jcol: teal > 0.01 ? TEAL : RED,
      splash: P(t, B.sink - 0.2, B.sink + 0.3) * (1 - P(t, B.heat, shift[0] + 0.3)), flame: U.win(t, B.stove - 0.3, B.heat + 0.8, 0.3),
      filler: P(t, B.filler - 0.5, B.filler + 0.7), fillerGlow: P(t, B.filler - 0.5, B.filler) * (1 - P(t, B.filler + 0.8, B.supported - 0.3)),
      xray: P(t, B.supported - 0.6, B.supported + 0.2), support: P(t, B.supported - 0.2, B.supported + 0.4), t });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Joints', from + 0.4);
    note(env, P(t, B.limited - 0.4, B.limited) * (1 - P(t, B.s2 - 0.3, B.s2)), 'SLABS COME IN LIMITED SIZES', [['a long or L-shaped counter', INK, P(t, B.lsh - 0.4, B.lsh)], ['usually needs at least one joint', INK, P(t, B.joint - 0.6, B.joint - 0.2)]], { w: 680 });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.next - 0.4, B.next)), 'ASK', [['how many joints?', INK], ['where will they fall?', INK, P(t, B.fall - 0.4, B.fall)]], { w: 520 });
    chip(env, 'next to the sink · most water', Cn.jointAt(jx(t)), P(t, B.sink - 0.1, B.sink + 0.3) * (1 - P(t, shift[0], shift[0] + 0.3)), RED, 70, 24);
    chip(env, 'a calmer spot', Cn.jointAt(jx(t)), P(t, shift[1] - 0.2, shift[1] + 0.2) * (1 - P(t, B.filler - 0.2, B.filler + 0.2)), TEAL, 70, 24);
    note(env, P(t, B.tight - 0.4, B.tight) * f, 'ASK FOR', [['tight joints · matched filler', TEAL], ['full support underneath', TEAL, P(t, B.supported - 0.4, B.supported)]], { w: 640 });
    chip(env, 'around the sink cut-out', Cn.supportAt, P(t, B.sink2 - 0.2, B.sink2 + 0.2) * f, TEAL, -70, 24);
  }
  return { from, to, keys, update, draw, words: ['joints', 'limited', 'sizes', 'lshaped', 'joint', 'many', 'sink', 'stove', 'water', 'heat', 'tight', 'filler', 'supported', 'underneath', 'cutout'] };
};
