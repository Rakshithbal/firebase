// Y37 kit (Dealer Desk · becoming a verified seller online). Builds on the Y26 kit (dealeronline26.js, imported read-only: the Y12 yard
// via shop.js, a GENERIC phone with a live screen, 14 floating 3D cards, map pins, ripples) and adds:
//   badge   — a generic 3D verification shield (teal, white tick, cream rim; no platform look). set(p, [x,y,z], {scale, rotY, tilt, fill, dim})
//   box     — an open cardboard file box with a "PAPERS" label (documents slide out of it). set(p)
//   bank    — a small cream bank box with a coin slot + a coin that drops in. set(p, coin 0..1)
//   arcs[3] — dotted 3D arcs between two plan points (a house to the listing). set(u, a, b, {col, h})
//   strips[3] — wide floating slabs (3.2:1, live 1024×320 face) for the "included / not included" strip and long labels
//   onCard(pos, rotY, dx, dz, dn) — a plan point on the face of a card set at pos with rotY (for stamping the badge on a card)
// No logos, real app screens, real maps, prices or numbers. Every set(...) is a pure function of its inputs; call reset() once per frame.
// Flicker rule: no coplanar surfaces — faces ≥ 0.03 ft proud with polygonOffset; box walls inset so no end faces coincide.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildDealerOnline } from './dealeronline26.js';
import { navyOn } from './navy.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const TEAL = '#1FA39A', CREAM = '#F4E6D4', ORANGE = '#EF4B06';
const SLAB = navyOn() ? '#132B4D' : '#4A200C';

function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }

