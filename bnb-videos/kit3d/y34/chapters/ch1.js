// Y34 chapter 1 — Wet vs dry volume (S1_1–S1_6). The calculator board asks for the job (plaster · mortar · concrete chips light in turn) and the size.
// Orange tape lines trace each job with "[you enter]" chips: plaster (length, height, coat), mortar (the wall), concrete (length, width, depth).
// "That gives a volume": a translucent wet block rises from each job. The glass mix box: loose grains with dark gaps ("air gaps"), water pours in, the
// grains pack down and the box shrinks; a larger teal dry ghost stays: "wet volume → dry volume"; "[factor · ask your engineer]". No factor shown.
// [VERIFY: dry volume > wet volume because of air gaps and settling; the BNB calculator applies a dry-volume factor — BNB tool owner / engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { job: w('S1_1', 'job'), size: w('S1_1', 'size'), s2: tl.start('S1_2'), pl: w('S1_2', 'plaster'), area: w('S1_2', 'area'), thick: w('S1_2', 'thick'), mo: w('S1_2', 'mortar'), build: w('S1_2', 'building'),
    co: w('S1_2', 'concrete'), len: w('S1_2', 'length'), wid: w('S1_2', 'width'), dep: w('S1_2', 'depth'), s3: tl.start('S1_3'), vol: w('S1_3', 'volume'), wet: w('S1_3', 'wet'), fin: w('S1_3', 'finished'),
    s4: tl.start('S1_4'), gaps: w('S1_4', 'gaps'), grains: w('S1_4', 'grains'), water: w('S1_4', 'water'), settles: w('S1_4', 'settles'), shrinks: w('S1_4', 'shrinks'),
    s5: tl.start('S1_5'), more: w('S1_5', 'more'), dry: w('S1_5', 'dry'), factor: w('S1_5', 'factor'), s6: tl.start('S1_6'), eng: w('S1_6', 'engineer'), assumes: w('S1_6', 'assumes') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.calc, { s: 66, yaw: 0.2 })), HOLD(B.size + 0.2, Object.assign({}, K.calc, { s: 72, yaw: 0.32 })),
    HOLD(B.pl - 0.3, Object.assign({}, K.plaster, { s: 56 })), HOLD(B.mo - 0.3, Object.assign({}, K.course, { s: 58, fz: 1.8 })), HOLD(B.co - 0.3, Object.assign({}, K.slab, { s: 54 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.vols)), HOLD(B.fin, Object.assign({}, K.vols, { s: 42, yaw: -0.3 })),
    HOLD(B.s4 + 0.3, K.mix), HOLD(B.gaps, K.mixIn), HOLD(B.water + 0.2, Object.assign({}, K.mix, { s: 100, yaw: -0.2 })),
    HOLD(B.s5 + 0.5, Object.assign({}, K.mix, { s: 86, yaw: -0.4, fz: 2.6 })), HOLD(B.factor + 0.6, Object.assign({}, K.mix, { s: 84, yaw: -0.48, fz: 2.6 })), HOLD(B.s6 + 0.4, Object.assign({}, K.vols, { s: 42, yaw: -0.15 })), HOLD(to + 0.6, Object.assign({}, K.vols, { s: 44, yaw: -0.28 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const jobI = t < B.job ? -1 : t < B.size ? Math.floor(((t - B.job) / 0.35) % 3) : -1;
    C.calc.set(P(t, from, from + 0.6) * (1 - P(t, B.s2 + 0.4, B.s2 + 1.0))); C.calc.redraw('c1' + jobI + (t > B.size - 0.2), jobI, t > B.size - 0.2 ? 1 : 0, 1);
    const tf = 1 - P(t, B.s3 + 0.2, B.s3 + 0.8), T = C.tapes;
    T.pLen.set(P(t, B.area - 0.3, B.area + 0.6) * tf); T.pHgt.set(P(t, B.area, B.area + 0.8) * tf); T.pThk.set(P(t, B.thick - 0.2, B.thick + 0.5) * tf);
    T.bLen.set(P(t, B.build - 0.6, B.build + 0.3) * tf); T.bHgt.set(P(t, B.build - 0.3, B.build + 0.6) * tf);
    T.sLen.set(P(t, B.len - 0.3, B.len + 0.4) * tf); T.sWid.set(P(t, B.wid - 0.3, B.wid + 0.4) * tf); T.sDep.set(P(t, B.dep - 0.3, B.dep + 0.4) * tf);
    const va = P(t, B.vol - 0.3, B.vol + 0.6) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.4)) + P(t, B.s6 - 0.6, B.s6 + 0.2);
    C.volumes.set(Math.min(1, va), t < B.s4 ? P(t, B.vol, B.wet + 0.6) : 1, P(t, B.s6 - 0.2, B.s6 + 0.8));
    const ma = P(t, B.s4 - 0.4, B.s4 + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6 + 0.1));
    C.mixBox.set(ma, P(t, B.settles - 0.2, B.shrinks + 0.6), P(t, B.water, B.settles + 0.4), U.bump(t, (B.water + B.settles) / 2, Math.max(0.6, B.settles - B.water + 0.5)), P(t, B.more - 0.2, B.dry + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Wet vs dry volume', from + 0.4);
    const a0 = P(t, B.size - 0.3, B.size + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a0, 'FIRST: THE JOB', [['which job, and its size', INK]]);
    const ta = 1 - P(t, B.s3, B.s3 + 0.4), T = C.tapes;
    chip(env, 'area \u00B7 you enter', T.pLen.mid, P(t, B.area + 0.2, B.area + 0.6) * (1 - P(t, B.mo - 0.4, B.mo)), BRAND.orange, 34, 24);
    chip(env, 'coat thickness \u00B7 you enter', [C.at.PW1 + 0.5, C.at.YF, C.at.PZT + 0.4], P(t, B.thick, B.thick + 0.4) * (1 - P(t, B.mo - 0.4, B.mo)), BRAND.orange, 20, 24);
    chip(env, 'the wall \u00B7 you enter', T.bLen.mid, P(t, B.build - 0.2, B.build + 0.2) * (1 - P(t, B.co - 0.4, B.co)), BRAND.orange, 34, 24);
    chip(env, 'length', T.sLen.mid, P(t, B.len, B.len + 0.3) * ta, BRAND.orange, 30, 22);
    chip(env, 'width', T.sWid.mid, P(t, B.wid, B.wid + 0.3) * ta, BRAND.orange, 30, 22);
    chip(env, 'depth \u00B7 you enter', [C.at.SX1 + 0.5, C.at.SY0 - 0.5, 1.0], P(t, B.dep, B.dep + 0.3) * ta, BRAND.orange, 30, 22);
    const a1 = P(t, B.vol - 0.3, B.vol + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a1, 'THAT GIVES A VOLUME', [['the volume of wet,', INK, P(t, B.wet - 0.4, B.wet)], ['finished mix', BRAND.orange, P(t, B.fin - 0.4, B.fin)]]);
    const a2 = P(t, B.gaps - 0.4, B.gaps) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a2, 'DRY SAND + CEMENT', [['air gaps between the grains', INK], ['water in: it settles and shrinks', BRAND.orange, P(t, B.settles - 0.4, B.settles)]]);
    chip(env, 'air gaps', C.mixBox.top, P(t, B.gaps, B.gaps + 0.3) * (1 - P(t, B.water - 0.3, B.water)), '#2F5F92', 10, 26);
    chip(env, 'shrinks', C.mixBox.top, P(t, B.shrinks, B.shrinks + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), BRAND.orange, 10, 26);
    const a3 = P(t, B.more - 0.4, B.more) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a3, 'SO YOU NEED MORE DRY MATERIAL', [['wet volume \u2192 dry volume', TEAL, P(t, B.dry - 0.4, B.dry)], ['the calculator applies a factor', INK, P(t, B.factor - 0.5, B.factor)]]);
    chip(env, 'factor \u00B7 ask your engineer', C.mixBox.ghostTop, P(t, B.factor, B.factor + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, 10, 24);
    const a4 = P(t, B.s6 - 0.2, B.s6 + 0.2) * f;
    note(env, a4, 'ASK YOUR ENGINEER', [['what your calculator assumes', INK, P(t, B.assumes - 0.5, B.assumes)]]);
    chip(env, 'dry volume', C.volumes.at(1), P(t, B.s6 + 0.6, B.s6 + 1.0) * f, TEAL, 10, 24);
  }
  return { from, to, keys, update, draw, words: ['job', 'size', 'volume', 'wet', 'gaps', 'water', 'shrinks', 'dry', 'factor', 'engineer'] };
};
