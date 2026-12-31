// Y23 steel kit (Best TMT steel bars 2026 — compare by type, never by brand). Everything stands on the 30×40 lifted tile:
// three bundles of generic ribbed bars with BLANK grade tags, a big cut-away bar (teal hard skin · orange flexible core), a hero bar with generic rolled
// markings (grade box · size box · a plain generic symbol — no maker name, no real certification logo), a ranked list of blank name cards, a SAMPLE
// structural drawing that unrolls (grade box "as per design"), a SAMPLE bill, a SAMPLE test certificate, a plain flatbed truck (no logo) with one
// smudged bar, a tape measure + platform scale with a cut sample bar, a blank "weight per metre · from your engineer" chart, a delivery slip + pen,
// mud patch, concrete blocks, a tarpaulin, air arrows, two rust close-up bars (light film vs flaking), a cold-bend pin bench, a flame (mistake),
// a column cage with cover blocks + rising concrete, and two checklist boards. NO brand names, logos, weights, tolerances, bar sizes or prices.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like cracks20.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no coplanar surfaces — decal faces ≥ 0.05 ft proud with polygonOffset; overlapping boxes are offset.
// Canvas colours avoid the exact warm strings navy.js remaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYINK = '#0E2440', PAPER = '#FBF6EE', INKD = '#1B2A3C', GREYL = '#9A938A';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
function tickMark(x, cx, cy, s, col) { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 16 * s); x.stroke(); }

// rib texture for bars: diagonal ribs + two longitudinal ribs. u = around, v = along. rep = ribs per texture
function ribCanvas(base = '#8E959E', rib = '#C2C8CF', dark = '#5C626A') {
  return canvasTex(128, 64, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineCap = 'round'; for (const [u0, u1] of [[4, 60], [68, 124]]) { x.strokeStyle = dark; x.lineWidth = 9; x.beginPath(); x.moveTo(u0, h * 0.75); x.lineTo(u1, h * 0.3); x.stroke(); x.strokeStyle = rib; x.lineWidth = 5; x.beginPath(); x.moveTo(u0, h * 0.7); x.lineTo(u1, h * 0.25); x.stroke(); }
    x.fillStyle = rib; x.fillRect(62, 0, 4, h); x.fillRect(0, 0, 3, h); });
}

