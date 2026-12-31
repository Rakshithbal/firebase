// Y24 guidance-value kit (Guidance value in Karnataka explained · Paper Trail). The 30×40 plot (orange outline) with a cream house at the back right,
// a BLANK "GUIDANCE VALUE · SAMPLE" signboard planted on the plot, three generic area zones with small blank area signs (no real map), price tags on
// stands whose height can change (no numbers), a balance scale (guidance value vs deed price) that tips, a SAMPLE stamp-duty receipt card, a generic
// "official website" screen board (no portal name, no logo), a sub-registrar counter block (no people), a dotted link, a calendar card (no dates),
// a SAMPLE sale-deed board with a pen that scribbles a lower price (turns red), a budget bar with a "duty + fee" segment, a teal folder.
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No values, rates, percentages, section numbers, names or logos anywhere.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Boards/cards repaint only when their key changes.
//
// Coordinates: plan feet like khata.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — faces sit ≥ 0.05 ft proud of their bodies with polygonOffset; decals on the plot ≥ 0.04 ft up.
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

// ---- shared canvas painters (exported so chapters can repaint boards/cards)
export const font = (x, s, w = 800, f = 'Inter') => (x.font = `${w} ${s}px ${f === 'Inter' ? 'Inter, Arial' : '"Cormorant", Georgia'}`);
export function sampleMark(x, w, h, y = h - 34, s = 26) { x.save(); font(x, s, 800); x.fillStyle = 'rgba(217,58,43,0.55)'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w / 2, y); x.restore(); }
export function blankLine(x, x0, x1, y, col = '#A89886', lw = 6) { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); }
export function header(x, w, text, band = NAVYC, hb = 120, size = 54, fg = '#FFFFFF') { x.fillStyle = band; x.fillRect(0, 0, w, hb); font(x, size, 800); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, hb / 2 + 2); }
export function paper(x, w, h, edge = '#D9CDBE') { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = edge; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); }

