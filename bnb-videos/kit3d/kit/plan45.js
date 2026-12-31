// Y45 kit · 20x40 house plan (generic example) on the BNB tile: a narrow 2BHK in a line (living · side passage · kitchen · dining round a
// light well · bath + service duct · bed 1 · bed 2), and every prop the script names, built as 3D objects. Copies helpers from kit/plan28.js
// (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Props: dimension bars (20 / 40), four setback strips (the side ones can flicker), buildable strip glow + dashed line, two plain grey neighbour
// blocks (press close / rise), blind-wall plates, side windows (blue → red when blocked), a dark "tunnel" over the inside + a dark middle with
// bright ends, the light well (sun shaft, warm patch, a cover on posts with open sides, rain that stops on the cover), three light-source arrows
// (front / back / top), a side passage glow (long → short), walking paths (red through bed 1 / teal along the passage), a dashed upper-floor ghost
// with bedroom blocks that float up, a stepped stair block (middle → side wall) + skylight with a light fall through both floors, a service duct
// with pipes and an access door + a stacked pair of bath blocks, scattered red baths with their own pipe runs (gather to the duct), cross-breeze
// arrows, warm-out / cool-in vent arrows, compound wall + swing gates with arcs, a car (+ doors, clearance strips) + scooters, a red blocked path /
// teal clear path, stilt columns (the ground storey lifts) and 3D boards (canvas texture on a thin rounded slab, face 0.2 proud + polygonOffset).
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (20×40).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 10, z, 20 − y).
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

