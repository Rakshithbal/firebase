// Y13 chapter 4 — Finding clients (S4_1–S4_5). Step 4 lights. A ring of small client pins grows around the desk; one locality patch glows around house A
// ("one or two localities, not the whole city"); a notebook card (person · looking for · call back · SAMPLE); a referral arc runs from house A to a new pin.
import { pill, tick, SOFT, GREY, TEAL, W } from './_ui.js';
import { stepStrip, stepTag } from './_steps.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, A, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { home: w('S4_1', 'home'), friends: w('S4_1', 'friends'), s2: tl.start('S4_2'), owners: w('S4_2', 'owners'), loc: w('S4_2', 'localities'), city: w('S4_2', 'city'), s3: tl.start('S4_3'), honest: w('S4_3', 'honest'),
    s4: tl.start('S4_4'), record: w('S4_4', 'record'), call: w('S4_4', 'call'), s5: tl.start('S4_5'), steady: w('S4_5', 'steady'), rec: w('S4_5', 'recommend') };
  const C = A.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.steps, { s: 24 })), HOLD(B.home - 0.2, Object.assign({}, C.steps, { s: 25 })), HOLD(B.home + 1.1, Object.assign({}, C.wide, { tx: 1150 })), HOLD(B.s5 + 0.2, Object.assign({}, C.wide, { tx: 1150, s: 16 })), HOLD(B.s5 + 1.4, Object.assign({}, C.wide, { tx: 1100, s: 15 })), HOLD(to + 0.6, Object.assign({}, C.wide, { tx: 1100, s: 15.3, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; A.steps.set(1, 3, P(t, from + 0.4, from + 1.0)); A.clients.set(P(t, B.friends - 0.3, B.s5 + 1.5)); A.locality.set(P(t, B.loc - 0.3, B.loc + 0.3)); A.referral.set(P(t, B.rec - 0.6, B.rec + 0.9)); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Finding clients', from + 0.4); stepStrip(env, t, 3, P(t, from + 0.4, from + 0.9) * f); stepTag(env, t, 3, from + 0.6, 1 - P(t, B.home - 0.4, B.home));
    const a1 = P(t, B.home - 0.3, B.home + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (a1 > 0.01) { env.card(70, 300, 600, 300, a1); O.text('START CLOSE TO HOME', 110, 345, 22, SOFT, 800, 'left', a1, 'Inter', 5);
      O.text('tell friends, family, past colleagues', 112, 402, 34, INK, 700, 'left', a1 * P(t, B.friends - 0.3, B.friends + 0.2), 'Cormorant');
      O.text('one or two localities', 112, 460, 40, BRAND.orange, 700, 'left', a1 * P(t, B.loc - 0.3, B.loc + 0.2), 'Cormorant'); O.text('not the whole city', 112, 506, 32, '#E9DED3', 700, 'left', a1 * P(t, B.city - 0.3, B.city + 0.2), 'Cormorant');
      O.text('share honest, useful local information', 112, 558, 30, '#9FE3D6', 700, 'left', a1 * P(t, B.honest - 0.3, B.honest + 0.2), 'Cormorant');
      const k = P(t, B.loc, B.loc + 0.3) * a1; if (k > 0) { const p = env.scr(...A.locality.patch); O.tag('your locality', p[0], p[1] + 40, 24, '#fff', BRAND.orange, k, U.backOut(k)); } }
    const a2 = P(t, B.record - 0.4, B.record) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.0)) * f;
    if (a2 > 0.01) { const x = 90, y = 300; ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = '#FBF6EE'; ctx.shadowColor = 'rgba(40,15,5,0.3)'; ctx.shadowBlur = 26; ctx.beginPath(); ctx.roundRect(x, y, 600, 250, 14); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#C9A88A'; for (let i = 0; i < 6; i++) ctx.fillRect(x + 40 + i * 92, y - 10, 12, 30);
      ['person', 'looking for', 'call back'].forEach((s, i) => { O.text(s, x + 40, y + 70 + i * 58, 28, i === 2 ? BRAND.orange : '#3A2A20', 800, 'left', i === 2 ? P(t, B.call - 0.2, B.call + 0.2) : 1, 'Inter', 1); ctx.strokeStyle = '#B9AA98'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 250, y + 82 + i * 58); ctx.lineTo(x + 560, y + 82 + i * 58); ctx.stroke(); });
      O.text('SAMPLE', x + 560, y + 228, 18, 'rgba(217,58,43,0.45)', 800, 'right', 1, 'Inter', 3); ctx.restore(); }
    const a3 = P(t, B.rec - 0.4, B.rec) * f;
    if (a3 > 0.01) { env.card(70, 300, 600, 190, a3); O.text('SMALL, STEADY EFFORT ADDS UP', 110, 345, 20, SOFT, 800, 'left', a3, 'Inter', 4); O.text('ask happy clients to recommend you', 110, 408, 38, INK, 700, 'left', a3, 'Cormorant');
      const k = P(t, B.rec + 0.8, B.rec + 1.1) * a3; if (k > 0) { const p = env.scr(...A.referral.pin); O.tag('referral', p[0], p[1] - 50, 24, '#fff', BRAND.orange, k, U.backOut(k)); } }
  }
  return { from, to, keys, update, draw, words: ['home', 'localities', 'honest', 'record', 'recommend'] };
};