export function buildSteel(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const concM = std('#C9C1B4', { roughness: 0.9 }), standM = std('#5F6F86', { roughness: 0.6 }), woodM = std('#B08860', { roughness: 0.85 });

  // ---------------------------------------------------------------- bundles of ribbed bars (InstancedMesh), along plan y
  const BR = 0.15, BL = 15; const rib = ribCanvas(); rib.t.wrapS = rib.t.wrapT = THREE.RepeatWrapping; rib.t.repeat.set(1, BL / 0.32);
  const barGeo = new THREE.CylinderGeometry(BR, BR, BL, 10, 1); barGeo.rotateX(Math.PI / 2);   // axis along world z = plan −y
  const HEX = []; { const rows = [3, 4, 5, 4, 3]; let yy = 0; rows.forEach((n, r) => { for (let i = 0; i < n; i++) HEX.push([(i - (n - 1) / 2) * BR * 2.05, r * BR * 1.78]); }); }
  const BTOP = (HEX.reduce((m, p) => Math.max(m, p[1]), 0)) + BR * 2;
  const tagDraw = (label = 'GRADE', blank = true, q = 0) => (x, w, h) => { x.fillStyle = '#F4EBDD'; x.fillRect(0, 0, w, h); x.fillStyle = '#C9BBA8'; x.beginPath(); x.arc(w * 0.12, h * 0.22, 14, 0, 7); x.fill();
    inter(x, 64); x.fillStyle = '#4C4A47'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(label, 60, h * 0.3);
    x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.setLineDash([16, 12]); x.beginPath(); x.moveTo(60, h * 0.72); x.lineTo(w - 60, h * 0.72); x.stroke(); x.setLineDash([]);
    if (q > 0) { x.globalAlpha = q; x.fillStyle = ORANGE; x.beginPath(); x.roundRect(w - 150, h * 0.48, 100, 100, 16); x.fill(); x.fillStyle = '#fff'; inter(x, 64); x.textAlign = 'center'; x.fillText('?', w - 100, h * 0.48 + 54); x.globalAlpha = 1; } };
  function makeTag(parent) { const g = new THREE.Group(); parent.add(g); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8), standM); post.position.y = 0.6; post.castShadow = true; g.add(post);
    const back = rbox(g, 2.5, 1.5, 0.1, 0.04, std('#C9BBA8', { roughness: 0.7 })); back.position.y = 1.2 + 0.75;
    const cv = canvasTex(500, 300); const face = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, 1.95, 0.05 + 0.05); g.add(face);
    let key = null; return { g, redraw(k, ...a) { if (k === key) return; key = k; cv.x.clearRect(0, 0, 500, 300); tagDraw(...a)(cv.x, 500, 300); cv.t.needsUpdate = true; } }; }
  function makeBundle(tagLabel = 'GRADE') {
    const g = add(new THREE.Group()); const barM = std('#FFFFFF', { map: rib.t, roughness: 0.5, metalness: 0.25 });
    const inst = new THREE.InstancedMesh(barGeo, barM, HEX.length); inst.castShadow = inst.receiveShadow = true; inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage); g.add(inst);
    const cols = new Float32Array(HEX.length * 3).fill(1); inst.instanceColor = new THREE.InstancedBufferAttribute(cols, 3);
    const wireM = std('#3E4652', { roughness: 0.5, metalness: 0.3 }); const wires = [-BL * 0.32, BL * 0.32].map((dz) => { const w = new THREE.Mesh(new THREE.TorusGeometry(BR * 4.8, 0.05, 6, 24), wireM); w.position.set(0, BTOP * 0.5, dz); w.scale.set(1.05, 0.95, 1); g.add(w); return w; });
    const tag = makeTag(g); tag.g.position.set(0, 0, BL / 2 + 0.7); tag.redraw('b', tagLabel);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s1 = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3(), c = new THREE.Color();
    const b = { g, inst, tag, x: 15, y: 22.5, n: HEX.length,
      // a: rise/appear, x/y/z: centre (plan), roll: 0..1 roll-in from the left (−x), fan: bars spread out on the ground, lift: one bar (liftIdx) rises, tone: red 0..1, rust 0..1
      set(o = {}) { const a = clamp(o.a ?? 0); g.visible = a > 0.01; if (!g.visible) return; const lab = o.label || tagLabel, qq = Math.round(clamp(o.q ?? 0) * 10) / 10; tag.redraw(lab + qq, lab, true, qq); const x = o.x ?? b.x, y = o.y ?? b.y, z = o.z ?? 0, roll = clamp(o.roll ?? 1), fan = clamp(o.fan ?? 0), lift = clamp(o.lift ?? 0), li = o.liftIdx ?? (HEX.length - 2);
        g.position.copy(P(x - (1 - ease(roll)) * 22, y, z)); g.rotation.set(0, 0, 0); g.scale.setScalar(Math.max(0.001, o.scale ?? 1)); b.x = x; b.y = y;
        const sink = o.sink ?? 0; const fe = ease(fan);
        HEX.forEach(([hx, hy], i) => { const order = i; const fx = (order - (HEX.length - 1) / 2) * 0.27; const px = hx + (fx - hx) * fe, py = (hy + BR) * (1 - fe) + BR * fe - sink;
          const rr = (1 - ease(roll)) * 22 / BR; q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), -rr); v.set(px, py + (i === li ? ease(lift) * 2.2 : 0), 0); m4.compose(v, q, s1); inst.setMatrixAt(i, m4);
          c.set('#FFFFFF').lerp(new THREE.Color('#E0705F'), clamp(o.tone ?? 0)).lerp(new THREE.Color('#C98A5E'), clamp(o.rust ?? 0) * 0.8); inst.setColorAt(i, c); });
        inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true;
        wires.forEach((w) => { w.visible = fe < 0.05; }); tag.g.visible = (o.tag ?? 1) > 0.01; tag.g.scale.setScalar(Math.max(0.001, backOut(clamp(o.tag ?? 1)))); },
      liftTop: (i) => [b.x, b.y - BL * 0.1, BTOP + 2.6], tagTop: () => [b.x, b.y - BL / 2 - 0.7, 3.0], top: () => [b.x, b.y, BTOP + 0.6] };
    R(() => b.set({ a: 0 })); return b; }
  const bundles = [makeBundle(), makeBundle(), makeBundle()];
  const BX = [9, 15, 21], BY = 22.5;

  // ---------------------------------------------------------------- cut-away bar: teal hard skin ring · orange flexible core (axis along plan y)
  const cutG = add(new THREE.Group()); const cutSpin = new THREE.Group(); cutG.add(cutSpin);
  const cRib = ribCanvas('#949BA4', '#CDD2D8', '#5C626A'); cRib.t.wrapS = cRib.t.wrapT = THREE.RepeatWrapping; cRib.t.repeat.set(3, 6);
  const CR = 2.1, CL = 3.4; { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CL, 48, 1, true), std('#FFFFFF', { map: cRib.t, roughness: 0.45, metalness: 0.25 })); cyl.rotation.x = Math.PI / 2; cyl.castShadow = true; cutSpin.add(cyl);
    const back = new THREE.Mesh(new THREE.CircleGeometry(CR, 48), std('#7E858E')); back.position.z = -CL / 2; back.rotation.y = Math.PI; cutSpin.add(back);
    const face = new THREE.Mesh(new THREE.CircleGeometry(CR, 48), std('#8E949B', { roughness: 0.6 })); face.position.z = CL / 2; cutSpin.add(face);
    const stand = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 2.6), standM); stand.position.set(0, 0.5, 0); stand.castShadow = stand.receiveShadow = true; cutG.add(stand);
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 2.2), standM); cradle.position.set(0, 1.0 + 0.25, 0); cradle.castShadow = true; cutG.add(cradle); }
  const ringM = new THREE.MeshStandardMaterial(decal({ color: TEAL, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.0, roughness: 0.4, transparent: true }));
  const coreM = new THREE.MeshStandardMaterial(decal({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.0, roughness: 0.4, transparent: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const ring = new THREE.Mesh(new THREE.RingGeometry(CR * 0.66, CR * 0.985, 48), ringM); ring.position.z = CL / 2 + 0.05; cutSpin.add(ring);
  const core = new THREE.Mesh(new THREE.CircleGeometry(CR * 0.64, 48), coreM); core.position.z = CL / 2 + 0.07; cutSpin.add(core);
  const CUT = { x: 15, y: 8 };
  const cutaway = { face: [CUT.x, CUT.y - CL / 2, 1.5 + CR], ringPt: [CUT.x + CR * 0.82, CUT.y - CL / 2, 1.5 + CR], corePt: [CUT.x, CUT.y - CL / 2, 1.5 + CR],
    set(a, spin = 0, skin = 0, coreK = 0) { a = clamp(a); cutG.visible = a > 0.01; if (!cutG.visible) return; cutG.position.copy(P(CUT.x, CUT.y, 0)); cutG.scale.setScalar(Math.max(0.001, backOut(a)));
      cutSpin.position.y = 1.5 + CR; cutSpin.rotation.z = spin; ringM.opacity = clamp(skin); ring.visible = skin > 0.01; ringM.emissiveIntensity = 0.45 * clamp(skin);
      coreM.opacity = clamp(coreK); core.visible = coreK > 0.01; coreM.emissiveIntensity = 0.45 * clamp(coreK); } };
  R(() => cutaway.set(0));

  // ---------------------------------------------------------------- hero bar with generic rolled markings (axis along plan x)
  const HL = 24, HR = 0.85;
  // 512 px around × 2048 px along, repeated twice over the 24 ft bar (≈ 96 px/ft around, ≈ 171 px/ft along → shapes along the bar are stretched ×1.5 to look square)
  const heroTex = canvasTex(512, 2048, (x, w, h) => { x.fillStyle = '#8E959E'; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0.3)'); g.addColorStop(0.25, 'rgba(255,255,255,0.12)'); g.addColorStop(0.5, 'rgba(0,0,0,0.3)'); g.addColorStop(0.75, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.3)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineCap = 'round';
    for (let v = 0; v < h; v += 34) { const m = v % 1024; if (m > 70 && m < 470) continue;
      for (const [u0, u1] of [[14, 240], [270, 498]]) { x.strokeStyle = '#5C626A'; x.lineWidth = 12; x.beginPath(); x.moveTo(u0, v + 30); x.quadraticCurveTo((u0 + u1) / 2, v + 6, u1, v + 30); x.stroke();
        x.strokeStyle = '#C8CED5'; x.lineWidth = 6; x.beginPath(); x.moveTo(u0, v + 26); x.quadraticCurveTo((u0 + u1) / 2, v + 2, u1, v + 26); x.stroke(); } }
    x.fillStyle = '#C8CED5'; x.fillRect(252, 0, 10, h); x.fillRect(0, 0, 6, h);
    // markings every 1024 px along: GRADE box · SIZE box · a plain generic symbol (circle + tick), embossed; on both faces of the bar (u 128 and 384)
    for (let v0 = 260; v0 < h; v0 += 1024) for (const uc of [128, 384]) {
      x.save(); x.translate(uc, v0); x.rotate(Math.PI / 2); x.scale(1.5, 1);
      const emb = (fn) => { x.save(); x.translate(-3, -3); fn('#E4E8EC'); x.restore(); x.save(); x.translate(3, 3); fn('#3E444C'); x.restore(); fn('#B8BEC5'); };
      emb((c) => { x.strokeStyle = c; x.lineWidth = 9; x.strokeRect(-104, -40, 64, 80); });
      emb((c) => { x.strokeStyle = c; x.lineWidth = 9; x.strokeRect(-16, -40, 64, 80); });
      emb((c) => { x.strokeStyle = c; x.lineWidth = 9; x.beginPath(); x.ellipse(100, 0, 30, 42, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(86, 2); x.lineTo(96, 16); x.lineTo(115, -16); x.stroke(); });
      x.restore(); }
  });
  heroTex.t.wrapS = THREE.RepeatWrapping; heroTex.t.wrapT = THREE.RepeatWrapping; heroTex.t.repeat.set(1, 2);
  const heroG = add(new THREE.Group()); const heroBar = new THREE.Mesh(new THREE.CylinderGeometry(HR, HR, HL, 40, 1), std('#FFFFFF', { map: heroTex.t, roughness: 0.45, metalness: 0.25 }));
  heroBar.rotation.z = Math.PI / 2; heroBar.castShadow = true; heroG.add(heroBar);
  [-HL * 0.36, HL * 0.36].forEach((dx) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 1.8), standM); s.position.set(dx, -HR - 0.6 + 0.02, 0); s.castShadow = s.receiveShadow = true; heroG.add(s); });
  const HERO = { y: 7, z: 2.05 };
  const hero = { y: HERO.y, z: HERO.z, at: (x) => [x, HERO.y - HR, HERO.z + 0.4], marks: [4.52, 10.52, 16.52, 22.52], // plan x of each marking group's centre (grade box at −0.63, size +0.14, symbol +0.88 ft)
    set(a, slide = 0) { a = clamp(a); heroG.visible = a > 0.01; if (!heroG.visible) return; heroG.position.copy(P(15, HERO.y, HERO.z)); heroG.scale.setScalar(Math.max(0.001, ease(a)));
      heroBar.rotation.x = -1.0; heroTex.t.offset.y = slide; } };
  R(() => hero.set(0));

  // ---------------------------------------------------------------- 3D boards (thin rounded slab + canvas face ≥ 0.05 proud), rise with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); rise.add(tilt);
    if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs + (o.tilt ? h * 0.3 : 0), 0.22), standM); l.position.set(dx, (legs + (o.tilt ? h * 0.3 : 0)) / 2, -0.12 - (o.tilt ? 0.4 : 0)); l.castShadow = true; rise.add(l); });
    tilt.position.y = legs; tilt.rotation.x = -(o.tilt || 0);
    const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g, face, tilt, w, h,
      // pt(u, v): plan point on the board face, u,v in 0..1 from top-left (for chips)
      pt(u, v) { const lp = new THREE.Vector3((u - 0.5) * w, (1 - v) * h, 0.2); tilt.updateWorldMatrix(true, false); const wp = lp.applyMatrix4(tilt.matrixWorld); const rp = root.worldToLocal(wp); return [rp.x, -rp.z, rp.y]; },
      set(p, fold = 0) { p = clamp(p); g.visible = p > 0.01 && fold < 0.98; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, (0.4 + 0.6 * Math.min(1, k)) * (1 - ease(fold) * 0.999)); } };
    R(() => b.set(0)); return b; }

  // ranked list of blank name cards (ch0): flashes red, then folds away
  const list = board(15, 12, 0, 7.0, 6.2, 1.2, (x, w, h, red = 0) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = NAVYINK; x.fillRect(0, 0, w, 120);
    x.fillStyle = '#fff'; inter(x, 50); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('"BEST" LIST', 40, 62);
    for (let i = 0; i < 5; i++) { const y = 175 + i * 105; x.fillStyle = '#E3DAD0'; x.beginPath(); x.roundRect(30, y - 40, w - 60, 82, 14); x.fill(); x.fillStyle = '#4C4A47'; corm(x, 60); x.fillText(String(i + 1), 60, y + 2);
      x.fillStyle = '#BFB5AA'; x.beginPath(); x.roundRect(130, y - 14, (w - 260) * (0.9 - i * 0.08), 28, 14); x.fill(); }
    if (red > 0) { x.globalAlpha = red; x.strokeStyle = RED; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22); x.fillStyle = 'rgba(217,58,43,0.16)'; x.fillRect(0, 0, w, h); x.globalAlpha = 1; } });

  // SAMPLE structural drawing on a slanted table (ch1): unrolls left→right, grade box highlighted orange
  const drawW = 9, drawH = 5.6;
  const drawing = board(15, 9, 0, drawW, drawH, 1.4, (x, w, h, hl = 0) => { x.fillStyle = '#E3EAF2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5F92'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5F92'; inter(x, 44); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('STRUCTURAL DRAWING · SAMPLE', 40, 56);
    // a simple column/beam grid sketch
    x.strokeStyle = '#6F8FB5'; x.lineWidth = 3; const gx = 50, gy = 100, gw = w * 0.55, gh = h - 170; for (let i = 0; i <= 3; i++) { x.beginPath(); x.moveTo(gx + gw * i / 3, gy); x.lineTo(gx + gw * i / 3, gy + gh); x.stroke(); }
    for (let j = 0; j <= 2; j++) { x.beginPath(); x.moveTo(gx, gy + gh * j / 2); x.lineTo(gx + gw, gy + gh * j / 2); x.stroke(); }
    x.fillStyle = '#2F5F92'; for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) x.fillRect(gx + gw * i / 3 - 12, gy + gh * j / 2 - 12, 24, 24);
    // title block with the grade box
    const bx = w * 0.64, by = 110, bw = w * 0.32, bh = h - 190; x.strokeStyle = '#2F5F92'; x.lineWidth = 3; x.strokeRect(bx, by, bw, bh);
    [0.25, 0.5, 0.75].forEach((f) => { x.beginPath(); x.moveTo(bx, by + bh * f); x.lineTo(bx + bw, by + bh * f); x.stroke(); });
    inter(x, 26, 700); x.fillStyle = '#6F8FB5'; ['PROJECT', 'DRAWN BY', 'CHECKED'].forEach((s, i) => x.fillText(s, bx + 16, by + bh * (i * 0.25) + 34));
    inter(x, 34); x.fillStyle = '#2F5F92'; x.fillText('STEEL GRADE', bx + 16, by + bh * 0.75 + 36); inter(x, 32, 700); x.fillText('as per design', bx + 16, by + bh * 0.75 + 80);
    if (hl > 0) { x.globalAlpha = hl; x.strokeStyle = ORANGE; x.lineWidth = 12; x.strokeRect(bx - 8, by + bh * 0.75 - 6, bw + 16, bh * 0.25 + 12); x.globalAlpha = 1; } }, { tilt: 0.55, frame: '#C9D6E6' });
  const rollM = std('#EEF3FA', { roughness: 0.8 }); const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, drawH + 0.2, 20), rollM); roll.castShadow = true; drawing.tilt.add(roll);
  const drawingObj = { b: drawing, gradePt: () => drawing.pt(0.8, 0.78),
    set(a, unroll = 1, hl = 0) { drawing.set(a); drawing.redraw('d' + Math.round(hl * 20), hl); const u = clamp(unroll); drawing.face.scale.x = Math.max(0.001, u); drawing.face.position.x = -drawW / 2 * (1 - u); drawing.face.material.map.repeat.x = Math.max(0.001, u);
      roll.visible = a > 0.01; roll.position.set(-drawW / 2 + drawW * u + 0.2, drawH / 2, 0.45); roll.scale.setScalar(Math.max(0.3, 1 - 0.5 * u)); } };
  R(() => drawingObj.set(0));

  // SAMPLE bill + SAMPLE test certificate (ch2): rows tick teal with n
  const rowsBoard = (x, y, rotY, title, rows, o = {}) => board(x, y, rotY, o.w || 5.2, o.h || 4.6, 1.0, (cx, w, h, n = 0) => { cx.fillStyle = PAPER; cx.fillRect(0, 0, w, h); cx.fillStyle = o.head || NAVYINK; cx.fillRect(0, 0, w, 104);
    cx.fillStyle = '#fff'; inter(cx, o.ts || 38); cx.textAlign = 'left'; cx.textBaseline = 'middle'; cx.fillText(title, 30, 54);
    rows.forEach((s, i) => { const y = 170 + i * (o.gap || 92); cx.fillStyle = '#4C4A47'; corm(cx, o.fs || 46); cx.fillText(s, 34, y);
      cx.strokeStyle = '#C9BFB3'; cx.lineWidth = 4; cx.setLineDash([12, 10]); cx.beginPath(); cx.moveTo(o.lineX || w * 0.5, y + 16); cx.lineTo(w - 100, y + 16); cx.stroke(); cx.setLineDash([]);
      const on = clamp(n - i); if (on > 0) { cx.globalAlpha = on; tickMark(cx, w - 54, y, 1.3, TEAL); cx.globalAlpha = 1; } });
    if (o.foot) { cx.fillStyle = GREYL; inter(cx, 24, 700); cx.fillText(o.foot, 34, h - 40); } }, o);
  const bill = rowsBoard(9.5, 12.5, 0.12, 'BILL · SAMPLE', ['grade', 'size', 'quantity']);
  const cert = rowsBoard(20.5, 12.5, -0.12, 'TEST CERTIFICATE · SAMPLE', ['batch', 'tested by the maker', 'keep with the bill'], { ts: 30, lineX: 999, fs: 42 });

  // blank weight chart (ch3)
  const chart = board(25.2, 11, -0.42, 5.4, 5.0, 1.0, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = NAVYINK; x.fillRect(0, 0, w, 110);
    x.fillStyle = '#fff'; inter(x, 38); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('WEIGHT PER METRE', 30, 48); inter(x, 22, 700); x.fillStyle = '#C9DAEE'; x.fillText('FROM YOUR ENGINEER', 30, 86);
    inter(x, 24, 800); x.fillStyle = GREYL; x.fillText('SIZE', 40, 150); x.fillText('WEIGHT / M', w * 0.5, 150);
    for (let i = 0; i < 5; i++) { const y = 210 + i * 64; x.strokeStyle = '#C9BFB3'; x.lineWidth = 4; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(40, y); x.lineTo(w * 0.38, y); x.moveTo(w * 0.5, y); x.lineTo(w - 40, y); x.stroke(); x.setLineDash([]); } });
  chart.redraw('c');
  // delivery slip + pen (ch3)
  const slip = rowsBoard(5.6, 11.5, 0.42, 'DELIVERY SLIP · SAMPLE', ['bars counted', 'size checked', 'weight checked'], { ts: 32, lineX: 999, foot: 'SIGN ONLY AFTER THE CHECKS', fs: 44, gap: 88 });
  const penG = add(new THREE.Group()); { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 12), std('#1B4373', { roughness: 0.4 })); body.castShadow = true; penG.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 12), std('#C9D6E6', { metalness: 0.5, roughness: 0.3 })); tip.position.y = -0.95; tip.rotation.x = Math.PI; penG.add(tip); }
  const pen = { set(a, sign = 0) { a = clamp(a); penG.visible = a > 0.01; if (!penG.visible) return; const p0 = slip.pt(0.78, 0.86), p1 = slip.pt(0.4, 0.86); const s = ease(sign);
      const pp = [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s - 0.3, p0[2] + 0.9 * (1 - s) + 0.5 + 0.1 * Math.sin(sign * 30)]; penG.position.copy(P(...pp)); penG.rotation.set(0.3, 0, -0.5); penG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => pen.set(0));

  // checklists (ch5 before the pour, ch6 summary)
  const pour = rowsBoard(22.8, 10.5, -0.35, 'BEFORE THE POUR', ['grade', 'size', 'number of bars', 'spacing'], { lineX: 999, w: 6.0, h: 5.6, gap: 104, fs: 60, ts: 44 });
  const summary = rowsBoard(15, 8, 0, 'TAKE THIS TO YOUR ENGINEER', ['grade from the drawing', 'markings + certificate', 'weight check', 'stored dry', 'checked before the pour'], { w: 7.6, h: 6.4, lineX: 999, ts: 40, fs: 50, gap: 96 });

  // ---------------------------------------------------------------- plain flatbed truck (no logo) with one smudged bar
  const truckG = add(new THREE.Group()); { const cabM = std('#C9D6E6', { roughness: 0.55 }), darkM = std('#26303C', { roughness: 0.7 }), bedM = std('#7C8796', { roughness: 0.7 });
    const cab = rbox(truckG, 3.0, 3.4, 4.2, 0.3, cabM); cab.position.set(-5.2, 2.4, 0); const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), std('#5C7FA8', { roughness: 0.2, emissive: new THREE.Color('#2A4A70'), emissiveIntensity: 0.3 }));
    win.position.set(-6.72, 3.2, 0); win.rotation.y = -Math.PI / 2; truckG.add(win);
    const side = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), std('#5C7FA8', { roughness: 0.2 })); side.position.set(-5.0, 3.2, 2.12); truckG.add(side);
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.5, 3.4), darkM); chassis.position.set(0, 0.95, 0); chassis.castShadow = true; truckG.add(chassis);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.35, 4.2), bedM); bed.position.set(1.8, 1.38, 0); bed.castShadow = bed.receiveShadow = true; truckG.add(bed);
    [[-5.2, 1.9], [-5.2, -1.9], [3.6, 1.9], [3.6, -1.9], [5.6, 1.9], [5.6, -1.9]].forEach(([dx, dz]) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 20), darkM); wh.rotation.x = Math.PI / 2; wh.position.set(dx, 0.75, dz); wh.castShadow = true; truckG.add(wh); }); }
  const smudgeTex = canvasTex(128, 512, (x, w, h) => { x.fillStyle = '#8E959E'; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(70,60,52,${0.25 + (i % 5) * 0.1})`; x.beginPath(); x.ellipse((i * 37) % w, (i * 71) % h, 24, 40, i, 0, 7); x.fill(); } });
  const smudgeM = std('#FFFFFF', { map: smudgeTex.t, roughness: 0.6, metalness: 0.2 }); const smudge = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 8.4, 14), smudgeM); smudge.rotation.z = Math.PI / 2; smudge.position.set(1.8, 1.55 + 0.33, 0.3); smudge.castShadow = true; truckG.add(smudge);
  const truck = { barPt: [6.2, 4.5, 2.6], set(a, drive = 1, red = 0) { a = clamp(a); truckG.visible = a > 0.01; if (!truckG.visible) return; truckG.position.copy(P(8 - (1 - ease(drive)) * 26, 4.5, 0)); truckG.rotation.y = Math.PI; truckG.scale.setScalar(Math.max(0.001, a < 1 ? ease(a) : 1));
      smudgeM.color.set('#FFFFFF').lerp(new THREE.Color('#FF5A48'), clamp(red)); smudgeM.emissive.set(RED).multiplyScalar(0.35 * clamp(red)); } };
  R(() => truck.set(0));

  // ---------------------------------------------------------------- tape measure + platform scale + cut sample bar (ch3)
  const SAMPLE_L = 4.2; const sampleRib = ribCanvas(); sampleRib.t.wrapS = sampleRib.t.wrapT = THREE.RepeatWrapping; sampleRib.t.repeat.set(1, SAMPLE_L / 0.3);
  const sampleBar = add(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, SAMPLE_L, 16), std('#FFFFFF', { map: sampleRib.t, roughness: 0.45, metalness: 0.25 }))); sampleBar.castShadow = true;
  const scaleG = add(new THREE.Group()); { const base = rbox(scaleG, 4.6, 0.5, 3.6, 0.12, std('#5F6F86', { roughness: 0.5 })); base.position.y = 0.25;
    const plate = rbox(scaleG, 4.3, 0.16, 3.3, 0.05, std('#C9D6E6', { roughness: 0.35, metalness: 0.4 })); plate.position.y = 0.58;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.6, 0.3), standM); post.position.set(0, 1.3, -1.95); post.castShadow = true; scaleG.add(post);
    const head = rbox(scaleG, 2.2, 1.2, 0.5, 0.1, std('#26303C', { roughness: 0.5 })); head.position.set(0, 2.9, -1.95); }
  const dispC = canvasTex(256, 110); const disp = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.8), new THREE.MeshBasicMaterial(decal({ map: dispC.t, toneMapped: false }))); disp.position.set(0, 2.9, -1.95 + 0.25 + 0.05); scaleG.add(disp);
  let dispKey = ''; const drawDisp = (k) => { const kk = String(Math.round(k * 10)); if (kk === dispKey) return; dispKey = kk; const x = dispC.x; x.fillStyle = '#0B1620'; x.fillRect(0, 0, 256, 110);
    x.fillStyle = k > 0.95 ? '#7FDCD2' : '#5E8A86'; for (let i = 0; i < 4; i++) { const on = k * 4 > i; x.globalAlpha = on ? 1 : 0.25; x.fillRect(28 + i * 52, 46, 36, 12); } x.globalAlpha = 1; dispC.t.needsUpdate = true; };
  const SC = { x: 17.5, y: 9 };
  const tapeG = add(new THREE.Group()); { const cs = rbox(tapeG, 0.9, 0.9, 0.45, 0.2, std('#2F5F92', { roughness: 0.5 })); cs.position.set(0, 0.45, 0); }
  const tapeC = canvasTex(1024, 48, (x, w, h) => { x.fillStyle = '#F2E6A6'; x.fillRect(0, 0, w, h); x.fillStyle = '#4C4A47'; for (let i = 0; i < 80; i++) { const xx = i * (w / 80); x.fillRect(xx, 0, 3, i % 5 ? 14 : 28); } });
  const tapeStrip = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.32), new THREE.MeshStandardMaterial(decal({ map: tapeC.t, roughness: 0.6, side: THREE.DoubleSide }))); tapeStrip.rotation.x = -Math.PI / 2; tapeG.add(tapeStrip);
  const weigh = { scalePt: [SC.x, SC.y, 3.6], dispPt: [SC.x, SC.y + 1.95, 3.8], barPt: () => { const v = sampleBar.position; return [v.x, -v.z, v.y + 0.6]; },
    // a: visible, tape: 0..1 tape stretch along the bar on the ground, move: 0..1 bar to the scale, read: display fills
    set(a, tape = 0, move = 0, read = 0) { a = clamp(a); const vis = a > 0.01; scaleG.visible = sampleBar.visible = vis; tapeG.visible = vis && tape > 0.01 && move < 0.5; if (!vis) return;
      scaleG.position.copy(P(SC.x, SC.y, 0)); scaleG.scale.setScalar(Math.max(0.001, backOut(a)));
      const m = ease(move), x0 = 9.6, y0 = 9.2; const bx = x0 + (SC.x - x0) * m, bz = 0.28 + (0.95 - 0.28) * m + Math.sin(Math.PI * m) * 2.2; sampleBar.position.copy(P(bx, y0 + (SC.y - y0) * m, bz)); sampleBar.rotation.set(0, 0, Math.PI / 2); sampleBar.scale.setScalar(Math.max(0.001, backOut(a)));
      const tl = Math.max(0.01, SAMPLE_L * ease(tape)); tapeG.position.copy(P(x0 - SAMPLE_L / 2 - 0.6, y0 - 0.55, 0)); tapeStrip.scale.set(tl, 1, 1); tapeStrip.position.set(0.4 + tl / 2, 0.08, 0); tapeC.t.repeat.set(tl / SAMPLE_L, 1);
      drawDisp(clamp(read)); } };
  R(() => weigh.set(0));

  // ---------------------------------------------------------------- storage: mud patch, blocks, tarpaulin, air arrows (ch4, ch6)
  const mudC = canvasTex(512, 512, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(66,50,40,0.95)'); g.addColorStop(0.7, 'rgba(78,60,48,0.85)'); g.addColorStop(1, 'rgba(78,60,48,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(140,170,200,0.35)'; for (let i = 0; i < 6; i++) { x.beginPath(); x.ellipse(120 + (i * 83) % 280, 140 + (i * 57) % 240, 40, 18, i, 0, 7); x.fill(); } });
  const mudM = new THREE.MeshStandardMaterial(decal({ map: mudC.t, transparent: true, roughness: 0.4, depthWrite: false })); const mud = add(new THREE.Mesh(new THREE.CircleGeometry(1, 48), mudM)); mud.scale.set(4.6, 9.6, 1); mud.rotation.x = -Math.PI / 2; mud.position.copy(P(15, BY, 0.06)); mud.renderOrder = 2;
  const mudObj = { set(a) { mud.visible = a > 0.01; mudM.opacity = clamp(a); } }; R(() => mudObj.set(0));
  const blockGeo = new RoundedBoxGeometry(1.6, 0.9, 1.4, 2, 0.08); const blocks = [];
  BX.forEach((bx) => [BY - 5.5, BY, BY + 5.5].forEach((by) => { const m = new THREE.Mesh(blockGeo, concM); m.castShadow = m.receiveShadow = true; m.position.copy(P(bx, by, 0.45)); add(m); blocks.push({ m, bx, by }); }));
  const blocksObj = { TOP: 0.9, set(a, which = [1, 1, 1], xs = BX) { blocks.forEach((b, i) => { const k = Math.floor(i / 3); const v = clamp(a) * (which[k] ?? 0); b.m.visible = v > 0.01; b.m.position.copy(P(xs[k], b.by, 0.45)); b.m.scale.setScalar(Math.max(0.001, backOut(v))); }); } };
  R(() => blocksObj.set(0));
  // tarpaulin: an arched sheet over the three stacks (x 5..25, along y), revealed from the back end to the front
  const TW2 = 20, TLEN = 15.6; const tarpGeo = new THREE.PlaneGeometry(TW2 + 4, TLEN, 40, 1); { const pos = tarpGeo.attributes.position; for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) / ((TW2 + 4) / 2); const ux = Math.max(-1, Math.min(1, u));
      const z = 3.0 * Math.cos(ux * Math.PI / 2 * 0.98) ** 0.6 + 0.2; pos.setXYZ(i, Math.sign(u) * Math.min(Math.abs(u), 1) * (TW2 / 2 + 0.6) , z, pos.getY(i)); } tarpGeo.computeVertexNormals(); }
  const tarpM = std(TEAL, { roughness: 0.6, side: THREE.DoubleSide, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.08 }); const tarp = add(new THREE.Mesh(tarpGeo, tarpM)); tarp.castShadow = true;
  const tarpObj = { set(p) { p = clamp(p); tarp.visible = p > 0.01; if (!tarp.visible) return; const k = ease(p); tarp.scale.set(1, 1, Math.max(0.001, k)); tarp.position.copy(P(15, BY + TLEN / 2 - TLEN * k / 2 + 0.0, 0.0)); } };
  R(() => tarpObj.set(0));
  // 3D arrows (shaft + head) a → b (plan points)
  const arrowGeoS = new THREE.CylinderGeometry(0.12, 0.12, 1, 12), arrowGeoH = new THREE.ConeGeometry(0.32, 0.7, 16);
  function arrow(a, b, color = TEAL) { const m = std(color, { roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.4 }); const g = add(new THREE.Group());
    const s = new THREE.Mesh(arrowGeoS, m), hd = new THREE.Mesh(arrowGeoH, m); s.castShadow = hd.castShadow = true; g.add(s, hd);
    const A = P(...a), B = P(...b), dir = B.clone().sub(A), L = dir.length(); dir.normalize(); g.position.copy(A); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const o = { set(p, flow = 0) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, (L - 0.7) * ease(p)); s.scale.set(1, l, 1); s.position.y = l / 2; hd.position.y = l + 0.35; hd.scale.setScalar(Math.max(0.001, backOut(p))); g.position.copy(A).add(dir.clone().multiplyScalar(((flow % 1) - 0.5) * 0.8)); } };
    R(() => o.set(0)); return o; }
  const air = [BY - 2.75, BY + 2.75].flatMap((by) => [arrow([3.2, by, 0.45], [7.4, by, 0.45]), arrow([22.6, by, 0.45], [26.8, by, 0.45])]);
  const airObj = { set(p, t = 0) { air.forEach((a, i) => a.set(p, t * 0.7 + i * 0.25)); } };

  // ---------------------------------------------------------------- rust close-ups: light film (ok-ish) vs flaking scale (engineer)
  const rustTex = (heavy) => canvasTex(256, 512, (x, w, h) => { x.fillStyle = heavy ? '#6B4A35' : '#959AA0'; x.fillRect(0, 0, w, h);
    for (let v = 0; v < h; v += 28) for (const [u0, u1] of [[6, 118], [134, 250]]) { x.strokeStyle = heavy ? '#4A2F20' : '#5E6268'; x.lineWidth = 9; x.beginPath(); x.moveTo(u0, v + 18); x.lineTo(u1, v + 4); x.stroke(); x.strokeStyle = heavy ? '#8A5A3E' : '#C2C4C6'; x.lineWidth = 4; x.beginPath(); x.moveTo(u0, v + 15); x.lineTo(u1, v + 1); x.stroke(); }
    if (!heavy) { x.fillStyle = 'rgba(176,112,72,0.22)'; x.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { x.fillStyle = 'rgba(170,100,60,0.22)'; x.beginPath(); x.ellipse((i * 41) % w, (i * 67) % h, 18, 10, i, 0, 7); x.fill(); } }
    else { for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? 'rgba(150,72,38,0.9)' : 'rgba(60,36,24,0.9)'; x.beginPath(); x.moveTo((i * 41) % w, (i * 67) % h); x.lineTo((i * 41) % w + 20 + (i % 4) * 6, (i * 67) % h + 6); x.lineTo((i * 41) % w + 8, (i * 67) % h + 26); x.fill(); } } }).t;
  function rustBar(x, heavy) { const g = add(new THREE.Group()); const r = heavy ? 0.62 : 0.72; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 6, 32), std('#FFFFFF', { map: rustTex(heavy), roughness: 0.85 })); m.rotation.z = Math.PI / 2; m.castShadow = true; m.position.y = 1.6; g.add(m);
    [-2.2, 2.2].forEach((dx) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.0, 1.2), standM); s.position.set(dx, 0.5, 0); s.castShadow = s.receiveShadow = true; g.add(s); });
    if (heavy) { const fm = std('#7A4428', { roughness: 0.95 }); for (let i = 0; i < 16; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.24), fm); const ang = i * 2.1, xx = -2.6 + (i * 0.37) % 5.2; f.position.set(xx, 1.6 + Math.sin(ang) * (r + 0.06), Math.cos(ang) * (r + 0.06)); f.rotation.set(ang, i, 0.4); f.castShadow = true; g.add(f); }
      for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.2), fm); f.position.set(-2 + i * 0.5, 0.03 + 0.02 * (i % 2), 0.9 + (i % 3) * 0.2); f.rotation.y = i; g.add(f); } }
    g.position.copy(P(x, 8, 0)); return { g, top: [x, 8, 3.0], set(a) { a = clamp(a); g.visible = a > 0.01; g.scale.setScalar(Math.max(0.001, backOut(a))); } }; }
  const rustLight = rustBar(12.5, false), rustHeavy = rustBar(21, true); R(() => { rustLight.set(0); rustHeavy.set(0); });

  // ---------------------------------------------------------------- cold-bend bench + flame (ch5)
  const benchG = add(new THREE.Group()); { const top = rbox(benchG, 9.0, 0.4, 4.0, 0.1, std('#5F6F86', { roughness: 0.55 })); top.position.y = 1.6; [[-4.1, -1.6], [4.1, -1.6], [-4.1, 1.6], [4.1, 1.6]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.4, 0.3), standM); l.position.set(dx, 0.7, dz); l.castShadow = true; benchG.add(l); });
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 24), std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 })); pin.position.set(-1.5, 2.3, 0); pin.castShadow = true; benchG.add(pin); }
  const bendM = std('#FFFFFF', { map: rib.t, roughness: 0.45, metalness: 0.25 }); let bendMesh = null, bendKey = '';
  const BENCH = { x: 8, y: 9 };
  function bendGeo(ang) { // bar of radius 0.2: straight leg (fixed) along −x, arc of radius 0.62 round the pin, then a straight leg rotated by ang
    const pts = [], rB = 0.62, cx = 0.6; for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(-1.8 + i * (1.8 + cx) / 8, 0, rB));
    const n = Math.max(2, Math.round(ang / 0.12)); for (let i = 1; i <= n; i++) { const a = ang * i / n; pts.push(new THREE.Vector3(cx + Math.sin(a) * rB, 0, Math.cos(a) * rB)); }
    const dir = new THREE.Vector3(Math.cos(ang), 0, -Math.sin(ang)), end = pts[pts.length - 1]; for (let i = 1; i <= 6; i++) pts.push(end.clone().add(dir.clone().multiplyScalar(i * 0.4)));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), 64, 0.2, 10, false); }
  const flameG = new THREE.Group(); benchG.add(flameG); { const fo = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.5, 20), std('#FF6A3A', { emissive: new THREE.Color('#FF4A1A'), emissiveIntensity: 0.9, transparent: true, opacity: 0.9 })); fo.position.y = 0.75; flameG.add(fo);
    const fi = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.9, 16), std('#FFD27A', { emissive: new THREE.Color('#FFC04A'), emissiveIntensity: 1.0 })); fi.position.set(0, 0.5, 0.06); flameG.add(fi);
    const torch = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.4, 12), std('#3E4652')); torch.position.y = -0.7; flameG.add(torch); }
  const flameBar = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.4, 12), std('#FFFFFF', { map: rib.t, roughness: 0.45, metalness: 0.25 })); flameBar.rotation.z = Math.PI / 2; flameBar.castShadow = true; benchG.add(flameBar);
  const bendObj = { pinPt: [BENCH.x - 1.5, BENCH.y, 3.4], flamePt: [BENCH.x + 2.8, BENCH.y, 3.6],
    set(a, ang = 0, flame = 0, flameRed = 0, t = 0) { a = clamp(a); benchG.visible = a > 0.01; if (!benchG.visible) return;
      benchG.position.copy(P(BENCH.x, BENCH.y, 0)); benchG.scale.setScalar(Math.max(0.001, backOut(a)));
      const k = String(Math.round(ang * 40)); if (k !== bendKey) { bendKey = k; if (bendMesh) { bendMesh.geometry.dispose(); benchG.remove(bendMesh); } bendMesh = new THREE.Mesh(bendGeo(ang), bendM); bendMesh.castShadow = true; bendMesh.position.set(-2.1, 2.0, 0); benchG.add(bendMesh); }
      flameG.visible = flameBar.visible = flame > 0.01; flameBar.position.set(2.8, 2.0, 0); flameBar.scale.setScalar(Math.max(0.001, backOut(flame)));
      flameG.position.set(2.8, 2.2, 1.4); flameG.rotation.x = -0.9; flameG.scale.set(Math.max(0.001, flame), Math.max(0.001, flame * (1 + 0.08 * Math.sin(t * 23))), Math.max(0.001, flame));
      flameG.children[0].material.color.set('#FF6A3A').lerp(new THREE.Color(RED), clamp(flameRed)); flameG.children[0].material.opacity = 0.9 * clamp(flame); } };
  R(() => bendObj.set(0));

  // ---------------------------------------------------------------- column cage with cover blocks + rising concrete (ch5)
  const CAGE = { x: 17, y: 15, h: 10, s: 1.7 };
  const cageG = add(new THREE.Group()); const cageRise = new THREE.Group(); cageG.add(cageRise);
  { const footing = rbox(cageG, 4.6, 0.8, 4.6, 0.08, concM); footing.position.y = 0.4;
    const vm = std('#FFFFFF', { map: rib.t, roughness: 0.45, metalness: 0.25 }); const sm = std('#8E959E', { roughness: 0.5, metalness: 0.25 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1]].forEach(([a, b]) => { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, CAGE.h, 10), vm); v.position.set(a * CAGE.s / 2, CAGE.h / 2, b * CAGE.s / 2); v.castShadow = true; cageRise.add(v); });
    for (let z = 0.6; z < CAGE.h; z += 0.75) { const sq = CAGE.s + 0.14; [[0, sq / 2, sq, 0.07], [0, -sq / 2, sq, 0.07], [sq / 2, 0, 0.07, sq], [-sq / 2, 0, 0.07, sq]].forEach(([dx, dz, w, d]) => { const e = new THREE.Mesh(new THREE.BoxGeometry(w + 0.001 * dx, 0.07, d), sm); e.position.set(dx, z, dz); cageRise.add(e); }); } }
  const coverM = std('#D9CDBB', { roughness: 0.9 }); const covers = []; [2.2, 5.4, 8.4].forEach((z, j) => [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b], i) => { const c = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.42, 0.42, 2, 0.06), coverM); c.position.set(a * (CAGE.s / 2 + 0.36), z, b * (CAGE.s / 2 + 0.36)); c.castShadow = true; cageRise.add(c); covers.push(c); }));
  const pourM = std('#BDB4A6', { roughness: 0.9 }); const pourMesh = new THREE.Mesh(new THREE.BoxGeometry(CAGE.s + 1.25, 1, CAGE.s + 1.25), pourM); pourMesh.castShadow = pourMesh.receiveShadow = true; cageG.add(pourMesh);
  const cage = { top: [CAGE.x, CAGE.y, CAGE.h + 1.6], coverPt: [CAGE.x, CAGE.y - CAGE.s / 2 - 0.4, 5.4],
    set(a, rise = 1, cov = 0, pour = 0) { a = clamp(a); cageG.visible = a > 0.01; if (!cageG.visible) return; cageG.position.copy(P(CAGE.x, CAGE.y, 0)); cageG.scale.setScalar(Math.max(0.001, ease(a)));
      cageRise.scale.y = Math.max(0.001, ease(rise)); cageRise.position.y = 0.8;
      covers.forEach((c, i) => { const v = clamp(cov * covers.length - i); c.visible = v > 0.01; c.scale.setScalar(Math.max(0.001, backOut(v))); });
      const ph = CAGE.h * ease(pour); pourMesh.visible = ph > 0.02; pourMesh.scale.y = Math.max(0.001, ph); pourMesh.position.y = 0.8 + ph / 2 + 0.003; } };
  R(() => cage.set(0));

  // ---------------------------------------------------------------- cameras (plan focus fx, fy, fz)
  const cams = {
    wide: { s: 19, yaw: -0.4, pitch: 1.05, tx: 1000, ty: 580, fx: 15, fy: 18, fz: 2.5 },
    list: { s: 62, yaw: -0.2, pitch: 1.2, tx: 1180, ty: 520, fx: 15, fy: 12, fz: 4.2 },
    bundles: { s: 34, yaw: -0.38, pitch: 1.0, tx: 1080, ty: 580, fx: 15, fy: 20, fz: 1.2 },
    tags: { s: 58, yaw: -0.18, pitch: 1.18, tx: 1150, ty: 560, fx: 15, fy: 15, fz: 1.6 },
    cut: { s: 92, yaw: -0.32, pitch: 1.25, tx: 1200, ty: 520, fx: 15, fy: 6.5, fz: 3.4 },
    drawing: { s: 74, yaw: -0.15, pitch: 1.02, tx: 1180, ty: 520, fx: 15, fy: 9, fz: 3.2 },
    hero: { s: 96, yaw: -0.25, pitch: 1.28, tx: 1100, ty: 680, fx: 10, fy: 7, fz: 2.0 },
    papers: { s: 58, yaw: -0.18, pitch: 1.15, tx: 1320, ty: 600, fx: 15, fy: 13, fz: 2.8 },
    truck: { s: 46, yaw: 0.35, pitch: 1.15, tx: 1150, ty: 560, fx: 8, fy: 4.5, fz: 2.4 },
    weigh: { s: 84, yaw: -0.3, pitch: 1.14, tx: 1150, ty: 620, fx: 14, fy: 9, fz: 1.4 },
    chart: { s: 70, yaw: -0.6, pitch: 1.18, tx: 1150, ty: 540, fx: 24.5, fy: 11, fz: 3.6 },
    slip: { s: 72, yaw: 0.45, pitch: 1.18, tx: 1200, ty: 540, fx: 6, fy: 11.5, fz: 3.4 },
    storage: { s: 26, yaw: -0.5, pitch: 1.05, tx: 1060, ty: 600, fx: 15, fy: 22, fz: 1.2 },
    rust: { s: 92, yaw: -0.15, pitch: 1.22, tx: 1180, ty: 640, fx: 16.5, fy: 8, fz: 1.6 },
    bend: { s: 104, yaw: 0.25, pitch: 1.16, tx: 1180, ty: 620, fx: 8.5, fy: 9, fz: 2.2 },
    cage: { s: 40, yaw: -0.42, pitch: 1.12, tx: 1120, ty: 600, fx: 19, fy: 13, fz: 5 },
    summary: { s: 60, yaw: -0.3, pitch: 1.1, tx: 1180, ty: 620, fx: 15, fy: 10, fz: 3.6 } };

  const S = { root, W, bundles, BX, BY, cutaway, hero, list, drawing: drawingObj, bill, cert, truck, weigh, chart, slip, pen, mud: mudObj, blocks: blocksObj, tarp: tarpObj, air: airObj,
    rustLight, rustHeavy, bend: bendObj, cage, pour, summary, cams, BTOP,
    reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
