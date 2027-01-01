// Y53 part 0 — OPENING (0 – S1_1). L1: the half-built house stands on the lifted tile (columns + part walls, no slab) — "before the first brick".
// L2: a spoken-promise card floats above the house and dissolves in red; five mini markers pop in on their words (dotted path · scope board · ladder ·
// clipboard · change card). L3: title "Contractor-Hiring Mistakes".
import { W, chip, note, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tBrick = w('L1', 'brick'), tPick = w('L1', 'pick'), L2 = tl.start('L2'), L3 = tl.start('L3');
  const M = [w('L2', 'decision'), w('L2', 'promise'), w('L2', 'advance'), w('L2', 'checking'), w('L2', 'phone')], TITLE = L3 + 0.3;
  const keys = [HOLD(0, cam(K.hero, { s: 17, yaw: -0.55, tx: 1250 })), HOLD(3.0, cam(K.hero, { s: 20, yaw: -0.4, tx: 1250 })), HOLD(M[1] - 0.8, cam(K.house, { s: 20, yaw: -0.2, fx: 9, fy: 16, fz: 10, ty: 600, tx: 1250 })),
    HOLD(M[2] + 0.2, cam(K.markers, { s: 38, pitch: 0.92, ty: 700 })), HOLD(L3 + 0.2, cam(K.wide, { s: 17, fy: 12, ty: 640 })), HOLD(to + 0.4, cam(K.wide, { s: 18, fy: 12, ty: 640, yaw: -0.25 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.house.set(0.6 + 1.9 * P(t, 0.5, tBrick + 0.5));
    S.promise.set(P(t, M[1] - 0.3, M[1] + 0.2), P(t, M[1] + 0.9, M[2]), P(t, M[2], M[2] + 0.8));
    S.markers.each(M.map((tm) => P(t, tm - 0.15, tm + 0.3)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.8, 1.3) * (1 - P(t, L2 - 0.3, L2)), 'BEFORE THE FIRST BRICK', [['many problems start here', INK], ['the day you pick a contractor', BRAND.orange, P(t, tPick - 0.4, tPick)]], { w: 660 });
    chip(env, 'a spoken promise', S.promise.at, P(t, M[1] + 0.6, M[1] + 1.0) * (1 - P(t, M[2] + 0.2, M[2] + 0.6)), RED, 150, 26);
    const lab = ['quick choice', 'no written scope', 'big advance', 'no checks', 'changes by phone']; const fa = 1 - P(t, TITLE - 0.3, TITLE);
    lab.forEach((s, i) => chip(env, s, S.markers.at[i], P(t, M[i], M[i] + 0.3) * fa, i % 2 ? '#2F5F92' : '#4A5F7A', 20, 24));
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 150, 920, 150, 1); env.slam('Contractor-Hiring Mistakes', 960, 220, 74, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 268, 400 * e, 6); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['brick', 'contractor', 'decision', 'promise', 'advance', 'checking', 'phone', 'five'] };
}
