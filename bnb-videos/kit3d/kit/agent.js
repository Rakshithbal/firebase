// Y13 agent kit (Dealer Desk): two small houses on the 30×40 plot (a seller's and a buyer's), a generic agent desk with a screen (no people, no logo),
// five stepping stones across the front that light up one by one (role → registration → skills → clients → trust), buyer / seller map pins, a dotted
// link between them through the desk, a blank SAMPLE form board, a SAMPLE agreement sheet that lands on the desk, a locality patch + two road strips,
// a ring of client pins, a referral arc, and a hairline crack decal on one house. No fees, numbers, names or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like khata.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — decals sit ≥ 0.04 ft proud and use polygonOffset.
import * as THREE from 'three';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

function formTexture(title, lines = 6) {
  return tex(768, 1024, (x) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 768, 1024); x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(22, 22, 724, 980);
    x.fillStyle = '#4C4A47'; x.fillRect(22, 22, 724, 150); x.fillStyle = '#fff'; x.font = '800 60px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, 384, 98);
    x.fillStyle = '#7A6656'; x.font = '700 26px Inter, Arial'; x.fillText('SAMPLE  ·  NOT A REAL FORM', 384, 210);
    x.textAlign = 'left'; for (let i = 0; i < lines; i++) { const y = 300 + i * 92; x.fillStyle = '#B9AA98'; x.fillRect(80, y - 12, 150, 22); x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(260, y + 12); x.lineTo(690, y + 12); x.stroke(); }
    x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(80, 920); x.lineTo(360, 920); x.stroke(); x.fillStyle = '#9C8C7C'; x.font = '600 24px Inter, Arial'; x.fillText('Signature', 80, 955);
    x.save(); x.translate(384, 620); x.rotate(-0.62); x.fillStyle = 'rgba(217,58,43,0.15)'; x.font = '800 62px Inter, Arial'; x.textAlign = 'center'; x.fillText('SAMPLE', 0, 0); x.restore(); });
}
function crackTexture() {
  return tex(256, 512, (x) => { x.clearRect(0, 0, 256, 512); x.strokeStyle = 'rgba(70,40,25,0.9)'; x.lineWidth = 5; x.lineJoin = 'round'; x.beginPath(); let px = 120, py = 10; x.moveTo(px, py);
    let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); while (py < 500) { px += (r() - 0.45) * 40; py += 22 + r() * 18; x.lineTo(px, py); } x.stroke();
    x.lineWidth = 3; x.beginPath(); x.moveTo(130, 200); x.lineTo(180, 240); x.lineTo(196, 300); x.stroke(); });
}
function screenTexture() {
  return tex(320, 200, (x) => { x.fillStyle = '#2A1C14'; x.fillRect(0, 0, 320, 200); x.fillStyle = '#F4DCC0'; x.fillRect(16, 16, 288, 168);
    for (let i = 0; i < 3; i++) { x.fillStyle = ['#E9B98A', '#D9A274', '#C9AE8E'][i]; x.fillRect(30 + i * 92, 30, 80, 60); } x.strokeStyle = '#B9AA98'; x.lineWidth = 6; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(30, 116 + i * 22); x.lineTo(i === 2 ? 180 : 290, 116 + i * 22); x.stroke(); } });
}

