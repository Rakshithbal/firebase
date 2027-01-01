// Y62 pipes kit (CPVC, uPVC or PPR pipes — which goes where · compare by TYPE, never brands). A G+1 house CUT-AWAY on the lifted 30×40 tile
// (front wall removed: ground-floor kitchen + WC, first-floor bath area) with four COLOUR-CODED pipe runs that draw themselves:
//   hot  (orange)  : solar heater on the terrace → riser → first-floor basin + ground-floor kitchen; a geyser on the first floor → shower (geyser slides)
//   cold (pale blue): overhead tank on the terrace → riser → first-floor shower/basin, ground-floor kitchen + WC
//   out  (grey)    : sump (front-left, in a soil strip cut in section) → trench pipe on a bedding layer → soil berm → riser up the outer right wall
//                    (exposed) → over the parapet → along the terrace (exposed) → into the tank
//   drain (brown, fat): first-floor floor trap → stack → out through the right wall → a sloped run along the ground → an inspection chamber with a lid
// Props (plain 3D objects, BLANK labels, no makers): three pipe samples on stands "CPVC" · "uPVC" · "PPR" + a fatter drainage sample; a sag rig (a pipe
// not made for heat droops red and drips, a teal one replaces it); a magnifier over a printed line of blank blocks; a sun on an arc; teal cover sleeves;
// a vehicle ghost over the trench; joint stations (solvent-cement: cut · clean · coat · push; heat fusion: tool, glow, press; plastic-to-metal: tape ✕ →
// adapter ✓); a pressure gauge (dial with NO numbers), a drip, a tile stack + tiled wall; a pipe bundle with printed blank blocks.
// Boards (3D slabs with canvas faces): "which is best?" → "which goes where?", a SAMPLE drawing with colour-coded lines and type tags, a fusion section
// (clean vs hidden gap), a phone photo card (wall + tape), a photo folder (bathroom · kitchen · terrace), an order card (blank), a closing checklist.
// NO brands, prices, pressure/temperature ratings, sizes, classes, test pressures or durations, setting times. Every set(...) is pure; call reset() per frame.
//
// Coordinates as wptypes35.js: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22).
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#3E8EDB';
export const HOT = '#F25C12', COLD = '#5DB8F2', OUT = '#9AA3AB', DRAIN = '#8F7A66';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cDIM = new THREE.Color('#4A5566');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function cyl(parent, a, b, r, m, seg = 18, open = false) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg, 1, open), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);

