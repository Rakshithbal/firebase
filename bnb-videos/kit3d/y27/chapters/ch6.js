// Y27 chapter 6 — Close (S6_1–S6_2). Wide orbit of the tile: all four stations stand around the desk, each pulses as it is named, the orange loop
// closes on "system"; a checklist card lands; teal pill. Fades before the end card.
import { pill, TEAL, W } from './_ui.js'; import { stations } from './_base.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, LD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const IT = [['referrals', w('S6_1', 'referrals')], ['one local idea a week', w('S6_1', 'local')], ['next step on a calendar', w('S6_1', 'calendar')], ['one tracker', w('S6_1', 'track')]];
  const tSys = w('S6_2', 'system'), tBursts = w('S6_2', 'bursts');
  const keys = [HOLD(from + 0.6, Object.assign({}, LD.cams.wide, { s: 20, yaw: -0.75, ty: 680, fz: 4 })), HOLD(to + 0.5, Object.assign({}, LD.cams.wide, { s: 21, yaw: -0.3, ty: 680, fz: 4 }))];
  return { from, to, keys, words: ['referrals', 'local', 'calendar', 'track', 'system'],
    update(t) { if (t < from) return; env.setCity(0.22 * (1 - smooth(P(t, from, from + 1.2))));
      stations(env, { ref: 1, content: 1, cal: 1, tracker: 1 }); LD.loop.set(Math.max(0.35, P(t, tSys - 0.4, tSys + 1.2)), 0.6 + 0.3 * P(t, tSys - 0.4, tSys + 1.2));
      const pulse = (t0) => (t > t0 && t < t0 + 1.4 ? (t - t0) * 0.9 : -1);
      LD.pins.A.set(1, 'teal', pulse(IT[0][1])); LD.pins.B.set(1, 'new', pulse(IT[0][1] + 0.2));
      LD.content.set(1, { chans: 4, split: 1, ideaP: 1, lit: t > IT[1][1] && t < IT[1][1] + 1.2 ? 1 : -1 }); LD.cal.set(1, [0, 0, 1, 0, 0], t > IT[2][1] && t < IT[2][1] + 1.2 ? 1 : 0.5);
      LD.tracker.set(1, { rows: 5, hiA: t > IT[3][1] && t < IT[3][1] + 1.2 ? 1 : 0 }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(220, y, 1480, 128, 1); ctx.restore();
        ctx.font = '700 38px "Cormorant"'; const ws = IT.map(([s]) => ctx.measureText(s).width), GAP = 64; let x = 960 - (ws.reduce((a, b) => a + b, 0) + GAP * 3) / 2;
        IT.forEach(([s, t0], i) => { if (i) O.text('\u00B7', x - GAP / 2, y + 64, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); O.text(s, x + ws[i] / 2, y + 64, 38, i === 1 ? BRAND.orange : INK, 700, 'center', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); x += ws[i] + GAP; }); }
      const at = [LD.pins.B.at(3.4), LD.content.top(), LD.cal.top(), LD.tracker.top()]; IT.forEach(([s, t0], i) => { if (t > t0 && t < t0 + 0.6) env.ring(env.scr(...at[i]), t, t0, BRAND.orange, 14, 130); });
      pill(env, '\u2713  Run it every week: no more bursts', 960, 300, U.easeOut(P(t, tSys - 0.3, tSys + 0.1)), TEAL, 40);
      if (t > tBursts) env.ring([960, 300], t, tBursts, TEAL, 18, 220); ctx.restore(); } };
}
