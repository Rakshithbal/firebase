// Y10 chapter 7 — Close (S7_1–S7_2, ~166.4–173.4 s). The two SAMPLE documents stand with their A / B marks (stamps settled), the camera orbits slowly
// around the plot and the street sinks. A centred key line lands on S7_1: "A or B: verify before you pay" (dark glass + orange underline on "verify"),
// then a teal line on S7_2: "Confirm everything with an advocate". No numbers. Everything fades just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, K } = env;
  const TEAL = '#2FA39A';
  const from = tl.start('S7_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tA = tl.word('S7_1', 'A'), tVerify = tl.word('S7_1', 'verify'), tPay = tl.word('S7_1', 'pay'),
    tConfirm = tl.word('S7_2', 'Confirm'), tAdv = tl.word('S7_2', 'advocate');
  const keys = [
    HOLD(from + 0.6, { s: 38, yaw: -0.78, pitch: 1.08, tx: 960, ty: 680, fx: 15, fy: 21.5, fz: 5.0 }),
    HOLD(to + 0.5, { s: 42, yaw: -0.3, pitch: 1.08, tx: 960, ty: 680, fx: 15, fy: 21.5, fz: 5.0 }),
  ];
  return {
    from, to, keys, words: ['verify', 'before', 'pay', 'confirm', 'everything', 'advocate'],
    update(t) {
      if (t < from) return;
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));          // street sinks and stays down under the end card
      K.stamp.A.set(1); K.stamp.B.set(1);                                     // both marks settled on the documents
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut); if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      // centred key line
      const ka = U.easeOut(U.prog(t, tA - 0.5, tA - 0.1));
      if (ka > 0) {
        const w = 980, x = 960 - w / 2, y = 110 - 24 * (1 - ka);
        ctx.save(); ctx.globalAlpha *= ka; env.card(x, y, w, 128, 1);
        O.text('A or B: verify before you pay', 960, y + 64, 62, INK, 700, 'center', 1, 'Cormorant');
        const k = U.easeOut(U.prog(t, tVerify, tPay + 0.3));                 // orange underline grows under "verify before you pay"
        ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 95, y + 100, 360 * k, 5);
        ctx.restore();
        env.ring([960 + 85, y + 64], t, tVerify, BRAND.orange, 18, 220);
      }
      // teal advocate line
      const aa = U.easeOut(U.prog(t, tConfirm - 0.35, tConfirm + 0.05));
      if (aa > 0) {
        const y = 300 - 16 * (1 - aa);
        ctx.save(); ctx.globalAlpha *= aa;
        const sc = U.backOut(aa), w = 760, h = 76;
        ctx.translate(960, y); ctx.scale(sc, sc);
        ctx.fillStyle = TEAL; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
        O.text('\u2713  Confirm everything with an advocate', 0, 2, 40, '#fff', 700, 'center', 1, 'Cormorant');
        ctx.restore();
        env.ring([960, y], t, tAdv, TEAL, 18, 200);
      }
      ctx.restore();
    },
  };
}