export function buildAgent(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];
  const plasterM = std('#F4E6D4', { roughness: 0.85 }), trimM = std('#B5714A', { roughness: 0.7 }), doorM = std('#7A4A2C', { roughness: 0.6 }), glassM = std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 });

  // ---- two houses (front face at y0); each rises with set(p)
  function makeHouse(x0, x1, y0, y1, h) {
    const g = add(new THREE.Group()); const r = new THREE.Group(); g.add(r);
    box(r, x0, x1, y0, y1, 0, h, plasterM); box(r, x0 - 0.5, x1 + 0.5, y0 - 0.5, y1 + 0.5, h, h + 0.4, trimM);
    [[x0 - 0.5, x1 + 0.5, y0 - 0.5, y0 - 0.15], [x0 - 0.5, x1 + 0.5, y1 + 0.15, y1 + 0.5], [x0 - 0.5, x0 - 0.15, y0 - 0.15, y1 + 0.15], [x1 + 0.15, x1 + 0.5, y0 - 0.15, y1 + 0.15]].forEach(([a, b, c, d]) => box(r, a, b, c, d, h + 0.4, h + 1.1, plasterM));
    const cx = (x0 + x1) / 2; box(r, cx - 1.1, cx + 1.1, y0 - 0.12, y0 + 0.05, 0, 5.8, doorM); box(r, cx - 1.4, cx + 1.4, y0 - 0.2, y0 + 0.05, 5.8, 6.15, trimM);
    [[x0 + 0.8, cx - 1.8], [cx + 1.8, x1 - 0.8]].forEach(([a, b]) => { if (b - a > 0.8) { box(r, a, b, y0 - 0.1, y0 + 0.05, 2.9, 5.2, glassM); box(r, a - 0.2, b + 0.2, y0 - 0.3, y0 + 0.05, 2.6, 2.9, trimM); } });
    box(r, cx - 2, cx + 2, y0 - 1.8, y0, 0, 0.3, trimM);
    const hs = { foot: [x0, y0, x1, y1], roof: [cx, (y0 + y1) / 2, h + 1.1], door: [cx, y0 - 1, 0], pin: [cx, (y0 + y1) / 2, h + 1.6],
      set(p) { p = clamp(p); g.visible = p > 0.01; r.scale.set(1, Math.max(0.001, ease(p)), 1); } };
    resets.push(() => hs.set(0)); return hs;
  }
  const houses = { A: makeHouse(3, 11, 25, 33, 7.5), B: makeHouse(19, 27, 25, 33, 7.5) };

  // ---- crack decal on house B's front wall (0.07 proud + polygonOffset)
  const crackM = new THREE.MeshBasicMaterial(decal({ map: crackTexture(), transparent: true, opacity: 0, depthWrite: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const crack = add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.2), crackM)); crack.position.copy(P(25.6, 25 - 0.07, 4.4));
  const crackObj = { pos: [25.6, 24.9, 4.4], set(a) { crack.visible = a > 0.01; crackM.opacity = clamp(a); } };
  resets.push(() => crackObj.set(0));

  // ---- agent desk (front centre) with a screen; SAMPLE agreement sheet that lands on it; blank SAMPLE form board standing beside it
  const deskG = add(new THREE.Group()); deskG.position.copy(P(15, 15, 0)); const woodM = std('#9B6A43', { roughness: 0.6 });
  { const top = new THREE.Mesh(new THREE.BoxGeometry(6, 0.24, 3.2), woodM); top.position.y = 2.7; top.castShadow = top.receiveShadow = true; deskG.add(top);
    [[-2.7, -1.4], [2.7, -1.4], [-2.7, 1.4], [2.7, 1.4]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.6, 0.22), woodM); l.position.set(dx, 1.3, dz); l.castShadow = true; deskG.add(l); });
    const scr = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.8, 0.14), std('#2A1C14', { roughness: 0.4 })); scr.position.set(-0.8, 3.95, -0.8); scr.rotation.x = -0.1; scr.castShadow = true; deskG.add(scr);
    const sf = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.62), new THREE.MeshBasicMaterial(decal({ map: screenTexture(), toneMapped: false }))); sf.position.set(-0.8, 3.95, -0.72); sf.rotation.x = -0.1; deskG.add(sf);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.3), std('#2A1C14')); stand.position.set(-0.8, 3.1, -0.85); deskG.add(stand);
    const chair = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 1.6), std('#6B4A34')); chair.position.set(0, 1.6, -2.6); chair.castShadow = true; deskG.add(chair);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.8, 0.2), std('#6B4A34')); back.position.set(0, 2.6, -3.35); back.castShadow = true; deskG.add(back); }
  const desk = { pos: [15, 15, 2.8], top: [15, 15, 5.4], set(p) { p = clamp(p); deskG.visible = p > 0.01; deskG.scale.setScalar(Math.max(0.001, backOut(p))); } };
  resets.push(() => desk.set(0));
  const sheetM = new THREE.MeshStandardMaterial(decal({ map: formTexture('AGREEMENT', 5), roughness: 0.85 }));
  const sheetG = add(new THREE.Group()); const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), sheetM); sheet.rotation.x = -Math.PI / 2; sheetG.add(sheet);
  const sheetBack = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.03, 2.0), std('#F3ECE1')); sheetBack.position.y = -0.03; sheetG.add(sheetBack);
  const agreement = { pos: [16.6, 15.3, 2.86], set(p) { p = clamp(p); sheetG.visible = p > 0.01; const k = ease(p); sheetG.position.copy(P(16.6, 15.3, 2.86 + 0.05 + (1 - k) * 4)); sheetG.rotation.y = 0.3 + (1 - k) * 1.2; } };
  resets.push(() => agreement.set(0));
  const formG = add(new THREE.Group()); formG.position.copy(P(10, 13.5, 0)); formG.rotation.y = 0.15; const FW = 4.2, FH = 5.6;
  [-1.4, 1.4].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.3, 1.1), std('#6B4A34')); leg.position.set(dx, 0.65, 0.25); leg.castShadow = true; formG.add(leg); });
  const fRise = new THREE.Group(); formG.add(fRise); const fTilt = new THREE.Group(); fTilt.position.y = 0.9; fTilt.rotation.x = -0.16; fRise.add(fTilt);
  const fBoard = new THREE.Mesh(new THREE.BoxGeometry(FW + 0.2, FH + 0.2, 0.14), std('#D6C8B6')); fBoard.position.set(0, FH / 2, -0.09); fBoard.castShadow = true; fTilt.add(fBoard);
  const fFace = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshStandardMaterial(decal({ map: formTexture('REGISTRATION'), roughness: 0.85 }))); fFace.position.set(0, FH / 2, 0.02); fTilt.add(fFace);
  const form = { top: [10, 13.5, FH + 1.6], set(p) { p = clamp(p); formG.visible = p > 0.01; const k = backOut(p); fRise.position.y = -FH * 1.1 * (1 - Math.min(1, k)); fRise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
  resets.push(() => form.set(0));

  // ---- five stepping stones across the front (orange glow when lit)
  const STONES = [[4.5, 5.5], [9.5, 7.2], [15, 6.0], [20.5, 7.2], [25.5, 5.5]];
  const stoneGeo = new THREE.CylinderGeometry(1.6, 1.75, 0.45, 32);
  const stones = STONES.map(([x, y]) => { const m = std('#E7C9A6', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const s = add(new THREE.Mesh(stoneGeo, m)); s.position.copy(P(x, y, 0.25)); s.castShadow = s.receiveShadow = true; return { s, m }; });
  const steps = { pos: STONES.map(([x, y]) => [x, y, 0.6]),
    set(p, lit = -1, litA = 1) { p = clamp(p); const n = stones.length; stones.forEach(({ s, m }, i) => { const k = backOut(prog(p, i / n * 0.7, i / n * 0.7 + 0.3)); s.visible = k > 0.01; s.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k));
      const on = i === lit ? clamp(litA) : i < lit ? 0.35 : 0; m.color.set('#E7C9A6').lerp(new THREE.Color(ORANGE), on); m.emissiveIntensity = 0.55 * on; }); },
    all(a) { stones.forEach(({ m }) => { m.color.set('#E7C9A6').lerp(new THREE.Color(ORANGE), clamp(a)); m.emissiveIntensity = 0.5 * clamp(a); }); } };
  resets.push(() => steps.set(0));

  // ---- map pins (cone + ball, no faces): seller over house A, buyer over house B; client pins on a ring; extra referral pin
  function makePin(color, s = 1) { const g = add(new THREE.Group()); const m = std(color, { roughness: 0.45 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5 * s, 1.8 * s, 16), m); cone.rotation.x = Math.PI; cone.position.y = 0.9 * s; cone.castShadow = true; g.add(cone);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.85 * s, 20, 14), m); ball.position.y = 2.1 * s; ball.castShadow = true; g.add(ball);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.35 * s, 12, 10), std('#FFF4E6')); dot.position.set(0, 2.1 * s, 0.62 * s); g.add(dot); g.visible = false; return g; }
  const pinA = makePin('#5A2A12'), pinB = makePin('#A8532C');
  pinA.position.copy(P(...houses.A.pin)); pinB.position.copy(P(...houses.B.pin));
  const pins = { seller: houses.A.pin, buyer: houses.B.pin,
    set(a, b) { [[pinA, a], [pinB, b]].forEach(([g, p]) => { p = clamp(p); g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(p))); }); } };
  resets.push(() => pins.set(0, 0));
  const RING = Array.from({ length: 8 }, (_, i) => { const a = -Math.PI * 0.9 + i / 7 * Math.PI * 1.8; return [15 + Math.cos(a) * 8.5, 15 + Math.sin(a) * 6.2]; });
  const ringPins = RING.map(([x, y], i) => { const g = makePin(i % 3 === 0 ? '#A8532C' : '#8C6A52', 0.55); g.position.copy(P(x, y, 0)); return g; });
  const clients = { pos: RING.map(([x, y]) => [x, y, 1.8]),
    set(p, n = 8) { p = clamp(p); ringPins.forEach((g, i) => { const k = i < n ? backOut(prog(p, i / n * 0.8, i / n * 0.8 + 0.2)) : 0; g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k * 0.55) / 0.55); }); } };
  resets.push(() => clients.set(0));

  // ---- dotted links (seller pin → desk → buyer pin) and a referral arc (house A → a new pin at the right edge)
  const dotGeo = new THREE.SphereGeometry(0.16, 10, 8);
  function dotted(pts, color = '#FFF1E4', n = 40) { const curve = new THREE.CatmullRomCurve3(pts.map((q) => P(...q)), false, 'catmullrom', 0.5); const m = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true });
    const dots = Array.from({ length: n }, (_, i) => { const d = add(new THREE.Mesh(dotGeo, m)); d.position.copy(curve.getPoint((i + 0.5) / n)); return d; });
    const o = { at: (u) => { const v = curve.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; }, set(p, a = 1) { p = clamp(p); m.opacity = a; dots.forEach((d, i) => (d.visible = a > 0.01 && p >= (i + 1) / n)); } };
    resets.push(() => o.set(0)); return o; }
  const link = dotted([[7, 29, 10.5], [9, 24, 12], [15, 15, 6.4], [21, 24, 12], [23, 29, 10.5]], '#FFF1E4', 54);
  const refPin = makePin('#A8532C', 0.7); refPin.position.copy(P(28.2, 15, 0));
  const refArc = dotted([[7, 29, 11], [16, 26, 15], [24, 20, 9], [28.2, 15, 3.2]], ORANGE, 40);
  const referral = { set(p) { p = clamp(p); refArc.set(p); const k = backOut(prog(p, 0.85, 1)); refPin.visible = k > 0.01; refPin.scale.setScalar(Math.max(0.001, k)); }, pin: [28.2, 15, 3] };
  resets.push(() => referral.set(0));

  // ---- locality patch (orange, translucent, around house A) + two road strips across the plot (a small map drawing itself)
  const patchM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = add(new THREE.Mesh(new THREE.PlaneGeometry(13, 15), patchM)); patch.rotation.x = -Math.PI / 2; patch.position.copy(P(7, 28.5, 0.05));
  const roadM = std('#B9A48C', { roughness: 0.9 });
  const roadV = add(new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 1), roadM)); const roadH = add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 2.6), roadM)); roadV.receiveShadow = roadH.receiveShadow = true;
  const locality = { patch: [7, 28.5, 0.2], set(a) { patchM.opacity = 0.28 * clamp(a); patch.visible = a > 0.01; },
    roads(p) { p = clamp(p); const a = ease(prog(p, 0, 0.6)), b = ease(prog(p, 0.4, 1)); roadV.visible = a > 0.01; roadV.scale.z = Math.max(0.01, 16 * a); roadV.position.copy(P(15, 21 + 8 * a, 0.09));
      roadH.visible = b > 0.01; roadH.scale.x = Math.max(0.01, 28 * b); roadH.position.copy(P(1 + 14 * b, 21.5, 0.11)); } };
  resets.push(() => { locality.set(0); locality.roads(0); });

  const cams = {
    wide: { s: 15.5, yaw: -0.55, pitch: 0.94, tx: 960, ty: 610, fx: 15, fy: 20, fz: 3 },
    desk: { s: 40, yaw: -0.45, pitch: 1.0, tx: 1260, ty: 600, fx: 14, fy: 15, fz: 3.5 },
    houses: { s: 20, yaw: -0.5, pitch: 0.96, tx: 1150, ty: 640, fx: 15, fy: 24, fz: 4 },
    steps: { s: 22, yaw: -0.45, pitch: 0.92, tx: 1050, ty: 640, fx: 15, fy: 10, fz: 1.5 },
    form: { s: 44, yaw: -0.35, pitch: 1.16, tx: 1280, ty: 540, fx: 11.5, fy: 15, fz: 3.8 },
    houseB: { s: 40, yaw: -0.55, pitch: 0.98, tx: 1250, ty: 620, fx: 23, fy: 26, fz: 4 } };

  const A = { root, W, houses, crack: crackObj, desk, agreement, form, steps, pins, clients, link, referral, locality, cams, reset() { resets.forEach((f) => f()); } };
  A.reset();
  return A;
}
