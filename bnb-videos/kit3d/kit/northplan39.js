// Y39 kit · North facing house plan basics (generic example) on the BNB tile. Self-contained; the compass rose is imported read-only from
// vaastu.js and the car from furniture.js (nothing shared is edited). Road strip on the tile's front margin = the NORTH side.
// Pieces: sand plot that rises, road strip that slides in, low compound wall with a swing gate that can slide along the front + its swing arcs
// on the sand, compass rose on a pedestal (needle settles on N = the road), an orange sun arc (east → west, leaning south) with a sun ball,
// floor tints (soft north light, sunnier south, hot west strip), room blocks that rise / slide (Living, Kitchen, Dining, two Bedrooms, Stair,
// Toilet, Store) with labels on their tops, window panels (cool light / glow), chajja slabs + their shadow decals on the glass, a west-wall heat
// skin, a door slab + porch canopy + shoe rack + rain arrows, the car, a study desk, a sink + teal plumbing line, a morning sun shaft into the
// kitchen, flat arrows (smoke, breeze), a dotted path, a tall front wall that lowers to a railing, a roof slab with a light shaft (cap + beam),
// roof glow + cool finish, a tree on the west, a dark-middle overlay and 3D boards (canvas texture on a thin rounded slab, face 0.2 proud +
// polygonOffset). No sizes, setbacks, depths, angles or other numbers anywhere.
// Coordinates: plan feet like entrance19.js — x across (seen from the road; x = 0 is EAST, x = 30 is WEST), y depth (0 = road side = NORTH,
// y = 40 = SOUTH), z height above the plot top. Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); inside the root a point is (x, z, −y).
// The framework places the tile top at z = −0.35: sand slab −0.35..0, road −0.35..−0.2.
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; blocks are inset so faces never touch.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { compassRose } from './vaastu.js';
import { makeFurniture } from './furniture.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', COOL = '#BFE0FF', INKB = '#14233A', CREAMC = '#F6EFE4';
const UNIT = new THREE.BoxGeometry(1, 1, 1);
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }
const radial = (() => { let t = null; return () => { if (t) return t; const T = canvasTex(256, 256); const g = T.x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); T.x.fillStyle = g; T.x.fillRect(0, 0, 256, 256); T.t.needsUpdate = true; t = T.t; return t; }; })();

// generic example layout (feet). Margins around the house are illustrative and never labelled.
export const BH = 5.5;   // block height
export const ROOMS = {
  living: { r: [11, 14, 27, 23], label: 'LIVING' }, kitchen: { r: [3, 14, 11, 25], label: 'KITCHEN' }, dining: { r: [11, 23, 20, 28.5], label: 'DINING' },
  bed1: { r: [3, 26.5, 12, 38], label: 'BEDROOM' }, bed2: { r: [12, 28.5, 21, 38], label: 'BEDROOM', wide: [12, 28.5, 27, 38] },
  stair: { r: [21, 23, 27, 29.5], label: 'STAIR' }, toilet: { r: [21, 29.5, 27, 33.5], label: 'TOILET' }, store: { r: [21, 33.5, 27, 38], label: 'STORE' } };

