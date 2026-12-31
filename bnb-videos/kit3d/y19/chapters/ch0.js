// Y19 chapter 0 — Opening (L1–L4). The compass rises on its pedestal beside the tile; the road side glows; an orange door marker glides along the
// road-side wall and stops; three questions stack on the left (where on that side · the door itself · when the plot doesn't fit); title card.
import { card, chip, SOFT } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { road: w('L1', 'road'), side: w('L1', 'side'), first: w('L2', 'first'), exactly: w('L2', 'exactly'), sit: w('L2', 'sit'), itself: w('L2', 'itself'),
    l3: tl.start('L3'), plot: w('L3', 'plot'), l4: tl.start('L4'), ent: w('L4', 'entrance'), calm: w('L4', 'calmly') };
  const C = E.cams;
  const keys = [HOLD(0, Object.assign({}, C.compass, { s: 19 })), HOLD(B.side - 0.4, Object.assign({}, C.compass, { s: 20, yaw: -0.5 })),
    HOLD(B.first + 0.6, Object.assign({}, C.front, { s: 23 })), HOLD(B.l3 + 0.2, Object.assign({}, C.front, { s: 24, yaw: -0.38 })),
    HOLD(B.l4 + 0.9, Object.assign({}, C.wide, { s: 15.5 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 16, yaw: -0.46 }))];
  // door marker x over time: rests at 6, glides to 21 on "exactly", back to 9.75 on "sit"
  const dx = (t) => { const a = P(t, B.exactly - 0.2, B.exactly + 1.4), b = P(t, B.sit + 0.2, B.itself + 0.3); return U.lerp(U.lerp(6, 21, env.smooth(a)), 9.75, env.smooth(b)); };
  const inWin = (t) => t >= from && t < to + 0.4;
  function update(t) { if (!inWin(t)) return;
    E.compass.set(P(t, 0.2, 1.8)); E.compass.north(0, 0.6 * (1 - env.smooth(P(t, 0.2, 2.6))));
    const m = P(t, B.first - 0.3, B.first + 0.4); E.door.set(dx(t), 3.5, 1); E.door.open(0.08 + 1.3 * m * (1 - P(t, to - 0.6, to))); E.door.marker(m * (1 - P(t, to - 0.6, to)));
    E.glowPool.set(0.6 * P(t, B.sit, B.sit + 0.5) * (1 - P(t, to - 0.8, to)), BRAND.orange, dx(t), 7);
    E.path.set(P(t, B.road - 0.2, B.side + 0.8) * (1 - P(t, B.first - 0.5, B.first)), [[15, -11, -0.18], [15, -0.4, -0.18], [15, 0.6, 0.02], [15, 2.8, 0.02]], BRAND.orange); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    const ra = P(t, B.road - 0.1, B.road + 0.3) * (1 - P(t, B.first - 0.6, B.first - 0.2)); chip(env, 'the road', [15, -8, 0], ra, BRAND.orange, -80, 26);
    const ca = P(t, 1.2, 1.8) * (1 - P(t, B.road + 1.4, B.road + 1.9)); chip(env, 'N · E · S · W', [E.compass.pos[0], E.compass.pos[1], 0.3], ca, '#1B4373', -170, 24);
    const qa = P(t, B.exactly - 0.4, B.exactly) * (1 - P(t, B.l4 - 0.4, B.l4)) * f;
    const rows = [['Where on that side?', B.exactly], ['The door itself?', B.itself], ['When the plot doesn\u2019t fit?', B.plot]];
    if (qa > 0.01) { const n = rows.filter(([, t0]) => t > t0 - 0.3).length; env.card(70, 300, 640, 80 + 64 * n, qa); O.text('BEYOND “WHICH SIDE”', 110, 342, 22, SOFT, 800, 'left', qa, 'Inter', 5);
      rows.forEach(([s, t0], i) => { const k = P(t, t0 - 0.3, t0) * qa; const cur = i === rows.length - 1 || t < rows[i + 1][1]; O.text(s, 110, 404 + i * 64, 42, cur ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const ta = P(t, B.ent - 0.3, B.ent + 0.1) * f;
    if (ta > 0.01) { env.card(70, 300, 720, 190, ta); O.text('BNB · VAASTU', 110, 344, 22, SOFT, 800, 'left', ta, 'Inter', 6); env.slam('Vaastu for the', 110, 400, 56, t, B.ent, INK, 'Cormorant', 'left');
      env.slam('Main Entrance', 110, 454, 64, t, B.ent + 0.15, BRAND.orange, 'Cormorant', 'left'); } }
  return { from, to, keys, update, draw, words: ['road', 'side', 'door', 'exactly', 'itself', 'plot', 'tradition', 'entrance'] };
};
