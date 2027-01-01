// Y40 kit: the standard 30x40 G+1 house FRONT (near-square face) on the BNB tile, own geometry (no shared kit edited).
// House x 3..27, front face y 6 (FY), plinth 0..1.5, ground floor to 11.5, first-floor slab band 11.5..12.3, first floor to 21.5, roof slab, parapet top 25.1.
// Stair tower x 21..27 on the right: can project (front y 6 → 5.2) and rise above the parapet (the "one strong vertical").
// First-floor balcony on the body (x 3..21): slides from the centre of the whole face (mirrored) to the left side; can PROJECT (slab pushes out),
// be RECESSED (back wall moves in, shaded on three sides) or a mix; railing with glow; chairs + drying rack props.
// Extra pieces: a red "box" outline, three translucent proportion bands (base / body / top), busy clashing patches + a stuck-on arch (red),
// three accent swatch slabs that fly in and snap on (stone on the base, texture on the tower, a wood-look panel in the recess), colour chips that
// paint the bands (body / base / tower), a clash chip, a test patch, a street row of identical G+1 boxes (also the neighbours), a sun arc,
// a balcony shadow, a cantilever glow, a setback line, a crack on the balcony slab, structural glows, an eye-level band, and 3D boards
// (fixing detail, elevation + structure, checklist) + three budget stacks. Coordinates: P(x, y, z) = (x, z, −y) in a root at W(0,0,0).
// Every set(...) is a pure function of its inputs. No sizes, prices, brands or durability figures anywhere.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;
const stag = (p, i, n, spread = 0.5) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const S0 = 0.001;
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const glowM = (color, opacity = 0.8) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false });
const decal = (m, f = -2) => Object.assign(m, { polygonOffset: true, polygonOffsetFactor: f, polygonOffsetUnits: f });
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }
function fitBox(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(S0, Math.abs(x1 - x0)), Math.max(S0, Math.abs(z1 - z0)), Math.max(S0, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
const unitBox = (m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m); me.castShadow = me.receiveShadow = true; return me; };
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.canvas = c; return t; }
function outline(parent, x0, x1, z0, z1, y, color, th = 0.32) { const m = glowM(color, 0.9); const g = new THREE.Group(); g.renderOrder = 4; parent.add(g); g.visible = false;
  const bars = [unitBox(m), unitBox(m), unitBox(m), unitBox(m)]; bars.forEach((b) => { b.castShadow = false; b.receiveShadow = false; g.add(b); });
  return { g, set(a, grow = 1) { g.visible = a > 0.01; if (!g.visible) return; m.opacity = 0.9 * a; const zt = lerp(z0, z1, easeOut(grow));
    fitBox(bars[0], x0 - th, x0, y - 0.2, y, z0, zt); fitBox(bars[1], x1, x1 + th, y - 0.2, y, z0, zt); fitBox(bars[2], x0 - th, x1 + th, y - 0.2, y, z0 - th, z0);
    fitBox(bars[3], x0 - th, x1 + th, y - 0.2, y, zt, zt + th); bars[3].visible = grow > 0.98; } }; }
function mkBoard(parent, o) {
  const cw = 1024, chh = Math.round(1024 * o.h / o.w); const g = new THREE.Group(); g.position.copy(P(o.x, o.y, 0)); g.rotation.y = o.rot ?? 0.4; parent.add(g); g.visible = false;
  const lift = new THREE.Group(); g.add(lift); const spin = new THREE.Group(); spin.position.y = (o.z0 ?? 1.2) + o.h / 2; lift.add(spin);
  const frameM = std('#1B2B44', { roughness: 0.5 }), legM = std('#2A3B55', { roughness: 0.5, metalness: 0.3 });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(o.w + 0.5, o.h + 0.5, 0.35, 3, 0.15), frameM); slab.castShadow = slab.receiveShadow = true; spin.add(slab);
  [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, (o.z0 ?? 1.2) + 0.4, 8), legM); l.position.set(s * o.w * 0.32, ((o.z0 ?? 1.2) + 0.4) / 2 - 0.2, -0.05); l.castShadow = true; lift.add(l); });
  const tex = canvasTex(cw, chh, () => {}); const m = decal(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h), m); face.position.z = 0.23; spin.add(face); let last = null;
  return { g, pos: P(o.x, o.y, (o.z0 ?? 1.2) + o.h / 2), top: P(o.x, o.y, (o.z0 ?? 1.2) + o.h + 0.4),
    set(p, state = 0) { g.visible = p > 0.005; if (!g.visible) return; lift.scale.set(1, Math.max(S0, easeOut(p)), 1);
      const key = String(state); if (key !== last) { last = key; const c = tex.userData.canvas, x = c.getContext('2d'); x.clearRect(0, 0, cw, chh); x.fillStyle = '#F6EEDF'; x.fillRect(0, 0, cw, chh); o.draw(x, cw, chh, state); tex.needsUpdate = true; } } };
}

// default front state (the COMPOSED front). Chapters override fields.
export const CALM = {
  grow: 1, row: 0, rowNb: 0, nbTint: 0,
  rise: 1, proj: 1, side: 1, balP: 0.35, balR: 0.75, rail: 1, railGlow: 0, lip: 1,
  shades: 1, boxRed: 0, bands: 0, bandHi: -1, busy: 0, arch: 0,
  stone: 1, texture: 1, wood: 1, swFly: 0,
  paintBody: 1, paintBase: 1, paintTower: 1, clash: 0, patch: 0, patchU: 0.5,
  towerGlow: 0, structGlow: 0, busyRed: 0, crack: 0, eye: 0, shadow: 0, cant: 0, setback: 0, chairs: 0, rack: 0,
};
// the plain identical box (opening): flush tower, centred projecting balcony, no accents, plain cream paint
export const BOX = Object.assign({}, CALM, { shades: 0, rise: 0, proj: 0, side: 0, balP: 0.55, balR: 0, stone: 0, texture: 0, wood: 0, paintBody: 0, paintBase: 0, paintTower: 0, lip: 0 });

