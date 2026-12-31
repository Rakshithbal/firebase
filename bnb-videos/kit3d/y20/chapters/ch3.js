// Y20 chapter 3 — Horizontal cracks (S3_1–S3_3). A long crack draws itself along the wall just under the roof slab; chips near the floor · near the
// slab · along a long wall; red pressure arrows push at the wall and down on the slab, a damp patch spreads at the base; helmet + "engineer first".
// [VERIFY: causes of horizontal cracks — engineer]
import { W, chip, note, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { hor: w('S3_1', 'horizontal'), along: w('S3_1', 'along'), floor: w('S3_1', 'floor'), slab: w('S3_1', 'slab'), long: w('S3_1', 'long'), s2: tl.start('S3_2'), press: w('S3_2', 'pressure'),
    mov: w('S3_2', 'movement'), moist: w('S3_2', 'moisture'), s3: tl.start('S3_3'), ser: w('S3_3', 'seriously'), eng: w('S3_3', 'engineer'), rep: w('S3_3', 'repair') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.slab, { s: 34, yaw: -0.5 })), HOLD(B.hor + 0.4, K.slab), HOLD(B.s2 + 0.2, Object.assign({}, K.causes, { s: 24, yaw: -0.62, fz: 5 })),
    HOLD(B.s3 + 0.4, Object.assign({}, K.front, { s: 28, yaw: -0.25, fy: 17, fz: 4.5 })), HOLD(to + 0.6, Object.assign({}, K.front, { s: 29, yaw: -0.1, fy: 17, fz: 4.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.horizontal.set(P(t, B.hor - 0.3, B.long + 0.4));
    const pa = 1 - P(t, B.s3 + 0.2, B.s3 + 0.7); C.pressure[0].set(P(t, B.press - 0.4, B.press) * pa); C.pressure[1].set(P(t, B.press - 0.2, B.press + 0.2) * pa);
    C.pressure[2].set(P(t, B.mov - 0.4, B.mov) * pa); C.pressure[3].set(P(t, B.mov - 0.2, B.mov + 0.2) * pa); C.damp.set(P(t, B.moist - 0.4, B.moist + 0.5) * (0.4 + 0.6 * pa));
    C.helmet.set(P(t, B.eng - 0.4, B.eng + 0.4), 15, 12);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Horizontal cracks', from + 0.4);
    chip(env, 'HORIZONTAL', [16.5, 19.6, C.at.ZT - 0.4], P(t, B.along - 0.2, B.along + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), '#2F5F92', 44, 24);
    const a0 = P(t, B.floor - 0.4, B.floor) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a0, 'SOMETIMES', [['near the floor \u00B7 near the slab', INK], ['or along a long wall', INK, P(t, B.long - 0.4, B.long)]]);
    const a1 = P(t, B.press - 0.5, B.press - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'CAN POINT TO', [['pressure \u00B7 slab movement', INK], ['moisture problems', INK, P(t, B.moist - 0.4, B.moist)]], { sub: '[confirm with your engineer]' });
    const a2 = P(t, B.ser - 0.4, B.ser) * f;
    note(env, a2, 'TREAT THESE SERIOUSLY', [['engineer first', BRAND.orange, P(t, B.eng - 0.3, B.eng + 0.1)], ['before any repair', INK, P(t, B.rep - 0.4, B.rep)]]);
  }
  return { from, to, keys, update, draw, words: ['horizontal', 'pressure', 'slab', 'moisture', 'seriously', 'engineer'] };
};
