// Y41 chapter 0 — Opening (L1–L4). The wide lifted tile in the navy studio; five empty sand plots rise one by one in a row; the compass rises on its
// pedestal beside them; plot 1 (the rectangle) glows orange, then a small SAMPLE document card and a soil core rise next to it; title
// "Vaastu for Plot Selection", then the five chapters stack on the left.
import { chip, wordOf, SOFT, TEAL } from './_y41.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { build: w('L1', 'build'), choose: w('L1', 'choose'), land: w('L1', 'land'), l2: tl.start('L2'), vaastu: w('L2', 'vaastu'), choice: w('L2', 'choice'),
    l3: tl.start('L3'), right: w('L3', 'right'), paper: w('L3', 'paper'), soil: w('L3', 'soil'), l4: tl.start('L4'), shape: w('L4', 'shape'), slope: w('L4', 'slope'), road: w('L4', 'road'),
    checks: w('L4', 'checks'), balance: w('L4', 'balance'), advance: w('L4', 'advance') };
  const P1V = Object.assign({}, C.plot1, { s: 38.4, yaw: -0.4, fy: 15, fx: 19 });
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 10.5, yaw: -0.22 })), HOLD(B.l2 - 0.2, Object.assign({}, C.wide, { s: 11.5, yaw: -0.3 })),
    HOLD(B.vaastu + 0.9, Object.assign({}, C.compass)), HOLD(B.l3 - 0.2, Object.assign({}, C.compass, { s: 35.2, yaw: -0.42 })),
    HOLD(B.right + 0.4, P1V), HOLD(B.l4 - 0.1, Object.assign({}, P1V, { yaw: -0.52, s: 40 })),
    HOLD(B.l4 + 1.4, Object.assign({}, C.wide)), HOLD(to + 0.4, Object.assign({}, C.wide, { yaw: -0.4, s: 13 }))];
  const inWin = (t) => t >= from && t < to + 0.4;
  function update(t) { if (!inWin(t)) return;
    K.plots.forEach((p, i) => p.set(P(t, 0.4 + i * 0.55, 1.1 + i * 0.55)));
    K.compass.set(P(t, B.vaastu - 0.4, B.vaastu + 0.9)); K.compass.north(0.9 * (1 - env.smooth(P(t, B.vaastu - 0.2, B.choice + 1.2))));
    K.P1.glow(P(t, B.right - 0.3, B.right + 0.2) * (1 - 0.6 * P(t, B.l4 + 0.4, B.l4 + 1.2)));
    const f = 1 - P(t, B.l4 + 0.6, B.l4 + 1.4);
    K.docs.set(P(t, B.paper - 0.25, B.paper + 0.5) * f, [0], 11.0, 7.0, 0.15, 1.5, 1);
    K.soilCore.set(P(t, B.soil - 0.3, B.soil + 0.7) * f, P(t, B.soil + 0.4, B.soil + 0.9), 24.6, 7.5, 1.0); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    chip(env, 'on paper', [K.docs.pos[0], K.docs.pos[1], K.docs.pos[2] + 0.4], P(t, B.paper, B.paper + 0.35) * (1 - P(t, B.l4 - 0.3, B.l4 + 0.1)), '#1B4373', -60, 24);
    chip(env, 'under the soil', [K.soilCore.pos[0], K.soilCore.pos[1], K.soilCore.pos[2] + 0.2], P(t, B.soil + 0.2, B.soil + 0.55) * (1 - P(t, B.l4 - 0.3, B.l4 + 0.1)), '#7A4A28', -60, 24);
    const ta = P(t, B.l4 - 0.3, B.l4 + 0.1) * (1 - P(t, B.shape - 0.5, B.shape - 0.1));
    if (ta > 0.01) { env.card(70, 300, 720, 196, ta); O.text('BNB · VAASTU', 110, 344, 22, SOFT, 800, 'left', ta, 'Inter', 6); env.slam('Vaastu for', 110, 402, 56, t, B.l4, INK, 'Cormorant', 'left');
      env.slam('Plot Selection', 110, 460, 70, t, B.l4 + 0.15, BRAND.orange, 'Cormorant', 'left'); }
    const la = P(t, B.shape - 0.3, B.shape) * f; const rows = [['Shape', B.shape], ['Slope', B.slope], ['Road', B.road], ['Practical checks', B.checks], ['Balance', B.balance]];
    if (la > 0.01) { const n = rows.filter(([, t0]) => t > t0 - 0.3).length; env.card(70, 290, 560, 80 + 60 * n, la); O.text('IN THIS VIDEO', 110, 332, 22, SOFT, 800, 'left', la, 'Inter', 5);
      rows.forEach(([s, t0], i) => { const kk = P(t, t0 - 0.3, t0) * la; if (kk <= 0) return; const cur = i === n - 1; O.text(String(i + 1), 112, 392 + i * 60, 30, cur ? BRAND.orange : TEAL, 800, 'left', kk, 'Inter');
        O.text(s, 150, 392 + i * 60, 40, cur ? BRAND.orange : INK, 700, 'left', kk, 'Cormorant'); }); } }
  return { from, to, keys, update, draw, words: ['land', 'vaastu', 'tradition', 'paper', 'soil', 'shape', 'slope', 'road', 'checks', 'balance', 'advance'] };
};
