// Y10 khata kit: an empty 30×40 plot with orange boundary pegs + string line, two large SAMPLE khata documents (A and B) standing on the plot,
// rubber stamps that slam onto them, a stack of generic sample papers on a small table, and a padlock that can open.
// No real names, numbers, seals or logos anywhere: every document says "SAMPLE · NOT A REAL DOCUMENT" and its fields are blank lines.
// Every set(...) is a pure function of its inputs; call reset() once per frame, then set what you need.
//
// Coordinates: plan feet like house.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0). Inside the root a plan point (x, y, z) is local
// (x, z, −y) — anything a chapter adds under K.root must use that convention (or add to the scene with W/WL).
// Flicker rule: no two surfaces share a plane — decals sit ≥ 0.04 ft proud and use polygonOffset.
import * as THREE from 'three';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', GREY = '#7D7770', INKC = '#3A2A20';

// ---- canvas textures
function docTexture(letter) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 1024; const x = c.getContext('2d');
  x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 768, 1024);
  x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(22, 22, 724, 980);
  // header band
  x.fillStyle = letter === 'A' ? '#5A2A12' : '#4C4A47'; x.fillRect(22, 22, 724, 150);
  x.fillStyle = '#FFFFFF'; x.font = '700 76px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('KHATA · ' + letter, 384, 98);
  x.fillStyle = '#7A6656'; x.font = '700 26px Inter, Arial'; x.fillText('PROPERTY RECORD  ·  SAMPLE', 384, 210);
  // fields: blank lines only
  const F = [['Owner', 300], ['Property ID', 400], ['Ward', 500], ['Area', 600]];
  x.textAlign = 'left'; F.forEach(([n, y]) => { x.fillStyle = INKC; x.font = '600 38px Inter, Arial'; x.fillText(n, 80, y); x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(330, y + 18); x.lineTo(690, y + 18); x.stroke(); });
  // stamp box (bottom right)
  x.setLineDash([14, 10]); x.strokeStyle = '#B8A894'; x.lineWidth = 5; x.strokeRect(470, 700, 230, 230); x.setLineDash([]);
  x.fillStyle = '#B8A894'; x.font = '600 24px Inter, Arial'; x.textAlign = 'center'; x.fillText('stamp', 585, 955);
  // signature line (blank)
  x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(80, 880); x.lineTo(380, 880); x.stroke(); x.fillStyle = '#9C8C7C'; x.font = '600 24px Inter, Arial'; x.textAlign = 'left'; x.fillText('Signature', 80, 915);
  // watermark
  x.save(); x.translate(384, 560); x.rotate(-0.62); x.fillStyle = 'rgba(217,58,43,0.17)'; x.font = '800 64px Inter, Arial'; x.textAlign = 'center'; x.fillText('SAMPLE · NOT A REAL', 0, -36); x.fillText('DOCUMENT', 0, 40); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function markTexture(letter, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  x.strokeStyle = color; x.lineWidth = 14; x.beginPath(); x.arc(128, 128, 104, 0, Math.PI * 2); x.stroke();
  x.lineWidth = 5; x.beginPath(); x.arc(128, 128, 84, 0, Math.PI * 2); x.stroke();
  x.fillStyle = color; x.font = '800 120px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(letter, 128, 124);
  x.font = '800 22px Inter, Arial'; x.fillText('SAMPLE', 128, 200);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function paperTexture(label) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 384, 512); x.fillStyle = '#6B4A34'; x.fillRect(0, 0, 384, 86);
  x.fillStyle = '#FFFFFF'; x.font = '700 34px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, 192, 44);
  x.strokeStyle = '#B9AA98'; x.lineWidth = 6; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(40, 140 + i * 46); x.lineTo(i % 3 === 2 ? 220 : 344, 140 + i * 46); x.stroke(); }
  x.fillStyle = 'rgba(217,58,43,0.30)'; x.font = '800 30px Inter, Arial'; x.fillText('SAMPLE', 192, 480);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildKhata(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];

  // ---- plot outline + soft fill (0.04 ft above the plot top, polygonOffset so it never fights the tile)
  const plotG = add(new THREE.Group());
  const fillM = new THREE.MeshBasicMaterial(decal({ color: '#F6D7B4', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(29.2, 39.2), fillM); fill.rotation.x = -Math.PI / 2; fill.position.copy(P(15, 20, 0.04)); plotG.add(fill);
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const edges = [[0.4, 29.6, 0.4, 0.4], [29.6, 29.6, 0.4, 39.6], [29.6, 0.4, 39.6, 39.6], [0.4, 0.4, 39.6, 0.4]].map(([x0, x1, y0, y1]) => {
    const len = Math.hypot(x1 - x0, y1 - y0); const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.22), edgeM);
    m.userData = { x0, y0, x1, y1, len }; plotG.add(m); return m; });
  const plot = { set(p) { p = clamp(p); plotG.visible = p > 0.01; fillM.opacity = 0.45 * ease(p);
    edges.forEach((m, i) => { const k = ease(prog(p, i * 0.2, i * 0.2 + 0.4)); const { x0, y0, x1, y1, len } = m.userData; m.visible = k > 0.01;
      const L = Math.max(0.01, len * k); m.scale.set(L, 1, 1); m.position.copy(P(x0 + (x1 - x0) * k / 2, y0 + (y1 - y0) * k / 2, 0.08)); m.rotation.y = Math.atan2(-(y1 - y0), x1 - x0); }); } };
  resets.push(() => plot.set(0));

  // ---- pegs + string line
  const pegM = std(ORANGE, { roughness: 0.55, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.15 }), capM = std('#FFF1E4');
  const PEGS = [[1, 1], [10, 1], [20, 1], [29, 1], [29, 10], [29, 20], [29, 30], [29, 39], [20, 39], [10, 39], [1, 39], [1, 30], [1, 20], [1, 10]];
  const pegG = add(new THREE.Group());
  const pegs3 = PEGS.map(([x, y], i) => { const g = new THREE.Group(); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 2.2, 10), pegM); post.position.y = 1.1; post.castShadow = true;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), capM); cap.position.y = 2.25; g.add(post, cap); g.position.copy(P(x, y, 0)); pegG.add(g); return g; });
  const strM = new THREE.MeshBasicMaterial({ color: '#FFF6EA', toneMapped: false });
  const strings = PEGS.map(([x, y], i) => { const [x2, y2] = PEGS[(i + 1) % PEGS.length]; const len = Math.hypot(x2 - x, y2 - y);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), strM); m.userData = { x, y, x2, y2, len }; pegG.add(m); return m; });
  const pegs = { pos: PEGS.map(([x, y]) => [x, y, 2.3]),
    set(p) { p = clamp(p); pegG.visible = p > 0.01; const n = PEGS.length;
      pegs3.forEach((g, i) => { const k = backOut(prog(p, i / n * 0.5, i / n * 0.5 + 0.18)); g.visible = k > 0.01; g.scale.set(1, Math.max(0.001, k), 1); });
      strings.forEach((m, i) => { const k = ease(prog(p, 0.45 + i / n * 0.5, 0.45 + (i + 1) / n * 0.5)); const { x, y, x2, y2, len } = m.userData; m.visible = k > 0.01;
        const L = Math.max(0.01, len * k); const dir = new THREE.Vector3(x2 - x, 0, -(y2 - y)).normalize();
        m.scale.set(1, L, 1); m.position.copy(P(x, y, 1.8)).addScaledVector(dir, L / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); }); } };
  resets.push(() => pegs.set(0));

  // ---- the two sample documents (6 × 8 ft panels on small stands, tilted back toward the road camera)
  const DW = 6, DH = 8, TILT = 0.16, BASE_Z = 1.1;
  const FIELDS = { owner: 300, id: 400, ward: 500, area: 600 };   // canvas y of each field line (of 1024)
  const standM = std('#6B4A34', { roughness: 0.6 }), backM = std('#E9DECF', { roughness: 0.9 }), edgeDocM = std('#D6C8B6');
  function makeDoc(letter, cx, cy) {
    const outer = add(new THREE.Group()); outer.position.copy(P(cx, cy, 0));
    const stand = new THREE.Group(); outer.add(stand);
    [-1.9, 1.9].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, BASE_Z + 0.4, 1.3), standM); leg.position.set(dx, (BASE_Z + 0.4) / 2, 0.25); leg.castShadow = true; stand.add(leg); });
    const foot = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.25, 1.6), standM); foot.position.set(0, 0.125, 0.2); foot.castShadow = foot.receiveShadow = true; stand.add(foot);
    const riser = new THREE.Group(); outer.add(riser);            // rises from the ground
    const tilt = new THREE.Group(); tilt.position.set(0, BASE_Z, 0); tilt.rotation.x = -TILT; riser.add(tilt);
    const board = new THREE.Mesh(new THREE.BoxGeometry(DW + 0.24, DH + 0.24, 0.16), edgeDocM); board.position.set(0, DH / 2, -0.1); board.castShadow = true; tilt.add(board);
    const backing = new THREE.Mesh(new THREE.PlaneGeometry(DW + 0.24, DH + 0.24), backM); backing.position.set(0, DH / 2, -0.19); backing.rotation.y = Math.PI; tilt.add(backing);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(DW, DH), new THREE.MeshStandardMaterial(decal({ map: docTexture(letter), roughness: 0.85 })));
    face.position.set(0, DH / 2, 0.02); tilt.add(face);
    // field highlights: orange glow boxes over each field line, 0.06 proud of the face
    const hl = {}; Object.entries(FIELDS).forEach(([k, cyPx]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(DW * 0.84, DH * 0.085), new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })));
      m.position.set(0, DH * (1 - cyPx / 1024) + 0.02, 0.06); m.visible = false; tilt.add(m);
      const ring = new THREE.Mesh(new THREE.PlaneGeometry(DW * 0.88, DH * 0.1), new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, wireframe: false })));
      ring.position.set(0, DH * (1 - cyPx / 1024) + 0.02, 0.055); ring.visible = false; tilt.add(ring); hl[k] = { m, ring }; });
    // stamp mark on the stamp box (canvas 470..700 x, 700..930 y), 0.08 proud
    const bx = DW * ((585 / 768) - 0.5), by = DH * (1 - 815 / 1024);
    const markM = new THREE.MeshBasicMaterial(decal({ map: markTexture(letter, letter === 'A' ? ORANGE : GREY), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(DW * 0.27, DW * 0.27), markM); mark.position.set(bx, by, 0.08); mark.rotation.z = letter === 'A' ? 0.12 : -0.1; mark.visible = false; tilt.add(mark);
    // local → plan point helper (for anchors)
    const toPlan = (lx, ly, lz = 0.1) => { const v = new THREE.Vector3(lx, ly, lz); tilt.updateMatrixWorld(true); outer.updateMatrixWorld(true);
      const w = v.clone(); tilt.localToWorld(w); root.worldToLocal(w); return [+w.x.toFixed(2), +(-w.z).toFixed(2), +w.y.toFixed(2)]; };
    const doc = { letter, pos: [cx, cy, BASE_Z + DH / 2], tilt, riser, outer, mark, markM, stampLocal: [bx, by],
      set(p) { p = clamp(p); outer.visible = p > 0.01; const k = backOut(p); riser.position.y = -DH * 1.1 * (1 - Math.min(1, k)); riser.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); stand.scale.setScalar(Math.max(0.001, ease(prog(p, 0, 0.4)))); },
      highlight(field, a) { const h = hl[field]; if (!h) return; a = clamp(a); h.m.visible = h.ring.visible = a > 0.01; h.m.material.opacity = 0.32 * a; h.ring.material.opacity = 0.18 * a; },
      fieldAnchor(field) { const cyPx = FIELDS[field] ?? 300; return toPlan(DW / 2 + 0.3, DH * (1 - cyPx / 1024) + 0.02); },
      stampAnchor() { return toPlan(bx, by); },
      topAnchor() { return toPlan(0, DH + 0.4); } };
    resets.push(() => { doc.set(0); Object.keys(hl).forEach((k) => doc.highlight(k, 0)); mark.visible = false; markM.opacity = 0; });
    return doc;
  }
  const docs = { A: makeDoc('A', 9.5, 22), B: makeDoc('B', 20.5, 22) };

  // ---- rubber stamps (handle + base) that slam onto each doc's stamp box and leave a mark
  const handleM = std('#3E2C22', { roughness: 0.5 }), knobM = std('#5A3A28', { roughness: 0.45 });
  function makeStamp(doc, color) {
    const g = new THREE.Group(); doc.tilt.add(g);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.22, 28), std(color, { roughness: 0.6 })); pad.rotation.x = Math.PI / 2; pad.position.z = 0.11; pad.castShadow = true;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 28), handleM); body.rotation.x = Math.PI / 2; body.position.z = 0.47; body.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.9, 14), handleM); neck.rotation.x = Math.PI / 2; neck.position.z = 1.15;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), knobM); knob.position.z = 1.75; knob.castShadow = true;
    g.add(pad, body, neck, knob); g.visible = false; const SC = 1.4;
    const [bx, by] = doc.stampLocal;
    const st = { anchor: () => doc.stampAnchor(),
      set(p) { p = clamp(p); g.visible = p > 0.01 && p < 0.99;
        // 0–0.35 descend from above, 0.35–0.5 press, 0.5–1 lift away; the mark appears at the press and stays
        const down = ease(prog(p, 0, 0.35)), up = ease(prog(p, 0.5, 1)); const lift = (1 - down) * 5 + up * 6;
        const squash = 1 - 0.12 * Math.sin(Math.PI * prog(p, 0.33, 0.5));
        g.position.set(bx + up * 1.5, by + up * 1.2, 0.1 + lift); g.scale.set(SC, SC, SC * squash); g.rotation.z = 0.25 * (1 - down) - 0.2 * up;
        const mk = ease(prog(p, 0.36, 0.46)); doc.mark.visible = mk > 0.01; doc.markM.opacity = 0.95 * mk; } };
    resets.push(() => { g.visible = false; });
    return st;
  }
  const stamp = { A: makeStamp(docs.A, ORANGE), B: makeStamp(docs.B, GREY) };

  // ---- small table + stack of sample papers (front right, y 5..9)
  const TX = 23, TY = 7, TZ = 2.6;
  const tableG = add(new THREE.Group()); tableG.position.copy(P(TX, TY, 0));
  const woodM = std('#9B6A43', { roughness: 0.6 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(5, 0.2, 3.4), woodM); top.position.y = TZ - 0.1; top.castShadow = top.receiveShadow = true; tableG.add(top);
  [[-2.2, -1.4], [2.2, -1.4], [-2.2, 1.4], [2.2, 1.4]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, TZ - 0.2, 0.2), woodM); l.position.set(dx, (TZ - 0.2) / 2, dz); l.castShadow = true; tableG.add(l); });
  const LABELS = ['KHATA CERTIFICATE', 'KHATA EXTRACT', 'TITLE DOCUMENTS', 'TAX RECEIPTS', 'TAX RECEIPTS', 'TITLE DOCUMENTS'];
  const SH = 0.09;   // sheet bundle thickness (each bundle is its own box: faces never coplanar)
  const sheets = LABELS.map((lab, i) => { const g = new THREE.Group();
    const bundle = new THREE.Mesh(new THREE.BoxGeometry(3, SH, 3.9), std('#F3ECE1', { roughness: 0.9 })); bundle.castShadow = bundle.receiveShadow = true; g.add(bundle);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 3.8), new THREE.MeshStandardMaterial(decal({ map: paperTexture(lab), roughness: 0.85 }))); face.rotation.x = -Math.PI / 2; face.position.y = SH / 2 + 0.03; g.add(face);
    g.position.set(((i * 37) % 5 - 2) * 0.05, TZ + SH / 2 + i * (SH + 0.04), ((i * 53) % 5 - 2) * 0.05); g.rotation.y = ((i * 29) % 7 - 3) * 0.025; g.visible = false; tableG.add(g); return g; });
  const stack = { table: [TX, TY, TZ], labels: LABELS,
    set(p, n = LABELS.length) { p = clamp(p); tableG.visible = p > 0.01; top.scale.setScalar(Math.max(0.001, ease(prog(p, 0, 0.2)))); n = Math.max(0, Math.min(LABELS.length, n));
      sheets.forEach((g, i) => { const k = i < n ? ease(prog(p, 0.15 + i / n * 0.8, 0.15 + (i + 1) / n * 0.8)) : 0; g.visible = k > 0.01; g.position.y = TZ + SH / 2 + i * (SH + 0.04) + (1 - k) * 4; g.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * k)); }); },
    top(i) { return [TX, TY, +(TZ + (i + 1) * (SH + 0.04) + 0.1).toFixed(2)]; } };
  resets.push(() => stack.set(0));

  // ---- padlock (front centre, floating a little above the plot so it reads as an icon)
  const LX = 15, LY = 8, LZ = 3.2;
  const lockG = add(new THREE.Group()); lockG.position.copy(P(LX, LY, LZ));
  const goldM = std('#E5A13A', { roughness: 0.35, metalness: 0.55 }), steelM = std('#BFC3C6', { roughness: 0.3, metalness: 0.8 }), holeM = std('#3A2A20');
  const lbody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2, 0.9), goldM); lbody.castShadow = true; lockG.add(lbody);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 16), holeM); hole.rotation.x = Math.PI / 2; hole.position.set(0, 0.15, 0.48); lockG.add(hole);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.1), holeM); slot.position.set(0, -0.16, 0.48); lockG.add(slot);
  const shackle = new THREE.Group(); shackle.position.set(0.7, 1, 0); lockG.add(shackle);   // pivots around the right leg
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.16, 12, 24, Math.PI), steelM); arc.position.set(-0.7, 0.8, 0); arc.castShadow = true; shackle.add(arc);
  [0, -1.4].forEach((dx) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.8, 12), steelM); leg.position.set(dx, 0.4, 0); shackle.add(leg); });
  let lockP = 0;
  const lock = { pos: [LX, LY, LZ + 2.2],
    set(p) { lockP = clamp(p); lockG.visible = lockP > 0.01; const k = backOut(lockP); lockG.scale.setScalar(Math.max(0.001, k)); },
    open(p) { p = clamp(p); const k = ease(p); shackle.position.y = 1 + 0.55 * k; shackle.rotation.y = -1.9 * ease(prog(p, 0.35, 1)); } };
  resets.push(() => { lock.set(0); lock.open(0); });

  // ---- camera keys (framework format; focus = WL(fx, fy, fz))
  const cams = {
    plot: { s: 16, yaw: -0.55, pitch: 0.88, tx: 960, ty: 600, fx: 15, fy: 19, fz: 3 },
    docs: { s: 38, yaw: -0.42, pitch: 1.14, tx: 960, ty: 560, fx: 15, fy: 21.5, fz: 5.4 },
    docA: { s: 95, yaw: -0.22, pitch: 1.22, tx: 960, ty: 540, fx: 9.5, fy: 21.6, fz: 5.2 },
    docB: { s: 95, yaw: -0.22, pitch: 1.22, tx: 960, ty: 540, fx: 20.5, fy: 21.6, fz: 5.2 },
    stack: { s: 120, yaw: -0.5, pitch: 0.95, tx: 960, ty: 560, fx: 23, fy: 7, fz: 2.8 },
    lock: { s: 120, yaw: -0.45, pitch: 1.1, tx: 960, ty: 560, fx: 15, fy: 8, fz: 3.6 } };

  const K = { root, W, pegs, plot, docs, stamp, stack, lock, cams, fields: Object.keys(FIELDS),
    reset() { resets.forEach((f) => f()); } };
  K.reset();
  return K;
}
