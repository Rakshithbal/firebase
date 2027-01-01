// Y54 chapter 5 — Planning (S5_1–S5_5). A monthly budget tray (= income) rises at the front of the tile: "fit the EMI to your life". S5_2 fixed expenses,
// the emergency block, school fees and running the house drop in; the EMI block slides into its slot and fits with teal space left. S5_3 "a floating rate
// can rise": the gauge needle climbs, the EMI grows, overfills and pushes the emergency block off the tray (red), then resets. S5_4 a "watch next:
// construction loans" card. S5_5 the EMI tries a few versions and the repayment-schedule card fills with blank rows.
// [VERIFY: budgeting guidance wording; construction loans may be released in stages — bank / CA]
import { W, note, chip, TEAL, RED } from './_ui.js';
import { video, schedule } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, E, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), life: w('S5_1', 'life'), round: w('S5_1', 'round'), s2: tl.start('S5_2'), income: w('S5_2', 'income'), fixed: w('S5_2', 'fixed'), emer: w('S5_2', 'emergencies'),
    school: w('S5_2', 'school'), house: w('S5_2', 'house'), run: w('S5_2', 'running'), loan: w('S5_4', 'loan'), float: w('S5_3', 'floating'), s3: tl.start('S5_3'), rise: w('S5_3', 'rise'), s4: tl.start('S5_4'), stages: w('S5_4', 'stages'), video: w('S5_4', 'video'),
    s5: tl.start('S5_5'), versions: w("S5_5", "versions"), ask: w("S5_5", "ask"), sched: w('S5_5', 'schedule') };
  const K = E.cams, CARD = [22.5, 12.5, 4.8];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.budget, { s: 44.8, yaw: -0.3 })), HOLD(B.s2 - 0.2, Object.assign({}, K.budget, { s: 46.4, yaw: -0.18 })),
    HOLD(B.fixed + 0.6, Object.assign({}, K.budget, { s: 54.4, yaw: -0.25, fx: 12 })), HOLD(B.house + 1.0, Object.assign({}, K.budget, { s: 52.8, yaw: -0.1, fx: 14 })),
    HOLD(B.s3 + 0.8, { s: 33.6, yaw: -0.3, pitch: 1.0, tx: 1120, ty: 600, fx: 15, fy: 13, fz: 3 }), HOLD(B.loan - 0.2, { s: 33.6, yaw: -0.18, pitch: 1.0, tx: 1120, ty: 600, fx: 15, fy: 13, fz: 3 }),
    HOLD(B.loan + 1.0, { s: 60.8, yaw: -0.2, pitch: 1.05, tx: 1200, ty: 560, fx: CARD[0] - 1, fy: CARD[1] - 2, fz: 3.8 }), HOLD(B.s5 - 0.2, { s: 62.4, yaw: -0.05, pitch: 1.05, tx: 1200, ty: 560, fx: CARD[0] - 1, fy: CARD[1] - 2, fz: 3.8 }),
    HOLD(B.s5 + 1.2, Object.assign({}, K.budget, { s: 43.2, yaw: -0.25, fx: 16, fy: 9, fz: 2.4 })), HOLD(to + 0.5, Object.assign({}, K.budget, { s: 43.2, yaw: -0.1, fx: 16, fy: 9, fz: 2.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const over = U.easeInOut(P(t, B.float - 0.2, B.float + 1.0)) * (1 - U.easeInOut(P(t, B.loan, B.loan + 0.8)));
    const vers = P(t, B.versions - 0.3, B.versions + 2.4), wob = vers > 0 && vers < 1 ? 0.9 * Math.sin(vers * Math.PI * 3) * Math.sin(vers * Math.PI) : 0;
    const emiLen = 4.2 + 4.8 * over + wob, spill = P(t, B.float + 0.6, B.float + 1.2) * (1 - P(t, B.loan, B.loan + 0.7));
    E.budget.set(P(t, B.s1 - 0.2, B.s1 + 0.5), [P(t, B.fixed - 0.3, B.fixed + 0.3), P(t, B.school - 0.3, B.school + 0.3), P(t, B.run - 0.3, B.run + 0.3), P(t, B.house - 0.2, B.house + 0.5), P(t, B.emer - 0.3, B.emer + 0.3)],
      { emiLen, spill, red: over, glow: U.bump(t, B.house + 0.5, 0.4), freeA: P(t, B.house + 0.4, B.house + 0.8) * (1 - over) });
    E.gauges[0].set(P(t, B.s3 - 0.4, B.s3 + 0.2) * (1 - P(t, B.loan + 0.4, B.loan + 1.0)), -0.5 + 1.2 * U.easeInOut(P(t, B.float - 0.2, B.rise + 0.4)), U.bump(t, B.rise + 0.2, 0.5));
    const vc = G.cards[5]; vc.paint('v', video); vc.set(P(t, B.loan + 0.2, B.loan + 0.8) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)), CARD, { w: 4.6, h: 4.6, rotY: -0.15, tilt: -0.1, color: '#20324A' });
    const sc = G.cards[0]; const n = Math.round(8 * P(t, B.ask, B.sched + 0.6)); sc.paint('s' + n, schedule(n));
    sc.set(P(t, B.ask - 0.6, B.ask) * (1 - P(t, to - 0.5, to)), [19.5, 9.8, 5.2], { w: 5.0, h: 5.0, rotY: -0.2, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Planning', from + 0.4);
    note(env, P(t, B.life - 0.5, B.life) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BEFORE YOU SIGN', [['fit the EMI to your life', BRAND.orange], ['not the other way round', INK, P(t, B.round - 0.5, B.round)]], { w: 620 });
    chip(env, 'monthly income', E.budget.end(), P(t, B.income - 0.2, B.income + 0.2) * (1 - P(t, B.emer - 0.3, B.emer)), '#7D7770', 20, 24, -60);
    note(env, P(t, B.fixed - 0.4, B.fixed) * (1 - P(t, B.s3 - 0.3, B.s3)), 'START WITH', [['income + fixed expenses', INK], ['leave room for emergencies', '#7FE0D6', P(t, B.emer - 0.4, B.emer)]], { w: 640, sub: 'school fees \u00B7 running the house' });
    chip(env, 'EMI', E.budget.at(3, 0.5), P(t, B.house + 0.3, B.house + 0.6) * (1 - P(t, B.loan + 0.8, B.loan + 1.2)), BRAND.orange, 20, 26);
    [['fixed expenses', 0, B.fixed, 20], ['school fees', 1, B.school, 70], ['running the house', 2, B.run, 20], ['emergency', 4, B.emer, 70]].forEach(([s, i, t0, dy]) =>
      chip(env, s, E.budget.at(i, 0.2), P(t, t0 + 0.1, t0 + 0.4) * (1 - P(t, B.float - 0.4, B.float)), i === 4 ? TEAL : '#7D7770', dy, 20));
    chip(env, 'room left', E.budget.freeAt(), P(t, B.house + 0.6, B.house + 1.0) * (1 - P(t, B.float - 0.3, B.float)), TEAL, 30, 24);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.loan - 0.3, B.loan)), 'REMEMBER', [['a floating rate can rise', '#FF8A7A']], { kc: '#FF8A7A', sub: 'no room left = trouble' });
    chip(env, 'emergency pushed out', E.budget.at(4, 0.2), P(t, B.float + 1.1, B.float + 1.4) * (1 - P(t, B.loan - 0.3, B.loan)), RED, 30, 24);
    note(env, P(t, B.loan - 0.1, B.loan + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'IF YOU\u2019RE BUILDING', [['the loan may come in stages', BRAND.orange, P(t, B.stages - 0.5, B.stages)]], { w: 640, sub: 'our construction loan video explains how' });
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'THEN', [['try a few versions', INK], ['ask for the full schedule', '#7FE0D6', P(t, B.sched - 0.5, B.sched)]], { sub: '[your bank]' });
  }
  return { from, to, keys, update, draw, words: ['life', 'income', 'fixed', 'emergencies', 'floating', 'rise', 'stages', 'construction', 'versions', 'schedule'] };
};
