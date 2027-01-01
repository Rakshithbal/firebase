// Y57 chapter 6 — Close (S6_1–S6_2). Wide framing: the checklist board with five teal ticks beside the plot, the folder on the advocate desk; slow
// orbit. Top card: "Documents · site · approvals · loan · red flags" (each word as it is said, rows glow on the board), then "Tick all five before the
// token · confirm everything with an advocate". End card by the framework.
import { W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const R = [w('S6_1', 'documents'), w('S6_1', 'site'), w('S6_1', 'approvals'), w('S6_1', 'loan'), w('S6_1', 'red')], tTick = w('S6_2', 'tick'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, G.cams.wide, { s: 26, yaw: -0.3, fx: 17, fy: 26, ty: 650 })), HOLD(to + 0.5, Object.assign({}, G.cams.wide, { s: 27, yaw: -0.6, fx: 17, fy: 26, ty: 650 }))];
  const NM = ['Documents', 'site', 'approvals', 'loan', 'red flags'];
  return { from, to, keys, words: ['documents', 'site', 'approvals', 'loan', 'red', 'flags', 'tick', 'five', 'token', 'advocate'],
    update(t) { if (t < from) return; G.plot.set(1, 1); env.boardSt = { hl: R.map((r) => U.bump(t, r + 0.25, 0.4) + 0.5 * P(t, tTick, tTick + 0.6)) }; },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 150, 1); ctx.restore();
        ctx.save(); ctx.font = '700 44px "Cormorant"'; const ws = NM.map((s) => ctx.measureText(s).width), gap = 50, tot = ws.reduce((a, b) => a + b, 0) + gap * 4; ctx.restore(); let x = 960 - tot / 2;
        NM.forEach((s, i) => { O.text(s, x, y + 52, 44, INK, 700, 'left', P(t, R[i] - 0.3, R[i] + 0.1) * ka, 'Cormorant'); if (i < 4) O.text('\u00B7', x + ws[i] + gap / 2, y + 52, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Tick all five before the token', 730, y + 108, 36, BRAND.orange, 700, 'center', P(t, tTick - 0.3, tTick + 0.1) * ka, 'Cormorant');
        O.text('\u00B7  confirm everything with an advocate', 1170, y + 108, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      ctx.restore(); } };
}
