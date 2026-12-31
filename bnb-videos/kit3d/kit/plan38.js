// Y38 kit · 40x60 house plan — best layout ideas (generic examples) on the BNB tile. Two houses on ONE plot, switched per chapter:
//   A = a wide single-floor spread (rooms side by side along the 40 ft front, a dark middle hall, kitchen on a side wall with a door to a back yard),
//   B = a duplex on a smaller footprint (orange stair block beside the living room as the hinge, elders' room below, bedrooms + family lounge upstairs,
//       bathrooms stacked), with the open ground given jobs (front lawn + sit-out, two cars + scooters behind a swing gate, back utility yard with a drying
//       line, a tree with a dashed clearance ring, rain arrows to a teal soak pit).
// Copies helpers from kit/plan28.js (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Other props (all 3D): dimension bars (40 / 60), four setback strips, buildable area glow + dashed line, a translucent "total built area" block,
// two room blocks that slide from one-behind-the-other to side by side, A: front window glow zones, kitchen glow + back yard, dark middle + skylights,
// red long walk → teal short walk, foundation strip + roof slab glow; B: footprint slab that shrinks from A's to B's, lawn that spreads, stair light
// shaft through a skylight, dashed upper-floor ghost (+ a second faint ghost for a future floor), bath stack + pipe, columns + footings;
// an oversized room block (red → shrinks) that frees teal pieces (skylight, storage wall, sit-out); the "fighting for the same corner" clash
// (lawn patch + car + extension ghost) that spreads out; a thin → designed footing; 3D boards (canvas face on a thin rounded slab, 0.2 proud + polygonOffset).
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (40×60).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 20, z, 30 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', SKY = '#9CC4F0', LAWN = '#5F8C4C';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const SH = 5.9;   // storey height of the duplex (upper slab bottom sits above the ground-floor wall caps: no coplanar faces)

// ---- A: wide single-floor spread (generic example). foot = buildable area (the margins stand for the setbacks: illustrative, never labelled)
export const PLAN38A = {
  name: '40x60 single-floor spread (Y38 generic example)', plot: [40, 60], foot: [4, 12, 36, 52], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [4, 12, 22, 24], floor: 'wood', color: '#CFA77C' },
    { n: 'Bedroom', r: [22, 12, 36, 24], floor: 'wood', color: '#D6B892' },
    { n: 'Dining', r: [4, 24, 14, 38], floor: 'wood', color: '#D2B48F' },
    { n: 'Hall', r: [14, 24, 26, 38], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Bedroom', r: [26, 24, 36, 38], floor: 'wood', color: '#D9BC96' },
    { n: 'Kitchen', r: [4, 38, 14, 52], floor: 'tile', color: '#E7E1D6' },
    { n: 'Bath', r: [14, 38, 19, 45], floor: 'tile', color: '#D2DFE0' },
    { n: 'Store', r: [14, 45, 19, 52], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Bedroom', r: [19, 38, 30, 52], floor: 'wood', color: '#D6B892' },
    { n: 'Bath', r: [30, 38, 36, 45], floor: 'tile', color: '#D2DFE0' },
    { n: 'Store', r: [30, 45, 36, 52], floor: 'concrete', color: '#D9D2C6' }],
  walls: [[4, 12, 11, 12, -1], [14, 12, 36, 12, -1], [36, 12, 36, 52, -1], [36, 52, 10.5, 52, -1], [8, 52, 4, 52, -1], [4, 52, 4, 12, -1],
    [22, 12, 22, 16, 1], [22, 18.5, 22, 24, 1], [22, 24, 36, 24, 1],
    [4, 24, 8, 24, 2], [11, 24, 14, 24, 2], [14, 24, 14, 28, 2], [14, 34, 14, 38, 2],
    [26, 24, 26, 30, 4], [26, 32.5, 26, 38, 4],
    [4, 38, 8, 38, 5], [11, 38, 14, 38, 5], [14, 38, 14, 52, 5],
    [14, 38, 15, 38, 6], [17.5, 38, 19, 38, 6], [19, 38, 19, 52, 6], [14, 45, 19, 45, 7],
    [19, 38, 21, 38, 8], [23.5, 38, 30, 38, 8], [30, 38, 30, 52, 8],
    [30, 38, 31, 38, 9], [33.5, 38, 36, 38, 9], [30, 45, 36, 45, 10]],
  doors: [[11, 12, 3, 0], [22, 16, 2.5, 1.5708], [26, 30, 2.5, 1.5708], [15, 38, 2.5, 0], [21, 38, 2.5, 0], [31, 38, 2.5, 0], [8, 52, 2.5, 0]],
  windows: [[5, 12, 10, 12], [15, 12, 21, 12], [25, 12, 33, 12], [4, 27, 4, 35], [4, 41, 4, 49], [36, 27, 36, 35], [36, 40, 36, 43], [22, 52, 28, 52], [11, 52, 13, 52]],
  furniture: [
    { room: 0, type: 'rug', x: 13, y: 18, w: 7, d: 5 }, { room: 0, type: 'sofa', x: 13, y: 21.4, w: 7, d: 2.4, rot: 180 }, { room: 0, type: 'coffeeTable', x: 13, y: 18 },
    { room: 0, type: 'tvUnit', x: 13, y: 13.4, w: 4.5, d: 1 },
    { room: 1, type: 'bed', x: 29.5, y: 19.6, w: 5.4, d: 6.4, rot: 180 }, { room: 1, type: 'wardrobe', x: 34.9, y: 16, w: 3.6, d: 1.5, rot: -90 },
    { room: 2, type: 'dining', x: 9, y: 31, w: 4, d: 2.6, rot: 90 },
    { room: 4, type: 'bed', x: 31.5, y: 31, w: 5.4, d: 6.4, rot: -90 },
    { room: 5, type: 'counter', x: 5.3, y: 45, w: 9, d: 2, rot: 90 },
    { room: 6, type: 'basin', x: 18.1, y: 41 }, { room: 6, type: 'wc', x: 15.2, y: 43.6, rot: 90 },
    { room: 8, type: 'bed', x: 24.5, y: 47.6, w: 5.4, d: 6.4, rot: 180 }, { room: 8, type: 'wardrobe', x: 20.1, y: 43, w: 3.6, d: 1.5, rot: 90 },
    { room: 9, type: 'basin', x: 35.1, y: 41.5 }, { room: 9, type: 'wc', x: 31.2, y: 43.6, rot: 90 }],
  trees: [], hedge: [] };

