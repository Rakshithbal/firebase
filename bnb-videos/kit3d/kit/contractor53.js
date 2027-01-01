// Y53 contractor kit (Contractor-hiring mistakes to avoid). On the lifted 30×40 tile: a cream house that rises stage by stage (reused from budget42)
// plus, all as 3D objects: a dotted SITE-VISIT path to two small finished houses and one running site (columns, bags on a raised platform under a cover,
// a drawing in a sleeve, a helmet), a detail sample (wall corner, tile joints, a sloped bathroom floor) with teal highlight rings, a phone-style photo card
// that flips to a blank back, three question cards, three contractor cards with the same rows; a "everything included" card that cracks open, a two-face
// contract-type block (labour only / material + labour), a WRITTEN-SCOPE board on an easel, an unrolling drawing, an included/not-included card, six items,
// a dates card; a stepped payment LADDER (five stage rungs with lamps), payment tokens, a tall blank coin-stack advance, an advance tag, receipts;
// pipes hidden by a rising wall, four HOLD POINTS (pit · steel · pipes · waterproofing) with amber→teal lamps, an inspection torch, clipboard, site diary,
// dated photo; three speech cards, a CHANGE-ORDER card between two signature pads, a sample turntable with an "approved" tag, a dashed delay card;
// a checklist board and five mini markers. NO amounts, percentages, rates, timelines or clauses anywhere. Every set(...) is pure; call reset() per frame.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the plot top (tile top = −1.22).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; stacked/touching boxes keep small gaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVY = '#0E2440', INKC = '#1B2A3C';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#000000');
const toneC = (tone) => (tone === 'red' ? cRED : tone === 'teal' ? cTEAL : tone === 'orange' ? cORANGE : null);
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function bar(parent, a, b, r, m) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s, it = '') => (x.font = `${it}700 ${s}px Cormorant, Georgia`);
const fit = (x, s, maxW, size, f = corm) => { let fs = size; f(x, fs); while (x.measureText(s).width > maxW && fs > 18) f(x, (fs -= 2)); };
function tickPath(x, cx, cy, s, col, lw = 10) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 15 * s); x.stroke(); }
function crossPath(x, cx, cy, s, col, lw = 8) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 12 * s, cy - 12 * s); x.lineTo(cx + 12 * s, cy + 12 * s); x.moveTo(cx + 12 * s, cy - 12 * s); x.lineTo(cx - 12 * s, cy + 12 * s); x.stroke(); }
const header = (x, w, s, col = NAVY, hgt = 110, size = 46) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 9000, 9000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, size); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };

const brickTex = (() => { let t = null; return () => t || (t = canvasTex(256, 256, (x, w, h) => {
  x.fillStyle = '#E8D9C4'; x.fillRect(0, 0, w, h); let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); const bh = h / 8, bw = w / 4;
  for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { const ox = (j % 2) * bw / 2; const v = 0.86 + r() * 0.18;
    x.fillStyle = `rgb(${Math.round(196 * v)},${Math.round(112 * v)},${Math.round(78 * v)})`; x.fillRect(i * bw + ox + 3, j * bh + 3, bw - 6, bh - 6); } }).t); })();
function brickMat(len, hgt) { const t = brickTex().clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(1, len / 4), Math.max(1, hgt / 2.6)); return std('#FFFFFF', { map: t, roughness: 0.92 }); }

