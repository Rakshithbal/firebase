// Y27 chapter 2 — Local content (S2_1–S2_5). One locality patch glows around house A; the local-content board rises beside the desk with one orange
// "one local idea" slab; four generic channel slabs (short video · business profile · community group · printed sheet, plain drawn shapes, no logos)
// light as they are named while orange copies of the idea slide onto each; S2_4 three topic slabs float above the board; S2_5 all channels glow.
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { stations } from './_base.js'; import { face } from '../../kit/leads27.js';
export default (env) => {
  const { U, tl, O, BRAND, A, LD, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { area: w('S2_1', 'area'), loc: w('S2_1', 'localities'), well: w('S2_1', 'well'), s2: tl.start('S2_2'), idea: w('S2_2', 'idea'), every: w('S2_2', 'everywhere'),
    s3: tl.start('S2_3'), video: w('S2_3', 'video'), profile: w('S2_3', 'profile'), group: w('S2_3', 'group'), sheet: w('S2_3', 'sheet'),
    s4: tl.start('S2_4'), nearby: w('S2_4', 'nearby'), advance: w('S2_4', 'advance'), renting: w('S2_4', 'renting'), s5: tl.start('S2_5'), many: w('S2_5', 'many'), rem: w('S2_5', 'remember') };
  const CHT = [B.video, B.profile, B.group, B.sheet];
  const C = LD.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.houseA, { s: 30, fx: 8, fy: 24, yaw: -0.4 })), HOLD(B.s2 - 0.3, Object.assign({}, C.houseA, { s: 29, fx: 8, fy: 23, yaw: -0.3 })),
    HOLD(B.s2 + 1.0, C.content), HOLD(B.s4 - 0.3, Object.assign({}, C.content, { yaw: -0.3 })), HOLD(B.s4 + 1.0, Object.assign({}, C.contentWide, { fx: 10, fy: 16, fz: 8, s: 36, pitch: 0.82 })), HOLD(B.s5 - 0.2, Object.assign({}, C.contentWide, { fx: 10, fy: 16, fz: 8, s: 36, pitch: 0.82, yaw: -0.55 })),
    HOLD(B.s5 + 1.1, Object.assign({}, C.content, { s: 60 })), HOLD(to + 0.6, Object.assign({}, C.content, { s: 58, yaw: -0.52 }))];
  const inWin = (t) => t >= from && t < to;
  const TOP = [['coming up\nnearby', B.nearby], ['check before\nan advance', B.advance], ['how renting\nworks here', B.renting]];
  function update(t) {
    if (!inWin(t)) return;
    stations(env, { ref: 1 });
    A.locality.set(P(t, B.area - 0.3, B.area + 0.3) * (1 - 0.5 * P(t, B.s4, B.s4 + 1)));
    LD.area.set(P(t, B.area - 0.2, B.area + 1.0), 1 - 0.6 * P(t, B.s4, B.s4 + 1));
    const nc = 4 * P(t, B.every - 0.2, B.every + 0.8);   // all four channel slabs appear on "everywhere"; each lights as it is named
    const lit = t > B.s5 ? -1 : CHT.reduce((l, t0, i) => (t > t0 - 0.1 ? i : l), -1);
    // copy i lands as channel i is named: map time → the kit's split parameter (copy i travels over split ∈ [0.12 i, 0.12 i + 0.55])
    let split = 0; CHT.forEach((t0, i) => { const u = P(t, t0 - 0.1, t0 + 0.7); if (u > 0) split = Math.max(split, 0.12 * i + 0.55 * u); });
    if (t > CHT[3] + 0.7) split = Math.min(1, 0.91 + P(t, CHT[3] + 0.7, CHT[3] + 1.2) * 0.09);
    LD.content.set(P(t, B.s2 - 0.3, B.s2 + 0.5), { chans: nc, ideaP: P(t, B.idea - 0.3, B.idea + 0.2), split, lit });
    TOP.forEach(([s, t0], i) => { const c = LD.cards[i]; c.paint('top' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'topic', title: s, size: 80 }));
      c.set(P(t, t0 - 0.2, t0 + 0.3) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.7)), [3.4 + i * 5.9, 16 + i * 0.6, 11.4 + (i % 2) * 1.2], { w: 5.0, h: 5.0, rotY: 0.45 }); });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Local content', from + 0.4);
    hl(env, 'BE THE NAME FOR YOUR AREA', 'one or two localities, known well', P(t, B.area - 0.3, B.area) * (1 - P(t, B.s2 - 0.3, B.s2)) * f);
    hl(env, 'EACH WEEK', 'one useful local idea', P(t, B.idea - 0.3, B.idea) * (1 - P(t, B.s3 - 0.3, B.s3)) * f, BRAND.orange, 'everywhere you already are');
    hl(env, 'GOOD TOPICS ARE SIMPLE', 'what helps people nearby', P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)) * f);
    hl(env, 'ONE IDEA \u00B7 MANY PLACES', 'every week', P(t, B.s5 - 0.1, B.s5 + 0.3) * f, BRAND.orange);
    const k = P(t, B.loc - 0.1, B.loc + 0.3) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.2)) * f; if (k > 0) { const q = env.scr(...A.locality.patch); O.tag('your locality', q[0], q[1] + 30, 24, '#fff', BRAND.orange, k, U.backOut(k)); }
    if (t > B.s3 && t < B.s4) { const i = CHT.reduce((l, t0, j) => (t > t0 - 0.1 ? j : l), -1); if (i >= 0) env.ring(env.scr(...LD.content.slot(i)), t, CHT[i] - 0.1, BRAND.orange, 12, 110); }
  }
  return { from, to, keys, update, draw, words: ['area', 'idea', 'everywhere', 'simple', 'remember'] };
};
