// Y46 kit · East facing house plan basics (generic example) on the BNB tile. Self-contained copy/adaptation of northplan39.js (Y39) — nothing
// shared is edited; the compass rose is imported read-only from vaastu.js and the car from furniture.js. Road strip on the tile's front margin
// = the EAST side. Pieces: sand plot that rises, road strip that slides in, low compound wall + swing gate, compass rose on a pedestal (needle
// settles with E on the road), an orange sun arc (east/front → west/back, leaning south) with a sun ball, a 3D DAY DIAL beside the plot (a
// vertical half-ring split into a gold "morning" half and a hot "afternoon" half, with a pointer sun), sun rays (long translucent shafts from
// the sun ball), a door glare sprite, floor tints, room blocks that rise / slide (Living, Prayer, Kitchen, Dining, two Bedrooms, Stair, Toilet,
// Store, Utility) with labels on their tops, window panels (resizable), a flat sunshade, west-wall heat skin + heat creeping over the block
// tops, a cool west finish, a verandah (slab, posts, roof) + bench + tea cup + rain arrows, the car, a morning shaft into the kitchen, vertical
// fins, a creeper pergola, a tree, a clothesline, a sit-out slab, a "stand here" pin, flat arrows, a dotted path, a roof slab with a courtyard
// opening (cap + light beam) and 3D boards (canvas texture on a thin rounded slab, face 0.2 proud + polygonOffset).
// No sizes, setbacks, depths, angles, times, temperatures or other numbers anywhere.
// Coordinates: plan feet — x across (x = 0 is the SOUTH side, x = 30 the NORTH side), y depth (0 = road side = EAST, y = 40 = WEST), z height above
// the plot top. Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); inside the root a point is (x, z, −y).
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
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', COOL = '#BFE0FF', INKB = '#14233A', CREAMC = '#F6EFE4', GOLD = '#FFC45C', HOT = '#FF5A2A';
const UNIT = new THREE.BoxGeometry(1, 1, 1);
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x: c.getContext('2d'), t }; }
const radial = (() => { let t = null; return () => { if (t) return t; const T = canvasTex(256, 256); const g = T.x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); T.x.fillStyle = g; T.x.fillRect(0, 0, 256, 256); T.t.needsUpdate = true; t = T.t; return t; }; })();
// linear gradient (opaque at v = 0 → clear at v = 1), used for the heat creeping in from the west edge of a block top
const linear = (() => { let t = null; return () => { if (t) return t; const T = canvasTex(8, 256); const g = T.x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); T.x.fillStyle = g; T.x.fillRect(0, 0, 8, 256); T.t.needsUpdate = true; t = T.t; return t; }; })();

// generic example layout (feet). Front = east (y small), back = west (y large). Margins are illustrative and never labelled.
export const BH = 5.5;          // block height
export const HY0 = 10, WY = 37.3, WF = WY - 0.15;   // house front line, west line, west face of the back blocks
export const ROOMS = {
  living: { r: [3, 10, 15.5, 19], label: 'LIVING' }, prayer: { r: [15.5, 10, 19, 14], label: 'PRAYER' }, kitchen: { r: [19, 10, 27, 19], label: 'KITCHEN' },
  dining: { r: [11, 19.5, 19, 25.5], label: 'DINING', west: [11, 30.5, 19, 37.3] },
  bed1: { r: [3, 25.5, 15, 33.3], label: 'BEDROOM', deep: [3, 25.5, 15, 37.3] }, bed2: { r: [15, 25.5, 27, 33.3], label: 'BEDROOM', deep: [15, 25.5, 27, 37.3] },
  stair: { r: [3, 33.3, 10, 37.3], label: 'STAIR' }, toilet: { r: [10, 33.3, 17, 37.3], label: 'TOILET' }, store: { r: [17, 33.3, 27, 37.3], label: 'STORE' },
  utility: { r: [17, 33.3, 27, 37.3], label: 'UTILITY' } };
const BUFFER = ['stair', 'toilet', 'store', 'utility'];