export function buildGuidance(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- plot outline + soft sand fill (as khata.js, copied)
  const plotG = add(new THREE.Group());
  const fillM = new THREE.MeshBasicMaterial(decal({ color: '#F6D7B4', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(29.2, 39.2), fillM); fill.rotation.x = -Math.PI / 2; fill.position.copy(P(15, 20, 0.04)); plotG.add(fill);
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const edges = [[0.4, 29.6, 0.4, 0.4], [29.6, 29.6, 0.4, 39.6], [29.6, 0.4, 39.6, 39.6], [0.4, 0.4, 39.6, 0.4]].map(([x0, x1, y0, y1]) => {
    const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.22), edgeM); m.userData = { x0, y0, x1, y1, len }; plotG.add(m); return m; });
  const plot = { set(p) { p = clamp(p); plotG.visible = p > 0.01; fillM.opacity = 0.35 * ease(p);
    edges.forEach((m, i) => { const k = ease(prog(p, i * 0.2, i * 0.2 + 0.4)); const { x0, y0, x1, y1, len } = m.userData; m.visible = k > 0.01;
      m.scale.set(Math.max(0.01, len * k), 1, 1); m.position.copy(P(x0 + (x1 - x0) * k / 2, y0 + (y1 - y0) * k / 2, 0.08)); m.rotation.y = Math.atan2(-(y1 - y0), x1 - x0); }); } };
  reg(() => plot.set(0));

  // ---- cream house (back right)
  const plasterM = std('#F4E6D4', { roughness: 0.85 }), trimM = std('#C98A5E', { roughness: 0.7 }), doorM = std('#7A4A2C', { roughness: 0.6 }),
    glassM = std('#F3C68C', { roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.2 });
  const hG = add(new THREE.Group()); const hR = new THREE.Group(); hG.add(hR); const X0 = 17.5, X1 = 27.5, Y0 = 26, Y1 = 35, HH = 8;
  box(hR, X0, X1, Y0, Y1, 0, HH, plasterM); box(hR, X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y1 + 0.5, HH, HH + 0.4, trimM);
  [[X0 - 0.5, X1 + 0.5, Y0 - 0.5, Y0 - 0.15], [X0 - 0.5, X1 + 0.5, Y1 + 0.15, Y1 + 0.5], [X0 - 0.5, X0 - 0.15, Y0 - 0.15, Y1 + 0.15], [X1 + 0.15, X1 + 0.5, Y0 - 0.15, Y1 + 0.15]].forEach(([a, b, c, d]) => box(hR, a, b, c, d, HH + 0.4, HH + 1.1, plasterM));
  const hc = (X0 + X1) / 2; box(hR, hc - 1.1, hc + 1.1, Y0 - 0.12, Y0 + 0.05, 0, 6, doorM); box(hR, hc - 1.4, hc + 1.4, Y0 - 0.2, Y0 + 0.05, 6, 6.35, trimM);
  [[X0 + 0.9, hc - 1.9], [hc + 1.9, X1 - 0.9]].forEach(([a, b]) => { box(hR, a, b, Y0 - 0.1, Y0 + 0.05, 3, 5.4, glassM); box(hR, a - 0.2, b + 0.2, Y0 - 0.3, Y0 + 0.05, 2.7, 3, trimM); });
  box(hR, hc - 2, hc + 2, Y0 - 1.8, Y0, 0, 0.3, trimM);
  const house = { top: [hc, (Y0 + Y1) / 2, HH + 1.6], door: [hc, Y0 - 1, 0], set(p) { p = clamp(p); hG.visible = p > 0.01; hR.scale.set(1, Math.max(0.001, ease(p)), 1); } };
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

  // the main signboard on the plot: blank, "GUIDANCE VALUE · SAMPLE"; arg check = teal tick progress (ch5)
  const sign = board(8, 27, 0.18, 8, 4.6, 3.2, (x, w, h, check = 0) => { paper(x, w, h); header(x, w, 'GUIDANCE VALUE', NAVYC, 150, 74);
    font(x, 34, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.fillText('AREA ·  ·  ·  ·  · SAMPLE', w / 2, 205);
    [['Area', 290], ['Property type', 370], ['Value', 450]].forEach(([n, yy]) => { font(x, 34, 700); x.fillStyle = INKC; x.textAlign = 'left'; x.fillText(n, 60, yy); blankLine(x, 330, w - 70, yy + 8); });
    sampleMark(x, w, h, h - 26, 26);
    if (check > 0) { x.strokeStyle = TEAL; x.lineWidth = 22; x.lineCap = 'round'; x.lineJoin = 'round'; const a = Math.min(1, check * 2), b = Math.max(0, check * 2 - 1); x.beginPath(); x.moveTo(w - 210, 330);
      x.lineTo(w - 210 + 50 * a, 330 + 55 * a); if (b > 0) x.lineTo(w - 160 + 110 * b, 385 - 140 * b); x.stroke(); } }, { leg: '#4A5A70', frame: '#E5DCCD' });

  // three generic area zones on the front of the plot (tinted decal strips) + a small blank area sign each
  const zoneCols = ['#F2C38E', '#E9A877', '#F6DDB6'];
  const zones = [0, 1, 2].map((i) => { const m = new THREE.MeshBasicMaterial(decal({ color: zoneCols[i], transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    const me = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 18), m); me.rotation.x = -Math.PI / 2; me.position.copy(P(5.2 + i * 9.8, 11.5, 0.07)); me.visible = false; add(me);
    const s = board(5.2 + i * 9.8, 15.5, 0.12, 4.2, 2.6, 1.6, (x, w, h) => { paper(x, w, h); header(x, w, 'AREA ' + 'ABC'[i], ['#2F5F92', '#5A3F8C', '#2F7F6E'][i], 96, 50);
      blankLine(x, 50, w - 50, 170); blankLine(x, 50, w - 150, 220); font(x, 22, 800); x.fillStyle = 'rgba(217,58,43,0.55)'; x.textAlign = 'center'; x.fillText('SAMPLE', w / 2, h - 24); }, { leg: '#4A5A70' });
    return { m, me, s }; });
  const zone = { list: zones, set(p, i) { zones.forEach((z, j) => { if (i != null && i !== j) return; const k = ease(prog(p, j * 0.15, j * 0.15 + 0.55)); z.me.visible = k > 0.01; z.m.opacity = 0.55 * k; z.s.set(prog(p, 0.15 + j * 0.15, 0.6 + j * 0.15)); }); } };
  reg(() => zones.forEach((z) => { z.me.visible = false; z.m.opacity = 0; }));

  // ---- price tags on stands (pool of 3): set(p, [x, y], h, rotY); paint via redraw(key, label, accent, state) ; split(k) separates the two halves
  const TW2 = 3.6, TH2 = 2.2, NCH = 0.9, CUT = 0.45;
  const tagShape = (() => { const s = new THREE.Shape(); s.moveTo(-TW2 / 2 + NCH, TH2 / 2); s.lineTo(TW2 / 2, TH2 / 2); s.lineTo(TW2 / 2, -TH2 / 2); s.lineTo(-TW2 / 2 + NCH, -TH2 / 2); s.lineTo(-TW2 / 2, 0); s.closePath(); return s; })();
  const halfL = (() => { const s = new THREE.Shape(); s.moveTo(-TW2 / 2 + NCH, TH2 / 2); s.lineTo(CUT, TH2 / 2); s.lineTo(CUT, -TH2 / 2); s.lineTo(-TW2 / 2 + NCH, -TH2 / 2); s.lineTo(-TW2 / 2, 0); s.closePath();
    const hole = new THREE.Path(); hole.absarc(-TW2 / 2 + 0.75, 0, 0.22, 0, Math.PI * 2, true); s.holes.push(hole); return s; })();
  const halfR = (() => { const s = new THREE.Shape(); s.moveTo(CUT, TH2 / 2); s.lineTo(TW2 / 2, TH2 / 2); s.lineTo(TW2 / 2, -TH2 / 2); s.lineTo(CUT, -TH2 / 2); s.closePath(); return s; })();
  const exo = { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 };
  const halfGeo = [halfL, halfR].map((sh) => { const g = new THREE.ExtrudeGeometry(sh, exo); g.translate(0, 0, -0.09); return g; });
  function drawTag(x, w, h, label = 'PRICE', accent = ORANGE, state = '') { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = accent; x.fillRect(0, 0, w, 30); x.fillRect(0, h - 30, w, 30);
    const ws = label.split(' '); font(x, 86, 800); x.fillStyle = INKC; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (ws.length > 1) { x.fillText(ws[0], w / 2, h * 0.27); x.fillText(ws.slice(1).join(' '), w / 2, h * 0.5); } else x.fillText(label, w / 2, h * 0.38);
    font(x, 64, 700, 'C'); x.fillStyle = '#7A6656'; x.fillText('\u20B9', w / 2 - 130, h * 0.76); blankLine(x, w / 2 - 90, w / 2 + 160, h * 0.8, '#A89886', 7);
    if (state === 'x') { x.strokeStyle = RED; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(w / 2 - 150, h * 0.58); x.lineTo(w / 2 + 170, h * 0.84); x.stroke(); } }
  const poleM = std('#4A5A70', { roughness: 0.55 }), baseM = std('#2E3B4E', { roughness: 0.5 });
  function makeTag() {
    const g = add(new THREE.Group()); const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.3, 24), baseM); base.position.y = 0.15; base.castShadow = base.receiveShadow = true; g.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 10), poleM); pole.castShadow = true; g.add(pole);
    const hang = new THREE.Group(); g.add(hang);
    const lt = liveTex(600, 440); const faceM = new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false, transparent: true }));
    const bodyM = std('#E9DECF', { roughness: 0.7 });
    const glowM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    const halves = [0, 1].map((i) => { const hg = new THREE.Group(); hang.add(hg); const bm = bodyM.clone(); const b = new THREE.Mesh(halfGeo[i], bm); b.castShadow = true; hg.add(b);
      const fg = new THREE.PlaneGeometry(1.35, 2.0); const uv = fg.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, i === 0 ? uv.getX(k) * 0.5 : 0.5 + uv.getX(k) * 0.5);
      const f = new THREE.Mesh(fg, faceM); f.position.set(i === 0 ? CUT - 0.675 : CUT + 0.675, 0, 0.18); hg.add(f); return { hg, bm }; });
    const glow = new THREE.Mesh(new THREE.ShapeGeometry(tagShape), glowM); glow.scale.setScalar(1.14); glow.position.set(0.0, 0, -0.16); hang.add(glow);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), std('#2A2420')); g.add(str);
    let fade = 1;
    const tg = { g, redraw: (k, ...a) => lt.paint(k, (x, w, h) => drawTag(x, w, h, ...a)), top: [15, 12, 6],
      set(p, pos = [15, 12], h = 6, rotY = 0.2, swing = 0) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = backOut(p);
        g.position.copy(P(pos[0], pos[1], 0)); g.rotation.y = rotY; g.scale.setScalar(Math.max(0.001, 1.45 * (0.5 + 0.5 * Math.min(1, k))));
        const ph = Math.max(0.6, h * Math.min(1.05, k)); pole.scale.y = ph; pole.position.y = ph / 2; str.position.set(0, ph + 0.25, 0.12);
        hang.position.set(0, ph + 0.7 + TH2 / 2, 0.15); hang.rotation.z = swing; tg.top = toPlan(g, 0, ph + 1.6 + TH2, 0.2); },
      glow(a) { glowM.opacity = 0.8 * clamp(a); glow.visible = a > 0.01; },
      split(k, red = 0, alpha = 1) { k = ease(k); halves.forEach((hf, i) => { const sd = i ? 1 : -1; hf.hg.position.set(sd * 0.8 * k, -0.4 * k * i, 0); hf.hg.rotation.z = sd * -0.2 * k;
        hf.bm.color.set('#E9DECF').lerp(new THREE.Color(RED), clamp(red)); hf.bm.transparent = alpha < 0.999; hf.bm.opacity = alpha; }); faceM.opacity = alpha; },
      anchor: () => toPlan(hang, 0, TH2 / 2 + 0.4, 0.2) };
    reg(() => { g.visible = false; tg.glow(0); tg.split(0, 0, 1); });
    return tg;
  }
  const tags = [makeTag(), makeTag(), makeTag()];

  // ---- balance scale (guidance value vs deed price): base, post, beam (tilt), two level pans with a labelled block each
  const scG = add(new THREE.Group()); const SX = 15, SY = 13; scG.position.copy(P(SX, SY, 0));
  const brassM = std('#D9A441', { roughness: 0.35, metalness: 0.6 }), darkM = std('#3A3A44', { roughness: 0.5 });
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.2, 0.5, 32), darkM); b.position.y = 0.25; b.castShadow = b.receiveShadow = true; scG.add(b);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 7, 16), brassM); post.position.y = 3.75; post.castShadow = true; scG.add(post);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.45, 18, 14), brassM); knob.position.y = 7.4; scG.add(knob); }
  const beam = new THREE.Group(); beam.position.y = 7.2; scG.add(beam);
  { const bm = new THREE.Mesh(new THREE.BoxGeometry(9, 0.28, 0.28), brassM); bm.castShadow = true; beam.add(bm); }
  function makePan(side, label) { const hang = new THREE.Group(); scG.add(hang);
    const strM = std('#6B5A3A'); [[-0.9, 0.5], [0.9, 0.5], [0, -0.9]].forEach(([dx, dz]) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.1, 6), strM); s.position.set(dx * 0.5, -1.5, dz * 0.5); s.rotation.set(dz * 0.16, 0, -dx * 0.16); hang.add(s); });
    const pm = std('#D9A441', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.2, 0.3, 28), pm); pan.position.y = -3.1; pan.castShadow = pan.receiveShadow = true; hang.add(pan);
    const lt = liveTex(512, 256); lt.paint('l', (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = side < 0 ? NAVYC : '#6B4A34'; x.fillRect(0, 0, w, 70);
      font(x, 38, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(side < 0 ? 'GUIDANCE' : 'DEED', w / 2, 37);
      font(x, 34, 800); x.fillStyle = INKC; x.fillText(side < 0 ? 'VALUE' : 'PRICE', w / 2, 118); blankLine(x, 120, w - 120, 190); });
    const blk = rbox(hang, 2.4, 1.3, 1.0, 0.1, std('#E9DECF')); blk.position.y = -2.3;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, -2.3, 0.56); hang.add(f);
    return { hang, pm, side }; }
  const pans = [makePan(-1), makePan(1)];
  let scaleP = 0;
  const scale = { pos: [SX, SY], top: [SX, SY, 8.4], panAt: (i) => { const s = pans[i].hang; return toPlan(s, 0, -3.1, 0); },
    set(p) { scaleP = clamp(p); scG.visible = scaleP > 0.01; const k = backOut(scaleP); scG.scale.setScalar(Math.max(0.001, 1.25 * Math.min(1.1, k))); },
    tilt(v) { beam.rotation.z = -0.22 * v; pans.forEach((pn) => { const ex = pn.side * 4.3; pn.hang.position.set(Math.cos(beam.rotation.z) * ex, 7.2 + Math.sin(beam.rotation.z) * ex, 0); }); },
    glow(i, a) { pans[i].pm.emissiveIntensity = 0.7 * clamp(a); } };
  reg(() => { scale.set(0); scale.tilt(0); scale.glow(0, 0); scale.glow(1, 0); });

  // ---- floating 3D cards (pool of 6): slab with thickness + painted face. set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color})
  const slabM = std(NAVYC, { roughness: 0.45, metalness: 0.1 });
  function makeCard() {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(640, 640); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = 0.115 + 0.04; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { g, paint: (k, fn) => tx.paint(k, fn), at: (u, v) => toPlan(tilt, (u - 0.5) * curW, (0.5 - v) * curH, 0.3),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.3; tilt.rotation.x = o.tilt ?? -0.12; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || NAVYC); } };
    reg(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 6 }, makeCard);
  // painters for the common cards
  const paintReceipt = (x, w, h, stamp = 0) => { paper(x, w, h); header(x, w, 'STAMP DUTY RECEIPT', '#6B4A34', 110, 44);
    [170, 240, 310, 380, 450].forEach((yy, i) => blankLine(x, 60, i % 2 ? w - 200 : w - 60, yy)); font(x, 30, 800); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.fillText('\u20B9', 60, 530); blankLine(x, 100, 330, 540);
    if (stamp > 0) { x.save(); x.globalAlpha = stamp; x.translate(w - 150, 520); x.rotate(-0.2); x.strokeStyle = TEAL; x.lineWidth = 9; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.stroke(); font(x, 26, 800); x.fillStyle = TEAL; x.textAlign = 'center'; x.fillText('PAID', 0, 0); x.restore(); }
    sampleMark(x, w, h, h - 30, 24); };
  const paintCalendar = (x, w, h, flip = 0, ring = -1) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = '#2F5F92'; x.fillRect(0, 0, w, 120);
    [[150, 0], [w - 150, 0]].forEach(([cx]) => { x.fillStyle = '#20324A'; x.beginPath(); x.arc(cx, 18, 16, 0, 7); x.fill(); });
    for (let r = 0; r < 5; r++) for (let c2 = 0; c2 < 6; c2++) { const gx = 45 + c2 * 93, gy = 150 + r * 92; x.fillStyle = (r * 6 + c2) === ring ? ORANGE : '#E6DCCD'; x.fillRect(gx, gy, 80, 76); }
    if (flip > 0 && flip < 1) { x.save(); x.fillStyle = 'rgba(47,95,146,0.9)'; x.fillRect(0, 120, w, (h - 120) * (1 - Math.abs(1 - 2 * flip))); x.restore(); } };

  // ---- generic "official website" screen board (no logo, no real portal): browser bar + three search fields; arg hl = field index lit (-1 none), n = fields shown
  const site = board(7.5, 14, 0.32, 8.2, 5.6, 2.4, (x, w, h, hl = -1, n = 3) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = '#1C3557'; x.fillRect(0, 0, w, 90);
    ['#E86A5A', '#E8B84A', '#5AC28A'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(40 + i * 38, 45, 12, 0, 7); x.fill(); });
    x.fillStyle = '#fff'; x.beginPath(); x.roundRect(170, 22, w - 210, 46, 23); x.fill(); font(x, 24, 700); x.fillStyle = '#7C8AA0'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('official website  ·  generic', 195, 46);
    font(x, 48, 800); x.fillStyle = '#1C3557'; x.textAlign = 'center'; x.fillText('GUIDANCE VALUE', w / 2, 160); font(x, 26, 800); x.fillStyle = '#7C8AA0'; x.fillText('LOOK UP  ·  SAMPLE SCREEN', w / 2, 210);
    ['Location (village / ward)', 'Survey / property no.', 'Property type'].forEach((s, i) => { if (i >= n) return; const yy = 270 + i * 88; x.fillStyle = hl === i ? 'rgba(43,179,168,0.18)' : '#fff'; x.strokeStyle = hl === i ? TEAL : '#C5CEDB'; x.lineWidth = hl === i ? 6 : 3;
      x.beginPath(); x.roundRect(110, yy - 34, w - 220, 68, 14); x.fill(); x.stroke(); font(x, 28, 700); x.fillStyle = '#51607A'; x.textAlign = 'left'; x.fillText(s, 140, yy); });
    x.fillStyle = ORANGE; x.beginPath(); x.roundRect(w / 2 - 110, h - 74, 220, 52, 26); x.fill(); font(x, 26, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('SEARCH', w / 2, h - 48); }, { frame: '#2E3B4E', leg: '#2E3B4E', glow: 0.25 });

  // ---- sub-registrar counter block (no people): a small office box with a counter window, a ledge and a label board on top
  const ofG = add(new THREE.Group()); const OX = 22.5, OY = 15; ofG.position.copy(P(OX, OY, 0)); ofG.rotation.y = -0.3; const ofR = new THREE.Group(); ofG.add(ofR);
  { const wallM = std('#E9DECF', { roughness: 0.85 }), roofM = std('#2F5F92', { roughness: 0.6 }), winM = std('#2B3442', { roughness: 0.4 }), ledgeM = std('#9B6A43', { roughness: 0.6 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(7, 6, 4.5), wallM); b.position.y = 3; b.castShadow = b.receiveShadow = true; ofR.add(b);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.4, 5.1), roofM); roof.position.y = 6.2; roof.castShadow = true; ofR.add(roof);
    const win = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.2, 0.1), winM); win.position.set(0, 3.6, 2.3); ofR.add(win);
    const grille = std('#C9D2DE', { roughness: 0.4, metalness: 0.4 }); for (let i = -2; i <= 2; i++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.08), grille); bar.position.set(i * 0.8, 3.6, 2.4); ofR.add(bar); }
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(5, 0.22, 1.2), ledgeM); ledge.position.set(0, 2.4, 2.75); ledge.castShadow = true; ofR.add(ledge);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.6, 0.1), std('#7A4A2C')); door.position.set(-2.6, 1.8, 2.3); ofR.add(door); }
  const ofLabel = liveTex(1024, 200); ofLabel.paint('l', (x, w, h) => { x.fillStyle = NAVYC; x.fillRect(0, 0, w, h); x.strokeStyle = ORANGE; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    font(x, 70, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SUB-REGISTRAR OFFICE', w / 2, h / 2 + 4); });
  { const lb = rbox(ofR, 6.6, 1.4, 0.24, 0.08, std('#20324A')); lb.position.set(0, 7.3, 1.6); const f = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.25), new THREE.MeshBasicMaterial(decal({ map: ofLabel.tex, toneMapped: false })));
    f.position.set(0, 7.3, 1.6 + 0.17); ofR.add(f); }
  const office = { pos: [OX, OY], top: () => toPlan(ofG, 0, 8.6, 1.6), window: () => toPlan(ofG, 0, 3.6, 2.6),
    set(p) { p = clamp(p); ofG.visible = p > 0.01; const k = backOut(p); ofR.scale.set(1, Math.max(0.001, Math.min(1.08, k)), 1); } };
  reg(() => office.set(0));

  // ---- dotted link from the website board to the office window
  const linkCurve = new THREE.CatmullRomCurve3([P(9.5, 13, 6.5), P(13, 14, 10), P(18, 15, 8.5), P(21.6, 16.6, 3.8)], false, 'catmullrom', 0.5);
  const linkM = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true }); const NL = 40;
  const linkDots = Array.from({ length: NL }, (_, i) => { const d = add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), linkM)); d.position.copy(linkCurve.getPoint((i + 0.5) / NL)); return d; });
  const link = { mid: (() => { const v = linkCurve.getPoint(0.5); return [v.x, -v.z, v.y]; })(), set(p, a = 1) { p = clamp(p); linkM.opacity = a; linkDots.forEach((d, i) => (d.visible = a > 0.01 && p >= (i + 1) / NL)); } };
  reg(() => link.set(0));

  // ---- SAMPLE sale-deed board (standing) + a pen that scribbles a lower price (arg s = scribble 0..1, red = 0..1)
  const deed = board(15, 12, 0.05, 6.4, 7.4, 1.4, (x, w, h, s = 0, red = 0) => { paper(x, w, h); header(x, w, 'SALE DEED', '#4C4A47', 120, 60);
    [190, 250, 310, 370, 430, 490].forEach((yy, i) => blankLine(x, 60, i % 3 === 2 ? w - 220 : w - 60, yy));
    font(x, 38, 800); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('Price', 60, 590); font(x, 46, 700, 'C'); x.fillStyle = '#7A6656'; x.fillText('\u20B9', 200, 592); blankLine(x, 240, w - 70, 610);
    if (s > 0) { x.save(); x.strokeStyle = red > 0.5 ? RED : '#2A3E66'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); const n = Math.floor(40 * s);
      for (let i = 0; i <= n; i++) { const u = i / 40, px = 250 + u * (w - 340), py = 585 + Math.sin(u * 37) * 16 * (0.6 + 0.4 * Math.sin(u * 7)); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
      if (red > 0) { x.globalAlpha = clamp(red); x.strokeStyle = RED; x.lineWidth = 12; x.strokeRect(225, 545, w - 280, 90); } x.restore(); }
    sampleMark(x, w, h, h - 34, 26); }, { leg: '#4A5A70', frame: '#E5DCCD' });
  const penG = add(new THREE.Group()); { const bodyM = std('#20324A', { roughness: 0.4, metalness: 0.3 }); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3, 14), bodyM); b.position.y = 1.7; b.castShadow = true; penG.add(b);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 14), std('#C9A24A', { metalness: 0.6, roughness: 0.3 })); tip.rotation.x = Math.PI; tip.position.y = 0.2; penG.add(tip);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.6, 14), std(ORANGE)); cap.position.y = 3.2; penG.add(cap); }
  const pen = { set(p, u = 0) { p = clamp(p); penG.visible = p > 0.01; if (!penG.visible) return; const a = deed.at(0.3 + 0.55 * clamp(u), 0.79 + 0.02 * Math.sin(u * 37), 0.25 + 2 * (1 - p)); penG.position.copy(P(a[0], a[1], a[2])); penG.rotation.set(-0.5, 0, -0.45); } };
  reg(() => pen.set(0));

  // ---- budget bar: a long 3D bar, sand "price" part + orange "duty + fee" segment that grows (k)
  const barG = add(new THREE.Group()); const BX = 15, BY = 10; barG.position.copy(P(BX, BY, 0)); barG.rotation.y = 0.12;
  const barBase = rbox(barG, 1, 1.6, 1.6, 0.12, std('#F2C38E', { roughness: 0.7 })); const barSeg = rbox(barG, 1, 1.6, 1.62, 0.12, std(ORANGE, { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 }));
  const barStand = rbox(barG, 14, 0.4, 2.2, 0.1, std('#2E3B4E')); barStand.position.y = 0.2;
  const bar = { at: (u) => toPlan(barG, -6.5 + 13 * u, 2.6, 0.9), set(p, k = 0) { p = clamp(p); barG.visible = p > 0.01; if (!barG.visible) return; const L0 = 9 * ease(p), L1 = 3.4 * ease(k);
    barBase.scale.x = Math.max(0.01, L0); barBase.position.set(-6.5 + L0 / 2, 1.2, 0); barSeg.visible = k > 0.01; barSeg.scale.x = Math.max(0.01, L1); barSeg.position.set(-6.5 + L0 + L1 / 2 + 0.02, 1.2, 0); barStand.scale.x = Math.max(0.01, ease(prog(p, 0, 0.4))); } };
  reg(() => bar.set(0));

  // ---- teal folder (open lid) beside the deed for receipts
  const foG = add(new THREE.Group()); const FX = 23.5, FY = 9; foG.position.copy(P(FX, FY, 0)); foG.rotation.y = -0.35;
  const folderM = std(TEAL, { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.12 });
  const foBack = rbox(foG, 4.6, 3.4, 0.3, 0.08, folderM); foBack.position.set(0, 2.2, 0); foBack.rotation.x = -0.25;
  const foPocket = rbox(foG, 4.6, 2.0, 0.3, 0.08, folderM.clone()); foPocket.position.set(0, 1.5, 0.55); foPocket.rotation.x = -0.25; foPocket.material.color.set('#239A90');
  const foBase = rbox(foG, 5, 0.3, 2, 0.08, std('#2E3B4E')); foBase.position.y = 0.15;
  const foLt = liveTex(512, 128); foLt.paint('l', (x, w, h) => { font(x, 52, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('RECEIPTS + DEED', w / 2, h / 2); });
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.95), new THREE.MeshBasicMaterial(decal({ map: foLt.tex, transparent: true, toneMapped: false }))); f.position.set(0, 1.5, 0.55 + 0.2); f.rotation.x = -0.25; foG.add(f); }
  const folder = { slot: () => toPlan(foG, 0, 3.2, 0.3), pos: [FX, FY], set(p) { p = clamp(p); foG.visible = p > 0.01; foG.scale.setScalar(Math.max(0.001, Math.min(1.08, backOut(p)))); } };
  reg(() => folder.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 4 },
    sign: { s: 66, yaw: -0.3, pitch: 1.18, tx: 1180, ty: 520, fx: 8, fy: 27, fz: 5.6 },
    house: { s: 36, yaw: -0.45, pitch: 1.0, tx: 1200, ty: 600, fx: 15, fy: 27, fz: 5 },
    zones: { s: 28, yaw: -0.35, pitch: 0.9, tx: 1100, ty: 640, fx: 15, fy: 15, fz: 2.5 },
    front: { s: 36, yaw: -0.3, pitch: 1.12, tx: 1180, ty: 580, fx: 15, fy: 13, fz: 5 },
    scale: { s: 51, yaw: -0.22, pitch: 1.18, tx: 1180, ty: 560, fx: 15, fy: 13, fz: 5.5 },
    site: { s: 60, yaw: -0.05, pitch: 1.16, tx: 1180, ty: 540, fx: 7.5, fy: 14, fz: 5.2 },
    office: { s: 57, yaw: -0.5, pitch: 1.14, tx: 1180, ty: 560, fx: 22.5, fy: 15, fz: 4.4 },
    deed: { s: 63, yaw: -0.15, pitch: 1.18, tx: 1180, ty: 540, fx: 15, fy: 12, fz: 5.2 },
    folder: { s: 66, yaw: -0.5, pitch: 1.1, tx: 1180, ty: 560, fx: 22, fy: 10, fz: 2.8 } };

  const G = { root, W, plot, house, sign, zone, tags, scale, cards, paintReceipt, paintCalendar, site, office, link, deed, pen, bar, folder, cams,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
