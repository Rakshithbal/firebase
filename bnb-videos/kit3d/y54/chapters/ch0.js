// Y54 part 0 — OPENING (0 – S1_1). The plot outline draws and the cream house rises; on "number" the calculator slab lifts out of the tile and the EMI
// screen glows on "EMI". L2: the three dials light one by one (amount · rate · tenure) and on "month" a row of monthly blocks rolls out along the timeline
// rail. L3 "what's happening inside" — push to the calculator. L4: title card "EMI Calculator · Explained" with the five promises, then
// "education only, not financial advice".  [VERIFY: none — no figures stated]
import { W, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, E, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tNum = w('L1', 'number'), tEmi = w('L1', 'emi'), L2 = tl.start('L2'), tMonth = w('L2', 'month'), tCalc = w('L2', 'calculator'), tSec = w('L2', 'seconds'),
    L3 = tl.start('L3'), tIn = w('L3', 'inside'), L4 = tl.start('L4'), tF = w('L4', 'formula'), tR = w('L4', 'rate'), tT = w('L4', 'tenure'), tPre = w('L4', 'prepayment'), tPl = w('L4', 'planning'),
    tEd = w('L4', 'education'), TITLE = L4 + 0.1;
  const K = E.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 13.5, yaw: -0.75 })), HOLD(tNum - 0.3, Object.assign({}, K.wide, { s: 16, yaw: -0.55 })),
    HOLD(tEmi + 0.6, Object.assign({}, K.calc, { s: 36, yaw: -0.35 })), HOLD(tMonth - 0.2, Object.assign({}, K.calc, { s: 34, yaw: -0.3, fx: 9, fy: 26 })),
    HOLD(tMonth + 1.4, Object.assign({}, K.rail, { s: 40, yaw: -0.38, fy: 17 })), HOLD(tSec + 0.3, Object.assign({}, K.rail, { s: 40, yaw: -0.25, fy: 17 })),
    HOLD(L3 + 1.0, Object.assign({}, K.calc, { s: 50, yaw: -0.15 })), HOLD(L4 - 0.2, Object.assign({}, K.calc, { s: 52, yaw: -0.08 })),
    HOLD(L4 + 1.2, Object.assign({}, K.wide, { s: 19, yaw: -0.45, ty: 430, fx: 14, fy: 22, fz: 4 })), HOLD(to + 0.4, Object.assign({}, K.wide, { s: 20, yaw: -0.6, ty: 430, fx: 14, fy: 22, fz: 4 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.1, 1.5)); G.house.set(P(t, 0.8, 2.0));
    const lit = [P(t, tCalc - 0.2, tCalc + 0.2), P(t, tCalc + 0.4, tCalc + 0.8), P(t, tCalc + 1.0, tCalc + 1.4)].map((v) => v * (1 - 0.6 * P(t, L4, L4 + 0.6)));
    E.calc.set(P(t, tNum - 0.4, tNum + 0.5), lit, [0, 0, 0], P(t, tEmi - 0.2, tEmi + 0.3));
    E.rail.set({ k: P(t, tMonth - 0.2, tMonth + 3.0) });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, tNum - 0.3, tNum + 0.1) * (1 - P(t, L2 - 0.3, L2)), 'ONE NUMBER FOR YEARS', [['the EMI', BRAND.orange, P(t, tEmi - 0.3, tEmi)]]);
    note(env, P(t, L2 - 0.1, L2 + 0.3) * (1 - P(t, tCalc - 0.3, tCalc)), 'EVERY MONTH', [['what you pay the bank', INK]]);
    note(env, P(t, tCalc - 0.2, tCalc + 0.2) * (1 - P(t, L3 - 0.3, L3)), 'AN EMI CALCULATOR', [['shows it in seconds', INK]]);
    note(env, P(t, L3 - 0.1, L3 + 0.3) * (1 - P(t, L4 - 0.3, L4)), 'BUT', [['what\u2019s happening', INK], ['inside?', BRAND.orange, P(t, tIn - 0.3, tIn)]]);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 650, 1000, 190, 1); env.slam('EMI Calculator', 960, 720, 80, t, TITLE + 0.05);
      O.text('EXPLAINED', 960, 778, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 798, 400 * e, 5); ctx.restore();
      const ks = [['FORMULA', tF], ['RATE', tR], ['TENURE', tT], ['PREPAYMENT', tPre], ['PLANNING', tPl]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 36, tot = ws.reduce((a, b) => a + b, 0) + gap * 4; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 822, 20, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 4); if (i < 4) O.text('\u00B7', x + ws[i] + gap / 2, 822, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tEd - 0.3, tEd + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['education only', INK], ['not financial advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['emi', 'month', 'calculator', 'inside', 'formula', 'rate', 'tenure', 'prepayment', 'planning', 'advice'] };
}
