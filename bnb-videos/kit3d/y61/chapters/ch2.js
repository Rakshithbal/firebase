// Y61 chapter 2 — Water and the drop test (S2_1–S2_6). Drops fall on both split samples: on the ceramic slice the water creeps into the pores (blue tint,
// drops flatten), on the vitrified one they bead (S2_1); a wet patch + "can stain more easily", outdoors "trouble over time" (S2_2); orange "dense tile for
// wet and outdoor floors" (S2_3); the samples flip over, one drop on each back, a timer ring (S2_4); one drop sinks into the back, the other stays round
// (S2_5); "rough check · not a lab test" + ask for the maker's figure (S2_6). [VERIFY: absorption as the main difference; drop check rough only — supplier / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Fl = C.flips;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { water: w('S2_1', 'water'), porous: w('S2_1', 'porous'), dense: w('S2_1', 'dense'), s2: tl.start('S2_2'), stain: w('S2_2', 'stain'), out: w('S2_2', 'outdoors'), trouble: w('S2_2', 'trouble'),
    s3: tl.start('S2_3'), wet: w('S2_3', 'wet'), s4: tl.start('S2_4'), turn: w('S2_4', 'turn'), drop: w('S2_4', 'drop'), wait: w('S2_4', 'wait'),
    s5: tl.start('S2_5'), soaks: w('S2_5', 'soaks'), sit: w('S2_5', 'sit'), s6: tl.start('S2_6'), lab: w('S2_6', 'lab'), maker: w('S2_6', 'maker'), eng: w('S2_6', 'engineer') };
  const keys = [HOLD(from + 0.6, cam(K.samples, { s: 54, yaw: -0.15, fz: 1.0 })), HOLD(B.porous - 0.3, cam(K.samples, { s: 62, yaw: -0.05, pitch: 1.0, fz: 0.9 })),
    HOLD(B.s2 + 0.1, cam(K.cer, { s: 80, yaw: -0.3, pitch: 0.9 })), HOLD(B.s3 - 0.2, cam(K.wide, { s: 18, yaw: -0.2, fy: 14 })),
    HOLD(B.s4 + 0.2, cam(K.samples, { s: 50, yaw: -0.1, pitch: 0.95, fz: 1.5 })), HOLD(B.s5 - 0.1, cam(K.samples, { s: 60, yaw: 0.0, pitch: 0.9, fz: 1.2 })),
    HOLD(B.s6 + 0.2, cam(K.samples, { s: 46, yaw: -0.3, pitch: 1.02 })), HOLD(to + 0.4, cam(K.samples, { s: 46, yaw: -0.22 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const hide = t > B.turn + 0.1, fl = P(t, B.turn, B.turn + 1.4);
    const drops = [0, 1, 2].map((i) => P(t, B.water - 0.2 + i * 0.35, B.water + 1.2 + i * 0.35 + (t > B.porous ? 0 : 0)));
    const cer = drops.map((d, i) => Math.min(d, 0.5) + 0.5 * P(t, B.porous + i * 0.3, B.porous + 1.2 + i * 0.3));
    S[0].set({ show: 1, split: 1, hideHalves: hide, drops: cer, soak: P(t, B.porous, B.dense + 1.5), pores: P(t, B.porous - 0.2, B.porous + 0.2), wet: P(t, B.stain - 0.4, B.stain + 0.4) });
    S[1].set({ show: 1, split: 1, hideHalves: hide, drops, glow: P(t, B.dense - 0.1, B.dense + 0.3) * (1 - P(t, B.s2, B.s2 + 0.5)) });
    Fl.forEach((f) => f.set({ show: hide ? 1 : 0, flip: fl, drop: P(t, B.drop - 0.2, B.drop + 0.6), sink: P(t, B.soaks - 0.6, B.soaks + 1.0) }));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Water and the drop test', from + 0.4);
    note(env, P(t, B.water - 0.3, B.water) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THE BIGGEST DIFFERENCE', [['water', INK]], { w: 560 });
    chip(env, 'porous · soaks up more', S[0].cut(0.5), P(t, B.porous, B.porous + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), '#3E8EDB', -70, 24);
    chip(env, 'dense · soaks up less', S[1].cut(0.5), P(t, B.dense, B.dense + 0.3) * (1 - P(t, B.s2 - 0.3, B.s2)), TEAL, -70, 24);
    chip(env, 'can stain more easily', S[0].top, P(t, B.stain - 0.1, B.stain + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), RED, 40, 24);
    note(env, P(t, B.out - 0.3, B.out) * (1 - P(t, B.s3 - 0.3, B.s3)), 'OUTDOORS', [['water inside the tile', INK], ['can cause trouble over time', '#FFB37E']], { w: 620 });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.2)), 'USUALLY SUGGESTED', [['dense tile for wet and outdoor floors', BRAND.orange]], { w: 760 });
    note(env, P(t, B.turn - 0.3, B.turn) * (1 - P(t, B.s5 - 0.3, B.s5)), 'A ROUGH CHECK AT THE SHOP', [['turn two tiles over', INK], ['a drop on each back · wait', INK, P(t, B.drop - 0.3, B.drop)]], { w: 640 });
    // timer ring above the pair
    const ra = P(t, B.wait - 0.2, B.wait + 0.2) * (1 - P(t, B.sit + 0.6, B.sit + 1.0));
    if (ra > 0) { const p = env.scr(15, C.at.SYC + 0.5, C.at.PZ + 3.5); const u = P(t, B.wait, B.sit + 0.6); ctx.save(); ctx.globalAlpha *= ra; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(p[0], p[1], 42, 0, 7); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(p[0], p[1], 42, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * u); ctx.stroke(); ctx.restore(); }
    chip(env, 'soaks in faster · more porous', Fl[0].at, P(t, B.soaks - 0.1, B.soaks + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), '#3E8EDB', 60, 24);
    chip(env, 'sits longer · denser', Fl[1].at, P(t, B.sit - 0.1, B.sit + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 60, 24);
    note(env, P(t, B.lab - 0.4, B.lab) * f, 'ROUGH CHECK · NOT A LAB TEST', [['ask the supplier for the maker\'s figure', INK, P(t, B.maker - 0.4, B.maker)], ['ask your engineer what your rooms need', TEAL, P(t, B.eng - 0.4, B.eng)]], { w: 760 });
  }
  return { from, to, keys, update, draw, words: ['water', 'porous', 'dense', 'stain', 'outdoors', 'wet', 'turn', 'drop', 'wait', 'soaks', 'sit', 'lab', 'maker', 'engineer'] };
};
