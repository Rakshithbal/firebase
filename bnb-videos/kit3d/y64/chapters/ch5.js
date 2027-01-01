// Y64 chapter 5 — Check every load (S5_1–S5_3). A plain tipper truck (blank name board) tips a first load (fine); it leaves and comes back with
// another load: stones and a root show in red on the new heap; a jar check runs beside it. Then storage: a heap on muddy ground next to a drain
// flashes red, then sits on a clean hard base (teal edge), away from the drain.
// [VERIFY: on-site delivery checks for sand; storing sand on a clean base away from drains — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), first: w('S5_1', 'first'), good: w('S5_1', 'good'), fifth: w('S5_1', 'fifth'), every: w('S5_1', 'every'), arrives: w('S5_1', 'arrives'),
    s2: tl.start('S5_2'), matches: w('S5_2', 'matches'), mud: w('S5_2', 'mud'), stones: w('S5_2', 'stones'), roots: w('S5_2', 'roots'), dust: w('S5_2', 'dust'), jar: w('S5_2', 'jar'), off: w('S5_2', 'off'),
    s3: tl.start('S5_3'), clean: w('S5_3', 'clean'), drains: w('S5_3', 'drains'), soil: w('S5_3', 'soil') };
  const Y1 = 9, Y2 = 19, TX = 11, D1 = [TX + 8.9, Y1], D2 = [TX + 8.9, Y2], JR = [26.6, 12.6], ST = [11, 13.5];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.truck, { s: 28, fy: 13, yaw: -0.55 })), HOLD(B.first + 0.3, Object.assign({}, K.truck, { s: 38, fx: 17, fy: Y1 + 1, yaw: -0.3 })),
    HOLD(B.fifth - 0.2, Object.assign({}, K.truck, { s: 35, fx: 17, fy: 14, yaw: -0.2 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.truck, { s: 58, fx: 21, fy: Y2 - 1, fz: 1.8, yaw: -0.35 })), HOLD(B.stones - 0.2, Object.assign({}, K.truck, { s: 81, fx: D2[0], fy: D2[1], fz: 1.6, yaw: -0.25 })),
    HOLD(B.jar - 0.3, Object.assign({}, K.truck, { s: 67, fx: 24, fy: 15.5, fz: 2.0, yaw: -0.2 })),
    HOLD(B.s3 + 0.1, Object.assign({}, K.truck, { s: 58, fx: 8.5, fy: ST[1], fz: 1.4, yaw: -0.35 })), HOLD(to + 0.5, Object.assign({}, K.truck, { s: 64, fx: 8.5, fy: ST[1], fz: 1.4, yaw: -0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const store = P(t, B.s3 - 0.5, B.s3);
    // first load: arrives, tips, leaves
    const a1 = P(t, from, B.first), tip1 = P(t, B.first, B.good + 0.4), lv1 = P(t, B.fifth - 0.2, B.every + 0.4);
    // second load arrives while the first truck is away
    const a2 = P(t, B.every + 0.2, B.s2 + 0.4), tip2 = P(t, B.s2 + 0.4, B.matches + 0.8), lv2 = P(t, B.jar - 0.4, B.off + 0.4);
    if (lv1 < 1) S.truck.set(1, TX, Y1, a1, tip1 * (1 - lv1), 1 - P(t, B.first + 0.5, B.good + 0.6), lv1);
    else if (a2 > 0 && lv2 < 1) S.truck.set(1, TX, Y2, a2, tip2 * (1 - lv2), 1 - P(t, B.s2 + 0.9, B.matches + 1.0), lv2);
    S.dump1.set(P(t, B.first + 0.5, B.good + 0.6) * (1 - store), ...D1, 0, 1, P(t, B.good - 0.2, B.good + 0.1) * (1 - P(t, B.fifth - 0.3, B.fifth)) * 0.4, TEAL);
    S.dump2.set(P(t, B.s2 + 0.9, B.matches + 1.0) * (1 - store), ...D2);
    S.junk.set(P(t, B.stones - 0.3, B.stones + 0.2) * (1 - store), D2[0], D2[1]);
    S.jarA.set(P(t, B.jar - 0.3, B.jar + 0.3) * (1 - store), ...JR, { t, fill: 1, wat: 1, settle: 1, silt: 0.55, red: P(t, B.off - 0.2, B.off + 0.2) });
    // storage: heap on mud (red) → clean hard base (teal), away from the drain
    const onBase = P(t, B.clean - 0.3, B.clean + 0.3), mudA = store * (1 - onBase);
    S.drain.set(store, 2.0, ST[1]);
    S.mud.set(mudA, ...ST); S.base.set(onBase, ...ST);
    S.heapM.set(store, ST[0], ST[1], onBase * S.base.TOP, 1 - 0.18 * mudA, mudA * P(t, B.s3, B.s3 + 0.3) + P(t, B.soil - 0.3, B.soil) * 0, RED);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Check every load', from + 0.4);
    note(env, P(t, B.first - 0.4, B.first) * (1 - P(t, B.s2 - 0.3, B.s2)), 'EVERY DELIVERY', [['the first load might be good', INK], ['the fifth might not be', '#FFD2CA', P(t, B.fifth - 0.3, B.fifth)]], { w: 600 });
    chip(env, 'load 1', S.dump1.top(), P(t, B.good - 0.2, B.good + 0.1) * (1 - P(t, B.s2 - 0.5, B.s2 - 0.2)), TEAL, 10, 24);
    note(env, P(t, B.s2 - 0.3, B.s2 + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WHEN IT ARRIVES', [['does it match the order?', INK, P(t, B.matches - 0.3, B.matches)], ['mud · stones · roots · dust', '#FFD2CA', P(t, B.stones - 0.3, B.stones)]], { w: 600 });
    chip(env, 'stones · a root', S.dump2.top(), P(t, B.roots - 0.2, B.roots + 0.1) * (1 - P(t, B.s3 - 0.5, B.s3 - 0.2)), RED, 10, 24);
    chip(env, 'quick jar check', S.jarA.top(), P(t, B.jar, B.jar + 0.3) * (1 - P(t, B.s3 - 0.5, B.s3 - 0.2)), BRAND.orange, 10, 24);
    chip(env, 'soil mixes in', S.heapM.top(), P(t, B.s3 + 0.1, B.s3 + 0.4) * (1 - P(t, B.clean - 0.4, B.clean - 0.1)), RED, 10, 24);
    note(env, P(t, B.clean - 0.4, B.clean) * f, 'THEN', [['tip it onto a clean, hard base', TEAL], ['away from drains', INK, P(t, B.drains - 0.3, B.drains)]], { w: 600 });
    chip(env, 'away from the drain', S.drain.pt(), P(t, B.drains, B.drains + 0.3) * f, '#2F5F92', 20, 22);
  }
  return { from, to, keys, update, draw, words: ['first', 'fifth', 'every', 'matches', 'mud', 'stones', 'roots', 'dust', 'jar', 'clean', 'drains'] };
};
