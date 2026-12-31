// Y32 chapter 3 — Leaks (S3_1–S3_4). The pipe joint in the wall chase below the bathroom drips; an irregular red patch spreads on the wall
// below, a little away from the joint, with a dashed droplet path; "under a window" — rain arrows hit the window corner and a small patch grows
// under it; "ceiling under the terrace" chip. S3_2: rain; the bathroom upstairs. S3_3: the overhead tank with an orange level marker; the taps
// tick teal "closed"; the water level creeps down from the marker ("still moves") — the orange idea; S3_4 "ask a plumber to trace it".
// [VERIFY: signs that point to a leak; the closed-taps tank / meter check — engineer / plumber]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { uneven: w('S3_1', 'uneven'), source: w('S3_1', 'source'), bath: w('S3_1', 'bathroom'), pipe: w('S3_1', 'pipe'), window: w('S3_1', 'window'), ceiling: w('S3_1', 'ceiling'), terrace: w('S3_1', 'terrace'),
    s2: tl.start('S3_2'), rain: w('S3_2', 'rain'), upstairs: w('S3_2', 'upstairs'), s3: tl.start('S3_3'), close: w('S3_3', 'close'), tap: w('S3_3', 'tap'), tank: w('S3_3', 'tank'), meter: w('S3_3', 'meter'), moves: w('S3_3', 'moves'),
    s4: tl.start('S3_4'), escaping: w('S3_4', 'escaping'), plumber: w('S3_4', 'plumber') };
  const keys = [HOLD(from + 0.6, cam(K.leak, { s: 38, yaw: 0.05 })), HOLD(B.pipe - 0.2, cam(K.leak, { s: 44, fz: 6.2, yaw: 0.18 })), HOLD(B.window - 0.2, cam(K.wallL, { s: 44, fx: 11.4, fz: 6.0, pitch: 1.42 })),
    HOLD(B.ceiling - 0.1, cam(K.section, { s: 24, yaw: 0.1, fz: 10 })), HOLD(B.s2 + 0.2, cam(K.upstairs, { s: 26, fz: 11 })),
    HOLD(B.s3 + 0.3, cam(K.upstairs, { s: 26, fz: 17, fx: 19, yaw: 0.1 })), HOLD(B.tank - 0.2, cam(K.tank, { s: 36, yaw: 0.35 })), HOLD(B.s4 + 0.2, cam(K.tank, { s: 26, fz: 16, yaw: 0.2 })), HOLD(to + 0.4, cam(K.tank, { s: 25, fz: 16, yaw: 0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    C.wall.set({ leak: 0.2 + 0.8 * U.easeOut(P(t, B.uneven - 0.4, B.uneven + 1.2)), leakTone: 'red', win: P(t, B.window, B.window + 1.0), winTone: 'red' });
    C.pipe.set(P(t, B.pipe - 0.3, B.pipe + 0.2), t, P(t, B.pipe, B.pipe + 1.4), 'red');
    C.arrows.rain.forEach((a, i) => a.set(...C.arrows.rainAB[i], P(t, B.window - 0.3 + i * 0.12, B.window + 0.5 + i * 0.12) * (1 - P(t, B.s2 + 1.5, B.s2 + 2)), '#7FB8F0'));
    env.rain(P(t, B.rain - 0.4, B.rain + 0.4) * (1 - P(t, B.s3 - 0.6, B.s3)) * 0.7);
    const drop = P(t, B.meter, B.moves + 1.5) * 0.12 + P(t, B.escaping - 0.2, B.escaping + 1.5) * 0.1;
    C.tank.set(1, 0.78 - drop, P(t, B.tank - 0.3, B.tank + 0.2) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 3, 'Leaks', from + 0.4);
    note(env, P(t, B.uneven - 0.4, B.uneven) * (1 - P(t, B.s2 - 0.3, B.s2)), 'A LEAK PATCH', [['uneven, near a source', RED], ['bathroom · pipe · window · terrace', INK, P(t, B.bath - 0.4, B.bath)]]);
    chip(env, 'pipe joint', C.pipe.joint, P(t, B.pipe - 0.1, B.pipe + 0.3) * (1 - P(t, B.window - 0.4, B.window - 0.1)), RED, 40, 24, 70);
    chip(env, 'under a window', C.wall.winPatchAt, P(t, B.window + 0.2, B.window + 0.5) * (1 - P(t, B.ceiling - 0.4, B.ceiling - 0.1)), RED, -50, 24);
    chip(env, 'ceiling under the terrace', [10, 20, C.at.CL - 0.2], P(t, B.terrace - 0.2, B.terrace + 0.2) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.1)), '#4A5F7A', 20, 24);
    note(env, P(t, B.rain - 0.4, B.rain) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IT MAY GROW', [['after rain', INK], ['or after the bathroom upstairs is used', INK, P(t, B.upstairs - 0.4, B.upstairs)]]);
    const a3 = P(t, B.close - 0.4, B.close) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'A SIMPLE CHECK FOR PIPES', [['close every tap', TEAL], ['does the tank level still move?', BRAND.orange, P(t, B.tank - 0.4, B.tank)]]);
    const tk = P(t, B.tap - 0.1, B.tap + 0.4) * f;
    chip(env, '\u2713 every tap closed', C.taps.at[0], tk * (1 - P(t, B.tank - 0.4, B.tank - 0.1)), TEAL, 40, 22);
    chip(env, 'level still moves', C.tank.mark, P(t, B.moves - 0.2, B.moves + 0.2) * f, BRAND.orange, 50, 24, -40);
    note(env, P(t, B.escaping - 0.4, B.escaping) * f, 'IF IT DOES', [['water is escaping somewhere', RED], ['ask a plumber to trace it', TEAL, P(t, B.plumber - 0.4, B.plumber)]]);
  }
  return { from, to, keys, update, draw, words: ['uneven', 'source', 'bathroom', 'pipe', 'window', 'terrace', 'rain', 'upstairs', 'close', 'tap', 'tank', 'meter', 'moves', 'escaping', 'plumber'] };
};
