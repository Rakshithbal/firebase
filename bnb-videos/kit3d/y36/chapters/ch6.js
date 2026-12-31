// Y36 chapter 6 — Close (S6_1–S6_2). The converted sand plot settles with its order board, pegs and survey stone; the red patch next door dims; slow orbit.
// Top card: "Farmland stays farmland until converted · check the order before you pay", then "confirm with an advocate or the revenue department". End card by the framework.
import { W, chip, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tFarm = w('S6_1', 'stays'), tConv = w('S6_1', 'converted'), tCheck = w('S6_1', 'check'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, C(G.cams.wide, { s: 14, yaw: 0.0, fx: 4, fz: 2, ty: 660 })), HOLD(to + 0.5, C(G.cams.wide, { s: 15, yaw: -0.3, fx: 6, fz: 2, ty: 660 }))];
  return { from, to, keys, words: ['farmland', 'converted', 'check', 'order', 'advocate'],
    update(t) { if (t < from) return; G.field.set(1, 1); G.pegs.set(1); G.houseOutline.set(1); G.stone.set(1); G.order.redraw('fin', [0, 0, 0], 1, TEAL); G.order.set(1);
      env.nbHide(true); G.nb.set(1, 1, 1, 0.7 + 0.3 * P(t, from, from + 2)); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(330, y, 1260, 150, 1); ctx.restore();
        const ks = [['Farmland stays farmland until converted', tFarm, INK], ['check the order before you pay', tCheck, BRAND.orange]];
        ctx.save(); ctx.font = '700 42px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 50, tot = ws.reduce((a, b) => a + b, 0) + gap; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 52, 42, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 1) O.text('\u00B7', x + ws[i] + gap / 2, y + 52, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm with an advocate or the revenue department', 960, y + 108, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'converted', [15, 20, 2.5], P(t, tConv - 0.2, tConv + 0.2), TEAL, 0, 26);
      chip(env, 'unconverted', G.nb.tag, P(t, tConv, tConv + 0.4), RED, 0, 24);
      ctx.restore(); } };
}
