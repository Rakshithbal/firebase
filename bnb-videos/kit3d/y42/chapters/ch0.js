// Y42 part 0 — OPENING (0 – S1_1). L1: the house rises stage by stage while the money stack + gauge drain faster; the house stalls at the slab
// stage in red with exposed starter bars ("planned badly"). L2: rewind (house down, stack refills); five mini markers pop in on their words
// (estimate board · glass jar · stage strip · change card · ledger). L3: title "Budget Mistakes".
import { W, chip, note, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tExp = w('L1', 'expensive'), tBad = w('L1', 'badly'), L2 = tl.start('L2'), L3 = tl.start('L3');
  const M = [w('L2', 'number'), w('L2', 'cushion'), w('L2', 'paid'), w('L2', 'changes'), w('L2', 'track')], TITLE = L3 + 0.3;
  const keys = [HOLD(0, cam(K.hero, { s: 17, yaw: -0.55, tx: 1250 })), HOLD(3.0, cam(K.hero, { s: 20, yaw: -0.4, tx: 1250 })), HOLD(tBad - 0.6, cam(K.hero, { s: 24, yaw: -0.2, fx: 14, fz: 6, tx: 1250 })),
    HOLD(L2 + 0.4, cam(K.markers, { s: 38, pitch: 0.92, ty: 700 })), HOLD(L3 + 0.2, cam(K.wide, { s: 17, fy: 12, ty: 640 })), HOLD(to + 0.4, cam(K.wide, { s: 18, fy: 12, ty: 640, yaw: -0.25 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const rw = P(t, L2, L2 + 1.2);   // rewind
    const g = 3.65 * P(t, 0.6, tBad);
    const red = P(t, tBad - 0.3, tBad + 0.4) * (1 - rw);
    S.house.set(g * (1 - rw), red);
    const lv = 1 - 0.97 * U.easeOut(P(t, 0.6, tBad - 0.4));
    S.money.set(lv + (1 - lv) * rw, 'red', P(t, tExp, tBad) * (1 - rw), null, P(t, 0.1, 0.8));
    S.markers.each(M.map((tm) => P(t, tm - 0.15, tm + 0.3)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const rw = P(t, L2 - 0.3, L2);
    chip(env, 'money runs out', S.money.top(), P(t, tExp - 0.3, tExp + 0.2) * (1 - rw), RED, 30, 26);
    chip(env, 'stalls at the slab', S.house.top(), P(t, tBad - 0.2, tBad + 0.2) * (1 - rw), RED, 30, 26);
    note(env, P(t, 0.8, 1.3) * (1 - rw), 'MOST FAMILIES RUN OUT OF MONEY', [['not because the house was too costly', INK], ['because the money was planned badly', BRAND.orange, P(t, tBad - 0.4, tBad)]], { w: 720 });
    const lab = ['incomplete estimate', 'no cushion', 'paid ahead', 'unwritten changes', 'no tracking']; const fa = 1 - P(t, TITLE - 0.3, TITLE);
    lab.forEach((s, i) => chip(env, s, S.markers.at[i], P(t, M[i], M[i] + 0.3) * fa, i % 2 ? '#2F5F92' : '#4A5F7A', 20, 24));
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(560, 150, 800, 150, 1); env.slam('Budget Mistakes', 960, 220, 80, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 268, 400 * e, 6); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['badly', 'number', 'cushion', 'paid', 'changes', 'track', 'five'] };
}
