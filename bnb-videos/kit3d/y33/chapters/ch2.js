// Y33 chapter 2 — Joints and corners (S2_1–S2_8). Both floors coated flat ("flat area") while the edges glow red ("edges"); "where two things meet":
// the bathroom floor-wall corner glows and a crack opens along it, the terrace parapet joint glows, the pipe collar and the floor trap get red rings;
// "treat them first" (orange idea); a teal rounded fillet slides into the corner ("fillet"), a reinforcing strip lays over it; the coat turns up the
// walls as a teal band with a blank tag "[height: ask your engineer]"; the pipe collar and the trap rings turn teal ("sealed").
// [VERIFY: fillets at corners; reinforcing strips / extra layers at joints; bathroom wall upturn height and shower area; sealing pipe collars and floor traps — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { flat: w('S2_1', 'flat'), edges: w('S2_1', 'edges'), s2: tl.start('S2_2'), meet: w('S2_2', 'meet'), s3: tl.start('S2_3'), corner: w('S2_3', 'corner'), joint: w('S2_3', 'joint'), parapet: w('S2_3', 'parapet'),
    pipe: w('S2_3', 'pipe'), drain: w('S2_3', 'drain'), s4: tl.start('S2_4'), first: w('S2_4', 'first'), s5: tl.start('S2_5'), sharp: w('S2_5', 'sharp'), fillet: w('S2_5', 'fillet'), smooth: w('S2_5', 'smoothly'),
    s6: tl.start('S2_6'), strip: w('S2_6', 'reinforcing'), extra: w('S2_6', 'extra'), applicator: w('S2_6', 'applicator'), s7: tl.start('S2_7'), turn: w('S2_7', 'turn'), high: w('S2_7', 'high'), shower: w('S2_7', 'shower'),
    s8: tl.start('S2_8'), pipeO: w('S2_8', 'pipe'), trap: w('S2_8', 'trap'), sealed: w('S2_8', 'sealed'), gaps: w('S2_8', 'gaps') };
  const keys = [HOLD(from + 0.6, cam(K.top, { s: 24, yaw: -0.25 })), HOLD(B.s3 - 0.2, cam(K.corner, { s: 52, yaw: -0.05 })), HOLD(B.joint - 0.5, cam(K.terrace, { s: 40, yaw: -0.4, fy: 25 })),
    HOLD(B.pipe - 0.4, cam(K.bath, { s: 40, yaw: 0.1 })), HOLD(B.s4 + 0.2, cam(K.top, { s: 26, yaw: 0.05 })), HOLD(B.s5 + 0.2, cam(K.corner, { s: 60, yaw: 0.2 })),
    HOLD(B.s6 + 0.4, cam(K.corner, { s: 66, yaw: -0.15, fz: 10.2 })), HOLD(B.s7 + 0.2, cam(K.bath, { s: 36, yaw: -0.1, fz: 11 })), HOLD(B.s8 + 0.2, cam(K.bath, { s: 44, yaw: 0.25, fy: 22 })),
    HOLD(to + 0.5, cam(K.bath, { s: 46, yaw: 0.1, fy: 22 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    C.coatT.set(1); C.coatB.set(1);
    const fixC = P(t, B.fillet - 0.3, B.fillet + 0.3), fixJ = P(t, B.strip - 0.2, B.strip + 0.3);
    const edgeAll = P(t, B.edges - 0.2, B.edges + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3));
    C.edges.set(Math.max(edgeAll, P(t, B.corner - 0.2, B.corner + 0.3)) * (1 - fixC), Math.max(edgeAll, P(t, B.parapet - 0.3, B.parapet + 0.3)) * (1 - fixJ), P(t, B.corner, B.corner + 1.0) * (1 - fixC));
    C.fillet.set(P(t, B.fillet - 0.4, B.fillet + 0.6), P(t, B.strip - 0.2, B.strip + 0.8));
    C.upturn.set(P(t, B.turn - 0.3, B.turn + 1.0));
    const fix = P(t, B.sealed - 0.2, B.sealed + 0.2) > 0.5 ? 1 : 0;
    C.openings.set(Math.max(edgeAll, P(t, B.pipe - 0.2, B.pipe + 0.3)), Math.max(edgeAll, P(t, B.drain - 0.2, B.drain + 0.3)), fix);
    env.counter(2, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Forgetting the edges', from + 0.4);
    chip(env, 'flat area: done', [9, 22, 10], P(t, B.flat - 0.2, B.flat + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), '#4A5F7A', 20, 24);
    chip(env, 'edges: forgotten', C.edges.corner, P(t, B.edges - 0.1, B.edges + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, 50, 24);
    note(env, P(t, B.meet - 0.5, B.meet - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'MOST LEAKS START', [['where two things meet', INK]]);
    const e3 = 1 - P(t, B.s4 - 0.3, B.s4);
    chip(env, 'floor–wall corner', C.edges.corner, P(t, B.corner, B.corner + 0.3) * (1 - P(t, B.joint - 0.6, B.joint - 0.3)), RED, 50, 24);
    chip(env, 'parapet joint', C.edges.joint, P(t, B.parapet, B.parapet + 0.3) * (1 - P(t, B.pipe - 0.6, B.pipe - 0.3)), RED, 50, 24);
    chip(env, 'pipe', C.openings.pipe, P(t, B.pipe, B.pipe + 0.3) * e3, RED, 20, 24); chip(env, 'floor trap', C.openings.trap, P(t, B.drain, B.drain + 0.3) * e3, RED, 40, 24);
    note(env, P(t, B.first - 0.5, B.first - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'GOOD PRACTICE', [['treat the edges first', BRAND.orange]]);
    chip(env, 'rounded fillet', C.fillet.at, P(t, B.fillet, B.fillet + 0.3) * (1 - P(t, B.s7 - 0.3, B.s7)), TEAL, 60, 24);
    const a6 = P(t, B.strip - 0.4, B.strip) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a6, 'AT JOINTS AND CORNERS', [['a reinforcing strip', TEAL], ['or an extra layer', INK, P(t, B.extra - 0.4, B.extra)]], { sub: '[ask your applicator what their system uses]' });
    const a7 = P(t, B.turn - 0.3, B.turn + 0.1) * (1 - P(t, B.s8 - 0.3, B.s8));
    note(env, a7, 'IN A BATHROOM', [['turn the coat up the walls', TEAL]], { sub: '[height, and the shower area: ask your engineer]' });
    chip(env, '[height: ask your engineer]', C.upturn.top, P(t, B.high - 0.3, B.high + 0.1) * (1 - P(t, B.s8 - 0.3, B.s8)), '#2F5F92', 30, 24);
    const a8 = P(t, B.sealed - 0.3, B.sealed + 0.1) * f;
    chip(env, 'sealed in', C.openings.pipe, a8, TEAL, 20, 24); chip(env, 'sealed in', C.openings.trap, a8, TEAL, 40, 24);
    note(env, P(t, B.s8 - 0.1, B.s8 + 0.3) * f, 'PIPE OPENINGS + FLOOR TRAP', [['sealed into the coat', TEAL, P(t, B.sealed - 0.3, B.sealed)], ['not left as gaps', INK, P(t, B.gaps - 0.3, B.gaps)]]);
  }
  return { from, to, keys, update, draw, words: ['edges', 'meet', 'corner', 'parapet', 'pipe', 'drain', 'first', 'fillet', 'reinforcing', 'turn', 'high', 'sealed'] };
};
