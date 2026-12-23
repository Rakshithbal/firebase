// Garden + street dressing around the plot tile (toy-like, low-poly). Plan coords via W(x, y, z): 1 unit = 1 ft,
// y = 0 at the road side of our plot, z up, tile tops at z = 0. Plain realistic colours: the scene re-tints with monoSkin
// (greens → plant colour, strong orange kept as accent — used only for small flower clusters).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const backOut = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const M = (color, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6, metalness: 0 }, extra));

export function buildGarden(W, opt = {}) {
  const DX = (opt.pw || 20) - 20, DY = (opt.pd || 30) - 30;   // hero plot size beyond 20 × 30
  const group = new THREE.Group(), items = [], trees = [];
  const mats = { grass: M('#8DB86A'), path: M('#EFE6D6', { roughness: 0.7 }), leaf: M('#5E9E4A'), leaf2: M('#7DB45A'), hedge: M('#4F8C40'),
    trunk: M('#8A6446'), soil: M('#7A5A40'), flower: M('#F2500A', { roughness: 0.45 }), bench: M('#9A7656'), metal: M('#4A4744', { roughness: 0.4, metalness: 0.4 }),
    planter: M('#B8AEA0'), lamp: M('#FFF1DC', { emissive: new THREE.Color('#FFD9A0'), emissiveIntensity: 0.6 }) };
  const mesh = (geo, m, p) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; if (p) o.position.copy(p); return o; };
  // a pop-in item: a group anchored at its base; scale from 0 with a backOut between a and b
  const item = (g, a, b, mode = 'all') => { g.visible = false; group.add(g); const it = { g, a, b, mode }; items.push(it); return it; };

  // ---- 1. back garden tile
  const x0 = -30.6, x1 = 50.6 + DX, y0 = 34.2 + DY, y1 = 47 + DY, TH = 2.4, gw = x1 - x0, gd = y1 - y0, gc = W((x0 + x1) / 2, (y0 + y1) / 2, 0);
  const tileG = new THREE.Group(); tileG.position.copy(gc);
  tileG.add(mesh(new RoundedBoxGeometry(gw, TH, gd, 5, 1.4), mats.grass, new THREE.Vector3(0, -TH / 2, 0)));
  // curved footpath: flat ribbon along a gentle S-curve across the tile
  { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = x0 + 3 + u * (gw - 6), y = (y0 + y1) / 2 + Math.sin(u * Math.PI * 2.2) * 3.2; pts.push(W(x, y, 0.04).sub(gc)); }
    const curve = new THREE.CatmullRomCurve3(pts), N = 120, v = [], idx = [];
    for (let i = 0; i <= N; i++) { const p = curve.getPoint(i / N), tg = curve.getTangent(i / N), n = new THREE.Vector3(-tg.z, 0, tg.x).normalize().multiplyScalar(1.3);
      v.push(p.x + n.x, p.y, p.z + n.z, p.x - n.x, p.y, p.z - n.z); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); pg.setIndex(idx); pg.computeVertexNormals();
    if (pg.attributes.normal.getY(0) < 0) { idx.reverse(); pg.setIndex(idx); pg.computeVertexNormals(); }
    const path = mesh(pg, mats.path); path.castShadow = false; tileG.add(path); }
  const tileIt = item(tileG, 0.15, 0.7, 'y');

  // ---- toy tree: tapered trunk + chunky icosahedron canopy (1–2 blobs)
  function tree(x, y, h, i, z = 0) { const g = new THREE.Group(); g.position.copy(W(x, y, z)); const th = h * 0.38, r = h * 0.3;
    g.add(mesh(new THREE.CylinderGeometry(0.22 * h / 10, 0.38 * h / 10, th, 7), mats.trunk, new THREE.Vector3(0, th / 2, 0)));
    const lm = i % 2 ? mats.leaf : mats.leaf2; g.add(mesh(new THREE.IcosahedronGeometry(r, i % 3 === 0 ? 0 : 1), lm, new THREE.Vector3(0, th + r * 0.8, 0)));
    if (h > 9) g.add(mesh(new THREE.IcosahedronGeometry(r * 0.62, 0), lm, new THREE.Vector3(r * 0.45, th + r * 1.55, r * 0.2)));
    trees.push(g); return g; }
  [[-24, 41.5, 11], [-12, 44, 8], [-1, 39.2, 12], [13, 44.5, 7.5], [27, 39.5, 10], [38, 44, 9], [46, 39.8, 7]].forEach(([x, y, h], i) => item(tree(x > 20 ? x + DX : x, y + DY, h, i), 0.5 + i * 0.1, 0.9 + i * 0.1));
  // hedge rows (rounded boxes)
  [[-29, 46 + DY, -17, 46 + DY], [4, 35.4 + DY, 20 + DX, 35.4 + DY], [30 + DX, 46 + DY, 44 + DX, 46 + DY]].forEach(([a, b, c, d], i) => { const len = Math.hypot(c - a, d - b), g = new THREE.Group(); g.position.copy(W((a + c) / 2, (b + d) / 2, 0));
    g.add(mesh(new RoundedBoxGeometry(len, 1.8, 1.6, 3, 0.6), mats.hedge, new THREE.Vector3(0, 0.9, 0))); g.rotation.y = Math.atan2(-(d - b), c - a); item(g, 0.7 + i * 0.12, 1.05 + i * 0.12); });
  // flower beds with small orange clusters
  [[-6, 43.5 + DY], [32 + DX, 36.6 + DY]].forEach(([x, y], i) => { const g = new THREE.Group(); g.position.copy(W(x, y, 0));
    g.add(mesh(new RoundedBoxGeometry(6, 0.7, 2.6, 3, 0.3), mats.soil, new THREE.Vector3(0, 0.35, 0)));
    for (let k = 0; k < 7; k++) { const fx = -2.3 + k * 0.77, fz = (k % 2 ? 0.5 : -0.5); g.add(mesh(new THREE.IcosahedronGeometry(0.42, 0), k % 3 === 1 ? mats.leaf2 : mats.flower, new THREE.Vector3(fx, 1.0, fz))); }
    item(g, 0.9 + i * 0.15, 1.25 + i * 0.05); });
  // bench beside the path
  { const g = new THREE.Group(); g.position.copy(W(19 + DX, 39.6 + DY, 0)); g.add(mesh(new RoundedBoxGeometry(4.4, 0.35, 1.4, 2, 0.12), mats.bench, new THREE.Vector3(0, 1.4, 0)));
    g.add(mesh(new RoundedBoxGeometry(4.4, 1.0, 0.25, 2, 0.1), mats.bench, new THREE.Vector3(0, 2.1, -0.6))); [-1.8, 1.8].forEach((x) => g.add(mesh(new THREE.BoxGeometry(0.25, 1.4, 1.2), mats.metal, new THREE.Vector3(x, 0.7, 0))));
    item(g, 1.0, 1.3); }

  // ---- 2. street trees in planters along the sidewalk
  [-24, -9, 29 + DX, 44 + DX].forEach((x, i) => { const g = new THREE.Group(); g.position.copy(W(x, -4.2, 0)); g.add(mesh(new RoundedBoxGeometry(2.6, 0.9, 2.6, 2, 0.2), mats.planter, new THREE.Vector3(0, 0.45, 0)));
    const t = tree(0, 0, 8 + (i % 2) * 1.5, i + 3); t.position.set(0, 0.8, 0); g.add(t); item(g, 0.7 + i * 0.12, 1.0 + i * 0.1); });
  // ---- 3. street lamps
  [-2, 26 + DX, 52 + DX].forEach((x, i) => { const g = new THREE.Group(); g.position.copy(W(x, -4.4, 0)); g.add(mesh(new THREE.CylinderGeometry(0.16, 0.22, 11, 8), mats.metal, new THREE.Vector3(0, 5.5, 0)));
    g.add(mesh(new THREE.BoxGeometry(0.2, 0.2, 1.6), mats.metal, new THREE.Vector3(0, 10.9, 0.8))); g.add(mesh(new RoundedBoxGeometry(1.3, 0.55, 1.3, 2, 0.18), mats.lamp, new THREE.Vector3(0, 10.65, 1.6)));
    item(g, 0.8 + i * 0.15, 1.15 + i * 0.1, 'y'); });

  function set(t) {
    items.forEach((it) => { const p = prog(t, it.a, it.b); it.g.visible = p > 0.01; if (!it.g.visible) return; const s = Math.max(0.001, backOut(p));
      if (it.mode === 'y') it.g.scale.set(1, s, 1); else it.g.scale.setScalar(s); });
    trees.forEach((g, i) => (g.rotation.z = Math.sin(t * 1.4 + i) * 0.02));
  }
  return { group, set, trees, tile: tileIt.g };
}
