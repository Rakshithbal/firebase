// Y26 chapter 6 — Close (S6_1–S6_2). Wide: the yard with its pin, a small catalogue grid over it, the truck parked, orange paths to the houses;
// four phrases land; teal pill. Fades before the end card.
import { pill, TEAL, W } from './_ui.js'; import { search, face, CATS } from './_screen.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, D } = env; const w = W(env), P = U.prog, S = D.S;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['easy to find', w('S6_1', 'find')], ['true catalogue', w('S6_1', 'catalogue')], ['reply fast', w('S6_1', 'fast')], ['deliver as promised', w('S6_1', 'promise')]];
  const keys = [HOLD(from + 0.6, Object.assign({}, D.cams.wide, { s: 14.5, yaw: -0.7, ty: 660, fz: 6 })), HOLD(to + 0.5, Object.assign({}, D.cams.wide, { s: 15.5, yaw: -0.35, ty: 660, fz: 6 }))];
  return { from, to, keys, words: ['find', 'true', 'fast', 'promise', 'dealer'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2)))); D.pins[0].set(1, D.PINAT.shop, (t - from) * 0.7); D.phone.paint('s31', (x, W2, H2) => search(x, W2, H2, 3, 1));
      S.truck.set(1); ['main', 'B', 'C'].forEach((k, i) => S.paths[k].set(P(t, from + 0.3 + i * 0.3, from + 1.5 + i * 0.3)));
      CATS.forEach(([k, name, unit], i) => { const c = D.cards[i]; c.paint('c' + i + unit, (x, W2, H2) => face(x, W2, H2, { kind: 'prod', prodKind: k, label: name, sub: unit, accent: 'rgba(239,75,6,0.85)' }));
        c.set(P(t, from + 0.4 + i * 0.12, from + 0.9 + i * 0.12), i < 4 ? [3 + i * 3.4, 14 + i * 0.5, 15] : [4.7 + (i - 4) * 3.4, 14.5 + (i - 4) * 0.5, 11.8], { w: 3.0, h: 3.0 }); }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(260, y, 1400, 128, 1); ctx.restore();
        IT.forEach(([s, t0], i) => { const x = 430 + i * 355; if (i) O.text('\u00B7', x - 178, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x, y + 64, 40, i === 2 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  That\u2019s selling online as a dealer', 960, 300, U.easeOut(P(t, tl.start('S6_2') - 0.3, tl.start('S6_2') + 0.1)), TEAL, 40);
      if (t > tl.start('S6_2')) env.ring([960, 300], t, tl.start('S6_2'), TEAL, 18, 220); ctx.restore(); } };
}
