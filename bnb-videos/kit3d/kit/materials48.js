// Y48 materials kit (Material buying mistakes to avoid — buyer side, all materials). Everything stands on the 30×40 lifted tile:
// a house plinth with a brick wall that rises course by course (and can stop short with a red "ran out" gap), a steel bundle with a hanging BLANK grade
// tag, a stack of plain cement bags (label "CEMENT", "TYPE ——", "GRADE ——", no brand) with a hanging blank tag, a sand heap and an aggregate heap,
// a brick stack, a tile-box stack with a batch strip; storage props (puddle, lumps, mud, rust tint, soil spread, wooden pallet, concrete blocks, two
// teal tarpaulins, a clean base slab, a small lockable store, orange zone markings on the ground); a SAMPLE drawing that unrolls ("[as per drawing]"),
// a shop counter card, a phone card (call / photo), sample tray (sand · brick · block), idle mason tools, a plain truck (no logo) with bag or box cargo,
// teal margin layers + blank margin tag, a SAMPLE quote card, spare tiles on a shelf, an overstock pile, a tally board, a tape measure, an order card,
// a SAMPLE delivery slip + pen, a plain cash bundle (no currency, no figures), a "faulty?" card, a SAMPLE bill that prints line by line (all values
// blank), a box folder that fills, a small table and a checklist board.
// NO brands, logos, prices, grades, quantities, weights, sizes, percentages or durations anywhere. Every set(...) is a pure function; call reset() per frame.
//
// Coordinates: plan feet like steel23.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot; the root sits at W(0,0,0) dropped by Z0 = −1.22 onto the tile top; inside the root a plan point is (x, z, −y).
// full.js projects chips with WL(x, y, z + S.Z0) and aims the camera at WL(fx, fy, fz + S.Z0).
// Flicker rule: no coplanar surfaces — decal faces ≥ 0.05 ft proud with polygonOffset; stacked boxes keep small gaps.
// Canvas colours avoid the exact warm strings navy.js remaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYINK = '#0E2440', PAPER = '#FBF6EE', GREYL = '#9A938A', INKG = '#4C4A47';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
function tickMark(x, cx, cy, s, col) { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 16 * s); x.stroke(); }
function crossMark(x, cx, cy, s, col) { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; const r = 14 * s; x.beginPath(); x.moveTo(cx - r, cy - r); x.lineTo(cx + r, cy + r); x.moveTo(cx + r, cy - r); x.lineTo(cx - r, cy + r); x.stroke(); }
function dashLine(x, x0, y, x1, col = '#C9BFB3') { x.strokeStyle = col; x.lineWidth = 4; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); x.setLineDash([]); }

// rib texture for bars (from steel23)
function ribCanvas(base = '#8E959E', rib = '#C2C8CF', dark = '#5C626A') {
  return canvasTex(128, 64, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineCap = 'round'; for (const [u0, u1] of [[4, 60], [68, 124]]) { x.strokeStyle = dark; x.lineWidth = 9; x.beginPath(); x.moveTo(u0, h * 0.75); x.lineTo(u1, h * 0.3); x.stroke(); x.strokeStyle = rib; x.lineWidth = 5; x.beginPath(); x.moveTo(u0, h * 0.7); x.lineTo(u1, h * 0.25); x.stroke(); }
    x.fillStyle = rib; x.fillRect(62, 0, 4, h); x.fillRect(0, 0, 3, h); });
}

