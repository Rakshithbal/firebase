// Y12 chapter 6 — Close (S6_1–S6_2). Wide: the shop and the three houses linked by orange paths; slow orbit; four words land on S6_1
// (right material · clear price · proper bill · honest delivery); S6_2 teal pill "Do those four well, and customers come back". Fades before the end card.
import { pill, TEAL, W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, S } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['Right material', w('S6_1', 'material')], ['clear price', w('S6_1', 'price')], ['proper bill', w('S6_1', 'bill')], ['honest delivery', w('S6_1', 'delivery')]];
  const tBack = w('S6_2', 'back');
  const keys = [HOLD(from + 0.6, Object.assign({}, S.cams.wide, { s: 14.5, yaw: -0.7, ty: 640 })), HOLD(to + 0.5, Object.assign({}, S.cams.wide, { s: 15.5, yaw: -0.35, ty: 640 }))];
  return { from, to, keys, words: ['material', 'price', 'bill', 'delivery', 'back'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2)))); S.houses.B.set(1); S.houses.C.set(1); S.paths.B.set(1); S.paths.C.set(1); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 128, 1); ctx.restore();
        IT.forEach(([s, t0], i) => { const x = 470 + i * 327; if (i) O.text('\u00B7', x - 163, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 40, i === 0 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Do those four well, and customers come back', 960, 300, U.easeOut(P(t, tl.start('S6_2') - 0.3, tl.start('S6_2') + 0.1)), TEAL, 40);
      if (t > tBack) env.ring([960, 300], t, tBack, TEAL, 18, 220); ctx.restore(); } };
}
