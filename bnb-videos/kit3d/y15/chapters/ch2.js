// Y15 chapter 2 — Single-floor layout (S2_1–S2_7). The buildable line stays; three translucent bands slide in (public · working · quiet) and the
// rooms rise band by band with chips (Living, Kitchen, Dining, Bedrooms); kitchen window ring; S2_5 "two or three bedrooms?" card (engineer);
// S2_6 bath cluster: teal wet wall + drain line; S2_7 the centre darkens, then a skylight + sun shaft light the dining area.
// [VERIFY: whether 2BHK or 3BHK fits the buildable area — engineer]. No room sizes.
import { W, gcard, chip, win, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P, house } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { zones: w('S2_1', 'zones'), bands: w('S2_1', 'bands'), s2: tl.start('S2_2'), pub: w('S2_2', 'public'), living: w('S2_2', 'living'), guests: w('S2_2', 'guests'),
    s3: tl.start('S2_3'), work: w('S2_3', 'working'), kitchen: w('S2_3', 'kitchen'), dining: w('S2_3', 'dining'), window: w('S2_3', 'window'),
    s4: tl.start('S2_4'), quiet: w('S2_4', 'quiet'), beds: w('S2_4', 'bedrooms'), noise: w('S2_4', 'noise'), s5: tl.start('S2_5'), third: w('S2_5', 'third'), paper: w('S2_5', 'paper'),
    s6: tl.start('S2_6'), cluster: w('S2_6', 'cluster'), wet: w('S2_6', 'wet'), drain: w('S2_6', 'drain'),
    s7: tl.start('S2_7'), light: w('S2_7', 'light'), dark: w('S2_7', 'dark'), court: w('S2_7', 'courtyard'), shaft: w('S2_7', 'shaft'), sky: w('S2_7', 'skylight'), fix: w('S2_7', 'fix') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.top, { s: 18, yaw: -0.45 })), HOLD(B.s2 - 0.2, Object.assign({}, C.top, { s: 18.5, yaw: -0.3 })),
    HOLD(B.s2 + 1.0, Object.assign({}, C.wide, { s: 17, yaw: -0.4, pitch: 0.88, fy: 16, tx: 1150 })), HOLD(B.s4 - 0.3, Object.assign({}, C.wide, { s: 17, yaw: -0.6, pitch: 0.86, fy: 22, tx: 1150 })),
    HOLD(B.s4 + 0.9, Object.assign({}, C.back, { s: 19 })), HOLD(B.s5 + 0.4, Object.assign({}, C.back, { s: 18, yaw: -0.2 })),
    HOLD(B.s6 + 0.2, Object.assign({}, C.baths)), HOLD(B.s7 - 0.3, Object.assign({}, C.baths, { yaw: -0.4, s: 36 })),
    HOLD(B.s7 + 0.9, Object.assign({}, C.dining)), HOLD(to + 0.3, Object.assign({}, C.dining, { yaw: -0.4, s: 28 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const rP = B.living - 0.2, rW = B.kitchen - 0.2, rQ = B.beds - 0.2;
    house.buildIn(t, { slab: [-10, -9], shell: [B.bands - 0.2, B.bands + 0.8], rooms: [rP, rP + 0.15, rW, rW + 0.3, rQ, rQ + 0.12, rQ + 0.24, rQ + 0.36], door: [rQ + 0.8, rQ + 1.3], window: [B.window - 0.6, B.window], landscape: [rQ + 0.6, rQ + 1.2] });
    P.buildLine.set(1, 1 - pr(t, B.bands, B.bands + 0.8));
    const bf = 1 - pr(t, B.s5 + 0.6, B.s5 + 1.4), soft = (t0) => 0.5 + 0.7 * pr(t, t0 - 0.2, t0 + 0.3);
    // three blue tints; the band being narrated takes the orange (one idea per moment)
    const act = t >= B.quiet - 0.2 && t < B.s5 ? 2 : t >= B.work - 0.2 && t < B.s4 ? 1 : t >= B.pub - 0.2 && t < B.s3 ? 0 : -1, BL = ['#8FB3DA', '#4F7CC0', '#2B5590'];
    ['public', 'working', 'quiet'].forEach((k, i) => P.bands[k].set(pr(t, B.bands - 0.3 + i * 0.2, B.bands + 0.4 + i * 0.2), bf * (act === i ? 1.1 : 0.8), act === i ? BRAND.orange : BL[i]));
    P.wetWall.set(pr(t, B.wet - 0.3, B.wet + 0.4), 1 - pr(t, B.s7, B.s7 + 0.6)); P.drain.set(pr(t, B.drain - 0.2, B.drain + 1.0) * (1 - pr(t, B.s7, B.s7 + 0.5)), 0.6);
    P.light.set(pr(t, B.dark - 0.4, B.dark + 0.3), pr(t, B.court - 0.2, B.court + 0.8));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Single-floor layout', from + 0.4);
    const za = win(env, t, B.pub, B.s5 + 0.6) * f;
    gcard(env, za, 'THREE ZONES, ROAD TO BACK', [['public · living', t < B.s3 && t > B.pub - 0.2 ? BRAND.orange : INK, pr(t, B.pub - 0.2, B.pub + 0.1)], ['working · kitchen + dining', t < B.s4 && t > B.work - 0.2 ? BRAND.orange : INK, pr(t, B.work - 0.2, B.work + 0.1)], ['quiet · bedrooms', t < B.s5 && t > B.quiet - 0.2 ? BRAND.orange : INK, pr(t, B.quiet - 0.2, B.quiet + 0.1)]], { size: 46, w: 420 });
    const la = win(env, t, B.living, B.s5) * f;
    chip(env, 'Living', [11, 14, 6.4], la, '#5A2A12'); chip(env, 'Kitchen', [6.5, 23, 6.4], la * pr(t, B.kitchen - 0.1, B.kitchen + 0.2), '#5A2A12'); chip(env, 'Dining', [18.5, 23, 6.4], la * pr(t, B.dining - 0.1, B.dining + 0.2), '#5A2A12');
    chip(env, 'Bedrooms', [15, 33, 6.4], la * pr(t, B.beds - 0.1, B.beds + 0.2), '#5A2A12');
    chip(env, 'window', [3, 23, 4.8], win(env, t, B.window, B.s4) * f, BRAND.orange); env.ring(env.scr(3, 23, 3), t, B.window - 0.05);
    chip(env, 'away from the road', [15, 34, 9], win(env, t, B.noise - 0.2, B.s5) * f, '#2F5F92', 22);
    const ta = win(env, t, B.s5 + 0.1, B.s6 - 0.1) * f;
    gcard(env, ta, 'TWO OR THREE BEDROOMS?', ['depends on your buildable area', ['test it on paper with your engineer', BRAND.orange, pr(t, B.paper - 0.5, B.paper)]], { size: 40 });
    const wa = win(env, t, B.wet + 0.1, B.s7) * f; chip(env, 'one wet wall', [14.5, 32, 7.4], wa, TEAL); chip(env, 'one drain line', [14.5, 38.6, 1.8], wa * pr(t, B.drain, B.drain + 0.4), TEAL);
    const ka = win(env, t, B.cluster - 0.2, B.s7 - 0.1) * f; gcard(env, ka, 'BATHROOMS', ['in one cluster', ['back to back, or near the kitchen', '#E9DED3']], { size: 42 });
    const da = win(env, t, B.dark, B.court + 0.2) * f; chip(env, 'dark in the centre', [15, 23, 7], da, '#4A5F7A');
    const oa = pr(t, B.court - 0.3, B.court) * f;
    gcard(env, oa, 'BRING LIGHT INTO THE MIDDLE', [['a small courtyard', INK, pr(t, B.court - 0.3, B.court)], ['an open shaft', INK, pr(t, B.shaft - 0.3, B.shaft)], ['a skylight over dining', BRAND.orange, pr(t, B.sky - 0.3, B.sky)]], { size: 42 });
  }
  return { from, to, keys, update, draw, words: ['zones', 'public', 'working', 'quiet', 'engineer', 'wet', 'courtyard', 'skylight'] };
};
