// Y32 damp kit (How to fix seepage and dampness on walls). A WALL CUT-AWAY of an existing house on the lifted 30×40 tile: a ground-floor room
// seen through its removed front wall (back wall = the hero wall, left wall shown in section at the cut), a plinth with a thin dark damp-proof
// layer (DPC) under the walls, outside on the left a soil heap + a raised paving block + a puddle at the plinth; upstairs a bathroom block (front
// cut away) with tiles, a basin, an exhaust fan, and an overhead tank on its roof (translucent, water level + orange level marker).
// Props (all 3D): a front wall that sinks away (the "split"), a damp decal on the back wall (rising band with a wavy tide line, leak patch,
// window patch, mould behind the cupboard, roller swath, fresh paint), 3D paint blisters, white salt crystals, a pipe in a wall chase with a
// joint that drips + a dashed droplet path, a window with rain arrows and a teal sealant bead, three water arrows (ground · pipe · air),
// a paint roller, taps, a cupboard that pulls away, steam curls, droplet beads on the bathroom tiles, mould specks, two plastic test squares
// (droplets on the room side / on the wall side), a moisture map overlay (blue → dry), a teal drainage arrow, teal injection dots, a checklist board.
// NO brands, coverage rates, cure or drying days, slope figures, costs or statistics anywhere. Every set(...) is a pure function; reset() per frame.
//
// Coordinates as foundation21.js: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22).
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
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function cyl(parent, a, b, r, m, seg = 14) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, seg), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

