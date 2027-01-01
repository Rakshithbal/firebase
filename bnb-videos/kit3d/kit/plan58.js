// Y58 kit · 40x40 house plan — best layout ideas (generic examples) on the BNB tile. The square, big plot: wrap a one-floor home around open space
// (block vs L vs U / courtyard) and gather the open land into one useful piece instead of thin strips.
// Hero house (house.js, read-only): a single-floor courtyard house (living + entrance near the road, dining + kitchen on the left beside the courtyard,
// two bedrooms on the quieter garden side, two bathrooms grouped on one wet wall, a utility at the back) around a central courtyard open to the sky,
// with a flat roof (hole over the courtyard) that can drop on for the "roofed" look; a side garden on the east, a path ring, a west veranda.
// Copies helper patterns from kit/plan38.js (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Props (all 3D): dimension bars (40 / 40), four setback strips, buildable glow + dashed line, a four-block massing that morphs between shapes
// (full cover → block → L → U → hero footprint) with a dark core (block), L corner garden + window glow, U courtyard; thin green ring strips that gather
// into one garden piece; courtyard sun shaft, warm-air arrows, rain inside the courtyard, a flood plane (red) → sloped floor + drain arrows + teal outlet;
// side garden (lawn + low tree + plants), dashed path ring, veranda roof + sit-out + shade, a dashed "later" ghost with footing pads; bath cluster that
// snaps together on one glowing wet wall + drain line; parking (two cars with door leaves, walking line red → teal, porch roof), compound wall with a
// sliding gate (+ clear-wall strip) and a pair of swing gates with arcs; an entrance path; a dark centre room that slides to an outside wall; 3D boards.
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (40×40).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 20, z, 20 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerpR = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', SKY = '#9CC4F0', LAWN = '#5F8C4C';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);

