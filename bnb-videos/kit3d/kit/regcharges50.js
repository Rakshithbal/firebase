// Y50 registration-charges kit (Property registration charges in Karnataka · Paper Trail). Sits next to the Y24 guidance kit (imported read-only by full.js)
// on the same 30×40 plot and ADDS:
//  · a SAMPLE cost tower beside the house: a sand PRICE block at the base, then three blank charge blocks that drop on top — STAMP DUTY (largest),
//    REGISTRATION FEE, and three thin "smaller charges" slabs (cess · surcharge · scanning / copies). Every label carries a blank ₹ line, never an amount.
//  · a dropping arrow (tube) used to link the higher value into the tower,
//  · a generic "official website" PAYMENT screen board (no portal name, no logo) with three check fields (property · value · names),
//  · a small receipt printer whose blank SAMPLE receipt prints out, a generic payment card (no bank, no logo, no number),
//  · a red blocked path to a "personal account" card (barrier),
//  · a long budget bar with segments (price · charges · advocate · drafting · record transfer).
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No rates, amounts, percentages, section numbers, names, portals or logos anywhere.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
//
// Coordinates as guidance24.js / khata.js: plan feet, x across (seen from the road), y depth (0 = road side), z height above the plot top.
// The root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no coplanar surfaces — stacked blocks keep a 0.06 ft gap and shrink upward; faces sit ≥ 0.05 ft proud with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC } from './guidance24.js';
export { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, PAPER, INKC };

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }
function tickMark(x, cx, cy, s, k, col = TEAL, lw = 14) { if (k <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.lineJoin = 'round'; const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1);
  x.beginPath(); x.moveTo(cx - s, cy); x.lineTo(cx - s + s * 0.8 * a, cy + s * 0.8 * a); if (b > 0) x.lineTo(cx - s * 0.2 + s * 1.4 * b, cy + s * 0.8 - s * 1.9 * b); x.stroke(); x.restore(); }

