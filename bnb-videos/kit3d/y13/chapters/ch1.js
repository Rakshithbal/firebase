// Y13 chapter 1 — The role (S1_1–S1_4). Step 1 lights. Seller pin over house A, buyer pin over house B, a dotted link runs between them through the desk;
// chips "options · visits · agreement" pop along the link; S1_3 lane chips (rentals · resale homes · plots · new projects); S1_4 key line.
import { pill, SOFT, GREY, W } from './_ui.js';
import { stepStrip, stepTag } from './_steps.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, A, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { buy: w('S1_1', 'buy'), sell: w('S1_1', 'sell'), opt: w('S1_2', 'options'), vis: w('S1_2', 'visits'), agree: w('S1_2', 'agree'), done: w('S1_2', 'done'),
    s3: tl.start('S1_3'), rent: w('S1_3', 'rentals'), resale: w('S1_3', 'resale'), plots: w('S1_3', 'plots'), proj: w('S1_3', 'projects'), lane: w('S1_3', 'lane'), s4: tl.start('S1_4'), big: w('S1_4', 'biggest'), clear: w('S1_4', 'clear') };
  const C = A.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.steps, { s: 24 })), HOLD(B.buy - 0.2, Object.assign({}, C.steps, { s: 25 })), HOLD(B.buy + 1.1, C.houses), HOLD(B.s3 - 0.2, Object.assign({}, C.houses, { s: 21, yaw: -0.46 })), HOLD(to + 0.6, Object.assign({}, C.houses, { s: 22, yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; A.steps.set(1, 0, P(t, from + 0.4, from + 1.0)); A.pins.set(P(t, B.sell - 0.2, B.sell + 0.3), P(t, B.buy - 0.2, B.buy + 0.3)); A.link.set(P(t, B.opt - 0.8, B.agree + 0.3)); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'The role', from + 0.4); stepStrip(env, t, 0, P(t, from + 0.4, from + 0.9) * f); stepTag(env, t, 0, from + 0.6, 1 - P(t, B.buy - 0.4, B.buy));
    const pa = (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    [['seller', A.pins.seller, B.sell, '#5A2A12'], ['buyer', A.pins.buyer, B.buy, '#A8532C']].forEach(([s, pt, t0, bg]) => { const k = P(t, t0, t0 + 0.3) * pa; if (k > 0) { const p = env.scr(pt[0], pt[1], pt[2] + 3.4); O.tag(s, p[0], p[1], 26, '#fff', bg, k, U.backOut(k)); } });
    [['options', B.opt, 0.3], ['site visits', B.vis, 0.5], ['agreement', B.agree, 0.7]].forEach(([s, t0, u], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * pa; if (k <= 0) return; const pt = A.link.at(u); const p = env.scr(pt[0], pt[1], pt[2] + 1.6); O.tag(s, p[0], p[1], 24, '#fff', i === 2 ? BRAND.orange : '#A8532C', k, U.backOut(k)); });
    const a1 = P(t, B.buy - 0.3, B.buy + 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (a1 > 0.01) { env.card(70, 300, 560, 190, a1); O.text('AN AGENT CONNECTS PEOPLE WHO', 110, 345, 20, SOFT, 800, 'left', a1, 'Inter', 4); O.text('buy, sell or rent', 110, 408, 46, INK, 700, 'left', a1, 'Cormorant');
      O.text('and keeps things moving until done', 112, 456, 28, '#E9DED3', 700, 'left', a1 * P(t, B.done - 0.4, B.done), 'Cormorant'); }
    const a2 = P(t, B.rent - 0.4, B.rent) * (1 - P(t, B.s4 - 0.3, B.s4)) * f;
    if (a2 > 0.01) { env.card(70, 300, 600, 240, a2); O.text('PICK A LANE THAT SUITS YOUR AREA', 110, 345, 20, SOFT, 800, 'left', a2, 'Inter', 4);
      [['rentals', B.rent, 180], ['resale homes', B.resale, 400], ['plots', B.plots, 165], ['new projects', B.proj, 365]].forEach(([s, t0, x], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * a2; O.tag(s, x, 410 + Math.floor(i / 2) * 60, 26, '#fff', i === 0 ? BRAND.orange : '#A8532C', k, U.backOut(k)); }); }
    const a3 = P(t, B.s4 - 0.1, B.s4 + 0.3) * f;
    if (a3 > 0.01) { env.card(70, 300, 620, 230, a3); O.text('NOT JUST CLOSING A SALE', 110, 345, 22, SOFT, 800, 'left', a3, 'Inter', 5); O.text('helping with one of the', 110, 405, 42, INK, 700, 'left', a3 * P(t, B.big - 0.6, B.big - 0.2), 'Cormorant');
      O.text('biggest decisions of their lives', 110, 455, 42, INK, 700, 'left', a3 * P(t, B.big - 0.3, B.big + 0.2), 'Cormorant'); O.text('with clear information', 112, 505, 34, BRAND.orange, 700, 'left', a3 * P(t, B.clear - 0.3, B.clear + 0.2), 'Cormorant'); }
  }
  return { from, to, keys, update, draw, words: ['connects', 'options', 'visits', 'lane', 'clear'] };
};
