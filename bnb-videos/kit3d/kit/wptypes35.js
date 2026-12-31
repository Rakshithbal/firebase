// Y35 waterproofing-types kit (Best waterproofing solutions 2026 · compare by TYPE, never brands). One house on the lifted 30×40 tile with
// three water zones: the TERRACE on top (roof slab + parapet, six sample strips: liquid membrane · sheet membrane with a sealed overlap ·
// bitumen-based + protective layer · cement-based coat · brickbat-coba-style layered bricks · heat-reflective top coat), a first-floor BATHROOM
// in cut-away (tiles that lift like a lid, a teal coat that spreads over the floor and turns up the walls, floor trap + pipe collar, grout lines),
// and the FOUNDATION: the house stands on a soil block whose front holds an open trench against a below-ground wall (bitumen coat, sheet
// membrane, backfill, blue water arrows from the side and from below, a teal damp-proof band at plinth level, a sloped drainage apron).
// Generic product types as plain 3D objects with BLANK labels: tin + brush, two-part bucket pair, roll, dark tin + dark roll, sack + mixer,
// a concrete block that takes a pale crystalline coat (pores close), an application sample block (prep · corner fillet · coat · coat · screed).
// Boards (3D slabs with canvas faces): a ranked list of blank names (opening), applicator questions + "in writing" stamp, a file folder
// (bill · WARRANTY SAMPLE · dated photo, blank), a closing checklist. Test props: terrace and bathroom water, a level marker, a drain plug,
// a scan bar along the below-ground wall. Zone glows (edge boxes). Sun on an arc + orange sun arrows bouncing off the reflective strip.
// NO brands, logos, coverage rates, thicknesses, cure/wait times, slopes, test durations, warranty periods or prices. Every set(...) is pure;
// call reset() per frame.
//
// Coordinates as foundation21.js: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22).
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#3E8EDB';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#000000');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function cyl(parent, a, b, r, m, seg = 16) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
function jag(keys, seed, step = 0.35, amp = 0.12) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const out = [keys[0]]; for (let i = 1; i < keys.length; i++) { const [ax, ay] = keys[i - 1], [bx, by] = keys[i]; const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step)); const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, o = k === n ? 0 : r() * amp * 2; out.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } } return out; }

