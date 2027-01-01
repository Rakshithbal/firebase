// Y52 part 0 — OPENING (L1–L3). The SAMPLE PLAN sheet lies flat on the lifted tile; on "walls / doors / windows / stairs" its lines lift into low
// walls, the doors swing, the panes rise and the stair steps up; L2 the walls go all the way up (red chip "problems found late"), then sink back
// into lines on "engineer"; L3 topic card; the 3D title board "How to read a floor plan" ("floor plan" in orange) lands in front.
import { W, gcard, chip, win, lift, RED } from './_ui.js';
export default function (env) {
  const { U, tl, HOLD, P, INK } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3');
  const tPlan = w('L1', 'plan'), tWalls = w('L1', 'walls'), tDoors = w('L1', 'doors'), tWin = w('L1', 'windows'), tStairs = w('L1', 'stairs'), tSym = w('L1', 'symbols'),
    tLook = w('L2', 'look'), tUp = w('L2', 'up'), tEng = w('L2', 'engineer');
  const TOP = [['scale', w('L3', 'scale')], ['walls and openings', w('L3', 'walls')], ['symbols', w('L3', 'symbols')], ['dimensions', w('L3', 'dimensions')], ['the checks before you approve', w('L3', 'checks')]];
  const TITLE = to - 2.9;
  const keys = [HOLD(0, Object.assign({}, C.top, { s: 12.5, yaw: -0.55, pitch: 0.5 })), HOLD(tPlan + 0.4, Object.assign({}, C.top, { s: 14, yaw: -0.3, pitch: 0.45 })),
    HOLD(tWalls + 0.2, Object.assign({}, C.hero, { s: 14, yaw: -0.7 })), HOLD(tSym, Object.assign({}, C.hero, { s: 15, yaw: -0.45, tx: 1100 })),
    HOLD(tLook + 0.2, Object.assign({}, C.front, { s: 17, yaw: -0.35, pitch: 0.92, fy: 18 })), HOLD(tEng - 0.3, Object.assign({}, C.front, { s: 16, yaw: -0.55, pitch: 0.92, fy: 19 })),
    HOLD(L3 + 0.5, Object.assign({}, C.top, { s: 14, yaw: -0.2, pitch: 0.5, tx: 1200 })), HOLD(TITLE - 0.3, Object.assign({}, C.top, { s: 13.5, yaw: -0.05, pitch: 0.55, tx: 1200 })),
    HOLD(TITLE + 0.7, P.boardCam(P.boards.title, { s: 40, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.4, P.boardCam(P.boards.title, { s: 41, yaw: -0.08, tx: 1180, ty: 500 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const low = 0.45 * pr(t, tWalls - 0.3, tWalls + 0.7), full = pr(t, tUp - 0.6, tUp + 0.4), down = pr(t, tEng - 0.3, tEng + 0.9);
    const k = (low + (1 - low) * full) * (1 - down);
    lift(P, k, 0.75 * pr(t, tDoors, tDoors + 0.9), { win: pr(t, tWin - 0.2, tWin + 0.6) * (1 - down), doors: pr(t, tDoors - 0.3, tDoors + 0.3) * (1 - down) });
    P.stair.set(pr(t, tStairs - 0.3, tStairs + 0.5) * (1 - down), pr(t, tStairs + 0.3, tStairs + 1.0) * (1 - down));
    if (k > 0.1) P.doors.list.forEach((d) => d.arc.set(win(env, t, tDoors + 0.3, tLook), pr(t, tDoors, tDoors + 0.9)));
    P.boards.title.set(pr(t, TITLE, TITLE + 0.5));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'SAMPLE PLAN', [23, 4, 0.5], win(env, t, tPlan, tWalls - 0.2), '#2F5F92', 26);
    chip(env, 'walls', [3, 20, 6.6], win(env, t, tWalls + 0.2, tSym + 0.6), '#5A2A12', 24); chip(env, 'doors', [6.5, 10.5, 6], win(env, t, tDoors + 0.2, tSym + 0.6), '#5A2A12', 24);
    chip(env, 'windows', [12, 8, 6.6], win(env, t, tWin + 0.2, tSym + 0.6), '#5A2A12', 24); chip(env, 'stairs', [18.5, 11, 7.6], win(env, t, tStairs + 0.2, tSym + 0.6), '#5A2A12', 24);
    chip(env, 'problems found late', [15, 20, 8.2], win(env, t, tUp - 0.1, tEng + 0.2), RED, 26);
    const ca = pr(t, TOP[0][1] - 0.5, TOP[0][1] - 0.1) * (1 - pr(t, to - 0.5, to - 0.1));
    gcard(env, ca, 'IN THIS VIDEO', TOP.map(([s, t0]) => [s, INK, pr(t, t0 - 0.15, t0 + 0.2)]), { size: 42, y: 280 });
  }
  return { from, to, keys, update, draw, words: ['naksha', 'walls', 'doors', 'windows', 'stairs', 'symbols', 'scale', 'openings', 'dimensions', 'checks'] };
}
