// Y39 chapter 6 — Close (S6_1–S6_2). The finished example house (roof with the open light shaft, chajjas, railing, tree, west buffer) on the tile,
// a slow orbit; the sun arc sweeps once more; each phrase lights its idea: living windows (cool), the kitchen's morning shaft (orange), the
// chajjas (teal), the west buffer (teal). The checklist 3D board on the road, then "confirm with your local authority"; the framework's end card.
import { W, gcard, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E, T } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const B = { soft: w('S6_1', 'soft'), living: w('S6_1', 'living'), kitchen: w('S6_1', 'kitchen'), morning: w('S6_1', 'morning'), shade: w('S6_1', 'shade'), back: w('S6_1', 'back'), west: w('S6_1', 'west'), buffer: w('S6_1', 'buffer'),
    s2: tl.start('S6_2'), arch: w('S6_2', 'architect'), confirm: w('S6_2', 'confirm'), auth: w('S6_2', 'authority') };
  const keys = [HOLD(from + 0.9, Object.assign({}, C.hero, { s: 11, yaw: -0.85 })), HOLD(B.kitchen, Object.assign({}, C.hero, { s: 11.5, yaw: -0.55 })),
    HOLD(B.buffer + 0.2, Object.assign({}, C.hero, { s: 11.5, yaw: -0.25 })), HOLD(B.s2 + 0.9, E.boardCam(E.boards.check, { s: 30, yaw: -0.2, tx: 1260, ty: 520 })),
    HOLD(B.auth - 0.6, E.boardCam(E.boards.check, { s: 31, yaw: -0.05, tx: 1260, ty: 520 })), HOLD(to, Object.assign({}, C.hero, { s: 10.5, yaw: -0.4 }))];
  function update(t) {
    if (t < from || t >= to + 2) return;
    E.roof.set(1); E.roof.shaft(1, 0.8); E.roof.finish(0.6); E.chajja.set(1, ['bed1S', 'bed2S'], win(env, t, B.shade - 0.2, B.s2, 0.5)); E.wins.bed1S.shadow(0.5); E.wins.bed2S.shadow(0.5);
    E.gate.tall(0, 1); E.tree.set(1, 1);
    const sa = win(env, t, from + 0.2, B.s2 + 0.6, 0.8), su = U.lerp(0.05, 0.95, pr(t, from + 0.5, B.buffer)); E.sun.arc(sa); E.sun.ball(su, sa); env.sunTo(su, 0.6 * sa);
    const lv = win(env, t, B.soft - 0.3, B.s2 + 0.4, 0.5); E.wins.livN.glow(lv); E.wins.livN3.glow(lv); E.tints.north.set(0.4 * lv);
    E.shaft.set(win(env, t, B.morning - 0.4, B.s2 + 0.4, 0.5)); E.wins.kitE.glow(win(env, t, B.morning - 0.4, B.s2 + 0.4, 0.5), '#FFD9A0');
    ['stair', 'toilet', 'store'].forEach((k) => E.blocks[k].glow(0.7 * win(env, t, B.west - 0.2, B.s2 + 0.4, 0.5), TEAL));
    E.boards.check.set(pr(t, B.s2 + 0.3, B.s2 + 0.8) * (1 - pr(t, to - 2.6, to - 2.1)));
  }
  function draw(t) {
    if (t < from || t >= to) return; const f = 1 - pr(t, to - 0.8, to - 0.2);
    const da = win(env, t, B.soft - 0.3, B.s2 + 0.3) * f;
    gcard(env, da, 'ON A NORTH-FACING PLOT', [['soft north light → living', INK, pr(t, B.living - 0.3, B.living)], ['morning sun → kitchen', BRAND.orange, pr(t, B.morning - 0.3, B.morning)], ['shade the back', TEAL, pr(t, B.shade - 0.3, B.shade)], ['west as a buffer', TEAL, pr(t, B.buffer - 0.5, B.buffer)]], { size: 42 });
    const ca = win(env, t, B.arch - 0.3, to) * f;
    gcard(env, ca, 'BEFORE YOU BUILD', ['take these ideas to your', 'architect and engineer', ['confirm the final plan', BRAND.orange, pr(t, B.confirm - 0.4, B.confirm)], ['with your local authority', BRAND.orange, pr(t, B.auth - 0.6, B.auth)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['soft', 'living', 'kitchen', 'morning', 'shade', 'buffer', 'architect', 'engineer', 'authority'] };
};
