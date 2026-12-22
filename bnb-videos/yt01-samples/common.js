// Shared engine for the three Y01 16:9 opening samples (BUYNBUILD). Canvas 1920x1080.
// Beats come from timing.json so all three samples share one voice + audio mix.
window.B = { orange: '#EF4B06' };
window.L = {
  clamp: (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  prog: (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))),
  easeOut: (x) => 1 - Math.pow(1 - x, 3),
  easeInOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  backOut: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  lerp: (a, b, x) => a + (b - a) * x,
  bump: (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2)),
  norm: (s) => s.toLowerCase().replace(/[^a-z0-9']/g, ''),
  text(ctx, s, x, y, size, color, weight = 800, align = 'center', alpha = 1, font = 'Inter', spacing = 0) {
    if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px "${font}"`; if (spacing) ctx.letterSpacing = spacing + 'px';
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  },
  poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); },
  drawOn(ctx, pts, p, color, width = 6, dash = null) {
    if (p <= 0) return; let tot = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let rem = tot * p; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) { if (rem <= 0) break; const d = seg[i - 1], f = Math.min(1, rem / d);
      ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); rem -= d; }
    ctx.stroke(); ctx.restore();
  },
  tag(ctx, s, x, y, size, fg, bg, alpha = 1, scale = 1, font = 'Inter') {
    if (alpha <= 0 || scale <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = `800 ${size}px "${font}"`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7;
    ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 2); ctx.restore();
  },
  // world feet: x across plot front, y toward back, z up. cam {wx,wy,s,yaw,pitch,tx,ty}
  proj(cam, x, y, z = 0) {
    const X = x - cam.wx, Y = y - cam.wy, c = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
    const Xr = X * c - Y * s, Yr = X * s + Y * c, ca = Math.cos(cam.pitch), sa = Math.sin(cam.pitch);
    return [cam.tx + cam.s * Xr, cam.ty - cam.s * (Yr * ca + z * sa), Yr * sa - z * ca];
  },
};

// Generic example layout (no room sizes shown, so nothing has to add up).
window.PLAN = {
  plot: [0, 0, 20, 30], foot: [1, 3, 19, 29],
  rooms: [
    { n: 'LIVING', r: [1, 3, 12, 13], tint: '#F6D9B8' },
    { n: 'STAIRS', r: [12, 3, 19, 13], stairs: true, tint: '#D9DCE3' },
    { n: 'KITCHEN', r: [1, 13, 10, 20], tint: '#F3E3A6' },
    { n: 'TOILET', r: [13, 13, 19, 20], tint: '#BFE0E6' },
    { n: 'BEDROOM', r: [1, 20, 11.5, 29], tint: '#CFE3C3' },
    { n: 'BEDROOM', r: [11.5, 20, 19, 29], tint: '#E4D3EC' },
  ],
  // walls [x0,y0,x1,y1, ownerRoom (-1 = outer shell)]; gaps are door openings
  walls: [
    [1, 3, 4, 3, -1], [7, 3, 19, 3, -1], [19, 3, 19, 29, -1], [19, 29, 1, 29, -1], [1, 29, 1, 3, -1],
    [12, 3, 12, 4.5, 1], [12, 7, 12, 13, 1], [12, 13, 19, 13, 1],
    [1, 13, 5, 13, 2], [8, 13, 10, 13, 2], [10, 13, 10, 20, 2],
    [13, 13, 13, 15, 3], [13, 17.5, 13, 20, 3], [13, 20, 19, 20, 3],
    [1, 20, 10, 20, 4], [11.5, 20, 11.5, 29, 4], [12.6, 20, 13, 20, 5],
  ],
  // doors: hinge [x,y], leaf length, start angle, sweep (radians, plan view)
  doors: [[4, 3, 3, 0, Math.PI / 2], [12, 4.5, 2.5, Math.PI / 2, Math.PI / 2], [5, 13, 3, 0, Math.PI / 2],
          [13, 15, 2.5, Math.PI / 2, Math.PI / 2], [10, 20, 2.6, 0, Math.PI / 2]],
  // windows on the outer shell [x0,y0,x1,y1]
  windows: [[8.5, 3, 11, 3], [19, 15, 19, 18], [1, 23, 1, 26.5], [4, 29, 8, 29], [13.5, 29, 17, 29], [1, 15, 1, 18]],
};

window.beats = function (T) {
  const Ls = {}; T.lines.forEach((l) => (Ls[l.id] = l));
  const w = (id, word, n = 0) => { const ws = Ls[id].words.filter((x) => L.norm(x.w) === word); return ws.length ? ws[Math.min(n, ws.length - 1)].s : Ls[id].start; };
  const we = (id, word) => { const x = Ls[id].words.find((x) => L.norm(x.w) === word); return x ? x.e : Ls[id].end; };
  const K = { Ls, total: T.total, end: T.endcard,
    d20: w('L1', 'twenty'), d30: w('L1', 'thirty'), six: w('L1', 'six'), hundred: we('L1', 'hundred'), sq: w('L1', 'square'),
    think: w('L2', 'think'), too: w('L2', 'too'), home: w('L2', 'home'),
    L1: Ls.L1.start, L2: Ls.L2.start, L3: Ls.L3.start, L4: Ls.L4.start, L5: Ls.L5.start,
    trick: w('L4', 'trick'), space: w('L4', 'space'), wall: w('L4', 'wall'), door: w('L4', 'door'), window: w('L4', 'window'),
    ideas: w('L5', 'ideas'), work: w('L5', 'work'), mistakes: w('L5', 'mistakes'), waste: w('L5', 'waste'),
    rooms: [] };
  for (let i = 0; i < 6; i++) K.rooms.push(K.L3 + 0.25 + i * 0.30);
  return K;
};

// Lower-band captions: one line at a time, current word bright, key words orange.
const KEY = new Set(['600', 'hundred', 'small', 'fits', 'trick', 'wall', 'door', 'window', 'ideas', 'mistakes', 'thirty', 'twenty']);
window.captions = function (ctx, t, T, o = {}) {
  const fg = o.fg || '#FFFFFF', dim = o.dim || 'rgba(255,255,255,0.55)', key = o.key || B.orange, y = o.y || 990, size = o.size || 50;
  const band = o.band; const font = o.font || 'Inter';
  const l = T.lines.find((l) => t >= l.start - 0.15 && t <= l.end + 0.3); if (!l) return;
  const a = L.prog(t, l.start - 0.15, l.start + 0.05) * (1 - L.prog(t, l.end + 0.15, l.end + 0.3));
  ctx.save(); ctx.font = `800 ${size}px "${font}"`;
  const sp = size * 0.28, widths = l.words.map((w) => ctx.measureText(w.w).width); const tot = widths.reduce((s, x) => s + x, 0) + sp * (widths.length - 1);
  if (band) { ctx.globalAlpha = a; ctx.fillStyle = band; ctx.beginPath(); ctx.roundRect(960 - tot / 2 - 34, y - size * 0.82, tot + 68, size * 1.64, 18); ctx.fill(); }
  let x = 960 - tot / 2; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  l.words.forEach((w, i) => {
    const on = t >= w.s - 0.04, isKey = KEY.has(L.norm(w.w));
    const pop = L.bump(t, w.s + 0.05, 0.09);
    ctx.globalAlpha = a; ctx.fillStyle = on ? (isKey ? key : fg) : dim;
    ctx.save(); ctx.translate(x + widths[i] / 2, y - pop * 6); ctx.scale(1 + pop * 0.06, 1 + pop * 0.06); ctx.fillText(w.w, -widths[i] / 2, 0); ctx.restore();
    x += widths[i] + sp;
  });
  ctx.restore();
};

// BNB mark top-right (hidden during the end card).
window.bnbMark = function (ctx, t, K, img, alpha = 0.9) {
  const a = alpha * (1 - L.prog(t, K.end - 0.2, K.end + 0.1)); if (a <= 0 || !img.complete) return;
  const h = 64, w = h * img.naturalWidth / img.naturalHeight; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, 1920 - 56 - w, 44, w, h); ctx.restore();
};

// Clean BNB logo end card for the last ~2.8 s.
window.endCard = function (ctx, t, K, img, bg, sub) {
  const a = L.prog(t, K.end - 0.25, K.end + 0.2); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = bg; ctx.fillRect(0, 0, 1920, 1080); ctx.restore();
  const s = L.backOut(L.prog(t, K.end, K.end + 0.5)); if (s <= 0 || !img.complete) return;
  const h = 300 * s, w = h * img.naturalWidth / img.naturalHeight;
  ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, 960 - w / 2, 470 - h / 2, w, h); ctx.restore();
  L.text(ctx, 'buynbuild.in', 960, 700, 40, sub, 600, 'center', L.prog(t, K.end + 0.45, K.end + 0.8), 'Inter', 4);
};
