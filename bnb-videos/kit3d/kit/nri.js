// Y11 NRI kit: a small generic house on the 30×40 plot, a warm globe floating off the tile's back-left corner, an orange flight arc
// that lifts off the globe and lands on the plot, payment "pipes" from the globe into the house (with flowing beads), a cash bundle
// and a "relative's account" pipe that can flash red, a teal stack of bank-record folders, a SAMPLE power-of-attorney board with an
// orange "specific tasks only" band, and a small desk with a screen (no people) joined to the globe by a thin dashed line.
// No real names, numbers, maps of real countries, seals or logos: the globe has abstract blobs, every paper says SAMPLE.
// Every set(...) is a pure function of its inputs; call reset() once per frame, then set what you need.
//
// Coordinates: plan feet like khata.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — decals sit ≥ 0.04 ft proud and use polygonOffset; no z-fighting boxes.
import * as THREE from 'three';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', RED = '#D93A2B', TEAL = '#1FA39A';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

function globeTexture() {
  return tex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#F6E3C8'); g.addColorStop(1, '#EBC9A0'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    // abstract land blobs (not real geography)
    let s = 17; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const blobs = [[150, 170, 120, 80], [260, 300, 90, 110], [520, 160, 160, 90], [600, 300, 80, 70], [760, 200, 140, 100], [880, 360, 70, 50], [420, 380, 60, 40]];
    x.fillStyle = '#D9A274';
    blobs.forEach(([cx, cy, rx, ry]) => { x.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2, f = 0.75 + 0.35 * r(); const px = cx + Math.cos(a) * rx * f, py = cy + Math.sin(a) * ry * f; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); x.fill(); });
    x.strokeStyle = 'rgba(122,70,40,0.35)'; x.lineWidth = 3;
    for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(0, i * h / 8); x.lineTo(w, i * h / 8); x.stroke(); }
    for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, h); x.stroke(); }
  });
}
function poaTexture() {
  return tex(768, 1024, (x) => {
    x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 768, 1024); x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(22, 22, 724, 980);
    x.fillStyle = '#5A2A12'; x.fillRect(22, 22, 724, 170);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 62px Inter, Arial'; x.fillText('POWER OF', 384, 82); x.fillText('ATTORNEY', 384, 146);
    x.fillStyle = '#7A6656'; x.font = '700 26px Inter, Arial'; x.fillText('SAMPLE  ·  NOT A REAL DOCUMENT', 384, 232);
    x.strokeStyle = '#B9AA98'; x.lineWidth = 6; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(80, 300 + i * 46); x.lineTo(i === 3 ? 420 : 690, 300 + i * 46); x.stroke(); }
    x.textAlign = 'left'; x.fillStyle = '#3A2A20'; x.font = '700 32px Inter, Arial'; x.fillText('Tasks:', 80, 520);
    for (let i = 0; i < 3; i++) { x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.strokeRect(80, 570 + i * 64, 34, 34); x.beginPath(); x.moveTo(140, 590 + i * 64); x.lineTo(600 - i * 60, 590 + i * 64); x.stroke(); }
    x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(80, 900); x.lineTo(360, 900); x.stroke(); x.fillStyle = '#9C8C7C'; x.font = '600 24px Inter, Arial'; x.fillText('Signature', 80, 935);
    x.setLineDash([14, 10]); x.strokeStyle = '#B8A894'; x.lineWidth = 5; x.strokeRect(470, 800, 220, 160); x.setLineDash([]); x.textAlign = 'center'; x.fillStyle = '#B8A894'; x.fillText('attestation', 580, 985);
    x.save(); x.translate(384, 600); x.rotate(-0.62); x.fillStyle = 'rgba(217,58,43,0.15)'; x.font = '800 60px Inter, Arial'; x.fillText('SAMPLE · NOT A REAL', 0, -34); x.fillText('DOCUMENT', 0, 38); x.restore();
  });
}
function bandTexture() {
  return tex(768, 128, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(6, 6, 756, 116, 24); x.fill(); x.fillStyle = '#fff'; x.font = '800 54px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SPECIFIC TASKS ONLY', 384, 68); });
}
function folderTexture() {
  return tex(256, 320, (x) => { x.fillStyle = '#2C8E86'; x.fillRect(0, 0, 256, 320); x.fillStyle = '#E8F6F3'; x.fillRect(30, 40, 196, 70); x.fillStyle = '#2C8E86'; x.font = '800 30px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BANK', 128, 62); x.font = '700 22px Inter, Arial'; x.fillText('RECORDS', 128, 92);
    x.strokeStyle = 'rgba(255,255,255,0.45)'; x.lineWidth = 6; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(40, 160 + i * 34); x.lineTo(i === 3 ? 140 : 216, 160 + i * 34); x.stroke(); } });
}
function cashTexture() {
  return tex(256, 128, (x) => { x.fillStyle = '#C9C2A2'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#A59D78'; x.lineWidth = 6; x.strokeRect(10, 10, 236, 108); x.fillStyle = '#A59D78'; x.beginPath(); x.arc(128, 64, 30, 0, 7); x.fill(); x.fillStyle = '#E9E3C8'; x.fillRect(110, 0, 36, 128); });
}
function screenTexture() {
  return tex(320, 200, (x) => { x.fillStyle = '#2A1C14'; x.fillRect(0, 0, 320, 200); x.fillStyle = '#F4DCC0'; x.fillRect(18, 18, 284, 164); x.fillStyle = '#E9B98A'; x.fillRect(30, 30, 120, 70); x.fillStyle = '#D9A274'; x.fillRect(40, 60, 100, 40);
    x.strokeStyle = '#B9AA98'; x.lineWidth = 6; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(170, 44 + i * 22); x.lineTo(285, 44 + i * 22); x.stroke(); } x.fillStyle = 'rgba(217,58,43,0.3)'; x.font = '800 18px Inter, Arial'; x.fillText('SAMPLE', 32, 160); });
}

export function buildNri(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];

  // ---- house: plaster box with a flat roof + parapet, recessed door, two windows (all parts offset, never coplanar)
  const HX0 = 9, HX1 = 21, HY0 = 17, HY1 = 28, HH = 8.5;
  const houseG = add(new THREE.Group()); const houseRise = new THREE.Group(); houseG.add(houseRise);
  const plasterM = std('#F4E6D4', { roughness: 0.85 }), trimM = std('#B5714A', { roughness: 0.7 }), doorM = std('#7A4A2C', { roughness: 0.6 }), glassM = std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 });
  const box = (x0, x1, y0, y1, z0, z1, m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0), m); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; houseRise.add(me); return me; };
  box(HX0, HX1, HY0, HY1, 0, HH, plasterM);
  box(HX0 - 0.6, HX1 + 0.6, HY0 - 0.6, HY1 + 0.6, HH, HH + 0.45, trimM);                 // roof slab with overhang
  box(HX0 - 0.6, HX1 + 0.6, HY0 - 0.6, HY0 - 0.2, HH + 0.45, HH + 1.3, plasterM);        // parapet front
  box(HX0 - 0.6, HX1 + 0.6, HY1 + 0.2, HY1 + 0.6, HH + 0.45, HH + 1.3, plasterM);        // parapet back
  box(HX0 - 0.6, HX0 - 0.2, HY0 - 0.2, HY1 + 0.2, HH + 0.45, HH + 1.3, plasterM);        // parapet left
  box(HX1 + 0.2, HX1 + 0.6, HY0 - 0.2, HY1 + 0.2, HH + 0.45, HH + 1.3, plasterM);        // parapet right
  box(13.6, 16.4, HY0 - 0.12, HY0 + 0.05, 0, 6.6, doorM);                                // door panel proud of the wall (0.12)
  box(13.3, 16.7, HY0 - 0.2, HY0 + 0.05, 6.6, 7.0, trimM);                               // door lintel
  [[10.3, 12.8], [17.2, 19.7]].forEach(([a, b]) => { box(a, b, HY0 - 0.1, HY0 + 0.05, 3.2, 6.0, glassM); box(a - 0.25, b + 0.25, HY0 - 0.35, HY0 + 0.05, 2.9, 3.2, trimM); });
  box(12.6, 17.4, HY0 - 2.2, HY0, 0, 0.35, trimM);                                       // step
  const house = { foot: [HX0, HY0, HX1, HY1], h: HH, door: [15, HY0, 3], roof: [15, (HY0 + HY1) / 2, HH + 1.3], side: [HX0, (HY0 + HY1) / 2, 4],
    set(p) { p = clamp(p); houseG.visible = p > 0.01; const k = ease(p); houseRise.scale.set(1, Math.max(0.001, k), 1); } };
  resets.push(() => house.set(0));

  // ---- globe off the back-left corner of the tile, on a slim stand down to the ground
  const GC = [-9, 34, 15], GR = 4.6;   // floats above the back-left neighbour (no stand: reads as an icon, like the padlock)
  const globeG = add(new THREE.Group()); globeG.position.copy(P(...GC));
  const globeSpin = new THREE.Group(); globeSpin.rotation.z = 0.41; globeG.add(globeSpin);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(GR, 48, 32), std('#ffffff', { map: globeTexture(), roughness: 0.7 })); sphere.castShadow = true; globeSpin.add(sphere);
  const ringM = std('#B5714A', { roughness: 0.5, metalness: 0.2 });
  const meridian = new THREE.Mesh(new THREE.TorusGeometry(GR + 0.45, 0.12, 8, 64, Math.PI * 1.4), ringM); meridian.rotation.set(0, Math.PI / 2, -0.4 * Math.PI + 0.41); globeG.add(meridian);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(GR + 1.2, 0.08, 8, 80), new THREE.MeshBasicMaterial({ color: '#FFF1E4', toneMapped: false, transparent: true, opacity: 0.7 })); halo.rotation.x = Math.PI / 2; globeG.add(halo);
  const globe = { c: GC, r: GR, top: [GC[0], GC[1], GC[2] + GR + 0.6],
    set(p, spin = 0) { p = clamp(p); globeG.visible = p > 0.01; globeG.scale.setScalar(Math.max(0.001, backOut(p))); globeSpin.rotation.y = spin; } };
  resets.push(() => globe.set(0));

  // ---- flight arc: quadratic bezier from the globe's top-right to the plot, drawn progressively, with a dart at the head
  const A0 = new THREE.Vector3(GC[0] + 3.4, GC[1] - 2, GC[2] + 2.6), A2 = new THREE.Vector3(15, 9, 0.4), A1 = new THREE.Vector3(-14, 6, 30);
  const toL = (v) => P(v.x, v.y, v.z);
  const arcCurve = new THREE.QuadraticBezierCurve3(toL(A0), toL(A1), toL(A2));
  const ARC_SEG = 160; const arcGeo = new THREE.TubeGeometry(arcCurve, ARC_SEG, 0.22, 10, false);
  const arcM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true, opacity: 1 });
  const arcMesh = add(new THREE.Mesh(arcGeo, arcM)); const ARC_IDX = arcGeo.index.count;
  const dartM = new THREE.MeshBasicMaterial({ color: '#FFF1E4', toneMapped: false });
  const dart = add(new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 14), dartM));
  const landRing = add(new THREE.Mesh(new THREE.RingGeometry(0.9, 1.3, 40), new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }))));
  landRing.rotation.x = -Math.PI / 2; landRing.position.copy(P(15, 9, 0.12));
  const arc = { land: [15, 9, 0.4], start: [A0.x, A0.y, A0.z], peak: [A1.x * 0.5 + (A0.x + A2.x) * 0.25, A1.y * 0.5 + (A0.y + A2.y) * 0.25, A1.z * 0.5 + (A0.z + A2.z) * 0.25],
    at(u) { const v = arcCurve.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
    set(p, alpha = 1, ring = 0) { p = clamp(p); arcMesh.visible = p > 0.005 && alpha > 0.01; arcM.opacity = alpha; arcGeo.setDrawRange(0, Math.floor(ARC_IDX * p / 6) * 6);
      dart.visible = p > 0.01 && p < 0.995 && alpha > 0.01; if (dart.visible) { const pt = arcCurve.getPoint(p), tg = arcCurve.getTangent(p); dart.position.copy(pt); dart.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); }
      landRing.visible = ring > 0.01; landRing.material.opacity = 0.9 * (1 - ring); landRing.scale.setScalar(1 + 3 * ease(ring)); } };
  resets.push(() => arc.set(0));

  // ---- payment pipes: globe → house left wall. Each pipe: tube (drawn progressively) + flowing beads; colour can be set
  function makePipe(pts, color, r = 0.34) {
    const curve = new THREE.CatmullRomCurve3(pts.map((q) => P(...q)), false, 'catmullrom', 0.3);
    const geo = new THREE.TubeGeometry(curve, 120, r, 12, false); const N = geo.index.count;
    const m = std(color, { roughness: 0.45, emissive: new THREE.Color(color), emissiveIntensity: 0.25, transparent: true });
    const mesh = add(new THREE.Mesh(geo, m)); mesh.castShadow = true;
    const capM = std('#6B4A34', { roughness: 0.5 }); const cap = add(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.6, r * 1.6, 0.5, 16), capM));
    { const e = curve.getPoint(1), tg = curve.getTangent(1); cap.position.copy(e); cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); }
    const beadM = new THREE.MeshBasicMaterial({ color: '#FFF4E4', toneMapped: false, transparent: true });
    const beads = Array.from({ length: 6 }, () => add(new THREE.Mesh(new THREE.SphereGeometry(r * 0.75, 12, 8), beadM)));
    const base = new THREE.Color(color), red = new THREE.Color(RED);
    const pipe = { curve, at: (u) => { const v = curve.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
      set(p, flow = 0, alpha = 1, redA = 0) { p = clamp(p); const vis = p > 0.005 && alpha > 0.01; mesh.visible = vis; cap.visible = vis && p > 0.98;
        geo.setDrawRange(0, Math.floor(N * p / 6) * 6); m.opacity = alpha; m.depthWrite = alpha > 0.98;
        const c = base.clone().lerp(red, clamp(redA)); m.color.copy(c); m.emissive.copy(c); m.emissiveIntensity = 0.25 + 0.5 * clamp(redA);
        beads.forEach((b, i) => { const u = ((flow * 0.35 + i / beads.length) % 1); b.visible = vis && p > 0.98 && flow > 0 && redA < 0.5; if (b.visible) b.position.copy(curve.getPoint(u)); beadM.opacity = alpha; }); } };
    resets.push(() => pipe.set(0));
    return pipe;
  }
  const pipes = {
    bank: makePipe([[GC[0] + 3.5, GC[1] - 3.5, GC[2] - 1.5], [-2, 26, 6.5], [4, 22.5, 4.2], [HX0 - 0.3, 21, 3.4]], ORANGE),
    account: makePipe([[GC[0] + 4.4, GC[1] - 1.2, GC[2] - 3], [-1, 30, 4.5], [4, 26.5, 2.6], [HX0 - 0.3, 25, 2.2]], ORANGE),
    relative: makePipe([[GC[0] + 2.6, GC[1] - 4.2, GC[2] - 3.6], [-4, 18, 2.4], [2, 14, 1.4], [HX0 - 0.3, 18.6, 1.2]], '#C98A5A', 0.3),
  };

  // ---- cash bundle (front-left of the house): three paper bricks with a band; can flash red
  const cashG = add(new THREE.Group()); cashG.position.copy(P(5.5, 11, 0)); const cashT = cashTexture();
  const cashMs = []; for (let i = 0; i < 3; i++) { const m = [std('#C9C2A2'), std('#C9C2A2'), std('#ffffff', { map: cashT }), std('#C9C2A2'), std('#C9C2A2'), std('#C9C2A2')]; cashMs.push(...m);
    const b = new THREE.Mesh(new THREE.BoxGeometry(3, 0.7, 1.6), m); b.position.set((i % 2) * 0.3, 0.35 + i * 0.74, (i % 2) * -0.15); b.rotation.y = (i - 1) * 0.1; b.castShadow = b.receiveShadow = true; cashG.add(b); }
  const cashCross = new THREE.Group(); cashG.add(cashCross); const crossM = new THREE.MeshBasicMaterial({ color: RED, toneMapped: false, transparent: true });
  [0.785, -0.785].forEach((r) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.5, 0.5), crossM); bar.rotation.z = r; cashCross.add(bar); }); cashCross.position.set(0.2, 4.2, 0);
  cashG.scale.setScalar(1.7); const CASH_S = 1.7;
  const cash = { pos: [5.5, 11, 4],
    set(p, redA = 0, cross = 0) { p = clamp(p); cashG.visible = p > 0.01; cashG.scale.setScalar(CASH_S * Math.max(0.001, backOut(p)));
      cashMs.forEach((m) => { m.emissive = m.emissive || new THREE.Color(); m.emissive.set(RED); m.emissiveIntensity = 0.55 * clamp(redA); });
      cashCross.visible = cross > 0.01; cashCross.scale.setScalar(Math.max(0.001, backOut(cross))); crossM.opacity = clamp(cross); } };
  resets.push(() => cash.set(0));

  // ---- bank-record folders (front-right of the house): teal stack that settles one by one
  const recG = add(new THREE.Group()); recG.position.copy(P(24.5, 13, 0)); recG.scale.setScalar(1.5); const fT = folderTexture(); const FH = 0.32;
  const folders = Array.from({ length: 6 }, (_, i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, FH, 4), std('#2C8E86', { roughness: 0.7 })); b.castShadow = b.receiveShadow = true; g.add(b);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.8), new THREE.MeshStandardMaterial(decal({ map: fT, roughness: 0.8 }))); face.rotation.x = -Math.PI / 2; face.position.y = FH / 2 + 0.04; g.add(face);
    g.rotation.y = ((i * 29) % 7 - 3) * 0.04; recG.add(g); return g; });
  const records = { pos: [24.5, 13, 0], top: (n = 6) => [24.5, 13, +(1.5 * n * (FH + 0.05) + 5).toFixed(2)],
    set(p, n = 6) { p = clamp(p); recG.visible = p > 0.01; folders.forEach((g, i) => { const k = i < n ? ease(prog(p, i / n * 0.8, (i + 1) / n * 0.8 + 0.2)) : 0; g.visible = k > 0.01; g.position.y = FH / 2 + i * (FH + 0.05) + (1 - k) * 5; }); } };
  resets.push(() => records.set(0));

  // ---- SAMPLE power-of-attorney board (front-right, on a stand tilted back) + orange band
  const DW = 5.4, DH = 7.2, TILT = 0.16, BZ = 1.0;
  const poaG = add(new THREE.Group()); poaG.position.copy(P(23.5, 7, 0)); poaG.rotation.y = -0.25;
  const standM = std('#6B4A34', { roughness: 0.6 });
  [-1.7, 1.7].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, BZ + 0.4, 1.2), standM); leg.position.set(dx, (BZ + 0.4) / 2, 0.25); leg.castShadow = true; poaG.add(leg); });
  const poaRise = new THREE.Group(); poaG.add(poaRise); const tilt = new THREE.Group(); tilt.position.y = BZ; tilt.rotation.x = -TILT; poaRise.add(tilt);
  const board = new THREE.Mesh(new THREE.BoxGeometry(DW + 0.24, DH + 0.24, 0.16), std('#D6C8B6')); board.position.set(0, DH / 2, -0.1); board.castShadow = true; tilt.add(board);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshStandardMaterial(decal({ map: poaTexture(), roughness: 0.85 }))); face.position.set(0, DH / 2, 0.02); tilt.add(face);
  const bandM = new THREE.MeshBasicMaterial(decal({ map: bandTexture(), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const band = new THREE.Mesh(new THREE.PlaneGeometry(DW * 0.96, DW * 0.96 / 6), bandM); band.position.set(0, DH * 0.46, 0.09); band.rotation.z = -0.06; tilt.add(band);
  const toPlanPoa = (lx, ly) => { const v = new THREE.Vector3(lx, ly, 0.1); poaG.updateMatrixWorld(true); tilt.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };
  const poa = { centre: () => toPlanPoa(0, DH / 2), bandAnchor: () => toPlanPoa(DW * 0.5, DH * 0.46), topAnchor: () => toPlanPoa(0, DH + 0.4),
    set(p, bandA = 0) { p = clamp(p); poaG.visible = p > 0.01; const k = backOut(p); poaRise.position.y = -DH * 1.1 * (1 - Math.min(1, k)); poaRise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k));
      bandM.opacity = clamp(bandA); band.visible = bandA > 0.01; band.scale.setScalar(Math.max(0.001, 0.7 + 0.3 * backOut(bandA))); } };
  resets.push(() => poa.set(0));

  // ---- small desk with a screen (the person you trust in India — shown only as their desk), front-left; dashed line to the globe
  const deskG = add(new THREE.Group()); deskG.position.copy(P(6, 6, 0)); const woodM = std('#9B6A43', { roughness: 0.6 });
  { const top = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 2.6), woodM); top.position.y = 2.5; top.castShadow = top.receiveShadow = true; deskG.add(top);
    [[-1.9, -1.1], [1.9, -1.1], [-1.9, 1.1], [1.9, 1.1]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.4, 0.2), woodM); l.position.set(dx, 1.2, dz); l.castShadow = true; deskG.add(l); });
    const scr = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 0.12), std('#2A1C14', { roughness: 0.4 })); scr.position.set(0, 3.55, -0.5); scr.rotation.x = -0.12; scr.castShadow = true; deskG.add(scr);
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 1.44), new THREE.MeshBasicMaterial(decal({ map: screenTexture(), toneMapped: false }))); sf.position.set(0, 3.55, -0.42); sf.rotation.x = -0.12; deskG.add(sf);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.6, 0.3), std('#2A1C14')); stand.position.set(0, 2.85, -0.55); deskG.add(stand); }
  const dashM = new THREE.MeshBasicMaterial({ color: '#FFF1E4', toneMapped: false, transparent: true });
  const dashCurve = new THREE.QuadraticBezierCurve3(P(GC[0] + 1.5, GC[1] - 4, GC[2] - 2.6), P(-6, 16, 10), P(6, 6, 4.4));
  const dashes = Array.from({ length: 26 }, (_, i) => { const a = i / 26, b = (i + 0.55) / 26; const p0 = dashCurve.getPoint(a), p1 = dashCurve.getPoint(b); const len = p0.distanceTo(p1);
    const m = add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 6), dashM)); m.position.copy(p0).lerp(p1, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); return m; });
  const desk = { pos: [6, 6, 3.6],
    set(p, line = 0) { p = clamp(p); deskG.visible = p > 0.01; deskG.scale.setScalar(Math.max(0.001, backOut(p))); dashes.forEach((d, i) => { d.visible = line > (i + 1) / dashes.length; }); dashM.opacity = 0.9; } };
  resets.push(() => desk.set(0));

  // ---- camera keys (framework format; focus = WL(fx, fy, fz))
  const cams = {
    wide: { s: 12.5, yaw: -0.5, pitch: 0.86, tx: 1010, ty: 600, fx: 6, fy: 22, fz: 4 },        // globe + plot
    plot: { s: 17, yaw: -0.6, pitch: 0.9, tx: 960, ty: 610, fx: 15, fy: 19, fz: 3 },
    house: { s: 26, yaw: -0.5, pitch: 0.96, tx: 1180, ty: 600, fx: 15, fy: 18, fz: 4 },
    pipes: { s: 15, yaw: -0.85, pitch: 0.9, tx: 1120, ty: 620, fx: 4, fy: 22, fz: 4 },
    poa: { s: 52, yaw: -0.42, pitch: 1.1, tx: 1300, ty: 560, fx: 23.5, fy: 7, fz: 4.8 },
    records: { s: 48, yaw: -0.5, pitch: 0.98, tx: 1280, ty: 600, fx: 24.5, fy: 13, fz: 1.6 } };

  const N = { root, W, house, globe, arc, pipes, cash, records, poa, desk, cams, reset() { resets.forEach((f) => f()); } };
  N.reset();
  return N;
}
