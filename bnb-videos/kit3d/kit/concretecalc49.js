// Y49 concrete-calculator kit (Concrete calculator — how it works). On the 30×40 tile: a slab poured in timber formwork (back left) and a column inside
// corner battens + clamps (back right). Props for the method, all as 3D objects: a SAMPLE structural drawing board with a "grade · per drawing" callout,
// two grade stands "M20" / "M25" whose recipe rows are blank (the richer one shows a thicker grey cement band, no ratio), floating grade tags that fly from
// the drawing onto the slab and the column, orange tape lines, a translucent wet-volume block that rises out of the slab into the front yard with a larger
// teal dry ghost (no factor), the dry block slicing into three bands (cement / sand / stone) that slide apart into three 3D piles (stone the largest),
// dashed "calculator" ghosts over the piles, a blue water ribbon, unbranded cement bags that stack where the grey pile was, a generic mixer drum, two
// timber measuring boxes vs a loose shovelled heap, a red bucket of extra water that tips and lifts away, a faint crack decal on the slab and a generic
// "BNB CONCRETE CALCULATOR" board. NO numbers anywhere except the grade names M20 / M25: no strengths, ratios, factors, bag counts, water amounts, prices.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like cementcalc34.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — skins/decals stand ≥ 0.04 proud with polygonOffset; battens and clamps sit clear of the column faces.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const CEM = '#8F9399', SAND = '#D8B98A', STONE = '#7A8594', CONC = '#C9C3B8';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
let SEED = 11; const rnd = () => ((SEED = (SEED * 16807) % 2147483647) / 2147483647);
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s, it = '') => (x.font = `${it} 700 ${s}px Cormorant, Georgia`);
const glowM = (c, op = 0.55) => new THREE.MeshStandardMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 0.5, transparent: true, opacity: op, roughness: 0.4, depthWrite: false });

