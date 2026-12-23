// Y01 chapter 6 — Close (S6_1…S6_4, ~257.8–276.1 s). The finished house stands alone on its glowing tile and turns slowly;
// the title returns on S6_1–S6_2, then a checklist card ticks off the five ideas in step with S6_3, and S6_4 adds the
// "get your plan checked" line. Everything fades out by 276.0 s, when the framework's BNB end card takes over.
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth } = env;
  const from = tl.start('S6_1') - 0.4, to = T.endcard;
  const tTitle = tl.word('S6_1', 'twenty'), tTitleOut = tl.start('S6_3') - 0.3;
  const tList = tl.word('S6_3', 'engineer') - 0.25, tCheck = tl.word('S6_4', 'so'), tOut = to - 0.35;
  const items = [
    ['Setbacks first', tl.word('S6_3', 'mark')],
    ['Public front, private back', tl.word('S6_3', 'mark') + 0.65],
    ['Pipes together', tl.word('S6_3', 'and') - 0.05],
    ['Stairs planned', tl.word('S6_3', 'plan') + 0.2],
    ['Design for the next floor', tl.word('S6_3', 'floor')],
  ];
  // camera: push out to a wide hero framing (house high, clear of the title card), slow orbit, then slide the house right for the checklist
  const keys = [
    HOLD(from + 1.0, { s: 21, yaw: -1.2, pitch: 0.98, tx: 960, ty: 360 }),
    HOLD(tTitleOut - 0.2, { s: 21.5, yaw: -1.02, pitch: 0.98, tx: 960, ty: 360 }),
    HOLD(tList + 0.9, { s: 23, yaw: -0.88, pitch: 0.96, tx: 1270, ty: 470 }),
    HOLD(to + 0.5, { s: 23.6, yaw: -0.6, pitch: 0.96, tx: 1270, ty: 470 }),
  ];
  return {
    from, to, keys, words: ['careless', 'setbacks', 'floor', 'checked'],
    update(t) {
      if (t < from) return;
      // neighbours sink away so the hero house ends alone, as in the opening's title shot; they stay down under the end card
      env.setCity(0.05 * (1 - smooth(U.prog(t, from, from + 1.0))));
    },
    draw(t) {
      const fade = 1 - U.prog(t, tOut - 0.3, tOut);
      if (fade <= 0) return;
      ctx.globalAlpha = fade;
      // title returns (same treatment as the opening)
      const ta = U.easeOut(U.prog(t, tTitle - 0.15, tTitle + 0.2)) * (1 - U.prog(t, tTitleOut - 0.3, tTitleOut + 0.1));
      if (ta > 0) {
        ctx.save(); ctx.globalAlpha *= ta; env.card(400, 728, 1120, 180, 1); env.slam('20×30 House Plan', 960, 820, 140, t, tTitle);
        const e = U.easeOut(U.prog(t, tTitle + 0.2, tTitle + 0.5));
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 330 * e, 878, 660 * e, 7); ctx.restore();
      }
      // checklist card on the left; ticks land on the words
      const la = U.easeOut(U.prog(t, tList, tList + 0.45));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        env.card(70, 190, 700, 660, 1);
        O.text('TAKE THIS TO YOUR ENGINEER', 120, 250, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(120, 274, 120, 4);
        items.forEach(([s, ti], i) => {
          const a = U.prog(t, ti - 0.25, ti + 0.05); if (a <= 0) return; const y = 340 + i * 82, k = U.easeOut(U.prog(t, ti, ti + 0.35));
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(120, y - 21, 42, 42, 8); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(129, y + 1);
            ctx.lineTo(129 + 9 * Math.min(1, k * 2), y + 1 + 10 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(138 + 17 * (k - 0.5) * 2, y + 11 - 26 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(s, 186, y, 46, INK, 700, 'left', a, 'Cormorant');
          env.ring([141, y], t, ti, BRAND.orange, 6, 40);
        });
        // education-only line
        const ca = U.prog(t, tCheck - 0.1, tCheck + 0.3);
        if (ca > 0) { ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(120, 760, 600 * ca, 2); O.text('Get the final plan checked by your engineer', 120, 800, 30, '#FFD9C2', 700, 'left', ca, 'Inter'); }
        ctx.restore();
      }
    },
  };
}
