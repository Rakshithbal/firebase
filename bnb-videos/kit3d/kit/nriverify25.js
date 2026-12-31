// Y25 NRI-verify kit (How NRIs can verify property remotely). Used together with kit/nri.js (house, globe, flight arc) — read-only import there.
// New props, all 3D: a pool of floating cards (paper SAMPLE documents and dark-glass / red / teal note slabs, real thickness, painted faces),
// a tan document folder, a local-advocate desk (lamp, two file trays, a rubber stamp; no people), a magnifier, a generic phone standing on the
// tile with a live "video inspection" screen, an orange boundary trace with a moving head, a gate, marker pins, a neighbour's wall that can edge
// over the line (red), a bank-channel pipe from the globe to the house with three gate valves that open one by one (teal), a side pipe to a
// "broker / third person" box that flashes red and seals shut, and a teal "verified" glow around the house.
// No real names, numbers, maps, seals or logos: every document says SAMPLE · NOT A REAL DOCUMENT.
// Every set(...) is a pure function of its inputs; call reset() once per frame, then set what you need.
//
// Coordinates: plan feet like khata.js / nri.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — faces sit ≥ 0.03 ft proud of their bodies with polygonOffset; no z-fighting boxes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { navyOn } from './navy.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', RED = '#D93A2B', TEAL = '#1FA39A', PAPER = '#F3EBDD';
const SLAB = navyOn() ? '#132B4D' : '#4A200C';
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

