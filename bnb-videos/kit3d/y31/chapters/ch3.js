// Y31 chapter 3 — Stove and sink (S3_1–S3_8). Counter close-up: stove and sink start mid-counter; an orange floor arrow shows the cooking direction
// (east) as the stove slides to the east side's southern part; the sink slides to the north-east part; red beat: they touch and drops fly at the flame;
// teal: apart, a clear counter stretch lights up; the gas cylinder with a teal valve ring by the vent; a curtain flutters near the flame with wind
// arrows from the window (red), then fades; a 3D signboard: "Ask your gas supplier and your architect".
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams, ZF = env.K.ZF;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { stove: w('S3_1', 'stove'), sink: w('S3_1', 'sink'), s2: tl.start('S3_2'), cooking: w('S3_2', 'cooking'), east: w('S3_2', 'east'), sits: w('S3_2', 'sits'), eside: w('S3_2', 'east', 1),
    s3: tl.start('S3_3'), water: w('S3_3', 'water'), north: w('S3_3', 'north'), ne: w('S3_3', 'northeast'), s4: tl.start('S3_4'), apart: w('S3_4', 'apart'), next: w('S3_4', 'next'), across: w('S3_4', 'across'),
    s5: tl.start('S3_5'), splashing: w('S3_5', 'splashing'), nuisance: w('S3_5', 'nuisance'), stretch: w('S3_5', 'stretch'), chop: w('S3_5', 'chop'),
    s6: tl.start('S3_6'), gas: w('S3_6', 'gas'), ventilated: w('S3_6', 'ventilated'), shut: w('S3_6', 'shut'), s7: tl.start('S3_7'), wind: w('S3_7', 'wind'), window: w('S3_7', 'window'),
    flame: w('S3_7', 'flame'), curtain: w('S3_7', 'curtain'), s8: tl.start('S3_8'), supplier: w('S3_8', 'supplier'), architect: w('S3_8', 'architect') };
  const CNT = Object.assign({}, C.counter), CYLV = Object.assign({}, C.kitchen, { s: 60, yaw: -0.25, pitch: 0.62, fx: 10.8, fy: 33.2, fz: 3.0 }), WIN = Object.assign({}, C.window);
  const SIGNV = Object.assign({}, C.kitchen, { s: 42, yaw: -0.62, pitch: 0.8, fx: 13, fy: 28.5, fz: 4.5 });
  const keys = [HOLD(from + 1.0, Object.assign({}, CNT, { s: 56, yaw: -0.92 })), HOLD(B.s2 - 0.2, Object.assign({}, CNT, { s: 58, yaw: -0.84 })),
    HOLD(B.s2 + 0.9, Object.assign({}, CNT, { s: 50, pitch: 0.5, yaw: -0.7, fx: 4.0 })), HOLD(B.s4 - 0.2, Object.assign({}, CNT, { s: 52, pitch: 0.5, yaw: -0.6, fx: 4.0 })),
    HOLD(B.s4 + 0.9, Object.assign({}, CNT, { s: 64, yaw: -0.92, fy: 29.6 })), HOLD(B.s6 - 0.2, Object.assign({}, CNT, { s: 66, yaw: -0.82, fy: 29.6 })),
    HOLD(B.s6 + 0.9, CYLV), HOLD(B.s7 - 0.2, Object.assign({}, CYLV, { yaw: -0.32 })),
    HOLD(B.s7 + 0.9, WIN), HOLD(B.s8 - 0.2, Object.assign({}, WIN, { yaw: -0.95 })), HOLD(B.s8 + 0.9, SIGNV), HOLD(to + 0.4, Object.assign({}, SIGNV, { yaw: -0.54 }))];
  const inWin = (t) => t >= from && t < to;
  // stove ly: mid (5.2) → east side's southern part (7.0); sink ly: mid (3.6) → north-east (2.3) → touching the stove (5.25) → apart (2.3)
  const stoveY = (t) => U.lerp(5.4, 7.0, env.smooth(P(t, B.sits - 0.3, B.eside + 0.4)));
  const sinkY = (t) => { const a = env.smooth(P(t, B.north - 0.4, B.ne + 0.4)), b = env.smooth(P(t, B.next - 0.6, B.next + 0.4)), c = env.smooth(P(t, B.stretch - 0.5, B.stretch + 0.5));
    return U.lerp(U.lerp(U.lerp(3.2, 2.3, a), 5.22, b), 2.3, c); };
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); K.compass.set(1 - P(t, from, from + 1.4));
    const sy = stoveY(t); k.stove.place(1.65, sy, 0); k.sink.place(sinkY(t)); k.stove.flame(1, t);
    k.arrow.atStove(P(t, B.cooking - 0.2, B.east + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)));
    k.ring.set(0.5 * P(t, B.east - 0.2, B.east + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3))); k.ring.glow(2, P(t, B.east - 0.2, B.east + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.3)));
    k.ring.glow(1, U.win(t, B.ne - 0.2, B.s4, 0.3), '#5FB7E6');
    const touch = U.win(t, B.next - 0.1, B.stretch - 0.3, 0.3); k.platform.glow(touch, RED);
    k.drops.hide(); const dr = U.win(t, B.splashing - 0.3, B.stretch - 0.3, 0.3); if (dr > 0.01) for (let i = 0; i < 8; i++) { const ph = ((t * 1.3 + i / 8) % 1); const a = k.sink.world(0.5), b = k.stove.world(0.5);
      k.drops.put(i, [U.lerp(a[0], b[0], ph) + 0.15 * Math.sin(i * 3.1), U.lerp(a[1], b[1], ph), a[2] + 0.9 * Math.sin(Math.PI * ph)], 0.09 * dr); }
    k.stretch(P(t, B.stretch, B.stretch + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6 + 0.3)), 3.35, 6.1);
    k.gas.valve(P(t, B.ventilated - 0.6, B.ventilated) * (1 - P(t, B.s7, B.s7 + 0.5))); k.gas.cylGlow(0.5 * U.win(t, B.gas - 0.2, B.s7, 0.3), TEAL); k.gas.line(1, 0.4 * U.win(t, B.shut - 0.3, B.s7, 0.3), '#C9A65A');
    const cu = P(t, B.s7 - 0.4, B.s7 + 0.4) * (1 - P(t, B.s8 + 0.4, B.s8 + 1.4)); const wind = P(t, B.wind - 0.2, B.wind + 0.4) * (1 - P(t, B.s8, B.s8 + 0.6));
    k.curtain.set(cu, t, 0.25 + 0.9 * wind, P(t, B.curtain - 0.2, B.curtain + 0.3));
    if (wind > 0.01) [0, 1, 2].forEach((i) => { const ph = ((t * 0.8 + i / 3) % 1); const y0 = 4.0 + i * 0.7; k.arrows.put(i, [-1.6 + 2.2 * ph, y0, ZF + 5.4 - 0.9 * ph], [-0.1 + 2.2 * ph, y0 + 0.7, ZF + 5.0 - 1.1 * ph], RED, wind * Math.sin(Math.PI * ph)); });
    K.sign.set(P(t, B.s8 - 0.1, B.s8 + 0.7) * f, 'supplier', 16.2, 26.8, 0.6, 1.0); K.dining.set(1 - P(t, from, from + 0.8)); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to); const pl = (lx, ly, z) => k.toPlan(lx, ly, z);
    env.chapterCard(t, 3, 'Stove and sink', from + 0.4);
    chip(env, 'stove', pl(k.stove.lx, k.stove.ly, k.CT + 1.1), P(t, B.stove - 0.1, B.stove + 0.3) * (1 - P(t, B.s2 + 0.6, B.s2 + 1.0)), BRAND.orange, -60, 24);
    chip(env, 'sink', pl(k.sink.lx, k.sink.ly, k.CT + 1.0), P(t, B.sink - 0.1, B.sink + 0.3) * (1 - P(t, B.s2 + 0.6, B.s2 + 1.0)), '#2F7FB6', -60, 24);
    const a1 = P(t, B.s2 - 0.3, B.s2 + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'OFTEN SUGGESTED', ['The cook faces east', t > B.north - 0.4 ? ['Sink: north or north-east part', '#8FD0F2'] : ['Stove: along the east side', BRAND.orange]], a1, { size: 44 });
    chip(env, 'cook faces east', pl(4.3, k.stove.ly, ZF + 0.2), P(t, B.east - 0.1, B.east + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), BRAND.orange, -60, 22);
    const a2 = P(t, B.apart - 0.4, B.apart) * (1 - P(t, B.s5 - 0.4, B.s5)); card(env, 'A COMMON IDEA', ['Keep fire and water apart', ['not side by side', RED]], a2, { size: 44 });
    const a3 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'PRACTICALLY', [t < B.stretch - 0.3 ? ['Splashes near a flame', RED] : ['A clear stretch between', TEAL], 'room to chop'], a3, { size: 44 });
    chip(env, 'room to chop', pl(1.7, 4.7, k.CT + 0.1), P(t, B.stretch + 0.3, B.stretch + 0.7) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, -60, 22);
    const a4 = P(t, B.s6 - 0.3, B.s6 + 0.1) * (1 - P(t, B.s8 - 0.4, B.s8)); card(env, 'SAFETY, WHATEVER THE DIRECTION', ['Cylinder: ventilated,', 'easy to shut off', ...(t > B.s7 - 0.2 ? [['No wind or curtain at the flame', RED]] : [])], a4, { size: 42 });
    chip(env, 'valve within reach', pl(8.6, 9.5, ZF + 3.3), P(t, B.shut - 0.2, B.shut + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7)), TEAL, -60, 22);
    chip(env, 'vent', pl(8.6, 10.4, ZF + 4.8), P(t, B.ventilated - 0.1, B.ventilated + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)), '#1B4373', -50, 22);
    chip(env, 'curtain near the flame', pl(0.8, 6.3, ZF + 4.2), P(t, B.curtain - 0.1, B.curtain + 0.3) * (1 - P(t, B.s8 - 0.2, B.s8 + 0.2)), RED, -70, 22); }
  return { from, to, keys, update, draw, words: ['stove', 'sink', 'cooking', 'east', 'north', 'northeast', 'apart', 'next', 'across', 'splashing', 'flame', 'stretch', 'chop', 'gas', 'cylinder', 'ventilated', 'shut', 'wind', 'window', 'curtain', 'supplier', 'architect'] };
};
