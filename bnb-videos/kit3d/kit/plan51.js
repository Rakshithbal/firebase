// Y51 kit · 25x40 house plan (generic example) on the BNB tile: a narrow plot that feels open. One long living · dining · kitchen space with a
// side courtyard notch (right side, where living meets dining), bedrooms + a grouped bath block at the back off a short central corridor that ends
// in a back window (the long view), an open stair in the living room, and every prop the script names built as 3D objects.
// Copies helpers from kit/plan45.js (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Props: dimension bars (25 / 40), setback strips (front, back, side — the sides can flicker), buildable glow + dashed line, two plain grey
// neighbour blocks, planned outdoor pieces (paved front court, side passage with planters, back yard with a drying line), removable inside walls
// (closed box → one open space; the kitchen wall drops to a counter), a dark/red "small rooms" overlay, a sightline (dashed, front door → back
// window + a plant beyond; red stub when blocked), an exhaust fan, bedroom/bath blocks that slide in, a glowing wet wall, a dashed G+1 ghost, a
// court fill block (the notch is "cut" in chapter 3), sun shaft + warm patch, a slatted court cover with rain that stops on it and air arrows,
// high ventilator strips + light arrows, a stepped stair with a solid side wall (red) or an open rail (teal) + a light fall, light-source arrows
// (front / back / top / side), a blank end-wall plate, a low vent facing the bedroom (red → high, teal), a front wall (tall solid + solid gate,
// red · or a low wall with a grille and grille gate), a car (+ doors, clearance strips) + scooters, a walking path, a sit-out (two chairs + a
// table) and 3D boards (canvas texture on a thin rounded slab, face 0.2 proud + polygonOffset).
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (25×40).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 12.5, z, 20 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', SKY = '#9CC4F0';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const H2 = Math.PI / 2;

