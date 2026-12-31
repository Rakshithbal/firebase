// Y31 chapter 0 — Opening (L1–L4). The whole house on the lifted tile with its roof; the roof lifts away and the walls drop to a cut-away, the camera
// sinks into the kitchen; the stove flame lights on "fire", the tap drips once on "water"; the direction ring glows on the kitchen floor; the compass
// rises on its pedestal beside the tile; title "Vaastu for the Kitchen", then the five chapters stack on the left.
import { chip, wordOf, SOFT, TEAL } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { kitchen: w('L1', 'kitchen'), vaastu: w('L1', 'vaastu'), l2: tl.start('L2'), cooked: w('L2', 'cooked'), fire: w('L2', 'fire'), water: w('L2', 'water'), side: w('L2', 'side'),
    l3: tl.start('L3'), basics: w('L3', 'basics'), chapter: w('L3', 'chapter'), l4: tl.start('L4'), deeper: w('L4', 'deeper'), trad: w('L4', 'tradition'), placed: w('L4', 'placed'), stove: w('L4', 'stove'),
    light: w('L4', 'light'), plan: w('L4', 'plan') };
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 14, yaw: -0.4 })), HOLD(B.l2 - 0.3, Object.assign({}, C.wide, { s: 15.5, yaw: -0.5 })),
    HOLD(B.fire - 0.2, Object.assign({}, C.kitchen, { s: 38, yaw: -0.62 })), HOLD(B.l3 + 0.2, Object.assign({}, C.kitchen, { s: 40, yaw: -0.52 })),
    HOLD(B.l3 + 1.5, Object.assign({}, C.kitchen, { s: 44, pitch: 0.55, yaw: -0.45 })), HOLD(B.l4 - 0.1, Object.assign({}, C.kitchen, { s: 45, pitch: 0.55, yaw: -0.36 })),
    HOLD(B.l4 + 1.4, Object.assign({}, C.compass)), HOLD(to + 0.4, Object.assign({}, C.compass, { s: 16.5, yaw: -0.52 }))];
  const inWin = (t) => t >= from && t < to + 0.4;
  function update(t) { if (!inWin(t)) return;
    const lift = P(t, B.l2 - 0.1, B.l2 + 1.6); K.roof.set(1 - lift); K.house.walls(U.lerp(7.5, 2.2, env.smooth(P(t, B.l2 + 0.5, B.l2 + 2.3))));
    K.compass.set(P(t, B.l3 + 1.6, B.l4 + 0.9)); K.compass.north(0.8 * (1 - env.smooth(P(t, B.l3 + 1.6, B.l4 + 2.2))));
    k.stove.flame(P(t, B.fire - 0.15, B.fire + 0.35), t); k.sink.drip((t - B.water) / 0.9);
    k.ring.set(P(t, B.l3 + 0.2, B.l3 + 1.4)); k.glow(0.35 * U.bump(t, B.kitchen + 0.5, 0.6));
    k.lightShaft.set(0.7 * P(t, B.l2 + 1.4, B.fire), 0.4); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    chip(env, 'fire', k.toPlan(k.stove.lx, k.stove.ly, k.CT + 1.0), P(t, B.fire - 0.1, B.fire + 0.3) * (1 - P(t, B.l3 - 0.2, B.l3 + 0.2)), BRAND.orange, -70, 26);
    chip(env, 'water', k.toPlan(k.sink.lx, k.sink.ly, k.CT + 0.9), P(t, B.water - 0.1, B.water + 0.3) * (1 - P(t, B.l3 - 0.2, B.l3 + 0.2)), '#2F7FB6', -70, 26);
    const ta = P(t, B.l4 - 0.3, B.l4 + 0.1) * (1 - P(t, B.trad - 0.5, B.trad - 0.1));
    if (ta > 0.01) { env.card(70, 300, 720, 196, ta); O.text('BNB · VAASTU', 110, 344, 22, SOFT, 800, 'left', ta, 'Inter', 6); env.slam('Vaastu for the', 110, 402, 56, t, B.l4, INK, 'Cormorant', 'left');
      env.slam('Kitchen', 110, 460, 70, t, B.l4 + 0.15, BRAND.orange, 'Cormorant', 'left'); }
    const la = P(t, B.trad - 0.3, B.trad) * f; const rows = [['Why it matters', B.trad], ['Placement', B.placed], ['Stove and sink', B.stove], ['Light and air', B.light], ['When the plan doesn\u2019t fit', B.plan]];
    if (la > 0.01) { const n = rows.filter(([, t0]) => t > t0 - 0.3).length; env.card(70, 290, 620, 80 + 60 * n, la); O.text('IN THIS VIDEO', 110, 332, 22, SOFT, 800, 'left', la, 'Inter', 5);
      rows.forEach(([s, t0], i) => { const kk = P(t, t0 - 0.3, t0) * la; if (kk <= 0) return; const cur = i === n - 1; O.text(String(i + 1), 112, 392 + i * 60, 30, cur ? BRAND.orange : TEAL, 800, 'left', kk, 'Inter');
        O.text(s, 150, 392 + i * 60, 40, cur ? BRAND.orange : INK, 700, 'left', kk, 'Cormorant'); }); } }
  return { from, to, keys, update, draw, words: ['kitchen', 'vaastu', 'fire', 'water', 'deeper', 'tradition', 'placed', 'stove', 'sink', 'light', 'air', 'plan'] };
};
