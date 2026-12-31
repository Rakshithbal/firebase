// Y47 chapter 4 — What not to do (S4_1–S4_7). The bedroom wall section rises to full height; a hammer and a cutter approach and the red sign
// "Don't break this wall" snaps up; x-ray: the column and beam inside glow orange as the load path with arrows down; all walls glow alike
// ("can't tell which ones"); a dashed new-window outline flashes red; the WC slides across the bath floor dragging its pipe, red drips appear,
// then it slides back (teal); floating cards: a red "expensive fix" tag, "Must break now!", then two teal cards "Second opinion" and "Ask your engineer".
import { card, chip, wordOf, SOFT, TEAL, RED, after } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s2: tl.start('S4_2'), brk: w('S4_2', 'break'), cut: w('S4_2', 'cut'), engineer: w('S4_2', 'engineer'), carry: w('S4_2', 'carry'), load: w('S4_2', 'load'), tell: w('S4_2', 'tell'), looking: w('S4_2', 'looking'),
    s3: tl.start('S4_3'), beam: w('S4_3', 'beam'), column: w('S4_3', 'column'), door: w('S4_3', 'door'), window: w('S4_3', 'window'), hurry: w('S4_3', 'hurry'),
    s4: tl.start('S4_4'), toilet: w('S4_4', 'toilet'), drain: w('S4_4', 'drain'), slope: w('S4_4', 'slope'), pipes: w('S4_4', 'pipes'), first: w('S4_4', 'first'), rushed: w('S4_4', 'rushed'), leaks: w('S4_4', 'leaks'), smells: w('S4_4', 'smells'),
    s5: tl.start('S4_5'), fear: w('S4_5', 'fear'), expensive: w('S4_5', 'expensive'), product: w('S4_5', 'product'), luck: w('S4_5', 'luck'), s6: tl.start('S4_6'), guarantee: w('S4_6', 'guarantee'),
    s7: tl.start('S4_7'), must: w('S4_7', 'must'), pause: w('S4_7', 'pause'), second: w('S4_7', 'second'), consultant: w('S4_7', 'consultant'), eng2: w('S4_7', 'engineer') };
  const ST = Object.assign({}, C.struct, { s: 58, yaw: -0.36, pitch: 0.64, fx: 18.0, fy: 21.0, fz: 4.2 }), BATH = Object.assign({}, C.bath, { s: 56, yaw: -0.25, pitch: 0.8, fx: 23.6, fy: 19.4, fz: 1.4 });
  const CARDS = Object.assign({}, C.house, { s: 38, yaw: -0.42, pitch: 0.72, fx: 14.5, fy: 13.0, fz: 10, tx: 1200, ty: 600 });
  const keys = [HOLD(from + 0.9, Object.assign({}, ST, { s: 46, yaw: -0.46 })), HOLD(B.s2 + 0.3, ST), HOLD(B.carry - 0.3, Object.assign({}, ST, { yaw: -0.26 })),
    HOLD(B.carry + 0.9, Object.assign({}, ST, { s: 62, yaw: -0.22, fx: 18.6, fz: 4.6 })), HOLD(B.tell - 0.2, Object.assign({}, ST, { s: 62, yaw: -0.3, fx: 18.6, fz: 4.6 })),
    HOLD(B.tell + 1.0, Object.assign({}, C.house, { s: 20, yaw: -0.4, fx: 16, tx: 1180 })), HOLD(B.s3 - 0.1, Object.assign({}, C.house, { s: 20.5, yaw: -0.48, fx: 16, tx: 1180 })),
    HOLD(B.s3 + 1.0, Object.assign({}, ST, { s: 56, yaw: -0.3 })), HOLD(B.s4 - 0.2, Object.assign({}, ST, { s: 57, yaw: -0.38 })),
    HOLD(B.s4 + 0.9, BATH), HOLD(B.s5 - 0.2, Object.assign({}, BATH, { yaw: -0.15 })), HOLD(B.s5 + 1.0, CARDS), HOLD(to + 0.4, Object.assign({}, CARDS, { yaw: -0.52, s: 39 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; after(K, 3); K.compass.set(0); const f = 1 - P(t, to - 0.6, to);
    // the structure wall: rises, threatened by tools, then x-ray (load path)
    const up = P(t, from + 0.6, B.brk) * (1 - P(t, B.s4 - 0.6, B.s4 + 0.4)); const xr = U.win(t, B.carry - 0.3, B.s4 - 0.3, 0.4);
    K.struct.set(up, xr); K.struct.glow(0.8 * U.win(t, B.brk - 0.2, B.engineer + 0.2, 0.3), RED);
    const ta = P(t, B.brk - 0.5, B.brk) * (1 - P(t, B.engineer, B.engineer + 0.5)); const tu = env.smooth(P(t, B.brk - 0.5, B.cut + 0.3));
    K.tools.hammer(ta, U.lerp(15.8, 16.9, tu), U.lerp(16.5, 21.6, tu), K.ZF + U.lerp(7.0, 3.4, tu), 0.3, U.lerp(-0.3, -1.1, tu) + 0.1 * Math.sin(t * 4), 1);
    const ca = P(t, B.cut - 0.4, B.cut) * (1 - P(t, B.engineer, B.engineer + 0.5)); const cu = env.smooth(P(t, B.cut - 0.4, B.cut + 0.5));
    K.tools.cutter(ca, U.lerp(21.5, 19.6, cu), U.lerp(17.5, 21.9, cu), K.ZF + U.lerp(6.0, 4.8, cu), 0.2, 1);
    K.sign.set(0, P(t, B.engineer - 0.3, B.engineer + 0.3) * (1 - P(t, B.carry - 0.3, B.carry + 0.2)), 'dontbreak', 17.2, 17.6, 0.36, 1.0);
    // load arrows down the column (x-ray)
    K.loadArrows.hide(); if (xr > 0.3 && up > 0.6) [0, 1, 2].forEach((i) => { const ph = ((t * 0.6 + i / 3) % 1); const zt = K.ZF + 7.0 - 5.5 * ph; K.loadArrows.put(i, [20.6, 22.7, zt + 1.3], [20.6, 22.7, zt], BRAND.orange, xr * Math.sin(Math.PI * ph), 0.12); });
    K.rooms.glow(0.8 * U.win(t, B.tell - 0.3, B.s3 + 0.2, 0.3), BRAND.orange);
    K.struct.window(U.win(t, B.window - 0.3, B.s4 - 0.4, 0.25) * (0.75 + 0.25 * Math.sin(t * 10)), RED);
    // the WC slides across the bath, dragging the pipe; drips; slides back (teal)
    const out = env.smooth(P(t, B.toilet - 0.2, B.drain + 0.6)) * (1 - env.smooth(P(t, B.leaks, B.smells + 0.4))); const h = K.wc.home;
    K.wc.place(U.lerp(h[0], 23.4, out), U.lerp(h[1], 17.2, out), 0); const back = P(t, B.leaks + 0.2, B.smells + 0.4) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3));
    K.wc.pipe(1, out > 0.05 ? RED : (back > 0.05 ? TEAL : '#9AA7B6'), out > 0.05 ? 0.55 : 0.5 * back); K.wc.glow(out > 0.05 ? 0.6 * out : back, out > 0.05 ? RED : TEAL);
    K.wc.drips(U.win(t, B.pipes - 0.3, B.leaks + 0.3, 0.3), t);
    // floating cards
    const cz = K.ZF + 8.5;
    K.card.set(0, P(t, B.expensive - 0.3, B.expensive + 0.3) * (1 - P(t, B.pause - 0.3, B.pause + 0.3)), 'price', 9.4, 14.5, cz, 0.42, 1.6, t);
    K.card.set(1, P(t, B.must - 0.3, B.must + 0.3) * (1 - P(t, B.pause - 0.3, B.pause + 0.3)), 'mustbreak', 19.8, 11.0, cz + 1.4, 0.42, 1.6, t);
    K.card.set(2, P(t, B.second - 0.3, B.second + 0.3) * f, 'second', 9.4, 14.5, cz, 0.42, 1.65, t);
    K.card.set(3, P(t, B.eng2 - 0.3, B.eng2 + 0.3) * f, 'engineer', 19.8, 11.0, cz + 1.4, 0.42, 1.65, t); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'What not to do', from + 0.4);
    const a1 = P(t, B.carry - 0.3, B.carry + 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'SOME WALLS CARRY LOAD', [['You can\u2019t tell just by looking', BRAND.orange]], a1, { size: 44 });
    chip(env, 'load path', [20.6, 22.7, K.ZF + 7.9], P(t, B.load - 0.1, B.load + 0.3) * (1 - P(t, B.tell, B.tell + 0.3)), BRAND.orange, -56, 22);
    const a2 = P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'NEVER', [['Cut a beam or a column', RED], 'rush a new door or window'], a2, { size: 44 });
    chip(env, 'beam', [17.2, 23.2, K.ZF + 7.7], P(t, B.beam - 0.1, B.beam + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), RED, -50, 22);
    chip(env, 'column', [20.6, 22.7, K.ZF + 5.2], P(t, B.column - 0.1, B.column + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), RED, -50, 22);
    const a3 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'DON\u2019T MOVE A TOILET OR DRAIN', ['without planning', ['the slope and the pipes', TEAL]], a3, { size: 44 });
    chip(env, 'leaks and smells', [23.6, 21.5, K.ZF + 0.4], P(t, B.rushed - 0.2, B.rushed + 0.2) * (1 - P(t, B.smells + 0.2, B.smells + 0.6)), RED, -64, 22);
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.2) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'BE CAREFUL WITH', [['Fear used to sell a fix', RED], ['promises of health, wealth or luck', RED]], a4, { size: 42 });
    const a5 = P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7)); card(env, 'REMEMBER', ['Tradition is guidance', ['not a guarantee', BRAND.orange]], a5, { size: 46 });
    const a6 = P(t, B.pause - 0.3, B.pause + 0.1) * f; card(env, 'TOLD TO BREAK SOMETHING URGENTLY?', [['Pause', TEAL], 'second opinion · your engineer'], a6, { size: 44 }); }
  return { from, to, keys, update, draw, words: ['break', 'cut', 'wall', 'engineer', 'load', 'looking', 'beam', 'column', 'door', 'window', 'hurry', 'toilet', 'drain', 'slope', 'pipes', 'leaks', 'smells', 'fear', 'expensive', 'product', 'health', 'wealth', 'luck', 'guidance', 'guarantee', 'must', 'urgently', 'pause', 'second', 'opinion'] };
};
