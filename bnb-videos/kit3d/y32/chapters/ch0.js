// Y32 part 0 — OPENING (0 – S1_1). The small house on the lifted tile; on "dark" its front wall sinks away into a cut-away of the ground-floor
// room: a dark stain spreads on the back wall, paint blisters rise as 3D bumps on "bubbling", white salt specks bloom at the skirting on
// "powder". L2: a roller paints over the stain ("repaint"), then the stain bleeds back through ("water"); "has a source" card (orange).
// L3: title "Damp Walls" + three chips (ground · leak · air) on "three", "apart", "fix".
import { W, chip, note, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o, o && o.s ? { s: o.s * b.s / (b.s0 || b.s) } : {});
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tDark = w('L1', 'dark'), tBub = w('L1', 'bubbling'), tPow = w('L1', 'powder'), L2 = tl.start('L2'), tRep = w('L2', 'repaint'), tWat = w('L2', 'water'), tSrc = w('L2', 'source');
  const L3 = tl.start('L3'), tThree = w('L3', 'three'), tApart = w('L3', 'apart'), tFix = w('L3', 'fix'), TITLE = L3 + 0.2;
  const keys = [HOLD(0, cam(K.wide, { s: 14, yaw: -0.5 })), HOLD(tDark + 0.3, cam(K.room, { s: 28, yaw: -0.18 })), HOLD(tBub + 0.2, cam(K.wallL, { s: 40 })),
    HOLD(L2 + 0.4, cam(K.wallL, { s: 44, yaw: 0.05, fx: 11.5 })), HOLD(L3 + 0.2, cam(K.section, { s: 21 })), HOLD(to + 0.4, cam(K.section, { s: 22, yaw: 0.04 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.front.set(1 - P(t, tDark - 0.2, tDark + 1.2));
    const sw = P(t, tRep - 0.2, tRep + 1.4), back = P(t, tWat - 0.1, tWat + 1.0);
    C.wall.set({ rise: 0.75 * U.easeOut(P(t, tDark + 0.2, tDark + 2.0)), tone: 'stain', swath: sw * (1 - P(t, L3 - 0.5, L3)), swathX0: 7.2, swathX1: 12.2, bubble: back });
    C.blisters.set(Math.max(P(t, tBub - 0.2, tBub + 0.8) * (1 - sw), back));
    C.salt.set(P(t, tPow - 0.2, tPow + 0.9), 0.75, 1);
    C.roller.set(P(t, tRep - 0.5, tRep - 0.2) * (1 - P(t, tWat - 0.3, tWat)), 7.4 + 4.8 * sw, 2.7, 0);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'paint bubbling', C.blisters.at, P(t, tBub, tBub + 0.3) * (1 - P(t, L2 - 0.3, L2)), '#4A5F7A', 60, 26);
    chip(env, 'white powder', C.wall.tideAt(17.5, 0.2), P(t, tPow, tPow + 0.3) * (1 - P(t, L2 - 0.3, L2)), '#4A5F7A', 50, 26);
    chip(env, 'repaint?', [15.2, 28, 2.7], P(t, tRep - 0.1, tRep + 0.3) * (1 - P(t, tWat - 0.2, tWat)), '#4A5F7A', 70, 26);
    chip(env, 'it comes back', [11, 28, 2.4], P(t, tWat + 0.2, tWat + 0.5) * (1 - P(t, L3 - 0.3, L3)), RED, 80, 26);
    note(env, P(t, tSrc - 0.6, tSrc - 0.2) * (1 - P(t, L3 - 0.3, L3)), 'DAMP COMES FROM WATER', [['and water has a source', BRAND.orange]]);
    const fa = 1 - P(t, to - 0.3, to);
    [['ground', tThree, [4, 14, 2.6]], ['leak', tApart, [20.1, 29, 9.4]], ['air', tFix, [15, 22, 6.5]]].forEach(([s, t0, at]) => chip(env, s, at, P(t, t0, t0 + 0.3) * fa, '#2F5F92', 30, 26));
    const ta = P(t, TITLE, TITLE + 0.3) * fa;
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(70, 300, 700, 150, 1); env.slam('Damp Walls', 420, 370, 84, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(420 - 180 * e, 420, 360 * e, 6); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['dark', 'bubbling', 'powder', 'repaint', 'water', 'source', 'three', 'apart', 'fix'] };
}
