// Y16 chapter 6 — Close (S6_1–S6_3). The three floors settle with their colours, side stair teal, meters + lines, roof tanks; slow orbit.
// Checklist card ticks through (own entry · column grid · separate meters · own water line · reachable shaft · approved as separate homes);
// S6_3 teal pill "Confirm the structure with your engineer · check approvals with your local authority".
import { pill, tick, TEAL, W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, R } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const s2 = tl.start('S6_2'), s3 = tl.start('S6_3');
  const IT = [['own entry', w('S6_2', 'door')], ['column grid', w('S6_2', 'structure')], ['separate meters', w('S6_2', 'meter')], ['own water line', w('S6_2', 'pipes')], ['reachable shaft', w('S6_2', 'pipes') + 0.4], ['approved as separate homes', w('S6_3', 'approval')]];
  const keys = [HOLD(from + 0.6, Object.assign({}, R.cams.hero, { s: 10.5, yaw: -0.9, tx: 1230, ty: 560 })), HOLD(to + 0.5, Object.assign({}, R.cams.hero, { s: 11.2, yaw: -0.45, tx: 1230, ty: 560 }))];
  return { from, to, keys, words: ['own', 'door', 'meter', 'pipes', 'engineer', 'authority'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2))));
      const a = P(t, from, from + 1.2); [0, 1, 2].forEach((k) => { R.floors[k].tint(R.FLOOR_COL[k], a); R.floors[k].doorGlow(TEAL, P(t, IT[0][1] - 0.3, IT[0][1] + 0.2)); R.floors[k].dbGlow(R.FLOOR_COL[k], a); });
      R.stair.tint(TEAL, 0.6 * a); R.stair.windows(a); R.meters.set(1); R.meters.glow(a); R.elec.set(P(t, from, from + 1.5)); R.roof.tanks.set(1); R.roof.tanks.tint(a); R.roof.solar.set(1);
      R.water.set(P(t, IT[3][1] - 0.6, IT[3][1] + 0.6)); R.shaft.glow(P(t, IT[4][1] - 0.3, IT[4][1] + 0.3)); R.bikes.set(1); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const x = 70, y = 250 - 20 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(x, y, 560, 120 + IT.length * 56, 1); ctx.restore();
        O.text('EVERY FLOOR, ITS OWN HOME', x + 40, y + 48, 20, '#FFB37E', 800, 'left', ka, 'Inter', 4);
        IT.forEach(([s, t0], i) => { const yy = y + 108 + i * 56; tick(ctx, x + 46, yy - 6, P(t, t0, t0 + 0.3) * ka, TEAL); O.text(s, x + 100, yy, 38, i === 0 ? BRAND.orange : INK, 700, 'left', (0.28 + 0.72 * P(t, t0 - 0.3, t0)) * ka, 'Cormorant'); }); }
      pill(env, '\u2713  Confirm the structure with your engineer \u00B7 check approvals with your local authority', 960, 860, U.easeOut(P(t, s3 - 0.3, s3 + 0.1)), TEAL, 30);
      ctx.restore(); } };
}
