// Y24 part 0 — OPENING (0 – S1_1). The plot outline draws and the cream house rises; on "guidance value" the BLANK sample signboard plants itself on
// the plot (orange ring); L2 a SAMPLE stamp-duty receipt card floats up beside it ("at registration"); L3 the title card "Guidance value · Karnataka"
// with the four promises, then "general information, not legal advice".
import { W, chip, note, GREY } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPrice = w('L1', 'price'), tGV = w('L1', 'guidance'), L2 = tl.start('L2'), tReg = w('L2', 'registration'), L3 = tl.start('L3'), tWhat = w('L3', 'what'),
    tDuty = w('L3', 'duty'), tCheck = w('L3', 'check'), tTips = w('L3', 'tips'), tGen = w('L3', 'general'), TITLE = L3 + 0.1;
  const K = G.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 13.5, yaw: -0.7 })), HOLD(tPrice - 0.4, Object.assign({}, K.wide, { s: 16 })),
    HOLD(tGV + 0.2, Object.assign({}, K.sign, { s: 51, yaw: -0.45 })), HOLD(L2 + 0.6, Object.assign({}, K.sign, { s: 45, yaw: -0.25, fx: 11, tx: 1240 })),
    HOLD(L3 + 0.5, Object.assign({}, K.house, { s: 30, ty: 470, yaw: -0.4 })), HOLD(to + 0.4, Object.assign({}, K.house, { s: 32, ty: 470, yaw: -0.55 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.1, 1.5)); G.house.set(P(t, 0.8, 2.0)); G.sign.set(P(t, tGV - 0.4, tGV + 0.5));
    const rc = G.cards[0]; rc.paint('rec0', (x, cw, ch) => G.paintReceipt(x, cw, ch));
    rc.set(P(t, tReg - 0.5, tReg + 0.2) * (1 - P(t, L3 - 0.2, L3 + 0.3)), [14.2, 24, 4.6], { w: 3.4, h: 4.4, rotY: -0.05, tilt: -0.08, color: '#E5DCCD' });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const p = env.scr(...G.sign.top()); env.ring(p, t, tGV);
    chip(env, 'guidance value', G.sign.top(), P(t, tGV, tGV + 0.3) * (1 - P(t, L2 - 0.2, L2 + 0.1)), BRAND.orange, 20, 28);
    const a2 = P(t, tReg - 0.4, tReg) * (1 - P(t, L3 - 0.3, L3));
    note(env, a2, 'IT CAN CHANGE', [['how much you pay', INK], ['at registration', BRAND.orange]]);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 650, 900, 190, 1); env.slam('Guidance value', 960, 720, 84, t, TITLE + 0.05);
      O.text('KARNATAKA', 960, 778, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 798, 400 * e, 5); ctx.restore();
      const ks = [['WHAT IT IS', tWhat], ['STAMP DUTY', tDuty], ['WHERE TO CHECK', tCheck], ['TIPS', tTips]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 822, 20, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 4); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, 822, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['guidance', 'value', 'registration', 'duty', 'advice'] };
}
