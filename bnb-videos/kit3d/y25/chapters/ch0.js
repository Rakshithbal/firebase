// Y25 part 0 — OPENING (0 – S1_1). The globe pops at the back-left of the tile; on "home" the orange flight arc lifts off and lands on the plot,
// the small house rises. L2: a big orange "?" slab hovers over the house ("is it real? does the seller own it?"). L3: five step slabs fan out
// over the plot on their words (documents · advocate · video · payments · red flags), then the title "Verify property from abroad".
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { noteFace } from '../../kit/nriverify25.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, N, V, O, ctx } = env; const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4, L2 = tl.start('L2'), L3 = tl.start('L3');
  const tHome = w('L1', 'home'), tFair = w('L1', 'fair'), tReal = w('L2', "real"), tOwns = w('L2', 'owns'), tKm = w('L2', 'kilometres');
  const STEPS = [['documents', w('L3', 'documents')], ['advocate', w('L3', 'advocate')], ['video', w('L3', 'video', 1)], ['payments', w('L3', 'pay')], ['red flags', w('L3', 'red')]];
  const TITLE = L3 - 0.25, TOFF = w('L3', 'documents') - 0.3, FLY0 = tHome - 0.3, FLY1 = tHome + 1.6, C = V.cams;
  const keys = [HOLD(0, Object.assign({}, C.wide, { s: 11.8 })), HOLD(tHome + 0.2, Object.assign({}, C.wide, { s: 12.4, yaw: -0.44 })), HOLD(L2 + 0.4, Object.assign({}, C.plot, { s: 21, fz: 9, ty: 640 })),
    HOLD(L3 - 0.3, Object.assign({}, C.plot, { s: 22, fz: 9, ty: 640, yaw: -0.54 })), HOLD(TOFF + 0.2, Object.assign({}, C.plot, { s: 33, fx: 15, fy: 10, fz: 12, tx: 1000, ty: 500 })), HOLD(to + 0.4, Object.assign({}, C.plot, { s: 33, fx: 15, fy: 10, fz: 12, tx: 1000, ty: 500, pitch: 0.94, yaw: -0.48 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    N.globe.set(P(t, 0.1, 0.9), t * 0.04);
    N.arc.set(P(t, FLY0, FLY1), 1 - 0.45 * P(t, L3, L3 + 1), P(t, FLY1, FLY1 + 0.8));
    N.house.set(P(t, FLY1 - 0.2, FLY1 + 1.0));
    const q = V.notes[0]; q.paint('q', (x, W2, H2) => noteFace(x, W2, H2, { big: '?', bigColor: '#EF4B06' }));
    q.set(P(t, tReal - 0.5, tReal) * (1 - P(t, L3 - 0.2, L3 + 0.2)), [15, 22, 18 + 0.4 * Math.sin(t * 2)], { w: 7, h: 7 });
    STEPS.forEach(([s, t0], i) => { const c = V.notes[1 + i]; c.paint('st' + i, (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'step ' + (i + 1), title: s, bg: i === 4 ? '#7A2418' : 'rgba(74,32,12,1)' }));
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, to - 0.5, to)), [1.5 + i * 6.8, 8 + (i % 2) * 2.2, 12.5 + (i % 2) * 0.8], { w: 6.0, h: 6.0, color: i === 4 ? '#7A2418' : null }); });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    hl(env, 'FOUND ONE BACK HOME', 'photos good, price fair', P(t, tFair - 0.8, tFair - 0.3) * (1 - P(t, L2 - 0.2, L2 + 0.1)));
    hl(env, 'BUT YOU\u2019RE FAR AWAY', 'is it real?', P(t, tKm - 0.3, tKm) * (1 - P(t, TITLE - 0.3, TITLE)), BRAND.orange, 'does the seller own it?');
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, TOFF - 0.3, TOFF));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Verify property from abroad', 960, 765, 72, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('BUILD FROM ABROAD \u00B7 GENERAL INFORMATION, NOT ADVICE', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['real', 'owns', 'documents', 'advocate', 'flags'] };
}
