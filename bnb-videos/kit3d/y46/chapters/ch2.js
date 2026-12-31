// Y46 chapter 2 — Entrance (S2_1–S2_5). The front rooms stand on the east front (others as footprints); the door marker slides along the east
// wall and settles; low gold rays fall on the door and deep into the front room. Red beat: the low early sun glares straight inside (white glare
// sprite + white shafts, the living room flushes red). Teal beat: the verandah slab, posts and roof rise in front, the shafts turn soft gold
// and stop at the verandah, the glare fades; a bench with a tea cup (orange), rain arrows run off the verandah roof. S2_3: orange dotted path
// gate → verandah; the car first parks right across the main window (red), then moves to the side of the path (teal). S2_4: 3D board "many
// families also consider · Vaastu"; S2_5: link board "watch next · Main entrance Vaastu". [VERIFY: Vaastu view of an east entrance and which
// part of the side — Vaastu consultant; verandah, gate and parking in the front setback — local authority / engineer].
import { W, gcard, chip, win, blk, bare, FOOT, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, E } = env;
  const w = W(env), pr = U.prog, C = E.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { entrance: w('S2_1', 'entrance'), road: w('S2_1', 'road'), east: w('S2_1', 'east'), sun: w('S2_1', 'sun'), door: w('S2_1', 'door'), deep: w('S2_1', 'deep'), front: w('S2_1', 'front'),
    s2: tl.start('S2_2'), lovely: w('S2_2', 'lovely'), glare: w('S2_2', 'glare'), inside: w('S2_2', 'inside'), verandah: w('S2_2', 'verandah'), fixes: w('S2_2', 'fixes'), softens: w('S2_2', 'softens'),
    tea: w('S2_2', 'tea'), rain: w('S2_2', 'rain'), thresh: w('S2_2', 'threshold'),
    s3: tl.start('S2_3'), gate: w('S2_3', 'gate'), parking: w('S2_3', 'parking'), path: w('S2_3', 'path'), car: w('S2_3', 'car'), across: w('S2_3', 'across'), window: w('S2_3', 'window'),
    s4: tl.start('S2_4'), vaastu: w('S2_4', 'vaastu'), favour: w('S2_4', 'favour'), consultant: w('S2_4', 'consultant'), door4: w('S2_4', 'door'),
    s5: tl.start('S2_5'), video: w('S2_5', 'video'), either: w('S2_5', 'either'), arch: w('S2_5', 'architect'), parking5: w('S2_5', 'parking') };
  const keys = [HOLD(from + 1.4, Object.assign({}, C.front, { s: 17, yaw: -0.55 })), HOLD(B.east, Object.assign({}, C.front, { s: 18, yaw: -0.4 })),
    HOLD(B.door + 0.2, Object.assign({}, C.porch, { s: 26, yaw: -0.3, pitch: 0.9, fz: 3 })), HOLD(B.lovely, Object.assign({}, C.porch, { s: 26, yaw: -0.2, pitch: 0.9, fz: 3 })),
    HOLD(B.glare + 0.1, Object.assign({}, C.porch, { s: 27, yaw: -0.12, pitch: 0.95, fy: 12, fz: 2.5, ty: 560 })), HOLD(B.verandah - 0.3, Object.assign({}, C.porch, { s: 27, yaw: -0.05, pitch: 0.95, fy: 12, fz: 2.5, ty: 560 })),
    HOLD(B.fixes + 0.4, Object.assign({}, C.porch, { s: 27, yaw: -0.45, pitch: 1.0 })), HOLD(B.thresh + 0.2, Object.assign({}, C.porch, { s: 27, yaw: -0.3, pitch: 1.0 })),
    HOLD(B.s3 + 0.5, Object.assign({}, C.gate, { s: 19, yaw: -0.35, pitch: 1.1, fx: 15, fy: 6 })), HOLD(B.s4 - 0.2, Object.assign({}, C.gate, { s: 19, yaw: -0.2, pitch: 1.1, fx: 15, fy: 6 })),
    HOLD(B.vaastu + 0.3, E.boardCam(E.boards.vaastu, { s: 34, yaw: -0.2, tx: 1180, ty: 520 })), HOLD(B.consultant, E.boardCam(E.boards.vaastu, { s: 35, yaw: -0.08, tx: 1180, ty: 520 })),
    HOLD(B.door4 + 0.2, Object.assign({}, C.front, { s: 21, yaw: -0.3, fy: 9 })), HOLD(B.s5 - 0.1, Object.assign({}, C.front, { s: 21, yaw: -0.18, fy: 9 })),
    HOLD(B.video + 0.3, E.boardCam(E.boards.link, { s: 34, yaw: -0.15, tx: 1180, ty: 520 })), HOLD(B.either + 0.1, E.boardCam(E.boards.link, { s: 35, yaw: -0.05, tx: 1180, ty: 520 })),
    HOLD(B.arch + 0.4, Object.assign({}, C.front, { s: 16, yaw: -0.55 })), HOLD(to + 0.3, Object.assign({}, C.front, { s: 16, yaw: -0.4 }))];
  const FRONTR = ['living', 'prayer', 'kitchen'], REST = ['dining', 'bed1', 'bed2', 'stair', 'toilet', 'store'];
  const DOORT = [12.5, E.HY0 - 0.3, 2.6];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    bare(E); FRONTR.forEach((k) => blk(E, k, 1)); REST.forEach((k) => blk(E, k, 1, FOOT));
    // door slides along the east wall, then settles
    const g = Math.sin(Math.PI * U.easeInOut(pr(t, B.road - 0.2, B.east + 0.6)));
    E.door.set(12.5 - 5 * g, 1, 0.9 * win(env, t, B.entrance - 0.2, B.sun, 0.4));
    // low morning sun in front; rays onto the door and the front rooms
    const u = 0.07; E.sun.ball(u, win(env, t, B.sun - 0.6, B.s3, 0.6)); env.sunTo(u, 0.8 * win(env, t, B.sun - 0.6, B.s3 + 0.5, 0.8));
    const fixK = pr(t, B.verandah, B.softens);   // 0 = harsh glare, 1 = soft through the verandah
    const glareK = win(env, t, B.glare - 0.4, B.softens, 0.5);
    const rA = win(env, t, B.sun - 0.2, B.s3, 0.5);
    const deepY = U.lerp(17.5, 7.2, fixK);   // the shafts reach deep into the room, then stop at the verandah
    E.rays.set(rA * (1 - 0.35 * fixK), u, [[12.5, deepY, 1.8], [11.4, deepY - 0.5, 3.0], [13.6, deepY - 0.5, 1.2], [6.8, deepY - 0.8, 2.6], [8.2, deepY - 1, 1.6]],
      glareK > 0.05 && fixK < 0.5 ? '#FFFFFF' : E.GOLD, pr(t, B.sun - 0.2, B.deep + 0.3), 0.8);
    E.glare.set(glareK * (1 - fixK) * (0.9 + 0.1 * Math.sin(t * 9)), DOORT, '#FFF4D6', 2.6);
    E.blocks.living.glow(1.4 * glareK * (1 - fixK), RED); E.wins.livE.glow(glareK * (1 - fixK), '#FFFFFF');
    E.verandah.set(pr(t, B.verandah - 0.2, B.verandah + 0.6), pr(t, B.tea - 0.6, B.tea), win(env, t, B.fixes - 0.2, B.softens + 1.2, 0.5));
    E.verandah.cupGlow(win(env, t, B.tea - 0.3, B.rain, 0.4));
    E.rain.set(win(env, t, B.rain - 0.2, B.s3 + 0.2, 0.4), t);
    E.tints.east.set(0.35 * win(env, t, B.sun, B.s3, 0.6));
    // gate, parking, path; the car across the main window (red) → beside the path (teal)
    E.gate.set(23.5, 0); E.gate.glow(win(env, t, B.gate - 0.2, B.gate + 1.0, 0.3));
    E.path.set(win(env, t, B.path - 0.3, B.s4 + 0.6, 0.4) > 0.01 ? pr(t, B.path - 0.3, B.path + 0.8) * (1 - pr(t, B.s4 + 0.2, B.s4 + 0.6)) : 0, [[22.5, 0.6, 0], [19, 4.4, 0], [15.6, 7.6, 0.6]]);
    const fixC = pr(t, B.window - 0.1, B.window + 1.1);
    const carIn = pr(t, B.parking - 0.6, B.car);
    E.car.set(carIn, U.lerp(8.6, 24.5, U.easeInOut(fixC)), U.lerp(3.45, 4.8, U.easeInOut(fixC)), (1 - fixC) * pr(t, B.car, B.across) + fixC * win(env, t, B.window + 0.6, B.s4 + 1.4, 0.4), fixC > 0.5 ? TEAL : RED, 1 - U.easeInOut(fixC));
    E.wins.livE.glow(Math.max(glareK * (1 - fixK), 0.8 * win(env, t, B.window + 0.6, B.s4 + 1.4, 0.4)), fixC > 0.5 ? '#BFEDE6' : '#FFFFFF');
    E.door.set(12.5 - 5 * g, 1, Math.max(0.9 * win(env, t, B.entrance - 0.2, B.sun, 0.4), 0.85 * win(env, t, B.door4 - 0.6, B.s5 + 0.3, 0.4)));
    E.boards.vaastu.set(pr(t, B.vaastu - 0.4, B.vaastu + 0.1) * (1 - pr(t, B.door4 - 0.3, B.door4)));
    E.boards.link.set(pr(t, B.video - 0.5, B.video) * (1 - pr(t, B.arch - 0.3, B.arch)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Entrance', from + 0.4);
    chip(env, 'faces the road', [12.5, E.HY0, 5.2], win(env, t, B.road - 0.1, B.sun) * f, BRAND.orange, 24);
    // 2D lens flare on the doorway while the low sun glares straight in (the 3D glare sprite sits on a light wall, so it needs this help)
    { const ga = win(env, t, B.glare - 0.3, B.verandah + 0.4, 0.4) * (1 - pr(t, B.verandah, B.softens)); if (ga > 0.01) { const { ctx } = env; const p = env.scr(12.5, E.HY0 - 0.4, 2.6);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = ga * (0.7 + 0.12 * Math.sin(t * 11));
      const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 140); g.addColorStop(0, 'rgba(255,255,245,0.95)'); g.addColorStop(0.25, 'rgba(255,240,210,0.55)'); g.addColorStop(1, 'rgba(255,220,180,0)');
      ctx.fillStyle = g; ctx.fillRect(p[0] - 200, p[1] - 200, 400, 400);
      const s2 = ctx.createLinearGradient(p[0] - 420, 0, p[0] + 420, 0); s2.addColorStop(0, 'rgba(255,250,235,0)'); s2.addColorStop(0.5, 'rgba(255,250,235,0.7)'); s2.addColorStop(1, 'rgba(255,250,235,0)');
      ctx.fillStyle = s2; ctx.fillRect(p[0] - 420, p[1] - 5, 840, 10); ctx.restore(); } }
    chip(env, 'harsh glare', [6.5, 10, 6.4], win(env, t, B.glare, B.verandah) * f, RED, 26);
    const va = win(env, t, B.verandah + 0.3, B.s3 - 0.2) * f;
    gcard(env, va, 'THE FIX', [['a verandah or deep porch', INK], ['softens the morning light', TEAL, pr(t, B.softens - 0.3, B.softens)]], { size: 44, kc: '#7FE0D6' });
    chip(env, 'morning tea', [6.2, 8, 2.8], win(env, t, B.tea - 0.2, B.rain + 0.4) * f, BRAND.orange, 24);
    chip(env, 'across the main window', [8.6, 3.3, 4.6], win(env, t, B.across - 0.3, B.window + 0.8) * f, RED, 24);
    chip(env, 'beside the path', [24.5, 4.8, 4.6], win(env, t, B.window + 1.0, B.s4 + 1.2) * f, TEAL, 24);
    const aa = win(env, t, B.arch - 0.3, to) * f;
    gcard(env, aa, 'EITHER WAY', [['let your architect fit the door', INK], ['to the road and the parking', BRAND.orange, pr(t, B.parking5 - 0.5, B.parking5)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['entrance', 'road', 'east', 'door', 'glare', 'verandah', 'tea', 'rain', 'parking', 'window', 'vaastu', 'architect'] };
};
