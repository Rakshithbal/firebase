// Y20 chapter 4 — Causes (S4_1–S4_7). Wide view of the wall section: 3D cause arrows appear one by one, each with a chip (newest orange, older ones
// dim): dried too fast · heat & cold (sun) · brick meets concrete · dampness (wet patch) · soil settling · extra load (stack on the slab) · tree roots
// (tree + roots). Then the column joint: a straight vertical line; the plaster skin slides down to show brick + column, a teal mesh strip runs up
// the joint, the plaster comes back with the strip ghosted under it. Last: a crack filled in pale filler comes back in red.
// [VERIFY: list of causes; mesh treatment at wall–column joints — engineer]
import { W, chip, note, TEAL, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { reason: w('S4_1', 'reason'), curing: w('S4_2', 'curing'), heat: w('S4_2', 'heat'), shrink: w('S4_2', 'shrink'), joint: w('S4_3', 'joint'), damp: w('S4_3', 'dampness'),
    soil: w('S4_4', 'soil'), load: w('S4_4', 'load'), roots: w('S4_4', 'roots'), s5: tl.start('S4_5'), vert: w('S4_5', 'vertical'), col: w('S4_5', 'column'),
    s6: tl.start('S4_6'), mesh: w('S4_6', 'mesh'), plaster: w('S4_6', 'plaster'), again: w('S4_6', 'again'), s7: tl.start('S4_7'), filled: w('S4_7', 'filled'), cause: w('S4_7', 'cause'), back: w('S4_7', 'back') };
  const K = C.cams;
  const CA = [['dried too fast', 'curing', B.curing, [13.2, 13.5, 9.2]], ['heat & cold', 'heat', B.heat, [3.6, 13, 17.4]], ['brick meets concrete', 'joint', B.joint, [C.at.COL.x0 - 1.2, 14.5, 8.4]],
    ['dampness', 'damp', B.damp, [8.0, 13.5, 0.9]], ['soil settling', 'soil', B.soil, [16, 17.4, 2.2]], ['extra load', 'load', B.load, [22.5, 23, 17.5]], ['tree roots', 'roots', B.roots, [28.8, 13.5, 10.2]]];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.causes, { s: 23, yaw: -0.3 })), HOLD(B.curing + 0.2, K.causes), HOLD(B.soil, Object.assign({}, K.causes, { s: 20, yaw: -0.72, fx: 18 })),
    HOLD(B.vert - 0.1, K.joint), HOLD(B.mesh + 0.2, Object.assign({}, K.joint, { s: 62, yaw: -0.55 })), HOLD(B.again + 0.2, Object.assign({}, K.joint, { s: 62, yaw: -0.55 })),
    HOLD(B.s7 + 0.6, Object.assign({}, K.hair, { s: 70, fx: 14.0, fz: 2.6, ty: 500, yaw: -0.2 })), HOLD(to + 0.6, Object.assign({}, K.hair, { s: 74, fx: 14.0, fz: 2.6, ty: 500, yaw: -0.05 }))];
  const inWin = (t) => t >= from && t < to;
  const cur = (t) => { let k = -1; CA.forEach(([, , t0], i) => { if (t >= t0 - 0.3) k = i; }); return k; };
  function update(t) {
    if (!inWin(t)) return;
    const gone = 1 - P(t, B.vert - 1.2, B.vert - 0.6), k = cur(t);
    CA.forEach(([, key, t0], i) => { const a = C.causes[key]; a.set(P(t, t0 - 0.4, t0 + 0.2) * gone); a.tone(i === k ? 1 : 0); });
    C.sun.set(P(t, B.heat - 0.5, B.heat) * gone); C.damp.set(P(t, B.damp - 0.4, B.damp + 0.4) * gone); C.load.set(P(t, B.load - 0.6, B.load + 0.3) * gone); C.tree.set(P(t, B.roots - 0.7, B.roots - 0.1) * gone, P(t, B.roots - 0.2, B.roots + 0.6) * gone);
    C.hairline.set(P(t, B.curing - 0.3, B.curing + 0.6) * gone, undefined, 0.8);
    // column joint
    C.joint.line(P(t, B.vert - 0.4, B.vert + 0.6), '#2E1D14', 1 - P(t, B.mesh - 0.8, B.mesh - 0.5));
    const rv = P(t, B.mesh - 0.8, B.mesh - 0.1) * (1 - P(t, B.plaster - 0.1, B.plaster + 0.7)); C.joint.reveal(rv);
    C.joint.mesh(P(t, B.mesh - 0.1, B.mesh + 0.6) * (t < B.s7 ? 1 : 0)); if (t > B.plaster + 0.7) C.joint.meshFront(0.45 * (1 - P(t, B.s7 - 0.4, B.s7)));
    // comes back
    C.comeback.set(P(t, B.filled - 0.3, B.filled + 0.5), P(t, B.back - 0.6, B.back + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Causes', from + 0.4);
    const k = cur(t), ga = 1 - P(t, B.vert - 1.2, B.vert - 0.6);
    CA.forEach(([s, , t0, at], i) => chip(env, s, at, P(t, t0 - 0.2, t0 + 0.2) * ga, i === k ? BRAND.orange : '#2F5F92', 30, 22));
    note(env, P(t, B.reason - 0.4, B.reason) * (1 - P(t, B.curing - 0.6, B.curing - 0.2)), 'CRACKS USUALLY', [['have a reason', BRAND.orange]]);
    const a1 = P(t, B.vert - 0.4, B.vert) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a1, 'VERY COMMON', [['a straight vertical line', INK], ['where brick meets a column', BRAND.orange, P(t, B.col - 0.4, B.col)]]);
    const jp = [C.at.COL.x0 + 0.7, 19.6, 9.6];
    chip(env, 'brick', [C.at.COL.x0 - 1.0, 19.6, 1.8], P(t, B.mesh - 0.5, B.mesh - 0.2) * (1 - P(t, B.plaster, B.plaster + 0.3)), '#7D7770', 0, 20);
    chip(env, 'column', [C.at.COL.x0 + 0.7, 19.6, 1.8], P(t, B.mesh - 0.4, B.mesh - 0.1) * (1 - P(t, B.plaster, B.plaster + 0.3)), '#7D7770', 0, 20);
    const a2 = P(t, B.mesh - 0.4, B.mesh) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a2, 'A MASON OFTEN TREATS IT', [['with a mesh strip', TEAL], ['under the plaster', INK, P(t, B.plaster - 0.3, B.plaster + 0.1)]], { sub: '[confirm with your engineer]' });
    const a3 = P(t, B.filled - 0.4, B.filled) * f;
    note(env, a3, 'FILLED, CAUSE NOT FIXED?', [['it will usually come back', '#FFD2CA', P(t, B.back - 0.5, B.back)]], { kc: '#FF8A7A' });
    chip(env, 'comes back', [C.comeback.at[0], 19.6, C.comeback.at[2] + 0.6], P(t, B.back, B.back + 0.3) * f, RED, 30, 24);
  }
  return { from, to, keys, update, draw, words: ['reason', 'curing', 'heat', 'joint', 'dampness', 'soil', 'load', 'roots', 'column', 'mesh', 'back'] };
};
