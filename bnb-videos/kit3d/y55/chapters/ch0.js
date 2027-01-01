// Y55 part 0 — OPENING (0 – S1_1). The sand plot with its orange pegs rises on the lifted tile ("buying a plot?"); L2 "most sellers are honest ·
// buyers report common patterns"; L3 the four red warning cases rise one by one on "fake papers · sold twice · not converted · pressure" (red chips);
// L4 title card "Property scams · how to avoid them" with the four pattern keys, then the disclaimer.
// [VERIFY: that these four are fair "common patterns" buyers report in the region, no statistics implied — advocate]
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPlot = w('L1', 'plot'), tKar = w('L1', 'karnataka'), L2 = tl.start('L2'), tHon = w('L2', 'honest'), tPat = w('L2', 'patterns'), L3 = tl.start('L3'),
    tFake = w('L3', 'fake'), tTwice = w('L3', 'twice'), tConv = w('L3', 'converted'), tPress = w('L3', 'pressure'), L4 = tl.start('L4'), tProt = w('L4', 'protect'), tGen = w('L4', 'general'), TITLE = L4 + 0.1;
  const K = G.cams, RISE = [tFake, tTwice, tConv, tPress];
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 17, yaw: -0.75 })), HOLD(tPlot, Object.assign({}, K.plot, { s: 42, yaw: -0.5 })),
    HOLD(L2 + 0.6, Object.assign({}, K.plot, { s: 46, yaw: -0.3, fx: 14 })), HOLD(L3 - 0.2, Object.assign({}, K.wide, { s: 19, yaw: -0.55, tx: 1080 })),
    HOLD(tPress + 0.4, Object.assign({}, K.wide, { s: 20, yaw: -0.35, tx: 1080 })), HOLD(L4 + 0.5, Object.assign({}, K.wide, { s: 21, yaw: -0.45, ty: 470, fz: 2 })),
    HOLD(to + 0.4, Object.assign({}, K.wide, { s: 22, yaw: -0.6, ty: 470, fz: 2 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.2, 1.6));
    G.cases.forEach((c, i) => c.set(P(t, RISE[i] - 0.35, RISE[i] + 0.45), 0, { pulse: 0.5 * U.bump(t, RISE[i] + 0.3, 0.3) }));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.6, 1.0) * (1 - P(t, L2 - 0.3, L2)), 'HUBBALLI-DHARWAD \u00B7 NORTH KARNATAKA', [['buying a plot?', BRAND.orange, P(t, tPlot - 0.4, tPlot)]], { w: 680 });
    chip(env, 'the plot', G.plot.top(), P(t, tPlot, tPlot + 0.3) * (1 - P(t, L2 - 0.3, L2)), BRAND.orange, 10, 26);
    note(env, P(t, L2 - 0.1, L2 + 0.2) * (1 - P(t, L3 - 0.3, L3)), 'MOST SELLERS ARE HONEST', [['but buyers report', INK, P(t, tHon, tHon + 0.4)], ['common patterns of fraud', BRAND.orange, P(t, tPat - 0.4, tPat)]]);
    const NM = ['fake papers', 'sold twice', 'not converted', 'pressure'];
    G.cases.forEach((c, i) => { const a = P(t, RISE[i] + 0.1, RISE[i] + 0.4) * (1 - P(t, L4 - 0.3, L4)); if (a > 0.01) { const p = env.scr(...c.top()); env.ring(p, t, RISE[i] + 0.15, '#D93A2B'); }
      chip(env, NM[i], c.top(), a, '#D93A2B', 10, 26); });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, tGen - 0.5, tGen - 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(400, 640, 1120, 200, 1); env.slam('Property scams', 960, 710, 76, t, TITLE + 0.05);
      O.text('HOW TO AVOID THEM', 960, 768, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 788, 400 * e, 5); ctx.restore();
      const ks = [['FAKE PAPERS', TITLE + 0.5], ['DOUBLE SALES', TITLE + 0.8], ['UNCONVERTED PLOTS', TITLE + 1.1], ['PRESSURE', TITLE + 1.4]]; ctx.save(); ctx.font = '800 18px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 30, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 814, 18, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, 814, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['plot', 'honest', 'fraud', 'fake', 'twice', 'converted', 'pressure', 'protect', 'advice'] };
}
