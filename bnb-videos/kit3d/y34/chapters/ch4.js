// Y34 chapter 4 — Wastage (S4_1–S4_4). A bag splits open with a small grey puff (torn bags); mortar drops from the plaster wall onto the plinth ("mix
// dropped", "plaster that falls"). S4_2: a bag on a damp patch turns hard and cracks, in red. S4_3: a thin orange layer settles on top of the pile:
// "+ wastage · ask your engineer" (no percentage). S4_4: the pile lifts onto a pallet and a teal cover drops over it: "off the floor · covered · oldest first".
// [VERIFY: common causes of cement loss on site; storage advice (off the floor, covered, oldest first) — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { waste: w('S4_1', 'wastage'), torn: w('S4_1', 'torn'), floor: w('S4_1', 'floor'), plaster: w('S4_1', 'plaster'), falls: w('S4_1', 'falls'), s2: tl.start('S4_2'), damp: w('S4_2', 'damp'), harden: w('S4_2', 'harden'),
    s3: tl.start('S4_3'), extra: w('S4_3', 'extra'), depends: w('S4_3', 'depends'), workers: w('S4_3', 'workers'), margin: w('S4_3', 'margin'),
    s4: tl.start('S4_4'), storage: w('S4_4', 'storage'), off: w('S4_4', 'off'), covered: w('S4_4', 'covered'), oldest: w('S4_4', 'oldest') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.waste, { s: 36, yaw: -0.35 })), HOLD(B.torn - 0.3, K.torn), HOLD(B.floor + 0.1, Object.assign({}, K.plaster, { s: 50, yaw: -0.2, fy: 20.5, fz: 2.4 })),
    HOLD(B.s2 + 0.1, K.damp), HOLD(B.harden + 0.3, Object.assign({}, K.damp, { s: 135, yaw: 0.15 })),
    HOLD(B.s3 + 0.3, Object.assign({}, K.pile, { s: 86 })), HOLD(B.depends, Object.assign({}, K.pile, { s: 92, yaw: -0.2 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.pile, { s: 84, yaw: 0.2, fz: 1.6 })), HOLD(to + 0.6, Object.assign({}, K.pile, { s: 80, yaw: 0.4, fz: 1.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.bagPile.set(12, { extra: P(t, B.extra - 0.3, B.extra + 0.5), pallet: P(t, B.off - 0.4, B.off + 0.5), cover: P(t, B.covered - 0.4, B.covered + 0.6) });
    C.torn.set(P(t, from, from + 0.6), P(t, B.torn - 0.1, B.torn + 1.3));
    C.mortarDrops.set(P(t, B.floor - 0.4, B.falls + 0.8));
    C.damp.set(P(t, from + 0.2, from + 0.8), P(t, B.damp, B.harden + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Wastage', from + 0.4);
    const a1 = P(t, B.torn - 0.4, B.torn) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'WHERE CEMENT IS LOST', [['torn bags', RED, P(t, B.torn - 0.4, B.torn)], ['mix and plaster on the floor', RED, P(t, B.floor - 0.4, B.floor)]]);
    chip(env, 'torn bag', C.torn.at, P(t, B.torn + 0.3, B.torn + 0.6) * (1 - P(t, B.floor - 0.4, B.floor)), RED, 10, 24);
    chip(env, 'dropped & fallen', C.mortarDrops.at, P(t, B.plaster, B.plaster + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2)), RED, 0, 24);
    const a2 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, 'DAMP GROUND', [['bags can harden', RED, P(t, B.harden - 0.4, B.harden)], ['before they\u2019re opened', INK, P(t, B.harden, B.harden + 0.4)]]);
    chip(env, 'hardened', C.damp.at, P(t, B.harden + 0.3, B.harden + 0.7) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 10, 24);
    const a3 = P(t, B.extra - 0.4, B.extra) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'A SMALL EXTRA', [['how much depends on your site', INK, P(t, B.depends - 0.4, B.depends)], ['ask your engineer', TEAL, P(t, B.margin - 0.6, B.margin - 0.2)]]);
    chip(env, '+ wastage \u00B7 ask your engineer', C.bagPile.top, P(t, B.extra + 0.3, B.extra + 0.7) * (1 - P(t, B.s4 - 0.4, B.s4)), BRAND.orange, 10, 24);
    const a4 = P(t, B.s4 - 0.2, B.s4 + 0.2) * f;
    note(env, a4, 'THE BEST SAVING: STORAGE', [['off the floor \u00B7 covered', TEAL, P(t, B.off - 0.4, B.covered)], ['used oldest first', TEAL, P(t, B.oldest - 0.4, B.oldest)]]);
    chip(env, 'off the floor', [C.at.PX + 2.6, C.at.PY - 2.4, 0.3], P(t, B.off + 0.2, B.off + 0.5) * f, TEAL, 0, 22);
    chip(env, 'covered', C.bagPile.top, P(t, B.covered + 0.4, B.covered + 0.7) * f, TEAL, 10, 24);
  }
  return { from, to, keys, update, draw, words: ['wastage', 'torn', 'floor', 'damp', 'harden', 'extra', 'engineer', 'storage', 'covered', 'oldest'] };
};
