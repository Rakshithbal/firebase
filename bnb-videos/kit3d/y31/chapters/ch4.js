// Y31 chapter 4 — Light and air (S4_1–S4_8). A soft morning light shaft swings through the east window across the counter; steam rises from a pot
// and is pulled out through the exhaust (teal duct to the outside wall) — red beat: a duct into an inner shaft with smoke pooling; a second window opens
// in the south wall and air arrows cross the room; dusk: a single ceiling light leaves a dark shadow on the counter (red), a light bar above the
// platform clears it (teal); a socket block glows.
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams, ZF = env.K.ZF;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { morning: w('S4_1', 'morning'), s2: tl.start('S4_2'), gentle: w('S4_2', 'gentle'), dry: w('S4_2', 'dry'), s3: tl.start('S4_3'), window: w('S4_3', 'window'), beside: w('S4_3', 'beside'),
    daylight: w('S4_3', 'daylight'), s4: tl.start('S4_4'), exhaust: w('S4_4', 'exhaust'), duct: w('S4_4', 'duct'), straight: w('S4_4', 'straight'), shaft: w('S4_4', 'shaft'), inside: w('S4_4', 'inside'),
    s5: tl.start('S4_5'), second: w('S4_5', 'second'), flows: w('S4_5', 'flows'), s6: tl.start('S4_6'), single: w('S4_6', 'single'), ceiling: w('S4_6', 'ceiling'), shadow: w('S4_6', 'shadow'),
    s7: tl.start('S4_7'), platform: w('S4_7', 'platform'), fixes: w('S4_7', 'fixes'), s8: tl.start('S4_8'), electrician: w('S4_8', 'electrician'), sockets: w('S4_8', 'sockets') };
  const WIN = Object.assign({}, C.window), KV = Object.assign({}, C.kitchen), CNT = Object.assign({}, C.counter);
  const keys = [HOLD(from + 1.0, Object.assign({}, WIN, { yaw: -1.1 })), HOLD(B.s3 - 0.2, Object.assign({}, WIN, { yaw: -0.98, s: 60 })),
    HOLD(B.s4 + 0.6, Object.assign({}, KV, { s: 54, yaw: -0.78, pitch: 0.72, fx: 5.0, fy: 31.6, fz: 5.2 })), HOLD(B.s5 - 0.2, Object.assign({}, KV, { s: 55, yaw: -0.68, pitch: 0.72, fx: 5.0, fy: 31.6, fz: 5.2 })),
    HOLD(B.s5 + 0.9, Object.assign({}, KV, { s: 40, yaw: -0.3, pitch: 0.78, fz: 3.5 })), HOLD(B.s6 - 0.2, Object.assign({}, KV, { s: 41, yaw: -0.4, pitch: 0.78, fz: 3.5 })),
    HOLD(B.s6 + 0.9, Object.assign({}, CNT, { s: 56, yaw: -0.9 })), HOLD(B.s8 - 0.2, Object.assign({}, CNT, { s: 58, yaw: -0.8 })),
    HOLD(B.s8 + 0.9, Object.assign({}, CNT, { s: 60, yaw: -0.45, fx: 6.5, fy: 33, fz: 4 })), HOLD(to + 0.4, Object.assign({}, CNT, { s: 58, yaw: -0.38, fx: 6.5, fy: 33, fz: 4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); K.compass.set(0); K.dining.set(0);
    k.stove.flame(1, t); k.stove.pot(P(t, B.s4 - 0.6, B.s4) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.3)));
    const ls = P(t, from + 0.2, B.morning) * (1 - 0.7 * P(t, B.s4 - 0.4, B.s4 + 0.4)) * (1 - P(t, B.s6 - 0.4, B.s6 + 0.2)); k.lightShaft.set(ls, P(t, from, B.daylight + 0.5));
    // exhaust: steam to the fan; teal duct straight out; red beat on "shaft" (duct into an inner shaft, smoke pools); back to teal in S4_5
    const red = U.win(t, B.shaft - 0.2, B.s5 + 0.3, 0.3); const outA = P(t, B.straight - 0.4, B.straight + 0.3) * (1 - red);
    k.exhaust.set(1, t, P(t, B.exhaust - 0.4, B.exhaust)); k.exhaust.glow(0.6 * U.win(t, B.exhaust - 0.2, B.shaft, 0.3));
    k.exhaust.ductOut(Math.max(outA, P(t, B.s5 + 0.2, B.s5 + 0.8) * f), outA > 0.5 ? 1 : 0.4);
    k.exhaust.ductIn(red, red); k.exhaust.smoke(red * P(t, B.shaft, B.inside + 0.4), t);
    k.exhaust.steam(P(t, B.exhaust - 0.2, B.exhaust + 0.4) * (1 - P(t, B.s6 - 0.4, B.s6)), t, red > 0.5 ? 0 : (t > B.straight ? 1 : 0));
    // teal arrows: pot → fan → out through the wall (the steam is pulled out)
    const pull = P(t, B.exhaust - 0.2, B.exhaust + 0.4) * (1 - red) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.8)); if (pull > 0.01) { const sx = k.stove.lx, sy = k.stove.ly;
      [[[sx + 0.4, sy + 0.4, k.CT + 1.2], [1.2, 7.0, ZF + 5.1]], [[0.2, 7.0, ZF + 5.6], [-2.2, 7.0, ZF + 5.8]]].forEach(([a, b], i) => { if (i === 1 && t < B.straight) return; k.arrows.put(4 + i, a, b, TEAL, pull, 0.16); }); }
    // second window + cross-flow arrows (east window → south window)
    k.window2.set(P(t, B.second - 0.3, B.second + 0.5)); const fl = P(t, B.flows - 0.6, B.flows) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.4));
    if (fl > 0.01) for (let i = 0; i < 4; i++) { const ph = ((t * 0.45 + i / 4) % 1); const a = [-1.2, 4.7, ZF + 5.2], b = [5.3, 12.4, ZF + 5.2]; const u0 = ph * 0.85, u1 = u0 + 0.15;
      const at = (u) => [U.lerp(a[0], b[0], u) + 1.6 * Math.sin(Math.PI * u), U.lerp(a[1], b[1], u * u), a[2]]; k.arrows.put(i, at(u0), at(u1), TEAL, fl * Math.sin(Math.PI * ph), 0.2); }
    // dusk lights: pendant + counter shadow, then the light bar above the platform
    const dusk = U.win(t, B.s6 - 0.2, to + 1, 0.6); env.night(0.62 * dusk); k.fill(1 - 0.6 * dusk); k.pend.set(dusk, P(t, B.single - 0.2, B.single + 0.3));
    k.shadow(P(t, B.shadow - 0.4, B.shadow + 0.1) * (1 - P(t, B.platform - 0.2, B.platform + 0.4))); k.bar(P(t, B.platform - 0.3, B.platform + 0.2));
    k.socket.glow(P(t, B.sockets - 0.4, B.sockets) * f); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to); const pl = (lx, ly, z) => k.toPlan(lx, ly, z);
    env.chapterCard(t, 4, 'Light and air', from + 0.4);
    const a1 = P(t, from + 3.2, from + 3.6) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'TRADITION OFTEN VALUES', ['Morning light', ['gentle sun that dries the room', TEAL]].slice(0, t > B.gentle - 0.3 ? 2 : 1), a1, { size: 44 });
    chip(env, 'morning light', pl(0.2, 4.7, k.WIN1.z1 + 0.6), P(t, B.morning - 0.1, B.morning + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)), BRAND.orange, -60, 22);
    const a2 = P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'GIVE THE KITCHEN', ['At least one outside window', ['beside or above the counter', BRAND.orange]], a2, { size: 44 });
    const a3 = P(t, B.exhaust - 0.4, B.exhaust) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'EXHAUST OR CHIMNEY DUCT', [t < B.shaft - 0.2 ? ['Straight outside', TEAL] : ['Not into an inner shaft', RED]], a3, { size: 46 });
    chip(env, 'straight outside', pl(-1.7, 7.0, ZF + 6.4), P(t, B.straight, B.straight + 0.4) * (1 - P(t, B.shaft - 0.4, B.shaft - 0.1)), TEAL, -60, 22);
    chip(env, 'ends inside the house', pl(9.0, 7.0, ZF + 7.6), P(t, B.shaft + 0.1, B.shaft + 0.5) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), RED, -60, 22);
    const a4 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'IF YOU CAN', ['A second opening', ['so air flows through', TEAL]], a4, { size: 46 });
    const a5 = P(t, B.s6 - 0.3, B.s6 + 0.1) * (1 - P(t, B.s8 - 0.4, B.s8)); card(env, 'PLAN THE LIGHTS TOO', [t < B.platform - 0.3 ? ['One centre light: your shadow', RED] : ['A light above the platform', TEAL]], a5, { size: 44 });
    chip(env, 'your own shadow', pl(2.4, 4.7, k.CT + 0.1), P(t, B.shadow - 0.1, B.shadow + 0.3) * (1 - P(t, B.platform - 0.4, B.platform)), RED, -60, 22);
    chip(env, 'light above the platform', pl(0.7, 2.0, k.CT + 0.7), P(t, B.platform + 0.1, B.platform + 0.5) * (1 - P(t, B.s8 - 0.2, B.s8 + 0.2)), TEAL, -70, 22);
    const a6 = P(t, B.s8 - 0.3, B.s8 + 0.1) * f; card(env, 'ASK YOUR ELECTRICIAN', ['Separate, suitable sockets', ['for heavy appliances', BRAND.orange]], a6, { size: 44 });
    chip(env, 'sockets', k.socket.pos ? pl(...k.socket.pos) : [0, 0, 0], P(t, B.sockets - 0.1, B.sockets + 0.3) * f, TEAL, -60, 22); }
  return { from, to, keys, update, draw, words: ['morning', 'light', 'gentle', 'window', 'outside', 'counter', 'daylight', 'exhaust', 'duct', 'straight', 'shaft', 'inside', 'second', 'opening', 'air', 'ceiling', 'shadow', 'platform', 'electrician', 'sockets'] };
};
