// Y04 chapter 3 — Shade and rain. Rain falls; a window without a drip edge streaks (red), the chajja + drip edge throws water clear (teal);
// windows sit back under shade; the parapet coping slopes and drips away from the front; rain stops and the noon sun shows the windows shaded.
export default function (env) {
  const { U, tl, O, BRAND, H, HOLD } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0';
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    rainOn: w('S3_1', 'throw') - 0.3,
    drip: w('S3_2', 'drip'),
    without: tl.start('S3_3'),
    streaks: w('S3_3', 'streaks'),
    fix: tl.start('S3_4') - 0.9,
    back: w('S3_4', 'back'),
    top: tl.start('S3_5'),
    parapet: w('S3_6', 'parapet'),
    slope: w('S3_6', 'slope'),
    dirty: w('S3_6', 'dirty'),
    rainOff: tl.start('S3_7') - 0.3,
    clean: w('S3_7', 'clean'),
  };
  // camera framings (house on the right third, cards on the left)
  const WIDE = { s: 24, yaw: -0.42, pitch: 1.12, tx: 1190, ty: 640, fx: 15, fy: 5, fz: 11.5 };
  const CANOPY = { s: 52, yaw: -0.62, pitch: 1.08, tx: 1180, ty: 560, fx: 12.3, fy: 4, fz: 9 };
  const WIN = { s: 54, yaw: -0.5, pitch: 1.1, tx: 1180, ty: 560, fx: 18.3, fy: 5, fz: 6 };
  const SIDE = { s: 50, yaw: 0.12, pitch: 1.1, tx: 1180, ty: 600, fx: 18.3, fy: 5, fz: 6.5 };
  const TOP = { s: 32, yaw: -0.5, pitch: 1.08, tx: 1180, ty: 690, fx: 16, fy: 5, fz: 17 };
  const NOON = { s: 19, yaw: -0.42, pitch: 1.1, tx: 1180, ty: 700, fx: 15, fy: 8, fz: 12 };
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, WIDE), HOLD(B.drip - 1.6, push(WIDE, 1.2)),
    HOLD(B.drip - 0.4, CANOPY), HOLD(B.without - 0.8, push(CANOPY, 3)),
    HOLD(B.without + 0.4, WIN), HOLD(B.fix + 1.0, push(WIN, 3)),
    HOLD(B.back - 0.2, SIDE), HOLD(B.top - 0.6, push(SIDE, 3)),
    HOLD(B.top + 0.7, TOP), HOLD(B.rainOff - 0.2, push(TOP, 3)),
    HOLD(B.rainOff + 1.1, NOON), HOLD(to, push(NOON, 1.2)),
  ];
  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      const P = U.prog;
      const fadeOut = 1 - P(t, to - 0.5, to);
      // rain over most of the chapter, stops before the last line
      env.rain(P(t, B.rainOn, B.rainOn + 0.8) * (1 - P(t, B.rainOff, B.rainOff + 0.9)));
      // drip edge at the entrance canopy: water thrown clear (teal)
      env.roDrip.drip.set(t, P(t, B.drip - 0.2, B.drip + 0.4) * (1 - P(t, B.without - 0.6, B.without)));
      // mistake: sunshades gone → water runs down the wall (red), streaks grow; then the chajjas slide back and the wall cleans up
      const off = P(t, B.without - 0.5, B.without + 0.1), back = P(t, B.fix, B.fix + 0.9);
      H.chajjas.set(1 - off + back * off);
      env.roWall.wall.set(t, P(t, B.without, B.without + 0.6) * (1 - P(t, B.fix + 0.2, B.fix + 0.8)));
      H.streaks.set(P(t, B.streaks - 0.2, B.streaks + 1.2) * (1 - P(t, B.fix + 0.4, B.fix + 1.2)));
      // parapet coping rebuilds on "parapet"
      H.parapetDrip.set(t < B.top ? 1 : P(t, B.parapet - 0.1, B.parapet + 0.9));
      // sun: raking light through the rain part, noon at the end with the arc visible
      const noon = P(t, B.rainOff + 0.2, B.rainOff + 1.6);
      env.sun(U.lerp(0.86, 0.5, noon)); env.arc.sun.setAlpha(noon * fadeOut);
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env; const P = U.prog;
      env.chapterCard(t, 3, 'Shade and rain', from + 0.4);
      const fade = 1 - P(t, to - 0.6, to);
      // checklist card on the left
      const items = [['Drip edge', B.drip], ['Windows set back', B.back], ['Parapet slopes away', B.slope]];
      const n = items.filter(([, t0]) => t > t0 - 0.25).length;
      const ca = P(t, B.drip - 0.3, B.drip + 0.1) * fade;
      if (ca > 0) {
        const h = 96 + 64 * n + 48; env.card(70, 300, 560, h, ca);
        O.text('KEEP SUN OFF · THROW RAIN AWAY', 110, 345, 22, '#FFB37E', 800, 'left', ca, 'Inter', 4);
        items.forEach(([s, t0], i) => { const a = ca * P(t, t0 - 0.25, t0 + 0.15); if (a <= 0) return; const y = 405 + i * 64;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 18, 36, 36, 6); ctx.stroke();
          const k = P(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(118 + 8 * Math.min(1, k * 2), y + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(126 + 14 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 166, y + 2, 40, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y], t, t0, TEAL, 6, 40); });
        O.text('[check details with your engineer]', 110, 300 + h - 34, 20, 'rgba(255,225,200,0.75)', 600, 'left', ca * P(t, B.drip + 0.4, B.drip + 0.9), 'Inter');
      }
      // teal tag at the canopy drip edge
      const ta = P(t, B.drip + 0.2, B.drip + 0.6) * (1 - P(t, B.without - 0.7, B.without - 0.3));
      if (ta > 0) { const p = env.scr(12.3, 1.4, 9.6); O.tag('drip edge throws water clear', p[0] + 20, p[1] - 70, 30, '#fff', TEAL, ta, U.backOut(ta)); env.ring(p, t, B.drip + 0.1, TEAL, 10, 120); }
      // red mistake tag on the bare window
      const ra = P(t, B.streaks - 0.1, B.streaks + 0.3) * (1 - P(t, B.fix + 0.1, B.fix + 0.5));
      if (ra > 0) { const p = env.scr(18.3, 4.6, 3.4); O.tag('no drip edge · streaks in one monsoon', p[0] + 10, p[1] + 70, 30, '#fff', RED, ra, U.backOut(ra)); env.ring(p, t, B.streaks, RED, 10, 130); }
      // teal tag once the chajja is back
      const fa = P(t, B.fix + 0.6, B.fix + 1.0) * (1 - P(t, B.back - 0.3, B.back));
      if (fa > 0) { const p = env.scr(18.3, 3.6, 10.2); O.tag('sunshade + drip edge', p[0], p[1] - 60, 30, '#fff', TEAL, fa, U.backOut(fa)); }
      // set-back tag on the side view
      const sa = P(t, B.back, B.back + 0.4) * (1 - P(t, B.top - 0.6, B.top - 0.2));
      if (sa > 0) { const p = env.scr(18.3, 4.8, 5.5); O.tag('set back · under shade', p[0] + 30, p[1] - 90, 30, '#fff', TEAL, sa, U.backOut(sa)); env.ring(p, t, B.back + 0.05, TEAL, 10, 120); }
      // parapet: teal drops falling away from the front edge, "slopes away" tag
      const pa = P(t, B.slope - 0.2, B.slope + 0.3) * (1 - P(t, B.rainOff - 0.4, B.rainOff));
      if (pa > 0) {
        ctx.save(); ctx.globalAlpha *= pa; ctx.fillStyle = TEAL; ctx.strokeStyle = TEAL; ctx.lineWidth = 3; ctx.setLineDash([7, 7]);
        [9, 13, 17, 21, 25].forEach((x, i) => { const a0 = env.scr(x, 4.2, 25.4), a1 = env.scr(x, 0.6, 25.2), a2 = env.scr(x, -3.2, 19.5);
          ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.quadraticCurveTo(a1[0], a1[1], a2[0], a2[1]); ctx.stroke();
          const f = ((t * 0.9 + i * 0.23) % 1); const q = (1 - f) * (1 - f), r = 2 * (1 - f) * f, s = f * f;
          ctx.beginPath(); ctx.arc(q * a0[0] + r * a1[0] + s * a2[0], q * a0[1] + r * a1[1] + s * a2[1], 6, 0, 7); ctx.fill(); });
        ctx.restore();
        const p = env.scr(15, 4.4, 25.6); O.tag('coping slopes · drips away from the front', p[0] - 40, p[1] - 70, 30, '#fff', TEAL, pa, U.backOut(pa));
      }
      // dirty water on the painted wall (red, brief) while the voice says it
      const da = U.bump(t, B.dirty + 1.0, 1.1) * pa;
      if (da > 0.01) { const p = env.scr(24.5, 5, 20.5), q = env.scr(24.5, 5, 15.5); ctx.save(); ctx.globalAlpha *= da * 0.85; ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.restore(); O.tag('✗ not down the wall', p[0] + 150, p[1] + 10, 28, '#fff', RED, da, 1); }
      // noon: windows shaded
      const na = P(t, B.clean - 0.6, B.clean - 0.2) * fade;
      if (na > 0) { const p = env.scr(21.5, 4, 22); O.tag('noon sun · windows in shade', p[0] + 40, p[1] - 80, 30, '#fff', BRAND.orange, na, U.backOut(na)); }
    },
    words: ['sun', 'rain', 'drip', 'edge', 'streaks', 'monsoon', 'back', 'shade', 'parapet', 'slope', 'clean'],
  };
}
