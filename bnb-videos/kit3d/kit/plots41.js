// Y41 plots kit (Vaastu for plot selection). Self-contained; the compass rose is imported read-only from vaastu.js.
// Five sand plots in a row on a wide lifted tile: 0 square · 1 rectangle (the chosen plot) · 2 cut corner · 3 extended corner · 4 widening towards
// the back. Each plot can rise, glow, tilt (closer look / slope), sink below a road, fade. Plus: 3D road strips (front road, a side road for the corner
// plot, a stem road running straight at plot 1 = T-junction), water beads, an orange slope arrow on plot 1, a teal edge drain, a neighbour house with a
// flood band, a filling-soil mound + soil layer, a gate on plot 1, a small car with headlight cones, light/air arrows, dust puffs, a buildable-area box
// with a green leftover strip (tree + parked car) on plot 2, a dashed widening outline on plot 4, 3D props for the checks (SAMPLE document cards,
// a tap + drain stub + electricity pole, a soil-core cylinder, a high-tension line on two towers), a stacked three-block priority tower, an advance
// board with a lock + consultant / advocate cards, standing signboards, a 3D checklist board and the compass rose on a pedestal beside the tile.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like kitchen31.js — x across (seen from the road), y depth (0 = road side), z height above the tile top (tile top = −0.35).
// Compass: the ROAD SIDE (y = 0) is NORTH, so EAST = the x = 0 side, SOUTH = the back, WEST = the far x side. Pass the W of a 60×40 site
// (world = (x − 30, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals sit ≥ 0.04 ft proud with polygonOffset; overlapping roads never overlap in plan.
import * as THREE from 'three';
import { compassRose } from './vaastu.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYB = '#10233D';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const UNIT = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10), CONE = new THREE.ConeGeometry(1, 1, 16);
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(UNIT, m); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.visible = Math.abs(x1 - x0) > 0.005 && Math.abs(z1 - z0) > 0.005 && Math.abs(y1 - y0) > 0.005;
  me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
const Y = new THREE.Vector3(0, 1, 0);
function between(me, a, b, r) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); me.visible = L > 0.01; if (!me.visible) return;
  me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(Y, d.normalize()); me.scale.set(r, L, r); }
function arrowPool(parent, n = 12) {
  const list = []; for (let i = 0; i < n; i++) { const m = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    const sh = new THREE.Mesh(CYL, m), hd = new THREE.Mesh(CONE, m); sh.renderOrder = hd.renderOrder = 9; parent.add(sh, hd); list.push({ m, sh, hd }); }
  return { hide() { list.forEach((a) => (a.sh.visible = a.hd.visible = false)); },
    put(i, a, b, color = TEAL, op = 1, r = 0.16) { const A = list[i]; if (!A || op <= 0.01) return; A.m.color.set(color); A.m.opacity = clamp(op);
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), hl = Math.min(1.3, L * 0.35), k = (L - hl) / L; const mid = [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];
      between(A.sh, a, mid, r); A.sh.visible = true; between(A.hd, mid, b, 1); A.hd.scale.set(r * 3, hl, r * 3); A.hd.visible = true; } };
}
function ballPool(parent, n, color, op = 1, basic = true) {
  const m = basic ? new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, toneMapped: false, depthWrite: false }) : std(color, { roughness: 0.2, metalness: 0.1, transparent: true, opacity: op });
  const list = []; for (let i = 0; i < n; i++) { const b = new THREE.Mesh(SPH, m); b.renderOrder = 9; b.visible = false; parent.add(b); list.push(b); }
  return { m, list, hide() { list.forEach((b) => (b.visible = false)); }, put(i, p, r) { const b = list[i]; if (!b) return; b.visible = r > 0.005; b.position.copy(P(...p)); b.scale.setScalar(Math.max(0.001, r)); } };
}
// beads flowing along a path A→B (polyline), n beads, phase from t; spread = sideways scatter; fade in/out at the ends
function flow(pool, a, t, pts, { n = 14, speed = 0.35, spread = 1.2, r = 0.32, z = 0.25, stopAtEnd = false } = {}) {
  pool.hide(); if (a <= 0.01) return; pool.m.opacity = clamp(a);
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  for (let k = 0; k < n; k++) { let ph = (t * speed + k / n) % 1; if (stopAtEnd) ph = Math.min(ph, 0.98); let s = ph * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
    const u = L[i] ? s / L[i] : 0, A = pts[i], B = pts[i + 1]; const dx = B[0] - A[0], dy = B[1] - A[1], dl = Math.hypot(dx, dy) || 1; const off = spread * (((k * 0.618) % 1) - 0.5);
    const zz = lerp(A[2] ?? z, B[2] ?? z, u); const fade = Math.min(1, ph / 0.08, (1 - ph) / 0.1);
    pool.put(k, [A[0] + dx * u - dy / dl * off, A[1] + dy * u + dx / dl * off, zz + r * 0.8], r * Math.max(0.05, fade)); }
}

