// Y53 chapter 2 — Written scope (S2_1–S2_7). A single "full house, good quality, everything included" card hovers over the half-built house and cracks
// open in red to show empty gaps; S2_2 a square block turns from "labour only" to "material + labour" (sometimes called turnkey); S2_4 the written-scope
// board on its easel fills with labelled blank rows, the approved drawing unrolls beside it; S2_5 six items drop in front (wall · tank · tap · switch ·
// door · paint tin) with the included / not-included card; S2_6 a dates card (start · finish · approvals); S2_7 advocate before you sign.
// [VERIFY: labour-only vs material-and-labour (turnkey) and their trade-offs (engineer); what a written scope / agreement should contain (advocate)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), full: w('S2_1', 'full'), included: w('S2_1', 'included'), bill: w('S2_1', 'bill'), anything: w('S2_1', 'anything'),
    s2: tl.start('S2_2'), type: w('S2_2', 'type'), labour: w('S2_2', 'labouronly'), workers: w('S2_2', 'workers'), ml: w('S2_2', 'materialandlabour'), turnkey: w('S2_2', 'turnkey'), both: w('S2_2', 'both'),
    s3: tl.start('S2_3'), trade: w('S2_3', 'tradeoffs'), engineer: w('S2_3', 'engineer'),
    s4: tl.start('S2_4'), write: w('S2_4', 'write'), drawings: w('S2_4', 'drawings'), materials: w('S2_4', 'materials'), spec: w('S2_4', 'specification'), standard: w('S2_4', 'standard'),
    s5: tl.start('S2_5'), inc: w('S2_5', 'included'), compound: w('S2_5', 'compound'), sump: w('S2_5', 'sump'), plumbing: w('S2_5', 'plumbing'), electrical: w('S2_5', 'electrical'), doors: w('S2_5', 'doors'), painting: w('S2_5', 'painting'),
    s6: tl.start('S2_6'), start: w('S2_6', 'start'), finish: w('S2_6', 'finish'), approvals: w('S2_6', 'approvals'), s7: tl.start('S2_7'), advocate: w('S2_7', 'advocate'), sign: w('S2_7', 'sign') };
  const keys = [HOLD(from + 0.6, cam(K.board, { s: 30, yaw: -0.3, fx: 15, fy: 7, fz: 8.6, ty: 560 })), HOLD(B.bill - 0.4, cam(K.board, { s: 34, yaw: 0.1, fx: 15, fy: 7, fz: 8.6, ty: 560 })),
    HOLD(B.s2 + 0.3, cam(K.board, { s: 34, yaw: -0.35, fy: 6, fz: 1.6 })), HOLD(B.ml - 0.4, cam(K.board, { s: 36, yaw: 0.2, fy: 6, fz: 1.6 })),
    HOLD(B.s4 + 0.2, cam(K.boards, { s: 38, yaw: -0.2, fx: 12.5, fz: 3.4 })), HOLD(B.materials - 0.3, cam(K.board, { s: 48, yaw: 0.05, fz: 4 })),
    HOLD(B.s5 + 0.2, cam(K.boards, { s: 30, yaw: -0.08, fx: 16, fy: 2.6, fz: 2.0 })), HOLD(B.doors - 0.3, cam(K.boards, { s: 32, yaw: 0.18, fx: 17, fy: 2.6, fz: 2.0 })),
    HOLD(B.s6 + 0.2, cam(K.boards, { s: 32, yaw: 0.35, fx: 23, fy: 6.5, fz: 2.4 })), HOLD(B.s7 + 0.1, cam(K.hero, { s: 24, fy: 12, fz: 3, yaw: -0.15 })), HOLD(to + 0.5, cam(K.hero, { s: 25, fy: 12, fz: 3, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  const ROWS = () => [B.drawings, B.materials, B.inc, B.s5 + 1.2, B.start, B.approvals];
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    S.house.set(2.5);
    S.vague.set(P(t, B.full - 0.5, B.full) * (1 - P(t, B.s2 - 0.3, B.s2 + 0.3)), P(t, B.bill, B.anything), P(t, B.bill, B.bill + 0.4));
    S.ctype.set(P(t, B.type - 0.5, B.type) * (1 - P(t, B.s4 - 0.4, B.s4 + 0.1)), P(t, B.ml - 0.3, B.ml + 0.6));
    const ba = P(t, B.s4 - 0.2, B.s4 + 0.6) * (1 - P(t, B.s7 + 0.4, B.s7 + 1.2));
    const n = ROWS().reduce((a, t0) => a + P(t, t0 - 0.2, t0 + 0.3), 0), hl = t > B.materials - 0.2 && t < B.s5 ? 1 : -1;
    S.scope.set(ba); S.scope.redraw('s' + Math.round(n * 8) + '|' + hl, { n, hl });
    S.scope.tint('teal', P(t, B.s7 - 0.4, B.s7 + 0.2) * f);
    S.drawing.set(P(t, B.drawings - 0.4, B.drawings + 0.2) * (1 - P(t, B.s7 + 0.4, B.s7 + 1.2)), 0.04 + 0.96 * U.easeOut(P(t, B.drawings, B.drawings + 1.0)));
    const drops = [B.compound, B.sump, B.plumbing, B.electrical, B.doors, B.painting];
    S.items.set(drops.map((t0) => P(t, t0 - 0.3, t0 + 0.4) * (1 - P(t, B.s6 + 0.4, B.s6 + 1.2))));
    S.split.set(P(t, B.inc - 0.5, B.inc + 0.2) * (1 - P(t, B.s7 + 0.4, B.s7 + 1.2))); S.split.redraw('p' + Math.round(P(t, B.inc, B.painting + 0.4) * 8), P(t, B.inc, B.painting + 0.4));
    S.calendar.set(P(t, B.start - 0.5, B.start + 0.1) * (1 - P(t, B.s7 + 0.4, B.s7 + 1.2)));
    env.counter(2, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Written scope', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.full - 0.3, B.full)), 'MISTAKE TWO', [['a vague scope', '#FFD2CA']]);
    note(env, P(t, B.bill - 0.4, B.bill) * (1 - P(t, B.s2 - 0.3, B.s2)), 'WHEN THE BILL COMES', [['it can mean almost anything', '#FFD2CA', P(t, B.anything - 0.5, B.anything - 0.1)]]);
    chip(env, 'empty gaps', S.vague.at, P(t, B.anything - 0.3, B.anything + 0.1) * (1 - P(t, B.s2 - 0.3, B.s2)), RED, -40, 26);
    note(env, P(t, B.type - 0.4, B.type) * (1 - P(t, B.s3 - 0.3, B.s3)), 'FIRST: THE TYPE OF CONTRACT', [['labour only: you buy the material', INK, P(t, B.labour - 0.4, B.labour)], ['material + labour: both supplied', INK, P(t, B.ml - 0.4, B.ml)]], { w: 700 });
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'TRADE-OFFS', [['control · effort · risk', INK], ['choose with your engineer', BRAND.orange, P(t, B.engineer - 0.4, B.engineer)]], { sub: '[VERIFY with your engineer]' });
    note(env, P(t, B.write - 0.4, B.write) * (1 - P(t, B.s5 - 0.3, B.s5)), 'WRITE THE SCOPE DOWN', [['attach the approved drawings', TEAL, P(t, B.drawings - 0.4, B.drawings)], ['materials by type + spec, not "standard"', INK, P(t, B.materials - 0.4, B.materials)]], { w: 720 });
    note(env, P(t, B.inc - 0.4, B.inc) * (1 - P(t, B.s6 - 0.3, B.s6)), 'INCLUDED, AND NOT INCLUDED', [['compound wall · sump · fittings', INK], ['doors, windows, painting', INK, P(t, B.doors - 0.4, B.doors)]], { w: 660 });
    note(env, P(t, B.start - 0.4, B.start) * (1 - P(t, B.s7 - 0.3, B.s7)), 'ADD', [['start date · expected finish', INK], ['who handles approvals + connections', TEAL, P(t, B.approvals - 0.4, B.approvals)]], { w: 680 });
    note(env, P(t, B.s7 - 0.2, B.s7 + 0.2) * f, 'BEFORE YOU SIGN', [['have an advocate read the agreement', BRAND.orange, P(t, B.advocate - 0.4, B.advocate)]], { w: 700 });
  }
  return { from, to, keys, update, draw, words: ['vague', 'anything', 'labouronly', 'materialandlabour', 'turnkey', 'engineer', 'write', 'drawings', 'specification', 'included', 'start', 'finish', 'approvals', 'advocate'] };
};
