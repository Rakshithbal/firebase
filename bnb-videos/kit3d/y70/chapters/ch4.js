// Y70 chapter 4 — Interest during the build (S4_1–S4_5). The glass interest meter by the vault fills one notch per stack released (a third release
// lands on "released"), while a ghost outline shows the full sanction it is NOT charged on. S4_2 the pre-EMI lane: small monthly blocks, then full EMI
// blocks after the last stage. S4_3 the other lane: full EMI blocks from the start. S4_4 a rent block and an interest block stack on one monthly bar and
// push it into red. S4_5 a teal monthly-budget card settles, the bar turns teal; a small card points to the EMI video.
// [VERIFY: interest is charged on the amount disbursed; pre-EMI vs full EMI during construction and when full EMIs start — bank / CA]
import { W, note, chip, TEAL, RED } from './_ui.js';
import { video, budget } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), surp: w('S4_1', 'surprises'), int: w('S4_1', 'interest'), rel: w('S4_1', 'released'), full: w('S4_1', 'full'), sanc: w('S4_1', 'sanction'),
    s2: tl.start('S4_2'), only: w('S4_2', 'only'), pre: w('S4_2', 'preemi'), later: w('S4_2', 'later'), s3: tl.start('S4_3'), away: w('S4_3', 'away'),
    s4: tl.start('S4_4'), rent: w('S4_4', 'rent'), int2: w('S4_4', 'interest'), once: w('S4_4', 'once'), s5: tl.start('S4_5'), opt: w('S4_5', 'option'), bud: w('S4_5', 'budget'), emi: w('S4_5', 'emi'), vid: w('S4_5', 'video') };
  const K = S.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.meter, { s: 46, yaw: -0.4, fx: 10.5, fy: 24, fz: 3.5 })), HOLD(B.int - 0.3, Object.assign({}, K.meter, { s: 48, yaw: -0.32, fx: 10.5, fy: 24, fz: 3.5 })),
    HOLD(B.rel + 0.8, Object.assign({}, K.meter, { s: 60, yaw: -0.22 })), HOLD(B.s2 - 0.2, Object.assign({}, K.meter, { s: 62, yaw: -0.14 })),
    HOLD(B.s2 + 1.0, Object.assign({}, K.lanes, { s: 38, yaw: -0.24 })), HOLD(B.s4 - 0.3, Object.assign({}, K.lanes, { s: 40, yaw: -0.12 })),
    HOLD(B.s4 + 0.9, Object.assign({}, K.monthly, { s: 52, yaw: -0.24 })), HOLD(B.s5 + 0.2, Object.assign({}, K.monthly, { s: 54, yaw: -0.16 })),
    HOLD(B.s5 + 1.4, Object.assign({}, K.monthly, { s: 40, yaw: -0.12, fx: 17, fy: 9, fz: 3 })), HOLD(to + 0.5, Object.assign({}, K.monthly, { s: 41, yaw: -0.04, fx: 17, fy: 9, fz: 3 }))];
  const inWin = (t) => t >= from && t < to;
  const tR = B.rel - 1.2;
  function update(t) {
    if (!inWin(t)) return;
    const u3 = P(t, tR, tR + 1.4);
    S.vault.set(1, P(t, tR - 0.5, tR) * (1 - P(t, tR + 1.2, tR + 1.7)), 0);
    S.stackGo(0, 1); S.stackGo(1, 1); S.stackGo(2, u3, { glow: U.bump(t, tR + 1.4, 0.5) }); S.stackGo(3, 0);
    S.house.set(5); S.own.set(1, S.rail.pad(0.18), { count: 2.5 }); S.tray.set(1, [1, 1, 1, 1]);
    S.rail.set({ k: 1, st: [2, 2, u3 >= 1 ? 2 : 1, 0], lamp: [1, 1, P(t, tR + 1.2, tR + 1.6), 0] });
    S.meter.set(P(t, from + 0.2, from + 0.9), 2 + P(t, tR + 0.9, tR + 1.6), P(t, B.full - 0.3, B.full + 0.3) * (1 - P(t, B.s2, B.s2 + 0.5)), U.bump(t, tR + 1.5, 0.6));
    const lanesOut = 1 - P(t, B.s4 - 0.3, B.s4 + 0.2);
    S.lanes.set([P(t, B.s2 - 0.2, B.s2 + 0.3) * lanesOut, P(t, B.s3 - 0.3, B.s3 + 0.2) * lanesOut], [P(t, B.s2, B.later + 0.4), P(t, B.s3, B.away + 0.2)],
      { split: 6, glow: [U.bump(t, B.pre + 0.2, 0.6), U.bump(t, B.away + 0.2, 0.6)] });
    const fit = P(t, B.bud - 0.3, B.bud + 0.3);
    S.monthly.set(P(t, B.s4 - 0.1, B.s4 + 0.4), [P(t, B.rent - 0.2, B.rent + 0.3), P(t, B.int2 - 0.2, B.int2 + 0.3), 1 - fit > 0.5 ? P(t, B.once - 0.5, B.once) : 0],
      { red: P(t, B.once - 0.4, B.once + 0.1) * (1 - fit), teal: fit, lens: [4.0, 4.4, 3.4 * (1 - fit) + 0.4] });
    const bc = G.cards[0]; bc.paint('bud', budget); bc.set(P(t, B.bud - 0.5, B.bud) * (1 - P(t, to - 0.6, to)), [24.2, 7.6, 4.4], { w: 5.6, h: 5.6, rotY: -0.25, tilt: -0.12, color: '#1B5550' });
    const vc = G.cards[1]; vc.paint('vid', video); vc.set(P(t, B.emi - 0.5, B.emi) * (1 - P(t, to - 0.4, to)), [7.6, 7.6, 4.4], { w: 5.2, h: 5.2, rotY: 0.22, tilt: -0.12, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Interest during the build', from + 0.4);
    note(env, P(t, B.int - 0.4, B.int) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WHAT SURPRISES MANY', [['interest on what\u2019s released', BRAND.orange], ['not the full sanction', INK, P(t, B.full - 0.4, B.full)]], { sub: 'usually \u00B7 [confirm with your bank]' });
    chip(env, 'interest', S.meter.level(0.5), P(t, B.rel, B.rel + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 10, 24);
    chip(env, 'full sanction', S.meter.top(0.4), P(t, B.full, B.full + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), '#51607A', 10, 22);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'TWO WAYS DURING THE BUILD', [['pre-EMI: interest only', BRAND.orange], ['or full EMIs straight away', INK, P(t, B.away - 0.6, B.away)]], { sub: 'depends on your loan \u00B7 [confirm with your bank / a CA]' });
    chip(env, 'pre-EMI', S.lanes.at(0, 2, 1.2), P(t, B.pre - 0.1, B.pre + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 22);
    chip(env, 'full EMI later', S.lanes.at(0, 8, 2.6), P(t, B.later - 0.2, B.later + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), '#51607A', 10, 22);
    chip(env, 'full EMIs from the start', S.lanes.at(1, 4, 2.6), P(t, B.away - 0.3, B.away + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), '#51607A', 10, 22);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'LIVING IN A RENTED HOME?', [['rent + interest', '#FF8A7A'], ['at once', INK, P(t, B.once - 0.4, B.once)]], { kc: '#FF8A7A' });
    chip(env, 'rent', S.monthly.at(0), P(t, B.rent, B.rent + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), '#51607A', 10, 22);
    chip(env, 'interest', S.monthly.at(1), P(t, B.int2, B.int2 + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), P(t, B.once - 0.4, B.once) > 0.5 ? RED : BRAND.orange, 10, 22);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'ASK WHICH OPTION YOU HAVE', [['put it in your monthly budget', '#7FE0D6', P(t, B.bud - 0.5, B.bud)]], { kc: TEAL, sub: 'how EMIs work: see our EMI video' });
  }
  return { from, to, keys, update, draw, words: ['surprises', 'interest', 'released', 'sanction', 'preemi', 'later', 'away', 'rent', 'once', 'budget', 'emi'] };
};
