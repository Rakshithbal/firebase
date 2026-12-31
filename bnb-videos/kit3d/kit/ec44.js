// Y44 encumbrance-certificate kit (Encumbrance certificate online in Karnataka · Paper Trail). The 30×40 plot (orange outline) with a cream house at
// the back right; above it a floating TIMELINE RAIL with 3D transaction blocks clipped along it (key = sale, padlock = mortgage, open padlock = release,
// ribbon = gift; each block carries only its type word); a period sleeve (orange brackets) that slides along the rail; a RED "not shown" gap; four
// translucent GHOST blocks (unregistered agreement / papers with bank / court case / tax dues); an owner token that walks along the rail and ends as
// "SELLER"; a standing "ENCUMBRANCE CERTIFICATE · SAMPLE" board with blank table rows (date · document · parties · doc no.); a generic "official state
// portal" screen board (no logo, no URL, no real site) with four blank fields and a pay button; a sub-registrar counter block (no people) + teal dotted
// link; a magnifier; a stone survey marker that splits in two; a big padlock that opens; floating 3D cards (nil EC, mini EC, sale deed, land record,
// payment, "good sign, not a guarantee") and a rubber stamp ("ADVOCATE CHECK").
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No fees, times, years, form / section numbers, names, survey numbers, portals or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
//
// Coordinates: plan feet like guidance24.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — faces sit ≥ 0.05 ft proud of their bodies with polygonOffset; decals ≥ 0.04 ft up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYC = '#132B4D', PAPER = '#FBF6EE', INKC = '#2A2420';
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }

// ---- shared canvas painters
export const font = (x, s, w = 800, f = 'Inter') => (x.font = `${w} ${s}px ${f === 'Inter' ? 'Inter, Arial' : '"Cormorant", Georgia'}`);
export function sampleMark(x, w, h, y = h - 34, s = 26) { x.save(); font(x, s, 800); x.fillStyle = 'rgba(217,58,43,0.6)'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w / 2, y); x.restore(); }
export function blankLine(x, x0, x1, y, col = '#A89886', lw = 6) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); }
export function header(x, w, text, band = NAVYC, hb = 120, size = 54, fg = '#FFFFFF') { x.fillStyle = band; x.fillRect(0, 0, w, hb); font(x, size, 800); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, hb / 2 + 2); }
export function paper(x, w, h, edge = '#D9CDBE') { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = edge; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); }
export function tickMark(x, cx, cy, k, s = 1, col = TEAL) { if (k <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 14 * s; x.lineCap = 'round'; x.lineJoin = 'round'; const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1);
  x.beginPath(); x.moveTo(cx - 26 * s, cy); x.lineTo(cx - 26 * s + 22 * s * a, cy + 24 * s * a); if (b > 0) x.lineTo(cx - 4 * s + 46 * s * b, cy + 24 * s - 56 * s * b); x.stroke(); x.restore(); }
export function stampMark(x, cx, cy, a, text = 'ADVOCATE CHECK', col = TEAL, r = 120) { if (a <= 0) return; x.save(); x.globalAlpha = clamp(a); x.translate(cx, cy); x.rotate(-0.18); x.strokeStyle = col; x.lineWidth = 12;
  x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); x.lineWidth = 5; x.beginPath(); x.arc(0, 0, r - 18, 0, 7); x.stroke(); font(x, r * 0.24, 800); x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'middle';
  const ws = text.split(' '); ws.forEach((s, i) => x.fillText(s, 0, (i - (ws.length - 1) / 2) * r * 0.3)); x.restore(); }

export const TYPES = { sale: 'SALE', mortgage: 'MORTGAGE', release: 'RELEASE', gift: 'GIFT' };
const TYPECOL = { sale: '#2F5F92', mortgage: '#5A3F8C', release: '#2F7F6E', gift: '#8A5A2E' };

