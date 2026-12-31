// Y42 budget kit (Budget mistakes during construction). On the lifted 30×40 tile: a cream house that RISES STAGE BY STAGE (footings → plinth →
// columns + brick walls → slab with starter bars → plaster, windows, parapet) beside a 3D MONEY STACK of plain blank coin-discs and a glass GAUGE BAR
// that drains, and a glass CONTINGENCY JAR (teal liquid, blank tag "[margin: ask your engineer]", drops that flow to the house).
// Per-chapter props, all 3D slabs/objects: an ESTIMATE board on an easel (blank line items), a TOTAL card that splits open, five items (wall segment,
// tank, meter box, door, fan), an "included / not included" card, a rolled drawing; four SURPRISE cards; a STAGE STRIP of five floor tiles with
// inspection lamps, payment tokens, a "held for defects" card and a receipt stack; three speech bubbles, a FINAL BILL card, a CHANGE NOTE card between
// two signature pads + a folder; a LEDGER with blank rows, bills/slips, planned-vs-spent bar pairs, leaking coins; five mini markers; a checklist board.
// NO amounts, currency figures, rates, percentages or statistics anywhere. Every set(...) is a pure function; call reset() once per frame.
//
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the plot top (tile top = −1.22).
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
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

export function buildBudget(W) {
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

  // =============== MONEY STACK + GAUGE BAR ===============
  const MX = 19.6, MY = 20.5, ND = 22, DT = 0.36, DG = 0.4;
  const coinM = std('#E9C46A', { roughness: 0.45, metalness: 0.35 }); const coinEdge = std('#C99A3E', { roughness: 0.5, metalness: 0.35 });
  const coinGeo = new THREE.CylinderGeometry(1.5, 1.5, DT, 40); const discs = [];
  const stackG = add(new THREE.Group()); stackG.position.copy(P(MX, MY, B));
  for (let i = 0; i < ND; i++) { const d = new THREE.Mesh(coinGeo, [coinEdge, coinM, coinM]); const j = Math.sin(i * 2.3) * 0.12, k2 = Math.cos(i * 1.7) * 0.12; d.position.set(j, i * DG + DT / 2 + 0.01, k2); d.castShadow = d.receiveShadow = true; stackG.add(d); discs.push(d); }
  const gaugeG = add(new THREE.Group()); gaugeG.position.copy(P(MX + 3.3, MY, B)); const GH = ND * DG;
  const tubeM = new THREE.MeshStandardMaterial({ color: '#CFE3F2', roughness: 0.1, transparent: true, opacity: 0.22, depthWrite: false });
  { const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, GH, 28, 1, true), tubeM); tube.position.y = GH / 2 + 0.35; tube.renderOrder = 3; gaugeG.add(tube);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.35, 28), std('#5F6F86', { roughness: 0.6 })); cap.position.y = 0.175; cap.castShadow = true; gaugeG.add(cap);
    const top = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.08, 8, 28), std('#5F6F86')); top.rotation.x = Math.PI / 2; top.position.y = GH + 0.35; gaugeG.add(top); }
  const GOLD = new THREE.Color('#E9B44A'); const fillM = std('#E9B44A', { roughness: 0.4, emissive: new THREE.Color('#E9B44A'), emissiveIntensity: 0.3 });
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1, 24), fillM); gaugeG.add(fill);
  let mLevel = 1;
  const money = { at: [MX, MY, 0], gauge: [MX + 3.3, MY, 0], top: () => [MX, MY, B + Math.max(1, mLevel * ND) * DG + 0.8], gaugeTop: () => [MX + 3.3, MY, B + 0.35 + GH * mLevel + 0.4],
    set(level = 1, tone = null, k = 0, gauge = null, a = 1) { a = clamp(a); stackG.visible = gaugeG.visible = a > 0.01; stackG.scale.setScalar(Math.max(0.001, backOut(a))); gaugeG.scale.setScalar(Math.max(0.001, backOut(a)));
      mLevel = clamp(level); const n = mLevel * ND; discs.forEach((d, i) => { const v = clamp(n - i); d.visible = v > 0.02; d.scale.set(1, Math.max(0.02, v), 1); });
      const c = toneC(tone); coinM.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.35 * clamp(k) : 0);
      const gl = clamp(gauge ?? level); fill.visible = gl > 0.01; fill.scale.y = Math.max(0.001, GH * gl); fill.position.y = 0.35 + GH * gl / 2;
      fillM.color.copy(GOLD); if (c) fillM.color.lerp(c, clamp(k)); fillM.emissive.copy(fillM.color); } };
  R(() => money.set(1, null, 0, null, 0));
  // leaking coins: fly out of the stack in many directions and land scattered on the tile
  const leakG = add(new THREE.Group()); const leakM = std('#E9C46A', { roughness: 0.45, metalness: 0.35, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
  const smallCoin = new THREE.CylinderGeometry(0.55, 0.55, 0.16, 24);
  const leaks = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(smallCoin, leakM); m.castShadow = true; leakG.add(m); const a = i / 12 * Math.PI * 2 + 0.3, r = 4.5 + (i % 3) * 1.6;
    return { m, a: P(MX, MY, B + 4 + (i % 4) * 1.2), b: P(MX + Math.cos(a) * r, MY + Math.sin(a) * r * 0.8, B + 0.09), d: (i % 6) * 0.08 }; });
  const leak = { set(p) { leakG.visible = p > 0.005; leaks.forEach((L) => { const q = clamp((p - L.d) / 0.5); L.m.visible = q > 0.01; const pos = L.a.clone().lerp(L.b, q); pos.y += Math.sin(Math.PI * q) * 3; L.m.position.copy(pos); L.m.rotation.set(q * 6, 0, q * 4 * (1 - q)); }); } };
  R(() => leak.set(0));

  // =============== CONTINGENCY JAR ===============
  const JX = 26.4, JY = 20.5, JR = 1.35, JH = 3.8;
  const jarG = add(new THREE.Group()); jarG.position.copy(P(JX, JY, B));
  const jarGlass = new THREE.MeshStandardMaterial({ color: '#D8ECF6', roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide });
  { const g = new THREE.Mesh(new THREE.CylinderGeometry(JR, JR, JH, 40, 1, true), jarGlass); g.position.y = JH / 2 + 0.25; g.renderOrder = 3; jarG.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(JR + 0.12, JR + 0.15, 0.25, 40), std('#5F6F86', { roughness: 0.6 })); base.position.y = 0.125; base.castShadow = true; jarG.add(base); }
  const rimM = std('#BFD6E4', { roughness: 0.3, emissive: new THREE.Color('#000000') }); const rim = new THREE.Mesh(new THREE.TorusGeometry(JR, 0.1, 10, 40), rimM); rim.rotation.x = Math.PI / 2; rim.position.y = JH + 0.25; jarG.add(rim);
  const liqM = std('#3CC2B4', { roughness: 0.2, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35, transparent: true, opacity: 0.88 });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(JR - 0.1, JR - 0.1, 1, 40), liqM); jarG.add(liq);
  const glowM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const glow = new THREE.Mesh(new THREE.TorusGeometry(JR + 0.35, 0.09, 8, 48), glowM); glow.rotation.x = Math.PI / 2; glowM.side = THREE.DoubleSide; jarG.add(glow);
  // blank tag on a little stand in front of the jar
  const tagC = canvasTex(520, 200, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#1F7F77'; inter(x, 30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CONTINGENCY', w / 2, 52); x.fillStyle = INKC; corm(x, 44, 'italic '); x.fillText('[margin: ask your engineer]', w / 2, 132); });
  const tagG = new THREE.Group(); jarG.add(tagG); tagG.position.set(0, 0, JR + 0.9); tagG.rotation.x = -0.25;
  { const st = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.18), std('#5F6F86')); st.position.set(0, 0.45, -0.1); tagG.add(st); const back = rbox(tagG, 2.9, 1.15, 0.14, 0.04, std('#D6CCBE')); back.position.set(0, 1.25, 0);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 1.06), new THREE.MeshStandardMaterial(decal({ map: tagC.t, roughness: 0.8 }))); f.position.set(0, 1.25, 0.07 + 0.04); tagG.add(f); }
  // drops that flow from the jar to a target point (an arc of small teal discs)
  const dropG = add(new THREE.Group()); const dropM = std('#3CC2B4', { roughness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 });
  const drops = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), dropM); m.castShadow = true; dropG.add(m); return m; });
  let jarFill = 0;
  const jar = { at: [JX, JY, 0], top: () => [JX, JY, B + 0.25 + JH + 0.6], mid: () => [JX, JY, B + 0.25 + Math.max(0.3, (JH - 0.2) * jarFill) * 0.5], tag: [JX, JY - JR - 0.9, B + 1.9],
    set(a = 1, fillK = 0, empty = 0, glowK = 0, tagA = 0) { a = clamp(a); jarG.visible = a > 0.01; jarG.scale.setScalar(Math.max(0.001, backOut(a))); jarFill = clamp(fillK);
      liq.visible = jarFill > 0.01; liq.scale.y = Math.max(0.001, (JH - 0.2) * jarFill); liq.position.y = 0.26 + (JH - 0.2) * jarFill / 2;
      rimM.emissive.copy(cRED).multiplyScalar(0.8 * clamp(empty)); rimM.color.set('#BFD6E4').lerp(cRED, clamp(empty)); jarGlass.color.set('#D8ECF6').lerp(cRED, 0.5 * clamp(empty)); jarGlass.opacity = 0.25 + 0.12 * clamp(empty);
      glow.visible = glowK > 0.01; glowM.opacity = 0.9 * clamp(glowK); glow.position.y = JH * 0.6; tagG.visible = tagA > 0.01; tagG.scale.setScalar(Math.max(0.001, backOut(tagA))); },
    flow(k = 0, to = [8.5, HY0 - 0.5, 8]) { dropG.visible = k > 0.001 && k < 0.999; if (!dropG.visible) return; const A = P(JX, JY, B + JH + 0.6), Bp = P(...to), M = A.clone().lerp(Bp, 0.5); M.y += 6;
      const cv = new THREE.QuadraticBezierCurve3(A, M, Bp); drops.forEach((d, i) => { const q = k * 1.6 - i * 0.12; d.visible = q > 0 && q < 1; if (d.visible) d.position.copy(cv.getPoint(q)); }); } };
  R(() => { jar.set(0); jar.flow(0); });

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

  // ---- estimate board (easel) with blank line items
  const ITEMS = ['compound wall', 'sump + overhead tank', 'water + power connections', 'approvals + fees', 'doors + windows', 'kitchen + wardrobes', 'fans + lights'];
  const estimate = board(15, 3.2, 0, 8.4, 5.8, 1.5, (x, w, h, o = {}) => { const n = o.n || 0, gaps = o.gaps || 0, qty = o.qty || 0, single = o.single || 0;
    header(x, w, 'ESTIMATE', NAVY, 104, 46); const top = 150, rh = (h - top - 40) / 7.6;
    x.textBaseline = 'middle'; inter(x, 22, 800); x.fillStyle = '#8A847C'; x.textAlign = 'left'; x.fillText('ITEM', 40, top - 18); x.textAlign = 'center';
    x.fillStyle = qty > 0 ? ORANGE : '#8A847C'; x.fillText('QTY · FROM DRAWING', w * 0.68, top - 18); x.fillStyle = '#8A847C'; x.fillText('AMOUNT', w * 0.9, top - 18);
    if (qty > 0) { x.strokeStyle = ORANGE; x.lineWidth = 6; x.strokeRect(w * 0.56, top - 40, w * 0.24, h - top + 10); }
    if (single > 0) { x.fillStyle = '#E2D8C8'; for (let i = 0; i < 7; i++) x.fillRect(40, top + 20 + (i + 0.5) * rh + 26, w - 80, 2); return; }
    ITEMS.forEach((s, i) => { const y = top + 20 + (i + 0.5) * rh; const on = clamp(n - i);
      if (on > 0) { x.globalAlpha = 0.3 + 0.7 * on; x.fillStyle = INKC; fit(x, s, w * 0.5, 46); x.textAlign = 'left'; x.fillText(s, 40, y); x.fillStyle = '#9A938A'; x.fillRect(40, y + 26, w - 80, 2);
        x.fillStyle = '#8A847C'; corm(x, 40); x.textAlign = 'center'; x.fillText('—', w * 0.68, y); x.fillText('—', w * 0.9, y); x.globalAlpha = 1; }
      else if (gaps > 0) { x.globalAlpha = clamp(gaps); x.strokeStyle = RED; x.lineWidth = 4; x.setLineDash([14, 10]); x.strokeRect(36, y - rh * 0.38, w - 72, rh * 0.76); x.setLineDash([]);
        x.fillStyle = RED; inter(x, 24, 800); x.textAlign = 'left'; x.fillText('MISSING?', 56, y); x.globalAlpha = 1; } }); }, { easel: true });
  // the TOTAL card in front of the board: one big slab that splits open (two halves swing apart, red)
  const totC = canvasTex(1000, 420, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = NAVY; x.fillRect(0, 0, w, 96); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TOTAL', w / 2, 50);
    x.fillStyle = INKC; corm(x, 76); x.fillText('rate × area', w / 2, 190); x.fillStyle = '#9A938A'; x.fillRect(120, 280, w - 240, 4); corm(x, 70); x.fillStyle = '#8A847C'; x.fillText('— — —', w / 2, 340); });
  const totalG = add(new THREE.Group()); const halves = [0, 1].map((i) => { const piv = new THREE.Group(); totalG.add(piv); const tw = 3.2, th = 2.7;
    piv.position.set(i ? 3.2 : -3.2, 0, 0); const slab = rbox(piv, tw, th, 0.2, 0.06, std('#D6CCBE', { roughness: 0.7, emissive: new THREE.Color('#000000') })); slab.position.set(i ? -tw / 2 : tw / 2, 0, 0);
    const tex = totC.t.clone(); tex.needsUpdate = true; tex.repeat.set(0.5, 1); tex.offset.set(i ? 0.5 : 0, 0); const fm = new THREE.MeshStandardMaterial(decal({ map: tex, roughness: 0.8, emissive: new THREE.Color('#000000') }));
    const f = new THREE.Mesh(new THREE.PlaneGeometry(tw - 0.12, th - 0.12), fm); f.position.set(i ? -tw / 2 : tw / 2, 0, 0.1 + 0.05); piv.add(f); return { piv, slab, fm }; });
  const total = { at: [15, 1.4, B + 5.2], set(p = 0, split = 0, red = 0) { p = clamp(p); totalG.visible = p > 0.01; totalG.position.copy(P(15, 1.3, B + 5.0 + 4 * (1 - easeOut(p)))); totalG.scale.setScalar(Math.max(0.001, 0.7 + 0.3 * backOut(p)));
    const s = ease(split); halves.forEach((h, i) => { h.piv.rotation.y = (i ? 1 : -1) * 1.15 * s; h.piv.position.x = (i ? 1 : -1) * (3.2 + 1.6 * s); h.fm.emissive.copy(cRED).multiplyScalar(0.3 * clamp(red)); h.slab.material.emissive.copy(cRED).multiplyScalar(0.5 * clamp(red)); }); } };
  R(() => total.set(0));
  // five items that drop in front of the board: wall segment · tank · meter box · door · fan
  const itemsG = []; const IX = [11.4, 13.2, 15, 16.8, 18.6];
  { const mk = () => { const g = add(new THREE.Group()); itemsG.push(g); return g; };
    const pad = (g) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.8, 0.12, 24), std('#5F6F86', { roughness: 0.6 })); p.position.y = 0.06; p.receiveShadow = true; g.add(p); };
    let g = mk(); pad(g); { const m = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 0.45), brickMat(2, 1.2)); m.position.y = 0.53; m.castShadow = true; g.add(m); }
    g = mk(); pad(g); { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.0, 24), std('#3E5F8A', { roughness: 0.5 })); m.position.y = 0.63; m.castShadow = true; g.add(m); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 20), std('#2C4566')); l.position.y = 1.18; g.add(l); }
    g = mk(); pad(g); { const m = new THREE.Mesh(new RoundedBoxGeometry(0.8, 1.0, 0.35, 3, 0.06), std('#C9D2DC', { roughness: 0.5 })); m.position.y = 0.63; m.castShadow = true; g.add(m);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), std('#FFFFFF', decal({ emissive: new THREE.Color('#FFFFFF'), emissiveIntensity: 0.2 }))); d.position.set(0, 0.72, 0.18 + 0.04); g.add(d); }
    g = mk(); pad(g); { const fr = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.42, 0.14), frameM); fr.position.y = 0.83; fr.castShadow = true; g.add(fr); const dd = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.3, 0.1), doorM); dd.position.set(0, 0.8, 0.07); g.add(dd);
      const kn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), std('#E9C46A', { metalness: 0.6 })); kn.position.set(0.2, 0.8, 0.15); g.add(kn); }
    g = mk(); pad(g); { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 8), std('#5F6F86')); st.position.y = 0.42; g.add(st); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 16), std('#F1E4D0')); hub.position.y = 0.75; g.add(hub);
      for (let i = 0; i < 3; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 0.2), std('#F1E4D0')); const a = i * Math.PI * 2 / 3; bl.position.set(Math.cos(a) * 0.5, 0.74, Math.sin(a) * 0.5); bl.rotation.y = -a; bl.castShadow = true; g.add(bl); } } }
  const items = { at: IX.map((x) => [x, 0.2, B + 1.4]), set(ks) { itemsG.forEach((g, i) => { const k = clamp(ks[i] || 0); g.visible = k > 0.01; g.position.copy(P(IX[i], 0.2, B + 6 * (1 - easeOut(k)))); g.scale.setScalar(1.25 * Math.max(0.001, 0.6 + 0.4 * backOut(k))); g.rotation.y = 0.3 * (1 - k); }); } };
  R(() => items.set([]));
  // included / not included split card
  const split = board(24.4, 4.4, -0.38, 4.8, 3.8, 0.9, (x, w, h, n = 0) => { header(x, w, 'IN WRITING', '#1F7F77', 92, 40);
    x.fillStyle = '#1F7F77'; inter(x, 24); x.textAlign = 'center'; x.fillText('INCLUDED', w * 0.27, 135); x.fillStyle = '#8A847C'; x.fillText('NOT INCLUDED', w * 0.74, 135);
    x.fillStyle = '#D6CCBE'; x.fillRect(w / 2 - 2, 115, 4, h - 140);
    for (let i = 0; i < 4; i++) { const y = 195 + i * 56, on = clamp(n * 4 - i); if (on <= 0) continue; x.globalAlpha = on; tickPath(x, 50, y, 0.8, TEAL, 8); x.fillStyle = '#9A938A'; x.fillRect(84, y + 4, w * 0.36, 3);
      crossPath(x, w / 2 + 44, y, 0.7, '#A79C92', 6); x.fillRect(w / 2 + 76, y + 4, w * 0.34, 3); x.globalAlpha = 1; } });
  // rolled drawing: generic plan lines, unrolls (set(p, ux))
  const drawing = board(6.0, 4.4, 0.38, 4.6, 3.3, 0.9, (x, w, h) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5D8A'; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('DRAWING', 34, 48); x.lineWidth = 6; x.strokeRect(w * 0.12, h * 0.25, w * 0.76, h * 0.62);
    [[0.5, 0.25, 0.5, 0.87], [0.12, 0.55, 0.5, 0.55], [0.5, 0.62, 0.88, 0.62]].forEach(([a, b2, c, d]) => { x.beginPath(); x.moveTo(w * a, h * b2); x.lineTo(w * c, h * d); x.stroke(); });
    x.fillStyle = '#2F5D8A'; [[0.12, 0.25], [0.5, 0.25], [0.88, 0.25], [0.12, 0.87], [0.5, 0.87], [0.88, 0.87]].forEach(([a, b2]) => x.fillRect(w * a - 8, h * b2 - 8, 16, 16)); });
  drawing.redraw('d');

  // =============== SURPRISE CARDS (ch2) ===============
  const SURP = [['deeper foundation', 0], ['prices rise', 1], ['rain stops work', 2], ['pipe moved', 3]];
  const surpIcon = (k) => (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = RED; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
    const cx = w / 2, cy = h * 0.42; x.lineCap = 'round'; x.lineJoin = 'round';
    if (k === 0) { [['#A67A4E', 0], ['#C9A46E', 1], ['#7A5636', 2]].forEach(([c, i]) => { x.fillStyle = c; x.fillRect(cx - 50, cy - 90 + i * 60, 100, 56); }); x.strokeStyle = RED; x.lineWidth = 8; x.beginPath(); x.moveTo(cx + 90, cy - 70); x.lineTo(cx + 90, cy + 80); x.stroke(); x.fillStyle = RED; x.beginPath(); x.moveTo(cx + 70, cy + 70); x.lineTo(cx + 110, cy + 70); x.lineTo(cx + 90, cy + 100); x.fill(); }
    if (k === 1) { x.strokeStyle = RED; x.lineWidth = 16; x.beginPath(); x.moveTo(cx - 110, cy + 70); x.lineTo(cx - 40, cy + 10); x.lineTo(cx + 10, cy + 40); x.lineTo(cx + 100, cy - 60); x.stroke(); x.fillStyle = RED; x.beginPath(); x.moveTo(cx + 120, cy - 85); x.lineTo(cx + 60, cy - 70); x.lineTo(cx + 108, cy - 25); x.fill(); }
    if (k === 2) { x.fillStyle = '#8FA3BC'; [[-50, 0, 52], [10, -25, 64], [65, 5, 48], [0, 20, 60]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(cx + dx, cy + dy - 20, r, 0, 7); x.fill(); }); x.strokeStyle = '#3A6EA8'; x.lineWidth = 8; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(cx - 80 + i * 40, cy + 60); x.lineTo(cx - 92 + i * 40, cy + 100); x.stroke(); } }
    if (k === 3) { x.strokeStyle = '#8FA3BC'; x.lineWidth = 22; x.setLineDash([18, 14]); x.beginPath(); x.moveTo(cx - 110, cy + 50); x.lineTo(cx + 110, cy + 50); x.stroke(); x.setLineDash([]); x.strokeStyle = '#3E5F8A'; x.beginPath(); x.moveTo(cx - 110, cy - 50); x.lineTo(cx + 110, cy - 50); x.stroke();
      x.strokeStyle = RED; x.lineWidth = 8; x.beginPath(); x.moveTo(cx, cy + 32); x.lineTo(cx, cy - 26); x.stroke(); x.fillStyle = RED; x.beginPath(); x.moveTo(cx - 18, cy - 20); x.lineTo(cx + 18, cy - 20); x.lineTo(cx, cy - 40); x.fill(); }
    x.fillStyle = INKC; fit(x, SURP[k][0], w - 40, 52); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(SURP[k][0], w / 2, h * 0.84); };
  const SPOS = [[4.6, 12.4], [7.4, 12.0], [10.2, 12.4], [13.0, 12.0]];
  const surprises = SURP.map((s, i) => { const b = board(SPOS[i][0], SPOS[i][1], [0.12, 0.04, -0.04, -0.12][i], 2.6, 2.6, 0, surpIcon(i), { z: B + 6.4 + (i % 2) * 1.2, frame: '#F3C7BF' }); b.redraw('s' + i); return b; });

  // =============== STAGE STRIP + TOKENS (ch3) ===============
  const STG = ['foundation', 'plinth', 'walls', 'slab', 'finishing'], SX = [6.3, 11.0, 15.7, 20.4, 25.1], SY0 = 4.0, SY1 = 7.4, SYc = 5.7;
  const stripG = add(new THREE.Group()); const stTiles = STG.map((s, i) => { const m = std('#5F6F86', { roughness: 0.7, emissive: new THREE.Color('#000000') }); const tile = box(stripG, SX[i] - 2.1, SX[i] + 2.1, SY0, SY1, B, B + 0.3, m);
    const lc = canvasTex(420, 120, (x, w, h) => { x.fillStyle = '#FFFFFF'; inter(x, 50); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.toUpperCase(), w / 2, h / 2 + 4); });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.03), new THREE.MeshBasicMaterial(decal({ map: lc.t, transparent: true, depthWrite: false, toneMapped: false }))); lab.rotation.x = -Math.PI / 2; lab.position.copy(P(SX[i], SY0 + 1.0, B + 0.3 + 0.04)); stripG.add(lab);
    const post = box(stripG, SX[i] + 1.25, SX[i] + 1.45, SY1 - 0.6, SY1 - 0.4, B + 0.31, B + 2.1, std('#3D4A5E'));
    const lm = std('#9AA5B4', { roughness: 0.3, emissive: new THREE.Color('#000000') }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12), lm); lamp.position.copy(P(SX[i] + 1.35, SY1 - 0.5, B + 2.45)); lamp.castShadow = true; stripG.add(lamp);
    return { m, lm, post, lamp }; });
  const startPad = box(stripG, 0.0, 2.6, SY0 + 0.3, SY1 - 0.3, B, B + 0.2, std('#2C3B52', { roughness: 0.7 }));
  const strip = { centres: SX.map((x) => [x, SYc, B + 0.3]), lamp: (i) => [SX[i] + 1.35, SY1 - 0.5, B + 2.9], pad: [1.3, SYc, B + 0.2],
    set(a = 1, teal = [], lamps = []) { a = clamp(a); stripG.visible = a > 0.01; stripG.scale.set(1, Math.max(0.001, easeOut(a)), 1);
      stTiles.forEach((s, i) => { const k = clamp(teal[i] || 0), l = clamp(lamps[i] || 0); s.m.color.set('#5F6F86').lerp(cTEAL, k); s.m.emissive.copy(cTEAL).multiplyScalar(0.25 * k);
        s.lm.color.set('#9AA5B4').lerp(cTEAL, l); s.lm.emissive.copy(cTEAL).multiplyScalar(1.1 * l); s.lamp.scale.setScalar(1 + 0.25 * Math.sin(Math.PI * clamp(l * 1.0))); }); } };
  R(() => strip.set(0));
  const tokM = std('#E9C46A', { roughness: 0.45, metalness: 0.35, emissive: new THREE.Color('#000000') }); const tokGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.26, 32);
  const toks = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(tokGeo, tokM.clone()); m.castShadow = true; add(m); return m; });
  // each token: [x, y, stackIndex, tone, k, hop] — stackIndex = height in the pile; hop = arc while moving
  const tokens = { set(list = []) { toks.forEach((m, i) => { const s = list[i]; m.visible = !!s; if (!s) return; const [x, y, idx, tone, k = 1, hop = 0] = s; const zb = x < 2.8 ? B + 0.2 : B + 0.3;
    m.position.copy(P(x, y, zb + 0.14 + idx * 0.29 + Math.sin(Math.PI * clamp(hop)) * 1.6)); const c = toneC(tone); m.material.color.set('#E9C46A'); if (c) m.material.color.lerp(c, 0.7 * clamp(k)); m.material.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.5 * clamp(k) : 0); }); } };
  R(() => tokens.set([]));
  const held = board(1.3, 8.3, 0.2, 2.6, 1.6, 1.4, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#1F7F77'; x.fillRect(w / 2 - 24, 30, 48, 40); x.strokeStyle = '#1F7F77'; x.lineWidth = 8; x.beginPath(); x.arc(w / 2, 32, 17, Math.PI, 0); x.stroke();
    x.fillStyle = INKC; fit(x, 'held for defects', w - 30, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('held for defects', w / 2, 120); });
  held.redraw('h');
  const recG = add(new THREE.Group()); const recM = std('#F7F2E8', { roughness: 0.8 }); const recs = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 1.2), recM); m.castShadow = m.receiveShadow = true; m.rotation.y = Math.sin(i * 2.1) * 0.15; recG.add(m); return m; });
  const receipts = { at: [28.6, 5.4, B + 1], set(n = 0) { recG.visible = n > 0.01; recs.forEach((m, i) => { const k = clamp(n - i); m.visible = k > 0.01; m.position.copy(P(28.6, 5.4, B + 0.05 + i * 0.1 + 2.5 * (1 - easeOut(k)))); }); } };
  R(() => receipts.set(0));

  // =============== CHANGES (ch4): speech bubbles, final bill, change note, signature pads, folder ===============
  const BUB = ['bigger room?', 'add a balcony', 'better tiles here'];
  const bubbles = BUB.map((s, i) => { const c = canvasTex(640, 300, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.strokeStyle = '#D6CCBE'; x.lineWidth = 8; x.beginPath(); x.roundRect(10, 10, w - 20, h - 80, 60); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(w * 0.3, h - 74); x.lineTo(w * 0.26, h - 12); x.lineTo(w * 0.42, h - 74); x.closePath(); x.fill(); x.fillStyle = INKC; fit(x, s, w - 90, 76); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, (h - 70) / 2 + 6); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 3.375), new THREE.MeshBasicMaterial({ map: c.t, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); m.renderOrder = 4; add(m);
    const at = [[3.8, 13.6, 16.6], [9.6, 13.0, 21.0], [15.4, 13.6, 17.4]][i]; m.position.copy(P(...at)); return { m, at }; });
  const bubble = { at: (i) => bubbles[i].at, set(ks = []) { bubbles.forEach((b, i) => { const k = clamp(ks[i] || 0); b.m.visible = k > 0.01; b.m.scale.setScalar(Math.max(0.001, backOut(k))); }); } };
  R(() => bubble.set([]));
  const bill = board(15, 2.6, 0, 6.2, 7.6, 0, (x, w, h) => { header(x, w, 'FINAL BILL', '#7A2A20', 110, 50); for (let i = 0; i < 11; i++) { const y = 170 + i * 52; x.fillStyle = '#9A938A'; x.fillRect(40, y, w * 0.55, 3); x.fillRect(w * 0.72, y, w * 0.2, 3); }
    x.fillStyle = INKC; inter(x, 34); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('TOTAL', 40, h - 70); x.fillStyle = RED; x.fillRect(w * 0.5, h - 44, w * 0.42, 8); corm(x, 66); x.textAlign = 'right'; x.fillText('?', w - 60, h - 80); }, { z: B + 0.004, frame: '#E3B9B0' });
  bill.redraw('b');
  const CH = [['what', 'room · balcony · tiles'], ['cost', ''], ['time', '']];
  const change = board(15, 3.0, 0, 6.2, 4.6, 1.0, (x, w, h, t1 = 0, t2 = 0) => { header(x, w, 'CHANGE NOTE', '#1F7F77', 100, 46);
    CH.forEach(([k, v], i) => { const y = 160 + i * 74; x.fillStyle = '#6E6A64'; inter(x, 28); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(k.toUpperCase(), 40, y); x.fillStyle = '#9A938A'; x.fillRect(170, y + 22, w - 210, 3);
      x.fillStyle = '#8A847C'; corm(x, 40); x.textAlign = 'center'; x.fillText('—', (170 + w - 40) / 2, y); });
    [['owner', t1, 0.08], ['contractor', t2, 0.56]].forEach(([s, k, u]) => { const xx = w * u, y = h - 70; x.fillStyle = INKC; x.fillRect(xx, y, w * 0.34, 4); x.fillStyle = '#8A847C'; inter(x, 22, 700); x.textAlign = 'left'; x.fillText(s.toUpperCase(), xx, y + 32);
      if (k > 0) { x.globalAlpha = clamp(k); tickPath(x, xx + w * 0.17, y - 30, 1.3, TEAL, 12); x.globalAlpha = 1; } }); });
  // two signature pads (pen + line) either side of the card
  const sigG = add(new THREE.Group()); [9.2, 20.8].forEach((x0) => { box(sigG, x0 - 1.3, x0 + 1.3, 2.2, 4.0, B, B + 0.16, std('#2C3B52')); box(sigG, x0 - 1.0, x0 + 1.0, 2.9, 3.1, B + 0.16 + 0.003, B + 0.21, std('#F1E4D0'), false);
    const pen = bar(sigG, [x0 + 0.2, 3.4, B + 0.5], [x0 + 1.1, 2.8, B + 0.25], 0.09, std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.2 })); });
  const sig = { at: [[9.2, 3, B + 0.6], [20.8, 3, B + 0.6]], set(a) { sigG.visible = a > 0.01; sigG.scale.set(1, Math.max(0.001, easeOut(a)), 1); } };
  R(() => sig.set(0));
  const folderG = add(new THREE.Group()); const folderM = std('#E2C79C', { roughness: 0.8 }); { const back = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.4, 0.14, 2, 0.04), folderM); back.position.set(0, 1.2, -0.12); back.castShadow = true; folderG.add(back);
    const frontF = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.7, 0.14, 2, 0.04), std('#D4B582')); frontF.position.set(0, 0.85, 0.32); frontF.castShadow = true; folderG.add(frontF);
    const bot = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 0.6), folderM); bot.position.set(0, 0.06, 0.1); folderG.add(bot);
    for (let i = 0; i < 3; i++) { const sh = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.9, 0.04), std('#FBF6EE')); sh.position.set(0, 1.05 + i * 0.05, 0.02 + i * 0.08); folderG.add(sh); } }
  const folder = { at: [25.4, 4.2, B + 3], set(a) { a = clamp(a); folderG.visible = a > 0.01; folderG.position.copy(P(25.4, 4.2, B)); folderG.rotation.y = -0.35; folderG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => folder.set(0));

  // =============== LEDGER + BARS (ch5) ===============
  const ledger = board(12.6, 3.0, 0.12, 7.4, 4.6, 0.9, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#E7DCCB'; x.fillRect(w / 2 - 6, 0, 12, h);
    x.fillStyle = NAVY; inter(x, 30); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('TRACKER', 30, 40);
    const cols = [['DATE', 0.04], ['FOR', 0.25], ['PAID TO', 0.55], ['HOW', 0.8]]; inter(x, 22, 800); x.fillStyle = '#8A847C'; cols.forEach(([s, u]) => x.fillText(s, w * u, 92)); x.fillStyle = '#C9BBA8'; x.fillRect(20, 112, w - 40, 3);
    for (let i = 0; i < 7; i++) { const y = 150 + i * 46, k = clamp(n - i); x.fillStyle = '#E2D8C8'; x.fillRect(20, y + 18, w - 40, 2); if (k <= 0) continue; x.globalAlpha = k; x.fillStyle = '#6E6A64';
      cols.forEach(([, u], j) => x.fillRect(w * u, y - 4, [w * 0.13, w * 0.22, w * 0.18, w * 0.12][j] * (0.6 + 0.4 * Math.abs(Math.sin(i * 3 + j))), 9)); x.globalAlpha = 1; } }, { tilt: -0.42 });
  const slipG = add(new THREE.Group()); const slips = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.7, 0.05), std(i === 1 ? '#F3E7C9' : '#FBF6EE')); m.castShadow = true; slipG.add(m);
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.14), std('#5F6F86', { metalness: 0.5, roughness: 0.4 })); clip.position.set(0, 0.8, 0.06); m.add(clip); return m; });
  const slip = { at: [16.9, 2.9, B + 4.5], set(p) { slipG.visible = p > 0.01; slips.forEach((m, i) => { const k = easeOut(clamp(p * 1.6 - i * 0.3)); m.visible = k > 0.01;
    const A = P(26, -3, B + 8), Bp = P(16.75 + i * 0.18, 3.0 - 0.12 - i * 0.02, B + 0.9 + 3.3 - i * 0.05); m.position.copy(A.clone().lerp(Bp, k)); m.rotation.set(-0.42 * k, 0.12 + (1 - k) * 2, (i - 1) * 0.12); }); } };
  R(() => slip.set(0));
  const BPL = [2.0, 2.8, 3.6, 3.2, 2.5], BX0 = 20.0; const barsG = add(new THREE.Group());
  box(barsG, BX0 - 0.8, BX0 + 5 * 1.75 + 0.2, 2.2, 4.6, B, B + 0.14, std('#2C3B52'));
  const planM = new THREE.MeshStandardMaterial({ color: '#F1E4D0', transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.6 });
  const bars = BPL.map((hp, i) => { const x = BX0 + i * 1.75; const pl = box(barsG, x - 0.38, x + 0.18, 3.0, 3.8, B + 0.143, B + 0.143 + hp, planM, false);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(pl.geometry), new THREE.LineBasicMaterial({ color: '#F1E4D0' })); pl.add(edges);
    const sm = std('#E9C46A', { roughness: 0.5, metalness: 0.2, emissive: new THREE.Color('#000000') }); const sp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.8), sm); sp.castShadow = true; barsG.add(sp);
    const line = box(barsG, x + 0.22, x + 0.98, 2.92, 3.0, B + 0.143 + hp - 0.025, B + 0.143 + hp + 0.025, new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false }), false);
    return { x, hp, sp, sm, line }; });
  const barSet = { top: (i) => [BX0 + i * 1.75 + 0.3, 3.4, B + 0.15 + Math.max(BPL[i], 1) + 0.6], base: (i) => [BX0 + i * 1.75 + 0.1, 2.2, B + 0.15],
    set(a = 1, spent = [], tone = []) { a = clamp(a); barsG.visible = a > 0.01; barsG.scale.set(1, Math.max(0.001, easeOut(a)), 1);
      bars.forEach((b, i) => { const s = Math.max(0, spent[i] || 0); b.sp.visible = s > 0.01; const hh = Math.max(0.01, b.hp * s); b.sp.scale.y = hh; b.sp.position.copy(P(b.x + 0.6, 3.4, B + 0.143 + hh / 2));
        const tn = tone[i] || [null, 0]; const c = toneC(tn[0]); b.sm.color.set('#E9C46A'); if (c) b.sm.color.lerp(c, 0.75 * clamp(tn[1])); b.sm.emissive.copy(c || cBLACK).multiplyScalar(c ? 0.35 * clamp(tn[1]) : 0); }); } };
  R(() => barSet.set(0));

  // =============== CHECKLIST (close) ===============
  const HAB = ['complete estimate', 'contingency', 'stage payments', 'written changes', 'weekly tracking'];
  const checklist = board(15, 2.8, 0, 7.0, 5.6, 1.0, (x, w, h, n = 0) => { header(x, w, 'FIVE HABITS', NAVY, 112, 48);
    HAB.forEach((s, i) => { const y = 180 + i * 84; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(46, y - 26, 52, 52); const on = clamp(n - i); if (on > 0) { x.globalAlpha = on; tickPath(x, 70, y, 1.1, TEAL, 11); x.globalAlpha = 1; }
      x.fillStyle = on > 0 ? INKC : '#9A938A'; corm(x, 58); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 130, y + 2); }); });

  // =============== FIVE MINI MARKERS (opening) ===============
  const mkAt = [[6.5, 0.6], [10.75, 0.6], [15, 0.6], [19.25, 0.6], [23.5, 0.6]]; const mk = [];
  { const lines = canvasTex(256, 200, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = NAVY; x.fillRect(0, 0, w, 44); x.fillStyle = '#9A938A'; for (let i = 0; i < 5; i++) x.fillRect(20, 70 + i * 26, w - 40, 6); }).t;
    const g0 = new THREE.Group(); { const b0 = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.15, 0.1, 2, 0.03), std('#D6CCBE')); b0.position.y = 1.05; b0.rotation.x = -0.12; b0.castShadow = true; g0.add(b0);
      const f0 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), std('#FFFFFF', decal({ map: lines }))); f0.position.set(0, 1.05, 0.09); f0.rotation.x = -0.12; g0.add(f0);
      [-0.45, 0.45].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.08), std('#5F6F86')); l.position.set(dx, 0.45, -0.05); g0.add(l); }); } mk.push(g0);
    const g1 = new THREE.Group(); { const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.2, 24, 1, true), jarGlass); gl.position.y = 0.7; g1.add(gl); const lq = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.7, 24), liqM); lq.position.y = 0.45; g1.add(lq);
      const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.1, 24), std('#5F6F86')); bs.position.y = 0.05; g1.add(bs); } mk.push(g1);
    const g2 = new THREE.Group(); [0, 1, 2].forEach((i) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.8), std(i < 2 ? TEAL : '#5F6F86', { emissive: new THREE.Color(i < 2 ? TEAL : '#000000'), emissiveIntensity: 0.2 })); t.position.set(-0.7 + i * 0.7, 0.06, 0); t.castShadow = true; g2.add(t); });
      { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 18), coinM); c.position.set(0, 0.17, 0); g2.add(c); } mk.push(g2);
    const g3 = new THREE.Group(); { const c3 = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.9, 0.08, 2, 0.03), std('#FBF6EE')); c3.position.y = 0.75; c3.rotation.x = -0.15; c3.castShadow = true; g3.add(c3);
      [-0.3, 0.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.02), std(INKC)); l.position.set(dx, 0.48, 0.08); l.rotation.x = -0.15; g3.add(l); });
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), std('#5F6F86')); st.position.set(0, 0.2, -0.05); g3.add(st); } mk.push(g3);
    const g4 = new THREE.Group(); { [-1, 1].forEach((sd) => { const pg = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.95), std('#FBF6EE')); pg.position.set(sd * 0.37, 0.14, 0); pg.rotation.z = -sd * 0.12; pg.castShadow = true; g4.add(pg); });
      const cov = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 1.05), std('#2F5F92')); cov.position.y = 0.04; g4.add(cov); } mk.push(g4); }
  mk.forEach((g, i) => { g.position.copy(P(mkAt[i][0], mkAt[i][1], B)); g.scale.setScalar(2.0); add(g); });
  const markers = { at: mkAt.map(([x, y]) => [x, y, B + 3.2]), each(ks) { mk.forEach((g, i) => { const k = backOut(clamp(ks[i] || 0)); g.visible = k > 0.01; g.scale.setScalar(2.0 * Math.max(0.001, k)); }); } };
  R(() => markers.each([]));

  const cams = {
    wide: { s: 15, yaw: -0.35, pitch: 1.05, tx: 1060, ty: 600, fx: 15, fy: 18, fz: 3 },
    hero: { s: 23, yaw: -0.3, pitch: 1.1, tx: 1150, ty: 640, fx: 16, fy: 21, fz: 5 },
    house: { s: 30, yaw: -0.45, pitch: 1.12, tx: 1180, ty: 640, fx: 9, fy: 20, fz: 5.5 },
    money: { s: 40, yaw: -0.15, pitch: 1.12, tx: 1200, ty: 620, fx: 22, fy: 20.5, fz: 3.6 },
    jar: { s: 58, yaw: -0.5, pitch: 1.12, tx: 1300, ty: 640, fx: 26.6, fy: 20, fz: 1.8 },
    board: { s: 50, yaw: -0.08, pitch: 1.18, tx: 1200, ty: 560, fx: 15, fy: 2.6, fz: 3.4 },
    boards: { s: 34, yaw: -0.05, pitch: 1.15, tx: 1180, ty: 570, fx: 15, fy: 3.2, fz: 2.6 },
    strip: { s: 30, yaw: -0.22, pitch: 1.05, tx: 1130, ty: 620, fx: 15, fy: 10, fz: 2.5 },
    change: { s: 46, yaw: -0.05, pitch: 1.15, tx: 1200, ty: 580, fx: 15.5, fy: 3, fz: 2.4 },
    ledger: { s: 44, yaw: -0.12, pitch: 1.12, tx: 1180, ty: 600, fx: 15.5, fy: 3.2, fz: 2 },
    bars: { s: 58, yaw: 0.25, pitch: 1.12, tx: 1200, ty: 640, fx: 24, fy: 3.4, fz: 1.6 },
    markers: { s: 34, yaw: -0.05, pitch: 1.2, tx: 960, ty: 560, fx: 15, fy: 1, fz: 0.6 },
    checklist: { s: 46, yaw: -0.1, pitch: 1.15, tx: 1200, ty: 560, fx: 15, fy: 2.8, fz: 3.6 } };

  const K = { root, W, house, money, leak, jar, estimate, total, items, split, drawing, surprises, strip, tokens, held, receipts, bubble, bill, change, sig, folder,
    ledger, slip, bars: barSet, checklist, markers, cams, at: { ZT, B, SX, SYc, HY0, MX, MY, JX, JY }, reset() { resets.forEach((f) => f()); } };
  K.reset();
  return K;
}
