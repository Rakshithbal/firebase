// Y17 kit · 3BHK house plan ideas. Three generic 3BHK layouts side by side on ONE lifted tile (Y03 side-by-side pattern):
//   A = long single floor on a narrower plot, B = wide single floor on a wider plot, C = two floors on a narrower plot (kit3d/y17/plans/y17_*.json).
// The houses come from kit/house.js (imported read-only). On top of them this kit adds the 3D props the script mentions:
// a standing checklist board, three family tags, dotted movement paths, a light shaft for A, exhaust vents, a long vs stacked pipe on C,
// a red "toilet door into the dining" leaf on A, wardrobes sliding out of plain bedroom walls on B, lofts over B's toilets, an under-stair store on C,
// a utility nook (washing machine + buckets) on B, sand room blocks, and red / teal walk paths for the mistakes. No sizes, prices or rules anywhere.
//
// Coordinates: ROW plan units (internal only, never shown): x across the row (A 0..20, B 25..57, C 62..82), y depth (0 = road side), z height above plot top.
// Pass the row W (world = (x − 41, z, 20 − y)) of full.js; K.root goes into the tileRoot. Every set(...) is a pure function of its inputs; call reset() per frame.
// Flicker rule: no two surfaces share a plane — faces / decals sit ≥ 0.04 proud and use polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildHouse, overlays } from './house.js';
import { monoSkin } from './core.js';

export const ROW = { XO: [0, 25, 62], PWS: [20, 32, 20], PD: 40, PW: 82, SH: 5.9 };
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const SAND = { dark: '#B98E64', light: '#EED7B4', mint: '#D9BE96' };

export async function loadBHKPlans(base = 'plans/') { return Promise.all(['A', 'B', 'C'].map(async (n) => (await fetch(`${base}y17_${n}.json`)).json())); }

