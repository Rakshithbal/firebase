// Y36 DC-conversion kit (DC conversion in Karnataka explained · Paper Trail). The 30×40 plot starts as a green FARM PATCH (furrow ridges + crop tufts)
// that MORPHS into a sand residential plot with orange boundary pegs, a string line and a low house-outline footprint; a stone survey marker with a
// BLANK number plate at the front-left corner; a standing "CONVERSION ORDER · SAMPLE" board (blank fields: survey no., area, new use) with a magnifier;
// a layout-plan board on an easel (blank grid, a road, plots numbered but blank); a 3D chain of four links with plaques (conversion → layout approval →
// building plan → loan); floating 3D document cards (land record, sale agreement, order card, question card, rules card, speech bubbles, a partial-order
// card, a token card) with a padlock; teal dotted links between card fields; a teal "area" cover over the plot; a paper stack with a checklist card;
// and NEXT DOOR (on the sunk neighbour tile, left) a second green patch cut into plots by pegs and a thin road, outlined RED ("unconverted").
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No fees, timelines, section numbers, zone names, survey numbers, names, portals or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
//
// Coordinates: plan feet like khata.js / guidance24.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// The neighbour patch sits at plan x −29…−6 on the sunk neighbour tile: its ground is opts.nbZ (default −1.6) below the plot top.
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
const GREEN = '#669A4C', RIDGE = '#477A36', TUFT = '#86BC60', SAND = '#E7CCA2';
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
// a document with labelled blank fields; hl[i] = 0..1 highlight of field i in colour hc
function docFields(x, w, h, title, band, fields, hl = [], hc = TEAL, y0 = 230, dy = 125) { paper(x, w, h); header(x, w, title, band, 130, title.length > 14 ? 50 : 58);
  font(x, 26, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE', w / 2, 168);
  fields.forEach((n, i) => { const yy = y0 + i * dy; const a = clamp(hl[i] || 0);
    if (a > 0) { x.save(); x.globalAlpha = a; x.fillStyle = hc === TEAL ? 'rgba(43,179,168,0.22)' : hc === RED ? 'rgba(217,58,43,0.2)' : 'rgba(239,75,6,0.2)'; x.strokeStyle = hc; x.lineWidth = 8;
      x.beginPath(); x.roundRect(30, yy - 44, w - 60, 100, 18); x.fill(); x.stroke(); x.restore(); }
    font(x, 40, 800); x.fillStyle = INKC; x.textAlign = 'left'; x.fillText(n, 56, yy); blankLine(x, 56, w - 56, yy + 42); });
  sampleMark(x, w, h, h - 34, 24); }
export const paintRecord = (x, w, h, hl = []) => docFields(x, w, h, 'LAND RECORD', '#2F5F92', ['Survey no.', 'Area', 'Use'], hl);
export const paintAgreement = (x, w, h, hl = []) => docFields(x, w, h, 'SALE AGREEMENT', '#5A3F8C', ['Survey no.', 'Area', 'Price  \u20B9'], hl);
export const paintOrderCard = (x, w, h, hl = [], hc = TEAL) => docFields(x, w, h, 'CONVERSION ORDER', ORANGE, ['Survey no.', 'Area', 'New use'], hl, hc);

export function buildConversion(W, opts = {}) {
  const NZ = opts.nbZ ?? -1.6;
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };
  const cGreen = new THREE.Color(GREEN), cSand = new THREE.Color(SAND), cGrey = new THREE.Color('#7E8794'), tmpC = new THREE.Color();
  const dummy = new THREE.Object3D();

  // ---------- a farm patch: slab + furrow ridges (along y) + crop tufts (instanced). set(p rise, m morph 0 farm → 1 sand, dim 0..1)
  function farm(x0, x1, y0, y1, z0, o = {}) {
    const g = add(new THREE.Group()); const rise = new THREE.Group(); g.add(rise);
    const W2 = x1 - x0, D2 = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, base = 1.0, TOP = 0.32;
    const slabM = std(GREEN, { roughness: 0.95 }); const slab = rbox(rise, W2, base + TOP, D2, 0.12, slabM); slab.position.copy(P(cx, cy, z0 - base + (base + TOP) / 2));
    const ridgeM = std(RIDGE, { roughness: 0.9 }); const skip = o.skip || (() => false);
    const xs = []; for (let xx = x0 + 1.4; xx < x1 - 0.8; xx += 2.3) if (!skip(xx)) xs.push(xx);
    const ridges = xs.map((xx) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, D2 - 1.6), ridgeM); m.castShadow = m.receiveShadow = true; m.userData.x = xx; rise.add(m); return m; });
    const tuftsPer = Math.max(4, Math.round(D2 / 5.5)); const geo = new THREE.ConeGeometry(0.32, 1.0, 7); geo.translate(0, 0.5, 0);
    const N = xs.length * tuftsPer * 3; const tuftM = std(TUFT, { roughness: 0.8 }); const inst = new THREE.InstancedMesh(geo, tuftM, N); inst.castShadow = true; rise.add(inst);
    const T = []; xs.forEach((xx, i) => { for (let j = 0; j < tuftsPer; j++) { const yy = y0 + 1.6 + (j + 0.5 + (i % 2) * 0.35) * (D2 - 3.2) / tuftsPer; for (let k = 0; k < 3; k++) T.push({ x: xx + (k - 1) * 0.22, y: yy + (k === 1 ? 0.25 : -0.1), r: (k - 1) * 0.35, s: k === 1 ? 1.15 : 0.85, xx }); } });
    let last = '';
    const f = { g, rise, slabM, ridgeM, tuftM, top: z0 + TOP, x0, x1, y0, y1,
      set(p, m = 0, dim = 0) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = Math.min(1, backOut(p)); rise.scale.set(1, Math.max(0.001, k), 1); rise.position.y = (1 - Math.min(1, ease(p))) * -0.8;
        const key = [Math.round(m * 200), Math.round(dim * 50)].join('|'); if (key === last) return; last = key;
        const sweep = (xx) => ease(prog(m, (xx - x0) / W2 * 0.55, (xx - x0) / W2 * 0.55 + 0.45));
        tmpC.copy(cGreen).lerp(cSand, ease(prog(m, 0.15, 0.85))).lerp(cGrey, dim * 0.6); slabM.color.copy(tmpC);
        { const sc = 1 - 0.197 * ease(m); slab.scale.y = sc; slab.position.copy(P(cx, cy, z0 - base + (base + TOP) * sc / 2)); }   // top sinks from TOP to ~0.06 as it turns to sand
        ridgeM.color.set(RIDGE).lerp(cGrey, dim * 0.6); tuftM.color.set(TUFT).lerp(cGrey, dim * 0.6);
        ridges.forEach((r) => { const s = 1 - sweep(r.userData.x); r.visible = s > 0.02; r.scale.y = Math.max(0.01, s); r.position.copy(P(r.userData.x, cy, z0 + TOP + 0.15 * s - 0.02)); });
        T.forEach((t, i) => { const s = (1 - sweep(t.xx)) * t.s; dummy.position.copy(P(t.x, t.y, z0 + TOP + 0.28 * (1 - sweep(t.xx)))); dummy.rotation.set(0, 0, t.r); dummy.scale.setScalar(Math.max(0.001, s)); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); });
        inst.instanceMatrix.needsUpdate = true; inst.visible = m < 0.999; } };
    reg(() => { f.set(0); }); return f; }

  // ---------- MAIN plot: farm patch → sand plot
  const field = farm(0.4, 29.6, 0.4, 39.6, 0);
  const GT = 0.1;   // working ground height for props on the converted plot (≥ slab top + a little)

  // boundary pegs + string line (appear late in the morph)
  const pegM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 }), strM = std('#F4E6D4', { roughness: 0.6 });
  const PEGS = [[0.9, 0.9], [15, 0.9], [29.1, 0.9], [29.1, 20], [29.1, 39.1], [15, 39.1], [0.9, 39.1], [0.9, 20]];
  const pegG = add(new THREE.Group());
  const pegs = PEGS.map(([x, y]) => { const g = new THREE.Group(); g.position.copy(P(x, y, GT)); pegG.add(g);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 1.6, 10), pegM); c.position.y = 0.8; c.castShadow = true; g.add(c);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), pegM); cap.position.y = 1.65; g.add(cap); return g; });
  const strings = PEGS.map(([x, y], i) => { const [x2, y2] = PEGS[(i + 1) % PEGS.length]; const len = Math.hypot(x2 - x, y2 - y);
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, 0.06), strM); m.userData = { x, y, x2, y2, len }; pegG.add(m); return m; });
  const pegSet = { list: PEGS, set(p) { p = clamp(p); pegG.visible = p > 0.01; if (!pegG.visible) return;
    pegs.forEach((g, i) => { const k = backOut(prog(p, i * 0.06, i * 0.06 + 0.4)); g.visible = k > 0.01; g.scale.set(1, Math.max(0.001, Math.min(1.1, k)), 1); });
    strings.forEach((m, i) => { const k = ease(prog(p, 0.45 + i * 0.06, 0.45 + i * 0.06 + 0.15)); const { x, y, x2, y2, len } = m.userData; m.visible = k > 0.01;
      m.scale.set(Math.max(0.01, len * k), 1, 1); m.position.copy(P(x + (x2 - x) * k / 2, y + (y2 - y) * k / 2, GT + 1.15)); m.rotation.y = Math.atan2(-(y2 - y), x2 - x); }); } };
  reg(() => pegSet.set(0));

  // low house-outline footprint (cream walls drawn round)
  const hoM = std('#F4E6D4', { roughness: 0.8 }), hoX0 = 10, hoX1 = 22, hoY0 = 22, hoY1 = 34;
  const hoEdges = [[hoX0, hoY0, hoX1, hoY0], [hoX1, hoY0, hoX1, hoY1], [hoX1, hoY1, hoX0, hoY1], [hoX0, hoY1, hoX0, hoY0]].map(([x, y, x2, y2]) => {
    const len = Math.hypot(x2 - x, y2 - y) + 0.4; const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 0.4), hoM); m.castShadow = m.receiveShadow = true; m.userData = { x, y, x2, y2, len }; add(m); return m; });
  const houseOutline = { centre: [(hoX0 + hoX1) / 2, (hoY0 + hoY1) / 2, 1], set(p) { p = clamp(p);
    hoEdges.forEach((m, i) => { const k = ease(prog(p, i * 0.22, i * 0.22 + 0.34)); const { x, y, x2, y2, len } = m.userData; m.visible = k > 0.01; if (!m.visible) return;
      m.scale.set(Math.max(0.01, len * k), 1, 1); m.position.copy(P(x + (x2 - x) * k / 2, y + (y2 - y) * k / 2, GT + 0.4)); m.rotation.y = Math.atan2(-(y2 - y), x2 - x); }); } };
  reg(() => houseOutline.set(0));

  // stone survey marker (front-left corner) with a BLANK number plate
  const stG = add(new THREE.Group()); stG.position.copy(P(2.9, 3.0, 0)); stG.rotation.y = 0.25;
  { const s = rbox(stG, 1.8, 3.2, 1.8, 0.18, std('#A7A49C', { roughness: 0.95 })); s.position.y = 1.3;
    const lt = liveTex(256, 200); lt.paint('p', (x, w, h) => { x.fillStyle = '#ECE6DA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6F6A60'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
      font(x, 30, 800); x.fillStyle = '#4A453E'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SURVEY', w / 2, 56); x.fillText('NO.', w / 2, 92); blankLine(x, 50, w - 50, 150, '#6F6A60', 7); });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.74), new THREE.MeshStandardMaterial(decal({ map: lt.tex, roughness: 0.8 }))); f.scale.setScalar(1.6); f.position.set(0, 2.0, 0.9 + 0.05); stG.add(f); }
  const stone = { top: () => toPlan(stG, 0, 3.4, 0), set(p) { p = clamp(p); stG.visible = p > 0.01; stG.scale.set(1, Math.max(0.001, Math.min(1.08, backOut(p))), 1); } };
  reg(() => stone.set(0));

  // teal "area" cover over the plot (grows front → back); colour arg for reuse
  const covM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const cov = add(new THREE.Mesh(new THREE.BoxGeometry(29, 0.06, 1), covM)); cov.renderOrder = 2;
  const cover = { set(p, frac = 1, color = TEAL, a = 0.6) { p = clamp(p); cov.visible = p > 0.01 && frac > 0.01; if (!cov.visible) return; const d = 39 * frac; cov.scale.z = d; cov.position.copy(P(15, 0.5 + d / 2, GT + 0.06)); covM.color.set(color); covM.opacity = a * p; } };
  reg(() => cover.set(0));

  // ---------- standing board (rounded frame + canvas face 0.05 proud), rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, GT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std(o.leg || '#4A5A70', { roughness: 0.6 }); if (legs && !o.easel) [-w * 0.34, w * 0.34].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.24, legs + 0.3, 0.24), legM); l.position.set(dx, (legs + 0.3) / 2, -0.2); l.castShadow = true; rise.add(l); });
    const holder = new THREE.Group(); rise.add(holder); if (o.tilt) { holder.position.y = legs; holder.rotation.x = o.tilt; holder.position.z = 0.0; }
    const by = o.tilt ? h / 2 : legs + h / 2;
    const back = rbox(holder, w + 0.36, h + 0.36, 0.24, 0.1, std(o.frame || '#E5DCCD', { roughness: 0.7 })); back.position.set(0, by, 0);
    const lt = liveTex(Math.round(w * (o.px || 110)), Math.round(h * (o.px || 110)));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: lt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: lt.tex, emissiveIntensity: o.glow ?? 0.14 })));
    face.position.set(0, by, 0.12 + 0.05); holder.add(face);
    if (o.easel) { const em = std('#9B6A43', { roughness: 0.7 }); const H = legs + h * 0.9;
      [[-w * 0.36, -0.35, 0.06], [w * 0.36, -0.35, -0.06]].forEach(([dx, dz, rz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.26, H, 0.26), em); l.position.set(dx, H / 2, dz); l.rotation.z = rz; l.rotation.x = -0.12; l.castShadow = true; rise.add(l); });
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.26, H, 0.26), em); bl.position.set(0, H / 2 - 0.1, -1.7); bl.rotation.x = 0.32; bl.castShadow = true; rise.add(bl);
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.22, 0.6), em); ledge.position.set(0, legs - 0.05, 0.35); ledge.castShadow = true; rise.add(ledge); }
    const redraw = (k, ...args) => lt.paint(k, (cx, cw, ch) => draw(cx, cw, ch, ...args)); redraw('init');
    const b = { g, rise, w, h, legs, redraw, at: (u, v, d = 0.3) => toPlan(holder, (u - 0.5) * w, by + (0.5 - v) * h, 0.17 + d), top: () => toPlan(holder, 0, by + h / 2 + 0.7, 0.2),
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    reg(() => b.set(0)); return b; }

  // the conversion order board: hl = [survey, area, use] highlight 0..1 (orange); tick = teal tick on "new use"; hc = highlight colour
  const order = board(7.5, 15, 0.22, 6.6, 7.6, 1.8, (x, w, h, hl = [], tick = 0, hc = ORANGE) => { paper(x, w, h); header(x, w, 'CONVERSION ORDER', ORANGE, 140, 58);
    font(x, 30, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('AGRICULTURE  \u2192  NON-AGRICULTURE  ·  SAMPLE', w / 2, 186);
    ['Survey no.', 'Area converted', 'New use'].forEach((n, i) => { const yy = 290 + i * 140; const a = clamp(hl[i] || 0);
      if (a > 0) { x.save(); x.globalAlpha = a; x.fillStyle = hc === TEAL ? 'rgba(43,179,168,0.2)' : 'rgba(239,75,6,0.18)'; x.strokeStyle = hc; x.lineWidth = 9; x.beginPath(); x.roundRect(34, yy - 50, w - 68, 112, 20); x.fill(); x.stroke(); x.restore(); }
      font(x, 44, 800); x.fillStyle = INKC; x.textAlign = 'left'; x.fillText(n, 64, yy); blankLine(x, 64, w - 64, yy + 44); });
    tickMark(x, w - 110, 560, tick, 1.6);
    x.setLineDash([12, 9]); x.strokeStyle = '#B8A894'; x.lineWidth = 5; x.strokeRect(w - 230, h - 190, 180, 120); x.setLineDash([]); font(x, 22, 700); x.fillStyle = '#B8A894'; x.textAlign = 'center'; x.fillText('seal', w - 140, h - 130);
    sampleMark(x, w, h, h - 40, 28); }, { frame: '#E5DCCD' });

  // magnifier: ring + glass + handle (lens faces +z)
  const mgG = add(new THREE.Group());
  { const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 12, 40), std('#2E3B4E', { roughness: 0.35, metalness: 0.5 })); rim.castShadow = true; mgG.add(rim);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(1.0, 36), new THREE.MeshStandardMaterial({ color: '#BFE6F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false })); mgG.add(gl);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.9, 12), std(ORANGE, { roughness: 0.5 })); hd.position.set(0.95, -1.55, 0); hd.rotation.z = 0.55; hd.castShadow = true; mgG.add(hd); }
  const magnifier = { set(p, pos = [10, 14, 5], rotY = 0.2) { p = clamp(p); mgG.visible = p > 0.01; if (!mgG.visible) return; mgG.position.copy(P(pos[0], pos[1], pos[2])); mgG.rotation.set(0, rotY, 0); mgG.scale.setScalar(Math.max(0.001, 1.4 * Math.min(1, backOut(p)))); } };
  reg(() => magnifier.set(0));

  // layout-plan board on an easel: a road down the middle, 12 plots numbered but blank; lit = plot index lit teal (−1 none), litA alpha
  const layout = board(22.5, 15, -0.32, 6.4, 4.8, 3.2, (x, w, h, lit = -1, litA = 0) => { x.fillStyle = '#F4F1EA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5F92'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = '#2F5F92'; x.fillRect(5, 5, w - 10, 70); font(x, 34, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LAYOUT PLAN · SAMPLE', w / 2, 42);
    const gx0 = 40, gx1 = w - 40, gy0 = 100, gy1 = h - 50, rw = 56, mid = (gx0 + gx1) / 2; x.fillStyle = '#C9C2B6'; x.fillRect(mid - rw / 2, gy0, rw, gy1 - gy0);
    x.strokeStyle = '#F4F1EA'; x.lineWidth = 4; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(mid, gy0 + 8); x.lineTo(mid, gy1 - 8); x.stroke(); x.setLineDash([]);
    font(x, 18, 800); x.save(); x.translate(mid, (gy0 + gy1) / 2); x.rotate(-Math.PI / 2); x.fillStyle = '#7C766C'; x.fillText('ROAD', 0, 0); x.restore();
    const cols = [[gx0, mid - rw / 2], [mid + rw / 2, gx1]], rows = 3; let n = 0;
    cols.forEach(([a, b]) => { const cw2 = (b - a) / 2, rh = (gy1 - gy0) / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) { n++; const px = a + c * cw2, py = gy0 + r * rh;
      x.fillStyle = (n - 1) === lit ? `rgba(43,179,168,${0.25 + 0.6 * litA})` : '#FFFFFF'; x.fillRect(px + 4, py + 4, cw2 - 8, rh - 8); x.strokeStyle = (n - 1) === lit && litA > 0.3 ? TEAL : '#8C9AAE'; x.lineWidth = (n - 1) === lit ? 7 : 3; x.strokeRect(px + 4, py + 4, cw2 - 8, rh - 8);
      font(x, 30, 800); x.fillStyle = '#51607A'; x.textAlign = 'center'; x.fillText(String(n), px + cw2 / 2, py + rh / 2); } });
    font(x, 18, 800); x.fillStyle = 'rgba(217,58,43,0.6)'; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w / 2, h - 24); }, { easel: true, frame: '#D9D2C4', px: 100 });

  // ---------- 3D chain: four links in a row + plaques; set(p) builds them; glow(i, a)
  const CH_X = [9, 13, 17, 21], CH_Y = 12, CH_Z = 8.6, PL_Y = [-3.1, -4.8, -3.1, -4.8];
  const chainG = add(new THREE.Group());
  const linkGeo = new THREE.TorusGeometry(1.35, 0.3, 14, 40);
  const LAB = ['CONVERSION', 'LAYOUT APPROVAL', 'BUILDING PLAN', 'LOAN'];
  const links = CH_X.map((x, i) => { const m = std('#C9D2DE', { roughness: 0.35, metalness: 0.55, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const g = new THREE.Group(); g.position.copy(P(x, CH_Y, CH_Z)); chainG.add(g);
    const l = new THREE.Mesh(linkGeo, m); l.scale.set(1.75, 1, 1); l.castShadow = true; if (i % 2) l.rotation.x = Math.PI / 2; g.add(l);
    const lt = liveTex(620, 170); lt.paint('l', (x2, w, h) => { x2.fillStyle = PAPER; x2.fillRect(0, 0, w, h); x2.fillStyle = i ? NAVYC : ORANGE; x2.fillRect(0, 0, 18, h); x2.fillRect(w - 18, 0, 18, h);
      font(x2, LAB[i].length > 12 ? 54 : 62, 800); x2.fillStyle = INKC; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText(LAB[i], w / 2, h / 2 + 2); });
    const pl = new THREE.Group(); pl.position.set(0, PL_Y[i], 0.4); g.add(pl);
    rbox(pl, 5.0, 1.46, 0.22, 0.08, std('#20324A'));
    const f = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.3), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.z = 0.11 + 0.05; pl.add(f);
    const hl = -PL_Y[i] - 1.6 - 0.7; const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, hl, 6), std('#2A2420')); hook.position.set(0, -1.6 - hl / 2, 0.4); g.add(hook);
    return { g, m, l, pl }; });
  const chain = { at: (i) => [CH_X[i], CH_Y, CH_Z], plaque: (i) => [CH_X[i], CH_Y, CH_Z + PL_Y[i]], end: [CH_X[3] + 5.2, CH_Y, CH_Z - 1],
    set(p, spin = 0) { p = clamp(p); chainG.visible = p > 0.01; if (!chainG.visible) return;
      links.forEach((L, i) => { const k = backOut(prog(p, i * 0.2, i * 0.2 + 0.35)); L.g.visible = k > 0.01; L.g.scale.setScalar(Math.max(0.001, Math.min(1.08, k))); L.g.position.copy(P(CH_X[i] - 2 * (1 - Math.min(1, k)), CH_Y, CH_Z + 0.12 * Math.sin(spin + i))); }); },
    glow(i, a, col = ORANGE) { const L = links[i]; L.m.emissive.set(col); L.m.emissiveIntensity = 0.85 * clamp(a); L.m.color.set('#C9D2DE').lerp(new THREE.Color(col), 0.6 * clamp(a)); } };
  reg(() => { chain.set(0); links.forEach((_, i) => chain.glow(i, 0)); });

  // ---------- floating 3D cards: slab + painted face. kinds: doc (600×760), sq (640×640), wide (800×400). set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color,alpha})
  function makeCard(cw, chh) {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(cw, chh); const bodyM = std(NAVYC, { roughness: 0.45, metalness: 0.1 });
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const faceM = new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), faceM); face.position.z = 0.115 + 0.05; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { g, paint: (k, fn) => tx.paint(k, fn), at: (u, v, d = 0.3) => toPlan(tilt, (u - 0.5) * curW, (0.5 - v) * curH, d),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.3; tilt.rotation.x = o.tilt ?? -0.1; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || NAVYC);
        const a = o.alpha ?? 1; const tr = a < 0.999; bodyM.transparent = tr; bodyM.opacity = a; faceM.opacity = a; slab.castShadow = !tr; bodyM.depthWrite = !tr; } };
    reg(() => { g.visible = false; });
    return c; }
  const docs = [makeCard(600, 760), makeCard(600, 760), makeCard(600, 760)];
  const sq = [makeCard(640, 640), makeCard(640, 640), makeCard(640, 640)];
  const wide = [makeCard(800, 400), makeCard(800, 400)];

  // painters for the small cards
  const paintQuestion = (x, w, h) => { x.fillStyle = '#20324A'; x.fillRect(0, 0, w, h); x.strokeStyle = ORANGE; x.lineWidth = 14; x.strokeRect(24, 24, w - 48, h - 48);
    font(x, 380, 700, 'C'); x.fillStyle = ORANGE; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h / 2 - 40); font(x, 40, 800); x.fillStyle = '#fff'; x.fillText('CONVERTED?', w / 2, h - 110); };
  const paintRules = (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = '#2F5F92'; x.fillRect(0, 0, w, 130);
    font(x, 52, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('RULES CHANGE', w / 2, 68);
    x.strokeStyle = TEAL; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.arc(w / 2, 330, 110, -Math.PI * 0.15, Math.PI * 1.45); x.stroke();
    x.fillStyle = TEAL; x.beginPath(); const ax = w / 2 + 110 * Math.cos(-Math.PI * 0.15), ay = 330 + 110 * Math.sin(-Math.PI * 0.15); x.moveTo(ax + 42, ay - 6); x.lineTo(ax - 32, ay - 30); x.lineTo(ax - 4, ay + 46); x.closePath(); x.fill();
    font(x, 50, 800); x.fillStyle = INKC; x.fillText('CHECK CURRENT', w / 2, 540); };
  const paintKhata = (x, w, h) => docFields(x, w, h, 'KHATA', '#4C4A47', ['Owner', 'Property ID', 'Ward'], []);
  const paintBubble = (x, w, h, text, grey = 0) => { const c = new THREE.Color('#FFFFFF').lerp(new THREE.Color('#9AA0A8'), grey);
    x.fillStyle = '#' + c.getHexString(); x.beginPath(); x.roundRect(20, 20, w - 40, h - 110, 60); x.fill(); x.beginPath(); x.moveTo(150, h - 92); x.lineTo(110, h - 10); x.lineTo(240, h - 92); x.closePath(); x.fill();
    const ws = text.split(' '), half = Math.ceil(ws.length / 2), l1 = '\u201C' + ws.slice(0, half).join(' '), l2 = ws.slice(half).join(' ') + '\u201D', cy = (h - 90) / 2 + 12;
    font(x, 92, 700, 'C'); x.fillStyle = grey > 0.5 ? '#5E646C' : INKC; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(l1, w / 2, cy - 52); x.fillText(l2, w / 2, cy + 46);
    if (grey > 0.6) { x.strokeStyle = 'rgba(217,58,43,' + (grey - 0.6) * 2.2 + ')'; x.lineWidth = 10; x.beginPath(); x.moveTo(70, cy); x.lineTo(w - 70, cy); x.stroke(); } };
  // a survey outline: mode 'part' = order covers only the left half (other half flashes red); mode 'split' = a split plot whose new number is on no order
  const paintPartial = (x, w, h, mode = 'part', fl = 0) => { paper(x, w, h); header(x, w, mode === 'part' ? 'ORDER COVERS' : 'SPLIT PLOT', mode === 'part' ? ORANGE : '#4C4A47', 110, 50);
    const pts = [[90, 170], [w - 80, 150], [w - 60, 470], [110, 500]]; x.save(); x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.clip();
    if (mode === 'part') { x.fillStyle = 'rgba(43,179,168,0.35)'; x.fillRect(0, 0, w / 2, h); x.fillStyle = `rgba(217,58,43,${0.15 + 0.45 * fl})`; x.fillRect(w / 2, 0, w / 2, h); }
    else { x.fillStyle = 'rgba(160,150,140,0.18)'; x.fillRect(0, 0, w, h); x.fillStyle = `rgba(217,58,43,${0.15 + 0.45 * fl})`; x.fillRect(w * 0.58, 0, w, h); }
    x.restore(); x.strokeStyle = '#4A453E'; x.lineWidth = 8; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.stroke();
    x.setLineDash([18, 12]); x.lineWidth = 6; x.beginPath(); const sx = mode === 'part' ? w / 2 : w * 0.58; x.moveTo(sx, 140); x.lineTo(sx, 510); x.stroke(); x.setLineDash([]);
    font(x, 34, 800); x.textAlign = 'center'; x.textBaseline = 'middle';
    if (mode === 'part') { x.fillStyle = '#1F7F77'; x.fillText('COVERED', w / 4 + 20, 330); x.fillStyle = RED; x.fillText('NOT COVERED', w * 0.75 - 10, 330); }
    else { x.fillStyle = '#4A453E'; x.fillText('SURVEY NO.', w * 0.3, 330); x.fillStyle = RED; x.fillText('NEW NO.?', w * 0.8 - 10, 330); }
    font(x, 26, 800); x.fillStyle = '#7A6656'; x.fillText('SURVEY OUTLINE · NO REAL MAP', w / 2, 560); sampleMark(x, w, h, h - 34, 22); };
  const paintToken = (x, w, h, st = 0) => { paper(x, w, h); header(x, w, 'TOKEN PAYMENT', st > 0.5 ? TEAL : '#6B4A34', 120, 54);
    font(x, 110, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('\u20B9', 150, 300); blankLine(x, 220, w - 70, 330, '#A89886', 9);
    font(x, 36, 800); x.fillStyle = st > 0.5 ? '#1F7F77' : RED; x.fillText(st > 0.5 ? 'PAPERS CHECKED' : 'HOLD', w / 2, 450); sampleMark(x, w, h, h - 34, 22); };
  const STEPS = ['Conversion order', 'Land record', 'Layout plan', 'Numbers match', 'Plan approval?', 'Advocate check'];
  const paintChecklist = (x, w, h, shown = 6, ticked = 0) => { paper(x, w, h); header(x, w, 'NEXT STEPS', TEAL, 110, 52);
    STEPS.forEach((s, i) => { const a = clamp(shown - i); if (a <= 0) return; const yy = 168 + i * 80; x.save(); x.globalAlpha = a;
      x.strokeStyle = '#8C9AAE'; x.lineWidth = 5; x.strokeRect(50, yy - 26, 52, 52); font(x, 38, 800); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 130, yy + 2);
      const k = clamp(ticked - i); if (k > 0) { x.fillStyle = 'rgba(43,179,168,0.2)'; x.fillRect(50, yy - 26, 52, 52); tickMark(x, 78, yy, k, 0.9); } x.restore(); });
    sampleMark(x, w, h, h - 26, 20); };

  // ---------- teal dotted links between two plan points (pool of 3)
  function makeLink() { const m = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true }); const NL = 28;
    const dots = Array.from({ length: NL }, () => add(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), m)));
    const l = { set(a, b, p = 1, alpha = 1, lift = 0.5, col = TEAL) { p = clamp(p); m.opacity = alpha; m.color.set(col); const A = P(...a), B = P(...b), M = A.clone().add(B).multiplyScalar(0.5); M.y += lift;
      const cv = new THREE.QuadraticBezierCurve3(A, M, B); dots.forEach((d, i) => { const u = (i + 0.5) / NL; d.visible = alpha > 0.01 && p >= (i + 1) / NL; if (d.visible) d.position.copy(cv.getPoint(u)); }); } };
    reg(() => dots.forEach((d) => (d.visible = false))); return l; }
  const dlinks = [makeLink(), makeLink(), makeLink()];

  // ---------- padlock (body + shackle); set(p, [x,y,z], open 0..1, state 'lock' | 'free')
  const plG = add(new THREE.Group()); const plBodyM = std('#3A3A44', { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { const b = rbox(plG, 1.5, 1.25, 0.6, 0.14, plBodyM); b.position.y = 0.62; }
  const shG = new THREE.Group(); plG.add(shG); { const s = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.12, 10, 24, Math.PI), std('#C9D2DE', { roughness: 0.3, metalness: 0.7 })); s.castShadow = true; shG.add(s);
    [-0.48, 0.48].forEach((dx) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 10), std('#C9D2DE', { roughness: 0.3, metalness: 0.7 })); l.position.set(dx, -0.2, 0); shG.add(l); }); }
  const keyhole = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshBasicMaterial(decal({ color: '#111' }))); keyhole.position.set(0, 0.6, 0.31 + 0.02); plG.add(keyhole);
  const padlock = { set(p, pos = [24, 11, 3], open = 0, free = 0) { p = clamp(p); plG.visible = p > 0.01; if (!plG.visible) return; plG.position.copy(P(pos[0], pos[1], pos[2])); plG.rotation.y = -0.2;
    plG.scale.setScalar(Math.max(0.001, 1.5 * Math.min(1.08, backOut(p)))); const o = ease(open); shG.position.set(o * 0.48, 1.45 + 0.5 * o, 0); shG.rotation.y = o * 1.2;
    plBodyM.color.set('#3A3A44').lerp(new THREE.Color(TEAL), clamp(free)); plBodyM.emissive.set(free > 0.5 ? TEAL : RED); plBodyM.emissiveIntensity = free > 0.5 ? 0.3 : 0.35 * (1 - open); } };
  reg(() => padlock.set(0));

  // ---------- paper stack (land papers) for the checklist
  const stkG = add(new THREE.Group()); stkG.position.copy(P(13, 12, GT)); stkG.rotation.y = 0.12;
  const sheets = [0, 1, 2, 3, 4].map((i) => { const m = rbox(stkG, 5.2, 0.16, 6.4, 0.05, std(i % 2 ? '#F4EDE2' : '#FBF6EE', { roughness: 0.9 })); m.position.set((i % 2 - 0.5) * 0.25, 0.08 + i * 0.2, (i % 3 - 1) * 0.15); m.rotation.y = (i - 2) * 0.05; return m; });
  const stack = { top: () => toPlan(stkG, 0, 1.2, 0), set(p) { p = clamp(p); stkG.visible = p > 0.01; if (!stkG.visible) return; sheets.forEach((s, i) => { const k = ease(prog(p, i * 0.12, i * 0.12 + 0.4)); s.visible = k > 0.01; s.position.y = 0.08 + i * 0.2 + (1 - k) * 2.5; }); } };
  reg(() => stack.set(0));

  // ---------- NEXT DOOR: the sunk neighbour tile (left) — a green patch cut into plots by pegs + a thin road, red outline ("unconverted")
  const NX0 = -29, NX1 = -6, NY0 = 1, NY1 = 39, RX = (NX0 + NX1) / 2, RW = 2.6;
  const nbFarm = farm(NX0, NX1, NY0, NY1, NZ, { skip: (xx) => Math.abs(xx - RX) < RW / 2 + 0.6 });
  const nbG = add(new THREE.Group()); const nbTop = NZ + 0.32;
  const roadM = std('#8E8A84', { roughness: 0.95 }); const road = new THREE.Mesh(new THREE.BoxGeometry(RW, 0.12, NY1 - NY0 + 2), roadM); road.receiveShadow = true; road.position.copy(P(RX, (NY0 + NY1) / 2 - 1, nbTop + 0.06)); nbG.add(road);
  const chalkM = std('#F4F1EA', { roughness: 0.7 }); const chalk = [];
  const PX = [NX0 + 0.9, RX - RW / 2 - 0.3, RX + RW / 2 + 0.3, NX1 - 0.9], PY = [NY0 + 0.9, 10.3, 19.8, 29.3, NY1 - 0.9];
  PX.forEach((xx) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, PY[4] - PY[0]), chalkM); m.position.copy(P(xx, (PY[0] + PY[4]) / 2, nbTop + 0.36)); nbG.add(m); chalk.push(m); });
  [[PX[0], PX[1]], [PX[2], PX[3]]].forEach(([a, b]) => PY.forEach((yy) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.05, 0.16), chalkM); m.position.copy(P((a + b) / 2, yy, nbTop + 0.36)); nbG.add(m); chalk.push(m); }));
  const nbPegM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.2 });
  const nbPegs = []; PX.forEach((xx) => PY.forEach((yy) => { const g = new THREE.Group(); g.position.copy(P(xx, yy, nbTop)); nbG.add(g); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 1.5, 8), nbPegM); c.position.y = 0.75; c.castShadow = true; g.add(c); nbPegs.push(g); }));
  const redM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.6 });
  const rE = [[NX0 - 0.6, NY0 - 0.6, NX1 + 0.6, NY0 - 0.6], [NX1 + 0.6, NY0 - 0.6, NX1 + 0.6, NY1 + 0.6], [NX1 + 0.6, NY1 + 0.6, NX0 - 0.6, NY1 + 0.6], [NX0 - 0.6, NY1 + 0.6, NX0 - 0.6, NY0 - 0.6]];
  const redEdges = rE.map(([x, y, x2, y2]) => { const len = Math.hypot(x2 - x, y2 - y) + 0.5; const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.3, 0.5), redM); m.userData = { x, y, x2, y2, len }; nbG.add(m); return m; });
  const nb = { centre: [RX, 20, NZ + 1], tag: [RX, NY0 + 4, NZ + 3], farm: nbFarm, cutPlot: [(PX[2] + PX[3]) / 2, (PY[0] + PY[1]) / 2, nbTop + 0.5],
    set(p, cut = 1, red = 0, dim = 0) { p = clamp(p); nbFarm.set(p, 0, dim); nbG.visible = p > 0.01; if (!nbG.visible) return;
      const k = clamp(cut); road.visible = k > 0.01; road.scale.z = Math.max(0.01, ease(prog(k, 0, 0.5))); road.position.copy(P(RX, NY0 - 1 + (NY1 - NY0 + 2) * road.scale.z / 2, nbTop + 0.06 + (1 - Math.min(1, ease(p))) * -0.6));
      roadM.color.set('#8E8A84').lerp(cGrey, dim * 0.5);
      chalk.forEach((m) => { m.visible = k > 0.4; }); chalkM.color.set('#F4F1EA').lerp(cGrey, dim * 0.6);
      nbPegs.forEach((g, i) => { const q = backOut(prog(k, 0.3 + (i % 5) * 0.08, 0.6 + (i % 5) * 0.08)); g.visible = q > 0.01; g.scale.set(1, Math.max(0.001, Math.min(1.1, q)), 1); });
      nbPegM.color.set(ORANGE).lerp(cGrey, dim * 0.6); nbPegM.emissiveIntensity = 0.2 * (1 - dim);
      redM.emissiveIntensity = 0.6 * (1 - 0.6 * dim); redM.color.set(RED).lerp(cGrey, dim * 0.4);
      redEdges.forEach((m, i) => { const q = ease(prog(red, i * 0.22, i * 0.22 + 0.34)); const { x, y, x2, y2, len } = m.userData; m.visible = q > 0.01; if (!m.visible) return;
        m.scale.set(Math.max(0.01, len * q), 1, 1); m.position.copy(P(x + (x2 - x) * q / 2, y + (y2 - y) * q / 2, nbTop + 0.2)); m.rotation.y = Math.atan2(-(y2 - y), x2 - x); }); } };
  reg(() => { nb.set(0); });

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 3 },
    plot: { s: 22, yaw: -0.4, pitch: 0.98, tx: 1080, ty: 600, fx: 15, fy: 20, fz: 1.5 },
    low: { s: 26, yaw: -0.35, pitch: 0.62, tx: 1100, ty: 620, fx: 15, fy: 18, fz: 2 },
    order: { s: 56, yaw: -0.15, pitch: 1.14, tx: 1180, ty: 540, fx: 7.5, fy: 15, fz: 5.6 },
    cards: { s: 54, yaw: -0.05, pitch: 1.12, tx: 1180, ty: 560, fx: 15, fy: 11, fz: 5.2 },
    layout: { s: 60, yaw: 0.2, pitch: 1.12, tx: 1200, ty: 540, fx: 22.5, fy: 15, fz: 5.6 },
    chain: { s: 46, yaw: -0.12, pitch: 1.1, tx: 1180, ty: 640, fx: 15, fy: 12, fz: 7 },
    stone: { s: 70, yaw: -0.25, pitch: 1.05, tx: 1180, ty: 560, fx: 3, fy: 3, fz: 1.4 },
    nb: { s: 22, yaw: 0.35, pitch: 0.95, tx: 1180, ty: 620, fx: -17.5, fy: 20, fz: NZ + 1 },
    stack: { s: 58, yaw: -0.15, pitch: 1.05, tx: 1180, ty: 580, fx: 16.5, fy: 12, fz: 4.6 } };

  const G = { root, W, NZ, GT, field, pegs: pegSet, houseOutline, stone, cover, order, magnifier, layout, chain, docs, sq, wide, dlinks, padlock, stack, nb, cams,
    paintRecord, paintAgreement, paintOrderCard, paintQuestion, paintRules, paintKhata, paintBubble, paintPartial, paintToken, paintChecklist,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