export function buildDamp(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, PT = 0.28, DT = 0.40, CL = 10.38, US = 11.2, BR = 19.2;   // tile top · plinth top · DPC top (= wall base) · ceiling · upper slab top · bathroom roof
  const X0 = 6, X1 = 24, Y0 = 12, Y1 = 30, TW = 0.75, XI0 = X0 + TW, XI1 = X1 - TW, YB = Y1 - TW;   // walls: left / right / back; interior faces
  const creamM = std('#F1E4D0', { roughness: 0.9 }), cutM = std('#D8C7AE', { roughness: 0.95 }), slabM = std('#D9CDBB', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const floorM = std('#CDBFAA', { roughness: 0.8 }), dpcM = std('#2E3440', { roughness: 0.6 }), frameM = std('#8A5A3A', { roughness: 0.6 }), woodM = std('#A9774F', { roughness: 0.7 });
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 });
  const metalM = std('#B8C2CC', { roughness: 0.35, metalness: 0.5 });

  // ---- plinth, DPC (dark thin layer, proud of both wall faces so it reads as a line), floor
  box(root, X0 - 0.2, X1 + 0.2, Y0 - 0.2, Y1 + 0.2, ZT + 0.004, PT, plinthM);
  const dpcG = add(new THREE.Group()); const DPO = 0.07;
  box(dpcG, X0 - DPO, XI0 + DPO, Y0 - DPO, Y1 + DPO, PT + 0.003, DT, dpcM); box(dpcG, XI1 - DPO, X1 + DPO, Y0 - DPO, Y1 + DPO, PT + 0.003, DT, dpcM);
  box(dpcG, XI0 + DPO + 0.01, XI1 - DPO - 0.01, YB - DPO, Y1 + DPO, PT + 0.003, DT, dpcM);
  box(root, XI0 + DPO + 0.02, XI1 - DPO - 0.02, Y0, YB - DPO - 0.02, PT + 0.003, DT + 0.02, floorM);
  // ---- walls (back wall split into strips around the window opening + the pipe chase)
  const WIN = { x0: 8.6, x1: 11.6, z0: 4.4, z1: 8.0 }, CH = { x0: 19.5, x1: 20.7, z0: 6.0 };
  box(root, X0, XI0, Y0, Y1, DT, CL, creamM); box(root, XI1, X1, Y0, Y1, DT, CL, creamM);
  box(root, XI0, WIN.x0, YB, Y1, DT, CL, creamM); box(root, WIN.x0, WIN.x1, YB, Y1, DT, WIN.z0, creamM); box(root, WIN.x0, WIN.x1, YB, Y1, WIN.z1, CL, creamM);
  box(root, WIN.x1, CH.x0, YB, Y1, DT, CL, creamM); box(root, CH.x0, CH.x1, YB, Y1, DT, CH.z0, creamM); box(root, CH.x0, CH.x1, YB + 0.42, Y1, CH.z0, CL, cutM);
  box(root, CH.x1, XI1, YB, Y1, DT, CL, creamM);
  // cut faces of the side walls at the front (sand colour, slightly proud so the section reads)
  [[X0, XI0], [XI1, X1]].forEach(([a, b]) => box(root, a - 0.01, b + 0.01, Y0 - 0.04, Y0 - 0.01, DT + 0.01, CL - 0.01, cutM, false));
  // window: frame on the interior face + glass set back in the opening
  const WF = 0.22; [[WIN.x0 - WF, WIN.x1 + WF, WIN.z1, WIN.z1 + WF], [WIN.x0 - WF, WIN.x1 + WF, WIN.z0 - WF, WIN.z0], [WIN.x0 - WF, WIN.x0, WIN.z0, WIN.z1], [WIN.x1, WIN.x1 + WF, WIN.z0, WIN.z1]]
    .forEach(([a, b, c, d]) => box(root, a, b, YB - 0.12, YB + 0.02, c, d, frameM));
  box(root, WIN.x0, WIN.x1, YB + 0.34, YB + 0.4, WIN.z0, WIN.z1, glassM, false); box(root, (WIN.x0 + WIN.x1) / 2 - 0.06, (WIN.x0 + WIN.x1) / 2 + 0.06, YB + 0.28, YB + 0.33, WIN.z0, WIN.z1, frameM);
  // upper slab + terrace parapet (left) + upstairs bathroom block (front cut away) + roof slab
  box(root, X0 - 0.3, X1 + 0.3, Y0 - 0.3, Y1 + 0.3, CL + 0.004, US, slabM);
  const BX0 = 14, BY0 = 19; box(root, X0 - 0.1, X0 + 0.5, Y0 - 0.1, Y1 + 0.1, US + 0.003, US + 1.0, creamM); box(root, X0 + 0.5, BX0 - 0.02, Y1 - 0.5, Y1 + 0.1, US + 0.003, US + 1.0, creamM);
  box(root, X0 + 0.5, BX0 - 0.02, Y0 - 0.1, Y0 + 0.5, US + 0.003, US + 1.0, creamM);
  box(root, BX0, BX0 + TW, BY0, Y1, US + 0.003, BR, creamM); box(root, XI1, X1, BY0, Y1, US + 0.003, BR, creamM); box(root, BX0 + TW, XI1, YB, Y1, US + 0.003, BR, creamM);
  [[BX0, BX0 + TW], [XI1, X1]].forEach(([a, b]) => box(root, a - 0.01, b + 0.01, BY0 - 0.04, BY0 - 0.01, US + 0.01, BR - 0.01, cutM, false));
  box(root, BX0 + TW + 0.02, XI1 - 0.02, BY0, YB - 0.02, US + 0.003, US + 0.12, std('#E8EEF2', { roughness: 0.5 }));
  box(root, BX0 - 0.2, X1 + 0.2, BY0 - 0.2, Y1 + 0.2, BR + 0.004, BR + 0.6, slabM);
  // bathroom tiles (canvas decal on the back wall), basin + tap, exhaust fan housing
  const tiles = canvasTex(1100, 800, (x, w, h) => { x.fillStyle = '#DCEAF2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#B5CCDA'; x.lineWidth = 4; const s = 66;
    for (let i = 0; i <= w / s + 1; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.stroke(); } for (let j = 0; j <= h / s + 1; j++) { x.beginPath(); x.moveTo(0, h - j * s); x.lineTo(w, h - j * s); x.stroke(); } });
  const BW = XI1 - BX0 - TW, BH = BR - US - 0.12; const tileFace = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.04, BH), new THREE.MeshStandardMaterial(decal({ map: tiles.t, roughness: 0.4 })));
  tileFace.position.copy(P((BX0 + TW + XI1) / 2, YB - 0.04, US + 0.12 + BH / 2)); add(tileFace);
  const basin = rbox(root, 2.4, 0.6, 1.5, 0.2, std('#F7F7F4', { roughness: 0.3 })); basin.position.copy(P(17.2, YB - 0.85, US + 3.2));
  cyl(root, [17.2, YB - 0.12, US + 4.1], [17.2, YB - 0.7, US + 4.1], 0.08, metalM); cyl(root, [17.2, YB - 0.7, US + 4.12], [17.2, YB - 0.7, US + 3.75], 0.07, metalM);
  const fanG = add(new THREE.Group()); fanG.position.copy(P(21.6, YB - 0.08, US + 6.4));
  { const hous = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.7, 0.16, 3, 0.12), std('#EEF2F4', { roughness: 0.4 })); fanG.add(hous); }
  const blades = new THREE.Group(); blades.position.z = 0.12; fanG.add(blades); const fanBladeM = std('#7A8794', { roughness: 0.5 });
  for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.2, 0.04), fanBladeM); b.position.set(Math.cos(i * Math.PI / 2) * 0.33, Math.sin(i * Math.PI / 2) * 0.33, 0); b.rotation.z = i * Math.PI / 2 + 0.25; blades.add(b); }
  { const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 12), fanBladeM); hub.rotation.x = Math.PI / 2; blades.add(hub); }
  const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 40), new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true })); fanRing.position.z = 0.14; fanG.add(fanRing);
  const fan = { at: [21.6, YB - 0.2, US + 6.4], set(spin = 0, glow = 0, t = 0) { blades.rotation.z = -spin * t * 9; fanRing.visible = glow > 0.01; fanRing.material.opacity = clamp(glow); } };
  R(() => fan.set(0, 0, 0));

  // ---- front walls (ground room + bathroom): sink into the plinth / slab to open the cut-away (p = 1 closed)
  const frontG = add(new THREE.Group()); frontG.position.y = DT; const frontIn = new THREE.Group(); frontIn.position.y = -DT; frontG.add(frontIn);
  box(frontIn, X0 + 0.02, X1 - 0.02, Y0 - 0.02 - TW, Y0 - 0.04, DT, CL - 0.02, creamM);
  [[8, 11.5], [17.5, 21]].forEach(([a, b]) => { box(frontIn, a, b, Y0 - TW - 0.16, Y0 - TW - 0.04, 3.4, 7.4, frameM); box(frontIn, a + 0.25, b - 0.25, Y0 - TW - 0.22, Y0 - TW - 0.14, 3.65, 7.15, glassM, false); });
  box(frontIn, 12.8, 15.6, Y0 - TW - 0.16, Y0 - TW - 0.04, DT, 7.6, woodM);
  const frontBG = add(new THREE.Group()); frontBG.position.y = US; const frontBIn = new THREE.Group(); frontBIn.position.y = -US; frontBG.add(frontBIn);
  box(frontBIn, BX0 + 0.02, X1 - 0.02, BY0 - TW - 0.02, BY0 - 0.04, US + 0.004, BR - 0.02, creamM); box(frontBIn, 17.6, 20.4, BY0 - TW - 0.16, BY0 - TW - 0.04, US + 3.6, US + 6.0, frameM);
  const front = { set(p) { p = clamp(p); frontG.visible = p > 0.01; frontG.scale.y = Math.max(0.001, ease(p)); frontBG.visible = p > 0.01; frontBG.scale.y = Math.max(0.001, ease(p)); } };
  R(() => front.set(0));

  // ---- outside (left): soil heap, raised paving block, puddle at the plinth, drainage arrow
  const soilM = std('#7A5636', { roughness: 1 }); const heapG = add(new THREE.Group()); heapG.position.copy(P(3.5, 15.2, ZT));
  { const h = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), soilM); h.scale.set(2.3, 2.0, 2.6); h.castShadow = h.receiveShadow = true; heapG.add(h);
    const r = rng(5); for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + r() * 0.12, 0), std(i % 2 ? '#5E412A' : '#8E6A48', { roughness: 1 })); const a = r() * 6.28, rr = 0.4 + r() * 1.6;
      c.position.set(Math.cos(a) * rr, Math.sqrt(Math.max(0, 1 - (rr / 2.3) ** 2)) * 1.95, Math.sin(a) * rr * 1.1); heapG.add(c); } }
  const heapMat = soilM; const soilBase = new THREE.Color('#7A5636');
  const pave = canvasTex(512, 640, (x, w, h) => { x.fillStyle = '#B9AE9E'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8F8577'; x.lineWidth = 6; for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const o = j % 2 ? 64 : 0; x.strokeRect(i * 128 + o - 64, j * 128, 128, 128); } });
  const paveTopM = std('#FFFFFF', { map: pave.t, roughness: 0.9 }), paveSideM = std('#9C9182', { roughness: 0.9 });
  const paveG = add(new THREE.Group()); const paveMesh = box(paveG, 1.0, X0 - 0.24, 19.0, 25.5, ZT + 0.004, 0.66, [paveSideM, paveSideM, paveTopM, paveSideM, paveSideM, paveSideM]);
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial(decal({ color: '#5FA2E0', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.85, emissive: new THREE.Color('#1F5B9A'), emissiveIntensity: 0.3 })));
  puddle.rotation.x = -Math.PI / 2; puddle.position.copy(P(8.6, 11.0, ZT + 0.04)); puddle.renderOrder = 1; add(puddle);
  const outside = { heap: [3.5, 15.2, 1.2], pave: [3.4, 22.2, 0.9], puddleAt: [8.6, 11.0, ZT + 0.2],
    set(heap = 1, heapRed = 0, paveA = 1, paveRed = 0, pud = 0, heapBack = 0) {
      heapG.visible = heap > 0.01 && heapBack < 0.99; const hb = clamp(heapBack); heapG.scale.set(1, Math.max(0.001, heap * (1 - 0.78 * hb)), 1); heapG.position.copy(P(3.5 - 1.6 * hb, 15.2, ZT));
      heapMat.color.copy(soilBase).lerp(new THREE.Color(RED), 0.6 * clamp(heapRed));
      paveG.visible = paveA > 0.01; paveG.position.y = -(0.66 - ZT) * (1 - clamp(paveA)); paveSideM.color.set('#9C9182').lerp(new THREE.Color(RED), 0.65 * clamp(paveRed)); paveTopM.color.set('#FFFFFF').lerp(new THREE.Color('#F08A7E'), 0.7 * clamp(paveRed));
      puddle.visible = pud > 0.01; puddle.scale.set(1.9 * Math.max(0.01, pud), 0.75 * Math.max(0.01, pud), 1); } };
  R(() => outside.set(1, 0, 1, 0, 0, 0));
  // DPC highlight: an orange / red / teal glow line along the DPC on the left wall (outside face) + the cut section
  const dpcGlowM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true, depthWrite: false });
  const dpcGlow = new THREE.Group(); add(dpcGlow);
  box(dpcGlow, X0 - DPO - 0.05, X0 - DPO - 0.02, Y0 - DPO, Y1 + DPO, PT - 0.02, DT + 0.02, dpcGlowM, false); box(dpcGlow, X0 - DPO, XI0 + DPO, Y0 - DPO - 0.05, Y0 - DPO - 0.02, PT - 0.02, DT + 0.02, dpcGlowM, false);
  box(dpcGlow, XI1 - DPO, X1 + DPO, Y0 - DPO - 0.05, Y0 - DPO - 0.02, PT - 0.02, DT + 0.02, dpcGlowM, false);
  const dpc = { at: [X0, Y0, DT], set(a = 0, col = ORANGE) { dpcGlow.visible = a > 0.01; dpcGlowM.opacity = clamp(a); dpcGlowM.color.set(col); } };
  R(() => dpc.set(0));

  // ---- the damp decal on the back wall's interior face (one canvas: band + tide line, leak patch, window patch, mould, roller swath, fresh paint)
  const DW = XI1 - XI0, DH = CL - DT, PX = 64; const dc = canvasTex(Math.round(DW * PX), Math.round(DH * PX)); const dcW = dc.c.width, dcH = dc.c.height;
  const dampM = new THREE.MeshBasicMaterial(decal({ map: dc.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const dampFace = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), dampM); dampFace.position.copy(P((XI0 + XI1) / 2, YB - 0.05, DT + DH / 2)); dampFace.renderOrder = 2; add(dampFace);
  // the same band on the left wall's interior face (narrower canvas)
  const LW = Y1 - TW - Y0, lc = canvasTex(Math.round(LW * 40), Math.round(DH * 40)); const lampM = new THREE.MeshBasicMaterial(decal({ map: lc.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const leftFace = new THREE.Mesh(new THREE.PlaneGeometry(LW, DH), lampM); leftFace.rotation.y = Math.PI / 2; leftFace.position.copy(P(XI0 + 0.05, (Y0 + Y1 - TW) / 2, DT + DH / 2)); leftFace.renderOrder = 2; add(leftFace);
  const U2X = (x) => (x - XI0) * PX, U2Y = (z) => dcH - (z - DT) * PX;   // plan x / height z → canvas px
  const tideL = (y, p) => DT + 3.1 * p * (1 + 0.07 * Math.sin(y * 0.55 + 0.4));
  const tide = (x, p) => DT + 3.1 * p * (1 + 0.13 * Math.sin(x * 1.25) + 0.07 * Math.sin(x * 3.3 + 1.1));
  const TONES = { stain: ['rgba(92,72,56,0.62)', 'rgba(70,52,40,0.95)'], red: ['rgba(196,58,43,0.5)', 'rgba(170,40,30,0.95)'], blue: ['rgba(62,142,219,0.5)', 'rgba(40,100,180,0.95)'] };
  const blob = (x, cx, cy, rx, ry, seed, k) => { const r = rng(seed); x.beginPath(); const n = 26; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, f = 0.78 + 0.32 * r(); const px = cx + Math.cos(a) * rx * f * k, py = cy + Math.sin(a) * ry * f * k; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.closePath(); };
  let dKey = '';
  const LEAK = { cx: 20.6, cz: 3.9, rx: 2.1, rz: 2.3 }, MOULD = { x0: 12.6, x1: 15.4, z0: 1.4, z1: 7.0 };
  const wall = { tideAt: (x, p = 1) => [x, YB, tide(x, p)], leakAt: [LEAK.cx, YB, LEAK.cz], winPatchAt: [WIN.x1 + 0.2, YB, WIN.z0 - 0.9], mouldAt: [14, YB, 4.2],
    set(o = {}) { const s = Object.assign({ rise: 0, tone: 'stain', leak: 0, leakTone: 'stain', win: 0, winTone: 'stain', mould: 0, swath: 0, swathX0: 7.2, swathX1: 14.5, bubble: 0, dry: 0, crumble: 0 }, o);
      const q = (v) => Math.round(v * 60); const key = [q(s.rise), s.tone, q(s.leak), s.leakTone, q(s.win), s.winTone, q(s.mould), q(s.swath), q(s.swathX0), q(s.swathX1), q(s.bubble), q(s.dry), q(s.crumble)].join('|');
      const vis = s.rise > 0.004 || s.leak > 0.004 || s.win > 0.004 || s.mould > 0.004 || s.swath > 0.004 || s.dry > 0.004; dampFace.visible = vis; leftFace.visible = s.rise > 0.004 && s.dry < 0.999;
      if (!vis || key === dKey) return; dKey = key; const x = dc.x; x.clearRect(0, 0, dcW, dcH);
      const band = (ctx, X, Xa, Xb, step, p, tone, a = 1, td = tide) => { const [fill, edge] = TONES[tone]; ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(X(Xa), dcHh(ctx)); for (let xx = Xa; xx <= Xb + 0.001; xx += step) ctx.lineTo(X(xx), ctx.canvas.height - (td(xx, p) - DT) * (ctx.canvas.height / DH)); ctx.lineTo(X(Xb), dcHh(ctx)); ctx.closePath();
        const g = ctx.createLinearGradient(0, ctx.canvas.height, 0, ctx.canvas.height - 3.6 * (ctx.canvas.height / DH)); g.addColorStop(0, fill.replace(/[\d.]+\)$/, (m) => Math.min(1, parseFloat(m) * 1.3) + ')')); g.addColorStop(1, fill); ctx.fillStyle = g; ctx.fill();
        ctx.beginPath(); for (let xx = Xa; xx <= Xb + 0.001; xx += step) { const yy = ctx.canvas.height - (td(xx, p) - DT) * (ctx.canvas.height / DH); xx === Xa ? ctx.moveTo(X(xx), yy) : ctx.lineTo(X(xx), yy); } ctx.strokeStyle = edge; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); };
      const dcHh = (ctx) => ctx.canvas.height;
      if (s.rise > 0.004) band(x, U2X, XI0, XI1, 0.2, s.rise, s.tone, 1 - 0.85 * s.dry);
      if (s.crumble > 0.01) { const r = rng(17); x.save(); x.globalAlpha = s.crumble * (1 - s.dry); x.fillStyle = 'rgba(210,190,160,0.9)'; for (let i = 0; i < 26; i++) { const xx = XI0 + 0.4 + r() * (DW - 0.8), zz = DT + 0.1 + r() * 0.9; blob(x, U2X(xx), U2Y(zz), 10 + r() * 16, 6 + r() * 8, 40 + i, 1); x.fill(); } x.restore(); }
      if (s.leak > 0.004) { const [fill, edge] = TONES[s.leakTone]; x.save(); x.globalAlpha = 1 - 0.85 * s.dry; blob(x, U2X(LEAK.cx), U2Y(LEAK.cz), LEAK.rx * PX, LEAK.rz * PX, 23, 0.25 + 0.75 * s.leak); x.fillStyle = fill; x.fill(); x.strokeStyle = edge; x.lineWidth = 4; x.stroke();
        blob(x, U2X(LEAK.cx + 0.4), U2Y(LEAK.cz + 0.4), LEAK.rx * PX * 0.55, LEAK.rz * PX * 0.5, 29, 0.25 + 0.75 * s.leak); x.fillStyle = fill; x.fill(); x.restore(); }
      if (s.win > 0.004) { const [fill, edge] = TONES[s.winTone]; x.save(); x.globalAlpha = 1 - 0.85 * s.dry; blob(x, U2X(WIN.x1 + 0.3), U2Y(WIN.z0 - 0.9), 0.9 * PX, 1.0 * PX, 31, 0.3 + 0.7 * s.win); x.fillStyle = fill; x.fill(); x.strokeStyle = edge; x.lineWidth = 3; x.stroke(); x.restore(); }
      if (s.mould > 0.004) { const r = rng(41); x.save(); x.globalAlpha = 1 - s.dry; for (let i = 0; i < 160; i++) { if (r() > s.mould) { r(); r(); r(); continue; } const xx = MOULD.x0 + r() * (MOULD.x1 - MOULD.x0), zz = MOULD.z0 + Math.pow(r(), 0.7) * (MOULD.z1 - MOULD.z0), rr = 2 + r() * 6;
        x.fillStyle = i % 3 ? 'rgba(30,34,30,0.85)' : 'rgba(58,66,52,0.8)'; x.beginPath(); x.arc(U2X(xx), U2Y(zz), rr, 0, 7); x.fill(); } x.restore(); }
      if (s.dry > 0.004) { x.save(); x.globalAlpha = s.dry; x.fillStyle = '#F3E7D5'; x.fillRect(0, 0, dcW, dcH);
        x.clearRect(U2X(WIN.x0 - 0.24), U2Y(WIN.z1 + 0.24), (WIN.x1 - WIN.x0 + 0.48) * PX, (WIN.z1 - WIN.z0 + 0.48) * PX); x.restore(); }
      if (s.swath > 0.004) { const xa = U2X(s.swathX0), xb = U2X(s.swathX0 + (s.swathX1 - s.swathX0) * s.swath); x.save(); x.fillStyle = '#F4E9D8'; x.fillRect(xa, U2Y(5.0), xb - xa, U2Y(DT + 0.15) - U2Y(5.0));
        if (s.bubble > 0.004) { x.globalAlpha = s.bubble; band(x, U2X, s.swathX0, s.swathX1, 0.2, 0.75, 'red', 0.45); } x.restore(); }
      // keep the window opening and the pipe chase clear
      x.clearRect(U2X(WIN.x0), U2Y(WIN.z1), (WIN.x1 - WIN.x0) * PX, (WIN.z1 - WIN.z0) * PX); x.clearRect(U2X(CH.x0), U2Y(CL), (CH.x1 - CH.x0) * PX, (CL - CH.z0) * PX);
      dc.t.needsUpdate = true;
      // left wall: the same band (the left wall's x runs along plan y; canvas u = y)
      const lx = lc.x, lw = lc.c.width, lh = lc.c.height; lx.clearRect(0, 0, lw, lh);
      if (s.rise > 0.004) band(lx, (yy) => (yy - Y0) / LW * lw, Y0, Y1 - TW, 0.25, s.rise, s.tone, 1 - 0.85 * s.dry, tideL);
      if (s.dry > 0.004) { lx.save(); lx.globalAlpha = s.dry; lx.fillStyle = '#F3E7D5'; lx.fillRect(0, 0, lw, lh); lx.restore(); }
      lc.t.needsUpdate = true; } };
  R(() => wall.set({}));

  // ---- 3D paint blisters (opening stain) + white salt crystals along the tide line and the skirting
  const blM = std('#F2E6D4', { roughness: 0.6 }); const BL = []; { const r = rng(9); for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), blM); m.rotation.x = Math.PI / 2;
    const xx = 7.4 + r() * 7.4, zz = DT + 0.6 + r() * 2.0, rr = 0.12 + r() * 0.16; m.position.copy(P(xx, YB - 0.06, zz)); m.castShadow = true; add(m); BL.push({ m, rr, d: r() * 0.6, xx }); } }
  const blisters = { at: [10.5, YB, 2.2], set(p = 0, x1 = 99) { BL.forEach((b) => { const k = clamp((p - b.d) / 0.4) * (b.xx <= x1 ? 1 : 0); b.m.visible = k > 0.01; b.m.scale.set(b.rr * backOut(k), b.rr * backOut(k), b.rr * 0.7 * backOut(k)); }); } };
  R(() => blisters.set(0));
  const saltGeo = new THREE.OctahedronGeometry(0.09, 0), saltM = std('#FFFFFF', { roughness: 0.4, emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.25 });
  const NS = 150; const salts = new THREE.InstancedMesh(saltGeo, saltM, NS); salts.castShadow = false; add(salts); const SD = []; { const r = rng(13); for (let i = 0; i < NS; i++) { const onLeft = i % 5 === 4;
    const sk = r() < 0.35; const u = r(); if (onLeft) { const yy = Y0 + 0.6 + u * (LW - 1.2); SD.push({ left: true, yy, z: sk ? DT + 0.15 + r() * 0.3 : null, d: r() * 0.7, s: 0.6 + r() * 0.9, rot: r() * 6 }); }
    else { const xx = XI0 + 0.3 + u * (DW - 0.6); SD.push({ left: false, xx, z: sk ? DT + 0.15 + r() * 0.35 : null, d: r() * 0.7, s: 0.6 + r() * 0.9, rot: r() * 6 }); } } }
  const so = new THREE.Object3D();
  const salt = { at: [11, YB, 3.4], set(p = 0, rise = 1, skirtOnly = 0) { salts.visible = p > 0.01; if (!salts.visible) return; SD.forEach((d, i) => { const k = clamp((p - d.d) / 0.3) * (d.z == null && skirtOnly > 0.5 ? 0 : 1);
      const z = d.z ?? (d.left ? tideL(d.yy, rise) : tide(d.xx, rise)) - 0.1; if (d.left) so.position.copy(P(XI0 + 0.08, d.yy, z)); else so.position.copy(P(d.xx, YB - 0.08, z));
      so.rotation.set(d.rot, d.rot * 0.7, 0); so.scale.setScalar(Math.max(0.001, k * d.s)); so.updateMatrix(); salts.setMatrixAt(i, so.matrix); }); salts.instanceMatrix.needsUpdate = true; } };
  R(() => salt.set(0));

  // ---- pipe in the chase (from the bathroom floor down), joint ring, drips, dashed droplet path to the leak patch
  const pipeM = std('#E6E1D8', { roughness: 0.5 }); const PXc = (CH.x0 + CH.x1) / 2, PY = YB + 0.22;
  cyl(root, [PXc, PY, CL + 0.2], [PXc, PY, CH.z0 + 0.5], 0.2, pipeM); cyl(root, [PXc, PY, CH.z0 + 0.5], [PXc, Y1 - 0.05, CH.z0 + 0.5], 0.2, pipeM);
  const jointM = std('#E6E1D8', { roughness: 0.5, emissive: new THREE.Color('#000000') }); const JZ = 8.3; const joint = cyl(root, [PXc, PY, JZ - 0.3], [PXc, PY, JZ + 0.3], 0.3, jointM);
  const dropM = new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.15, emissive: new THREE.Color('#1F5B9A'), emissiveIntensity: 0.5 }); const dropGeo = new THREE.SphereGeometry(0.11, 10, 8);
  const drips = [0, 1, 2].map(() => { const m = new THREE.Mesh(dropGeo, dropM); m.scale.set(1, 1.4, 1); add(m); return m; });
  const PATH = []; { const a = [PXc - 0.2, CH.z0 + 0.05], b = [LEAK.cx - 0.2, LEAK.cz + 0.9]; for (let i = 0; i < 9; i++) { const u = i / 8; PATH.push([a[0] + (b[0] - a[0]) * u + Math.sin(u * 3.1) * 0.5, a[1] + (b[1] - a[1]) * u]); } }
  const pathDots = PATH.map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#8FC6FF', toneMapped: false })); add(m); return m; });
  const pipe = { joint: [PXc, YB, JZ], top: [PXc, YB, CL - 0.6],
    set(drip = 0, t = 0, path = 0, tone = 'none', newJoint = 0) { jointM.color.set(tone === 'red' ? '#E8968C' : tone === 'teal' ? '#8FDCD3' : '#E6E1D8'); jointM.emissive.set(tone === 'red' ? '#7A1A10' : tone === 'teal' ? '#0E5A54' : '#000000');
      joint.scale.setScalar(1 + 0.15 * Math.sin(Math.PI * clamp(newJoint)));
      drips.forEach((m, i) => { const ph = ((t * 0.9 + i / 3) % 1); m.visible = drip > 0.01; m.position.copy(P(PXc, PY - 0.05, JZ - 0.35 - ph * (JZ - 0.35 - CH.z0 - 0.15))); m.scale.set(drip, drip * 1.4, drip); });
      pathDots.forEach((m, i) => { const k = clamp(path * PATH.length - i); m.visible = k > 0.01; m.position.copy(P(PATH[i][0], YB - 0.1, PATH[i][1])); m.scale.setScalar(Math.max(0.01, k)); }); } };
  R(() => pipe.set(0, 0, 0, 'none', 0));

  // ---- arrows (shaft + cone), growing with p; colour per call
  function arrow(r = 0.12) { const g = add(new THREE.Group()); const m = new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.3, emissive: new THREE.Color(WATER), emissiveIntensity: 0.35, transparent: true });
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), m), cone = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 16), m); sh.castShadow = cone.castShadow = true; g.add(sh, cone);
    return { g, set(a, b, p = 1, col = WATER, alpha = 1) { p = clamp(p); g.visible = p > 0.01 && alpha > 0.01; if (!g.visible) return; m.color.set(col); m.emissive.set(col); m.opacity = alpha;
      const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length() * ease(p), n = d.clone().normalize(); const sl = Math.max(0.01, L - r * 6);
      sh.scale.y = sl; sh.position.copy(A).addScaledVector(n, sl / 2); sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); cone.position.copy(A).addScaledVector(n, sl + r * 3); cone.quaternion.copy(sh.quaternion); } }; }
  const arrows = { ground: arrow(0.2), pipe: arrow(0.2), air: arrow(0.2), rain: [arrow(0.08), arrow(0.08), arrow(0.08)], drain: arrow(0.26), drain2: arrow(0.26) };
  R(() => { ['ground', 'pipe', 'air', 'drain', 'drain2'].forEach((k) => arrows[k].set([0, 0, 0], [0, 0, 1], 0)); arrows.rain.forEach((a) => a.set([0, 0, 0], [0, 0, 1], 0)); });
  arrows.groundAB = [[3.2, 13.2, ZT + 0.3], [X0 + 0.4, 13.2, 3.0]];   // drawn as a rising curve feel: from the soil into the wall base
  arrows.pipeAB = [[PXc, YB - 0.4, JZ - 0.4], [LEAK.cx, YB - 0.4, LEAK.cz + 1.0]];
  arrows.airAB = [[15.2, 20, 5.2], [15.2, YB - 0.5, 6.4]];
  arrows.rainAB = [0, 1, 2].map((i) => [[WIN.x1 + 2.6 + i * 0.5, Y1 + 2.2, WIN.z1 + 3.8 - i * 0.9], [WIN.x1 + 0.1 + i * 0.25, Y1 - 0.2, WIN.z1 + 0.1 - i * 0.9]]);
  arrows.drainAB = [[X0 - 0.5, 15.2, ZT + 0.35], [-0.5, 15.2, ZT + 0.1]]; arrows.drain2AB = [[8.6, 11.2, ZT + 0.35], [8.6, 4.5, ZT + 0.1]];

  // ---- paint roller (moves along the wall at height zc)
  const rollG = add(new THREE.Group()); const rollM = std('#CFD8E2', { roughness: 0.95, emissive: new THREE.Color('#000000') });
  { const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.8, 20), rollM); rl.castShadow = true; rollG.add(rl); const frame = std('#5E6B7A', { roughness: 0.5 });
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.08), frame); cap.position.set(0.65, 0.95, 0); rollG.add(cap); const a1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.2), frame); a1.position.set(0.95, 0.75, 0.55); const a2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.6), frame); a2.rotation.y = Math.PI / 2; a2.position.set(0.7, 0.75, 1.15);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 2.4, 12), std(ORANGE, { roughness: 0.6 })); hd.rotation.x = Math.PI / 2; hd.position.set(0.45, 0.2, 1.9); hd.rotation.x = Math.PI / 2 + 0.6; rollG.add(a1, a2, hd); }
  const roller = { set(a = 0, x = 10, z = 2.5, red = 0) { rollG.visible = a > 0.01; rollG.position.copy(P(x, YB - 0.42, z)); rollG.rotation.set(0, 0, 0); rollG.scale.setScalar(Math.max(0.01, a));
      rollM.emissive.set(RED).multiplyScalar(0.8 * clamp(red)); rollM.color.set('#CFD8E2').lerp(new THREE.Color(RED), 0.5 * clamp(red)); }, pos: (x, z) => [x, YB - 0.4, z] };
  R(() => roller.set(0));

  // ---- taps (ground room right wall; outside on the plinth front) — tick anchors; bathroom tap is on the basin
  cyl(root, [XI1, 23.5, 3.6], [XI1 - 0.55, 23.5, 3.6], 0.08, metalM); cyl(root, [XI1 - 0.55, 23.5, 3.62], [XI1 - 0.55, 23.5, 3.2], 0.07, metalM);
  box(root, XI1 - 0.3, XI1 - 0.04, 23.3, 23.7, 3.75, 3.95, std(TEAL, { roughness: 0.5 }));
  const taps = { at: [[17.2, YB - 0.7, US + 4.1], [XI1 - 0.55, 23.5, 3.6]] };

  // ---- overhead tank on the bathroom roof: translucent shell, water, orange level marker on a post
  const TK = { x: 19.6, y: 25.6, r: 2.0, z0: BR + 0.6, h: 3.8 }; const tankG = add(new THREE.Group()); tankG.position.copy(P(TK.x, TK.y, TK.z0));
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(TK.r, TK.r, TK.h, 36, 1, true), new THREE.MeshStandardMaterial({ color: '#EAF2F8', roughness: 0.3, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
  shell.position.y = TK.h / 2; tankG.add(shell); const lid = new THREE.Mesh(new THREE.CylinderGeometry(TK.r + 0.08, TK.r + 0.08, 0.22, 36), std('#E6EDF2', { roughness: 0.4 })); lid.position.y = TK.h + 0.11; tankG.add(lid);
  const baseT = new THREE.Mesh(new THREE.CylinderGeometry(TK.r + 0.08, TK.r + 0.08, 0.2, 36), std('#E6EDF2', { roughness: 0.4 })); baseT.position.y = 0.1; tankG.add(baseT);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(TK.r - 0.08, TK.r - 0.08, 1, 36), new THREE.MeshStandardMaterial({ color: '#4A9BE8', roughness: 0.2, transparent: true, opacity: 0.85, emissive: new THREE.Color('#1F5B9A'), emissiveIntensity: 0.3 })); tankG.add(water);
  const markG = new THREE.Group(); tankG.add(markG); const markM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const ringMk = new THREE.Mesh(new THREE.TorusGeometry(TK.r + 0.06, 0.06, 8, 48), markM); ringMk.rotation.x = Math.PI / 2; markG.add(ringMk);
  const tri = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 3), markM); tri.rotation.z = Math.PI / 2; tri.position.set(-TK.r - 0.5, 0, 0); markG.add(tri);
  const lvlM = new THREE.MeshBasicMaterial({ color: '#BFE6FF', toneMapped: false }); const lvlRing = new THREE.Mesh(new THREE.TorusGeometry(TK.r - 0.02, 0.05, 8, 48), lvlM); lvlRing.rotation.x = Math.PI / 2; tankG.add(lvlRing);
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.6, 0.25), std('#5F6F86')); l.position.set(a * 1.3, -0.3, b * 1.3); tankG.add(l); });
  tankG.position.y += 0.6;
  const tank = { at: [TK.x, TK.y, TK.z0 + 0.6 + TK.h + 0.8], mark: [TK.x - TK.r - 0.6, TK.y, TK.z0 + 0.6 + TK.h * 0.78],
    set(a = 1, level = 0.78, mark = 0) { tankG.visible = a > 0.01; const L = Math.max(0.02, level) * (TK.h - 0.3); water.scale.y = L; water.position.y = 0.2 + L / 2; lvlRing.position.y = 0.2 + L;
      markG.visible = mark > 0.01; markG.position.y = 0.2 + 0.78 * (TK.h - 0.3); markG.scale.setScalar(Math.max(0.01, backOut(mark))); } };
  R(() => tank.set(1, 0.78, 0));

  // ---- condensation: steam curls (sprites rising in the bathroom), droplet beads on the tiles, mould specks in the ceiling corners
  const curlGeo = (() => { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(Math.sin(u * 9) * 0.32 * (1 - u * 0.3), u * 1.8, Math.cos(u * 7) * 0.08)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.07, 6, false); })();
  const steam = Array.from({ length: 9 }, (_, i) => { const s = new THREE.Mesh(curlGeo, new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, depthWrite: false, opacity: 0.7, toneMapped: false })); s.renderOrder = 3; add(s); return { s, ph: i / 9, x: BX0 + 1.6 + (i * 0.73 % 1) * (XI1 - BX0 - 3), y: 21.5 + (i * 0.37 % 1) * 5.5 }; });
  const beadGeo = new THREE.SphereGeometry(0.075, 8, 6), beadM = new THREE.MeshStandardMaterial({ color: '#E8F6FF', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.9, emissive: new THREE.Color('#6FAFE0'), emissiveIntensity: 0.25 });
  const NB = 140; const beads = new THREE.InstancedMesh(beadGeo, beadM, NB); add(beads); const BD = []; { const r = rng(21); for (let i = 0; i < NB; i++) BD.push({ x: BX0 + TW + 0.3 + r() * (BW - 0.6), z: US + 0.6 + r() * (BH - 1.2), d: r() * 0.8, s: 0.6 + r() * 0.8 }); }
  const bo = new THREE.Object3D();
  const mouldTex = canvasTex(512, 256, (x, w, h) => { const r = rng(55); for (let i = 0; i < 260; i++) { const u = r(), v = Math.pow(r(), 1.8); const px = (u < 0.5 ? u * 2 * 0.3 : 1 - (u - 0.5) * 2 * 0.3) * w, py = v * h; x.fillStyle = i % 3 ? 'rgba(28,32,28,0.9)' : 'rgba(60,70,55,0.85)'; x.beginPath(); x.arc(px, py, 2 + r() * 7 * (1 - v), 0, 7); x.fill(); } });
  const mouldFace = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.1, 2.2), new THREE.MeshBasicMaterial(decal({ map: mouldTex.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 })));
  mouldFace.position.copy(P((BX0 + TW + XI1) / 2, YB - 0.07, BR - 0.12 - 1.1)); mouldFace.renderOrder = 3; add(mouldFace);
  const cond = { steamAt: [18.5, 23, US + 5.5], beadsAt: [19.5, YB, US + 3.4], mouldAt: [BX0 + TW + 0.8, YB, BR - 0.9],
    set(steamA = 0, t = 0, bead = 0, mould = 0) {
      steam.forEach((o) => { const ph = (t * 0.22 + o.ph) % 1; o.s.visible = steamA > 0.01; o.s.material.opacity = 0.75 * clamp(steamA) * Math.sin(Math.PI * ph); o.s.position.copy(P(o.x + Math.sin(ph * 5 + o.ph * 9) * 0.4, o.y, US + 1.2 + ph * 5.2)); const sc = 0.9 + ph * 0.9; o.s.scale.set(sc, sc, sc); o.s.rotation.y = o.ph * 6; });
      beads.visible = bead > 0.01; if (beads.visible) { BD.forEach((d, i) => { const k = clamp((bead - d.d) / 0.25); bo.position.copy(P(d.x, YB - 0.1, d.z)); bo.scale.set(k * d.s, k * d.s * 1.2, k * d.s * 0.6); bo.updateMatrix(); beads.setMatrixAt(i, bo.matrix); }); beads.instanceMatrix.needsUpdate = true; }
      mouldFace.visible = mould > 0.01; mouldFace.material.opacity = clamp(mould); } };
  R(() => cond.set(0, 0, 0, 0));

  // ---- cupboard against the back wall (pulls away to show the mould behind)
  const cupG = add(new THREE.Group()); { box(cupG, MOULD.x0 - 0.1, MOULD.x1 + 0.1, YB - 1.6, YB - 0.14, DT + 0.03, 7.2, woodM); const dm = std('#B88B62', { roughness: 0.65 });
    box(cupG, MOULD.x0, (MOULD.x0 + MOULD.x1) / 2 - 0.03, YB - 1.68, YB - 1.6, DT + 0.25, 7.0, dm); box(cupG, (MOULD.x0 + MOULD.x1) / 2 + 0.03, MOULD.x1, YB - 1.68, YB - 1.6, DT + 0.25, 7.0, dm);
    [(MOULD.x0 + MOULD.x1) / 2 - 0.3, (MOULD.x0 + MOULD.x1) / 2 + 0.3].forEach((hx) => box(cupG, hx - 0.05, hx + 0.05, YB - 1.78, YB - 1.68, 3.6, 4.6, metalM)); }
  const cupboard = { at: [14, YB - 1.7, 7.4], set(pull = 0, a = 1) { cupG.visible = a > 0.01; cupG.position.copy(P(0, -2.6 * ease(pull), 0)).sub(P(0, 0, 0)); cupG.position.x = -0.9 * ease(pull); } };
  R(() => cupboard.set(0, 1));

  // ---- plastic test squares: A = droplets on the room side ("air"), B = droplets behind it ("wall")
  const sqM = new THREE.MeshStandardMaterial({ color: '#DDEFFF', roughness: 0.15, transparent: true, opacity: 0.6, depthWrite: false }); const tapeM = std('#D9C9A6', { roughness: 0.8 });
  function square(cx, cz) { const g = add(new THREE.Group()); const S = 1.5; const sq = new THREE.Mesh(new THREE.BoxGeometry(S, S, 0.03), sqM); sq.renderOrder = 4; g.add(sq);
    [[0, S / 2], [0, -S / 2]].forEach(([a, b]) => { const tp = new THREE.Mesh(new THREE.BoxGeometry(S + 0.2, 0.22, 0.05), tapeM); tp.position.set(a, b, 0.0); g.add(tp); });
    [[S / 2, 0], [-S / 2, 0]].forEach(([a, b]) => { const tp = new THREE.Mesh(new THREE.BoxGeometry(0.22, S + 0.2, 0.05), tapeM); tp.position.set(a, b, 0.005); g.add(tp); });
    const r = rng(Math.round(cx * 100)); const front = [], back = [];
    for (let i = 0; i < 16; i++) { const px = (r() - 0.5) * (S - 0.3), py = (r() - 0.5) * (S - 0.3), sc = 0.6 + r() * 0.7; const f = new THREE.Mesh(beadGeo, beadM); f.position.set(px, py, 0.08); f.userData.s = sc; g.add(f); front.push(f);
      const b = new THREE.Mesh(beadGeo, beadM); b.position.set(-px * 0.9, py * 0.9, -0.07); b.userData.s = sc; g.add(b); back.push(b); }
    const home = P(cx, YB - 0.08, cz); g.quaternion.identity();
    return { at: [cx, YB, cz], set(p = 0, side = 'none', k = 0) { p = clamp(p); g.visible = p > 0.01; g.position.copy(home).add(P(0, -3.2 * (1 - ease(p)), 0.8 * (1 - ease(p)))); g.scale.setScalar(Math.max(0.01, 0.6 + 0.4 * p));
      front.forEach((m) => { const s = side === 'front' ? clamp(k) * m.userData.s : 0; m.visible = s > 0.01; m.scale.setScalar(Math.max(0.01, s)); });
      back.forEach((m) => { const s = side === 'back' ? clamp(k) * m.userData.s : 0; m.visible = s > 0.01; m.scale.setScalar(Math.max(0.01, s)); }); } }; }
  const squares = [square(16.6, 5.4), square(18.5, 5.4)]; R(() => squares.forEach((s) => s.set(0)));

  // ---- moisture map overlay (back wall + bathroom wall): blue where the damp sits, warm sand where dry; k = 0 blue map → 1 dried
  const mc = canvasTex(Math.round(DW * 24), Math.round((BR - DT) * 24)); const mcW = mc.c.width, mcH = mc.c.height; const MH = BR - DT;
  const mapM = new THREE.MeshBasicMaterial(decal({ map: mc.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -10, polygonOffsetUnits: -10 }));
  const mapFace = new THREE.Mesh(new THREE.PlaneGeometry(DW, MH), mapM); mapFace.position.copy(P((XI0 + XI1) / 2, YB - 0.16, DT + MH / 2)); mapFace.renderOrder = 4; add(mapFace);
  let mKey = '';
  const moist = { set(a = 0, dried = 0, sweep = 1) { mapFace.visible = a > 0.01; if (!mapFace.visible) return; mapM.opacity = clamp(a); const key = Math.round(dried * 50) + '|' + Math.round(sweep * 50); if (key === mKey) return; mKey = key;
      const x = mc.x, MX = (xx) => (xx - XI0) / DW * mcW, MZ = (z) => mcH - (z - DT) / MH * mcH; x.clearRect(0, 0, mcW, mcH);
      x.fillStyle = 'rgba(236,214,170,0.7)'; x.fillRect(0, 0, mcW * sweep, mcH);
      const wet = new THREE.Color('#2F7FD6').lerp(new THREE.Color('#E9D3A6'), clamp(dried)); const ws = '#' + wet.getHexString();
      const spot = (cx, cz, rx, rz) => { x.save(); x.translate(MX(cx), MZ(cz)); x.scale(1, rz / rx); const g = x.createRadialGradient(0, 0, 0, 0, 0, rx / DW * mcW); g.addColorStop(0, ws + 'FF'); g.addColorStop(0.6, ws + 'CC'); g.addColorStop(1, ws + '00'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx / DW * mcW, 0, 7); x.fill(); x.restore(); };
      x.save(); x.beginPath(); x.rect(0, 0, mcW * sweep, mcH); x.clip();
      for (let xx = XI0 + 0.5; xx < XI1; xx += 1.6) spot(xx, DT + 1.3, 1.6, 1.7);       // rising band
      spot(LEAK.cx, LEAK.cz + 0.6, 2.6, 3.0); spot(WIN.x1 + 0.3, WIN.z0 - 0.8, 1.2, 1.3);   // leak + window
      spot(14, 4.2, 1.8, 2.6); spot(18.6, US + 4.6, 4.2, 3.6); spot(BX0 + 1.5, BR - 1.0, 1.6, 1.2); spot(XI1 - 1, BR - 1.0, 1.6, 1.2);   // cupboard · bathroom wall + corners
      x.restore(); x.clearRect(MX(WIN.x0), MZ(WIN.z1), (WIN.x1 - WIN.x0) / DW * mcW, (WIN.z1 - WIN.z0) / MH * mcH); x.clearRect(0, MZ(US + 0.05), mcW, (US + 0.05 - CL + 0.02) / MH * mcH); x.clearRect(0, MZ(BR), (BX0 + TW - XI0) / DW * mcW, (BR - US) / MH * mcH);
      mc.t.needsUpdate = true; } };
  R(() => moist.set(0));

  // ---- fixes: injection dots along the wall base, sealant bead around the window frame
  const injM = new THREE.MeshStandardMaterial({ color: TEAL, roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 }); const INJ = [];
  for (let xx = XI0 + 0.6; xx < XI1 - 0.3; xx += 1.05) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), injM); m.position.copy(P(xx, YB - 0.08, DT + 0.75)); add(m); INJ.push({ m, xx }); }
  for (let yy = Y0 + 0.8; yy < YB - 0.3; yy += 1.05) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), injM); m.position.copy(P(XI0 + 0.08, yy, DT + 0.75)); add(m); INJ.push({ m, xx: XI0 - (yy - Y0) * 0.01 - 0.001 }); }
  const injection = { at: [12, YB, DT + 0.75], set(p = 0) { INJ.forEach((d) => { const u = d.xx < XI0 ? 0 : (d.xx - XI0) / DW; const k = clamp(p * 1.25 - u); d.m.visible = k > 0.01; d.m.scale.setScalar(Math.max(0.01, backOut(k))); }); } };
  R(() => injection.set(0));
  const sealM = new THREE.MeshStandardMaterial({ color: TEAL, roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.45 }); const SE = [];
  { const o = WF + 0.08; const segs = [[[WIN.x0 - o, WIN.z1 + o], [WIN.x1 + o, WIN.z1 + o]], [[WIN.x1 + o, WIN.z1 + o], [WIN.x1 + o, WIN.z0 - o]], [[WIN.x1 + o, WIN.z0 - o], [WIN.x0 - o, WIN.z0 - o]], [[WIN.x0 - o, WIN.z0 - o], [WIN.x0 - o, WIN.z1 + o]]];
    segs.forEach(([a, b]) => { const m = cyl(root, [a[0], YB - 0.12, a[1]], [b[0], YB - 0.12, b[1]], 0.1, sealM, 8); SE.push({ m, a, b }); }); }
  const seal = { at: [WIN.x1 + 0.4, YB, WIN.z1 + 0.4], set(p = 0) { SE.forEach((s, i) => { const k = clamp(p * 4 - i); s.m.visible = k > 0.01; const A = P(s.a[0], YB - 0.12, s.a[1]), B = P(s.b[0], YB - 0.12, s.b[1]);
      s.m.scale.set(1, Math.max(0.01, k), 1); s.m.position.copy(A).lerp(B, k / 2); }); } };
  R(() => seal.set(0));

  // ---- checklist board (close): four lines, teal ticks with n (0..4)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? ZT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? ZT; const b = { top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw, g,
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(1, Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  const CHECK = ['find the type', 'fix the water', 'let it dry', 'then paint'];
  const checklist = board(15, 4.2, 0, 7.4, 5.4, 0.8, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 112); x.fillStyle = '#fff'; inter(x, 46); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DAMP WALL · IN ORDER', w / 2, 58);
    CHECK.forEach((s, i) => { const y = 180 + i * 104, k = clamp(n - i); x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(54, y - 30, 60, 60); x.fillStyle = k > 0.5 ? '#1B2A3C' : '#6E6A64'; corm(x, 62); x.textAlign = 'left'; x.fillText(s, 150, y + 2);
      if (k > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); x.moveTo(62, y); x.lineTo(62 + 18 * a, y + 18 * a); if (b > 0) x.lineTo(80 + 34 * b, y + 18 - 46 * b); x.stroke(); } }); }, { frame: '#BFE3DE' });
  checklist.redraw('n0', 0);

  // ---- cameras (plan-foot targets)
  const cams = {
    wide: { s: 16, s0: 15, yaw: -0.38, pitch: 1.1, tx: 1060, ty: 600, fx: 15, fy: 20, fz: 8 },
    room: { s: 55, s0: 30, yaw: -0.12, pitch: 1.36, tx: 1100, ty: 560, fx: 15, fy: 24, fz: 4.6 },
    wallL: { s: 75, s0: 42, yaw: -0.08, pitch: 1.42, tx: 1120, ty: 600, fx: 11, fy: 27, fz: 3.2 },
    plinth: { s: 90, s0: 66, yaw: 0.55, pitch: 1.3, tx: 1150, ty: 600, fx: 5.4, fy: 14.5, fz: 0.4 },
    leak: { s: 85, s0: 40, yaw: 0.12, pitch: 1.42, tx: 1180, ty: 600, fx: 19.8, fy: 27, fz: 4.8 },
    upstairs: { s: 50, s0: 30, yaw: 0.16, pitch: 1.22, tx: 1150, ty: 600, fx: 18.5, fy: 24, fz: 13.5 },
    tank: { s: 60, s0: 34, yaw: 0.25, pitch: 1.12, tx: 1150, ty: 640, fx: 19.6, fy: 25.6, fz: 19.5 },
    bath: { s: 75, s0: 44, yaw: 0.08, pitch: 1.42, tx: 1150, ty: 560, fx: 18.8, fy: 26, fz: US + 4.2 },
    test: { s: 110, s0: 56, yaw: -0.05, pitch: 1.44, tx: 1150, ty: 600, fx: 17.0, fy: 27, fz: 4.8 },
    section: { s: 34, s0: 22, yaw: -0.1, pitch: 1.36, tx: 1080, ty: 580, fx: 15, fy: 24, fz: 9.0 },
    check: { s: 70, s0: 40, yaw: 0.0, pitch: 1.3, tx: 1180, ty: 560, fx: 15, fy: 4.2, fz: 2.5 } };

  const F = { root, front, outside, dpc, wall, blisters, salt, pipe, arrows, roller, taps, tank, cond, cupboard, squares, moist, injection, seal, fan, checklist,
    cams, at: { ZT, PT, DT, CL, US, BR, X0, X1, Y0, Y1, YB, XI0, XI1, WIN, LEAK, BX0, BY0 }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
