// Y07 site kit: a G+1 house UNDER CONSTRUCTION on a 30×40 plot, in clean stylised stages, for "10 mistakes during house construction".
// Stages: soil test pit + strata column, drawings (table roll + pinned sleeve), footings (+ one that shrinks red), plinth beam,
// damp-proof layer, red rising damp, column rebar cages + slab rebar grid with cover blocks, columns, formwork + props, slab pour,
// curing water, brick walls, services (blue pipes / yellow conduits), a red chase (wall broken later), stacked vs misaligned
// bathrooms, plaster, an open-top bathroom mock-up for finishes (tiles, lifted tiles, paint bubbles, pooled water), the upper
// storey and the finished house. Every set(...) is a pure function of its inputs (renders are per-frame, out of order).
//
// Coordinates: plan feet like house.js — x across (left→right seen from the road), y depth (0 = road side), z height above the
// plot top. Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0). Inside the root a plan point
// (x, y, z) is local (x, z, −y) — anything a chapter adds under S.root must use that convention (or add to the scene with W/WL).
// Levels (ft): footing top 0.6, plinth beam 1.5–2.4 (DPC on top), ground floor 2.4, ground slab 12.4–13.2, first floor 13.2,
// roof slab 23.2–24.0, parapet to 26. Footprint x 3.1..26.9, y 6.1..33.9 (columns on x {3.5, 15, 26.5} × y {6.5, 20, 33.5}).
import * as THREE from 'three';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const seg = (p, a, b) => clamp((p - a) / (b - a));
const stag = (p, i, n, spread = 0.6) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }
function bar(a, b, r, m) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 6), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; return me; }
// a group whose scale.y grows from a base height z (children are placed in absolute plan coords)
function riser(z) { const outer = new THREE.Group(), inner = new THREE.Group(); outer.position.y = z; inner.position.y = -z; outer.add(inner); return { outer, inner }; }

