// Y52 chapter 2 — Walls and openings (S2_1–S2_5). Double lines extrude into walls: outer first (thicker, orange chip), then inner (thinner);
// a red "load-bearing?" chip over one inner wall (its top glows red), then a teal "ask your engineer" card; the solid squares rise into columns;
// a gap is tagged "opening", the entrance door's arc traces on the sheet and the leaf swings along it; thin lines rise into window panes; the
// sliding panel glides along its arrow; code tags D1 · W1 · V1 lift off their openings and fly to the 3D "door and window list" board (blank rows).
// [VERIFY: wall, column, door, window and sliding-door conventions; load-bearing walls not always readable from the plan — engineer]. No sizes.
import { W, gcard, chip, win, lift, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { lines: w('S2_1', 'lines'), parallel: w('S2_1', 'parallel'), hatched: w('S2_1', 'hatched'), thicker: w('S2_1', 'thicker'), outer: w('S2_1', 'outer'), thinner: w('S2_1', 'thinner'), divide: w('S2_1', 'divide'),
    s2: tl.start('S2_2'), load: w('S2_2', 'load'), eng: w('S2_2', 'engineer'), squares: w('S2_2', 'squares'), columns: w('S2_2', 'columns'),
    s3: tl.start('S2_3'), gap: w('S2_3', 'gap'), opening: w('S2_3', 'opening'), arc: w('S2_3', 'arc'), door: w('S2_3', 'door'), swings: w('S2_3', 'swings'),
    s4: tl.start('S2_4'), window: w('S2_4', 'window'), sliding: w('S2_4', 'sliding'), overlapping: w('S2_4', 'overlapping'), arrow: w('S2_4', 'arrow'),
    s5: tl.start('S2_5'), codes: w('S2_5', 'codes'), d: w('S2_5', 'd'), ww: w('S2_5', 'w'), v: w('S2_5', 'v'), list: w('S2_5', 'list'), size: w('S2_5', 'size'), ask: w('S2_5', 'ask') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 22, yaw: -0.2, pitch: 0.42, fx: 8, fy: 12 })), HOLD(B.hatched, Object.assign({}, C.top, { s: 22, yaw: -0.05, pitch: 0.42, fx: 8, fy: 12 })),
    HOLD(B.thicker + 0.3, Object.assign({}, C.hero, { s: 14.5, yaw: -0.6 })), HOLD(B.divide, Object.assign({}, C.hero, { s: 15, yaw: -0.4 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.mid, { s: 21, yaw: -0.3, pitch: 0.82, fy: 25 })), HOLD(B.squares - 0.3, Object.assign({}, C.mid, { s: 20, yaw: -0.5, pitch: 0.82, fy: 24 })),
    HOLD(B.s3 + 0.5, Object.assign({}, C.front, { s: 32, yaw: 2.75, pitch: 0.62, fx: 6.5, fy: 10, tx: 1150 })), HOLD(B.swings, Object.assign({}, C.front, { s: 33, yaw: 2.6, pitch: 0.62, fx: 6.5, fy: 10, tx: 1150 })),
    HOLD(B.s4 + 0.3, Object.assign({}, C.front, { s: 30, yaw: -0.15, pitch: 0.88, fx: 12.5, fy: 9, tx: 1150 })), HOLD(B.window + 0.2, Object.assign({}, C.front, { s: 30, yaw: -0.25, pitch: 0.88, fx: 12.5, fy: 9, tx: 1150 })),
    HOLD(B.sliding + 0.5, Object.assign({}, C.mid, { s: 30, yaw: -1.05, pitch: 0.82, fx: 11, fy: 23, tx: 1150 })), HOLD(B.arrow, Object.assign({}, C.mid, { s: 30, yaw: -1.2, pitch: 0.82, fx: 11, fy: 23, tx: 1150 })),
    HOLD(B.codes - 0.2, Object.assign({}, C.hero, { s: 13, yaw: -0.5, pitch: 0.95, fy: 22 })), HOLD(B.list - 0.5, Object.assign({}, C.hero, { s: 12.5, yaw: -0.3, pitch: 1.0, fy: 28, tx: 1140 })),
    HOLD(B.list + 0.9, P.boardCam(P.boards.list, { s: 36, yaw: -0.25, tx: 1180, ty: 520 })), HOLD(to + 0.3, P.boardCam(P.boards.list, { s: 37, yaw: -0.1, tx: 1180, ty: 520 }))];
  const inWin = (t) => t >= from && t < to;
  const D1 = () => P.doors.byCode('D1');
  function update(t) {
    if (!inWin(t)) return;
    const kO = pr(t, B.thicker - 0.3, B.outer + 0.3), kI = pr(t, B.thinner - 0.3, B.divide + 0.2);
    const K = 0.6; P.walls.set(K * kO, K * kI); P.columns.set(K * pr(t, B.squares - 0.2, B.columns + 0.2), win(env, t, B.columns - 0.4, B.s3 + 0.6));
    if (t > B.load - 0.3 && t < B.s3) P.walls.hi('i6', t < B.eng + 0.1 ? '#D93A2B' : '#2BB3A8', 3, 12.5);
    // doors: the entrance first (arc traces, leaf swings), then all of them
    const dAll = pr(t, B.s4 - 0.3, B.s4 + 0.3), d1 = pr(t, B.arc - 0.6, B.arc);
    P.doors.list.forEach((d) => d.set(K * (d.o.code === 'D1' ? Math.max(d1, dAll) : dAll), d.o.code === 'D1' ? Math.max(pr(t, B.swings - 0.6, B.swings + 0.5) * 0.9, 0.6 * dAll) : 0.6));
    D1().arc.set(win(env, t, B.arc - 0.2, B.s4 + 0.6), pr(t, B.arc, B.arc + 0.9));
    P.windows.set(pr(t, B.window - 0.5, B.window + 0.4), K * kO);
    P.slide.set(K * pr(t, B.sliding - 0.3, B.sliding + 0.3), pr(t, B.overlapping, B.arrow + 0.6), pr(t, B.arrow - 0.4, B.arrow + 0.2) * (1 - pr(t, B.s5, B.s5 + 0.5)));
    // code tags fly to the list board
    P.boards.list.set(pr(t, B.list - 0.6, B.list));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Walls and openings', from + 0.4);
    chip(env, 'two parallel lines', [3, 14, 1.0], win(env, t, B.parallel - 0.1, B.thicker) * f, '#5A2A12', 26);
    chip(env, 'thicker: usually outer walls', [3, 24, 6.4], win(env, t, B.outer - 0.2, B.s2) * f, BRAND.orange, 24);
    chip(env, 'thinner: divide rooms', [16, 13, 6.4], win(env, t, B.divide - 0.2, B.s2) * f, '#5A2A12', 24);
    chip(env, 'load-bearing?', [7, 27, 7.4], win(env, t, B.load - 0.2, B.eng + 0.2) * f, RED, 28);
    const ea = win(env, t, B.eng - 0.1, B.squares - 0.2) * f; gcard(env, ea, 'WHICH WALLS CARRY LOAD?', [['ask your engineer', TEAL]], { size: 48 });
    chip(env, 'columns', [27, 19, 7.2], win(env, t, B.columns - 0.1, B.s3 + 0.3) * f, '#5A2A12', 26);
    chip(env, 'opening', [6.5, 8, 6.0], win(env, t, B.gap + 0.1, B.arc) * f, '#5A2A12', 26);
    const da = win(env, t, B.arc, B.s4 - 0.1) * f; gcard(env, da, 'DOOR', [['the arc shows', INK], ['which way it swings', BRAND.orange, pr(t, B.swings - 0.4, B.swings)]], { size: 46 });
    chip(env, 'window', [12, 8, 5.4], win(env, t, B.window, B.sliding) * f, '#5A2A12', 26);
    chip(env, 'sliding door', [11, 23, 6.8], win(env, t, B.sliding + 0.3, B.codes - 0.3) * f, '#5A2A12', 26);
    // code tags D1 · W1 · V1: lift off their openings, then fly into the list board (2D pills anchored to 3D points)
    const FROM = [[6.5, 7.2, 6.4], [12, 7.6, 6.4], [27.4, 23, 6.6]];
    [B.d, B.ww, B.v].forEach((t0, i) => { const p = env.smooth(pr(t, B.list - 0.5 + i * 0.25, B.list + 0.9 + i * 0.25)); const A = FROM[i], Bp = [9.5, 42.4, 9.8 - i * 1.0];
      const q = A.map((v, k) => v + (Bp[k] - v) * p); q[2] += Math.sin(Math.PI * p) * 6;
      chip(env, ['D1', 'W1', 'V1'][i], q, pr(t, t0 - 0.2, t0 + 0.2) * (1 - pr(t, B.list + 0.5 + i * 0.25, B.list + 0.9 + i * 0.25)) * f, BRAND.orange, 32); });
    const la = win(env, t, B.list + 0.6, to) * f; gcard(env, la, 'DOOR AND WINDOW LIST', [['size and type of each', INK], ['ask for it', BRAND.orange, pr(t, B.ask - 0.3, B.ask)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['parallel', 'hatched', 'thicker', 'outer', 'thinner', 'load', 'engineer', 'columns', 'gap', 'opening', 'arc', 'swings', 'window', 'sliding', 'arrow', 'codes', 'list'] };
};
