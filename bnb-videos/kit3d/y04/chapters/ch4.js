// Y04 chapter 4 — Materials that last (S4_1…S4_5).
// Three finish swatches (painted plaster, natural stone, exposed brick) land as dark-glass cards on the left while the house front
// highlights the matching area; a cladding panel lifts at one corner (red mistake, close-up); then an "Ask two questions" card
// while the panel settles back (teal tick). House framed right, cards left.
export default function (env) {
  const { THREE, U, tl, HOLD, O, ctx, INK, BRAND, H } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const t1 = tl.start('S4_1'), t2 = tl.start('S4_2'), t3 = tl.start('S4_3'), t4 = tl.start('S4_4'), t5 = tl.start('S4_5');
  const wRain = tl.word('S4_2', 'rain'), wStone = tl.word('S4_3', 'stone'), wBrick = tl.word('S4_3', 'brick'), wFixed = tl.word('S4_3', 'fixed');
  const wFade = tl.word('S4_4', 'fade'), wLift = tl.word('S4_4', 'lift'), wFixing = tl.word('S4_4', 'fixing');
  const wTown = tl.word('S4_5', 'town'), wExactly = tl.word('S4_5', 'exactly');
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FA39A';
  const MAIN = new THREE.Color('#F4EBDD'), HOT = new THREE.Color('#FFD2A6');

  // ---- swatch textures (drawn once)
  const tex = (draw) => { const c = document.createElement('canvas'); c.width = c.height = 220; draw(c.getContext('2d'), 220); return c; };
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const SW = {
    paint: tex((x, n) => { const g = x.createLinearGradient(0, 0, n, n); g.addColorStop(0, '#F7EEE2'); g.addColorStop(1, '#E9DCC8'); x.fillStyle = g; x.fillRect(0, 0, n, n);
      for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '150,120,90'},${0.08 + rnd() * 0.08})`; x.fillRect(rnd() * n, rnd() * n, 2, 2); } }),
    stone: tex((x, n) => { x.fillStyle = '#9C7F62'; x.fillRect(0, 0, n, n); let y = 0;
      while (y < n) { const h = 26 + rnd() * 30; let xx = -rnd() * 40; while (xx < n) { const w = 40 + rnd() * 70; x.fillStyle = `hsl(${24 + rnd() * 14},${22 + rnd() * 18}%,${52 + rnd() * 20}%)`;
          x.fillRect(xx + 3, y + 3, w - 6, h - 6); x.fillStyle = 'rgba(255,255,255,0.1)'; x.fillRect(xx + 3, y + 3, w - 6, 3); xx += w; } y += h; } }),
    brick: tex((x, n) => { x.fillStyle = '#E6CDB0'; x.fillRect(0, 0, n, n); const bh = 22, bw = 64;
      for (let r = 0; r < n / bh + 1; r++) for (let i = -1; i < n / bw + 1; i++) { const ox = (r % 2) * bw / 2; x.fillStyle = `hsl(${14 + rnd() * 10},${48 + rnd() * 14}%,${38 + rnd() * 12}%)`;
        x.fillRect(i * bw + ox + 2, r * bh + 2, bw - 4, bh - 4); } }),
  };
  const SWATCHES = [
    { k: 'paint', title: 'Painted plaster', sub: 'REPAINT EVERY FEW YEARS', t0: t2 + 0.2 },
    { k: 'stone', title: 'Natural stone', sub: 'AGES SLOWLY · FIX IT WELL', t0: wStone },
    { k: 'brick', title: 'Exposed brick', sub: 'AGES SLOWLY · FIX IT WELL', t0: wBrick },
  ];

  // ---- camera: house right / stone bay / panel close-up / house right
  const HOUSE = { s: 23, yaw: -0.42, pitch: 1.12, tx: 1240, ty: 610, fx: 15, fy: 5, fz: 11.5 };
  const HOUSE2 = Object.assign({}, HOUSE, { s: 24.5, tx: 1250 });
  const BAY = { s: 38, yaw: -0.5, pitch: 1.1, tx: 1260, ty: 560, fx: 5.5, fy: 5, fz: 10 };
  const PANEL = { s: 58, yaw: -0.12, pitch: 1.12, tx: 1180, ty: 560, fx: 3.4, fy: 4.2, fz: 3.6 };
  const keys = [
    HOLD(from, HOUSE), HOLD(t3 - 0.2, HOUSE2),
    HOLD(t3 + 1.0, BAY), HOLD(t4 - 0.3, Object.assign({}, BAY, { s: 40 })),
    HOLD(t4 + 0.9, PANEL), HOLD(t5 + 0.2, Object.assign({}, PANEL, { s: 64 })),
    HOLD(t5 + 1.4, HOUSE), HOLD(to, HOUSE2),
  ];

  // swatch card positions (stacked left)
  const cardY = (i) => 300 + i * 165;
  const swA = (t, i) => U.prog(t, SWATCHES[i].t0 - 0.1, SWATCHES[i].t0 + 0.35) * (1 - U.prog(t, t4 - 0.5, t4 - 0.1));

  return {
    from, to, keys,
    words: ['paint', 'repainting', 'rain', 'stone', 'brick', 'fixed', 'fade', 'lift', 'fixing', 'town', 'exactly'],
    update(t) {
      if (!inWin(t)) return;
      // paint beat: the main wall warms briefly (the finish we are talking about), streaks hint at the rainy side
      const hp = U.bump(t, t2 + 1.2, 2.2) * (1 - U.prog(t, t3 - 0.4, t3));
      H.paint('#' + MAIN.clone().lerp(HOT, 0.55 * hp).getHexString(), null);
      H.streaks.set(U.prog(t, wRain - 0.2, wRain + 0.6) * (1 - U.prog(t, t3 - 0.3, t3 + 0.3)));
      // fade beat: show the sun arc and a strong sun while "fade in strong sun" is said
      const sa = U.prog(t, wFade - 0.3, wFade + 0.3) * (1 - U.prog(t, wLift - 0.1, wLift + 0.4));
      if (sa > 0) { env.arc.sun.setAlpha(sa); env.sun(0.8 + 0.08 * sa); }
      // the lifting panel: out on "lift", settles back once the questions are asked (fixed properly)
      const lift = U.prog(t, wLift - 0.15, wLift + 0.8) * (1 - U.prog(t, wExactly, wExactly + 1.2));
      H.panelLift.set(lift, true);
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 4, 'Materials that last', from + 0.4);
      // ---- three swatch cards
      SWATCHES.forEach((s, i) => { const a = swA(t, i); if (a <= 0) return; const e = U.easeOut(U.prog(t, s.t0 - 0.1, s.t0 + 0.45)); const y = cardY(i);
        ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, y, 600, 140, a);
        ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(92, y + 18, 104, 104, 14); ctx.clip(); ctx.drawImage(SW[s.k], 92, y + 18, 104, 104); ctx.restore();
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,222,190,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(92, y + 18, 104, 104, 14); ctx.stroke(); ctx.restore();
        O.text(s.title, 222, y + 58, 46, INK, 700, 'left', a, 'Cormorant'); O.text(s.sub, 224, y + 100, 19, '#FFB37E', 800, 'left', a, 'Inter', 3);
        ctx.restore(); });
      // ---- house highlights for each swatch
      { const p = env.scr(28.6, 16, 14); const a = U.prog(t, t2 + 0.6, t2 + 1.0) * (1 - U.prog(t, t3 - 0.5, t3 - 0.1));
        if (a > 0) O.tag('main walls · paint', p[0], p[1], 30, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, t2 + 0.6); }
      { const p = env.scr(28.6, 16, 5); const a = U.prog(t, wRain - 0.1, wRain + 0.3) * (1 - U.prog(t, t3 - 0.5, t3 - 0.1));
        if (a > 0) O.tag('rainy side needs it first', p[0], p[1] + 40, 28, '#fff', env.DEEP, a, U.backOut(a)); }
      { const p = env.scr(5.5, 4, 13); const a = U.prog(t, wStone, wStone + 0.3) * (1 - U.prog(t, t4 - 0.4, t4)); env.ring(p, t, wStone, BRAND.orange, 20, 200);
        if (a > 0) O.tag(U.prog(t, wFixed - 0.1, wFixed + 0.2) > 0 ? 'feature wall · fixed properly' : 'feature wall', p[0] + 40, p[1] - 150, 30, '#fff', BRAND.orange, a, U.backOut(a)); }
      // ---- the lifting panel: red tag on "lift", "fade in strong sun" tag before it
      { const p = env.scr(5.5, 4, 14); const a = U.prog(t, wFade - 0.2, wFade + 0.2) * (1 - U.prog(t, wLift - 0.3, wLift));
        if (a > 0) O.tag('some panels fade in strong sun', 420, 330, 32, '#fff', RED, a, U.backOut(a)); }
      { const p = env.scr(4.2, 3.6, 4.6); const a = U.prog(t, wLift, wLift + 0.35) * (1 - U.prog(t, t5 + 1.0, t5 + 1.4));
        env.ring(p, t, wLift + 0.2, RED, 20, 170);
        if (a > 0) { O.tag('✗ poor fixing · corner lifts', p[0] - 10, p[1] - 120, 34, '#fff', RED, a, U.backOut(a));
          ctx.save(); ctx.globalAlpha *= a * 0.8; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(p[0] - 10, p[1] - 95); ctx.lineTo(p[0], p[1] - 10); ctx.stroke(); ctx.restore(); }
        const wf = U.prog(t, wFixing - 0.1, wFixing + 0.3) * (1 - U.prog(t, t5 + 1.0, t5 + 1.4)); if (wf > 0) O.tag('the finish is only as good as its fixing', 440, 330, 30, '#fff', env.DEEP, wf, U.backOut(wf)); }
      // ---- "Ask two questions" card
      { const a = U.prog(t, t5 + 0.3, t5 + 0.8) * (1 - U.prog(t, to - 0.6, to)); if (a > 0) { const e = U.easeOut(U.prog(t, t5 + 0.3, t5 + 0.9));
          ctx.save(); ctx.translate(-50 * (1 - e), 0); env.card(70, 300, 680, 330, a);
          O.text('BEFORE YOU CHOOSE', 110, 348, 24, '#FFB37E', 800, 'left', a, 'Inter', 6); O.text('Ask two questions', 110, 410, 60, INK, 700, 'left', a, 'Cormorant');
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 438, 140 * e, 4); ctx.restore();
          [['How does it hold up in our town?', wTown - 0.6], ['Exactly how is it fixed to the wall?', wExactly - 0.2]].forEach(([s, q0], i) => {
            const b = a * U.prog(t, q0 - 0.1, q0 + 0.3); if (b <= 0) return; const y = 500 + i * 70;
            ctx.save(); ctx.globalAlpha *= b; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(128, y, 17, 0, 7); ctx.fill(); ctx.restore();
            O.text(String(i + 1), 128, y + 1, 22, '#fff', 800, 'center', b, 'Inter'); O.text(s, 160, y, 38, INK, 700, 'left', b, 'Cormorant'); env.ring([128, y], t, q0, BRAND.orange, 6, 44); });
          ctx.restore(); }
        // the panel settles back: teal tick on the wall
        const p = env.scr(4.2, 3.6, 4.6); const ok = U.prog(t, wExactly + 1.0, wExactly + 1.4) * (1 - U.prog(t, to - 0.6, to));
        if (ok > 0) O.tag('✓ fixed properly', p[0], p[1] - 60, 28, '#fff', TEAL, ok, U.backOut(ok)); }
    },
  };
}
