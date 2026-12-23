// Y04 elevation kit: a CLOSED modern G+1 house whose road-facing front can take on facade ideas one by one
// (sunshades with drip edges, vertical fins, a stone/brick feature wall, a jaali screen, a balcony, a parapet coping),
// plus the "mistakes" (six-material clutter, scattered windows, rain streaks, a lifting cladding panel), night lights,
// a sun arc and deterministic rain. Every set(...) is a pure function of its inputs (frames render out of order).
//
// Coordinates: plan feet, like house.js. x = across the plot (left→right seen from the road), y = depth (0 = road side),
// z = height above the plot top. W is a house.js-style map (x, y, z) → world, i.e. world = (x − cx, z, cy − y); the house
// root is placed at W(0,0,0), so pass the W of a 30×40 plot (cx 15, cy 20). The front face of the house is the plane y = 5.
import * as THREE from 'three';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const stag = (p, i, n, spread = 0.5) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));   // staggered sub-progress
const P = (x, y, z) => new THREE.Vector3(x, z, -y);   // plan → local (root) space

function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
function boxAt(x0, x1, y0, y1, z0, z1, m) { const g = new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)); const me = new THREE.Mesh(g, m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }

// ---- procedural textures
function stoneTex(seed = 4, kind = 'stone') { const r = rng(seed); return canvasTex(512, 512, (x, w, h) => {
  if (kind === 'brick') { x.fillStyle = '#E6CDB0'; x.fillRect(0, 0, w, h); const bh = 32, bw = 96;
    for (let row = 0; row < h / bh; row++) for (let i = -1; i < w / bw + 1; i++) { const ox = (row % 2) * bw / 2; const t = r();
      x.fillStyle = `hsl(${14 + t * 10},${48 + r() * 14}%,${38 + r() * 12}%)`; x.fillRect(i * bw + ox + 3, row * bh + 3, bw - 6, bh - 6); }
    return; }
  x.fillStyle = '#C9AE8E'; x.fillRect(0, 0, w, h); let yy = 0;
  while (yy < h) { const rh = 34 + r() * 46; let xx = -r() * 60; while (xx < w) { const rw = 60 + r() * 110; const l = 52 + r() * 22;
      x.fillStyle = `hsl(${24 + r() * 14},${22 + r() * 18}%,${l}%)`; x.fillRect(xx + 3, yy + 3, rw - 6, rh - 6);
      x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(xx + 3, yy + 3, rw - 6, 4); x.fillStyle = 'rgba(60,30,10,0.12)'; x.fillRect(xx + 3, yy + rh - 7, rw - 6, 4); xx += rw; }
    yy += rh; } }); }
function jaaliAlpha() { return canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#000'; const n = 8, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const cx = i * s + s / 2, cy = j * s + s / 2;
    x.beginPath(); x.moveTo(cx, cy - s * 0.42); x.quadraticCurveTo(cx + s * 0.1, cy - s * 0.1, cx + s * 0.42, cy); x.quadraticCurveTo(cx + s * 0.1, cy + s * 0.1, cx, cy + s * 0.42);
    x.quadraticCurveTo(cx - s * 0.1, cy + s * 0.1, cx - s * 0.42, cy); x.quadraticCurveTo(cx - s * 0.1, cy - s * 0.1, cx, cy - s * 0.42); x.fill();
    x.beginPath(); x.arc(i * s, j * s, s * 0.09, 0, 7); x.fill(); } }, false); }
function streakTex() { const r = rng(11); return canvasTex(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h);
  for (let k = 0; k < 22; k++) { const cx = 8 + r() * (w - 16), len = h * (0.45 + r() * 0.55), wd = 4 + r() * 12; const g = x.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, 'rgba(48,42,38,0.95)'); g.addColorStop(0.6, 'rgba(60,54,48,0.55)'); g.addColorStop(1, 'rgba(60,54,48,0)'); x.fillStyle = g; x.fillRect(cx - wd / 2, 0, wd, len); } }); }
