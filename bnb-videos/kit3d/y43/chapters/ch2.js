// Y43 chapter 2 — Inputs (S2_1–S2_4). The SAMPLE bar schedule comes forward; its blank rows light one by one with "diameter · length · number";
// "from your engineer". A tape measure runs along a long bar ("cutting length · from the schedule"); a lap + bend pair: the extra length glows orange
// ("overlaps + bends add steel"). Two diameters merged into one row flash red, then split into two teal rows.
// [VERIFY: inputs come from the bar bending schedule; cutting length includes laps and bends — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), three: w('S2_1', 'three'), dia: w('S2_1', 'diameter'), len: w('S2_1', 'length'), many: w('S2_1', 'many'), s2: tl.start('S2_2'), sched: w('S2_2', 'schedule'),
    every: w('S2_2', 'every'), s3: tl.start('S2_3'), cut: w('S2_3', 'cutting'), room: w('S2_3', 'room'), over: w('S2_3', 'overlaps'), bends: w('S2_3', 'bends'), add: w('S2_3', 'add'),
    s4: tl.start('S2_4'), sep: w('S2_4', 'separately'), mix: w('S2_4', 'mixing'), line: w('S2_4', 'line'), wrong: w('S2_4', 'wrong'), total: w('S2_4', 'total') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.schedule, { s: 52, yaw: -0.35 })), HOLD(B.dia - 0.3, K.schedule), HOLD(B.s2 + 0.2, Object.assign({}, K.schedule, { s: 70, yaw: -0.05 })),
    HOLD(B.cut - 0.3, K.tape), HOLD(B.over - 0.5, K.lap), HOLD(B.add + 0.4, Object.assign({}, K.lap, { s: 58, yaw: -0.1, fx: 13 })),
    HOLD(B.s4 + 0.1, Object.assign({}, K.schedule, { s: 66, yaw: -0.25 })), HOLD(to + 0.6, Object.assign({}, K.schedule, { s: 70, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const away = P(t, B.cut - 0.8, B.cut - 0.2), back = P(t, B.s4 - 0.6, B.s4);
    const lit = t < B.s4 ? P(t, B.dia - 0.3, B.dia) + P(t, B.len - 0.3, B.len) + P(t, B.many - 0.3, B.many) + P(t, B.every - 0.3, B.every + 0.4) : 2;
    C.schedule.set(P(t, from, B.s1 + 0.4) * (1 - away) + back, { lit, merged: P(t, B.mix - 0.3, B.mix + 0.1), split: P(t, B.total + 0.2, B.total + 1.0) }, [15, 13]);
    C.longBar.set(P(t, B.cut - 0.7, B.cut - 0.1) * (1 - P(t, B.over - 0.9, B.over - 0.5)), P(t, B.cut, B.room + 0.4));
    C.lap.set(P(t, B.over - 0.7, B.over - 0.2) * (1 - P(t, B.s4 - 0.7, B.s4 - 0.2)), P(t, B.over, B.bends + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The inputs', from + 0.4);
    const a1 = P(t, B.three - 0.3, B.three + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2));
    note(env, a1, 'FOR EACH BAR TYPE, ENTER', [['diameter \u00B7 length \u00B7 number', INK, P(t, B.dia - 0.3, B.dia)], ['of bars', '#FFE3CC', P(t, B.many - 0.3, B.many)]]);
    const a2 = P(t, B.sched - 0.4, B.sched) * (1 - P(t, B.cut - 0.9, B.cut - 0.5));
    note(env, a2, 'TAKE ALL THREE FROM', [["your engineer's bar schedule", BRAND.orange], ['every bar in the structure', INK, P(t, B.every - 0.3, B.every)]]);
    chip(env, 'from the schedule', C.longBar.end, P(t, B.cut + 0.2, B.cut + 0.5) * (1 - P(t, B.over - 0.9, B.over - 0.5)), '#2F5F92', 40, 24);
    const a3 = P(t, B.cut - 0.3, B.cut + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'USE THE CUTTING LENGTH', [['not just the room size', INK, P(t, B.room - 0.3, B.room)], ['overlaps + bends add steel', BRAND.orange, P(t, B.over - 0.3, B.over)]]);
    const ca = 1 - P(t, B.s4 - 0.7, B.s4 - 0.3);
    chip(env, 'overlap', C.lap.lapPt, P(t, B.over, B.over + 0.3) * ca, BRAND.orange, 20, 24);
    chip(env, 'bend', C.lap.bendPt, P(t, B.bends, B.bends + 0.3) * ca, BRAND.orange, 10, 24);
    const a4 = P(t, B.s4 - 0.2, B.s4 + 0.2) * f, fixOut = P(t, B.total + 0.15, B.total + 0.4), fixIn = P(t, B.total + 0.4, B.total + 0.7);
    note(env, a4 * (1 - fixOut), 'ENTER EACH DIAMETER SEPARATELY', [['two sizes in one line', RED, P(t, B.mix - 0.3, B.mix)], ['= a wrong total', RED, P(t, B.wrong - 0.3, B.wrong)]], { w: 660 });
    note(env, a4 * fixIn, 'ENTER EACH DIAMETER SEPARATELY', [['one line for each diameter', TEAL], ['each size on its own row', INK]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['three', 'diameter', 'length', 'schedule', 'cutting', 'overlaps', 'bends', 'separately', 'mixing', 'wrong'] };
};
