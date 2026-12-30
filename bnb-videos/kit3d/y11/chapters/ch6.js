// Y11 chapter 6 — Close (S6_1–S6_2). The flight arc settles softly over the plot, the house stands with its bank-record folders; slow orbit, street sinks.
// S6_1: three chips land on their words (buy what's allowed · pay through the bank · know your taxes); S6_2: teal pill "Confirm everything with an advocate
// and a CA". Everything fades just before the framework's BNB end card (T.endcard).
import { pill, TEAL, W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, N } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tAllowed = w('S6_1', "allowed"), tBank = w('S6_1', 'bank'), tTaxes = w('S6_1', 'taxes'), tConfirm = w('S6_2', 'confirm'), tCA = w('S6_2', 'ca');
  const keys = [HOLD(from + 0.6, Object.assign({}, N.cams.wide, { s: 13, yaw: -0.7, ty: 640 })), HOLD(to + 0.5, Object.assign({}, N.cams.wide, { s: 14, yaw: -0.3, ty: 640 }))];
  return {
    from, to, keys, words: ['bank', 'ca'],
    update(t) {
      if (t < from) return;
      env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2))));
      N.arc.set(1, 0.55 * (1 - P(t, tOut - 0.4, tOut)));
      N.records.set(1);
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6));
      if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(360, y, 1200, 128, 1); ctx.restore();
        [["Buy what's allowed", tAllowed, 585], ['Pay through the bank', tBank, 960], ['Know your taxes', tTaxes, 1335]].forEach(([s, t0, x], i) => {
          const k = P(t, t0 - 0.3, t0 + 0.1); if (i) O.text('\u00B7', x - 188, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 40, i === 1 ? BRAND.orange : INK, 700, 'center', k * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Confirm everything with an advocate and a CA', 960, 300, U.easeOut(P(t, tConfirm - 0.35, tConfirm + 0.05)), TEAL, 40);
      if (t > tCA) env.ring([960, 300], t, tCA, TEAL, 18, 220);
      ctx.restore();
    },
  };
}