export function buildElev40(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const FY = 6, ZG = 1.5, ZF = 11.5, ZS = 12.3, ZR = 21.5, ZP = 25.1, X0 = 3, XT = 21, X1 = 27, YB = 34;
  const add = (m, parent = root) => (parent.add(m), m);
  const resets = [];

  // ---- plot: sand yard, road strip, kerb + low compound wall with a gate opening
  const plot = new THREE.Group(); root.add(plot);
  { const pave = std('#E7D3B8', { roughness: 0.95 }), kerb = std('#F1E6D6', { roughness: 0.9 }), road = std('#CDBBA3', { roughness: 1 });
    add(boxAt(0, 30, 0, 40, -1.2, 0, pave), plot); add(boxAt(0.3, 29.7, -2.9, -0.05, -1.2, -0.05, road), plot);
    [[0, 30, 39.7, 40], [0, 0.3, 0, 40], [29.7, 30, 0, 40]].forEach(([a, b, c, d]) => add(boxAt(a, b, c, d, 0, 0.3, kerb), plot)); }
  const cwM = std('#E9DAC2', { roughness: 0.9 }), capM = std('#E2CFB2', { roughness: 0.85 });
  [[0.3, 13.6], [17.6, 29.7]].forEach(([a, b]) => { add(boxAt(a, b, 0.3, 0.9, 0, 3.2, cwM), plot); add(boxAt(a - 0.08, b + 0.08, 0.22, 0.98, 3.2, 3.45, capM), plot); });
  [[12.9, 13.8], [17.4, 18.3]].forEach(([a, b]) => { add(boxAt(a, b, 0.2, 1.0, 0, 4.2, cwM), plot); add(boxAt(a - 0.1, b + 0.1, 0.12, 1.08, 4.2, 4.5, capM), plot); });
  const gateM = std('#8E7E6E', { roughness: 0.6, metalness: 0.15 });
  for (let x = 14.05; x < 17.3; x += 0.42) add(boxAt(x - 0.12, x + 0.12, 0.48, 0.72, 0.3, 3.7, gateM), plot);
  add(boxAt(13.8, 17.4, 0.44, 0.76, 3.7, 3.92, gateM), plot);

  // ---- materials (separate per band so colour can follow the bands and structure can glow)
  const C_WALL = new THREE.Color('#F1E4CF');
  const PAL = { body: new THREE.Color('#ECD3AC'), base: new THREE.Color('#B9987A'), tower: new THREE.Color('#C9693F'), clash: new THREE.Color('#86C23A') };
  const ORANGE = new THREE.Color('#EF4B06'), REDC = new THREE.Color('#D93A2B');
  const bodyM = std('#F1E4CF', { roughness: 0.88 }), baseM = std('#F1E4CF', { roughness: 0.9 }), plinthM = std('#D7C2A5', { roughness: 0.95 });
  const towerM = std('#F1E4CF', { roughness: 0.85, emissive: ORANGE.clone(), emissiveIntensity: 0 });
  const slabM = std('#E8D8BF', { roughness: 0.85 }), parM = std('#F1E4CF', { roughness: 0.88, emissive: ORANGE.clone(), emissiveIntensity: 0 });
  const shadeM = std('#E2CFB2', { roughness: 0.8, emissive: ORANGE.clone(), emissiveIntensity: 0 });
  const balM = std('#E8D8BF', { roughness: 0.8, emissive: ORANGE.clone(), emissiveIntensity: 0 });
  const house = new THREE.Group(); root.add(house);
  const hb = (a, b, c, d, e, f, m) => add(boxAt(a, b, c, d, e, f, m), house);
  hb(X0 - 0.25, X1 + 0.25, FY - 0.25, YB + 0.25, 0, ZG, plinthM);                 // plinth (base band)
  hb(X0, XT, FY, YB, ZG, ZF, baseM);                                              // ground-floor wall (base band)
  hb(X0 - 0.12, XT, FY - 0.15, YB, ZF, ZS, slabM);                                // first-floor slab band
  hb(X0, XT, FY - 0.25, YB, ZR, ZR + 0.6, slabM);                                 // roof slab
  hb(X0, X0 + 0.5, FY + 0.5, YB, ZR + 0.6, ZP, parM); hb(X0, X1, YB - 0.5, YB, ZR + 0.6, ZP, parM); hb(X1 - 0.5, X1, 16, YB - 0.5, ZR + 0.6, ZP, parM);   // side + rear parapets
  const TYB = 16; hb(XT, X1, TYB, YB, ZG, ZR, bodyM); hb(XT, X1, TYB, YB, ZR, ZR + 0.6, slabM);   // the house behind the stair tower
  const parFront = boxAt(X0, XT, FY, FY + 0.5, ZR + 0.6, ZP, parM); house.add(parFront);
  const coping = boxAt(X0 - 0.15, XT, FY - 0.12, FY + 0.6, ZP, ZP + 0.3, slabM); house.add(coping);
  // first floor around the balcony opening (dynamic), lintel above it, recess back wall group
  const segL = unitBox(bodyM), segR = unitBox(bodyM), lintel = unitBox(bodyM); house.add(segL, segR, lintel);
  const ZO = ZR - 1.7;   // top of the balcony opening
  const recG = new THREE.Group(); house.add(recG);
  const backW = unitBox(bodyM); recG.add(backW);
  const glassM = std('#5E7A8E', { roughness: 0.18, metalness: 0.35 }), frM = std('#33414F', { roughness: 0.5 }), sillM = std('#D8C7AE', { roughness: 0.8 });
  const bDoorF = unitBox(frM), bDoorG = unitBox(glassM), bWinF = unitBox(frM), bWinG = unitBox(glassM); recG.add(bDoorF, bDoorG, bWinF, bWinG);
  const woodTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#A86A3E'; x.fillRect(0, 0, w, h); const r = rng(4);
    for (let i = 0; i < w; i += 32) { x.fillStyle = `rgba(${70 + r() * 30},${38 + r() * 18},${18 + r() * 10},0.55)`; x.fillRect(i, 0, 3, h);
      for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(80,44,20,0.25)'; x.lineWidth = 1.5; x.beginPath(); const y0 = r() * h; x.moveTo(i + 4, y0); x.bezierCurveTo(i + 12, y0 + 30, i + 22, y0 + 60, i + 29, y0 + 120); x.stroke(); } } });
  woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;
  const woodM = decal(std('#FFFFFF', { map: woodTex, roughness: 0.6 })); const woodP = unitBox(woodM); woodP.castShadow = false; recG.add(woodP);
  // balcony slab (projection), lip, railing, shadow, cantilever glow, crack
  const balSlab = unitBox(balM); house.add(balSlab);
  const railM = std('#3C4A5A', { roughness: 0.45, metalness: 0.4, emissive: new THREE.Color('#1FA39A'), emissiveIntensity: 0 });
  const railTop = unitBox(railM), railMid = unitBox(railM), railLow = unitBox(railM), railSL = unitBox(railM), railSR = unitBox(railM); house.add(railTop, railMid, railLow, railSL, railSR);
  const posts = [0, 1, 2, 3, 4].map(() => { const m = unitBox(railM); house.add(m); return m; });
  const shadowM = decal(new THREE.MeshBasicMaterial({ color: '#2A1A12', transparent: true, opacity: 0, depthWrite: false }), -3);
  const shadowP = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowM); shadowP.renderOrder = 2; house.add(shadowP);
  const cantM = glowM('#EF4B06', 0.85); const cantBar = unitBox(cantM); cantBar.castShadow = cantBar.receiveShadow = false; cantBar.renderOrder = 4; house.add(cantBar);
  const cantFix = unitBox(glowM('#2BB3A8', 0.9)); cantFix.castShadow = cantFix.receiveShadow = false; cantFix.renderOrder = 4; house.add(cantFix);
  const crackTex = canvasTex(1024, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#D93A2B'; x.lineWidth = 7; x.lineCap = 'round'; const r = rng(12);
    [[0.18, 0.5], [0.46, 0.4], [0.74, 0.6]].forEach(([u, v]) => { x.beginPath(); let px = u * w, py = 0; x.moveTo(px, py); while (py < h) { px += (r() - 0.5) * 40; py += 14 + r() * 10; x.lineTo(px, py); } x.stroke(); }); });
  const crackM = decal(new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), -4);
  const crackP = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), crackM); crackP.renderOrder = 3; house.add(crackP);
  // chairs + drying rack (props in the balcony)
  const propM = std('#8E6A4E', { roughness: 0.7 }), rackM = std('#9AA6B2', { roughness: 0.4, metalness: 0.5 }), clothM = [std('#E9B44C'), std('#5F9EA0'), std('#E07A5F')];
  const chairs = [0, 1].map(() => { const g = new THREE.Group(); const seat = new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.2, 1.5, 2, 0.05), propM); seat.position.y = 1.4; g.add(seat);
    const back = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.5, 0.18, 2, 0.05), propM); back.position.set(0, 2.2, 0.66); g.add(back);
    [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 6), propM); l.position.set(a, 0.7, b); g.add(l); });
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); house.add(g); g.visible = false; return g; });
  const rack = new THREE.Group(); house.add(rack); rack.visible = false;
  { [-1.3, 1.3].forEach((a) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.0, 6), rackM); l.position.set(a, 1.5, 0); rack.add(l); });
    [2.2, 2.7].forEach((y, i) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.7, 6), rackM); r.rotation.z = Math.PI / 2; r.position.set(0, y + 0.3, i ? 0.25 : -0.25); rack.add(r); });
    [[-0.8, 0], [0.05, 1], [0.85, 2]].forEach(([x, k]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.05), clothM[k]); c.position.set(x, 2.3, -0.25); rack.add(c); });
    rack.traverse((m) => { if (m.isMesh) m.castShadow = true; }); }

  // ---- stair tower (dynamic: projection + rise)
  const tower = unitBox(towerM), towerCap = unitBox(slabM); house.add(tower, towerCap);
  const tWinF = unitBox(frM), tWinG = unitBox(glassM), tDoor = unitBox(std('#7A4E33', { roughness: 0.6 })), tCanopy = unitBox(shadeM), tShade = unitBox(shadeM); house.add(tWinF, tWinG, tDoor, tCanopy, tShade);
  const grooveTex = canvasTex(512, 1024, (x, w, h) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(60,40,28,0.45)'; for (let i = 1; i < 8; i++) x.fillRect(i * w / 8 - 4, 0, 8, h);
    const r = rng(6); for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(80,55,40,${0.05 + r() * 0.12})`; x.fillRect(r() * w, r() * h, 3, 3); } });
  const texM = decal(std('#FFFFFF', { map: grooveTex, roughness: 0.75 })); const texP = unitBox(texM); texP.castShadow = false; house.add(texP);

  // ---- ground floor windows + first floor windows (body), sunshades
  const gWinF = boxAt(5.0, 11.0, FY - 0.12, FY - 0.02, 4.6, 9.6, frM), gWinG = boxAt(5.25, 10.75, FY - 0.19, FY - 0.11, 4.85, 9.35, glassM), gMull = boxAt(7.92, 8.08, FY - 0.24, FY - 0.12, 4.85, 9.35, frM);
  const gSill = boxAt(4.7, 11.3, FY - 0.5, FY - 0.02, 4.2, 4.6, sillM); [gWinF, gWinG, gMull, gSill].forEach((m) => house.add(m));
  const gShade = boxAt(4.6, 11.4, FY - 1.9, FY - 0.02, 10.1, 10.5, shadeM); house.add(gShade);
  const g2F = boxAt(14.4, 18.4, FY - 0.12, FY - 0.02, 4.6, 9.6, frM), g2G = boxAt(14.65, 18.15, FY - 0.19, FY - 0.11, 4.85, 9.35, glassM); house.add(g2F, g2G);
  const g2Shade = boxAt(14.0, 18.8, FY - 1.9, FY - 0.02, 10.1, 10.5, shadeM); house.add(g2Shade);
  const mkWin = () => { const g = new THREE.Group(); house.add(g); const f = unitBox(frM), gl = unitBox(glassM), s = unitBox(sillM), sh = unitBox(shadeM); g.add(f, gl, s, sh); return { g, f, gl, s, sh }; };
  const wL = mkWin(), wM = mkWin();
  function placeWin(w, x0, x1, z0, z1, k, shades) { w.g.visible = k > 0.01; if (!w.g.visible) return; const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2 * easeOut(k); const a = cx - hw, b = cx + hw;
    fitBox(w.f, a, b, FY - 0.12, FY - 0.02, z0, z1); fitBox(w.gl, a + 0.25, b - 0.25, FY - 0.19, FY - 0.11, z0 + 0.25, z1 - 0.25); fitBox(w.s, a - 0.3, b + 0.3, FY - 0.5, FY - 0.02, z0 - 0.4, z0);
    w.sh.visible = shades > 0.01; fitBox(w.sh, a - 0.4, b + 0.4, FY - 1.9 * easeOut(shades), FY - 0.02, z1 + 0.5, z1 + 0.9); }

  // ---- red "box" outline, proportion bands, eye-level band
  const boxLine = outline(house, X0 - 0.3, X1 + 0.3, 0, ZP + 0.3, FY - 3.4, '#D93A2B', 0.4);
  const BANDZ = [[0, ZS], [ZS, ZR], [ZR, ZP + 0.3]], BANDC = ['#FFE3CC', '#FFE3CC', '#FFE3CC'];
  const bands = BANDZ.map(([z0, z1], i) => { const m = glowM(BANDC[i], 0.3); const b = unitBox(m); b.castShadow = b.receiveShadow = false; b.renderOrder = 4; house.add(b); b.visible = false;
    const e = unitBox(glowM('#EF4B06', 0.9)); e.castShadow = e.receiveShadow = false; e.renderOrder = 5; house.add(e); e.visible = false; return { m, b, e, z0, z1 }; });
  const eyeM = glowM('#2BB3A8', 0.22); const eyeB = unitBox(eyeM); eyeB.castShadow = eyeB.receiveShadow = false; eyeB.renderOrder = 4; house.add(eyeB);
  const eyeEdge = unitBox(glowM('#2BB3A8', 0.9)); eyeEdge.castShadow = eyeEdge.receiveShadow = false; eyeEdge.renderOrder = 5; house.add(eyeEdge);
  const towerLine = outline(house, XT, X1, 0.2, ZP + 4.9, FY - 1.4, '#EF4B06', 0.36);

  // ---- busy clashing patches (decals, proud of each face) + a stuck-on arch
  const redE = REDC.clone();
  const PCOL = ['#6FA3B8', '#D9A441', '#7C9A5B', '#A85A8A', '#C46B4A', '#4F6D8A', '#B79A7C'];
  const tileTex = canvasTex(256, 256, (x, w, h) => { const r = rng(9); for (let j = 0; j < h; j += 32) for (let i = 0; i < w; i += 32) { x.fillStyle = ['#B5684A', '#5F7E92', '#E9E0D0', '#3F5A6A', '#D9A441', '#8C6A48'][Math.floor(r() * 6)]; x.fillRect(i, j, 32, 32); x.strokeStyle = '#F4EEE4'; x.lineWidth = 3; x.strokeRect(i, j, 32, 32); } });
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
  const patchMs = PCOL.map((c, i) => decal(std(i === 6 ? '#FFFFFF' : c, { roughness: 0.8, map: i === 6 ? tileTex : null, emissive: redE.clone(), emissiveIntensity: 0 })));
  const patches = PCOL.map((c, i) => { const m = unitBox(patchMs[i]); m.castShadow = false; house.add(m); m.visible = false; return m; });
  const archM = std('#D9A441', { roughness: 0.7, emissive: redE.clone(), emissiveIntensity: 0 });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.35, 10, 28, Math.PI), archM); arch.castShadow = true; house.add(arch); arch.visible = false;

  // ---- accent swatch slabs: fly from a floating swatch pose to their target on the face
  const stoneTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#7E6E62'; x.fillRect(0, 0, w, h); const r = rng(3); let y = 0;
    while (y < h) { const rh = 48 + r() * 36; let xx = -r() * 60; while (xx < w) { const rw = 70 + r() * 90; const c = 96 + r() * 50; x.fillStyle = `rgb(${c + 18},${c + 4},${c - 10})`; x.fillRect(xx + 4, y + 4, rw - 8, rh - 8); xx += rw; } y += rh; } });
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
  const stoneM = decal(std('#FFFFFF', { map: stoneTex, roughness: 0.9 }));
  const SW = {
    stone: { m: stoneM, tex: stoneTex, unit: 5, mesh: unitBox(stoneM), rest: [-0.6, 1.5, 19.5] },
    texture: { m: texM, tex: grooveTex, unit: 6, mesh: texP, rest: [-0.6, 1.5, 14] },
    wood: { m: woodM, tex: woodTex, unit: 4, mesh: woodP, rest: [-0.6, 1.5, 8.5] },
  };
  house.add(SW.stone.mesh); SW.stone.mesh.castShadow = false;
  function flyBox(sw, k, x0, x1, y0, y1, z0, z1) { const me = sw.mesh; me.visible = k > 0.005; if (!me.visible) return;
    const [rx, ry, rz] = sw.rest, q = ease(k), hs = 2.1;
    const a = [lerp(rx - hs, x0, q), lerp(rx + hs, x1, q), lerp(ry - 0.2, y0, q), lerp(ry + 0.2, y1, q), lerp(rz - hs, z0, q), lerp(rz + hs, z1, q)];
    fitBox(me, ...a); const sx = Math.abs(a[1] - a[0]), sz = Math.abs(a[5] - a[4]); sw.tex.repeat.set(Math.max(0.3, sx / sw.unit), Math.max(0.3, sz / sw.unit));
    const pop = Math.min(1, k * 6.7); me.scale.set(me.scale.x * pop, me.scale.y * pop, me.scale.z); }

  // ---- colour chips (3D paint cards that fly onto a band) + a test patch
  const chipDefs = [['body', PAL.body, [30.6, 2.5, 18]], ['base', PAL.base, [30.6, 2.5, 13.5]], ['tower', PAL.tower, [30.6, 2.5, 9]], ['clash', PAL.clash, [30.6, 2.5, 18]], ['calm', new THREE.Color('#E6CDA2'), [30.6, 2.5, 18]]];
  const chips = {}; chipDefs.forEach(([k, col, rest]) => { const g = new THREE.Group(); root.add(g); g.visible = false;
    const card = new THREE.Mesh(new RoundedBoxGeometry(2.6, 3.4, 0.25, 2, 0.12), std('#F6EEDF', { roughness: 0.6 })); card.castShadow = true; g.add(card);
    const sw = new THREE.Mesh(new RoundedBoxGeometry(2.1, 2.3, 0.12, 2, 0.08), std(col.getStyle(), { roughness: 0.55 })); sw.position.set(0, 0.35, 0.12); g.add(sw);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.12, 8, 32), glowM(k === 'clash' ? '#D93A2B' : k === 'calm' ? '#2BB3A8' : '#EF4B06', 0.9)); ring.position.z = 0.05; ring.visible = false; g.add(ring);
    chips[k] = { g, rest, ring, resetFn: () => (g.visible = false) }; resets.push(chips[k].resetFn); });
  const chipTargets = { body: [12, FY - 0.5, 16.5], base: [12, FY - 0.5, 6.5], tower: [24, FY - 1.2, 18], clash: [12, FY - 0.5, 16.5], calm: [12, FY - 0.5, 16.5] };
  const patchM = decal(std('#ECD3AC', { roughness: 0.8 }), -3); const testPatch = unitBox(patchM); testPatch.castShadow = false; house.add(testPatch); testPatch.visible = false;

  // ---- street row of identical G+1 boxes (each on its own sunk sand tile); the two nearest double as the neighbours
  const rowTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#F1E4CF'; x.fillRect(0, 0, w, h); x.fillStyle = '#5E7A8E'; x.strokeStyle = '#33414F'; x.lineWidth = 8;
    [[60, 80, 120, 110], [330, 80, 120, 110], [60, 300, 120, 110], [330, 300, 120, 110], [195, 90, 120, 160]].forEach(([a, b, c, d]) => { x.fillRect(a, b, c, d); x.strokeRect(a, b, c, d); });
    x.fillStyle = '#D7C2A5'; x.fillRect(0, h - 30, w, 30); x.fillStyle = '#E8D8BF'; x.fillRect(0, 240, w, 20); });
  const ROWX = [-21, -57, 51, 87];
  const nbTints = [new THREE.Color('#9FB0C4'), null, new THREE.Color('#D8B98E'), null];
  const row = ROWX.map((cx, i) => { const g = new THREE.Group(); root.add(g); g.visible = false;
    const tile = new THREE.Mesh(new RoundedBoxGeometry(34, 2.4, 44, 4, 1.0), std('#E7C9A6', { roughness: 0.8 })); tile.position.copy(P(cx, 20, -1.2 - 1.22)); tile.receiveShadow = true; g.add(tile);
    const bm = std('#F1E4CF', { roughness: 0.88 }); const body = boxAt(cx - 12, cx + 12, 6, 34, -1.2, ZP, bm); g.add(body);
    const fm = decal(new THREE.MeshStandardMaterial({ map: rowTex, roughness: 0.85, color: '#FFFFFF' })); const face = new THREE.Mesh(new THREE.PlaneGeometry(24, ZP), fm); face.position.copy(P(cx, 6 - 0.04, ZP / 2)); g.add(face);
    const bal = boxAt(cx - 4, cx + 4, 3.6, 6, ZF, ZS, std('#E8D8BF')); g.add(bal);
    return { g, bm, fm, i }; });

  // ---- sun arc (dashed arc + glowing sun), sun/noon tinted
  const sunG = new THREE.Group(); root.add(sunG); sunG.visible = false; resets.push(() => (sunG.visible = false));
  const ARC_C = P(15, -10, 6), ARC_R = 33, ARC_H = 0.9;
  const arcPts = []; for (let i = 0; i <= 80; i++) { const a = Math.PI * i / 80; arcPts.push(new THREE.Vector3(ARC_C.x + Math.cos(a) * ARC_R, ARC_C.y + Math.sin(a) * ARC_R * ARC_H, ARC_C.z)); }
  const arcLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), new THREE.LineDashedMaterial({ color: '#FFD08A', dashSize: 1.2, gapSize: 0.8, transparent: true, opacity: 0.8 })); arcLine.computeLineDistances(); sunG.add(arcLine);
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), new THREE.MeshBasicMaterial({ color: '#FFC34D', toneMapped: false, transparent: true })); sunG.add(sunBall);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), new THREE.MeshBasicMaterial({ color: '#FF9A3C', toneMapped: false, transparent: true, opacity: 0.25, depthWrite: false })); sunG.add(halo);
  const sun = { set(a, u) { sunG.visible = a > 0.01; if (!sunG.visible) return; arcLine.material.opacity = 0.8 * a; sunBall.material.opacity = a; halo.material.opacity = 0.25 * a;
    const ang = Math.PI * (1 - u); const sp = new THREE.Vector3(ARC_C.x + Math.cos(ang) * ARC_R, ARC_C.y + Math.sin(ang) * ARC_R * ARC_H, ARC_C.z); sunBall.position.copy(sp); halo.position.copy(sp);
    sunBall.material.color.set(u < 0.25 || u > 0.75 ? '#FFB35C' : '#FFE08A'); }, pos: () => sunBall.position.clone() };

  // ---- setback line on the yard (dashed teal strip) + rain splash at the base
  const sbTex = canvasTex(1024, 32, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#FFFFFF'; for (let i = 0; i < w; i += 64) x.fillRect(i, 0, 40, h); });
  const sbM = decal(new THREE.MeshBasicMaterial({ map: sbTex, color: '#2BB3A8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), -4);
  const sbLine = new THREE.Mesh(new THREE.PlaneGeometry(28, 0.45), sbM); sbLine.rotation.x = -Math.PI / 2; sbLine.position.copy(P(15, 2.3, 0.06)); sbLine.renderOrder = 3; root.add(sbLine);
  // the setback as a faint vertical teal curtain rising from that line (so it reads over the compound wall), dashed top edge
  const sbWallTex = canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0.05)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const sbWallM = new THREE.MeshBasicMaterial({ map: sbWallTex, color: '#2BB3A8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const sbWall = new THREE.Mesh(new THREE.PlaneGeometry(28, 18), sbWallM); sbWall.position.copy(P(15, 2.3, 9)); sbWall.renderOrder = 3; root.add(sbWall);
  const sbTop = new THREE.Mesh(new THREE.PlaneGeometry(28, 0.3), sbM); sbTop.position.copy(P(15, 2.3, 18)); sbTop.renderOrder = 3; root.add(sbTop);
  const splM = new THREE.MeshBasicMaterial({ color: '#CFE3EE', transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false }); const NS = 50;
  const splash = new THREE.InstancedMesh(new THREE.SphereGeometry(0.08, 6, 5), splM, NS); splash.frustumCulled = false; house.add(splash); splash.visible = false;
  const sseed = (() => { const r = rng(31); return Array.from({ length: NS }, () => [r(), r(), r()]); })();

  // ---- 3D boards (road strip, left)
  const title = (x, s, w, y, col = '#0E2440', size = 54) => { x.fillStyle = col; x.font = `800 ${size}px Inter`; x.letterSpacing = '8px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, y); x.letterSpacing = '0px'; };
  const BX = 4.6, BY = -1.6;
  const fixBoard = mkBoard(root, { x: BX, y: BY, w: 9.6, h: 7.2, rot: 0.38, draw(x, w, h) { title(x, 'ASK HOW IT\u2019S FIXED', w, 64, '#0E2440', 44);
    // section: wall (hatched), cladding panel, fixings
    x.fillStyle = '#D9CBB7'; x.fillRect(300, 130, 150, 560); x.strokeStyle = '#0E2440'; x.lineWidth = 5; x.strokeRect(300, 130, 150, 560);
    x.save(); x.beginPath(); x.rect(300, 130, 150, 560); x.clip(); x.strokeStyle = 'rgba(14,36,64,0.3)'; x.lineWidth = 3; for (let k = -600; k < 700; k += 34) { x.beginPath(); x.moveTo(300, 130 + k); x.lineTo(450, 280 + k); x.stroke(); } x.restore();
    x.fillStyle = '#8E7E6E'; x.fillRect(470, 150, 46, 250); x.fillRect(470, 420, 46, 250); x.strokeRect(470, 150, 46, 250); x.strokeRect(470, 420, 46, 250);
    x.strokeStyle = '#EF4B06'; x.lineWidth = 9; x.lineCap = 'round'; [[200], [340], [470], [610]].forEach(([y]) => { x.beginPath(); x.moveTo(380, y); x.lineTo(520, y); x.stroke(); x.beginPath(); x.moveTo(505, y - 14); x.lineTo(530, y); x.lineTo(505, y + 14); x.stroke(); });
    x.fillStyle = '#0E2440'; x.font = '700 62px Cormorant'; x.textAlign = 'left'; x.fillText('wall', 560, 180); x.fillStyle = '#5A5048'; x.fillText('heavy cladding', 560, 300);
    x.fillStyle = '#EF4B06'; x.fillText('fixings', 560, 420); x.fillStyle = '#1FA39A'; x.font = '800 32px Inter'; x.letterSpacing = '3px'; x.fillText('UPPER FLOOR:', 560, 560); x.fillText('ASK YOUR ENGINEER', 560, 606); x.letterSpacing = '0px'; } });
  const drawBoard = mkBoard(root, { x: BX, y: BY, w: 10.4, h: 7.2, rot: 0.38, draw(x, w, h, s) { const k = +s; title(x, k >= 1 ? 'DRAWN TOGETHER' : 'ELEVATION + STRUCTURE', w, 64, k >= 1 ? '#1FA39A' : '#0E2440', 44);
    const off = (1 - k) * 210; const sheet = (cx, drawFn, lab) => { x.save(); x.translate(cx, 420); x.fillStyle = '#FFFFFF'; x.strokeStyle = '#0E2440'; x.lineWidth = 5; x.fillRect(-190, -250, 380, 470); x.strokeRect(-190, -250, 380, 470); drawFn(); x.fillStyle = '#0E2440'; x.font = '800 30px Inter'; x.textAlign = 'center'; x.fillText(lab, 0, 192); x.restore(); };
    sheet(330 - off, () => { x.strokeStyle = '#0E2440'; x.lineWidth = 4; x.strokeRect(-140, -190, 280, 300); x.strokeRect(-140, -230, 280, 40); x.strokeRect(60, -270, 80, 380); x.fillStyle = '#5E7A8E'; x.fillRect(-120, -150, 90, 70); x.fillRect(-120, 10, 90, 70); x.fillStyle = '#E8D8BF'; x.fillRect(-150, -40, 150, 22); x.strokeRect(-150, -40, 150, 22); }, 'ELEVATION');
    sheet(694 + off, () => { x.strokeStyle = '#EF4B06'; x.lineWidth = 7; [-140, -20, 100].forEach((a) => { x.beginPath(); x.moveTo(a, 110); x.lineTo(a, -230); x.stroke(); }); [-230, -40, 110].forEach((b) => { x.beginPath(); x.moveTo(-160, b); x.lineTo(140, b); x.stroke(); }); x.beginPath(); x.moveTo(-160, -40); x.lineTo(-200, -40); x.stroke(); }, 'STRUCTURE');
    if (k >= 1) { x.fillStyle = '#1FA39A'; x.beginPath(); x.arc(512, 160, 46, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(490, 160); x.lineTo(506, 178); x.lineTo(536, 142); x.stroke(); } } });
  const ITEMS = ['three bands', 'one strong vertical', 'a balcony with a purpose', 'accents with a job', 'colour by band', 'drawn with the structure'];
  const checkBoard = mkBoard(root, { x: BX, y: BY, w: 11, h: 8.4, rot: 0.38, draw(x, w, h, s) { const n = +s; title(x, '30\u00D740 FRONT CHECKLIST', w, 66, '#0E2440', 42);
    ITEMS.forEach((it, i) => { const y = 160 + i * 104; x.strokeStyle = '#0E2440'; x.lineWidth = 6; x.strokeRect(110, y - 32, 64, 64);
      if (i < n) { x.strokeStyle = '#EF4B06'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(122, y); x.lineTo(141, y + 20); x.lineTo(170, y - 24); x.stroke(); }
      x.fillStyle = i < n ? '#0E2440' : '#8A96A6'; x.font = '700 60px Cormorant'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(it, 215, y + 4); }); } });
  const boards = { fix: fixBoard, draw: drawBoard, check: checkBoard }; Object.values(boards).forEach((b) => resets.push(() => (b.g.visible = false)));

  // ---- budget stacks: protect (teal) · one accent · decoration (faded). Order only, no numbers.
  const STK = [['PROTECT', ['#1FA39A', '#2A8C86', '#3BA59C'], 3], ['ONE ACCENT', ['#C9693F', '#D98A5F'], 2], ['DECORATION', ['#C9B79C'], 1]];
  const stacks = STK.map(([word, cols, n], i) => { const g = new THREE.Group(); const x = 4.2 + i * 6.6, y = -1.7; g.position.copy(P(x, y, 0)); g.rotation.y = 0.3; root.add(g); g.visible = false; resets.push(() => (g.visible = false));
    const fade = i === 2; const blocks = Array.from({ length: n }, (_, k) => { const m = std(cols[k % cols.length], { roughness: 0.7, transparent: fade, opacity: fade ? 0.45 : 1 }); const b = new THREE.Mesh(new RoundedBoxGeometry(4.4, 1.2, 2.4, 2, 0.15), m); b.position.y = 0.6 + k * 1.3; b.castShadow = !fade; b.receiveShadow = true; g.add(b); return b; });
    const tex = canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#F6EEDF'; x.fillRect(0, 0, w, h); x.fillStyle = fade ? '#B7AFA4' : '#EF4B06'; x.beginPath(); x.arc(92, 112, 76, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.font = '800 104px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 92, 118);
      x.fillStyle = fade ? '#8A96A6' : '#0E2440'; x.textAlign = 'left'; const ws = word.split(' '); x.font = '800 60px Inter';
      if (ws.length > 1) { x.fillText(ws[0], 190, 84); x.fillText(ws[1], 190, 154); } else { x.font = `800 ${word.length > 8 ? 46 : 60}px Inter`; x.fillText(word, 190, 118); }
      x.fillStyle = fade ? '#C9C2B8' : '#EF4B06'; x.fillRect(40, 236, w - 80, 10); });
    const lab = new THREE.Group(); g.add(lab); const slab = new THREE.Mesh(new RoundedBoxGeometry(5.0, 3.1, 0.3, 2, 0.1), std('#1B2B44', { roughness: 0.5 })); slab.castShadow = true; lab.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.875), decal(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: fade, opacity: fade ? 0.6 : 1 }))); face.position.z = 0.17; lab.add(face);
    return { g, n, top: () => P(x, y, n * 1.3 + 4.4), set(p) { g.visible = p > 0.005; if (!g.visible) return; blocks.forEach((b, k) => { const q = easeOut(stag(p, k, n + 1, 0.6)); b.visible = q > 0.01; b.scale.set(1, Math.max(S0, q), 1); b.position.y = (0.6 + k * 1.3) * q + 3 * (1 - q); });
      const q = easeOut(stag(p, n, n + 1, 0.6)); lab.visible = q > 0.01; lab.position.y = n * 1.3 + 1.95; lab.scale.setScalar(Math.max(S0, q)); } }; });

  // ---- master front setter (pure)
  const front = {
    set(o) { const s = Object.assign({}, CALM, o);
      house.visible = s.grow > 0.005; house.scale.set(1, Math.max(S0, easeOut(s.grow)), 1);
      // street row: rises from below (sunk) to tile level; nearest two can stay as neighbours (rowNb) and take a tint
      row.forEach((r, i) => { const near = i === 0 || i === 2; const k = Math.max(s.row * (1 - 0.18 * (i % 2)) , near ? s.rowNb : 0); const q = easeOut(stag(k, i % 2, 2, 0.3));
        r.g.visible = q > 0.01; if (!r.g.visible) return; r.g.position.y = -34 * (1 - q); const tc = nbTints[i]; r.bm.color.copy(C_WALL); r.fm.color.set('#FFFFFF'); if (tc && s.nbTint > 0) { r.bm.color.lerp(tc, s.nbTint); r.fm.color.lerp(tc.clone().multiplyScalar(1.05), s.nbTint); } });
      // colours follow the bands
      bodyM.color.copy(C_WALL).lerp(PAL.body, ease(s.paintBody)); bodyM.color.lerp(PAL.clash, ease(s.clash));
      baseM.color.copy(C_WALL).lerp(PAL.base, ease(s.paintBase)); plinthM.color.set('#D7C2A5').lerp(PAL.base.clone().multiplyScalar(0.85), ease(s.paintBase));
      towerM.color.copy(C_WALL).lerp(PAL.tower, ease(s.paintTower)); parM.color.copy(C_WALL).lerp(PAL.body, ease(s.paintBody) * 0.6);
      const sg = s.structGlow; towerM.emissiveIntensity = 0.55 * Math.max(sg, s.towerGlow); parM.emissiveIntensity = 0.5 * sg; shadeM.emissiveIntensity = 0.6 * sg; balM.emissiveIntensity = 0.55 * sg;
      // stair tower
      const TY = lerp(FY, FY - 0.8, ease(s.proj)), TT = lerp(ZP + 0.3, ZP + 4.6, ease(s.rise));
      fitBox(tower, XT, X1, TY, TYB, ZG, TT); fitBox(towerCap, XT - 0.12, X1 + 0.12, TY - 0.12, TYB + 0.1, TT, TT + 0.35); texM.color.copy(towerM.color).lerp(new THREE.Color('#FFFFFF'), 0.25);
      fitBox(tWinF, 22.6, 25.4, TY - 0.12, TY - 0.02, 13.4, 20.4); fitBox(tWinG, 22.85, 25.15, TY - 0.19, TY - 0.11, 13.65, 20.15);
      fitBox(tDoor, 22.5, 25.5, TY - 0.14, TY - 0.02, ZG, 9.0); fitBox(tCanopy, 22.1, 25.9, TY - 2.0, TY - 0.02, 9.3, 9.7);
      tShade.visible = s.shades > 0.01; fitBox(tShade, 22.2, 25.8, TY - 1.8 * easeOut(s.shades), TY - 0.02, 20.9, 21.3);
      towerLine.set(s.towerGlow, 1);
      texP.visible = false; if (s.texture > 0.005) { flyBox(SW.texture, s.texture, XT + 0.05, X1 - 0.05, TY - 0.07, TY - 0.015, ZS + 0.1, TT - 0.15); }
      // balcony opening: centre slides from the middle of the whole face to the left side
      const bc = lerp(15, 8.2, ease(s.side)), hw = 4.2, bx0 = bc - hw, bx1 = bc + hw;
      fitBox(segL, X0, bx0, FY, YB, ZS, ZR); segL.visible = bx0 - X0 > 0.05; fitBox(segR, bx1, XT, FY, YB, ZS, ZR); segR.visible = XT - bx1 > 0.05;
      if (bx1 > XT) { fitBox(segR, XT, XT + 0.001, FY, YB, ZS, ZR); segR.visible = false; }
      fitBox(lintel, bx0, Math.min(bx1, XT), FY, YB, ZO, ZR);
      const RD = 3.4, back = FY + RD * ease(s.balR); recG.position.set(0, 0, 0);
      fitBox(backW, bx0, Math.min(bx1, XT), back, back + 0.5, ZS, ZO);
      fitBox(woodP, bx0 + 0.05, Math.min(bx1, XT) - 0.05, back - 0.07, back - 0.015, ZS + 0.05, ZO - 0.05); woodP.visible = false;
      if (s.wood > 0.005) { const k = s.wood; SW.wood.mesh.visible = true; flyBox(SW.wood, k, bx0 + 0.05, Math.min(bx1, XT) - 0.05, back - 0.07, back - 0.015, ZS + 0.05, ZO - 0.05); }
      fitBox(bDoorF, bc - 2.9, bc - 0.3, back - 0.16, back - 0.02, ZS, ZO - 1.0); fitBox(bDoorG, bc - 2.65, bc - 0.55, back - 0.22, back - 0.12, ZS + 0.1, ZO - 1.25);
      fitBox(bWinF, bc + 0.5, bc + 3.2, back - 0.16, back - 0.02, ZS + 2.6, ZO - 1.0); fitBox(bWinG, bc + 0.75, bc + 2.95, back - 0.22, back - 0.12, ZS + 2.85, ZO - 1.25);
      // projecting slab: depth D·balP (pushes out); with lip the recess keeps a small lip
      const D = 3.4, out = D * easeOut(s.balP), yo = FY - out;
      balSlab.visible = out > 0.02; fitBox(balSlab, bx0 - 0.3, bx1 + 0.3, yo, FY + 0.01, ZF + 0.05, ZS - 0.02);
      // railing at the outer edge of the slab (or the face line when purely recessed)
      const ry = out > 0.02 ? yo + 0.2 : FY + 0.15, rz = ZS + 3.4; const rk = s.rail;
      [railTop, railMid, railLow, railSL, railSR, ...posts].forEach((m) => (m.visible = rk > 0.01)); railM.emissiveIntensity = 0.85 * s.railGlow;
      if (rk > 0.01) { const zt = lerp(ZS, rz, easeOut(rk)); fitBox(railTop, bx0 - 0.1, bx1 + 0.1, ry - 0.12, ry + 0.12, zt - 0.2, zt); fitBox(railMid, bx0, bx1, ry - 0.06, ry + 0.06, lerp(ZS, ZS + 2.2, easeOut(rk)) - 0.08, lerp(ZS, ZS + 2.2, easeOut(rk)) + 0.08);
        fitBox(railLow, bx0, bx1, ry - 0.06, ry + 0.06, lerp(ZS, ZS + 1.0, easeOut(rk)) - 0.08, lerp(ZS, ZS + 1.0, easeOut(rk)) + 0.08);
        railSL.visible = railSR.visible = out > 0.3; fitBox(railSL, bx0 - 0.1, bx0 + 0.1, ry, FY - 0.05, zt - 0.2, zt); fitBox(railSR, bx1 - 0.1, bx1 + 0.1, ry, FY - 0.05, zt - 0.2, zt);
        posts.forEach((p, i) => { const x = lerp(bx0, bx1, i / 4); fitBox(p, x - 0.1, x + 0.1, ry - 0.1, ry + 0.1, ZS, zt); }); }
      // balcony shadow on the wall below a projecting slab, cantilever glow, crack
      shadowP.visible = s.shadow > 0.01 && out > 0.2; shadowM.opacity = 0.42 * s.shadow * clamp(out / D); shadowP.scale.set(bx1 - bx0 + 0.6, 4.2 * easeOut(s.shadow), 1); shadowP.position.copy(P(bc, FY - 0.035, ZF - 2.1 * easeOut(s.shadow)));
      cantBar.visible = s.cant > 0.01 && out > 0.2; cantM.opacity = 0.85 * s.cant; fitBox(cantBar, bx0 - 0.35, bx1 + 0.35, yo - 0.05, FY + 0.02, ZF - 0.35, ZF + 0.02);
      cantFix.visible = s.cant > 0.01; fitBox(cantFix, bx0 - 0.4, bx1 + 0.4, FY - 0.05, FY + 0.6, ZF - 0.5, ZS + 0.2); cantFix.material.opacity = 0.9 * s.cant;
      crackP.visible = s.crack > 0.01 && out > 0.2; crackM.opacity = s.crack; crackP.scale.set(bx1 - bx0 + 0.5, ZS - ZF - 0.1, 1); crackP.position.copy(P(bc, yo - 0.03, (ZF + ZS) / 2));
      // body windows: symmetric left window (mirrored version) gives way to a window right of the side balcony
      placeWin(wL, 4.6, 8.6, 13.6, 19.4, 1 - clamp(s.side / 0.35), s.shades); placeWin(wM, 14.0, 18.4, 13.6, 19.4, clamp((s.side - 0.65) / 0.35), s.shades);
      [gShade, g2Shade].forEach((m) => { const q = easeOut(s.shades); m.visible = s.shades > 0.01; m.scale.z = Math.max(S0, q); m.position.z = -(FY - 0.02 - 0.94 * q); });
      // props
      chairs.forEach((c, i) => { c.visible = s.chairs > 0.01; c.scale.setScalar(Math.max(S0, easeOut(stag(s.chairs, i, 2, 0.4)))); c.position.copy(P(bx0 + 1.6 + i * 2.2, lerp(FY - 0.2, back - 1.3, 0.5) - out * 0.35, ZS)); c.rotation.y = Math.PI + (i ? -0.3 : 0.3); });
      rack.visible = s.rack > 0.01; rack.scale.setScalar(Math.max(S0, easeOut(s.rack))); rack.position.copy(P(bx1 - 1.9, lerp(FY - 0.2, back - 1.3, 0.5) - out * 0.35, ZS)); rack.rotation.y = 0;
      // red box outline, proportion bands, eye-level band
      boxLine.set(s.boxRed, 1);
      bands.forEach((b, i) => { const k = stag(s.bands, i, 3, 0.55); b.b.visible = b.e.visible = k > 0.01; if (!b.b.visible) return; const q = easeOut(k); const dx = -40 * (1 - q);
        const hi = s.bandHi === i; b.m.color.set(hi ? '#FF9A5C' : '#FFE3CC'); b.m.opacity = (hi ? 0.42 : 0.26) * q;
        fitBox(b.b, X0 - 0.6 + dx, X1 + 0.6 + dx, FY - 4.0, FY - 3.7, b.z0 + 0.08, b.z1 - 0.08); fitBox(b.e, X0 - 0.6 + dx, X0 - 0.2 + dx, FY - 4.1, FY - 3.6, b.z0 + 0.08, b.z1 - 0.08); b.e.material.opacity = 0.9 * q; });
      eyeB.visible = eyeEdge.visible = s.eye > 0.01; if (eyeB.visible) { const zt = lerp(0, ZR, easeOut(s.eye)); eyeM.opacity = 0.24 * clamp(s.eye * 2); fitBox(eyeB, X0 - 0.5, X1 + 0.5, FY - 4.0, FY - 3.8, 0.05, zt); fitBox(eyeEdge, X0 - 0.5, X1 + 0.5, FY - 4.1, FY - 3.7, zt - 0.15, zt + 0.15); eyeEdge.material.opacity = 0.9 * clamp(s.eye * 2); }
      // busy patches on every surface (+ arch), red glow
      const bz = s.busy, red = 0.45 * clamp(s.boxRed + s.busy * 0.0 + (o.busyRed ?? 0));
      const bigSeg = (bx0 - X0) > (XT - bx1) ? [X0 + 0.03, bx0 - 0.03] : [bx1 + 0.03, XT - 0.03];
      const PR = [[X0 + 0.03, 13.5, FY - 0.07, FY - 0.02, ZG + 0.05, 4.4], [13.6, XT - 0.03, FY - 0.07, FY - 0.02, ZG + 0.05, ZF - 0.05], [bigSeg[0], bigSeg[1], FY - 0.07, FY - 0.02, ZS + 0.05, ZR - 0.05],
        [bx0 + 0.03, Math.min(bx1, XT) - 0.03, FY - 0.07, FY - 0.02, ZO + 0.05, ZR - 0.05], [XT + 0.05, X1 - 0.05, TY - 0.07, TY - 0.02, ZS + 0.1, TT - 0.2], [X0 + 0.03, XT - 0.03, FY - 0.07, FY - 0.02, ZR + 0.65, ZP - 0.05],
        [X0 - 0.22, X1 + 0.22, FY - 0.33, FY - 0.27, 0.05, ZG - 0.05]];
      patches.forEach((m, i) => { const q = easeOut(stag(bz, i, patches.length, 0.5)); m.visible = q > 0.01; if (!m.visible) return; const r = PR[i]; fitBox(m, r[0], lerp(r[0] + 0.01, r[1], q), r[2], r[3], r[4], r[5]); patchMs[i].emissiveIntensity = red; });
      tileTex.repeat.set(6, 0.5);
      arch.visible = s.arch > 0.01; archM.emissiveIntensity = red; arch.scale.setScalar(Math.max(S0, easeOut(s.arch))); arch.position.copy(P(8, FY - 0.45, 9.6));
      // accent swatches: stone on the base band (body part)
      SW.stone.mesh.visible = false; if (s.stone > 0.005) flyBox(SW.stone, s.stone, X0 - 0.05, XT, FY - 0.34, FY - 0.01, 0.04, 4.15);
      // test patch on the body (colour shifts with the time of day)
      testPatch.visible = s.patch > 0.01; if (testPatch.visible) { const q = easeOut(s.patch); fitBox(testPatch, X1 + 0.015, X1 + 0.06, 19, lerp(19.1, 26, q), ZS + 0.8, ZS + 0.8 + lerp(0.1, 5.2, q));
        const u = s.patchU, noon = 1 - Math.abs(u - 0.5) * 2; patchM.color.set('#E9C79A').lerp(new THREE.Color('#F7E7CC'), noon).lerp(new THREE.Color('#E0A574'), clamp((u - 0.7) / 0.3) * 0.8); }
      // setback line
      sbM.opacity = 0.95 * s.setback; sbLine.visible = sbTop.visible = sbWall.visible = s.setback > 0.01; sbLine.scale.set(Math.max(S0, easeOut(s.setback)), 1, 1); sbWallM.opacity = 0.7 * s.setback; sbWall.scale.set(1, Math.max(S0, easeOut(s.setback)), 1); sbWall.position.copy(P(15, 2.3, 9 * easeOut(s.setback))); sbTop.position.copy(P(15, 2.3, 18 * easeOut(s.setback)));
    },
    chip(k, a, fly = 0, ring = 0) { const c = chips[k]; c.g.visible = a > 0.01; if (!c.g.visible) return; const r = P(...c.rest), t = P(...chipTargets[k]); const q = ease(fly);
      c.g.position.lerpVectors(r, t, q); c.g.position.y += Math.sin(Math.PI * q) * 2.5; c.g.scale.setScalar(Math.max(S0, 1.5 * easeOut(a) * (1 - 0.75 * q))); c.g.rotation.y = -0.35 * (1 - q); c.ring.visible = ring > 0.01; c.ring.material.opacity = 0.9 * ring; },
    splash(t, a) { splash.visible = a > 0.01; if (!splash.visible) return; splM.opacity = 0.85 * a; const ob = new THREE.Object3D();
      sseed.forEach(([u, v, ph], i) => { const k = (t * 1.6 + ph) % 1; const x = X0 + 0.3 + u * 17.5; const y = FY - 0.5 - k * 0.9; const z = Math.sin(Math.PI * k) * (0.8 + v * 1.8);
        ob.position.copy(P(x, y, z)); ob.scale.setScalar(1 - k * 0.5); ob.updateMatrix(); splash.setMatrixAt(i, ob.matrix); }); splash.instanceMatrix.needsUpdate = true; },
    bal: (s) => { const o = Object.assign({}, CALM, s); const bc = lerp(15, 8.2, ease(o.side)); return { bc, bx0: bc - 4.2, bx1: bc + 4.2, out: 3.4 * easeOut(o.balP), back: FY + 3.4 * ease(o.balR) }; },
  };

  // ---- camera presets (framework key format; plan-feet focus)
  const cams = {
    wide: { s: 21, yaw: -0.3, pitch: 1.13, tx: 1180, ty: 560, fx: 15, fy: 8, fz: 13 },
    front: { s: 24, yaw: -0.18, pitch: 1.2, tx: 1180, ty: 560, fx: 15, fy: 6, fz: 13.5 },
    street: { s: 20, yaw: -0.2, pitch: 1.36, tx: 1150, ty: 540, fx: 15, fy: 6, fz: 10 },
    balcony: { s: 46, yaw: -0.42, pitch: 1.16, tx: 1200, ty: 560, fx: 8.2, fy: 5, fz: 15.5 },
    balside: { s: 44, yaw: -0.9, pitch: 1.18, tx: 1200, ty: 580, fx: 8.2, fy: 5, fz: 14.5 },
    tower: { s: 30, yaw: -0.5, pitch: 1.04, tx: 1200, ty: 580, fx: 22, fy: 5, fz: 17 },
    base: { s: 36, yaw: -0.36, pitch: 1.1, tx: 1180, ty: 600, fx: 12, fy: 4, fz: 4 },
    sun: { s: 16, yaw: -0.22, pitch: 1.12, tx: 1150, ty: 640, fx: 15, fy: 10, fz: 14 },
    stacks: { s: 46, yaw: -0.2, pitch: 1.14, tx: 1200, ty: 620, fx: 11, fy: -1.7, fz: 4.2 },
    board: { s: 44, yaw: -0.4, pitch: 1.12, tx: 1250, ty: 540, fx: BX, fy: BY, fz: 5.2 },
    yard: { s: 24, yaw: -0.5, pitch: 1.0, tx: 1180, ty: 600, fx: 13, fy: 3, fz: 6 },
  };
  const B = { root, house, plot, front, sun, boards, stacks, cams, CALM, BOX, FY, ZG, ZF, ZS, ZR, ZP, X0, XT, X1, BX, BY,
    reset() { resets.forEach((f) => f()); front.splash(0, 0); } };
  B.reset(); front.set({});
  return B;
}
