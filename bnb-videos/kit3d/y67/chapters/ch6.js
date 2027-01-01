// Y67 chapter 6 — Close (S6_1–S6_3). The cured slab on the ground-floor shell, water ponds catching the light; the camera drops under it once more to
// the braced props, then rises to the close checklist board, whose five rows tick on the VO: shuttering and props · cover blocks · conduits and sleeves ·
// no stopping halfway · curing plan. Slow orbit to the BNB end card.
import { W, note, under, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, T, ctx, BRAND, INK, HOLD, S } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'props'), w('S6_1', 'cover'), w('S6_1', 'conduit'), w('S6_1', 'pour'), w('S6_1', 'curing')], s2 = tl.start('S6_2'), tTruck = w('S6_2', 'truck'), tCant = w('S6_2', "can't"), s3 = tl.start('S6_3'), tSave = w('S6_3', 'save'), tWalk = w('S6_3', 'walk');
  const yardList = { s: 66, yaw: -0.18, pitch: 1.26, tx: 1240, ty: 560, fx: 15, fy: 1.5, fz: 7.6 };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.front, { s: 24, yaw: -0.3, fz: 7 })), HOLD(tk[1] + 0.3, Object.assign({}, K.front, { s: 24, yaw: -0.1, fz: 7 })), HOLD(tk[2] + 0.4, yardList),
    HOLD(s2 + 0.3, Object.assign({}, yardList, { yaw: 0.0 })), HOLD(s2 + 1.8, Object.assign({}, K.wide, { s: 17, yaw: -0.35, fz: 9 })), HOLD(s3 + 0.4, Object.assign({}, K.wide, { s: 16, yaw: -0.15, fz: 9 })),
    HOLD(to + 0.5, Object.assign({}, K.wide, { s: 16, yaw: 0.05, fz: 9 }))];
  const fk = (t) => P(t, from + 0.4, tk[0] + 0.6) * (1 - P(t, tk[1] + 0.3, tk[2] + 0.4));
  return { from, to, keys, words: ['props', 'cover', 'conduit', 'pour', 'curing', 'truck', "can't", 'engineer'],
    update(t) { if (t < from) return;
      S.opening.set(1); S.sleeves.set(1); S.props.set(1, 0, 0, 1, 0); S.concrete.set(1, 1, null, 0, 0, 1, 0, 1); S.ponds.set(1, 1, t, 0); S.sacks.set(1);
      const n = tk.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0); S.closeList.set(P(t, from + 0.3, from + 1.1)); S.closeList.redraw('k' + Math.round(n * 10), n);
      const k = fk(t); if (k > 0.001) { env.free = under(env, k, t); S.underLight.set(k); } },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      note(env, P(t, tTruck - 0.6, tTruck - 0.2) * (1 - P(t, tSave - 0.5, tSave - 0.1)), 'CHECK BEFORE THE TRUCK ARRIVES', [['after it leaves, you can\u2019t', BRAND.orange, P(t, tCant - 0.5, tCant - 0.1)]], { w: 640 });
      note(env, P(t, tSave - 0.3, tSave + 0.1), 'SAVE THIS FOR YOUR SLAB DAY', [['walk it with your engineer', TEAL, P(t, tWalk - 0.4, tWalk)]], { w: 640 });
      void INK; ctx.restore(); } };
}
