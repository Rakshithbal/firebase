// Y05 chapter 9 — Close (S9_1…S9_2, ~319.8–333.3 s). The kolam at the gate draws itself once more, the compass ring turns one slow full
// circle while the camera orbits the house, "Vaastu Basics" returns on a centred dark-glass card, then a checklist card on the left ticks
// Decide early / Fit it to your plot / Engineer checks the structure / Tradition + a home that works on their words.
// Everything fades out just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth } = env;
  const from = tl.start('S9_1') - 0.4, to = T.endcard;
  const tTitle = tl.word('S9_1', 'Vaastu'), tTitleOut = tl.word('S9_1', 'decide') - 0.15;
  const tList = tTitleOut + 0.05, tOut = to - 0.1;
  const items = [
    ['Decide early', tl.word('S9_1', 'decide')],
    ['Fit it to your plot', tl.word('S9_1', 'fit')],
    ['Engineer checks the structure', tl.word('S9_1', 'engineer')],
    ['Tradition + a home that works', tl.word('S9_2', 'tradition')],
  ];
  // camera: whole plot + compass ring centred high for the title, then the house slides right for the checklist; slow orbit (yaw −1.0 → −0.45)
  const keys = [
    HOLD(from + 0.8, { s: 12.5, yaw: -1.0, pitch: 0.86, tx: 960, ty: 400 }),
    HOLD(tTitleOut - 0.1, { s: 12.8, yaw: -0.88, pitch: 0.86, tx: 960, ty: 400 }),
    HOLD(tList + 1.2, { s: 13.4, yaw: -0.72, pitch: 0.88, tx: 1330, ty: 580 }),
    HOLD(to + 0.5, { s: 14.2, yaw: -0.45, pitch: 0.9, tx: 1330, ty: 580 }),
  ];
  return {
    from, to, keys, words: ['Vaastu', 'early', 'plot', 'engineer', 'tradition', 'beautifully'],
    update(t) {
      if (t < from) return;
      env.K.set(smooth(U.prog(t, from + 0.1, from + 2.4)));          // the kolam completes again at the gate
      env.rose.rotate(2 * Math.PI * smooth(U.prog(t, from + 0.6, to)));   // one slow full turn of the compass ring
      env.setCity(0);                                                  // the house ends alone on its tile, ring fully visible
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut);
      if (fade <= 0) return;
      ctx.globalAlpha = fade;
      // title on a centred dark-glass card (lower third, above the captions)
      const ta = U.easeOut(U.prog(t, tTitle - 0.2, tTitle + 0.15)) * (1 - U.prog(t, tTitleOut - 0.3, tTitleOut + 0.1));
      if (ta > 0) {
        ctx.save(); ctx.globalAlpha *= ta; env.card(560, 728, 800, 180, 1); env.slam('Vaastu Basics', 960, 820, 116, t, tTitle);
        const e = U.easeOut(U.prog(t, tTitle + 0.15, tTitle + 0.5));
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 230 * e, 878, 460 * e, 7); ctx.restore();
      }
      // checklist card on the left
      const la = U.easeOut(U.prog(t, tList, tList + 0.4));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        const shown = items.filter(([, ti]) => t > ti - 0.25).length;
        env.card(70, 170, 660, 120 + Math.max(1, shown) * 78, 1);
        O.text('VAASTU, THE PRACTICAL WAY', 120, 230, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(120, 254, 120, 4);
        items.forEach(([s, ti], i) => {
          const a = U.prog(t, ti - 0.25, ti + 0.05); if (a <= 0) return; const y = 318 + i * 78, k = U.easeOut(U.prog(t, ti, ti + 0.35));
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(120, y - 21, 42, 42, 8); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(129, y + 1);
            ctx.lineTo(129 + 9 * Math.min(1, k * 2), y + 1 + 10 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(138 + 17 * (k - 0.5) * 2, y + 11 - 26 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(s, 186, y, 42, INK, 700, 'left', a, 'Cormorant');
          env.ring([141, y], t, ti, BRAND.orange, 6, 40);
        });
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    },
  };
}
