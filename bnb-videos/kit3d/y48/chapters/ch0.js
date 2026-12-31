// Y48 part 0 — OPENING (0 – S1_1). L1 the site fills: steel rolls in, plain cement bags drop, sand + aggregate heaps grow, bricks and tile boxes stack,
// the wall stands half built. L2 small red problems appear one by one: a red blank tag on the steel, a half-empty truck, a puddle under the cement.
// L3 the brick stack shows a gap and the wall a red "ran out" band. L4 title card "Material Buying Mistakes" with the five topics. No numbers.
import { W, note, chip, RED } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tBudget = w('L1', 'budget'), tQuiet = w('L1', 'quietly'), L2 = tl.start('L2'), tSteel = w('L2', 'steel'), tTruck = w('L2', 'truck'), tRain = w('L2', 'rain');
  const L3 = tl.start('L3'), tMoney = w('L3', 'money'), tWeak = w('L3', 'weaken'), L4 = tl.start('L4'), TITLE = L4 + 0.2;
  const tG = w('L4', 'grade'), tW = w('L4', 'wastage'), tS = w('L4', 'storage'), tD = w('L4', 'unchecked'), tB = w('L4', 'bills');
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 22, yaw: -0.7 })), HOLD(2.2, K.wide), HOLD(L2 + 0.2, Object.assign({}, K.front, { s: 40, fy: 12, yaw: -0.2 })),
    HOLD(tRain + 0.2, Object.assign({}, K.front, { s: 44, fy: 11, yaw: -0.35 })), HOLD(L3 + 0.4, Object.assign({}, K.stacks, { s: 38, fy: 19, yaw: -0.5 })),
    HOLD(L4 + 0.5, Object.assign({}, K.wide, { s: 25, ty: 450, yaw: -0.3 })), HOLD(to + 0.4, Object.assign({}, K.wide, { s: 28, ty: 450, yaw: -0.15 }))];
  const inWin = (t) => t >= from && t < to + 0.05;
  function update(t) {
    if (!inWin(t)) return;
    const st = (i) => P(t, 0.4 + i * 0.55, 1.2 + i * 0.55);
    S.steel.set({ a: st(0) > 0 ? 1 : 0, x: L.steel[0], y: L.steel[1], roll: st(0), tone: 0 });
    S.steelTag.set(P(t, tSteel - 0.3, tSteel + 0.1), L.steel[0] + 4.9, L.steel[1] - 1.0, 0, 'bad');
    const wet = P(t, tRain - 0.2, tRain + 0.4);
    const shortK = P(t, tTruck - 0.2, tTruck + 0.3); S.cement.set({ a: st(1) > 0 ? 1 : 0, x: L.cement[0], y: L.cement[1], drop: st(1), tone: wet * 0.7, count: 18 - Math.round(4 * shortK) });
    S.puddle.set(wet, L.cement[0], L.cement[1], 1);
    S.sand.set(st(2), ...L.sand); S.agg.set(st(2.6), ...L.agg);
    const gapK = P(t, tMoney - 0.4, tMoney + 0.6);
    S.bricks.set(st(3.4), ...L.bricks, 1 - 0.45 * gapK); S.tiles.set(st(4), ...L.tiles);
    S.wall.set(0.12 + 0.43 * P(t, 1.5, 4.0), P(t, tWeak - 0.3, tWeak + 0.3) * (1 - P(t, TITLE - 0.4, TITLE)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return; const end = 1 - P(t, TITLE - 0.4, TITLE);
    note(env, P(t, tBudget - 0.4, tBudget) * (1 - P(t, L2 - 0.4, L2)), 'MATERIALS', [['a big part of your budget', INK], ['small mistakes add up quietly', BRAND.orange, P(t, tQuiet - 0.5, tQuiet - 0.1)]], { w: 640 });
    chip(env, 'wrong type', S.steelTag.top(), P(t, tSteel, tSteel + 0.3) * end, RED, 10, 24, -60);
    chip(env, 'short by a few bags', S.cement.top(), P(t, tTruck + 0.2, tTruck + 0.5) * (1 - P(t, tRain - 0.3, tRain)) * end, RED, 30, 24);
    chip(env, 'left in the rain', S.cement.top(), P(t, tRain, tRain + 0.3) * end, RED, 30, 24);
    chip(env, 'ran short', S.bricks.top(), P(t, tMoney, tMoney + 0.3) * end, RED, 20, 24);
    note(env, P(t, L3 - 0.3, L3 + 0.1) * end, 'TOGETHER', [['they cost you money', INK, P(t, tMoney - 0.4, tMoney)], ['and can weaken the house', '#FFD2CA', P(t, tWeak - 0.4, tWeak)]], { kc: '#FF8A7A', w: 620 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(440, 660, 1040, 190, 1); env.slam('Material Buying Mistakes', 960, 735, 80, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 220 * e, 780, 440 * e, 6); ctx.restore();
      const ks = [['GRADE', tG], ['WASTAGE', tW], ['STORAGE', tS], ['DELIVERY', tD], ['BILLS', tB]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 818, 20, '#FFE3CC', 800, 'left', ta * (0.3 + 0.7 * P(t, t0 - 0.3, t0)), 'Inter', 4); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 818, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      O.text('FIVE BUYER-SIDE MISTAKES', 960, 688, 18, '#FFB37E', 800, 'center', ta, 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['budget', 'quietly', 'steel', 'truck', 'rain', 'money', 'weaken'] };
}
