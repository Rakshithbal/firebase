// Y04 chapter 1 — What makes an elevation work: proportion (windows line up), shade (a chajja and its shadow), restraint (six materials → two).
export default function (env) {
  const { THREE, U, tl, O, BRAND, H, HOLD, ctx, stage } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const w = (id, word) => tl.word(id, word);
  const RED = '#D93A2B', TEAL = '#2FA39A';
  const B = {
    prop: w('S1_2', 'proportion'), lineUp: w('S1_3', 'line'), scattered: w('S1_4', 'scattered'), busy: w('S1_4', 'busy'), propEnd: tl.start('S1_5') - 0.55,
    shade: w('S1_5', 'shade'), sunshade: w('S1_6', 'sunshade'), shadows: w('S1_7', 'shadows'), designed: w('S1_7', 'designed'),
    restraint: w('S1_8', 'restraint'), two: w('S1_9', 'two'), six: w('S1_10', 'six'), claddings: w('S1_10', 'claddings'),
  };
  // windows: scattered on "proportion", snap to the grid on "line up", scatter again on "scattered", back to the grid as S1_4 ends
  const scatter = (t) => Math.max(
    U.prog(t, B.prop - 0.1, B.prop + 0.6) * (1 - U.prog(t, B.lineUp - 0.05, B.lineUp + 0.55)),
    U.prog(t, B.scattered - 0.1, B.scattered + 0.6) * (1 - U.prog(t, B.propEnd - 0.2, B.propEnd + 0.4)));
  const wide = { s: 23, tx: 1240, ty: 600 }, wide2 = { s: 23.8, tx: 1240, ty: 600 };
  const close = { s: 48, fx: 21.5, fz: 14.5, tx: 1180, ty: 560 }, close2 = { s: 51, fx: 21.5, fz: 14.5, tx: 1180, ty: 560 };
  const V = new THREE.Vector3();
  const winScreen = (i) => { const wi = H.windows[i]; wi.g.getWorldPosition(V); const a = stage.project(V.clone()); const b = stage.project(V.clone().add(new THREE.Vector3(0, wi.h, 0)));
    return { sill: a, head: b }; };
  const line = (p, q, col, a, dash = []) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.restore(); };
  const ext = (p, q, k) => [[p[0] - (q[0] - p[0]) * k, p[1] - (q[1] - p[1]) * k], [q[0] + (q[0] - p[0]) * k, q[1] + (q[1] - p[1]) * k]];
  return {
    from, to,
    keys: [HOLD(from, wide), HOLD(B.shade - 0.1, wide2), HOLD(B.shade + 1.2, close), HOLD(B.designed + 0.2, close2), HOLD(B.restraint + 0.4, wide), HOLD(to, wide2)],
    update(t) {
      if (!inWin(t)) return;
      const sc = scatter(t); H.windows.forEach((wi) => wi.set(sc));
      // shade: low side sun (shadow lines read), sun arc shown during the close-up, one deep sunshade per window
      const sunIn = U.prog(t, B.shade - 0.2, B.shade + 1.2) * (1 - U.prog(t, to - 2.2, to - 0.2));
      env.sun(0.8 + 0.1 * env.smooth(sunIn));
      env.arc.sun.setAlpha(U.prog(t, B.shade + 0.8, B.shade + 1.6) * (1 - U.prog(t, B.designed + 0.2, B.designed + 1.0)));
      H.chajjas.set(U.prog(t, B.sunshade - 0.15, B.sunshade + 1.1));
      // restraint: six materials appear, then collapse to two (stone feature + the plain wall)
      H.clutter.set(U.prog(t, B.restraint - 0.2, B.restraint + 0.7) * (1 - U.prog(t, B.two - 0.05, B.two + 1.1)));
      H.cladding.set(U.prog(t, B.two + 0.3, B.two + 1.4) * (1 - U.prog(t, to - 1.8, to - 0.3)));
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 1, 'What makes it work', from + 0.4);
      // list card: grows with the three principles; the current one in orange
      const items = [['Proportion', 'LINE UP · TOP, BOTTOM, LEFT, RIGHT', B.prop], ['Shade', 'SUN OFF WINDOWS · RAIN OFF WALLS', B.shade], ['Restraint', 'ONE COLOUR · ONE OR TWO MATERIALS', B.restraint]];
      const ca = U.prog(t, B.prop - 0.3, B.prop + 0.1) * (1 - U.prog(t, to - 0.9, to - 0.3));
      if (ca > 0) { const n = items.filter(([, , t0]) => t > t0 - 0.25).length; const cur = n - 1;
        env.card(70, 300, 560, 80 + 96 * n, ca); O.text('THREE THINGS', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        items.forEach(([s, sub, t0], i) => { const a = ca * U.prog(t, t0 - 0.25, t0 + 0.15); if (a <= 0) return; const y = 410 + i * 96, on = i === cur;
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = on ? BRAND.orange : 'rgba(255,225,195,0.35)'; ctx.beginPath(); ctx.arc(128, y, 20, 0, 7); ctx.fill(); ctx.restore();
          O.text(String(i + 1), 128, y + 1, 26, '#fff', 800, 'center', a, 'Inter');
          O.text(s, 166, y - 6, 46, on ? '#fff' : 'rgba(255,255,255,0.7)', 700, 'left', a, 'Cormorant');
          O.text(sub, 168, y + 32, 18, on ? '#FFB37E' : 'rgba(255,200,160,0.55)', 800, 'left', a, 'Inter', 3); if (on) env.ring([128, y], t, t0, BRAND.orange, 8, 50); }); }
      // proportion guides: orange alignment lines when the grid is clean, red scattered lines when it is busy
      const gA = U.prog(t, B.lineUp - 0.1, B.lineUp + 0.5) * (1 - U.prog(t, B.scattered - 0.4, B.scattered));
      const gB = U.prog(t, B.propEnd + 0.3, B.propEnd + 0.8) * (1 - U.prog(t, B.shade - 0.3, B.shade + 0.2));
      const gR = U.prog(t, B.scattered + 0.3, B.scattered + 0.8) * (1 - U.prog(t, B.propEnd - 0.2, B.propEnd + 0.1));
      if (gA + gB + gR > 0) { const S = [0, 1, 2, 3].map(winScreen);
        const g = Math.max(gA, gB);
        if (g > 0) { [[0, 1], [2, 3]].forEach(([i, j]) => { ['sill', 'head'].forEach((k) => { const [p, q] = ext(S[i][k], S[j][k], 0.35); line(p, q, BRAND.orange, g * 0.95, [14, 10]); }); });
          [[0, 2], [1, 3]].forEach(([i, j]) => { const [p, q] = ext(S[j].head, S[i].sill, 0.12); line(p, q, BRAND.orange, g * 0.6, [10, 10]); }); }
        if (gR > 0) S.forEach((s) => { ['sill', 'head'].forEach((k) => { const p = s[k]; line([p[0] - 120, p[1] + 26], [p[0] + 120, p[1] - 26], RED, gR * 0.85, [8, 8]); }); }); }
      const tb = U.prog(t, B.busy - 0.1, B.busy + 0.25) * (1 - U.prog(t, B.propEnd - 0.2, B.propEnd + 0.1));
      if (tb > 0) { const p = env.scr(21.5, 5, 21); O.tag('✗ looks busy', p[0], p[1] - 70, 32, '#fff', RED, tb, U.backOut(tb)); }
      const tg = U.prog(t, B.lineUp + 0.2, B.lineUp + 0.6) * (1 - U.prog(t, B.scattered - 0.4, B.scattered));
      if (tg > 0) { const p = env.scr(21.5, 5, 21); O.tag('✓ lines up', p[0], p[1] - 70, 32, '#fff', TEAL, tg, U.backOut(tg)); }
      // shade: the shadow tag on the close-up
      const ts = U.prog(t, B.shadows - 0.1, B.shadows + 0.3) * (1 - U.prog(t, B.designed + 0.3, B.designed + 0.8));
      if (ts > 0) { const p = env.scr(18.25, 5, 13.3); O.tag('shadow = depth', p[0] - 40, p[1] + 150, 32, '#fff', BRAND.orange, ts, U.backOut(ts)); env.ring(p, t, B.shadows, BRAND.orange, 20, 140); }
      const tc = U.prog(t, B.sunshade + 0.4, B.sunshade + 0.8) * (1 - U.prog(t, B.shadows - 0.4, B.shadows));
      if (tc > 0) { const p = env.scr(24.75, 5, 21.5); O.tag('sunshade', p[0] + 40, p[1] - 50, 30, '#fff', env.DEEP, tc, U.backOut(tc)); }
      // restraint: six materials (red) → two (teal tick)
      const t6 = U.prog(t, B.restraint + 0.4, B.restraint + 0.8) * (1 - U.prog(t, B.two - 0.1, B.two + 0.3));
      if (t6 > 0) { const p = env.scr(19, 5, 22); O.tag('✗ six materials', p[0], p[1] - 60, 32, '#fff', RED, t6, U.backOut(t6)); }
      const t2 = U.prog(t, B.two + 1.2, B.two + 1.6) * (1 - U.prog(t, to - 2.0, to - 1.4));
      if (t2 > 0) { const p = env.scr(19, 5, 22); O.tag('✓ two materials · one colour', p[0], p[1] - 60, 32, '#fff', TEAL, t2, U.backOut(t2)); }
    },
    words: ['proportion', 'line', 'scattered', 'busy,', 'shade.', 'sunshade,', 'shadows', 'depth', 'restraint.', 'One', 'two', 'six'],
  };
}
