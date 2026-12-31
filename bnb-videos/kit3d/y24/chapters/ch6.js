// Y24 chapter 6 — Close (S6_1–S6_2). The plot and house settle with the blank signboard and the teal receipt folder beside them; slow orbit.
// Top card: "Know it · budget for the duty · declare the real price"; then "confirm with an advocate or the sub-registrar office". End card by the framework.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tKnow = w('S6_1', 'know'), tBud = w('S6_1', 'budget'), tDecl = w('S6_1', 'declare'), tConf = w('S6_2', 'confirm'), tAdv = w('S6_2', 'advocate');
  const keys = [HOLD(from + 0.6, Object.assign({}, G.cams.wide, { s: 22, yaw: -0.3, ty: 640, fy: 22 })), HOLD(to + 0.5, Object.assign({}, G.cams.wide, { s: 23, yaw: -0.6, ty: 640, fy: 22 }))];
  return { from, to, keys, words: ['minimum', 'know', 'budget', 'declare', 'advocate'],
    update(t) { if (t < from) return; G.folder.set(P(t, from, from + 0.8)); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(330, y, 1260, 150, 1); ctx.restore();
        const ks = [['Know it', tKnow, INK], ['budget for the duty', tBud, INK], ['declare the real price', tDecl, BRAND.orange]];
        ctx.save(); ctx.font = '700 44px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 50, tot = ws.reduce((a, b) => a + b, 0) + gap * 2; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 52, 44, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 2) O.text('\u00B7', x + ws[i] + gap / 2, y + 52, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm with an advocate or the sub-registrar office', 960, y + 108, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'guidance value', G.sign.top(), P(t, from + 0.5, from + 0.9), BRAND.orange, 10, 24);
      chip(env, 'receipts + deed', G.folder.slot(), P(t, from + 0.8, from + 1.2), TEAL, 30, 24);
      ctx.restore(); } };
}
