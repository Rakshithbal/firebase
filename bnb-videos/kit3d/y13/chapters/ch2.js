// Y13 chapter 2 — Registration (S2_1–S2_4). Step 2 lights. A blank "REGISTRATION · SAMPLE · NOT A REAL FORM" board rises by the desk; generic state
// tiles (no real map) with a "check your state" chip; "rules can differ · can change"; "official website of your state authority · or an advocate";
// teal "Confirm with an advocate". [VERIFY: whether / when / how agents register — advocate / state authority]. No fees or numbers.
import { pill, tick, cross, TEAL, SOFT, GREY, W } from './_ui.js';
import { stepStrip, stepTag } from './_steps.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, A, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { many: w('S2_1', 'many'), reg: w('S2_1', 'register'), auth: w('S2_1', 'authority'), s2: tl.start('S2_2'), differ: w('S2_2', 'differ'), change: w('S2_2', 'change'),
    s3: tl.start('S2_3'), off: w('S2_3', 'official'), adv: w('S2_3', 'advocate'), s4: tl.start('S2_4'), rely: w('S2_4', 'rely'), conf: w('S2_4', 'confirm') };
  const C = A.cams;
  const keys = [HOLD(from + 0.8, Object.assign({}, C.steps, { s: 24 })), HOLD(B.many + 0.4, Object.assign({}, C.steps, { s: 25 })), HOLD(B.reg + 0.4, C.form), HOLD(to + 0.6, Object.assign({}, C.form, { s: 52, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; A.steps.set(1, 1, P(t, from + 0.4, from + 1.0)); A.form.set(P(t, B.reg - 0.6, B.reg + 0.4)); }
  function states(t, a) { if (a <= 0.01) return; const x0 = 1420, y0 = 560; ctx.save(); ctx.globalAlpha *= a; env.card(x0 - 40, y0 - 60, 420, 330, 1);
    O.text('RULES CAN DIFFER BY STATE', x0 + 170, y0 - 22, 18, SOFT, 800, 'center', 1, 'Inter', 3);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const on = r === 1 && c === 2; const k = P(t, B.differ - 0.3 + (r * 4 + c) * 0.04, B.differ + (r * 4 + c) * 0.04);
      ctx.fillStyle = on ? BRAND.orange : 'rgba(255,255,255,0.14)'; ctx.globalAlpha = a * k; ctx.beginPath(); ctx.roundRect(x0 + c * 86, y0 + r * 70, 76, 60, 10); ctx.fill(); }
    ctx.globalAlpha = a; O.tag('your state', x0 + 2 * 86 + 38, y0 + 70 + 30, 18, '#fff', 'rgba(0,0,0,0)', P(t, B.differ + 0.5, B.differ + 0.8), 1);
    O.text('and can change over time', x0 + 170, y0 + 240, 26, '#E9DED3', 700, 'center', P(t, B.change - 0.3, B.change + 0.2), 'Cormorant'); ctx.restore(); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Registration', from + 0.4); stepStrip(env, t, 1, P(t, from + 0.4, from + 0.9) * f); stepTag(env, t, 1, from + 0.6, 1 - P(t, B.reg - 0.6, B.reg - 0.2));
    const a1 = P(t, B.reg - 0.5, B.reg - 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (a1 > 0.01) { env.card(70, 300, 640, 290, a1); O.text('IN MANY STATES', 110, 345, 22, SOFT, 800, 'left', a1, 'Inter', 5);
      O.text('agents selling in registered projects', 112, 402, 36, INK, 700, 'left', a1, 'Cormorant'); O.text('are expected to register with the', 112, 448, 36, INK, 700, 'left', a1, 'Cormorant');
      O.text('state real estate regulatory authority', 112, 494, 36, BRAND.orange, 700, 'left', a1 * P(t, B.auth - 0.5, B.auth), 'Cormorant'); O.text('[confirm with an advocate]', 112, 548, 20, GREY, 700, 'left', a1, 'Inter', 1); }
    states(t, P(t, B.differ - 0.5, B.differ - 0.1) * (1 - P(t, B.s3 + 0.5, B.s3 + 0.9)) * f);
    const a2 = P(t, B.off - 0.5, B.off - 0.1) * f;
    if (a2 > 0.01) { env.card(70, 300, 640, 300, a2); O.text('BEFORE YOU WORK WITH CLIENTS', 110, 345, 20, SOFT, 800, 'left', a2, 'Inter', 4);
      tick(ctx, 116, 400, P(t, B.off, B.off + 0.35) * a2, TEAL); O.text('your state authority\u2019s official website', 170, 404, 36, INK, 700, 'left', a2, 'Cormorant');
      tick(ctx, 116, 456, P(t, B.adv, B.adv + 0.35) * a2, TEAL); O.text('or ask an advocate', 170, 460, 36, INK, 700, 'left', a2 * P(t, B.adv - 0.3, B.adv + 0.1), 'Cormorant');
      cross(ctx, 128, 516, P(t, B.rely, B.rely + 0.35) * a2); O.text('not what another agent tells you', 170, 518, 36, '#FFD2CA', 700, 'left', a2 * P(t, B.rely - 0.3, B.rely + 0.1), 'Cormorant'); }
    pill(env, '\u2713  Confirm with an advocate', 960, 860, P(t, B.conf - 0.4, B.conf) * f, TEAL, 40);
  }
  return { from, to, keys, update, draw, words: ['register', 'authority', 'differ', 'official', 'advocate'] };
};
