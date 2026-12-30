// Y11 chapter 5 — Red flags (S5_1–S5_6). The plot from above; four red speech-bubble cards pop up around the house, one per line, and each fades to
// grey when the next one comes. S5_4 ("big advance") brings the padlock up in front of the house ("advance: on hold"); S5_6: a teal "advocate check:
// title + approvals" pill lands, then the padlock opens. Red = the mistakes; teal = the fix. [confirm with an advocate].
import { pill, TEAL, SOFT, GREY, RED, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, K, N, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const L = ['S5_2', 'S5_3', 'S5_4', 'S5_5'].map((id) => tl.start(id));
  const B = { s6: tl.start('S5_6'), pause: w('S5_6', 'pause'), adv: w('S5_6', 'advocate'), first: w('S5_6', 'first') };
  const BUB = [['Part of the price in cash?', [560, 330]], ['"Papers can be sorted after you pay"', [1380, 330]], ['Pay a big advance now', [500, 640]], ['Wider powers on the POA?', [1420, 640]]];   // fixed screen spots around the house
  const V = Object.assign({}, N.cams.plot, { s: 16.5, pitch: 0.98, yaw: -0.55, fy: 20, tx: 960, ty: 600 });
  const keys = [HOLD(from + 1.0, V), HOLD(B.s6 - 0.3, Object.assign({}, V, { s: 17.5, yaw: -0.5 })), HOLD(B.s6 + 1.0, Object.assign({}, V, { s: 22, fy: 14, fz: 3, ty: 560 })), HOLD(to + 0.6, Object.assign({}, V, { s: 23, fy: 14, fz: 3, ty: 560, yaw: -0.46 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    K.lock.set(P(t, L[2] + 0.4, L[2] + 0.9)); K.lock.open(P(t, B.first - 0.2, B.first + 0.5));
  }
  function bubble(s, p, a, grey, t0, t) { if (a <= 0.01) return; const sc = U.backOut(P(t, t0, t0 + 0.35)); ctx.save(); ctx.globalAlpha *= a; ctx.translate(p[0], p[1]); ctx.scale(sc, sc);
    ctx.font = '700 36px "Cormorant"'; const wd = ctx.measureText(s).width + 56, ht = 70; const col = grey > 0.5 ? 'rgba(110,100,92,0.92)' : 'rgba(217,58,43,0.95)';
    ctx.fillStyle = col; ctx.shadowColor = 'rgba(40,15,5,0.35)'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.roundRect(-wd / 2, -ht / 2, wd, ht, 22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-14, ht / 2 - 2); ctx.lineTo(0, ht / 2 + 22); ctx.lineTo(14, ht / 2 - 2); ctx.fill(); ctx.shadowBlur = 0;
    O.text(s, 0, 2, 36, '#fff', 700, 'center', 1, 'Cormorant'); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Red flags', from + 0.4);
    const bf = (1 - P(t, B.adv - 0.3, B.adv + 0.2) * 0.6) * f;
    BUB.forEach(([s, pt], i) => { const t0 = L[i] + 0.15; const a = P(t, t0 - 0.05, t0 + 0.2) * bf; const grey = i < 3 && t > L[i + 1] ? 1 : i === 3 && t > B.s6 ? 1 : 0;
      bubble(s, pt, a * (grey ? 0.45 : 1), grey, t0, t); });
    const ka = P(t, L[2] + 0.6, L[2] + 0.9) * (1 - P(t, B.first, B.first + 0.4)) * f; if (ka > 0) { const p = env.scr(15, 8, 7); O.tag('advance: on hold', p[0], p[1], 26, '#fff', '#7D7770', ka, U.backOut(ka)); }
    const a = P(t, B.pause - 0.3, B.pause + 0.1) * f;
    if (a > 0.01) { env.card(560, 110, 800, 120, a); O.text('Any one of these: pause', 960, 172, 56, INK, 700, 'center', a, 'Cormorant'); }
    pill(env, '\u2713  Advocate check: title + approvals', 960, 860, P(t, B.adv - 0.3, B.adv + 0.1) * f, TEAL, 40);
    if (t > B.adv) env.ring([960, 860], t, B.adv, TEAL, 18, 240);
    O.text('[confirm with an advocate]', 960, 925, 20, '#5A2A12', 700, 'center', P(t, B.adv + 0.2, B.adv + 0.6) * f, 'Inter', 1);
  }
  return { from, to, keys, update, draw, words: ['cash', 'broker', 'advance', 'wider', 'pause'] };
};
