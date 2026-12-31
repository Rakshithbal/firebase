// Y20 chapter 2 — Diagonal cracks (S2_1–S2_4). A crack runs at an angle from the window's top-right corner; "can be a sign of settling / moving";
// "not one to paint over": a roller comes up to it and gets a red ✕; "get an engineer": the orange helmet drops in front of the wall + "ENGINEER FIRST";
// "wider at one end" tag; "doors and windows stick": the door leaf tilts slightly and a red arrow pushes at it. [VERIFY: diagonal cracks and settlement — engineer]
import { W, chip, note, cross, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { corner: w('S2_1', 'corner'), angle: w('S2_1', 'angle'), s2: tl.start('S2_2'), sign: w('S2_2', 'sign'), sett: w('S2_2', 'settling'), s3: tl.start('S2_3'), paint: w('S2_3', 'paint'),
    s4: tl.start('S2_4'), eng: w('S2_4', 'engineer'), wider: w('S2_4', 'wider'), doors: w('S2_4', 'doors'), stick: w('S2_4', 'stick') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.window, { s: 52, yaw: -0.5 })), HOLD(B.corner + 0.3, K.window), HOLD(B.s3 - 0.2, Object.assign({}, K.window, { s: 60, yaw: -0.15, tx: 1240 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.window, { s: 42, yaw: -0.35, pitch: 1.12, fy: 17, fz: 6.5 })), HOLD(B.wider + 0.6, Object.assign({}, K.window, { s: 46, yaw: -0.3, pitch: 1.14, fy: 18, fz: 7 })),
    HOLD(B.doors + 0.2, K.door), HOLD(to + 0.6, Object.assign({}, K.door, { s: 54, yaw: 0.45 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const wide = 1 + 0.35 * Math.max(0, Math.sin(Math.PI * P(t, B.wider - 0.2, B.wider + 1.2)));
    C.diagonal.set(P(t, B.corner - 0.4, B.angle + 0.6), undefined, 1, wide);
    C.roller.set(P(t, B.paint - 0.7, B.paint - 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), C.at.DIAG.mid[2] - 1.2, C.at.DIAG.mid[0]);
    C.helmet.set(P(t, B.eng - 0.4, B.eng + 0.4) * (1 - P(t, B.doors - 0.8, B.doors - 0.3)), 11.2, 15.5);
    C.door.tilt(P(t, B.doors - 0.2, B.doors + 0.8)); C.stuck.set(P(t, B.doors, B.doors + 0.5));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Diagonal cracks', from + 0.4);
    chip(env, 'DIAGONAL', [C.at.DIAG.b[0] + 0.6, 19.6, C.at.DIAG.b[2] + 0.4], P(t, B.angle - 0.2, B.angle + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 30, 24);
    const a1 = P(t, B.sign - 0.5, B.sign - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a1, 'CAN BE A SIGN', [['part of the building is settling', INK], ['or moving differently', BRAND.orange, P(t, B.sett, B.sett + 0.4)]], { sub: '[confirm with your engineer]' });
    const a2 = P(t, B.paint - 0.3, B.paint + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    if (a2 > 0.01) { const p = env.scr(C.at.DIAG.mid[0], 19.2, C.at.DIAG.mid[2] - 1.2); cross(ctx, p[0], p[1], a2, RED, 3.2); note(env, a2, 'DON\u2019T', [['paint over this one', '#FFD2CA']], { kc: '#FF8A7A' }); }
    const a3 = P(t, B.eng - 0.3, B.eng + 0.1) * f;
    note(env, a3, 'GET AN ENGINEER TO LOOK', [['engineer first', BRAND.orange], ['before any repair', INK]]);
    chip(env, 'wider at one end', C.at.DIAG.a, P(t, B.wider - 0.3, B.wider + 0.1) * (1 - P(t, B.doors - 0.4, B.doors)), '#7D7770', -60, 24, -40);
    chip(env, 'sticking?', [C.at.DOOR.x1 + 1.6, 18.2, 6.2], P(t, B.doors + 0.3, B.doors + 0.6) * f, RED, 40, 26);
  }
  return { from, to, keys, update, draw, words: ['diagonal', 'corner', 'settling', 'paint', 'engineer', 'wider', 'stick'] };
};
