// Y56 kit · 30x30 house plan (generic example) on the BNB tile: a SQUARE plot planned in quarters around a compact core — a pinwheel of four
// corner rooms (living front-left · kitchen front-right · bed 1 back-left · bed 2 back-right), each with windows on two outside walls, around a
// central core (stair · dining · bath with a duct · small lobby). Every prop the script names is built in 3D. Helpers copied from kit/plan45.js
// (read-only, nothing shared is edited); kit/house.js + kit/furniture.js used read-only.
// Props: dimension bars (30 / 30), setback strips + buildable area as resizable glow slabs (rect → rect), dashed buildable line, two plain grey
// neighbour blocks, a second road that slides in along the right side (corner plot), long-plot "bands" (fit ↔ spilling off the tile), a red
// corridor ghost, four corner quarters + a centre, the orange core (glow block, stepped stair, bath block stacked for G+1, a duct with an "air out"
// arrow), teal walking arrows from the core, light-source arrows (front / back), diagonal breeze arrows, a high window strip facing a neighbour,
// a dark core, a skylight + light fall over the dining, a dashed G+1 ghost with the stair core rising through it + "own entry" arrow, columns
// that glow, coloured movable blocks (living / store / bed), a window marker on the living window, compound wall + a sliding car gate, a car
// (+ door leaves, clearance strips), scooters, a teal entrance path, a covered-parking bay, and 3D boards (canvas face 0.2 proud + polygonOffset).
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (30×30). The margins are illustrative and never labelled.
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 15, z, 15 − y).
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
export const lerpR = (a, b, u) => a.map((v, i) => v + (b[i] - v) * clamp(u));

// ---- generic square-plot example (feet). Buildable area = foot (a slightly wide rectangle after the front setback; illustrative only).
const F = [1.5, 8, 28.5, 28.5];
export const RECTS = { living: [1.5, 8, 19, 14], kitchen: [19, 8, 28.5, 22], bed1: [1.5, 14, 11, 28.5], bed2: [11, 22, 28.5, 28.5], core: [11, 14, 19, 22],
  stair: [11, 14, 13.6, 19.5], dining: [13.6, 14, 19, 19.5], bath: [15, 19.5, 19, 22], lobby: [11, 19.5, 15, 22], full: [1.5, 1.5, 28.5, 28.5], foot: F, corner: [1.5, 8, 25.5, 28.5] };
