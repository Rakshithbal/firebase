// Y17 chapter 5 — Common mistakes (S5_1–S5_5). Counter 1–3 (top right). 1 on A: the middle bedroom loses its side window and turns red, then the teal fix
// (side window back + a light shaft). 2 on A: the red toilet door swings onto the dining table, then the teal lobby. 3 on B: a red path walks THROUGH the
// front bedroom to reach the back one, then a teal path from a short shared lobby. "Fix all three on paper, before the first brick."
import { glass, chip, pill, TEAL, GREY, RED, W, win } from './_y17.js';
export default (env) => {
  const { U, tl, O, BRAND, K, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const s = (k) => tl.start('S5_' + k);
  const B = { mid: w('S5_2', 'middle'), window: w('S5_2', 'window'), dark: w('S5_2', 'dark'), door: w('S5_3', 'door'), dining: w('S5_3', 'dining'), walk: w('S5_4', 'walking'), every: w('S5_4', 'every'),
    shared: w('S5_4', 'shared'), fix: w('S5_5', 'fix'), brick: w('S5_5', 'brick') };
  const fix1 = B.dark + 0.9, fix2 = s(3) + 2.6;
  const C = K.cams, aSide = { s: 30, yaw: 0.25, pitch: 1.22, tx: 1180, ty: 560, fx: 7, fy: 24, fz: 1 }, aDoor = { s: 34, yaw: -0.38, pitch: 1.05, tx: 1180, ty: 580, fx: 12, fy: 19, fz: 1.5 };
  const bLeft = { s: 30, yaw: -0.3, pitch: 1.06, tx: 1180, ty: 580, fx: 32, fy: 19, fz: 1.5 };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.wide, { s: 14, yaw: -0.55 })), HOLD(s(2) - 0.4, Object.assign({}, C.wide, { s: 14.4, yaw: -0.4 })), HOLD(s(2) + 0.9, aSide),
    HOLD(s(3) - 0.4, Object.assign({}, aSide, { yaw: 0.35 })), HOLD(s(3) + 0.8, aDoor), HOLD(s(4) - 0.4, Object.assign({}, aDoor, { yaw: -0.5 })), HOLD(s(4) + 0.9, bLeft),
    HOLD(s(5) - 0.3, Object.assign({}, bLeft, { yaw: -0.45 })), HOLD(s(5) + 1.0, Object.assign({}, C.wide, { s: 14, yaw: -0.5 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 14.4, yaw: -0.4, pitch: 1.04 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // 1: windowless middle bedroom → side window + shaft
    const m1 = P(t, B.mid - 0.2, B.mid + 0.3) * (1 - P(t, fix1 - 0.2, fix1 + 0.3)); K.zones.aMidRed.set(m1, 0.6);
    K.houses[0].ground.windows[4].set(1 - P(t, B.window - 0.4, B.window) * (1 - P(t, fix1, fix1 + 0.6)));
    const f1 = P(t, fix1, fix1 + 0.5) * (1 - P(t, s(3) - 0.3, s(3) + 0.3)); K.zones.aMid.set(0); K.shaft.set(f1);
    // 2: toilet door onto the dining → lobby
    K.badDoor.set(P(t, B.door - 0.3, B.door + 0.4), 1 - P(t, fix2 - 0.2, fix2 + 0.3)); K.zones.aDining.set(P(t, B.dining - 0.2, B.dining + 0.2) * (1 - P(t, fix2 - 0.2, fix2 + 0.3)), 0.4);
    const f2 = P(t, fix2, fix2 + 0.4) * (1 - P(t, s(4) + 0.3, s(4) + 0.8)); K.zones.aLobby.set(f2, 0.55); K.paths.lobby.set(P(t, fix2, fix2 + 0.8), f2);
    // 3: walk-through bedroom → shared lobby
    const r3 = 1 - P(t, B.every - 0.2, B.every + 0.3); K.paths.through.set(P(t, B.walk - 0.2, B.walk + 1.4), r3 * (1 - P(t, from, from))); K.zones.bBedRed.set(P(t, B.walk, B.walk + 0.4) * r3, 0.5);
    const f3 = P(t, B.every, B.every + 0.4) * (1 - P(t, to - 0.6, to)); K.zones.bLobby.set(P(t, B.shared - 0.3, B.shared + 0.2) * f3, 0.55); K.paths.shared.set(P(t, B.every, B.shared + 0.6), f3);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Common mistakes', from + 0.4);
    const n = t < s(2) ? 0 : t < s(3) ? 1 : t < s(4) ? 2 : 3; env.counter(n, P(t, s(2) - 0.3, s(2)) * f);
    glass(env, 'MISTAKE 1', 'a middle bedroom', 'with no outside window', win(U, t, s(2) + 0.2, fix1), { y: 300, c2: '#FFD2CA', a2: P(t, B.window - 0.4, B.window) });
    chip(env, 'dark and stuffy', env.scrK(0, 4.8, 25.5, 6.5), win(U, t, B.dark, fix1 + 0.1), RED);
    glass(env, 'THE FIX', 'a side window', 'or an open shaft', win(U, t, fix1 + 0.45, s(3) - 0.1), { y: 300, kc: '#9FE3D6' });
    glass(env, 'MISTAKE 2', 'a bathroom door facing', 'the dining or living room', win(U, t, s(3) + 0.2, fix2 + 0.1), { y: 300, c2: '#FFD2CA' });
    chip(env, 'small lobby', env.scrK(0, 10.8, 22.5, 6), win(U, t, fix2 + 0.2, s(4) - 0.1), TEAL);
    glass(env, 'MISTAKE 3', 'walking through one bedroom', 'to reach another', win(U, t, s(4) + 0.2, B.every), { y: 300, c2: '#FFD2CA' });
    chip(env, 'through a bedroom', env.scrK(1, 5, 10, 6.5), win(U, t, B.walk + 0.6, B.every), RED);
    glass(env, 'THE FIX', 'every bedroom opens', 'from a shared space', win(U, t, B.every + 0.45, s(5) + 0.1), { y: 300, kc: '#9FE3D6', a2: P(t, B.shared - 0.4, B.shared) });
    pill(env, 'Fix all three on paper, before the first brick', P(t, B.fix - 0.2, B.fix + 0.2) * f, BRAND.orange, 850, 38);
  }
  return { from, to, keys, update, draw, words: ['mistakes', 'middle', 'window', 'dark', 'door', 'dining', 'walking', 'through', 'shared', 'paper', 'brick'] };
};
