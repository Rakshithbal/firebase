// Y57 chapter 2 — Site checks (S2_1–S2_5). An orange dotted path with a walking marker starts on the road: S2_2 it stops at the road strip
// ("on the layout plan?" chip); S2_3 at the drain, a puddle spreads in red ("water standing?") then clears teal; S2_4 it walks the left boundary,
// a 3D tape measure runs along the pegs ("match the papers?") and the neighbour's wall edges over the line in red ("inside your line?");
// S2_5 "anyone using it?" on the plot, then a dated site-photo card pops up and flies to the folder on the advocate desk; "Site" ticks teal.
// [VERIFY: site-check advice; access road on the layout plan and right of way; encroachment wording — advocate / engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { walk: w('S2_1', 'walk'), person: w('S2_1', 'person'), rain: w('S2_1', 'rain'), s2: tl.start('S2_2'), road: w('S2_2', 'road'), layout: w('S2_2', 'layout'), use: w('S2_2', 'use'),
    s3: tl.start('S2_3'), drain: w('S2_3', 'drainage'), water: w('S2_3', 'water'), street: w('S2_3', 'street'), s4: tl.start('S2_4'), bound: w('S2_4', 'boundary'), pegs: w('S2_4', 'pegs'), meas: w('S2_4', 'measurements'),
    nb: w('S2_4', "neighbour's"), line: w('S2_4', 'line'), s5: tl.start('S2_5'), anyone: w('S2_5', 'anyone'), living: w('S2_5', 'living'), photos: w('S2_5', 'photos'), every: w('S2_5', 'everything') };
  env.tickAt[1] = B.every + 0.2;
  const u1 = G.path.stopU(1), u2 = G.path.stopU(2);
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 21, yaw: -0.55, fy: 14, ty: 620 })), HOLD(B.road - 0.4, Object.assign({}, K.road, { s: 44, fx: 15, fy: 5, yaw: -0.4 })),
    HOLD(B.drain - 0.3, Object.assign({}, K.road, { s: 50, fx: 16, fy: 8, yaw: -0.6 })), HOLD(B.bound - 0.3, Object.assign({}, K.boundary, { s: 36, fy: 17 })),
    HOLD(B.nb - 0.3, Object.assign({}, K.boundary, { s: 42, fy: 20, yaw: -0.85 })), HOLD(B.anyone - 0.2, Object.assign({}, K.plot, { s: 36, yaw: -0.4, fy: 18 })),
    HOLD(to + 0.5, Object.assign({}, K.wide, { s: 21, yaw: -0.35, fx: 15, fy: 24, tx: 1000 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    let u = 0.02 * P(t, B.walk - 0.4, B.walk);
    u = U.lerp(u, u1 * 0.55, U.easeInOut(P(t, B.s2 - 0.4, B.road)));
    u = U.lerp(u, u1, U.easeInOut(P(t, B.s3 - 0.3, B.drain)));
    u = U.lerp(u, u2, U.easeInOut(P(t, B.s4 - 0.3, B.bound)));
    u = U.lerp(u, 1, U.easeInOut(P(t, B.pegs, B.line)));
    G.path.set(u * P(t, B.walk - 0.6, B.walk - 0.3) + 0.001 * P(t, B.walk - 0.6, B.walk - 0.3), t > B.photos ? 1 : 0);
    G.puddle.set(P(t, B.water - 0.3, B.water + 0.8) * (1 - P(t, B.s4, B.s4 + 0.6)), P(t, B.street + 0.3, B.street + 0.9));
    G.tape.set(P(t, B.pegs - 0.5, B.pegs) * (1 - P(t, B.s5 + 0.5, B.s5 + 1.0)), P(t, B.pegs, B.meas + 0.6));
    G.neighbourWall.set(1, P(t, B.nb - 0.2, B.nb + 0.6) * (1 - P(t, B.photos, B.photos + 0.6)));
    G.plot.set(1, P(t, B.every, B.every + 0.5));
    const ph = G.wide[0]; ph.paint('photo', G.paint.photo); const fly = U.easeInOut(P(t, B.every, B.every + 1.2));
    ph.set(P(t, B.photos - 0.5, B.photos) * (1 - P(t, B.every + 1.0, B.every + 1.2)), [U.lerp(15, 5.4, fly), U.lerp(17.5, 32.7, fly), U.lerp(5.8, 3.4, fly)], { w: 4.6, rotY: 0.4, tilt: -0.15, roll: 0.05, scale: 1 - 0.6 * fly });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Site checks', from + 0.4);
    note(env, P(t, B.walk - 0.3, B.walk) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WALK THE SITE', [['in person', INK, P(t, B.person - 0.4, B.person)], ['after rain, if you can', BRAND.orange, P(t, B.rain - 0.4, B.rain)]]);
    note(env, P(t, B.road - 0.4, B.road) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CHECK THE ROAD FIRST', [['on the layout plan?', BRAND.orange, P(t, B.layout - 0.5, B.layout)], ['or just land people use?', INK, P(t, B.use - 0.6, B.use)]]);
    chip(env, 'on the layout plan?', G.road.top(), P(t, B.layout, B.layout + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, 30, 24);
    note(env, P(t, B.drain - 0.4, B.drain) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LOOK AT DRAINAGE', [['water standing on the plot?', INK, P(t, B.water - 0.4, B.water)], ['or on the street outside?', INK, P(t, B.street - 0.4, B.street)]]);
    chip(env, t < B.street + 0.5 ? 'water standing?' : 'check after rain', G.puddle.at(), P(t, B.water + 0.2, B.water + 0.5) * (1 - P(t, B.s4 - 0.3, B.s4)), t < B.street + 0.5 ? RED : TEAL, 30, 24);
    note(env, P(t, B.bound - 0.4, B.bound) * (1 - P(t, B.s5 - 0.3, B.s5)), 'WALK THE BOUNDARY', [['pegs and walls match the papers?', INK, P(t, B.pegs - 0.4, B.pegs)], ['a neighbour\u2019s wall inside your line?', RED, P(t, B.nb - 0.4, B.nb)]], { w: 720 });
    chip(env, 'match the papers?', G.tape.end(1), P(t, B.meas - 0.1, B.meas + 0.2) * (1 - P(t, B.nb - 0.3, B.nb)), BRAND.orange, 30, 24);
    chip(env, 'inside your line?', G.neighbourWall.top(), P(t, B.nb + 0.3, B.nb + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 20, 24);
    chip(env, 'anyone using or living here?', G.plot.top(), P(t, B.anyone, B.anyone + 0.3) * (1 - P(t, B.photos - 0.3, B.photos)), BRAND.orange, 0, 24);
    note(env, P(t, B.photos - 0.4, B.photos) * f, 'TAKE DATED PHOTOS', [['of everything', '#7FE0D6']], { kc: TEAL, sub: '[site checks: confirm with your advocate / engineer]' });
  }
  return { from, to, keys, update, draw, words: ['walk', 'person', 'rain', 'road', 'layout', 'drainage', 'water', 'boundary', 'measurements', "neighbour's", 'photos'] };
};
