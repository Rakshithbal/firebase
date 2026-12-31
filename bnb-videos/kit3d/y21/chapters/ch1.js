// Y21 chapter 1 — Skipping the soil test (S1_1–S1_6). Two plots side by side: "my neighbour built without one" (grey chips on the houses);
// "soil can change": firm ground under plot A, then the old pit / loose fill pocket and the SOFT band (red) appear in plot B; S1_4 a soil-core
// cylinder rises out of the tile beside plot B and its layers light up teal one by one ("what the ground can carry · how deep the firm layer is");
// "designed on a guess" (red); S1_5 "depends on the plot and the building" card; S1_6 drawing board + engineer helmet, headline "Test, don't guess".
// [VERIFY: when a soil test is needed for a house and what it should cover — engineer]
import { W, chip, note, TEAL, GREY, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { s2: tl.start('S1_2'), neigh: w('S1_2', 'neighbour'), too: w('S1_2', 'too'), change: w('S1_2', 'change'), next: w('S1_2', 'next'),
    s3: tl.start('S1_3'), firm: w('S1_3', 'firm'), loose: w('S1_3', 'loose'), oldpit: w('S1_3', 'pit'), soft: w('S1_3', 'soft'),
    s4: tl.start('S1_4'), test: w('S1_4', 'test'), carry: w('S1_4', 'carry'), deep: w('S1_4', 'deep'), guess: w('S1_4', 'guess'),
    s5: tl.start('S1_5'), plot: w('S1_5', 'plot'), size: w('S1_5', 'size'), s6: tl.start('S1_6'), before: w('S1_6', 'before'), slow: w('S1_6', 'slow') };
  const keys = [HOLD(from + 0.6, cam(K.houses, { s: 17, yaw: -0.2, fz: 8 })), HOLD(B.change - 0.4, cam(K.front, { s: 26, yaw: -0.05 })),
    HOLD(B.s3 + 0.4, cam(K.front, { s: 30, yaw: 0.12, fx: 16 })), HOLD(B.loose - 0.3, cam(K.blockB, { s: 40 })),
    HOLD(B.s4 + 0.3, cam(K.core, { s: 42, fx: 27, fz: 2.4 })), HOLD(B.guess - 0.2, cam(K.core, { s: 44, fx: 27, fz: 2.4, yaw: 0.5 })),
    HOLD(B.s5 + 0.3, cam(K.wide, { s: 15 })), HOLD(B.s6 + 0.3, cam(K.boards, { fx: 15.2, fy: 1.2, fz: 2.0, s: 54, yaw: -0.2 })), HOLD(to + 0.5, cam(K.boards, { fx: 15.2, fy: 1.2, fz: 2.0, s: 58, yaw: -0.05 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const soft = P(t, B.soft - 0.3, B.soft + 0.5); C.band.set(soft * (1 - 0.4 * P(t, B.s5, B.s5 + 1)), 0, 0, P(t, B.loose - 0.2, B.oldpit + 0.4));
    C.core.set(P(t, B.test - 0.4, B.test + 1.0), 3 * P(t, B.carry - 0.3, B.deep + 0.6), soft);
    C.drawing.set(P(t, B.before - 0.5, B.before + 0.3), P(t, B.before - 0.2, B.before + 0.6)); C.helmet.set(P(t, B.before + 0.2, B.before + 1.0), 18.3, 1.4);
    env.counter(1, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Skipping the soil test', from + 0.4);
    const n1 = P(t, B.neigh - 0.2, B.neigh + 0.2) * (1 - P(t, B.change - 0.3, B.change));
    chip(env, 'neighbour: no test', C.houses.A, n1, '#4A5F7A', 20, 24); chip(env, 'so I will too', C.houses.B, P(t, B.too - 0.3, B.too + 0.1) * (1 - P(t, B.change - 0.3, B.change)), '#4A5F7A', 20, 24);
    const pa = P(t, B.next - 0.3, B.next + 0.2) * (1 - P(t, B.loose - 0.5, B.loose - 0.2));
    chip(env, 'plot A', [7.6, 4, 6.6], pa, '#2F5F92', 20, 24); chip(env, 'plot B', [22.4, 4, 6.6], pa, '#2F5F92', 20, 24);
    chip(env, 'firm ground', [12.4, 4, 0.8], P(t, B.firm - 0.3, B.firm + 0.1) * (1 - P(t, B.loose - 0.5, B.loose - 0.2)), '#4A5F7A', 0, 24);
    const a3 = P(t, B.loose - 0.2, B.loose + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4));
    chip(env, 'loose fill · old pit', [24.6, 10, 4.4], a3, RED, 26, 24); chip(env, 'soft layer', [17.2, 4, 3.6], P(t, B.soft - 0.1, B.soft + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 0, 24);
    const a4 = P(t, B.test - 0.3, B.test + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'A SOIL TEST TELLS YOUR ENGINEER', [['what the ground can carry', INK], ['how deep the firm layer is', TEAL, P(t, B.deep - 0.4, B.deep)]]);
    chip(env, 'without it: a guess', C.core.seg(2), P(t, B.guess - 0.3, B.guess + 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, -60, 24, -150);
    const a5 = P(t, B.plot - 0.5, B.plot - 0.1) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a5, 'FULL SOIL INVESTIGATION?', [['depends on the plot', INK], ['and the size of the building', INK, P(t, B.size - 0.4, B.size)]], { sub: '[ask your engineer what your plot needs]' });
    const a6 = P(t, B.before - 0.4, B.before) * f;
    note(env, a6, 'ASK BEFORE THE DESIGN STARTS', [["Test, don't guess", BRAND.orange]], { sub: 'not after the pit is open' });
  }
  return { from, to, keys, update, draw, words: ['neighbour', 'change', 'firm', 'soft', 'test', 'carry', 'guess', 'before'] };
};
