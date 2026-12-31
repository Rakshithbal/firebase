// Y28 kit · 30x50 house plan (generic example) on the BNB tile: a long family home with a courtyard in the middle, and every prop the
// script names, built as 3D objects. Copies helpers from kit/plan15.js (read-only, nothing shared is edited) and uses kit/house.js read-only.
// Props: dimension bars (30 / 50), four setback strips, buildable strip glow + dashed line, a sun that sweeps + a dark middle with bright ends,
// courtyard sun shaft (+ a roof cap for the "dark middle" mistake), cross-breeze arrows, a neighbour block that rises on the right side and greys
// the side windows, elders' room glow, a dashed upper-floor ghost (tintable: future floor / rental floor) with bedroom blocks that float up,
// a stepped stair block (centre → side wall), columns + footings, rental props (front rental unit, its own open space, side passage + arrow,
// stair-entry arrow, two meter boxes that can start as one shared box, two service lines, a slatted privacy screen), compound wall + swing gate,
// car with doors + clearance strips + covered bay, scooters (one can block the passage), mistakes (spill, tenant path, thin footing) and
// 3D boards (canvas texture on a thin rounded slab, face 0.2 proud of the slab body + polygonOffset). No sizes, setbacks or numbers are drawn,
// apart from the plot size of the title (30×50).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 15, z, 25 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', SAND = '#7FB2E5';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);

