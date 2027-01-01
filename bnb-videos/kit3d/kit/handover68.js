// Y68 handover kit (Before the final payment — the handover snag list). On the lifted 30×40 tile: a FINISHED single-floor cream house with a roof that
// lifts away (cut-away) or hinges open like a lid (its underside shows a ceiling damp spot); five rooms (living · kitchen · bedroom · bath · utility);
// all props as 3D objects: a kit tray (notebook, pen, coin, small lamp, bucket, phone), a SNAG BOARD on an easel by the gate (rows appear, tick teal),
// a final-payment token under a glass cover, a tapping coin + ripple rings, an orange sticker, floor snags (chipped edge, empty joint), a crack decal
// at a window corner, a spreading damp patch, paint drips + a splash on glass, an interior door that swings (scrape arc), a key ring, a sliding window
// (grit, crack, frame gap + rain streak), an overhead tank that fills, taps + streams, a basin drip, a bucket that tips on the bath floor (water pools
// or runs to the drain), terrace water to a rainwater outlet, ceiling lights, fans, sockets + a test lamp, a switch plate, a distribution board with
// blank label tags, doorbell / pump / geyser / outdoor light, a wiring-plan sheet, a who·by-when card, a document folder, red snag pins that turn teal.
// NO prices, sizes, widths, slopes, percentages, periods or amounts anywhere. Every set(...) is pure; call reset() per frame.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height. Tile top = −1.22.
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes keep small gaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVY = '#0E2440', INKC = '#1B2A3C', WATER = '#4FA3E0';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#000000'), cWATER = new THREE.Color(WATER);
const toneC = (tone) => (tone === 'red' ? cRED : tone === 'teal' ? cTEAL : tone === 'orange' ? cORANGE : null);
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function bar(parent, a, b, r, m) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s, it = '') => (x.font = `${it}700 ${s}px Cormorant, Georgia`);
const fit = (x, s, maxW, size, f = corm) => { let fs = size; f(x, fs); while (x.measureText(s).width > maxW && fs > 16) f(x, (fs -= 2)); };
function tickPath(x, cx, cy, s, col, lw = 10) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 15 * s); x.stroke(); }
const header = (x, w, s, col = NAVY, hgt = 110, size = 46) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 9000, 9000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, size); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
const glowTex = (() => { let t = null; return () => t || (t = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.35, 'rgba(255,220,150,0.55)'); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }).t); })();