export function buildEast46(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => { root.add(o); return o; };
  const resets = [], faces = [];
  const SAND = std('#E6C89E', { roughness: 0.95 }), CREAM2 = std('#E9D8BF', { roughness: 0.8 }), CREAM = std('#F3E6D2', { roughness: 0.75 });
  const ROAD = std('#5E6B7B', { roughness: 0.95 }), KERB = std('#C9C2B6', { roughness: 0.8 });

  // ---- sand plot (rises) + road strip (slides in) on the east (front) margin
  const plotG = new THREE.Group(); add(plotG); box(plotG, 0, 30, 0, 40, -0.35, 0, SAND).castShadow = false;
  const roadG = new THREE.Group(); add(roadG);
  box(roadG, -1.4, 31.4, -12.6, -3.4, -0.35, -0.2, ROAD).castShadow = false; box(roadG, -1.4, 31.4, -3.4, -2.9, -0.35, -0.06, KERB); box(roadG, -1.4, 31.4, -13.1, -12.6, -0.35, -0.06, KERB);
  { const dashM = new THREE.MeshBasicMaterial({ color: '#E8EEF5', toneMapped: false }); for (let i = 0; i < 8; i++) box(roadG, -0.4 + i * 4.1, 1.8 + i * 4.1, -8.15, -7.85, -0.2, -0.17, dashM).castShadow = false; }
  const plot = { set(p) { plotG.visible = p > 0.01; plotG.position.y = -6 * (1 - ease(p)); },
    road(p) { roadG.visible = p > 0.01; roadG.position.x = -48 * (1 - ease(p)); } };
  resets.push(() => { plot.set(1); plot.road(1); });

  // ---- compound wall (low) + gate on the front (east) wall
  const CWH = 1.8, CWT = 0.5; const wallG = new THREE.Group(); plotG.add(wallG);
  box(wallG, 0, CWT, CWT, 40, -0.05, CWH, CREAM2); box(wallG, 30 - CWT, 30, CWT, 40, -0.05, CWH, CREAM2); box(wallG, CWT, 30 - CWT, 40 - CWT, 40, -0.05, CWH, CREAM2);
  const fwA = box(wallG, 0, 1, 0, CWT, -0.05, CWH, CREAM2), fwB = box(wallG, 0, 1, 0, CWT, -0.05, CWH, CREAM2);
  const pierA = box(wallG, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM), pierB = box(wallG, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM);
  const apron = box(roadG, 0, 1, -2.9, 0, -0.35, -0.03, KERB);
  const gateL = new THREE.Group(), gateR = new THREE.Group(); wallG.add(gateL, gateR);
  const leafM = std('#4D5C6E', { roughness: 0.45, metalness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const leafL = new THREE.Mesh(UNIT, leafM), leafR = new THREE.Mesh(UNIT, leafM); leafL.castShadow = leafR.castShadow = true; gateL.add(leafL); gateR.add(leafR);
  const gate = { x: 23.5, w: 8,
    set(gx = 23.5, open = 0, gw = 8) { gate.x = gx; gate.w = gw; const a = gx - gw / 2, b = gx + gw / 2;
      setBox(fwA, CWT, a - 0.6, 0, CWT, -0.05, CWH); setBox(fwB, b + 0.6, 30 - CWT, 0, CWT, -0.05, CWH); setBox(pierA, a - 0.6, a, -0.1, CWT + 0.1, -0.05, CWH + 0.5); setBox(pierB, b, b + 0.6, -0.1, CWT + 0.1, -0.05, CWH + 0.5);
      setBox(apron, a - 0.3, b + 0.3, -2.9, -0.02, -0.35, -0.04);
      const lw = gw / 2 - 0.05; gateL.position.copy(P(a + 0.02, CWT / 2, 0)); gateR.position.copy(P(b - 0.02, CWT / 2, 0));
      leafL.scale.set(lw, 2.15, 0.12); leafL.position.set(lw / 2, 1.22, 0); leafR.scale.set(lw, 2.15, 0.12); leafR.position.set(-lw / 2, 1.22, 0);
      gateL.rotation.y = open * 1.45; gateR.rotation.y = -open * 1.45; },
    glow(a, color = ORANGE) { leafM.emissive.set(color); leafM.emissiveIntensity = 0.8 * clamp(a); } };
  resets.push(() => { gate.set(23.5, 0); gate.glow(0); });

  // ---- compass rose on a round pedestal beside the tile (front-left = the south-east corner); E points at the road
  const ped = new THREE.Group(); add(ped); const CX = -11.5, CY = -5;
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 2.4, 64), std('#F2B88A', { roughness: 0.5 })); cyl.position.y = -1.2 - 0.35; cyl.castShadow = cyl.receiveShadow = true; ped.add(cyl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: '#9CC4F0', toneMapped: false })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.33; ped.add(rim); }
  const rose = compassRose(() => new THREE.Vector3(0, 0, 0), [0, 0], 5.6, { letterR: 0.72, letterSize: 0.36 }); rose.g.position.set(0, -0.3, 0); ped.add(rose.g);
  ped.position.copy(P(CX, CY, 0));
  const compass = { pos: [CX, CY, 0.5], rose,
    set(p) { ped.visible = p > 0.01; const e = ease(p); ped.position.copy(P(CX, CY, -9 * (1 - e))); rose.set(clamp(p * 1.4 - 0.3)); },
    // spin = extra rotation that settles to 0 (N points along +x = north; E then points at the road)
    north(spin = 0) { rose.setNorth(0); rose.rotate(spin); } };
  resets.push(() => { compass.set(1); compass.north(0); });

  // ---- sun arc (east/front → west/back, leaning south = −x) + sun ball
  const SR = 36, SH = 24, SS = 10, sunAt = (u) => { const a = Math.PI * clamp(u); return [15 - SS * Math.sin(a), 20 - SR * Math.cos(a), 5 + SH * Math.sin(a)]; };
  const arcPts = []; for (let i = 0; i <= 80; i++) { const [x, y, z] = sunAt(i / 80); arcPts.push(P(x, y, z)); }
  const SEG = 160, RAD = 8; const arcGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), SEG, 0.16, RAD, false);
  const sunArcM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.9, toneMapped: false }); const sunArc = add(new THREE.Mesh(arcGeo, sunArcM));
  const ballM = new THREE.MeshBasicMaterial({ color: GOLD, toneMapped: false }); const ball = add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 16), ballM));
  // halo as a single point sprite (THREE.Points are skipped by the GTAO normal pass, so no dark square around the glow)
  const haloM = new THREE.PointsMaterial({ map: radial(), color: '#FFB347', size: 9 / Math.tan(THREE.MathUtils.degToRad(8)), sizeAttenuation: true, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const halo = new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0)]), haloM); ball.add(halo);
  const sun = { at: sunAt,
    arc(p, a = 1) { sunArc.visible = p > 0.01; const n = Math.round(SEG * clamp(p)) * RAD * 6; arcGeo.setDrawRange(0, n); sunArcM.opacity = 0.9 * clamp(a); },
    // hot = 0..1 tints the ball from gold to hot orange-red (the afternoon sun)
    ball(u, a = 1, hot = 0) { ball.visible = a > 0.01; const [x, y, z] = sunAt(u); ball.position.copy(P(x, y, z)); ball.scale.setScalar(Math.max(0.001, backOut(a))); haloM.opacity = 0.9 * clamp(a);
      ballM.color.set(GOLD).lerp(new THREE.Color(HOT), clamp(hot)); haloM.color.set('#FFB347').lerp(new THREE.Color('#FF6A3A'), clamp(hot)); } };
  resets.push(() => { sun.arc(0); sun.ball(0.5, 0); });

  // ---- sun rays: long translucent shafts from the sun ball towards target points (additive, crossed planes so they read from any side)
  const rayM = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });   // normal blend: reads on the light sand too
  const rayG = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); add(g); const a = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), rayM), b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), rayM);
    a.rotation.set(0, 0, 0); b.rotation.set(0, Math.PI / 2, 0); [a, b].forEach((m) => { m.renderOrder = 11; }); const inner = new THREE.Group(); inner.add(a, b); g.add(inner); rayG.push({ g, inner }); }
  const rays = { // targets: array of [x, y, z] plan points; len 0..1 grows the shafts from the sun; from = optional sun override [x, y, z]
    set(a, u, targets = [], color = GOLD, len = 1, wid = 0.9, from = null) { rayM.color.set(color); rayM.opacity = 0.5 * clamp(a); const S = from ? P(...from) : P(...sunAt(u)); root.updateWorldMatrix(true, false);
      rayG.forEach((R, i) => { const tg = targets[i]; R.g.visible = a > 0.01 && !!tg; if (!R.g.visible) return; const T = P(...tg); const d = T.clone().sub(S), L = Math.max(0.05, d.length() * ease(len));
        R.g.position.copy(S); R.g.lookAt(root.localToWorld(T.clone())); R.inner.rotation.set(Math.PI / 2, 0, 0); R.inner.scale.set(wid, L, wid); R.inner.position.set(0, 0, L / 2);
        R.inner.children.forEach((m) => { m.scale.set(1, 1, 1); }); }); } };
  resets.push(() => rays.set(0, 0.5));

  // ---- glare sprite (a bright additive point glow at a plan point)
  const glareM = new THREE.PointsMaterial({ map: radial(), color: '#FFFFFF', size: 7 / Math.tan(THREE.MathUtils.degToRad(8)), sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const glareP = add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0)]), glareM)); glareP.renderOrder = 12;
  const glare = { set(a, pt = [12.5, 9.7, 2.4], color = '#FFFFFF', size = 1) { glareP.visible = a > 0.01; glareM.opacity = clamp(a); glareM.color.set(color); glareM.size = size * 7 / Math.tan(THREE.MathUtils.degToRad(8)); glareP.position.copy(P(...pt)); } };
  resets.push(() => glare.set(0));

  // ---- day dial beside the plot (north side, off the tile): a pedestal + a vertical half-ring in the east–west plane
  //      a = 0 at the east end (front), a = π at the west end (back). Gold morning half, hot afternoon half, a pointer sun + needle.
  const DX = 40, DY = 20, DZ = 3.0, DR = 10; const dialG = new THREE.Group(); add(dialG);
  { const pedM = std('#F2B88A', { roughness: 0.5 }); const pb = new THREE.Mesh(new RoundedBoxGeometry(4.4, 2.5, DR * 2 + 3.4, 3, 0.4), pedM); pb.position.copy(P(DX, DY, -1.55)); pb.castShadow = pb.receiveShadow = true; dialG.add(pb);
    const top = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.5, DR * 2 + 2.2, 3, 0.2), std('#14233A', { roughness: 0.5 })); top.position.copy(P(DX, DY, -0.05)); top.castShadow = top.receiveShadow = true; dialG.add(top); }
  { const pm = std('#14233A', { roughness: 0.5 }); [[DY - DR, 0.5], [DY + DR, 0.5], [DY, 0.35]].forEach(([y, r]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.6, r * 0.6, DZ - 0.1, 12), pm); c.position.copy(P(DX, y, 0.2 + (DZ - 0.2) / 2 - 0.05)); c.castShadow = true; dialG.add(c); }); }
  const dialPt = (a, r = DR) => P(DX, DY - r * Math.cos(a), DZ + r * Math.sin(a));
  const half = (a0, a1, color) => { const pts = []; for (let i = 0; i <= 40; i++) pts.push(dialPt(a0 + (a1 - a0) * i / 40)); const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.6, 12, false);
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.25 }); const me = new THREE.Mesh(geo, m); me.castShadow = true; dialG.add(me); return { me, m, geo }; };
  const hM = half(0.02, Math.PI / 2 - 0.05, GOLD), hA = half(Math.PI / 2 + 0.05, Math.PI - 0.02, HOT);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.7, 20, 12), std('#14233A', { roughness: 0.4 })); hub.position.copy(dialPt(0, 0)); dialG.add(hub);
  const needle = new THREE.Mesh(UNIT, std('#F6EFE4', { roughness: 0.5 })); needle.castShadow = true; dialG.add(needle);
  const dballM = new THREE.MeshBasicMaterial({ color: GOLD, toneMapped: false }); const dball = new THREE.Mesh(new THREE.SphereGeometry(1.2, 24, 14), dballM); dialG.add(dball);
  const dhaloM = new THREE.PointsMaterial({ map: radial(), color: '#FFB347', size: 5 / Math.tan(THREE.MathUtils.degToRad(8)), sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  dball.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0)]), dhaloM));
  // labels on both faces of the top plate (text planes lying flat would vanish from low cameras → small upright plaques at each end)
  const plaque = (s, y, color) => { const g = new THREE.Group(); dialG.add(g); const T = canvasTex(640, 160); T.x.fillStyle = CREAMC; T.x.beginPath(); T.x.roundRect(0, 0, 640, 160, 30); T.x.fill();
    T.x.fillStyle = color; T.x.fillRect(0, 0, 640, 14); T.x.font = '800 74px Inter, Arial'; T.x.letterSpacing = '8px'; T.x.textAlign = 'center'; T.x.textBaseline = 'middle'; T.x.fillStyle = INKB; T.x.fillText(s, 320, 92); T.x.letterSpacing = '0px'; T.t.needsUpdate = true;
    const body = new THREE.Mesh(new RoundedBoxGeometry(0.3, 2.3, 8.4, 2, 0.1), std('#0B1D35', { roughness: 0.5 })); g.add(body);
    [1, -1].forEach((s2) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 2.0), new THREE.MeshBasicMaterial(decal({ map: T.t, toneMapped: false }))); f.rotation.y = s2 > 0 ? Math.PI / 2 : -Math.PI / 2; f.position.set(s2 * 0.2, 0, 0); g.add(f); });
    g.position.copy(P(DX, y, 1.3)); return g; };
  plaque('MORNING', DY - 5.0, GOLD); plaque('AFTERNOON', DY + 5.0, HOT);
  const dial = { pos: [DX, DY, DZ + 4],
    set(p) { dialG.visible = p > 0.01; dialG.position.set(0, -9 * (1 - ease(p)), 0); },
    // mA / aA: glow of the morning / afternoon half (0..1)
    halves(mA = 0, aA = 0) { hM.m.emissiveIntensity = 0.25 + 1.3 * clamp(mA); hA.m.emissiveIntensity = 0.25 + 1.3 * clamp(aA); },
    // u: 0 = east end … 1 = west end
    pointer(u, a = 1) { root.updateWorldMatrix(true, false); const an = Math.PI * clamp(u); needle.visible = dball.visible = a > 0.01; const c = dialPt(0, 0), e = dialPt(an, DR - 1.3); needle.position.copy(c.clone().add(e).multiplyScalar(0.5));
      needle.scale.set(0.22, c.distanceTo(e), 0.22); needle.lookAt(root.localToWorld(e.clone())); needle.rotateX(Math.PI / 2);
      dball.position.copy(dialPt(an, DR)); dball.scale.setScalar(Math.max(0.001, backOut(a))); dballM.color.set(GOLD).lerp(new THREE.Color(HOT), clamp((u - 0.4) / 0.4)); } };
  resets.push(() => { dial.set(0); dial.halves(0, 0); dial.pointer(0.5, 0); });

  // ---- floor tints on the sand (east morning light, west heat strip)
  function tint(x0, y0, x1, y1, color, z = 0.05) { const m = new THREE.MeshBasicMaterial(decal({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const me = add(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), m));
    me.rotation.x = -Math.PI / 2; me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, z)); me.renderOrder = 4; return { set(a, c) { me.visible = a > 0.01; m.opacity = clamp(a); if (c) m.color.set(c); } }; }
  const tints = { east: tint(0.6, 0.6, 29.4, 9.4, '#FFD27A'), west: tint(0.6, 30, 29.4, 39.4, '#FF5A2A', 0.06), court: tint(19.6, 19.8, 26.4, 25.2, '#FFF0C8', 0.07) };
  resets.push(() => Object.values(tints).forEach((t) => t.set(0)));

  // ---- room blocks (rise + slide), labels on top (drawn lazily once the fonts are ready) + a heat gradient creeping over the top from the west edge
  const blocks = {};
  Object.entries(ROOMS).forEach(([k, R]) => {
    const m = std(BUFFER.includes(k) ? '#E4DCCF' : k === 'prayer' ? '#F6E2C4' : '#F3E6D2', { roughness: 0.75, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const g = new THREE.Group(); add(g); const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; g.add(me);
    const T = canvasTex(512, 160); const lm = new THREE.MeshBasicMaterial(decal({ map: T.t, transparent: true, depthWrite: false, toneMapped: false }));
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), lm); lab.rotation.x = -Math.PI / 2; lab.renderOrder = 8; g.add(lab); let drawn = false;
    const hm = new THREE.MeshBasicMaterial(decal({ map: linear(), color: HOT, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const heatTop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), hm); heatTop.rotation.x = -Math.PI / 2; heatTop.renderOrder = 9; g.add(heatTop);
    const b = { g, m, me, r: R.r.slice(), label: R.label, _h: 0,
      set(p, slide = [0, 0], rect = null, hk = 1) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; if (!drawn) { drawn = true; T.x.clearRect(0, 0, 512, 160); T.x.letterSpacing = '6px'; let fs = 104; T.x.font = `800 ${fs}px Inter, Arial`; const mw = T.x.measureText(R.label).width; if (mw > 470) { fs = Math.floor(fs * 470 / mw); T.x.font = `800 ${fs}px Inter, Arial`; }
          T.x.fillStyle = 'rgba(20,35,58,0.9)'; T.x.textAlign = 'center'; T.x.textBaseline = 'middle'; T.x.fillText(R.label, 256, 86); T.x.letterSpacing = '0px'; T.t.needsUpdate = true; }
        const r = rect || R.r; b.r = r; const [x0, y0, x1, y1] = [r[0] + 0.15, r[1] + 0.15, r[2] - 0.15, r[3] - 0.15]; const e = ease(p), h = Math.max(0.02, BH * e * hk); b._h = h;
        const dx = slide[0] * (1 - e), dy = slide[1] * (1 - e); g.position.copy(P(dx, dy, 0)); setBox(me, x0, x1, y0, y1, 0, h);
        const lw = Math.min(x1 - x0 - 0.8, 7.5); lab.scale.set(lw, lw * 160 / 512, 1); lab.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, h + 0.05)); lm.opacity = clamp(p * 2 - 1); b.heat(b._ha || 0, b._hd ?? 1); },
      glow(a, color = ORANGE) { m.emissive.set(color); m.emissiveIntensity = 0.6 * clamp(a); },
      // heat over the top: a = strength, depth 0..1 = how far it has crept in from the west edge (y1)
      heat(a, depth = 1) { b._ha = a; b._hd = depth; heatTop.visible = g.visible && a > 0.01; if (!heatTop.visible) return; const r = b.r, x0 = r[0] + 0.15, x1 = r[2] - 0.15, y1 = r[3] - 0.15, y0 = r[1] + 0.15;
        const d = Math.max(0.3, (y1 - y0) * clamp(depth)); hm.opacity = 0.85 * clamp(a); heatTop.scale.set(x1 - x0, d, 1); heatTop.position.copy(P((x0 + x1) / 2, y1 - d / 2, b._h + 0.09));
        heatTop.rotation.set(-Math.PI / 2, 0, 0); } };
    blocks[k] = b; });
  const rooms = { blocks, all(p) { Object.keys(blocks).forEach((k) => blocks[k].set(k === 'utility' ? 0 : p)); } };
  resets.push(() => Object.entries(blocks).forEach(([k, b]) => { b.glow(0); b.heat(0); b.set(k === 'utility' ? 0 : 1, [0, 0], ROOMS[k].r); }));

  // ---- windows: glass panels proud of a block face. face: 'E' (y = y0, front), 'W' (y = y1, back), 'S' (x = x0), 'N' (x = x1). span a..b along the face, z0..z1.
  const WINS = { livE: ['living', 'E', 4.2, 9.6], kitE: ['kitchen', 'E', 19.8, 22.4], kitN: ['kitchen', 'N', 12, 16.5], bed1S: ['bed1', 'S', 27, 31.8], bed2N: ['bed2', 'N', 27, 31.8],
    bed1W: ['bed1', 'W', 4.8, 13.2], bed2W: ['bed2', 'W', 16.8, 25.2], dinW: ['dining', 'W', 12.2, 17.8], stW: ['store', 'W', 19.5, 24.5] };
  const OFF = ['bed1W', 'bed2W', 'dinW', 'stW'];
  const wins = {};
  Object.entries(WINS).forEach(([k, [room, face, a, b]]) => {
    const m = new THREE.MeshStandardMaterial({ color: '#9FC3E6', roughness: 0.2, metalness: 0.1, emissive: new THREE.Color(COOL), emissiveIntensity: 0.15 });
    const me = add(new THREE.Mesh(UNIT, m)); me.castShadow = false; const frM = std('#F7F1E8', { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const fr = add(new THREE.Mesh(UNIT, frM));
    const w = { k, room, face, a, b, a0: a, b0: b, z0: 1.3, z1: 4.3, me, m, on: 1,
      span(a2, b2, z0 = 1.3, z1 = 4.3) { w.a = a2; w.b = b2; w.z0 = z0; w.z1 = z1; },
      place() { const r = blocks[room].r, x0 = r[0] + 0.15, y0 = r[1] + 0.15, x1 = r[2] - 0.15, y1 = r[3] - 0.15, z0 = w.z0, z1 = w.z1, a = w.a, b = w.b, vis = w.on > 0.5 && blocks[room].g.visible && blocks[room].me.scale.y > 4.4;
        me.visible = fr.visible = vis; if (!vis) { w._f = null; return; } const o = blocks[room].g.position;
        const S = (X0, X1, Y0, Y1, Z0, Z1, mm) => { setBox(mm, X0, X1, Y0, Y1, Z0, Z1); mm.position.add(o); };
        if (face === 'E') { S(a, b, y0 - 0.12, y0 + 0.02, z0, z1, me); S(a - 0.2, b + 0.2, y0 - 0.06, y0 + 0.02, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'W') { S(a, b, y1 - 0.02, y1 + 0.12, z0, z1, me); S(a - 0.2, b + 0.2, y1 - 0.02, y1 + 0.06, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'S') { S(x0 - 0.12, x0 + 0.02, a, b, z0, z1, me); S(x0 - 0.06, x0 + 0.02, a - 0.2, b + 0.2, z0 - 0.2, z1 + 0.2, fr); }
        if (face === 'N') { S(x1 - 0.02, x1 + 0.12, a, b, z0, z1, me); S(x1 - 0.02, x1 + 0.06, a - 0.2, b + 0.2, z0 - 0.2, z1 + 0.2, fr); }
        w._f = { x0, y0, x1, y1, z0, z1, o }; },
      glow(a, color = COOL) { m.emissive.set(color); m.emissiveIntensity = 0.15 + 1.1 * clamp(a); },
      frame(a, color = TEAL) { frM.emissive.set(color); frM.emissiveIntensity = 0.7 * clamp(a); } };
    wins[k] = w; });
  const windows = { list: wins, place() { Object.values(wins).forEach((w) => w.place()); } };
  resets.push(() => Object.values(wins).forEach((w) => { w.glow(0); w.frame(0); w.span(w.a0, w.b0); w.on = OFF.includes(w.k) ? 0 : 1; }));

  // ---- flat sunshade (chajja) over one window (a thin slab sticking out above it)
  const CHM = std('#EDE2D2', { roughness: 0.7, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const chMe = box(root, 0, 1, 0, 1, 0, 1, CHM);
  const chajja = { st: [0, 'stW', 0, RED], set(p, which = 'stW', glowA = 0, color = RED) { chajja.st = [p, which, glowA, color]; },
    _apply() { const [p, which, glowA, color] = chajja.st; CHM.emissive.set(color); CHM.emissiveIntensity = 0.5 * clamp(glowA); const w = wins[which]; const on = p > 0.01 && w && w.me.visible && w._f; chMe.visible = !!on; if (!on) return;
      const f = w._f, d = 1.7 * ease(p);
      if (w.face === 'W') { setBox(chMe, w.a - 0.6, w.b + 0.6, f.y1 - 0.05, f.y1 + Math.max(0.02, d), f.z1 + 0.35, f.z1 + 0.6); chMe.position.add(f.o); }
      if (w.face === 'S') { setBox(chMe, f.x0 - Math.max(0.02, d), f.x0 + 0.05, w.a - 0.6, w.b + 0.6, f.z1 + 0.35, f.z1 + 0.6); chMe.position.add(f.o); }
      if (w.face === 'N') { setBox(chMe, f.x1 - 0.05, f.x1 + Math.max(0.02, d), w.a - 0.6, w.b + 0.6, f.z1 + 0.35, f.z1 + 0.6); chMe.position.add(f.o); } } };
  resets.push(() => chajja.set(0));

  // ---- west wall skins: heat (hot glow) and a cool pale finish, on the west face of the back blocks (y = WF)
  const heatM = new THREE.MeshBasicMaterial(decal({ color: HOT, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  const heat = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), heatM)); heat.renderOrder = 6;
  const coolM = new THREE.MeshBasicMaterial(decal({ color: '#BFEDE6', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const cool = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), coolM)); cool.renderOrder = 7;
  // the west face of a block group is at P(.., y1, ..) → plane faces +y plan (= −z world): rotate π so its front faces the back camera
  const westHeat = { set(a, x0 = 3.15, x1 = 26.85, color = HOT, yF = WF) { heat.visible = a > 0.01; heatM.opacity = 0.75 * clamp(a); heatM.color.set(color); heat.scale.set(x1 - x0, BH - 0.2, 1); heat.rotation.set(0, Math.PI, 0); heat.position.copy(P((x0 + x1) / 2, yF + 0.07, BH / 2)); },
    cool(a, x0 = 3.15, x1 = 26.85, yF = WF) { cool.visible = a > 0.01; coolM.opacity = 0.8 * clamp(a); cool.scale.set(x1 - x0, BH - 0.3, 1); cool.rotation.set(0, Math.PI, 0); cool.position.copy(P((x0 + x1) / 2, yF + 0.11, BH / 2)); } };
  resets.push(() => { westHeat.set(0); westHeat.cool(0); });

  // ---- entrance: door slab on the living room's east face; verandah (slab + posts + roof); bench + tea cup; rain arrows
  const EY = HY0 + 0.15;
  const DOORM = std('#A0603A', { roughness: 0.55, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const doorMe = box(root, 0, 1, 0, 1, 0, 1, DOORM);
  const door = { x: 12.5, set(x = 12.5, a = 1, glowA = 0, color = ORANGE) { door.x = x; doorMe.visible = a > 0.01; setBox(doorMe, x - 1.3, x + 1.3, EY - 0.16, EY + 0.02, 0.62, 0.62 + 3.6 * Math.max(0.01, ease(a))); DOORM.emissive.set(color); DOORM.emissiveIntensity = 0.85 * clamp(glowA); } };
  resets.push(() => door.set(12.5, 1, 0));
  const verG = new THREE.Group(); add(verG); const PL = std('#D9C3A3', { roughness: 0.85 });
  const verSlab = box(verG, 3.4, 15.2, 6.5, EY - 0.2, 0, 0.6, PL); const posts = [4.0, 9.3, 14.6].map((x) => box(verG, x - 0.24, x + 0.24, 6.85, 7.33, 0.6, 4.6, CREAM));
  const VROOFM = std('#E9D8BF', { roughness: 0.8, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const vroof = box(verG, 3.0, 15.6, 6.1, EY - 0.05, 4.6, 4.95, VROOFM);
  const benchG = new THREE.Group(); add(benchG); box(benchG, 0, 3.2, 0, 1.0, 0, 1.1, std('#C98F5E', { roughness: 0.6 }));
  const CUPM = std('#F6EFE4', { roughness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.5, 16), CUPM); cup.position.copy(P(2.3, -0.5, 1.35)); cup.castShadow = true; benchG.add(cup);
  const verandah = { set(p, bench = 0, glowA = 0) { verG.visible = p > 0.01; verG.scale.set(1, Math.max(0.001, backOut(p)), 1); VROOFM.emissiveIntensity = 0.5 * clamp(glowA);
    benchG.visible = bench > 0.01 && p > 0.5; benchG.position.copy(P(4.6, 8.0, 0.6)); benchG.scale.set(1, Math.max(0.001, backOut(bench)), 1); }, cupGlow(a) { CUPM.emissiveIntensity = 0.8 * clamp(a); } };
  resets.push(() => { verandah.set(1, 1); verandah.cupGlow(0); });
  const rainM = new THREE.MeshBasicMaterial({ color: '#7FC4F0', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const rainG = new THREE.Group(); add(rainG); const rainA = [];
  for (let i = 0; i < 6; i++) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.2, 8), rainM); const h = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.5, 12), rainM); h.rotation.x = Math.PI; h.position.y = -0.8; g.add(s, h); rainG.add(g); rainA.push(g); }
  const rain = { set(a, t = 0) { a = clamp(a); rainG.visible = a > 0.01; rainM.opacity = a; rainA.forEach((g, i) => { const ph = ((t * 0.8 + i * 0.29) % 1); g.position.copy(P(4.2 + i * 2.1, 5.7 - ph * 0.6, 4.4 - ph * 3.6)); g.rotation.x = 0.25; }); } };
  resets.push(() => rain.set(0));

  // ---- car (furniture.js, read-only). rot = 1 turns it side-on (parked across the front)
  const car = makeFurniture({ type: 'car', d: 10 }); car.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; } }); car.children[0].material.color.set('#7F93AE'); car.children[1].material.color.set('#1C2A3C'); add(car);
  const carApi = { set(p, x = 24.5, y = 4.8, glowA = 0, color = RED, rot = 0) { car.visible = p > 0.01; const k = ease(p); car.position.copy(P(x, y - (1 - k) * 16, 0)); car.rotation.y = rot * Math.PI / 2;
    const bm = car.children[0].material; bm.color.set('#7F93AE').lerp(new THREE.Color(color), 0.75 * clamp(glowA)); bm.emissive = new THREE.Color(color); bm.emissiveIntensity = 0.35 * clamp(glowA); } };
  resets.push(() => carApi.set(1, 24.5, 4.8));

  // ---- morning sun shaft into the kitchen's east window (translucent gold beam from the east, low)
  const beamM = new THREE.MeshBasicMaterial({ color: '#FFB347', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beamG = new THREE.Group(); add(beamG); const beam = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), beamM); beamG.add(beam);
  const shaft = { set(a) { beamG.visible = a > 0.01; beamM.opacity = 0.5 * clamp(a); const L = 15 * ease(a); beam.scale.set(2.4, 2.6, L); beam.position.set(0, 0, L / 2);
    beamG.position.copy(P(21.1, HY0 - 0.2, 2.8)); beamG.rotation.set(-0.3, 0, 0); } };
  resets.push(() => shaft.set(0));

  // ---- vertical fins on the west face (rise one by one), a creeper pergola on the west margin, a tree, a clothesline, a sit-out slab, a pin
  const FINM = std('#E9D8BF', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const finXs = []; for (let x = 16.2; x <= 26.4; x += 1.45) finXs.push(x);
  const finMes = finXs.map((x) => box(root, x - 0.16, x + 0.16, WY + 0.05, WY + 1.35, 0, BH, FINM));
  const fins = { set(p, glowA = 0) { finMes.forEach((me, i) => { const k = ease(clamp(p * 1.6 - i * 0.6 / finMes.length)); me.visible = k > 0.01; setBox(me, finXs[i] - 0.16, finXs[i] + 0.16, WY + 0.05, WY + 1.35, 0, Math.max(0.02, (BH + 0.3) * k)); }); FINM.emissiveIntensity = 0.45 * clamp(glowA); } };
  resets.push(() => fins.set(0));
  const pergG = new THREE.Group(); add(pergG); const WOOD = std('#9A6A44', { roughness: 0.7 }), LEAF = std('#5E8A50', { roughness: 0.9 });
  [3.6, 8.8, 14.0].forEach((x) => box(pergG, x - 0.2, x + 0.2, 38.7, 39.1, 0, 5.9, WOOD)); box(pergG, 3.2, 14.4, 38.6, 39.2, 5.9, 6.25, WOOD);
  for (let x = 3.6; x <= 14.1; x += 1.3) box(pergG, x - 0.12, x + 0.12, WY + 0.1, 39.3, 6.25, 6.5, WOOD);
  const creep = []; [[4.4, 39, 6.7, 1.0], [6.4, 38.4, 6.8, 1.1], [8.6, 39.1, 6.7, 1.0], [10.8, 38.5, 6.8, 1.1], [12.9, 39, 6.7, 1.0], [3.7, 39.0, 4.6, 0.7], [8.8, 39.0, 3.6, 0.7], [14.0, 39.0, 4.2, 0.7]].forEach(([x, y, z, r]) => {
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), LEAF); s.position.copy(P(x, y, z)); s.castShadow = true; pergG.add(s); creep.push(s); });
  const pergola = { set(p, green = 1) { pergG.visible = p > 0.01; pergG.scale.set(1, Math.max(0.001, backOut(p)), 1); creep.forEach((s, i) => { s.visible = green > 0.01; s.scale.setScalar(Math.max(0.001, backOut(clamp(green * 1.5 - i * 0.07)))); }); } };
  resets.push(() => pergola.set(0));
  const treeG = new THREE.Group(); add(treeG);
  { const tm = std('#7A5236'), lm = std('#5E8A50', { roughness: 0.9 }); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 6, 10), tm); tr.position.y = 3; tr.castShadow = true; treeG.add(tr);
    [[0, 8, 0, 3.0], [-1.2, 6.9, 1.6, 2.3], [0.6, 7.2, -1.8, 2.4], [0.2, 9.8, 0.3, 2.0]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lm); s.position.set(x, y, z); s.castShadow = true; treeG.add(s); }); }
  const tree = { set(p, x = 28.2, y = 38.8) { treeG.visible = p > 0.01; treeG.position.copy(P(x, y, 0)); treeG.scale.setScalar(Math.max(0.001, 0.85 * backOut(p))); } };
  resets.push(() => tree.set(0));
  const lineG = new THREE.Group(); add(lineG); const POLE = std('#4D5C6E', { roughness: 0.5, metalness: 0.3 });
  box(lineG, 17.6, 17.95, 38.7, 39.05, 0, 5.4, POLE); box(lineG, 26.05, 26.4, 38.7, 39.05, 0, 5.4, POLE); box(lineG, 17.75, 26.25, 38.82, 38.93, 5.25, 5.36, POLE);
  const cloths = [['#F6EFE4', 18.3], ['#EF8A5A', 20.3], ['#8FB3DA', 22.3], ['#F6EFE4', 24.3]].map(([c, x]) => { const g = new THREE.Group(); lineG.add(g); g.position.copy(P(x + 0.8, 38.87, 5.25));
    const me = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.3, 0.06), std(c, { roughness: 0.9, side: THREE.DoubleSide })); me.position.y = -1.2; me.castShadow = true; g.add(me); return g; });
  const clothes = { set(p, t = 0) { lineG.visible = p > 0.01; lineG.scale.set(1, Math.max(0.001, backOut(p)), 1); cloths.forEach((g, i) => { g.rotation.x = 0.22 * Math.sin(t * 2.2 + i * 1.3); }); } };
  resets.push(() => clothes.set(0));
  const SITM = std('#D9C3A3', { roughness: 0.85, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const sitMe = box(root, 0, 1, 0, 1, 0, 1, SITM);
  const SITW = [3.4, 37.7, 13.6, 39.4], SITE = [16.2, 6.4, 26.4, 9.6];
  const sitout = { set(p, u = 0, glowA = 0, color = ORANGE) { sitMe.visible = p > 0.01; const e = ease(u), r = SITW.map((v, i) => v + (SITE[i] - v) * e), lift = 1.6 * Math.sin(Math.PI * e);
    setBox(sitMe, r[0], r[2], r[1], r[3], lift, lift + 0.5 * Math.max(0.02, backOut(p))); SITM.emissive.set(color); SITM.emissiveIntensity = 0.5 * clamp(glowA); } };
  resets.push(() => sitout.set(0));
  const pinG = new THREE.Group(); add(pinG); const PINM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5, roughness: 0.4 });
  { const c = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.8, 20), PINM); c.rotation.x = Math.PI; c.position.y = 0.9; c.castShadow = true; const s = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), PINM); s.position.y = 2.2; s.castShadow = true;
    const d = new THREE.Mesh(new THREE.RingGeometry(0.7, 1.1, 32), new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false }))); d.rotation.x = -Math.PI / 2; d.position.y = 0.06; d.renderOrder = 6; pinG.add(c, s, d); }
  const pin = { set(p, x = 15, y = 38.6) { pinG.visible = p > 0.01; pinG.position.copy(P(x, y, 0)); pinG.scale.setScalar(Math.max(0.001, 1.3 * backOut(p))); } };
  resets.push(() => pin.set(0));

  // ---- flat arrows (pool): set(i, p, from [x, y, z], to [x, y, z], color, width)
  const arrows = []; for (let i = 0; i < 8; i++) { const m = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    const g = new THREE.Group(); add(g); const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); const hd = new THREE.Mesh(new THREE.CircleGeometry(1, 3), m); g.add(sh, hd); sh.renderOrder = hd.renderOrder = 9;
    const x = new THREE.Group(); g.add(x); const sh2 = new THREE.Mesh(sh.geometry, m), hd2 = new THREE.Mesh(hd.geometry, m); x.add(sh2, hd2); x.rotation.z = Math.PI / 2; sh2.renderOrder = hd2.renderOrder = 9; arrows.push({ g, m, sh, hd, sh2, hd2 }); }
  const arrow = { set(i, p, from, to, color = ORANGE, wid = 0.9) { const A = arrows[i]; A.g.visible = p > 0.01; if (!A.g.visible) return; A.m.color.set(color); A.m.opacity = 0.95 * clamp(p * 3);
    const a = P(...from), b = P(...to), d = b.clone().sub(a), L = Math.max(0.05, d.length() * ease(p)), hl = Math.min(L * 0.45, wid * 1.5);
    A.g.position.copy(a); root.updateWorldMatrix(true, false); A.g.lookAt(root.localToWorld(b.clone()));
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

  // ---- roof slab with a courtyard opening (cap slides away; a soft light beam drops into the middle)
  const RZ = BH + 0.14, RT = 0.5, HOLE = [19.6, 19.8, 26.4, 25.2];
  const roofShape = new THREE.Shape(); roofShape.moveTo(2.7, HY0 - 0.3); roofShape.lineTo(27.3, HY0 - 0.3); roofShape.lineTo(27.3, WY + 0.3); roofShape.lineTo(2.7, WY + 0.3); roofShape.lineTo(2.7, HY0 - 0.3);
  const hp = new THREE.Path(); hp.moveTo(HOLE[0], HOLE[1]); hp.lineTo(HOLE[0], HOLE[3]); hp.lineTo(HOLE[2], HOLE[3]); hp.lineTo(HOLE[2], HOLE[1]); hp.lineTo(HOLE[0], HOLE[1]); roofShape.holes.push(hp);
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: RT, bevelEnabled: false }); roofGeo.rotateX(-Math.PI / 2);
  const ROOFM = std('#EDE2D2', { roughness: 0.75, emissive: new THREE.Color('#FF7A2A'), emissiveIntensity: 0 }); const roofMe = add(new THREE.Mesh(roofGeo, ROOFM)); roofMe.castShadow = roofMe.receiveShadow = true;
  const cap = box(root, HOLE[0] - 0.3, HOLE[2] + 0.3, HOLE[1] - 0.3, HOLE[3] + 0.3, 0, 0.3, std('#E0D4C2', { roughness: 0.8 }));
  const lbM = new THREE.MeshBasicMaterial({ color: '#FFF0C8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const lightBeam = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), lbM)); lightBeam.renderOrder = 10;
  const roof = { set(p, z0 = RZ) { roofMe.visible = p > 0.01; const e = ease(p); roofMe.position.set(0, z0 + 8 * (1 - e), 0); roof._z = z0 + 8 * (1 - e); },
    glow(a, color = '#FF7A2A') { ROOFM.emissive.set(color); ROOFM.emissiveIntensity = 0.7 * clamp(a); },
    shaft(open, beamA = 0) { const z = roof._z ?? RZ; cap.visible = roofMe.visible && open < 0.99; setBox(cap, HOLE[0] - 0.3, HOLE[2] + 0.3, HOLE[1] - 0.3, HOLE[3] + 0.3, z + RT + 0.02, z + RT + 0.32);
      cap.position.add(P(7 * ease(open), 0, 0)); lightBeam.visible = beamA > 0.01; lbM.opacity = 0.42 * clamp(beamA);
      const top = z + RT + 9, bot = 0.2 + (BH + 0.3) * (1 - ease(beamA)); setBox(lightBeam, HOLE[0] + 0.2, HOLE[2] - 0.2, HOLE[1] + 0.2, HOLE[3] - 0.2, bot, top); } };
  resets.push(() => { roof.set(0); roof.glow(0); roof.shaft(0, 0); });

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
  const num = (x, n, cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, String(n), cx, cy + 3, r * 1.25, '#FFFFFF', 'Inter', 800, 'center'); };
  const FRONT = [15, -8.2, -0.2], BACK = [15, 44.5, -0.35];
  const boards = {
    title: board(13, 4.6, (x, w, h) => { paper(x, w, h); txt(x, 'EAST FACING', w / 2, h * 0.27, 64, ORANGE, 'Inter', 800, 'center', 12); txt(x, 'House plan basics', w / 2, h * 0.64, 150, INKB, 'Cormorant', 700, 'center'); }, { pos: FRONT, leg: 0.6 }),
    back: board(10.5, 3.6, (x, w, h) => { rr(x, 0, 0, w, h, 26, ORANGE); txt(x, 'ON AN EAST-FACING PLOT', 60, 88, 40, '#FFE3D2', 'Inter', 800, 'left', 6); txt(x, 'plan the back first', 60, 225, 116, '#FFFFFF'); }, { pos: BACK, leg: 3.0 }),
    vaastu: board(10.5, 3.6, (x, w, h) => { paper(x, w, h, '#8FB3DA'); txt(x, 'MANY FAMILIES ALSO CONSIDER', 60, 88, 38, '#2F5F92', 'Inter', 800, 'left', 6); txt(x, 'Vaastu', 60, 215, 120, INKB); txt(x, 'ask a consultant', 410, 225, 62, '#4A5F7A'); }, { pos: FRONT, leg: 0.6 }),
    link: board(10.5, 3.6, (x, w, h) => { rr(x, 0, 0, w, h, 26, '#14233A'); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 16); txt(x, 'WATCH NEXT', 60, 92, 44, '#8FB3DA', 'Inter', 800, 'left', 8);
      txt(x, 'Main entrance Vaastu', 60, 210, 96, '#FFFFFF'); txt(x, 'our main entrance video  ▶', 62, 320, 48, ORANGE, 'Inter', 800); }, { pos: FRONT, leg: 0.6 }),
    three: board(11, 5.2, (x, w, h) => { paper(x, w, h, TEAL); txt(x, 'BEDROOMS ON THE WEST', 60, 85, 42, TEAL, 'Inter', 800, 'left', 7);
      [['turn the windows', 1], ['build a buffer', 2], ['shade the wall', 3]].forEach(([s, n], i) => { num(x, n, 110, 200 + i * 112, 38, TEAL); txt(x, s, 175, 200 + i * 112, 80, INKB); }); }, { pos: BACK, leg: 3.0 }),
    myth: board(11, 4.0, (x, w, h) => { rr(x, 0, 0, w, h, 26, CREAMC); x.fillStyle = RED; x.fillRect(0, 0, w, 16); txt(x, 'MYTH', 60, 90, 46, RED, 'Inter', 800, 'left', 10); txt(x, 'East facing =', 60, 205, 100, INKB); txt(x, 'cool house?', 60, 320, 100, INKB);
      x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.moveTo(50, 262); x.lineTo(w - 60, 262); x.stroke(); }, { pos: FRONT, leg: 0.6 }),
    fact: board(11, 4.0, (x, w, h) => { paper(x, w, h, TEAL); txt(x, 'FACT', 60, 90, 46, TEAL, 'Inter', 800, 'left', 10); txt(x, 'The plan', 60, 205, 110, INKB); txt(x, 'keeps it cool.', 60, 320, 110, INKB); }, { pos: FRONT, leg: 0.6 }),
    check: board(12.5, 6.6, (x, w, h) => { paper(x, w, h); txt(x, 'A GOOD EAST-FACING PLAN', 60, 85, 42, ORANGE, 'Inter', 800, 'left', 7);
      ticks(x, ['verandah for the morning', 'daytime rooms forward', 'bedroom windows off the west', 'buffer and fins on the west', 'sit-out to the east'], 178, 100, 62); }, { pos: FRONT, leg: 0.6 }) };

  const cams = {
    wide: { s: 12.5, yaw: -0.5, pitch: 0.95, tx: 1000, ty: 610, fx: 15, fy: 16, fz: 2 },
    hero: { s: 11, yaw: -0.62, pitch: 0.92, tx: 1020, ty: 640, fx: 15, fy: 18, fz: 3 },
    sky: { s: 8.8, yaw: -0.18, pitch: 1.1, tx: 1060, ty: 640, fx: 15, fy: 20, fz: 10 },
    dial: { s: 21, yaw: -0.9, pitch: 1.05, tx: 1180, ty: 600, fx: 36, fy: 20, fz: 6 },
    front: { s: 20, yaw: -0.35, pitch: 0.95, tx: 1150, ty: 600, fx: 15, fy: 8, fz: 2 },
    porch: { s: 30, yaw: -0.3, pitch: 1.08, tx: 1180, ty: 600, fx: 9.5, fy: 9, fz: 2.5 },
    gate: { s: 22, yaw: -0.2, pitch: 0.85, tx: 1150, ty: 600, fx: 16, fy: 5, fz: 1.5 },
    kitchen: { s: 26, yaw: -0.55, pitch: 1.0, tx: 1150, ty: 600, fx: 20, fy: 12, fz: 3 },
    mid: { s: 18, yaw: -0.5, pitch: 0.78, tx: 1120, ty: 620, fx: 16, fy: 24, fz: 3 },
    back: { s: 17, yaw: Math.PI - 0.45, pitch: 1.0, tx: 1120, ty: 620, fx: 15, fy: 33, fz: 3 },
    north: { s: 18, yaw: -1.3, pitch: 1.0, tx: 1130, ty: 620, fx: 20, fy: 30, fz: 3 },
    south: { s: 18, yaw: 1.3, pitch: 1.0, tx: 1130, ty: 620, fx: 9, fy: 30, fz: 3 },
    compass: { s: 20, yaw: -0.45, pitch: 0.95, tx: 1100, ty: 600, fx: 0, fy: 0, fz: 1 } };
  const boardCam = (b, o = {}) => { const v = b.pos; return Object.assign({ s: 44, yaw: -0.2, pitch: 1.12, tx: 1080, ty: 540, fx: v[0], fy: v[1], fz: b.cz }, o); };

  const N = { root, W, BH, ROOMS, HY0, WY, WF, plot, gate, compass, sun, rays, glare, dial, tints, rooms, blocks, windows, wins, chajja, westHeat, door, verandah, rain, car: carApi, shaft,
    fins, pergola, tree, clothes, sitout, pin, arrow, path, roof, boards, cams, boardCam, ORANGE, TEAL, RED, COOL, GOLD, HOT,
    reset() { resets.forEach((f) => f()); },
    // call after chapter updates: windows / sunshade follow their blocks
    after() { windows.place(); chajja._apply(); },
    face(camera) { const cp = camera.position, v = new THREE.Vector3(); faces.forEach((b) => { if (!b.g.visible) return; b.g.getWorldPosition(v); b.g.rotation.y = Math.atan2(cp.x - v.x, cp.z - v.z); }); } };
  N.reset(); return N;
}
