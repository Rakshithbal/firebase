// Y61 part 0 — OPENING (0 – S1_1). L1 two plain tile samples rise side by side on the lifted tile, same colour, same shine ("showroom · almost the
// same"); L2 chips name them (ceramic · vitrified), a blank price card pops over each on "prices" and fades, orange "What are you paying for?";
// L3 the samples split open into cut-through slices on "inside", title card "Vitrified vs ceramic · what you're paying for".
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tShow = w('L1', 'showroom'), tSame = w('L1', 'same'), L2 = tl.start('L2'), tCer = w('L2', 'ceramic'), tVit = w('L2', 'vitrified'), tPrice = w('L2', 'prices'), tPay = w('L2', 'paying');
  const L3 = tl.start('L3'), tIn = w('L3', 'inside'), TITLE = w('L3', 'box') - 1.2;
  const keys = [HOLD(0, cam(K.samples, { s: 40, yaw: -0.36, fz: 1.2 })), HOLD(tSame - 0.6, cam(K.samples, { s: 50, yaw: -0.18, fz: 1.6 })),
    HOLD(tPrice - 0.5, cam(K.samples, { s: 44, yaw: -0.06, pitch: 1.12, fz: 3.2, ty: 640 })), HOLD(L3 + 0.2, cam(K.samples, { s: 56, yaw: -0.1, pitch: 0.98, fy: 8.4, fz: 0.8 })),
    HOLD(TITLE, cam(K.wide, { s: 16, yaw: -0.3 })), HOLD(to + 0.4, cam(K.wide, { s: 16.5, yaw: -0.24 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const show = P(t, 0.2, 1.2), pr = P(t, tPrice - 0.2, tPrice + 0.3) * (1 - P(t, L3 - 0.4, L3 + 0.2)), sp = P(t, tIn - 0.2, tIn + 1.0);
    S.forEach((s) => s.set({ show, price: pr, split: sp, t }));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L3 - 0.3, L3);
    note(env, P(t, tSame - 0.4, tSame) * (1 - P(t, L2 - 0.2, L2 + 0.2)), 'IN THE SHOWROOM', [['two tiles, almost the same', INK]], { w: 640 });
    chip(env, 'ceramic', S[0].top, P(t, tCer - 0.1, tCer + 0.3) * fa, '#2F5F92', 30, 28);
    chip(env, 'vitrified', S[1].top, P(t, tVit - 0.1, tVit + 0.3) * fa, '#2F5F92', 30, 28);
    note(env, P(t, tPay - 0.5, tPay) * fa, 'DIFFERENT PRICES', [['What are you paying for?', BRAND.orange]], { w: 640 });
    chip(env, 'what\'s inside?', S[0].cut(0.5), P(t, tIn + 0.6, tIn + 1.0) * (1 - P(t, TITLE - 0.4, TITLE)), BRAND.orange, -70, 26, 330);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 170, 1); env.slam('Vitrified vs ceramic', 960, 742, 78, t, TITLE + 0.05);
      env.O.text('WHAT YOU\'RE PAYING FOR · NO BRANDS', 960, 808, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 832, 400 * e, 5); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['showroom', 'same', 'ceramic', 'vitrified', 'prices', 'paying', 'inside', 'water', 'room', 'slip', 'box'] };
}
