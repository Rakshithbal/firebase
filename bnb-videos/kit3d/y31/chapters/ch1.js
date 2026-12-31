// Y31 chapter 1 — Why it matters (S1_1–S1_7). The direction ring on the kitchen floor splits into soft, unlabeled segments; one glows orange towards
// the stove ("illustration only"); then the working parts light up in turn as 3D objects: cylinder (gas), flame, tap (water), the drain below the
// floor (x-ray); bright · airy · safe (light shaft, air arrows, valve ring); then the platform, the drain and the gas line lock in: "Hard to change later".
import { card, chip, wordOf, SOFT, TEAL } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { elements: w('S1_1', 'elements'), s2: tl.start('S1_2'), fire: w('S1_2', 'fire'), part: w('S1_2', 'part'), links: w('S1_2', 'links'), s3: tl.start('S1_3'),
    s4: tl.start('S1_4'), practical: w('S1_4', 'practical'), several: w('S1_4', 'several'), hours: w('S1_4', 'hours'), s5: tl.start('S1_5'), gas: w('S1_5', 'gas'), flame: w('S1_5', 'flame'),
    water: w('S1_5', 'water'), drain: w('S1_5', 'drain'), s6: tl.start('S1_6'), bright: w('S1_6', 'bright'), airy: w('S1_6', 'airy'), safe: w('S1_6', 'safe'),
    s7: tl.start('S1_7'), platform: w('S1_7', 'platform'), plumbing: w('S1_7', 'plumbing'), gasl: w('S1_7', 'gas'), fixed: w('S1_7', 'fixed'), hardest: w('S1_7', 'hardest') };
  const RING = Object.assign({}, C.kitchen, { s: 46, pitch: 0.55, yaw: -0.5, fx: 6.8, fy: 30 });
  const keys = [HOLD(from + 1.0, RING), HOLD(B.s3 + 0.2, Object.assign({}, RING, { yaw: -0.36, s: 48 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.kitchen, { s: 42, yaw: -0.62, pitch: 0.72 })), HOLD(B.s5 - 0.2, Object.assign({}, C.kitchen, { s: 43, yaw: -0.52, pitch: 0.72 })),
    HOLD(B.s6 + 0.9, Object.assign({}, C.counter, { s: 52, yaw: -0.78 })), HOLD(B.s7 - 0.2, Object.assign({}, C.counter, { s: 54, yaw: -0.68 })),
    HOLD(B.s7 + 0.9, Object.assign({}, C.kitchen, { s: 40, yaw: -0.58, pitch: 0.84 })), HOLD(to + 0.4, Object.assign({}, C.kitchen, { s: 41, yaw: -0.48, pitch: 0.84 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); K.compass.set(1 - P(t, from, from + 1.4));
    k.stove.flame(1 + 0.3 * U.bump(t, B.flame + 0.2, 0.35), t); k.stove.pot(0);
    k.ring.set(P(t, from + 0.6, B.elements + 0.3) * (1 - 0.7 * P(t, B.s4, B.s4 + 0.8)) * f); k.ring.glow(3, P(t, B.fire - 0.2, B.fire + 0.4) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.6)));
    k.glow(0.4 * U.win(t, B.part - 0.2, B.s3 + 0.6, 0.4));
    k.gas.cylGlow(U.win(t, B.gas - 0.2, B.s6, 0.3)); k.sink.drip(((t - B.water) % 1.1) / 0.9 * (t > B.water - 0.05 && t < B.s6 ? 1 : -1));
    const dr = Math.max(U.win(t, B.drain - 0.2, B.s6, 0.3), U.win(t, B.plumbing - 0.2, to, 0.3)); k.drain.set(1, 0.7 * dr, dr > 0.05 ? BRAND.orange : '#8E99A6', dr > 0.05 ? 1 : 0);
    k.lightShaft.set(P(t, B.bright - 0.3, B.bright + 0.4) * (1 - P(t, B.s7, B.s7 + 0.8)), 0.55); k.gas.valve(P(t, B.safe - 0.2, B.safe + 0.3) * (1 - P(t, B.s7 - 0.2, B.s7 + 0.4)));
    const ar = P(t, B.airy - 0.2, B.airy + 0.3) * (1 - P(t, B.s7 - 0.2, B.s7 + 0.4)); if (ar > 0.01) [0, 1, 2].forEach((i) => { const ph = ((t * 0.5 + i / 3) % 1); const x0 = -1.2 + 6.8 * ph; k.arrows.put(i, [x0, 4.2 + i * 0.6, env.K.ZF + 5.0], [x0 + 1.9, 4.4 + i * 0.6, env.K.ZF + 4.9], TEAL, ar * Math.sin(Math.PI * ph)); });
    k.platform.glow(P(t, B.platform - 0.2, B.platform + 0.3) * f); k.gas.line(1, 0.7 * P(t, B.gasl - 0.2, B.gasl + 0.3) * f, P(t, B.gasl - 0.2, B.gasl) > 0 ? BRAND.orange : '#C9A65A'); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Why it matters', from + 0.4);
    const a1 = P(t, from + 3.2, from + 3.6) * (1 - P(t, B.s2 - 0.3, B.s2)); card(env, 'IN VAASTU TRADITION', ['Directions are linked', 'with the elements'], a1);
    const a1b = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'IN VAASTU TRADITION', ['The kitchen holds fire', ['its part of the house matters', BRAND.orange]], a1b, { size: 44 });
    chip(env, 'illustration only', k.toPlan(5.4, 8.3, env.K.ZF + 0.1), P(t, B.fire, B.fire + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)), '#4A5F7A', -50, 22);
    const a2 = P(t, B.practical - 0.3, B.practical + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'THERE\u2019S A PRACTICAL SIDE TOO', ['Used several times a day', 'often for hours'], a2);
    const c5 = (s, p3, t0, bg) => chip(env, s, p3, P(t, t0 - 0.15, t0 + 0.25) * (1 - P(t, B.s6 - 0.4, B.s6)), bg, -64, 24);
    c5('gas', k.toPlan(8.6, 9.5, env.K.ZF + 3.3), B.gas, BRAND.orange); c5('flame', k.toPlan(k.stove.lx, k.stove.ly, k.CT + 1.1), B.flame, BRAND.orange); c5('water', k.toPlan(k.sink.lx - 0.9, k.sink.ly, k.CT + 1.2), B.water, '#2F7FB6');
    c5('drain', k.toPlan(-1.0, k.sink.ly, env.K.ZF - 0.35), B.drain, BRAND.orange);
    const a3 = P(t, B.bright - 0.4, B.bright) * (1 - P(t, B.s7 - 0.4, B.s7)); card(env, 'WHETHER YOU FOLLOW VAASTU OR NOT', ['Bright, airy and safe', ['worth planning carefully', BRAND.orange]], a3, { size: 44 });
    const a4 = P(t, B.platform - 0.4, B.platform) * f; card(env, 'ONCE THEY\u2019RE FIXED', ['Platform · plumbing · gas line', ['Hard to change later', BRAND.orange]], a4, { size: 44 });
    const c7 = (s, p3, t0) => chip(env, s, p3, P(t, t0 - 0.15, t0 + 0.25) * f, '#1B4373', -60, 22);
    c7('platform', k.toPlan(1.7, 8.9, k.CT + 0.1), B.platform); c7('plumbing', k.toPlan(-1.0, k.sink.ly, env.K.ZF - 0.35), B.plumbing); c7('gas line', k.toPlan(4.5, 10.3, env.K.ZF + 3.6), B.gasl); }
  return { from, to, keys, update, draw, words: ['tradition', 'directions', 'elements', 'fire', 'practical', 'several', 'gas', 'flame', 'water', 'drain', 'bright', 'airy', 'safe', 'platform', 'plumbing', 'line', 'hardest'] };
};
