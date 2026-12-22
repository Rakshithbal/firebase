// Sample B: editorial blueprint (extends yt01-hook). Top-down plan draws on, rooms snap, wall/door/window callouts, then tilt to 2.5D + title.
(function () {
  const P = { bg: '#0E2A47', deep: '#081B30', grid: 'rgba(160,200,255,0.09)', gridM: 'rgba(160,200,255,0.20)', line: '#EAF2FF', dim: '#8FB3DA', floor: 'rgba(120,170,230,0.16)', acc: B.orange };
  const R = PLAN.rooms, W = PLAN.walls;
  function cam(t, K) {
    const push = L.easeInOut(L.prog(t, K.d30, K.L3)) * 1.2, push2 = L.easeInOut(L.prog(t, K.L4, K.L5)) * 1.5;
    const tp = L.easeInOut(L.prog(t, K.L5 - 0.1, K.L5 + 1.1));
    return { wx: 10, wy: 16, s: L.lerp(24 + push + push2, 20, tp), yaw: L.lerp(0, -0.62, tp) - 0.08 * L.easeOut(L.prog(t, K.L5 + 1.1, K.end)),
      pitch: L.lerp(0, 0.98, tp), tx: L.lerp(960, 960, tp), ty: L.lerp(470, 380, tp) };
  }
  function grid(ctx, c) { ctx.lineWidth = 1; for (let v = -60; v <= 80; v += 2) { ctx.strokeStyle = v % 10 ? P.grid : P.gridM;
    let a = L.proj(c, v, -60), b = L.proj(c, v, 80); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    a = L.proj(c, -60, v); b = L.proj(c, 80, v); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  function dimLine(ctx, a, b, p, label, la) {
    if (p <= 0) return; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    L.drawOn(ctx, [[mx, my], [L.lerp(mx, a[0], p), L.lerp(my, a[1], p)]], 1, P.dim, 3);
    L.drawOn(ctx, [[mx, my], [L.lerp(mx, b[0], p), L.lerp(my, b[1], p)]], 1, P.dim, 3);
    if (la > 0) { ctx.save(); ctx.fillStyle = P.bg; ctx.fillRect(mx - 70, my - 28, 140, 56); ctx.restore();
      const s = L.backOut(L.clamp(la)); ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); L.text(ctx, label, 0, 2, 44, P.line, 800, 'center', L.clamp(la * 1.5)); ctx.restore(); }
  }
  window.drawScene = function (ctx, t, T, K) {
    const c = cam(t, K), pr = (x, y, z) => L.proj(c, x, y, z || 0);
    const tilt = L.easeInOut(L.prog(t, K.L5 - 0.1, K.L5 + 1.1));
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, 1920, 1080); grid(ctx, c);
    const g = ctx.createRadialGradient(960, 500, 250, 960, 540, 1150); g.addColorStop(0, 'rgba(40,90,150,0.2)'); g.addColorStop(1, 'rgba(4,14,28,0.72)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
    // plot
    const plot = [pr(0, 0), pr(20, 0), pr(20, 30), pr(0, 30), pr(0, 0)].map((p) => [p[0], p[1]]);
    const on = L.prog(t, K.L3 - 0.05, K.L3 + 0.35), pDraw = L.easeInOut(L.prog(t, -0.2, 0.9));
    const pulse = L.bump(t, K.hundred + 0.08, 0.22);
    ctx.save(); ctx.globalAlpha = 1 - on * 0.55;
    if (pDraw >= 1) { L.poly(ctx, plot.slice(0, 4)); ctx.fillStyle = `rgba(234,242,255,${0.03 + 0.08 * pulse})`; ctx.fill(); }
    const hatch = L.prog(t, K.think - 0.1, K.think + 0.4) * (1 - on);
    if (hatch > 0) { ctx.save(); L.poly(ctx, plot.slice(0, 4)); ctx.clip(); ctx.strokeStyle = `rgba(143,179,218,${0.16 * hatch})`; ctx.lineWidth = 2;
      for (let k = -30; k < 50; k += 2.5) { const a = pr(k, 0), b = pr(k + 30, 30); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.restore(); }
    if (pulse > 0.02) L.drawOn(ctx, plot, 1, `rgba(239,75,6,${0.85 * pulse})`, 14);
    L.drawOn(ctx, plot, pDraw, P.line, 6 - on * 3, on > 0.5 ? [14, 12] : null);
    if (pDraw > 0.95) plot.slice(0, 4).forEach((p) => { ctx.fillStyle = P.acc; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); });
    ctx.restore();
    // dimensions
    const fd = 1 - L.prog(t, K.L3 + 0.2, K.L3 + 0.6);
    if (fd > 0) { ctx.save(); ctx.globalAlpha = fd; const o = 56;
      dimLine(ctx, [plot[0][0], plot[0][1] + o], [plot[1][0], plot[1][1] + o], L.easeOut(L.prog(t, K.d20 - 0.15, K.d20 + 0.3)), '20 ft', L.prog(t, K.d20, K.d20 + 0.22));
      dimLine(ctx, [plot[1][0] + o, plot[1][1]], [plot[2][0] + o, plot[2][1]], L.easeOut(L.prog(t, K.d30 - 0.15, K.d30 + 0.3)), '30 ft', L.prog(t, K.d30, K.d30 + 0.22)); ctx.restore(); }
    // 600 counter
    const ci = L.prog(t, K.six - 0.05, K.six + 0.15), cf = 1 - L.prog(t, K.L3 + 0.1, K.L3 + 0.45);
    if (ci > 0 && cf > 0) { const v = Math.round(600 * L.easeOut(L.prog(t, K.six, K.hundred))), land = L.bump(t, K.hundred, 0.12);
      ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(1520, 450); ctx.scale(1 + land * 0.08, 1 + land * 0.08); L.text(ctx, String(v), 0, 0, 168, P.acc, 800, 'center', 1, 'Inter', -4); ctx.restore();
      L.text(ctx, 'sq ft', 1520, 568, 52, P.line, 700, 'center', L.prog(t, K.sq - 0.05, K.sq + 0.2) * cf, 'Inter', 2); }
    // doubt
    const qi = L.prog(t, K.think - 0.05, K.think + 0.3), qo = 1 - L.prog(t, K.L3 - 0.05, K.L3 + 0.25);
    if (qi > 0 && qo > 0) { const p = pr(10, 15); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.sin(t * 3.2) * 0.04); const s = L.backOut(qi); ctx.scale(s, s);
      L.text(ctx, '?', 0, 0, 340, 'rgba(234,242,255,0.22)', 800, 'center', qo); ctx.restore();
      const tg = L.prog(t, K.too - 0.08, K.too + 0.25); L.tag(ctx, 'too small?', 420, 470, 60, P.deep, P.acc, tg * qo, L.backOut(tg)); }
    // floors
    const hW = 9 * L.easeInOut(L.prog(t, K.L5 + 0.1, K.L5 + 1.2));
    R.forEach((r, i) => { const a = L.prog(t, K.rooms[i] - 0.02, K.rooms[i] + 0.22); if (a <= 0) return;
      const sc = L.lerp(1.18, 1, L.backOut(a)), [x0, y0, x1, y1] = r.r, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, q = (x, y) => pr(cx + (x - cx) * sc, cy + (y - cy) * sc);
      ctx.save(); ctx.globalAlpha = L.clamp(a * 1.6); L.poly(ctx, [q(x0, y0), q(x1, y0), q(x1, y1), q(x0, y1)]); ctx.fillStyle = P.floor; ctx.fill();
      const fl = L.bump(t, K.rooms[i] + 0.12, 0.16); if (fl > 0.01) { ctx.fillStyle = `rgba(234,242,255,${0.22 * fl})`; ctx.fill(); }
      if (r.stairs) { ctx.strokeStyle = 'rgba(234,242,255,0.5)'; ctx.lineWidth = 2; for (let k = 0; k <= 8; k++) { const A = q(x0 + 0.7, y0 + 1 + k), Bq = q(x1 - 0.7, y0 + 1 + k); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); } }
      ctx.restore(); });
    // walls (+ orange flash on "wall")
    const wallHi = L.bump(t, K.wall + 0.15, 0.35);
    const quads = [];
    W.forEach((w) => { const [x0, y0, x1, y1, own] = w; const a = own < 0 ? L.easeInOut(on) : L.prog(t, K.rooms[own] + 0.02, K.rooms[own] + 0.2); if (a <= 0) return;
      const ex = L.lerp(x0, x1, a), ey = L.lerp(y0, y1, a); quads.push({ d: pr((x0 + ex) / 2, (y0 + ey) / 2, hW / 2)[2], A0: pr(x0, y0), B0: pr(ex, ey), A1: pr(x0, y0, hW), B1: pr(ex, ey, hW), outer: own < 0 }); });
    quads.sort((p, q) => q.d - p.d);
    for (const Q of quads) {
      if (hW > 0.05) { L.poly(ctx, [Q.A0, Q.B0, Q.B1, Q.A1]); ctx.fillStyle = Q.outer ? 'rgba(170,205,245,0.30)' : 'rgba(170,205,245,0.22)'; ctx.fill();
        ctx.strokeStyle = 'rgba(234,242,255,0.5)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.strokeStyle = P.line; ctx.lineWidth = Q.outer ? 5 : 3.5; ctx.beginPath(); ctx.moveTo(Q.A1[0], Q.A1[1]); ctx.lineTo(Q.B1[0], Q.B1[1]); ctx.stroke(); }
      else { ctx.lineCap = 'square'; if (wallHi > 0.02) { ctx.strokeStyle = `rgba(239,75,6,${wallHi})`; ctx.lineWidth = (Q.outer ? 9 : 6) + 10 * wallHi; ctx.beginPath(); ctx.moveTo(Q.A0[0], Q.A0[1]); ctx.lineTo(Q.B0[0], Q.B0[1]); ctx.stroke(); }
        ctx.strokeStyle = P.line; ctx.lineWidth = Q.outer ? 9 : 6; ctx.beginPath(); ctx.moveTo(Q.A0[0], Q.A0[1]); ctx.lineTo(Q.B0[0], Q.B0[1]); ctx.stroke(); }
    }
    // doors (swing arcs) + windows, drawn on their words; fade with the tilt
    const flat = 1 - tilt;
    const dA = L.prog(t, K.door - 0.05, K.door + 0.45), dHi = L.bump(t, K.door + 0.3, 0.45);
    if (dA > 0 && flat > 0) PLAN.doors.forEach(([hx, hy, len, a0, sw], i) => { const p = L.easeOut(L.prog(dA, i * 0.1, i * 0.1 + 0.6)); if (p <= 0) return;
      const pts = []; for (let k = 0; k <= 16; k++) { const an = a0 + sw * (k / 16) * p; pts.push(pr(hx + Math.cos(an) * len, hy + Math.sin(an) * len)); }
      const H = pr(hx, hy), col = dHi > 0.1 ? `rgba(239,75,6,${0.4 + 0.6 * dHi})` : 'rgba(234,242,255,0.75)';
      ctx.save(); ctx.globalAlpha = flat; L.drawOn(ctx, [[H[0], H[1]], [pts[pts.length - 1][0], pts[pts.length - 1][1]]], 1, col, 4);
      L.drawOn(ctx, pts.map((q) => [q[0], q[1]]), 1, col, 2.5, [8, 7]); ctx.restore(); });
    const wA = L.prog(t, K.window - 0.05, K.window + 0.45), wHi = L.bump(t, K.window + 0.3, 0.45);
    if (wA > 0 && flat > 0) PLAN.windows.forEach(([x0, y0, x1, y1], i) => { const p = L.easeOut(L.prog(wA, i * 0.08, i * 0.08 + 0.5)); if (p <= 0) return;
      const nx = y0 === y1 ? 0 : 0.35, ny = y0 === y1 ? 0.35 : 0; const col = wHi > 0.1 ? `rgba(239,75,6,${0.4 + 0.6 * wHi})` : '#BFE3FF';
      ctx.save(); ctx.globalAlpha = flat; for (const s of [-1, 1]) { const A = pr(x0 + nx * s, y0 + ny * s), Bq = pr(L.lerp(x0, x1, p) + nx * s, L.lerp(y0, y1, p) + ny * s);
        ctx.fillStyle = P.bg; } const A = pr(x0, y0), Bq = pr(L.lerp(x0, x1, p), L.lerp(y0, y1, p));
      ctx.strokeStyle = P.bg; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke();
      for (const s of [-1, 1]) { const A2 = pr(x0 + nx * s, y0 + ny * s), B2 = pr(L.lerp(x0, x1, p) + nx * s, L.lerp(y0, y1, p) + ny * s); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A2[0], A2[1]); ctx.lineTo(B2[0], B2[1]); ctx.stroke(); }
      ctx.restore(); });
    // word tags for L4 (left side)
    [['WALLS', K.wall], ['DOORS', K.door], ['WINDOWS', K.window]].forEach(([s, tt], i) => { const a = L.prog(t, tt - 0.05, tt + 0.2) * (1 - L.prog(t, K.L5 - 0.3, K.L5)); if (a <= 0) return;
      L.tag(ctx, s, 330, 360 + i * 120, 44, '#fff', i === [K.wall, K.door, K.window].filter((x) => t >= x - 0.05).length - 1 ? P.acc : 'rgba(143,179,218,0.35)', a, L.backOut(a)); });
    const trickA = L.prog(t, K.trick - 0.05, K.trick + 0.25) * (1 - L.prog(t, K.wall - 0.25, K.wall));
    if (trickA > 0) { L.text(ctx, 'not more space,', 1520, 430, 54, P.dim, 700, 'center', trickA); L.text(ctx, 'better placement', 1520, 500, 58, P.line, 800, 'center', L.prog(t, K.space, K.space + 0.25)); }
    // labels
    const lab = 1 - L.prog(t, K.L5, K.L5 + 0.4);
    if (lab > 0) R.forEach((r, i) => { const a = L.prog(t, K.rooms[i] + 0.04, K.rooms[i] + 0.24); if (a <= 0) return; const [x0, y0, x1, y1] = r.r, p = pr((x0 + x1) / 2, (y0 + y1) / 2);
      ctx.save(); ctx.font = '800 24px Inter'; ctx.letterSpacing = '2px'; const w = ctx.measureText(r.n).width + 22; ctx.globalAlpha = a * lab; ctx.fillStyle = 'rgba(8,27,48,0.82)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] - 21, w, 42, 8); ctx.fill(); ctx.restore();
      L.text(ctx, r.n, p[0], p[1] + 1, 24, P.line, 800, 'center', a * lab, 'Inter', 2); });
    // title + promise chips (L5)
    const ti = L.prog(t, K.L5 + 0.6, K.L5 + 1.0);
    if (ti > 0) { const e = L.easeOut(ti);
      L.text(ctx, '20×30 HOUSE PLAN', 960, 760 + (1 - e) * 30, 96, P.line, 800, 'center', e, 'Inter', 2);
      ctx.save(); ctx.globalAlpha = e; ctx.strokeStyle = P.acc; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(960 - 300 * e, 822); ctx.lineTo(960 + 300 * e, 822); ctx.stroke(); ctx.restore();
      const c1 = L.prog(t, K.work - 0.1, K.work + 0.2), c2 = L.prog(t, K.mistakes - 0.1, K.mistakes + 0.2);
      L.tag(ctx, '✓ layout ideas that work', 700, 880, 36, P.deep, P.line, c1, L.backOut(c1)); L.tag(ctx, '✗ mistakes that waste space', 1240, 880, 36, '#fff', P.acc, c2, L.backOut(c2)); }
    // example note
    const na = L.prog(t, K.rooms[0], K.rooms[0] + 0.4) * (1 - L.prog(t, K.end - 0.3, K.end));
    if (na > 0) { ctx.save(); ctx.globalAlpha = na; ctx.font = '600 24px Inter'; const s = 'Example layout · check setbacks with your local authority', w = ctx.measureText(s).width;
      ctx.fillStyle = 'rgba(8,27,48,0.75)'; ctx.beginPath(); ctx.roundRect(56, 50, w + 36, 48, 10); ctx.fill(); ctx.fillStyle = P.dim; ctx.textBaseline = 'middle'; ctx.fillText(s, 74, 75); ctx.restore(); }
    captions(ctx, t, T, { band: 'rgba(8,27,48,0.7)', y: 1000, size: 46 });
    bnbMark(ctx, t, K, IMG.markW);
    endCard(ctx, t, K, IMG.logoW, P.deep, P.dim);
  };
})();
