// Y65 part 0 — OPENING (0 – S1_1). L1 the house on the tile, rooms painted, a rain cloud drifting over its outer face ("the last job · the first
// thing seen"); L2 three blank paint tins roll onto the tile, chips name them on the words (distemper · emulsion · exterior), orange "What goes
// where?"; L3 a wall section rises and its layers fan apart on "under"; title card "Paint types · explained".
import { W, chip, note } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tSees = w('L1', 'sees'), L2 = tl.start('L2'), tShop = w('L2', 'shop'), tDist = w('L2', 'distemper'), tEmul = w('L2', 'emulsion'), tPrim = w('L2', 'primer'), tExt = w('L2', 'exterior'), tGo = w('L2', 'go');
  const L3 = tl.start('L3'), tUnder = w('L3', 'under'), TITLE = w('L3', 'checks') - 0.6;
  const keys = [HOLD(0, cam(K.wide, { s: 17, yaw: -0.62, fy: 24 })), HOLD(tSees - 0.8, cam(K.house, { s: 26, yaw: -0.55 })),
    HOLD(tShop - 0.2, cam(K.tins, { s: 60, yaw: -0.3 })), HOLD(tGo - 0.6, cam(K.tins, { s: 66, yaw: -0.12, pitch: 1.18 })),
    HOLD(L3 + 0.1, cam(K.stack, { s: 52, yaw: -0.55 })), HOLD(TITLE, cam(K.wide, { s: 16, yaw: -0.4 })), HOLD(to + 0.4, cam(K.wide, { s: 16.5, yaw: -0.34 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.walls.set({ store: { kind: 'dist', paint: 1 }, child: { kind: 'emul', paint: 1 }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
    C.weather.set({ cloud: P(t, 0.3, 1.3), rain: P(t, 1.0, 1.8) * (1 - P(t, L2 + 1, L2 + 2)), t, cloudDx: -1 + 2 * P(t, 0, 14) });
    env.rain(0.5 * P(t, 1.0, 1.8) * (1 - P(t, L2 + 1, L2 + 2)));
    const tt = [tDist, tEmul, tExt]; C.tins.forEach((tn, i) => tn.set({ show: P(t, tt[i] - 0.9, tt[i] + 0.1), ring: i === 0 ? 0 : 0, t }));
    C.stackA.set({ show: P(t, L3 - 0.3, L3 + 0.6), fan: P(t, tUnder - 0.2, tUnder + 1.2) });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    note(env, P(t, 0.8, 1.3) * (1 - P(t, L2 - 0.3, L2)), 'PAINT', [['the last job', INK], ['the first thing everyone sees', BRAND.orange, P(t, tSees - 0.6, tSees - 0.2)]], { w: 640 });
    const fa = 1 - P(t, L3 - 0.3, L3);
    const tt = [tDist, tEmul, tExt]; C.tins.forEach((tn, i) => chip(env, tn.word, tn.at(), P(t, tt[i] - 0.1, tt[i] + 0.3) * fa, '#2F5F92', 30, 26));
    chip(env, 'primer · putty', [22.7, 4.6, -0.6], P(t, tPrim - 0.1, tPrim + 0.3) * (1 - P(t, tExt - 0.2, tExt)), '#4A5F7A', 0, 24);
    note(env, P(t, tGo - 0.8, tGo - 0.4) * fa, 'IN THE PAINT SHOP', [['What goes where?', BRAND.orange]], { w: 600 });
    chip(env, "what's under the paint?", C.stackA.top(4), P(t, tUnder + 0.5, tUnder + 0.9) * (1 - P(t, TITLE - 0.4, TITLE)), BRAND.orange, 20, 26);
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 170, 1); env.slam('Paint types · explained', 960, 742, 76, t, TITLE + 0.05);
      env.O.text('DISTEMPER · EMULSION · EXTERIOR · NO BRANDS', 960, 808, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 832, 400 * e, 5); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['last', 'first', 'sees', 'shop', 'distemper', 'emulsion', 'primer', 'putty', 'exterior', 'under', 'checks', 'lasts'] };
}