export function buildVerified(W, opts = {}) {
  const D = buildDealerOnline(W, opts);
  const root = D.root; const add = (o) => (root.add(o), o); const resets = [];

  // ---- verification badge: shield (extruded), cream rim behind, white tick in front
  const sh = new THREE.Shape(); sh.moveTo(-1, 1); sh.quadraticCurveTo(0, 1.28, 1, 1); sh.lineTo(1, 0.1); sh.quadraticCurveTo(0.95, -0.78, 0, -1.28); sh.quadraticCurveTo(-0.95, -0.78, -1, 0.1); sh.closePath();
  const shieldGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 3, curveSegments: 24 });
  const bG = add(new THREE.Group()); const bTilt = new THREE.Group(); bG.add(bTilt);
  const shieldM = std(TEAL, { roughness: 0.35, metalness: 0.15, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.2 });
  const shield = new THREE.Mesh(shieldGeo, shieldM); shield.castShadow = true; bTilt.add(shield);
  const rimM = std(CREAM, { roughness: 0.5 }); const rim = new THREE.Mesh(shieldGeo, rimM); rim.scale.set(1.16, 1.14, 0.6); rim.position.z = -0.12; rim.castShadow = true; bTilt.add(rim);
  const tickM = std('#FFFFFF', { roughness: 0.4, emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.35 });
  const tk = new THREE.Group(); tk.position.z = 0.22 + 0.07 + 0.05; bTilt.add(tk);
  const seg = (x0, y0, x1, y1) => { const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(new RoundedBoxGeometry(len + 0.24, 0.26, 0.14, 3, 0.07), tickM); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.07); m.rotation.z = Math.atan2(y1 - y0, x1 - x0); tk.add(m); };
  seg(-0.5, 0.02, -0.12, -0.38); seg(-0.12, -0.38, 0.55, 0.45);
  const grey = new THREE.Color('#5E6B7C'), teal = new THREE.Color(TEAL);
  const badge = { set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); bG.visible = p > 0.01; if (!bG.visible) return; const k = backOut(p);
      bG.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * 3)); bG.rotation.y = o.rotY ?? 0.32; bTilt.rotation.x = o.tilt ?? -0.1; bTilt.rotation.z = o.roll ?? 0;
      bG.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * Math.min(1.15, 0.3 + 0.7 * k)));
      const fill = clamp(o.fill ?? 1), dim = clamp(o.dim ?? 0); shieldM.color.copy(grey).lerp(teal, fill).multiplyScalar(1 - 0.55 * dim); shieldM.emissive.copy(shieldM.color); shieldM.emissiveIntensity = 0.08 + 0.2 * fill * (1 - dim);
      tk.visible = fill > 0.98; tk.scale.setScalar(tk.visible ? 1 : 0.001); tickM.color.set('#FFFFFF').multiplyScalar(1 - 0.5 * dim); rimM.color.set(CREAM).multiplyScalar(1 - 0.4 * dim); } };
  resets.push(() => { bG.visible = false; });

  // ---- open file box (cardboard) with a "PAPERS" label on the front wall
  const BX = opts.boxX ?? 5.0, BY = opts.boxY ?? 9.5, bw = 5.2, bd = 3.6, bh = 2.2, th = 0.16;
  const boxG = add(new THREE.Group()); boxG.position.copy(P(BX, BY, 0)); boxG.rotation.y = 0.32; const boxRise = new THREE.Group(); boxG.add(boxRise);
  const cardM = std('#C99A62', { roughness: 0.9 }), cardIn = std('#A87B48', { roughness: 0.95 });
  const part = (w, h, d, x, y, z, m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; boxRise.add(me); return me; };
  part(bw, th, bd, 0, th / 2 + 0.02, 0, cardIn);
  part(bw, bh, th, 0, bh / 2 + 0.02, bd / 2 - th / 2, cardM); part(bw, bh * 0.94, th, 0, bh * 0.47 + 0.02, -bd / 2 + th / 2, cardM);
  part(th, bh * 0.97, bd - 2 * th - 0.02, bw / 2 - th / 2 - 0.01, bh * 0.485 + 0.02, 0, cardM); part(th, bh * 0.97, bd - 2 * th - 0.02, -bw / 2 + th / 2 + 0.01, bh * 0.485 + 0.02, 0, cardM);
  { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const x = c.getContext('2d'); x.fillStyle = CREAM; x.beginPath(); x.roundRect(0, 0, 512, 160, 26); x.fill();
    x.fillStyle = '#5A2A12'; x.font = '800 84px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PAPERS', 256, 86); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.94), new THREE.MeshBasicMaterial(decal({ map: t, transparent: true, toneMapped: false }))); lab.position.set(0, bh * 0.55, bd / 2 + 0.05); boxRise.add(lab); }
  const box = { mouth: [BX, BY, bh + 0.3], set(p) { p = clamp(p); boxG.visible = p > 0.01; const k = backOut(p); boxRise.scale.setScalar(Math.max(0.001, Math.min(1.08, k))); } };
  resets.push(() => box.set(0));

  // ---- bank box with a coin slot + coin
  const KX = opts.bankX ?? 6.5, KY = opts.bankY ?? 8.0, kw = 5.0, kh = 3.6, kd = 3.4;
  const bankG = add(new THREE.Group()); bankG.position.copy(P(KX, KY, 0)); bankG.rotation.y = 0.32; const bankRise = new THREE.Group(); bankG.add(bankRise);
  const kb = new THREE.Mesh(new RoundedBoxGeometry(kw, kh, kd, 4, 0.3), std('#E9DCC8', { roughness: 0.6 })); kb.position.y = kh / 2 + 0.02; kb.castShadow = kb.receiveShadow = true; bankRise.add(kb);
  const slot = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.12, 0.34, 2, 0.05), std('#1E1A18', { roughness: 0.5 })); slot.position.set(0, kh + 0.02 + 0.03, 0); bankRise.add(slot);
  { const c = document.createElement('canvas'); c.width = 512; c.height = 360; const x = c.getContext('2d'); x.fillStyle = '#3E6F8E'; x.beginPath(); x.roundRect(0, 0, 512, 360, 30); x.fill();
    x.fillStyle = '#F4E6D4'; x.beginPath(); x.moveTo(256, 40); x.lineTo(430, 120); x.lineTo(82, 120); x.closePath(); x.fill(); for (let i = 0; i < 4; i++) x.fillRect(120 + i * 80, 140, 34, 110); x.fillRect(90, 262, 332, 26);
    x.font = '800 44px Inter, Arial'; x.textAlign = 'center'; x.fillText('BUSINESS A/C', 256, 330); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.1), new THREE.MeshBasicMaterial(decal({ map: t, toneMapped: false }))); f.position.set(0, kh / 2 + 0.02, kd / 2 + 0.05); bankRise.add(f); }
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 32), std('#E8B84A', { roughness: 0.3, metalness: 0.6 })); coin.castShadow = true; bankRise.add(coin);
  const bank = { top: [KX, KY, kh + 1.2], set(p, c = 0) { p = clamp(p); bankG.visible = p > 0.01; const k = backOut(p); bankRise.scale.setScalar(Math.max(0.001, Math.min(1.08, k)));
      coin.visible = c > 0.01 && c < 0.99; coin.position.set(0, kh + 3.2 - 3.6 * Math.pow(clamp(c), 1.6), 0); coin.rotation.set(Math.PI / 2, 0, 0); } };
  resets.push(() => bank.set(0));

  // ---- dotted arcs (3D) between two plan points
  const dotGeo = new THREE.SphereGeometry(0.26, 12, 8);
  function makeArc(n = 26) { const m = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const dots = Array.from({ length: n }, () => { const d = add(new THREE.Mesh(dotGeo, m)); d.visible = false; return d; });
    const arc = { set(u, a, b, o = {}) { u = clamp(u); m.color.set(o.col || ORANGE); const h = o.h ?? 6; const A = P(...a), B = P(...b), M = A.clone().add(B).multiplyScalar(0.5); M.y += h; const c = new THREE.QuadraticBezierCurve3(A, M, B);
        dots.forEach((d, i) => { const f = (i + 0.5) / n; d.visible = f <= u && u > 0.001; if (d.visible) { d.position.copy(c.getPoint(f)); d.scale.setScalar(i === Math.floor(u * n - 0.5) ? 1.6 : 1); } }); } };
    resets.push(() => dots.forEach((d) => (d.visible = false))); return arc; }
  const arcs = [makeArc(), makeArc(), makeArc()];

  // ---- wide strips (3.2:1)
  const slabM = std(SLAB, { roughness: 0.45, metalness: 0.1 });
  function makeStrip() { const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt); const tx = liveTex(1024, 320); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.2 * 0.98, 0.95), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = 0.115 + 0.03; tilt.add(face);
    const s = { paint: (k, fn) => tx.paint(k, fn), set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = backOut(p);
        g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.2)); g.rotation.y = o.rotY ?? 0.32; tilt.rotation.x = o.tilt ?? -0.1; g.scale.setScalar(Math.max(0.001, (o.scale ?? 3) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || SLAB); } };
    resets.push(() => { g.visible = false; }); return s; }
  const strips = [makeStrip(), makeStrip(), makeStrip()];

  const onCard = (pos, rotY = 0.32, dx = 0, dz = 0, dn = 0) => [pos[0] + dx * Math.cos(rotY) + dn * Math.sin(rotY), pos[1] + dx * Math.sin(rotY) - dn * Math.cos(rotY), pos[2] + dz];

  const cams = Object.assign({}, D.cams, {
    box: { s: 30, yaw: -0.36, pitch: 0.86, tx: 1240, ty: 600, fx: BX + 3, fy: BY + 2, fz: 7 },
    bank: { s: 32, yaw: -0.5, pitch: 0.86, tx: 1150, ty: 600, fx: KX - 2, fy: KY - 2, fz: 6 } });

  const reset0 = D.reset;
  const V = Object.assign(D, { badge, box, bank, arcs, strips, onCard, cams, reset() { reset0(); resets.forEach((f) => f()); } });
  V.reset();
  return V;
}
