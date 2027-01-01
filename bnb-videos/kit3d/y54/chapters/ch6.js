// Y54 chapter 6 — Close (S6_1–S6_2). The house sits beside the calculator slab; the EMI rail glows along its length (orange early → teal late), a small
// teal interest stack; slow orbit. Top card: "three dials · tenure trap · prepay the principal · room to breathe", then "confirm with your bank or a CA".
// End card by the framework.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, E } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tAmt = w('S6_1', 'amount'), tLong = w('S6_1', 'longer'), tPre = w('S6_1', 'prepayment'), tRoom = w('S6_2', 'room'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, E.cams.wide, { s: 19, yaw: -0.3, ty: 640, fx: 14, fy: 20, fz: 3 })), HOLD(to + 0.5, Object.assign({}, E.cams.wide, { s: 20, yaw: -0.65, ty: 640, fx: 14, fy: 20, fz: 3 }))];
  return { from, to, keys, words: ['amount', 'rate', 'tenure', 'longer', 'prepayment', 'interest', 'breathe', 'bank'],
    update(t) { if (t < from) return; const lit = [tAmt, tAmt + 0.35, tAmt + 0.7].map((t0) => U.bump(t, t0 + 0.2, 0.45));
      E.calc.set(1, lit, [0, 0, 0], 0.4); E.rail.set({ k: 1, endA: 1, glow: 0.5 * P(t, from + 0.5, from + 1.5) }); E.coinStack.set(P(t, tPre - 0.3, tPre + 0.3), 6, '#2BB3A8', 0.3); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 210, 1); ctx.restore();
        O.text('Amount, rate and tenure decide your EMI', 960, y + 50, 46, INK, 700, 'center', P(t, from + 0.2, from + 0.6) * ka, 'Cormorant');
        const ks = [['three dials', tAmt, INK], ['tenure trap', tLong, INK], ['prepay the principal', tPre, INK], ['room to breathe', tRoom, BRAND.orange]];
        ctx.save(); ctx.font = '700 40px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 46, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 112, 40, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, y + 112, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm the numbers with your bank or a CA', 960, y + 170, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'interest \u2192 principal', E.rail.mid(0.6), P(t, from + 1.2, from + 1.6), BRAND.orange, 20, 24);
      chip(env, 'less interest', E.coinStack.top(0.5), P(t, tPre + 0.2, tPre + 0.6), TEAL, 10, 24);
      ctx.restore(); } };
}