export function buildContractor(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, B = ZT + 0.004;

  // =============== HOUSE (rises stage by stage) ===============
  const HX0 = 3, HX1 = 14, HY0 = 15, HY1 = 29, ZF = B + 0.7, ZP = B + 1.6, ZS = B + 11, ZST = B + 12, ZPAR = B + 13.6;
  const CXs = [3.4, 8.5, 13.6], CYs = [15.4, 22, 28.6];
  const concM = std('#C9BBA8', { roughness: 0.95 }), colM = std('#CFC4B4', { roughness: 0.9 }), slabM = std('#D9CDBB', { roughness: 0.85 }), steelM = std('#6A5A50', { roughness: 0.5, metalness: 0.4 });
  const plasterM = std('#F1E4D0', { roughness: 0.9 }), frameM = std('#8A5A3A', { roughness: 0.6 }), doorM = std('#A8744E', { roughness: 0.6 });
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 });
  const tintable = [concM, colM, slabM, steelM];
  const riser = (z) => { const o = new THREE.Group(), i = new THREE.Group(); o.position.y = z; i.position.y = -z; o.add(i); add(o); return { o, i }; };
  const footG = riser(B); CXs.forEach((x) => CYs.forEach((y) => box(footG.i, x - 1.1, x + 1.1, y - 1.1, y + 1.1, B, ZF, concM)));
  const plG = riser(ZF + 0.003); { const w = 0.8, z0 = ZF + 0.003; box(plG.i, HX0, HX1, HY0, HY0 + w, z0, ZP, concM); box(plG.i, HX0, HX1, HY1 - w, HY1, z0, ZP, concM);
    box(plG.i, HX0, HX0 + w, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); box(plG.i, HX1 - w, HX1, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); box(plG.i, 8.1, 8.9, HY0 + w + 0.02, HY1 - w - 0.02, z0, ZP, concM); }
  const wallG = riser(ZP + 0.003); { const z0 = ZP + 0.003, t = 0.6, H = ZS - z0;
    CXs.forEach((x) => CYs.forEach((y) => box(wallG.i, x - 0.42, x + 0.42, y - 0.42, y + 0.42, z0, ZS - 0.003, colM)));
    const seg = (x0, x1, y0, y1) => box(wallG.i, x0, x1, y0, y1, z0, ZS - 0.01, brickMat(Math.max(x1 - x0, y1 - y0), H));
    // brick panels between the columns (slightly inset from the column faces)
    seg(3.85, 8.05, 15.1, 15.7); seg(8.95, 13.15, 15.1, 15.7); seg(3.85, 8.05, 28.3, 28.9); seg(8.95, 13.15, 28.3, 28.9);
    seg(3.1, 3.7, 15.85, 21.55); seg(3.1, 3.7, 22.45, 28.15); seg(13.3, 13.9, 15.85, 21.55); seg(13.3, 13.9, 22.45, 28.15); }
  const slabG = new THREE.Group(); add(slabG); const slabMesh = box(slabG, HX0 - 0.4, HX1 + 0.4, HY0 - 0.4, HY1 + 0.4, ZS, ZST, slabM);
  const startG = new THREE.Group(); add(startG); CXs.forEach((x) => CYs.forEach((y) => [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([dx, dy]) => bar(startG, [x + dx, y + dy, ZST - 0.1], [x + dx, y + dy, ZST + 2.4], 0.06, steelM))));
  const finG = riser(ZP + 0.003); { const z0 = ZP + 0.003;
    // plaster shell (0.06 proud of brick + columns on every face), windows + door on the road face, parapet
    box(finG.i, HX0 - 0.06, HX1 + 0.06, HY0 - 0.06 - 0.32, HY1 + 0.06, z0, ZS - 0.02, plasterM);
    const fy = HY0 - 0.38; [[4.4, 7.4], [9.6, 12.6]].forEach(([a, b2], i) => { if (i === 1) { box(finG.i, a - 0.15, b2 + 0.15, fy - 0.12, fy - 0.02, z0 + 3.2, z0 + 7.0, frameM); box(finG.i, a, b2, fy - 0.2, fy - 0.1, z0 + 3.35, z0 + 6.85, glassM, false); }
      else { box(finG.i, a + 0.6, a + 3.0, fy - 0.12, fy - 0.02, z0, z0 + 7.2, frameM); box(finG.i, a + 0.8, a + 2.8, fy - 0.2, fy - 0.1, z0, z0 + 7.0, doorM); } });
  }
  const parR = riser(ZST + 0.003); const parG = parR.i; { box(parG, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY0 + 0.2, ZST + 0.003, ZPAR, plasterM); box(parG, HX0 - 0.3, HX1 + 0.3, HY1 - 0.2, HY1 + 0.3, ZST + 0.003, ZPAR, plasterM);
    box(parG, HX0 - 0.3, HX0 + 0.2, HY0 + 0.22, HY1 - 0.22, ZST + 0.003, ZPAR, plasterM); box(parG, HX1 - 0.2, HX1 + 0.3, HY0 + 0.22, HY1 - 0.22, ZST + 0.003, ZPAR, plasterM); }
  let houseG = 5;
  const house = { centre: [8.5, 22, 6], front: [8.5, HY0, 5], foot: [8.5, HY0 - 1, 0.6],
    top() { return [8.5, HY0, ZT + (houseG < 1 ? 1.0 : houseG < 2 ? 2.0 : houseG < 3 ? 1.6 + 9.4 * clamp(houseG - 2) : houseG < 4 ? 12.4 : houseG < 4.8 ? 13 : 14.2) + 0.6]; },
    set(g = 5, red = 0, k = 1) { houseG = g; const s = (i) => clamp(g - i); const vis = (o, p) => (o.visible = p > 0.005);
      vis(footG.o, s(0)); footG.o.scale.y = Math.max(0.001, easeOut(s(0)));
      vis(plG.o, s(1)); plG.o.scale.y = Math.max(0.001, easeOut(s(1)));
      vis(wallG.o, s(2)); wallG.o.scale.y = Math.max(0.001, s(2));
      vis(slabG, s(3)); slabMesh.scale.set(Math.max(0.001, ease(s(3))), 1, Math.max(0.001, ease(s(3))));
      startG.visible = s(3) > 0.6 && s(4) < 0.35; startG.scale.y = 1;
      vis(finG.o, s(4)); finG.o.scale.y = Math.max(0.001, easeOut(prog(s(4), 0, 0.75)));
      vis(parR.o, prog(s(4), 0.7, 1)); parR.o.scale.y = Math.max(0.001, easeOut(prog(s(4), 0.7, 1)));
      tintable.forEach((m) => { m.emissive.copy(cRED).multiplyScalar(0.45 * clamp(red)); });
      colM.color.set('#CFC4B4').lerp(cRED, 0.55 * clamp(red)); steelM.color.set('#6A5A50').lerp(cRED, 0.6 * clamp(red)); } };
  R(() => house.set(5, 0));
  // =============== BOARDS (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset) ===============
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? B)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) { if (o.easel) { [-w * 0.3, w * 0.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs + h * 0.6, 0.22), legM); l.position.set(dx, (legs + h * 0.6) / 2, -0.14); l.rotation.x = 0.06; l.castShadow = true; rise.add(l); });
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.2, legs + h * 0.7, 0.2), legM); bk.position.set(0, (legs + h * 0.7) / 2 - 0.1, -1.1); bk.rotation.x = -0.32; bk.castShadow = true; rise.add(bk);
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.16, 0.5), legM); ledge.position.set(0, legs - 0.12, 0.08); ledge.castShadow = true; rise.add(ledge); }
      else [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); }); }
    const tilt = new THREE.Group(); tilt.position.y = legs; tilt.rotation.x = o.tilt || 0; rise.add(tilt);
    const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8, emissive: new THREE.Color('#000000') }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? B; const b = { g, tilt, face, faceM, w, h, top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw,
      // p: rise in; ux: unroll width; slide: [dx, dy, dz] offset in plan feet; drop: comes down from above instead of rising
      set(p, ux = 1, off = null, drop = false) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); g.position.copy(P(x + (off ? off[0] : 0), y + (off ? off[1] : 0), zb + (off ? off[2] || 0 : 0)));
        if (drop) { rise.position.y = 7 * (1 - easeOut(p)); rise.scale.set(Math.max(0.02, clamp(ux)), 1, 1); }
        else { rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } },
      tint(tone, k) { const c = toneC(tone); faceM.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.25 * clamp(k) : 0); } };
    R(() => { b.set(0); b.tint(null, 0); }); return b; }

  const legM = std('#5F6F86', { roughness: 0.6 }), darkM = std('#2C3B52', { roughness: 0.7 });
  const cardTex = (w, h, f) => canvasTex(w, h, f).t;
  // a thin card slab with a canvas face (front) and optional back face; returns { g, front, back }
  function slab(parent, w, h, texF, texB, o = {}) { const g = new THREE.Group(); parent.add(g); rbox(g, w + 0.16, h + 0.16, 0.14, 0.05, std(o.frame || '#D6CCBE', { roughness: 0.7 }));
    const fm = new THREE.MeshStandardMaterial(decal({ map: texF, roughness: 0.75, emissive: new THREE.Color('#000000') })); const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); f.position.z = 0.07 + 0.04; g.add(f);
    let bm = null; if (texB) { bm = new THREE.MeshStandardMaterial(decal({ map: texB, roughness: 0.75, emissive: new THREE.Color('#000000') })); const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bm); b.rotation.y = Math.PI; b.position.z = -0.07 - 0.04; g.add(b); }
    return { g, fm, bm }; }

  // =============== SITE VISITS (ch1): dotted path, two small finished houses, one running site, detail sample ===============
  const plasterM2 = std('#F3E6D2', { roughness: 0.85 }), trimM = std('#E2CDB0', { roughness: 0.8 }), roofM = std('#D8C6AE', { roughness: 0.8 });
  function miniHouse(x, y, s = 1) { const g = add(new THREE.Group()); g.position.copy(P(x, y, B)); const w = 6 * s, d = 6 * s, h = 6.2 * s;
    box(g, -w / 2 - 0.3, w / 2 + 0.3, -d / 2 - 0.3, d / 2 + 0.3, 0, 0.6, concM);
    box(g, -w / 2, w / 2, -d / 2, d / 2, 0.603, h, plasterM2);
    box(g, -w / 2 - 0.12, w / 2 + 0.12, -d / 2 - 0.12, d / 2 + 0.12, h + 0.003, h + 0.35, trimM);
    box(g, -w / 2 - 0.12, w / 2 + 0.12, -d / 2 - 0.12, -d / 2 + 0.2, h + 0.353, h + 1.1, roofM); box(g, -w / 2 - 0.12, w / 2 + 0.12, d / 2 - 0.2, d / 2 + 0.12, h + 0.353, h + 1.1, roofM);
    box(g, -w / 2 - 0.12, -w / 2 + 0.2, -d / 2 + 0.22, d / 2 - 0.22, h + 0.353, h + 1.1, roofM); box(g, w / 2 - 0.2, w / 2 + 0.12, -d / 2 + 0.22, d / 2 - 0.22, h + 0.353, h + 1.1, roofM);
    // front (road side = -y) door + window, proud of the wall
    box(g, -w * 0.32, -w * 0.08, -d / 2 - 0.1, -d / 2 - 0.02, 0.62, 0.62 + h * 0.55, frameM); box(g, -w * 0.29, -w * 0.11, -d / 2 - 0.16, -d / 2 - 0.1, 0.62, 0.6 + h * 0.52, doorM);
    box(g, w * 0.08, w * 0.36, -d / 2 - 0.1, -d / 2 - 0.02, h * 0.38, h * 0.78, frameM); box(g, w * 0.11, w * 0.33, -d / 2 - 0.16, -d / 2 - 0.1, h * 0.41, h * 0.75, glassM, false);
    return g; }
  const FA = [19.6, 33.2], FB = [26.4, 33.2], RS = [24.2, 21.2];
  const finA = miniHouse(FA[0], FA[1], 0.95), finB = miniHouse(FB[0], FB[1], 0.95);
  // running site: plinth, four columns with starter bars, one part wall, a raised platform with bags under a cover, a drawing in a sleeve, a helmet on a table
  const runG = add(new THREE.Group()); runG.position.copy(P(RS[0], RS[1], B));
  { box(runG, -2.9, 2.9, -2.9, 2.9, 0, 0.6, concM); [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]].forEach(([cx, cy]) => { box(runG, cx - 0.32, cx + 0.32, cy - 0.32, cy + 0.32, 0.603, 5.2, colM);
      [[-0.14, -0.14], [0.14, 0.14]].forEach(([dx, dy]) => bar(runG, [cx + dx, cy + dy, 5.2], [cx + dx, cy + dy, 6.4], 0.05, steelM)); });
    box(runG, -2.15, 2.15, 2.25, 2.75, 0.603, 2.6, brickMat(4.3, 2)); }
  const platG = add(new THREE.Group()); platG.position.copy(P(RS[0] + 4.6, RS[1] - 3.2, B));
  { box(platG, -1.6, 1.6, -1.1, 1.1, 0, 0.5, std('#8A6A4A', { roughness: 0.9 })); const bagM = std('#DCD3C4', { roughness: 0.95 });
    [[-0.78, -0.5], [0.78, -0.5], [-0.78, 0.5], [0.78, 0.5]].forEach(([dx, dy]) => { const m = rbox(platG, 1.42, 0.5, 0.9, 0.18, bagM); m.position.set(dx, 0.5 + 0.27, -dy); });
    const cov = rbox(platG, 3.3, 0.08, 2.3, 0.03, std('#3E6E9A', { roughness: 0.5 })); cov.position.set(0, 1.12, 0); }
  const sleeveTex = cardTex(440, 330, (x, w, h) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 5; x.strokeRect(24, 24, w - 48, h - 48); x.lineWidth = 7; x.strokeRect(w * 0.18, h * 0.28, w * 0.64, h * 0.52);
    x.beginPath(); x.moveTo(w * 0.5, h * 0.28); x.lineTo(w * 0.5, h * 0.8); x.moveTo(w * 0.18, h * 0.55); x.lineTo(w * 0.5, h * 0.55); x.stroke(); x.fillStyle = 'rgba(210,230,250,0.35)'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(w * 0.62, 0, w * 0.06, h); });
  const sleeveG = add(new THREE.Group()); sleeveG.position.copy(P(RS[0] - 4.3, RS[1] - 3.0, B)); sleeveG.rotation.y = 0.35;
  { const st = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.2, 0.16), legM); st.position.y = 1.1; st.castShadow = true; sleeveG.add(st); const sc = slab(sleeveG, 2.2, 1.65, sleeveTex, null, { frame: '#9FB8CF' }); sc.g.position.set(0, 2.9, 0.12); sc.g.rotation.x = -0.15; }
  const helmG = add(new THREE.Group()); helmG.position.copy(P(RS[0] + 4.4, RS[1] + 1.6, B));
  { box(helmG, -0.9, 0.9, -0.6, 0.6, 0, 1.6, std('#6E5A48', { roughness: 0.8 })); const hm = std(ORANGE, { roughness: 0.4 }); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.position.y = 1.62; dome.castShadow = true; helmG.add(dome);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.06, 28), hm); brim.position.y = 1.64; helmG.add(brim); }
  // dotted path: from the plot front past the running site to the two finished houses
  const pathCurve = new THREE.CatmullRomCurve3([[8.5, 11.5], [14.5, 11.8], [18.2, 15], [19.2, 20.5], [19.6, 26.2], [22.6, 29.3], [26.4, 29.2]].map(([x, y]) => P(x, y, B + 0.06)));
  const dotM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.35 }); const dotGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16);
  const dots = Array.from({ length: 30 }, (_, i) => { const m = new THREE.Mesh(dotGeo, dotM); m.position.copy(pathCurve.getPointAt(i / 29)); m.receiveShadow = true; add(m); return m; });
  // detail sample in front of finished house A: wall corner + tiled floor + a sloped bathroom floor with a drain
  const detG = add(new THREE.Group()); detG.position.copy(P(FA[0] - 0.4, FA[1] - 6.4, B)); detG.rotation.y = -0.25;
  const tileTex = cardTex(256, 256, (x, w, h) => { x.fillStyle = '#A8A29A'; x.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.fillStyle = (i + j) % 2 ? '#EDE6DA' : '#E4DCCD'; x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } });
  { box(detG, -1.8, 1.8, -1.4, 1.4, 0, 0.3, darkM); const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.5), std('#FFFFFF', decal({ map: tileTex }))); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.34, 0); fl.receiveShadow = true; detG.add(fl);
    box(detG, -1.75, -1.35, -1.35, 1.35, 0.303, 2.6, plasterM2); box(detG, -1.33, 1.75, 0.95, 1.35, 0.303, 2.6, plasterM2);
    const wedge = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.2), std('#D8E2EA', { roughness: 0.4 })); wedge.position.set(0.8, 0.46, 0.2); wedge.rotation.z = 0.12; wedge.castShadow = true; detG.add(wedge);
    const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 16), std('#5F6F86', { metalness: 0.5 })); drain.position.set(0.22, 0.44, 0.2); detG.add(drain); }
  const hiM = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true, opacity: 1 });
  const his = [[-1.35, 1.6, 0.95], [-0.2, 0.42, -0.55], [0.8, 0.62, 0.2]].map(([x, y, z]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 32), hiM); r.position.set(x, y, -z); r.rotation.x = Math.PI / 2; detG.add(r); return r; });
  const hiWorld = [[FA[0] - 1.7, FA[1] - 7.3, B + 1.6], [FA[0] - 0.5, FA[1] - 5.8, B + 0.45], [FA[0] + 0.45, FA[1] - 6.6, B + 0.6]];
  const site = { A: [FA[0], FA[1], B + 8], Bh: [FB[0], FB[1], B + 8], run: [RS[0], RS[1], B + 7], bags: [RS[0] + 4.6, RS[1] - 3.2, B + 1.9], sleeve: [RS[0] - 4.3, RS[1] - 3.0, B + 4.2], helm: [RS[0] + 4.4, RS[1] + 1.6, B + 2.4], hi: hiWorld,
    set(a = 0, path = 0, fin = 0, run = 0, det = 0, hk = []) { const sc = (g, k) => { g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, backOut(k))); };
      dots.forEach((d, i) => { const k = clamp(path * 30 - i); d.visible = a > 0.01 && k > 0.01; d.scale.setScalar(Math.max(0.001, k)); });
      sc(finA, clamp(fin * 2) * a); sc(finB, clamp(fin * 2 - 1) * a); sc(runG, run * a); sc(platG, clamp(run * 1.4 - 0.2) * a); sc(sleeveG, clamp(run * 1.4 - 0.3) * a); sc(helmG, clamp(run * 1.4 - 0.4) * a); sc(detG, det * a);
      his.forEach((r, i) => { const k = clamp(hk[i] || 0); r.visible = k > 0.01; r.scale.setScalar(Math.max(0.001, backOut(k)) * (1 + 0.15 * Math.sin(k * 6))); }); } };
  R(() => site.set(0));

  // photo card (phone-style) that flips over to a blank back
  const photoF = cardTex(420, 640, (x, w, h) => { x.fillStyle = '#1B2A3C'; x.fillRect(0, 0, w, h); const g = x.createLinearGradient(0, 40, 0, h - 60); g.addColorStop(0, '#8CC8F2'); g.addColorStop(1, '#F6E2C4'); x.fillStyle = g; x.beginPath(); x.roundRect(22, 40, w - 44, h - 110, 18); x.fill();
    x.fillStyle = '#F7EBDA'; x.fillRect(90, 250, 240, 230); x.fillStyle = '#E6D3B6'; x.fillRect(80, 230, 260, 26); x.fillStyle = '#7FB4E6'; x.fillRect(120, 300, 70, 70); x.fillRect(230, 300, 70, 70); x.fillStyle = '#A8744E'; x.fillRect(180, 390, 60, 90);
    x.fillStyle = 'rgba(255,255,255,0.85)'; [[70, 110], [330, 150], [300, 90]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); }); x.fillStyle = '#5F6F86'; x.beginPath(); x.arc(w / 2, h - 35, 14, 0, 7); x.fill(); });
  const photoB = cardTex(420, 640, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = RED; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14); x.fillStyle = RED; corm(x, 260); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h * 0.42);
    x.fillStyle = INKC; inter(x, 30); x.fillText('WHAT IS BEHIND IT?', w / 2, h * 0.78); });
  const photoG = add(new THREE.Group()); const photoPiv = new THREE.Group(); photoG.add(photoPiv); const ph = slab(photoPiv, 2.6, 3.96, photoF, photoB, { frame: '#2C3B52' });
  const photo = { at: [15, 5, B + 7.8], set(p = 0, flip = 0, red = 0) { p = clamp(p); photoG.visible = p > 0.01; photoG.position.copy(P(15, 5, B + 5.4 + 2 * (1 - easeOut(p)))); photoG.scale.setScalar(Math.max(0.001, 1.15 * backOut(p)));
    photoPiv.rotation.y = Math.PI * ease(flip) + 0.15 * Math.sin(Math.PI * clamp(flip)); ph.bm.emissive.copy(cRED).multiplyScalar(0.3 * clamp(red)); } };
  R(() => photo.set(0));
  // three question cards beside house B (float, blank lines)
  const qTex = cardTex(360, 300, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#1F7F77'; corm(x, 130); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 70, h / 2);
    x.fillStyle = '#9A938A'; for (let i = 0; i < 3; i++) x.fillRect(130, 90 + i * 60, w - 170, 8); });
  const qs = [0, 1, 2].map((i) => { const g = add(new THREE.Group()); slab(g, 2.4, 2.0, qTex, null, { frame: '#BFE3DE' }); return g; });
  const QP = [[FB[0] - 3.2, FB[1] - 5.6, B + 9.2], [FB[0], FB[1] - 5.6, B + 10.4], [FB[0] + 3.2, FB[1] - 5.6, B + 9.2]];
  const questions = { at: QP, set(ks = []) { qs.forEach((g, i) => { const k = clamp(ks[i] || 0); g.visible = k > 0.01; g.position.copy(P(QP[i][0], QP[i][1], QP[i][2] - 2 * (1 - easeOut(k)))); g.rotation.y = (i - 1) * -0.2; g.scale.setScalar(Math.max(0.001, backOut(k))); }); } };
  R(() => questions.set([]));
  // three contractor cards (same blank rows)
  const CROWS = ['houses seen', 'owners asked', 'running site', 'same questions'];
  const ccards = ['A', 'B', 'C'].map((L, i) => board(8 + i * 7, 3.0, (1 - i) * 0.12, 5.6, 4.6, 0.9, (x, w, h, n = 0) => { header(x, w, 'CONTRACTOR ' + L, NAVY, 96, 42);
    CROWS.forEach((s, j) => { const y = 160 + j * 92; x.fillStyle = '#6E6A64'; fit(x, s, w * 0.56, 46); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 34, y); x.fillStyle = '#C9BBA8'; x.fillRect(30, y + 36, w - 60, 3);
      x.strokeStyle = '#8A847C'; x.lineWidth = 4; x.strokeRect(w - 96, y - 26, 52, 52); const k = clamp(n - j); if (k > 0) { x.globalAlpha = k; tickPath(x, w - 70, y, 1.0, TEAL, 10); x.globalAlpha = 1; } }); }));
  ccards.forEach((c) => c.redraw('i', 0));

  // =============== SCOPE (ch2) ===============
  // "everything included" card that cracks open (two halves swing apart, red)
  const totC = canvasTex(1000, 420, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#7A2A20'; x.fillRect(0, 0, w, 96); x.fillStyle = '#fff'; inter(x, 40); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('THE SCOPE', w / 2, 50);
    x.fillStyle = INKC; corm(x, 74, 'italic '); x.fillText('"full house, good quality,', w / 2, 200); x.fillText('everything included"', w / 2, 300); });
  const totalG = add(new THREE.Group()); const halves = [0, 1].map((i) => { const piv = new THREE.Group(); totalG.add(piv); const tw = 3.4, th = 2.86;
    piv.position.set(i ? 3.4 : -3.4, 0, 0); const sl = rbox(piv, tw, th, 0.2, 0.06, std('#D6CCBE', { roughness: 0.7, emissive: new THREE.Color('#000000') })); sl.position.set(i ? -tw / 2 : tw / 2, 0, 0);
    const tex = totC.t.clone(); tex.needsUpdate = true; tex.repeat.set(0.5, 1); tex.offset.set(i ? 0.5 : 0, 0); const fm = new THREE.MeshStandardMaterial(decal({ map: tex, roughness: 0.8, emissive: new THREE.Color('#000000') }));
    const f = new THREE.Mesh(new THREE.PlaneGeometry(tw - 0.12, th - 0.12), fm); f.position.set(i ? -tw / 2 : tw / 2, 0, 0.1 + 0.05); piv.add(f); return { piv, sl, fm }; });
  const gapM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const gaps = [-1.6, 0, 1.6].map((dy) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.9), gapM); m.position.set(0, dy * 0.75, -0.6); totalG.add(m); return m; });
  const vague = { at: [15, 7, B + 12.2], set(p = 0, split = 0, red = 0) { p = clamp(p); totalG.visible = p > 0.01; totalG.position.copy(P(15, 7, B + 9.5 + 4 * (1 - easeOut(p)))); totalG.scale.setScalar(Math.max(0.001, 1.45 * (0.7 + 0.3 * backOut(p))));
    const s = ease(split); halves.forEach((h, i) => { h.piv.rotation.y = (i ? 1 : -1) * 1.15 * s; h.piv.position.x = (i ? 1 : -1) * (3.4 + 1.6 * s); h.fm.emissive.copy(cRED).multiplyScalar(0.3 * clamp(red)); h.sl.material.emissive.copy(cRED).multiplyScalar(0.5 * clamp(red)); });
    gapM.opacity = 0.55 * clamp(s * 1.5 - 0.3); } };
  R(() => vague.set(0));
  // contract-type block: a square block that turns to show its two faces
  const faceTex = (title, sub, col, icon) => cardTex(600, 600, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = col; x.fillRect(0, 0, w, 130); x.fillStyle = '#fff'; inter(x, 46); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(title, w / 2, 68);
    x.fillStyle = INKC; corm(x, 50); sub.forEach((s, i) => x.fillText(s, w / 2, 430 + i * 64)); icon(x, w); });
  const bagIcon = (x, cx, cy, s = 1) => { x.fillStyle = '#C9BBA8'; x.beginPath(); x.roundRect(cx - 50 * s, cy - 34 * s, 100 * s, 68 * s, 14 * s); x.fill(); x.fillStyle = '#8A847C'; x.fillRect(cx - 40 * s, cy - 6 * s, 80 * s, 10 * s); };
  const helmIcon = (x, cx, cy, s = 1) => { x.fillStyle = ORANGE; x.beginPath(); x.arc(cx, cy, 44 * s, Math.PI, 0); x.fill(); x.fillRect(cx - 62 * s, cy - 4 * s, 124 * s, 14 * s); };
  const typeA = faceTex('LABOUR ONLY', ['you buy the material', 'contractor: workers'], '#2F5F92', (x, w) => { bagIcon(x, w * 0.3, 260); x.fillStyle = INKC; inter(x, 30); x.fillText('YOU', w * 0.3, 340); helmIcon(x, w * 0.7, 270); x.fillText('CONTRACTOR', w * 0.7, 340); });
  const typeB = faceTex('MATERIAL + LABOUR', ['contractor supplies both', 'sometimes called turnkey'], '#5A4A8A', (x, w) => { bagIcon(x, w * 0.38, 260, 0.8); helmIcon(x, w * 0.62, 270, 0.8); x.fillStyle = INKC; inter(x, 30); x.fillText('CONTRACTOR', w / 2, 340); });
  const typeG = add(new THREE.Group()); const typeSpin = new THREE.Group(); typeG.add(typeSpin);
  { rbox(typeSpin, 4.4, 4.4, 4.4, 0.25, std('#D6CCBE', { roughness: 0.7 })); [[typeA, 0], [typeB, Math.PI / 2]].forEach(([t, r]) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(4.05, 4.05), new THREE.MeshStandardMaterial(decal({ map: t, roughness: 0.75 })));
      const pv = new THREE.Group(); pv.rotation.y = r; f.position.z = 2.2 + 0.05; pv.add(f); typeSpin.add(pv); }); }
  const ctype = { at: [15, 6, B + 7.6], set(p = 0, turn = 0) { p = clamp(p); typeG.visible = p > 0.01; typeG.position.copy(P(15, 6, B + 2.6 + 3 * (1 - easeOut(p)))); typeG.scale.setScalar(Math.max(0.001, backOut(p)));
    typeSpin.rotation.y = -Math.PI / 2 * ease(turn) - 0.32 + 0.64 * 0; } };
  R(() => ctype.set(0));
  // the written-scope board on an easel (labelled rows, blank values)
  const SROWS = ['approved drawings', 'materials: type + spec', 'included', 'not included', 'start · finish', 'approvals + connections'];
  const scope = board(15, 3.2, 0, 8.4, 5.8, 1.5, (x, w, h, o = {}) => { const n = o.n || 0; header(x, w, 'WRITTEN SCOPE', '#1F7F77', 104, 46); const top = 150, rh = (h - top - 30) / 6.3;
    x.textBaseline = 'middle'; inter(x, 22, 800); x.fillStyle = '#8A847C'; x.textAlign = 'left'; x.fillText('WHAT', 40, top - 14); x.textAlign = 'center'; x.fillText('DETAIL', w * 0.78, top - 14);
    SROWS.forEach((s, i) => { const y = top + 16 + (i + 0.5) * rh; const on = clamp(n - i); x.fillStyle = '#E2D8C8'; x.fillRect(40, y + 30, w - 80, 2); if (on <= 0) return;
      x.globalAlpha = 0.25 + 0.75 * on; x.fillStyle = INKC; fit(x, s, w * 0.56, 48); x.textAlign = 'left'; x.fillText(s, 40, y); x.fillStyle = '#9A938A'; x.fillRect(w * 0.64, y + 14, w * 0.3, 3);
      if (o.hl === i) { x.strokeStyle = ORANGE; x.lineWidth = 6; x.strokeRect(30, y - rh * 0.45, w - 60, rh * 0.9); } x.globalAlpha = 1; }); }, { easel: true });
  scope.redraw('i');
  // rolled drawing that unrolls (set(p, ux)) and clips beside the board
  const drawing = board(7.0, 4.2, 0.3, 4.6, 3.3, 0.9, (x, w, h) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5D8A'; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('APPROVED DRAWINGS', 34, 48); x.lineWidth = 6; x.strokeRect(w * 0.12, h * 0.25, w * 0.76, h * 0.62);
    [[0.5, 0.25, 0.5, 0.87], [0.12, 0.55, 0.5, 0.55], [0.5, 0.62, 0.88, 0.62]].forEach(([a, b2, c, d]) => { x.beginPath(); x.moveTo(w * a, h * b2); x.lineTo(w * c, h * d); x.stroke(); }); });
  drawing.redraw('d');
  // included / not included card + six items that drop in front (wall segment · tank · tap · switch · door · paint tin)
  const split = board(23.4, 4.6, -0.38, 4.8, 3.8, 0.9, (x, w, h, n = 0) => { header(x, w, 'IN WRITING', '#1F7F77', 92, 40);
    x.fillStyle = '#1F7F77'; inter(x, 24); x.textAlign = 'center'; x.fillText('INCLUDED', w * 0.27, 135); x.fillStyle = '#8A847C'; x.fillText('NOT INCLUDED', w * 0.74, 135);
    x.fillStyle = '#D6CCBE'; x.fillRect(w / 2 - 2, 115, 4, h - 140);
    for (let i = 0; i < 4; i++) { const y = 195 + i * 56, on = clamp(n * 4 - i); if (on <= 0) continue; x.globalAlpha = on; tickPath(x, 50, y, 0.8, TEAL, 8); x.fillStyle = '#9A938A'; x.fillRect(84, y + 4, w * 0.36, 3);
      crossPath(x, w / 2 + 44, y, 0.7, '#A79C92', 6); x.fillRect(w / 2 + 76, y + 4, w * 0.34, 3); x.globalAlpha = 1; } });
  split.redraw('i');
  const itemsG = []; const IX = [9.2, 11.6, 14.0, 16.4, 18.8, 21.2];
  { const mk = () => { const g = add(new THREE.Group()); itemsG.push(g); return g; };
    const pad = (g) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.8, 0.12, 24), legM); p.position.y = 0.06; p.receiveShadow = true; g.add(p); };
    let g = mk(); pad(g); { const m = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 0.45), brickMat(2, 1.2)); m.position.y = 0.53; m.castShadow = true; g.add(m); }
    g = mk(); pad(g); { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.0, 24), std('#3E5F8A', { roughness: 0.5 })); m.position.y = 0.63; m.castShadow = true; g.add(m); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 20), std('#2C4566')); l.position.y = 1.18; g.add(l); }
    g = mk(); pad(g); { const cm = std('#C9D2DC', { roughness: 0.3, metalness: 0.5 }); const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 12), cm); p1.position.y = 0.57; g.add(p1);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 12), cm); sp.rotation.z = Math.PI / 2; sp.position.set(0.28, 1.02, 0); g.add(sp); const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 16), std(TEAL)); hd.position.set(0, 1.08, 0); g.add(hd); [p1, sp].forEach((m) => (m.castShadow = true)); }
    g = mk(); pad(g); { const m = new THREE.Mesh(new RoundedBoxGeometry(0.8, 0.8, 0.2, 3, 0.05), std('#F4F1EA', { roughness: 0.4 })); m.position.y = 0.6; m.castShadow = true; g.add(m);
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.08), std('#D9D2C6')); sw.position.set(0, 0.6, 0.12); g.add(sw); }
    g = mk(); pad(g); { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.42, 0.14), frameM); fr.position.y = 0.83; fr.castShadow = true; g.add(fr); const dd = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.3, 0.1), doorM); dd.position.set(0, 0.8, 0.07); g.add(dd); }
    g = mk(); pad(g); { const tin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.75, 24), std('#E9E4DA', { roughness: 0.4, metalness: 0.3 })); tin.position.y = 0.5; tin.castShadow = true; g.add(tin);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.06, 24), std(TEAL)); lid.position.y = 0.9; g.add(lid); const bnd = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.425, 0.22, 24), std('#6FA8D8')); bnd.position.y = 0.5; g.add(bnd); } }
  const items = { at: IX.map((x) => [x, 0.4, B + 1.6]), set(ks) { itemsG.forEach((g, i) => { const k = clamp(ks[i] || 0); g.visible = k > 0.01; g.position.copy(P(IX[i], 0.4, B + 6 * (1 - easeOut(k)))); g.scale.setScalar(1.35 * Math.max(0.001, 0.6 + 0.4 * backOut(k))); g.rotation.y = 0.3 * (1 - k); }); } };
  R(() => items.set([]));
  const calendar = board(27.8, 8.0, -0.6, 3.8, 3.0, 0.8, (x, w, h) => { header(x, w, 'DATES + WHO', NAVY, 84, 36);
    [['START', 150], ['FINISH', 220], ['APPROVALS', 290]].forEach(([s, y]) => { x.fillStyle = '#6E6A64'; inter(x, 26); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 30, y); x.fillStyle = '#9A938A'; x.fillRect(w * 0.5, y + 14, w * 0.42, 3); x.fillStyle = '#8A847C'; corm(x, 36); x.textAlign = 'center'; x.fillText('—', w * 0.71, y - 4); }); });
  calendar.redraw('c');

  // =============== PAYMENTS (ch3): stage ladder (stepped rungs) with lamps, tokens, the advance coin stack, receipts ===============
  const STG = ['foundation', 'plinth', 'walls', 'slab', 'finishing'], SX = [6.6, 11.2, 15.8, 20.4, 25.0], SY0 = 4.0, SY1 = 7.4, SYc = 5.7, RISE = 0.55;
  const stepTop = (i) => B + 0.3 + i * RISE;
  const stripG = add(new THREE.Group()); const stTiles = STG.map((s, i) => { const m = std('#5F6F86', { roughness: 0.7, emissive: new THREE.Color('#000000') }); const tile = box(stripG, SX[i] - 2.2, SX[i] + 2.2, SY0, SY1, B, stepTop(i), m);
    const lc = canvasTex(420, 120, (x, w, h) => { x.fillStyle = '#FFFFFF'; inter(x, 50); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.toUpperCase(), w / 2, h / 2 + 4); });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.03), new THREE.MeshBasicMaterial(decal({ map: lc.t, transparent: true, depthWrite: false, toneMapped: false }))); lab.rotation.x = -Math.PI / 2; lab.position.copy(P(SX[i], SY0 + 0.9, stepTop(i) + 0.04)); stripG.add(lab);
    box(stripG, SX[i] + 1.3, SX[i] + 1.5, SY1 - 0.6, SY1 - 0.4, stepTop(i) + 0.003, stepTop(i) + 1.8, std('#3D4A5E'));
    const lm = std('#9AA5B4', { roughness: 0.3, emissive: new THREE.Color('#000000') }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12), lm); lamp.position.copy(P(SX[i] + 1.4, SY1 - 0.5, stepTop(i) + 2.15)); lamp.castShadow = true; stripG.add(lamp);
    return { m, lm, lamp }; });
  box(stripG, 0.6, 3.6, SY0 + 0.3, SY1 - 0.3, B, B + 0.2, darkM);
  const strip = { centres: SX.map((x, i) => [x, SYc, stepTop(i)]), lamp: (i) => [SX[i] + 1.4, SY1 - 0.5, stepTop(i) + 2.6], pad: [2.1, SYc, B + 0.2],
    set(a = 1, teal = [], lamps = []) { a = clamp(a); stripG.visible = a > 0.01; stripG.scale.set(1, Math.max(0.001, easeOut(a)), 1);
      stTiles.forEach((s, i) => { const k = clamp(teal[i] || 0), l = clamp(lamps[i] || 0); s.m.color.set('#5F6F86').lerp(cTEAL, k); s.m.emissive.copy(cTEAL).multiplyScalar(0.25 * k);
        s.lm.color.set('#9AA5B4').lerp(cTEAL, l); s.lm.emissive.copy(cTEAL).multiplyScalar(1.1 * l); s.lamp.scale.setScalar(1 + 0.25 * Math.sin(Math.PI * l)); }); } };
  R(() => strip.set(0));
  const zAt = (x) => { if (x < 3.9) return B + 0.2; const u = (x - SX[0]) / (SX[1] - SX[0]); const i0 = Math.max(0, Math.min(4, Math.floor(u))), i1 = Math.min(4, i0 + 1), f = clamp(u - i0); return stepTop(i0) + (stepTop(i1) - stepTop(i0)) * (f > 0.5 ? 1 : 0); };
  const tokM = std('#E9C46A', { roughness: 0.45, metalness: 0.35, emissive: new THREE.Color('#000000') }); const tokGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.26, 32);
  const toks = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(tokGeo, tokM.clone()); m.castShadow = true; add(m); return m; });
  // each token: [x, y, stackIndex, tone, k, hop]
  const tokens = { set(list = []) { toks.forEach((m, i) => { const s = list[i]; m.visible = !!s; if (!s) return; const [x, y, idx, tone, k = 1, hop = 0] = s; const zb = zAt(x);
    m.position.copy(P(x, y, zb + 0.14 + idx * 0.29 + Math.sin(Math.PI * clamp(hop)) * 1.8)); const c = toneC(tone); m.material.color.set('#E9C46A'); if (c) m.material.color.lerp(c, 0.7 * clamp(k)); m.material.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.5 * clamp(k) : 0); }); } };
  R(() => tokens.set([]));
  // the big advance: a tall stack of blank coin-discs that can slide (pos) and tilt
  const ND = 20, DT = 0.36, DG = 0.4; const coinM = std('#E9C46A', { roughness: 0.45, metalness: 0.35 }); const coinEdge = std('#C99A3E', { roughness: 0.5, metalness: 0.35 });
  const coinGeo = new THREE.CylinderGeometry(1.5, 1.5, DT, 40); const discs = []; const stackG = add(new THREE.Group());
  for (let i = 0; i < ND; i++) { const d = new THREE.Mesh(coinGeo, [coinEdge, coinM, coinM]); d.position.set(Math.sin(i * 2.3) * 0.12, i * DG + DT / 2 + 0.01, Math.cos(i * 1.7) * 0.12); d.castShadow = d.receiveShadow = true; stackG.add(d); discs.push(d); }
  let mPos = [2.1, SYc, B + 0.2], mLevel = 1;
  const money = { top: () => [mPos[0], mPos[1], mPos[2] + Math.max(1, mLevel * ND) * DG + 0.8],
    set(level = 1, tone = null, k = 0, a = 1, pos = null, spill = 0) { a = clamp(a); stackG.visible = a > 0.01; stackG.scale.setScalar(Math.max(0.001, backOut(a))); mPos = pos || [2.1, SYc, B + 0.2]; stackG.position.copy(P(...mPos));
      mLevel = clamp(level); const n = mLevel * ND; discs.forEach((d, i) => { const v = clamp(n - i); d.visible = v > 0.02; d.scale.set(1, Math.max(0.02, v), 1);
        const sp = clamp(spill); d.position.x = Math.sin(i * 2.3) * 0.12 + sp * Math.sin(i * 1.9) * 1.2 * (i / ND); d.position.z = Math.cos(i * 1.7) * 0.12 + sp * Math.cos(i * 2.7) * 1.0 * (i / ND); d.position.y = i * DG * (1 - 0.55 * sp) + DT / 2 + 0.01; });
      const c = toneC(tone); coinM.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.35 * clamp(k) : 0); } };
  R(() => money.set(1, null, 0, 0));
  const advTag = board(3.2, 9.2, 0.25, 3.6, 1.5, 1.2, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = ORANGE; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#B23A06'; inter(x, 26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ADVANCE', w / 2, 38); x.fillStyle = INKC; fit(x, '[agree with your engineer]', w - 40, 40, (c, s) => corm(c, s, 'italic ')); x.fillText('[agree with your engineer]', w / 2, 104); });
  advTag.redraw('a');
  const recG = add(new THREE.Group()); const recM = std('#F7F2E8', { roughness: 0.8 }); const recs = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 1.2), recM); m.castShadow = m.receiveShadow = true; m.rotation.y = Math.sin(i * 2.1) * 0.15; recG.add(m); return m; });
  const receipts = { at: [28.9, 5.7, B + 1], set(n = 0) { recG.visible = n > 0.01; recs.forEach((m, i) => { const k = clamp(n - i); m.visible = k > 0.01; m.position.copy(P(28.9, 5.7, B + 0.05 + i * 0.1 + 2.5 * (1 - easeOut(k)))); }); } };
  R(() => receipts.set(0));

  // =============== INSPECTIONS (ch4): pipes hidden by a wall, clipboard + lamp, four hold points, diary, dated photo ===============
  const pipeG = add(new THREE.Group()); pipeG.position.copy(P(21.5, 17.5, B));
  { box(pipeG, -3, 3, -0.6, 0.6, 0, 0.3, concM); box(pipeG, -3, 3, 0.5, 0.9, 0.303, 5.2, brickMat(6, 5)); const pm = std('#4F86C6', { roughness: 0.4 }), pm2 = std('#E8E2D6', { roughness: 0.5 });
    [[-1.8, pm], [-0.6, pm2], [0.6, pm], [1.8, std('#E0A34A', { roughness: 0.5 })]].forEach(([px, m]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.6, 12), m); c.position.set(px, 2.6, -0.2); c.castShadow = true; pipeG.add(c); });
    const hz = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.2, 12), pm); hz.rotation.z = Math.PI / 2; hz.position.set(0, 1.2, -0.05); hz.castShadow = true; pipeG.add(hz); }
  const coverM = brickMat(6.2, 5); const coverW = box(pipeG, -3.1, 3.1, -1.05, -0.62, 0.303, 5.3, coverM); const coverEm = [];
  coverW.material.emissive = new THREE.Color('#000000');
  const pipes = { at: [21.5, 17.5, B + 6.2], set(a = 0, cover = 0, red = 0) { a = clamp(a); pipeG.visible = a > 0.01; pipeG.scale.setScalar(Math.max(0.001, backOut(a)));
    coverW.visible = cover > 0.01; coverW.scale.y = Math.max(0.001, clamp(cover)); coverW.position.y = 0.303 + 5.0 * clamp(cover) / 2; coverW.material.emissive.copy(cRED).multiplyScalar(0.6 * clamp(red)); } };
  R(() => pipes.set(0));
  // four hold points on pads, each with a status lamp (amber → teal): pit · steel mesh · pipes in a wall · waterproofing layer
  const HPX = [7.0, 12.4, 17.8, 23.2], HPY = 6.0, HNAME = ['foundation pit', 'steel before pour', 'pipes + wires', 'waterproofing'];
  const hpG = add(new THREE.Group()); const hps = HPX.map((x0, i) => { const g = new THREE.Group(); g.position.copy(P(x0, HPY, B)); hpG.add(g); box(g, -2.2, 2.2, -1.7, 1.7, 0, 0.25, darkM);
    if (i === 0) { const rimM = std('#B08A62', { roughness: 0.95 }); box(g, -1.5, 1.5, -1.3, -1.0, 0.253, 0.9, rimM); box(g, -1.5, 1.5, 1.0, 1.3, 0.253, 0.9, rimM); box(g, -1.5, -1.2, -0.98, 0.98, 0.253, 0.9, rimM); box(g, 1.2, 1.5, -0.98, 0.98, 0.253, 0.9, rimM); box(g, -1.18, 1.18, -0.98, 0.98, 0.253, 0.3, std('#5A4030', { roughness: 1 })); }
    if (i === 1) { for (let k = 0; k < 6; k++) { bar(g, [-1.5 + k * 0.6, -1.2, 0.55], [-1.5 + k * 0.6, 1.2, 0.55], 0.06, steelM); bar(g, [-1.6, -1.0 + k * 0.4, 0.67], [1.6, -1.0 + k * 0.4, 0.67], 0.06, steelM); }
      [[-1.2, -0.8], [1.2, -0.8], [-1.2, 0.8], [1.2, 0.8]].forEach(([a, b2]) => box(g, a - 0.15, a + 0.15, b2 - 0.15, b2 + 0.15, 0.253, 0.48, concM)); }
    if (i === 2) { box(g, -1.6, 1.6, 0.2, 0.7, 0.253, 2.6, brickMat(3.2, 2.4)); const pm = std('#4F86C6', { roughness: 0.4 }); const v = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 2.2, 10), pm); v.position.set(-0.5, 1.4, 0.05); v.castShadow = true; g.add(v);
      const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 10), std('#E0A34A')); c2.position.set(0.6, 1.4, 0.05); g.add(c2); }
    if (i === 3) { box(g, -1.6, 1.6, -1.2, 1.2, 0.253, 0.5, concM); box(g, -1.5, 1.5, -1.1, 1.1, 0.503, 0.6, std('#3F8FB0', { roughness: 0.3 })); [[0, 0], [1, 0], [0, 1]].forEach(([a, b2]) => box(g, 0.2 + a * 0.62, 0.78 + a * 0.62, -0.9 + b2 * 0.62, -0.32 + b2 * 0.62, 0.603 + 0.5, 0.68 + 0.5, std('#EDE6DA'))); }
    box(g, 1.75, 1.95, 1.2, 1.4, 0.253, 2.0, std('#3D4A5E')); const lm = std('#9AA5B4', { roughness: 0.3, emissive: new THREE.Color('#000000') }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12), lm); lamp.position.set(1.85, 2.35, -1.3); g.add(lamp);
    return { g, lm, lamp }; });
  const cAMBER = new THREE.Color('#F2A93B');
  const holds = { at: (i) => [HPX[i], HPY, B + 3.2], lamp: (i) => [HPX[i] + 1.85, HPY + 1.3, B + 3.0], name: HNAME,
    set(a = 0, st = []) { a = clamp(a); hpG.visible = a > 0.01; hps.forEach((h, i) => { const s = st[i] || [0, 0]; const k = clamp(s[0]), tk = clamp(s[1]); h.g.scale.setScalar(Math.max(0.001, backOut(clamp(a * 4 - i))));
      h.lm.color.set('#9AA5B4').lerp(cAMBER, k).lerp(cTEAL, tk); h.lm.emissive.copy(cAMBER).lerp(cTEAL, tk).multiplyScalar(1.0 * Math.max(k, tk)); h.lamp.scale.setScalar(1 + 0.2 * Math.sin(Math.PI * tk)); }); } };
  R(() => holds.set(0));
  // inspection lamp: a torch hovering over the row, beam down
  const torchG = add(new THREE.Group()); { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 1.6, 20), std('#2C3B52', { roughness: 0.5 })); body.castShadow = true; torchG.add(body);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.5, 20), std(ORANGE, { roughness: 0.4 })); head.position.y = -1.0; torchG.add(head);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.44, 20), new THREE.MeshBasicMaterial({ color: '#FFF4D6', toneMapped: false })); lens.rotation.x = Math.PI / 2; lens.position.y = -1.27; torchG.add(lens);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.7, 4.0, 28, 1, true), new THREE.MeshBasicMaterial({ color: '#FFF2C8', transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); beam.position.y = -3.3; beam.renderOrder = 3; torchG.add(beam); }
  const torch = { set(a = 0, x = 7, y = HPY) { a = clamp(a); torchG.visible = a > 0.01; torchG.scale.setScalar(Math.max(0.001, backOut(a))); torchG.position.copy(P(x, y, B + 6.2)); torchG.rotation.z = 0.08; } };
  R(() => torch.set(0));
  const clip = board(27.2, 9.4, -0.45, 3.4, 4.2, 1.0, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#5F6F86'; x.fillRect(w * 0.3, 0, w * 0.4, 44);
    x.fillStyle = NAVY; inter(x, 30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('INSPECTION', w / 2, 86);
    for (let i = 0; i < 4; i++) { const y = 160 + i * 64; x.strokeStyle = '#6E6A64'; x.lineWidth = 4; x.strokeRect(30, y - 20, 40, 40); x.fillStyle = '#9A938A'; x.fillRect(90, y + 4, w - 130, 3); const k = clamp(n - i); if (k > 0) { x.globalAlpha = k; tickPath(x, 50, y, 0.8, TEAL, 8); x.globalAlpha = 1; } } }, { frame: '#8A6A4A' });
  clip.redraw('i');
  const diary = board(12.0, 3.2, 0.08, 6.6, 3.8, 0.9, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#E7DCCB'; x.fillRect(w / 2 - 6, 0, 12, h);
    x.fillStyle = NAVY; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('SITE DIARY', 30, 40);
    [0, 1].forEach((pg) => { const x0 = pg ? w / 2 + 24 : 24; inter(x, 20, 800); x.fillStyle = '#8A847C'; x.fillText('DATE', x0, 92); x.fillText('WORK · CHECKED', x0 + 110, 92);
      for (let i = 0; i < 5; i++) { const y = 140 + i * 48, k = clamp(n - pg * 5 - i); x.fillStyle = '#E2D8C8'; x.fillRect(x0, y + 16, w / 2 - 48, 2); x.fillStyle = '#9A938A'; corm(x, 30); x.fillText('__ / __', x0, y); if (k > 0) { x.globalAlpha = k; x.fillStyle = '#6E6A64'; x.fillRect(x0 + 110, y - 4, (w / 2 - 170) * (0.5 + 0.4 * Math.abs(Math.sin(i * 2 + pg))), 8); x.globalAlpha = 1; } } }); }, { tilt: -0.45 });
  diary.redraw('i');
  const dphoto = board(17.6, 3.0, -0.12, 2.8, 2.4, 0.9, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#C9B8A2'; x.fillRect(18, 18, w - 36, h - 80);
    x.fillStyle = '#4F86C6'; x.fillRect(w * 0.3, 30, 14, h - 110); x.fillStyle = '#E0A34A'; x.fillRect(w * 0.55, 30, 10, h - 110); x.fillRect(28, h * 0.45, w - 56, 10);
    x.fillStyle = INKC; inter(x, 24); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DATED PHOTO · __ / __', w / 2, h - 34); }, { tilt: -0.3 });
  dphoto.redraw('p');

  // =============== CHANGES (ch5): three speech cards, change card between two signature pads, sample turntable, dashed delay card ===============
  const BUB = ['bigger window', 'out of stock', '"or equivalent"'];
  const bubble = (s, at, w = 7.2) => { const c = canvasTex(640, 300, (x, W2, H) => { x.fillStyle = '#FBF6EE'; x.strokeStyle = '#D6CCBE'; x.lineWidth = 8; x.beginPath(); x.roundRect(10, 10, W2 - 20, H - 80, 60); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(W2 * 0.3, H - 74); x.lineTo(W2 * 0.26, H - 12); x.lineTo(W2 * 0.42, H - 74); x.closePath(); x.fill(); x.fillStyle = INKC; fit(x, s, W2 - 90, 72); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, W2 / 2, (H - 70) / 2 + 6); });
    const mat = new THREE.MeshBasicMaterial({ map: c.t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 300 / 640), mat); m.renderOrder = 4; add(m); m.position.copy(P(...at)); return { m, mat, at }; };
  const bubbles = BUB.map((s, i) => bubble(s, [[3.8, 13.6, 17.0], [9.6, 13.0, 21.2], [15.6, 13.6, 17.6]][i]));
  const bubbleSet = { at: (i) => bubbles[i].at, set(ks = [], red = 0) { bubbles.forEach((b, i) => { const k = clamp(ks[i] || 0); b.m.visible = k > 0.01; b.m.scale.setScalar(Math.max(0.001, backOut(k))); b.mat.color.set('#FFFFFF').lerp(new THREE.Color('#FFB3A8'), clamp(red)); }); } };
  R(() => bubbleSet.set([]));
  // the opening "spoken promise" card above the house (dissolves in red)
  const promise = bubble('"trust me, it\'s all covered"', [8.5, 13.5, 19.5], 8.6);
  const promiseSet = { at: promise.at, set(k = 0, red = 0, fade = 0) { promise.m.visible = k > 0.01 && fade < 0.99; promise.m.scale.setScalar(Math.max(0.001, backOut(clamp(k))) * (1 - 0.3 * clamp(fade))); promise.mat.color.set('#FFFFFF').lerp(cRED, 0.6 * clamp(red)); promise.mat.opacity = 1 - clamp(fade); } };
  R(() => promiseSet.set(0));
  const CHR = [['what', ''], ['cost', ''], ['time', '']];
  const change = board(15, 3.0, 0, 6.2, 4.6, 1.0, (x, w, h, t1 = 0, t2 = 0) => { header(x, w, 'CHANGE ORDER', '#1F7F77', 100, 46);
    CHR.forEach(([k], i) => { const y = 160 + i * 74; x.fillStyle = '#6E6A64'; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(k.toUpperCase(), 40, y); x.fillStyle = '#9A938A'; x.fillRect(170, y + 22, w - 210, 3);
      x.fillStyle = '#8A847C'; corm(x, 40); x.textAlign = 'center'; x.fillText('—', (170 + w - 40) / 2, y); });
    [['owner', t1, 0.08], ['contractor', t2, 0.56]].forEach(([s, k, u]) => { const xx = w * u, y = h - 70; x.fillStyle = INKC; x.fillRect(xx, y, w * 0.34, 4); x.fillStyle = '#8A847C'; inter(x, 22, 700); x.textAlign = 'left'; x.fillText(s.toUpperCase(), xx, y + 32);
      if (k > 0) { x.globalAlpha = clamp(k); tickPath(x, xx + w * 0.17, y - 30, 1.3, TEAL, 12); x.globalAlpha = 1; } }); });
  change.redraw('i');
  const sigG = add(new THREE.Group()); [9.2, 20.8].forEach((x0) => { box(sigG, x0 - 1.3, x0 + 1.3, 2.2, 4.0, B, B + 0.16, darkM); box(sigG, x0 - 1.0, x0 + 1.0, 2.9, 3.1, B + 0.16 + 0.003, B + 0.21, std('#F1E4D0'), false);
    bar(sigG, [x0 + 0.2, 3.4, B + 0.5], [x0 + 1.1, 2.8, B + 0.25], 0.09, std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.2 })); });
  const sig = { at: [[9.2, 3, B + 0.6], [20.8, 3, B + 0.6]], set(a) { sigG.visible = a > 0.01; sigG.scale.set(1, Math.max(0.001, easeOut(a)), 1); } };
  R(() => sig.set(0));
  // material sample on a small turntable (sample swaps after the approved tick)
  const ttG = add(new THREE.Group()); ttG.position.copy(P(25.6, 9.0, B)); const ttSpin = new THREE.Group(); ttG.add(ttSpin);
  { const base = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.5, 40), darkM); base.position.y = 0.25; base.castShadow = true; ttG.add(base);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.16, 40), std('#8A96A8', { roughness: 0.4, metalness: 0.3 })); disc.position.y = 0.58; ttSpin.add(disc); }
  const sampM = [std('#C9A27A', { roughness: 0.6 }), std('#E4DED2', { roughness: 0.3 })];
  const samp = sampM.map((m) => { const s = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.3, 1.4, 3, 0.06), m); s.position.y = 0.82; s.castShadow = true; ttSpin.add(s); return s; });
  const okTex = cardTex(300, 160, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); tickPath(x, 60, h / 2, 1.3, TEAL, 12); x.fillStyle = '#1F7F77'; inter(x, 34); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('APPROVED', 100, h / 2 + 2); });
  const okG = new THREE.Group(); ttG.add(okG); { const sc = slab(okG, 2.2, 1.17, okTex, null, { frame: '#BFE3DE' }); sc.g.position.y = 0; } okG.position.set(0, 3.0, 0);
  const sample = { at: [25.6, 9.0, B + 2.2], ok: [25.6, 9.0, B + 4], set(a = 0, spin = 0, swap = 0, okK = 0) { a = clamp(a); ttG.visible = a > 0.01; ttG.scale.setScalar(Math.max(0.001, backOut(a))); ttSpin.rotation.y = spin;
    const s = clamp(swap); samp[0].visible = s < 0.5; samp[1].visible = s >= 0.5; const lift = Math.sin(Math.PI * s) * 1.2; samp.forEach((m) => (m.position.y = 0.82 + lift)); okG.visible = okK > 0.01; okG.scale.setScalar(Math.max(0.001, backOut(clamp(okK)))); } };
  R(() => sample.set(0));
  const delay = board(4.6, 8.6, 0.4, 4.6, 2.6, 1.0, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6E6A64'; x.lineWidth = 8; x.setLineDash([26, 16]); x.strokeRect(12, 12, w - 24, h - 24); x.setLineDash([]);
    x.fillStyle = INKC; inter(x, 34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DELAY / STOP', w / 2, 80); x.fillStyle = '#1F7F77'; corm(x, 56, 'italic '); x.fillText('ask your advocate', w / 2, 180); });
  delay.redraw('d');

  // =============== CHECKLIST (close) ===============
  const HAB = ['see their work', 'written scope', 'sensible advance, stage payments', 'inspections', 'change rule'];
  const checklist = board(15, 2.8, 0, 7.6, 5.6, 1.0, (x, w, h, n = 0) => { header(x, w, 'BEFORE THE FIRST BRICK', NAVY, 112, 46);
    HAB.forEach((s, i) => { const y = 180 + i * 84; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(46, y - 26, 52, 52); const on = clamp(n - i); if (on > 0) { x.globalAlpha = on; tickPath(x, 70, y, 1.1, TEAL, 11); x.globalAlpha = 1; }
      x.fillStyle = on > 0 ? INKC : '#9A938A'; fit(x, s, w - 170, 56); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 130, y + 2); }); });
  checklist.redraw('i');

  // =============== FIVE MINI MARKERS (opening): dotted path · scope board · ladder · clipboard · change card ===============
  const mkAt = [[6.5, 0.8], [10.75, 0.8], [15, 0.8], [19.25, 0.8], [23.5, 0.8]]; const mk = [];
  { const g0 = new THREE.Group(); for (let i = 0; i < 5; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12), dotM); d.position.set(-0.7 + i * 0.3, 0.05, Math.sin(i) * 0.2); g0.add(d); }
      const hh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), plasterM2); hh.position.set(0.75, 0.32, -0.1); hh.castShadow = true; g0.add(hh); mk.push(g0);
    const lines = canvasTex(256, 200, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#1F7F77'; x.fillRect(0, 0, w, 44); x.fillStyle = '#9A938A'; for (let i = 0; i < 5; i++) x.fillRect(20, 70 + i * 26, w - 40, 6); }).t;
    const g1 = new THREE.Group(); { const b0 = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.15, 0.1, 2, 0.03), std('#D6CCBE')); b0.position.y = 1.05; b0.rotation.x = -0.12; b0.castShadow = true; g1.add(b0);
      const f0 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), std('#FFFFFF', decal({ map: lines }))); f0.position.set(0, 1.05, 0.06 + 0.04); f0.rotation.x = -0.12; g1.add(f0);
      [-0.45, 0.45].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), legM); l.position.set(dx, 0.45, -0.05); g1.add(l); }); } mk.push(g1);
    const g2 = new THREE.Group(); [0, 1, 2].forEach((i) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15 + i * 0.22, 0.8), std(i < 2 ? TEAL : '#5F6F86', { emissive: new THREE.Color(i < 2 ? TEAL : '#000000'), emissiveIntensity: 0.2 })); t.position.set(-0.64 + i * 0.64, (0.15 + i * 0.22) / 2, 0); t.castShadow = true; g2.add(t); });
      { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 18), coinM); c.position.set(0, 0.42, 0); g2.add(c); } mk.push(g2);
    const g3 = new THREE.Group(); { const cb = new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.3, 0.08, 2, 0.03), std('#8A6A4A')); cb.position.y = 0.95; cb.rotation.x = -0.15; cb.castShadow = true; g3.add(cb);
      const pp = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.05), std('#FBF6EE', decal())); pp.position.set(0, 0.92, 0.05 + 0.03); pp.rotation.x = -0.15; g3.add(pp);
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), legM); st.position.set(0, 0.2, -0.05); g3.add(st); } mk.push(g3);
    const g4 = new THREE.Group(); { const c3 = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.9, 0.08, 2, 0.03), std('#FBF6EE')); c3.position.y = 0.75; c3.rotation.x = -0.15; c3.castShadow = true; g4.add(c3);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.2, 0.09), std('#1F7F77')); hd.position.set(0, 1.08, 0.02); hd.rotation.x = -0.15; g4.add(hd);
      [-0.3, 0.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.02), std(INKC)); l.position.set(dx, 0.48, 0.08); l.rotation.x = -0.15; g4.add(l); });
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), legM); st.position.set(0, 0.2, -0.05); g4.add(st); } mk.push(g4); }
  mk.forEach((g, i) => { g.position.copy(P(mkAt[i][0], mkAt[i][1], B)); g.scale.setScalar(2.0); add(g); });
  const markers = { at: mkAt.map(([x, y]) => [x, y, B + 3.2]), each(ks) { mk.forEach((g, i) => { const k = backOut(clamp(ks[i] || 0)); g.visible = k > 0.01; g.scale.setScalar(2.0 * Math.max(0.001, k)); }); } };
  R(() => markers.each([]));

  const cams = {
    wide: { s: 15, yaw: -0.35, pitch: 1.05, tx: 1060, ty: 600, fx: 15, fy: 18, fz: 3 },
    hero: { s: 23, yaw: -0.3, pitch: 1.1, tx: 1150, ty: 640, fx: 16, fy: 21, fz: 5 },
    house: { s: 30, yaw: -0.45, pitch: 1.12, tx: 1180, ty: 640, fx: 9, fy: 20, fz: 5.5 },
    site: { s: 24, yaw: -0.3, pitch: 1.05, tx: 1200, ty: 620, fx: 21, fy: 24, fz: 3 },
    fin: { s: 36, yaw: -0.25, pitch: 1.08, tx: 1200, ty: 600, fx: 21.5, fy: 30, fz: 3 },
    detail: { s: 70, yaw: -0.3, pitch: 1.0, tx: 1200, ty: 620, fx: 19.2, fy: 26.8, fz: 0.8 },
    run: { s: 40, yaw: -0.2, pitch: 1.05, tx: 1200, ty: 620, fx: 24.5, fy: 20, fz: 2.2 },
    board: { s: 50, yaw: -0.08, pitch: 1.18, tx: 1200, ty: 560, fx: 15, fy: 2.6, fz: 3.4 },
    boards: { s: 34, yaw: -0.05, pitch: 1.15, tx: 1180, ty: 570, fx: 15, fy: 3.2, fz: 2.6 },
    strip: { s: 30, yaw: -0.22, pitch: 1.05, tx: 1130, ty: 620, fx: 15, fy: 10, fz: 2.5 },
    holds: { s: 34, yaw: -0.15, pitch: 1.08, tx: 1150, ty: 620, fx: 15.5, fy: 7, fz: 1.6 },
    pipes: { s: 44, yaw: -0.3, pitch: 1.08, tx: 1200, ty: 620, fx: 21.5, fy: 17, fz: 2.6 },
    change: { s: 46, yaw: -0.05, pitch: 1.15, tx: 1200, ty: 580, fx: 15.5, fy: 3, fz: 2.4 },
    markers: { s: 34, yaw: -0.05, pitch: 1.2, tx: 960, ty: 560, fx: 15, fy: 1, fz: 0.6 },
    checklist: { s: 46, yaw: -0.1, pitch: 1.15, tx: 1200, ty: 560, fx: 15, fy: 2.8, fz: 3.6 } };

  const K = { root, W, house, site, photo, questions, ccards, vague, ctype, scope, drawing, split, items, calendar, strip, tokens, money, advTag, receipts,
    pipes, holds, torch, clip, diary, dphoto, bubble: bubbleSet, promise: promiseSet, change, sig, sample, delay, checklist, markers, cams,
    at: { ZT, B, SX, SYc, HY0, stepTop, HPX, HPY }, reset() { resets.forEach((f) => f()); } };
  K.reset();
  return K;
}
