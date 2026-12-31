// Y48 chapter 3 — Careless storage (S3_1–S3_7). Mistakes in red: cement bags on wet ground with a puddle and lumps; the steel bundle in mud with a
// rust tint; the sand heap slumping into soil. The orange idea: orange zone markings on the empty site ("plan the space before the truck").
// Fixes in teal: bags on a raised wooden pallet under a tarpaulin, older bags nudged to the front; steel on blocks under a cover; sand and aggregate on
// a clean base; bricks and tile boxes stacked level; a small lockable store; a damaged bag → "show your engineer".
// [VERIFY: storage advice for cement, steel, sand, aggregate, bricks, tiles; damp cement can form lumps — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), s2: tl.start('S3_2'), damp: w('S3_2', 'damp'), lumps: w('S3_2', 'lumps'), steel: w('S3_2', 'steel'), rust: w('S3_2', 'rust'), sand: w('S3_2', 'sand'), dirt: w('S3_2', 'dirt'), washes: w('S3_2', 'washes'),
    s3: tl.start('S3_3'), truck: w('S3_3', 'truck'), decide: w('S3_3', 'decide'),
    s4: tl.start('S3_4'), floor: w('S3_4', 'floor'), raised: w('S3_4', 'raised'), walls: w('S3_4', 'walls'), covered: w('S3_4', 'covered'), older: w('S3_4', 'older'),
    s5: tl.start('S3_5'), blocks: w('S3_5', 'blocks'), cov5: w('S3_5', 'covered'), sand5: w('S3_5', 'sand'), base: w('S3_5', 'base'), drains: w('S3_5', 'drains'),
    s6: tl.start('S3_6'), bricks: w('S3_6', 'bricks'), level: w('S3_6', 'level'), secure: w('S3_6', 'secure'), s7: tl.start('S3_7'), damaged: w('S3_7', 'damaged'), eng: w('S3_7', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 48, yaw: -0.6 })), HOLD(B.s2 + 0.2, Object.assign({}, K.cementc, { s: 86, yaw: -0.35 })), HOLD(B.lumps + 0.2, Object.assign({}, K.cementc, { s: 102, yaw: -0.1, fz: 1.2 })),
    HOLD(B.steel - 0.2, Object.assign({}, K.steelc, { s: 86, yaw: -0.3 })), HOLD(B.sand - 0.2, Object.assign({}, K.sandc, { s: 80, yaw: -0.15 })),
    HOLD(B.s3 + 0.3, Object.assign({}, K.wide, { s: 30, pitch: 1.22, yaw: -0.25, fy: 14 })), HOLD(B.decide + 0.4, Object.assign({}, K.wide, { s: 32, pitch: 1.24, yaw: -0.1, fy: 14 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.cementc, { s: 83, yaw: -0.4 })), HOLD(B.older, Object.assign({}, K.cementc, { s: 96, yaw: -0.15 })),
    HOLD(B.s5 + 0.2, Object.assign({}, K.steelc, { s: 83, yaw: -0.4 })), HOLD(B.sand5 - 0.2, Object.assign({}, K.sandc, { s: 74, yaw: -0.3 })),
    HOLD(B.s6 + 0.2, Object.assign({}, K.stacks, { s: 42, fy: 18, yaw: -0.45 })), HOLD(B.secure, Object.assign({}, K.stacks, { s: 54, fx: 8, fy: 20, yaw: -0.6 })),
    HOLD(B.s7 + 0.3, Object.assign({}, K.cementc, { s: 90, yaw: 0.1 })), HOLD(to + 0.6, Object.assign({}, K.cementc, { s: 96, yaw: 0.25 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const plan = P(t, B.s3 - 0.3, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.5, B.s4));   // empty site with zone markings
    const show = 1 - plan;
    const cFix = P(t, B.raised - 0.4, B.raised + 0.3), sFix = P(t, B.blocks - 0.4, B.blocks + 0.3), gFix = P(t, B.base - 0.4, B.base + 0.3), bFix = P(t, B.level - 0.6, B.level);
    const after = t > B.s4 - 0.5;
    // cement: wet ground + lumps → pallet + tarp, older bags forward
    const wet = after ? 0 : P(t, B.damp - 0.4, B.damp + 0.2);
    S.puddle.set(wet * show, L.cement[0], L.cement[1], 1);
    S.pallet.set(cFix, ...L.cement);
    S.cement.set({ a: show > 0.02 ? 1 : 0, x: L.cement[0], y: L.cement[1], z: S.pallet.TOP * U.easeOut(cFix), tone: wet * 0.6, lumps: after ? U.bump(t, B.damaged + 0.3, 1.6) : P(t, B.lumps - 0.3, B.lumps + 0.2), front: P(t, B.older - 0.2, B.older + 0.5) * (1 - P(t, B.s5, B.s5 + 0.5)) });
    S.tarpCement.set(P(t, B.covered - 0.3, B.covered + 0.6) * (1 - P(t, B.s7 - 0.4, B.s7)), L.cement[0], L.cement[1]);
    // steel: mud + rust → blocks + cover
    const mudA = after ? 0 : P(t, B.steel - 0.3, B.steel + 0.2); S.mud.set(mudA * show, ...L.steel, 1);
    S.blocks.set(sFix, ...L.steel);
    S.steel.set({ a: show > 0.02 ? 1 : 0, x: L.steel[0], y: L.steel[1], z: S.blocks.TOP * U.easeOut(sFix), sink: mudA * 0.12, rust: after ? 0 : P(t, B.rust - 0.3, B.rust + 0.3) });
    S.tarpSteel.set(P(t, B.cov5 - 0.3, B.cov5 + 0.6), L.steel[0], L.steel[1], S.blocks.TOP * U.easeOut(sFix));
    // sand + aggregate: soil spread → clean base
    const soil = after ? 0 : P(t, B.dirt - 0.4, B.washes + 0.4); S.spread.set(soil * show, L.sand[0], L.sand[1], 1);
    S.base.set(gFix, 24.9, 7.0);
    S.sand.set(show, ...L.sand, S.base.TOP * U.easeOut(gFix), 1 - 0.28 * soil, soil * 0.5); S.agg.set(show, ...L.agg, S.base.TOP * U.easeOut(gFix));
    // bricks + tiles: a little messy → level
    S.bricks.set(show, ...L.bricks, 1, after ? 0.6 * (1 - bFix) : 0); S.tiles.set(show, ...L.tiles, 0, 99, 0, 0, after ? 0.8 * (1 - bFix) : 0);
    S.shed.set(P(t, B.secure - 0.4, B.secure + 0.2), ...L.shed);
    S.zones.set(plan, 15, 13);
    S.wall.set(1, 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(3, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 3, 'Careless storage', from + 0.4);
    const n2 = 1 - P(t, B.s3 - 0.3, B.s3);
    note(env, P(t, B.damp - 0.4, B.damp) * (1 - P(t, B.steel - 0.4, B.steel)) * n2, 'CEMENT ON A DAMP FLOOR', [['picks up moisture', '#FFD2CA'], ['and can form lumps', INK, P(t, B.lumps - 0.3, B.lumps)]], { kc: '#FF8A7A', sub: '[VERIFY with your engineer]' });
    chip(env, 'lumps', S.cement.top(), P(t, B.lumps, B.lumps + 0.3) * (1 - P(t, B.steel - 0.4, B.steel)), RED, 30, 24);
    note(env, P(t, B.steel - 0.4, B.steel) * (1 - P(t, B.sand - 0.4, B.sand)) * n2, 'STEEL IN MUD AND RAIN', [['can rust', '#FFD2CA', P(t, B.rust - 0.3, B.rust)]], { kc: '#FF8A7A' });
    chip(env, 'rust', S.steel.top(), P(t, B.rust, B.rust + 0.3) * (1 - P(t, B.sand - 0.4, B.sand)), RED, 30, 24);
    note(env, P(t, B.sand - 0.4, B.sand) * n2, 'SAND ON SOIL', [['mixes with dirt', '#FFD2CA', P(t, B.dirt - 0.3, B.dirt)], ['some of it washes away', INK, P(t, B.washes - 0.3, B.washes)]], { kc: '#FF8A7A' });
    chip(env, 'mixed with soil', S.sand.top(), P(t, B.dirt, B.dirt + 0.3) * n2, RED, 30, 24);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'BEFORE THE FIRST TRUCK', [['plan the space for each material', BRAND.orange, P(t, B.decide - 0.3, B.decide)]], { w: 660 });
    note(env, P(t, B.floor - 0.4, B.floor) * (1 - P(t, B.s5 - 0.3, B.s5)), 'CEMENT', [['off the floor, on a raised platform', TEAL, P(t, B.raised - 0.3, B.raised)], ['away from walls · covered', INK, P(t, B.walls - 0.3, B.walls)]], { w: 680, sub: '[VERIFY with your engineer]' });
    chip(env, 'older bags first', S.cement.frontPt(), P(t, B.older, B.older + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 10, 24);
    note(env, P(t, B.blocks - 0.6, B.blocks - 0.2) * (1 - P(t, B.sand5 - 0.5, B.sand5 - 0.2)), 'STEEL', [['on blocks above the ground', TEAL], ['and covered', INK, P(t, B.cov5 - 0.3, B.cov5)]]);
    note(env, P(t, B.sand5 - 0.3, B.sand5 + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'SAND AND AGGREGATE', [['on a hard, clean base', TEAL, P(t, B.base - 0.3, B.base)], ['away from drains', INK, P(t, B.drains - 0.3, B.drains)]]);
    chip(env, 'clean base', [24.9, 4.0, 0.5], P(t, B.base, B.base + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 10, 24);
    note(env, P(t, B.bricks - 0.4, B.bricks) * (1 - P(t, B.s7 - 0.3, B.s7)), 'BRICKS AND TILES', [['stacked neatly on level ground', TEAL, P(t, B.level - 0.3, B.level)], ['and everything kept secure', INK, P(t, B.secure - 0.3, B.secure)]], { w: 640 });
    chip(env, 'level', S.bricks.top(), P(t, B.level, B.level + 0.3) * (1 - P(t, B.secure - 0.3, B.secure)), TEAL, 20, 22);
    chip(env, 'level', S.tiles.top(), P(t, B.level + 0.15, B.level + 0.45) * (1 - P(t, B.secure - 0.3, B.secure)), TEAL, 20, 22);
    note(env, P(t, B.damaged - 0.4, B.damaged) * f, 'LOOKS DAMAGED?', [['show your engineer before it is used', TEAL, P(t, B.eng - 0.3, B.eng)]], { w: 680 });
    chip(env, 'damaged?', S.cement.top(), P(t, B.damaged + 0.3, B.damaged + 0.6) * f, RED, 40, 24);
  }
  return { from, to, keys, update, draw, words: ['damp', 'lumps', 'rust', 'dirt', 'decide', 'raised', 'covered', 'older', 'blocks', 'base', 'level', 'secure', 'damaged', 'engineer'] };
};
