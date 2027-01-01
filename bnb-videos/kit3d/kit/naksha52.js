// Y52 kit · How to read a house floor plan (naksha). A big SAMPLE PLAN sheet lies on the 30×40 BNB tile; its drawn lines lift into walls.
// Self-contained (nothing shared is edited; kit/furniture.js is imported read-only). One data source (PLAN52) drives both the printed sheet
// (canvas texture: double-line walls with hatch, door arcs, window lines, sliding door, columns, codes, stair + UP arrow, fittings, dashed loft,
// section mark A–A, level mark, dimension lines with blurred values, title block, printed north arrow, scale bar) and the 3D model lifted from it:
// wall segments (outer thicker than inner), sills/lintels, glass panes, vents, door leaves on hinges with 3D swing arcs, a sliding panel + arrow,
// columns, a stepped stair with an orange UP arrow and a landing, bath and kitchen fittings, a dashed loft outline that lifts into a slab, a
// section plane that lowers the front half (cut-away), an entrance step + level marker, 3D dimension bars with ticks (no digits), a chain that
// merges into the overall bar, room-size bars (inside vs centre line), a setback line + footprint glow, furniture drop-ins, a wardrobe that finds
// no wall until a window shifts, two colliding door arcs (one flips), tick sprites over rooms, pen rings, code tags (D1 · W1 · V1) that fly to a
// door-and-window list board, a standing 3D north arrow, a mini plot model, a phone card with a ruler, and 3D boards (canvas face on a thin slab).
// No sizes, scales, thicknesses or numbers are drawn anywhere (dimension values are blurred bars; room sizes are "W × L").
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height. W = (x − 15, z, 20 − y). Sheet top face at z = SZ.
// Flicker rules: no coplanar faces (inner walls end 0.02 inside the wall they meet, top faces one colour), decals ≥ 0.04 proud + polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', SKY = '#9CC4F0', PAPER = '#F4F1EA', LINE = '#1B2A41';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const PW = 30, PD = 40, H = 5.2, TO = 0.8, TI = 0.45, SZ = 0.2;

// ---- the generic sample plan (feet). Walls on centre lines; openings by range along the wall.
export const PLAN52 = {
  plot: [PW, PD], foot: [3, 8, 27, 34],
  rooms: [{ n: 'LIVING', r: [3, 8, 16, 19] }, { n: 'STAIR', r: [16, 8, 21, 15] }, { n: 'LOBBY', r: [16, 15, 21, 19] }, { n: 'BED 2', r: [21, 8, 27, 19] },
    { n: 'KITCHEN', r: [3, 19, 11, 27] }, { n: 'DINING', r: [11, 19, 21, 27] }, { n: 'BATH', r: [21, 19, 27, 27] }, { n: 'BED 1', r: [3, 27, 15, 34] }, { n: 'BED 3', r: [15, 27, 27, 34] }],
  walls: { F: [[3, 8], [27, 8], 'o'], R: [[27, 8], [27, 34], 'o'], B: [[3, 34], [27, 34], 'o'], L: [[3, 8], [3, 34], 'o'],
    i1: [[16, 8], [16, 19], 'i'], i2: [[21, 8], [21, 27], 'i'], i4: [[3, 19], [27, 19], 'i'], i5: [[11, 19], [11, 27], 'i'], i6: [[3, 27], [27, 27], 'i'], i7: [[15, 27], [15, 34], 'i'] },
  open: [
    { w: 'F', r: [5, 8], k: 'door', code: 'D1', hinge: [5, 8], c: [1, 0], s: 1 }, { w: 'F', r: [10, 14], k: 'win', code: 'W1' }, { w: 'F', r: [22, 25], k: 'win', code: 'W2' },
    { w: 'R', r: [22, 24], k: 'vent', code: 'V1' }, { w: 'R', r: [29, 32.5], k: 'win', code: 'W4' },
    { w: 'B', r: [5, 9], k: 'win', code: 'W5' }, { w: 'B', r: [19, 23], k: 'win', code: 'W6' },
    { w: 'L', r: [21, 25], k: 'win', code: 'W7' }, { w: 'L', r: [29.5, 32], k: 'win', code: 'W8' },
    { w: 'i1', r: [15.6, 18.4], k: 'open' }, { w: 'i4', r: [12, 15], k: 'open' },
    { w: 'i2', r: [16.4, 18.8], k: 'door', code: 'D2', hinge: [21, 16.4], c: [0, 1], s: 1 },
    { w: 'i2', r: [20, 22.2], k: 'door', code: 'D3', hinge: [21, 20], c: [0, 1], s: -1 },
    { w: 'i4', r: [18, 20.4], k: 'door', code: 'D4', hinge: [20.4, 19], c: [-1, 0], s: 1 },
    { w: 'i5', r: [21, 25], k: 'slide', code: 'SD1' },
    { w: 'i6', r: [12.4, 14.8], k: 'door', code: 'D5', hinge: [14.8, 27], c: [-1, 0], s: -1 },
    { w: 'i6', r: [16, 18.4], k: 'door', code: 'D6', hinge: [16, 27], c: [1, 0], s: 1 }],
  w3: { y0: 9, y1: 12.6, y0b: 13.8, y1b: 17.4 },   // bed 2's right-wall window (a unit proud of the wall; can shift along it)
  cols: [[3, 8], [16, 8], [21, 8], [27, 8], [3, 19], [27, 19], [3, 27], [27, 27], [3, 34], [15, 34], [27, 34]],
  stair: [16.4, 8.6, 20.6, 14.6], loft: [3.5, 19.5, 6.4, 26.5], section: 23.2,
  chain: [[3, 11], [11, 21], [21, 27]] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }
const rrect = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect(X, Y, w, h, r); };
const txt = (x, s, X, Y, size, color, font = 'Cormorant', weight = 700, align = 'left', ls = 0) => { x.font = `${weight} ${size}px "${font}", Georgia, serif`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; if (ls) x.letterSpacing = ls + 'px'; x.fillText(s, X, Y); x.letterSpacing = '0px'; };

