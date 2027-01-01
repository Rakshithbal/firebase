// Y62 part 0 — OPENING (0 – S1_1). L1 the house cut-away rises on the tile and the pipe runs draw themselves through the walls (orange hot, blue cold,
// grey outdoor, brown drainage), "hidden once plastered"; L2 a "Which is best?" board rises with three blank name chips; L3 it flashes red on "best" /
// "wrong"; L4 it spins and comes back orange "Which goes where?"; L5 back on the house: the runs glow one by one on their words (hot · cold · outdoor),
// then the title card "CPVC · uPVC · PPR". [VERIFY: none — no claims]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPipes = w('L1', 'pipes'), tPlast = w('L1', 'plastered'), L2 = tl.start('L2'), tNames = w('L2', 'names'), L3 = tl.start('L3'), tBest = w('L3', 'best'), tWrong = w('L3', 'wrong');
  const L4 = tl.start('L4'), tWhere = w('L4', 'where'), L5 = tl.start('L5'), tHot = w('L5', 'hot'), tCold = w('L5', 'cold'), tOut = w('L5', 'outdoor'), tJoint = w('L5', 'joints'), tTest = w('L5', 'test');
  const TITLE = tl.end('L5') - 2.3;
  const keys = [HOLD(0, cam(K.wide, { s: 13.5, yaw: -0.5 })), HOLD(tPipes + 0.2, cam(K.house, { s: 21, yaw: -0.3 })), HOLD(L2 + 0.2, cam(K.board, { s: 80, yaw: -0.2 })),
    HOLD(L4 + 0.1, cam(K.board, { s: 86, yaw: -0.05 })), HOLD(L5 + 0.3, cam(K.house, { s: 26, yaw: -0.18, fz: 9 })), HOLD(TITLE, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.4, cam(K.wide, { s: 15.5, yaw: -0.24 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.house.set(P(t, 0.15, 1.6)); const d = P(t, tPipes - 0.6, tPipes + 2.6);
    C.lines.hot.set(d); C.lines.cold.set(P(t, tPipes - 0.3, tPipes + 2.8)); C.outAll.set(P(t, tPipes, tPipes + 3.0)); C.lines.drain.set(P(t, tPipes + 0.3, tPipes + 3.2));
    C.geyser.set(P(t, tPipes + 0.5, tPipes + 1.0), 22, P(t, tPipes + 1.0, tPipes + 2.4));
    const gA = (a) => P(t, a - 0.1, a + 0.3) * (1 - P(t, a + 1.6, a + 2.2)); const g = [gA(tHot), gA(tCold), gA(tOut), 0], lit = Math.max(...g);
    C.lines.look(g, g.map((v) => (t > tHot - 0.2 && t < tTest + 0.6 ? lit * (1 - v) * 0.6 : 0)));
    const spin = P(t, L4 - 0.1, L4 + 0.7); C.question.set(P(t, L2 - 0.1, L2 + 0.6) * (1 - P(t, L5 - 0.2, L5 + 0.4)), 2 * Math.PI * U.easeInOut(spin));
    const red = P(t, tBest - 0.05, tBest + 0.25) * (1 - 0.35 * U.bump(t, tWrong + 0.1, 0.2)); C.question.redraw(spin > 0.5 ? 'b' : 'a' + Math.round(red * 8), spin > 0.5 ? 1 : 0, red);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, tPlast - 0.5, tPlast - 0.1) * (1 - P(t, L2 - 0.3, L2)), 'BEHIND THE PLASTER', [['pipes you will never see again', INK]], { w: 640 });
    chip(env, 'the wrong question', C.question.top, P(t, tWrong - 0.1, tWrong + 0.3) * (1 - P(t, L4 - 0.2, L4)), RED, 10, 26);
    chip(env, 'the right question', C.question.top, P(t, tWhere - 0.2, tWhere + 0.2) * (1 - P(t, L5 - 0.3, L5)), BRAND.orange, 10, 26);
    const fa = 1 - P(t, TITLE - 0.4, TITLE);
    chip(env, 'hot lines', C.lines.hot.at.riser, P(t, tHot - 0.1, tHot + 0.3) * fa, BRAND.orange, 30, 24);
    chip(env, 'cold lines', C.lines.cold.at.gf, P(t, tCold - 0.1, tCold + 0.3) * fa, '#2F6FA8', 30, 24);
    chip(env, 'outdoor · underground', C.lines.out.at.riser, P(t, tOut - 0.1, tOut + 0.3) * fa, '#4A5F7A', 30, 24);
    note(env, P(t, tJoint - 0.4, tJoint) * fa, 'THEN', [['joints · testing', INK], ['before anything is covered', TEAL, P(t, tTest - 0.3, tTest)]], { w: 600 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 690, 900, 170, 1); env.slam('CPVC · uPVC · PPR', 960, 752, 76, t, TITLE + 0.05);
      env.O.text('WHICH PIPE GOES WHERE · NO BRANDS', 960, 818, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 842, 400 * e, 5); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['pipes', 'plastered', 'cpvc', 'upvc', 'ppr', 'best', 'wrong', 'where', 'hot', 'cold', 'outdoor', 'joints', 'test'] };
}
