// Y66 counter kit (Granite or quartz for the kitchen counter · compare by TYPE, never brands). Everything stands on the lifted 30×40 tile.
// BACK (y 21–35.5): an L-shaped KITCHEN COUNTER cut-away: base-cabinet carcasses (bottom, back, ends, partitions) with sand door panels that can fade
// (x-ray), a low cream back wall, a countertop in TWO pieces (piece A = return leg + corner, piece B = long run with a SINK cut-out) joined at a
// movable joint x (jx); a steel basin + tap, a gas hob with two burners + flames, a glowing joint line, a filler bead, support battens (teal) under the
// slab and around the sink cut-out, water splash drops at the sink, a chopping board + knife, four icon medallions (drop · hot pan · vessel · joint).
// FRONT (y 2–16): two SLAB SAMPLES on stands (granite left, quartz right) with 3D name tags; each splits (front half slides forward and turns) to show
// the cut face (granite: interlocking grains · quartz: chips held in a resin binder, binder can glow orange). Turmeric + oil drops (granite: soak, a
// yellow halo + red rim · quartz: bead), a teal sealer film, a wipe cloth, a hot pan (glow + rising heat rings), a pale heat ring mark (quartz),
// two teal trivets. Rows of small tiles (granite: every tile different · quartz: all matching). An EDGE STRIP (sharp bar + rounded bar back to back,
// turns 180°), a heavy steel vessel that taps the edge, chip fragments + a red notch. Boards: "test a sample", "repairable?", the closing checklist.
// NO brands, logos, prices, thicknesses, slab sizes, temperatures, porosity or hardness figures. Every set(...) is pure; call reset() per frame.
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22). Root at W(0,0,0); a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#3E8EDB', TURMERIC = '#E9A40F', OIL = '#C7861C';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const rnd = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
function flat(parent, w, d, x, y, z, mat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.copy(P(x, y, z)); m.renderOrder = 2; parent.add(m); return m; }
// a point on an arc from a to b (plan coords) with height h at the middle
export const arc = (a, b, u, h) => { u = clamp(u); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u + h * Math.sin(Math.PI * u)]; };

// ---------- stone textures
// granite top: a light grey speckle with black, white and warm grains (seed = a different stone each time; light = lighter stone)
function graniteTop(x, w, h, seed = 11, light = 0) { const r = rnd(seed); const base = light ? '#CFCBC4' : '#A9A39B'; x.fillStyle = base; x.fillRect(0, 0, w, h);
  const cols = light ? ['#8C8780', '#EDEAE4', '#B7A596', '#6F6A64', '#F7F4EF'] : ['#2E2C2B', '#E4E0DA', '#8D7466', '#5A5653', '#C9C3BA'];
  const n = Math.round(w * h / 60); for (let i = 0; i < n; i++) { x.fillStyle = cols[Math.floor(r() * cols.length)]; const px = r() * w, py = r() * h, s = 1.2 + r() * (i % 9 ? 3.2 : 7);
    x.beginPath(); x.moveTo(px, py - s); x.lineTo(px + s * (0.6 + r()), py - s * 0.2); x.lineTo(px + s * 0.3, py + s); x.lineTo(px - s * (0.5 + r()), py + s * 0.4); x.closePath(); x.fill(); }
  for (let k = 0; k < 3; k++) { x.strokeStyle = 'rgba(255,255,255,0.10)'; x.lineWidth = 6 + r() * 10; x.beginPath(); x.moveTo(0, r() * h); x.bezierCurveTo(w * 0.3, r() * h, w * 0.6, r() * h, w, r() * h); x.stroke(); } }
// quartz top: even cream with fine, uniform chips
function quartzTop(x, w, h) { const r = rnd(5); x.fillStyle = '#E6DED0'; x.fillRect(0, 0, w, h); const n = Math.round(w * h / 45);
  for (let i = 0; i < n; i++) { x.fillStyle = ['#C4B9A8', '#FAF7F1', '#ADA291', '#D8CEBF'][i % 4]; const px = r() * w, py = r() * h, s = 1.5 + r() * 2.2; x.fillRect(px, py, s, s); } }
// granite cut face: interlocking grains (nearest-seed cells with dark borders)
function graniteCut(x, w, h, seed, o = {}) { const sw = 240, sh = Math.round(240 * h / w); const seeds = []; const r = rnd(seed); for (let i = 0; i < 70; i++) seeds.push([r() * sw, r() * sh, ['#2E2C2B', '#D8D3CC', '#8D7466', '#5A5653', '#B8B1A8', '#EFEBE5'][i % 6]]);
  const img = x.createImageData(sw, sh); const id = new Int16Array(sw * sh);
  for (let py = 0; py < sh; py++) for (let px = 0; px < sw; px++) { let b = 0, bd = 1e9; for (let i = 0; i < seeds.length; i++) { const dx = px - seeds[i][0], dy = (py - seeds[i][1]) * 1.3, d = dx * dx + dy * dy; if (d < bd) { bd = d; b = i; } } id[py * sw + px] = b; }
  for (let py = 0; py < sh; py++) for (let px = 0; px < sw; px++) { const k = py * sw + px, c = new THREE.Color(seeds[id[k]][2]); const edge = (px < sw - 1 && id[k + 1] !== id[k]) || (py < sh - 1 && id[k + sw] !== id[k]);
    const f = edge ? 0.35 : 1; img.data[k * 4] = c.r * 255 * f; img.data[k * 4 + 1] = c.g * 255 * f; img.data[k * 4 + 2] = c.b * 255 * f; img.data[k * 4 + 3] = 255; }
  const tmp = document.createElement('canvas'); tmp.width = sw; tmp.height = sh; tmp.getContext('2d').putImageData(img, 0, 0); x.imageSmoothingEnabled = false; x.drawImage(tmp, 0, 0, w, h); x.imageSmoothingEnabled = true;
  x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, w, h * 0.05);
  if (o.glow > 0) { x.strokeStyle = `rgba(43,179,168,${o.glow})`; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); } }
