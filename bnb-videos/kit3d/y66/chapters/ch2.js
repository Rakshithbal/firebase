// Y66 chapter 2 — Stains (S2_1–S2_5). A turmeric drop and an oil drop fall on each sample (S2_1); on the light granite the drops flatten and a yellow halo
// spreads with a red rim on "lighter stones" (S2_2), then a teal sealer film glides over the granite on "sealer"; on quartz the drops bead on the surface
// (S2_3); a cloth wipes both samples (S2_4); the "test a sample" board rises, fresh drops, a wait ring, a wipe (S2_5).
// [VERIFY: granite porosity varies by stone; lighter stones may stain more; sealing / resealing (no intervals); quartz generally less porous; mild cleaner — supplier]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, T = C.tools;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { stains: w('S2_1', 'stains'), hard: w('S2_1', 'hard'), tur: w('S2_1', 'turmeric'), lemon: w('S2_1', 'lemon'), s2: tl.start('S2_2'), pores: w('S2_2', 'pores'), depends: w('S2_2', 'depends'),
    lighter: w('S2_2', 'lighter'), sealer: w('S2_2', 'sealer'), reseal: w('S2_2', 'resealing'), s3: tl.start('S2_3'), porous: w('S2_3', 'porous'), surface: w('S2_3', 'surface'),
    s4: tl.start('S2_4'), wipe: w('S2_4', 'wipe'), mild: w('S2_4', 'mild'), supplier: w('S2_4', 'supplier'), s5: tl.start('S2_5'), test: w('S2_5', 'test'), leave: w('S2_5', 'leave'), wipe2: w('S2_5', 'wipe'), see: w('S2_5', 'see') };
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 46, yaw: -0.12, fz: 1.2 })), HOLD(B.s2 + 0.1, cam(K.gra, { s: 84, yaw: -0.22, fy: C.at.SYC + 1.0 })),
    HOLD(B.sealer - 0.4, cam(K.gra, { s: 78, yaw: -0.08, pitch: 1.14, fy: C.at.SYC + 1.2 })), HOLD(B.s3 + 0.1, cam(K.qua, { s: 84, yaw: 0.18, fy: C.at.SYC + 1.0 })),
    HOLD(B.s4 + 0.1, cam(K.samples, { s: 48, yaw: -0.06, pitch: 1.08, fz: 1.0 })), HOLD(B.s5 + 0.1, cam(K.samples, { s: 40, yaw: -0.2, pitch: 1.0, fy: 11, fz: 1.5 })),
    HOLD(to + 0.4, cam(K.samples, { s: 40, yaw: -0.1, pitch: 1.0, fy: 11, fz: 1.5 }))];
  const inWin = (t) => t >= from && t < to;
  // cloth sweeps: across granite then quartz (x from 6 to 24) during [a, b]
  const sweep = (t, a, b) => { const u = P(t, a, b); return { u, x: 6 + 18 * u }; };
  function update(t) {
    if (!inWin(t)) return;
    const w1 = sweep(t, B.wipe - 0.2, B.mild + 0.6), w2 = sweep(t, B.wipe2 - 0.3, B.see + 0.4), refill = t > B.leave - 0.4;
    const wipedAt = (cx, sw) => P(sw.x, cx - 1.5, cx + 1.5);
    S.forEach((s, i) => { const cx = C.at.SX[i];
      const drop = refill ? P(t, B.leave - 0.3, B.leave + 0.8) : P(t, B.tur - 0.5 + i * 0.25, B.tur + 0.6 + i * 0.25);
      const wiped = refill ? wipedAt(cx, w2) : wipedAt(cx, w1);
      s.set({ show: 1, drop, wiped, soak: i === 0 ? P(t, B.pores - 0.3, B.depends + 0.6) * (refill ? 0 : 1) : 0,
        halo: i === 0 ? P(t, B.pores, B.lighter + 0.6) * (1 - 0.7 * P(t, B.sealer, B.reseal + 0.8)) * (1 - 0.8 * wipedAt(cx, w1)) * (refill ? 0 : 1) : 0,
        rim: i === 0 ? P(t, B.lighter - 0.1, B.lighter + 0.3) * (1 - P(t, B.sealer - 0.3, B.sealer + 0.1)) : 0,
        seal: i === 0 ? P(t, B.sealer - 0.1, B.sealer + 1.2) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)) : 0 }); });
    const cw = t < B.leave - 0.4 ? w1 : w2; const ca = t < B.leave - 0.4 ? U.win(t, B.wipe - 0.5, B.mild + 0.9, 0.3) : U.win(t, B.wipe2 - 0.6, B.see + 0.7, 0.3);
    T.cloth({ show: ca, at: [cw.x, C.at.SYC + 1.25, S[0].TZ + 0.28], t });
    C.testBoard.set(P(t, B.s5 - 0.2, B.s5 + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Stains', from + 0.4);
    note(env, P(t, B.hard - 0.4, B.hard) * (1 - P(t, B.s2 - 0.3, B.s2)), 'INDIAN COOKING', [['turmeric · oil', INK, P(t, B.tur - 0.3, B.tur)], ['tea · lemon', INK, P(t, B.lemon - 0.6, B.lemon - 0.2)]], { w: 520 });
    note(env, P(t, B.pores - 0.4, B.pores) * (1 - P(t, B.s3 - 0.3, B.s3)), 'GRANITE', [['tiny pores · depends on the stone', INK], ['lighter stones may show stains more', RED, P(t, B.lighter - 0.3, B.lighter)]], { w: 700 });
    chip(env, 'some suppliers suggest a sealer', S[0].top, P(t, B.sealer + 0.3, B.sealer + 0.7) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 80, 24);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'QUARTZ', [['generally less porous', INK], ['spills tend to stay on top', TEAL, P(t, B.surface - 0.5, B.surface - 0.1)]], { w: 600 });
    chip(env, 'beads on the surface', S[1].top, P(t, B.surface - 0.2, B.surface + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), TEAL, 80, 24);
    note(env, P(t, B.wipe - 0.5, B.wipe - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'EITHER WAY', [['wipe turmeric and lemon quickly', INK], ['a mild cleaner your supplier suggests', INK, P(t, B.mild - 0.3, B.mild)]], { w: 720 });
    note(env, P(t, B.test - 0.4, B.test) * f, 'BEFORE YOU BUY', [['turmeric and oil on a sample', BRAND.orange], ['wait · wipe · see', INK, P(t, B.wipe2 - 0.4, B.wipe2)]], { w: 620 });
    // a wait ring above the board while the drops sit
    const ra = P(t, B.leave + 0.6, B.leave + 0.9) * (1 - P(t, B.wipe2 - 0.2, B.wipe2 + 0.2));
    if (ra > 0) { const p = env.scr(15, 15.6, C.at.ZT + 5.6); const u = P(t, B.leave + 0.6, B.wipe2 - 0.2); ctx.save(); ctx.globalAlpha *= ra; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(p[0], p[1], 40, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(p[0], p[1], 40, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * u); ctx.stroke(); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['stains', 'turmeric', 'oil', 'tea', 'lemon', 'pores', 'stone', 'lighter', 'sealer', 'resealing', 'porous', 'surface', 'wipe', 'mild', 'cleaner', 'test', 'sample'] };
};