// ---- an unbranded cement bag (copied from cementcalc34.js; lying: x 2.2 wide, y 1.3 deep, z 0.5 high; label "CEMENT · weight: on the bag")
let labelT = null;
function bagLabel() { if (labelT) return labelT; labelT = canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#B9B2A8'; x.fillRect(0, 0, w, h); SEED = 5;
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(255,255,255,${0.05 + rnd() * 0.06})`; x.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 12, 1); }
  x.fillStyle = 'rgba(255,255,255,0.94)'; x.beginPath(); x.roundRect(26, 22, w - 52, h - 44, 22); x.fill(); x.fillStyle = '#3E4A5C'; x.beginPath(); x.roundRect(26, 22, w - 52, 96, [22, 22, 0, 0]); x.fill();
  x.fillStyle = '#fff'; inter(x, 58); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CEMENT', w / 2, 72);
  x.fillStyle = '#5B534C'; inter(x, 30, 700); x.fillText('WEIGHT', w / 2, 168); x.strokeStyle = '#8C8478'; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.roundRect(110, 196, w - 220, 70, 12); x.stroke(); x.setLineDash([]);
  x.fillStyle = '#8C8478'; corm(x, 40, 'italic'); x.fillText('on the bag', w / 2, 233); }).t; return labelT; }
function bagMesh() { const g = new THREE.Group(); const sack = std('#B9B2A8', { roughness: 0.95 });
  const W = 2.2, H = 0.5, D = 1.3; const body = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.2), sack); body.castShadow = true; body.receiveShadow = true; body.position.y = H / 2; g.add(body);
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.94), new THREE.MeshStandardMaterial(decal({ map: bagLabel(), roughness: 0.8 }))); lab.rotation.x = -Math.PI / 2; lab.position.set(0, H + 0.035, 0); g.add(lab);
  return g; }

export function buildConcreteCalc(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const formM = std('#A8774E', { roughness: 0.75 }), padM = std('#B9A58C', { roughness: 0.9 });

  // ---- SLAB (x 3–15, y 23–31): timber formwork; concrete fills inside (top below the board tops); glow tint; faint crack decal on top
  const SX0 = 3, SX1 = 15, SY0 = 23, SY1 = 31, SZT = 1.2, SCT = 1.0;
  const slabG = add(new THREE.Group());
  box(slabG, SX0 - 0.25, SX1 + 0.25, SY0 - 0.25, SY0, 0, SZT, formM); box(slabG, SX0 - 0.25, SX1 + 0.25, SY1, SY1 + 0.25, 0, SZT, formM);
  box(slabG, SX0 - 0.25, SX0, SY0 + 0.01, SY1 - 0.01, 0, SZT - 0.03, formM); box(slabG, SX1, SX1 + 0.25, SY0 + 0.01, SY1 - 0.01, 0, SZT - 0.03, formM);
  const slabM = std(CONC, { roughness: 0.85 }); const concMe = box(slabG, SX0 + 0.02, SX1 - 0.02, SY0 + 0.02, SY1 - 0.02, 0, SCT, slabM);
  const rebarM = std('#5E6670', { roughness: 0.5, metalness: 0.4 }); const rebarG = new THREE.Group(); slabG.add(rebarG);
  for (let i = 0; i < 9; i++) { const x = SX0 + 0.8 + i * 1.3; box(rebarG, x - 0.05, x + 0.05, SY0 + 0.3, SY1 - 0.3, 0.42, 0.52, rebarM); }
  for (let i = 0; i < 6; i++) { const y = SY0 + 0.8 + i * 1.28; box(rebarG, SX0 + 0.3, SX1 - 0.3, y - 0.05, y + 0.05, 0.53, 0.63, rebarM); }
  const crackC = canvasTex(512, 256, (x) => { x.strokeStyle = 'rgba(48,22,18,0.95)'; x.lineWidth = 6; x.lineCap = 'round';
    [[[20, 140], [90, 120], [150, 150], [230, 118], [320, 140], [400, 110], [492, 132]], [[150, 150], [170, 220]], [[320, 140], [338, 60]], [[90, 120], [80, 40]]].forEach((l) => { x.beginPath(); l.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); }); });
  const crackM = new THREE.MeshBasicMaterial(decal({ map: crackC.t, transparent: true, depthWrite: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), crackM); crack.rotation.x = -Math.PI / 2; crack.position.copy(P((SX0 + SX1) / 2, (SY0 + SY1) / 2, SCT + 0.05)); slabG.add(crack);
  const slab = { top: [(SX0 + SX1) / 2, (SY0 + SY1) / 2, 2.2], front: [(SX0 + SX1) / 2, SY0 - 0.4, 1.4], c: [(SX0 + SX1) / 2, (SY0 + SY1) / 2],
    // fill 0..1, glow 0..1 (color tint), crack 0..1, col (glow colour)
    set(fill = 1, glow = 0, cr = 0, col = ORANGE) { fill = clamp(fill); concMe.visible = fill > 0.005; const h = Math.max(0.001, SCT * fill); concMe.scale.y = h / SCT; concMe.position.y = h / 2;
      slabM.color.set(CONC).lerp(new THREE.Color(col), 0.45 * clamp(glow)); slabM.emissive = slabM.emissive || new THREE.Color(); slabM.emissive.set(col); slabM.emissiveIntensity = 0.35 * clamp(glow);
      rebarG.visible = fill < 0.75; crack.visible = cr > 0.01 && fill > 0.95; crackM.opacity = clamp(cr); } };
  R(() => slab.set(1, 0, 0));

  // ---- COLUMN (x 20–22.5, y 25–27.5, height 9) on a footing pad; four corner battens + three clamp frames stand clear of the faces
  const CX0 = 20, CX1 = 22.5, CY0 = 25, CY1 = 27.5, CH = 9;
  const colG = add(new THREE.Group());
  box(colG, CX0 - 1.4, CX1 + 1.4, CY0 - 1.4, CY1 + 1.4, 0, 0.35, padM);
  const colM = std(CONC, { roughness: 0.85 }); const colMe = box(colG, CX0, CX1, CY0, CY1, 0.35, 0.35 + CH, colM);
  const bat = 0.28, off = 0.06;
  [[CX0 - off - bat, CY0 - off - bat], [CX1 + off, CY0 - off - bat], [CX0 - off - bat, CY1 + off], [CX1 + off, CY1 + off]].forEach(([x, y]) => box(colG, x, x + bat, y, y + bat, 0.35, 0.35 + CH - 0.4, formM));
  const clampM = std('#5F6F86', { roughness: 0.5, metalness: 0.3 });
  [1.6, 4.6, 7.6].forEach((z) => { const o = off + bat + 0.03, t = 0.12, hz = 0.16;
    box(colG, CX0 - o - t, CX1 + o + t, CY0 - o - t, CY0 - o, z, z + hz, clampM); box(colG, CX0 - o - t, CX1 + o + t, CY1 + o, CY1 + o + t, z, z + hz, clampM);
    box(colG, CX0 - o - t, CX0 - o, CY0 - o, CY1 + o, z + 0.01, z + hz - 0.01, clampM); box(colG, CX1 + o, CX1 + o + t, CY0 - o, CY1 + o, z + 0.01, z + hz - 0.01, clampM); });
  const column = { top: [(CX0 + CX1) / 2, (CY0 + CY1) / 2, CH + 1.6], mid: [(CX0 + CX1) / 2, CY0 - 0.5, CH / 2], c: [(CX0 + CX1) / 2, (CY0 + CY1) / 2],
    set(fill = 1, glow = 0, col = ORANGE) { fill = clamp(fill); colMe.visible = fill > 0.005; const h = Math.max(0.001, CH * fill); colMe.scale.y = h / CH; colMe.position.y = 0.35 + h / 2;
      colM.color.set(CONC).lerp(new THREE.Color(col), 0.45 * clamp(glow)); colM.emissive = colM.emissive || new THREE.Color(); colM.emissive.set(col); colM.emissiveIntensity = 0.35 * clamp(glow); } };
  R(() => column.set(1, 0));

  // ---- 3D boards: thin rounded slab with a canvas face (0.05 proud + polygonOffset); rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 120), Math.round(h * 120)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: cv.t, emissiveIntensity: o.glow ?? 0.15 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    redraw('init');
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g,
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    R(() => b.set(0)); return b; }
  const tickAt = (x, cx, cy, s = 1, col = TEAL) => { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 2 * s, cy + 12 * s); x.lineTo(cx + 20 * s, cy - 16 * s); x.stroke(); };
  const navyBg = (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#14294A'); g.addColorStop(1, '#0B1A30'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,222,190,0.45)'; x.lineWidth = 4; x.strokeRect(10, 10, w - 20, h - 20); };

  // grade stands: "GRADE" kicker, big grade name, a blank RECIPE (cement / sand / stone rows: bar + "—"); rich = thicker grey band
  function gradeDraw(name, rich) { return (x, w, h, hi = 0) => { navyBg(x, w, h); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#FFB37E'; inter(x, 30); x.fillText('GRADE', w / 2, 62); x.fillStyle = hi ? ORANGE : '#FFFFFF'; corm(x, 170); x.fillText(name, w / 2, 190);
    x.fillStyle = 'rgba(255,255,255,0.2)'; x.fillRect(50, 292, w - 100, 3); x.fillStyle = 'rgba(255,255,255,0.6)'; inter(x, 24, 700); x.fillText('RECIPE', w / 2, 330);
    const rows = [['CEMENT', CEM, rich ? 46 : 22], ['SAND', SAND, 22], ['STONE', STONE, 22]]; let y = 380;
    rows.forEach(([s, c, th]) => { x.textAlign = 'left'; x.fillStyle = '#FFE3CC'; inter(x, 22, 700); x.fillText(s, 50, y + th / 2); x.fillStyle = c; x.beginPath(); x.roundRect(170, y, w - 300, th, th / 2); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.55)'; corm(x, 40); x.textAlign = 'right'; x.fillText('\u2014', w - 50, y + th / 2 + 2); y += th + 34; }); }; }
  const stands = { m20: board(11.2, 15.5, 0.12, 3.6, 4.6, 1.2, gradeDraw('M20', false), { frame: '#2A3B55', glow: 0.35 }), m25: board(17.8, 15.5, -0.12, 3.6, 4.6, 1.2, gradeDraw('M25', true), { frame: '#2A3B55', glow: 0.35 }) };

  // SAMPLE structural drawing board: plan of the slab + column, an orange "GRADE · per drawing" callout on each
  const drawing = board(5.0, 15.0, 0.42, 5.2, 3.8, 1.0, (x, w, h, hi = 0) => { x.fillStyle = '#F4EFE6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(30,60,110,0.12)'; x.lineWidth = 1;
    for (let i = 0; i < w; i += 24) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let i = 0; i < h; i += 24) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
    x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 70); x.fillStyle = '#fff'; inter(x, 26); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('STRUCTURAL DRAWING \u00B7 SAMPLE', 26, 36);
    x.strokeStyle = '#2C4A78'; x.lineWidth = 5; x.strokeRect(50, 120, 300, 200); x.setLineDash([12, 8]); x.lineWidth = 2; x.strokeRect(66, 136, 268, 168); x.setLineDash([]);
    x.fillStyle = '#2C4A78'; x.fillRect(420, 170, 60, 60); x.strokeStyle = '#2C4A78'; x.lineWidth = 3; x.strokeRect(404, 154, 92, 92);
    x.fillStyle = '#2C4A78'; inter(x, 20, 700); x.textAlign = 'center'; x.fillText('SLAB', 200, 228); x.fillText('COLUMN', 450, 276);
    const cal = (cx, cy) => { x.fillStyle = hi ? ORANGE : 'rgba(239,75,6,0.14)'; x.strokeStyle = ORANGE; x.lineWidth = 3; x.beginPath(); x.roundRect(cx - 92, cy - 24, 184, 48, 24); x.fill(); x.stroke();
      x.fillStyle = hi ? '#fff' : '#B23A05'; inter(x, 18); x.fillText('GRADE \u00B7 PER DRAWING', cx, cy + 1); };
    cal(200, 370); cal(w - 140, 370); }, { frame: '#C9BBA6' });

  // floating grade tags (one per element): fly from the drawing onto the slab / column, label "GRADE" + "from your drawing"
  const tagTex = canvasTex(360, 200, (x, w, h) => { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 26); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    inter(x, 44); x.fillText('GRADE', w / 2, 74); corm(x, 40, 'italic'); x.fillText('from your drawing', w / 2, 136); });
  function floatTag(dest) { const g = add(new THREE.Group()); const back = rbox(g, 2.5, 1.45, 0.16, 0.06, std('#FFE3CC', { roughness: 0.6 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.28), new THREE.MeshStandardMaterial(decal({ map: tagTex.t, emissive: new THREE.Color('#fff'), emissiveMap: tagTex.t, emissiveIntensity: 0.3 }))); face.position.z = 0.13; g.add(face);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8), std('#5F6F86')); pin.position.y = -1.3; pin.scale.y = 0.8; g.add(pin);
    const from = [5.0, 15.0, 4.0];
    const o = { at: dest, set(a, k = 1) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; const e = ease(k); const arc = Math.sin(Math.PI * e) * 3;
      g.position.copy(P(lerp(from[0], dest[0], e), lerp(from[1], dest[1], e), lerp(from[2], dest[2], e) + arc)); g.scale.setScalar(Math.max(0.001, 1.5 * backOut(a))); pin.visible = e > 0.9; g.rotation.y = 0.15 * (1 - e); } };
    R(() => o.set(0)); return o; }
  const tags = { slab: floatTag([9, 24.2, 3.0]), column: floatTag([21.25, 23.4, 5.6]) };

  // ---- tape lines (orange bars with end posts) that grow with p
  const tapeM = std(ORANGE, { roughness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 });
  function tape(a, b, w = 0.14) { const g = add(new THREE.Group()); const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); d.normalize();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), tapeM); bar.castShadow = true; g.add(bar); const e0 = new THREE.Mesh(new THREE.BoxGeometry(w * 2.6, w * 0.8, w * 2.6), tapeM), e1 = e0.clone(); g.add(e0, e1);
    g.position.copy(A); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const o = { a, b, mid: a.map((v, i) => (v + b[i]) / 2), set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, L * ease(p)); bar.scale.y = l; bar.position.y = l / 2; e1.position.y = l; } };
    R(() => o.set(0)); return o; }
  const tapes = { sLen: tape([SX0, SY0 - 1.0, 0.1], [SX1, SY0 - 1.0, 0.1]), sWid: tape([SX0 - 1.0, SY0, 0.1], [SX0 - 1.0, SY1, 0.1]), sThk: tape([SX1 + 0.8, SY0 - 0.6, 0], [SX1 + 0.8, SY0 - 0.6, SCT]),
    cW: tape([CX0, CY0 - 1.8, 0.45], [CX1, CY0 - 1.8, 0.45]), cH: tape([CX1 + 1.3, CY0 - 0.8, 0.35], [CX1 + 1.3, CY0 - 0.8, 0.35 + CH]) };

  // ---- wet-volume block (rises out of the slab into the front yard) + a larger teal dry ghost (no factor shown)
  const HOV = [15, 10.5, 3.2], WET0 = [SX1 - SX0 - 0.2, SY1 - SY0 - 0.2, SCT], WET1 = [6.0, 4.0, 1.8], DRYK = [1.14, 1.2, 1.4];
  const volG = add(new THREE.Group()); const wetM = glowM(ORANGE, 0.5); const wet = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), wetM); wet.renderOrder = 4; volG.add(wet);
  const wetE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true })); volG.add(wetE);
  const dryM = glowM(TEAL, 0.16); const dry = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), dryM); dry.renderOrder = 3; volG.add(dry);
  const dryE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#7FE6DC', transparent: true })); volG.add(dryE);
  const volume = { hover: HOV, dryTop: [HOV[0] + WET1[0] * DRYK[0] / 2, HOV[1], HOV[2] + WET1[2] * DRYK[2] / 2 + 0.6], top: [HOV[0], HOV[1], HOV[2] + 2.4],
    // a 0..1 visibility, rise 0..1 (slab → front yard), dry 0..1 (ghost grows), wetA 0..1 (wet block opacity, for the split hand-over)
    set(a, rise = 1, dg = 0, wetA = 1) { a = clamp(a); volG.visible = a > 0.01; if (!volG.visible) return; const k = ease(rise);
      const cx = lerp(slab.c[0], HOV[0], k), cy = lerp(slab.c[1], HOV[1], k), s = [0, 1, 2].map((i) => lerp(WET0[i], WET1[i], k)), cz = lerp(SCT + 0.9, HOV[2], k) + 0.6 * Math.sin(Math.PI * k);
      volG.position.copy(P(cx, cy, cz)); const sc = 0.4 + 0.6 * easeOut(a);
      wet.scale.set(s[0] * sc, s[2] * sc, s[1] * sc); wetE.scale.copy(wet.scale); wetM.opacity = 0.5 * a * clamp(wetA); wetE.material.opacity = a * clamp(wetA); wet.visible = wetE.visible = wetA > 0.01;
      const d = clamp(dg); dry.visible = dryE.visible = d > 0.01; const g = 0.88 + 0.12 * easeOut(d); dry.scale.set(s[0] * DRYK[0] * g * sc, s[2] * DRYK[2] * g * sc, s[1] * DRYK[1] * g * sc); dryE.scale.copy(dry.scale);
      dryM.opacity = 0.18 * d; dryE.material.opacity = d; } };
  R(() => volume.set(0));

  // ---- piles: cement (grey, smooth cone), sand (cone), stone (dark base cone + instanced faceted stones) — stone the largest
  const PILE = [{ x: 8.0, y: 9.5, r: 1.6, h: 1.5, col: CEM }, { x: 14.6, y: 9.5, r: 2.2, h: 1.9, col: SAND }, { x: 21.8, y: 9.5, r: 2.8, h: 2.3, col: STONE }];
  // opening positions: three small piles spread over the slab
  const PILE0 = [[6, 27, 1.1], [9, 27, 1.1], [12.2, 27, 1.1]];
  const coneGeo = (r, h, seed) => { const g = new THREE.ConeGeometry(1, 1, 28, 6); g.translate(0, 0.5, 0); SEED = seed; const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0.02 && y < 0.98) { const k = 1 + (rnd() - 0.5) * 0.12; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y + (rnd() - 0.5) * 0.03); } }
    g.computeVertexNormals(); return g; };
  const pileMats = PILE.map((p) => std(p.col, { roughness: 0.95, flatShading: true }));
  const piles = PILE.map((p, i) => { const g = add(new THREE.Group()); const me = new THREE.Mesh(coneGeo(p.r, p.h, 30 + i), pileMats[i]); me.castShadow = me.receiveShadow = true; g.add(me);
    const ghostM = new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true }); const ghost = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.ConeGeometry(1, 1, 10, 1).translate(0, 0.5, 0)), ghostM); g.add(ghost);
    let stones = null; if (i === 2) { SEED = 77; const N = 70; stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), std('#8994A3', { roughness: 0.7, flatShading: true }), N); stones.castShadow = true; g.add(stones);
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), v = new THREE.Vector3(); const cols = ['#8994A3', '#6F7A89', '#9AA3AE', '#7D8796'];
      for (let k = 0; k < N; k++) { const hh = Math.pow(rnd(), 0.8), rr = (1 - hh) * 0.96 * Math.sqrt(rnd()), a = rnd() * 6.283; v.set(Math.cos(a) * rr, hh * 0.98 + 0.03, Math.sin(a) * rr); e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e);
        const sc = 0.07 + rnd() * 0.05; s.set(sc * 1.2, sc, sc); m.compose(v, q, s); stones.setMatrixAt(k, m); stones.setColorAt(k, new THREE.Color(cols[k % 4])); } }
    return { g, me, ghost, ghostM, stones, p }; });
  const pileSet = { at: (i) => [PILE[i].x, PILE[i].y, PILE[i].h + 0.9], P: PILE,
    // a: [a0,a1,a2] grow 0..1; o.k 0..1 (slab spots → yard), o.ghost 0..1 (dashed "calculator" outlines), o.short 0..1 (stone delivered smaller), o.red [i, k] tint
    set(a, o = {}) { const k = ease(o.k ?? 1); piles.forEach((q, i) => { const ai = clamp(a[i] || 0); const gh = i ? clamp(o.ghost || 0) : 0; q.g.visible = ai > 0.01 || gh > 0.01; if (!q.g.visible) return;
      const p = q.p, s0 = 0.38; const x = lerp(PILE0[i][0], p.x, k), y = lerp(PILE0[i][1], p.y, k), z = lerp(PILE0[i][2], 0, k), sc = lerp(s0, 1, k);
      q.g.position.copy(P(x, y, z)); const sh = i === 2 ? 1 - 0.28 * clamp(o.short || 0) : 1; const g = easeOut(ai) * sc * sh;
      q.me.visible = ai > 0.01; q.me.scale.set(Math.max(0.001, p.r * g), Math.max(0.001, p.h * g), Math.max(0.001, p.r * g)); if (q.stones) { q.stones.visible = q.me.visible; q.stones.scale.copy(q.me.scale); }
      pileMats[i].color.set(p.col); pileMats[i].emissive = pileMats[i].emissive || new THREE.Color(); pileMats[i].emissiveIntensity = 0;
      if (o.glow && o.glow[0] === i) { const gk = clamp(o.glow[1]); pileMats[i].color.lerp(new THREE.Color(o.glow[2] || ORANGE), 0.55 * gk); pileMats[i].emissive.set(o.glow[2] || ORANGE); pileMats[i].emissiveIntensity = 0.15 * gk; }
      q.ghost.visible = gh > 0.01; q.ghost.scale.set(p.r * 1.04 * sc, p.h * 1.04 * sc, p.r * 1.04 * sc); q.ghostM.opacity = 0.85 * gh; q.ghostM.color.set(i === 2 && (o.short || 0) > 0.5 ? ORANGE : '#FFE3CC'); });
      pileSet.gapAt = [PILE[2].x, PILE[2].y, PILE[2].h + 0.6]; } };
  R(() => pileSet.set([0, 0, 0]));

  // ---- the dry block as three bands (cement / sand / stone) that slice apart, slide to the pile spots and shrink as the piles grow
  const FR = [0.2, 0.33, 0.47]; const bandM = [std(CEM, { roughness: 0.8 }), std(SAND, { roughness: 0.9 }), std('#5F6A79', { roughness: 0.8 })];
  const bands = bandM.map((m) => { const me = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.06), m); me.castShadow = me.receiveShadow = true; add(me); return me; });
  const DS = [WET1[0] * DRYK[0], WET1[1] * DRYK[1], WET1[2] * DRYK[2]];
  const split = { at: (i) => { let x = HOV[0] - DS[0] / 2; for (let j = 0; j < i; j++) x += DS[0] * FR[j]; return [x + DS[0] * FR[i] / 2, HOV[1], HOV[2] + DS[2] / 2 + 0.7]; },
    // a 0..1 (bands visible), slice 0..1 (gaps open), apart 0..1 (to the pile spots, down to the ground), shrink 0..1
    set(a, slice = 0, apart = 0, shrink = 0) { a = clamp(a); bands.forEach((me, i) => { me.visible = a > 0.01 && shrink < 0.99; if (!me.visible) return;
      const gap = 0.45 * ease(slice); let x = HOV[0] - DS[0] / 2 - gap; for (let j = 0; j < i; j++) x += DS[0] * FR[j] + gap; const w = DS[0] * FR[i]; const cx = x + w / 2;
      const k = ease(apart), tx = lerp(cx, PILE[i].x, k), ty = lerp(HOV[1], PILE[i].y, k), tz = lerp(HOV[2], 0.5, k) + 1.2 * Math.sin(Math.PI * k);
      const s = 1 - ease(shrink); me.position.copy(P(tx, ty, tz + (DS[2] / 2) * s - 0.5 * k * s)); me.scale.set(Math.max(0.001, w * s * (1 - 0.3 * k)), Math.max(0.001, DS[2] * s), Math.max(0.001, DS[1] * s * (1 - 0.3 * k))); }); } };
  R(() => split.set(0));

  // ---- water ribbon: a thin blue wavy tube; anchors lerp (opening: above the slab; split: behind the piles)
  const curve = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => new THREE.Vector3(-3 + i * 0.75, 0.35 * Math.sin(i * 1.3), 0.4 * Math.cos(i * 0.9))));
  const waterM = new THREE.MeshStandardMaterial({ color: '#4FA3D9', transparent: true, opacity: 0.8, roughness: 0.15, emissive: new THREE.Color('#2A6EA8'), emissiveIntensity: 0.35, depthWrite: false });
  const ribbon = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.16, 10, false), waterM); ribbon.renderOrder = 5; add(ribbon);
  const RIB = { slab: [9, 25.2, 3.0], yard: [15, 13.6, 3.4] };
  const water = { at: (m) => { const a = RIB[m]; return [a[0], a[1], a[2] + 0.8]; },
    set(a, mode = 'yard', sc = 1) { a = clamp(a); ribbon.visible = a > 0.01; if (!ribbon.visible) return; const p = RIB[mode]; ribbon.position.copy(P(p[0], p[1], p[2])); ribbon.scale.set(Math.max(0.001, sc * easeOut(a)), sc, sc); waterM.opacity = 0.8 * a; } };
  R(() => water.set(0));

  // ---- cement bags stacking at the cement pile spot (2 per layer, layers nudged)
  const bagG = add(new THREE.Group()); bagG.position.copy(P(PILE[0].x, PILE[0].y, 0)); const NB = 8, bagsArr = [];
  for (let i = 0; i < NB; i++) { const L = Math.floor(i / 2), j = i % 2; const b = bagMesh(); bagG.add(b); b.userData.home = [(L % 2 ? 0.1 : -0.1), (j - 0.5) * 1.36, L * 0.5]; b.rotation.y = (L % 2 ? 0.04 : -0.04) * (j ? 1 : -1); bagsArr.push(b); }
  const bags = { top: (n) => [PILE[0].x, PILE[0].y, Math.ceil(Math.min(NB, n) / 2) * 0.5 + 1.0],
    set(n = 0) { bagG.visible = n > 0.001; bagsArr.forEach((b, i) => { const q = clamp(n - i); b.visible = q > 0.001; if (!b.visible) return; const h = b.userData.home; b.position.copy(P(h[0], h[1], h[2] + (1 - easeOut(q)) * 3.0)); }); } };
  R(() => bags.set(0));

  // ---- generic mixer drum (no brand): frame, two wheels, tilted drum with spiral bands; rolls in from the right edge
  const MXX = 26.4, MXY = 16.5; const mixG = add(new THREE.Group()); const mixIn = new THREE.Group(); mixG.add(mixIn);
  { const frameM = std('#3E4A5C', { roughness: 0.6, metalness: 0.2 }); const f = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.25, 1.6), frameM); f.position.y = 1.0; f.castShadow = true; mixIn.add(f);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.0, 0.2), frameM); leg.position.set(-1.3, 0.5, 0); mixIn.add(leg);
    const wheelM = std('#22262C', { roughness: 0.9 }); mixG.userData.wheels = [-0.9, 0.9].map((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.3, 20), wheelM); w.rotation.x = Math.PI / 2; w.position.set(1.0, 0.55, z); w.castShadow = true; mixIn.add(w); return w; });
    const pts = [[0.05, 0], [0.9, 0.15], [1.35, 0.8], [1.4, 1.5], [1.15, 2.2], [0.6, 2.75], [0.55, 2.9]].map(([r, y]) => new THREE.Vector2(r, y));
    const drumG = new THREE.Group(); drumG.position.set(0.1, 1.2, 0); drumG.rotation.z = 0.75; mixIn.add(drumG);
    const drumM = std('#D9D2C4', { roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide }); const drum = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), drumM); drum.castShadow = true; drumG.add(drum);
    const bandM2 = std('#2BB3A8', { roughness: 0.5 }); [0.9, 1.6].forEach((y) => { const r = y < 1 ? 1.37 : 1.43; const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 8, 40), bandM2); t.rotation.x = Math.PI / 2; t.position.y = y; drumG.add(t); });
    mixG.userData.drum = drumG; }
  const mixer = { top: [MXX, MXY, 5.0], mouth: [MXX - 1.6, MXY, 3.6],
    set(a, roll = 1) { a = clamp(a); mixG.visible = a > 0.01; if (!mixG.visible) return; const k = easeOut(roll); mixG.position.copy(P(MXX + (1 - k) * 7, MXY, 0)); mixG.rotation.y = Math.PI * 0.08;
      mixG.userData.wheels.forEach((w) => (w.rotation.y = (1 - k) * 12)); mixG.scale.setScalar(Math.max(0.001, a)); mixer.top = [MXX + (1 - k) * 7, MXY, 5.0]; } };
  R(() => mixer.set(0));

  // ---- measuring boxes (two open timber boxes, sand fills level, teal rim) vs a loose shovelled heap (red tint)
  const boxG = add(new THREE.Group()); const MBX = [10.6, 13.6], MBY = 3.6, BS = 2.2, BH = 1.1; const fills = [], rims = [];
  const rimM = std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.0, roughness: 0.5 });
  MBX.forEach((cx) => { const t = 0.14; const x0 = cx - BS / 2, x1 = cx + BS / 2, y0 = MBY - BS / 2, y1 = MBY + BS / 2;
    box(boxG, x0, x1, y0, y0 + t, 0, BH, formM); box(boxG, x0, x1, y1 - t, y1, 0, BH, formM); box(boxG, x0, x0 + t, y0 + t + 0.01, y1 - t - 0.01, 0, BH - 0.02, formM); box(boxG, x1 - t, x1, y0 + t + 0.01, y1 - t - 0.01, 0, BH - 0.02, formM);
    box(boxG, x0 + t, x1 - t, y0 + t, y1 - t, 0, 0.08, formM);
    const f = box(boxG, x0 + t + 0.02, x1 - t - 0.02, y0 + t + 0.02, y1 - t - 0.02, 0.1, BH - 0.06, std(SAND, { roughness: 0.95 })); fills.push(f);
    const rim = new THREE.Group(); boxG.add(rim); const r = 0.2, z0 = BH + 0.01, z1 = BH + 0.09;
    box(rim, x0 - 0.04, x1 + 0.04, y0 - 0.04, y0 + r, z0, z1, rimM, false); box(rim, x0 - 0.04, x1 + 0.04, y1 - r, y1 + 0.04, z0, z1, rimM, false);
    box(rim, x0 - 0.04, x0 + r, y0 + r + 0.01, y1 - r - 0.01, z0, z1, rimM, false); box(rim, x1 - r, x1 + 0.04, y0 + r + 0.01, y1 - r - 0.01, z0, z1, rimM, false); rims.push(rim); });
  const heapM = std(SAND, { roughness: 0.95, flatShading: true }); const heap = new THREE.Mesh(coneGeo(1, 1, 91), heapM); heap.castShadow = heap.receiveShadow = true; add(heap); heap.position.copy(P(18.4, MBY, 0));
  const lumps = []; SEED = 93; for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), heapM); l.scale.y = 0.6; l.castShadow = true; add(l); lumps.push({ l, x: 18.4 + (rnd() - 0.5) * 3.6, y: MBY + (rnd() - 0.5) * 2.4 }); }
  const measure = { boxes: [(MBX[0] + MBX[1]) / 2, MBY, BH + 1.0], heap: [18.4, MBY, 2.2],
    set(a, fill = 1, teal = 0, heapA = 0, red = 0) { a = clamp(a); boxG.visible = a > 0.01; boxG.scale.setScalar(Math.max(0.001, backOut(a)));
      fills.forEach((f) => { const h = Math.max(0.001, (BH - 0.16) * clamp(fill)); f.visible = fill > 0.01; f.scale.y = h / (BH - 0.16); f.position.y = 0.1 + h / 2; });
      rims.forEach((r) => (r.visible = teal > 0.01)); rimM.emissiveIntensity = 0.6 * clamp(teal);
      const h = clamp(heapA) * (a > 0.01 ? 1 : 0); heap.visible = h > 0.01; heap.scale.set(Math.max(0.001, 1.5 * easeOut(h)), Math.max(0.001, 1.25 * easeOut(h)), Math.max(0.001, 1.3 * easeOut(h)));
      heapM.color.set(SAND).lerp(new THREE.Color(RED), 0.85 * clamp(red)); heapM.emissive = heapM.emissive || new THREE.Color(); heapM.emissive.set(RED); heapM.emissiveIntensity = 0.25 * clamp(red);
      lumps.forEach((q, i) => { const k = prog(h, 0.3 + i * 0.1, 0.6 + i * 0.1); q.l.visible = k > 0.01; q.l.position.copy(P(q.x, q.y, 0)); q.l.scale.set(Math.max(0.001, k), 0.6 * Math.max(0.001, k), Math.max(0.001, k)); }); } };
  R(() => measure.set(0));

  // ---- a red bucket of extra water near the mixer: tips toward the drum (stream), then lifts away and turns teal
  const BKX = 23.4, BKY = 14.2; const bkG = add(new THREE.Group()); const bkTilt = new THREE.Group(); bkG.add(bkTilt);
  const bkM = std(RED, { roughness: 0.5, side: THREE.DoubleSide }); const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 1.3, 24, 1, true), bkM); bucket.position.y = 0.65; bucket.castShadow = true; bkTilt.add(bucket);
  const bkBot = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), bkM); bkBot.rotation.x = -Math.PI / 2; bkBot.position.y = 0.02; bkTilt.add(bkBot);
  const bkW = new THREE.Mesh(new THREE.CircleGeometry(0.7, 24), new THREE.MeshStandardMaterial({ color: '#4FA3D9', roughness: 0.1, emissive: new THREE.Color('#2A6EA8'), emissiveIntensity: 0.4 })); bkW.rotation.x = -Math.PI / 2; bkW.position.y = 1.1; bkTilt.add(bkW);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.04, 6, 24, Math.PI), std('#3E4A5C')); handle.position.y = 1.3; bkTilt.add(handle);
  const streamM = new THREE.MeshStandardMaterial({ color: '#4FA3D9', transparent: true, opacity: 0.6, roughness: 0.1, depthWrite: false, emissive: new THREE.Color('#2A6EA8'), emissiveIntensity: 0.3 });
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1, 10), streamM); stream.renderOrder = 5; add(stream);
  const bucketO = { top: [BKX, BKY, 3.0],
    set(a, tip = 0, lift = 0, teal = 0) { a = clamp(a); bkG.visible = a > 0.01; if (!bkG.visible) { stream.visible = false; return; } const L = ease(lift);
      bkG.position.copy(P(BKX - 1.2 * L, BKY - 1.5 * L, 0.0 + 3.2 * L)); bkG.scale.setScalar(Math.max(0.001, backOut(a))); bkTilt.rotation.z = -1.15 * ease(tip) * (1 - L);
      bkTilt.position.y = 1.3 * ease(tip) * (1 - L); bkM.color.set(RED).lerp(new THREE.Color(TEAL), clamp(teal)); bkW.visible = tip < 0.6 || L > 0.5;
      const sp = clamp((tip - 0.5) * 3) * (1 - clamp(L * 3)); stream.visible = sp > 0.02; stream.scale.y = Math.max(0.001, 1.8 * sp); stream.position.copy(P(BKX + 1.3, BKY, 2.0 - 0.9 * sp)); stream.rotation.z = -0.5;
      bucketO.top = [BKX - 1.2 * L, BKY - 1.5 * L, 3.0 + 3.2 * L]; } };
  R(() => bucketO.set(0));

  // ---- generic "BNB CONCRETE CALCULATOR" board: GRADE (from your drawing), SIZE (you enter); results CEMENT / SAND / STONE ("—" → "calculated")
  const calc = board(27.8, 5.0, -0.45, 5.4, 6.0, 1.0, (x, w, h, active = -1, done = 0, res = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 120);
    x.fillStyle = ORANGE; inter(x, 44); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('BNB', 30, 62); x.fillStyle = '#fff'; inter(x, 34); x.fillText('CONCRETE CALCULATOR', 140, 62);
    [['GRADE', 'from your drawing'], ['SIZE', 'you enter']].forEach(([s, v], i) => { const y = 190 + i * 92, on = i === active, ok = i < done; x.fillStyle = on ? ORANGE : ok ? '#1F8F86' : '#4C4A47'; inter(x, 28); x.textAlign = 'left'; x.fillText(s, 30, y);
      x.fillStyle = on ? 'rgba(239,75,6,0.12)' : '#EFE6D8'; x.strokeStyle = on ? ORANGE : ok ? TEAL : '#B9AE9E'; x.lineWidth = on ? 6 : 3; x.beginPath(); x.roundRect(186, y - 30, 420, 60, 10); x.fill(); x.stroke();
      x.fillStyle = on ? '#B23A05' : '#8C8478'; corm(x, 34, 'italic'); x.textAlign = 'center'; x.fillText(v, 396, y + 2); if (ok) tickAt(x, 580, y); });
    x.fillStyle = 'rgba(14,36,64,0.15)'; x.fillRect(24, 352, w - 48, 3);
    [['CEMENT', 'bags', CEM], ['SAND', 'your unit', SAND], ['STONE', 'your unit', STONE]].forEach(([s, u, c], i) => { const y = 410 + i * 84, r = clamp(res * 3 - i * 0.7);
      x.fillStyle = c; x.beginPath(); x.arc(46, y, 14, 0, 7); x.fill(); x.fillStyle = '#0E2440'; inter(x, 28); x.textAlign = 'left'; x.fillText(s, 74, y); x.fillStyle = '#8C8478'; inter(x, 20, 700); x.fillText(u.toUpperCase(), 74 + 150, y + 2);
      x.fillStyle = r > 0.5 ? '#1F8F86' : '#0E2440'; x.beginPath(); x.roundRect(w - 250, y - 30, 220, 60, 12); x.fill(); x.fillStyle = '#fff'; corm(x, 38); x.textAlign = 'center'; x.fillText(r > 0.5 ? 'calculated' : '\u2014', w - 140, y + 2); }); }, { glow: 0.2 });

  const cams = {
    wide: { s: 24, yaw: -0.3, pitch: 1.05, tx: 960, ty: 600, fx: 15, fy: 17, fz: 3 },
    site: { s: 36, yaw: -0.25, pitch: 1.1, tx: 1060, ty: 580, fx: 13, fy: 23, fz: 2.5 },
    slab: { s: 54, yaw: -0.3, pitch: 1.1, tx: 1180, ty: 600, fx: 9, fy: 27, fz: 1.0 },
    column: { s: 50, yaw: 0.3, pitch: 1.0, tx: 1180, ty: 560, fx: 21.25, fy: 26, fz: 4.6 },
    stands: { s: 62, yaw: -0.1, pitch: 1.3, tx: 1200, ty: 560, fx: 14.5, fy: 15.5, fz: 3.4 },
    drawing: { s: 80, yaw: 0.35, pitch: 1.3, tx: 1200, ty: 560, fx: 5.0, fy: 15, fz: 2.9 },
    vol: { s: 40, yaw: -0.2, pitch: 1.18, tx: 1120, ty: 620, fx: 12.5, fy: 18, fz: 3.4 },
    hover: { s: 70, yaw: -0.28, pitch: 1.18, tx: 1180, ty: 600, fx: 15, fy: 10.5, fz: 3.2 },
    piles: { s: 52, yaw: -0.22, pitch: 1.12, tx: 1140, ty: 640, fx: 15, fy: 10.5, fz: 1.4 },
    bags: { s: 86, yaw: -0.35, pitch: 1.12, tx: 1180, ty: 620, fx: 8.2, fy: 9.5, fz: 1.4 },
    mixer: { s: 84, yaw: 0.3, pitch: 1.1, tx: 1200, ty: 600, fx: 26.0, fy: 16.2, fz: 2.2 },
    boxes: { s: 70, yaw: -0.2, pitch: 1.12, tx: 1180, ty: 640, fx: 14.5, fy: 3.8, fz: 1.0 },
    bucket: { s: 46, yaw: 0.2, pitch: 1.08, tx: 1180, ty: 470, fx: 18.5, fy: 18, fz: 2.0 },
    calc: { s: 76, yaw: 0.3, pitch: 1.3, tx: 1220, ty: 540, fx: 27.8, fy: 5.0, fz: 4.0 } };

  const C = { root, W, slab, column, stands, drawing, tags, tapes, volume, piles: pileSet, split, water, bags, mixer, measure, bucket: bucketO, calc, cams,
    at: { SX0, SX1, SY0, SY1, SCT, CX0, CX1, CY0, CY1, CH, HOV },
    reset() { resets.forEach((f) => f()); } };
  C.reset();
  return C;
}