// quartz cut face: angular chips held in a resin binder (binder glows orange with o.binder)
function quartzCut(x, w, h, o = {}) { const r = rnd(23); const b = clamp(o.binder || 0); const base = new THREE.Color('#E8DCC6').lerp(new THREE.Color('#F08A4E'), 0.75 * b);
  x.fillStyle = '#' + base.getHexString(); x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const px = r() * w, py = r() * h, s = 5 + r() * 13; x.fillStyle = ['#FBFAF7', '#D6D2CB', '#BDB7AE', '#F1EEE8'][i % 4];
    x.beginPath(); const n = 4 + (i % 3); for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + r() * 0.8, rr = s * (0.55 + r() * 0.5); k ? x.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * 0.8) : x.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr * 0.8); } x.closePath(); x.fill();
    x.strokeStyle = 'rgba(120,110,95,0.45)'; x.lineWidth = 1.5; x.stroke(); }
  if (b > 0) { x.strokeStyle = `rgba(239,75,6,${b})`; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); } }

export function buildCounter(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22;
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  const CREAM = std('#F1E4D0', { roughness: 0.9 }), SANDM = std('#C9B89C', { roughness: 0.9 }), DOOR = '#C79A6B', STEEL = std('#BCC6D0', { roughness: 0.3, metalness: 0.6 }), DARK = std('#2C3340', { roughness: 0.5, metalness: 0.3 });
  const tealGlow = std(TEAL, { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.0 });

  // =============== KITCHEN COUNTER (back)
  const CB = 21.2, CF = 31.4, CX0 = 4.0, CX1 = 26.0, CBK = 35.2, RX1 = 7.6;   // return leg y CB..CF (front face x = RX1), long run x CX0..CX1 (front face y = CF), back y = CBK
  const CT = ZT + 3.2, TTK = 0.42;                                           // top underside, top thickness (exaggerated)
  // floor pad under the kitchen + low back walls
  box(root, 3.0, 27.2, 19.8, 36.4, ZT + 0.004, ZT + 0.2, SANDM);
  box(root, 3.2, 26.8, CBK + 0.1, CBK + 0.55, ZT + 0.204, CT + 2.6, CREAM); box(root, 3.2, 3.65, 20.4, CBK + 0.09, ZT + 0.204, CT + 2.6, CREAM);
  // carcasses: bottom, back, ends, partitions (open fronts, covered by doors)
  const carM = std('#EFE3D1', { roughness: 0.85 }), Z0 = ZT + 0.2;
  const supports = [];   // partitions + battens that light teal
  box(root, CX0, CX1, CF, CBK, Z0 + 0.004, Z0 + 0.55, carM); box(root, CX0, RX1, CB, CF - 0.01, Z0 + 0.004, Z0 + 0.55, carM);   // plinths
  box(root, CX0, CX1, CBK - 0.2, CBK, Z0 + 0.56, CT - 0.02, carM); box(root, CX0, CX0 + 0.2, CB, CBK - 0.21, Z0 + 0.56, CT - 0.02, carM);
  box(root, CX1 - 0.22, CX1, CF + 0.02, CBK - 0.21, Z0 + 0.56, CT - 0.02, carM); box(root, CX0 + 0.21, RX1, CB, CB + 0.22, Z0 + 0.56, CT - 0.02, carM);
  const partM = std('#E6D8C3', { roughness: 0.85, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  [10.6, 15.4, 19.4, 23.6].forEach((x) => supports.push(box(root, x - 0.1, x + 0.1, CF + 0.3, CBK - 0.21, Z0 + 0.56, CT - 0.03, partM)));
  supports.push(box(root, CX0 + 0.21, RX1 - 0.3, 26.2, 26.4, Z0 + 0.56, CT - 0.03, partM));
  // battens right under the top (front + back rails, and a frame around the sink cut-out)
  const batM = std('#D8C8AE', { roughness: 0.8, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const SK = { x0: 19.8, x1: 23.2, y0: 32.0, y1: 34.4 };
  [[CX0 + 0.21, CX1 - 0.23, CF + 0.05, CF + 0.35], [CX0 + 0.21, CX1 - 0.23, CBK - 0.55, CBK - 0.25], [RX1 - 0.35, RX1 - 0.05, CB + 0.23, CF + 0.04]].forEach(([a, b, c, d]) => supports.push(box(root, a, b, c, d, CT - 0.32, CT - 0.02, batM)));
  const sinkFrame = [[SK.x0 - 0.45, SK.x0 - 0.15, CF + 0.36, CBK - 0.56], [SK.x1 + 0.15, SK.x1 + 0.45, CF + 0.36, CBK - 0.56]].map(([a, b, c, d]) => box(root, a, b, c, d, CT - 0.34, CT - 0.02, batM));
  // doors (sand panels 0.08 proud of the carcass fronts) — fade for the x-ray
  const doorM = std(DOOR, { roughness: 0.6, transparent: true, opacity: 1 }), knobM = std('#5A3A22', { roughness: 0.5, transparent: true });
  const doors = [];
  [[CX0 + 3.7, 10.5], [10.7, 15.3], [15.5, 19.3], [19.5, 23.5], [23.7, CX1 - 0.05]].forEach(([a, b]) => { doors.push(box(root, a + 0.05, b - 0.05, CF - 0.1, CF - 0.02, Z0 + 0.62, CT - 0.08, doorM)); doors.push(box(root, b - 0.6, b - 0.35, CF - 0.24, CF - 0.1, CT - 0.9, CT - 0.55, knobM, false)); });
  [[CB + 0.1, 26.1], [26.5, CF - 0.1]].forEach(([a, b]) => { doors.push(box(root, RX1 + 0.02, RX1 + 0.1, a + 0.05, b - 0.05, Z0 + 0.62, CT - 0.08, doorM)); doors.push(box(root, RX1 + 0.1, RX1 + 0.24, b - 0.6, b - 0.35, CT - 0.9, CT - 0.55, knobM, false)); });
  // countertop: two extruded pieces (world-size UVs so the stone pattern is continuous), joint at jx; cache geometries by jx
  const topCv = canvasTex(1024, 1024, (x, w, h) => graniteTop(x, w, h, 17)); const qCv = canvasTex(1024, 1024, (x, w, h) => quartzTop(x, w, h));
  [topCv, qCv].forEach((c) => { c.t.wrapS = c.t.wrapT = THREE.RepeatWrapping; c.t.repeat.set(1 / 7, 1 / 7); });
  const topM = std('#FFFFFF', { map: topCv.t, roughness: 0.22, metalness: 0.04 });
  const shapeGeo = (pts, hole) => { const s = new THREE.Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
    if (hole) { const h = new THREE.Path(); h.moveTo(hole[0], hole[1]); h.lineTo(hole[0], hole[3]); h.lineTo(hole[2], hole[3]); h.lineTo(hole[2], hole[1]); h.closePath(); s.holes.push(h); }
    const g = new THREE.ExtrudeGeometry(s, { depth: TTK, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2, curveSegments: 4 }); return g; };
  const TY0 = CF - 0.22, TX1 = RX1 + 0.22, TB = CBK + 0.06, TL = CX0 - 0.1, TR = CX1 + 0.2, TF = CB - 0.2;
  const gA = new Map(), gB = new Map();
  const geoA = (jx) => { const k = jx.toFixed(1); if (!gA.has(k)) gA.set(k, shapeGeo(jx <= TX1 + 0.05 ? [[TL, TF], [TX1, TF], [TX1, TB], [TL, TB]] : [[TL, TF], [TX1, TF], [TX1, TY0], [jx, TY0], [jx, TB], [TL, TB]])); return gA.get(k); };
  const geoB = (jx) => { const k = jx.toFixed(1); if (!gB.has(k)) gB.set(k, shapeGeo([[jx + 0.06, TY0], [TR, TY0], [TR, TB], [jx + 0.06, TB]], [SK.x0, SK.y0, SK.x1, SK.y1])); return gB.get(k); };
  const mk = () => { const m = new THREE.Mesh(geoA(TX1), topM); m.rotation.x = -Math.PI / 2; m.castShadow = m.receiveShadow = true; root.add(m); return m; };
  const pieceA = mk(), pieceB = mk(); pieceB.geometry = geoB(TX1);
  const TOPZ = CT + TTK + 0.04;   // top surface (incl. bevel)
  // joint line glow + filler bead
  const jlM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }));
  const jline = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 1), jlM); jline.renderOrder = 3; root.add(jline);
  const filM = std('#A9A39B', { map: topCv.t, roughness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const filler = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), filM); root.add(filler);
  // sink basin + tap
  const sinkG = add(new THREE.Group()); const ins = 0.03;
  box(sinkG, SK.x0 + ins, SK.x1 - ins, SK.y0 + ins, SK.y1 - ins, CT - 1.0, CT - 0.9, STEEL);
  [[SK.x0 + ins, SK.x0 + ins + 0.08, SK.y0 + ins, SK.y1 - ins], [SK.x1 - ins - 0.08, SK.x1 - ins, SK.y0 + ins, SK.y1 - ins], [SK.x0 + ins + 0.09, SK.x1 - ins - 0.09, SK.y0 + ins, SK.y0 + ins + 0.08], [SK.x0 + ins + 0.09, SK.x1 - ins - 0.09, SK.y1 - ins - 0.08, SK.y1 - ins]]
    .forEach(([a, b, c, d]) => box(sinkG, a, b, c, d, CT - 0.9, CT + TTK - 0.02, STEEL));
  { const tp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.6, 12), STEEL); tp.position.copy(P((SK.x0 + SK.x1) / 2, SK.y1 + 0.5, TOPZ + 0.8)); tp.castShadow = true; sinkG.add(tp);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 10), STEEL); sp.rotation.x = Math.PI / 2; sp.position.copy(P((SK.x0 + SK.x1) / 2, SK.y1 - 0.0, TOPZ + 1.55)); sinkG.add(sp); }
  // gas hob with two burners + flames (sits on piece B)
  const HB = { x0: 11.6, x1: 15.6, y0: 32.0, y1: 34.5 };
  const hob = add(new THREE.Group()); box(hob, HB.x0, HB.x1, HB.y0, HB.y1, TOPZ + 0.004, TOPZ + 0.32, DARK);
  const burners = [12.6, 14.6].map((x) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.14, 20), std('#1A1D22', { roughness: 0.4, metalness: 0.5 })); b.position.copy(P(x, 33.25, TOPZ + 0.4)); hob.add(b);
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.55, 14, 1, true), new THREE.MeshBasicMaterial({ color: '#FF8A2A', transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false })); f.position.copy(P(x, 33.25, TOPZ + 0.72)); hob.add(f); return f; });
  [12.2, 15.0].forEach((x) => box(hob, x - 0.12, x + 0.12, HB.y0 - 0.02, HB.y0 + 0.1, TOPZ + 0.08, TOPZ + 0.24, STEEL, false));
  // water splash drops near the sink
  const splM = new THREE.MeshBasicMaterial({ color: WATER, transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false });
  const splash = Array.from({ length: 10 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), splM); b.visible = false; b.renderOrder = 9; root.add(b); return b; });
  // chopping board + knife (on the long run, left of the hob)
  const boardG = add(new THREE.Group()); rbox(boardG, 3.0, 0.22, 2.0, 0.08, std('#B9854F', { roughness: 0.75 })).position.set(0, 0.11, 0);
  const knife = add(new THREE.Group(), boardG); box(knife, -1.0, 0.6, -0.08, 0.08, 0.24, 0.3, STEEL); box(knife, 0.6, 1.5, -0.1, 0.1, 0.22, 0.34, std('#3A2A20'));
  knife.position.set(0, 0, 0.3); knife.rotation.y = 0.3;
  const boardAt = [9.0, 33.2, TOPZ + 0.004];
  // icon medallions (opening): drop · hot pan · vessel · joint
  const iconDraw = (k) => (x, w, h) => { x.fillStyle = '#FBF6EE'; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 4, 0, 7); x.fill(); x.lineWidth = 12; x.strokeStyle = ORANGE; x.stroke(); const c = w / 2;
    x.lineCap = 'round'; x.lineJoin = 'round';
    if (k === 0) { x.fillStyle = TURMERIC; x.beginPath(); x.moveTo(c, 46); x.bezierCurveTo(c + 60, 120, c + 52, 190, c, 190); x.bezierCurveTo(c - 52, 190, c - 60, 120, c, 46); x.fill(); }
    if (k === 1) { x.fillStyle = '#2C3340'; x.beginPath(); x.ellipse(c - 14, 150, 62, 24, 0, 0, 7); x.fill(); x.fillRect(c + 30, 142, 66, 14); x.strokeStyle = RED; x.lineWidth = 8; [-40, -12, 16].forEach((d) => { x.beginPath(); x.moveTo(c + d, 112); x.bezierCurveTo(c + d - 14, 96, c + d + 14, 84, c + d, 62); x.stroke(); }); }
    if (k === 2) { x.fillStyle = '#8E9AA8'; x.beginPath(); x.moveTo(c - 56, 92); x.lineTo(c + 56, 92); x.lineTo(c + 46, 180); x.lineTo(c - 46, 180); x.closePath(); x.fill(); x.fillStyle = '#5F6B7A'; x.fillRect(c - 64, 80, 128, 16); }
    if (k === 3) { x.fillStyle = '#A9A39B'; x.fillRect(c - 78, 96, 74, 60); x.fillRect(c + 4, 96, 74, 60); x.strokeStyle = ORANGE; x.lineWidth = 8; x.beginPath(); x.moveTo(c, 80); x.lineTo(c, 172); x.stroke(); } };
  const icons = [0, 1, 2, 3].map((k) => { const cv = canvasTex(256, 256, iconDraw(k)); const g = add(new THREE.Group()); const at = [10 + k * 4.5, 27.6, TOPZ + 3.6]; g.position.copy(P(...at));
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.24, 40), std('#D6CCBE', { roughness: 0.7 })); rim.rotation.x = Math.PI / 2; rim.castShadow = true; g.add(rim);
    const face = new THREE.Mesh(new THREE.CircleGeometry(1.58, 40), new THREE.MeshBasicMaterial(decal({ map: cv.t, toneMapped: false }))); face.position.z = 0.13; g.add(face);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 5.8, 8), std('#5F6F86')); post.position.y = -4.1; g.add(post);
    return { g, at, set(a, t = 0) { g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, backOut(a))); g.position.copy(P(at[0], at[1], at[2] + 0.15 * Math.sin(t * 2 + k))); } }; });
  R(() => icons.forEach((i) => i.set(0)));
  const counter = { jx: TX1,
    set(o = {}) { const jx = o.jx ?? TX1; pieceA.geometry = geoA(jx); pieceB.geometry = geoB(jx);
      const da = o.dropA ?? 0, db = o.dropB ?? 0;
      pieceA.position.y = CT + 5 * ease(da); pieceB.position.y = CT + 5 * ease(db); hob.position.y = 5 * ease(db); sinkG.position.y = 0;
      topM.map = o.quartz ? qCv.t : topCv.t; filM.map = topM.map; filM.color.set(o.quartz ? '#EDE6DA' : '#FFFFFF');
      const jl = clamp(o.jline || 0); jline.visible = jl > 0.01; jlM.opacity = 0.95 * jl; jlM.color.set(o.jcol || RED); jline.scale.set(0.16, 1, TB - TY0 - 0.1); jline.position.copy(P(jx + 0.03, (TY0 + TB) / 2, TOPZ + 0.05 + 5 * ease(db)));
      const fl = clamp(o.filler || 0); filler.visible = fl > 0.01; filler.scale.set(0.24, 0.06, Math.max(0.01, (TB - TY0 - 0.1) * ease(fl))); filler.position.copy(P(jx + 0.03, TY0 + 0.05 + (TB - TY0 - 0.1) * ease(fl) / 2, TOPZ + 0.02)); filM.emissiveIntensity = 1.0 * clamp(o.fillerGlow || 0);
      const dv = 1 - clamp(o.xray || 0); doorM.opacity = Math.max(0.0, dv); knobM.opacity = dv; doors.forEach((d) => (d.visible = dv > 0.02)); doorM.depthWrite = dv > 0.98;
      const sp = clamp(o.support || 0); partM.emissiveIntensity = 0.8 * sp; batM.emissiveIntensity = 0.9 * sp; batM.color.set(sp > 0.05 ? '#9FE3DC' : '#D8C8AE'); partM.color.set(sp > 0.05 ? '#BFEDE8' : '#E6D8C3');
      burners.forEach((f, i) => { const fa = clamp(o.flame || 0); f.visible = fa > 0.01; f.scale.set(1, Math.max(0.01, fa * (0.9 + 0.15 * Math.sin((o.t || 0) * 13 + i * 2))), 1); });
      const sa = clamp(o.splash || 0); splash.forEach((b, i) => { b.visible = sa > 0.01; if (!b.visible) return; const ph = (((o.t || 0) * 0.9 + i / splash.length) % 1); const an = i * 2.4;
        b.position.copy(P(SK.x0 - 0.3 + Math.cos(an) * 0.6 * ph - 0.3 * ph, (SK.y0 + SK.y1) / 2 + Math.sin(an) * 1.2 * ph, TOPZ + 0.2 + 2.2 * ph * (1 - ph) * 2)); b.scale.setScalar(Math.max(0.01, sa * (1 - ph * 0.5))); });
      const cb = clamp(o.board || 0); boardG.visible = cb > 0.01; boardG.position.copy(P(boardAt[0] - 4 * (1 - ease(cb)), boardAt[1], boardAt[2])); knife.position.set(0.2 * Math.sin((o.t || 0) * 5) * cb, 0, 0.3); },
    jRed: SK.x0 - 0.5, jTeal: TX1, sinkAt: [(SK.x0 + SK.x1) / 2, (SK.y0 + SK.y1) / 2, TOPZ + 0.3], hobAt: [13.6, 33.25, TOPZ + 0.5], jointAt: (jx) => [jx, TY0 + 0.6, TOPZ + 0.1],
    cornerAt: [TX1 - 1.6, 33, TOPZ], supportAt: [(SK.x0 + SK.x1) / 2, CF + 0.3, CT - 0.3], underAt: [15, CF + 0.2, CT - 1.2], TOPZ, CT, SK };
  R(() => counter.set({}));

  // =============== SLAB SAMPLES (front)
  const SX = [9.2, 20.8], SYC = 8.4, SW = 6.4, SD = 5, TT = 1.0, PZ = ZT + 1.6;
  const samples = SX.map((cx, kind) => {
    const g = add(new THREE.Group()); const plinthM = std('#8A97A8', { roughness: 0.8 });
    box(g, cx - SW / 2 - 0.5, cx + SW / 2 + 0.5, SYC - SD / 2 - 4.4, SYC + SD / 2 + 0.5, ZT + 0.004, ZT + 0.3, std('#6E7D91', { roughness: 0.8 }));
    box(g, cx - SW / 2 - 0.2, cx + SW / 2 + 0.2, SYC - SD / 2 - 4.2, SYC + SD / 2 + 0.2, ZT + 0.304, PZ, plinthM);
    const cv = canvasTex(720, 144); const cutM = new THREE.MeshStandardMaterial({ map: cv.t, roughness: 0.6 }); let key = null;
    const redraw = (k, o) => { if (k === key) return; key = k; if (kind === 0) graniteCut(cv.x, 720, 144, 41, o); else quartzCut(cv.x, 720, 144, o); cv.t.needsUpdate = true; }; redraw('i', {});
    const tc = canvasTex(512, 400, (x, w, h) => (kind ? quartzTop(x, w, h) : graniteTop(x, w, h, 29, 1)));
    const tM = std('#FFFFFF', { map: tc.t, roughness: 0.2, metalness: 0.04 }); const sideM = kind ? std('#E4DCCD', { roughness: 0.35 }) : std('#B4AEA6', { roughness: 0.35 });
    const mats = [cutM, cutM, tM, sideM, cutM, cutM], halfD = SD / 2;
    const back = new THREE.Group(); g.add(back); box(back, cx - SW / 2, cx + SW / 2, SYC, SYC + halfD, PZ + 0.004, PZ + TT, mats);
    const front = new THREE.Group(); g.add(front); const FC = P(cx, SYC - halfD / 2, 0); front.position.copy(FC); const frontIn = new THREE.Group(); front.add(frontIn); frontIn.position.copy(FC).multiplyScalar(-1);
    box(frontIn, cx - SW / 2, cx + SW / 2, SYC - halfD, SYC - 0.01, PZ + 0.004, PZ + TT, mats);
    const TZ = PZ + TT;   // top surface
    // drops (turmeric + oil), on the back half (they stay when the sample splits)
    const dT = new THREE.Mesh(new THREE.SphereGeometry(0.48, 22, 14), std(TURMERIC, { roughness: 0.35, emissive: new THREE.Color('#8A5A00'), emissiveIntensity: 0.35 }));
    const dO = new THREE.Mesh(new THREE.SphereGeometry(0.48, 22, 14), std(OIL, { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85, emissive: new THREE.Color('#5A3A00'), emissiveIntensity: 0.3 }));
    [dT, dO].forEach((d) => { d.castShadow = true; back.add(d); }); const DP = [[cx - 1.3, SYC + 1.3], [cx + 1.3, SYC + 1.2]];
    // stain halo (granite) + red rim
    const haloC = canvasTex(256, 256, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(214,150,10,0.95)'); gr.addColorStop(0.6, 'rgba(226,170,40,0.55)'); gr.addColorStop(1, 'rgba(226,170,40,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const haloM = new THREE.MeshBasicMaterial(decal({ map: haloC.t, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const halo = flat(back, 3.6, 3.6, DP[0][0], DP[0][1], TZ + 0.045, haloM);
    const rimM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const rim = new THREE.Mesh(new THREE.RingGeometry(1.62, 1.78, 40), rimM); rim.rotation.x = -Math.PI / 2; rim.position.copy(P(DP[0][0], DP[0][1], TZ + 0.06)); rim.renderOrder = 3; back.add(rim);
    // sealer film (teal, sweeps across), heat ring mark (quartz), heat glow disc
    const sealM = new THREE.MeshStandardMaterial(decal({ color: '#7FE0D6', transparent: true, opacity: 0, roughness: 0.05, depthWrite: false, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }));
    const seal = flat(back, SW - 0.2, halfD - 0.15, cx, SYC + halfD / 2, TZ + 0.05, sealM);
    const markM = new THREE.MeshBasicMaterial(decal({ color: '#FFF6DE', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const MK = [cx, SYC + 1.25];
    const mark = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.35, 40), markM); mark.rotation.x = -Math.PI / 2; mark.position.copy(P(MK[0], MK[1], TZ + 0.05)); mark.renderOrder = 3; back.add(mark);
    const mrimM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const mrim = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.58, 40), mrimM); mrim.rotation.x = -Math.PI / 2; mrim.position.copy(P(MK[0], MK[1], TZ + 0.065)); mrim.renderOrder = 3; back.add(mrim);
    const hotM = new THREE.MeshBasicMaterial(decal({ color: '#FFA030', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
    const hot = new THREE.Mesh(new THREE.CircleGeometry(1.5, 36), hotM); hot.rotation.x = -Math.PI / 2; hot.position.copy(P(MK[0], MK[1], TZ + 0.075)); hot.renderOrder = 3; back.add(hot);
    // name tag board behind the sample (3D)
    const tag = canvasTex(440, 130, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, 22, h); corm(x, 92); x.fillStyle = '#1B2A3C'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(kind ? 'quartz' : 'granite', w / 2 + 10, h / 2 + 4); });
    const tagG = add(new THREE.Group(), g); tagG.position.copy(P(cx, SYC + halfD + 0.2, PZ)); rbox(tagG, 3.9, 1.25, 0.16, 0.05, std('#D6CCBE', { roughness: 0.7 })).position.set(0, 2.2, 0);
    const tf = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 1.1), new THREE.MeshStandardMaterial(decal({ map: tag.t, roughness: 0.8 }))); tf.position.set(0, 2.2, 0.1); tagG.add(tf);
    [-1.3, 1.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), std('#5F6F86')); l.position.set(dx, 0.8, -0.02); tagG.add(l); });
    const s = { g, back, kind, TZ, cut: (z = 0.5) => [cx, SYC + 0.02, PZ + TT * z], top: [cx, SYC + 1.2, TZ + 0.2], dropT: [DP[0][0], DP[0][1], TZ + 0.5], dropO: [DP[1][0], DP[1][1], TZ + 0.5], markAt: [MK[0], MK[1], TZ], tagAt: [cx, SYC + halfD + 0.2, PZ + 2.9],
      set(o = {}) { const v = o.show ?? 0; g.visible = v > 0.01; g.position.y = -3.2 * (1 - (v < 1 ? backOut(v) : 1));
        const sp = ease(o.split || 0); front.position.copy(FC).add(P(0, -3.8 * sp, 0)); front.rotation.y = Math.PI * sp;
        tagG.visible = (o.tag ?? 1) > 0.01;
        // drops: fall in on o.drop (0..1); granite soaks (flattens) with o.soak; a wipe (cloth x position) removes them
        const dr = clamp(o.drop || 0), soak = kind === 0 ? clamp(o.soak || 0) : 0, wiped = clamp(o.wiped || 0);
        [dT, dO].forEach((d, i) => { const k = clamp(dr * 1.6 - i * 0.6); d.visible = k > 0.01 && wiped < 0.98; if (!d.visible) return; const fall = ease(k); const sq = kind === 0 ? soak : 0;
          const sc = (1 - wiped); d.scale.set((1 + 0.6 * sq) * sc, Math.max(0.05, (kind ? 0.78 : 0.78 * (1 - 0.75 * sq))) * sc, (1 + 0.6 * sq) * sc);
          d.position.copy(P(DP[i][0], DP[i][1], TZ + 0.48 * d.scale.y + 6 * (1 - fall))); });
        const ha = clamp(o.halo || 0); halo.visible = ha > 0.01; haloM.opacity = 0.85 * ha; halo.scale.setScalar(0.35 + 0.65 * ease(ha * 1.3)); rimM.opacity = clamp(o.rim || 0); rim.visible = rimM.opacity > 0.01;
        const se = clamp(o.seal || 0); seal.visible = se > 0.01; sealM.opacity = 0.55 * Math.min(1, se * 3); seal.scale.set(Math.max(0.01, ease(se)), 1, 1); seal.position.copy(P(cx - (SW - 0.2) / 2 * (1 - ease(se)), SYC + halfD / 2, TZ + 0.05));
        const mk = clamp(o.mark || 0); mark.visible = mk > 0.01; markM.opacity = 0.9 * mk; mrimM.opacity = clamp(o.markRim || 0); mrim.visible = mrimM.opacity > 0.01;
        const ht = clamp(o.hot || 0); hot.visible = ht > 0.01; hotM.opacity = 0.5 * ht;
        redraw(Math.round((o.glow || 0) * 10) + '|' + Math.round((o.binder || 0) * 10), o); } };
    R(() => s.set({})); return s; });

  // pan (hot), heat rings, cloth, two trivets
  const pan = add(new THREE.Group()); const panM = std('#2A2F38', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color('#FF9A3A'), emissiveIntensity: 0 });
  { const body = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.2, 0.55, 32, 1, true), panM); body.position.y = 0.3; body.castShadow = true; pan.add(body);
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.08, 32), panM); bot.position.y = 0.05; bot.castShadow = true; pan.add(bot);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.16, 0.3), std('#1C1A18', { roughness: 0.6 })); hd.position.set(2.3, 0.5, 0); hd.rotation.z = 0.12; hd.castShadow = true; pan.add(hd);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.06, 32), std('#5A6472', { roughness: 0.3, metalness: 0.6 })); lid.position.y = 0.58; pan.add(lid); }
  const heatM = new THREE.MeshBasicMaterial({ color: '#FF7A2A', transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const heatRings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.06, 8, 36), heatM); r.rotation.x = Math.PI / 2; r.renderOrder = 8; root.add(r); return r; });
  const cloth = rbox(root, 2.0, 0.4, 1.5, 0.18, std('#9FD8D2', { roughness: 0.95 }));
  const trivetM = std('#2BB3A8', { roughness: 0.55, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 });
  const trivets = [0, 1].map(() => { const g = add(new THREE.Group()); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.14, 0.3), trivetM); b.position.set(0, 0.07, -1.05 + i * 0.7); b.castShadow = true; g.add(b); }
    [-1.2, 1.2].forEach((x) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 2.9), trivetM); b.position.set(x, 0.2, 0); b.castShadow = true; g.add(b); }); return g; });
  const tools = {
    pan(o = {}) { const a = clamp(o.show || 0); pan.visible = a > 0.01; if (pan.visible) { pan.position.copy(P(...o.at)); pan.scale.setScalar(Math.max(0.001, a < 1 ? backOut(a) : 1)); panM.emissiveIntensity = 0.14 * clamp(o.hot || 0); }
      const h = clamp(o.heat || 0); heatRings.forEach((r, i) => { r.visible = h > 0.01 && pan.visible; if (!r.visible) return; const ph = (((o.t || 0) * 0.7) + i / 3) % 1; r.position.copy(P(o.at[0], o.at[1], o.at[2] + 0.8 + ph * 2.6)); r.scale.setScalar(1 + ph * 0.5); });
      heatM.opacity = 0.7 * h; },
    cloth(o = {}) { const a = clamp(o.show || 0); cloth.visible = a > 0.01; if (cloth.visible) { cloth.position.copy(P(...o.at)); cloth.scale.setScalar(Math.max(0.001, backOut(a))); cloth.rotation.y = 0.3 * Math.sin((o.t || 0) * 4); } },
    trivet(i, o = {}) { const g = trivets[i], a = clamp(o.show || 0); g.visible = a > 0.01; if (g.visible) { g.position.copy(P(...o.at)); g.scale.setScalar(Math.max(0.001, a < 1 ? backOut(a) : 1)); } } };
  R(() => { tools.pan({}); tools.cloth({}); tools.trivet(0, {}); tools.trivet(1, {}); });

  // rows of small tiles (ch1): granite (each different) and quartz (all matching), tilted up on a low rail
  const rows = [0, 1].map((kind) => { const g = add(new THREE.Group()); const cx = SX[kind]; const quartzC = canvasTex(256, 256, (x, w, h) => quartzTop(x, w, h));
    box(g, cx - 3.6, cx + 3.6, 14.2, 15.6, ZT + 0.004, ZT + 0.5, std('#6E7D91', { roughness: 0.8 }));
    const tiles = [0, 1, 2, 3].map((i) => { const c = kind ? quartzC : canvasTex(256, 256, (x, w, h) => graniteTop(x, w, h, 101 + i * 37, i % 2));
      const m = [std(kind ? '#E4DCCD' : '#B4AEA6'), std(kind ? '#E4DCCD' : '#B4AEA6'), std('#FFFFFF', { map: c.t, roughness: 0.25 }), std('#9A948C'), std(kind ? '#E4DCCD' : '#B4AEA6'), std(kind ? '#E4DCCD' : '#B4AEA6')];
      const tg = add(new THREE.Group(), g); tg.position.copy(P(cx - 2.55 + i * 1.7, 14.9, ZT + 0.5)); const t = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 1.5), m); t.castShadow = true; t.position.set(0, 0.6, 0); t.rotation.x = 0.75; tg.add(t); return tg; });
    const glowM = new THREE.MeshBasicMaterial({ color: kind ? TEAL : ORANGE, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const gl = box(g, cx - 3.7, cx + 3.7, 14.1, 14.16, ZT + 0.06, ZT + 0.44, glowM, false);
    return { g, at: [cx, 14.9, ZT + 1.6], set(a, gv = 0) { g.visible = a > 0.01; tiles.forEach((tg, i) => { const k = clamp(a * 1.6 - i * 0.2); tg.visible = k > 0.01; tg.scale.setScalar(Math.max(0.001, backOut(k))); }); glowM.opacity = 0.9 * clamp(gv); gl.visible = gv > 0.01; } }; });
  R(() => rows.forEach((r) => r.set(0)));

  // =============== EDGE STRIP + heavy vessel + chip (ch4, front centre)
  const EX = 15, EY = 8.2, EL = 8.0, ED = 1.9, EH = 0.9, EZ = ZT + 2.2;
  const edgeG = add(new THREE.Group()); edgeG.position.copy(P(EX, EY, ZT + 0.004));
  box(edgeG, -EL / 2 - 0.6, EL / 2 + 0.6, -2.6, 2.6, 0, 0.3, std('#6E7D91', { roughness: 0.8 })); box(edgeG, -EL / 2 - 0.3, EL / 2 + 0.3, -2.3, 2.3, 0.304, EZ - ZT, std('#8A97A8', { roughness: 0.8 }));
  const spin = add(new THREE.Group(), edgeG); spin.position.y = EZ - ZT;
  const gTex = canvasTex(1024, 256, (x, w, h) => graniteTop(x, w, h, 63, 1)); const gM = std('#FFFFFF', { map: gTex.t, roughness: 0.22 }); gTex.t.wrapS = gTex.t.wrapT = THREE.RepeatWrapping; gTex.t.repeat.set(1 / 8, 1 / 2);
  const prof = (rounded) => { const s = new THREE.Shape(); const r = rounded ? 0.42 : 0; s.moveTo(0, 0); s.lineTo(ED - r, 0); if (r) s.quadraticCurveTo(ED, 0, ED, r); s.lineTo(ED, EH - r); if (r) s.quadraticCurveTo(ED, EH, ED - r, EH); s.lineTo(0, EH); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: EL, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -EL / 2); return g; };
  // profile in (depth d → toward the front, height h); extruded along x
  const bars = [false, true].map((rounded, i) => { const m = new THREE.Mesh(prof(rounded), gM); m.rotation.y = i ? -Math.PI / 2 : Math.PI / 2; m.castShadow = m.receiveShadow = true; spin.add(m); return m; });
  // bar 0 (sharp) faces −y (front): rotation.y = +π/2 maps profile +x → −z (world) = plan +y... fix by placing: sharp bar's outer edge toward the camera
  bars[0].rotation.y = -Math.PI / 2; bars[0].position.set(0, 0, 0); bars[1].rotation.y = Math.PI / 2; bars[1].position.set(0, 0, 0);
  const edgeGlowM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const edgeGlow = new THREE.Mesh(new THREE.BoxGeometry(EL + 0.1, 0.1, 0.1), edgeGlowM); edgeGlow.renderOrder = 6; spin.add(edgeGlow);
  const notchM = new THREE.MeshBasicMaterial({ color: '#7E2A20', toneMapped: false }); const notch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.32, 0.32), notchM); spin.add(notch);
  const chipM = std('#C9C3BA', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.6 });
  const chips = Array.from({ length: 6 }, (_, i) => { const m = new THREE.Mesh(new THREE.TetrahedronGeometry(0.16 + 0.05 * (i % 3)), chipM); m.castShadow = true; root.add(m); return m; });
  const vessel = add(new THREE.Group()); { const pts = [[0, 0], [0.9, 0], [1.15, 0.25], [1.25, 0.9], [1.05, 1.5], [0.8, 1.65], [0.95, 1.85], [0.9, 1.9]].map(([a, b]) => new THREE.Vector2(a, b));
    const v = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), std('#AEB8C4', { roughness: 0.25, metalness: 0.8, side: THREE.DoubleSide })); v.castShadow = true; vessel.add(v); }
  const bump = Array.from({ length: 1 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.5, 30), new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 7; root.add(m); return m; })[0];
  const FRONT_EDGE = (dx = 0) => [EX + dx, EY - ED, EZ + EH];
  const edge = { at: [EX, EY, EZ + EH], front: FRONT_EDGE, vesselRest: [EX + 5.8, EY - 0.5, ZT + 0.31],
    set(o = {}) { const v = clamp(o.show || 0); edgeG.visible = v > 0.01; if (!edgeG.visible) { chips.forEach((c) => (c.visible = false)); vessel.visible = false; bump.visible = false; return; }
      edgeG.position.y = ZT + 0.004 - 3.4 * (1 - (v < 1 ? backOut(v) : 1)); spin.rotation.y = Math.PI * ease(o.turn || 0);
      const eg = clamp(o.edgeGlow || 0); edgeGlow.visible = eg > 0.01; edgeGlowM.opacity = 0.95 * eg; edgeGlowM.color.set(o.edgeCol || RED);
      const rd = (o.turn || 0) > 0.5; edgeGlow.position.set(0, EH - 0.02, (rd ? -1 : 1) * (ED - 0.03));
      const ch = clamp(o.chip || 0); notch.visible = ch > 0.01; notch.position.set(-0.6, EH - 0.1, ED - 0.1); notch.scale.setScalar(Math.max(0.01, ch));
      // fragments fly from the sharp front edge (in world plan coords; only while the sharp bar is in front)
      const fa = clamp(o.frag || 0); chips.forEach((c, i) => { c.visible = fa > 0.01 && fa < 0.99; if (!c.visible) return; const an = -0.9 + i * 0.36, sp = 2.2 + (i % 3) * 0.8;
        const e = FRONT_EDGE(-0.6); c.position.copy(P(e[0] + Math.sin(an) * sp * fa, e[1] - Math.cos(an) * 0.4 * sp * fa - 1.6 * fa, e[2] + 2.2 * fa - 4.5 * fa * fa)); c.rotation.set(fa * 9 + i, fa * 7, i); });
      // vessel: rests beside, swings up and taps the front edge at o.tap (0..1 per swing)
      const va = clamp(o.vessel || 0); vessel.visible = va > 0.01; if (vessel.visible) { const tp = clamp(o.tap || 0); const rest = edge.vesselRest, hit = [EX - 0.6, EY - ED - 1.2, EZ + EH - 0.6];
        const k = tp < 0.6 ? ease(tp / 0.6) : 1 - ease((tp - 0.6) / 0.4); const p = arc(rest, hit, k, 2.6); vessel.position.copy(P(...p)); vessel.rotation.z = 0.9 * k; vessel.rotation.x = -0.4 * k; vessel.scale.setScalar(Math.max(0.001, backOut(va))); }
      const bu = clamp(o.bump || 0); bump.visible = bu > 0.01 && bu < 0.99; if (bump.visible) { const e = FRONT_EDGE(-0.6); bump.position.copy(P(e[0], e[1] - 0.05, e[2] - 0.35)); bump.scale.setScalar(1 + 3 * bu); bump.material.opacity = 0.9 * (1 - bu); } } };
  R(() => edge.set({}));

  // =============== BOARDS (3D slab, canvas face)
  function board(x, y, w, h, legs, draw) { const g = add(new THREE.Group()); g.position.copy(P(x, y, ZT)); const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, legs + h / 2, 0.16); rise.add(face);
    let key = null; const redraw = (k, ...a) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...a); cv.t.needsUpdate = true; };
    const b = { top: [x, y, ZT + legs + h + 0.6], mid: [x, y, ZT + legs + h / 2], redraw, g, set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(1, Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const headBoard = (title, sub, col) => (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = col; x.fillRect(0, 0, w, 20); x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#1B2A3C'; corm(x, Math.round(h * 0.36)); x.fillText(title, w / 2, h * 0.44); x.fillStyle = '#6A6258'; inter(x, Math.round(h * 0.12)); x.fillText(sub, w / 2, h * 0.78); };
  const testBoard = board(15, 15.6, 6.4, 2.5, 1.3, headBoard('test a sample', 'TURMERIC · OIL · WAIT · WIPE', TEAL)); testBoard.redraw('t');
  const repairBoard = board(23.6, 14.2, 5.6, 2.5, 1.0, headBoard('repairable?', 'ASK THE SUPPLIER', ORANGE)); repairBoard.redraw('r');
  const CHECK = ['stain test', 'heat habit', 'rounded edge', 'joints planned', 'full support'];
  const checklist = board(15, 12.5, 7.4, 6.0, 0.7, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 116); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BEFORE YOU CHOOSE', w / 2, 60);
    CHECK.forEach((s, i) => { const y = 200 + i * 92; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(50, y - 26, 52, 52); const on = clamp(n - i);
      if (on > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(58, y); x.lineTo(71, y + 15); x.lineTo(97, y - 20); x.stroke(); }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 60); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });
  checklist.redraw('c0', 0);

  const cams = {
    wide: { s: 15.5, yaw: -0.36, pitch: 1.0, tx: 1060, ty: 600, fx: 15, fy: 19, fz: 0 },
    samples: { s: 44, yaw: -0.14, pitch: 1.02, tx: 1180, ty: 600, fx: 15, fy: 8.5, fz: 0.6 },
    gra: { s: 80, yaw: -0.2, pitch: 1.08, tx: 1160, ty: 580, fx: SX[0], fy: SYC, fz: PZ + 0.8 },
    qua: { s: 80, yaw: 0.14, pitch: 1.08, tx: 1160, ty: 580, fx: SX[1], fy: SYC, fz: PZ + 0.8 },
    counter: { s: 26, yaw: -0.3, pitch: 0.95, tx: 1120, ty: 580, fx: 15, fy: 29, fz: 1.5 },
    sink: { s: 52, yaw: -0.2, pitch: 1.0, tx: 1150, ty: 600, fx: 19, fy: 33, fz: 2.2 },
    edge: { s: 66, yaw: -0.72, pitch: 0.8, tx: 1180, ty: 620, fx: 14, fy: 7.5, fz: 1.4 },
    board: { s: 60, yaw: -0.05, pitch: 1.18, tx: 1220, ty: 520, fx: 15, fy: 12.5, fz: 2.8 } };

  const F = { root, W, counter, icons, samples, tools, rows, edge, testBoard, repairBoard, checklist, cams, at: { ZT, SX, SYC, PZ, TT, CT, TOPZ, SK, HB }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
