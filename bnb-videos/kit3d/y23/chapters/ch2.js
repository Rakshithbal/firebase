// Y23 chapter 2 — Markings (S2_1–S2_6). The camera glides along one big hero bar: generic rolled markings repeat (grade box · size box · a plain
// generic symbol — no maker name, no real certification logo). Then three bars lift from three bundles ("not just the top one"), a SAMPLE bill and
// a SAMPLE test certificate rise beside them and their rows tick teal; last a plain truck drives in and its smudged bar turns red: "don't unload".
// [VERIFY: markings and their spacing, certification-mark wording, test certificate per batch — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), bar: w('S2_1', 'bar'), rolled: w('S2_1', 'rolled'), gaps: w('S2_1', 'gaps'), s2: tl.start('S2_2'), grade2: w('S2_2', 'grade'), maker: w('S2_2', 'maker'), size2: w('S2_2', 'size'),
    mark: w('S2_2', 'standardcertification'), s3: tl.start('S2_3'), pick: w('S2_3', 'pick'), different: w('S2_3', 'different'), top: w('S2_3', 'top'), clear: w('S2_3', 'clear'), match: w('S2_3', 'match'),
    s4: tl.start('S2_4'), grade4: w('S2_4', 'grade'), size4: w('S2_4', 'size'), qty: w('S2_4', 'quantity'), s5: tl.start('S2_5'), cert: w('S2_5', 'certificate'), batch: w('S2_5', 'batch'), tested: w('S2_5', 'tested'), keep: w('S2_5', 'keep'),
    s6: tl.start('S2_6'), missing: w('S2_6', 'missing'), unload: w('S2_6', 'unload'), call: w('S2_6', 'call') };
  const H0 = Object.assign({}, K.hero, { fx: 5 }), H1 = Object.assign({}, K.hero, { fx: 22, yaw: -0.05 });
  const keys = [HOLD(from + 0.6, Object.assign({}, H0, { s: 80 })), HOLD(B.s1 + 1.0, H0), HOLD(B.s3 - 0.6, H1),
    HOLD(B.s3 + 0.6, Object.assign({}, K.bundles, { s: 46, yaw: -0.25, fy: 17, fz: 2.0, ty: 620 })), HOLD(B.s4 - 0.2, Object.assign({}, K.bundles, { s: 46, yaw: -0.1, fy: 17, fz: 2.0, ty: 620 })),
    HOLD(B.s4 + 0.9, K.papers), HOLD(B.s6 - 0.3, Object.assign({}, K.papers, { yaw: 0.05 })), HOLD(B.s6 + 0.9, K.truck), HOLD(to + 0.6, Object.assign({}, K.truck, { s: 56, yaw: 0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    S.hero.set(P(t, from + 0.2, B.s1 + 0.4) * (1 - P(t, B.s3 - 0.4, B.s3 + 0.2)));
    const lift = P(t, B.pick - 0.2, B.pick + 0.6) * (1 - P(t, B.s4 + 0.4, B.s4 + 1.2));
    const ba = P(t, B.s3 - 0.4, B.s3 + 0.2);
    S.bundles.forEach((b, i) => b.set({ a: ba, x: S.BX[i], lift: P(t, B.pick - 0.2 + i * 0.35, B.pick + 0.6 + i * 0.35) * (1 - P(t, B.s4 + 0.4, B.s4 + 1.2)), liftIdx: [16, 12, 17][i] }));
    const pa = 1 - P(t, B.s6 - 0.4, B.s6 + 0.2);
    S.bill.set(P(t, B.s4 - 0.3, B.s4 + 0.4) * pa); S.bill.redraw('b' + Math.round((P(t, B.grade4 - 0.1, B.grade4 + 0.3) + P(t, B.size4 - 0.1, B.size4 + 0.3) + P(t, B.qty - 0.1, B.qty + 0.3)) * 10), P(t, B.grade4 - 0.1, B.grade4 + 0.3) + P(t, B.size4 - 0.1, B.size4 + 0.3) + P(t, B.qty - 0.1, B.qty + 0.3));
    const cn = P(t, B.batch - 0.1, B.batch + 0.3) + P(t, B.tested - 0.1, B.tested + 0.3) + P(t, B.keep - 0.1, B.keep + 0.3);
    S.cert.set(P(t, B.cert - 0.4, B.cert + 0.3) * pa); S.cert.redraw('c' + Math.round(cn * 10), cn);
    S.truck.set(P(t, B.s6 - 0.5, B.s6), P(t, B.s6 - 0.5, B.s6 + 1.0), P(t, B.missing - 0.2, B.missing + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Markings', from + 0.4);
    note(env, P(t, B.rolled - 0.4, B.rolled) * (1 - P(t, B.s2 - 0.3, B.s2)), 'READ THE BAR', [['markings rolled into it', INK], ['at regular gaps', BRAND.orange, P(t, B.gaps - 0.4, B.gaps)]], { y: 150 });
    note(env, P(t, B.grade2 - 0.4, B.grade2) * (1 - P(t, B.s3 - 0.4, B.s3)), 'TYPICALLY SHOWS', [['grade · often maker and size', INK], ['+ standard-certification mark', BRAND.orange, P(t, B.mark - 0.4, B.mark)]], { sub: '[VERIFY with your engineer]', y: 150 });
    const ha = 1 - P(t, B.s3 - 0.5, B.s3 - 0.1);
    if (ha > 0) { let best = S.hero.marks[0], bd = 1e9; S.hero.marks.forEach((mx) => { const d = Math.abs(env.scr(mx, S.hero.y, S.hero.z)[0] - 1250); if (d < bd) { bd = d; best = mx; } });
      const g0 = env.scr(best - 0.63, S.hero.y - 0.85, S.hero.z), s0 = env.scr(best + 0.14, S.hero.y - 0.85, S.hero.z), c0 = env.scr(best + 0.88, S.hero.y - 0.85, S.hero.z);
      O.tag('grade', g0[0], g0[1] - 110, 24, '#fff', '#2F5F92', P(t, B.grade2, B.grade2 + 0.3) * ha, 1); O.tag('size', s0[0], s0[1] - 170, 24, '#fff', '#2F5F92', P(t, B.size2, B.size2 + 0.3) * ha, 1);
      O.tag('certification mark', c0[0] + 40, c0[1] - 110, 24, '#fff', BRAND.orange, P(t, B.mark, B.mark + 0.3) * ha, 1);
      ctx.save(); ctx.globalAlpha *= ha * P(t, B.grade2, B.grade2 + 0.3); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; [[g0, 110], [s0, 170], [c0, 110]].forEach(([p, d], i) => { if (i === 1 && t < B.size2) return; if (i === 2 && t < B.mark) return; ctx.beginPath(); ctx.moveTo(p[0] + (i === 2 ? 40 : 0), p[1] - d + 18); ctx.lineTo(p[0], p[1] - 8); ctx.stroke(); }); ctx.restore(); }
    note(env, P(t, B.pick - 0.4, B.pick) * (1 - P(t, B.s4 - 0.3, B.s4)), 'AT DELIVERY', [['bars from different bundles', INK, P(t, B.different - 0.4, B.different)], ['clear · match your order', TEAL, P(t, B.clear - 0.3, B.clear)]]);
    S.bundles.forEach((b, i) => chip(env, 'clear? matches?', b.liftTop(), P(t, B.clear + i * 0.2, B.clear + 0.3 + i * 0.2) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.1)), TEAL, 0, 20));
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'MATCH THE BILL', [['grade · size · quantity', INK]]);
    note(env, P(t, B.cert - 0.4, B.cert) * (1 - P(t, B.s6 - 0.3, B.s6)), 'ASK FOR THE TEST CERTIFICATE', [['for that batch', INK], ['keep it with your bill', TEAL, P(t, B.keep - 0.3, B.keep)]], { w: 640 });
    note(env, P(t, B.missing - 0.4, B.missing) * f, 'MISSING, UNCLEAR, NOT MATCHING?', [["don't unload", '#FFD2CA', P(t, B.unload - 0.3, B.unload)], ['call your engineer first', TEAL, P(t, B.call - 0.3, B.call)]], { kc: '#FF8A7A', w: 660 });
    chip(env, 'stays on the truck', S.truck.barPt, P(t, B.unload, B.unload + 0.3) * f, RED, 30, 24);
  }
  return { from, to, keys, update, draw, words: ['rolled', 'gaps', 'grade', 'standardcertification', 'different', 'clear', 'match', 'bill', 'certificate', 'batch', 'unload', 'engineer'] };
};
