// Geometry kit: every helper emits (1) the fine mesh that is lit per vertex, (2) a coarse copy for the light baker, (3) the lines of the wire view.
// All three come from the same numbers, so the two views can never drift apart. Units: metres.
export const rng = (seed = 7) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nz = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const MAT = { plaster: 0, floor: 1, teak: 2, stone: 3, fabric: 4, brass: 5, metal: 6, ceramic: 7, leaf: 8, glow: 9, rug: 10, paving: 11, grass: 12, linen: 13, kasuti: 14, matte: 15 };
export function kit() {
  const parts = { main: mk(), swing: mk() }; let cur = parts.main, X = null; const tris = [], glass = [], R = rng(99);
  function mk() { return { P: [], N: [], Q: [], M: [], C: [], I: [], L: [] }; }
  // transform stack: X = {c:[pivot], ry, rx, rz, t}
  const tf = (p) => { if (!X) return p; for (let i = X.length - 1; i >= 0; i--) p = X[i].p(p); return p; }, tn = (n) => { if (!X) return n; for (let i = X.length - 1; i >= 0; i--) n = X[i].n(n); return n; };
  function rot(axis, a, c = [0, 0, 0], t = [0, 0, 0]) { const co = Math.cos(a), s = Math.sin(a), f = (v) => axis === 'y' ? [v[0] * co + v[2] * s, v[1], -v[0] * s + v[2] * co] : axis === 'x' ? [v[0], v[1] * co - v[2] * s, v[1] * s + v[2] * co] : [v[0] * co - v[1] * s, v[0] * s + v[1] * co, v[2]]; return { p: (p) => { const q = f(sub(p, c)); return [q[0] + c[0] + t[0], q[1] + c[1] + t[1], q[2] + c[2] + t[2]]; }, n: f }; }
  const within = (xs, fn) => { const o = X; X = [...(X || []), ...(Array.isArray(xs) ? xs : [xs])]; fn(); X = o; };
  const o0 = (o) => ({ mat: 0, col: [0.8, 0.78, 0.74], ts: 0.12, bev: 0, cls: 1, off: [R() * 40, R() * 40, R() * 40], g: 'x', ...o });
  const vert = (p, n, o) => { const q = tf(p), m = tn(n), G = cur; G.P.push(...q); G.N.push(...m); const a = o.g === 'y' ? [p[1], p[2], p[0]] : o.g === 'z' ? [p[2], p[0], p[1]] : p; G.Q.push(a[0] + o.off[0], a[1] + o.off[1], a[2] + o.off[2]); G.M.push(o.mat); G.C.push(...o.col); return G.P.length / 3 - 1; };
  const tri = (a, b, c, o) => { if (o.noProxy) return; tris.push([tf(a), tf(b), tf(c), o.col, o.mat]); };
  const line = (a, b, cls = 1) => { if (!a || !b) throw new Error('line without an end: lu / lv must be whole numbers'); cur.L.push([tf(a), tf(b), cls]); };
  function quad(p, u, v, o) { // p corner, u and v edge vectors, normal = u x v
    const lu = Math.hypot(...u), lv = Math.hypot(...v); if (lu < 1e-5 || lv < 1e-5) return; const n = nz(cross(u, v)), a = Math.max(1, Math.round(lu / o.ts)), b = Math.max(1, Math.round(lv / o.ts)), s = cur.P.length / 3;
    for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) { const x = i / a, y = j / b; vert([p[0] + u[0] * x + v[0] * y, p[1] + u[1] * x + v[1] * y, p[2] + u[2] * x + v[2] * y], n, o); }
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const k = s + j * (a + 1) + i; cur.I.push(k, k + 1, k + a + 2, k, k + a + 2, k + a + 1); } }
  const EDGES = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  function box(x0, x1, y0, y1, z0, z1, opt = {}) { const o = o0(opt), b = Math.min(o.bev, (x1 - x0) / 3, (y1 - y0) / 3, (z1 - z0) / 3), a0 = [x0 + b, y0 + b, z0 + b], a1 = [x1 - b, y1 - b, z1 - b], d = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]];
    const c = []; for (let i = 0; i < 8; i++) c.push([i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0]);
    quad([x1, a0[1], a1[2]], [0, 0, -d[2]], [0, d[1], 0], o); quad([x0, a0[1], a0[2]], [0, 0, d[2]], [0, d[1], 0], o);
    quad([a0[0], y1, a1[2]], [d[0], 0, 0], [0, 0, -d[2]], o); quad([a0[0], y0, a0[2]], [d[0], 0, 0], [0, 0, d[2]], o);
    quad([a0[0], a0[1], z1], [d[0], 0, 0], [0, d[1], 0], o); quad([a1[0], a0[1], z0], [-d[0], 0, 0], [0, d[1], 0], o);
    if (b > 0) { const lo = [x0, y0, z0], hi = [x1, y1, z1]; for (let ax = 0; ax < 3; ax++) { const u = (ax + 1) % 3, v = (ax + 2) % 3; for (const su of [0, 1]) for (const sv of [0, 1]) { const m = Math.max(1, Math.round(d[ax] / o.ts)), s = cur.P.length / 3, nu = [0, 0, 0], nv = [0, 0, 0]; nu[u] = su ? 1 : -1; nv[v] = sv ? 1 : -1;
      for (let i = 0; i <= m; i++) { const p = [0, 0, 0], q = [0, 0, 0]; p[ax] = q[ax] = a0[ax] + d[ax] * i / m; p[u] = su ? hi[u] : lo[u]; p[v] = sv ? a1[v] : a0[v]; q[u] = su ? a1[u] : a0[u]; q[v] = sv ? hi[v] : lo[v]; vert(p, nu, o); vert(q, nv, o); }
      for (let i = 0; i < m; i++) { const k = s + i * 2; cur.I.push(k, k + 1, k + 3, k, k + 3, k + 2); } } }
      for (let i = 0; i < 8; i++) { const h = [i & 1, i & 2, i & 4], s = cur.P.length / 3; for (let ax = 0; ax < 3; ax++) { const p = [0, 1, 2].map((k) => k === ax ? (h[k] ? hi[k] : lo[k]) : (h[k] ? a1[k] : a0[k])), n = [0, 0, 0]; n[ax] = h[ax] ? 1 : -1; vert(p, n, o); } cur.I.push(s, s + 1, s + 2); } }
    for (const f of [[1, 5, 7, 3], [0, 2, 6, 4], [2, 3, 7, 6], [0, 4, 5, 1], [4, 6, 7, 5], [0, 1, 3, 2]]) { tri(c[f[0]], c[f[2]], c[f[1]], o); tri(c[f[0]], c[f[3]], c[f[2]], o); }
    if (o.cls !== null) for (const [i, j] of EDGES) line(c[i], c[j], o.cls); }
  // smooth surface from a function; wire lines every lu / lv cells
  function grid(fn, nu, nv, opt = {}) { const o = o0({ lu: 2, lv: 2, ps: 1, ...opt }), e = 1e-3, s = cur.P.length / 3, pt = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, p = fn(u, v); let a = sub(fn(Math.min(1, u + e), v), fn(Math.max(0, u - e), v)), b = sub(fn(u, Math.min(1, v + e)), fn(u, Math.max(0, v - e)));
      if (Math.hypot(...a) < 1e-9) a = sub(fn(Math.min(1, u + e), v < .5 ? .02 : .98), fn(Math.max(0, u - e), v < .5 ? .02 : .98)); let n = nz(cross(a, b)); if (o.flip) n = n.map((x) => -x); vert(p, n, o); pt.push(p); }
    const at = (i, j) => pt[j * (nu + 1) + i]; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = s + j * (nu + 1) + i; cur.I.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); }
    const ps = o.ps; for (let j = 0; j < nv; j += ps) for (let i = 0; i < nu; i += ps) { const i1 = Math.min(nu, i + ps), j1 = Math.min(nv, j + ps), q = [at(i, j), at(i1, j), at(i1, j1), at(i, j1)]; if (o.flip) q.reverse(); tri(q[0], q[1], q[2], o); tri(q[0], q[2], q[3], o); }
    if (o.cls !== null) { if (o.lv) for (let j = 0; j <= nv; j += o.lv) for (let i = 0; i < nu; i++) line(at(i, j), at(i + 1, j), o.cls); if (o.lu) for (let i = 0; i <= nu; i += o.lu) for (let j = 0; j < nv; j++) line(at(i, j), at(i, j + 1), o.cls); } }
  // turned shape: profile [[r,y],...] bottom to top
  const lathe = (cx, cy, cz, prof, opt = {}) => { const n = prof.length - 1, sg = opt.seg || 24; grid((u, v) => { const f = v * n, i = Math.min(n - 1, Math.floor(f)), k = f - i, r = prof[i][0] + (prof[i + 1][0] - prof[i][0]) * k, y = prof[i][1] + (prof[i + 1][1] - prof[i][1]) * k, a = -u * Math.PI * 2; return [cx + Math.cos(a) * r, cy + y, cz + Math.sin(a) * r]; }, sg, n * (opt.nv || 1), { lv: opt.nv || 1, ...opt, lu: Math.max(1, Math.round(opt.lu ?? sg / 8)) }); };
  function tube(pts, r, opt = {}) { const sg = opt.seg || 8, n = pts.length - 1; const fr = pts.map((p, i) => { const t = nz(sub(pts[Math.min(n, i + 1)], pts[Math.max(0, i - 1)])), h = Math.abs(t[1]) < .9 ? [0, 1, 0] : [1, 0, 0], a = nz(cross(t, h)); return [a, cross(t, a)]; }), rr = typeof r === 'function' ? r : () => r;
    grid((u, v) => { const f = v * n, i = Math.min(n - 1, Math.floor(f + 1e-9)), k = f - i, a = u * Math.PI * 2, P = pts[i], Q = pts[i + 1], A = fr[i], B = fr[i + 1], R0 = rr(v); return [0, 1, 2].map((c) => { const d0 = A[0][c] * Math.cos(a) + A[1][c] * Math.sin(a), d1 = B[0][c] * Math.cos(a) + B[1][c] * Math.sin(a); return P[c] + (Q[c] - P[c]) * k + (d0 + (d1 - d0) * k) * R0; }); }, sg, n, { cls: null, ...opt, lu: 0, lv: 0 }); if (opt.cls !== null) for (let i = 0; i < n; i++) line(pts[i], pts[i + 1], opt.cls ?? 2); }
  // upholstered block: rounded box with a soft bulge; wire lines on a coarse grid
  function soft(cx, cy, cz, sx, sy, sz, opt = {}) { const r = opt.r ?? 0.05, pf = opt.puff ?? 0.02, H = [sx / 2, sy / 2, sz / 2], n = opt.n || 10, inn = H.map((h) => Math.max(0, h - r));
    for (let f = 0; f < 6; f++) { const ax = f >> 1, s = f & 1 ? 1 : -1, u = (ax + 1) % 3, v = (ax + 2) % 3; grid((a, b) => { const p = [0, 0, 0]; const w = (t) => { const k = t * 2 - 1; return k * (1.3 - .3 * k * k); }; const A = w(s > 0 ? a : 1 - a), B = w(b); p[ax] = s * H[ax]; p[u] = A * H[u]; p[v] = B * H[v];
      const q = p.map((x, i) => Math.max(-inn[i], Math.min(inn[i], x))), d = nz(sub(p, q)), k = q.map((x, i) => x + d[i] * r), g = (i) => Math.max(0, 1 - (p[i] / H[i]) ** 2); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, l = (i + 2) % 3; k[i] += d[i] * pf * (H[i] < Math.max(H[j], H[l]) ? 1 : .35) * Math.sqrt(g(j) * g(l)); }
      if (opt.pinch) { const c = Math.abs(p[(opt.pa ?? 0) === 0 ? 1 : 0] / H[(opt.pa ?? 0) === 0 ? 1 : 0]) * Math.abs(p[2] / H[2]); const t = opt.pa ?? 0; k[t] *= 1 - opt.pinch * Math.pow(c, 1.5); }
      return [cx + k[0], cy + k[1], cz + k[2]]; }, n, n, { mat: MAT.fabric, cls: 2, lu: Math.round(n / 2), lv: Math.round(n / 2), ps: 2, off: [0, 0, 0], ...opt }); } }
  // two-triangle leaf: base, side, tip, side
  function leaf(b, d, w, up, o) { const s = nz(cross(d, up)), m = [b[0] + d[0] * .45, b[1] + d[1] * .45, b[2] + d[2] * .45], n = nz(cross(s, d)), dr = .12 * w, i = cur.P.length / 3, V = [b, [m[0] + s[0] * w, m[1] + s[1] * w - dr, m[2] + s[2] * w], [b[0] + d[0], b[1] + d[1], b[2] + d[2]], [m[0] - s[0] * w, m[1] - s[1] * w - dr, m[2] - s[2] * w]]; for (const p of V) vert(p, n, o); cur.I.push(i, i + 1, i + 2, i, i + 2, i + 3); tri(V[0], V[1], V[2], o); tri(V[0], V[2], V[3], o); }
  const pane = (p, u, v) => { glass.push([tf(p), tn(u), tn(v)]); };
  return { parts, tris, glass, box, quad, grid, lathe, tube, soft, leaf, line, pane, rot, within, o0, use: (k) => { cur = parts[k]; }, R, nz, cross };
}
