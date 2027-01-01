// Y70 chapter 6 — Close (S6_1–S6_2). The last stacks leave the vault for the walls and finishing tiles and the house finishes rising; every tile teal,
// the gap bar stays filled teal; slow orbit. Top card: "sanction ≠ money · your share first · stages after checks · buffer for gaps", then
// "confirm the details with your bank or a CA". End card by the framework.
import { W, chip, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tProm = w('S6_1', 'promise'), tStg = w('S6_1', 'stages'), tChk = w('S6_1', 'checks'), tShare = w('S6_2', 'share'), tBuf = w('S6_2', 'buffer'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, S.cams.wide, { s: 20, yaw: -0.3, ty: 660, fx: 15, fy: 19, fz: 4 })), HOLD(to + 0.5, Object.assign({}, S.cams.wide, { s: 21, yaw: -0.62, ty: 660, fx: 15, fy: 19, fz: 4 }))];
  return { from, to, keys, words: ['sanction', 'promise', 'stages', 'checks', 'share', 'interest', 'buffer', 'gaps', 'bank'],
    update(t) { if (t < from) return; const u2 = P(t, tStg - 0.4, tStg + 1.0), u3 = P(t, tChk, tChk + 1.4);
      S.vault.set(1, P(t, tStg - 0.9, tStg - 0.4) * (1 - P(t, tChk + 1.2, tChk + 1.7)), 0);
      S.stackGo(0, 1); S.stackGo(1, 1); S.stackGo(2, u2); S.stackGo(3, u3, { glow: U.bump(t, tChk + 1.4, 0.6) });
      S.house.set(4 + P(t, tStg + 0.6, tStg + 2.2) + P(t, tChk + 1.2, tChk + 3.2));
      S.rail.set({ k: 1, st: [2, 2, u2 >= 1 ? 2 : 1, u3 >= 1 ? 2 : 0], lamp: [1, 1, P(t, tStg + 0.6, tStg + 1.0), P(t, tChk + 1.2, tChk + 1.6)] });
      S.own.set(1, S.rail.pad(0.18), { count: 2.5, glow: U.bump(t, tShare + 0.2, 0.6) }); S.tray.set(1, [1, 1, 1, 1]);
      S.gap.set(1, 13.6, 18.4, { fill: 1, glow: 0.2 }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(300, y, 1320, 210, 1); ctx.restore();
        O.text('Sanction is a promise. The money comes in stages.', 960, y + 50, 44, INK, 700, 'center', P(t, from + 0.2, from + 0.6) * ka, 'Cormorant');
        const ks = [['sanction \u2260 money', tProm, INK], ['your share first', tShare, INK], ['stages after checks', tChk, INK], ['buffer for gaps', tBuf, BRAND.orange]];
        ctx.save(); ctx.font = '700 40px "Cormorant"'; const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 46, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
        ks.forEach(([s, t0, c], i) => { O.text(s, x, y + 112, 40, c, 700, 'left', P(t, t0 - 0.3, t0 + 0.1) * ka, 'Cormorant'); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, y + 112, 40, '#FFB37E', 700, 'center', ka, 'Cormorant'); x += ws[i] + gap; });
        O.text('Confirm the details with your bank or a CA', 960, y + 170, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      chip(env, 'buffer', [16, 8.9, 1.6], P(t, tBuf, tBuf + 0.4), TEAL, 10, 22);
      ctx.restore(); } };
}
