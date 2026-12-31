// Y44 chapter 2 — Applying online (S2_1–S2_4). A generic "official state portal" screen board (no logo, no URL) rises and glows; S2_2 its four blank
// fields fill in teal (district · sub-registrar office · survey / property no. · village / ward); S2_3 the camera pulls back: the period slider on the
// screen and the orange period sleeve on the rail stretch together, the pay button turns teal (PAID tick) and a mini SAMPLE EC card drops out of the
// screen; S2_4 a teal dotted line runs to the sub-registrar counter block, "older records" chip on its ledgers.
// [VERIFY: online applications via the Department of Stamps and Registration; details needed; older records; fee and delivery — advocate / SRO]
import { W, chip, note, railAll, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { dept: w('S2_1', 'department'), portal: w('S2_1', 'portal'), s2: tl.start('S2_2'), details: w('S2_2', 'details'), dist: w('S2_2', 'district'), sro: w('S2_2', 'subregistrar'),
    survey: w('S2_2', 'survey'), village: w('S2_2', 'village'), s3: tl.start('S2_3'), period: w('S2_3', 'period'), pay: w('S2_3', 'pay'), fee: w('S2_3', 'fee'), down: w('S2_3', 'download'),
    collect: w('S2_3', 'collect'), s4: tl.start('S2_4'), older: w('S2_4', 'older'), online: w('S2_4', 'online'), long: w('S2_4', 'long'), apply: w('S2_4', 'apply'), office: w('S2_4', 'office') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.portal, { s: 60, yaw: -0.35 })), HOLD(B.portal, Object.assign({}, K.portal, { s: 68, yaw: -0.15 })),
    HOLD(B.s2 + 0.4, Object.assign({}, K.portal, { s: 83, yaw: -0.05, tx: 1220 })), HOLD(B.village + 0.3, Object.assign({}, K.portal, { s: 86, yaw: -0.2, tx: 1220 })),
    HOLD(B.s3 + 0.3, Object.assign({}, K.rail, { s: 35, yaw: -0.3, fx: 13, fy: 17, fz: 9, ty: 560, pitch: 1.04 })), HOLD(B.collect, Object.assign({}, K.rail, { s: 38, yaw: -0.15, fx: 13, fy: 16, fz: 8, ty: 580, pitch: 1.06 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.office, { s: 46, yaw: -0.3, fx: 18.5, fy: 12, fz: 5.5, tx: 1240 })), HOLD(to + 0.5, Object.assign({}, K.office, { s: 54, yaw: -0.45, fx: 20.5, fy: 12, fz: 5, tx: 1240 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    railAll(env, P(t, B.s3 - 0.6, B.s3 + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.6)), { t });
    G.portal.set(P(t, from + 0.3, B.dept + 0.3));
    const fT = [B.dist, B.sro, B.survey, B.village]; const n = fT.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.5), 0);
    const hl = t < B.s3 ? fT.reduce((a, t0, i) => (t >= t0 - 0.1 ? i : a), -1) : -1;
    const per = P(t, B.period - 0.3, B.period + 0.9), paid = P(t, B.pay, B.fee + 0.5);
    G.portal.redraw('p' + Math.round(n * 8) + '_' + hl + '_' + Math.round(per * 10) + '_' + Math.round(paid * 8), n, hl, paid, per);
    G.period.set(per, 0.05, U.lerp(0.06, 0.97, U.easeOut(per)));
    const mc = G.cards[0]; mc.paint('mini0', (x, cw, ch) => G.paint.miniEC(x, cw, ch, 0)); const d = U.easeOut(P(t, B.down - 0.1, B.down + 0.9));
    const fp = G.portal.at(0.5, 0.45, 0.3);
    mc.set(P(t, B.down - 0.2, B.down + 0.2) * (1 - P(t, B.s4 + 0.6, B.s4 + 1.1)), [U.lerp(fp[0], fp[0] + 3.2, d), U.lerp(fp[1], fp[1] - 4.8, d), U.lerp(fp[2], 3.4, d)], { w: 3.4, h: 3.4, rotY: 0.25, tilt: U.lerp(0, -0.25, d), scale: U.lerp(0.5, 1, d), color: '#E5DCCD' });
    G.office.set(P(t, B.older - 0.5, B.older + 0.3)); G.link.set(P(t, B.long - 0.3, B.apply + 0.3), 1);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Applying online', from + 0.4);
    note(env, P(t, B.dept - 0.4, B.dept) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THE STATE\u2019S DEPARTMENT OF', [['Stamps and Registration', INK], ['official portal', BRAND.orange, P(t, B.portal - 0.4, B.portal)]], { sub: '[confirm the official source]' });
    note(env, P(t, B.details - 0.4, B.details) * (1 - P(t, B.s3 - 0.3, B.s3)), 'YOU\u2019LL USUALLY NEED', [['the property details', '#7FE0D6']], { kc: TEAL, sub: '[confirm with the sub-registrar office]' });
    chip(env, 'period to search', G.rail.at(0.3, 1.2), P(t, B.period, B.period + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 24);
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THEN', [['choose the period', INK, P(t, B.period - 0.4, B.period)], ['pay the fee online', INK, P(t, B.pay - 0.4, B.pay)], ['download or collect', BRAND.orange, P(t, B.down - 0.4, B.down)]]);
    chip(env, 'paid', G.portal.button(), P(t, B.fee, B.fee + 0.3) * (1 - P(t, B.down, B.down + 0.3)), TEAL, 40, 22);
    chip(env, 'older records', G.office.ledgers(), P(t, B.older - 0.2, B.older + 0.2) * f, BRAND.orange, 20, 26);
    note(env, P(t, B.older - 0.4, B.older) * f, 'OLDER RECORDS', [['may not all be online', INK], ['for a long period, apply', INK, P(t, B.long - 0.4, B.long)], ['at the sub-registrar office', BRAND.orange, P(t, B.apply - 0.4, B.apply)]], { sub: '[confirm with the sub-registrar office]' });
  }
  return { from, to, keys, update, draw, words: ['department', 'portal', 'district', 'subregistrar', 'survey', 'village', 'period', 'fee', 'older'] };
};
