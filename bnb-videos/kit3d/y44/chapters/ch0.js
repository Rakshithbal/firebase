// Y44 part 0 — OPENING (0 – S1_1). The plot outline draws and the cream house rises; on "claim" a big padlock drifts above the plot with an orange
// "?"; L2 "a bank loan · an earlier sale · a mortgage?"; L3 the blank SAMPLE EC board rises ("encumbrance certificate (EC)") — "usually online";
// L4 the timeline rail starts to draw above the house, title card "Encumbrance certificate · Karnataka" with the four promises, then the disclaimer.
// [VERIFY: EC can generally be applied for online in Karnataka — advocate / sub-registrar office]
import { W, chip, note, pill } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tClaim = w('L1', 'claim'), L2 = tl.start('L2'), tLoan = w('L2', 'loan'), tSale = w('L2', 'sale'), tMort = w('L2', 'mortgage'), L3 = tl.start('L3'), tEnc = w('L3', 'encumbrance'),
    tLook = w('L3', 'look'), tKar = w('L3', 'karnataka'), tOnline = w('L3', 'online'), L4 = tl.start('L4'), tShows = w('L4', 'shows'), tApply = w('L4', 'apply'), tRead = w('L4', 'read'),
    tMiss = w('L4', 'miss'), tGen = w('L4', 'general'), TITLE = L4 + 0.1;
  const K = G.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 18, yaw: -0.7 })), HOLD(tClaim - 0.6, Object.assign({}, K.plot, { s: 26, yaw: -0.5, fz: 8 })),
    HOLD(L2 + 0.8, Object.assign({}, K.plot, { s: 29, yaw: -0.3, fz: 9, fx: 13 })), HOLD(tEnc + 0.3, Object.assign({}, K.ec, { s: 62, yaw: -0.35 })),
    HOLD(tOnline - 0.2, Object.assign({}, K.ec, { s: 57, yaw: -0.15, fx: 10 })), HOLD(L4 + 0.6, Object.assign({}, K.plot, { s: 27, ty: 420, yaw: -0.35, fz: 9 })),
    HOLD(to + 0.4, Object.assign({}, K.plot, { s: 29, ty: 420, yaw: -0.55, fz: 9 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.1, 1.5)); G.house.set(P(t, 0.8, 2.0));
    const pl = P(t, tClaim - 0.5, tClaim + 0.3) * (1 - P(t, L3 + 0.2, L3 + 0.7));
    G.padlock.set(pl, [13, 17, 11.5 + 0.4 * Math.sin(t * 1.6)], 0, 0, 3.0);
    G.ec.redraw('ec0', 6, -1, '#2BB3A8', 0, 0, 0); G.ec.set(P(t, tEnc - 0.4, tEnc + 0.5) * (1 - P(t, L4 + 0.2, L4 + 0.8)));
    G.rail.set(P(t, L4 + 0.3, L4 + 2.6));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const pa = P(t, tClaim, tClaim + 0.3) * (1 - P(t, L3 - 0.2, L3 + 0.2));
    if (pa > 0.01) { const p = env.scr(13, 17, 16.2); env.ring(p, t, tClaim); pill(env, '?', p[0] + 6, p[1] - 10, pa, BRAND.orange, 54); }
    note(env, P(t, tClaim - 0.3, tClaim + 0.1) * (1 - P(t, L2 - 0.2, L2)), 'BEFORE YOU BUY', [['does anyone else', INK], ['have a claim on it?', BRAND.orange]]);
    note(env, P(t, L2 - 0.1, L2 + 0.2) * (1 - P(t, L3 - 0.3, L3)), 'A CLAIM COULD BE', [['a bank loan', INK, P(t, tLoan - 0.3, tLoan)], ['an earlier sale', INK, P(t, tSale - 0.3, tSale)], ['a mortgage', BRAND.orange, P(t, tMort - 0.3, tMort)]]);
    const ep = env.scr(...G.ec.top()); env.ring(ep, t, tEnc + 0.3);
    chip(env, 'encumbrance certificate (EC)', G.ec.top(), P(t, tEnc + 0.2, tEnc + 0.5) * (1 - P(t, L4 - 0.3, L4)), BRAND.orange, 10, 28);
    note(env, P(t, tLook - 0.4, tLook) * (1 - P(t, tKar - 0.3, tKar)), 'ONE OF THE FIRST', [['places to look', INK]]);
    note(env, P(t, tKar - 0.2, tKar + 0.2) * (1 - P(t, L4 - 0.3, L4)), 'IN KARNATAKA', [['you can usually', INK], ['apply online', BRAND.orange, P(t, tOnline - 0.5, tOnline)]], { sub: '[confirm with the sub-registrar office]' });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, tGen - 0.5, tGen - 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(400, 640, 1120, 200, 1); env.slam('Encumbrance certificate', 960, 710, 76, t, TITLE + 0.05);
      O.text('KARNATAKA', 960, 768, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 788, 400 * e, 5); ctx.restore();
      const ks = [['WHAT IT SHOWS', tShows], ['HOW TO APPLY', tApply], ['HOW TO READ IT', tRead], ['WHAT IT CAN MISS', tMiss]]; ctx.save(); ctx.font = '800 18px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 30, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 814, 18, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, 814, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['claim', 'loan', 'mortgage', 'encumbrance', 'ec', 'online', 'advice'] };
}
