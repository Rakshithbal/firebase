// Y36 chapter 3 — What to check (S3_1–S3_6). Three blank SAMPLE cards line up (conversion order, sale agreement, land record); 1 their "survey no." fields
// light teal and teal dotted links join them (order → agreement → record); 2 a teal "area" cover spreads over the plot; 3 the order board's "new use" field lights teal with a tick
// ("residential"); 4 the layout-plan board on its easel lights one plot teal; S3_6 a magnifier passes over the order board ("official records, not a photocopy").
// [VERIFY: papers to cross-check and their names; how an advocate verifies an order in official records — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { copy: w('S3_1', 'copy'), pay: w('S3_1', 'pay'), four: w('S3_1', 'four'), s2: tl.start('S3_2'), survey: w('S3_2', 'survey'), matches: w('S3_2', 'matches'), agree: w('S3_2', 'agreement'), rec: w('S3_2', 'record'),
    s3: tl.start('S3_3'), area: w('S3_3', 'area'), covers: w('S3_3', 'covers'), part: w('S3_3', 'part'), s4: tl.start('S3_4'), use: w('S3_4', 'use'), resi: w('S3_4', 'residential'),
    s5: tl.start('S3_5'), layout: w('S3_5', 'layout'), approved: w('S3_5', 'approved'), check: w('S3_5', 'check'), s6: tl.start('S3_6'), adv: w('S3_6', 'advocate'), official: w('S3_6', 'official'), photo: w('S3_6', 'photocopy') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, C(K.cards, { s: 46, yaw: -0.25 })), HOLD(B.four, C(K.cards, { s: 50, yaw: -0.1 })),
    HOLD(B.s2 + 0.3, C(K.cards, { s: 56, yaw: 0.0 })), HOLD(B.rec + 0.3, C(K.cards, { s: 58, yaw: 0.06 })),
    HOLD(B.s3 + 0.4, C(K.wide, { s: 23, yaw: -0.25, pitch: 1.1, fz: 1, tx: 1100, ty: 640 })), HOLD(B.part + 0.2, C(K.wide, { s: 24, yaw: -0.4, pitch: 1.1, fz: 1, tx: 1100, ty: 640 })),
    HOLD(B.s4 + 0.3, C(K.order, { s: 54, yaw: -0.2 })), HOLD(B.resi + 0.3, C(K.order, { s: 58, yaw: -0.08 })),
    HOLD(B.s5 + 0.3, C(K.layout, { s: 54, yaw: -0.2 })), HOLD(B.check + 0.3, C(K.layout, { s: 62, yaw: -0.32 })),
    HOLD(B.s6 + 0.3, C(K.order, { s: 44, yaw: -0.2, fx: 12, fy: 15, fz: 5, tx: 1180 })), HOLD(to + 0.5, C(K.order, { s: 42, yaw: -0.4, fx: 12, fy: 15, fz: 5, tx: 1180 }))];
  const inWin = (t) => t >= from && t < to;
  const CX = [9.6, 15.4, 21.2], CY = 11, CZ = 5.2, CW = 4.9, CH = 6.2;
  function update(t) {
    if (!inWin(t)) return;
    G.field.set(1, 1); G.pegs.set(1); G.houseOutline.set(1); G.stone.set(1);
    const out = P(t, B.s3 - 0.4, B.s3 + 0.2); const sv = P(t, B.survey - 0.2, B.survey + 0.3);
    const painters = [G.paintOrderCard, G.paintAgreement, G.paintRecord];
    G.docs.forEach((d, i) => { const hl = [sv * (i === 0 ? 1 : P(t, i === 1 ? B.agree - 0.3 : B.rec - 0.3, i === 1 ? B.agree + 0.1 : B.rec + 0.1))]; d.paint('c' + i + Math.round(hl[0] * 10), (x, cw, ch) => painters[i](x, cw, ch, hl));
      d.set(P(t, from + 0.3 + i * 0.25, from + 0.9 + i * 0.25) * (1 - out), [CX[i], CY, CZ + 0.15 * Math.sin(t * 1.2 + i) + 3 * out], { w: CW, h: CH, rotY: (1 - i) * 0.12, tilt: -0.06, color: '#E5DCCD' }); });
    const v = 0.30; const lp = (a, b) => P(t, a, b) * (1 - out);
    G.dlinks[0].set(G.docs[0].at(0.98, v, 0.2), G.docs[1].at(0.02, v, 0.2), P(t, B.agree - 0.2, B.agree + 0.4), lp(B.agree - 0.2, B.agree), 0.6);
    G.dlinks[1].set(G.docs[1].at(0.98, v, 0.2), G.docs[2].at(0.02, v, 0.2), P(t, B.rec - 0.2, B.rec + 0.4), lp(B.rec - 0.2, B.rec), 0.6);
    G.cover.set(P(t, B.area - 0.3, B.area + 0.2) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), U.easeOut(P(t, B.area, B.covers + 0.8)));
    const uh = P(t, B.use - 0.2, B.use + 0.2), tk = P(t, B.resi, B.resi + 0.5); G.order.redraw('u' + Math.round(uh * 10) + Math.round(tk * 10), [0, 0, uh], tk, TEAL);
    G.order.set(P(t, B.s4 - 0.5, B.s4 + 0.3));
    const lit = P(t, B.check - 0.2, B.check + 0.4); G.layout.redraw('l' + Math.round(lit * 10), 3, lit); G.layout.set(P(t, B.s5 - 0.5, B.s5 + 0.3));
    const mg = P(t, B.official - 1.0, B.photo + 0.6), a = G.order.at(0.2 + 0.6 * mg, 0.38 + 0.25 * Math.sin(mg * Math.PI), 1.2);
    G.magnifier.set(P(t, B.adv - 0.3, B.adv + 0.3) * (1 - P(t, to - 0.5, to)), a, 0.22);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'What to check', from + 0.4);
    note(env, P(t, B.copy - 0.4, B.copy) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BEFORE YOU PAY ANYTHING', [['ask for a copy of', INK], ['the conversion order', BRAND.orange]], { sub: 'then check four things' });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), '1 · SURVEY NUMBER', [['the same on the order,', INK], ['agreement and land record', '#7FE0D6', P(t, B.matches - 0.3, B.matches)]], { kc: TEAL });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), '2 · AREA CONVERTED', [['covers your plot', '#7FE0D6', P(t, B.covers - 0.4, B.covers)], ['not just part of the land', INK, P(t, B.part - 0.4, B.part)]], { kc: TEAL });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), '3 · NEW USE', [['the one you want', INK], ['residential, for a home', '#7FE0D6', P(t, B.resi - 0.4, B.resi)]], { kc: TEAL });
    chip(env, 'residential', G.order.at(0.62, 0.66, 0.4), P(t, B.resi, B.resi + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 0, 26);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), '4 · IN A LAYOUT?', [['ask for the approved layout plan', INK, P(t, B.approved - 0.4, B.approved)], ['check your plot is on it', '#7FE0D6', P(t, B.check - 0.4, B.check)]], { kc: TEAL, w: 660 });
    note(env, P(t, B.adv - 0.4, B.adv) * f, 'YOUR ADVOCATE', [['confirms it in the official records', INK], ['not just from a photocopy', BRAND.orange, P(t, B.photo - 0.4, B.photo)]], { w: 680, sub: '[confirm the process with an advocate]' });
  }
  return { from, to, keys, update, draw, words: ['copy', 'survey', 'matches', 'area', 'covers', 'residential', 'approved', 'advocate', 'official'] };
};
