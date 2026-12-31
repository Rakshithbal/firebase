// Y17 part 0 — OPENING (0 – S1_1). The tile lifts out of the miniature city; the three layouts A, B, C build at once (C with its upper floor).
// L2: title card "3BHK House Plan Ideas" (3BHK orange). L3: three red problems on their words (dark middle room on A, toilet door into the dining on A,
// a bedroom with no wardrobe wall on B). L4: the agenda card (needs · layouts · bathrooms · storage · mistakes) with A / B / C chips.
import { glass, chip, RED, W } from './_y17.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, K, O, ctx, INK, LIFT } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tDark = w('L3', 'dark'), tDoor = w('L3', 'toilet'), tWard = w('L3', 'bedrooms'), TITLE = w('L2', '3bhk') - 0.15;
  const AG = [['what a 3BHK needs', w('L4', 'needs')], ['three layout ideas', w('L4', 'layout')], ['bathrooms', w('L4', 'bathrooms')], ['smart storage', w('L4', 'storage')], ['mistakes to avoid', w('L4', 'mistakes')]];
  const C = K.cams;
  const keys = [HOLD(0, Object.assign({}, C.high, { s: 11.5 })), HOLD(3.2, Object.assign({}, C.wide, { s: 13.2 })), HOLD(L2 + 0.8, Object.assign({}, C.wide, { s: 13.8, yaw: -0.55 })),
    HOLD(L3 - 0.2, Object.assign({}, C.A, { s: 22, fx: 18, fy: 20, tx: 1180, pitch: 1.12 })), HOLD(tWard - 0.3, Object.assign({}, C.A, { s: 22, fx: 22, fy: 20, tx: 1180, pitch: 1.12 })),
    HOLD(L4 + 0.4, Object.assign({}, C.wide, { s: 12.6, pitch: 1.06, tx: 1240 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 13, pitch: 1.06, tx: 1240, yaw: -0.6 }))];
  const rooms = (n, t0) => Array.from({ length: n }, (_, i) => t0 + i * 0.16);
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const lift = U.easeInOut(P(t, 0.1, 1.8)); env.tileRoot.position.y = LIFT.y - 6 * (1 - lift); env.setCity(0.22 + 0.5 * (1 - lift));
    K.houses.forEach((h, i) => { const t0 = 0.9 + i * 0.45; h.slab.set(P(t, t0 - 0.6, t0));
      h.buildIn(t, { slab: [t0 - 0.6, t0], shell: [t0 + 0.2, t0 + 1.3], rooms: rooms(h.ground.rooms.length, t0), door: [t0 + 2.2, t0 + 2.8], window: [t0 + 1.6, t0 + 2.4], storeyDelay: 1.4, landscape: [0, 0.1] }); });
    env.stage.setAO(P(t, 1.2, 2.6));
    const dk = P(t, tDark - 0.2, tDark + 0.3) * (1 - P(t, L4 - 0.3, L4)); K.zones.aMidRed.set(dk, 0.6);
    K.badDoor.set(P(t, tDoor - 0.1, tDoor + 0.6), 1 - P(t, L4 - 0.3, L4)); K.zones.aDining.set(P(t, tDoor, tDoor + 0.4) * (1 - P(t, L4 - 0.3, L4)), 0.4);
    K.zones.bBedRed.set(P(t, tWard - 0.1, tWard + 0.3) * (1 - P(t, L4 - 0.3, L4)), 0.55);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, L3 - 0.4, L3 - 0.05));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 640, 1000, 200, 1);
      const sc = U.lerp(1.2, 1, U.easeOut(P(t, TITLE, TITLE + 0.4))); ctx.save(); ctx.translate(960, 728); ctx.scale(sc, sc); ctx.font = '700 80px "Cormorant"'; ctx.textBaseline = 'middle';
      const a1 = '3BHK', a2 = ' House Plan Ideas', w1 = ctx.measureText(a1).width, w2 = ctx.measureText(a2).width, x0 = -(w1 + w2) / 2; ctx.shadowColor = 'rgba(0,40,45,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
      ctx.textAlign = 'left'; ctx.fillStyle = BRAND.orange; ctx.fillText(a1, x0, 0); ctx.fillStyle = INK; ctx.fillText(a2, x0 + w1, 0); ctx.restore();
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 778, 480 * e, 6); ctx.restore();
      O.text('THREE LAYOUTS \u00B7 A NARROWER AND A WIDER PLOT', 960, 810, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
    const fa = 1 - P(t, L4 - 0.3, L4);
    chip(env, 'dark middle room', env.scrK(0, 4.8, 25.5, 6.5), P(t, tDark, tDark + 0.3) * fa, RED);
    chip(env, 'toilet door \u2192 dining table', env.scrK(0, 14.5, 16, 6.5), P(t, tDoor + 0.2, tDoor + 0.5) * fa, RED);
    chip(env, 'no wall for a wardrobe', env.scrK(1, 6, 10, 6.5), P(t, tWard, tWard + 0.3) * fa, RED);
    const ga = P(t, AG[0][1] - 0.5, AG[0][1] - 0.1) * (1 - P(t, to - 0.4, to));
    if (ga > 0.01) { env.card(70, 250, 560, 420, ga); O.text('IN THIS VIDEO', 110, 296, 22, '#FFB37E', 800, 'left', ga, 'Inter', 5);
      AG.forEach(([s, t0], i) => { const k = P(t, t0 - 0.15, t0 + 0.25) * ga; O.text(String(i + 1), 122, 360 + i * 64, 30, BRAND.orange, 800, 'center', k, 'Inter'); O.text(s, 160, 360 + i * 64, 42, i === 1 ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const la = P(t, AG[1][1] - 0.1, AG[1][1] + 0.3) * (1 - P(t, to - 0.4, to));
    [['A', 0, 10], ['B', 1, 16], ['C', 2, 10]].forEach(([s, i, x], k) => chip(env, s, env.scrK(i, x, -2.2, 0.5), la * P(t, AG[1][1] + k * 0.15, AG[1][1] + k * 0.15 + 0.3), BRAND.orange, 30));
  }
  return { from, to, keys, update, draw, words: ['3bhk', 'dark', 'toilet', 'wardrobe', 'needs', 'layout', 'mistakes'] };
}
