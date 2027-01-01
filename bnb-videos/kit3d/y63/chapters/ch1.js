// Y63 chapter 1 — What each one is (S1_1–S1_6). Close on each loose unit in turn: the red unit glows beside a small kiln flame ("clay · fired in a kiln",
// S1_2); the grey unit under an ash cloud while a press plate comes down ("pressed and cured · not fired", S1_3); the pale AAC unit splits to show a face of
// tiny air pockets, a steam-pressure chamber outline behind it (S1_4); back to all three: "smaller / smaller / larger" tags, no numbers (S1_5); orange
// "the maker matters as much as the type" (S1_6). [VERIFY: how each is made; AAC usually larger and lighter; quality varies by maker — engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Lz = C.loose, A = C.at;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s2: tl.start('S1_2'), kiln: w('S1_2', 'kiln'), mason: w('S1_2', 'mason'), s3: tl.start('S1_3'), ash: w('S1_3', 'ash'), pressed: w('S1_3', 'pressed'), cured: w('S1_3', 'cured'), even: w('S1_3', 'even'),
    s4: tl.start('S1_4'), pockets: w('S1_4', 'pockets'), steam: w('S1_4', 'steam'), s5: tl.start('S1_5'), larger: w('S1_5', 'larger'), light: w('S1_5', 'light'), s6: tl.start('S1_6'), half: w('S1_6', 'half') };
  const U0 = (i, o) => cam(K.units, Object.assign({ fx: A.SX[i] + 1.0, fy: A.UY + 0.6, fz: 0.0, s: 96, tx: 1180, ty: 580 }, o));
  const keys = [HOLD(from + 0.6, cam(K.units, { s: 42, yaw: -0.2, fy: 7.5, fz: 0.8 })), HOLD(B.s2 + 0.2, U0(0, { yaw: -0.34 })), HOLD(B.mason - 0.4, U0(0, { s: 80, yaw: -0.18, fz: 0.8 })),
    HOLD(B.s3 + 0.1, U0(1, { yaw: -0.3 })), HOLD(B.even - 0.6, U0(1, { s: 110, yaw: -0.12, fx: A.SX[1], fz: -0.2 })),
    HOLD(B.s4 + 0.1, U0(2, { s: 76, yaw: -0.26, fy: A.UY + 1.4, fz: 0.6 })), HOLD(B.pockets - 0.2, U0(2, { s: 116, yaw: -0.14, fx: A.SX[2], fz: -0.3 })),
    HOLD(B.s5 - 0.1, cam(K.units, { s: 44, yaw: -0.12, fy: 6.6, fz: 0.4 })), HOLD(B.s6 + 0.1, cam(K.samples, { s: 32, yaw: -0.3 })), HOLD(to + 0.4, cam(K.samples, { s: 33, yaw: -0.22 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    S.forEach((s) => s.set({ show: 1, hi: P(t, B.half - 0.6, B.half) }));
    Lz[0].set({ show: 1, glow: P(t, B.s2, B.s2 + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3)) });
    Lz[1].set({ show: 1, glow: P(t, B.s3, B.s3 + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)), glowCol: '#9AA6B2' });
    Lz[2].set({ show: 1, glow: P(t, B.s4, B.s4 + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5)), glowCol: TEAL, split: P(t, B.pockets - 0.5, B.pockets + 0.5) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.6)) });
    C.makers.set({ t, flame: P(t, B.kiln - 0.4, B.kiln + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)), ash: P(t, B.ash - 0.4, B.ash + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)),
      press: P(t, B.pressed - 0.3, B.pressed + 0.5) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.1)), steam: P(t, B.steam - 0.5, B.steam + 0.3) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What each one is', from + 0.4);
    note(env, P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), 'RED BRICK', [['clay, fired in a kiln', INK], ['most masons know it well', '#FFB37E', P(t, B.mason - 0.4, B.mason)]], { w: 560 });
    chip(env, 'kiln-fired', Lz[0].top, P(t, B.kiln, B.kiln + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 30, 26);
    note(env, P(t, B.s3 + 0.2, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), 'FLY-ASH BRICK', [['fine ash from power plants', INK], ['pressed and cured, not fired', INK, P(t, B.cured - 0.4, B.cured)]], { w: 600 });
    chip(env, 'more even shape · smoother face', Lz[1].top, P(t, B.even - 0.1, B.even + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 40, 24);
    note(env, P(t, B.s4 + 0.2, B.s4 + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5)), 'AAC BLOCK', [['autoclaved aerated concrete', INK], ['hardened with steam under pressure', '#FFB37E', P(t, B.steam - 0.4, B.steam)]], { w: 640 });
    chip(env, 'tiny air pockets', Lz[2].mid, P(t, B.pockets + 0.3, B.pockets + 0.7) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, -60, 26);
    const sz = P(t, B.larger - 0.6, B.larger - 0.2) * (1 - P(t, B.s6 - 0.3, B.s6));
    chip(env, 'smaller', Lz[0].top, sz, '#2F5F92', 30, 26); chip(env, 'smaller', Lz[1].top, sz, '#2F5F92', 30, 26); chip(env, 'larger', Lz[2].top, P(t, B.larger - 0.1, B.larger + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), BRAND.orange, 30, 28);
    note(env, P(t, B.light - 0.4, B.light) * (1 - P(t, B.s6 - 0.3, B.s6)), 'AAC', [['usually much larger', INK], ['and very light for its size', INK]], { w: 560 });
    note(env, P(t, B.s6 + 0.1, B.s6 + 0.5) * f, 'QUALITY', [['the maker matters', BRAND.orange], ['as much as the type', BRAND.orange, P(t, B.half - 0.5, B.half)]], { w: 560 });
  }
  return { from, to, keys, update, draw, words: ['clay', 'kiln', 'mason', 'flyash', 'ash', 'pressed', 'cured', 'even', 'autoclaved', 'pockets', 'steam', 'larger', 'light', 'quality', 'half'] };
};
