// Y68 chapter 4 — Switches and power (S4_1–S4_5). The hinged roof lifts away; room by room the ceiling points light up and the fans start; the
// kitchen light stays dark (red pin). A small test lamp hops along the living-wall sockets, glowing at each, except the last (red). A loose switch
// plate tilts, then sits flush. The distribution board opens; blank label tags fill in one by one. Doorbell, pump, geyser and the outdoor light come
// on in turn. A wiring-plan sheet rises by the gate with a "tested by your electrician" card; the board gets two new rows.
// [VERIFY: earthing and safety-switch testing before moving in; asking for a wiring plan — licensed electrician]
import { W, chip, note, TEAL, RED } from './_ui.js';
import { pins, scene } from './_snag.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), points: w('S4_1', 'points'), light: w('S4_1', 'light'), fan: w('S4_1', 'fan'), speed: w('S4_1', 'speed'),
    s2: tl.start('S4_2'), socket: w('S4_2', 'socket'), lamp: w('S4_2', 'lamp'), plates: w('S4_2', 'plates'), fitted: w('S4_2', 'fitted'),
    s3: tl.start('S4_3'), board: w('S4_3', 'board'), labelled: w('S4_3', 'labelled'), room: w('S4_3', 'room'),
    s4: tl.start('S4_4'), doorbell: w('S4_4', 'doorbell'), pump: w('S4_4', 'pump'), geyser: w('S4_4', 'geyser'), outdoor: w('S4_4', 'outdoor'),
    s5: tl.start('S4_5'), switching: w('S4_5', 'switching'), electrician: w('S4_5', 'electrician'), earthing: w('S4_5', 'earthing'), wiring: w('S4_5', 'wiring'), run: w('S4_5', 'run') };
  const LT = [B.light - 0.3, B.light + 0.1, B.light + 0.5, B.light + 0.9, B.light + 1.3];   // living · kitchen (stays dark) · bedroom · bath · utility
  const SK = [B.socket, B.socket + 0.55, B.socket + 1.1, B.lamp, B.lamp + 0.6];
  const keys = [HOLD(from + 0.8, cam(K.elec, { s: 18, yaw: -0.45 })), HOLD(B.fan - 0.2, cam(K.elec, { s: 21, yaw: -0.2, fy: 22 })),
    HOLD(B.s2 - 0.1, cam(K.sockets, { s: 34, yaw: -0.3, fx: 9.2, fy: 20.8 })), HOLD(B.lamp + 0.2, cam(K.sockets, { s: 40, yaw: -0.1, fx: 10.5, fy: 20.8 })),
    HOLD(B.s3 - 0.1, cam(K.db, { s: 40, yaw: -0.35 })), HOLD(B.labelled - 0.3, cam(K.db, { s: 54, yaw: -0.1, fz: 5.2 })),
    HOLD(B.s4 - 0.1, cam(K.hero, { s: 17, yaw: -0.55, fx: 18, fy: 20 })), HOLD(B.outdoor - 0.2, cam(K.front, { s: 22, yaw: -0.3, fx: 12, fy: 9, fz: 5 })),
    HOLD(B.wiring - 0.5, cam(K.gate, { s: 30, yaw: -0.15, fx: 8.5, fy: 7.5, fz: 4 })), HOLD(B.run + 0.3, cam(K.board, { s: 38, yaw: -0.35, tx: 1250 })), HOLD(to + 0.5, cam(K.board, { s: 40, yaw: -0.2, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  const lampPos = (t) => { let i = 0; while (i < 4 && t >= SK[i + 1] - 0.45) i++; return i === 0 ? 0 : i - 1 + P(t, SK[i] - 0.45, SK[i] - 0.05); };
  const ROW = [B.light + 0.6, B.lamp + 1.0];
  function update(t) {
    if (!inWin(t)) return;
    const h = 1 - P(t, from, from + 1.4); S.roof.set(Math.min(1, P(t, from, from + 1.4) + 0.001), h);
    const on = (t0) => P(t, t0, t0 + 0.3), fa = P(t, B.fan - 0.2, B.fan + 0.6), spin = (t - B.fan) * 7 * fa;
    const redK = P(t, LT[1] + 0.2, LT[1] + 0.5);
    S.elec.set({ lights: LT.map((t0, i) => (i === 1 ? (redK > 0 ? [0, 'red', redK] : [0]) : [on(t0)])), fans: t < B.s2 - 0.3 ? [spin, spin * 1.1 + 1] : undefined,
      socks: SK.map((t0, i) => [P(t, t0 + 0.2, t0 + 0.4), i === 4 ? 'red' : 'teal']), lampAt: t > B.socket - 0.6 && t < B.s3 - 0.2 ? lampPos(t) : -1, lampK: lampPos(t) % 1 < 0.05 ? 1 : 0.2, lampTone: lampPos(t) > 3.95 ? 'red' : null,
      plateTilt: P(t, B.plates - 0.2, B.plates + 0.3) * (1 - P(t, B.fitted, B.fitted + 0.4)),
      dbOpen: P(t, B.board - 0.5, B.board + 0.3), dbN: P(t, B.labelled - 0.3, B.room + 0.6) * 6,
      bell: P(t, B.doorbell, B.doorbell + 0.3), pump: P(t, B.pump, B.pump + 0.3), geyser: P(t, B.geyser, B.geyser + 0.3), out: P(t, B.outdoor, B.outdoor + 0.3) });
    S.water.set({ fill: 1, pump: P(t, B.pump, B.pump + 0.3), geyser: P(t, B.geyser, B.geyser + 0.3) });
    S.wiring.set(P(t, B.wiring - 0.4, B.wiring + 0.4), P(t, B.wiring - 0.1, B.wiring + 0.6));
    S.wall.set(1, 0.35, 1, 0.4, 1, 0.3, 1, 0.3); S.fl.set(null, [], 1, 0, 0);
    const n = 9 + ROW.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
    pins(env, n); scene(env, n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Switches and power', from + 0.4);
    note(env, P(t, B.s1 + 0.2, B.s1 + 0.6) * (1 - P(t, B.s2 - 0.3, B.s2)), 'EVERY POINT', [['switch on every light', INK], ['every fan, at each speed', TEAL, P(t, B.fan - 0.4, B.fan)]], { w: 580 });
    chip(env, 'not working', S.elec.lights[1], P(t, LT[1] + 0.4, LT[1] + 0.7) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, 70, 22);
    note(env, P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EVERY SOCKET', [['test with a charger or small lamp', INK], ['switch plates straight and firm', TEAL, P(t, B.plates - 0.4, B.plates)]], { w: 640 });
    chip(env, 'dead socket', S.elec.sockets[4], P(t, SK[4] + 0.3, SK[4] + 0.6) * (1 - P(t, B.plates - 0.3, B.plates)), RED, 50, 22);
    chip(env, 'loose plate', S.elec.plate, P(t, B.plates, B.plates + 0.3) * (1 - P(t, B.fitted, B.fitted + 0.3)), RED, 50, 22);
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE DISTRIBUTION BOARD', [['each circuit labelled', TEAL, P(t, B.labelled - 0.4, B.labelled)], ['which switch controls which room', INK, P(t, B.room - 0.5, B.room - 0.1)]], { w: 660 });
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'AND CHECK', [['doorbell · water pump', INK], ['geyser · outdoor lights', INK, P(t, B.geyser - 0.4, B.geyser)]], { w: 560 });
    chip(env, 'pump', S.water.pump, P(t, B.pump, B.pump + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 40, 22);
    chip(env, 'geyser', S.water.geyser, P(t, B.geyser, B.geyser + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 30, 22);
    chip(env, 'doorbell', S.elec.bell, P(t, B.doorbell, B.doorbell + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 40, 22);
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * f, 'YOUR CHECKS: ON AND OFF', [['earthing + safety switches:', INK, P(t, B.earthing - 0.5, B.earthing - 0.1)], ['tested by your electrician', TEAL, P(t, B.earthing - 0.5, B.earthing - 0.1)]], { w: 620, sub: P(t, B.wiring - 0.3, B.wiring) > 0 ? 'and ask for a wiring plan' : '' });
    chip(env, 'wiring plan', S.wiring.top, P(t, B.wiring + 0.3, B.wiring + 0.6) * (1 - P(t, B.run + 0.2, B.run + 0.5)), TEAL, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['light', 'fan', 'speed', 'socket', 'lamp', 'plates', 'board', 'labelled', 'doorbell', 'pump', 'geyser', 'outdoor', 'electrician', 'earthing', 'wiring'] };
};
