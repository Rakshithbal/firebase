// Sample C: Vox-style editorial. Paper board, printed plan card, paper cut-out rooms, highlighter, handwritten callouts, checklist card.
(function () {
  const C = { paper: '#EFE8DA', card: '#FBF8F1', ink: '#1F1D1A', soft: '#6E665A', hl: 'rgba(255,214,80,0.75)', acc: B.orange, blue: '#2F5D8A' };
  const cut = ['#F2B68A', '#C9CED6', '#F5D77A', '#9FD0D8', '#AFD39B', '#D7B9E6'];
  let tex;
  function rnd(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  window.sceneSetup = function () {
    tex = document.createElement('canvas'); tex.width = 1920; tex.height = 1080; const x = tex.getContext('2d'), r = rnd(7);
    x.fillStyle = C.paper; x.fillRect(0, 0, 1920, 1080);
    for (let i = 0; i < 26000; i++) { const v = r(); x.fillStyle = v > 0.5 ? 'rgba(120,100,70,0.06)' : 'rgba(255,255,255,0.10)'; x.fillRect(r() * 1920, r() * 1080, 1 + r() * 2, 1 + r() * 2); }
    for (let i = 0; i < 40; i++) { x.strokeStyle = 'rgba(120,100,70,0.035)'; x.lineWidth = 1; const y = r() * 1080; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(600, y + 20 * r(), 1300, y - 20 * r(), 1920, y + 10); x.stroke(); }
    const v = x.createRadialGradient(960, 540, 400, 960, 540, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(60,40,10,0.22)'); x.fillStyle = v; x.fillRect(0, 0, 1920, 1080);
  };
  function card(ctx, x, y, w, h, rot, a, col = C.card) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.shadowColor = 'rgba(60,40,10,0.28)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 14;
    ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
  }
  function tape(ctx, x, y, rot, a) { ctx.save(); ctx.globalAlpha *= a * 0.8; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(235,225,190,0.85)'; ctx.fillRect(-60, -18, 120, 36); ctx.restore(); }
  function highlight(ctx, x, y, w, h, p) { if (p <= 0) return; ctx.save(); ctx.fillStyle = C.hl; ctx.globalCompositeOperation = 'multiply'; ctx.beginPath();
    ctx.moveTo(x, y + 4); ctx.lineTo(x + w * p, y); ctx.lineTo(x + w * p + 6, y + h); ctx.lineTo(x - 4, y + h - 3); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function scribbleCircle(ctx, cx, cy, rx, ry, p, col = C.acc) { if (p <= 0) return; const pts = []; for (let k = 0; k <= 60; k++) { const a = -0.6 + k / 60 * Math.PI * 2.15; pts.push([cx + Math.cos(a) * rx * (1 + 0.04 * Math.sin(k)), cy + Math.sin(a) * ry * (1 + 0.05 * Math.cos(k * 1.3))]); } L.drawOn(ctx, pts, p, col, 5); }
  window.drawScene = function (ctx, t, T, K) {
    // board camera drift
    const zoom = 1 + 0.04 * L.easeInOut(L.prog(t, 0, K.L3)) + 0.05 * L.easeInOut(L.prog(t, K.L4, K.L5)) - 0.06 * L.easeInOut(L.prog(t, K.L5, K.L5 + 1));
    ctx.drawImage(tex, 0, 0); ctx.save(); ctx.translate(960, 540); ctx.scale(zoom, zoom); ctx.translate(-960 + Math.sin(t * 0.3) * 8, -540);
    // ---- plan card (right)
    const pc = L.easeOut(L.prog(t, 0.1, 0.8)), PX = 1240, PY = 470, rot = -0.035, S = 21;
    card(ctx, PX, PY + (1 - pc) * 80, 560, 760, rot, pc); tape(ctx, PX - 180, PY - 380, -0.2, pc); tape(ctx, PX + 190, PY - 378, 0.15, pc);
    const cam = { wx: 10, wy: 15, s: S, yaw: rot, pitch: 0, tx: PX, ty: PY + (1 - pc) * 80 + 20 }, pr = (x, y) => { const p = L.proj(cam, x, y); return [p[0], p[1]]; };
    ctx.save(); ctx.globalAlpha = pc;
    L.text(ctx, 'PLOT · 20 × 30 FT', PX, PY - 335, 22, C.soft, 700, 'center', pc, 'Inter', 4);
    const plot = [pr(0, 0), pr(20, 0), pr(20, 30), pr(0, 30), pr(0, 0)]; L.drawOn(ctx, plot, L.easeInOut(L.prog(t, 0.4, 1.4)), C.ink, 4);
    // dims in handwriting
    L.text(ctx, '20 ft', pr(10, -1.6)[0], pr(10, -1.6)[1], 44, C.blue, 600, 'center', L.prog(t, K.d20, K.d20 + 0.25), 'Caveat');
    ctx.save(); const dp = pr(21.8, 15); ctx.translate(dp[0], dp[1]); ctx.rotate(-Math.PI / 2 + rot); L.text(ctx, '30 ft', 0, 0, 44, C.blue, 600, 'center', L.prog(t, K.d30, K.d30 + 0.25), 'Caveat'); ctx.restore();
    // paper cut-out rooms
    PLAN.rooms.forEach((r, i) => { const a = L.prog(t, K.rooms[i] - 0.08, K.rooms[i] + 0.22); if (a <= 0) return; const [x0, y0, x1, y1] = r.r, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const drop = (1 - L.easeOut(a)) * 60, sc = 1 + (1 - L.easeOut(a)) * 0.12, jr = (i % 2 ? 1 : -1) * 0.02 * (1 - a);
      const pts = [[x0 + 0.15, y0 + 0.15], [x1 - 0.15, y0 + 0.15], [x1 - 0.15, y1 - 0.15], [x0 + 0.15, y1 - 0.15]].map(([x, y]) => pr(cx + (x - cx) * sc, cy + (y - cy) * sc));
      const c0 = pr(cx, cy); ctx.save(); ctx.translate(c0[0], c0[1] - drop); ctx.rotate(jr); ctx.translate(-c0[0], -c0[1]);
      ctx.shadowColor = 'rgba(60,40,10,0.25)'; ctx.shadowBlur = 10 + drop * 0.4; ctx.shadowOffsetY = 4 + drop * 0.3; L.poly(ctx, pts); ctx.fillStyle = cut[i]; ctx.fill(); ctx.shadowColor = 'transparent';
      if (r.stairs) { ctx.strokeStyle = 'rgba(31,29,26,0.35)'; ctx.lineWidth = 2; for (let k = 0; k < 8; k++) { const A = pr(x0 + 0.8, y0 + 1 + k), Bq = pr(x1 - 0.8, y0 + 1 + k); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); } }
      L.text(ctx, r.n, c0[0], c0[1], 21, C.ink, 800, 'center', L.prog(a, 0.5, 1), 'Inter', 2); ctx.restore(); });
    // walls (ink) once rooms land
    const wa = L.prog(t, K.rooms[5] + 0.1, K.rooms[5] + 0.6), wallHi = L.bump(t, K.wall + 0.2, 0.4);
    if (wa > 0) PLAN.walls.forEach(([x0, y0, x1, y1, own]) => { const A = pr(x0, y0), Bq = pr(L.lerp(x0, x1, wa), L.lerp(y0, y1, wa));
      if (wallHi > 0.03) { ctx.strokeStyle = `rgba(239,75,6,${wallHi})`; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); }
      ctx.strokeStyle = C.ink; ctx.lineWidth = own < 0 ? 6 : 4; ctx.lineCap = 'square'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); });
    const dA = L.prog(t, K.door - 0.05, K.door + 0.5);
    if (dA > 0) PLAN.doors.forEach(([hx, hy, len, a0, sw]) => { const pts = []; for (let k = 0; k <= 14; k++) { const an = a0 + sw * k / 14; pts.push(pr(hx + Math.cos(an) * len, hy + Math.sin(an) * len)); }
      L.drawOn(ctx, [pr(hx, hy), pts[pts.length - 1]], dA, C.acc, 3); L.drawOn(ctx, pts, dA, C.acc, 2.5, [6, 6]); });
    const wA = L.prog(t, K.window - 0.05, K.window + 0.5);
    if (wA > 0) PLAN.windows.forEach(([x0, y0, x1, y1]) => { const A = pr(x0, y0), Bq = pr(L.lerp(x0, x1, wA), L.lerp(y0, y1, wA)); ctx.strokeStyle = C.card; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke();
      ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(Bq[0], Bq[1]); ctx.stroke(); });
    ctx.restore();
    // handwritten callouts on L4
    const lo = 1 - L.prog(t, K.L5 - 0.2, K.L5 + 0.2);
    const notes = [['wall', K.wall, pr(19, 22), [1640, 300]], ['door', K.door, pr(5.5, 15), [880, 360]], ['window', K.window, pr(6, 29), [880, 150]]];
    notes.forEach(([s, tt, tgt, lab]) => { const a = L.prog(t, tt - 0.05, tt + 0.35) * lo; if (a <= 0) return;
      scribbleCircle(ctx, tgt[0], tgt[1], 46, 34, L.easeOut(a)); L.drawOn(ctx, [lab, [L.lerp(lab[0], tgt[0], 0.75), L.lerp(lab[1], tgt[1], 0.75)]], L.easeOut(L.prog(a, 0.3, 1)), C.acc, 3);
      L.text(ctx, s, lab[0], lab[1] - 26, 58, C.acc, 600, 'center', L.prog(a, 0.2, 0.6), 'Caveat'); });
    // ---- left column: serif headlines
    const h1 = L.easeOut(L.prog(t, 0.2, 0.7)) * (1 - L.prog(t, K.L3 - 0.3, K.L3));
    if (h1 > 0) { L.text(ctx, '20 × 30', 160, 330, 170, C.ink, 700, 'left', h1, 'Cormorant');
      const hp = L.easeOut(L.prog(t, K.six, K.hundred + 0.2)); highlight(ctx, 150, 438, 470, 78, hp);
      L.text(ctx, '600 sq ft', 165, 480, 88, C.ink, 700, 'left', L.prog(t, K.six - 0.1, K.six + 0.15), 'Cormorant'); }
    // newspaper quote (doubt)
    const qa = L.prog(t, K.think - 0.15, K.think + 0.15) * (1 - L.prog(t, K.L3 - 0.2, K.L3 + 0.1));
    if (qa > 0) { const y = 700; card(ctx, 420, y, 560, 230, 0.03, qa, '#F7F2E6'); tape(ctx, 420, y - 115, -0.05, qa);
      ctx.save(); ctx.translate(420, y); ctx.rotate(0.03); L.text(ctx, '“Too small for', 0, -38, 56, C.ink, 700, 'center', qa, 'Cormorant'); L.text(ctx, 'a real home?”', 0, 26, 56, C.ink, 700, 'center', qa, 'Cormorant');
      const st = L.prog(t, K.too, K.too + 0.2); if (st > 0) { ctx.save(); ctx.rotate(-0.18); ctx.scale(1.6 - 0.6 * L.easeOut(st), 1.6 - 0.6 * L.easeOut(st)); ctx.globalAlpha = st * 0.9; ctx.strokeStyle = C.acc; ctx.lineWidth = 5; ctx.strokeRect(-120, 58, 240, 58);
        L.text(ctx, 'MYTH?', 0, 88, 40, C.acc, 900, 'center', 1, 'Inter', 6); ctx.restore(); } ctx.restore(); }
    // L3 headline
    const h3 = L.easeOut(L.prog(t, K.L3, K.L3 + 0.4)) * (1 - L.prog(t, K.L4 - 0.2, K.L4 + 0.1));
    if (h3 > 0) { L.text(ctx, 'What actually', 160, 400, 96, C.ink, 700, 'left', h3, 'Cormorant'); L.text(ctx, 'fits?', 160, 500, 120, C.ink, 700, 'left', h3, 'Cormorant'); highlight(ctx, 150, 460, 250, 80, L.easeOut(L.prog(t, K.L3 + 0.4, K.L3 + 0.9))); }
    // L4 headline
    const h4 = L.easeOut(L.prog(t, K.trick - 0.1, K.trick + 0.3)) * lo;
    if (h4 > 0) { L.text(ctx, 'Not more space.', 140, 560, 76, C.soft, 700, 'left', h4, 'Cormorant'); L.text(ctx, 'Better placement.', 140, 650, 82, C.ink, 700, 'left', L.prog(t, K.space, K.space + 0.3) * lo, 'Cormorant');
      highlight(ctx, 132, 620, 560, 64, L.easeOut(L.prog(t, K.wall - 0.1, K.wall + 0.4)) * lo); }
    // L5: checklist notepad + title
    const n5 = L.easeOut(L.prog(t, K.L5 - 0.05, K.L5 + 0.4));
    if (n5 > 0) { card(ctx, 470, 520 + (1 - n5) * 60, 640, 520, 0.02, n5, '#FFFDF6');
      ctx.save(); ctx.globalAlpha = n5; ctx.translate(470, 520 + (1 - n5) * 60); ctx.rotate(0.02);
      ctx.strokeStyle = 'rgba(47,93,138,0.18)'; ctx.lineWidth = 2; for (let y = -170; y < 240; y += 52) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(300, y); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(239,75,6,0.35)'; ctx.beginPath(); ctx.moveTo(-240, -250); ctx.lineTo(-240, 250); ctx.stroke();
      L.text(ctx, '20×30 House Plan', -210, -180, 66, C.ink, 700, 'left', 1, 'Cormorant');
      const items = [['Layout ideas that work', K.work], ['Mistakes that waste space', K.waste]];
      items.forEach(([s, tt], i) => { const y = -40 + i * 110, a = L.prog(t, tt - 0.35, tt - 0.1); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.globalAlpha = n5 * L.clamp(a * 2); ctx.strokeRect(-210, y - 22, 44, 44);
        L.text(ctx, s, -140, y, 50, C.ink, 600, 'left', a, 'Caveat'); const tk = L.easeOut(L.prog(t, tt, tt + 0.3)); L.drawOn(ctx, [[-204, y], [-190, y + 16], [-158, y - 30]], tk, C.acc, 6); ctx.globalAlpha = n5; });
      ctx.restore(); }
    ctx.restore();
    const na = L.prog(t, K.rooms[0], K.rooms[0] + 0.4) * (1 - L.prog(t, K.end - 0.3, K.end));
    if (na > 0) L.text(ctx, 'Example layout · check setbacks with your local authority', 60, 60, 24, C.soft, 600, 'left', na);
    captions(ctx, t, T, { band: 'rgba(31,29,26,0.86)', y: 1004, size: 44 });
    bnbMark(ctx, t, K, IMG.markO, 1);
    endCard(ctx, t, K, IMG.logoO, C.paper, C.soft);
  };
})();
