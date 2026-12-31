// Y48 chapter 6 — Close (S6_1–S6_3). The site settles with every fix in place: bags on the pallet under the tarp, steel on blocks under its cover,
// sand + aggregate on the clean base, level bricks and tile boxes, the store, the wall built. The drawing and the bill folder stand beside a checklist
// board whose five rows tick on the VO: grade from the drawing · a wastage margin · covered storage · check every delivery · a proper bill.
import { W, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, ctx, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tDraw = w('S6_1', 'drawing'), tMargin = w('S6_1', 'margin'), tStore = w('S6_1', 'store'), tCheck = w('S6_1', 'delivery'), tBill = w('S6_1', 'bill'), s2 = tl.start('S6_2'), tProtect = w('S6_2', 'protect'), s3 = tl.start('S6_3'), tSave = w('S6_3', 'save'), tEng = w('S6_3', 'engineer');
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 27, yaw: -0.6, fy: 13 })), HOLD(tDraw, Object.assign({}, K.summary, { s: 54, yaw: -0.4, fy: 12 })), HOLD(s2 + 0.2, Object.assign({}, K.summary, { s: 59, yaw: -0.15, fy: 12 })),
    HOLD(s3 + 0.4, Object.assign({}, K.wide, { s: 30, yaw: -0.2, fy: 13 })), HOLD(to + 0.5, Object.assign({}, K.wide, { s: 31, yaw: 0.05, fy: 13 }))];
  return { from, to, keys, words: ['drawing', 'margin', 'store', 'delivery', 'bill', 'protect', 'engineer'],
    update(t) { if (t < from) return;
      S.pallet.set(1, ...L.cement); S.cement.set({ a: 1, x: L.cement[0], y: L.cement[1], z: S.pallet.TOP }); S.tarpCement.set(1, ...L.cement);
      S.blocks.set(1, ...L.steel); S.steel.set({ a: 1, x: L.steel[0], y: L.steel[1], z: S.blocks.TOP }); S.tarpSteel.set(1, L.steel[0], L.steel[1], S.blocks.TOP);
      S.base.set(1, 24.9, 7.0); S.sand.set(1, ...L.sand, S.base.TOP); S.agg.set(1, ...L.agg, S.base.TOP);
      S.bricks.set(1, ...L.bricks); S.tiles.set(1, ...L.tiles); S.shed.set(1, ...L.shed); S.wall.set(1, 0);
      const n = [tDraw, tMargin, tStore, tCheck, tBill].reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0);
      S.checklist.set(P(t, from + 0.3, from + 1.1), 17.0, 12.8, 0); S.checklist.redraw('c' + Math.round(n * 10), n);
      S.drawing.set(P(t, from + 0.6, from + 1.3), 8.8, 11.4, 0.3, 1, P(t, tDraw - 0.2, tDraw + 0.2) * (1 - P(t, tMargin - 0.2, tMargin)));
      S.folder.set(P(t, from + 0.8, from + 1.5), 23.4, 13.6, 12, -0.4); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      note(env, P(t, tProtect - 0.6, tProtect - 0.2) * (1 - P(t, tSave - 0.5, tSave - 0.1)), 'FIVE HABITS', [['protect your money', INK], ['and the strength of your house', BRAND.orange]], { w: 600 });
      note(env, P(t, tSave - 0.3, tSave + 0.1), 'BEFORE YOUR NEXT ORDER', [['walk through it with your engineer', TEAL, P(t, tEng - 0.4, tEng)]], { w: 660 });
      ctx.restore(); } };
}