const PATCHES = [
  (x, w, h) => { x.fillStyle = '#B8C7CC'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8FA2A8'; x.lineWidth = 4; for (let i = 0; i <= w; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } },
  (x, w, h) => { x.fillStyle = '#A0523A'; x.fillRect(0, 0, w, h); x.fillStyle = '#7E3A28'; for (let j = 0; j < h; j += 24) for (let i = (j / 24) % 2 * 30; i < w; i += 60) x.fillRect(i, j, 56, 20); },
  (x, w, h) => { x.fillStyle = '#5E6468'; x.fillRect(0, 0, w, h); x.fillStyle = '#7C8387'; for (let i = 0; i < w; i += 40) x.fillRect(i, 0, 18, h); },
  (x, w, h) => { const r = rng(3); for (let j = 0; j < h; j += 26) for (let i = 0; i < w; i += 26) { x.fillStyle = ['#2E7D8C', '#E2B33F', '#C44F3A', '#F0EDE5'][Math.floor(r() * 4)]; x.fillRect(i + 2, j + 2, 22, 22); } },
  (x, w, h) => { x.fillStyle = '#8C6A48'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6E4F33'; x.lineWidth = 3; for (let j = 0; j < h; j += 18) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } },
  (x, w, h) => { x.fillStyle = '#D9D3C4'; x.fillRect(0, 0, w, h); x.fillStyle = '#B9AF97'; for (let i = -h; i < w; i += 36) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.lineTo(i + h + 14, 0); x.lineTo(i + 14, h); x.fill(); } },
];

/**
 * buildElevationHouse(W, opts)
 *   opts.plot      (default true)  add a 30×40 plot slab (paving + lawn) under the house
 *   opts.cladding  'stone' | 'brick' (default 'stone')
 *   opts.wall / opts.accent        initial colours (default '#F4EBDD' / '#3E2C22')
 */
export function buildElevationHouse(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const ax = W(1, 0, 0).sub(W(0, 0, 0)); root.rotation.y = -Math.atan2(ax.z, ax.x);
  const wallM = std(opts.wall || '#F4EBDD', { roughness: 0.9 }), accentM = std(opts.accent || '#3E2C22', { roughness: 0.55 }), plinthM = std('#CDBBA3', { roughness: 0.9 });
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#56656B', roughness: 0.06, metalness: 0.35, envMapIntensity: 1.6, clearcoat: 1 });
  const woodM = std('#8A5A38', { roughness: 0.6 }), slabEdgeM = std('#FBF6EE', { roughness: 0.8 }), dripM = std('#9A8C7C', { roughness: 0.8 });
  const add = (m, parent = root) => (parent.add(m), m);
  const FY = 5;   // front face plane (plan y)

  // ---- plot
  const plot = new THREE.Group(); root.add(plot);
  if (opts.plot !== false) { const pave = std('#E7D3B8', { roughness: 0.95 }), lawn = std('#B9A866', { roughness: 1 }), kerb = std('#F1E6D6', { roughness: 0.9 });
    add(boxAt(0, 30, 0, 40, -1.2, 0, pave), plot); add(boxAt(15.5, 29.4, 0.6, 4.4, 0, 0.08, lawn), plot); add(boxAt(0.6, 9.4, 0.6, 4.4, 0, 0.08, lawn), plot);
    [[0, 30, 0, 0.35], [0, 0.35, 0, 40], [29.65, 30, 0, 40], [0, 30, 39.65, 40]].forEach(([a, b, c, d]) => add(boxAt(a, b, c, d, 0, 0.35, kerb), plot)); }

  // ---- massing: main block (x 9..28), staircase bay (x 2..9, 1 ft proud, taller), plinth band, roof slab + parapet
  const ZG = 1.5, ZF = 11.5, ZR = 21.6;   // ground floor level, first floor level, roof slab bottom
  add(boxAt(9, 28, FY, 35, ZG, ZR, wallM)); add(boxAt(2, 9, FY - 1, 35, ZG, ZR + 3.6, wallM));
  add(boxAt(1.8, 28.2, FY - 1.2, 35.2, 0, ZG, plinthM)); add(boxAt(9, 28, FY - 0.5, FY, 0, ZG, plinthM));
  add(boxAt(8.6, 28.6, FY - 0.6, 35.4, ZR, ZR + 0.7, slabEdgeM));                       // roof slab with a crisp white edge
  add(boxAt(9, 28.6, FY - 0.6, FY, ZR + 0.7, ZR + 3.4, wallM)); add(boxAt(28.1, 28.6, FY - 0.6, 35.4, ZR + 0.7, ZR + 3.4, wallM)); add(boxAt(9, 28.6, 34.9, 35.4, ZR + 0.7, ZR + 3.4, wallM));
  add(boxAt(1.8, 9.2, FY - 1.2, 35.2, ZR + 3.6, ZR + 4.1, slabEdgeM));                   // staircase headroom roof
  add(boxAt(8.6, 28.6, FY - 0.62, FY - 0.55, ZF - 0.3, ZF + 0.15, slabEdgeM));            // first-floor band line
  // entrance: steps, door, canopy line
  for (let i = 0; i < 3; i++) add(boxAt(10, 14.6, FY - 1 - (3 - i) * 1.1, FY - 0.5, 0, (i + 1) * 0.5, plinthM));
  const door = new THREE.Group(); root.add(door);
  add(boxAt(10.4, 14.2, FY - 0.35, FY + 0.05, ZG, ZG + 8, accentM), door); add(boxAt(10.75, 13.85, FY - 0.42, FY - 0.3, ZG, ZG + 7.65, woodM), door);
  for (let k = 0; k < 6; k++) add(boxAt(11.0 + k * 0.5, 11.2 + k * 0.5, FY - 0.47, FY - 0.4, ZG + 0.4, ZG + 7.2, accentM), door);
  add(boxAt(13.35, 13.5, FY - 0.6, FY - 0.45, ZG + 3, ZG + 4.8, std('#C9A16A', { metalness: 0.8, roughness: 0.3 })), door);

  // ---- windows on a neat grid: columns A (x 16..20.5) and B (x 22.5..27), both floors; each window owns its sunshade + streak decal
  const sTex = streakTex(); const ch = [], st = [];
  const mkWindow = (x0, x1, z0, z1, floor, seed) => { const g = new THREE.Group(); root.add(g); const w = x1 - x0, h = z1 - z0, cx = (x0 + x1) / 2;
    const L = (x, y, z) => P(x - cx, y, z - z0);   // window-local plan offsets, origin at sill centre on the wall face
    const fr = 0.32, dp = 0.55; const box = (a, b, c, d, e, f, m) => { const me = boxAt(a, b, c, d, e, f, m); return me; };
    [[-w / 2 - fr, w / 2 + fr, h, h + fr], [-w / 2 - fr, w / 2 + fr, -fr, 0]].forEach(([a, b, e, f]) => g.add(box(a, b, FY - dp, FY, e, f, accentM)));
    [[-w / 2 - fr, -w / 2], [w / 2, w / 2 + fr]].forEach(([a, b]) => g.add(box(a, b, FY - dp, FY, 0, h, accentM)));
    g.add(box(-0.06, 0.06, FY - 0.22, FY - 0.12, 0, h, accentM)); g.add(box(-w / 2, w / 2, FY - 0.08, FY - 0.02, 0, h, glassM));
    g.add(box(-w / 2 - fr - 0.15, w / 2 + fr + 0.15, FY - dp - 0.25, FY, -fr - 0.18, -fr, slabEdgeM));   // sill
    // sunshade (chajja): deep slab + drip lip under its outer edge; grows outward from the wall
    const cj = new THREE.Group(); cj.position.copy(P(0, FY, h + fr + 0.5)); g.add(cj); const D = 2.3, cw = w / 2 + fr + 0.6;
    const slab = boxAt(-cw, cw, -D, 0, 0, 0.38, slabEdgeM); cj.add(slab); const lip = boxAt(-cw, cw, -D + 0.04, -D + 0.22, -0.18, 0, dripM); cj.add(lip);
    cj.visible = false; ch.push(cj);
    // rain streak decal under the sill
    const sm = new THREE.MeshBasicMaterial({ map: sTex, transparent: true, depthWrite: false, opacity: 0 }); const sp = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, 4.2), sm);
    const sg = new THREE.Group(); sg.position.copy(P(0, FY - 0.015, -fr - 0.2)); sg.add(sp); sp.position.y = -2.1; g.add(sg); sg.visible = false; st.push({ g: sg, m: sm });
    const r = rng(seed); const off = [(r() - 0.5) * 2.6, (r() - 0.5) * 5.5];
    const base = new THREE.Vector3().copy(P(cx, 0, z0)); g.position.copy(base);
    const win = { g, pos: base.clone(), w, h, floor, set(m) { const e = ease(m); g.position.copy(base).add(P(off[0] * e, 0, off[1] * e)); g.rotation.z = 0; } };
    return win; };
  const windows = [mkWindow(16, 20.5, ZG + 3.2, ZG + 8, 0, 21), mkWindow(22.5, 27, ZG + 3.2, ZG + 8, 0, 34), mkWindow(16, 20.5, ZF + 2.8, ZF + 7.6, 1, 47), mkWindow(22.5, 27, ZF + 2.8, ZF + 7.6, 1, 58)];
  // staircase bay: tall slot window
  const stair = new THREE.Group(); root.add(stair);
  add(boxAt(4.2, 6.8, FY - 1.55, FY - 1, ZG + 2.5, ZR + 1.8, accentM), stair); add(boxAt(4.5, 6.5, FY - 1.6, FY - 1.5, ZG + 2.8, ZR + 1.5, glassM), stair);
  [ZF - 0.3, ZF + 5].forEach((z) => add(boxAt(4.5, 6.5, FY - 1.62, FY - 1.52, z, z + 0.18, accentM), stair));

  const feat = (g, fn) => { g.visible = false; root.add(g); return { g, set: (p) => { g.visible = p > 0.005; if (g.visible) fn(clamp(p)); } }; };

  // ---- chajjas (sunshades) over every front window (+ a canopy over the entrance)
  const canopy = new THREE.Group(); canopy.position.copy(P(12.3, FY, ZG + 8.8)); root.add(canopy); canopy.add(boxAt(-3.2, 3.2, -3.4, 0, 0, 0.4, slabEdgeM)); canopy.add(boxAt(-3.2, 3.2, -3.36, -3.18, -0.2, 0, dripM)); canopy.visible = false;
  const chajjas = { g: ch, set(p) { [...ch, canopy].forEach((c, i) => { const q = easeOut(stag(p, i, ch.length + 1, 0.45)); c.visible = q > 0.005; c.scale.set(1, 1, Math.max(0.001, q)); }); } };

  // ---- vertical fins on the sunny (right-hand) bay: in front of window column B, both floors
  const finG = new THREE.Group(); const finM = std('#7B5538', { roughness: 0.55 }); const fins = [];
  for (let i = 0; i < 8; i++) { const x = 21.9 + i * 0.84; const f = new THREE.Group(); f.position.copy(P(x, FY, ZG)); const m = boxAt(-0.13, 0.13, -1.7, 0, 0, ZR - ZG, finM); f.add(m); finG.add(f); fins.push(f); }
  const finsF = feat(finG, (p) => fins.forEach((f, i) => { const q = easeOut(stag(p, i, fins.length, 0.5)); f.scale.set(1, Math.max(0.001, q), Math.max(0.001, q)); }));

  // ---- feature wall: stone (or brick) cladding over the staircase bay front, with the slot window left clear
  const cTex = stoneTex(4, opts.cladding || 'stone'); cTex.wrapS = cTex.wrapT = THREE.RepeatWrapping;
  const clM = std('#FFFFFF', { map: cTex, roughness: 0.92 }); const clG = new THREE.Group(); clG.position.copy(P(0, 0, 0));
  { const sh = new THREE.Shape(); sh.moveTo(2, 0); sh.lineTo(9, 0); sh.lineTo(9, ZR + 3.6); sh.lineTo(2, ZR + 3.6); sh.lineTo(2, 0);
    const hole = new THREE.Path(); hole.moveTo(4.2, ZG + 2.5); hole.lineTo(6.8, ZG + 2.5); hole.lineTo(6.8, ZR + 1.8); hole.lineTo(4.2, ZR + 1.8); hole.lineTo(4.2, ZG + 2.5); sh.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: false }); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 9, uv.getY(i) / 9);
    const me = new THREE.Mesh(geo, clM); me.position.set(0, 0, -(FY - 1)); me.castShadow = me.receiveShadow = true; clG.add(me); }
  const cladding = feat(clG, (p) => { const q = ease(p); clG.scale.set(1, Math.max(0.001, q), 1); });

  // ---- jaali: perforated screen in front of the upper window of column A (real holes, so the sun casts the pattern)
  const jA = jaaliAlpha(); jA.wrapS = jA.wrapT = THREE.RepeatWrapping; jA.repeat.set(1.2, 2);
  const jM = std('#E9D7BE', { alphaMap: jA, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8 });
  const jG = new THREE.Group(); const jx0 = 15.2, jx1 = 21.3, jz0 = ZF + 0.6, jz1 = ZR - 0.05, jy = FY - 2.7;
  const jPanel = new THREE.Mesh(new THREE.PlaneGeometry(jx1 - jx0, jz1 - jz0), jM); jPanel.position.copy(P((jx0 + jx1) / 2, jy, (jz0 + jz1) / 2)); jPanel.castShadow = jPanel.receiveShadow = true; jG.add(jPanel);
  jG.add(boxAt(jx0 - 0.3, jx0, jy - 0.15, jy + 0.15, jz0, jz1, accentM)); jG.add(boxAt(jx1, jx1 + 0.3, jy - 0.15, jy + 0.15, jz0, jz1, accentM)); jG.add(boxAt(jx0 - 0.3, jx1 + 0.3, jy - 0.15, jy + 0.15, jz0 - 0.3, jz0, accentM));
  jG.add(boxAt(jx0 - 0.3, jx0, jy, FY, jz1 - 0.3, jz1, accentM)); jG.add(boxAt(jx1, jx1 + 0.3, jy, FY, jz1 - 0.3, jz1, accentM));
  const jOrig = P(0, 0, jz0); const jaali = feat(jG, (p) => { const q = ease(p); jG.scale.set(1, Math.max(0.001, q), 1); jG.position.copy(jOrig).multiplyScalar(1 - q); });

  // ---- balcony over the entrance: slab projecting 4 ft, slim metal rail, glass door behind
  const bG = new THREE.Group(); const railM = std('#2E2520', { metalness: 0.6, roughness: 0.35 });
  const bSlab = new THREE.Group(); bSlab.position.copy(P(0, FY, 0)); bG.add(bSlab); bSlab.add(boxAt(9.4, 15.4, -4.2, 0, ZF - 0.45, ZF + 0.05, slabEdgeM)); bSlab.add(boxAt(9.4, 15.4, -4.16, -3.98, ZF - 0.65, ZF - 0.45, dripM));
  const rail = new THREE.Group(); rail.position.copy(P(0, FY, ZF + 0.05)); bG.add(rail);
  rail.add(boxAt(9.5, 15.3, -4.05, -3.95, 3.3, 3.45, railM)); for (let x = 9.6; x <= 15.25; x += 0.55) rail.add(boxAt(x, x + 0.06, -4.04, -3.96, 0, 3.3, railM));
  [[9.5, 9.6], [15.2, 15.3]].forEach(([a, b]) => rail.add(boxAt(a, b, -3.95, 0, 3.3, 3.45, railM)));
  const bDoor = new THREE.Group(); bG.add(bDoor); bDoor.add(boxAt(10.4, 14.4, FY - 0.45, FY, ZF, ZF + 7.6, accentM)); bDoor.add(boxAt(10.7, 14.1, FY - 0.5, FY - 0.42, ZF, ZF + 7.3, glassM)); bDoor.add(boxAt(12.36, 12.44, FY - 0.56, FY - 0.48, ZF, ZF + 7.3, accentM));
  const balcony = feat(bG, (p) => { const a = easeOut(clamp(p / 0.6)), b = easeOut(clamp((p - 0.45) / 0.55)); bSlab.scale.set(1, 1, Math.max(0.001, a)); rail.scale.set(1, Math.max(0.001, b), 1); rail.visible = b > 0.005; bDoor.visible = p > 0.15; bDoor.scale.set(1, Math.max(0.001, easeOut(clamp(p / 0.4))), 1); });

  // ---- parapet coping: sloped cap (falls back toward the roof) with a drip edge that throws water clear of the front
  const pG = new THREE.Group(); const cop = new THREE.Group(); cop.position.copy(P(18.8, FY - 0.3, ZR + 3.4)); pG.add(cop);
  { const prof = new THREE.Shape(); prof.moveTo(-0.75, 0); prof.lineTo(0.75, 0); prof.lineTo(0.75, 0.48); prof.lineTo(-0.75, 0.3); prof.lineTo(-0.75, 0);   // local x = toward the road (−plan y)
    const geo = new THREE.ExtrudeGeometry(prof, { depth: 20.2, bevelEnabled: false }); geo.translate(0, 0, -10.1); const m = new THREE.Mesh(geo, slabEdgeM); m.rotation.y = -Math.PI / 2; m.castShadow = m.receiveShadow = true; cop.add(m);
    const lip = boxAt(-10.1, 10.1, -0.72, -0.58, -0.2, 0, dripM); cop.add(lip); }
  const parapetDrip = feat(pG, (p) => { const q = ease(p); cop.scale.set(Math.max(0.001, q), 1, 1); });

  // ---- clutter: six different tiles/claddings on the front (the "too many materials" mistake); collapses patch by patch
  const clutG = new THREE.Group(); const patches = [];
  [[9, 15.6, ZG, ZF - 0.3], [15.6, 22, ZG, ZG + 3.2], [21, 28, ZG + 8.6, ZF + 2.8], [9, 15.4, ZF + 0.2, ZR], [15.6, 28, ZR - 1.2, ZR], [9, 28, ZR + 0.7, ZR + 3.4]].forEach(([x0, x1, z0, z1], i) => {
    const m = std('#FFFFFF', { map: canvasTex(256, 256, PATCHES[i]), roughness: 0.7 }); m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping; m.map.repeat.set((x1 - x0) / 5, (z1 - z0) / 5);
    const pg = new THREE.Group(); pg.position.copy(P((x0 + x1) / 2, FY - 0.13 - i * 0.012, (z0 + z1) / 2)); const me = boxAt(-(x1 - x0) / 2, (x1 - x0) / 2, 0, 0.12 + i * 0.01, -(z1 - z0) / 2, (z1 - z0) / 2, m);
    me.position.z += i === 5 ? 0 : 0.0; pg.add(me); clutG.add(pg); patches.push(pg); });
  patches[5].position.copy(P(18.8, FY - 0.6 - 0.13, ZR + 2.05));
  const clutter = feat(clutG, (p) => patches.forEach((g, i) => { const q = easeOut(stag(p, i, 6, 0.5)); g.visible = q > 0.005; g.scale.setScalar(Math.max(0.001, q)); }));

  // ---- rain streaks under each sill
  const streaks = { set(p) { st.forEach((s, i) => { const q = clamp(stag(p, i, st.length, 0.35)); s.g.visible = q > 0.005; s.m.opacity = 0.85 * q; s.g.scale.set(1, Math.max(0.001, easeOut(q)), 1); }); } };

  // ---- a cladding panel lifting at one corner (fixing failure); red = mistake tint
  const plM = std('#FFFFFF', { map: stoneTex(9, opts.cladding || 'stone'), roughness: 0.9, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0 });
  const plPivot = new THREE.Group(); plPivot.position.copy(P(2.05, FY - 1.36, ZG + 0.4)); root.add(plPivot); const plMesh = boxAt(0, 2.05, -0.3, 0, 0, 3.2, plM); plPivot.add(plMesh); plPivot.visible = false;
  const panelLift = { g: plPivot, set(p, red = true) { plPivot.visible = p > 0.005; const q = ease(p); plPivot.rotation.set(-0.12 * q, -0.5 * q, 0); plM.emissiveIntensity = red ? 0.55 * q : 0; } };

  // ---- night lights (warm): wash down the feature wall, uplights under the fins, entrance lamp + house number
  const warm = '#FFB262'; const lights = {};
  const fixture = (x, y, z, w = 0.5, h = 0.25, d = 0.3) => { const m = new THREE.MeshStandardMaterial({ color: '#2B2320', emissive: new THREE.Color(warm), emissiveIntensity: 0, toneMapped: false }); const me = boxAt(x - w / 2, x + w / 2, y - d, y, z, z + h, m); root.add(me); return m; };
  { const sp = new THREE.SpotLight(warm, 0, 34, 0.5, 0.65, 1.6); sp.position.copy(P(5.5, FY - 3.2, ZR + 3.4)); sp.target.position.copy(P(5.5, FY - 1.2, 0)); root.add(sp, sp.target);
    const fm = [fixture(3.2, FY - 1.35, ZR + 3.0), fixture(7.8, FY - 1.35, ZR + 3.0)];
    lights.wallWash = { light: sp, set(p) { const q = clamp(p); sp.intensity = 1400 * q; fm.forEach((m) => (m.emissiveIntensity = 3 * q)); } }; }
  { const sp = new THREE.SpotLight(warm, 0, 30, 0.42, 0.7, 1.6); sp.position.copy(P(24.8, FY - 3.4, 0.3)); sp.target.position.copy(P(24.8, FY - 0.8, ZR)); root.add(sp, sp.target);
    const discs = fins.map((f, i) => { const m = new THREE.MeshStandardMaterial({ color: '#2B2320', emissive: new THREE.Color(warm), emissiveIntensity: 0, toneMapped: false }); const me = boxAt(21.75 + i * 0.84, 22.05 + i * 0.84, FY - 1.2, FY - 0.6, ZG, ZG + 0.12, m); root.add(me); return m; });
    lights.finUplights = { light: sp, set(p) { const q = clamp(p); sp.intensity = 1100 * q; discs.forEach((m, i) => (m.emissiveIntensity = 4 * clamp(q * 1.4 - i * 0.05))); } }; }
  { const pl = new THREE.PointLight(warm, 0, 18, 1.7); pl.position.copy(P(12.3, FY - 2.2, ZG + 8.2)); root.add(pl);
    const lamp = fixture(15.05, FY - 0.3, ZG + 5.6, 0.35, 0.9, 0.35); const numM = new THREE.MeshStandardMaterial({ color: '#2B2320', emissive: new THREE.Color('#FFFFFF'), emissiveMap: canvasTex(128, 64, (x, w, h) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#FFC27A'; x.font = '700 46px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('12', w / 2, h / 2 + 2); }), emissiveIntensity: 0, toneMapped: false });
    const num = boxAt(15.6, 16.8, FY - 0.12, FY - 0.02, ZG + 5.3, ZG + 5.9, numM); root.add(num);
    lights.entrance = { light: pl, set(p) { const q = clamp(p); pl.intensity = 260 * q; lamp.emissiveIntensity = 4 * q; numM.emissiveIntensity = 2.2 * q; } }; }

  // ---- paint: main wall colour + accent (frames, feature metal) colour
  function paint(main, accent) { if (main) wallM.color.set(main); if (accent) accentM.color.set(accent); }

  root.traverse((o) => { if (o.isMesh && o.material !== jM && !(o.material && o.material.transparent)) { o.castShadow = true; o.receiveShadow = true; } });
  const front = { windows, door, stair, faceY: FY, levels: { ground: ZG, first: ZF, roof: ZR } };
  const all = { chajjas, fins: finsF, cladding, jaali, balcony, parapetDrip, clutter };
  return { root, W, plot, front, windows, door, chajjas, fins: finsF, cladding, jaali, balcony, parapetDrip, clutter, streaks, panelLift, lights, paint,
    materials: { wall: wallM, accent: accentM, glass: glassM, cladding: clM },
    reset() { Object.values(all).forEach((f) => f.set(0)); windows.forEach((w) => w.set(0)); streaks.set(0); panelLift.set(0); Object.values(lights).forEach((l) => l.set(0)); } };
}

/** sunArc(W, centre = [15, 20, 0], opts) — dashed arc over the house (east → west) with a glowing sun.
 *  sun.set(u) (u 0 = morning/right, 1 = evening/left) moves the sun and returns the unit direction (world) from the centre to the sun:
 *  stage.sun.position.copy(target).addScaledVector(dir, 90). */
export function sunArc(W, centre = [15, 20, 0], opts = {}) {
  const R = opts.R ?? 46, tilt = opts.tilt ?? 0.42, g = new THREE.Group(); const C = W(...centre);
  const ex = W(1, 0, 0).sub(W(0, 0, 0)).normalize(), toRoad = W(0, -1, 0).sub(W(0, 0, 0)).normalize(), up = new THREE.Vector3(0, 1, 0);
  const at = (u) => { const a = (1 - u) * Math.PI * 0.08 + u * Math.PI * 0.92; const s = Math.sin(a); return C.clone().addScaledVector(ex, Math.cos(a) * R).addScaledVector(up, s * R * Math.cos(tilt)).addScaledVector(toRoad, s * R * Math.sin(tilt) + R * 0.15); };
  const pts = []; for (let i = 0; i <= 80; i++) pts.push(at(i / 80));
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: '#FFF1DC', dashSize: 1.4, gapSize: 1.0, transparent: true, opacity: 0.9 })); line.computeLineDistances(); g.add(line);
  const sunM = new THREE.MeshBasicMaterial({ color: '#FFC46B', toneMapped: false }); const ball = new THREE.Mesh(new THREE.SphereGeometry(opts.r ?? 1.7, 32, 16), sunM); g.add(ball);
  const halo = new THREE.Mesh(new THREE.SphereGeometry((opts.r ?? 1.7) * 1.9, 32, 16), new THREE.MeshBasicMaterial({ color: '#FFB15A', transparent: true, opacity: 0.25, toneMapped: false, depthWrite: false })); ball.add(halo);
  const sun = { u: 0.5, set(u) { sun.u = clamp(u); ball.position.copy(at(sun.u)); return ball.position.clone().sub(C).normalize(); }, setAlpha(a) { line.material.opacity = 0.9 * a; sunM.opacity = a; g.visible = a > 0.01; } };
  sun.set(0.5); return { g, sun, line, ball, at };
}

