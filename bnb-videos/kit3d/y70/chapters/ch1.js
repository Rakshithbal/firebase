// Y70 chapter 1 — Sanction vs disbursement (S1_1–S1_6). The sanction letter board rises at the front; on "approval" the orange SANCTION stamp lands
// (blank amount line). S1_3 "disbursement": the vault door stays shut, headline "approved ≠ paid". S1_4 "ready home": a small finished-home block, one
// stack slides out of the vault to it in one go; "a house you're building": the stage rail rises and the stacks stay lined up in the vault. S1_5 the
// letter's rows light (amount · conditions · how release works). S1_6 the letter settles into the document tray.
// [VERIFY: sanction vs disbursement; single vs stage-wise release; what a sanction letter usually contains — bank]
import { W, note, chip, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s1: tl.start('S1_1'), s2: tl.start('S1_2'), appr: w('S1_2', 'approval'), most: w('S1_2', 'most'), s3: tl.start('S1_3'), paid: w('S1_3', 'paid'),
    s4: tl.start('S1_4'), ready: w('S1_4', 'ready'), go: w('S1_4', 'go'), bld: w('S1_4', 'building'), inst: w('S1_4', 'instalments'), prog: w('S1_4', 'progress'),
    s5: tl.start('S1_5'), amt: w('S1_5', 'amount'), cond: w('S1_5', 'conditions'), rel: w('S1_5', 'release'), s6: tl.start('S1_6'), pap: w('S1_6', 'papers') };
  const K = S.cams, LET = [6.5, 7, 0];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.hero, { s: 26, yaw: -0.3, fx: 10, fy: 14, fz: 3 })), HOLD(B.s2 + 0.2, Object.assign({}, K.letter, { s: 60, yaw: -0.2 })),
    HOLD(B.s3 - 0.2, Object.assign({}, K.letter, { s: 62, yaw: -0.1 })), HOLD(B.s3 + 1.0, Object.assign({}, K.vault, { s: 52, yaw: -0.3, fy: 26 })),
    HOLD(B.ready - 0.2, Object.assign({}, K.vault, { s: 50, yaw: -0.2, fy: 26 })), HOLD(B.ready + 1.0, Object.assign({}, K.wide, { s: 28, yaw: -0.3, fx: 16, fy: 16, fz: 3 })),
    HOLD(B.bld + 0.2, Object.assign({}, K.wide, { s: 28, yaw: -0.22, fx: 16, fy: 16, fz: 3 })), HOLD(B.bld + 1.4, Object.assign({}, K.railVault, { s: 32, yaw: -0.35 })),
    HOLD(B.s5 - 0.2, Object.assign({}, K.railVault, { s: 33, yaw: -0.28 })), HOLD(B.s5 + 1.0, Object.assign({}, K.letter, { s: 74, yaw: -0.15 })),
    HOLD(B.s6 - 0.3, Object.assign({}, K.letter, { s: 76, yaw: -0.08 })), HOLD(B.s6 + 0.9, Object.assign({}, K.tray, { s: 62, yaw: -0.25 })), HOLD(to + 0.5, Object.assign({}, K.tray, { s: 64, yaw: -0.18 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    S.house.set(0); S.vault.set(1, P(t, B.go - 1.4, B.go - 0.9) * (1 - P(t, B.go + 0.3, B.go + 0.9)), U.bump(t, B.s3 + 0.5, 0.6));
    // letter: rises, stamp, rows; then flies into tray slot 0
    const fly = U.easeInOut(P(t, B.s6 + 0.2, B.pap + 0.3)), slot = S.tray.slot(0, 1.6);
    const pos = [LET[0] + (slot[0] - LET[0]) * fly, LET[1] + (slot[1] - LET[1]) * fly, LET[2] + (slot[2] - 1.6 - LET[2]) * fly + 4 * Math.sin(Math.PI * fly)];
    const hl = t > B.rel - 0.2 ? 2 : t > B.cond - 0.2 ? 1 : t > B.amt - 0.2 ? 0 : -1;
    S.letter.set(P(t, from + 0.4, B.s2 + 0.3) * (fly < 0.98 ? 1 : 0), pos, { stamp: P(t, B.appr - 0.15, B.appr + 0.2), hl: t < B.s6 ? hl : -1, s: 1 - 0.65 * fly, rotY: 0.2 * (1 - fly), tilt: -0.08 - 0.34 * fly });
    S.tray.set(P(t, B.s6 - 0.4, B.s6 + 0.2), [P(t, B.pap + 0.1, B.pap + 0.5)]);
    S.readyHome.set(P(t, B.ready - 0.4, B.ready + 0.2));
    // one stack to the ready home in one go; the other stacks stay in the vault
    S.stackGo(0, P(t, B.go - 1.2, B.go + 0.2), { glow: U.bump(t, B.go + 0.3, 0.5) }, S.readyHome.front);
    [1, 2, 3].forEach((i) => S.stackGo(i, 0));
    S.rail.set({ k: P(t, B.bld - 0.3, B.inst + 0.3), padA: 0, st: [0, 1, 2, 3].map((i) => (U.bump(t, B.prog + 0.2 + i * 0.25, 0.35) > 0.3 ? 1 : 0)) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Sanction vs disbursement', from + 0.4);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'SANCTION', [['the bank\u2019s approval', BRAND.orange], ['the most it will lend', INK, P(t, B.most - 0.4, B.most)]]);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'DISBURSEMENT', [['money actually paid out', INK], ['approved \u2260 paid', BRAND.orange, P(t, B.paid - 0.3, B.paid + 0.1)]]);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'HOW IT\u2019S PAID', [['ready home: may be one go', INK], ['building: instalments', BRAND.orange, P(t, B.inst - 0.4, B.inst)]], { sub: 'tied to progress on site \u00B7 usually' });
    chip(env, 'ready home', S.readyHome.top(), P(t, B.ready, B.ready + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5)), '#51607A', 10, 24);
    chip(env, 'one go', S.readyHome.front.slice(0, 2).concat([2.6]), P(t, B.go, B.go + 0.4) * (1 - P(t, B.bld, B.bld + 0.4)), BRAND.orange, 10, 24, -120);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), 'READ YOUR SANCTION LETTER', [['amount \u00B7 conditions', INK], ['how release works', BRAND.orange, P(t, B.rel - 0.4, B.rel)]], { sub: 'usually set out there \u00B7 [confirm with your bank]' });
    note(env, P(t, B.s6 - 0.1, B.s6 + 0.3) * f, 'KEEP IT', [['with your building papers', '#7FE0D6']], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['sanction', 'approval', 'disbursement', 'paid', 'ready', 'instalments', 'progress', 'letter', 'release', 'papers'] };
};
