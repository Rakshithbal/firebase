// Y37 chapter 6 — Close (S6_1–S6_2). Wide: the yard on the tile, the phone with the listing and the teal shield, orange dotted arcs link
// it to the three houses; a checklist card (papers match · checks done honestly · real photos · clear units · protect the badge); teal pill.
// Fades before the end card.
import { pill, TEAL, W } from './_ui.js'; import { listing } from './_screen.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, D } = env; const w = W(env), P = U.prog, S = D.S;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['papers match', w('S6_1', 'papers')], ['checks done honestly', w('S6_1', 'checks')], ['real photos', w('S6_1', 'list')], ['clear units', w('S6_1', 'sell')], ['protect the badge', w('S6_1', 'protect')]];
  const keys = [HOLD(from + 0.6, Object.assign({}, D.cams.wide, { s: 17.5, yaw: -0.7, ty: 690, fz: 6 })), HOLD(to + 0.5, Object.assign({}, D.cams.wide, { s: 18.5, yaw: -0.38, ty: 690, fz: 6 }))];
  return { from, to, keys, words: ['papers', 'honestly', 'really', 'protect', 'trust'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2)))); D.phone.paint('l1', (x, W2, H2) => listing(x, W2, H2, { badge: 1 }));
      D.badge.set(1, D.phone.at(0.83, 0.12, 0.42), { scale: 0.75 + 0.12 * U.bump(t, IT[4][1] + 0.2, 0.35), tilt: -0.14 }); const top = D.phone.at(0.5, -0.05, 0.3);
      [S.houses.B.roof, S.houses.C.roof, S.house.roof].forEach((r, i) => D.arcs[i].set(P(t, from + 0.4 + i * 0.35, from + 1.6 + i * 0.35), top, [r[0], r[1], r[2] + 0.4], { h: 5 + i * 2 })); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(170, y, 1580, 128, 1); ctx.restore();
        ctx.font = '700 36px "Cormorant"'; const ws = IT.map(([s]) => ctx.measureText(s).width), G = 64; let x = 960 - (ws.reduce((p, q) => p + q, 0) + G * (IT.length - 1)) / 2;
        IT.forEach(([s, t0], i) => { if (i) O.text('\u00B7', x - G / 2, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x + ws[i] / 2, y + 64, 36, i === 4 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); x += ws[i] + G; }); }
      pill(env, '\u2713  That\u2019s how a verified seller earns trust', 960, 300, U.easeOut(P(t, tl.start('S6_2') - 0.3, tl.start('S6_2') + 0.1)), TEAL, 40);
      if (t > tl.start('S6_2')) env.ring([960, 300], t, tl.start('S6_2'), TEAL, 18, 220); ctx.restore(); } };
}