export function buildNorth39(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => { root.add(o); return o; };
  const resets = [], faces = [];
  const SAND = std('#E6C89E', { roughness: 0.95 }), CREAM2 = std('#E9D8BF', { roughness: 0.8 }), CREAM = std('#F3E6D2', { roughness: 0.75 });
  const METAL = std('#4D5C6E', { roughness: 0.45, metalness: 0.4 }), ROAD = std('#5E6B7B', { roughness: 0.95 }), KERB = std('#C9C2B6', { roughness: 0.8 });

  // ---- sand plot (rises) + road strip (slides in) on the north margin
  const plotG = new THREE.Group(); add(plotG); box(plotG, 0, 30, 0, 40, -0.35, 0, SAND).castShadow = false;
  const roadG = new THREE.Group(); add(roadG);
  box(roadG, -1.4, 31.4, -12.6, -3.4, -0.35, -0.2, ROAD).castShadow = false; box(roadG, -1.4, 31.4, -3.4, -2.9, -0.35, -0.06, KERB); box(roadG, -1.4, 31.4, -13.1, -12.6, -0.35, -0.06, KERB);
  { const dashM = new THREE.MeshBasicMaterial({ color: '#E8EEF5', toneMapped: false }); for (let i = 0; i < 8; i++) box(roadG, -0.4 + i * 4.1, 1.8 + i * 4.1, -8.15, -7.85, -0.2, -0.17, dashM).castShadow = false; }
  const plot = { set(p) { plotG.visible = p > 0.01; plotG.position.y = -6 * (1 - ease(p)); },
    road(p) { roadG.visible = p > 0.01; roadG.position.x = -48 * (1 - ease(p)); } };
  resets.push(() => { plot.set(1); plot.road(1); });

  // ---- compound wall (low) + gate that can slide along the front; swing arcs on the sand
  const CWH = 1.8, CWT = 0.5; const wallG = new THREE.Group(); plotG.add(wallG);
  box(wallG, 0, CWT, CWT, 40, -0.05, CWH, CREAM2); box(wallG, 30 - CWT, 30, CWT, 40, -0.05, CWH, CREAM2); box(wallG, CWT, 30 - CWT, 40 - CWT, 40, -0.05, CWH, CREAM2);
  const fwA = box(wallG, 0, 1, 0, CWT, -0.05, CWH, CREAM2), fwB = box(wallG, 0, 1, 0, CWT, -0.05, CWH, CREAM2);
  const pierA = box(wallG, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM), pierB = box(wallG, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM);
  const apron = box(roadG, 0, 1, -2.9, 0, -0.35, -0.03, KERB);
  const TALLM = std('#E9D8BF', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  const tallA = box(wallG, 0, 1, 0.05, CWT - 0.05, CWH, CWH + 1, TALLM), tallB = box(wallG, 0, 1, 0.05, CWT - 0.05, CWH, CWH + 1, TALLM);
  const railG = new THREE.Group(); wallG.add(railG); const RAILM = std('#2BB3A8', { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 });
  const railBars = []; for (let i = 0; i < 26; i++) railBars.push(box(railG, 0, 0.12, 0.2, 0.32, CWH * 0.55, CWH * 0.55 + 1.3, RAILM)); const railTop = box(railG, 0, 1, 0.12, 0.4, 0, 0.18, RAILM);
  const gateL = new THREE.Group(), gateR = new THREE.Group(); wallG.add(gateL, gateR);
  const leafM = std('#4D5C6E', { roughness: 0.45, metalness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const leafL = new THREE.Mesh(UNIT, leafM), leafR = new THREE.Mesh(UNIT, leafM); leafL.castShadow = leafR.castShadow = true; gateL.add(leafL); gateR.add(leafR);
  const arcM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  const arcEdgeM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  const arcs = [0, 1].map(() => { const g = new THREE.Group(); const f = new THREE.Mesh(new THREE.CircleGeometry(1, 32, 0, Math.PI / 2), arcM); const e = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 32, 1, 0, Math.PI / 2), arcEdgeM);
    f.renderOrder = 6; e.renderOrder = 7; g.add(f, e); g.rotation.x = -Math.PI / 2; add(g); return g; });
  const gate = { x: 9, w: 7, open: 0,
    set(gx = 9, open = 0, gw = 7) { gate.x = gx; gate.w = gw; gate.open = open; const a = gx - gw / 2, b = gx + gw / 2;
      setBox(fwA, CWT, a - 0.6, 0, CWT, -0.05, CWH); setBox(fwB, b + 0.6, 30 - CWT, 0, CWT, -0.05, CWH); setBox(pierA, a - 0.6, a, -0.1, CWT + 0.1, -0.05, CWH + 0.5); setBox(pierB, b, b + 0.6, -0.1, CWT + 0.1, -0.05, CWH + 0.5);
      setBox(apron, a - 0.3, b + 0.3, -2.9, -0.02, -0.35, -0.04);
      const lw = gw / 2 - 0.05; gateL.position.copy(P(a + 0.02, CWT / 2, 0)); gateR.position.copy(P(b - 0.02, CWT / 2, 0));
      leafL.scale.set(lw, 2.15, 0.12); leafL.position.set(lw / 2, 1.22, 0); leafR.scale.set(lw, 2.15, 0.12); leafR.position.set(-lw / 2, 1.22, 0);
      gateL.rotation.y = open * 1.45; gateR.rotation.y = -open * 1.45;
      // swing arcs: quarter discs from each hinge, inward (+y)
      arcs[0].position.copy(P(a + 0.02, CWT / 2, 0.05)); arcs[0].rotation.z = -Math.PI / 2; arcs[0].scale.set(lw, lw, 1);
      arcs[1].position.copy(P(b - 0.02, CWT / 2, 0.05)); arcs[1].rotation.z = Math.PI; arcs[1].scale.set(lw, lw, 1); },
    arc(a, color = RED) { arcs.forEach((g) => (g.visible = a > 0.01)); arcM.opacity = 0.42 * clamp(a); arcEdgeM.opacity = 0.95 * clamp(a); arcM.color.set(color); arcEdgeM.color.set(color); },
    glow(a, color = ORANGE) { leafM.emissive.set(color); leafM.emissiveIntensity = 0.8 * clamp(a); },
    // tall front wall (red) → lowered to a railing (teal): tall 0..1 grows the wall, rail 0..1 shows the railing on the low wall
    tall(h, rail = 0) { const a = gate.x - gate.w / 2, b = gate.x + gate.w / 2, H = 6.5 * ease(h); [tallA, tallB].forEach((m) => (m.visible = H > 0.02));
      setBox(tallA, CWT + 0.05, a - 0.65, 0.05, CWT - 0.05, CWH - 0.02, CWH + Math.max(0.01, H)); setBox(tallB, b + 0.65, 30 - CWT - 0.05, 0.05, CWT - 0.05, CWH - 0.02, CWH + Math.max(0.01, H));
      TALLM.emissiveIntensity = 0.55 * clamp(h); TALLM.color.set('#E9D8BF').lerp(new THREE.Color(RED), 0.55 * clamp(h));
      railG.visible = rail > 0.01; if (railG.visible) { const k = Math.max(0.02, ease(rail));
        const segs = [[CWT + 0.2, a - 0.8], [b + 0.8, 30 - CWT - 0.2]]; let n = 0;
        segs.forEach(([x0, x1]) => { const m = Math.max(1, Math.floor((x1 - x0) / 1.1)); for (let i = 0; i <= m && n < railBars.length; i++, n++) { const x = x0 + (x1 - x0) * i / m; railBars[n].visible = true; setBox(railBars[n], x - 0.06, x + 0.06, 0.19, 0.31, CWH - 0.02, CWH + 1.3 * k); } });
        for (; n < railBars.length; n++) railBars[n].visible = false; setBox(railTop, CWT + 0.15, 30 - CWT - 0.15, 0.13, 0.37, CWH + 1.3 * k, CWH + 1.3 * k + 0.15); } } };
  resets.push(() => { gate.set(9, 0); gate.arc(0); gate.glow(0); gate.tall(0, 0); });

  // ---- compass rose on a round pedestal beside the tile (front-left = north-east corner)
  const ped = new THREE.Group(); add(ped); const CX = -11.5, CY = -5;
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 2.4, 64), std('#F2B88A', { roughness: 0.5 })); cyl.position.y = -1.2 - 0.35; cyl.castShadow = cyl.receiveShadow = true; ped.add(cyl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: '#9CC4F0', toneMapped: false })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.33; ped.add(rim); }
  const rose = compassRose(() => new THREE.Vector3(0, 0, 0), [0, 0], 5.6, { letterR: 0.72, letterSize: 0.36 }); rose.g.position.set(0, -0.3, 0); ped.add(rose.g);
  ped.position.copy(P(CX, CY, 0));
  const compass = { pos: [CX, CY, 0.5], rose,
    set(p) { ped.visible = p > 0.01; const e = ease(p); ped.position.copy(P(CX, CY, -9 * (1 - e))); rose.set(clamp(p * 1.4 - 0.3)); },
    // spin = extra rotation that settles to 0 (needle settles on N, which points at the road)
    north(spin = 0) { rose.setNorth(-Math.PI / 2); rose.rotate(spin); } };
  resets.push(() => { compass.set(1); compass.north(0); });

  // ---- sun arc (east → west, leaning south) + sun ball
  const SR = 30, SH = 25, SS = 11, sunAt = (u) => { const a = Math.PI * clamp(u); return [15 - SR * Math.cos(a), 20 + SS * Math.sin(a), 1.5 + SH * Math.sin(a)]; };
  const arcPts = []; for (let i = 0; i <= 80; i++) { const [x, y, z] = sunAt(i / 80); arcPts.push(P(x, y, z)); }
  const SEG = 160, RAD = 8; const arcGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), SEG, 0.16, RAD, false);
  const sunArcM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.9, toneMapped: false }); const sunArc = add(new THREE.Mesh(arcGeo, sunArcM));
  const ballM = new THREE.MeshBasicMaterial({ color: '#FFC45C', toneMapped: false }); const ball = add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 16), ballM));
  // halo as a single point sprite (THREE.Points are skipped by the GTAO normal pass, so no dark square around the glow); size in world feet / tan(fov/2)
  const haloM = new THREE.PointsMaterial({ map: radial(), color: '#FFB347', size: 9 / Math.tan(THREE.MathUtils.degToRad(8)), sizeAttenuation: true, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const halo = new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0)]), haloM); ball.add(halo);
  const sun = { at: sunAt,
    arc(p, a = 1) { sunArc.visible = p > 0.01; const n = Math.round(SEG * clamp(p)) * RAD * 6; arcGeo.setDrawRange(0, n); sunArcM.opacity = 0.9 * clamp(a); },
    ball(u, a = 1) { ball.visible = a > 0.01; const [x, y, z] = sunAt(u); ball.position.copy(P(x, y, z)); ball.scale.setScalar(Math.max(0.001, backOut(a))); haloM.opacity = 0.9 * clamp(a); } };
  resets.push(() => { sun.arc(0); sun.ball(0.5, 0); });

  // ---- floor tints on the sand (north soft light, south sun, west heat)
  function tint(x0, y0, x1, y1, color, z = 0.05) { const m = new THREE.MeshBasicMaterial(decal({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const me = add(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), m));
    me.rotation.x = -Math.PI / 2; me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, z)); me.renderOrder = 4; return { set(a, c) { me.visible = a > 0.01; m.opacity = clamp(a); if (c) m.color.set(c); } }; }
  const tints = { north: tint(0.6, 0.6, 29.4, 13.6, '#BFE0FF'), south: tint(0.6, 26, 29.4, 39.4, '#FF9A4A', 0.06), west: tint(25.8, 0.6, 29.4, 39.4, '#FF5A2A', 0.07) };
  resets.push(() => Object.values(tints).forEach((t) => t.set(0)));

  // ---- room blocks (rise + slide), labels on top (drawn lazily once the fonts are ready)
  const blocks = {};
  Object.entries(ROOMS).forEach(([k, R]) => {
    const m = std(k === 'stair' || k === 'toilet' || k === 'store' ? '#E4DCCF' : '#F3E6D2', { roughness: 0.75, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const g = new THREE.Group(); add(g); const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; g.add(me);
    const T = canvasTex(512, 160); const lm = new THREE.MeshBasicMaterial(decal({ map: T.t, transparent: true, depthWrite: false, toneMapped: false }));
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lm); lab.rotation.x = -Math.PI / 2; lab.renderOrder = 8; g.add(lab); let drawn = false;
    const b = { g, m, me, r: R.r.slice(), label: R.label,
      set(p, slide = [0, 0], rect = null, hk = 1) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; if (!drawn) { drawn = true; T.x.clearRect(0, 0, 512, 160); T.x.letterSpacing = '6px'; let fs = 104; T.x.font = `800 ${fs}px Inter, Arial`; const mw = T.x.measureText(R.label).width; if (mw > 470) { fs = Math.floor(fs * 470 / mw); T.x.font = `800 ${fs}px Inter, Arial`; }
          T.x.fillStyle = 'rgba(20,35,58,0.9)'; T.x.textAlign = 'center'; T.x.textBaseline = 'middle'; T.x.fillText(R.label, 256, 86); T.x.letterSpacing = '0px'; T.t.needsUpdate = true; }
        const r = rect || b.r; b.r = r; const [x0, y0, x1, y1] = [r[0] + 0.15, r[1] + 0.15, r[2] - 0.15, r[3] - 0.15]; const e = ease(p), h = Math.max(0.02, BH * e * hk);
        const dx = slide[0] * (1 - e), dy = slide[1] * (1 - e); g.position.copy(P(dx, dy, 0)); setBox(me, x0, x1, y0, y1, 0, h);
        const lw = Math.min(x1 - x0 - 0.8, 7.5); lab.scale.set(lw, lw * 160 / 512, 1); lab.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, h + 0.05)); lm.opacity = clamp(p * 2 - 1); },
      glow(a, color = ORANGE) { m.emissive.set(color); m.emissiveIntensity = 0.6 * clamp(a); } };
    blocks[k] = b; });
  const rooms = { blocks, all(p) { Object.entries(blocks).forEach(([k, b]) => b.set(p, [0, 0], k === 'bed2' ? ROOMS.bed2.r : null)); } };
  resets.push(() => Object.entries(blocks).forEach(([k, b]) => { b.set(1, [0, 0], ROOMS[k].r); b.glow(0); }));

  // ---- windows: glass panels proud of a block face. face: 'N' (y = y0), 'S' (y = y1), 'E' (x = x0), 'W' (x = x1). span along the face.
  const WINS = { livN: ['living', 'N', 12.5, 16.4], livN3: ['living', 'N', 19.6, 25.5], kitE: ['kitchen', 'E', 16, 22], kitS: ['kitchen', 'S', 5, 9], bed1S: ['bed1', 'S', 4.8, 10.2], bed1E: ['bed1', 'E', 29, 35],
    bed2S: ['bed2', 'S', 13.8, 19.2], bed2N: ['bed2', 'N', 14, 18.5], bed2W: ['bed2', 'W', 30, 36.5] };
  const wins = {};
  Object.entries(WINS).forEach(([k, [room, face, a, b]]) => { if (a === b) return;
    const m = new THREE.MeshStandardMaterial({ color: '#9FC3E6', roughness: 0.2, metalness: 0.1, emissive: new THREE.Color(COOL), emissiveIntensity: 0.15 });
    const me = add(new THREE.Mesh(UNIT, m)); me.castShadow = false; const fr = add(new THREE.Mesh(UNIT, std('#F7F1E8', { roughness: 0.6 })));
    const sh = new THREE.MeshBasicMaterial(decal({ color: '#0A3A44', transparent: true, opacity: 0, depthWrite: false })); const shade = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sh)); shade.renderOrder = 7;
    const w = { k, room, face, a, b, me, m, on: 1,
      place() { const r = blocks[room].r, x0 = r[0] + 0.15, y0 = r[1] + 0.15, x1 = r[2] - 0.15, y1 = r[3] - 0.15, z0 = 1.3, z1 = 4.3, vis = w.on > 0.5 && blocks[room].g.visible && blocks[room].me.scale.y > 4.4;
        me.visible = fr.visible = vis; if (!vis) { shade.visible = false; return; } const o = blocks[room].g.position;
        const S = (X0, X1, Y0, Y1, Z0, Z1, mm) => { setBox(mm, X0, X1, Y0, Y1, Z0, Z1); mm.position.add(o); };
        if (face === 'N') { S(a, b, y0 - 0.12, y0 + 0.02, z0, z1, me); S(a - 0.2, b + 0.2, y0 - 0.06, y0 + 0.02, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'S') { S(a, b, y1 - 0.02, y1 + 0.12, z0, z1, me); S(a - 0.2, b + 0.2, y1 - 0.02, y1 + 0.06, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'E') { S(x0 - 0.12, x0 + 0.02, a, b, z0, z1, me); S(x0 - 0.06, x0 + 0.02, a - 0.2, b + 0.2, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'W') { S(x1 - 0.02, x1 + 0.12, a, b, z0, z1, me); S(x1 - 0.02, x1 + 0.06, a - 0.2, b + 0.2, z0 - 0.2, z1 + 0.2, fr); }
        w._f = { x0, y0, x1, y1, z0, z1, o }; },
      glow(a, color = COOL) { m.emissive.set(color); m.emissiveIntensity = 0.15 + 1.1 * clamp(a); },
      // chajja shadow on the glass: covers the top `cov` of the pane
      shadow(cov) { w._cov = cov; }, _shadow(cov) { const f = w._f; shade.visible = !!f && me.visible && cov > 0.01; if (!shade.visible) return; sh.opacity = 0.62; const zt = f.z1, zb = f.z1 - (f.z1 - f.z0) * clamp(cov);
        shade.scale.set(b - a, zt - zb, 1); if (face === 'S') { shade.rotation.set(0, Math.PI, 0); shade.position.copy(P((a + b) / 2, f.y1 + 0.17, (zt + zb) / 2)).add(f.o); }
        else if (face === 'W') { shade.rotation.set(0, Math.PI / 2, 0); shade.position.copy(P(f.x1 + 0.17, (a + b) / 2, (zt + zb) / 2)).add(f.o); } } };
    wins[k] = w; });
  const windows = { list: wins, place() { Object.values(wins).forEach((w) => w.place()); } };
  resets.push(() => Object.values(wins).forEach((w) => { w.glow(0); w.shadow(0); w.on = w.k === 'bed2W' ? 0 : 1; }));

  // ---- chajjas (sunshade slabs) over the south windows (and an optional one over the west window)
  const CHM = std('#EDE2D2', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const chs = ['bed1S', 'bed2S', 'bed2W'].map((k) => ({ k, me: box(root, 0, 1, 0, 1, 0, 1, CHM) }));
  const chajja = { st: [0, [], 0], set(p, which = ['bed1S', 'bed2S'], glowA = 0) { chajja.st = [p, which, glowA]; }, _apply() { const [p, which, glowA] = chajja.st; CHM.emissiveIntensity = 0.5 * clamp(glowA);
    chs.forEach(({ k, me }) => { const w = wins[k]; const on = which.includes(k) && p > 0.01 && w && w.me.visible && w._f; me.visible = !!on; if (!on) return; const f = w._f, d = 1.7 * ease(p);
      if (w.face === 'S') { setBox(me, w.a - 0.6, w.b + 0.6, f.y1 - 0.05, f.y1 + Math.max(0.02, d), f.z1 + 0.35, f.z1 + 0.6); me.position.add(f.o); }
      if (w.face === 'W') { setBox(me, f.x1 - 0.05, f.x1 + Math.max(0.02, d), w.a - 0.6, w.b + 0.6, f.z1 + 0.35, f.z1 + 0.6); me.position.add(f.o); } }); } };
  resets.push(() => chajja.set(0));

  // ---- west heat skin on a block's west face (glows warm/hot) + generic west wall skin for the whole house
  const heatM = new THREE.MeshBasicMaterial(decal({ color: '#FF5A2A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  const heat = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), heatM)); heat.rotation.y = Math.PI / 2; heat.renderOrder = 6;
  const westHeat = { set(a, y0 = 14.15, y1 = 37.85, color = '#FF5A2A') { heat.visible = a > 0.01; heatM.opacity = 0.55 * clamp(a); heatM.color.set(color); heat.scale.set(y1 - y0, BH - 0.2, 1); heat.position.copy(P(27 - 0.15 + 0.2, (y0 + y1) / 2, BH / 2)); } };
  resets.push(() => westHeat.set(0));

  // ---- entrance: door slab on the living room's north face, porch slab + canopy + posts, shoe rack, rain arrows
  const DOORM = std('#A0603A', { roughness: 0.55, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const doorMe = box(root, 0, 1, 0, 1, 0, 1, DOORM);
  const door = { x: 18, set(x = 18, a = 1, glowA = 0) { door.x = x; doorMe.visible = a > 0.01; setBox(doorMe, x - 1.3, x + 1.3, 14.15 - 0.16, 14.15 + 0.02, 0.62, 0.62 + 3.6 * Math.max(0.01, ease(a))); DOORM.emissiveIntensity = 0.85 * clamp(glowA); } };
  resets.push(() => door.set(18, 1, 0));
  const porchG = new THREE.Group(); add(porchG); const PL = std('#D9C3A3', { roughness: 0.85 });
  box(porchG, 15, 21, 11, 13.95, 0, 0.6, PL); [[15.5, 11.5], [20.5, 11.5]].forEach(([x, y]) => box(porchG, x - 0.22, x + 0.22, y - 0.22, y + 0.22, 0.6, 4.6, CREAM));
  const canopy = box(porchG, 14.6, 21.4, 10.7, 14.0, 4.6, 4.95, CREAM2);
  const rackG = new THREE.Group(); add(rackG); box(rackG, 0, 1.4, 0, 0.8, 0, 1.3, std('#C98F5E', { roughness: 0.6 })); { const sm = std('#3C4E63'); [0.35, 1.05].forEach((x) => box(rackG, x - 0.25, x + 0.25, 0.15, 0.65, 1.3, 1.5, sm)); }
  const porch = { set(p, rack = 0) { porchG.visible = p > 0.01; porchG.scale.set(1, Math.max(0.001, backOut(p)), 1);
    rackG.visible = rack > 0.01; rackG.position.copy(P(19.2, 12.9, 0.6)); rackG.scale.set(1, Math.max(0.001, backOut(rack)), 1); } };
  resets.push(() => porch.set(1, 1));
  const rainM = new THREE.MeshBasicMaterial({ color: '#7FC4F0', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const rainG = new THREE.Group(); add(rainG); const rainA = [];
  for (let i = 0; i < 5; i++) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.2, 8), rainM); const h = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.5, 12), rainM); h.rotation.x = Math.PI; h.position.y = -0.8; g.add(s, h); rainG.add(g); rainA.push(g); }
  const rain = { set(a, t = 0) { a = clamp(a); rainG.visible = a > 0.01; rainM.opacity = a; rainA.forEach((g, i) => { const ph = ((t * 0.8 + i * 0.29) % 1); g.position.copy(P(15.4 + i * 1.3, 10.4 - ph * 0.6, 4.4 - ph * 3.6)); g.rotation.x = 0.25; }); } };
  resets.push(() => rain.set(0));

  // ---- car (furniture.js, read-only)
  const car = makeFurniture({ type: 'car', d: 10 }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const carApi = { set(p, x = 9, y = 5.6, glowA = 0, color = RED) { car.visible = p > 0.01; const k = ease(p); car.position.copy(P(x, y - (1 - k) * 16, 0)); const bm = car.children[0].material; bm.color.set('#7F93AE').lerp(new THREE.Color(color), 0.75 * clamp(glowA)); bm.emissive = new THREE.Color(color); bm.emissiveIntensity = 0.35 * clamp(glowA); } };
  resets.push(() => carApi.set(1, 9, 8.8));

  // ---- study desk on the living block (west corner) + sink on the kitchen block + teal plumbing line along the east side
  const deskG = new THREE.Group(); add(deskG); box(deskG, 0, 3.0, 0, 1.4, 0, 1.0, std('#B07A4E', { roughness: 0.6 })); box(deskG, 0.9, 2.1, 0.15, 0.3, 1.0, 1.8, std('#22364F', { roughness: 0.4, emissive: new THREE.Color(COOL), emissiveIntensity: 0.5 }));
  const desk = { set(p, slide = 0) { deskG.visible = p > 0.01; const e = ease(p); deskG.position.copy(P(22.8 + 3 * (1 - ease(slide)), 15.2, BH)); deskG.scale.set(1, Math.max(0.001, backOut(p)), 1); } };
  resets.push(() => desk.set(1, 1));
  const SINKM = std('#D8E3EA', { roughness: 0.3, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const sinkG = new THREE.Group(); add(sinkG); box(sinkG, 0, 2.4, 0, 1.4, 0, 0.7, SINKM);
  const PIPEM = new THREE.MeshStandardMaterial({ color: TEAL, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.9, roughness: 0.4 });
  const pipePts = [P(4.0, 21.8, BH + 0.2), P(1.9, 21.8, BH + 0.2), P(1.9, 21.8, 0.25), P(1.9, 39.2, 0.25)]; const pipeCurve = new THREE.CurvePath(); for (let i = 1; i < pipePts.length; i++) pipeCurve.add(new THREE.LineCurve3(pipePts[i - 1], pipePts[i]));
  const PSEG = 90; const pipeGeo = new THREE.TubeGeometry(pipeCurve, PSEG, 0.22, 8, false); const pipe = add(new THREE.Mesh(pipeGeo, PIPEM));
  const plumbing = { set(line, sinkP = 1, snap = 1, glowA = 0) { pipe.visible = line > 0.01; pipeGeo.setDrawRange(0, Math.round(PSEG * clamp(line)) * 8 * 6);
    sinkG.visible = sinkP > 0.01; sinkG.position.copy(P(3.9 + 4 * (1 - ease(snap)), 21.1, BH)); sinkG.scale.set(1, Math.max(0.001, backOut(sinkP)), 1); SINKM.emissiveIntensity = 0.6 * clamp(glowA); } };
  resets.push(() => plumbing.set(0, 1, 1));

  // ---- morning sun shaft into the kitchen's east window (a translucent orange beam from the east)
  const beamM = new THREE.MeshBasicMaterial({ color: '#FFB347', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beamG = new THREE.Group(); add(beamG); const beam = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), beamM); beamG.add(beam);
  const shaft = { set(a) { beamG.visible = a > 0.01; beamM.opacity = 0.5 * clamp(a); const L = 16 * ease(a); beam.scale.set(L, 2.6, 5.6); beam.position.set(-L / 2, 0, 0);
    beamG.position.copy(P(2.9, 19, 2.8)); beamG.rotation.set(0, 0, -0.32); } };
  resets.push(() => shaft.set(0));

  // ---- flat arrows (pool): set(i, p, from [x, y, z], to [x, y, z], color, width)
  const arrows = []; for (let i = 0; i < 8; i++) { const m = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const g = new THREE.Group(); add(g); const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); const hd = new THREE.Mesh(new THREE.CircleGeometry(1, 3), m); g.add(sh, hd); sh.renderOrder = hd.renderOrder = 9;
    // a second, crossed (vertical) copy so the arrow reads from any camera angle
    const x = new THREE.Group(); g.add(x); const sh2 = new THREE.Mesh(sh.geometry, m), hd2 = new THREE.Mesh(hd.geometry, m); x.add(sh2, hd2); x.rotation.z = Math.PI / 2; sh2.renderOrder = hd2.renderOrder = 9; arrows.push({ g, m, sh, hd, sh2, hd2 }); }
  const arrow = { set(i, p, from, to, color = ORANGE, wid = 0.9) { const A = arrows[i]; A.g.visible = p > 0.01; if (!A.g.visible) return; A.m.color.set(color); A.m.opacity = 0.95 * clamp(p * 3);
    const a = P(...from), b = P(...to), d = b.clone().sub(a), L = Math.max(0.05, d.length() * ease(p)), hl = Math.min(L * 0.45, wid * 1.5);
    A.g.position.copy(a); root.updateWorldMatrix(true, false); A.g.lookAt(root.localToWorld(b.clone()));   // lookAt takes a world point; local +z along the arrow, shaft + head flat in local XZ
    A.sh.rotation.set(-Math.PI / 2, 0, 0); A.sh.scale.set(wid * 0.5, Math.max(0.01, L - hl), 1); A.sh.position.set(0, 0, (L - hl) / 2);
    A.hd.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); A.hd.scale.set(hl, wid, 1); A.hd.position.set(0, 0, L - hl);
    [[A.sh2, A.sh], [A.hd2, A.hd]].forEach(([c, o]) => { c.rotation.copy(o.rotation); c.scale.copy(o.scale); c.position.copy(o.position); }); } };
  resets.push(() => arrows.forEach((A) => (A.g.visible = false)));

  // ---- dotted path (pool of discs along a polyline of plan points [x, y, z])
  const dotM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, toneMapped: false, depthWrite: false }); const dots = []; const dotG = new THREE.CylinderGeometry(0.34, 0.34, 0.06, 16);
  for (let i = 0; i < 60; i++) { const d = add(new THREE.Mesh(dotG, dotM)); d.renderOrder = 9; dots.push(d); }
  const path = { set(p, pts, color = ORANGE, gap = 1.1) { dots.forEach((d) => (d.visible = false)); if (p <= 0.001 || !pts || pts.length < 2) return; dotM.color.set(color); dotM.opacity = 1;
    const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
    const n = Math.min(dots.length, Math.floor(tot / gap) + 1), show = tot * clamp(p);
    for (let k = 0; k < n; k++) { const s = k * gap; if (s > show) break; let r = s, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const u = L[i] ? Math.min(1, r / L[i]) : 0;
      const A = pts[i], B = pts[i + 1]; const d = dots[k]; d.visible = true; d.position.copy(P(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 0.06)); d.scale.setScalar(Math.max(0.001, backOut(clamp((show - s) / 1.5)))); } } };
  resets.push(() => path.set(0));

  // ---- roof slab with a light-shaft opening over the dining (cap slides away; a beam drops into the middle); glow + cool finish
  const RZ = BH + 0.14, RT = 0.5, HOLE = [13.2, 23.6, 18.2, 27.6];
  const roofShape = new THREE.Shape(); roofShape.moveTo(2.7, 13.7); roofShape.lineTo(27.3, 13.7); roofShape.lineTo(27.3, 38.3); roofShape.lineTo(2.7, 38.3); roofShape.lineTo(2.7, 13.7);
  const hp = new THREE.Path(); hp.moveTo(HOLE[0], HOLE[1]); hp.lineTo(HOLE[0], HOLE[3]); hp.lineTo(HOLE[2], HOLE[3]); hp.lineTo(HOLE[2], HOLE[1]); hp.lineTo(HOLE[0], HOLE[1]); roofShape.holes.push(hp);
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: RT, bevelEnabled: false }); roofGeo.rotateX(-Math.PI / 2);   // shape (x, y) → plan (x, z, −y); extrude up
  const ROOFM = std('#EDE2D2', { roughness: 0.75, emissive: new THREE.Color('#FF7A2A'), emissiveIntensity: 0 }); const roofMe = add(new THREE.Mesh(roofGeo, ROOFM)); roofMe.castShadow = roofMe.receiveShadow = true;
  const finGeo = new THREE.ShapeGeometry(roofShape); finGeo.rotateX(-Math.PI / 2); const FINM = new THREE.MeshBasicMaterial(decal({ color: '#9FE3D6', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const fin = add(new THREE.Mesh(finGeo, FINM)); fin.renderOrder = 6;
  const cap = box(root, HOLE[0] - 0.3, HOLE[2] + 0.3, HOLE[1] - 0.3, HOLE[3] + 0.3, 0, 0.3, std('#E0D4C2', { roughness: 0.8 }));
  const lbM = new THREE.MeshBasicMaterial({ color: '#FFF0C8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const lightBeam = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), lbM)); lightBeam.renderOrder = 10;
  const DARKM = new THREE.MeshBasicMaterial({ color: '#06101E', transparent: true, opacity: 0, depthWrite: false }); const dark = add(new THREE.Mesh(UNIT, DARKM)); dark.renderOrder = 5;
  const roof = { set(p, z0 = RZ) { roofMe.visible = p > 0.01; const e = ease(p); roofMe.position.set(0, z0 + 8 * (1 - e), 0); fin.position.set(0, z0 + 8 * (1 - e) + RT + 0.05, 0); roof._z = z0 + 8 * (1 - e); },
    glow(a, color = '#FF7A2A') { ROOFM.emissive.set(color); ROOFM.emissiveIntensity = 0.7 * clamp(a); },
    finish(a) { fin.visible = a > 0.01 && roofMe.visible; FINM.opacity = 0.75 * clamp(a); fin.scale.set(1, 1, 1); },
    shaft(open, beamA = 0) { const z = roof._z ?? RZ; cap.visible = roofMe.visible && open < 0.99; setBox(cap, HOLE[0] - 0.3, HOLE[2] + 0.3, HOLE[1] - 0.3, HOLE[3] + 0.3, z + RT + 0.02, z + RT + 0.32);
      cap.position.add(P(7 * ease(open), 0, 0)); lightBeam.visible = beamA > 0.01; lbM.opacity = 0.34 * clamp(beamA);
      const top = z + RT + 3.5, bot = 0.2 + (BH + 0.3) * (1 - ease(beamA)); setBox(lightBeam, HOLE[0] + 0.2, HOLE[2] - 0.2, HOLE[1] + 0.2, HOLE[3] - 0.2, bot, top); },
    dark(a, rect = [11.2, 23.2, 19.8, 28.3]) { dark.visible = a > 0.01; DARKM.opacity = 0.55 * clamp(a); setBox(dark, rect[0] - 0.1, rect[2] + 0.1, rect[1] - 0.1, rect[3] + 0.1, 0.02, BH + 0.2); } };
  resets.push(() => { roof.set(0); roof.glow(0); roof.finish(0); roof.shaft(0, 0); roof.dark(0); });

  // ---- tree on the west margin (grows) + its shade on the west wall
  const treeG = new THREE.Group(); add(treeG);
  { const tm = std('#7A5236'), lm = std('#5E8A50', { roughness: 0.9 }); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 6, 10), tm); tr.position.y = 3; tr.castShadow = true; treeG.add(tr);
    [[0, 8, 0, 3.0], [-1.2, 6.9, 1.6, 2.3], [0.6, 7.2, -1.8, 2.4], [0.2, 9.8, 0.3, 2.0]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lm); s.position.set(x, y, z); s.castShadow = true; treeG.add(s); }); }
  const shadeM = new THREE.MeshBasicMaterial(decal({ color: '#0A2A36', transparent: true, opacity: 0, depthWrite: false })); const shadeW = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadeM)); shadeW.rotation.y = Math.PI / 2; shadeW.renderOrder = 7;
  const tree = { set(p, shadeA = 0, y = 24) { treeG.visible = p > 0.01; treeG.position.copy(P(29.2, y, 0)); treeG.scale.setScalar(Math.max(0.001, backOut(p)));
    shadeW.visible = shadeA > 0.01; shadeM.opacity = 0.5 * clamp(shadeA); shadeW.scale.set(13 * ease(shadeA), BH - 0.4, 1); shadeW.position.copy(P(27 - 0.15 + 0.24, y, BH / 2)); } };
  resets.push(() => tree.set(0));

  // ---- 3D boards (thin rounded slab + canvas face 0.2 proud with polygonOffset); they turn (yaw) to the camera
  function board(w, h, draw, { leg = 2.2, pos = [0, 0, 0], face = true, body = '#0B1D35', k = 1.8 } = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(...pos)); const inner = new THREE.Group(); g.add(inner); const T = canvasTex(Math.round(w * 110), Math.round(h * 110));
    const b = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.3, 3, 0.12), std(body, { roughness: 0.5 })); b.position.y = leg + h / 2; b.castShadow = true; inner.add(b);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial(decal({ map: T.t, toneMapped: false }))); f.position.set(0, leg + h / 2, 0.2); inner.add(f);
    [-1, 1].forEach((s) => { if (leg <= 0.05) return; const p = new THREE.Mesh(new THREE.BoxGeometry(0.22, leg, 0.22), std('#0B1D35')); p.position.set(s * w * 0.32, leg / 2, -0.02); p.castShadow = true; inner.add(p); });
    let drawn = false; const o = { g, inner, pos, face, cz: pos[2] + k * (leg + h / 2), set(p, flip = 0) { p = clamp(p); g.visible = p > 0.01; inner.scale.setScalar(Math.max(0.001, k * backOut(p))); inner.rotation.y = flip;
        if (g.visible && !drawn) { drawn = true; T.x.clearRect(0, 0, T.c.width, T.c.height); draw(T.x, T.c.width, T.c.height); T.t.needsUpdate = true; } } };
    resets.push(() => o.set(0)); if (face) faces.push(o); return o; }
  const rr = (x, X, Y, w, h, r, fill) => { x.fillStyle = fill; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
  const txt = (x, s, X, Y, size, color, font = 'Cormorant', weight = 700, align = 'left', ls = 0) => { x.font = `${weight} ${size}px "${font}", Georgia, serif`; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'middle'; if (ls) x.letterSpacing = ls + 'px'; x.fillText(s, X, Y); x.letterSpacing = '0px'; };
  const paper = (x, w, h, top = ORANGE) => { rr(x, 0, 0, w, h, 26, CREAMC); x.fillStyle = top; x.fillRect(0, 0, w, 16); };
  const ticks = (x, items, Y0, step, size = 66) => items.forEach((s, i) => { const Y = Y0 + i * step; x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(70, Y); x.lineTo(92, Y + 22); x.lineTo(130, Y - 22); x.stroke(); txt(x, s, 165, Y, size, INKB); });
  const sunIcon = (x, cx, cy, r) => { x.fillStyle = ORANGE; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = ORANGE; x.lineWidth = r * 0.22; x.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(cx + Math.cos(a) * r * 1.4, cy + Math.sin(a) * r * 1.4); x.lineTo(cx + Math.cos(a) * r * 1.85, cy + Math.sin(a) * r * 1.85); x.stroke(); } };
  const clockIcon = (x, cx, cy, r) => { x.strokeStyle = INKB; x.lineWidth = r * 0.16; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy - r * 0.62); x.moveTo(cx, cy); x.lineTo(cx + r * 0.5, cy + r * 0.12); x.stroke(); };
  const FRONT = [15, -8.2, -0.2], BACK = [15, 44.5, -0.35];
  const boards = {
    title: board(13, 4.6, (x, w, h) => { paper(x, w, h); txt(x, 'NORTH FACING', w / 2, h * 0.27, 64, ORANGE, 'Inter', 800, 'center', 12); txt(x, 'House plan basics', w / 2, h * 0.64, 150, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    visit: board(10, 4.2, (x, w, h) => { paper(x, w, h); txt(x, 'BEFORE YOU DECIDE', 60, 85, 42, ORANGE, 'Inter', 800, 'left', 7); txt(x, 'visit the plot twice', 60, 190, 84, INKB);
      sunIcon(x, 120, 340, 34); txt(x, 'morning', 200, 340, 66, INKB); clockIcon(x, 560, 340, 40); txt(x, 'afternoon', 630, 340, 66, INKB); }, { pos: BACK, leg: 3.0 }),
    vaastu: board(10.5, 3.6, (x, w, h) => { paper(x, w, h, '#8FB3DA'); txt(x, 'MANY FAMILIES ALSO CONSIDER', 60, 88, 38, '#2F5F92', 'Inter', 800, 'left', 6); txt(x, 'Vaastu', 60, 215, 120, INKB); txt(x, 'ask a consultant', 410, 225, 62, '#4A5F7A'); }, { pos: FRONT, leg: 0.6 }),
    link: board(10.5, 3.6, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 92, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, 'Main entrance Vaastu', 60, 210, 96, '#FFFFFF'); txt(x, 'our main entrance video  ▶', 62, 320, 48, ORANGE, 'Inter', 800); }, { pos: FRONT, leg: 0.6 }),
    deep: board(10, 3.4, (x, w, h) => { paper(x, w, h, TEAL); txt(x, 'CHAJJA DEPTH', 60, 88, 42, TEAL, 'Inter', 800, 'left', 7); txt(x, 'ask your architect', 60, 200, 86, INKB); txt(x, 'for each window', 60, 295, 60, '#4A5F7A'); }, { pos: BACK, leg: 3.0 }),
    myth: board(11, 4.0, (x, w, h) => { rr(x, 0, 0, w, h, 26, CREAMC); x.fillStyle = RED; x.fillRect(0, 0, w, 16); txt(x, 'MYTH', 60, 90, 46, RED, 'Inter', 800, 'left', 10); txt(x, 'North facing =', 60, 205, 92, INKB); txt(x, 'no planning needed?', 60, 320, 92, INKB);
      x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.moveTo(50, 262); x.lineTo(w - 60, 262); x.stroke(); }, { pos: FRONT, leg: 0.6 }),
    fact: board(11, 4.0, (x, w, h) => { paper(x, w, h, TEAL); txt(x, 'FACT', 60, 90, 46, TEAL, 'Inter', 800, 'left', 10); txt(x, 'The plan', 60, 205, 110, INKB); txt(x, 'makes the home.', 60, 320, 110, INKB); }, { pos: FRONT, leg: 0.6 }),
    check: board(12, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD NORTH-FACING PLAN', 60, 85, 42, ORANGE, 'Inter', 800, 'left', 7);
      ticks(x, ['living to the north', 'kitchen to the morning sun', 'shade the back', 'west as a buffer', 'air across every room'], 178, 100, 64); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 12.5, yaw: -0.5, pitch: 0.95, tx: 1000, ty: 610, fx: 13, fy: 16, fz: 2 },
    hero: { s: 11, yaw: -0.62, pitch: 0.92, tx: 1020, ty: 640, fx: 13, fy: 16, fz: 3 },
    sky: { s: 13, yaw: -0.18, pitch: 1.1, tx: 1060, ty: 700, fx: 15, fy: 20, fz: 9 },
    front: { s: 22, yaw: -0.35, pitch: 0.9, tx: 1150, ty: 600, fx: 14, fy: 6, fz: 2 },
    gate: { s: 26, yaw: -0.25, pitch: 0.98, tx: 1150, ty: 600, fx: 11, fy: 6, fz: 1.5 },
    porch: { s: 32, yaw: -0.4, pitch: 1.05, tx: 1180, ty: 580, fx: 18, fy: 12, fz: 3 },
    living: { s: 22, yaw: -0.45, pitch: 1.0, tx: 1150, ty: 600, fx: 19, fy: 17, fz: 3 },
    east: { s: 21, yaw: 1.05, pitch: 1.0, tx: 1150, ty: 610, fx: 7, fy: 20, fz: 3 },
    top: { s: 15, yaw: -0.15, pitch: 0.5, tx: 1080, ty: 560, fx: 15, fy: 24, fz: 2 },
    back: { s: 17, yaw: Math.PI - 0.5, pitch: 1.0, tx: 1120, ty: 620, fx: 14, fy: 32, fz: 4 },
    west: { s: 18, yaw: -1.25, pitch: 1.0, tx: 1130, ty: 620, fx: 22, fy: 30, fz: 3 },
    compass: { s: 20, yaw: -0.45, pitch: 0.95, tx: 1100, ty: 600, fx: 0, fy: 0, fz: 1 } };
  const boardCam = (b, o = {}) => { const v = b.pos; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: v[0], fy: v[1], fz: b.cz }, o); };

  const N = { root, W, BH, ROOMS, plot, gate, compass, sun, tints, rooms, blocks, windows, wins, chajja, westHeat, door, porch, rain, car: carApi, desk, plumbing, shaft, arrow, path, roof, tree, boards, cams, boardCam,
    ORANGE, TEAL, RED, COOL,
    reset() { resets.forEach((f) => f()); },
    // call after chapter updates: windows/chajjas follow their blocks
    after() { windows.place(); Object.values(wins).forEach((w) => w._shadow(w._cov || 0)); chajja._apply(); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  N.reset(); return N;
}
