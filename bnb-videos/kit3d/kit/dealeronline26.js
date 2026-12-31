// Y26 kit (Dealer Desk · selling online as a material dealer). Builds on the Y12 shop kit (shop.js, imported read-only: shed, yard,
// truck, houses, dotted paths) and adds, in the style of the Y14 phone kit (code copied, not imported): a GENERIC phone with a live
// screen, a GENERIC laptop whose lid opens onto a live screen, a pool of floating 3D cards (catalogue tiles, profile card, bubbles…),
// map pins (this shop + two other generic shops on the neighbouring blocks), a ground ripple ("search"), and a delivery-area ring.
// No logos, platform look, real maps, prices or numbers. Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like khata.js — x across, y depth (0 = road side), z height above the plot top. Pass the W of a 30×40 plot.
// Flicker rule: no coplanar surfaces — faces sit ≥ 0.03 ft proud of their bodies with polygonOffset; ground decals 0.1+ ft up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildShop } from './shop.js';
import { navyOn } from './navy.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#1FA39A';
const SLAB = navyOn() ? '#132B4D' : '#4A200C';

function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }

export function buildDealerOnline(W, opts = {}) {
  const S = buildShop(W);                       // shop, yard, board, house (staged), houses.B/C, paths, orders, truck, cams
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  root.add(S.root); S.root.position.set(0, 0, 0);
  const resets = [];
  const darkM = std('#1E1A18', { roughness: 0.35, metalness: 0.3 });

  // ---- phone (front middle of the plot), live 540×1080 screen
  const PW = 5.2, PH = 10, PD = 0.5, PX = opts.phoneX ?? 14.2, PY = opts.phoneY ?? 7.5, PZ = 1.0;
  const phG = add(new THREE.Group()); phG.position.copy(P(PX, PY, 0)); phG.rotation.y = 0.32;
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.75, 0.35, 32), std('#2A2421', { roughness: 0.5 })); stand.position.y = 0.18; stand.castShadow = stand.receiveShadow = true; phG.add(stand);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.45, PZ, 0.45), std('#2A2421', { roughness: 0.5 })); neck.position.y = PZ / 2 + 0.2; phG.add(neck);
  const phRise = new THREE.Group(); phG.add(phRise); const phTilt = new THREE.Group(); phTilt.position.y = PZ + 0.2; phTilt.rotation.x = -0.14; phRise.add(phTilt);
  const body = new THREE.Mesh(new RoundedBoxGeometry(PW, PH, PD, 6, 0.5), darkM); body.position.y = PH / 2; body.castShadow = true; phTilt.add(body);
  const scr = liveTex(540, 1080);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.5, PH - 0.8), new THREE.MeshBasicMaterial(decal({ map: scr.tex, toneMapped: false }))); screen.position.set(0, PH / 2, PD / 2 + 0.04); phTilt.add(screen);
  const toPlanPh = (u, v, d = 0.2) => { const p = new THREE.Vector3((u - 0.5) * (PW - 0.5), PH / 2 + (0.5 - v) * (PH - 0.8), PD / 2 + d); phG.updateMatrixWorld(true); phTilt.localToWorld(p); root.worldToLocal(p); return [+p.x.toFixed(2), +(-p.z).toFixed(2), +p.y.toFixed(2)]; };
  const phone = { at: toPlanPh, top: () => toPlanPh(0.5, -0.05), paint: (k, fn) => scr.paint(k, fn),
    set(p) { p = clamp(p); phG.visible = p > 0.01; const k = backOut(p); phRise.position.y = -PH * 0.9 * (1 - Math.min(1, k)); phRise.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1, k))); } };
  resets.push(() => phone.set(0));

  // ---- laptop (front left), lid hinged at the back edge, live 1024×640 screen
  const LW = 8.4, LD = 5.6, LT = 0.35, LH = 5.4, LX = opts.laptopX ?? 6.2, LY = opts.laptopY ?? 7.2;
  const lpG = add(new THREE.Group()); lpG.position.copy(P(LX, LY, 0)); lpG.rotation.y = 0.32; const lpRise = new THREE.Group(); lpG.add(lpRise);
  const deck = new THREE.Mesh(new RoundedBoxGeometry(LW, LT, LD, 4, 0.12), std('#3A3532', { roughness: 0.4, metalness: 0.4 })); deck.position.y = LT / 2 + 0.05; deck.castShadow = deck.receiveShadow = true; lpRise.add(deck);
  const keys = new THREE.Mesh(new THREE.PlaneGeometry(LW - 1.2, LD * 0.5), std('#24201E', decal({ roughness: 0.7 }))); keys.rotation.x = -Math.PI / 2; keys.position.set(0, LT + 0.05 + 0.03, 0.35); lpRise.add(keys);
  const hinge = new THREE.Group(); hinge.position.set(0, LT + 0.05, -LD / 2 + 0.1); lpRise.add(hinge);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(LW, LH, 0.25, 4, 0.12), darkM); lid.position.set(0, LH / 2, 0); lid.castShadow = true; hinge.add(lid);
  const lscr = liveTex(1024, 640);
  const lscreen = new THREE.Mesh(new THREE.PlaneGeometry(LW - 0.6, LH - 0.6), new THREE.MeshBasicMaterial(decal({ map: lscr.tex, toneMapped: false }))); lscreen.position.set(0, LH / 2, 0.125 + 0.04); hinge.add(lscreen);
  const toPlanLp = (u, v, d = 0.2) => { const p = new THREE.Vector3((u - 0.5) * (LW - 0.6), LH / 2 + (0.5 - v) * (LH - 0.6), 0.125 + d); lpG.updateMatrixWorld(true); hinge.localToWorld(p); root.worldToLocal(p); return [+p.x.toFixed(2), +(-p.z).toFixed(2), +p.y.toFixed(2)]; };
  const laptop = { at: toPlanLp, paint: (k, fn) => lscr.paint(k, fn),
    set(p, open = 1) { p = clamp(p); lpG.visible = p > 0.01; const k = backOut(p); lpRise.scale.setScalar(Math.max(0.001, Math.min(1.05, k))); hinge.rotation.x = Math.PI / 2 * (1 - ease(open)) - 0.2 * ease(open); } };
  resets.push(() => laptop.set(0));

  // ---- floating 3D cards (dark glass slab + painted face). card.set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color}); card.paint(key, fn)
  const slabM = std(SLAB, { roughness: 0.45, metalness: 0.1 });
  function makeCard() {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(512, 512); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = 0.115 + 0.03; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { body: bodyM, paint: (k, fn) => tx.paint(k, fn),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.32; tilt.rotation.x = o.tilt ?? -0.1; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || SLAB); bodyM.emissive.set(o.color || '#000000'); bodyM.emissiveIntensity = o.color ? 0.15 : 0; } };
    resets.push(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 14 }, makeCard);

  // ---- map pins: pins[0] = this shop (big, orange), pins[1], pins[2] = other generic shops (grey-blue, on the neighbouring blocks)
  function makePin(col, size) {
    const g = add(new THREE.Group()); const m = std(col, { roughness: 0.45, emissive: new THREE.Color(col), emissiveIntensity: 0.25 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.62 * size, 2.2 * size, 18), m); cone.rotation.x = Math.PI; cone.position.y = 1.1 * size; cone.castShadow = true; g.add(cone);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1.05 * size, 22, 16), m); ball.position.y = 2.6 * size; ball.castShadow = true; g.add(ball);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.42 * size, 14, 10), std('#FFF4E6')); dot.position.set(0, 2.6 * size, 0.8 * size); g.add(dot);
    const ringM = new THREE.MeshBasicMaterial(decal({ color: col, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    const ring = add(new THREE.Mesh(new THREE.RingGeometry(1.1 * size, 1.5 * size, 40), ringM)); ring.rotation.x = -Math.PI / 2;
    const off = new THREE.Color('#4A5A70'), on = new THREE.Color(col);
    const pin = { set(p, pos, pulse = 0, lit = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * 7)); g.scale.setScalar(Math.max(0.001, Math.min(1.2, k)));
        m.color.copy(off).lerp(on, clamp(lit)); m.emissive.copy(m.color); m.emissiveIntensity = 0.1 + 0.2 * clamp(lit); g.rotation.y = 0.3;
        ring.visible = pulse > 0.01 && p > 0.9; ringM.opacity = 0.8 * (1 - (pulse % 1)); ring.scale.setScalar(1 + 2.5 * (pulse % 1)); ring.position.copy(P(pos[0], pos[1], pos[2] + 0.12)); } };
    resets.push(() => { g.visible = false; ring.visible = false; });
    return pin;
  }
  const pins = [makePin(ORANGE, 1.25), makePin('#F4E6D4', 2.6), makePin('#F4E6D4', 2.6)];
  const PINAT = { shop: [7.25, 29.5, 10.2], A: [-6.5, 29, -3.2], B: [36.5, 13, -3.2] };

  // ---- ground ripples (search pulse / glow under a house). ripple.set(i, u, [x,y,z], color, r)
  const ripM = Array.from({ length: 3 }, () => new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const rips = ripM.map((m) => { const r = add(new THREE.Mesh(new THREE.RingGeometry(0.955, 1.0, 128), m)); r.rotation.x = -Math.PI / 2; return r; });
  const ripple = { set(i, u, pos, col = ORANGE, R = 30) { const r = rips[i]; r.visible = u > 0.001 && u < 0.999; if (!r.visible) return; r.position.copy(P(pos[0], pos[1], pos[2] + 0.35 + i * 0.03)); r.scale.setScalar(Math.max(0.01, R * (1 - Math.pow(1 - u, 3)))); ripM[i].color.set(col); ripM[i].opacity = 0.75 * (1 - u) * Math.min(1, u * 8); } };
  resets.push(() => rips.forEach((r) => (r.visible = false)));

  // ---- delivery-area ring around the yard (thick band 0.14 ft above the plot top)
  const zoneM = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const zone = add(new THREE.Mesh(new THREE.RingGeometry(0.93, 1.0, 96), zoneM)); zone.rotation.x = -Math.PI / 2; zone.position.copy(P(15, 20, 0.14));
  const fillM = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
  const fill = add(new THREE.Mesh(new THREE.CircleGeometry(0.93, 96), fillM)); fill.rotation.x = -Math.PI / 2; fill.position.copy(P(15, 20, 0.12));
  const area = { set(p, R = 19, col = TEAL) { p = clamp(p); zone.visible = fill.visible = p > 0.01; const k = backOut(p); zone.scale.setScalar(Math.max(0.01, R * k)); fill.scale.setScalar(Math.max(0.01, R * k)); zoneM.color.set(col); fillM.color.set(col); zoneM.opacity = 0.9 * p; fillM.opacity = 0.12 * p; } };
  resets.push(() => area.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.92, tx: 960, ty: 600, fx: 15, fy: 20, fz: 4 },
    town: { s: 16, yaw: -0.5, pitch: 0.95, tx: 960, ty: 620, fx: 15, fy: 21, fz: 0 },
    front: { s: 26, yaw: -0.42, pitch: 0.9, tx: 1150, ty: 600, fx: 12, fy: 11, fz: 10 },
    phone: { s: 34, yaw: -0.3, pitch: 0.82, tx: 1250, ty: 560, fx: PX, fy: PY, fz: 6 },
    laptop: { s: 40, yaw: -0.33, pitch: 0.86, tx: 1240, ty: 600, fx: LX + 1, fy: LY + 1, fz: 4.5 },
    shop: { s: 29, yaw: -0.45, pitch: 0.92, tx: 1150, ty: 600, fx: 13, fy: 25, fz: 12 },
    yard: S.cams.yard, house: S.cams.house, route: S.cams.route };

  const D = { root, W, S, phone, laptop, cards, pins, PINAT, ripple, area, cams, reset() { S.reset(); resets.forEach((f) => f()); } };
  D.reset();
  return D;
}
