// Y69 chapter 1 — What a mother deed is (S1_1–S1_5). S1_1 the seller's deed card lifts and glows teal ("sale deed · seller → buyer"); S1_2 an orange
// dotted line runs from its plinth to the SUB-REGISTRAR OFFICE block and the office lamp lights ("usually registered"); S1_3 the card behind it glows
// orange ("mother deed"); S1_4 the cards further back glow softly ("parent documents"); S1_5 a 3D "terms vary · ask your advocate" card stands up.
// [VERIFY: definitions of "sale deed", "mother deed" and "parent documents" as used in Karnataka; registration at the sub-registrar office — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { sale: w('S1_1', 'sale'), transfers: w('S1_1', 'transfers'), buyer: w('S1_1', 'buyer'), s2: tl.start('S1_2'), reg: w('S1_2', 'registered'), office: w('S1_2', 'office'),
    s3: tl.start('S1_3'), mother: w('S1_3', 'mother'), earlier: w('S1_3', 'earlier'), current: w('S1_3', 'current'), s4: tl.start('S1_4'), before: w('S1_4', 'before'), parent: w('S1_4', 'parent'),
    s5: tl.start('S1_5'), vary: w('S1_5', 'vary'), advocate: w('S1_5', 'advocate'), papers: w('S1_5', 'papers') };
  const K = G.cams, S = G.N - 1, M = G.N - 2;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.seller, { s: 46, yaw: -0.55 })), HOLD(B.sale + 0.2, Object.assign({}, K.seller, { s: 62, yaw: -0.4, fz: 4.2 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.office, { s: 24, fx: 16, fy: 13, fz: 3, yaw: -0.35 })), HOLD(B.s3 + 0.1, Object.assign({}, K.seller, { s: 44, fx: 10.6, fy: 19.6, fz: 3.8, yaw: -0.45 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.chain, { s: 24, yaw: -0.4 })), HOLD(B.s5 + 0.1, Object.assign({}, K.chain, { s: 22, yaw: -0.55, fx: 14, fy: 22 })), HOLD(to + 0.4, Object.assign({}, K.chain, { s: 23, yaw: -0.6, fx: 14, fy: 22 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const lift = P(t, B.sale - 0.3, B.sale + 0.4) * (1 - P(t, to - 1.0, to - 0.2));
    G.deeds[S].set(1, { toHL: P(t, B.buyer - 0.3, B.buyer) > 0.5 ? 1 : 0 }, { lift: 0.7 * U.easeOut(lift), glow: lift * (1 - 0.6 * P(t, B.s3, B.s3 + 0.5)), glowCol: TEAL });
    G.deeds[M].set(1, {}, { glow: P(t, B.mother - 0.3, B.mother + 0.2) * (1 - 0.5 * P(t, B.s5, B.s5 + 0.6)), glowCol: BRAND.orange });
    for (let i = 0; i < M; i++) G.deeds[i].set(1, {}, { glow: 0.55 * P(t, B.before - 0.2 + (M - 1 - i) * 0.15, B.before + 0.3 + (M - 1 - i) * 0.15) * (1 - 0.5 * P(t, B.s5, B.s5 + 0.6)), glowCol: '#FFD6A8' });
    const a = G.deeds[S].plinth(), b = G.office.door(); G.dotLine.set(P(t, B.reg - 0.3, B.office) * (1 - P(t, B.s3, B.s3 + 0.3)), [a[0] + 1.2, a[1] - 1.0], b, BRAND.orange);
    G.office.set(1, P(t, B.office - 0.2, B.office + 0.3) * (1 - P(t, B.s3 + 0.5, B.s3 + 1.0)));
    const c = G.wide[0]; c.paint('vary', (x, cw, ch) => G.paint.msg(x, cw, ch, 'terms vary', 'ask your advocate', TEAL));
    c.set(P(t, B.vary - 0.4, B.vary + 0.2) * (1 - P(t, to - 0.5, to)), [8.0, 13.5, 5.2], { w: 4.6, tilt: -0.08 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What a mother deed is', from + 0.4);
    note(env, P(t, B.sale - 0.4, B.sale) * (1 - P(t, B.s2 - 0.3, B.s2)), 'SALE DEED', [['transfers a property', INK, P(t, B.transfers - 0.4, B.transfers)], ['from seller to buyer', '#7FE0D6', P(t, B.buyer - 0.6, B.buyer)]], { kc: TEAL });
    chip(env, 'sale deed', G.deeds[S].top(), P(t, B.sale, B.sale + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 40, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)), 'USUALLY REGISTERED', [['at the sub-registrar office', INK, P(t, B.reg - 0.2, B.reg + 0.3)]], { w: 640 });
    note(env, P(t, B.mother - 0.4, B.mother) * (1 - P(t, B.s4 - 0.3, B.s4)), 'MOTHER DEED \u00B7 USUALLY', [['the earlier document', INK, P(t, B.earlier - 0.4, B.earlier)], ['how it came to the owner', BRAND.orange, P(t, B.current - 0.5, B.current)]], { w: 640 });
    chip(env, 'mother deed', G.deeds[M].top(), P(t, B.mother, B.mother + 0.3) * f, BRAND.orange, 10, 24);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'AND THE DEEDS BEFORE', [['sometimes called', INK, P(t, B.before + 0.2, B.before + 0.6)], ['the parent documents', '#FFD6A8', P(t, B.parent - 0.4, B.parent)]]);
    chip(env, 'parent documents', G.deeds[1].top(), P(t, B.parent, B.parent + 0.3) * f, '#8A6A4A', 10, 22);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.2) * f, 'TERMS CAN VARY', [['ask your advocate', '#7FE0D6', P(t, B.advocate - 0.4, B.advocate)], ['which papers they need', INK, P(t, B.papers - 0.5, B.papers)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['sale', 'deed', 'transfers', 'registered', 'subregistrar', 'mother', 'parent', 'documents', 'vary', 'advocate'] };
};
