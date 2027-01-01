// Y68 chapter 6 — Close (S6_1–S6_3). The roof settles back onto the finished house; the snag board stands fully ticked by the gate; a checklist card
// ticks its five lines on the words (tiles, walls, paint · doors and windows · water and drains · switches and power · fixed before you pay); slow
// pull-back to the wide view; then the BNB end card.
import { W, note, tick, TEAL } from './_ui.js';
import { scene } from './_snag.js';
export default function (env) {
  const { U, tl, T, BRAND, INK, HOLD, S, ctx, O } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tk = [w('S6_1', 'tap'), w('S6_1', 'door'), w('S6_1', 'water'), w('S6_1', 'switch'), w('S6_2', 'fixed')], s2 = tl.start('S6_2'), s3 = tl.start('S6_3'), tEng = w('S6_3', 'engineer');
  const LINES = ['tiles, walls and paint', 'doors and windows', 'water and drains', 'switches and power', 'fixed before you pay'];
  const keys = [HOLD(from + 0.6, cam(K.hero, { s: 16, yaw: -0.55, fy: 16 })), HOLD(s2 - 0.2, cam(K.gate, { s: 24, yaw: -0.3, fx: 18, fy: 6, fz: 4.5 })), HOLD(s3 + 0.3, cam(K.wide, { s: 14, fy: 16, fz: 4 })), HOLD(to + 0.5, cam(K.wide, { s: 13.5, fy: 16, fz: 4, yaw: -0.2 }))];
  return { from, to, keys, words: ['tap', 'door', 'water', 'switch', 'fixed', 'ticked', 'engineer'],
    update(t) { if (t < from) return; S.roof.set(1 - P(t, from, from + 2.2), 0); scene(env, 11, 11, 1); S.token.set(1, 1, 1, 1); S.water.set({ fill: 1 }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return;
      const a = P(t, from + 0.4, from + 0.9) * (1 - P(t, s3 - 0.3, s3)) * fade; if (a > 0.01) { ctx.save(); ctx.globalAlpha *= a; env.card(70, 280, 620, 96 + 5 * 56, 1);
        O.text('HANDOVER DAY', 110, 326, 22, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        LINES.forEach((s, i) => { const k = P(t, tk[i] - 0.1, tk[i] + 0.35); O.text(s, 170, 384 + i * 56, 40, i === 4 ? BRAND.orange : INK, 700, 'left', 0.45 + 0.55 * k, 'Cormorant'); tick(ctx, 112, 376 + i * 56, k, TEAL, 0.9); }); ctx.restore(); }
      const b = P(t, s3 - 0.2, s3 + 0.2) * fade; note(env, b, 'SAVE THIS FOR HANDOVER DAY', [['and walk it with your engineer', TEAL, P(t, tEng - 0.4, tEng)]], { w: 640 }); } };
}
