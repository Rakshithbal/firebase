// Y31 chapter 5 — Adjustments (S5_1–S5_9). Plan view: the main door glides along the road wall and the kitchen ends up in a non-preferred corner
// (south-west, back-right; the preferred corner keeps an orange outline, dining sits there). Inside the kitchen the stove slides round the L to the
// south-east part of the room and the orange cooking arrow turns with it. The kitchen door slides so the dotted line from the main door no longer
// reaches it. Kitchen and dining swap. Red beat: the kitchen jammed into a windowless middle room with a long red drain under the house; teal: back on
// an outside wall with a short drain. 3D signboards: "Consultant suggests · architect + engineer check", then the remedies video.
import { card, chip, wordOf, kc, SOFT, TEAL, RED } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams, ZF = env.K.ZF;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { cant: w('S5_1', "can't"), preferred: w('S5_1', 'preferred'), corner: w('S5_1', 'corner'), road: w('S5_1', 'road'), entrance: w('S5_1', 'entrance'), plot: w('S5_1', 'plot'),
    s2: tl.start('S5_2'), options: w('S5_2', 'options'), s3: tl.start('S5_3'), stays: w('S5_3', 'stays'), platform: w('S5_3', 'platform'), s4: tl.start('S5_4'), stove: w('S5_4', 'stove'),
    pref4: w('S5_4', 'preferred'), cooking: w('S5_4', 'cooking'), follows: w('S5_4', 'follows'), s5: tl.start('S5_5'), door: w('S5_5', 'door'), shifts: w('S5_5', 'shifts'), lines: w('S5_5', 'lines'),
    s6: tl.start('S5_6'), dining: w('S5_6', 'dining'), swap: w('S5_6', 'swap'), s7: tl.start('S5_7'), force: w('S5_7', 'force'), window: w('S5_7', 'window'), drain: w('S5_7', 'drain'), long: w('S5_7', 'long'),
    s8: tl.start('S5_8'), consultant: w('S5_8', 'consultant'), architect: w('S5_8', 'architect'), s9: tl.start('S5_9'), remedies: w('S5_9', 'remedies'), breaking: w('S5_9', 'breaking') };
  const SE = K.corners.pos.SE, SW = K.corners.pos.SW, MID = K.corners.pos.MID; const DSE = [8, 30.5], DSW = [22, 30.5];
  const TOP = Object.assign({}, C.top, { s: 20 }), KSW = kc(C.kitchen, SW[0], SW[1], { s: 44, pitch: 0.55, yaw: -0.4 });
  const SIGNV = Object.assign({}, C.house, { s: 34, yaw: -0.3, pitch: 0.85, fx: 19.5, fy: 5, fz: 5 });
  const keys = [HOLD(from + 1.0, Object.assign({}, TOP, { yaw: -0.3 })), HOLD(B.s3 - 0.2, Object.assign({}, TOP, { yaw: -0.18 })),
    HOLD(B.s3 + 0.9, KSW), HOLD(B.s5 - 0.2, Object.assign({}, KSW, { yaw: -0.3 })),
    HOLD(B.s5 + 0.9, Object.assign({}, TOP, { s: 20.5, yaw: -0.24 })), HOLD(B.s7 - 0.2, Object.assign({}, TOP, { s: 21, yaw: -0.14 })),
    HOLD(B.s7 + 0.6, Object.assign({}, TOP, { s: 20, yaw: -0.3, pitch: 0.45 })), HOLD(B.s8 + 0.4, Object.assign({}, TOP, { s: 20.5, yaw: -0.2, pitch: 0.45 })),
    HOLD(B.consultant + 0.6, SIGNV), HOLD(to + 0.4, Object.assign({}, SIGNV, { yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  const kpos = (t) => { const a = env.smooth(P(t, B.cant - 0.3, B.corner)), b = env.smooth(P(t, B.swap - 0.4, B.swap + 1.0)), c = env.smooth(P(t, B.force - 0.4, B.force + 0.8)), d = env.smooth(P(t, B.s8 - 0.2, B.s8 + 1.0));
    let x = U.lerp(SE[0], SW[0], a), y = U.lerp(SE[1], SW[1], a); x = U.lerp(x, SE[0], b); y = U.lerp(y, SE[1], b); x = U.lerp(x, MID[0], c); y = U.lerp(y, MID[1], c); x = U.lerp(x, SE[0], d); y = U.lerp(y, SE[1], d); return [x, y]; };
  const dpos = (t) => { const b = env.smooth(P(t, B.swap - 0.4, B.swap + 1.0)); return [U.lerp(DSE[0], DSW[0], b), U.lerp(DSE[1], DSW[1], b) - 9 * Math.sin(Math.PI * b)]; };
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    K.compass.set(P(t, from + 0.2, from + 1.6)); K.toilet.set(1 - P(t, from, from + 0.8)); const [x, y] = kpos(t); k.at(x, y); const [dx, dy] = dpos(t); K.dining.set(P(t, B.cant, B.corner + 0.4), dx, dy);
    const inside = U.win(t, B.s3 + 0.3, B.s5 + 0.4, 0.5); k.walls(U.lerp(2.8, 7.56, inside));
    K.house.setDoor(U.lerp(K.house.DOORX, 21.5, env.smooth(P(t, B.entrance - 0.4, B.entrance + 0.8)) * (1 - env.smooth(P(t, to - 1.2, to)))));
    K.corners.mark('SE', P(t, B.preferred - 0.2, B.preferred + 0.3) * (1 - P(t, B.swap - 0.4, B.swap)), BRAND.orange, 0.12);
    k.glow(0.4 * U.win(t, B.s7 + 0.2, B.s8 + 0.4, 0.3) + 0.4 * U.win(t, B.s8 + 0.4, B.s9, 0.3), t < B.s8 + 0.4 ? RED : TEAL);
    // stove slides round the L to the room's south-east part; the cooking arrow follows
    const u = U.lerp(1.85, 0.82, env.smooth(P(t, B.stove - 0.2, B.pref4 + 0.8))); k.stove.set(u); k.stove.flame(inside, t); k.sink.place(2.3);
    k.arrow.atStove(P(t, B.s3 + 0.6, B.s3 + 1.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2))); k.ring.set(0.5 * inside); k.ring.glow(3, U.win(t, B.pref4 - 0.2, B.s5, 0.3));
    // kitchen door: lined up with the main door (red line), then shifts (teal line stops at the wall)
    k.door.set(U.lerp(4.5, 8.4, env.smooth(P(t, B.shifts - 0.3, B.shifts + 0.6))), 2.6);
    const sl = P(t, B.s5 + 0.4, B.door + 0.6) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.3)); const shifted = t > B.shifts + 0.3;
    K.sight.set(sl, [[21.5, 6.3, ZF + 0.1], [21.5, shifted ? SW[1] - 0.9 : SW[1] + 1.5, ZF + 0.1]], shifted ? TEAL : RED);
    // drains: long red one from the middle room; short teal one from the south-east corner
    const sk = k.toPlan(1.65, 2.3, 0); K.drains.set(P(t, B.drain - 0.2, B.long + 0.8) * (1 - P(t, B.s8 - 0.3, B.s8 + 0.3)), [[sk[0], sk[1], ZF + 0.2], [sk[0], 26.6, ZF + 0.2], [28.4, 26.6, ZF + 0.2], [28.4, 26.6, -0.1]], RED, 0.6);
    K.drains.set2(P(t, B.s8 + 0.6, B.s8 + 1.6) * f, [[4.65, 27.3, ZF + 0.2], [1.5, 27.3, ZF + 0.2], [1.5, 27.3, -0.1]], TEAL, 0.6);
    K.drains.chamber(Math.max(U.win(t, B.drain, B.s8 + 0.2, 0.3), P(t, B.s8 + 1.0, B.s8 + 1.4) * f), t < B.s8 + 0.3 ? 28.4 : 1.5, t < B.s8 + 0.3 ? 26.6 : 27.3);
    const sg = P(t, B.consultant - 0.2, B.consultant + 0.6) * f; const kind = t < B.remedies - 0.25 ? 'options' : 'remedies'; const pop = kind === 'remedies' ? P(t, B.remedies - 0.25, B.remedies + 0.4) : 1;
    K.sign.set(sg * (kind === 'options' ? 1 - P(t, B.remedies - 0.5, B.remedies - 0.25) : pop), kind, 21.6, 2.6, 0.3, 1.45); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Adjustments', from + 0.4);
    const a1 = P(t, from + 3.2, from + 3.6) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'VERY COMMON', ['No preferred corner?', ['There are options to discuss', BRAND.orange]].slice(0, t > B.s2 - 0.2 ? 2 : 1), a1, { size: 44 });
    chip(env, 'preferred corner', [SE[0] + 5, SE[1] + 5.5, ZF + 0.1], P(t, B.preferred, B.preferred + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3)), BRAND.orange, -70, 22);
    chip(env, 'road · entrance · plot shape', [21.5, 4.6, 0.6], P(t, B.road, B.road + 0.4) * (1 - P(t, B.s2 + 0.6, B.s2 + 1.0)), '#1B4373', -60, 22);
    const a2 = P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'OPTION 1', ['Only the platform changes', ['the stove moves, the cook turns', BRAND.orange]], a2, { size: 44 });
    const a3 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'OPTION 2', ['The kitchen door shifts', [t > B.shifts + 0.3 ? 'no longer in line' : 'in line with the main door', t > B.shifts + 0.3 ? TEAL : RED]], a3, { size: 44 });
    const a4 = P(t, B.s6 - 0.3, B.s6 + 0.1) * (1 - P(t, B.s7 - 0.4, B.s7)); card(env, 'OPTION 3', ['Kitchen and dining', ['swap places', BRAND.orange]], a4, { size: 44 });
    chip(env, 'dining', [dpos(t)[0], dpos(t)[1], ZF + 2.6], P(t, B.dining - 0.1, B.dining + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)), '#1B4373', -60, 22);
    const a5 = P(t, B.s7 - 0.3, B.s7 + 0.1) * (1 - P(t, B.s8 - 0.4, B.s8)); card(env, 'DON\u2019T FORCE IT', [['No window', RED], ['A long drain under the house', RED]].slice(0, t > B.drain - 0.2 ? 2 : 1), a5, { size: 44 });
    chip(env, 'no window', k.toPlan(5, 5.5, ZF + 3.2), P(t, B.window - 0.1, B.window + 0.3) * (1 - P(t, B.s8 - 0.3, B.s8)), RED, -60, 22);
    chip(env, 'a short drain', [2.2, 27.3, ZF + 0.3], P(t, B.s8 + 1.2, B.s8 + 1.6) * (1 - P(t, B.consultant + 0.4, B.consultant + 0.8)), TEAL, -60, 22); }
  return { from, to, keys, update, draw, words: ['preferred', 'corner', 'road', 'entrance', 'options', 'platform', 'stove', 'cooking', 'direction', 'door', 'shifts', 'dining', 'swap', 'force', 'window', 'drain', 'long', 'consultant', 'architect', 'engineer', 'remedies', 'breaking'] };
};
