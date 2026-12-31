// Y32 chapter 5 — Matching the fix (S5_1–S5_5). Teal fix beats on the cut-away: the soil heap pulls back and the paving lowers, teal drainage
// arrows slope away from the plinth; "injected ... by a specialist" — a row of teal dots runs along the base of the walls; leaks: the pipe joint
// turns teal, a sealant bead runs around the window frame; condensation: the exhaust fan spins and the steam clears; S5_5: the moisture map dries
// from blue to sand, fresh plaster and paint cover the wall; red aside on "paint over damp": a roller paints a wet patch and it bubbles again.
// [VERIFY: fix types for each cause incl. injected damp-proof treatment and when it suits; drying before replastering; removing salt-damaged plaster — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { clear: w('S5_1', 'clear'), paving: w('S5_1', 'paving'), drain: w('S5_1', 'drain'), house: w('S5_1', 'house'),
    s2: tl.start('S5_2'), failed: w('S5_2', 'failed'), engineer: w('S5_2', 'engineer'), injected: w('S5_2', 'injected'), specialist: w('S5_2', 'specialist'),
    s3: tl.start('S5_3'), source: w('S5_3', 'source'), pipe: w('S5_3', 'pipe'), joint: w('S5_3', 'joint'), crack: w('S5_3', 'crack'),
    s4: tl.start('S5_4'), out: w('S5_4', 'out'), fan: w('S5_4', 'fan'), windows: w('S5_4', 'windows'), clothes: w('S5_4', 'clothes'),
    s5: tl.start('S5_5'), dry: w('S5_5', 'dry'), replaster: w('S5_5', 'replaster'), over: w('S5_5', 'over'), hides: w('S5_5', 'hides'), while: w('S5_5', 'while') };
  const keys = [HOLD(from + 0.6, cam(K.plinth, { s: 34, yaw: 0.62, fy: 17, fz: 1.2, fx: 5 })), HOLD(B.drain - 0.3, cam(K.plinth, { s: 28, yaw: 0.45, fy: 14, fz: 1.0, fx: 6 })),
    HOLD(B.s2 + 0.2, cam(K.wallL, { s: 38, fz: 2.6, yaw: -0.2 })), HOLD(B.injected - 0.4, cam(K.wallL, { s: 46, fz: 1.8, fx: 13, yaw: -0.05 })),
    HOLD(B.s3 + 0.1, cam(K.leak, { s: 38, fz: 5.6, fx: 20.4 })), HOLD(B.joint - 0.6, cam(K.wallL, { s: 44, fx: 11.2, fz: 6.2, pitch: 1.42 })),
    HOLD(B.s4 + 0.1, cam(K.bath, { s: 40, yaw: -0.05 })), HOLD(B.s5 + 0.1, cam(K.section, { s: 30, yaw: -0.1, fz: 9.5 })), HOLD(B.over - 0.3, cam(K.wallL, { s: 42, fx: 11.5 })), HOLD(to + 0.4, cam(K.wallL, { s: 40, fx: 11.5, yaw: 0.06 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const dried = P(t, B.dry - 0.2, B.replaster + 0.4), fresh = P(t, B.replaster - 0.2, B.replaster + 0.8);
    const fixRise = P(t, B.injected - 0.2, B.injected + 1.8);
    const sw = P(t, B.over - 0.3, B.over + 0.9), bub = P(t, B.hides - 0.2, B.hides + 0.6);
    C.wall.set({ rise: 0.85 * (1 - 0.35 * fixRise), tone: 'stain', leak: 0.8 * (1 - 0.4 * P(t, B.joint, B.joint + 1.6)), win: 0.7 * (1 - 0.4 * P(t, B.joint, B.joint + 1.6)), dry: fresh, swath: sw, swathX0: 7.4, swathX1: 12.6, bubble: bub });
    C.salt.set(1 - fresh, 0.85 * (1 - 0.35 * fixRise));
    C.blisters.set(bub, 12.6);
    C.roller.set(P(t, B.over - 0.6, B.over - 0.3) * (1 - P(t, B.while - 0.2, B.while + 0.2)), 7.6 + 5.0 * sw, 2.8, P(t, B.hides, B.hides + 0.4));
    const back = P(t, B.clear - 0.2, B.clear + 1.0), pd = P(t, B.paving - 0.2, B.paving + 0.9);
    C.outside.set(1, 0, 1 - 0.55 * pd, 0, 0.8 * (1 - P(t, B.drain, B.drain + 1.2)), back);
    C.arrows.drain.set(...C.arrows.drainAB, P(t, B.drain - 0.2, B.drain + 0.7) * (1 - P(t, B.s2, B.s2 + 0.5)), '#2BB3A8'); C.arrows.drain2.set(...C.arrows.drain2AB, P(t, B.house - 0.4, B.house + 0.5) * (1 - P(t, B.s2, B.s2 + 0.5)), '#2BB3A8');
    env.setCity(0.02 + 0.2 * P(t, B.s2 - 0.2, B.s2 + 0.8));   // street flattened for the low plinth view
    C.dpc.set(P(t, B.failed - 0.3, B.failed + 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)), BRAND.orange);
    C.injection.set(P(t, B.injected - 0.3, B.specialist + 0.3) * (1 - fresh * 0.0));
    C.pipe.set(0, t, 0, P(t, B.pipe - 0.2, B.pipe + 0.3) > 0.5 ? 'teal' : 'red', P(t, B.pipe - 0.2, B.pipe + 0.6));
    C.seal.set(P(t, B.joint - 0.3, B.joint + 1.2));
    C.fan.set(P(t, B.fan - 0.3, B.fan + 0.3), P(t, B.fan - 0.2, B.fan + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), t);
    C.cond.set(1 - P(t, B.fan, B.windows + 0.8), t, 0.8 * (1 - P(t, B.fan + 0.3, B.clothes + 0.6)), 0.8 * (1 - fresh));
    C.moist.set(P(t, B.s5 - 0.3, B.s5 + 0.3) * (1 - P(t, B.replaster + 0.4, B.replaster + 1.0)), dried, 1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Matching the fix', from + 0.4);
    note(env, P(t, B.clear - 0.5, B.clear - 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'RISING DAMP', [['clear soil and paving', TEAL], ['let rainwater drain away', INK, P(t, B.drain - 0.4, B.drain)]], { sub: 'away from the plinth' });
    note(env, P(t, B.failed - 0.5, B.failed - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IF THE DAMP-PROOF LAYER FAILED', [['your engineer may suggest a repair', INK], ['e.g. an injected treatment', TEAL, P(t, B.injected - 0.4, B.injected)]], { sub: 'by a specialist · [confirm with your engineer]' });
    note(env, P(t, B.source - 0.5, B.source - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LEAKS', [['fix the source first', TEAL], ['pipe · terrace · window joint · crack', INK, P(t, B.pipe - 0.4, B.pipe)]]);
    chip(env, 'pipe joint fixed', C.pipe.joint, P(t, B.pipe, B.pipe + 0.3) * (1 - P(t, B.joint - 0.8, B.joint - 0.5)), TEAL, 40, 24, 80);
    chip(env, 'window joint sealed', C.seal.at, P(t, B.joint + 0.4, B.joint + 0.7) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 30, 24);
    note(env, P(t, B.out - 0.5, B.out - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'CONDENSATION', [['let the moisture out', TEAL], ['exhaust fan · open windows', INK, P(t, B.fan - 0.2, B.fan + 0.2)], ['fewer wet clothes indoors', INK, P(t, B.clothes - 0.4, B.clothes)]]);
    chip(env, 'exhaust fan', C.fan.at, P(t, B.fan, B.fan + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 60, 24);
    note(env, P(t, B.dry - 0.5, B.dry - 0.1) * (1 - P(t, B.over - 0.6, B.over - 0.3)), 'IN EVERY CASE', [['let the wall dry', TEAL], ['before you replaster or paint', INK, P(t, B.replaster - 0.4, B.replaster)]]);
    note(env, P(t, B.over - 0.3, B.over + 0.1) * f, 'A QUICK WARNING', [['paint over damp', RED], ['only hides it for a while', INK, P(t, B.hides - 0.4, B.hides)]]);
    chip(env, 'bubbles again', C.blisters.at, P(t, B.hides + 0.3, B.hides + 0.6) * f, RED, 70, 24);
  }
  return { from, to, keys, update, draw, words: ['clear', 'drain', 'failed', 'injected', 'specialist', 'source', 'pipe', 'joint', 'fan', 'windows', 'dry', 'replaster', 'hides'] };
};
