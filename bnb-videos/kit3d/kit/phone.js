// Y14 phone kit (Dealer Desk): a sand house on the 30×40 plot, a big GENERIC phone standing on the tile (no real app look, no logos, no icons
// from any platform) whose screen is a live canvas the chapters paint, a pool of floating 3D cards with real thickness (post tiles, chat bubbles,
// a calendar, a details sheet, mistake cards…) that sit at fixed angles so camera moves show their depth, a map pin and an orange link line.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Paint functions are cached by a key (repaint only when it changes).
//
// Coordinates: plan feet like khata.js — x across, y depth (0 = road side), z height above the plot top. Pass the W of a 30×40 plot.
// Flicker rule: no two surfaces share a plane — faces sit 0.06 ft proud of their bodies with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { navyOn } from './navy.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06';
const SLAB = navyOn() ? '#132B4D' : '#4A200C';   // card body: navy glass (M01 palette) or warm dark glass (?pal=warm)
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

// a canvas + texture pair whose content is repainted only when the key changes
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }

export function buildPhone(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];

  // ---- house (right back)
  const plasterM = std('#F4E6D4', { roughness: 0.85 }), trimM = std('#B5714A', { roughness: 0.7 }), doorM = std('#7A4A2C', { roughness: 0.6 }), glassM = std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 });
  const hG = add(new THREE.Group()); const hR = new THREE.Group(); hG.add(hR); const X0 = 17.5, X1 = 27.5, Y0 = 25, Y1 = 34, HH = 8;
  box(hR, X0, X1, Y0, Y1, 0, HH, plasterM); box(hR, X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y1 + 0.5, HH, HH + 0.4, trimM);
  [[X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y0 - 0.15], [X0 - 0.5, X1 + 0.5, Y1 + 0.15, Y1 + 0.5], [X0 - 0.5, X0 - 0.15, Y0 - 0.15, Y1 + 0.15], [X1 + 0.15, X1 + 0.5, Y0 - 0.15, Y1 + 0.15]].forEach(([a, b, c, d]) => box(hR, a, b, c, d, HH + 0.4, HH + 1.1, plasterM));
  const hc = (X0 + X1) / 2; box(hR, hc - 1.1, hc + 1.1, Y0 - 0.12, Y0 + 0.05, 0, 6, doorM); box(hR, hc - 1.4, hc + 1.4, Y0 - 0.2, Y0 + 0.05, 6, 6.35, trimM);
  [[X0 + 0.9, hc - 1.9], [hc + 1.9, X1 - 0.9]].forEach(([a, b]) => { box(hR, a, b, Y0 - 0.1, Y0 + 0.05, 3, 5.4, glassM); box(hR, a - 0.2, b + 0.2, Y0 - 0.3, Y0 + 0.05, 2.7, 3, trimM); });
  box(hR, hc - 2, hc + 2, Y0 - 1.8, Y0, 0, 0.3, trimM);
  const house = { roof: [hc, (Y0 + Y1) / 2, HH + 1.1], door: [hc, Y0 - 1, 0], pinAt: [hc, (Y0 + Y1) / 2, HH + 1.6],
    set(p) { p = clamp(p); hG.visible = p > 0.01; hR.scale.set(1, Math.max(0.001, ease(p)), 1); } };
  resets.push(() => house.set(0));

  // ---- the phone: rounded body on a small stand, tilted back, turned toward the camera; live screen canvas (540×1080)
  const PW = 6.4, PH = 12.4, PD = 0.55, PX = 8.5, PY = 17, PZ = 1.2;
  const phG = add(new THREE.Group()); phG.position.copy(P(PX, PY, 0)); phG.rotation.y = 0.42;
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.0, 0.4, 32), std('#2A2421', { roughness: 0.5 })); stand.position.y = 0.2; stand.castShadow = stand.receiveShadow = true; phG.add(stand);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.5, PZ, 0.5), std('#2A2421', { roughness: 0.5 })); neck.position.y = PZ / 2 + 0.2; phG.add(neck);
  const phRise = new THREE.Group(); phG.add(phRise); const phTilt = new THREE.Group(); phTilt.position.y = PZ + 0.2; phTilt.rotation.x = -0.14; phRise.add(phTilt);
  const body = new THREE.Mesh(new RoundedBoxGeometry(PW, PH, PD, 6, 0.6), std('#1E1A18', { roughness: 0.35, metalness: 0.3 })); body.position.y = PH / 2; body.castShadow = true; phTilt.add(body);
  const scr = liveTex(540, 1080);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.6, PH - 0.9), new THREE.MeshBasicMaterial(decal({ map: scr.tex, toneMapped: false }))); screen.position.set(0, PH / 2, PD / 2 + 0.03); phTilt.add(screen);
  const toPlanPh = (u, v, d = 0.2) => { const p = new THREE.Vector3((u - 0.5) * (PW - 0.6), PH / 2 + (0.5 - v) * (PH - 0.9), PD / 2 + d); phG.updateMatrixWorld(true); phTilt.localToWorld(p); root.worldToLocal(p); return [+p.x.toFixed(2), +(-p.z).toFixed(2), +p.y.toFixed(2)]; };
  const phone = { at: toPlanPh, top: () => toPlanPh(0.5, -0.05), paint: (k, fn) => scr.paint(k, fn),
    set(p) { p = clamp(p); phG.visible = p > 0.01; const k = backOut(p); phRise.position.y = -PH * 0.9 * (1 - Math.min(1, k)); phRise.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1, k))); } };
  resets.push(() => phone.set(0));

  // ---- pool of floating 3D cards (dark glass slab + painted face). card.set(p, [x,y,z], {w,h,rotY,tilt,scale}); card.paint(key, fn)
  const slabM = std(SLAB, { roughness: 0.45, metalness: 0.1 });
  function makeCard() {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(512, 512); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = 0.115 + 0.02; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { body: bodyM, paint: (k, fn) => tx.paint(k, fn),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.42; tilt.rotation.x = o.tilt ?? -0.1; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || SLAB); bodyM.emissive.set(o.color || '#000000'); bodyM.emissiveIntensity = o.color ? 0.15 : 0; } };
    resets.push(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 10 }, makeCard);

  // ---- map pin over the house + orange dotted link from the phone to the house door
  const pinG = add(new THREE.Group()); const pinM = std(ORANGE, { roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  { const cone = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.4, 18), pinM); cone.rotation.x = Math.PI; cone.position.y = 1.2; cone.castShadow = true; pinG.add(cone);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1.15, 22, 16), pinM); ball.position.y = 2.8; ball.castShadow = true; pinG.add(ball);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), std('#FFF4E6')); dot.position.set(0, 2.8, 0.85); pinG.add(dot); }
  pinG.position.copy(P(...house.pinAt));
  const ringM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  const ring = add(new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 40), ringM)); ring.rotation.x = -Math.PI / 2; ring.position.copy(P(house.pinAt[0], house.pinAt[1], house.pinAt[2] - 0.4));
  const pin = { pos: house.pinAt, set(p, pulse = 0) { p = clamp(p); pinG.visible = p > 0.01; const k = backOut(p); pinG.position.copy(P(house.pinAt[0], house.pinAt[1], house.pinAt[2] + (1 - Math.min(1, k)) * 8)); pinG.scale.setScalar(Math.max(0.001, Math.min(1.2, k)));
    ring.visible = pulse > 0.01 && p > 0.9; ringM.opacity = 0.8 * (1 - (pulse % 1)); ring.scale.setScalar(1 + 2.5 * (pulse % 1)); } };
  resets.push(() => pin.set(0));
  const linkCurve = new THREE.CatmullRomCurve3([P(PX + 1.5, PY + 1, 8), P(13, 24, 10), P(18, 24, 6), P(hc, Y0 - 1.2, 0.6)], false, 'catmullrom', 0.5);
  const linkM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true }); const NL = 46;
  const linkDots = Array.from({ length: NL }, (_, i) => { const d = add(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), linkM)); d.position.copy(linkCurve.getPoint((i + 0.5) / NL)); return d; });
  const link = { set(p, a = 1) { p = clamp(p); linkM.opacity = a; linkDots.forEach((d, i) => (d.visible = a > 0.01 && p >= (i + 1) / NL)); } };
  resets.push(() => link.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.92, tx: 960, ty: 620, fx: 15, fy: 22, fz: 4 },
    phone: { s: 34, yaw: -0.38, pitch: 0.82, tx: 1280, ty: 560, fx: 8.5, fy: 17, fz: 7.5 },
    phoneWide: { s: 21, yaw: -0.42, pitch: 0.84, tx: 1180, ty: 560, fx: 13, fy: 15, fz: 10 },
    house: { s: 26, yaw: -0.55, pitch: 0.92, tx: 1240, ty: 620, fx: 21, fy: 26, fz: 5 } };

  const PH_ = { root, W, house, phone, cards, pin, link, cams, reset() { resets.forEach((f) => f()); } };
  PH_.reset();
  return PH_;
}
