// Y12 chapter 3 — Billing (S3_1–S3_4). The counter framed right; a large SAMPLE bill card on the left prints line by line: columns item · qty · rate ·
// total (all values "—"), an orange outline on "tax shown separately"; S3_3 chips (tracks the budget · protects you in a dispute);
// S3_4 a file box of copies and a teal "ask your CA" pill. [VERIFY: bill contents and records — CA] → on screen "[confirm with a CA]".
import { pill, TEAL, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { proper: w('S3_1', 'proper'), small: w('S3_1', 'small'), item: w('S3_2', 'item'), qty: w('S3_2', 'quantity'), rate: w('S3_2', 'rate'), total: w('S3_2', 'total'), tax: w('S3_2', 'tax'),
    s3: tl.start('S3_3'), budget: w('S3_3', 'budget'), dispute: w('S3_3', 'dispute'), s4: tl.start('S3_4'), copies: w('S3_4', 'copies'), ca: w('S3_4', 'ca') };
  const C = S.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.shop, { s: 34, tx: 1380, fx: 7, fy: 25 })), HOLD(to + 0.6, Object.assign({}, C.shop, { s: 37, tx: 1380, fx: 7, fy: 25, yaw: -0.34 }))];
  const inWin = (t) => t >= from && t < to;
  function update() {}
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Billing', from + 0.4);
    const a = P(t, B.proper - 0.4, B.proper) * f; if (a <= 0.01) return;
    // the bill: paper card
    const x = 90, y = 300, wd = 720, ht = 470, e = U.easeOut(a);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(-30 * (1 - e), 0);
    ctx.fillStyle = '#FBF6EE'; ctx.shadowColor = 'rgba(40,15,5,0.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(x, y, wd, ht, 18); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#5A2A12'; ctx.beginPath(); ctx.roundRect(x, y, wd, 70, [18, 18, 0, 0]); ctx.fill();
    O.text('BILL \u00B7 SAMPLE', x + 30, y + 36, 30, '#fff', 800, 'left', 1, 'Inter', 3); O.text('every sale, even small ones', x + wd - 30, y + 37, 22, '#FFD9B8', 700, 'right', P(t, B.small - 0.3, B.small + 0.2), 'Inter');
    const cols = [['Item', 30, B.item], ['Qty', 330, B.qty], ['Rate', 460, B.rate], ['Total', 600, B.total]];
    cols.forEach(([s, cx, t0]) => O.text(s, x + cx, y + 110, 26, '#3A2A20', 800, 'left', P(t, t0 - 0.2, t0 + 0.2), 'Inter', 1));
    ctx.strokeStyle = '#D9CDBE'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 24, y + 132); ctx.lineTo(x + wd - 24, y + 132); ctx.stroke();
    ['Cement', 'Steel', 'Sand'].forEach((s, i) => { const ry = y + 170 + i * 46; const k = P(t, B.item + i * 0.35, B.item + i * 0.35 + 0.3); O.text(s, x + 30, ry, 28, '#3A2A20', 600, 'left', k, 'Inter');
      cols.slice(1).forEach(([, cx, t0]) => O.text('\u2014', x + cx + 8, ry, 28, '#9C8C7C', 700, 'left', k * P(t, t0 - 0.1, t0 + 0.2), 'Inter')); });
    const tk = P(t, B.tax - 0.2, B.tax + 0.2); const ty = y + 330;
    O.text('Tax (shown separately)', x + 30, ty, 28, '#3A2A20', 700, 'left', tk, 'Inter'); O.text('\u2014', x + 608, ty, 28, '#9C8C7C', 700, 'left', tk, 'Inter');
    if (tk > 0) { ctx.save(); ctx.globalAlpha *= tk; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x + 16, ty - 28, wd - 32, 56, 12); ctx.stroke(); ctx.restore(); }
    O.text('Total', x + 30, y + 410, 32, '#3A2A20', 800, 'left', P(t, B.total - 0.1, B.total + 0.3), 'Inter'); O.text('\u20B9 \u2014', x + 600, y + 410, 32, '#5A2A12', 800, 'left', P(t, B.total - 0.1, B.total + 0.3), 'Inter');
    O.text('where it applies \u00B7 [confirm with a CA]', x + 30, y + 365, 18, '#9C8C7C', 700, 'left', tk, 'Inter', 1);
    ctx.restore();
    // why
    [['tracks their budget', B.budget, 1060], ['protects you in a dispute', B.dispute, 1060]].forEach(([s, t0, xx], i) => { const k = P(t, t0 - 0.1, t0 + 0.25) * (1 - P(t, B.s4 - 0.3, B.s4)) * f; O.tag(s, 1000, 250 + i * 64, 28, '#fff', i ? '#A8532C' : BRAND.orange, k, U.backOut(k)); });
    // copies + CA
    const ca = P(t, B.copies - 0.3, B.copies + 0.1) * f;
    if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; const bx = 880, by = 560; ctx.fillStyle = '#6B4A34'; ctx.beginPath(); ctx.roundRect(bx, by, 220, 150, 14); ctx.fill();
      for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#F3ECE1' : '#E8DFD2'; ctx.fillRect(bx + 18 + i * 6, by - 40 + i * 4, 170, 60); }
      ctx.fillStyle = '#6B4A34'; ctx.fillRect(bx, by, 220, 26); O.text('COPIES', bx + 110, by + 90, 26, '#FFE3CC', 800, 'center', 1, 'Inter', 4); ctx.restore(); }
    pill(env, '\u2713  Ask your CA what bills must show', 960, 860, P(t, B.ca - 0.4, B.ca) * f, TEAL, 36);
  }
  return { from, to, keys, update, draw, words: ['proper', 'tax', 'budget', 'dispute', 'ca'] };
};