const brickTex = (() => { let t = null; return () => t || (t = canvasTex(256, 256, (x, w, h) => {
  x.fillStyle = '#E8D9C4'; x.fillRect(0, 0, w, h); const r = rng(11); const bh = h / 8, bw = w / 4;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const ox = (j % 2) * bw / 2; const v = 0.86 + r() * 0.18;
    x.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(112 * v)},${Math.round(78 * v)})`; x.fillRect(i * bw + ox + 3, j * bh + 3, bw - 6, bh - 6); } })); })();
function brickMat(len, hgt) { const t = brickTex().clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, len / 4), Math.max(1, hgt / 2.6)); return std('#FFFFFF', { map: t, roughness: 0.92 }); }
const planTex = () => canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#F3F6FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 3;
  x.strokeRect(40, 40, w - 80, h - 80); [[40, 180, 260, 180], [260, 40, 260, 344], [260, 220, 472, 220], [150, 180, 150, 344]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(47,93,138,0.6)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(60 + i * 30, 360); x.lineTo(60 + i * 30, 372); x.stroke(); }
  x.fillStyle = '#2F5D8A'; [[40, 40], [260, 40], [472, 40], [40, 344], [260, 344], [472, 344], [40, 180], [472, 220]].forEach(([a, b]) => x.fillRect(a - 7, b - 7, 14, 14)); });
const dampTex = () => canvasTex(256, 256, (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, 'rgba(217,58,43,0.85)'); g.addColorStop(0.7, 'rgba(217,58,43,0.45)'); g.addColorStop(1, 'rgba(217,58,43,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.55)'; const r = rng(3); for (let i = 0; i < 60; i++) { x.beginPath(); x.arc(r() * w, h * (0.4 + r() * 0.55), 2 + r() * 4, 0, 7); x.fill(); } });
const tileTex = () => canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#C9D9DC'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8FA7AD'; x.lineWidth = 4;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 4); x.lineTo(w, i * h / 4); x.stroke(); } });

export function buildSite(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const GF = 2.4, S1 = 12.4, S1T = 13.2, FF = 13.2, S2 = 23.2, S2T = 24.0, PAR = 26;
  const CX = [3.5, 15, 26.5], CY = [6.5, 20, 33.5], X0 = 3.1, X1 = 26.9, Y0 = 6.1, Y1 = 33.9, WT = 0.75;
  const concM = std('#C9BBA8', { roughness: 0.95 }), wetConc = std('#9D9184', { roughness: 0.4 }), soilM = std('#A0703F'), steelM = std('#5C4A40', { roughness: 0.5, metalness: 0.4 });
  const plyM = std('#C99A5B', { roughness: 0.8 }), propM = std('#8A6A45'), plasterM = std(opts.wall ?? '#F2E8DA', { roughness: 0.9 }), RED = new THREE.Color('#D93A2B');
  const pieces = {};
  const vis = (g, p) => { g.visible = p > 0.005; };

  // ---- 1 soil test pit (front-left corner) + strata column beside it
  const pitG = new THREE.Group(); root.add(pitG);
  const pitFloor = boxAt(3.2, 6.2, 1.2, 4.2, 0.01, 0.05, std('#4E3622', { roughness: 1 })); pitG.add(pitFloor);
  const pitRim = [boxAt(3.0, 6.4, 1.0, 1.2, 0, 0.12, soilM), boxAt(3.0, 6.4, 4.2, 4.4, 0, 0.12, soilM), boxAt(3.0, 3.2, 1.0, 4.4, 0, 0.12, soilM), boxAt(6.2, 6.4, 1.0, 4.4, 0, 0.12, soilM)]; pitRim.forEach((m) => pitG.add(m));
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), soilM); mound.scale.set(1.3, 0.7, 1); mound.position.copy(P(8.0, 3.0, 0)); mound.castShadow = true; pitG.add(mound);
  const pit = { pos: [4.7, 2.7], set(p) { p = clamp(p); vis(pitG, p); const e = easeOut(p); pitFloor.material.opacity = 1; pitG.scale.set(1, 1, 1); pitFloor.scale.set(e, 1, e); mound.scale.set(1.3 * e, 0.7 * e, e); pitRim.forEach((m) => (m.scale.y = e)); } };
  const soilG = new THREE.Group(); root.add(soilG); const strata = [['#C9A36B', 1.2], ['#A0703F', 1.1], ['#7E5A3A', 1.0], ['#8E8C84', 1.0]]; let z = 0; const strataM = [];
  const soilPivot = riser(0); soilG.add(soilPivot.outer);
  strata.forEach(([c, hgt]) => { const m = boxAt(9.6, 11.4, 1.2, 3.0, z, z + hgt, std(c, { roughness: 1 })); soilPivot.inner.add(m); strataM.push(m); z += hgt; });
  const soil = { pos: [10.5, 2.1], top: z, set(p) { p = clamp(p); vis(soilG, p); soilPivot.outer.scale.y = Math.max(0.001, easeOut(p)); } };

  // ---- 2 drawings: table with an unrolling sheet (front-right), and a sleeve pinned on a board
  const drawG = new THREE.Group(); root.add(drawG); const woodM = std('#8C6A4A', { roughness: 0.7 });
  drawG.add(boxAt(21.5, 26.5, 1.4, 4.0, 2.9, 3.1, woodM)); [[21.8, 1.7], [26.2, 1.7], [21.8, 3.7], [26.2, 3.7]].forEach(([x, y]) => drawG.add(boxAt(x - 0.1, x + 0.1, y - 0.1, y + 0.1, 0, 2.9, woodM)));
  const sheetM = new THREE.MeshStandardMaterial({ map: planTex(), roughness: 0.8 }); const sheetPivot = new THREE.Group(); sheetPivot.position.copy(P(21.9, 2.7, 3.14)); drawG.add(sheetPivot);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.3), sheetM); sheet.rotation.x = -Math.PI / 2; sheet.position.x = 2.1; sheet.receiveShadow = true; sheetPivot.add(sheet);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.3, 12), std('#EEF2F6')); roll.rotation.x = Math.PI / 2; roll.castShadow = true; sheetPivot.add(roll);
  const drawings = { pos: [24, 2.7], set(p) { p = clamp(p); vis(drawG, p); const e = ease(p); sheet.scale.x = Math.max(0.01, e); sheet.position.x = 2.1 * e; roll.position.set(4.2 * e, 0.16, 0); } };
  const sleeveG = new THREE.Group(); root.add(sleeveG);
  sleeveG.add(boxAt(27.6, 27.8, 4.4, 4.6, 0, 5.4, woodM)); sleeveG.add(boxAt(27.6, 27.8, 7.6, 7.8, 0, 5.4, woodM));
  const board = boxAt(27.5, 27.62, 4.3, 7.9, 2.4, 5.2, woodM); sleeveG.add(board);
  const pinned = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshStandardMaterial({ map: planTex(), roughness: 0.8 })); pinned.position.copy(P(27.45, 6.1, 3.8)); pinned.rotation.y = -Math.PI / 2; sleeveG.add(pinned);
  const film = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.05, transparent: true, opacity: 0.28 })); film.position.copy(P(27.4, 6.1, 3.8)); film.rotation.y = -Math.PI / 2; sleeveG.add(film);
  const sleeve = { pos: [27.4, 6.1, 3.8], set(p) { p = clamp(p); vis(sleeveG, p); const e = easeOut(p); sleeveG.position.y = -3 * (1 - e); } };

  // ---- 3 footings (9) with pedestals; one can shrink red
  const footG = new THREE.Group(); root.add(footG); const foots = [];
  CY.forEach((y) => CX.forEach((x) => { const m = std('#BFB2A0', { roughness: 0.95 }); const g = new THREE.Group(); g.position.copy(P(x, y, 0)); footG.add(g);
    const pad = boxAt(-2, 2, -2, 2, 0, 0.6, m); const ped = boxAt(-0.55, 0.55, -0.55, 0.55, 0.6, 1.5, m); g.add(pad, ped); foots.push({ g, m, x, y, base: new THREE.Color('#BFB2A0'), a: 0 }); }));
  const footings = { pos: foots.map((f) => [f.x, f.y]), list: foots, p: 0,
    set(p) { footings.p = clamp(p); vis(footG, footings.p); foots.forEach((f, i) => { const k = easeOut(stag(footings.p, i, foots.length, 0.6)); f.g.visible = k > 0.01; const s = 1 - 0.38 * f.a; f.g.scale.set(s, Math.max(0.001, k) * (1 - 0.3 * f.a), s); }); },
    shrink(i, a) { const f = foots[i]; if (!f) return; f.a = clamp(a); f.m.color.copy(f.base).lerp(RED, 0.75 * f.a); footings.set(footings.p); } };

  // ---- plinth beam ring + mid beams, DPC on top, rising damp (low wall section with red creep)
  const plG = riser(1.5); root.add(plG.outer); const plM = std('#B8AA96', { roughness: 0.95 });
  [[X0, X1, Y0, Y0 + 0.9], [X0, X1, Y1 - 0.9, Y1], [X0, X0 + 0.9, Y0, Y1], [X1 - 0.9, X1, Y0, Y1], [X0, X1, 19.55, 20.45], [14.55, 15.45, Y0, Y1]].forEach(([a, b, c, d]) => plG.inner.add(boxAt(a, b, c, d, 1.5, GF, plM)));
  const fillM = std('#D8C7AE', { roughness: 1 }); const fill = boxAt(X0 + 0.3, X1 - 0.3, Y0 + 0.3, Y1 - 0.3, 1.5, GF - 0.05, fillM); plG.inner.add(fill);
  const plinth = { z: [1.5, GF], set(p) { p = clamp(p); vis(plG.outer, p); plG.outer.scale.y = Math.max(0.001, easeOut(p)); } };
  const dpcG = new THREE.Group(); root.add(dpcG); const dpcM = std('#4A4038', { roughness: 0.35 });
  [[X0, X1, Y0, Y0 + 0.9], [X0, X1, Y1 - 0.9, Y1], [X0, X0 + 0.9, Y0, Y1], [X1 - 0.9, X1, Y0, Y1]].forEach(([a, b, c, d]) => dpcG.add(boxAt(a - 0.05, b + 0.05, c - 0.05, d + 0.05, GF - 0.02, GF + 0.05, dpcM)));
  const dpc = { set(p) { p = clamp(p); vis(dpcG, p); dpcG.scale.set(1, 1, 1); dpcG.children.forEach((m) => (m.scale.x = Math.max(0.001, easeOut(p)))); } };
  const dampG = new THREE.Group(); root.add(dampG); const dwall = boxAt(4.0, 12.8, 5.95, 6.85, GF, 7.2, brickMat(8.8, 4.8)); dampG.add(dwall);
  const dampM = new THREE.MeshBasicMaterial({ map: dampTex(), transparent: true, depthWrite: false, toneMapped: false }); const dampPivot = new THREE.Group(); dampPivot.position.copy(P(8.4, 5.9, GF)); dampG.add(dampPivot);
  const dampPlane = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 4.6), dampM); dampPlane.position.y = 2.3; dampPlane.renderOrder = 4; dampPivot.add(dampPlane);
  const damp = { pos: [8.4, 5.9, 4.5], set(p, wall = 1) { p = clamp(p); vis(dampG, p); dwall.visible = wall > 0.5; dampPivot.scale.y = Math.max(0.001, easeOut(p)); } };

  // ---- columns: rebar cages first, then concrete; slab rebar grid with cover blocks; formwork; slab; curing
  const cageG = new THREE.Group(); root.add(cageG); const cages = [];
  CY.forEach((y) => CX.forEach((x) => { const g = riser(GF); cageG.add(g.outer); [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(([dx, dy]) => g.inner.add(bar([x + dx, y + dy, GF - 0.9], [x + dx, y + dy, S1T + 0.6], 0.05, steelM)));
    for (let k = 0; k < 9; k++) { const zz = GF + 0.6 + k * 1.2; [[-0.33, -0.33, 0.33, -0.33], [0.33, -0.33, 0.33, 0.33], [0.33, 0.33, -0.33, 0.33], [-0.33, 0.33, -0.33, -0.33]].forEach(([a, b, c, d]) => g.inner.add(bar([x + a, y + b, zz], [x + c, y + d, zz], 0.025, steelM))); }
    cages.push(g); }));
  const gridG = new THREE.Group(); root.add(gridG); const gridBars = [];
  for (let x = X0 + 0.6; x <= X1 - 0.5; x += 1.5) gridBars.push(bar([x, Y0 + 0.4, S1 + 0.25], [x, Y1 - 0.4, S1 + 0.25], 0.04, steelM));
  for (let y = Y0 + 0.6; y <= Y1 - 0.5; y += 1.5) gridBars.push(bar([X0 + 0.4, y, S1 + 0.33], [X1 - 0.4, y, S1 + 0.33], 0.04, steelM));
  gridBars.forEach((b) => gridG.add(b)); const coverM = std('#E7DED0'); const covers = [];
  for (let x = X0 + 3; x < X1; x += 6) for (let y = Y0 + 3; y < Y1; y += 6) { const c = boxAt(x - 0.18, x + 0.18, y - 0.18, y + 0.18, S1 + 0.02, S1 + 0.22, coverM); gridG.add(c); covers.push(c); }
  const steel = { gridCentre: [15, 20, S1 + 0.3], cagePos: [CX[0], CY[0]], set(p, cols = 1, grid = 1) { p = clamp(p); const pc = p * cols, pg = p * grid; vis(cageG, pc); cages.forEach((g, i) => { const k = easeOut(stag(pc, i, cages.length, 0.5)); g.outer.visible = k > 0.01; g.outer.scale.y = Math.max(0.001, k); });
    vis(gridG, pg); gridBars.forEach((b, i) => (b.visible = stag(pg, i, gridBars.length, 0.7) > 0.05)); covers.forEach((c, i) => (c.visible = stag(pg, i, covers.length, 0.5) > 0.3)); } };
  const colG = new THREE.Group(); root.add(colG); const cols = [];
  CY.forEach((y) => CX.forEach((x) => { const g = riser(GF); colG.add(g.outer); g.inner.add(boxAt(x - 0.45, x + 0.45, y - 0.45, y + 0.45, GF, S1, concM)); cols.push(g); }));
  const columns = { set(p) { p = clamp(p); vis(colG, p); cols.forEach((g, i) => { const k = easeOut(stag(p, i, cols.length, 0.5)); g.outer.visible = k > 0.01; g.outer.scale.y = Math.max(0.001, k); }); } };
  const fwG = new THREE.Group(); root.add(fwG);
  const deck = boxAt(X0 - 0.2, X1 + 0.2, Y0 - 0.2, Y1 + 0.2, S1 - 0.12, S1, plyM); fwG.add(deck);
  const edges = [boxAt(X0 - 0.3, X1 + 0.3, Y0 - 0.35, Y0 - 0.2, S1, S1T + 0.15, plyM), boxAt(X0 - 0.3, X1 + 0.3, Y1 + 0.2, Y1 + 0.35, S1, S1T + 0.15, plyM), boxAt(X0 - 0.35, X0 - 0.2, Y0 - 0.3, Y1 + 0.3, S1, S1T + 0.15, plyM), boxAt(X1 + 0.2, X1 + 0.35, Y0 - 0.3, Y1 + 0.3, S1, S1T + 0.15, plyM)];
  edges.forEach((e) => fwG.add(e)); const props = [];
  for (let x = 7; x < 26; x += 4) for (let y = 10; y < 32; y += 5) { const pr = boxAt(x - 0.08, x + 0.08, y - 0.08, y + 0.08, GF, S1 - 0.12, propM); fwG.add(pr); props.push(pr); }
  const formwork = { set(p) { p = clamp(p); vis(fwG, p); const e = easeOut(p); deck.scale.set(Math.max(0.01, e), 1, Math.max(0.01, e)); edges.forEach((m) => (m.visible = p > 0.6)); props.forEach((m, i) => (m.visible = stag(p, i, props.length, 0.5) > 0.2)); } };
  const slabPivot = new THREE.Group(); slabPivot.position.copy(P(X0, 0, 0)); root.add(slabPivot); const slabM = concM.clone();
  const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, S1T - S1, Y1 - Y0), slabM); slabMesh.position.set((X1 - X0) / 2, (S1 + S1T) / 2, -(Y0 + Y1) / 2); slabMesh.castShadow = slabMesh.receiveShadow = true; slabPivot.add(slabMesh);
  const slab = { centre: [15, 20, S1T], z: [S1, S1T], set(p) { p = clamp(p); slabPivot.visible = p > 0.005; slabPivot.scale.x = Math.max(0.001, ease(p)); } };
  const wetM = new THREE.MeshStandardMaterial({ color: '#6E8FA0', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0, depthWrite: false });
  const wet = boxAt(X0, X1, Y0, Y1, S1T + 0.01, S1T + 0.04, wetM); wet.castShadow = false; wet.renderOrder = 3; root.add(wet);
  const N = 140, dropM = new THREE.MeshBasicMaterial({ color: '#BFE3F2', transparent: true, opacity: 0.85, toneMapped: false }); const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 4), dropM, N); drops.frustumCulled = false; root.add(drops);
  const dr = rng(19); const dseed = Array.from({ length: N }, () => [dr(), dr(), dr()]); const dm = new THREE.Matrix4();
  const curing = { set(t, a) { a = clamp(a); wet.visible = a > 0.01; wetM.opacity = 0.55 * a; slabM.color.set('#C9BBA8').lerp(new THREE.Color('#9D9184'), 0.6 * a); drops.visible = a > 0.01;
    for (let i = 0; i < N; i++) { const [u, v, ph] = dseed[i]; const k = ((t * 0.9 + ph) % 1); const x = 5 + u * 20, y = 8 + v * 24; // arcs from a hose at the slab edge
      const hx = 4, hy = 8, px = hx + (x - hx) * k, py = hy + (y - hy) * k, pz = S1T + 2.2 + 3.2 * k * (1 - k) * 2 - 2.2 * k * k;
      dm.makeTranslation(px, pz, -py); if (a < 0.01) dm.makeScale(0, 0, 0); drops.setMatrixAt(i, dm); } drops.instanceMatrix.needsUpdate = true; } };

  // ---- walls (ground floor) with openings
  function wallX(g, x0, x1, y, z0, z1, ops) { const add = (a, b, c, d) => { if (b - a > 0.05 && d - c > 0.05) g.add(boxAt(a, b, y - WT / 2, y + WT / 2, c, d, brickMat(b - a, d - c))); }; let cur = x0;
    ops.slice().sort((a, b) => a[0] - b[0]).forEach(([a, b, zb, zt]) => { add(cur, a, z0, z1); add(a, b, z0, zb); add(a, b, zt, z1); cur = b; }); add(cur, x1, z0, z1); }
  function wallY(g, y0, y1, x, z0, z1, ops) { const add = (a, b, c, d) => { if (b - a > 0.05 && d - c > 0.05) g.add(boxAt(x - WT / 2, x + WT / 2, a, b, c, d, brickMat(b - a, d - c))); }; let cur = y0;
    ops.slice().sort((a, b) => a[0] - b[0]).forEach(([a, b, zb, zt]) => { add(cur, a, z0, z1); add(a, b, z0, zb); add(a, b, zt, z1); cur = b; }); add(cur, y1, z0, z1); }
  const OPS_F = [[6, 10, GF + 3, GF + 7], [13.2, 16.8, GF, GF + 7], [20, 24, GF + 3, GF + 7]], OPS_S = [[11, 15, GF + 3, GF + 7]];
  const wG = riser(GF); root.add(wG.outer);
  wallX(wG.inner, X0, X1, 6.5, GF, S1, OPS_F); wallX(wG.inner, X0, X1, 33.5, GF, S1, [[8, 12, GF + 3, GF + 7]]); wallY(wG.inner, Y0, Y1, 3.5, GF, S1, OPS_S); wallY(wG.inner, Y0, Y1, 26.5, GF, S1, [[24, 28, GF + 3, GF + 7]]);
  const walls = { set(p) { p = clamp(p); vis(wG.outer, p); wG.outer.scale.y = Math.max(0.001, easeOut(p)); } };

  // ---- services before plaster (on the outer faces of the front + right walls so they read from outside), chase, bathrooms
  const svcG = new THREE.Group(); root.add(svcG); const blueM = std('#3B7FC4', { roughness: 0.4, emissive: new THREE.Color('#1D4E86'), emissiveIntensity: 0.25 }), yelM = std('#F2C230', { roughness: 0.5, emissive: new THREE.Color('#8A6A00'), emissiveIntensity: 0.25 });
  const runs = [[[27.0, 12, GF + 0.6], [27.0, 12, S1 - 0.4], blueM], [[27.0, 12, GF + 0.6], [27.0, 30, GF + 0.6], blueM], [[27.0, 30, GF + 0.6], [27.0, 30, S1 - 0.4], blueM],
    [[11.2, 6.0, GF + 4.2], [11.2, 6.0, S1 - 0.3], yelM], [[11.2, 6.0, GF + 4.2], [12.4, 6.0, GF + 4.2], yelM], [[18.0, 6.0, GF + 1.2], [18.0, 6.0, S1 - 0.3], yelM], [[25.0, 6.0, GF + 4.5], [25.0, 6.0, S1 - 0.3], yelM]];
  const runMeshes = runs.map(([a, b, m]) => { const g = new THREE.Group(); const me = bar(a, b, 0.14, m); g.add(me); svcG.add(g); return { g, me, a: P(...a), b: P(...b) }; });
  const boxes = [[12.4, 6.0, GF + 4.2], [25.0, 6.0, GF + 4.5], [18.0, 6.0, GF + 1.2]].map(([x, y, zz]) => { const b = boxAt(x - 0.3, x + 0.3, y - 0.12, y + 0.02, zz - 0.3, zz + 0.3, std('#F7F1E6')); svcG.add(b); return b; });
  const services = { set(p) { p = clamp(p); vis(svcG, p); runMeshes.forEach((r, i) => { const k = easeOut(stag(p, i, runMeshes.length, 0.55)); r.me.visible = k > 0.01; const d = r.b.clone().sub(r.a);
    r.me.scale.y = Math.max(0.001, k); r.me.position.copy(r.a).addScaledVector(d, 0.5 * k); }); boxes.forEach((b) => (b.visible = p > 0.8)); } };
  const chaseG = new THREE.Group(); root.add(chaseG); const chaseM = std('#D93A2B', { roughness: 0.9, emissive: new THREE.Color('#7A1A10'), emissiveIntensity: 0.35 });
  const chaseCore = boxAt(20.5, 23.5, 5.9, 6.0, GF + 2.2, GF + 6.8, chaseM); chaseG.add(chaseCore); const chips = []; const cr = rng(41);
  for (let i = 0; i < 14; i++) { const x = 20.4 + cr() * 3.2, zz = GF + 2 + cr() * 5; const c = boxAt(x - 0.2, x + 0.2, 5.7, 5.9, zz - 0.15, zz + 0.15, chaseM); c.rotation.z = cr() * 3; chaseG.add(c); chips.push(c); }
  const chasePipe = bar([22, 5.85, GF + 0.6], [22, 5.85, S1 - 0.6], 0.12, blueM); chaseG.add(chasePipe);
  const chase = { pos: [22, 5.9, GF + 4.5], set(p) { p = clamp(p); vis(chaseG, p); const e = easeOut(p); chaseCore.scale.set(Math.max(0.01, e), 1, 1); chips.forEach((c, i) => (c.visible = stag(p, i, chips.length, 0.6) > 0.2)); chasePipe.visible = p > 0.5; } };
  const podM = std('#BFD6DA', { roughness: 0.6, transparent: true, opacity: 0.85 }), podBad = std('#E6A79C', { roughness: 0.6, transparent: true, opacity: 0.85 });
  const bathG = new THREE.Group(); root.add(bathG); const podA = boxAt(21.5, 26.0, 28.5, 33.0, GF + 0.1, GF + 8.6, podM), podB = boxAt(21.5, 26.0, 28.5, 33.0, FF + 0.1, FF + 8.6, podM); bathG.add(podA, podB);
  const stack = bar([25.4, 30.75, GF - 1.5], [25.4, 30.75, FF + 8.2], 0.2, blueM); bathG.add(stack);
  const stackedBaths = { pos: [23.75, 30.75], set(p) { p = clamp(p); vis(bathG, p); const e = easeOut(p); podA.scale.y = Math.max(0.001, e); podB.scale.y = Math.max(0.001, stag(p, 1, 2, 0.5)); stack.visible = p > 0.6; } };
  const badG = new THREE.Group(); root.add(badG); const podC = boxAt(4.5, 9.0, 28.5, 33.0, FF + 0.1, FF + 8.6, podBad); badG.add(podC);
  const badPipe = [bar([8.6, 30.75, FF - 0.1], [25.4, 30.75, FF - 0.1], 0.2, std('#D93A2B', { emissive: new THREE.Color('#7A1A10'), emissiveIntensity: 0.3 })), bar([25.4, 30.75, FF - 0.1], [25.4, 30.75, GF - 1.5], 0.2, blueM)];
  badPipe.forEach((b) => badG.add(b));
  const misalignedBaths = { pos: [6.75, 30.75], set(p) { p = clamp(p); vis(badG, p); podC.scale.y = Math.max(0.001, easeOut(p)); badPipe[0].visible = p > 0.5; badPipe[1].visible = p > 0.5; } };

  // ---- plaster over the ground-floor walls (slightly proud), finishes in an open-top bathroom mock-up at the front right
  const plG2 = riser(GF); root.add(plG2.outer);
  [[X0 - 0.1, X1 + 0.1, 6.5 - WT / 2 - 0.06, 6.5 + WT / 2 + 0.06, OPS_F, 'x'], [X0 - 0.1, X1 + 0.1, 33.5 - WT / 2 - 0.06, 33.5 + WT / 2 + 0.06, [[8, 12, GF + 3, GF + 7]], 'x']].forEach(([a, b, c, d, ops]) => {
    let cur = a; const add = (x0, x1, z0, z1) => { if (x1 - x0 > 0.05 && z1 - z0 > 0.05) plG2.inner.add(boxAt(x0, x1, c, d, z0, z1, plasterM)); };
    // plaster wraps 0.05 ft into each opening: no shared faces with the brick jambs (that caused flicker)
    const E = 0.05; ops.slice().sort((p, q) => p[0] - q[0]).map(([oa, ob, zb, zt]) => [oa + E, ob - E, zb + E, zt - E]).forEach(([oa, ob, zb, zt]) => { add(cur, oa, GF, S1); add(oa, ob, GF, zb); add(oa, ob, zt, S1); cur = ob; }); add(cur, b, GF, S1); });
  [[3.5, OPS_S], [26.5, [[24, 28, GF + 3, GF + 7]]]].forEach(([x, ops]) => { let cur = Y0 - 0.1; const add = (y0, y1, z0, z1) => { if (y1 - y0 > 0.05 && z1 - z0 > 0.05) plG2.inner.add(boxAt(x - WT / 2 - 0.06, x + WT / 2 + 0.06, y0, y1, z0, z1, plasterM)); };
    ops.map(([oa, ob, zb, zt]) => [oa + 0.05, ob - 0.05, zb + 0.05, zt - 0.05]).forEach(([oa, ob, zb, zt]) => { add(cur, oa, GF, S1); add(oa, ob, GF, zb); add(oa, ob, zt, S1); cur = ob; }); add(cur, Y1 + 0.1, GF, S1); });
  const plaster = { set(p) { p = clamp(p); vis(plG2.outer, p); plG2.outer.scale.y = Math.max(0.001, easeOut(p)); } };
  // open-top bathroom mock-up (front-left of the plot, low walls) for the finishing mistakes
  const mock = new THREE.Group(); root.add(mock); const MX0 = 7.5, MX1 = 13.0, MY0 = 0.6, MY1 = 5.0, MZ = 0.25;
  mock.add(boxAt(MX0, MX1, MY0, MY1, 0, MZ, std('#D8CBB8'))); const lowW = std('#EDE4D6');
  [[MX0, MX1, MY1 - 0.35, MY1], [MX0, MX0 + 0.35, MY0, MY1], [MX1 - 0.35, MX1, MY0, MY1]].forEach(([a, b, c, d]) => mock.add(boxAt(a, b, c, d, MZ, MZ + 3.2, lowW)));
  const tileM = new THREE.MeshStandardMaterial({ map: tileTex(), roughness: 0.25 }); tileM.map.wrapS = tileM.map.wrapT = THREE.RepeatWrapping; tileM.map.repeat.set(2, 2);
  const tileG = new THREE.Group(); mock.add(tileG); const tilesArr = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x0 = MX0 + 0.35 + i * 1.0, y0 = MY0 + 0.1 + j * 1.0; const t = boxAt(x0 + 0.03, x0 + 0.97, y0 + 0.03, y0 + 0.97, MZ, MZ + 0.08, tileM); tileG.add(t); tilesArr.push({ t, i, j, base: t.position.clone() }); }
  const drainM = std('#6E6A66', { roughness: 0.4 }); const drain = boxAt(MX0 + 4.2, MX0 + 4.7, MY0 + 3.2, MY0 + 3.7, MZ + 0.08, MZ + 0.11, drainM); mock.add(drain);
  const tiles = { pos: [(MX0 + MX1) / 2, (MY0 + MY1) / 2, MZ], drain: [MX0 + 4.45, MY0 + 3.45], set(p) { p = clamp(p); vis(mock, p > 0 ? 1 : 0); tilesArr.forEach((o, k) => (o.t.visible = stag(p, k, tilesArr.length, 0.7) > 0.1)); } };
  const liftIdx = [6, 7, 11]; const liftRed = tileM.clone(); liftRed.color = new THREE.Color('#F2A094');
  const tilesLift = { set(p) { p = clamp(p); tilesArr.forEach((o, k) => { const on = liftIdx.includes(k) && p > 0.01; o.t.material = on ? liftRed : tileM; o.t.position.copy(o.base); o.t.rotation.set(0, 0, 0);
    if (on) { o.t.position.y += 0.25 * easeOut(p); o.t.rotation.z = 0.22 * easeOut(p) * (k % 2 ? 1 : -1); o.t.rotation.x = 0.12 * easeOut(p); } }); } };
  const bubG = new THREE.Group(); mock.add(bubG); const bubM = std('#F2A094', { roughness: 0.4, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.25 }); const bubs = []; const br = rng(23);
  for (let i = 0; i < 18; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12 + br() * 0.12, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), bubM); b.rotation.x = Math.PI / 2;
    b.position.copy(P(MX0 + 0.8 + br() * 4, MY1 - 0.36, MZ + 0.8 + br() * 2.2)); bubG.add(b); bubs.push(b); }
  const paintBubble = { pos: [(MX0 + MX1) / 2, MY1 - 0.4, MZ + 2], set(p) { p = clamp(p); vis(bubG, p); bubs.forEach((b, i) => { const k = easeOut(stag(p, i, bubs.length, 0.6)); b.scale.setScalar(Math.max(0.001, k)); }); } };
  const poolM = new THREE.MeshStandardMaterial({ color: '#7FB6D4', roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.7, depthWrite: false });
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 40), poolM); pool.rotation.x = -Math.PI / 2; pool.position.copy(P(MX0 + 1.8, MY0 + 1.6, MZ + 0.1)); pool.renderOrder = 3; mock.add(pool);
  const floorPool = { pos: [MX0 + 1.8, MY0 + 1.6], set(p) { p = clamp(p); pool.visible = p > 0.01; const s = 0.2 + 1.5 * easeOut(p); pool.scale.set(s * 1.3, s, 1); } };

  // ---- upper storey (columns, walls, roof slab, parapet) and the finished look
  const upG = riser(FF); root.add(upG.outer);
  CY.forEach((y) => CX.forEach((x) => upG.inner.add(boxAt(x - 0.45, x + 0.45, y - 0.45, y + 0.45, FF, S2, concM))));
  const OPS_U = [[6, 10, FF + 3, FF + 7], [13.5, 16.5, FF + 0.1, FF + 7.5], [20, 24, FF + 3, FF + 7]];
  wallX(upG.inner, X0, X1, 6.5, FF, S2, OPS_U); wallX(upG.inner, X0, X1, 33.5, FF, S2, [[8, 12, FF + 3, FF + 7]]); wallY(upG.inner, Y0, Y1, 3.5, FF, S2, [[11, 15, FF + 3, FF + 7]]); wallY(upG.inner, Y0, Y1, 26.5, FF, S2, [[24, 28, FF + 3, FF + 7]]);
  upG.inner.add(boxAt(X0, X1, Y0, Y1, S2, S2T, concM));
  const upper = { z: [FF, S2T], set(p) { p = clamp(p); vis(upG.outer, p); upG.outer.scale.y = Math.max(0.001, easeOut(p)); } };
  const houseG = new THREE.Group(); root.add(houseG); const paintM = std('#F4EBDD', { roughness: 0.88 }), frameM = std('#3E2C22', { roughness: 0.6 }), glassM = std('#9FB8BE', { roughness: 0.08, metalness: 0.2 }); glassM.polygonOffset = true; glassM.polygonOffsetFactor = -2; glassM.polygonOffsetUnits = -2;
  const skin = (x0, x1, y0, y1, z0, z1) => houseG.add(boxAt(x0, x1, y0, y1, z0, z1, paintM));
  [[GF, S1, OPS_F], [FF, S2, OPS_U]].forEach(([z0, z1, ops]) => { let cur = X0 - 0.12; ops.forEach(([a, b, zb, zt]) => { skin(cur, a, 6.5 - WT / 2 - 0.12, 6.5 - WT / 2 - 0.04, z0, z1); skin(a, b, 6.5 - WT / 2 - 0.12, 6.5 - WT / 2 - 0.04, z0, zb); skin(a, b, 6.5 - WT / 2 - 0.12, 6.5 - WT / 2 - 0.04, zt, z1); cur = b;
    houseG.add(boxAt(a, b, 6.5 - WT / 2 - 0.1, 6.5 - WT / 2 + 0.1, zb, zt, frameM)); houseG.add(boxAt(a + 0.2, b - 0.2, 6.5 - WT / 2 - 0.16, 6.5 - WT / 2 - 0.1, zb + 0.2, zt - 0.2, glassM)); }); skin(cur, X1 + 0.12, 6.5 - WT / 2 - 0.12, 6.5 - WT / 2 - 0.04, z0, z1); });
  [[3.5 - WT / 2 - 0.12, 3.5 - WT / 2 - 0.04], [26.5 + WT / 2 + 0.04, 26.5 + WT / 2 + 0.12]].forEach(([a, b]) => skin(a, b, Y0 - 0.12, Y1 + 0.12, GF, S2T));
  skin(X0 - 0.12, X1 + 0.12, 33.5 + WT / 2 + 0.04, 33.5 + WT / 2 + 0.12, GF, S2T);
  [[X0, X1, Y0, Y0 + 0.5], [X0, X1, Y1 - 0.5, Y1], [X0, X0 + 0.5, Y0, Y1], [X1 - 0.5, X1, Y0, Y1]].forEach(([a, b, c, d]) => houseG.add(boxAt(a, b, c, d, S2T, PAR, paintM)));
  houseG.add(boxAt(X0 - 0.15, X1 + 0.15, Y0 - 0.6, Y0 - 0.1, S1 - 0.2, S1T + 0.1, paintM));   // ground-floor slab edge band
  houseG.add(boxAt(13.3, 16.7, 6.5 - WT / 2 - 0.1, 6.5 - WT / 2 + 0.1, GF, GF + 7, std('#7A5238', { roughness: 0.6 })));   // front door
  const house = { set(p) { p = clamp(p); vis(houseG, p); houseG.traverse((o) => { if (o.isMesh) { o.material.transparent = p < 0.99; o.material.opacity = Math.max(0.001, p); } }); } };

  // ---- convenience: one progress value for the whole build (natural order)
  const STAGES = [['pit', 0.0, 0.07], ['soil', 0.02, 0.08], ['drawings', 0.06, 0.12], ['footings', 0.12, 0.22], ['plinth', 0.22, 0.29], ['dpc', 0.28, 0.32], ['steelCols', 0.32, 0.38], ['columns', 0.38, 0.44],
    ['formwork', 0.43, 0.48], ['steelGrid', 0.47, 0.52], ['slab', 0.52, 0.58], ['walls', 0.58, 0.66], ['services', 0.66, 0.72], ['plaster', 0.72, 0.78], ['tiles', 0.78, 0.84], ['upper', 0.84, 0.93], ['house', 0.93, 1.0]];
  function timelapse(u) { const g = (n) => { const s = STAGES.find((q) => q[0] === n); return seg(u, s[1], s[2]); };
    pit.set(g('pit') * (1 - seg(u, 0.12, 0.16))); soil.set(g('soil') * (1 - seg(u, 0.12, 0.16))); drawings.set(g('drawings')); sleeve.set(seg(u, 0.1, 0.14));
    footings.set(g('footings')); plinth.set(g('plinth')); dpc.set(g('dpc')); steel.set(1, g('steelCols'), g('steelGrid')); if (u > 0.58) steel.set(0); columns.set(g('columns'));
    formwork.set(g('formwork') * (1 - seg(u, 0.6, 0.64))); slab.set(g('slab')); walls.set(g('walls')); services.set(g('services') * (1 - seg(u, 0.74, 0.78))); plaster.set(g('plaster'));
    tiles.set(g('tiles')); stackedBaths.set(0); upper.set(g('upper')); house.set(g('house')); }

  function reset() { [pit, soil, drawings, sleeve, footings, plinth, dpc, columns, formwork, slab, walls, services, chase, stackedBaths, misalignedBaths, plaster, tiles, tilesLift, paintBubble, floorPool, upper, house].forEach((q) => q.set(0));
    damp.set(0); steel.set(0); curing.set(0, 0); foots.forEach((f, i) => footings.shrink(i, 0)); }
  reset();
  Object.assign(pieces, { pit, soil, drawings, sleeve, footings, plinth, dpc, damp, steel, columns, formwork, slab, curing, walls, services, chase, stackedBaths, misalignedBaths, plaster, tiles, tilesLift, paintBubble, floorPool, upper, house });
  return Object.assign({ root, W, levels: { footingTop: 0.6, plinth: [1.5, GF], ground: GF, slab1: [S1, S1T], first: FF, slab2: [S2, S2T], parapet: PAR },
    foot: [X0, Y0, X1, Y1], columnsAt: { x: CX, y: CY }, timelapse, reset }, pieces);
}
