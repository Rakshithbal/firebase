// Y21 part 0 — OPENING (0 – S1_1). The two soil blocks rise on the tile and the houses settle on top (L1); "buried" — house A lifts to reveal
// pit A with its footing, "cracks" flash red on house B's wall (L2); "easy to avoid" card (L3); L4 the five mini markers pop in on their words
// (soil core · rod · cage · bucket · dark slab) and the title "Foundation Mistakes" lands.
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), tBur = w('L2', 'buried'), tCr = w('L2', 'cracks'), L3 = tl.start('L3'), tEasy = w('L3', 'easy'), tPit = w('L3', 'pit');
  const L4 = tl.start('L4'), M = [w('L4', 'soil'), w('L4', 'depth'), w('L4', 'cover'), w('L4', 'curing'), w('L4', 'black')], TITLE = L4 + 0.3;
  const keys = [HOLD(0, cam(K.houses, { s: 16, yaw: -0.55 })), HOLD(2.6, cam(K.houses, { s: 18, yaw: -0.4 })), HOLD(L2 + 0.2, cam(K.houses, { s: 22, yaw: -0.15, fx: 17, fz: 9, ty: 560 })),
    HOLD(L3 + 0.3, cam(K.front, { s: 27 })), HOLD(L4 + 0.2, cam(K.markers, { ty: 450, s: 44 })), HOLD(to + 0.4, cam(K.markers, { ty: 450, s: 46, yaw: 0.06 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.blocks.set(P(t, 0.1, 1.3)); C.houses.set(P(t, 0.9, 1.9), P(t, 1.1, 2.1), 7 * U.easeOut(P(t, tBur - 0.3, tBur + 0.9)) * (1 - P(t, L4, L4 + 1)), 0);
    C.wallCracks.set(P(t, tCr - 0.2, tCr + 0.8) * (1 - P(t, L3 + 0.5, L3 + 0.9)), 1.4);
    C.markers.each(M.map((tm) => P(t, tm - 0.15, tm + 0.3)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'buried', [7, 6, 1.5], P(t, tBur - 0.1, tBur + 0.3) * (1 - P(t, L3 - 0.3, L3)), '#4A5F7A', 30, 26);
    chip(env, 'cracks, years later', C.wallCracks.a, P(t, tCr, tCr + 0.4) * (1 - P(t, L3 - 0.3, L3)), '#D93A2B', 50, 26);
    const a3 = P(t, tEasy - 0.4, tEasy) * (1 - P(t, L4 - 0.3, L4 + 0.1));
    note(env, a3, 'MOST FOUNDATION MISTAKES', [['are easy to avoid', INK], ['before the pit is dug', BRAND.orange, P(t, tPit - 0.4, tPit)]]);
    const lab = ['soil test', 'depth & design', 'cover', 'curing', 'black soil']; const fa = 1 - P(t, to - 0.3, to);
    lab.forEach((s, i) => chip(env, s, C.markers.at[i], P(t, M[i], M[i] + 0.3) * fa, '#2F5F92', 30, 24));
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(560, 700, 800, 150, 1); env.slam('Foundation Mistakes', 960, 770, 80, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 818, 400 * e, 6); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['buried', 'cracks', 'easy', 'soil', 'depth', 'cover', 'curing', 'black'] };
}
