// Y17 chapter 1 — What a 3BHK needs (S1_1–S1_8). A 3D checklist board rises behind B and ticks item by item while sand room blocks drop into B
// (bedrooms ×3, living, kitchen + dining, bathrooms, storage, utility; "light and air" = B's windows glow). Three family tags float over B's bedrooms;
// C's upper floor lifts and the ELDERS / GUESTS tag lands on C's ground-floor bedroom next to the toilet (orange); CHILDREN goes upstairs.
// Narrow plot = rooms one behind the other (A), wider plot = side by side (B). No sizes.
import { glass, chip, TEAL, GREY, W } from './_y17.js';
export default (env) => {
  const { U, tl, O, BRAND, INK, K, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const s1 = tl.start('S1_1'), s2 = tl.start('S1_2'), s4 = tl.start('S1_4'), s5 = tl.start('S1_5'), s6 = tl.start('S1_6'), s7 = tl.start('S1_7'), s8 = tl.start('S1_8');
  const TK = [w('S1_2', 'bedrooms'), w('S1_2', 'living'), w('S1_2', 'kitchen'), w('S1_2', 'bathrooms'), w('S1_3', 'storage'), w('S1_3', 'utility'), w('S1_3', 'light')];
  const BL = ['bed', 'living', 'kitchen', 'bath', 'store', 'util'];
  const F = [w('S1_4', 'parents'), w('S1_4', 'children'), w('S1_4', 'elders')];
  const B = { ground: w('S1_5', 'ground'), toilet: w('S1_5', 'toilet'), steps: w('S1_5', 'steps'), kids: w('S1_6', "children's"), up: w('S1_6', 'upstairs'), study: w('S1_6', 'study'),
    narrow: w('S1_7', 'narrow'), line: w('S1_7', 'line'), wider: w('S1_7', 'wider'), side: w('S1_7', 'side'), neither: w('S1_8', 'neither') };
  const C = K.cams, listB = { s: 25, yaw: -0.2, pitch: 0.72, tx: 1180, ty: 600, fx: 41, fy: 36, fz: 7 }, tags = { s: 19, yaw: -0.32, pitch: 0.92, tx: 1150, ty: 600, fx: 44, fy: 22, fz: 5 };
  const cUp = Object.assign({}, C.Cup);
  const keys = [HOLD(from + 0.6, C.list), HOLD(s2 + 0.6, C.list), HOLD(s2 + 2.0, listB), HOLD(s4 - 0.2, Object.assign({}, listB, { yaw: -0.36 })), HOLD(s4 + 1.0, tags),
    HOLD(s5 + 0.2, Object.assign({}, tags, { yaw: -0.45 })), HOLD(s5 + 1.5, cUp), HOLD(s7 - 0.3, Object.assign({}, cUp, { yaw: -0.8 })), HOLD(s7 + 1.0, Object.assign({}, C.wide, { s: 14 })),
    HOLD(s8, Object.assign({}, C.wide, { s: 14.2, yaw: -0.3 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 14.6, yaw: -0.25, pitch: 1.05 }))];
  const inWin = (t) => t >= from && t < to;
  const n = (t) => TK.filter((x) => t >= x).length;
  const lerp3 = (a, b, k) => a.map((v, i) => U.lerp(v, b[i], k));
  const tagPos = [[31, 10, 8], [31, 30, 8], [51, 12, 8]];
  function update(t) {
    if (!inWin(t)) return;
    const bo = P(t, s1 - 0.3, s1 + 0.6) * (1 - P(t, s4 + 0.4, s4 + 1.2)); const k = n(t); K.checklist.set(bo, k, k - 1);
    const bf = 1 - P(t, s4 - 0.6, s4 + 0.2); BL.forEach((nm, i) => K.blockSet(nm, P(t, TK[i] - 0.1, TK[i] + 0.6) * bf));
    K.houses[1].glowWindows(0.9 * P(t, TK[6], TK[6] + 0.4) * (1 - P(t, s4 - 0.5, s4)));
    // family tags: appear over B's bedrooms; elder → C ground bedroom (C upper lifted), children → C upper back bedroom
    const lift = P(t, s5 - 0.2, s5 + 1.4) * (1 - P(t, s7 - 0.2, s7 + 0.8)); K.house.lift(lift);
    const fo = 1 - P(t, s7 - 0.4, s7);
    const eK = U.easeInOut(P(t, B.ground - 0.2, B.ground + 1.0)), cK = U.easeInOut(P(t, B.up - 0.6, B.up + 0.4));
    K.family.set(0, P(t, F[0] - 0.2, F[0] + 0.3) * (1 - P(t, s5 - 0.3, s5 + 0.2)), tagPos[0]);
    K.family.set(1, P(t, F[1] - 0.2, F[1] + 0.3) * fo, lerp3(tagPos[1], K.house.up(10, 33, 7.5), cK));
    K.family.set(2, P(t, F[2] - 0.2, F[2] + 0.3) * fo, lerp3(tagPos[2], [72, 33, 7.2], eK), P(t, B.ground + 0.6, B.ground + 0.9));
    K.zones.cBed.set(P(t, B.ground + 0.5, B.ground + 1.0) * fo, 0.5); K.zones.cToilet.set(P(t, B.toilet - 0.2, B.toilet + 0.3) * fo * (1 - P(t, s6 - 0.2, s6 + 0.2)), 0.45);
    K.zones.cUpBeds2.set(P(t, B.up - 0.2, B.up + 0.4) * fo, 0.45);
    // narrow vs wide
    const nw = 1 - P(t, to - 0.5, to);
    K.zones.aLine.set(P(t, B.narrow - 0.2, B.narrow + 0.3) * nw, 0.3); K.paths.A.set(P(t, B.line - 0.3, B.line + 1.2), nw);
    K.zones.bWide.set(P(t, B.wider - 0.2, B.wider + 0.3) * nw, 0.3); K.paths.B.set(P(t, B.side - 0.4, B.side + 0.8), nw); K.paths.B2.set(P(t, B.side, B.side + 0.8), nw);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What a 3BHK needs', from + 0.4);
    glass(env, 'START WITH', 'a list, not a drawing', null, P(t, s1 + 0.3, s1 + 0.7) * (1 - P(t, s2 + 1.2, s2 + 1.6)), { y: 320 });
    glass(env, 'WHO IS EACH BEDROOM FOR?', 'parents \u00B7 children', 'elders or guests', P(t, s4 + 0.1, s4 + 0.5) * (1 - P(t, s5 + 0.6, s5 + 1.0)), { y: 300 });
    const ea = P(t, B.ground, B.ground + 0.4) * (1 - P(t, s6 - 0.3, s6 + 0.1));
    glass(env, 'ELDER\u2019S ROOM \u00B7 USUALLY', 'ground floor, near a toilet', 'no steps', ea, { y: 300, c1: BRAND.orange, a2: P(t, B.steps - 0.3, B.steps + 0.1) });
    chip(env, 'close to a toilet', env.scrK(2, 16, 25.5, 6), P(t, B.toilet, B.toilet + 0.3) * (1 - P(t, s6 - 0.3, s6)), TEAL);
    const ka = P(t, B.kids + 0.4, B.kids + 0.8) * (1 - P(t, s7 - 0.4, s7));
    glass(env, 'CHILDREN\u2019S ROOMS', 'quieter: at the back or upstairs', 'a guest room can double as a study', ka, { y: 300, size: 40, a2: P(t, B.study - 0.5, B.study) });
    const ra = 1 - P(t, to - 0.5, to);
    chip(env, 'narrow plot: one behind the other', env.scrK(0, 10, -2.5, 0.5), P(t, B.line - 0.2, B.line + 0.2) * ra, BRAND.orange, 22);
    chip(env, 'wider plot: side by side', env.scrK(1, 16, -2.5, 0.5), P(t, B.side - 0.2, B.side + 0.2) * ra, BRAND.orange, 22);
    glass(env, 'NEITHER IS BETTER', 'they just need different plans', null, P(t, B.neither, B.neither + 0.4) * f, { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['list', 'bedrooms', 'storage', 'utility', 'light', 'elders', 'ground', 'toilet', 'narrow', 'wider', 'neither'] };
};
