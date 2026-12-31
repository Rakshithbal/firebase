// Y17 chapter 4 — Storage (S4_1–S4_4). On B one plain wall in each bedroom turns orange, then a wardrobe slides out of it; lofts with boxes appear
// above B's toilets and lobbies; on C (upper floor lifted) shelves fill the space by the stair; a utility nook (washing machine, buckets) opens beside
// B's kitchen. No sizes.
import { glass, chip, TEAL, GREY, W, win } from './_y17.js';
export default (env) => {
  const { U, tl, O, BRAND, K, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const s = (k) => tl.start('S4_' + k);
  const B = { plan: w('S4_1', 'plan'), paper: w('S4_1', 'paper'), mark: w('S4_2', 'mark'), ward: w('S4_2', 'wardrobe'), no: w('S4_2', 'no'), lofts: w('S4_3', 'lofts'), suit: w('S4_3', 'suitcases'),
    stair: w('S4_3', 'staircase'), store: w('S4_3', 'store'), util: w('S4_4', 'utility'), wash: w('S4_4', 'washing'), sight: w('S4_4', 'sight') };
  const C = K.cams, bAll = Object.assign({}, C.B, { s: 23, pitch: 1.12, yaw: -0.3 }), bLoft = { s: 27, yaw: -0.55, pitch: 0.95, tx: 1150, ty: 600, fx: 41, fy: 20, fz: 4.5 };
  const cStair = { s: 30, yaw: 0.35, pitch: 0.9, tx: 1160, ty: 620, fx: 73.5, fy: 18.5, fz: 2.5 }, bUtil = { s: 34, yaw: -0.25, pitch: 1.0, tx: 1180, ty: 580, fx: 44, fy: 32, fz: 1.5 };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.B, { s: 21 })), HOLD(s(2) - 0.2, Object.assign({}, C.B, { s: 21.5, yaw: -0.5 })), HOLD(s(2) + 1.0, bAll), HOLD(s(3) - 0.2, Object.assign({}, bAll, { yaw: -0.2 })),
    HOLD(s(3) + 1.0, bLoft), HOLD(B.stair - 0.6, Object.assign({}, bLoft, { yaw: -0.7 })), HOLD(B.stair + 0.8, cStair), HOLD(s(4) - 0.2, Object.assign({}, cStair, { yaw: 0.5 })),
    HOLD(s(4) + 1.0, bUtil), HOLD(to + 0.4, Object.assign({}, bUtil, { yaw: -0.4, s: 32 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    K.wardrobes.set(P(t, B.mark - 0.2, B.mark + 1.3) * (1 - P(t, B.ward + 0.3, B.ward + 1.6) * 0.0), P(t, B.ward - 0.3, B.ward + 1.6));
    K.lofts.set(P(t, B.lofts - 0.3, B.lofts + 1.2));
    K.house.lift(P(t, B.stair - 1.2, B.stair) * (1 - P(t, s(4) + 0.2, s(4) + 1.2))); K.stairStore.set(P(t, B.store - 0.6, B.store + 0.2));
    K.utility.set(P(t, B.util - 0.3, B.util + 1.0));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Storage', from + 0.4);
    glass(env, 'THREE BEDROOMS', 'plan storage on paper', 'not after you move in', win(U, t, B.plan - 0.2, s(2) + 0.2), { y: 300, c1: BRAND.orange, a2: P(t, B.paper + 0.2, B.paper + 0.6) });
    glass(env, 'BUILT-IN WARDROBE', 'a wall with no window', 'or door on it', win(U, t, s(2) + 0.6, s(3)), { y: 300, a2: P(t, B.no - 0.3, B.no) });
    chip(env, 'wardrobe wall', env.scr(...K.wardrobes.pos[0].slice(0, 2), 6.2), win(U, t, B.mark + 0.4, s(3) - 0.2), BRAND.orange);
    chip(env, 'lofts above bathrooms', env.scr(...K.lofts.pos[0].slice(0, 2), 6.6), win(U, t, B.lofts + 0.4, B.stair - 0.5), TEAL);
    glass(env, 'LOFTS', 'suitcases and seasonal things', null, win(U, t, B.lofts + 0.5, B.stair - 0.4), { y: 300 });
    glass(env, 'UNDER THE STAIRCASE', 'a store or shelves', null, win(U, t, B.stair + 0.4, s(4) + 0.1), { y: 300 });
    chip(env, 'store / shelves', env.scr(...K.stairStore.pos.slice(0, 2), 4.2), win(U, t, B.store, s(4) + 0.1), TEAL);
    glass(env, 'UTILITY AREA', 'near the kitchen', 'washing out of sight', P(t, B.util, B.util + 0.4) * f, { y: 300, a2: P(t, B.wash - 0.3, B.wash) });
    chip(env, 'utility', env.scr(...K.utility.pos.slice(0, 2), 5.2), P(t, B.util + 0.4, B.util + 0.8) * f, TEAL);
    chip(env, 'kitchen', env.scrK(1, 26, 33, 5.2), P(t, B.util + 0.7, B.util + 1.1) * f, GREY);
  }
  return { from, to, keys, update, draw, words: ['storage', 'paper', 'wall', 'wardrobe', 'lofts', 'staircase', 'store', 'utility'] };
};
