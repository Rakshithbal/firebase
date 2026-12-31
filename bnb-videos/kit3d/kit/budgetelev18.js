// Y18 budget-elevation kit: extra pieces for the Y04 elevation house (kit/elevation.js, imported read-only) that show LOW-BUDGET ideas.
// Everything builds into a house root whose local space is plan feet via P(x, y, z) = (x, z, −y) (the elevation.js convention:
// x across the front, y depth with the front face at y = 5, z height; levels ground 1.5 / first 11.5 / roof 21.6).
// Pieces (all set(...) are pure functions of their inputs, so frames render in any order):
//   plot slab, twin half-scale houses (busy vs plain), strong band, one deep frame, block screen (+ air arrows), stone strip, busy add-ons
//   (curves, cut-outs, extra ledges + water drops, stuck-on arch), structure glows, colour patches (four colours), heat tint, proportion massings,
//   3D boards (plan+elevation, budget slider, paint, day-one/ten-years flip, checklist), finish swatches with dust, glass front + sun arrows,
//   cladding joint leaks, an oversized bungalow front, teal fixes (windows, sunshades, roof waterproofing layer).
// No prices, numbers, brands or durability figures anywhere.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from './core.js';
import { buildElevationHouse } from './elevation.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const stag = (p, i, n, spread = 0.5) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const S0 = 0.001;
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const glowM = (color, opacity = 0.5) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false });
const decal = (m) => Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.canvas = c; return t; }
function stoneTex(seed = 6, kind = 'stone') { const r = rng(seed); return canvasTex(256, 512, (x, w, h) => {
  if (kind === 'brick') { x.fillStyle = '#E6CDB0'; x.fillRect(0, 0, w, h); const bh = 28, bw = 84;
    for (let row = 0; row < h / bh; row++) for (let i = -1; i < w / bw + 1; i++) { const ox = (row % 2) * bw / 2; x.fillStyle = `hsl(${14 + r() * 10},${48 + r() * 14}%,${38 + r() * 12}%)`; x.fillRect(i * bw + ox + 3, row * bh + 3, bw - 6, bh - 6); }
    return; }
  x.fillStyle = '#B79A7C'; x.fillRect(0, 0, w, h); let yy = 0;
  while (yy < h) { const rh = 30 + r() * 40; let xx = -r() * 50; while (xx < w) { const rw = 50 + r() * 90; x.fillStyle = `hsl(${24 + r() * 14},${20 + r() * 16}%,${50 + r() * 22}%)`; x.fillRect(xx + 3, yy + 3, rw - 6, rh - 6);
      x.fillStyle = 'rgba(255,255,255,0.1)'; x.fillRect(xx + 3, yy + 3, rw - 6, 3); xx += rw; } yy += rh; } }); }
function noiseTex(seed, deep) { const r = rng(seed); return canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
  const n = deep ? 900 : 2600; for (let i = 0; i < n; i++) { const v = Math.floor(r() * 255); x.fillStyle = `rgba(${v},${v},${v},${deep ? 0.9 : 0.35})`; const s = deep ? 4 + r() * 10 : 1 + r() * 3; x.beginPath(); x.arc(r() * w, r() * h, s, 0, 7); x.fill(); } }, false); }

/** arrow(color) — a 3D arrow (shaft + head) along local +y, length 1 (scale it), with set(a). */
function arrow(color, r = 0.16) { const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, toneMapped: false, depthWrite: false });
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.72, 10), m); sh.position.y = 0.36; const hd = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, 0.28, 14), m); hd.position.y = 0.86; g.add(sh, hd); g.renderOrder = 3; g.userData.m = m; return g; }

/** mkBoard(parent, o) — a 3D board on two legs with a canvas face. o: { x, y, w, h, z0, rot, draw(ctx, W, H, state), back(ctx,…) }.
 *  set(p, state) rises it from the tile (state is any string-able value; the face is redrawn only when it changes). flip (0..1) turns it to its back face. */
function mkBoard(parent, o) {
  const cw = 1024, chh = Math.round(1024 * o.h / o.w); const g = new THREE.Group(); g.position.copy(P(o.x, o.y, 0)); g.rotation.y = o.rot ?? 0.4; parent.add(g); g.visible = false;
  const lift = new THREE.Group(); g.add(lift); const spin = new THREE.Group(); spin.position.y = (o.z0 ?? 1.2) + o.h / 2; lift.add(spin);
  const frameM = std('#1B2B44', { roughness: 0.5 }), legM = std('#2A3B55', { roughness: 0.5, metalness: 0.3 });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(o.w + 0.5, o.h + 0.5, 0.35, 3, 0.15), frameM); slab.castShadow = slab.receiveShadow = true; spin.add(slab);
  [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, (o.z0 ?? 1.2) + 0.4, 8), legM); l.position.set(s * o.w * 0.32, ((o.z0 ?? 1.2) + 0.4) / 2 - 0.2, -0.05); l.castShadow = true; lift.add(l); });
  const mk = (sign) => { const tex = canvasTex(cw, chh, () => {}); const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); decal(m);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h), m); face.position.z = sign * 0.23; if (sign < 0) face.rotation.y = Math.PI; spin.add(face); return { tex, last: null }; };
  const F = mk(1), Bk = o.back ? mk(-1) : null;
  const redraw = (side, fn, state) => { const key = String(state); if (side.last === key) return; side.last = key; const c = side.tex.userData.canvas, x = c.getContext('2d'); x.clearRect(0, 0, cw, chh);
    x.fillStyle = '#F6EEDF'; x.fillRect(0, 0, cw, chh); fn(x, cw, chh, state); side.tex.needsUpdate = true; };
  return { g, spin, pos: P(o.x, o.y, (o.z0 ?? 1.2) + o.h / 2), top: P(o.x, o.y, (o.z0 ?? 1.2) + o.h + 0.4),
    set(p, state = 0, flip = 0) { g.visible = p > 0.005; if (!g.visible) return; const q = easeOut(p); lift.scale.set(1, Math.max(S0, q), 1); lift.position.y = 0;
      spin.rotation.y = Math.PI * ease(flip); redraw(F, o.draw, state); if (Bk) redraw(Bk, o.back, state); } };
}