export function buildBHK(W, plans) {
  const { XO, PWS, PD, SH } = ROW;
  const root = new THREE.Group(); const add = (o) => (root.add(o), o); const resets = [];
  const rc = (i, x, y, z = 0) => [XO[i] + x, y, z];   // plan point of layout i → row coords (for env.scr / cams)

  // ---- the three houses (house.js), each centred on its plot; sand plot slab; wooden doors (house.js doors are orange by default)
  const houses = plans.map((p, i) => { const h = buildHouse(p, { storeyH: SH }); h.root.position.copy(W(XO[i] + PWS[i] / 2, PD / 2, 0)); root.add(h.root);
    monoSkin(h.plot, SAND); h.storeys.forEach((S) => { S.doorMaterial.color.set('#8A5A3A'); S.doorMaterial.emissiveIntensity = 0; }); return h; });
  const ov = houses.map((h) => overlays(h));
  const C = houses[2], UP = C.storeys[1];
  const house = { cur: 0, lift(p) { const e = ease(p); this.cur = e; UP.group.position.y = SH + 7 * e + 5 * Math.sin(Math.PI * e); UP.group.position.x = 22 * e; },   // rises, slides out beside C, settles a little above the tile
    up(x, y, z = 0) { return rc(2, x + 22 * this.cur, y, z + UP.group.position.y); }, upper(p) { p = clamp(p); UP.group.visible = p > 0.01; UP.group.scale.y = Math.max(0.001, ease(p)); } };
  resets.push(() => { houses.forEach((h) => { h.slab.set(1); h.buildIn(1000, {}); h.glowWalls(0); h.glowWindows(0); h.root.rotation.set(0, 0, 0); h.ground.doors.forEach((d, i) => (d.open = i === 0 ? 0.3 : 0.08)); });
    UP.doors.forEach((d) => (d.open = 0.08)); house.lift(0); house.upper(1); });

  // ---- canvas boards: a thin rounded slab with a canvas face 0.05 proud (polygonOffset), on two posts; redraws only when its key changes
  function board(w, h, cw, ch, draw, opt = {}) {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d'); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const slab = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.5, 0.3, 3, 0.12), std(opt.frame || '#2B3A52', { roughness: 0.55 })); slab.position.y = h / 2; slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: tx, roughness: 0.75 }))); face.position.set(0, h / 2, 0.2); tilt.add(face);
    if (opt.posts !== false) [-w * 0.3, w * 0.3].forEach((dx) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.35, opt.lift || 1, 0.35), std('#2B3A52')); p.position.set(dx, -(opt.lift || 1) / 2, -0.05); p.castShadow = true; tilt.add(p); });
    tilt.position.y = opt.lift || 1; let key = null;
    const b = { g, tilt, w, h, redraw(k, ...args) { if (k === key) return; key = k; x.clearRect(0, 0, cw, ch); draw(x, cw, ch, ...args); tx.needsUpdate = true; },
      set(p, pos, yaw = 0, pitch = 0) { p = clamp(p); g.visible = p > 0.01; if (pos) g.position.copy(W(...pos)); g.rotation.y = yaw; tilt.rotation.x = pitch; const k = backOut(p); g.scale.set(Math.max(0.001, k), Math.max(0.001, k), 1); } };
    return b; }
  const paper = (x, cw, ch) => { x.fillStyle = '#F6EFE3'; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#D9CDBE'; x.lineWidth = 8; x.strokeRect(10, 10, cw - 20, ch - 20); };
  const tickP = (x, X, Y, s, col) => { x.strokeStyle = col; x.lineWidth = 10 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 14 * s, Y + 16 * s); x.lineTo(X + 42 * s, Y - 22 * s); x.stroke(); };

  // checklist board (stands on the tile's back margin behind B): 7 items, n ticked, item `hi` in orange
  const ITEMS = ['Bedroom \u00D7 3', 'Living room', 'Kitchen + dining', 'Bathrooms', 'Storage', 'Utility', 'Light and air'];
  const list = board(20, 15, 1040, 780, (x, cw, ch, n, hi) => { paper(x, cw, ch); x.fillStyle = '#2B2A28'; x.font = '800 54px Inter, Arial'; x.textBaseline = 'middle'; x.fillText('3BHK NEEDS', 70, 82);
    x.fillStyle = ORANGE; x.fillRect(70, 122, 160, 8);
    ITEMS.forEach((s, i) => { const y = 192 + i * 86; x.strokeStyle = '#B9AA98'; x.lineWidth = 5; x.strokeRect(74, y - 26, 52, 52); if (i < n) tickP(x, 80, y, 1, i === hi ? ORANGE : TEAL);
      x.fillStyle = i === hi ? ORANGE : '#2B2A28'; x.font = '700 58px "Cormorant", Georgia, serif'; x.fillText(s, 160, y + 2); }); }, { lift: 1.2 });
  const checklist = { pos: [41, 42.6, 0], top: [41, 42.6, 16.4], set(p, n = 0, hi = -1) { list.set(p, this.pos, 0, -0.12); list.redraw(n + '|' + hi, n, hi); } };
  resets.push(() => list.set(0));

  // family tags (small standing cards, chapters place them)
  const famBoard = (s, col) => board(6.2, 2.2, 620, 220, (x, cw, ch, hi) => { x.fillStyle = hi ? ORANGE : '#F6EFE3'; x.fillRect(0, 0, cw, ch); x.strokeStyle = hi ? '#FFD2B8' : '#D9CDBE'; x.lineWidth = 8; x.strokeRect(8, 8, cw - 16, ch - 16);
    x.fillStyle = hi ? '#FFFFFF' : col; x.font = '800 62px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, cw / 2, ch / 2 + 4); }, { lift: 0.6, posts: false });
  const fam = [famBoard('PARENTS', '#2B2A28'), famBoard('CHILDREN', '#2B2A28'), famBoard('ELDERS / GUESTS', '#2B2A28')];
  const family = { tags: fam, set(i, a, pos, hi = 0) { const b = fam[i]; b.set(a, pos, 0, -0.5); b.redraw(hi > 0.5 ? 'h' : 'n', hi > 0.5); } };
  resets.push(() => fam.forEach((b) => b.set(0)));

  // ---- dotted movement paths (row coords), coloured spheres along a smooth curve
  const dotGeo = new THREE.SphereGeometry(0.34, 10, 8);
  function dotted(pts, color, n = 36) { const curve = new THREE.CatmullRomCurve3(pts.map((q) => W(...q)), false, 'catmullrom', 0.5); const m = new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true });
    const dots = Array.from({ length: n }, (_, i) => { const d = add(new THREE.Mesh(dotGeo, m)); d.position.copy(curve.getPoint((i + 0.5) / n)); return d; });
    const head = add(new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 14), m)); const e = curve.getPoint(1), e0 = curve.getPoint(0.97); head.position.copy(e); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), e.clone().sub(e0).normalize());
    const o = { at: (u) => { const v = curve.getPoint(clamp(u)); return [v.x + 41, 20 - v.z, v.y]; }, set(p, a = 1) { p = clamp(p); m.opacity = a; dots.forEach((d, i) => (d.visible = a > 0.01 && p >= (i + 1) / n)); head.visible = a > 0.01 && p > 0.98; } };
    resets.push(() => o.set(0)); return o; }
  const Z = 1.1;
  const paths = {
    A: dotted([rc(0, 4.5, 1, Z), rc(0, 6, 8, Z), rc(0, 12, 15, Z), rc(0, 10.8, 22, Z), rc(0, 10.8, 29, Z), rc(0, 14.5, 34, Z)], '#FFF1E4'),
    B: dotted([rc(1, 14.5, 1, Z), rc(1, 16, 12, Z), rc(1, 15, 20, Z), rc(1, 9, 19.5, Z), rc(1, 9, 25, Z)], '#FFF1E4'),
    B2: dotted([rc(1, 17, 20, Z), rc(1, 23, 22, Z), rc(1, 23, 28, Z)], '#FFF1E4', 16),
    C: dotted([rc(2, 4.5, 1, Z), rc(2, 8, 9, Z), rc(2, 11, 17, Z), rc(2, 11, 26, Z), rc(2, 10.8, 32, Z)], '#FFF1E4'),
    // ch3: dining → small lobby (passage) → toilet door on A (the fix)
    lobby: dotted([rc(0, 13, 16, Z), rc(0, 10.8, 21.5, Z), rc(0, 12.2, 22, Z), rc(0, 15, 22.5, Z)], TEAL, 22),
    // ch5 mistake 3 on B: living → THROUGH the front bedroom → back bedroom (red); fix: dining → short shared lobby → back bedroom (teal)
    through: dotted([rc(1, 15, 10, Z), rc(1, 8, 10.2, Z), rc(1, 5, 13.5, Z), rc(1, 9, 18, Z), rc(1, 9, 22.5, Z), rc(1, 7, 27, Z)], RED, 34),
    shared: dotted([rc(1, 15, 21, Z), rc(1, 10, 20, Z), rc(1, 9, 22.5, Z), rc(1, 7, 27, Z)], TEAL, 24) };

  // ---- light shaft in the middle of A (soft column of light into the passage) + a bright floor patch
  const shaftTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 256; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,248,225,0)'); g.addColorStop(0.5, 'rgba(255,244,214,0.55)'); g.addColorStop(1, 'rgba(255,240,205,0.95)'); x.fillStyle = g; x.fillRect(0, 0, 8, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const shaftM = new THREE.MeshBasicMaterial({ map: shaftTex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, opacity: 0 });
  const shaftG = add(new THREE.Group()); const SX = [XO[0] + 9.2, XO[0] + 12.6], SY = [20.6, 24.6];
  const shaftBox = new THREE.Mesh(new THREE.BoxGeometry(SX[1] - SX[0], 16, SY[1] - SY[0], 1, 1, 1), shaftM); shaftBox.position.copy(W((SX[0] + SX[1]) / 2, (SY[0] + SY[1]) / 2, 8.2)); shaftG.add(shaftBox);
  const rimM = std('#F6EFE3', { roughness: 0.6 }); [[SX[0] - 0.25, SX[1] + 0.25, SY[0] - 0.25, SY[0]], [SX[0] - 0.25, SX[1] + 0.25, SY[1], SY[1] + 0.25], [SX[0] - 0.25, SX[0], SY[0], SY[1]], [SX[1], SX[1] + 0.25, SY[0], SY[1]]].forEach(([a, b, c, d]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.35, d - c), rimM); m.position.copy(W((a + b) / 2, (c + d) / 2, 5.75)); m.castShadow = true; shaftG.add(m); });
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFF3D6', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(SX[1] - SX[0] + 1.2, SY[1] - SY[0] + 1.2), patchM); patch.rotation.x = -Math.PI / 2; patch.position.copy(W((SX[0] + SX[1]) / 2, (SY[0] + SY[1]) / 2, 0.2)); shaftG.add(patch);
  const shaft = { pos: [(SX[0] + SX[1]) / 2, (SY[0] + SY[1]) / 2, 6.2], set(p) { p = clamp(p); shaftG.visible = p > 0.01; shaftM.opacity = 0.75 * p; patchM.opacity = 0.55 * p; shaftBox.scale.y = Math.max(0.001, ease(p)); shaftBox.position.y = W(0, 0, 0.2 + 8 * ease(p)).y; } };
  resets.push(() => shaft.set(0));

  // ---- exhaust vents (teal discs on outside toilet walls; the upper one rides with C's upper floor)
  const ventM = std('#D8E4E6', { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const ventSpecs = [[0, 19.4, 21.1, 1], [0, 19.4, 30.2, 1], [1, 0.6, 21.3, -1], [1, 31.4, 25.2, 1], [2, 19.4, 23.1, 1], [2, 19.4, 23.1, 1, 1]];
  const vents = ventSpecs.map(([i, x, y, dir, lvl = 0]) => { const S = houses[i].storeys[lvl]; const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 24), ventM); d.rotation.z = Math.PI / 2; g.add(d);
    for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.8), std('#33465E')); s.position.set(0.1 * dir, -0.25 + k * 0.25, 0); s.rotation.x = 0; g.add(s); }
    g.position.copy(houses[i].W(x, y, 4.35)); g.visible = false; S.group.add(g); return g; });
  const vent = { pos: ventSpecs.map(([i, x, y, , lvl = 0]) => rc(i, x, y, 4.4 + lvl * SH)), set(a, glow = 0) { vents.forEach((g) => { g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, backOut(a))); }); ventM.emissiveIntensity = 0.9 * glow; } };
  resets.push(() => vent.set(0));

  // ---- pipes on C's outside wall: a long grey run (toilets far apart) vs a short orange stack (toilets stacked)
  const pipeLong = ov[2].pipe([[19.75, 28, 0.6], [19.75, 18, 0.6], [19.75, 7, 0.6], [19.75, 7, 6.6], [19.75, 7, 11.2]], '#8FA3BC', 0.36);
  const pipeShort = ov[2].pipe([[19.75, 28, 0.6], [19.75, 28, 6], [19.75, 28, 11.4]], ORANGE, 0.4);
  const pipes = { long: pipeLong, short: pipeShort, pos: rc(2, 19.75, 28, 6) };
  resets.push(() => { pipeLong.set(0); pipeShort.set(0); });

  // ---- a red "toilet door opening onto the dining table" on A (leaf swung into the dining, red floor arc); chapters show the teal lobby fix
  const badG = add(new THREE.Group()); badG.position.copy(W(XO[0] + 16.4, 19.45, 0));
  const badM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.35, transparent: true });
  const leaf = new THREE.Mesh(new RoundedBoxGeometry(2.3, 4.6, 0.16, 2, 0.04), badM); leaf.position.set(-1.15, 2.3, 0); leaf.castShadow = true; const leafPv = new THREE.Group(); leafPv.add(leaf); badG.add(leafPv);
  const arcM = new THREE.MeshBasicMaterial(decal({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  const arc = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.3, 32, 1, Math.PI, Math.PI / 2), arcM); arc.rotation.x = -Math.PI / 2; arc.position.y = 0.22; badG.add(arc);
  const badDoor = { pos: rc(0, 15.2, 18.6, 4.8), set(p, a = 1) { p = clamp(p); badG.visible = p > 0.01 && a > 0.01; leafPv.rotation.y = 1.2 * ease(p); badM.opacity = a; arcM.opacity = 0.8 * a * p; } };
  resets.push(() => badDoor.set(0));

  // ---- wardrobes on B: a plain wall turns orange, then a wardrobe slides out of it (B bedrooms: left front, left back, right front)
  const WR = [{ c: [6, 14.95], w: 5.5, rot: 0, n: [0, -1] }, { c: [9.95, 30.5], w: 6, rot: Math.PI / 2, n: [-1, 0] }, { c: [26.5, 18.95], w: 6, rot: 0, n: [0, -1] }];
  const wardM = std('#9B6A43', { roughness: 0.55 }), seamM = std('#5C3B24'), wallHiM = new THREE.MeshStandardMaterial(decal({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35, transparent: true, opacity: 0 }));
  const wards = WR.map(({ c, w, rot, n }) => { const Wb = houses[1].W; const g = new THREE.Group(); houses[1].ground.group.add(g);
    const hi = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 4.6, 0.06), wallHiM); const body = new THREE.Group(); const D = 1.6;
    const bx = new THREE.Mesh(new RoundedBoxGeometry(w, 4.4, D, 2, 0.06), wardM); bx.position.set(0, 2.3, 0); bx.castShadow = true; body.add(bx);
    for (let k = 1; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.0, 0.05), seamM); s.position.set(-w / 2 + k * w / 3, 2.3, D / 2 + 0.03); body.add(s); }
    const anchor = new THREE.Group(); anchor.position.copy(Wb(c[0], c[1], 0)); anchor.rotation.y = Math.atan2(n[0], -n[1]); g.add(anchor);
    hi.position.set(0, 2.5, -0.72); anchor.add(hi); body.position.z = 0; anchor.add(body);
    return { g, hi, body, set(wall, p) { wall = clamp(wall); p = clamp(p); hi.visible = wall > 0.01; wallHiM.opacity = 0.75 * wall; body.visible = p > 0.01; body.scale.z = Math.max(0.001, ease(p)); body.position.z = -0.8 * (1 - ease(p)); } }; });
  const wardrobes = { pos: WR.map(({ c }) => rc(1, c[0], c[1], 5)), set(wall, p) { wards.forEach((w, i) => w.set(clamp(wall * 3 - i), clamp(p * 3 - i))); } };
  resets.push(() => wardrobes.set(0, 0));

  // ---- lofts above B's toilets and lobbies (a slab near the top of the walls with boxes / suitcases on it)
  const loftM = std('#C9B79C', { roughness: 0.7 }); const boxCols = ['#B5714A', '#7F8FA6', '#D9A274', '#8A6A52'];
  const LOFTS = [[1.3, 16.3, 6.7, 21.7], [7.3, 16.3, 10.7, 21.7], [25.3, 20.3, 30.7, 25.7], [21.3, 20.3, 24.7, 25.7]];
  const loftG = LOFTS.map(([x0, y0, x1, y1], k) => { const Wb = houses[1].W; const g = new THREE.Group(); houses[1].ground.group.add(g);
    const sl = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.25, y1 - y0), loftM); sl.position.copy(Wb((x0 + x1) / 2, (y0 + y1) / 2, 4.35)); sl.castShadow = sl.receiveShadow = true; g.add(sl);
    for (let j = 0; j < 3; j++) { const bw = 1.2 + ((j + k) % 2) * 0.5, bh = 0.6 + (j % 2) * 0.25; const b = new THREE.Mesh(new RoundedBoxGeometry(bw, bh, 1.2, 2, 0.06), std(boxCols[(j + k) % 4], { roughness: 0.6 }));
      b.position.copy(Wb(x0 + 0.9 + j * ((x1 - x0 - 1.8) / 2), (y0 + y1) / 2 + (j % 2 ? 0.6 : -0.5), 4.48 + bh / 2)); b.castShadow = true; g.add(b); }
    return g; });
  const lofts = { pos: [rc(1, 4, 19, 5.4), rc(1, 28, 23, 5.4)], set(p) { loftG.forEach((g, i) => { const k = backOut(clamp(p * 2 - i * 0.3)); g.visible = k > 0.01; g.scale.set(1, Math.max(0.001, k), 1); g.position.y = 4.4 * (1 - Math.min(1, k)) * 0; }); } };
  resets.push(() => lofts.set(0));

  // ---- under-stair store on C (shelf unit against the stair wall, in the passage) + a utility nook beside B's kitchen
  const shelfG = new THREE.Group(); C.ground.group.add(shelfG); { const Wc = C.W; const fr = std('#9B6A43', { roughness: 0.55 });
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.4, 6.2), fr); back.position.copy(Wc(12.55, 18.6, 1.7)); shelfG.add(back);
    for (let k = 0; k < 4; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 6.2), fr); s.position.copy(Wc(12.0, 18.6, 0.2 + k * 1.05)); s.castShadow = true; shelfG.add(s);
      if (k < 3) for (let j = 0; j < 3; j++) { const b = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.6, 1.3, 2, 0.05), std(boxCols[(j + k) % 4], { roughness: 0.6 })); b.position.copy(Wc(12.0, 16.4 + j * 2.1, 0.6 + k * 1.05)); b.castShadow = true; shelfG.add(b); } } }
  const stairStore = { pos: rc(2, 12, 18.6, 3.4), set(p) { p = clamp(p); shelfG.visible = p > 0.01; shelfG.scale.setScalar(Math.max(0.001, backOut(p))); shelfG.position.set(0, 0, 0); } };
  resets.push(() => stairStore.set(0));
  const utilG = new THREE.Group(); houses[1].ground.group.add(utilG); { const Wb = houses[1].W;
    const wm = new THREE.Mesh(new RoundedBoxGeometry(2.3, 2.8, 2.3, 3, 0.18), std('#F2F2EE', { roughness: 0.35 })); wm.position.copy(Wb(18.5, 34.5, 1.4)); wm.castShadow = true; utilG.add(wm);
    const port = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.1, 28), std('#33465E', { roughness: 0.2 })); port.rotation.x = Math.PI / 2; port.position.copy(Wb(18.5, 33.3, 1.3)); utilG.add(port);
    [[17.4, 30.2, '#5E86B0'], [19.4, 30.4, '#7F8FA6']].forEach(([x, y, c]) => { const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 1.3, 20), std(c, { roughness: 0.5 })); bk.position.copy(Wb(x, y, 0.75)); bk.castShadow = true; utilG.add(bk); });
    const rack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 1.0), std('#9B6A43')); rack.position.copy(Wb(18.5, 37.1, 4.0)); utilG.add(rack); }
  const utility = { pos: rc(1, 18.5, 33, 3.5), set(p) { p = clamp(p); utilG.visible = p > 0.01; utilG.children.forEach((m, i) => m.scale.setScalar(Math.max(0.001, backOut(clamp(p * 1.6 - i * 0.12))))); } };
  resets.push(() => utility.set(0));

  // ---- sand room blocks (ch1: the list becomes rooms) on B, and highlight zones
  const blk = (i, r, h = 1.0) => { const b = ov[i].block(r[0] + 0.45, r[1] + 0.45, r[2] - 0.45, r[3] - 0.45, h, '#E8CFA8'); b.m.material.opacity = 0.92; b.m.position.y += 0.15; return b; };
  const BR = plans[1].rooms.map((r) => r.r);
  const blocks = { bed: [4, 7, 8].map((k) => blk(1, BR[k])), living: [blk(1, BR[0])], kitchen: [blk(1, BR[11]), blk(1, BR[1])], bath: [5, 9].map((k) => blk(1, BR[k])), store: [blk(1, BR[2])], util: [blk(1, BR[3])] };
  const blockSet = (name, p) => blocks[name].forEach((b, i) => { b.set(clamp(p * 1.4 - i * 0.2)); });
  resets.push(() => Object.keys(blocks).forEach((k) => blockSet(k, 0)));
  const zones = {};
  const zone = (key, i, r, color) => { const z = ov[i].zone(r[0] + 0.3, r[1] + 0.3, r[2] - 0.3, r[3] - 0.3, color, 0.24); z.m.material.emissiveIntensity = color === RED ? 0.6 : 0.4; z.m.material.depthWrite = false; zones[key] = z; resets.push(() => z.set(0)); return z; };
  const AR = plans[0].rooms.map((r) => r.r), CR = plans[2].rooms.map((r) => r.r);
  zone('aMid', 0, AR[3], ORANGE); zone('aMidRed', 0, AR[3], RED); zone('aLobby', 0, [8.5, 20, 13, 25], TEAL); zone('aDining', 0, AR[2], RED); zone('aToilets', 0, [13, 20, 19, 31], ORANGE);
  zone('aLine', 0, [1, 4, 19, 38], ORANGE);
  [4, 7, 8].forEach((k, j) => zone('bBed' + j, 1, BR[k], ORANGE)); zone('bWide', 1, [1, 4, 31, 38], ORANGE); zone('bBedRed', 1, BR[4], RED); zone('bLobby', 1, BR[6], TEAL);
  zone('bCorr', 1, BR[6], '#8FA3BC'); zone('bCorr2', 1, BR[10], '#8FA3BC');
  zone('cBed', 2, CR[6], ORANGE); zone('cToilet', 2, CR[5], ORANGE); zone('cStairs', 2, CR[3], '#8FA3BC');
  const upZ = (key, r, color) => { const m = new THREE.Mesh(new THREE.BoxGeometry(r[2] - r[0] - 0.6, 0.04, r[3] - r[1] - 0.6), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, emissive: new THREE.Color(color), emissiveIntensity: 0.15 }));
    m.position.copy(C.W((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.24)); UP.group.add(m); const z = { set(p, op = 0.55) { m.visible = p > 0.01; m.material.opacity = op * clamp(p); } }; zones[key] = z; resets.push(() => z.set(0)); return z; };
  const UR = plans[2].upper[0].rooms.map((r) => r.r);
  upZ('cUpToilet', UR[3], ORANGE); upZ('cUpBeds', [1, 4, 19, 13], ORANGE); upZ('cUpBeds2', UR[6], ORANGE);

  // ---- camera framings (row coords; s = px per unit at the focus)
  const cams = {
    wide: { s: 15.5, yaw: -0.42, pitch: 0.98, tx: 960, ty: 560, fx: 41, fy: 21, fz: 2 },
    high: { s: 15, yaw: -0.2, pitch: 1.2, tx: 960, ty: 520, fx: 41, fy: 22, fz: 2 },
    list: { s: 30, yaw: -0.12, pitch: 0.6, tx: 1220, ty: 500, fx: 41, fy: 42, fz: 8.6 },
    A: { s: 26, yaw: -0.5, pitch: 0.98, tx: 1180, ty: 560, fx: 10, fy: 21, fz: 2 },
    B: { s: 22, yaw: -0.4, pitch: 1.0, tx: 1150, ty: 560, fx: 41, fy: 21, fz: 2 },
    C: { s: 24, yaw: -0.55, pitch: 0.9, tx: 1180, ty: 600, fx: 72, fy: 21, fz: 4 },
    Cup: { s: 19, yaw: -0.42, pitch: 1.0, tx: 1020, ty: 600, fx: 84, fy: 22, fz: 4 },
    Amid: { s: 38, yaw: -0.4, pitch: 1.2, tx: 1200, ty: 580, fx: 9, fy: 23, fz: 1.5 },
    Bleft: { s: 34, yaw: -0.35, pitch: 1.04, tx: 1200, ty: 580, fx: 32, fy: 20, fz: 1.5 },
    Bback: { s: 32, yaw: -0.3, pitch: 1.0, tx: 1180, ty: 560, fx: 44, fy: 28, fz: 2 } };

  const K = { root, W, rc, houses, ov, house, checklist, family, paths, shaft, vent, pipes, badDoor, wardrobes, lofts, stairStore, utility, blocks, blockSet, zones, cams, ITEMS,
    reset() { resets.forEach((f) => f()); } };
  K.reset();
  return K;
}