/** rain(W, area = { x0, x1, y0, y1, z0, z1 }, n) — seeded falling drops; set(t, amount 0..1) is a pure function of t. */
export function rain(W, area = { x0: -4, x1: 34, y0: -10, y1: 30, z0: 0, z1: 40 }, n = 900) {
  const r = rng(77); const seeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
  const m = new THREE.MeshBasicMaterial({ color: '#EAF4FA', transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), m, n); mesh.frustumCulled = false; mesh.count = 0; const o = new THREE.Object3D();
  const H = area.z1 - area.z0, lean = 0.12;
  return { mesh, set(t, amount = 1) { const k = Math.floor(n * clamp(amount)); mesh.count = k; mesh.visible = k > 0; m.opacity = 0.55 * Math.min(1, amount * 2);
      for (let i = 0; i < k; i++) { const [a, b, c, d] = seeds[i]; const fall = (t * (52 + d * 14) + c * H) % H; const z = area.z1 - fall;
        o.position.copy(W(area.x0 + a * (area.x1 - area.x0) + fall * lean * 0.2, area.y0 + b * (area.y1 - area.y0), z)); o.rotation.set(0, 0, lean); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }
      mesh.instanceMatrix.needsUpdate = true; } };
}

/** runoff(W, { x, w, zTop, zBottom, faceY, reach }) — water at a window head.
 *  wall.set(t, a): a sheet + drops running down the wall face (mistake: red);  drip.set(t, a): drops thrown clear of the wall in an arc off a drip edge (teal). */
