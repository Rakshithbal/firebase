// Y19 chapter 4 — When the plot doesn't fit (S4_1–S4_6). The compass turns the road to the "difficult" side; setbacks + parking named; the door
// slides along the same wall into a lit part; the gate stays where it is and the path bends from gate to door; a porch appears with the main door
// opening from it, facing another way; RED: a forced door makes a long, dark corridor; TEAL: a short, bright approach; signboard: architect checks.
import { card, chip, checklist, SOFT, TEAL, RED } from './_y19.js';
export default (env) => {
  const { U, tl, O, E, HOLD, BRAND, INK } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { follow: w('S4_1', 'follow'), road: w('S4_1', 'road'), setbacks: w('S4_1', 'setbacks'), parking: w('S4_1', 'parking'), s2: tl.start('S4_2'), options: w('S4_2', 'options'), slide: w('S4_2', 'slide'), part: w('S4_2', 'part'),
    s3: tl.start('S4_3'), gate: w('S4_3', 'gate'), line: w('S4_3', 'line'), turn: w('S4_3', 'turn'), s4: tl.start('S4_4'), porch: w('S4_4', 'porch'), another: w('S4_4', 'another'),
    s5: tl.start('S4_5'), force: w('S4_5', 'force'), dark: w('S4_5', 'dark'), corridor: w('S4_5', 'corridor'), cuts: w('S4_5', 'cuts'), two: w('S4_5', 'two'),
    s6: tl.start('S4_6'), consultant: w('S4_6', 'consultant'), architect: w('S4_6', 'architect'), plan: w('S4_6', 'plan') };
  const C = E.cams; const XA = 19.5, XB = E.segments.centre(2), GX = 21;
  const keys = [HOLD(from + 0.9, Object.assign({}, C.wide, { s: 15.5, yaw: -0.62, fx: 8, fy: 10 })), HOLD(B.s2 - 0.3, Object.assign({}, C.wide, { s: 16, yaw: -0.56, fx: 8, fy: 10 })),
    HOLD(B.s2 + 0.8, Object.assign({}, C.top, { s: 20, fy: 6 })), HOLD(B.s4 - 0.3, Object.assign({}, C.top, { s: 21, fy: 6, yaw: -0.3 })),
    HOLD(B.s4 + 0.8, Object.assign({}, C.porch, { s: 22 })), HOLD(B.s5 - 0.2, Object.assign({}, C.porch, { s: 23, yaw: -0.8 })),
    HOLD(B.s5 + 0.8, Object.assign({}, C.top, { s: 21, pitch: 0.62, fx: 17, fy: 12, yaw: -0.3 })), HOLD(B.s6 - 0.2, Object.assign({}, C.top, { s: 21.5, pitch: 0.62, fx: 16, fy: 12, yaw: -0.36 })),
    HOLD(B.s6 + 0.8, Object.assign({}, C.front, { s: 21, yaw: -0.4, fx: 15 })), HOLD(to + 0.4, Object.assign({}, C.front, { s: 22, yaw: -0.36, fx: 15 }))];
  const inWin = (t) => t >= from && t < to;
  // phases: A slide (S4_1–S4_3) → porch (S4_4) → forced red (S4_5 first half) → fixed teal (S4_5 "two" → S4_6)
  function update(t) { if (!inWin(t)) return;
    E.compass.north(U.lerp(0, Math.PI / 2, env.smooth(P(t, B.road - 0.3, B.road + 0.7))) * (1 - env.smooth(P(t, B.s6, B.s6 + 1.2))));
    const sg = P(t, B.options - 0.3, B.options + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)); E.segments.set(sg); E.segments.glow(2, sg); E.segments.glow(3, sg); E.segments.glow(6, sg);
    const porch = t >= B.s4 - 0.3 && t < B.s5 + 0.2, forced = t >= B.s5 + 0.2 && t < B.two + 0.3;
    const dx = U.lerp(XA, XB, env.smooth(P(t, B.slide - 0.2, B.part + 0.3)));
    const gx = U.lerp(15, GX, env.smooth(P(t, from + 0.3, from + 1.5)));
    E.gate.set(gx, 0.85 * P(t, B.gate - 0.3, B.gate + 0.3) * (porch ? 1 : 1 - P(t, B.s5, B.s5 + 0.4)));
    if (porch) { const pa = P(t, B.s4 - 0.3, B.porch + 0.2); E.porch.set(pa); E.side.set(14 - 6.6, 3.5, 1); E.side.open(0.08 + 0.9 * P(t, B.another - 0.2, B.another + 0.4)); E.side.glow(0.6 * P(t, B.porch, B.porch + 0.4));
      E.door.set(dx, 3.5, 0);
      E.path.set(P(t, B.porch - 0.2, B.another + 1.2), [[gx, -8, -0.18], [gx, -0.4, -0.18], [gx, 0.6, 0.02], [gx, 1.9, 0.02], [27.2, 1.9, 0.02], [27.2, 9.4, 0.02], [27.2, 10, 0.62], [27.2, 11.2, 1.22], [27.2, 14, 1.22], [25.6, 14, 1.22], [22, 14, 1.22]], BRAND.orange); }
    else if (forced) { E.door.set(XA + 2, 3.5, 1); E.door.glow(0.6, RED); E.corridor.set(P(t, B.s5 + 0.2, B.force + 0.5), P(t, B.dark - 0.3, B.dark + 0.3));
      E.path.set(P(t, B.force, B.corridor + 0.8), [...E.path.route(gx, XA + 2, 7).slice(0, 9), [XA + 2, 18.6, 1.22], [16.6, 18.6, 1.22]], '#D93A2B'); }
    else if (t >= B.two + 0.3) { E.door.set(9.75, 3.5, 1); E.door.glow(0.45, TEAL); E.door.open(0.5); E.corridor.bright(P(t, B.two + 0.3, B.two + 0.9)); E.door.lamp(P(t, B.two + 0.3, B.two + 0.9));
      E.path.set2(P(t, B.two + 0.3, B.two + 1.4), E.path.route(gx, 9.75, 11), TEAL); E.sign.set(P(t, B.architect - 0.3, B.architect + 0.4), 'plan', 23.6, 1.5, 0.4); }
    else { E.door.set(dx, 3.5, 1); E.door.marker(P(t, B.slide - 0.6, B.slide - 0.2) * (1 - P(t, B.s3 + 0.5, B.s3 + 1)), BRAND.orange); E.door.open(0.08 + 1.3 * P(t, B.slide - 0.6, B.slide - 0.2) * (1 - P(t, B.s3 + 0.5, B.s3 + 1)));
      E.path.set(P(t, B.gate - 0.1, B.turn + 0.6), E.path.route(gx, dx, 8.5), BRAND.orange); } }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 4, 'When the plot doesn\u2019t fit', from + 0.4);
    const rows = [['The road is on one side', B.road], ['The setbacks are fixed', B.setbacks], ['Parking has to go somewhere', B.parking]];
    const a1 = P(t, B.road - 0.4, B.road) * (1 - P(t, B.s2 - 0.4, B.s2)); checklist(env, 'MANY PLOTS CAN\u2019T FOLLOW EVERY PREFERENCE', rows, t, a1 * P(t, from + 3.0, from + 3.3), { w: 700, cur: false });
    chip(env, 'road side', [15, -8, 0], P(t, B.road - 0.2, B.road + 0.2) * (1 - P(t, B.s2 - 0.4, B.s2)), BRAND.orange, -70);
    const a2 = P(t, B.options - 0.3, B.options + 0.1) * (1 - P(t, B.s5 - 0.4, B.s5)); const opt = [['Slide the door along the same wall', B.slide], ['Gate and door needn\u2019t line up', B.line], ['Enter from a porch', B.porch]];
    checklist(env, 'OPTIONS TO DISCUSS', opt, t, a2, { w: 700 });
    chip(env, 'gate stays', [GX, -0.5, 3.4], P(t, B.gate - 0.2, B.gate + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4)), '#1B4373', -60);
    chip(env, 'facing another way', [25.3, 14, 5], P(t, B.another - 0.2, B.another + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)), BRAND.orange, -80);
    const a3 = P(t, B.force - 0.3, B.force + 0.1) * (1 - P(t, B.two + 0.1, B.two + 0.4)); card(env, 'DON\u2019T FORCE IT', [['A long, dark corridor', '#FF8A7A'], ['or a living room cut in two', '#FF8A7A']], a3, { kc: '#FF8A7A', size: 44 });
    chip(env, 'long, dark corridor', [XA + 3.5, 14, 2], P(t, B.corridor - 0.2, B.corridor + 0.2) * (1 - P(t, B.two + 0.1, B.two + 0.4)), RED, -70);
    const a4 = P(t, B.two + 0.2, B.two + 0.6) * f; card(env, 'BETTER', [['A short, bright approach', TEAL], 'Consultant suggests · architect checks'], a4, { kc: '#7FDCD2', size: 42 }); }
  return { from, to, keys, update, draw, words: ['follow', 'road', 'setbacks', 'parking', 'options', 'slide', 'gate', 'line', 'turn', 'porch', 'another', 'force', 'dark', 'corridor', 'consultant', 'architect'] };
};
