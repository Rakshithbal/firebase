// Y09 cement kit: UNBRANDED cement bags by type (OPC / PPC / PSC), pallet + neat stack + tarp, red storage mistakes (bags on damp
// ground, a too-high wobbly stack, a lumpy bag, a torn wet bag), first-in-first-out arrows, a drum mixer with measuring boxes and a
// red "extra water" bucket, a delivery truck that unloads bags, a ready-mix truck with a turning drum + ticket card, and a site
// register on a small table. NO brand names anywhere: bag labels carry only the type, "GRADE ——", "DATE ——/——" and a generic icon.
// Every set(...) is a pure function of its inputs (renders are per-frame, out of order). Call reset() once per frame.
//
// Coordinates: plan feet on the same 30×40 plot as kit/site.js — x across (left→right seen from the road), y depth (0 = road side),
// z height above the plot top. Pass the plot's W (world = (x − 15, z, 20 − y)); add C.root under the same lifted tile group as the
// site. Inside the root a plan point (x, y, z) is local (x, z, −y). Layout (front setback, clear of the site footprint y ≥ 6.1):
//   hero bags x 3.4–10.2 at y 1.6 · pallet + stack x 3.2–7.8, y 2.4–4.8 · damp-ground / too-high bags x 9.4–13.6, y 2.8–5.2 ·
//   lumpy + torn bags y ≈ 1.3, x 11–13.6 · drum mixer (16.6, 3.2) · measuring boxes x 18.6–22.6, y 1.0–1.9 · register table (21.6, 4.2)
//   · trucks on the city road in front (y ≈ −11, z = opts.roadZ ≈ −1.75 relative to the lifted plot top — the city road top with the street at its usual 0.3 height).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const seg = (p, a, b) => clamp((p - a) / (b - a));
const stag = (p, i, n, spread = 0.6) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const bounce = (x) => { x = clamp(x); if (x < 0.7) return easeOut(x / 0.7); const k = (x - 0.7) / 0.3; return 1 + Math.sin(k * Math.PI) * 0.06 * (1 - k); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const RED = '#D93A2B', ORANGE = '#EF4B06', TEAL = '#1E9C8C';
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function vis(g, p) { g.visible = p > 0.001; }
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }

