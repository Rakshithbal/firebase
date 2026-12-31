// Y46 chapter 6 — Close (S6_1–S6_2). The finished example house (verandah, front rooms, middle dining, courtyard roof, bedrooms with north /
// south windows, the west buffer, fins, pergola, tree) on the tile; a slow orbit; the day dial turns from morning to afternoon once while the
// sun sweeps; each phrase lights its idea: the morning front (gold rays), the verandah (teal), the daytime rooms (soft), the bedroom windows off
// the west (teal), the buffer + fins (teal). The checklist 3D board on the road, then "confirm with your local authority"; the framework's end card.
import { W, gcard, chip, win, finished, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E, T } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { welcome: w('S6_1', 'welcome'), front: w('S6_1', 'front'), verandah: w('S6_1', 'verandah'), daytime: w('S6_1', 'daytime'), forward: w('S6_1', 'forward'), turn: w('S6_1', 'turn'),
    west: w('S6_1', 'west'), stairs: w('S6_1', 'stairs'), shade: w('S6_1', 'shade'), heat: w('S6_1', 'heat'),
    s2: tl.start('S6_2'), arch: w('S6_2', 'architect'), confirm: w('S6_2', 'confirm'), auth: w('S6_2', 'authority') };
  const keys = [HOLD(from + 1.0, Object.assign({}, C.hero, { s: 14, yaw: -0.7, fy: 16 })), HOLD(B.daytime, Object.assign({}, C.hero, { s: 14, yaw: -0.95, fy: 18 })),
    HOLD(B.turn + 0.4, Object.assign({}, C.dial, { s: 14, yaw: -1.35, fx: 26, fy: 26, pitch: 1.0 })), HOLD(B.s2 - 0.2, Object.assign({}, C.dial, { s: 14, yaw: -1.5, fx: 26, fy: 26, pitch: 1.0 })),
    HOLD(B.s2 + 0.9, E.boardCam(E.boards.check, { s: 30, yaw: -0.4, tx: 1260, ty: 520 })), HOLD(B.auth - 0.6, E.boardCam(E.boards.check, { s: 31, yaw: -0.25, tx: 1260, ty: 520 })),
    HOLD(to, Object.assign({}, C.hero, { s: 12, yaw: -0.5 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    finished(E); E.tints.court.set(0.35);
    const su = U.lerp(0.08, 0.92, U.easeInOut(pr(t, from + 0.5, B.s2))); const sa = win(env, t, from + 0.2, B.s2 + 0.6, 0.8);
    E.sun.arc(0.5 * sa); E.sun.ball(su, sa, U.clamp((su - 0.45) / 0.4)); env.sunTo(su, 0.6 * sa);
    E.dial.set(pr(t, from + 0.2, from + 1.2) * (1 - pr(t, to - 2.6, to - 2.0))); E.dial.pointer(su, 1); E.dial.halves(su < 0.5 ? 0.7 : 0.1, su > 0.5 ? 0.7 : 0);
    E.rays.set(win(env, t, B.welcome - 0.3, B.daytime, 0.5), su, [[6, 7.5, 0.7], [9.5, 7.5, 0.7], [13, 7.5, 0.7], [21.1, E.HY0, 2.8]], E.GOLD, pr(t, B.welcome - 0.3, B.front + 0.4), 0.8);
    E.verandah.set(1, 1, win(env, t, B.verandah - 0.3, B.s2, 0.5));
    const dt = win(env, t, B.daytime - 0.3, B.s2, 0.5); ['living', 'kitchen', 'prayer', 'dining'].forEach((k) => E.blocks[k].glow(0.45 * dt, '#FFD27A'));
    const bw = win(env, t, B.turn - 0.3, B.s2 + 0.4, 0.5); E.wins.bed1S.glow(bw, '#BFEDE6'); E.wins.bed2N.glow(bw, '#BFEDE6'); E.wins.bed1S.frame(bw); E.wins.bed2N.frame(bw);
    const bu = win(env, t, B.stairs - 0.3, B.s2 + 0.4, 0.5); ['stair', 'toilet', 'store'].forEach((k) => E.blocks[k].glow(0.7 * bu, TEAL)); E.fins.set(1, bu);
    E.boards.check.set(pr(t, B.s2 + 0.3, B.s2 + 0.8) * (1 - pr(t, to - 2.6, to - 2.1)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    { const DP = E.dial.pos, da2 = win(env, t, B.turn - 0.2, B.s2) * f; chip(env, 'morning', [DP[0], DP[1] - 9.2, 9.5], da2, '#B8741E', 22); chip(env, 'afternoon', [DP[0], DP[1] + 9.2, 9.5], da2, '#D93A2B', 22); }
    const da = win(env, t, B.welcome - 0.3, B.s2 + 0.3) * f;
    gcard(env, da, 'ON AN EAST-FACING PLOT', [['morning at the front', BRAND.orange, pr(t, B.front - 0.3, B.front)], ['daytime rooms forward', INK, pr(t, B.forward - 0.3, B.forward)],
      ['bedroom windows off the west', TEAL, pr(t, B.west - 0.5, B.west)], ['stairs, toilets, shade take the heat', TEAL, pr(t, B.heat - 0.5, B.heat)]], { size: 40 });
    const ca = win(env, t, B.arch - 0.3, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your', 'architect and engineer', ['confirm the final plan', BRAND.orange, pr(t, B.confirm - 0.4, B.confirm)], ['with your local authority', BRAND.orange, pr(t, B.auth - 0.6, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['morning', 'front', 'verandah', 'daytime', 'west', 'stairs', 'toilets', 'shade', 'architect', 'engineer', 'authority'] };
};
