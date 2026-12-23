// Y04 chapter 8 — Close (S8_1…S8_2, ~326.2–338.0 s). The final front (all five ideas + parapet drip) holds in low golden light while the
// camera orbits slowly and the street sinks away. "Front Elevation Ideas" returns on a centred dark-glass card during S8_1's opening words,
// then a checklist card on the left ticks Shade / Proportion / Restraint / One or two ideas / Check with your engineer on their words.
// Everything fades out just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, H, FEATURES } = env;
  const from = tl.start('S8_1') - 0.4, to = T.endcard;
  const tTitle = tl.word('S8_1', 'great'), tTitleOut = tl.word('S8_1', 'shade') - 0.2;
  const tList = tTitleOut + 0.05, tOut = to - 0.1;
  const items = [
    ['Shade', tl.word('S8_1', 'shade')],
    ['Proportion', tl.word('S8_1', 'proportion')],
    ['Restraint', tl.word('S8_1', 'restraint')],
    ['One or two ideas, built well', tl.word('S8_2', 'build')],
    ['Check details with your engineer', tl.word('S8_2', 'engineer')],
  ];
  // camera: front 3/4 view centred high for the title, then the house slides right for the checklist; slow orbit (yaw −0.62 → −0.12)
  const keys = [
    HOLD(from + 0.8, { s: 16.5, yaw: -0.62, pitch: 1.1, tx: 960, ty: 380 }),
    HOLD(tTitleOut - 0.1, { s: 17, yaw: -0.5, pitch: 1.1, tx: 960, ty: 380 }),
    HOLD(tList + 1.2, { s: 18.5, yaw: -0.36, pitch: 1.1, tx: 1240, ty: 560 }),
    HOLD(to + 0.5, { s: 19.5, yaw: -0.12, pitch: 1.1, tx: 1240, ty: 560 }),
  ];
  return {
    from, to, keys, words: ['shade', 'proportion', 'restraint', 'engineer'],
    update(t) {
      if (t < from) return;
      FEATURES.forEach((f) => H[f].set(1));   // the final front, all ideas built (also under the end card)
      env.sun(0.9);                            // low, warm, raking golden light — long shadow lines from chajjas and fins
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));   // street sinks: the house ends alone on its tile
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut);
      if (fade <= 0) return;
      ctx.globalAlpha = fade;
      // title on a centred dark-glass card
      const ta = U.easeOut(U.prog(t, tTitle - 0.2, tTitle + 0.15)) * (1 - U.prog(t, tTitleOut - 0.3, tTitleOut + 0.1));
      if (ta > 0) {
        ctx.save(); ctx.globalAlpha *= ta; env.card(440, 728, 1040, 180, 1); env.slam('Front Elevation Ideas', 960, 820, 116, t, tTitle);
        const e = U.easeOut(U.prog(t, tTitle + 0.15, tTitle + 0.5));
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 320 * e, 878, 640 * e, 7); ctx.restore();
      }
      // checklist card on the left
      const la = U.easeOut(U.prog(t, tList, tList + 0.4));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        const shown = items.filter(([, ti]) => t > ti - 0.25).length;
        env.card(70, 170, 700, 120 + Math.max(1, shown) * 78, 1);
        O.text('A FRONT THAT LASTS', 120, 230, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(120, 254, 120, 4);
        items.forEach(([s, ti], i) => {
          const a = U.prog(t, ti - 0.25, ti + 0.05); if (a <= 0) return; const y = 318 + i * 78, k = U.easeOut(U.prog(t, ti, ti + 0.35));
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(120, y - 21, 42, 42, 8); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(129, y + 1);
            ctx.lineTo(129 + 9 * Math.min(1, k * 2), y + 1 + 10 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(138 + 17 * (k - 0.5) * 2, y + 11 - 26 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(s, 186, y, i < 3 ? 46 : 40, INK, 700, 'left', a, 'Cormorant');
          env.ring([141, y], t, ti, BRAND.orange, 6, 40);
        });
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    },
  };
}
