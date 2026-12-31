// Y38 chapter 2 — Single floor (S2_1–S2_5), house A. The long, low single-floor house fills the buildable area (3D sign OPTION A · one easy floor);
// living + front bedroom glow along the front with window glow; the kitchen glows on the side wall and its back door opens onto a teal utility yard;
// "two weak spots": the middle hall dims, then three skylights punch through and light it; a red walking line stretches from the kitchen to the far
// bedroom, then a short teal one (rooms used most kept close); S2_5 foundation strip + roof slab glow orange, 3D board "compare both options with your
// engineer". [VERIFY: spread single floor vs compact duplex — foundation and roof area — engineer]. No sizes.
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { first: w('S2_1', 'first'), big: w('S2_1', 'big'), stairs: w('S2_1', 'stairs'), level: w('S2_1', 'level'), elders: w('S2_1', 'elders'), decades: w('S2_1', 'decades'),
    s2: tl.start('S2_2'), living: w('S2_2', 'living'), bedroom: w('S2_2', 'bedroom'), windows: w('S2_2', 'windows'), kitchen: w('S2_2', 'kitchen'), side: w('S2_2', 'side'), door: w('S2_2', 'door'), utility: w('S2_2', 'utility'),
    s3: tl.start('S2_3'), weak: w('S2_3', 'weak'), middle: w('S2_3', 'middle'), dark: w('S2_3', 'dark'), court: w('S2_3', 'courtyard'), sky: w('S2_3', 'skylights'),
    s4: tl.start('S2_4'), walks: w('S2_4', 'walks'), kit: w('S2_4', 'kitchen'), beds: w('S2_4', 'bedrooms'), keep: w('S2_4', 'keep'), close: w('S2_4', 'close'),
    s5: tl.start('S2_5'), found: w('S2_5', 'foundation'), roof: w('S2_5', 'roof'), compact: w('S2_5', 'compact'), eng: w('S2_5', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 11, yaw: -0.8 })), HOLD(B.elders - 0.4, Object.assign({}, C.hero, { s: 11.5, yaw: -0.55 })),
    HOLD(B.s2 + 0.6, Object.assign({}, C.front, { s: 15, fy: 18, yaw: -0.3 })), HOLD(B.kitchen - 0.4, Object.assign({}, C.front, { s: 15, fy: 18, yaw: -0.5 })),
    HOLD(B.kitchen + 0.8, Object.assign({}, C.back, { s: 15, fx: 12, yaw: 0.35, pitch: 0.85 })), HOLD(B.s3 - 0.2, Object.assign({}, C.back, { s: 15, fx: 12, yaw: 0.2, pitch: 0.85 })),
    HOLD(B.s3 + 0.9, Object.assign({}, C.mid, { s: 17 })), HOLD(B.s4 - 0.2, Object.assign({}, C.mid, { s: 17, yaw: -0.35 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.top, { s: 13, yaw: -0.2, fy: 32 })), HOLD(B.s5 - 0.2, Object.assign({}, C.top, { s: 13, yaw: -0.35, fy: 32 })),
    HOLD(B.s5 + 0.9, Object.assign({}, C.wide, { s: 12.2, yaw: -0.75, pitch: 0.9, tx: 1150 })), HOLD(B.eng - 0.5, Object.assign({}, C.wide, { s: 12.2, yaw: -0.55, pitch: 0.9, tx: 1150 })),
    HOLD(B.eng + 0.6, P.boardCam(P.boards.compare, { yaw: -0.25, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.compare, { yaw: -0.36, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const r0 = B.big - 0.3;
    P.A.storeys[0].doors[6].open = 0.06 + 0.8 * pr(t, B.door - 0.2, B.door + 0.5);
    P.A.buildIn(t, { slab: [-10, -9], shell: [r0, r0 + 0.9], rooms: [r0 + 0.2, r0 + 0.3, r0 + 0.45, r0 + 0.55, r0 + 0.6, r0 + 0.7, r0 + 0.8, r0 + 0.85, r0 + 0.9, r0 + 0.95, r0 + 1.0, r0 + 1.0], door: [r0 + 1.4, r0 + 1.9], window: [r0 + 1.2, r0 + 1.8], landscape: [r0, r0 + 1] });
    P.boards.single.set(pr(t, B.first - 0.2, B.first + 0.3) * (1 - pr(t, B.s2 - 0.2, B.s2 + 0.2)));
    const fg = win(env, t, B.living - 0.2, B.kitchen + 0.2); P.frontGlow[0].set(pr(t, B.living - 0.2, B.living + 0.3) * fg); P.frontGlow[1].set(pr(t, B.bedroom - 0.2, B.bedroom + 0.3) * fg);
    P.A.glowWindows(0.6 * win(env, t, B.windows - 0.3, B.kitchen + 0.2));
    P.kitchenGlow.set(win(env, t, B.kitchen - 0.2, B.s3 + 0.2));
    P.yardA.set(win(env, t, B.utility - 0.3, B.s3 + 0.4));
    P.middle.set(pr(t, B.middle - 0.2, B.dark + 0.2) * (1 - pr(t, B.sky, B.sky + 0.8)), pr(t, B.sky - 0.1, B.sky + 0.9));
    P.walks.set(pr(t, B.walks, B.beds + 0.5) * (1 - pr(t, B.keep, B.keep + 0.5)), pr(t, B.keep + 0.2, B.close + 0.3) * (1 - pr(t, B.s5, B.s5 + 0.4)));
    P.spread.set(pr(t, B.found - 0.3, B.found + 0.6) * (1 - pr(t, to - 0.8, to - 0.3)), pr(t, B.roof - 0.3, B.roof + 0.6) * (1 - pr(t, to - 0.8, to - 0.3)));
    P.boards.compare.set(pr(t, B.eng - 0.1, B.eng + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Option A: one floor', from + 0.4);
    gcard(env, win(env, t, B.stairs - 0.2, B.s2) * f, 'ONE BIG FLOOR', [['no stairs to climb', INK, pr(t, B.stairs - 0.2, B.stairs + 0.1)], ['every room on one level', INK, pr(t, B.level - 0.3, B.level)], ['easy for elders, for decades', BRAND.orange, pr(t, B.elders - 0.3, B.elders)]], { size: 42 });
    const la = win(env, t, B.living, B.s3) * f;
    chip(env, 'Living', [13, 18, 6.2], la, LABEL); chip(env, 'Bedroom', [29, 18, 6.2], la * pr(t, B.bedroom - 0.1, B.bedroom + 0.2), LABEL);
    chip(env, 'good windows', [20, 11, 4.4], win(env, t, B.windows, B.kitchen) * f, '#B8862F');
    chip(env, 'Kitchen · side wall', [9, 45, 6.4], win(env, t, B.kitchen, B.s3) * f, BRAND.orange); chip(env, 'utility yard', [10, 56, 1.0], win(env, t, B.utility, B.s3 + 0.3) * f, TEAL);
    const fixS = t < B.walks - 0.2 ? 'courtyard or skylights, from the start' : 'keep the rooms you use most close';
    const fixA = t < B.walks - 0.2 ? pr(t, B.court - 0.3, B.court) * (1 - pr(t, B.walks - 0.5, B.walks - 0.2)) : pr(t, B.keep - 0.2, B.keep + 0.1);
    gcard(env, win(env, t, B.weak - 0.2, B.s5) * f, 'TWO WEAK SPOTS', [['a dark middle', INK, 1], ['long walks', INK, pr(t, B.walks - 0.3, B.walks)], [fixS, TEAL, fixA]], { size: 42, w: 640 });
    chip(env, 'dark middle', [20, 31, 6.6], win(env, t, B.dark - 0.1, B.sky + 0.4) * f, '#2A3B52'); chip(env, 'skylights', [20, 31, 7.6], win(env, t, B.sky + 0.4, B.s4) * f, '#B8862F');
    chip(env, 'long walk', [18, 24, 1.5], win(env, t, B.beds, B.keep + 0.2) * f, RED); chip(env, 'kept close', [12, 33, 1.5], win(env, t, B.close - 0.2, B.s5) * f, TEAL);
    const sa = win(env, t, B.found, B.eng + 0.3) * f; chip(env, 'more foundation', [36, 40, 0.6], sa, BRAND.orange); chip(env, 'more roof', [20, 30, 7.2], sa * pr(t, B.roof, B.roof + 0.3), BRAND.orange);
  }
  return { from, to, keys, update, draw, words: ['first', 'stairs', 'elders', 'living', 'bedroom', 'kitchen', 'utility', 'dark', 'skylights', 'walks', 'close', 'foundation', 'roof', 'engineer'] };
};
