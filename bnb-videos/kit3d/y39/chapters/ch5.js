// Y39 chapter 5 — Five tips (S5_1–S5_7), counter "n / 5" top-right. One: a tall front wall rises in red in front of the living room and its windows
// dim → it lowers to a low wall with a teal railing and the windows light up. Two: the bedroom's window pair on opposite walls lights up, a breeze
// arrow goes in one and out of the other. Three: the roof slab drops on, the middle goes dark → the light-shaft cap slides away and a beam drops
// into the dining. Four: the sun sweeps over, the roof glows warm → a pale teal cool finish spreads. Five: the west wall glows → a tree grows by
// it and its shade covers the wall. Myth board (red) "North facing = no planning needed?" — the house shows a hot west room + a dark middle →
// flips to the teal board "The plan makes the home." [VERIFY: roof finishes / insulation — engineer; trees, pergolas, walls in the setback — local authority].
import { W, gcard, chip, win, blk, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams, BH = E.BH;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const S = [2, 3, 4, 5, 6].map((n) => tl.start('S5_' + n));
  const B = { five: w('S5_1', 'five'), tall: w('S5_2', 'tall'), shed: w('S5_2', 'shed'), best: w('S5_2', 'best'), light: w('S5_2', 'light'),
    pair: w('S5_3', 'pair'), opposite: w('S5_3', 'opposite'), breeze: w('S5_3', 'breeze'), out: w('S5_3', 'out'),
    deep: w('S5_4', 'deep'), shaft: w('S5_4', 'shaft'), court: w('S5_4', 'courtyard'), middle: w('S5_4', 'middle'),
    roof: w('S5_5', 'roof'), day: w('S5_5', 'day'), engineer: w('S5_5', 'engineer'), cooler: w('S5_5', 'cooler'), insul: w('S5_5', 'insulation'),
    rules: w('S5_6', 'rules'), tree: w('S5_6', 'tree'), pergola: w('S5_6', 'pergola'), west: w('S5_6', 'west'), shade: w('S5_6', 'shade'), wall: w('S5_6', 'wall'),
    s7: tl.start('S5_7'), myth: w('S5_7', 'myth'), matter: w('S5_7', 'matter'), hot: w('S5_7', 'hot'), dark: w('S5_7', 'dark'), unc: w('S5_7', 'uncomfortable'), plan: w('S5_7', 'plan', 1), home: w('S5_7', 'home') };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.front, { s: 16, yaw: -0.5, pitch: 0.85, fy: 10 })), HOLD(S[0] + 0.2, Object.assign({}, C.front, { s: 17, yaw: -0.4, pitch: 0.85, fy: 10 })),
    HOLD(B.tall, Object.assign({}, C.front, { s: 19, yaw: -0.3, pitch: 1.2, fx: 17, fy: 8, fz: 4 })), HOLD(S[1] - 0.3, Object.assign({}, C.front, { s: 19, yaw: -0.15, pitch: 1.2, fx: 17, fy: 8, fz: 4 })),
    HOLD(B.opposite, Object.assign({}, C.top, { s: 18, fx: 15, fy: 31, yaw: -0.25 })), HOLD(S[2] - 0.3, Object.assign({}, C.top, { s: 18, fx: 15, fy: 31, yaw: -0.1 })),
    HOLD(B.deep + 0.2, Object.assign({}, C.hero, { s: 14, yaw: -0.55, pitch: 1.0, fz: 4 })), HOLD(S[3] - 0.3, Object.assign({}, C.hero, { s: 15, yaw: -0.35, pitch: 1.05, fz: 4, fy: 22 })),
    HOLD(B.roof + 0.4, Object.assign({}, C.sky, { yaw: -0.3, pitch: 1.05 })), HOLD(S[4] - 0.3, Object.assign({}, C.sky, { yaw: -0.15, pitch: 1.05 })),
    HOLD(B.tree, Object.assign({}, C.west, { s: 19, fz: 5, fy: 26, pitch: 1.1, yaw: -1.2 })), HOLD(B.s7 - 0.3, Object.assign({}, C.west, { s: 19, fz: 5, fy: 26, pitch: 1.1, yaw: -1.05 })),
    HOLD(B.myth + 0.4, E.boardCam(E.boards.myth, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.matter + 0.3, E.boardCam(E.boards.myth, { s: 35, yaw: -0.1, tx: 1180, ty: 520 })),
    HOLD(B.hot, Object.assign({}, C.hero, { s: 12.5, yaw: -0.95, pitch: 0.95 })), HOLD(B.unc + 0.4, Object.assign({}, C.hero, { s: 12.5, yaw: -0.8, pitch: 0.95 })),
    HOLD(B.plan + 0.4, E.boardCam(E.boards.fact, { s: 34, yaw: -0.15, tx: 1180, ty: 520 })), HOLD(to + 0.3, E.boardCam(E.boards.fact, { s: 35, yaw: -0.05, tx: 1180, ty: 520 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // finished example house (kit defaults) + chajjas; each tip adds to it
    E.chajja.set(1, ['bed1S', 'bed2S']); E.wins.bed1S.shadow(0.5); E.wins.bed2S.shadow(0.5);
    let n = 0; S.forEach((s0) => { if (t >= s0) n++; }); env.counter(n, pr(t, S[0] - 0.3, S[0]) * (1 - pr(t, B.s7 - 0.4, B.s7)));
    // one: tall front wall → railing
    const tw = pr(t, B.tall - 0.3, B.tall + 0.5), down = pr(t, B.best - 0.6, B.best + 0.3);
    E.gate.tall(tw * (1 - down), pr(t, B.best - 0.2, B.light + 0.3)); E.gate.glow(0); const lw = tw > 0.01 ? down : 0.15;
    E.wins.livN.glow(lw * win(env, t, S[0], S[1] + 0.3)); E.wins.livN3.glow(lw * win(env, t, S[0], S[1] + 0.3));
    // two: window pair + breeze in / out
    const pw = win(env, t, B.pair - 0.2, S[2]); E.wins.bed2N.glow(pw, '#BFF3EC'); E.wins.bed2S.glow(pw, '#BFF3EC');
    E.arrow.set(0, pr(t, B.breeze - 0.4, B.out + 0.3) * (1 - pr(t, S[2] - 0.3, S[2])), [16.2, 24.5, BH + 0.5], [16.6, 42, BH + 0.5], TEAL, 1.2);
    // three: roof on, dark middle → light shaft opens
    const roofOn = pr(t, S[2] - 0.2, S[2] + 0.7); E.roof.set(roofOn);
    const sh = pr(t, B.shaft - 0.3, B.shaft + 0.6); const darkM = win(env, t, B.deep - 0.4, B.shaft + 0.3) + win(env, t, B.dark - 0.3, B.plan);
    const shOpen = sh * (1 - pr(t, B.dark - 0.5, B.dark)) + pr(t, B.plan - 0.2, B.plan + 0.5);
    E.roof.shaft(Math.min(1, shOpen), Math.min(1, shOpen)); E.roof.dark(Math.min(1, darkM));
    // four: sun sweep over the roof, roof glows warm → cool finish
    const sa = win(env, t, S[3] - 0.4, S[4] - 0.2, 0.6); E.sun.arc(sa); E.sun.ball(U.lerp(0.05, 0.95, pr(t, S[3], B.engineer)), sa); env.sunTo(U.lerp(0.05, 0.95, pr(t, S[3], B.engineer)), 0.7 * sa);
    const fin = pr(t, B.cooler - 0.3, B.insul + 0.4); E.roof.glow(pr(t, B.roof - 0.2, B.day + 0.3) * (1 - fin) * (1 - pr(t, S[4], S[4] + 0.6))); E.roof.finish(fin);
    // five: west wall heat → tree + shade
    const tr = pr(t, B.tree - 0.4, B.tree + 0.5), shd = pr(t, B.shade - 0.4, B.wall + 0.3);
    E.tree.set(tr, shd); E.westHeat.set(0.85 * win(env, t, S[4] - 0.2, B.s7 + 0.2) * (1 - 0.85 * shd) + 0.85 * win(env, t, B.hot - 0.3, B.plan) , 14.15, 37.85, '#FF7A2A');
    // myth beat: hot west + dark middle, then the plan fixes it
    E.boards.myth.set(pr(t, B.myth - 0.4, B.myth + 0.2) * (1 - pr(t, B.hot - 0.5, B.hot - 0.1)));
    E.boards.fact.set(pr(t, B.plan - 0.2, B.plan + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Five quick tips', from + 0.4);
    const L = [['ONE', 'keep the north front open', S[0], S[1]], ['TWO', 'pair windows on opposite walls', S[1], S[2]], ['THREE', 'a light shaft or courtyard', S[2], S[3]],
      ['FOUR', 'a cooler roof · ask your engineer', S[3], S[4]], ['FIVE', 'shade the west: tree or pergola', S[4], B.s7]];
    L.forEach(([k, s, a, b], i) => gcard(env, win(env, t, a + 0.1, b - 0.1) * f, 'TIP ' + k, [[s, INK]], { size: 44 }));
    chip(env, 'tall wall', [14, 0.3, 8.8], win(env, t, B.tall + 0.2, B.best - 0.5) * f, RED, 24); chip(env, 'low railing', [20, 0.3, 3.6], win(env, t, B.best + 0.3, S[1]) * f, TEAL, 24);
    chip(env, 'in', [16.2, 26, BH + 0.6], win(env, t, B.breeze, S[2]) * f, TEAL, 24); chip(env, 'out', [16.6, 41, BH + 0.6], win(env, t, B.out - 0.2, S[2]) * f, TEAL, 24);
    chip(env, 'dark middle', [15.7, 25.6, BH + 1.2], win(env, t, B.deep, B.shaft) * f, RED, 24); chip(env, 'light shaft', [15.7, 25.6, BH + 2.0], win(env, t, B.shaft + 0.3, S[3]) * f, BRAND.orange, 26);
    chip(env, 'cooler roof finish', [9, 33, BH + 1.2], win(env, t, B.cooler + 0.2, S[4]) * f, TEAL, 24);
    chip(env, 'shade on the west wall', [28.5, 24, 9.5], win(env, t, B.shade, B.s7) * f, TEAL, 24);
    const ma = win(env, t, B.hot - 0.2, B.plan) * f;
    gcard(env, ma, 'STILL UNCOMFORTABLE', [['a hot west bedroom', RED, pr(t, B.hot - 0.3, B.hot)], ['a dark middle', RED, pr(t, B.dark - 0.3, B.dark)]], { size: 44, kc: '#FF8A7A' });
  }
  return { from, to, keys, update, draw, words: ['tall', 'opposite', 'breeze', 'shaft', 'courtyard', 'roof', 'engineer', 'tree', 'west', 'myth', 'plan', 'home'] };
};