export function buildCharges(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- labelled block (rounded slab + painted front face + a side face). set(p, [x,y,z], {rotY, sy, glow, drop, grey})
  function makeBlock(w, h, d, label, band, body = '#EFE4D2', o = {}) {
    const g = add(new THREE.Group()); const inner = new THREE.Group(); g.add(inner);
    const bodyM = std(body, { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const me = rbox(inner, w, h, d, Math.min(0.14, h * 0.2), bodyM); me.position.y = h / 2;
    const PX = o.px || 150; const lt = liveTex(Math.round(w * PX), Math.round(h * PX));
    const paintFace = (x, cw, ch) => { x.fillStyle = body; x.fillRect(0, 0, cw, ch); const bw = Math.min(cw * 0.06, 34); x.fillStyle = band; x.fillRect(0, 0, bw, ch);
      let big = Math.min(ch * (o.big || 0.42), o.cap || 96); font(x, big, 800);
      if (o.inline) { const room = (cw - bw - 60) * 0.68; const lw0 = x.measureText(label).width; if (lw0 > room) { big *= room / lw0; font(x, big, 800); } }
      x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle';
      if (o.center) { x.textAlign = 'center'; x.fillText(label, cw / 2 + bw / 2, ch * 0.4); font(x, big * 0.8, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.fillText('\u20B9', cw * 0.22, ch * 0.66);
        blankLine(x, cw * 0.22 + big * 0.55, cw * 0.84, ch * 0.69, '#A89886', Math.max(6, big * 0.07)); }
      else if (o.inline) { x.fillText(label, bw + 30, ch / 2 + 2); const lw2 = x.measureText(label).width; font(x, big * 0.95, 700, 'C'); x.fillStyle = '#7A6656'; x.fillText('\u20B9', bw + 60 + lw2, ch / 2 + 2); blankLine(x, bw + 100 + lw2, cw - 40, ch / 2 + big * 0.3, '#A89886', Math.max(4, big * 0.08)); }
      else { x.fillText(label, bw + 34, ch * 0.36); font(x, big * 0.9, 700, 'C'); x.fillStyle = '#7A6656'; x.fillText('\u20B9', bw + 34, ch * 0.72); blankLine(x, bw + 34 + big * 0.7, cw - 50, ch * 0.76, '#A89886', Math.max(5, big * 0.08)); } };
    lt.paint('l', paintFace);
    const faceM = new THREE.MeshStandardMaterial(decal({ map: lt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: lt.tex, emissiveIntensity: 0.12 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.16, h - 0.08), faceM); face.position.set(0, h / 2, d / 2 + 0.05); inner.add(face);
    // a plain band on the left side so the block reads from an angle
    const sideM = new THREE.MeshBasicMaterial(decal({ color: band, toneMapped: false })); const side = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.5, h - 0.1), sideM); side.rotation.y = -Math.PI / 2; side.position.set(-w / 2 - 0.05, h / 2, d * 0.2); inner.add(side);
    const glowM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0, toneMapped: false, depthWrite: false, side: THREE.BackSide });
    const halo = new THREE.Mesh(new RoundedBoxGeometry(w + 0.5, h + 0.4, d + 0.5, 3, 0.2), glowM); halo.position.y = h / 2; inner.add(halo);
    const greyC = new THREE.Color('#8C8A88'), bodyC = new THREE.Color(body);
    const b = { g, w, h, d, label, pos: [0, 0, 0],
      top: () => toPlan(inner, 0, h + 0.5, d / 2), front: () => toPlan(inner, 0, h / 2, d / 2 + 0.3), side: (s = 1) => toPlan(inner, s * (w / 2 + 0.4), h / 2, 0),
      set(p, pos = [0, 0, 0], q = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const drop = q.drop ?? 6;
        const k = ease(p); g.position.copy(P(pos[0], pos[1], pos[2] + drop * (1 - k))); g.rotation.y = q.rotY ?? 0.18; b.pos = pos;
        const squash = 1 - 0.12 * Math.sin(Math.PI * prog(p, 0.75, 1)), sc = 0.35 + 0.65 * k; inner.scale.set(sc / Math.sqrt(squash), sc * (q.sy ?? 1) * squash, sc / Math.sqrt(squash));
        const gl = clamp(q.glow ?? 0); bodyM.emissiveIntensity = 0.45 * gl; glowM.opacity = 0.35 * gl; halo.visible = gl > 0.01;
        bodyM.color.copy(bodyC).lerp(greyC, clamp(q.grey ?? 0)); },
      heightNow: () => h * inner.scale.y };
    reg(() => { g.visible = false; glowM.opacity = 0; halo.visible = false; bodyM.emissiveIntensity = 0; bodyM.color.copy(bodyC); });
    return b; }

  // ---- the cost tower beside the house: base PRICE block + the charge blocks
  const TX = 9, TY = 27, GAP = 0.06;
  const price = makeBlock(5.4, 5.6, 5.4, 'PRICE', '#B5714A', '#F2C38E', { big: 0.24, cap: 230, center: true });
  const duty = makeBlock(5.0, 1.8, 5.0, 'STAMP DUTY', '#6B4A34', '#EFE4D2', { inline: true, big: 0.36, px: 170 });
  const fee = makeBlock(4.8, 1.05, 4.8, 'REGISTRATION FEE', '#2F5F92', '#EFE4D2', { inline: true, big: 0.5, px: 190 });
  const slabs = [['CESS', '#5A3F8C'], ['SURCHARGE', '#2F7F6E'], ['SCANNING / COPIES', '#7A6656']].map(([l, c]) => makeBlock(4.5, 0.72, 4.5, l, c, '#F5EDE0', { inline: true, big: 0.6, px: 220 }));
  const order = [price, duty, fee, ...slabs];
  // stacked rest height of block i (bottom z)
  const restZ = (i) => { let z = 0; for (let j = 0; j < i; j++) z += order[j].h + GAP; return z; };
  const tower = { pos: [TX, TY], blocks: order, price, duty, fee, slabs, restZ,
    // place every block on the stack: ps = [price, duty, fee, slab0, slab1, slab2] progress; glow per block optional
    stack(ps, q = {}) { order.forEach((b, i) => { const p = ps[i] ?? 0; if (p <= 0.01) return; const sy = (q.sy && q.sy[i]) ?? 1; b.set(p, [TX, TY, restZ(i) + (q.lift && q.lift[i] || 0)], { rotY: 0.18, glow: q.glow && q.glow[i], grey: q.grey && q.grey[i], sy, drop: q.drop ?? 6 }); }); },
    top: () => [TX, TY, restZ(order.length) + 0.4], at: (i, dz = 0) => [TX, TY - 2.6, restZ(i) + order[i].h / 2 + dz] };

  // ---- an arrow along a curve (tube that draws itself + cone head). set(k, a, color) ; path(points) sets the curve (plan points)
  const arrowM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true });
  let arrowMesh = null, arrowCurve = null, arrowKey = '';
  const head = add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.0, 16), arrowM));
  const arrow = { path(pts) { const key = JSON.stringify(pts); if (key === arrowKey) return; arrowKey = key; if (arrowMesh) { root.remove(arrowMesh); arrowMesh.geometry.dispose(); }
      arrowCurve = new THREE.CatmullRomCurve3(pts.map((p) => P(...p)), false, 'catmullrom', 0.5); arrowMesh = new THREE.Mesh(new THREE.TubeGeometry(arrowCurve, 64, 0.16, 8, false), arrowM); root.add(arrowMesh); },
    set(k, a = 1, color = ORANGE) { k = clamp(k); arrowM.color.set(color); arrowM.opacity = clamp(a); const on = k > 0.01 && a > 0.01 && arrowMesh; if (arrowMesh) arrowMesh.visible = !!on; head.visible = !!on; if (!on) return;
      const idx = arrowMesh.geometry.index.count; arrowMesh.geometry.setDrawRange(0, Math.floor(idx * k / 6) * 6); const u = Math.max(0.01, k), p = arrowCurve.getPointAt(u), tg = arrowCurve.getTangentAt(u);
      head.position.copy(p); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg.normalize()); } };
  reg(() => arrow.set(0));

  // ---- standing board (copy of guidance24's board helper): rounded frame + canvas face 0.05 proud; rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std(o.leg || '#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.34, w * 0.34].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.24, legs + 0.3, 0.24), legM); l.position.set(dx, (legs + 0.3) / 2, -0.2); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.36, h + 0.36, 0.24, 0.1, std(o.frame || '#D6CCBE', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 })); back.position.set(0, legs + h / 2, 0);
    const lt = liveTex(Math.round(w * (o.px || 110)), Math.round(h * (o.px || 110)));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: lt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: lt.tex, emissiveIntensity: o.glow ?? 0.12 })));
    face.position.set(0, legs + h / 2, 0.12 + 0.05); rise.add(face);
    const redraw = (k, ...args) => lt.paint(k, (cx, cw, ch) => draw(cx, cw, ch, ...args)); redraw('init');
    const bd = { g, rise, w, h, legs, redraw, at: (u, v, d = 0.3) => toPlan(rise, (u - 0.5) * w, legs + (1 - v) * h, 0.17 + d), top: () => toPlan(rise, 0, legs + h + 0.7, 0.2),
      glow(a) { back.material.emissiveIntensity = 0.9 * clamp(a); },
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    reg(() => { bd.set(0); bd.glow(0); }); return bd; }

  // generic "official website" payment screen (no portal name, no logo): ticks = [k0,k1,k2] per field, pay = button pressed 0..1
  const FIELDS = ['Property details', 'Value', 'Names'];
  const pay = board(7.2, 15, 0.3, 8.4, 5.8, 2.2, (x, w, h, ticks = [0, 0, 0], press = 0) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = '#1C3557'; x.fillRect(0, 0, w, 90);
    ['#E86A5A', '#E8B84A', '#5AC28A'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(40 + i * 38, 45, 12, 0, 7); x.fill(); });
    x.fillStyle = '#fff'; x.beginPath(); x.roundRect(170, 22, w - 210, 46, 23); x.fill(); font(x, 24, 700); x.fillStyle = '#7C8AA0'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('official website  ·  generic', 195, 46);
    font(x, 46, 800); x.fillStyle = '#1C3557'; x.textAlign = 'center'; x.fillText('PAY REGISTRATION CHARGES', w / 2, 158); font(x, 24, 800); x.fillStyle = '#7C8AA0'; x.fillText('SAMPLE SCREEN  ·  NOT A REAL PORTAL', w / 2, 204);
    FIELDS.forEach((s, i) => { const yy = 272 + i * 84, k = ticks[i] || 0; x.fillStyle = k > 0 ? 'rgba(43,179,168,0.16)' : '#fff'; x.strokeStyle = k > 0 ? TEAL : '#C5CEDB'; x.lineWidth = k > 0 ? 6 : 3;
      x.beginPath(); x.roundRect(110, yy - 32, w - 220, 64, 14); x.fill(); x.stroke(); font(x, 30, 700); x.fillStyle = '#51607A'; x.textAlign = 'left'; x.fillText(s, 140, yy); blankLine(x, 420, w - 220, yy + 10, '#C5CEDB', 5);
      tickMark(x, w - 160, yy - 4, 26, k, TEAL, 11); });
    x.fillStyle = press > 0.5 ? '#B83A05' : ORANGE; x.beginPath(); x.roundRect(w / 2 - 120, h - 76, 240, 54, 27); x.fill(); font(x, 28, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(press > 0.5 ? 'PAID' : 'PAY', w / 2, h - 49); }, { frame: '#2E3B4E', leg: '#2E3B4E', glow: 0.25 });

  // ---- receipt printer + a blank SAMPLE receipt that prints out of the top slot (k 0..1)
  const prG = add(new THREE.Group()); const PRX = 14.6, PRY = 11.5; prG.position.copy(P(PRX, PRY, 0)); prG.rotation.y = 0.12;
  const prBody = rbox(prG, 3.0, 1.5, 2.2, 0.18, std('#2E3B4E', { roughness: 0.5 })); prBody.position.y = 0.75;
  { const slot = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.3), std('#111822')); slot.position.set(0, 1.52, -0.2); prG.add(slot);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.06), new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false })); led.position.set(0.9, 0.95, 1.13); prG.add(led); }
  const rcLt = liveTex(420, 600); rcLt.paint('r', (x, w, h) => { paper(x, w, h, '#E3D8C8'); header(x, w, 'RECEIPT', '#2F5F92', 90, 44); [150, 205, 260, 315].forEach((yy, i) => blankLine(x, 40, i % 2 ? w - 120 : w - 40, yy, '#A89886', 6));
    font(x, 40, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 40, 395); blankLine(x, 80, w - 60, 405, '#A89886', 6); sampleMark(x, w, h, h - 50, 22); });
  const paperG = new THREE.Group(); paperG.position.set(0, 1.52, -0.2); prG.add(paperG);
  const rcBody = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1, 0.04), std('#F4EDE2')); rcBody.position.y = 0.5; paperG.add(rcBody);
  const rcFace = new THREE.Mesh(new THREE.PlaneGeometry(1.94, 0.98), new THREE.MeshBasicMaterial(decal({ map: rcLt.tex, toneMapped: false }))); rcFace.position.set(0, 0.5, 0.03); paperG.add(rcFace);
  const printer = { pos: [PRX, PRY], top: () => toPlan(prG, 0, 1.6 + 3 * paperG.scale.y, 0), slot: () => toPlan(prG, 0, 1.6, -0.2),
    set(p, k = 0) { p = clamp(p); prG.visible = p > 0.01; if (!prG.visible) return; prG.scale.setScalar(Math.max(0.001, Math.min(1.08, backOut(p)))); paperG.visible = k > 0.01; paperG.scale.y = Math.max(0.001, 2.9 * clamp(k)); } };
  reg(() => printer.set(0));

  // ---- generic payment card (no bank, no logo, no number): slab + face. set(p, [x,y,z], {rotY, tilt})
  const pcG = add(new THREE.Group()); const pcT = new THREE.Group(); pcG.add(pcT);
  rbox(pcT, 3.0, 1.9, 0.1, 0.04, std('#20324A', { roughness: 0.4, metalness: 0.2 }));
  const pcLt = liveTex(600, 380); pcLt.paint('c', (x, w, h) => { const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2F5F92'); gr.addColorStop(1, '#1C3557'); x.fillStyle = gr; x.beginPath(); x.roundRect(0, 0, w, h, 34); x.fill();
    x.fillStyle = '#D9B45A'; x.beginPath(); x.roundRect(60, 120, 100, 76, 12); x.fill(); x.strokeStyle = '#A8873A'; x.lineWidth = 3; x.strokeRect(80, 135, 60, 46);
    x.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(70 + i * 120 + j * 22, 270, 7, 0, 7); x.fill(); }
    font(x, 26, 800); x.fillStyle = 'rgba(255,255,255,0.85)'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('PAYMENT CARD · GENERIC', 60, 60); });
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(2.94, 1.86), new THREE.MeshBasicMaterial(decal({ map: pcLt.tex, toneMapped: false, transparent: true }))); f.position.z = 0.09; pcT.add(f); }
  const payCard = { set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); pcG.visible = p > 0.01; if (!pcG.visible) return; const k = backOut(p); pcG.position.copy(P(pos[0], pos[1], pos[2])); pcG.rotation.y = o.rotY ?? 0.2; pcT.rotation.x = o.tilt ?? -0.3; pcT.rotation.z = o.roll ?? 0;
    pcG.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); } };
  reg(() => { pcG.visible = false; });

  // ---- red blocked path: dotted line from (a) to (b) + a red barrier at u = 0.62. set(k, block)
  const bpM = new THREE.MeshBasicMaterial({ color: RED, toneMapped: false, transparent: true }); const NB = 26; let bpCurve = null, bpKey = '';
  const bpDots = Array.from({ length: NB }, () => { const d = add(new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), bpM)); d.visible = false; return d; });
  const barG = add(new THREE.Group()); { const m = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.4 }); [0.75, -0.75].forEach((r) => { const b = rbox(barG, 2.6, 0.38, 0.3, 0.1, m); b.rotation.z = r; });
    const post = rbox(barG, 0.2, 1.8, 0.2, 0.06, std('#2E3B4E')); post.position.y = -1.3; }
  const blockPath = { mid: () => { if (!bpCurve) return [0, 0, 0]; const v = bpCurve.getPoint(0.62); return [v.x, -v.z, v.y]; },
    path(a, b) { const key = JSON.stringify([a, b]); if (key === bpKey) return; bpKey = key; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(a[2], b[2]) + 2.2];
      bpCurve = new THREE.CatmullRomCurve3([P(...a), P(...m), P(...b)], false, 'catmullrom', 0.5); bpDots.forEach((d, i) => d.position.copy(bpCurve.getPoint((i + 0.5) / NB))); },
    set(k, blk = 0) { k = clamp(k); bpDots.forEach((d, i) => { const u = (i + 1) / NB; d.visible = !!bpCurve && k >= u && !(blk > 0.5 && u > 0.66); });
      barG.visible = blk > 0.01 && !!bpCurve; if (barG.visible) { const v = bpCurve.getPoint(0.62); barG.position.copy(v); barG.position.y += 0.1; barG.scale.setScalar(Math.max(0.001, backOut(blk))); barG.rotation.y = 0.3; } } };
  reg(() => blockPath.set(0, 0));

  // ---- budget bar: a long stand with segments laid end to end. segs: [label, color, length]. set(p, ks[]) — each segment grows/drops by its k
  const bbG = add(new THREE.Group()); const BBX = 3.2, BBY = 9.5; bbG.position.copy(P(BBX, BBY, 0)); bbG.rotation.y = 0.1;
  const SEGS = [['price', '#F2C38E', 10.5], ['charges', ORANGE, 4.2], ['advocate', '#A9BFDE', 1.6], ['drafting', '#C9B8E6', 1.4], ['record transfer', '#E3C9A0', 1.9]];
  const bbStand = rbox(bbG, 1, 0.4, 2.4, 0.1, std('#2E3B4E')); bbStand.position.y = 0.2;
  const segMs = SEGS.map(([, c], i) => { const m = std(c, { roughness: 0.6, emissive: new THREE.Color(c), emissiveIntensity: i === 1 ? 0.25 : 0.05 }); const me = rbox(bbG, 1, 1.7 - i * 0.0, 1.7 - i * 0.04, 0.12, m); me.visible = false; return me; });
  const segX = (i) => { let x = 0.25; for (let j = 0; j < i; j++) x += SEGS[j][2] + 0.08; return x; };
  const budget = { segs: SEGS, at: (i, u = 0.5) => toPlan(bbG, segX(i) + SEGS[i][2] * u, 2.0, 0.85), end: () => toPlan(bbG, segX(SEGS.length), 1.0, 0.85),
    set(p, ks = []) { p = clamp(p); bbG.visible = p > 0.01; if (!bbG.visible) return; const L = segX(SEGS.length) + 0.25; bbStand.scale.x = Math.max(0.01, L * ease(prog(p, 0, 0.5))); bbStand.position.x = L / 2;
      segMs.forEach((me, i) => { const k = clamp(ks[i] ?? 0); me.visible = k > 0.01; if (!me.visible) return; const len = SEGS[i][2];
        if (i === 0) { me.scale.x = Math.max(0.01, len * ease(k)); me.position.set(segX(0) + len * ease(k) / 2, 1.25, 0); }
        else { me.scale.x = len; me.position.set(segX(i) + len / 2, 1.25 + 5 * (1 - ease(k)), 0); } }); } };
  reg(() => budget.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 22, fz: 4 },
    tower: { s: 62, yaw: -0.35, pitch: 1.12, tx: 1200, ty: 560, fx: 9.5, fy: 26, fz: 5.2 },
    towerTop: { s: 85, yaw: -0.3, pitch: 1.15, tx: 1200, ty: 560, fx: 9.3, fy: 25.5, fz: 7.4 },
    pay: { s: 52, yaw: -0.08, pitch: 1.16, tx: 1180, ty: 540, fx: 8.6, fy: 14.5, fz: 4.8 },
    printer: { s: 56, yaw: -0.25, pitch: 1.1, tx: 1180, ty: 600, fx: 14, fy: 12, fz: 2.6 },
    budget: { s: 34, yaw: -0.12, pitch: 1.05, tx: 1100, ty: 600, fx: 13, fy: 10, fz: 2.4 } };

  return { root, tower, price, duty, fee, slabs, arrow, pay, printer, payCard, blockPath, budget, cams, toPlan, reset() { R.forEach((f) => f()); } };
}
