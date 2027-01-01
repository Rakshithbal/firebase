// Y60 chapter 3 — Light (S3_1–S3_6). The orange 3D board "the rule: every room, a window · to the outside or an open space"; S3_2 a checklist walks
// through the cut-away: both bedrooms light up as their outside windows glow (ticks), the kitchen window and the yard door glow and warm smoke
// arrows drift out; S3_3 the bathroom ventilators spin, the living room's front window glows beside the parked car; S3_4 bed 1 gets windows on two
// walls and teal breeze arrows cross it; S3_5 sunshades (chajjas) slide out over the windows and rain bounces off + 3D board "sunshade · chajja:
// its depth for your walls · ask your engineer"; S3_6 the stair stands in front of the living window (red) and moves back to its wall (teal); a soft
// light shaft over the passage: "ask your engineer: a small open shaft or a skylight".
// [VERIFY: sunshade depth and detailing; open shaft or skylight for a dark middle — engineer]. No sizes.
import { W, gcard, chip, win, tick, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { rule: w('S3_1', 'rule'), every: w('S3_1', 'every'), window: w('S3_1', 'window'), open: w('S3_1', 'open'),
    s2: tl.start('S3_2'), bedrooms: w('S3_2', 'bedrooms'), outside: w('S3_2', 'outside'), kitchen: w('S3_2', 'kitchen'), door: w('S3_2', 'door'), smoke: w('S3_2', 'smoke'), leave: w('S3_2', 'leave'),
    s3: tl.start('S3_3'), baths: w('S3_3', 'bathrooms'), vent: w('S3_3', 'ventilator'), dry: w('S3_3', 'dry'), living: w('S3_3', 'living'), front: w('S3_3', 'front'), car: w('S3_3', 'car'),
    s4: tl.start('S3_4'), two: w('S3_4', 'two'), air: w('S3_4', 'air'), other: w('S3_4', 'other'),
    s5: tl.start('S3_5'), sunshade: w('S3_5', 'sunshade'), chajja: w('S3_5', 'chajja'), rain: w('S3_5', 'rain'), stays: w('S3_5', 'stays'), eng: w('S3_5', 'engineer'), depth: w('S3_5', 'depth'),
    s6: tl.start('S3_6'), staircase: w('S3_6', 'staircase'), need: w('S3_6', 'need'), dark: w('S3_6', 'dark'), eng6: w('S3_6', 'engineer'), shaft: w('S3_6', 'shaft'), sky: w('S3_6', 'skylight') };
  const TOPV = { s: 27, yaw: -0.55, pitch: 0.5, tx: 1150, ty: 600, fx: 12, fy: 26, fz: 1 };
  const keys = [HOLD(from + 0.5, Object.assign({}, C.hero, { s: 18.2, yaw: -0.7 })), HOLD(B.rule - 0.4, Object.assign({}, C.hero, { s: 18.2, yaw: -0.6 })),
    HOLD(B.rule + 0.8, P.boardCam(P.boards.rule, { yaw: -0.2, tx: 1240 })), HOLD(B.s2 - 0.2, P.boardCam(P.boards.rule, { yaw: -0.35, tx: 1240 })),
    HOLD(B.s2 + 1.1, TOPV), HOLD(B.living - 0.4, Object.assign({}, TOPV, { yaw: -0.3 })),
    HOLD(B.living + 0.9, Object.assign({}, C.front, { s: 33, yaw: -0.25, pitch: 0.85, fy: 9 })), HOLD(B.s4 - 0.2, Object.assign({}, C.front, { s: 33, yaw: -0.4, pitch: 0.85, fy: 9 })),
    HOLD(B.s4 + 1.0, Object.assign({}, TOPV, { s: 36, yaw: -0.6, fx: 16.5, fy: 32 })), HOLD(B.s5 - 0.2, Object.assign({}, TOPV, { s: 36, yaw: -0.8, fx: 16.5, fy: 32 })),
    HOLD(B.s5 + 1.0, { s: 42, yaw: -1.3, pitch: 0.8, tx: 1150, ty: 600, fx: 20.5, fy: 29, fz: 4 }), HOLD(B.eng - 0.5, { s: 42, yaw: -1.15, pitch: 0.8, tx: 1150, ty: 600, fx: 20.5, fy: 29, fz: 4 }),
    HOLD(B.eng + 0.3, P.boardCam(P.boards.chajja, { yaw: -0.25, tx: 1240 })), HOLD(B.s6 - 0.2, P.boardCam(P.boards.chajja, { yaw: -0.38, tx: 1240 })),
    HOLD(B.s6 + 1.0, Object.assign({}, C.front, { s: 34, yaw: -0.3, pitch: 0.42, fy: 14 })), HOLD(B.dark - 0.4, Object.assign({}, C.front, { s: 34, yaw: -0.45, pitch: 0.42, fy: 14 })),
    HOLD(B.dark + 0.9, Object.assign({}, C.hero, { s: 26, yaw: -0.5, pitch: 0.85, fx: 12, fy: 24, fz: 4 })), HOLD(to + 0.3, Object.assign({}, C.hero, { s: 26, yaw: -0.35, pitch: 0.85, fx: 12, fy: 24, fz: 4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    P.boards.rule.set(pr(t, B.rule - 0.1, B.rule + 0.4) * (1 - pr(t, B.s2 + 0.3, B.s2 + 0.7)));
    // bedrooms
    const bd = win(env, t, B.bedrooms - 0.2, B.kitchen + 0.2);
    P.rooms.set(5, bd); P.rooms.set(6, bd); P.wins.set(5, pr(t, B.outside - 0.3, B.outside) * bd); P.wins.set(6, pr(t, B.outside - 0.3, B.outside) * bd); P.wins.set(7, pr(t, B.outside - 0.3, B.outside) * bd);
    // kitchen: window + yard door, smoke out
    const kt = win(env, t, B.kitchen - 0.2, B.s3 + 0.1); P.rooms.set(2, kt); P.wins.set(3, kt); P.wins.set(4, kt * pr(t, B.door - 0.3, B.door));
    P.house.ground.doors[1].open = 0.06 + 0.8 * pr(t, B.door - 0.3, B.door + 0.2) * (1 - pr(t, B.s3, B.s3 + 0.5));
    P.smoke.set(pr(t, B.smoke - 0.3, B.leave + 0.3) * (1 - pr(t, B.s3 - 0.1, B.s3 + 0.3)));
    // baths: fans spin; living: front window glows, the car parked aside
    const bt = win(env, t, B.baths - 0.2, B.living - 0.2); P.rooms.set(4, bt); P.rooms.set(7, bt); P.fans.set(1, bt, t);
    const lv = win(env, t, B.living - 0.2, B.s4 + 0.1); P.rooms.set(0, lv); P.wins.set(0, lv); P.wins.set(1, lv * 0.7);
    P.parking.setCar(pr(t, B.living - 0.4, B.front) * (1 - pr(t, B.s4, B.s4 + 0.6)));
    // two walls: bed 1, breeze in one side and out the other
    const tw = win(env, t, B.two - 0.2, B.s5 + 0.2); P.rooms.set(6, Math.max(bd, tw)); if (tw > 0.01) { P.wins.set(6, tw); P.wins.set(7, tw); }
    P.breeze.set(pr(t, B.air - 0.3, B.other) * (1 - pr(t, B.s5 - 0.1, B.s5 + 0.3)));
    // chajjas + rain
    P.chajjas.set(pr(t, B.sunshade - 0.3, B.chajja + 0.6)); P.rain.set(win(env, t, B.rain - 0.2, B.eng + 0.2), t);
    if (t > B.rain - 0.3 && t < B.eng + 0.3) { P.wins.set(5, 0.6 * win(env, t, B.stays - 0.4, B.eng + 0.2)); P.wins.set(6, 0.6 * win(env, t, B.stays - 0.4, B.eng + 0.2)); }
    P.boards.chajja.set(pr(t, B.eng - 0.1, B.eng + 0.4) * (1 - pr(t, B.s6 + 0.3, B.s6 + 0.7)));
    // the stair in front of a window (red) → back to its wall (teal); a soft light shaft in the middle
    const sa = pr(t, B.staircase - 0.5, B.staircase), sf = pr(t, B.need - 0.1, B.need + 0.8);
    if (t > B.s6 - 0.6) { P.stair.set(1, P.stair.pose('inside', 'window', sa * (1 - sf)), sf > 0.02 ? TEAL : RED, sf > 0.02 ? sf * (1 - pr(t, B.dark - 0.2, B.dark + 0.4)) : sa);
      P.wins.set(0, 0.8 * sf * (1 - pr(t, B.dark - 0.2, B.dark + 0.4))); }
    P.light.set(pr(t, B.shaft - 0.6, B.shaft + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Light', from + 0.4);
    const ca = win(env, t, B.s2 + 0.2, B.s4 - 0.2) * f;
    gcard(env, ca, 'EVERY ROOM, A WINDOW', [['both bedrooms', INK, pr(t, B.bedrooms - 0.3, B.bedrooms)], ['the kitchen', INK, pr(t, B.kitchen - 0.3, B.kitchen)], ['the bathrooms', INK, pr(t, B.baths - 0.3, B.baths)], ['the living room', INK, pr(t, B.living - 0.3, B.living)]], { size: 40 });
    if (ca > 0.01) { const { ctx } = env; ctx.save(); ctx.globalAlpha = ca; [B.outside, B.leave, B.dry, B.car].forEach((t0, i) => tick(ctx, 480, 410 + i * 48.8 - 4, pr(t, t0, t0 + 0.4), TEAL, 1)); ctx.restore(); }
    chip(env, 'a window on an outside wall', [20.4, 29, 6.4], win(env, t, B.outside, B.kitchen) * f, TEAL, 22);
    chip(env, 'smoke + heat leave', [-1.5, 30, 6.4], win(env, t, B.smoke, B.s3) * f, LABEL, 22); chip(env, 'door to the yard', [4.2, 36.5, 5.4], win(env, t, B.door, B.s3) * f, LABEL, 22);
    chip(env, 'ventilator · exhaust fan', [21, 20.8, 6.4], win(env, t, B.vent - 0.1, B.living - 0.2) * f, TEAL, 22);
    chip(env, 'a good front window', [11.2, 10.6, 6.0], win(env, t, B.front - 0.1, B.s4) * f, TEAL, 22); chip(env, "the car won't block it", [P.parking.CAR[0], P.parking.CAR[1], 4.0], win(env, t, B.car - 0.1, B.s4) * f, LABEL, 22);
    chip(env, 'windows on two walls', [17.5, 34, 6.6], win(env, t, B.two, B.s5) * f, TEAL, 24); chip(env, 'air in · air out', [22.5, 36.5, 4.2], win(env, t, B.air + 0.3, B.s5) * f, TEAL, 22);
    chip(env, 'sunshade · chajja', [21.4, 25.7, 6.2], win(env, t, B.chajja - 0.2, B.eng) * f, BRAND.orange, 24);
    const ka = win(env, t, B.rain - 0.2, B.eng - 0.1) * f;
    gcard(env, ka, 'A CHAJJA', [['keeps out rain and harsh sun', INK], ['the window stays open', TEAL, pr(t, B.stays - 0.3, B.stays)]], { size: 42 });
    chip(env, 'blocks the window', [11.2, 12.9, 6.0], win(env, t, B.staircase, B.need + 0.2) * f, RED, 24);
    chip(env, 'back to its wall', [18.7, 14.9, 6.6], win(env, t, B.need + 0.5, B.dark) * f, TEAL, 24);
    const da = win(env, t, B.dark - 0.2, to) * f;
    gcard(env, da, 'STILL DARK IN THE MIDDLE?', [['a small open shaft or a skylight', BRAND.orange, pr(t, B.shaft - 0.5, B.shaft)], ['ask your engineer', TEAL, pr(t, B.eng6 - 0.3, B.eng6)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['rule', 'window', 'bedrooms', 'kitchen', 'smoke', 'bathrooms', 'ventilator', 'living', 'two', 'air', 'sunshade', 'chajja', 'rain', 'engineer', 'staircase', 'dark', 'shaft', 'skylight'] };
};
