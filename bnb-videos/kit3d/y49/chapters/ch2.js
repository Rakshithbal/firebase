// Y49 chapter 2 — Dry volume (S2_1–S2_5). Orange tape lines trace the slab (length, width, thickness) and the column (size) with "you enter" chips.
// "Wet concrete": a translucent orange block forms in the slab's shape and rises into the front yard. "Air gaps … pack down", "applies a factor": a larger
// teal dry ghost grows around it — "wet → dry", chip "factor · in the calculator" (no factor shown). A small card points to the cement calculator video.
// [VERIFY: the BNB concrete calculator applies a dry-volume factor — BNB tool owner]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { size: w('S2_1', 'size'), pour: w('S2_1', 'pour'), s2: tl.start('S2_2'), len: w('S2_2', 'length'), wid: w('S2_2', 'width'), thk: w('S2_2', 'thickness'), col: w('S2_2', 'column'), beam: w('S2_2', 'beam'),
    s3: tl.start('S2_3'), vol: w('S2_3', 'volume'), wet: w('S2_3', 'wet'), s4: tl.start('S2_4'), gaps: w('S2_4', 'gaps'), pack: w('S2_4', 'pack'), water: w('S2_4', 'water'),
    s5: tl.start('S2_5'), factor: w('S2_5', 'factor'), larger: w('S2_5', 'larger'), dry: w('S2_5', 'dry'), expl: w('S2_5', 'explained'), video: w('S2_5', 'video') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.slab, { s: 44, yaw: -0.4, fx: 9.5, fy: 25 })), HOLD(B.len - 0.2, Object.assign({}, K.slab, { s: 50, yaw: -0.25, fx: 9.5, fy: 25 })),
    HOLD(B.col - 0.4, Object.assign({}, K.column, { s: 44, yaw: 0.25, fy: 24.5 })), HOLD(B.s3, Object.assign({}, K.slab, { s: 46, yaw: -0.2, fx: 10, fy: 24, fz: 2 })),
    HOLD(B.s4 - 0.2, Object.assign({}, K.vol)), HOLD(B.gaps + 0.6, Object.assign({}, K.hover, { s: 62, yaw: -0.35 })),
    HOLD(B.factor - 0.3, Object.assign({}, K.hover, { s: 70, yaw: -0.2 })), HOLD(B.expl, Object.assign({}, K.hover, { s: 66, yaw: -0.4, tx: 1240 })), HOLD(to + 0.6, Object.assign({}, K.hover, { s: 64, yaw: -0.45, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const tf = 1 - P(t, B.s3 + 0.2, B.s3 + 0.8), T = C.tapes;
    T.sLen.set(P(t, B.len - 0.3, B.len + 0.4) * tf); T.sWid.set(P(t, B.wid - 0.3, B.wid + 0.4) * tf); T.sThk.set(P(t, B.thk - 0.3, B.thk + 0.4) * tf);
    T.cW.set(P(t, B.col - 0.2, B.col + 0.5) * tf); T.cH.set(P(t, B.col, B.beam + 0.4) * tf);
    C.volume.set(P(t, B.vol - 0.4, B.wet + 0.2), P(t, B.s4 - 0.4, B.gaps + 0.6), P(t, B.factor - 0.3, B.larger + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Dry volume', from + 0.4);
    const ta = 1 - P(t, B.s3, B.s3 + 0.4), T = C.tapes;
    chip(env, 'length', T.sLen.mid, P(t, B.len, B.len + 0.3) * ta, BRAND.orange, 30, 22);
    chip(env, 'width', T.sWid.mid, P(t, B.wid, B.wid + 0.3) * ta, BRAND.orange, 30, 22);
    chip(env, 'thickness \u00B7 you enter', [C.at.SX1 + 0.8, C.at.SY0 - 0.6, 1.2], P(t, B.thk, B.thk + 0.3) * ta, BRAND.orange, 30, 22);
    chip(env, 'column size \u00B7 you enter', C.column.top, P(t, B.col, B.col + 0.3) * ta, BRAND.orange, 10, 24);
    const a0 = P(t, B.size - 0.3, B.size + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a0, 'NEXT: THE SIZE', [['length \u00B7 width \u00B7 thickness', INK, P(t, B.len - 0.3, B.len)], ['or each column and beam', INK, P(t, B.col - 0.4, B.col)]]);
    const a1 = P(t, B.vol - 0.3, B.vol + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a1, 'THAT GIVES', [['the volume of wet concrete', BRAND.orange, P(t, B.wet - 0.4, B.wet)]]);
    chip(env, 'wet volume', C.volume.top, P(t, B.s4 + 0.6, B.s4 + 0.9) * (1 - P(t, B.factor - 0.4, B.factor)), BRAND.orange, 10, 24);
    const a2 = P(t, B.gaps - 0.3, B.gaps + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a2, 'DRY MATERIALS', [['have air gaps', INK], ['they pack down with water', INK, P(t, B.pack - 0.4, B.pack)]]);
    const a3 = P(t, B.factor - 0.3, B.factor + 0.1) * (1 - P(t, B.expl - 0.4, B.expl));
    note(env, a3, 'SO THE CALCULATOR', [['wet \u2192 dry', TEAL, P(t, B.dry - 0.4, B.dry)], ['a larger dry volume', INK, P(t, B.larger - 0.4, B.larger)]]);
    chip(env, 'factor \u00B7 in the calculator', C.volume.dryTop, P(t, B.factor, B.factor + 0.3) * f, TEAL, 10, 24);
    const a4 = P(t, B.expl - 0.2, B.expl + 0.2) * f;
    note(env, a4, 'WHY? WE EXPLAINED IT', [['in our cement calculator video', INK]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['size', 'length', 'width', 'thickness', 'column', 'beam', 'wet', 'gaps', 'factor', 'dry'] };
};
