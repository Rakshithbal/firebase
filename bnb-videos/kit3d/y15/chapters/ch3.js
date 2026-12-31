// Y15 chapter 3 — Planning for G+1 (S3_1–S3_7). The dashed future-floor ghost floats above the cut-away; card "three decisions today";
// S3_2 columns + footing pads rise in orange with the 3D board "design for the future floor"; S3_3 "confirm with your engineer";
// S3_4 the stair slot is reserved along the side wall (dashed outline + ghost steps), S3_5 an "own entry" arrow from the road;
// S3_6 pipe risers rise from the baths through the ghost, conduits run inside the walls; S3_7 the 3D "watch next · 30×40 G+1" board.
// [VERIFY: foundation/column design for a future floor — engineer; allowed floors — local authority].
import { W, gcard, chip, win, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, house } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { another: w('S3_1', 'another'), planned: w('S3_1', 'planned'), three: w('S3_1', 'three'), s2: tl.start('S3_2'), found: w('S3_2', 'foundation'), cols: w('S3_2', 'columns'), start: w('S3_2', 'start'),
    s3: tl.start('S3_3'), carry: w('S3_3', 'carry'), confirm: w('S3_3', 'confirm'), s4: tl.start('S3_4'), stairs: w('S3_4', 'stairs'), side: w('S3_4', 'side'), entrance: w('S3_4', 'entrance'),
    s5: tl.start('S3_5'), own: w('S3_5', 'own'), tenant: w('S3_5', 'tenant'), breaking: w('S3_5', 'breaking'), s6: tl.start('S3_6'), pipes: w('S3_6', 'pipes'), conduits: w('S3_6', 'conduits'),
    s7: tl.start('S3_7'), watch: w('S3_7', 'watch') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.ghost, { yaw: -0.8 })), HOLD(B.s2 - 0.3, Object.assign({}, C.ghost, { yaw: -0.55 })),
    HOLD(B.s2 + 0.9, Object.assign({}, C.hero, { s: 14.5, yaw: -0.4, pitch: 0.92, tx: 1150 })), HOLD(B.start - 0.3, Object.assign({}, C.hero, { s: 14.5, yaw: -0.45, pitch: 0.92, tx: 1150 })), HOLD(B.start + 0.9, P.boardCam(P.boards.future, { yaw: -0.3 })), HOLD(B.s3 + 1.4, P.boardCam(P.boards.future, { yaw: -0.15 })), HOLD(B.s3 + 2.7, Object.assign({}, C.hero, { s: 15, yaw: -0.55, pitch: 0.92, tx: 1150 })), HOLD(B.s4 - 0.2, Object.assign({}, C.hero, { s: 15, yaw: -0.6, pitch: 0.92, tx: 1150 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.stairs)), HOLD(B.s6 - 0.3, Object.assign({}, C.stairs, { yaw: -0.95, s: 25 })),
    HOLD(B.s6 + 0.9, Object.assign({}, C.baths, { s: 27, pitch: 0.98, fz: 5.5, fy: 30, yaw: -0.5, tx: 1180 })), HOLD(B.conduits - 0.2, Object.assign({}, C.baths, { s: 27, pitch: 0.98, fz: 5.5, fy: 30, yaw: -0.65, tx: 1180 })), HOLD(B.conduits + 1.0, Object.assign({}, C.hero, { s: 17, pitch: 0.95, yaw: -0.45, tx: 1180 })), HOLD(B.s7 - 0.3, Object.assign({}, C.hero, { s: 17, pitch: 0.95, yaw: -0.55, tx: 1180 })),
    HOLD(B.s7 + 0.9, P.boardCam(P.boards.g1, { yaw: -0.2 })), HOLD(to + 0.3, P.boardCam(P.boards.g1, { yaw: -0.32 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.ghost.set(pr(t, B.another - 0.3, B.another + 0.6), (1 - 0.8 * pr(t, B.s4 - 0.4, B.s4 + 0.4) * (1 - 0.6 * pr(t, B.s6, B.s6 + 0.5))) * (1 - 0.9 * pr(t, B.start - 0.2, B.start + 0.6) * (1 - pr(t, B.s3 + 1.6, B.s3 + 2.4))));   // fades while the board is framed
    const ca = pr(t, B.found - 0.3, B.cols + 0.6) * (1 - pr(t, B.s4 + 0.3, B.s4 + 1.0)); P.columns.set(ca, pr(t, B.found - 0.2, B.found + 0.6));
    if (t > B.s2 - 0.2 && t < B.s4 + 1) house.glowWalls(0);
    P.boards.future.set(pr(t, B.start - 0.5, B.start) * (1 - pr(t, B.s3 + 2.6, B.s3 + 3.2)));
    P.stairs.set(pr(t, B.stairs - 0.2, B.stairs + 1.0), pr(t, B.side, B.side + 0.6)); P.stairs.entry.set(pr(t, B.own - 0.3, B.own + 0.5) * (1 - pr(t, B.s6 + 0.5, B.s6 + 1.0)));
    P.services.set(pr(t, B.pipes - 0.3, B.pipes + 1.2), pr(t, B.conduits - 0.3, B.conduits + 1.0));
    P.boards.g1.set(pr(t, B.s7 - 0.1, B.s7 + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Planning for G+1', from + 0.4);
    chip(env, 'future floor', [15, 23.5, 13.4], win(env, t, B.another + 0.2, B.s2) * f, BRAND.orange, 26);
    const da = pr(t, B.three - 0.3, B.three + 0.1) * (1 - pr(t, B.s7 - 0.3, B.s7)) * f;
    gcard(env, da, 'THREE DECISIONS TODAY', [['1  the structure', t > B.s2 - 0.2 && t < B.s4 - 0.2 ? BRAND.orange : INK, 0.45 + 0.55 * pr(t, B.s2 - 0.3, B.s2)], ['2  the staircase', t > B.s4 - 0.2 && t < B.s6 - 0.2 ? BRAND.orange : INK, 0.45 + 0.55 * pr(t, B.s4 - 0.3, B.s4)], ['3  the services', t > B.s6 - 0.2 ? BRAND.orange : INK, 0.45 + 0.55 * pr(t, B.s6 - 0.3, B.s6)]], { size: 44, w: 440 });
    chip(env, 'foundation + columns', [17, 10, 8.2], win(env, t, B.cols, B.s3 + 0.3) * f, BRAND.orange);
    const ea = win(env, t, B.carry - 0.6, B.s4) * f; chip(env, 'one floor may not carry two', [10, 18.5, 9.2], ea, RED, 24); chip(env, 'confirm with your engineer', [10, 18.5, 6.8], ea * pr(t, B.confirm - 0.2, B.confirm + 0.2), TEAL, 24);
    chip(env, 'keep space for the stairs', [24.5, 14, 6.5], win(env, t, B.stairs + 0.3, B.s5) * f, BRAND.orange);
    chip(env, 'own entry', [24.5, 2, 3.2], win(env, t, B.own, B.s6) * f, BRAND.orange); chip(env, 'later: breaking walls', [17, 14, 6.4], win(env, t, B.breaking - 0.1, B.s6) * f, RED, 22);
    const sa = win(env, t, B.pipes, B.s7) * f; chip(env, 'pipe risers', [14.5, 32, 11.2], sa, TEAL); chip(env, 'spare conduits', [3, 18, 6.4], sa * pr(t, B.conduits - 0.1, B.conduits + 0.2), BRAND.orange);
  }
  return { from, to, keys, update, draw, words: ['structure', 'engineer', 'staircase', 'stairs', 'services', 'conduits'] };
};
