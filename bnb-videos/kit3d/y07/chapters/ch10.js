// Y07 chapter 10 — Close (S10_1, ~355.1–363.2 s). The finished house stands on the site while the camera orbits slowly and the street sinks.
// The counter holds at 10 / 10; a compact checklist of the ten mistakes ticks quickly on the left; then the key line
// "Check before you pour · check before you pay" lands on a centred dark-glass card with an orange underline on its words.
// Everything fades just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, S } = env;
  const from = tl.start('S10_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tTen = tl.word('S10_1', 'ten'), tHabit = tl.word('S10_1', 'habit'), tCheck = tl.word('S10_1', 'check'), tPour = tl.word('S10_1', 'pour'), tPay = tl.word('S10_1', 'pay');
  const items = ['Soil test', 'Approved drawings', 'Footings as designed', 'Damp protection', 'Steel check', 'Curing', 'Pipe routes', 'Stacked baths', 'Finish timing', 'Stage payments'];
  const tick0 = tTen + 0.3, dt = Math.max(0.18, (tHabit - 0.3 - tick0) / items.length);   // all ten ticked before "habit"
  const keys = [
    HOLD(from + 0.6, { s: 17.5, yaw: -0.78, pitch: 0.92, tx: 1240, ty: 660, fx: 15, fy: 20, fz: 10 }),
    HOLD(to + 0.5, { s: 18.5, yaw: -0.38, pitch: 0.92, tx: 1240, ty: 650, fx: 15, fy: 20, fz: 10 }),
  ];
  return {
    from, to, keys, words: ['ten', 'mistakes', 'avoidable', 'habit', 'check', 'pour', 'pay'],
    update(t) {
      if (t < from) return;
      S.timelapse(1);                                                       // the finished house (also under the end card)
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));         // street sinks: the house ends alone on its tile
      env.counter(10, 1 - U.prog(t, tOut - 0.35, tOut));
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut); if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      // compact checklist of the ten on the left
      const la = U.easeOut(U.prog(t, from + 0.15, from + 0.6)) * (1 - 0.45 * U.prog(t, tCheck - 0.4, tCheck));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - U.easeOut(U.prog(t, from + 0.15, from + 0.6))), 0);
        env.card(70, 280, 470, 104 + items.length * 46, 1);
        O.text('ALL TEN · AVOIDABLE', 110, 330, 22, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 352, 110, 4);
        items.forEach((s, i) => {
          const ti = tick0 + i * dt, y = 400 + i * 46, k = U.easeOut(U.prog(t, ti, ti + 0.25));
          ctx.save(); ctx.strokeStyle = 'rgba(255,236,215,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(110, y - 15, 30, 30, 6); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(117, y + 1);
            ctx.lineTo(117 + 6 * Math.min(1, k * 2), y + 1 + 7 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(123 + 12 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(String(i + 1), 172, y + 1, 20, '#FFB37E', 800, 'center', 0.9, 'Inter');
          O.text(s, 200, y, 34, INK, 700, 'left', 0.55 + 0.45 * k, 'Cormorant');
        });
        ctx.restore();
      }
      // the key line: centred dark-glass card at the top, underline grows on "pour" and on "pay"
      const ka = U.prog(t, tCheck - 0.35, tCheck);
      if (ka > 0) {
        const e = U.easeOut(ka), w = 1180, x = 960 - w / 2, y = 112 - 20 * (1 - e);
        ctx.save(); ctx.globalAlpha *= ka; env.card(x, y, w, 132, 1);
        O.text('Check before you pour', 960 - 30, y + 66, 58, INK, 700, 'right', 1, 'Cormorant');
        O.text('·', 960, y + 66, 58, BRAND.orange, 700, 'center', 1, 'Cormorant');
        O.text('check before you pay', 960 + 30, y + 66, 58, INK, 700, 'left', U.prog(t, tPay - 1.1, tPay - 0.8), 'Cormorant');
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.7)'; ctx.shadowBlur = 14;
        ctx.fillRect(960 - 30 - 520 * U.easeOut(U.prog(t, tPour - 0.25, tPour + 0.2)), y + 104, 520 * U.easeOut(U.prog(t, tPour - 0.25, tPour + 0.2)), 5);
        ctx.fillRect(960 + 30, y + 104, 470 * U.easeOut(U.prog(t, tPay - 0.25, tPay + 0.2)), 5);
        ctx.restore();
        env.ring([960, y + 66], t, tPay, BRAND.orange, 20, 260);
      }
      ctx.restore();
    },
  };
}
