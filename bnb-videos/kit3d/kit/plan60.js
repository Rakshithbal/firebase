// Y60 kit · 24x40 house plan (generic example) on the BNB tile: a practical family 2BHK that works on a busy weekday. Living across the front
// with an inside stair along the right wall (near the entrance), dining + kitchen down the left side, the kitchen opening onto a utility yard behind
// it (wash area + drying line), a central passage that reaches a common bath (guests never cross a bedroom), two bedrooms on the right with
// windows on outside walls (bed 1 on two walls) and an attached bath at the back; every prop the script names is built as a 3D object.
// Copies helpers from kit/plan51.js (read-only, nothing shared is edited) and uses kit/house.js + kit/furniture.js read-only.
// Props: dimension bars (24 / 40), setback strips + buildable glow + dashed line, two plain grey neighbour blocks, services (sump lid, overhead tank
// on a stand, meter box, drain chamber) + a front wall with a big car gate and a small pedestrian gate, ONE pose-driven stair block (inside near
// the entrance · outside along the right side with a rain cover · middle as a divider · wrong poses for the mistakes) with a floor-area shade and
// an under-stair store glow, room floor glows, per-window glows, chajjas (sunshades) that slide out + rain on them, bath ventilator fans, kitchen
// smoke arrows, breeze arrows, a light shaft, wardrobe / loft glows, a guest path + a through-the-bedroom path, a wash tub, car (+ doors,
// clearance strips) + two scooters (exit path, trapped pose), walking path, a plinth lift + a ramp from the road, a power point, 3D boards.
// No sizes, setbacks or numbers are drawn, apart from the plot size of the title (24×40).
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road), z height above the plot top. W = (x − 12, z, 20 − y).
// Flicker rule: no coplanar faces; decals ≥ 0.04 ft proud with polygonOffset; translucent overlays never share a plane with floors.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', CREAM = '#F6EFE4', INKB = '#14233A', WARM = '#FFD98A', SMOKE = '#E8A46A';
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const H2 = Math.PI / 2;

// ---- generic 24x40 example (feet). Buildable area = foot; the margins around it stand for the setbacks (illustrative, never labelled).
// rooms: 0 Living · 1 Dining · 2 Kitchen · 3 Passage · 4 Common bath · 5 Bed 2 · 6 Bed 1 · 7 Bath 1 (attached to bed 1)
export const PLAN60 = {
  name: '24x40 practical 2BHK (Y60 generic example)', plot: [24, 40], foot: [1.6, 11, 20.4, 35.6], wallH: 5.2,
  rooms: [
    { n: 'Living', r: [1.6, 11, 20.4, 19], floor: 'wood', color: '#CFA77C' },
    { n: 'Dining', r: [1.6, 19, 10.2, 26], floor: 'wood', color: '#D2B48F' },
    { n: 'Kitchen', r: [1.6, 26, 10.2, 35.6], floor: 'tile', color: '#E7E1D6' },
    { n: 'Passage', r: [10.2, 19, 13.4, 31.6], floor: 'wood', color: '#D8BE98' },
    { n: 'Common bath', r: [13.4, 19, 20.4, 22.4], floor: 'tile', color: '#D2DFE0' },
    { n: 'Bed 2', r: [13.4, 22.4, 20.4, 29], floor: 'wood', color: '#D9BC96' },
    { n: 'Bed 1', r: [13.4, 29, 20.4, 35.6], floor: 'wood', color: '#D6B892' },
    { n: 'Bath 1', r: [10.2, 31.6, 13.4, 35.6], floor: 'tile', color: '#CFDCDD' }],
  walls: [[1.6, 11, 1.6, 35.6, -1], [20.4, 11, 20.4, 35.6, -1], [1.6, 35.6, 3.0, 35.6, -1], [5.4, 35.6, 20.4, 35.6, -1],
    [1.6, 11, 5.6, 11, -1], [8.0, 11, 20.4, 11, -1],
    [1.6, 26, 5.0, 26, 2], [10.2, 26, 10.2, 31.6, 2],
    [10.2, 31.6, 10.2, 35.6, 7], [10.2, 31.6, 13.4, 31.6, 7], [13.4, 31.6, 13.4, 32.0, 7], [13.4, 34.2, 13.4, 35.6, 7],
    [13.4, 19, 20.4, 19, 4], [13.4, 19, 13.4, 19.5, 4], [13.4, 21.7, 13.4, 22.4, 4],
    [13.4, 22.4, 20.4, 22.4, 5], [13.4, 22.4, 13.4, 23.4, 5], [13.4, 25.8, 13.4, 29, 5],
    [13.4, 29, 20.4, 29, 6]],
  doors: [[5.6, 11, 2.4, 0], [3.0, 35.6, 2.4, 0], [13.4, 32.0, 2.2, H2], [13.4, 19.5, 2.2, H2], [13.4, 23.4, 2.4, H2], [13.4, 29.3, 2.1, H2]],
  windows: [[9.4, 11, 13.0, 11], [1.6, 12.6, 1.6, 17.4], [1.6, 20.2, 1.6, 24.6], [1.6, 28.0, 1.6, 31.6], [6.0, 35.6, 9.4, 35.6],
    [20.4, 23.6, 20.4, 27.8], [20.4, 30.4, 20.4, 34.4], [14.6, 35.6, 19.2, 35.6]],
  winOut: [[0, -1], [-1, 0], [-1, 0], [-1, 0], [0, 1], [1, 0], [1, 0], [0, 1]],
  furniture: [
    { room: 0, type: 'rug', x: 7.2, y: 15.0, w: 5.6, d: 3.6 }, { room: 0, type: 'sofa', x: 7.2, y: 17.6, w: 5.6, d: 2.2 }, { room: 0, type: 'coffeeTable', x: 7.2, y: 14.9 },
    { room: 0, type: 'tvUnit', x: 11.4, y: 11.9, w: 3.6, d: 0.9 },
    { room: 1, type: 'dining', x: 6.0, y: 22.6, w: 3.4, d: 2.4 },
    { room: 2, type: 'counter', x: 2.7, y: 30.8, w: 5.6, d: 1.6, rot: 90 },
    { room: 5, type: 'bed', x: 17.2, y: 26.4, w: 4.4, d: 4.8 }, { room: 5, type: 'wardrobe', x: 17.4, y: 23.15, w: 4, d: 1.1 },
    { room: 6, type: 'bed', x: 17.2, y: 32.8, w: 4.4, d: 4.8 }, { room: 6, type: 'wardrobe', x: 17.4, y: 29.75, w: 4, d: 1.1 },
    { room: 4, type: 'wc', x: 19.4, y: 21.0, rot: -90 }, { room: 7, type: 'wc', x: 12.5, y: 34.2, rot: -90 }],
  trees: [[21.8, 37.8, 0.7, 1.4]], hedge: [] };

