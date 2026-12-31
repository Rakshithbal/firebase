// Y12 chapter 1 — What buyers want (S1_1–S1_5). Shop + counter framed right; cards left. A grey "lowest price" chip shrinks aside, then three ticks:
// right material · genuine and good condition · honest answers. S1_4: camera to the house, which shows its walls stage; a stage strip
// (foundation → walls → slab → finishing) highlights "walls" in orange, with two questions. S1_5: "suggest what fits · say why" and a teal
// "don't know? say so · check with their engineer".
import { tick, pill, TEAL, SOFT, GREY, W } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { want: w('S1_1', 'want'), low: w('S1_1', 'lowest'), right: w('S1_2', 'right'), gen: w('S1_2', 'genuine'), hon: w('S1_3', 'honestly'), s4: tl.start('S1_4'), grade: w('S1_4', 'grade'),
    building: w('S1_4', 'building'), stage: w('S1_4', 'stage'), s5: tl.start('S1_5'), fits: w('S1_5', 'fits'), why: w('S1_5', 'why'), know: w('S1_5', 'know'), eng: w('S1_5', 'engineer') };
  const C = S.cams;
  const keys = [HOLD(from + 1.0, C.shop), HOLD(B.s4 - 0.6, Object.assign({}, C.shop, { s: 32, yaw: -0.34 })), HOLD(B.s4 + 0.8, C.house), HOLD(to + 0.6, Object.assign({}, C.house, { s: 30, yaw: -0.52 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) { if (!inWin(t)) return; const k = P(t, B.s4 - 0.2, B.s4 + 0.6) * (1 - P(t, to - 1.0, to - 0.1)); S.house.set(4 - 2 * k); }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What buyers want', from + 0.4);
    const a1 = P(t, B.low - 0.4, B.low) * (1 - P(t, B.s4 - 0.4, B.s4)) * f;
    if (a1 > 0.01) {
      env.card(70, 300, 620, 330, a1);
      O.text('BUYERS WANT', 110, 345, 22, SOFT, 800, 'left', a1, 'Inter', 5);
      const sh = U.easeOut(P(t, B.low + 0.5, B.low + 1.2)); ctx.save(); ctx.globalAlpha *= a1 * (1 - 0.6 * sh); O.tag('not just the lowest price', 300 + 120 * sh, 395, 24 - 6 * sh, '#fff', '#7D7770', 1, 1); ctx.restore();
      [['the right material', B.right], ['genuine, in good condition', B.gen], ['honest answers', B.hon]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.15, t0 + 0.25) * a1; if (k <= 0) return; const y = 460 + i * 58;
        tick(ctx, 116, y - 6, P(t, t0, t0 + 0.35) * a1); O.text(s, 170, y, 42, i === 0 ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); });
    }
    const a2 = P(t, B.building - 0.6, B.building - 0.2) * f;
    if (a2 > 0.01) {
      const q = P(t, B.s5 - 0.3, B.s5);
      env.card(70, 300, 640, 210 + q * 200, a2);
      O.text('MANY DON\u2019T KNOW THE TYPE OR GRADE', 110, 345, 20, SOFT, 800, 'left', a2, 'Inter', 4);
      O.text('Ask: what are you building?', 112, 400, 40, INK, 700, 'left', a2 * P(t, B.building - 0.3, B.building + 0.2), 'Cormorant');
      O.text('Which stage are you at?', 112, 450, 40, INK, 700, 'left', a2 * P(t, B.stage - 0.3, B.stage + 0.2), 'Cormorant');
      O.text('Suggest what fits, and say why', 112, 530, 40, BRAND.orange, 700, 'left', a2 * P(t, B.fits - 0.3, B.fits + 0.2), 'Cormorant');
      O.text('Don\u2019t know? Say so.', 112, 580, 40, INK, 700, 'left', a2 * P(t, B.know - 0.3, B.know + 0.2), 'Cormorant');
      // stage strip above the caption band
      const sa = P(t, B.stage - 0.2, B.stage + 0.2) * (1 - P(t, B.s5 + 1.2, B.s5 + 1.6)) * f;
      if (sa > 0) { const st = ['foundation', 'walls', 'slab', 'finishing']; ctx.save(); ctx.globalAlpha *= sa; env.card(560, 820, 800, 90, 1);
        st.forEach((s, i) => { const x = 660 + i * 200, on = i === 1; O.tag(s, x, 865, 24, '#fff', on ? BRAND.orange : 'rgba(255,255,255,0.12)', 1, on ? 1 + 0.06 * U.bump(t, B.stage + 0.3, 0.2) : 1); if (i < 3) O.text('\u2192', x + 100, 865, 28, '#FFB37E', 700, 'center', 1, 'Inter'); }); ctx.restore(); }
      pill(env, '\u2713  Check with your engineer', 420, 700, P(t, B.eng - 0.4, B.eng) * f, TEAL, 36);
    }
  }
  return { from, to, keys, update, draw, words: ['lowest', 'right', 'genuine', 'honestly', 'stage', 'engineer'] };
};
