// Y57 chapter 4 — Loan readiness (S4_1–S4_5). A generic BANK counter (no logo, no people) rises on the right with an orange LOAN PAPERS folder open
// beside it; S4_2 a token card hovers ("wait") and a red "bank won't lend?" chip; S4_3 two lamps on the counter light teal ("legal check",
// "technical check"), the token turns teal "after the bank says yes"; S4_4 three small cards slide into the folder: ID PROOF · INCOME PROOF · BANK
// STATEMENTS; S4_5 a sale-agreement card with a highlighted "if the loan isn't approved" clause; "Loan" ticks teal.
// [VERIFY: that banks run their own legal and technical checks; documents banks usually ask for; a loan-approval clause — bank / advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { loan: w('S4_1', 'loan'), early: w('S4_1', 'early'), s2: tl.start('S4_2'), price: w('S4_2', 'price'), token: w('S4_2', 'token'), lend: w('S4_2', 'lend'), s3: tl.start('S4_3'), legal: w('S4_3', 'legal'),
    tech: w('S4_3', 'technical'), talk: w('S4_3', 'talk'), commit: w('S4_3', 'commit'), docs: w('S4_3', 'documents'), type: w('S4_3', 'type'), layout: w('S4_3', 'layout'), s4: tl.start('S4_4'), ready: w('S4_4', 'ready'),
    id: w('S4_4', 'identity'), income: w('S4_4', 'income'), stmt: w('S4_4', 'statements'), s5: tl.start('S4_5'), clause: w('S4_5', 'clause'), approved: w('S4_5', 'approved') };
  env.tickAt[3] = B.approved + 0.3;
  const FOLD = [21.0, 21.6, 0.3];
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 22, yaw: -0.6, fx: 18, fy: 18 })), HOLD(B.loan, Object.assign({}, K.bank, { s: 46, yaw: -0.5 })),
    HOLD(B.token - 0.3, Object.assign({}, K.bank, { s: 44, fx: 20.5, fy: 19.5, fz: 4.5, yaw: -0.35 })), HOLD(B.legal - 0.3, Object.assign({}, K.bank, { s: 60, fx: 25, fy: 18.5, fz: 3.2, yaw: -0.3 })),
    HOLD(B.commit - 0.2, Object.assign({}, K.bank, { s: 46, fx: 21.5, fy: 19.5, fz: 4.5, yaw: -0.45 })), HOLD(B.id - 0.5, Object.assign({}, K.bank, { s: 56, fx: 21, fy: 21, fz: 2.8, yaw: -0.55, ty: 620 })),
    HOLD(B.clause - 0.4, Object.assign({}, K.bank, { s: 52, fx: 19.5, fy: 21, fz: 5, yaw: -0.4 })), HOLD(to + 0.5, Object.assign({}, K.board, { s: 50, yaw: -0.3, fx: 23, fy: 29, tx: 1150 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.bank.set(P(t, B.loan - 0.5, B.loan + 0.2), P(t, B.legal - 0.2, B.legal + 0.3), P(t, B.tech - 0.2, B.tech + 0.3));
    G.loanFolder.set(P(t, B.early - 0.5, B.early), FOLD, P(t, B.early, B.early + 0.6) * (1 - P(t, B.s5 + 0.5, B.s5 + 1.1)), 0.35, P(t, B.id, B.stmt + 0.5));
    const ok = t > B.commit ? 1 : 0, tc = G.cards[0]; tc.paint('tk' + ok, (x, cw, ch) => G.paint.token(x, cw, ch, ok));
    tc.set(P(t, B.token - 0.5, B.token) * (1 - P(t, B.s4 - 0.4, B.s4)), [17.6, 19.0, 5.6 + 0.25 * Math.sin(t * 2.2)], { w: 2.6, rotY: 0.4, tilt: -0.08, roll: ok ? 0 : 0.05 * Math.sin(t * 3) });
    [['ID PROOF', B.id, '#2F5F92'], ['INCOME PROOF', B.income, '#2F7F6E'], ['STATEMENTS', B.stmt, '#5A3F8C']].forEach(([s, t0, band], i) => { const c = G.wide[i]; c.paint(s, (x, cw, ch) => G.paint.small(x, cw, ch, s, band));
      const k = U.easeInOut(P(t, t0 + 0.5, t0 + 1.3)); c.set(P(t, t0 - 0.4, t0) * (1 - P(t, t0 + 1.15, t0 + 1.3)), [U.lerp(15.8 + i * 0.2, FOLD[0], k), U.lerp(21.6, FOLD[1], k), U.lerp(5.2 - i * 0.2, FOLD[2] + 0.8, k)],
        { w: 3.2, rotY: 0.45, tilt: U.lerp(-0.12, -1.3, k), roll: 0.04 * (i - 1), scale: 1 - 0.5 * k }); });
    const ag = G.cards[1], cl = P(t, B.clause - 0.2, B.clause + 0.5); ag.paint('ag' + Math.round(cl * 8), (x, cw, ch) => G.paint.agreement(x, cw, ch, cl));
    ag.set(P(t, B.s5 - 0.4, B.s5 + 0.2), [18.4, 21.2, 5.4], { w: 3.0, rotY: 0.4, tilt: -0.08 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Loan readiness', from + 0.4);
    note(env, P(t, B.loan - 0.4, B.loan) * (1 - P(t, B.s2 - 0.3, B.s2)), 'NEED A LOAN?', [['check it early', BRAND.orange, P(t, B.early - 0.4, B.early)]]);
    note(env, P(t, B.price - 0.4, B.price) * (1 - P(t, B.s3 - 0.3, B.s3)), 'SOME BUYERS', [['agree, pay a token', INK, P(t, B.token - 0.4, B.token)], ['then learn the bank won\u2019t lend', RED, P(t, B.lend - 0.6, B.lend)]], { w: 680 });
    chip(env, 'bank won\u2019t lend?', G.bank.top(), P(t, B.lend, B.lend + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 10, 24);
    chip(env, 'legal check', G.bank.lamp(0), P(t, B.legal, B.legal + 0.3) * (1 - P(t, B.commit - 0.3, B.commit)), TEAL, 30, 22, -60);
    chip(env, 'technical check', G.bank.lamp(1), P(t, B.tech, B.tech + 0.3) * (1 - P(t, B.commit - 0.3, B.commit)), TEAL, 30, 22, 80);
    note(env, P(t, B.legal - 0.4, B.legal) * (1 - P(t, B.talk - 0.3, B.talk)), 'BANKS USUALLY RUN', [['their own legal and technical checks', '#7FE0D6']], { kc: TEAL, w: 720 });
    note(env, P(t, B.talk - 0.4, B.talk) * (1 - P(t, B.s4 - 0.3, B.s4)), 'TALK TO YOUR BANK FIRST', [['which documents does it need?', INK, P(t, B.talk + 0.2, B.talk + 0.6)], ['does it lend on this plot or layout?', INK, P(t, B.type - 0.4, B.type)]], { kc: TEAL, w: 720 });
    chip(env, 'bank says yes \u2713', G.cards[0].top(), P(t, B.commit + 0.1, B.commit + 0.4) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.2)), TEAL, 0, 22);
    note(env, P(t, B.ready - 0.4, B.ready) * (1 - P(t, B.s5 - 0.3, B.s5)), 'KEEP YOUR OWN PAPERS READY', [['ID \u00B7 income proof \u00B7 statements', INK, P(t, B.id - 0.3, B.id)]], { w: 700 });
    note(env, P(t, B.clause - 0.6, B.clause - 0.2) * f, 'ASK YOUR ADVOCATE ABOUT', [['a clause: if the loan', '#7FE0D6'], ['isn\u2019t approved', '#7FE0D6', P(t, B.approved - 0.4, B.approved)]], { kc: TEAL, sub: '[confirm with your bank / advocate]' });
  }
  return { from, to, keys, update, draw, words: ['loan', 'early', 'token', 'lend', 'legal', 'technical', 'documents', 'identity', 'income', 'statements', 'clause'] };
};
