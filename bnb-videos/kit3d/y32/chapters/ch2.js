// Y32 chapter 2 — Rising damp (S2_1–S2_5). Close on the back wall: the damp band creeps up in red and stops at a wavy tide line ("tide mark"),
// white salt crystals bloom along it, the plaster crumbles at the base. S2_4: the plinth with its thin damp-proof layer glows orange
// ("damp-proof layer at plinth level") — missing · damaged · bridged. S2_5: outside, the soil heap and the paving block rise above the
// damp-proof line (red), rain falls and a puddle forms against the plinth; the layer glows red.
// [VERIFY: signs of rising damp; causes — damp-proof course missing, damaged or bridged by soil or paving; water at the plinth — engineer]
import { W, chip, note, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { bottom: w('S2_1', 'bottom'), s2: tl.start('S2_2'), band: w('S2_2', 'band'), wavy: w('S2_2', 'wavy'), tide: w('S2_2', 'tide'), s3: tl.start('S2_3'), salt: w('S2_3', 'salt'), crumb: w('S2_3', 'crumbles'),
    s4: tl.start('S2_4'), dpc: w('S2_4', 'dampproof'), plinth: w('S2_4', 'plinth'), missing: w('S2_4', 'missing'), damaged: w('S2_4', 'damaged'), bridged: w('S2_4', 'bridged'),
    s5: tl.start('S2_5'), around: w('S2_5', 'around'), soil: w('S2_5', 'soil'), garden: w('S2_5', 'garden'), paving: w('S2_5', 'paving'), higher: w('S2_5', 'higher') };
  const keys = [HOLD(from + 0.6, cam(K.wallL, { s: 40, yaw: -0.15 })), HOLD(B.s2 + 0.2, cam(K.wallL, { s: 50, fx: 10.5, fz: 2.6, yaw: 0.05 })), HOLD(B.s3 + 0.1, cam(K.wallL, { s: 58, fx: 15.5, fz: 2.2, yaw: -0.1 })),
    HOLD(B.s4 + 0.2, cam(K.plinth, { s: 44 })), HOLD(B.s5 + 0.3, cam(K.plinth, { s: 34, yaw: 0.62, fy: 18, fz: 1.2, fx: 5 })), HOLD(to + 0.4, cam(K.plinth, { s: 32, yaw: 0.7, fy: 18, fz: 1.4, fx: 5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const rise = 0.15 + 0.85 * U.easeOut(P(t, from + 0.6, B.band + 0.6));
    C.wall.set({ rise, tone: 'red', crumble: P(t, B.crumb - 0.3, B.crumb + 0.5) });
    C.salt.set(P(t, B.salt - 0.3, B.salt + 0.9), rise);
    C.dpc.set(P(t, B.dpc - 0.3, B.dpc + 0.2), P(t, B.bridged, B.bridged + 0.3) > 0.5 || t > B.s5 ? RED : BRAND.orange);
    const hs = 0.35 + 0.65 * U.easeOut(P(t, B.soil - 0.3, B.soil + 0.6)), ps = 0.3 + 0.7 * U.easeOut(P(t, B.paving - 0.3, B.paving + 0.6));
    C.outside.set(t < B.s5 - 0.4 ? 0.35 : hs, P(t, B.soil, B.soil + 0.4), t < B.s5 - 0.4 ? 0.3 : ps, P(t, B.paving, B.paving + 0.4), P(t, B.higher - 0.6, B.higher + 1.4), 0);
    env.setCity(0.22 - 0.2 * P(t, B.s4 - 0.6, B.s4 + 0.2));   // street flattened for the low plinth view
    env.rain(P(t, B.garden, B.garden + 0.8) * f * 0.7);
    C.arrows.ground.set([2.6, 15.2, 0.9], [X(), 15.2, 1.6], P(t, B.higher, B.higher + 0.8) * f, RED);
  }
  const X = () => C.at.X0 + 0.5;
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Rising damp', from + 0.4);
    note(env, P(t, B.band - 0.5, B.band - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'RISING DAMP', [['a band low on the wall', INK], ['wavy edge, like a tide mark', RED, P(t, B.wavy - 0.4, B.wavy)]]);
    chip(env, 'tide mark', C.wall.tideAt(11.2, 1), P(t, B.tide - 0.1, B.tide + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.1)), RED, 40, 26);
    chip(env, 'white salt', C.wall.tideAt(16.2, 1), P(t, B.salt, B.salt + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4A5F7A', 40, 26);
    chip(env, 'crumbling plaster', [17, 29.2, 0.9], P(t, B.crumb, B.crumb + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4A5F7A', 50, 26);
    note(env, P(t, B.dpc - 0.5, B.dpc - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THE DAMP-PROOF LAYER', [['at plinth level', BRAND.orange], ['missing · damaged · bridged', RED, P(t, B.missing - 0.4, B.missing)]]);
    chip(env, 'damp-proof layer', [C.at.X0, C.at.Y0, C.at.DT], P(t, B.plinth - 0.2, B.plinth + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), BRAND.orange, -50, 24);
    note(env, P(t, B.around - 0.5, B.around - 0.1) * f, 'BRIDGED', [['water finds a way around it', INK], ['soil or paving above that layer', RED, P(t, B.higher - 0.4, B.higher)]]);
    chip(env, 'soil heap', C.outside.heap, P(t, B.soil, B.soil + 0.3) * f, RED, 70, 24);
    chip(env, 'new paving', C.outside.pave, P(t, B.paving, B.paving + 0.3) * f, RED, 40, 24);
  }
  return { from, to, keys, update, draw, words: ['band', 'wavy', 'tide', 'salt', 'crumbles', 'dampproof', 'plinth', 'missing', 'damaged', 'bridged', 'soil', 'paving', 'higher'] };
};
