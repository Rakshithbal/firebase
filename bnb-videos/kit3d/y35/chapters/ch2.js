// Y35 chapter 2 — Bathroom (S2_1–S2_7). The bathroom zone glows in its cut-away; the floor tiles lift like a lid and the lower wall tiles fade
// to show the hidden layer (S2_1); "bond with the tile layer · flexible at corners and joints" (S2_2); the two-part bucket pair mixes and a teal
// coat spreads over the floor (S2_3); a tin + brush lays a pale-blue sample beside it, "tiles over it? check the maker" (S2_4); the coat turns up
// the walls and the floor trap + pipe collar ring teal (S2_5); the tiles drop back, grout joints (S2_6); the floor grout glows teal
// "water-resistant grout", "ask your tiler" (S2_7).
// [VERIFY: types used under tiles; tile compatibility of liquid membranes; coverage, upturn, sealing; grout types — engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), FL2 = C.at.FL2;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { hidden: w('S2_1', 'hidden'), every: w('S2_1', 'every'), s2: tl.start('S2_2'), bond: w('S2_2', 'bond'), corners: w('S2_2', 'corners'),
    s3: tl.start('S2_3'), two: w('S2_3', 'twopart'), widely: w('S2_3', 'widely'), s4: tl.start('S2_4'), liq: w('S2_4', 'liquid'), maker: w('S2_4', 'maker'),
    s5: tl.start('S2_5'), whole: w('S2_5', 'whole'), turn: w('S2_5', 'turn'), trap: w('S2_5', 'trap'), pipe: w('S2_5', 'pipe'),
    s6: tl.start('S2_6'), joints: w('S2_6', 'joints'), grouts: w('S2_6', 'grouts'), s7: tl.start('S2_7'), epoxy: w('S2_7', 'epoxytype'), tiler: w('S2_7', 'tiler') };
  if (B.epoxy === B.s7) B.epoxy = B.s7 + 0.3;
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 30, yaw: 0.1, fx: 19, fy: 16, fz: C.at.FL2 + 2, tx: 1100 })), HOLD(B.hidden - 0.3, cam(K.bath, { s: 99 })),
    HOLD(B.s2 + 0.2, cam(K.bathTop, { s: 102, yaw: 0.3 })), HOLD(B.s3 + 0.3, cam(K.bathTop, { s: 109, yaw: 0.05 })), HOLD(B.s5 + 0.2, cam(K.bath, { s: 106, yaw: 0.28, pitch: 1.12 })),
    HOLD(B.s6 + 0.2, cam(K.bathTop, { s: 119, yaw: -0.05, fz: FL2 + 0.4 })), HOLD(B.s7 + 0.3, cam(K.bath, { s: 99, yaw: 0.12 })), HOLD(to + 0.5, cam(K.bath, { s: 92, yaw: 0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.zones.set([0, P(t, from + 0.5, from + 1.1) * (1 - P(t, B.hidden, B.hidden + 0.8))]);
    const lid = P(t, B.hidden - 0.2, B.every + 0.4) * (1 - P(t, B.joints - 0.4, B.joints + 0.8));
    C.bath.set({ lid, lowerWall: 1 - 0.85 * lid, coat: P(t, B.widely - 0.3, B.widely + 1.6), up: P(t, B.turn - 0.2, B.turn + 0.9), swatch: P(t, B.liq + 0.3, B.liq + 0.8) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.3)),
      seal: P(t, B.trap - 0.3, B.trap + 0.3) * 0.5 + P(t, B.pipe - 0.3, B.pipe + 0.3) * 0.5, grout: P(t, B.epoxy - 0.2, B.epoxy + 0.6) });
    C.products.pair.set(P(t, B.s3 - 0.1, B.s3 + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.1)), [18.7, 16.4, FL2 + 0.1], 0.3, 0.95);
    C.products.mixPair(P(t, B.two - 0.4, B.two + 0.8));
    C.products.tin.set(P(t, B.s4 - 0.1, B.s4 + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)), [22.0, 18.6, FL2 + 0.1], -0.4, 0.9);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const b = C.bath;
    env.chapterCard(t, 2, 'Bathroom', from + 0.4);
    chip(env, 'hidden under tiles', b.floor, P(t, B.hidden + 0.3, B.hidden + 0.7) * (1 - P(t, B.every - 0.3, B.every)), '#4A5F7A', 60, 24);
    chip(env, 'wet every day', b.floor, P(t, B.every, B.every + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), '#3E8EDB', 60, 24);
    note(env, P(t, B.bond - 0.4, B.bond) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WHAT MATTERS HERE', [['a good bond with the tile layer', INK], ['flexible at corners and joints', TEAL, P(t, B.corners - 0.4, B.corners)]], { w: 660 });
    chip(env, 'cement-based · flexible two-part', b.floor, P(t, B.two - 0.2, B.two + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 70, 24);
    chip(env, 'liquid membrane', b.swatch, P(t, B.liq + 0.4, B.liq + 0.8) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F5F92', 30, 24);
    note(env, P(t, B.maker - 0.6, B.maker - 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'TILES OVER IT?', [['check what the maker says', BRAND.orange]]);
    chip(env, 'whole floor', b.floor, P(t, B.whole - 0.2, B.whole + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 20, 24);
    chip(env, 'turned up the walls', b.up, P(t, B.turn - 0.1, B.turn + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 20, 24, 60);
    chip(env, 'trap sealed', b.trap, P(t, B.trap - 0.1, B.trap + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, -50, 22);
    chip(env, 'pipe sealed', b.pipe, P(t, B.pipe - 0.1, B.pipe + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 30, 22);
    chip(env, 'tile joints matter too', b.floor, P(t, B.joints + 0.3, B.joints + 0.7) * (1 - P(t, B.epoxy - 0.3, B.epoxy)), '#4A5F7A', 40, 24);
    chip(env, 'water-resistant grout · e.g. epoxy-type', b.floor, P(t, B.epoxy, B.epoxy + 0.4) * (1 - P(t, B.tiler - 0.6, B.tiler - 0.2)), TEAL, 40, 24);
    note(env, P(t, B.tiler - 0.5, B.tiler) * f, 'ASK YOUR TILER', [['which grout, and why?', TEAL]]);
  }
  return { from, to, keys, update, draw, words: ['hidden', 'bond', 'corners', 'cementbased', 'twopart', 'liquid', 'maker', 'whole', 'turn', 'trap', 'epoxytype', 'grout', 'tiler'] };
};
