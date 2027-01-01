// Y64 part 0 — OPENING (0 – S1_1). L1 two sand heaps rise on the lifted tile, one warm (river sand), one grey (M-sand), with their name stakes.
// L2 a plain tipper truck with a BLANK name board rolls past in front of them and drives off ("the name on the truck doesn't tell you").
// L3 a clear jar rises at the front; title card "River sand or M-sand" with the five topics. No numbers.
import { W, note, chip } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams, L = S.LAY;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tOp = w('L1', 'opinions'), L2 = tl.start('L2'), tName = w('L2', 'name'), tTruck = w('L2', 'truck'), tGood = w('L2', 'good');
  const L3 = tl.start('L3'), TITLE = L3 + 0.2, tFrom = w('L3', 'comes'), tGr = w('L3', 'grains'), tJar = w('L3', 'jar'), tJob = w('L3', 'job'), tLoad = w('L3', 'load');
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 21, yaw: -0.75 })), HOLD(2.4, Object.assign({}, K.heaps, { s: 35 })), HOLD(L2 + 0.1, Object.assign({}, K.truck, { s: 40, fx: 15, fy: 8, yaw: -0.2 })),
    HOLD(tGood, Object.assign({}, K.truck, { s: 42, fx: 15, fy: 8, yaw: -0.38 })), HOLD(L3 + 0.3, Object.assign({}, K.heaps, { s: 29, fy: 11, ty: 430, yaw: -0.3 })), HOLD(to + 0.4, Object.assign({}, K.heaps, { s: 31, fy: 11, ty: 430, yaw: -0.15 }))];
  const inWin = (t) => t >= from && t < to + 0.05;
  function update(t) {
    if (!inWin(t)) return;
    S.heapR.set(P(t, 0.4, 1.4), ...L.heapR); S.heapM.set(P(t, 0.9, 1.9), ...L.heapM);
    S.stakeR.set(P(t, 1.6, 2.2), L.heapR[0], L.heapR[1] - 4.6); S.stakeM.set(P(t, 1.9, 2.5), L.heapM[0], L.heapM[1] - 4.6);
    // the truck rolls in, pauses in front of the heaps, then drives off
    const drive = P(t, L2 - 0.6, tName + 0.2), leave = P(t, tGood + 0.3, L3 + 0.8);
    S.truck.set(drive > 0 && leave < 1 ? 1 : 0, 16.5, 4.2, drive, 0, 1, leave);
    S.jarA.set(P(t, tJar - 0.4, tJar + 0.2), L.jar[0], L.jar[1] - 1.5, { silt: 0.25, settle: 1 });
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return; const end = 1 - P(t, TITLE - 0.4, TITLE);
    note(env, P(t, tOp - 0.6, tOp - 0.2) * (1 - P(t, L2 - 0.3, L2)), 'HONEST COMPARE', [['river sand or M-sand?', INK], ['strong opinions both ways', BRAND.orange]], { w: 600 });
    chip(env, 'the name tells you little', S.truck.bedPt(), P(t, tTruck, tTruck + 0.3) * (1 - P(t, tGood + 0.2, tGood + 0.5)) * end, BRAND.orange, 30, 24);
    note(env, P(t, tGood - 0.5, tGood - 0.1) * end, 'WHAT MATTERS', [['is this sand any good?', INK]], { w: 560 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(440, 640, 1040, 200, 1); env.slam('River sand or M-sand', 960, 718, 84, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 220 * e, 766, 440 * e, 6); ctx.restore();
      const ks = [['WHERE FROM', tFrom], ['GRAINS', tGr], ['JAR CHECK', tJar], ['WHICH JOB', tJob], ['EVERY LOAD', tLoad]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 36, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 806, 20, '#FFE3CC', 800, 'left', ta * (0.3 + 0.7 * P(t, t0 - 0.3, t0)), 'Inter', 4); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 806, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      O.text('WHAT TO USE WHERE', 960, 668, 18, '#FFB37E', 800, 'center', ta, 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['opinions', 'name', 'truck', 'good', 'jar'] };
}
