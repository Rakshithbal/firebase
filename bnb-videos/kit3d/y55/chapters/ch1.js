// Y55 chapter 1 — Fake documents (S1_1–S1_5). Red case 1 opens: a blank "SALE DEED · SAMPLE" card lifts out with a skewed photocopy twin behind it;
// S1_2 the survey-number field glows red ("edited?"); S1_3 a faceless ghost pawn "owner?" flickers, turns red "not the owner" and fades;
// S1_4 teal fix: a magnifier passes over the card, "originals + ID match" ticks; S1_5 the "SUB-REGISTRAR OFFICE" and "REVENUE DEPARTMENT" counter
// blocks rise (no people) and teal dotted lines run to them from the deed. [VERIFY: impersonation / altered documents; record checks at the SRO and
// the revenue department; ID matching — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { fake: w('S1_1', 'fake'), copy: w('S1_1', 'photocopy'), perfect: w('S1_1', 'perfect'), s2: tl.start('S1_2'), name: w('S1_2', 'name'), edited: w('S1_2', 'edited'), stamp: w('S1_2', 'stamp'),
    s3: tl.start('S1_3'), owner: w('S1_3', 'owner'), pret: w('S1_3', 'pretending'), s4: tl.start('S1_4'), copies: w('S1_4', 'copies'), orig: w('S1_4', 'originals'), match: w('S1_4', 'match'), deed: w('S1_4', 'deed'),
    s5: tl.start('S1_5'), adv: w('S1_5', 'advocate'), rec: w('S1_5', 'records'), sro: w('S1_5', 'subregistrar'), rev: w('S1_5', 'revenue'), hand: w('S1_5', 'hand') };
  const K = G.cams, C1 = Object.assign({}, K.c1, { fx: 6.5, fz: 8, s: 75 });
  const keys = [HOLD(from + 0.6, Object.assign({}, C1, { s: 60, yaw: -0.5, fz: 6 })), HOLD(B.copy, Object.assign({}, C1, { yaw: -0.3 })),
    HOLD(B.edited - 0.4, Object.assign({}, C1, { s: 87, yaw: -0.2, fz: 8.6 })), HOLD(B.s3 + 0.2, Object.assign({}, C1, { s: 66, yaw: -0.4, fx: 8, fz: 6.5 })),
    HOLD(B.orig - 0.3, Object.assign({}, C1, { s: 84, yaw: -0.25, fz: 8.6 })), HOLD(B.s5 + 0.3, Object.assign({}, K.offices, { s: 60, fx: 11, fy: 6, fz: 5.5, yaw: -0.35 })),
    HOLD(to + 0.5, Object.assign({}, K.offices, { s: 63, fx: 11, fy: 6, fz: 5.5, yaw: -0.2 }))];
  const inWin = (t) => t >= from && t < to;
  const DEED = [5.8, 7.0, 7.4], TWIN = [6.9, 8.6, 8.0];
  function update(t) {
    if (!inWin(t)) return;
    G.cases[0].set(1, P(t, from + 0.5, from + 1.6), { pulse: 0.4 * U.bump(t, from + 0.8, 0.4) });
    const ed = P(t, B.edited - 0.2, B.edited + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), tk = P(t, B.match, B.match + 0.6);
    const c0 = G.cards[0]; c0.paint('d' + Math.round(ed * 8) + '_' + Math.round(tk * 8), (x, cw, ch) => G.paint.deed(x, cw, ch, ed, 0, tk)); c0.set(P(t, from + 1.0, from + 1.9), DEED, { w: 4.4, rotY: 0.32, tilt: -0.05 });
    const c1 = G.cards[1]; c1.paint('copy', (x, cw, ch) => G.paint.deed(x, cw, ch, 0, 1)); c1.set(P(t, B.copy - 0.3, B.copy + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)), TWIN, { w: 4.4, rotY: 0.2, tilt: -0.05, roll: -0.12, color: '#4A4F5A' });
    const flick = t < B.pret ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) : 1;
    G.pawns[0].set(P(t, B.s3 - 0.2, B.owner) * (1 - P(t, B.s4 - 0.6, B.s4 - 0.1)), [9.6, 11.2, 0.3], { scale: 1.3, state: t > B.pret ? 'red' : 'ghost', alpha: flick });
    const mg = P(t, B.orig - 0.6, B.orig - 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.2)), mu = U.easeOut(P(t, B.orig - 0.2, B.deed));
    G.magnifier.set(mg, [U.lerp(4.6, 7.4, mu), 5.4, U.lerp(8.8, 6.6, mu)], 0.32);
    G.offices[0].set(P(t, B.adv - 0.2, B.rec + 0.2)); G.offices[1].set(P(t, B.adv + 0.2, B.rec + 0.6));
    G.links[0].set(P(t, B.sro - 0.3, B.sro + 0.6)); G.links[1].set(P(t, B.rev - 0.3, B.rev + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Fake or altered documents', from + 0.4);
    note(env, P(t, B.copy - 0.4, B.copy) * (1 - P(t, B.s2 - 0.3, B.s2)), 'A PHOTOCOPY', [['can look perfect', INK, P(t, B.copy, B.copy + 0.4)]], { y: 330 });
    chip(env, 'sale deed \u00B7 sample', G.cards[0].top(), P(t, from + 1.6, from + 2.0) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 10, 24);
    note(env, P(t, B.name - 0.4, B.name) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IT CAN BE CHANGED', [['a name \u00B7 a survey number', INK], ['or a copied stamp', INK, P(t, B.stamp - 0.4, B.stamp)]]);
    chip(env, 'edited?', G.cards[0].at(0.5, 0.36), P(t, B.edited, B.edited + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 30, 26, 150);
    chip(env, t > B.pret ? 'not the owner' : 'owner?', G.pawns[0].top(), P(t, B.owner - 0.2, B.owner + 0.2) * (1 - P(t, B.s4 - 0.7, B.s4 - 0.3)), t > B.pret ? RED : '#5A6A86', 10, 26);
    note(env, P(t, B.owner - 0.4, B.owner) * (1 - P(t, B.s4 - 0.3, B.s4)), 'SOMETIMES', [['the seller isn\u2019t the owner', RED]]);
    note(env, P(t, B.copies - 0.4, B.copies) * (1 - P(t, B.s5 - 0.3, B.s5)), 'NEVER RELY ON COPIES', [['see the originals', '#7FE0D6', P(t, B.orig - 0.4, B.orig)], ['match the seller\u2019s ID to the deed', INK, P(t, B.match - 0.4, B.match)]], { kc: TEAL, w: 660 });
    chip(env, 'originals + ID match', G.cards[0].at(0.5, 1.0), P(t, B.match + 0.2, B.match + 0.5) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, -40, 24);
    note(env, P(t, B.adv - 0.4, B.adv) * f, 'YOUR ADVOCATE CHECKS', [['the official records', '#7FE0D6', P(t, B.rec - 0.4, B.rec)], ['not just the papers in hand', INK, P(t, B.hand - 0.6, B.hand)]], { kc: TEAL, sub: '[confirm the process with your advocate]' });
  }
  return { from, to, keys, update, draw, words: ['fake', 'altered', 'photocopy', 'edited', 'copied', 'pretending', 'originals', 'identity', 'advocate', 'records'] };
};
