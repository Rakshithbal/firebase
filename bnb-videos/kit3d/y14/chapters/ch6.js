// Y14 chapter 6 — Close (S6_1–S6_2). Wide: phone beside the house, the pin glowing, link line bright; four phrases land; teal pill. Fades before the end card.
import { pill, TEAL, W } from './_ui.js'; import { home } from './_screen.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, PH } = env; const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['clear profile', w('S6_1', 'profile')], ['post what helps', w('S6_1', 'helps')], ['reply fast', w('S6_1', 'fast')], ['respect privacy', w('S6_1', 'privacy')]];
  const tTrust = w('S6_2', 'trust');
  const keys = [HOLD(from + 0.6, Object.assign({}, PH.cams.wide, { s: 14.5, yaw: -0.7, ty: 640, fz: 6 })), HOLD(to + 0.5, Object.assign({}, PH.cams.wide, { s: 15.5, yaw: -0.35, ty: 640, fz: 6 }))];
  return { from, to, keys, words: ['profile', 'helps', 'fast', 'privacy', 'trust'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2)))); PH.pin.set(1, (t - from) * 0.7); PH.link.set(1, 1); PH.phone.paint('home', home); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 128, 1); ctx.restore();
        IT.forEach(([s, t0], i) => { const x = 470 + i * 327; if (i) O.text('\u00B7', x - 163, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 40, i === 2 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  A lead source you can trust', 960, 300, U.easeOut(P(t, tl.start('S6_2') - 0.3, tl.start('S6_2') + 0.1)), TEAL, 40);
      if (t > tTrust) env.ring([960, 300], t, tTrust, TEAL, 18, 220); ctx.restore(); } };
}
