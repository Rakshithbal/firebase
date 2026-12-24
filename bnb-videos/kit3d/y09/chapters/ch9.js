// Y09 chapter 9 — Close (S9_1–S9_2, ~288.5–298.7 s). The three hero bags settle in front of the covered pallet stack, the site behind,
// the camera orbits slowly and the street sinks. On "best" a centred card shows the word struck through in orange; then a checklist on the left
// ticks on the spoken words: right type for each job · as your engineer specifies · stored dry · used fresh · cured properly.
// No brands, no numbers. Everything fades just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, C } = env;
  const from = tl.start('S9_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tBest = tl.word('S9_1', 'best'), tRight = tl.word('S9_2', 'right'), tEng = tl.word('S9_2', 'engineer'), tStored = tl.word('S9_2', 'stored'),
    tUsed = tl.word('S9_2', 'used'), tCured = tl.word('S9_2', 'cured');
  const items = [['Right type for each job', tRight], ['As your engineer specifies', tEng], ['Stored dry', tStored], ['Used fresh', tUsed], ['Cured properly', tCured]];
  const keys = [
    HOLD(from + 0.6, { s: 44, yaw: -0.7, pitch: 1.02, tx: 1230, ty: 640, fx: 7, fy: 3, fz: 2.2 }),
    HOLD(to + 0.5, { s: 48, yaw: -0.3, pitch: 1.02, tx: 1230, ty: 630, fx: 7, fy: 3, fz: 2.2 }),
  ];
  return {
    from, to, keys, words: ['best', 'right', 'type', 'engineer', 'stored', 'dry', 'fresh', 'cured', 'properly'],
    update(t) {
      if (t < from) return;
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));          // street sinks and stays down under the end card
      const p = U.prog(t, from, from + 1.4);
      C.pallet.set(1); C.stack.set(U.prog(t, from - 0.1, from + 0.8), 16); C.cover.set(U.prog(t, from + 0.5, from + 1.3), 16);
      ['OPC', 'PPC', 'PSC'].forEach((k, i) => { const b = C.bags[k]; b.set(U.prog(t, from + 0.2 + i * 0.18, from + 0.9 + i * 0.18)); b.spin(0.04 * Math.sin(t * 0.6 + i) * p); });
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut); if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      // centred "best" line, struck through in orange
      const ba = U.prog(t, tBest - 0.6, tBest - 0.25) * (1 - U.prog(t, tRight - 0.5, tRight - 0.1));
      if (ba > 0) {
        const e = U.easeOut(ba), w = 760, x = 960 - w / 2, y = 120 - 20 * (1 - e);
        ctx.save(); ctx.globalAlpha *= ba; env.card(x, y, w, 132, 1);
        O.text('Not the', 960 - 40, y + 66, 58, INK, 700, 'right', 1, 'Cormorant');
        O.text('\u201Cbest\u201D', 960 - 20, y + 66, 58, INK, 700, 'left', 1, 'Cormorant');
        O.text('cement', 960 + 170, y + 66, 58, INK, 700, 'left', 1, 'Cormorant');
        const k = U.easeOut(U.prog(t, tBest, tBest + 0.35));
        ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(255,90,20,0.7)'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(960 - 26, y + 70); ctx.lineTo(960 - 26 + 170 * k, y + 62); ctx.stroke();
        ctx.restore();
        env.ring([1045, y + 66], t, tBest, BRAND.orange, 18, 200);
      }
      // checklist on the left
      const la = U.easeOut(U.prog(t, tRight - 0.5, tRight - 0.1));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        env.card(70, 280, 600, 104 + items.length * 62, 1);
        O.text('THE RIGHT CEMENT, USED RIGHT', 110, 330, 22, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 352, 110, 4);
        items.forEach(([s, ti], i) => {
          const y = 410 + i * 62, k = U.easeOut(U.prog(t, ti, ti + 0.3));
          ctx.save(); ctx.strokeStyle = 'rgba(255,236,215,0.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(110, y - 17, 34, 34, 7); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(118, y + 1);
            ctx.lineTo(118 + 7 * Math.min(1, k * 2), y + 1 + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(125 + 13 * (k - 0.5) * 2, y + 9 - 20 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          O.text(s, 166, y, 40, INK, 700, 'left', 0.5 + 0.5 * k, 'Cormorant');
          env.ring([127, y], t, ti, BRAND.orange, 8, 50);
        });
        ctx.restore();
      }
      ctx.restore();
    },
  };
}
