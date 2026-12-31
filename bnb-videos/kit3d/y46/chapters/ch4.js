// Y46 chapter 4 — Bedrooms (S4_1–S4_4). The front of the house stands; two Bedroom blocks rise at the west back (deep, no buffer). Red beat: big
// west windows, the low west sun pours hot rays in; evening falls and the stored heat creeps from the west wall over the bedrooms; 3D board
// "bedrooms on the west · 1 turn the windows · 2 build a buffer · 3 shade the wall". Teal one (S4_2): the main windows light up on the south
// and north walls, the west windows shrink to small openings. Teal two (S4_3): the bedrooms step forward and Stair, Toilet and Store rise along
// the west wall; the heat stops at them. Teal three (S4_4): low side-on hot rays slip under a flat sunshade (red) → vertical fins rise and catch
// them, a creeper pergola and a tree follow. [VERIFY: low west sun, vertical fins / screens vs flat sunshades; west buffer rooms — architect;
// window positions in walls facing a side boundary — local authority].
import { W, gcard, chip, win, blk, bare, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { tricky: w('S4_1', 'tricky'), bedrooms: w('S4_1', 'bedrooms'), back: w('S4_1', 'back'), quiet: w('S4_1', 'quiet'), west: w('S4_1', 'west'), night: w('S4_1', 'night'), stored: w('S4_1', 'stored'),
    three: w('S4_1', 'three'), help: w('S4_1', 'help'),
    s2: tl.start('S4_2'), turn: w('S4_2', 'turn'), main: w('S4_2', 'main'), north: w('S4_2', 'north'), south: w('S4_2', 'south'), small: w('S4_2', 'small'), shaded: w('S4_2', 'shaded'),
    s3: tl.start('S4_3'), buffer: w('S4_3', 'buffer'), stair: w('S4_3', 'staircase'), store: w('S4_3', 'store'), wall: w('S4_3', 'wall'), heat: w('S4_3', 'heat'), bed: w('S4_3', 'bed'),
    s4: tl.start('S4_4'), shade: w('S4_4', 'shade'), low: w('S4_4', 'low'), side: w('S4_4', 'side'), flat: w('S4_4', 'flat'), stop: w('S4_4', 'stop'), fins: w('S4_4', 'fins'), screen: w('S4_4', 'screen'),
    creeper: w('S4_4', 'creeper'), trees: w('S4_4', 'trees'), more: w('S4_4', 'more'), arch: w('S4_4', 'architect') };
  const keys = [HOLD(from + 1.0, Object.assign({}, C.hero, { s: 11.5, yaw: -0.8, pitch: 0.95 })), HOLD(B.back, Object.assign({}, C.hero, { s: 11.5, yaw: -1.0, pitch: 0.95 })),
    HOLD(B.west + 0.3, Object.assign({}, C.north, { s: 20, yaw: -2.3, pitch: 1.0, fx: 16, fy: 33 })), HOLD(B.three - 0.4, Object.assign({}, C.north, { s: 20, yaw: -2.45, pitch: 1.0, fx: 16, fy: 33 })),
    HOLD(B.three + 0.4, E.boardCam(E.boards.three, { s: 30, yaw: -2.2, tx: 1150, ty: 520 })), HOLD(B.s2 + 0.2, E.boardCam(E.boards.three, { s: 31, yaw: -2.05, tx: 1150, ty: 520 })),
    HOLD(B.main + 0.2, Object.assign({}, C.north, { s: 19, yaw: -1.3, pitch: 1.0, fx: 18, fy: 30 })), HOLD(B.small - 0.3, Object.assign({}, C.north, { s: 19, yaw: -1.5, pitch: 1.0, fx: 18, fy: 30 })),
    HOLD(B.shaded + 0.3, Object.assign({}, C.north, { s: 19, yaw: -2.3, pitch: 1.0, fx: 15, fy: 33 })), HOLD(B.s3 + 0.4, Object.assign({}, C.north, { s: 19, yaw: -2.4, pitch: 1.0, fx: 15, fy: 33 })),
    HOLD(B.stair + 0.2, Object.assign({}, C.north, { s: 18, yaw: -2.25, pitch: 1.15, fx: 15, fy: 32 })), HOLD(B.bed + 0.3, Object.assign({}, C.north, { s: 18, yaw: -2.1, pitch: 1.15, fx: 15, fy: 32 })),
    HOLD(B.low - 0.6, Object.assign({}, C.north, { s: 28, yaw: -2.55, pitch: 0.85, fx: 22, fy: 37, fz: 3 })), HOLD(B.fins - 0.3, Object.assign({}, C.north, { s: 28, yaw: -2.65, pitch: 0.85, fx: 22, fy: 37, fz: 3 })),
    HOLD(B.creeper, Object.assign({}, C.north, { s: 18, yaw: -2.75, pitch: 0.95, fx: 15, fy: 36, fz: 4 })), HOLD(to + 0.3, Object.assign({}, C.north, { s: 18, yaw: -2.6, pitch: 0.95, fx: 15, fy: 36, fz: 4 }))];
  const FRONTR = ['living', 'prayer', 'kitchen', 'dining'], BUF = ['stair', 'toilet', 'store'];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); FRONTR.forEach((k) => blk(E, k, 1)); E.verandah.set(1, 1); E.door.set(12.5, 1);
    // bedrooms: deep (no buffer) → step forward for the buffer
    const bf = U.easeInOut(pr(t, B.buffer - 0.2, B.stair + 0.4));
    ['bed1', 'bed2'].forEach((k, i) => { const R0 = E.ROOMS[k].deep, R1 = E.ROOMS[k].r; blk(E, k, pr(t, B.bedrooms - 0.4 + i * 0.2, B.bedrooms + 0.3 + i * 0.2), 1, [0, 6], R0.map((v, j) => v + (R1[j] - v) * bf)); });
    BUF.forEach((k, i) => blk(E, k, pr(t, B.stair - 0.4 + i * 0.35, B.stair + 0.3 + i * 0.35), 1, [0, 7]));
    // west windows: big (red) → small and shaded (teal); main windows on the north / south walls light up
    const big = pr(t, B.west - 0.3, B.west + 0.2), shrink = U.easeInOut(pr(t, B.small - 0.4, B.small + 0.6));
    [['bed1W', 4.8, 13.2, 7.6, 10.4], ['bed2W', 16.8, 25.2, 19.6, 22.4]].forEach(([k, a, b, a2, b2]) => { const W2 = E.wins[k]; W2.on = big > 0.5 && bf < 0.5 ? 1 : 0;
      W2.span(U.lerp(a, a2, shrink), U.lerp(b, b2, shrink), U.lerp(1.0, 2.4, shrink), U.lerp(4.5, 4.0, shrink)); W2.glow((1 - shrink) * win(env, t, B.west, B.s2 + 0.6, 0.4), '#FFE2C8'); W2.frame(shrink); });
    const mw = win(env, t, B.main - 0.3, B.s3 + 0.4, 0.4); E.wins.bed1S.glow(mw, '#BFEDE6'); E.wins.bed2N.glow(mw, '#BFEDE6'); E.wins.bed1S.frame(mw); E.wins.bed2N.frame(mw);
    // the low west sun, hot rays in through the big windows; evening and the heat creeping over the bedrooms
    const u = U.lerp(0.88, 0.94, pr(t, B.west, B.s4)); const sunA = 1 - 0.85 * win(env, t, B.night - 0.4, B.s2 + 0.3, 0.6);
    E.sun.ball(u, sunA, 1); env.sunTo(u, 0.8 * sunA * pr(t, from, from + 1.2) * (1 - pr(t, to - 1.0, to)));
    env.night(0.7 * win(env, t, B.night - 0.4, B.s2 + 0.3, 0.6));
    const hr = win(env, t, B.west, B.night, 0.4);
    const heatIn = pr(t, B.night - 0.3, B.stored + 0.6) * (1 - 0.6 * shrink) * (1 - bf);
    ['bed1', 'bed2'].forEach((k) => { E.blocks[k].heat(heatIn + 0.6 * hr, U.lerp(0.2, 0.9, pr(t, B.night - 0.3, B.stored + 0.6))); E.blocks[k].glow(0.45 * heatIn, RED); });
    E.westHeat.set(Math.max(hr, pr(t, B.west, B.night)) * (1 - 0.5 * pr(t, B.fins, B.creeper)));
    BUF.forEach((k) => { E.blocks[k].glow(1.0 * win(env, t, B.heat - 0.4, B.s4 + 0.6, 0.4), TEAL); E.blocks[k].heat(0.7 * win(env, t, B.heat - 0.6, B.s4 + 0.2, 0.4), 0.7); });
    // teal three: low side-on rays slip under a flat sunshade (red), then fins rise and catch them; pergola + tree
    const sideA = win(env, t, B.low - 0.4, B.creeper, 0.4), finK = pr(t, B.fins - 0.3, B.fins + 0.9);
    E.wins.stW.on = pr(t, B.s4 - 0.6, B.s4) > 0.5 ? 1 : 0; E.wins.stW.span(20, 24, 1.6, 4.0); E.wins.stW.glow(sideA * (1 - finK), '#FF8A5A');
    E.chajja.set(pr(t, B.s4 - 0.4, B.s4 + 0.2), 'stW', win(env, t, B.flat - 0.2, B.fins, 0.3), RED);
    const endY = U.lerp(E.WY + 0.15, E.WY + 1.45, finK);
    if (sideA > 0.01) E.rays.set(sideA, u, [[20.6, endY, 2.2], [22, endY, 2.9], [23.4, endY, 2.0], [24.6, endY, 3.0]], E.HOT, pr(t, B.low - 0.4, B.side + 0.4), 1.0);
    else if (hr > 0.01) E.rays.set(hr, u, [[7, E.WY - 0.2, 2.5], [10.5, E.WY - 0.2, 3], [19, E.WY - 0.2, 2.5], [22.5, E.WY - 0.2, 3]], E.HOT, pr(t, B.west, B.west + 0.8));
    E.fins.set(finK, win(env, t, B.fins, B.creeper + 0.6, 0.4));
    E.pergola.set(pr(t, B.creeper - 0.5, B.creeper + 0.2), pr(t, B.creeper, B.creeper + 1.0)); E.tree.set(pr(t, B.trees - 0.3, B.trees + 0.4));
    E.boards.three.set(pr(t, B.three - 0.4, B.three + 0.1) * (1 - pr(t, B.main - 0.4, B.main)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Bedrooms', from + 0.4);
    const ba = win(env, t, B.bedrooms - 0.2, B.three - 0.4) * f;
    gcard(env, ba, 'BEDROOMS', [['usually go to the back', INK], ['here, the back is the west', RED, pr(t, B.west - 0.4, B.west)]], { size: 44, kc: '#FF9A8A' });
    chip(env, 'big west window', [21, E.WY + 0.3, 5.3], win(env, t, B.west + 0.2, B.three - 0.4) * f, RED, 24);
    const oa = win(env, t, B.s2, B.s3 - 0.1) * f;
    gcard(env, oa, '1 · TURN THE WINDOWS', [['main windows north or south', INK], ['west windows small, shaded', TEAL, pr(t, B.small - 0.4, B.small)]], { size: 42, kc: '#7FE0D6' });
    const ta = win(env, t, B.s3, B.s4 - 0.1) * f;
    gcard(env, ta, '2 · BUILD A BUFFER', [['stair, toilets, store', INK], ['along the west wall', TEAL, pr(t, B.wall - 0.4, B.wall)]], { size: 44, kc: '#7FE0D6' });
    const sa = win(env, t, B.s4, B.arch - 0.2) * f;
    gcard(env, sa, '3 · SHADE THE WALL', [['a flat sunshade may not stop', INK, 1], ['the low side sun', RED, pr(t, B.side - 0.3, B.side)], ['fins, screens, creepers, trees', TEAL, pr(t, B.fins - 0.3, B.fins)]], { size: 42, kc: '#7FE0D6' });
    chip(env, 'flat sunshade', [22, E.WY + 1.8, 5.2], win(env, t, B.flat - 0.2, B.fins) * f, RED, 24);
    chip(env, 'vertical fins', [21, E.WY + 1.2, 6.6], win(env, t, B.fins + 0.3, B.creeper) * f, TEAL, 24);
    const aa = win(env, t, B.arch - 0.2, to) * f;
    gcard(env, aa, 'ASK', [['your architect what suits', INK], ['your house', TEAL]], { size: 44, kc: '#7FE0D6' });
  }
  return { from, to, keys, update, draw, words: ['back', 'west', 'night', 'heat', 'turn', 'windows', 'north', 'south', 'buffer', 'wall', 'shade', 'fins', 'creeper', 'trees'] };
};
