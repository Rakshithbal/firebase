// Y19 chapter 1 — Why the entrance matters (S1_1–S1_4). A soft orange glow at the doorway; a dotted path walks in from the road through the gate,
// up the steps, into the house; chips pop on 3D points: approach · shoes · living room view · light and air; then "decide before the walls go up".
import { card, chip, SOFT, TEAL } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { ent: w('S1_1', 'entrance'), energy: w('S1_1', 'energy'), people: w('S1_1', 'people'), s2: tl.start('S1_2'), thought: w('S1_2', 'thought'),
    s3: tl.start('S1_3'), walk: w('S1_3', 'walk'), shoes: w('S1_3', 'shoes'), guests: w('S1_3', 'guests'), living: w('S1_3', 'living'), light: w('S1_3', 'light'), air: w('S1_3', 'air'),
    s4: tl.start('S1_4'), right: w('S1_4', 'right'), hardest: w('S1_4', 'hardest'), walls: w('S1_4', 'walls') };
  const C = E.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.front, { s: 22, yaw: -0.4 })), HOLD(B.s2 + 0.2, Object.assign({}, C.front, { s: 23, yaw: -0.34 })),
    HOLD(B.s3 + 1.0, Object.assign({}, C.doorIn, { s: 27, fy: 8 })), HOLD(B.air + 0.2, Object.assign({}, C.doorIn, { s: 28, fy: 8, yaw: -0.45 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.wide, { s: 16.5, yaw: -0.62 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 17, yaw: -0.58 }))];
  const inWin = (t) => t >= from && t < to;
  const R = E.path.route(15, 9.75, 13);
  function update(t) { if (!inWin(t)) return; E.compass.set(1 - P(t, B.s3 - 0.4, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.2, B.s4 + 1.0)));
    E.glowPool.set(0.9 * P(t, B.ent - 0.3, B.ent + 0.5) * (1 - 0.5 * P(t, B.s3, B.s3 + 0.5)));
    E.door.glow(0.5 * U.bump(t, B.ent + 0.4, 0.6)); E.door.open(0.08 + 0.75 * P(t, B.people - 0.4, B.people + 0.4));
    E.gate.set(15, 0.9 * P(t, B.people - 0.8, B.people));
    E.path.set(P(t, B.people - 0.4, B.s2 + 1.6) * (1 - P(t, to - 0.6, to)), R, BRAND.orange);
    E.shoes.set(P(t, B.shoes - 0.2, B.shoes + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)));
    E.corridor.bright(U.win(t, B.living - 0.2, B.s4, 0.4)); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 1, 'Why the entrance matters', from + 0.4);
    const a1 = P(t, B.ent - 0.2, B.ent + 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'IN VAASTU TRADITION', ['The way energy and people', 'come into the home'], a1 * P(t, from + 3.0, from + 3.4));
    const a2 = P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'THERE\u2019S A PRACTICAL SIDE TOO', ['The entrance decides how', 'the home works'], a2, { y: 300 });
    const ch = (s, p3, t0, bg = '#1B4373', dy = -70) => chip(env, s, p3, P(t, t0 - 0.2, t0 + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4)), bg, dy);
    ch('approach', [15, 1.2, 0.2], B.walk); ch('shoes', [E.door.x + E.door.w / 2 + 2, 7.6, 3.5], B.shoes, TEAL, -60); ch('living room view', [9, 13, 1.4], B.living); ch('light and air', [5.5, 6, 7], B.light, '#2F5F92', -60);
    const a3 = P(t, B.right - 0.3, B.right + 0.1) * f; card(env, 'WHATEVER YOU BELIEVE', ['Worth getting right', ['Hard to change once walls are up', BRAND.orange]], a3, { size: 42 }); }
  return { from, to, keys, update, draw, words: ['entrance', 'energy', 'people', 'practical', 'shoes', 'living', 'light', 'air', 'right', 'hardest', 'walls'] };
};
