// Y64 chapter 4 — Which sand for which job (S4_1–S4_4). Three job boards rise at the back of the tile: CONCRETE · MASONRY · PLASTER, and a small slab,
// a brick wall and a plastered panel build behind them. Each board's blank tag "[sand type] from your engineer" fades in; the plaster board gets the
// one orange idea ("finer, cleaner"). Both heaps slide in at the sides ("either can work · if the quality suits"). The mistake: one heap pours into
// all three (red arcs). The fix: three separate small heaps on teal rings under the boards, tags tick teal.
// [VERIFY: different jobs may need different sand; plaster often finer/cleaner; both types usable for each job if quality suits — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), three: w('S4_1', 'three'), concrete: w('S4_1', 'concrete'), masonry: w('S4_1', 'masonry'), plaster: w('S4_1', 'plaster'),
    s2: tl.start('S4_2'), different: w('S4_2', 'different'), plaster2: w('S4_2', 'plaster'), finer: w('S4_2', 'finer'), concrete2: w('S4_2', 'concrete'), stone: w('S4_2', 'stone'),
    s3: tl.start('S4_3'), each: w('S4_3', 'each'), quality: w('S4_3', 'quality'),
    s4: tl.start('S4_4'), one: w('S4_4', 'one'), habit: w('S4_4', 'habit'), name: w('S4_4', 'name'), each2: w('S4_4', 'each') };
  const BX = [6.5, 15, 23.5], BY = 26, BUILDY = 33, HY = 21.2, ONE = [15, 13];
  const keys = [HOLD(from + 0.6, Object.assign({}, K.jobs, { s: 28, fy: 24, yaw: -0.55 })), HOLD(B.concrete - 0.2, Object.assign({}, K.jobs, { s: 40, yaw: -0.3 })),
    HOLD(B.s2 + 0.2, Object.assign({}, K.jobs, { s: 45, fy: 26, fz: 3.0, yaw: -0.2 })), HOLD(B.plaster2 - 0.3, Object.assign({}, K.jobs, { s: 81, fx: BX[2], fy: 27, fz: 2.6, yaw: -0.3 })),
    HOLD(B.concrete2 - 0.2, Object.assign({}, K.jobs, { s: 81, fx: BX[0], fy: 27, fz: 2.6, yaw: -0.2 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.summary, { s: 34, fy: 19, yaw: -0.35 })), HOLD(B.s4 + 0.2, Object.assign({}, K.summary, { s: 35, fy: 19, yaw: -0.2 })),
    HOLD(B.name - 0.2, Object.assign({}, K.jobs, { s: 39, fy: 24, fz: 2.0, yaw: -0.3 })), HOLD(to + 0.5, Object.assign({}, K.jobs, { s: 41, fy: 24, fz: 2.0, yaw: -0.15 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const jt = [B.concrete, B.masonry, B.plaster], fix = P(t, B.name - 0.3, B.name + 0.3), tag = P(t, B.different - 0.3, B.different + 0.3);
    S.jobBoards.forEach((b, i) => { b.set(P(t, jt[i] - 0.5, jt[i] + 0.1), BX[i], BY, 0, i === 2 ? P(t, B.finer - 0.2, B.finer + 0.2) * (1 - P(t, B.concrete2 - 0.3, B.concrete2)) : 0, BRAND.orange);
      b.redraw('j' + Math.round(tag * 10) + (fix > 0.5 ? 'ok' : ''), tag, fix > 0.5 ? 'ok' : 0); });
    S.builds.forEach((b, i) => b.set(P(t, jt[i] - 0.2, jt[i] + 0.8), BX[i], BUILDY));
    // both heaps can be used (S4_3): they slide in at the sides, then leave for the "one heap" mistake
    const both = P(t, B.s3 - 0.4, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.4, B.s4));
    S.heapR.set(both, 5.5, 14); S.heapM.set(both, 24.5, 14);
    // one heap for everything (red), then three heaps (teal)
    const one = P(t, B.s4 - 0.3, B.s4 + 0.2) * (1 - P(t, B.name - 0.4, B.name));
    S.dump1.set(one, ...ONE, 0, 1, P(t, B.one - 0.2, B.one + 0.2));
    S.arcs.forEach((a, i) => a.set(one, [ONE[0], ONE[1], 2.2], [BX[i], BY - 1.2, 1.4], P(t, B.one - 0.1 + i * 0.2, B.one + 0.5 + i * 0.2), 5));
    S.jobHeaps.forEach((h, i) => h.set(P(t, B.name - 0.2 + i * 0.15, B.name + 0.3 + i * 0.15), BX[i], HY));
    S.jobRings.forEach((r, i) => r.set(P(t, B.name + i * 0.15, B.name + 0.5 + i * 0.15), BX[i], HY));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Which sand for which job', from + 0.4);
    note(env, P(t, B.three - 0.4, B.three) * (1 - P(t, B.s2 - 0.3, B.s2)), 'ON A HOUSE', [['three main jobs for sand', INK], ['concrete · masonry · plaster', BRAND.orange, P(t, B.plaster - 0.3, B.plaster)]], { w: 600 });
    note(env, P(t, B.different - 0.4, B.different) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EACH JOB', [['may need a different sand', INK]], { w: 560 });
    chip(env, 'often finer, cleaner', S.jobBoards[2].top(), P(t, B.finer, B.finer + 0.3) * (1 - P(t, B.concrete2 - 0.4, B.concrete2 - 0.1)), BRAND.orange, 10, 24);
    chip(env, 'works with stone + cement', S.jobBoards[0].top(), P(t, B.stone - 0.3, B.stone) * (1 - P(t, B.s3 - 0.4, B.s3 - 0.1)), '#3E4856', 10, 24);
    note(env, P(t, B.s3 - 0.3, B.s3 + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'EITHER TYPE', [['river sand or M-sand can work', INK], ['if the quality suits the job', BRAND.orange, P(t, B.quality - 0.3, B.quality)]], { w: 620 });
    note(env, P(t, B.one - 0.4, B.one) * (1 - P(t, B.name - 0.4, B.name)), 'BY HABIT', [['one heap for everything', '#FFD2CA']], { kc: '#FF8A7A', w: 560 });
    chip(env, 'one heap for every job', S.dump1.top(), P(t, B.one + 0.2, B.one + 0.5) * (1 - P(t, B.name - 0.5, B.name - 0.2)), RED, 10, 24);
    note(env, P(t, B.name - 0.4, B.name) * f, 'ASK YOUR ENGINEER', [['to name the sand', TEAL], ['for each job', INK, P(t, B.each2 - 0.3, B.each2)]], { w: 540 });
  }
  return { from, to, keys, update, draw, words: ['concrete', 'masonry', 'plaster', 'different', 'finer', 'cleaner', 'quality', 'habit', 'name'] };
};
