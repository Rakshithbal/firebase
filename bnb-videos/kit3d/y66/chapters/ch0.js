// Y66 part 0 — OPENING (0 – S1_1). L1 the counter's two top pieces drop onto the carcasses on the lifted tile, the hob lights on "hot" ("every day:
// turmeric · hot vessels · a heavy knife"); L2 the two slab samples rise on their stands on "granite" / "quartz" (their 3D name tags rise with them),
// "both can look great in a showroom"; L3 title card "Granite or quartz?", then four icon medallions pop up above the counter on stains · heat · edges · joints.
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const B = { tur: w('L1', 'turmeric'), hot: w('L1', 'hot'), knife: w('L1', 'knife'), l2: tl.start('L2'), gra: w('L2', 'granite'), qua: w('L2', 'quartz'), show: w('L2', 'showroom'),
    l3: tl.start('L3'), real: w('L3', 'real'), kit: w('L3', 'kitchen'), comp: w('L3', 'compare'), stains: w('L3', 'stains'), heat: w('L3', 'heat'), edges: w('L3', 'edges'), joints: w('L3', 'joints') };
  const TITLE = B.real - 0.1, TOFF = B.comp - 0.2;
  const keys = [HOLD(0, cam(K.counter, { s: 26, yaw: -0.5 })), HOLD(B.hot - 0.2, cam(K.counter, { s: 30, yaw: -0.36, fy: 31 })),
    HOLD(B.l2 + 0.1, cam(K.samples, { s: 40, yaw: -0.2 })), HOLD(B.show, cam(K.samples, { s: 44, yaw: -0.08 })),
    HOLD(B.l3 + 0.2, cam(K.wide, { s: 25, yaw: -0.3, fy: 22, ty: 480 })), HOLD(B.comp - 0.1, cam(K.counter, { s: 40, yaw: -0.2, fy: 29, fz: 4.5, ty: 640 })), HOLD(to + 0.4, cam(K.counter, { s: 41, yaw: -0.28, fy: 29, fz: 4.5, ty: 640 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.counter.set({ dropA: 1 - P(t, 0.3, 1.5), dropB: 1 - P(t, 0.9, 2.1), flame: P(t, B.hot - 0.1, B.hot + 0.3), t });
    S[0].set({ show: P(t, B.gra - 0.5, B.gra + 0.4) }); S[1].set({ show: P(t, B.qua - 0.5, B.qua + 0.4) });
    [B.stains, B.heat, B.edges, B.joints].forEach((t0, i) => C.icons[i].set(P(t, t0 - 0.15, t0 + 0.35), t));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, B.tur - 0.4, B.tur) * (1 - P(t, B.l2 - 0.3, B.l2)), 'EVERY DAY', [['turmeric · hot vessels', INK], ['a heavy knife', INK, P(t, B.knife - 0.3, B.knife)]], { w: 560 });
    note(env, P(t, B.show - 0.6, B.show - 0.2) * (1 - P(t, B.l3 - 0.3, B.l3)), 'TWO COMMON CHOICES', [['both look great in a showroom', INK]], { w: 640 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, TOFF - 0.3, TOFF));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 660, 1000, 180, 1); env.slam('Granite or quartz?', 960, 726, 84, t, TITLE + 0.05);
      env.O.text('HOW EACH BEHAVES IN YOUR KITCHEN · NO BRANDS', 960, 794, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 818, 400 * e, 5); ctx.restore(); }
    const f = 1 - P(t, to - 0.3, to + 0.1);
    ['stains', 'heat', 'edges', 'joints'].forEach((s, i) => chip(env, s, C.icons[i].at, P(t, B[s] + 0.1, B[s] + 0.4) * f, '#2F5F92', -95, 26));
  }
  return { from, to, keys, update, draw, words: ['turmeric', 'hot', 'knife', 'granite', 'quartz', 'showroom', 'kitchen', 'stains', 'heat', 'edges', 'joints'] };
}