export const PLAN56 = {
  name: '30x30 2BHK in quarters around a compact core (Y56 generic example)', plot: [30, 30], foot: F, wallH: 5.2,
  rooms: [
    { n: 'Living', r: RECTS.living, floor: 'wood', color: '#CFA77C' },
    { n: 'Kitchen', r: RECTS.kitchen, floor: 'tile', color: '#E7E1D6' },
    { n: 'Dining', r: RECTS.dining, floor: 'wood', color: '#D2B48F' },
    { n: 'Stair', r: RECTS.stair, floor: 'stone' },
    { n: 'Bath', r: RECTS.bath, floor: 'tile', color: '#D2DFE0' },
    { n: 'Lobby', r: RECTS.lobby, floor: 'concrete', color: '#D9D2C6' },
    { n: 'Bed 1', r: RECTS.bed1, floor: 'wood', color: '#D6B892' },
    { n: 'Bed 2', r: RECTS.bed2, floor: 'wood', color: '#D9BC96' }],
  walls: [[4.8, 8, 28.5, 8, -1], [1.5, 8, 1.5, 28.5, -1], [28.5, 8, 28.5, 28.5, -1], [28.5, 28.5, 1.5, 28.5, -1],
    [1.5, 14, 11, 14, 6], [11, 14, 11, 19.8, 6], [11, 21.8, 11, 22, 6],
    [19, 8, 19, 10, 1], [19, 12.5, 19, 22, 1], [19, 22, 28.5, 22, 7], [11, 22, 11.5, 22, 7], [13.5, 22, 19, 22, 7],
    [15, 19.5, 19, 19.5, 4], [15, 19.5, 15, 20.2, 4]],
  doors: [[2.0, 8, 2.7, 0], [11, 19.8, 2.0, 1.5708], [11.5, 22, 2.0, 0], [19, 10, 2.5, 1.5708], [15, 20.2, 1.8, 1.5708]],
  windows: [[6, 8, 11, 8], [1.5, 9.5, 1.5, 12.5], [21, 8, 26, 8], [28.5, 12, 28.5, 18], [1.5, 19, 1.5, 24.5], [3.5, 28.5, 8.5, 28.5], [15, 28.5, 23, 28.5], [28.5, 23.5, 28.5, 27]],
  furniture: [
    { room: 0, type: 'rug', x: 11, y: 11.2, w: 6, d: 3.6 }, { room: 0, type: 'sofa', x: 11, y: 13, w: 6, d: 1.6 }, { room: 0, type: 'tvUnit', x: 11, y: 8.9, w: 4, d: 0.8 },
    { room: 1, type: 'counter', x: 23.7, y: 20.9, w: 8, d: 1.5 }, { room: 2, type: 'dining', x: 16.3, y: 16.8, w: 3.4, d: 2.4 },
    { room: 4, type: 'wc', x: 16.3, y: 21, rot: 180 }, { room: 4, type: 'basin', x: 17.2, y: 20.1 },
    { room: 6, type: 'bed', x: 6, y: 23.8, w: 4.4, d: 6.2 }, { room: 6, type: 'wardrobe', x: 9.9, y: 16.5, w: 3.4, d: 1.2, rot: -90 },
    { room: 7, type: 'bed', x: 22, y: 25.3, w: 4.4, d: 6.2, rot: 90 }, { room: 7, type: 'wardrobe', x: 14.6, y: 27.5, w: 3.4, d: 1.2 }],
  trees: [[29.2, 29.2, 0.6, 1.8], [0.8, 29.2, 0.55, 1.6]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildSquare56() {
  const house = buildHouse(PLAN56); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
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

  // ---- resizable glow slab: set(p, alpha, colour, rect?) — p grows the height, rect moves/resizes it (unit box scaled, never coplanar with floors)
  function rz(rect, z0, z1, color, op = 0.5, grow = true) { const m = glowM(color, op); const me = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m)); me.renderOrder = 2;
    const o = { me, m, rect, set(p, a = 1, col, r) { p = clamp(p); r = r || rect; me.visible = p > 0.01 && a > 0.01; const h = (z1 - z0) * (grow ? Math.max(0.001, ease(p)) : 1);
        me.scale.set(Math.max(0.01, r[2] - r[0]), h, Math.max(0.01, r[3] - r[1])); me.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, z0 + h / 2)); m.opacity = op * clamp(a) * (grow ? 1 : ease(p));
        m.color.set(col || color); m.emissive.set(col || color); } };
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
  const dims = { front: dimBar([0, -1.6, -0.9], [30, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 30, -0.9]) };

  // ---- setbacks + buildable area (resizable)
  const SR = { front: [0.45, 0.45, 29.55, F[1]], left: [0.45, F[1], F[0], 29.55], right: [F[2], F[1], 29.55, 29.55], back: [F[0], F[3], F[2], 29.55], rightCorner: [25.5, F[1], 29.55, 29.55] };
  const strips = { front: rz(SR.front, 0.22, 0.3, ORANGE, 0.5), left: rz(SR.left, 0.225, 0.305, ORANGE, 0.5), right: rz(SR.right, 0.23, 0.31, ORANGE, 0.5), back: rz(SR.back, 0.215, 0.295, ORANGE, 0.5) };
  const buildable = rz(F, 0.24, 0.32, ORANGE, 0.42);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- two plain grey neighbour blocks on the left and right tile margins; set(h, press, hR)
  const nbM = std('#7A8698', { roughness: 0.85 }), nbR = std('#7A8698', { roughness: 0.85 });
  const nbs = [[-1.75, nbM], [31.75, nbR]].map(([x, m]) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(2.5, 1, 29, 2, 0.1), m)); b.castShadow = b.receiveShadow = true; b.userData.x = x; return b; });
  const neighbours = { set(h, press = 1, hR) { [h, hR ?? h].forEach((hh, i) => { const b = nbs[i]; const k = clamp(hh); b.visible = k > 0.01; const H = Math.max(0.001, 13 * ease(k));
      b.scale.y = H; b.position.copy(W(b.userData.x + (i ? 1 : -1) * 4 * (1 - ease(press)), 15, -1.22 + H / 2)); }); } };
  resets.push(() => neighbours.set(0));

  // ---- second road along the right side (corner plot): asphalt slab on the tile margin + a dashed centre line; slides in from the right
  const roadG = add(new THREE.Group()); slab(30.1, -3.0, 33.1, 33.1, -1.22, -1.06, std('#2E3846', { roughness: 0.9 }), roadG);
  for (let k = 0; k < 11; k++) slab(31.5, -2 + k * 3.3, 31.7, -0.4 + k * 3.3, -1.06, -1.0, std('#EEF3FA', { roughness: 0.6, emissive: new THREE.Color('#EEF3FA'), emissiveIntensity: 0.2 }), roadG);
  const road2 = { set(p) { p = clamp(p); roadG.visible = p > 0.01; roadG.position.set(8 * (1 - ease(p)), 0, 0); } };
  resets.push(() => road2.set(0));

  // ---- long-plot bands: three blocks (front / middle / back) that either fit the foot or stretch long and spill off the tile (the mistake)
  const bandFit = [0, 1, 2].map((i) => [F[0] + 0.3, F[1] + 0.3 + i * (F[3] - F[1]) / 3, F[2] - 0.3, F[1] + (i + 1) * (F[3] - F[1]) / 3 - 0.3]);
  const bandLong = [0, 1, 2].map((i) => [8.5, 1.2 + i * 13.6, 21.5, 1.2 + (i + 1) * 13.6 - 0.6]);
  const bandM = [0, 1, 2].map(() => glowM(RED, 0.55, 0.3)); const bandB = bandM.map((m) => { const me = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.04), m)); me.renderOrder = 3; me.castShadow = false; return me; });
  const bands = { fit: bandFit, long: bandLong, set(p, spill = 0, col = RED, h = 3.4, z0 = 0.2) { p = clamp(p); bandB.forEach((me, i) => { const k = clamp(p * 1.6 - i * 0.3); me.visible = k > 0.01; const r = lerpR(bandFit[i], bandLong[i], ease(spill)); const H = h * backOut(k);
      me.scale.set(r[2] - r[0], Math.max(0.001, H), r[3] - r[1]); me.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, z0 + Math.max(0.001, H) / 2)); bandM[i].color.set(col); bandM[i].emissive.set(col); bandM[i].opacity = 0.72 * Math.min(1, k * 2); }); } };
  resets.push(() => bands.set(0));
  const corridor = rz([13.9, F[1] + 0.2, 16.1, F[3] - 0.2], 5.45, 5.75, RED, 0.75);

  // ---- four corner quarters + the centre (glow slabs, pinwheel rooms) and the orange core block
  const QN = ['living', 'kitchen', 'bed1', 'bed2'];
  const quarterZ = QN.map((n, i) => rz(RECTS[n].map((v, k) => v + (k < 2 ? 0.2 : -0.2)), 0.26 + i * 0.004, 0.36 + i * 0.004, TEAL, 0.62));
  const centreZ = rz(RECTS.core.map((v, k) => v + (k < 2 ? 0.2 : -0.2)), 0.28, 0.38, ORANGE, 0.55);
  const quarters = { set(p, centre = 0, col, colC) { quarterZ.forEach((z, i) => z.set(clamp(p * 1.6 - i * 0.2), 1, col)); centreZ.set(centre, 1, colC); } };
  const coreBlockM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0.22, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3, depthWrite: false });
  const coreBlock = slab(11.25, 14.25, 18.75, 21.75, 0.5, 6.0, coreBlockM); coreBlock.renderOrder = 3;
  // stepped stair (orange), in the stair rect, rising towards the back
  const stairM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 }); const stairG = add(new THREE.Group());
  for (let k = 0; k < 8; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.6 * (k + 1), 0.62), stairM); st.position.copy(W(12.3, 14.55 + k * 0.64, 0.3 * (k + 1) + 0.12)); st.castShadow = st.receiveShadow = true; stairG.add(st); }
  const bathBM = glowM(TEAL, 0.5, 0.35); const bathB = [[15.3, 19.8, 18.7, 21.7, 0.2, 4.6], [15.3, 19.8, 18.7, 21.7, 6.75, 11.15]].map((r) => { const m = slab(r[0], r[1], r[2], r[3], r[4], r[5], bathBM); m.renderOrder = 3; m.userData.z = (r[4] + r[5]) / 2; return m; });
  const ductM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0.7, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35, depthWrite: false });
  const DH = 8.2; const duct = slab(17.95, 20.9, 18.75, 21.62, 0.2, DH, ductM); duct.renderOrder = 3;
  const airOut = ov.arrow([18.35, 21.26, DH + 0.2], [18.35, 21.26, DH + 4.2], TEAL, 0.2);
  const core = { set(block = 0, stair = 0, bath = 0, ductP = 0, air = 0, upper = 0, stairCol) { coreBlock.visible = block > 0.01; coreBlock.scale.y = Math.max(0.001, ease(block)); coreBlock.position.y = 0.5 + 5.5 * coreBlock.scale.y / 2; coreBlockM.opacity = 0.22 * clamp(block);
      stairG.visible = stair > 0.01; stairG.scale.set(1, Math.max(0.001, backOut(clamp(stair))), 1); const c = new THREE.Color(stairCol || ORANGE); stairM.color.copy(c); stairM.emissive.copy(c);
      bathB.forEach((m, i) => { const k = clamp(bath * 1.4 - i * 0.4) * (i ? clamp(upper) : 1); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, backOut(k))); m.position.y = m.userData.z + (1 - ease(k)) * 2; });
      duct.visible = ductP > 0.01; const h = Math.max(0.001, ease(ductP)); duct.scale.y = h; duct.position.y = 0.2 + (DH - 0.2) * h / 2; airOut.set(clamp(air)); } };
  resets.push(() => core.set(0));

  // ---- walking arrows from the core to each room (teal, above the wall caps)
  const walkA = [[8, 11], [23.5, 14.5], [6, 21], [20, 25.3]].map(([x, y]) => ov.arrow([15, 18, 6.0], [x, y, 6.0], TEAL, 0.2));
  const walks = { set(p) { walkA.forEach((a, i) => a.set(clamp(p * 1.5 - i * 0.15))); } };
  resets.push(() => walks.set(0));

  // ---- light: source arrows (front / back), diagonal breeze arrows through two corner rooms, a high window strip facing the left neighbour
  const srcA = [ov.arrow([15, -6.5, 12], [15, 6.6, 5.6], ORANGE, 0.42), ov.arrow([15, 37, 12], [15, 29.8, 5.6], ORANGE, 0.42)];
  const sources = { set(f, b, col) { [f, b].forEach((p, i) => { srcA[i].set(clamp(p)); arrowCol(srcA[i], col || ORANGE); }); } };
  resets.push(() => sources.set(0, 0));
  const breezeA = [ov.arrow([32, 15, 3.1], [23.2, 4.2, 3.1], TEAL, 0.2), ov.arrow([32, 25.2, 3.1], [19, 31.6, 3.1], TEAL, 0.2), ov.arrow([-2.2, 11, 3.1], [8.5, 4.2, 3.1], TEAL, 0.2)];
  const breeze = { set(a, b = 0, c = 0) { [a, b, c].forEach((p, i) => breezeA[i].set(clamp(p))); } };
  resets.push(() => breeze.set(0));
  const hiM = new THREE.MeshStandardMaterial({ color: '#FFC75A', roughness: 0.3, emissive: new THREE.Color('#FFB23A'), emissiveIntensity: 1.0, transparent: true, opacity: 1 });
  const hiG = add(new THREE.Group()); slab(1.06, 14.9, 1.17, 18.5, 3.75, 4.85, hiM, hiG); slab(1.03, 14.75, 1.15, 18.65, 3.6, 3.75, std('#2A3B52'), hiG);
  const hiBeam = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 2.7), new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  hiBeam.position.copy(W(4.2, 16.7, 3.0)); hiBeam.rotation.z = -0.45; hiBeam.renderOrder = 4; add(hiBeam);
  const hiWin = { set(p, beam = 0) { p = clamp(p); hiG.visible = p > 0.01; hiG.scale.set(1, Math.max(0.001, ease(p)), 1); hiG.position.y = 4.3 * (1 - hiG.scale.y); hiBeam.visible = beam > 0.01; hiBeam.material.opacity = 0.5 * clamp(beam); } };
  resets.push(() => hiWin.set(0));

  // ---- the dark core + a skylight with a light fall over the dining
  const darkM = new THREE.MeshBasicMaterial({ color: '#030B18', transparent: true, opacity: 0, depthWrite: false });
  const dark = slab(11.3, 14.3, 18.7, 21.7, 0.5, 5.0, darkM); dark.renderOrder = 3;
  const coreDark = { set(a) { darkM.opacity = 0.86 * clamp(a); dark.visible = darkM.opacity > 0.01; } };
  resets.push(() => coreDark.set(0));
  const skyM = std('#DDF0FF', { roughness: 0.15, emissive: new THREE.Color('#FFE7A8'), emissiveIntensity: 0.6, transparent: true, opacity: 0.9 });
  const skyG = add(new THREE.Group()); slab(14.5, 15.0, 18.1, 18.6, 6.1, 6.32, skyM, skyG); slab(14.35, 14.85, 18.25, 18.75, 5.9, 6.1, std('#2A3B52'), skyG);
  const fallM = new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide });
  const fall = add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.6, 3.4), fallM)); fall.position.copy(W(16.3, 16.8, 3.0)); fall.renderOrder = 4;
  const skylight = { set(p, light = 0) { p = clamp(p); skyG.visible = p > 0.01; skyG.position.y = (1 - ease(p)) * 3; skyM.opacity = 0.9 * p; fallM.opacity = 0.62 * clamp(light); fall.visible = light > 0.01; fall.scale.y = Math.max(0.001, ease(light)); fall.position.y = 5.8 - 2.8 * fall.scale.y; } };
  resets.push(() => skylight.set(0));

  // ---- G+1 ghost (dashed) + the stair core rising through it + "own entry" arrow + columns that glow
  const GZ = 6.2, GH = 5.2;
  const ghost = (() => { const g = add(new THREE.Group()); const [x0, y0, x1, y1] = F;
    const sm = new THREE.MeshStandardMaterial({ color: '#EEF3FA', transparent: true, opacity: 0.3, roughness: 0.6, depthWrite: false }); const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.45, y1 - y0 + 0.6), sm); s.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ)); g.add(s);
    const wm = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }); const wb = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, GH, y1 - y0), wm); wb.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, GZ + 0.25 + GH / 2)); wb.renderOrder = 3; g.add(wb);
    const lines = []; const z0 = GZ + 0.28, z1 = GZ + 0.25 + GH; const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    lines.push(dashLoop(C, z0, '#EEF3FA', { w: 0.2, h: 0.2 }), dashLoop(C, z1, '#EEF3FA', { w: 0.2, h: 0.2 })); C.forEach(([x, y]) => lines.push(dashLoop([[x, y, z0], [x, y, z1]], z0, '#EEF3FA', { w: 0.2, h: 0.2, closed: false })));
    const o = { set(p, a = 1) { p = clamp(p); const v = p * clamp(a); g.visible = v > 0.01; sm.opacity = 0.3 * v; wm.opacity = 0.12 * v;
        g.position.y = (1 - ease(p)) * 3; lines.forEach((l) => { l.set(1, v, '#EEF3FA'); l.g.position.y = g.position.y; }); } };
    resets.push(() => o.set(0)); return o; })();
  const towerM = new THREE.MeshStandardMaterial({ color: ORANGE, transparent: true, opacity: 0.5, roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35, depthWrite: false });
  const TWH = GZ + GH + 0.9; const tower = slab(11.2, 14.2, 13.4, 19.3, 0.3, TWH, towerM); tower.renderOrder = 3;
  const entryA = ov.arrow([12.3, -3.5, 1.2], [12.3, 13.4, 1.2], TEAL, 0.22);
  const COLS = [[1.5, 8], [11, 8], [19, 8], [28.5, 8], [1.5, 14], [11, 14], [19, 14], [28.5, 14], [1.5, 22], [11, 22], [19, 22], [28.5, 22], [1.5, 28.5], [11, 28.5], [19, 28.5], [28.5, 28.5]];
  const colM = std('#E8DCC8', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const colG = add(new THREE.Group()); COLS.forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.85, 5.5, 0.85), colM); c.position.copy(W(x, y, 2.75)); c.castShadow = true; colG.add(c); });
  const future = { set(ghostP = 0, towerP = 0, entry = 0, cols = 0, ghostA = 1) { ghost.set(ghostP, ghostA); tower.visible = towerP > 0.01; tower.scale.y = Math.max(0.001, ease(towerP)); tower.position.y = 0.3 + (TWH - 0.3) * tower.scale.y / 2; towerM.opacity = 0.5 * clamp(towerP);
      entryA.set(clamp(entry)); colG.visible = cols > 0.01; colG.scale.set(1, Math.max(0.001, ease(Math.min(1, cols * 3))), 1); colM.color.copy(lerpC('#E8DCC8', ORANGE, cols)); colM.emissiveIntensity = 0.6 * clamp(cols); } };
  resets.push(() => future.set(0));

  // ---- movable coloured blocks (living / store / bed): set(p, rect, colour, h)
  function mover(color) { const m = glowM(color, 0.7, 0.4); const me = add(new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.06), m)); me.renderOrder = 3;
    const o = { set(p, r, col, h = 4.2) { p = clamp(p); me.visible = p > 0.01; const H = h * backOut(p); me.scale.set(r[2] - r[0], Math.max(0.001, H), r[3] - r[1]); me.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.5 + Math.max(0.001, H) / 2)); m.opacity = 0.75 * Math.min(1, p * 2);
        if (col) { m.color.set(col); m.emissive.set(col); } } };
    resets.push(() => o.set(0, [0, 0, 1, 1])); return o; }
  const blocks = { living: mover(RED), store: mover(RED), bed: mover(TEAL), bath: mover(RED) };

  // ---- marker plate in front of the living room's main window (outer face, proud of the glass): red = blocked / dim, teal = clear
  const wmM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const wmark = slab(5.8, 7.5, 11.2, 7.57, 1.75, 4.45, wmM); wmark.renderOrder = 4;
  const winMark = { set(a, col = RED) { wmM.opacity = 0.75 * clamp(a); wmark.visible = a > 0.01; wmM.color.set(col); } };
  resets.push(() => winMark.set(0));

  // ---- front: compound wall (with the pedestrian opening at the left and the car opening at the right) + a sliding car gate
  const cwM = std('#E8DCC8', { roughness: 0.85 }), capWM = std('#B89B78');
  const cw = add(new THREE.Group()); [[5.6, 19.8], [27.7, 29.6], [0.4, 1.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 2.6, 0.55), cwM); m.position.copy(W((a + b) / 2, 0.55, 1.3)); m.castShadow = m.receiveShadow = true; cw.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.12, 0.22, 0.7), capWM); c.position.copy(W((a + b) / 2, 0.55, 2.71)); cw.add(c); });
  [1.6, 5.6, 19.8, 27.7].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.85, 3.4, 0.85), capWM); p.position.copy(W(x, 0.55, 1.7)); p.castShadow = true; cw.add(p); });
  const gateM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 }); const gateG = add(new THREE.Group()); const GL = 7.0;
  [[0, 0.25, GL, 0.18], [0, 2.35, GL, 0.18]].forEach(([x, y, w, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), gateM); m.position.set(x, y, 0); m.castShadow = true; gateG.add(m); });
  for (let k = 0; k <= 10; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), gateM); b.position.set(-GL / 2 + 0.05 + k * (GL - 0.1) / 10, 1.3, 0); b.castShadow = true; gateG.add(b); }
  const gateHi = new THREE.Mesh(new THREE.BoxGeometry(GL + 0.3, 2.7, 0.08), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); gateHi.position.set(0, 1.35, -0.25); gateHi.renderOrder = 3; gateG.add(gateHi);
  const gates = { wall(p) { cw.visible = p > 0.01; cw.scale.set(1, Math.max(0.001, ease(p)), 1); },
    slide(p, x = 23.75, glow = 0) { gateG.visible = p > 0.01; gateG.scale.set(1, Math.max(0.001, ease(p)), 1); gateG.position.copy(W(x, 0.15, 0)); gateHi.material.opacity = 0.55 * clamp(glow); gateHi.visible = glow > 0.01; } };
  resets.push(() => { gates.wall(1); gates.slide(1); });

  // ---- parking: car (+ door leaves + clearance strips), scooters, teal entrance path, covered-parking bay
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => add(s));
  const scoot = { set(p) { scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01; s.position.copy(W(29.55, 11 + i * 5.0 - (1 - k) * 14)); }); } };
  const CS = 0.56; const car = makeFurniture({ type: 'car' }); car.scale.setScalar(CS); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leaf.position.set(0, 1.9, -1.7); leaf.castShadow = true; pv.add(leaf); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clrM = glowM(TEAL, 0.55); const clears = [0, 1].map(() => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), clrM)); m.renderOrder = 2; return m; });
  const walkPath = rz([2.1, 1.0, 4.7, 7.5], 0.24, 0.32, TEAL, 0.6);
  const bay = rz(RECTS.kitchen.map((v, k) => v + (k < 2 ? 0.35 : -0.35)), 0.5, 5.4, TEAL, 0.32);
  const CAR = { x: 23.75, y: 4.35, bad: 8.5 };
  const parking = { scoot, car, walkPath, bay, CAR,
    setCar(p, x = CAR.x, y = CAR.y, doorsOpen = 0) { const k = ease(p); car.visible = p > 0.01; car.position.copy(W(x, y - (1 - k) * 12, 0)); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen)));
      const hw = 2.95 * CS; clrM.opacity = 0.55 * clamp(doorsOpen); clears.forEach((m, i) => { const sg = i ? 1 : -1; const x0 = x + sg * hw, x1 = x + sg * (hw + 2.6 * CS); m.visible = doorsOpen > 0.01 && k > 0.01;
        m.scale.set(Math.abs(x1 - x0), 1, 4.1 * CS); m.position.copy(W((x0 + x1) / 2, y - 2.35 * CS, 0.27)); }); } };
  resets.push(() => { scoot.set(0); parking.setCar(0); });

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [15, 32.4, -1.22], FRONT = [15, -1.9, -1.22];
  const boards = {
    title: board(12, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '30×30', w / 2, h * 0.42, 210, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    authority: board(9.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'SETBACKS', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'set by your', 60, 190, 84, INKB); txt(x, 'local authority', 60, 290, 84, INKB); }, { pos: BACK, leg: 3.4 }),
    engineer: board(10, 3.8, (x, w, h) => { paper(x, w, h); txt(x, 'BEFORE ANY ROOM', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'the buildable area', 60, 195, 80, INKB); txt(x, '+ the open sides', 60, 300, 74, INKB); }, { pos: BACK, leg: 3.4 }),
    fit: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'DOES A 2BHK FIT?', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'check it with', 60, 195, 84, INKB); txt(x, 'your engineer', 60, 295, 84, INKB); }, { pos: BACK, leg: 3.4 }),
    future: board(10.5, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'A FLOOR LATER?', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'design for the', 60, 195, 84, INKB); txt(x, 'future floor now', 60, 295, 84, INKB); }, { pos: BACK, leg: 3.4 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: FRONT, leg: 3.4 }),
    early: board(10, 3.6, (x, w, h) => { paper(x, w, h); txt(x, 'COVERED PARKING', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'decide early', 60, 195, 90, INKB); txt(x, 'before the rooms are fixed', 60, 295, 62, INKB); }, { pos: BACK, leg: 3.4 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11.5, 6.0, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 30×30', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['buildable area + open sides', 'think in quarters', 'core: stair + bathrooms', 'corners for living', 'the car in one corner'], 175, 100, 64); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 17, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 15, fy: 15, fz: 2 },
    hero: { s: 17, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 580, fx: 15, fy: 15, fz: 3 },
    top: { s: 19, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 15, fy: 16, fz: 0 },
    front: { s: 27, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 15, fy: 6, fz: 1.5 },
    core: { s: 30, yaw: -0.55, pitch: 0.82, tx: 1150, ty: 640, fx: 15, fy: 18, fz: 3 },
    kitchen: { s: 27, yaw: -1.0, pitch: 0.85, tx: 1150, ty: 620, fx: 23, fy: 14, fz: 2.5 },
    left: { s: 26, yaw: 0.75, pitch: 0.85, tx: 1150, ty: 620, fx: 5, fy: 18, fz: 3 },
    back: { s: 24, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 15, fy: 24, fz: 2 },
    ghost: { s: 15, yaw: -0.6, pitch: 1.05, tx: 1100, ty: 660, fx: 15, fy: 17, fz: 6 },
    gate: { s: 27, yaw: -0.3, pitch: 0.95, tx: 1150, ty: 600, fx: 15, fy: 5, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 15, y = 15 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P56 = { boardCam, root, W, house, ov, plan: PLAN56, RECTS, SR, dims, strips, buildable, buildLine, neighbours, road2, bands, corridor, quarters, core, walks, sources, breeze, hiWin,
    coreDark, skylight, future, blocks, winMark, gates, parking, boards, cams, dashLoop, rz, GZ, lerpR,
    reset() { resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P56.reset();
  return P56;
}
