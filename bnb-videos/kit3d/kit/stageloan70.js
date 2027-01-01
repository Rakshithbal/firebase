// Y70 stage-loan kit (Construction loans — how stage payments work · Buildpedia). Sits next to the Y24 guidance kit (imported read-only by full.js:
// plot outline + floating 3D cards) on the same 30×40 plot and ADDS:
//  · a cream HOUSE that rises stage by stage (footings → plinth → columns → slab → brick walls → plaster/finish; geometry adapted from kit/budget42.js),
//  · a plain steel BANK VAULT block (no logo) with a round door that swings open; blank coin-disc STACKS (one per stage) that leave the vault and slide
//    to their tile on the STAGE RAIL (four floor tiles: foundation · slab · walls · finishing — example stages, each with a lamp that turns teal),
//  · a big hovering coin stack (opening), an orange OWN-CONTRIBUTION stack on its own pad ahead of the rail (pad can glow red = empty / teal = filled),
//  · an INSPECTION CLIPBOARD that hovers over a tile and ticks it teal,
//  · a SANCTION LETTER board (blank lines, orange "SANCTION" stamp, no amounts), a small READY-HOME block,
//  · a DOCUMENT TRAY with four slots (letter · plan · estimate · bills; sample papers, a slot can glow red when empty),
//  · a glass INTEREST METER tube that fills one notch per release (with a ghost outline = the full sanction),
//  · two monthly PAYMENT LANES (pre-EMI path vs full-EMI path), a MONTHLY BAR tray (rent + interest blocks, overflows red),
//  · CONTRACTOR PAYMENT PINS (a schedule row that slides into line with the tiles), a GAP BAR (red → filled by a teal BUFFER block).
// No amounts, rates, percentages, stage counts as fact, timelines, bank names or logos anywhere. Stages are examples only.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
//
// Coordinates as guidance24.js / emi54.js: plan feet, x across (seen from the road), y depth (0 = road side), z height above the plot top.
// The root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no coplanar surfaces — stacked layers keep a ≥ 0.05 ft gap; painted faces sit ≥ 0.05 ft proud with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC } from './guidance24.js';
export { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC };

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function bar(parent, a, b, r, m) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
function tickPath(x, cx, cy, s, col, lw = 10) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 15 * s); x.stroke(); }

export const COIN = '#E9B04A', OWN = '#EF6A1E', TL = '#2BB3A8';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TL);

