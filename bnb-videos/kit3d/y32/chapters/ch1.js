// Y32 chapter 1 — Types of damp (S1_1–S1_6). The cut-away in section: three blue water arrows enter one by one — up from the soil into the wall
// base ("ground"), down out of the pipe joint in the wall chase ("leak"), from the room air onto the back wall ("air"). S1_5: a 3D roller rolls
// over the stain and flashes red ("treat the wrong one") — the stain shows through again. S1_6: orange headline "Cause first".
// [VERIFY: that most household damp falls into these three types — engineer]
import { W, chip, note, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { three: w('S1_1', 'three'), climb: w('S1_2', 'climbing'), rising: w('S1_2', 'rising'), pipe: w('S1_3', 'pipe'), leak: w('S1_3', 'leak'), air: w('S1_4', 'air'), cold: w('S1_4', 'cold'), cond: w('S1_4', 'condensation'),
    s5: tl.start('S1_5'), diff: w('S1_5', 'different'), wrong: w('S1_5', 'wrong'), wet: w('S1_5', 'wet'), s6: tl.start('S1_6'), first: w('S1_6', 'first'), which: w('S1_6', 'which') };
  const keys = [HOLD(from + 0.6, cam(K.section, { s: 20, yaw: -0.2 })), HOLD(B.climb - 0.3, cam(K.plinth, { s: 34, yaw: 0.4, fy: 16, fz: 2.0 })),
    HOLD(B.pipe - 0.2, cam(K.leak, { s: 30, fz: 6.4 })), HOLD(B.air - 0.3, cam(K.room, { s: 30, yaw: -0.3 })),
    HOLD(B.s5 + 0.1, cam(K.wallL, { s: 42, fx: 12.5 })), HOLD(B.s6 + 0.1, cam(K.section, { s: 21, yaw: 0.05 })), HOLD(to + 0.4, cam(K.section, { s: 22, yaw: 0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const sw = P(t, B.wrong - 0.4, B.wrong + 1.2), back = P(t, B.wet - 0.2, B.wet + 0.6);
    C.wall.set({ rise: 0.75, tone: 'stain', leak: 0.75, swath: sw * (1 - P(t, B.s6, B.s6 + 0.5)), swathX0: 7.2, swathX1: 12.2, bubble: back });
    C.salt.set(1, 0.75); C.blisters.set(Math.max(1 - sw, back));
    const fa = 1 - P(t, B.s5 - 0.3, B.s5 + 0.3);
    const A = C.arrows; A.ground.set(...A.groundAB, P(t, B.climb - 0.2, B.climb + 0.8) * fa); A.pipe.set(...A.pipeAB, P(t, B.pipe - 0.2, B.pipe + 0.8) * fa); A.air.set(...A.airAB, P(t, B.air - 0.2, B.air + 0.8) * fa);
    C.pipe.set(P(t, B.pipe - 0.2, B.pipe + 0.4) * fa, t, 0);
    env.setCity(0.22 - 0.2 * P(t, B.climb - 1.0, B.climb - 0.3) * (1 - P(t, B.pipe - 0.2, B.pipe + 0.8)));   // street flattened for the low plinth view
    C.roller.set(P(t, B.wrong - 0.7, B.wrong - 0.4) * (1 - P(t, B.s6 - 0.3, B.s6)), 7.4 + 4.8 * sw, 2.7, P(t, B.wrong + 0.6, B.wrong + 1.0));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Three types of damp', from + 0.4);
    const A = C.arrows;
    chip(env, 'ground · rising damp', A.groundAB[1], P(t, B.rising - 0.2, B.rising + 0.2) * (1 - P(t, B.pipe - 0.4, B.pipe - 0.1)), '#2F5F92', 50, 26);
    chip(env, 'leak', A.pipeAB[1], P(t, B.leak - 0.2, B.leak + 0.2) * (1 - P(t, B.air - 0.5, B.air - 0.2)), '#2F5F92', -40, 28);
    chip(env, 'air · condensation', A.airAB[0], P(t, B.cond - 0.2, B.cond + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F5F92', 40, 26);
    note(env, P(t, B.diff - 0.5, B.diff - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'EACH NEEDS A DIFFERENT FIX', [['treat the wrong one', INK], ['and the wall stays wet', RED, P(t, B.wet - 0.4, B.wet)]]);
    note(env, P(t, B.first - 0.5, B.first - 0.1) * f, 'FIRST JOB', [['Cause first', BRAND.orange], ['which one do you have?', INK, P(t, B.which - 0.4, B.which)]]);
  }
  return { from, to, keys, update, draw, words: ['three', 'ground', 'rising', 'pipe', 'leak', 'air', 'condensation', 'different', 'wrong', 'wet', 'first'] };
};
