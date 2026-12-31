// Y47 chapter 5 — Balance (S5_1–S5_3). A simple order builds on the left (safety and structure · light, air and dryness · your family's tradition)
// while the house echoes it (the structure wall glows teal, the window light comes in, the compass turns); three 3D trays slide onto the
// entrance floor — free · small · engineer — and suggestion cards drop into them; the "free" tray glows orange and its cards play out in the
// house as quick replays (the bed turns, the clutter clears, the curtain opens); the "engineer" tray gets a teal padlock.
import { card, checklist, wordOf, SOFT, TEAL, RED, after, before, BED0, BED1 } from './_y47.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const C = K.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { order: w('S5_1', 'order'), safety: w('S5_1', 'safety'), light: w('S5_1', 'light'), tradition: w('S5_1', 'tradition'), simplest: w('S5_1', 'simplest'),
    s2: tl.start('S5_2'), write: w('S5_2', 'write'), suggestions: w('S5_2', 'suggestions'), three: w('S5_2', 'three'), free: w('S5_2', 'free'), small: w('S5_2', 'small'), engineer: w('S5_2', 'engineer'),
    s3: tl.start('S5_3'), free3: w('S5_3', 'free'), moving: w('S5_3', 'moving'), clearing: w('S5_3', 'clearing'), opening: w('S5_3', 'opening'), many: w('S5_3', 'many'), need: w('S5_3', 'need') };
  const ORD = Object.assign({}, C.house, { s: 18.5, yaw: -0.48, fx: 15, fy: 20, tx: 1200 }), TRAY = Object.assign({}, C.entrance, { s: 36, yaw: -0.4, pitch: 0.78, fx: 11.0, fy: 12.0, fz: 1.2 });
  const REP = Object.assign({}, C.house, { s: 24, yaw: -0.44, pitch: 0.84, fx: 14.5, fy: 19, tx: 1220 });
  const keys = [HOLD(from + 1.0, Object.assign({}, ORD, { yaw: -0.4 })), HOLD(B.s2 - 0.3, ORD), HOLD(B.s2 + 1.0, TRAY), HOLD(B.s3 - 0.2, Object.assign({}, TRAY, { yaw: -0.5 })),
    HOLD(B.s3 + 1.2, REP), HOLD(to + 0.4, Object.assign({}, REP, { yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; after(K, 3); K.compass.set(0); const f = 1 - P(t, to - 0.6, to);
    K.dining.set(1 - P(t, B.s2 - 0.6, B.s2));
    // the order echoed in the house
    K.struct.glow(0.7 * U.win(t, B.safety - 0.2, B.light, 0.3), TEAL); K.light.living(U.win(t, B.light - 0.2, B.tradition, 0.3)); K.light.study(U.win(t, B.light - 0.2, B.tradition, 0.3), '#FFE6BC');
    K.compass.north(2 * Math.PI * env.smooth(P(t, B.tradition - 0.3, B.simplest + 0.6)));
    // trays + cards
    K.trays.set(P(t, B.write - 0.3, B.suggestions + 0.6) * f, 5.6, 11.2, 4.7, K.ZF);
    K.trays.notes([3 * P(t, B.suggestions, B.free), 3 * P(t, B.free - 0.2, B.small + 0.3), 3 * P(t, B.small, B.engineer + 0.2)], [1, 1, 1]);
    K.trays.glow(0, U.win(t, B.free - 0.2, B.free + 0.6, 0.2) + P(t, B.free3 - 0.2, B.free3 + 0.3), BRAND.orange); K.trays.glow(2, 0.6 * P(t, B.engineer - 0.2, B.engineer + 0.3), TEAL);
    K.trays.lock(P(t, B.many - 0.3, B.many + 0.3) * f);
    // quick replays of the free remedies
    if (t > B.moving - 0.8) { const u = env.smooth(P(t, B.moving - 0.2, B.moving + 0.9)); K.bed.place(U.lerp(BED0[0], BED1[0], u), U.lerp(BED0[1], BED1[1], u), U.lerp(BED0[2], BED1[2], u)); }
    if (t > B.moving - 0.8) { K.clutter.set(P(t, B.clearing - 0.3, B.clearing + 1.1)); }
    if (t > B.moving - 0.8) { K.curtain.set(env.smooth(P(t, B.opening - 0.2, B.opening + 0.7))); K.light.living(P(t, B.opening, B.opening + 0.8)); }
    K.heavy.glow(0); K.roomsApi.floor('bedroom', 0.7 * U.win(t, B.moving - 0.2, B.moving + 1.4, 0.3), BRAND.orange, 0.35); K.roomsApi.floor('entrance', 0.7 * U.win(t, B.clearing - 0.2, B.clearing + 1.4, 0.3), BRAND.orange, 0.35); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 5, 'Balance', from + 0.4);
    const a1 = P(t, B.safety - 0.4, B.safety) * (1 - P(t, B.s2 - 0.4, B.s2));
    checklist(env, 'A SIMPLE ORDER', [['Safety and structure', B.safety], ['Light, air and dryness', B.light], ['Your family\u2019s tradition', B.tradition]], t, a1);
    const a2 = P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'SORT THE SUGGESTIONS', ['Free · small ·', ['needs the engineer', TEAL]], a2, { size: 44 });
    const a3 = P(t, B.s3 - 0.2, B.s3 + 0.2) * f; card(env, 'DO THE FREE ONES FIRST', [['Move · clear · open', BRAND.orange], t > B.many - 0.3 ? 'often that\u2019s all it takes' : ''], a3, { size: 44 }); }
  return { from, to, keys, update, draw, words: ['order', 'safety', 'structure', 'light', 'air', 'dryness', 'tradition', 'simplest', 'suggestions', 'three', 'free', 'small', 'engineer', 'moving', 'furniture', 'clearing', 'corners', 'opening', 'windows', 'need'] };
};
