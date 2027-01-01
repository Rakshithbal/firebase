// Y59 kit · 30x60 house plan (generic example) on the BNB tile: a LONG plot zoned front to back. Three bands (front: living + the outside world ·
// middle: kitchen + utility, dining, a courtyard open to the sky and the stair · back: two bedrooms + a short lobby + grouped baths) and a rear
// garden the bedrooms open onto. Every prop the script names is built in 3D.
// Copies helpers from kit/plan51.js / plan45.js (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Props: dimension bars (30 / 60), setback strips (front, sides, back), buildable glow + dashed line, three translucent band slabs, two plain grey
// neighbour blocks, a paved front court, a low front wall with two openings, a rear lawn + low tree + shrubs (or a cluttered dumping yard, red),
// a long side corridor (red floor strip + long wall + red dashed route) and the dark "tunnel" box, a dim box over the middle band, a teal route
// through the middle (dining · courtyard · short lobby), wet-cluster glows + short pipe runs to drain chambers, a stair block that slides in, a
// courtyard fill block (closed house) + sun shaft + warm patches, a roof slab with three openings (courtyard · light well · stair skylight), a light
// well shaft + grille + drain outlet, a skylight (glass on a frame) + light fall, a sun that sweeps along the strip, breeze arrows front → courtyard →
// rear garden, rear bedroom doors, a red side driveway + garage block + lost-width slab (folds away), a teal "rooms widen" flash, a car (+ doors,
// clearance strips), a covered bay, a walking path, a sit-out, and 3D boards (canvas texture on a thin rounded slab, face 0.2 proud + polygonOffset).
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (30×60).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 15, z, 30 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const H2 = Math.PI / 2;

