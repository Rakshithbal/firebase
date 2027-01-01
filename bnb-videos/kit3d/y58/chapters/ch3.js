// Y58 chapter 3 — Open space (S3_1–S3_6). The roof drops on with its hole over the courtyard ("a room without a roof"); S3_2 a sun shaft lights the
// courtyard floor and soft up-arrows show warm air rising out; S3_3 rain falls into the courtyard: a "no drain" version floods red first, then the floor
// tilts, teal drain arrows run to a teal outlet and the water clears; S3_4 the side garden with a low tree grows beside the bedrooms (their windows glow),
// a dashed path traces the ring round the house; S3_5 a veranda slides out on one side and drops shade over a sit-out ("which side: depends on your plot");
// S3_6 a dashed "later" ghost room in the open garden corner with footing pads glowing under it. [VERIFY: courtyard effect on light/warm air, floor slope
// and drainage, shade side — engineer / architect; structure for a future room/floor — engineer; floors allowed — local authority].
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { point: w('S3_1', 'point'), roof: w('S3_1', 'roof'),
    s2: tl.start('S3_2'), sun: w('S3_2', 'sun'), warm: w('S3_2', 'warm'), sky: w('S3_2', 'sky'),
    s3: tl.start('S3_3'), rain: w('S3_3', 'rainwater'), rain2: w('S3_3', 'rain'), inside: w('S3_3', 'inside'), slope: w('S3_3', 'slope'), drain: w('S3_3', 'drain'), eng: w('S3_3', 'engineer'),
    s4: tl.start('S3_4'), garden: w('S3_4', 'garden'), view: w('S3_4', 'view'), wall: w('S3_4', 'wall'), path: w('S3_4', 'path'), repairs: w('S3_4', 'repairs'),
    s5: tl.start('S3_5'), shade: w('S3_5', 'shade'), veranda: w('S3_5', 'veranda'), summer: w('S3_5', 'summer'), which: w('S3_5', 'which'),
    s6: tl.start('S3_6'), corner: w('S3_6', 'corner'), tell: w('S3_6', 'tell'), structure: w('S3_6', 'structure') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 13.6, yaw: -0.5 })), HOLD(B.s2 - 0.3, Object.assign({}, C.hero, { s: 13.6, yaw: -0.65 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.court, { s: 21.8, yaw: -0.5, pitch: 1.0 })), HOLD(B.s3 - 0.2, Object.assign({}, C.court, { s: 21.8, yaw: -0.7, pitch: 1.0 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.court, { s: 26, yaw: -0.3, pitch: 0.42, fz: 0.5 })), HOLD(B.s4 - 0.2, Object.assign({}, C.court, { s: 26, yaw: -0.45, pitch: 0.42, fz: 0.5 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.garden, { s: 18.8, yaw: -1.25 })), HOLD(B.path - 0.3, Object.assign({}, C.garden, { s: 18.8, yaw: -1.1 })),
    HOLD(B.path + 0.8, Object.assign({}, C.top, { s: 15.1, yaw: -0.25, pitch: 0.62, tx: 1180 })), HOLD(B.s5 - 0.2, Object.assign({}, C.top, { s: 15.1, yaw: -0.15, pitch: 0.62, tx: 1180 })),
    HOLD(B.s5 + 1.0, Object.assign({}, C.west, { s: 18.8, yaw: 0.8 })), HOLD(B.s6 - 0.2, Object.assign({}, C.west, { s: 18.8, yaw: 0.65 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.garden, { s: 18.1, fx: 30, fy: 30, yaw: -0.85, pitch: 0.95 })), HOLD(to + 0.3, Object.assign({}, C.garden, { s: 18.1, fx: 30, fy: 30, yaw: -0.7, pitch: 0.95 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.roof.set(pr(t, from + 0.3, from + 1.2) * (1 - pr(t, B.rain - 0.2, B.rain + 0.6)) + pr(t, B.s5 - 0.1, B.s5 + 0.6));
    P.court.sun(win(env, t, B.sun - 0.2, B.s4 + 0.3, 0.6) * (1 - 0.7 * win(env, t, B.rain2 - 0.3, B.eng + 0.3, 0.5)));
    P.court.air(win(env, t, B.warm - 0.2, B.s3 + 0.2, 0.5), t);
    const rainA = win(env, t, B.rain - 0.3, B.s4 + 0.2, 0.5); P.court.rain(rainA, t); env.rain(rainA * 0.6);
    const fl = pr(t, B.rain2, B.inside + 0.8) * (1 - pr(t, B.drain + 0.2, B.drain + 1.4)); P.court.flood(fl, 1 - pr(t, B.slope - 0.3, B.slope + 0.3));
    P.court.slope(pr(t, B.slope - 0.2, B.slope + 0.6) * (1 - pr(t, B.s4 - 0.3, B.s4 + 0.3)));
    P.court.drain(pr(t, B.drain - 0.3, B.drain + 0.4) * (1 - pr(t, B.s4 - 0.3, B.s4 + 0.2)));
    P.sideGarden.set(pr(t, B.garden - 0.3, B.garden + 0.6));
    P.A.glowWindows(0.55 * win(env, t, B.view - 0.3, B.path, 0.4));
    P.pathRing.set(pr(t, B.path - 0.1, B.path + 1.6) * (1 - pr(t, B.s5 + 0.4, B.s5 + 0.9)), 1);
    P.veranda.set(pr(t, B.veranda - 0.3, B.veranda + 0.7), pr(t, B.summer - 0.5, B.summer + 0.3));
    P.ghost.set(pr(t, B.corner - 0.3, B.corner + 0.6), pr(t, B.structure - 0.3, B.structure + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Open space', from + 0.4);
    gcard(env, win(env, t, B.point - 0.3, B.s2 + 0.2) * f, 'ON A SQUARE PLOT', [['the open space is the point', INK], ['rooms without a roof', BRAND.orange, pr(t, B.roof - 0.4, B.roof)]], { size: 44 });
    chip(env, 'room without a roof', [16, 25, 7.0], win(env, t, B.roof - 0.2, B.s2 + 0.4) * f, BRAND.orange, 24);
    gcard(env, win(env, t, B.sun - 0.3, B.s3) * f, 'A CENTRAL COURTYARD', [['sun deep into the house', INK], ['warm air rises and leaves', INK, pr(t, B.warm - 0.3, B.warm)], ['keep it open to the sky', BRAND.orange, pr(t, B.sky - 0.3, B.sky)]], { size: 42 });
    chip(env, 'no drain?', [16, 25, 2.4], win(env, t, B.inside - 0.3, B.slope) * f, RED, 24); chip(env, 'slope + drain', [18.7, 27.7, 2.0], win(env, t, B.drain, B.s4) * f, TEAL, 24);
    gcard(env, win(env, t, B.rain - 0.3, B.s4) * f, 'IT RAINS INSIDE TOO', [['plan where the rainwater goes', INK], ['the floor needs a slope', INK, pr(t, B.slope - 0.3, B.slope)], ['and a drain', TEAL, pr(t, B.drain - 0.3, B.drain)], ['[designed by your engineer]', BRAND.orange, pr(t, B.eng - 0.4, B.eng)]], { size: 42 });
    chip(env, 'a green view', [33, 18, 1.5], win(env, t, B.view - 0.2, B.path) * f, '#3E7A3A', 24); chip(env, 'not a neighbour\u2019s wall', [38.6, 37, 3.0], win(env, t, B.wall - 0.2, B.path) * f, LABELC, 22);
    gcard(env, win(env, t, B.path - 0.3, B.s5) * f, 'KEEP A CLEAR PATH', [['all round the house', INK], ['for cleaning and repairs', TEAL, pr(t, B.repairs - 0.4, B.repairs)]], { size: 44 });
    gcard(env, win(env, t, B.shade - 0.3, B.s6) * f, 'SHADE MATTERS TOO', [['a veranda or sunshade', INK, pr(t, B.veranda - 0.3, B.veranda)], ['on the sunniest side', BRAND.orange, pr(t, B.veranda + 0.3, B.veranda + 0.7)], ['which side? depends on your plot', INK, pr(t, B.which - 0.3, B.which)]], { size: 40 });
    chip(env, 'later?', [34.4, 33.6, 6.4], win(env, t, B.corner + 0.2, to - 0.3) * f, '#2F5F92', 26);
    gcard(env, win(env, t, B.corner - 0.3, to) * f, 'A ROOM OR FLOOR LATER?', [['keep a corner free', INK], ['tell your engineer now', TEAL, pr(t, B.tell - 0.3, B.tell)], ['[floors allowed: your local rules]', BRAND.orange, pr(t, B.structure, B.structure + 0.4)]], { size: 40 });
  }
  const LABELC = '#5A2A12';
  return { from, to, keys, update, draw, words: ['point', 'roof', 'sun', 'warm', 'sky', 'rainwater', 'slope', 'drain', 'garden', 'path', 'shade', 'veranda', 'corner', 'engineer', 'structure'] };
};
