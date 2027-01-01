// Y61 chapter 5 — What to check before you pay (S5_1–S5_4). A tile carton with blank panels (floor / wall · shade · batch) rises; three more line up beside it
// and their batch boxes tick teal (S5_1); two tiles press face to face: light leaks through a gap (red), then a flat pair (teal); an edge chip flags red (S5_2);
// a small stack of spare tiles sets aside, then the camera goes to the living room: a coin taps the floor and one tile pulses orange (S5_3); closing line (S5_4).
// [VERIFY: what boxes usually show; face-to-face check; extra as the tiler suggests; hollow sound meaning — supplier / tiler / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), Bx = C.boxes, Pa = C.pair, Pr = C.props;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { read: w('S5_1', 'read'), floors: w('S5_1', 'floors'), batch: w('S5_1', 'batch'), buy: w('S5_1', 'buy'), same: w('S5_1', 'same'), s2: tl.start('S5_2'), face: w('S5_2', 'face'), gap: w('S5_2', 'gap'), flat: w('S5_2', 'flat'), chips: w('S5_2', 'chips'),
    s3: tl.start('S5_3'), extra: w('S5_3', 'extra'), tap: w('S5_3', 'tap'), hollow: w('S5_3', 'hollow'), contr: w('S5_3', 'contractor'), s4: tl.start('S5_4'), name: w('S5_4', 'name'), body: w('S5_4', 'body'), room: w('S5_4', 'room') };
  const lc = Object.assign({}, C.zones.at('living'));
  const keys = [HOLD(from + 0.6, cam(K.box, { s: 112, yaw: -0.2, fz: 0.6 })), HOLD(B.buy - 0.2, cam(K.box, { s: 44, yaw: -0.15, fx: 12.5, pitch: 1.1 })),
    HOLD(B.s2 + 0.2, cam(K.pair, {})), HOLD(B.chips - 0.3, cam(K.pair, { s: 110, yaw: -0.55, fz: 2.6 })), HOLD(B.s3 + 0.1, cam(K.pair, { s: 44, yaw: -0.4, fx: 25, fy: 8 })),
    HOLD(B.tap - 0.6, cam(K.zone, { fx: 17.2, fy: 21.5, fz: 0.5, s: 56, yaw: -0.2, pitch: 1.0 })), HOLD(B.s4 + 0.1, cam(K.wide, { s: 17, yaw: -0.35 })), HOLD(to + 0.4, cam(K.wide, { s: 17.5, yaw: -0.28 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const boxOut = 1 - P(t, B.s2 - 0.4, B.s2);
    const line = P(t, B.buy - 0.4, B.buy + 0.6);
    Bx[0].set({ show: P(t, from + 0.2, from + 1.0) * boxOut, hi: P(t, B.floors - 0.2, B.floors + 0.2) * (1 - P(t, B.buy - 0.4, B.buy)), dx: 3.8 * U.easeInOut(line), tick: P(t, B.same - 0.1, B.same + 0.3) });
    [1, 2, 3].forEach((i) => Bx[i].set({ show: P(t, B.buy - 0.5 + i * 0.15, B.buy + 0.2 + i * 0.15) * boxOut, tick: P(t, B.same + i * 0.2, B.same + 0.4 + i * 0.2) }));
    const tealT = B.flat + 0.9;
    Pa.set({ show: P(t, B.s2 - 0.2, B.s2 + 0.5) * (1 - P(t, B.s4 - 0.4, B.s4)), close: P(t, B.face - 0.3, B.face + 0.6), gap: t < tealT ? P(t, B.gap - 0.2, B.gap + 0.3) : 1 - P(t, tealT, tealT + 0.5), teal: t > tealT,
      edge: P(t, B.chips - 0.2, B.chips + 0.2), spare: P(t, B.extra - 0.3, B.extra + 0.5) * (1 - P(t, B.s4 - 0.4, B.s4)) });
    Pr.coin(P(t, B.tap - 0.3, B.tap + 1.6) * (t < B.s4 ? 1 : 0), P(t, B.hollow - 0.2, B.hollow + 0.2) * (1 - P(t, B.s4, B.s4 + 0.5)) * (0.75 + 0.25 * Math.sin(t * 9)));
    C.zones.set({ living: P(t, B.tap - 0.4, B.tap) * (1 - P(t, B.s4, B.s4 + 0.5)) * 0.6 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'What to check before you pay', from + 0.4);
    note(env, P(t, B.read - 0.3, B.read) * (1 - P(t, B.buy - 0.3, B.buy)), 'READ THE BOX', [['floor or wall · shade · batch', INK]], { w: 620 });
    note(env, P(t, B.buy - 0.2, B.buy + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ONE ROOM', [['all boxes from the same batch', TEAL]], { w: 640 });
    chip(env, 'hold two face to face', Pa.at, P(t, B.face - 0.1, B.face + 0.3) * (1 - P(t, B.gap - 0.3, B.gap)), '#2F5F92', 40, 24);
    chip(env, 'a big gap · may not be flat', Pa.at, P(t, B.gap + 0.1, B.gap + 0.4) * (1 - P(t, B.flat + 0.6, B.flat + 0.9)), RED, 40, 24);
    chip(env, 'flat pair · no gap', Pa.at, P(t, B.flat + 0.9, B.flat + 1.3) * (1 - P(t, B.chips - 0.3, B.chips)), TEAL, 40, 24);
    chip(env, 'check edges + corners for chips', Pa.edgeAt, P(t, B.chips - 0.1, B.chips + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 40, 24, 80);
    chip(env, 'a little extra · as your tiler suggests', Pa.spareAt, P(t, B.extra, B.extra + 0.4) * (1 - P(t, B.tap - 0.8, B.tap - 0.5)), '#2F5F92', 50, 24, -120);
    chip(env, 'tap the floor after fixing', Pr.coinAt, P(t, B.tap, B.tap + 0.3) * (1 - P(t, B.hollow - 0.3, B.hollow)), '#2F5F92', 70, 24);
    chip(env, 'hollow sound? a gap underneath', Pr.coinAt, P(t, B.hollow, B.hollow + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 70, 24);
    note(env, P(t, B.contr - 0.4, B.contr) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)), 'SHOW IT EARLY', [['to your contractor', TEAL]], { w: 560 });
    note(env, P(t, B.name - 0.4, B.name) * f, 'NOT THE NAME · YOU\'RE PAYING FOR', [['a body, a finish and a use', INK, P(t, B.body - 0.3, B.body)], ['that suit the room', BRAND.orange, P(t, B.room - 0.4, B.room)]], { w: 700 });
  }
  return { from, to, keys, update, draw, words: ['box', 'floors', 'shade', 'batch', 'same', 'face', 'gap', 'flat', 'chips', 'extra', 'tiler', 'tap', 'hollow', 'contractor', 'name', 'body', 'finish', 'use', 'room'] };
};
