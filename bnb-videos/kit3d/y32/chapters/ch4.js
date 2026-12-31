// Y32 chapter 4 — Condensation (S4_1–S4_5). The upstairs bathroom fills with steam curls ("cooking, bathing and drying clothes"), droplet beads
// form on the tiles ("droplets"), mould specks appear in the ceiling corners; downstairs the cupboard pulls away from the wall and mould sits
// behind it. S4_4: a plastic square presses onto the wall ("tape a small square"); S4_5 split: droplets on its front face ("air" → likely
// condensation) vs a second square with droplets behind it ("wall" → water coming through the wall); the moisture map washes over the wall.
// [VERIFY: signs of condensation; the plastic-sheet test and how reliable it is — engineer]
import { W, chip, note, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { inside: w('S4_1', 'inside'), s2: tl.start('S4_2'), cooking: w('S4_2', 'cooking'), air: w('S4_2', 'air'), droplets: w('S4_2', 'droplets'), cold: w('S4_2', 'cold'),
    s3: tl.start('S4_3'), beads: w('S4_3', 'beads'), mould: w('S4_3', 'mould'), corners: w('S4_3', 'corners'), cupboards: w('S4_3', 'cupboards'), ceiling: w('S4_3', 'ceiling'),
    s4: tl.start('S4_4'), tape: w('S4_4', 'tape'), plastic: w('S4_4', 'plastic'), overnight: w('S4_4', 'overnight'),
    s5: tl.start('S4_5'), room: w('S4_5', 'room'), likely: w('S4_5', 'likely'), wall: w('S4_5', 'wall'), wet: w('S4_5', 'wet'), through: w('S4_5', 'through') };
  const keys = [HOLD(from + 0.6, cam(K.upstairs, { s: 28, yaw: 0.0 })), HOLD(B.s2 + 0.2, cam(K.bath, { s: 40 })), HOLD(B.droplets - 0.1, cam(K.bath, { s: 52, fx: 19.5, fz: C.at.US + 3.4, yaw: -0.05 })),
    HOLD(B.mould - 0.2, cam(K.bath, { s: 44, fz: C.at.US + 5.6, yaw: 0.15 })), HOLD(B.cupboards + 0.7, cam(K.room, { s: 36, fx: 14.5, yaw: -0.25 })),
    HOLD(B.s4 + 0.1, cam(K.test, { s: 52 })), HOLD(B.s5 + 0.2, cam(K.test, { s: 62, fx: 17.5, fz: 5.4 })), HOLD(B.through - 0.5, cam(K.section, { s: 30, yaw: -0.05, fz: 9.5 })), HOLD(to + 0.4, cam(K.section, { s: 30, yaw: 0.02, fz: 9.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const pull = P(t, B.cupboards + 0.4, B.cupboards + 1.4) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.6));
    C.wall.set({ mould: P(t, B.cupboards + 0.5, B.cupboards + 1.6) * (1 - P(t, B.s4, B.s4 + 0.6)) });
    C.cupboard.set(pull, 1);
    C.cond.set(P(t, B.cooking - 0.4, B.cooking + 0.6) * (1 - P(t, B.s4, B.s4 + 1)), t, P(t, B.droplets - 0.2, B.beads + 0.8), P(t, B.corners - 0.3, B.corners + 0.6));
    const sq = P(t, B.tape - 0.3, B.tape + 0.7) * (1 - P(t, B.through - 0.7, B.through - 0.3));
    C.squares[0].set(sq, 'front', P(t, B.room - 0.2, B.room + 0.6));
    C.squares[1].set(P(t, B.wall - 0.5, B.wall + 0.3) * (1 - P(t, B.through - 0.7, B.through - 0.3)), 'back', P(t, B.wet - 0.3, B.wet + 0.5));
    C.moist.set(P(t, B.through - 0.4, B.through + 0.3), 0, P(t, B.through - 0.3, B.through + 1.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'Condensation', from + 0.4);
    note(env, P(t, B.cooking - 0.4, B.cooking) * (1 - P(t, B.s3 - 0.3, B.s3)), 'MOISTURE FROM INSIDE', [['cooking · bathing · drying clothes', INK], ['droplets on cold surfaces', BRAND.orange, P(t, B.droplets - 0.4, B.droplets)]]);
    chip(env, 'beads of water', C.cond.beadsAt, P(t, B.beads - 0.1, B.beads + 0.3) * (1 - P(t, B.mould - 0.3, B.mould)), '#2F5F92', 40, 24);
    chip(env, 'mould in corners', C.cond.mouldAt, P(t, B.corners - 0.1, B.corners + 0.3) * (1 - P(t, B.cupboards + 0.3, B.cupboards + 0.6)), RED, -30, 24, 80);
    chip(env, 'behind cupboards', C.wall.mouldAt, P(t, B.cupboards + 1.0, B.cupboards + 1.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 30, 24, 40);
    note(env, P(t, B.tape - 0.5, B.tape - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'A SIMPLE TEST', [['tape a small plastic square', BRAND.orange], ['leave it overnight', INK, P(t, B.overnight - 0.4, B.overnight)]]);
    chip(env, 'air', C.squares[0].at, P(t, B.room, B.room + 0.3) * (1 - P(t, B.through - 0.7, B.through - 0.4)), '#2F5F92', 115, 28);
    chip(env, 'wall', C.squares[1].at, P(t, B.wet - 0.1, B.wet + 0.3) * (1 - P(t, B.through - 0.7, B.through - 0.4)), RED, 115, 28);
    note(env, P(t, B.room - 0.3, B.room + 0.1) * (1 - P(t, B.through - 0.6, B.through - 0.3)), 'WHERE DID THE WATER FORM?', [['room side: likely condensation', INK, P(t, B.likely - 0.4, B.likely)], ['wall side: coming through the wall', RED, P(t, B.wet - 0.3, B.wet)]]);
    note(env, P(t, B.through - 0.2, B.through + 0.2) * f, 'MOISTURE MAP', [['where each type of damp sits', INK]]);
  }
  return { from, to, keys, update, draw, words: ['inside', 'cooking', 'droplets', 'beads', 'mould', 'corners', 'cupboards', 'tape', 'plastic', 'room', 'likely', 'wall', 'wet'] };
};