export function buildPlots(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => { root.add(o); return o; };
  const resets = [];
  const ZT = 0.3, ZB = -2.3;   // plot slab: a deep block (bottom inside the tile) so a tilted or lifted plot reads as solid ground; top above the tile top (−0.35)
  const CREAM = std('#F3E6D2', { roughness: 0.75 }), CREAM2 = std('#E9D8BF', { roughness: 0.8 }), METAL = std('#4D5C6E', { roughness: 0.45, metalness: 0.4 }), STEEL = std('#BCC6D0', { roughness: 0.3, metalness: 0.6 });

  // ================= PLOTS =================
  const ROWY = 13, XS = [1.5, 13.5, 25.5, 37.5, 49.5];
  const SHAPES = [
    [[0, 0], [9, 0], [9, 9], [0, 9]],                                   // 0 square
    [[0, 0], [9, 0], [9, 14], [0, 14]],                                 // 1 rectangle (chosen)
    [[0, 0], [9, 0], [9, 14], [4, 14], [0, 10]],                        // 2 cut corner (back-left)
    [[0, 0], [9, 0], [9, 10], [11, 10], [11, 16], [5, 16], [5, 14], [0, 14]],   // 3 extended corner (back-right)
    [[2, 0], [7, 0], [9.5, 14], [-0.5, 14]] ];                          // 4 widening towards the back
  const NAMES = ['square', 'rectangle', 'cut corner', 'extended corner', 'widening'];
  const plots = SHAPES.map((sh, i) => {
    const pts = sh.map(([u, v]) => [XS[i] + u, ROWY + v]); const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    const G = new THREE.Group(); add(G); G.position.copy(P(cx, cy, 0)); const I = new THREE.Group(); I.position.copy(P(-cx, -cy, 0)); G.add(I);
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: ZT - ZB, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2 });
    const topM = std('#E8CB9F', { roughness: 0.95, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0, transparent: true }), sideM = std('#C9A57A', { roughness: 0.95, transparent: true });
    const slab = new THREE.Mesh(geo, [topM, sideM]); slab.rotation.x = -Math.PI / 2; slab.position.y = ZB; slab.castShadow = slab.receiveShadow = true; I.add(slab);
    // outline just above the top + corner pegs
    const lm = new THREE.LineBasicMaterial({ color: '#FFF4E4', transparent: true, opacity: 0.85, toneMapped: false });
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => P(x, y, ZT + 0.14))), lm); I.add(line);
    const pegM = std('#FFF4E4', { roughness: 0.6, transparent: true }); pts.forEach(([x, y]) => { const pg = new THREE.Mesh(CYL, pegM); pg.scale.set(0.16, 0.9, 0.16); pg.position.copy(P(x, y, ZT + 0.4)); pg.castShadow = true; I.add(pg); });
    // glow overlay (decal shape a little inside the outline)
    const gm = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    const gmesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), gm); gmesh.rotation.x = -Math.PI / 2; gmesh.position.y = ZT + 0.1; gmesh.renderOrder = 5; I.add(gmesh);
    const api = { i, name: NAMES[i], pts, c: [cx, cy], x0: XS[i], y0: ROWY, G, I, top: ZT,
      set(p) { G.visible = p > 0.01; G.scale.set(1, Math.max(0.001, backOut(p)), 1); },
      glow(a, color = ORANGE) { gmesh.visible = a > 0.01; gm.color.set(color); gm.opacity = 0.5 * clamp(a); topM.emissive.set(color); topM.emissiveIntensity = 0.25 * clamp(a); },
      // rx > 0 raises the back, rz > 0 raises the far (+x) side; lift in ft; dz moves the whole plot down / up (below a road)
      tilt(rx = 0, rz = 0, lift = 0, dz = 0) { G.rotation.set(rx, 0, rz); G.position.copy(P(cx, cy, lift + dz)); },
      fade(a) { const o = clamp(a); [topM, sideM, pegM].forEach((m) => { m.opacity = o; m.depthWrite = o > 0.99; }); lm.opacity = 0.85 * o; G.visible = G.visible && o > 0.02; },
      // a point on the plot's top surface in plan coordinates (follows tilt): returns [x, y, z] in plan feet
      onTop(x, y, dz = 0) { const v = P(x, y, ZT + dz); G.updateMatrix(); I.updateMatrix(); v.applyMatrix4(I.matrix).applyMatrix4(G.matrix); return [v.x, -v.z, v.y]; } };
    resets.push(() => { api.set(1); api.glow(0); api.tilt(0, 0, 0, 0); api.fade(1); G.updateMatrixWorld(true); });
    return api; });
  const P1 = plots[1];

  // ---- widening outline: dashed lines extending plot 4's sides forward and back (shows the taper)
  const dashM = new THREE.LineDashedMaterial({ color: ORANGE, dashSize: 0.7, gapSize: 0.45, transparent: true, opacity: 0, toneMapped: false });
  const p4 = plots[4].pts; const ext = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const dl = [[ext(p4[1], p4[2], -0.45), ext(p4[1], p4[2], 1.3)], [ext(p4[0], p4[3], -0.45), ext(p4[0], p4[3], 1.3)]].map(([a, b]) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([P(a[0], a[1], ZT + 0.2), P(b[0], b[1], ZT + 0.2)]), dashM); l.computeLineDistances(); plots[4].I.add(l); return l; });
  const widen = { set(a) { dashM.opacity = clamp(a); dl.forEach((l) => (l.visible = a > 0.01)); } };
  resets.push(() => widen.set(0));

  // ---- buildable area on plot 2 (teal box) + leftover strip (green decal) with a small tree and a parked-car block
  const B2 = plots[2]; const bx0 = XS[2] + 0.6, bx1 = XS[2] + 8.4, by0 = ROWY + 0.6, by1 = ROWY + 9.4;
  const buildM = new THREE.MeshStandardMaterial({ color: TEAL, transparent: true, opacity: 0.5, roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3, depthWrite: false });
  const buildBox = box(B2.I, bx0, bx1, by0, by1, ZT, ZT + 1, buildM, false); buildBox.renderOrder = 6;
  const buildEdge = new THREE.LineSegments(new THREE.EdgesGeometry(UNIT), new THREE.LineBasicMaterial({ color: '#BFF5EE', transparent: true, opacity: 1, toneMapped: false })); B2.I.add(buildEdge);
  const stripShape = new THREE.Shape([[0.4, 10.0], [8.6, 10.0], [8.6, 13.6], [4.2, 13.6], [0.7, 10.3]].map(([u, v]) => new THREE.Vector2(XS[2] + u, ROWY + v)));
  const stripM = new THREE.MeshBasicMaterial(decal({ color: '#5FAE4E', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const strip = new THREE.Mesh(new THREE.ShapeGeometry(stripShape), stripM); strip.rotation.x = -Math.PI / 2; strip.position.y = ZT + 0.12; strip.renderOrder = 5; B2.I.add(strip);
  const tree = new THREE.Group(); B2.I.add(tree); { const tr = new THREE.Mesh(CYL, std('#8A6446')); tr.scale.set(0.18, 1.6, 0.18); tr.position.copy(P(0, 0, 0.8)); tr.castShadow = true; tree.add(tr);
    const cn = new THREE.Mesh(SPH, std('#5E9E4A', { roughness: 0.9 })); cn.scale.set(1.05, 0.95, 1.05); cn.position.copy(P(0, 0, 2.1)); cn.castShadow = true; tree.add(cn); }
  tree.position.copy(P(XS[2] + 5.0, ROWY + 12.0, ZT));
  const carM = std('#7FA7C9', { roughness: 0.4 }); const car2 = new THREE.Group(); B2.I.add(car2); box(car2, -1.2, 1.2, -0.7, 0.7, 0.15, 0.8, carM); box(car2, -0.65, 0.75, -0.62, 0.62, 0.8, 1.3, std('#2E3B4A', { roughness: 0.3 }));
  [[-0.7, -0.72], [0.7, -0.72], [-0.7, 0.72], [0.7, 0.72]].forEach(([x, y]) => { const w = new THREE.Mesh(CYL, METAL); w.rotation.x = Math.PI / 2; w.scale.set(0.24, 0.12, 0.24); w.position.copy(P(x, y, 0.24)); car2.add(w); });
  car2.position.copy(P(XS[2] + 7.0, ROWY + 11.7, ZT));
  const buildable = { set(a, h = 1) { buildBox.visible = buildEdge.visible = a > 0.01; const hh = 1.2 * Math.max(0.01, ease(a)) * h; setBox(buildBox, bx0, bx1, by0, by1, ZT + 0.02, ZT + hh);
      buildEdge.position.copy(buildBox.position); buildEdge.scale.copy(buildBox.scale); buildM.opacity = 0.45 * clamp(a * 1.5); },
    strip(a, tr = 0, cr = 0) { strip.visible = a > 0.01; stripM.opacity = 0.85 * clamp(a); tree.visible = tr > 0.01; tree.scale.setScalar(Math.max(0.001, backOut(tr))); car2.visible = cr > 0.01; car2.scale.setScalar(Math.max(0.001, backOut(cr))); },
    centre: [(bx0 + bx1) / 2, (by0 + by1) / 2, ZT + 1.3], stripC: [XS[2] + 6, ROWY + 12, ZT + 1] };
  resets.push(() => { buildable.set(0); buildable.strip(0); });

  // ---- rooms that fit (plot 1: three low room blocks; plot 4: one rectangle) + the awkward triangles left on plot 4
  const roomM = std('#F3E6D2', { roughness: 0.75, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const R1 = [[14.3, 21.7, 13.8, 18.6], [14.3, 17.8, 19.0, 26.2], [18.2, 21.7, 19.0, 26.2]].map(([a, b, c, d]) => ({ me: box(P1.I, a, b, c, d, ZT, ZT + 1, roomM), r: [a, b, c, d] }));
  const P4 = plots[4]; const R4 = [{ me: box(P4.I, XS[4] + 2.3, XS[4] + 6.7, ROWY + 0.8, ROWY + 13.2, ZT, ZT + 1, roomM), r: [XS[4] + 2.3, XS[4] + 6.7, ROWY + 0.8, ROWY + 13.2] }];
  const slvM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const slv = [[[2, 0.3], [2, 13.8], [-0.2, 13.8]], [[7, 0.3], [9.2, 13.8], [7, 13.8]]].map((tri) => { const sh = new THREE.Shape(tri.map(([u, v]) => new THREE.Vector2(XS[4] + u, ROWY + v)));
    const me = new THREE.Mesh(new THREE.ShapeGeometry(sh), slvM); me.rotation.x = -Math.PI / 2; me.position.y = ZT + 0.12; me.renderOrder = 6; P4.I.add(me); return me; });
  const rooms = { set(a1, a4 = 0, glow = 0) { [[R1, a1], [R4, a4]].forEach(([L, a]) => L.forEach(({ me, r }, i) => { const k = clamp(a * 3 - i * 0.6); setBox(me, r[0], r[1], r[2], r[3], ZT + 0.02, ZT + 0.02 + 1.6 * Math.max(0.01, ease(k))); me.visible = k > 0.01; }));
      roomM.emissiveIntensity = 0.35 * clamp(glow); },
    slivers(a, color = ORANGE) { slv.forEach((m) => (m.visible = a > 0.01)); slvM.color.set(color); slvM.opacity = 0.7 * clamp(a); } };
  resets.push(() => { rooms.set(0, 0); rooms.slivers(0); });
  // ---- standing water on plot 4 (the "floods" beat): a translucent blue slab inside its outline
  const wetM = new THREE.MeshStandardMaterial({ color: '#4FA3D9', transparent: true, opacity: 0.6, roughness: 0.1, metalness: 0.1, depthWrite: false });
  const wetShape = new THREE.Shape([[2.2, 0.2], [6.8, 0.2], [9.2, 13.8], [-0.2, 13.8]].map(([u, v]) => new THREE.Vector2(XS[4] + u, ROWY + v)));
  const wet = new THREE.Mesh(new THREE.ExtrudeGeometry(wetShape, { depth: 1, bevelEnabled: false }), wetM); wet.rotation.x = -Math.PI / 2; wet.renderOrder = 7; P4.I.add(wet);
  const water4 = { set(h, a = 1) { wet.visible = h > 0.01 && a > 0.01; wet.position.y = ZT + 0.03; wet.scale.z = Math.max(0.001, 1.1 * h); wetM.opacity = 0.6 * clamp(a); } };
  resets.push(() => water4.set(0));

  // ================= ROADS =================
  const ROADM = std('#59606C', { roughness: 0.9 }), DASHM = std('#F4F1EA', { roughness: 0.6 }), KERBM = std('#C9C2B6', { roughness: 0.8 });
  // a road strip: rect x0..x1, y0..y1, axis 'x' | 'y' (lane dashes along it); set(p, top, slide) snaps it in from the side
  function mkRoad(x0, x1, y0, y1, axis) { const g = new THREE.Group(); add(g); const inner = new THREE.Group(); g.add(inner);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.position.copy(P(cx, cy, 0)); const lx0 = x0 - cx, lx1 = x1 - cx, ly0 = y0 - cy, ly1 = y1 - cy;
    const body = box(inner, lx0, lx1, ly0, ly1, -2.2, 0, ROADM); const L = axis === 'x' ? x1 - x0 : y1 - y0;
    for (let s = 1.2; s < L - 1.2; s += 3.2) { if (axis === 'x') box(inner, lx0 + s, lx0 + s + 1.6, -0.14, 0.14, 0, 0.05, DASHM, false); else box(inner, -0.14, 0.14, ly0 + s, ly0 + s + 1.6, 0, 0.05, DASHM, false); }
    const api = { g, body, c: [cx, cy], set(p, top = -0.06, slide = [0, 0]) { g.visible = p > 0.01; const e = ease(p); g.position.copy(P(cx + slide[0] * (1 - e), cy + slide[1] * (1 - e), top)); g.scale.set(1, Math.max(0.001, backOut(p)), 1); },
      tint(c = '#59606C', k = 0) { ROADM.color.set('#59606C').lerp(new THREE.Color(c), k); } };
    return api; }
  const roads = { front: mkRoad(-2.9, 62.9, 6.2, 11.0, 'x'), side: mkRoad(-2.9, 1.0, 11.0, 34.0, 'y'), stem: mkRoad(15.8, 20.2, -3.0, 6.2, 'y') };
  resets.push(() => { roads.front.set(0); roads.side.set(0); roads.stem.set(0); roads.front.tint(); });

  // ---- gate on plot 1's front edge (two posts + a low gate leaf)
  const gate = new THREE.Group(); P1.I.add(gate); { const gm = std('#F3E6D2'); box(gate, -2.2, -1.6, -0.3, 0.3, ZT, ZT + 2.4, gm); box(gate, 1.6, 2.2, -0.3, 0.3, ZT, ZT + 2.4, gm);
    box(gate, -1.6, 1.6, -0.08, 0.08, ZT + 0.4, ZT + 1.9, std('#4D5C6E', { roughness: 0.5, metalness: 0.3 })); }
  gate.position.copy(P(18, ROWY + 0.4, 0)); const gateApi = { pos: [18, ROWY + 0.4, 2.2], set(a) { gate.visible = a > 0.01; gate.scale.set(1, Math.max(0.001, backOut(a)), 1); } };
  resets.push(() => gateApi.set(0));

  // ---- water beads: on plot 1 (plot-local, they tilt with the plot) and in the root (road → plot)
  const beads = ballPool(P1.I, 18, '#6EC3F0', 0.95, false), beadsR = ballPool(root, 16, '#6EC3F0', 0.95, false);
  // orange slope arrow on plot 1's top (high back-right → low front-left)
  const arTex = tex(256, 512, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(128, 8); x.lineTo(244, 150); x.lineTo(168, 150); x.lineTo(168, 504); x.lineTo(88, 504); x.lineTo(88, 150); x.lineTo(12, 150); x.closePath(); x.fill(); });
  const arM = new THREE.MeshBasicMaterial(decal({ map: arTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const arrowMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.8), arM); arrowMesh.rotation.order = 'YXZ'; arrowMesh.renderOrder = 8; P1.I.add(arrowMesh);
  const slopeArrow = { set(a, from = [21, 24], to = [15.5, 16]) { arrowMesh.visible = a > 0.01; arM.opacity = clamp(a); const dx = to[0] - from[0], dy = to[1] - from[1];
    arrowMesh.position.copy(P((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, ZT + 0.16)); arrowMesh.rotation.set(-Math.PI / 2, Math.atan2(-dx, dy), 0); arrowMesh.scale.set(1, Math.hypot(dx, dy) / 4.8 * Math.max(0.001, ease(a)), 1); } };
  // teal drain channel just outside plot 1's front edge
  const drainM = std('#9AA7B6', { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const drain = box(root, 13.3, 22.7, ROWY - 1.1, ROWY - 0.25, -0.45, -0.1, drainM);
  const drainIn = box(root, 13.5, 22.5, ROWY - 0.95, ROWY - 0.4, -0.1, -0.06, new THREE.MeshBasicMaterial(decal({ color: '#1F5F7A', toneMapped: false })), false);
  const drainApi = { pos: [18, ROWY - 0.7, 0], set(a, glow = 0) { drain.visible = drainIn.visible = a > 0.01; drain.scale.y = Math.max(0.001, ease(a)) * 0.35; drainIn.scale.y = 0.04; drainM.color.set('#9AA7B6').lerp(new THREE.Color(TEAL), 0.7 * clamp(glow)); drainM.emissiveIntensity = 0.35 * clamp(glow); } };
  resets.push(() => { beads.hide(); beadsR.hide(); slopeArrow.set(0); drainApi.set(0); });

  // ---- neighbour house on plot 2 with a flood band on the wall facing plot 1
  const nh = new THREE.Group(); B2.I.add(nh); { box(nh, XS[2] + 0.8, XS[2] + 8.2, ROWY + 1.5, ROWY + 9.0, ZT, ZT + 6.2, CREAM); box(nh, XS[2] + 0.5, XS[2] + 8.5, ROWY + 1.2, ROWY + 9.3, ZT + 6.2, ZT + 6.7, CREAM2);
    const win = std('#2E3B4A', { roughness: 0.3 }); box(nh, XS[2] + 2.0, XS[2] + 4.2, ROWY + 1.42, ROWY + 1.5, ZT + 3.0, ZT + 4.8, win); box(nh, XS[2] + 5.4, XS[2] + 7.0, ROWY + 1.42, ROWY + 1.5, ZT + 0.2, ZT + 4.4, std('#8A5A3A')); }
  const floodM = new THREE.MeshBasicMaterial(decal({ color: '#4FA3D9', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const flood = box(nh, XS[2] + 0.9, XS[2] + 8.1, ROWY + 1.36, ROWY + 1.40, ZT, ZT + 1, floodM, false); flood.renderOrder = 6;
  const floodLine = box(nh, XS[2] + 0.9, XS[2] + 8.1, ROWY + 1.30, ROWY + 1.35, ZT, ZT + 0.12, new THREE.MeshBasicMaterial(decal({ color: '#BFE6FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })), false);
  const neighbour = { set(p) { nh.visible = p > 0.01; nh.scale.set(1, Math.max(0.001, backOut(p)), 1); },
    flood(h, a = 1) { flood.visible = floodLine.visible = a > 0.01 && h > 0.01; setBox(flood, XS[2] + 0.9, XS[2] + 8.1, ROWY + 1.36, ROWY + 1.40, ZT, ZT + 2.2 * h); floodM.opacity = 0.55 * clamp(a);
      setBox(floodLine, XS[2] + 0.9, XS[2] + 8.1, ROWY + 1.30, ROWY + 1.35, ZT + 2.2 * h - 0.07, ZT + 2.2 * h + 0.07); floodLine.material.opacity = 0.9 * clamp(a); }, wall: [XS[2] + 3.0, ROWY + 1.3, ZT + 2.6] };
  resets.push(() => { neighbour.set(0); neighbour.flood(0, 0); });

  // ---- filling soil: a falling mound that spreads into a layer on plot 1
  const SOIL = std('#8A6244', { roughness: 1 }); const mound = new THREE.Mesh(CONE, SOIL); mound.castShadow = true; P1.I.add(mound);
  const layer = box(P1.I, 13.6, 22.4, ROWY + 0.1, ROWY + 13.9, ZT, ZT + 0.5, SOIL); const clods = ballPool(P1.I, 12, '#7A553A', 1, false);
  const fill = { set(drop, spread) { const d = clamp(drop), s = clamp(spread); mound.visible = d > 0.01 && s < 0.98; const h = lerp(2.6, 0.2, ease(s)), r = lerp(2.2, 4.5, ease(s));
      mound.scale.set(r, h, r); mound.position.copy(P(18, 20, ZT + h / 2 + 6 * (1 - ease(d)))); layer.visible = s > 0.02; setBox(layer, 13.6, 22.4, ROWY + 0.1, ROWY + 13.9, ZT, ZT + 0.45 * ease(s));
      clods.hide(); if (d > 0.01 && d < 0.99) for (let i = 0; i < 12; i++) clods.put(i, [18 + 2.2 * Math.cos(i * 2.4), 20 + 2.2 * Math.sin(i * 2.4), ZT + 1 + 7 * (1 - d) * (0.6 + 0.4 * ((i * 0.37) % 1))], 0.28); } };
  resets.push(() => fill.set(0, 0));

  // ---- a small car on the stem road + two headlight cones towards plot 1's gate
  const car = new THREE.Group(); add(car); { box(car, -0.9, 0.9, -1.5, 1.5, 0.2, 1.0, std('#B8C4D2', { roughness: 0.4 })); box(car, -0.8, 0.8, -0.7, 0.9, 1.0, 1.6, std('#2E3B4A', { roughness: 0.3 }));
    [[-0.85, -0.9], [0.85, -0.9], [-0.85, 0.9], [0.85, 0.9]].forEach(([x, y]) => { const w = new THREE.Mesh(CYL, METAL); w.rotation.z = Math.PI / 2; w.scale.set(0.3, 0.14, 0.3); w.position.copy(P(x, y, 0.3)); car.add(w); }); }
  const lampM = new THREE.MeshBasicMaterial({ color: '#FFF2C0', toneMapped: false }); [-0.55, 0.55].forEach((x) => { const l = new THREE.Mesh(SPH, lampM); l.scale.setScalar(0.18); l.position.copy(P(x, 1.52, 0.7)); car.add(l); });
  const coneM = new THREE.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const cones = [-0.55, 0.55].map(() => { const c = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 24, 1, true), coneM); c.renderOrder = 11; add(c); return c; });
  const headlights = { set(a, carY = 0, sweep = 0, glare = 0) { car.visible = a > 0.01; car.position.copy(P(18, carY, -0.06)); cones.forEach((c, i) => { c.visible = glare > 0.01; if (!c.visible) return; const sx = 18 + (i ? 0.55 : -0.55);
      const A = [sx, carY + 1.6, 0.7], B = [18 + sweep * 3 + (i ? 1.2 : -1.2), ROWY + 2.5, 1.2]; const AV = P(...A), BV = P(...B), d = BV.clone().sub(AV), L = d.length();
      c.position.copy(AV).add(BV).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(Y, d.normalize().negate()); c.scale.set(1.9, L, 1.9); }); coneM.opacity = 0.32 * clamp(glare); } };
  resets.push(() => headlights.set(0));

  // ---- arrows (light / air), dust puffs
  const arrows = arrowPool(root, 12); const dust = ballPool(root, 18, '#C7BBAA', 0.6);
  const puffs = { set(a, t, x0 = -1.0, y0 = 14, y1 = 30) { dust.hide(); if (a <= 0.01) return; dust.m.opacity = 0.6 * clamp(a); for (let i = 0; i < 18; i++) { const ph = (t * 0.3 + i / 18) % 1;
      dust.put(i, [x0 + 1.4 + 3.5 * ph + 0.6 * Math.sin(i * 1.3), lerp(y0, y1, ((i * 0.43) % 1)), 0.5 + 1.8 * ph], (0.35 + 0.3 * ((i * 0.71) % 1)) * Math.sin(Math.PI * ph) * clamp(a * 1.5)); } } };
  resets.push(() => { arrows.hide(); dust.hide(); });

  // ================= CHECK PROPS =================
  // SAMPLE document cards: five upright cards fanned on a low base; state per card: 0 blank, 1 ticked (teal), 2 grey "ask your advocate", 3 orange (current)
  const DOCS = ['TITLE', 'LAND USE', 'LAYOUT', 'KHATA', 'CONVERSION'];
  const docCache = {}; const docTex = (i, st) => { const k = i + '|' + st; if (docCache[k]) return docCache[k]; docCache[k] = tex(512, 680, (x) => {
    x.fillStyle = st === 2 || st === 4 ? '#C9CDD2' : '#FBF6EE'; x.beginPath(); x.roundRect(0, 0, 512, 680, 26); x.fill(); x.strokeStyle = st === 1 ? TEAL : st === 3 ? ORANGE : st === 4 ? RED : 'rgba(90,70,50,0.35)'; x.lineWidth = 14; x.beginPath(); x.roundRect(8, 8, 496, 664, 22); x.stroke();
    x.fillStyle = 'rgba(60,45,35,0.9)'; x.font = '800 44px Inter, Arial'; x.textAlign = 'center'; x.letterSpacing = '4px'; x.fillText(DOCS[i], 256, 96); x.letterSpacing = '0px';
    x.fillStyle = 'rgba(80,65,50,0.22)'; for (let r = 0; r < 7; r++) x.fillRect(64, 150 + r * 46, r % 3 === 2 ? 240 : 384, 14);
    x.save(); x.translate(256, 560); x.rotate(-0.18); x.strokeStyle = 'rgba(217,58,43,0.55)'; x.lineWidth = 6; x.strokeRect(-130, -38, 260, 76); x.fillStyle = 'rgba(217,58,43,0.6)'; x.font = '800 46px Inter, Arial'; x.letterSpacing = '6px'; x.fillText('SAMPLE', 4, 16); x.restore();
    if (st === 1 || st === 3) { x.strokeStyle = st === 1 ? TEAL : ORANGE; x.lineWidth = 30; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(170, 330); x.lineTo(236, 400); x.lineTo(356, 250); x.stroke(); }
    if (st === 4) { x.fillStyle = RED; x.font = '700 260px Cormorant, Georgia'; x.fillText('?', 256, 420); }
    if (st === 2) { x.fillStyle = '#3E4652'; x.font = '700 58px Cormorant, Georgia'; x.fillText('ask your', 256, 330); x.fillText('advocate', 256, 392); } }); return docCache[k]; };
  const docsG = new THREE.Group(); add(docsG); const docsI = new THREE.Group(); docsG.add(docsI); const docBase = box(docsI, -5.6, 5.6, -0.9, 0.9, 0, 0.35, std('#2A3F5C', { roughness: 0.6 }));
  const docCards = DOCS.map((_, i) => { const g = new THREE.Group(); docsI.add(g); const slab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.55, 0.12), std('#E8DFD2')); slab.castShadow = true; slab.position.y = 1.3; g.add(slab);
    const fm = new THREE.MeshBasicMaterial({ map: docTex(i, 0), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }); const face = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 2.45), fm); face.position.set(0, 1.3, 0.07); g.add(face);
    g.position.copy(P(-4.4 + i * 2.2, 0, 0.35)); g.rotation.x = -0.12; return { g, fm }; });
  const docs = { pos: [8, 5, 0], set(p, states = [0, 0, 0, 0, 0], x = 8, y = 5, rotY = 0, S = 1, n = 5) { docsG.visible = p > 0.01; docsG.position.copy(P(x, y, 0)); docsG.rotation.y = rotY; docsG.scale.setScalar(S); docs.pos = [x, y, 3.2 * S];
      docCards.forEach((c, i) => { const k = clamp(p * 5 - i * 0.8); c.g.visible = k > 0.01 && i < n; c.g.scale.set(1, Math.max(0.001, backOut(k)), 1); c.fm.map = docTex(i, states[i] || 0); }); setBox(docBase, -5.6, -5.6 + 2.24 * n, -0.9, 0.9, 0, 0.35); docBase.visible = p > 0.01; docsI.position.x = 5.6 - 1.12 * n; },
    card(i) { const v = new THREE.Vector3(0, 2.8, 0); docsG.updateMatrix(); docCards[i].g.updateMatrix(); docsI.updateMatrix(); v.applyMatrix4(docCards[i].g.matrix).applyMatrix4(docsI.matrix).applyMatrix4(docsG.matrix); return [v.x, -v.z, v.y]; } };
  resets.push(() => docs.set(0));

  // services: a tap on a stand, a drain stub with a small chamber, a small electricity pole with a wire towards plot 1
  const svc = new THREE.Group(); add(svc);
  const svcGlow = [std('#BCC6D0', { roughness: 0.3, metalness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }), std('#9AA7B6', { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }), std('#8E7A66', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 })];
  const tapG = new THREE.Group(); svc.add(tapG); { const st = new THREE.Mesh(CYL, svcGlow[0]); st.scale.set(0.16, 2.6, 0.16); st.position.y = 1.3; st.castShadow = true; tapG.add(st);
    const sp = new THREE.Mesh(CYL, svcGlow[0]); sp.rotation.x = Math.PI / 2; sp.scale.set(0.12, 0.8, 0.12); sp.position.set(0, 2.45, 0.38); tapG.add(sp); const hd = new THREE.Mesh(CYL, std('#2BB3A8', { roughness: 0.4 })); hd.scale.set(0.22, 0.14, 0.22); hd.position.set(0, 2.75, 0); tapG.add(hd);
    const pad = new THREE.Mesh(UNIT, CREAM2); pad.scale.set(1.4, 0.2, 1.4); pad.position.y = 0.1; tapG.add(pad); }
  const drG = new THREE.Group(); svc.add(drG); { const ch = new THREE.Mesh(UNIT, svcGlow[1]); ch.scale.set(1.6, 0.5, 1.6); ch.position.y = 0.25; ch.castShadow = true; drG.add(ch); const lid = new THREE.Mesh(UNIT, std('#5D6876')); lid.scale.set(1.2, 0.08, 1.2); lid.position.y = 0.53; drG.add(lid);
    const pp = new THREE.Mesh(CYL, svcGlow[1]); pp.rotation.z = Math.PI / 2; pp.scale.set(0.28, 1.6, 0.28); pp.position.set(-1.4, 0.3, 0); drG.add(pp); }
  const poleG = new THREE.Group(); svc.add(poleG); { const po = new THREE.Mesh(CYL, svcGlow[2]); po.scale.set(0.2, 8, 0.2); po.position.y = 4; po.castShadow = true; poleG.add(po);
    const arm = new THREE.Mesh(UNIT, svcGlow[2]); arm.scale.set(2.4, 0.2, 0.2); arm.position.y = 7.4; poleG.add(arm); [-1, 1].forEach((s) => { const ins = new THREE.Mesh(CYL, std('#E9EEF3')); ins.scale.set(0.12, 0.3, 0.12); ins.position.set(s, 7.65, 0); poleG.add(ins); }); }
  const wire = new THREE.Mesh(CYL, std('#2E3640')); add(wire);
  const services = { pos: [26, 6, 0], S: 1, set(p, glow = [0, 0, 0], x = 26, y = 6, S = 1.5) { svc.visible = p > 0.01; svc.position.copy(P(x, y, 0)); svc.scale.setScalar(S); services.pos = [x, y, 0]; services.S = S;
      const k = [clamp(p * 3), clamp(p * 3 - 1), clamp(p * 3 - 2)]; tapG.position.copy(P(-3, 0, 0)); drG.position.copy(P(0.4, 0.4, 0)); poleG.position.copy(P(3.6, -0.2, 0));
      [tapG, drG, poleG].forEach((g, i) => { g.visible = k[i] > 0.01; g.scale.set(1, Math.max(0.001, backOut(k[i])), 1); svcGlow[i].emissiveIntensity = 0.55 * clamp(glow[i]); });
      wire.visible = k[2] > 0.95; if (wire.visible) between(wire, [x + 3.6 * S, y - 0.2 * S, 7.5 * S], [20.5, ROWY + 1.2, 2.6], 0.05); },
    tap: () => [services.pos[0] - 3 * services.S, services.pos[1], 3.2 * services.S], drain: () => [services.pos[0] + 0.4 * services.S, services.pos[1] + 0.4 * services.S, 1.0 * services.S], pole: () => [services.pos[0] + 3.6 * services.S, services.pos[1] - 0.2 * services.S, 8.4 * services.S] };
  resets.push(() => services.set(0));

  // soil core: a layered cylinder that rises out of the ground; the dark band can glow orange
  const coreG = new THREE.Group(); add(coreG); const bandM = std('#2C2622', { roughness: 0.9, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const LAY = [['#C8A27A', 0, 1.0], ['#8C6A4E', 1.0, 2.1], ['#2C2622', 2.1, 4.0], ['#A88866', 4.0, 5.2]];   // from the top down: topsoil, brown, dark band, lower
  const coreParts = LAY.map(([c, a, b], i) => { const m = i === 2 ? bandM : std(c, { roughness: 0.9 }); const me = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 28), m); me.castShadow = true; coreG.add(me); return { me, a, b }; });
  const soilCore = { pos: [9, 5, 0], set(p, glow = 0, x = 9, y = 5, S = 1) { coreG.visible = p > 0.01; coreG.position.copy(P(x, y, 0)); coreG.scale.setScalar(S); soilCore.pos = [x, y, 5.6 * S]; const rise = 5.2 * ease(p);
      coreParts.forEach(({ me, a, b }) => { const z1 = rise - a, z0 = Math.max(0, rise - b); me.visible = z1 > 0.02; if (!me.visible) return; me.scale.set(1.15, Math.max(0.001, z1 - z0), 1.15); me.position.y = (z0 + z1) / 2; });
      bandM.emissiveIntensity = 0.7 * clamp(glow); bandM.color.set('#2C2622').lerp(new THREE.Color('#5A3A22'), 0.5 * clamp(glow)); }, band: () => [soilCore.pos[0], soilCore.pos[1], 2.0] };
  resets.push(() => soilCore.set(0));

  // high-tension line: two lattice-like towers + three sagging wires over plot 3 (red tint for the mistake)
  const htM = std('#AEB8C4', { roughness: 0.5, metalness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0 }), wireM = std('#3A4250', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  const towers = [[45, 3], [45, 36]].map(([x, y]) => { const g = new THREE.Group(); add(g); g.position.copy(P(x, y, 0));
    [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].forEach(([dx, dy]) => { const l = new THREE.Mesh(CYL, htM); between(l, [dx * 1.4, dy * 1.4, 0], [dx * 0.3, dy * 0.3, 14], 0.12); l.castShadow = true; g.add(l); });
    [5, 9.5, 13].forEach((z, k) => { const arm = new THREE.Mesh(UNIT, htM); arm.scale.set(k === 2 ? 3 : 5.4, 0.25, 0.3); arm.position.copy(P(0, 0, z)); g.add(arm); }); return g; });
  const WIRES = [[-2.5, 9.3], [2.5, 9.3], [0, 12.8]]; const wireSeg = WIRES.map(() => Array.from({ length: 10 }, () => { const m = new THREE.Mesh(CYL, wireM); add(m); return m; }));
  const htline = { set(p, red = 0) { const k = ease(p); towers.forEach((g) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, k), 1); }); htM.emissiveIntensity = 0.45 * clamp(red); wireM.emissiveIntensity = 0.8 * clamp(red); wireM.color.set('#3A4250').lerp(new THREE.Color(RED), clamp(red));
      WIRES.forEach(([dx, z], w) => wireSeg[w].forEach((m, i) => { m.visible = p > 0.95; if (!m.visible) return; const f = (u) => [45 + dx, lerp(3, 36, u), z * k - 2.2 * Math.sin(Math.PI * u)]; between(m, f(i / 10), f((i + 1) / 10), 0.07); })); },
    mid: [45, 20, 9] };
  resets.push(() => htline.set(0));

  // ================= PRIORITY TOWER + ADVANCE BOARD =================
  const blockTex = {}; const btex = (k, label, l2, accent, glow) => { const key = k + glow; if (blockTex[key]) return blockTex[key]; blockTex[key] = tex(1024, 320, (x) => {
    x.fillStyle = glow ? '#3B1C0C' : NAVYB; x.fillRect(0, 0, 1024, 320); x.strokeStyle = accent; x.lineWidth = 14; x.strokeRect(7, 7, 1010, 306); x.fillStyle = accent; x.fillRect(60, 70, 12, 180);
    x.textBaseline = 'middle'; x.fillStyle = '#FFFFFF'; let fs = 104; x.font = `700 ${fs}px Cormorant, Georgia`; while (fs > 50 && x.measureText(label).width > 860) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; } x.fillText(label, 110, l2 ? 125 : 165); if (l2) { x.fillStyle = 'rgba(255,255,255,0.78)'; x.font = '800 40px Inter, Arial'; x.letterSpacing = '6px'; x.fillText(l2, 114, 228); x.letterSpacing = '0px'; } }); return blockTex[key]; };
  const BLOCKS = [['base', 'Papers · safety', 'FIRST', TEAL, 9.0], ['mid', 'Access · drainage · water', 'NEXT', '#8FB3DA', 8.0], ['top', 'Tradition', 'THEN', ORANGE, 6.6]];
  const towerG = new THREE.Group(); add(towerG);
  const blocks = BLOCKS.map(([k, , , , w], i) => { const g = new THREE.Group(); towerG.add(g); const m = std('#1A3352', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, 3.0), m); b.castShadow = b.receiveShadow = true; b.position.y = 1.1; g.add(b);
    const fm = new THREE.MeshBasicMaterial({ toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }); const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, 2.0), fm); face.position.set(0, 1.1, 1.56); g.add(face); return { g, m, fm, w }; });
  const tower = { pos: [18, 4, 0], set(p, glowTop = 0, x = 18, y = 4, rotY = 0, S = 1) { towerG.visible = p > 0.01; towerG.position.copy(P(x, y, 0)); towerG.rotation.y = rotY; towerG.scale.setScalar(S); tower.pos = [x, y, 7 * S];
      blocks.forEach((b, i) => { const k = clamp(p * 3 - i); const [kk, label, l2, accent] = BLOCKS[i]; b.g.visible = k > 0.01; b.g.position.y = 2.25 * i + 5 * (1 - ease(k)); b.fm.map = btex(kk, label, l2, accent, i === 2 && glowTop > 0.5);
        b.m.color.set('#1A3352').lerp(new THREE.Color('#F08A2A'), i === 2 ? clamp(glowTop) : 0); b.m.emissiveIntensity = i === 2 ? 0.12 * clamp(glowTop) : 0; b.fm.needsUpdate = true; }); },
    block(i) { return [tower.pos[0], tower.pos[1], (2.25 * i + 1.1) * towerG.scale.x]; } };
  resets.push(() => tower.set(0));

  // advance board with a lock + two small cards (consultant, advocate) that turn teal
  const advTex = {}; const atex = (open) => { if (advTex[open]) return advTex[open]; advTex[open] = tex(1024, 640, (x) => { x.fillStyle = NAVYB; x.beginPath(); x.roundRect(0, 0, 1024, 640, 48); x.fill(); x.strokeStyle = open ? TEAL : 'rgba(143,179,218,0.6)'; x.lineWidth = 10; x.beginPath(); x.roundRect(10, 10, 1004, 620, 42); x.stroke();
    x.fillStyle = open ? TEAL : '#8FB3DA'; x.font = '800 48px Inter, Arial'; x.letterSpacing = '8px'; x.textBaseline = 'middle'; x.fillText('BEFORE ANY MONEY', 90, 110); x.letterSpacing = '0px';
    x.fillStyle = '#FFFFFF'; x.font = '700 120px Cormorant, Georgia'; x.fillText('Advance', 90, 260); x.fillStyle = 'rgba(255,255,255,0.75)'; x.font = '700 64px Cormorant, Georgia'; x.fillText(open ? 'ready when both say yes' : 'locked until both check', 90, 380);
    const lx = 820, ly = 300; x.strokeStyle = open ? TEAL : '#C9CDD2'; x.lineWidth = 22; x.beginPath(); if (open) x.arc(lx - 50, ly - 40, 56, Math.PI, 0); else x.arc(lx, ly - 40, 56, Math.PI, 0); x.stroke(); x.fillStyle = open ? TEAL : '#C9CDD2'; x.beginPath(); x.roundRect(lx - 85, ly - 40, 170, 140, 18); x.fill();
    x.fillStyle = NAVYB; x.beginPath(); x.arc(lx, ly + 20, 16, 0, 7); x.fill(); x.fillRect(lx - 6, ly + 20, 12, 40); }); return advTex[open]; };
  const whoTex = {}; const wtex = (who, on) => { const k = who + on; if (whoTex[k]) return whoTex[k]; whoTex[k] = tex(640, 400, (x) => { x.fillStyle = on ? '#0F3B3A' : NAVYB; x.beginPath(); x.roundRect(0, 0, 640, 400, 36); x.fill(); x.strokeStyle = on ? TEAL : 'rgba(143,179,218,0.5)'; x.lineWidth = 12; x.beginPath(); x.roundRect(8, 8, 624, 384, 30); x.stroke();
    x.fillStyle = on ? TEAL : '#8FB3DA'; x.font = '800 36px Inter, Arial'; x.letterSpacing = '6px'; x.textBaseline = 'middle'; x.fillText(on ? 'CHECKED' : 'ON SITE', 60, 90); x.letterSpacing = '0px'; x.fillStyle = '#FFFFFF'; x.font = '700 92px Cormorant, Georgia'; x.fillText(who, 60, 220);
    if (on) { x.strokeStyle = TEAL; x.lineWidth = 22; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(470, 300); x.lineTo(510, 340); x.lineTo(580, 260); x.stroke(); } }); return whoTex[k]; };
  function mkBoard(w, h, legs = 1.6) { const g = new THREE.Group(); add(g); const fm = new THREE.MeshBasicMaterial({ toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.22), std('#0E1F36', { roughness: 0.6 })); slab.position.y = legs + h / 2; slab.castShadow = true; g.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); face.position.set(0, legs + h / 2, 0.17); g.add(face);
    if (legs > 0) [-w / 2 + 0.5, w / 2 - 0.5].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs + 0.2, 0.22), METAL); l.position.set(x, legs / 2, -0.05); l.castShadow = true; g.add(l); });
    return { g, fm, h, legs, place(p, x, y, rotY, S, map) { g.visible = p > 0.01; g.position.copy(P(x, y, 0)); g.rotation.y = rotY; g.scale.set(S, S * Math.max(0.001, backOut(p)), S); if (map) fm.map = map; } }; }
  const advB = mkBoard(6.4, 4.0), conB = mkBoard(3.2, 2.0, 1.0), advoB = mkBoard(3.2, 2.0, 1.0);
  const advance = { pos: [18, 4, 6], set(p, con = 0, adv = 0, x = 18, y = 4, rotY = 0, S = 1) { advance.pos = [x, y, 6 * S]; const open = con > 0.5 && adv > 0.5; advB.place(p, x, y, rotY, S, atex(open));
      const c = Math.cos(rotY), s = Math.sin(rotY); const off = (dx, dy) => [x + dx * c + dy * s, y - (-dx * s + dy * c)];
      const a = off(-5.6 * S, 1.0), b = off(5.6 * S, 1.0); conB.place(clamp(p * 2 - 0.4), a[0], a[1], rotY + 0.12, S, wtex('Consultant', con > 0.5)); advoB.place(clamp(p * 2 - 0.7), b[0], b[1], rotY - 0.12, S, wtex('Advocate', adv > 0.5)); } };
  resets.push(() => advance.set(0));

  // ---- signboards + a SAMPLE layout board (road dashed → solid) + the 3D checklist board
  function signTex(kicker, l1, l2, accent) { return tex(1024, 576, (x) => { x.fillStyle = NAVYB; x.beginPath(); x.roundRect(0, 0, 1024, 576, 48); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 556, 42); x.stroke();
    x.fillStyle = accent; x.fillRect(80, 92, 10, 380); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = accent; x.font = '800 46px Inter, Arial'; x.letterSpacing = '8px'; x.fillText(kicker, 130, 140); x.letterSpacing = '0px';
    let fs = 92; x.font = `700 ${fs}px Cormorant, Georgia`; while (fs > 56 && Math.max(x.measureText(l1).width, l2 ? x.measureText(l2).width : 0) > 840) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; }
    x.fillStyle = '#FFFFFF'; x.fillText(l1, 128, 270); if (l2) x.fillText(l2, 128, 390); }); }
  const SIGNDEF = { engineer: ['BEFORE YOU BUY', 'Engineer first', 'filling and foundations', TEAL], consultant: ['EACH CASE', 'Let your consultant', 'see the actual site', ORANGE],
    dc: ['FARMLAND?', 'Our DC conversion video', 'explains how', TEAL], architect: ['IRREGULAR PLOT?', 'Ask your architect', 'to sketch the buildable area', TEAL], exact: ['YOUR EXACT SHAPE', 'Ask your consultant', 'not a general chart', ORANGE] };
  const signCache = {}; const signMap = (k) => signCache[k] || (signCache[k] = signTex(...SIGNDEF[k]));
  const sb1 = mkBoard(6.4, 3.6), sb2 = mkBoard(6.4, 3.6);
  const sign = { pos: [0, 0, 0], set(p, kind = 'engineer', x = 30, y = 4, rotY = 0, S = 1.4) { sb1.place(p, x, y, rotY, S, p > 0.01 ? signMap(kind) : null); sign.pos = [x, y, S * (1.6 + 3.6)]; } };
  const sign2 = { pos: [0, 0, 0], set(p, kind = 'dc', x = 30, y = 4, rotY = 0, S = 1.4) { sb2.place(p, x, y, rotY, S, p > 0.01 ? signMap(kind) : null); sign2.pos = [x, y, S * (1.6 + 3.6)]; } };
  const layCache = {}; const layTex = (solid) => { if (layCache[solid]) return layCache[solid]; layCache[solid] = tex(1024, 768, (x) => { x.fillStyle = '#FBF6EE'; x.beginPath(); x.roundRect(0, 0, 1024, 768, 40); x.fill();
    x.strokeStyle = 'rgba(90,70,50,0.35)'; x.lineWidth = 8; x.beginPath(); x.roundRect(10, 10, 1004, 748, 34); x.stroke(); x.fillStyle = 'rgba(60,45,35,0.85)'; x.font = '800 40px Inter, Arial'; x.letterSpacing = '6px'; x.fillText('LAYOUT · SAMPLE', 70, 84); x.letterSpacing = '0px';
    x.fillStyle = '#E6D3B4'; x.strokeStyle = 'rgba(90,70,50,0.5)'; x.lineWidth = 4; [[120, 300], [300, 300], [480, 300], [660, 300], [120, 520], [300, 520], [480, 520], [660, 520]].forEach(([a, b]) => { x.fillRect(a, b, 150, 150); x.strokeRect(a, b, 150, 150); });
    x.fillStyle = '#FF8A4C'; x.fillRect(300, 300, 150, 150); x.lineWidth = 26; x.strokeStyle = solid ? '#5A6270' : 'rgba(90,98,112,0.8)'; x.setLineDash(solid ? [] : [34, 26]); x.beginPath(); x.moveTo(90, 490); x.lineTo(950, 490); x.stroke();
    x.strokeStyle = 'rgba(150,130,110,0.7)'; x.lineWidth = 12; x.setLineDash([18, 22]); x.beginPath(); x.moveTo(860, 300); x.lineTo(860, 690); x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(80,65,50,0.8)'; x.font = '700 40px Cormorant, Georgia'; x.fillText(solid ? 'public road · on record' : 'road?', 120, 250); x.fillText('path', 880, 720);
    if (solid) { x.strokeStyle = TEAL; x.lineWidth = 26; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(830, 170); x.lineTo(870, 215); x.lineTo(950, 120); x.stroke(); }
    x.save(); x.translate(780, 92); x.rotate(-0.12); x.strokeStyle = 'rgba(217,58,43,0.6)'; x.lineWidth = 5; x.strokeRect(-110, -34, 220, 66); x.fillStyle = 'rgba(217,58,43,0.65)'; x.font = '800 40px Inter, Arial'; x.textAlign = 'center'; x.fillText('SAMPLE', 0, 14); x.restore(); }); return layCache[solid]; };
  const layB = mkBoard(6.4, 4.8);
  const layout = { pos: [0, 0, 0], set(p, solid = 0, x = 30, y = 4, rotY = 0, S = 1.4) { layB.place(p, x, y, rotY, S, p > 0.01 ? layTex(solid > 0.5 ? 1 : 0) : null); layout.pos = [x, y, S * (1.6 + 4.8)]; } };
  const CHECK = ['Shape', 'Slope and water', 'Road', 'Papers first', 'Consultant before advance'];
  const checkTex = []; const checkFor = (n) => { if (checkTex[n]) return checkTex[n]; checkTex[n] = tex(1024, 1024, (x) => { x.fillStyle = NAVYB; x.beginPath(); x.roundRect(0, 0, 1024, 1024, 56); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 1004, 50); x.stroke();
    x.textBaseline = 'middle'; x.fillStyle = ORANGE; x.font = '800 48px Inter, Arial'; x.letterSpacing = '8px'; x.fillText('PLOT CHECKLIST', 90, 120); x.letterSpacing = '0px';
    CHECK.forEach((s, i) => { const y = 260 + i * 158, on = i < n; x.globalAlpha = on ? 1 : 0.28; x.strokeStyle = on ? (i === n - 1 ? ORANGE : TEAL) : '#8FB3DA'; x.lineWidth = 16; x.lineCap = 'round'; x.lineJoin = 'round';
      x.beginPath(); if (on) { x.moveTo(96, y); x.lineTo(124, y + 30); x.lineTo(176, y - 36); } else { x.arc(136, y, 30, 0, 7); } x.stroke(); x.fillStyle = '#FFFFFF'; let fs = 84; x.font = `700 ${fs}px Cormorant, Georgia`; while (x.measureText(s).width > 740) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; } x.fillText(s, 230, y + 4); x.globalAlpha = 1; }); }); return checkTex[n]; };
  const chkB = mkBoard(6.0, 6.0);
  const board = { pos: [0, 0, 0], set(p, n = 0, x = 30, y = 4, rotY = 0, S = 1.3) { chkB.place(p, x, y, rotY, S, p > 0.01 ? checkFor(Math.max(0, Math.min(5, n))) : null); board.pos = [x, y, S * (1.6 + 6)]; } };
  resets.push(() => { sign.set(0); sign2.set(0); layout.set(0); board.set(0); });

  // ---- compass rose on a round pedestal beside the tile (left side). Road side = NORTH → north angle −π/2.
  const ped = new THREE.Group(); add(ped); const CX = -13.5, CY = 20;
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 2.4, 64), std('#F2B88A', { roughness: 0.5 })); cyl.position.y = -1.2 - 0.35; cyl.castShadow = cyl.receiveShadow = true; ped.add(cyl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: '#9CC4F0', toneMapped: false })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.33; ped.add(rim); }
  const rose = compassRose((x, y, z) => new THREE.Vector3(0, z, 0), [0, 0], 5.6, { letterR: 0.72, letterSize: 0.36 }); rose.g.position.set(0, -0.3, 0); ped.add(rose.g);
  ped.position.copy(P(CX, CY, 0)); const NORTH = -Math.PI / 2;
  const compass = { pos: [CX, CY, 0.5], NORTH, set(p) { ped.visible = p > 0.01; const e = ease(p); ped.position.copy(P(CX, CY, -9 * (1 - e))); rose.set(clamp(p * 1.4 - 0.3)); }, north(spin = 0) { rose.setNorth(NORTH); rose.rotate(spin); } };
  resets.push(() => { compass.set(1); compass.north(0); });

  const cams = {
    wide: { s: 12.5, yaw: -0.32, pitch: 0.95, tx: 1080, ty: 600, fx: 24, fy: 20, fz: 1 },
    row: { s: 15, yaw: -0.25, pitch: 0.9, tx: 1100, ty: 600, fx: 30, fy: 19, fz: 1 },
    plot1: { s: 48, yaw: -0.45, pitch: 0.85, tx: 1150, ty: 600, fx: 18, fy: 19, fz: 1 },
    compass: { s: 24, yaw: -0.35, pitch: 0.95, tx: 1100, ty: 600, fx: -6, fy: 20, fz: 1 },
    front: { s: 35, yaw: -0.3, pitch: 0.85, tx: 1150, ty: 620, fx: 18, fy: 8, fz: 2 } };

  const KIT = { root, W, ZT, ROWY, XS, plots, P1, widen, buildable, rooms, water4, roads, gate: gateApi, beads, beadsR, flow, slopeArrow, drain: drainApi, neighbour, fill, headlights, arrows, puffs,
    docs, services, soilCore, htline, tower, advance, sign, sign2, layout, board, compass, cams, TEAL, RED, ORANGE,
    reset() { resets.forEach((f) => f()); } };
  KIT.reset(); return KIT;
}
