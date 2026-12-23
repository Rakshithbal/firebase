// BNB 3D kit · Vaastu pieces for Y05. Build with W = the house's plan→world map (house.js: W(x, y, z) = (x - PW/2, z, PD/2 - y), 1 unit = 1 ft).
// Plan directions: a "north angle" n (radians) is the plan direction of north, measured counter-clockwise from plan +x.
// Default for plans/30x40_y05.json: road on the y=0 side = EAST, so north = +x (n = 0), south = x=0 side, west = y=40 side.
// Every .set(p) takes p 0..1 and is a pure function of its inputs (frames render out of order).
import * as THREE from 'three';
import { BRAND } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { const c1 = 1.70158, c3 = c1 + 1; x = clamp(x); return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;
const IVORY = '#FFF4E4', INKD = '#5A2A12';

function textPlane(txt, size, color = INKD, font = '700 150px Cormorant') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  x.font = font; x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 128, 140);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; return m;
}
const flatRing = (r0, r1, mat, seg = 128) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, seg), mat); m.rotation.x = -Math.PI / 2; return m; };
// local compass frame: +X = north; bearing b (clockwise from north, seen from above) → (cos b, 0, sin b)
const dirB = (b) => new THREE.Vector3(Math.cos(b), 0, Math.sin(b));

/** compassRose(W, centre [x, y], R) → { g, set(p), rotate(a), setNorth(n), setAlpha(a) }. Flat ivory disc with rings, 8 ticks, N/E/S/W letters, orange north arrow. */
export function compassRose(W, centre = [-12, 20], R = 9, opts = {}) {
  const LR = opts.letterR ?? 0.72, LS = opts.letterSize ?? 0.36;   // letter radius / size as fractions of R (a big rose around the tile: letterR 1.0, letterSize 0.16)
  const g = new THREE.Group(); g.position.copy(W(centre[0], centre[1], 0.14)); const inner = new THREE.Group(); g.add(inner);
  const mats = [];
  const M = (color, op = 1) => { const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, toneMapped: false }); m.userData.op = op; mats.push(m); return m; };
  inner.add(flatRing(0, R * 1.12, M(IVORY, 0.82)));                     // soft disc
  inner.add(flatRing(R * 1.08, R * 1.12, M(BRAND.orange, 0.95)));        // outer orange rim
  inner.add(flatRing(R * 0.93, R * 0.95, M(INKD, 0.55)));
  inner.add(flatRing(R * 0.42, R * 0.44, M(INKD, 0.4)));
  for (let k = 0; k < 72; k++) { const b = k * Math.PI / 36, big = k % 9 === 0, len = big ? 0.12 : 0.05;
    const t = new THREE.Mesh(new THREE.PlaneGeometry(R * len, big ? 0.16 : 0.07), M(INKD, big ? 0.75 : 0.4)); t.rotation.x = -Math.PI / 2; t.rotation.z = -b;
    t.position.copy(dirB(b).multiplyScalar(R * (0.95 - len / 2))).setY(0.01); inner.add(t); }
  // 8-point star: long N/E/S/W points, short diagonals (flat triangles)
  const star = (b, len, wid, col, op) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(len, 0); s.lineTo(0, wid); s.lineTo(0, 0);
    const s2 = new THREE.Shape(); s2.moveTo(0, 0); s2.lineTo(len, 0); s2.lineTo(0, -wid); s2.lineTo(0, 0);
    [[s, 1], [s2, 0.55]].forEach(([sh, f]) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M(col, op * f)); m.rotation.x = -Math.PI / 2; m.rotation.z = -b; m.position.y = 0.03; inner.add(m); }); };
  [0, 1, 2, 3].forEach((k) => star(k * Math.PI / 2 + Math.PI / 4, R * 0.55, R * 0.09, INKD, 0.55));
  [1, 2, 3].forEach((k) => star(k * Math.PI / 2, R * 0.86, R * 0.12, INKD, 0.85));
  star(0, R * 0.9, R * 0.13, BRAND.orange, 1);                           // north point in orange
  inner.add(flatRing(0, R * 0.06, M(BRAND.orange, 1), 32)).position.y = 0.05;
  const letters = [['N', 0, BRAND.orange], ['E', Math.PI / 2, INKD], ['S', Math.PI, INKD], ['W', 1.5 * Math.PI, INKD]].map(([s, b, col]) => {
    const p = textPlane(s, R * LS, col); p.material.userData.op = 1; mats.push(p.material); p.position.copy(dirB(b).multiplyScalar(R * LR)).setY(0.06); inner.add(p); return p; });
  inner.children.forEach((c, i) => (c.renderOrder = 20 + i));   // draw in build order: disc, rings, ticks, star, letters on top
  let north = 0, spin = 0;
  const apply = () => { inner.rotation.y = north + spin; letters.forEach((l) => (l.rotation.z = -(north + spin) + 0)); };
  const api = { g, R, letters,
    set(p) { g.visible = p > 0.01; const s = Math.max(0.001, backOut(p)); inner.scale.setScalar(s); api.setAlpha(clamp(p * 1.5)); },
    setAlpha(a) { mats.forEach((m) => (m.opacity = m.userData.op * a)); },
    rotate(a) { spin = a; apply(); }, setNorth(n) { north = n; apply(); } };
  apply(); g.visible = false; return api;
}

