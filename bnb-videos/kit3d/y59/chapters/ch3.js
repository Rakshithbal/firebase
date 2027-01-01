// Y59 chapter 3 — Light (S3_1–S3_5). A sun sweeps along the strip: the front and back stay bright while the middle dims; "from above" a roof
// slab with openings drops on; S3_2 the courtyard opens with a sun shaft that lights the kitchen, dining and living (warm patches), a smaller light
// well opens near the bedrooms, a skylight over the stair sends light down; S3_3 the roof lifts and teal breeze arrows run from the gate through the
// courtyard to the rear garden; S3_4 the bedroom doors open onto the lawn with its low tree ("a second front"); S3_5 the roof returns, a grille and
// a drain outlet glow teal over the light well + the 3D board "design with your engineer · cover or grille · waterproofing + a drain".
// [VERIFY: courtyard and light-well sizing, covers, waterproofing, drainage — engineer; cross-ventilation wording — engineer / architect].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { front: w('S3_1', 'front'), easily: w('S3_1', 'easily'), middle: w('S3_1', 'middle'), doesnt: w('S3_1', "doesn't"), above: w('S3_1', 'above'),
    s2: tl.start('S3_2'), courtyard: w('S3_2', 'courtyard'), strongest: w('S3_2', 'strongest'), lights: w('S3_2', 'lights'), either: w('S3_2', 'either'), deeper: w('S3_2', 'deeper'), well: w('S3_2', 'well'),
    skylight: w('S3_2', 'skylight'), centre: w('S3_2', 'centre'),
    s3: tl.start('S3_3'), air: w('S3_3', 'air'), doors: w('S3_3', 'doors'), garden3: w('S3_3', 'garden'), breeze: w('S3_3', 'breeze'), length: w('S3_3', 'length'),
    s4: tl.start('S3_4'), second: w('S3_4', 'second'), bedrooms: w('S3_4', 'bedrooms'), open: w('S3_4', 'open'), green: w('S3_4', 'green'), quiet: w('S3_4', 'quiet'), road: w('S3_4', 'road'),
    s5: tl.start('S3_5'), roof: w('S3_5', 'roof'), grille: w('S3_5', 'grille'), water: w('S3_5', 'waterproofing'), drain: w('S3_5', 'drain'), eng: w('S3_5', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 13.6, yaw: -0.8, pitch: 0.92, fz: 6 })), HOLD(B.middle - 0.3, Object.assign({}, C.hero, { s: 13.6, yaw: -0.6, pitch: 0.92, fz: 6 })),
    HOLD(B.above + 0.4, Object.assign({}, C.hero, { s: 14.6, yaw: -0.45, pitch: 1.0, fz: 4 })), HOLD(B.courtyard - 0.2, Object.assign({}, C.hero, { s: 14.6, yaw: -0.35, pitch: 1.0, fz: 4 })),
    HOLD(B.courtyard + 0.9, Object.assign({}, C.court, { s: 21, yaw: -0.75, pitch: 1.0, fx: 17, fy: 27, fz: 4 })), HOLD(B.deeper - 0.3, Object.assign({}, C.court, { s: 21, yaw: -0.6, pitch: 1.0, fx: 17, fy: 27, fz: 4 })),
    HOLD(B.well + 0.3, Object.assign({}, C.mid, { s: 25, yaw: -0.3, pitch: 1.0, fx: 19, fy: 34, fz: 5.5 })), HOLD(B.centre, Object.assign({}, C.mid, { s: 25, yaw: -0.15, pitch: 1.0, fx: 19, fy: 34, fz: 5.5 })),
    HOLD(B.air + 0.6, Object.assign({}, C.wide, { s: 14.6, yaw: 0.5, pitch: 0.82, fz: 3, tx: 1100 })), HOLD(B.length - 0.2, Object.assign({}, C.wide, { s: 14.6, yaw: 0.35, pitch: 0.82, fz: 3, tx: 1100 })),
    HOLD(B.s4 + 0.7, Object.assign({}, C.back, { s: 17.5, yaw: 2.75, pitch: 0.82, fy: 50, tx: 1100 })), HOLD(B.road - 0.2, Object.assign({}, C.back, { s: 17.5, yaw: 2.9, pitch: 0.82, fy: 50, tx: 1100 })),
    HOLD(B.s5 + 0.6, Object.assign({}, C.mid, { s: 31, yaw: -0.5, pitch: 1.0, fx: 16.5, fy: 38, fz: 6 })), HOLD(B.eng - 0.4, Object.assign({}, C.mid, { s: 31, yaw: -0.35, pitch: 1.0, fx: 16.5, fy: 38, fz: 6 })),
    HOLD(B.eng + 0.5, P.boardCam(P.boards.roofEng, { yaw: -0.25, tx: 1240 })), HOLD(to + 0.3, P.boardCam(P.boards.roofEng, { yaw: -0.38, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.outdoor.set(1, 1, 1);
    // the sun sweeps front → back; the ends stay bright, the middle dims until the courtyard opens
    P.sun.set(pr(t, from + 0.5, from + 1.0) * (1 - pr(t, B.s2 + 0.2, B.s2 + 0.7)), pr(t, from + 0.6, B.above), win(env, t, B.front - 0.2, B.courtyard + 0.3));
    P.dark.set(0, pr(t, B.middle - 0.3, B.doesnt) * (1 - pr(t, B.courtyard - 0.1, B.lights)));
    // roof with openings: on from "above", lifted for the breeze, back for the covers
    P.roof.set(pr(t, B.above - 0.4, B.above + 0.4) * (1 - pr(t, B.air - 0.3, B.air + 0.5)) + pr(t, B.s5 - 0.2, B.roof + 0.3));
    P.court.set(pr(t, B.courtyard - 0.3, B.courtyard + 0.5), pr(t, B.lights - 0.2, B.either + 0.4));
    P.lightWell.set(pr(t, B.well - 0.3, B.well + 0.5), pr(t, B.grille - 0.3, B.grille + 0.3), pr(t, B.drain - 0.3, B.drain + 0.3));
    const sk = pr(t, B.skylight - 0.3, B.skylight + 0.3) * (1 - pr(t, B.air - 0.3, B.air + 0.3)) + pr(t, B.roof, B.roof + 0.4);
    P.skylight.set(sk, pr(t, B.skylight, B.centre + 0.3) * (1 - pr(t, B.air - 0.3, B.air + 0.3)) + pr(t, B.roof, B.roof + 0.4));
    P.breeze.set(pr(t, B.doors - 0.2, B.length + 0.2) * (1 - pr(t, B.s4 + 0.6, B.s4 + 1.1)));
    const dO = pr(t, B.open - 0.4, B.open + 0.5); P.house.ground.doors[6].open = 0.04 + 0.9 * dO; P.house.ground.doors[7].open = 0.04 + 0.9 * dO;
    if (t > B.doors - 0.3 && t < B.s4) P.house.ground.doors[0].open = 0.35 + 0.55 * pr(t, B.doors - 0.3, B.doors + 0.3);
    P.boards.roofEng.set(pr(t, B.eng - 0.1, B.eng + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Light', from + 0.4);
    const ea = win(env, t, B.front, B.s2 + 0.2) * f;
    chip(env, 'front: bright', [15, 4, 3], ea, BRAND.orange, 24); chip(env, 'back: bright', [15, 54, 3], ea, BRAND.orange, 24);
    chip(env, 'middle: dark', [15, 28.5, 6.4], win(env, t, B.middle, B.courtyard) * f, RED, 26);
    gcard(env, win(env, t, B.doesnt - 0.2, B.courtyard) * f, 'SO BRING LIGHT IN', [['from above', BRAND.orange, pr(t, B.above - 0.3, B.above)]], { size: 48 });
    const ca = win(env, t, B.courtyard - 0.2, B.deeper) * f;
    chip(env, 'courtyard', [23, 25.75, 8.4], ca, BRAND.orange, 26);
    gcard(env, ca, 'A COURTYARD IN THE MIDDLE', [['lights the kitchen and dining', INK, pr(t, B.lights - 0.3, B.lights)], ['and the rooms on either side', INK, pr(t, B.either - 0.3, B.either)]], { size: 42 });
    chip(env, 'kitchen', [7, 26, 3.4], win(env, t, B.lights, B.deeper) * f, LABEL, 22); chip(env, 'dining', [15, 26.5, 3.4], win(env, t, B.lights, B.deeper) * f, LABEL, 22);
    chip(env, 'a smaller light well', [15, 37.6, 8.6], win(env, t, B.well - 0.1, B.air) * f, BRAND.orange, 24);
    chip(env, 'skylight over the stair', [23.2, 32.3, 8.6], win(env, t, B.skylight - 0.1, B.air) * f, BRAND.orange, 24);
    gcard(env, win(env, t, B.air - 0.2, B.s4) * f, 'AIR WORKS THE SAME WAY', [['line up the openings', INK], ['front \u2192 courtyard \u2192 rear garden', TEAL, pr(t, B.garden3 - 0.5, B.garden3)]], { size: 42 });
    chip(env, 'breeze', [17, 18.5, 5.6], win(env, t, B.breeze - 0.1, B.s4 + 0.6) * f, TEAL, 26);
    gcard(env, win(env, t, B.second - 0.4, B.s5 - 0.1) * f, 'THE REAR GARDEN', [['a second front', BRAND.orange], ['light · green views · quiet', TEAL, pr(t, B.green - 0.4, B.green)]], { size: 44 });
    chip(env, 'bedrooms open onto it', [15, 49.5, 3.6], win(env, t, B.open - 0.1, B.s5) * f, TEAL, 24);
    chip(env, 'grille', [15, 37.6, 7.2], win(env, t, B.grille, B.eng + 0.3) * f, TEAL, 24); chip(env, 'drain', [18.9, 39.1, 5.2], win(env, t, B.drain, B.eng + 0.3) * f, TEAL, 24);
    gcard(env, win(env, t, B.roof - 0.3, B.eng) * f, 'EVERY ROOF OPENING NEEDS', [['a cover or a grille', INK, pr(t, B.grille - 0.3, B.grille)], ['waterproofing + a drain', INK, pr(t, B.water - 0.3, B.water)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['front', 'back', 'middle', "doesn't", 'above', 'courtyard', 'strongest', 'lights', 'well', 'skylight', 'air', 'breeze', 'garden', 'second', 'quiet', 'roof', 'grille', 'drain', 'engineer'] };
};
