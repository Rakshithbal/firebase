// Y44 chapter 5 — Next steps (S5_1–S5_5). The mini SAMPLE EC card floats in front of the plot ("one part of the check"), the period sleeve stretches on
// the rail ("long enough · right property no."); S5_3 sale-deeds and land-record cards join it and teal lines link matching entries; S5_4 a big padlock
// opens (loan closed) before a payment card unlocks; S5_5 the EC card lies down and a rubber stamp lands "ADVOCATE CHECK".
// [VERIFY: next-step wording; close loans before payment — advocate]
import { W, chip, note, railAll, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD, ctx } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { use: w('S5_1', 'use'), part: w('S5_1', 'part'), s2: tl.start('S5_2'), long: w('S5_2', 'long'), right: w('S5_2', 'right'), s3: tl.start('S5_3'), compare: w('S5_3', 'compare'),
    deeds: w('S5_3', 'deeds'), land: w('S5_3', 'land'), s4: tl.start('S5_4'), explain: w('S5_4', 'explain'), open: w('S5_4', 'open'), close: w('S5_4', 'close'), pay: w('S5_4', 'pay'),
    s5: tl.start('S5_5'), adv: w('S5_5', 'advocate'), verify: w('S5_5', 'verify'), title: w('S5_5', 'title') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.plot, { s: 40, yaw: -0.3, fx: 14, fy: 12, fz: 7, ty: 560 })), HOLD(B.s2, Object.assign({}, K.plot, { s: 35, yaw: -0.2, fx: 14, fy: 14, fz: 9, ty: 560 })),
    HOLD(B.s3 + 0.3, Object.assign({}, K.plot, { s: 60, yaw: -0.15, fx: 15, fy: 9, fz: 6.4, tx: 1220, ty: 560, pitch: 1.14 })), HOLD(B.land + 0.4, Object.assign({}, K.plot, { s: 62, yaw: -0.28, fx: 15, fy: 9, fz: 6.4, tx: 1220, ty: 560, pitch: 1.14 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.plot, { s: 62, yaw: -0.1, fx: 20, fy: 9, fz: 5, ty: 580, pitch: 1.12 })), HOLD(B.pay, Object.assign({}, K.plot, { s: 65, yaw: -0.25, fx: 20.5, fy: 9, fz: 5, ty: 580, pitch: 1.12 })),
    HOLD(B.s5 + 0.3, Object.assign({}, K.plot, { s: 68, yaw: -0.2, fx: 12, fy: 9, fz: 3.5, ty: 600, pitch: 0.92 })), HOLD(to + 0.5, Object.assign({}, K.plot, { s: 65, yaw: -0.05, fx: 12, fy: 9, fz: 3.5, ty: 600, pitch: 0.92 }))];
  const inWin = (t) => t >= from && t < to;
  const PD = [8.7, 9.5, 6.4], PE = [14.5, 9, 6.4], PL = [20.3, 9.5, 6.4];
  function update(t) {
    if (!inWin(t)) return;
    railAll(env, 1 - P(t, B.s3 - 0.4, B.s3 + 0.6), { t, st: ['teal', 'teal', 'teal', 'teal', 'teal', t > B.close + 0.3 ? 'teal' : 'red'], pulse: 0.3, teal: 0.4 });
    G.period.set(P(t, B.long - 0.4, B.long + 0.4) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.3)), 0.02, 0.98);
    const st = P(t, B.verify - 0.1, B.verify + 0.3);
    const ec = G.cards[0]; ec.paint('miniS' + Math.round(st * 8), (x, cw, ch) => G.paint.miniEC(x, cw, ch, st));
    const lay = U.easeInOut(P(t, B.s5 - 0.2, B.s5 + 0.8)), mv = U.easeInOut(P(t, B.s4 - 0.3, B.s4 + 0.5));
    const ecPos = [U.lerp(PE[0], 13, lay), U.lerp(PE[1], 9, lay), U.lerp(PE[2], 1.0, lay)];
    ec.set(P(t, B.use - 0.4, B.use + 0.3) * Math.max(1 - mv, P(t, B.s5 - 0.3, B.s5 + 0.3)) * (mv > 0.98 && lay < 0.02 ? 0 : 1), ecPos, { w: 4.8, h: 4.8, rotY: U.lerp(0.18, 0.2, lay), tilt: U.lerp(-0.08, -1.45, lay), color: '#E5DCCD' });
    const out = 1 - P(t, B.s4 - 0.3, B.s4 + 0.3);
    const dc = G.cards[1]; dc.paint('deed', G.paint.deed); dc.set(P(t, B.deeds - 0.4, B.deeds + 0.3) * out, PD, { w: 4.6, h: 4.6, rotY: 0.3, tilt: -0.08, color: '#E5DCCD' });
    const lc = G.cards[2]; lc.paint('land', G.paint.land); lc.set(P(t, B.land - 0.4, B.land + 0.3) * out, PL, { w: 4.6, h: 4.6, rotY: 0.05, tilt: -0.08, color: '#E5DCCD' });
    const op = P(t, B.close - 0.1, B.close + 0.5);
    G.padlock.set(P(t, B.explain - 0.4, B.explain + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.2)), [17.6, 7.5, 2.6], op, op, 2.0);
    const pc = G.cards[3]; const po = P(t, B.pay - 0.3, B.pay + 0.2); pc.paint('pay' + (po > 0.5 ? 1 : 0), (x, cw, ch) => G.paint.pay(x, cw, ch, po));
    pc.set(P(t, B.s4 - 0.1, B.s4 + 0.5) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.2)), [22.5, 10, 5.6], { w: 4.2, h: 4.2, rotY: 0.1, tilt: -0.08, color: po > 0.5 ? '#2F7F6E' : '#6B4A34' });
    const sp = P(t, B.adv - 0.2, B.verify + 0.5); const c = ec.at(0.62, 0.68, 0.1);
    G.stamp.set(P(t, B.adv - 0.4, B.adv) * (1 - P(t, B.title + 0.2, B.title + 0.7)), [c[0], c[1], c[2] + 0.1], sp);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Next steps', from + 0.4);
    note(env, P(t, B.use - 0.4, B.use) * (1 - P(t, B.s2 - 0.3, B.s2)), 'USE THE EC AS', [['one part of the check', BRAND.orange, P(t, B.part - 0.4, B.part)]]);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'GET IT', [['for a long enough period', INK, P(t, B.long - 0.4, B.long)], ['under the right property no.', BRAND.orange, P(t, B.right - 0.4, B.right)]]);
    note(env, P(t, B.compare - 0.4, B.compare) * (1 - P(t, B.s4 - 0.3, B.s4)), 'COMPARE IT WITH', [['the sale deeds', INK, P(t, B.deeds - 0.4, B.deeds)], ['and the land record', '#7FE0D6', P(t, B.land - 0.4, B.land)]], { kc: TEAL });
    // teal links between matching entries on the three cards
    const la = P(t, B.land + 0.2, B.land + 0.6) * (1 - P(t, B.s4 - 0.4, B.s4)); if (la > 0.01) { ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = '#5FD3C8'; ctx.lineWidth = 5; ctx.setLineDash([12, 10]);
      [0.36, 0.55].forEach((v) => { const a = env.scr(...G.cards[1].at(0.85, v)), b = env.scr(...G.cards[0].at(0.15, v)), c = env.scr(...G.cards[0].at(0.85, v)), d = env.scr(...G.cards[2].at(0.15, v));
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }); ctx.restore(); }
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ASK THE SELLER', [['to explain every open entry', INK, P(t, B.explain - 0.4, B.explain)], ['close any loan before you pay', '#7FE0D6', P(t, B.close - 0.4, B.close)]], { kc: TEAL, sub: '[confirm with an advocate]' });
    chip(env, 'loan closed', [17.6, 7.5, 8.2], P(t, B.close + 0.3, B.close + 0.6) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 10, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'THEN', [['have your advocate', '#7FE0D6', P(t, B.adv - 0.4, B.adv)], ['verify the full title', INK, P(t, B.verify - 0.4, B.verify)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['part', 'period', 'property', 'deeds', 'land', 'open', 'loan', 'advocate', 'title'] };
};