// ---------- face painters (canvas 2D; warm constants are remapped by navy.js on the M01 palette) ----------
// SAMPLE document face (portrait 512×660): coloured header with the title, text bars, a dashed seal box, faint diagonal SAMPLE watermark
export function docFace(x, w, h, { title = 'SAMPLE', sub = '', head = '#5A2A12', stamp = '', stampColor = RED, strike = 0 } = {}) {
  x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28);
  x.fillStyle = head; x.fillRect(14, 14, w - 28, 150);
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = title.split('\n'); x.font = `800 ${L.length > 1 ? 50 : 58}px Inter, Arial`;
  L.forEach((s, i) => x.fillText(s.toUpperCase(), w / 2, 89 + (i - (L.length - 1) / 2) * 56));
  x.fillStyle = '#7A6656'; x.font = '700 22px Inter, Arial'; x.fillText('SAMPLE  \u00B7  NOT A REAL DOCUMENT', w / 2, 196);
  if (sub) { x.fillStyle = '#3A2A20'; x.font = '700 40px Cormorant, Georgia'; x.fillText(sub, w / 2, 248); }
  x.strokeStyle = '#B9AA98'; x.lineWidth = 9; x.lineCap = 'round'; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(60, 300 + i * 44); x.lineTo(i === 5 ? 290 : w - 60, 300 + i * 44); x.stroke(); }
  x.setLineDash([12, 9]); x.strokeStyle = '#B8A894'; x.lineWidth = 5; x.strokeRect(w - 200, h - 150, 150, 110); x.setLineDash([]);
  x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(60, h - 70); x.lineTo(250, h - 70); x.stroke();
  x.save(); x.translate(w / 2, h * 0.6); x.rotate(-0.6); x.fillStyle = 'rgba(217,58,43,0.12)'; x.font = '800 64px Inter, Arial'; x.fillText('SAMPLE', 0, 0); x.restore();
  if (strike > 0) { x.strokeStyle = RED; x.lineWidth = 16; x.beginPath(); x.moveTo(40, h * 0.75); x.lineTo(40 + (w - 80) * strike, h * 0.75 - (h * 0.5) * strike); x.stroke(); }
  if (stamp) { x.save(); x.translate(w / 2, h * 0.62); x.rotate(-0.18); x.strokeStyle = stampColor; x.fillStyle = stampColor; x.lineWidth = 10; x.beginPath(); x.roundRect(-200, -62, 400, 124, 18); x.stroke();
    x.font = '800 52px Inter, Arial'; x.fillText(stamp.toUpperCase(), 0, 4); x.restore(); }
}
// note slab face (512×512): kicker + 1–2 Cormorant lines (+ optional pill), or a big symbol
export function noteFace(x, w, h, { kicker = '', title = '', sub = '', accent = ORANGE, bg = 'rgba(74,32,12,1)', big = '', bigColor = '#fff', stamp = '', strike = 0 } = {}) {
  x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (big) { x.fillStyle = bigColor; x.font = '700 360px Cormorant, Georgia'; x.fillText(big, w / 2, h / 2 + 20); }
  if (kicker) { x.fillStyle = '#FFB37E'; x.font = '800 38px Inter, Arial'; x.letterSpacing = '4px'; x.fillText(kicker.toUpperCase(), w / 2, 100); x.letterSpacing = '0px'; }
  if (title) { x.fillStyle = '#fff'; const L = title.split('\n'); x.font = `700 ${L.length > 2 ? 74 : 88}px Cormorant, Georgia`; L.forEach((s, i) => x.fillText(s, w / 2, (kicker ? 255 : 235) + (i - (L.length - 1) / 2) * (L.length > 2 ? 78 : 96))); }
  if (sub) { x.fillStyle = accent; x.beginPath(); x.roundRect(60, h - 128, w - 120, 76, 38); x.fill(); x.fillStyle = '#fff'; x.font = '800 34px Inter, Arial'; x.fillText(sub, w / 2, h - 89); }
  if (strike > 0) { x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(50, h / 2 + 30); x.lineTo(50 + (w - 100) * strike, h / 2 + 30 - 60 * strike); x.stroke(); }
  if (stamp) { x.save(); x.translate(w / 2, h / 2 + 10); x.rotate(-0.2); x.globalAlpha = 0.95; x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.roundRect(-205, -58, 410, 116, 16); x.fill();
    x.strokeStyle = TEAL; x.lineWidth = 10; x.stroke(); x.fillStyle = TEAL; x.font = '800 50px Inter, Arial'; x.fillText(stamp.toUpperCase(), 0, 4); x.restore(); }
}
// receipt face (portrait 512×660)
export function receiptFace(x, w, h, { n = 1 } = {}) {
  x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#1FA39A'; x.fillRect(0, 0, w, 120);
  x.fillStyle = '#fff'; x.font = '800 56px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('RECEIPT', w / 2, 62);
  x.fillStyle = '#7A6656'; x.font = '700 22px Inter, Arial'; x.fillText('SAMPLE  \u00B7  NOT A REAL DOCUMENT', w / 2, 160);
  x.fillStyle = '#3A2A20'; x.font = '700 44px Cormorant, Georgia'; x.fillText('step ' + n, w / 2, 220);
  x.strokeStyle = '#B9AA98'; x.lineWidth = 9; x.lineCap = 'round'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(60, 290 + i * 48); x.lineTo(i === 4 ? 260 : w - 60, 290 + i * 48); x.stroke(); }
  x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(w - 260, h - 80); x.lineTo(w - 60, h - 80); x.stroke(); x.fillStyle = '#9C8C7C'; x.font = '600 22px Inter, Arial'; x.fillText('signed', w - 160, h - 50);
  for (let i = 0; i < 12; i++) { x.fillStyle = '#E3D7C6'; x.beginPath(); x.arc(22 + i * 43, h, 12, 0, 7); x.fill(); }
}
// live video-inspection screen (540×1080): the plot seen from the gate, boundary posts, a neighbour wall, REC dot + LIVE pill, step labels
export function liveScreen(x, w, h, { k = 0, rec = 1, wall = 0, label = '' } = {}) {
  x.fillStyle = '#1E1A18'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.12)'; x.beginPath(); x.roundRect(w / 2 - 60, 22, 120, 16, 8); x.fill();
  const X = 24, Y = 70, VW = w - 48, VH = 760;
  const g = x.createLinearGradient(0, Y, 0, Y + VH); g.addColorStop(0, '#F6D3AE'); g.addColorStop(0.45, '#F2C49A'); g.addColorStop(0.46, '#D9A274'); g.addColorStop(1, '#C98F60'); x.fillStyle = g; x.beginPath(); x.roundRect(X, Y, VW, VH, 22); x.fill();
  x.save(); x.beginPath(); x.roundRect(X, Y, VW, VH, 22); x.clip();
  // perspective plot: boundary lines converge
  const hz = Y + VH * 0.46, cx = w / 2;
  x.strokeStyle = ORANGE; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(X + 10, Y + VH - 10); x.lineTo(cx - 70, hz + 30); x.lineTo(cx + 70, hz + 30); x.lineTo(X + VW - 10, Y + VH - 10); x.stroke();
  // house block at the back
  x.fillStyle = '#F4E6D4'; x.fillRect(cx - 70, hz - 70, 140, 100); x.fillStyle = '#B5714A'; x.fillRect(cx - 78, hz - 78, 156, 12); x.fillStyle = '#7A4A2C'; x.fillRect(cx - 14, hz - 10, 28, 40);
  // neighbour wall on the right, can lean over the line
  x.fillStyle = wall > 0.01 ? '#D96A55' : '#E6D3BC'; x.beginPath(); const wx = X + VW - 10 - 120 * wall; x.moveTo(X + VW, hz - 10); x.lineTo(wx - 40, hz + 20); x.lineTo(wx - 140, Y + VH); x.lineTo(X + VW, Y + VH); x.closePath(); x.fill();
  // gate posts in the foreground
  x.fillStyle = '#EDE0CF'; x.fillRect(X + 40, Y + VH - 300, 46, 300); x.fillRect(X + VW - 86, Y + VH - 300, 46, 300);
  x.restore();
  // REC + LIVE
  x.globalAlpha = rec; x.fillStyle = RED; x.beginPath(); x.arc(X + 44, Y + 44, 14, 0, 7); x.fill(); x.globalAlpha = 1;
  x.fillStyle = 'rgba(30,26,24,0.75)'; x.beginPath(); x.roundRect(X + 70, Y + 24, 130, 42, 21); x.fill(); x.fillStyle = '#fff'; x.font = '800 26px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LIVE', X + 135, Y + 46);
  x.fillStyle = 'rgba(30,26,24,0.75)'; x.beginPath(); x.roundRect(X + VW - 230, Y + VH - 60, 210, 42, 21); x.fill(); x.fillStyle = '#FFE3CC'; x.font = '800 20px Inter, Arial'; x.fillText('SAMPLE VIEW', X + VW - 125, Y + VH - 39);
  // bottom: label pill + call buttons
  if (label) { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(40, 870, w - 80, 76, 38); x.fill(); x.fillStyle = '#fff'; x.font = '800 32px Inter, Arial'; x.fillText(label, w / 2, 909); }
  x.fillStyle = RED; x.beginPath(); x.arc(w / 2, 1005, 34, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,0.16)'; x.beginPath(); x.arc(w / 2 - 120, 1005, 30, 0, 7); x.fill(); x.beginPath(); x.arc(w / 2 + 120, 1005, 30, 0, 7); x.fill();

}