export function buildMaterials(W, opts = {}) {
  const Z0 = opts.z0 ?? -1.22;   // the plot (tile) top sits 1.22 ft below W(…, 0): the root is dropped onto it, so z = 0 is the tile surface
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); root.position.y += Z0; const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const concM = std('#C9C1B4', { roughness: 0.9 }), standM = std('#5F6F86', { roughness: 0.6 }), woodM = std('#B08860', { roughness: 0.85 }), woodD = std('#8E6A48', { roughness: 0.85 });
  const creamM = std('#EFE6D6', { roughness: 0.8 });
  const v3 = (a) => P(a[0], a[1], a[2] || 0);
  const toPlan = (obj, lx = 0, ly = 0, lz = 0) => { obj.updateWorldMatrix(true, false); const wp = new THREE.Vector3(lx, ly, lz).applyMatrix4(obj.matrixWorld); const rp = root.worldToLocal(wp); return [rp.x, -rp.z, rp.y]; };

  // ---------------------------------------------------------------- ground decals (≥ 0.05 proud, polygonOffset, no depth write)
  function groundDecal(w, d, draw, z = 0.06, order = 2) { const cv = canvasTex(512, Math.round(512 * d / w), draw); const m = new THREE.MeshStandardMaterial(decal({ map: cv.t, transparent: true, roughness: 0.5, depthWrite: false }));
    const me = add(new THREE.Mesh(new THREE.PlaneGeometry(w, d), m)); me.rotation.x = -Math.PI / 2; me.renderOrder = order; me.userData.z = z;
    const o = { me, m, cv, set(a, x, y, s = 1) { a = clamp(a); me.visible = a > 0.01; if (!me.visible) return; m.opacity = a; me.position.copy(P(x, y, z)); me.scale.setScalar(Math.max(0.001, s)); } }; R(() => o.set(0)); return o; }

  // ---------------------------------------------------------------- house plinth + brick wall (rises course by course; can stop short with a red gap)
  const PL = { x0: 6, x1: 24, y0: 27, y1: 38, h: 1.0 };
  const plinthG = add(new THREE.Group()); { const pm = rbox(plinthG, PL.x1 - PL.x0, PL.h, PL.y1 - PL.y0, 0.12, creamM); pm.position.copy(P((PL.x0 + PL.x1) / 2, (PL.y0 + PL.y1) / 2, PL.h / 2));
    // starter columns at the corners + mid (cream, low)
    [[PL.x0 + 0.6, PL.y0 + 0.6], [PL.x1 - 0.6, PL.y0 + 0.6], [PL.x0 + 0.6, PL.y1 - 0.6], [PL.x1 - 0.6, PL.y1 - 0.6], [15, PL.y1 - 0.6]].forEach(([x, y]) => { const c = rbox(plinthG, 1.0, 5.2, 1.0, 0.06, std('#E4D9C6')); c.position.copy(P(x, y, PL.h + 2.6)); }); }
  const BRK = { l: 0.74, h: 0.25, d: 0.42, gap: 0.04 };
  const brickGeo = new RoundedBoxGeometry(BRK.l, BRK.h, BRK.d, 1, 0.03); const brickM = std('#B5553A', { roughness: 0.85 });
  const WALL = { x0: 7.4, x1: 22.6, y: PL.y0 + 0.6, courses: 18 }; const perC = Math.floor((WALL.x1 - WALL.x0) / (BRK.l + BRK.gap));
  const wallInst = new THREE.InstancedMesh(brickGeo, brickM, perC * WALL.courses + WALL.courses); wallInst.castShadow = wallInst.receiveShadow = true; add(wallInst);
  const WALLN = wallInst.count; const wallPos = [];
  for (let c = 0; c < WALL.courses; c++) { const off = c % 2 ? (BRK.l + BRK.gap) / 2 : 0; const n = perC + (c % 2 ? 0 : 0); for (let i = 0; i < n; i++) { const x = WALL.x0 + off + (BRK.l + BRK.gap) * (i + 0.5); if (x > WALL.x1 - BRK.l / 2) continue; wallPos.push([x, WALL.y, PL.h + BRK.h / 2 + c * (BRK.h + 0.03)]); } }
  const wallGapM = new THREE.MeshStandardMaterial({ color: RED, emissive: new THREE.Color(RED), emissiveIntensity: 0.5, transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.5 });
  const wallGap = add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, BRK.d + 0.2), wallGapM)); wallGap.renderOrder = 3;
  const wallGapEdge = add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, BRK.d + 0.22)), new THREE.LineBasicMaterial({ color: RED })));
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), s1 = new THREE.Vector3(1, 1, 1), sv = new THREE.Vector3(), tv = new THREE.Vector3();
  const WALLTOP = PL.h + WALL.courses * (BRK.h + 0.03);
  const plinth = { set(a) { plinthG.visible = a > 0.01; } };
  const wall = { gapPt: [15, WALL.y, PL.h + WALL.courses * (BRK.h + 0.03) * 0.85], top: [15, WALL.y, WALLTOP + 0.5], n: wallPos.length,
    // built: 0..1 fraction of bricks laid (course by course, left→right); gap: red box over the part not built (0..1 alpha)
    set(built = 0, gap = 0) { const nb = Math.round(clamp(built) * wallPos.length); wallInst.visible = nb > 0; wallInst.count = Math.max(0, nb);
      for (let i = 0; i < nb; i++) { tv.copy(v3(wallPos[i])); m4.compose(tv, q0, s1); wallInst.setMatrixAt(i, m4); } wallInst.instanceMatrix.needsUpdate = true;
      const g = clamp(gap); wallGap.visible = wallGapEdge.visible = g > 0.01; if (g > 0.01) { const zb = nb ? wallPos[nb - 1][2] + BRK.h / 2 : PL.h; const zt = WALLTOP; const h = Math.max(0.05, zt - zb);
        wallGap.scale.set(WALL.x1 - WALL.x0, h, 1); wallGap.position.copy(P((WALL.x0 + WALL.x1) / 2, WALL.y, zb + h / 2 + 0.02)); wallGapM.opacity = 0.32 * g; wallGapEdge.scale.copy(wallGap.scale); wallGapEdge.position.copy(wallGap.position); wallGapEdge.material.opacity = g; wallGapEdge.material.transparent = true; } } };
  R(() => { plinth.set(1); wall.set(0, 0); });

  // ---------------------------------------------------------------- hanging tag (board on a post) — blank values; state: 0 neutral, 'bad' red glow, 'ok' teal
  function makeTag(label = 'GRADE') { const g = add(new THREE.Group()); const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8), standM); post.position.y = 0.7; post.castShadow = true; g.add(post);
    const backM = std('#C9BBA8', { roughness: 0.7, emissive: new THREE.Color('#000000') }); const back = rbox(g, 2.7, 1.6, 0.1, 0.04, backM); back.position.y = 1.4 + 0.8;
    const cv = canvasTex(540, 320); const face = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.5), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, 2.2, 0.1); g.add(face);
    let key = null; const draw = (st, txt) => { const x = cv.x, w = 540, h = 320; x.clearRect(0, 0, w, h); x.fillStyle = '#F4EBDD'; x.fillRect(0, 0, w, h); x.fillStyle = '#C9BBA8'; x.beginPath(); x.arc(46, 52, 14, 0, 7); x.fill();
      inter(x, 54); x.fillStyle = INKG; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(label, 80, 70);
      if (txt) { corm(x, 64); x.fillStyle = st === 'ok' ? '#127A72' : INKG; x.fillText(txt, 50, 200); } else dashLine(x, 50, 210, w - 60, INKG);
      if (st === 'bad') { x.strokeStyle = RED; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22); crossMark(x, w - 70, 70, 1.4, RED); }
      if (st === 'ok') { x.strokeStyle = TEAL; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22); tickMark(x, w - 70, 70, 1.5, TEAL); } cv.t.needsUpdate = true; };
    const T = { g, top: () => toPlan(g, 0, 3.4, 0),
      set(a, x, y, z = 0, st = 0, txt = '', rot = 0) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; const k = st + '|' + txt; if (k !== key) { key = k; draw(st, txt); }
        g.position.copy(P(x, y, z)); g.rotation.y = rot; g.scale.setScalar(Math.max(0.001, backOut(a))); backM.emissive.set(st === 'bad' ? RED : st === 'ok' ? TEAL : '#000000'); backM.emissiveIntensity = st ? 0.6 : 0; } };
    R(() => T.set(0)); return T; }

  // ---------------------------------------------------------------- steel bundle (along plan x), roll-in, red tone, rust tint
  const BR = 0.15, BL = 8.5; const rib = ribCanvas(); rib.t.wrapS = rib.t.wrapT = THREE.RepeatWrapping; rib.t.repeat.set(1, BL / 0.32);
  const barGeo = new THREE.CylinderGeometry(BR, BR, BL, 10, 1); barGeo.rotateZ(Math.PI / 2);   // axis along plan x
  const HEX = []; { const rows = [4, 5, 6, 5, 4]; rows.forEach((n, r) => { for (let i = 0; i < n; i++) HEX.push([(i - (n - 1) / 2) * BR * 2.05, r * BR * 1.78]); }); }
  const BTOP = HEX.reduce((m, p) => Math.max(m, p[1]), 0) + BR * 2;
  const bundleG = add(new THREE.Group()); const barM = std('#FFFFFF', { map: rib.t, roughness: 0.5, metalness: 0.25 });
  const bInst = new THREE.InstancedMesh(barGeo, barM, HEX.length); bInst.castShadow = bInst.receiveShadow = true; bundleG.add(bInst);
  bInst.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(HEX.length * 3).fill(1), 3);
  { const wireM = std('#3E4652', { roughness: 0.5, metalness: 0.3 }); [-BL * 0.3, BL * 0.3].forEach((dx) => { const w = new THREE.Mesh(new THREE.TorusGeometry(BR * 5.6, 0.05, 6, 24), wireM); w.rotation.y = Math.PI / 2; w.position.set(dx, BTOP * 0.5, 0); w.scale.set(1, 0.92, 1.05); bundleG.add(w); }); }
  const cc = new THREE.Color(), cRed = new THREE.Color('#E0705F'), cRust = new THREE.Color('#B9764A');
  const steel = { x: 6, y: 7, z: 0, BTOP, len: BL, top: () => [steel.x, steel.y, steel.z + BTOP + 0.5], end: () => [steel.x + BL / 2, steel.y, steel.z + BTOP * 0.6],
    set(o = {}) { const a = clamp(o.a ?? 0); bundleG.visible = a > 0.01; if (!bundleG.visible) return; const roll = clamp(o.roll ?? 1); steel.x = o.x ?? 6; steel.y = o.y ?? 7; steel.z = o.z ?? 0;
      bundleG.position.copy(P(steel.x, steel.y + (1 - ease(roll)) * 18, steel.z)); bundleG.scale.setScalar(Math.max(0.001, a < 1 ? ease(a) : 1));
      HEX.forEach(([hx, hy], i) => { const rr = (1 - ease(roll)) * 18 / BR; q0.setFromAxisAngle(new THREE.Vector3(1, 0, 0), rr); sv.set(0, hy + BR - (o.sink ?? 0), -hx); m4.compose(sv, q0, s1); bInst.setMatrixAt(i, m4);
        cc.set('#FFFFFF').lerp(cRed, clamp(o.tone ?? 0)).lerp(cRust, clamp(o.rust ?? 0) * 0.85); bInst.setColorAt(i, cc); });
      bInst.instanceMatrix.needsUpdate = true; bInst.instanceColor.needsUpdate = true; } };
  R(() => steel.set({ a: 0 }));
  const steelTag = makeTag('GRADE');

  // ---------------------------------------------------------------- cement bags (plain, lying), stack of up to 18; red tone, lumps, one torn bag
  const bagLabel = canvasTex(384, 256, (x, w, h) => { x.fillStyle = '#B9B2A8'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.93)'; x.beginPath(); x.roundRect(18, 18, w - 36, h - 36, 20); x.fill();
    x.fillStyle = '#3F4650'; x.beginPath(); x.roundRect(18, 18, w - 36, 70, [20, 20, 0, 0]); x.fill(); x.fillStyle = '#FFFFFF'; inter(x, 40); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CEMENT', w / 2, 54);
    inter(x, 30, 700); x.fillStyle = '#5B534C'; x.fillText('TYPE  ——', w / 2, 132); x.fillText('GRADE  ——', w / 2, 184); });
  const BAG = { w: 2.2, h: 0.48, d: 1.25 };
  const bagGeo = new RoundedBoxGeometry(BAG.w, BAG.h, BAG.d, 3, 0.2); const labGeo = new THREE.PlaneGeometry(1.5, 1.0);
  const labM = new THREE.MeshStandardMaterial(decal({ map: bagLabel.t, roughness: 0.8 }));
  function bagStack(nx = 3, ny = 2, nz = 3) { const g = add(new THREE.Group()); const sackM = std('#ADA79F', { roughness: 0.95, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const bags = [];
    const tornM = std('#B98F86', { roughness: 0.95 });
    for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const b = new THREE.Group(); const body = new THREE.Mesh(bagGeo, sackM); body.castShadow = body.receiveShadow = true; body.position.y = BAG.h / 2; b.add(body);
      const lab = new THREE.Mesh(labGeo, labM); lab.rotation.x = -Math.PI / 2; lab.position.y = BAG.h + 0.035; b.add(lab); b.position.set((i - (nx - 1) / 2) * (BAG.w + 0.08), k * (BAG.h + 0.02), -(j - (ny - 1) / 2) * (BAG.d + 0.08)); g.add(b); bags.push({ b, body, k }); }
    // lumps (red-brown knobs on the top bags) and a torn flap
    const lumpM = std('#8C6A55', { roughness: 0.95, emissive: new THREE.Color(RED), emissiveIntensity: 0.25 }); const lumps = new THREE.Group(); g.add(lumps);
    for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.16 + (i % 3) * 0.05, 10, 8), lumpM); l.scale.y = 0.55; l.position.set(((i * 0.77) % 2.6) - 1.3 + (i % 2) * 0.9, (nz - 1) * (BAG.h + 0.02) + BAG.h + 0.02, ((i * 0.53) % 1.6) - 0.8); lumps.add(l); }
    const tearM = new THREE.MeshStandardMaterial(decal({ color: '#5A3A30', roughness: 0.9, emissive: new THREE.Color(RED), emissiveIntensity: 0.6 })); const tear = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.22), tearM); tear.rotation.z = 0.3; g.add(tear);
    const W3 = nx * (BAG.w + 0.08), D3 = ny * (BAG.d + 0.08);
    const s = { x: 15, y: 6.5, z: 0, n: bags.length, W3, D3, H: nz * (BAG.h + 0.02), top: () => [s.x, s.y, s.z + nz * (BAG.h + 0.02) + 0.4], frontPt: () => [s.x, s.y - D3 / 2, s.z + 0.6],
      // a: appear, count: bags shown (bottom-up), tone: red, lumps, torn: 0..1 (front-top bag), front: older-bags-first (front row nudges forward), drop: 0..1 fall-in
      set(o = {}) { const a = clamp(o.a ?? 0); g.visible = a > 0.01; if (!g.visible) return; s.x = o.x ?? 15; s.y = o.y ?? 6.5; s.z = o.z ?? 0; const drop = clamp(o.drop ?? 1);
        g.position.copy(P(s.x, s.y, s.z + (1 - ease(drop)) * 6)); g.rotation.y = o.rot ?? 0; g.scale.setScalar(Math.max(0.001, a < 1 ? ease(a) : 1)); const cnt = o.count ?? bags.length;
        bags.forEach((bb, i) => { bb.b.visible = i < cnt; bb.body.material = sackM; }); sackM.color.set('#ADA79F').lerp(new THREE.Color('#D88A7C'), clamp(o.tone ?? 0)); sackM.emissiveIntensity = 0.2 * clamp(o.tone ?? 0);
        const fr = clamp(o.front ?? 0); bags.forEach((bb, i) => { const j = Math.floor(i / nx) % ny; bb.b.position.z = -(j - (ny - 1) / 2) * (BAG.d + 0.08) + (j === 0 ? fr * 0.5 : 0); });
        lumps.visible = (o.lumps ?? 0) > 0.01; lumps.scale.setScalar(Math.max(0.001, clamp(o.lumps ?? 0))); lumps.position.y = (Math.ceil(Math.min(cnt, bags.length) / (nx * ny)) - nz) * (BAG.h + 0.02);
        const tn = clamp(o.torn ?? 0); tear.visible = tn > 0.01; const top = bags[Math.min(cnt, bags.length) - 1]; if (tn > 0.01 && top) { top.body.material = tornM; tear.position.set(top.b.position.x, top.b.position.y + BAG.h * 0.55, top.b.position.z + BAG.d / 2 + 0.06); tear.scale.setScalar(Math.max(0.001, backOut(tn))); }
        s.tornPt = top ? [s.x + top.b.position.x, s.y - top.b.position.z, s.z + top.b.position.y + BAG.h] : s.top(); } };
    R(() => s.set({ a: 0 })); return s; }
  const cement = bagStack(3, 2, 3);
  const cementTag = makeTag('TYPE / GRADE');
  const truckBags = bagStack(3, 2, 2);   // cargo on the truck bed

  // ---------------------------------------------------------------- pallet, puddle, tarps, blocks, mud, clean base, soil spread
  const palletG = add(new THREE.Group()); { for (let i = 0; i < 7; i++) { const s = rbox(palletG, 7.6, 0.12, 0.34, 0.03, woodM); s.position.set(0, 0.46, -1.35 + i * 0.45); }
    [-3.4, 0, 3.4].forEach((dx) => { const r = rbox(palletG, 0.5, 0.38, 3.0, 0.04, woodD); r.position.set(dx, 0.2, 0); }); }
  const pallet = { TOP: 0.53, set(a, x = 15, y = 6.5) { a = clamp(a); palletG.visible = a > 0.01; if (!palletG.visible) return; palletG.position.copy(P(x, y, 0)); palletG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => pallet.set(0));
  // blobs: an irregular soft-edged patch (drawn in a square canvas space scaled to the decal's aspect)
  const blob = (x, w, h, c0, c1, inner = 0) => { x.save(); x.scale(1, h / w); const g = x.createRadialGradient(w / 2, w / 2, inner * w / 2, w / 2, w / 2, w / 2); g.addColorStop(0, inner ? 'rgba(0,0,0,0)' : c0); g.addColorStop(inner ? Math.min(0.95, inner + 0.12) : 0.0, c0); g.addColorStop(0.82, c1); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = w / 2 * (0.93 + 0.07 * Math.sin(a * 5 + 1) * Math.cos(a * 3)); x.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } x.fill(); x.restore(); };
  const puddle = groundDecal(12.5, 7.0, (x, w, h) => { blob(x, w, h, 'rgba(62,92,126,0.95)', 'rgba(80,110,140,0.8)');
    x.fillStyle = 'rgba(205,228,246,0.45)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(60 + (i * 61) % 390, 30 + (i * 37) % (h - 60), 34, 8, 0.2, 0, 7); x.fill(); } }, 0.06);
  puddle.m.roughness = 0.08; puddle.m.metalness = 0.15;
  const mud = groundDecal(13.5, 6.4, (x, w, h) => { blob(x, w, h, 'rgba(70,52,40,0.97)', 'rgba(84,64,50,0.9)');
    x.fillStyle = 'rgba(150,180,210,0.4)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(50 + (i * 83) % 410, 30 + (i * 57) % (h - 60), 36, 11, i, 0, 7); x.fill(); } }, 0.07);
  const spread = groundDecal(12.5, 11, (x, w, h) => { blob(x, w, h, 'rgba(112,82,56,0.92)', 'rgba(120,90,62,0.85)', 0.42);
    for (let i = 0; i < 220; i++) { const a = i * 2.4, r = 0.5 + ((i * 37) % 100) / 230; x.fillStyle = i % 2 ? 'rgba(218,186,128,0.85)' : 'rgba(76,58,42,0.85)'; x.beginPath(); x.arc(w / 2 + Math.cos(a) * r * w / 2, h / 2 + Math.sin(a) * r * h / 2, 5 + (i % 4) * 2, 0, 7); x.fill(); } }, 0.065);
  const zones = groundDecal(30, 26, (x, w, h) => { const sx = w / 30, sy = h / 26; const Z = [['STEEL', 1.5, 3.5, 9.5, 7], ['CEMENT', 11, 3, 8, 7], ['SAND', 19.5, 2.5, 9.5, 8], ['BRICKS', 1.5, 13, 8, 7], ['TILES', 21, 13, 7.5, 7], ['STORE', 1.5, 21.2, 6, 4.2]];
    Z.forEach(([s, zx, zy, zw, zh]) => { const X = zx * sx, Y = h - (zy + zh) * sy, Wd = zw * sx, Hd = zh * sy; x.fillStyle = 'rgba(239,75,6,0.13)'; x.fillRect(X, Y, Wd, Hd); x.strokeStyle = ORANGE; x.lineWidth = 5; x.setLineDash([18, 12]); x.strokeRect(X, Y, Wd, Hd); x.setLineDash([]);
      inter(x, 22); x.fillStyle = ORANGE; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText(s, X + 10, Y + 10); }); }, 0.055, 1);
  zones.cv.t.anisotropy = 8;
  const blockGeo = new RoundedBoxGeometry(1.2, 0.8, 1.6, 2, 0.08); const blocks = [-3, 0, 3].map(() => { const m = add(new THREE.Mesh(blockGeo, concM)); m.castShadow = m.receiveShadow = true; return m; });
  const blocksObj = { TOP: 0.8, set(a, x = 6, y = 7) { blocks.forEach((b, i) => { const v = clamp(a * 3 - i); b.visible = v > 0.01; b.position.copy(P(x + (i - 1) * 3, y, 0.4)); b.scale.setScalar(Math.max(0.001, backOut(v))); }); } };
  R(() => blocksObj.set(0));
  function makeTarp(len, wid, hgt) { const geo = new THREE.PlaneGeometry(len, wid + 3, 2, 30); const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) { const u = pos.getY(i) / ((wid + 3) / 2); const uu = Math.max(-1, Math.min(1, u));
      const z = hgt * Math.pow(Math.cos(uu * Math.PI / 2 * 0.97), 0.5) + 0.1; pos.setXYZ(i, pos.getX(i), z, -Math.sign(u) * Math.min(Math.abs(u), 1) * (wid / 2 + 0.5)); } geo.computeVertexNormals();
    const m = std(TEAL, { roughness: 0.6, side: THREE.DoubleSide, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.08 }); const me = add(new THREE.Mesh(geo, m)); me.castShadow = true;
    const o = { set(p, x, y, z = 0) { p = clamp(p); me.visible = p > 0.01; if (!me.visible) return; const k = ease(p); me.scale.set(Math.max(0.001, k), 1, 1); me.position.copy(P(x - len / 2 * (1 - k), y, z)); } }; R(() => o.set(0)); return o; }
  const tarpCement = makeTarp(7.8, 2.8, 2.2), tarpSteel = makeTarp(9.2, 1.6, 1.6);
  const baseSlabM = std('#BDB6AA', { roughness: 0.9 }); const baseG = add(new THREE.Group()); { const s = rbox(baseG, 10.2, 0.24, 6.4, 0.05, baseSlabM); s.position.y = 0.12;
    const edge = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.05, 6.5), std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.4 })); edge.position.y = 0.05; baseG.add(edge); }
  const base = { TOP: 0.24, set(a, x = 24.5, y = 6.5) { a = clamp(a); baseG.visible = a > 0.01; if (!baseG.visible) return; baseG.position.copy(P(x, y, 0)); baseG.scale.set(1, Math.max(0.001, ease(a)), 1); } };
  R(() => base.set(0));

  // ---------------------------------------------------------------- sand + aggregate heaps (lathe), sink = some washed away
  const sandTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#DDBB82'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { x.fillStyle = i % 3 ? 'rgba(160,120,70,0.25)' : 'rgba(255,240,210,0.3)'; x.fillRect((i * 97) % w, (i * 53) % h, 2, 2); } });
  const aggTex = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#8F9298'; x.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { x.fillStyle = ['#6C7076', '#B5B8BC', '#7E7468', '#A49C90'][i % 4]; x.beginPath(); x.arc((i * 97) % w, (i * 53) % h, 3 + (i % 3), 0, 7); x.fill(); } });
  sandTex.t.wrapS = sandTex.t.wrapT = aggTex.t.wrapS = aggTex.t.wrapT = THREE.RepeatWrapping; sandTex.t.repeat.set(3, 2); aggTex.t.repeat.set(3, 2);
  function heap(r, h, tex) { const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push(new THREE.Vector2(r * (1 - u) + 0.001, h * Math.pow(Math.sin((u) * Math.PI / 2), 0.8))); }
    const m = std('#FFFFFF', { map: tex.t, roughness: 0.95 }); const me = add(new THREE.Mesh(new THREE.LatheGeometry(pts, 40), m)); me.castShadow = me.receiveShadow = true;
    const o = { m, r, h, x: 0, y: 0, z: 0, top: () => [o.x, o.y, o.z + h * o.sy + 0.4], set(a, x, y, z = 0, sy = 1, tone = 0) { a = clamp(a); me.visible = a > 0.01; if (!me.visible) return; o.x = x; o.y = y; o.z = z; o.sy = sy;
        me.position.copy(P(x, y, z)); const k = a < 1 ? backOut(a) : 1; me.scale.set(Math.max(0.001, k * (1 + (1 - sy) * 0.25)), Math.max(0.001, k * sy), Math.max(0.001, k * (1 + (1 - sy) * 0.25))); m.color.set('#FFFFFF').lerp(new THREE.Color('#E59A8E'), clamp(tone)); } };
    R(() => o.set(0)); return o; }
  const sand = heap(3.3, 2.7, sandTex), agg = heap(2.4, 2.1, aggTex), sandSmall = heap(1.6, 1.3, sandTex);

  // ---------------------------------------------------------------- brick stack (count from the top runs out), mess, margin course
  const BS = { nx: 5, ny: 6, nz: 7 };
  const stackInst = new THREE.InstancedMesh(brickGeo, brickM, BS.nx * BS.ny * BS.nz); stackInst.castShadow = stackInst.receiveShadow = true; add(stackInst);
  const bricks = { x: 5.5, y: 16.5, n: stackInst.count, top: () => [bricks.x, bricks.y, BS.nz * (BRK.h + 0.03) + 0.5], H: BS.nz * (BRK.h + 0.03),
    set(a, x = 5.5, y = 16.5, count = 1, mess = 0) { a = clamp(a); stackInst.visible = a > 0.01; if (!stackInst.visible) return; bricks.x = x; bricks.y = y; const n = Math.round(clamp(count) * stackInst.count); stackInst.count = n;
      let i = 0; for (let k = 0; k < BS.nz; k++) for (let j = 0; j < BS.ny; j++) for (let ii = 0; ii < BS.nx; ii++) { if (i >= n) break; const rot = k % 2 ? Math.PI / 2 : 0;
        const lx = (k % 2 ? (j - (BS.ny - 1) / 2) * (BRK.d + 0.06) * 1.18 : (ii - (BS.nx - 1) / 2) * (BRK.l + 0.06) * 0.62 * 1.3), ly = (k % 2 ? (ii - (BS.nx - 1) / 2) * (BRK.l + 0.06) * 0.62 * 1.3 : (j - (BS.ny - 1) / 2) * (BRK.d + 0.06) * 1.18);
        const mz = mess * (((i * 37) % 7) / 7 - 0.4) * 0.6, mr = mess * (((i * 13) % 5) / 5 - 0.5) * 0.9;
        q0.setFromEuler(new THREE.Euler(mess * 0.2 * (((i * 7) % 3) - 1), rot + mr, 0)); tv.copy(P(x + lx, y + ly, (k + 0.5) * (BRK.h + 0.03) * (1 + mess * 0.1) + Math.max(0, mz) * 0.2)); m4.compose(tv, q0, sv.set(1, 1, 1).multiplyScalar(a < 1 ? Math.max(0.001, ease(a)) : 1)); stackInst.setMatrixAt(i, m4); i++; }
      stackInst.count = i; stackInst.instanceMatrix.needsUpdate = true; } };
  R(() => { stackInst.count = BS.nx * BS.ny * BS.nz; bricks.set(0); });

  // ---------------------------------------------------------------- tile boxes (batch strip; some off-shade), spare tiles on a shelf
  const boxSide = (strip, red) => canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#E8DFD0'; x.fillRect(0, 0, w, h); x.fillStyle = '#56606E'; inter(x, 30); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('TILES', 16, 34);
    x.fillStyle = strip; x.fillRect(0, 70, w, 34); inter(x, 18, 800); x.fillStyle = '#FFFFFF'; x.fillText('BATCH  ——', 16, 88); if (red) { x.strokeStyle = RED; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); } });
  const boxTexA = boxSide('#4F7FA8', false), boxTexB = boxSide('#9A7A5A', true);
  const TB = { w: 2.0, h: 0.55, d: 1.1 }; const tboxGeo = new RoundedBoxGeometry(TB.w, TB.h, TB.d, 2, 0.04);
  const boxMats = (tex) => { const side = std('#FFFFFF', { map: tex.t, roughness: 0.8 }), plain = std('#E2D8C8', { roughness: 0.85 }); return [plain, plain, plain, plain, side, side]; };
  const matA = boxMats(boxTexA), matB = boxMats(boxTexB);
  function boxStack(nx, nz, nyy = 1) { const g = add(new THREE.Group()); const list = []; for (let k = 0; k < nz; k++) for (let j = 0; j < nyy; j++) for (let i = 0; i < nx; i++) { const m = new THREE.Mesh(tboxGeo, matA); m.castShadow = m.receiveShadow = true;
      m.position.set((i - (nx - 1) / 2) * (TB.w + 0.06), TB.h / 2 + k * (TB.h + 0.03), -(j - (nyy - 1) / 2) * (TB.d + 0.08)); g.add(m); list.push(m); }
    const o = { x: 0, y: 0, H: nz * (TB.h + 0.03), top: () => [o.x, o.y, o.z + nz * (TB.h + 0.03) + 0.4], z: 0,
      set(a, x, y, z = 0, count = 99, off = 0, rot = 0, mess = 0) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; o.x = x; o.y = y; o.z = z; g.position.copy(P(x, y, z)); g.rotation.y = rot; g.scale.setScalar(Math.max(0.001, a < 1 ? backOut(a) : 1));
        list.forEach((m, i) => { m.visible = i < count; m.material = i >= list.length - off ? matB : matA; m.rotation.y = mess * (((i * 7) % 5) / 5 - 0.5) * 0.6; }); } };
    R(() => o.set(0)); return o; }
  const tiles = boxStack(2, 4, 2), truckBoxes = boxStack(3, 2, 2), overBoxes = boxStack(3, 5, 2);
  const shelfG = add(new THREE.Group()); { const top = rbox(shelfG, 3.2, 0.14, 1.4, 0.03, woodM); top.position.y = 1.6; [-1.4, 1.4].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.6, 1.2), woodD); l.position.set(dx, 0.8, 0); l.castShadow = true; shelfG.add(l); });
    const tm = std('#D9E2EA', { roughness: 0.4 }); [-0.9, 0, 0.9].forEach((dx, i) => { const t = rbox(shelfG, 0.8, 0.08, 0.8, 0.02, tm); t.position.set(dx, 1.72 + i * 0.0, 0); t.rotation.y = 0.1 * i; }); }
  const shelf = { set(a, x = 26, y = 22) { a = clamp(a); shelfG.visible = a > 0.01; if (!shelfG.visible) return; shelfG.position.copy(P(x, y, 0)); shelfG.scale.setScalar(Math.max(0.001, backOut(a))); }, top: (x = 26, y = 22) => [x, y, 2.3] };
  R(() => shelf.set(0));
  // broken tile (bottom of a stack) with a red crack
  const brokenC = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#D9E2EA'; x.fillRect(0, 0, w, h); x.strokeStyle = RED; x.lineWidth = 10; x.lineJoin = 'round'; x.beginPath(); x.moveTo(20, 60); x.lineTo(100, 120); x.lineTo(90, 170); x.lineTo(200, 240); x.moveTo(100, 120); x.lineTo(230, 80); x.stroke(); });
  const brokenG = add(new THREE.Group()); { const t = rbox(brokenG, 1.6, 0.1, 1.6, 0.02, std('#D9E2EA', { roughness: 0.4 })); t.position.y = 0.05; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshStandardMaterial(decal({ map: brokenC.t, roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.15 }))); f.rotation.x = -Math.PI / 2; f.position.y = 0.16; brokenG.add(f); }
  const broken = { set(a, x, y, rot = 0.3) { a = clamp(a); brokenG.visible = a > 0.01; if (!brokenG.visible) return; brokenG.position.copy(P(x, y, 0)); brokenG.rotation.y = rot; brokenG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => broken.set(0));

  // ---------------------------------------------------------------- teal margin layers (glass slab hovering on a stack top)
  function marginSlab(w, d) { const m = new THREE.MeshStandardMaterial({ color: TEAL, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.55, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false });
    const me = add(new THREE.Mesh(new RoundedBoxGeometry(w, 0.32, d, 2, 0.06), m)); me.renderOrder = 3; const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.32, d)), new THREE.LineBasicMaterial({ color: '#BFF5EE' })); me.add(edge);
    const o = { set(a, x, y, z) { a = clamp(a); me.visible = a > 0.01; if (!me.visible) return; me.position.copy(P(x, y, z + 0.2 + (1 - ease(a)) * 1.5)); m.opacity = 0.55 * a; me.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * ease(a))); } }; R(() => o.set(0)); return o; }
  const marginBricks = marginSlab(4.2, 4.4), marginTiles = marginSlab(4.3, 2.5), marginCement = marginSlab(7.0, 2.8), marginSteel = marginSlab(8.6, 2.0);

  // ---------------------------------------------------------------- 3D boards (thin rounded slab + canvas face ≥ 0.05 proud), rise with set(p); position can move
  function board(w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); rise.add(tilt);
    if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const L = legs + (o.tilt ? h * 0.3 : 0); const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, L, 0.22), standM); l.position.set(dx, L / 2, -0.12 - (o.tilt ? 0.4 : 0)); l.castShadow = true; rise.add(l); });
    tilt.position.y = legs; tilt.rotation.x = -(o.tilt || 0);
    const frameM = std(o.frame || '#D6CCBE', { roughness: 0.7, emissive: new THREE.Color('#000000') }); const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, frameM); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { redraw, g, face, tilt, w, h, legs, x: 0, y: 0, frameM,
      top: () => toPlan(tilt, 0, h + 0.5, 0), mid: () => toPlan(tilt, 0, h / 2, 0.2),
      pt(u, v) { return toPlan(tilt, (u - 0.5) * w, (1 - v) * h, 0.2); },
      // p: rise 0..1, x/y/rot: plan placement, glow: frame emissive colour (red/teal) 0..1
      set(p, x, y, rot = 0, fold = 0, glow = 0, glowCol = RED) { p = clamp(p); g.visible = p > 0.01 && fold < 0.98; if (!g.visible) return; b.x = x; b.y = y; g.position.copy(P(x, y, o.z || 0)); g.rotation.y = rot; const k = backOut(p);
        rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, (0.4 + 0.6 * Math.min(1, k)) * (1 - ease(fold) * 0.999)); frameM.emissive.set(glowCol); frameM.emissiveIntensity = 0.7 * clamp(glow); g.updateWorldMatrix(true, true); } };
    R(() => b.set(0)); return b; }
  const head = (x, w, title, col = NAVYINK, size = 40, hh = 104) => { x.fillStyle = PAPER; x.fillRect(0, 0, x.canvas.width, x.canvas.height); x.fillStyle = col; x.fillRect(0, 0, w, hh); x.fillStyle = '#fff'; inter(x, size); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(title, 30, hh / 2 + 2); };
  // rows board: rows [text], n = rows ticked (teal), shown = rows printed (line by line), red = index of a red row (alpha in redA), extra = dashed value lines
  const rowsBoard = (w, h, legs, title, rows, o = {}) => board(w, h, legs, (x, W2, H2, n = 0, shown = 99, red = -1, redA = 0, note = '') => { head(x, W2, title, o.head || NAVYINK, o.ts || 40);
    rows.forEach((s, i) => { const on = clamp(shown - i); if (on <= 0) return; x.globalAlpha = on; const y = (o.y0 || 170) + i * (o.gap || 92); x.fillStyle = INKG; corm(x, o.fs || 46); x.textAlign = 'left'; x.fillText(s, 34, y);
      if (o.lineX !== 999) dashLine(x, o.lineX || W2 * 0.55, y + 14, W2 - 100);
      const tk = clamp(n - i); if (tk > 0) { x.globalAlpha = on * tk; tickMark(x, W2 - 54, y, 1.3, TEAL); x.globalAlpha = on; }
      if (i === red && redA > 0) { x.globalAlpha = redA; x.strokeStyle = RED; x.lineWidth = 8; x.beginPath(); x.roundRect(14, y - 40, W2 - 28, 74, 12); x.stroke(); x.fillStyle = 'rgba(217,58,43,0.12)'; x.fill(); }
      x.globalAlpha = 1; });
    if (note) { x.fillStyle = RED; inter(x, 30, 800); x.textAlign = 'left'; x.fillText(note, 34, H2 - 46); }
    else if (o.foot) { x.fillStyle = GREYL; inter(x, 24, 700); x.textAlign = 'left'; x.fillText(o.foot, 34, H2 - 40); } }, o);

  // SAMPLE drawing on a slanted table: unrolls, the spec box highlights; rows "[as per drawing]"
  const drawW = 8.4, drawH = 5.2;
  const drawingB = board(drawW, drawH, 1.4, (x, w, h, hl = 0) => { x.fillStyle = '#E3EAF2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5F92'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5F92'; inter(x, 40); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('DRAWING · SAMPLE', 40, 56);
    x.strokeStyle = '#6F8FB5'; x.lineWidth = 3; const gx = 50, gy = 100, gw = w * 0.42, gh = h - 170; for (let i = 0; i <= 3; i++) { x.beginPath(); x.moveTo(gx + gw * i / 3, gy); x.lineTo(gx + gw * i / 3, gy + gh); x.stroke(); }
    for (let j = 0; j <= 2; j++) { x.beginPath(); x.moveTo(gx, gy + gh * j / 2); x.lineTo(gx + gw, gy + gh * j / 2); x.stroke(); } x.fillStyle = '#2F5F92'; for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) x.fillRect(gx + gw * i / 3 - 10, gy + gh * j / 2 - 10, 20, 20);
    const bx = w * 0.52, by = 104, bw = w * 0.44, bh = h - 170; x.strokeStyle = '#2F5F92'; x.lineWidth = 3; x.strokeRect(bx, by, bw, bh); inter(x, 26, 800); x.fillText('MATERIALS', bx + 18, by + 34);
    [['steel', 0], ['cement', 1], ['concrete', 2]].forEach(([s, i]) => { const y = by + 92 + i * ((bh - 80) / 3); corm(x, 50); x.fillStyle = '#2F5F92'; x.fillText(s, bx + 18, y); inter(x, 28, 800); x.fillStyle = '#4F77A4'; x.fillText('[as per drawing]', bx + 20, y + 44); });
    if (hl > 0) { x.globalAlpha = hl; x.strokeStyle = ORANGE; x.lineWidth = 12; x.strokeRect(bx - 8, by - 8, bw + 16, bh + 16); x.globalAlpha = 1; } }, { tilt: 0.55, frame: '#C9D6E6' });
  const rollM = std('#EEF3FA', { roughness: 0.8 }); const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, drawH + 0.2, 20), rollM); roll.castShadow = true; drawingB.tilt.add(roll);
  const drawing = { b: drawingB, specPt: () => drawingB.pt(0.74, 0.5), top: () => drawingB.top(),
    set(a, x = 15, y = 13, rot = 0, unroll = 1, hl = 0) { drawingB.set(a, x, y, rot); if (a <= 0.01) { roll.visible = false; return; } drawingB.redraw('d' + Math.round(hl * 20), hl); const u = clamp(unroll); drawingB.face.scale.x = Math.max(0.001, u); drawingB.face.position.x = -drawW / 2 * (1 - u); drawingB.face.material.map.repeat.x = Math.max(0.001, u);
      roll.visible = true; roll.position.set(-drawW / 2 + drawW * u + 0.2, drawH / 2, 0.45); roll.scale.setScalar(Math.max(0.3, 1 - 0.5 * u)); } };
  R(() => drawing.set(0));

  // shop counter with a card '"just as good?"' (red)
  const counterG = add(new THREE.Group()); { const c = rbox(counterG, 6.0, 2.6, 2.2, 0.1, std('#6F8FB5', { roughness: 0.6 })); c.position.y = 1.3; const t = rbox(counterG, 6.4, 0.2, 2.6, 0.05, std('#DCE3EA', { roughness: 0.5 })); t.position.y = 2.7; }
  const shopCard = board(4.4, 2.6, 0, (x, w, h, red = 0) => { head(x, w, 'SHOP · SAMPLE', '#3F4650', 36, 96); corm(x, 64); x.fillStyle = red > 0.5 ? '#B3261A' : INKG; x.textAlign = 'center'; x.fillText('"just as good"', w / 2, 180);
    inter(x, 24, 700); x.fillStyle = GREYL; x.fillText('something else in stock', w / 2, 248); if (red > 0) { x.globalAlpha = red; x.strokeStyle = RED; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.globalAlpha = 1; } }, { z: 2.8 });
  const shop = { card: shopCard, set(a, x = 15, y = 9, red = 0, rot = 0) { a = clamp(a); counterG.visible = a > 0.01; if (!counterG.visible) { shopCard.set(0); return; } counterG.position.copy(P(x, y, 0)); counterG.rotation.y = rot; counterG.scale.setScalar(Math.max(0.001, backOut(a)));
      shopCard.set(a, x, y + 0.4, rot, 0, red, RED); shopCard.redraw('s' + Math.round(red * 10), red); }, top: () => shopCard.top() };
  R(() => shop.set(0));

  // phone card (standing on a small stand): mode 'call' or 'photo'; pulse 0..1; snap flash 0..1
  const phoneG = add(new THREE.Group()); const phoneTilt = new THREE.Group(); phoneG.add(phoneTilt); { const body = rbox(phoneTilt, 2.0, 3.9, 0.22, 0.22, std('#1B2A3C', { roughness: 0.4, metalness: 0.2 })); body.position.y = 1.95;
    const st = rbox(phoneG, 1.4, 0.3, 1.2, 0.08, standM); st.position.y = 0.15; phoneTilt.position.y = 0.3; phoneTilt.rotation.x = -0.18; }
  const phoneC = canvasTex(360, 700); const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.5), new THREE.MeshBasicMaterial(decal({ map: phoneC.t, toneMapped: false }))); phoneScreen.position.set(0, 1.95, 0.12 + 0.05); phoneTilt.add(phoneScreen);
  let phoneKey = '';
  const phone = { top: () => toPlan(phoneTilt, 0, 4.4, 0), set(a, x, y, mode = 'call', pulse = 0, snap = 0, rot = 0) { a = clamp(a); phoneG.visible = a > 0.01; if (!phoneG.visible) return; phoneG.position.copy(P(x, y, 0)); phoneG.rotation.y = rot; phoneG.scale.setScalar(Math.max(0.001, backOut(a)) * (1 + 0.05 * Math.sin(Math.PI * clamp(pulse))));
      const k = mode + Math.round(pulse * 8) + '|' + Math.round(snap * 8); if (k === phoneKey) return; phoneKey = k; const c = phoneC.x, w = 360, h = 700; c.fillStyle = '#0E2440'; c.fillRect(0, 0, w, h);
      if (mode === 'call') { c.fillStyle = '#8FB3DA'; inter(c, 26); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('CALLING', w / 2, 150); c.fillStyle = '#FFFFFF'; corm(c, 58); c.fillText('your', w / 2, 250); c.fillText('engineer', w / 2, 315);
        const r = 70 + 30 * pulse; c.globalAlpha = 0.35 * (1 - pulse); c.fillStyle = TEAL; c.beginPath(); c.arc(w / 2, 520, r + 30, 0, 7); c.fill(); c.globalAlpha = 1; c.fillStyle = TEAL; c.beginPath(); c.arc(w / 2, 520, 70, 0, 7); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(w / 2, 520, 34, Math.PI * 0.75, Math.PI * 1.25 + Math.PI); c.stroke(); }
      else { c.fillStyle = '#16324F'; c.fillRect(20, 80, w - 40, 460); c.strokeStyle = '#EEF3FA'; c.lineWidth = 6; const L = 50; [[40, 100, 1, 1], [w - 40, 100, -1, 1], [40, 520, 1, -1], [w - 40, 520, -1, -1]].forEach(([px, py, sx, sy]) => { c.beginPath(); c.moveTo(px, py + sy * L); c.lineTo(px, py); c.lineTo(px + sx * L, py); c.stroke(); });
        c.fillStyle = '#8FB3DA'; inter(c, 22); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LOAD + SLIP', w / 2, 310); c.fillStyle = '#EEF3FA'; c.beginPath(); c.arc(w / 2, 620, 44, 0, 7); c.fill(); c.strokeStyle = TEAL; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, 620, 54, 0, 7); c.stroke();
        if (snap > 0) { c.globalAlpha = Math.sin(Math.PI * snap); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.globalAlpha = 1; } }
      phoneC.t.needsUpdate = true; } };
  R(() => phone.set(0));

  // sample tray: small sand heap · a brick · a block
  const trayG = add(new THREE.Group()); { const t = rbox(trayG, 6.4, 0.3, 2.2, 0.06, std('#5F6F86', { roughness: 0.55 })); t.position.y = 0.95; [-2.8, 2.8].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 1.8), standM); l.position.set(dx, 0.4, 0); trayG.add(l); });
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector2(0.8 * (1 - u) + 0.001, 0.6 * Math.sin(u * Math.PI / 2))); } const sh = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), std('#FFFFFF', { map: sandTex.t, roughness: 0.95 })); sh.position.set(-2, 1.1, 0); sh.castShadow = true; trayG.add(sh);
    const br = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.42, 0.62, 1, 0.04), brickM); br.position.set(0, 1.31, 0); br.castShadow = true; trayG.add(br);
    const bl = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.7, 0.8, 1, 0.04), concM); bl.position.set(2, 1.45, 0); bl.castShadow = true; trayG.add(bl); }
  const tray = { pts: (x = 15, y = 9) => [[x - 2, y, 2.4], [x, y, 2.2], [x + 2, y, 2.5]], set(a, x = 15, y = 9) { a = clamp(a); trayG.visible = a > 0.01; if (!trayG.visible) return; trayG.position.copy(P(x, y, 0)); trayG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => tray.set(0));

  // idle mason tools: bucket, trowel, spirit level on a plank
  const toolsG = add(new THREE.Group()); { const pl = rbox(toolsG, 3.6, 0.14, 1.2, 0.03, woodM); pl.position.y = 0.07; const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.8, 20), std('#4A5F7A', { roughness: 0.6 })); bk.position.set(-1.1, 0.55, 0); bk.castShadow = true; toolsG.add(bk);
    const tr = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.04, 3), std('#AEB6BF', { metalness: 0.5, roughness: 0.3 })); tr.position.set(0.3, 0.18, 0.1); tr.rotation.y = 0.4; toolsG.add(tr); const th = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 8), woodD); th.rotation.z = Math.PI / 2; th.position.set(0.85, 0.24, 0.1); toolsG.add(th);
    const lv = rbox(toolsG, 1.8, 0.16, 0.22, 0.03, std('#E0B23A', { roughness: 0.5 })); lv.position.set(0.6, 0.23, -0.35); }
  const tools = { set(a, x, y) { a = clamp(a); toolsG.visible = a > 0.01; if (!toolsG.visible) return; toolsG.position.copy(P(x, y, 0)); toolsG.scale.setScalar(Math.max(0.001, backOut(a))); }, top: (x, y) => [x, y, 1.2] };
  R(() => tools.set(0));

  // ---------------------------------------------------------------- plain truck (no logo), along plan x, cab at −x; cargo: bags / boxes
  const truckG = add(new THREE.Group()); { const cabM = std('#C9D6E6', { roughness: 0.55 }), darkM = std('#26303C', { roughness: 0.7 }), bedM = std('#7C8796', { roughness: 0.7 });
    const cab = rbox(truckG, 3.0, 3.4, 4.2, 0.3, cabM); cab.position.set(-5.2, 2.4, 0); const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), std('#5C7FA8', { roughness: 0.2, emissive: new THREE.Color('#2A4A70'), emissiveIntensity: 0.3 }));
    win.position.set(-6.72, 3.2, 0); win.rotation.y = -Math.PI / 2; truckG.add(win);
    [2.12, -2.12].forEach((dz) => { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), std('#5C7FA8', { roughness: 0.2 })); sd.position.set(-5.0, 3.2, dz); if (dz < 0) sd.rotation.y = Math.PI; truckG.add(sd); });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.5, 3.4), darkM); chassis.position.set(0, 0.95, 0); chassis.castShadow = true; truckG.add(chassis);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.35, 4.2), bedM); bed.position.set(1.8, 1.38, 0); bed.castShadow = bed.receiveShadow = true; truckG.add(bed);
    [[1.8, 2.05, 9.0, 0.12], [1.8, -2.05, 9.0, 0.12]].forEach(([x, z, w, d]) => { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.7, d), bedM); r.position.set(x, 1.9, z); r.castShadow = true; truckG.add(r); });
    [[-5.2, 1.9], [-5.2, -1.9], [3.6, 1.9], [3.6, -1.9], [5.6, 1.9], [5.6, -1.9]].forEach(([dx, dz]) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 20), darkM); wh.rotation.x = Math.PI / 2; wh.position.set(dx, 0.75, dz); wh.castShadow = true; truckG.add(wh); }); }
  const truck = { x: 0, y: 0, bedPt: () => [truck.x + 1.8, truck.y, 3.4], cabPt: () => [truck.x - 5.2, truck.y, 4.6],
    // drive: 0 off to the left (−x) .. 1 parked at (x, y); leave: 0..1 drives away to +x?; cargo 'bags' | 'boxes', n count, off-shade boxes
    set(a, x, y, drive = 1, cargo = 'bags', n = 99, off = 0, leave = 0) { a = clamp(a); truckG.visible = a > 0.01; if (!truckG.visible) { truckBags.set({ a: 0 }); truckBoxes.set(0); return; }
      const dx = -(1 - ease(drive)) * 30 - ease(leave) * 34; truck.x = x + dx; truck.y = y; truckG.position.copy(P(truck.x, y, 0)); truckG.rotation.y = 0; truckG.scale.setScalar(1);
      if (cargo === 'bags') truckBags.set({ a: 1, x: truck.x + 1.8, y, z: 1.56, count: n }); else truckBags.set({ a: 0 });
      if (cargo === 'boxes') truckBoxes.set(1, truck.x + 1.8, y, 1.56, n, off); else truckBoxes.set(0); } };
  R(() => truck.set(0));

  // ---------------------------------------------------------------- boards (documents) — all values blank, "SAMPLE"
  const marginTag = board(4.4, 1.9, 0.9, (x, w, h) => { x.fillStyle = '#E4F5F2'; x.fillRect(0, 0, w, h); x.fillStyle = TEAL; x.fillRect(0, 0, w, 72); x.fillStyle = '#fff'; inter(x, 32); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('MARGIN', 28, 38);
    corm(x, 46); x.fillStyle = '#0F5F58'; x.fillText('[ask your engineer]', 28, 140); }, { frame: '#B9E3DD' }); marginTag.redraw('m');
  const quote = rowsBoard(6.0, 3.6, 1.0, 'QUOTE · SAMPLE', ['quantity', 'wastage: inside or on top?'], { lineX: 999, fs: 50, gap: 100, y0: 180, foot: 'COUNT WASTAGE ONCE' });
  const tally = board(5.0, 4.2, 1.0, (x, w, h, n = 0, nb = 0) => { head(x, w, 'TALLY', '#3F4650', 40); corm(x, 44); x.fillStyle = INKG; x.textAlign = 'left'; x.fillText('bags', 34, 180); x.fillText('boxes', 34, 300);
    const marks = (cnt, y) => { const c = Math.floor(cnt); for (let i = 0; i < c; i++) { const g = Math.floor(i / 5), k = i % 5; x.strokeStyle = '#2F5F92'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath();
        if (k < 4) { const xx = 200 + g * 110 + k * 18; x.moveTo(xx, y - 34); x.lineTo(xx, y + 30); } else { x.moveTo(190 + g * 110, y + 22); x.lineTo(268 + g * 110, y - 26); } x.stroke(); } };
    marks(n, 180); marks(nb, 300); });
  const order = rowsBoard(5.0, 4.0, 1.0, 'ORDER · SAMPLE', ['type', 'grade', 'quantity'], { lineX: 999, fs: 54, gap: 100 });
  const slip = rowsBoard(5.4, 4.6, 1.0, 'DELIVERY SLIP · SAMPLE', ['slip read', 'counted', 'type + grade', 'condition'], { ts: 32, lineX: 999, fs: 46, gap: 82, y0: 160, foot: 'SIGN ONLY AFTER THE CHECKS' });
  const bill = rowsBoard(5.6, 6.2, 1.0, 'BILL · SAMPLE', ['item', 'type / grade', 'quantity', 'rate', 'tax', 'total'], { fs: 46, gap: 82, y0: 160, lineX: 290 });
  const faulty = board(4.6, 2.8, 0.9, (x, w, h, red = 0) => { head(x, w, 'FAULTY MATERIAL?', '#7A2A22', 36, 96); corm(x, 52); x.fillStyle = '#B3261A'; x.textAlign = 'center'; x.fillText('no bill to show', w / 2, 200);
    if (red > 0) { x.globalAlpha = red; x.strokeStyle = RED; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.globalAlpha = 1; } });
  const checklist = rowsBoard(7.2, 6.4, 1.1, 'BEFORE YOUR NEXT ORDER', ['grade from the drawing', 'a wastage margin', 'covered storage', 'check every delivery', 'a proper bill'], { lineX: 999, ts: 40, fs: 52, gap: 100, y0: 180 });
  const storeCard = board(3.6, 1.6, 0, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = TEAL; inter(x, 36); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LOCKABLE STORE', w / 2, h / 2); }, { z: 3.7 }); storeCard.redraw('s');

  // pen (for the slip)
  const penG = add(new THREE.Group()); { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 12), std('#1B4373', { roughness: 0.4 })); body.castShadow = true; penG.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 12), std('#C9D6E6', { metalness: 0.5, roughness: 0.3 })); tip.position.y = -0.95; tip.rotation.x = Math.PI; penG.add(tip); }
  const pen = { set(a, sign = 0) { a = clamp(a); penG.visible = a > 0.01; if (!penG.visible) return; const p0 = slip.pt(0.85, 0.9), p1 = slip.pt(0.45, 0.9); const s = ease(sign);
      const pp = [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s - 0.3, p0[2] + 0.9 * (1 - s) + 0.5 + 0.1 * Math.sin(sign * 30)]; penG.position.copy(P(...pp)); penG.rotation.set(0.3, 0, -0.5); penG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => pen.set(0));

  // tape measure across a heap (case + yellow strip arching over)
  const tapeG = add(new THREE.Group()); { const cs = rbox(tapeG, 0.9, 0.9, 0.5, 0.2, std('#2F5F92', { roughness: 0.5 })); cs.position.set(0, 0.45, 0); }
  const tapeC = canvasTex(1024, 48, (x, w, h) => { x.fillStyle = '#F2E6A6'; x.fillRect(0, 0, w, h); x.fillStyle = INKG; for (let i = 0; i < 80; i++) x.fillRect(i * (w / 80), 0, 3, i % 5 ? 14 : 28); });
  let tapeMesh = null, tapeKey = ''; const tapeM = new THREE.MeshStandardMaterial({ map: tapeC.t, roughness: 0.6, side: THREE.DoubleSide });
  const tape = { set(a, cx, cy, r, h, k = 1) { a = clamp(a); tapeG.visible = a > 0.01; if (tapeMesh) tapeMesh.visible = tapeG.visible; if (!tapeG.visible) return;
      tapeG.position.copy(P(cx - r - 0.8, cy - 0.2, 0)); const kk = String(Math.round(clamp(k) * 30)); if (kk !== tapeKey) { tapeKey = kk; if (tapeMesh) { tapeMesh.geometry.dispose(); root.remove(tapeMesh); }
        const pts = []; const n = 30, kmax = Math.max(0.02, clamp(k)); for (let i = 0; i <= n; i++) { const u = i / n * kmax; const xx = -r - 0.5 + u * (2 * r + 1.0); const d = Math.abs(xx) / r; const zz = d < 1 ? h * Math.pow(Math.sin((1 - d) * Math.PI / 2), 0.8) + 0.08 : 0.08; pts.push(P(cx + xx, cy - 0.2, zz + 0.06)); }
        const curve = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(curve, 60, 0.08, 4, false); tapeMesh = new THREE.Mesh(g, tapeM); root.add(tapeMesh); } tapeMesh.visible = true; } };
  R(() => tape.set(0));

  // cash bundle: plain banded paper stack (no currency marks, no figures) — slides from a to b
  const cashG = add(new THREE.Group()); { const pm = std('#B9C7B0', { roughness: 0.85 }); for (let i = 0; i < 4; i++) { const s = rbox(cashG, 2.2, 0.28, 1.1, 0.04, pm); s.position.set((i % 2) * 0.08, 0.14 + i * 0.3, (i % 3) * 0.05); }
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.28, 1.2), std('#E6DCC8', { roughness: 0.7 })); band.position.y = 0.62; cashG.add(band); }
  const cash = { at: () => [cash.x, cash.y, (cash.z || 0) + 1.6], x: 0, y: 0, z: 0, set(a, x0, y0, x1, y1, k = 0, z0 = 0) { a = clamp(a); cashG.visible = a > 0.01; if (!cashG.visible) return; const e = ease(k); cash.x = x0 + (x1 - x0) * e; cash.y = y0 + (y1 - y0) * e; cash.z = z0;
      cashG.position.copy(P(cash.x, cash.y, z0 + Math.sin(Math.PI * e) * 2.0)); cashG.rotation.y = e * 0.6; cashG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => cash.set(0));

  // box folder with sheets (n sheets slide in, date order)
  const folderG = add(new THREE.Group()); { const fm = std('#2F5F92', { roughness: 0.6 }); const bk = rbox(folderG, 0.25, 3.0, 4.0, 0.04, fm); bk.position.set(-1.4, 1.5, 0); const bt = rbox(folderG, 3.0, 0.2, 4.0, 0.04, fm); bt.position.set(0, 0.1, 0);
    const fr = rbox(folderG, 0.25, 1.6, 4.0, 0.04, fm); fr.position.set(1.4, 0.8, 0); }
  const sheetM = std('#FBF6EE', { roughness: 0.8 }), sheetM2 = std('#E7EEF6', { roughness: 0.8 }); const sheets = []; for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.6, 3.4), i % 2 ? sheetM2 : sheetM); s.castShadow = true; folderG.add(s); sheets.push(s); }
  const tabM = std(ORANGE, { roughness: 0.5 }); const tabs = sheets.map((s, i) => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.32, 0.6), i % 3 ? std('#8FB3DA') : tabM); s.add(t); t.position.set(0, 1.4, -1.2 + (i % 4) * 0.8); return t; });
  const folder = { top: () => [folder.x, folder.y, 3.6], x: 0, y: 0, set(a, x, y, n = 0, rot = 0) { a = clamp(a); folderG.visible = a > 0.01; if (!folderG.visible) return; folder.x = x; folder.y = y; folderG.position.copy(P(x, y, 0)); folderG.rotation.y = rot; folderG.scale.setScalar(Math.max(0.001, backOut(a)));
      sheets.forEach((s, i) => { const v = clamp(n - i); s.visible = v > 0.01; s.position.set(-1.15 + i * 0.2, 0.2 + 1.3 + (1 - ease(v)) * 3.5, 0); }); } };
  R(() => folder.set(0));

  // small table (close): top + legs
  const tableG = add(new THREE.Group()); { const t = rbox(tableG, 9.0, 0.3, 4.4, 0.06, woodM); t.position.y = 1.9; [[-4, -1.8], [4, -1.8], [-4, 1.8], [4, 1.8]].forEach(([dx, dz]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.75, 0.3), woodD); l.position.set(dx, 0.88, dz); l.castShadow = true; tableG.add(l); }); }
  const table = { TOP: 2.05, set(a, x, y) { a = clamp(a); tableG.visible = a > 0.01; if (!tableG.visible) return; tableG.position.copy(P(x, y, 0)); tableG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => table.set(0));

  // lockable store: a small shed with a door and a padlock
  const shedG = add(new THREE.Group()); { const body = rbox(shedG, 5.0, 3.4, 3.6, 0.08, std('#C9D6E6', { roughness: 0.6 })); body.position.y = 1.7; const roofM = std('#4A5F7A', { roughness: 0.6 }); const roof = rbox(shedG, 5.6, 0.25, 4.2, 0.05, roofM); roof.position.y = 3.55;
    const door = rbox(shedG, 1.6, 2.6, 0.1, 0.03, std('#6F8FB5', { roughness: 0.5 })); door.position.set(0.6, 1.4, 1.86); const lock = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 16, Math.PI), std('#AEB6BF', { metalness: 0.6, roughness: 0.3 })); lock.position.set(1.2, 1.55, 1.98); shedG.add(lock);
    const lb = rbox(shedG, 0.36, 0.3, 0.14, 0.04, std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.4 })); lb.position.set(1.2, 1.38, 1.98); }
  const shed = { top: (x = 4.5, y = 23.3) => [x, y, 4.4], set(a, x = 4.5, y = 23.3) { a = clamp(a); shedG.visible = a > 0.01; if (!shedG.visible) { storeCard.set(0); return; } shedG.position.copy(P(x, y, 0)); shedG.scale.setScalar(Math.max(0.001, backOut(a))); storeCard.set(a, x, y + 1.92 + 0.12, 0); } };
  R(() => shed.set(0));

  // ---------------------------------------------------------------- the default site layout (opening / close)
  const LAY = { steel: [6, 7], cement: [15, 6.5], sand: [22.6, 6.8], agg: [27.2, 7.2], bricks: [5.5, 16.5], tiles: [24.8, 16.5], shed: [4.5, 23.3] };

  // ---------------------------------------------------------------- cameras (plan focus fx, fy, fz)
  const cams = {
    wide: { s: 21, yaw: -0.4, pitch: 1.05, tx: 1080, ty: 600, fx: 15, fy: 15, fz: 2.5 },
    front: { s: 32, yaw: -0.3, pitch: 1.08, tx: 1100, ty: 620, fx: 15, fy: 9, fz: 1.5 },
    drawing: { s: 64, yaw: -0.15, pitch: 1.05, tx: 1180, ty: 520, fx: 15, fy: 13, fz: 3.2 },
    steelc: { s: 54, yaw: -0.35, pitch: 1.12, tx: 1180, ty: 600, fx: 6.5, fy: 7.5, fz: 1.6 },
    cementc: { s: 56, yaw: -0.25, pitch: 1.12, tx: 1180, ty: 600, fx: 15, fy: 6.5, fz: 1.4 },
    sandc: { s: 52, yaw: -0.2, pitch: 1.1, tx: 1180, ty: 620, fx: 24.5, fy: 7, fz: 1.2 },
    shop: { s: 56, yaw: 0.2, pitch: 1.1, tx: 1180, ty: 560, fx: 15, fy: 10, fz: 3.0 },
    wall: { s: 34, yaw: -0.3, pitch: 1.1, tx: 1140, ty: 620, fx: 15, fy: 26, fz: 3.0 },
    stacks: { s: 30, yaw: -0.35, pitch: 1.08, tx: 1120, ty: 600, fx: 15, fy: 16, fz: 2.0 },
    tilesc: { s: 52, yaw: -0.45, pitch: 1.1, tx: 1180, ty: 600, fx: 24.5, fy: 17, fz: 2.0 },
    board: { s: 64, yaw: -0.15, pitch: 1.08, tx: 1200, ty: 560, fx: 15, fy: 13, fz: 3.0 },
    truck: { s: 32, yaw: -0.3, pitch: 1.1, tx: 1100, ty: 600, fx: 13, fy: 7, fz: 2.2 },
    papers: { s: 50, yaw: -0.18, pitch: 1.1, tx: 1240, ty: 600, fx: 15, fy: 13, fz: 3.0 },
    summary: { s: 48, yaw: -0.3, pitch: 1.08, tx: 1200, ty: 620, fx: 15, fy: 13, fz: 3.6 } };

  const S = { root, W, Z0, LAY, cams, plinth, wall, steel, steelTag, cement, cementTag, pallet, puddle, mud, spread, zones, blocks: blocksObj, tarpCement, tarpSteel, base, sand, agg, sandSmall,
    bricks, tiles, shelf, broken, overBoxes, marginBricks, marginTiles, marginCement, marginSteel, marginTag, drawing, shop, phone, tray, tools, truck, quote, tally, order, slip, pen, tape,
    bill, faulty, checklist, cash, folder, table, shed, BAG, TB, BTOP, PL, WALL,
    // the whole site as in the opening / close (neat stacks)
    site(a = 1) { steel.set({ a, x: LAY.steel[0], y: LAY.steel[1] }); cement.set({ a, x: LAY.cement[0], y: LAY.cement[1] }); sand.set(a, ...LAY.sand); agg.set(a, ...LAY.agg); bricks.set(a, ...LAY.bricks); tiles.set(a, ...LAY.tiles); wall.set(0.55 * a, 0); },
    reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
