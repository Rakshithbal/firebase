// Y57 part 0 — OPENING (0 – S1_1). The sand plot with its orange pegs rises on the lifted tile ("buying a plot or a house?"); L2 the tall 3D checklist
// board stands up beside it ("a checklist keeps you calm"); L3 its five rows appear on "documents · site checks · approvals · loan readiness · red flags"
// (each row lit orange as it is named); L4 title card "Property buying checklist · tick each part before you pay", then the disclaimer.
// [VERIFY: none — no figures stated]
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, G, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tPlot = w('L1', 'plot'), tHouse = w('L1', 'house'), L2 = tl.start('L2'), tCheck = w('L2', 'checklist'), tCalm = w('L2', 'calm'), tHurry = w('L2', 'hurry'), L3 = tl.start('L3'),
    tFive = w('L3', 'five'), R = [w('L3', 'documents'), w('L3', 'site'), w('L3', 'approvals'), w('L3', 'loan'), w('L3', 'red')], L4 = tl.start('L4'), tPay = w('L4', 'pay'), tGen = w('L4', 'general'), TITLE = L4 + 0.1;
  const K = G.cams;
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 17, yaw: -0.75 })), HOLD(tPlot, Object.assign({}, K.plot, { s: 36, yaw: -0.5, fy: 16 })),
    HOLD(L2 + 0.3, Object.assign({}, K.wide, { s: 24, yaw: -0.4, fx: 11, fy: 24, tx: 1120 })), HOLD(R[0] - 0.6, Object.assign({}, K.board, { s: 62, yaw: -0.3 })),
    HOLD(R[4] + 0.4, Object.assign({}, K.board, { s: 66, yaw: -0.2 })), HOLD(L4 + 0.5, Object.assign({}, K.wide, { s: 20, yaw: -0.45, ty: 470, fz: 2 })),
    HOLD(to + 0.4, Object.assign({}, K.wide, { s: 21, yaw: -0.6, ty: 470, fz: 2 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    G.plot.set(P(t, 0.2, 1.6)); G.road.set(P(t, 0.1, 1.2)); G.neighbourWall.set(P(t, 0.6, 1.8)); G.desk.set(P(t, 1.0, 2.2));
    const show = R.map((r) => P(t, r - 0.3, r + 0.1)), hl = R.map((r, i) => U.bump(t, r + 0.3, 0.45) * (t < L4 ? 1 : 0));
    env.boardSt = { p: P(t, L2 - 0.1, tCheck + 0.3), show, hl };
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.6, 1.0) * (1 - P(t, L2 - 0.3, L2)), 'HUBBALLI-DHARWAD', [['buying a plot', INK, P(t, tPlot - 0.4, tPlot)], ['or a house?', BRAND.orange, P(t, tHouse - 0.4, tHouse)]]);
    chip(env, 'the plot', G.plot.top(), P(t, tPlot, tPlot + 0.3) * (1 - P(t, L2 - 0.3, L2)), BRAND.orange, 10, 26);
    note(env, P(t, L2 - 0.1, L2 + 0.2) * (1 - P(t, L3 - 0.3, L3)), 'A CHECKLIST', [['keeps you calm', INK, P(t, tCalm - 0.4, tCalm)], ['when everyone is in a hurry', BRAND.orange, P(t, tHurry - 0.5, tHurry)]], { w: 640 });
    note(env, P(t, L3 - 0.1, L3 + 0.2) * (1 - P(t, L4 - 0.3, L4)), 'A SIMPLE CHECKLIST', [['in five parts', BRAND.orange, P(t, tFive - 0.4, tFive)]]);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, tGen - 0.5, tGen - 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(400, 640, 1120, 200, 1); env.slam('Property buying checklist', 960, 710, 72, t, TITLE + 0.05);
      O.text('TICK EACH PART BEFORE YOU PAY', 960, 770, 22, '#FFB37E', 800, 'center', P(t, tPay - 0.5, tPay), 'Inter', 8);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 792, 400 * e, 5); ctx.restore(); }
    note(env, P(t, tGen - 0.3, tGen + 0.1) * (1 - P(t, to - 0.3, to)), 'PLEASE NOTE', [['general information', INK], ['not legal advice', '#FFB37E']], { y: 300 });
  }
  return { from, to, keys, update, draw, words: ['plot', 'house', 'checklist', 'calm', 'documents', 'site', 'approvals', 'loan', 'red', 'flags', 'advice'] };
}
