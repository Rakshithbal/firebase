// Y18 part 0 — OPENING (0 – S1_1). Two half-scale houses rise side by side: left busy (many materials), right plain (one band, two colours).
// L2: the plain one is tagged on "simple / colour / fixing"; L3: stains + a lifting panel appear on the busy one under a short shower;
// L4: the agenda, then the title "Low Budget Elevation Ideas" with "Low Budget" in orange.
import { say, chip, win, ORANGE, RED, TEAL } from './_say.js';
export default function (env) {
  const { U, tl, HOLD, B, H, O, ctx, INK, BRAND } = env; const P = U.prog, w = (id, x, n) => tl.word(id, x, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tSimple = w('L2', 'simple'), tLines = w('L2', 'lines'), tColour = w('L2', 'colour'), tFix = w('L2', 'fixing'), tTired = w('L3', 'tired'), tMons = w('L3', 'monsoons');
  const tVideo = w('L4', 'video'), TITLE = tl.end('L4') - 1.2;
  const AG = [['principles', w('L4', 'principles')], ['budget ideas', w('L4', 'budget')], ['colour', w('L4', 'colour')], ['low-upkeep finishes', w('L4', 'finishes')], ['what to skip', w('L4', 'skip')]];
  const C = B.cams;
  const R = Object.assign({}, C.twins, { s: 30, fx: 22.8, fy: 7, fz: 6, yaw: -0.3, tx: 1180 }), Lf = Object.assign({}, C.twins, { s: 30, fx: 8, fy: 7, fz: 6, yaw: -0.5, tx: 1180 });
  const keys = [HOLD(0, Object.assign({}, C.twins, { s: 19, pitch: 1.02 })), HOLD(L2 - 0.4, Object.assign({}, C.twins, { s: 21 })), HOLD(L2 + 1.1, R), HOLD(L3 - 0.5, Object.assign({}, R, { s: 32 })),
    HOLD(L3 + 0.8, Lf), HOLD(L4 - 0.3, Object.assign({}, Lf, { s: 32 })), HOLD(L4 + 1.0, Object.assign({}, C.twins, { s: 20, pitch: 1.04 })), HOLD(to + 0.4, Object.assign({}, C.twins, { s: 21, yaw: -0.5, pitch: 1.04 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    H.root.visible = false; B.twins.set(P(t, 0.15, 1.3), { mess: P(t, 0.6, 2.0), stain: P(t, tTired - 0.6, tMons + 0.4) });
    env.rain(U.win(t, L3 - 0.2, tl.end('L3') + 0.4, 0.5) * 0.7);
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const f = 1 - P(t, to - 0.4, to);
    chip(env, 'clean lines', [23, 5.5, 13.4], win(env, t, tLines, L3) * f, ORANGE, -30);
    chip(env, 'two colours', [27, 5.5, 8.5], win(env, t, tColour, L3) * f, ORANGE);
    chip(env, 'nothing to fix', [22.5, 5.5, 3], win(env, t, tFix, L3) * f, TEAL);
    chip(env, 'many materials', [8, 5.5, 13.4], win(env, t, L3 + 0.3, L4) * f, RED, -30);
    chip(env, 'tired after two monsoons', [8, 5.5, 2.5], win(env, t, tMons, L4) * f, RED);
    say(env, win(env, t, tSimple - 0.2, L3 + 0.1) * f, 'A GOOD FRONT', 'doesn\u2019t need a big budget');
    const aa = win(env, t, tVideo, TITLE) * f;
    if (aa > 0.01) { env.card(70, 280, 470, 90 + AG.length * 62, aa); O.text('IN THIS VIDEO', 110, 324, 22, '#FFB37E', 800, 'left', aa, 'Inter', 5);
      AG.forEach(([s, t0], i) => { const k = P(t, t0 - 0.2, t0 + 0.2) * aa; const cur = i === AG.length - 1 || t < AG[i + 1][1]; O.text((i + 1) + '  ' + s, 110, 384 + i * 62, 40, cur ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(440, 680, 1040, 190, 1);
      const e = U.easeOut(P(t, TITLE + 0.05, TITLE + 0.5)); ctx.font = '700 80px "Cormorant"'; const w1 = ctx.measureText('Low Budget ').width, w2 = ctx.measureText('Elevation Ideas').width, x0 = 960 - (w1 + w2) / 2;
      O.text('Low Budget ', x0, 762 + 14 * (1 - e), 80, BRAND.orange, 700, 'left', e, 'Cormorant'); O.text('Elevation Ideas', x0 + w1, 762 + 14 * (1 - e), 80, INK, 700, 'left', e, 'Cormorant');
      ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('SIMPLE \u00B7 SHADED \u00B7 EASY TO LOOK AFTER', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['simple', 'colour', 'monsoons', 'skip'] };
}
