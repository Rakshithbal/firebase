// Y50 part 0 — OPENING (0 – S1_1). The plot outline draws and the cream house rises; on "price" a big sand PRICE block (blank ₹ line) drops beside the
// house; "isn't the full cost". L2: three blank charge blocks drop on top one by one — stamp duty, registration fee, the thin smaller-charges slabs —
// and the tower grows taller than the price. L3 "many buyers forget to budget for them". L4: title card "Registration charges · Karnataka" with the four
// promises, then "general information, not legal advice".  [VERIFY: parts of registration cost — advocate / sub-registrar office]
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPrice = w('L1', 'price'), tFull = w('L1', 'full'), L2 = tl.start('L2'), tDuty = w('L2', 'stamp'), tFee = w('L2', 'fee'), tSmall = w('L2', 'smaller'),
    L3 = tl.start('L3'), tForget = w('L3', 'forget'), L4 = tl.start('L4'), tWhat = w('L4', 'what'), tGV = w('L4', 'guidance'), tPay = w('L4', 'payment'), tPlan = w('L4', 'plan'), tGen = w('L4', 'general'), TITLE = L4 + 0.1;
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 13.5, yaw: -0.75 })), HOLD(tPrice - 0.5, Object.assign({}, K.wide, { s: 16, yaw: -0.55 })),
    HOLD(tPrice + 1.0, Object.assign({}, K.tower, { s: 66, yaw: -0.45, fz: 3.4 })), HOLD(L2 + 0.4, Object.assign({}, K.tower, { s: 56, yaw: -0.3, fz: 5 })),
    HOLD(tSmall + 0.6, Object.assign({}, K.tower, { s: 56, yaw: -0.2, fz: 5.4 })), HOLD(L3 + 1.2, Object.assign({}, K.tower, { s: 52, yaw: -0.35, fz: 5.4 })),
    HOLD(L4 + 0.8, Object.assign({}, K.wide, { s: 21, yaw: -0.45, ty: 440, fx: 15, fy: 27, fz: 5 })), HOLD(to + 0.4, Object.assign({}, K.wide, { s: 22, yaw: -0.6, ty: 440, fx: 15, fy: 27, fz: 5 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.1, 1.5)); G.house.set(P(t, 0.8, 2.0));
    const sm = (i) => P(t, tSmall - 0.3 + i * 0.18, tSmall + 0.3 + i * 0.18);
    C.tower.stack([P(t, tPrice - 0.4, tPrice + 0.4), P(t, tDuty - 0.4, tDuty + 0.3), P(t, tFee - 0.4, tFee + 0.3), sm(0), sm(1), sm(2)],
      { glow: [0, P(t, tDuty, tDuty + 0.3) * (1 - P(t, tFee - 0.2, tFee + 0.2)), 0, 0, 0, 0] });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const tw = C.tower;
    env.ring(env.scr(...tw.at(0, 1)), t, tPrice + 0.3);
    chip(env, 'the price you agreed', tw.at(0, 2.2), P(t, tPrice + 0.2, tPrice + 0.5) * (1 - P(t, L2 - 0.3, L2)), '#7D7770', 10, 26);
    note(env, P(t, tFull - 0.5, tFull) * (1 - P(t, L2 - 0.3, L2)), 'BUT', [['the price isn\u2019t', INK], ['the full cost', BRAND.orange]]);
    note(env, P(t, tDuty - 0.4, tDuty) * (1 - P(t, L3 - 0.3, L3)), 'AT REGISTRATION, USUALLY', [['stamp duty', BRAND.orange], ['+ a fee + smaller charges', INK, P(t, tFee - 0.3, tFee)]]);
    note(env, P(t, tForget - 0.4, tForget) * (1 - P(t, L4 - 0.3, L4)), 'MANY BUYERS FORGET', [['to budget for them', BRAND.orange]]);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 650, 1000, 190, 1); env.slam('Registration charges', 960, 720, 80, t, TITLE + 0.05);
      O.text('KARNATAKA', 960, 778, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 798, 400 * e, 5); ctx.restore();
      const ks = [['EACH CHARGE', tWhat], ['GUIDANCE VALUE', tGV], ['PAYING', tPay], ['BUDGETING', tPlan]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 822, 20, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 4); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, 822, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['price', 'cost', 'stamp', 'duty', 'fee', 'charges', 'budget', 'advice'] };
}
