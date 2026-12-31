// Y20 part 0 — OPENING (0 – S1_1). The wall section rises on the tile; L1 a thin crack draws itself from the window corner ("just the paint?" grey ·
// "or is something moving?" orange). L2 card: most are harmless · some are an early warning. L3 three sample panels rise (hairline · diagonal ·
// horizontal) and the title "Wall Cracks" lands with the three promises.
import { W, chip, note, GREY } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tLine = w('L1', 'line'), tPaint = w('L1', 'paint'), tMove = w('L1', 'moving'), L2 = tl.start('L2'), tHarm = w('L2', 'harmless'), tWarn = w('L2', 'warning');
  const L3 = tl.start('L3'), tThree = w('L3', 'three'), tCause = w('L3', 'causes'), tEng = w('L3', 'engineer'), TITLE = tThree - 0.1;
  const K = C.cams;
  const keys = [HOLD(0, Object.assign({}, K.window, { s: 40, yaw: -0.5, fz: 6.5 })), HOLD(tLine - 0.2, Object.assign({}, K.window, { s: 54 })), HOLD(L2 + 0.2, Object.assign({}, K.front, { s: 30 })),
    HOLD(L3 + 0.4, Object.assign({}, K.samples, { s: 38, ty: 440 })), HOLD(to + 0.4, Object.assign({}, K.samples, { s: 40, yaw: -0.45, ty: 440 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    C.wall.set(P(t, 0.1, 1.1)); C.diagonal.set(P(t, tLine - 0.3, tLine + 1.4)); C.hairline.set(P(t, tHarm - 0.4, tHarm + 0.8), undefined, 1 - P(t, L3, L3 + 0.6));
    C.samples.forEach((s, i) => s.set(P(t, tThree - 0.3 + i * 0.25, tThree + 0.5 + i * 0.25)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const fa = 1 - P(t, L2 - 0.3, L2);
    chip(env, 'just the paint?', [C.at.DIAG.mid[0] - 1.5, 19.6, C.at.DIAG.mid[2] + 2.4], P(t, tPaint - 0.2, tPaint + 0.2) * fa, '#7D7770', 40, 26);
    chip(env, 'or is something moving?', [C.at.DIAG.b[0] + 1.5, 19.6, C.at.DIAG.b[2] + 1.6], P(t, tMove - 0.3, tMove + 0.1) * fa, BRAND.orange, 40, 26);
    const a2 = P(t, tHarm - 0.4, tHarm) * (1 - P(t, L3 - 0.2, L3 + 0.2));
    note(env, a2, 'MOST CRACKS', [['are harmless', INK], ['some are an early warning', BRAND.orange, P(t, tWarn - 0.4, tWarn)]]);
    const C3 = [['hairline', 0], ['diagonal', 1], ['horizontal', 2]];
    C3.forEach(([s, i]) => chip(env, s, C.samples[i].top, P(t, tThree + 0.3 + i * 0.3, tThree + 0.6 + i * 0.3) * (1 - P(t, to - 0.3, to)), '#2F5F92', 10, 24));
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(560, 700, 800, 170, 1); env.slam('Wall Cracks', 960, 772, 84, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 818, 400 * e, 6); ctx.restore();
      const ks = [['3 TYPES', tThree], ['CAUSES', tCause], ['WHEN TO CALL AN ENGINEER', tEng]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 44, tot = ws.reduce((a, b) => a + b, 0) + gap * 2; ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 848, 20, i === 2 ? '#FFB37E' : '#FFE3CC', 800, 'left', ta * P(t, t0 - 0.3, t0), 'Inter', 4); if (i < 2) O.text('\u00B7', x + ws[i] + gap / 2, 848, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; }); }
  }
  return { from, to, keys, update, draw, words: ['line', 'moving', 'harmless', 'warning', 'engineer'] };
}
