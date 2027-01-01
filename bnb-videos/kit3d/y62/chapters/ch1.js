// Y62 chapter 1 — Three pipes (S1_1–S1_8). Three generic samples slide onto stands with blank-maker labels "CPVC" · "uPVC" · "PPR" (S1_1);
// the camera visits each: CPVC = PVC + extra chlorine, "hot + cold · inside" (S1_2–3); uPVC = unplasticised, rigid, "cold · outdoor · underground",
// a red ✕ on "hot water" (S1_4–5); PPR = polypropylene, "hot + cold", glows orange on "heat" = joined by heat (S1_6); a fatter drainage sample rolls
// in: "flow, not pressure" and "separate from supply lines" (S1_7–8).
// [VERIFY: plain descriptions of CPVC / uPVC / PPR; typical uses; uPVC generally not for hot water; drainage pipes a separate kind — plumber / engineer]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), s2: tl.start('S1_2'), chl: w('S1_2', 'chlorine'), s3: tl.start('S1_3'), hot3: w('S1_3', 'hot'), both: w('S1_3', 'both'), s4: tl.start('S1_4'), unp: w('S1_4', 'unplasticised'), rigid: w('S1_4', 'rigid'),
    cold4: w('S1_4', 'cold'), under: w('S1_4', 'underground'), s5: tl.start('S1_5'), hot5: w('S1_5', 'hot'), s6: tl.start('S1_6'), poly: w('S1_6', 'polypropylene'), heat: w('S1_6', 'heat'),
    s7: tl.start('S1_7'), drain: w('S1_7', 'drainage'), grav: w('S1_7', 'gravity'), press: w('S1_7', 'pressure'), s8: tl.start('S1_8'), supply: w('S1_8', 'supply') };
  const sx = (k) => ({ cpvc: 8.6, upvc: 13.6, ppr: 18.6, drain: 23.2 })[k];
  const close = (k, o = {}) => cam(K.samples, Object.assign({ fx: sx(k), s: 125, yaw: -0.12, tx: 1240, ty: 620, fz: 0.5 }, o));
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 40, yaw: -0.2 })), HOLD(B.s2 + 0.1, close('cpvc')), HOLD(B.s3 + 1.0, close('cpvc', { s: 116, yaw: 0.05 })), HOLD(B.s4 + 0.1, close('upvc')),
    HOLD(B.s5 + 0.1, close('upvc', { s: 118, yaw: 0.06 })), HOLD(B.s6 + 0.1, close('ppr')), HOLD(B.heat - 0.3, close('ppr', { s: 118, yaw: 0.08 })), HOLD(B.s7 + 0.1, close('drain', { s: 100 })),
    HOLD(B.s8 + 0.1, cam(K.samples, { s: 44, yaw: -0.1 })), HOLD(to + 0.5, cam(K.samples, { s: 42, yaw: -0.02 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.lines.all(1); C.lines.look([0, 0, 0, 0], [0.4, 0.4, 0.4, 0.4]);
    S.cpvc.set(P(t, B.s1 + 0.3, B.s1 + 1.0), P(t, B.s2, B.s2 + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)) * 0.3);
    S.upvc.set(P(t, B.s1 + 0.6, B.s1 + 1.3), P(t, B.s4, B.s4 + 0.4) * (1 - P(t, B.s6 - 0.4, B.s6)) * 0.3);
    S.ppr.set(P(t, B.s1 + 0.9, B.s1 + 1.6), Math.max(0.3 * P(t, B.s6, B.s6 + 0.4), P(t, B.heat - 0.2, B.heat + 0.3)) * (1 - P(t, B.s7 - 0.4, B.s7)));
    S.drain.set(P(t, B.drain - 0.5, B.drain + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Three pipes', from + 0.4);
    note(env, P(t, B.s1 + 2.2, B.s1 + 2.6) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ALL THREE ARE PLASTIC', [['made and behave differently', INK]], { w: 640 });
    note(env, P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), 'CPVC', [['PVC + extra chlorine', INK], ['generally handles hot water', BRAND.orange, P(t, B.hot3 - 0.3, B.hot3)]], { w: 620 });
    chip(env, 'hot + cold · inside the house', S.cpvc.top, P(t, B.both - 0.2, B.both + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 0, 26);
    note(env, P(t, B.s4 + 0.2, B.s4 + 0.6) * (1 - P(t, B.s6 - 0.3, B.s6)), 'uPVC', [['unplasticised PVC · rigid', INK], ['cold · outdoor · underground', '#8FD0F5', P(t, B.cold4 - 0.3, B.cold4)]], { w: 660 });
    const xa = P(t, B.hot5 - 0.2, B.hot5 + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)); chip(env, 'hot water', S.upvc.top, xa, RED, 0, 26);
    if (xa > 0) { const p = env.scr(...S.upvc.top); env.ctx.save(); env.ctx.globalAlpha *= xa; cross(env.ctx, p[0] + 110, p[1], P(t, B.hot5, B.hot5 + 0.4), RED, 1.3); env.ctx.restore(); }
    note(env, P(t, B.s6 + 0.2, B.s6 + 0.6) * (1 - P(t, B.s7 - 0.3, B.s7)), 'PPR', [['polypropylene', INK], ['hot + cold · joined by heat', BRAND.orange, P(t, B.heat - 0.4, B.heat)]], { w: 620 });
    chip(env, 'joined by heat', S.ppr.top, P(t, B.heat - 0.1, B.heat + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)), BRAND.orange, 0, 26);
    note(env, P(t, B.grav - 0.5, B.grav - 0.1) * (1 - P(t, B.s8 - 0.2, B.s8)), 'DRAINAGE PIPES', [['flow by gravity', INK], ['not water under pressure', INK, P(t, B.press - 0.3, B.press)]], { w: 620 });
    chip(env, 'drainage only', S.drain.top, P(t, B.drain, B.drain + 0.4) * (1 - P(t, B.s8 - 0.3, B.s8)), '#4A5F7A', 0, 26);
    note(env, P(t, B.s8, B.s8 + 0.4) * f, "DON'T MIX THEM UP", [['drainage ≠ supply lines', TEAL]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['plastic', 'cpvc', 'chlorine', 'hot', 'upvc', 'unplasticised', 'rigid', 'cold', 'underground', 'ppr', 'polypropylene', 'heat', 'drainage', 'gravity', 'pressure', 'supply'] };
};