// ---- bag: woven sack (soft pillow) + printed label panel; generic text only
const BAG_COL = { OPC: '#A9A39B', PPC: '#D9C3A0', PSC: '#9AA7B3' };
const BAG_INK = { OPC: '#4A4540', PPC: '#6B4A2A', PSC: '#34465A' };
const labelCache = {};
function labelTex(type) {
  if (labelCache[type]) return labelCache[type];
  return (labelCache[type] = canvasTex(384, 512, (x, w, h) => {
    const r = rng(type.charCodeAt(1) * 7); x.fillStyle = BAG_COL[type]; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,255,255,${0.04 + r() * 0.06})`; x.fillRect(r() * w, r() * h, 2 + r() * 10, 1); }   // weave texture
    x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.roundRect(34, 40, w - 68, h - 80, 26); x.fill();
    x.fillStyle = BAG_INK[type]; x.fillRect(34, 40, w - 68, 92); x.beginPath(); x.roundRect(34, 40, w - 68, 92, [26, 26, 0, 0]); x.fill();
    x.fillStyle = '#FFFFFF'; x.font = '800 40px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CEMENT', w / 2, 86);
    // generic icon: a heap of powder + a trowel outline
    x.fillStyle = BAG_INK[type]; x.beginPath(); x.moveTo(w / 2 - 70, 250); x.quadraticCurveTo(w / 2, 150, w / 2 + 70, 250); x.closePath(); x.fill();
    x.strokeStyle = BAG_INK[type]; x.lineWidth = 6; x.beginPath(); x.moveTo(w / 2 + 40, 175); x.lineTo(w / 2 + 92, 150); x.stroke();
    x.fillStyle = BAG_INK[type]; x.font = '800 104px Inter, Arial'; x.fillText(type, w / 2, 316);
    x.font = '700 30px Inter, Arial'; x.fillStyle = '#5B534C'; x.fillText('GRADE  ——', w / 2, 384); x.fillText('DATE  ——/——', w / 2, 426);
  }));
}
export function bagMesh(type, { upright = false } = {}) {
  // lying: x 2.2 wide, y 1.25 deep, z 0.48 high; upright: x 1.4 wide, y 0.5 thick, z 2.2 tall (label faces the road, −y)
  const g = new THREE.Group(); const sack = std(BAG_COL[type], { roughness: 0.95 });
  const W = upright ? 1.4 : 2.2, H = upright ? 2.2 : 0.48, D = upright ? 0.5 : 1.25;
  const body = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, Math.min(W, H, D) * 0.42), sack); body.castShadow = body.receiveShadow = true; body.position.y = H / 2; g.add(body);
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(upright ? 1.12 : 1.5, upright ? 1.5 : 0.95), new THREE.MeshStandardMaterial({ map: labelTex(type), roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  if (upright) { lab.position.set(0, H * 0.52, D / 2 + 0.03); } else { lab.rotation.x = -Math.PI / 2; lab.rotation.z = Math.PI / 2 * 0; lab.position.set(0, H + 0.03, 0); }
  g.add(lab); g.userData = { body, sack, lab, W, H, D }; return g;
}

export function buildCement(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const roadY = opts.roadY ?? -11, roadZ = opts.roadZ ?? -1.75;
  const pieces = [];

  // ---- hero bags (upright, labels to the road): drop with a bounce, spin, fly to a plan point along an arc
  const heroAt = { OPC: [4.2, 1.6], PPC: [6.8, 1.6], PSC: [9.4, 1.6] };
  const bags = {};
  Object.keys(heroAt).forEach((type) => {
    const g = add(new THREE.Group()); const m = bagMesh(type, { upright: true }); g.add(m); const [x, y] = heroAt[type];
    const st = { p: 0, spin: 0, fly: 0, to: [x, y, 0], arc: 6 };
    const apply = () => { vis(g, st.p * (st.fly < 1 ? 1 : 0)); const d = bounce(st.p); let pos = P(x, y, (1 - d) * 7);
      if (st.fly > 0) { const f = ease(st.fly), [tx, ty, tz] = st.to; pos = P(x + (tx - x) * f, y + (ty - y) * f, tz * f + Math.sin(Math.PI * f) * st.arc); }
      g.position.copy(pos); const s = st.fly > 0 ? Math.max(0.001, 1 - 0.88 * ease(st.fly)) : 1; g.scale.setScalar(s);
      g.rotation.set(0, st.spin * Math.PI * 2 + (st.fly > 0 ? st.fly * 4 : 0), st.fly > 0 ? Math.sin(st.fly * 6) * 0.3 : 0); };
    bags[type] = { pos: [x, y, 2.3], g, set(p) { st.p = clamp(p); apply(); }, spin(a) { st.spin = a; apply(); },
      fly(p, toPlan = [15, 20, 0], arcH = 6) { st.fly = clamp(p); st.to = [toPlan[0], toPlan[1], toPlan[2] ?? 0]; st.arc = arcH; apply(); },
      _reset() { st.p = 0; st.spin = 0; st.fly = 0; apply(); } };
    pieces.push(bags[type]);
  });
  const bag = (type, o) => bagMesh(type, o);

  // ---- pallet + neat stack + tarp cover
  const wood = std('#B98A5A', { roughness: 0.9 }), woodD = std('#946B43', { roughness: 0.9 });
  const palG = add(new THREE.Group()); const PX0 = 3.2, PX1 = 7.8, PY0 = 2.4, PY1 = 4.8;
  for (let i = 0; i < 7; i++) { const x0 = PX0 + i * ((PX1 - PX0 - 0.45) / 6); palG.add(boxAt(x0, x0 + 0.45, PY0, PY1, 0.42, 0.55, wood)); }
  [PY0 + 0.1, (PY0 + PY1) / 2, PY1 - 0.1].forEach((yy) => palG.add(boxAt(PX0, PX1, yy - 0.2, yy + 0.2, 0, 0.42, woodD)));
  const pallet = { pos: [(PX0 + PX1) / 2, PY0, 0.55], set(p) { p = clamp(p); vis(palG, p); palG.position.y = (1 - bounce(p)) * 3; } };
  pieces.push(pallet);
  const stackG = add(new THREE.Group()); const stackBags = []; const LAY = 0.45;
  for (let k = 0; k < 24; k++) { const layer = Math.floor(k / 4), i = k % 4, cx = i % 2, cy = Math.floor(i / 2); const type = ['PPC', 'OPC', 'PPC', 'PSC'][(layer + i) % 4];
    const m = bagMesh(type); m.scale.set(1, 0.94, 0.92); const bx = PX0 + 1.15 + cx * 2.3, by = PY0 + 0.62 + cy * 1.18;
    m.position.copy(P(bx, by, 0.56 + layer * LAY)); if (layer % 2) m.rotation.y = 0.02; stackG.add(m); stackBags.push({ m, layer, bx, by }); }
  const stack = { pos: [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.56], top: (n) => 0.56 + Math.ceil(n / 4) * LAY,
    set(p, n = 20) { p = clamp(p); vis(stackG, p); const N = Math.min(24, Math.round(n));
      stackBags.forEach((b, k) => { const q = stag(p, k, N, 0.75); b.m.visible = k < N && q > 0.001; b.m.position.y = 0.56 + b.layer * LAY + (1 - bounce(q)) * 2.5; }); } };
  pieces.push(stack);
  const tarpM = std('#3E6E8E', { roughness: 0.7, side: THREE.DoubleSide }); const coverG = add(new THREE.Group());
  const coverTop = new THREE.Group(); coverG.add(coverTop);
  const tarp = new THREE.Mesh(new RoundedBoxGeometry(PX1 - PX0 + 0.5, 1, PY1 - PY0 + 0.5, 3, 0.18), tarpM); tarp.castShadow = true; tarp.position.y = -0.5; coverTop.add(tarp);
  const cover = { pos: [(PX0 + PX1) / 2, PY0 - 0.2, 2.2], set(p, n = 20) { p = clamp(p); vis(coverG, p); const top = stack.top(n) + 0.12; const h = Math.max(0.02, (top - 0.45) * easeOut(p));
    coverTop.position.copy(P((PX0 + PX1) / 2, (PY0 + PY1) / 2, top + (1 - easeOut(Math.min(1, p * 2))) * 1.5)); coverTop.scale.set(1, h, 1); } };
  pieces.push(cover);

  // ---- red storage mistakes: bags on damp ground; a too-high wobbly stack
    const groundG = add(new THREE.Group()); const damp = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: '#4A3A30', transparent: true, opacity: 0.75, roughness: 1, depthWrite: false }));
  damp.rotation.x = -Math.PI / 2; damp.scale.set(2.6, 1.6, 1); damp.position.copy(P(11.5, 4.0, 0.02)); damp.renderOrder = 2; groundG.add(damp);
  const gBags = []; [[10.6, 3.5, 0.2], [12.5, 3.7, -0.25], [11.4, 4.6, 0.6]].forEach(([x, y, r], i) => { const m = bagMesh(['OPC', 'PPC', 'PSC'][i]); m.userData.sack = m.userData.sack.clone(); m.userData.body.material = m.userData.sack;
    m.position.copy(P(x, y, 0.02)); m.rotation.y = r; groundG.add(m); gBags.push(m); });
  const ground = { pos: [11.5, 4.0, 0.6], set(p) { p = clamp(p); vis(groundG, p); damp.material.opacity = 0.75 * easeOut(p); damp.scale.set(2.6 * (0.5 + 0.5 * easeOut(p)), 1.6 * (0.5 + 0.5 * easeOut(p)), 1);
    gBags.forEach((m, i) => { const q = stag(p, i, 3, 0.5); m.visible = q > 0.001; m.position.y = (1 - bounce(q)) * 2.5; const s = m.userData.sack; s.color.set(BAG_COL[['OPC', 'PPC', 'PSC'][i]]).lerp(new THREE.Color('#6B5A4E'), 0.35 * p);
      s.emissive.set(RED); s.emissiveIntensity = 0.55 * p; }); } };
  pieces.push(ground);
  const highG = add(new THREE.Group()); const hBags = []; const hMat = std('#B8AFA5', { roughness: 0.95, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  for (let k = 0; k < 13; k++) { const m = bagMesh('OPC'); m.userData.body.material = hMat; m.position.set(0, k * LAY, 0); m.rotation.y = Math.sin(k * 2.1) * 0.12; highG.add(m); hBags.push(m); }
  highG.position.copy(P(11.6, 4.0, 0));
  const tooHigh = { pos: [11.6, 4.0, 6.2], set(p) { p = clamp(p); vis(highG, p); hMat.emissiveIntensity = 0.6 * p; hMat.color.set('#B8AFA5').lerp(new THREE.Color('#E2A091'), 0.5 * p);
    hBags.forEach((m, k) => { const q = stag(p, k, 13, 0.7); m.visible = q > 0.001; m.position.y = k * LAY + (1 - bounce(q)) * 2; m.position.x = Math.sin(k * 0.55) * 0.08 * k * p; m.rotation.z = 0.012 * k * p; }); } };
  pieces.push(tooHigh);

  // ---- first in, first out: orange arrows (old out at the front → road, new in at the back)
  const arrowM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.5, roughness: 0.5 });
  function flatArrow(len) { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, len), arrowM); sh.position.z = -len / 2; g.add(sh);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 3), arrowM); head.rotation.x = -Math.PI / 2; head.position.z = -len - 0.35; g.add(head); return { g, sh, head, len }; }
  const fifoG = add(new THREE.Group()); const aOut = flatArrow(1.3), aIn = flatArrow(0.9); fifoG.add(aOut.g, aIn.g);
  aOut.g.position.copy(P(5.5, 2.3, 3.05)); aOut.g.rotation.y = Math.PI;            // old bags out at the front, toward the road (−y in plan = +z local)
  aIn.g.position.copy(P(5.5, 6.3, 3.05));                                           // new bags in at the back, toward the stack
  const fifo = { posOut: [5.5, 0.7, 3.2], posIn: [5.5, 5.9, 3.2], pos: [5.5, 0.7, 3.2], set(p) { p = clamp(p); vis(fifoG, p);
    [[aOut, 0], [aIn, 0.25]].forEach(([a, d]) => { const q = seg(p, d, d + 0.75); a.g.visible = q > 0.001; a.g.scale.set(1, 1, Math.max(0.01, easeOut(q))); }); } };
  pieces.push(fifo);

  // ---- a lumpy bag (hard lumps) and a torn wet bag
  const lumpyG = add(new THREE.Group()); const lb = bagMesh('PPC'); lb.userData.body.material = lb.userData.sack = lb.userData.sack.clone(); lumpyG.add(lb);
  const lr = rng(5); for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.14 + lr() * 0.1, 10, 8), lb.userData.sack); s.position.set((lr() - 0.5) * 1.5, 0.42 + lr() * 0.06, (lr() - 0.5) * 0.8); s.castShadow = true; lumpyG.add(s); }
  lumpyG.position.copy(P(11.2, 1.3, 0)); lumpyG.rotation.y = 0.15;
  const lumpy = { pos: [11.2, 1.3, 0.8], set(p, red = 1) { p = clamp(p); vis(lumpyG, p); lumpyG.position.y = (1 - bounce(p)) * 2.5; const s = lb.userData.sack;
    s.color.set(BAG_COL.PPC); s.emissive.set(RED); s.emissiveIntensity = 0.62 * red * p; } };
  pieces.push(lumpy);
  const tornG = add(new THREE.Group()); const tb = bagMesh('OPC'); tb.userData.body.material = std('#8E877F', { roughness: 0.7 }); tornG.add(tb);
  const wet = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), new THREE.MeshStandardMaterial({ color: '#5F574F', roughness: 0.35, transparent: true, opacity: 0.85 })); wet.rotation.x = -Math.PI / 2; wet.position.set(0.45, 0.5, 0.1); tornG.add(wet);
  const tear = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.12), new THREE.MeshBasicMaterial({ color: '#2B2420' })); tear.rotation.x = -Math.PI / 2; tear.rotation.z = 0.5; tear.position.set(-0.35, 0.495, -0.1); tornG.add(tear);
  const spill = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), std('#C9C2B8')); spill.rotation.x = -Math.PI / 2; spill.scale.set(1.4, 0.7, 1); spill.position.set(-0.9, 0.02, -0.6); tornG.add(spill);
  tornG.position.copy(P(13.4, 1.4, 0)); tornG.rotation.y = -0.3;
  const torn = { pos: [13.4, 1.4, 0.8], set(p) { p = clamp(p); vis(tornG, p); tornG.position.y = (1 - bounce(p)) * 2.5; tb.userData.body.material.emissive = new THREE.Color(RED); tb.userData.body.material.emissiveIntensity = 0.55 * p; } };
  pieces.push(torn);

  // ---- drum mixer
  const steel = std('#5E6A73', { roughness: 0.45, metalness: 0.5 }), drumM = std('#E07A3C', { roughness: 0.5 }), drumIn = std('#3A3532', { roughness: 0.9 });
  const mixG = add(new THREE.Group()); const MX = 16.6, MY = 3.2;
  [[-0.8, -0.6], [0.8, -0.6], [-0.8, 0.6], [0.8, 0.6]].forEach(([dx, dy]) => mixG.add(boxAt(MX + dx - 0.08, MX + dx + 0.08, MY + dy - 0.08, MY + dy + 0.08, 0, 1.6, steel)));
  mixG.add(boxAt(MX - 0.95, MX + 0.95, MY - 0.75, MY + 0.75, 1.5, 1.65, steel));
  const wheel = (dx) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.11, 8, 18), std('#2A2A2A')); w.rotation.y = Math.PI / 2; w.position.copy(P(MX + dx, MY + 0.75, 0.38)); mixG.add(w); }; wheel(-0.9); wheel(0.9);
  const drumPivot = new THREE.Group(); drumPivot.position.copy(P(MX, MY, 2.45)); drumPivot.rotation.x = -0.55; mixG.add(drumPivot);   // tilted toward the road
  const drumSpin = new THREE.Group(); drumPivot.add(drumSpin);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.9, 28), drumM); drum.castShadow = true; drumSpin.add(drum);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.95, 0.7, 28, 1, true), drumM); cone.position.y = 0.8; drumSpin.add(cone);
  const cone2 = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.55, 0.5, 28), drumM); cone2.position.y = -0.7; drumSpin.add(cone2);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.48, 24), drumIn); mouth.rotation.x = -Math.PI / 2; mouth.position.y = 1.16; drumSpin.add(mouth);
  for (let i = 0; i < 6; i++) { const rib = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.12), std('#C8642E')); const a = i / 6 * Math.PI * 2; rib.position.set(Math.cos(a) * 0.97, 0, Math.sin(a) * 0.97); rib.rotation.y = -a; drumSpin.add(rib); }
  const mixer = { pos: [MX, MY, 3.6], mouth: [MX, MY - 0.55, 3.3], set(p) { p = clamp(p); vis(mixG, p); mixG.position.y = (1 - bounce(p)) * 3; }, spin(t) { drumSpin.rotation.y = t * 2.4; } };
  pieces.push(mixer);

  // ---- measuring boxes: cement · sand · aggregate · water
  const measG = add(new THREE.Group()); const boxes = [];
  const contents = [['cement', '#B9B3AA'], ['sand', '#D9B783'], ['aggregate', '#8F8A83'], ['water', '#5BA6D6']];
  contents.forEach(([name, col], i) => { const g = new THREE.Group(); const x0 = 18.6 + i * 1.05; const frame = std('#A57A4E', { roughness: 0.9 });
    g.add(boxAt(x0, x0 + 0.9, 1.0, 1.08, 0, 0.62, frame), boxAt(x0, x0 + 0.9, 1.82, 1.9, 0, 0.62, frame), boxAt(x0, x0 + 0.08, 1.0, 1.9, 0, 0.62, frame), boxAt(x0 + 0.82, x0 + 0.9, 1.0, 1.9, 0, 0.62, frame));
    const fill = boxAt(x0 + 0.08, x0 + 0.82, 1.08, 1.82, 0, 0.5, name === 'water' ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.15, transparent: true, opacity: 0.85 }) : std(col, { roughness: 1 })); g.add(fill);
    if (name === 'aggregate') { const r = rng(9); for (let k = 0; k < 14; k++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.07 + r() * 0.05), std('#7A756E')); s.position.copy(P(x0 + 0.15 + r() * 0.6, 1.15 + r() * 0.6, 0.52)); g.add(s); } }
    measG.add(g); boxes.push({ g, name, pos: [x0 + 0.45, 1.45, 0.7] }); });
  const measure = { pos: [20.6, 1.45, 0.8], boxes: boxes.map((b) => ({ name: b.name, pos: b.pos })), set(p) { p = clamp(p); vis(measG, p);
    boxes.forEach((b, i) => { const q = stag(p, i, 4, 0.6); b.g.visible = q > 0.001; b.g.position.y = (1 - bounce(q)) * 2.5; }); } };
  pieces.push(measure);

  // ---- extra water: a red bucket tipping into the mixer mouth, with a stream
  const ewG = add(new THREE.Group()); const bucketM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 });
  const bucketPivot = new THREE.Group(); bucketPivot.position.copy(P(MX + 1.3, MY - 1.2, 4.3)); ewG.add(bucketPivot);
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.7, 20, 1, true), bucketM); bucket.material.side = THREE.DoubleSide; bucketPivot.add(bucket);
  const bBase = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), bucketM); bBase.rotation.x = Math.PI / 2; bBase.position.y = -0.35; bucketPivot.add(bBase);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 1, 10), new THREE.MeshStandardMaterial({ color: '#6FB4E0', transparent: true, opacity: 0.85, roughness: 0.1 })); ewG.add(stream);
  const extraWater = { pos: [MX + 1.3, MY - 1.2, 4.9], set(p) { p = clamp(p); vis(ewG, p); const tip = easeOut(seg(p, 0, 0.45)); bucketPivot.rotation.set(0, 0, 0); bucketPivot.rotation.x = 0; bucketPivot.rotation.z = 1.9 * tip;
    bucketPivot.position.copy(P(MX + 1.3, MY - 1.2, 4.3 + (1 - easeOut(seg(p, 0, 0.3))) * 2));
    const f = seg(p, 0.4, 0.6); stream.visible = f > 0.01; const a = P(MX + 0.95, MY - 1.2, 4.2), b = P(MX + 0.15, MY - 0.7, 3.25); const d = b.clone().sub(a), L = d.length();
    stream.position.copy(a).addScaledVector(d, 0.5 * f); stream.scale.set(1, Math.max(0.01, L * f), 1); stream.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); } };
  pieces.push(extraWater);

  // ---- trucks on the road in front: a delivery truck (bags on the bed) and a ready-mix truck (turning drum)
  const cabM = std('#E8E2D6', { roughness: 0.5 }), cabD = std('#3E4A55', { roughness: 0.4, metalness: 0.2 }), tyre = std('#2A2A2A');
  function truckBody(len, col) { const g = new THREE.Group(); const cab = boxAt(0, 2.8, -1.6, 1.6, 0.9, 4.2, std(col, { roughness: 0.5 })); g.add(cab);
    g.add(boxAt(2.2, 2.85, -1.45, 1.45, 2.6, 3.9, cabD));                                     // windscreen
    g.add(boxAt(-len, 0, -1.7, 1.7, 0.9, 1.4, cabM));                                         // chassis / bed floor
    [[-len + 1.4], [-len + 3.2], [1.5]].forEach(([x]) => [-1.5, 1.5].forEach((y) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.45, 18), tyre); w.rotation.x = Math.PI / 2; w.position.copy(P(x, y, 0.62)); w.castShadow = true; g.add(w); }));
    return g; }
  const truckG = add(new THREE.Group()); const tb0 = truckBody(8, '#4F7BA0'); truckG.add(tb0);
  [-1.6, 1.6].forEach((y) => truckG.add(boxAt(-8, 0, y - 0.08, y + 0.08, 1.4, 2.6, std('#3F6283'))));     // bed side rails
  const bedBags = []; for (let k = 0; k < 12; k++) { const m = bagMesh(['OPC', 'PPC', 'PSC'][k % 3]); const cx = k % 4, cy = Math.floor(k / 4) % 2, lay = Math.floor(k / 8);
    m.position.copy(P(-7 + cx * 1.75 + 0.8, (cy - 0.5) * 1.3, 1.4 + lay * 0.46)); m.rotation.y = Math.PI / 2; m.scale.setScalar(0.85); truckG.add(m); bedBags.push(m); }
  const unloadBags = []; const UNL = [[3.6, 0.7], [5.6, 0.75], [7.6, 0.7]];
  UNL.forEach(([x, y], i) => { const m = bagMesh(['OPC', 'PPC', 'PSC'][i]); add(m); unloadBags.push({ m, x, y }); });
  const TRUCK_STOP = 6;
  const truck = { pos: [TRUCK_STOP - 3, roadY, roadZ + 4.5], set(p) { p = clamp(p); vis(truckG, p); const x = -30 + (TRUCK_STOP + 30) * easeOut(p);
      truckG.position.copy(P(x, roadY, roadZ)); },
    unload(p) { p = clamp(p); bedBags.forEach((m, k) => (m.visible = k < 12 - Math.floor(p * 3 + 0.0001) * 1)); unloadBags.forEach((u, i) => { const q = stag(p, i, 3, 0.5); u.m.visible = q > 0.001;
      const sx = TRUCK_STOP - 4, sy = roadY + 1, sz = roadZ + 1.9; const f = ease(q); u.m.position.copy(P(sx + (u.x - sx) * f, sy + (u.y - sy) * f, sz + (0 - sz) * f + Math.sin(Math.PI * f) * 4)); u.m.rotation.y = (1 - f) * 1.2; }); },
    unloadPos: UNL.map(([x, y]) => [x, y, 0.6]) };
  pieces.push(truck); unloadBags.forEach((u) => (u.m.visible = false));
  const rmcG = add(new THREE.Group()); rmcG.add(truckBody(8.5, '#E8E2D6'));
  const rDrumPivot = new THREE.Group(); rDrumPivot.position.copy(P(-4.3, 0, 3.6)); rDrumPivot.rotation.z = 0.18; rmcG.add(rDrumPivot);
  const rDrumSpin = new THREE.Group(); rDrumPivot.add(rDrumSpin);
  const rd = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.1, 6.2, 28), std('#F0EBE2', { roughness: 0.45 })); rd.rotation.z = Math.PI / 2; rd.castShadow = true; rDrumSpin.add(rd);
  for (let i = 0; i < 3; i++) { const band = new THREE.Mesh(new THREE.TorusGeometry(1.35 - i * 0.12, 0.09, 8, 28), std(ORANGE)); band.rotation.y = Math.PI / 2; band.position.x = -1.8 + i * 1.8; rDrumSpin.add(band); }
  const stripe = boxAt(-3, 3, -0.08, 0.08, 1.45, 1.62, std(ORANGE)); rDrumSpin.add(stripe);
  const RMC_STOP = 23;
  const rmc = { pos: [RMC_STOP - 4.3, roadY, roadZ + 5.6], set(p) { p = clamp(p); vis(rmcG, p); const x = 50 - (50 - RMC_STOP) * easeOut(p); rmcG.position.copy(P(x, roadY, roadZ)); rmcG.rotation.y = Math.PI; },
    spin(t) { rDrumSpin.rotation.x = t * 1.6; } };
  pieces.push(rmc);
  const ticketTex = canvasTex(256, 320, (x, w, h) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 54);
    x.fillStyle = '#FFFFFF'; x.font = '800 26px Inter, Arial'; x.textAlign = 'center'; x.fillText('DELIVERY TICKET', w / 2, 36);
    x.fillStyle = '#9A928A'; for (let i = 0; i < 7; i++) { x.fillRect(26, 84 + i * 30, 90, 10); x.fillRect(140, 84 + i * 30, 88, 10); } });
  const ticketG = add(new THREE.Group()); const tk = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.75), new THREE.MeshStandardMaterial({ map: ticketTex, roughness: 0.7, side: THREE.DoubleSide })); tk.castShadow = true; ticketG.add(tk);
  ticketG.position.copy(P(RMC_STOP - 6.5, roadY + 2.6, roadZ + 4.8));
  const ticket = { pos: [RMC_STOP - 6.5, roadY + 2.6, roadZ + 4.8], set(p) { p = clamp(p); vis(ticketG, p); const e = bounce(p); ticketG.scale.setScalar(Math.max(0.001, e)); ticketG.rotation.set(-0.25, -0.3 + (1 - e) * 1.5, 0); } };
  pieces.push(ticket);

  // ---- site register on a small table
  const regG = add(new THREE.Group()); const RX = 21.6, RY = 4.2, TZ = 2.5;
  regG.add(boxAt(RX - 1.1, RX + 1.1, RY - 0.7, RY + 0.7, TZ - 0.12, TZ, std('#B98A5A')));
  [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].forEach(([dx, dy]) => regG.add(boxAt(RX + dx - 0.06, RX + dx + 0.06, RY + dy - 0.06, RY + dy + 0.06, 0, TZ - 0.12, std('#8C6A46'))));
  const pageTex = canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#FBF7EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#C9BFAF'; x.fillRect(w / 2 - 2, 0, 4, h);
    x.strokeStyle = '#D8CFC0'; x.lineWidth = 2; for (let i = 1; i < 10; i++) { x.beginPath(); x.moveTo(14, i * 30); x.lineTo(w - 14, i * 30); x.stroke(); }
    x.fillStyle = '#3E5F8A'; x.font = '700 20px Inter, Arial'; x.fillText('IN', 40, 24); x.fillText('USED', 150, 24); x.fillText('IN', 296, 24); x.fillText('USED', 406, 24);
    x.fillStyle = 'rgba(62,95,138,0.55)'; for (let i = 1; i < 8; i++) { x.fillRect(40, 38 + i * 30 - 12, 40 + (i * 13) % 30, 6); x.fillRect(150, 38 + i * 30 - 12, 30 + (i * 7) % 26, 6); if (i < 5) { x.fillRect(296, 38 + i * 30 - 12, 36, 6); x.fillRect(406, 38 + i * 30 - 12, 28, 6); } } });
  const book = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.06), new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.9 })); book.rotation.x = -Math.PI / 2; book.position.copy(P(RX, RY, TZ + 0.03)); regG.add(book);
  regG.add(boxAt(RX - 0.88, RX + 0.88, RY - 0.56, RY + 0.56, TZ, TZ + 0.025, std('#7A3E2A')));
  const register = { pos: [RX, RY, TZ + 0.3], set(p) { p = clamp(p); vis(regG, p); regG.position.y = (1 - bounce(p)) * 2.5; book.scale.set(Math.max(0.01, easeOut(seg(p, 0.4, 1))), 1, 1); } };
  pieces.push(register);

  function reset() { Object.values(bags).forEach((b) => b._reset()); [pallet, cover, ground, tooHigh, fifo, mixer, measure, extraWater, rmc, ticket, register].forEach((x) => x.set(0));
    stack.set(0); lumpy.set(0, 0); torn.set(0); truck.set(0); truck.unload(0); unloadBags.forEach((u) => (u.m.visible = false)); bedBags.forEach((m) => (m.visible = true)); mixer.spin(0); rmc.spin(0); }
  reset();
  return { root, W, bag, bags, pallet, stack, cover, ground, tooHigh, fifo, lumpy, torn, mixer, measure, extraWater, truck, rmc, ticket, register, reset,
    yard: [2, 0.5, 14, 5.5], roadY, roadZ,
    // camera keys (stage.setCam; target = WL(plan) with the tile lift; pass through env keys as fx/fy/fz)
    cams: { yard: { s: 55, yaw: -0.45, pitch: 1.0, fx: 8, fy: 3, fz: 1.4 }, hero: { s: 80, yaw: -0.3, pitch: 1.18, fx: 6.8, fy: 1.6, fz: 1.3 },
      mixer: { s: 62, yaw: -0.55, pitch: 1.0, fx: 18.6, fy: 2.6, fz: 1.8 }, lane: { s: 26, yaw: -0.4, pitch: 0.9, fx: 13, fy: -5, fz: -1 } } };
}
