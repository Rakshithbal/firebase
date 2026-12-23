// Y02 chapter 7 — Close (S7_1…S7_2, ~309.0–328.4 s). The finished duplex settles alone on its glowing tile (neighbours sink away)
// and turns slowly; the "30×40 Duplex" title returns on S7_1, then a checklist card ticks off the six ideas in step with the voice,
// and S7_2 adds the "get the final plan checked" line. Everything fades out just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth } = env;
  const from = tl.start('S7_1') - 0.4, to = T.endcard;
  const tTitle = tl.word('S7_1', 'thirty'), tTitleOut = tl.word('S7_1', 'job') + 0.05;
  const tList = tTitleOut + 0.05, tCheck = tl.word('S7_2', 'checked'), tOut = to - 0.1;
  const items = [
    ['Floors decided first', tList + 0.35],
    ['Shared below', tl.word('S7_1', 'shared')],
    ['Private above', tl.word('S7_1', 'private')],
    ['Stack wet areas', tl.word('S7_1', 'and')],
    ['Stairs to the side', tl.word('S7_1', 'staircase')],
    ['Plan for later', tl.word('S7_2', 'engineer')],
  ];
  // camera: wide hero framing with the house high (clear of the centred title card), slow orbit, then the house slides right for the checklist
  const keys = [
    HOLD(from + 1.0, { s: 12.2, yaw: -1.15, pitch: 0.98, tx: 960, ty: 430 }),
    HOLD(tTitleOut - 0.1, { s: 12.5, yaw: -1.0, pitch: 0.98, tx: 960, ty: 430 }),
    HOLD(tList + 1.0, { s: 13.8, yaw: -0.88, pitch: 0.96, tx: 1270, ty: 520 }),
    HOLD(to + 0.5, { s: 14.2, yaw: -0.62, pitch: 0.96, tx: 1270, ty: 520 }),
  ];
  return {
    from, to, keys, words: ['shared', 'private', 'staircase', 'checked'],
    update(t) {
      if (t < from) return;
      // neighbours sink away so the duplex ends alone on its tile; they stay down under the end card
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.0))));
    },
    draw(t) {
      const fade = 1 - U.prog(t, tOut - 0.35, tOut);
      if (fade <= 0) return;
      ctx.globalAlpha = fade;
      // title returns (same treatment as Y01's close)
      const ta = U.easeOut(U.prog(t, tTitle - 0.15, tTitle + 0.2)) * (1 - U.prog(t, tTitleOut - 0.3, tTitleOut + 0.1));
      if (ta > 0) {
        ctx.save(); ctx.globalAlpha *= ta; env.card(460, 728, 1000, 180, 1); env.slam('30×40 Duplex', 960, 820, 140, t, tTitle);
        const e = U.easeOut(U.prog(t, tTitle + 0.2, tTitle + 0.5));
        ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 300 * e, 878, 600 * e, 7); ctx.restore();
      }
      // checklist card on the left; ticks land on the words
      const la = U.easeOut(U.prog(t, tList, tList + 0.45));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        const shown = items.filter(([, ti]) => t > ti - 0.25).length, ch = U.prog(t, tCheck - 0.1, tCheck + 0.3) > 0 ? 1 : 0;
        env.card(70, 170, 680, 120 + Math.max(1, shown) * 78 + ch * 90, 1);
        O.text('A DUPLEX THAT WORKS', 120, 230, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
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
        // education-only line
        const ca = U.prog(t, tCheck - 0.1, tCheck + 0.3);
        if (ca > 0) { ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(120, 270 + items.length * 78, 580 * ca, 2); O.text('Get the final plan checked for your plot', 120, 310 + items.length * 78, 30, '#FFD9C2', 700, 'left', ca, 'Inter'); }
        ctx.restore();
      }
    },
  };
}
