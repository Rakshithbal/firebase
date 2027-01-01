// Y63 chapter 4 — Laying, cutting and fixing (S4_1–S4_5). A thick grey mortar bed spreads on top of the red wall, a clay brick dips into a water tray (S4_1);
// a thin adhesive line spreads on the AAC wall and a large block settles onto it in teal (S4_2); the AAC wall re-shows with thick mortar joints and flashes
// red — the common mistake (S4_3); a channel is cut into each wall, then filled, teal (S4_4); a geyser and a cabinet hang on brackets on the middle wall,
// "anchor?" chip, "ask your engineer before the fittings are planned" (S4_5). [VERIFY: mortar + wetting; thin-joint adhesive; thick mortar mistake;
// channels; anchors per wall type — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { mortar: w('S4_1', 'mortar'), wetted: w('S4_1', 'wetted'), pull: w('S4_1', 'pull'), s2: tl.start('S4_2'), adhesive: w('S4_2', 'adhesive'), fewer: w('S4_2', 'fewer'),
    s3: tl.start('S4_3'), method: w('S4_3', 'method'), thick: w('S4_3', 'thick'), mistake: w('S4_3', 'mistake'), s4: tl.start('S4_4'), channels: w('S4_4', 'channels'), easily: w('S4_4', 'easily'), filled: w('S4_4', 'filled'),
    s5: tl.start('S4_5'), geysers: w('S4_5', 'geysers'), cabinets: w('S4_5', 'cabinets'), plugs: w('S4_5', 'plugs'), anchors: w('S4_5', 'anchors'), eng: w('S4_5', 'engineer') };
  const keys = [HOLD(from + 0.6, cam(K.s0, { s: 44, yaw: -0.4, fz: 2.6 })), HOLD(B.mortar - 0.3, cam(K.s0, { s: 58, yaw: -0.2, fz: 3.2 })), HOLD(B.wetted - 0.5, cam(K.s0, { s: 52, yaw: -0.42, fx: 3.6, fy: 7.5, fz: 1.6 })),
    HOLD(B.s2 + 0.1, cam(K.s2, { s: 56, yaw: -0.2, fz: 3.2 })), HOLD(B.fewer - 0.4, cam(K.s2, { s: 50, yaw: -0.06, fz: 2.6 })), HOLD(B.mistake - 0.6, cam(K.s2, { s: 62, yaw: -0.24, fz: 1.6 })),
    HOLD(B.s4 + 0.2, cam(K.samples, { s: 38, yaw: -0.24 })), HOLD(B.filled - 0.6, cam(K.samples, { s: 44, yaw: -0.08 })),
    HOLD(B.s5 + 0.1, cam(K.s1, { s: 56, yaw: -0.26, fz: 2.2 })), HOLD(B.anchors - 0.4, cam(K.s1, { s: 66, yaw: -0.1, fz: 2.0 })), HOLD(to + 0.4, cam(K.s1, { s: 64, yaw: -0.04, fz: 2.0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const thick = t > B.thick - 0.5 && t < B.s4 - 0.2, chan = P(t, B.channels - 0.2, B.channels + 1.6) * (1 - P(t, B.s5 - 0.5, B.s5)), fill = P(t, B.filled - 0.2, B.filled + 0.3);
    S.forEach((s, i) => s.set({ show: 1,
      bed: i === 0 ? P(t, B.mortar - 0.4, B.mortar + 0.8) * (1 - P(t, B.s4 - 0.5, B.s4)) : (i === 2 ? P(t, B.adhesive - 0.4, B.adhesive + 0.8) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)) : 0),
      bedGlow: i === 2 ? P(t, B.adhesive, B.adhesive + 0.4) : 0, unit: i === 0 ? P(t, B.pull - 0.2, B.pull + 0.6) * (1 - P(t, B.s4 - 0.5, B.s4)) : (i === 2 ? P(t, B.fewer - 0.8, B.fewer) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)) : 0),
      unitGlow: i === 2 ? P(t, B.fewer - 0.3, B.fewer + 0.2) : 0, thick: i === 2 && thick ? 1 : 0, flash: i === 2 && thick ? 0.5 + 0.5 * Math.sin(t * 6) : 0,
      hi: i === 2 ? (thick ? 1 : P(t, B.adhesive, B.adhesive + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3))) : 0, hiCol: thick ? RED : TEAL,
      chan: chan, fill }));
    C.tray.set({ show: P(t, B.wetted - 0.8, B.wetted - 0.3) * (1 - P(t, B.s2 - 0.3, B.s2 + 0.3)), dip: P(t, B.wetted - 0.2, B.pull + 0.2) });
    C.fixings.set({ geyser: P(t, B.geysers - 0.3, B.geysers + 0.3), cabinet: P(t, B.cabinets - 0.3, B.cabinets + 0.3), teal: t > B.eng - 0.3 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Laying, cutting and fixing', from + 0.4);
    note(env, P(t, B.mortar - 0.4, B.mortar) * (1 - P(t, B.s2 - 0.3, B.s2)), 'RED AND FLY-ASH BRICK', [['usually laid in cement mortar', INK], ['clay bricks often wetted first', '#FFB37E', P(t, B.wetted - 0.4, B.wetted)]], { w: 600 });
    chip(env, 'wetted first', C.tray.at, P(t, B.wetted - 0.1, B.wetted + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), '#3E8EDB', 30, 24);
    note(env, P(t, B.adhesive - 0.4, B.adhesive) * (1 - P(t, B.s3 - 0.3, B.s3)), 'AAC BLOCK', [['often a thin-joint adhesive', TEAL], ['larger blocks · fewer joints', INK, P(t, B.fewer - 0.4, B.fewer)]], { w: 600 });
    chip(env, 'thin joint', S[2].top, P(t, B.adhesive + 0.2, B.adhesive + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 20, 24);
    note(env, P(t, B.method - 0.5, B.method) * (1 - P(t, B.s4 - 0.3, B.s4)), 'A COMMON MISTAKE', [['masons must know the method', INK], ['AAC laid like brick, thick mortar', RED, P(t, B.thick - 0.4, B.thick)]], { w: 620 });
    chip(env, 'thick mortar', S[2].top, P(t, B.thick, B.thick + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 20, 26);
    note(env, P(t, B.channels - 0.4, B.channels) * (1 - P(t, B.s5 - 0.3, B.s5)), 'CHANNELS FOR LINES', [['AAC cuts easily', INK, P(t, B.easily - 0.4, B.easily)], ['cut neat · fill properly', TEAL, P(t, B.filled - 0.4, B.filled)]], { w: 560 });
    chip(env, 'geyser', C.fixings.geyAt, P(t, B.geysers, B.geysers + 0.3) * (1 - P(t, B.anchors - 0.6, B.anchors - 0.2)), '#2F5F92', 100, 24);
    chip(env, 'cabinet', C.fixings.cabAt, P(t, B.cabinets, B.cabinets + 0.3) * (1 - P(t, B.anchors - 0.6, B.anchors - 0.2)), '#2F5F92', 80, 24);
    chip(env, 'anchor?', C.fixings.geyAt, P(t, B.anchors - 0.1, B.anchors + 0.3) * f, BRAND.orange, 100, 28);
    note(env, P(t, B.s5 + 0.2, B.s5 + 0.6) * f, 'HEAVY FIXINGS', [['plugs or special anchors?', INK, P(t, B.plugs - 0.4, B.plugs)], ['ask your engineer first', TEAL, P(t, B.eng - 0.4, B.eng)]], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['mortar', 'wetted', 'adhesive', 'fewer', 'masons', 'method', 'thick', 'mistake', 'channels', 'neat', 'filled', 'geysers', 'cabinets', 'anchors', 'engineer'] };
};