// ---- generic long-plot example (feet). Buildable strip = foot; the margins around it stand for the setbacks (illustrative, never labelled).
export const PLAN28 = {
  name: '30x50 family home with courtyard (Y28 generic example)', plot: [30, 50], foot: [3, 10, 27, 47], wallH: 5.2,
  rooms: [
    { n: 'Sit-out', r: [3, 10, 10, 19], floor: 'stone' },
    { n: 'Living', r: [10, 10, 22, 19], floor: 'wood', color: '#CFA77C' },
    { n: 'Stair space', r: [22, 10, 27, 19], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Kitchen', r: [3, 19, 10, 33], floor: 'tile', color: '#E7E1D6' },
    { n: 'Dining', r: [10, 19, 27, 24], floor: 'wood', color: '#D2B48F' },
    { n: 'Courtyard', r: [10, 24, 19, 31], floor: 'stone' },
    { n: 'Elders', r: [19, 24, 27, 33], floor: 'wood', color: '#D6B892' },
    { n: 'Passage', r: [10, 31, 19, 33], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Bedroom', r: [3, 33, 13, 47], floor: 'wood', color: '#D6B892' },
    { n: 'Bath', r: [13, 33, 17, 40], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bath', r: [13, 40, 17, 47], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bedroom', r: [17, 33, 27, 47], floor: 'wood', color: '#D9BC96' }],
  walls: [[10, 10, 27, 10, -1], [27, 10, 27, 47, -1], [27, 47, 3, 47, -1], [3, 47, 3, 19, -1],
    [10, 10, 10, 13.5, 1], [10, 16.5, 10, 19, 1], [10, 19, 13, 19, 1], [19, 19, 22, 19, 1],
    [22, 10, 22, 19, 2], [22, 19, 27, 19, 2], [3, 19, 10, 19, 3], [10, 24, 10, 33, 3],
    [19, 24, 19, 33, 6], [19, 24, 21, 24, 6], [23.5, 24, 27, 24, 6],
    [3, 33, 6, 33, 8], [8.5, 33, 13, 33, 8], [13, 33, 13, 47, 8],
    [13, 33, 13.75, 33, 9], [16.25, 33, 17, 33, 9], [13, 40, 17, 40, 9], [17, 33, 17, 42, 10], [17, 44.5, 17, 47, 10],
    [18.9, 33, 27, 33, 11]],
  doors: [[10, 13.5, 3, 1.5708], [21, 24, 2.5, 0], [6, 33, 2.5, 0], [13.75, 33, 2.5, 0], [17.1, 33, 1.7, 0], [17, 42, 2.5, 1.5708]],
  windows: [[13, 10, 19, 10], [4, 19, 9, 19], [3, 21, 3, 26], [10, 25, 10, 30], [19, 25.5, 19, 29.5], [27, 20, 27, 23], [27, 26, 27, 31],
    [3, 36, 3, 44], [5, 47, 11, 47], [20, 47, 25, 47], [27, 36, 27, 44], [14, 47, 16, 47]],
  furniture: [
    { room: 1, type: 'rug', x: 15, y: 14.6, w: 6, d: 5 }, { room: 1, type: 'sofa', x: 12, y: 14.6, w: 6, d: 2.4, rot: 90 }, { room: 1, type: 'coffeeTable', x: 15, y: 14.6 },
    { room: 1, type: 'tvUnit', x: 20.8, y: 14.6, w: 4, d: 1, rot: -90 },
    { room: 3, type: 'counter', x: 4.3, y: 27, w: 8, d: 2, rot: 90 }, { room: 4, type: 'dining', x: 18.5, y: 21.5, w: 4, d: 2.6 },
    { room: 6, type: 'bed', x: 23, y: 29.3, w: 5.4, d: 6.4 },
    { room: 8, type: 'bed', x: 8, y: 41, w: 5.4, d: 6.4 }, { room: 8, type: 'wardrobe', x: 4.1, y: 37, w: 3.6, d: 1.5, rot: 90 },
    { room: 9, type: 'basin', x: 16.1, y: 35.2 }, { room: 9, type: 'wc', x: 13.9, y: 38, rot: 90 },
    { room: 10, type: 'basin', x: 16.1, y: 46 }, { room: 10, type: 'wc', x: 13.9, y: 42.6, rot: 90 },
    { room: 11, type: 'bed', x: 22.4, y: 41, w: 5.4, d: 6.4 }, { room: 11, type: 'wardrobe', x: 25.9, y: 36.5, w: 3.6, d: 1.5, rot: -90 }],
  trees: [[14.5, 27.5, 1.1, 2.2], [1.6, 48.4, 1.1, 2.6]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan28(opts = {}) {
  const house = buildHouse(PLAN28); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const arrowCol = (a, col) => { a.g.children.forEach((c) => { c.material.color.set(col); c.material.emissive.set(col); }); };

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
  const dims = { front: dimBar([0, -1.6, -0.9], [30, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 50, -0.9]) };

  // ---- setbacks + buildable strip
  const F = PLAN28.foot;
  const strips = { front: zone([0.45, 0.45, 29.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], 49.55], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 29.55, 49.55], 0.22, 0.3, ORANGE, 0.5), back: zone([F[0], F[3], F[2], 49.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- sun (sweeps over the plot, front → back) + dark middle with bright ends
  const sunM = new THREE.MeshBasicMaterial({ color: '#FFD27A', toneMapped: false, transparent: true, opacity: 1 });
  const sunG = add(new THREE.Group()); const sunBall = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 16), sunM); sunG.add(sunBall);
  const haloM = new THREE.MeshBasicMaterial({ color: '#FFB347', transparent: true, opacity: 0.25, toneMapped: false, depthWrite: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), haloM));
  const sun = { set(p, a = 1) { sunG.visible = a > 0.01; sunM.opacity = clamp(a); haloM.opacity = 0.25 * clamp(a); const u = clamp(p); sunG.position.copy(W(-6 + 42 * u, 25 + 6 * Math.cos(Math.PI * u), 16 + 8 * Math.sin(Math.PI * u))); } };
  resets.push(() => sun.set(0, 0));
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const dark = slab(3.3, 19.3, 26.7, 32.7, 0.5, 5.0, darkM); dark.renderOrder = 3;
  const ends = [zone([3.3, 10.3, 26.7, 18.7], 0.16, 0.34, '#FFD98A', 0.6), zone([3.3, 33.3, 26.7, 46.7], 0.16, 0.34, '#FFD98A', 0.6)];
  const middle = { set(darkA, endsA = 0) { darkM.opacity = 0.55 * clamp(darkA); dark.visible = darkM.opacity > 0.01; ends.forEach((e) => e.set(clamp(endsA), clamp(endsA))); } };
  resets.push(() => middle.set(0, 0));

  // ---- courtyard: sun shaft + warm patch on the courtyard floor; a roof cap (the mistake: middle covered) that slides away
  const CX = 14.5, CY = 27.5;
  const shaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.8, 14, 24, 1, true), shaftM)); shaft.scale.set(1.0, 1, 0.85); shaft.position.copy(W(CX, CY, 7.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = add(new THREE.Mesh(new THREE.CircleGeometry(3.4, 40), patchM)); patch.rotation.x = -Math.PI / 2; patch.scale.set(1.15, 0.85, 1); patch.position.copy(W(CX, CY, 0.2));
  const capM = std('#3A4656', { roughness: 0.6 }); const cap = slab(9.7, 23.7, 19.3, 31.3, 5.35, 5.75, capM); cap.castShadow = true;
  const court = { set(open, roofA = 0, slide = 0) { const e = ease(open); shaftM.opacity = 0.34 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; patch.visible = e > 0.01;
      cap.visible = roofA > 0.01; cap.scale.set(1, Math.max(0.001, ease(roofA)), 1); cap.position.copy(W(14.5 - 13 * ease(slide), 27.5, 5.55)); } };
  resets.push(() => court.set(0, 0, 0));

  // ---- side walls: cross-breeze arrows, a neighbour block on the right that rises, grey plates over the right-side windows
  const breezeA = [ov.arrow([-2.5, 22.5, 3.2], [32.5, 22.5, 3.2], '#9CC4F0', 0.2), ov.arrow([-2.5, 40, 3.2], [32.5, 40, 3.2], '#9CC4F0', 0.2)];
  const breeze = { set(p, grey = 0) { breezeA.forEach((a, i) => { a.set(clamp(p * 1.3 - i * 0.3)); arrowCol(a, new THREE.Color('#9CC4F0').lerp(new THREE.Color('#5B6676'), clamp(grey)).getStyle()); }); } };
  resets.push(() => breeze.set(0));
  const nbM = std('#D9CDBA', { roughness: 0.85 }); const nb = add(new THREE.Group()); { const b = new THREE.Mesh(new RoundedBoxGeometry(2.6, 1, 34, 2, 0.08), nbM); b.castShadow = b.receiveShadow = true; nb.add(b);
    const winM = std('#7E8EA3', { roughness: 0.4 }); for (let k = 0; k < 4; k++) [0.4, 0.75].forEach((v) => { const w = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.08, 3), winM); w.userData.v = v; w.position.set(0, 0, -12 + k * 8); nb.add(w); }); }
  nb.position.copy(W(31.7, 29, -1.2));
  const neighbour = { set(p) { p = clamp(p); nb.visible = p > 0.01; const h = Math.max(0.001, 12.5 * ease(p)); nb.children[0].scale.y = h; nb.children[0].position.y = h / 2; nb.children.slice(1).forEach((w) => { w.position.y = h * w.userData.v; w.visible = h > 4; }); } };
  resets.push(() => neighbour.set(0));
  const plateM = new THREE.MeshStandardMaterial({ color: '#5B6676', transparent: true, opacity: 0, roughness: 0.8, depthWrite: false });
  const plates = [[20, 23], [26, 31], [36, 44]].map(([a, b]) => { const m = slab(27.42, a - 0.1, 27.56, b + 0.1, 1.6, 4.6, plateM); m.renderOrder = 3; return m; });
  const greyWin = { set(a) { plateM.opacity = 0.85 * clamp(a); plates.forEach((m) => (m.visible = a > 0.01)); } };
  resets.push(() => greyWin.set(0));

  // ---- elders' room glow (ground floor), upper-floor ghost (tintable), bedroom blocks that float up
  const elders = zone([19.3, 24.3, 26.7, 32.7], 0.14, 5.3, TEAL, 0.42);
  const GZ = 7.2, GH = 5.2;
  const ghost = (() => { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = F;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: '#9CC4F0', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, GH, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ + 0.25 + GH / 2)); wb.renderOrder = 3; g.add(wb);
    const lines = []; const z0 = GZ + 0.28, z1 = GZ + 0.25 + GH; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    const o = { set(p, a = 1, col) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = (col ? 0.22 : 0.12) * v; wm.color.set(col || '#9CC4F0'); sm.color.set(col ? new THREE.Color(col).lerp(new THREE.Color('#FFFFFF'), 0.4) : '#EEF3FA');
        g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v, col ? '#FFE3C2' : '#EEF3FA'); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; })();
  const bedM = new THREE.MeshStandardMaterial({ color: '#E9C9A0', transparent: true, opacity: 0.7, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12, depthWrite: false });
  const bedBlocks = [[3.5, 33.5, 12.5, 46.5], [17.5, 33.5, 26.5, 46.5]].map((r) => { const m = slab(r[0], r[1], r[2], r[3], 0, 4.4, bedM); m.renderOrder = 3; return m; });
  const upBeds = { set(p, rise = 0) { p = clamp(p); bedBlocks.forEach((m, i) => { m.visible = p > 0.01; m.scale.setScalar(Math.max(0.001, backOut(p))); m.position.y = 2.4 + (GZ + 0.4) * ease(clamp(rise * 1.2 - i * 0.2)); }); bedM.opacity = 0.7 * p; } };
  resets.push(() => upBeds.set(0));

  // ---- stepped stair block: starts in the middle (red: cuts the house in two), slides to the side wall (teal); colour can be forced
  const stairM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.2 });
  const stairG = add(new THREE.Group()); const SW = 3.8, SD = 7.8;
  for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.65 * (k + 1), SD / 8 - 0.04), stairM); st.position.set(0, 0.325 * (k + 1) + 0.12, SD / 2 - (k + 0.5) * SD / 8); st.castShadow = true; st.receiveShadow = true; stairG.add(st); }
  const SA = [13, 21.8], SB = [24.5, 14.6];
  const stair = { set(p, slide = 0, col) { p = clamp(p); stairG.visible = p > 0.01; stairG.scale.set(1, Math.max(0.001, backOut(p)), 1); const u = ease(slide); stairG.position.copy(W(SA[0] + (SB[0] - SA[0]) * u, SA[1] + (SB[1] - SA[1]) * u, 0));
      const c = col ? new THREE.Color(col) : new THREE.Color(RED).lerp(new THREE.Color(TEAL), u); stairM.color.copy(c); stairM.emissive.copy(c); }, at: SB };
  resets.push(() => stair.set(0));

  // ---- structure: columns at wall junctions + footing pads; one "thin vs designed" footing for the mistakes chapter
  const COLS = [[3, 19], [10, 10], [22, 10], [27, 10], [10, 19], [22, 19], [27, 19], [10, 24], [19, 24], [27, 24], [3, 33], [10, 33], [13, 33], [19, 33], [27, 33], [3, 47], [13, 47], [17, 47], [27, 47]];
  const colM = new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const padM = new THREE.MeshStandardMaterial({ color: '#C96A3A', roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.15 });
  const colG = add(new THREE.Group()); const colMeshes = COLS.map(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1, 0.95), colM); c.position.copy(W(x, y, 0)); c.castShadow = true; colG.add(c);
    const p = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.34, 2.3), padM); p.position.copy(W(x, y, 0.3)); p.receiveShadow = true; colG.add(p); return { c, p }; });
  const columns = { pts: COLS, set(p, pads = 1, col) { p = clamp(p); colG.visible = p > 0.01 || pads > 0.01; const hgt = Math.max(0.001, (GZ + 0.2) * ease(p)); colMeshes.forEach(({ c, p: pd }, i) => { c.visible = p > 0.01; c.scale.y = hgt; c.position.y = hgt / 2;
      const k = backOut(clamp(pads * 1.4 - i * 0.02)); pd.visible = k > 0.01; pd.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); }); const cc = col || ORANGE; colM.color.set(cc); colM.emissive.set(cc); padM.emissive.set(cc); } };
  resets.push(() => columns.set(0, 0));
  const footing = (() => { const m = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const c = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m)); const pad = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 1), m)); c.castShadow = pad.castShadow = true;
    const o = { at: [6.5, 5.5], set(p, thick = 0) { c.visible = pad.visible = clamp(p) > 0.01; const h = 7.2 * ease(p), w = 0.42 + 0.7 * ease(thick), pw = 1.3 + 2.6 * ease(thick);
        c.scale.set(w, Math.max(0.001, h), w); c.position.copy(W(o.at[0], o.at[1], 0.5 + h / 2)); pad.scale.set(pw, 1 + ease(thick), pw); pad.position.copy(W(o.at[0], o.at[1], 0.25 + 0.25 * ease(thick)));
        const col = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(thick)); m.color.copy(col); m.emissive.copy(col); } }; resets.push(() => o.set(0)); return o; })();

  // ---- rental props: front rental unit (sand), its own small open space (teal, on the sit-out), side passage (orange) + arrow, stair-entry arrow
  const rentalUnit = zone([3.3, 10.3, 26.7, 18.7], 0.14, 5.45, SAND, 0.5);
  const rentalSpace = zone([3.4, 10.4, 9.6, 18.6], 0.36, 0.48, TEAL, 0.6);
  const passage = zone([27.45, 0.55, 29.55, 46.5], 0.22, 0.34, ORANGE, 0.6);
  const passArrow = ov.arrow([28.5, -0.8, 1.0], [28.5, 21.5, 1.0], ORANGE, 0.22);
  const entryArrow = ov.arrow([24.5, -0.8, 1.0], [24.5, 9.8, 1.0], ORANGE, 0.22);
  const tenantDoorArrow = ov.arrow([12.5, -0.8, 1.0], [12.5, 9.4, 1.0], SAND, 0.22);
  resets.push(() => { passArrow.set(0); entryArrow.set(0); tenantDoorArrow.set(0); });

  // ---- meters (post inside the compound wall near the gate): one shared box (red) that splits into two (teal); service lines to each home
  const mPostM = std('#5B6676', { roughness: 0.6 }); const meterG = add(new THREE.Group());
  { const post = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.6, 0.3), mPostM); post.position.copy(W(18.8, 2.3, 2.3)); post.castShadow = true; meterG.add(post);
    [17.6, 20.0].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.6, 0.22), mPostM); l.position.copy(W(x, 2.55, 2.3)); meterG.add(l); }); }
  const mM = [0, 1].map(() => std(RED, { roughness: 0.45, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 }));
  const mBoxes = mM.map((m) => { const b = new THREE.Mesh(new RoundedBoxGeometry(1.1, 1.5, 0.6, 2, 0.08), m); b.castShadow = true; meterG.add(b); return b; });
  const meters = { set(p, split = 1, teal = 1) { p = clamp(p); meterG.visible = p > 0.01; meterG.scale.y = 1; const k = Math.max(0.001, backOut(p)); const s = ease(split);
      mBoxes.forEach((b, i) => { b.scale.setScalar(k); b.position.copy(W(18.8 + (i ? 1 : -1) * 0.75 * s, 1.95, 3.1)); b.visible = i === 0 || s > 0.02; });
      const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(teal)); mM.forEach((m) => { m.color.copy(c); m.emissive.copy(c); }); }, pos: [18.8, 2.0, 3.6] };
  resets.push(() => meters.set(0));
  const lines = [ov.pipe([[18.05, 2.2, 0.35], [18.05, 6, 0.35], [16, 9.2, 0.35], [16, 11.5, 0.35]], TEAL, 0.2), ov.pipe([[19.55, 2.2, 0.35], [21, 3.2, 0.35], [28.6, 3.4, 0.35], [28.6, 21, 0.35], [26.2, 21.5, 0.35]], TEAL, 0.2)];
  const service = { set(p, glow = 0.5) { lines.forEach((l, i) => l.set(clamp(p * 1.3 - i * 0.3), glow)); } };
  resets.push(() => service.set(0));

  // ---- privacy screen: vertical fins on a rail, slides in across the sit-out (between the family kitchen window and the tenant's door + open space)
  const finM = std('#8A5A3C', { roughness: 0.55 }); const screenG = add(new THREE.Group());
  { const rail = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.18, 0.3), finM); rail.position.set(0, 5.0, 0); screenG.add(rail); const base = rail.clone(); base.position.y = 0.2; screenG.add(base);
    for (let k = 0; k < 12; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.8, 0.55), finM); f.position.set(-3.1 + k * 0.565, 2.6, 0); f.rotation.y = 0.5; f.castShadow = true; screenG.add(f); } }
  const privacy = { set(p) { p = clamp(p); screenG.visible = p > 0.01; screenG.position.copy(W(6.6 - 9 * (1 - ease(p)), 17.4, 0)); } };
  resets.push(() => privacy.set(0));

  // ---- front: compound wall with a car opening (swing gate) and a pedestrian opening (stair + side passage)
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capWM = std('#B89B78');
  const cw = add(new THREE.Group()); [[0.5, 3.4], [15.6, 21.4]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.75, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capWM); c.position.copy(W((a + b) / 2, 0.75, 2.71)); cw.add(c); });
  [3.4, 15.6, 21.4, 29.5].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.4, 0.9), capWM); p.position.copy(W(x, 0.75, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const mkLeaf = (len) => { const g = new THREE.Group(); [[len / 2, 0.25, len, 0.18], [len / 2, 2.35, len, 0.18]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; g.add(m); });
    for (let k = 0; k <= Math.round(len / 0.7); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(Math.min(len - 0.05, 0.05 + k * 0.7), 1.3, 0); b.castShadow = true; g.add(b); } return g; };
  const swingL = add(mkLeaf(6.0)), swingR = add(mkLeaf(6.0));
  const arcM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const arcs = [3.6, 15.4].map((x, i) => { const a = add(new THREE.Mesh(new THREE.RingGeometry(5.6, 6.0, 40, 1, i ? Math.PI / 2 : 0, Math.PI / 2), arcM)); a.rotation.x = -Math.PI / 2; a.position.copy(W(x, 1.2, 0.23)); return a; });
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    swing(p, open = 0, arcA = 0, col) { [swingL, swingR].forEach((g, i) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(i ? 15.4 : 3.6, 1.2, 0)); g.rotation.y = i ? Math.PI - (Math.PI / 2) * ease(open) : (Math.PI / 2) * ease(open); });
      arcM.opacity = 0.75 * clamp(arcA); if (col) arcM.color.set(col); else arcM.color.set(ORANGE); arcs.forEach((a) => (a.visible = arcA > 0.01)); } };
  resets.push(() => { gates.wall(1); gates.swing(1, 0, 0); });

  // ---- parking: car (+ door leaves + clearance strips) nose-in under the sit-out, dashed footprint, covered bay; scooters, one that blocks the passage
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => add(s));
  const redScoot = makeFurniture({ type: 'scooter' }); redScoot.traverse((o) => { if (o.isMesh) o.material = o.material.clone(); }); add(redScoot);
  const scoot = { set(p, block = 0, aside = 0) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(20.2 + i * 2.4, 5.2 - (1 - k) * 7)); });
      const kb = ease(clamp(block)); redScoot.visible = kb > 0.01; const u = ease(aside); redScoot.position.copy(W(28.5 - 3.6 * u, 5.4 - (1 - kb) * 7)); redScoot.children[0].material.color.copy(new THREE.Color(RED).lerp(new THREE.Color(TEAL), u)); } };
  const car = makeFurniture({ type: 'car' }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clear = [zone([0.7, 3.6, 3.3, 7.6], 0.24, 0.3, TEAL, 0.55), zone([9.7, 3.6, 12.3, 7.6], 0.24, 0.3, TEAL, 0.55)];
  const carLine = dashLoop(rectPts([3.4, 0.4, 9.6, 13.6]), 0.36, '#EEF3FA', { w: 0.22, h: 0.12 });
  const bay = zone([3.35, 10.35, 9.65, 18.65], 0.15, 5.6, TEAL, 0.32);
  const parking = { scoot, car, carLine, clear, bay,
    setCar(p, y = 7.0, doorsOpen = 0) { const k = ease(p); car.visible = p > 0.01; car.position.copy(W(6.5, y - (1 - k) * 15)); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen))); } };
  resets.push(() => { scoot.set(0); parking.setCar(0); });

  // ---- mistakes: full-plot spill block (red → pulls back to the buildable line, teal); tenant path through the living room (red) → own entry (teal)
  const spillM = new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.5, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.3, depthWrite: false });
  const spill = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.04), spillM)); spill.renderOrder = 3;
  const lerpR = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  const badPath = dashLoop([[12.5, -0.5], [12.5, 8.5], [8, 12], [12, 15.5], [16, 20.5], [14.5, 22.6]], 0.6, RED, { closed: false, w: 0.34, h: 0.18 });
  const goodPath = dashLoop([[24.5, -0.5], [24.5, 10.5], [24.5, 18.4]], 0.6, TEAL, { closed: false, w: 0.34, h: 0.18 });
  const mistakes = {
    spill(p, back = 0) { spill.visible = p > 0.01; const r = lerpR([0.6, 0.6, 29.4, 49.4], [F[0] + 0.1, F[1] + 0.1, F[2] - 0.1, F[3] - 0.1], ease(back)); const h = 5.8 * ease(p);
      spill.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); spill.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.15 + h / 2)); const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(back)); spillM.color.copy(c); spillM.emissive.copy(c); spillM.opacity = 0.42 * clamp(p); },
    path(bad, good) { badPath.set(bad, 1); goodPath.set(good, 1); }, footing };
  resets.push(() => mistakes.spill(0));

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [15, 52.4, -1.22], FRONT = [15, -1.9, -1.22];
  const boards = {
    title: board(13, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '30×50', w / 2, h * 0.42, 210, INKB, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, ORANGE, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    family: board(8.6, 2.4, (x, w, h) => { paper(x, w, h); txt(x, 'OPTION A', 50, 75, 36, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'family home', 50, 175, 92, INKB); }, { pos: FRONT, leg: 0.6 }),
    rental: board(8.6, 2.4, (x, w, h) => { paper(x, w, h); txt(x, 'OPTION B', 50, 75, 36, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'home + rental', 50, 175, 92, INKB); }, { pos: FRONT, leg: 0.6 }),
    authority: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SETBACKS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'set by your', 60, 190, 84, INKB); txt(x, 'local authority', 60, 290, 84, INKB); }, { pos: BACK, leg: 0.8 }),
    engineer: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'FIRST DRAWING', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'the buildable strip', 60, 190, 80, INKB); txt(x, 'drawn by your engineer', 60, 290, 62, INKB); }, { pos: BACK, leg: 0.8 }),
    bedrooms: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'HOW MANY BEDROOMS?', 60, 90, 42, ORANGE, 'Inter', 800, 'left', 7); txt(x, 'test it on paper', 60, 195, 84, INKB); txt(x, 'with your engineer', 60, 295, 70, INKB); }, { pos: BACK, leg: 3.4 }),
    three: board(10.5, 5.2, (x, w, h) => { paper(x, w, h); txt(x, 'A RENTAL WORKS WITH', 60, 85, 42, ORANGE, 'Inter', 800, 'left', 7); ticks(x, ['a separate entry', 'separate services', 'structure from day one'], 190, 110, 70); }, { pos: BACK, leg: 3.4 }),
    rentvid: board(10, 4, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 95, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, 'Rental floor videos', 60, 215, 104, '#FFFFFF'); txt(x, 'entry · services · privacy  ▶', 62, 340, 50, ORANGE, 'Inter', 800); }, { pos: FRONT, leg: 0.6 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: FRONT, leg: 3.4 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.2, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 30×50', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['choose first', 'the buildable strip', 'light in the middle', 'own entry for tenants', 'parking for all'], 175, 98, 66); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 13, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 15, fy: 25, fz: 2 },
    hero: { s: 11.5, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 640, fx: 15, fy: 25, fz: 3 },
    top: { s: 15.5, yaw: -0.3, pitch: 0.55, tx: 1080, ty: 540, fx: 15, fy: 26, fz: 0 },
    front: { s: 24, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 15, fy: 8, fz: 1.5 },
    mid: { s: 24, yaw: -0.55, pitch: 0.88, tx: 1150, ty: 640, fx: 15, fy: 27, fz: 2.5 },
    right: { s: 17, yaw: -1.05, pitch: 0.8, tx: 1150, ty: 620, fx: 22, fy: 30, fz: 3 },
    back: { s: 21, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 15, fy: 40, fz: 2 },
    ghost: { s: 12.5, yaw: -0.6, pitch: 1.05, tx: 1100, ty: 660, fx: 15, fy: 28, fz: 5 },
    stairs: { s: 22, yaw: -0.7, pitch: 0.82, tx: 1150, ty: 620, fx: 22, fy: 17, fz: 2 },
    gate: { s: 26, yaw: -0.2, pitch: 0.95, tx: 1150, ty: 600, fx: 15, fy: 5, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 15, y = 25 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P28 = { boardCam, root, W, house, ov, plan: PLAN28, dims, strips, buildable, buildLine, sun, middle, court, breeze, neighbour, greyWin, elders, ghost, upBeds, stair, columns,
    rentalUnit, rentalSpace, passage, passArrow, entryArrow, tenantDoorArrow, meters, service, privacy, gates, parking, mistakes, boards, cams, dashLoop, zone,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P28.reset();
  return P28;
}
