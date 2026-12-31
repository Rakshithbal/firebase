// Y36 part 0 — OPENING (0 – S1_1). A green farm patch with furrow rows and crop tufts rises on the tile with a stone survey marker (blank plate) at its
// corner; on "is this land converted?" a 3D question card hovers over the patch (orange ring). L2 "farmland · usually converted before homes" and the title
// card "DC conversion · Karnataka"; L3 the four promises, then "general information, not legal advice".
// [VERIFY: agricultural land generally needs conversion before residential building; "DC conversion" as the common name — advocate]
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPlot = w('L1', 'plot'), tToken = w('L1', 'token'), tConv = w('L1', 'converted'), L2 = tl.start('L2'), tFarm = w('L2', 'farmland'), tHomes = w('L2', 'homes'),
    tDC = w('L2', 'dc'), L3 = tl.start('L3'), tMeans = w('L3', 'means'), tMatters = w('L3', 'matters'), tCheck = w('L3', 'check'), tRisks = w('L3', 'risks'), tGen = w('L3', 'general');
  const TITLE = tDC - 0.3;
  const K = G.cams;
  const keys = [HOLD(0, C(K.wide, { s: 13, yaw: -0.75, fz: 1 })), HOLD(tPlot, C(K.wide, { s: 15.5, yaw: -0.55, fz: 1.5 })),
    HOLD(tConv - 0.2, C(K.plot, { s: 40, yaw: -0.3, pitch: 1.0, fx: 15, fy: 19, fz: 6, tx: 1180, ty: 520 })), HOLD(L2 + 1.2, C(K.plot, { s: 43, yaw: -0.15, pitch: 1.0, fx: 15, fy: 19, fz: 6, tx: 1180, ty: 520 })),
    HOLD(tFarm + 0.6, C(K.low, { s: 24, yaw: -0.45 })), HOLD(TITLE + 0.2, C(K.wide, { s: 17, yaw: -0.4, ty: 430, fz: 2 })), HOLD(to + 0.4, C(K.wide, { s: 18, yaw: -0.6, ty: 430, fz: 2 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.field.set(P(t, 0.15, 1.7), 0); G.stone.set(P(t, 1.0, 1.8));
    const q = G.sq[0]; q.paint('q', (x, cw, ch) => G.paintQuestion(x, cw, ch));
    q.set(P(t, tConv - 0.6, tConv + 0.1) * (1 - P(t, tFarm - 0.2, tFarm + 0.3)), [15, 19, 6.2 + 0.25 * Math.sin(t * 1.6)], { w: 5.4, h: 5.4, rotY: -0.25, tilt: -0.05, color: '#20324A' });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    env.ring(env.scr(15, 19, 6.2), t, tConv, BRAND.orange, 30, 240);
    note(env, P(t, tToken - 0.4, tToken) * (1 - P(t, L2 - 0.3, L2)), 'BEFORE YOU PAY A TOKEN', [['ask one question:', INK], ['is this land converted?', BRAND.orange, P(t, tConv - 0.4, tConv)]]);
    chip(env, 'farmland', [15, 20, 1.2], P(t, tFarm - 0.2, tFarm + 0.2) * (1 - P(t, TITLE - 0.3, TITLE)), '#4E7F3A', 10, 28);
    note(env, P(t, tFarm - 0.3, tFarm + 0.1) * (1 - P(t, TITLE - 0.3, TITLE)), 'IN KARNATAKA', [['farmland usually has to be', INK], ['converted before homes', BRAND.orange, P(t, tHomes - 0.4, tHomes)]], { sub: '[confirm with an advocate]' });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 650, 900, 190, 1); env.slam('DC conversion', 960, 720, 84, t, TITLE + 0.05);
      O.text('KARNATAKA', 960, 778, 22, '#FFB37E', 800, 'center', 1, 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 798, 400 * e, 5); ctx.restore();
      const ks = [['WHAT IT MEANS', tMeans], ['WHY IT MATTERS', tMatters], ['WHAT TO CHECK', tCheck], ['RISKS', tRisks]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * 3; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 822, 20, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 4); if (i < 3) O.text('\u00B7', x + ws[i] + gap / 2, 822, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['token', 'converted', 'farmland', 'dc', 'conversion', 'advice'] };
}