export function buildNaksha52() {
  const root = new THREE.Group(); const W = (x, y, z = 0) => new THREE.Vector3(x - PW / 2, z, PD / 2 - y);
  const model = new THREE.Group(); root.add(model);   // the sheet + everything lifted from it (turns as one in chapter 1)
  const add = (o, parent = model) => (parent.add(o), o); const resets = [], faces = [];
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.4) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function box(x0, y0, x1, y1, z0, z1, m, parent = model) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const lerpC = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(u));
  const P = PLAN52;

  // ---- plot: sand slab + kerb (the tile's plot, stays put when the sheet turns)
  { const sand = std('#E2C497', { roughness: 0.92 }), side = std('#C9A577', { roughness: 0.95 });
    const s = new THREE.Mesh(new THREE.BoxGeometry(PW, 1.2, PD), [side, side, sand, side, side, side]); s.position.copy(W(15, 20, -0.6)); s.receiveShadow = s.castShadow = true; root.add(s);
    const kerbM = std('#E6DFD2', { roughness: 0.8 }); [[15, 0.2, PW, 0.4], [15, PD - 0.2, PW, 0.4], [0.2, 20, 0.4, PD - 0.8], [PW - 0.2, 20, 0.4, PD - 0.8]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), kerbM); m.position.copy(W(x, y, 0.08)); m.receiveShadow = true; root.add(m); }); }

  // ---- wall segments from the plan (openings cut out; vertical walls also split at the section line)
  const isV = (k) => P.walls[k][0][0] === P.walls[k][1][0];
  const onWall = (pt, self) => { for (const [k, [a, b, t]] of Object.entries(P.walls)) { if (k === self) continue; if (isV(k) ? Math.abs(pt[0] - a[0]) < 0.01 && pt[1] >= a[1] - 0.01 && pt[1] <= b[1] + 0.01 : Math.abs(pt[1] - a[1]) < 0.01 && pt[0] >= a[0] - 0.01 && pt[0] <= b[0] + 0.01) return t; } return null; };
  const SEG = [];   // {k, t, v, c (fixed coord), s0, s1, kind:'wall'|'sill'|'lintel'}
  Object.entries(P.walls).forEach(([k, [a, b, t]]) => { const v = isV(k), c = v ? a[0] : a[1]; let s0 = v ? a[1] : a[0], s1 = v ? b[1] : b[0];
    const trim = (pt) => { const o = onWall(pt, k); return o ? (o === 'o' ? TO : TI) / 2 - 0.02 : 0; };
    if (t === 'o') { if (v) { s0 += TO / 2 - 0.02; s1 -= TO / 2 - 0.02; } else { s0 -= TO / 2; s1 += TO / 2; } } else { s0 += trim(a); s1 -= trim(b); }
    const ops = P.open.filter((o) => o.w === k).sort((p, q) => p.r[0] - q.r[0]); let cur = s0; const cuts = v ? [P.section] : [];
    const push = (x0, x1, kind) => { if (x1 - x0 < 0.02) return; if (kind === 'wall') { const sp = cuts.filter((q) => q > x0 + 0.05 && q < x1 - 0.05); let c0 = x0; [...sp, x1].forEach((q) => { SEG.push({ k, t, v, c, s0: c0, s1: q, kind }); c0 = q; }); } else SEG.push({ k, t, v, c, s0: x0, s1: x1, kind }); };
    ops.forEach((o) => { push(cur, o.r[0], 'wall'); if (o.k === 'win') { push(o.r[0], o.r[1], 'sill'); push(o.r[0], o.r[1], 'lintel'); } else if (o.k === 'vent') { push(o.r[0], o.r[1], 'ventsill'); push(o.r[0], o.r[1], 'lintel'); } else if (o.k !== 'open') push(o.r[0], o.r[1], 'dlintel'); cur = o.r[1]; });
    push(cur, s1, 'wall'); });
  const wallSide = std('#F1E6D4', { roughness: 0.85 }), wallTop = std('#2A3447', { roughness: 0.6 });
  const hiMats = {};
  const walls = SEG.map((sg) => { const T = sg.t === 'o' ? TO : TI; const L = sg.s1 - sg.s0; const z0 = { wall: 0, sill: 0, ventsill: 0, lintel: 4.4, dlintel: 4.7 }[sg.kind], z1 = { wall: H, sill: 1.8, ventsill: 3.3, lintel: H, dlintel: H }[sg.kind];
    const mats = [wallSide, wallSide, wallTop, wallSide, wallSide, wallSide];
    const geo = sg.v ? new THREE.BoxGeometry(T, 1, L) : new THREE.BoxGeometry(L, 1, T); const me = new THREE.Mesh(geo, mats); me.castShadow = me.receiveShadow = true; add(me);
    const mid = (sg.s0 + sg.s1) / 2, cx = sg.v ? sg.c : mid, cy = sg.v ? mid : sg.c;
    const o = { me, sg, cx, cy, z0, z1, front: cy < P.section, set(p, cut = 1) { p = clamp(p); const e = ease(p) * cut; const a = z0 * e, b = z1 * e; me.visible = p > 0.01 && b - a > 0.005; me.scale.y = Math.max(0.001, b - a); me.position.copy(W(cx, cy, SZ - 0.02 + (a + b) / 2)); },
      hi(col) { if (!col) { me.material = mats; return; } const m = hiMats[col] || (hiMats[col] = [wallSide, wallSide, std(col, { emissive: new THREE.Color(col), emissiveIntensity: 0.5 }), std(col, { emissive: new THREE.Color(col), emissiveIntensity: 0.35 }), std(col, { emissive: new THREE.Color(col), emissiveIntensity: 0.35 }), std(col, { emissive: new THREE.Color(col), emissiveIntensity: 0.35 })]);
        me.material = [m[3], m[4], m[2], m[3], m[4], m[5]]; } };
    return o; });
  const wallsApi = { list: walls, set(pOuter, pInner = pOuter, cut = 0) { walls.forEach((w) => { w.set(w.sg.t === 'o' ? pOuter : pInner, w.front ? 1 - 0.78 * clamp(cut) : 1); w.hi(null); }); },
    hi(key, col, from, to) { walls.forEach((w) => { if (w.sg.k === key && w.sg.kind === 'wall' && (from == null || (w.sg.s0 >= from - 0.01 && w.sg.s1 <= to + 0.01))) w.hi(col); }); } };
  resets.push(() => wallsApi.set(0, 0));

  // ---- glass panes (windows + vent) that rise from the thin lines; bed 2's right-wall window is a proud unit that can shift
  const glassM = std(SKY, { roughness: 0.2, emissive: new THREE.Color(SKY), emissiveIntensity: 0.25, transparent: true, opacity: 0.85 }), frameM = std('#2A3B52', { roughness: 0.45 });
  const panes = P.open.filter((o) => o.k === 'win' || o.k === 'vent').map((o) => { const w = P.walls[o.w], v = isV(o.w), c = v ? w[0][0] : w[0][1]; const g = add(new THREE.Group());
    const z0 = o.k === 'vent' ? 3.3 : 1.8, L = o.r[1] - o.r[0], mid = (o.r[0] + o.r[1]) / 2; const gl = new THREE.Mesh(v ? new THREE.BoxGeometry(0.12, 4.4 - z0, L) : new THREE.BoxGeometry(L, 4.4 - z0, 0.12), glassM); gl.position.y = (4.4 - z0) / 2; g.add(gl);
    const mul = new THREE.Mesh(v ? new THREE.BoxGeometry(0.18, 4.4 - z0, 0.12) : new THREE.BoxGeometry(0.12, 4.4 - z0, 0.18), frameM); mul.position.y = (4.4 - z0) / 2; g.add(mul);
    const base = W(v ? c : mid, v ? mid : c, SZ + z0); g.position.copy(base); return { g, o, set(p, kf = 1) { p = clamp(p); const f = ease(kf); g.visible = p > 0.01 && f > 0.01; g.position.y = SZ + z0 * f; g.scale.set(1, Math.max(0.001, ease(p) * f), 1); } }; });
  const w3 = (() => { const g = add(new THREE.Group()); const L = P.w3.y1 - P.w3.y0; const gl = new THREE.Mesh(new THREE.BoxGeometry(TO + 0.1, 2.6, L), glassM); gl.position.y = 3.1; g.add(gl);
    [1.75, 4.45].forEach((y) => { const f = new THREE.Mesh(new THREE.BoxGeometry(TO + 0.16, 0.16, L + 0.2), frameM); f.position.y = y; g.add(f); });
    const mat = std(SKY, { roughness: 0.2, emissive: new THREE.Color(SKY), emissiveIntensity: 0.3 }); gl.material = mat;
    const o = { g, set(p, shift = 0, col) { p = clamp(p); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); const u = ease(shift); const y = (P.w3.y0 + P.w3.y1) / 2 + u * ((P.w3.y0b + P.w3.y1b) / 2 - (P.w3.y0 + P.w3.y1) / 2);
      g.position.copy(W(27, y, SZ)); const c = new THREE.Color(col || SKY); mat.color.copy(c); mat.emissive.copy(c); } }; return o; })();
  const windows = { panes, w3, set(p, kf = 1) { panes.forEach((q) => q.set(p, kf)); w3.set(p > 0.01 ? kf : 0); } };
  resets.push(() => windows.set(0));

  // ---- an arc made of short torus pieces lying on the sheet (traceable: show(p)); rev = trace from the far end
  function arcPieces(r, start, sweep, n, m, tube = 0.1, rev = false) { const g = add(new THREE.Group()); g.rotation.x = -Math.PI / 2; const pcs = [];
    for (let k = 0; k < n; k++) { const me = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 4, sweep / n + 0.01), m); me.rotation.z = start + k * sweep / n; me.renderOrder = 3; g.add(me); pcs.push(me); }
    return { g, show(p) { pcs.forEach((q, k) => (q.visible = (rev ? (n - 1 - k) : k) + 0.5 <= clamp(p) * n)); } }; }
  // ---- doors: leaf on a hinge + a 3D swing arc on the sheet (traces as it opens). s = swing side (+1 ccw from the closed direction)
  const leafM = std('#8A5A3C', { roughness: 0.55 });
  const doors = P.open.filter((o) => o.k === 'door').map((o) => { const len = o.r[1] - o.r[0]; const pv = add(new THREE.Group()); pv.position.copy(W(o.hinge[0], o.hinge[1], SZ));
    const leaf = new THREE.Mesh(new RoundedBoxGeometry(len - 0.1, 4.5, 0.14, 2, 0.04), leafM); leaf.position.set(len / 2, 2.25, 0); leaf.castShadow = true; pv.add(leaf);
    const ac = Math.atan2(o.c[1], o.c[0]);
    const mkArc = (s, col) => { const m = new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.6, roughness: 0.5, transparent: true, opacity: 0, depthWrite: false });
      const A = arcPieces(len - 0.08, s > 0 ? ac : ac - Math.PI / 2, Math.PI / 2, 14, m, 0.17, s < 0); A.g.position.copy(W(o.hinge[0], o.hinge[1], SZ + 0.14));
      return { me: A.g, m, set(a, p = 1, c) { A.g.visible = a > 0.01; m.opacity = 0.95 * clamp(a); if (c) { m.color.set(c); m.emissive.set(c); } A.show(p); } }; };
    const arc = mkArc(o.s, ORANGE), arc2 = mkArc(-o.s, TEAL);
    const d = { o, pv, arc, arc2, hinge: o.hinge, len, set(p, open = 0, flip = 0) { p = clamp(p); pv.visible = p > 0.01; pv.scale.set(1, Math.max(0.001, ease(p)), 1); const sg = o.s * (1 - 2 * clamp(flip)); pv.rotation.y = ac + sg * clamp(open) * Math.PI / 2; } };
    return d; });
  const doorApi = { list: doors, byCode: (c) => doors.find((d) => d.o.code === c), set(p, open = 0) { doors.forEach((d) => { d.set(p, open); d.arc.set(0); d.arc2.set(0); }); } };
  resets.push(() => doorApi.set(0));

  // ---- sliding door (two overlapping panels, one glides) + arrow
  const slide = (() => { const o = P.open.find((q) => q.k === 'slide'); const g = add(new THREE.Group()); const L = o.r[1] - o.r[0], c = P.walls[o.w][0][0];
    const pm = std('#8A5A3C', { roughness: 0.5 }), pg = std('#CFE3F2', { roughness: 0.2, transparent: true, opacity: 0.7 });
    const panels = [-0.12, 0.12].map((dx, i) => { const p = new THREE.Group(); const fr = new THREE.Mesh(new THREE.BoxGeometry(0.1, 4.5, L / 2 + 0.3), pm); fr.position.y = 2.25; p.add(fr); const gl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.4, L / 2 - 0.4), pg); gl.position.y = 2.5; p.add(gl); g.add(p); p.userData = { dx, i }; return p; });
    const arrM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5 }); const arr = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 10), arrM); sh.rotation.x = Math.PI / 2; arr.add(sh);
    const hd = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 14), arrM); hd.rotation.x = -Math.PI / 2; hd.position.z = -1.45; arr.add(hd); g.add(arr);
    const s = { g, set(p, u = 0, arrow = 0) { p = clamp(p); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(c, 0, SZ)); const y0 = o.r[0] + L / 4, y1 = o.r[1] - L / 4;
      panels.forEach((pp) => { const yy = pp.userData.i ? y1 - (y1 - y0) * 0.85 * ease(u) : y0; pp.position.set(pp.userData.dx, 0, -yy); }); arr.visible = arrow > 0.01; arr.scale.setScalar(Math.max(0.001, ease(arrow))); arr.position.set(-0.9, 5.6, -(o.r[0] + o.r[1]) / 2); } };
    return s; })();
  resets.push(() => slide.set(0));

  // ---- columns (solid squares → blocks)
  const colM = std('#DCCFBA', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const colMeshes = P.cols.map(([x, y]) => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(0.98, 1, 0.98), colM)); m.castShadow = true; m.userData = { x, y }; return m; });
  const columns = { set(p, glow = 0) { p = clamp(p); colMeshes.forEach((m) => { m.visible = p > 0.01; const h = Math.max(0.001, (H + 0.1) * ease(p)); m.scale.y = h; m.position.copy(W(m.userData.x, m.userData.y, SZ - 0.02 + h / 2)); }); colM.emissiveIntensity = 0.55 * clamp(glow); } };
  resets.push(() => columns.set(0));

  // ---- stair: stepped block (climbing toward the front), landing at the top, orange UP arrow over the flight
  const [sx0, sy0, sx1, sy1] = P.stair; const stM = std('#CFC8BC', { roughness: 0.7 }), landM = std('#CFC8BC', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const stG = add(new THREE.Group()); const NST = 8, fl = (sy1 - sy0 - 1.6) / NST;
  for (let k = 0; k < NST; k++) { const h = 0.5 * (k + 1); const m = box(sx0, sy0 + k * fl, sx1, sy0 + (k + 1) * fl, 0, h, stM, stG); m.castShadow = m.receiveShadow = true; }   // climbs toward the back
  const land = box(sx0, sy1 - 1.6, sx1, sy1, 0, 0.5 * NST + 0.04, landM, stG); land.castShadow = true;
  const upM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.55 }); const upG = add(new THREE.Group());
  const upSh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 10), upM), upHd = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.1, 14), upM); upG.add(upSh, upHd);
  const UA = W((sx0 + sx1) / 2, sy0 + 0.4, SZ + 1.4), UB = W((sx0 + sx1) / 2, sy1 - 1.2, SZ + 0.5 * NST + 0.9), UD = UB.clone().sub(UA), UQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), UD.clone().normalize());
  upSh.quaternion.copy(UQ); upHd.quaternion.copy(UQ);
  const stair = { set(p, up = 0, landGlow = 0) { p = clamp(p); stG.visible = p > 0.01; stG.scale.set(1, Math.max(0.001, backOut(p)), 1); stG.position.y = SZ - 0.02; landM.emissiveIntensity = 0.6 * clamp(landGlow);
      const e = ease(up); upG.visible = up > 0.01; const L = Math.max(0.001, (UD.length() - 1.1) * e); const dir = UD.clone().normalize();
      upSh.scale.y = L; upSh.position.copy(UA).add(dir.clone().multiplyScalar(L / 2)); upHd.position.copy(UA).add(dir.clone().multiplyScalar(L + 0.55)); } };
  resets.push(() => stair.set(0));

  // ---- fittings: bath (toilet, basin, shower tray) + kitchen platform (with sink)
  const mkF = (f) => { const o = makeFurniture(f); o.position.copy(W(f.x, f.y, SZ - 0.02)); o.rotation.y = (f.rot || 0) * Math.PI / 180; o.traverse((q) => { if (q.isMesh) q.castShadow = true; }); add(o); return o; };
  const bathF = [mkF({ type: 'wc', x: 25.9, y: 25.4, rot: 90 }), mkF({ type: 'basin', x: 22.2, y: 26.1 })];
  const trayM = std('#E8EEF2', { roughness: 0.3 }); const tray = box(24.4, 19.6, 26.5, 22.1, SZ - 0.02, SZ + 0.3, trayM); tray.castShadow = true; bathF.push(tray);
  const kitF = [mkF({ type: 'counter', x: 4.45, y: 23, w: 6.8, d: 2.0, rot: 90 })];
  const pop = (o, p, base = SZ - 0.02) => { o.visible = p > 0.01; o.scale.setScalar(Math.max(0.001, backOut(p))); };
  const fittings = { set(bath = 0, kit = 0) { bathF.forEach((o, i) => pop(o, clamp(bath * 1.5 - i * 0.25))); kitF.forEach((o) => pop(o, clamp(kit))); } };
  resets.push(() => fittings.set(0, 0));

  // ---- dashed path of small boxes (visible at 1080p): set(p, a, color)
  function dashLoop(pts, z, color = ORANGE, { dash = 0.9, gap = 0.55, w = 0.22, h = 0.1, closed = true, parent = model } = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.5, transparent: true, opacity: 1 });
    const g = add(new THREE.Group(), parent); const segs = []; const Q = closed ? [...pts, pts[0]] : pts;
    for (let i = 0; i < Q.length - 1; i++) { const [ax, ay, az = z] = Q[i], [bx, by, bz = z] = Q[i + 1]; const L = Math.hypot(bx - ax, by - ay, bz - az); const n = Math.max(1, Math.floor(L / (dash + gap)));
      for (let k = 0; k < n; k++) { const u0 = (k * (dash + gap) + gap / 2) / L, u1 = Math.min(1, u0 + dash / L); const a = W(ax + (bx - ax) * u0, ay + (by - ay) * u0, az + (bz - az) * u0), b = W(ax + (bx - ax) * u1, ay + (by - ay) * u1, az + (bz - az) * u1);
        const d = b.clone().sub(a), me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d.length()), m); me.position.copy(a).add(b).multiplyScalar(0.5); me.lookAt(me.position.clone().add(d)); g.add(me); segs.push(me); } }
    const o = { g, m, set(p, a = 1, col) { p = clamp(p); g.visible = p > 0.01 && a > 0.01; m.opacity = clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } segs.forEach((s, i) => (s.visible = (i + 0.5) / segs.length <= p)); } };
    resets.push(() => o.set(0)); return o; }
  const rectPts = ([x0, y0, x1, y1]) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  function zone(r, z0, z1, color, op = 0.5) { const m = glowM(color, op); const me = box(r[0], r[1], r[2], r[3], z0, z1, m); me.renderOrder = 2;
    const o = { me, m, r, set(p, a = 1, col) { p = clamp(p); me.visible = p > 0.01 && a > 0.01; me.scale.set(1, Math.max(0.001, ease(p)), 1); me.position.y = z0 + (z1 - z0) * me.scale.y / 2; m.opacity = op * clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } } };
    resets.push(() => o.set(0)); return o; }

  // ---- dashed loft outline on the sheet → lifts into a translucent slab above the kitchen platform
  const loftLine = dashLoop(rectPts(P.loft), SZ + 0.08, ORANGE, { w: 0.2, h: 0.1, dash: 0.7, gap: 0.45 });
  const loftSlabM = std('#EEF3FA', { transparent: true, opacity: 0.55, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12 });
  const loftSlab = box(P.loft[0], P.loft[1], P.loft[2], P.loft[3], 0, 0.35, loftSlabM); loftSlab.castShadow = true;
  const loft = { set(p, lift = 0) { p = clamp(p); const z = SZ + 0.05 + 6.2 * ease(lift); loftLine.set(p, 1); loftLine.g.position.y = z - SZ - 0.08 + 0.0; loftSlab.visible = lift > 0.05; loftSlabM.opacity = 0.6 * clamp(lift * 1.6 - 0.3); loftSlab.position.y = z + 0.2; } };
  resets.push(() => loft.set(0));

  // ---- section mark A–A: end arrows + letters (3D), and a vertical cut plane
  const SY = P.section; const secM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5 });
  const secG = add(new THREE.Group()); [1.2, 28.8].forEach((x) => { const disc = box(x - 0.7, SY - 0.7, x + 0.7, SY + 0.7, SZ, SZ + 0.12, secM, secG); const hd = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.2, 3), secM); hd.rotation.x = -Math.PI / 2; hd.position.copy(W(x, SY + 1.3, SZ + 0.1)); hd.scale.set(1, 1, 0.3); secG.add(hd); disc.castShadow = false; });
  const secLine = dashLoop([[2.0, SY], [28.0, SY]], SZ + 0.08, ORANGE, { closed: false, w: 0.18, h: 0.1, dash: 1.1, gap: 0.5 });
  const planeM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const plane = add(new THREE.Mesh(new THREE.PlaneGeometry(27, 8), planeM)); plane.position.copy(W(15, SY, SZ + 4)); plane.renderOrder = 4;
  const section = { set(p, cut = 0) { p = clamp(p); secG.visible = p > 0.01; secG.scale.set(1, Math.max(0.001, p), 1); secLine.set(p, 1); planeM.opacity = 0.28 * clamp(cut) * (1 - 0.6 * clamp(cut * 2 - 1)); plane.visible = cut > 0.01; plane.scale.set(1, Math.max(0.001, ease(Math.min(1, cut * 2))), 1); } };
  resets.push(() => section.set(0));

  // ---- entrance step + level marker (a small orange triangle on a post)
  const stepM = std('#D9CDB9', { roughness: 0.8 }); const step = box(4.3, 6.2, 8.7, 7.6, SZ - 0.02, SZ + 0.45, stepM); step.castShadow = true;
  const lvM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5 }); const lv = add(new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 3), lvM)); lv.rotation.z = Math.PI;
  const level = { set(p, mark = 0) { p = clamp(p); step.visible = p > 0.01; step.scale.set(1, Math.max(0.001, ease(p)), 1); step.position.y = SZ - 0.02 + 0.47 * step.scale.y / 2; lv.visible = mark > 0.01; lv.scale.setScalar(Math.max(0.001, backOut(mark))); lv.position.copy(W(6.5, 6.9, SZ + 1.5)); } };
  resets.push(() => level.set(0));

  // ---- 3D dimension bars (ticks at both ends, a blank value pill in the middle; never a digit)
  function valueSprite(col = '#EEF3FA') { const T = canvasTex(256, 96); const x = T.x; x.fillStyle = '#F4F1EA'; rrect(x, 8, 8, 240, 80, 40); x.fill(); x.strokeStyle = '#1B2A41'; x.lineWidth = 5; x.stroke(); x.filter = 'blur(6px)'; x.fillStyle = 'rgba(27,42,65,0.7)'; [[46, 80], [136, 76]].forEach(([X, w]) => { rrect(x, X, 38, w, 20, 10); x.fill(); }); x.filter = 'none';
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, transparent: true, depthTest: false, toneMapped: false, fog: false, depthWrite: false })); s.scale.set(2.4, 0.9, 1); s.renderOrder = 6; return s; }
  function dimBar(a, b, col = '#EEF3FA', withVal = true) { const m = std(col, { roughness: 0.5, emissive: new THREE.Color(col), emissiveIntensity: 0.35 }); const g = add(new THREE.Group());
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), m); g.add(bar); const tks = [0, 1].map(() => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), m); g.add(t); return t; }); const val = withVal ? valueSprite() : null; if (val) g.add(val);
    const o = { g, m, a, b, set(p, col2, aa = 1) { p = clamp(p); g.visible = p > 0.01 && aa > 0.01; const A = W(...o.a), B = W(...o.b), d = B.clone().sub(A); const e = ease(p), L = Math.max(0.001, d.length() * e);
        bar.scale.z = L; bar.position.copy(A).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); tks[0].position.copy(A); tks[1].position.copy(A).add(d.clone().multiplyScalar(e)); if (val) { val.visible = e > 0.9; val.position.copy(A).add(d.clone().multiplyScalar(0.5)); val.position.y += 0.75; val.material.opacity = aa; }
        const c = col2 || col; m.color.set(c); m.emissive.set(c); m.opacity = aa; m.transparent = aa < 0.99; } };
    resets.push(() => o.set(0)); return o; }
  const DZ = SZ + 0.35;
  const dims = { back: dimBar([3, 37.6, DZ], [27, 37.6, DZ]), left: dimBar([1.4, 8, DZ], [1.4, 34, DZ]), chain: P.chain.map(([a, b]) => dimBar([a, 35.7, DZ], [b, 35.7, DZ])) };
  // chain merge: the short bars slide down onto the overall line; bad = the last one sticks out past the end (red)
  dims.setChain = (p, merge = 0, bad = 0, col) => { const u = ease(merge); dims.chain.forEach((d, i) => { const [a0, b0] = P.chain[i]; const y = 35.7 + (37.6 - 35.7) * u; const over = i === 2 ? 1.8 * ease(bad) : 0;
    d.a = [a0, y, DZ + 0.02 * i]; d.b = [b0 + over, y, DZ + 0.02 * i]; d.set(p, i === 2 && bad > 0.3 ? RED : col || (merge > 0.9 ? TEAL : undefined)); }); };
  // room size (bed 1): inside the walls (teal) vs to the wall centres (orange), raised above the room
  const [b1x0, b1y0, b1x1, b1y1] = P.rooms[7].r; const rz = SZ + 3.0, ry = 31.2;
  const roomDims = { inside: dimBar([b1x0 + TO / 2, ry, rz], [b1x1 - TI / 2, ry, rz], TEAL, false), centre: dimBar([b1x0, ry - 1.6, rz], [b1x1, ry - 1.6, rz], ORANGE, false) };

  // ---- setback line (illustrative, never sized) + footprint glow
  const setbackLine = dashLoop(rectPts([1.6, 5.4, 28.4, 36.9]), SZ + 0.12, ORANGE, { w: 0.24, h: 0.14 });
  const foot = zone(P.foot, SZ + 0.04, SZ + 0.14, TEAL, 0.45);

  // ---- furniture drop-ins (bed 1, bed 2, dining table) + the wardrobe that needs a wall (red → teal)
  const furn = [mkF({ type: 'bed', x: 8.6, y: 30.3, w: 5, d: 6 }), mkF({ type: 'bed', x: 23.6, y: 15.6, w: 4.4, d: 5.8 }), mkF({ type: 'dining', x: 15.8, y: 23.2, w: 3.6, d: 2.6 })];
  const wardM = glowM(RED, 0.8, 0.35); const ward = add(new THREE.Mesh(new RoundedBoxGeometry(1.5, 4.4, 3.8, 2, 0.08), wardM)); ward.castShadow = true;
  const furniture = { list: furn, set(p, wardP = 0, fix = 0, hover = 1) { furn.forEach((o, i) => { const k = clamp(p * 1.6 - i * 0.3); pop(o, k); o.position.y = SZ - 0.02 + (1 - ease(k)) * 4; });
      ward.visible = wardP > 0.01; const c = lerpC(RED, TEAL, fix); wardM.color.copy(c); wardM.emissive.copy(c); ward.scale.setScalar(Math.max(0.001, backOut(wardP)));
      const y0 = 15.6, y1 = 10.7; const y = y0 + (y1 - y0) * ease(fix); ward.position.copy(W(25.75 - 1.8 * (1 - ease(fix)) * hover, y, SZ + 2.2 + 3.2 * (1 - ease(fix)) * hover)); } };
  resets.push(() => furniture.set(0));

  // ---- walk-through path (entrance → living → kitchen → dining → bed 1)
  const walk = dashLoop([[6.5, 4.5], [6.5, 12], [9.5, 17.5], [13.5, 20.5], [8.5, 22], [12.5, 24.5], [16, 21], [13.6, 26.2], [13.6, 28.5], [10.5, 31.5]], SZ + 0.2, TEAL, { closed: false, w: 0.32, h: 0.16, dash: 0.6, gap: 0.45 });

  // ---- sprites: code tags (fly to the list board), teal ticks over rooms, UP label, A letters
  function spriteTag(s, bg, fg = '#FFFFFF', w = 2.6, size = 64) { const T = canvasTex(256, 128); const x = T.x; x.fillStyle = bg; rrect(x, 6, 10, 244, 108, 54); x.fill(); txt(x, s, 128, 66, size, fg, 'Inter', 800, 'center');
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, transparent: true, depthTest: false, toneMapped: false, fog: false, depthWrite: false })); sp.scale.set(w, w / 2, 1); sp.renderOrder = 7; add(sp); sp.visible = false; return sp; }
  const codeTags = ['D1', 'W1', 'V1'].map((c) => spriteTag(c, ORANGE));
  const codeFrom = { D1: [6.5, 7.2, 6.4], W1: [12, 7.6, 6.4], V1: [27.4, 23, 6.6] };
  const tickSprites = [[9, 30.5], [24, 13.5], [21, 30.5], [24, 23]].map(() => { const T = canvasTex(128, 128); const x = T.x; x.fillStyle = TEAL; x.beginPath(); x.arc(64, 64, 58, 0, 7); x.fill(); x.strokeStyle = '#FFFFFF'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(36, 66); x.lineTo(56, 86); x.lineTo(94, 44); x.stroke();
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, transparent: true, depthTest: false, toneMapped: false, fog: false, depthWrite: false })); sp.scale.set(2.2, 2.2, 1); sp.renderOrder = 7; add(sp); sp.visible = false; return sp; });
  const TICKP = [[9, 30.5], [24, 13.5], [21, 30.5], [24, 23]];
  const ticks = { set(ps) { tickSprites.forEach((s, i) => { const p = clamp(ps[i] || 0); s.visible = p > 0.01; const k = backOut(p); s.scale.set(2.2 * k, 2.2 * k, 1); s.position.copy(W(TICKP[i][0], TICKP[i][1], 7.4)); }); } };
  resets.push(() => ticks.set([]));
  const upLabel = spriteTag('UP', ORANGE, '#FFFFFF', 2.4, 70); const aLabels = [spriteTag('A', ORANGE, '#FFFFFF', 1.8, 80), spriteTag('A', ORANGE, '#FFFFFF', 1.8, 80)];
  const labels = { up(a) { upLabel.visible = a > 0.01; upLabel.material.opacity = clamp(a); upLabel.position.copy(W(18.5, 14.2, 7.0)); }, a(a) { aLabels.forEach((s, i) => { s.visible = a > 0.01; s.material.opacity = clamp(a); s.position.copy(W(i ? 28.8 : 1.2, SY, 2.4)); }); } };
  resets.push(() => { labels.up(0); labels.a(0); codeTags.forEach((s) => (s.visible = false)); });

  // ---- pen rings (three spots circled on the copy)
  const penM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.7, roughness: 0.5 });
  const pens = [[18.5, 17.5, 2.3], [24.5, 30.2, 2.0], [12.5, 24, 2.0]].map(([x, y, r]) => { const A = arcPieces(r, Math.PI / 2, Math.PI * 2, 28, penM, 0.14); A.g.position.copy(W(x, y, SZ + 0.9)); return A; });
  const pen = { set(ps) { pens.forEach((q, i) => { const p = clamp(ps[i] || 0); q.g.visible = p > 0.01; q.show(p); }); } };
  resets.push(() => pen.set([]));

  // ---- the printed sheet: thin paper slab + canvas face (drawn once, after the fonts load)
  const S = 48, CW = Math.round((PW - 1.2) * S), CH = Math.round((PD - 1.2) * S); const ST = canvasTex(CW, CH); const X0 = 0.6, Y0 = 0.6;
  const sheetBody = box(X0, Y0, PW - X0, PD - Y0, SZ - 0.08, SZ - 0.02, std('#E9E4DA', { roughness: 0.9 })); sheetBody.receiveShadow = true;
  const faceMat = new THREE.MeshStandardMaterial(decal({ map: ST.t, roughness: 0.85, emissive: new THREE.Color('#FFFFFF'), emissiveMap: ST.t, emissiveIntensity: 0.32 })); const face = add(new THREE.Mesh(new THREE.PlaneGeometry(PW - 1.2, PD - 1.2), faceMat)); face.rotation.x = -Math.PI / 2; face.position.copy(W(15, 20, SZ)); face.receiveShadow = true;
  let sheetDrawn = false;
  const px = (x) => (x - X0) * S, py = (y) => (PD - Y0 - y) * S;
  function drawSheet() { const x = ST.x; x.fillStyle = PAPER; x.fillRect(0, 0, CW, CH); x.strokeStyle = LINE; x.lineWidth = 4; x.strokeRect(0.3 * S, 0.3 * S, CW - 0.6 * S, CH - 0.6 * S);
    x.lineCap = 'butt';
    // walls: outer = solid ink with light hatch, inner = hatch + outline
    SEG.forEach((sg) => { if (sg.kind !== 'wall') return; const T = sg.t === 'o' ? TO : TI; const r = sg.v ? [sg.c - T / 2, sg.s0, sg.c + T / 2, sg.s1] : [sg.s0, sg.c - T / 2, sg.s1, sg.c + T / 2];
      const X = px(r[0]), Y = py(r[3]), w = (r[2] - r[0]) * S, h = (r[3] - r[1]) * S; x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.fillStyle = sg.t === 'o' ? '#3B4A63' : '#DCD6CA'; x.fillRect(X, Y, w, h);
      x.strokeStyle = sg.t === 'o' ? 'rgba(255,255,255,0.35)' : 'rgba(27,42,65,0.55)'; x.lineWidth = 2; for (let k = -h; k < w + h; k += 9) { x.beginPath(); x.moveTo(X + k, Y + h); x.lineTo(X + k + h, Y); x.stroke(); } x.restore();
      x.strokeStyle = LINE; x.lineWidth = sg.t === 'o' ? 4 : 3; x.strokeRect(X, Y, w, h); });
    // W3 (bed 2, right wall) printed in its original place
    const winLines = (v, c, a, b, T, n = 3) => { x.strokeStyle = LINE; x.lineWidth = 2.5; for (let i = 0; i < n; i++) { const off = -T / 2 + T * i / (n - 1); x.beginPath(); if (v) { x.moveTo(px(c + off), py(a)); x.lineTo(px(c + off), py(b)); } else { x.moveTo(px(a), py(c + off)); x.lineTo(px(b), py(c + off)); } x.stroke(); }
      x.lineWidth = 3; x.beginPath(); if (v) { x.moveTo(px(c - T / 2), py(a)); x.lineTo(px(c + T / 2), py(a)); x.moveTo(px(c - T / 2), py(b)); x.lineTo(px(c + T / 2), py(b)); } else { x.moveTo(px(a), py(c - T / 2)); x.lineTo(px(a), py(c + T / 2)); x.moveTo(px(b), py(c - T / 2)); x.lineTo(px(b), py(c + T / 2)); } x.stroke(); };
    const codeAt = (s, X, Y) => { x.font = '800 30px "Inter", sans-serif'; const w = x.measureText(s).width + 18; x.fillStyle = PAPER; rrect(x, X - w / 2, Y - 19, w, 38, 8); x.fill(); x.strokeStyle = LINE; x.lineWidth = 2; x.stroke(); txt(x, s, X, Y + 1, 30, LINE, 'Inter', 800, 'center'); };
    P.open.forEach((o) => { const wd = P.walls[o.w], v = isV(o.w), c = v ? wd[0][0] : wd[0][1], T = wd[2] === 'o' ? TO : TI; const [a, b] = o.r; const mid = (a + b) / 2;
      const out = v ? (c > 15 ? 1 : -1) : (c < 20 ? -1 : 1);   // codes sit outside the room for outer walls
      if (o.k === 'win') { winLines(v, c, a, b, T); codeAt(o.code, v ? px(c + out * 1.5) : px(mid), v ? py(mid) : py(c + out * 1.4)); }
      if (o.k === 'vent') { winLines(v, c, a, b, T, 2); codeAt(o.code, px(c + 1.5), py(mid)); }
      if (o.k === 'slide') { x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(px(c - 0.12), py(a)); x.lineTo(px(c - 0.12), py(mid + 0.4)); x.moveTo(px(c + 0.12), py(mid - 0.4)); x.lineTo(px(c + 0.12), py(b)); x.stroke();
        x.lineWidth = 3; x.beginPath(); x.moveTo(px(c - 0.7), py(mid + 1.2)); x.lineTo(px(c - 0.7), py(mid - 1.2)); x.lineTo(px(c - 0.95), py(mid - 0.8)); x.moveTo(px(c - 0.7), py(mid - 1.2)); x.lineTo(px(c - 0.45), py(mid - 0.8)); x.stroke(); codeAt(o.code, px(c - 1.9), py(mid)); }
      if (o.k === 'door') { const len = b - a, ac = Math.atan2(o.c[1], o.c[0]), ao = ac + o.s * Math.PI / 2; const hx = px(o.hinge[0]), hy = py(o.hinge[1]);
        x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + Math.cos(ao) * len * S, hy - Math.sin(ao) * len * S); x.stroke();
        x.lineWidth = 2; x.setLineDash([]); x.beginPath(); x.arc(hx, hy, len * S, -ac, -ao, o.s > 0); x.stroke();
        const cm = ac + o.s * Math.PI / 4; codeAt(o.code, hx + Math.cos(cm) * len * 0.55 * S, hy - Math.sin(cm) * len * 0.55 * S); } });
    winLines(true, 27, P.w3.y0, P.w3.y1, TO); codeAt('W3', px(28.5), py((P.w3.y0 + P.w3.y1) / 2));
    // columns
    x.fillStyle = '#0F1A2B'; P.cols.forEach(([cx, cy]) => x.fillRect(px(cx - 0.49), py(cy + 0.49), 0.98 * S, 0.98 * S));
    // stair: steps + arrow + UP
    x.strokeStyle = LINE; x.lineWidth = 2.5; x.strokeRect(px(sx0), py(sy1), (sx1 - sx0) * S, (sy1 - sy0) * S); for (let k = 0; k <= NST; k++) { const y = sy1 - k * fl; x.beginPath(); x.moveTo(px(sx0), py(y)); x.lineTo(px(sx1), py(y)); x.stroke(); }
    x.lineWidth = 3.5; const amx = px((sx0 + sx1) / 2); x.beginPath(); x.moveTo(amx, py(sy0 + 0.3)); x.lineTo(amx, py(sy1 - 0.6)); x.stroke(); x.beginPath(); x.moveTo(amx - 14, py(sy1 - 0.6) + 22); x.lineTo(amx, py(sy1 - 0.6)); x.lineTo(amx + 14, py(sy1 - 0.6) + 22); x.stroke();
    txt(x, 'UP', amx + 18, py(sy0 + 1.2), 30, LINE, 'Inter', 800, 'left');
    // fittings: wc, basin, shower (cross), kitchen platform + sink
    x.lineWidth = 2.5; x.strokeStyle = LINE; rrect(x, px(25.2), py(26.1), 1.6 * S, 1.3 * S, 10); x.stroke(); x.beginPath(); x.ellipse(px(25.6), py(25.4), 0.55 * S, 0.42 * S, 0, 0, 7); x.stroke();
    rrect(x, px(21.5), py(26.7), 1.4 * S, 1.1 * S, 8); x.stroke(); x.beginPath(); x.ellipse(px(22.2), py(26.15), 0.42 * S, 0.3 * S, 0, 0, 7); x.stroke();
    x.strokeRect(px(24.4), py(22.1), 2.1 * S, 2.5 * S); x.beginPath(); x.moveTo(px(24.4), py(22.1)); x.lineTo(px(26.5), py(19.6)); x.moveTo(px(26.5), py(22.1)); x.lineTo(px(24.4), py(19.6)); x.stroke();
    x.strokeRect(px(3.45), py(26.4), 2.0 * S, 6.8 * S); x.strokeRect(px(3.75), py(22.3), 1.4 * S, 1.6 * S); x.strokeRect(px(3.9), py(22.1), 1.1 * S, 1.2 * S);
    // dashed loft over the platform + dashed beam line
    x.setLineDash([16, 10]); x.lineWidth = 3; x.strokeRect(px(P.loft[0]), py(P.loft[3]), (P.loft[2] - P.loft[0]) * S, (P.loft[3] - P.loft[1]) * S); txt(x, 'LOFT', px(P.loft[0] + 0.5), py(P.loft[3] - 0.7), 22, LINE, 'Inter', 800);
    x.setLineDash([]);
    // section mark A–A (dash-dot line, circles with A + arrows)
    x.setLineDash([34, 10, 6, 10]); x.lineWidth = 3; x.strokeStyle = LINE; x.beginPath(); x.moveTo(px(2), py(SY)); x.lineTo(px(28), py(SY)); x.stroke(); x.setLineDash([]);
    [1.2, 28.8].forEach((cx) => { x.beginPath(); x.arc(px(cx), py(SY), 0.62 * S, 0, 7); x.fillStyle = PAPER; x.fill(); x.stroke(); txt(x, 'A', px(cx), py(SY) + 2, 34, LINE, 'Inter', 800, 'center');
      x.fillStyle = LINE; x.beginPath(); x.moveTo(px(cx) - 14, py(SY + 0.7)); x.lineTo(px(cx) + 14, py(SY + 0.7)); x.lineTo(px(cx), py(SY + 1.5)); x.fill(); });
    // level mark at the entrance (triangle + blank line)
    x.fillStyle = LINE; x.beginPath(); x.moveTo(px(9.2) - 14, py(6.6) - 12); x.lineTo(px(9.2) + 14, py(6.6) - 12); x.lineTo(px(9.2), py(6.6) + 10); x.fill(); x.lineWidth = 2.5; x.beginPath(); x.moveTo(px(9.2) + 18, py(6.6) - 12); x.lineTo(px(11.4), py(6.6) - 12); x.stroke();
    // room names + blurred sizes
    P.rooms.forEach((r, i) => { if (i === 1 || i === 2) return; const [a, b, c, d] = r.r; const cx = px((a + c) / 2), cy = py((b + d) / 2) + (i === 7 ? -40 : i === 3 ? -70 : 0); txt(x, r.n, cx, cy - 14, 34, LINE, 'Inter', 800, 'center', 3);
      x.save(); x.filter = 'blur(3px)'; x.fillStyle = 'rgba(27,42,65,0.55)'; rrect(x, cx - 46, cy + 14, 36, 14, 6); x.fill(); rrect(x, cx + 10, cy + 14, 36, 14, 6); x.fill(); x.restore(); txt(x, '×', cx, cy + 22, 22, 'rgba(27,42,65,0.6)', 'Inter', 700, 'center'); });
    // dimension lines (ticks + blurred values): back chain, back overall, left overall
    const dimLine = (ax, ay, bx, by) => { x.strokeStyle = LINE; x.lineWidth = 2; x.beginPath(); x.moveTo(px(ax), py(ay)); x.lineTo(px(bx), py(by)); x.stroke(); [[ax, ay], [bx, by]].forEach(([qx, qy]) => { x.lineWidth = 3; x.beginPath(); x.moveTo(px(qx) - 9, py(qy) + 9); x.lineTo(px(qx) + 9, py(qy) - 9); x.stroke(); });
      const mx = px((ax + bx) / 2), my = py((ay + by) / 2); x.save(); x.filter = 'blur(3px)'; x.fillStyle = 'rgba(27,42,65,0.6)'; if (ax === bx) rrect(x, mx - 30, my - 40, 14, 80, 6); else rrect(x, mx - 40, my - 30, 80, 14, 6); x.fill(); x.restore(); };
    P.chain.forEach(([a, b]) => dimLine(a, 35.7, b, 35.7)); dimLine(3, 37.6, 27, 37.6); dimLine(1.4, 8, 1.4, 34);
    // printed north arrow (front-left), scale bar, title block (front-right)
    x.lineWidth = 3; x.strokeStyle = LINE; x.beginPath(); x.arc(px(4.2), py(3.9), 1.7 * S, 0, 7); x.stroke(); x.fillStyle = LINE; x.beginPath(); x.moveTo(px(4.2), py(5.4)); x.lineTo(px(4.2) + 20, py(2.8)); x.lineTo(px(4.2), py(3.4)); x.lineTo(px(4.2) - 20, py(2.8)); x.fill();
    txt(x, 'N', px(4.2), py(6.2), 36, LINE, 'Inter', 800, 'center');
    for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? PAPER : LINE; x.fillRect(px(8.2 + k * 1.1), py(3.9), 1.1 * S, 0.45 * S); } x.strokeStyle = LINE; x.lineWidth = 2.5; x.strokeRect(px(8.2), py(3.9), 6.6 * S, 0.45 * S);
    txt(x, 'SCALE', px(8.2), py(4.7), 26, LINE, 'Inter', 800, 'left', 4); x.lineWidth = 2; x.beginPath(); x.moveTo(px(10.6), py(4.75)); x.lineTo(px(14.8), py(4.75)); x.stroke();
    const tb = [17, 1.0, 29.0, 7.0]; x.fillStyle = '#FFFFFF'; x.fillRect(px(tb[0]), py(tb[3]), (tb[2] - tb[0]) * S, (tb[3] - tb[1]) * S); x.lineWidth = 3.5; x.strokeRect(px(tb[0]), py(tb[3]), (tb[2] - tb[0]) * S, (tb[3] - tb[1]) * S);
    x.fillStyle = LINE; x.fillRect(px(tb[0]), py(tb[3]), (tb[2] - tb[0]) * S, 1.5 * S); txt(x, 'SAMPLE PLAN', px(23), py(6.25), 46, '#FFFFFF', 'Inter', 800, 'center', 6);
    ['PROJECT', 'DRAWN BY', 'DATE', 'REVISION'].forEach((s, i) => { const y = 5.0 - i * 1.0; txt(x, s, px(17.4), py(y), 22, LINE, 'Inter', 800, 'left', 3); x.strokeStyle = 'rgba(27,42,65,0.45)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px(20.6), py(y - 0.25)); x.lineTo(px(28.6), py(y - 0.25)); x.stroke(); });
    ST.t.needsUpdate = true; }
  const sheet = { face, body: sheetBody, draw() { if (!sheetDrawn) { sheetDrawn = true; drawSheet(); } }, turn(angle = 0, scale = 1, lift = 0) { model.rotation.y = angle; model.scale.setScalar(scale); model.position.y = lift; } };
  resets.push(() => sheet.turn(0, 1, 0));

  // ---- title-block glow frame, scale-bar glow (3D bars), standing north arrow, written-dimension glow
  const tbM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.6, transparent: true, opacity: 1 }); const tbG = add(new THREE.Group());
  { const [a, b, c, d] = [16.85, 0.85, 29.15, 7.15]; [[a, b, c, b + 0.18], [a, d - 0.18, c, d], [a, b, a + 0.18, d], [c - 0.18, b, c, d]].forEach((r) => box(r[0], r[1], r[2], r[3], SZ, SZ + 0.14, tbM, tbG)); }
  const titleBlock = { set(a) { tbG.visible = a > 0.01; tbM.opacity = clamp(a); tbG.position.y = 0.15 * Math.sin(a * Math.PI); } };
  resets.push(() => titleBlock.set(0));
  const sbG = add(new THREE.Group()); const sbDark = std('#1B2A41', { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }), sbLight = std('#FFFFFF', { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  for (let k = 0; k < 6; k++) box(8.2 + k * 1.1, 3.45, 8.2 + (k + 1) * 1.1, 3.9, 0, 0.3, k % 2 ? sbLight : sbDark, sbG);
  const scaleBar = { set(p, glow = 0) { p = clamp(p); sbG.visible = p > 0.01; sbG.position.y = SZ + 0.02 + 0.6 * ease(p); sbDark.emissiveIntensity = 0.6 * glow; sbLight.emissiveIntensity = 0.5 * glow; } };
  resets.push(() => scaleBar.set(0));
  const naG = add(new THREE.Group()); naG.position.copy(W(4.2, 3.9, SZ));
  { const sh = new THREE.Shape(); sh.moveTo(0, 2.6); sh.lineTo(0.9, -0.6); sh.lineTo(0, 0.1); sh.lineTo(-0.9, -0.6); sh.lineTo(0, 2.6); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: false }); g.translate(0, 0, -0.11);
    const m = new THREE.Mesh(g, std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.9; m.castShadow = true;
    const inner = new THREE.Group(); inner.add(m); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 10), std('#1B2A41')); post.position.y = 0.45; inner.add(post);
    const T = canvasTex(128, 128); T.x.fillStyle = ORANGE; T.x.beginPath(); T.x.arc(64, 64, 60, 0, 7); T.x.fill(); txt(T.x, 'N', 64, 68, 84, '#FFFFFF', 'Inter', 800, 'center'); const nS = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, transparent: true, depthTest: false, toneMapped: false, fog: false, depthWrite: false })); nS.scale.set(1.6, 1.6, 1); nS.position.set(0, 2.2, -3.4); nS.renderOrder = 7; inner.add(nS);
    naG.add(inner); naG.userData.inner = inner; }
  const north = { set(p, spin = 0) { p = clamp(p); naG.visible = p > 0.01; naG.userData.inner.scale.setScalar(Math.max(0.001, backOut(p)) * 2.0); naG.userData.inner.rotation.x = -0.0; naG.userData.inner.position.y = 0.1; } };
  resets.push(() => north.set(0));

  // ---- mini plot model (beside the tile): a small sand plot, a road strip and its own north arrow
  const mini = (() => { const g = add(new THREE.Group(), root); const sand = std('#E2C497', { roughness: 0.9 }), road = std('#3A4656', { roughness: 0.9 }), ped = std('#0B1D35', { roughness: 0.6 });
    const pd = new THREE.Mesh(new RoundedBoxGeometry(8.4, 1.2, 10.4, 3, 0.2), ped); pd.position.y = -0.6; pd.castShadow = pd.receiveShadow = true; g.add(pd);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(6, 0.4, 7), sand); pl.position.set(0, 0.2, -0.6); pl.receiveShadow = true; g.add(pl); const rd = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 1.8), road); rd.position.set(0, 0.1, 4.0); g.add(rd);
    const hs = new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 4.4), std(CREAM)); hs.position.set(0, 1.1, -0.7); hs.castShadow = true; g.add(hs);
    const sh = new THREE.Shape(); sh.moveTo(0, 1.6); sh.lineTo(0.6, -0.4); sh.lineTo(0, 0.05); sh.lineTo(-0.6, -0.4); sh.lineTo(0, 1.6); const ag = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false });
    const ar = new THREE.Mesh(ag, std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 })); ar.rotation.x = -Math.PI / 2; ar.position.set(2.2, 2.2, -3.2); g.add(ar);
    g.position.copy(W(37.5, 22, 1.2)); const o = { g, set(p) { p = clamp(p); g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(p)) * 1.2); } }; resets.push(() => o.set(0)); return o; })();

  // ---- 3D boards: rounded slab + canvas face on two posts; billboard to the camera (yaw only)
  function board(w, h, draw, { leg = 2.2, pos = [0, 0, 0], face: fc = true, body = '#0B1D35', k = 1.8, parent = root } = {}) {
    const g = add(new THREE.Group(), parent); g.position.copy(W(...pos)); const inner = new THREE.Group(); g.add(inner); const T = canvasTex(Math.round(w * 110), Math.round(h * 110));
    const b = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.3, 3, 0.12), std(body, { roughness: 0.5 })); b.position.y = leg + h / 2; b.castShadow = true; inner.add(b);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(decal({ map: T.t, toneMapped: false }))); f.position.set(0, leg + h / 2, 0.2); inner.add(f);
    [-1, 1].forEach((s) => { if (leg <= 0.05) return; const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, leg, 0.22), std('#0B1D35')); p.position.set(s * w * 0.32, leg / 2, -0.02); p.castShadow = true; inner.add(p); });
    let drawn = false; const o = { g, inner, T, pos, face: fc, cz: -1.22 + k * (leg + h / 2), bodyMat: b.material, redraw() { drawn = false; }, set(p) { p = clamp(p); g.visible = p > 0.01; inner.scale.setScalar(Math.max(0.001, k * backOut(p)));
        if (g.visible && !drawn) { drawn = true; T.x.clearRect(0, 0, T.c.width, T.c.height); draw(T.x, T.c.width, T.c.height); T.t.needsUpdate = true; } } };
    resets.push(() => o.set(0)); if (fc) faces.push(o); return o; }
  const rr = (x, X, Y, w, h, r, fill) => { x.fillStyle = fill; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
  const paper = (x, w, h) => { rr(x, 0, 0, w, h, 26, CREAM); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); };
  const tickRows = (x, items, Y0, step, size = 66, X = 70) => items.forEach((s, i) => { const Y = Y0 + i * step; x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 22, Y + 22); x.lineTo(X + 60, Y - 22); x.stroke(); txt(x, s, X + 95, Y, size, INKB); });
  const BACK = [15, 42.4, -1.22], FRONT = [15, -1.9, -1.22];
  const boards = {
    title: board(13, 4.4, (x, w, h) => { paper(x, w, h); txt(x, 'How to read a', w / 2, h * 0.3, 120, INKB, 'Cormorant', 700, 'center'); txt(x, 'floor plan', w / 2, h * 0.62, 190, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'NAKSHA · LINES · SYMBOLS · CHECKS', w / 2, h * 0.88, 40, INKB, 'Inter', 800, 'center', 8); }, { pos: FRONT, leg: 0.6 }),
    list: board(11, 5.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOOR AND WINDOW LIST', 60, 90, 46, ORANGE, 'Inter', 800, 'left', 8);
      const cols = [70, 330, 700]; ['CODE', 'TYPE', 'SIZE'].forEach((s, i) => txt(x, s, cols[i], 175, 34, '#5B6676', 'Inter', 800, 'left', 6)); x.fillStyle = '#D9CFBF'; x.fillRect(60, 205, w - 120, 4);
      ['D1', 'W1', 'V1', '', ''].forEach((s, i) => { const Y = 265 + i * 62; if (s) txt(x, s, cols[0], Y, 46, INKB, 'Inter', 800); x.fillStyle = 'rgba(20,35,58,0.18)'; x.fillRect(cols[1], Y + 8, 280, 8); x.fillRect(cols[2], Y + 8, 300, 8); }); }, { pos: BACK, leg: 3.2 }),
    legend: board(8.5, 6.4, (x, w, h) => { paper(x, w, h); txt(x, 'LEGEND', 60, 90, 46, ORANGE, 'Inter', 800, 'left', 8); const Y0 = 185, st = 88; x.strokeStyle = INKB; x.lineWidth = 6;
      x.beginPath(); x.moveTo(80, Y0 + 28); x.lineTo(80, Y0 - 28); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(80, Y0 + 28, 56, -Math.PI / 2, 0); x.stroke(); txt(x, 'door', 200, Y0, 64, INKB);
      [0, 1, 2].forEach((k) => { x.beginPath(); x.moveTo(60, Y0 + st - 12 + k * 12); x.lineTo(140, Y0 + st - 12 + k * 12); x.stroke(); }); txt(x, 'window', 200, Y0 + st, 64, INKB);
      x.fillStyle = INKB; x.fillRect(78, Y0 + 2 * st - 22, 44, 44); txt(x, 'column', 200, Y0 + 2 * st, 64, INKB);
      x.setLineDash([14, 10]); x.beginPath(); x.moveTo(60, Y0 + 3 * st); x.lineTo(140, Y0 + 3 * st); x.stroke(); x.setLineDash([]); txt(x, 'above', 200, Y0 + 3 * st, 64, INKB);
      x.beginPath(); x.moveTo(84, Y0 + 4 * st - 18); x.lineTo(112, Y0 + 4 * st - 18); x.lineTo(98, Y0 + 4 * st + 8); x.fill(); txt(x, 'level', 200, Y0 + 4 * st, 64, INKB);
      x.beginPath(); x.arc(100, Y0 + 5 * st, 24, 0, 7); x.stroke(); txt(x, 'A', 100, Y0 + 5 * st + 2, 30, INKB, 'Inter', 800, 'center'); txt(x, 'section', 200, Y0 + 5 * st, 64, INKB); }, { pos: [27.5, 42.2, -1.22], leg: 1.2, k: 1.6 }),
    elec: board(9, 6, (x, w, h) => { paper(x, w, h); txt(x, 'ELECTRICAL', 60, 90, 48, ORANGE, 'Inter', 800, 'left', 8); x.strokeStyle = 'rgba(20,35,58,0.35)'; x.lineWidth = 6; x.strokeRect(80, 160, w - 160, h - 220); x.beginPath(); x.moveTo(80, 380); x.lineTo(w - 80, 380); x.moveTo(430, 160); x.lineTo(430, h - 60); x.stroke();
      x.fillStyle = INKB; [[200, 260], [600, 250], [300, 480], [700, 520], [520, 330]].forEach(([X, Y]) => { x.beginPath(); x.arc(X, Y, 16, 0, 7); x.fill(); }); }, { pos: [6, 42.6, -1.22], leg: 2.6, k: 1.7 }),
    plumb: board(9, 6, (x, w, h) => { paper(x, w, h); txt(x, 'PLUMBING', 60, 90, 48, ORANGE, 'Inter', 800, 'left', 8); x.strokeStyle = 'rgba(20,35,58,0.35)'; x.lineWidth = 6; x.strokeRect(80, 160, w - 160, h - 220); x.beginPath(); x.moveTo(80, 380); x.lineTo(w - 80, 380); x.moveTo(430, 160); x.lineTo(430, h - 60); x.stroke();
      x.strokeStyle = '#3B7FC4'; x.lineWidth = 10; x.beginPath(); x.moveTo(150, 250); x.lineTo(650, 250); x.lineTo(650, 520); x.lineTo(780, 520); x.stroke(); }, { pos: [16.5, 42.6, -1.22], leg: 2.6, k: 1.7 }),
    units: board(10, 4.2, (x, w, h) => { paper(x, w, h); txt(x, 'UNITS?', 60, 90, 46, ORANGE, 'Inter', 800, 'left', 8); rr(x, 60, 170, 390, 180, 30, '#E8DFD2'); rr(x, 560, 170, 390, 180, 30, '#E8DFD2');
      txt(x, 'feet + inches', 255, 262, 64, INKB, 'Cormorant', 700, 'center'); txt(x, 'metres', 755, 262, 74, INKB, 'Cormorant', 700, 'center'); txt(x, 'or', 505, 262, 50, '#8A8F99', 'Cormorant', 700, 'center'); txt(x, 'check before you read any number', 60, 410, 44, INKB, 'Cormorant'); }, { pos: FRONT, leg: 0.8 }),
    checks: board(11, 7.4, (x, w, h) => { paper(x, w, h); txt(x, 'BEFORE YOU APPROVE', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      tickRows(x, ['the path through a day', 'furniture drawn in', 'door swings', 'windows + ventilators', 'stairs: ask your engineer', 'north + plot size', 'changes: revised, in writing'], 170, 93, 58); }, { pos: FRONT, leg: 0.6 }),
    order: board(11, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'READ IN THIS ORDER', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      tickRows(x, ['title block + north', 'scale', 'walls + openings', 'symbols', 'dimensions', 'your walk-through'], 170, 93, 62); }, { pos: FRONT, leg: 0.6 }) };
  // phone card: a dark phone slab with a shrunken plan on its screen; a ruler lies across it; the rim can flash red
  boards.phone = board(4.6, 8.4, (x, w, h) => { rr(x, 0, 0, w, h, 50, '#0F1B2D'); rr(x, 24, 60, w - 48, h - 120, 24, PAPER); x.strokeStyle = LINE; x.lineWidth = 7; x.strokeRect(70, 190, w - 140, h - 420);
      x.lineWidth = 4; x.beginPath(); x.moveTo(70, 400); x.lineTo(w - 70, 400); x.moveTo(250, 190); x.lineTo(250, 400); x.moveTo(w / 2, 400); x.lineTo(w / 2, h - 230); x.stroke(); txt(x, 'plan.jpg', w / 2, 120, 40, '#5B6676', 'Inter', 800, 'center', 2);
      x.fillStyle = '#C9CED6'; x.fillRect(w / 2 - 60, h - 46, 120, 10); }, { pos: [25.5, -1.6, -1.22], leg: 0.5, body: '#1B2A41', k: 2.1 });
  { const rm = std('#F2C230', { roughness: 0.5 }); const rl = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.9, 0.12), rm); rl.rotation.z = -0.5; rl.position.set(0, 0.5 + 4.6, 0.38); rl.castShadow = true; boards.phone.inner.add(rl);
    const tk = std('#14233A'); for (let k = 0; k <= 16; k++) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.05, k % 4 ? 0.22 : 0.4, 0.04), tk); t.position.set(-2.9 + k * 0.3625, 0.45 - (k % 4 ? 0.11 : 0.2), 0.08); rl.add(t); } boards.phone.ruler = rl; }
  boards.phone.flash = (red) => { const c = lerpC('#1B2A41', RED, red); boards.phone.bodyMat.color.copy(c); boards.phone.bodyMat.emissive = c.clone(); boards.phone.bodyMat.emissiveIntensity = 0.5 * red; };

  // code tags fly from their opening to the list board: p = 0 on the opening … 1 at the board (fades on arrival)
  const flyTag = (i, p, a = 1) => { const s = codeTags[i]; p = clamp(p); s.visible = a > 0.01 && p < 0.99; s.material.opacity = clamp(a) * (1 - clamp((p - 0.6) / 0.25)); const A = W(...codeFrom[['D1', 'W1', 'V1'][i]]);
    const bw = new THREE.Vector3(); boards.list.g.getWorldPosition(bw); root.worldToLocal(bw); const off = new THREE.Vector3(-7.0, 11.2 - i * 1.0, 0.7).applyAxisAngle(new THREE.Vector3(0, 1, 0), boards.list.g.rotation.y);
    const B = bw.add(off); const e = ease(p); s.position.copy(A).lerp(B, e); s.position.y += Math.sin(Math.PI * e) * 6; };

  const cams = {
    wide: { s: 13, yaw: -0.5, pitch: 0.92, tx: 1040, ty: 600, fx: 15, fy: 20, fz: 1.5 },
    top: { s: 15.5, yaw: -0.18, pitch: 0.42, tx: 1120, ty: 560, fx: 15, fy: 20, fz: 0 },
    hero: { s: 13.5, yaw: -0.62, pitch: 1.0, tx: 1060, ty: 600, fx: 15, fy: 20, fz: 2.5 },
    tblock: { s: 40, yaw: -0.15, pitch: 0.62, tx: 1180, ty: 560, fx: 23, fy: 4, fz: 0 },
    north: { s: 24, yaw: -0.35, pitch: 0.78, tx: 1100, ty: 620, fx: 12, fy: 10, fz: 1 },
    scale: { s: 38, yaw: -0.1, pitch: 0.6, tx: 1120, ty: 560, fx: 11, fy: 4, fz: 0.5 },
    front: { s: 22, yaw: -0.5, pitch: 0.85, tx: 1120, ty: 620, fx: 14, fy: 14, fz: 2 },
    mid: { s: 22, yaw: -0.5, pitch: 0.8, tx: 1120, ty: 620, fx: 15, fy: 23, fz: 2 },
    back: { s: 22, yaw: -0.35, pitch: 0.75, tx: 1120, ty: 620, fx: 15, fy: 30, fz: 2 },
    lobby: { s: 34, yaw: -0.4, pitch: 0.7, tx: 1150, ty: 600, fx: 19, fy: 18, fz: 1.5 },
    bath: { s: 30, yaw: -0.75, pitch: 0.78, tx: 1150, ty: 620, fx: 23, fy: 23, fz: 1.5 },
    dims: { s: 19, yaw: -0.15, pitch: 0.55, tx: 1120, ty: 520, fx: 15, fy: 28, fz: 0 } };
  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 15, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };

  // cut-away helper: hide what stands in front of the section line (panes, doors, bed 2 window, front columns, stair)
  const cutFront = (cut) => { if (cut < 0.5) return; panes.forEach((q) => { if (q.g.position.z > PD / 2 - SY) q.g.visible = false; }); w3.g.visible = false; stG.visible = false; upG.visible = false;
    doors.forEach((d) => { if (d.hinge[1] < SY) d.pv.visible = false; }); colMeshes.forEach((m) => { if (m.userData.y < SY) m.visible = false; }); };
  const P52 = { cutFront, root, model, W, plan: P, SZ, H, sheet, walls: wallsApi, windows, doors: doorApi, slide, columns, stair, fittings, loft, section, level, dims, roomDims, setbackLine, foot, furniture, walk, ticks, labels, pen,
    titleBlock, scaleBar, north, mini, boards, flyTag, cams, boardCam, dashLoop, zone,
    reset() { resets.forEach((f) => f()); sheet.draw(); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  resets.forEach((f) => f());
  return P52;
}
