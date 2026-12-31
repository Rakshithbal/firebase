// Y15 kit · 30x40 single-floor plan (generic example) on the BNB tile + every prop the script names, built as 3D objects.
// Uses kit/house.js read-only (buildHouse + overlays) with the plan object PLAN15 below (no shared plan JSON is edited).
// Props: dimension bars, four setback strips, buildable-area glow + dashed line, three zone bands, wet wall + drain line, dark centre + skylight
// sun shaft, columns + footings, a dashed "future floor" ghost, a reserved stair slot (dashed) + own-entry arrow, pipe risers + conduits,
// compound wall with sliding / swing gates, scooters + car + door clearance, covered parking bay, mistake blocks (red → teal), 3D boards
// (canvas texture on a thin rounded slab, face 0.05 ft proud + polygonOffset). No sizes, setbacks or numbers are drawn anywhere.
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. Same W as house.js.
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

// ---- generic single-floor example (feet). Buildable area = foot; the margins around it are the setbacks (illustrative only, never labelled with numbers).
export const PLAN15 = {
  name: '30x40 single floor (Y15 generic example)', plot: [30, 40], foot: [3, 10, 27, 37], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [3, 10, 22, 18.5], floor: 'wood', color: '#CFA77C' },
    { n: 'Stair space', r: [22, 10, 27, 18.5], floor: 'concrete', color: '#D9D2C6' },
    { n: 'Kitchen', r: [3, 18.5, 10, 27.5], floor: 'tile', color: '#E7E1D6' },
    { n: 'Dining', r: [10, 18.5, 27, 27.5], floor: 'wood', color: '#D2B48F' },
    { n: 'Bedroom', r: [3, 27.5, 12, 37], floor: 'wood', color: '#D6B892' },
    { n: 'Bath', r: [12, 27.5, 17, 32], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bath', r: [12, 32, 17, 37], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bedroom', r: [17, 27.5, 27, 37], floor: 'wood', color: '#D9BC96' }],
  walls: [[3, 10, 7, 10, -1], [10, 10, 22, 10, -1], [27, 10, 27, 37, -1], [27, 37, 3, 37, -1], [3, 37, 3, 10, -1],
    [22, 10, 22, 18.5, 1], [22, 18.5, 27, 18.5, 1],
    [3, 18.5, 10, 18.5, 2], [10, 18.5, 10, 21.5, 2], [10, 24.5, 10, 27.5, 2],
    [3, 27.5, 9, 27.5, 4], [11.5, 27.5, 13, 27.5, 5], [15.5, 27.5, 19, 27.5, 7], [21.5, 27.5, 27, 27.5, 7],
    [12, 27.5, 12, 37, 4], [17, 27.5, 17, 33, 7], [17, 35.5, 17, 37, 7], [12, 32, 17, 32, 5]],
  doors: [[7, 10, 3, 0], [9, 27.5, 2.5, 0], [13, 27.5, 2.5, 0], [19, 27.5, 2.5, 0], [10, 21.5, 3, 1.5708], [17, 33, 2.5, 1.5708]],
  windows: [[13, 10, 19, 10], [3, 12, 3, 16], [3, 20.5, 3, 25.5], [27, 20.5, 27, 25.5], [3, 29.5, 3, 34.5], [5, 37, 10, 37], [20, 37, 25, 37], [27, 29.5, 27, 34.5], [13.6, 37, 15.4, 37]],
  furniture: [
    { room: 0, type: 'rug', x: 10, y: 14.2, w: 6, d: 5 }, { room: 0, type: 'sofa', x: 5.2, y: 14.2, w: 6, d: 2.4, rot: 90 }, { room: 0, type: 'coffeeTable', x: 9.5, y: 14.2 },
    { room: 0, type: 'tvUnit', x: 15.6, y: 14.2, w: 4, d: 1, rot: -90 },
    { room: 2, type: 'counter', x: 4.3, y: 23, w: 7, d: 2, rot: 90 }, { room: 3, type: 'dining', x: 18.5, y: 23, w: 4, d: 2.6 },
    { room: 4, type: 'bed', x: 7.8, y: 32.6, w: 5.4, d: 6.4 }, { room: 4, type: 'wardrobe', x: 4.1, y: 30.2, w: 3.6, d: 1.5, rot: 90 },
    { room: 5, type: 'basin', x: 16.1, y: 29.2 }, { room: 5, type: 'wc', x: 13.1, y: 30.6, rot: 90 },
    { room: 6, type: 'basin', x: 16.1, y: 34.2 }, { room: 6, type: 'wc', x: 13.1, y: 35.4, rot: 90 },
    { room: 7, type: 'bed', x: 22.4, y: 32.6, w: 5.4, d: 6.4 }, { room: 7, type: 'wardrobe', x: 25.9, y: 30.2, w: 3.6, d: 1.5, rot: -90 }],
  trees: [[27.6, 3.2, 1.3, 3.2]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan15(opts = {}) {
  const house = buildHouse(PLAN15); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  // sand plot (the locked BNB look): replace the grass top + soil sides
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); return add(me); }

  // ---- dashed outline made of small boxes (visible at 1080p, unlike 1-px lines). set(p, a, color) traces it.
  function dashLoop(pts, z, color = ORANGE, { dash = 0.9, gap = 0.55, w = 0.22, h = 0.1, closed = true } = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.45, transparent: true, opacity: 1 });
    const g = add(new THREE.Group()); const segs = []; const P = closed ? [...pts, pts[0]] : pts;
    for (let i = 0; i < P.length - 1; i++) { const [ax, ay, az = z] = P[i], [bx, by, bz = z] = P[i + 1]; const L = Math.hypot(bx - ax, by - ay, bz - az); const n = Math.max(1, Math.floor(L / (dash + gap)));
      for (let k = 0; k < n; k++) { const u0 = (k * (dash + gap) + gap / 2) / L, u1 = Math.min(1, u0 + dash / L); const a = W(ax + (bx - ax) * u0, ay + (by - ay) * u0, az + (bz - az) * u0), b = W(ax + (bx - ax) * u1, ay + (by - ay) * u1, az + (bz - az) * u1);
        const d = b.clone().sub(a), me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d.length()), m); me.position.copy(a).add(b).multiplyScalar(0.5); me.lookAt(me.position.clone().add(d)); g.add(me); segs.push(me); } }
    const o = { g, m, set(p, a = 1, col) { p = clamp(p); g.visible = p > 0.01 && a > 0.01; m.opacity = clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } segs.forEach((s, i) => (s.visible = (i + 0.5) / segs.length <= p)); } };
    resets.push(() => o.set(0)); return o; }
  const rectPts = ([x0, y0, x1, y1]) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  // translucent glowing slab overlay (zones, strips, bays)
  function zone(r, z0, z1, color, op = 0.5) { const m = glowM(color, op); const me = slab(r[0], r[1], r[2], r[3], z0, z1, m); me.renderOrder = 2;
    const o = { me, m, r, set(p, a = 1, col) { p = clamp(p); me.visible = p > 0.01 && a > 0.01; me.scale.set(1, Math.max(0.001, ease(p)), 1); me.position.y = z0 + (z1 - z0) * me.scale.y / 2; m.opacity = op * clamp(a); if (col) { m.color.set(col); m.emissive.set(col); } } };
    resets.push(() => o.set(0)); return o; }

  // ---- 3D board: rounded slab + canvas face, on two posts; billboards to the camera (yaw only) when face=true
  function board(w, h, draw, { leg = 2.2, pos = [0, 0, 0], face = true, body = '#0B1D35', k = 1.8 } = {}) {
    const g = add(new THREE.Group()); g.position.copy(W(...pos)); const inner = new THREE.Group(); g.add(inner); const T = canvasTex(Math.round(w * 110), Math.round(h * 110));
    const b = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.3, 3, 0.12), std(body, { roughness: 0.5 })); b.position.y = leg + h / 2; b.castShadow = true; inner.add(b);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(decal({ map: T.t, toneMapped: false }))); f.position.set(0, leg + h / 2, 0.2); inner.add(f);
    [-1, 1].forEach((s) => { if (leg <= 0.05) return; const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, leg, 0.22), std('#0B1D35')); p.position.set(s * w * 0.32, leg / 2, -0.02); p.castShadow = true; inner.add(p); });
    let drawn = false; const o = { g, pos, face, cz: -1.22 + k * (leg + h / 2), place(x, y, z = -1.22) { g.position.copy(W(x, y, z)); return o; }, set(p) { p = clamp(p); g.visible = p > 0.01; inner.scale.setScalar(Math.max(0.001, k * backOut(p)));
        if (g.visible && !drawn) { drawn = true; T.x.clearRect(0, 0, T.c.width, T.c.height); draw(T.x, T.c.width, T.c.height); T.t.needsUpdate = true; } } };
    resets.push(() => o.set(0)); if (face) faces.push(o); return o; }
  const rr = (x, X, Y, w, h, r, fill) => { x.fillStyle = fill; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
  const txt = (x, s, X, Y, size, color, font = 'Cormorant', weight = 700, align = 'left', ls = 0) => { x.font = `${weight} ${size}px "${font}", Georgia, serif`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; if (ls) x.letterSpacing = ls + 'px'; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  const paper = (x, w, h) => { rr(x, 0, 0, w, h, 26, CREAM); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); };

  // ---- dimension bars along the front edge and the left edge (on the tile margin), each with end ticks
  const dimM = new THREE.MeshStandardMaterial({ color: '#EEF3FA', roughness: 0.5, emissive: new THREE.Color('#EEF3FA'), emissiveIntensity: 0.3 });
  function dimBar(a, b) { const g = add(new THREE.Group()); const A = W(...a), B = W(...b), d = B.clone().sub(A); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), dimM); g.add(bar);
    const ticks = [A, B].map((p) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.4, 0.16), dimM); t.position.copy(p); g.add(t); return t; });
    const o = { set(p) { p = clamp(p); g.visible = p > 0.01; const e = ease(p), L = Math.max(0.001, d.length() * e); bar.scale.z = L; bar.position.copy(A).add(d.clone().multiplyScalar(e / 2)); bar.lookAt(bar.position.clone().add(d)); ticks[1].position.copy(A).add(d.clone().multiplyScalar(e)); } };
    resets.push(() => o.set(0)); return o; }
  const dims = { front: dimBar([0, -1.6, -0.9], [30, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 40, -0.9]) };

  // ---- setbacks: four strips (front, left, right, back) that peel in; buildable area glow + dashed line
  const F = PLAN15.foot;
  const strips = { front: zone([0.45, 0.45, 29.55, F[1]], 0.22, 0.3, ORANGE, 0.5), left: zone([0.45, F[1], F[0], 39.55], 0.22, 0.3, ORANGE, 0.5),
    right: zone([F[2], F[1], 29.55, 39.55], 0.22, 0.3, ORANGE, 0.5), back: zone([F[0], F[3], F[2], 39.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });
  const plotDim = zone([0.45, 0.45, 29.55, 39.55], 0.2, 0.21, '#030B18', 0.0);   // (kept for API; the plot dim uses opacity via set)

  // ---- three zone bands (public · working · quiet), floating just above the floors
  const bands = { public: zone([F[0] + 0.1, F[1] + 0.1, F[2] - 0.1, 18.4], 0.14, 0.5, '#F2A65A', 0.62), working: zone([F[0] + 0.1, 18.6, F[2] - 0.1, 27.4], 0.14, 0.5, '#E9C46A', 0.62),
    quiet: zone([F[0] + 0.1, 27.6, F[2] - 0.1, F[3] - 0.1], 0.14, 0.5, '#8FB3DA', 0.66) };

  // ---- bathrooms: wet wall glow (wraps the shared wall), drain line along the floor to the back
  const wetWall = zone([12, 31.6, 17, 32.4], 0.12, 5.45, TEAL, 0.6);
  const drain = ov.pipe([[14.5, 32.4, 0.35], [14.5, 36, 0.35], [14.5, 38.6, 0.35], [6, 38.6, 0.35]], TEAL, 0.2);
  resets.push(() => drain.set(0));

  // ---- light: dark centre, then a skylight frame + sun shaft + a warm patch on the dining floor
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const dark = slab(3.3, 18.7, 26.7, 27.3, 0.5, 5.0, darkM); dark.renderOrder = 3;
  const sky = add(new THREE.Group()); { const fm = std('#2A3B52', { roughness: 0.4 }); const [x0, y0, x1, y1] = [15, 20.6, 21.5, 25.4], z = 6.0;
    [[x0, y0, x1, y0 + 0.35], [x0, y1 - 0.35, x1, y1], [x0, y0, x0 + 0.35, y1], [x1 - 0.35, y0, x1, y1]].forEach(([a, b, c, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(c - a, 0.35, d - b), fm); m.position.copy(W((a + c) / 2, (b + d) / 2, z)); m.castShadow = true; sky.add(m); });
    const gl = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.7, 0.08, y1 - y0 - 0.7), new THREE.MeshStandardMaterial({ color: '#CFE8F2', transparent: true, opacity: 0.35, roughness: 0.1 })); gl.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z + 0.05)); sky.add(gl); }
  const shaftM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.6, 14, 24, 1, true), shaftM)); shaft.scale.set(1.0, 1, 0.8); shaft.position.copy(W(18.25, 23, 7.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = add(new THREE.Mesh(new THREE.CircleGeometry(3.4, 40), patchM)); patch.rotation.x = -Math.PI / 2; patch.scale.set(1, 0.8, 1); patch.position.copy(W(18.25, 23, 0.2));
  const light = { set(darkA, open) { darkM.opacity = 0.5 * clamp(darkA) * (1 - 0.85 * clamp(open)); dark.visible = darkM.opacity > 0.01; const e = ease(open); sky.visible = e > 0.01; sky.scale.set(1, 1, 1); sky.position.y = (1 - e) * 3;
      shaftM.opacity = 0.32 * e; shaft.visible = e > 0.01; patchM.opacity = 0.55 * e; patch.visible = e > 0.01; } };
  resets.push(() => light.set(0, 0));

  // ---- structure: columns at wall junctions + footing pads; one "thin vs proper" column for the mistakes chapter
  const COLS = [[3, 10], [10, 10], [17, 10], [22, 10], [27, 10], [3, 18.5], [10, 18.5], [22, 18.5], [27, 18.5], [3, 27.5], [12, 27.5], [17, 27.5], [27, 27.5], [3, 37], [12, 37], [17, 37], [27, 37]];
  const colM = new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const padM = new THREE.MeshStandardMaterial({ color: '#C96A3A', roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.15 });
  const colG = add(new THREE.Group()); const colMeshes = COLS.map(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1, 0.95), colM); c.position.copy(W(x, y, 0)); c.castShadow = true; colG.add(c);
    const p = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.34, 2.3), padM); p.position.copy(W(x, y, 0.3)); p.receiveShadow = true; colG.add(p); return { c, p }; });
  const columns = { pts: COLS, set(p, pads = 1) { p = clamp(p); colG.visible = p > 0.01; const hgt = Math.max(0.001, 6.4 * ease(p)); colMeshes.forEach(({ c, p: pd }, i) => { c.scale.y = hgt; c.position.y = hgt / 2;
      const k = backOut(clamp(pads * 1.4 - i * 0.02)); pd.visible = k > 0.01; pd.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); }); } };
  resets.push(() => columns.set(0));
  const oneCol = (() => { const m = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const c = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m)); c.castShadow = true;
    const o = { at: [17, 18.5], set(p, thick = 0) { c.visible = clamp(p) > 0.01; const h = 7.2 * ease(p), w = 0.38 + 0.72 * ease(thick); c.scale.set(w, Math.max(0.001, h), w); c.position.copy(W(17, 18.5, h / 2));
        const col = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(thick)); m.color.copy(col); m.emissive.copy(col); } }; resets.push(() => o.set(0)); return o; })();

  // ---- future floor ghost: translucent slab + faint walls + dashed cream edges, floating above the cut-away
  const GZ = 7.2, GH = 5.2;
  const ghost = (() => { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = F;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: '#9CC4F0', transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, GH, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ + 0.25 + GH / 2)); wb.renderOrder = 3; g.add(wb);
    root.remove(g); const lines = []; const z0 = GZ + 0.28, z1 = GZ + 0.25 + GH; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    root.add(g); const o = { set(p, a = 1) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = 0.12 * v; g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; })();

  // ---- reserved stair slot: dashed outline on the floor + faint ghost steps + own-entry arrow from the road
  const SR = [22.3, 10.3, 26.7, 18.2];
  const stairLine = dashLoop(rectPts(SR), 0.5, ORANGE, { w: 0.26, h: 0.14 });
  const stepsG = add(new THREE.Group()); const stepM = new THREE.MeshStandardMaterial({ color: '#F6C9A8', transparent: true, opacity: 0.55, roughness: 0.6, depthWrite: false });
  for (let k = 0; k < 7; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(SR[2] - SR[0] - 0.8, 0.55 * (k + 1), 1.0), stepM); st.position.copy(W((SR[0] + SR[2]) / 2, SR[1] + 0.9 + k * 1.05, 0.15 + 0.275 * (k + 1))); stepsG.add(st); }
  const entry = ov.arrow([24.5, -0.6, 0.9], [24.5, 9.2, 0.9], ORANGE, 0.22);
  const stairs = { set(p, steps = 0, col) { stairLine.set(p, 1, col); stepsG.visible = steps > 0.01; stepM.opacity = 0.55 * clamp(steps); stepsG.scale.y = Math.max(0.001, ease(steps)); }, entry };
  resets.push(() => { stairs.set(0); entry.set(0); });

  // ---- services: two pipe risers up from the baths (through the ghost floor) + spare conduits inside the walls
  const risers = [ov.pipe([[16.2, 31.4, 0.3], [16.2, 31.4, GZ + 3.6]], TEAL, 0.42), ov.pipe([[12.8, 32.6, 0.3], [12.8, 32.6, GZ + 3.6]], TEAL, 0.42)];
  const conduits = [ov.pipe([[3.45, 11.5, 4.5], [3.45, 26, 4.5], [3.45, 26, 1.0]], ORANGE, 0.2), ov.pipe([[26.55, 36, 4.5], [26.55, 20, 4.5], [26.55, 20, 1.0]], ORANGE, 0.2), ov.pipe([[10.4, 10.45, 4.5], [21, 10.45, 4.5]], ORANGE, 0.2), ov.pipe([[12, 27.95, 4.5], [26.5, 27.95, 4.5]], ORANGE, 0.2)];
  const services = { set(r, c) { risers.forEach((x, i) => x.set(clamp(r * 1.2 - i * 0.2), 0.5)); conduits.forEach((x, i) => x.set(clamp(c * 1.3 - i * 0.15), 0.6)); } };
  resets.push(() => services.set(0, 0));

  // ---- front: compound wall with a gate opening, sliding gate (runs along the inside of the wall) and a swing gate (two leaves + arcs)
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capM = std('#B89B78');
  const cw = add(new THREE.Group()); [[0.5, 3.4], [15.6, 29.5]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.75, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capM); c.position.copy(W((a + b) / 2, 0.75, 2.71)); cw.add(c); });
  [3.4, 15.6].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.4, 0.9), capM); p.position.copy(W(x, 0.75, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const mkLeaf = (len) => { const g = new THREE.Group(); const fr = [[len / 2, 0.25, len, 0.18], [len / 2, 2.35, len, 0.18]]; fr.forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; g.add(m); });
    for (let k = 0; k <= Math.round(len / 0.7); k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(Math.min(len - 0.05, 0.05 + k * 0.7), 1.3, 0); b.castShadow = true; g.add(b); } return g; };
  const slideG = add(mkLeaf(12.2)); const swingL = add(mkLeaf(6.0)), swingR = add(mkLeaf(6.0));
  const arcM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const arcs = [3.6, 15.4].map((x, i) => { const a = add(new THREE.Mesh(new THREE.RingGeometry(5.6, 6.0, 40, 1, i ? Math.PI / 2 : 0, Math.PI / 2), arcM)); a.rotation.x = -Math.PI / 2; a.position.copy(W(x, 1.2, 0.23)); return a; });
  const railM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 }); const rail = slab(3.6, 1.25, 28.4, 1.55, 0.18, 0.3, railM);
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    slide(p, open = 0, railA = 0) { slideG.visible = p > 0.01; slideG.position.copy(W(3.5 + 12 * ease(open), 1.35, 0)); slideG.scale.set(1, Math.max(0.001, ease(p)), 1); rail.visible = railA > 0.01; railM.opacity = 1; rail.scale.set(Math.max(0.001, ease(railA)), 1, 1); rail.position.copy(W(3.6 + 24.8 * ease(railA) / 2, 1.4, 0.24)); },
    swing(p, open = 0, arcA = 0) { [swingL, swingR].forEach((g, i) => { g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, ease(p)), 1); g.position.copy(W(i ? 15.4 : 3.6, 1.2, 0)); g.rotation.y = i ? Math.PI - (Math.PI / 2) * ease(open) : (Math.PI / 2) * ease(open); });
      arcM.opacity = 0.75 * clamp(arcA); arcs.forEach((a) => (a.visible = arcA > 0.01)); } };
  resets.push(() => { gates.wall(1); gates.slide(0); gates.swing(0); });

  // ---- parking: two scooters, a car (+ door leaves + clearance strips), a dashed car footprint, covered bay
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s, i) => { s.position.copy(W(19.5 + i * 2.6, 4.4)); add(s); });
  const scoot = { set(p) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(19.5 + i * 2.6, 4.4 - (1 - k) * 6)); }); } };
  const car = makeFurniture({ type: 'car' }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const doors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clear = [zone([2.2, 3.4, 3.9, 7.4], 0.24, 0.3, TEAL, 0.55), zone([14.1, 3.4, 15.8, 7.4], 0.24, 0.3, TEAL, 0.55)];
  const carLine = dashLoop(rectPts([6.1, 0.4, 11.9, 13.4]), 0.36, '#EEF3FA', { w: 0.22, h: 0.12 });
  const bay = zone([3.25, 10.25, 11.6, 24.6], 0.15, 5.6, TEAL, 0.32);
  const parking = { scoot, car, carLine, clear, bay,
    setCar(p, y = 6.9, doorsOpen = 0) { const k = ease(p); car.visible = p > 0.01; car.position.copy(W(9, y - (1 - k) * 15)); car.rotation.y = 0; doors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen))); } };
  resets.push(() => { scoot.set(0); parking.setCar(0); });

  // ---- mistakes: full-plot spill block (red → pulls back to the buildable line, teal), long corridor, windowless bedroom that slides out
  const spillM = new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.5, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.3, depthWrite: false });
  const spill = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.04), spillM)); spill.renderOrder = 3;
  const lerpR = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  const mistakes = {
    spill(p, back = 0) { spill.visible = p > 0.01; const r = lerpR([0.6, 0.6, 29.4, 39.4], [F[0] + 0.1, F[1] + 0.1, F[2] - 0.1, F[3] - 0.1], ease(back)); const h = 5.8 * ease(p);
      spill.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); spill.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.15 + h / 2)); const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(back)); spillM.color.copy(c); spillM.emissive.copy(c); spillM.opacity = 0.42 * clamp(p); },
    corridor: zone([12.4, 18.8, 15.4, 36.6], 0.15, 5.5, RED, 0.5),
    bed: (() => { const m = new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.55, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.3, depthWrite: false });
      const me = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.05), m)); me.renderOrder = 3; const A = [11, 19.5, 19.5, 27.2], B = [17.3, 27.8, 26.7, 36.7];
      const o = { set(p, slide = 0) { me.visible = p > 0.01; const r = lerpR(A, B, ease(slide)), h = 5.6 * ease(p); me.scale.set(r[2] - r[0], Math.max(0.001, h), r[3] - r[1]); me.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.2 + h / 2));
          const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(slide)); m.color.copy(c); m.emissive.copy(c); m.opacity = 0.5 * clamp(p); } }; resets.push(() => o.set(0)); return o; })(),
    column: oneCol };
  resets.push(() => mistakes.spill(0));

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const boards = {
    title: board(13, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '30×40', w / 2, h * 0.42, 210, INKB, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, ORANGE, 'Inter', 800, 'center', 10); }, { pos: [15, -1.9, -1.22], leg: 0.6 }),
    authority: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SETBACKS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'set by your', 60, 190, 84, INKB); txt(x, 'local authority', 60, 290, 84, INKB); }, { pos: [15, 42.4, -1.22], leg: 0.8 }),
    engineer: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'FIRST DRAWING', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'buildable area', 60, 190, 84, INKB); txt(x, 'marked by your engineer', 60, 290, 62, INKB); }, { pos: [15, 42.4, -1.22], leg: 0.8 }),
    future: board(10, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'PLAN FOR G+1', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'design for the', 60, 190, 82, INKB); txt(x, 'future floor', 60, 285, 82, INKB); }, { pos: [15, 42.4, -1.22], leg: 3.4 }),
    g1: board(10, 4, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 95, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, '30×40 G+1', 60, 215, 120, '#FFFFFF'); txt(x, 'the full two-floor plan  ▶', 62, 340, 52, ORANGE, 'Inter', 800); }, { pos: [15, -1.9, -1.22], leg: 0.6 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DON\u2019T GUESS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: [15, 42.4, -1.22], leg: 3.4 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'cheap', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to avoid', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'expensive', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: [15, -1.9, -1.22], leg: 0.6 }),
    check: board(11, 6.2, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 30×40', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ['buildable line first', 'three zones', 'light in the middle', 'plan for G+1', 'measure the car'].forEach((s, i) => { const Y = 175 + i * 98; x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, Y); x.lineTo(92, Y + 22); x.lineTo(130, Y - 22); x.stroke(); txt(x, s, 165, Y, 70, INKB); }); }, { pos: [15, -1.9, -1.22], leg: 0.6 }) };

  const cams = {
    wide: { s: 15.5, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 15, fy: 20, fz: 2 },
    hero: { s: 13.5, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 640, fx: 15, fy: 20, fz: 3 },
    top: { s: 19, yaw: -0.3, pitch: 0.55, tx: 1060, ty: 520, fx: 15, fy: 22, fz: 0 },
    front: { s: 26, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 15, fy: 7, fz: 1.5 },
    left: { s: 22, yaw: 0.6, pitch: 0.92, tx: 1150, ty: 600, fx: 6, fy: 22, fz: 2 },
    back: { s: 24, yaw: -0.4, pitch: 0.8, tx: 1150, ty: 640, fx: 15, fy: 31, fz: 2 },
    baths: { s: 38, yaw: -0.6, pitch: 0.85, tx: 1150, ty: 600, fx: 14.5, fy: 32, fz: 2.5 },
    dining: { s: 30, yaw: -0.55, pitch: 0.9, tx: 1150, ty: 640, fx: 17, fy: 23, fz: 3 },
    ghost: { s: 15.5, yaw: -0.6, pitch: 1.05, tx: 1100, ty: 640, fx: 15, fy: 22, fz: 5 },
    stairs: { s: 27, yaw: -0.7, pitch: 0.8, tx: 1150, ty: 620, fx: 23, fy: 12, fz: 2 },
    gate: { s: 30, yaw: -0.15, pitch: 0.95, tx: 1150, ty: 600, fx: 13, fy: 4, fz: 1.5 } };

  // close framing of a board (it billboards, so any yaw reads): centre height from leg + h/2 scaled by k
  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 15, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P15 = { boardCam, root, W, house, ov, plan: PLAN15, dims, strips, buildable, buildLine, plotDim, bands, wetWall, drain, light, columns, ghost, stairs, services, gates, parking, mistakes, boards, cams, dashLoop, zone,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P15.reset();
  return P15;
}