export function buildWpTypes(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, ZB = -1.5, ZG = 4.0;                         // tile top · soil block bottom · ground top
  const BX0 = 2, BX1 = 28, BY0 = 8, BY1 = 34;                    // soil block
  const HX0 = 6, HX1 = 24, HY0 = 14, HY1 = 30;                   // house
  const FL1 = ZG + 1.2, FL2 = FL1 + 9, RF = FL2 + 9;             // ground floor · first floor · roof (terrace) top
  const TR = { x0: 3.5, x1: 15, y0: BY0, y1: 12.2, z0: 0 };      // trench (open at the front and the top) in front of the below-ground wall
  const WALL = { x0: 3.5, x1: 15, y0: 11.4, y1: 12.2 };          // below-ground wall (outer face at y0)
  const BA = { x0: 17, x1: 23.6, y0: 14, y1: 21, k: 14.35 };     // bathroom cut-away (front kerb to y = k)

  // ---------------- soil block with the trench
  const dots = (bg, dot, n, r0, r1, seed) => { const tx = canvasTex(512, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { x.fillStyle = dot[i % dot.length]; x.beginPath(); x.ellipse(r() * w, r() * h, r0 + r() * (r1 - r0), (r0 + r() * (r1 - r0)) * 0.7, r() * 3, 0, 7); x.fill(); } }).t;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 1); return tx; };
  const soilM = std('#FFFFFF', { map: dots('#8A6440', ['#6E4E32', '#9E7850', '#5E412A'], 260, 2, 7, 7), roughness: 0.97 });
  const topM = std('#D9BE92', { roughness: 0.95 }); const soilMats = [soilM, soilM, topM, soilM, soilM, soilM];
  const soilG = add(new THREE.Group());
  box(soilG, BX0, BX1, BY0, BY1, ZB, TR.z0, soilMats);                                   // below the trench floor
  box(soilG, BX0, TR.x0, BY0, BY1, TR.z0 + 0.002, ZG, soilMats); box(soilG, TR.x1, BX1, BY0, BY1, TR.z0 + 0.002, ZG, soilMats);
  box(soilG, TR.x0, TR.x1, TR.y1, BY1, TR.z0 + 0.002, ZG, soilMats);
  const concM = std('#BDB6AA', { roughness: 0.85 });
  box(soilG, WALL.x0 + 0.02, WALL.x1 - 0.02, WALL.y0, WALL.y1 + 0.01, TR.z0 + 0.004, ZG + 0.3, concM);   // the wall shows proud of the soil top a little
  box(soilG, WALL.x0 + 0.02, WALL.x1 - 0.02, WALL.y0 - 0.25, WALL.y1 + 0.2, TR.z0 - 0.3, TR.z0 + 0.003, std('#A9A296'), false);   // wall footing strip (flush-ish, hidden mostly)

  // ---------------- house (cream, toy-like) with the bathroom cut-away on the first floor (front-right)
  const creamM = std('#F1E4D0', { roughness: 0.9 }), slabM = std('#DCD0BE', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 }), frameM = std('#8A5A3A', { roughness: 0.6 });
  const houseG = add(new THREE.Group());
  box(houseG, HX0 - 0.2, HX1 + 0.2, HY0 - 0.2, HY1 + 0.2, ZG + 0.004, FL1, plinthM);
  box(houseG, HX0, HX1, HY0, HY1, FL1 + 0.003, FL2 - 0.6, creamM);
  box(houseG, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, FL2 - 0.6 + 0.003, FL2, slabM);
  box(houseG, HX0, BA.x0, HY0, HY1, FL2 + 0.003, RF - 0.7, creamM);                          // first floor, left of the bathroom
  box(houseG, BA.x0 - 0.01, HX1, BA.y1, HY1, FL2 + 0.003, RF - 0.7, creamM);                 // behind the bathroom (its back wall)
  box(houseG, BA.x1, HX1, HY0, BA.y1 + 0.01, FL2 + 0.003, RF - 0.7, creamM);                  // right outer wall
  box(houseG, BA.x0, BA.x1, BA.y0, BA.k, FL2 + 0.003, FL2 + 0.6, creamM);                     // cut-away kerb at the bathroom front
  const win = (cx, z0, w = 3, h = 3.4) => { box(houseG, cx - w / 2, cx + w / 2, HY0 - 0.12, HY0 - 0.02, z0, z0 + h, frameM); box(houseG, cx - w / 2 + 0.25, cx + w / 2 - 0.25, HY0 - 0.18, HY0 - 0.1, z0 + 0.25, z0 + h - 0.25, glassM, false); };
  win(9.5, FL1 + 2.6); win(20.5, FL1 + 2.6); win(9.5, FL2 + 2.6); win(13.8, FL2 + 2.6, 2.4);
  box(houseG, 14.2, 16.8, HY0 - 0.12, HY0 - 0.02, FL1, FL1 + 6.8, frameM); box(houseG, 14.45, 16.55, HY0 - 0.2, HY0 - 0.1, FL1, FL1 + 6.55, std('#A8744E', { roughness: 0.6 }));
  const bathCeil = box(houseG, BA.x0 - 0.02, BA.x1 + 0.02, BA.y0 + 0.4, BA.y1, RF - 0.72, RF - 0.7, std('#E8DCC8'), false); bathCeil.visible = false;   // (roof slab covers it)

  // ---------------- roof / terrace: slab + parapet (a group that breathes in x for thermal movement) + six sample strips
  const roofG = add(new THREE.Group()); roofG.position.copy(P(15, 22, RF)); const roofIn = add(new THREE.Group(), roofG); roofIn.position.copy(P(-15, -22, -RF));
  const terraceTopM = std('#9E978B', { roughness: 0.9 });
  box(roofIn, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, RF - 0.7, RF, [slabM, slabM, terraceTopM, slabM, slabM, slabM]);
  const parM = creamM; const PT = 0.4, PH = 1.6;
  box(roofIn, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY0 - 0.3 + PT, RF + 0.003, RF + PH, parM); box(roofIn, HX0 - 0.3, HX1 + 0.3, HY1 + 0.3 - PT, HY1 + 0.3, RF + 0.003, RF + PH, parM);
  box(roofIn, HX0 - 0.3, HX0 - 0.3 + PT, HY0 - 0.3 + PT + 0.003, HY1 + 0.3 - PT - 0.003, RF + 0.003, RF + PH, parM); box(roofIn, HX1 + 0.3 - PT, HX1 + 0.3, HY0 - 0.3 + PT + 0.003, HY1 + 0.3 - PT - 0.003, RF + 0.003, RF + PH, parM);
  const TI = { x0: HX0 + 0.12, x1: HX1 - 0.12, y0: HY0 + 0.12, y1: HY1 - 0.12 };     // terrace inside the parapet
  // crack decal on the front parapet face (opens with thermal movement)
  const crackC = canvasTex(256, 256); const crackM = new THREE.MeshBasicMaterial(decal({ map: crackC.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const crackMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), crackM); crackMesh.scale.set(1.5, 1.0, 1); crackMesh.position.copy(P(8.6, HY0 - 0.3 - 0.05, RF + 0.8)); roofIn.add(crackMesh);
  const crackPts = jag([[0.25, 1.55], [0.7, 1.05], [0.95, 0.6], [1.3, 0.05]], 17, 0.12, 0.06); let crackKey = '';
  const crack = { at: [8.6, HY0 - 0.3, RF + 0.9], set(p) { p = clamp(p); crackMesh.visible = p > 0.01; if (!crackMesh.visible) return; const k = Math.round(p * 60) + ''; if (k === crackKey) return; crackKey = k; const x = crackC.x; x.clearRect(0, 0, 256, 256);
    x.lineCap = 'round'; x.lineJoin = 'round'; const n = Math.max(2, Math.round(crackPts.length * p)); for (let pass = 0; pass < 2; pass++) { x.strokeStyle = pass ? RED : 'rgba(255,250,240,0.6)'; x.lineWidth = pass ? 11 : 17; x.beginPath();
      crackPts.slice(0, n).forEach(([a, b], i) => (i ? x.lineTo(a * 160, 256 - b * 160) : x.moveTo(a * 160, 256 - b * 160))); x.stroke(); } crackC.t.needsUpdate = true; } };
  R(() => crack.set(0));
  // six sample strips (front → back growth with p). 0 liquid (teal skin) · 1 sheet (2 panels + sealed overlap) · 2 bitumen (dark) + protection slab
  // 3 cement-based (pale grey) · 4 brickbat-style (bricks on a mortar bed) · 5 reflective (bright white)
  const SW = 2.6, SG = 0.25, SX = (i) => TI.x0 + 0.2 + i * (SW + SG), SY0 = TI.y0 + 1.0, SY1 = TI.y1 - 1.0;
  function grow(parent) { const g = add(new THREE.Group(), parent); g.position.copy(P(0, SY0, 0)); const inn = add(new THREE.Group(), g); inn.position.copy(P(0, -SY0, 0)); return { g, inn, set(p) { g.visible = p > 0.005; g.scale.set(1, 1, Math.max(0.001, ease(p))); } }; }
  const liqM = std(TEAL, { roughness: 0.35, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.18 });
  const sheetM = std('#5F7FA6', { roughness: 0.55 }), sheet2M = std('#6C8DB5', { roughness: 0.55 }), seamM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 });
  const bitM = std('#2C2724', { roughness: 0.6 }), protM = std('#C9B48E', { roughness: 0.95 }), cemM = std('#D8D3CA', { roughness: 0.9 });
  const mortarM = std('#BFB7AA', { roughness: 0.95 }), brickM = std('#B5653F', { roughness: 0.85 }), reflM = std('#FFFFFF', { roughness: 0.3, emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.35 });
  const strips = [];
  { const s = grow(roofIn); box(s.inn, SX(0), SX(0) + SW, SY0, SY1, RF + 0.02, RF + 0.09, liqM); strips.push(s); }
  { const s = grow(roofIn); const ym = (SY0 + SY1) / 2; box(s.inn, SX(1), SX(1) + SW, SY0, ym + 0.5, RF + 0.02, RF + 0.08, sheetM); box(s.inn, SX(1), SX(1) + SW, ym - 0.5, SY1, RF + 0.1, RF + 0.16, sheet2M);
    box(s.inn, SX(1) - 0.02, SX(1) + SW + 0.02, ym - 0.62, ym - 0.42, RF + 0.04, RF + 0.18, seamM); strips.push(s); }
  { const s = grow(roofIn); box(s.inn, SX(2), SX(2) + SW, SY0, SY1, RF + 0.02, RF + 0.1, bitM); strips.push(s); }
  { const s = grow(roofIn); box(s.inn, SX(3), SX(3) + SW, SY0, SY1, RF + 0.02, RF + 0.08, cemM); strips.push(s); }
  { const s = grow(roofIn); box(s.inn, SX(4), SX(4) + SW, SY0, SY1, RF + 0.02, RF + 0.12, mortarM); const bricks = [];
    const geo = new THREE.BoxGeometry(0.55, 0.22, 0.38); for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) { const m = new THREE.Mesh(geo, brickM); m.position.copy(P(SX(4) + 0.33 + c * 0.64 + (r % 2) * 0.12, SY0 + 0.35 + r * ((SY1 - SY0 - 0.7) / 15), RF + 0.24)); m.castShadow = true; s.inn.add(m); bricks.push(m); }
    s.bricks = bricks; strips.push(s); }
  { const s = grow(roofIn); box(s.inn, SX(5), SX(5) + SW, SY0, SY1, RF + 0.02, RF + 0.09, reflM); strips.push(s); }
  const protG = grow(roofIn); box(protG.inn, SX(2) - 0.05, SX(2) + SW + 0.05, SY0, SY1, RF + 0.13, RF + 0.3, protM);
  const terrace = { strip: (i) => [SX(i) + SW / 2, SY0 + 0.6, RF + 0.3], mid: (i) => [SX(i) + SW / 2, (SY0 + SY1) / 2, RF + 0.3], c: [15, 22, RF], TI, RF,
    strips(ps) { strips.forEach((s, i) => { s.set(ps[i] || 0); if (s.bricks) { const b = ps[i] || 0; s.bricks.forEach((m, j) => { const r = Math.floor(j / 4); m.visible = b > r / 16 + 0.02; }); } }); },
    protect(p) { protG.set(p); },
    breathe(k) { roofG.scale.set(1 + 0.012 * k, 1, 1); } };
  R(() => { terrace.strips([]); protG.set(0); terrace.breathe(0); });

  // ---------------- bathroom insides: wall tiles (upper + lower), floor coat + wall upturn, liquid swatch, floor tiles (the lid), trap, pipe collar
  const tileTex = (grout, glow) => (x, w, h) => { x.fillStyle = '#EEF2F4'; x.fillRect(0, 0, w, h); const n = 8, cw = w / n; x.strokeStyle = grout; x.lineWidth = glow ? 10 : 6;
    if (glow) { x.shadowColor = grout; x.shadowBlur = 12; } for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * cw, 0); x.lineTo(i * cw, h); x.stroke(); } const rows = Math.round(h / cw); for (let j = 0; j <= rows; j++) { x.beginPath(); x.moveTo(0, j * cw); x.lineTo(w, j * cw); x.stroke(); } x.shadowBlur = 0; };
  const BI = { x0: BA.x0 + 0.04, x1: BA.x1 - 0.04, y0: BA.k + 0.02, y1: BA.y1 - 0.04 };   // floor inside
  const wallTile = (w, h, nx) => { const tx = canvasTex(Math.round(w * 60), Math.round(h * 60), tileTex('#B9C2C8', false)); tx.t.wrapS = THREE.RepeatWrapping; return new THREE.MeshStandardMaterial(decal({ map: tx.t, roughness: 0.35 })); };
  const bw = BA.x1 - BA.x0, bd = BA.y1 - BA.k;
  const wallUp = [], wallLo = [];
  const mkWall = (w, h, pos, rotY, arr) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallTile(w, h)); m.position.copy(pos); m.rotation.y = rotY; root.add(m); arr.push(m); return m; };
  const ZLO = FL2 + 0.35, ZMID = FL2 + 2.3, ZUP = RF - 1.2;
  mkWall(bw - 0.3, ZUP - ZMID, P((BA.x0 + BA.x1) / 2, BA.y1 - 0.14, (ZMID + ZUP) / 2), 0, wallUp); mkWall(bw - 0.3, ZMID - ZLO, P((BA.x0 + BA.x1) / 2, BA.y1 - 0.14, (ZLO + ZMID) / 2), 0, wallLo);
  mkWall(bd - 0.2, ZUP - ZMID, P(BA.x0 + 0.14, (BA.k + BA.y1) / 2, (ZMID + ZUP) / 2), Math.PI / 2, wallUp); mkWall(bd - 0.2, ZMID - ZLO, P(BA.x0 + 0.14, (BA.k + BA.y1) / 2, (ZLO + ZMID) / 2), Math.PI / 2, wallLo);
  mkWall(bd - 0.2, ZUP - ZMID, P(BA.x1 - 0.14, (BA.k + BA.y1) / 2, (ZMID + ZUP) / 2), -Math.PI / 2, wallUp); mkWall(bd - 0.2, ZMID - ZLO, P(BA.x1 - 0.14, (BA.k + BA.y1) / 2, (ZLO + ZMID) / 2), -Math.PI / 2, wallLo);
  // basin + tap on the back wall (generic, no brand)
  { const g = add(new THREE.Group()); const bm = std('#F7F7F4', { roughness: 0.3 }); const b = rbox(g, 2.0, 0.5, 1.2, 0.18, bm); b.position.copy(P(18.9, BA.y1 - 0.8, FL2 + 3.4)); cyl(g, [18.9, BA.y1 - 0.1, FL2 + 4.0], [18.9, BA.y1 - 0.5, FL2 + 4.0], 0.08, std('#B8C2CC', { metalness: 0.6, roughness: 0.3 })); }
  // floor coat (spreads from the left) + upturn on the three walls
  const coatM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 });
  const coatG = add(new THREE.Group()); coatG.position.copy(P(BI.x0, 0, 0)); const coatIn = add(new THREE.Group(), coatG); coatIn.position.copy(P(-BI.x0, 0, 0));
  box(coatIn, BI.x0, BI.x1, BI.y0, BI.y1, FL2 + 0.02, FL2 + 0.08, coatM);
  const upG = add(new THREE.Group()); upG.position.copy(P(0, 0, FL2)); const upIn = add(new THREE.Group(), upG); upIn.position.copy(P(0, 0, -FL2));
  box(upIn, BA.x0 + 0.02, BA.x1 - 0.02, BA.y1 - 0.08, BA.y1 - 0.02, FL2 + 0.02, FL2 + 1.9, coatM); box(upIn, BA.x0 + 0.02, BA.x0 + 0.08, BA.k + 0.02, BA.y1 - 0.09, FL2 + 0.02, FL2 + 1.9, coatM);
  box(upIn, BA.x1 - 0.08, BA.x1 - 0.02, BA.k + 0.02, BA.y1 - 0.09, FL2 + 0.02, FL2 + 1.9, coatM);
  const liqSw = box(root, 21.2, 23.3, BA.k + 0.4, BA.k + 2.6, FL2 + 0.1, FL2 + 0.14, std('#7FB7E6', { roughness: 0.35, emissive: new THREE.Color('#3E78B8'), emissiveIntensity: 0.2 }));
  // floor tiles = the lid (a slab with a tile face; lifts and tilts away)
  const TRAP = [20.0, 17.8];
  const floorTx = canvasTex(Math.round(bw * 70), Math.round(bd * 70)); let floorKey = '';
  const lidPiv = add(new THREE.Group()); lidPiv.position.copy(P(BI.x0, BI.y1, FL2 + 0.12)); const lidIn = add(new THREE.Group(), lidPiv); lidIn.position.copy(P(-BI.x0, -BI.y1, -(FL2 + 0.12)));
  box(lidIn, BI.x0, BI.x1, BI.y0, BI.y1, FL2 + 0.12, FL2 + 0.3, std('#D7D2C8'));
  const floorFace = new THREE.Mesh(new THREE.PlaneGeometry(BI.x1 - BI.x0, BI.y1 - BI.y0), new THREE.MeshStandardMaterial(decal({ map: floorTx.t, roughness: 0.35 }))); floorFace.rotation.x = -Math.PI / 2; floorFace.position.copy(P((BI.x0 + BI.x1) / 2, (BI.y0 + BI.y1) / 2, FL2 + 0.35)); lidIn.add(floorFace);
  const grate = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.04, 24), std('#9AA6B2', { metalness: 0.6, roughness: 0.3 })); grate.position.copy(P(TRAP[0], TRAP[1], FL2 + 0.38)); lidIn.add(grate);
  // trap ring + pipe collar (glow teal when sealed); plug (red cap) for the flood test
  const ringM = std('#6E7884', { roughness: 0.4, metalness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const trapRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.11, 10, 32), ringM); trapRing.rotation.x = -Math.PI / 2; trapRing.position.copy(P(TRAP[0], TRAP[1], FL2 + 0.12)); root.add(trapRing);
  const trapHole = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), std('#1D232B')); trapHole.rotation.x = -Math.PI / 2; trapHole.position.copy(P(TRAP[0], TRAP[1], FL2 + 0.1)); root.add(trapHole);
  const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.22, 24), std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 })); plug.position.copy(P(TRAP[0], TRAP[1], FL2 + 0.42)); root.add(plug);
  cyl(root, [22.3, BA.y1 - 0.01, FL2 + 2.6], [22.3, BA.y1 - 0.75, FL2 + 2.6], 0.22, std('#C9D6E6', { roughness: 0.45 }));
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.09, 10, 28), ringM.clone()); collar.position.copy(P(22.3, BA.y1 - 0.2, FL2 + 2.6)); root.add(collar);
  const bathWaterM = new THREE.MeshStandardMaterial({ color: '#7EC3EC', roughness: 0.08, transparent: true, opacity: 0.55, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.3, depthWrite: false });
  const bathWater = box(root, BI.x0 + 0.06, BI.x1 - 0.06, BI.y0 + 0.04, BI.y1 - 0.1, FL2 + 0.1, FL2 + 0.5, bathWaterM, false);
  const bath = { floor: [20.3, 17.6, FL2 + 0.4], trap: [TRAP[0], TRAP[1], FL2 + 0.3], pipe: [22.3, BA.y1 - 0.4, FL2 + 2.9], up: [17.3, BA.y1 - 0.2, FL2 + 1.6], swatch: [22.25, BA.k + 1.5, FL2 + 0.2], below: [20.3, HY0, FL1 + 4.2], c: [20.3, 17.6, FL2 + 3],
    // lid: 0 = tiles down, 1 = lifted + tipped back. lowerWall: lower wall-tile band alpha. coat / up: floor coat spread, upturn height. grout: floor grout teal glow
    set({ lid = 0, lowerWall = 1, coat = 0, up = 0, swatch = 0, seal = 0, grout = 0, water = 0, plugA = 0 } = {}) {
      lidPiv.visible = lid < 0.995; lidPiv.position.copy(P(BI.x0, BI.y1, FL2 + 0.12 + 3.2 * ease(lid))); lidPiv.rotation.x = 0; lidPiv.rotation.z = 0; lidIn.position.copy(P(-BI.x0, -BI.y1, -(FL2 + 0.12)));
      lidPiv.rotation.x = -0.9 * ease(prog(lid, 0.2, 1)); const la = 1 - prog(lid, 0.75, 1); lidIn.children.forEach((m) => { m.material.transparent = la < 0.99; m.material.opacity = la; m.material.depthWrite = la > 0.99; });
      wallLo.forEach((m) => { m.visible = lowerWall > 0.01; m.material.transparent = lowerWall < 0.99; m.material.opacity = lowerWall; });
      coatG.visible = coat > 0.005; coatG.scale.set(Math.max(0.001, ease(coat)), 1, 1); upG.visible = up > 0.005; upG.scale.set(1, Math.max(0.001, ease(up)), 1);
      liqSw.visible = swatch > 0.01; liqSw.scale.set(Math.max(0.001, backOut(swatch)), 1, Math.max(0.001, backOut(swatch)));
      ringM.emissiveIntensity = 0.9 * clamp(seal); ringM.color.set('#6E7884').lerp(cTEAL, clamp(seal)); collar.material.emissiveIntensity = 0.9 * clamp(seal); collar.material.color.set('#6E7884').lerp(cTEAL, clamp(seal));
      const gk = Math.round(clamp(grout) * 10) + ''; if (gk !== floorKey) { floorKey = gk; const g = clamp(grout); const col = g > 0.05 ? '#' + new THREE.Color('#B9C2C8').lerp(cTEAL, g).getHexString() : '#B9C2C8'; floorTx.x.clearRect(0, 0, floorTx.c.width, floorTx.c.height); tileTex(col, g > 0.05)(floorTx.x, floorTx.c.width, floorTx.c.height); floorTx.t.needsUpdate = true; }
      bathWater.visible = water > 0.01; bathWater.scale.set(1, Math.max(0.001, clamp(water)), 1); bathWater.position.copy(P((BI.x0 + BI.x1) / 2, (BI.y0 + BI.y1 - 0.06) / 2, FL2 + 0.1 + 0.2 * clamp(water)));
      plug.visible = plugA > 0.01; plug.scale.setScalar(Math.max(0.001, backOut(plugA))); } };
  R(() => bath.set({}));

  // ---------------- foundation: coats on the wall, backfill, water arrows, DPC band, drainage apron, scan bar
  const coatBit = box(root, WALL.x0 + 0.2, WALL.x1 - 0.2, WALL.y0 - 0.09, WALL.y0 - 0.02, TR.z0 + 0.1, ZG + 0.2, std('#2C2724', { roughness: 0.55 }));
  const memG = add(new THREE.Group()); memG.position.copy(P(WALL.x0 + 0.25, 0, 0)); const memIn = add(new THREE.Group(), memG); memIn.position.copy(P(-(WALL.x0 + 0.25), 0, 0));
  box(memIn, WALL.x0 + 0.25, (WALL.x0 + WALL.x1) / 2 + 0.3, WALL.y0 - 0.2, WALL.y0 - 0.12, TR.z0 + 0.15, ZG + 0.1, sheetM); box(memIn, (WALL.x0 + WALL.x1) / 2 - 0.3, WALL.x1 - 0.25, WALL.y0 - 0.28, WALL.y0 - 0.2, TR.z0 + 0.15, ZG + 0.1, sheet2M);
  box(memIn, (WALL.x0 + WALL.x1) / 2 - 0.42, (WALL.x0 + WALL.x1) / 2 - 0.18, WALL.y0 - 0.32, WALL.y0 - 0.1, TR.z0 + 0.12, ZG + 0.14, seamM);
  const backG = add(new THREE.Group()); backG.position.copy(P(0, 0, TR.z0)); const backIn = add(new THREE.Group(), backG); backIn.position.copy(P(0, 0, -TR.z0));
  box(backIn, TR.x0 + 0.01, TR.x1 - 0.01, TR.y0 + 0.01, WALL.y0 - 0.34, TR.z0 + 0.003, ZG - 0.01, soilMats);
  const arrowGeoS = new THREE.CylinderGeometry(0.13, 0.13, 1, 14), arrowGeoH = new THREE.ConeGeometry(0.36, 0.75, 18);
  function arrow(a, b, color = ORANGE, parent = root) { const m = std(color, { roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.45 }); const g = add(new THREE.Group(), parent);
    const s = new THREE.Mesh(arrowGeoS, m), hd = new THREE.Mesh(arrowGeoH, m); s.castShadow = hd.castShadow = true; g.add(s, hd);
    const A2 = P(...a), B2 = P(...b), dir = B2.clone().sub(A2), L = dir.length(); dir.normalize(); g.position.copy(A2); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const o = { a, b, m, set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, (L - 0.72) * ease(p)); s.scale.set(1, l, 1); s.position.y = l / 2; hd.position.y = l + 0.36; hd.scale.setScalar(Math.max(0.001, backOut(p))); } };
    R(() => o.set(0)); return o; }
  const waterArrows = [arrow([5.6, 8.4, 2.6], [5.6, 10.8, 2.6], WATER), arrow([9.2, 8.4, 1.4], [9.2, 10.8, 1.4], WATER), arrow([12.6, 8.4, 2.6], [12.6, 10.8, 2.6], WATER),
    arrow([7.4, 10.4, -0.9], [7.4, 10.4, 1.3], WATER), arrow([11, 10.4, -0.9], [11, 10.4, 1.3], WATER)];
  const dpcM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 }); const dpc = box(root, HX0 - 0.25, HX1 + 0.25, HY0 - 0.25, HY1 + 0.25, ZG + 0.5, ZG + 0.7, dpcM);
  const apronM = std('#BFB6A8', { roughness: 0.8 }); const apronG = add(new THREE.Group()); { const a = box(apronG, HX0 - 0.6, HX1 + 0.6, 12.3, HY0 - 0.26, ZG + 0.004, ZG + 0.3, apronM); a.rotation.x = 0.05; }
  const drainArrows = [arrow([10, 13.2, ZG + 0.7], [10, 11.4, ZG + 0.5], TEAL), arrow([17, 13.2, ZG + 0.7], [17, 9.8, ZG + 0.4], TEAL), arrow([22, 13.2, ZG + 0.7], [22, 9.8, ZG + 0.4], TEAL)];
  const scanM = new THREE.MeshBasicMaterial({ color: '#7FF0E4', transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false }); const scan = box(root, -0.22, 0.22, WALL.y0 - 0.56, WALL.y0 - 0.42, TR.z0 + 0.1, ZG + 0.25, scanM, false);
  const scanGlow = box(root, -0.9, 0.9, WALL.y0 - 0.46, WALL.y0 - 0.44, TR.z0 + 0.1, ZG + 0.25, new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.4, toneMapped: false, depthWrite: false }), false);
  const found = { wall: [(WALL.x0 + WALL.x1) / 2, WALL.y0, 2.2], trench: [9.2, 9.5, 1.5], dpc: [HX0 + 1, HY0 - 0.25, ZG + 0.6], apron: [17, 12.8, ZG + 0.4], side: [5.6, 9.6, 2.6], below: [9.2, 10.4, 0.4],
    set({ bit = 0, mem = 0, back = 0, water = 0, up = 0, dpcA = 0, apron = 0, drain = 0, scanU = -1 } = {}) {
      coatBit.visible = bit > 0.01; coatBit.scale.set(1, Math.max(0.001, ease(bit)), 1); coatBit.position.copy(P((WALL.x0 + WALL.x1) / 2, WALL.y0 - 0.055, TR.z0 + 0.1 + (ZG + 0.1 - TR.z0) * ease(bit) / 2));
      memG.visible = mem > 0.01; memG.scale.set(Math.max(0.001, ease(mem)), 1, 1);
      backG.visible = back > 0.01; backG.scale.set(1, Math.max(0.001, ease(back)), 1);
      waterArrows.forEach((a, i) => a.set(i < 3 ? prog(water, i * 0.15, 0.6 + i * 0.15) : prog(up, (i - 3) * 0.2, 0.7 + (i - 3) * 0.2)));
      dpc.visible = dpcA > 0.01; dpcM.emissiveIntensity = 0.6 * clamp(dpcA); dpc.scale.set(1, Math.max(0.001, clamp(dpcA)), 1);
      apronG.visible = apron > 0.01; apronG.scale.set(1, Math.max(0.001, clamp(apron)), 1); drainArrows.forEach((a, i) => a.set(prog(drain, i * 0.15, 0.6 + i * 0.15)));
      scan.visible = scanGlow.visible = scanU >= 0 && scanU <= 1; const sx = WALL.x0 + 0.4 + (WALL.x1 - WALL.x0 - 0.8) * clamp(scanU); scan.position.x = sx; scanGlow.position.x = sx; } };
  R(() => found.set({}));

  // ---------------- terrace extras: water + level marker, sun on an arc, sun arrows (orange) bouncing off the reflective strip, thermal arrows
  const terWaterM = bathWaterM.clone(); const terWater = box(root, TI.x0 + 0.3, TI.x1 - 0.3, TI.y0 + 0.3, TI.y1 - 0.3, RF + 0.02, RF + 1.0, terWaterM, false);
  const markG = add(new THREE.Group()); { const rodTex = canvasTex(32, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#2F5F92' : '#F4EEE4'; x.fillRect(0, i * h / 8, w, h / 8); } }).t;
    const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.4, 12), std('#FFFFFF', { map: rodTex, roughness: 0.5 })); rm.position.y = 1.2; rm.castShadow = true; markG.add(rm);
    const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.1, 16), std('#5F6F86')); bs.position.y = 0.05; markG.add(bs); }
  const levelRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 8, 24), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5 })); levelRing.rotation.x = -Math.PI / 2; markG.add(levelRing);
  markG.position.copy(P(8.2, 17.2, RF + 0.02));
  const sunG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FFB347', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), sm));
    for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 8), sm); const a = i / 10 * Math.PI * 2; c.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0); c.rotation.z = a - Math.PI / 2; sunG.add(c); } }
  const sunIn = [arrow([18.2, 20, RF + 8.5], [21.6, 19.5, RF + 0.5]), arrow([18.2, 26, RF + 8.5], [21.6, 25.5, RF + 0.5])];
  const sunOut = [arrow([22.6, 19.5, RF + 0.5], [26.4, 21, RF + 5.8]), arrow([22.6, 25.5, RF + 0.5], [26.4, 27, RF + 5.8])];
  const heatArrows = [arrow([HX0 + 1.2, 22, RF + 2.4], [HX0 - 1.6, 22, RF + 2.4]), arrow([HX1 - 1.2, 22, RF + 2.4], [HX1 + 1.6, 22, RF + 2.4])];
  const heatIn = [arrow([HX0 - 1.6, 22, RF + 2.4], [HX0 + 1.0, 22, RF + 2.4]), arrow([HX1 + 1.6, 22, RF + 2.4], [HX1 - 1.0, 22, RF + 2.4])];
  const sky = { sun: () => [sunPos[0], sunPos[1], sunPos[2]], level: [8.2, 17.2, RF + 2.6],
    set({ water = 0, marker = 0, sun = 0, arc = 0.5, rayIn = 0, rayOut = 0, expand = 0, shrink = 0 } = {}) {
      terWater.visible = water > 0.01; terWater.scale.set(1, Math.max(0.001, clamp(water)), 1); terWater.position.copy(P(15, 22, RF + 0.02 + 0.49 * clamp(water)));
      markG.visible = marker > 0.01; markG.scale.setScalar(Math.max(0.001, backOut(marker))); levelRing.position.y = 0.04 + 0.98 * clamp(water); levelRing.visible = water > 0.05;
      sunG.visible = sun > 0.01; const ang = Math.PI * (1 - clamp(arc)); sunPos = [15 + 16 * Math.cos(ang), 24, RF + 4 + 9 * Math.sin(ang)]; sunG.position.copy(P(...sunPos)); sunG.scale.setScalar(Math.max(0.001, backOut(sun))); sunG.rotation.z = arc * 2;
      sunIn.forEach((a) => a.set(rayIn)); sunOut.forEach((a) => a.set(rayOut)); heatArrows.forEach((a) => a.set(expand)); heatIn.forEach((a) => a.set(shrink)); } };
  let sunPos = [15, 24, RF + 13];
  R(() => sky.set({}));

  // ---------------- zone glows (edge boxes + faint fill): 0 terrace · 1 bathroom · 2 foundation
  const ZONES = [[HX0 - 0.6, HX1 + 0.6, HY0 - 0.6, HY1 + 0.6, RF - 0.9, RF + PH + 0.4], [BA.x0 - 0.1, BA.x1 + 0.1, BA.y0 - 0.1, BA.y1 + 0.1, FL2 - 0.1, RF - 0.6], [TR.x0 - 0.2, TR.x1 + 0.2, TR.y0 - 0.2, WALL.y1 + 0.2, TR.z0 - 0.1, ZG + 0.5]];
  const zoneObjs = ZONES.map(([x0, x1, y0, y1, z0, z1]) => { const geo = new THREE.BoxGeometry(x1 - x0, z1 - z0, y1 - y0); const g = add(new THREE.Group()); g.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
    const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.1, depthWrite: false, toneMapped: false })); fill.renderOrder = 3;
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: '#FFB37E', transparent: true, toneMapped: false })); g.add(fill, edge); return { g, fill, edge, c: [(x0 + x1) / 2, y0, z1] }; });
  const zones = { at: zoneObjs.map((z) => z.c), set(ks = [], teal = 0) { zoneObjs.forEach((z, i) => { const a = clamp(ks[i] || 0); z.g.visible = a > 0.01; z.fill.material.opacity = 0.12 * a; z.edge.material.opacity = a;
    const col = cORANGE.clone().lerp(cTEAL, clamp(teal)); z.fill.material.color.copy(col); z.edge.material.color.copy(new THREE.Color('#FFB37E').lerp(new THREE.Color('#7FDCD2'), clamp(teal))); z.g.scale.setScalar(1 + 0.04 * (1 - a)); }); } };
  R(() => zones.set([]));

  // ---------------- generic product types (blank labels). prod(g, home): set(p, at = home, rotY = 0) — pops in, drops from above
  const labelM = std('#F3ECDF', { roughness: 0.8 });
  function prod(g, home) { add(g); const o = { home, at: [...home], set(p, at = home, rotY = 0, sc = 1.7) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); g.position.copy(P(at[0], at[1], at[2] + 2.5 * (1 - ease(p)))); g.rotation.y = rotY; g.scale.setScalar(sc * Math.max(0.001, k)); o.at = at; o.sc = sc; },
    top: () => [o.at[0], o.at[1], o.at[2] + 2.1 * (o.sc || 1.7)] }; R(() => o.set(0)); return o; }
  function tinG(col, lidCol = '#8E98A4') { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.2, 28), std(col, { roughness: 0.4, metalness: 0.4 })); b.position.y = 0.6; b.castShadow = true; g.add(b);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.615, 0.615, 0.6, 28, 1, true), labelM); l.position.y = 0.6; g.add(l); const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.63, 0.08, 28), std(lidCol, { metalness: 0.5, roughness: 0.4 })); lid.position.y = 1.24; g.add(lid); return g; }
  function brushG() { const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.1, 10), std('#A0683C')); h.position.y = 0.55; g.add(h); const f = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.12), std('#B8C2CC', { metalness: 0.6, roughness: 0.3 })); f.position.y = 1.15; g.add(f);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.12), std('#E8D9B8')); br.position.y = 1.38; g.add(br); g.rotation.z = Math.PI; g.position.set(0.95, 1.55, 0.2); g.rotation.x = 0.25; return g; }
  function bucketG(col, r, h) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.86, h, 28), std(col, { roughness: 0.5 })); b.position.y = h / 2; b.castShadow = true; g.add(b);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.955, r * 0.9, h * 0.42, 28, 1, true), labelM); l.position.y = h * 0.48; g.add(l); const lid = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, 0.1, 28), std(col, { roughness: 0.45 })); lid.position.y = h + 0.05; g.add(lid);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(r * 0.9, 0.035, 6, 24, Math.PI), std('#6E7884', { metalness: 0.5 })); hd.position.y = h + 0.1; g.add(hd); return g; }
  function rollG(col, len = 2.2, r = 0.45) { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 28), std(col, { roughness: 0.55 })); c.rotation.z = Math.PI / 2; c.position.y = r; c.castShadow = true; g.add(c);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, len + 0.06, 16), std('#D9C8A6')); core.rotation.z = Math.PI / 2; core.position.y = r; g.add(core);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.015, r + 0.015, len * 0.36, 28, 1, true), labelM); band.rotation.z = Math.PI / 2; band.position.y = r; g.add(band);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(len * 0.96, 0.04, 1.4), std(col, { roughness: 0.55 })); tail.position.set(0, 0.03, r + 0.7); tail.receiveShadow = true; g.add(tail); return g; }
  const tinBrush = new THREE.Group(); tinBrush.add(tinG('#B8C4D0'), brushG());
  const pair = new THREE.Group(); { const a = bucketG('#E6E2DA', 0.75, 1.5); a.position.x = -0.55; const b = bucketG('#C9D3DC', 0.5, 0.95); b.position.set(0.75, 0, 0.25); pair.add(a, b); pair.userData.small = b; }
  const roll = new THREE.Group(); roll.add(rollG('#5F7FA6'));
  const darkSet = new THREE.Group(); { const t = tinG('#2C2724', '#3E3833'); t.position.x = -0.8; const r2 = rollG('#2C2724', 1.6, 0.38); r2.position.set(0.85, 0, -0.3); r2.rotation.y = 0.5; darkSet.add(t, r2); }
  const sackG = new THREE.Group(); { const s = rbox(sackG, 1.4, 0.55, 0.95, 0.2, std('#D8CBB0', { roughness: 1 })); s.position.y = 0.3; const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), std('#F3ECDF', decal())); lb.rotation.x = -Math.PI / 2; lb.position.y = 0.6; sackG.add(lb); }
  const crystalG = new THREE.Group(); const poreTx = canvasTex(256, 256); let poreKey = ''; const poreFace = new THREE.MeshStandardMaterial(decal({ map: poreTx.t, roughness: 0.9 }));
  { const b = rbox(crystalG, 2.2, 1.3, 1.6, 0.06, std('#BDB6AA')); b.position.y = 0.65; const f = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.1), poreFace); f.position.set(0, 0.65, 0.85); crystalG.add(f); }
  const crystalCoatM = std('#F2EEE6', { roughness: 0.6, transparent: true, emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.15 }); const crystalCoat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.5), crystalCoatM); crystalCoat.position.y = 1.36; crystalG.add(crystalCoat);
  const products = { tin: prod(tinBrush, [3.8, 3.6, ZT + 0.004]), pair: prod(pair, [8.6, 3.6, ZT + 0.004]), roll: prod(roll, [13.6, 2.8, ZT + 0.004]), dark: prod(darkSet, [18.6, 3.6, ZT + 0.004]),
    sack: prod(sackG, [23.0, 3.6, ZT + 0.004]), crystal: prod(crystalG, [27.0, 3.6, ZT + 0.004]),
    mixPair(k) { const s = pair.userData.small; s.rotation.z = 1.1 * ease(k); s.position.y = 0.9 * Math.sin(Math.PI * clamp(k)) ; },
    crystal_(soak = 0, pores = 1) { crystalCoat.visible = soak < 0.99; crystalCoatM.opacity = 1 - clamp(soak); crystalCoat.position.y = 1.36 - 0.3 * clamp(soak); crystalCoat.scale.set(1, Math.max(0.05, 1 - clamp(soak)), 1);
      const k = Math.round(clamp(pores) * 12) + ''; if (k !== poreKey) { poreKey = k; const x = poreTx.x; x.fillStyle = '#BDB6AA'; x.fillRect(0, 0, 256, 256); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
        for (let i = 0; i < 70; i++) { const px = r() * 256, py = r() * 256, rr = 2 + r() * 5; x.fillStyle = `rgba(40,34,30,${0.75 * clamp(pores)})`; x.beginPath(); x.arc(px, py, rr, 0, 7); x.fill(); if (pores < 0.98) { x.fillStyle = `rgba(43,179,168,${0.7 * (1 - clamp(pores))})`; x.beginPath(); x.arc(px, py, rr * 0.8, 0, 7); x.fill(); } }
        poreTx.t.needsUpdate = true; } } };
  R(() => { products.mixPair(0); products.crystal_(0, 1); });
  // mixer (generic) + a sack that tips and pours into the drum
  const mixG = add(new THREE.Group()); const mixDrum = new THREE.Group(); { const fm = std('#5F6F86', { roughness: 0.6 }); [[-0.7, 0.5], [0.7, 0.5], [-0.7, -0.5], [0.7, -0.5]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.14), fm); l.position.set(x, 0.8, z); mixG.add(l); });
    const dm = std('#9FB0C6', { roughness: 0.45, metalness: 0.3 }); const d1 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.1, 28), dm); d1.castShadow = true; const d2 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.0, 0.8, 28), dm); d2.position.y = 0.95; const d3 = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.55, 0.0001 + 0.3, 28), dm); d3.position.y = -0.7;
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), std('#3A332E')); mouth.rotation.x = -Math.PI / 2; mouth.position.y = 1.356; mixDrum.add(d1, d2, d3, mouth); mixDrum.position.y = 2.4; mixDrum.rotation.z = -0.5; mixG.add(mixDrum); }
  mixG.position.copy(P(20.4, 3.4, ZT + 0.004));
  const pourSack = new THREE.Group(); { const s = rbox(pourSack, 1.4, 0.6, 0.95, 0.2, std('#E2D3B4', { roughness: 1 })); s.position.set(0, 0, 0); } mixG.add(pourSack);
  const grainM = std('#9E978C', { roughness: 1, transparent: true }); const grain = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.14, 0.9, 10), grainM); mixG.add(grain);
  const MS = 1.8;   // mixer scale (sack + grains live inside the mixer group, local units)
  const mixer = { at: [20.4, 3.4, ZT + 4.6 * MS], set(p, pour = 0, spin = 0) { p = clamp(p); mixG.visible = p > 0.01; mixG.scale.setScalar(MS * Math.max(0.001, backOut(p))); mixDrum.rotation.y = spin * 6;
    pourSack.visible = pour > 0.01 && p > 0.5; const k = ease(prog(pour, 0, 0.4)); pourSack.position.set(-1.3 + 1.4 * k, 4.6 + 0.6 * (1 - k), 0); pourSack.rotation.z = -1.3 * k;
    grain.visible = pour > 0.35 && pour < 0.95 && p > 0.5; grain.position.set(0.62, 4.15, 0); grainM.opacity = 0.9 * (1 - prog(pour, 0.85, 0.95)); } };
  R(() => mixer.set(0));

  // ---------------- application sample block: base + upstand (a corner), layers stack in order
  const SB = { x: 22.5, y: 3.2 }; const sbG = add(new THREE.Group()); sbG.position.copy(P(SB.x, SB.y, ZT + 0.004));
  const sbBaseM = std('#A9A194', { roughness: 0.95 }); box(sbG, -3, 3, -1.4, 1.6, 0, 1.0, sbBaseM); box(sbG, -3, 3, 1.6, 2.4, 0, 3.4, sbBaseM);
  const sbPrep = box(sbG, -2.98, 2.98, -1.38, 1.58, 1.0, 1.04, std('#DCD6CC', { roughness: 0.8 })); const sbPrepUp = box(sbG, -2.98, 2.98, 1.56, 1.6, 1.0, 3.38, std('#DCD6CC', { roughness: 0.8 }));
  const filletGeo = new THREE.CylinderGeometry(0.42, 0.42, 5.9, 3, 1); const fillet = new THREE.Mesh(filletGeo, std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 })); fillet.rotation.z = Math.PI / 2; fillet.rotation.x = Math.PI / 6 + Math.PI; fillet.position.copy(P(0, 1.38, 1.08)); sbG.add(fillet);
  const sbCoat1 = [box(sbG, -2.96, 2.96, -1.36, 1.3, 1.05, 1.1, std('#5FC4BA', { roughness: 0.4 })), box(sbG, -2.96, 2.96, 1.48, 1.55, 1.3, 3.36, std('#5FC4BA', { roughness: 0.4 }))];
  const sbCoat2 = [box(sbG, -2.94, 2.94, -1.34, 1.2, 1.11, 1.17, std('#22968C', { roughness: 0.4 })), box(sbG, -2.94, 2.94, 1.4, 1.47, 1.35, 3.34, std('#22968C', { roughness: 0.4 }))];
  const sbScreed = box(sbG, -2.92, 2.92, -1.32, 1.05, 1.18, 1.5, std('#8F8A82', { roughness: 0.95 }));
  const sample = { tag: (i) => [[SB.x - 2.2, SB.y - 1.4, 1.1], [SB.x + 0.0, SB.y + 1.2, 1.4], [SB.x + 1.4, SB.y - 1.2, 0.0], [SB.x + 2.4, SB.y + 1.5, 2.6], [SB.x - 1.0, SB.y - 1.0, 0.4]][i].map((v, j) => (j === 2 ? v + ZT + 0.004 : v)),
    set(p, ks = []) { p = clamp(p); sbG.visible = p > 0.01; sbG.scale.setScalar(Math.max(0.001, backOut(p)));
      const L = (m, k, dir = 'y') => { k = clamp(k); m.visible = k > 0.01; if (dir === 'x') m.scale.set(Math.max(0.001, ease(k)), 1, 1); else m.scale.set(1, Math.max(0.001, ease(k)), 1); };
      L(sbPrep, ks[0], 'x'); L(sbPrepUp, ks[0], 'x'); const f = clamp(ks[1] || 0); fillet.visible = f > 0.01; fillet.scale.set(Math.max(0.001, backOut(f)), 1, Math.max(0.001, backOut(f)));
      sbCoat1.forEach((m) => L(m, ks[2], 'x')); sbCoat2.forEach((m) => L(m, ks[3], 'x')); L(sbScreed, ks[4], 'x'); } };
  R(() => sample.set(0));

  // ---------------- 3D boards (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset), stand on the tile in front of the soil block
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? ZT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? ZT; const b = { top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw, g,
      set(p, ux = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  const header = (x, w, s, col = '#0E2440', hgt = 110) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 4000, 4000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
  const tickAt = (x, cx, cy, s = 1, col = '#2BB3A8') => { x.strokeStyle = col; x.lineWidth = 11 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 18 * s, cy); x.lineTo(cx - 5 * s, cy + 15 * s); x.lineTo(cx + 21 * s, cy - 20 * s); x.stroke(); };
  // ranked list of blank names (opening): red = 0..1 tint + cross
  const ranked = board(15, 1.6, 0, 6.2, 5.4, 0.8, (x, w, h, red = 0) => { header(x, w, 'TOP 5 · BEST?', '#0E2440');
    for (let i = 0; i < 5; i++) { const y = 170 + i * 92; x.fillStyle = '#0E2440'; corm(x, 60); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 50, y + 4); x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(120, y - 24, w - 180 - i * 40, 48, 14); x.fill(); }
    if (red > 0) { x.fillStyle = `rgba(217,58,43,${0.28 * red})`; x.fillRect(0, 0, w, h); x.strokeStyle = `rgba(217,58,43,${red})`; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(90, 160); x.lineTo(w - 90, h - 60); x.moveTo(w - 90, 160); x.lineTo(90, h - 60); x.stroke(); } });
  ranked.redraw('r0', 0);
  // applicator questions + "IN WRITING" stamp
  const QS = ['which type & system?', 'how many coats?', 'what will protect it?'];
  const questions = board(14.6, 1.6, 0, 6.4, 5.0, 0.8, (x, w, h, n = 0, stamp = 0) => { header(x, w, 'ASK YOUR APPLICATOR', '#0E2440');
    QS.forEach((s, i) => { const y = 190 + i * 100, on = clamp(n - i); x.globalAlpha = 0.25 + 0.75 * on; x.fillStyle = '#EF4B06'; corm(x, 64); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('?', 50, y + 2); x.fillStyle = '#1B2A3C'; corm(x, 56); x.fillText(s, 100, y + 2); x.globalAlpha = 1; });
    if (stamp > 0) { x.save(); x.translate(w * 0.66, h - 80); x.rotate(-0.12); x.globalAlpha = clamp(stamp); x.strokeStyle = '#1FA39A'; x.lineWidth = 9; x.strokeRect(-190, -44, 380, 88); x.fillStyle = '#1FA39A'; inter(x, 46, 900); x.textAlign = 'center'; x.fillText('IN WRITING', 0, 4); x.restore(); } });
  questions.redraw('q0', 0, 0);
  // the waterproofing file (bill · warranty sample · dated photo), items slide in with ks
  const folder = board(15, 1.4, 0, 7.0, 5.2, 0.8, (x, w, h, a = 0, b = 0, c = 0) => { x.fillStyle = '#E9C987'; x.fillRect(0, 0, w, h); x.fillStyle = '#D9B46C'; x.fillRect(0, 0, w * 0.4, 90); x.fillStyle = '#5A4120'; inter(x, 38); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('WATERPROOFING FILE', 36, 48);
    const card = (k, cx, cy, cw, ch, rot, drawIn) => { if (k <= 0) return; x.save(); x.globalAlpha = clamp(k * 1.5); x.translate(cx, cy + 60 * (1 - ease(k))); x.rotate(rot); x.fillStyle = '#FFFFFF'; x.shadowColor = 'rgba(0,0,0,0.25)'; x.shadowBlur = 14; x.fillRect(-cw / 2, -ch / 2, cw, ch); x.shadowBlur = 0; drawIn(cw, ch); x.restore(); };
    card(a, w * 0.2, h * 0.58, 200, 280, -0.06, (cw, ch) => { x.fillStyle = '#1B2A3C'; inter(x, 30); x.textAlign = 'center'; x.fillText('BILL', 0, -ch / 2 + 36); x.fillStyle = '#D9D0C3'; for (let i = 0; i < 5; i++) x.fillRect(-cw / 2 + 24, -ch / 2 + 74 + i * 36, cw - 48 - (i % 2) * 30, 14); });
    card(b, w * 0.5, h * 0.56, 230, 300, 0.03, (cw, ch) => { x.fillStyle = '#1FA39A'; x.fillRect(-cw / 2, -ch / 2, cw, 64); x.fillStyle = '#fff'; inter(x, 26); x.textAlign = 'center'; x.fillText('WARRANTY', 0, -ch / 2 + 34); x.fillStyle = '#9A2A1E'; inter(x, 24); x.fillText('SAMPLE', 0, -ch / 2 + 96); x.fillStyle = '#D9D0C3'; for (let i = 0; i < 4; i++) x.fillRect(-cw / 2 + 24, -ch / 2 + 130 + i * 36, cw - 48, 14); });
    card(c, w * 0.8, h * 0.6, 210, 250, 0.07, (cw, ch) => { x.fillStyle = '#9CC4F0'; x.fillRect(-cw / 2 + 14, -ch / 2 + 14, cw - 28, ch - 90); x.fillStyle = '#F1E4D0'; x.fillRect(-40, -ch / 2 + 60, 80, 70); x.fillStyle = '#1B2A3C'; corm(x, 34); x.textAlign = 'center'; x.fillText('date: __ / __', 0, ch / 2 - 36); }); });
  folder.redraw('f0', 0, 0, 0);
  // closing checklist
  const CHECK = [['terrace', 'flexible + sun'], ['bathroom', 'bond + corners'], ['foundation', 'DPC + drainage'], ['applied right', ''], ['tested', '']];
  const checklist = board(15, 1.2, 0, 6.8, 5.8, 0.7, (x, w, h, n = 0) => { header(x, w, 'WATERPROOFING · BY AREA', '#0E2440', 116);
    CHECK.forEach(([a, b], i) => { const y = 190 + i * 90; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(40, y - 26, 52, 52); const on = clamp(n - i); if (on > 0) tickAt(x, 66, y, 1);
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 54); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(a, 120, y + 2); if (b) { const aw = x.measureText(a).width; corm(x, 40); x.fillStyle = on > 0 ? '#1FA39A' : '#B3ACA3'; x.fillText('· ' + b, 135 + aw, y + 4); } }); });
  checklist.redraw('c0', 0);

  const cams = {
    wide: { s: 15.5, yaw: -0.38, pitch: 1.0, tx: 1060, ty: 600, fx: 15, fy: 17, fz: 9 },
    house: { s: 17, yaw: -0.3, pitch: 1.08, tx: 1080, ty: 580, fx: 15, fy: 18, fz: 12 },
    front: { s: 22, yaw: -0.1, pitch: 1.2, tx: 1060, ty: 620, fx: 15, fy: 8, fz: 4 },
    terrace: { s: 30, yaw: -0.3, pitch: 0.82, tx: 1120, ty: 600, fx: 15, fy: 22, fz: RF },
    terraceC: { s: 46, yaw: -0.15, pitch: 0.9, tx: 1160, ty: 600, fx: 16, fy: 20, fz: RF },
    bath: { s: 105, yaw: 0.2, pitch: 1.18, tx: 1240, ty: 560, fx: 20.3, fy: 17.5, fz: FL2 + 2.4 },
    bathTop: { s: 112, yaw: 0.12, pitch: 0.98, tx: 1240, ty: 580, fx: 20.3, fy: 17.6, fz: FL2 + 0.6 },
    found: { s: 50, yaw: -0.25, pitch: 1.2, tx: 1120, ty: 560, fx: 9.2, fy: 10, fz: 1.8 },
    foundW: { s: 26, yaw: -0.3, pitch: 1.15, tx: 1140, ty: 620, fx: 12, fy: 11, fz: 4 },
    props: { s: 40, yaw: -0.05, pitch: 1.2, tx: 960, ty: 580, fx: 15.5, fy: 3.6, fz: 1.0 },
    mixer: { s: 56, yaw: 0.1, pitch: 1.2, tx: 1160, ty: 600, fx: 22.5, fy: 3.4, fz: 1.6 },
    sample: { s: 92, yaw: -0.2, pitch: 1.12, tx: 1250, ty: 600, fx: SB.x, fy: SB.y, fz: 0.8 },
    board: { s: 74, yaw: -0.05, pitch: 1.2, tx: 1220, ty: 520, fx: 15, fy: 1.5, fz: 2.6 } };

  const F = { root, W, terrace, crack, bath, found, sky, zones, products, mixer, sample, ranked, questions, folder, checklist, cams,
    at: { ZT, ZG, FL1, FL2, RF, HX0, HX1, HY0, HY1, TR, WALL, BA }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
