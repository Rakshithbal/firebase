// Y63 chapter 3 — Heat and comfort (S3_1–S3_4). A sun swings over the tile; orange heat arrows push into each wall sample — on the AAC wall they slow and
// fade among the air pockets, "usually cooler in the day" (S3_1); the red brick wall glows warm through the day, then at dusk (night tint) it lets out a soft
// glow (S3_2); fly-ash "depends on the product" (S3_3); pull back to the RCC frame: roof, window shade and a cross-breeze line light up one by one, orange
// "the whole house decides comfort" (S3_4). [VERIFY: AAC insulation; clay thermal mass; fly-ash varies; roof/windows/shade/ventilation often matter more — engineer]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Fr = C.frame;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { summer: w('S3_1', 'summer'), pockets: w('S3_1', 'pockets'), cooler: w('S3_1', 'cooler'), aft: w('S3_1', 'afternoon'), s2: tl.start('S3_2'), soaks: w('S3_2', 'soaks'), night: w('S3_2', 'night'),
    s3: tl.start('S3_3'), product: w('S3_3', 'product'), s4: tl.start('S3_4'), roof: w('S3_4', 'roof'), windows: w('S3_4', 'windows'), shade: w('S3_4', 'shade'), cross: w('S3_4', 'crossventilation'),
    alone: w('S3_4', 'alone'), eng: w('S3_4', 'engineer') };
  const keys = [HOLD(from + 0.6, cam(K.sky, { s: 19, yaw: -0.36 })), HOLD(B.pockets - 0.3, cam(K.s2, { s: 50, yaw: -0.22 })), HOLD(B.aft - 0.4, cam(K.samples, { s: 30, yaw: -0.1 })),
    HOLD(B.s2 + 0.1, cam(K.s0, { s: 52, yaw: -0.3 })), HOLD(B.night - 0.5, cam(K.s0, { s: 44, yaw: -0.46, fy: 10 })), HOLD(B.s3 + 0.1, cam(K.s1, { s: 50, yaw: -0.18 })),
    HOLD(B.s4 + 0.2, cam(K.frame, { s: 20, yaw: -0.34, fy: 22 })), HOLD(B.windows - 0.2, cam(K.frame, { s: 28, yaw: -0.16, fz: 3.2 })), HOLD(B.alone - 0.2, cam(K.wide, { s: 16, yaw: -0.3 })), HOLD(to + 0.4, cam(K.wide, { s: 16.5, yaw: -0.22 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const day = P(t, from + 0.3, B.s2 + 3) * (1 - P(t, B.night - 0.8, B.night + 0.2));
    const hot = P(t, B.summer - 0.2, B.summer + 0.6) * (1 - P(t, B.s4 - 0.4, B.s4));
    const warm = P(t, B.soaks - 0.3, B.soaks + 0.8) * (1 - P(t, B.night - 0.4, B.night + 0.4)) + 0.2 * P(t, B.s2 - 0.5, B.s2);
    const nightK = P(t, B.night - 0.6, B.night + 0.2) * (1 - P(t, B.s3 + 0.3, B.s3 + 1.2));
    S.forEach((s, i) => s.set({ show: 1, heat: i === 0 ? warm * (1 - nightK * 0.6) : 0, hi: i === 2 ? P(t, B.cooler - 0.2, B.cooler + 0.2) * (1 - P(t, B.s2 - 0.3, B.s2)) : (i === 1 ? P(t, B.product - 0.4, B.product) * (1 - P(t, B.s4 - 0.3, B.s4)) : 0), hiCol: i === 2 ? TEAL : BRAND.orange }));
    const arc = 0.15 + 0.75 * P(t, from, B.night);
    C.sun.set({ show: hot * (1 - nightK), arc, low: t > B.aft - 0.3, t, heat: [hot * (1 - P(t, B.night - 0.6, B.night)), hot * (1 - P(t, B.s2 - 0.3, B.s2)) + P(t, B.s3 - 0.2, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)), hot * (1 - P(t, B.s2 - 0.3, B.s2))],
      dusk: nightK });
    env.night(0.7 * nightK);
    const fr = P(t, B.s4 - 0.6, B.s4 + 0.4);
    Fr.set({ t, show: fr, rise: 1, walls: [1, 1, 1], roof: P(t, B.roof - 0.3, B.roof + 0.3), roofGlow: U.bump(t, B.roof + 0.4, 0.9) + 0.4 * P(t, B.alone - 0.4, B.alone) * 0,
      shade: P(t, B.windows - 0.3, B.windows + 0.3), shadeGlow: P(t, B.windows, B.shade + 0.6) * (1 - P(t, B.cross + 0.4, B.cross + 0.8)), breeze: P(t, B.cross - 0.2, B.cross + 0.4) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Heat and comfort', from + 0.4);
    note(env, P(t, B.summer - 0.2, B.summer + 0.2) * (1 - P(t, B.pockets - 0.6, B.pockets - 0.2)), 'A HOT SUMMER', [['walls matter', INK]], { w: 480 });
    chip(env, 'air pockets slow the heat', S[2].face(0, 0.9), P(t, B.pockets - 0.1, B.pockets + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), TEAL, 60, 24);
    note(env, P(t, B.cooler - 0.4, B.cooler) * (1 - P(t, B.s2 - 0.3, B.s2)), 'AAC', [['usually cooler in the day', TEAL], ['on walls facing the afternoon sun', INK, P(t, B.aft - 0.4, B.aft)]], { w: 640 });
    note(env, P(t, B.s2 + 0.2, B.s2 + 0.6) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CLAY BRICK', [['soaks up heat in the day', INK, P(t, B.soaks - 0.4, B.soaks)], ['gives some back at night', '#FFB37E', P(t, B.night - 0.4, B.night)]], { w: 580 });
    chip(env, 'depends on the product', S[1].top, P(t, B.product - 0.5, B.product - 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 30, 26);
    chip(env, 'roof', Fr.roofAt, P(t, B.roof, B.roof + 0.3) * (1 - P(t, B.alone - 0.4, B.alone)), BRAND.orange, 40, 26, -160);
    chip(env, 'windows · shade', Fr.winAt, P(t, B.windows, B.windows + 0.3) * (1 - P(t, B.alone - 0.4, B.alone)), BRAND.orange, 100, 24);
    chip(env, 'cross-breeze', [15, 24, C.at.ZT + 4], P(t, B.cross, B.cross + 0.3) * (1 - P(t, B.alone - 0.4, B.alone)), TEAL, 40, 24, 180);
    note(env, P(t, B.alone - 0.5, B.alone) * f, 'DON\'T CHOOSE ON HEAT ALONE', [['the whole house decides comfort', BRAND.orange], ['ask your engineer how it fits', TEAL, P(t, B.eng - 0.4, B.eng)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['summer', 'pockets', 'cooler', 'afternoon', 'soaks', 'night', 'product', 'roof', 'windows', 'shade', 'crossventilation', 'alone', 'engineer', 'house'] };
};
