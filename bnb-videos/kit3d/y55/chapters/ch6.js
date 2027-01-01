// Y55 chapter 6 — Close (S6_1–S6_2). The plot settles with its teal checks around it (desk, papers, path, bank pipe, receipts); the four red cases
// fade to soft outlines; slow orbit. Top card: "Fake papers · double sales · unconverted plots · pressure"; then "Check before you pay · confirm
// everything with an advocate". End card by the framework.
import { W } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, G } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tFake = w('S6_1', 'fake'), tDbl = w('S6_1', 'double'), tUnc = w('S6_1', 'unconverted'), tPr = w('S6_1', 'pressure'), tCheck = w('S6_2', 'check'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, G.cams.wide, { s: 21, yaw: -0.35, ty: 680, fy: 18 })), HOLD(to + 0.5, Object.assign({}, G.cams.wide, { s: 22, yaw: -0.7, ty: 680, fy: 18 }))];
  return { from, to, keys, words: ['fake', 'double', 'unconverted', 'pressure', 'spot', 'check', 'pay', 'advocate'],
    update(t) { if (t < from) return; G.cases.forEach((c) => c.set(1, 0, { dim: 1, soft: 1 })); G.plot.set(1, 1); G.path.set(1);
      G.desk.set(1); G.papers.set(1); G.receipts.set(1); G.bankPipe.set(1, 1, 1, t); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 150, 1); ctx.restore();
        const ks = [['Fake papers', tFake, INK], ['double sales', tDbl, INK], ['unconverted plots', tUnc, INK], ['pressure', tPr, INK]];
        ctx.save(); ctx.font = '700 44px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 50, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 52, 44, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, y + 52, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Check before you pay', 760, y + 108, 36, BRAND.orange, 700, 'center', P(t, tCheck - 0.3, tCheck + 0.1) * ka, 'Cormorant');
        O.text('\u00B7  confirm everything with an advocate', 1150, y + 108, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      ctx.restore(); } };
}