export function buildVerify(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- card pool: 10 portrait document cards (paper) + 10 square note slabs. set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color}); paint(key, fn)
  const slabM = std(SLAB, { roughness: 0.45, metalness: 0.1 }), paperM = std(PAPER, { roughness: 0.85 });
  function makeCard(cw, chh, paper) {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt);
    const tx = liveTex(cw, chh); const bodyM = (paper ? paperM : slabM).clone(); const TH = paper ? 0.14 : 0.22;
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, TH, 4, paper ? 0.05 : 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); face.position.z = TH / 2 + 0.04; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { body: bodyM, g, paint: (k, fn) => tx.paint(k, fn),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? (paper ? w * chh / cw : 4); if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); face.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.set(0, o.rotY ?? 0.42, 0); tilt.rotation.set(o.tilt ?? -0.1, 0, o.roll ?? 0);
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); const base = o.color || (paper ? PAPER : SLAB); bodyM.color.set(base); bodyM.emissive.set(o.color || '#000000'); bodyM.emissiveIntensity = o.color ? 0.18 : 0; } };
    resets.push(() => { g.visible = false; });
    return c;
  }
  const docs = Array.from({ length: 10 }, () => makeCard(512, 660, true));
  const notes = Array.from({ length: 10 }, () => makeCard(512, 512, false));

  // ---- document folder (front-middle): tan back cover lying flat + front cover that swings open
  const FX = 15, FY = 7.5; const fG = add(new THREE.Group()); fG.position.copy(P(FX, FY, 0)); fG.rotation.y = 0.12;
  const tanM = std('#D9A35F', { roughness: 0.75 }), tanD = std('#B98443', { roughness: 0.75 });
  const back = new THREE.Mesh(new RoundedBoxGeometry(5.6, 0.16, 4.4, 3, 0.06), tanM); back.position.y = 0.08; back.castShadow = back.receiveShadow = true; fG.add(back);
  const tab = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.16, 0.8, 3, 0.06), tanM); tab.position.set(-1.4, 0.08, -2.4); fG.add(tab);
  const stack = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.5, 3.9), std('#F3EBDD', { roughness: 0.9 })); stack.position.y = 0.42; stack.castShadow = true; fG.add(stack);
  const hinge = new THREE.Group(); hinge.position.set(-2.8, 0.72, 0); fG.add(hinge);
  const cover = new THREE.Mesh(new RoundedBoxGeometry(5.6, 0.14, 4.4, 3, 0.06), tanD); cover.position.set(2.8, 0.07, 0); cover.castShadow = true; hinge.add(cover);
  const folder = { pos: [FX, FY, 1.2],
    set(p, open = 0, left = 1) { p = clamp(p); fG.visible = p > 0.01; fG.scale.setScalar(Math.max(0.001, backOut(p)) * 1.0); hinge.rotation.z = 2.3 * ease(open); stack.scale.y = Math.max(0.08, clamp(left)); stack.position.y = 0.17 + 0.25 * Math.max(0.08, clamp(left)); } };
  resets.push(() => folder.set(0));

  // ---- advocate desk (front-left): wood top on four legs, a lamp, two file trays with papers, a rubber stamp. No people.
  const DX = 5.2, DY = 8.2, DZ = 2.7; const dG = add(new THREE.Group()); dG.position.copy(P(DX, DY, 0)); dG.rotation.y = 0.32;
  const woodM = std('#9B6A43', { roughness: 0.6 }), woodD = std('#7A4F30', { roughness: 0.6 }), metalM = std('#2A2421', { roughness: 0.4, metalness: 0.4 });
  { const top = new THREE.Mesh(new RoundedBoxGeometry(7.2, 0.3, 3.8, 3, 0.08), woodM); top.position.y = DZ; top.castShadow = top.receiveShadow = true; dG.add(top);
    [[-3.3, -1.6], [3.3, -1.6], [-3.3, 1.6], [3.3, 1.6]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.28, DZ - 0.15, 0.28), woodD); l.position.set(dx, (DZ - 0.15) / 2, dz); l.castShadow = true; dG.add(l); });
    const modesty = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.4, 0.12), woodD); modesty.position.set(0, DZ - 0.9, -1.5); dG.add(modesty); }
  // lamp (back-right corner of the desk)
  const lampG = new THREE.Group(); lampG.position.set(2.6, DZ + 0.15, -1.1); dG.add(lampG);
  { const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.18, 24), metalM); base.position.y = 0.09; base.castShadow = true; lampG.add(base);
    const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 8), metalM); a1.position.set(0, 1.15, 0); a1.rotation.z = 0.25; lampG.add(a1);
    const a2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.8, 8), metalM); a2.position.set(-0.55, 2.35, 0.1); a2.rotation.z = 1.15; lampG.add(a2); }
  const shadeG = new THREE.Group(); shadeG.position.set(-1.35, 2.55, 0.15); shadeG.rotation.z = 0.5; lampG.add(shadeG);
  const shadeM = std('#EF4B06', { roughness: 0.5 }); const shade = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.8, 24, 1, true), shadeM); shade.material.side = THREE.DoubleSide; shade.castShadow = true; shadeG.add(shade);
  const bulbM = new THREE.MeshBasicMaterial({ color: '#FFE9C4', toneMapped: false }); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), bulbM); bulb.position.y = -0.3; shadeG.add(bulb);
  const beamM = new THREE.MeshBasicMaterial({ color: '#FFE2B0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.4, 32, 1, true), beamM); beam.position.y = -1.45; shadeG.add(beam);
  const poolM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2B0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), poolM); pool.rotation.x = -Math.PI / 2; pool.position.set(0.2, DZ + 0.2, -0.2); dG.add(pool);
  // two file trays (left), papers inside
  const trayM = std('#3B5F86', { roughness: 0.55 });
  [0, 1].forEach((i) => { const tG = new THREE.Group(); tG.position.set(-2.4, DZ + 0.16 + i * 0.75, -0.4); dG.add(tG);
    const bt = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 2.8), trayM); bt.position.y = 0.04; tG.add(bt);
    [[-1.06, 0], [1.06, 0]].forEach(([dx]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 2.8), trayM); s.position.set(dx, 0.29, 0); tG.add(s); });
    const bk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 0.08), trayM); bk.position.set(0, 0.29, -1.36); tG.add(bk);
    const pp = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14 + 0.1 * i, 2.5), std('#F3EBDD', { roughness: 0.9 })); pp.position.y = 0.17 + 0.05 * i; pp.castShadow = true; tG.add(pp);
    if (i === 1) { [0.13, 0.17].forEach((lx, j) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 6), metalM); post.position.set(j ? 1.02 : -1.02, -0.37, 1.25); tG.add(post); }); } });
  // rubber stamp (front-right on the desk) + its ink pad
  const pad = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.14, 0.8, 3, 0.04), std('#2A2421', { roughness: 0.5 })); pad.position.set(1.5, DZ + 0.22, 0.9); pad.castShadow = true; dG.add(pad);
  const padInk = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshStandardMaterial(decal({ color: '#B8322A', roughness: 0.3 }))); padInk.rotation.x = -Math.PI / 2; padInk.position.set(1.5, DZ + 0.3, 0.9); dG.add(padInk);
  const stampG = new THREE.Group(); dG.add(stampG); const stampRest = new THREE.Vector3(0.2, DZ + 0.15, 0.95);
  { const sb = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.3, 0.6, 3, 0.05), std('#7A4F30', { roughness: 0.6 })); sb.position.y = 0.15; sb.castShadow = true; stampG.add(sb);
    const rub = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 0.54), std(RED, { roughness: 0.5 })); rub.position.y = 0.04 - 0.02; stampG.add(rub);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.6, 12), std('#7A4F30', { roughness: 0.6 })); neck.position.y = 0.6; stampG.add(neck);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), std('#EF4B06', { roughness: 0.5 })); knob.position.y = 1.0; knob.castShadow = true; stampG.add(knob); }
  stampG.position.copy(stampRest); stampG.scale.setScalar(1.6);
  const DR = 0.32, dl = (lx, ly, lz) => [+(DX + lx * Math.cos(DR) + lz * Math.sin(DR)).toFixed(2), +(DY + lx * Math.sin(DR) - lz * Math.cos(DR)).toFixed(2), +ly.toFixed(2)];   // desk-local → plan (scale-free)
  const desk = { pos: [DX, DY, DZ], rot: DR, local: dl, top: () => dl(0, DZ + 0.15, 0), slot: (i = 0) => dl(-0.6 + (i % 2) * 0.12, DZ + 0.26 + i * 0.1, 0.3 - (i % 3) * 0.08),
    stampAt: () => dl(0.2, DZ + 1.8, 0.95), lampAt: () => dl(1.2, DZ + 3.2, -0.9),
    set(p, lamp = 0, press = 0) { p = clamp(p); dG.visible = p > 0.01; dG.scale.setScalar(Math.max(0.001, backOut(p))); const l = clamp(lamp);
      bulbM.color.set(l > 0.05 ? '#FFF1D2' : '#8A7A66'); beamM.opacity = 0.16 * l; poolM.opacity = 0.35 * l; beam.visible = pool.visible = l > 0.01;
      const pr = clamp(press), go = ease(clamp(pr / 0.3)) * (1 - ease(clamp((pr - 0.75) / 0.25))), down = Math.sin(Math.PI * clamp((pr - 0.35) / 0.3));
      stampG.position.set(stampRest.x + (-0.6 - stampRest.x) * go, stampRest.y + 0.25 * go + 1.6 * go * (1 - down), stampRest.z + (0.3 - stampRest.z) * go); stampG.rotation.z = 0; } };
  resets.push(() => desk.set(0));

  // ---- magnifier (lens ring + glass + handle); set(p, [x,y,z], rotY)
  const magG = add(new THREE.Group()); const magT = new THREE.Group(); magG.add(magT); magT.rotation.x = -1.05;
  { const ringM = std('#2A2421', { roughness: 0.35, metalness: 0.5 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.16, 12, 48), ringM); ring.castShadow = true; magT.add(ring);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(1.46, 40), new THREE.MeshStandardMaterial({ color: '#CFE8F5', transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide })); magT.add(glass);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 2.4, 12), std('#7A4F30', { roughness: 0.55 })); handle.position.set(0, -2.8, 0); handle.castShadow = true; magT.add(handle); }
  const magnifier = { set(p, pos = [15, 8, 6], rotY = 0.4) { p = clamp(p); magG.visible = p > 0.01; magG.scale.setScalar(Math.max(0.001, backOut(p)) * 1.2); magG.position.copy(P(...pos)); magG.rotation.y = rotY; } };
  resets.push(() => magnifier.set(0));

  // ---- phone (front-right) on a small stand, tilted back, live screen 540×1080
  const PWd = 6.0, PHt = 11.6, PDp = 0.55, PX = 24.2, PY = 9.5, PZ = 1.0;
  const phG = add(new THREE.Group()); phG.position.copy(P(PX, PY, 0)); phG.rotation.y = 0.42;
  { const st = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 0.4, 32), std('#2A2421', { roughness: 0.5 })); st.position.y = 0.2; st.castShadow = st.receiveShadow = true; phG.add(st);
    const nk = new THREE.Mesh(new THREE.BoxGeometry(0.5, PZ, 0.5), std('#2A2421', { roughness: 0.5 })); nk.position.y = PZ / 2 + 0.2; phG.add(nk); }
  const phRise = new THREE.Group(); phG.add(phRise); const phTilt = new THREE.Group(); phTilt.position.y = PZ + 0.2; phTilt.rotation.x = -0.14; phRise.add(phTilt);
  { const body = new THREE.Mesh(new RoundedBoxGeometry(PWd, PHt, PDp, 6, 0.6), std('#1E1A18', { roughness: 0.35, metalness: 0.3 })); body.position.y = PHt / 2; body.castShadow = true; phTilt.add(body); }
  const scr = liveTex(540, 1080);
  { const sm = new THREE.Mesh(new THREE.PlaneGeometry(PWd - 0.6, PHt - 0.9), new THREE.MeshBasicMaterial(decal({ map: scr.tex, toneMapped: false }))); sm.position.set(0, PHt / 2, PDp / 2 + 0.04); phTilt.add(sm); }
  const phone = { at: (u, v, d = 0.2) => toPlan(phTilt, (u - 0.5) * (PWd - 0.6), PHt / 2 + (0.5 - v) * (PHt - 0.9), PDp / 2 + d), paint: (k, fn) => scr.paint(k, fn),
    set(p) { p = clamp(p); phG.visible = p > 0.01; const k = backOut(p); phRise.position.y = -PHt * 0.9 * (1 - Math.min(1, k)); phRise.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * Math.min(1, k))); } };
  resets.push(() => phone.set(0));

  // ---- boundary trace: an orange tube around the plot, 0.5 ft inside the edges, starting at the gate and running anticlockwise; a glowing head
  const BI = 1.0, BZ = 0.3;
  const corners = [[15, BI], [30 - BI, BI], [30 - BI, 40 - BI], [BI, 40 - BI], [BI, BI], [15 - 0.01, BI]];
  const bPath = new THREE.CurvePath(); for (let i = 0; i < corners.length - 1; i++) bPath.add(new THREE.LineCurve3(P(corners[i][0], corners[i][1], BZ), P(corners[i + 1][0], corners[i + 1][1], BZ)));
  const bGeo = new THREE.TubeGeometry(bPath, 480, 0.3, 8, false); const BN = bGeo.index.count;
  const bM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true }); const bMesh = add(new THREE.Mesh(bGeo, bM));
  const headM = new THREE.MeshBasicMaterial({ color: '#FFF1E4', toneMapped: false }); const head = add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 12), headM));
  const headHalo = add(new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 12), new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false })));
  const boundary = { at: (u) => { const v = bPath.getPointAt(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
    set(p, alpha = 1) { p = clamp(p); const vis = p > 0.003 && alpha > 0.01; bMesh.visible = vis; bM.opacity = alpha; bGeo.setDrawRange(0, Math.floor(BN * p / 6) * 6);
      head.visible = headHalo.visible = vis && p < 0.995; if (head.visible) { const v = bPath.getPointAt(p); head.position.copy(v).add(new THREE.Vector3(0, 0.4, 0)); headHalo.position.copy(head.position); } } };
  resets.push(() => boundary.set(0));

  // ---- gate at the road edge (two cream pillars + dark gate leaves)
  const gG = add(new THREE.Group()); const pillM = std('#EDE0CF', { roughness: 0.8 }), gateM = std('#4A3A30', { roughness: 0.5, metalness: 0.3 });
  box(gG, 11.6, 12.6, -0.5, 0.5, 0, 4.2, pillM); box(gG, 17.4, 18.4, -0.5, 0.5, 0, 4.2, pillM); box(gG, 11.5, 12.7, -0.6, 0.6, 4.2, 4.5, pillM); box(gG, 17.3, 18.5, -0.6, 0.6, 4.2, 4.5, pillM);
  for (let i = 0; i < 9; i++) box(gG, 12.75 + i * 0.55, 12.87 + i * 0.55, -0.06, 0.06, 0.3, 3.5, gateM);
  box(gG, 12.6, 17.4, -0.09, 0.09, 3.4, 3.6, gateM); box(gG, 12.6, 17.4, -0.09, 0.09, 0.3, 0.5, gateM); box(gG, 12.6, 17.4, -0.09, 0.09, 1.8, 1.95, gateM);
  const gate = { pos: [15, 0, 4.6], set(p) { p = clamp(p); gG.visible = p > 0.01; gG.scale.set(1, Math.max(0.001, ease(p)), 1); } };
  resets.push(() => gate.set(0));

  // ---- marker pins (cream ball on a cone, orange dot) — road, gate, left neighbour, right neighbour
  const MK = { road: [6, -1.8, 0], gate: [15, 1.2, 4.6], left: [-0.8, 24, 4.6], right: [30.8, 30, 5.2] };
  const pinM = std('#FFF1E4', { roughness: 0.5 }), pinDot = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 });
  const markers = {}; Object.entries(MK).forEach(([k, pos]) => { const g = add(new THREE.Group()); g.position.copy(P(...pos));
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.8, 16), pinM); cone.rotation.x = Math.PI; cone.position.y = 0.9; cone.castShadow = true; g.add(cone);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), pinM); ball.position.y = 2.2; ball.castShadow = true; g.add(ball);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 10), pinDot); dot.position.set(0, 2.2, 0.62); g.add(dot);
    markers[k] = { pos, top: [pos[0], pos[1], pos[2] + 3.4], set(p) { p = clamp(p); g.visible = p > 0.01; const kk = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, kk)) * 5)); g.scale.setScalar(Math.max(0.001, Math.min(1.15, kk))); } };
    resets.push(() => markers[k].set(0)); });

  // ---- neighbour's wall (right side, just outside the boundary); can edge inside the line and turn red
  const nwG = add(new THREE.Group()); const nwM = std('#E6D3BC', { roughness: 0.85 });
  const nwall = new THREE.Mesh(new RoundedBoxGeometry(0.7, 4.4, 14, 2, 0.08), nwM); nwall.castShadow = nwall.receiveShadow = true; nwG.add(nwall);
  const nwCap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.25, 14.3), std('#C9B49A', { roughness: 0.8 })); nwCap.position.y = 2.32; nwG.add(nwCap);
  const nwRed = new THREE.Color(RED), nwBase = new THREE.Color('#E6D3BC');
  const neighbourWall = { mid: () => [30.6 - nwShift, 27, 4.8], set(p, intrude = 0, redA = 0) { p = clamp(p); nwG.visible = p > 0.01; nwShift = 2.1 * ease(intrude);
      nwG.position.copy(P(30.65 - nwShift, 27, 2.2 * Math.max(0.001, ease(p)))); nwG.scale.set(1, Math.max(0.001, ease(p)), 1);
      nwM.color.copy(nwBase).lerp(nwRed, clamp(redA)); nwM.emissive.copy(nwRed); nwM.emissiveIntensity = 0.35 * clamp(redA); } };
  let nwShift = 0; resets.push(() => neighbourWall.set(0));

  // ---- bank-channel pipe: globe → house left wall, three gate valves; flow beads run up to the first closed valve
  const pipePts = [[-5.2, 30.5, 12.5], [-2.2, 25.5, 7.4], [1.5, 21.5, 4.8], [5.2, 21, 3.7], [8.75, 21, 3.4]];
  const pCurve = new THREE.CatmullRomCurve3(pipePts.map((q) => P(...q)), false, 'catmullrom', 0.35);
  const pGeo = new THREE.TubeGeometry(pCurve, 160, 0.36, 12, false); const PN = pGeo.index.count;
  const pM = std(ORANGE, { roughness: 0.45, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.22 }); const pMesh = add(new THREE.Mesh(pGeo, pM)); pMesh.castShadow = true;
  const flangeM = std('#6B4A34', { roughness: 0.5 }); const flEnd = add(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.45, 16), flangeM));
  { const e = pCurve.getPoint(1), tg = pCurve.getTangent(1); flEnd.position.copy(e); flEnd.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); }
  const VU = [0.36, 0.58, 0.8]; const closedC = new THREE.Color('#8A6A58'), openC = new THREE.Color(TEAL);
  const valves = VU.map((u) => { const g = add(new THREE.Group()); const pt = pCurve.getPointAt(u), tg = pCurve.getTangentAt(u); g.position.copy(pt); g.scale.setScalar(1.35);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(tg.x, 0, tg.z).normalize()); g.quaternion.copy(q);
    const m = std('#8A6A58', { roughness: 0.4, metalness: 0.35 }); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.3, 20), m); body.rotation.z = Math.PI / 2; body.castShadow = true; g.add(body);
    const bonnet = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.8), m); bonnet.position.y = 0.8; bonnet.castShadow = true; g.add(bonnet);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 8), metalM); stem.position.y = 1.5; g.add(stem);
    const wheel = new THREE.Group(); wheel.position.y = 1.95 + 0.4; g.add(wheel); const wheelM = std('#8A6A58', { roughness: 0.4, metalness: 0.35 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.11, 8, 28), wheelM); rim.rotation.x = Math.PI / 2; rim.castShadow = true; wheel.add(rim);
    [0, 1, 2].forEach((i) => { const sp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.1), wheelM); sp.rotation.y = i * Math.PI / 3; wheel.add(sp); });
    return { g, m, wheelM, wheel, u, at: () => { const v = pt; return [+v.x.toFixed(2), +(-v.z).toFixed(2), +(v.y + 3.8).toFixed(2)]; } }; });
  const beadM = new THREE.MeshBasicMaterial({ color: '#FFF4E4', toneMapped: false }); const beads = Array.from({ length: 10 }, () => add(new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 8), beadM)));
  const bankPipe = { at: (u) => { const v = pCurve.getPointAt(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; }, valveAt: (i) => valves[i].at(),
    // p: draw-in; open[i] 0..1 per valve; flow: time-like value for beads; dim: 0..1 grey-out (closed pipe)
    set(p, open = [0, 0, 0], flow = 0, dim = 0) { p = clamp(p); const vis = p > 0.005; pMesh.visible = vis; flEnd.visible = vis && p > 0.98; pGeo.setDrawRange(0, Math.floor(PN * p / 6) * 6);
      const c = new THREE.Color(ORANGE).lerp(new THREE.Color('#6E6258'), clamp(dim)); pM.color.copy(c); pM.emissive.copy(c); pM.emissiveIntensity = 0.22 * (1 - clamp(dim));
      valves.forEach((v, i) => { v.g.visible = vis && p > v.u; const o = clamp(open[i] || 0); v.m.color.copy(closedC).lerp(openC, o); v.wheelM.color.copy(closedC).lerp(openC, o); v.m.emissive.copy(openC); v.m.emissiveIntensity = 0.25 * o; v.wheel.rotation.y = -o * Math.PI * 1.5; });
      let reach = 1; for (let i = 0; i < 3; i++) if ((open[i] || 0) < 0.95) { reach = VU[i] - 0.03; break; }
      beads.forEach((b, i) => { const u = ((flow * 0.12 + i / beads.length) % 1); b.visible = vis && p > 0.98 && flow > 0 && u < reach && dim < 0.5; if (b.visible) b.position.copy(pCurve.getPointAt(u)); }); } };
  resets.push(() => bankPipe.set(0));
  // side pipe to "broker / third person": T at u≈0.47, runs to a grey box at the front-left, flashes red and is sealed by a red cap at the T
  const T0 = pCurve.getPointAt(0.47); const sPts = [T0.clone(), P(-1.2, 17, 3.2), P(-1.6, 12.5, 1.9), P(-1.6, 10.6, 1.4)];
  const sCurve = new THREE.CatmullRomCurve3(sPts, false, 'catmullrom', 0.4); const sGeo = new THREE.TubeGeometry(sCurve, 80, 0.3, 10, false); const SN = sGeo.index.count;
  const sM = std('#A9907C', { roughness: 0.5, transparent: true }); const sMesh = add(new THREE.Mesh(sGeo, sM)); sMesh.castShadow = true;
  const bxG = add(new THREE.Group()); bxG.position.copy(P(-1.6, 9.2, 0)); { const bx = new THREE.Mesh(new RoundedBoxGeometry(2.6, 2.4, 2.2, 3, 0.15), std('#8C8C8C', { roughness: 0.7 })); bx.position.y = 1.2; bx.castShadow = bx.receiveShadow = true; bxG.add(bx);
    const q = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.12, 8, 24, Math.PI * 1.3), std('#5A5A5A')); q.position.set(0, 1.4, 1.14); q.rotation.z = -0.6; bxG.add(q); }
  const capM = std(RED, { roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.4 }); const cap = add(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.5, 20), capM));
  { const s1 = sCurve.getPointAt(0.06), tg = sCurve.getTangentAt(0.06); cap.position.copy(s1); cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); }
  const sideRed = new THREE.Color(RED), sideBase = new THREE.Color('#A9907C');
  const sidePipe = { box: [-1.6, 9.2, 3.0], at: (u) => { const v = sCurve.getPointAt(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
    set(p, redA = 0, seal = 0, alpha = 1) { p = clamp(p); const vis = p > 0.005 && alpha > 0.01; sMesh.visible = vis; bxG.visible = vis && p > 0.6; sGeo.setDrawRange(0, Math.floor(SN * p / 6) * 6);
      sM.opacity = alpha; sM.depthWrite = alpha > 0.98; sM.color.copy(sideBase).lerp(sideRed, clamp(redA)); sM.emissive.copy(sideRed); sM.emissiveIntensity = 0.5 * clamp(redA);
      cap.visible = vis && seal > 0.01; cap.scale.setScalar(Math.max(0.001, backOut(seal))); } };
  resets.push(() => sidePipe.set(0));

  // ---- teal "verified" glow around the house footprint (four bars, 0.08 above the plot, additive)
  const vM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const vG = add(new THREE.Group()); const H = [8.0, 16.0, 22.0, 29.0];
  [[H[0], H[2], H[1], H[1] + 0.8], [H[0], H[2], H[3] - 0.8, H[3]], [H[0], H[0] + 0.8, H[1], H[3]], [H[2] - 0.8, H[2], H[1], H[3]]].forEach(([a, b, c, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b - a, 0.06, d - c), vM); m.position.copy(P((a + b) / 2, (c + d) / 2, 0.16)); m.renderOrder = 3; vG.add(m); });
  const verified = { set(a, pulse = 0) { a = clamp(a); vG.visible = a > 0.01; vM.opacity = a * (0.7 + 0.3 * Math.sin(pulse * Math.PI * 2)); } };
  resets.push(() => verified.set(0));

  // ---- camera keys (framework format; focus = WL(fx, fy, fz))
  const cams = {
    wide: { s: 12.5, yaw: -0.5, pitch: 0.86, tx: 1010, ty: 600, fx: 6, fy: 22, fz: 4 },
    plot: { s: 17, yaw: -0.6, pitch: 0.9, tx: 1100, ty: 610, fx: 15, fy: 19, fz: 3 },
    docs: { s: 37, yaw: -0.45, pitch: 0.9, tx: 1180, ty: 560, fx: 14, fy: 9, fz: 7 },
    desk: { s: 64, yaw: -0.5, pitch: 0.95, tx: 1250, ty: 600, fx: 5.2, fy: 8.2, fz: 4 },
    deskWide: { s: 37, yaw: -0.5, pitch: 0.92, tx: 1200, ty: 600, fx: 9, fy: 9, fz: 5 },
    phone: { s: 47, yaw: -0.4, pitch: 0.85, tx: 1280, ty: 600, fx: 24, fy: 9.5, fz: 6.5 },
    boundary: { s: 25, yaw: -0.62, pitch: 1.1, tx: 1200, ty: 560, fx: 16, fy: 20, fz: 0 },
    pipe: { s: 34, yaw: -1.0, pitch: 0.86, tx: 1220, ty: 600, fx: 1.5, fy: 23, fz: 6 } };

  const V = { root, W, docs, notes, folder, desk, magnifier, phone, boundary, gate, markers, neighbourWall, bankPipe, sidePipe, verified, cams, reset() { resets.forEach((f) => f()); } };
  V.reset();
  return V;
}
