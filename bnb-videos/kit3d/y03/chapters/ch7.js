// Y03 chapter 7 — Close (S7_1…S7_3, ~291.0–303.5 s). The three layouts turn together on their glowing tiles (street sinks away),
// the "2BHK · Small Plots" title returns on S7_1–S7_2, then a checklist card ticks off the ideas in step with S7_3 and adds the
// "get the final plan checked" line. Everything fades out just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth } = env;
  const from = tl.start('S7_1') - 0.4, to = T.endcard;
  const tTitle = tl.word('S7_1', 'small'), tTitleOut = tl.start('S7_3') - 0.15;
  const tList = tTitleOut + 0.05, tCheck = tl.word('S7_3', 'engineer'), tOut = to - 0.1;
  const items = [
    ['Two good bedrooms', tl.word('S7_3', 'choose')],
    ['Light in every room', tl.word('S7_3', 'layout')],
    ['Storage planned', tl.word('S7_3', 'suits')],
    ['No wasted corridor', tl.word('S7_3', 'family')],
    ['Get the plan checked', tl.word('S7_3', 'checked')],
  ];
  // camera: whole row centred high (clear of the centred title), slow orbit around the row centre, then the row slides right for the checklist
  const keys = [
    HOLD(from + 1.0, { s: 7.6, yaw: -1.05, pitch: 0.95, tx: 960, ty: 400, fx: 37, fy: 15 }),
    HOLD(tTitleOut - 0.1, { s: 7.8, yaw: -0.88, pitch: 0.95, tx: 960, ty: 400, fx: 37, fy: 15 }),
    HOLD(tList + 1.0, { s: 8.2, yaw: -0.75, pitch: 0.95, tx: 1260, ty: 520, fx: 37, fy: 15 }),
    HOLD(to + 0.5, { s: 8.4, yaw: -0.55, pitch: 0.95, tx: 1260, ty: 520, fx: 37, fy: 15 }),
  ];
  return {
    from, to, keys, words: ['small', 'wasted', 'layout', 'checked', 'engineer'],
    update(t) {
      if (t < from) return;
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.0))));   // street sinks: the three layouts end alone, and stay so under the end card
    },
    draw(t) {
      const fade = 1 - U.prog(t, tOut - 0.35, tOut);
      if (fade <= 0) return;
      ctx.globalAlpha = fade;
      const ta = U.easeOut(U.prog(t, tTitle - 0.15, tTitle + 0.2)) * (1 - U.prog(t, tTitleOut - 0.3, tTitleOut + 0.1));
      if (ta > 0) {
        ctx.save(); ctx.globalAlpha *= ta; env.card(420, 728, 1080, 180, 1); env.slam('2BHK · Small Plots', 960, 820, 128, t, tTitle);
        const e = U.easeOut(U.prog(t, tTitle + 0.2, tTitle + 0.5));
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 320 * e, 878, 640 * e, 7); ctx.restore();
      }
      const la = U.easeOut(U.prog(t, tList, tList + 0.45));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        const shown = items.filter(([, ti]) => t > ti - 0.25).length, ch = U.prog(t, tCheck - 0.1, tCheck + 0.3) > 0 ? 1 : 0;
        env.card(70, 170, 680, 120 + Math.max(1, shown) * 78 + ch * 90, 1);
        O.text('A SMALL 2BHK THAT WORKS', 120, 230, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(120, 254, 120, 4);
        items.forEach(([s, ti], i) => {
          const a = U.prog(t, ti - 0.25, ti + 0.05); if (a <= 0) return; const y = 318 + i * 78, k = U.easeOut(U.prog(t, ti, ti + 0.35));
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(120, y - 21, 42, 42, 8); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(129, y + 1);
            ctx.lineTo(129 + 9 * Math.min(1, k * 2), y + 1 + 10 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(138 + 17 * (k - 0.5) * 2, y + 11 - 26 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(s, 186, y, 46, INK, 700, 'left', a, 'Cormorant');
          env.ring([141, y], t, ti, BRAND.orange, 6, 40);
        });
        const ca = U.prog(t, tCheck - 0.1, tCheck + 0.3);
        if (ca > 0) { ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(120, 270 + items.length * 78, 580 * ca, 2); O.text('Get the final plan checked by your engineer', 120, 310 + items.length * 78, 28, '#FFD9C2', 700, 'left', ca, 'Inter'); }
        ctx.restore();
      }
    },
  };
}
