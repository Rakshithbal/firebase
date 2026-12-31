// Y49 chapter 3 — The split (S3_1–S3_5). The dry volume (teal ghost) becomes a solid block of three bands — cement (grey), sand, stone — that slice apart
// as each is named ("ratio of parts", no ratio shown). "Shares the dry volume": the bands slide to three spots and turn into 3D piles; "share" chips;
// "the stone usually gets the biggest": the stone pile glows. "Three numbers to buy". S3_5: a blue water ribbon floats behind the piles with an orange "?".
// [VERIFY: the calculator splits the dry volume by the grade's parts; stone aggregate usually makes up the largest share — engineer / BNB tool owner]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { split: w('S3_1', 'split'), ratio: w('S3_1', 'ratio'), cem: w('S3_1', 'cement'), sand: w('S3_1', 'sand'), stone: w('S3_1', 'stone'), s2: tl.start('S3_2'), adds: w('S3_2', 'adds'), shares: w('S3_2', 'shares'),
    s3: tl.start('S3_3'), c3: w('S3_3', 'cement'), sa3: w('S3_3', 'sand'), st3: w('S3_3', 'stone'), big: w('S3_3', 'biggest'), s4: tl.start('S3_4'), three: w('S3_4', 'three'),
    s5: tl.start('S3_5'), water: w('S3_5', 'water'), most: w('S3_5', 'most'), back: w('S3_5', 'back') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.hover, { s: 62, yaw: -0.4 })), HOLD(B.cem - 0.2, Object.assign({}, K.hover, { s: 72, yaw: -0.2 })),
    HOLD(B.shares - 0.2, Object.assign({}, K.piles, { s: 48, yaw: -0.3, fz: 2.2 })), HOLD(B.s3 + 0.2, Object.assign({}, K.piles, { s: 54, yaw: -0.15 })),
    HOLD(B.big - 0.2, Object.assign({}, K.piles, { s: 62, yaw: 0.05, fx: 19, tx: 1160 })), HOLD(B.s4, Object.assign({}, K.piles, { s: 50, yaw: -0.2 })),
    HOLD(B.s5 + 0.2, Object.assign({}, K.piles, { s: 50, yaw: -0.3, pitch: 1.02, fy: 11.5, fz: 2.0 })), HOLD(to + 0.6, Object.assign({}, K.piles, { s: 52, yaw: -0.4, pitch: 1.02, fy: 11.5, fz: 2.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const bandIn = P(t, B.split - 0.2, B.ratio + 0.2);
    C.volume.set(1 - P(t, B.ratio, B.cem), 1, 1, 1 - P(t, from, from + 0.5));
    const sl = Math.max(P(t, B.cem - 0.2, B.cem + 0.3) * 0.4, P(t, B.sand - 0.2, B.sand + 0.3) * 0.7, P(t, B.stone - 0.2, B.stone + 0.3));
    const apart = P(t, B.shares - 0.3, B.shares + 1.0), shrink = P(t, B.shares + 0.5, B.shares + 1.4);
    C.split.set(bandIn, sl, apart, shrink);
    const g = (i) => P(t, B.shares + 0.5 + i * 0.12, B.shares + 1.5 + i * 0.12);
    C.piles.set([g(0), g(1), g(2)], { glow: [2, U.bump(t, B.big + 0.3, 1.6)] });
    C.water.set(P(t, B.water - 0.4, B.water + 0.3), 'yard', 1.1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'The split', from + 0.4);
    const a1 = P(t, B.ratio - 0.3, B.ratio + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'THE RECIPE', [['a ratio of parts', BRAND.orange], ['cement \u00B7 sand \u00B7 stone', INK, P(t, B.cem - 0.3, B.cem)]]);
    const ba = 1 - P(t, B.shares - 0.4, B.shares);
    chip(env, 'cement', C.split.at(0), P(t, B.cem, B.cem + 0.3) * ba, '#5E6670', 10, 22);
    chip(env, 'sand', C.split.at(1), P(t, B.sand, B.sand + 0.3) * ba, '#9C7B4C', 10, 22);
    chip(env, 'stone', C.split.at(2), P(t, B.stone, B.stone + 0.3) * ba, '#4E5A6A', 10, 22);
    const a2 = P(t, B.adds - 0.3, B.adds + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a2, 'THE CALCULATOR', [['adds up the parts', INK], ['dry volume \u00F7 parts', BRAND.orange, P(t, B.shares - 0.4, B.shares)]]);
    const sf = 1 - P(t, B.s4 - 0.3, B.s4);
    chip(env, 'its share', C.piles.at(0), P(t, B.c3, B.c3 + 0.3) * sf, '#5E6670', 10, 22);
    chip(env, 'its share', C.piles.at(1), P(t, B.sa3, B.sa3 + 0.3) * sf, '#9C7B4C', 10, 22);
    chip(env, 'usually the biggest', C.piles.at(2), P(t, B.big - 0.1, B.big + 0.2) * sf, BRAND.orange, 10, 24);
    const a3 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'SO YOU BUY', [['three numbers, not one', TEAL]]);
    const a4 = P(t, B.water - 0.2, B.water + 0.2) * f;
    note(env, a4, 'WATER', [['not on the list', INK], ['but it matters most', BRAND.orange, P(t, B.most - 0.4, B.most)]]);
    chip(env, '?', C.water.at('yard'), P(t, B.most - 0.1, B.most + 0.2) * f, BRAND.orange, 10, 34);
  }
  return { from, to, keys, update, draw, words: ['split', 'ratio', 'parts', 'cement', 'sand', 'stone', 'share', 'biggest', 'three', 'water', 'most'] };
};
