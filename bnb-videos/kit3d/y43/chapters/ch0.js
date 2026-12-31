// Y43 part 0 — OPENING (0 – S1_1). Loose ribbed bars of three thicknesses roll onto the tile; the SAMPLE bar schedule rises on the left ("so many of this
// size, so long"); L2 "by weight": the platform scale rises on the right; "connects the two": an orange arc draws from the schedule to the scale.
// L3: title "Steel Calculator · How it works" + five promises. [VERIFY: steel is usually bought and billed by weight — engineer / supplier]
import { W, chip } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tBars = w('L1', 'bars'), tSize = w('L1', 'size'), tLong = w('L1', 'long'), L2 = tl.start('L2'), tWeight = w('L2', 'weight'), tConn = w('L2', 'connects'), tTwo = w('L2', 'two');
  const L3 = tl.start('L3'), tF = w('L3', 'formula'), tE = w('L3', 'enter'), tR = w('L3', 'result'), tD = w('L3', 'delivery'), tQ = w('L3', 'quotes'), TITLE = L3 + 0.1;
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.open, { s: 52, yaw: -0.5, fy: 19, fz: 1.5 })), HOLD(tBars + 0.2, Object.assign({}, K.open, { s: 48, yaw: -0.38, fy: 17, fz: 2 })),
    HOLD(L2 + 0.4, Object.assign({}, K.open, { s: 46, yaw: -0.22, fy: 14, fz: 4.5, ty: 560 })), HOLD(L3 + 0.3, Object.assign({}, K.open, { s: 40, yaw: -0.3, fy: 15, fz: 5.5, ty: 440 })),
    HOLD(to + 0.4, Object.assign({}, K.open, { s: 41, yaw: -0.42, fy: 15, fz: 5.5, ty: 440 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.loose.set(P(t, 0.2, 0.6), P(t, 0.3, tBars + 0.6));
    C.schedule.set(P(t, tSize - 0.6, tSize + 0.2), { lit: 3 * P(t, tSize - 0.2, tLong + 0.6) }, [7.8, 12.8]);
    C.weigh.set(P(t, tWeight - 0.5, tWeight + 0.2), 0, 0, 0);
    C.arc.set(P(t, tConn - 0.2, tTwo + 0.4));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L3 - 0.3, L3);
    chip(env, 'bars: so many, so long', C.schedule.b.pt(0.5, -0.12), P(t, tSize, tSize + 0.3) * fa, '#2F5F92', 20, 26);
    chip(env, 'billed by weight', C.weigh.dispPt, P(t, tWeight, tWeight + 0.3) * fa, '#2F5F92', 60, 26);
    chip(env, 'the calculator connects them', C.arc.mid, P(t, tConn + 0.1, tConn + 0.4) * fa, BRAND.orange, 30, 26);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 690, 920, 180, 1); env.slam('Steel Calculator', 960, 752, 80, t, TITLE + 0.05);
      O.text('HOW IT WORKS', 960, 806, 22, '#FFB37E', 800, 'center', ta, 'Inter', 8);
      const ks = [['FORMULA', tF], ['INPUTS', tE], ['RESULT', tR], ['DELIVERY CHECK', tD], ['QUOTES', tQ]]; ctx.save(); ctx.font = '800 19px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 846, 19, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 846, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['steel', 'bars', 'weight', 'calculator', 'formula', 'enter', 'delivery', 'quotes'] };
}
