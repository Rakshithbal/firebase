// Y42 chapter 3 — Payments (S3_1–S3_6). The stage strip (foundation · plinth · walls · slab · finishing) lies in front of the half-built house;
// payment tokens hop from the start pad far ahead and pile up on the last tile in red while the house stands half-built. S3_3 rewind: each stage
// tile turns teal only after its inspection lamp lights, and only then a token moves onto it (the house grows with the stages); S3_5 the last token
// stays on the pad under a "held for defects" card; a receipt stack grows. S3_6 advocate.
// [VERIFY: linking payments to checked stages; holding back an amount for defects and how much (engineer / advocate); agreement wording (advocate)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o), SX = S.at.SX, SY = S.at.SYc;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), s2: tl.start('S3_2'), advance: w('S3_2', 'advance'), another: w('S3_2', 'another'), walls: w('S3_2', 'walls'), paid: w('S3_2', 'paid'), say: w('S3_2', 'say'), stops: w('S3_2', 'stops'),
    s3: tl.start('S3_3'), link: w('S3_3', 'link'), checked: w('S3_3', 'checked'), found: w('S3_3', 'foundation'), plinth: w('S3_3', 'plinth'), each: w('S3_3', 'each'), slab: w('S3_3', 'slab'),
    s4: tl.start('S3_4'), written: w('S3_4', 'written'), check: w('S3_4', 'check'), release: w('S3_4', 'release'), s5: tl.start('S3_5'), back: w('S3_5', 'back'), defects: w('S3_5', 'defects'), bank: w('S3_5', 'bank'), receipt: w('S3_5', 'receipt'),
    s6: tl.start('S3_6'), advocate: w('S3_6', 'advocate'), sign: w('S3_6', 'sign') };
  // good-path stage times: lamp lights at L[i], tile turns teal + token moves right after
  const L = [B.found + 0.3, B.plinth + 0.3, B.each + 0.1, B.slab + 0.3, B.release - 0.2];
  const keys = [HOLD(from + 0.6, cam(K.strip, { s: 26, yaw: -0.4 })), HOLD(B.advance - 0.3, cam(K.strip, { s: 30, yaw: -0.1 })), HOLD(B.say - 0.3, cam(K.strip, { s: 36, yaw: 0.25, fx: 20, fy: 9 })),
    HOLD(B.s3 + 0.3, cam(K.strip, { s: 34, yaw: -0.2, fx: 11, fy: 8 })), HOLD(B.slab - 0.5, cam(K.strip, { s: 34, yaw: 0.15, fx: 18, fy: 8 })),
    HOLD(B.s4 + 0.3, cam(K.strip, { s: 23, yaw: -0.05, ty: 680, fy: 12 })), HOLD(B.s5 + 0.3, cam(K.strip, { s: 44, yaw: -0.35, fx: 4.5, fy: 6, fz: 1.6 })), HOLD(B.bank - 0.2, cam(K.strip, { s: 44, yaw: 0.35, fx: 25, fy: 6, fz: 1.4 })),
    HOLD(B.s6 + 0.2, cam(K.strip, { s: 22, fy: 13, fz: 3, ty: 600 })), HOLD(to + 0.5, cam(K.strip, { s: 23, fy: 13, fz: 3, ty: 600, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  const pad = (i) => [1.3, SY, i];
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s3 - 0.2, B.s3 + 0.6);
    S.strip.set(P(t, from + 0.2, from + 1.0), L.map((t0) => P(t, t0 + 0.3, t0 + 0.7) * rw), L.map((t0) => P(t, t0 - 0.2, t0 + 0.2) * rw));
    const gBad = 1.6 + 0.6 * P(t, B.s2, B.walls), gGood = 0.6 + L.reduce((a, t0) => a + P(t, t0 + 0.3, t0 + 1.3), 0) * 0.88;
    S.house.set(rw < 0.5 ? gBad : Math.min(5, gGood), P(t, B.say, B.stops + 0.3) * (1 - rw));
    S.money.set(0.9 - 0.12 * L.reduce((a, t0) => a + P(t, t0 + 0.3, t0 + 1.0), 0) * rw, null, 0, null, 1);
    // bad path: five tokens hop to the last tile and pile up (red)
    const badT = [B.advance - 0.1, B.advance + 0.35, B.another, B.another + 0.4, B.walls];
    const list = [];
    for (let i = 0; i < 6; i++) {
      if (rw < 0.5) { const k = i < 5 ? P(t, badT[i], badT[i] + 0.6) : 0; const x = 1.3 + (SX[4] - 1.3) * U.easeInOut(k); list.push([x, SY, k > 0.99 ? i : (k > 0 ? 0 : 5 - i), 'red', P(t, B.paid, B.say), k > 0 && k < 1 ? k : 0]); }
      else if (i < 5) { const k = P(t, L[i] + 0.7, L[i] + 1.3); const x = 1.3 + (SX[i] - 1.3) * U.easeInOut(k); list.push([x, SY, k > 0.99 ? 0 : (k > 0 ? 0 : 5 - i), 'teal', P(t, L[i] + 1.1, L[i] + 1.5), k > 0 && k < 1 ? k : 0]); }
      else list.push([1.3, SY, 0, 'teal', P(t, B.back - 0.2, B.back + 0.4), 0]);
    }
    S.tokens.set(list);
    S.held.set(P(t, B.back - 0.3, B.back + 0.4));
    S.receipts.set(Math.min(7, 7 * P(t, B.bank - 0.2, B.receipt + 0.6)));
    env.counter(3, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s3 - 0.3, B.s3);
    env.chapterCard(t, 3, 'Payments', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE THREE', [['paying ahead of the work', '#FFD2CA']]);
    note(env, P(t, B.advance - 0.4, B.advance) * (1 - rw), 'AN ADVANCE, THEN ANOTHER', [['before the walls are up', INK], ['little say if work slows or stops', '#FFD2CA', P(t, B.say - 0.4, B.say)]], { w: 660 });
    chip(env, 'paid ahead', [SX[4], SY, 2.6], P(t, B.paid - 0.2, B.paid + 0.2) * (1 - rw), RED, 20, 26);
    chip(env, 'half-built', S.house.top(), P(t, B.walls, B.walls + 0.3) * (1 - rw), RED, 30, 24);
    note(env, P(t, B.link - 0.4, B.link) * (1 - P(t, B.s4 - 0.3, B.s4)), 'INSTEAD', [['pay for a stage that is finished', TEAL], ['and checked', TEAL, P(t, B.checked - 0.4, B.checked)]], { w: 620 });
    ['done + checked', 'done', 'done', 'done'].forEach((s, i) => chip(env, s, S.strip.lamp(i), P(t, L[i] - 0.1, L[i] + 0.2) * (1 - P(t, L[i] + 1.8, L[i] + 2.2)), TEAL, 20, 22));
    note(env, P(t, B.written - 0.6, B.written - 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'IN A WRITTEN AGREEMENT', [['the stages, and what must be finished', INK], ['your engineer checks before you pay', TEAL, P(t, B.check - 0.4, B.check)]], { w: 700 });
    note(env, P(t, B.back - 0.5, B.back - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'KEEP A SMALL PART BACK', [['for defects that show up later', INK], ['pay through the bank · keep receipts', TEAL, P(t, B.bank - 0.4, B.bank)]], { w: 680, sub: '[how much: ask your engineer / advocate]' });
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * f, 'BEFORE YOU SIGN', [['have an advocate read the agreement', BRAND.orange, P(t, B.advocate - 0.4, B.advocate)]], { w: 680 });
  }
  return { from, to, keys, update, draw, words: ['advance', 'stops', 'checked', 'pay', 'written', 'engineer', 'defects', 'bank', 'receipt', 'advocate'] };
};
