// City block around the hero plot: neighbour tiles with toy row-houses, a road with lane dashes, a sidewalk, a car and a scooter.
// buildCity(W) → { group, set(t) }. W = the house's plan→world mapping (1 unit = 1 ft; x right, y = depth from the road, z = up).
// Plain realistic-brightness materials: the scene re-tints everything with monoSkin (light walls stay light, glass dark).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const backOut = (x, s = 1.6) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);

export function buildCity(W, opt = {}) {
  // opt.pw / opt.pd: hero plot size in ft (default 20 × 30); the block widens/deepens around it
  const DX = (opt.pw || 20) - 20, DY = (opt.pd || 30) - 30, YC = 15 + DY / 2;
  const group = new THREE.Group();
  const M = (color, rough = 0.55) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
  const mats = { tile: M('#CFC6B6'), road: M('#46433F', 0.8), dash: M('#F4F1EA', 0.6), walk: M('#A9A194', 0.7),
    wallL: M('#EEE7DA'), wallR: M('#E4DCCD'), band: M('#B8AE9E'), parapet: M('#D6CDBE'), glass: M('#24262A', 0.3), door: M('#3E3127', 0.6),
    tank: M('#2F3236', 0.5), head: M('#CFC6B6'), frame: M('#F7F3EA') };
  const anims = [];
  // a pivot group sitting at a plan point on the ground; children placed in world space relative to it, so scale-y grows from the base
  const pivot = (x, y, z) => { const g = new THREE.Group(); g.position.copy(W(x, y, z)); group.add(g); return g; };
  const put = (g, mesh, x, y, z) => { mesh.position.copy(W(x, y, z)).sub(g.position); mesh.castShadow = mesh.receiveShadow = true; g.add(mesh); return mesh; };
  // rounded box: w along plan x, d along plan y, h up; (x, y) = centre, z = bottom
  const rbox = (g, w, h, d, mat, x, y, z, r = 0.6) => put(g, new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2) * 0.999), mat), x, y, z + h / 2);
  const box = (g, w, h, d, mat, x, y, z) => put(g, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat), x, y, z + h / 2);

  // ---- neighbour tiles (no light strip)
  const tiles = pivot(10 + DX / 2, YC, -2.4);
  [[-30.6, -4.2], [24.2 + DX, 50.6 + DX]].forEach(([x0, x1]) => rbox(tiles, x1 - x0, 2.4, 36.4 + DY, mats.tile, (x0 + x1) / 2, YC, -2.4, 1.4));
  anims.push({ g: tiles, a: 0.05, b: 0.6 });

  // ---- road + lane dashes + sidewalk
  const road = pivot(10 + DX / 2, -11, -2.4);
  rbox(road, 160 + DX, 1.9, 12, mats.road, 10 + DX / 2, -11, -2.4, 0.5);
  for (let x = -66; x < 88 + DX; x += 9) box(road, 4.5, 0.06, 0.55, mats.dash, x, -11, -0.5);
  rbox(road, 160 + DX, 2.4, 1.6, mats.walk, 10 + DX / 2, -4.2, -2.4, 0.4);
  anims.push({ g: road, a: 0.05, b: 0.6 });

  // ---- row-house massing: footprint 18 × 22 (y 4..26), flat roof, parapet, water tank, stair headroom, window grid on front + plot side
  function rowHouse(cx, H, storeys, side, wall, t0) {
    const g = pivot(cx, YC, 0), x0 = cx - 9, x1 = cx + 9, y0 = 4, y1 = 26 + DY;
    rbox(g, 18, H, 22 + DY, wall, cx, YC, 0, 1.2);
    if (storeys > 1) for (let k = 1; k < storeys; k++) rbox(g, 18.5, 0.9, 22.5 + DY, mats.band, cx, YC, k * H / storeys - 0.45, 0.4);
    // parapet ring
    [[cx, y0 + 0.35, 18, 0.7], [cx, y1 - 0.35, 18, 0.7], [x0 + 0.35, YC, 0.7, 22 + DY], [x1 - 0.35, YC, 0.7, 22 + DY]].forEach(([x, y, w, d]) => rbox(g, w, 1.6, d, mats.parapet, x, y, H - 0.2, 0.3));
    // rooftop: water tank on a stand + stair headroom box
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3, 20), mats.tank); put(g, tank, cx + (side > 0 ? -4 : 4), 21 + DY, H + 1.4 + 1.5);
    box(g, 2.6, 1.4, 2.6, mats.band, cx + (side > 0 ? -4 : 4), 21 + DY, H);
    rbox(g, 6, 6.5, 6, mats.head, cx + (side > 0 ? 3 : -3), 18 + DY, H, 0.6);
    // windows: front face (y = 4) and the side facing our plot (x = x1 when side < 0, x0 when side > 0)
    const fl = H / storeys;
    for (let k = 0; k < storeys; k++) { const zc = k * fl + fl * 0.55;
      [-5, 0.5, 5.5].forEach((dx, i) => { if (k === 0 && i === 0) return; rbox(g, 3.2, 3.6, 0.5, mats.frame, cx + dx, y0, zc - 1.8, 0.2); box(g, 2.5, 2.9, 0.5, mats.glass, cx + dx, y0 - 0.12, zc - 1.45); });
      [8, YC, 22 + DY].forEach((yy) => { const fx = side < 0 ? x1 : x0; rbox(g, 0.5, 3.6, 3.2, mats.frame, fx, yy, zc - 1.8, 0.2); box(g, 0.5, 2.9, 2.5, mats.glass, fx + (side < 0 ? 0.12 : -0.12), yy, zc - 1.45); }); }
    // front door (ground floor, left bay)
    rbox(g, 3.6, 7.2, 0.6, mats.door, cx - 5, y0, 0, 0.25);
    anims.push({ g, a: t0, b: t0 + 0.6 });
  }
  rowHouse(-17.4, 16, 1, -1, mats.wallL, 0.35);
  rowHouse(37.4 + DX, 25, 2, +1, mats.wallR, 0.5);

  // ---- vehicles on the road, running along x
  const car = makeFurniture({ type: 'car' }), scooter = makeFurniture({ type: 'scooter' });
  const veh = [{ o: car, x: -14, y: -8.5, dx: 3, a: 0.9 }, { o: scooter, x: 33 + DX, y: -13.5, dx: -4, a: 1.0 }];
  veh.forEach((v) => { v.o.rotation.y = Math.PI / 2 * (v.dx > 0 ? 1 : -1); v.o.traverse((m) => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); group.add(v.o); });

  function set(t) {
    anims.forEach(({ g, a, b }) => { const p = prog(t, a, b); g.visible = p > 0.001; g.scale.set(1, Math.max(0.001, backOut(p)), 1); });
    veh.forEach((v) => { const p = prog(t, v.a, v.a + 0.3); v.o.visible = p > 0.001; v.o.scale.setScalar(Math.max(0.001, backOut(p)));
      v.o.position.copy(W(v.x + v.dx * clamp(t / 10), v.y, -0.5)); });
  }
  set(0);
  return { group, set };
}
