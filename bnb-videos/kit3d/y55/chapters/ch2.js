// Y55 chapter 2 — Double sales (S2_1–S2_5). Red case 2 opens; two faceless ghost pawns stand on the same plot, a blank agreement card beside each
// ("advance paid" / "registered"); S2_3 one pawn turns red "second buyer"; S2_4 teal fix: a blank "ENCUMBRANCE CERT. · SAMPLE" card rises above the
// case with a mini timeline rail of small blocks, a ghost "unregistered agreement" block hovering off the rail ("may not show"), small "see Y44" chip;
// S2_5 a teal "written declaration" card and a neighbour-house block with a speech-bubble icon (no people).
// [VERIFY: how double sales usually happen; an EC shows registered sales and loans but may miss unregistered agreements; written declaration — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { dbl: w('S2_1', 'double'), two: w('S2_1', 'two'), s2: tl.start('S2_2'), adv: w('S2_2', 'advance'), agr: w('S2_2', 'agreement'), reg: w('S2_2', 'register'), else: w('S2_2', 'else'),
    s3: tl.start('S2_3'), hidden: w('S2_3', 'hidden'), again: w('S2_3', 'again'), second: w('S2_3', 'second'), first: w('S2_3', 'first'),
    s4: tl.start('S2_4'), enc: w('S2_4', 'encumbrance'), regd: w('S2_4', 'registered'), unreg: w('S2_4', 'unregistered'), show: w('S2_4', 'show', 1),
    s5: tl.start('S2_5'), writing: w('S2_5', 'writing'), nb: w('S2_5', 'neighbours') };
  const K = G.cams, PL = Object.assign({}, K.plot, { s: 60, fy: 20, fz: 3.5, ty: 600 }), EC = Object.assign({}, K.c2, { fx: 23, fy: 8.5, fz: 7.2, s: 69, ty: 520 });
  const keys = [HOLD(from + 0.6, Object.assign({}, EC, { s: 54, yaw: -0.3, fz: 4 })), HOLD(B.two - 0.2, Object.assign({}, PL, { yaw: -0.45 })), HOLD(B.reg, Object.assign({}, PL, { yaw: -0.25, s: 66 })),
    HOLD(B.second - 0.3, Object.assign({}, PL, { yaw: -0.15, s: 69, fx: 16 })), HOLD(B.enc - 0.2, Object.assign({}, EC, { yaw: -0.3 })), HOLD(B.regd + 0.2, Object.assign({}, EC, { yaw: -0.2, fx: 19.5, fy: 9, s: 57 })), HOLD(B.unreg + 0.8, Object.assign({}, EC, { yaw: -0.05, fx: 19, fy: 9, s: 60 })),
    HOLD(B.s5 + 0.3, Object.assign({}, K.plot, { s: 51, fx: 21, fy: 17, fz: 4, yaw: -0.3, ty: 600 })), HOLD(to + 0.5, Object.assign({}, K.plot, { s: 54, fx: 21, fy: 17, fz: 4, yaw: -0.5, ty: 600 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.cases[1].set(1, P(t, from + 0.5, from + 1.6), { pulse: 0.4 * U.bump(t, from + 0.8, 0.4) });
    const pw = P(t, B.two - 0.4, B.two + 0.3) * (1 - P(t, B.s4 - 0.5, B.s4)), red = t > B.second;
    G.pawns[0].set(pw, [13.0, 20.0, 0.3], { state: 'ghost', scale: 1.4 }); G.pawns[1].set(P(t, B.two - 0.1, B.two + 0.6) * (1 - P(t, B.s4 - 0.5, B.s4)), [17.0, 20.0, 0.3], { state: red ? 'red' : 'ghost', scale: 1.4 });
    const a0 = G.cards[0], a1 = G.cards[1], ta = P(t, B.adv, B.adv + 0.4), tr = P(t, B.reg, B.reg + 0.4);
    a0.paint('a0' + (ta > 0.5 ? 1 : 0), (x, cw, ch) => G.paint.agreement(x, cw, ch, ta > 0.5 ? 'ADVANCE PAID' : '', '#5A3F8C'));
    a1.paint('a1' + (tr > 0.5 ? 1 : 0), (x, cw, ch) => G.paint.agreement(x, cw, ch, tr > 0.5 ? 'REGISTERED' : '', '#2F5F92'));
    a0.set(P(t, B.agr - 0.5, B.agr) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.1)), [10.6, 18.4, 6.4], { w: 2.8, rotY: 0.35 });
    a1.set(P(t, B.reg - 0.5, B.reg) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.1)), [19.4, 18.4, 6.4], { w: 2.8, rotY: 0.15 });
    const ec = G.cards[2]; ec.paint('ec', G.paint.ec); ec.set(P(t, B.enc - 0.3, B.enc + 0.5) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.2)), [24.2, 7.0, 6.6], { w: 4.0, rotY: 0.12, tilt: -0.05 });
    G.miniRail.set(P(t, B.regd - 0.4, B.regd + 1.0) * (1 - P(t, B.s5 + 0.6, B.s5 + 1.2)), P(t, B.unreg - 0.3, B.unreg + 0.5), t);
    const dc = G.cards[3], dk = P(t, B.writing + 0.3, B.writing + 0.9); dc.paint('dc' + Math.round(dk * 8), (x, cw, ch) => G.paint.declaration(x, cw, ch, dk));
    dc.set(P(t, B.writing - 0.4, B.writing + 0.3), [15.0, 19.0, 5.8], { w: 3.8, rotY: 0.25, tilt: -0.08 });
    G.neighbour.set(P(t, B.nb - 0.5, B.nb + 0.2), P(t, B.nb, B.nb + 0.5), t);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Double sales', from + 0.4);
    note(env, P(t, B.two - 0.5, B.two - 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ONE PLOT', [['sold, or promised,', INK], ['to two buyers', RED, P(t, B.two - 0.3, B.two)]], { y: 330 });
    note(env, P(t, B.adv - 0.4, B.adv) * (1 - P(t, B.s3 - 0.3, B.s3)), 'HOW IT CAN HAPPEN', [['advance under an agreement', INK], ['then registered to someone else', BRAND.orange, P(t, B.reg - 0.4, B.reg)]], { w: 660 });
    note(env, P(t, B.hidden - 0.4, B.hidden) * (1 - P(t, B.s4 - 0.3, B.s4)), 'OR AN EARLIER SALE', [['is hidden, and it\u2019s sold again', INK]], { w: 660 });
    chip(env, 'second buyer', G.pawns[1].top(), P(t, B.second, B.second + 0.3) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2)), RED, 10, 26);
    chip(env, 'first buyer', G.pawns[0].top(), P(t, B.first - 0.2, B.first + 0.2) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.2)), '#5A6A86', 10, 26);
    note(env, P(t, B.enc - 0.4, B.enc) * (1 - P(t, B.s5 - 0.3, B.s5)), 'AN EC, LONG ENOUGH PERIOD', [['can show registered', '#7FE0D6', P(t, B.regd - 0.4, B.regd)], ['sales and loans', '#7FE0D6', P(t, B.regd - 0.2, B.regd + 0.2)]], { kc: TEAL, w: 640 });
    chip(env, 'may not show', G.miniRail.ghostAt(), P(t, B.show - 0.3, B.show + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 10, 24);
    chip(env, 'see Y44', G.cards[2].top(), P(t, B.enc + 0.6, B.enc + 1.0) * (1 - P(t, B.unreg - 0.3, B.unreg)), '#2F5F92', 10, 20);
    note(env, P(t, B.writing - 0.4, B.writing) * f, 'ASK THE SELLER', [['in writing: any earlier agreement?', '#7FE0D6'], ['and talk to the neighbours', INK, P(t, B.nb - 0.4, B.nb)]], { kc: TEAL, w: 680, sub: '[confirm with your advocate]' });
    chip(env, 'written declaration', G.cards[3].top(), P(t, B.writing + 0.2, B.writing + 0.5) * f, TEAL, 10, 22);
  }
  return { from, to, keys, update, draw, words: ['double', 'two', 'advance', 'register', 'hidden', 'second', 'encumbrance', 'unregistered', 'writing', 'neighbours'] };
};