/** zones(W, foot [x0,y0,x1,y1]) → { g, glow(name, a, color), reset(), label(name) → [x, y], setNorth(n), names }. 3×3 direction zones just above the floors. */
export function zones(W, foot = [1, 4, 29, 38], z = 0.62) {
  const [x0, y0, x1, y1] = foot, cw = (x1 - x0) / 3, ch = (y1 - y0) / 3; const g = new THREE.Group();
  const cells = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const cx = x0 + cw * (i + 0.5), cy = y0 + ch * (j + 0.5);
    const shape = new THREE.Shape(); const w = cw - 0.5, h = ch - 0.5, r = 0.9;
    shape.moveTo(-w / 2 + r, -h / 2); shape.lineTo(w / 2 - r, -h / 2); shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); shape.lineTo(w / 2, h / 2 - r); shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2); shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); shape.lineTo(-w / 2, -h / 2 + r); shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const fill = new THREE.Mesh(new THREE.ShapeGeometry(shape, 8), new THREE.MeshBasicMaterial({ color: BRAND.orange, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    const pts = shape.getPoints(40).map((p) => new THREE.Vector3(p.x, p.y, 0.01));
    const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: BRAND.orange, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    const cell = new THREE.Group(); cell.add(fill, edge); cell.rotation.x = -Math.PI / 2; cell.position.copy(W(cx, cy, z)); cell.renderOrder = 6; fill.renderOrder = 6; edge.renderOrder = 7; g.add(cell);
    cells.push({ i, j, cx, cy, fill, edge, cell, name: 'C' }); }
  const NAMES = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const api = { g, cells,
    setNorth(n) { const nx = Math.cos(n), ny = Math.sin(n); cells.forEach((c) => { const vx = c.i - 1, vy = c.j - 1; if (!vx && !vy) { c.name = 'C'; return; }
      const b = Math.atan2(-(nx * vy - ny * vx), nx * vx + ny * vy); const k = ((Math.round(b / (Math.PI / 4)) % 8) + 8) % 8; c.name = NAMES[k]; }); },
    cell: (name) => cells.find((c) => c.name === name),
    label: (name) => { const c = api.cell(name); return c ? [c.cx, c.cy] : null; },
    reset() { cells.forEach((c) => { c.fill.material.opacity = 0; c.edge.material.opacity = 0; c.cell.visible = false; }); },
    glow(name, a, color = BRAND.orange) { const c = api.cell(name); if (!c) return; a = clamp(a); c.cell.visible = c.cell.visible || a > 0.01;
      c.fill.material.color.set(color); c.edge.material.color.set(color); c.fill.material.opacity = Math.max(c.fill.material.opacity, 0.42 * a); c.edge.material.opacity = Math.max(c.edge.material.opacity, 0.95 * a); },
    grid(a, color = '#FFF4E4') { cells.forEach((c) => { if (a > 0.01) c.cell.visible = true; if (c.edge.material.opacity < 0.6 * a) { c.edge.material.color.set(color); c.edge.material.opacity = 0.6 * clamp(a); } }); } };
  api.setNorth(0); api.reset(); return api;
}

/** kolam(W, centre [x, y], size) → { g, set(p), setAlpha(a) }. A dot grid with one continuous looping line that draws itself. */
export function kolam(W, centre = [16.5, 2], size = 3.2, z = 0.2) {
  const g = new THREE.Group(); g.position.copy(W(centre[0], centre[1], z)); const S = size / 2;
  // closed 4-fold loop around the dots: r(t) = (cos t + k cos 3t, sin t − k sin 3t), plus small petals at the corners
  const pts = []; const N = 520, k = 0.42;
  for (let s = 0; s <= N; s++) { const t = (s / N) * Math.PI * 2; const x = Math.cos(t) + k * Math.cos(3 * t) + 0.12 * Math.cos(9 * t), y = Math.sin(t) - k * Math.sin(3 * t) + 0.12 * Math.sin(9 * t);
    pts.push(new THREE.Vector3(x * S * 0.68, 0, -y * S * 0.68)); }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  const mk = (r, col, op) => { const geo = new THREE.TubeGeometry(curve, 700, r, 6, true); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, toneMapped: false })); m.renderOrder = 8; m.userData.op = op; g.add(m); return m; };
  const glow = mk(0.2, '#FFE7C8', 0.4), line = mk(0.08, '#FFFFFF', 1);
  const dots = []; const dm = new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, toneMapped: false }); dm.userData.op = 1;
  [-1, 0, 1].forEach((a) => [-1, 0, 1].forEach((b) => { if (Math.abs(a) + Math.abs(b) === 2) return; const d = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 12), dm); d.position.set(a * S * 0.42, 0.02, b * S * 0.42); g.add(d); dots.push(d); }));
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), dm); d.position.set(a * S * 0.62, 0.02, b * S * 0.62); g.add(d); dots.push(d); });
  const api = { g,
    set(p) { g.visible = p > 0.005; const dp = clamp(p / 0.25); dots.forEach((d, i) => d.scale.setScalar(Math.max(0.001, backOut(clamp(dp * dots.length - i))))); const lp = clamp((p - 0.15) / 0.85);
      [glow, line].forEach((m) => { const total = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(total * lp / 6) * 6); m.visible = lp > 0.002; }); },
    setAlpha(a) { [glow, line].forEach((m) => (m.material.opacity = m.userData.op * a)); dm.opacity = a; } };
  g.visible = false; return api;
}

