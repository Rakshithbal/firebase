// Y34 part 0 — OPENING (0 – S1_1). The lifted tile with three jobs: a bare wall, an empty brick plinth, an empty slab form. L2 names them and each one
// finishes as it is named: the plaster skin grows up the wall ("plaster"), bricks drop in with one glowing mortar joint ("mortar"), concrete fills the
// form ("concrete"). L3 "its own count": one cement bag drops in front of each job; "calculator": the calculator board rises. L4: title
// "Cement Calculator · How it works" + the five promises (wet & dry volume · mix ratio · bags · wastage · your quote).
import { W, chip } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), tPl = w('L2', 'plaster'), tMo = w('L2', 'mortar'), tCo = w('L2', 'concrete'), L3 = tl.start('L3'), tOwn = w('L3', 'count'), tCalc = w('L3', 'calculator');
  const L4 = tl.start('L4'), tWet = w('L4', 'wet'), tMix = w('L4', 'mix'), tBags = w('L4', 'bags'), tWaste = w('L4', 'wastage'), tQuote = w('L4', 'quote'), TITLE = L4 + 0.1;
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.jobs, { s: 40, yaw: -0.4, fz: 3.2, tx: 960 })), HOLD(tPl - 0.5, Object.assign({}, K.plaster, { s: 50, yaw: -0.3, fx: 7, tx: 1080 })),
    HOLD(tMo - 0.4, Object.assign({}, K.course, { s: 52, yaw: -0.15, fz: 2, tx: 1000 })), HOLD(tCo - 0.3, Object.assign({}, K.slab, { s: 50, yaw: 0.25, tx: 980 })),
    HOLD(L3 + 0.4, Object.assign({}, K.jobs, { s: 42, yaw: -0.25, fy: 18, fz: 2.4, tx: 960, ty: 540 })), HOLD(tCalc - 0.2, Object.assign({}, K.jobs, { s: 40, yaw: -0.1, fx: 17, fy: 17, fz: 2.6, tx: 960, ty: 520 })),
    HOLD(L4 + 0.3, Object.assign({}, K.jobs, { s: 40, yaw: -0.3, fy: 18, fz: 2.4, tx: 960, ty: 400 })), HOLD(to + 0.4, Object.assign({}, K.jobs, { s: 42, yaw: -0.42, fy: 18, fz: 2.4, tx: 960, ty: 400 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.plaster.set(P(t, tPl - 0.2, tPl + 1.4));
    C.course.set(P(t, tMo - 0.4, tMo + 1.2), U.bump(t, tMo + 1.1, 1.4));
    C.slab.set(P(t, tCo - 0.2, tCo + 1.4), P(t, tCo + 1.0, tCo + 2.4));
    C.bags3.set(P(t, tOwn - 0.6, tOwn + 0.9));
    C.calc.set(P(t, tCalc - 0.3, tCalc + 0.5)); C.calc.redraw('c0');
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L3 - 0.3, L3);
    chip(env, 'plaster', C.plaster.top, P(t, tPl, tPl + 0.3) * fa, BRAND.orange, 10, 26);
    chip(env, 'mortar', C.course.top, P(t, tMo, tMo + 0.3) * fa, BRAND.orange, 10, 26);
    chip(env, 'concrete', C.slab.top, P(t, tCo, tCo + 0.3) * fa, BRAND.orange, 10, 26);
    const ba = P(t, tOwn + 0.2, tOwn + 0.6) * (1 - P(t, L4 - 0.3, L4));
    chip(env, 'each job \u00B7 its own count', C.bags3.at(1), ba, '#2F5F92', 16, 24);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 690, 920, 180, 1); env.slam('Cement Calculator', 960, 752, 80, t, TITLE + 0.05);
      O.text('HOW IT WORKS', 960, 806, 22, '#FFB37E', 800, 'center', ta, 'Inter', 8);
      const ks = [['WET & DRY VOLUME', tWet], ['MIX RATIO', tMix], ['BAGS', tBags], ['WASTAGE', tWaste], ['YOUR QUOTE', tQuote]]; ctx.save(); ctx.font = '800 19px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 34, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 846, 19, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 846, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['cement', 'plaster', 'mortar', 'concrete', 'count', 'calculator', 'wet', 'dry', 'ratio', 'bags', 'wastage', 'quote'] };
}
