// Y29 chapter 6 — Close (S6_1–S6_3). The side layout settles with its fixes: boundary path + small gate (teal), meters + lines, two tanks, the
// unit tinted sky / family orange; slow orbit. Checklist card ticks through (own path · privacy for both · separate meter · own water ·
// engineer-designed structure · approved as two homes); S6_3 teal pill "Confirm with your engineer · local authority · advocate".
import { pill, tick, TEAL, W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, R } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s3 = tl.start('S6_3');
  const IT = [['its own path', w('S6_2', 'path')], ['its own meter', w('S6_2', 'meter')], ['its own water', w('S6_2', 'water')], ['privacy for both families', w('S6_2', 'privacy')],
    ['engineer-designed structure', w('S6_2', 'engineer')], ['approved as two homes', w('S6_3', 'approved')]];
  const { famS, rentS } = R.homes;
  const keys = [HOLD(from + 0.6, Object.assign({}, R.cams.hero, { s: 14, yaw: -0.95, tx: 1230, ty: 560 })), HOLD(to + 0.5, Object.assign({}, R.cams.hero, { s: 14.8, yaw: -0.45, tx: 1230, ty: 560 }))];
  return { from, to, keys, words: ['path', 'meter', 'water', 'privacy', 'engineer', 'approved', 'two'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2))));
      const a = P(t, from, from + 1.2); famS.tint(R.FAM, a); rentS.tint(R.RENT, a); R.path.set('side', 1); R.path.glow(P(t, IT[0][1] - 0.3, IT[0][1] + 0.3)); R.gate.glow(P(t, IT[0][1] - 0.3, IT[0][1] + 0.3));
      R.meters.set(1); R.meters.glow(P(t, IT[1][1] - 0.3, IT[1][1] + 0.3)); R.elec.set(P(t, IT[1][1] - 0.2, IT[1][1] + 1.0)); famS.tankTint(TEAL, P(t, IT[2][1] - 0.3, IT[2][1] + 0.3)); rentS.tankTint(TEAL, P(t, IT[2][1] - 0.3, IT[2][1] + 0.3));
      R.water.set(P(t, IT[2][1] - 0.2, IT[2][1] + 1.0)); rentS.doorGlow(TEAL, P(t, IT[0][1], IT[0][1] + 0.4)); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const x = 70, y = 250 - 20 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(x, y, 580, 120 + IT.length * 56, 1); ctx.restore();
        O.text('A REAL HOME OF ITS OWN', x + 40, y + 48, 20, '#FFB37E', 800, 'left', ka, 'Inter', 4);
        IT.forEach(([s, t0], i) => { const yy = y + 108 + i * 56; tick(ctx, x + 46, yy - 6, P(t, t0, t0 + 0.3) * ka, TEAL); O.text(s, x + 100, yy, 38, i === IT.length - 1 ? BRAND.orange : INK, 700, 'left', (0.28 + 0.72 * P(t, t0 - 0.3, t0)) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Confirm with your engineer \u00B7 local authority \u00B7 advocate', 960, 860, U.easeOut(P(t, s3 - 0.3, s3 + 0.1)), TEAL, 30);
      ctx.restore(); } };
}
