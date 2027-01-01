// Y51 chapter 2 — Layout (S2_1–S2_5). The inside walls stand (closed box) and the sightline from the front door stops red at the first wall;
// "fewer walls": they lift away and the teal sightline runs through to the back window (warm glow, a plant beyond); S2_2 chips Living · Dining ·
// Kitchen over one continuous space; S2_3 the kitchen wall rises and drops to a counter block, the exhaust fan spins, the 3D board "wall or
// counter? decide it together + a good exhaust and a window"; S2_4 bedroom blocks + a bath block slide in side by side at the back (Bed 1, Bed 2),
// the wet wall between the two baths glows teal; S2_5 a third bedroom squeezes in (red), the dashed G+1 ghost floats above + 3D board "a third
// bedroom? a G+1 may work better · check: engineer + local rules". [VERIFY: two bedrooms side by side; 2BHK/3BHK on one floor vs G+1 — engineer;
// floors allowed — local authority]. No room sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { eye: w('S2_1', 'eye'), travel: w('S2_1', 'travel'), fewer: w('S2_1', 'fewer'), view: w('S2_1', 'view'), long: w('S2_1', 'long'),
    s2: tl.start('S2_2'), living: w('S2_2', 'living'), dining: w('S2_2', 'dining'), kitchen: w('S2_2', 'kitchen'), cont: w('S2_2', 'continuous'), door: w('S2_2', 'door'), window: w('S2_2', 'window'), green: w('S2_2', 'green'), blank: w('S2_2', 'blank'),
    s3: tl.start('S2_3'), counter: w('S2_3', 'counter'), full: w('S2_3', 'full'), prefer: w('S2_3', 'prefer'), smells: w('S2_3', 'smells'), together: w('S2_3', 'together'), exhaust: w('S2_3', 'exhaust'), kwin: w('S2_3', 'window'),
    s4: tl.start('S2_4'), privacy: w('S2_4', 'privacy'), bedrooms: w('S2_4', 'bedrooms'), group: w('S2_4', 'group'), block: w('S2_4', 'block'), width: w('S2_4', 'width'), side: w('S2_4', 'side'), baths2: w('S2_4', 'bathrooms', 1), wet: w('S2_4', 'wet'),
    s5: tl.start('S2_5'), third: w('S2_5', 'third'), squeezes: w('S2_5', 'squeezes'), g1: w('S2_5', 'g1'), eng: w('S2_5', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 19.2, yaw: -0.35, pitch: 0.9 })), HOLD(B.fewer - 0.3, Object.assign({}, C.wide, { s: 19.2, yaw: -0.45, pitch: 0.9 })),
    HOLD(B.long + 0.2, Object.assign({}, C.top, { s: 21.8, yaw: -0.25, pitch: 0.62, fy: 20 })), HOLD(B.living - 0.2, Object.assign({}, C.top, { s: 21.8, yaw: -0.15, pitch: 0.62, fy: 20 })),
    HOLD(B.living + 0.8, Object.assign({}, C.mid, { s: 25.6, yaw: -0.5, pitch: 0.85, fy: 17 })), HOLD(B.door - 0.2, Object.assign({}, C.mid, { s: 25.6, yaw: -0.35, pitch: 0.85, fy: 17 })),
    HOLD(B.door + 0.8, { s: 24.3, yaw: -0.12, pitch: 0.62, tx: 1100, ty: 560, fx: 12.1, fy: 22, fz: 2 }), HOLD(B.s3 - 0.3, { s: 24.3, yaw: 0.05, pitch: 0.62, tx: 1100, ty: 560, fx: 12.1, fy: 22, fz: 2 }),
    HOLD(B.s3 + 0.8, Object.assign({}, C.mid, { s: 31.4, yaw: 0.5, pitch: 0.9, fx: 8, fy: 21, tx: 1200 })), HOLD(B.together - 0.5, Object.assign({}, C.mid, { s: 31.4, yaw: 0.35, pitch: 0.9, fx: 8, fy: 21, tx: 1200 })),
    HOLD(B.together + 0.5, P.boardCam(P.boards.kitchen, { yaw: -0.25, tx: 1260 })), HOLD(B.exhaust - 0.5, P.boardCam(P.boards.kitchen, { yaw: -0.35, tx: 1260 })),
    HOLD(B.exhaust + 0.5, Object.assign({}, C.mid, { s: 30, yaw: 0.75, pitch: 0.92, fx: 5, fy: 21.5, fz: 3, tx: 1200 })), HOLD(B.s4 - 0.3, Object.assign({}, C.mid, { s: 30, yaw: 0.62, pitch: 0.92, fx: 5, fy: 21.5, fz: 3, tx: 1200 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.back, { s: 24.3, yaw: -0.45 })), HOLD(B.baths2 - 0.4, Object.assign({}, C.back, { s: 24.3, yaw: -0.3 })),
    HOLD(B.baths2 + 0.6, Object.assign({}, C.back, { s: 30.2, yaw: -0.75, pitch: 0.95, fx: 15, fy: 29.5, fz: 3 })), HOLD(B.s5 - 0.3, Object.assign({}, C.back, { s: 30.2, yaw: -0.6, pitch: 0.95, fx: 15, fy: 29.5, fz: 3 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.ghost, { s: 17.3 })), HOLD(B.eng - 0.6, Object.assign({}, C.ghost, { s: 17.3, yaw: -0.45 })),
    HOLD(B.eng + 0.4, P.boardCam(P.boards.g1, { yaw: -0.25, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.g1, { yaw: -0.38, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.house.ground.doors[0].open = 0.9;
    // closed box → open space
    const walls = 1 - pr(t, B.fewer - 0.1, B.fewer + 0.9);
    P.inner.set(walls); P.dark.set(0.6 * walls * pr(t, from + 0.3, from + 0.8), 0);
    P.counter.set(Math.max(pr(t, B.fewer + 0.4, B.fewer + 1.0) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.3)), pr(t, B.counter - 0.1, B.counter + 0.5)));
    P.inner.kitchen.set(Math.max(walls, pr(t, B.s3 - 0.2, B.s3 + 0.4) * (1 - pr(t, B.counter - 0.3, B.counter + 0.3)) + 0.55 * win(env, t, B.prefer - 0.2, B.together + 0.1)));
    const sg = pr(t, B.eye - 0.2, B.travel + 0.4) * (1 - pr(t, B.s3 - 0.4, B.s3));
    P.sight.set(sg, t < B.fewer + 0.5 ? 1 : 0, pr(t, B.long - 0.2, B.long + 0.5) * (1 - pr(t, B.s3 - 0.4, B.s3)) + 0.6 * win(env, t, B.window - 0.3, B.blank + 0.5), sg * pr(t, B.fewer + 0.5, B.long));
    // kitchen: exhaust + window
    P.fan.set(1, win(env, t, B.exhaust - 0.2, B.s4 + 0.2), t);
    // back block: bedrooms + baths slide in, the wet wall glows
    P.blocks.set(pr(t, B.bedrooms - 0.3, B.group + 0.2) * (1 - pr(t, B.baths2 + 0.3, B.baths2 + 0.9)), pr(t, B.block - 0.6, B.side + 0.3));
    P.wetWall.set(pr(t, B.baths2 - 0.2, B.wet + 0.2) * (1 - pr(t, B.s5 + 0.3, B.s5 + 0.8)));
    // a third bedroom squeezes in → G+1 ghost
    P.squeeze.set(pr(t, B.third - 0.2, B.squeezes + 0.2) * (1 - pr(t, B.g1 - 0.2, B.g1 + 0.4)));
    P.ghost.set(pr(t, B.g1 - 0.3, B.g1 + 0.5));
    P.boards.kitchen.set(pr(t, B.together - 0.2, B.together + 0.3) * (1 - pr(t, B.exhaust + 0.2, B.exhaust + 0.6)));
    P.boards.g1.set(pr(t, B.eng - 0.1, B.eng + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Layout', from + 0.4);
    chip(env, 'the view stops', [12.1, 17.4, 4.6], win(env, t, B.travel, B.fewer + 0.4) * f, RED, 24);
    const ga = win(env, t, B.fewer - 0.3, B.s2 - 0.2) * f;
    gcard(env, ga, 'A HOUSE FEELS BIGGER', [['use fewer walls', INK], ['make the view long', TEAL, pr(t, B.view - 0.3, B.view)]], { size: 44 });
    const la = win(env, t, B.living - 0.1, B.s3 + 0.3) * f;
    chip(env, 'Living', [8, 14, 5.8], la, LABEL); chip(env, 'Dining', [15.2, 20.6, 5.8], la * pr(t, B.dining - 0.1, B.dining + 0.2), LABEL); chip(env, 'Kitchen', [5.2, 21, 5.8], la * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), LABEL);
    chip(env, 'one continuous space', [12.5, 17, 8.4], win(env, t, B.cont - 0.1, B.door) * f, BRAND.orange, 26);
    chip(env, 'front door', [12.1, 10, 5.6], win(env, t, B.door - 0.2, B.s3) * f, LABEL, 24); chip(env, 'a window + green', [12.1, 36.5, 6.2], win(env, t, B.window, B.s3) * f, TEAL, 24);
    const sa = win(env, t, B.door + 0.2, B.s3 - 0.1) * f;
    gcard(env, sa, 'FROM THE FRONT DOOR', [['see through to the far end', TEAL], ['not a blank wall', INK, pr(t, B.blank - 0.3, B.blank)]], { size: 44 });
    chip(env, 'a counter, not a full wall', [9.9, 21, 5.4], win(env, t, B.counter + 0.2, B.prefer) * f, TEAL, 24);
    chip(env, 'exhaust', [3.6, 23.1, 6.2], win(env, t, B.exhaust, B.s4) * f, TEAL, 24); chip(env, 'window', [3.2, 21, 2.2], win(env, t, B.kwin, B.s4) * f, LABEL, 24);
    const ba = win(env, t, B.bedrooms, B.baths2 + 0.6) * f;
    chip(env, 'Bed 1', [6.9, 29.6, 5.6], ba, LABEL); chip(env, 'Bed 2', [20.3, 29.6, 5.6], ba, LABEL); chip(env, 'baths', [14.9, 29.6, 5.6], ba * pr(t, B.group, B.group + 0.3), TEAL);
    const pa = win(env, t, B.privacy - 0.2, B.baths2 - 0.1) * f;
    gcard(env, pa, 'WALLS GO WHERE', [['privacy matters', BRAND.orange], ['bedrooms + bathrooms at the back', INK, pr(t, B.group - 0.3, B.group)], ['two bedrooms side by side?', INK, pr(t, B.side - 0.5, B.side - 0.2)]], { size: 40 });
    chip(env, 'one wet wall', [14.9, 29.6, 6.4], win(env, t, B.wet - 0.3, B.s5 + 0.4) * f, TEAL, 26);
    chip(env, 'a third bedroom squeezes', [6.4, 21, 5.6], win(env, t, B.squeezes - 0.2, B.g1 + 0.3) * f, RED, 24);
    chip(env, 'G+1?', [12.5, 20, 13.4], win(env, t, B.g1 + 0.3, B.eng + 0.2) * f, BRAND.orange, 28);
  }
  return { from, to, keys, update, draw, words: ['eye', 'fewer', 'walls', 'long', 'living', 'dining', 'kitchen', 'continuous', 'window', 'green', 'counter', 'exhaust', 'privacy', 'bedrooms', 'bathrooms', 'wet', 'third', 'g1', 'engineer'] };
};