export function buildPipes(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, FL1 = 0, FL2 = 8.5, RF = 17;                        // tile top · ground floor · first floor · roof top
  const HX0 = 6, HX1 = 25.6, HY0 = 24, HY1 = 34, WT = 0.5;              // house footprint + wall thickness
  const YI = HY1 - WT, YC = YI - 0.3, YH = YI - 0.75, YG = YI - 1.6;    // inner back face · cold depth · solar-hot depth · geyser-run depth
  const SOIL = { x0: 2, x1: 27.2, y0: 2, y1: 6, z1: 0.9 }, BERM = { x0: 25.75, x1: 26.95, y0: 6.02, y1: 24.6, z1: 0.2 };
  const CH = { x0: 27.1, x1: 29.5, y0: 10.8, y1: 13.4 };                 // inspection chamber

  // ---------------- house (cream, toy-like), front wall removed
  const houseG = add(new THREE.Group()); const houseIn = add(new THREE.Group(), houseG);
  const creamM = std('#F1E4D0', { roughness: 0.9 }), slabM = std('#DCD0BE', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 }), cutM = std('#E2CFB4', { roughness: 0.9 });
  const floorM = std('#E9DCC6', { roughness: 0.8 }), bathFloorM = std('#D7E3E6', { roughness: 0.5 }), terraceTopM = std('#A49C90', { roughness: 0.9 });
  box(houseIn, HX0 - 0.2, HX1 + 0.2, HY0 - 0.2, HY1 + 0.2, ZT + 0.004, FL1, plinthM);
  box(houseIn, HX0 + WT, HX1 - WT, HY0 + 0.02, YI - 0.01, FL1 + 0.002, FL1 + 0.06, floorM, false);
  // ground floor walls (back, left, right, partition)
  box(houseIn, HX0, HX1, YI, HY1, FL1 + 0.003, FL2 - 0.6, creamM); box(houseIn, HX0, HX0 + WT, HY0, YI - 0.004, FL1 + 0.003, FL2 - 0.6, creamM); box(houseIn, HX1 - WT, HX1, HY0, YI - 0.004, FL1 + 0.003, FL2 - 0.6, creamM);
  box(houseIn, 16.0, 16.4, HY0 + 3.0, YI - 0.004, FL1 + 0.07, FL2 - 0.6, creamM);
  // first floor slab (cut edge a shade darker) + first floor walls
  box(houseIn, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, FL2 - 0.6 + 0.003, FL2, [slabM, slabM, floorM, slabM, cutM, slabM]);
  box(houseIn, 16.6, HX1 - WT - 0.01, HY0 + 0.6, YI - 0.02, FL2 + 0.004, FL2 + 0.05, bathFloorM, false);
  box(houseIn, HX0, HX1, YI, HY1, FL2 + 0.003, RF - 0.6, creamM); box(houseIn, HX0, HX0 + WT, HY0, YI - 0.004, FL2 + 0.003, RF - 0.6, creamM); box(houseIn, HX1 - WT, HX1, HY0, YI - 0.004, FL2 + 0.003, RF - 0.6, creamM);
  box(houseIn, 16.0, 16.35, HY0 + 5, YI - 0.004, FL2 + 0.06, FL2 + 3.0, creamM);   // low screen wall between the room and the bath area
  // roof slab + parapet
  box(houseIn, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, RF - 0.6 + 0.003, RF, [slabM, slabM, terraceTopM, slabM, cutM, slabM]);
  const PT = 0.4, PH = 1.3;
  box(houseIn, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY0 - 0.3 + PT, RF + 0.003, RF + PH, creamM); box(houseIn, HX0 - 0.3, HX1 + 0.3, HY1 + 0.3 - PT, HY1 + 0.3, RF + 0.003, RF + PH, creamM);
  box(houseIn, HX0 - 0.3, HX0 - 0.3 + PT, HY0 - 0.3 + PT + 0.003, HY1 + 0.3 - PT - 0.003, RF + 0.003, RF + PH, creamM); box(houseIn, HX1 + 0.3 - PT, HX1 + 0.3, HY0 - 0.3 + PT + 0.003, HY1 + 0.3 - PT - 0.003, RF + 0.003, RF + PH, creamM);
  // side-wall windows (outer faces) so the box reads as a house
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 }), frameM = std('#8A5A3A', { roughness: 0.6 });
  [[FL1 + 2.6], [FL2 + 2.6]].forEach(([z]) => { box(houseIn, HX0 - 0.12, HX0 - 0.02, 27, 30, z, z + 3.2, frameM); box(houseIn, HX0 - 0.18, HX0 - 0.1, 27.25, 29.75, z + 0.25, z + 2.95, glassM, false); });
  // fixtures: kitchen counter + sink (GF left), WC (GF right), basin + shower head (FF bath), all generic
  const whiteM = std('#F7F7F4', { roughness: 0.3 }), chromeM = std('#C3CCD4', { metalness: 0.6, roughness: 0.3 }), counterM = std('#B9A58C', { roughness: 0.7 });
  box(houseIn, 7.0, 13.6, YI - 2.0, YI - 0.02, FL1 + 0.07, FL1 + 2.9, counterM); box(houseIn, 6.9, 13.7, YI - 2.15, YI - 0.02, FL1 + 2.9 + 0.002, FL1 + 3.1, std('#5E6A78', { roughness: 0.5 }));
  box(houseIn, 9.2, 11.2, YI - 1.7, YI - 0.4, FL1 + 3.1 + 0.002, FL1 + 3.16, std('#9FB0BE', { metalness: 0.5, roughness: 0.3 }), false);
  { const wc = rbox(houseIn, 1.6, 1.4, 2.2, 0.35, whiteM); wc.position.copy(P(22.5, YI - 1.3, FL1 + 0.75)); const cs = rbox(houseIn, 1.8, 1.6, 0.6, 0.15, whiteM); cs.position.copy(P(22.5, YI - 0.35, FL1 + 2.0)); }
  { const b = rbox(houseIn, 2.0, 0.5, 1.3, 0.18, whiteM); b.position.copy(P(18.3, YI - 0.75, FL2 + 3.2)); cyl(houseIn, [18.3, YI - 0.05, FL2 + 3.75], [18.3, YI - 0.75, FL2 + 3.75], 0.08, chromeM, 10); }
  { cyl(houseIn, [24.3, YI - 0.05, FL2 + 7.2], [24.3, YI - 0.9, FL2 + 7.2], 0.07, chromeM, 10); const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.22, 0.18, 20), chromeM); hd.position.copy(P(24.3, YI - 0.95, FL2 + 7.1)); houseIn.add(hd);
    const mx = rbox(houseIn, 0.7, 0.5, 0.3, 0.08, chromeM); mx.position.copy(P(24.3, YI - 0.12, FL2 + 3.2)); }
  // terrace: overhead tank (back-right) + solar heater (back-left), generic
  const tankM = std('#D9D4C8', { roughness: 0.6 });
  { const st = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.9, 32), std('#B8AFA2')); st.position.copy(P(22.5, 29.5, RF + 0.45)); st.castShadow = true; houseIn.add(st);
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 3.0, 32), tankM); tk.position.copy(P(22.5, 29.5, RF + 0.9 + 1.5)); tk.castShadow = true; houseIn.add(tk);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.1, 0.3, 28), std('#BEB7AA')); lid.position.copy(P(22.5, 29.5, RF + 3.9 + 0.15)); houseIn.add(lid); }
  { const g = add(new THREE.Group(), houseIn); const panel = rbox(g, 4.4, 0.18, 2.8, 0.06, std('#2E4A6E', { roughness: 0.3, metalness: 0.3 })); panel.position.copy(P(10, 29.4, RF + 1.6)); panel.rotation.x = 0.6;
    const grid = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 2.5), new THREE.MeshStandardMaterial(decal({ map: canvasTex(256, 160, (x, w, h) => { x.fillStyle = '#35577F'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8FB4DA'; x.lineWidth = 3; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); } }).t, roughness: 0.3 })));
    grid.rotation.x = -Math.PI / 2; grid.position.set(0, 0.1, 0); panel.add(grid);
    const st = std('#7D8794', { metalness: 0.4, roughness: 0.5 }); cyl(g, [8.1, 28.6, RF + 0.02], [8.1, 30.2, RF + 2.6], 0.08, st, 8); cyl(g, [11.9, 28.6, RF + 0.02], [11.9, 30.2, RF + 2.6], 0.08, st, 8);
    cyl(g, [8.1, 31.6, RF + 0.02], [8.1, 31.6, RF + 2.3], 0.08, st, 8); cyl(g, [11.9, 31.6, RF + 0.02], [11.9, 31.6, RF + 2.3], 0.08, st, 8);
    cyl(g, [7.8, 31.2, RF + 2.9], [12.2, 31.2, RF + 2.9], 0.55, std('#E4E0D8', { roughness: 0.5 }), 24); }

  // ---------------- soil strip in section (front), sump, trench, berm, inspection chamber
  const dots = (bg, dot, n, r0, r1, seed) => { const tx = canvasTex(512, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { x.fillStyle = dot[i % dot.length]; x.beginPath(); x.ellipse(r() * w, r() * h, r0 + r() * (r1 - r0), (r0 + r() * (r1 - r0)) * 0.7, r() * 3, 0, 7); x.fill(); } }).t;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(4, 1); return tx; };
  const soilM = std('#FFFFFF', { map: dots('#8A6440', ['#6E4E32', '#9E7850', '#5E412A'], 260, 2, 7, 7), roughness: 0.97 }), topM = std('#C8B07F', { roughness: 0.95 });
  const soilG = add(new THREE.Group());
  box(soilG, SOIL.x0, SOIL.x1, SOIL.y0, SOIL.y1, ZT + 0.004, SOIL.z1, [soilM, soilM, topM, soilM, soilM, soilM]);
  box(soilG, BERM.x0, BERM.x1, BERM.y0, BERM.y1, ZT + 0.004, BERM.z1, [soilM, soilM, topM, soilM, soilM, soilM]);
  // sump in section: concrete walls proud of the front face + water + lid on top
  const concM = std('#BDB6AA', { roughness: 0.85 }), waterM = std(WATER, { roughness: 0.2, emissive: new THREE.Color(WATER), emissiveIntensity: 0.2 });
  box(soilG, 2.6, 6.4, SOIL.y0 - 0.08, SOIL.y0 + 2.6, ZT + 0.1, SOIL.z1 + 0.15, concM);
  box(soilG, 3.0, 6.0, SOIL.y0 - 0.14, SOIL.y0 + 2.2, ZT + 0.3, SOIL.z1 - 0.1, std('#3B4B5E', { roughness: 0.9 }));
  box(soilG, 3.02, 5.98, SOIL.y0 - 0.16, SOIL.y0 + 2.18, ZT + 0.32, 0.3, waterM);
  box(soilG, 2.5, 6.5, SOIL.y0 + 0.2, SOIL.y0 + 2.9, SOIL.z1 + 0.15 + 0.004, SOIL.z1 + 0.32, std('#A39B8E'));
  // trench: bedding band + backfill band (both proud decal boxes on the section face), pipe moves between shallow and proper depth
  const bedM = std('#E3CC96', { roughness: 0.95 }), backM = std('#7A5A3A', { roughness: 0.95, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const ZDEEP = -0.6, ZSH = 0.5, PR = 0.28;
  const bed = box(soilG, 6.5, 26.0, SOIL.y0 - 0.1, SOIL.y0 + 0.9, ZDEEP - PR - 0.3, ZDEEP - PR + 0.02, bedM);
  const backG = add(new THREE.Group(), soilG); backG.position.copy(P(0, 0, ZDEEP - PR)); const backIn = add(new THREE.Group(), backG); backIn.position.copy(P(0, 0, -(ZDEEP - PR)));
  box(backIn, 6.5, 26.0, SOIL.y0 - 0.06, SOIL.y0 + 0.9, ZDEEP - PR + 0.03, SOIL.z1 - 0.02, backM);
  const backLine = box(backIn, 6.5, 26.0, SOIL.y0 - 0.1, SOIL.y0 + 0.2, SOIL.z1 - 0.14, SOIL.z1 - 0.04, std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 }), false);
  const trenchM = std(OUT, { roughness: 0.5, emissive: new THREE.Color(OUT), emissiveIntensity: 0.12 });
  const trenchPipe = cyl(soilG, [6.4, SOIL.y0, 0], [26.1, SOIL.y0, 0], PR, trenchM, 20);
  const trenchZ = trenchPipe.position.y;
  const crackC = canvasTex(256, 64, (x, w, h) => { x.strokeStyle = '#2A0F0A'; x.lineWidth = 6; x.beginPath(); x.moveTo(10, 30); [40, 70, 100, 130, 160, 190, 220, 246].forEach((px, i) => x.lineTo(px, 30 + (i % 2 ? 14 : -12))); x.stroke(); });
  const crackM = new THREE.MeshBasicMaterial(decal({ map: crackC.t, transparent: true, depthWrite: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const crackMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), crackM); soilG.add(crackMesh);
  const trench = { pipeAt: (x = 16) => [x, SOIL.y0, ZDEEP + trenchOff], bedAt: [16, SOIL.y0, ZDEEP - PR - 0.15], topAt: [16, SOIL.y0, SOIL.z1], sumpAt: [4.5, SOIL.y0, SOIL.z1 + 0.3],
    set({ depth = 1, bedA = 1, back = 1, crack = 0, red = 0, glow = 0 } = {}) { trenchOff = (ZSH - ZDEEP) * (1 - clamp(depth)); trenchPipe.position.y = trenchZ + ZDEEP + trenchOff;
      bed.visible = bedA > 0.01; bed.scale.set(Math.max(0.001, ease(bedA)), 1, 1); backG.visible = back > 0.01; backG.scale.set(1, Math.max(0.001, ease(back)), 1); backLine.visible = back > 0.6;
      trenchM.color.set(OUT).lerp(cRED, clamp(red)); trenchM.emissive.set(OUT).lerp(cRED, clamp(red)); trenchM.emissiveIntensity = 0.12 + 0.6 * Math.max(clamp(red), clamp(glow));
      crackMesh.visible = crack > 0.01; crackMesh.position.copy(P(12.5, SOIL.y0 - PR - 0.03, ZDEEP + trenchOff)); crackMesh.scale.set(Math.max(0.01, crack), 1, 1); } };
  let trenchOff = 0; R(() => trench.set({}));
  // inspection chamber with a lid (front-right)
  box(soilG, CH.x0, CH.x1, CH.y0, CH.y1, ZT + 0.004, 0.0, concM);
  const chLid = box(soilG, CH.x0 + 0.15, CH.x1 - 0.15, CH.y0 + 0.15, CH.y1 - 0.15, 0.003, 0.16, std('#6F6A63', { roughness: 0.6 }));

  // ---------------- pipe runs (polylines that draw themselves)
  function pline(pts, r, m, jm, parent = root) {
    const g = add(new THREE.Group(), parent); const segs = []; let L = 0; const joints = [];
    for (let i = 0; i < pts.length - 1; i++) { const A = P(...pts[i]), B = P(...pts[i + 1]), d = B.clone().sub(A), len = d.length(); const geo = new THREE.CylinderGeometry(r, r, len, 16); geo.translate(0, len / 2, 0);
      const me = new THREE.Mesh(geo, m); me.position.copy(A); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; g.add(me); segs.push({ me, len, L0: L }); L += len;
      if (i > 0) { const j = new THREE.Mesh(new THREE.SphereGeometry(r * 1.32, 14, 10), jm); j.position.copy(A); g.add(j); joints.push({ j, L0: segs[i].L0 }); } }
    return { g, L, set(p) { const d = clamp(p) * L; g.visible = p > 0.001; segs.forEach((s) => { const k = clamp((d - s.L0) / s.len); s.me.visible = k > 0.001; s.me.scale.y = Math.max(0.001, k); }); joints.forEach((o) => { o.j.visible = d >= o.L0 - 0.01; }); } };
  }
  function line(color, r, polys, o = {}) {
    const m = std(color, { roughness: 0.45, emissive: new THREE.Color(color), emissiveIntensity: 0.12 }), jm = std(color, { roughness: 0.55, emissive: new THREE.Color(color), emissiveIntensity: 0.08 });
    m.color.offsetHSL(0, 0, 0); jm.color.multiplyScalar(0.86);
    const base = new THREE.Color(color), baseJ = jm.color.clone();
    const ps = polys.map(([pts, a, b, mm]) => ({ pl: pline(pts, r, mm || m, jm), a, b }));
    const L = { m, jm, ps, set(p) { ps.forEach((q) => q.pl.set((p - q.a) / (q.b - q.a))); },
      look(glow = 0, dim = 0) { m.color.copy(base).lerp(cDIM, clamp(dim)); jm.color.copy(baseJ).lerp(cDIM, clamp(dim)); m.emissiveIntensity = (0.12 + 0.75 * clamp(glow)) * (1 - 0.85 * clamp(dim)); jm.emissiveIntensity = m.emissiveIntensity * 0.7; } };
    R(() => { L.set(0); L.look(0, 0); }); return L;
  }
  // cold: tank → riser at x=20 (back wall) → FF shower + basin, GF kitchen + WC
  const cold = line(COLD, 0.13, [
    [[[21.2, 29.5, RF + 1.2], [20, 29.5, RF + 1.2], [20, YC, RF + 1.2], [20, YC, FL1 + 3.8]], 0, 0.55],
    [[[20, YC, FL2 + 4.3], [24.0, YC, FL2 + 4.3], [24.0, YC, FL2 + 3.4]], 0.3, 0.7],
    [[[20, YC, FL2 + 4.3], [18.0, YC, FL2 + 4.3], [18.0, YC, FL2 + 3.6]], 0.32, 0.7],
    [[[20, YC, FL1 + 3.8], [9.5, YC, FL1 + 3.8], [9.5, YC, FL1 + 3.3]], 0.55, 1],
    [[[20, YC, FL1 + 3.8], [22.5, YC, FL1 + 3.8], [22.5, YC, FL1 + 2.8]], 0.6, 1]]);
  cold.at = { tank: [22.5, 29.5, RF + 4.2], riser: [20, YC, FL2 + 1.5], ff: [22, YC, FL2 + 4.3], gf: [14, YC, FL1 + 3.8], wc: [22.5, YC, FL1 + 3.0], sink: [9.5, YC, FL1 + 3.6] };
  // hot (solar): solar tank → riser at x=11.5 → GF kitchen + FF basin
  const hot = line(HOT, 0.13, [
    [[[11.5, 31.2, RF + 2.4], [11.5, YH, RF + 2.4], [11.5, YH, FL1 + 4.4], [10.3, YH, FL1 + 4.4], [10.3, YH, FL1 + 3.3]], 0, 0.8],
    [[[11.5, YH, FL2 + 4.9], [18.6, YH, FL2 + 4.9], [18.6, YH, FL2 + 3.7]], 0.35, 1]]);
  hot.at = { solar: [10, 30, RF + 3.4], riser: [11.5, YH, FL2 + 2.5], kitchen: [10.3, YH, FL1 + 4.4], basin: [18.6, YH, FL2 + 4.9] };
  // outdoor: trench is its own object; berm run + riser (exposed) + terrace run (exposed, own material for the sun scene)
  const expM = std(OUT, { roughness: 0.5, emissive: new THREE.Color(OUT), emissiveIntensity: 0.12 });
  const out = line(OUT, 0.2, [
    [[[26.35, 5.5, -0.62], [26.35, 24, -0.62], [26.35, 24, RF + 1.6]], 0, 0.6],
    [[[26.35, 24, RF + 1.6], [25.75, 24, RF + 1.6], [25.75, 29.5, RF + 1.6], [24.0, 29.5, RF + 1.6]], 0.6, 1, expM]]);
  out.at = { riser: [26.35, 24, RF - 4], terrace: [25.75, 27, RF + 1.8], berm: [26.35, 13, 0.2] };
  const uvBase = new THREE.Color(OUT), uvBad = new THREE.Color('#E3B5A8');
  out.uv = (k) => { k = clamp(k); expM.color.copy(uvBase).lerp(uvBad, k); expM.emissive.copy(uvBase).lerp(cRED, k); expM.emissiveIntensity = 0.12 + 0.55 * k; expM.roughness = 0.5 + 0.45 * k; };
  R(() => out.uv(0));
  // cover sleeves on the exposed riser + terrace run (teal), grow with p
  const sleeveM = std(TEAL, { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3 });
  const sleeves = [pline([[26.35, 24, 0.3], [26.35, 24, RF + 1.6], [25.75, 24, RF + 1.6], [25.75, 29.5, RF + 1.6], [24.3, 29.5, RF + 1.6]], 0.3, sleeveM, sleeveM)];
  const cover = { set(p) { sleeves.forEach((s) => s.set(p)); } }; R(() => cover.set(0));
  // drainage: FF trap → stack → out through the right wall → sloped run → chamber; GF WC branch
  const drain = line(DRAIN, 0.3, [
    [[[24.4, YI - 1.4, FL2 + 0.3], [24.4, YI - 1.4, FL1 + 0.7], [28.3, YI - 1.4, FL1 + 0.7], [28.3, CH.y1 - 0.1, -0.35]], 0, 1],
    [[[22.5, YI - 2.6, FL1 + 0.5], [22.5, YI - 1.4, FL1 + 0.7]], 0.2, 0.5]]);
  drain.at = { stack: [24.4, YI - 1.4, FL2 - 3], run: [28.3, 22, 0.2], chamber: [(CH.x0 + CH.x1) / 2, (CH.y0 + CH.y1) / 2, 0.3] };
  const trap = box(houseIn, 24.0, 24.8, YI - 1.8, YI - 1.0, FL2 + 0.055, FL2 + 0.1, std('#8C959E', { metalness: 0.5, roughness: 0.4 }), false);
  const chamber = { lid(k) { chLid.position.y = 0.0815 + 0.9 * clamp(k); chLid.rotation.z = -0.5 * clamp(k); } }; R(() => chamber.lid(0));
  // geyser (FF, slides from the room into the bath area) + its hot run to the shower
  const geyG = add(new THREE.Group()); const geyBody = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.2, 28), whiteM); geyBody.castShadow = true; geyG.add(geyBody);
  const geyBand = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.22, 28), std(HOT, { emissive: new THREE.Color(HOT), emissiveIntensity: 0.4 })); geyBand.position.y = 0.55; geyG.add(geyBand);
  const hotM2 = std(HOT, { roughness: 0.45, emissive: new THREE.Color(HOT), emissiveIntensity: 0.12 });
  const gStub = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1, 14), hotM2); gStub.castShadow = true; root.add(gStub);
  const gRun = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1, 14), hotM2); gRun.rotation.z = Math.PI / 2; gRun.castShadow = true; root.add(gRun);
  const gTail = pline([[24.3, YG, FL2 + 3.5], [24.3, YG, FL2 + 3.2], [24.3, YI - 0.2, FL2 + 3.2]], 0.13, hotM2, hotM2);
  const geyser = { x: 22, at: () => [geyser.x, YG, FL2 + 5.4], set(p, x = 22, run = 1, glow = 0) { p = clamp(p); geyser.x = x; geyG.visible = p > 0.01; geyG.position.copy(P(x, YG, FL2 + 5.4)); geyG.scale.setScalar(Math.max(0.001, backOut(p)));
      const rv = clamp(run) * (p > 0.5 ? 1 : 0); const L = 24.3 - x; gStub.visible = gRun.visible = rv > 0.01; gStub.position.copy(P(x, YG, FL2 + 4.3 - 0.4)); gStub.scale.y = 0.8 * rv;
      gRun.scale.y = Math.max(0.001, L * rv); gRun.position.copy(P(x + L * rv / 2, YG, FL2 + 3.5)); gTail.set((rv - 0.8) / 0.2); hotM2.emissiveIntensity = 0.12 + 0.75 * clamp(glow); } };
  R(() => geyser.set(0, 22, 0));

  // ---------------- samples on stands (middle zone)
  const SY = 15.5, standM = std('#5F6F86', { roughness: 0.6 });
  function sample(x, name, color, r, len = 3.4) {
    const g = add(new THREE.Group()); g.position.copy(P(x, SY, ZT)); const rise = add(new THREE.Group(), g);
    box(rise, -0.7, 0.7, -0.5, 0.5, 0.004, 0.18, standM); cyl(rise, [0, 0, 0.18], [0, 0, 1.6 - r], 0.1, standM, 10);
    const cr = box(rise, -0.5, 0.5, -0.25, 0.25, 1.6 - r - 0.2, 1.6 - r + 0.02, standM);
    const pm = std(color, { roughness: 0.42, emissive: new THREE.Color(color), emissiveIntensity: 0.05 });
    const pipe = cyl(rise, [-len / 2, 0, 1.6 + 0.03], [len / 2, 0, 1.6 + 0.03], r, pm, 28);
    const inner = std('#2B3442', { roughness: 0.9 }); [-1, 1].forEach((sgn) => { const d = new THREE.Mesh(new THREE.CircleGeometry(r * 0.78, 24), new THREE.MeshStandardMaterial(decal({ color: '#2B3442', roughness: 0.9 }))); d.position.copy(P(sgn * (len / 2 + 0.012), 0, 1.63)); d.rotation.y = sgn * Math.PI / 2; rise.add(d); });
    const lc = canvasTex(1024, 560, (x2, w, h) => { x2.fillStyle = '#FBF6EE'; x2.fillRect(0, 0, w, h); x2.fillStyle = '#0E2440'; inter(x2, 104, 900); x2.textAlign = 'center'; x2.textBaseline = 'middle';
      for (let i = 0; i < 2; i++) { x2.save(); x2.translate(w * (0.125 + i * 0.5), h / 2); x2.rotate(Math.PI / 2); x2.fillText(name, 0, 6); x2.restore(); } });
    const lab = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.035, r + 0.035, 1.3, 40, 1, true), new THREE.MeshStandardMaterial(decal({ map: lc.t, roughness: 0.6 })));
    lab.rotation.set(0, 0, Math.PI / 2); lab.position.copy(P(0, 0, 1.63)); rise.add(lab);
    // printed line of blank blocks (along the pipe, shown on demand)
    const prc = canvasTex(1024, 64, (x2, w, h) => { x2.clearRect(0, 0, w, h); x2.fillStyle = '#2B3442'; for (let i = 0; i < 9; i++) x2.fillRect(20 + i * 112, 20, 70 + (i % 3) * 10, 24); });
    const prM = new THREE.MeshBasicMaterial(decal({ map: prc.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(len * 0.36, 0.2), prM); pr.position.copy(P(-len * 0.28, -r - 0.045, 1.63)); rise.add(pr);
    const o = { g, top: [x, SY, ZT + 1.6 + r + 0.9], mid: [x, SY, ZT + 1.6], end: [x - len / 2, SY, ZT + 1.6], printAt: [x - len * 0.28, SY - r, ZT + 1.6], pm, base: new THREE.Color(color),
      set(p, glow = 0, tint = 0) { p = clamp(p); g.visible = p > 0.01; g.position.copy(P(x, SY, ZT + 3 * (1 - ease(p)))); g.scale.setScalar(Math.max(0.001, backOut(p)));
        pm.emissive.copy(o.base).lerp(new THREE.Color(ORANGE), clamp(glow)); pm.emissiveIntensity = 0.05 + 0.5 * clamp(glow); },
      print(k) { pr.visible = k > 0.01; prM.opacity = clamp(k); } };
    R(() => { o.set(0); o.print(0); }); return o;
  }
  const samples = { cpvc: sample(8.6, 'CPVC', '#E6D3A8', 0.34), upvc: sample(13.6, 'uPVC', '#A9B1B8', 0.34), ppr: sample(18.6, 'PPR', '#CFE3D6', 0.34), drain: sample(23.2, 'DRAIN', DRAIN, 0.62, 3.2) };
  // magnifier (3D: ring + handle + glass disc)
  const magG = add(new THREE.Group()); { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.09, 12, 40), std('#2B3442', { metalness: 0.4, roughness: 0.4 })); magG.add(ring);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.72, 32), new THREE.MeshStandardMaterial({ color: '#CFE8FF', transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false })); gl.position.z = 0.01; magG.add(gl);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.2, 10), std('#A0683C')); h.position.set(0.75, -0.95, 0); h.rotation.z = 0.65; magG.add(h); }
  const mag = { set(p, at) { p = clamp(p); magG.visible = p > 0.01; if (!magG.visible) return; magG.position.copy(P(at[0], at[1] - 0.9, at[2] + 0.1)); magG.scale.setScalar(Math.max(0.001, backOut(p))); } }; R(() => mag.set(0));

  // ---------------- sag rig: a pipe not made for heat droops (red) + drips; a teal pipe replaces it
  const sagG = add(new THREE.Group()); const SGX0 = 11.8, SGX1 = 18.2, SGZ = ZT + 2.7, SGY = 15.5;
  [SGX0, SGX1].forEach((x) => { box(sagG, x - 0.35, x + 0.35, SGY - 0.35, SGY + 0.35, ZT + 0.004, ZT + 0.2, standM); cyl(sagG, [x, SGY, ZT + 0.2], [x, SGY, SGZ - 0.25], 0.12, standM, 10); box(sagG, x - 0.35, x + 0.35, SGY - 0.2, SGY + 0.2, SGZ - 0.42, SGZ - 0.2, standM); });
  const sagGeo = new THREE.CylinderGeometry(0.2, 0.2, SGX1 - SGX0 + 0.6, 16, 40); sagGeo.rotateZ(Math.PI / 2); const sag0 = sagGeo.attributes.position.array.slice();
  const sagM = std('#E8E2D6', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const sagPipe = new THREE.Mesh(sagGeo, sagM); sagPipe.castShadow = true; sagPipe.position.copy(P((SGX0 + SGX1) / 2, SGY, SGZ)); sagG.add(sagPipe);
  const fixPipe = cyl(sagG, [SGX0 - 0.3, SGY, SGZ], [SGX1 + 0.3, SGY, SGZ], 0.2, std(TEAL, { roughness: 0.45, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 }), 16);
  const heatArrows = []; const arM = std(HOT, { emissive: new THREE.Color(HOT), emissiveIntensity: 0.6 });
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 12), arM); c.rotation.z = -Math.PI / 2; sagG.add(c); heatArrows.push(c); }
  const drips = []; const dripM = std(WATER, { roughness: 0.15, emissive: new THREE.Color(WATER), emissiveIntensity: 0.35 });
  for (let i = 0; i < 3; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), dripM); d.scale.y = 1.4; sagG.add(d); drips.push(d); }
  let sagKey = '';
  const sagRig = { mid: [(SGX0 + SGX1) / 2, SGY, ZT + 2.7], top: [(SGX0 + SGX1) / 2, SGY, ZT + 3.6],
    set({ p = 0, droop = 0, drip = 0, fix = 0, heat = 0, t = 0 } = {}) { p = clamp(p); sagG.visible = p > 0.01; if (!sagG.visible) return; sagG.scale.setScalar(Math.max(0.001, backOut(p)));
      const k = Math.round(clamp(droop) * 40) + ''; if (k !== sagKey) { sagKey = k; const a = sagGeo.attributes.position.array, half = (SGX1 - SGX0 + 0.6) / 2;
        for (let i = 0; i < a.length; i += 3) { const u = clamp((sag0[i] + half) / (2 * half)); a[i] = sag0[i]; a[i + 1] = sag0[i + 1] - 1.3 * clamp(droop) * Math.sin(Math.PI * u); a[i + 2] = sag0[i + 2]; } sagGeo.attributes.position.needsUpdate = true; sagGeo.computeVertexNormals(); }
      const bad = clamp(droop); sagM.color.set('#E8E2D6').lerp(cRED, bad * 0.8); sagM.emissiveIntensity = 0.4 * bad; sagPipe.visible = fix < 0.5; fixPipe.visible = fix >= 0.5; fixPipe.scale.set(1, Math.max(0.001, clamp((fix - 0.5) * 2)), 1);
      heatArrows.forEach((c, i) => { const u = ((t * 0.8 + i / 3) % 1); c.visible = heat > 0.01; c.position.copy(P(SGX0 - 0.6 + u * (SGX1 - SGX0 + 1.2), SGY, SGZ + 0.55 - (fix < 0.5 ? 0.9 * bad * Math.sin(Math.PI * clamp(u)) : 0))); c.scale.setScalar(Math.max(0.001, heat * Math.sin(Math.PI * u))); });
      drips.forEach((d, i) => { const u = ((t * 0.9 + i * 0.37) % 1); d.visible = drip > 0.01 && fix < 0.5; d.position.copy(P((SGX0 + SGX1) / 2 - 0.8 + i * 0.8, SGY, SGZ - 0.9 * bad - 0.3 - u * 2.2)); d.scale.setScalar(Math.max(0.001, clamp(drip) * (1 - u * 0.4))); d.scale.y *= 1.4; }); } };
  R(() => sagRig.set({}));

  // ---------------- sun on an arc over the terrace
  const sunM = new THREE.MeshBasicMaterial({ color: '#FFC044', toneMapped: false }); const sunS = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), sunM); root.add(sunS);
  const sunHalo = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.9, 40), new THREE.MeshBasicMaterial({ color: '#FFD27A', transparent: true, opacity: 0.45, toneMapped: false, side: THREE.DoubleSide, depthWrite: false })); root.add(sunHalo);
  const sun = { pos: [15, 25, RF + 10], set(p, arc = 0.5, cam = null) { p = clamp(p); sunS.visible = sunHalo.visible = p > 0.01; const a = Math.PI * (0.1 + 0.8 * clamp(arc)); sun.pos = [18 + 10 * Math.cos(a), 27, RF + 4 + 4.5 * Math.sin(a)];
      sunS.position.copy(P(...sun.pos)); sunHalo.position.copy(sunS.position); sunS.scale.setScalar(Math.max(0.001, p)); sunHalo.scale.setScalar(Math.max(0.001, p)); if (cam) sunHalo.quaternion.copy(cam.quaternion); } };
  R(() => sun.set(0));

  // ---------------- vehicle ghost over the trench
  const vehG = add(new THREE.Group()); const ghostM = new THREE.MeshStandardMaterial({ color: '#EAF2FF', transparent: true, opacity: 0.42, roughness: 0.4, depthWrite: false });
  { const b = rbox(vehG, 4.4, 1.2, 2.2, 0.3, ghostM); b.position.set(0, 1.0, 0); b.castShadow = false; const c = rbox(vehG, 2.4, 0.9, 2.0, 0.3, ghostM); c.position.set(-0.3, 1.95, 0); c.castShadow = false;
    [[-1.4, 1], [1.4, 1], [-1.4, -1], [1.4, -1]].forEach(([dx, dz]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.35, 16), new THREE.MeshStandardMaterial({ color: '#C9D4E3', transparent: true, opacity: 0.55, depthWrite: false })); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.45, dz * 0.95); vehG.add(w); }); }
  const vehicle = { set(p, x) { p = clamp(p); vehG.visible = p > 0.01; vehG.position.copy(P(x, 4.0, SOIL.z1 + 0.01)); vehG.scale.setScalar(Math.max(0.001, p)); } }; R(() => vehicle.set(0, 0));

  // ---------------- joint stations (middle zone, big scale)
  const JY = 15.5, JZ = ZT + 1.9, jStand = (g, x0, x1) => { [x0, x1].forEach((x) => { box(g, x - 0.3, x + 0.3, JY - 0.3, JY + 0.3, ZT + 0.004, ZT + 0.16, standM); cyl(g, [x, JY, ZT + 0.16], [x, JY, JZ - 0.5], 0.09, standM, 8); }); };
  // (1) solvent cement: pipe slides right into a coupler; cut ring + offcut, cleaning pad, coat band
  const solG = add(new THREE.Group()); const SX = 8.6; jStand(solG, SX - 2.2, SX + 1.6);
  const cpvcM = std('#E6D3A8', { roughness: 0.42 }); const solPipeG = add(new THREE.Group(), solG); const solPipe = cyl(solPipeG, [SX - 3.4, JY, JZ], [SX + 0.2, JY, JZ], 0.42, cpvcM, 28);
  const offcut = cyl(solG, [SX + 0.2, JY, JZ], [SX + 0.6, JY, JZ], 0.42, cpvcM, 28);
  const coupler = cyl(solG, [SX + 0.9, JY, JZ], [SX + 2.5, JY, JZ], 0.56, std('#D9C493', { roughness: 0.4 }), 28);
  const coatM = std('#F4E27A', { roughness: 0.3, emissive: new THREE.Color('#F4E27A'), emissiveIntensity: 0.3, transparent: true, opacity: 0.9 });
  const coat = cyl(solPipeG, [SX - 0.6, JY, JZ], [SX + 0.2, JY, JZ], 0.46, coatM, 28);
  const pad = rbox(solG, 0.5, 0.9, 0.9, 0.12, std('#5A8FC0', { roughness: 0.9 }));
  const cutRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 40), new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false })); cutRing.rotation.y = Math.PI / 2; cutRing.position.copy(P(SX + 0.2, JY, JZ)); solG.add(cutRing);
  const solvent = { at: [SX, JY, JZ + 0.8], joint: [SX + 0.9, JY, JZ + 0.6], set({ p = 0, cut = 0, clean = 0, coatK = 0, push = 0, glow = 0 } = {}) { p = clamp(p); solG.visible = p > 0.01; if (!solG.visible) return; solG.scale.setScalar(Math.max(0.001, backOut(p)));
      cutRing.visible = cut > 0.05 && cut < 0.95; offcut.visible = cut < 0.99; offcut.position.copy(P(SX + 0.4 + 0.5 * ease(cut), JY, JZ - 2.5 * Math.pow(clamp(cut - 0.3) / 0.7, 2))); offcut.rotation.z = Math.PI / 2 - 1.2 * clamp(cut - 0.4);
      pad.visible = clean > 0.01 && clean < 0.99; pad.position.copy(P(SX - 0.2, JY - 0.55, JZ + 0.9 - 1.8 * clean));
      coat.visible = coatK > 0.01; coat.scale.y = Math.max(0.001, ease(coatK));
      solPipeG.position.x = 1.35 * ease(push); cpvcM.emissive = cpvcM.emissive || new THREE.Color(); cpvcM.emissive.set(TEAL); cpvcM.emissiveIntensity = 0.35 * clamp(glow); } };
  R(() => solvent.set({}));
  // (2) heat fusion: generic heating tool between a PPR pipe and a socket fitting; both ends glow, tool lifts, they press together
  const fusG = add(new THREE.Group()); const FX = 16; jStand(fusG, FX - 2.4, FX + 2.4);
  const pprM = std('#CFE3D6', { roughness: 0.42, emissive: new THREE.Color(HOT), emissiveIntensity: 0 }), fitM = std('#BCD6C6', { roughness: 0.42, emissive: new THREE.Color(HOT), emissiveIntensity: 0 });
  const fPipeG = add(new THREE.Group(), fusG); cyl(fPipeG, [FX - 4, JY, JZ], [FX - 0.6, JY, JZ], 0.42, pprM, 28);
  const fFitG = add(new THREE.Group(), fusG); cyl(fFitG, [FX + 0.6, JY, JZ], [FX + 2.2, JY, JZ], 0.58, fitM, 28); cyl(fFitG, [FX + 2.2, JY, JZ], [FX + 3.6, JY, JZ], 0.42, pprM, 28);
  const toolG = add(new THREE.Group(), fusG); { const tm = std('#6B7482', { metalness: 0.3, roughness: 0.5 }); const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.8, 28), std('#9AA3AD', { metalness: 0.6, roughness: 0.3 })); plate.rotation.z = Math.PI / 2; toolG.add(plate);
    const body = rbox(toolG, 0.7, 2.2, 0.9, 0.15, tm); body.position.set(0, 1.5, 0); const handle = rbox(toolG, 0.45, 1.6, 0.6, 0.15, std('#3A4452', { roughness: 0.7 })); handle.position.set(0, 3.2, 0); }
  const toolGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.84, 28), new THREE.MeshBasicMaterial({ color: HOT, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); toolGlow.rotation.z = Math.PI / 2; toolG.add(toolGlow);
  const fusion = { at: [FX, JY, JZ + 0.8], joint: [FX, JY, JZ + 0.7], set({ p = 0, tool = 0, heat = 0, press = 0, glow = 0 } = {}) { p = clamp(p); fusG.visible = p > 0.01; if (!fusG.visible) return; fusG.scale.setScalar(Math.max(0.001, backOut(p)));
      toolG.visible = tool > 0.01; toolG.position.copy(P(FX, JY, JZ + 4 * (1 - ease(tool)))); toolGlow.material.opacity = 0.55 * clamp(heat);
      const h = clamp(heat); pprM.emissiveIntensity = fitM.emissiveIntensity = 0.55 * h; const gap = 0.6 * (1 - ease(press)); fPipeG.position.x = 0.6 * ease(press); fFitG.position.x = -0.6 * ease(press) + 0 * gap;
      if (glow > 0) { pprM.emissive.set(TEAL); fitM.emissive.set(TEAL); pprM.emissiveIntensity = fitM.emissiveIntensity = 0.35 * clamp(glow); } else { pprM.emissive.set(HOT); fitM.emissive.set(HOT); } } };
  R(() => fusion.set({}));
  // (3) plastic to a metal tap: tape on a forced thread (red) → a proper adapter fitting (teal)
  const adG = add(new THREE.Group()); const AX = 22.6; jStand(adG, AX - 2.6, AX - 0.4);
  box(adG, AX + 1.2, AX + 2.4, JY - 0.6, JY + 0.6, ZT + 0.004, JZ + 1.6, creamM);
  const tapG = add(new THREE.Group(), adG); { cyl(tapG, [AX + 0.2, JY, JZ], [AX + 1.25, JY, JZ], 0.32, chromeM, 24); const body = rbox(tapG, 0.8, 0.8, 0.8, 0.15, chromeM); body.position.copy(P(AX + 0.5, JY, JZ + 0.5));
    cyl(tapG, [AX + 0.5, JY, JZ + 0.9], [AX + 0.5, JY - 1.0, JZ + 0.9], 0.13, chromeM, 14); cyl(tapG, [AX + 0.5, JY - 1.0, JZ + 0.9], [AX + 0.5, JY - 1.0, JZ + 0.5], 0.13, chromeM, 14);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.12, 20), chromeM); hd.position.copy(P(AX + 0.5, JY, JZ + 1.05)); tapG.add(hd); }
  const aPipe = cyl(adG, [AX - 3.6, JY, JZ], [AX - 0.3, JY, JZ], 0.36, std('#E6D3A8', { roughness: 0.42 }), 24);
  const tapeM = std('#FFFFFF', { roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const tape = cyl(adG, [AX - 0.35, JY, JZ], [AX + 0.25, JY, JZ], 0.42, tapeM, 20);
  const adapt = cyl(adG, [AX - 0.5, JY, JZ], [AX + 0.25, JY, JZ], 0.5, std('#C4A35C', { metalness: 0.5, roughness: 0.35, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 }), 6);
  const adapter = { at: [AX - 0.1, JY, JZ + 0.9], set({ p = 0, tape: tk = 0, bad = 0, fit = 0 } = {}) { p = clamp(p); adG.visible = p > 0.01; if (!adG.visible) return; adG.scale.setScalar(Math.max(0.001, backOut(p)));
      tape.visible = tk > 0.01 && fit < 0.3; tape.scale.y = Math.max(0.001, ease(tk)); tapeM.emissiveIntensity = 0.6 * clamp(bad); tapeM.color.set('#FFFFFF').lerp(cRED, 0.6 * clamp(bad));
      adapt.visible = fit > 0.01; adapt.scale.setScalar(Math.max(0.001, backOut(fit))); } };
  R(() => adapter.set({}));

  // ---------------- test props: gauge on the FF cold riser, a drip, tile stack + tiled wall
  const gaugeG = add(new THREE.Group()); const GX = 20, GZ = FL2 + 2.2;
  cyl(gaugeG, [GX, YC, GZ], [GX, YC - 1.0, GZ], 0.1, chromeM, 10);
  const dialC = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.beginPath(); x.arc(128, 128, 122, 0, 7); x.fill(); x.strokeStyle = '#1B2A3C'; x.lineWidth = 10; x.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); x.lineWidth = i % 5 ? 4 : 8; x.beginPath(); x.moveTo(128 + 96 * Math.cos(a), 128 + 96 * Math.sin(a)); x.lineTo(128 + 112 * Math.cos(a), 128 + 112 * Math.sin(a)); x.stroke(); }
    x.strokeStyle = TEAL; x.lineWidth = 12; x.beginPath(); x.arc(128, 128, 80, Math.PI * 1.55, Math.PI * 1.95); x.stroke(); });
  const dialBody = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.32, 32), chromeM); dialBody.rotation.x = Math.PI / 2; dialBody.position.copy(P(GX, YC - 1.2, GZ)); gaugeG.add(dialBody);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.64, 32), new THREE.MeshStandardMaterial(decal({ map: dialC.t, roughness: 0.5 }))); dial.position.copy(P(GX, YC - 1.2 - 0.17, GZ)); gaugeG.add(dial);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.03), new THREE.MeshBasicMaterial({ color: RED, toneMapped: false })); needle.geometry.translate(0, 0.24, 0); needle.position.copy(P(GX, YC - 1.2 - 0.2, GZ)); gaugeG.add(needle);
  const gDrip = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), dripM); root.add(gDrip);
  const gauge = { at: [GX, YC - 1.2, GZ + 1.0], jointAt: [24.0, YC, FL2 + 4.3], set(p, needleK = 0, drip = 0, t = 0) { p = clamp(p); gaugeG.visible = p > 0.01; gaugeG.scale.setScalar(1); gaugeG.position.set(0, 0, 0);
      if (gaugeG.visible) { dialBody.scale.setScalar(Math.max(0.001, backOut(p))); dial.scale.setScalar(Math.max(0.001, backOut(p))); needle.scale.setScalar(Math.max(0.001, backOut(p))); needle.rotation.z = Math.PI * 0.75 - Math.PI * 1.2 * clamp(needleK) + Math.PI * 0.5; }
      gDrip.visible = drip > 0.01; const u = (t * 0.8) % 1; gDrip.position.copy(P(24.0, YC - 0.05, FL2 + 4.1 - u * 3.9)); gDrip.scale.set(1, 1.4, 1).multiplyScalar(Math.max(0.001, clamp(drip))); } };
  R(() => gauge.set(0));
  const tileTex = canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#EEF2F4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#B9C2C8'; x.lineWidth = 5; const n = 8, cw = w / n; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * cw, 0); x.lineTo(i * cw, h); x.stroke(); } for (let j = 0; j <= 6; j++) { x.beginPath(); x.moveTo(0, j * cw); x.lineTo(w, j * cw); x.stroke(); } });
  const tileM = new THREE.MeshStandardMaterial({ map: tileTex.t, roughness: 0.35, side: THREE.DoubleSide });
  const TWX0 = 16.6, TWX1 = HX1 - WT - 0.05, tileWallG = add(new THREE.Group()); tileWallG.position.copy(P(TWX0, YG - 0.9, FL2)); const tw = new THREE.Mesh(new THREE.PlaneGeometry(TWX1 - TWX0, RF - 0.65 - FL2 - 0.1), tileM);
  tw.position.set((TWX1 - TWX0) / 2, (RF - 0.65 - FL2) / 2, 0); tileWallG.add(tw);
  const stackG = add(new THREE.Group()); for (let i = 0; i < 6; i++) { const b = box(stackG, 17.2 + (i % 2) * 0.05, 19.2, HY0 + 2.2, HY0 + 3.6, FL2 + 0.06 + i * 0.16 + 0.004, FL2 + 0.06 + (i + 1) * 0.16, std(i % 2 ? '#E4E9EC' : '#D6DDE1', { roughness: 0.4 })); }
  const tiles = { set(stack, wall) { stackG.visible = stack > 0.01; stackG.scale.set(1, Math.max(0.001, clamp(stack)), 1); tileWallG.visible = wall > 0.01; tileWallG.scale.set(Math.max(0.001, ease(wall)), 1, 1); }, wallAt: [20.8, YG - 0.9, FL2 + 4] };
  R(() => tiles.set(0, 0));
  // pipe bundle on site (printed blank blocks on each pipe)
  const bunG = add(new THREE.Group()); const BX = 8.4, BYY = 14; { const pm = std('#E6D3A8', { roughness: 0.42 });
    const prc = canvasTex(1024, 64, (x2, w, h) => { x2.fillStyle = '#2B3442'; for (let i = 0; i < 9; i++) x2.fillRect(20 + i * 112, 20, 70 + (i % 3) * 10, 24); });
    const prM = new THREE.MeshBasicMaterial(decal({ map: prc.t, transparent: true, depthWrite: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const rows = [[0, 0], [0.62, 0], [1.24, 0], [-0.62, 0], [0.31, 0.54], [0.93, 0.54], [-0.31, 0.54], [0.62, 1.08]];
    rows.forEach(([dy, dz]) => { cyl(bunG, [BX - 2.6, BYY + dy, ZT + 0.31 + dz], [BX + 2.6, BYY + dy, ZT + 0.31 + dz], 0.3, pm, 18); });
    [[-0.62, 0], [0.31, 0.54 - 0.0], [0.62, 1.08]].forEach(([dy, dz]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.16), prM); m.rotation.x = -Math.PI / 2 + 0.0; m.position.copy(P(BX, BYY + dy, ZT + 0.31 + dz + 0.305)); bunG.add(m); }); }
  const bundle = { at: [BX, BYY, ZT + 2.0], set(p) { p = clamp(p); bunG.visible = p > 0.01; bunG.position.y = -3 * (1 - ease(p)); } }; R(() => bundle.set(0));

  // ---------------- 3D boards (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? ZT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? ZT; const b = { top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw, g, rise,
      set(p, flip = 0) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(1, Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); rise.rotation.y = flip; } };
    R(() => b.set(0)); return b; }
  const header = (x, w, s, col = '#0E2440', hgt = 110) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 4000, 4000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
  const tickAt = (x, cx, cy, s = 1, col = '#1FA39A') => { x.strokeStyle = col; x.lineWidth = 11 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 18 * s, cy); x.lineTo(cx - 5 * s, cy + 15 * s); x.lineTo(cx + 21 * s, cy - 20 * s); x.stroke(); };
  const BXC = 15, BYC = 12.5;
  // "which is best?" (red flash) → "which goes where?" (orange)
  const question = board(BXC, BYC, 0, 6.6, 3.6, 0.8, (x, w, h, mode = 0, red = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h);
    x.textAlign = 'center'; x.textBaseline = 'middle'; corm(x, 104);
    if (mode < 0.5) { x.fillStyle = '#1B2A3C'; x.fillText('Which is best?', w / 2, h / 2 - 10); ['CPVC', 'uPVC', 'PPR'].forEach((s, i) => { x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(80 + i * 220, h - 100, 180, 56, 16); x.fill(); x.fillStyle = '#5A6472'; inter(x, 30); x.fillText(s, 170 + i * 220, h - 71); });
      if (red > 0) { x.fillStyle = `rgba(217,58,43,${0.25 * red})`; x.fillRect(0, 0, w, h); x.strokeStyle = `rgba(217,58,43,${red})`; x.lineWidth = 16; x.strokeRect(14, 14, w - 28, h - 28); } }
    else { x.fillStyle = ORANGE; corm(x, 86); x.fillText('Which goes where?', w / 2, h / 2 - 20); x.fillStyle = '#1B2A3C'; inter(x, 30); x.fillText('HOT · COLD · OUTDOOR · DRAINAGE', w / 2, h - 70); } });
  question.redraw('a', 0, 0);
  // SAMPLE drawing with colour-coded lines and type tags (ch3 end)
  const drawing = board(BXC, BYC, 0, 7.6, 5.0, 0.7, (x, w, h, n = 0) => { x.fillStyle = '#F4F1EA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C9D3DD'; x.lineWidth = 1; for (let i = 0; i < w; i += 30) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 30) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
    x.strokeStyle = '#1B2A3C'; x.lineWidth = 8; x.strokeRect(110, 110, w * 0.48, h - 210); x.beginPath(); x.moveTo(110 + w * 0.24, 110); x.lineTo(110 + w * 0.24, h - 100); x.stroke();
    x.save(); x.translate(w - 150, 70); x.rotate(0.12); x.strokeStyle = '#9A2A1E'; x.lineWidth = 6; x.strokeRect(-100, -30, 200, 60); x.fillStyle = '#9A2A1E'; inter(x, 34, 900); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE', 0, 2); x.restore();
    const L = [[HOT, [[150, 170], [430, 170], [430, 250]], 'hot · type __'], ['#5FB3DE', [[150, 215], [480, 215], [480, 320]], 'cold · type __'], ['#7E8790', [[60, h - 60], [w * 0.56, h - 60], [w * 0.56, 200]], 'outdoor · type __'], [DRAIN, [[360, 300], [360, h - 30]], 'drain · type __']];
    L.forEach(([c, pts, tag], i) => { const k = clamp(n - i); if (k <= 0) return; x.strokeStyle = c; x.lineWidth = c === DRAIN ? 18 : 11; x.lineCap = 'round'; x.beginPath(); pts.forEach(([a, b], j) => (j ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
      x.globalAlpha = k; const lx = w * 0.62, ly = 170 + i * 80; x.fillStyle = c; x.beginPath(); x.roundRect(lx, ly - 24, w * 0.35, 48, 12); x.fill(); x.fillStyle = '#fff'; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(tag, lx + 16, ly + 1); x.globalAlpha = 1; }); });
  drawing.redraw('d0', 0);
  // fusion cut-section: clean (teal) vs hidden gap (red)
  const section = board(BXC + 0.4, BYC - 1.6, 0, 6.4, 3.4, 0.5, (x, w, h, a = 0, b = 0) => { header(x, w, 'CUT THROUGH THE JOINT', '#0E2440', 90);
    const sec = (cx, good, k) => { if (k <= 0) return; x.globalAlpha = clamp(k); const y0 = 150, hh = 150; x.fillStyle = '#BCD6C6'; x.fillRect(cx - 150, y0, 300, hh); x.fillStyle = '#CFE3D6'; x.fillRect(cx - 150, y0 + 40, 300, hh - 80);
      x.fillStyle = '#2B3442'; x.fillRect(cx - 150, y0 + 62, 300, hh - 124);
      if (good) { x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(cx - 150, y0, 300, hh); } else { x.fillStyle = RED; x.fillRect(cx - 14, y0 + 6, 28, 34); x.fillRect(cx - 14, y0 + hh - 40, 28, 34); x.strokeStyle = RED; x.lineWidth = 10; x.strokeRect(cx - 150, y0, 300, hh); }
      x.fillStyle = good ? '#1FA39A' : RED; inter(x, 34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(good ? 'one piece' : 'hidden gap', cx, y0 + hh + 48); x.globalAlpha = 1; };
    sec(w * 0.27, true, a); sec(w * 0.73, false, b); });
  section.redraw('s0', 0, 0);
  // phone photo card: wall with pipes + a tape in frame
  const phone = board(BXC - 3.6, BYC, 0, 3.2, 5.6, 0.6, (x, w, h, k = 0) => { x.fillStyle = '#1C2330'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E131B'; x.beginPath(); x.roundRect(w / 2 - 50, 18, 100, 16, 8); x.fill();
    const sx = 20, sy = 56, sw = w - 40, sh = h - 150; x.fillStyle = '#E8DCC8'; x.fillRect(sx, sy, sw, sh);
    x.lineCap = 'round'; x.strokeStyle = '#5FB3DE'; x.lineWidth = 12; x.beginPath(); x.moveTo(sx + 60, sy); x.lineTo(sx + 60, sy + sh * 0.6); x.lineTo(sx + sw - 40, sy + sh * 0.6); x.stroke();
    x.strokeStyle = HOT; x.beginPath(); x.moveTo(sx + 110, sy); x.lineTo(sx + 110, sy + sh * 0.42); x.lineTo(sx + sw - 40, sy + sh * 0.42); x.stroke();
    x.fillStyle = '#F2C94C'; x.fillRect(sx + 10, sy + sh - 70, sw - 20, 36); x.fillStyle = '#3B3B3B'; for (let i = 0; i < 14; i++) x.fillRect(sx + 20 + i * ((sw - 40) / 14), sy + sh - 70, 3, i % 2 ? 14 : 24);
    if (k > 0) { x.globalAlpha = clamp(k); x.fillStyle = '#fff'; x.fillRect(sx, sy, sw, sh); x.globalAlpha = 1; }
    x.strokeStyle = '#EEE'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, h - 50, 30, 0, 7); x.stroke(); });
  phone.redraw('p0', 0);
  // photo folder: bathroom · kitchen · terrace
  const folder = board(BXC + 2.6, BYC, 0, 6.0, 4.4, 0.7, (x, w, h, a = 0, b = 0, c = 0) => { x.fillStyle = '#E9C987'; x.fillRect(0, 0, w, h); x.fillStyle = '#D9B46C'; x.fillRect(0, 0, w * 0.45, 86); x.fillStyle = '#5A4120'; inter(x, 36); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('PIPE PHOTOS', 32, 46);
    [['bathroom', a], ['kitchen', b], ['terrace', c]].forEach(([s, k], i) => { if (k <= 0) return; const cx = w * (0.19 + i * 0.31), cy = h * 0.6; x.save(); x.globalAlpha = clamp(k * 1.5); x.translate(cx, cy + 50 * (1 - ease(k))); x.rotate([-0.05, 0.03, 0.06][i]);
      x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,0.25)'; x.shadowBlur = 12; x.fillRect(-90, -120, 180, 230); x.shadowBlur = 0; x.fillStyle = '#E8DCC8'; x.fillRect(-76, -106, 152, 150);
      x.strokeStyle = i === 2 ? '#7E8790' : '#5FB3DE'; x.lineWidth = 8; x.beginPath(); x.moveTo(-50, -106); x.lineTo(-50, 0); x.lineTo(70, 0); x.stroke(); x.strokeStyle = HOT; x.beginPath(); x.moveTo(-20, -106); x.lineTo(-20, -30); x.lineTo(70, -30); x.stroke();
      x.fillStyle = '#F2C94C'; x.fillRect(-70, 24, 140, 14); x.fillStyle = '#1B2A3C'; corm(x, 34); x.textAlign = 'center'; x.fillText(s, 0, 80); x.restore(); }); });
  folder.redraw('f0', 0, 0, 0);
  // order card (blank) beside the bundle
  const order = board(BXC + 1.6, BYC, 0, 4.2, 4.6, 0.7, (x, w, h, k = 0) => { header(x, w, 'AGREED PIPES', '#0E2440', 96);
    ['hot lines', 'cold lines', 'outdoor', 'drainage'].forEach((s, i) => { const y = 160 + i * 80; x.fillStyle = '#1B2A3C'; corm(x, 40); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 34, y); x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(w * 0.52, y - 18, w * 0.4, 36, 10); x.fill();
      if (k > i) tickAt(x, w - 40, y, 0.8); }); });
  order.redraw('o0', 0);
  // closing checklist
  const CHECK = [['hot lines', 'made for hot water'], ['outdoor', 'sun + burial'], ['drainage', 'separate'], ['joints', 'done right'], ['test + photograph', 'before covering']];
  const checklist = board(BXC, BYC, 0, 7.4, 5.6, 0.7, (x, w, h, n = 0) => { header(x, w, 'WHICH PIPE GOES WHERE', '#0E2440', 110);
    CHECK.forEach(([a, b], i) => { const y = 180 + i * 88; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(40, y - 26, 52, 52); const on = clamp(n - i); if (on > 0) tickAt(x, 66, y, 1);
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 52); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(a, 120, y + 2); const aw = x.measureText(a).width; corm(x, 40); x.fillStyle = on > 0 ? '#1FA39A' : '#B3ACA3'; x.fillText('· ' + b, 135 + aw, y + 4); }); });
  checklist.redraw('c0', 0);

  // ---------------- house rise + whole-house helpers
  const house = { set(p) { p = clamp(p); houseG.visible = p > 0.01; houseG.position.y = -12 * (1 - ease(p)); houseG.scale.y = Math.max(0.001, 0.3 + 0.7 * ease(p)); } };
  R(() => house.set(1));
  const lines = { hot, cold, out, drain,
    all(p) { hot.set(p); cold.set(p); outAll.set(p); drain.set(p); geyser.set(p > 0.3 ? 1 : 0, 22, clamp((p - 0.3) / 0.7)); },
    look(g = [0, 0, 0, 0], d = [0, 0, 0, 0]) { hot.look(g[0], d[0]); cold.look(g[1], d[1]); out.look(g[2], d[2]); drain.look(g[3], d[3]); hotM2.emissiveIntensity = (0.12 + 0.75 * clamp(g[0])) * (1 - 0.85 * clamp(d[0])); hotM2.color.set(HOT).lerp(cDIM, clamp(d[0])); trenchM.color.set(OUT).lerp(cDIM, clamp(d[2])); } };
  // trench pipe + berm/riser show with the outdoor line (the trench pipe belongs to it)
  const outAll = { set(p) { out.set(p); trenchPipe.visible = p > 0.02; trenchPipe.scale.y = Math.max(0.001, clamp(p * 2.5)); } };
  R(() => outAll.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.36, pitch: 1.02, tx: 1060, ty: 600, fx: 15, fy: 18, fz: 7 },
    house: { s: 24, yaw: -0.2, pitch: 1.3, tx: 1100, ty: 560, fx: 16, fy: 29, fz: 8 },
    ff: { s: 46, yaw: -0.12, pitch: 1.36, tx: 1140, ty: 560, fx: 18, fy: 30, fz: FL2 + 3.2 },
    gf: { s: 46, yaw: -0.1, pitch: 1.36, tx: 1100, ty: 600, fx: 15, fy: 30, fz: FL1 + 4.2 },
    bath: { s: 70, yaw: -0.05, pitch: 1.34, tx: 1180, ty: 560, fx: 21.2, fy: 31, fz: FL2 + 3.2 },
    terrace: { s: 36, yaw: -0.55, pitch: 1.08, tx: 1120, ty: 640, fx: 21, fy: 27, fz: RF + 2 },
    soil: { s: 46, yaw: -0.08, pitch: 1.3, tx: 1100, ty: 560, fx: 14, fy: 2.5, fz: 0 },
    drain: { s: 30, yaw: -0.55, pitch: 1.12, tx: 1100, ty: 580, fx: 26, fy: 20, fz: 2.5 },
    samples: { s: 46, yaw: -0.05, pitch: 1.16, tx: 1080, ty: 600, fx: 15.8, fy: SY, fz: 0.6 },
    joint: { s: 72, yaw: -0.05, pitch: 1.16, tx: 1180, ty: 580, fx: 9, fy: JY, fz: JZ },
    board: { s: 92, yaw: -0.05, pitch: 1.2, tx: 1200, ty: 540, fx: BXC, fy: BYC, fz: 2.6 } };

  const F = { root, W, house, lines, outAll, trench, cover, chamber, trap, geyser, samples, mag, sagRig, sun, vehicle, solvent, fusion, adapter, gauge, tiles, bundle,
    question, drawing, section, phone, folder, order, checklist, cams,
    at: { ZT, FL1, FL2, RF, HX0, HX1, HY0, HY1, YI, YC, YH, YG, SOIL, BERM, CH, SY, JY, JZ, BXC, BYC }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
