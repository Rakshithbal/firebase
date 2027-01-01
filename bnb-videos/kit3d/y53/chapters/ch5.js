// Y53 chapter 5 — Changes (S5_1–S5_5). Three speech cards pop over the house ("bigger window" · "out of stock" · "or equivalent") and a tangle of red
// lines forms between them ("every change becomes an argument"). S5_3 rewind: a CHANGE-ORDER card slides in between two signature pads with
// what · cost · time rows (blank values); two teal ticks on "both of you sign"; a material sample swaps on a turntable only after a teal "approved" tag;
// S5_5 structural changes: engineer + maybe fresh local approval; a dashed "delay / stop: ask your advocate" card settles beside the scope area.
// [VERIFY: structural changes need the engineer's approval and may need fresh local-authority approval; agreement terms for delays or stopping (advocate)]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), rule: w('S5_1', 'rule'), change: w('S5_1', 'change'),
    s2: tl.start('S5_2'), bigger: w('S5_2', 'bigger'), stock: w('S5_2', 'stock'), equiv: w('S5_2', 'equivalent'), argument: w('S5_2', 'argument'),
    s3: tl.start('S5_3'), simple: w('S5_3', 'simple'), written: w('S5_3', 'written'), cost: w('S5_3', 'cost'), time: w('S5_3', 'time'),
    s4: tl.start('S5_4'), both: w('S5_4', 'both'), sign: w('S5_4', 'sign'), swap: w('S5_4', 'swap'), approved: w('S5_4', 'approved'),
    s5: tl.start('S5_5'), structural: w('S5_5', 'structural'), authority: w('S5_5', 'authority'), advocate: w('S5_5', 'advocate'), delayed: w('S5_5', 'delayed'), stops: w('S5_5', 'stops') };
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 24, yaw: -0.3, fz: 8 })), HOLD(B.s2 + 0.3, cam(K.house, { s: 21, yaw: -0.15, fx: 10, fy: 16, fz: 14, ty: 560, tx: 1250 })), HOLD(B.equiv, cam(K.hero, { s: 19, yaw: 0.05, fz: 12, ty: 580, tx: 1250 })),
    HOLD(B.s3 + 0.4, cam(K.change, { yaw: -0.2 })), HOLD(B.cost - 0.2, cam(K.change, { s: 52, yaw: 0.05 })),
    HOLD(B.s4 + 0.2, cam(K.change, { s: 34, yaw: 0.1, fz: 2 })), HOLD(B.swap - 0.4, cam(K.change, { s: 60, fx: 25.4, fy: 9, fz: 1.6, yaw: 0.3 })),
    HOLD(B.s5 + 0.3, cam(K.hero, { s: 21, yaw: -0.3, fy: 14, tx: 1250 })), HOLD(B.advocate - 0.4, cam(K.boards, { s: 34, yaw: -0.4, fx: 7, fy: 8, fz: 3 })), HOLD(to + 0.5, cam(K.boards, { s: 32, yaw: -0.2, fx: 8, fy: 8, fz: 3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s3 - 0.3, B.s3 + 0.5);
    S.house.set(2.5 + 1.0 * P(t, B.s5, B.s5 + 3));
    S.bubble.set([B.bigger, B.stock, B.equiv].map((t0) => P(t, t0 - 0.2, t0 + 0.2) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.4))), P(t, B.argument - 0.2, B.argument + 0.4));
    S.sig.set(P(t, B.s3, B.s3 + 0.6) * (1 - P(t, B.swap - 0.8, B.swap - 0.2)));
    const slide = 1 - U.easeOut(P(t, B.s3 + 0.2, B.s3 + 1.4));
    S.change.set(P(t, B.s3 + 0.1, B.s3 + 0.4) * (1 - P(t, B.swap - 0.8, B.swap - 0.2)), 1, [13 * slide, 0, 0], false);
    S.change.redraw('c' + Math.round(P(t, B.both - 0.1, B.both + 0.4) * 6) + '|' + Math.round(P(t, B.sign - 0.1, B.sign + 0.4) * 6), P(t, B.both - 0.1, B.both + 0.4), P(t, B.sign - 0.1, B.sign + 0.4));
    S.change.tint('teal', U.bump(t, B.sign + 0.6, 0.9) * 0.7);
    S.sample.set(P(t, B.swap - 0.6, B.swap) * (1 - P(t, B.s5 + 0.2, B.s5 + 0.8)), 0.35 * Math.sin((t - B.swap) * 0.9), P(t, B.approved + 0.4, B.approved + 1.2), P(t, B.approved - 0.3, B.approved + 0.2));
    S.delay.set(P(t, B.advocate - 0.5, B.advocate + 0.1) * f);
    env.counter(5, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s3 - 0.3, B.s3);
    env.chapterCard(t, 5, 'Changes', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE FIVE', [['no rule for changes', '#FFD2CA'], ['something will change', INK, P(t, B.change - 0.4, B.change)]]);
    // red tangle between the three speech cards
    const ta = P(t, B.argument - 0.3, B.argument + 0.3) * (1 - rw);
    if (ta > 0.01) { const pts = [0, 1, 2].map((i) => { const a = S.bubble.at(i); return env.scr(a[0], a[1], a[2] - 2.4); }); ctx.save(); ctx.globalAlpha *= ta; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let k = 0; k < 6; k++) { const A = pts[k % 3], Bp = pts[(k + 1) % 3], e = U.easeOut(P(t, B.argument - 0.3 + k * 0.08, B.argument + 0.4 + k * 0.08)); const mx = (A[0] + Bp[0]) / 2 + Math.sin(k * 2.1) * 80, my = (A[1] + Bp[1]) / 2 + 60 + Math.cos(k * 1.3) * 50;
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(mx, my, A[0] + (Bp[0] - A[0]) * e, A[1] + (Bp[1] - A[1]) * e); ctx.stroke(); } ctx.restore(); }
    note(env, P(t, B.argument - 0.5, B.argument - 0.1) * (1 - rw), 'NO RULE IN THE AGREEMENT', [['every change becomes an argument', '#FFD2CA']], { w: 680 });
    note(env, P(t, B.simple - 0.4, B.simple) * (1 - P(t, B.s4 - 0.3, B.s4)), 'A SIMPLE CHANGE RULE', [['written down first', TEAL, P(t, B.written - 0.4, B.written)], ['what changes · cost · time', INK, P(t, B.cost - 0.4, B.cost)]], { w: 640 });
    note(env, P(t, B.both - 0.4, B.both) * (1 - P(t, B.s5 - 0.3, B.s5)), 'BOTH OF YOU SIGN', [['before the work starts', INK], ['any material swap: shown, approved first', TEAL, P(t, B.swap - 0.4, B.swap)]], { w: 720 });
    note(env, P(t, B.s5 - 0.2, B.s5 + 0.2) * (1 - P(t, B.advocate - 0.5, B.advocate - 0.1)), 'STRUCTURAL CHANGES', [["your engineer's approval", TEAL], ['some may need fresh local approval', INK, P(t, B.authority - 0.6, B.authority - 0.2)]], { w: 700, sub: '[confirm with your engineer / local authority]' });
    note(env, P(t, B.advocate - 0.3, B.advocate + 0.1) * f, 'IF WORK IS DELAYED, OR STOPS', [['ask your advocate what the agreement says', BRAND.orange]], { w: 740 });
  }
  return { from, to, keys, update, draw, words: ['rule', 'bigger', 'stock', 'equivalent', 'argument', 'written', 'cost', 'time', 'sign', 'approved', 'structural', 'authority', 'advocate'] };
};