export function buildBudget(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const FY = 5, ZG = 1.5, ZF = 11.5, ZR = 21.6;
  const add = (m, parent = root) => (parent.add(m), m);
  const resets = [];
  const feat = (parent, fn, g = new THREE.Group()) => { g.visible = false; parent.add(g); const f = { g, set: (p, ...a) => { g.visible = p > 0.005; if (g.visible) fn(clamp(p), ...a); } }; resets.push(() => (g.visible = false)); return f; };

  // ---- plot (paving + lawn + kerb), shared by the main house and the twins
  const plot = new THREE.Group(); root.add(plot);
  { const pave = std('#E7D3B8', { roughness: 0.95 }), lawn = std('#B9A866', { roughness: 1 }), kerb = std('#F1E6D6', { roughness: 0.9 });
    add(boxAt(0, 30, 0, 40, -1.2, 0, pave), plot); add(boxAt(15.5, 29.4, 0.6, 4.4, 0, 0.08, lawn), plot); add(boxAt(0.6, 9.4, 0.6, 4.4, 0, 0.08, lawn), plot);
    [[0, 30, 0, 0.35], [0, 0.35, 0, 40], [29.65, 30, 0, 40], [0, 30, 39.65, 40]].forEach(([a, b, c, d]) => add(boxAt(a, b, c, d, 0, 0.35, kerb), plot)); }

  // ---- main house (Y04 kit, read-only import) — x 1.8..28.6, front y 5 (stair bay y 4)
  const H = buildElevationHouse(W, { plot: false }); H.root.position.set(0, 0, 0); H.root.rotation.set(0, 0, 0); root.add(H.root);

  // ---- band / frame / screen / stone builders: they take a house root (plan-feet local space) so the twins can reuse them
  const bandM = std('#B9633A', { roughness: 0.6 });
  function mkBand(hr, m = bandM) { const g = new THREE.Group(); g.position.copy(P(1.4, 0, 0)); const me = boxAt(0, 27.6, FY - 2.6, FY + 0.3, ZF - 0.55, ZF + 0.3, m); g.add(me);
    const lip = boxAt(0, 27.6, FY - 2.56, FY - 2.36, ZF - 0.75, ZF - 0.55, std('#9A8C7C')); g.add(lip);
    return feat(hr, (p) => { g.scale.set(Math.max(S0, ease(p)), 1, 1); }, (() => { const w = new THREE.Group(); w.add(g); return w; })()); }
  const band = mkBand(H.root);
  const frame = (() => { const g = new THREE.Group(); g.position.copy(P(0, FY, 0)); const x0 = 21.6, x1 = 27.9, z0 = ZF + 2.0, z1 = ZF + 8.3, th = 0.55, D = 1.9;
    [[x0 - th, x1 + th, z1, z1 + th], [x0 - th, x1 + th, z0 - th, z0], [x0 - th, x0, z0, z1], [x1, x1 + th, z0, z1]].forEach(([a, b, c, d]) => g.add(boxAt(a, b, -D, 0.2, c, d, bandM)));
    const w = new THREE.Group(); w.add(g); return feat(H.root, (p) => { g.scale.set(1, 1, Math.max(S0, easeOut(p))); }, w); })();
  // block screen: blocks fly from a neat stack on the ground into a gap pattern in front of the upper stair wall
  const screen = (() => { const blkM = std('#D8C7AE', { roughness: 0.9 }); const cols = 6, rows = 15, bw = 0.78, bh = 0.46, bd = 0.6; const N = cols * rows;
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(bw, bh, bd), blkM, N); im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
    const tgt = [], src = []; const ob = new THREE.Object3D();
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = 2.75 + i * 1.08 + (j % 2) * 0.54 * (i < cols - 1 ? 1 : 0); tgt.push(P(Math.min(8.4, x), FY - 1 - 0.85, ZF + 0.4 + j * 0.9));
      const k = tgt.length - 1; src.push(P(3.4 + (k % 6) * 0.8, 1.1 + Math.floor(k / 36) * 0.65, 0.25 + Math.floor((k % 36) / 6) * 0.48)); }
    const jamb = std('#CDBBA3'); const w = new THREE.Group(); w.add(im); [[2.1, 2.4], [8.6, 8.9]].forEach(([a, b]) => w.add(boxAt(a, b, FY - 1 - 1.2, FY - 1 - 0.5, ZF, ZR + 3.4, jamb))); w.add(boxAt(2.1, 8.9, FY - 1 - 1.2, FY - 1 - 0.5, ZF - 0.3, ZF, jamb));
    const jambs = w.children.slice(1);
    const airs = [0, 1, 2, 3].map(() => { const a = arrow('#2BB3A8', 0.13); a.rotation.x = -Math.PI / 2; a.scale.setScalar(3.2); w.add(a); return a; });
    const f = feat(H.root, (p, t = 0, air = 0) => { for (let k = 0; k < N; k++) { const q = ease(stag(p, k, N, 0.7)); ob.position.lerpVectors(src[k], tgt[k], q); ob.position.y += Math.sin(Math.PI * q) * 2.5; ob.rotation.set(0, (1 - q) * 0.6, 0); ob.updateMatrix(); im.setMatrixAt(k, ob.matrix); }
      im.instanceMatrix.needsUpdate = true; jambs.forEach((j) => (j.scale.y = Math.max(S0, easeOut(clamp((p - 0.5) * 2))))); jambs.forEach((j) => (j.visible = p > 0.5));
      airs.forEach((a, i) => { const u = ((t * 0.45 + i * 0.25) % 1); a.visible = air > 0.01; a.position.copy(P(3.4 + (i % 2) * 3.2, FY - 1 - 4.5 + u * 6.5, ZF + 2.2 + i * 3)); a.userData.m.opacity = air * Math.sin(Math.PI * u); }); }, w);
    return f; })();
  // stone strip beside the door (a narrow accent, not a whole wall)
  const stoneM = std('#FFFFFF', { map: stoneTex(6, 'brick'), roughness: 0.92 }); stoneM.map.wrapS = stoneM.map.wrapT = THREE.RepeatWrapping;
  const stone = (() => { const g = new THREE.Group(); g.position.copy(P(0, 0, ZG)); g.add(boxAt(14.4, 15.45, FY - 0.28, FY + 0.1, 0, 9.4, stoneM)); g.add(boxAt(9.05, 10.3, FY - 0.28, FY + 0.1, 0, 9.4, stoneM)); g.add(boxAt(9.05, 15.45, FY - 0.3, FY + 0.1, 8.25, 9.4, stoneM)); const w = new THREE.Group(); w.add(g);
    return feat(H.root, (p) => g.scale.set(1, Math.max(S0, easeOut(p)), 1), w); })();

  // ---- busy add-ons: arches, angled cut-out fins, a curved parapet hump, extra ledges with water drops (red)
  const busyM = std('#E2D3BE', { roughness: 0.8, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0 });
  const busyParts = []; const busyG = new THREE.Group();
  const archG = new THREE.Group(); busyG.add(archG);
  [18.25, 24.75].forEach((cx) => { const a = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.32, 10, 28, Math.PI), busyM); a.position.copy(P(cx, FY - 0.45, ZG + 8.7)); a.castShadow = true; archG.add(a); });
  busyParts.push(archG);
  const finG = new THREE.Group(); busyG.add(finG); [11, 14, 17, 20].forEach((x, i) => { const m = boxAt(-0.25, 0.25, -1.4, 0, 0, 3.4, busyM); const g = new THREE.Group(); g.add(m); g.position.copy(P(x + 5, FY - 0.6, ZR + 3.4)); g.rotation.z = (i % 2 ? 0.5 : -0.5); finG.add(g); });
  busyParts.push(finG);
  const hump = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.9, 24, 1, false, 0, Math.PI), busyM); hump.rotation.set(Math.PI / 2, 0, Math.PI / 2); hump.position.copy(P(13.5, FY - 0.15, ZR + 3.4)); hump.castShadow = true; busyG.add(hump); busyParts.push(hump);
  const LEDGES = [[9.2, 15.2, ZF + 7.6], [16, 27.4, ZF - 1.4], [2.2, 8.8, ZF + 4.5], [2.2, 8.8, ZG + 6], [9.4, 15, ZG + 9.6]];
  const ledgeG = new THREE.Group(); busyG.add(ledgeG); LEDGES.forEach(([a, b, z]) => ledgeG.add(boxAt(a, b, (a < 9 ? FY - 1 : FY) - 1.1, (a < 9 ? FY - 1 : FY) + 0.1, z, z + 0.28, busyM))); busyParts.push(ledgeG);
  const dropM = new THREE.MeshStandardMaterial({ color: '#D93A2B', emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.6, roughness: 0.2, transparent: true, opacity: 1 });
  const DROPS = []; LEDGES.forEach(([a, b, z]) => { for (let k = 0; k < 4; k++) DROPS.push(P(a + (b - a) * (0.15 + 0.23 * k), (a < 9 ? FY - 1 : FY) - 0.55, z + 0.4)); });
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.36, 12, 10), dropM, DROPS.length); drops.frustumCulled = false; busyG.add(drops);
  const busy = feat(H.root, (p, red = 0, wet = 0) => { busyParts.forEach((g, i) => { const q = easeOut(stag(p, i, busyParts.length, 0.4)); g.visible = q > 0.005; g.scale.setScalar(Math.max(S0, q)); });
    busyM.emissiveIntensity = 0.5 * red; const ob = new THREE.Object3D(); drops.visible = wet > 0.01 && p > 0.5; dropM.opacity = clamp(wet * 1.5);
    DROPS.forEach((v, i) => { const q = easeOut(stag(wet, i, DROPS.length, 0.6)); ob.position.copy(v); ob.scale.set(q * 1.3, q * 0.7, q * 1.3); ob.updateMatrix(); drops.setMatrixAt(i, ob.matrix); }); drops.instanceMatrix.needsUpdate = true; }, busyG);
  // a separately-settable stuck-on arch over the entrance (skip beat), red tint
  const fakeArch = (() => { const m = std('#E2D3BE', { roughness: 0.8, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.45 }); const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.45, 10, 30, Math.PI), m); a.position.copy(P(12.3, FY - 3.0, ZG + 8.6)); a.castShadow = true; g.add(a);
    [[8.6, 9.5], [15.1, 16.0]].forEach(([x0, x1]) => g.add(boxAt(x0, x1, FY - 3.45, FY - 2.55, 0, ZG + 8.6, m)));
    return feat(H.root, (p) => { const q = ease(p); g.scale.set(1, Math.max(S0, q), 1); g.position.copy(P(0, -2 * (1 - q), 0)); }, g); })();

  // ---- structure glows (orange): sunshades, stair wall, balcony slab, parapet coping
  const gM = glowM('#FF6A1F', 0.8), gLine = glowM('#EF4B06', 0.95);
  const glowSet = [];
  { const g = new THREE.Group(); [[18.25, ZG + 3.2 + 4.8 + 0.82], [24.75, ZG + 3.2 + 4.8 + 0.82], [18.25, ZF + 2.8 + 4.8 + 0.82], [24.75, ZF + 2.8 + 4.8 + 0.82]].forEach(([cx, z]) => g.add(boxAt(cx - 3.35, cx + 3.35, FY - 2.5, FY - 0.05, z - 0.3, z + 0.6, gM)));
    g.add(boxAt(12.3 - 3.4, 12.3 + 3.4, FY - 3.6, FY - 0.05, ZG + 8.5, ZG + 9.4, gM)); glowSet.push(g); }
  { const g = new THREE.Group(); const y = FY - 1.12, x0 = 1.7, x1 = 9.3, z0 = 0.1, z1 = ZR + 4.2, b = 0.28; [[x0, x1, z1 - b, z1], [x0, x1, z0, z0 + b], [x0, x0 + b, z0, z1], [x1 - b, x1, z0, z1]].forEach(([a, c, d, e]) => g.add(boxAt(a, c, y - 0.2, y, d, e, gLine))); glowSet.push(g); }
  { const g = new THREE.Group(); g.add(boxAt(9.2, 15.6, FY - 4.4, FY - 0.05, ZF - 0.8, ZF + 0.3, gM)); glowSet.push(g); }
  { const g = new THREE.Group(); g.add(boxAt(8.6, 28.8, FY - 1.1, FY + 0.1, ZR + 3.25, ZR + 4.1, gM)); glowSet.push(g); }
  glowSet.forEach((g) => { g.renderOrder = 4; H.root.add(g); g.visible = false; resets.push(() => (g.visible = false)); });
  const glow = { set(i, a) { const g = glowSet[i]; g.visible = a > 0.01; if (!g.visible) return; const s = 1 + 0.03 * (1 - a); g.children.forEach((c) => { c.material.opacity = (c.material === gLine ? 0.95 : 0.8) * a; }); } };

  // ---- four-colour patches (thin, ≥ 0.035 ft in front of glass faces, polygonOffset) that fall away to one main colour
  const PATCH = [['#6FA3B8', 2.05, 8.95, FY - 1 - 0.05, FY - 1 + 0.1, 0.05, ZR + 3.55], ['#D9A441', 9.02, 27.98, FY - 0.045, FY + 0.1, ZG + 0.02, ZF - 0.32], ['#7C9A5B', 9.02, 27.98, FY - 0.045, FY + 0.1, ZF + 0.17, ZR - 0.02], ['#A85A8A', 9.02, 28.58, FY - 0.645, FY - 0.5, ZR + 0.72, ZR + 3.38]];
  const patches = PATCH.map(([c, a, b, y0, y1, z0, z1]) => { const m = decal(std(c, { roughness: 0.85 })); const g = new THREE.Group(); g.position.copy(P(0, 0, z0)); g.add(boxAt(a, b, y0, y1, 0, z1 - z0, m)); H.root.add(g); g.visible = false; resets.push(() => (g.visible = false)); return g; });
  const colours = { set(p, keep = 0) { patches.forEach((g, i) => { const q = clamp(p * 4 - i) * (1 - clamp(keep * 4 - (3 - i))); g.visible = q > 0.005; g.scale.set(1, Math.max(S0, easeOut(q)), 1); }); } };

  // ---- twins: two half-scale houses side by side (left busy: many materials + stains; right plain: one band, two colours)
  const twin = (ox) => { const h = buildElevationHouse(W, { plot: false }); h.root.position.copy(P(ox, 4.2, 0)); h.root.rotation.set(0, 0, 0); h.root.scale.setScalar(0.5); root.add(h.root); h.root.visible = false; resets.push(() => (h.root.visible = false)); return h; };
  const tL = twin(0.4), tR = twin(15.3);
  const tBandM = std('#B9633A', { roughness: 0.6 }); const tBand = mkBand(tR.root, tBandM);
  tL.materials.wall.emissive = new THREE.Color('#D93A2B'); tL.materials.wall.emissiveIntensity = 0;
  const twins = { L: tL, R: tR, band: tBand,
    set(a, { mess = 1, stain = 0, heat = 0, darkL = 0 } = {}) { const on = a > 0.005; tL.root.visible = tR.root.visible = on; if (!on) return; const s = 0.5 * easeOut(a);
      tL.root.scale.set(s, Math.max(S0, s), s); tR.root.scale.set(s, Math.max(S0, s), s); tL.reset(); tR.reset(); tL.windows.forEach((w) => w.set(0)); tR.windows.forEach((w) => w.set(0));
      tL.clutter.set(mess); tL.streaks.set(stain); tL.panelLift.set(stain * 0.8, true);
      tL.paint(darkL > 0 ? new THREE.Color('#F1E4CF').lerp(new THREE.Color('#3B2E2A'), darkL).getStyle() : '#F1E4CF', '#3E2C22'); tL.materials.wall.emissiveIntensity = 0.45 * heat;
      tR.paint('#F1E4CF', '#B9633A'); tR.chajjas.set(1); tR.parapetDrip.set(1); tBand.set(1); } };

  // ---- proportion massings: a tall narrow house (+ horizontal band) and a low wide house (+ vertical strip). Paint only.
  const massM = std('#F1E4CF', { roughness: 0.9 }), winM = std('#56656B', { roughness: 0.2, metalness: 0.3 }), frM = std('#B9633A', { roughness: 0.6 });
  const tall = new THREE.Group(), low = new THREE.Group(); root.add(tall, low);
  tall.add(boxAt(3, 12, 8, 22, 0, 26, massM)); [5.4, 13.6, 20.6].forEach((z) => tall.add(boxAt(5.6, 9.4, 7.92, 8.02, z, z + 3.6, winM)));
  const tBandG = new THREE.Group(); tBandG.position.copy(P(2.6, 0, 0)); tall.add(tBandG); [[11.9, 13.1], [25.4, 26.4]].forEach(([z0, z1]) => tBandG.add(boxAt(0, 9.8, 7.4, 8.4, z0, z1, frM)));
  low.add(boxAt(15, 29, 8, 22, 0, 10.5, massM)); [[17.5, 21], [23, 26.5]].forEach(([a, b]) => low.add(boxAt(a, b, 7.92, 8.02, 3.2, 7.2, winM)));
  const lStripG = new THREE.Group(); lStripG.position.copy(P(0, 0, 0)); low.add(lStripG); lStripG.add(boxAt(15.4, 16.8, 7.94, 8.05, 0.05, 10.45, decal(std('#B9633A', { roughness: 0.6 })))); lStripG.add(boxAt(15.3, 16.9, 7.6, 22, 10.5, 12.6, frM));
  [tall, low].forEach((g) => { g.visible = false; resets.push(() => (g.visible = false)); });
  const massing = { tall, low, set(a, bandP = 0, stripP = 0) { [tall, low].forEach((g) => { g.visible = a > 0.005; g.scale.set(1, Math.max(S0, easeOut(a)), 1); });
      tBandG.visible = bandP > 0.005; tBandG.scale.set(Math.max(S0, ease(bandP)), 1, 1); lStripG.visible = stripP > 0.005; lStripG.scale.set(1, Math.max(S0, ease(stripP)), 1); } };

  // ---- 3D boards (front-left of the tile, facing the usual 3/4 camera)
  const title = (x, k, s, w, y, col = '#0E2440', size = 54) => { x.fillStyle = col; x.font = `800 ${size}px Inter`; x.letterSpacing = '8px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, y); x.letterSpacing = '0px'; };
  const BX = 5.2, BY = -1.6;
  const planBoard = mkBoard(root, { x: BX, y: BY, w: 12, h: 7.9, rot: 0.42, draw(x, w, h, s) { const u = +s / 30;
    title(x, 0, 'PLAN + FRONT, DRAWN TOGETHER', w, 56, '#0E2440', 44);
    x.strokeStyle = '#0E2440'; x.lineWidth = 6; const L = 150, R = w - 150, Y0 = 110, Y1 = 310; x.strokeRect(L, Y0, R - L, Y1 - Y0); x.lineWidth = 3; x.beginPath(); x.moveTo(L + 260, Y0); x.lineTo(L + 260, Y1); x.moveTo(L + 470, Y0); x.lineTo(L + 470, Y1); x.stroke();
    const elevY0 = 380, elevY1 = h - 50; x.lineWidth = 6; x.strokeRect(L, elevY0, R - L, elevY1 - elevY0); x.beginPath(); x.moveTo(L, (elevY0 + elevY1) / 2); x.lineTo(R, (elevY0 + elevY1) / 2); x.stroke();
    const WX = [L + 90, L + 360, L + 590]; const off = [70, -90, 55];
    WX.forEach((wx, i) => { x.fillStyle = '#EF4B06'; x.fillRect(wx - 45, Y1 - 10, 90, 20); const ex = wx + off[i] * (1 - ease(u));
      x.fillStyle = u > 0.97 ? '#2BB3A8' : '#5D6D80'; [elevY0 + 40, (elevY0 + elevY1) / 2 + 40].forEach((yy) => x.fillRect(ex - 40, yy, 80, 90));
      if (u > 0.97) { x.strokeStyle = 'rgba(43,179,168,0.8)'; x.setLineDash([12, 10]); x.lineWidth = 3; x.beginPath(); x.moveTo(wx, Y1); x.lineTo(wx, elevY1); x.stroke(); x.setLineDash([]); } });
    x.fillStyle = '#5D6D80'; x.font = '700 28px Inter'; x.textAlign = 'left'; x.fillText('PLAN', L + 10, Y0 - 22); x.fillText('FRONT', L + 10, elevY0 - 22); } });
  const budgetBoard = mkBoard(root, { x: 25.2, y: BY - 0.4, w: 11, h: 6, rot: 0.42, draw(x, w, h, s) { const [k, wob] = String(s).split('|').map(Number);
    title(x, 0, 'EXTRA COST', w, 80, '#0E2440', 64); const L = 120, R = w - 120, Y = 270; x.fillStyle = '#D9D2C4'; x.beginPath(); x.roundRect(L, Y - 20, R - L, 40, 20); x.fill();
    const g = x.createLinearGradient(L, 0, R, 0); g.addColorStop(0, '#2BB3A8'); g.addColorStop(0.5, '#E8B04A'); g.addColorStop(1, '#D93A2B'); x.fillStyle = g; x.globalAlpha = 0.35; x.beginPath(); x.roundRect(L, Y - 20, R - L, 40, 20); x.fill(); x.globalAlpha = 1;
    const kx = L + (R - L) * (0.14 + 0.03 * wob); x.fillStyle = '#2BB3A8'; x.beginPath(); x.roundRect(L, Y - 20, kx - L, 40, 20); x.fill(); x.fillStyle = '#0E2440'; x.beginPath(); x.arc(kx, Y, 44, 0, 7); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(kx, Y, 18, 0, 7); x.fill();
    x.font = '800 46px Inter'; x.fillStyle = '#5D6D80'; x.textAlign = 'left'; x.fillText('LOW', L, Y + 100); x.textAlign = 'right'; x.fillText('HIGH', R, Y + 100);
    x.textAlign = 'center'; x.fillStyle = '#EF4B06'; x.font = '800 50px Inter'; if (k > 0) x.fillText(['', 'IDEA 1 · BAND', 'IDEA 2 · FRAME', 'IDEA 3 · BLOCK SCREEN', 'IDEA 4 · BRICK ACCENT'][k], w / 2, h - 60); } });
  const paintBoard = mkBoard(root, { x: BX, y: BY, w: 12, h: 6.5, rot: 0.42, draw(x, w, h) { title(x, 0, 'EXTERIOR PAINT', w, 80, '#0E2440', 50); title(x, 0, '+ GOOD PREPARATION', w, 150, '#EF4B06', 42);
    // a generic paint tin (no label) + a wall being smoothed
    x.fillStyle = '#B9633A'; x.fillRect(250, 260, 190, 210); x.fillStyle = '#0E2440'; x.fillRect(240, 245, 210, 30); x.strokeStyle = '#0E2440'; x.lineWidth = 8; x.beginPath(); x.arc(345, 250, 95, Math.PI, 0); x.stroke();
    x.fillStyle = '#E9DCC7'; x.fillRect(590, 250, 260, 230); x.fillStyle = '#F6EEDF'; x.fillRect(590, 250, 130, 230); x.strokeStyle = '#5D6D80'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(730 + (i * 37) % 110, 270 + i * 22); x.lineTo(745 + (i * 37) % 110, 278 + i * 22); x.stroke(); }
    x.fillStyle = '#0E2440'; x.save(); x.translate(720, 300); x.rotate(-0.4); x.fillRect(-60, -14, 120, 28); x.fillRect(-10, 14, 20, 70); x.restore(); } });
  const weather = (x, w, h, aged) => { x.fillStyle = aged ? '#D9CCB6' : '#F1E4CF'; x.fillRect(110, 140, w - 220, h - 230); x.fillStyle = '#56656B'; x.fillRect(w / 2 - 110, 220, 220, 170); x.fillStyle = '#B9633A'; x.fillRect(w / 2 - 150, 200, 300, 22);
    if (aged) { const r = rng(4); for (let k = 0; k < 16; k++) { const cx = 130 + r() * (w - 260), len = 80 + r() * 200; const g = x.createLinearGradient(0, 400, 0, 400 + len); g.addColorStop(0, 'rgba(70,60,50,0.7)'); g.addColorStop(1, 'rgba(70,60,50,0)'); x.fillStyle = g; x.fillRect(cx, 395, 6 + r() * 10, len); }
      for (let k = 0; k < 6; k++) { const cx = w / 2 - 100 + r() * 200; const g = x.createLinearGradient(0, 390, 0, 560); g.addColorStop(0, 'rgba(60,52,45,0.8)'); g.addColorStop(1, 'rgba(60,52,45,0)'); x.fillStyle = g; x.fillRect(cx, 390, 10, 170); } } };
  const flipBoard = mkBoard(root, { x: BX, y: BY, w: 12, h: 7.4, rot: 0.42, draw(x, w, h) { title(x, 0, 'DAY ONE', w, 80, '#2BB3A8', 50); weather(x, w, h, false); },
    back(x, w, h) { title(x, 0, 'TEN YEARS LATER', w, 80, '#D93A2B', 50); weather(x, w, h, true); } });
  const ITEMS = ['simple shape', 'one idea', 'two colours', 'low upkeep'];
  const checkBoard = mkBoard(root, { x: BX, y: BY, w: 12, h: 7.9, rot: 0.42, draw(x, w, h, s) { const n = +s; title(x, 0, 'BUDGET FRONT CHECKLIST', w, 70, '#0E2440', 40);
    ITEMS.forEach((it, i) => { const y = 190 + i * 120; x.strokeStyle = '#0E2440'; x.lineWidth = 6; x.strokeRect(150, y - 36, 72, 72); if (i < n) { x.strokeStyle = '#EF4B06'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(164, y); x.lineTo(184, y + 22); x.lineTo(216, y - 26); x.stroke(); }
      x.fillStyle = i < n ? '#0E2440' : '#8A96A6'; x.font = '700 68px Cormorant'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(it, 270, y + 4); }); } });
  const boards = { plan: planBoard, budget: budgetBoard, paint: paintBoard, flip: flipBoard, check: checkBoard };
  Object.values(boards).forEach((b) => resets.push(() => (b.g.visible = false)));

  // ---- finish swatches: painted plaster · gentle texture · stone/brick (+ a deep texture for the dust beat), on stands on the front path
  const swM = [std('#F1E4CF', { roughness: 0.75 }), std('#EADCC5', { roughness: 0.95, bumpMap: noiseTex(3, false), bumpScale: 1.2 }), std('#FFFFFF', { map: stoneTex(9, 'brick'), roughness: 0.9 }), std('#E3D3BB', { roughness: 1, bumpMap: noiseTex(8, true), bumpScale: 6 })];
  const SWX = [4.5, 11.5, 18.5, 4.5];
  const swatches = SWX.map((x, i) => { const g = new THREE.Group(); g.position.copy(P(x, -0.6, 0)); g.rotation.y = 0.42; const s = new THREE.Mesh(new RoundedBoxGeometry(5, 5, 0.45, 3, 0.12), swM[i]); s.position.y = 4.1; s.castShadow = s.receiveShadow = true; g.add(s);
    const base = new THREE.Mesh(new RoundedBoxGeometry(3, 0.4, 1.4, 2, 0.12), std('#1B2B44', { roughness: 0.5 })); base.position.y = 0.2; g.add(base); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.6, 8), std('#2A3B55')); post.position.y = 1.0; g.add(post);
    root.add(g); g.visible = false; resets.push(() => (g.visible = false)); return { g, slab: s, top: () => P(x, -0.6, 7.2) }; });
  const dustM = new THREE.MeshStandardMaterial({ color: '#8C7A62', roughness: 1 }); const ND = 60; const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 5), dustM, ND * 2); dust.frustumCulled = false; root.add(dust); dust.visible = false; resets.push(() => (dust.visible = false));
  const dseed = (() => { const r = rng(21); return Array.from({ length: ND * 2 }, () => [r(), r(), r()]); })();
  const finishes = { swatches, set(p, which = [1, 1, 1, 0]) { swatches.forEach((s, i) => { const q = easeOut(stag(p, i % 3, 3, 0.4)) * (which[i] ?? 0); s.g.visible = q > 0.005; s.g.scale.set(1, Math.max(S0, q), 1); }); },
    dust(t, a) { dust.visible = a > 0.01; if (!dust.visible) return; const ob = new THREE.Object3D(); const ax = new THREE.Vector3(Math.sin(0.42), 0, Math.cos(0.42));
      [3, 1].forEach((si, gi) => { const sw = swatches[si]; const c = sw.g.position.clone().add(new THREE.Vector3(0, 4.1, 0));
        for (let k = 0; k < ND; k++) { const [a1, a2, ph] = dseed[gi * ND + k]; const u = (t * 0.35 + ph) % 1; const fx = (a1 - 0.5) * 4.4, fy = (a2 - 0.5) * 4.4; const right = new THREE.Vector3(Math.cos(0.42), 0, -Math.sin(0.42));
          let pos; if (u < 0.4) { const v = u / 0.4; pos = c.clone().addScaledVector(right, fx).add(new THREE.Vector3(0, fy, 0)).addScaledVector(ax, 0.3 + (1 - v) * 6); }
          else if (gi === 0) { pos = c.clone().addScaledVector(right, fx).add(new THREE.Vector3(0, fy, 0)).addScaledVector(ax, 0.3); }
          else { const v = (u - 0.4) / 0.6; pos = c.clone().addScaledVector(right, fx).add(new THREE.Vector3(0, fy - v * v * 9, 0)).addScaledVector(ax, 0.3 + v * 0.6); }
          ob.position.copy(pos); ob.scale.setScalar(a * (gi === 1 && u > 0.85 ? (1 - u) / 0.15 : 1)); ob.updateMatrix(); dust.setMatrixAt(gi * ND + k, ob.matrix); } });
      dust.instanceMatrix.needsUpdate = true; } };

  // ---- skip beats: big glass front on the sunny side + sun arrows; cladding joints leaking; oversized bungalow front squeezed onto a narrow plot
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#7FA6B8', roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.85, clearcoat: 1 });
  const glassG = new THREE.Group(); glassG.add(boxAt(15.6, 28.3, FY - 1.15, FY - 0.95, ZG, ZR + 0.6, glassM)); const mulM = std('#D93A2B', { roughness: 0.4, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.35 });
  [15.6, 19.8, 24, 28.1].forEach((x) => glassG.add(boxAt(x - 0.12, x + 0.12, FY - 1.3, FY - 0.9, ZG, ZR + 0.6, mulM))); [ZG, ZF, ZR + 0.45].forEach((z) => glassG.add(boxAt(15.5, 28.4, FY - 1.3, FY - 0.9, z, z + 0.25, mulM)));
  const sunArrows = [0, 1, 2].map(() => { const a = arrow('#FF8A3C', 0.09); glassG.add(a); a.scale.setScalar(6); return a; }); const UP = new THREE.Vector3(0, 1, 0);
  const glassFront = feat(H.root, (p, t = 0) => { const q = ease(p); glassG.children.forEach((c) => { if (c.isMesh) c.scale.set(1, Math.max(S0, q), 1); });
    sunArrows.forEach((a, i) => { const u = (t * 0.5 + i * 0.33) % 1; const st = P(31 + 4 * (1 - u), FY - 9 * (1 - u), ZR + 6 - i * 6 + 8 * (1 - u)); const en = P(18 + i * 4.5, FY - 1.3, ZF + 6 - i * 4.5); const dir = en.clone().sub(P(40, FY - 2, ZR + 12 - i * 3)).normalize(); a.position.copy(en).addScaledVector(dir, -6 - 5 * (1 - u)); a.quaternion.setFromUnitVectors(UP, dir); a.userData.m.opacity = q * Math.sin(Math.PI * u); a.visible = q > 0.1; }); }, glassG);
  const leakPts = [[15.6, ZG + 2.5], [15.6, ZF - 1.5], [21, ZF + 1.5], [15.4, ZF + 5], [22, ZR - 1.2], [12, ZF + 0.1], [25, ZR + 0.7]];
  const leakM = new THREE.MeshBasicMaterial({ color: '#D93A2B', transparent: true, toneMapped: false, depthWrite: false }); const leaks = new THREE.InstancedMesh(new THREE.SphereGeometry(0.22, 10, 8), leakM, leakPts.length * 3); leaks.frustumCulled = false; H.root.add(leaks); leaks.visible = false; resets.push(() => (leaks.visible = false));
  const ringM = new THREE.MeshBasicMaterial({ color: '#D93A2B', transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide }); const rings = leakPts.map(([x, z]) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.55, 24), ringM); r.position.copy(P(x, FY - 0.32, z)); H.root.add(r); r.visible = false; resets.push(() => (r.visible = false)); return r; });
  const jointLeaks = { set(t, a) { leaks.visible = a > 0.01; rings.forEach((r) => (r.visible = a > 0.01)); if (!leaks.visible) return; leakM.opacity = a; ringM.opacity = 0.9 * a; const ob = new THREE.Object3D();
    leakPts.forEach(([x, z], i) => { for (let k = 0; k < 3; k++) { const u = (t * 0.6 + k / 3 + i * 0.13) % 1; ob.position.copy(P(x, FY - 3 + u * 2.9, z)); ob.scale.setScalar(1 - u * 0.6); ob.updateMatrix(); leaks.setMatrixAt(i * 3 + k, ob.matrix); } });
    leaks.instanceMatrix.needsUpdate = true; } };
  // bungalow: a wide grand front (columns, pediment, wide windows) built 46 ft wide, squeezed to the plot width
  const bunM = std('#EADBC4', { roughness: 0.8, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.18 }), bunDark = std('#8E4A3A', { roughness: 0.6, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.2 });
  const bunIn = new THREE.Group(); { const b = (a, c, d, e, f, g, m = bunM) => bunIn.add(boxAt(a, c, d, e, f, g, m));
    b(-23, 23, -0.6, 0.2, 0, 15); b(-25, 25, -1.6, 0.2, 15, 16.2, bunDark); for (let i = 0; i < 8; i++) { const x = -21 + i * 6; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 15, 14), bunM); c.position.copy(P(x, -3.2, 7.5)); c.castShadow = true; bunIn.add(c); }
    [-16, -8, 8, 16].forEach((x) => b(x - 2.4, x + 2.4, -0.75, -0.55, 4, 11, std('#56656B', { roughness: 0.2 }))); b(-3, 3, -0.75, -0.55, 0, 10, bunDark);
    const sh = new THREE.Shape(); sh.moveTo(-18, 0); sh.lineTo(18, 0); sh.lineTo(0, 6.5); sh.lineTo(-18, 0); const pg = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }), bunM); pg.position.copy(P(0, -0.4, 16.2)); pg.castShadow = true; bunIn.add(pg);
    b(-25, 25, -4.4, 0.2, 15.9, 16.4, bunDark); }
  const bunG = new THREE.Group(); bunG.position.copy(P(15.2, FY - 1.6, 0)); bunG.add(bunIn);
  const bungalow = feat(H.root, (p, squeeze = 0) => { const q = easeOut(p); bunG.scale.set(Math.max(S0, 1 - 0.43 * ease(squeeze)), Math.max(S0, q), 1); }, bunG);
  // teal fixes: good windows, sunshades, waterproofing layer on the roof
  const tM = glowM('#2BB3A8', 0.45); const tWin = new THREE.Group(); [[16, 20.5, ZG + 3.2, ZG + 8], [22.5, 27, ZG + 3.2, ZG + 8], [16, 20.5, ZF + 2.8, ZF + 7.6], [22.5, 27, ZF + 2.8, ZF + 7.6], [4.2, 6.8, ZG + 2.5, ZR + 1.8]].forEach(([a, b, c, d], i) => tWin.add(boxAt(a - 0.45, b + 0.45, (i === 4 ? FY - 1 : FY) - 0.75, (i === 4 ? FY - 1 : FY) - 0.6, c - 0.45, d + 0.45, tM)));
  const tShade = new THREE.Group(); [[18.25, ZG + 3.2 + 4.8 + 0.82], [24.75, ZG + 3.2 + 4.8 + 0.82], [18.25, ZF + 2.8 + 4.8 + 0.82], [24.75, ZF + 2.8 + 4.8 + 0.82]].forEach(([cx, z]) => tShade.add(boxAt(cx - 3.35, cx + 3.35, FY - 2.5, FY - 0.05, z - 0.3, z + 0.6, tM)));
  const wpM = new THREE.MeshStandardMaterial({ color: '#2BB3A8', emissive: new THREE.Color('#2BB3A8'), emissiveIntensity: 0.35, roughness: 0.5, transparent: true, opacity: 0.85 });
  const wp = new THREE.Group(); wp.add(boxAt(9.05, 28.05, 5.05, 34.85, ZR + 0.74, ZR + 0.98, wpM)); wp.add(boxAt(8.7, 28.7, FY - 0.7, 35.5, ZR + 3.42, ZR + 3.55, wpM));
  [tWin, tShade, wp].forEach((g) => { g.renderOrder = 4; H.root.add(g); g.visible = false; resets.push(() => (g.visible = false)); });
  const fixes = { set(win, shade, roof) { tWin.visible = win > 0.01; tShade.visible = shade > 0.01; wp.visible = roof > 0.01; tWin.children.forEach((c) => (c.material.opacity = 0.45 * Math.max(win, 0)));
      wp.position.copy(P(0, 0, 3 * (1 - easeOut(roof)))); wpM.opacity = 0.85 * roof; if (shade > 0.01) tShade.children.forEach((c) => (c.material.opacity = 0.45 * shade)); } };
  // tM is shared by windows + sunshades: give the sunshade set its own material so both can fade independently
  const tM2 = glowM('#2BB3A8', 0.45); tShade.children.forEach((c) => (c.material = tM2));
  fixes.set = (win, shade, roof) => { tWin.visible = win > 0.01; tShade.visible = shade > 0.01; wp.visible = roof > 0.01; tM.opacity = 0.45 * win; tM2.opacity = 0.45 * shade; wp.position.copy(P(0, 0, 3 * (1 - easeOut(roof)))); wpM.opacity = 0.85 * roof; };

  // ---- heat glow on the main stair wall (dark paint in strong sun), and the dark paint itself
  const darkM = decal(std('#3B2E2A', { roughness: 0.8, emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0 }));
  const darkG = new THREE.Group(); darkG.add(boxAt(2.05, 8.95, FY - 1 - 0.05, FY - 1 + 0.1, 0.05, ZR + 3.55, darkM)); H.root.add(darkG); darkG.visible = false; resets.push(() => (darkG.visible = false));
  const darkWall = { set(a, heat = 0) { darkG.visible = a > 0.01; darkG.scale.set(1, Math.max(S0, easeOut(a)), 1); darkM.emissiveIntensity = 0.22 * heat; } };

  // ---- camera presets (framework key format, plan feet focus)
  const cams = {
    wide: { s: 24, yaw: -0.42, pitch: 1.12, tx: 1150, ty: 600, fx: 15, fy: 5, fz: 11.5 },
    front: { s: 24, yaw: -0.28, pitch: 1.14, tx: 1180, ty: 560, fx: 15, fy: 5, fz: 12 },
    twins: { s: 22, yaw: -0.36, pitch: 1.1, tx: 1060, ty: 600, fx: 15, fy: 7, fz: 6 },
    boardR: { s: 40, yaw: -0.42, pitch: 1.12, tx: 1250, ty: 560, fx: 22, fy: 0, fz: 8 },
    board: { s: 44, yaw: -0.42, pitch: 1.12, tx: 1250, ty: 540, fx: BX, fy: BY, fz: 5.6 },
    stair: { s: 30, yaw: -0.62, pitch: 1.1, tx: 1180, ty: 560, fx: 5.5, fy: 3.5, fz: 17 },
    roof: { s: 22, yaw: -0.5, pitch: 0.88, tx: 1150, ty: 620, fx: 17, fy: 18, fz: 16 },
    swatch: { s: 40, yaw: -0.42, pitch: 1.12, tx: 1150, ty: 560, fx: 11.5, fy: -0.6, fz: 4 },
  };
  const B = { root, H, plot, band, frame, screen, stone, busy, fakeArch, glow, colours, twins, massing, boards, finishes, glassFront, jointLeaks, bungalow, fixes, darkWall, cams,
    reset() { H.reset(); resets.forEach((f) => f()); H.root.visible = true; H.root.scale.set(1, 1, 1); H.windows.forEach((w) => w.set(0)); H.paint('#F1E4CF', '#B9633A'); } };
  B.reset();
  return B;
}
