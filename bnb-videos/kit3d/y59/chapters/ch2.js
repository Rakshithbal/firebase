// Y59 chapter 2 — Layout (S2_1–S2_6). "A street with three stops": the shell stands, then the rooms rise band by band with leader labels — front
// (gate, parking, sit-out, entrance, living), middle (kitchen, dining, stair), back (bedrooms, rear garden). S2_3 a red corridor runs the full length
// down one side + the 3D board "a side corridor · floor area lost · and usually dark"; S2_4 it dissolves and a teal route runs through the dining
// area and the courtyard side to a short lobby; S2_5 the kitchen + utility cluster and the bath cluster glow with short pipe runs to drain chambers;
// S2_6 the stair block slides into the middle band. [VERIFY: layout wording, rooms fitting each band after setbacks — engineer]. No room sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { street: w('S2_1', 'street'), stops: w('S2_1', 'stops'), front: w('S2_1', 'front'), outside: w('S2_1', 'outside'), gate: w('S2_1', 'gate'), parking: w('S2_1', 'parking'), sit: w('S2_1', 'sitout'),
    entrance: w('S2_1', 'entrance'), living: w('S2_1', 'living'), guests: w('S2_1', 'guests'),
    s2: tl.start('S2_2'), middle: w('S2_2', 'middle'), kitchen: w('S2_2', 'kitchen'), dining: w('S2_2', 'dining'), stairs: w('S2_2', 'stairs'), back: w('S2_2', 'back'), private: w('S2_2', 'private'), bedrooms: w('S2_2', 'bedrooms'), garden: w('S2_2', 'garden'),
    s3: tl.start('S2_3'), moving: w('S2_3', 'moving'), trap: w('S2_3', 'trap'), passage: w('S2_3', 'passage'), whole: w('S2_3', 'whole'), eats: w('S2_3', 'eats'), paid: w('S2_3', 'paid'), dark: w('S2_3', 'dark'),
    s4: tl.start('S2_4'), connect: w('S2_4', 'connect'), middle4: w('S2_4', 'middle'), dining4: w('S2_4', 'dining'), courtyard: w('S2_4', 'courtyard'), hall: w('S2_4', 'hall'), lobby: w('S2_4', 'lobby'),
    s5: tl.start('S2_5'), wet: w('S2_5', 'wet'), utility: w('S2_5', 'utility'), baths: w('S2_5', 'bathrooms'), drains: w('S2_5', 'drains'),
    s6: tl.start('S2_6'), staircase: w('S2_6', 'staircase'), ends: w('S2_6', 'ends') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.wide, { s: 15.2, yaw: -0.4, pitch: 0.92 })), HOLD(B.front - 0.4, Object.assign({}, C.wide, { s: 15.2, yaw: -0.5, pitch: 0.92 })),
    HOLD(B.front + 0.7, Object.assign({}, C.front, { s: 19, yaw: -0.45, fy: 10 })), HOLD(B.guests - 0.2, Object.assign({}, C.front, { s: 19, yaw: -0.3, fy: 10 })),
    HOLD(B.s2 + 0.5, Object.assign({}, C.mid, { s: 19, yaw: -0.5, fy: 30 })), HOLD(B.back - 0.3, Object.assign({}, C.mid, { s: 19, yaw: -0.35, fy: 30 })),
    HOLD(B.back + 0.6, Object.assign({}, C.back, { s: 17.5, yaw: -0.45, fy: 46 })), HOLD(B.s3 - 0.2, Object.assign({}, C.back, { s: 17.5, yaw: -0.3, fy: 46 })),
    HOLD(B.s3 + 1.2, Object.assign({}, C.top, { s: 16.5, yaw: 0.4, pitch: 0.62, tx: 1080 })), HOLD(B.eats - 0.4, Object.assign({}, C.top, { s: 16.5, yaw: 0.5, pitch: 0.62, tx: 1080 })),
    HOLD(B.eats + 0.5, P.boardCam(P.boards.lost, { yaw: -0.25, tx: 1240 })), HOLD(B.s4 - 0.1, P.boardCam(P.boards.lost, { yaw: -0.35, tx: 1240 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.top, { s: 17.5, yaw: -0.25, pitch: 0.6, fy: 27 })), HOLD(B.lobby - 0.2, Object.assign({}, C.top, { s: 17.5, yaw: -0.35, pitch: 0.6, fy: 27 })),
    HOLD(B.s5 + 0.8, Object.assign({}, C.mid, { s: 18, yaw: 0.55, pitch: 0.9, fx: 11, fy: 37 })), HOLD(B.drains - 0.3, Object.assign({}, C.mid, { s: 18, yaw: 0.4, pitch: 0.9, fx: 11, fy: 37 })),
    HOLD(B.s6 + 0.6, Object.assign({}, C.court, { s: 24, yaw: -0.8, pitch: 0.7, fx: 22, fy: 31, fz: 1.5 })), HOLD(to + 0.3, Object.assign({}, C.court, { s: 24, yaw: -0.6, pitch: 0.7, fx: 22, fy: 31, fz: 1.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const fr = B.front - 0.2, md = B.middle - 0.2, bk = B.back - 0.1;
    P.house.buildIn(t, { slab: [-10, -9], shell: [from + 0.2, from + 1.2], rooms: [fr, md, md + 0.12, md + 0.24, md + 0.36, md + 0.48, bk, bk + 0.1, bk + 0.2, bk + 0.3, bk + 0.4], door: [bk + 0.8, bk + 1.3], window: [from + 1.0, from + 1.6], landscape: [B.garden - 0.3, B.garden + 0.5] });
    P.house.ground.doors[0].open = 0.35 + 0.5 * pr(t, B.entrance - 0.3, B.entrance + 0.3);
    P.outdoor.set(pr(t, B.outside - 0.4, B.outside + 0.2), pr(t, B.gate - 0.5, B.gate + 0.1), pr(t, B.garden - 0.5, B.garden + 0.3));
    P.parking.sit(pr(t, B.sit - 0.4, B.sit + 0.2)); P.parking.setCar(pr(t, B.parking - 0.5, B.parking + 0.3));
    const bo = 1 - pr(t, B.s3 - 0.3, B.s3 + 0.3);
    P.bands.set(win(env, t, B.front - 0.3, B.s2), win(env, t, B.middle - 0.3, B.back), win(env, t, B.back - 0.3, B.s3 + 0.2) * bo, 0.55);
    // the side corridor (red) → dissolves; the teal route through the middle
    P.corridor.set(pr(t, B.passage - 0.5, B.passage + 0.5), pr(t, B.s4 - 0.1, B.connect + 0.4), pr(t, B.passage, B.whole + 0.6));
    P.dark.set(0.55 * win(env, t, B.dark - 0.4, B.s4 + 0.2));
    P.through.set(pr(t, B.connect - 0.2, B.lobby + 0.4) * (1 - pr(t, B.s5 + 0.2, B.s5 + 0.7)), win(env, t, B.dining4 - 0.3, B.s5 + 0.5), win(env, t, B.lobby - 0.3, B.s5 + 0.5));
    P.court.set(win(env, t, B.courtyard - 0.3, B.s5 + 0.3), 0);
    P.boards.lost.set(pr(t, B.eats - 0.1, B.eats + 0.4) * (1 - pr(t, B.s4 + 0.4, B.s4 + 0.8)));
    // wet clusters + pipes; the stair block slides in
    P.wet.set(win(env, t, B.wet - 0.2, B.s6 + 0.2), win(env, t, B.baths - 0.3, B.s6 + 0.2), win(env, t, B.drains - 0.4, B.s6 + 0.3));
    P.stair.set(pr(t, B.staircase - 0.7, B.staircase + 0.3), win(env, t, B.staircase - 0.2, to + 0.5) + 0.8 * win(env, t, B.stairs - 0.1, B.back - 0.1));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Layout', from + 0.4);
    gcard(env, win(env, t, B.street - 0.5, B.front + 0.4) * f, 'THINK OF THE HOUSE AS', [['a street with three stops', BRAND.orange]], { size: 46 });
    const fa = win(env, t, B.outside, B.s2 + 0.2) * f;
    chip(env, 'Gate', [12.3, 0.6, 3.6], fa * pr(t, B.gate - 0.1, B.gate + 0.2), LABEL); chip(env, 'Parking', [23, 5.2, 4.6], fa * pr(t, B.parking - 0.1, B.parking + 0.2), LABEL);
    chip(env, 'Sit-out', [5.6, 5.6, 3.4], fa * pr(t, B.sit - 0.1, B.sit + 0.2), LABEL); chip(env, 'Entrance', [12.3, 10, 6.2], fa * pr(t, B.entrance - 0.1, B.entrance + 0.2), LABEL);
    chip(env, 'Living', [18, 16, 6.2], fa * pr(t, B.living - 0.1, B.living + 0.2), LABEL);
    gcard(env, win(env, t, B.front - 0.2, B.s2 - 0.1) * f, 'FRONT BAND', [['the outside world', INK], ['guests stop here', BRAND.orange, pr(t, B.guests - 0.3, B.guests)]], { size: 44 });
    const ma = win(env, t, B.kitchen - 0.1, B.back + 0.3) * f;
    chip(env, 'Kitchen', [7, 26, 6.2], ma, LABEL); chip(env, 'Dining', [15, 28.5, 6.2], ma * pr(t, B.dining - 0.1, B.dining + 0.2), LABEL); chip(env, 'Stair', [23, 32, 6.6], ma * pr(t, B.stairs - 0.1, B.stairs + 0.2), LABEL);
    gcard(env, win(env, t, B.middle - 0.2, B.back - 0.1) * f, 'MIDDLE BAND', [['the family\u2019s', INK]], { size: 44 });
    const ka = win(env, t, B.bedrooms - 0.1, B.s3 + 0.2) * f;
    chip(env, 'Bedroom', [7, 41.5, 6.2], ka, LABEL); chip(env, 'Bedroom', [23, 41.5, 6.2], ka, LABEL); chip(env, 'Rear garden', [15, 54, 3.2], ka * pr(t, B.garden - 0.1, B.garden + 0.2), TEAL);
    gcard(env, win(env, t, B.back - 0.2, B.s3 - 0.1) * f, 'BACK BAND', [['private', INK]], { size: 44 });
    gcard(env, win(env, t, B.moving - 0.3, B.eats) * f, 'THE HARD PART', [['moving between the bands', INK]], { size: 44 });
    chip(env, 'a passage down one side', [4.9, 30, 6.4], win(env, t, B.passage + 0.2, B.s4 + 0.2) * f, RED, 24);
    const ra = win(env, t, B.connect - 0.2, B.s5) * f;
    gcard(env, ra, 'INSTEAD', [['connect through the middle', TEAL], ['dining or courtyard = the hall', INK, pr(t, B.hall - 0.4, B.hall)], ['then a short lobby', INK, pr(t, B.lobby - 0.4, B.lobby)]], { size: 42 });
    chip(env, 'courtyard', [23, 25.75, 3.6], win(env, t, B.courtyard - 0.1, B.s5) * f, BRAND.orange, 24); chip(env, 'short lobby', [15, 37.6, 3.0], win(env, t, B.lobby, B.s5 + 0.2) * f, TEAL, 24);
    const wa = win(env, t, B.wet - 0.2, B.s6) * f;
    chip(env, 'kitchen + utility', [7, 28.5, 4.2], wa, TEAL, 24); chip(env, 'bathrooms grouped', [15, 44, 4.2], wa * pr(t, B.baths - 0.2, B.baths + 0.2), TEAL, 24);
    gcard(env, wa, 'WET AREAS IN CLUSTERS', [['kitchen + utility in the middle', INK, pr(t, B.utility - 0.5, B.utility)], ['bathrooms grouped at the back', INK, pr(t, B.baths - 0.4, B.baths)], ['drains and pipes stay short', TEAL, pr(t, B.drains - 0.3, B.drains)]], { size: 44 });
    chip(env, 'stair in the middle band', [23, 28.6, 8.2], win(env, t, B.staircase, to) * f, BRAND.orange, 24);
    gcard(env, win(env, t, B.staircase - 0.2, to) * f, 'TWO FLOORS?', [['put the stair in the middle band', BRAND.orange, pr(t, B.staircase - 0.3, B.staircase + 0.2)], ['both ends stay close to it', INK, pr(t, B.ends - 0.4, B.ends)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['street', 'three', 'stops', 'front', 'outside', 'guests', 'middle', 'kitchen', 'dining', 'stairs', 'private', 'bedrooms', 'garden', 'trap', 'passage', 'eats', 'dark', 'connect', 'courtyard', 'hall', 'lobby', 'wet', 'clusters', 'short', 'staircase'] };
};
