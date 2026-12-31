// Y13 chapter 3 — Skills (S3_1–S3_5). Step 3 lights. Two road strips draw across the plot (a small locality map); four skill chips stack on the left
// card as they are said: know your area · basic documents (→ an advocate) · loans + records, no legal advice · clear, on-time communication · fair negotiation.
import { tick, SOFT, GREY, TEAL, W } from './_ui.js';
import { stepStrip, stepTag } from './_steps.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, A, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { simple: w('S3_1', 'simple'), master: w('S3_1', 'master'), s2: tl.start('S3_2'), area: w('S3_2', 'area'), roads: w('S3_2', 'roads'), schools: w('S3_2', 'schools'),
    s3: tl.start('S3_3'), docs: w('S3_3', 'documents'), adv: w('S3_3', 'advocate'), s4: tl.start('S3_4'), loans: w('S3_4', 'loans'), legal: w('S3_4', 'legal'), s5: tl.start('S3_5'), comm: w('S3_5', 'communicate'), neg: w('S3_5', 'negotiate') };
  const C = A.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.steps, { s: 24 })), HOLD(B.s2 - 0.2, Object.assign({}, C.steps, { s: 25 })), HOLD(B.s2 + 1.1, Object.assign({}, C.wide, { tx: 1150 })), HOLD(to + 0.6, Object.assign({}, C.wide, { tx: 1150, yaw: -0.48, s: 16 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; A.steps.set(1, 2, P(t, from + 0.4, from + 1.0)); A.locality.roads(P(t, B.roads - 0.6, B.schools + 0.6)); A.locality.set(P(t, B.area - 0.3, B.area + 0.4) * (1 - P(t, B.s3, B.s3 + 0.6))); }
  const ROWS = [['Know your area', 'localities · roads · schools · what\u2019s coming', () => B.area], ['Basic documents', 'and when to send them to an advocate', () => B.docs], ['Loans + property records', 'explain the steps \u2014 no legal advice', () => B.loans], ['Clear, on-time communication', '', () => B.comm], ['Fair negotiation', 'both sides treated well', () => B.neg]];
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Skills', from + 0.4); stepStrip(env, t, 2, P(t, from + 0.4, from + 0.9) * f); stepTag(env, t, 2, from + 0.6, 1 - P(t, B.s2 - 0.5, B.s2));
    const a0 = P(t, B.simple - 0.3, B.simple + 0.1) * (1 - P(t, B.area - 0.6, B.area - 0.2)) * f;
    if (a0 > 0.01) { env.card(70, 300, 560, 170, a0); O.text('THE SKILLS THAT MATTER', 110, 345, 22, SOFT, 800, 'left', a0, 'Inter', 5); O.text('simple to name, hard to master', 110, 408, 40, INK, 700, 'left', a0 * P(t, B.master - 0.6, B.master - 0.2), 'Cormorant'); }
    const a = P(t, B.area - 0.5, B.area - 0.1) * f; if (a <= 0.01) return;
    const nRows = ROWS.filter(([, , tt]) => t > tt() - 0.3).length; env.card(70, 290, 660, 90 + 88 * Math.max(1, nRows), a); O.text('SKILLS', 110, 332, 22, SOFT, 800, 'left', a, 'Inter', 5);
    ROWS.forEach(([t1, t2, tt], i) => { const t0 = tt(); const k = P(t, t0 - 0.2, t0 + 0.25) * a; if (k <= 0) return; const y = 390 + i * 88; const cur = i === ROWS.length - 1 || t < ROWS[i + 1][2]();
      tick(ctx, 116, y - 6, P(t, t0, t0 + 0.35) * a, cur ? BRAND.orange : TEAL); O.text(t1, 170, y, 38, cur ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); if (t2) O.text(t2, 172, y + 34, 22, '#E9DED3', 600, 'left', k, 'Inter'); });
    const la = P(t, B.legal - 0.2, B.legal + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)) * f; if (la > 0) O.tag('no legal advice', 560, 566, 22, '#fff', '#7D7770', la, U.backOut(la));
  }
  return { from, to, keys, update, draw, words: ['area', 'documents', 'loans', 'communicate', 'negotiate'] };
};
