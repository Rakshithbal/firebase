// Y13 part 0 — OPENING (0 – ~22.7 s). Houses and the desk rise; L2: three chips on their words (registration · real skills · a name people trust);
// L3: "not get-rich-quick" grey chip, "a steady business" orange; L4: five stepping stones pop in across the front and the title lands.
import { W } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, A, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tOffice = w('L1', 'office'), CH = [['the right registration', w('L2', 'registration')], ['real skills', w('L2', 'skills')], ['a name people trust', w('L2', 'trust')]];
  const tRich = w('L3', 'getrichquick'), tSteady = w('L3', 'steady'), tPath = w('L4', 'path'), TITLE = w('L4', 'step') - 0.2;
  const C = A.cams;
  const keys = [HOLD(0, Object.assign({}, C.desk, { s: 34, tx: 1150 })), HOLD(L2 - 0.3, Object.assign({}, C.desk, { s: 36, yaw: -0.4, tx: 1150 })), HOLD(L2 + 1.0, C.wide), HOLD(L4 - 0.2, Object.assign({}, C.wide, { s: 16.5 })), HOLD(L4 + 1.0, Object.assign({}, C.wide, { pitch: 1.0, ty: 470 })), HOLD(to + 0.4, Object.assign({}, C.wide, { pitch: 1.0, ty: 470, yaw: -0.5 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    A.desk.set(P(t, 0.2, 1.0)); A.houses.A.set(P(t, L2 - 0.4, L2 + 0.6)); A.houses.B.set(P(t, L2 - 0.1, L2 + 0.9)); A.steps.set(P(t, tPath - 0.6, tPath + 1.2));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const oa = P(t, tOffice - 0.2, tOffice + 0.2) * (1 - P(t, L2 - 0.2, L2 + 0.1)); if (oa > 0) { const p = env.scr(15, 15, 7.5); O.tag('no big office needed', p[0], p[1], 28, '#fff', '#A8532C', oa, U.backOut(oa)); }
    const ca = P(t, CH[0][1] - 0.5, CH[0][1] - 0.1) * (1 - P(t, L3 - 0.2, L3 + 0.2));
    if (ca > 0) { env.card(70, 280, 560, 290, ca); O.text('YOU DO NEED', 110, 326, 22, '#FFB37E', 800, 'left', ca, 'Inter', 5);
      CH.forEach(([s, t0], i) => O.text(s, 110, 392 + i * 58, 44, i === 0 ? BRAND.orange : INK, 700, 'left', P(t, t0 - 0.15, t0 + 0.25) * ca, 'Cormorant')); }
    const ra = P(t, tRich - 0.2, tRich + 0.2) * (1 - P(t, L4 - 0.2, L4 + 0.1));
    if (ra > 0) { env.card(70, 280, 560, 190, ra); O.tag('not get-rich-quick', 250, 340, 26, '#fff', '#7D7770', ra, 1); O.text('it can become a steady business', 110, 410, 40, BRAND.orange, 700, 'left', ra * P(t, tSteady - 0.3, tSteady + 0.2), 'Cormorant'); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Becoming a real estate agent', 960, 765, 74, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('DEALER DESK \u00B7 THE PATH, STEP BY STEP', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['office', 'registration', 'skills', 'trust', 'steady'] };
}