function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }

export function buildPlan60(opts = {}) {
  const house = buildHouse(PLAN60); const ov = overlays(house); const W = house.W, root = house.root; const add = (o) => (root.add(o), o);
  const resets = [], faces = [];
  house.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3C'); S.doorMaterial.map = null; if (S.doorMaterial.emissive) S.doorMaterial.emissiveIntensity = 0; S.doorMaterial.needsUpdate = true; });
  house.plot.children.forEach((m) => { if (Array.isArray(m.material)) { const sand = new THREE.MeshStandardMaterial({ color: '#E2C497', roughness: 0.92 }), side = new THREE.MeshStandardMaterial({ color: '#C9A577', roughness: 0.95 });
    m.material = [side, side, sand, side, side, side]; } });
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7 }, o));
  const glowM = (color, op = 0.55, ei = 0.35) => new THREE.MeshStandardMaterial(decal({ color, transparent: true, opacity: op, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: ei, depthWrite: false }));
  function slab(x0, y0, x1, y1, z0, z1, m, parent = root) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); parent.add(me); return me; }
  const arrowCol = (a, col) => { a.g.children.forEach((c) => { c.material.color.set(col); c.material.emissive.set(col); }); };
  const lerpC = (a, b, u) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(u));
  const rise = (g, p) => { p = clamp(p); g.visible = p > 0.01; g.scale.set(1, Math.max(0.001, backOut(p)), 1); };
  const pop = (g, p) => { p = clamp(p); g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(p))); };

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
  const dims = { front: dimBar([0, -1.6, -0.9], [24, -1.6, -0.9]), side: dimBar([-1.6, 0, -0.9], [-1.6, 40, -0.9]) };

  // ---- setbacks + buildable area
  const F = PLAN60.foot;
  const strips = { front: zone([0.45, 0.45, 23.55, F[1]], 0.22, 0.3, ORANGE, 0.5), back: zone([0.45, F[3], 23.55, 39.55], 0.225, 0.305, ORANGE, 0.5) };
  const buildable = zone(F, 0.24, 0.32, '#FFF1DC', 0.5);
  const buildLine = dashLoop(rectPts(F), 0.42, ORANGE, { w: 0.26, h: 0.14 });

  // ---- two plain grey neighbour blocks on the tile margins (no detail); set(h, press)
  const nbM = std('#7A8698', { roughness: 0.85 });
  const nbs = [-1.75, 25.75].map((x) => { const b = add(new THREE.Mesh(new RoundedBoxGeometry(2.5, 1, 37, 2, 0.1), nbM)); b.castShadow = b.receiveShadow = true; b.userData.x = x; return b; });
  const neighbours = { set(h, press = 1) { nbs.forEach((b, i) => { const k = clamp(h); b.visible = k > 0.01; const H = Math.max(0.001, 13 * ease(k));
      b.scale.y = H; b.position.copy(W(b.userData.x + (i ? 1 : -1) * 4 * (1 - ease(press)), 20, -1.22 + H / 2)); }); } };
  resets.push(() => neighbours.set(0));

  // ---- paving
  function paverTex(base, line, n = 8) { const T = canvasTex(512, 512); T.x.fillStyle = base; T.x.fillRect(0, 0, 512, 512); T.x.strokeStyle = line; T.x.lineWidth = 6;
    for (let k = 0; k <= n; k++) { const v = k * 512 / n; T.x.beginPath(); T.x.moveTo(v, 0); T.x.lineTo(v, 512); T.x.stroke(); T.x.beginPath(); T.x.moveTo(0, v); T.x.lineTo(512, v); T.x.stroke(); }
    T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; return T.t; }
  const pave = (r, base, line, rep) => { const tx = paverTex(base, line); tx.repeat.set(rep[0], rep[1]); const top = std('#FFFFFF', { map: tx, roughness: 0.85 }), side = std(base, { roughness: 0.9 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(r[2] - r[0], 0.12, r[3] - r[1]), [side, side, top, side, side, side]); m.position.copy(W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.08)); m.receiveShadow = true; return m; };
  const courtG = add(new THREE.Group()); courtG.add(pave([0.55, 0.95, 23.45, 10.55], '#D9CFBF', '#B9AC98', [3, 1.2]));
  const court = { set(p) { rise(courtG, p); } }; resets.push(() => court.set(1));

  // ---- utility yard behind the kitchen: paving, a wash area (stone slab on a block + tap), a drying line with cloths
  const yardG = add(new THREE.Group()); yardG.add(pave([0.9, 35.95, 10.6, 39.45], '#CBD2B4', '#A9B08E', [1.3, 0.45]));
  const washM = std('#B9B2A6', { roughness: 0.6 }), tapM = std('#C9D2DA', { roughness: 0.3, metalness: 0.5 });
  { const b = new THREE.Mesh(new RoundedBoxGeometry(2.4, 1.9, 1.6, 2, 0.08), washM); b.position.copy(W(8.9, 38.3, 0.14 + 0.95)); b.castShadow = true; yardG.add(b);
    const s = new THREE.Mesh(new RoundedBoxGeometry(2.8, 0.22, 2.0, 2, 0.06), std('#8E8A84', { roughness: 0.5 })); s.position.copy(W(8.9, 38.3, 2.15)); s.castShadow = true; yardG.add(s);
    const tp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 8), tapM); tp.position.copy(W(8.9, 39.2, 2.9)); yardG.add(tp);
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.6), tapM); sp.position.copy(W(8.9, 38.95, 3.55)); yardG.add(sp); }
  const postM = std('#2A3B52', { roughness: 0.5 });
  [[1.6, 38.6], [7.0, 38.6]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.6, 0.2), postM); p.position.copy(W(x, y, 2.4)); p.castShadow = true; yardG.add(p); });
  { const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 5.4, 6), std('#EEF3FA')); ln.rotation.z = H2; ln.position.copy(W(4.3, 38.6, 4.6)); yardG.add(ln);
    ['#F1ECE3', '#8FB9D6', '#E6C9A8'].forEach((c, i) => { const hh = 1.5 - (i % 2) * 0.4; const cl = new THREE.Mesh(new THREE.BoxGeometry(1.2, hh, 0.06), std(c, { roughness: 0.9 })); cl.position.copy(W(2.6 + i * 1.6, 38.6, 4.55 - hh / 2)); cl.castShadow = true; yardG.add(cl); }); }
  const yardGlow = zone([1.0, 36.05, 10.5, 39.35], 0.24, 0.34, TEAL, 0.5);
  const yard = { set(p, glow = 0) { rise(yardG, p); yardGlow.set(clamp(glow), clamp(glow)); } };
  resets.push(() => yard.set(1));

  // ---- services: sump lid (slides), overhead tank on a stand over the common bath, meter box on the front wall, drain chamber in the side strip
  const SUMP = [16.6, 5.4], SUMP_OK = [21.9, 3.0];
  const sumpG = add(new THREE.Group()); const sumpM = std('#8E9AA8', { roughness: 0.55, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { const l = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.2, 2.4, 2, 0.06), sumpM); l.position.y = 0.26; l.castShadow = true; sumpG.add(l);
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 6, 16), std('#3B4656')); h.rotation.x = H2; h.position.y = 0.4; sumpG.add(h);
    const rim = new THREE.Mesh(new RoundedBoxGeometry(2.9, 0.12, 2.9, 2, 0.04), std('#B7AFA2', { roughness: 0.8 })); rim.position.y = 0.19; sumpG.add(rim); }
  const sump = { g: sumpG, set(p, moved = 0, red = 0) { pop(sumpG, p); const u = ease(moved); sumpG.position.copy(W(lerp(SUMP[0], SUMP_OK[0], u), lerp(SUMP[1], SUMP_OK[1], u), 0));
      const c = red > 0.01 ? lerpC('#8E9AA8', RED, red) : lerpC('#8E9AA8', TEAL, clamp(moved) * 0.6); sumpM.color.copy(c); sumpM.emissive.copy(red > 0.01 ? new THREE.Color(RED) : new THREE.Color(TEAL)); sumpM.emissiveIntensity = 0.5 * Math.max(red, clamp(moved) * 0.5); },
    pos(moved = 0) { const u = ease(moved); return [lerp(SUMP[0], SUMP_OK[0], u), lerp(SUMP[1], SUMP_OK[1], u)]; } };
  resets.push(() => sump.set(0));
  const tankG = add(new THREE.Group());
  { const st = new THREE.Mesh(new RoundedBoxGeometry(5.6, 0.26, 2.8, 2, 0.06), std('#C9BFB0', { roughness: 0.8 })); st.position.copy(W(16.9, 20.7, 5.52)); st.castShadow = true; tankG.add(st);
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.3, 24), std('#EEF3FA', { roughness: 0.5 })); tk.position.copy(W(16.9, 20.7, 5.65 + 1.15)); tk.castShadow = true; tankG.add(tk);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 18), std('#2A3B52')); lid.position.copy(W(16.9, 20.7, 5.65 + 2.4)); tankG.add(lid);
    [0.4, 1.0, 1.6].forEach((z) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.17, 0.04, 6, 30), std('#C9D2DA')); r.rotation.x = H2; r.position.copy(W(16.9, 20.7, 5.65 + z)); tankG.add(r); }); }
  const tank = { set(p) { p = clamp(p); tankG.visible = p > 0.01; tankG.position.y = (1 - backOut(p)) * 6; } };
  resets.push(() => tank.set(0));
  const meterG = add(new THREE.Group()); meterG.position.copy(W(9.6, 2.3, 0));
  { const post = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.6, 0.7), std('#B89B78')); post.position.y = 1.3; post.castShadow = true; meterG.add(post);
    const bx = new THREE.Mesh(new RoundedBoxGeometry(1.7, 2.0, 0.8, 2, 0.08), std('#C9D2DA', { roughness: 0.45 })); bx.position.y = 3.6; bx.castShadow = true; meterG.add(bx);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.36, 20), new THREE.MeshBasicMaterial(decal({ color: '#1B2A40' }))); dial.position.set(0, 3.75, 0.45); meterG.add(dial);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.1), std('#2A3B52')); roof.position.y = 4.67; meterG.add(roof); }
  const meter = { set(p) { pop(meterG, p); } }; resets.push(() => meter.set(1));
  const drainG = add(new THREE.Group()); drainG.position.copy(W(22.1, 24.6, 0));
  { const l = new THREE.Mesh(new RoundedBoxGeometry(1.9, 0.18, 1.9, 2, 0.05), std('#7E8794', { roughness: 0.6 })); l.position.y = 0.2; l.castShadow = true; drainG.add(l);
    [-0.45, 0, 0.45].forEach((d) => { const g = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.12), std('#3B4656')); g.position.set(0, 0.32, d); drainG.add(g); }); }
  const drain = { set(p) { pop(drainG, p); } }; resets.push(() => drain.set(1));

  // ---- front boundary: low wall + grille, a big car gate (two leaves) and a small pedestrian gate. set(p, smallOpen, bigOpen)
  const BY = 0.55, SG = [5.0, 8.0], BG = [11.0, 23.2];
  const lowM = std('#E8DCC8', { roughness: 0.85 }), capM = std('#B89B78'), grM = std('#2A3B52', { roughness: 0.45, metalness: 0.3 });
  const fwG = add(new THREE.Group());
  [[0.4, SG[0]], [SG[1], BG[0]], [BG[1], 23.6]].forEach(([a, b]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 1.6, 0.55), lowM); m.position.copy(W((a + b) / 2, BY, 0.8)); m.castShadow = m.receiveShadow = true; fwG.add(m);
    const c = new THREE.Mesh(new THREE.BoxGeometry(b - a + 0.1, 0.18, 0.7), capM); c.position.copy(W((a + b) / 2, BY, 1.69)); fwG.add(c);
    for (let x = a + 0.35; x < b - 0.2; x += 0.6) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.6, 0.09), grM); bar.position.copy(W(x, BY, 3.08)); fwG.add(bar); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.14, 0.14), grM); top.position.copy(W((a + b) / 2, BY, 4.4)); fwG.add(top); });
  [0.6, SG[0], SG[1], BG[0], BG[1]].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.8, 0.8), capM); p.position.copy(W(x, BY, 2.4)); p.castShadow = true; fwG.add(p); });
  function leaf(hx, len, dir) { const pv = new THREE.Group(); pv.position.copy(W(hx + dir * 0.42, BY + 0.05, 0)); fwG.add(pv); const L = len - 0.84;
    [[0.45, 0.16], [4.0, 0.16], [1.6, 0.12]].forEach(([z, h]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(L, h, 0.14), grM); m.position.set(dir * L / 2, z, 0); pv.add(m); });
    for (let x = 0.3; x < L - 0.1; x += 0.5) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.6, 0.08), grM); b.position.set(dir * x, 2.25, 0); pv.add(b); }
    return { pv, set(o) { pv.rotation.y = dir * H2 * 0.85 * ease(o); } }; }
  const leaves = { small: leaf(SG[0], SG[1] - SG[0], 1), bigL: leaf(BG[0], (BG[1] - BG[0]) / 2, 1), bigR: leaf(BG[1], (BG[1] - BG[0]) / 2, -1) };
  const smallGlowM = glowM(TEAL, 0.5, 0.5); const smallGlow = slab(SG[0] + 0.5, BY - 0.35, SG[1] - 0.5, BY + 0.35, 0.02, 4.6, smallGlowM); smallGlow.renderOrder = 3;
  const frontWall = { set(p, small = 0, big = 0, glow = 0) { rise(fwG, p); leaves.small.set(small); leaves.bigL.set(big); leaves.bigR.set(big); smallGlow.visible = glow > 0.01 && p > 0.5; smallGlowM.opacity = 0.35 * clamp(glow); } };
  resets.push(() => frontWall.set(1));

  // ---- the stair: ONE stepped block driven by poses (x, y = plan centre; r = rotation; 0 = rising towards the back). Child: floor-area shade,
  //      under-stair store glow, rain cover (for the outside pose). set(p, pose, glowCol, glowAmt)
  const POSES = { inside: { x: 18.7, y: 14.9, r: 0 }, outside: { x: 22.0, y: 17.0, r: 0 }, middleBad: { x: 5.9, y: 26.0, r: -H2 }, middle: { x: 11.8, y: 23.0, r: 0 },
    window: { x: 11.2, y: 12.9, r: -H2 }, bedroom: { x: 16.9, y: 32.3, r: -H2 } };
  const stG = add(new THREE.Group()); const stM = std('#CFC6BA', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const SW = 2.7, RUN = 6.8, NS = 8;
  for (let k = 0; k < NS; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.55 * (k + 1), RUN / NS), stM); st.position.set(0, 0.12 + 0.275 * (k + 1), RUN / 2 - (k + 0.5) * RUN / NS); st.castShadow = st.receiveShadow = true; stG.add(st); }
  const stRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, RUN * 1.08), std('#2A3B52', { roughness: 0.4 })); stRail.position.set(-SW / 2 + 0.1, 0.12 + 2.6 + 2.2, 0); stRail.rotation.x = Math.atan2(4.4, RUN); stG.add(stRail);
  for (let k = 0; k < NS; k += 2) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.6, 0.1), std('#2A3B52', { roughness: 0.4 })); p.position.set(-SW / 2 + 0.1, 0.12 + 0.55 * (k + 1) + 1.3, RUN / 2 - (k + 0.5) * RUN / NS); stG.add(p); }
  const shadeM = glowM(ORANGE, 0.5, 0.45); const shade = new THREE.Mesh(new THREE.BoxGeometry(SW + 0.6, 0.1, RUN + 0.6), shadeM); shade.position.y = 0.19; shade.renderOrder = 2; stG.add(shade);
  const storeM = glowM(TEAL, 0.55, 0.5); const store = new THREE.Mesh(new THREE.BoxGeometry(SW + 0.16, 2.7, 2.5), storeM); store.position.set(0, 0.12 + 1.36, -RUN / 2 + 1.25); store.renderOrder = 3; stG.add(store);
  const coverG = new THREE.Group(); stG.add(coverG); const cvM = std('#2A3B52', { roughness: 0.45, metalness: 0.25 });
  { const c = new THREE.Mesh(new RoundedBoxGeometry(SW + 0.8, 0.18, RUN + 0.8, 2, 0.05), std('#CFE3F2', { roughness: 0.2, transparent: true, opacity: 0.7 })); c.position.y = 7.2; coverG.add(c);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.1, 0.16), cvM); p.position.set(a * (SW / 2 + 0.3), 3.6, b * (RUN / 2 + 0.3)); p.castShadow = true; coverG.add(p); }); }
  const stair = { g: stG, set(p, pose = 'inside', col = ORANGE, glow = 0, o = {}) { pop(stG, p); const A = typeof pose === 'string' ? POSES[pose] : pose; stG.position.copy(W(A.x, A.y, 0)); stG.rotation.y = A.r;
      stM.emissive.set(col); stM.emissiveIntensity = 0.55 * clamp(glow); if (glow > 0.01) stM.color.copy(lerpC('#CFC6BA', col, 0.35 * clamp(glow))); else stM.color.set('#CFC6BA');
      const sh = clamp(o.shade || 0); shade.visible = sh > 0.01; shadeM.opacity = 0.5 * sh; if (o.shadeCol) { shadeM.color.set(o.shadeCol); shadeM.emissive.set(o.shadeCol); } else { shadeM.color.set(ORANGE); shadeM.emissive.set(ORANGE); }
      const s2 = clamp(o.store || 0); store.visible = s2 > 0.01; storeM.opacity = 0.55 * s2; const c = clamp(o.cover || 0); coverG.visible = c > 0.01; coverG.position.y = 5 * (1 - ease(c)); },
    pose: (a, b, u) => { const A = typeof a === 'string' ? POSES[a] : a, B = typeof b === 'string' ? POSES[b] : b, e = ease(u); return { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), r: lerp(A.r, B.r, e) }; }, POSES };
  resets.push(() => stair.set(1, 'inside'));

  // ---- room floor glows (light check), per-window glows, chajjas, rain on the right chajjas
  const roomGlow = PLAN60.rooms.map((r) => { const [x0, y0, x1, y1] = r.r; return zone([x0 + 0.35, y0 + 0.35, x1 - 0.35, y1 - 0.35], 0.14, 0.36, TEAL, 0.42); });
  const rooms = { set(i, p, col) { roomGlow[i].set(p, p, col || TEAL); } };
  const TH = 0.55;
  const winG = PLAN60.windows.map(([x0, y0, x1, y1]) => { const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.MeshBasicMaterial({ color: '#FFD54A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const me = new THREE.Mesh(new THREE.BoxGeometry(len - 0.3, 2.3, TH + 0.3), m); me.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, 3.1)); me.rotation.y = Math.atan2(y1 - y0, x1 - x0); me.renderOrder = 4; add(me); return { me, m }; });
  const wins = { set(i, a, col) { const w = winG[i]; w.me.visible = a > 0.01; w.m.opacity = 0.92 * clamp(a); w.m.color.set(col || '#FFD54A'); }, all(a, col) { winG.forEach((_, i) => wins.set(i, a, col)); } };
  resets.push(() => wins.all(0));
  const chM = std('#9C948A', { roughness: 0.6 });
  const chaj = PLAN60.windows.map(([x0, y0, x1, y1], i) => { const [ox, oy] = PLAN60.winOut[i]; const len = Math.hypot(x1 - x0, y1 - y0) + 1.0; const D = 1.4; const pv = add(new THREE.Group());
    const mx = (x0 + x1) / 2 + ox * (TH / 2 + 0.02), my = (y0 + y1) / 2 + oy * (TH / 2 + 0.02); pv.position.copy(W(mx, my, 4.62)); pv.rotation.y = Math.atan2(oy, ox); // local +x points outwards
    const s = new THREE.Mesh(new RoundedBoxGeometry(D, 0.26, len, 2, 0.06), chM); s.position.set(D / 2, 0.13, 0); s.castShadow = true; pv.add(s); return pv; });
  const chajjas = { set(p) { chaj.forEach((pv, i) => { const k = clamp(p * 1.6 - i * 0.08); pv.visible = k > 0.01; pv.scale.set(Math.max(0.001, ease(k)), 1, 1); }); } };
  resets.push(() => chajjas.set(0));
  const dropM = new THREE.MeshBasicMaterial({ color: '#D6EAFF', transparent: true, opacity: 0.85, toneMapped: false }); const drops = [];
  for (let k = 0; k < 20; k++) { const d = add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), dropM)); const wi = k % 2 ? 5 : 6; const [x0, y0, x1, y1] = PLAN60.windows[wi];
    d.userData = { x: 20.4 + 0.5 + ((k * 0.37) % 1) * 0.9, y: y0 + 0.2 + ((k * 0.61) % 1) * (y1 - y0 - 0.4), ph: (k * 0.29) % 1 }; drops.push(d); }
  const splashM = new THREE.MeshBasicMaterial({ color: '#E6F2FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const splashes = drops.slice(0, 10).map((d) => { const s = add(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 16), splashM)); s.rotation.x = H2; s.userData = d.userData; return s; });
  const rain = { set(r, t = 0) { r = clamp(r); drops.forEach((d) => { const u = (t * 1.5 + d.userData.ph) % 1; d.visible = r > 0.01; d.position.copy(W(d.userData.x, d.userData.y, 14 - u * (14 - 5.4))); }); dropM.opacity = 0.85 * r;
      splashes.forEach((s) => { const u = (t * 1.5 + s.userData.ph) % 1; s.visible = r > 0.01 && u > 0.82; s.position.copy(W(s.userData.x, s.userData.y, 4.9)); s.scale.setScalar(0.4 + 3 * (u - 0.82)); }); splashM.opacity = 0.7 * r; } };
  resets.push(() => rain.set(0));

  // ---- bath ventilator fans (common bath: right outer wall; bath 1: back outer wall)
  const fanM = std('#DDE3EA', { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const fanGs = [[20.4 + TH / 2 + 0.12, 20.8, H2], [11.8, 35.6 + TH / 2 + 0.12, Math.PI]].map(([x, y, ry]) => { const g = add(new THREE.Group()); g.position.copy(W(x, y, 4.2)); g.rotation.y = ry;
    const frame = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 0.12, 2, 0.04), std('#2A3B52', { roughness: 0.5 })); g.add(frame);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.08, 8, 24), fanM); ring.position.z = 0.12; g.add(ring); const hub = new THREE.Group(); hub.position.z = 0.14; g.add(hub); g.userData.hub = hub;
    for (let k = 0; k < 4; k++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.9, 0.04), fanM); bl.rotation.z = k * H2 / 1; hub.add(bl); } return g; });
  const fans = { set(p, spin = 0, t = 0) { fanGs.forEach((g) => { pop(g, p); g.userData.hub.rotation.z = t * 9 * clamp(spin); }); fanM.emissiveIntensity = 0.6 * clamp(spin); } };
  resets.push(() => fans.set(1, 0));

  // ---- arrows: kitchen smoke (out the window + out the yard door), breeze through bed 1 (in the right window, out the back window)
  const smokeA = [ov.arrow([5.0, 30.0, 3.0], [-3.2, 29.6, 6.2], SMOKE, 0.18), ov.arrow([4.2, 33.6, 3.0], [4.2, 39.8, 6.0], SMOKE, 0.18), ov.arrow([6.6, 31.6, 3.4], [-3.0, 31.8, 7.2], SMOKE, 0.14)];
  const smoke = { set(p) { smokeA.forEach((a, i) => a.set(clamp(p * 1.4 - i * 0.2))); } };
  const breezeA = [ov.arrow([25.6, 32.4, 3.2], [18.0, 32.4, 3.2], TEAL, 0.2), ov.arrow([16.9, 33.0, 3.2], [16.9, 40.2, 3.2], TEAL, 0.2)];
  const breeze = { set(p) { breezeA.forEach((a, i) => a.set(clamp(p * 1.6 - i * 0.5))); } };
  resets.push(() => { smoke.set(0); breeze.set(0); });
  // light shaft over the passage (a small open shaft / skylight idea)
  const shaftM = new THREE.MeshBasicMaterial({ color: WARM, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const shaft = add(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 14, 24, 1, true), shaftM)); shaft.position.copy(W(11.8, 25.5, 7.2)); shaft.renderOrder = 4;
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = add(new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), patchM)); patch.rotation.x = -H2; patch.position.copy(W(11.8, 25.5, 0.2));
  const light = { set(p) { p = clamp(p); shaft.visible = patch.visible = p > 0.01; shaftM.opacity = 0.34 * p; patchM.opacity = 0.55 * p; } };
  resets.push(() => light.set(0));

  // ---- storage: wardrobe glows (rooms 5 + 6), a loft slab over the passage (only while lit)
  const wardM = glowM(TEAL, 0.5, 0.5); const wards = PLAN60.furniture.filter((f) => f.type === 'wardrobe').map((f) => { const m = slab(f.x - f.w / 2 - 0.12, f.y - f.d / 2 - 0.12, f.x + f.w / 2 + 0.12, f.y + f.d / 2 + 0.12, 0.02, 4.82, wardM); m.renderOrder = 3; return m; });
  const loftM = std('#BBA78F', { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.4 }); const loft = slab(10.5, 19.3, 13.1, 24.2, 4.0, 4.4, loftM);
  const storage = { set(w, l) { w = clamp(w); wards.forEach((m) => (m.visible = w > 0.01)); wardM.opacity = 0.5 * w; loft.visible = l > 0.01; loft.scale.set(1, 1, Math.max(0.001, ease(l))); } };
  resets.push(() => storage.set(0, 0));

  // ---- paths: guest path (front door → living → passage → common bath), through-the-bedroom path (to bath 1 via bed 1), kitchen–dining path
  const guest = dashLoop([[6.8, 11.8], [8.8, 15.4], [11.8, 19.4], [11.8, 20.6], [15.0, 20.6]], 0.55, TEAL, { closed: false, w: 0.3, h: 0.14 });
  const through = dashLoop([[6.8, 11.8], [11.8, 19.4], [11.8, 30.3], [15.6, 30.3], [15.6, 33.1], [11.9, 33.1]], 0.55, RED, { closed: false, w: 0.3, h: 0.14 });
  const kd = dashLoop([[6.0, 21.4], [6.0, 30.4]], 0.55, TEAL, { closed: false, w: 0.32, h: 0.14 });
  // a wash tub (bucket + cloths): in the common bath (red) or in the yard (teal)
  const tubG = add(new THREE.Group()); const tubM = std('#4F86C2', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.62, 1.2, 18), tubM); b.position.y = 0.74; b.castShadow = true; tubG.add(b);
    ['#F1ECE3', '#E6C9A8', '#8FB9D6'].forEach((c, i) => { const cl = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.22, 0.8, 2, 0.08), std(c, { roughness: 0.9 })); cl.position.set(0.1 * i, 1.38 + 0.2 * i, 0); cl.rotation.y = i * 0.6; tubG.add(cl); }); }
  const TUB = [[15.6, 20.9], [6.2, 37.4]];
  const tub = { set(p, moved = 0) { pop(tubG, p); tubG.scale.multiplyScalar(1.5); const u = ease(moved); tubG.position.copy(W(lerp(TUB[0][0], TUB[1][0], u), lerp(TUB[0][1], TUB[1][1], u), 0.14 + 7 * Math.sin(Math.PI * u))); const c = lerpC(RED, TEAL, u); tubM.emissive.copy(c); tubM.emissiveIntensity = 0.7; } };
  resets.push(() => tub.set(0));
  // zone glows for callouts (kitchen, dining, common bath, bath 1 as red/teal)
  const zK = zone([2.0, 26.4, 9.8, 35.2], 0.15, 0.35, TEAL, 0.4), zD = zone([2.0, 19.4, 9.8, 25.6], 0.15, 0.35, TEAL, 0.4), zCB = zone([13.8, 19.4, 20.0, 22.0], 0.15, 0.4, TEAL, 0.5), zB1 = zone([10.6, 32.0, 13.0, 35.2], 0.15, 0.4, RED, 0.5);

  // ---- parking: car (+ door leaves + clearance strips), two scooters (left side · exit path · trapped behind the car), walking path, plinth, ramp, power point
  const scooters = [makeFurniture({ type: 'scooter' }), makeFurniture({ type: 'scooter' })]; scooters.forEach((s) => { s.scale.setScalar(0.9); add(s); });
  const BIKE = [[2.1, 6.0, 0], [3.5, 6.0, 0]], TRAP = [[15.9, 10.15, H2], [19.0, 10.15, H2]];
  const exitCurve = new THREE.CatmullRomCurve3([[3.5, 6.0], [7.8, 5.6], [12.0, 3.4], [12.6, 0.2], [12.6, -4.5]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const scoot = { set(p, trap = 0, exit = 0) { const u = ease(trap); scooters.forEach((s, i) => { const k = ease(clamp(p * 1.5 - i * 0.4)); s.visible = k > 0.01;
      let x = lerp(BIKE[i][0], TRAP[i][0], u), y = lerp(BIKE[i][1], TRAP[i][1], u) - (1 - k) * 8, r = lerp(BIKE[i][2], TRAP[i][2], u);
      if (i === 1 && exit > 0.001) { const e = Math.min(0.999, clamp(exit)); const q = exitCurve.getPoint(e), tg = exitCurve.getTangent(e); x = q.x; y = q.y; r = Math.atan2(tg.x, -tg.y) * clamp(exit / 0.15); }
      s.position.copy(W(x, y)); s.rotation.y = r; }); } };
  const CS = 0.7; const car = makeFurniture({ type: 'car' }); car.scale.setScalar(CS); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#D8DEE6'); car.children[1].material.color.set('#5C7088'); add(car);
  const carBody = car.children[0].material;
  const doorLM = std('#E9E4DA', { roughness: 0.4 }); const cdoors = [-1, 1].map((s) => { const pv = new THREE.Group(); const leafM = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 3.4), doorLM); leafM.position.set(0, 1.9, -1.7); leafM.castShadow = true; pv.add(leafM); car.add(pv); pv.position.set(s * 2.95, 0, -0.4); pv.userData.s = s; return pv; });
  const clrM = glowM(TEAL, 0.55); const clears = [0, 1].map(() => { const m = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 1), clrM)); m.renderOrder = 2; return m; });
  const walkPath = zone([5.3, 1.0, 7.9, 10.55], 0.25, 0.33, TEAL, 0.6);
  const CAR = [17.3, 5.25];
  const parking = { scoot, car, walkPath, CAR,
    setCar(p, x = CAR[0], y = CAR[1], doorsOpen = 0, red = 0, lift = 0) { const k = ease(p); car.visible = k > 0.01; car.position.copy(W(x, y - (1 - k) * 14, 3.2 * ease(lift))); car.rotation.y = 0; cdoors.forEach((d) => (d.rotation.y = d.userData.s * 0.95 * ease(doorsOpen)));
      carBody.color.copy(lerpC('#D8DEE6', '#D9574A', red));
      const hw = 2.95 * CS; clrM.opacity = 0.55 * clamp(doorsOpen); clears.forEach((m, i) => { const sg = i ? 1 : -1; const x0 = x + sg * hw, x1 = x + sg * (hw + 2.6 * CS); m.visible = doorsOpen > 0.01 && k > 0.01;
        m.scale.set(Math.abs(x1 - x0), 1, 4.1 * CS); m.position.copy(W((x0 + x1) / 2, y - 2.35 * CS, 0.27)); }); } };
  resets.push(() => { scoot.set(0); parking.setCar(0); walkPath.set(0); });
  // plinth lift (the ground storey rises; a stone plinth fills the gap) + a ramp from the road up to the gate
  const PL = 1.0; const plM = std('#B9AEA0', { roughness: 0.85 }); const plinthMesh = slab(F[0] - 0.42, F[1] - 0.42, F[2] + 0.42, F[3] + 0.42, 0.0, PL - 0.02, plM); plinthMesh.castShadow = plinthMesh.receiveShadow = true;
  const plinth = { set(p) { const e = ease(p); house.ground.group.position.y = PL * e; plinthMesh.visible = e > 0.01; plinthMesh.scale.set(1, Math.max(0.001, e), 1); plinthMesh.position.y = (PL - 0.02) * e / 2; stG.position.y += PL * e; tankG.position.y += PL * e; } };
  resets.push(() => plinth.set(0));
  const rampG = add(new THREE.Group()); { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(3.4, 0); s.lineTo(3.4, 0.02); s.lineTo(0, 1.2); s.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: BG[1] - BG[0] - 0.8, bevelEnabled: false }); const rampM = std('#B9B2A6', { roughness: 0.8, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const m = new THREE.Mesh(g, rampM); m.castShadow = m.receiveShadow = true;
    m.rotation.y = -H2; m.position.copy(W(BG[1] - 0.4, 0.42, -1.22)); rampG.add(m); rampG.userData.m = rampM; rampG.userData.mesh = m; }
  const ramp = { set(p, glow = 0) { p = clamp(p); rampG.visible = p > 0.01; rampG.userData.mesh.scale.x = Math.max(0.001, ease(p)); rampG.userData.m.emissiveIntensity = 0.35 * clamp(glow); } };
  resets.push(() => ramp.set(0));
  const ppG = add(new THREE.Group()); const ppM = std('#F2F4F7', { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  { const b = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.9, 0.22, 2, 0.05), ppM); ppG.add(b); [-0.18, 0.18].forEach((d) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10), std('#1B2A40')); h.rotation.x = H2; h.position.set(d, 0.08, -0.13); ppG.add(h); });
    ppG.position.copy(W(3.0, 11 - TH / 2 - 0.13, 2.2)); }
  const ppGlowM = new THREE.MeshBasicMaterial({ color: '#BFF5EE', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const ppGlow = add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 12), ppGlowM)); ppGlow.position.copy(W(3.0, 10.4, 2.2)); ppGlow.renderOrder = 4;
  const power = { set(p, glow = 0) { pop(ppG, p); ppM.emissiveIntensity = 1.0 * clamp(glow); ppGlow.visible = glow > 0.01; ppGlowM.opacity = 0.6 * clamp(glow) * (0.8 + 0.2 * Math.sin(glow * 20)); } };
  resets.push(() => power.set(1));

  // ---- 3D boards (canvas text drawn once the fonts are ready)
  const BACK = [12, 42.2, -1.22], FRONT = [12, -1.9, -1.22];
  const b3 = (kick, l1, l2, s1 = 84, s2 = 64) => (x, w, h) => { paper(x, w, h); txt(x, kick, 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, l1, 60, 195, s1, INKB); if (l2) txt(x, l2, 60, 298, s2, INKB); };
  const boards = {
    title: board(12, 4.2, (x, w, h) => { paper(x, w, h); txt(x, '24×40', w / 2, h * 0.42, 210, ORANGE, 'Cormorant', 700, 'center'); txt(x, 'BEST LAYOUT IDEAS', w / 2, h * 0.8, 52, INKB, 'Inter', 800, 'center', 10); }, { pos: FRONT, leg: 0.6 }),
    services: board(10.5, 3.8, b3('SERVICES FIRST', 'mark them on the plan', 'engineer + local authority', 84, 60), { pos: BACK, leg: 3.4 }),
    stair: board(10.5, 3.8, b3('DECIDE THE STAIR FIRST', 'which fits? your engineer', 'outside stairs: local rules', 78, 60), { pos: BACK, leg: 3.4 }),
    rule: board(10.5, 3.8, (x, w, h) => { rr(x, 0, 0, w, h, 26, ORANGE); txt(x, 'THE RULE', 60, 90, 44, '#FFE3CF', 'Inter', 800, 'left', 8); txt(x, 'every room, a window', 60, 200, 92, '#FFFFFF'); txt(x, 'to the outside or an open space', 60, 305, 52, '#FFE9DA'); }, { pos: BACK, leg: 3.4 }),
    chajja: board(10, 3.6, b3('SUNSHADE · CHAJJA', 'its depth for your walls:', 'ask your engineer', 76, 66), { pos: BACK, leg: 3.4 }),
    measure: board(9, 3.4, (x, w, h) => { paper(x, w, h); txt(x, 'DOORS OPEN', 60, 90, 44, ORANGE, 'Inter', 800, 'left', 8); txt(x, 'measure your car', 60, 200, 86, INKB);
      x.fillStyle = '#F2C230'; x.fillRect(60, 280, w - 120, 46); x.fillStyle = INKB; for (let k = 0; k <= 30; k++) { const X = 70 + k * (w - 140) / 30; x.fillRect(X, 280, 4, k % 5 ? 16 : 30); } }, { pos: BACK, leg: 3.4 }),
    ramp: board(10, 3.6, b3('PLAN THE RAMP', 'it takes space', 'ask your engineer', 88, 66), { pos: BACK, leg: 3.4 }),
    power: board(10, 3.6, b3('AN ELECTRIC SCOOTER?', 'a safe power point', 'ask your electrician', 84, 66), { pos: BACK, leg: 3.4 }),
    paper: board(12, 4, (x, w, h) => { paper(x, w, h); x.fillStyle = '#E8DFD2'; x.fillRect(w / 2 - 2, 60, 4, h - 100);
      txt(x, 'ON PAPER', w * 0.25, 110, 46, TEAL, 'Inter', 800, 'center', 8); txt(x, 'easy', w * 0.25, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.25, 340, 64, INKB, 'Cormorant', 700, 'center');
      txt(x, 'IN CONCRETE', w * 0.75, 110, 46, RED, 'Inter', 800, 'center', 8); txt(x, 'hard', w * 0.75, 230, 110, INKB, 'Cormorant', 700, 'center'); txt(x, 'to fix', w * 0.75, 340, 64, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    check: board(11, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD 24×40', 60, 85, 44, ORANGE, 'Inter', 800, 'left', 8);
      ticks(x, ['services first', 'stair first', 'a utility yard', 'a common bath', 'a window in every room', 'bike and car apart'], 170, 93, 62); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 17.9, yaw: -0.55, pitch: 0.94, tx: 960, ty: 600, fx: 12, fy: 20, fz: 2 },
    hero: { s: 17.9, yaw: -0.62, pitch: 1.0, tx: 1010, ty: 580, fx: 12, fy: 20, fz: 3 },
    top: { s: 20.5, yaw: -0.3, pitch: 0.55, tx: 1100, ty: 540, fx: 12, fy: 21, fz: 0 },
    front: { s: 26.9, yaw: -0.5, pitch: 0.95, tx: 1120, ty: 600, fx: 12, fy: 9, fz: 1.5 },
    mid: { s: 26.9, yaw: -0.55, pitch: 0.85, tx: 1150, ty: 640, fx: 12, fy: 20, fz: 2.5 },
    back: { s: 24.6, yaw: -0.4, pitch: 0.82, tx: 1150, ty: 640, fx: 12, fy: 30, fz: 2 },
    gate: { s: 26.9, yaw: -0.25, pitch: 0.92, tx: 1150, ty: 600, fx: 12, fy: 5, fz: 1.5 } };

  const boardCam = (b, o = {}) => { const v = b.g.position, x = v.x + 12, y = 20 - v.z; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: x, fy: y, fz: b.cz }, o); };
  const P60 = { boardCam, root, W, house, ov, plan: PLAN60, dims, strips, buildable, buildLine, neighbours, court, yard, sump, tank, meter, drain, frontWall, stair, rooms, wins, chajjas, rain, fans,
    smoke, breeze, light, storage, guest, through, kd, tub, zK, zD, zCB, zB1, parking, plinth, ramp, power, boards, cams, dashLoop, zone, SUMP, SUMP_OK,
    reset() { house.ground.group.position.y = 0; resets.forEach((f) => f()); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  P60.reset();
  return P60;
}
