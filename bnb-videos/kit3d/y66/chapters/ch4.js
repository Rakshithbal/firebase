// Y66 chapter 4 — Edges (S4_1–S4_3). The samples sink away and an edge strip rises on a stand (a sharp bar in front, a rounded bar behind). A heavy steel
// vessel swings and taps the sharp edge on "chip": fragments fly, a red notch (S4_1). The strip turns 180° on "rounded" (teal edge glow); the same tap on the
// rounded edge only leaves a teal pulse; the "repairable?" board rises on "repaired" (S4_2). On S4_3 the camera moves to the counter: a chopping board slides
// on beside the hob ("use a chopping board").
// [VERIFY: both can chip; rounded edges usually chip less than sharp ones; chip repair; not cutting directly on the counter — supplier]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, E = C.edge;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { edges: w('S4_1', 'edges'), hard: w('S4_1', 'hard'), heavy: w('S4_1', 'heavy'), sharp: w('S4_1', 'sharp'), chip: w('S4_1', 'chip'), either: w('S4_1', 'either'),
    s2: tl.start('S4_2'), rounded: w('S4_2', 'rounded'), less: w('S4_2', 'less'), ask: w('S4_2', 'ask'), shapes: w('S4_2', 'shapes'), repaired: w('S4_2', 'repaired'),
    s3: tl.start('S4_3'), cut: w('S4_3', 'cut'), board: w('S4_3', 'chopping'), knife: w('S4_3', 'knife') };
  const tap1 = B.chip - 0.72, tap2 = B.less - 0.72;   // a tap = 1.2 s swing, hits at 0.6 of it
  const keys = [HOLD(from + 0.6, cam(K.edge, { s: 52, yaw: -0.5, pitch: 0.9, fz: 1.8 })), HOLD(B.heavy - 0.3, cam(K.edge, { s: 70, yaw: -0.72, pitch: 0.8, fx: 13.5, fy: 7 })),
    HOLD(B.s2 + 0.1, cam(K.edge, { s: 70, yaw: -0.62, pitch: 0.8, fx: 13.5, fy: 7 })), HOLD(B.ask - 0.2, cam(K.edge, { s: 54, yaw: -0.3, pitch: 0.95, fx: 18, fy: 10, fz: 2.0 })),
    HOLD(B.s3 + 0.2, cam(K.counter, { s: 44, yaw: -0.3, pitch: 1.0, fx: 11, fy: 32, fz: 2.4 })), HOLD(to + 0.4, cam(K.counter, { s: 46, yaw: -0.22, pitch: 1.0, fx: 11, fy: 32, fz: 2.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const sv = 1 - P(t, from, from + 0.9); S.forEach((s) => s.set({ show: sv }));
    const tp = t < tap2 - 0.2 ? P(t, tap1, tap1 + 1.2) : P(t, tap2, tap2 + 1.2);
    const hit1 = tap1 + 0.72, hit2 = tap2 + 0.72;
    E.set({ show: P(t, from + 0.4, from + 1.4), turn: P(t, B.rounded - 0.3, B.rounded + 0.9), vessel: P(t, B.heavy - 0.6, B.heavy) * (1 - P(t, B.ask, B.ask + 0.5)), tap: tp,
      chip: P(t, hit1, hit1 + 0.1) * (1 - P(t, B.rounded - 0.3, B.rounded + 0.2)), frag: P(t, hit1, hit1 + 0.9), bump: P(t, hit2, hit2 + 0.6),
      edgeGlow: U.win(t, B.sharp - 0.2, hit1 + 1.0, 0.3) + U.win(t, B.rounded + 0.6, B.ask, 0.3), edgeCol: t > B.rounded ? TEAL : RED });
    C.repairBoard.set(P(t, B.repaired - 0.5, B.repaired + 0.3) * (1 - P(t, B.s3, B.s3 + 0.6)));
    C.counter.set({ board: P(t, B.board - 0.5, B.board + 0.3), t });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Edges', from + 0.4);
    note(env, P(t, B.hard - 0.4, B.hard) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BOTH ARE HARD', [['a heavy knock on a thin or sharp edge', INK], ['can chip either one', RED, P(t, B.chip - 0.3, B.chip)]], { w: 720 });
    chip(env, 'sharp edge', E.front(1.5), P(t, B.sharp - 0.1, B.sharp + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, 60, 24);
    note(env, P(t, B.rounded - 0.5, B.rounded - 0.1) * (1 - P(t, B.ask - 0.3, B.ask)), 'USUALLY CHIPS LESS', [['a slightly rounded edge', TEAL]], { w: 600 });
    chip(env, 'rounded edge', E.front(1.5), P(t, B.rounded + 0.9, B.rounded + 1.2) * (1 - P(t, B.ask - 0.3, B.ask)), TEAL, 60, 24);
    note(env, P(t, B.ask - 0.3, B.ask + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ASK THE SUPPLIER', [['which edge shapes?', INK], ['can small chips be repaired?', INK, P(t, B.repaired - 0.6, B.repaired - 0.2)]], { w: 640 });
    note(env, P(t, B.cut - 0.4, B.cut) * f, 'DON\'T CUT ON THE COUNTER', [['use a chopping board', TEAL, P(t, B.board - 0.4, B.board)], ['for the counter and your knife', INK, P(t, B.knife - 0.6, B.knife - 0.2)]], { w: 660 });
  }
  return { from, to, keys, update, draw, words: ['edges', 'hard', 'heavy', 'sharp', 'chip', 'rounded', 'less', 'shapes', 'repaired', 'cut', 'chopping', 'board', 'knife'] };
};
