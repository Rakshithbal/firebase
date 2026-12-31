// Y47 chapter 2 — Simple remedies (S2_1–S2_7). Clutter boxes lift off the entrance and the north-east corner and stack into the storage cupboard;
// that corner glows orange ("north-east part"), the entrance turns teal ("safer"); the curtain slides open and a light shaft crosses the floor,
// the dusty glass clears, a floor lamp lights the dark corner; the kitchen tap drips (red ring) until a teal ring tightens it; the damp stain in
// the bath darkens ("worse") and fades; a paint roller rolls a soft new colour along the bedroom's south wall (no colour names, no charts).
import { card, chip, wordOf, SOFT, TEAL, RED, before } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams, k = K.kitchen;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { little: w('S2_1', 'little'), s2: tl.start('S2_2'), clutter: w('S2_2', 'clutter'), entrance: w('S2_2', 'entrance'), corners: w('S2_2', 'corners'), traditions: w('S2_2', 'traditions'),
    ne: w('S2_2', 'northeast'), s3: tl.start('S2_3'), safer: w('S2_3', 'safer'), clean: w('S2_3', 'clean'), s4: tl.start('S2_4'), light: w('S2_4', 'light'), curtains: w('S2_4', 'curtains'),
    windows: w('S2_4', 'windows'), lamp: w('S2_4', 'lamp'), corner: w('S2_4', 'corner'), dark: w('S2_4', 'dark'), s5: tl.start('S2_5'), leaks: w('S2_5', 'leaks'), dripping: w('S2_5', 'dripping'),
    tap: w('S2_5', 'tap'), damp: w('S2_5', 'damp'), problem: w('S2_5', 'problem'), worse: w('S2_5', 'worse'), time: w('S2_5', 'time'), s6: tl.start('S2_6'), colours: w('S2_6', 'colours'),
    repainting: w('S2_6', 'repainting'), undo: w('S2_6', 'undo'), s7: tl.start('S2_7'), home: w('S2_7', 'home'), online: w('S2_7', 'online') };
  const ENT = Object.assign({}, C.entrance, { s: 42, yaw: -0.46, fx: 9.0, fy: 12.0 }), WIN = Object.assign({}, C.window, { s: 48, yaw: -0.85, pitch: 0.8, fx: 7.0, fy: 12.5, fz: 3 });
  const LIV = Object.assign({}, C.house, { s: 36, yaw: -0.7, pitch: 0.82, fx: 10, fy: 16, fz: 2.5 }), KIT = Object.assign({}, C.kitchen, { s: 52, yaw: -0.75, pitch: 0.7, fx: 5.2, fy: 27.6, fz: 4 });
  const BATH = Object.assign({}, C.bath, { s: 62, yaw: -0.95, pitch: 0.72, fx: 23.4, fy: 17.8, fz: 1.2 }), PNT = Object.assign({}, C.bedroom, { s: 50, yaw: -0.3, pitch: 0.72, fx: 19.5, fy: 33.5, fz: 1.5 });
  const keys = [HOLD(from + 1.0, Object.assign({}, ENT, { yaw: -0.36, s: 40 })), HOLD(B.s2 + 0.2, ENT), HOLD(B.s3 - 0.2, Object.assign({}, ENT, { yaw: -0.58, s: 44 })),
    HOLD(B.s4 + 0.9, WIN), HOLD(B.windows + 0.3, Object.assign({}, WIN, { yaw: -0.78 })), HOLD(B.lamp + 0.6, LIV), HOLD(B.s5 - 0.2, Object.assign({}, LIV, { yaw: -0.6 })),
    HOLD(B.s5 + 0.9, KIT), HOLD(B.problem + 0.6, Object.assign({}, KIT, { yaw: -0.68 })), HOLD(B.worse - 0.2, BATH), HOLD(B.s6 - 0.1, Object.assign({}, BATH, { yaw: -0.85 })),
    HOLD(B.s6 + 1.1, PNT), HOLD(to + 0.4, Object.assign({}, PNT, { yaw: -0.42, s: 48 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; before(K); K.compass.set(1 - P(t, from, from + 1.2));
    K.clutter.set(P(t, B.clutter - 0.2, B.corners + 0.9));
    K.roomsApi.floor('ne', U.win(t, B.ne - 0.4, B.s4, 0.4), BRAND.orange, 0.6); K.roomsApi.floor('entrance', U.win(t, B.safer - 0.4, B.s4, 0.4), TEAL, 0.35);
    K.curtain.set(env.smooth(P(t, B.curtains - 0.3, B.curtains + 0.9))); const sh = P(t, B.curtains, B.curtains + 1.0); K.light.living(sh * (1 - 0.4 * P(t, B.s5, B.s5 + 1)), '#FFE6BC');
    K.panels.dust(0.6 * (1 - P(t, B.windows - 0.2, B.windows + 0.6)));
    K.lamp.set(P(t, B.lamp - 0.1, B.lamp + 0.4), 1);
    // tap: drips (red ring) → teal ring tightens it, the drip stops
    const tp = k.toPlan(k.sink.lx - 0.62, k.sink.ly, k.CT + 0.88); const fixT = B.problem + 0.4;
    k.sink.drip(t > B.s5 - 0.2 && t < fixT + 0.2 ? ((t - B.s5) % 0.9) / 0.8 : -1);
    const redA = U.win(t, B.dripping - 0.2, fixT, 0.25), tealA = P(t, fixT - 0.1, fixT + 0.2) * (1 - P(t, B.worse - 0.4, B.worse));
    if (redA > 0.01) K.halo.set(0, redA, tp[0], tp[1], tp[2], 0.75 + 0.08 * Math.sin(t * 9), RED, true); else if (tealA > 0.01) K.halo.set(0, tealA, tp[0], tp[1], tp[2], U.lerp(1.3, 0.55, env.smooth(P(t, fixT, fixT + 0.5))), TEAL, true);
    // damp stain: present, darker on "worse", fades on "time"
    K.paint.stain(U.win(t, B.s5 + 1.5, B.s6 + 0.3, 0.3) * (0.7 + 0.3 * P(t, B.worse - 0.3, B.worse + 0.2)) * (1 - 0.85 * P(t, B.time - 0.1, B.time + 0.8)));
    // paint roller along the bedroom's south wall
    K.paint.set(env.smooth(P(t, B.repainting - 0.4, B.undo + 0.2)), P(t, B.colours - 0.3, B.colours + 0.3) * (1 - P(t, B.s7 + 0.5, B.s7 + 1.2))); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Simple remedies', from + 0.4);
    const a1 = P(t, from + 3.0, from + 3.4) * (1 - P(t, B.s2 - 0.3, B.s2)); card(env, 'SIMPLE REMEDIES', ['Often cost very little'], a1);
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, t < B.traditions - 0.2 ? 'CLEAR THE CLUTTER' : 'MANY TRADITIONS VALUE', t < B.traditions - 0.2 ? ['Near the entrance', 'and in the corners'] : ['A clean, open', ['north-east part', BRAND.orange]], a2, { size: 44 });
    chip(env, 'north-east', [5.9, 8.6, K.ZF + 0.3], P(t, B.ne - 0.1, B.ne + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), BRAND.orange, -64, 24);
    const a3 = P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'PRACTICALLY', ['A clear entrance', ['safer, easier to clean', TEAL]], a3, { size: 44 });
    const a4 = P(t, B.s4 - 0.3, B.s4 + 0.1) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'BRING IN LIGHT', ['Open the curtains', t > B.lamp - 0.3 ? ['a lamp for the dark corner', BRAND.orange] : 'clean the windows'], a4, { size: 44 });
    chip(env, 'lamp', [K.lamp.pos[0], K.lamp.pos[1], K.lamp.pos[2] + 0.8], P(t, B.lamp, B.lamp + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5)), BRAND.orange, -56, 24);
    const a5 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'FIX THE LEAKS', [t < B.problem + 0.3 ? ['A dripping tap', RED] : ['Tap fixed', TEAL], ['A damp wall gets worse with time', t < B.time ? INK : TEAL]], a5, { size: 42 });
    const tp = k.toPlan(k.sink.lx - 0.62, k.sink.ly, k.CT + 1.1); chip(env, 'dripping tap', tp, P(t, B.dripping - 0.1, B.dripping + 0.3) * (1 - P(t, B.problem + 0.2, B.problem + 0.5)), RED, -64, 22);
    chip(env, 'damp wall', [21.6, 16.8, K.ZF + 2.4], P(t, B.worse - 0.3, B.worse + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)), RED, -60, 22);
    const a6 = P(t, B.s6 - 0.3, B.s6 + 0.1) * (1 - P(t, B.s7 - 0.4, B.s7)); card(env, 'SOME CONSULTANTS SUGGEST', ['Wall colours', ['easy to do, easy to undo', BRAND.orange]], a6, { size: 44 });
    const a7 = P(t, B.s7 - 0.3, B.s7 + 0.1) * f; card(env, 'ASK FOR YOUR HOME', [['What\u2019s suggested for your house', TEAL], 'not a list found online'], a7, { size: 42 }); }
  return { from, to, keys, update, draw, words: ['simplest', 'little', 'clutter', 'entrance', 'corners', 'northeast', 'safer', 'clean', 'light', 'curtains', 'windows', 'lamp', 'dark', 'leaks', 'dripping', 'tap', 'damp', 'worse', 'colours', 'repainting', 'undo', 'online'] };
};
