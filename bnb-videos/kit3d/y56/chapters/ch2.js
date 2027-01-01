// Y56 chapter 2 — Layout (S2_1–S2_6). On the bare buildable area three blue bands appear (front · middle · back: how a long plot is planned),
// then split into four teal corner quarters and an orange centre; S2_2 the orange core block rises in the middle with the stepped stair, the
// bath block and (chip) the dining; S2_3 a duct rises from the bath to above the roof with a teal "air out" arrow; S2_4 the house rises around
// the core, the windows glow on two outside walls of each corner room; S2_5 chips Living (front corner, near the entrance), Kitchen (another
// corner, outside window), Bed 1 + Bed 2 (at the back); S2_6 short teal walking arrows radiate from the core to each room, a long red corridor
// ghost flashes and fades, 3D board "does a 2BHK fit? check it with your engineer".
// [VERIFY: duct / exhaust to the outside — engineer; 2BHK fit after setbacks — engineer]. No room sizes.
import { W, gcard, chip, win, buildK, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { bands: w('S2_1', 'bands'), front: w('S2_1', 'front'), middle: w('S2_1', 'middle'), back: w('S2_1', 'back'), quarters: w('S2_1', 'quarters'), corners: w('S2_1', 'corners'), centre: w('S2_1', 'centre'),
    s2: tl.start('S2_2'), core: w('S2_2', 'core'), stair: w('S2_2', 'staircase'), baths: w('S2_2', 'bathrooms'), dining: w('S2_2', 'dining'),
    s3: tl.start('S2_3'), air: w('S2_3', 'air'), duct: w('S2_3', 'duct'), outside: w('S2_3', 'outside'),
    s4: tl.start('S2_4'), prize: w('S2_4', 'prize'), walls: w('S2_4', 'walls'), windows: w('S2_4', 'windows'),
    s5: tl.start('S2_5'), living: w('S2_5', 'living'), entrance: w('S2_5', 'entrance'), kitchen: w('S2_5', 'kitchen'), beds: w('S2_5', 'bedrooms'),
    s6: tl.start('S2_6'), walks: w('S2_6', 'walks'), steps: w('S2_6', 'steps'), corridor: w('S2_6', 'corridor'), eng: w('S2_6', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 18, yaw: -0.35, pitch: 0.66 })), HOLD(B.quarters - 0.2, Object.assign({}, C.top, { s: 18, yaw: -0.2, pitch: 0.66 })),
    HOLD(B.quarters + 1.0, Object.assign({}, C.hero, { s: 18, yaw: -0.55, pitch: 1.02 })), HOLD(B.s2 + 0.3, Object.assign({}, C.hero, { s: 18, yaw: -0.7, pitch: 1.02 })),
    HOLD(B.core + 0.8, Object.assign({}, C.core, { s: 30, yaw: -0.6 })), HOLD(B.s3 + 0.3, Object.assign({}, C.core, { s: 30, yaw: -0.8 })),
    HOLD(B.duct + 0.2, Object.assign({}, C.core, { s: 27, yaw: -0.95, fx: 17, fy: 20, fz: 6, pitch: 0.75 })), HOLD(B.s4 - 0.2, Object.assign({}, C.core, { s: 27, yaw: -1.1, fx: 17, fy: 20, fz: 6, pitch: 0.75 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.hero, { s: 19.5, yaw: -0.5 })), HOLD(B.s5 - 0.2, Object.assign({}, C.hero, { s: 19.5, yaw: -0.75 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.wide, { s: 21, yaw: -0.35, pitch: 1.05, tx: 1150 })), HOLD(B.s6 + 0.2, Object.assign({}, C.wide, { s: 21, yaw: -0.2, pitch: 1.05, tx: 1150 })),
    HOLD(B.s6 + 1.4, Object.assign({}, C.top, { s: 20, yaw: -0.4, pitch: 0.6 })), HOLD(B.eng - 0.5, Object.assign({}, C.top, { s: 20, yaw: -0.25, pitch: 0.6 })),
    HOLD(B.eng + 0.6, P.boardCam(P.boards.fit, { yaw: -0.25, tx: 1240 })), HOLD(to + 0.3, P.boardCam(P.boards.fit, { yaw: -0.38, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const r0 = B.s4 + 0.2; P.house.buildIn(t, { slab: [-10, -9], shell: [r0 - 0.2, r0 + 0.8], rooms: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => r0 + 0.2 + i * 0.22), door: [r0 + 1.6, r0 + 2.1], window: [B.windows - 0.6, B.windows], landscape: [r0 + 1.5, r0 + 2.3] });
    const gk = pr(t, r0 + 1.6, r0 + 2.4); P.gates.wall(gk); P.gates.slide(gk);
    P.buildLine.set(1, 0.6 * (1 - pr(t, B.s4, B.s4 + 0.6)));
    P.bands.set(pr(t, B.bands - 0.3, B.back + 0.3) * (1 - pr(t, B.quarters - 0.2, B.quarters + 0.4)), 0, '#7FA6D6', 1.6);
    const qa = pr(t, B.quarters, B.corners + 0.3) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.4));
    P.quarters.set(qa, pr(t, B.centre - 0.3, B.centre + 0.3) * (1 - pr(t, B.core + 0.3, B.core + 0.8)));
    P.core.set(pr(t, B.core - 0.3, B.core + 0.6) * (1 - 0.6 * pr(t, B.s4, B.s4 + 1.0)), pr(t, B.stair - 0.4, B.stair + 0.3), pr(t, B.baths - 0.4, B.baths + 0.4), pr(t, B.duct - 0.4, B.duct + 0.5), pr(t, B.outside - 0.6, B.outside + 0.2), 0);
    P.house.glowWindows(0.7 * win(env, t, B.windows - 0.2, B.s5 + 0.6));
    P.walks.set(pr(t, B.walks - 0.2, B.steps + 0.4) * (1 - pr(t, B.eng, B.eng + 0.5)));
    P.corridor.set(win(env, t, B.corridor - 0.4, B.corridor + 1.3), 1);
    P.boards.fit.set(pr(t, B.eng + 0.1, B.eng + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Layout', from + 0.4);
    const ba = win(env, t, B.front - 0.2, B.quarters + 0.2) * f;
    chip(env, 'front', [15, 11.5, 2.4], ba, '#2A3B52', 24); chip(env, 'middle', [15, 18.2, 2.4], ba * pr(t, B.middle - 0.2, B.middle + 0.1), '#2A3B52', 24); chip(env, 'back', [15, 25, 2.4], ba * pr(t, B.back - 0.2, B.back + 0.1), '#2A3B52', 24);
    gcard(env, win(env, t, B.bands - 0.2, B.s2 - 0.1) * f, 'A SQUARE', [['not bands, front to back', INK], ['four corners + a centre', BRAND.orange, pr(t, B.quarters - 0.3, B.quarters)]], { size: 44 });
    chip(env, 'the core', [15, 18, 7], win(env, t, B.core, B.s3) * f, BRAND.orange, 28);
    chip(env, 'stair', [12.3, 16.5, 5.6], win(env, t, B.stair, B.s3 + 0.4) * f, LABEL, 24); chip(env, 'baths in one block', [17, 20.8, 5.4], win(env, t, B.baths, B.s3 + 0.4) * f, TEAL, 24);
    chip(env, 'dining', [16.3, 16.5, 2.2], win(env, t, B.dining - 0.1, B.s3 + 0.4) * f, LABEL, 24);
    chip(env, 'air out', [18.35, 21.3, 13], win(env, t, B.outside - 0.3, B.s4 + 0.4) * f, TEAL, 26);
    gcard(env, win(env, t, B.s3 + 0.2, B.s4 + 0.2) * f, 'BATHS IN THE MIDDLE', [['still need fresh air', INK], ['a duct or exhaust outside', BRAND.orange, pr(t, B.duct - 0.3, B.duct)]], { size: 44 });
    gcard(env, win(env, t, B.prize - 0.2, B.s5 + 0.3) * f, 'THE CORNERS', [['two outside walls', INK, pr(t, B.walls - 0.3, B.walls)], ['windows on two sides', BRAND.orange, pr(t, B.windows - 0.3, B.windows)]], { size: 44 });
    const la = win(env, t, B.living - 0.2, B.s6 + 0.6) * f;
    chip(env, 'Living · near the entrance', [8, 11, 6.2], la, LABEL); chip(env, 'Kitchen · outside window', [23.7, 14, 6.2], la * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), LABEL);
    chip(env, 'Bed 1', [6, 22, 6.2], la * pr(t, B.beds - 0.1, B.beds + 0.2), LABEL); chip(env, 'Bed 2', [21, 25.3, 6.2], la * pr(t, B.beds - 0.1, B.beds + 0.2), LABEL);
    chip(env, 'a few steps from the core', [15, 18, 7.6], win(env, t, B.walks + 0.3, B.corridor - 0.3) * f, TEAL, 24);
    chip(env, 'a long corridor', [15, 27, 6.4], win(env, t, B.corridor - 0.2, B.corridor + 1.2) * f, RED, 24);
  }
  return { from, to, keys, update, draw, words: ['bands', 'quarters', 'corners', 'centre', 'core', 'staircase', 'bathrooms', 'dining', 'duct', 'outside', 'prize', 'windows', 'living', 'kitchen', 'bedrooms', 'walks', 'corridor', 'engineer'] };
};
