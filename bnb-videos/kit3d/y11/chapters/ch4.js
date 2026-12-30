// Y11 chapter 4 — Managing from abroad (S4_1–S4_5). The SAMPLE power-of-attorney board rises front-right (framed right, card left);
// S4_2: pull out to show a small desk in India (no people) joined to the globe by a dashed line ("someone you trust"); S4_3: back on the board,
// the orange "SPECIFIC TASKS ONLY" band slams on + chips (registration · collecting documents); S4_4: "signed and attested properly where you live ·
// ask your advocate to draft it"; S4_5: a phone card with a site photo + date stamp placeholder and three chips. [confirm with an advocate].
import { pill, TEAL, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, N, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { fly: w('S4_1', 'fly'), poa: w('S4_1', 'power'), s2: tl.start('S4_2'), trust: w('S4_2', 'trust'), s3: tl.start('S4_3'), spec: w('S4_3', 'specific'), reg: w('S4_3', 'registration'), docs: w('S4_3', 'documents'),
    s4: tl.start('S4_4'), att: w('S4_4', 'attested'), live: w('S4_4', 'live'), adv: w('S4_4', 'advocate'), s5: tl.start('S4_5'), video: w('S4_5', 'video'), photos: w('S4_5', 'photos'), copies: w('S4_5', 'copies') };
  const C = N.cams;
  const POA = Object.assign({}, C.poa), WIDE = Object.assign({}, C.wide, { s: 14.5, fx: 3, fy: 16, fz: 5, tx: 1060, ty: 600 });
  const keys = [HOLD(from + 0.8, Object.assign({}, C.plot, { tx: 1100 })), HOLD(B.poa + 0.6, POA), HOLD(B.s2 + 0.2, Object.assign({}, POA, { s: 55 })), HOLD(B.s2 + 1.4, WIDE), HOLD(B.s3 - 0.1, Object.assign({}, WIDE, { s: 13.2 })),
    HOLD(B.s3 + 1.1, Object.assign({}, POA, { s: 56 })), HOLD(B.s5 - 0.4, Object.assign({}, POA, { s: 60, yaw: -0.36 })), HOLD(B.s5 + 0.9, Object.assign({}, C.house, { s: 24, tx: 1300 })), HOLD(to + 0.6, Object.assign({}, C.house, { s: 25.5, tx: 1300 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    N.poa.set(P(t, B.poa - 0.3, B.poa + 0.6), P(t, B.spec - 0.1, B.spec + 0.3));
    N.desk.set(P(t, B.s2 - 0.3, B.s2 + 0.3), P(t, B.s2, B.trust + 0.4));
  }
  function phone(t, a) { if (a <= 0.01) return; const x = 1420, y = 230, wd = 330, ht = 600, e = U.easeOut(a);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 40 * (1 - e));
    ctx.fillStyle = '#2A1C14'; ctx.shadowColor = 'rgba(40,15,5,0.45)'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(x, y, wd, ht, 46); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#F4DCC0'; ctx.beginPath(); ctx.roundRect(x + 16, y + 50, wd - 32, ht - 100, 24); ctx.fill();
    // a simple site photo: sky, ground, the house block
    const px = x + 34, py = y + 80, pw = wd - 68, ph = 250; ctx.fillStyle = '#F6D3AE'; ctx.fillRect(px, py, pw, ph); ctx.fillStyle = '#D9A274'; ctx.fillRect(px, py + ph * 0.66, pw, ph * 0.34);
    ctx.fillStyle = '#F4E6D4'; ctx.fillRect(px + 70, py + 80, 150, 100); ctx.fillStyle = '#B5714A'; ctx.fillRect(px + 62, py + 72, 166, 12); ctx.fillStyle = '#7A4A2C'; ctx.fillRect(px + 130, py + 120, 30, 60);
    ctx.fillStyle = 'rgba(42,28,20,0.75)'; ctx.fillRect(px + pw - 150, py + ph - 40, 140, 30); O.text('DD \u00B7 MM \u00B7 YYYY', px + pw - 80, py + ph - 24, 15, '#FFE3CC', 800, 'center', 1, 'Inter', 1);
    O.text('SITE PHOTO \u00B7 SAMPLE', x + wd / 2, py + ph + 36, 16, '#7A6656', 800, 'center', 1, 'Inter', 3);
    [['video calls', B.video], ['dated photos', B.photos], ['copies of documents', B.copies]].forEach(([s, t0], i) => O.tag(s, x + wd / 2, py + ph + 96 + i * 62, 24, '#fff', i === 1 ? BRAND.orange : '#A8532C', P(t, t0 - 0.1, t0 + 0.25), U.backOut(P(t, t0 - 0.1, t0 + 0.25))));
    ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Managing from abroad', from + 0.4);
    const a1 = P(t, B.poa - 0.2, B.poa + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)) * f;
    if (a1 > 0.01) { env.card(70, 300, 600, 200, a1); O.text('CAN\u2019T FLY DOWN FOR EVERY STEP?', 110, 345, 20, SOFT, 800, 'left', a1, 'Inter', 4); O.text('A power of attorney helps', 110, 408, 46, BRAND.orange, 700, 'left', a1, 'Cormorant'); O.text('SAMPLE DOCUMENT', 112, 458, 18, GREY, 800, 'left', a1, 'Inter', 4); }
    const a2 = P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.1)) * f;
    if (a2 > 0.01) { env.card(70, 300, 600, 170, a2); O.text('IT LETS SOMEONE YOU TRUST', 110, 345, 20, SOFT, 800, 'left', a2, 'Inter', 4); O.text('act for you in India', 110, 408, 46, INK, 700, 'left', a2, 'Cormorant');
      const k = P(t, B.trust, B.trust + 0.3) * a2; if (k > 0) { const p = env.scr(6, 6, 6.6); O.tag('someone you trust', p[0], p[1], 26, '#fff', '#A8532C', k, U.backOut(k)); } }
    const a3 = P(t, B.spec - 0.3, B.spec) * (1 - P(t, B.s5 - 0.4, B.s5)) * f;
    if (a3 > 0.01) {
      const l2 = P(t, B.att - 0.4, B.att);
      env.card(70, 300, 620, 220 + 210 * (l2 > 0 ? 1 : 0), a3);
      O.text('KEEP IT LIMITED', 110, 345, 22, SOFT, 800, 'left', a3, 'Inter', 5);
      O.tag('registration', 200, 410, 28, '#fff', BRAND.orange, P(t, B.reg - 0.1, B.reg + 0.25) * a3, U.backOut(P(t, B.reg - 0.1, B.reg + 0.25)));
      O.tag('collecting documents', 470, 410, 28, '#fff', '#A8532C', P(t, B.docs - 0.1, B.docs + 0.25) * a3, U.backOut(P(t, B.docs - 0.1, B.docs + 0.25)));
      O.text('to specific tasks', 112, 470, 36, INK, 700, 'left', a3, 'Cormorant');
      O.text('Signed + attested properly', 112, 545, 42, INK, 700, 'left', a3 * l2, 'Cormorant');
      O.text('where you live', 112, 595, 42, INK, 700, 'left', a3 * P(t, B.live - 0.3, B.live + 0.2), 'Cormorant');
      O.text('Ask your advocate to draft it', 112, 650, 36, '#9FE3D6', 700, 'left', a3 * P(t, B.adv - 0.4, B.adv), 'Cormorant');
      O.text('[confirm with an advocate]', 112, 700, 20, GREY, 700, 'left', a3 * P(t, B.adv, B.adv + 0.4), 'Inter', 1);
      if (t > B.spec + 0.2) { const p = env.scr(...N.poa.bandAnchor()); env.ring(p, t, B.spec + 0.2, BRAND.orange, 14, 160); }
    }
    const a4 = P(t, B.s5 - 0.2, B.s5 + 0.3) * f;
    if (a4 > 0.01) { env.card(70, 300, 600, 170, a4); O.text('MEANWHILE, ASK FOR', 110, 345, 22, SOFT, 800, 'left', a4, 'Inter', 5); O.text('proof from the site', 110, 408, 46, INK, 700, 'left', a4, 'Cormorant'); phone(t, a4); }
  }
  return { from, to, keys, update, draw, words: ['power', 'trust', 'specific', 'attested', 'photos'] };
};
