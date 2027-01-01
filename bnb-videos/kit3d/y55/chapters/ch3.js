// Y55 chapter 3 — Unconverted plots (S3_1–S3_4). Red case 3 opens: a green farm diorama with pegs and a thin rough road; the red outline pulses
// "unconverted?"; S3_3 a "building plan" card and a "loan" card float up and dim to grey with a red "?"; S3_4 teal fix: a blank "CONVERSION ORDER ·
// SAMPLE" card lights up, the outline turns teal, an "APPROVED LAYOUT PLAN" board on an easel rises and one plot on it glows teal; a small "see Y36" chip.
// [VERIFY: risks of plots on unconverted land in unapproved layouts (plan approval, loans) — advocate / local authority]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, RED = '#D93A2B';
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { cheap: w('S3_1', 'cheap'), unc: w('S3_1', 'unconverted'), s2: tl.start('S3_2'), farm: w('S3_2', 'farm'), pegs: w('S3_2', 'pegs'), road: w('S3_2', 'road'), fast: w('S3_2', 'fast'), appr: w('S3_2', 'approval'),
    s3: tl.start('S3_3'), looks: w('S3_3', 'looks'), farmland: w('S3_3', 'farmland'), struggle: w('S3_3', 'struggle'), plan: w('S3_3', 'plan'), loan: w('S3_3', 'loan'),
    s4: tl.start('S3_4'), conv: w('S3_4', 'conversion'), layout: w('S3_4', 'layout'), check: w('S3_4', 'check'), dc: w('S3_4', 'dc') };
  const K = G.cams, FM = Object.assign({}, K.c3, { fx: 7.5, fy: 32.5, fz: 3.2, s: 81, ty: 600, pitch: 0.92 });
  const keys = [HOLD(from + 0.6, Object.assign({}, FM, { s: 60, yaw: -0.6, fz: 3 })), HOLD(B.farm, Object.assign({}, FM, { yaw: -0.4 })), HOLD(B.fast, Object.assign({}, FM, { yaw: -0.25, s: 87 })),
    HOLD(B.s3 + 0.6, Object.assign({}, FM, { s: 60, fx: 8.5, fz: 5.5, yaw: -0.35 })), HOLD(B.s4 + 0.4, Object.assign({}, FM, { s: 57, fx: 9.5, fy: 33, fz: 5.5, yaw: -0.25 })),
    HOLD(B.layout + 0.2, Object.assign({}, FM, { s: 72, fx: 12.0, fy: 33, fz: 4.6, yaw: -0.15 })), HOLD(to + 0.5, Object.assign({}, FM, { s: 69, fx: 11.0, fy: 33, fz: 4.6, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.cases[2].set(1, P(t, from + 0.5, from + 1.6), { pulse: 0.4 * U.bump(t, from + 0.8, 0.4) });
    const teal = P(t, B.conv, B.conv + 0.6);
    G.farm.set(P(t, B.farm - 0.5, B.farm + 0.3), P(t, B.looks - 0.3, B.looks + 0.3), teal, teal > 0.5 ? 0.2 : 0.5 + 0.5 * Math.sin(t * 6));
    const dim = P(t, B.struggle, B.struggle + 0.6);
    const cp = G.cards[0], cl = G.cards[1];
    cp.paint('pl' + (dim > 0.5 ? 1 : 0), (x, cw, ch) => G.paint.grey(x, cw, ch, 'BUILDING PLAN', dim > 0.5 ? 1 : 0)); cl.paint('ln' + (dim > 0.5 ? 1 : 0), (x, cw, ch) => G.paint.grey(x, cw, ch, 'LOAN', dim > 0.5 ? 1 : 0));
    const gout = 1 - P(t, B.s4 - 0.4, B.s4 + 0.2);
    cp.set(P(t, B.plan - 0.5, B.plan) * gout, [10.2, 30.0, 6.6], { w: 2.8, rotY: 0.3, color: dim > 0.5 ? '#4A4F5A' : undefined, alpha: 1 - 0.35 * dim });
    cl.set(P(t, B.loan - 0.5, B.loan) * gout, [13.6, 30.6, 6.6], { w: 2.8, rotY: 0.2, color: dim > 0.5 ? '#4A4F5A' : undefined, alpha: 1 - 0.35 * dim });
    const cc = G.cards[2], ck = P(t, B.conv + 0.3, B.conv + 0.9); cc.paint('cv' + Math.round(ck * 8), (x, cw, ch) => G.paint.conversion(x, cw, ch, ck));
    cc.set(P(t, B.conv - 0.4, B.conv + 0.3), [7.2, 31.0, 8.4], { w: 3.4, rotY: 0.3, tilt: -0.06 });
    G.layout.set(P(t, B.layout - 0.5, B.layout + 0.2), P(t, B.check - 0.2, B.check + 0.4));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Unconverted plots', from + 0.4);
    note(env, P(t, B.farm - 0.4, B.farm) * (1 - P(t, B.s3 - 0.3, B.s3)), 'A FARM, CUT INTO PLOTS', [['pegs and a rough road', INK, P(t, B.pegs - 0.4, B.pegs)], ['sold fast, before approval', RED, P(t, B.fast - 0.4, B.fast)]], { w: 640 });
    chip(env, 'unconverted?', G.farm.top(), P(t, B.looks, B.looks + 0.3) * (1 - P(t, B.conv - 0.3, B.conv)), RED, 10, 26);
    note(env, P(t, B.looks - 0.4, B.looks) * (1 - P(t, B.s4 - 0.3, B.s4)), 'LOOKS LIKE A LAYOUT', [['on paper, maybe still farmland', RED, P(t, B.farmland - 0.5, B.farmland)], ['plan approval or a loan may be hard', INK, P(t, B.plan - 0.4, B.plan)]], { w: 700 });
    note(env, P(t, B.conv - 0.4, B.conv) * f, 'ASK FOR', [['the conversion order', '#7FE0D6'], ['the approved layout plan', '#7FE0D6', P(t, B.layout - 0.4, B.layout)]], { kc: TEAL, sub: '[confirm with your advocate / local authority]' });
    chip(env, 'your plot is on it', G.layout.hlAt(), P(t, B.check, B.check + 0.3) * f, TEAL, 40, 22);
    chip(env, 'see Y36 \u00B7 DC conversion', G.cards[2].top(), P(t, B.dc - 0.2, B.dc + 0.2) * f, '#2F5F92', 10, 20);
  }
  return { from, to, keys, update, draw, words: ['cheap', 'unconverted', 'farm', 'fast', 'farmland', 'loan', 'conversion', 'layout'] };
};
