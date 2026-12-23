// Y06 chapter 7 — Close (S7_1…S7_2, ~172.4–179.4 s). The finished terrace (layers on, crack sealed, outlets guarded, pipe collar, pots on
// stands, dry) holds in warm light while the camera orbits slowly and the street sinks away. A small "Leaking Terrace" title sits at the top;
// a five-step checklist card on the left ticks Find · Drain · Seal · Coat · Test on their words, each with a small icon, then "In that order"
// underlines. Everything fades out just before the framework's BNB end card (T.endcard).
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, TR } = env;
  const from = tl.start('S7_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const steps = [
    ['Find it', tl.word('S7_1', 'find'), 'find'],
    ['Drain it', tl.word('S7_1', 'drain'), 'drain'],
    ['Seal it', tl.word('S7_1', 'seal'), 'seal'],
    ['Coat it', tl.word('S7_1', 'coat'), 'coat'],
    ['Test it', tl.word('S7_1', 'test'), 'test'],
  ];
  const tOrder = tl.word('S7_2', 'order'), tDry = tl.word('S7_2', 'dry');
  // camera: whole terrace framed right, slow orbit (yaw −0.72 → −0.32)
  const keys = [
    HOLD(from + 0.6, { s: 30, yaw: -0.72, pitch: 0.98, tx: 1250, ty: 540, fx: 15, fy: 21, fz: 9 }),
    HOLD(to + 0.5, { s: 32, yaw: -0.32, pitch: 0.98, tx: 1250, ty: 500, fx: 15, fy: 21, fz: 9 }),
  ];
  // small line icons for each step, drawn centred at (x, y)
  function icon(kind, x, y, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.strokeStyle = '#FFD9B8'; ctx.fillStyle = '#FFD9B8'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (kind === 'find') { ctx.arc(-3, -3, 10, 0, 7); ctx.moveTo(4, 4); ctx.lineTo(13, 13); }                          // magnifier
    else if (kind === 'drain') { ctx.moveTo(0, -14); ctx.quadraticCurveTo(11, 0, 0, 12); ctx.quadraticCurveTo(-11, 0, 0, -14); }   // drop
    else if (kind === 'seal') { ctx.moveTo(-13, 8); ctx.lineTo(-4, -2); ctx.lineTo(2, 4); ctx.lineTo(13, -8); ctx.moveTo(-13, 12); ctx.lineTo(13, 12); }  // crack + bead
    else if (kind === 'coat') { for (let i = 0; i < 3; i++) { ctx.moveTo(-13, -8 + i * 8); ctx.lineTo(13, -8 + i * 8); } }      // layers
    else if (kind === 'test') { ctx.moveTo(-13, 2); ctx.quadraticCurveTo(-6, -4, 0, 2); ctx.quadraticCurveTo(6, 8, 13, 2); ctx.moveTo(-13, 10); ctx.lineTo(13, 10); }  // water level
    ctx.stroke(); ctx.restore();
  }
  return {
    from, to, keys, words: ['find', 'drain', 'seal', 'coat', 'test', 'order', 'dry'],
    update(t) {
      if (t < from) return;
      // the finished, dry terrace (also under the end card)
      TR.layers.set(1); TR.crack.set(1); TR.crack.open(0); TR.crack.seal(1); TR.outlets.set(1); TR.outlets.guard(1);
      TR.pipe.set(1); TR.pipe.collar(1); TR.pots.set(1); TR.pots.lift(1);
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));   // street sinks: the house ends alone on its tile
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut);
      if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      // small title at the top
      const ha = U.easeOut(U.prog(t, from + 0.1, from + 0.6));
      O.text('LEAKING TERRACE', 120, 120, 26, '#8A3A16', 800, 'left', ha, 'Inter', 8);
      // checklist card on the left
      const la = U.easeOut(U.prog(t, from + 0.15, from + 0.55));
      if (la > 0) {
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(-40 * (1 - la), 0);
        const shown = steps.filter(([, ti]) => t > ti - 0.25).length;
        env.card(70, 170, 560, 150 + Math.max(1, shown) * 76 + 84 * U.easeOut(U.prog(t, tOrder - 0.4, tOrder)), 1);
        O.text('FIX IT FOR GOOD', 120, 230, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(120, 254, 120, 4);
        steps.forEach(([s, ti, kind], i) => {
          const a = U.prog(t, ti - 0.2, ti + 0.05); if (a <= 0) return; const y = 316 + i * 76, k = U.easeOut(U.prog(t, ti, ti + 0.3));
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(120, y - 21, 42, 42, 8); ctx.stroke();
          if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(129, y + 1);
            ctx.lineTo(129 + 9 * Math.min(1, k * 2), y + 1 + 10 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(138 + 17 * (k - 0.5) * 2, y + 11 - 26 * (k - 0.5) * 2); ctx.stroke(); }
          ctx.restore();
          icon(kind, 206, y, a);
          O.text(s, 244, y, 46, INK, 700, 'left', a, 'Cormorant');
          O.text(String(i + 1), 590, y, 22, '#FFB37E', 800, 'right', a * 0.8, 'Inter');
          env.ring([141, y], t, ti, BRAND.orange, 6, 40);
        });
        // "In that order" under the list
        const oa = U.prog(t, tOrder - 0.3, tOrder + 0.1);
        if (oa > 0) { const yb = 316 + 5 * 76 - 4, e = U.easeOut(U.prog(t, tOrder, tOrder + 0.5));
          O.text('In that order', 120, yb, 40, '#FFD9B8', 700, 'left', oa, 'Cormorant');
          ctx.save(); ctx.globalAlpha *= oa; ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.7)'; ctx.shadowBlur = 14; ctx.fillRect(120, yb + 26, 220 * e, 5); ctx.restore(); }
        ctx.restore();
      }
      // a teal "dry for years" tag on the terrace on "dry"
      const da = U.prog(t, tDry - 0.2, tDry + 0.2);
      if (da > 0) { const p = env.scr(15, 24, 11.4); O.tag('✓ dry for years', p[0], p[1] - 40, 30, '#fff', '#1E9A8C', da, U.backOut(da)); env.ring(p, t, tDry, '#1E9A8C', 10, 120); }
      ctx.restore();
    },
  };
}
