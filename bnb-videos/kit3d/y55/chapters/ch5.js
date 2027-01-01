// Y55 chapter 5 — How to protect yourself (S5_1–S5_4). The four red cases close and dim; teal fix objects gather: an "OWN ADVOCATE" desk with a lamp
// and stamp (no people), a paper stack ("full set of papers"), an orange walking path tracing the pegs, a BANK → "REGISTERED OWNER'S ACCOUNT" pipe
// (a side pipe "BROKER / CASH" seals shut in red), a "RECEIPTS" folder, a "slow down" card; orange key headline "Check first, pay later".
// [VERIFY: protection advice wording; paying only to the registered owner's account through the bank — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD, O, ctx } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { prot: w('S5_1', 'protect'), adv: w('S5_1', 'advocate'), sugg: w('S5_1', 'suggests'), s2: tl.start('S5_2'), papers: w('S5_2', 'papers'), money: w('S5_2', 'money'), visit: w('S5_2', 'visit'), walk: w('S5_2', 'walk'), bound: w('S5_2', 'boundary'),
    s3: tl.start('S5_3'), bank: w('S5_3', 'bank'), owner: w('S5_3', "owner's"), receipt: w('S5_3', 'receipt'), s4: tl.start('S5_4'), copy: w('S5_4', 'copy'), rushed: w('S5_4', 'rushed'), slow: w('S5_4', 'slow') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 20, yaw: -0.5, ty: 560 })), HOLD(B.adv - 0.2, Object.assign({}, K.row, { s: 62, fx: 13, yaw: -0.35 })), HOLD(B.papers, Object.assign({}, K.row, { s: 62, fx: 14.5, yaw: -0.2 })),
    HOLD(B.visit - 0.1, Object.assign({}, K.plot, { s: 42, fy: 20, yaw: -0.5, ty: 620 })), HOLD(B.bound + 0.3, Object.assign({}, K.plot, { s: 43, fy: 20, yaw: -0.3, ty: 620 })),
    HOLD(B.bank - 0.2, Object.assign({}, K.bank, { s: 53, yaw: -0.55 })), HOLD(B.receipt - 0.2, Object.assign({}, K.bank, { s: 48, fx: 22, fy: 14, yaw: -0.35 })),
    HOLD(B.copy + 0.2, Object.assign({}, K.plot, { s: 46, fy: 19, fz: 4.5, yaw: -0.4, ty: 640 })), HOLD(to + 0.5, Object.assign({}, K.plot, { s: 48, fy: 19, fz: 4.5, yaw: -0.25, ty: 640 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const cl = P(t, from + 0.3, from + 1.6);
    G.cases.forEach((c) => c.set(1, 0, { dim: cl, soft: cl }));
    G.desk.set(P(t, B.adv - 0.5, B.adv + 0.2)); G.papers.set(P(t, B.papers - 0.5, B.papers + 0.2)); G.path.set(P(t, B.walk - 0.6, B.bound + 0.8)); G.plot.set(1, P(t, B.bound, B.bound + 0.8));
    G.bankPipe.set(P(t, B.bank - 0.6, B.bank + 0.6), P(t, B.owner - 0.5, B.owner), P(t, B.owner, B.owner + 0.5), t);
    G.receipts.set(P(t, B.receipt - 0.5, B.receipt + 0.2));
    const sc = G.wide[0]; sc.paint('slow', G.paint.slow); sc.set(P(t, B.slow - 0.6, B.slow + 0.1), [15, 21, 7.2], { w: 5.0, rotY: 0.35, tilt: -0.12, color: '#163E45' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'How to protect yourself', from + 0.4);
    note(env, P(t, B.adv - 0.4, B.adv) * (1 - P(t, B.s2 - 0.3, B.s2)), 'HIRE YOUR OWN ADVOCATE', [['not one the seller suggests', INK, P(t, B.sugg - 0.5, B.sugg)]], { kc: TEAL, w: 620 });
    chip(env, 'your own advocate', G.desk.top(), P(t, B.adv, B.adv + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), TEAL, 10, 22);
    note(env, P(t, B.papers - 0.4, B.papers) * (1 - P(t, B.visit - 0.3, B.visit)), 'BEFORE ANY MONEY MOVES', [['get the full set of papers', '#7FE0D6']], { kc: TEAL, w: 620 });
    chip(env, 'full set of papers', G.papers.top(), P(t, B.papers, B.papers + 0.3) * (1 - P(t, B.visit - 0.3, B.visit)), TEAL, 10, 22);
    note(env, P(t, B.visit - 0.4, B.visit) * (1 - P(t, B.s3 - 0.3, B.s3)), 'VISIT THE PLOT YOURSELF', [['walk the boundary', BRAND.orange, P(t, B.walk - 0.4, B.walk)]], { w: 620 });
    note(env, P(t, B.bank - 0.4, B.bank) * (1 - P(t, B.s4 - 0.3, B.s4)), 'PAY ONLY THROUGH THE BANK', [['to the registered owner\u2019s account', '#7FE0D6', P(t, B.owner - 0.5, B.owner)], ['get a receipt every time', INK, P(t, B.receipt - 0.4, B.receipt)]], { kc: TEAL, w: 680 });
    note(env, P(t, B.copy - 0.4, B.copy) * (1 - P(t, B.slow - 0.8, B.slow - 0.4)), 'KEEP A COPY', [['of every paper and message', INK]], { w: 620 });
    const ka = P(t, B.slow, B.slow + 0.4) * f; if (ka > 0.01) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(560, y, 800, 120, 1); ctx.restore();
      O.text('KEY IDEA', 960, y + 34, 18, '#FFB37E', 800, 'center', ka, 'Inter', 6); env.slam('Check first, pay later', 960, y + 80, 52, t, B.slow + 0.05, BRAND.orange); }
  }
  return { from, to, keys, update, draw, words: ['protect', 'advocate', 'papers', 'visit', 'boundary', 'bank', "owner's", 'receipt', 'copy', 'slow'] };
};