/** road(W, plot [PW, PD]) → { g, setSide(s), gatePos(), side }. Road strip that swings around the plot: 0 = y0 side, 1 = x1, 2 = y1, 3 = x0 (continuous). */
export function road(W, plot = [30, 40], width = 9, gap = 3.4) {
  const [PW, PD] = plot; const g = new THREE.Group(); g.position.copy(W(PW / 2, PD / 2, 0.04)); const arm = new THREE.Group(); g.add(arm);
  const asphalt = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, width), new THREE.MeshStandardMaterial({ color: '#B98A63', roughness: 0.9 })); asphalt.receiveShadow = true; arm.add(asphalt);
  const kerb = new THREE.MeshStandardMaterial({ color: '#F0DCC3', roughness: 0.8 }); const k1 = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, 0.4), kerb), k2 = k1.clone(); arm.add(k1, k2);
  const dashM = new THREE.MeshBasicMaterial({ color: '#FFF4E4', toneMapped: false }); const dashes = []; for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.02, 0.28), dashM); arm.add(d); dashes.push(d); }
  const api = { g, side: 0,
    setSide(s) { api.side = s; const k0 = Math.floor(s), f = s - k0; const ease = f * f * (3 - 2 * f); const dist = (k) => ((((k % 4) + 4) % 4) % 2 === 0 ? PD / 2 : PW / 2) + gap + width / 2;
      const len = (k) => ((((k % 4) + 4) % 4) % 2 === 0 ? PW : PD) + 22; const d = lerp(dist(k0), dist(k0 + 1), ease), L = lerp(len(k0), len(k0 + 1), ease);
      g.rotation.y = s * Math.PI / 2; asphalt.position.set(0, 0, d); asphalt.scale.x = L; k1.position.set(0, 0.05, d - width / 2); k2.position.set(0, 0.05, d + width / 2); k1.scale.x = k2.scale.x = L;
      dashes.forEach((m, i) => { const x = -L / 2 + 2 + i * 4.2; m.visible = x < L / 2 - 2; m.position.set(x, 0.07, d); }); },
    gatePos() { const k = ((Math.round(api.side) % 4) + 4) % 4; return [[PW / 2, 0], [PW, PD / 2], [PW / 2, PD], [0, PD / 2]][k]; } };
  api.setSide(0); return api;
}

/** sump(W, [x, y], [w, d], depth) → { g, set(p) }. Underground tank: lid outline at ground + ghost box (seen through the ground) with water. */
export function sump(W, pos = [26, 1.8], size = [4, 3], depth = 4) {
  const [w, d] = size; const g = new THREE.Group(); g.position.copy(W(pos[0], pos[1], 0));
  const lid = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), new THREE.MeshStandardMaterial({ color: '#E9DCC8', roughness: 0.7 })); lid.position.y = 0.2; lid.castShadow = true; g.add(lid);
  const rim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.16, d)), new THREE.LineBasicMaterial({ color: BRAND.orange, toneMapped: false })); rim.position.y = 0.2; g.add(rim);
  const box = new THREE.Group(); g.add(box);
  const shell = new THREE.Mesh(new THREE.BoxGeometry(w, depth, d), new THREE.MeshBasicMaterial({ color: '#7B5A44', transparent: true, opacity: 0.35, depthTest: false, depthWrite: false })); shell.renderOrder = 9;
  const water = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, depth * 0.62, d * 0.94), new THREE.MeshBasicMaterial({ color: '#4FA3C7', transparent: true, opacity: 0.55, depthTest: false, depthWrite: false })); water.renderOrder = 10; water.position.y = -depth * 0.19;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, depth, d)), new THREE.LineBasicMaterial({ color: '#FFF4E4', transparent: true, depthTest: false, toneMapped: false })); edges.renderOrder = 11;
  box.add(shell, water, edges);
  const api = { g, set(p) { g.visible = p > 0.01; const a = clamp(p * 2), s = easeOut(clamp(p * 1.4 - 0.3)); lid.scale.setScalar(Math.max(0.001, backOut(a))); rim.scale.copy(lid.scale);
    box.visible = s > 0.01; box.position.y = -depth / 2 * s + 0.1 * (1 - s); box.scale.set(1, Math.max(0.001, s), 1); shell.material.opacity = 0.35 * s; water.material.opacity = 0.55 * s; edges.material.opacity = s; } };
  g.visible = false; return api;
}