export function runoff(W, o = {}) {
  const x = o.x ?? 18, w = o.w ?? 4, zT = o.zTop ?? 10, zB = o.zBottom ?? 2, fy = o.faceY ?? 5, reach = o.reach ?? 2.3; const g = new THREE.Group(); const r = rng(5);
  const N = 40; const seeds = Array.from({ length: N }, () => [r(), r(), r()]);
  const redM = new THREE.MeshBasicMaterial({ color: '#D93A2B', transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const tealM = new THREE.MeshBasicMaterial({ color: '#2FB3C0', transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), redM.clone()); g.add(sheet);
  const dropG = new THREE.SphereGeometry(0.09, 8, 6); const wallD = new THREE.InstancedMesh(dropG, redM, N), dripD = new THREE.InstancedMesh(dropG, tealM, N); wallD.frustumCulled = dripD.frustumCulled = false; g.add(wallD, dripD);
  const arc = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 30 }, (_, i) => { const s = i / 29; return W(x, fy - reach - s * 2.2, zT - s * s * (zT - zB)); })), new THREE.LineDashedMaterial({ color: '#2FB3C0', dashSize: 0.5, gapSize: 0.35, transparent: true, opacity: 0 }));
  arc.computeLineDistances(); g.add(arc); const ob = new THREE.Object3D();
  const wall = { set(t, a) { a = clamp(a); redM.opacity = 0.95 * a; sheet.material.opacity = 0.35 * a; sheet.visible = wallD.visible = a > 0.01;
      const len = (zT - zB) * easeOut(a); sheet.scale.set(w * 0.8, Math.max(0.01, len), 1); sheet.position.copy(W(x, fy - 0.04, zT - len / 2)); sheet.rotation.set(0, 0, 0);
      for (let i = 0; i < N; i++) { const [sx, sp, ph] = seeds[i]; const f = ((t * (0.5 + sp * 0.5) + ph) % 1) * len; ob.position.copy(W(x + (sx - 0.5) * w * 0.8, fy - 0.12, zT - f)); ob.scale.set(1, 1.8, 1); ob.updateMatrix(); wallD.setMatrixAt(i, ob.matrix); }
      wallD.instanceMatrix.needsUpdate = true; } };
  const drip = { set(t, a) { a = clamp(a); tealM.opacity = 0.95 * a; arc.material.opacity = 0.8 * a; dripD.visible = arc.visible = a > 0.01;
      for (let i = 0; i < N; i++) { const [sx, sp, ph] = seeds[i]; const s = (t * (0.7 + sp * 0.5) + ph) % 1; ob.position.copy(W(x + (sx - 0.5) * w * 0.9, fy - reach - s * 2.2, zT - s * s * (zT - zB))); ob.scale.set(1, 1.4, 1); ob.updateMatrix(); dripD.setMatrixAt(i, ob.matrix); }
      dripD.instanceMatrix.needsUpdate = true; } };
  wall.set(0, 0); drip.set(0, 0); return { g, wall, drip };
}
