// Y39 chapter 4 — Bedrooms (S4_1–S4_5). Living, kitchen, dining stand; the two Bedroom blocks rise at the south back under the high sun; the south
// floor warms; chajja slabs slide out over the south windows and their shadows cover the top of the glass (teal) — 3D board "chajja depth · ask
// your architect". Red beat: the sun drops west, the wide bedroom's big west window and wall glow hot. Teal beat: Stair, Toilet and Store blocks
// slide in along the west wall, the bedroom shrinks back and cools; the heat stays on the buffer's wall. Cross-ventilation arrows flow in one
// window and out of another in each bedroom. [VERIFY: chajja sizing/shading for south and west windows; west-side buffer — architect / engineer].
import { W, gcard, chip, win, blk, bare, FOOT, TEAL, RED, lerpR } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams, BH = E.BH;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { beds: w('S4_1', 'bedrooms'), back: w('S4_1', 'back'), gate: w('S4_1', 'gate'), south: w('S4_1', 'south'), quiet: w('S4_1', 'quiet'), more: w('S4_1', 'more'), shade: w('S4_1', 'shade'),
    s2: tl.start('S4_2'), chajjas: w('S4_2', 'chajjas'), high: w('S4_2', 'high'), glass: w('S4_2', 'glass'), letting: w('S4_2', 'letting'), ask: w('S4_2', 'ask'), deep: w('S4_2', 'deep'), window: w('S4_2', 'window'),
    s3: tl.start('S4_3'), west: w('S4_3', 'west'), big: w('S4_3', 'big'), warm: w('S4_3', 'warm'), evening: w('S4_3', 'evening'),
    s4: tl.start('S4_4'), heat: w('S4_4', 'heat'), stair: w('S4_4', 'staircase'), toilet: w('S4_4', 'toilet'), store: w('S4_4', 'store'), utility: w('S4_4', 'utility'), buffer: w('S4_4', 'buffer'), hot: w('S4_4', 'hot'), sleep: w('S4_4', 'sleep'),
    s5: tl.start('S4_5'), two: w('S4_5', 'two'), walls: w('S4_5', 'walls'), air: w('S4_5', 'air'), across: w('S4_5', 'across') };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 12.5, yaw: -0.4, pitch: 0.8, fy: 22 })), HOLD(B.gate, Object.assign({}, C.wide, { s: 12.5, yaw: -0.25, pitch: 0.8, fy: 22 })),
    HOLD(B.south + 0.5, Object.assign({}, C.back, { s: 15.5, fz: 7, pitch: 1.05 })), HOLD(B.shade, Object.assign({}, C.back, { s: 15.5, fz: 7, pitch: 1.05, yaw: Math.PI - 0.35 })),
    HOLD(B.chajjas, Object.assign({}, C.back, { s: 27, fy: 37, fx: 11.5, fz: 3.5, pitch: 1.2, yaw: Math.PI - 0.45 })), HOLD(B.letting + 0.3, Object.assign({}, C.back, { s: 27, fy: 37, fx: 11.5, fz: 3.5, pitch: 1.2, yaw: Math.PI - 0.25 })),
    HOLD(B.ask + 0.5, E.boardCam(E.boards.deep, { s: 30, yaw: Math.PI - 0.2, tx: 1150, ty: 520 })), HOLD(B.window + 0.4, E.boardCam(E.boards.deep, { s: 31, yaw: Math.PI - 0.08, tx: 1150, ty: 520 })),
    HOLD(B.west + 0.6, Object.assign({}, C.west, { s: 19, fz: 5, fy: 31, pitch: 1.15 })), HOLD(B.evening + 0.3, Object.assign({}, C.west, { s: 20, fz: 5, fy: 31, pitch: 1.15, yaw: -1.35 })),
    HOLD(B.stair + 0.2, Object.assign({}, C.west, { s: 19, pitch: 1.0, yaw: -1.1, fy: 30 })), HOLD(B.sleep + 0.4, Object.assign({}, C.west, { s: 19, pitch: 1.0, yaw: -0.95, fy: 30 })),
    HOLD(B.two + 0.3, Object.assign({}, C.top, { s: 16.5, fy: 33, fx: 13, yaw: -0.15, pitch: 0.5 })), HOLD(to + 0.3, Object.assign({}, C.top, { s: 16.5, fy: 33, fx: 13, yaw: 0.0, pitch: 0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); E.door.set(18, 1); E.porch.set(1, 1); E.car.set(1, 9, 8.8); E.desk.set(1, 1); E.plumbing.set(1, 1, 1);
    ['living', 'kitchen', 'dining'].forEach((k) => blk(E, k, 1));
    blk(E, 'bed1', 1, U.lerp(FOOT, 1, U.easeInOut(pr(t, B.beds - 0.2, B.beds + 0.8))));
    const fix = U.easeInOut(pr(t, B.stair - 0.3, B.store + 0.5));
    blk(E, 'bed2', 1, U.lerp(FOOT, 1, U.easeInOut(pr(t, B.beds, B.beds + 1.0))), [0, 0], lerpR(E.ROOMS.bed2.wide, E.ROOMS.bed2.r, fix));
    blk(E, 'stair', pr(t, B.stair - 0.4, B.stair + 0.4), 1, [9, 0]); blk(E, 'toilet', pr(t, B.toilet - 0.4, B.toilet + 0.4), 1, [9, 0]); blk(E, 'store', pr(t, B.store - 0.4, B.store + 0.4), 1, [9, 0]);
    // sun: high over the back, then low in the west
    const su = U.lerp(0.5, 0.9, pr(t, B.west - 0.6, B.big)), sa = win(env, t, from + 0.4, B.s4 + 0.4, 0.8);
    E.sun.arc(sa); E.sun.ball(su, sa); env.sunTo(su, sa * 0.85);
    E.tints.south.set(0.4 * win(env, t, B.south - 0.2, B.s2 + 1.0, 0.5));
    const ch = pr(t, B.chajjas - 0.5, B.chajjas + 0.4); E.chajja.set(ch, ['bed1S', 'bed2S'], win(env, t, B.chajjas, B.ask, 0.5));
    const cov = 0.55 * pr(t, B.high - 0.3, B.glass + 0.2); E.wins.bed1S.shadow(cov); E.wins.bed2S.shadow(cov);
    const lightIn = win(env, t, B.letting - 0.3, B.ask + 0.4); E.wins.bed1S.glow(0.6 * lightIn, '#FFE3B0'); E.wins.bed2S.glow(0.6 * lightIn, '#FFE3B0');
    E.boards.deep.set(pr(t, B.ask - 0.3, B.ask + 0.2) * (1 - pr(t, B.s3 - 0.2, B.s3 + 0.2)));
    // red: big west window + hot wall; teal: buffer blocks take the west wall
    const hot = pr(t, B.big - 0.3, B.warm + 0.3) * (1 - fix);
    E.wins.bed2W.on = fix < 0.5 ? 1 : 0; E.wins.bed2W.glow(hot, '#FF5A2A'); E.blocks.bed2.glow(0.9 * hot, RED);
    E.westHeat.set(0.85 * pr(t, B.west, B.warm) * (1 - pr(t, B.s5, B.s5 + 0.8)), U.lerp(28.65, 23.15, fix), 37.85, '#FF5A2A'); if (fix > 0.5) E.westHeat.set(0.45 * pr(t, B.west, B.warm) * (1 - pr(t, B.s5, B.s5 + 0.8)), 23.15, 37.85, '#FFB347');
    const bufG = win(env, t, B.buffer - 0.4, B.s5 + 0.3); ['stair', 'toilet', 'store'].forEach((k) => E.blocks[k].glow(0.7 * bufG, TEAL)); E.blocks.bed2.glow(Math.max(0.9 * hot, 0.5 * win(env, t, B.sleep - 0.3, B.s5 + 0.2)), hot > 0.05 ? RED : TEAL);
    // two openings → cross ventilation
    const two = win(env, t, B.two - 0.3, to + 0.5); ['bed1S', 'bed1E', 'bed2S', 'bed2N'].forEach((k) => E.wins[k].glow(Math.max(lightIn * 0.6, 0.9 * two), '#BFF3EC'));
    const ar = pr(t, B.air - 0.4, B.across + 0.6);
    E.arrow.set(2, ar, [-2.5, 31.5, BH + 0.5], [7.5, 41.5, BH + 0.5], TEAL, 1.1); E.arrow.set(3, pr(t, B.air - 0.1, B.across + 0.9), [16.2, 25.5, BH + 0.5], [16.6, 41.5, BH + 0.5], TEAL, 1.1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'The bedrooms', from + 0.4);
    const ba = win(env, t, B.beds - 0.2, B.s2) * f;
    gcard(env, ba, 'BEDROOMS AT THE BACK', [['away from the road and gate', INK], ['the south side: quiet,', INK, pr(t, B.south - 0.3, B.south)], ['but more sun · so shade it', BRAND.orange, pr(t, B.more - 0.3, B.more)]], { size: 42 });
    const ca = win(env, t, B.s2, B.ask) * f;
    gcard(env, ca, 'CHAJJAS', [['sunshades over the windows', INK], ['keep the high sun off the glass', TEAL, pr(t, B.high - 0.3, B.high)], ['and still let light in', INK, pr(t, B.letting - 0.3, B.letting)]], { size: 42 });
    chip(env, 'chajja', [7.5, 39.6, 5.2], win(env, t, B.chajjas + 0.3, B.ask) * f, TEAL, 24);
    const ra = win(env, t, B.west - 0.2, B.s4 + 0.2) * f;
    gcard(env, ra, 'WATCH THE WEST', [['a big west window can stay', INK], ['warm late into the evening', RED, pr(t, B.warm - 0.4, B.warm)]], { size: 44, kc: '#FF8A7A' });
    chip(env, 'big west window', [27.3, 33, 5.0], win(env, t, B.big, B.s4 + 0.2) * f, RED, 24);
    const ta = win(env, t, B.s4 + 0.2, B.s5) * f;
    gcard(env, ta, 'GIVE THE WEST TO', [['stair · toilet · store · utility', TEAL, pr(t, B.stair - 0.3, B.stair)], ['a buffer between the hot wall', INK, pr(t, B.buffer - 0.3, B.buffer)], ['and the rooms you sleep in', INK, pr(t, B.sleep - 0.6, B.sleep)]], { size: 42, kc: '#9FE3D6' });
    chip(env, 'buffer', [24, 26, 6.2], win(env, t, B.buffer, B.s5) * f, TEAL, 26);
    const va = win(env, t, B.s5, to) * f;
    gcard(env, va, 'EVERY BEDROOM', [['two openings, on different walls', INK], ['so air moves across the room', TEAL, pr(t, B.air - 0.3, B.air)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['bedrooms', 'back', 'south', 'shade', 'chajjas', 'west', 'warm', 'staircase', 'toilet', 'store', 'buffer', 'two', 'air'] };
};
