// Y41 chapter 1 — Shape (S1_1–S1_8). The square and the rectangle glow softly; the cut-corner and extended-corner plots tilt forward for a closer
// look (neutral blue, not red); the widening plot shows a dashed outline; a 3D sign "Ask your consultant · not a general chart". Practically: rooms
// fit on the rectangle, the widening plot leaves two awkward triangles (orange); on the cut-corner plot a teal buildable rectangle rises and the
// leftover strip turns green with a small tree and a parked-car block.
import { card, chip, wordOf, SOFT, TEAL } from './_y41.js';
export default (env) => {
  const { U, tl, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { square: w('S1_1', 'square'), rect: w('S1_1', 'rectangular'), s2: tl.start('S1_2'), cut: w('S1_2', 'cut'), sticks: w('S1_2', 'sticks'), irregular: w('S1_2', 'irregular'), carefully: w('S1_2', 'carefully'),
    s3: tl.start('S1_3'), widens: w('S1_3', 'widens'), narrows: w('S1_3', 'narrows'), s4: tl.start('S1_4'), consultant: w('S1_4', 'consultant'), chart: w('S1_4', 'chart'),
    s5: tl.start('S1_5'), regular: w('S1_5', 'regular'), easier: w('S1_5', 'easier'), s6: tl.start('S1_6'), rooms: w('S1_6', 'rooms'), triangles: w('S1_6', 'triangles'), furniture: w('S1_6', 'furniture'),
    s7: tl.start('S1_7'), architect: w('S1_7', 'architect'), buildable: w('S1_7', 'buildable'), s8: tl.start('S1_8'), rectangle: w('S1_8', 'rectangle'), strip: w('S1_8', 'strip'), garden: w('S1_8', 'garden'), parking: w('S1_8', 'parking') };
  const ROW = Object.assign({}, C.row), V01 = Object.assign({}, C.plot1, { s: 41.6, fx: 13, fy: 18, yaw: -0.35 }), V23 = Object.assign({}, C.plot1, { s: 41.6, fx: 33, fy: 19, yaw: -0.3 });
  const V4 = Object.assign({}, C.plot1, { s: 48, fx: 51, fy: 19, yaw: -0.22 }), SIGNV = Object.assign({}, C.front, { s: 35.2, fx: 32, fy: 9, fz: 3, yaw: -0.25 });
  const V14 = Object.assign({}, C.row, { s: 23, fx: 35, fy: 19, yaw: -0.18, tx: 1060 }), V2 = Object.assign({}, C.plot1, { s: 60.8, fx: 30, fy: 20, yaw: -0.42, pitch: 0.82 });
  const keys = [HOLD(from + 1.0, ROW), HOLD(B.square - 0.3, V01), HOLD(B.s2 - 0.2, Object.assign({}, V01, { yaw: -0.42 })), HOLD(B.cut + 0.6, V23), HOLD(B.s3 - 0.2, Object.assign({}, V23, { yaw: -0.38 })),
    HOLD(B.widens + 0.4, V4), HOLD(B.s4 - 0.1, Object.assign({}, V4, { yaw: -0.3 })), HOLD(B.s4 + 1.2, SIGNV), HOLD(B.s5 - 0.1, Object.assign({}, SIGNV, { yaw: -0.33 })),
    HOLD(B.s5 + 1.2, V14), HOLD(B.s7 - 0.2, Object.assign({}, V14, { yaw: -0.26 })), HOLD(B.buildable + 0.3, V2), HOLD(to + 0.4, Object.assign({}, V2, { yaw: -0.55, s: 57.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const pl = K.plots; const soft = 1 - P(t, B.s2 - 0.3, B.s2 + 0.3);
    pl[0].glow(0.7 * P(t, B.square - 0.2, B.square + 0.3) * soft); pl[1].glow(0.7 * P(t, B.rect - 0.2, B.rect + 0.3) * soft);
    // closer look: tilt the back up towards the camera and lift (neutral, not red)
    const look2 = P(t, B.cut - 0.3, B.cut + 0.5) * (1 - P(t, B.s3 + 0.5, B.s3 + 1.3)), look3 = P(t, B.sticks - 0.3, B.sticks + 0.5) * (1 - P(t, B.s3 + 0.5, B.s3 + 1.3));
    pl[2].tilt(0.16 * env.smooth(look2), 0, 1.6 * env.smooth(look2)); pl[2].glow(0.6 * look2, '#8FB3DA');
    pl[3].tilt(0.16 * env.smooth(look3), 0, 1.6 * env.smooth(look3)); pl[3].glow(0.6 * look3, '#8FB3DA');
    K.widen.set(P(t, B.widens - 0.2, B.widens + 0.5) * (1 - P(t, B.s4 + 0.6, B.s4 + 1.2)));
    K.sign.set(P(t, B.s4 + 0.2, B.s4 + 1.0) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.8)), 'exact', 32, 7.5, 0.05, 1.9);
    // practical: rooms fit on the rectangle; the widening plot leaves two triangles
    K.rooms.set(P(t, B.rooms - 0.3, B.rooms + 0.8) * (1 - P(t, B.s7 + 0.2, B.s7 + 0.9)), P(t, B.triangles - 0.9, B.triangles - 0.1) * (1 - P(t, B.s7 + 0.2, B.s7 + 0.9)), P(t, B.furniture - 0.2, B.furniture + 0.4) * (1 - P(t, B.s7, B.s7 + 0.5)));
    K.rooms.slivers(P(t, B.triangles - 0.2, B.triangles + 0.3) * (1 - P(t, B.s7 + 0.2, B.s7 + 0.9)));
    const g1t = 0.5 * P(t, B.regular - 0.2, B.regular + 0.4) * (1 - P(t, B.s6 + 0.2, B.s6 + 0.8)); if (g1t > 0.01) pl[1].glow(g1t, TEAL);
    // buildable area on the cut-corner plot + the leftover strip
    K.buildable.set(P(t, B.buildable - 0.3, B.buildable + 0.7) * f); const g2t = 0.25 * P(t, B.buildable - 0.3, B.buildable + 0.3) * f; if (g2t > 0.01) pl[2].glow(g2t, TEAL);
    K.buildable.strip(P(t, B.strip - 0.2, B.strip + 0.4) * f, P(t, B.garden - 0.2, B.garden + 0.4) * f, P(t, B.parking - 0.2, B.parking + 0.4) * f); }
  function draw(t) { if (!inWin(t)) return;
    env.chapterCard(t, 1, 'Shape', from + 0.4);
    const pl = K.plots, top = (i, dz = 1.4) => [pl[i].c[0], pl[i].c[1] - 3, dz];
    const a1 = P(t, B.square, B.square + 0.35) * (1 - P(t, B.s4 - 0.4, B.s4)) * P(t, from + 3.0, from + 3.4);
    card(env, 'TRADITIONAL GUIDANCE', ['Generally preferred:', ['square or rectangular', BRAND.orange]].concat(t > B.cut - 0.3 ? [['others: a closer look', '#9CC4F0']] : []), a1, { size: 44 });
    chip(env, 'square', top(0), P(t, B.square, B.square + 0.3) * (1 - P(t, B.s2, B.s2 + 0.35)), BRAND.orange, -70, 24);
    chip(env, 'rectangle', top(1), P(t, B.rect, B.rect + 0.3) * (1 - P(t, B.s2, B.s2 + 0.35)), BRAND.orange, -70, 24);
    chip(env, 'cut corner', pl[2].onTop(29, 25, 0.4), P(t, B.cut + 0.2, B.cut + 0.5) * (1 - P(t, B.s3 + 0.3, B.s3 + 0.7)), '#3E6A9A', -70, 24);
    chip(env, 'corner sticks out', pl[3].onTop(45.5, 26.5, 0.4), P(t, B.sticks + 0.2, B.sticks + 0.5) * (1 - P(t, B.s3 + 0.3, B.s3 + 0.7)), '#3E6A9A', -70, 24);
    chip(env, 'widens towards the back', [54, 28.5, 1.0], P(t, B.widens + 0.1, B.widens + 0.5) * (1 - P(t, B.s4 + 0.4, B.s4 + 0.9)), BRAND.orange, -70, 24);
    const a2 = P(t, B.s5, B.s5 + 0.35) * (1 - P(t, B.s7 - 0.4, B.s7));
    card(env, 'PRACTICALLY', ['A regular plot is', ['easier to build on', TEAL]], a2, { size: 46 });
    chip(env, 'rooms fit', [18, 20, 2.4], P(t, B.rooms + 0.4, B.rooms + 0.8) * (1 - P(t, B.s7, B.s7 + 0.35)), TEAL, -70, 24);
    chip(env, 'awkward triangles', [49.6, 24, 1.0], P(t, B.triangles, B.triangles + 0.35) * (1 - P(t, B.s7, B.s7 + 0.35)), BRAND.orange, -70, 24);
    const a3 = P(t, B.s7, B.s7 + 0.35) * (1 - P(t, to - 0.6, to - 0.2));
    card(env, 'IRREGULAR PLOT?', ['Ask your architect to', 'sketch the buildable area'].concat(t > B.strip - 0.2 ? [['the odd strip: garden · parking', TEAL]] : []), a3, { size: 42 });
    chip(env, 'buildable area', K.buildable.centre, P(t, B.buildable + 0.4, B.buildable + 0.8) * (1 - P(t, to - 0.6, to - 0.2)), TEAL, -80, 24); }
  return { from, to, keys, update, draw, words: ['square', 'rectangular', 'cut', 'corner', 'irregular', 'widens', 'narrows', 'consultant', 'shape', 'regular', 'easier', 'rooms', 'triangles', 'architect', 'buildable', 'rectangle', 'garden', 'parking'] };
};
