// Y12 chapter 2 — Clear pricing (S2_1–S2_6). The SAMPLE price board (blank prices "₹ —") framed right; it flashes on "update".
// S2_3: unit chips (per bag · per piece · per kilo). S2_4–S2_5: a quote card on the left; included chips click in (loading · transport · unloading · taxes),
// "written down", "may change? say so upfront". S2_6: a red "surprise at billing" stamp on a till card → "they don't come back". No prices.
import { tick, cross, pill, TEAL, SOFT, GREY, RED, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { conf: w('S2_1', 'confusing'), walk: w('S2_1', 'walk'), board: w('S2_2', 'board'), upd: w('S2_2', 'update'), s3: tl.start('S2_3'), bag: w('S2_3', 'bag'), piece: w('S2_3', 'piece'), kilo: w('S2_3', 'kilo'),
    s4: tl.start('S2_4'), incl: w('S2_4', "what's"), load: w('S2_4', 'loading'), trans: w('S2_4', 'transport'), unl: w('S2_4', 'unloading'), tax: w('S2_4', 'taxes'),
    s5: tl.start('S2_5'), write: w('S2_5', 'write'), change: w('S2_5', 'change'), up: w('S2_5', 'upfront'), s6: tl.start('S2_6'), surp: w('S2_6', 'surprise'), back: w('S2_6', 'back') };
  const C = S.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.board, { s: 60 })), HOLD(B.s4 - 0.4, Object.assign({}, C.board, { s: 64, yaw: -0.4 })), HOLD(B.s4 + 0.9, Object.assign({}, C.board, { s: 58, tx: 1360 })), HOLD(to + 0.6, Object.assign({}, C.board, { s: 60, tx: 1360, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; S.board.set(1, P(t, B.upd, B.upd + 0.6)); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Clear pricing', from + 0.4);
    const a1 = P(t, B.conf - 0.3, B.conf + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (a1 > 0.01) {
      env.card(70, 300, 680, 300, a1);
      O.text('CONFUSING PRICES MAKE BUYERS WALK', 110, 345, 20, SOFT, 800, 'left', a1, 'Inter', 4);
      O.text('Keep a price board', 112, 405, 44, INK, 700, 'left', a1 * P(t, B.board - 0.3, B.board + 0.2), 'Cormorant');
      O.text('update it when rates change', 112, 455, 36, BRAND.orange, 700, 'left', a1 * P(t, B.upd - 0.3, B.upd + 0.2), 'Cormorant');
      O.text('Quote per unit:', 112, 525, 36, INK, 700, 'left', a1 * P(t, B.bag - 0.6, B.bag - 0.2), 'Cormorant');
      [['per bag', B.bag, 400], ['per piece', B.piece, 530], ['per kilo', B.kilo, 660]].forEach(([s, t0, x]) => { const k = P(t, t0 - 0.1, t0 + 0.25) * a1; O.tag(s, x, 527, 22, '#fff', '#A8532C', k, U.backOut(k)); });
      if (t > B.upd) { const p = env.scr(...S.board.top); env.ring(p, t, B.upd, BRAND.orange, 14, 150); }
    }
    const a2 = P(t, B.incl - 0.4, B.incl) * f;
    if (a2 > 0.01) {
      const sur = P(t, B.surp - 0.2, B.surp + 0.2);
      env.card(70, 300, 660, 420, a2);
      O.text('QUOTE \u00B7 SAMPLE', 110, 345, 22, SOFT, 800, 'left', a2, 'Inter', 5);
      O.text('Say what\u2019s included', 112, 400, 42, INK, 700, 'left', a2, 'Cormorant');
      [['loading', B.load], ['transport', B.trans], ['unloading', B.unl], ['taxes', B.tax]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * a2; if (k <= 0) return; const y = 460 + i * 44;
        tick(ctx, 118, y - 6, P(t, t0, t0 + 0.3) * a2, TEAL, 0.8); O.text(s, 160, y, 32, '#E9DED3', 700, 'left', k, 'Cormorant'); O.text('\u20B9 \u2014', 640, y, 28, '#FFB37E', 700, 'right', k, 'Inter'); });
      O.text('\u2713 Written down', 112, 654, 30, '#9FE3D6', 700, 'left', a2 * P(t, B.write - 0.3, B.write + 0.2), 'Cormorant');
      O.text('\u2713 May change? Said upfront', 330, 654, 30, '#9FE3D6', 700, 'left', a2 * P(t, B.up - 0.5, B.up), 'Cormorant');
      if (sur > 0) { ctx.save(); ctx.globalAlpha *= sur * a2; ctx.translate(500, 570); ctx.rotate(-0.12); ctx.scale(U.backOut(sur), U.backOut(sur)); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-150, -36, 300, 72, 12); ctx.stroke();
        O.text('SURPRISE EXTRA?', 0, 2, 30, RED, 800, 'center', 1, 'Inter', 2); ctx.restore(); }
      const ba = P(t, B.back - 0.4, B.back) * a2; if (ba > 0) { cross(ctx, 128, 760, ba); env.card(90, 730, 640, 64, ba * 0.9); cross(ctx, 128, 762, ba); O.text('a surprise at billing: they don\u2019t come back', 166, 762, 30, '#FFD2CA', 700, 'left', ba, 'Cormorant'); }
    }
  }
  return { from, to, keys, update, draw, words: ['confusing', 'board', 'unit', 'included', 'surprise'] };
};
