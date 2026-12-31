// Y23 part 0 — OPENING (0 – S1_1). L1 a ranked list of blank name cards rises ("best" list), flashes red on "isn't" and folds away.
// L2 three bundles of plain ribbed bars roll onto the tile; card "the best steel: right type + checked at delivery". L3 title "TMT steel bars"
// with the five topics. No brand names, no numbers.
import { W, note, GREY } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tBrands = w('L1', 'brands'), tIsnt = w('L1', "isn't"), L2 = tl.start('L2'), tType = w('L2', 'type'), tDrawing = w('L2', 'drawing'), tChecks = w('L2', 'checks');
  const L3 = tl.start('L3'), tGr = w('L3', 'grades'), tMk = w('L3', 'markings'), tWt = w('L3', 'weight'), tSt = w('L3', 'storage'), tSite = w('L3', 'site'), TITLE = L3 + 0.3;
  const keys = [HOLD(0, Object.assign({}, K.list, { s: 50, yaw: -0.45 })), HOLD(1.6, K.list), HOLD(tIsnt + 0.8, Object.assign({}, K.list, { s: 70, yaw: -0.1 })),
    HOLD(L2 + 0.6, Object.assign({}, K.bundles, { s: 30, yaw: -0.55 })), HOLD(tChecks, K.bundles), HOLD(L3 + 0.6, Object.assign({}, K.tags, { s: 40, ty: 430, fy: 18 })), HOLD(to + 0.4, Object.assign({}, K.tags, { s: 44, yaw: -0.36, ty: 430, fy: 18 }))];
  const inWin = (t) => t >= from && t < to + 0.05;
  function update(t) {
    if (!inWin(t)) return;
    S.list.set(P(t, 0.2, 1.1), P(t, L2 - 0.6, L2 + 0.1)); S.list.redraw('r' + Math.round(U.bump(t, tIsnt + 0.25, 0.35) * 10 + P(t, tIsnt, tIsnt + 0.3) * 0), Math.min(1, P(t, tIsnt - 0.1, tIsnt + 0.15) * 1));
    S.bundles.forEach((b, i) => b.set({ a: P(t, L2 + 0.1 + i * 0.3, L2 + 0.3 + i * 0.3), x: S.BX[i], roll: P(t, L2 + 0.1 + i * 0.3, L2 + 1.9 + i * 0.3), tag: P(t, L3 - 0.4 + i * 0.15, L3 + 0.2 + i * 0.15) }));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const p = env.scr(...S.list.top);
    if (t < L2) { O.tag('which brand is "best"?', p[0], p[1] - 30, 26, '#fff', '#4A5F7A', P(t, tBrands - 0.3, tBrands + 0.1) * (1 - P(t, tIsnt - 0.1, tIsnt + 0.2)), 1);
      O.tag('not this video', p[0], p[1] - 30, 28, '#fff', '#D93A2B', P(t, tIsnt, tIsnt + 0.2) * (1 - P(t, L2 - 0.5, L2)), 1); }
    const a2 = P(t, tType - 0.4, tType) * (1 - P(t, L3 - 0.3, L3));
    note(env, a2, 'THE BEST STEEL', [['right type, from your drawing', INK, P(t, tDrawing - 0.4, tDrawing)], ['+ checked at delivery', BRAND.orange, P(t, tChecks - 0.4, tChecks)]], { w: 640 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 690, 920, 180, 1); env.slam('TMT Steel Bars', 960, 760, 84, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 806, 400 * e, 6); ctx.restore();
      const ks = [['GRADES', tGr], ['MARKINGS', tMk], ['WEIGHT', tWt], ['STORAGE', tSt], ['ON SITE', tSite]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 842, 20, '#FFE3CC', 800, 'left', ta * (0.3 + 0.7 * P(t, t0 - 0.3, t0)), 'Inter', 4); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 842, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      O.text('COMPARE BY TYPE, NOT BY NAME', 960, 712, 18, '#FFB37E', 800, 'center', ta, 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['brands', "isn't", 'drawing', 'checks', 'type'] };
}
