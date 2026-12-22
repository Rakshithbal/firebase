// Sample A: isometric 3D cut-away. Warm paper world, solid plot slab, walls rise room by room, doors swing, windows glaze, camera orbits.
(function () {
  const C = { bg: '#F3EDE2', bg2: '#E6DCCB', ink: '#2B2A28', soft: '#7A7064', grass: '#B9CF9A', grassSide: '#93AD74', soil: '#B79B78', soilSide: '#9C8160',
    wall: '#FBF8F2', wallL: '#E4DED3', wallD: '#CFC7B9', top: '#3A3835', glass: 'rgba(120,180,225,0.85)', acc: B.orange };
  const H = 5.2, TH = 0.55;   // cut-away wall height, wall thickness (ft)
  function cam(t, K) {
    const intro = L.easeOut(L.prog(t, 0, 1.2)), orbit = L.easeInOut(L.prog(t, K.L4 - 0.3, K.L5 + 0.4)), out = L.easeInOut(L.prog(t, K.L5, K.L5 + 1.4));
    return { wx: 10, wy: 15, s: L.lerp(16, 21, intro) + 2 * L.easeInOut(L.prog(t, K.L3, K.L4)) - 4.5 * out, yaw: -0.62 - 0.35 * orbit + 0.15 * (1 - intro),
      pitch: L.lerp(0.78, 0.9, intro) + 0.12 * out, tx: L.lerp(960, 960, out), ty: L.lerp(560, 470, out) };
  }
  // shade a face by its outward normal (light from upper-left-front)
  function shade(nx, ny) { const l = -0.55 * nx - 0.8 * ny; return l > 0.3 ? C.wall : l > -0.3 ? C.wallL : C.wallD; }
  window.drawScene = function (ctx, t, T, K) {
    const c = cam(t, K), pr = (x, y, z) => L.proj(c, x, y, z || 0), P2 = (p) => [p[0], p[1]];
    // backdrop: soft paper gradient + floor shadow
    const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
    // slab rises in
    const sl = L.backOut(L.prog(t, 0.05, 0.75)), depth = 1.2 * sl;
    const cs = [[0, 0], [20, 0], [20, 30], [0, 30]];
    ctx.save(); ctx.globalAlpha = L.clamp(sl * 2);
    ctx.filter = 'blur(18px)'; L.poly(ctx, cs.map(([x, y]) => P2(pr(x + 1.5, y - 1.5, -depth - 0.2)))); ctx.fillStyle = 'rgba(80,60,30,0.18)'; ctx.fill(); ctx.filter = 'none';
    // slab sides (only the two facing the camera are visible)
    const side = (a, b, col) => { L.poly(ctx, [P2(pr(...a, 0)), P2(pr(...b, 0)), P2(pr(...b, -depth)), P2(pr(...a, -depth))]); ctx.fillStyle = col; ctx.fill(); };
    const front = pr(10, -5)[2] < pr(10, 35)[2];
    side([0, 0], [20, 0], C.soil); side([20, 0], [20, 30], C.soilSide); side([0, 0], [0, 30], C.soilSide); side([0, 30], [20, 30], C.soil);
    L.poly(ctx, cs.map(([x, y]) => P2(pr(x, y)))); ctx.fillStyle = C.grass; ctx.fill();
    // grass texture dots
    ctx.fillStyle = 'rgba(80,110,50,0.18)'; for (let i = 0; i < 140; i++) { const x = (i * 7.3) % 20, y = (i * 13.7) % 30; const p = pr(x, y); ctx.fillRect(p[0], p[1], 3, 2); }
    ctx.restore();
    // plot outline pulse on "600"
    const pulse = L.bump(t, K.hundred + 0.08, 0.25), outline = L.easeInOut(L.prog(t, 0.5, 1.4));
    L.drawOn(ctx, [...cs, cs[0]].map(([x, y]) => P2(pr(x, y, 0.02))), outline, `rgba(239,75,6,${0.55 + 0.45 * pulse})`, 4 + 6 * pulse, [16, 10]);
    // dimension tags along edges
    const fd = 1 - L.prog(t, K.L3, K.L3 + 0.4);
    const d1 = L.prog(t, K.d20, K.d20 + 0.25) * fd, d2 = L.prog(t, K.d30, K.d30 + 0.25) * fd;
    const e1 = pr(10, -2.6), e2 = pr(22.8, 15);
    L.tag(ctx, '20 ft', e1[0], e1[1], 38, '#fff', C.ink, d1, L.backOut(d1)); L.tag(ctx, '30 ft', e2[0], e2[1], 38, '#fff', C.ink, d2, L.backOut(d2));
    // 600 sq ft floating card
    const ci = L.prog(t, K.six - 0.05, K.six + 0.2), cf = 1 - L.prog(t, K.L3 - 0.1, K.L3 + 0.3);
    if (ci > 0 && cf > 0) { const v = Math.round(600 * L.easeOut(L.prog(t, K.six, K.hundred))), land = L.bump(t, K.hundred, 0.12), p = pr(10, 15, 6 + Math.sin(t * 2) * 0.3);
      ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1);
      ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(60,40,20,0.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.beginPath(); ctx.roundRect(-170, -95, 340, 190, 28); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = ci * cf; ctx.translate(p[0], p[1] - 40); ctx.scale(1 + land * 0.1, 1 + land * 0.1);
      L.text(ctx, String(v), 0, -18, 104, C.acc, 800); L.text(ctx, 'sq ft', 0, 55, 40, C.ink, 700, 'center', L.prog(t, K.sq - 0.05, K.sq + 0.2)); ctx.restore(); }
    // doubt
    const qi = L.prog(t, K.think - 0.05, K.think + 0.3), qo = 1 - L.prog(t, K.L3 - 0.1, K.L3 + 0.2);
    if (qi > 0 && qo > 0) { const tg = L.prog(t, K.too - 0.08, K.too + 0.25); L.tag(ctx, 'too small?', 450, 430, 60, '#fff', C.acc, tg * qo, L.backOut(tg)); }
    // ---- rooms: floor tints + walls rising
    PLAN.rooms.forEach((r, i) => { const a = L.prog(t, K.rooms[i] - 0.05, K.rooms[i] + 0.25); if (a <= 0) return; const [x0, y0, x1, y1] = r.r, lift = (1 - L.backOut(a)) * 3;
      ctx.save(); ctx.globalAlpha = L.clamp(a * 2); L.poly(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => P2(pr(x, y, 0.05 + lift)))); ctx.fillStyle = r.tint; ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.06)'; ctx.lineWidth = 1; for (let x = x0 + 1.5; x < x1; x += 1.5) { const A = pr(x, y0, 0.06 + lift), Bq = pr(x, y1, 0.06 + lift); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); }
      if (r.stairs) { for (let k = 0; k < 8; k++) { const z = 0.4 * (k + 1), yy = y0 + 1 + k; ctx.fillStyle = k % 2 ? '#C9CCD4' : '#B8BCC6'; L.poly(ctx, [P2(pr(x0 + 0.8, yy, z)), P2(pr(x1 - 0.8, yy, z)), P2(pr(x1 - 0.8, yy + 1, z)), P2(pr(x0 + 0.8, yy + 1, z))]); ctx.fill(); } }
      ctx.restore(); });
    // collect wall faces, windows, door leaves; painter-sort
    const faces = [], wallHi = L.bump(t, K.wall + 0.15, 0.35);
    PLAN.walls.forEach(([x0, y0, x1, y1, own]) => {
      const a = own < 0 ? L.prog(t, K.L3 - 0.05, K.L3 + 0.5) : L.prog(t, K.rooms[own], K.rooms[own] + 0.35); if (a <= 0) return;
      const h = H * L.backOut(a); const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy * TH / 2, ny = ux * TH / 2;
      const q = [[x0 + nx - ux * TH / 2, y0 + ny - uy * TH / 2], [x1 + nx + ux * TH / 2, y1 + ny + uy * TH / 2], [x1 - nx + ux * TH / 2, y1 - ny + uy * TH / 2], [x0 - nx - ux * TH / 2, y0 - ny - uy * TH / 2]];
      for (let k = 0; k < 4; k++) { const A = q[k], Bq = q[(k + 1) % 4], mx = (A[0] + Bq[0]) / 2, my = (A[1] + Bq[1]) / 2, fnx = Bq[1] - A[1], fny = -(Bq[0] - A[0]);
        faces.push({ d: pr(mx, my, h / 2)[2], pts: [pr(A[0], A[1]), pr(Bq[0], Bq[1]), pr(Bq[0], Bq[1], h), pr(A[0], A[1], h)], col: shade(fnx, fny), outer: own < 0 }); }
      faces.push({ d: pr((x0 + x1) / 2, (y0 + y1) / 2, h)[2] - 0.5, pts: q.map(([x, y]) => pr(x, y, h)), col: wallHi > 0.03 ? `rgba(239,75,6,${0.35 + 0.65 * wallHi})` : C.top, top: true });
    });
    const wA = L.prog(t, K.window - 0.05, K.window + 0.5);
    if (wA > 0) PLAN.windows.forEach(([x0, y0, x1, y1], i) => { const p = L.easeOut(L.prog(wA, i * 0.08, i * 0.08 + 0.5)); if (p <= 0) return;
      const off = (x0 === x1 ? (x0 < 10 ? -1 : 1) : (y0 < 10 ? -1 : 1)) * (TH / 2 + 0.03), ox = x0 === x1 ? off : 0, oy = x0 === x1 ? 0 : off, z0 = 1.8, z1 = L.lerp(1.8, 4.4, p);
      for (const side of [1, -1]) { const sx = ox * side, sy = oy * side; faces.push({ d: pr((x0 + x1) / 2 + sx, (y0 + y1) / 2 + sy, 3)[2] - 0.05,
        pts: [pr(x0 + sx, y0 + sy, z0), pr(x1 + sx, y1 + sy, z0), pr(x1 + sx, y1 + sy, z1), pr(x0 + sx, y0 + sy, z1)], col: C.glass, glass: L.bump(t, K.window + 0.3, 0.4) }); } });
    const dA = L.prog(t, K.door - 0.05, K.door + 0.6);
    if (dA > 0) PLAN.doors.forEach(([hx, hy, len, a0, sw], i) => { const p = L.easeOut(L.prog(dA, i * 0.1, i * 0.1 + 0.5)); if (p <= 0) return; const an = a0 + sw * 0.75 * p, ex = hx + Math.cos(an) * len, ey = hy + Math.sin(an) * len;
      faces.push({ d: pr((hx + ex) / 2, (hy + ey) / 2, 2.2)[2], pts: [pr(hx, hy), pr(ex, ey), pr(ex, ey, 4.6), pr(hx, hy, 4.6)], col: C.acc, door: true }); });
    faces.sort((a, b) => b.d - a.d);
    for (const f of faces) { L.poly(ctx, f.pts.map(P2)); ctx.fillStyle = f.col; ctx.fill();
      if (f.glass > 0.05) { ctx.strokeStyle = `rgba(239,75,6,${f.glass})`; ctx.lineWidth = 4; ctx.stroke(); }
      else if (!f.top) { ctx.strokeStyle = 'rgba(43,42,40,0.25)'; ctx.lineWidth = 1.2; ctx.stroke(); } }
    // room labels (pins above rooms)
    const lab = 1 - L.prog(t, K.L4 + 0.2, K.L4 + 0.6);
    if (lab > 0) PLAN.rooms.forEach((r, i) => { const a = L.prog(t, K.rooms[i] + 0.1, K.rooms[i] + 0.3); if (a <= 0) return; const [x0, y0, x1, y1] = r.r, p = pr((x0 + x1) / 2, (y0 + y1) / 2, H + 2.4);
      L.tag(ctx, r.n, p[0], p[1], 24, C.ink, '#fff', a * lab, L.backOut(a)); });
    // L4 side list
    const items = [['Walls', K.wall], ['Doors', K.door], ['Windows', K.window]], lo = 1 - L.prog(t, K.L5 - 0.3, K.L5);
    const ta = L.prog(t, K.trick - 0.05, K.trick + 0.3) * lo;
    if (ta > 0) { L.text(ctx, 'The trick:', 230, 330, 46, C.soft, 700, 'left', ta); L.text(ctx, 'placement', 230, 392, 70, C.ink, 800, 'left', L.prog(t, K.space, K.space + 0.3) * lo); }
    items.forEach(([s, tt], i) => { const a = L.prog(t, tt - 0.05, tt + 0.2) * lo; if (a <= 0) return; const y = 500 + i * 80, hot = L.bump(t, tt + 0.2, 0.4);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = hot > 0.2 ? C.acc : C.ink; ctx.beginPath(); ctx.arc(250, y, 12, 0, 7); ctx.fill(); ctx.restore();
      L.text(ctx, s, 280, y, 48, C.ink, 800, 'left', a); });
    // title + chips
    const ti = L.prog(t, K.L5 + 0.5, K.L5 + 0.9);
    if (ti > 0) { const e = L.easeOut(ti); L.text(ctx, '20×30 HOUSE PLAN', 960, 790 + (1 - e) * 30, 92, C.ink, 800, 'center', e, 'Inter', 1);
      ctx.save(); ctx.globalAlpha = e; ctx.fillStyle = C.acc; ctx.fillRect(960 - 260 * e, 846, 520 * e, 6); ctx.restore();
      const c1 = L.prog(t, K.work - 0.1, K.work + 0.2), c2 = L.prog(t, K.mistakes - 0.1, K.mistakes + 0.2);
      L.tag(ctx, '✓ layout ideas that work', 700, 902, 34, '#fff', C.ink, c1, L.backOut(c1)); L.tag(ctx, '✗ mistakes that waste space', 1230, 902, 34, '#fff', C.acc, c2, L.backOut(c2)); }
    const na = L.prog(t, K.rooms[0], K.rooms[0] + 0.4) * (1 - L.prog(t, K.end - 0.3, K.end));
    if (na > 0) L.text(ctx, 'Example layout · check setbacks with your local authority', 60, 74, 24, C.soft, 600, 'left', na);
    captions(ctx, t, T, { band: 'rgba(43,42,40,0.82)', y: 1002, size: 44 });
    bnbMark(ctx, t, K, IMG.markO, 1);
    endCard(ctx, t, K, IMG.logoO, C.bg, C.soft);
  };
})();
