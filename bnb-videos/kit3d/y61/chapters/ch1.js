// Y61 chapter 1 — What's inside a tile (S1_1–S1_6). Split samples; S1_1 "clay + minerals · pressed · fired"; S1_2 close on the ceramic slice: the glaze
// band glows orange, pores darken ("softer, more porous body"); S1_3 a chip on the glazed top shows the buff body (broken edge); S1_4 close on the
// vitrified slice: tight dense body glows teal ("partly glass-like"); S1_5 types: a printed top layer (chip shows a different colour) → colour through
// the body (chip shows the same colour); S1_6 "ask which type". [VERIFY: how ceramic / vitrified tiles are made; types and chips — supplier / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { clay: w('S1_1', 'clay'), pressed: w('S1_1', 'pressed'), fired: w('S1_1', 'fired'), mix: w('S1_1', 'mix'), s2: tl.start('S1_2'), porous: w('S1_2', 'porous'), glaze: w('S1_2', 'glaze'), shine: w('S1_2', 'shine'),
    s3: tl.start('S1_3'), broken: w('S1_3', 'broken'), s4: tl.start('S1_4'), hotter: w('S1_4', 'hotter'), glass: w('S1_4', 'glasslike'), denser: w('S1_4', 'denser'),
    s5: tl.start('S1_5'), printed: w('S1_5', 'printed'), runs: w('S1_5', 'runs'), chip: w('S1_5', 'chip'), s6: tl.start('S1_6'), sup: w('S1_6', 'supplier') };
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 50, yaw: -0.2 })), HOLD(B.s2 + 0.1, cam(K.cer, {})), HOLD(B.s3 + 0.1, cam(K.cer, { s: 88, yaw: -0.32, pitch: 0.98 })),
    HOLD(B.s4 + 0.1, cam(K.vit, {})), HOLD(B.s5 + 0.1, cam(K.vit, { s: 86, yaw: 0.25, pitch: 0.98 })), HOLD(B.s6 - 0.1, cam(K.samples, { s: 50, yaw: -0.12 })), HOLD(to + 0.4, cam(K.samples, { s: 52, yaw: -0.08 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const c0 = { show: 1, split: 1, glow: P(t, B.glaze - 0.1, B.glaze + 0.3) * (1 - P(t, B.s3 + 0.5, B.s3 + 1)), pores: P(t, B.porous - 0.1, B.porous + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)),
      chip: P(t, B.broken - 0.2, B.broken + 0.3), chipSame: false };
    const through = t > B.runs + 0.2, c1 = { show: 1, split: 1, glow: P(t, B.denser - 0.2, B.denser + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), mode: t > B.printed - 0.2 ? (through ? 'through' : 'printed') : 'dense',
      printGlow: P(t, B.printed - 0.1, B.printed + 0.3), chip: P(t, B.printed + 0.2, B.printed + 0.6) * (1 - P(t, B.runs - 0.2, B.runs)) + P(t, B.chip - 0.3, B.chip + 0.2), chipSame: through };
    S[0].set(c0); S[1].set(c1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What\'s inside a tile', from + 0.4);
    note(env, P(t, B.clay - 0.3, B.clay) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BOTH TILES', [['clay + minerals · pressed · fired', INK], ['the difference: the mix and the firing', '#FFB37E', P(t, B.mix - 0.3, B.mix)]], { w: 720, y: 340 });
    const c = S[0].cut(0.95);
    chip(env, 'glaze · colour + shine', c, P(t, B.glaze - 0.1, B.glaze + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), BRAND.orange, 60, 24);
    chip(env, 'softer, more porous body', S[0].cut(0.35), P(t, B.porous, B.porous + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), '#4A5F7A', -60, 24);
    chip(env, 'a different colour at a broken edge', S[0].chipAt, P(t, B.broken, B.broken + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), RED, 50, 24);
    note(env, P(t, B.hotter - 0.3, B.hotter) * (1 - P(t, B.s5 - 0.3, B.s5)), 'VITRIFIED', [['usually fired hotter', INK], ['partly glass-like inside', TEAL, P(t, B.glass - 0.3, B.glass)]], { w: 640 });
    chip(env, 'usually denser + harder', S[1].cut(0.5), P(t, B.denser - 0.1, B.denser + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, -70, 24);
    chip(env, 'printed / glazed top layer', S[1].cut(0.95), P(t, B.printed - 0.1, B.printed + 0.3) * (1 - P(t, B.runs - 0.3, B.runs)), BRAND.orange, 60, 24);
    chip(env, 'colour through the body', S[1].cut(0.5), P(t, B.runs - 0.1, B.runs + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, -70, 24);
    chip(env, 'a chip shows less', S[1].chipAt, P(t, B.chip - 0.1, B.chip + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 50, 24);
    note(env, P(t, B.s6 - 0.1, B.s6 + 0.3) * f, 'AT THE SHOP', [['ask which type it is', TEAL]], { w: 600 });
  }
  return { from, to, keys, update, draw, words: ['clay', 'fired', 'mix', 'porous', 'glaze', 'broken', 'hotter', 'glasslike', 'denser', 'types', 'printed', 'whole', 'supplier'] };
};
