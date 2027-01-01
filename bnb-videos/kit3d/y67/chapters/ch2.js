// Y67 chapter 2 — Steel and cover (S2_1–S2_7). A ghost of the finished slab shows the concrete layer round the steel: "cover". S2_3 close on the
// front-left corner: the bars drop flat onto the plates (red), a rust tint creeps along them and a crack opens in the ghost slab. S2_4 rewind: cover
// blocks slide in under the bars (teal) and the mesh lifts. S2_5 low view under the mesh: blocks spread across it; the drawing board unrolls with a blank
// tag "[cover: as your drawing says]". S2_6 the stair opening: extra bars round it glow. S2_7 ghost footprints push the top bars down (red), then a plank
// walkway lays across and chairs slide under the top bars (teal).
// [VERIFY: missing cover → rust and cracking; cover blocks spread across the mesh and at the edges; steel checked against the drawing incl. extra bars at
//  openings; planks and supports under top bars — engineer]
import { W, chip, note, site, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, ZS = S.ZS;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), s2: tl.start('S2_2'), protects: w('S2_2', 'protects'), layer: w('S2_2', 'layer'), outside: w('S2_2', 'outside'), cover: w('S2_2', 'cover'),
    s3: tl.start('S2_3'), touch: w('S2_3', 'touch'), years: w('S2_3', 'years'), rusting: w('S2_3', 'rusting'), crack: w('S2_3', 'crack'),
    s4: tl.start('S2_4'), fix: w('S2_4', 'fix'), cov4: w('S2_4', 'cover'), edges: w('S2_4', 'edges'), holding: w('S2_4', 'holding'),
    s5: tl.start('S2_5'), look: w('S2_5', 'look'), spread: w('S2_5', 'spread'), few: w('S2_5', 'few'), much: w('S2_5', 'much'), drawing: w('S2_5', 'drawing'),
    s6: tl.start('S2_6'), d6: w('S2_6', 'drawing'), bars: w('S2_6', 'bars'), spacing: w('S2_6', 'spacing'), extra: w('S2_6', 'extra'), openings: w('S2_6', 'openings'),
    s7: tl.start('S2_7'), feet: w('S2_7', 'feet'), planks: w('S2_7', 'planks'), supports: w('S2_7', 'supports'), drawn: w('S2_7', 'drawn') };
  const yardDraw = { s: 95, yaw: -0.12, pitch: 1.36, tx: 1240, ty: 540, fx: 21.5, fy: 2.0, fz: 7.4 };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.meshc, { s: 38, yaw: -0.55 })), HOLD(B.s2 + 0.4, Object.assign({}, K.corner, { s: 70 })), HOLD(B.touch - 0.2, Object.assign({}, K.corner, { s: 92 })),
    HOLD(B.crack - 0.3, Object.assign({}, K.corner, { s: 74, yaw: 0.3 })), HOLD(B.s4 + 0.2, Object.assign({}, K.corner, { s: 92, yaw: 0.4 })), HOLD(B.s5 + 0.2, Object.assign({}, K.meshc, { s: 52, pitch: 1.22, yaw: -0.15, fy: 15 })),
    HOLD(B.much - 0.2, Object.assign({}, K.meshc, { s: 50, pitch: 1.22, yaw: 0.1, fy: 15 })), HOLD(B.drawing + 0.6, yardDraw), HOLD(B.s6 + 0.6, Object.assign({}, yardDraw, { yaw: -0.02 })),
    HOLD(B.extra - 0.3, Object.assign({}, K.opening, { s: 38 })), HOLD(B.s7 - 0.2, Object.assign({}, K.opening, { s: 40, yaw: 0.4 })), HOLD(B.feet - 0.1, Object.assign({}, K.edge, { s: 60, fx: 9, fy: 10.6, fz: ZS + 0.6, yaw: -0.25 })),
    HOLD(B.planks - 0.1, Object.assign({}, K.top, { s: 30, fy: 17, yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.top, { s: 30, fy: 16, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const bad = P(t, B.touch - 0.3, B.touch + 0.3), fx = P(t, B.cov4 - 0.3, B.holding + 0.3), lift = t < B.cov4 ? 1 - bad : P(t, B.holding - 0.5, B.holding + 0.3);
    const covP = t < B.cov4 - 0.3 ? 1 - bad : fx, covGlow = P(t, B.cov4 - 0.3, B.cov4) * (1 - P(t, B.s6 - 0.4, B.s6));
    const dipK = P(t, B.feet, B.feet + 0.8) * (1 - P(t, B.supports - 0.2, B.supports + 0.5));
    site(env, { lift, cov: covP, covGlow, rust: P(t, B.rusting - 0.6, B.rusting + 0.8) * (1 - fx), red: bad * (1 - fx), xtra: P(t, B.extra - 0.2, B.extra + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)),
      chairs: P(t, B.supports - 0.3, B.supports + 0.8), chairGlow: P(t, B.supports - 0.3, B.supports) * (1 - P(t, to - 1.2, to)), planks: P(t, B.planks - 0.3, B.planks + 1.0),
      plankGlow: P(t, B.planks - 0.3, B.planks) * (1 - P(t, to - 1.2, to)), dip: dipK, dipRed: dipK, openGlow: P(t, B.extra - 0.2, B.extra + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)) * 0.6 });
    const gh = P(t, B.layer - 0.4, B.layer + 0.1) * (1 - P(t, B.touch - 0.4, B.touch)) + P(t, B.crack - 0.5, B.crack) * (1 - P(t, B.s4 - 0.3, B.s4));
    S.concrete.set(gh, 1, null, 0, 0, 0.42 * gh); S.cracks.corner(P(t, B.crack - 0.2, B.crack + 0.8) * (1 - P(t, B.s4 - 0.3, B.s4)));
    S.drawing.set(P(t, B.much - 0.4, B.much + 0.2) * (1 - P(t, B.extra - 0.8, B.extra - 0.3)), P(t, B.much - 0.2, B.drawing)); S.drawing.redraw('d' + (t > B.drawing - 0.2 && t < B.s6 ? 1 : 0), t > B.drawing - 0.2 && t < B.s6 ? 1 : 0);
    S.feet.set(P(t, B.feet - 0.3, B.feet + 0.2) * (1 - P(t, B.planks - 0.2, B.planks + 0.3)), P(t, B.feet - 0.3, B.feet + 1.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(2, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 2, 'Steel and cover', from + 0.4);
    note(env, P(t, B.protects - 0.4, B.protects) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CONCRETE PROTECTS THE STEEL', [['the layer between steel and outside', INK, P(t, B.layer - 0.3, B.layer)], ['is called cover', BRAND.orange, P(t, B.cover - 0.4, B.cover)]], { w: 680 });
    chip(env, 'cover', [4.7, 8.6, ZS + 0.1], P(t, B.cover, B.cover + 0.3) * (1 - P(t, B.touch - 0.4, B.touch - 0.1)), BRAND.orange, 30, 26);
    note(env, P(t, B.touch - 0.3, B.touch + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'BARS ON THE PLATES', [['no cover there at all', '#FFD2CA'], ['moisture, rust, then cracks', '#FFD2CA', P(t, B.rusting - 0.3, B.rusting)]], { kc: '#FF8A7A', w: 600 });
    chip(env, 'no cover here', S.mesh.corner, P(t, B.touch + 0.3, B.touch + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 30, 24);
    note(env, P(t, B.fix - 0.3, B.fix + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'LIFT THE STEEL', [['small cover blocks under the bars', TEAL, P(t, B.cov4 - 0.3, B.cov4)], ['and at the edges', TEAL, P(t, B.edges - 0.3, B.edges)]], { w: 640 });
    chip(env, 'cover block', S.covers.corner, P(t, B.holding, B.holding + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 40, 24);
    note(env, P(t, B.look - 0.3, B.look + 0.1) * (1 - P(t, B.much - 0.3, B.much)), 'LOOK UNDER THE MESH', [['blocks spread across it', TEAL, P(t, B.spread - 0.3, B.spread)], ['not just a few', INK, P(t, B.few - 0.3, B.few)]], { w: 580 });
    note(env, P(t, B.much - 0.3, B.much + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'HOW MUCH COVER?', [['the drawing says', BRAND.orange, P(t, B.drawing - 0.4, B.drawing)]], { w: 520 });
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.s7 - 0.3, B.s7)), 'YOUR ENGINEER CHECKS THE STEEL', [['the bars \u00B7 the spacing', INK, P(t, B.bars - 0.3, B.spacing)], ['extra bars around openings', BRAND.orange, P(t, B.extra - 0.3, B.extra)]], { w: 660, sub: '[against the drawing]' });
    chip(env, 'extra bars', S.mesh.opening, P(t, B.extra + 0.2, B.extra + 0.5) * (1 - P(t, B.s7 - 0.5, B.s7 - 0.2)), BRAND.orange, 30, 24, -40);
    note(env, P(t, B.s7 - 0.2, B.s7 + 0.2) * f, 'POUR DAY', [['many feet walk on the mesh', '#FFD2CA', 1 - 0.5 * P(t, B.planks - 0.3, B.planks)], ['planks + supports under top bars', TEAL, P(t, B.planks - 0.3, B.planks)]], { w: 640 });
    chip(env, 'top bars pushed down', S.topBars.at, P(t, B.feet + 0.5, B.feet + 0.8) * (1 - P(t, B.planks - 0.5, B.planks - 0.2)), RED, 50, 24);
    chip(env, 'planks', S.planks.at, P(t, B.planks + 0.6, B.planks + 0.9) * f, TEAL, 30, 24);
    chip(env, 'supports', [12.5, 9.1, ZS + 0.6], P(t, B.supports + 0.5, B.supports + 0.8) * f, TEAL, 30, 24);
  }
  return { from, to, keys, update, draw, words: ['protects', 'cover', 'touch', 'rusting', 'crack', 'fix', 'edges', 'spread', 'few', 'drawing', 'bars', 'spacing', 'extra', 'feet', 'planks', 'supports'] };
};
