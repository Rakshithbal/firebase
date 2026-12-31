// Y39 chapter 1 — Why facing matters (S1_1–S1_4). The empty plot under the orange sun arc; the sun ball rises in the east and travels to the west
// (the key light follows it, so the shadows move); seen from the east side the arc leans towards the south; floor tints settle: soft cool light on
// the north front ("soft light"), warm on the south back ("more sun"), hot strip on the west ("afternoon heat"). S1_4: room footprints rise ("the
// map every room sits on"); the 3D board "visit the plot twice · morning · afternoon" (sun + clock icons pulse) while the sun jumps morning →
// afternoon; the neighbours rise for "what is built next door". [VERIFY: sun path at North Karnataka latitudes — architect / engineer].
import { W, gcard, chip, win, blk, bare, FOOT, COOLC, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { sun: w('S1_1', 'sun'), rises: w('S1_1', 'rises'), east: w('S1_1', 'east'), sets: w('S1_1', 'sets'), west: w('S1_1', 'west'),
    s2: tl.start('S1_2'), year: w('S1_2', 'year'), travels: w('S1_2', 'travels'), south: w('S1_2', 'south'), sky: w('S1_2', 'sky'),
    s3: tl.start('S1_3'), front: w('S1_3', 'front'), soft: w('S1_3', 'soft'), harsh: w('S1_3', 'harsh'), back: w('S1_3', 'back'), direct: w('S1_3', 'direct'), wside: w('S1_3', 'west'), hot: w('S1_3', 'hot'), aft: w('S1_3', 'afternoon'),
    s4: tl.start('S1_4'), map: w('S1_4', 'map'), visit: w('S1_4', 'visit'), morning: w('S1_4', 'morning'), afternoon: w('S1_4', 'afternoon'), light: w('S1_4', 'light'), built: w('S1_4', 'built'), next: w('S1_4', 'next') };
  const keys = [HOLD(from + 0.8, Object.assign({}, C.sky, { yaw: -0.25 })), HOLD(B.west + 0.4, Object.assign({}, C.sky, { yaw: -0.05 })),
    HOLD(B.year, Object.assign({}, C.sky, { yaw: 1.0, pitch: 1.18, s: 16.5, tx: 1060, ty: 760, fy: 22, fz: 9 })), HOLD(B.sky + 0.2, Object.assign({}, C.sky, { yaw: 1.15, pitch: 1.18, s: 16.5, tx: 1060, ty: 760, fy: 22, fz: 9 })),
    HOLD(B.front - 0.2, Object.assign({}, C.wide, { s: 13.5, pitch: 0.6, yaw: -0.3, fy: 20, tx: 1080 })), HOLD(B.direct, Object.assign({}, C.wide, { s: 13.5, pitch: 0.6, yaw: -0.15, fy: 20, tx: 1080 })),
    HOLD(B.wside + 0.5, Object.assign({}, C.west, { s: 16, fy: 20, fx: 18, pitch: 0.95 })), HOLD(B.s4, Object.assign({}, C.west, { s: 16, fy: 20, fx: 18, pitch: 0.95, yaw: -1.05 })),
    HOLD(B.map + 0.6, Object.assign({}, C.hero, { yaw: -0.5 })), HOLD(B.visit - 0.5, Object.assign({}, C.hero, { yaw: -0.4 })),
    HOLD(B.visit + 0.6, E.boardCam(E.boards.visit, { s: 30, yaw: -0.15, tx: 1150, ty: 520 })), HOLD(B.light - 0.3, E.boardCam(E.boards.visit, { s: 31, yaw: -0.02, tx: 1150, ty: 520 })),
    HOLD(B.built - 0.3, Object.assign({}, C.wide, { s: 9.5, yaw: -0.55, pitch: 0.85, tx: 1060 })), HOLD(to + 0.3, Object.assign({}, C.wide, { s: 9.8, yaw: -0.4, pitch: 0.85, tx: 1060 }))];
  const FT = ['living', 'kitchen', 'dining', 'bed1', 'bed2'];
  // sun position along the arc over the chapter
  const sunU = (t) => { let u = U.lerp(0, 1, U.easeInOut ? U.easeInOut(pr(t, B.rises, B.west + 0.6)) : pr(t, B.rises, B.west + 0.6));
    u = U.lerp(u, 0.5, pr(t, B.year - 0.5, B.travels)); u = U.lerp(u, 0.86, pr(t, B.wside - 0.4, B.hot)); u = U.lerp(u, 0.5, pr(t, B.s4, B.map));
    u = U.lerp(u, 0.18, pr(t, B.morning - 0.5, B.morning)); u = U.lerp(u, 0.82, pr(t, B.afternoon - 0.5, B.afternoon)); u = U.lerp(u, 0.5, pr(t, B.built - 0.5, B.built + 0.5)); return u; };
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); const u = sunU(t);
    E.sun.arc(1); E.sun.ball(u, 1); env.sunTo(u, pr(t, from, from + 1.2) * (1 - pr(t, to - 1.0, to)));
    const ta = 1 - pr(t, B.map + 0.6, B.map + 1.6) * 0.5;
    E.tints.north.set(0.55 * pr(t, B.front - 0.2, B.soft + 0.3) * ta); E.tints.south.set(0.45 * pr(t, B.back - 0.2, B.back + 0.5) * ta); E.tints.west.set(0.6 * pr(t, B.wside - 0.2, B.wside + 0.5) * ta);
    FT.forEach((k, i) => blk(E, k, pr(t, B.map - 0.3 + i * 0.12, B.map + 0.3 + i * 0.12), FOOT, [0, 0], k === 'bed2' ? E.ROOMS.bed2.wide : null));
    const pulse = 1 + 0.06 * (U.bump(t, B.morning + 0.1, 0.25) + U.bump(t, B.afternoon + 0.1, 0.25));
    E.boards.visit.set(pr(t, B.visit - 0.5, B.visit) * (1 - pr(t, B.built - 0.6, B.built - 0.2))); E.boards.visit.inner.scale.multiplyScalar(pulse);
    env.setCity(0.22 + 0.55 * win(env, t, B.built - 0.2, to + 1.0, 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Why facing matters', from + 0.4);
    chip(env, 'east', [-1.5, 20, 3], win(env, t, B.east - 0.1, B.s2), BRAND.orange, 26); chip(env, 'west', [31.5, 20, 3], win(env, t, B.west - 0.1, B.s2), BRAND.orange, 26);
    const sa = win(env, t, B.year - 0.2, B.s3) * f;
    gcard(env, sa, 'MOST OF THE YEAR', [['the sun leans a little', INK], ['towards the south', BRAND.orange, pr(t, B.south - 0.3, B.south)]], { size: 44 });
    chip(env, 'leans south', [15, 31, 26.5], win(env, t, B.south, B.s3) * f, BRAND.orange, 26);
    chip(env, 'soft light', [15, 6, 0.4], win(env, t, B.soft, B.map + 0.6) * f, COOLC, 26); chip(env, 'more sun', [12, 33, 0.4], win(env, t, B.direct - 0.3, B.map + 0.6) * f, BRAND.orange, 26);
    chip(env, 'afternoon heat', [27.6, 24, 0.4], win(env, t, B.hot - 0.2, B.map + 0.6) * f, RED, 26);
    const ma = win(env, t, B.map - 0.2, B.visit - 0.3) * f;
    gcard(env, ma, 'THE MAP', [['every room sits on it', INK]], { size: 44 });
    const na = win(env, t, B.built - 0.3, to) * f;
    gcard(env, na, 'ALSO NOTE', [['where the light falls', INK, pr(t, B.light - 0.5, B.light)], ['what is built next door', BRAND.orange, pr(t, B.built - 0.3, B.built)]], { size: 44 });
  }
  return { from, to, keys, update, draw, words: ['east', 'west', 'south', 'soft', 'direct', 'afternoon', 'map', 'morning', 'next'] };
};
