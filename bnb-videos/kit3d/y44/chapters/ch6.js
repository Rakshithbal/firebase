// Y44 chapter 6 — Close (S6_1–S6_2). The timeline rail settles above the plot in teal (all blocks teal), the red gap faded to a soft outline; slow orbit.
// Top card: "The registered paper trail · read it carefully · know its limits"; then "confirm with an advocate or the sub-registrar office". End card by the framework.
import { W, chip, railAll, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tTrail = w('S6_1', 'paper'), tRead = w('S6_2', 'read'), tKnow = w('S6_2', 'know'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, G.cams.plot, { s: 27, yaw: -0.3, ty: 680, fy: 22, fz: 9 })), HOLD(to + 0.5, Object.assign({}, G.cams.plot, { s: 28, yaw: -0.6, ty: 680, fy: 22, fz: 9 }))];
  return { from, to, keys, words: ['registered', 'paper', 'trail', 'carefully', 'limits', 'advocate'],
    update(t) { if (t < from) return; railAll(env, 1, { t, st: 'teal', teal: P(t, from, from + 1.2) }); G.gap.set(1, 0, 1); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(330, y, 1260, 150, 1); ctx.restore();
        const ks = [['The registered paper trail', tTrail, BRAND.orange], ['read it carefully', tRead, INK], ['know its limits', tKnow, INK]];
        ctx.save(); ctx.font = '700 44px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 50, tot = ws.reduce((a, b) => a + b, 0) + gap * 2; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 52, 44, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 2) O.text('\u00B7', x + ws[i] + gap / 2, y + 52, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm with an advocate or the sub-registrar office', 960, y + 108, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'registered history', G.rail.at(0.5, 2.2), P(t, from + 0.6, from + 1.0), TEAL, 10, 24);
      ctx.restore(); } };
}
