// Y35 chapter 3 — Foundation (S3_1–S3_8). The foundation zone glows: the open trench against a below-ground wall in the soil block; blue water
// arrows push in from the side and rise from below (S3_1); the teal damp-proof band at plinth level and a drainage apron with teal arrows
// carrying rain away (S3_2); the wall's outside face takes a dark bitumen-based coat, then a sheet membrane, then the soil fills back (S3_3);
// a pale coat soaks into a concrete block and its pores close (crystalline, S3_4); a blank sack pours into a mixer (integral compound, S3_5);
// the myth "compound = done?" in red (S3_6); "good concrete · proper joints · drainage" (S3_7); "high water table: a design, not just a product" (S3_8).
// [VERIFY: DPC + drainage as first defence; external protection before backfilling; how crystalline coatings and integral compounds work and
// their limits; high water table — engineer]
import { W, chip, note, cross, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), ZT = C.at.ZT;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { soil: w('S3_1', 'soil'), sides: w('S3_1', 'sides'), below: w('S3_1', 'below'), s2: tl.start('S3_2'), dpc: w('S3_2', 'dampproof'), drain: w('S3_2', 'drainage'), rain: w('S3_2', 'rain'),
    s3: tl.start('S3_3'), bit: w('S3_3', 'bitumenbased'), sheet: w('S3_3', 'sheet'), filled: w('S3_3', 'filled'), s4: tl.start('S3_4'), react: w('S3_4', 'react'), pores: w('S3_4', 'pores'),
    s5: tl.start('S3_5'), added: w('S3_5', 'added'), mix: w('S3_5', 'mix'), s6: tl.start('S3_6'), done: w('S3_6', 'done'), s7: tl.start('S3_7'), help: w('S3_7', 'help'), joints: w('S3_7', 'joints'), drn: w('S3_7', 'drainage'),
    s8: tl.start('S3_8'), table: w('S3_8', 'table'), design: w('S3_8', 'design') };
  const XC = 27.0, keys = [HOLD(from + 0.6, cam(K.found, { s: 44, yaw: -0.35 })), HOLD(B.s2 + 0.2, cam(K.foundW, { s: 24, yaw: -0.4 })), HOLD(B.s3 + 0.3, cam(K.found, { s: 50, yaw: -0.18 })),
    HOLD(B.filled - 0.3, cam(K.found, { s: 46, yaw: -0.3 })), HOLD(B.s4 + 0.2, cam(K.mixer, { fx: XC + 0.6, fy: 3.6, fz: 0.8, s: 80, yaw: 0.2, tx: 1150, ty: 620 })), HOLD(B.s5 + 0.2, cam(K.mixer, { fx: 20.6, fy: 3.4, fz: 4.2, s: 54, yaw: 0.05, tx: 1150, ty: 560 })),
    HOLD(B.s6 + 0.3, cam(K.props, { fx: 21, fy: 4, fz: 2.4, s: 34, yaw: 0.1, tx: 1200 })), HOLD(B.s7 + 0.3, cam(K.foundW, { s: 22, yaw: -0.2, fx: 15, fy: 10 })), HOLD(B.s8 + 0.3, cam(K.foundW, { s: 26, yaw: -0.38 })),
    HOLD(to + 0.5, cam(K.foundW, { s: 27, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.zones.set([0, 0, P(t, from + 0.5, from + 1.1) * (1 - P(t, B.sides - 0.2, B.sides + 0.6))]);
    const wa = 1 - P(t, B.s2 + 0.5, B.s2 + 1.2); const hi = P(t, B.table - 0.3, B.table + 0.8);
    env.rain(P(t, B.rain - 0.6, B.rain) * (1 - P(t, B.s3 - 0.4, B.s3 + 0.2)));
    C.found.set({ water: Math.max(P(t, B.sides - 0.3, B.sides + 0.9) * wa, hi * (1 - P(t, to - 0.6, to))), up: Math.max(P(t, B.below - 0.3, B.below + 0.9) * wa, hi * (1 - P(t, to - 0.6, to))),
      dpcA: P(t, B.dpc - 0.3, B.dpc + 0.4), apron: P(t, B.drain - 0.4, B.drain + 0.3), drain: P(t, B.rain - 0.3, B.rain + 0.9) * (1 - P(t, B.s3 - 0.3, B.s3)) + P(t, B.drn - 0.3, B.drn + 0.6) * (1 - P(t, B.s8 - 0.3, B.s8)),
      bit: P(t, B.bit - 0.2, B.bit + 0.9), mem: P(t, B.sheet - 0.2, B.sheet + 1.0), back: P(t, B.filled - 0.4, B.filled + 0.8) * (1 - P(t, B.s7 - 0.4, B.s7 + 0.4)) });
    C.products.dark.set(P(t, B.bit - 0.6, B.bit - 0.1) * (1 - P(t, B.filled - 0.6, B.filled - 0.2)), [6.6, 5.6, ZT + 0.004], 0.2);
    C.products.roll.set(P(t, B.sheet - 0.6, B.sheet - 0.1) * (1 - P(t, B.filled - 0.6, B.filled - 0.2)), [12.0, 5.2, ZT + 0.004], 0);
    const cr = P(t, B.s4 - 0.3, B.s4 + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)); C.products.crystal.set(cr, [XC, 3.6, ZT + 0.004]); C.products.crystal_(P(t, B.react - 0.3, B.react + 1.4), 1 - P(t, B.pores - 0.5, B.pores + 0.8));
    C.mixer.set(P(t, B.s5 - 0.4, B.s5 + 0.2) * (1 - P(t, B.s7 - 0.4, B.s7)), P(t, B.added - 0.4, B.mix + 0.6), (t - B.s5) * 0.15);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const F = C.found;
    env.chapterCard(t, 3, 'Foundation', from + 0.4);
    chip(env, 'water from the soil', F.trench, P(t, B.soil - 0.2, B.soil + 0.2) * (1 - P(t, B.sides - 0.3, B.sides)), '#3E8EDB', 80, 24);
    chip(env, 'pushes in from the sides', F.side, P(t, B.sides, B.sides + 0.4) * (1 - P(t, B.s2 + 0.3, B.s2 + 0.7)), '#3E8EDB', 50, 24);
    chip(env, 'rises from below', F.below, P(t, B.below, B.below + 0.4) * (1 - P(t, B.s2 + 0.3, B.s2 + 0.7)), '#3E8EDB', -40, 24, 120);
    note(env, P(t, B.s2 + 0.3, B.s2 + 0.7) * (1 - P(t, B.s3 - 0.3, B.s3)), 'FIRST DEFENCE · BUILT IN', [['damp-proof course at plinth level', TEAL, P(t, B.dpc - 0.3, B.dpc)], ['drainage around the house', TEAL, P(t, B.drain - 0.3, B.drain)]], { w: 680 });
    chip(env, 'DPC', F.dpc, P(t, B.dpc, B.dpc + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 30, 24);
    chip(env, 'rain carried away', F.apron, P(t, B.rain, B.rain + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), TEAL, 40, 24);
    chip(env, 'below-ground wall · outside face', F.wall, P(t, B.s3 + 0.4, B.s3 + 0.8) * (1 - P(t, B.bit - 0.3, B.bit)), '#4A5F7A', 110, 24);
    chip(env, 'bitumen-based coating', F.wall, P(t, B.bit, B.bit + 0.4) * (1 - P(t, B.sheet - 0.3, B.sheet)), '#2F5F92', 110, 24);
    chip(env, 'or a sheet membrane', F.wall, P(t, B.sheet, B.sheet + 0.4) * (1 - P(t, B.filled - 0.3, B.filled)), '#2F5F92', 110, 24);
    chip(env, 'then the soil goes back', F.wall, P(t, B.filled, B.filled + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4A5F7A', 110, 24);
    const cp = C.products.crystal.top();
    chip(env, 'crystalline coating', cp, P(t, B.s4 + 0.2, B.s4 + 0.6) * (1 - P(t, B.react - 0.3, B.react)), '#2F5F92', 20, 24);
    chip(env, 'reacts inside · blocks tiny pores', cp, P(t, B.react, B.react + 0.4) * (1 - P(t, B.s5 - 0.3, B.s5)), TEAL, 20, 24);
    chip(env, 'integral compound · in the mix', [23.4, 3.4, C.at.ZT + 3.0], P(t, B.added - 0.2, B.added + 0.2) * (1 - P(t, B.s6 - 0.3, B.s6)), '#2F5F92', 0, 24, 120);
    const am = P(t, B.s6 - 0.2, B.s6 + 0.2) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, am, 'THE MYTH', [['compound added = done?', RED]]); if (am > 0) { ctx.save(); ctx.globalAlpha *= am; cross(ctx, 610, 400, P(t, B.done - 0.2, B.done + 0.3), RED, 1.4); ctx.restore(); }
    if (t > B.done - 0.1 && t < B.done + 0.4) env.flash(t, B.done, 0.08);
    note(env, P(t, B.help - 0.4, B.help) * (1 - P(t, B.s8 - 0.3, B.s8)), "THEY HELP, BUT DON'T REPLACE", [['good concrete · proper joints', TEAL], ['and drainage', TEAL, P(t, B.drn - 0.4, B.drn)]], { w: 640 });
    note(env, P(t, B.table - 0.4, B.table) * f, 'HIGH WATER TABLE?', [['ask your engineer for a design', TEAL], ['not just a product', INK, P(t, B.design - 0.2, B.design + 0.3)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['soil', 'sides', 'below', 'dampproof', 'drainage', 'bitumenbased', 'sheet', 'filled', 'crystalline', 'pores', 'integral', 'myth', 'done', 'table', 'design'] };
};