// ---- generic narrow-plot example (feet). Buildable strip = foot; the margins around it stand for the setbacks (illustrative, never labelled).
export const PLAN45 = {
  name: '20x40 2BHK in a line with a light well (Y45 generic example)', plot: [20, 40], foot: [1.2, 11, 18.8, 38], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [1.2, 11, 18.8, 18], floor: 'wood', color: '#CFA77C' },
    { n: 'Passage', r: [1.2, 18, 4.4, 32], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Kitchen', r: [4.4, 18, 18.8, 22.5], floor: 'tile', color: '#E7E1D6' },
    { n: 'Dining', r: [4.4, 22.5, 10.4, 27], floor: 'wood', color: '#D2B48F' },
    { n: 'Light well', r: [10.4, 22.5, 15, 27], floor: 'stone' },
    { n: 'Bath', r: [15, 22.5, 18.8, 27], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bed 1', r: [4.4, 27, 18.8, 32], floor: 'wood', color: '#D6B892' },
    { n: 'Bed 2', r: [1.2, 32, 18.8, 38], floor: 'wood', color: '#D9BC96' }],
  walls: [[1.2, 11, 1.2, 38, -1], [18.8, 11, 18.8, 38, -1], [18.8, 38, 1.2, 38, -1], [4.4, 11, 18.8, 11, -1],
    [4.4, 18, 18.8, 18, 2], [4.4, 18, 4.4, 18.6, 1], [4.4, 21.1, 4.4, 22.5, 1], [4.4, 27, 4.4, 28.2, 1], [4.4, 30.7, 4.4, 32, 1],
    [10.4, 22.5, 18.8, 22.5, 4], [10.4, 22.5, 10.4, 27, 4], [15, 22.5, 15, 27, 5], [10.4, 27, 18.8, 27, 6], [15, 27, 15.4, 27, 5],
    [4.0, 32, 18.8, 32, 7]],
  doors: [[1.6, 11, 2.7, 0], [4.4, 18.6, 2.5, 1.5708], [4.4, 28.2, 2.5, 1.5708], [1.5, 32, 2.5, 0], [15.6, 27, 2.2, 0]],
  windows: [[7, 11, 16, 11], [11, 22.5, 14.4, 22.5], [10.4, 23.2, 10.4, 26.3], [11, 27, 14.4, 27], [1.8, 38, 4.2, 38], [8, 38, 16, 38]],
  furniture: [
    { room: 0, type: 'rug', x: 11, y: 14.5, w: 6, d: 4.4 }, { room: 0, type: 'sofa', x: 11, y: 16.9, w: 6, d: 2.2 }, { room: 0, type: 'coffeeTable', x: 11, y: 14.4 },
    { room: 0, type: 'tvUnit', x: 11, y: 11.9, w: 4, d: 0.9 },
    { room: 2, type: 'counter', x: 11.5, y: 21.4, w: 8, d: 1.7 }, { room: 3, type: 'dining', x: 7.4, y: 24.8, w: 3.4, d: 2.4 },
    { room: 5, type: 'basin', x: 18, y: 25.8 }, { room: 5, type: 'wc', x: 17.8, y: 23.6, rot: -90 },
    { room: 6, type: 'bed', x: 10.5, y: 29.5, w: 4.4, d: 6.2, rot: 90 }, { room: 6, type: 'wardrobe', x: 17.9, y: 29.5, w: 3.4, d: 1.4, rot: -90 },
    { room: 7, type: 'bed', x: 11, y: 35, w: 5, d: 6.2, rot: 90 }, { room: 7, type: 'wardrobe', x: 17.9, y: 34.8, w: 3.4, d: 1.4, rot: -90 }],
  trees: [[12.7, 24.75, 0.8, 1.6], [17.8, 39.1, 0.6, 1.8]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan45(opts = {}) {
  const house = buildHouse(PLAN45); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const arrowCol = (a, col) => { a.g.children.forEach((c) => { c.material.color.set(col); c.material.emissive.set(col); }); };
  const lerpC = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(u));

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
  const dims = { front: dimBar([0, -1.6, -0.9], [20, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 40, -0.9]) };

  // ---- setbacks + buildable strip
  const F = PLAN45.foot;
  const strips = { front: zone([0.45, 0.45, 19.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], 39.55], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 19.55, 39.55], 0.22, 0.3, ORANGE, 0.5), back: zone([F[0], F[3], F[2], 39.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- two plain grey neighbour blocks on the tile margins (no detail); set(h, press, hR): height 0..1 (of 13 ft), press = slide in from outside
  const nbM = std('#7A8698', { roughness: 0.85 }); const nbR = std('#7A8698', { roughness: 0.85 });
  const nbs = [[-1.75, nbM], [21.75, nbR]].map(([x, m]) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(2.5, 1, 37, 2, 0.1), m)); b.castShadow = b.receiveShadow = true; b.userData.x = x; return b; });
  const neighbours = { set(h, press = 1, hR, colR) { [h, hR ?? h].forEach((hh, i) => { const b = nbs[i]; const k = clamp(hh); b.visible = k > 0.01; const H = Math.max(0.001, 13 * ease(k));
      b.scale.y = H; b.position.copy(W(b.userData.x + (i ? 1 : -1) * 4 * (1 - ease(press)), 20, -1.22 + H / 2)); }); nbR.color.set(colR || '#7A8698'); } };
  resets.push(() => neighbours.set(0));

  // ---- blind side walls: grey plates just outside both long walls; side windows (right wall, outer face) that can turn red
  const plateM = new THREE.MeshStandardMaterial(decal({ color: '#5B6676', transparent: true, opacity: 0, roughness: 0.8, depthWrite: false }));
  const plates = [F[0] - 0.47, F[2] + 0.47].map((x) => { const m = slab(x - 0.04, F[1] + 0.2, x + 0.04, F[3] - 0.2, 0.3, 5.1, plateM); m.renderOrder = 3; return m; });
  const blind = { set(a) { plateM.opacity = 0.85 * clamp(a); plates.forEach((m) => (m.visible = a > 0.01)); } };
  resets.push(() => blind.set(0));
  const swGlass = std(SKY, { roughness: 0.25, emissive: new THREE.Color(SKY), emissiveIntensity: 0.25 }), swFrame = std('#2A3B52', { roughness: 0.45 });
  const sideWinG = add(new THREE.Group()); const SWY = [[13, 16.5], [23.4, 26.2], [28.6, 31], [33.5, 36.8]];
  SWY.forEach(([a, b]) => { const g = slab(F[2] + 0.31, a, F[2] + 0.41, b, 1.8, 4.4, swGlass, sideWinG); const fr = slab(F[2] + 0.29, a - 0.15, F[2] + 0.37, b + 0.15, 1.65, 1.8, swFrame, sideWinG); const ft = fr.clone(); ft.position.y = 4.48; sideWinG.add(ft); g.castShadow = false; });
  const sideWin = { set(p, red = 0) { p = clamp(p); sideWinG.visible = p > 0.01; sideWinG.scale.set(1, Math.max(0.001, ease(p)), 1); const c = lerpC(SKY, RED, red); swGlass.color.copy(c); swGlass.emissive.copy(c); } };
  resets.push(() => sideWin.set(0));

  // ---- darkness: the whole inside (the "tunnel") and the middle only, with bright front/back ends
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const tunnel = slab(1.55, 11.35, 18.45, 37.65, 0.5, 5.0, darkM); tunnel.renderOrder = 3;
  const midM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const mid = slab(1.55, 18.35, 18.45, 31.65, 0.5, 5.0, midM); mid.renderOrder = 3;
  const ends = [zone([1.6, 11.4, 18.4, 17.6], 0.16, 0.34, '#FFD98A', 0.6), zone([1.6, 32.4, 18.4, 37.6], 0.16, 0.34, '#FFD98A', 0.6)];
  const dark = { set(tunnelA, midA = 0, endsA = 0) { darkM.opacity = 0.72 * clamp(tunnelA); tunnel.visible = darkM.opacity > 0.01; midM.opacity = 0.78 * clamp(midA); mid.visible = midM.opacity > 0.01;
      ends.forEach((e, i) => e.set(clamp(Array.isArray(endsA) ? endsA[i] : endsA), clamp(Array.isArray(endsA) ? endsA[i] : endsA))); } };
  resets.push(() => dark.set(0, 0, 0));

  // ---- light well: sun shaft + warm patch; a cover on four posts (open sides = vents) that slides in; rain that stops on the cover
  const CX = 12.7, CY = 24.75, GZ = 7.2, GH = 5.2;
  const shaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.2, 16, 24, 1, true), shaftM)); shaft.scale.set(1.0, 1, 0.95); shaft.position.copy(W(CX, CY, 8.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = add(new THREE.Mesh(new THREE.CircleGeometry(2.0, 40), patchM)); patch.rotation.x = -Math.PI / 2; patch.scale.set(1.05, 0.95, 1); patch.position.copy(W(CX, CY, 0.2));
  const coverG = add(new THREE.Group()); const coverTopM = std('#CFE3F2', { roughness: 0.2, transparent: true, opacity: 0.75 }), postM = std('#2A3B52', { roughness: 0.5 });
  { const top = slab(9.9, 22.0, 15.5, 27.5, 6.75, 6.95, coverTopM, coverG); top.castShadow = true; [[10.1, 22.2], [15.3, 22.2], [10.1, 27.3], [15.3, 27.3]].forEach(([x, y]) => slab(x - 0.12, y - 0.12, x + 0.12, y + 0.12, 5.3, 6.75, postM, coverG)); }
  const dropM = new THREE.MeshBasicMaterial({ color: '#D6EAFF', transparent: true, opacity: 0.85, toneMapped: false }); const drops = [];
  for (let k = 0; k < 18; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dropM); d.userData = { x: 10.3 + ((k * 7.3) % 5), y: 22.4 + ((k * 3.7) % 4.7), ph: (k * 0.37) % 1 }; add(d); drops.push(d); }
  const splashM = new THREE.MeshBasicMaterial({ color: '#E6F2FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const splashes = drops.slice(0, 8).map((d) => { const s = add(new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.04, 6, 16), splashM)); s.rotation.x = Math.PI / 2; s.userData = d.userData; return s; });
  const well = { set(open, cover = 0, rain = 0, t = 0) { const e = ease(open); shaftM.opacity = 0.34 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; patch.visible = e > 0.01;
      const c = clamp(cover); coverG.visible = c > 0.01; coverG.position.set(0, 6 * (1 - ease(c)), 0); coverTopM.opacity = 0.75 * c; postM.transparent = c < 0.99; postM.opacity = c;
      const r = clamp(rain); drops.forEach((d) => { const u = (t * 1.6 + d.userData.ph) % 1; d.visible = r > 0.01; const z = 16 - u * (16 - 7.4); d.position.copy(W(d.userData.x, d.userData.y, z)); }); dropM.opacity = 0.85 * r;
      splashes.forEach((s) => { const u = (t * 1.6 + s.userData.ph) % 1; s.visible = r > 0.01 && u > 0.82; s.position.copy(W(s.userData.x, s.userData.y, 7.02)); s.scale.setScalar(0.4 + 3 * (u - 0.82)); }); splashM.opacity = 0.7 * r; } };
  resets.push(() => well.set(0, 0, 0));

  // ---- light-source arrows (front, back, top)
  const srcA = [ov.arrow([10, -4.5, 10], [10, 9.6, 4.2], ORANGE, 0.24), ov.arrow([10, 44.5, 10], [10, 39.3, 4.2], ORANGE, 0.24), ov.arrow([CX, CY, 18.5], [CX, CY, 7.6], ORANGE, 0.24)];
  const sources = { set(f, b, tp, col) { [f, b, tp].forEach((p, i) => { srcA[i].set(clamp(p)); arrowCol(srcA[i], col || ORANGE); }); } };
  resets.push(() => sources.set(0, 0, 0));

  // ---- side passage glow (long → short) and walking paths (red through bed 1 → teal along the passage)
  const passM = glowM(ORANGE, 0.55); const pass = slab(1.5, 11.3, 4.1, 32, 0.2, 0.3, passM); pass.renderOrder = 2;
  const passage = { set(p, len = 1, col) { p = clamp(p); pass.visible = p > 0.01; passM.opacity = 0.55 * p; const y1 = 11.3 + (37.6 - 11.3) * (1 - clamp(len)) + (31.7 - 11.3) * clamp(len); const L = y1 - 11.3;
      pass.scale.z = Math.max(0.001, L / (32 - 11.3)); pass.position.copy(W(2.8, 11.3 + L / 2, 0.25)); if (col) { passM.color.set(col); passM.emissive.set(col); } else { passM.color.set(ORANGE); passM.emissive.set(ORANGE); } } };
  resets.push(() => passage.set(0));
  const badPath = dashLoop([[2.8, 2], [2.8, 12.5], [9, 15], [10.5, 26.5], [11, 29.6], [8, 27.6], [7.4, 23.6]], 0.75, RED, { closed: false, w: 0.34, h: 0.18 });
  const goodPath = dashLoop([[2.8, 2], [2.8, 30.6]], 0.75, TEAL, { closed: false, w: 0.34, h: 0.18 });
  const branch = [ov.arrow([2.8, 19.9, 0.9], [7, 19.9, 0.9], TEAL, 0.16), ov.arrow([2.8, 24.7, 0.9], [6.4, 24.7, 0.9], TEAL, 0.16), ov.arrow([2.8, 29.5, 0.9], [6.6, 29.5, 0.9], TEAL, 0.16)];
  const bed1Red = zone([4.7, 27.3, 18.5, 31.7], 0.14, 0.42, RED, 0.5);
  const paths = { set(bad, good, branches = 0, redBed = 0) { badPath.set(bad, 1); goodPath.set(good, 1); branch.forEach((a, i) => a.set(clamp(branches * 1.4 - i * 0.2))); bed1Red.set(clamp(redBed), clamp(redBed)); } };
  resets.push(() => paths.set(0, 0, 0, 0));

  // ---- upper-floor ghost (dashed) + bedroom blocks that float up
  const ghost = (() => { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = F;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, GH, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ + 0.25 + GH / 2)); wb.renderOrder = 3; g.add(wb);
    const lines = []; const z0 = GZ + 0.28, z1 = GZ + 0.25 + GH; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    const o = { set(p, a = 1) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = 0.12 * v;
        g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v, '#EEF3FA'); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; })();
  const bedM = new THREE.MeshStandardMaterial({ color: '#E9C9A0', transparent: true, opacity: 0.7, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12, depthWrite: false });
  const bedBlocks = [[4.7, 27.3, 18.5, 31.7], [1.5, 32.3, 18.5, 37.7]].map((r) => { const m = slab(r[0], r[1], r[2], r[3], 0, 4.4, bedM); m.renderOrder = 3; return m; });
  const upBeds = { set(p, rise = 0) { p = clamp(p); bedBlocks.forEach((m, i) => { m.visible = p > 0.01; m.scale.setScalar(Math.max(0.001, backOut(p))); m.position.y = 2.4 + (GZ + 0.4) * ease(clamp(rise * 1.2 - i * 0.2)); }); bedM.opacity = 0.7 * p; } };
  resets.push(() => upBeds.set(0));

  // ---- stepped stair block: starts in the middle of the living room (red), slides to the right side wall (teal); skylight above + light fall
  const stairM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.2 });
  const stairG = add(new THREE.Group()); const SW = 3.0, SD = 6.6;
  for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.85 * (k + 1), SD / 8 - 0.04), stairM); st.position.set(0, 0.425 * (k + 1) + 0.12, SD / 2 - (k + 0.5) * SD / 8); st.castShadow = true; st.receiveShadow = true; stairG.add(st); }
  const SA = [10, 14.5], SB = [16.9, 14.5];
  const stair = { set(p, slide = 0, col) { p = clamp(p); stairG.visible = p > 0.01; stairG.scale.set(1, Math.max(0.001, backOut(p)), 1); const u = ease(slide); stairG.position.copy(W(SA[0] + (SB[0] - SA[0]) * u, SA[1] + (SB[1] - SA[1]) * u, 0));
      const c = col ? new THREE.Color(col) : lerpC(RED, TEAL, u); stairM.color.copy(c); stairM.emissive.copy(c); }, at: SB };
  resets.push(() => stair.set(0));
  const skyM = std('#DDF0FF', { roughness: 0.15, emissive: new THREE.Color('#FFE7A8'), emissiveIntensity: 0.6, transparent: true, opacity: 0.9 });
  const skyG = add(new THREE.Group()); slab(SB[0] - 1.8, SB[1] - 3.6, SB[0] + 1.8, SB[1] + 3.6, GZ + GH + 0.35, GZ + GH + 0.6, skyM, skyG); slab(SB[0] - 1.95, SB[1] - 3.75, SB[0] + 1.95, SB[1] + 3.75, GZ + GH + 0.2, GZ + GH + 0.35, std('#2A3B52'), skyG);
  const fallM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
  const fall = add(new THREE.Mesh(new THREE.BoxGeometry(3.2, GZ + GH + 0.2, 6.8), fallM)); fall.position.copy(W(SB[0], SB[1], (GZ + GH + 0.2) / 2)); fall.renderOrder = 4;
  const skylight = { set(p, light = 0) { p = clamp(p); skyG.visible = p > 0.01; skyG.position.y = (1 - ease(p)) * 3; skyM.opacity = 0.9 * p; fallM.opacity = 0.5 * clamp(light); fall.visible = light > 0.01; fall.scale.y = Math.max(0.001, ease(light)); fall.position.y = (GZ + GH + 0.2) * (1 - fall.scale.y / 2); } };
  resets.push(() => skylight.set(0));

  // ---- service duct (orange, translucent, pipes inside, access door) beside the bath; a stacked pair of bath blocks (ground + upper)
  const DX0 = 15.35, DX1 = 16.35, DY0 = 22.85, DY1 = 24.9, DH = GZ + GH + 0.8;
  const ductM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0.5, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3, depthWrite: false });
  const duct = slab(DX0, DY0, DX1, DY1, 0.2, DH, ductM); duct.renderOrder = 3;
  const pipeM = std('#E9EEF4', { roughness: 0.35, metalness: 0.3 }); const pipeG = add(new THREE.Group());
  [[15.65, 23.4], [16.05, 24.3]].forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, DH - 0.4, 10), pipeM); c.position.copy(W(x, y, 0.3 + (DH - 0.4) / 2)); pipeG.add(c); });
  const accM = std('#14233A', { roughness: 0.45 }); const accPv = add(new THREE.Group()); { const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.6, 1.4), accM); leaf.position.set(0, 1.9, -0.7); leaf.castShadow = true; accPv.add(leaf); }
  accPv.position.copy(W(DX1 + 0.08, DY0 + 0.3, 0));
  const bathM = glowM(TEAL, 0.5, 0.35); const baths = [[16.55, 22.85, 18.5, 26.7, 0.2, 4.6], [16.55, 22.85, 18.5, 26.7, GZ + 0.45, GZ + 4.85]].map((r) => { const m = slab(r[0], r[1], r[2], r[3], r[4], r[5], bathM); m.renderOrder = 3; m.userData.z = (r[4] + r[5]) / 2; return m; });
  const service = { set(p, door = 0, bathsP = 0, upper = 1) { p = clamp(p); const h = Math.max(0.001, ease(p)); duct.visible = p > 0.01; duct.scale.y = h; duct.position.y = 0.2 + (DH - 0.2) * h / 2;
      pipeG.visible = p > 0.3; pipeG.scale.y = h; pipeG.position.y = (1 - h) * -0.3; accPv.visible = p > 0.3; accPv.rotation.y = -1.2 * ease(door);
      baths.forEach((m, i) => { const k = clamp(bathsP * 1.4 - i * 0.4) * (i ? clamp(upper) : 1); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, backOut(k))); m.position.y = m.userData.z + (1 - ease(k)) * 2; }); } };
  resets.push(() => service.set(0));

  // ---- scattered baths (mistake): red blocks with their own red pipe runs to the road; gather into the bath beside the duct (teal), pipes fade
  const scM = [0, 1].map(() => glowM(RED, 0.6, 0.35));
  const SC = [{ a: [15.4, 12.0, 18.4, 15.0, 0.2], b: [16.55, 22.85, 18.5, 26.7, 0.2] }, { a: [1.6, 33.0, 5.2, 37.4, 0.2], b: [16.55, 22.85, 18.5, 26.7, 4.75] }];
  const scBlocks = SC.map((s, i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.05), scM[i]); m.renderOrder = 3; add(m); return m; });
  const scPipes = [ov.pipe([[16.9, 13.5, 0.4], [16.9, 6, 0.4], [16.9, 0.2, 0.4]], RED, 0.2), ov.pipe([[3.4, 33.2, 0.45], [0.9, 33.2, 0.45], [0.9, 0.2, 0.45]], RED, 0.2), ov.pipe([[DX0 + 0.5, DY0, 0.45], [DX0 + 0.5, 20, 0.45], [19.4, 19, 0.45], [19.4, 0.2, 0.45]], TEAL, 0.2)];
  const scatter = { set(p, gather = 0) { p = clamp(p); const u = ease(gather); scBlocks.forEach((m, i) => { const { a, b } = SC[i]; m.visible = p > 0.01; const r = a.map((v, k) => v + (b[k] - v) * u); const h = 4.3 * backOut(p);
      m.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); m.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, r[4] + h / 2)); const c = lerpC(RED, TEAL, gather); scM[i].color.copy(c); scM[i].emissive.copy(c); });
      scPipes[0].set(p * (1 - u), 0.3); scPipes[1].set(p * (1 - u), 0.3); scPipes[2].set(clamp(gather * 1.5 - 0.5), 0.3); } };
  resets.push(() => scatter.set(0));

  // ---- air: one long cross-breeze arrow along the door line (front door → inside doors → back window); warm air out of the vent, cool air in low
  const breezeA = [ov.arrow([2.8, -3, 2.9], [2.8, 41.5, 2.9], TEAL, 0.22), ov.arrow([8.5, -3, 2.2], [8.5, 9.6, 2.2], TEAL, 0.18)];
  const breeze = { set(p, low = 0) { breezeA[0].set(clamp(p)); breezeA[1].set(clamp(low)); } };
  resets.push(() => breeze.set(0));
  const warmA = [ov.arrow([10.6, CY, 5.2], [7.6, CY, 10.2], RED, 0.2), ov.arrow([14.8, CY, 5.2], [17.8, CY, 10.2], RED, 0.2), ov.arrow([CX, CY, 3.0], [CX, CY, 6.4], '#FF8A5A', 0.16)];
  const vent = { set(p) { warmA.forEach((a, i) => a.set(clamp(p * 1.3 - (i === 2 ? 0 : 0.2)))); } };
  resets.push(() => vent.set(0));

  // ---- front: compound wall + two swing gate leaves (+ arcs on the ground)
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capWM = std('#B89B78');
  const cw = add(new THREE.Group()); [[13.8, 19.5]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.75, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capWM); c.position.copy(W((a + b) / 2, 0.75, 2.71)); cw.add(c); });
  [0.75, 13.4, 19.5].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.85, 3.4, 0.85), capWM); p.position.copy(W(x, 0.75, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const mkLeaf = (len) => { const g = new THREE.Group(); [[len / 2, 0.25, len, 0.18], [len / 2, 2.35, len, 0.18]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; g.add(m); });
    for (let k = 0; k <= Math.round(len / 0.7); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(Math.min(len - 0.05, 0.05 + k * 0.7), 1.3, 0); b.castShadow = true; g.add(b); } return g; };
  const swingL = add(mkLeaf(6.0)), swingR = add(mkLeaf(6.0));
  const arcM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const arcs = [1.2, 13.0].map((x, i) => { const a = add(new THREE.Mesh(new THREE.RingGeometry(5.6, 6.0, 40, 1, i ? Math.PI / 2 : 0, Math.PI / 2), arcM)); a.rotation.x = -Math.PI / 2; a.position.copy(W(x, 1.2, 0.23)); return a; });
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    swing(p, open = 0, arcA = 0, col) { [swingL, swingR].forEach((g, i) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(i ? 13.0 : 1.2, 1.2, 0)); g.rotation.y = i ? Math.PI - (Math.PI / 2) * ease(open) : (Math.PI / 2) * ease(open); });
      arcM.opacity = 0.75 * clamp(arcA); arcM.color.set(col || ORANGE); arcs.forEach((a) => (a.visible = arcA > 0.01)); } };
  resets.push(() => { gates.wall(1); gates.swing(1, 0, 0); });

  // ---- parking: car (+ door leaves + clearance strips), scooters; red blocked path to the door, teal clear path beside the car
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => add(s));
  const scoot = { set(p, x0 = 16.2) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(x0 + i * 2.0, 5.6 - (1 - k) * 8)); }); } };
  const CS = 0.8; const car = makeFurniture({ type: 'car' }); car.scale.setScalar(CS); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clrM = glowM(TEAL, 0.55); const clears = [0, 1].map(() => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), clrM)); m.renderOrder = 2; return m; });
  const blockPath = zone([1.5, 1.3, 4.3, 10.7], 0.24, 0.32, RED, 0.55), clearPath = zone([1.5, 1.3, 4.3, 10.7], 0.25, 0.33, TEAL, 0.6);
  const parking = { scoot, car, blockPath, clearPath,
    setCar(p, x = 6.4, y = 5.7, doorsOpen = 0, under = 0) { const k = ease(p); car.visible = p > 0.01; car.position.copy(W(x, y - (1 - k) * 14, 0)); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen)));
      const hw = 2.95 * CS; clrM.opacity = 0.55 * clamp(doorsOpen); clears.forEach((m, i) => { const sg = i ? 1 : -1; const x0 = x + sg * hw, x1 = x + sg * (hw + 2.6 * CS); m.visible = doorsOpen > 0.01 && k > 0.01;
        m.scale.set(Math.abs(x1 - x0), 1, 4.1 * CS); m.position.copy(W((x0 + x1) / 2, y - 2.35 * CS, 0.27)); });} };
  resets.push(() => { scoot.set(0); parking.setCar(0); blockPath.set(0); clearPath.set(0); });

  // ---- stilt: the ground storey lifts onto columns (a parking bay opens below)
  const STZ = 7.0; const COLS = [[1.2, 11], [10, 11], [18.8, 11], [1.2, 18], [18.8, 18], [1.2, 22.5], [18.8, 22.5], [1.2, 27], [18.8, 27], [1.2, 32], [18.8, 32], [1.2, 38], [10, 38], [18.8, 38]];
  const colM = std('#E8DCC8', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.0 });
  const colG = add(new THREE.Group()); const colMeshes = COLS.map(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 0.9), colM); c.position.copy(W(x, y, 0)); c.castShadow = true; colG.add(c); return c; });
  const bayZ = zone([1.6, 1.0, 18.4, 37.6], 0.2, 0.3, TEAL, 0.35);
  const stilt = { set(p, glow = 0, bay = 0) { p = clamp(p); const z = STZ * ease(p); house.storeys[0].group.position.y = z; colG.visible = p > 0.01; colMeshes.forEach((c) => { c.scale.y = Math.max(0.001, z); c.position.y = z / 2; });
      colM.emissiveIntensity = 0.5 * clamp(glow); bayZ.set(clamp(bay), clamp(bay)); }, z: STZ };
  resets.push(() => stilt.set(0));

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [10, 42.4, -1.22], FRONT = [10, -1.9, -1.22];
  const boards = {
    title: board(12, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '20×40', w / 2, h * 0.42, 210, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    authority: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SIDE SETBACKS?', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'depends on your', 60, 190, 84, INKB); txt(x, 'local rules', 60, 290, 84, INKB); }, { pos: BACK, leg: 3.4 }),
    engineer: board(10, 3.8, (x, w, h) => { paper(x, w, h); txt(x, 'BEFORE ANY ROOM', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'the buildable strip', 60, 195, 80, INKB); txt(x, '+ walls that can have openings', 60, 300, 56, INKB); }, { pos: BACK, leg: 3.4 }),
    g1: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'G+1?', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'your local rules', 60, 195, 84, INKB); txt(x, '+ your engineer\u2019s design', 60, 295, 64, INKB); }, { pos: BACK, leg: 3.4 }),
    well: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'LIGHT WELL', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'how big? how covered?', 60, 195, 74, INKB); txt(x, 'ask your engineer', 60, 295, 70, INKB); }, { pos: BACK, leg: 3.4 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: FRONT, leg: 3.4 }),
    stilt: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'STILT PARKING', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'structure designed for it', 60, 195, 70, INKB); txt(x, '+ check the local rules', 60, 295, 70, INKB); }, { pos: FRONT, leg: 3.4 }),
    elevvid: board(10, 4, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 95, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, 'Small house elevation', 60, 215, 96, '#FFFFFF'); txt(x, 'the front of a narrow house  \u25B6', 62, 340, 48, ORANGE, 'Inter', 800); }, { pos: FRONT, leg: 0.6 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 20×40', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['the buildable strip', 'which walls get windows', 'one short passage', 'light from the top', 'air front to back', 'plan the vehicle'], 170, 93, 62); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 15, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 10, fy: 20, fz: 2 },
    hero: { s: 15, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 580, fx: 10, fy: 20, fz: 3 },
    top: { s: 17, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 10, fy: 21, fz: 0 },
    front: { s: 27, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 10, fy: 8, fz: 1.5 },
    mid: { s: 27, yaw: -0.55, pitch: 0.85, tx: 1150, ty: 640, fx: 10, fy: 24, fz: 2.5 },
    right: { s: 19, yaw: -1.05, pitch: 0.8, tx: 1150, ty: 620, fx: 15, fy: 24, fz: 3 },
    back: { s: 24, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 10, fy: 33, fz: 2 },
    ghost: { s: 14, yaw: -0.6, pitch: 1.05, tx: 1100, ty: 660, fx: 10, fy: 23, fz: 5 },
    duct: { s: 30, yaw: -0.85, pitch: 0.9, tx: 1150, ty: 640, fx: 15.8, fy: 24.5, fz: 4 },
    gate: { s: 28, yaw: -0.25, pitch: 0.95, tx: 1150, ty: 600, fx: 10, fy: 5, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 10, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P45 = { boardCam, root, W, house, ov, plan: PLAN45, dims, strips, buildable, buildLine, neighbours, blind, sideWin, dark, well, sources, passage, paths, ghost, upBeds, stair, skylight,
    service, scatter, breeze, vent, gates, parking, stilt, boards, cams, dashLoop, zone, CX, CY, GZ,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P45.reset();
  return P45;
}
