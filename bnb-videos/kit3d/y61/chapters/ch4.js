// Y61 chapter 4 — Slip and finish (S4_1–S4_4). Two ramps rise on the front of the tile: a glossy one (bright, dry, "showroom") and a matt one. Water
// films both, they tilt, the block slides down the glossy ramp (red flash) and holds on the matt ramp (teal) (S4_1–S4_2); a tile carton turns to show
// its blank panel "[slip resistance · as stated by the maker]" (S4_3); the ramps lie flat: fine scratch lines on the gloss, a wipe cloth on the matt (S4_4).
// [VERIFY: gloss slippery when wet, matt / textured more grip; slip resistance tested + shown by makers; scratch / cleaning trade-offs — supplier / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), Rp = C.ramps, Bx = C.boxes[0];
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { gloss: w('S4_1', 'highgloss'), dry: w('S4_1', 'dry'), water: w('S4_1', 'water'), slip: w('S4_1', 'slippery'), s2: tl.start('S4_2'), matt: w('S4_2', 'matt'), grip: w('S4_2', 'grip'), eld: w('S4_2', 'elderly'),
    s3: tl.start('S4_3'), box: w('S4_3', 'box'), rated: w('S4_3', 'rated'), wet: w('S4_3', 'wet'), s4: tl.start('S4_4'), scr: w('S4_4', 'scratches'), clean: w('S4_4', 'clean'), suits: w('S4_4', 'suits') };
  const keys = [HOLD(from + 0.6, cam(K.ramps, { s: 44, yaw: -0.2, pitch: 1.05 })), HOLD(B.water - 0.2, cam(K.ramps, {})), HOLD(B.s2 + 0.2, cam(K.ramps, { s: 56, yaw: -0.55, fx: 17 })),
    HOLD(B.s3 + 0.1, cam(K.box, { s: 96, yaw: -0.5, fz: 0.6 })), HOLD(B.rated - 0.6, cam(K.box, { s: 120, yaw: -0.15, pitch: 1.2, fz: 0.6 })), HOLD(B.s4 + 0.1, cam(K.ramps, { s: 62, yaw: -0.1, pitch: 0.95, fy: 7, fz: 0 })),
    HOLD(to + 0.4, cam(K.ramps, { s: 64, yaw: 0.0, pitch: 0.95, fy: 7, fz: 0 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const show = P(t, from + 0.2, from + 1.0) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2)) + P(t, B.s4 - 0.3, B.s4 + 0.3);
    const tilt = P(t, B.water + 0.3, B.slip + 0.2) * (1 - P(t, B.s3 - 0.6, B.s3 - 0.2)), wet = P(t, B.water - 0.2, B.water + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3));
    const block = P(t, B.water + 0.5, B.slip) * (1 - P(t, B.s3 - 0.6, B.s3 - 0.3));
    Rp[0].set({ show, tilt, wet, block, slide: P(t, B.slip, B.slip + 1.0), flash: P(t, B.slip + 0.3, B.slip + 0.7) * (1 - P(t, B.s2 + 0.6, B.s2 + 1.2)) + 0.6 * P(t, B.dry - 0.3, B.dry) * (1 - P(t, B.water - 0.2, B.water)) * 0,
      scratch: P(t, B.scr - 0.3, B.scr + 0.4), t });
    Rp[1].set({ show, tilt, wet, block, slide: 0, flash: P(t, B.matt - 0.1, B.matt + 0.3) * (1 - P(t, B.eld, B.eld + 0.5)), cloth: P(t, B.clean - 0.8, B.clean - 0.2), t });
    Bx.set({ show: P(t, B.s3 - 0.2, B.s3 + 0.5) * (1 - P(t, B.s4 - 0.4, B.s4)), rot: -Math.PI / 2 * U.easeInOut(P(t, B.box - 0.3, B.box + 0.6)), hi2: P(t, B.rated - 0.2, B.rated + 0.2) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Slip and finish', from + 0.4);
    chip(env, 'high gloss · dry showroom floor', Rp[0].top(), P(t, B.gloss - 0.1, B.gloss + 0.3) * (1 - P(t, B.water - 0.3, B.water)), '#2F5F92', 50, 24);
    chip(env, 'water, soap or oil', [15, 6, C.at.ZT + 4.5], P(t, B.water - 0.1, B.water + 0.3) * (1 - P(t, B.slip - 0.3, B.slip)), '#3E8EDB', 0, 24);
    chip(env, 'wet gloss · can become slippery', Rp[0].low, P(t, B.slip + 0.4, B.slip + 0.8) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 60, 24);
    chip(env, 'wet matt · more grip', Rp[1].top(), P(t, B.matt, B.matt + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3)), TEAL, 50, 24);
    note(env, P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.eld - 0.3, B.eld)), 'WET AREAS · STEPS · RAMPS · OUTDOORS', [['a matt or textured finish', TEAL]], { w: 700 });
    note(env, P(t, B.eld - 0.3, B.eld + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'MATTERS MOST', [['with elderly parents or small children', BRAND.orange]], { w: 740 });
    note(env, P(t, B.rated - 0.6, B.rated - 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ASK THE SUPPLIER', [['what is it rated for?', INK], ['is it meant for wet floors?', INK, P(t, B.wet - 0.3, B.wet)]], { w: 620 });
    chip(env, 'polished · can scratch and dull', Rp[0].mid, P(t, B.scr - 0.1, B.scr + 0.3) * f, '#4A5F7A', 60, 24);
    chip(env, 'matt · a bit more effort to clean', Rp[1].mid, P(t, B.clean - 0.2, B.clean + 0.2) * f, '#4A5F7A', 60, 24);
    note(env, P(t, B.suits - 0.4, B.suits) * f, 'NOT ONE FINISH FOR ALL', [['pick what suits the room', BRAND.orange]], { w: 620 });
  }
  return { from, to, keys, update, draw, words: ['highgloss', 'showroom', 'water', 'slippery', 'matt', 'grip', 'elderly', 'slip', 'rated', 'wet', 'scratches', 'clean', 'suits'] };
};
