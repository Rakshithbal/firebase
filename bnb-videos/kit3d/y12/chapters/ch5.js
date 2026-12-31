// Y12 chapter 5 — Repeat customers (S5_1–S5_5). Wide: the homeowner's house rebuilds stage by stage; on each material word (steel · bricks · plumbing ·
// tiles · paint) the house grows a step and an orange order pulse runs back along the path to the shop. S5_3: a notebook card "customer · stage · next call".
// S5_4: "help with problems · thank them when it's done". S5_5: two more houses rise and join with their own paths ("families talk").
import { tick, pill, TEAL, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const M = [['steel', w('S5_2', 'steel')], ['bricks', w('S5_2', 'bricks')], ['plumbing', w('S5_2', 'plumbing')], ['tiles', w('S5_2', 'tiles')], ['paint', w('S5_2', 'paint')]];
  const B = { stages: w('S5_1', 'stages'), s3: tl.start('S5_3'), record: w('S5_3', 'record'), close: w('S5_3', 'close'), day: w('S5_3', 'day'), s4: tl.start('S5_4'), prob: w('S5_4', 'problem'), thank: w('S5_4', 'thank'), done: w('S5_4', 'done'),
    s5: tl.start('S5_5'), talk: w('S5_5', 'talk'), neigh: w('S5_5', 'neighbours'), trust: w('S5_5', 'trust') };
  const C = S.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.wide, { s: 17, fx: 18, fy: 25, tx: 1150 })), HOLD(B.s3 - 0.4, Object.assign({}, C.wide, { s: 18, fx: 18, fy: 25, tx: 1150, yaw: -0.5 })), HOLD(B.s5 + 0.2, Object.assign({}, C.wide, { s: 17.5, fx: 18, fy: 24, tx: 1150 })), HOLD(B.s5 + 1.5, Object.assign({}, C.wide, { s: 14.5, fy: 19 })), HOLD(to + 0.6, Object.assign({}, C.wide, { s: 14.8, fy: 19, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    let st = 4 * (1 - P(t, from, B.stages)) + 0.6 * P(t, B.stages - 0.3, B.stages + 0.4);                 // falls back to bare ground, then the plinth
    M.forEach(([, t0], i) => { st += (3.4 / 5) * P(t, t0 - 0.1, t0 + 0.5); }); st = Math.min(4, st + 0 * P(t, B.done - 0.3, B.done + 0.3));
    S.house.set(Math.max(0.02, st));
    M.forEach(([, t0], i) => S.orders.set(i % 4, S.paths.main, P(t, t0 + 0.1, t0 + 1.3)));
    S.houses.B.set(P(t, B.neigh - 0.4, B.neigh + 0.4)); S.houses.C.set(P(t, B.trust - 0.8, B.trust)); S.paths.B.set(P(t, B.neigh, B.neigh + 1.1)); S.paths.C.set(P(t, B.trust - 0.5, B.trust + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Repeat customers', from + 0.4);
    const a1 = P(t, B.stages - 0.3, B.stages + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)) * f;
    if (a1 > 0.01) { env.card(70, 300, 560, 380, a1); O.text('A HOUSE IS BUILT IN STAGES', 110, 345, 20, SOFT, 800, 'left', a1, 'Inter', 4);
      M.forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * a1; O.text((i + 1) + '  ' + s, 112, 405 + i * 52, 40, i === M.findIndex(([, x], j) => t >= x && (j === 4 || t < M[j + 1][1])) ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const a2 = P(t, B.record - 0.4, B.record) * (1 - P(t, B.s5 - 0.3, B.s5)) * f;
    if (a2 > 0.01) { const x = 90, y = 300; ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = '#FBF6EE'; ctx.shadowColor = 'rgba(40,15,5,0.3)'; ctx.shadowBlur = 26; ctx.beginPath(); ctx.roundRect(x, y, 600, 250, 14); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#C9A88A'; for (let i = 0; i < 6; i++) ctx.fillRect(x + 40 + i * 92, y - 10, 12, 30);
      ['customer', 'stage', 'next call'].forEach((s, i) => { O.text(s, x + 40, y + 70 + i * 58, 28, '#3A2A20', 800, 'left', 1, 'Inter', 1); ctx.strokeStyle = '#B9AA98'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 230, y + 82 + i * 58); ctx.lineTo(x + 560, y + 82 + i * 58); ctx.stroke(); });
      O.text('SAMPLE', x + 560, y + 228, 18, 'rgba(217,58,43,0.45)', 800, 'right', 1, 'Inter', 3); ctx.restore();
      O.tag('call when the next stage is close', 390, 600, 24, '#fff', BRAND.orange, a2 * P(t, B.close - 0.1, B.close + 0.25), U.backOut(P(t, B.close - 0.1, B.close + 0.25)));
      O.tag('not every day', 390, 652, 22, '#fff', '#7D7770', a2 * P(t, B.day - 0.1, B.day + 0.25), 1);
      O.tag('help with problems', 390, 712, 24, '#fff', TEAL, P(t, B.prob - 0.1, B.prob + 0.25) * a2, U.backOut(P(t, B.prob - 0.1, B.prob + 0.25)));
      O.tag('thank them when it\u2019s done', 390, 764, 24, '#fff', TEAL, P(t, B.thank - 0.1, B.thank + 0.25) * a2, U.backOut(P(t, B.thank - 0.1, B.thank + 0.25))); }
    const a3 = P(t, B.talk - 0.3, B.talk + 0.1) * f;
    if (a3 > 0.01) { env.card(70, 300, 560, 170, a3); O.text('FAMILIES TALK', 110, 345, 22, SOFT, 800, 'left', a3, 'Inter', 5); O.text('people go to the dealer they trust', 110, 405, 38, INK, 700, 'left', a3, 'Cormorant'); }
  }
  return { from, to, keys, update, draw, words: ['stages', 'record', 'close', 'thank', 'trust'] };
};
