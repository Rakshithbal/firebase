// Y25 chapter 6 — Close (S6_1–S6_2). Wide: the flight arc settles softly, the house stands with its SAMPLE document stack beside it and a teal
// "verified" glow; the bank pipe is open (teal valves). Four phrases land on their words; teal pill "Confirm everything with an advocate".
// Everything fades just before the framework's BNB end card (T.endcard).
import { pill, TEAL, W } from './_ui.js'; import { paintDocs } from './ch1.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, N, V } = env; const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['get the papers', w('S6_1', 'papers')], ['your own advocate', w('S6_1', 'advocate')], ['see it live', w('S6_1', 'live')], ['pay in steps', w('S6_1', 'steps')]];
  const tConfirm = w('S6_2', 'confirm'), tAdv = w('S6_2', 'advocate');
  const keys = [HOLD(from + 0.6, Object.assign({}, V.cams.wide, { s: 16, yaw: -0.7, fx: 9, fy: 21, ty: 690, fz: 4 })), HOLD(to + 0.5, Object.assign({}, V.cams.wide, { s: 17, yaw: -0.36, fx: 9, fy: 21, ty: 690, fz: 4 }))];
  return { from, to, keys, words: ['papers', 'advocate', 'live', 'steps', 'confirm'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2))));
      N.arc.set(1, 0.5 * (1 - P(t, tOut - 0.4, tOut))); V.gate.set(1); V.bankPipe.set(1, [1, 1, 1], t - from); V.verified.set(P(t, tConfirm - 0.4, tConfirm + 0.2), (t - from) * 0.6);
      paintDocs(V); for (let i = 0; i < 6; i++) V.docs[i].set(1, [23.2 + 0.12 * (i % 2), 13.6 - 0.08 * i, 0.2 + i * 0.16], { w: 3.6, tilt: -Math.PI / 2, rotY: 0.3 + 0.06 * ((i * 5) % 3) }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 128, 1); ctx.restore();
        IT.forEach(([s, t0], i) => { const x = 470 + i * 327; if (i) O.text('\u00B7', x - 163, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 38, i === 1 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Before you sign or pay, confirm with an advocate', 960, 300, U.easeOut(P(t, tConfirm - 0.35, tConfirm + 0.05)), TEAL, 40);
      if (t > tAdv) env.ring([960, 300], t, tAdv, TEAL, 18, 220); ctx.restore(); } };
}
