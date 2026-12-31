// Y22 part 0 — OPENING (0 – S1_1). An empty plinth on the lifted tile; 3D bricks drop in course by course. L2 "too few": the wall stops halfway (red chip);
// "too many": a red pile of spare bricks pops up in front ("money sits in a pile"). L3 the wall finishes, the window + door are cut out (their bricks fall
// away, glowing blocks flash), the calculator board rises. L4 a truck and the broken-brick pile slide in; title "Brick Calculator · How it works" + 5 promises.
import { W, chip, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), tFew = w('L2', 'few'), tHalf = w('L2', 'halfway'), tMany = w('L2', 'many'), tPile = w('L2', 'pile'), L3 = tl.start('L3'), tCalc = w('L3', 'calculator'), tDoing = w('L3', "doing");
  const L4 = tl.start('L4'), tIn = w('L4', 'inputs'), tOpen = w('L4', 'openings'), tSize = w('L4', 'size'), tWaste = w('L4', 'wastage'), tOrder = w('L4', 'order'), TITLE = L4 + 0.1;
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.front, { s: 44, yaw: -0.45, fz: 3.5, tx: 960 })), HOLD(tFew - 0.3, Object.assign({}, K.front, { s: 46, yaw: -0.3, fz: 4, tx: 960 })),
    HOLD(tMany + 0.2, Object.assign({}, K.pile, { s: 40, yaw: -0.3, fy: 14, fz: 3, tx: 960 })), HOLD(L3 + 0.6, Object.assign({}, K.front, { s: 44, yaw: -0.2, fy: 18, tx: 1000 })),
    HOLD(L4 + 0.3, Object.assign({}, K.wide, { s: 30, yaw: -0.3, fy: 12, fz: 3, ty: 470 })), HOLD(to + 0.4, Object.assign({}, K.wide, { s: 32, yaw: -0.42, fy: 12, fz: 3, ty: 470 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const build = 0.5 * P(t, 0.3, tFew) + 0.5 * P(t, L3 - 0.2, tDoing - 0.3), cut = P(t, tDoing - 0.1, tDoing + 0.6);
    C.wall.set(Math.max(0.0015, build), cut, { tint: RED, tk: 0.55 * U.bump(t, tHalf + 0.2, 1.2) });
    C.openBlocks.forEach((b) => b.set(U.bump(t, tDoing + 0.4, 0.6)));
    C.bigPile.set(P(t, tMany - 0.3, tPile) * (1 - P(t, L3, L3 + 0.6)), 0, RED, 0.45);
    C.calc.set(P(t, tCalc - 0.3, tCalc + 0.5)); C.calc.redraw('c0');
    C.truck.set(P(t, L4 - 0.2, L4 + 0.6), 9.5 - 3 * (1 - U.easeOut(P(t, L4 - 0.2, L4 + 1.2)))); C.pile.set(P(t, L4 + 0.3, L4 + 1.4));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L3 - 0.3, L3);
    chip(env, 'too few: work stops', [15, C.at.YF, C.at.ZB + 5.6], P(t, tHalf - 0.4, tHalf) * (1 - P(t, tMany - 0.4, tMany)), RED, 30, 26);
    chip(env, 'too many: money in a pile', [15, 8.2, 3.6], P(t, tPile - 0.4, tPile) * fa, RED, 0, 26);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 690, 900, 180, 1); env.slam('Brick Calculator', 960, 752, 80, t, TITLE + 0.05);
      O.text('HOW IT WORKS', 960, 806, 22, '#FFB37E', 800, 'center', ta, 'Inter', 8);
      const ks = [['INPUTS', tIn], ['OPENINGS', tOpen], ['BRICK SIZE', tSize], ['WASTAGE', tWaste], ['ORDERING', tOrder]]; ctx.save(); ctx.font = '800 19px "Inter"'; ctx.letterSpacing = '3px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 846, 19, '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 3); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 846, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      ctx.restore(); }
    void BRAND;
  }
  return { from, to, keys, update, draw, words: ['bricks', 'few', 'many', 'pile', 'calculator', 'openings', 'wastage', 'order'] };
}
