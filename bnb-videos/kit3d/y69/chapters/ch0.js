// Y69 part 0 — OPENING (0 – S1_1). L1 the sand plot rises with its pegs and the seller's deed card stands up behind it on a plinth ("seller"); L2 the
// chain of earlier deed cards rises card by card into the distance, joined by 3D chain links ("how did it reach them?"); L3 "the title chain" — every
// link glints; L4 one link flickers red ("if one link is missing, or doesn't fit"); L5 title card "Mother deed · sale deed red flags", then the disclaimer.
// [VERIFY: that gaps in the title chain can lead to later claims on the property — advocate]
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5');
  const tSale = w('L1', 'sale'), tName = w('L1', 'name'), tReach = w('L2', 'reach'), tBefore = w('L2', 'before'), tHist = w('L3', 'history'), tChain = w('L3', 'chain'),
    tMiss = w('L4', 'missing'), tFit = w('L4', 'fit'), tQ = w('L4', 'questioned'), tRed = w('L5', 'red'), tGen = w('L5', 'general');
  const TITLE = L5 + 0.1;
  const tApp = (i) => tReach - 0.6 + (G.N - 1 - i) * 0.75;   // deed i rises (5 = seller first)
  const K = G.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 17, yaw: -0.75 })), HOLD(tSale - 0.2, Object.assign({}, K.seller, { s: 40, fy: 15, fz: 2.8 })),
    HOLD(L2 + 0.6, Object.assign({}, K.chain, { s: 24, yaw: -0.5 })), HOLD(L3 + 0.6, Object.assign({}, K.chain, { s: 21, yaw: -0.35, fy: 25 })),
    HOLD(L4 + 0.2, Object.assign({}, K.chain, { s: 30, yaw: -0.45, fx: 19, fy: 30 })), HOLD(L5 + 0.4, Object.assign({}, K.wide, { s: 19, yaw: -0.45, ty: 470, fz: 2 })),
    HOLD(to + 0.4, Object.assign({}, K.wide, { s: 20, yaw: -0.6, ty: 470, fz: 2 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.2, 1.4)); G.marker.set(P(t, 0.8, 1.6)); G.office.set(P(t, 1.2, 2.2)); G.desk.set(P(t, 1.6, 2.6));
    const glint = U.bump(t, tChain + 0.2, 0.5);
    G.deeds.forEach((d, i) => { const a = i === G.N - 1 ? P(t, 0.6, 1.5) : P(t, tApp(i), tApp(i) + 0.6); d.plinthSet(a, 0); d.set(a, {}, { glow: i === G.N - 1 ? 0.6 * P(t, tName - 0.3, tName + 0.2) * (1 - P(t, L2, L2 + 0.5)) : 0, glowCol: BRAND.orange }); });
    G.segs.forEach((s, j) => { const a = P(t, tApp(j) + 0.3, tApp(j) + 0.9); const bad = j === 1 ? U.bump(t, tMiss + 0.3, 0.35) + U.bump(t, tFit + 0.3, 0.35) : 0;
      s.set(a, bad > 0.05 ? 2 : glint > 0.05 ? 1 : 0, bad > 0.05 ? Math.min(1, bad) * 0.35 : glint); });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.5, 0.9) * (1 - P(t, L2 - 0.3, L2)), 'THE SELLER HAS', [['a sale deed', INK, P(t, tSale - 0.4, tSale)], ['in their name', BRAND.orange, P(t, tName - 0.4, tName)]]);
    chip(env, 'seller', G.deeds[G.N - 1].top(), P(t, 1.4, 1.8) * (1 - P(t, L3 - 0.3, L3)), BRAND.orange, 10, 26);
    note(env, P(t, L2 - 0.1, L2 + 0.2) * (1 - P(t, L3 - 0.3, L3)), 'BUT HOW DID IT', [['reach them?', INK, P(t, tReach - 0.4, tReach)], ['who owned it before?', BRAND.orange, P(t, tBefore - 0.5, tBefore)]]);
    note(env, P(t, L3 - 0.1, L3 + 0.2) * (1 - P(t, L4 - 0.3, L4)), 'EVERY PLOT HAS A HISTORY', [['owners linked by deeds', INK, P(t, tHist - 0.2, tHist + 0.2)], ['the title chain', BRAND.orange, P(t, tChain - 0.4, tChain)]], { w: 640 });
    chip(env, 'oldest', G.deeds[0].top(), P(t, tHist, tHist + 0.3) * (1 - P(t, L4 - 0.3, L4)), '#5A6B80', 10, 22);
    note(env, P(t, L4 - 0.1, L4 + 0.2) * (1 - P(t, L5 - 0.3, L5)), 'ONE LINK MISSING, OR WRONG?', [['your ownership', INK, P(t, tQ - 0.8, tQ - 0.4)], ['can be questioned later', RED, P(t, tQ - 0.4, tQ)]], { w: 640, kc: '#FF9C8C' });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, tGen - 0.5, tGen - 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(400, 640, 1120, 200, 1); env.slam('Mother deed \u00B7 sale deed red flags', 960, 710, 66, t, TITLE + 0.05);
      O.text('READING THE TITLE CHAIN', 960, 770, 22, '#FFB37E', 800, 'center', P(t, tRed - 0.6, tRed), 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 792, 400 * e, 5); ctx.restore(); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['sale', 'deed', 'owned', 'history', 'title', 'chain', 'missing', 'questioned', 'red', 'flags', 'advice'] };
}