export function buildStageLoan(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };
  const B = 0.004;

  // ================= HOUSE (rises stage by stage) — footings · plinth · columns · slab · brick walls · finish
  const DX = 13.5, DY = 6.5;   // shift of the budget42 house (3..14 × 15..29) to the back right: 16.5..27.5 × 21.5..35.5
  const HX0 = 3 + DX, HX1 = 14 + DX, HY0 = 15 + DY, HY1 = 29 + DY, ZF = B + 0.7, ZP = B + 1.6, ZS = B + 11, ZST = B + 12, ZPAR = B + 13.6;
  const CXs = [3.4, 8.5, 13.6].map((v) => v + DX), CYs = [15.4, 22, 28.6].map((v) => v + DY);
  const concM = std('#C9BBA8', { roughness: 0.95 }), colM = std('#CFC4B4', { roughness: 0.9 }), slabM = std('#D9CDBB', { roughness: 0.85 }), steelM = std('#6A5A50', { roughness: 0.5, metalness: 0.4 });
  const plasterM = std('#F1E4D0', { roughness: 0.9 }), frameM = std('#8A5A3A', { roughness: 0.6 }), doorM = std('#A8744E', { roughness: 0.6 });
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 });
  const brickT = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#E8D9C4'; x.fillRect(0, 0, 256, 256); let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const ox = (j % 2) * 32, v = 0.86 + r() * 0.18; x.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(112 * v)},${Math.round(78 * v)})`; x.fillRect(i * 64 + ox + 3, j * 32 + 3, 58, 26); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const brickMat = (len, hgt) => { const t = brickT.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, len / 4), Math.max(1, hgt / 2.6)); return std('#FFFFFF', { map: t, roughness: 0.92 }); };
  const tintable = [concM, colM, slabM];
  const riser = (z) => { const o = new THREE.Group(), i = new THREE.Group(); o.position.y = z; i.position.y = -z; o.add(i); add(o); return { o, i }; };
  const footG = riser(B); CXs.forEach((x) => CYs.forEach((y) => box(footG.i, x - 1.1, x + 1.1, y - 1.1, y + 1.1, B, ZF, concM)));
  const plG = riser(ZF + 0.003); { const w = 0.8, z0 = ZF + 0.003, mx = 8.5 + DX; box(plG.i, HX0, HX1, HY0, HY0 + w, z0, ZP, concM); box(plG.i, HX0, HX1, HY1 - w, HY1, z0, ZP, concM);
    box(plG.i, HX0, HX0 + w, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); box(plG.i, HX1 - w, HX1, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); box(plG.i, mx - 0.4, mx + 0.4, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); }
  const colG = riser(ZP + 0.003); CXs.forEach((x) => CYs.forEach((y) => box(colG.i, x - 0.42, x + 0.42, y - 0.42, y + 0.42, ZP + 0.003, ZS - 0.003, colM)));
  const slabG = new THREE.Group(); add(slabG); const slabMesh = box(slabG, HX0 - 0.4, HX1 + 0.4, HY0 - 0.4, HY1 + 0.4, ZS, ZST, slabM);
  const startG = new THREE.Group(); add(startG); CXs.forEach((x) => CYs.forEach((y) => [[-0.22, -0.22], [0.22, 0.22]].forEach(([dx, dy]) => bar(startG, [x + dx, y + dy, ZST - 0.1], [x + dx, y + dy, ZST + 2.0], 0.06, steelM))));
  const wallG = riser(ZP + 0.003); { const z0 = ZP + 0.003, H = ZS - z0;
    const seg = (x0, x1, y0, y1) => box(wallG.i, x0 + DX, x1 + DX, y0 + DY, y1 + DY, z0, ZS - 0.01, brickMat(Math.max(x1 - x0, y1 - y0), H));
    seg(3.85, 8.05, 15.1, 15.7); seg(8.95, 13.15, 15.1, 15.7); seg(3.85, 8.05, 28.3, 28.9); seg(8.95, 13.15, 28.3, 28.9);
    seg(3.1, 3.7, 15.85, 21.55); seg(3.1, 3.7, 22.45, 28.15); seg(13.3, 13.9, 15.85, 21.55); seg(13.3, 13.9, 22.45, 28.15); }
  const finG = riser(ZP + 0.003); { const z0 = ZP + 0.003;
    box(finG.i, HX0 - 0.06, HX1 + 0.06, HY0 - 0.06 - 0.32, HY1 + 0.06, z0, ZS - 0.02, plasterM);
    const fy = HY0 - 0.38; [[4.4 + DX, 7.4 + DX], [9.6 + DX, 12.6 + DX]].forEach(([a, b2], i) => { if (i === 1) { box(finG.i, a - 0.15, b2 + 0.15, fy - 0.12, fy - 0.02, z0 + 3.2, z0 + 7.0, frameM); box(finG.i, a, b2, fy - 0.2, fy - 0.1, z0 + 3.35, z0 + 6.85, glassM, false); }
      else { box(finG.i, a + 0.6, a + 3.0, fy - 0.12, fy - 0.02, z0, z0 + 7.2, frameM); box(finG.i, a + 0.8, a + 2.8, fy - 0.2, fy - 0.1, z0, z0 + 7.0, doorM); } }); }
  const parR = riser(ZST + 0.003); { const g = parR.i; box(g, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY0 + 0.2, ZST + 0.003, ZPAR, plasterM); box(g, HX0 - 0.3, HX1 + 0.3, HY1 - 0.2, HY1 + 0.3, ZST + 0.003, ZPAR, plasterM);
    box(g, HX0 - 0.3, HX0 + 0.2, HY0 + 0.22, HY1 - 0.22, ZST + 0.003, ZPAR, plasterM); box(g, HX1 - 0.2, HX1 + 0.3, HY0 + 0.22, HY1 - 0.22, ZST + 0.003, ZPAR, plasterM); }
  let houseG = 6; const HCX = 8.5 + DX;
  const house = { centre: [HCX, (HY0 + HY1) / 2, 6], front: [HCX, HY0, 5], foot: [HCX, HY0 - 1, 0.6],
    top() { const g = houseG; return [HCX, HY0, (g < 1 ? 1.0 : g < 2 ? 2.0 : g < 3 ? 2 + 9 * clamp(g - 2) : g < 4 ? 12.4 : g < 5 ? 12.4 : 14.2) + 0.6]; },
    // g 0..6: 0→1 footings, 1→2 plinth, 2→3 columns, 3→4 slab, 4→5 brick walls, 5→6 plaster + parapet. red 0..1 tints the structure (stalled)
    set(g = 6, red = 0) { houseG = g; const s = (i) => clamp(g - i); const vis = (o, p) => (o.visible = p > 0.005);
      vis(footG.o, s(0)); footG.o.scale.y = Math.max(0.001, easeOut(s(0)));
      vis(plG.o, s(1)); plG.o.scale.y = Math.max(0.001, easeOut(s(1)));
      vis(colG.o, s(2)); colG.o.scale.y = Math.max(0.001, s(2));
      vis(slabG, s(3)); slabMesh.scale.set(Math.max(0.001, ease(s(3))), 1, Math.max(0.001, ease(s(3))));
      startG.visible = s(3) > 0.6 && s(5) < 0.3;
      vis(wallG.o, s(4)); wallG.o.scale.y = Math.max(0.001, easeOut(s(4)));
      vis(finG.o, s(5)); finG.o.scale.y = Math.max(0.001, easeOut(prog(s(5), 0, 0.75)));
      vis(parR.o, prog(s(5), 0.7, 1)); parR.o.scale.y = Math.max(0.001, easeOut(prog(s(5), 0.7, 1)));
      tintable.forEach((m) => { m.emissive.copy(cRED).multiplyScalar(0.45 * clamp(red)); }); colM.color.set('#CFC4B4').lerp(cRED, 0.5 * clamp(red)); concM.color.set('#C9BBA8').lerp(cRED, 0.4 * clamp(red)); } };
  reg(() => house.set(6, 0));

  // ================= BANK VAULT (plain steel block, round door that swings open; no logo)
  const VX = 6.5, VY = 30, VW = 7.2, VD = 5.6, VH = 6.6, DZ = 3.3, DR = 2.15;
  const vG = add(new THREE.Group()); vG.position.copy(P(VX, VY, 0)); const vR = new THREE.Group(); vG.add(vR);
  const vaultM = std('#5D6B80', { roughness: 0.45, metalness: 0.35 }), vaultD = std('#3F4B5E', { roughness: 0.5, metalness: 0.3 });
  { const body = rbox(vR, VW, VH, VD, 0.35, vaultM); body.position.set(0, VH / 2 + 0.36, 0); const plinth = rbox(vR, VW + 0.8, 0.36, VD + 0.8, 0.1, vaultD); plinth.position.y = 0.18;
    const frame = new THREE.Mesh(new THREE.TorusGeometry(DR + 0.22, 0.2, 12, 48), std('#8C98AA', { roughness: 0.3, metalness: 0.6 })); frame.position.set(0, DZ + 0.36, VD / 2 + 0.06); vR.add(frame);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(DR + 0.05, 48), new THREE.MeshBasicMaterial(decal({ color: '#161D28' }))); hole.position.set(0, DZ + 0.36, VD / 2 + 0.03); vR.add(hole);
    const shelf = rbox(vR, 3.6, 0.16, 1.6, 0.05, vaultD); shelf.position.set(0, DZ - 1.0, VD / 2 - 0.6); }
  const hinge = new THREE.Group(); hinge.position.set(-DR, DZ + 0.36, VD / 2 + 0.28); vR.add(hinge);
  const doorG = new THREE.Group(); doorG.position.x = DR; hinge.add(doorG);
  const vaultGlowM = std('#8C98AA', { roughness: 0.3, metalness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  { const d = new THREE.Mesh(new THREE.CylinderGeometry(DR, DR, 0.42, 48), std('#7A879A', { roughness: 0.35, metalness: 0.55 })); d.rotation.x = Math.PI / 2; d.castShadow = true; doorG.add(d);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(DR * 0.62, 0.1, 10, 40), vaultGlowM); ring.position.z = 0.24; doorG.add(ring);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 24), vaultGlowM); hub.rotation.x = Math.PI / 2; hub.position.z = 0.3; doorG.add(hub);
    [0, 1, 2].forEach((i) => { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.14, DR * 1.05, 0.12), vaultGlowM); sp.position.z = 0.34; sp.rotation.z = i * Math.PI / 3; doorG.add(sp); }); }
  const vault = { pos: [VX, VY], door: (dz = 0) => [VX, VY - VD / 2 - 0.6, DZ + 0.36 + dz], top: () => [VX, VY, VH + 1.3], inside: [VX, VY - VD / 2 + 0.9, DZ - 0.7],
    set(p, open = 0, glow = 0) { p = clamp(p); vG.visible = p > 0.01; if (!vG.visible) return; const k = backOut(p); vR.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1, k))); vR.position.y = -5 * (1 - Math.min(1, k));
      hinge.rotation.y = -1.75 * ease(open); vaultGlowM.emissiveIntensity = 0.7 * clamp(glow); } };
  reg(() => vault.set(0));

  // ================= STAGE RAIL: four floor tiles (example stages) + lamps; own-contribution pad ahead of it
  const RY = 14, TXS = [8.2, 13.6, 19.0, 24.4], TWD = 4.9, TDP = 3.8, TZ = 0.36, STAGES = ['FOUNDATION', 'SLAB', 'WALLS', 'FINISHING'];
  const railBase = add(new THREE.Mesh(new RoundedBoxGeometry(24.6, 0.2, 4.6, 3, 0.08), std('#2E3B4E', { roughness: 0.55 }))); railBase.position.copy(P(15.4, RY, 0.1)); railBase.receiveShadow = true;
  const tiles = STAGES.map((s, i) => { const g = add(new THREE.Group()); g.position.copy(P(TXS[i], RY, 0.2));
    const m = std('#E9DECF', { roughness: 0.6, emissive: new THREE.Color(TL), emissiveIntensity: 0 }); const b = rbox(g, TWD, TZ - 0.2, TDP, 0.07, m); b.position.y = (TZ - 0.2) / 2 + 0.02;
    const lt = liveTex(560, 420); const face = new THREE.Mesh(new THREE.PlaneGeometry(TWD - 0.3, TDP - 0.3), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); face.rotation.x = -Math.PI / 2; face.position.y = TZ - 0.2 + 0.07; g.add(face);
    const lampM = std('#4A5A70', { roughness: 0.4, emissive: new THREE.Color(TL), emissiveIntensity: 0 }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 14), lampM); lamp.position.set(TWD / 2 - 0.55, TZ - 0.2 + 0.36, -TDP / 2 + 0.55); lamp.castShadow = true; g.add(lamp);
    return { g, m, lt, lampM, s }; });
  const paintTile = (s, i, st) => (x, w, h) => { const bg = st === 2 ? '#CFEDEA' : st === 1 ? '#FFE3CC' : st === 3 ? '#F6D0CB' : '#F3EADD'; x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.strokeStyle = st === 2 ? TL : st === 1 ? ORANGE : st === 3 ? RED : '#C9B9A4'; x.lineWidth = 14; x.strokeRect(10, 10, w - 20, h - 20);
    font(x, 30, 800); x.fillStyle = '#8A7764'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('STAGE ' + (i + 1), w / 2, 95);
    font(x, s.length > 8 ? 74 : 92, 800); x.fillStyle = st === 2 ? '#15736B' : st === 3 ? '#A32A1E' : INKC; x.fillText(s, w / 2, 215);
    font(x, 26, 800); x.fillStyle = '#A8947E'; x.fillText('EXAMPLE', w / 2, 330); };
  const padG = add(new THREE.Group()); padG.position.copy(P(3.0, RY, 0.2)); const padM = std('#3A475A', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { const pd = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.16, 36), padM); pd.position.y = 0.08; pd.receiveShadow = true; padG.add(pd); }
  const padRingM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const padRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.1, 8, 40), padRingM); padRing.rotation.x = -Math.PI / 2; padRing.position.y = 0.22; padG.add(padRing);
  const rail = { y: RY, xs: TXS, stages: STAGES, tileAt: (i, dz = 0) => [TXS[i], RY, TZ + dz], pad: (dz = 0) => [3.0, RY, 0.2 + dz],
    // o: { k: rise 0..1, st: [state per tile 0 grey · 1 orange (active) · 2 teal (done) · 3 red], lamp: [0..1], pad: { a, red, teal } }
    set(o = {}) { const k = clamp(o.k ?? 1); const vis = k > 0.01; railBase.visible = vis; padG.visible = vis && (o.padA ?? 1) > 0.01;
      railBase.scale.set(Math.max(0.001, ease(Math.min(1, k * 1.4))), 1, 1);
      tiles.forEach((tt, i) => { const kt = clamp(k * 5 - i - 0.5); tt.g.visible = vis && kt > 0.01; if (!tt.g.visible) return; tt.g.scale.setScalar(Math.max(0.001, backOut(kt)));
        const st = Math.round((o.st || [])[i] ?? 0); tt.lt.paint(i + '|' + st, paintTile(tt.s, i, st)); const l = clamp((o.lamp || [])[i] ?? 0); tt.lampM.emissiveIntensity = 1.2 * l; tt.lampM.color.set(l > 0.05 ? TL : '#4A5A70');
        tt.m.emissiveIntensity = 0.25 * l; });
      if (padG.visible) { const red = clamp(o.padRed ?? 0), teal = clamp(o.padTeal ?? 0); padM.emissive.set(teal > red ? TL : RED); padM.emissiveIntensity = 0.7 * Math.max(red, teal); padRingM.color.set(teal > red ? TL : RED); padRingM.opacity = 0.9 * Math.max(red, teal); padRing.visible = Math.max(red, teal) > 0.01; } } };
  reg(() => rail.set({ k: 0 }));

  // ================= COIN STACKS (blank discs): 4 bank stacks (one per stage) + own-contribution stack + big hovering stack
  const coinGeo = new THREE.CylinderGeometry(1.0, 1.0, 0.26, 32), DH = 0.32;
  function makeStack(n, color) { const g = add(new THREE.Group()); const m = std(color, { roughness: 0.38, metalness: 0.3, emissive: new THREE.Color(color), emissiveIntensity: 0.12 });
    const cs = Array.from({ length: n }, (_, i) => { const c = new THREE.Mesh(coinGeo, m); c.castShadow = c.receiveShadow = true; c.position.set(0.05 * Math.sin(i * 2.3), DH * i + 0.15, 0.05 * Math.cos(i * 1.7)); g.add(c); return c; });
    const st = { g, m, n, base: color, top: (pos, dz = 0.5) => [pos[0], pos[1], pos[2] + DH * n + dz],
      // p visible; pos [x,y,z]; o: { s scale, count 0..n, tint [color, a], glow }
      set(p, pos, o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; g.position.copy(P(...pos)); g.scale.setScalar(Math.max(0.001, (o.s ?? 1) * (0.5 + 0.5 * Math.min(1, backOut(p)))));
        const cnt = (o.count ?? n) * 1; cs.forEach((c, i) => { const v = clamp(cnt - i); c.visible = v > 0.02; c.scale.set(1, Math.max(0.05, v), 1); });
        m.color.set(st.base); if (o.tint && o.tint[1] > 0.01) m.color.lerp(new THREE.Color(o.tint[0]), clamp(o.tint[1])); m.emissive.copy(m.color); m.emissiveIntensity = 0.12 + 0.5 * clamp(o.glow ?? 0); } };
    reg(() => { g.visible = false; }); return st; }
  const stacks = [0, 1, 2, 3].map(() => makeStack(6, COIN));
  const own = makeStack(7, OWN);
  const big = makeStack(22, COIN);
  // a stack's path from inside the vault, out of the door, in an arc to its tile: u 0..1
  const stackPath = (i, u, dest) => { const a = [vault.inside[0] + (i - 1.5) * 0.78, vault.inside[1], vault.inside[2]], b = vault.door(-1.4), c = dest || rail.tileAt(i, 0.05); if (u <= 0.25) return lerp3(a, [b[0], b[1], a[2]], ease(u / 0.25));
    const v = ease((u - 0.25) / 0.75), pt = lerp3([b[0], b[1], a[2]], c, v); pt[2] += 4.5 * Math.sin(Math.PI * v); return pt; };
  // place bank stack i along its path (u 0 = inside the vault, small; 1 = on its tile); o passed to set (tint, glow); dest overrides the tile
  const stackGo = (i, u, o = {}, dest) => { u = clamp(u); stacks[i].set(o.a ?? 1, stackPath(i, u, dest), Object.assign({ s: 0.36 + 0.64 * ease(prog(u, 0.1, 0.5)) }, o)); };

  // ================= INSPECTION CLIPBOARD (hovers over a tile and ticks it)
  const cbG = add(new THREE.Group()); const cbTilt = new THREE.Group(); cbG.add(cbTilt);
  const cbLt = liveTex(420, 560);
  { const bd = rbox(cbTilt, 2.5, 3.3, 0.14, 0.06, std('#8A5A3A', { roughness: 0.6 })); bd.position.z = 0;
    const clip = rbox(cbTilt, 1.1, 0.45, 0.3, 0.08, std('#9AA6B6', { metalness: 0.6, roughness: 0.3 })); clip.position.set(0, 1.62, 0.12);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.95), new THREE.MeshBasicMaterial(decal({ map: cbLt.tex, toneMapped: false }))); face.position.set(0, -0.1, 0.13); cbTilt.add(face); }
  const clipboard = { pos: null,
    set(p, at, tick = 0, red = 0) { p = clamp(p); cbG.visible = p > 0.01; if (!cbG.visible) return; cbG.position.copy(P(at[0], at[1], at[2])); cbG.rotation.y = -0.25; cbTilt.rotation.x = -0.35; cbG.scale.setScalar(Math.max(0.001, 1.15 * backOut(p)));
      const tk = Math.round(clamp(tick) * 6), rd = Math.round(clamp(red) * 4);
      cbLt.paint(tk + '|' + rd, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); font(x, 40, 800); x.fillStyle = NAVYC; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('INSPECTION', w / 2, 60);
        [150, 230, 310].forEach((yy, j) => { x.strokeStyle = '#B9A891'; x.lineWidth = 5; x.strokeRect(40, yy - 22, 44, 44); blankLine(x, 110, w - 50, yy, '#B9A891', 6); if (tk / 6 > (j + 1) / 4) tickPath(x, 62, yy, 1.1, TL, 8); });
        if (tk > 0) { x.save(); x.globalAlpha = Math.min(1, tk / 6 * 1.4); tickPath(x, w / 2, 450, 3.6 * Math.min(1, tk / 4), TL, 26); x.restore(); }
        if (rd > 0) { x.save(); x.globalAlpha = rd / 4; x.strokeStyle = RED; x.lineWidth = 12; x.strokeRect(12, 12, w - 24, h - 24); x.restore(); } }); } };
  reg(() => { cbG.visible = false; });

  // ================= SANCTION LETTER board (blank, orange stamp)
  const letG = add(new THREE.Group()); const letRise = new THREE.Group(); letG.add(letRise); const LW = 5.2, LH = 6.6;
  const letLt = liveTex(Math.round(LW * 110), Math.round(LH * 110));
  { const bk = rbox(letRise, LW + 0.3, LH + 0.3, 0.2, 0.08, std('#1C2B40', { roughness: 0.4 })); bk.position.y = LH / 2;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(LW, LH), new THREE.MeshStandardMaterial(decal({ map: letLt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: letLt.tex, emissiveIntensity: 0.14 }))); f.position.set(0, LH / 2, 0.15); letRise.add(f); }
  const paintLetter = (stamp, hl) => (x, w, h) => { paper(x, w, h); header(x, w, 'SANCTION LETTER', NAVYC, 110, 46);
    font(x, 24, 800); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle';
    const rows = [['LOAN AMOUNT', 180, true], ['CONDITIONS', 300, false], ['HOW RELEASE WORKS', 420, false]];
    rows.forEach(([s, yy, rupee], j) => { if (hl === j) { x.fillStyle = 'rgba(239,75,6,0.14)'; x.fillRect(24, yy - 40, w - 48, 104); x.fillStyle = '#7A6656'; }
      font(x, 24, 800); x.fillStyle = hl === j ? '#C43D04' : '#7A6656'; x.fillText(s, 44, yy - 14); if (rupee) { font(x, 40, 700, 'C'); x.fillStyle = '#7A6656'; x.fillText('\u20B9', 44, yy + 30); blankLine(x, 84, w - 60, yy + 40); }
      else { blankLine(x, 44, w - 60, yy + 26); blankLine(x, 44, w - 160, yy + 56); } });
    [530, 570].forEach((yy, j) => blankLine(x, 44, j ? w - 240 : w - 60, yy, '#C9BBA8', 5));
    if (stamp > 0) { x.save(); x.globalAlpha = Math.min(1, stamp * 1.2); x.translate(w - 170, 600); x.rotate(-0.22); x.scale(1 + 0.6 * (1 - stamp), 1 + 0.6 * (1 - stamp)); x.strokeStyle = ORANGE; x.lineWidth = 9;
      x.beginPath(); x.roundRect(-140, -44, 280, 88, 14); x.stroke(); font(x, 46, 800); x.fillStyle = ORANGE; x.textAlign = 'center'; x.fillText('SANCTION', 0, 3); x.restore(); }
    sampleMark(x, w, h, h - 28, 22); };
  const letter = { at: (u, v) => toPlan(letRise, (u - 0.5) * LW, (1 - v) * LH, 0.3), top: () => toPlan(letRise, 0, LH + 0.6, 0.2),
    // p rise; pos [x,y,z]; o {rotY, tilt, s, stamp 0..1, hl row}
    set(p, pos = [6.5, 7, 0], o = {}) { p = clamp(p); letG.visible = p > 0.01; if (!letG.visible) return; const k = backOut(p); letG.position.copy(P(pos[0], pos[1], pos[2] - 2 * (1 - Math.min(1, k)))); letG.rotation.y = o.rotY ?? 0.2;
      letRise.rotation.x = o.tilt ?? -0.08; letG.scale.setScalar(Math.max(0.001, (o.s ?? 1) * (0.5 + 0.5 * Math.min(1, k)))); const st = Math.round(clamp(o.stamp ?? 0) * 8) / 8;
      letLt.paint(st + '|' + (o.hl ?? -1), paintLetter(st, o.hl ?? -1)); } };
  reg(() => { letG.visible = false; });

  // ================= READY-HOME block (small finished house)
  const rhG = add(new THREE.Group()); rhG.position.copy(P(24.5, 7.5, 0));
  { const b = rbox(rhG, 3.6, 2.8, 3.2, 0.12, std('#F1E4D0', { roughness: 0.85 })); b.position.y = 1.4 + 0.02;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.6, 4), std('#C46A3C', { roughness: 0.7 })); roof.rotation.y = Math.PI / 4; roof.position.y = 2.84 + 0.8; roof.castShadow = true; rhG.add(roof);
    const d = rbox(rhG, 0.9, 1.6, 0.1, 0.03, std('#A8744E')); d.position.set(0, 0.82, 1.64); const wdw = rbox(rhG, 0.8, 0.7, 0.1, 0.03, glassM); wdw.position.set(1.1, 1.8, 1.64); }
  const readyHome = { pos: [24.5, 7.5], top: () => [24.5, 7.5, 5.2], front: [24.5, 5.4, 0.4],
    set(p) { p = clamp(p); rhG.visible = p > 0.01; if (rhG.visible) rhG.scale.setScalar(Math.max(0.001, 1.1 * backOut(p))); } };
  reg(() => readyHome.set(0));

  // ================= DOCUMENT TRAY (4 slots: letter · plan · estimate · bills)
  const TRX = 2.0, TRY = 20.4, SLW = 2.3, DOCS = ['LETTER', 'PLAN', 'ESTIMATE', 'BILLS'];
  const trG = add(new THREE.Group()); trG.position.copy(P(TRX, TRY, 0));
  { const base = rbox(trG, SLW * 4 + 0.5, 0.34, 2.6, 0.1, std('#2E3B4E', { roughness: 0.5 })); base.position.set(SLW * 2, 0.17, 0); [0, 1, 2, 3, 4].forEach((i) => { const d = rbox(trG, 0.14, 1.0, 2.6, 0.05, std('#4A5A70')); d.position.set(0.1 + i * SLW, 0.6, 0); }); }
  const slotRings = DOCS.map((s, i) => { const m = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); const me = new THREE.Mesh(new THREE.PlaneGeometry(SLW - 0.35, 2.3), m); me.rotation.x = -Math.PI / 2; me.position.set(0.1 + SLW * (i + 0.5), 0.4, 0); trG.add(me); return { m, me }; });
  const docs = DOCS.map((s, i) => { const g = new THREE.Group(); trG.add(g); const lt = liveTex(300, 380);
    lt.paint('d', (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = i === 0 ? NAVYC : i === 1 ? '#2F5F92' : i === 2 ? '#6B4A34' : '#4C4A47'; x.fillRect(0, 0, w, 70); font(x, s.length > 6 ? 34 : 40, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, 37);
      if (i === 1) { x.strokeStyle = '#2F5F92'; x.lineWidth = 5; x.strokeRect(40, 100, w - 80, 170); x.beginPath(); x.moveTo(w / 2, 100); x.lineTo(w / 2, 270); x.moveTo(40, 190); x.lineTo(w / 2, 190); x.stroke(); }
      else [110, 150, 190, 230, 270].forEach((yy, j) => blankLine(x, 30, j % 2 ? w - 90 : w - 30, yy, '#B9A891', 6));
      font(x, 17, 800); x.fillStyle = 'rgba(217,58,43,0.65)'; x.fillText('SAMPLE · NOT A REAL', w / 2, h - 60); x.fillText('DOCUMENT', w / 2, h - 36); });
    const card = rbox(g, 1.8, 2.3, 0.08, 0.03, std('#E9DECF')); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 2.22), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.z = 0.06; g.add(f); return g; });
  const tray = { docs: DOCS, slot: (i, dz = 1.6) => toPlan(trG, 0.1 + SLW * (i + 0.5), dz, 0), mid: (dz = 2) => toPlan(trG, SLW * 2, dz, 0),
    // p rise; ks[4] docs in (0..1, drops from above); red[4] empty-slot glow; teal[4]
    set(p, ks = [], red = [], teal = []) { p = clamp(p); trG.visible = p > 0.01; if (!trG.visible) return; trG.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p))));
      docs.forEach((g, i) => { const k = clamp(ks[i] ?? 0); g.visible = k > 0.01; if (!g.visible) return; g.position.set(0.1 + SLW * (i + 0.5), 1.55 + 3.5 * (1 - easeOut(k)), 0.1); g.rotation.set(-0.42, 0, 0.04 * (i - 1.5)); });
      slotRings.forEach((r, i) => { const a = Math.max(clamp(red[i] ?? 0), clamp(teal[i] ?? 0)); r.me.visible = a > 0.01; r.m.color.set((teal[i] ?? 0) > (red[i] ?? 0) ? TL : RED); r.m.opacity = 0.8 * a; }); } };
  reg(() => tray.set(0));

  // ================= INTEREST METER (glass tube, fills one notch per release; ghost outline = the full sanction)
  const MX = 12.2, MY = 29.5, MH = 7.6, NN = 4;
  const mG = add(new THREE.Group()); mG.position.copy(P(MX, MY, 0));
  { const b = rbox(mG, 2.2, 0.4, 2.2, 0.1, std('#2E3B4E')); b.position.y = 0.2; const cap = rbox(mG, 1.9, 0.3, 1.9, 0.08, std('#2E3B4E')); cap.position.y = 0.4 + MH + 0.35; }
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, MH, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#CFE3F5', transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide })); tube.position.y = 0.4 + MH / 2 + 0.05; mG.add(tube);
  const ghostM = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, wireframe: true, toneMapped: false }); const ghost = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, MH - 0.2, 16, 4), ghostM); ghost.position.y = 0.4 + MH / 2 + 0.05; mG.add(ghost);
  const fillM = std(OWN, { roughness: 0.4, emissive: new THREE.Color(OWN), emissiveIntensity: 0.35 });
  const notches = Array.from({ length: NN }, (_, i) => { const me = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1, 28), fillM); me.castShadow = true; mG.add(me); return me; });
  let meterLvl = 0;
  const meter = { pos: [MX, MY], top: (dz = 0.6) => [MX, MY, 0.4 + MH + 0.5 + dz], level: (dz = 0.6) => [MX, MY, 0.55 + (MH - 0.2) * meterLvl / NN + dz],
    // p rise; lvl 0..4 (fractional grows the next notch); ghost 0..1 outline of the full sanction; glow
    set(p, lvl = 0, ghostA = 0, glow = 0) { p = clamp(p); mG.visible = p > 0.01; if (!mG.visible) return; mG.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p)))); meterLvl = Math.max(0, Math.min(NN, lvl));
      const seg = (MH - 0.2) / NN; notches.forEach((n, i) => { const v = clamp(lvl - i); n.visible = v > 0.02; if (!n.visible) return; const hh = Math.max(0.02, (seg - 0.08) * v); n.scale.y = hh; n.position.y = 0.55 + i * seg + hh / 2; });
      ghostM.opacity = 0.5 * clamp(ghostA); ghost.visible = ghostA > 0.01; fillM.emissiveIntensity = 0.35 + 0.6 * clamp(glow); } };
  reg(() => meter.set(0));

  // ================= PAYMENT LANES (ch4): lane 0 = pre-EMI path (small blocks, then full after the last stage) · lane 1 = full EMIs from the start
  const LX0 = 4.0, LX1 = 26.0, NL = 10, LYS = [8.6, 4.6];
  const unit = new RoundedBoxGeometry(1, 1, 1, 3, 0.08);
  const lanes = LYS.map((ly) => { const g = add(new THREE.Group()); const base = rbox(g, LX1 - LX0 + 1.6, 0.24, 2.0, 0.08, std('#2E3B4E', { roughness: 0.55 })); base.position.copy(P((LX0 + LX1) / 2, ly, 0.12));
    const bl = Array.from({ length: NL }, () => { const m = std(OWN, { roughness: 0.5, emissive: new THREE.Color(OWN), emissiveIntensity: 0.12 }); const me = new THREE.Mesh(unit, m); me.castShadow = me.receiveShadow = true; g.add(me); return { me, m }; });
    return { g, base, bl, ly }; });
  const lx = (i) => LX0 + (LX1 - LX0) * i / (NL - 1);
  const lanesApi = { at: (li, i, dz = 0.5) => [lx(i), LYS[li], 0.24 + dz], y: LYS, x: lx,
    // a[2] lane visibility; k[2] roll-out; split: index where lane 0 switches from small to full; hs small/full heights; dim[2]
    set(a = [0, 0], k = [1, 1], o = {}) { lanes.forEach((L, li) => { const av = clamp(a[li] ?? 0); L.g.visible = av > 0.01; if (!L.g.visible) return; L.g.scale.setScalar(Math.max(0.001, Math.min(1, backOut(av))));
      const sp = o.split ?? 6, hs = o.small ?? 0.7, hf = o.full ?? 2.2;
      L.bl.forEach((b, i) => { const kb = clamp((k[li] ?? 1) * (NL + 2) - i); b.me.visible = kb > 0.01; if (!b.me.visible) return; const full = li === 1 || i >= sp; const hh = (full ? hf : hs) * Math.min(1, backOut(kb));
        b.me.scale.set(1.3, Math.max(0.02, hh), 1.5); b.me.position.copy(P(lx(i), L.ly, 0.26 + Math.max(0.02, hh) / 2)); b.m.color.set(full ? OWN : '#F2B27A'); b.m.emissive.copy(b.m.color); b.m.emissiveIntensity = 0.12 + 0.4 * clamp((o.glow || [])[li] ?? 0); }); }); } };
  reg(() => lanesApi.set([0, 0]));

  // ================= MONTHLY BAR (ch4): a tray = monthly budget; rent + interest blocks stack along it; overflow → red; teal when it fits
  const MBX0 = 10.5, MBY = 6.2, MBL = 11.0;
  const mbG = add(new THREE.Group()); mbG.position.copy(P(MBX0, MBY, 0));
  { const base = rbox(mbG, MBL, 0.36, 2.8, 0.1, std('#2E3B4E', { roughness: 0.5 })); base.position.set(MBL / 2, 0.18, 0); [0, MBL].forEach((x) => { const s = rbox(mbG, 0.28, 2.2, 2.8, 0.06, std('#4A5A70')); s.position.set(x, 1.1, 0); }); }
  const mbSeg = [['rent', '#A9BFDE'], ['interest', OWN], ['other', '#D9C7AE']].map(([, c]) => { const m = std(c, { roughness: 0.6, emissive: new THREE.Color(c), emissiveIntensity: 0.08 }); const me = rbox(mbG, 1, 1, 1, 0.1, m); me.visible = false; return { me, m, c }; });
  const mbPos = [];
  const monthly = { at: (i, dz = 0.7) => mbPos[i] ? toPlan(mbG, mbPos[i][0], mbPos[i][1] + dz, 0) : toPlan(mbG, MBL / 2, 2.5, 0), end: () => toPlan(mbG, MBL, 2.6, 0), mid: (dz = 2.6) => toPlan(mbG, MBL / 2, dz, 0),
    // p; ks[3] drop-ins; lens[3]; red 0..1 (over budget), teal 0..1 (fits)
    set(p, ks = [], o = {}) { p = clamp(p); mbG.visible = p > 0.01; if (!mbG.visible) return; mbG.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p))));
      const lens = o.lens || [4.0, 4.4, 3.4]; let x = 0.25; mbPos.length = 0; const red = clamp(o.red ?? 0), teal = clamp(o.teal ?? 0);
      mbSeg.forEach((s, i) => { const k = clamp(ks[i] ?? 0), len = lens[i], H = 1.6 - 0.05 * i, D = 2.2 - 0.05 * i; s.me.visible = k > 0.01; const e = ease(k); let cx = x + len / 2; mbPos[i] = [cx, 0.42 + H];
        if (s.me.visible) { s.me.scale.set(len - 0.08, H, D); s.me.position.set(cx, 0.42 + H / 2 + 4 * (1 - e), 0); s.m.color.set(s.c); if (i < 2) { s.m.color.lerp(cRED, 0.55 * red); s.m.color.lerp(cTEAL, 0.35 * teal); } s.m.emissive.copy(s.m.color); s.m.emissiveIntensity = 0.1 + 0.35 * red; }
        x += len + 0.08; }); } };
  reg(() => monthly.set(0));

  // ================= CONTRACTOR PAYMENT PINS (a schedule row in front of the rail) + a marker that travels
  const PY = 10.6;
  const pinM = std('#20324A', { roughness: 0.45 }), flagM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const pins = [0, 1, 2, 3].map(() => { const g = add(new THREE.Group()); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 10), pinM); pole.position.y = 1.3; pole.castShadow = true; g.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.16, 20), pinM); base.position.y = 0.08; g.add(base);
    const fm = flagM.clone(); const flag = rbox(g, 1.1, 0.7, 0.1, 0.04, fm); flag.position.set(0.58, 2.2, 0); return { g, fm }; });
  const pinsApi = { at: (i, off = 0, dz = 3.0) => [TXS[i] + off, PY, dz],
    // a visible; off: x offset of the schedule (slides into line at 0); act: index of the active (orange glowing) pin; red: pin index tinted red
    set(a = 0, off = 0, o = {}) { pins.forEach((p, i) => { const av = clamp(typeof a === 'number' ? a : (a[i] ?? 0)); p.g.visible = av > 0.01; if (!p.g.visible) return; p.g.position.copy(P(TXS[i] + off, PY, 0.2)); p.g.scale.setScalar(Math.max(0.001, 1.2 * backOut(av)));
      p.fm.color.set(ORANGE); if (o.red === i) p.fm.color.lerp(cRED, clamp(o.redA ?? 1)); if (o.teal) p.fm.color.lerp(cTEAL, clamp(o.teal)); p.fm.emissive.copy(p.fm.color); p.fm.emissiveIntensity = 0.25 + (o.act === i ? 0.6 : 0); }); } };
  reg(() => pinsApi.set(0));

  // ================= GAP BAR (between the contractor's pin and the bank's release) + BUFFER block that fills it
  const gapM = std(RED, { roughness: 0.45, emissive: new THREE.Color(RED), emissiveIntensity: 0.5, transparent: true, opacity: 0.9 });
  const gapBar = add(new THREE.Mesh(new RoundedBoxGeometry(1, 0.5, 1.0, 3, 0.12), gapM)); gapBar.castShadow = true;
  const bufM = std(TL, { roughness: 0.45, emissive: new THREE.Color(TL), emissiveIntensity: 0.45 }); const buf = add(new THREE.Mesh(new RoundedBoxGeometry(1, 0.62, 1.15, 3, 0.12), bufM)); buf.castShadow = true;
  const gap = { y: PY - 1.7,
    // x0..x1 along y = PY - 1.7 at z 0.5; red glow; fill 0..1 (teal buffer grows from x0); fly 0..1 (buffer flies in from `from`)
    set(a, x0, x1, o = {}) { a = clamp(a); gapBar.visible = a > 0.01; buf.visible = false; if (!gapBar.visible) return; const L = Math.max(0.2, (x1 - x0) * ease(a)); gapBar.scale.set(L, 1, 1); gapBar.position.copy(P(x0 + L / 2, PY - 1.7, 0.5));
      gapM.emissiveIntensity = 0.3 + 0.6 * clamp(o.glow ?? 0.5); gapM.opacity = 0.9 * (1 - 0.6 * clamp(o.fill ?? 0));
      const f = clamp(o.fill ?? 0); if (f > 0.01) { buf.visible = true; const Lb = Math.max(0.2, (x1 - x0) * ease(f)); const fr = o.from; const e = ease(clamp(o.fly ?? 1));
        const tgt = [x0 + Lb / 2, PY - 1.7, 0.56]; const pos = fr ? lerp3(fr, tgt, e) : tgt; if (fr) pos[2] += 4 * Math.sin(Math.PI * e);
        buf.scale.set(fr && e < 1 ? Math.max(0.6, Lb * e) : Lb, 1, 1); buf.position.copy(P(...pos)); } },
    mid: (x0, x1, dz = 1.2) => [(x0 + x1) / 2, PY - 1.7, 0.5 + dz] };
  reg(() => { gapBar.visible = false; buf.visible = false; });

  const cams = {
    wide: { s: 15.5, yaw: -0.42, pitch: 0.98, tx: 1000, ty: 600, fx: 15, fy: 20, fz: 3 },
    hero: { s: 24, yaw: -0.35, pitch: 1.02, tx: 1100, ty: 600, fx: 15, fy: 21, fz: 4 },
    vault: { s: 62, yaw: -0.25, pitch: 1.06, tx: 1180, ty: 560, fx: 7.5, fy: 28, fz: 3.6 },
    rail: { s: 40, yaw: -0.3, pitch: 1.0, tx: 1120, ty: 620, fx: 15.5, fy: 14.5, fz: 1.6 },
    railVault: { s: 30, yaw: -0.38, pitch: 1.0, tx: 1120, ty: 600, fx: 12, fy: 20, fz: 2.5 },
    house: { s: 36, yaw: -0.45, pitch: 1.08, tx: 1180, ty: 620, fx: 21, fy: 25, fz: 5 },
    letter: { s: 72, yaw: -0.12, pitch: 1.1, tx: 1200, ty: 560, fx: 6.8, fy: 7, fz: 3.4 },
    tray: { s: 70, yaw: -0.2, pitch: 1.04, tx: 1180, ty: 600, fx: 6.6, fy: 20.4, fz: 1.4 },
    meter: { s: 56, yaw: -0.3, pitch: 1.06, tx: 1180, ty: 560, fx: 10.5, fy: 28.5, fz: 4 },
    lanes: { s: 38, yaw: -0.18, pitch: 1.02, tx: 1120, ty: 620, fx: 15, fy: 7, fz: 1.4 },
    monthly: { s: 58, yaw: -0.15, pitch: 1.06, tx: 1180, ty: 620, fx: 16, fy: 6.2, fz: 1.6 },
    gap: { s: 52, yaw: -0.22, pitch: 1.04, tx: 1150, ty: 620, fx: 15.5, fy: 12.5, fz: 1.6 } };

  return { root, house, vault, rail, stacks, own, big, stackPath, stackGo, clipboard, letter, readyHome, tray, meter, lanes: lanesApi, monthly, pins: pinsApi, gap, cams, toPlan, reset() { R.forEach((f) => f()); } };
}
