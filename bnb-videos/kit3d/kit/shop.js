// Y12 shop kit (Dealer Desk): a small building-materials shop on the 30×40 plot — an open-front shed with a counter and paint tins,
// a yard with UNBRANDED cement bags (cement.js bagMesh), steel bundles on sleepers, tile boxes and a sand heap, a SAMPLE price board
// with blank prices ("₹ —"), a homeowner's house that builds in stages (foundation → walls → slab → finishing), two more finished houses,
// orange dotted paths from the shop to each house, small "order" pulses that run back to the shop, and a small delivery truck.
// No brands, prices, margins or numbers anywhere. Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like khata.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — decals sit ≥ 0.04 ft proud and use polygonOffset.
import * as THREE from 'three';
import { bagMesh } from './cement.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', RED = '#D93A2B';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

function boardTexture() {
  return tex(1024, 768, (x) => {
    x.fillStyle = '#2E2118'; x.fillRect(0, 0, 1024, 768); x.strokeStyle = '#B5714A'; x.lineWidth = 14; x.strokeRect(14, 14, 996, 740);
    x.fillStyle = '#F6E3C8'; x.font = '800 60px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PRICE BOARD', 512, 82);
    x.fillStyle = '#B9A48C'; x.font = '700 26px Inter, Arial'; x.fillText('SAMPLE  ·  RATES CHANGE  ·  ASK AT THE COUNTER', 512, 132);
    const rows = [['Cement', 'per bag'], ['Steel', 'per kilo'], ['Tiles', 'per piece'], ['Sand', 'per load'], ['Paint', 'per tin']];
    rows.forEach(([a, b], i) => { const y = 215 + i * 92; x.textAlign = 'left'; x.fillStyle = '#FFF4E6'; x.font = '700 50px Inter, Arial'; x.fillText(a, 70, y);
      x.fillStyle = '#C9B49A'; x.font = '600 34px Inter, Arial'; x.fillText(b, 360, y); x.textAlign = 'right'; x.fillStyle = '#FFB37E'; x.font = '800 50px Inter, Arial'; x.fillText('\u20B9 \u2014', 950, y);
      x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, y + 44); x.lineTo(964, y + 44); x.stroke(); });
    x.textAlign = 'left'; x.fillStyle = '#9C8C7C'; x.font = '600 26px Inter, Arial'; x.fillText('updated: \u2014 / \u2014', 70, 720);
  });
}
function tinTexture(col) { return tex(128, 128, (x) => { x.fillStyle = col; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(255,255,255,0.85)'; x.fillRect(0, 40, 128, 48); x.fillStyle = col; x.fillRect(40, 52, 48, 24); }); }
function signTexture() { return tex(1024, 160, (x) => { x.fillStyle = '#F6E3C8'; x.fillRect(0, 0, 1024, 160); x.fillStyle = '#5A2A12'; x.font = '800 74px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BUILDING MATERIALS', 512, 84); }); }

export function buildShop(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];
  const woodM = std('#9B6A43', { roughness: 0.6 }), darkWoodM = std('#6B4A34', { roughness: 0.6 }), wallM = std('#EBD6BC', { roughness: 0.9 }), roofM = std('#B5714A', { roughness: 0.7 });

  // ---- shop shed: back + side walls, sloping roof, sign, counter, shelves with plain tins (open front at y = 24)
  const shopG = add(new THREE.Group()); const shopRise = new THREE.Group(); shopG.add(shopRise);
  box(shopRise, 1.5, 13, 35.4, 36, 0, 9, wallM); box(shopRise, 1.5, 2.1, 24, 35.4, 0, 9, wallM); box(shopRise, 12.4, 13, 24, 35.4, 0, 9, wallM);
  box(shopRise, 1.2, 13.3, 23.4, 36.3, 9, 9.5, roofM);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.5), new THREE.MeshStandardMaterial(decal({ map: signTexture(), roughness: 0.8 }))); sign.position.copy(P(7.25, 23.34, 8.2)); sign.rotation.y = 0; shopRise.add(sign);
  box(shopRise, 1.2, 13.3, 23.25, 23.33, 7.4, 9.0, roofM);                                       // fascia behind the sign (sign is 0.01 in front + polygonOffset)
  box(shopRise, 4, 10.5, 25, 26.6, 0, 3.0, woodM); box(shopRise, 3.8, 10.7, 24.8, 26.8, 3.0, 3.25, darkWoodM);   // counter + top
  for (let k = 0; k < 2; k++) box(shopRise, 2.6, 11.9, 33.6, 35.3, 3.2 + k * 2.2, 3.4 + k * 2.2, darkWoodM);       // shelves
  const tinCols = ['#D98657', '#5FA8A0', '#E9B98A', '#B7ADA3']; for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) { const c = tinCols[(i + k) % 4];
    const tin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 16), [std(c), std('#C9C2B6'), std('#C9C2B6')]); tin.material[0] = std('#ffffff', { map: tinTexture(c) });
    tin.position.copy(P(3.4 + i * 1.25, 34.4, 3.9 + k * 2.2)); tin.castShadow = true; shopRise.add(tin); }
  const shop = { counter: [7.25, 25.8, 3.4], sign: [7.25, 23.3, 8.2],
    set(p) { p = clamp(p); shopG.visible = p > 0.01; shopRise.scale.set(1, Math.max(0.001, ease(p)), 1); } };
  resets.push(() => shop.set(0));

  // ---- yard: cement bags (lying, 3 layers), steel bundles on sleepers, tile boxes, sand heap — each appears staggered with set(p)
  const yardParts = [];
  const bagG = add(new THREE.Group()); for (let l = 0; l < 3; l++) for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const b = bagMesh(['PPC', 'OPC', 'PPC'][l]);
    b.position.copy(P(3.3 + c * 2.35, 17.6 + r * 1.35 + (l % 2) * 0.1, l * 0.5)); b.rotation.y = (l % 2) * 0.04; bagG.add(b); } yardParts.push(bagG);
  const steelG = add(new THREE.Group()); [17.4, 19.6].forEach((y) => box(steelG, 8, 13.6, y - 0.25, y + 0.25, 0, 0.35, darkWoodM));
  const rodM = std('#7C7570', { roughness: 0.45, metalness: 0.6 });
  for (let b = 0; b < 2; b++) for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 5.8, 8), rodM); r.rotation.z = Math.PI / 2;
    r.position.copy(P(10.8, 17.6 + b * 1.5 + (i % 3) * 0.22, 0.47 + Math.floor(i / 3) * 0.2)); r.castShadow = true; steelG.add(r); }
  [0, 1].forEach((b) => { const tie = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 6, 16), std(ORANGE, { roughness: 0.6 })); tie.rotation.y = Math.PI / 2; tie.position.copy(P(10.8, 17.85 + b * 1.5, 0.67)); steelG.add(tie); });
  yardParts.push(steelG);
  const tileG = add(new THREE.Group()); const boxM = std('#D9C3A0', { roughness: 0.9 }), boxM2 = std('#C9AE8E', { roughness: 0.9 });
  for (let s = 0; s < 3; s++) for (let l = 0; l < 4 - s; l++) box(tileG, 2 + s * 1.5, 3.3 + s * 1.5, 12.2, 14.4, l * 0.62, l * 0.62 + 0.58, l % 2 ? boxM2 : boxM); yardParts.push(tileG);
  const sandG = add(new THREE.Group()); const heap = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.0, 28), std('#E3B98A', { roughness: 1 })); heap.position.copy(P(10.5, 13.4, 1.0)); heap.castShadow = heap.receiveShadow = true; sandG.add(heap); yardParts.push(sandG);
  const yard = { bags: [5.6, 18.3, 1.6], steel: [10.8, 18.5, 1.0], tiles: [3.5, 13.3, 2.6], sand: [10.5, 13.4, 2.2],
    set(p) { p = clamp(p); yardParts.forEach((g, i) => { const k = backOut(prog(p, i * 0.18, i * 0.18 + 0.46)); g.visible = k > 0.01; g.scale.set(1, Math.max(0.001, k), 1); }); } };
  resets.push(() => yard.set(0));

  // ---- price board on two posts, in front of the shop (faces the road, turned a little toward the camera)
  const bdG = add(new THREE.Group()); bdG.position.copy(P(15.6, 21.5, 0)); bdG.rotation.y = -0.3;
  const BW = 6.4, BH = 4.8, BZ = 2.2; [-2.6, 2.6].forEach((dx) => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, BZ + BH, 0.3), darkWoodM); post.position.set(dx, (BZ + BH) / 2, -0.2); post.castShadow = true; bdG.add(post); });
  const bdRise = new THREE.Group(); bdG.add(bdRise);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.3, BH + 0.3, 0.2), darkWoodM); frame.position.set(0, BZ + BH / 2, 0); frame.castShadow = true; bdRise.add(frame);
  const bface = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), new THREE.MeshBasicMaterial(decal({ map: boardTexture(), toneMapped: false }))); bface.position.set(0, BZ + BH / 2, 0.12); bdRise.add(bface);
  const flashM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2C4', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const flash = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), flashM); flash.position.set(0, BZ + BH / 2, 0.16); bdRise.add(flash);
  const board = { centre: [15.6, 21.5, BZ + BH / 2], top: [15.6, 21.5, BZ + BH + 0.6],
    set(p, update = 0) { p = clamp(p); bdG.visible = p > 0.01; bdRise.scale.set(1, Math.max(0.001, backOut(p)), 1); bdRise.position.y = 0; flash.visible = update > 0.01; flashM.opacity = 0.55 * Math.sin(Math.PI * clamp(update)); } };
  resets.push(() => board.set(0));

  // ---- the homeowner's house, built in stages: s 0..1 foundation, 1..2 walls, 2..3 slab + parapet, 3..4 finishing (plaster colour, windows, door)
  function makeHouse(x0, x1, y0, y1, h = 8, staged = true) {
    const g = add(new THREE.Group()); const plM = std('#D6C3A8', { roughness: 1 }), blkM = std('#C9A88A', { roughness: 0.9 }), slabM = std('#BFB3A6', { roughness: 0.85 });
    const fin = new THREE.Color('#F4E6D4'), raw = new THREE.Color('#C9A88A'), greyC = new THREE.Color('#B9B2AB');
    const plinth = box(g, x0 - 0.4, x1 + 0.4, y0 - 0.4, y1 + 0.4, 0, 0.6, plM);
    const wallsG = new THREE.Group(); g.add(wallsG); const walls = box(wallsG, x0, x1, y0, y1, 0.6, h, blkM); 
    const slabG = new THREE.Group(); g.add(slabG); box(slabG, x0 - 0.5, x1 + 0.5, y0 - 0.5, y1 + 0.5, h, h + 0.45, slabM);
    [[x0 - 0.5, x1 + 0.5, y0 - 0.5, y0 - 0.15], [x0 - 0.5, x1 + 0.5, y1 + 0.15, y1 + 0.5], [x0 - 0.5, x0 - 0.15, y0 - 0.15, y1 + 0.15], [x1 + 0.15, x1 + 0.5, y0 - 0.15, y1 + 0.15]].forEach(([a, b, c, d]) => box(slabG, a, b, c, d, h + 0.45, h + 1.2, slabM));
    const finG = new THREE.Group(); g.add(finG); const cx = (x0 + x1) / 2;
    box(finG, cx - 1.2, cx + 1.2, y0 - 0.12, y0 + 0.05, 0.6, 6.4, std('#7A4A2C', { roughness: 0.6 }));
    [[x0 + 0.9, cx - 1.9], [cx + 1.9, x1 - 0.9]].forEach(([a, b]) => { if (b - a > 0.8) box(finG, a, b, y0 - 0.1, y0 + 0.05, 3.2, 5.8, std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 })); });
    const house = { door: [cx, y0 - 0.4, 0], roof: [cx, (y0 + y1) / 2, h + 1.2], centre: [cx, (y0 + y1) / 2, h / 2],
      set(s, grey = 0) { g.visible = s > 0.01; const kf = ease(prog(s, 0, 1)), kw = ease(prog(s, 1, 2)), ks = backOut(prog(s, 2, 3)), kn = ease(prog(s, 3, 4));
        plinth.scale.set(1, Math.max(0.001, kf), 1); wallsG.visible = kw > 0.01; wallsG.scale.set(1, Math.max(0.001, kw), 1); wallsG.position.y = 0.6 * (1 - kw);
        slabG.visible = ks > 0.01; slabG.position.y = 3 * (1 - Math.min(1, ks)); finG.visible = kn > 0.01; finG.scale.setScalar(Math.max(0.001, kn));
        const c = raw.clone().lerp(fin, kn).lerp(greyC, clamp(grey)); blkM.color.copy(c); slabM.color.set('#BFB3A6').lerp(greyC, clamp(grey)); } };
    if (!staged) house.setDone = (p) => house.set(4 * ease(p) >= 0 ? (p > 0.01 ? 2 + 2 * clamp(p * 1.0001) : 0) : 0);
    resets.push(() => house.set(0));
    return house;
  }
  const house = makeHouse(19, 28, 26, 35.5, 8);
  const houseB = makeHouse(19.5, 24.5, 4.5, 9.5, 6.2), houseC = makeHouse(25, 29.3, 13.5, 18.5, 6.2);
  const finished = (h) => ({ ...h, set: (p) => { p = clamp(p); h.set(p > 0.01 ? 4 * ease(p) : 0); } });
  const houses = { B: finished(houseB), C: finished(houseC) };

  // ---- dotted paths (orange discs 0.06 proud of the plot top) from the shop front to each house door
  const dotGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.08, 14);
  function makePath(pts) {
    const curve = new THREE.CatmullRomCurve3(pts.map((q) => P(q[0], q[1], 0.08)), false, 'catmullrom', 0.4); const len = curve.getLength(); const n = Math.max(6, Math.round(len / 0.95));
    const m = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true });
    const dots = Array.from({ length: n }, (_, i) => { const d = add(new THREE.Mesh(dotGeo, m)); d.position.copy(curve.getPoint((i + 0.5) / n)); return d; });
    const path = { curve, at: (u) => { const v = curve.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
      set(p, alpha = 1) { p = clamp(p); m.opacity = alpha; dots.forEach((d, i) => { d.visible = alpha > 0.01 && p >= (i + 1) / n; }); } };
    resets.push(() => path.set(0)); return path;
  }
  const paths = { main: makePath([[11, 22.6], [15, 23.6], [19.5, 22.8], [23.5, 25.2]]), B: makePath([[14, 22.4], [15.5, 17], [18.5, 12], [22, 9.9]]), C: makePath([[15, 22.8], [19, 19], [24, 15.8], [26.5, 13.1]]) };

  // ---- order pulses: glowing beads that run from a house back to the shop along a path (u 0 = at the house, 1 = at the shop)
  const pulseM = new THREE.MeshBasicMaterial({ color: '#FFF1E4', toneMapped: false }); const haloM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true, opacity: 0.55 });
  const pulses = Array.from({ length: 4 }, () => { const g = add(new THREE.Group()); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), pulseM)); g.add(new THREE.Mesh(new THREE.SphereGeometry(0.66, 14, 10), haloM)); g.visible = false; return g; });
  const orders = { set(i, path, u) { const g = pulses[i]; if (!g) return; g.visible = u > 0.001 && u < 0.999; if (g.visible) { g.position.copy(path.curve.getPoint(1 - u)); g.position.y += 0.6; } } };
  resets.push(() => pulses.forEach((g) => (g.visible = false)));

  // ---- small delivery truck (cab + bed with bags), drives along a route from the yard to the house; can stall (red tint)
  const truckG = add(new THREE.Group()); const tBody = new THREE.Group(); truckG.add(tBody);
  const cabM = std('#4F7BA0', { roughness: 0.5 }), bedM = std('#3F6283', { roughness: 0.6 });
  { const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.3, 2.4), cabM); cab.position.set(2.2, 1.65, 0); cab.castShadow = true; tBody.add(cab);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 2.0), std('#F3D9B8', { roughness: 0.2 })); glass.position.set(3.33, 2.2, 0); tBody.add(glass);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.4, 2.4), bedM); bed.position.set(-0.9, 0.9, 0); bed.castShadow = true; tBody.add(bed);
    [[-2.9, 0], [1.1, 0]].forEach(([dx]) => { const rail = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.7, 0.1), bedM); rail.position.set(-0.9, 1.45, 1.15); tBody.add(rail); const r2 = rail.clone(); r2.position.z = -1.15; tBody.add(r2); });
    for (let i = 0; i < 4; i++) { const b = bagMesh('PPC'); b.scale.setScalar(0.62); b.position.set(-2.2 + (i % 2) * 1.5, 1.1 + Math.floor(i / 2) * 0.3, (i % 2) * 0.2 - 0.1); b.rotation.y = Math.PI / 2; tBody.add(b); }
    [[-2.2, 1.2], [-2.2, -1.2], [2.2, 1.2], [2.2, -1.2]].forEach(([dx, dz]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 16), std('#2A2421', { roughness: 0.7 })); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.5, dz); tBody.add(w); }); }
  const route = new THREE.CatmullRomCurve3([[12.5, 15.5], [16.5, 16.5], [20.5, 19.5], [23.5, 22.4]].map((q) => P(q[0], q[1], 0)), false, 'catmullrom', 0.4);
  const truck = { at: (u) => { const v = route.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
    set(p, red = 0, alpha = 1) { p = clamp(p); truckG.visible = alpha > 0.01 && p >= 0; const u = ease(p); truckG.position.copy(route.getPoint(u)); const tg = route.getTangent(Math.min(0.999, Math.max(0.001, u)));
      truckG.rotation.y = Math.atan2(-tg.z, tg.x); cabM.color.set('#4F7BA0').lerp(new THREE.Color(RED), clamp(red)); cabM.emissive.set(RED); cabM.emissiveIntensity = 0.35 * clamp(red);
      tBody.scale.setScalar(Math.max(0.001, Math.min(1, alpha * 1.0001))); } };
  resets.push(() => { truckG.visible = false; });

  const cams = {
    wide: { s: 15.5, yaw: -0.55, pitch: 0.92, tx: 960, ty: 600, fx: 15, fy: 21, fz: 3 },
    shop: { s: 30, yaw: -0.4, pitch: 0.95, tx: 1220, ty: 600, fx: 8, fy: 24, fz: 3.5 },
    yard: { s: 34, yaw: -0.55, pitch: 1.0, tx: 1220, ty: 620, fx: 7.5, fy: 17, fz: 1.5 },
    board: { s: 52, yaw: -0.45, pitch: 1.05, tx: 1280, ty: 560, fx: 15.6, fy: 21.5, fz: 4.4 },
    house: { s: 28, yaw: -0.6, pitch: 0.96, tx: 1220, ty: 620, fx: 23.5, fy: 29, fz: 3.5 },
    route: { s: 22, yaw: -0.55, pitch: 0.98, tx: 1180, ty: 620, fx: 18, fy: 22, fz: 2 } };

  const S = { root, W, shop, yard, board, house, houses, paths, orders, truck, cams, reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