/** overheadTank(W, [x, y], roofZ) → { g, set(p), load(a) }. Tank on four short columns on the roof; load() shows downward orange arrows to the walls below. */
export function overheadTank(W, pos = [5, 34], roofZ = 6.2, r = 2.1, h = 3.2) {
  const g = new THREE.Group(); g.position.copy(W(pos[0], pos[1], roofZ)); const rise = new THREE.Group(); g.add(rise);
  const tm = new THREE.MeshStandardMaterial({ color: '#F4EDE2', roughness: 0.55 }); const tank = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32), tm); tank.position.y = 1.6 + h / 2; tank.castShadow = true;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, 0.25, 20), new THREE.MeshStandardMaterial({ color: '#D8CBB8' })); lid.position.y = 1.6 + h + 0.12;
  const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.002, 0.06, 6, 48), new THREE.MeshBasicMaterial({ color: BRAND.orange, toneMapped: false })); band.rotation.x = Math.PI / 2; band.position.y = 1.6 + h * 0.7;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(r * 2.6, 0.3, r * 2.6), new THREE.MeshStandardMaterial({ color: '#E3D5C1' })); pad.position.y = 1.45; pad.castShadow = true;
  rise.add(tank, lid, band, pad);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.4, 0.45), new THREE.MeshStandardMaterial({ color: '#E3D5C1' })); c.position.set(a * r * 1.05, 0.7, b * r * 1.05); c.castShadow = true; rise.add(c); });
  const arrows = new THREE.Group(); g.add(arrows); const am = new THREE.MeshBasicMaterial({ color: BRAND.orange, transparent: true, toneMapped: false, depthTest: false }); const arr = [];
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => { const grp = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1, 10), am), hd = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 14), am);
    hd.rotation.x = Math.PI; grp.add(sh, hd); grp.position.set(a * r * 1.05, 0, b * r * 1.05); sh.renderOrder = hd.renderOrder = 12; arrows.add(grp); arr.push({ grp, sh, hd }); });
  const api = { g, set(p) { g.visible = p > 0.01; const s = easeOut(p); rise.position.y = -2.5 * (1 - s); rise.scale.setScalar(Math.max(0.001, backOut(clamp(p * 1.2)))); },
    load(a) { a = clamp(a); arrows.visible = a > 0.01; const L = 1 + 3.2 * easeOut(a); am.opacity = a; arr.forEach(({ sh, hd }) => { sh.scale.y = L; sh.position.y = -L / 2; hd.position.y = -L - 0.4; }); } };
  arrows.visible = false; g.visible = false; return api;
}

/** beam(W, x0, y0, x1, y1, z) → { g, set(p, red) }. A ceiling beam across a room as a ghost (white) or a warning (red). */
export function beam(W, x0, y0, x1, y1, z = 4.6, size = 0.9) {
  const a = W(x0, y0, z), b = W(x1, y1, z), len = a.distanceTo(b); const g = new THREE.Group(); g.position.copy(a.clone().add(b).multiplyScalar(0.5));
  g.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, size, size), new THREE.MeshStandardMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6, roughness: 0.6, emissive: new THREE.Color('#000000') }));
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: '#2B2A28', transparent: true, toneMapped: false })); g.add(m, e);
  const api = { g, set(p, red = 0) { g.visible = p > 0.01; const s = easeOut(p); g.scale.set(Math.max(0.001, s), 1, 1); m.material.opacity = 0.6 * clamp(p * 2);
    const c = new THREE.Color('#FFFFFF').lerp(new THREE.Color('#D93A2B'), clamp(red)); m.material.color.copy(c); m.material.emissive.set('#D93A2B').multiplyScalar(0.35 * clamp(red));
    e.material.color.set(red > 0.5 ? '#8E1F15' : '#2B2A28'); e.material.opacity = clamp(p * 2); } };
  g.visible = false; return api;
}