// ---- B: duplex on a smaller footprint (generic example): ground floor + plan.upper[0]
const BF = [8, 14, 32, 40];
export const PLAN38B = {
  name: '40x60 duplex (Y38 generic example)', plot: [40, 60], foot: BF, wallH: 5.2, storeys: 2,
  rooms: [
    { n: 'Living', r: [8, 14, 22, 27], floor: 'wood', color: '#CFA77C' },
    { n: 'Stair', r: [22, 14, 32, 20], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Elders', r: [22, 20, 32, 27], floor: 'wood', color: '#D6B892' },
    { n: 'Dining', r: [8, 27, 17, 40], floor: 'wood', color: '#D2B48F' },
    { n: 'Kitchen', r: [17, 27, 26, 40], floor: 'tile', color: '#E7E1D6' },
    { n: 'Bath', r: [26, 27, 32, 33], floor: 'tile', color: '#D2DFE0' },
    { n: 'Store', r: [26, 33, 32, 40], floor: 'concrete', color: '#D9D2C6' }],
  walls: [[8, 14, 18, 14, -1], [21, 14, 32, 14, -1], [32, 14, 32, 40, -1], [32, 40, 22, 40, -1], [19.5, 40, 8, 40, -1], [8, 40, 8, 14, -1],
    [22, 20, 22, 22, 2], [22, 24.5, 22, 27, 2], [22, 20, 32, 20, 2], [22, 27, 32, 27, 2],
    [8, 27, 10, 27, 3], [15, 27, 17, 27, 3],
    [17, 27, 18, 27, 4], [20.5, 27, 22, 27, 4], [17, 27, 17, 31, 4], [17, 35, 17, 40, 4],
    [26, 27, 26, 28, 5], [26, 30.5, 26, 40, 5], [26, 33, 32, 33, 6]],
  doors: [[18, 14, 3, 0], [22, 22, 2.5, 1.5708], [26, 28, 2.5, 1.5708], [19.5, 40, 2.5, 0]],
  windows: [[10, 14, 16, 14], [24, 14, 30, 14], [8, 17, 8, 24], [8, 30, 8, 37], [32, 22, 32, 26], [10, 40, 15, 40]],
  furniture: [
    { room: 0, type: 'rug', x: 14, y: 20.5, w: 6, d: 5 }, { room: 0, type: 'sofa', x: 10.4, y: 20.5, w: 6, d: 2.4, rot: 90 }, { room: 0, type: 'coffeeTable', x: 14, y: 20.5 },
    { room: 0, type: 'tvUnit', x: 20.9, y: 20.5, w: 4, d: 1, rot: -90 },
    { room: 2, type: 'bed', x: 28.5, y: 23.5, w: 5.4, d: 6.4, rot: -90 },
    { room: 3, type: 'dining', x: 12.5, y: 33.5, w: 4, d: 2.6, rot: 90 },
    { room: 4, type: 'counter', x: 24.8, y: 35.5, w: 7.5, d: 2, rot: -90 },
    { room: 5, type: 'basin', x: 31.1, y: 30 }, { room: 5, type: 'wc', x: 28.5, y: 32.0 }],
  upper: [{
    foot: BF,
    rooms: [
      { n: 'Lounge', r: [8, 14, 17, 24], floor: 'wood', color: '#CFA77C' },
      { n: 'Stair', r: [22, 14, 32, 20], floor: 'concrete', color: '#D9D2C6' },
      { n: 'Bedroom', r: [22, 20, 32, 27], floor: 'wood', color: '#D6B892' },
      { n: 'Bedroom', r: [8, 24, 17, 40], floor: 'wood', color: '#D9BC96' },
      { n: 'Bedroom', r: [17, 27, 26, 40], floor: 'wood', color: '#D6B892' },
      { n: 'Bath', r: [26, 27, 32, 33], floor: 'tile', color: '#D2DFE0' },
      { n: 'Bath', r: [26, 33, 32, 40], floor: 'tile', color: '#D2DFE0' },
      { n: 'Passage', r: [17, 14, 22, 27], floor: 'concrete', color: '#D9D2C6' }],
    walls: [[8, 14, 32, 14, -1], [32, 14, 32, 40, -1], [32, 40, 8, 40, -1], [8, 40, 8, 14, -1],
      [8, 24, 14, 24, 3], [17, 27, 17, 40, 3], [22, 20, 22, 22, 2], [22, 24.5, 22, 27, 2], [22, 20, 32, 20, 2], [22, 27, 32, 27, 2],
      [17, 27, 19, 27, 4], [21.5, 27, 22, 27, 4], [26, 27, 26, 40, 5], [26, 33, 32, 33, 6]],
    doors: [[14, 24, 2.5, 0], [22, 22, 2.5, 1.5708], [19, 27, 2.5, 0]],
    windows: [[9, 14, 16, 14], [24, 14, 30, 14], [8, 27, 8, 37], [32, 21, 32, 26], [10, 40, 15, 40], [19, 40, 24, 40]],
    furniture: [{ room: 0, type: 'sofa', x: 12.5, y: 22.3, w: 6, d: 2.4, rot: 180 }, { room: 0, type: 'rug', x: 12.5, y: 19, w: 5, d: 4 },
      { room: 2, type: 'bed', x: 28.5, y: 23.5, w: 5.4, d: 6.4, rot: -90 }, { room: 3, type: 'bed', x: 12.5, y: 34.5, w: 5.4, d: 6.4, rot: 180 },
      { room: 4, type: 'bed', x: 21.5, y: 35, w: 5.4, d: 6.4, rot: 180 }, { room: 5, type: 'basin', x: 31.1, y: 30 }, { room: 5, type: 'wc', x: 28.5, y: 32.0 }] }],
  trees: [], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan38() {
  const A = buildHouse(PLAN38A), B = buildHouse(PLAN38B, { storeyH: SH });
  const ov = overlays(A); const W = A.W, root = A.root; root.add(B.root); const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  [A, B].forEach((H) => H.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; }));
  A.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  // B shares A's plot: its own plot slab is never shown (no two coplanar plot tops)
  B.plot.visible = false; { const bi = B.buildIn; B.buildIn = (t, beats) => { bi(t, beats); B.plot.visible = false; }; }
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const arrowCol = (a, col) => { a.g.children.forEach((c) => { c.material.color.set(col); c.material.emissive.set(col); }); };

  // ---- build / unbuild a house by k (1 = built, 0 = gone; pure). B's upper floor can be overridden afterwards with upper(p).
  const K12 = [0.05, 0.1, 0.15, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.55, 0.6];
  const UP = B.storeys[1];
  const build = (H, k) => { H.buildIn(k, { slab: [-10, -9], shell: [0.3, 0.75], rooms: K12, door: [0.7, 0.95], window: [0.65, 0.95], landscape: [0.7, 1] }); if (H === B) { UP.slab.visible = k > 0.25; UP.slab.scale.set(1, 1, 1); } };
  const upper = (p) => { p = clamp(p); UP.rooms.forEach((r, i) => r.set(clamp(p * 1.6 - i * 0.06))); UP.walls.forEach((w) => w.set(clamp(p * 1.4 - 0.25))); UP.windows.forEach((w) => w.set(clamp(p * 2 - 1)));
    UP.doors.forEach((d) => d.set(clamp(p * 2 - 1))); UP.furniture.forEach((f) => f.set(clamp(p * 1.6 - 0.5))); UP.slab.visible = p > 0.15; UP.slab.scale.set(1, Math.max(0.001, ease(p * 3)), 1); };
  const houses = { A: { build: (k) => build(A, k), house: A }, B: { build: (k) => build(B, k), upper, house: B } };
  resets.push(() => { build(A, 1); build(B, 0); [A, B].forEach((H) => { H.glowWalls(0); H.glowWindows(0); H.storeys.forEach((S) => S.doors.forEach((d, i) => (d.open = i === 0 ? 0.35 : 0.06))); }); });

  // ---- dashed path made of small boxes (visible at 1080p). set(p, a, color) traces it.
  function dashLoop(pts, z, color = ORANGE, { dash = 0.9, gap = 0.55, w = 0.22, h = 0.1, closed = true } = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.45, transparent: true, opacity: 1 });
    const g = add(new THREE.Group()); const segs = []; const P = closed ? [...pts, pts[0]] : pts;
    for (let i = 0; i < P.length - 1; i++) { const [ax, ay, az = z] = P[i], [bx, by, bz = z] = P[i + 1]; const L = Math.hypot(bx - ax, by - ay, bz - az); const n = Math.max(1, Math.floor(L / (dash + gap)));
      for (let k = 0; k < n; k++) { const u0 = (k * (dash + gap) + gap / 2) / L, u1 = Math.min(1, u0 + dash / L); const a = W(ax + (bx - ax) * u0, ay + (by - ay) * u0, az + (bz - az) * u0), b = W(ax + (bx - ax) * u1, ay + (by - ay) * u1, az + (bz - az) * u1);
        const d = b.clone().sub(a), me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d.length()), m); me.position.copy(a).add(b).multiplyScalar(0.5); me.lookAt(me.position.clone().add(d)); g.add(me); segs.push(me); } }
    const o = { g, m, set(p, a = 1, col) { p = clamp(p); g.visible = p > 0.01 && a > 0.01; m.opacity = clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } segs.forEach((s, i) => (s.visible = (i + 0.5) / segs.length <= p)); } };
    resets.push(() => o.set(0)); return o; }
  const rectPts = ([x0, y0, x1, y1]) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const circlePts = (cx, cy, r, n = 28) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n)]);
  function zone(r, z0, z1, color, op = 0.5) { const m = glowM(color, op); const me = slab(r[0], r[1], r[2], r[3], z0, z1, m); me.renderOrder = 2;
    const o = { me, m, r, set(p, a = 1, col) { p = clamp(p); me.visible = p > 0.01 && a > 0.01; me.scale.set(1, Math.max(0.001, ease(p)), 1); me.position.y = z0 + (z1 - z0) * me.scale.y / 2; m.opacity = op * clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } } };
    resets.push(() => o.set(0)); return o; }
  // an opaque ground patch (lawn, paving) that grows from its centre
  function patch(r, z0, z1, color, rough = 0.9) { const m = std(color, { roughness: rough }); const me = slab(r[0], r[1], r[2], r[3], z0, z1, m); me.receiveShadow = true;
    const o = { me, m, set(p) { p = clamp(p); me.visible = p > 0.01; const e = Math.max(0.001, ease(p)); me.scale.set(e, 1, e); } }; resets.push(() => o.set(0)); return o; }

  // ---- 3D board: rounded slab + canvas face, on two posts; billboards to the camera (yaw only)
  function board(w, h, draw, { leg = 2.2, pos = [0, 0, 0], face = true, body = '#0B1D35', k = 1.8 } = {}) {
    const g = add(new THREE.Group()); g.position.copy(W(...pos)); const inner = new THREE.Group(); g.add(inner); const T = canvasTex(Math.round(w * 110), Math.round(h * 110));
    const b = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.3, 3, 0.12), std(body, { roughness: 0.5 })); b.position.y = leg + h / 2; b.castShadow = true; inner.add(b);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(decal({ map: T.t, toneMapped: false }))); f.position.set(0, leg + h / 2, 0.2); inner.add(f);
    [-1, 1].forEach((s) => { if (leg <= 0.05) return; const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, leg, 0.22), std('#0B1D35')); p.position.set(s * w * 0.32, leg / 2, -0.02); p.castShadow = true; inner.add(p); });
    let drawn = false; const o = { g, pos, face, cz: -1.22 + k * (leg + h / 2), set(p) { p = clamp(p); g.visible = p > 0.01; inner.scale.setScalar(Math.max(0.001, k * backOut(p)));
        if (g.visible && !drawn) { drawn = true; T.x.clearRect(0, 0, T.c.width, T.c.height); draw(T.x, T.c.width, T.c.height); T.t.needsUpdate = true; } } };
    resets.push(() => o.set(0)); if (face) faces.push(o); return o; }
  const rr = (x, X, Y, w, h, r, fill) => { x.fillStyle = fill; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
  const txt = (x, s, X, Y, size, color, font = 'Cormorant', weight = 700, align = 'left', ls = 0) => { x.font = `${weight} ${size}px "${font}", Georgia, serif`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; if (ls) x.letterSpacing = ls + 'px'; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  const paper = (x, w, h) => { rr(x, 0, 0, w, h, 26, CREAM); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); };
  const ticks = (x, items, Y0, step, size = 66) => items.forEach((s, i) => { const Y = Y0 + i * step; x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, Y); x.lineTo(92, Y + 22); x.lineTo(130, Y - 22); x.stroke(); txt(x, s, 165, Y, size, INKB); });

  // ---- dimension bars along the front edge and the left edge (on the tile margin)
  const dimM = new THREE.MeshStandardMaterial({ color: '#EEF3FA', roughness: 0.5, emissive: new THREE.Color('#EEF3FA'), emissiveIntensity: 0.3 });
  function dimBar(a, b) { const g = add(new THREE.Group()); const A0 = W(...a), B0 = W(...b), d = B0.clone().sub(A0); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), dimM); g.add(bar);
    const tk = [A0, B0].map((p) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dimM); t.position.copy(p); g.add(t); return t; });
    const o = { set(p) { p = clamp(p); g.visible = p > 0.01; const e = ease(p), L = Math.max(0.001, d.length() * e); bar.scale.z = L; bar.position.copy(A0).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); tk[1].position.copy(A0).add(d.clone().multiplyScalar(e)); } };
    resets.push(() => o.set(0)); return o; }
  const dims = { front: dimBar([0, -1.6, -0.9], [40, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 60, -0.9]) };

  // ---- setbacks + buildable area + the translucent "total built area allowed" block (two dashed levels, no figures)
  const F = PLAN38A.foot;
  const strips = { front: zone([0.45, 0.45, 39.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], 59.55], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 39.55, 59.55], 0.22, 0.3, ORANGE, 0.5), back: zone([F[0], F[3], F[2], 59.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });
  const allowM = new THREE.MeshStandardMaterial({ color: SKY, transparent: true, opacity: 0.16, roughness: 0.6, emissive: new THREE.Color(SKY), emissiveIntensity: 0.25, depthWrite: false, side: THREE.DoubleSide });
  const allowB = slab(F[0] + 0.3, F[1] + 0.3, F[2] - 0.3, F[3] - 0.3, 0.5, 11.5, allowM); allowB.renderOrder = 3;
  const allowLines = [dashLoop(rectPts([F[0] + 0.3, F[1] + 0.3, F[2] - 0.3, F[3] - 0.3]), 6.0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(rectPts([F[0] + 0.3, F[1] + 0.3, F[2] - 0.3, F[3] - 0.3]), 11.5, '#EEF3FA', { w: 0.2, h: 0.2 })];
  const allowance = { set(p, a = 1) { p = clamp(p); const v = p * clamp(a); allowB.visible = v > 0.01; allowM.opacity = 0.16 * v; const h = Math.max(0.001, ease(p)); allowB.scale.y = h; allowB.position.y = 0.5 + 11 * h / 2;
    allowLines[0].set(clamp(p * 2), v); allowLines[1].set(clamp(p * 2 - 1), v); } };
  resets.push(() => allowance.set(0));

  // ---- two room blocks that slide from one behind the other (narrow-plot habit) to side by side along the wide front
  const sbsM = std('#F1E6D4', { roughness: 0.6 }), sbsM2 = std('#E6D3B6', { roughness: 0.6 });
  const sbs = [sbsM, sbsM2].map((m) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.08), m)); b.castShadow = b.receiveShadow = true; return b; });
  const SBS0 = [[14, 13, 26, 23], [14, 24, 26, 34]], SBS1 = [[4.4, 12.4, 19.8, 23], [20.2, 12.4, 35.6, 23]];
  const sideBySide = { set(p, u = 0) { p = clamp(p); const e = ease(u); sbs.forEach((b, i) => { b.visible = p > 0.01; const r = SBS0[i].map((v, j) => v + (SBS1[i][j] - v) * e); const h = 4.6 * backOut(p);
      b.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); b.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.36 + Math.max(0.001, h) / 2)); }); }, centres: () => [0, 1] };
  resets.push(() => sideBySide.set(0));

  // ---- A props: front window glow zones (living + front bedroom), kitchen glow, back yard (A), dark middle + skylights, walks, foundation + roof glow
  const frontGlow = [zone([4.4, 12.4, 21.6, 23.6], 0.16, 0.34, '#FFD98A', 0.55), zone([22.4, 12.4, 35.6, 23.6], 0.16, 0.34, '#FFD98A', 0.55)];
  const kitchenGlow = zone([4.3, 38.3, 13.7, 51.7], 0.14, 5.3, ORANGE, 0.36);
  const yardA = zone([0.6, 52.6, 20, 59.4], 0.22, 0.32, TEAL, 0.55);
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const dark = slab(14.3, 24.3, 25.7, 37.7, 0.5, 5.0, darkM); dark.renderOrder = 3;
  const skyFrameM = std('#EEF3FA', { roughness: 0.4, emissive: new THREE.Color('#FFE2A0'), emissiveIntensity: 0.6 });
  const skyShaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const skyPatchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const SKYS = [[17, 28], [23, 28], [20, 34.5]];
  const skyG = SKYS.map(([x, y]) => { const g = add(new THREE.Group()); const fr = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.3, 2.8), skyFrameM); fr.position.copy(W(x, y, 6.1)); g.add(fr);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.9, 6, 20, 1, true), skyShaftM); sh.position.copy(W(x, y, 3.05)); sh.renderOrder = 4; g.add(sh);
    const pt = new THREE.Mesh(new THREE.CircleGeometry(1.9, 32), skyPatchM); pt.rotation.x = -Math.PI / 2; pt.position.copy(W(x, y, 0.2)); g.add(pt); return g; });
  const middle = { set(darkA, sky = 0) { darkM.opacity = 0.82 * clamp(darkA); dark.visible = darkM.opacity > 0.01; const e = ease(sky);
    skyG.forEach((g, i) => { const k = clamp(sky * 1.5 - i * 0.25); g.visible = k > 0.01; g.children[0].scale.setScalar(Math.max(0.001, backOut(k))); }); skyShaftM.opacity = 0.38 * e; skyPatchM.opacity = 0.6 * e; } };
  resets.push(() => middle.set(0, 0));
  const walkLong = dashLoop([[9, 47], [9, 37], [12, 31], [18, 27.5], [18, 20], [21, 17.3], [29, 17.3]], 0.6, RED, { closed: false, w: 0.36, h: 0.2 });
  const walkShort = dashLoop([[9, 47], [9, 37], [12, 32], [19, 31]], 0.62, TEAL, { closed: false, w: 0.36, h: 0.2 });
  const walks = { set(long, short) { walkLong.set(long, 1); walkShort.set(short, 1); } };
  const footM = new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4, transparent: true, opacity: 0.9 });
  const footG = add(new THREE.Group()); PLAN38A.walls.filter((w) => w[4] < 0).forEach(([x0, y0, x1, y1]) => { const L = Math.hypot(x1 - x0, y1 - y0) + 1.3; const m = new THREE.Mesh(new THREE.BoxGeometry(L, 0.5, 1.7), footM);
    m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, 0.2)); m.rotation.y = Math.atan2(y1 - y0, x1 - x0); footG.add(m); });
  const roofM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35, depthWrite: false });
  const roofA = slab(F[0] - 0.4, F[1] - 0.4, F[2] + 0.4, F[3] + 0.4, 5.55, 5.8, roofM); roofA.renderOrder = 3;
  const roofLine = dashLoop(rectPts([F[0] - 0.4, F[1] - 0.4, F[2] + 0.4, F[3] + 0.4]), 5.95, ORANGE, { w: 0.24, h: 0.14 });
  const spread = { set(found, roof) { footG.visible = found > 0.01; footG.scale.set(1, Math.max(0.001, ease(found)), 1); footM.opacity = 0.9 * clamp(found);
    roofA.visible = roof > 0.01; roofM.opacity = 0.34 * clamp(roof); roofA.position.y = 5.675 + (1 - ease(roof)) * 2.5; roofLine.set(clamp(roof * 1.3), clamp(roof)); roofLine.g.position.y = (1 - ease(roof)) * 2.5; } };
  resets.push(() => spread.set(0, 0));

  // ---- B props: footprint slab (A's spread → B's compact footprint), lawn, sit-out, stair block + skylight shaft, upper ghost(s), bath stack, columns
  const fpM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0.4, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3, depthWrite: false });
  const fp = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 1), fpM)); fp.renderOrder = 2;
  const footprint = { set(p, shrink = 0) { fp.visible = clamp(p) > 0.01; const r = F.map((v, i) => v + (BF[i] - v) * ease(shrink)); fp.scale.set(r[2] - r[0], 1, r[3] - r[1]); fp.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.42)); fpM.opacity = 0.42 * clamp(p); } };
  resets.push(() => footprint.set(0));
  const lawnParts = [patch([0.55, 0.55, 15.6, 9.9], 0.03, 0.2, LAWN), patch([0.55, 13.45, 7.45, 40.55], 0.03, 0.2, '#628F4E'), patch([32.55, 20.5, 39.45, 40.55], 0.03, 0.2, '#628F4E'),
    patch([16.2, 40.55, 39.45, 59.45], 0.03, 0.2, LAWN)];
  const lawn = { parts: lawnParts, set(p) { lawnParts.forEach((l, i) => l.set(clamp(p * 1.6 - i * 0.2))); } };
  const yardB = patch([0.55, 40.55, 16.0, 59.45], 0.03, 0.22, '#CDBFA9', 0.8);
  const sitM = std('#D9CFC0', { roughness: 0.75 }); const sit = add(new THREE.Group()); sit.position.copy(W(15, 11.9, 0)); { const s = new THREE.Mesh(new THREE.BoxGeometry(12, 0.42, 3.6), sitM); s.position.set(0, 0.21, 0); s.receiveShadow = s.castShadow = true; sit.add(s);
    [-5.4, 5.4].forEach((dx) => { const pl = makeFurniture({ type: 'plant' }); if (pl) { pl.position.set(dx, 0.42, 0); sit.add(pl); } }); }
  const sitOut = { set(p) { p = clamp(p); sit.visible = p > 0.01; sit.scale.setScalar(Math.max(0.001, backOut(p))); } }; resets.push(() => sitOut.set(0));
  // stair block (8 steps along x, rising toward +x): orange hinge beside the living room; can start in the middle of the living room (red) for mistake four
  const stairM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const stairG = add(new THREE.Group()); const SL = 8.4, SW = 4.2;
  for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(SL / 8 - 0.04, 0.65 * (k + 1), SW), stairM); st.position.set(-SL / 2 + (k + 0.5) * SL / 8, 0.325 * (k + 1) + 0.12, 0); st.castShadow = st.receiveShadow = true; stairG.add(st); }
  const SA = [15, 21.5], SB = [27, 17];
  const stair = { at: SB, set(p, slide = 1, col) { p = clamp(p); stairG.visible = p > 0.01; stairG.scale.set(1, Math.max(0.001, backOut(p)), 1); const u = ease(slide); stairG.position.copy(W(SA[0] + (SB[0] - SA[0]) * u, SA[1] + (SB[1] - SA[1]) * u, 0));
      const c = new THREE.Color(col || ORANGE); stairM.color.copy(c); stairM.emissive.copy(c); } };
  resets.push(() => stair.set(0));
  const sShaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const sShaft = add(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 3.0, 12, 24, 1, true), sShaftM)); sShaft.position.copy(W(SB[0], SB[1], 6.2)); sShaft.renderOrder = 4; sShaft.scale.set(1.25, 1, 0.8);
  const sFrame = add(new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 3.0), skyFrameM)); sFrame.position.copy(W(SB[0], SB[1], 2 * SH + 0.25)); sFrame.castShadow = true;
  const stairLight = { set(p, frameA = 1) { const e = ease(p); sShaftM.opacity = 0.5 * e; sShaft.visible = e > 0.01; sFrame.visible = clamp(frameA) * e > 0.01; sFrame.scale.setScalar(Math.max(0.001, backOut(clamp(p * 1.5)))); } };
  resets.push(() => stairLight.set(0));
  // dashed ghost of a floor at level z (tintable)
  function ghostFloor(z, H = 5.2) { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = BF;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z + 0.05)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, H, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z + 0.35 + H / 2)); wb.renderOrder = 3; g.add(wb);
    const lines = []; const z0 = z + 0.38, z1 = z + 0.35 + H; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    const o = { set(p, a = 1, col) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = (col ? 0.2 : 0.12) * v; wm.color.set(col || SKY); sm.color.set(col ? new THREE.Color(col).lerp(new THREE.Color('#FFFFFF'), 0.4) : '#EEF3FA');
        g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v, col ? '#FFE3C2' : '#EEF3FA'); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; }
  const ghostUp = ghostFloor(SH), ghostFuture = ghostFloor(2 * SH);
  // upstairs room blocks (lounge + bedrooms) that glow while the upper floor solidifies
  const upM = new THREE.MeshStandardMaterial({ color: '#E9C9A0', transparent: true, opacity: 0.6, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12, depthWrite: false });
  const loungeM = glowM(TEAL, 0.45);
  const UPR = [[22.4, 20.4, 31.6, 26.6], [8.4, 24.4, 16.6, 39.6], [17.4, 27.4, 25.6, 39.6]];
  const upBlocks = UPR.map((r) => { const m = slab(r[0], r[1], r[2], r[3], SH + 0.3, SH + 4.6, upM); m.renderOrder = 3; return m; });
  const loungeB = slab(8.4, 14.4, 16.6, 23.6, SH + 0.3, SH + 4.6, loungeM); loungeB.renderOrder = 3;
  const upRooms = { set(beds, lounge = 0) { upBlocks.forEach((m, i) => { const k = clamp(beds * 1.4 - i * 0.2); m.visible = k > 0.01; m.scale.set(1, Math.max(0.001, backOut(k)), 1); }); upM.opacity = 0.6 * clamp(beds);
    loungeB.visible = lounge > 0.01; loungeB.scale.set(1, Math.max(0.001, backOut(clamp(lounge))), 1); loungeM.opacity = 0.45 * clamp(lounge); } };
  resets.push(() => upRooms.set(0, 0));
  const eldersB = zone([22.4, 20.4, 31.6, 26.6], 0.14, 5.3, TEAL, 0.42);
  const bathM = glowM(TEAL, 0.45); const baths = [0, SH].map((z) => { const m = slab(26.35, 27.35, 31.65, 32.65, z + 0.2, z + 5.0, bathM); m.renderOrder = 3; return m; });
  const pipeM = std(TEAL, { roughness: 0.35, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.6 }); const pipe = add(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1, 14), pipeM)); pipe.castShadow = true;
  // explode: lifts the upper floor (and its bath block) so the stacked bathrooms read from outside
  let EX = 0; const explode = (e) => { EX = 4.5 * ease(e); UP.group.position.y = SH + EX; };
  const bathStack = { set(p, pipeP = 0) { baths.forEach((m, i) => { const k = clamp(p * 1.5 - i * 0.4); m.visible = k > 0.01; m.scale.set(1, Math.max(0.001, backOut(k)), 1); m.position.y = (i ? SH + EX : 0) + 2.6; }); bathM.opacity = 0.45 * clamp(p);
      const h = Math.max(0.001, (SH + EX + 5) * ease(pipeP)); pipe.visible = pipeP > 0.01; pipe.scale.y = h; pipe.position.copy(W(31.2, 32.2, 0.15 + h / 2)); } };
  resets.push(() => { explode(0); bathStack.set(0, 0); });
  const COLS = [[8, 14], [22, 14], [32, 14], [8, 27], [17, 27], [22, 27], [26, 27], [32, 27], [22, 20], [32, 20], [8, 40], [17, 40], [26, 40], [32, 40], [26, 33], [32, 33]];
  const colM = new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const padM = new THREE.MeshStandardMaterial({ color: '#C96A3A', roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.15 });
  const colG = add(new THREE.Group()); const colMeshes = COLS.map(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1, 0.95), colM); c.position.copy(W(x, y, 0)); c.castShadow = true; colG.add(c);
    const p = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.34, 2.4), padM); p.position.copy(W(x, y, 0.3)); p.receiveShadow = true; colG.add(p); return { c, p }; });
  const columns = { pts: COLS, set(p, pads = 1, col) { p = clamp(p); colG.visible = p > 0.01 || pads > 0.01; const hgt = Math.max(0.001, (2 * SH + 0.3) * ease(p)); colMeshes.forEach(({ c, p: pd }, i) => { c.visible = p > 0.01; c.scale.y = hgt; c.position.y = hgt / 2;
      const k = backOut(clamp(pads * 1.4 - i * 0.02)); pd.visible = k > 0.01; pd.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); }); const cc = col || ORANGE; colM.color.set(cc); colM.emissive.set(cc); padM.emissive.set(cc); } };
  resets.push(() => columns.set(0, 0));

  // ---- open space: back utility yard with a drying line, a tree with a dashed clearance ring, rain + arrows to a teal soak pit
  const lineM = std('#5B6676', { roughness: 0.5 }); const dry = add(new THREE.Group());
  { [[3.2, 52.5], [13.2, 52.5]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.2, 0.3), lineM); p.position.copy(W(x, y, 2.6)); p.castShadow = true; dry.add(p); });
    const l = new THREE.Mesh(new THREE.BoxGeometry(10, 0.08, 0.08), lineM); l.position.copy(W(8.2, 52.5, 4.9)); dry.add(l);
    ['#F6EFE4', '#2BB3A8', '#EEF3FA', '#E9C9A0', '#7FB2E5'].forEach((c, i) => { const cl = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8 + (i % 2) * 0.5, 0.06), std(c, { roughness: 0.9, side: THREE.DoubleSide })); cl.position.copy(W(4.6 + i * 1.8, 52.5, 4.85 - (0.9 + (i % 2) * 0.25))); cl.castShadow = true; dry.add(cl); }); }
  const drying = { set(p) { p = clamp(p); dry.visible = p > 0.01; dry.scale.set(1, Math.max(0.001, backOut(p)), 1); } }; resets.push(() => drying.set(0));
  const tree = B.tree(32.5, 52.5, 2.2, 4.2, 1);
  const ring = dashLoop(circlePts(32.5, 52.5, 6.2, 34), 0.4, ORANGE, { w: 0.26, h: 0.14 });
  const treeSpot = { set(p, ringA = 0) { tree.set(p); ring.set(clamp(ringA * 1.2), clamp(ringA)); } }; resets.push(() => treeSpot.set(0, 0));
  const RN = 260, rainM = new THREE.MeshBasicMaterial({ color: '#BFD9F2', transparent: true, opacity: 0, depthWrite: false });
  const rainMesh = add(new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 1.3, 0.07), rainM, RN)); rainMesh.frustumCulled = false; rainMesh.renderOrder = 4;
  const seeds = Array.from({ length: RN }, (_, i) => { const r = (n) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); }; return [r(1) * 40, r(2) * 60, r(3)]; });
  const dm = new THREE.Matrix4();
  const pitM = std(TEAL, { roughness: 0.45, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3 }); const pit = add(new THREE.Group()); pit.position.copy(W(22.5, 49, 0));
  { const ringP = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 0.6, 32, 1, true), pitM); ringP.position.set(0, 0.3, 0); pit.add(ringP);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.12, 32), std('#3A4656', { roughness: 0.6 })); lid.position.set(0, 0.48, 0); pit.add(lid); }
  const rainArrows = [ov.arrow([20, 41.5, 6.0], [21.6, 47.6, 0.9], TEAL, 0.2), ov.arrow([9, 50, 0.8], [20.3, 49, 0.8], TEAL, 0.2), ov.arrow([29, 42.5, 6.0], [23.6, 47.5, 0.9], TEAL, 0.2)];
  const rain = { set(a, t = 0, arrows = 0, pitP = 0) { a = clamp(a); rainMesh.visible = a > 0.01; rainM.opacity = 0.55 * a;
      if (rainMesh.visible) { seeds.forEach(([x, y, ph], i) => { const z = 18 - ((t * 22 + ph * 18) % 18); dm.makeTranslation(...W(x, y, z).toArray()); rainMesh.setMatrixAt(i, dm); }); rainMesh.instanceMatrix.needsUpdate = true; }
      rainArrows.forEach((r, i) => r.set(clamp(arrows * 1.4 - i * 0.2))); pit.visible = pitP > 0.01; pit.scale.setScalar(Math.max(0.001, backOut(clamp(pitP)))); } };
  resets.push(() => rain.set(0));

  // ---- front: compound wall with a pedestrian opening (left) and a wide car opening with a swing gate (right); gate arc swings over the drive, clear of the lawn
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capWM = std('#B89B78');
  const cw = add(new THREE.Group()); [[0.5, 12], [15, 22.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.75, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capWM); c.position.copy(W((a + b) / 2, 0.75, 2.71)); cw.add(c); });
  [12, 15, 22.6, 38.6, 39.5].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.4, 0.9), capWM); p.position.copy(W(x, 0.75, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const mkLeaf = (len) => { const g = new THREE.Group(); [[len / 2, 0.25, len, 0.18], [len / 2, 2.35, len, 0.18]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; g.add(m); });
    for (let k = 0; k <= Math.round(len / 0.7); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(Math.min(len - 0.05, 0.05 + k * 0.7), 1.3, 0); b.castShadow = true; g.add(b); } return g; };
  const GL = 7.8; const swingL = add(mkLeaf(GL)), swingR = add(mkLeaf(GL));
  const arcM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const arcs = [23.0, 38.2].map((x, i) => { const a = add(new THREE.Mesh(new THREE.RingGeometry(GL - 0.4, GL, 40, 1, i ? Math.PI / 2 : 0, Math.PI / 2), arcM)); a.rotation.x = -Math.PI / 2; a.position.copy(W(x, 1.2, 0.25)); return a; });
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    swing(p, open = 0, arcA = 0, col) { [swingL, swingR].forEach((g, i) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(i ? 38.2 : 23.0, 1.2, 0)); g.rotation.y = i ? Math.PI - (Math.PI / 2) * ease(open) : (Math.PI / 2) * ease(open); });
      arcM.opacity = 0.75 * clamp(arcA); arcM.color.set(col || ORANGE); arcs.forEach((a) => (a.visible = arcA > 0.01)); } };
  resets.push(() => { gates.wall(1); gates.swing(1, 0, 0); });

  // ---- parking: two cars nose-in on the right of the front strip (+ door leaves + teal clearance strips), two scooters by the pedestrian gate
  const mkCar = (body) => { const car = makeFurniture({ type: 'car', d: 12 }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set(body); car.children[1].material.color.set('#1C2A3C'); add(car);
    const dM = std('#E9E4DA', { roughness: 0.4 }); const dr = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), dM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
    return { car, dr }; };
  const cars = [mkCar('#7F93AE'), mkCar('#E9E6E0')]; const CX = [26.4, 34.6];
  const clear = [zone([21.4, 3.6, 23.5, 8.6], 0.24, 0.32, TEAL, 0.6), zone([29.3, 3.6, 31.7, 8.6], 0.24, 0.32, TEAL, 0.6), zone([37.5, 3.6, 39.4, 8.6], 0.24, 0.32, TEAL, 0.6)];
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => add(s));
  const parking = { cars, clear,
    setCars(p, doorsOpen = 0) { cars.forEach(({ car, dr }, i) => { const k = ease(clamp(p * 1.4 - i * 0.4)); car.visible = k > 0.01; car.position.copy(W(CX[i], 7.6 - (1 - k) * 16)); dr.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen))); }); },
    scoot(p) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(17.6 + i * 2.2, 6.4 - (1 - k) * 8)); }); },
    clearSet(p) { clear.forEach((c) => c.set(p)); } };
  resets.push(() => { parking.setCars(0); parking.scoot(0); });

  // ---- oversized room (red) that shrinks to a sensible room (cream); the freed space turns into teal pieces: skylight, storage wall, sit-out
  const BIGRED = '#B8241A'; const bigM = new THREE.MeshStandardMaterial({ color: BIGRED, transparent: true, opacity: 0.93, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.65, depthWrite: false });
  const big = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.05), bigM)); big.renderOrder = 3;
  const BIG0 = [6, 15, 34, 45], BIG1 = [8.4, 14.4, 21.6, 26.6];
  const tealM = glowM(TEAL, 0.6, 0.4);
  const fSky = add(new THREE.Group()); fSky.position.copy(W(28, 34, 0)); { const fr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 3.4), tealM); fr.position.set(0, 6.2, 0); fSky.add(fr); const sh = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.2, 6, 20, 1, true), skyShaftM.clone()); sh.material.opacity = 0.35; sh.position.set(0, 3.1, 0); sh.renderOrder = 4; fSky.add(sh); }
  const fStore = slab(22.6, 28, 23.6, 42, 0.36, 5.6, tealM); fStore.castShadow = true;
  const fSit = slab(9, 10.2, 21, 13.8, 0.3, 0.75, tealM);
  const bigRoom = { set(p, shrink = 0, freed = 0) { p = clamp(p); big.visible = p > 0.01; const e = ease(shrink); const r = BIG0.map((v, i) => v + (BIG1[i] - v) * e); const h = (6.4 - 1.2 * e) * backOut(p);
      big.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); big.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.4 + Math.max(0.001, h) / 2));
      const c = new THREE.Color(BIGRED).lerp(new THREE.Color('#F1E6D4'), e); bigM.color.copy(c); bigM.emissive.copy(c); bigM.emissiveIntensity = 0.65 * (1 - e); bigM.opacity = 0.93;
      [fSky, fStore, fSit].forEach((o, i) => { const k = Math.min(p, clamp(freed * 1.6 - i * 0.3)); o.visible = k > 0.01; o.scale.setScalar(Math.max(0.001, backOut(k))); });
      fStore.position.copy(W(23.1, 35, 0.36 + 2.62 * fStore.scale.y)); fSit.position.copy(W(15, 12, 0.525 * fSit.scale.y + 0.3)); } };
  resets.push(() => bigRoom.set(0));

  // ---- mistake two: lawn patch + car + extension ghost fighting for the same front-left corner, then spreading into their own zones
  const cLawn = patch([-4, -4, 4, 4], 0.03, 0.22, LAWN); const cCarO = mkCar('#C9A577'); cCarO.car.children[0].material.color.set('#B07A55');
  const extM = new THREE.MeshStandardMaterial({ color: SKY, transparent: true, opacity: 0.3, roughness: 0.6, emissive: new THREE.Color(SKY), emissiveIntensity: 0.25, depthWrite: false });
  const ext = add(new THREE.Mesh(new RoundedBoxGeometry(10, 5, 8, 2, 0.08), extM)); ext.renderOrder = 3;
  const extEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10, 5, 8)), new THREE.LineBasicMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.8 })); ext.add(extEdge);
  const CL0 = { lawn: [8, 7], car: [10, 7], ext: [9, 8] }, CL1 = { lawn: [10.5, 6.8], car: [30.5, 7.4], ext: [33.5, 47] };
  const clash = { set(p, s = 0, col) { p = clamp(p); const e = ease(s); const L = (a, b) => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
      cLawn.set(p); const lp = L(CL0.lawn, CL1.lawn); cLawn.me.position.copy(W(lp[0], lp[1], 0.125)); const ls = 1 + 1.4 * e; cLawn.me.scale.set(Math.max(0.001, ease(p)) * ls * 1.25, 1, Math.max(0.001, ease(p)) * ls * 0.8);
      const cp = L(CL0.car, CL1.car); cCarO.car.visible = p > 0.01; cCarO.car.position.copy(W(cp[0], cp[1] - (1 - ease(p)) * 10)); cCarO.car.rotation.y = 0;
      const xp = L(CL0.ext, CL1.ext); ext.visible = p > 0.01; ext.scale.setScalar(Math.max(0.001, backOut(p))); ext.position.copy(W(xp[0], xp[1], 2.7));
      const c = new THREE.Color(RED).lerp(new THREE.Color(col || SKY), e); extM.color.copy(c); extM.emissive.copy(c); } };
  resets.push(() => clash.set(0));

  // ---- mistake five: a thin footing that grows into one designed for the extra floor
  const footing = (() => { const m = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const c = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m)); const pad = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 1), m)); c.castShadow = pad.castShadow = true;
    const o = { at: [4.5, 7], set(p, thick = 0) { c.visible = pad.visible = clamp(p) > 0.01; const h = 8.5 * ease(p), w = 0.42 + 0.7 * ease(thick), pw = 1.3 + 2.6 * ease(thick);
        c.scale.set(w, Math.max(0.001, h), w); c.position.copy(W(o.at[0], o.at[1], 0.5 + h / 2)); pad.scale.set(pw, 1 + ease(thick), pw); pad.position.copy(W(o.at[0], o.at[1], 0.25 + 0.25 * ease(thick)));
        const col = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(thick)); m.color.copy(col); m.emissive.copy(col); } }; resets.push(() => o.set(0)); return o; })();

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [20, 62.4, -1.22], FRONT = [20, -1.9, -1.22];
  const boards = {
    title: board(14, 4.4, (x, w, h) => { paper(x, w, h); txt(x, '40×60', w / 2, h * 0.42, 220, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 54, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    single: board(9.4, 2.6, (x, w, h) => { paper(x, w, h); txt(x, 'OPTION A', 50, 78, 38, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'one easy floor', 50, 185, 96, INKB); }, { pos: FRONT, leg: 0.6 }),
    duplex: board(9.4, 2.6, (x, w, h) => { paper(x, w, h); txt(x, 'OPTION B', 50, 78, 38, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'duplex + garden', 50, 185, 96, INKB); }, { pos: FRONT, leg: 0.6 }),
    authority: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SETBACKS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'set by your', 60, 190, 84, INKB); txt(x, 'local authority', 60, 290, 84, INKB); }, { pos: BACK, leg: 0.8 }),
    engineer: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'FIRST DRAWING', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'the buildable area', 60, 190, 80, INKB); txt(x, '+ total area allowed', 60, 290, 70, INKB); }, { pos: BACK, leg: 0.8 }),
    compare: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'FOUNDATION + ROOF', 60, 90, 42, ORANGE, 'Inter', 800, 'left', 7); txt(x, 'compare both options', 60, 195, 78, INKB); txt(x, 'with your engineer', 60, 295, 70, INKB); }, { pos: BACK, leg: 3.4 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your cars', 60, 200, 84, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: FRONT, leg: 0.6 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.2, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 40×60', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['choose first', 'the buildable area', 'plan it together', 'light, air, storage', 'measure the cars'], 175, 98, 66); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 12.2, yaw: -0.55, pitch: 0.94, tx: 980, ty: 600, fx: 20, fy: 30, fz: 2 },
    hero: { s: 11.5, yaw: -0.62, pitch: 1.0, tx: 1030, ty: 640, fx: 20, fy: 30, fz: 3 },
    top: { s: 13.5, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 20, fy: 31, fz: 0 },
    front: { s: 17, yaw: -0.5, pitch: 0.95, tx: 1150, ty: 600, fx: 20, fy: 12, fz: 1.5 },
    mid: { s: 18, yaw: -0.55, pitch: 0.88, tx: 1150, ty: 640, fx: 20, fy: 31, fz: 2.5 },
    back: { s: 16, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 20, fy: 48, fz: 2 },
    duplex: { s: 15, yaw: -0.6, pitch: 1.0, tx: 1120, ty: 660, fx: 20, fy: 27, fz: 5 },
    stairs: { s: 18, yaw: -0.7, pitch: 0.85, tx: 1150, ty: 640, fx: 24, fy: 19, fz: 3 },
    gate: { s: 18, yaw: -0.2, pitch: 0.95, tx: 1150, ty: 600, fx: 26, fy: 7, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 20, y = 30 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P38 = { boardCam, root, W, A, B, house: A, houses, ov, planA: PLAN38A, planB: PLAN38B, SH, explode, dims, strips, buildable, buildLine, allowance, sideBySide,
    frontGlow, kitchenGlow, yardA, middle, walks, spread, footprint, lawn, yardB, sitOut, stair, stairLight, ghostUp, ghostFuture, upRooms, eldersB, bathStack, columns,
    drying, treeSpot, rain, gates, parking, bigRoom, clash, footing, boards, cams, dashLoop, zone,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P38.reset();
  return P38;
}