export function buildHandover(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, B = ZT + 0.004;
  // =============== HOUSE ===============
  const X0 = 3, X1 = 27, Y0 = 12, Y1 = 34, T = 0.5, ZP = B + 1.2, ZW = ZP + 9, FZ = ZP + 0.045;
  const plinthM = std('#D9CDBB', { roughness: 0.9 }), plasterM = std('#F3E6D2', { roughness: 0.88 }), innerM = std('#F8EEDF', { roughness: 0.9 }), trimM = std('#E2CDB0', { roughness: 0.8 });
  const frameM = std('#8A5A3A', { roughness: 0.6 }), doorM = std('#A8744E', { roughness: 0.6 }), metalM = std('#8D97A3', { roughness: 0.4, metalness: 0.5 }), darkM = std('#2C3B52', { roughness: 0.7 });
  const glassM = new THREE.MeshStandardMaterial({ color: '#A9CFF2', roughness: 0.15, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25, transparent: true, opacity: 0.78 });
  const houseG = add(new THREE.Group());
  box(houseG, X0 - 0.35, X1 + 0.35, Y0 - 0.35, Y1 + 0.35, B, ZP, plinthM);
  // steps at the front door
  box(houseG, 9.7, 13.0, Y0 - 1.6, Y0 - 0.37, B, ZP - 0.6, plinthM); box(houseG, 9.7, 13.0, Y0 - 2.6, Y0 - 1.62, B, ZP - 1.0, plinthM);
  // floors (canvas decals 0.045 proud of the plinth top)
  const floorTex = (w, h, tile, a, b, grout) => canvasTex(Math.round(w * 40), Math.round(h * 40), (x, cw, ch) => { x.fillStyle = grout; x.fillRect(0, 0, cw, ch); const s = tile * 40;
    for (let j = 0; j * s < ch; j++) for (let i = 0; i * s < cw; i++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(i * s + 2, ch - (j + 1) * s + 2, s - 4, s - 4); } }).t;
  const floor = (x0, x1, y0, y1, tile, a, b, grout) => { const w = x1 - x0, h = y1 - y0; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std('#FFFFFF', decal({ map: floorTex(w, h, tile, a, b, grout), roughness: 0.55 })));
    m.rotation.x = -Math.PI / 2; m.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, FZ)); m.receiveShadow = true; houseG.add(m); return m; };
  const LX0 = X0 + T / 2, LY0 = Y0 + T / 2;   // living floor origin (tile grid 1.5 ft from here)
  floor(LX0, 15 - T / 2, LY0, 23 - T / 2, 1.5, '#EFE7DA', '#E7DDCC', '#B9AE9E');
  floor(X0 + T / 2, 15 - T / 2, 23 + T / 2, Y1 - T / 2, 1.5, '#E9E2D6', '#E1D8C8', '#B9AE9E');
  floor(15 + T / 2, X1 - T / 2, Y0 + T / 2, 25 - T / 2, 1.5, '#EDE3D2', '#E4D8C4', '#B9AE9E');
  floor(15 + T / 2, 21.5 - T / 2, 25 + T / 2, Y1 - T / 2, 0.75, '#D8E6EE', '#CBDCE6', '#9FB3C0');
  floor(21.5 + T / 2, X1 - T / 2, 25 + T / 2, Y1 - T / 2, 0.75, '#E0DDD6', '#D6D2C9', '#A9A49A');
  // walls with openings: along x at y (thickness T), along y at x
  const wallX = (y, x0, x1, ops = [], m = plasterM) => { let cx = x0; const segs = [...ops].sort((a, b) => a.a - b.a);
    segs.forEach((o) => { if (o.a > cx) box(houseG, cx, o.a, y - T / 2, y + T / 2, ZP + 0.003, ZW, m); if (o.z0 > ZP + 0.01) box(houseG, o.a, o.b, y - T / 2, y + T / 2, ZP + 0.003, o.z0, m); if (o.z1 < ZW - 0.01) box(houseG, o.a, o.b, y - T / 2, y + T / 2, o.z1, ZW, m); cx = o.b; });
    if (cx < x1) box(houseG, cx, x1, y - T / 2, y + T / 2, ZP + 0.003, ZW, m); };
  const wallY = (x, y0, y1, ops = [], m = plasterM) => { let cy = y0; const segs = [...ops].sort((a, b) => a.a - b.a);
    segs.forEach((o) => { if (o.a > cy) box(houseG, x - T / 2, x + T / 2, cy, o.a, ZP + 0.003, ZW, m); if (o.z0 > ZP + 0.01) box(houseG, x - T / 2, x + T / 2, o.a, o.b, ZP + 0.003, o.z0, m); if (o.z1 < ZW - 0.01) box(houseG, x - T / 2, x + T / 2, o.a, o.b, o.z1, ZW, m); cy = o.b; });
    if (cy < y1) box(houseG, x - T / 2, x + T / 2, cy, y1, ZP + 0.003, ZW, m); };
  const LW = { a: 4.5, b: 7.5, z0: ZP + 3, z1: ZP + 7 }, FD = { a: 10, b: 12.6, z0: ZP, z1: ZP + 7.2 }, BW = { a: 19, b: 24, z0: ZP + 3, z1: ZP + 7 };
  wallX(Y0, X0 - T / 2, X1 + T / 2, [LW, FD, BW]);                            // front
  wallX(Y1, X0 - T / 2, X1 + T / 2, [{ a: 6, b: 9, z0: ZP + 3.5, z1: ZP + 6.5 }]);   // back (kitchen window)
  wallY(X0, Y0 + T / 2, Y1 - T / 2, [{ a: 17, b: 20, z0: ZP + 3, z1: ZP + 7 }]);      // left
  wallY(X1, Y0 + T / 2, Y1 - T / 2, [{ a: 15.5, b: 20.5, z0: ZP + 3, z1: ZP + 7 }, { a: 28, b: 31, z0: ZP, z1: ZP + 7.2 }]);   // right (bedroom window, utility door)
  wallX(23, X0 + T / 2, 15 - T / 2, [{ a: 11, b: 13.6, z0: ZP, z1: ZP + 7.4 }], innerM);      // living | kitchen
  wallY(15, Y0 + T / 2, Y1 - T / 2, [{ a: 15.2, b: 18.2, z0: ZP, z1: ZP + 7.4 }, { a: 26.5, b: 29, z0: ZP, z1: ZP + 7.4 }], innerM);   // living/kitchen | bedroom/bath
  wallX(25, 15 + T / 2, X1 - T / 2, [{ a: 17, b: 19.5, z0: ZP, z1: ZP + 7.4 }, { a: 23, b: 25.5, z0: ZP, z1: ZP + 7.4 }], innerM);   // bedroom | bath/utility
  wallY(21.5, 25 + T / 2, Y1 - T / 2, [], innerM);   // bath | utility
  // top trim band (sits on the wall tops, 0.003 above)
  [[X0 - 0.4, X1 + 0.4, Y0 - 0.4, Y0 + 0.3], [X0 - 0.4, X1 + 0.4, Y1 - 0.3, Y1 + 0.4], [X0 - 0.4, X0 + 0.3, Y0 + 0.32, Y1 - 0.32], [X1 - 0.3, X1 + 0.4, Y0 + 0.32, Y1 - 0.32]].forEach(([a, b2, c, d]) => box(houseG, a, b2, c, d, ZW + 0.003, ZW + 0.45, trimM));
  // windows: frame ring + glass inside the hole
  const winFrame = (x0, x1, z0, z1, y = Y0, axis = 'x') => { const g = new THREE.Group(); houseG.add(g); const f = 0.18, d0 = y - T / 2 - 0.08, d1 = y + T / 2 + 0.08;
    if (axis === 'x') { box(g, x0, x1, d0, d1, z0, z0 + f, frameM); box(g, x0, x1, d0, d1, z1 - f, z1, frameM); box(g, x0, x0 + f, d0, d1, z0 + f + 0.01, z1 - f - 0.01, frameM); box(g, x1 - f, x1, d0, d1, z0 + f + 0.01, z1 - f - 0.01, frameM); }
    else { box(g, d0, d1, x0, x1, z0, z0 + f, frameM); box(g, d0, d1, x0, x1, z1 - f, z1, frameM); box(g, d0, d1, x0, x0 + f, z0 + f + 0.01, z1 - f - 0.01, frameM); box(g, d0, d1, x1 - f, x1, z0 + f + 0.01, z1 - f - 0.01, frameM); }
    return g; };
  winFrame(LW.a, LW.b, LW.z0, LW.z1); const lwGlass = box(houseG, LW.a + 0.18, LW.b - 0.18, Y0 - 0.03, Y0 + 0.03, LW.z0 + 0.18, LW.z1 - 0.18, glassM, false);
  winFrame(6, 9, ZP + 3.5, ZP + 6.5, Y1); box(houseG, 6.18, 8.82, Y1 - 0.03, Y1 + 0.03, ZP + 3.68, ZP + 6.32, glassM, false);
  winFrame(17, 20, ZP + 3, ZP + 7, X0, 'y'); box(houseG, X0 - 0.03, X0 + 0.03, 17.18, 19.82, ZP + 3.18, ZP + 6.82, glassM, false);
  winFrame(15.5, 20.5, ZP + 3, ZP + 7, X1, 'y'); box(houseG, X1 - 0.03, X1 + 0.03, 15.68, 20.32, ZP + 3.18, ZP + 6.82, glassM, false);
  // front door (closed) + frame
  box(houseG, FD.a, FD.a + 0.2, Y0 - T / 2 - 0.08, Y0 + T / 2 + 0.08, ZP, FD.z1, frameM); box(houseG, FD.b - 0.2, FD.b, Y0 - T / 2 - 0.08, Y0 + T / 2 + 0.08, ZP, FD.z1, frameM);
  box(houseG, FD.a, FD.b, Y0 - T / 2 - 0.08, Y0 + T / 2 + 0.08, FD.z1 - 0.2, FD.z1, frameM); box(houseG, FD.a + 0.22, FD.b - 0.22, Y0 - 0.12, Y0 + 0.12, ZP + 0.02, FD.z1 - 0.22, doorM);
  const lockM = std('#C8A24A', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color('#000000') }); box(houseG, 12.0, 12.25, Y0 - 0.22, Y0 - 0.13, ZP + 3.3, ZP + 3.9, lockM);
  // utility + inner doorway leaves (simple, fixed open) — not needed; kitchen counter + sink
  box(houseG, X0 + 0.3, 10.5, Y1 - 2.3, Y1 - 0.3, ZP + 0.003, ZP + 2.9, std('#CBB8A0', { roughness: 0.7 })); box(houseG, X0 + 0.25, 10.55, Y1 - 2.35, Y1 - 0.28, ZP + 2.903, ZP + 3.15, std('#6E6A66', { roughness: 0.4 }));
  box(houseG, 6.2, 8.2, Y1 - 1.9, Y1 - 0.7, ZP + 3.152, ZP + 3.18, std('#9AA6B2', { roughness: 0.3, metalness: 0.5 }));
  // bath fittings: basin on the back wall, toilet, shower head, floor drain; utility drain
  const sanM = std('#F6F4EF', { roughness: 0.3 });
  box(houseG, 16.2, 18.0, Y1 - 1.6, Y1 - 0.26, ZP + 2.5, ZP + 3.0, sanM); bar(houseG, [17.1, Y1 - 0.6, ZP + 0.02], [17.1, Y1 - 0.6, ZP + 2.5], 0.12, metalM);
  { const tg = new THREE.Group(); houseG.add(tg); box(tg, 19.6, 21.0, 30.6, 31.8, ZP + 0.003, ZP + 1.5, sanM); box(tg, 19.7, 20.9, 31.8, Y1 - 0.26, ZP + 1.0, ZP + 2.6, sanM); }
  bar(houseG, [15.3, 26.6, ZP + 6.5], [16.0, 26.6, ZP + 6.3], 0.07, metalM);
  const drainM = std('#5F6F86', { roughness: 0.4, metalness: 0.5, emissive: new THREE.Color('#000000') });
  const DR = [18.2, 28.2]; const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 20), drainM); drain.position.copy(P(DR[0], DR[1], FZ + 0.03)); houseG.add(drain);
  { const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.02, 20), darkM); gr.position.copy(P(24.2, 29.5, FZ + 0.03)); houseG.add(gr); }
  // geyser (wall-hung drum) in the bath, over the toilet
  const geyM = std('#F2F0EA', { roughness: 0.35, emissive: new THREE.Color('#000000') }); const gey = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.8, 20), geyM); gey.rotation.z = Math.PI / 2; gey.position.copy(P(20.2, Y1 - 0.9, ZP + 6.6)); gey.castShadow = true; houseG.add(gey);
  const geyLed = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std('#333333', { emissive: new THREE.Color('#000000') })); geyLed.position.copy(P(20.2, Y1 - 1.47, ZP + 6.6)); houseG.add(geyLed);
  const house = { centre: [15, 23, 5], front: [15, Y0, 5], living: [9, 17.5, 1], kitchen: [9, 28.5, 1], bed: [21, 18.5, 1], bath: [18.2, 29.5, 1], util: [24.2, 29.5, 1], at: { X0, X1, Y0, Y1, ZP, ZW, FZ } };

  // =============== ROOF (lifts away or hinges open at the back edge) ===============
  const roofPiv = add(new THREE.Group()); roofPiv.position.copy(P(0, Y1 + 0.45, ZW + 0.453)); const roofG = new THREE.Group(); roofPiv.add(roofG); roofG.position.copy(P(0, -(Y1 + 0.45), -(ZW + 0.453)));
  const roofM = std('#E9DBC6', { roughness: 0.85 }), terrM = std('#D9C9B2', { roughness: 0.9 });
  box(roofG, X0 - 0.45, X1 + 0.45, Y0 - 0.45, Y1 + 0.45, ZW + 0.456, ZW + 1.25, roofM);
  { const z0 = ZW + 1.253, z1 = ZW + 3.3; box(roofG, X0 - 0.45, X1 + 0.45, Y0 - 0.45, Y0 + 0.05, z0, z1, plasterM); box(roofG, X0 - 0.45, X1 + 0.45, Y1 - 0.05, Y1 + 0.45, z0, z1, plasterM);
    box(roofG, X0 - 0.45, X0 + 0.05, Y0 + 0.07, Y1 - 0.07, z0, z1, plasterM); box(roofG, X1 - 0.05, X1 + 0.45, Y0 + 0.07, Y1 - 0.07, z0, z1, plasterM); }
  const terr = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0 - 0.2, Y1 - Y0 - 0.2), std('#FFFFFF', decal({ map: floorTex(X1 - X0 - 0.2, Y1 - Y0 - 0.2, 2, '#DCCDB6', '#D4C4AC', '#B5A68F'), roughness: 0.9 })));
  terr.rotation.x = -Math.PI / 2; terr.position.copy(P(15, 23, ZW + 1.3)); terr.receiveShadow = true; roofG.add(terr);
  // rainwater outlet (front-right corner) + spout through the parapet
  const OUT = [26.2, 12.6]; { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 18), darkM); o.position.copy(P(OUT[0], OUT[1], ZW + 1.34)); roofG.add(o);
    bar(roofG, [OUT[0], Y0 + 0.2, ZW + 1.6], [OUT[0], Y0 - 1.4, ZW + 1.3], 0.22, std('#7A8696', { roughness: 0.5 })); }
  const terrWaterM = new THREE.MeshStandardMaterial(decal({ color: '#2F7FD0', roughness: 0.1, transparent: true, opacity: 0.75, emissive: cWATER.clone(), emissiveIntensity: 0.15, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const terrWater = new THREE.Mesh(new THREE.CircleGeometry(1, 40), terrWaterM); terrWater.rotation.x = -Math.PI / 2; roofG.add(terrWater);
  const spoutStream = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1, 10), new THREE.MeshStandardMaterial({ color: WATER, transparent: true, opacity: 0.7, emissive: cWATER.clone(), emissiveIntensity: 0.2 })); roofG.add(spoutStream);
  // ceiling damp spot on the slab underside (over the bedroom): shows when the roof hinges open
  const dampTex = canvasTex(256, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(96,72,46,0.95)'); g.addColorStop(0.55, 'rgba(120,92,62,0.8)'); g.addColorStop(0.82, 'rgba(100,76,50,0.55)'); g.addColorStop(1, 'rgba(110,86,60,0)'); x.fillStyle = g; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill(); }).t;
  const ceilDampM = new THREE.MeshStandardMaterial(decal({ map: dampTex, transparent: true, roughness: 0.9, emissive: new THREE.Color('#000000'), depthWrite: false }));
  const ceilDamp = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), ceilDampM); ceilDamp.rotation.x = Math.PI / 2; ceilDamp.position.copy(P(21, 18.5, ZW + 0.4)); roofG.add(ceilDamp);
  let hingeA = 0;
  const roof = { top: [15, 23, ZW + 4], outlet: [OUT[0], OUT[1], ZW + 2.2],
    get underside() { const py = Y1 + 0.45, pz = ZW + 0.453, f = py - 18.5, u = -0.6; const fp = f * Math.cos(hingeA) - u * Math.sin(hingeA), up = f * Math.sin(hingeA) + u * Math.cos(hingeA); return [21, py - fp, pz + up]; },
    // up: 0 seated → 1 lifted away (hidden); hinge: 0 flat → 1 open like a lid (underside to the camera); water: terrace sheet 0..1 (flows to the outlet); damp 0..1; fixed 0..1
    set(up = 0, hinge = 0, water = 0, damp = 0, fixed = 0) { const u = ease(up); roofPiv.visible = u < 0.98; roofPiv.position.copy(P(0, Y1 + 0.45, ZW + 0.453 + 34 * u)); hingeA = 1.78 * ease(hinge); roofPiv.rotation.x = -hingeA;
      const wv = clamp(water); terrWater.visible = wv > 0.01; const cx = 15 + (OUT[0] - 15) * clamp(wv * 1.3 - 0.3), cy = 23 + (OUT[1] - 23) * clamp(wv * 1.3 - 0.3);
      terrWater.position.copy(P(cx, cy, ZW + 1.36)); terrWater.scale.set(Math.max(0.01, 1.5 + 5 * Math.sin(Math.PI * Math.min(1, wv * 1.1)) * (1 - 0.6 * clamp(wv * 1.3 - 0.3))), Math.max(0.01, 1.5 + 4 * Math.sin(Math.PI * Math.min(1, wv * 1.1))), 1);
      const sv = clamp(wv * 2 - 1) * (1 - clamp(wv * 4 - 3.6)); spoutStream.visible = sv > 0.01; spoutStream.scale.set(1, Math.max(0.01, 5 * sv), 1); spoutStream.position.copy(P(OUT[0], Y0 - 1.6, ZW + 1.2 - 2.5 * sv));
      ceilDamp.visible = damp > 0.01; ceilDamp.scale.setScalar(Math.max(0.01, 0.2 + 0.8 * easeOut(damp)) * (1 - 0.9 * ease(fixed))); ceilDampM.opacity = clamp(damp) * (1 - ease(fixed));
      ceilDampM.emissive.copy(cRED).multiplyScalar(0.35 * clamp(damp) * (1 - clamp(fixed))); } };
  R(() => roof.set(1, 0));

  // =============== BOARDS (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset) ===============
  const legM = std('#5F6F86', { roughness: 0.6 });
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? B)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    if (legs) { if (o.easel) { [-w * 0.3, w * 0.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs + h * 0.6, 0.22), legM); l.position.set(dx, (legs + h * 0.6) / 2, -0.14); l.rotation.x = 0.06; l.castShadow = true; rise.add(l); });
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.2, legs + h * 0.7, 0.2), legM); bk.position.set(0, (legs + h * 0.7) / 2 - 0.1, -1.1); bk.rotation.x = -0.32; bk.castShadow = true; rise.add(bk);
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.16, 0.5), legM); ledge.position.set(0, legs - 0.12, 0.08); ledge.castShadow = true; rise.add(ledge); }
      else [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); }); }
    const tilt = new THREE.Group(); tilt.position.y = legs; tilt.rotation.x = o.tilt || 0; rise.add(tilt);
    const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8, emissive: new THREE.Color('#000000') }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? B; const b = { g, tilt, face, faceM, w, h, top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw,
      set(p, ux = 1, off = null, drop = false) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); g.position.copy(P(x + (off ? off[0] : 0), y + (off ? off[1] : 0), zb + (off ? off[2] || 0 : 0)));
        if (drop) { rise.position.y = 7 * (1 - easeOut(p)); rise.scale.set(Math.max(0.02, clamp(ux)), 1, 1); }
        else { rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } },
      tint(tone, k) { const c = toneC(tone); faceM.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.25 * clamp(k) : 0); } };
    R(() => { b.set(0); b.tint(null, 0); }); return b; }
  function slab(parent, w, h, texF, o = {}) { const g = new THREE.Group(); parent.add(g); rbox(g, w + 0.16, h + 0.16, 0.14, 0.05, std(o.frame || '#D6CCBE', { roughness: 0.7 }));
    const fm = new THREE.MeshStandardMaterial(decal({ map: texF, roughness: 0.75, emissive: new THREE.Color('#000000') })); const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); f.position.z = 0.07 + 0.04; g.add(f); return { g, fm }; }

  // front compound wall with a gate gap (x 12.4 … 17.6)
  const cwM = std('#E8D8C0', { roughness: 0.9 }); box(houseG, 0.2, 12.4, 0.3, 0.9, B, B + 2.2, cwM); box(houseG, 17.6, 29.8, 0.3, 0.9, B, B + 2.2, cwM);
  box(houseG, 11.9, 12.6, 0.15, 1.05, B, B + 3.0, trimM); box(houseG, 17.4, 18.1, 0.15, 1.05, B, B + 3.0, trimM);
  // path from the gate to the steps
  { const pm = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 8.4), std('#CDBFA9', decal({ roughness: 0.9 }))); pm.rotation.x = -Math.PI / 2; pm.position.copy(P(15, 5.2, B + 0.05)); pm.receiveShadow = true; houseG.add(pm);
    const pm2 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), std('#CDBFA9', decal({ roughness: 0.9 }))); pm2.rotation.x = -Math.PI / 2; pm2.position.copy(P(12.9, 8.5, B + 0.055)); pm2.receiveShadow = true; houseG.add(pm2); }

  // =============== SNAG BOARD (easel by the gate) ===============
  const ROWS = [['hollow tile', 'living'], ['chipped edge', 'living'], ['crack at window', 'living'], ['damp patch', 'bedroom'], ['paint on glass', 'living'],
    ['door scrapes', 'bedroom'], ['gap at frame', 'bedroom'], ['drip under basin', 'bath'], ['water pools', 'bath'], ['light not working', 'kitchen'], ['dead socket', 'living']];
  const camIcon = (x, cx, cy, s, col) => { x.save(); x.fillStyle = col; x.beginPath(); x.roundRect(cx - 16 * s, cy - 10 * s, 32 * s, 22 * s, 4 * s); x.fill(); x.fillRect(cx - 6 * s, cy - 15 * s, 12 * s, 6 * s);
    x.fillStyle = '#FBF6EE'; x.beginPath(); x.arc(cx, cy + 1 * s, 6.5 * s, 0, 7); x.fill(); x.restore(); };
  const snag = board(22.2, 5.2, -0.12, 7.2, 7.6, 1.5, (x, w, h, n = 0, ticks = 0, who = 0) => { header(x, w, 'SNAG LIST', NAVY, 100, 50);
    const rh = (h - 120) / ROWS.length; ROWS.forEach(([s, room], j) => { const a = clamp(n - j); if (a <= 0) return; const y = 112 + rh * (j + 0.5); x.globalAlpha = a;
      const tk = clamp(ticks - j); x.fillStyle = tk > 0.5 ? 'rgba(43,179,168,0.12)' : 'rgba(217,58,43,0.08)'; x.fillRect(14, y - rh / 2 + 4, w - 28, rh - 8);
      x.fillStyle = tk > 0.5 ? TEAL : RED; x.beginPath(); x.arc(40, y, 10, 0, 7); x.fill();
      x.fillStyle = INKC; fit(x, s, w * 0.42, 40); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 64, y + 2);
      x.fillStyle = '#7A746C'; inter(x, 22, 700); x.fillText(room.toUpperCase(), w * 0.52, y + 2);
      camIcon(x, w * 0.52 + 150, y, 0.9, '#8A96A6');
      if (who > 0) { x.globalAlpha = a * clamp(who * 1.5 - j * 0.04); x.strokeStyle = '#8A847C'; x.lineWidth = 3; x.setLineDash([8, 6]); x.strokeRect(w * 0.52 + 190, y - 16, 70, 32); x.strokeRect(w * 0.52 + 270, y - 16, 70, 32); x.setLineDash([]); x.globalAlpha = a; }
      x.strokeStyle = '#8A847C'; x.lineWidth = 4; x.strokeRect(w - 74, y - 20, 40, 40); if (tk > 0) { x.globalAlpha = a * tk; tickPath(x, w - 56, y, 0.85, TEAL, 9); }
      x.globalAlpha = 1; }); }, { easel: true });
  snag.redraw('i', 0, 0, 0);
  // key ring (hangs beside the board, or at the door lock)
  const keyG = add(new THREE.Group()); const keyMs = [0, 1, 2].map(() => std('#C8A24A', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color('#000000') }));
  { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 24), metalM); keyG.add(ring);
    const tagTex = canvasTex(64, 96, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#9A938A'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#C9BBA8'; x.fillRect(12, 50, 40, 5); x.fillRect(12, 64, 30, 5); }).t;
    [-0.5, 0, 0.5].forEach((a, i) => { const k = new THREE.Group(); k.rotation.z = a; keyG.add(k); const bow = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), keyMs[i]); bow.rotation.x = Math.PI / 2; bow.position.y = -0.55; k.add(bow);
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.05), keyMs[i]); sh.position.y = -1.2; k.add(sh); const bit = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.05), keyMs[i]); bit.position.set(0.12, -1.5, 0); k.add(bit);
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.6), std('#FFFFFF', { map: tagTex, side: THREE.DoubleSide })); tag.position.set(-0.28, -0.75, 0.06); tag.rotation.z = 0.2; k.add(tag); }); }
  const keys = { door: [12.1, Y0 - 0.6, ZP + 3.6], hook: [26.4, 5.2, B + 7.8],
    set(a = 0, u = 0, tones = [], swing = 0) { a = clamp(a); keyG.visible = a > 0.01; const A = P(...keys.door), Bp = P(...keys.hook); keyG.position.copy(A).lerp(Bp, ease(u)); keyG.position.y += 1.5 * Math.sin(Math.PI * ease(u));
      keyG.scale.setScalar(Math.max(0.001, 1.15 * backOut(a))); keyG.rotation.set(0, 0, 0.35 * Math.sin(swing * 6) * Math.exp(-swing * 1.5));
      keyMs.forEach((m, i) => { const t2 = tones[i]; m.emissive.copy(toneC(t2 && t2[0]) || cBLACK).multiplyScalar(t2 ? 0.6 * clamp(t2[1]) : 0); }); } };
  R(() => keys.set(0));

  // =============== KIT TRAY ===============
  const trayG = add(new THREE.Group()); const trayItems = [];
  { const tbl = std('#8A6A4A', { roughness: 0.8 }); box(trayG, -2.4, 2.4, -1.5, 1.5, 0, 0.35, tbl); [[-2.1, -1.2], [2.1, -1.2], [-2.1, 1.2], [2.1, 1.2]].forEach(([a, b2]) => box(trayG, a - 0.15, a + 0.15, b2 - 0.15, b2 + 0.15, -1.8, -0.003, tbl));
    const itemG = () => { const g = new THREE.Group(); trayG.add(g); trayItems.push(g); return g; };
    const nb = itemG(); nb.position.copy(P(-1.5, 0.2, 0.36)); box(nb, -0.6, 0.6, -0.8, 0.8, 0, 0.22, std('#1F7F77', { roughness: 0.6 })); box(nb, -0.55, 0.55, -0.75, 0.75, 0.223, 0.25, std('#FBF6EE'));
    const pen = itemG(); pen.position.copy(P(-0.55, 0.1, 0.38)); bar(pen, [0, -0.8, 0.05], [0, 0.8, 0.05], 0.06, std(NAVY));
    const coin = itemG(); coin.position.copy(P(0.15, -0.55, 0.36)); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 24), std('#C9A85A', { metalness: 0.6, roughness: 0.35 })); c.position.y = 0.04; coin.add(c); }
    const lamp = itemG(); lamp.position.copy(P(0.6, 0.55, 0.36)); { box(lamp, -0.3, 0.3, -0.3, 0.3, 0, 0.15, darkM); bar(lamp, [0, 0, 0.15], [0, 0, 0.9], 0.05, metalM); const sh = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.5, 18, 1, true), std('#F3E6D2', { side: THREE.DoubleSide })); sh.position.y = 1.05; lamp.add(sh);
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), std('#FFE9B0', { emissive: new THREE.Color('#FFD27A'), emissiveIntensity: 0.6 })); bl.position.y = 0.9; lamp.add(bl); }
    const bk = itemG(); bk.position.copy(P(1.7, -0.1, 0.36)); { const bm = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.48, 1.1, 22, 1, true), std('#3E6E9A', { side: THREE.DoubleSide, roughness: 0.5 })); bm.position.y = 0.55; bm.castShadow = true; bk.add(bm);
      const bb = new THREE.Mesh(new THREE.CircleGeometry(0.48, 22), std('#2F5A80')); bb.rotation.x = -Math.PI / 2; bb.position.y = 0.02; bk.add(bb); const hd = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 6, 24, Math.PI), metalM); hd.position.y = 1.1; hd.rotation.y = 0.5; bk.add(hd); }
    const ph = itemG(); ph.position.copy(P(0.9, -0.75, 0.36)); box(ph, -0.35, 0.35, -0.2, 0.55, 0, 0.08, darkM); box(ph, -0.3, 0.3, -0.15, 0.5, 0.083, 0.1, std('#3A5A80', { emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.3 })); }
  const TRAY = [6.2, 6.8]; trayG.position.copy(P(TRAY[0], TRAY[1], B + 1.803));
  const tray = { at: [TRAY[0], TRAY[1], B + 3.2], items: [[-1.5, 0.2], [0.15, -0.55], [0.6, 0.55], [1.7, -0.1], [0.9, -0.75]].map(([dx, dy]) => [TRAY[0] + dx, TRAY[1] + dy, B + 3.2]),
    set(a = 0, hops = []) { a = clamp(a); trayG.visible = a > 0.01; trayG.position.copy(P(TRAY[0] - 9 * (1 - easeOut(a)), TRAY[1], B + 1.803)); trayG.rotation.y = 0.3 * (1 - easeOut(a));
      const order = [0, 2, 3, 4, 5]; order.forEach((idx, i) => { const it = trayItems[idx]; const h = clamp(hops[i] || 0); it.position.y = 0.36 + 0.7 * Math.sin(Math.PI * h); }); } };
  // order in hops: notebook, coin, lamp, bucket, phone
  R(() => tray.set(0));

  // =============== FINAL-PAYMENT TOKEN under a glass cover ===============
  const TOK = [15, 7.6];
  const plinthG = add(new THREE.Group()); plinthG.position.copy(P(TOK[0], TOK[1], B)); box(plinthG, -1.3, 1.3, -1.0, 1.0, 0, 1.6, std('#5F6F86', { roughness: 0.6 })); box(plinthG, -1.45, 1.45, -1.15, 1.15, 1.603, 1.8, std('#4A5A70', { roughness: 0.6 }));
  const tokTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#F6E7C8'; x.fillRect(0, 0, w, h); x.strokeStyle = ORANGE; x.lineWidth = 14; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 14, 0, 7); x.stroke();
    x.fillStyle = INKC; inter(x, 30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FINAL', w / 2, h / 2 - 22); x.fillText('PAYMENT', w / 2, h / 2 + 22); }).t;
  const tokG = add(new THREE.Group()); { const side = std('#D9B36A', { metalness: 0.5, roughness: 0.35 }), face = std('#FFFFFF', { map: tokTex, roughness: 0.5 });
    const c = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.24, 40), [side, face, face]); c.rotation.x = Math.PI / 2; c.rotation.y = Math.PI; c.castShadow = true; tokG.add(c); }
  const glassCovM = new THREE.MeshStandardMaterial({ color: '#CFE6F5', roughness: 0.05, transparent: true, opacity: 0.28, depthWrite: false, emissive: new THREE.Color('#000000') });
  const cover = add(new THREE.Group()); { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 3.0, 36, 1, true), glassCovM); cyl.position.y = 1.5; cover.add(cyl); const cap = new THREE.Mesh(new THREE.SphereGeometry(1.45, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassCovM); cap.position.y = 3.0; cover.add(cap);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.06, 8, 36), metalM); rim.rotation.x = Math.PI / 2; rim.position.y = 0.03; cover.add(rim); }
  const token = { at: [TOK[0], TOK[1], B + 3.2], top: [TOK[0], TOK[1], B + 6.2],
    // a: show; fly: 0 at the front door → 1 on the plinth; glass: 0 up/hidden → 1 down; lift: glass lifts off; tint tone on the glass
    set(a = 0, fly = 1, glass = 0, lift = 0, tone = null, k = 0) { a = clamp(a); plinthG.visible = tokG.visible = a > 0.01; plinthG.scale.setScalar(Math.max(0.001, backOut(a)));
      const A = P(11.3, Y0 - 1.5, ZP + 4.5), Bp = P(TOK[0], TOK[1], B + 2.9); const u = ease(fly); tokG.position.copy(A).lerp(Bp, u); tokG.position.y += 3.5 * Math.sin(Math.PI * u);
      tokG.rotation.y = 0.2 * Math.sin(Math.PI * 2 * u); tokG.scale.setScalar(Math.max(0.001, backOut(a)));
      const gv = clamp(glass) * a; cover.visible = gv * (1 - clamp(lift * 1.4)) > 0.01; cover.position.copy(P(TOK[0], TOK[1], B + 1.805 + 5 * (1 - easeOut(gv)) + 6 * ease(lift))); glassCovM.opacity = 0.28 * gv * (1 - ease(lift));
      glassCovM.emissive.copy(toneC(tone) || cBLACK).multiplyScalar(tone ? 0.5 * clamp(k) : 0); } };
  R(() => token.set(0));

  // =============== FLOOR: coin tap, ripple rings, sticker, chipped edge, empty joint ===============
  const tileC = (i, j) => [LX0 + 0.75 + 1.5 * i, LY0 + 0.75 + 1.5 * j];
  const HT = tileC(3, 4);   // the hollow tile
  const tapCoin = add(new THREE.Group()); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 24), std('#C9A85A', { metalness: 0.6, roughness: 0.3 })); c.rotation.z = 1.1; c.castShadow = true; tapCoin.add(c); }
  const ringMs = [], rings = Array.from({ length: 6 }, () => { const m = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, toneMapped: false, depthWrite: false }); ringMs.push(m);
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 40), m); r.rotation.x = -Math.PI / 2; add(r); return r; });
  const sticker = add(new THREE.Group()); { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 20), std(ORANGE, { emissive: cORANGE.clone(), emissiveIntensity: 0.35, roughness: 0.5 })); s.position.y = 0.025; sticker.add(s); }
  sticker.position.copy(P(HT[0] + 0.25, HT[1] + 0.25, FZ + 0.02));
  const flM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, toneMapped: false, depthWrite: false });
  const CHIP = [tileC(1, 6)[0] + 0.62, tileC(1, 6)[1] - 0.62], JOINT = [LX0 + 1.5 * 7, tileC(0, 5)[1]];
  const chipM = add(new THREE.Mesh(new THREE.CircleGeometry(0.55, 3), flM)); chipM.rotation.x = -Math.PI / 2; chipM.position.copy(P(CHIP[0], CHIP[1], FZ + 0.05));
  const jointM = add(new THREE.Mesh(new THREE.PlaneGeometry(0.22, 3.0), flM)); jointM.rotation.x = -Math.PI / 2; jointM.position.copy(P(JOINT[0], JOINT[1], FZ + 0.05));
  const fl = { hollow: [HT[0], HT[1], FZ], chip: [CHIP[0], CHIP[1], FZ], joint: [JOINT[0], JOINT[1], FZ], tile: tileC,
    // coin: [x, y, hop 0..1] or null; rs: up to 6 rings [x, y, u 0..1, tone]; stick 0..1; chip/joint flash 0..1
    set(coin = null, rs = [], stick = 0, chipK = 0, jointK = 0) { tapCoin.visible = !!coin; if (coin) tapCoin.position.copy(P(coin[0], coin[1], FZ + 0.25 + 0.9 * Math.sin(Math.PI * clamp(coin[2]))));
      rings.forEach((r, i) => { const s = rs[i]; r.visible = !!s && s[2] > 0 && s[2] < 1; if (!r.visible) return; const u = s[2]; r.position.copy(P(s[0], s[1], FZ + 0.06 + 0.005 * i)); r.scale.setScalar(0.3 + (s[3] === 'red' ? 2.0 : 0.9) * easeOut(u)); ringMs[i].color.set(s[3] === 'red' ? RED : TEAL); ringMs[i].opacity = 0.9 * (1 - u); });
      sticker.visible = stick > 0.01; sticker.scale.setScalar(Math.max(0.001, backOut(stick)));
      chipM.visible = chipK > 0.01; jointM.visible = jointK > 0.01; flM.opacity = 0.9 * Math.max(chipK, jointK); } };
  R(() => fl.set(null, [], 0, 0, 0));

  // =============== WALL SNAGS: crack at the living window corner, damp below the bath (bedroom back wall), drips + glass splash ===============
  const crackTex = canvasTex(256, 256, (x, w, h) => { x.strokeStyle = 'rgba(70,50,40,0.95)'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(6, h - 6); [[40, 210], [62, 190], [78, 150], [110, 132], [128, 96], [160, 80], [186, 44], [214, 30]].forEach(([a, b2]) => x.lineTo(a, b2)); x.stroke();
    x.lineWidth = 2.5; x.beginPath(); x.moveTo(110, 132); x.lineTo(140, 150); x.lineTo(162, 146); x.stroke(); });
  const crackM = new THREE.MeshStandardMaterial(decal({ map: crackTex.t, transparent: true, emissive: new THREE.Color('#000000'), depthWrite: false }));
  const crack = add(new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), crackM)); crack.position.copy(P(LW.b + 0.95, Y0 - T / 2 - 0.06, LW.z1 + 0.9));
  const dampWall = new THREE.MeshStandardMaterial(decal({ map: dampTex, transparent: true, depthWrite: false, emissive: new THREE.Color('#000000') }));
  const dampW = add(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.0), dampWall)); dampW.position.copy(P(20.5, 25 - T / 2 - 0.06, ZP + 1.6));
  const dripTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = 'rgba(214,196,150,0.95)'; [[40, 30, 120], [95, 20, 160], [150, 40, 110], [205, 25, 140]].forEach(([a, b2, l]) => { x.beginPath(); x.roundRect(a - 9, b2, 18, l, 9); x.fill(); x.beginPath(); x.arc(a, b2 + l, 14, 0, 7); x.fill(); });
    x.fillRect(20, 10, 216, 30); });
  const dripM = new THREE.MeshStandardMaterial(decal({ map: dripTex.t, transparent: true, emissive: new THREE.Color('#000000'), depthWrite: false }));
  const drips = add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), dripM)); drips.position.copy(P(6.0, 23 - T / 2 - 0.06, ZP + 6.0));
  const splTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = 'rgba(240,226,200,0.95)'; let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); x.beginPath(); x.arc(110, 120, 44, 0, 7); x.fill();
    for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = 50 + r() * 60; x.beginPath(); x.arc(110 + Math.cos(a) * d, 120 + Math.sin(a) * d, 5 + r() * 10, 0, 7); x.fill(); } });
  const splM = new THREE.MeshStandardMaterial(decal({ map: splTex.t, transparent: true, emissive: new THREE.Color('#000000'), depthWrite: false }));
  const splash = add(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), splM)); splash.position.copy(P(6.4, Y0 - 0.08, LW.z0 + 1.4));
  const wall = { crack: [LW.b + 0.95, Y0 - 0.4, LW.z1 + 0.9], damp: [20.5, 24.6, ZP + 1.6], drips: [6, 22.6, ZP + 6], splash: [6.4, Y0 - 0.2, LW.z0 + 1.4],
    set(cr = 0, crRed = 0, dm = 0, dmRed = 0, dr = 0, drRed = 0, sp = 0, spRed = 0, fixed = []) { const f = (i) => 1 - clamp(fixed[i] || 0);
      crack.visible = cr > 0.01 && f(0) > 0.01; crackM.opacity = clamp(cr) * f(0); crack.scale.set(Math.max(0.01, clamp(cr * 1.3)), Math.max(0.01, clamp(cr * 1.3)), 1); crackM.emissive.copy(cRED).multiplyScalar(0.9 * clamp(crRed));
      dampW.visible = dm > 0.01 && f(1) > 0.01; dampW.scale.set(Math.max(0.01, 0.3 + 0.7 * easeOut(dm)), Math.max(0.01, 0.3 + 0.7 * easeOut(dm)), 1); dampWall.opacity = clamp(dm) * f(1); dampWall.emissive.copy(cRED).multiplyScalar(0.5 * clamp(dmRed));
      drips.visible = dr > 0.01 && f(2) > 0.01; drips.scale.set(1, Math.max(0.01, easeOut(dr)), 1); dripM.opacity = f(2); dripM.emissive.copy(cRED).multiplyScalar(0.55 * clamp(drRed));
      splash.visible = sp > 0.01 && f(3) > 0.01; splash.scale.setScalar(Math.max(0.01, backOut(sp))); splM.opacity = f(3); splM.emissive.copy(cRED).multiplyScalar(0.55 * clamp(spRed)); } };
  R(() => wall.set(0));

  // =============== DOORS + WINDOWS ===============
  const HINGE = [15.1, 18.05]; const leafPiv = add(new THREE.Group()); leafPiv.position.copy(P(HINGE[0], HINGE[1], ZP + 0.05));
  const leafM = std('#A8744E', { roughness: 0.6, emissive: new THREE.Color('#000000') }); { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.2, 2.7), leafM); l.position.set(0, 3.6, 1.38); l.castShadow = true; leafPiv.add(l);
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), std('#C8A24A', { metalness: 0.6, roughness: 0.3 })); kn.position.set(0.15, 3.4, 2.45); leafPiv.add(kn); }
  const arcM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  const arc = add(new THREE.Mesh(new THREE.RingGeometry(2.45, 2.8, 40, 1, -Math.PI / 2, Math.PI / 2), arcM)); arc.rotation.x = -Math.PI / 2; arc.position.copy(P(HINGE[0], HINGE[1], FZ + 0.06));
  const door = { at: [16.6, 16.8, ZP + 4], arc: [17.2, 16.0, FZ],
    set(open = 0, drop = 0, arcK = 0, tone = 'red', leafTone = null, lk = 0) { leafPiv.rotation.y = 1.45 * ease(open); leafPiv.position.copy(P(HINGE[0], HINGE[1], ZP + 0.05 - 0.12 * clamp(drop)));
      arc.visible = arcK > 0.01; arcM.opacity = 0.85 * clamp(arcK); arcM.color.set(tone === 'teal' ? TEAL : RED); arc.geometry.dispose(); arc.geometry = new THREE.RingGeometry(2.45, 2.8, 40, 1, -Math.PI / 2, Math.max(0.01, 1.45 * ease(open)));
      leafM.emissive.copy(toneC(leafTone) || cBLACK).multiplyScalar(leafTone ? 0.35 * clamp(lk) : 0); } };
  R(() => door.set(0));
  // bedroom front window: sliding pane, grit on the track, crack on the glass, frame gap (outside), rain streak, seal
  const paneG = add(new THREE.Group()); const paneGlassM = new THREE.MeshStandardMaterial({ color: '#A9CFF2', roughness: 0.12, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.3, transparent: true, opacity: 0.8 });
  box(paneG, 0, 2.6, -0.06, 0.06, 0, 3.64, paneGlassM, false); [[0, 0.12], [2.48, 2.6]].forEach(([a, b2]) => box(paneG, a, b2, -0.1, 0.1, 0, 3.64, metalM)); box(paneG, 0, 2.6, -0.1, 0.1, 0, 0.12, metalM); box(paneG, 0, 2.6, -0.1, 0.1, 3.52, 3.64, metalM);
  box(houseG, BW.a + 0.18, BW.b - 0.18, Y0 - T / 2 - 0.2, Y0 - T / 2 - 0.08, BW.z0 + 0.02, BW.z0 + 0.14, metalM);   // track sill
  const gritG = add(new THREE.Group()); { let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 14; i++) { const gm = new THREE.Mesh(new THREE.BoxGeometry(0.1 + r() * 0.08, 0.08, 0.1), darkM); gm.position.copy(P(BW.a + 0.5 + r() * 4, Y0 - T / 2 - 0.14, BW.z0 + 0.19)); gritG.add(gm); } }
  const wcrackM = new THREE.MeshBasicMaterial({ map: crackTex.t, transparent: true, color: RED, toneMapped: false, depthWrite: false });
  const wcrack = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), wcrackM); wcrack.position.set(1.2, 2.0, 0.12); paneG.add(wcrack);
  const gapM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, toneMapped: false, depthWrite: false });
  const gapG = add(new THREE.Group()); { const gz0 = BW.z0 - 0.06, gz1 = BW.z1 + 0.06, gy = Y0 - T / 2 - 0.13; [[BW.a - 0.08, BW.b + 0.08, gz1, gz1 + 0.1], [BW.a - 0.08, BW.b + 0.08, gz0 - 0.1, gz0]].forEach(([a, b2, c, d]) => box(gapG, a, b2, gy - 0.02, gy + 0.02, c, d, gapM, false));
    box(gapG, BW.a - 0.18, BW.a - 0.08, gy - 0.02, gy + 0.02, gz0, gz1, gapM, false); box(gapG, BW.b + 0.08, BW.b + 0.18, gy - 0.02, gy + 0.02, gz0, gz1, gapM, false); }
  const rainM = new THREE.MeshStandardMaterial({ color: WATER, transparent: true, opacity: 0.85, emissive: cWATER.clone(), emissiveIntensity: 0.3 });
  const rain = add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), rainM));
  const win = { at: [21.5, Y0 - 0.4, BW.z0 + 2], gap: [BW.b + 0.1, Y0 - 0.4, BW.z1], sill: [21.5, Y0 - 0.5, BW.z0],
    set(slide = 0, judder = 0, grit = 0, crackK = 0, gapK = 0, seal = 0, rainU = -1) { paneG.position.copy(P(BW.a + 0.2 + 2.0 * ease(slide) + 0.08 * judder * Math.sin(slide * 60), Y0 - T / 2 - 0.14, BW.z0 + 0.18));
      gritG.visible = grit > 0.01; gritG.children.forEach((g) => (g.scale.setScalar(Math.max(0.01, grit))));
      wcrack.visible = crackK > 0.01; wcrackM.opacity = clamp(crackK);
      gapG.visible = gapK > 0.01 || seal > 0.01; gapM.opacity = 0.95 * Math.max(clamp(gapK), clamp(seal)); gapM.color.copy(seal > 0.01 ? cTEAL : cRED);
      rain.visible = rainU >= 0 && rainU < 1; if (rain.visible) { rain.position.copy(P(BW.b + 0.13, Y0 - T / 2 - 0.16, BW.z1 + 3 - 3.2 * rainU)); rainM.opacity = 0.85 * Math.sin(Math.PI * rainU); } } };
  R(() => win.set(0));

  // =============== WATER: tank, taps + streams, basin drip, bucket + floor water, drain ring ===============
  const TK = [28.6, 30.5], TZ = B + 11;
  const tankG = add(new THREE.Group()); tankG.position.copy(P(TK[0], TK[1], B));
  { [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(([a, b2]) => bar(tankG, [a, b2, 0], [a * 0.8, b2 * 0.8, 11 - B - 0.05], 0.1, legM)); box(tankG, -1.3, 1.3, -1.3, 1.3, TZ - B - 0.35, TZ - B - 0.05, legM);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 3.2, 36, 1, true, Math.PI * 0.2, Math.PI * 1.6), std('#E9E4DA', { side: THREE.DoubleSide, roughness: 0.6 })); shell.position.y = TZ - B + 1.6; shell.castShadow = true; tankG.add(shell);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.2, 36), std('#DCD5C8')); lid.position.y = TZ - B + 3.3; tankG.add(lid);
    bar(tankG, [-1.0, 0, TZ - B + 0.2], [-1.6, 0, TZ - B + 0.2], 0.1, metalM); bar(tankG, [-1.6, 0, TZ - B + 0.2], [-1.6, 0, ZP - B + 7.5], 0.1, metalM); }
  const tankWater = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 1, 32), new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.15, emissive: cWATER.clone(), emissiveIntensity: 0.2 })); tankG.add(tankWater);
  // pump at the tank foot
  const pumpM = std('#3E6E9A', { roughness: 0.4, emissive: new THREE.Color('#000000') }); const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.0, 18), pumpM); pump.rotation.z = Math.PI / 2; pump.position.set(0, 0.55, -1.6); pump.castShadow = true; tankG.add(pump);
  const streamM = new THREE.MeshStandardMaterial({ color: WATER, transparent: true, opacity: 0.75, emissive: cWATER.clone(), emissiveIntensity: 0.25 });
  const TAPS = [[7.2, Y1 - 1.2, ZP + 4.2], [17.1, Y1 - 0.75, ZP + 3.9], [15.95, 26.6, ZP + 6.2], [24.2, Y1 - 0.5, ZP + 3.6]];
  const taps = TAPS.map(([x, y, z]) => { const g = add(new THREE.Group()); g.position.copy(P(x, y, z)); bar(g, [0, 0.5, 0.3], [0, 0, 0.3], 0.07, metalM); bar(g, [0, 0, 0.3], [0, 0, 0], 0.06, metalM);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1, 8), streamM); g.add(s); return { g, s, z }; });
  box(houseG, 23.6, 24.8, Y1 - 0.9, Y1 - 0.27, ZP + 2.0, ZP + 2.6, sanM);   // utility sink
  const dropM = new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.1, emissive: new THREE.Color('#000000') }); const drop = add(new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), dropM));
  const bucketG = add(new THREE.Group()); const bucketPiv = new THREE.Group(); bucketG.add(bucketPiv);
  { const bm = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.48, 1.1, 22, 1, true), std('#3E6E9A', { side: THREE.DoubleSide, roughness: 0.5 })); bm.position.set(0, 0.55, 0); bm.castShadow = true; bucketPiv.add(bm);
    const bb = new THREE.Mesh(new THREE.CircleGeometry(0.48, 22), std('#2F5A80', { side: THREE.DoubleSide })); bb.rotation.x = -Math.PI / 2; bb.position.y = 0.02; bucketPiv.add(bb);
    const bw = new THREE.Mesh(new THREE.CircleGeometry(0.56, 22), new THREE.MeshStandardMaterial({ color: WATER, emissive: cWATER.clone(), emissiveIntensity: 0.2 })); bw.rotation.x = -Math.PI / 2; bw.position.y = 0.9; bucketPiv.add(bw); }
  const fwM = new THREE.MeshStandardMaterial(decal({ color: '#1F6FC0', roughness: 0.1, transparent: true, opacity: 0.88, emissive: cWATER.clone(), emissiveIntensity: 0.15, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const fwater = add(new THREE.Mesh(new THREE.CircleGeometry(1, 40), fwM)); fwater.rotation.x = -Math.PI / 2;
  const fwater2 = add(new THREE.Mesh(new THREE.CircleGeometry(1, 40), fwM)); fwater2.rotation.x = -Math.PI / 2;
  const drRingM = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, toneMapped: false, depthWrite: false }); const drRing = add(new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 32), drRingM)); drRing.rotation.x = -Math.PI / 2; drRing.position.copy(P(DR[0], DR[1], FZ + 0.08));
  const BK = [16.6, 30.8];   // bucket spot in the bath
  const water = { tank: [TK[0], TK[1], TZ + 3.8], taps: TAPS, basin: [17.1, Y1 - 0.9, ZP + 2.2], bath: [18.2, 29.5, FZ], drain: [DR[0], DR[1], FZ], door: [18.2, 25.4, FZ], pump: [TK[0], TK[1] - 1.6, B + 1.2], geyser: [20.2, Y1 - 0.9, ZP + 7.6], kitchen: TAPS[0],
    // fill 0..1; tapK per tap; dripU: -1 none, else drop phase; dripTone; bucket tip 0..1; flow: 0..1 spread; mode 'pool' (towards the door corner, red) | 'drain' (teal); drainRing 0..1; pump on 0..1; geyser on 0..1
    set(o = {}) { const fill = o.fill ?? 0; tankWater.visible = fill > 0.01; tankWater.scale.set(1, Math.max(0.01, 2.9 * fill), 1); tankWater.position.y = TZ - B + 0.15 + 1.45 * fill;
      taps.forEach((tp, i) => { const k = clamp((o.taps || [])[i] || 0); tp.s.visible = k > 0.01; const L = i === 2 ? 5.9 : (i === 0 ? 1.05 : i === 3 ? 0.95 : 0.85); tp.s.scale.set(1, Math.max(0.01, L * k), 1); tp.s.position.set(0, -L * k / 2, -0.3 + 0.3); });
      const du = o.dripU ?? -1; drop.visible = du >= 0 && du < 1; if (drop.visible) { drop.position.copy(P(17.1, Y1 - 0.62, ZP + 2.4 - 2.2 * easeOut(Math.max(0, du * 1.4 - 0.4)))); drop.scale.setScalar(0.6 + 0.6 * clamp(du * 2.5)); dropM.emissive.copy(toneC(o.dripTone) || cBLACK).multiplyScalar(o.dripTone ? 0.7 : 0); }
      const ba = clamp(o.bucket ?? 0); bucketG.visible = ba > 0.01 || (o.showBucket ?? 0) > 0.01; bucketG.position.copy(P(BK[0], BK[1], FZ + 0.01)); bucketPiv.rotation.set(0, 0, 0); bucketPiv.position.set(0, 0, 0);
      if (ba > 0) { bucketPiv.rotation.x = 1.6 * ease(ba); bucketPiv.position.set(0, 0.4 * Math.sin(Math.PI * clamp(ba)), 0); }
      const fw = clamp(o.flow ?? 0), md = o.mode || 'drain'; fwater.visible = fw > 0.01; fwater2.visible = false;
      if (fw > 0.01) { const tgt = md === 'pool' ? [16.2, 26.0] : DR; const u = ease(fw); const cx = BK[0] + (tgt[0] - BK[0]) * u, cy = BK[1] - 0.9 + (tgt[1] - BK[1] + 0.9) * u;
        fwater.position.copy(P(cx, cy, FZ + 0.03)); const rad = md === 'pool' ? 0.6 + 1.6 * u : 0.6 + 1.2 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (1 - 0.7 * clamp(u * 2 - 1.2)); fwater.scale.set(Math.max(0.01, rad * 1.05), Math.max(0.01, rad), 1);
        if (md === 'pool') { fwater2.visible = true; fwater2.position.copy(P(BK[0] + (17.8 - BK[0]) * u, BK[1] - 0.9 + (26.2 - BK[1] + 0.9) * u, FZ + 0.034)); fwater2.scale.set(Math.max(0.01, 0.5 + 0.9 * u), Math.max(0.01, 0.4 + 0.5 * u), 1); }
        fwM.emissive.copy(md === 'pool' ? cRED : cTEAL).multiplyScalar(md === 'pool' ? 0.45 * u : 0.35 * u); }
      const dk = clamp(o.drainRing ?? 0); drRing.visible = dk > 0.01; drRingM.opacity = dk; drRing.scale.setScalar(1 + 0.3 * Math.sin(dk * 9));
      pumpM.emissive.copy(cTEAL).multiplyScalar(0.6 * clamp(o.pump ?? 0)); geyM.emissive.copy(cTEAL).multiplyScalar(0.35 * clamp(o.geyser ?? 0)); geyLed.material.emissive.copy(cTEAL).multiplyScalar(1.2 * clamp(o.geyser ?? 0)); } };
  R(() => water.set({}));

  // =============== ELECTRICAL: lights, fans, sockets + test lamp, switch plate, DB, doorbell, outdoor light ===============
  const LIGHTS = [[9, 22.55, ZW - 1.6], [9, Y1 - 0.45, ZW - 1.6], [21, 24.55, ZW - 1.6], [16.2, Y1 - 0.45, ZW - 1.6], [24.6, Y1 - 0.45, ZW - 1.6]];
  const lightGs = LIGHTS.map(([x, y, z]) => { const g = add(new THREE.Group()); g.position.copy(P(x, y, z)); const bm = std('#FFF6E0', { emissive: new THREE.Color('#000000'), roughness: 0.3 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 0.2), std('#E0D6C6')); base.position.set(0, 0, 0.1); g.add(base); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), bm); bulb.position.set(0, -0.25, 0.4); g.add(bulb);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 12), new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false })); halo.position.set(0, -0.25, 0.4); g.add(halo); return { g, bm, halo }; });
  const FANS = [[9, 17.6, ZW - 0.9], [21, 18.6, ZW - 0.9]];
  const fanGs = FANS.map(([x, y, z]) => { const g = add(new THREE.Group()); g.position.copy(P(x, y, z)); bar(g, [0, 0, 0], [0, 0, 0.9], 0.06, metalM); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.25, 16), std('#E8E2D8')); g.add(hub);
    const rot = new THREE.Group(); g.add(rot); [0, 1, 2].forEach((i) => { const b2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.05, 0.42), std('#DCD3C4', { roughness: 0.6 })); b2.position.set(1.3 * Math.cos(i * 2.094), -0.05, 1.3 * Math.sin(i * 2.094)); b2.rotation.y = -i * 2.094; b2.castShadow = true; rot.add(b2); }); return { g, rot }; });
  const SOCK = [4.6, 6.4, 8.2, 10.0, 13.9].map((x) => [x, 23 - T / 2 - 0.08, ZP + 1.2]);
  const sockMs = SOCK.map(([x, y, z]) => { const m = std('#F6F2EA', { roughness: 0.4, emissive: new THREE.Color('#000000') }); const s = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.08), m); s.position.copy(P(x, y, z)); add(s);
    [-0.14, 0.14].forEach((dx) => { const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.02), darkM); h.position.copy(P(x + dx, y - 0.05, z)); add(h); }); return m; });
  const tlampG = add(new THREE.Group()); const tlBulbM = std('#FFE9B0', { emissive: new THREE.Color('#000000'), roughness: 0.3 });
  { box(tlampG, -0.3, 0.3, -0.25, 0.25, 0, 0.15, darkM); bar(tlampG, [0, 0, 0.15], [0, 0, 0.8], 0.05, metalM); const sh = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.45, 18, 1, true), std('#F3E6D2', { side: THREE.DoubleSide })); sh.position.y = 0.95; tlampG.add(sh);
    const bl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), tlBulbM); bl.position.y = 0.82; tlampG.add(bl); bar(tlampG, [0, 0.25, 0.1], [0, 0.6, 0.6], 0.025, darkM); }
  const tlHalo = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12), new THREE.MeshBasicMaterial({ color: '#8FF0E6', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false })); tlHalo.position.y = 0.82; tlampG.add(tlHalo);
  const plateG = add(new THREE.Group()); const PL = [10.5, 23 - T / 2 - 0.06, ZP + 4.2]; plateG.position.copy(P(...PL)); { const pm = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.08), std('#F6F2EA', { roughness: 0.4 })); pm.position.z = 0.04; plateG.add(pm);
    [-0.2, 0.05, 0.3].forEach((dx) => { const sw = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.06), std('#DDD6CA')); sw.position.set(dx - 0.05, 0, 0.1); plateG.add(sw); }); }
  // distribution board on the front wall (x 13.6 … 15.6), door hinged on its left edge; blank label tags inside
  const DBX = [13.5, 15.7], DBZ = [ZP + 3.6, ZP + 6.4]; const dbG = add(new THREE.Group());
  box(dbG, DBX[0], DBX[1], Y0 - T / 2 - 0.45, Y0 - T / 2 - 0.04, DBZ[0], DBZ[1], std('#DCD6CC', { roughness: 0.5 }));
  const dbIn = canvasTex(220, 280, null); const dbInM = new THREE.MeshStandardMaterial(decal({ map: dbIn.t, roughness: 0.6 })); const dbFace = new THREE.Mesh(new THREE.PlaneGeometry(DBX[1] - DBX[0] - 0.2, DBZ[1] - DBZ[0] - 0.2), dbInM);
  dbFace.position.copy(P((DBX[0] + DBX[1]) / 2, Y0 - T / 2 - 0.5, (DBZ[0] + DBZ[1]) / 2)); dbG.add(dbFace);
  const DBL = ['LIVING', 'KITCHEN', 'BEDROOM', 'BATH', 'PUMP', 'OUTDOOR']; let dbKey = null;
  const drawDB = (n) => { const k = Math.round(n * 8); if (k === dbKey) return; dbKey = k; const x = dbIn.x, w = 220, h = 280; x.fillStyle = '#3A4658'; x.fillRect(0, 0, w, h); x.fillStyle = '#C9C2B6'; x.fillRect(12, 16, w - 24, 20);
    for (let i = 0; i < 6; i++) { const y = 50 + i * 37; x.fillStyle = '#EDE8DF'; x.fillRect(22, y, 34, 28); x.fillStyle = '#2C3B52'; x.fillRect(32, y + 6, 14, 10);
      const a = clamp(n - i); x.fillStyle = '#FBF6EE'; x.fillRect(66, y + 2, 136, 24); x.strokeStyle = '#8A847C'; x.lineWidth = 2; x.strokeRect(66, y + 2, 136, 24);
      if (a > 0) { x.globalAlpha = a; x.fillStyle = '#1F7F77'; inter(x, 17); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(DBL[i], 74, y + 15); x.globalAlpha = 1; } }
    dbIn.t.needsUpdate = true; };
  drawDB(0);
  const dbDoorPiv = new THREE.Group(); dbDoorPiv.position.copy(P(DBX[0], Y0 - T / 2 - 0.5, DBZ[0])); dbG.add(dbDoorPiv);
  { const d = new THREE.Mesh(new THREE.BoxGeometry(DBX[1] - DBX[0], DBZ[1] - DBZ[0], 0.08), std('#E8E3DA', { roughness: 0.45 })); d.position.set((DBX[1] - DBX[0]) / 2, (DBZ[1] - DBZ[0]) / 2, 0.04); d.castShadow = true; dbDoorPiv.add(d);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.08), metalM); hd.position.set(DBX[1] - DBX[0] - 0.2, (DBZ[1] - DBZ[0]) / 2, 0.1); dbDoorPiv.add(hd); }
  const bellM = std('#F6F2EA', { emissive: new THREE.Color('#000000') }); { const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 16), bellM); b2.rotation.x = Math.PI / 2; b2.position.copy(P(13.0, Y0 - T / 2 - 0.08, ZP + 4.3)); add(b2);
    box(root, 12.8, 13.2, Y0 - T / 2 - 0.06, Y0 - T / 2 - 0.02, ZP + 4.0, ZP + 4.6, std('#E0D6C6')); }
  const outM = std('#FFF6E0', { emissive: new THREE.Color('#000000') }); const outL = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), outM); outL.position.copy(P(11.3, Y0 - T / 2 - 0.5, FD.z1 + 0.9)); add(outL);
  box(root, 11.0, 11.6, Y0 - T / 2 - 0.08, Y0 - T / 2 - 0.02, FD.z1 + 0.6, FD.z1 + 1.2, std('#E0D6C6'));
  const outHalo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), new THREE.MeshBasicMaterial({ color: '#FFD98A', transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false })); outHalo.position.copy(outL.position); add(outHalo);
  const elec = { lights: LIGHTS, fans: FANS, sockets: SOCK, plate: PL, db: [(DBX[0] + DBX[1]) / 2, Y0 - 0.8, DBZ[1] + 0.3], bell: [13.0, Y0 - 0.4, ZP + 4.3], outdoor: [11.3, Y0 - 0.8, FD.z1 + 0.9],
    // lightK[5] on 0..1 (tone 'red' = stays dark, marked); fanA[2] angles; sockK[5] [k, tone]; lampAt: float socket index or -1; lampTone; plateTilt 0..1; dbA show, dbOpen 0..1, dbN labels; bell/out 0..1
    set(o = {}) { lightGs.forEach((L, i) => { const s = (o.lights || [])[i]; const k = s ? clamp(s[0]) : 0, tone = s && s[1]; L.bm.emissive.set(tone === 'red' ? RED : '#FFD27A').multiplyScalar(tone === 'red' ? 0.6 * clamp(s[2] ?? 1) : 1.3 * k);
        L.halo.visible = tone !== 'red' && k > 0.02; L.halo.material.opacity = 0.32 * k; });
      fanGs.forEach((F, i) => { F.g.visible = !!o.fans; F.rot.rotation.y = (o.fans || [])[i] || 0; });
      sockMs.forEach((m, i) => { const s = (o.socks || [])[i]; m.emissive.copy(s ? toneC(s[1]) || cBLACK : cBLACK).multiplyScalar(s ? 0.7 * clamp(s[0]) : 0); });
      const la = o.lampAt ?? -1; tlampG.visible = la >= 0; if (la >= 0) { const i0 = Math.floor(la), fr = la - i0, a = SOCK[Math.min(4, i0)], b2 = SOCK[Math.min(4, i0 + 1)]; const x = a[0] + (b2[0] - a[0]) * ease(fr);
        tlampG.position.copy(P(x + 0.2, 23 - T / 2 - 1.1, FZ + 0.02 + 0.5 * Math.sin(Math.PI * fr))); const lt = o.lampTone; tlBulbM.emissive.set(lt === 'red' ? '#000000' : '#FFD27A').multiplyScalar(lt === 'red' ? 0 : 1.4 * clamp(o.lampK ?? 0));
        tlHalo.visible = lt !== 'red' && (o.lampK ?? 0) > 0.05; tlHalo.material.opacity = 0.4 * clamp(o.lampK ?? 0); }
      const pt = clamp(o.plateTilt ?? 0); plateG.rotation.set(0, 0, 0.5 * pt); plateG.position.copy(P(PL[0], PL[1] - 0.15 * pt, PL[2]));
      dbG.visible = (o.dbA ?? 1) > 0.01; dbDoorPiv.rotation.y = -1.9 * ease(o.dbOpen ?? 0); drawDB(o.dbN ?? 0);
      bellM.emissive.copy(cTEAL).multiplyScalar(0.9 * clamp(o.bell ?? 0)); outM.emissive.set('#FFD27A').multiplyScalar(1.3 * clamp(o.out ?? 0)); outHalo.visible = (o.out ?? 0) > 0.02; outHalo.material.opacity = 0.32 * clamp(o.out ?? 0); } };
  R(() => elec.set({}));
  const wiring = board(6.4, 7.6, 0.15, 4.4, 3.2, 1.2, (x, w, h) => { header(x, w, 'WIRING PLAN', '#1F7F77', 70, 32); x.strokeStyle = '#5F6F86'; x.lineWidth = 5; x.strokeRect(50, 100, w - 100, h - 140);
    x.beginPath(); x.moveTo(w / 2, 100); x.lineTo(w / 2, h - 40); x.moveTo(50, 100 + (h - 140) * 0.5); x.lineTo(w / 2, 100 + (h - 140) * 0.5); x.stroke();
    x.strokeStyle = TEAL; x.lineWidth = 4; x.setLineDash([12, 8]); x.beginPath(); x.moveTo(80, h - 60); x.lineTo(80, 130); x.lineTo(w - 80, 130); x.lineTo(w - 80, h - 60); x.moveTo(w / 2 + 30, 130); x.lineTo(w / 2 + 30, h - 80); x.stroke(); x.setLineDash([]);
    x.fillStyle = TEAL; [[80, 130], [w - 80, 130], [w / 2 + 30, 250], [80, 280]].forEach(([a, b2]) => { x.beginPath(); x.arc(a, b2, 9, 0, 7); x.fill(); }); }, { easel: false });
  wiring.redraw('w');

  // =============== AGREE CARD (who · by when · both sign) + DOCUMENT FOLDER ===============
  const agree = board(8.4, 6.8, 0.1, 5.6, 4.2, 1.2, (x, w, h, t1 = 0, t2 = 0) => { header(x, w, 'EACH SNAG', NAVY, 86, 40);
    [['who fixes it', 150], ['by when', 230]].forEach(([s, y]) => { x.fillStyle = INKC; corm(x, 44); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 36, y); x.strokeStyle = '#8A847C'; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(w * 0.5, y + 14); x.lineTo(w - 40, y + 14); x.stroke(); x.setLineDash([]); });
    x.fillStyle = '#7A746C'; inter(x, 24, 700); x.textAlign = 'center'; x.fillText('IN WRITING', w / 2, 296);
    [['CONTRACTOR', w * 0.27, t1], ['OWNER', w * 0.73, t2]].forEach(([s, cx, k]) => { x.strokeStyle = '#8A847C'; x.lineWidth = 4; x.strokeRect(cx - 110, 330, 220, 90); x.fillStyle = '#7A746C'; inter(x, 20); x.fillText(s, cx, 440);
      if (k > 0) { x.globalAlpha = clamp(k); tickPath(x, cx - 4, 376, 1.5, TEAL, 11); x.globalAlpha = 1; } }); });
  agree.redraw('a', 0, 0);
  const FOLD = [7.2, 7.6]; const folderG = add(new THREE.Group()); folderG.position.copy(P(FOLD[0], FOLD[1], B));
  { const fm = std('#C9A26A', { roughness: 0.7 }); box(folderG, -2.2, 2.2, -0.9, 0.9, 0, 0.5, std('#8A6A4A')); box(folderG, -2.0, 2.0, -0.6, 0.6, 0.503, 3.3, fm); }
  const DOCS = ['APPROVED PLAN', 'PIPES + WIRES', 'BILLS', 'WARRANTIES'];
  const docCards = DOCS.map((s, i) => { const tex = canvasTex(300, 380, (x, w, h) => { header(x, w, s, i === 1 ? '#1F7F77' : NAVY, 70, 24); if (i < 2) { x.strokeStyle = '#5F6F86'; x.lineWidth = 5; x.strokeRect(40, 110, w - 80, h - 160); x.beginPath(); x.moveTo(w / 2, 110); x.lineTo(w / 2, h - 50); x.stroke();
        if (i === 1) { x.strokeStyle = WATER; x.lineWidth = 5; x.setLineDash([10, 7]); x.beginPath(); x.moveTo(60, h - 70); x.lineTo(60, 140); x.lineTo(w - 60, 140); x.stroke(); x.strokeStyle = TEAL; x.beginPath(); x.moveTo(w - 70, h - 70); x.lineTo(w - 70, 170); x.lineTo(90, 170); x.stroke(); x.setLineDash([]); } }
      else { x.fillStyle = '#C9BBA8'; for (let j = 0; j < 6; j++) x.fillRect(36, 110 + j * 40, w - 72 - (j % 3) * 40, 9); } }).t;
    const g = new THREE.Group(); folderG.add(g); slab(g, 1.7, 2.15, tex, { frame: '#E6DED2' }); return g; });
  const folder = { at: [FOLD[0], FOLD[1], B + 6.5], cards: DOCS.map((_, i) => [FOLD[0] - 2.4 + i * 1.6, FOLD[1], B + 6.2]),
    set(a = 0, ks = []) { a = clamp(a); folderG.visible = a > 0.01; folderG.scale.setScalar(Math.max(0.001, backOut(a)));
      docCards.forEach((g, i) => { const k = clamp(ks[i] || 0); g.visible = k > 0.01; g.position.set(-2.4 + i * 1.6, 1.8 + 3.6 * easeOut(k), 0.3 * (i % 2)); g.rotation.set(-0.1, (i - 1.5) * -0.12, (i - 1.5) * -0.08 * easeOut(k)); g.scale.setScalar(Math.max(0.001, backOut(k))); }); } };
  R(() => folder.set(0));

  // =============== SNAG PINS (red → teal) ===============
  const PINS = { hollow: [HT[0], HT[1], FZ], chip: [CHIP[0], CHIP[1], FZ], crack: [LW.b + 0.95, Y0 - 0.5, LW.z1 + 0.9], damp: [20.5, 24.6, ZP + 2.4], splash: [6.4, Y0 - 0.3, LW.z0 + 1.4],
    door: [17.4, 16.2, FZ], gap: [BW.b + 0.1, Y0 - 0.5, BW.z1], basin: [17.1, Y1 - 1.0, ZP + 1.0], pool: [16.6, 26.6, FZ], light: [9, Y1 - 0.8, ZW - 1.9], socket: [13.9, 22.5, ZP + 1.2] };
  const PIN_IDS = Object.keys(PINS);
  const pinGs = PIN_IDS.map((id) => { const p = PINS[id]; const g = add(new THREE.Group()); g.position.copy(P(p[0], p[1], p[2])); const m = std(RED, { emissive: cRED.clone(), emissiveIntensity: 0.45, roughness: 0.4 });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.4, 8), std('#E8E2D8')); stem.position.y = 0.7; g.add(stem); const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), m); head.position.y = 1.55; head.castShadow = true; g.add(head); return { g, m }; });
  const pins = { at: Object.fromEntries(PIN_IDS.map((id) => [id, [PINS[id][0], PINS[id][1], PINS[id][2] + 1.9]])), ids: PIN_IDS,
    // spec: { id: [k, teal 0..1] }
    set(spec = {}) { pinGs.forEach((p, i) => { const s = spec[PIN_IDS[i]]; const k = s ? clamp(s[0]) : 0; p.g.visible = k > 0.01; p.g.scale.setScalar(Math.max(0.001, backOut(k)) * 1.0);
      const tl = s ? clamp(s[1] || 0) : 0; p.m.color.copy(cRED).lerp(cTEAL, tl); p.m.emissive.copy(cRED).lerp(cTEAL, tl); }); } };
  R(() => pins.set({}));

  const cams = {
    wide: { s: 14, yaw: -0.35, pitch: 0.95, tx: 1060, ty: 600, fx: 15, fy: 20, fz: 3 },
    hero: { s: 18, yaw: -0.3, pitch: 0.92, tx: 1150, ty: 620, fx: 15, fy: 18, fz: 4 },
    cut: { s: 19, yaw: -0.3, pitch: 0.55, tx: 1150, ty: 600, fx: 15, fy: 23, fz: 1 },
    front: { s: 22, yaw: -0.2, pitch: 1.12, tx: 1150, ty: 560, fx: 15, fy: 8, fz: 4 },
    gate: { s: 30, yaw: -0.2, pitch: 1.05, tx: 1150, ty: 600, fx: 15, fy: 6, fz: 3 },
    board: { s: 46, yaw: -0.15, pitch: 1.18, tx: 1180, ty: 560, fx: 22.2, fy: 5.2, fz: 5.6 },
    tray: { s: 50, yaw: -0.2, pitch: 0.95, tx: 1150, ty: 620, fx: 6.2, fy: 6.8, fz: 1.0 },
    living: { s: 30, yaw: -0.3, pitch: 0.42, tx: 1150, ty: 600, fx: 9, fy: 18, fz: 0.5 },
    floor: { s: 52, yaw: -0.25, pitch: 0.28, tx: 1150, ty: 580, fx: HT[0], fy: HT[1], fz: 0 },
    facade: { s: 40, yaw: -0.2, pitch: 0.95, tx: 1150, ty: 560, fx: 9.5, fy: Y0, fz: 6.5 },
    bedwall: { s: 44, yaw: -0.2, pitch: 0.62, tx: 1150, ty: 600, fx: 20.5, fy: 23.2, fz: 2.2 },
    bed: { s: 30, yaw: -0.3, pitch: 0.45, tx: 1150, ty: 620, fx: 19, fy: 18, fz: 0.5 },
    window: { s: 44, yaw: -0.25, pitch: 0.66, tx: 1150, ty: 540, fx: 21.5, fy: Y0 + 0.5, fz: 4.6 },
    bath: { s: 40, yaw: -0.2, pitch: 0.42, tx: 1150, ty: 600, fx: 18.2, fy: 29.5, fz: 1 },
    tank: { s: 30, yaw: -0.5, pitch: 0.95, tx: 1150, ty: 560, fx: 24, fy: 30, fz: 7 },
    kitchen: { s: 32, yaw: -0.2, pitch: 0.45, tx: 1150, ty: 620, fx: 9, fy: 29, fz: 2 },
    roof: { s: 18, yaw: -0.35, pitch: 0.85, tx: 1150, ty: 600, fx: 16, fy: 22, fz: 10 },
    lid: { s: 12.5, yaw: -0.35, pitch: 1.0, tx: 1150, ty: 620, fx: 17, fy: 28, fz: 12 },
    elec: { s: 20, yaw: -0.3, pitch: 0.5, tx: 1150, ty: 600, fx: 15, fy: 24, fz: 3 },
    sockets: { s: 52, yaw: -0.2, pitch: 0.55, tx: 1150, ty: 620, fx: 8.5, fy: 20.5, fz: 1.5 },
    db: { s: 44, yaw: -0.25, pitch: 1.25, tx: 1150, ty: 560, fx: 15.5, fy: 10, fz: 5 } };

  const K = { root, W, house, roof, snag, keys, tray, token, fl, wall, door, win, water, elec, wiring, agree, folder, pins, cams, rows: ROWS,
    at: { ZT, B, ZP, ZW, FZ, X0, X1, Y0, Y1 }, reset() { resets.forEach((f) => f()); } };
  K.reset();
  return K;
}