// ---- generic 25x40 example (feet). Buildable area = foot; the margins around it stand for the setbacks (illustrative, never labelled).
export const PLAN51 = {
  name: '25x40 open 2BHK with a side courtyard (Y51 generic example)', plot: [25, 40], foot: [3.2, 10, 24.2, 35.2], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [3.2, 10, 24.2, 18], floor: 'wood', color: '#CFA77C' },
    { n: 'Kitchen', r: [3.2, 18, 9.6, 24], floor: 'tile', color: '#E7E1D6' },
    { n: 'Dining', r: [9.6, 18, 19, 24], floor: 'wood', color: '#D2B48F' },
    { n: 'Court', r: [19, 18, 24.2, 24], floor: 'stone' },
    { n: 'Corridor', r: [10.6, 24, 13.4, 35.2], floor: 'wood', color: '#D8BE98' },
    { n: 'Bed 1', r: [3.2, 24, 10.6, 35.2], floor: 'wood', color: '#D6B892' },
    { n: 'Bath 1', r: [13.4, 24, 16.4, 29.6], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bath 2', r: [13.4, 29.6, 16.4, 35.2], floor: 'tile', color: '#CFDCDD' },
    { n: 'Bed 2', r: [16.4, 24, 24.2, 35.2], floor: 'wood', color: '#D9BC96' }],
  walls: [[3.2, 10, 3.2, 35.2, -1], [24.2, 10, 24.2, 18, -1], [24.2, 24, 24.2, 35.2, -1], [3.2, 35.2, 24.2, 35.2, -1],
    [3.2, 10, 10.9, 10, -1], [13.3, 10, 24.2, 10, -1], [19, 18, 24.2, 18, -1], [19, 18, 19, 24, -1], [19, 24, 24.2, 24, -1],
    [3.2, 24, 10.6, 24, 5], [10.6, 24, 10.6, 25.0, 5], [10.6, 27.5, 10.6, 35.2, 5],
    [13.4, 24, 13.4, 24.6, 6], [13.4, 26.8, 13.4, 30.4, 6], [13.4, 32.6, 13.4, 35.2, 7], [13.4, 24, 16.4, 24, 6],
    [13.4, 29.6, 16.4, 29.6, 7], [16.4, 24, 16.4, 35.2, 8]],
  doors: [[10.9, 10, 2.4, 0], [10.6, 25.0, 2.5, H2], [13.4, 24.6, 2.2, H2], [13.4, 30.4, 2.2, H2], [16.6, 24, 2.2, 0]],
  windows: [[4.6, 10, 9.6, 10], [15.2, 10, 22.6, 10], [3.2, 11.8, 3.2, 16.2], [19.6, 18, 23.6, 18], [19, 18.8, 19, 23.2], [3.2, 19.6, 3.2, 22.4],
    [3.2, 28, 3.2, 32], [5, 35.2, 8.8, 35.2], [11.1, 35.2, 12.9, 35.2], [18, 35.2, 22.6, 35.2]],
  furniture: [
    { room: 0, type: 'rug', x: 17.6, y: 13.9, w: 5.6, d: 4 }, { room: 0, type: 'sofa', x: 17.6, y: 16.6, w: 5.6, d: 2.2 }, { room: 0, type: 'coffeeTable', x: 17.6, y: 13.8 },
    { room: 0, type: 'tvUnit', x: 17.6, y: 10.9, w: 4, d: 0.9 },
    { room: 1, type: 'counter', x: 4.3, y: 21, w: 5, d: 1.6, rot: 90 }, { room: 2, type: 'dining', x: 15.2, y: 21, w: 3.4, d: 2.4 },
    { room: 5, type: 'bed', x: 6.9, y: 31.4, w: 4.4, d: 6.2 }, { room: 5, type: 'wardrobe', x: 4.1, y: 26.6, w: 3, d: 1.2, rot: 90 },
    { room: 6, type: 'wc', x: 15.5, y: 25.4, rot: -90 }, { room: 7, type: 'wc', x: 15.5, y: 34, rot: -90 },
    { room: 8, type: 'bed', x: 20.3, y: 31.4, w: 4.4, d: 6.2 }, { room: 8, type: 'wardrobe', x: 23.3, y: 26.8, w: 3, d: 1.2, rot: -90 }],
  trees: [[21.6, 21, 0.75, 1.5]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan51(opts = {}) {
  const house = buildHouse(PLAN51); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const arrowCol = (a, col) => { a.g.children.forEach((c) => { c.material.color.set(col); c.material.emissive.set(col); }); };
  const lerpC = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(u));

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
  function dimBar(a, b) { const g = add(new THREE.Group()); const A = W(...a), B = W(...b), d = B.clone().sub(A); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), dimM); g.add(bar);
    const tk = [A, B].map((p) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dimM); t.position.copy(p); g.add(t); return t; });
    const o = { set(p) { p = clamp(p); g.visible = p > 0.01; const e = ease(p), L = Math.max(0.001, d.length() * e); bar.scale.z = L; bar.position.copy(A).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); tk[1].position.copy(A).add(d.clone().multiplyScalar(e)); } };
    resets.push(() => o.set(0)); return o; }
  const dims = { front: dimBar([0, -1.6, -0.9], [25, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 40, -0.9]) };

  // ---- setbacks + buildable area
  const F = PLAN51.foot;
  const strips = { front: zone([0.45, 0.45, 24.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], F[3]], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2] + 0.05, F[1], 24.55, F[3]], 0.22, 0.3, ORANGE, 0.5), back: zone([0.45, F[3], 24.55, 39.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- two plain grey neighbour blocks on the tile margins (no detail); set(h, press, hR)
  const nbM = std('#7A8698', { roughness: 0.85 }); const nbR = std('#7A8698', { roughness: 0.85 });
  const nbs = [[-1.75, nbM], [26.75, nbR]].map(([x, m]) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(2.5, 1, 37, 2, 0.1), m)); b.castShadow = b.receiveShadow = true; b.userData.x = x; return b; });
  const neighbours = { set(h, press = 1, hR, colR) { [h, hR ?? h].forEach((hh, i) => { const b = nbs[i]; const k = clamp(hh); b.visible = k > 0.01; const H = Math.max(0.001, 13 * ease(k));
      b.scale.y = H; b.position.copy(W(b.userData.x + (i ? 1 : -1) * 4 * (1 - ease(press)), 20, -1.22 + H / 2)); }); nbR.color.set(colR || '#7A8698'); } };
  resets.push(() => neighbours.set(0));

  // ---- planned outdoor pieces: paved front court, side passage (paving + planters), back yard (paving + drying line with cloths)
  function paverTex(base, line, n = 8) { const T = canvasTex(512, 512); T.x.fillStyle = base; T.x.fillRect(0, 0, 512, 512); T.x.strokeStyle = line; T.x.lineWidth = 6;
    for (let k = 0; k <= n; k++) { const v = k * 512 / n; T.x.beginPath(); T.x.moveTo(v, 0); T.x.lineTo(v, 512); T.x.stroke(); T.x.beginPath(); T.x.moveTo(0, v); T.x.lineTo(512, v); T.x.stroke(); }
    T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; return T.t; }
  const pave = (r, base, line, rep) => { const tx = paverTex(base, line); tx.repeat.set(rep[0], rep[1]); const top = std('#FFFFFF', { map: tx, roughness: 0.85 }), side = std(base, { roughness: 0.9 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(r[2] - r[0], 0.12, r[3] - r[1]), [side, side, top, side, side, side]); m.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.08)); m.receiveShadow = true; return m; };
  const courtG = add(new THREE.Group()); courtG.add(pave([0.55, 0.9, 24.45, 9.7], '#D9CFBF', '#B9AC98', [3, 1.2]));
  const sideG = add(new THREE.Group()); sideG.add(pave([0.55, 10.3, 2.85, 34.9], '#CFC6B6', '#B0A590', [0.35, 3.2]));
  const planterM = std('#B77E5B', { roughness: 0.8 });
  [13.5, 22.5, 31.5].forEach((y, i) => { const pl = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.9, 2.6, 2, 0.08), planterM); pl.position.copy(W(1.05, y, 0.6)); pl.castShadow = true; sideG.add(pl);
    const p = makeFurniture({ type: 'plant', r: 0.5, h: 0.6 }); p.position.copy(W(1.05, y, 0.75)); sideG.add(p); });
  const yardG = add(new THREE.Group()); yardG.add(pave([0.55, 35.9, 24.45, 39.45], '#CBD2B4', '#A9B08E', [3, 0.45]));
  const postM = std('#2A3B52', { roughness: 0.5 });
  [[4.5, 38.2], [20.5, 38.2]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.6, 0.22), postM); p.position.copy(W(x, y, 2.4)); p.castShadow = true; yardG.add(p); });
  { const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 16, 6), std('#EEF3FA')); ln.rotation.z = H2; ln.position.copy(W(12.5, 38.2, 4.6)); yardG.add(ln);
    ['#F1ECE3', '#8FB9D6', '#E6C9A8', '#A7C8B0', '#F1ECE3'].forEach((c, i) => { const cl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6 - (i % 2) * 0.4, 0.06), std(c, { roughness: 0.9 })); cl.position.copy(W(6.3 + i * 3.0, 38.2, 4.55 - (1.6 - (i % 2) * 0.4) / 2)); cl.castShadow = true; yardG.add(cl); }); }
  const yardPlant = makeFurniture({ type: 'plant', r: 0.8, h: 1.1 }); yardPlant.position.copy(W(12, 37.0, 0.14)); yardG.add(yardPlant);
  const rise = (g, p) => { p = clamp(p); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, backOut(p)), 1); };
  const outdoor = { set(front, back, side) { rise(courtG, front); rise(yardG, back ?? front); rise(sideG, side ?? front); }, plant: yardPlant };
  resets.push(() => outdoor.set(1, 1, 1));

  // ---- removable inside walls (the closed box): living | kitchen + dining, kitchen | dining (drops to the counter), corridor blank wall, and two
  //      extra small-room walls. set(p): 1 = standing, 0 = sunk away. Walls sit between house walls, never sharing a plane with them.
  const iwM = std('#EFE6D8', { roughness: 0.85 }), iwCap = std('#4A4540', { roughness: 0.6 });
  function iwall(x0, y0, x1, y1, h = 5.2) { const g = add(new THREE.Group()); const len = Math.hypot(x1 - x0, y1 - y0); const b = new THREE.Mesh(new RoundedBoxGeometry(len, 1, 0.5, 2, 0.06), iwM); b.castShadow = b.receiveShadow = true; g.add(b);
    const c = new THREE.Mesh(new THREE.BoxGeometry(len + 0.01, 0.12, 0.51), iwCap); g.add(c); g.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2)); g.rotation.y = Math.atan2(y1 - y0, x1 - x0);
    const o = { g, set(p, col) { p = clamp(p); g.visible = p > 0.01; const hh = Math.max(0.001, h * ease(p)); b.scale.y = hh; b.position.y = hh / 2; c.position.y = hh + 0.06; } }; resets.push(() => o.set(0)); return o; }
  const inner = { living: iwall(3.5, 18, 18.72, 18), kitchen: iwall(9.6, 18.3, 9.6, 23.72), corr: iwall(10.88, 24, 13.12, 24), a: iwall(12.6, 10.3, 12.6, 17.72), b: iwall(14.0, 18.3, 14.0, 23.72),
    set(p) { ['living', 'kitchen', 'corr', 'a', 'b'].forEach((k) => inner[k].set(p)); } };
  // kitchen counter block (replaces the kitchen wall); white body + dark top
  const ctrG = add(new THREE.Group()); { const c = makeFurniture({ type: 'counter', w: 4.6, d: 1.5 }); c.rotation.y = H2; ctrG.add(c); ctrG.position.copy(W(9.9, 21, 0.12)); }
  const counter = { set(p) { p = clamp(p); ctrG.visible = p > 0.01; ctrG.scale.set(1, Math.max(0.001, backOut(p)), 1); } };
  resets.push(() => counter.set(1));

  // ---- darkness + red "small rooms" floor glows (the closed box)
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const darkBox = slab(3.55, 10.35, 23.85, 34.85, 0.5, 5.0, darkM); darkBox.renderOrder = 3;
  const redRooms = [[3.6, 10.4, 12.3, 17.6], [12.9, 10.4, 23.8, 17.6], [3.6, 18.4, 9.3, 23.6], [9.9, 18.4, 13.7, 23.6], [14.3, 18.4, 18.6, 23.6]].map((r) => zone(r, 0.14, 0.34, RED, 0.45));
  const dark = { set(a, red = 0) { darkM.opacity = 0.62 * clamp(a); darkBox.visible = darkM.opacity > 0.01; redRooms.forEach((z) => z.set(clamp(red), clamp(red))); } };
  resets.push(() => dark.set(0, 0));

  // ---- sightline: front door → back window (+ the plant beyond). blocked = red stub at the first wall; open = teal to the end, glow at the window
  const SX = 12.1;
  const sightFull = dashLoop([[SX, 2.5], [SX, 37.2]], 3.0, TEAL, { closed: false, w: 0.34, h: 0.22, dash: 1.0, gap: 0.5 });
  const sightStub = dashLoop([[SX, 2.5], [SX, 17.4]], 3.0, RED, { closed: false, w: 0.34, h: 0.22, dash: 1.0, gap: 0.5 });
  const eyeM = std('#FFFFFF', { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.6 }); const eye = add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), eyeM)); eye.position.copy(W(SX, 2.2, 3.0));
  const endGlowM = new THREE.MeshBasicMaterial({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const endGlow = add(new THREE.Mesh(new THREE.SphereGeometry(1.6, 20, 14), endGlowM)); endGlow.position.copy(W(SX, 35.6, 3.0)); endGlow.renderOrder = 4;
  const sight = { set(p, blocked = 0, glow = 0, pFull) { const b = clamp(blocked); sightFull.set(clamp(pFull ?? p) * (b < 0.5 ? 1 : 0), 1); sightStub.set(clamp(p) * (b >= 0.5 ? 1 : 0), 1);
      eye.visible = p > 0.01; eye.scale.setScalar(Math.max(0.001, backOut(clamp(p * 3)))); eyeM.emissive.set(b >= 0.5 ? RED : TEAL); endGlowM.opacity = 0.55 * clamp(glow); endGlow.visible = glow > 0.01; } };
  resets.push(() => sight.set(0));

  // ---- exhaust fan on the kitchen's outer wall (inside face) beside the window
  const fanG = add(new THREE.Group()); const fanM = std('#DDE3EA', { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 8, 24), fanM); ring.rotation.y = H2; fanG.add(ring); const hub = new THREE.Group(); fanG.add(hub); fanG.userData.hub = hub;
    for (let k = 0; k < 4; k++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.22), fanM); bl.rotation.x = k * H2; bl.position.set(0, 0, 0); hub.add(bl); } }
  fanG.position.copy(W(3.62, 23.1, 4.2));
  const fan = { set(p, spin = 0, t = 0) { p = clamp(p); fanG.visible = p > 0.01; fanG.scale.setScalar(Math.max(0.001, backOut(p))); fanG.userData.hub.rotation.x = t * 9 * clamp(spin); fanM.emissiveIntensity = 0.6 * clamp(spin); } };
  resets.push(() => fan.set(1, 0));

  // ---- bedroom + bath blocks that slide in side by side at the back; the glowing wet wall between the two baths (+ two pipes)
  const bedM = new THREE.MeshStandardMaterial({ color: '#E9C9A0', transparent: true, opacity: 0.7, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12, depthWrite: false });
  const bathBM = new THREE.MeshStandardMaterial({ color: '#BFE3E0', transparent: true, opacity: 0.7, roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.15, depthWrite: false });
  const BLK = [[3.6, 24.4, 10.2, 34.8, bedM], [16.8, 24.4, 23.8, 34.8, bedM], [13.75, 24.4, 16.05, 34.8, bathBM]].map(([x0, y0, x1, y1, m]) => { const me = slab(x0, y0, x1, y1, 0, 4.6, m); me.renderOrder = 3; me.userData.y = (y0 + y1) / 2; return me; });
  const blocks = { set(p, slide = 1) { BLK.forEach((m, i) => { const k = clamp(p * 1.4 - i * 0.2); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, backOut(k))); const off = (1 - ease(slide)) * 9;
      const v = W(0, m.userData.y + off, 2.4 * m.scale.y + 0.1); m.position.z = v.z; m.position.y = v.y; }); bedM.opacity = 0.7 * clamp(p); bathBM.opacity = 0.7 * clamp(p); } };
  resets.push(() => blocks.set(0));
  const wetM = glowM(TEAL, 0.55, 0.5); const wet = slab(13.55, 29.42, 16.25, 29.78, 0.15, 5.45, wetM); wet.renderOrder = 3;
  const wpM = std('#E9EEF4', { roughness: 0.35, metalness: 0.3 }); const wpG = add(new THREE.Group()); [14.3, 15.4].forEach((x) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 5, 10), wpM); c.position.copy(W(x, 29.95, 2.6)); wpG.add(c); });
  const wetWall = { set(p) { p = clamp(p); wet.visible = p > 0.01; wetM.opacity = 0.55 * p; wpG.visible = p > 0.3; wpG.scale.y = Math.max(0.001, ease(p)); } };
  resets.push(() => wetWall.set(0));

  // ---- upper-floor ghost (dashed)
  const GZ = 7.2, GH = 5.2;
  const ghost = (() => { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = F;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, GH, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ + 0.25 + GH / 2)); wb.renderOrder = 3; g.add(wb);
    const lines = []; const z0 = GZ + 0.28, z1 = GZ + 0.25 + GH; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    const o = { set(p, a = 1) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = 0.12 * v;
        g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v, '#EEF3FA'); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; })();
  // a third bedroom that squeezes in (red block pushing into the living space)
  const thirdM = glowM(RED, 0.55, 0.3); const third = slab(3.6, 18.4, 9.3, 23.6, 0.15, 4.6, thirdM); third.renderOrder = 3;
  const squeeze = { set(p) { p = clamp(p); third.visible = p > 0.01; third.scale.set(1, Math.max(0.001, backOut(p)), 1); third.position.y = 0.15 + 4.45 * third.scale.y / 2; thirdM.opacity = 0.55 * p; } };
  resets.push(() => squeeze.set(0));

  // ---- the side courtyard: fill block (closed house), sun shaft + warm patch, slatted cover on posts, rain that stops on it, air arrows out
  const CX = 21.6, CY = 21;
  const fillM = std('#EFE6D8', { roughness: 0.85 }); const fillTopM = std('#D9CDBB', { roughness: 0.7 });
  const fillG = add(new THREE.Group()); { const b = slab(19.32, 18.32, 24.0, 23.68, 0.05, 5.0, fillM, fillG); b.castShadow = b.receiveShadow = true; slab(19.34, 18.34, 23.98, 23.66, 5.0, 5.12, fillTopM, fillG); }
  const notchM = glowM(ORANGE, 0.5, 0.45); const notch = slab(19.3, 18.3, 24.05, 23.7, 0.15, 5.3, notchM); notch.renderOrder = 3;
  const courtFill = { set(p, glow = 0) { p = clamp(p); fillG.visible = p > 0.01; fillG.scale.set(1, Math.max(0.001, ease(p)), 1); notch.visible = glow > 0.01; notchM.opacity = 0.5 * clamp(glow); } };
  resets.push(() => courtFill.set(1));
  const shaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.3, 16, 24, 1, true), shaftM)); shaft.position.copy(W(CX, CY, 8.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patches = [[CX, CY, 2.1], [16.2, 19.6, 1.8], [19.6, 15.6, 1.8]].map(([x, y, r]) => { const p = add(new THREE.Mesh(new THREE.CircleGeometry(r, 40), patchM)); p.rotation.x = -H2; p.scale.set(1.15, 0.85, 1); p.position.copy(W(x, y, 0.2)); return p; });
  const coverG = add(new THREE.Group()); const slatM = std('#2A3B52', { roughness: 0.45, metalness: 0.25, transparent: true, opacity: 1 });
  for (let k = 0; k < 9; k++) slab(19.2, 18.2 + k * 0.7, 24.1, 18.2 + k * 0.7 + 0.34, 6.55, 6.75, slatM, coverG);
  slab(19.1, 18.1, 24.2, 18.3, 6.35, 6.55, slatM, coverG); slab(19.1, 23.7, 24.2, 23.9, 6.35, 6.55, slatM, coverG);
  const glassM = std('#CFE3F2', { roughness: 0.2, transparent: true, opacity: 0.45 }); slab(19.15, 18.15, 24.15, 23.85, 7.05, 7.15, glassM, coverG);
  [[19.2, 18.2], [24.05, 18.2], [19.2, 23.8], [24.05, 23.8]].forEach(([x, y]) => slab(x - 0.1, y - 0.1, x + 0.1, y + 0.1, 5.25, 7.05, slatM, coverG));
  const dropM = new THREE.MeshBasicMaterial({ color: '#D6EAFF', transparent: true, opacity: 0.85, toneMapped: false }); const drops = [];
  for (let k = 0; k < 18; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dropM); d.userData = { x: 19.5 + ((k * 7.3) % 4.4), y: 18.5 + ((k * 3.7) % 5), ph: (k * 0.37) % 1 }; add(d); drops.push(d); }
  const splashM = new THREE.MeshBasicMaterial({ color: '#E6F2FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const splashes = drops.slice(0, 8).map((d) => { const s = add(new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.04, 6, 16), splashM)); s.rotation.x = H2; s.userData = d.userData; return s; });
  const airA = [ov.arrow([20.4, CY, 4.0], [18.2, CY, 10.6], TEAL, 0.17), ov.arrow([22.8, CY, 4.0], [25.2, CY, 10.6], TEAL, 0.17), ov.arrow([CX, 19.2, 4.0], [CX, 16.6, 10.2], TEAL, 0.15)];
  const court = { set(open, cover = 0, rain = 0, t = 0, air = 0) { const e = ease(open); shaftM.opacity = 0.34 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; patches.forEach((p, i) => (p.visible = e > 0.01 && (i === 0 || e > 0.5)));
      const c = clamp(cover); coverG.visible = c > 0.01; coverG.position.set(0, 6 * (1 - ease(c)), 0); glassM.opacity = 0.45 * c;
      const r = clamp(rain); drops.forEach((d) => { const u = (t * 1.6 + d.userData.ph) % 1; d.visible = r > 0.01; const z = 16 - u * (16 - 7.9); d.position.copy(W(d.userData.x, d.userData.y, z)); }); dropM.opacity = 0.85 * r;
      splashes.forEach((s) => { const u = (t * 1.6 + s.userData.ph) % 1; s.visible = r > 0.01 && u > 0.82; s.position.copy(W(s.userData.x, s.userData.y, 7.22)); s.scale.setScalar(0.4 + 3 * (u - 0.82)); }); splashM.opacity = 0.7 * r;
      airA.forEach((a, i) => a.set(clamp(air * 1.3 - i * 0.15))); } };
  resets.push(() => court.set(0));

  // ---- light-source arrows (front, back, top over the court, side)
  const srcA = [ov.arrow([12.5, -4.5, 10], [12.5, 9.4, 4.2], ORANGE, 0.24), ov.arrow([12.5, 44.5, 10], [12.5, 35.9, 4.2], ORANGE, 0.24), ov.arrow([CX, CY, 18.5], [CX, CY, 7.6], ORANGE, 0.24), ov.arrow([-5, 21, 9], [2.5, 21, 3.6], ORANGE, 0.24)];
  const sources = { set(f, b, tp, sd = 0, col) { [f, b, tp, sd].forEach((p, i) => { srcA[i].set(clamp(p)); arrowCol(srcA[i], col || ORANGE); }); } };
  resets.push(() => sources.set(0, 0, 0, 0));

  // ---- high ventilator strips over two inside walls (bed 1 front, bath block front) + light arrows that pass over the wall
  const ventM = std('#DDF0FF', { roughness: 0.15, emissive: new THREE.Color('#FFE7A8'), emissiveIntensity: 0.0, transparent: true, opacity: 0.95 });
  const vFrame = std('#2A3B52', { roughness: 0.45 });
  const VS = [[3.7, 10.1], [13.7, 16.1]]; const ventG = add(new THREE.Group());
  VS.forEach(([a, b]) => { slab(a, 23.62, b, 24.38, 4.05, 4.75, ventM, ventG); slab(a - 0.1, 23.6, b + 0.1, 24.4, 3.93, 4.05, vFrame, ventG); slab(a - 0.1, 23.6, b + 0.1, 24.4, 4.75, 4.87, vFrame, ventG); });
  const vLightA = [ov.arrow([6.9, 20.6, 4.4], [6.9, 28.2, 3.2], '#FFD98A', 0.16), ov.arrow([14.9, 20.6, 4.4], [14.9, 27.6, 3.2], '#FFD98A', 0.16)];
  const vents = { set(p, light = 0) { p = clamp(p); ventG.visible = p > 0.01; ventG.scale.set(1, Math.max(0.001, backOut(p)), 1); ventG.position.y = (1 - p) * 0.0; ventM.emissiveIntensity = 0.9 * clamp(light); vLightA.forEach((a, i) => a.set(clamp(light * 1.3 - i * 0.2))); } };
  resets.push(() => vents.set(0));
  // the misplaced vent (mistake 4): low on the court wall facing bed 2 (red) → moves high (teal)
  const mvM = std(RED, { roughness: 0.3, emissive: new THREE.Color(RED), emissiveIntensity: 0.5 });
  const mv = slab(19.9, 23.6, 23.3, 24.4, 0, 0.7, mvM);
  const badVent = { set(p, up = 0) { p = clamp(p); mv.visible = p > 0.01; mv.scale.set(1, Math.max(0.001, backOut(p)), 1); const u = ease(up); mv.position.y = 1.6 + (4.4 - 1.6) * u; const c = lerpC(RED, TEAL, u); mvM.color.copy(c); mvM.emissive.copy(c); } };
  resets.push(() => badVent.set(0));

  // ---- the stair in the living room (along the left wall, rising towards the back): a solid side wall (red) or an open rail (teal); light fall
  const stG = add(new THREE.Group()); const stM = std('#CFC6BA', { roughness: 0.7 });
  for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55 * (k + 1), 0.74), stM); st.position.copy(W(4.95, 11.1 + k * 0.76 + 0.37, 0.12 + 0.275 * (k + 1))); st.castShadow = st.receiveShadow = true; stG.add(st); }
  const swM = std(RED, { roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.2 });
  const solidW = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(6.1, 0); s.lineTo(6.1, 4.7 + 1.0); s.lineTo(0, 1.6); s.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }); const m = new THREE.Mesh(g, swM); m.castShadow = true; m.rotation.y = H2; m.position.copy(W(6.5, 11.0, 0.12)); m.position.x -= 0.15; stG.add(m); return m; })();
  const railM = std(TEAL, { roughness: 0.4, metalness: 0.2, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }); const railG = new THREE.Group(); stG.add(railG);
  for (let k = 0; k < 8; k++) { const y = 11.1 + k * 0.76 + 0.37, z0 = 0.12 + 0.55 * (k + 1); const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.9, 0.1), railM); p.position.copy(W(6.15, y, z0 + 1.45)); railG.add(p); }
  { const a = W(6.15, 11.2, 0.12 + 0.55 + 2.9), b = W(6.15, 17.0, 0.12 + 4.4 + 2.9), d = b.clone().sub(a); const hr = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, d.length()), railM); hr.position.copy(a).add(b).multiplyScalar(0.5); hr.lookAt(hr.position.clone().add(d)); railG.add(hr); }
  const sFallM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
  const sFall = slab(3.6, 11.9, 13.5, 16.1, 0.6, 4.3, sFallM); sFall.renderOrder = 4;
  const stair = { set(p, open = 0, light = 0) { p = clamp(p); stG.visible = p > 0.01; stG.scale.set(1, Math.max(0.001, backOut(p)), 1); const o = ease(open); solidW.visible = o < 0.98; solidW.scale.set(1, Math.max(0.001, 1 - o), 1);
      railG.visible = o > 0.02; railG.scale.set(1, Math.max(0.001, o), 1); sFallM.opacity = 0.32 * clamp(light); sFall.visible = light > 0.01; } };
  resets.push(() => stair.set(0));

  // ---- blank end wall (mistake 3): a grey-red plate outside the corridor's back window
  const ewM = std('#8A6E66', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const ew = slab(10.85, 35.62, 13.15, 35.82, 0.2, 5.1, ewM);
  const endWall = { set(p) { p = clamp(p); ew.visible = p > 0.01; ew.scale.set(1, Math.max(0.001, ease(p)), 1); ew.position.y = 0.2 + 4.9 * ew.scale.y / 2; } };
  resets.push(() => endWall.set(0));

  // ---- front boundary: a tall solid wall + solid gate (red), or a low wall with a grille above + a grille gate. set(tall, low, red)
  const BY = 0.55, GX0 = 9.4, GX1 = 23.6;
  const tallM = std('#C8B8A6', { roughness: 0.85, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const tallGateM = std('#8E3A2E', { roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.15 });
  const tallG = add(new THREE.Group()); [[0.4, GX0], [GX1, 24.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 6.4, 0.6), tallM); m.position.copy(W((a + b) / 2, BY, 3.2)); m.castShadow = m.receiveShadow = true; tallG.add(m); });
  { const m = new THREE.Mesh(new THREE.BoxGeometry(GX1 - GX0 - 0.1, 6.2, 0.3), tallGateM); m.position.copy(W((GX0 + GX1) / 2, BY, 3.15)); m.castShadow = true; tallG.add(m); }
  const lowM = std('#E8DCC8', { roughness: 0.85 }), capM = std('#B89B78'), grM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const lowG = add(new THREE.Group());
  [[0.4, GX0], [GX1, 24.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 1.6, 0.55), lowM); m.position.copy(W((a + b) / 2, BY, 0.8)); m.castShadow = m.receiveShadow = true; lowG.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.1, 0.18, 0.7), capM); c.position.copy(W((a + b) / 2, BY, 1.69)); lowG.add(c);
    for (let x = a + 0.35; x < b - 0.2; x += 0.6) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.6, 0.09), grM); bar.position.copy(W(x, BY, 3.08)); lowG.add(bar); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.14, 0.14), grM); top.position.copy(W((a + b) / 2, BY, 4.4)); lowG.add(top); });
  [0.4, GX0, GX1, 24.6].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.8, 0.8), capM); p.position.copy(W(Math.min(24.2, Math.max(0.8, x)), BY, 2.4)); p.castShadow = true; lowG.add(p); });
  { const lg = new THREE.Group(); const L = GX1 - GX0 - 0.9; [[0.5, L, 0.16], [4.1, L, 0.16], [1.6, L, 0.12]].forEach(([z, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), grM); m.position.copy(W((GX0 + GX1) / 2, BY + 0.05, z)); lg.add(m); });
    for (let x = GX0 + 0.7; x < GX1 - 0.5; x += 0.55) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.6, 0.08), grM); b.position.copy(W(x, BY + 0.05, 2.3)); lg.add(b); } lowG.add(lg); }
  const frontWall = { set(tall, low, red = 0) { rise(tallG, tall); tallM.emissiveIntensity = 0.3 * clamp(red); rise(lowG, low); } };
  resets.push(() => frontWall.set(0, 1));

  // ---- parking: car (+ door leaves + clearance strips), scooters in a corner, a teal walking path, a sit-out (two chairs + a small table)
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => { s.scale.setScalar(0.9); add(s); });
  const scoot = { set(p) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(1.6 + i * 1.5, 5.6 - (1 - k) * 8)); }); } };
  const CS = 0.78; const car = makeFurniture({ type: 'car' }); car.scale.setScalar(CS); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#D8DEE6'); car.children[1].material.color.set('#5C7088'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clrM = glowM(TEAL, 0.55); const clears = [0, 1].map(() => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), clrM)); m.renderOrder = 2; return m; });
  const walkPath = zone([9.9, 1.0, 13.9, 9.6], 0.25, 0.33, TEAL, 0.6);
  const CAR = [18.6, 5.3];
  const chairM = std('#E2D5C2', { roughness: 0.8 }), tabM = std('#8B6A4E', { roughness: 0.6 }); const sitG = add(new THREE.Group());
  [[16.6, 5.4, 0.5], [20.6, 5.4, -0.5]].forEach(([x, y, r]) => { const c = new THREE.Group(); const s = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.3, 1.5, 2, 0.1), chairM); s.position.y = 0.65; const b = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 0.25, 2, 0.08), chairM); b.position.set(0, 1.9, -0.62);
    c.add(s, b); c.children.forEach((m) => (m.castShadow = true)); c.position.copy(W(x, y, 0.14)); c.rotation.y = r + (x < 18 ? -H2 : H2); sitG.add(c); });
  { const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.12, 20), tabM); tb.position.copy(W(18.6, 5.4, 1.8)); const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.66, 8), tabM); lg.position.copy(W(18.6, 5.4, 0.97)); tb.castShadow = true; sitG.add(tb, lg); }
  const sitP = makeFurniture({ type: 'plant', r: 0.6, h: 0.9 }); sitP.position.copy(W(22.8, 8.2, 0.14)); sitG.add(sitP);
  const parking = { scoot, car, walkPath,
    setCar(p, x = CAR[0], y = CAR[1], doorsOpen = 0, out = 0) { const k = ease(p) * (1 - ease(out)); car.visible = k > 0.01; car.position.copy(W(x, y - (1 - ease(p)) * 14 - ease(out) * 14, 0)); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen)));
      const hw = 2.95 * CS; clrM.opacity = 0.55 * clamp(doorsOpen); clears.forEach((m, i) => { const sg = i ? 1 : -1; const x0 = x + sg * hw, x1 = x + sg * (hw + 2.6 * CS); m.visible = doorsOpen > 0.01 && k > 0.01;
        m.scale.set(Math.abs(x1 - x0), 1, 4.1 * CS); m.position.copy(W((x0 + x1) / 2, y - 2.35 * CS, 0.27)); }); },
    sit(p) { p = clamp(p); sitG.visible = p > 0.01; sitG.scale.setScalar(Math.max(0.001, backOut(p))); } };
  resets.push(() => { scoot.set(0); parking.setCar(0); walkPath.set(0); parking.sit(0); });

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [12.5, 42.2, -1.22], FRONT = [12.5, -1.9, -1.22];
  const b3 = (kick, l1, l2, s1 = 84, s2 = 64) => (x, w, h) => { paper(x, w, h); txt(x, kick, 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, l1, 60, 195, s1, INKB); if (l2) txt(x, l2, 60, 298, s2, INKB); };
  const boards = {
    title: board(12, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '25×40', w / 2, h * 0.42, 210, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    sides: board(9.5, 3.6, b3('SIDE SETBACKS?', 'depends on your plot', '+ your local rules', 76, 70), { pos: BACK, leg: 3.4 }),
    engineer: board(10.5, 3.8, b3('ASK YOUR ENGINEER', 'the buildable area', '+ which walls can have windows', 80, 56), { pos: BACK, leg: 3.4 }),
    jobs: board(10.5, 4.6, (x, w, h) => { paper(x, w, h); txt(x, 'GIVE EACH STRIP A JOB', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); ticks(x, ['front: a paved court', 'back: a small yard', 'side: a passage'], 200, 100, 64); }, { pos: BACK, leg: 3.4 }),
    kitchen: board(10, 3.6, b3('WALL OR COUNTER?', 'decide it together', '+ a good exhaust and a window', 82, 56), { pos: BACK, leg: 3.4 }),
    g1: board(10, 3.6, b3('A THIRD BEDROOM?', 'a G+1 may work better', 'check: engineer + local rules', 76, 56), { pos: BACK, leg: 3.4 }),
    court: board(10, 3.6, b3('SIDE COURTYARD', 'its size and cover:', 'engineer + local rules', 78, 64), { pos: BACK, leg: 3.4 }),
    rail: board(9.5, 3.6, b3('OPEN RAIL', 'safe for children?', 'ask your engineer', 84, 68), { pos: BACK, leg: 3.4 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: BACK, leg: 3.4 }),
    rules: board(10, 3.6, b3('WALL + GATE RULES', 'they vary', 'check with your local authority', 88, 56), { pos: BACK, leg: 3.4 }),
    y45: board(10, 4, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 95, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, '20×40 house plan', 60, 215, 100, '#FFFFFF'); txt(x, 'for very narrow plots  \u25B6', 62, 340, 48, ORANGE, 'Inter', 800); }, { pos: FRONT, leg: 0.6 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 25×40', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['every strip gets a job', 'walls only for privacy', 'one long view', 'a side courtyard', 'borrowed light', 'an open front'], 170, 93, 62); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 17.9, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 12.5, fy: 20, fz: 2 },
    hero: { s: 17.9, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 580, fx: 12.5, fy: 20, fz: 3 },
    top: { s: 20.5, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 12.5, fy: 21, fz: 0 },
    front: { s: 26.9, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 12.5, fy: 9, fz: 1.5 },
    mid: { s: 26.9, yaw: -0.55, pitch: 0.85, tx: 1150, ty: 640, fx: 13, fy: 20, fz: 2.5 },
    court: { s: 31.4, yaw: -0.9, pitch: 0.92, tx: 1150, ty: 620, fx: 19, fy: 19, fz: 3 },
    back: { s: 24.6, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 13, fy: 30, fz: 2 },
    ghost: { s: 16.6, yaw: -0.6, pitch: 1.05, tx: 1100, ty: 660, fx: 12.5, fy: 23, fz: 5 },
    stair: { s: 30, yaw: -1.25, pitch: 1.18, tx: 1150, ty: 560, fx: 5.5, fy: 14, fz: 0.5 },
    gate: { s: 26.9, yaw: -0.25, pitch: 0.92, tx: 1150, ty: 600, fx: 12.5, fy: 5, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 12.5, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P51 = { boardCam, root, W, house, ov, plan: PLAN51, dims, strips, buildable, buildLine, neighbours, outdoor, inner, counter, dark, sight, fan, blocks, wetWall, ghost, squeeze,
    courtFill, court, sources, vents, badVent, stair, endWall, frontWall, parking, boards, cams, dashLoop, zone, CX, CY, GZ,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P51.reset();
  return P51;
}
