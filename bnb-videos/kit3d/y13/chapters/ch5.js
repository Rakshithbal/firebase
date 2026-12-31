// Y13 chapter 5 — Trust (S5_1–S5_4). Step 5 lights. A red "rush the deal" card with three red mistakes (hiding a problem · promising prices, approvals or
// timelines) while a hairline crack shows on house B's front wall; then teal: tell the truth · fee + terms in writing · clients' own advocate checks documents;
// a SAMPLE agreement sheet lands on the desk. [VERIFY: written agreement / fee disclosure practice — advocate]. No commission figures.
import { pill, tick, cross, TEAL, SOFT, GREY, RED, W } from './_ui.js';
import { stepStrip, stepTag } from './_steps.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, A, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { whole: w('S5_1', 'whole'), mist: w('S5_1', 'mistake'), quick: w('S5_1', 'quick'), s2: tl.start('S5_2'), hid: w('S5_2', 'hiding'), prom: w('S5_2', 'promising'), guar: w('S5_2', 'guarantee'),
    s3: tl.start('S5_3'), truth: w('S5_3', 'truth'), writing: w('S5_3', 'writing'), s4: tl.start('S5_4'), adv: w('S5_4', 'advocate'), next: w('S5_4', 'next') };
  const C = A.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.steps, { s: 24 })), HOLD(B.mist - 0.6, Object.assign({}, C.steps, { s: 25 })), HOLD(B.mist + 0.6, C.houseB), HOLD(B.s3 - 0.2, Object.assign({}, C.houseB, { s: 42 })), HOLD(B.s3 + 1.0, Object.assign({}, C.desk, { s: 38 })), HOLD(to + 0.6, Object.assign({}, C.desk, { s: 40, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; A.steps.set(1, 4, P(t, from + 0.4, from + 1.0)); A.crack.set(P(t, B.hid - 0.2, B.hid + 0.4) * (1 - P(t, B.s3, B.s3 + 0.6))); A.agreement.set(P(t, B.writing - 0.3, B.writing + 0.6)); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Trust', from + 0.4); stepStrip(env, t, 4, P(t, from + 0.4, from + 0.9) * f); stepTag(env, t, 4, from + 0.6, 1 - P(t, B.mist - 0.8, B.mist - 0.4));
    const a1 = P(t, B.quick - 0.5, B.quick - 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (a1 > 0.01) { env.card(70, 300, 720, 300, a1); O.text('A COMMON MISTAKE', 110, 345, 22, '#FF8A7A', 800, 'left', a1, 'Inter', 5);
      [['pushing for a quick deal', B.quick], ['hiding a problem with the property', B.hid], ['promising prices, approvals or timelines', B.prom]].forEach(([s, t0], i) => { const y = 408 + i * 60; cross(ctx, 128, y, P(t, t0, t0 + 0.35) * a1); O.text(s, 170, y + 2, 34, INK, 700, 'left', P(t, t0 - 0.2, t0 + 0.2) * a1, 'Cormorant'); });
      O.text('you can\u2019t guarantee', 172, 578, 28, '#FFD2CA', 700, 'left', a1 * P(t, B.guar - 0.3, B.guar + 0.2), 'Cormorant');
      const k = P(t, B.hid + 0.2, B.hid + 0.5) * a1; if (k > 0) { const p = env.scr(...A.crack.pos); O.tag('a hidden problem', p[0], p[1] - 80, 24, '#fff', RED, k, U.backOut(k)); } }
    const a2 = P(t, B.truth - 0.4, B.truth) * f;
    if (a2 > 0.01) { env.card(70, 300, 740, 300, a2); O.text('INSTEAD', 110, 345, 22, '#9FE3D6', 800, 'left', a2, 'Inter', 5);
      [['tell the truth, even when it\u2019s slower', B.truth], ['fee and terms in writing, before you start', B.writing], ['clients check documents with their own advocate', B.adv]].forEach(([s, t0], i) => { const y = 408 + i * 60; tick(ctx, 116, y - 6, P(t, t0, t0 + 0.35) * a2, TEAL); O.text(s, 170, y, 30, INK, 700, 'left', P(t, t0 - 0.2, t0 + 0.2) * a2, 'Cormorant'); });
      O.text('[confirm with an advocate]', 112, 578, 20, GREY, 700, 'left', a2 * P(t, B.adv, B.adv + 0.4), 'Inter', 1);
      const k = P(t, B.writing + 0.4, B.writing + 0.8) * a2; if (k > 0) { const p = env.scr(A.agreement.pos[0], A.agreement.pos[1], A.agreement.pos[2] + 1.4); O.tag('agreement \u00B7 SAMPLE', p[0], p[1] - 30, 22, '#fff', '#A8532C', k, U.backOut(k)); } }
    pill(env, 'One honest deal brings the next client', 960, 860, P(t, B.next - 0.5, B.next - 0.1) * f, BRAND.orange, 38);
  }
  return { from, to, keys, update, draw, words: ['trust', 'quick', 'hiding', 'truth', 'writing', 'advocate'] };
};