// ---- buildable area (illustrative margins for the setbacks: never labelled) and the hero house footprint
export const F = [3.5, 13, 36.5, 37.5];
export const HF = [5, 14, 27, 37];
export const COURT = [12, 21, 20, 29];
export const GARDEN = [29.2, 13.6, 39.4, 39.4];
export const PLAN58 = {
  name: '40x40 single-floor courtyard house (Y58 generic example)', plot: [40, 40], foot: HF, wallH: 5.2,
  rooms: [
    { n: 'Living', r: [5, 14, 19, 21], floor: 'wood', color: '#CFA77C' },
    { n: 'Entrance', r: [19, 14, 27, 21], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Dining', r: [5, 21, 12, 29], floor: 'wood', color: '#D2B48F' },
    { n: 'Kitchen', r: [5, 29, 12, 37], floor: 'tile', color: '#E7E1D6' },
    { n: 'Bedroom', r: [20, 21, 27, 29], floor: 'wood', color: '#D6B892' },
    { n: 'Bedroom', r: [20, 29, 27, 37], floor: 'wood', color: '#D9BC96' },
    { n: 'Bath', r: [12, 29, 16, 33], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bath', r: [16, 29, 20, 33], floor: 'tile', color: '#D2DFE0' },
    { n: 'Utility', r: [12, 33, 20, 37], floor: 'concrete', color: '#D9D2C6' }],
  walls: [[5, 14, 21, 14, -1], [24, 14, 27, 14, -1], [27, 14, 27, 37, -1], [27, 37, 5, 37, -1], [5, 37, 5, 14, -1],
    [19, 14, 19, 16, 1], [19, 19, 19, 21, 1],
    [12, 21, 20, 21, 2], [12, 21, 12, 29, 2], [5, 21, 7, 21, 2], [10, 21, 12, 21, 2],
    [5, 29, 7, 29, 3], [10, 29, 12, 29, 3],
    [20, 21, 21, 21, 4], [24, 21, 27, 21, 4], [20, 21, 20, 29, 4],
    [20, 29, 27, 29, 5], [20, 29, 20, 34, 5], [20, 36.5, 20, 37, 5],
    [12, 29, 20, 29, 6], [12, 29, 12, 37, 6], [16, 29, 16, 33, 7],
    [12, 33, 13, 33, 8], [15, 33, 17, 33, 8], [19, 33, 20, 33, 8]],
  doors: [[21, 14, 3, 0], [19, 16, 2.5, 1.5708], [21, 21, 2.5, 0]],
  windows: [[7, 14, 16, 14], [5, 16, 5, 19], [5, 23, 5, 27], [5, 31, 5, 35], [27, 16, 27, 19], [27, 23, 27, 27], [27, 31, 27, 35], [22, 37, 25, 37], [7, 37, 10, 37],
    [13, 21, 19, 21], [12, 22.5, 12, 27.5], [20, 22.5, 20, 27.5]],
  furniture: [
    { room: 0, type: 'rug', x: 12, y: 17.6, w: 7, d: 4.2 }, { room: 0, type: 'sofa', x: 12, y: 20, w: 7, d: 2.2, rot: 180 }, { room: 0, type: 'coffeeTable', x: 12, y: 17.6 },
    { room: 0, type: 'tvUnit', x: 12, y: 14.9, w: 4.5, d: 1 },
    { room: 1, type: 'plant', x: 25.6, y: 15.6 },
    { room: 2, type: 'dining', x: 8.5, y: 25, w: 4, d: 2.6, rot: 90 },
    { room: 3, type: 'counter', x: 6.2, y: 33, w: 7, d: 2, rot: 90 },
    { room: 4, type: 'bed', x: 23.9, y: 25, w: 5.4, d: 6.2, rot: -90 },
    { room: 5, type: 'bed', x: 23.9, y: 33, w: 5.4, d: 6.2, rot: -90 },
    { room: 6, type: 'basin', x: 15.1, y: 30.1 }, { room: 6, type: 'wc', x: 13.2, y: 31.8, rot: 90 },
    { room: 7, type: 'basin', x: 16.9, y: 30.1 }, { room: 7, type: 'wc', x: 18.8, y: 31.8, rot: -90 }],
  trees: [], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan58() {
  const A = buildHouse(PLAN58); const ov = overlays(A); const W = A.W, root = A.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  A.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  A.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  // a unit box that can be placed on any rect + height each frame
  function rbox(m, rounded = false) { const me = add(new THREE.Mesh(rounded ? new RoundedBoxGeometry(1, 1, 1, 2, 0.06) : new THREE.BoxGeometry(1, 1, 1), m));
    return { me, put(r, z0, z1) { const h = Math.max(0.001, z1 - z0); me.visible = true; me.scale.set(Math.max(0.001, r[2] - r[0]), h, Math.max(0.001, r[3] - r[1])); me.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, z0 + h / 2)); }, hide() { me.visible = false; } }; }

  // ---- build / unbuild the hero house by k (1 = built, 0 = gone; pure)
  let pave = null;
  const K9 = [0.05, 0.1, 0.15, 0.2, 0.3, 0.35, 0.4, 0.45, 0.5];
  const build = (k) => { A.buildIn(k, { slab: [-10, -9], shell: [0.3, 0.75], rooms: K9, door: [0.7, 0.95], window: [0.65, 0.95], landscape: [0.7, 1] }); if (pave) pave.visible = k > 0.35; };   // courtyard paving goes with the house
  const houses = { A: { build, house: A } };
  resets.push(() => { build(1); A.glowWalls(0); A.glowWindows(0); A.storeys.forEach((S) => S.doors.forEach((d, i) => (d.open = i === 0 ? 0.35 : 0.06))); });

  // ---- dashed path made of small boxes. set(p, a, color) traces it.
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
    const o = { me, m, r, set(p, a = 1, col) { p = clamp(p); me.visible = p > 0.01 && a > 0.01; me.scale.set(1, Math.max(0.001, ease(p)), 1); me.position.y = z0 + (z1 - z0) * me.scale.y / 2; m.opacity = op * clamp(a); m.color.set(col || color); m.emissive.set(col || color); } };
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
  const txt = (x, s, X, Y, size, color, font = 'Cormorant', weight = 700, align = 'left', ls = 0) => { x.font = `${weight} ${size}px "${font}", Georgia, serif`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; if (ls) x.letterSpacing = ls + 'px'; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  const paper = (x, w, h) => { x.fillStyle = CREAM; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill(); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); };
  const ticks = (x, items, Y0, step, size = 66) => items.forEach((s, i) => { const Y = Y0 + i * step; x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, Y); x.lineTo(92, Y + 22); x.lineTo(130, Y - 22); x.stroke(); txt(x, s, 165, Y, size, INKB); });

  // ---- dimension bars along the front edge and the left edge (on the tile margin)
  const dimM = new THREE.MeshStandardMaterial({ color: '#EEF3FA', roughness: 0.5, emissive: new THREE.Color('#EEF3FA'), emissiveIntensity: 0.3 });
  function dimBar(a, b) { const g = add(new THREE.Group()); const A0 = W(...a), B0 = W(...b), d = B0.clone().sub(A0); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), dimM); g.add(bar);
    const tk = [A0, B0].map((p) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dimM); t.position.copy(p); g.add(t); return t; });
    const o = { set(p) { p = clamp(p); g.visible = p > 0.01; const e = ease(p), L = Math.max(0.001, d.length() * e); bar.scale.z = L; bar.position.copy(A0).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); tk[1].position.copy(A0).add(d.clone().multiplyScalar(e)); } };
    resets.push(() => o.set(0)); return o; }
  const dims = { front: dimBar([0, -1.6, -0.9], [40, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 40, -0.9]) };

  // ---- setbacks (four strips) + buildable area glow + dashed buildable line
  const strips = { front: zone([0.45, 0.45, 39.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], 39.55], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 39.55, 39.55], 0.22, 0.3, ORANGE, 0.5), back: zone([F[0], F[3], F[2], 39.55], 0.225, 0.305, ORANGE, 0.5) };
  const stripAll = (p, a = 1, col) => ['front', 'left', 'right', 'back'].forEach((k, i) => strips[k].set(typeof p === 'function' ? p(i) : p, a, col));
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- massing: four blocks that morph between named shapes (no sizes). set(p, a, b, u, opt)
  const SHAPES = {
    full: [[3.7, 13.2, 20, 25.2], [20, 13.2, 36.3, 25.2], [3.7, 25.2, 20, 37.3], [20, 25.2, 36.3, 37.3]],
    block: [[10, 17, 20, 25.5], [20, 17, 30, 25.5], [10, 25.5, 20, 34], [20, 25.5, 30, 34]],
    L: [[4, 13.5, 20, 21], [20, 13.5, 36, 21], [4, 21, 16, 29], [4, 29, 16, 37]],
    U: [[4, 13.5, 20, 21], [20, 13.5, 36, 21], [4, 21, 13, 37], [27, 21, 36, 37]],
    hero: [[5, 14, 16, 21], [16, 14, 27, 21], [5, 21, 12, 37], [20, 21, 27, 37]] };
  const massM = std('#F1E6D4', { roughness: 0.6, transparent: true, opacity: 1 });
  const mass = [0, 1, 2, 3].map(() => { const b = rbox(massM, true); b.me.castShadow = b.me.receiveShadow = true; return b; });
  const coreM = new THREE.MeshStandardMaterial({ color: '#3A0E0A', roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0.0 });
  const core = rbox(coreM, true);
  const massTop = 4.6;
  const massing = { shapes: SHAPES, set(p, a = 'block', b = a, u = 0, { core: coreA = 0, color, op = 1 } = {}) { p = clamp(p); const e = ease(u); const H = massTop * backOut(p);
      massM.color.set(color || '#F1E6D4'); massM.opacity = op; massM.transparent = op < 0.99; massM.depthWrite = op >= 0.99;
      mass.forEach((m, i) => { if (p <= 0.01) return m.hide(); m.put(lerpR(SHAPES[a][i], SHAPES[b][i], e), 0.36, 0.36 + H); });
      if (p > 0.01 && coreA > 0.01) { core.put([15.2, 21.7, 24.8, 29.3], 0.36, 0.36 + H + 0.7 * coreA); coreM.emissiveIntensity = 0.6 * coreA; } else core.hide(); } };
  resets.push(() => massing.set(0));
  // L corner garden + glow on the faces that look onto it; U courtyard teal patch
  const Lgarden = zone([16.6, 21.6, 35.6, 36.6], 0.06, 0.2, LAWN, 0.9);
  const Lglow = [zone([15.9, 21.6, 16.25, 36.6], 0.5, 4.8, '#FFD98A', 0.75), zone([16.6, 20.75, 35.6, 21.1], 0.5, 4.8, '#FFD98A', 0.75)];
  const Ucourt = zone([13.6, 21.6, 26.4, 36.6], 0.06, 0.2, TEAL, 0.75);
  const Uglow = [zone([12.75, 21.6, 13.1, 36.6], 0.5, 4.8, '#FFD98A', 0.75), zone([26.9, 21.6, 27.25, 36.6], 0.5, 4.8, '#FFD98A', 0.75), zone([13.6, 20.75, 26.4, 21.1], 0.5, 4.8, '#FFD98A', 0.75)];
  const shapeFx = { L(p, glow = 0) { Lgarden.set(p); Lglow.forEach((z) => z.set(glow)); }, U(p, glow = 0) { Ucourt.set(p); Uglow.forEach((z) => z.set(glow)); } };

  // ---- thin green ring strips (the open space left around a full-cover house) that gather into one garden piece
  const ringM = glowM('#6FA35A', 0.85, 0.2); const RING = [[0.6, 0.6, 39.4, 12.6], [0.6, 13.4, 3.2, 39.4], [36.8, 13.4, 39.4, 39.4], [3.6, 37.8, 36.4, 39.4]];
  const rstr = RING.map(() => rbox(ringM));
  const gardenM = std(LAWN, { roughness: 0.9 }); const gardenBox = rbox(gardenM); gardenBox.me.receiveShadow = true;
  const gather = { set(p, u = 0, col) { p = clamp(p); const e = ease(u); ringM.color.set(col || '#6FA35A'); ringM.emissive.set(col || '#6FA35A');
      rstr.forEach((s, i) => { const k = clamp(p - e * 1.2 + 0.2 * 0); if (p <= 0.01 || e > 0.98) return s.hide(); s.put(lerpR(RING[i], GARDEN, e), 0.34, 0.5); ringM.opacity = 0.85 * p * (1 - 0.6 * e); });
      garden.set(clamp((u - 0.55) / 0.45) * p); } };
  // garden piece (lawn) that can be placed anywhere (front → side)
  const FRONTG = [25.2, 1.8, 39.2, 12.4];
  const garden = { set(p, r = GARDEN) { p = clamp(p); if (p <= 0.01) return gardenBox.hide(); const e = Math.max(0.001, ease(p)); const cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2, hw = (r[2] - r[0]) / 2 * e, hd = (r[3] - r[1]) / 2 * e;
      gardenBox.put([cx - hw, cy - hd, cx + hw, cy + hd], 0.03, 0.2); }, slide(p, u) { this.set(p, lerpR(FRONTG, GARDEN, ease(u))); } };
  resets.push(() => { gather.set(0); garden.set(0); });
  const tree = A.tree(34.2, 19.5, 2.0, 3.2, 1);
  const plants = [[31, 33], [37.6, 27], [31.4, 15.2]].map(([x, y]) => { const pl = makeFurniture({ type: 'plant', r: 0.7, h: 1.1 }); pl.position.copy(W(x, y, 0.2)); add(pl); return pl; });
  const sideGarden = { set(p, treeP = p) { garden.set(p); tree.set(treeP); plants.forEach((pl, i) => { const k = backOut(clamp(treeP * 1.4 - i * 0.2)); pl.visible = k > 0.01; pl.scale.setScalar(Math.max(0.001, k)); }); } };
  resets.push(() => sideGarden.set(0, 0));

  // ---- roof with a hole over the courtyard (cut-away off when p = 0)
  const roofM = std('#EFE6D8', { roughness: 0.75 }); const RZ0 = 5.5, RZ1 = 5.85, o4 = 0.4;
  const roofParts = [[HF[0] - o4, HF[1] - o4, HF[2] + o4, COURT[1]], [HF[0] - o4, COURT[3], HF[2] + o4, HF[3] + o4], [HF[0] - o4, COURT[1], COURT[0], COURT[3]], [COURT[2], COURT[1], HF[2] + o4, COURT[3]]]
    .map((r) => { const m = slab(r[0], r[1], r[2], r[3], RZ0, RZ1, roofM); m.castShadow = m.receiveShadow = true; return m; });
  const parapetM = std('#D8CCBA', { roughness: 0.8 });
  const parapet = [[COURT[0] - 0.3, COURT[1] - 0.3, COURT[2] + 0.3, COURT[1]], [COURT[0] - 0.3, COURT[3], COURT[2] + 0.3, COURT[3] + 0.3], [COURT[0] - 0.3, COURT[1], COURT[0], COURT[3]], [COURT[2], COURT[1], COURT[2] + 0.3, COURT[3]]]
    .map((r) => { const m = slab(r[0], r[1], r[2], r[3], RZ1, RZ1 + 0.6, parapetM); m.castShadow = true; return m; });
  const roofG = [...roofParts, ...parapet];
  const roof = { set(p) { p = clamp(p); const y = (1 - ease(p)) * 6; roofG.forEach((m, i) => { m.visible = p > 0.01; m.userData.y0 ??= m.position.y; m.position.y = m.userData.y0 + y; }); } };
  resets.push(() => roof.set(0));

  // ---- courtyard: paving (tilts for the drain beat), sun shaft, warm-air arrows, rain inside, flood plane, drain arrows + teal outlet
  const CI = [COURT[0] + 0.32, COURT[1] + 0.32, COURT[2] - 0.32, COURT[3] - 0.32];
  const paveM = std('#CFC6B8', { roughness: 0.8 }); pave = add(new THREE.Group()); pave.position.copy(W(COURT[2] - 0.6, COURT[3] - 0.6, 0.02));
  { const cx = (CI[0] + CI[2]) / 2, cy = (CI[1] + CI[3]) / 2, m = new THREE.Mesh(new THREE.BoxGeometry(CI[2] - CI[0], 0.16, CI[3] - CI[1]), paveM); m.position.copy(W(cx, cy, 0.1).sub(pave.position)); m.receiveShadow = true; pave.add(m);
    const jm = std('#B8AE9F', { roughness: 0.85 }); for (let k = 1; k < 4; k++) { const j = new THREE.Mesh(new THREE.BoxGeometry(CI[2] - CI[0] - 0.1, 0.04, 0.08), jm); j.position.copy(W(cx, CI[1] + k * (CI[3] - CI[1]) / 4, 0.2).sub(pave.position)); pave.add(j);
      const j2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, CI[3] - CI[1] - 0.1), jm); j2.position.copy(W(CI[0] + k * (CI[2] - CI[0]) / 4, cy, 0.2).sub(pave.position)); pave.add(j2); } }
  const outletM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 }); const outlet = add(new THREE.Group()); outlet.position.copy(W(COURT[2] - 1.3, COURT[3] - 1.3, 0.22));
  { const g = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.5), outletM); outlet.add(g); for (let k = -1; k <= 1; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.12), std('#1F3B3A')); b.position.set(0, 0.08, k * 0.38); outlet.add(b); } }
  const drainArrows = [ov.arrow([13.4, 22.4, 0.55], [17.9, 26.9, 0.42], TEAL, 0.16), ov.arrow([18.6, 22.2, 0.55], [18.7, 26.6, 0.42], TEAL, 0.16), ov.arrow([13.2, 27.7, 0.55], [17.6, 27.7, 0.42], TEAL, 0.16)];
  const floodM = new THREE.MeshStandardMaterial(decal({ color: '#6E9CC9', transparent: true, opacity: 0, roughness: 0.15, metalness: 0.1, emissive: new THREE.Color(RED), emissiveIntensity: 0, depthWrite: false }));
  const flood = slab(CI[0] + 0.05, CI[1] + 0.05, CI[2] - 0.05, CI[3] - 0.05, 0, 1, floodM); flood.renderOrder = 3;
  const shaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.9, 16, 4, 1, true), shaftM)); shaft.rotation.y = Math.PI / 4; shaft.renderOrder = 4;
  { const c = W((COURT[0] + COURT[2]) / 2, (COURT[1] + COURT[3]) / 2, 8.2); shaft.position.copy(c); shaft.rotation.z = 0.0; }
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const spot = add(new THREE.Mesh(new THREE.PlaneGeometry(6.8, 6.8), patchM)); spot.rotation.x = -Math.PI / 2; spot.position.copy(W(16, 25, 0.26)); spot.renderOrder = 3;
  const airM = std('#FFB37E', { roughness: 0.5, emissive: new THREE.Color('#FFB37E'), emissiveIntensity: 0.6, transparent: true, opacity: 0.9 });
  const airs = [[14, 23.5], [17.8, 25], [15, 27.2]].map(([x, y]) => { const g = add(new THREE.Group()); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.0, 10), airM); sh.position.y = 1.5; const hd = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.4, 14), airM); hd.position.y = 3.6; g.add(sh, hd); g.userData.xy = [x, y]; return g; });
  const RN = 120, rainM = new THREE.MeshBasicMaterial({ color: '#BFD9F2', transparent: true, opacity: 0, depthWrite: false });
  const rainMesh = add(new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 1.1, 0.07), rainM, RN)); rainMesh.frustumCulled = false; rainMesh.renderOrder = 4;
  const seeds = Array.from({ length: RN }, (_, i) => { const r = (n) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); }; return [CI[0] + 0.3 + r(1) * (CI[2] - CI[0] - 0.6), CI[1] + 0.3 + r(2) * (CI[3] - CI[1] - 0.6), r(3)]; });
  const dm = new THREE.Matrix4();
  const court = {
    sun(p) { const e = ease(p); shaftM.opacity = 0.34 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; spot.visible = e > 0.01; },
    air(p, t = 0) { airs.forEach((g, i) => { const k = clamp(p * 1.5 - i * 0.2); g.visible = k > 0.01; const [x, y] = g.userData.xy; const rise = ((t * 0.9 + i * 0.37) % 1); g.position.copy(W(x, y, 2.0 + rise * 7.5)); airM.opacity = 0.9 * k; g.scale.setScalar(Math.max(0.001, backOut(k))); }); },
    rain(a, t = 0) { a = clamp(a); rainMesh.visible = a > 0.01; rainM.opacity = 0.6 * a; if (!rainMesh.visible) return; seeds.forEach(([x, y, ph], i) => { const z = 0.6 + 15 - ((t * 20 + ph * 15) % 15); dm.makeTranslation(...W(x, y, z).toArray()); rainMesh.setMatrixAt(i, dm); }); rainMesh.instanceMatrix.needsUpdate = true; },
    flood(p, red = 1) { p = clamp(p); flood.visible = p > 0.01; const h = 0.25 + 0.9 * ease(p); flood.scale.y = h; flood.position.y = 0.2 + h / 2; floodM.opacity = 0.7 * p; floodM.color.set(red > 0.5 ? '#C86A5E' : '#6E9CC9'); floodM.emissiveIntensity = 0.35 * red; },
    slope(p) { pave.rotation.set(0, 0, 0); const e = ease(p); pave.rotation.x = -0.035 * e; pave.rotation.z = -0.035 * e; },
    drain(p, arrows = p) { outlet.visible = p > 0.01; outlet.scale.setScalar(Math.max(0.001, backOut(clamp(p)))); drainArrows.forEach((r, i) => r.set(clamp(arrows * 1.4 - i * 0.2))); } };
  resets.push(() => { court.sun(0); court.air(0); court.rain(0); court.flood(0); court.slope(0); court.drain(0); });

  // ---- path ring around the house, west veranda (roof slides out from the wall, sit-out, shade), "later" ghost room with footing pads
  const pathRing = dashLoop(rectPts([HF[0] - 1.3, HF[1] - 1.1, HF[2] + 1.3, HF[3] + 1.3]), 0.36, '#EEF3FA', { w: 0.34, h: 0.14, dash: 1.0, gap: 0.6 });
  const verM = std('#E8DCC8', { roughness: 0.7 }), postM = std('#8A6A4E', { roughness: 0.6 });
  const ver = add(new THREE.Group()); ver.position.copy(W(HF[0], 0, 0)); const VY = [16, 34];
  { const rf = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.28, VY[1] - VY[0]), verM); rf.position.copy(W(HF[0] - 1.9, (VY[0] + VY[1]) / 2, 5.05).sub(ver.position)); rf.castShadow = true; rf.receiveShadow = true; ver.add(rf);
    [16.5, 25, 33.5].forEach((y) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.34, 4.9, 0.34), postM); p.position.copy(W(HF[0] - 3.4, y, 2.45).sub(ver.position)); p.castShadow = true; ver.add(p); }); }
  const sitM = std('#D9CFC0', { roughness: 0.75 }); const sit = slab(HF[0] - 3.7, VY[0], HF[0] - 0.3, VY[1], 0.02, 0.3, sitM); sit.receiveShadow = true;
  const shadeM = new THREE.MeshBasicMaterial(decal({ color: '#1B2433', transparent: true, opacity: 0, depthWrite: false })); const shade = slab(HF[0] - 3.9, VY[0] + 0.3, HF[0] - 0.35, VY[1] - 0.3, 0.3, 0.36, shadeM); shade.renderOrder = 3;
  const chairs = [20, 28].map((y) => { const c = makeFurniture({ type: 'plant', r: 0.6, h: 0.9 }); c.position.copy(W(HF[0] - 2, y, 0.3)); add(c); return c; });
  const veranda = { set(p, shadeA = 0) { p = clamp(p); const e = ease(p); ver.visible = p > 0.01; ver.scale.set(Math.max(0.001, e), 1, 1); sit.visible = p > 0.01; sit.scale.set(Math.max(0.001, e), 1, 1); sit.position.x = W(HF[0] - 2 * e, 0).x;
      shadeM.opacity = 0.35 * clamp(shadeA); shade.visible = shadeA > 0.01; chairs.forEach((c) => { c.visible = p > 0.5; }); } };
  resets.push(() => veranda.set(0));
  const GH = [30.2, 28.6, 38.6, 38.6];
  const ghostG = add(new THREE.Group()); const ghM = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide });
  const ghB = slab(GH[0], GH[1], GH[2], GH[3], 0.45, 5.4, ghM, ghostG); ghB.renderOrder = 3;
  const ghLines = []; { const C = rectPts(GH); ghLines.push(dashLoop(C, 0.5, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, 5.4, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => ghLines.push(dashLoop([[x, y, 0.5], [x, y, 5.4]], 0.5, '#EEF3FA', { w: 0.2, h: 0.2, closed: false }))); }
  const padM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.45 });
  const pads = rectPts(GH).map(([x, y]) => { const m = slab(x - 1.0, y - 1.0, x + 1.0, y + 1.0, 0.2, 0.55, padM); return m; });
  const ghost = { set(p, padP = 0, col) { p = clamp(p); ghostG.visible = p > 0.01; ghM.opacity = 0.14 * p; ghostG.position.y = (1 - ease(p)) * 3; ghLines.forEach((l) => { l.set(p > 0.01 ? 1 : 0, p, col || '#EEF3FA'); l.g.position.y = ghostG.position.y; });
      pads.forEach((m, i) => { const k = backOut(clamp(padP * 1.4 - i * 0.12)); m.visible = k > 0.01; m.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); }); } };
  resets.push(() => ghost.set(0));

  // ---- bath cluster: two teal bath blocks scattered (red) that snap together on one glowing wet wall + a drain line
  const bathM = glowM(TEAL, 0.5, 0.35); const baths = [rbox(bathM, true), rbox(bathM, true)]; baths.forEach((b) => (b.me.renderOrder = 3));
  const B0 = [[5.4, 14.4, 9.4, 18.4], [22.6, 32.6, 26.6, 36.6]], B1 = [[12.4, 29.4, 15.85, 32.7], [16.15, 29.4, 19.6, 32.7]];
  const wetM = std(TEAL, { roughness: 0.35, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.8 }); const wet = slab(15.86, 29.3, 16.14, 32.8, 0.3, 5.4, wetM);
  const dline = ov.pipe([[16, 33.2, 0.35], [16, 35.2, 0.35], [16, 37.8, 0.35], [16, 39.2, 0.35]], TEAL, 0.2);
  const pipesM = std(RED, { roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.5 });
  const messy = ov.pipe([[7.4, 18.6, 0.4], [7.4, 24, 0.4], [16, 24, 0.4], [16, 30, 0.4], [24.6, 30, 0.4], [24.6, 32.4, 0.4]], RED, 0.2);
  const bathCluster = { set(p, u = 1, wallA = 0, lineA = 0, messA = 0) { p = clamp(p); const e = ease(u); const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), e); bathM.color.copy(c); bathM.emissive.copy(c); bathM.opacity = 0.55 * p;
      baths.forEach((b, i) => { if (p <= 0.01) return b.hide(); b.put(lerpR(B0[i], B1[i], e), 0.3, 0.3 + 4.9 * backOut(p)); });
      wet.visible = wallA > 0.01; wet.scale.set(1, Math.max(0.001, ease(wallA)), 1); wet.position.y = 0.3 + 5.1 * wet.scale.y / 2; dline.set(lineA, 0.8); messy.set(messA, 0.6); } };
  resets.push(() => bathCluster.set(0));

  // ---- a dark centre room (no outside wall) that slides to an outside wall and lights its window (mistake two)
  const darkM = std('#1A1410', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 }); const darkR = rbox(darkM, true);
  const winM = std('#FFD98A', { roughness: 0.3, emissive: new THREE.Color('#FFD98A'), emissiveIntensity: 1.0 }); const winB = rbox(winM);
  const DR0 = [15.4, 21.9, 24.6, 29.1], DR1 = [24.0, 21.9, 30.6, 29.1];
  const darkRoom = { set(p, u = 0) { p = clamp(p); const e = ease(u); if (p <= 0.01) { darkR.hide(); winB.hide(); return; } const r = lerpR(DR0, DR1, e); darkR.put(r, 0.36, 0.36 + massTop * backOut(p) + 0.1);
      const c = new THREE.Color('#1A1410').lerp(new THREE.Color('#F1E6D4'), e); darkM.color.copy(c); darkM.emissiveIntensity = 0.3 * (1 - e);
      if (e > 0.6) winB.put([r[2] - 0.05, 23.4, r[2] + 0.18, 27.6], 1.8, 4.2); else winB.hide(); winM.emissiveIntensity = clamp((e - 0.6) / 0.4); } };
  resets.push(() => darkRoom.set(0));

  // ---- front: compound wall (pedestrian opening x 20.5–24.5, car opening x 3–19.5), sliding gate (+ clear-wall strip), swing gates with arcs, entrance path
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capWM = std('#B89B78');
  const cw = add(new THREE.Group()); [[0.5, 2.6], [19.9, 20.5], [24.5, 39.5]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.75, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capWM); c.position.copy(W((a + b) / 2, 0.75, 2.71)); cw.add(c); });
  [2.6, 19.9, 20.5, 24.5, 39.5].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.4, 0.9), capWM); p.position.copy(W(x, 0.75, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const mkLeaf = (len) => { const g = new THREE.Group(); [[len / 2, 0.25, len, 0.18], [len / 2, 2.35, len, 0.18]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; g.add(m); });
    for (let k = 0; k <= Math.round(len / 0.7); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(Math.min(len - 0.05, 0.05 + k * 0.7), 1.3, 0); b.castShadow = true; g.add(b); } return g; };
  const GW = 19.5 - 3.0, GL = GW / 2; const slideLeaf = add(mkLeaf(GW)); const swingL = add(mkLeaf(GL)), swingR = add(mkLeaf(GL));
  const clearWall = zone([20.6, 1.15, 38.9, 2.0], 0.25, 0.4, TEAL, 0.7);
  const arcM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const arcs = [3.0, 19.5].map((x, i) => { const a = add(new THREE.Mesh(new THREE.RingGeometry(GL - 0.4, GL, 40, 1, i ? Math.PI / 2 : 0, Math.PI / 2), arcM)); a.rotation.x = -Math.PI / 2; a.position.copy(W(x, 1.2, 0.27)); a.renderOrder = 3; return a; });
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    slide(p, open = 0) { slideLeaf.visible = p > 0.01; slideLeaf.scale.set(1, Math.max(0.001, ease(p)), 1); slideLeaf.position.copy(W(3.0 + (GW + 1.4) * ease(open), 1.45, 0)); },
    clear(p) { clearWall.set(p); },
    swing(p, open = 0, arcA = 0, col) { [swingL, swingR].forEach((g, i) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(i ? 19.5 : 3.0, 1.2, 0)); g.rotation.y = i ? Math.PI - (Math.PI / 2) * ease(open) : (Math.PI / 2) * ease(open); });
      arcM.opacity = 0.75 * clamp(arcA); arcM.color.set(col || ORANGE); arcs.forEach((a) => (a.visible = arcA > 0.01)); } };
  resets.push(() => { gates.wall(1); gates.slide(0); gates.swing(1, 0, 0); gates.clear(0); });
  const pathM = std('#CDBFA9', { roughness: 0.8 }); const entryPath = slab(20.9, 1.2, 24.1, 13.6, 0.02, 0.2, pathM); entryPath.receiveShadow = true;
  const entry = { set(p) { entryPath.visible = p > 0.01; entryPath.scale.set(1, 1, Math.max(0.001, ease(p))); entryPath.position.copy(W(22.5, 1.2 + 12.4 * ease(p) / 2, 0.11)); } };
  resets.push(() => entry.set(1));

  // ---- parking: two cars nose-in on the left of the front strip (+ door leaves), a walking line between them (red → teal), porch roof over one car
  const mkCar = (body) => { const car = makeFurniture({ type: 'car', d: 11.6 }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set(body); car.children[1].material.color.set('#1C2A3C'); add(car);
    const dM = std('#E9E4DA', { roughness: 0.4 }); const dr = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), dM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
    return { car, dr }; };
  const cars = [mkCar('#7F93AE'), mkCar('#E9E6E0')]; const CX0 = [7.4, 14.2], CX1 = [6.2, 16.0]; const CY = 7.4;
  const walkM = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.5, transparent: true, opacity: 0.85, depthWrite: false });
  const walk = rbox(walkM); walk.me.renderOrder = 3;
  const parking = { cars,
    setCars(p, doorsOpen = 0, spread = 0, nose = 0) { const e = ease(spread); cars.forEach(({ car, dr }, i) => { const k = ease(clamp(p * 1.4 - i * 0.4)); car.visible = k > 0.01; car.position.copy(W(CX0[i] + (CX1[i] - CX0[i]) * e, CY + nose - (1 - k) * 16)); dr.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen))); }); },
    walk(p, spread = 0) { p = clamp(p); if (p <= 0.01) return walk.hide(); const e = ease(spread); const x0 = 7.4 + (6.2 - 7.4) * e + 2.9 + 0.2, x1 = 14.2 + (16.0 - 14.2) * e - 2.9 - 0.2, cx = (x0 + x1) / 2, hw = Math.max(0.15, (x1 - x0) / 2 - 0.15);
      walk.put([cx - hw, 2.0, cx + hw, 2.0 + 11 * ease(p)], 0.24, 0.34); const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), e); walkM.color.copy(c); walkM.emissive.copy(c); } };
  resets.push(() => { parking.setCars(0); parking.walk(0); });
  const porchM = std('#E9DFCF', { roughness: 0.7 }); const porch = add(new THREE.Group());
  { const rf = slab(HF[0] - 1.0, 2.6, 11.6, HF[1] + 0.2, 5.1, 5.4, porchM, porch); rf.castShadow = true; [[HF[0] - 0.6, 3.0], [11.2, 3.0]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.1, 0.4), postM); p.position.copy(W(x, y, 2.55)); p.castShadow = true; porch.add(p); }); }
  const porchA = { set(p) { p = clamp(p); porch.visible = p > 0.01; porch.scale.set(1, 1, Math.max(0.001, ease(p))); porch.position.copy(W(0, 0, 0)).add(new THREE.Vector3(0, 0, -(1 - ease(p)) * 0)); } };
  { const z0 = W(0, HF[1] + 0.2).z; porch.children.forEach((c) => { c.position.z -= z0; }); porch.position.z = z0; }
  porchA.set = (p) => { p = clamp(p); porch.visible = p > 0.01; porch.scale.set(1, 1, Math.max(0.001, ease(p))); };
  resets.push(() => porchA.set(0));

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [20, 42.4, -1.22], FRONT = [20, -1.9, -1.22];
  const boards = {
    title: board(14, 4.4, (x, w, h) => { paper(x, w, h); txt(x, '40×40', w / 2, h * 0.42, 220, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 54, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    authority: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SETBACKS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'set by your', 60, 190, 84, INKB); txt(x, 'local authority', 60, 290, 84, INKB); }, { pos: BACK, leg: 0.8 }),
    gather: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'THE IDEA', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'gather the', 60, 190, 84, INKB); txt(x, 'open space', 60, 290, 84, ORANGE); }, { pos: BACK, leg: 0.8 }),
    shapes: board(12, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'THREE COMMON SHAPES', w / 2, 90, 42, ORANGE, 'Inter', 800, 'center', 8);
      [['block', w * 0.18], ['L', w * 0.5], ['U', w * 0.82]].forEach(([s, X]) => txt(x, s, X, 250, 120, INKB, 'Cormorant', 700, 'center'));
      x.fillStyle = '#E0D4C2'; x.fillRect(w * 0.34, 170, 4, 160); x.fillRect(w * 0.66, 170, 4, 160); }, { pos: BACK, leg: 0.8 }),
    paper: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'THREE BEDROOMS?', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'test it on paper', 60, 190, 84, INKB); txt(x, 'with your engineer', 60, 290, 76, INKB); }, { pos: BACK, leg: 0.8 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your cars', 60, 200, 84, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: FRONT, leg: 0.6 }),
    drawing: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'ALL FIVE', 60, 90, 44, TEAL, 'Inter', 800, 'left', 8); txt(x, 'fix it on', 60, 190, 90, INKB); txt(x, 'the drawing', 60, 290, 90, INKB); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.2, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 40×40', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['the buildable area', 'gather the open space', 'block, L or U', 'drain the courtyard', 'measure two cars'], 175, 98, 66); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 13.9, yaw: -0.55, pitch: 0.94, tx: 1000, ty: 600, fx: 20, fy: 20, fz: 2 },
    hero: { s: 13.3, yaw: -0.62, pitch: 1.0, tx: 1040, ty: 640, fx: 20, fy: 21, fz: 3 },
    top: { s: 15.4, yaw: -0.3, pitch: 0.6, tx: 1100, ty: 540, fx: 20, fy: 21, fz: 0 },
    court: { s: 24.6, yaw: -0.6, pitch: 0.92, tx: 1150, ty: 620, fx: 16, fy: 25, fz: 2 },
    garden: { s: 20.3, yaw: -1.2, pitch: 0.9, tx: 1150, ty: 620, fx: 30, fy: 26, fz: 2 },
    front: { s: 20.3, yaw: -0.35, pitch: 0.92, tx: 1150, ty: 600, fx: 14, fy: 8, fz: 1.5 },
    west: { s: 20.3, yaw: 0.75, pitch: 0.92, tx: 1150, ty: 620, fx: 6, fy: 25, fz: 2 } };
  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 20, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P58 = { boardCam, root, W, A, house: A, houses, ov, plan: PLAN58, F, HF, COURT, GARDEN, dims, strips, stripAll, buildable, buildLine, massing, shapeFx, gather, garden, sideGarden, tree,
    roof, court, pathRing, veranda, ghost, bathCluster, darkRoom, gates, entry, parking, porch: porchA, boards, cams, dashLoop, zone,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P58.reset();
  return P58;
}
