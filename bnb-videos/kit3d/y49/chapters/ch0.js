// Y49 part 0 — OPENING (0 – S1_1). The lifted tile: a slab in formwork and a column in battens. L1 "It isn't": the slab's concrete sinks away and three
// small piles pop up over it (cement · sand · stone, named in L2), a thin blue water ribbon floats between them ("water"); L3 they shrink back and the slab
// refills; chips "slab" / "column". L4: title "Concrete Calculator · How it works" + the five promises (grades · dry volume · the split · bags · checks).
import { W, chip } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tIs = w('L1', "isn't"), L2 = tl.start('L2'), tCem = w('L2', 'cement'), tSand = w('L2', 'sand'), tStone = w('L2', 'stone'), tWater = w('L2', 'water'), L3 = tl.start('L3');
  const tSlab = w('L3', 'slab'), tCol = w('L3', 'column'), L4 = tl.start('L4'), TITLE = L4 + 0.1;
  const tG = w('L4', 'grades'), tD = w('L4', 'dry'), tS = w('L4', 'split'), tB = w('L4', 'bags'), tC = w('L4', 'checks');
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.site, { s: 34, yaw: -0.45, tx: 960 })), HOLD(tIs - 0.3, Object.assign({}, K.slab, { s: 50, yaw: -0.3, fx: 10, fy: 26.5, fz: 1.8, tx: 1000, ty: 600 })),
    HOLD(tWater + 0.3, Object.assign({}, K.slab, { s: 54, yaw: -0.15, fx: 10, fy: 26.5, fz: 1.8, tx: 1000, ty: 600 })),
    HOLD(L3 + 0.6, Object.assign({}, K.site, { s: 36, yaw: -0.2, fx: 13.5, fy: 24, tx: 960, ty: 560 })), HOLD(L4 + 0.3, Object.assign({}, K.site, { s: 34, yaw: -0.32, fx: 13.5, fy: 24, fz: 3, tx: 960, ty: 420 })),
    HOLD(to + 0.4, Object.assign({}, K.site, { s: 35, yaw: -0.42, fx: 13.5, fy: 24, fz: 3, tx: 960, ty: 420 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const out = P(t, tIs - 0.1, tIs + 0.6), back = P(t, L3 + 0.2, L3 + 1.4);
    C.slab.set(1 - 0.85 * out * (1 - back));
    const a = [P(t, tCem - 0.3, tCem + 0.3), P(t, tSand - 0.3, tSand + 0.3), P(t, tStone - 0.3, tStone + 0.3)].map((v, i) => Math.max(v, 0.6 * P(t, tIs + 0.1 + i * 0.12, tIs + 0.5 + i * 0.12)) * (1 - back));
    C.piles.set(a, { k: 0 });
    C.water.set(P(t, tWater - 0.3, tWater + 0.4) * (1 - back), 'slab', 0.9);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L3 - 0.2, L3 + 0.2);
    const pos = (i) => { const p = [[6, 27], [9, 27], [12.2, 27]][i]; return [p[0], p[1], 2.4]; };
    chip(env, 'cement', pos(0), P(t, tCem, tCem + 0.3) * fa, '#5E6670', 12, 24);
    chip(env, 'sand', pos(1), P(t, tSand, tSand + 0.3) * fa, '#9C7B4C', 12, 24);
    chip(env, 'stone', pos(2), P(t, tStone, tStone + 0.3) * fa, '#4E5A6A', 12, 24);
    chip(env, 'water', C.water.at('slab'), P(t, tWater, tWater + 0.3) * fa, '#2F6FA8', 26, 24);
    const ca = 1 - P(t, L4 - 0.3, L4);
    chip(env, 'slab', C.slab.top, P(t, tSlab - 0.1, tSlab + 0.2) * ca, BRAND.orange, 10, 26);
    chip(env, 'column', C.column.top, P(t, tCol - 0.1, tCol + 0.2) * ca, BRAND.orange, 10, 26);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 690, 920, 180, 1); env.slam('Concrete Calculator', 960, 752, 80, t, TITLE + 0.05);
      O.text('HOW IT WORKS', 960, 806, 22, '#FFB37E', 800, 'center', ta, 'Inter', 8);
      const ks = [['GRADES', tG], ['DRY VOLUME', tD], ['THE SPLIT', tS], ['BAGS', tB], ['CHECKS', tC]]; ctx.save(); ctx.font = '800 19px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 34, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 846, 19, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 846, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['concrete', "isn't", 'cement', 'sand', 'stone', 'water', 'calculator', 'grades', 'dry', 'split', 'bags', 'checks'] };
}