export function buildEC(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- plot outline + soft sand fill (as guidance24.js)
  const plotG = add(new THREE.Group());
  const fillM = new THREE.MeshBasicMaterial(decal({ color: '#F6D7B4', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(29.2, 39.2), fillM); fill.rotation.x = -Math.PI / 2; fill.position.copy(P(15, 20, 0.04)); plotG.add(fill);
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const edges = [[0.4, 29.6, 0.4, 0.4], [29.6, 29.6, 0.4, 39.6], [29.6, 0.4, 39.6, 39.6], [0.4, 0.4, 39.6, 0.4]].map(([x0, x1, y0, y1]) => {
    const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.22), edgeM); m.userData = { x0, y0, x1, y1, len }; plotG.add(m); return m; });
  const plot = { set(p, teal = 0) { p = clamp(p); plotG.visible = p > 0.01; fillM.opacity = 0.35 * ease(p); edgeM.color.set(ORANGE).lerp(new THREE.Color(TEAL), clamp(teal)); edgeM.emissive.copy(edgeM.color);
    edges.forEach((m, i) => { const k = ease(prog(p, i * 0.2, i * 0.2 + 0.4)); const { x0, y0, x1, y1, len } = m.userData; m.visible = k > 0.01;
      m.scale.set(Math.max(0.01, len * k), 1, 1); m.position.copy(P(x0 + (x1 - x0) * k / 2, y0 + (y1 - y0) * k / 2, 0.08)); m.rotation.y = Math.atan2(-(y1 - y0), x1 - x0); }); } };
  reg(() => plot.set(0));

  // ---- cream house (back right)
  const plasterM = std('#F4E6D4', { roughness: 0.85 }), trimM = std('#C98A5E', { roughness: 0.7 }), doorM = std('#7A4A2C', { roughness: 0.6 }),
    glassM = std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.2 });
  const hG = add(new THREE.Group()); const hR = new THREE.Group(); hG.add(hR); const X0 = 17.5, X1 = 27.5, Y0 = 27, Y1 = 36, HH = 8;
  box(hR, X0, X1, Y0, Y1, 0, HH, plasterM); box(hR, X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y1 + 0.5, HH, HH + 0.4, trimM);
  [[X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y0 - 0.15], [X0 - 0.5, X1 + 0.5, Y1 + 0.15, Y1 + 0.5], [X0 - 0.5, X0 - 0.15, Y0 - 0.15, Y1 + 0.15], [X1 + 0.15, X1 + 0.5, Y0 - 0.15, Y1 + 0.15]].forEach(([a, b, c, d]) => box(hR, a, b, c, d, HH + 0.4, HH + 1.1, plasterM));
  const hc = (X0 + X1) / 2; box(hR, hc - 1.1, hc + 1.1, Y0 - 0.12, Y0 + 0.05, 0, 6, doorM); box(hR, hc - 1.4, hc + 1.4, Y0 - 0.2, Y0 + 0.05, 6, 6.35, trimM);
  [[X0 + 0.9, hc - 1.9], [hc + 1.9, X1 - 0.9]].forEach(([a, b]) => { box(hR, a, b, Y0 - 0.1, Y0 + 0.05, 3, 5.4, glassM); box(hR, a - 0.2, b + 0.2, Y0 - 0.3, Y0 + 0.05, 2.7, 3, trimM); });
  box(hR, hc - 2, hc + 2, Y0 - 1.8, Y0, 0, 0.3, trimM);
  const house = { top: [hc, (Y0 + Y1) / 2, HH + 1.6], set(p) { p = clamp(p); hG.visible = p > 0.01; hR.scale.set(1, Math.max(0.001, ease(p)), 1); } };
  reg(() => house.set(0));

  // ---- standing board: rounded frame slab + canvas face 0.05 proud; rises with set(p). draw(x, w, h, ...args) via redraw(key, ...args)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std(o.leg || '#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.34, w * 0.34].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.24, legs + 0.3, 0.24), legM); l.position.set(dx, (legs + 0.3) / 2, -0.2); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.36, h + 0.36, 0.24, 0.1, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const lt = liveTex(Math.round(w * (o.px || 110)), Math.round(h * (o.px || 110)));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: lt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: lt.tex, emissiveIntensity: o.glow ?? 0.12 })));
    face.position.set(0, legs + h / 2, 0.12 + 0.05); rise.add(face);
    const redraw = (k, ...args) => lt.paint(k, (cx, cw, ch) => draw(cx, cw, ch, ...args)); redraw('init');
    const b = { g, rise, w, h, legs, redraw, at: (u, v, d = 0.3) => toPlan(rise, (u - 0.5) * w, legs + (1 - v) * h, 0.17 + d), top: () => toPlan(rise, 0, legs + h + 0.7, 0.2),
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    reg(() => b.set(0)); return b; }

  // ================= TIMELINE RAIL =================
  const RX0 = 3, RX1 = 27, RY = 23, RZ = 14.5; const ux = (u) => RX0 + (RX1 - RX0) * u;
  const railG = add(new THREE.Group()); railG.position.copy(P(RX0, RY, RZ));
  const railM = std('#E9DECF', { roughness: 0.45, metalness: 0.15, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const railBar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1, 20), railM); railBar.rotation.z = Math.PI / 2; railBar.castShadow = true; railG.add(railBar);
  const capM = std('#2E3B4E', { roughness: 0.4, metalness: 0.4 });
  const capL = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), capM); railG.add(capL);
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.1, 18), capM); arrow.rotation.z = -Math.PI / 2; railG.add(arrow);
  const ticks = Array.from({ length: 11 }, (_, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 16), capM); m.rotation.z = Math.PI / 2; m.position.x = 24 * (i + 0.5) / 11 + 0.0; railG.add(m); return m; });
  const rail = { u: ux, at: (u, dz = 0) => [ux(u), RY, RZ + dz], y: RY, z: RZ,
    set(p, teal = 0) { p = clamp(p); railG.visible = p > 0.01; const L = 24 * ease(p); railBar.scale.y = Math.max(0.01, L); railBar.position.x = L / 2; arrow.position.x = L + 0.4; arrow.visible = p > 0.05;
      ticks.forEach((m) => (m.visible = m.position.x < L - 0.2)); railM.color.set('#E9DECF').lerp(new THREE.Color('#7FD8CF'), clamp(teal)); railM.emissiveIntensity = 0.35 * clamp(teal); } };
  reg(() => rail.set(0));

  // ---- 3D icons for the blocks (front-facing, +z)
  const metalM = std('#C9D2DE', { roughness: 0.3, metalness: 0.7 }), lockM = std('#3A3A44', { roughness: 0.4, metalness: 0.3 }), goldM = std('#D9A441', { roughness: 0.35, metalness: 0.6 }), ribM = std('#C0504D', { roughness: 0.5 });
  function iconPadlock(open) { const g = new THREE.Group(); const b = rbox(g, 1.0, 0.8, 0.32, 0.1, lockM); b.position.y = -0.15;
    const sh = new THREE.Group(); g.add(sh); const tor = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 10, 22, Math.PI), metalM); sh.add(tor);
    [-0.3, 0.3].forEach((dx) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 10), metalM); l.position.set(dx, -0.15, 0); sh.add(l); });
    sh.position.set(open ? 0.3 : 0, open ? 0.55 : 0.3, 0); if (open) sh.rotation.y = 0.9;
    const kh = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), new THREE.MeshBasicMaterial(decal({ color: '#E9DECF' }))); kh.position.set(0, -0.15, 0.16 + 0.03); g.add(kh); return g; }
  function iconKey() { const g = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.09, 10, 24), goldM); ring.position.x = -0.45; g.add(ring);
    const sh = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.14), goldM); sh.position.x = 0.2; g.add(sh);
    [[0.42, 0.22], [0.58, 0.16]].forEach(([x, h]) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.14), goldM); t.position.set(x, -0.07 - h / 2, 0); g.add(t); }); g.rotation.z = 0.25; return g; }
  function iconRibbon() { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.11, 10, 24), ribM); r.position.y = 0.12; g.add(r);
    [-1, 1].forEach((s) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.62, 0.1), ribM); t.position.set(s * 0.17, -0.32, 0); t.rotation.z = s * 0.35; g.add(t); }); return g; }
  const ICON = { sale: () => iconKey(), mortgage: () => iconPadlock(false), release: () => iconPadlock(true), gift: () => iconRibbon() };

  // ---- transaction blocks hanging from the rail: set(p, u, {state:'n'|'teal'|'red'|'dim', pulse, drift:[dx,dy,dz], alpha})
  const BW = 2.5, BH = 2.6, BD = 0.9;
  function makeBlock(type, label) {
    const g = add(new THREE.Group()); const hang = new THREE.Group(); g.add(hang);
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.9, 0.34), capM); clip.position.y = -0.45; hang.add(clip);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 8, 20), capM); ring.rotation.y = Math.PI / 2; hang.add(ring);
    const bodyM = std('#20324A', { roughness: 0.45, metalness: 0.1, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
    const body = rbox(hang, BW, BH, BD, 0.12, bodyM); body.position.y = -0.9 - BH / 2;
    const lt = liveTex(500, 520); const faceM = new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false, transparent: true }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.16, BH - 0.16), faceM); face.position.set(0, -0.9 - BH / 2, BD / 2 + 0.05); hang.add(face);
    const paint = (st) => lt.paint(type + st + label, (x, w, h) => { x.fillStyle = PAPER; x.beginPath(); x.roundRect(0, 0, w, h, 34); x.fill();
      const band = st === 'red' ? RED : st === 'teal' ? TEAL : TYPECOL[type]; x.fillStyle = band; x.beginPath(); x.roundRect(0, h - 140, w, 140, [0, 0, 34, 34]); x.fill();
      font(x, label.length > 8 ? 52 : 64, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, w / 2, h - 70);
      if (st === 'red' || st === 'teal') { x.strokeStyle = band; x.lineWidth = 18; x.beginPath(); x.roundRect(9, 9, w - 18, h - 18, 30); x.stroke(); } });
    paint('n');
    const icon = ICON[type](); icon.scale.setScalar(1.5); icon.position.set(0, -0.9 - BH / 2 + 0.4, BD / 2 + 0.3); hang.add(icon);
    const bl = { g, type, top: [0, 0, 0], face: () => toPlan(hang, 0, -0.9 - BH / 2, BD / 2 + 0.3), below: () => toPlan(hang, 0, -0.9 - BH - 0.4, 0.3),
      set(p, u, o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = backOut(p); const d = o.drift || [0, 0, 0];
        g.position.copy(P(ux(u) + d[0], RY + d[1], RZ + d[2] + 3.5 * (1 - Math.min(1, k)))); g.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1.05, k)));
        hang.rotation.z = o.swing ?? 0.06 * Math.sin(Math.PI * 2 * p) * (1 - p); hang.rotation.x = o.tip ?? 0; const st = o.state || 'n'; paint(st);
        bodyM.color.set(st === 'dim' ? '#4A5568' : '#20324A'); bodyM.emissive.set(st === 'teal' ? TEAL : RED); bodyM.emissiveIntensity = st === 'red' ? 0.25 + 0.45 * (o.pulse ?? 0) : st === 'teal' ? 0.25 : 0;
        const a = o.alpha ?? 1; faceM.opacity = a; bodyM.transparent = a < 0.999; bodyM.opacity = a; bl.top = toPlan(hang, 0, 0.6, 0); } };
    reg(() => { g.visible = false; });
    return bl;
  }
  // the timeline used in the film (oldest → latest); 5 = the latest mortgage with no matching release
  const SEQ = [['sale', 0.05], ['mortgage', 0.17], ['release', 0.29], ['gift', 0.41], ['sale', 0.63], ['mortgage', 0.95]];   // slot 0.52 = the old-number entry (ch4)
  const blocks = SEQ.map(([ty]) => makeBlock(ty, TYPES[ty]));
  const blockU = SEQ.map((s) => s[1]);
  const oldBlock = makeBlock('sale', 'OLD NO.');

  // ---- period sleeve: translucent orange tube between u0..u1 + bracket rings at both ends
  const slM = new THREE.MeshStandardMaterial({ color: '#FF9A55', transparent: true, opacity: 0.2, emissive: new THREE.Color('#FF8A3D'), emissiveIntensity: 0.25, depthWrite: false, roughness: 0.4 });
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 1, 24, 1, true), slM); sleeve.rotation.z = Math.PI / 2; add(sleeve);
  const brM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4, roughness: 0.5 });
  const brk = [0, 1].map(() => { const g = add(new THREE.Group()); const r = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.11, 10, 28), brM); r.rotation.y = Math.PI / 2; g.add(r);
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), brM); st.position.y = 1.2; g.add(st); const fl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.12), brM); fl.position.set(0, 1.75, 0); g.add(fl); return g; });
  const period = { ends: [0, 1], at: (i) => { const u = period.ends[i]; return [ux(u), RY, RZ + 2.4]; },
    set(p, u0 = 0, u1 = 1) { p = clamp(p); const v = p > 0.01; sleeve.visible = v; brk.forEach((b) => (b.visible = v)); if (!v) return; period.ends = [u0, u1]; const k = ease(p);
      const a = ux(u0), b = ux(u1); sleeve.scale.set(1, Math.max(0.01, (b - a) * k), 1); sleeve.position.copy(P(a + (b - a) * k / 2, RY, RZ)); slM.opacity = 0.2 * k;
      brk[0].position.copy(P(a, RY, RZ)); brk[1].position.copy(P(a + (b - a) * k, RY, RZ)); brk.forEach((g) => g.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p))))); } };
  reg(() => period.set(0));

  // ---- the red "not shown" gap (glowing tube section) between gu0..gu1
  const GU0 = 0.72, GU1 = 0.86;
  const gapM = new THREE.MeshStandardMaterial({ color: RED, transparent: true, opacity: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.8, depthWrite: false, roughness: 0.4 });
  const gapT = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, (RX1 - RX0) * (GU1 - GU0), 24, 1, true), gapM); gapT.rotation.z = Math.PI / 2; gapT.position.copy(P(ux((GU0 + GU1) / 2), RY, RZ)); add(gapT);
  const gapRings = [GU0, GU1].map((u) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.07, 8, 28), gapM); r.rotation.y = Math.PI / 2; r.position.copy(P(ux(u), RY, RZ)); add(r); return r; });
  const gap = { mid: [ux((GU0 + GU1) / 2), RY, RZ], u0: GU0, u1: GU1,
    set(p, pulse = 0, soft = 0) { p = clamp(p); const v = p > 0.01; gapT.visible = v; gapRings.forEach((r) => (r.visible = v)); if (!v) return;
      gapT.scale.set(1, Math.max(0.01, ease(p)), 1); gapM.opacity = (0.32 + 0.25 * pulse) * (1 - 0.75 * soft) * ease(p); gapM.emissiveIntensity = (0.6 + 0.6 * pulse) * (1 - 0.7 * soft); } };
  reg(() => gap.set(0));

  // ---- ghost blocks (translucent, red edge lines): set(p, [x,y,z], {rot, bob})
  const GHOSTS = ['UNREGISTERED AGREEMENT', 'PAPERS WITH BANK', 'COURT CASE', 'TAX DUES'];
  const ghosts = GHOSTS.map((label) => { const g = add(new THREE.Group());
    const bm = new THREE.MeshStandardMaterial({ color: '#5A2630', transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
    const geo = new RoundedBoxGeometry(3.0, 2.2, 0.8, 3, 0.12); const b = new THREE.Mesh(geo, bm); g.add(b);
    const lm = new THREE.LineBasicMaterial({ color: '#FF7A6A', transparent: true, opacity: 0.9 }); const ln = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.0, 2.2, 0.8)), lm); g.add(ln);
    const lt = liveTex(600, 440); lt.paint('g', (x, w, h) => { x.setLineDash([22, 14]); x.strokeStyle = 'rgba(255,170,155,0.95)'; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28); x.setLineDash([]);
      const ws = label.split(' '); font(x, ws.length > 2 || label.length > 14 ? 64 : 76, 800); x.fillStyle = '#FFE2DC'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const lines = label.length > 12 ? (ws.length > 2 ? [ws[0], ws.slice(1).join(' ')] : ws) : [label]; lines.forEach((s, i) => x.fillText(s, w / 2, h / 2 + (i - (lines.length - 1) / 2) * 92)); });
    const fm = new THREE.MeshBasicMaterial(decal({ map: lt.tex, transparent: true, toneMapped: false, depthWrite: false })); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.1), fm); f.position.z = 0.45; g.add(f);
    const gh = { g, label, pos: [0, 0, 0], set(p, pos = [15, 20, 10], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = ease(p); gh.pos = pos;
      g.position.copy(P(pos[0], pos[1], pos[2] + 1.2 * (1 - k))); g.rotation.set(0, o.rot ?? 0, o.roll ?? 0); g.scale.setScalar(Math.max(0.001, o.scale ?? 1));
      bm.opacity = 0.6 * k; lm.opacity = 0.9 * k; fm.opacity = k; } };
    reg(() => { g.visible = false; }); return gh; });

  // ---- owner token on top of the rail (rounded slab + blank name lines); set(p, u, label, accent)
  const owG = add(new THREE.Group()); const owM = std('#F4E6D4', { roughness: 0.6 }); const owB = rbox(owG, 2.2, 1.3, 0.3, 0.12, owM); owB.position.y = 1.15;
  const owStem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8), capM); owStem.position.y = 0.3; owG.add(owStem);
  const owLt = liveTex(440, 260); const owF = new THREE.Mesh(new THREE.PlaneGeometry(2.08, 1.2), new THREE.MeshBasicMaterial(decal({ map: owLt.tex, toneMapped: false }))); owF.position.set(0, 1.15, 0.2); owG.add(owF);
  const owner = { set(p, u = 0, label = 'OWNER', accent = '#2F5F92') { p = clamp(p); owG.visible = p > 0.01; if (!owG.visible) return; owG.position.copy(P(ux(u), RY, RZ + 0.1 + 1.0 * (1 - ease(p)))); owG.scale.setScalar(Math.max(0.001, Math.min(1.06, backOut(p))));
      owLt.paint(label + accent, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = accent; x.fillRect(0, 0, w, 100); font(x, 64, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, w / 2, 52);
        blankLine(x, 50, w - 50, 165, '#A89886', 9); blankLine(x, 50, w - 140, 215, '#A89886', 9); }); },
    top: (u) => [ux(u), RY, RZ + 2.1] };
  reg(() => owner.set(0));

  // ================= EC BOARD (standing) =================
  // args: rows shown (0..6, fractional fades the last), hl = row index lit (-1), hlCol, propTick, perTick, docTypes (bool)
  const ROWT = ['Sale', 'Mortgage', 'Release', 'Gift', 'Sale', 'Mortgage'];
  const ec = board(8, 10, 0.22, 7.6, 9.4, 0.9, (x, w, h, rows = 0, hl = -1, hlCol = TEAL, propTick = 0, perTick = 0, types = 1) => { paper(x, w, h); header(x, w, 'ENCUMBRANCE CERTIFICATE', NAVYC, 130, 46);
    font(x, 26, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FORMAT IS ILLUSTRATIVE  ·  SAMPLE', w / 2, 168);
    font(x, 34, 700); x.fillStyle = INKC; x.textAlign = 'left'; x.fillText('Property', 44, 230); blankLine(x, 210, w - 120, 240); x.fillText('Period', 44, 300); font(x, 28, 700); x.fillStyle = '#7A6656'; x.fillText('from', 210, 300); blankLine(x, 290, 470, 310); x.fillText('to', 500, 300); blankLine(x, 545, w - 120, 310);
    tickMark(x, w - 62, 228, propTick, 1.0); tickMark(x, w - 62, 298, perTick, 1.0);
    const cols = [44, 210, 450, 660]; x.fillStyle = '#E6DCCD'; x.fillRect(24, 350, w - 48, 58); font(x, 26, 800); x.fillStyle = '#4A3A2E'; ['DATE', 'DOCUMENT', 'PARTIES', 'DOC NO.'].forEach((s, i) => x.fillText(s, cols[i], 380));
    for (let i = 0; i < 6; i++) { const a = clamp(rows - i); if (a <= 0) break; const yy = 450 + i * 82; x.save(); x.globalAlpha = a;
      if (i === hl) { x.fillStyle = hlCol === RED ? 'rgba(217,58,43,0.18)' : 'rgba(43,179,168,0.2)'; x.fillRect(24, yy - 36, w - 48, 72); x.strokeStyle = hlCol; x.lineWidth = 6; x.strokeRect(24, yy - 36, w - 48, 72); }
      blankLine(x, cols[0], cols[0] + 120, yy + 8); if (types) { font(x, 30, 700); x.fillStyle = INKC; x.fillText(ROWT[i], cols[1], yy); } else blankLine(x, cols[1], cols[1] + 170, yy + 8);
      blankLine(x, cols[2], cols[2] + 170, yy + 8); blankLine(x, cols[3], cols[3] + 110, yy + 8); x.strokeStyle = '#E6DCCD'; x.lineWidth = 2; x.beginPath(); x.moveTo(24, yy + 41); x.lineTo(w - 24, yy + 41); x.stroke(); x.restore(); }
    sampleMark(x, w, h, h - 40, 28); }, { leg: '#4A5A70', frame: '#E5DCCD' });
  ec.row = (i) => ec.at(0.5, (450 + i * 82) / (9.4 * 110)); ec.prop = () => ec.at(0.5, 230 / (9.4 * 110)); ec.per = () => ec.at(0.5, 300 / (9.4 * 110));

  // ================= PORTAL BOARD (generic) =================
  // args: n fields filled (0..4), hl field (-1), paid 0..1
  const FIELDS = ['District', 'Sub-registrar office', 'Survey / property no.', 'Village / ward'];
  const portal = board(8.5, 12, 0.28, 8.6, 6.6, 2.0, (x, w, h, n = 0, hl = -1, paid = 0, per = 0) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = '#1C3557'; x.fillRect(0, 0, w, 90);
    ['#E86A5A', '#E8B84A', '#5AC28A'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(40 + i * 38, 45, 12, 0, 7); x.fill(); });
    x.fillStyle = '#fff'; x.beginPath(); x.roundRect(170, 22, w - 210, 46, 23); x.fill(); font(x, 24, 700); x.fillStyle = '#7C8AA0'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('official state portal  ·  generic', 195, 46);
    font(x, 44, 800); x.fillStyle = '#1C3557'; x.textAlign = 'center'; x.fillText('EC APPLICATION', w / 2, 145); font(x, 24, 800); x.fillStyle = '#7C8AA0'; x.fillText('SAMPLE SCREEN  ·  NOT A REAL SITE', w / 2, 188);
    FIELDS.forEach((s, i) => { const yy = 250 + i * 72; const f = clamp(n - i); const on = hl === i || f > 0.99; x.fillStyle = on ? 'rgba(43,179,168,0.16)' : '#fff'; x.strokeStyle = on ? TEAL : '#C5CEDB'; x.lineWidth = on ? 5 : 3;
      x.beginPath(); x.roundRect(80, yy - 28, w - 160, 56, 12); x.fill(); x.stroke(); font(x, 26, 700); x.fillStyle = '#51607A'; x.textAlign = 'left'; x.fillText(s, 104, yy);
      if (f > 0) { x.strokeStyle = TEAL; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(440, yy + 2); x.lineTo(440 + (w - 600) * f, yy + 2); x.stroke(); } });
    const py = 250 + 4 * 72; font(x, 26, 700); x.fillStyle = '#51607A'; x.textAlign = 'left'; x.fillText('Period', 104, py); x.fillStyle = '#DDE3EC'; x.beginPath(); x.roundRect(240, py - 9, w - 400, 18, 9); x.fill();
    if (per > 0) { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(240, py - 9, (w - 400) * per, 18, 9); x.fill(); x.beginPath(); x.arc(240 + (w - 400) * per, py, 17, 0, 7); x.fill(); }
    const bx = w / 2, by = h - 52; x.fillStyle = paid > 0.5 ? TEAL : ORANGE; x.beginPath(); x.roundRect(bx - 130, by - 28, 260, 56, 28); x.fill(); font(x, 26, 800); x.fillStyle = '#fff'; x.textAlign = 'center';
    x.fillText(paid > 0.5 ? 'PAID' : 'PAY FEE', bx - (paid > 0.5 ? 18 : 0), by + 1); if (paid > 0.5) tickMark(x, bx + 60, by - 2, (paid - 0.5) * 2, 0.5, '#fff'); }, { frame: '#2E3B4E', leg: '#2E3B4E', glow: 0.25 });
  portal.field = (i) => portal.at(0.5, (250 + i * 72) / (6.6 * 110)); portal.button = () => portal.at(0.5, (6.6 * 110 - 52) / (6.6 * 110));

  // ================= SUB-REGISTRAR OFFICE (no people) =================
  const ofG = add(new THREE.Group()); const OX = 23, OY = 12; ofG.position.copy(P(OX, OY, 0)); ofG.rotation.y = -0.3; const ofR = new THREE.Group(); ofG.add(ofR);
  { const wallM = std('#E9DECF', { roughness: 0.85 }), roofM = std('#2F5F92', { roughness: 0.6 }), winM = std('#2B3442', { roughness: 0.4 }), ledgeM = std('#9B6A43', { roughness: 0.6 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(7, 6, 4.5), wallM); b.position.y = 3; b.castShadow = b.receiveShadow = true; ofR.add(b);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.4, 5.1), roofM); roof.position.y = 6.2; roof.castShadow = true; ofR.add(roof);
    const win = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 0.1), winM); win.position.set(0, 3.6, 2.3); ofR.add(win);
    const grille = std('#C9D2DE', { roughness: 0.4, metalness: 0.4 }); for (let i = -2; i <= 2; i++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.08), grille); bar.position.set(i * 0.8, 3.6, 2.4); ofR.add(bar); }
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(5, 0.22, 1.2), ledgeM); ledge.position.set(0, 2.4, 2.75); ledge.castShadow = true; ofR.add(ledge);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 0.1), std('#7A4A2C')); door.position.set(-2.6, 1.8, 2.3); ofR.add(door);
    // a small stack of ledgers on the ledge (older records)
    ['#6B4A34', '#2F5F92', '#8A5A2E'].forEach((c, i) => { const l = rbox(ofR, 1.3, 0.28, 0.9, 0.05, std(c, { roughness: 0.7 })); l.position.set(1.4 + (i % 2) * 0.08, 2.65 + i * 0.3, 2.8); l.rotation.y = 0.15 * (i - 1); }); }
  const ofLabel = liveTex(1024, 200); ofLabel.paint('l', (x, w, h) => { x.fillStyle = NAVYC; x.fillRect(0, 0, w, h); x.strokeStyle = ORANGE; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    font(x, 70, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SUB-REGISTRAR OFFICE', w / 2, h / 2 + 4); });
  { const lb = rbox(ofR, 6.6, 1.4, 0.24, 0.08, std('#20324A')); lb.position.set(0, 7.3, 1.6); const f = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.25), new THREE.MeshBasicMaterial(decal({ map: ofLabel.tex, toneMapped: false })));
    f.position.set(0, 7.3, 1.6 + 0.17); ofR.add(f); }
  const office = { pos: [OX, OY], top: () => toPlan(ofG, 0, 8.6, 1.6), window: () => toPlan(ofG, 0, 3.6, 2.6), ledgers: () => toPlan(ofG, 1.4, 3.6, 2.8),
    set(p) { p = clamp(p); ofG.visible = p > 0.01; const k = backOut(p); ofR.scale.set(1, Math.max(0.001, Math.min(1.08, k)), 1); } };
  reg(() => office.set(0));

  // ---- dotted link from the portal board to the office window
  const linkCurve = new THREE.CatmullRomCurve3([P(11.5, 11.5, 7.5), P(15, 12, 10.5), P(19, 12.5, 8.5), P(21.5, 13.2, 4.2)], false, 'catmullrom', 0.5);
  const linkM = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true }); const NL = 40;
  const linkDots = Array.from({ length: NL }, (_, i) => { const d = add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), linkM)); d.position.copy(linkCurve.getPoint((i + 0.5) / NL)); return d; });
  const link = { mid: (() => { const v = linkCurve.getPoint(0.5); return [v.x, -v.z, v.y]; })(), set(p, a = 1) { p = clamp(p); linkM.opacity = a; linkDots.forEach((d, i) => (d.visible = a > 0.01 && p >= (i + 1) / NL)); } };
  reg(() => link.set(0));

  // ---- magnifier: ring + glass + handle (lens faces +z)
  const mgG = add(new THREE.Group());
  { const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 12, 40), std('#2E3B4E', { roughness: 0.35, metalness: 0.5 })); rim.castShadow = true; mgG.add(rim);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(1.0, 36), new THREE.MeshStandardMaterial({ color: '#BFE6F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false })); mgG.add(gl);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.9, 12), std(ORANGE, { roughness: 0.5 })); hd.position.set(0.95, -1.55, 0); hd.rotation.z = 0.55; hd.castShadow = true; mgG.add(hd); }
  const magnifier = { set(p, pos = [10, 14, 5], rotY = 0.2) { p = clamp(p); mgG.visible = p > 0.01; if (!mgG.visible) return; mgG.position.copy(P(pos[0], pos[1], pos[2])); mgG.rotation.set(0, rotY, 0); mgG.scale.setScalar(Math.max(0.001, 1.2 * Math.min(1, backOut(p)))); } };
  reg(() => magnifier.set(0));

  // ---- stone survey marker (front right) that splits into two halves: set(p, split 0..1, oldRed 0..1)
  const stG = add(new THREE.Group()); stG.position.copy(P(25.5, 5.5, 0)); stG.rotation.y = -0.2;
  const stM = std('#A7A49C', { roughness: 0.95 });
  const plateTex = liveTex(256, 220); plateTex.paint('p', (x, w, h) => { x.fillStyle = '#ECE6DA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6F6A60'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    font(x, 34, 800); x.fillStyle = '#4A453E'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SURVEY', w / 2, 58); x.fillText('NO.', w / 2, 98); blankLine(x, 50, w - 50, 160, '#6F6A60', 8); });
  const halves = [-1, 1].map((s) => { const g = new THREE.Group(); stG.add(g); const b = rbox(g, 1.0, 3.4, 1.8, 0.14, stM); b.position.set(s * 0.52, 1.7, 0);
    const pg = new THREE.PlaneGeometry(0.92, 0.8); const f = new THREE.Mesh(pg, new THREE.MeshStandardMaterial(decal({ map: plateTex.tex, roughness: 0.8 }))); f.position.set(s * 0.52, 2.3, 0.9 + 0.05); g.add(f); return g; });
  const stone = { top: () => toPlan(stG, 0, 4.0, 0), half: (i) => toPlan(halves[i], (i ? 1 : -1) * 0.52, 4.0, 0),
    set(p, split = 0) { p = clamp(p); stG.visible = p > 0.01; stG.scale.set(1.7, 1.7 * Math.max(0.001, Math.min(1.08, backOut(p))), 1.7); const k = ease(split);
      halves.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * 1.1 * k, 0, 0); g.rotation.z = -s * 0.12 * k; }); } };
  reg(() => stone.set(0));

  // ---- big padlock (body + shackle): set(p, [x,y,z], open 0..1, free 0..1)
  const plG = add(new THREE.Group()); const plBodyM = std('#3A3A44', { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { const b = rbox(plG, 1.5, 1.25, 0.6, 0.14, plBodyM); b.position.y = 0.62; }
  const shG = new THREE.Group(); plG.add(shG); { const s = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.12, 10, 24, Math.PI), metalM); s.castShadow = true; shG.add(s);
    [-0.48, 0.48].forEach((dx) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 10), metalM); l.position.set(dx, -0.2, 0); shG.add(l); }); }
  const keyhole = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshBasicMaterial(decal({ color: '#111' }))); keyhole.position.set(0, 0.6, 0.31 + 0.02); plG.add(keyhole);
  const padlock = { set(p, pos = [24, 11, 3], open = 0, free = 0, sc = 1.5) { p = clamp(p); plG.visible = p > 0.01; if (!plG.visible) return; plG.position.copy(P(pos[0], pos[1], pos[2])); plG.rotation.y = -0.2;
    plG.scale.setScalar(Math.max(0.001, sc * Math.min(1.08, backOut(p)))); const o = ease(open); shG.position.set(o * 0.48, 1.45 + 0.5 * o, 0); shG.rotation.y = o * 1.2;
    plBodyM.color.set('#3A3A44').lerp(new THREE.Color(TEAL), clamp(free)); plBodyM.emissive.set(free > 0.5 ? TEAL : RED); plBodyM.emissiveIntensity = free > 0.5 ? 0.3 : 0.35 * (1 - open); } };
  reg(() => padlock.set(0));

  // ---- floating 3D cards (pool of 6): slab with thickness + painted face. set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color})
  const slabM = std(NAVYC, { roughness: 0.45, metalness: 0.1 });
  function makeCard() {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(640, 640); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = 0.115 + 0.04; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { g, paint: (k, fn) => tx.paint(k, fn), at: (u, v, d = 0.3) => toPlan(tilt, (u - 0.5) * curW, (0.5 - v) * curH, d), top: () => toPlan(tilt, 0, curH / 2 + 0.6, 0.2),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.3; tilt.rotation.x = o.tilt ?? -0.12; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || NAVYC); } };
    reg(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 6 }, makeCard);
  // painters (square 640 canvases)
  const docCard = (x, w, h, title, band, n = 5, extra) => { paper(x, w, h); header(x, w, title, band, 120, title.length > 12 ? 46 : 56); for (let i = 0; i < n; i++) blankLine(x, 60, i % 2 ? w - 170 : w - 60, 190 + i * 62); if (extra) extra(x, w, h); sampleMark(x, w, h, h - 34, 24); };
  const paint = {
    nil: (x, w, h) => { paper(x, w, h); header(x, w, 'NIL EC', '#2F7F6E', 120, 60); font(x, 34, 700); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('no registered transactions', w / 2, 210); x.fillText('in the period searched', w / 2, 258);
      x.strokeStyle = '#D9CDBE'; x.lineWidth = 4; x.setLineDash([16, 12]); x.strokeRect(70, 320, w - 140, 200); x.setLineDash([]); font(x, 30, 800); x.fillStyle = '#B8A894'; x.fillText('(no entries)', w / 2, 420); sampleMark(x, w, h, h - 34, 24); },
    miniEC: (x, w, h, stamp = 0) => docCard(x, w, h, 'ENCUMBRANCE CERT.', NAVYC, 6, (cx, cw, ch) => stampMark(cx, cw - 150, ch - 160, stamp, 'ADVOCATE CHECK', TEAL, 110)),
    deed: (x, w, h) => docCard(x, w, h, 'SALE DEEDS', '#4C4A47', 6),
    land: (x, w, h) => docCard(x, w, h, 'LAND RECORD', '#2F5F92', 6),
    pay: (x, w, h, open = 0) => { x.fillStyle = open > 0.5 ? '#E6F5F3' : PAPER; x.fillRect(0, 0, w, h); header(x, w, 'PAYMENT', open > 0.5 ? '#2F7F6E' : '#6B4A34', 120, 58);
      font(x, 72, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 70, 300); blankLine(x, 130, w - 70, 320, '#A89886', 8);
      font(x, 36, 800); x.textAlign = 'center'; x.fillStyle = open > 0.5 ? TEAL : RED; x.fillText(open > 0.5 ? 'AFTER THE LOAN IS CLOSED' : 'WAIT', w / 2, 450); sampleMark(x, w, h, h - 34, 24); },
    good: (x, w, h) => { x.fillStyle = '#163E45'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); font(x, 40, 800); x.fillStyle = '#7FE0D6'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('A CLEAN EC', w / 2, 140); font(x, 96, 700, 'C'); x.fillStyle = '#fff'; x.fillText('good sign,', w / 2, 290); x.fillText('not a guarantee', w / 2, 400); tickMark(x, w / 2, 530, 1, 1.3, TEAL); },
  };

  // ---- rubber stamp (navy handle, teal pad) pressing down at pos: set(p, pos, press 0..1)
  const spG = add(new THREE.Group()); { const hdl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 1.4, 16), std('#20324A', { roughness: 0.5 })); hdl.position.y = 1.3; hdl.castShadow = true; spG.add(hdl);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), std('#20324A', { roughness: 0.5 })); knob.position.y = 2.1; spG.add(knob);
    const base = rbox(spG, 1.6, 0.4, 1.6, 0.08, std('#9B6A43', { roughness: 0.6 })); base.position.y = 0.4; const pad = rbox(spG, 1.5, 0.14, 1.5, 0.05, std(TEAL, { roughness: 0.6 })); pad.position.y = 0.13; }
  const stamp = { set(p, pos = [15, 10, 4], press = 0, rotX = 0) { p = clamp(p); spG.visible = p > 0.01; if (!spG.visible) return; const lift = 2.2 * (1 - Math.sin(Math.PI * clamp(press)));
    spG.position.copy(P(pos[0], pos[1], pos[2] + lift + 1.5 * (1 - ease(p)))); spG.rotation.set(rotX, 0.2, 0); spG.scale.setScalar(Math.max(0.001, 1.1 * Math.min(1, backOut(p)))); } };
  reg(() => stamp.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 6 },
    plot: { s: 32, yaw: -0.45, pitch: 1.0, tx: 1160, ty: 600, fx: 15, fy: 22, fz: 6 },
    rail: { s: 49, yaw: -0.22, pitch: 1.02, tx: 1150, ty: 520, fx: 15, fy: 23, fz: 12.5 },
    railL: { s: 69, yaw: -0.25, pitch: 1.05, tx: 1180, ty: 520, fx: 9, fy: 23, fz: 12.5 },
    railR: { s: 69, yaw: -0.1, pitch: 1.05, tx: 1150, ty: 520, fx: 20, fy: 23, fz: 12.5 },
    ec: { s: 77, yaw: -0.15, pitch: 1.18, tx: 1200, ty: 520, fx: 8, fy: 10, fz: 5.6 },
    portal: { s: 80, yaw: -0.1, pitch: 1.16, tx: 1190, ty: 540, fx: 8.5, fy: 12, fz: 5.4 },
    office: { s: 69, yaw: -0.5, pitch: 1.12, tx: 1180, ty: 560, fx: 22, fy: 12, fz: 4.4 },
    stone: { s: 70, yaw: -0.3, pitch: 1.05, tx: 1180, ty: 600, fx: 25.5, fy: 5.5, fz: 4.5 } };

  const G = { root, W, plot, house, rail, blocks, blockU, oldBlock, period, gap, ghosts, owner, ec, portal, office, link, magnifier, stone, padlock, cards, paint, stamp, cams, TYPES,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
