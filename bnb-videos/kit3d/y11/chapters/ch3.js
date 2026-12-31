// Y11 chapter 3 — Tax and TDS (S3_1–S3_6). House framed right, the bank-record folders beside it; three dark-glass cards land one by one in the
// left column — "TDS when buying" · "Tax on rent" · "Tax when selling" — with no numbers on any card; S3_3 adds "process can differ: resident or NRI seller";
// a teal "ask a CA" pill closes the row on S3_6. Each card says "may apply". [confirm with a CA].
import { pill, TEAL, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, N, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s2: tl.start('S3_2'), tds: w('S3_2', 'tds'), deduct: w('S3_2', 'deduct'), s3: tl.start('S3_3'), res: w('S3_3', 'resident'), nri: w('S3_3', 'nri'), guess: w('S3_3', 'guess'),
    s4: tl.start('S3_4'), rent: w('S3_4', 'rent'), s5: tl.start('S3_5'), gains: w('S3_5', 'capital'), s6: tl.start('S3_6'), ca: w('S3_6', 'ca') };
  const H = Object.assign({}, N.cams.house, { s: 24, tx: 1260, ty: 590 });
  const keys = [HOLD(from + 1.0, H), HOLD(B.s4, Object.assign({}, H, { s: 26, yaw: -0.44 })), HOLD(to + 0.6, Object.assign({}, H, { s: 28, yaw: -0.38 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; N.records.set(1); N.globe.set(1 - P(t, from, from + 0.8) + P(t, to - 0.8, to), t * 0.04); }
  const ROWS = [['TDS when buying', 'the buyer may have to deduct and deposit it', () => B.tds], ['Tax on rent', 'rent may be taxable in India', () => B.rent], ['Tax when selling', 'capital gains tax may apply', () => B.gains]];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Tax and TDS', from + 0.4);
    ROWS.forEach(([title, sub, tt], i) => { const t0 = tt(); const a = P(t, t0 - 0.3, t0 + 0.1) * f; if (a <= 0.01) return; const y = 300 + i * 150, e = U.easeOut(a);
      ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, y, 660, 128, a);
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = i === 0 ? BRAND.orange : '#A8532C'; ctx.beginPath(); ctx.arc(122, y + 64, 26, 0, 7); ctx.fill(); ctx.restore();
      O.text(String(i + 1), 122, y + 66, 30, '#fff', 800, 'center', a, 'Inter');
      O.text(title, 170, y + 48, 46, INK, 700, 'left', a, 'Cormorant'); O.text(sub, 172, y + 96, 26, '#E9DED3', 600, 'left', a, 'Inter');
      ctx.restore(); });
    // resident vs NRI seller (under card 1 while S3_3 plays)
    const r = P(t, B.res - 0.3, B.res + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (r > 0.01) { O.tag('process can differ', 300, 470, 24, '#fff', '#7D7770', r, U.backOut(r)); O.tag('resident seller?', 560, 470, 24, '#fff', '#A8532C', P(t, B.res, B.res + 0.3) * r, 1); O.tag('NRI seller?', 300, 530, 24, '#fff', '#A8532C', P(t, B.nri, B.nri + 0.3) * r, 1);
      O.tag("don't guess", 540, 530, 24, '#fff', BRAND.orange, P(t, B.guess - 0.1, B.guess + 0.2) * r, U.backOut(P(t, B.guess - 0.1, B.guess + 0.2))); }
    pill(env, '\u2713  Ask a CA to explain all three', 400, 790, P(t, B.ca - 0.5, B.ca - 0.1) * f, TEAL, 38);
    if (t > B.ca - 0.1) env.ring([400, 790], t, B.ca - 0.1, TEAL, 18, 220);
    O.text('[confirm with a CA]', 400, 850, 20, '#A79C92', 700, 'center', P(t, B.ca, B.ca + 0.4) * f, 'Inter', 1);
    // small no-numbers note on the house
    const k = P(t, B.tds + 0.4, B.tds + 0.8) * (1 - P(t, B.s4 - 0.3, B.s4)) * f; if (k > 0) { const p = env.scr(15, 22, 12.5); O.tag('buyer\u2019s duty', p[0], p[1], 26, '#fff', BRAND.orange, k, U.backOut(k)); }
  }
  return { from, to, keys, update, draw, words: ['tds', 'guess', 'rent', 'capital', 'ca'] };
};
