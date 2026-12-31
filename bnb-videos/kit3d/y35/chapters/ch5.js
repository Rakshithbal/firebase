// Y35 chapter 5 — Testing (S5_1–S5_6). The three zones light up in turn (S5_1); water stands on the bare terrace with a level marker, the room
// below stays dry, teal tick (S5_2); tiles off, the drain plugged, water held on the bathroom floor, the room below checked, teal tick (S5_3);
// the below-ground wall is inspected before backfill: a scan bar runs along it, "complete layer · no gaps", drainage in place, teal tick (S5_4);
// the file board gathers a bill, a WARRANTY · SAMPLE card and a dated photo (S5_5); rain on the house, "after the first heavy monsoon" (S5_6).
// No holding times or warranty periods on screen. [VERIFY: test method per area; holding time (off screen); warranty coverage — engineer]
import { W, chip, note, tick, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.at;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), each: w('S5_1', 'each'), check: w('S5_1', 'check'), s2: tl.start('S5_2'), pond: w('S5_2', 'ponding'), before2: w('S5_2', 'before'),
    s3: tl.start('S5_3'), drain: w('S5_3', 'drain'), below: w('S5_3', 'below'), s4: tl.start('S5_4'), flood: w('S5_4', 'flood'), soil: w('S5_4', 'soil'), complete: w('S5_4', 'complete'), gaps: w('S5_4', 'gaps'), drn: w('S5_4', 'drainage'),
    s5: tl.start('S5_5'), warranty: w('S5_5', 'warranty'), bills: w('S5_5', 'bills'), types: w('S5_5', 'types'), photos: w('S5_5', 'photos'), s6: tl.start('S5_6'), monsoon: w('S5_6', 'monsoon'), file: w('S5_6', 'file') };
  const keys = [HOLD(from + 0.6, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(B.s2 + 0.2, cam(K.terrace, { s: 28, yaw: -0.3, pitch: 0.95 })), HOLD(B.s3 + 0.2, cam(K.bathTop, { s: 62, yaw: 0.15 })),
    HOLD(B.s4 + 0.2, cam(K.found, { s: 62, yaw: -0.2 })), HOLD(B.drn - 0.1, cam(K.foundW, { s: 28, yaw: -0.3 })), HOLD(B.s5 + 0.2, cam(K.board, { s: 76, fy: 1.4, fz: 3.2, yaw: -0.15 })),
    HOLD(B.s6 + 0.3, cam(K.house, { s: 16, yaw: -0.4 })), HOLD(to + 0.5, cam(K.house, { s: 16.5, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  const tk = [B.pond + 1.6, B.below + 0.3, B.gaps + 0.2];
  function update(t) {
    if (!inWin(t)) return;
    const zs = [0, 1, 2].map((i) => { const z0 = B.each - 0.2 + i * 0.45; return P(t, z0, z0 + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2)); }); C.zones.set(zs);
    const tw = P(t, B.pond - 0.2, B.pond + 1.4) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.3)); C.sky.set({ water: tw * 0.7, marker: P(t, B.s2, B.s2 + 0.5) * (1 - P(t, B.s3 - 0.3, B.s3)) });
    const bw = P(t, B.s3 - 0.6, B.s4 + 0.2) > 0 && t < B.s4 + 0.3;
    if (bw) C.bath.set({ lid: 1, lowerWall: 0.15, coat: 1, up: 1, seal: 1, plugA: P(t, B.drain - 0.3, B.drain + 0.2), water: P(t, B.drain + 0.2, B.drain + 1.4) });
    if (t > B.s4 - 0.5) C.found.set({ bit: 1, mem: 1, scanU: t > B.complete - 0.6 && t < B.gaps + 0.8 ? P(t, B.complete - 0.6, B.gaps + 0.6) : -1, apron: 1, dpcA: 1, drain: P(t, B.drn - 0.3, B.drn + 0.8) * (1 - P(t, B.s5 - 0.3, B.s5)) });
    const fa = P(t, B.s5 - 0.3, B.s5 + 0.4) * (1 - P(t, to - 0.5, to)); const a = P(t, B.bills - 0.2, B.bills + 0.4), b = P(t, B.warranty - 0.2, B.warranty + 0.4), c = P(t, B.photos - 0.2, B.photos + 0.4);
    C.folder.set(fa); C.folder.redraw([a, b, c].map((v) => Math.round(v * 10)).join('|'), a, b, c);
    env.rain(P(t, B.s6 - 0.2, B.s6 + 0.6) * (1 - P(t, B.file - 0.6, B.file + 0.2)));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Testing', from + 0.4);
    const lab = ['terrace', 'bathroom', 'below ground'];
    lab.forEach((s, i) => { const z0 = B.each - 0.2 + i * 0.45; chip(env, s, C.zones.at[i], P(t, z0, z0 + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2)), '#2F5F92', 20, 24); });
    const a2 = (1 - P(t, B.s3 - 0.4, B.s3));
    note(env, P(t, B.pond - 0.3, B.pond + 0.1) * a2, 'TERRACE · PONDING TEST', [['before the protective layer or tiles', INK]], { w: 680, sub: '[how long to hold water: ask your engineer]' });
    chip(env, 'water level', C.sky.level, P(t, B.pond + 0.6, B.pond + 1.0) * a2, BRAND.orange, 20, 22);
    const p1 = env.scr(15, A.HY0, A.FL2 + 4.5); chip(env, 'room below: dry', [15, A.HY0, A.FL2 + 4.5], P(t, tk[0] - 0.2, tk[0] + 0.2) * a2, TEAL, 0, 24);
    const a3 = (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, P(t, B.s3 + 0.1, B.s3 + 0.5) * a3, 'BATHROOM · BEFORE TILING', [['drain blocked, floor holds water', INK], ['room below checked', TEAL, P(t, B.below - 0.3, B.below)]], { w: 660 });
    chip(env, 'drain blocked', C.bath.trap, P(t, B.drain - 0.1, B.drain + 0.3) * a3, '#4A5F7A', 40, 22);
    const a4 = (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, P(t, B.flood - 0.4, B.flood) * a4, 'BELOW GROUND · NO EASY FLOOD TEST', [['inspect before the soil goes back', INK, P(t, B.flood + 0.2, B.flood + 0.6)]], { w: 720 });
    chip(env, 'complete layer · no gaps', C.found.wall, P(t, B.complete - 0.1, B.complete + 0.3) * a4, TEAL, 110, 24);
    chip(env, 'drainage in place', C.found.apron, P(t, B.drn - 0.1, B.drn + 0.3) * a4, TEAL, 40, 24);
    // teal ticks next to the three checks
    const tp = [[15, A.HY0, A.FL2 + 4.5, 140, a2], [C.bath.trap[0], C.bath.trap[1], C.bath.trap[2], 110, a3], [C.found.wall[0], C.found.wall[1], C.found.wall[2], 210, a4]];
    tp.forEach(([x, y, z, dx, al], i) => { if (al <= 0) return; const p = env.scr(x, y, z); ctx.save(); ctx.globalAlpha *= al; tick(ctx, p[0] + dx, p[1] - (i === 2 ? 110 : 30), P(t, tk[i], tk[i] + 0.4), TEAL, 1.4); ctx.restore(); });
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), 'KEEP IT TOGETHER', [['a written warranty', TEAL, P(t, B.warranty - 0.3, B.warranty)], ['bills · product types · dated photos', INK, P(t, B.bills - 0.3, B.bills)]], { w: 660 });
    note(env, P(t, B.monsoon - 0.5, B.monsoon) * f, 'AFTER THE FIRST HEAVY MONSOON', [['walk the house and check', INK], ['if a leak shows up later, that file helps', TEAL, P(t, B.file - 0.5, B.file)]], { w: 720 });
  }
  return { from, to, keys, update, draw, words: ['testing', 'ponding', 'tiling', 'drain', 'below', 'flood', 'complete', 'gaps', 'drainage', 'warranty', 'bills', 'photos', 'monsoon', 'file'] };
};
