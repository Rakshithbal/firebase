// Y33 part 0 — OPENING (0 – S1_1). The cut-away house on the tile: a coat rolls over the terrace and the bathroom floor and tiles slide over
// both (L1, "how it was put on"), red drips start in the room below; L2 rewind: tiles and coat off, then dust ("dusty"), the bathroom corner
// glows red ("corner"), the terrace tilts the wrong way ("wrong way"), "test skipped" (red chip); L3 tiles slide back on ("covered"), rain,
// drips below; L4 five mini markers pop on their words (dust · corner · level · drop · tin) and the title "Waterproofing Mistakes" lands.
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPut = w('L1', 'put'), L2 = tl.start('L2'), tDust = w('L2', 'dusty'), tCor = w('L2', 'corner'), tWrong = w('L2', 'wrong'), tSkip = w('L2', 'skipped');
  const L3 = tl.start('L3'), tCov = w('L3', 'covered'), tHid = w('L3', 'hidden'), tRain = w('L3', 'rain');
  const L4 = tl.start('L4'), M = [w('L4', 'five'), w('L4', 'mistakes'), w('L4', 'terrace'), w('L4', 'bathroom'), w('L4', 'check')], TITLE = L4 + 0.3;
  const keys = [HOLD(0, cam(K.wide, { s: 14, yaw: -0.5 })), HOLD(2.4, cam(K.top, { s: 22, yaw: -0.3 })), HOLD(tPut - 0.3, cam(K.room, { s: 26, yaw: -0.2 })),
    HOLD(L2 + 0.2, cam(K.top, { s: 25, yaw: -0.15 })), HOLD(tWrong - 0.6, cam(K.terrace, { s: 34, yaw: -0.3 })), HOLD(L3 + 0.2, cam(K.wide, { s: 17, yaw: -0.25, fz: 5 })),
    HOLD(tRain + 0.2, cam(K.room, { s: 28, yaw: -0.1 })), HOLD(L4 + 0.2, cam(K.markers, { ty: 470, s: 44 })), HOLD(to + 0.4, cam(K.markers, { ty: 470, s: 46, yaw: 0.06 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const off = P(t, L2, L2 + 0.7), on2 = P(t, tCov - 0.3, tCov + 0.6) * (1 - P(t, L4, L4 + 0.6));
    const c1 = P(t, 0.6, 2.6) * (1 - off); C.coatT.set(Math.max(c1, on2)); C.coatB.set(Math.max(P(t, 0.9, 2.9) * (1 - off), on2)); C.roller.set(P(t, 0.6, 2.6), 1 - off);
    C.tiles.set(Math.max(P(t, 2.7, 3.7) * (1 - off), on2), Math.max(P(t, 3.0, 4.0) * (1 - off), on2));
    const drip = Math.max(P(t, tPut - 0.2, tPut + 0.4) * (1 - off), P(t, tRain - 0.3, tRain + 0.3) * (1 - P(t, L4, L4 + 0.5)));
    C.below.set(drip, drip, drip, drip, t);
    C.dust.set(P(t, tDust - 0.2, tDust + 0.3) * (1 - P(t, tCov - 0.5, tCov)), t);
    C.edges.set(P(t, tCor - 0.2, tCor + 0.2) * (1 - P(t, tCov - 0.5, tCov)), 0, 0);
    const tl2 = P(t, tWrong - 0.4, tWrong + 0.4) * (1 - P(t, tCov - 0.5, tCov)); C.TF.tilt(-0.035 * tl2, -0.035 * tl2); C.puddles.set(P(t, tWrong, tWrong + 0.8) * (1 - P(t, tCov - 0.5, tCov)), 0);
    env.rain(P(t, tRain - 0.5, tRain + 0.3) * (1 - P(t, L4 - 0.2, L4 + 0.4)));
    C.markers.each(M.map((tm) => P(t, tm - 0.15, tm + 0.3)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const k1 = P(t, w('L1', 'bad') - 0.2, w('L1', 'bad') + 0.2) * (1 - P(t, tPut - 0.4, tPut - 0.1));
    note(env, k1, 'MOST LEAKS', [["aren't a bad product", INK]]);
    note(env, P(t, tPut - 0.2, tPut + 0.2) * (1 - P(t, L2 - 0.3, L2)), 'MOST LEAKS', [['come from how it was put on', BRAND.orange]]);
    const e2 = 1 - P(t, L3 - 0.3, L3);
    chip(env, 'dusty surface', C.dust.at, P(t, tDust, tDust + 0.3) * e2, '#D93A2B', 30, 24);
    chip(env, 'corner untreated', C.edges.corner, P(t, tCor, tCor + 0.3) * (1 - P(t, tWrong - 0.9, tWrong - 0.6)), '#D93A2B', 40, 24);
    chip(env, 'slopes the wrong way', C.puddles.T, P(t, tWrong, tWrong + 0.3) * e2, '#D93A2B', 50, 24);
    chip(env, 'test skipped', [20.8, 22, 10.4], P(t, tSkip - 0.1, tSkip + 0.3) * e2, '#D93A2B', 40, 24);
    note(env, P(t, tHid - 0.4, tHid) * (1 - P(t, L4 - 0.3, L4)), 'ONCE IT IS COVERED', [['its mistakes stay hidden', INK], ['until the first heavy rain', '#D93A2B', P(t, tRain - 0.4, tRain)]]);
    const lab = ['surface', 'corners', 'slope', 'test', 'product']; const fa = 1 - P(t, to - 0.3, to);
    lab.forEach((s, i) => chip(env, s, C.markers.at[i], P(t, M[i], M[i] + 0.3) * fa, '#2F5F92', 30, 24));
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 720, 900, 150, 1); env.slam('Waterproofing Mistakes', 960, 790, 80, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 220 * e, 838, 440 * e, 6); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['put', 'dusty', 'corner', 'wrong', 'skipped', 'hidden', 'rain', 'five', 'terrace', 'bathroom', 'check'] };
}
