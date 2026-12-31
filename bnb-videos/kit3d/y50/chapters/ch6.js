// Y50 chapter 6 — Close (S6_1–S6_2). The house settles beside the full cost tower and the teal receipts folder; slow orbit. Top card:
// "Stamp duty · the fee · the extras · pay only the official way", then "confirm with an advocate or the sub-registrar office". End card by the framework.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G, C } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tPart = w('S6_1', 'part'), tDuty = w('S6_2', 'stamp'), tFee = w('S6_2', 'fee'), tExt = w('S6_2', 'extras'), tOff = w('S6_2', 'official'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, C.cams.wide, { s: 22, yaw: -0.3, ty: 610, fy: 22, fz: 4 })), HOLD(to + 0.5, Object.assign({}, C.cams.wide, { s: 23, yaw: -0.65, ty: 610, fy: 22, fz: 4 }))];
  return { from, to, keys, words: ['price', 'cost', 'stamp', 'fee', 'extras', 'official', 'advocate'],
    update(t) { if (t < from) return; C.tower.stack([0, 1, 2, 3, 4, 5].map((i) => P(t, from + 0.2 + i * 0.22, from + 0.7 + i * 0.22))); G.folder.set(P(t, from, from + 0.8)); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 210, 1); ctx.restore();
        O.text('The price is only part of the cost', 960, y + 50, 46, INK, 700, 'center', P(t, from + 0.2, from + 0.6) * ka, 'Cormorant');
        const ks = [['stamp duty', tDuty, INK], ['the fee', tFee, INK], ['the extras', tExt, INK], ['pay only the official way', tOff, BRAND.orange]];
        ctx.save(); ctx.font = '700 40px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 46, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 112, 40, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, y + 112, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm with an advocate or the sub-registrar office', 960, y + 170, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'price + charges', C.tower.top(), P(t, tPart - 0.2, tPart + 0.2), BRAND.orange, 10, 24);
      chip(env, 'receipts + deed', G.folder.slot(), P(t, from + 0.8, from + 1.2), TEAL, 30, 24);
      ctx.restore(); } };
}