// ---- generic 30x60 example (feet). Buildable area = foot; the margins around it stand for the setbacks (illustrative, never labelled).
// Bands: front y 10–22 · middle y 22–35 · back y 35–48; rear garden y 48–60.
export const PLAN59 = {
  name: '30x60 zoned long-plot home (Y59 generic example)', plot: [30, 60], foot: [3, 10, 27, 48], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [3, 10, 27, 22], floor: 'wood', color: '#CFA77C' },        // 0
    { n: 'Kitchen', r: [3, 22, 11, 30], floor: 'tile', color: '#E7E1D6' },      // 1
    { n: 'Utility', r: [3, 30, 11, 35], floor: 'tile', color: '#DCE3E2' },      // 2
    { n: 'Dining', r: [11, 22, 19, 35], floor: 'wood', color: '#D2B48F' },      // 3
    { n: 'Court', r: [19, 22, 27, 29.5], floor: 'stone' },                       // 4
    { n: 'Stair', r: [19, 29.5, 27, 35], floor: 'stone' },                       // 5
    { n: 'Lobby', r: [11, 35, 19, 40], floor: 'wood', color: '#D8BE98' },       // 6
    { n: 'Bed 1', r: [3, 35, 11, 48], floor: 'wood', color: '#D6B892' },        // 7
    { n: 'Bath 1', r: [11, 40, 15, 48], floor: 'tile', color: '#D2DFE0' },      // 8
    { n: 'Bath 2', r: [15, 40, 19, 48], floor: 'tile', color: '#CFDCDD' },      // 9
    { n: 'Bed 2', r: [19, 35, 27, 48], floor: 'wood', color: '#D9BC96' }],      // 10
  walls: [[3, 10, 3, 48, -1], [27, 10, 27, 48, -1], [3, 10, 11, 10, -1], [13.6, 10, 27, 10, -1],
    [3, 48, 4.8, 48, -1], [7.8, 48, 21.8, 48, -1], [24.8, 48, 27, 48, -1],
    [3, 22, 11, 22, 1], [11, 22, 11, 24.4, 1], [11, 27.6, 11, 35, 1], [3, 30, 8, 30, 2],
    [19, 22, 27, 22, 4], [19, 22, 19, 29.5, 4], [19, 29.5, 27, 29.5, 5], [19, 33.2, 19, 35, 5],
    [3, 35, 11, 35, 7], [11, 35, 11, 35.8, 7], [11, 38.4, 11, 48, 7],
    [11, 40, 11.8, 40, 8], [14, 40, 15.8, 40, 8], [15, 40, 15, 48, 9], [18, 40, 19, 40, 9],
    [19, 35, 27, 35, 10], [19, 35, 19, 35.8, 10], [19, 38.4, 19, 48, 10]],
  doors: [[11.1, 10, 2.4, 0], [8.2, 30, 2.6, 0], [11, 35.9, 2.4, H2], [19, 35.9, 2.4, H2], [11.9, 40, 2, 0], [15.9, 40, 2, 0],
    [4.9, 48, 2.8, 0], [21.9, 48, 2.8, 0]],
  windows: [[4.4, 10, 10, 10], [15.4, 10, 25.6, 10], [3, 12.8, 3, 19.2], [27, 12.8, 27, 19.2], [19.8, 22, 26.2, 22], [19, 23.2, 19, 28.3],
    [19.8, 29.5, 26.2, 29.5], [3, 23.6, 3, 28.4], [3, 38.4, 3, 44.6], [27, 38.4, 27, 44.6]],
  furniture: [
    { room: 0, type: 'rug', x: 18, y: 15.6, w: 7, d: 5 }, { room: 0, type: 'sofa', x: 18, y: 19, w: 7, d: 2.4 }, { room: 0, type: 'coffeeTable', x: 18, y: 15.6 },
    { room: 0, type: 'tvUnit', x: 18, y: 11, w: 5, d: 0.9 },
    { room: 1, type: 'counter', x: 4.2, y: 26, w: 6, d: 1.6, rot: 90 }, { room: 3, type: 'dining', x: 15, y: 28.5, w: 3.4, d: 4.4, rot: 90 },
    { room: 7, type: 'bed', x: 7, y: 42.5, w: 4.6, d: 6.4 }, { room: 7, type: 'wardrobe', x: 4.1, y: 38, w: 3, d: 1.2, rot: 90 },
    { room: 8, type: 'wc', x: 13, y: 46.6, rot: 180 }, { room: 9, type: 'wc', x: 17, y: 46.6, rot: 180 },
    { room: 10, type: 'bed', x: 23, y: 42.5, w: 4.6, d: 6.4 }, { room: 10, type: 'wardrobe', x: 25.9, y: 38, w: 3, d: 1.2, rot: -90 }],
  trees: [[9, 55, 1.4, 1.7]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan59() {
  const house = buildHouse(PLAN59); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const rise = (g, p) => { p = clamp(p); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, backOut(p)), 1); };

  // ---- dashed path made of small boxes
  function dashLoop(pts, z, color = ORANGE, { dash = 0.9, gap = 0.55, w = 0.22, h = 0.1, closed = true } = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.45, transparent: true, opacity: 1 });
    const g = add(new THREE.Group()); const segs = []; const P = closed ? [...pts, pts[0]] : pts;
    for (let i = 0; i < P.length - 1; i++) { const [ax, ay, az = z] = P[i], [bx, by, bz = z] = P[i + 1]; const L = Math.hypot(bx - ax, by - ay, bz - az); const n = Math.max(1, Math.floor(L / (dash + gap)));
      for (let k = 0; k < n; k++) { const u0 = (k * (dash + gap) + gap / 2) / L, u1 = Math.min(1, u0 + dash / L); const a = W(ax + (bx - ax) * u0, ay + (by - ay) * u0, az + (bz - az) * u0), b = W(ax + (bx - ax) * u1, ay + (by - ay) * u1, az + (bz - az) * u1);
        const d = b.clone().sub(a), me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d.length()), m); me.position.copy(a).add(b).multiplyScalar(0.5); me.lookAt(me.position.clone().add(d)); g.add(me); segs.push(me); } }
    const o = { g, m, set(p, a = 1, col) { p = clamp(p); g.visible = p > 0.01 && a > 0.01; m.opacity = clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } segs.forEach((s, i) => (s.visible = (i + 0.5) / segs.length <= p)); } };
    resets.push(() => o.set(0)); return o; }
  const rectPts = ([x0, y0, x1, y1]) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  function zone(r, z0, z1, color, op = 0.5) { const m = glowM(color, op); const me = slab(r[0], r[1], r[2], r[3], z0, z1, m); me.renderOrder = 2;
    const o = { me, m, r, set(p, a = 1, col) { p = clamp(p); me.visible = p > 0.01 && a > 0.01; me.scale.set(1, Math.max(0.001, ease(p)), 1); me.position.y = z0 + (z1 - z0) * me.scale.y / 2; m.opacity = op * clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } } };
    resets.push(() => o.set(0)); return o; }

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
  function dimBar(a, b) { const g = add(new THREE.Group()); const A = W(...a), B = W(...b), d = B.clone().sub(A); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 1), dimM); g.add(bar);
    const tk = [A, B].map((p) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.6, 0.2), dimM); t.position.copy(p); g.add(t); return t; });
    const o = { set(p) { p = clamp(p); g.visible = p > 0.01; const e = ease(p), L = Math.max(0.001, d.length() * e); bar.scale.z = L; bar.position.copy(A).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); tk[1].position.copy(A).add(d.clone().multiplyScalar(e)); } };
    resets.push(() => o.set(0)); return o; }
  const dims = { front: dimBar([0, -1.8, -0.9], [30, -1.8, -0.9]), side: dimBar([-1.8, 0, -0.9], [-1.8, 60, -0.9]) };

  // ---- setbacks + buildable area + three bands
  const F = PLAN59.foot;
  const strips = { front: zone([0.45, 0.45, 29.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], F[3]], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 29.55, F[3]], 0.22, 0.3, ORANGE, 0.5), back: zone([0.45, F[3], 29.55, 59.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.28, h: 0.15 });
  const BANDS = [[3.25, 10.25, 26.75, 21.7], [3.25, 22.3, 26.75, 34.7], [3.25, 35.3, 26.75, 47.75]];
  const bandCol = ['#EF4B06', '#F0802E', '#F3A65A'];
  const bandsZ = BANDS.map((r, i) => zone(r, 0.3, 1.5, bandCol[i], 0.5));
  const bandLines = BANDS.map((r) => dashLoop(rectPts([r[0] + 0.15, r[1] + 0.15, r[2] - 0.15, r[3] - 0.15]), 1.62, '#FFF4E6', { w: 0.24, h: 0.12, dash: 0.8, gap: 0.5 }));
  const bands = { list: bandsZ, set(a, b, c, op = 1, col) { [a, b, c].forEach((p, i) => { bandsZ[i].set(p, op, col || bandCol[i]); bandLines[i].set(clamp(p * 1.5), clamp(p) * op); }); }, y: [16, 28.5, 41.5] };

  // ---- two plain grey neighbour blocks on the tile margins (no detail); set(h, press)
  const nbM = std('#7A8698', { roughness: 0.85 });
  const nbs = [-1.75, 31.75].map((x) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(2.5, 1, 54, 2, 0.1), nbM)); b.castShadow = b.receiveShadow = true; b.userData.x = x; return b; });
  const neighbours = { set(h, press = 1) { nbs.forEach((b, i) => { const k = clamp(h); b.visible = k > 0.01; const H = Math.max(0.001, 12 * ease(k));
      b.scale.y = H; b.position.copy(W(b.userData.x + (i ? 1 : -1) * 4 * (1 - ease(press)), 30, -1.22 + H / 2)); }); } };
  resets.push(() => neighbours.set(0));

  // ---- outdoor: paved front court, low front wall (walk gate + car gate), rear lawn + shrubs (+ the low tree of the plan), cluttered dumping yard
  function paverTex(base, line, n = 8) { const T = canvasTex(512, 512); T.x.fillStyle = base; T.x.fillRect(0, 0, 512, 512); T.x.strokeStyle = line; T.x.lineWidth = 6;
    for (let k = 0; k <= n; k++) { const v = k * 512 / n; T.x.beginPath(); T.x.moveTo(v, 0); T.x.lineTo(v, 512); T.x.stroke(); T.x.beginPath(); T.x.moveTo(0, v); T.x.lineTo(512, v); T.x.stroke(); }
    T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; return T.t; }
  const pave = (r, base, line, rep) => { const tx = paverTex(base, line); tx.repeat.set(rep[0], rep[1]); const top = std('#FFFFFF', { map: tx, roughness: 0.85 }), side = std(base, { roughness: 0.9 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(r[2] - r[0], 0.12, r[3] - r[1]), [side, side, top, side, side, side]); m.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.08)); m.receiveShadow = true; return m; };
  const courtG = add(new THREE.Group()); courtG.add(pave([0.6, 0.9, 29.4, 9.7], '#D9CFBF', '#B9AC98', [3.5, 1.2]));
  const lowM = std('#E8DCC8', { roughness: 0.85 }), capM = std('#B89B78');
  const wallG = add(new THREE.Group());
  [[0.4, 10.4], [14.2, 19.4], [27.2, 29.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 1.6, 0.55), lowM); m.position.copy(W((a + b) / 2, 0.55, 0.8)); m.castShadow = m.receiveShadow = true; wallG.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.1, 0.18, 0.7), capM); c.position.copy(W((a + b) / 2, 0.55, 1.69)); wallG.add(c); });
  [10.4, 14.2, 19.4, 27.2].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.4, 0.8), capM); p.position.copy(W(x, 0.55, 1.7)); p.castShadow = true; wallG.add(p); });
  // rear lawn (grass top, a low border), shrubs along the back; the plan's low tree stands on it (house.trees[0])
  const lawnG = add(new THREE.Group());
  { const top = std('#7FA35E', { roughness: 0.95 }), side = std('#5E7D44', { roughness: 0.95 }); const m = new THREE.Mesh(new THREE.BoxGeometry(28.6, 0.16, 10.6), [side, side, top, side, side, side]);
    m.position.copy(W(15, 54, 0.1)); m.receiveShadow = true; lawnG.add(m);
    const stepM = std('#D9CFBF', { roughness: 0.85 }); [[6.3, 49.4], [23.3, 49.4]].forEach(([x, y]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, 1.6), stepM); s.position.copy(W(x, y, 0.22)); s.receiveShadow = true; lawnG.add(s); });
    const shM = ['#5F8244', '#6F9150', '#7E9E5A'].map((c) => std(c, { roughness: 0.9, flatShading: true }));
    [[16, 58.2, 0.9], [19, 58.4, 1.1], [22.5, 58.2, 0.8], [26.5, 57.6, 1.0], [2.5, 58, 0.8], [27.6, 52, 0.8]].forEach(([x, y, r], i) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), shM[i % 3]); b.position.copy(W(x, y, 0.2 + r * 0.7)); b.castShadow = true; lawnG.add(b); });
    const p = makeFurniture({ type: 'plant', r: 0.7, h: 1.0 }); p.position.copy(W(15, 52.5, 0.18)); lawnG.add(p); }
  const bareM = std('#C9B08A', { roughness: 0.95 }); const bare = slab(0.6, 48.6, 29.4, 59.4, 0.02, 0.1, bareM);
  // clutter: grey crates, a drum, a broken slab, a heap (red-tinted)
  const junkM = std('#8D8178', { roughness: 0.9, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const junkG = add(new THREE.Group());
  [[5, 52, 2.2, 1.6, 1.8], [7.6, 55.5, 1.6, 1.2, 1.6], [13, 57, 3, 0.9, 1.6], [21, 53, 2, 2, 2], [24.5, 56.5, 2.6, 1.2, 2.2], [17.5, 51, 1.4, 1.4, 1.4]].forEach(([x, y, w, h, d], i) => {
    const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.08), junkM); b.position.copy(W(x, y, 0.12 + h / 2)); b.rotation.y = i * 0.5; b.castShadow = true; junkG.add(b); });
  { const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.2, 16), junkM); dr.position.copy(W(10, 52.5, 1.2)); dr.castShadow = true; junkG.add(dr);
    const heap = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.6, 7), junkM); heap.position.copy(W(27, 58, 0.9)); junkG.add(heap); }
  const outdoor = { set(court, wall, lawn, junk = 0) { rise(courtG, court); rise(wallG, wall); rise(lawnG, lawn); house.trees.forEach((tr) => tr.set(lawn)); bare.visible = lawn < 0.99; rise(junkG, junk); } };
  resets.push(() => outdoor.set(1, 1, 1, 0));

  // ---- long side corridor (the trap): red floor strip + a long inner wall + red dashed route; the dark "tunnel" box; dim box over the middle band
  const corrM = glowM(RED, 0.8, 0.6); const corrFloor = slab(3.4, 10.4, 6.4, 47.6, 0.14, 0.4, corrM); corrFloor.renderOrder = 4;
  const iwM = std('#EFE6D8', { roughness: 0.85 }), iwCap = std('#4A4540', { roughness: 0.6 });
  const corrWallG = add(new THREE.Group()); { const len = 37.0; const b = new THREE.Mesh(new RoundedBoxGeometry(0.5, 1, len, 2, 0.06), iwM); b.castShadow = b.receiveShadow = true; corrWallG.add(b); corrWallG.userData.b = b;
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.12, len + 0.01), iwCap); corrWallG.add(c); corrWallG.userData.c = c; corrWallG.position.copy(W(6.75, 29)); }
  const corrRoute = dashLoop([[4.9, 10.8], [4.9, 47.2]], 0.75, RED, { closed: false, w: 0.36, h: 0.14, dash: 1.1, gap: 0.6 });
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const darkBox = slab(3.55, 10.4, 26.45, 47.6, 0.5, 5.0, darkM); darkBox.renderOrder = 3;
  const dimMidM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const dimMid = slab(3.5, 22.3, 26.5, 34.7, 0.4, 5.1, dimMidM); dimMid.renderOrder = 3;
  const corridor = { set(p, gone = 0, route = 0) { const k = clamp(p) * (1 - ease(gone)); corrFloor.visible = k > 0.01; corrM.opacity = 0.8 * k; corrFloor.scale.set(1, 1, Math.max(0.001, ease(clamp(p * 1.2))));
      const h = Math.max(0.001, 5.2 * ease(clamp(p)) * (1 - ease(gone))); corrWallG.visible = h > 0.02; corrWallG.userData.b.scale.y = h; corrWallG.userData.b.position.y = h / 2; corrWallG.userData.c.position.y = h + 0.06;
      corrRoute.set(clamp(route), 1 - ease(gone)); } };
  resets.push(() => corridor.set(0));
  const dark = { set(a, mid = 0) { darkM.opacity = 0.5 * clamp(a); darkBox.visible = darkM.opacity > 0.01; dimMidM.opacity = 0.62 * clamp(mid); dimMid.visible = dimMidM.opacity > 0.01; } };
  resets.push(() => dark.set(0, 0));

  // ---- teal route through the middle: front door → dining → (courtyard side) → short lobby
  const route = dashLoop([[12.3, 1.2], [12.3, 21.5], [16.6, 26.5], [16.6, 34.6], [15, 38.6]], 0.55, TEAL, { closed: false, w: 0.38, h: 0.16, dash: 1.1, gap: 0.6 });
  const hallM = glowM(TEAL, 0.45, 0.4); const hall = slab(11.3, 22.3, 18.7, 34.7, 0.15, 0.42, hallM); hall.renderOrder = 2;
  const lobbyZ = zone([11.3, 35.3, 18.7, 39.7], 0.15, 0.42, TEAL, 0.45);
  const through = { set(p, hallA = 0, lobbyA = 0) { route.set(p, 1); hall.visible = hallA > 0.01; hallM.opacity = 0.45 * clamp(hallA); lobbyZ.set(lobbyA, 1); } };
  resets.push(() => through.set(0));

  // ---- wet clusters: kitchen + utility (middle), the two baths (back) glow teal; short pipe runs to drain chambers
  const wetK = zone([3.3, 22.3, 10.7, 34.7], 0.15, 1.1, TEAL, 0.68), wetB = zone([11.3, 40.3, 18.7, 47.7], 0.15, 1.1, TEAL, 0.68);
  const pipeM = std('#E9EEF4', { roughness: 0.35, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 });
  const pipeRun = (a, b) => { const A = W(...a), B = W(...b), d = B.clone().sub(A); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 10), pipeM); m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.y = d.length();
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); add(m); return m; };
  const pipes = [pipeRun([5, 32.5, 0.5], [1.8, 32.5, 0.5]), pipeRun([7, 26, 0.5], [7, 32.5, 0.5]), pipeRun([13, 46, 0.5], [17, 46, 0.5]), pipeRun([15, 46, 0.5], [15, 50.6, 0.5])];
  const chamM = std('#D8DEE6', { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 });
  const chambers = [[1.7, 32.5], [15, 51.3]].map(([x, y]) => { const m = add(new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.35, 1.3, 2, 0.08), chamM)); m.position.copy(W(x, y, 0.3)); return m; });
  const wet = { set(k, b, pipe = 0) { wetK.set(k, 1); wetB.set(b, 1); const p = clamp(pipe); pipes.forEach((m) => (m.visible = p > 0.01)); chambers.forEach((m) => { m.visible = p > 0.01; m.scale.setScalar(Math.max(0.001, backOut(p))); }); } };
  resets.push(() => wet.set(0, 0, 0));

  // ---- stair block in the middle band (rises along x towards the right), slides in from above
  const stG = add(new THREE.Group()); const stM = std('#E4D9C8', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }), stM2 = std('#D2C6B3', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  for (let k = 0; k < 9; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.5 * (k + 1), 2.6), k % 2 ? stM2 : stM); st.position.copy(W(19.7 + k * 0.8 + 0.39, 31.2, 0.12 + 0.25 * (k + 1))); st.castShadow = st.receiveShadow = true; stG.add(st); }
  { const l = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.6, 2.9), stM); l.position.copy(W(25.3, 33.3, 0.12 + 2.3)); l.castShadow = l.receiveShadow = true; stG.add(l); }
  const stGlowM = glowM(ORANGE, 0.6, 0.6); const stGlow = slab(19.4, 29.9, 26.6, 34.6, 0.15, 0.32, stGlowM); stGlow.renderOrder = 2;
  const stair = { set(p, glow = 0) { p = clamp(p); stG.visible = p > 0.01; stG.position.y = (1 - ease(p)) * 9; stGlow.visible = glow > 0.01; stGlowM.opacity = 0.6 * clamp(glow); stM.emissiveIntensity = stM2.emissiveIntensity = 0.35 * clamp(glow); } };
  resets.push(() => stair.set(1));

  // ---- courtyard: fill block (closed house), sun shaft + warm patches (kitchen · dining · living)
  const CX = 23, CY = 25.75;
  const fillM = std('#EFE6D8', { roughness: 0.85 }), fillTopM = std('#D9CDBB', { roughness: 0.7 });
  const fillG = add(new THREE.Group()); { const b = slab(19.32, 22.32, 26.68, 29.18, 0.05, 5.0, fillM, fillG); b.castShadow = b.receiveShadow = true; slab(19.34, 22.34, 26.66, 29.16, 5.0, 5.12, fillTopM, fillG); }
  const notchM = glowM(ORANGE, 0.5, 0.45); const notch = slab(19.3, 22.3, 26.7, 29.2, 0.15, 5.3, notchM); notch.renderOrder = 3;
  const courtFill = { set(p, glow = 0) { p = clamp(p); fillG.visible = p > 0.01; fillG.scale.set(1, Math.max(0.001, ease(p)), 1); notch.visible = glow > 0.01; notchM.opacity = 0.5 * clamp(glow); } };
  resets.push(() => courtFill.set(0));
  const shaftMat = () => new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaftM = shaftMat(); const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.0, 18, 24, 1, true), shaftM)); shaft.position.copy(W(CX, CY, 9.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patches = [[CX, CY, 2.6], [15, 26.5, 2.2], [7, 26, 1.9], [21.5, 18.5, 2.0]].map(([x, y, r]) => { const p = add(new THREE.Mesh(new THREE.CircleGeometry(r, 40), patchM)); p.rotation.x = -H2; p.scale.set(1.15, 0.85, 1); p.position.copy(W(x, y, 0.2)); return p; });
  const court = { set(open, spread = 1) { const e = ease(open); shaftM.opacity = 0.5 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; patches.forEach((p, i) => (p.visible = e > 0.01 && (i === 0 || spread > (i - 0.5) / 3))); } };
  resets.push(() => court.set(0));

  // ---- roof slab with three openings (courtyard · light well over the lobby · stair skylight). Extruded shape with holes, top at z 5.65.
  const LW = [13, 36, 17, 39.2], SK = [20.2, 30.4, 26.2, 34.3], CO = [19.25, 22.25, 26.75, 29.25];
  const roofG = add(new THREE.Group()); const roofM = std('#DCCDB6', { roughness: 0.85 }), roofEdge = std('#CDBBA0', { roughness: 0.8 });
  { const sh = new THREE.Shape(); const [x0, y0, x1, y1] = [2.6, 9.6, 27.4, 48.4]; const S = (x, y) => [x - 15, y - 30];
    sh.moveTo(...S(x0, y0)); sh.lineTo(...S(x1, y0)); sh.lineTo(...S(x1, y1)); sh.lineTo(...S(x0, y1)); sh.lineTo(...S(x0, y0));
    [CO, LW, SK].forEach(([a, b, c, d]) => { const h = new THREE.Path(); h.moveTo(...S(a, b)); h.lineTo(...S(a, d)); h.lineTo(...S(c, d)); h.lineTo(...S(c, b)); h.lineTo(...S(a, b)); sh.holes.push(h); });
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.42, bevelEnabled: false }); const m = new THREE.Mesh(g, [roofM, roofEdge]); m.rotation.x = -H2; m.position.y = 5.23; m.castShadow = m.receiveShadow = true; roofG.add(m);
    // a low parapet kerb around each opening (reads as an opening, not a hole in a texture)
    [CO, LW, SK].forEach(([a, b, c, d]) => { [[a - 0.15, b - 0.15, c + 0.15, b + 0.1], [a - 0.15, d - 0.1, c + 0.15, d + 0.15], [a - 0.15, b, a + 0.1, d], [c - 0.1, b, c + 0.15, d]].forEach((r) => slab(r[0], r[1], r[2], r[3], 5.65, 6.05, roofEdge, roofG)); }); }
  const roof = { set(p) { p = clamp(p); roofG.visible = p > 0.01; roofG.position.y = (1 - ease(p)) * 6; } };
  resets.push(() => roof.set(0));

  // ---- light well (near the bedrooms): shaft + patch; grille cover + drain outlet (teal) on top
  const lwShM = shaftMat(); const lwShaft = add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 16, 20, 1, true), lwShM)); lwShaft.position.copy(W(15, 37.6, 8.6)); lwShaft.renderOrder = 4;
  const lwPatch = add(new THREE.Mesh(new THREE.CircleGeometry(1.9, 36), patchM.clone())); lwPatch.rotation.x = -H2; lwPatch.position.copy(W(15, 37.6, 0.2)); lwPatch.scale.set(1.1, 0.9, 1);
  const grM = std(TEAL, { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 }); const grG = add(new THREE.Group());
  for (let x = LW[0] + 0.35; x < LW[2] - 0.1; x += 0.55) slab(x - 0.06, LW[1] - 0.1, x + 0.06, LW[3] + 0.1, 6.15, 6.3, grM, grG);
  slab(LW[0] - 0.2, LW[1] - 0.2, LW[2] + 0.2, LW[1] + 0.05, 6.1, 6.32, grM, grG); slab(LW[0] - 0.2, LW[3] - 0.05, LW[2] + 0.2, LW[3] + 0.2, 6.1, 6.32, grM, grG);
  const drainG = add(new THREE.Group()); { const spout = slab(17.3, 38.9, 18.9, 39.35, 5.75, 6.05, grM, drainG); spout.castShadow = true; const dp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 5.4, 10), grM); dp.position.copy(W(18.9, 39.1, 3.0)); drainG.add(dp); }
  const lightWell = { set(open, grille = 0, drain = 0) { const e = ease(open); lwShM.opacity = 0.5 * e; lwShaft.visible = e > 0.01; lwPatch.material.opacity = 0.55 * e; lwPatch.visible = e > 0.01; rise(grG, grille); rise(drainG, drain); } };
  resets.push(() => lightWell.set(0));

  // ---- skylight over the stair: glass on a dark frame + a light fall
  const skyG = add(new THREE.Group()); const frM = std('#2A3B52', { roughness: 0.45, metalness: 0.25 }); const glM = std('#CFE3F2', { roughness: 0.15, transparent: true, opacity: 0.5, emissive: new THREE.Color('#FFE7A8'), emissiveIntensity: 0.0 });
  slab(SK[0] - 0.2, SK[1] - 0.2, SK[2] + 0.2, SK[3] + 0.2, 6.55, 6.65, glM, skyG);
  [[SK[0] - 0.25, SK[1] - 0.25, SK[2] + 0.25, SK[1]], [SK[0] - 0.25, SK[3], SK[2] + 0.25, SK[3] + 0.25], [SK[0] - 0.25, SK[1], SK[0], SK[3]], [SK[2], SK[1], SK[2] + 0.25, SK[3]]].forEach((r) => slab(r[0], r[1], r[2], r[3], 6.05, 6.72, frM, skyG));
  const sFallM = shaftMat(); sFallM.side = THREE.DoubleSide; const sFall = slab(20.4, 30.6, 26.0, 34.1, 0.6, 6.0, sFallM); sFall.renderOrder = 4;
  const skylight = { set(p, light = 0) { p = clamp(p); skyG.visible = p > 0.01; skyG.position.y = (1 - ease(p)) * 4; glM.emissiveIntensity = 0.8 * clamp(light); sFallM.opacity = 0.3 * clamp(light); sFall.visible = light > 0.01; } };
  resets.push(() => skylight.set(0));

  // ---- the sun: a warm sphere that sweeps along the strip (front → back), high above
  const sunM = new THREE.MeshBasicMaterial({ color: '#FFD36B', toneMapped: false }); const sunG = add(new THREE.Group());
  const sunB = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 16), sunM); sunG.add(sunB);
  const haloM = new THREE.MeshBasicMaterial({ color: '#FFC24A', transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(2.8, 24, 16), haloM));
  const endLightM = shaftMat(); const endLights = [[15, 4, 0], [15, 54, 0]].map(([x, y]) => { const m = add(new THREE.Mesh(new THREE.CircleGeometry(6, 40), endLightM)); m.rotation.x = -H2; m.position.copy(W(x, y, 0.25)); m.scale.set(1.9, 1, 1); return m; });
  const sun = { set(p, u = 0.5, ends = 0) { p = clamp(p); sunG.visible = p > 0.01; sunG.scale.setScalar(Math.max(0.001, backOut(p))); const y = -6 + 72 * clamp(u); sunG.position.copy(W(15, y, 24 + 6 * Math.sin(Math.PI * clamp(u))));
      endLightM.opacity = 0.32 * clamp(ends); endLights.forEach((m) => (m.visible = ends > 0.01)); } };
  resets.push(() => sun.set(0));

  // ---- breeze arrows: front gate → front door → courtyard → lobby → bedroom door → rear garden
  const BR = [[[12.3, -1.5, 3.2], [12.3, 10.5, 3.2]], [[12.8, 12.5, 3.2], [21.5, 24.5, 3.4]], [[22, 27, 3.4], [16, 36.6, 3.2]], [[16.6, 38, 3.2], [22.8, 49.5, 3.0]], [[23.2, 51, 3.0], [23.2, 58.5, 2.6]]];
  const breezeA = BR.map(([a, b]) => ov.arrow(a, b, TEAL, 0.32));
  const breeze = { set(p) { breezeA.forEach((a, i) => a.set(clamp(p * BR.length - i * 0.85))); } };
  resets.push(() => breeze.set(0));
  // rear doors of the bedrooms (house doors 6, 7): chapters set house.ground.doors[k].open

  // ---- side driveway (the parking trap): red strip road → back, a garage block at the back, a lost-width slab over the rooms, a narrowing wall
  const drvG = add(new THREE.Group()); drvG.position.copy(W(29.4, 30, 0)); const drvIn = new THREE.Group(); drvG.add(drvIn);
  const drvM = glowM(RED, 0.55, 0.4), lostM = glowM(RED, 0.32, 0.3), garM = std('#B88C84', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
  const local = (x0, y0, x1, y1, z0, z1, m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0), m); me.position.set((x0 + x1) / 2 - 29.4, (z0 + z1) / 2, 30 - (y0 + y1) / 2); drvIn.add(me); return me; };
  const drvStrip = local(21.6, 0.7, 29.3, 48.6, 0.46, 0.62, drvM); drvStrip.renderOrder = 2;
  const lost = local(21.7, 10.4, 26.5, 47.6, 0.66, 5.0, lostM); lost.renderOrder = 3;
  const garage = local(20.6, 49.0, 29.2, 58.8, 0.1, 6.4, garM); garage.castShadow = true;
  const narrowW = local(21.2, 10.5, 21.7, 47.5, 0.1, 5.2, iwM); narrowW.castShadow = true;
  const driveway = { set(p, fold = 0) { p = clamp(p); const f = ease(fold); drvG.visible = p > 0.01 && f < 0.99; drvIn.scale.set(Math.max(0.001, 1 - f), Math.max(0.001, backOut(p)), 1); } };
  resets.push(() => driveway.set(0));
  const widen = zone([19.4, 10.4, 26.6, 47.6], 0.15, 0.5, TEAL, 0.5);

  // ---- parking: car (+ door leaves + clearance strips), covered bay in the front band, walking path, sit-out
  const CS = 0.8; const car = makeFurniture({ type: 'car' }); car.scale.setScalar(CS); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#D8DEE6'); car.children[1].material.color.set('#5C7088'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clrM = glowM(TEAL, 0.55); const clears = [0, 1].map(() => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), clrM)); m.renderOrder = 2; return m; });
  const walkPath = zone([10.7, 1.0, 13.9, 9.7], 0.25, 0.34, TEAL, 0.6);
  const CAR = [23, 5.2];
  const bayM = glowM(TEAL, 0.32, 0.35); const bayG = add(new THREE.Group()); { const b = slab(19.6, 10.4, 26.6, 21.2, 0.15, 5.0, bayM, bayG); b.renderOrder = 3; const e = slab(19.5, 10.3, 26.7, 10.6, 0.15, 5.4, glowM(TEAL, 0.7, 0.6), bayG); e.renderOrder = 3; }
  const chairM = std('#E2D5C2', { roughness: 0.8 }), tabM = std('#8B6A4E', { roughness: 0.6 }); const sitG = add(new THREE.Group());
  [[3.6, 5.6, 0.5], [7.6, 5.6, -0.5]].forEach(([x, y, r]) => { const c = new THREE.Group(); const s = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.3, 1.5, 2, 0.1), chairM); s.position.y = 0.65; const b = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 0.25, 2, 0.08), chairM); b.position.set(0, 1.9, -0.62);
    c.add(s, b); c.children.forEach((m) => (m.castShadow = true)); c.position.copy(W(x, y, 0.14)); c.rotation.y = r + (x < 5.6 ? -H2 : H2); sitG.add(c); });
  { const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.12, 20), tabM); tb.position.copy(W(5.6, 5.6, 1.8)); const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.66, 8), tabM); lg.position.copy(W(5.6, 5.6, 0.97)); tb.castShadow = true; sitG.add(tb, lg); }
  const sitP = makeFurniture({ type: 'plant', r: 0.6, h: 0.9 }); sitP.position.copy(W(1.6, 8.4, 0.14)); sitG.add(sitP);
  const parking = { car, walkPath,
    setCar(p, x = CAR[0], y = CAR[1], doorsOpen = 0, travel = 0) { const k = ease(p); car.visible = k > 0.01; car.position.copy(W(x, y - (1 - ease(p)) * 14 + travel, 0)); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen)));
      const hw = 2.95 * CS; clrM.opacity = 0.55 * clamp(doorsOpen); clears.forEach((m, i) => { const sg = i ? 1 : -1; const x0 = x + sg * hw, x1 = x + sg * (hw + 2.6 * CS); m.visible = doorsOpen > 0.01 && k > 0.01;
        m.scale.set(Math.abs(x1 - x0), 1, 4.1 * CS); m.position.copy(W((x0 + x1) / 2, y + travel - 2.35 * CS, 0.27)); }); },
    bay(p) { p = clamp(p); bayG.visible = p > 0.01; bayG.scale.set(1, Math.max(0.001, backOut(p)), 1); },
    sit(p) { p = clamp(p); sitG.visible = p > 0.01; sitG.scale.setScalar(Math.max(0.001, backOut(p))); } };
  resets.push(() => { parking.setCar(0); walkPath.set(0); parking.bay(0); parking.sit(1); });

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [15, 63, -1.22], FRONT = [15, -2.2, -1.22];
  const b3 = (kick, l1, l2, s1 = 84, s2 = 64, kc = ORANGE) => (x, w, h) => { paper(x, w, h); txt(x, kick, 60, 90, 44, kc, 'Inter', 800, 'left', 8); txt(x, l1, 60, 195, s1, INKB); if (l2) txt(x, l2, 60, 298, s2, INKB); };
  const boards = {
    title: board(12.5, 4.4, (x, w, h) => { paper(x, w, h); txt(x, '30×60', w / 2, h * 0.42, 220, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 54, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    rules: board(11, 3.8, b3('SETBACKS', 'set by your local authority', '+ coverage and floors', 76, 62), { pos: BACK, leg: 3.4 }),
    order: board(10.5, 3.6, b3('ON A LONG PLOT', 'order before size', 'front · middle · back', 96, 60), { pos: BACK, leg: 3.4 }),
    lost: board(10.5, 3.6, b3('A SIDE CORRIDOR', 'floor area lost', 'and usually dark', 96, 64, RED), { pos: BACK, leg: 3.4 }),
    roofEng: board(11, 3.8, b3('DESIGN WITH YOUR ENGINEER', 'cover or grille', 'waterproofing + a drain', 90, 62), { pos: BACK, leg: 3.4 }),
    measure: board(9.5, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: BACK, leg: 3.4 }),
    setback: board(11, 3.8, b3('FRONT SETBACK', 'what is allowed there?', 'check with your local authority', 80, 56), { pos: BACK, leg: 3.4 }),
    paper: board(12.5, 4.2, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'TODAY', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'a line', w * 0.25, 235, 116, INKB, 'Cormorant', 700, 'center'); txt(x, 'on a drawing', w * 0.25, 350, 60, INKB, 'Cormorant', 700, 'center');
      txt(x, 'TOMORROW', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'a wall', w * 0.75, 235, 116, INKB, 'Cormorant', 700, 'center'); txt(x, 'to break', w * 0.75, 350, 60, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11.5, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 30×60', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['three bands', 'no long corridor', 'light from above', 'cars at the front', 'a rear garden'], 180, 110, 70); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 15.2, yaw: -0.55, pitch: 0.94, tx: 980, ty: 600, fx: 15, fy: 30, fz: 2 },
    hero: { s: 14.6, yaw: -0.62, pitch: 1.0, tx: 1030, ty: 600, fx: 15, fy: 30, fz: 3 },
    top: { s: 16.5, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 15, fy: 30, fz: 0 },
    front: { s: 20, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 15, fy: 11, fz: 1.5 },
    mid: { s: 20, yaw: -0.55, pitch: 0.88, tx: 1150, ty: 640, fx: 15, fy: 28.5, fz: 2.5 },
    back: { s: 18, yaw: -0.4, pitch: 0.85, tx: 1150, ty: 640, fx: 15, fy: 46, fz: 2 },
    court: { s: 22, yaw: -0.9, pitch: 0.95, tx: 1150, ty: 620, fx: 20, fy: 27, fz: 3 },
    gate: { s: 20, yaw: -0.25, pitch: 0.92, tx: 1150, ty: 600, fx: 15, fy: 7, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 15, y = 30 - v.z; return Object.assign({ s: 42, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P59 = { boardCam, root, W, house, ov, plan: PLAN59, dims, strips, buildable, buildLine, bands, neighbours, outdoor, corridor, dark, through, wet, stair, courtFill, court, roof,
    lightWell, skylight, sun, breeze, driveway, widen, parking, boards, cams, dashLoop, zone, CX, CY,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P59.reset();
  return P59;
}
