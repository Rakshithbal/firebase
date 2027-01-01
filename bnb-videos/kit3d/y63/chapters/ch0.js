// Y63 part 0 — OPENING (0 – S1_1). L1 three wall samples rise on the lifted tile one after another (red · grey · pale), course by course ("walls · a big share
// of the material"); L2 a loose unit drops in front of each and chips name them on the words (red brick · fly-ash brick · AAC block), "each has trade-offs";
// L3 the compare list ticks through on a card, then the title card "Red brick · fly-ash brick · AAC block".
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), S = C.samples, Lz = C.loose;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), tRed = w('L2', 'red'), tFly = w('L2', 'flyash'), tAac = w('L2', 'aac'), tTrade = w('L2', 'tradeoffs');
  const L3 = tl.start('L3'), tHon = w('L3', 'honestly'), TITLE = w('L3', 'cracks') - 0.6;
  const keys = [HOLD(0, cam(K.wide, { s: 17, yaw: -0.5 })), HOLD(1.6, cam(K.samples, { s: 30, yaw: -0.3 })),
    HOLD(L2 + 0.6, cam(K.units, { s: 40, yaw: -0.16, fy: 7.2, fz: 0.8 })), HOLD(tTrade - 0.6, cam(K.samples, { s: 36, yaw: -0.08 })),
    HOLD(TITLE - 0.4, cam(K.wide, { s: 16, yaw: -0.3 })), HOLD(to + 0.4, cam(K.wide, { s: 16.5, yaw: -0.24 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.forEach((s, i) => { const t0 = 0.3 + i * 0.9; s.set({ show: P(t, t0, t0 + 0.6), build: P(t, t0 + 0.2, t0 + 2.2) }); });
    const tu = [tRed, tFly, tAac]; Lz.forEach((u, i) => u.set({ show: P(t, tu[i] - 0.5, tu[i] + 0.1), glow: U.bump(t, tu[i] + 0.2, 0.4) }));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 1.2, 1.6) * (1 - P(t, L2 - 0.3, L2)), 'ANY HOUSE', [['walls take a big share', INK], ['of the material', INK]], { w: 560 });
    const fa = 1 - P(t, L3 + 1.2, L3 + 1.6), tu = [tRed, tFly, tAac], names = ['red brick', 'fly-ash brick', 'AAC block'];
    Lz.forEach((u, i) => chip(env, names[i], u.top, P(t, tu[i] - 0.1, tu[i] + 0.3) * fa, '#2F5F92', 36, 28));
    note(env, P(t, tTrade - 0.5, tTrade) * (1 - P(t, L3 - 0.2, L3 + 0.2)), 'A REAL CHOICE', [['which one?', BRAND.orange], ['each one has trade-offs', INK]], { w: 560 });
    const items = ['what it\'s made of', 'weight', 'heat', 'how it\'s laid', 'water · plaster · cracks'], words = ['made', 'weight', 'heat', 'laid', 'water'];
    const la = P(t, tHon - 0.4, tHon) * (1 - P(t, TITLE - 0.4, TITLE)); if (la > 0) { env.card(70, 260, 520, 360, la); env.O.text('COMPARE BY TYPE', 110, 306, 22, '#FFB37E', 800, 'left', la, 'Inter', 5);
      items.forEach((s, i) => { const k = P(t, w('L3', words[i]) - 0.2, w('L3', words[i]) + 0.1); env.O.text(s, 112, 362 + i * 50, 36, k > 0.5 ? INK : 'rgba(255,255,255,0.35)', 700, 'left', la, 'Cormorant'); }); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(410, 690, 1100, 170, 1); env.slam('Red brick · fly-ash brick · AAC block', 960, 752, 66, t, TITLE + 0.05);
      env.O.text('AN HONEST COMPARE · BY TYPE · NO BRANDS', 960, 818, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 840, 400 * e, 5); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['walls', 'material', 'choice', 'red', 'flyash', 'aac', 'tradeoffs', 'honestly', 'weight', 'heat', 'laid', 'water', 'plaster', 'cracks'] };
}
