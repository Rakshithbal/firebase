// Y42 chapter 5 — Tracking (S5_1–S5_6). Small coin-discs leak from the money stack in many directions with no record (red) and the stack runs
// empty. S5_3 rewind: a 3D ledger opens with blank rows "date · for · paid to · how" and a row drops in per payment; S5_4 planned vs spent bar
// pairs grow per stage; S5_5 one stage edges past its line in red, then "simpler finish" brings it back (teal); S5_6 bills and slips clip on.
// [VERIFY: none (process advice only)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), s2: tl.start('S5_2'), pieces: w('S5_2', 'pieces'), sand: w('S5_2', 'sand'), labour: w('S5_2', 'labour'), plumber: w('S5_2', 'plumber'), record: w('S5_2', 'record'), runs: w('S5_2', 'runs'),
    s3: tl.start('S5_3'), tracker: w('S5_3', 'tracker'), date: w('S5_3', 'date'), forw: w('S5_3', 'for', 1), paid: w('S5_3', 'paid'), how: w('S5_3', 'how'),
    s4: tl.start('S5_4'), week: w('S5_4', 'week'), planned: w('S5_4', 'planned'), spent: w('S5_4', 'spent'), s5: tl.start('S5_5'), over: w('S5_5', 'over'), early: w('S5_5', 'early'), adjust: w('S5_5', 'adjust'), simpler: w('S5_5', 'simpler'),
    s6: tl.start('S5_6'), bills: w('S5_6', 'bills'), match: w('S5_6', 'match') };
  const keys = [HOLD(from + 0.6, cam(K.money, { s: 30, yaw: -0.45 })), HOLD(B.pieces - 0.2, cam(K.money, { s: 24, yaw: -0.2, fx: 20.5, fy: 19, fz: 2.5 })),
    HOLD(B.s3 + 0.3, cam(K.ledger, { yaw: -0.3, fx: 13 })), HOLD(B.date - 0.2, cam(K.ledger, { s: 50, fx: 13, fz: 2.6 })),
    HOLD(B.s4 + 0.2, cam(K.bars, { yaw: 0.05 })), HOLD(B.over - 0.2, cam(K.bars, { s: 64, yaw: 0.3, fx: 23.5 })),
    HOLD(B.s6 + 0.2, cam(K.ledger, { s: 40, fx: 17, yaw: 0.15 })), HOLD(to + 0.5, cam(K.ledger, { s: 42, fx: 17, yaw: -0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s3 - 0.3, B.s3 + 0.5);
    S.house.set(2.25);
    S.leak.set(P(t, B.pieces - 0.2, B.runs) * (1 - rw));
    S.money.set((0.8 - 0.78 * P(t, B.pieces, B.runs)) * (1 - rw) + 0.7 * rw, 'red', P(t, B.record, B.runs) * (1 - rw), null, 1);
    const la = P(t, B.tracker - 0.4, B.tracker + 0.3); S.ledger.set(la);
    const n = [B.date, B.forw, B.paid, B.how].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0) + 3 * P(t, B.how + 0.6, B.s4 + 1);
    S.ledger.redraw('l' + Math.round(n * 8), n);
    const g = P(t, B.planned - 0.6, B.spent + 0.6), ov = P(t, B.over - 0.4, B.over + 0.5) * (1 - P(t, B.simpler - 0.2, B.simpler + 0.8));
    S.bars.set(P(t, B.s4 - 0.3, B.s4 + 0.4), [0.9, 0.95, 0.8 + 0.42 * ov + 0.15 * (1 - P(t, B.over - 0.4, B.over)), 0.5, 0.25].map((v, i) => v * U.easeOut(P(g, i * 0.12, i * 0.12 + 0.5))),
      [null, null, ov > 0.05 ? ['red', ov] : ['teal', P(t, B.simpler, B.simpler + 0.6)], null, null]);
    S.slip.set(P(t, B.bills - 0.3, B.bills + 1.2));
    env.counter(5, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s3 - 0.3, B.s3);
    env.chapterCard(t, 5, 'Tracking', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE FIVE', [["not tracking what's been spent", '#FFD2CA']], { w: 640 });
    note(env, P(t, B.pieces - 0.4, B.pieces) * (1 - rw), 'MONEY GOES OUT IN SMALL PIECES', [['sand · labour · a part payment', INK], ['no record: over budget, found too late', '#FFD2CA', P(t, B.record - 0.4, B.record)]], { w: 720 });
    chip(env, 'no record', S.money.top(), P(t, B.record - 0.2, B.record + 0.2) * (1 - rw), RED, 30, 26);
    note(env, P(t, B.tracker - 0.4, B.tracker) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ONE SIMPLE TRACKER', [['notebook or phone', INK], ['date · for · paid to · how', TEAL, P(t, B.date - 0.4, B.date)]]);
    note(env, P(t, B.week - 0.5, B.week - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ONCE A WEEK', [['planned vs spent, for each stage', INK]], { w: 620 });
    chip(env, 'planned', S.bars.top(0), P(t, B.planned - 0.2, B.planned + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#4A5F7A', 10, 22, -16);
    chip(env, 'running over', S.bars.top(2), P(t, B.over - 0.1, B.over + 0.3) * (1 - P(t, B.simpler - 0.3, B.simpler)), RED, 50, 24);
    chip(env, 'simpler finish', S.bars.top(2), P(t, B.simpler - 0.1, B.simpler + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 50, 24);
    note(env, P(t, B.early - 0.5, B.early - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'SEE IT EARLY', [['while you can still adjust', TEAL]]);
    note(env, P(t, B.bills - 0.5, B.bills - 0.1) * f, 'BILLS + DELIVERY SLIPS', [['keep them with the tracker', INK], ['match them before you pay', BRAND.orange, P(t, B.match - 0.4, B.match)]]);
  }
  return { from, to, keys, update, draw, words: ['pieces', 'record', 'tracker', 'date', 'week', 'planned', 'spent', 'early', 'adjust', 'bills', 'match'] };
};
