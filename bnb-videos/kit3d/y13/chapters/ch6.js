// Y13 chapter 6 — Close (S6_1–S6_2). All five stepping stones glow; slow orbit over the houses and desk. S6_1 three phrases land
// (learn the rules · build the skills · earn trust); S6_2 teal pill "Check registration with your state authority · confirm with an advocate".
import { pill, TEAL, W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, A } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['Learn the rules', w('S6_1', 'rules')], ['build the skills', w('S6_1', 'skills')], ['earn trust', w('S6_1', 'trust')]];
  const tCheck = tl.start('S6_2'), tAdv = w('S6_2', 'advocate');
  const keys = [HOLD(from + 0.6, Object.assign({}, A.cams.wide, { s: 14.5, yaw: -0.7, ty: 640 })), HOLD(to + 0.5, Object.assign({}, A.cams.wide, { s: 15.5, yaw: -0.35, ty: 640 }))];
  return { from, to, keys, words: ['rules', 'skills', 'trust', 'advocate'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2)))); A.steps.set(1); A.steps.all(P(t, from, from + 1.4)); A.pins.set(1, 1); A.clients.set(1); A.agreement.set(1); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(400, y, 1120, 128, 1); ctx.restore();
        IT.forEach(([s, t0], i) => { const x = 620 + i * 340; if (i) O.text('\u00B7', x - 170, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 44, i === 2 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Check registration with your state authority \u00B7 confirm with an advocate', 960, 300, U.easeOut(P(t, tCheck - 0.3, tCheck + 0.1)), TEAL, 34);
      if (t > tAdv) env.ring([960, 300], t, tAdv, TEAL, 18, 240); ctx.restore(); } };
}
