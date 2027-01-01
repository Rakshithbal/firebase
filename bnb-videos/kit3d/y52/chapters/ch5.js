// Y52 chapter 5 — Checks before you approve (S5_1–S5_7). Walls up: a dotted teal walking line traces a day (in, bags, cook, eat, sleep); bed,
// wardrobe and dining table drop in, the wardrobe hovers red with no free wall in bed 2 until its window shifts along the wall (teal) and it lands;
// two door arcs in the lobby corner collide (red), then one door flips its swing (teal); teal ticks pop over each bedroom and the bath (window or
// ventilator); the stair landing glows, card "headroom: ask your engineer"; north arrow, plot model and the overall bars come back; the 3D checks
// board lands in front. [VERIFY: stair headroom wording — engineer; changes to an approved plan may need permission — local authority].
import { W, gcard, chip, win, lift, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { walk: w('S5_1', 'walk'), come: w('S5_1', 'come'), sleep: w('S5_1', 'sleep'), path: w('S5_1', 'path'),
    s2: tl.start('S5_2'), furniture: w('S5_2', 'furniture'), bed: w('S5_2', 'bed'), wardrobe: w('S5_2', 'wardrobe'), dining: w('S5_2', 'dining'), big: w('S5_2', 'big'), storage: w('S5_2', 'storage'),
    s3: tl.start('S5_3'), swing: w('S5_3', 'swing'), hit: w('S5_3', 'hit'), another: w('S5_3', 'another'), furn: w('S5_3', 'furniture'),
    s4: tl.start('S5_4'), bedroom: w('S5_4', 'bedroom'), bathroom: w('S5_4', 'bathroom'), window: w('S5_4', 'window'), vent: w('S5_4', 'ventilator'),
    s5: tl.start('S5_5'), stairs: w('S5_5', 'stairs'), engineer: w('S5_5', 'engineer'), headroom: w('S5_5', 'headroom'),
    s6: tl.start('S5_6'), north: w('S5_6', 'north'), plot: w('S5_6', 'plot'), site: w('S5_6', 'site'),
    s7: tl.start('S5_7'), revised: w('S5_7', 'revised'), writing: w('S5_7', 'writing'), permission: w('S5_7', 'permission'), authority: w('S5_7', 'authority') };
  const fixW = B.storage + 0.5;   // the window shifts, the wardrobe lands
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 15, yaw: -0.35, pitch: 0.5, tx: 1150 })), HOLD(B.path - 0.3, Object.assign({}, C.top, { s: 15.5, yaw: -0.15, pitch: 0.5, tx: 1150 })),
    HOLD(B.s2 + 0.5, Object.assign({}, C.hero, { s: 15, yaw: -0.55 })), HOLD(B.wardrobe + 0.4, Object.assign({}, C.bath, { s: 28, yaw: -1.0, pitch: 0.75, fx: 24, fy: 13.5 })),
    HOLD(fixW + 1.0, Object.assign({}, C.bath, { s: 28, yaw: -1.2, pitch: 0.75, fx: 24, fy: 13.5 })),
    HOLD(B.s3 + 0.6, Object.assign({}, C.lobby, { s: 34, yaw: -0.2, pitch: 0.55 })), HOLD(B.furn, Object.assign({}, C.lobby, { s: 35, yaw: -0.4, pitch: 0.55 })),
    HOLD(B.s4 + 0.4, Object.assign({}, C.top, { s: 14, yaw: -0.3, pitch: 0.55, tx: 1150 })), HOLD(B.vent, Object.assign({}, C.top, { s: 14, yaw: -0.5, pitch: 0.58, tx: 1150 })),
    HOLD(B.s5 + 0.5, Object.assign({}, C.lobby, { s: 30, yaw: -0.2, pitch: 0.78, fx: 18.5, fy: 11 })), HOLD(B.s6 - 0.3, Object.assign({}, C.lobby, { s: 30, yaw: -0.35, pitch: 0.78, fx: 18.5, fy: 11 })),
    HOLD(B.s6 + 0.7, { s: 12, yaw: -0.2, pitch: 0.7, tx: 1040, ty: 580, fx: 23, fy: 20, fz: 0 }), HOLD(B.s7 - 0.2, { s: 12.5, yaw: -0.35, pitch: 0.7, tx: 1040, ty: 580, fx: 23, fy: 20, fz: 0 }),
    HOLD(B.s7 + 1.0, P.boardCam(P.boards.checks, { s: 34, yaw: -0.2, tx: 1180, ty: 500 })), HOLD(to + 0.3, P.boardCam(P.boards.checks, { s: 35, yaw: -0.05, tx: 1180, ty: 500 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    lift(P, 0.55, 0.6);
    P.walk.set(pr(t, B.walk - 0.2, B.sleep + 0.4) * (1 - pr(t, B.s2 + 0.3, B.s2 + 0.8)), 1);
    const fx = pr(t, fixW, fixW + 1.0);
    P.furniture.set(pr(t, B.bed - 0.5, B.dining + 0.5), pr(t, B.wardrobe - 0.3, B.wardrobe + 0.3), fx);
    P.windows.w3.set(0.55, fx, fx > 0.02 && fx < 1 ? TEAL : (t > fixW - 1.6 && t < fixW ? RED : undefined));
    // doors in the lobby corner: D2 (bed 2) and D4 (lobby/dining) collide, then D4 flips
    const dO = pr(t, B.swing - 0.4, B.hit + 0.2), flip = pr(t, B.another + 1.2, B.another + 2.0);
    const D2 = P.doors.byCode('D2'), D4 = P.doors.byCode('D4');
    if (t > B.s3 - 0.3) { D2.set(0.55, 0.85 * dO); D4.set(0.55, 0.85 * dO, flip); const red = t < B.another + 1.4;
      D2.arc.set(pr(t, B.swing, B.hit) * (1 - pr(t, B.s4 - 0.4, B.s4)), 1, red ? RED : BRAND.orange); D4.arc.set(pr(t, B.swing, B.hit) * (1 - flip), 1, RED); D4.arc2.set(flip * (1 - pr(t, B.s4 - 0.4, B.s4)), flip, TEAL); }
    P.ticks.set([pr(t, B.bedroom - 0.2, B.bedroom + 0.3), pr(t, B.bedroom, B.bedroom + 0.5), pr(t, B.window - 0.2, B.window + 0.3), pr(t, B.vent - 0.3, B.vent + 0.2)].map((v) => v * (1 - pr(t, B.s5 - 0.2, B.s5 + 0.3))));
    P.stair.set(1, 0, win(env, t, B.stairs - 0.2, B.s6));
    P.north.set(pr(t, B.north - 0.3, B.north + 0.4) * (1 - pr(t, B.s7 + 0.4, B.s7 + 0.9))); { const mm = pr(t, B.site - 0.5, B.site + 0.2) * (1 - pr(t, B.s7 + 0.4, B.s7 + 0.9)); P.mini.set(mm); if (mm > 0.01) env.setCity(0.22 - 0.2 * mm); }
    const pd = pr(t, B.plot - 0.3, B.plot + 0.5) * (1 - pr(t, B.s7 + 0.4, B.s7 + 0.9)); P.dims.back.set(pd, TEAL); P.dims.left.set(pd, TEAL);
    P.boards.checks.set(pr(t, B.s7 + 0.2, B.s7 + 0.8));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Checks before you approve', from + 0.4);
    const wa = win(env, t, B.walk, B.s2) * f; gcard(env, wa, 'WALK THROUGH A DAY', [['come in · bags · cook', INK, pr(t, B.come - 0.2, B.come + 0.1)], ['eat · sleep', INK, pr(t, B.sleep - 0.6, B.sleep - 0.3)], ['is the path clear?', TEAL, pr(t, B.path - 0.3, B.path)]], { size: 44 });
    chip(env, 'no clear wall for storage', [25.7, 15.6, 9.6], win(env, t, B.storage - 0.5, fixW + 0.3) * f, RED, 24);
    chip(env, 'window moved: wall free', [27, 14.5, 6.4], win(env, t, fixW + 0.9, B.s3) * f, TEAL, 24);
    chip(env, 'doors hit each other', [15.5, 16.5, 7.5], win(env, t, B.hit, B.another + 1.4) * f, RED, 26);
    chip(env, 'swing flipped', [19.2, 20.6, 3.4], win(env, t, B.another + 1.9, B.s4) * f, TEAL, 26);
    const va = win(env, t, B.bedroom - 0.2, B.s5 - 0.1) * f; gcard(env, va, 'EVERY BEDROOM + BATHROOM', [['a window or a ventilator', TEAL], ['to the outside', INK]], { size: 44 });
    const ha = win(env, t, B.engineer - 0.3, B.s6 - 0.1) * f; gcard(env, ha, 'HEADROOM AT THE STAIRS', [['under beams and landings', INK], ['ask your engineer', TEAL, pr(t, B.engineer - 0.2, B.engineer + 0.1)]], { size: 44 });
    const na = win(env, t, B.north - 0.2, B.s7) * f; gcard(env, na, 'MATCH', [['north arrow + plot size', BRAND.orange], ['to your documents', INK, pr(t, B.plot + 0.2, B.plot + 0.5)], ['and to the site', INK, pr(t, B.site - 0.3, B.site)]], { size: 44 });
    const ra = win(env, t, B.revised - 0.4, to) * f; gcard(env, ra, 'LATER CHANGES', [['a revised drawing, in writing', INK], ['some may need permission', INK, pr(t, B.permission - 0.3, B.permission)], ['from your local authority', INK, pr(t, B.authority - 0.3, B.authority)]], { size: 40 });
  }
  return { from, to, keys, update, draw, words: ['walk', 'path', 'furniture', 'bed', 'wardrobe', 'dining', 'storage', 'swing', 'door', 'window', 'ventilator', 'headroom', 'engineer', 'north', 'plot', 'revised', 'writing', 'permission'] };
};
