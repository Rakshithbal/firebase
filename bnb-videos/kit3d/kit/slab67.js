// Y67 slab-day kit (Slab casting day — checks before the concrete arrives). Everything stands on the 30×40 lifted tile:
// a cream ground-floor shell (plinth floor, back + side walls, front open so the camera can fly under the slab) carrying a roof slab UNDER CONSTRUCTION:
// plywood shuttering plates (4×4 panels; one panel can SAG, one joint can OPEN with a grey drip), timber joists on a forest of steel props standing on
// base plates (one prop can stand TILTED on a broken brick; teal cross-braces lock in; one prop can be PULLED early), edge boards round the slab,
// a steel mesh of 3D bars that sits straight on the plates (red) or lifts onto small cube cover blocks (teal), top bars on chairs + a plank walkway
// (ghost footprints dip the top bars), orange conduits snaking to ceiling boxes (one missing, one floating, teal ties), pipe sleeves, a stair-opening
// box with a dashed outline and extra bars round it, a red cut mark on a bar; a concrete pour front (with a red cold-joint line, a ghost finished slab,
// a ghost wave), a plain drum mixer (no brand) + a water hose, cube moulds on a stand, air bubbles; after the pour low raised edges divide the slab
// into shimmering water ponds, wet sacks on the edge, a hot sun, fine crack decals, a ghost "dip" surface; 3D boards (drawing, plan, readiness list,
// label card, calendar, "who waters it?", written prop card, close checklist) and five mini markers.
// NO cover sizes, bar sizes, spacing, grades, water amounts, strengths, curing days, prop-removal times, pour timings or percentages anywhere.
// Every set(...) is a pure function of its arguments; call reset() every frame.
//
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the tile top.
// Pass the W of a 30×40 plot; the root sits at W(0,0,0) dropped by Z0 = −1.22 onto the tile top; inside the root a plan point is (x, z, −y).
// full.js projects chips with WL(x, y, z + S.Z0) and aims the camera at WL(fx, fy, fz + S.Z0).
// Flicker rule: no coplanar surfaces — decals ≥ 0.04 ft proud with polygonOffset; touching boxes keep small gaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYINK = '#0E2440', PAPER = '#FBF6EE', GREYL = '#9A938A', INKG = '#4C4A47';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#000000');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
function bar(parent, a, b, r, m, shadow = true) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(cylGeo, m);
  me.scale.set(r, L, r); me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = shadow; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
function jag(keys, seed, step = 0.35, amp = 0.12) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const out = [keys[0]]; for (let i = 1; i < keys.length; i++) { const [ax, ay] = keys[i - 1], [bx, by] = keys[i]; const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step)); const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, o = k === n ? 0 : r() * amp * 2; out.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } } return out; }
// flat crack decal (w × h ft) lying on a surface at height cz; grows along each path with p
function crackDecal(parent, cx, cy, cz, w, h, paths, o = {}) {
  const PX = o.px || 60, cw = Math.min(2048, Math.round(w * PX)), chh = Math.min(2048, Math.round(h * PX)); const sx = cw / w, sy = chh / h;
  const { c, x, t } = canvasTex(cw, chh); const m = new THREE.MeshBasicMaterial(decal({ map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.copy(P(cx, cy, cz)); me.rotation.x = -Math.PI / 2; me.renderOrder = 2; parent.add(me);
  const lens = paths.map((pp) => { let L = 0; for (let i = 1; i < pp.pts.length; i++) L += Math.hypot(pp.pts[i][0] - pp.pts[i - 1][0], pp.pts[i][1] - pp.pts[i - 1][1]); return L; });
  let key = '';
  const obj = { mesh: me, set(p, color = RED, alpha = 1) { p = clamp(p); me.visible = p > 0.002 && alpha > 0.01; if (!me.visible) return; m.opacity = clamp(alpha);
    const k = Math.round(p * 100) + '|' + color; if (k === key) return; key = k; x.clearRect(0, 0, cw, chh); x.lineCap = 'round'; x.lineJoin = 'round';
    paths.forEach((pp, j) => { const d = pp.d || 0, q = clamp((p - d) / Math.max(0.05, 1 - d)); if (q <= 0) return; const pts = pp.pts, L = lens[j] * q;
      for (let pass = 0; pass < 2; pass++) { let acc = 0;
        for (let i = 1; i < pts.length && acc < L; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const sl = Math.hypot(bx - ax, by - ay); const f = Math.min(1, (L - acc) / sl);
          const wpx = pp.w0 ?? 4; x.strokeStyle = pass === 0 ? 'rgba(255,250,240,0.45)' : color; x.lineWidth = pass === 0 ? wpx + 3 : wpx;
          x.beginPath(); x.moveTo(ax * sx, ay * sy); x.lineTo((ax + (bx - ax) * f) * sx, (ay + (by - ay) * f) * sy); x.stroke(); acc += sl; } } });
    t.needsUpdate = true; } };
  obj.set(0); return obj;
}

export function buildSlab(W, opts = {}) {
  const Z0 = opts.z0 ?? -1.22;
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); root.position.y += Z0; const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  // house + slab geometry
  const HX0 = 3, HX1 = 27, HY0 = 8, HY1 = 34, ZP = 1.0;                  // ground-floor footprint, plinth/floor top
  const PX0 = 2.6, PX1 = 27.4, PY0 = 7.6, PY1 = 34.4, PT = 0.15, ZS = 11.0; // shuttering extent, plate thickness, plate TOP
  const ZB = ZS - PT - 0.5, ZJ = ZS - PT - 0.004;                          // joist bottom, joist top (just under the plates)
  const COV = 0.16, BR = 0.055, ZC = ZS + 0.9;                           // cover gap (visual only, no value shown), bar radius, concrete top
  const OPEN = { x0: 19.2, x1: 25.4, y0: 25.2, y1: 32.4 };                // stair opening (a box form)
  const inOpen = (x, y, m = 0) => x > OPEN.x0 - m && x < OPEN.x1 + m && y > OPEN.y0 - m && y < OPEN.y1 + m;

  // ---- ground-floor shell (cream): floor, back wall, side walls, columns at the open front
  const creamM = std('#F1E4D0', { roughness: 0.9 }), floorM = std('#D8CCB8', { roughness: 0.95 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const shellG = add(new THREE.Group());
  box(shellG, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, 0.004, 0.6, plinthM); box(shellG, HX0, HX1, HY0, HY1, 0.602, ZP, floorM);
  box(shellG, HX0, HX1, HY1 - 0.75, HY1, ZP + 0.003, ZS - PT - 0.03, creamM);
  box(shellG, HX0, HX0 + 0.75, HY0 + 1.2, HY1 - 0.753, ZP + 0.003, ZS - PT - 0.03, creamM); box(shellG, HX1 - 0.75, HX1, HY0 + 1.2, HY1 - 0.753, ZP + 0.003, ZS - PT - 0.03, creamM);
  [HX0, HX1 - 1.0].forEach((x) => box(shellG, x, x + 1.0, HY0, HY0 + 1.15, ZP + 0.003, ZS - PT - 0.03, creamM));
  // a window in the back wall (dark glass, proud of the wall on the inside)
  box(shellG, 12.5, 17.5, HY1 - 0.82, HY1 - 0.76, 4.0, 7.6, std('#35506E', { roughness: 0.3, emissive: new THREE.Color('#1F3E63'), emissiveIntensity: 0.3 }), false);
  const shell = { set(a) { shellG.visible = a > 0.01; } }; R(() => shell.set(1));
  // soft light under the slab (so the underside reads in the fly-under shots)
  const under = new THREE.PointLight('#FFE7C8', 0, 60, 0); under.position.copy(P(15, 16, 6)); root.add(under);
  const underLight = { set(k) { under.intensity = 2.2 * clamp(k); } }; R(() => underLight.set(0));

  // ---- shuttering plates: 4×4 plywood panels; panel SAG = (1,0) (front row, second) dips in the middle; joint between (1,0)|(2,0) can open
  const ply = new THREE.Color('#D4B383'), plyM = std('#D4B383', { roughness: 0.85 }), sagM = std('#D4B383', { roughness: 0.85 });
  const NX = 4, NY = 4, pw = (PX1 - PX0) / NX, pd = (PY1 - PY0) / NY, G = 0.03; const panels = [];
  let sagMesh = null, sagBase = null, sagGeo = null;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const x0 = PX0 + i * pw + G, x1 = PX0 + (i + 1) * pw - G, y0 = PY0 + j * pd + G, y1 = PY0 + (j + 1) * pd - G;
    if (i === 1 && j === 0) { sagGeo = new THREE.BoxGeometry(x1 - x0, PT, y1 - y0, 12, 1, 12); sagBase = sagGeo.attributes.position.array.slice(); sagMesh = new THREE.Mesh(sagGeo, sagM); sagMesh.castShadow = sagMesh.receiveShadow = true;
      sagMesh.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, ZS - PT / 2)); root.add(sagMesh); panels.push(sagMesh); sagMesh.userData = { x0, x1, y0, y1 }; }
    else panels.push(box(root, x0, x1, y0, y1, ZS - PT, ZS, plyM)); }
  const joistM = std('#B88A5A', { roughness: 0.85 }); const PYS = [11, 15.5, 20, 24.5, 29], PXS = [5, 9, 13, 17, 21, 25];
  const joistG = add(new THREE.Group()); PYS.concat([32.6]).forEach((y) => box(joistG, HX0 + 0.8, HX1 - 0.8, y - 0.2, y + 0.2, ZB, ZJ, joistM));
  // the joint gap glow (seen from below) + a drip
  const gapM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, toneMapped: false }); const gapStrip = add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, pd - 0.3), gapM));
  const dripM = std('#8F8B85', { roughness: 0.3 }); const drip = add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 1, 8), dripM)); const drop = add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), dripM));
  let sagKey = '';
  const plates = { sagPt: [11.9, 11, ZS - 0.6], gapPt: [15, 11, ZS - 0.3], top: [15, 21, ZS],
    set(a = 1, sag = 0, gap = 0, dripK = 0, tone = 0) { panels.forEach((m) => (m.visible = a > 0.01)); joistG.visible = a > 0.01;
      const k = Math.round(sag * 60) + ''; if (k !== sagKey) { sagKey = k; const arr = sagGeo.attributes.position.array, ud = sagMesh.userData, hw = (ud.x1 - ud.x0) / 2, hd = (ud.y1 - ud.y0) / 2;
        for (let v = 0; v < arr.length; v += 3) { const bx = sagBase[v] / hw, bz = sagBase[v + 2] / hd; const b = Math.max(0, Math.cos(bx * Math.PI / 2) * Math.cos(bz * Math.PI / 2)); arr[v + 1] = sagBase[v + 1] - 0.75 * sag * b; }
        sagGeo.attributes.position.needsUpdate = true; sagGeo.computeVertexNormals(); }
      sagM.color.copy(ply).lerp(cRED, 0.55 * clamp(tone)); sagM.emissive.copy(cRED).multiplyScalar(0.25 * clamp(tone));
      // joint opening: panel (1,0) shrinks from its right edge (the gap opens at x ≈ 15)
      const ud = sagMesh.userData, wd = ud.x1 - ud.x0, sh = 0.45 * clamp(gap); sagMesh.scale.x = (wd - sh) / wd; sagMesh.position.x = P((ud.x0 + ud.x1 - sh) / 2, 0, 0).x;
      gapStrip.visible = gap > 0.02 && a > 0.01; gapM.opacity = clamp(gap * 1.5); gapStrip.position.copy(P(ud.x1 - sh / 2, (ud.y0 + ud.y1) / 2, ZS - PT - 0.06)); gapStrip.scale.x = Math.max(0.2, sh / 0.1);
      drip.visible = drop.visible = dripK > 0.02 && a > 0.01; const dl = 0.3 + 1.6 * clamp(dripK); drip.scale.set(1, dl, 1); drip.position.copy(P(ud.x1 - sh / 2, 11, ZS - PT - dl / 2));
      drop.position.copy(P(ud.x1 - sh / 2, 11, ZS - PT - dl - 0.05 - ((dripK * 3) % 1) * 3)); } };
  R(() => plates.set(1, 0, 0, 0, 0));
  // edge boards round the slab (formwork sides)
  const edgeM = std('#B08A5C', { roughness: 0.85 }); const edgeG = add(new THREE.Group());
  box(edgeG, PX0 - 0.2, PX1 + 0.2, PY0 - 0.2, PY0 - 0.02, ZS - PT - 0.35, ZS + 1.08, edgeM); box(edgeG, PX0 - 0.2, PX1 + 0.2, PY1 + 0.02, PY1 + 0.2, ZS - PT - 0.35, ZS + 1.08, edgeM);
  box(edgeG, PX0 - 0.2, PX0 - 0.02, PY0, PY1, ZS - PT - 0.35, ZS + 1.08, edgeM); box(edgeG, PX1 + 0.02, PX1 + 0.2, PY0, PY1, ZS - PT - 0.35, ZS + 1.08, edgeM);
  const edges = { set(a) { edgeG.visible = a > 0.01; } }; R(() => edges.set(1));

  // ---- props: base plate + outer tube + inner tube + head plate, on the floor under the joists
  const propM = std('#93A1B3', { roughness: 0.45, metalness: 0.5 }), baseM = std('#6E7C8E', { roughness: 0.5, metalness: 0.4 });
  const mkProp = (parent) => { const g = new THREE.Group(); parent.add(g); const bp = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.9), baseM); bp.position.y = 0.04; bp.castShadow = true; g.add(bp);
    const H = ZB - ZP - 0.012; const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, H * 0.55, 10), propM); lo.position.y = 0.08 + H * 0.275; lo.castShadow = true; g.add(lo);
    const hi = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, H * 0.47, 10), propM); hi.position.y = 0.08 + H * 0.55 + H * 0.235 - 0.1; hi.castShadow = true; g.add(hi);
    const pin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.05), baseM); pin.position.y = 0.08 + H * 0.55 + 0.05; g.add(pin);
    const hp = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 0.7), baseM); hp.position.y = H - 0.035; g.add(hp); return { g, bp }; };
  const propsG = add(new THREE.Group()); const BADI = [13, 11], PULLI = [17, 20]; const propList = [];
  PXS.forEach((x) => PYS.forEach((y) => { const pr = mkProp(propsG); pr.g.position.copy(P(x, y, ZP + 0.004)); propList.push({ ...pr, x, y, bad: x === BADI[0] && y === BADI[1], pull: x === PULLI[0] && y === PULLI[1] }); }));
  const badProp = propList.find((p) => p.bad), pullProp = propList.find((p) => p.pull);
  const badM = std('#93A1B3', { roughness: 0.45, metalness: 0.5 }); badProp.g.traverse((o) => { if (o.isMesh && o.material === propM) o.material = badM; });
  const pullM = std('#93A1B3', { roughness: 0.45, metalness: 0.5, transparent: true }); pullProp.g.traverse((o) => { if (o.isMesh && o.material === propM) o.material = pullM; });
  // broken brick pieces under the bad prop
  const brickM = std('#A4553A', { roughness: 0.95 }); const brickG = add(new THREE.Group());
  [[-0.25, -0.1, 0.55, 0.32, 0.4, 0.2], [0.28, 0.12, 0.45, 0.26, 0.35, -0.5], [0.02, 0.3, 0.35, 0.22, 0.3, 0.9]].forEach(([dx, dy, w, h, d, r]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brickM); m.position.set(dx, h / 2, -dy); m.rotation.y = r; m.rotation.z = r * 0.2; m.castShadow = true; brickG.add(m); });
  brickG.position.copy(P(BADI[0], BADI[1], ZP + 0.004));
  // cross braces (teal) between neighbouring props in each row
  const braceM = std(TEAL, { roughness: 0.45, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3 }); const braces = [];
  PYS.forEach((y, j) => { for (let i = 0; i < PXS.length - 1; i++) { const up = (i + j) % 2; const a = [PXS[i], y, up ? ZP + 1.6 : ZB - 1.4], b = [PXS[i + 1], y, up ? ZB - 1.4 : ZP + 1.6];
    braces.push({ m: bar(propsG, a, b, 0.055, braceM), i, j }); } });
  const props = { badPt: [BADI[0], BADI[1], ZP + 1.2], badTop: [BADI[0], BADI[1], ZB - 1], pullPt: [PULLI[0], PULLI[1], ZP + 3], mid: [15, 20, 6],
    set(a = 1, bad = 0, fix = 0, brace = 0, pull = 0, tone = 0) { propsG.visible = a > 0.01; const b = clamp(bad) * (1 - clamp(fix));
      badProp.g.rotation.set(0, 0, 0); badProp.g.rotation.z = 0.13 * ease(b); badProp.g.position.copy(P(BADI[0], BADI[1], ZP + 0.004 + 0.32 * ease(b) - 0.15 * ease(b)));
      badProp.bp.visible = b < 0.5; brickG.visible = b > 0.02 && a > 0.01; brickG.scale.setScalar(Math.max(0.001, b));
      badM.color.set('#93A1B3').lerp(cRED, 0.7 * b * clamp(tone + 0.001 > 0 ? 1 : 0) * clamp(bad)); badM.emissive.copy(cRED).multiplyScalar(0.3 * b);
      braces.forEach((br) => { const k = ease(prog(brace, (br.i + br.j * 5) * 0.025, 0.4 + (br.i + br.j * 5) * 0.025)); br.m.visible = k > 0.01 && a > 0.01; br.m.scale.y = Math.max(0.001, br.m.userData.L0 * k); });
      const pk = ease(pull); pullProp.g.position.copy(P(PULLI[0] + 3.2 * pk, PULLI[1], ZP + 0.004)); pullProp.g.rotation.z = -0.55 * pk; pullProp.g.visible = a > 0.01;
      pullM.color.set('#93A1B3').lerp(cRED, 0.75 * clamp(pull * 3)); pullM.emissive.copy(cRED).multiplyScalar(0.3 * clamp(pull * 3)); pullM.opacity = 1; } };
  braces.forEach((br) => (br.m.userData.L0 = br.m.scale.y));
  R(() => props.set(1, 0, 0, 0, 0));

  // ---- level vial on a plate (on the slab top at the front): the bubble drifts off-centre (sag) and centres (fixed)
  const levelG = add(new THREE.Group()); { const bodyM = std('#2F5F92', { roughness: 0.5 }); const body = rbox(levelG, 3.2, 0.32, 0.5, 0.08, bodyM); body.position.y = 0.16;
    const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 16), new THREE.MeshStandardMaterial({ color: '#CFF5E8', transparent: true, opacity: 0.55, roughness: 0.1 })); vial.rotation.z = Math.PI / 2; vial.position.y = 0.42; levelG.add(vial);
    const bub = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshBasicMaterial({ color: '#FFFFFF' })); bub.position.y = 0.42; levelG.add(bub); levelG.userData.bub = bub;
    [-0.16, 0.16].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.3, 0.02), std('#0E2440')); l.position.set(dx, 0.42, 0.14); levelG.add(l); }); }
  const level = { at: [12, 10.4, ZS + 0.6], set(a, off = 0) { levelG.visible = a > 0.01; levelG.position.copy(P(12, 10.4, ZS + 0.004 + (1 - backOut(a)) * 2)); levelG.rotation.z = 0.04 * off; levelG.userData.bub.position.x = 0.32 * clamp(off); } };
  R(() => level.set(0));

  // ---- steel mesh (bottom layer x-bars + y-bars above them) — lift 0: flat on the plates; 1: on the cover blocks; bars skip the stair opening
  const steel0 = new THREE.Color('#8A847E'), rust = new THREE.Color('#A4502E'); const meshM = std('#8A847E', { roughness: 0.45, metalness: 0.55 });
  const meshG = add(new THREE.Group()); const segs = (a0, a1, cut0, cut1, on) => (on ? [[a0, cut0], [cut1, a1]] : [[a0, a1]]);
  const YB = [], XB = []; for (let y = 8.2; y < 34; y += 1.0) YB.push(+y.toFixed(2)); for (let x = 3.2; x < 27; x += 1.0) XB.push(+x.toFixed(2));
  YB.forEach((y) => segs(PX0 + 0.35, PX1 - 0.35, OPEN.x0 - 0.15, OPEN.x1 + 0.15, y > OPEN.y0 - 0.15 && y < OPEN.y1 + 0.15).forEach(([a, b]) => bar(meshG, [a, y, BR], [b, y, BR], BR, meshM)));
  XB.forEach((x) => segs(PY0 + 0.35, PY1 - 0.35, OPEN.y0 - 0.15, OPEN.y1 + 0.15, x > OPEN.x0 - 0.15 && x < OPEN.x1 + 0.15).forEach(([a, b]) => bar(meshG, [x, a, 3 * BR], [x, b, 3 * BR], BR, meshM)));
  // extra bars round the opening (glow orange when pointed at)
  const xtraM = std('#8A847E', { roughness: 0.45, metalness: 0.55 }); const xtraG = new THREE.Group(); meshG.add(xtraG);
  bar(xtraG, [OPEN.x0 - 1.3, OPEN.y0 - 0.45, 5 * BR], [OPEN.x1 + 1.3, OPEN.y0 - 0.45, 5 * BR], BR * 1.1, xtraM); bar(xtraG, [OPEN.x0 - 1.3, OPEN.y1 + 0.45, 5 * BR], [OPEN.x1 + 1.3, OPEN.y1 + 0.45, 5 * BR], BR * 1.1, xtraM);
  bar(xtraG, [OPEN.x0 - 0.45, OPEN.y0 - 1.3, 7 * BR], [OPEN.x0 - 0.45, OPEN.y1 + 1.3, 7 * BR], BR * 1.1, xtraM); bar(xtraG, [OPEN.x1 + 0.45, OPEN.y0 - 1.3, 7 * BR], [OPEN.x1 + 0.45, OPEN.y1 + 1.3, 7 * BR], BR * 1.1, xtraM);
  const mesh = { corner: [4.2, 9.2, ZS + 0.2], mid: [15, 20, ZS + 0.3], opening: [OPEN.x0 - 0.45, (OPEN.y0 + OPEN.y1) / 2, ZS + 0.5],
    set(a = 1, lift = 1, rustK = 0, red = 0, xtra = 0) { meshG.visible = a > 0.01; meshG.position.y = ZS + 0.004 + COV * ease(lift) + (1 - backOut(a)) * 3;
      meshM.color.copy(steel0).lerp(rust, clamp(rustK)); meshM.emissive.copy(cRED).multiplyScalar(0.35 * clamp(red));
      xtraM.color.copy(steel0).lerp(cORANGE, 0.75 * clamp(xtra)); xtraM.emissive.copy(cORANGE).multiplyScalar(0.55 * clamp(xtra)); } };
  R(() => mesh.set(0, 1));
  // cover blocks (small cubes) under the bottom x-bars; n = how many are shown (few vs spread), glow = teal
  const coverM = std('#CFC8BC', { roughness: 0.8 }); const coverG = add(new THREE.Group()); const covers = [];
  [9.2, 12.2, 15.2, 18.2, 21.2, 24.2, 27.2, 30.2, 33.2].forEach((y, j) => [4.7, 8.7, 12.7, 16.7, 20.7, 24.7].forEach((x, i) => { if (inOpen(x, y, 0.5)) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, COV - 0.006, 0.34), coverM); m.castShadow = true; coverG.add(m); covers.push({ m, x, y, o: ((i * 7 + j * 3) % 11) / 11 }); }));
  // order: the corner block first, then a near-random spread
  covers.sort((A, B) => (A.x + A.y < 15 ? -1 : 0) - (B.x + B.y < 15 ? -1 : 0) || A.o - B.o);
  const coverSet = { corner: [4.7, 9.2, ZS + 0.2],
    set(p = 0, n = 999, glow = 0) { p = clamp(p); coverG.visible = p > 0.01; coverM.color.set('#CFC8BC').lerp(cTEAL, 0.65 * clamp(glow)); coverM.emissive.copy(cTEAL).multiplyScalar(0.35 * clamp(glow));
      covers.forEach((c, i) => { const k = ease(prog(p, Math.min(0.55, i * 0.012), Math.min(1, 0.45 + i * 0.012))); c.m.visible = k > 0.01 && i < n; c.m.position.copy(P(c.x - 1.6 * (1 - k), c.y, ZS + 0.003 + (COV - 0.006) / 2)); }); } };
  R(() => coverSet.set(0));
  // top bars (front + back strips) on chairs; dip pushes them down (ghost feet), red tint
  const topM = std('#8A847E', { roughness: 0.45, metalness: 0.55 }); const topG = add(new THREE.Group()); const ZT = 0.5;
  const TOPY = [8.6, 9.6, 10.6, 11.6, 12.6, 29.2, 30.2, 31.2, 32.2, 33.2]; TOPY.forEach((y) => bar(topG, [PX0 + 0.4, y, ZT], [PX1 - 0.4, y, ZT], BR, topM));
  [4.2, 9.2, 14.2, 19.2, 24.2].forEach((x) => { bar(topG, [x, 8.3, ZT + 2 * BR], [x, 12.9, ZT + 2 * BR], BR, topM); bar(topG, [x, 28.9, ZT + 2 * BR], [x, 33.5, ZT + 2 * BR], BR, topM); });
  const chairM = std('#6F7782', { roughness: 0.5, metalness: 0.5 }); const chairG = add(new THREE.Group()); const chairs = [];
  [6.5, 12.5, 18.5, 24.5].forEach((x) => [9.1, 12.1, 29.7, 32.7].forEach((y) => { const g = new THREE.Group(); const z0 = 4 * BR + 0.004, z1 = ZT - BR - 0.004;
    bar(g, [-0.35, 0, z0], [-0.3, 0, z1], 0.035, chairM); bar(g, [0.35, 0, z0], [0.3, 0, z1], 0.035, chairM); bar(g, [-0.3, 0, z1], [0.3, 0, z1], 0.035, chairM); chairG.add(g); chairs.push({ g, x, y }); }));
  const topBars = { at: [9, 10.6, ZS + 0.8],
    set(a = 1, dip = 0, red = 0, lift = 1) { topG.visible = a > 0.01; topG.position.y = ZS + 0.004 + COV * ease(lift) - 0.34 * clamp(dip); topM.emissive.copy(cRED).multiplyScalar(0.4 * clamp(red)); topM.color.copy(steel0).lerp(cRED, 0.4 * clamp(red)); } };
  const chairSet = { set(p = 0, glow = 0) { chairG.visible = p > 0.01; chairM.color.set('#6F7782').lerp(cTEAL, 0.7 * clamp(glow)); chairM.emissive.copy(cTEAL).multiplyScalar(0.4 * clamp(glow));
    chairs.forEach((c, i) => { const k = ease(prog(p, i * 0.03, 0.5 + i * 0.03)); c.g.visible = k > 0.01; c.g.position.copy(P(c.x - 1.5 * (1 - k), c.y, ZS + 0.004 + COV)); }); } };
  R(() => { topBars.set(0); chairSet.set(0); });
  // plank walkway across the mesh (teal tint when it lands)
  const plankM = std('#C79A63', { roughness: 0.85 }); const plankG = add(new THREE.Group()); const planks = [];
  for (let k = 0; k < 6; k++) { const y0 = PY0 + 0.4 + k * 4.4; const g = new THREE.Group(); box(g, -0.8, 0.8, 0, 4.3, 0, 0.12, plankM); [0.3, 2.15, 4.0].forEach((yy) => box(g, -0.6, 0.6, yy - 0.15, yy + 0.15, -0.34, -0.004, std('#8C8F94'))); plankG.add(g); planks.push({ g, y0 }); }
  const plankSet = { at: [15.6, 20, ZS + 1.0], set(p = 0, glow = 0) { plankG.visible = p > 0.01; plankM.color.set('#C79A63').lerp(cTEAL, 0.45 * clamp(glow)); plankM.emissive.copy(cTEAL).multiplyScalar(0.25 * clamp(glow));
    planks.forEach((pl, i) => { const k = ease(prog(p, i * 0.08, 0.45 + i * 0.08)); pl.g.visible = k > 0.01; pl.g.position.copy(P(15.6, pl.y0, ZS + ZT + 0.44 + (1 - k) * 2.5)); }); } };
  R(() => plankSet.set(0));
  // ghost footprints (red translucent ovals above the front top bars)
  const footM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }); const feetG = add(new THREE.Group());
  [[6.2, 9.6], [7.4, 11.2], [9.0, 9.9], [10.3, 11.6], [11.8, 10.0]].forEach(([x, y], i) => { const f = new THREE.Mesh(new THREE.CircleGeometry(0.42, 18), footM); f.scale.set(0.6, 1.2, 1); f.rotation.x = -Math.PI / 2; f.rotation.z = i % 2 ? 0.2 : -0.2; f.position.copy(P(x, y, ZS + ZT + 0.5)); feetG.add(f); });
  const feet = { at: [9, 10.6, ZS + 1.3], set(a = 0, phase = 0) { feetG.visible = a > 0.01; footM.opacity = 0.55 * clamp(a); feetG.children.forEach((f, i) => (f.visible = phase * 5 > i)); } };
  R(() => feet.set(0));

  // ---- conduits (orange tubes on the mesh) to ceiling boxes; route 4 is the MISSING one; route 2 can FLOAT; teal ties; boxes sit on the plates
  const ZCd = ZS + COV + 4 * BR + 0.1, condR = 0.09;
  const BOX = [[8, 14], [8, 27.5], [15, 21], [21, 13.5], [13, 30.5]];
  const ROUTES = [[[3.9, 20], [8, 20], [8, 14]], [[8, 20], [8, 27.5]], [[8, 20], [15, 20], [15, 21]], [[15, 20], [21, 20], [21, 13.5]], [[8, 27.5], [13, 27.5], [13, 30.5]]];
  const condMs = ROUTES.map(() => std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.15 }));
  const condG = ROUTES.map((pts, i) => { const g = add(new THREE.Group()); const path = new THREE.CurvePath(); const v = pts.map(([x, y]) => P(x, y, 0));
    const end = pts[pts.length - 1]; for (let k = 1; k < v.length; k++) path.add(new THREE.LineCurve3(v[k - 1], v[k])); path.add(new THREE.LineCurve3(v[v.length - 1], P(end[0], end[1], -(ZCd - ZS - 0.3))));
    const L = pts.reduce((s, p, k) => (k ? s + Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]) : 0), 0); const tube = new THREE.Mesh(new THREE.TubeGeometry(path, Math.max(24, Math.round(L * 6)), condR, 8, false), condMs[i]); tube.castShadow = true; g.add(tube);
    const bx = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.3, 18), condMs[i]); bx.position.copy(P(end[0], end[1], -(ZCd - ZS) + 0.155)); bx.castShadow = true; g.add(bx);
    return g; });
  const tieM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.4 }); const tieG = add(new THREE.Group());
  [[10, 20], [12.5, 20], [14.6, 20.2]].forEach(([x, y]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 6, 14), tieM); t.rotation.y = Math.PI / 2; t.position.copy(P(x, y, ZCd)); tieG.add(t); });
  const conduits = { box: BOX.map(([x, y]) => [x, y, ZS + 0.5]), float: [12, 20, ZCd + 1.2],
    set(a = 0, n = 5, missing = 1, float = 0, ties = 0, tone = null) {
      condG.forEach((g, i) => { const k = i === 4 ? clamp(missing) : ease(clamp(n - i)); g.visible = a > 0.01 && k > 0.01; g.position.copy(P(0, 0, ZCd + (i === 2 ? 0.9 * ease(float) : 0)));
        g.scale.set(1, 1, 1); const m = condMs[i]; m.color.set(ORANGE); m.emissive.set(ORANGE); m.emissiveIntensity = 0.15 + 0.35 * (k < 1 ? k : 0);
        if (i === 4 && tone) { m.color.set(ORANGE).lerp(tone === 'teal' ? cTEAL : cRED, 0.75); m.emissive.copy(tone === 'teal' ? cTEAL : cRED); m.emissiveIntensity = 0.45; }
        if (i === 2 && float > 0.02) { m.color.set(ORANGE).lerp(cRED, 0.7 * clamp(float * 2) * (1 - clamp(ties))); m.emissive.copy(cRED); m.emissiveIntensity = 0.4 * clamp(float * 2) * (1 - clamp(ties)); }
        if (i === 4) { const s = Math.max(0.001, k); g.scale.set(1, 1, 1); g.children[0].scale.set(1, 1, 1); g.visible = a > 0.01 && k > 0.01; g.position.y = ZCd + (1 - ease(k)) * 2.5; } });
      tieG.visible = ties > 0.01 && a > 0.01; tieG.children.forEach((t, i) => { const k = backOut(prog(ties, i * 0.2, 0.5 + i * 0.2)); t.visible = k > 0.01; t.scale.setScalar(Math.max(0.001, k)); }); tieG.position.y = 0; } };
  R(() => conduits.set(0));
  // pipe sleeves + stair-opening box form (edge boards + lid + dashed outline) + a red cut mark on a bar
  const sleeveM = std('#DCE3EA', { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const sleeveG = add(new THREE.Group());
  const SLV = [[24, 14.4], [10.8, 31.4]]; SLV.forEach(([x, y]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.1, 18, 1, true), Object.assign(sleeveM, { side: THREE.DoubleSide })); m.position.copy(P(x, y, ZS + 0.004 + 0.55)); m.castShadow = true; sleeveG.add(m); });
  const sleeves = { at: SLV.map(([x, y]) => [x, y, ZS + 1.0]), set(a = 0, glow = 0) { sleeveG.visible = a > 0.01; const s = Math.max(0.001, backOut(a)); sleeveG.scale.set(1, s, 1); sleeveG.position.y = ZS * (1 - s); sleeveM.emissiveIntensity = 0.55 * clamp(glow); sleeveM.color.set('#DCE3EA').lerp(cTEAL, 0.4 * clamp(glow)); } };
  R(() => sleeves.set(0));
  const openM = std('#B08A5C', { roughness: 0.85 }), lidM = std('#5C6B80', { roughness: 0.8 }); const openG = add(new THREE.Group());
  box(openG, OPEN.x0, OPEN.x1, OPEN.y0, OPEN.y0 + 0.18, ZS + 0.004, ZS + 1.08, openM); box(openG, OPEN.x0, OPEN.x1, OPEN.y1 - 0.18, OPEN.y1, ZS + 0.004, ZS + 1.08, openM);
  box(openG, OPEN.x0, OPEN.x0 + 0.18, OPEN.y0 + 0.182, OPEN.y1 - 0.182, ZS + 0.004, ZS + 1.08, openM); box(openG, OPEN.x1 - 0.18, OPEN.x1, OPEN.y0 + 0.182, OPEN.y1 - 0.182, ZS + 0.004, ZS + 1.08, openM);
  box(openG, OPEN.x0 + 0.182, OPEN.x1 - 0.182, OPEN.y0 + 0.182, OPEN.y1 - 0.182, ZS + 0.95, ZS + 1.02, lidM);
  const dashM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true }); const dashG = new THREE.Group(); openG.add(dashG);
  const dashRect = (x0, x1, y0, y1) => { const per = [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]]; per.forEach(([a, b, c, d]) => { const L = Math.hypot(c - a, d - b), n = Math.floor(L / 0.9);
    for (let k = 0; k < n; k++) { const u0 = (k + 0.15) / n, u1 = (k + 0.65) / n; const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.12, Math.abs(c - a) * (u1 - u0)), 0.06, Math.max(0.12, Math.abs(d - b) * (u1 - u0))), dashM);
      m.position.copy(P(a + (c - a) * (u0 + u1) / 2, b + (d - b) * (u0 + u1) / 2, ZS + 1.08 + 0.05)); dashG.add(m); } }); };
  dashRect(OPEN.x0 + 0.4, OPEN.x1 - 0.4, OPEN.y0 + 0.4, OPEN.y1 - 0.4);
  const opening = { at: [(OPEN.x0 + OPEN.x1) / 2, (OPEN.y0 + OPEN.y1) / 2, ZS + 1.2], set(a = 0, glow = 0) { openG.visible = a > 0.01; const s = Math.max(0.001, backOut(a)); openG.scale.set(1, s, 1); openG.position.y = ZS * (1 - s); dashG.visible = glow > 0.01; dashM.opacity = clamp(glow); } };
  R(() => opening.set(0));
  const cutM = new THREE.MeshBasicMaterial({ color: RED, toneMapped: false, transparent: true }); const cutG = add(new THREE.Group());
  [-0.12, 0.12].forEach((dx) => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 14), cutM); t.rotation.y = Math.PI / 2; t.position.set(dx, 0, 0); cutG.add(t); });
  cutG.position.copy(P(24.6, 14.2, ZS + COV + BR + 0.004));
  const cut = { at: [24.6, 14.2, ZS + 0.4], set(a = 0) { cutG.visible = a > 0.01; cutM.opacity = clamp(a); } }; R(() => cut.set(0));

  // ---- concrete: part A (already poured, can "set" paler) + part B (wet, up to the pour front); cold joint line; ghost alpha; dry tone; top cracks
  const wet = new THREE.Color('#8F8B85'), setC = new THREE.Color('#B4AEA4'), pale = new THREE.Color('#D9D2C4'), cured = new THREE.Color('#99948C');
  const concAM = std('#8F8B85', { roughness: 0.55, transparent: true }), concBM = std('#8F8B85', { roughness: 0.45, transparent: true });
  const concA = add(new THREE.Mesh(new THREE.BoxGeometry(1, ZC - ZS - 0.004, PY1 - PY0 - 0.004), concAM)), concB = add(new THREE.Mesh(new THREE.BoxGeometry(1, ZC - ZS - 0.004, PY1 - PY0 - 0.004), concBM));
  [concA, concB].forEach((m) => { m.castShadow = m.receiveShadow = true; m.position.copy(P(0, (PY0 + PY1) / 2, (ZS + ZC) / 2 + 0.002)); });
  const jointM = new THREE.MeshBasicMaterial(decal({ color: RED, toneMapped: false, transparent: true })); const joint = add(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, PY1 - PY0 - 0.3), jointM));
  const frontM = new THREE.MeshStandardMaterial({ color: '#7E7A74', roughness: 0.4 }); const frontLip = add(new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, PY1 - PY0 - 0.02, 12), frontM)); frontLip.rotation.x = Math.PI / 2;
  const WX = PX1 - PX0;
  const concrete = { frontAt: (f) => [PX0 + WX * clamp(f), 20, ZC + 0.3], top: [15, 20, ZC],
    set(a = 0, front = 1, split = null, setK = 0, joint0 = 0, alpha = 1, dry = 0, cure = 0) { const vis = a > 0.01; const f = clamp(front), fa = split == null ? f : Math.min(clamp(split), f);
      const xa = PX0 + WX * fa, xf = PX0 + WX * f;
      concA.visible = vis && fa > 0.003; concA.scale.x = Math.max(0.001, xa - PX0 - 0.004); concA.position.x = P((PX0 + xa) / 2, 0, 0).x;
      concB.visible = vis && f - fa > 0.003; concB.scale.x = Math.max(0.001, xf - xa - 0.004); concB.position.x = P((xa + xf) / 2, 0, 0).x;
      const cA = wet.clone().lerp(setC, clamp(setK)).lerp(cured, clamp(cure)).lerp(pale, clamp(dry)), cB = wet.clone().lerp(cured, clamp(cure)).lerp(pale, clamp(dry)); concAM.color.copy(cA); concBM.color.copy(cB);
      [concAM, concBM].forEach((m) => { m.opacity = clamp(alpha); m.depthWrite = alpha > 0.98; m.roughness = 0.45 + 0.4 * clamp(dry + cure); });
      concA.renderOrder = concB.renderOrder = alpha < 0.98 ? 3 : 0;
      joint.visible = vis && joint0 > 0.01; jointM.opacity = clamp(joint0); joint.position.copy(P(xa, (PY0 + PY1) / 2, ZC + 0.03)); joint.scale.set(1 + 0.8 * clamp(joint0), 1, 1);
      frontLip.visible = vis && f > 0.01 && f < 0.995 && alpha > 0.98; frontLip.position.copy(P(xf, (PY0 + PY1) / 2, ZC - 0.33));  } };
  R(() => concrete.set(0));
  const ghostWaveM = new THREE.MeshStandardMaterial({ color: '#8F8B85', transparent: true, opacity: 0, depthWrite: false, roughness: 0.4 }); const ghostWave = add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.7, PY1 - PY0 - 0.4), ghostWaveM));
  const wave = { set(a = 0, x = 10) { ghostWave.visible = a > 0.01; ghostWaveM.opacity = 0.45 * clamp(a); ghostWave.position.copy(P(x, (PY0 + PY1) / 2, ZS + 0.4)); } }; R(() => wave.set(0));
  const topCracks = crackDecal(root, 15, 21, ZC + 0.045, 22, 24, [[[2, 3], [6, 5], [9, 4.5]], [[13, 2.5], [15, 6], [19, 7]], [[3, 14], [7, 12], [9, 15]], [[12, 11], [16, 13], [18, 11.5]], [[5, 20], [8, 19], [11, 21.5]], [[14, 18], [17, 20], [20, 19]], [[19, 2], [20.5, 4]], [[1.5, 9], [3, 8]]]
    .map((k, i) => ({ pts: jag(k, 11 + i * 7, 0.35, 0.12), w0: 5, d: i * 0.07 })), { px: 50 });
  const cornerCrack = crackDecal(root, 6.2, 10.8, ZC + 0.05, 6, 4, [{ pts: jag([[0.4, 0.5], [1.6, 1.4], [2.8, 1.9], [4.4, 2.9], [5.6, 3.3]], 7, 0.25, 0.1), w0: 7 }, { pts: jag([[2.8, 1.9], [3.2, 0.8], [3.9, 0.3]], 9, 0.2, 0.08), w0: 4, d: 0.5 }], { px: 80 });
  const cracks = { top(p) { topCracks.set(p, RED); }, corner(p) { cornerCrack.set(p, RED); } }; R(() => { topCracks.set(0); cornerCrack.set(0); });

  // ---- mixer (plain drum mixer, no brand) rolling in from the left of the front yard + a water hose
  const mixG = add(new THREE.Group()); const drumG = new THREE.Group(); const wheels = [];
  { const frameM = std('#4A5A70', { roughness: 0.6, metalness: 0.3 }), drumM = std('#D9DEE4', { roughness: 0.45, metalness: 0.2 }), bandM = std('#2F5F92', { roughness: 0.5 });
    const ch = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.35, 1.6), frameM); ch.position.y = 1.2; ch.castShadow = true; mixG.add(ch);
    const tow = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.18, 0.18), frameM); tow.position.set(-3.3, 1.1, 0); mixG.add(tow);
    [-1.1, 1.1].forEach((z) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.35, 20), std('#2A2F36', { roughness: 0.9 })); w.rotation.x = Math.PI / 2; w.position.set(0.6, 0.8, z); w.castShadow = true; mixG.add(w); wheels.push(w); });
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.6, 0.3), frameM); post.position.set(0.6, 2.1, 0); mixG.add(post);
    drumG.position.set(0.6, 3.5, 0); drumG.rotation.z = 0.5; mixG.add(drumG);
    const pts = [[0, -1.5], [1.15, -1.35], [1.45, -0.6], [1.45, 0.3], [1.05, 1.1], [0.62, 1.55], [0.6, 1.6]].map(([r, y]) => new THREE.Vector2(r, y));
    const drum = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), Object.assign(drumM, { side: THREE.DoubleSide })); drum.castShadow = true; drumG.add(drum);
    const band = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.1, 8, 32), bandM); band.rotation.x = Math.PI / 2; band.position.y = -0.15; drumG.add(band);
    for (let i = 0; i < 0; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.2, 0.35), bandM); const an = i / 6 * Math.PI * 2; f.position.set(Math.cos(an) * 1.42, -0.2, Math.sin(an) * 1.42); f.rotation.y = -an; drumG.add(f); }
    const hop = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.5, 0.9, 4, 1, true), Object.assign(frameM.clone(), { side: THREE.DoubleSide })); hop.position.set(-1.9, 2.0, 0); hop.rotation.y = Math.PI / 4; mixG.add(hop); }
  const hoseM = std('#3F7FC4', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const hoseG = add(new THREE.Group());
  { const c = new THREE.CatmullRomCurve3([P(0.5, 0.5, 0.2), P(1.2, 1.0, 0.3), P(1.8, 2.0, 3.0), P(3.2, 2.6, 5.8), P(4.6, 3.2, 5.6)]); const hose = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.1, 8, false), hoseM); hose.castShadow = true; hoseG.add(hose);
    const jetM = new THREE.MeshStandardMaterial({ color: '#7EC3EC', transparent: true, opacity: 0.75, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.4 }); const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.13, 1.2, 8), jetM); jet.position.copy(P(4.8, 3.2, 5.0)); hoseG.add(jet); }
  const MX = 5.0, MY = 3.6;
  const mixer = { at: [MX, MY, 5.6], mouth: [MX + 1.3, MY, 5.4], set(a = 0, roll = 1, spin = 0) { mixG.visible = a > 0.01; const k = ease(roll); mixG.position.copy(P(MX - 14 * (1 - k), MY, 0.004)); wheels.forEach((w) => (w.rotation.y = 0)); wheels.forEach((w) => (w.rotation.z = 0));
    wheels.forEach((w) => { w.rotation.set(Math.PI / 2, (1 - k) * 14 / 0.8, 0); }); drumG.rotation.set(0, spin * 2.2, 0.5); drumG.rotation.order = 'ZYX'; } };
  const hose = { at: [MX + 0.3, MY - 0.2, 5.6], set(a = 0, red = 0, pull = 0) { hoseG.visible = a > 0.01 && pull < 0.98; hoseM.emissiveIntensity = 0.45 * clamp(red); hoseM.color.set('#3F7FC4').lerp(cRED, 0.5 * clamp(red));
    hoseG.position.copy(P(MX - 4 - 5 * ease(pull), MY - 3.2 - 2 * ease(pull), 0.004)); hoseG.children[1].visible = pull < 0.1; } };
  R(() => { mixer.set(0); hose.set(0); });
  // cube moulds on a small stand (fill 0..1) + bubbles rising out of the concrete
  const standG = add(new THREE.Group()); const fills = [];
  { const tM = std('#6B7A8E', { roughness: 0.6 }); box(standG, -1.6, 1.6, -0.7, 0.7, 2.2, 2.4, tM); [[-1.4, -0.5], [1.4, -0.5], [-1.4, 0.5], [1.4, 0.5]].forEach(([x, y]) => box(standG, x - 0.08, x + 0.08, y - 0.08, y + 0.08, 0.004, 2.198, tM));
    const moM = std('#3E4756', { roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide }); const cM = std('#8F8B85', { roughness: 0.5 });
    [-1.0, 0, 1.0].forEach((x) => { const g = new THREE.Group(); g.position.copy(P(x, 0, 2.404)); standG.add(g); const s = 0.72;
      [[0, -s / 2, s, 0.04], [0, s / 2, s, 0.04]].forEach(([dx, dy, w, d]) => box(g, dx - w / 2, dx + w / 2, dy - d / 2, dy + d / 2, 0, s, moM)); [[-s / 2, 0], [s / 2, 0]].forEach(([dx]) => box(g, dx - 0.02, dx + 0.02, -s / 2 + 0.021, s / 2 - 0.021, 0, s, moM));
      box(g, -s / 2, s / 2, -s / 2, s / 2, -0.001, 0.03, moM); const fl = new THREE.Mesh(new THREE.BoxGeometry(s - 0.05, 1, s - 0.05), cM); fl.position.copy(P(0, 0, 0)); g.add(fl); fills.push(fl); }); }
  const SX = 11.2, SY = 3.0;
  const cubes = { at: [SX, SY, 3.4], set(a = 0, fill = 0) { standG.visible = a > 0.01; standG.position.copy(P(SX, SY, 0.004)); standG.scale.set(1, Math.max(0.001, backOut(a)), 1);
    fills.forEach((f, i) => { const k = clamp(fill * 3 - i) * 0.68; f.visible = k > 0.01; f.scale.y = Math.max(0.001, k); f.position.y = 0.035 + k / 2; }); } };
  R(() => cubes.set(0));
  const bubM = new THREE.MeshBasicMaterial({ color: '#CFF5EE', transparent: true, toneMapped: false }); const bubG = add(new THREE.Group()); const bubs = [];
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.16 + (i % 3) * 0.05, 10, 8), bubM); bubG.add(m); bubs.push({ m, x: 9 + ((i * 37) % 13), y: 12 + ((i * 53) % 17), ph: (i * 0.37) % 1 }); }
  const bubbles = { at: [15, 20, ZC + 0.8], set(a = 0, t = 0) { bubG.visible = a > 0.01; bubM.opacity = 0.9 * clamp(a); bubM.color.set('#CFF5EE').lerp(cTEAL, 0.5);
    bubs.forEach((b) => { const u = (t * 0.7 + b.ph) % 1; b.m.position.copy(P(b.x, b.y, ZC + 0.05 + u * 1.6)); b.m.scale.setScalar(Math.max(0.001, 1 - u)); }); } };
  R(() => bubbles.set(0));

  // ---- curing: raised edges (3×3 cells) + water in each cell (shimmer), wet sacks on the front edge, sun, ghost dip surface
  const bundM = std('#B9B2A6', { roughness: 0.9 }); const bundG = add(new THREE.Group()); const BH = 0.2; const xs = [PX0 + 0.1, 10.9, 19.1, PX1 - 0.1], ys = [PY0 + 0.1, 16.5, 25.5, PY1 - 0.1];
  xs.forEach((x) => box(bundG, x - 0.13, x + 0.13, PY0 + 0.1, PY1 - 0.1, ZC + 0.003, ZC + BH, bundM)); ys.forEach((y) => box(bundG, PX0 + 0.1, PX1 - 0.1, y - 0.13, y + 0.13, ZC + 0.006, ZC + BH - 0.003, bundM));
  const cells = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const m = new THREE.MeshStandardMaterial({ color: '#3F9BDA', roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.88, emissive: new THREE.Color('#2E7FB8'), emissiveIntensity: 0.4, depthWrite: false });
    const me = new THREE.Mesh(new THREE.PlaneGeometry(xs[i + 1] - xs[i] - 0.3, ys[j + 1] - ys[j] - 0.3), m); me.rotation.x = -Math.PI / 2; me.position.copy(P((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, ZC + 0.1)); me.renderOrder = 2; root.add(me); cells.push({ me, m, i, j }); }
  const ponds = { at: [15, 21, ZC + 0.4], set(edge = 0, water = 0, t = 0, teal = 0) { bundG.visible = edge > 0.01; bundG.scale.set(1, Math.max(0.001, ease(edge)), 1); bundG.position.y = ZC * (1 - Math.max(0.001, ease(edge)));
    cells.forEach((c) => { const k = clamp(water * 2.2 - (c.i + c.j) * 0.3); c.me.visible = k > 0.01; c.m.opacity = 0.88 * k; c.m.color.set('#3F9BDA').lerp(cTEAL, 0.35 * clamp(teal));
      c.m.emissiveIntensity = 0.38 + 0.2 * Math.sin(t * 2.4 + c.i * 1.7 + c.j * 2.3); c.me.position.y = ZC + 0.02 + 0.1 * k; }); } };
  R(() => ponds.set(0));
  const sackM = std('#B89A6A', { roughness: 1 }), sackWet = new THREE.Color('#6F8A7E'), sackDry = new THREE.Color('#B89A6A'); const sacks = [];
  [[5, 0.03], [9.2, -0.04], [13.6, 0.02]].forEach(([x, r]) => { const g = add(new THREE.Group()); const tp = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.1, 1.3, 2, 0.04), sackM); tp.castShadow = true; g.add(tp);
    const hang = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.9, 0.1, 2, 0.04), sackM); hang.position.set(0, -0.42, 0.72); g.add(hang); g.rotation.y = r; sacks.push({ g, x }); });
  const sackSet = { at: [9, PY0 + 0.4, ZC + 0.6], set(p = 0, wetK = 1) { sackM.color.copy(sackDry).lerp(sackWet, clamp(wetK)); sackM.emissive.copy(cTEAL).multiplyScalar(0.12 * clamp(wetK));
    sacks.forEach((s, i) => { const k = ease(prog(p, i * 0.2, 0.6 + i * 0.2)); s.g.visible = k > 0.01; s.g.position.copy(P(s.x, PY0 + 0.45, ZS + 1.2 + (1 - k) * 4)); }); } };
  R(() => sackSet.set(0));
  const sunG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FFB347', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), sm));
    for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.9, 8), sm); const a = i / 10 * Math.PI * 2; c.position.set(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0); c.rotation.z = a - Math.PI / 2; sunG.add(c); } }
  const sun = { pos: [5, 22, ZC + 8], set(p = 0) { p = clamp(p); sunG.visible = p > 0.01; sunG.position.copy(P(5, 22, ZC + 8)); sunG.scale.setScalar(Math.max(0.001, backOut(p))); sunG.rotation.z = p * 0.6; } }; R(() => sun.set(0));
  // ghost dip: a translucent surface that bows down under the slab (prop sinks / pulled early)
  const dipGeo = new THREE.PlaneGeometry(12, 12, 24, 24); const dipBase = dipGeo.attributes.position.array.slice(); const dipM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const dipEdgeM = new THREE.LineBasicMaterial({ color: '#FF8A7A', transparent: true, opacity: 0 }); const dipMesh = add(new THREE.Mesh(dipGeo, dipM)); dipMesh.rotation.x = -Math.PI / 2; dipMesh.renderOrder = 4;
  const dipWire = new THREE.LineSegments(new THREE.WireframeGeometry(dipGeo), dipEdgeM); dipMesh.add(dipWire); let dipKey = '';
  const dip = { set(a = 0, k = 0, x = 15, y = 20, z = ZS - PT - 0.1) { dipMesh.visible = a > 0.01; dipM.opacity = 0.22 * clamp(a); dipEdgeM.opacity = 0.5 * clamp(a); dipMesh.position.copy(P(x, y, z));
    const key = Math.round(k * 50) + ''; if (key !== dipKey) { dipKey = key; const arr = dipGeo.attributes.position.array; for (let v = 0; v < arr.length; v += 3) { const bx = dipBase[v] / 6, by = dipBase[v + 1] / 6; arr[v + 2] = -1.2 * k * Math.max(0, Math.cos(bx * Math.PI / 2) * Math.cos(by * Math.PI / 2)); }
      dipGeo.attributes.position.needsUpdate = true; dipWire.geometry.dispose(); dipWire.geometry = new THREE.WireframeGeometry(dipGeo); } } };
  R(() => dip.set(0));

  // ---- 3D boards on stands in the front yard (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset); they rise out of the tile
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0.004)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g, w, h, legs,
      set(p, ux = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const header = (x, w, s, col = NAVYINK, hgt = 110) => { x.fillStyle = PAPER; x.fillRect(0, 0, 4000, 4000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
  const tickAt = (x, cx, cy, s = 1, col = TEAL) => { x.strokeStyle = col; x.lineWidth = 11 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 16 * s, cy); x.lineTo(cx - 4 * s, cy + 14 * s); x.lineTo(cx + 20 * s, cy - 18 * s); x.stroke(); };
  const rows = (x, w, h, list, n, y0 = 190, dy = 86, fs = 52) => list.forEach((s, i) => { const y = y0 + i * dy; x.strokeStyle = INKG; x.lineWidth = 5; x.strokeRect(46, y - 26, 52, 52); const on = clamp(n - i);
    if (on > 0) tickAt(x, 72, y, 1); x.fillStyle = on > 0 ? '#1B2A3C' : GREYL; corm(x, fs); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 124, y + 2); });
  // drawing: a slab section with a blank cover tag — "[cover: as your drawing says]"
  const drawing = board(21.5, 2.0, -0.12, 6.6, 4.4, 5.2, (x, w, h, hl = 0) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5D8A'; inter(x, 34); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('SLAB · AS DRAWN', 40, 56);
    x.lineWidth = 6; x.strokeRect(w * 0.08, h * 0.3, w * 0.84, h * 0.22); x.fillStyle = '#2F5D8A'; for (let i = 0; i < 11; i++) { x.beginPath(); x.arc(w * 0.12 + i * w * 0.076, h * 0.46, 7, 0, 7); x.fill(); }
    x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.1, h * 0.36); x.lineTo(w * 0.9, h * 0.36); x.stroke();
    x.fillStyle = hl > 0.02 ? `rgba(239,75,6,${0.15 + 0.2 * hl})` : 'rgba(47,93,138,0.08)'; x.fillRect(w * 0.12, h * 0.6, w * 0.76, h * 0.26); x.strokeStyle = hl > 0.02 ? ORANGE : '#2F5D8A'; x.lineWidth = 5; x.strokeRect(w * 0.12, h * 0.6, w * 0.76, h * 0.26);
    x.fillStyle = hl > 0.02 ? '#B23A05' : '#2F5D8A'; x.font = 'italic 700 50px Cormorant, Georgia'; x.textAlign = 'center'; x.fillText('[cover: as your drawing says]', w / 2, h * 0.73 + 2); });
  drawing.redraw('d0', 0);
  // plan sheet with points (orange dots; one red → teal)
  const DOTS = [[0.26, 0.62], [0.26, 0.3], [0.5, 0.45], [0.7, 0.66], [0.43, 0.2]];
  const plan = board(8.6, 2.0, 0.12, 6.6, 4.4, 5.2, (x, w, h, n = 5, miss = 0) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5D8A'; inter(x, 32); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('POINTS · ROOM BY ROOM', 40, 52);
    const L = w * 0.1, T0 = h * 0.14, RW = w * 0.8, RH = h * 0.78; x.lineWidth = 7; x.strokeRect(L, T0, RW, RH); x.lineWidth = 4; x.beginPath(); x.moveTo(L + RW * 0.42, T0); x.lineTo(L + RW * 0.42, T0 + RH); x.moveTo(L, T0 + RH * 0.5); x.lineTo(L + RW * 0.42, T0 + RH * 0.5);
    x.moveTo(L + RW * 0.42, T0 + RH * 0.62); x.lineTo(L + RW, T0 + RH * 0.62); x.stroke(); x.setLineDash([12, 8]); x.strokeRect(L + RW * 0.68, T0 + RH * 0.06, RW * 0.26, RH * 0.38); x.setLineDash([]);
    DOTS.forEach(([u, v], i) => { const cx = w * u, cy = h * v; const bad = i === 4 && miss > 0 && miss < 2, ok = i === 4 && miss >= 2; x.fillStyle = bad ? RED : ok ? TEAL : ORANGE; if (i === 4 || i < n) { x.beginPath(); x.arc(cx, cy, bad ? 26 : 20, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 4; x.stroke(); } }); });
  plan.redraw('p5', 5, 0);
  // pour-day readiness list
  const READY = ['material', 'workers', 'mixer', 'backup machine', 'water'];
  const ready = board(21.5, 2.0, -0.12, 6.0, 6.0, 4.0, (x, w, h, n = 0) => { header(x, w, 'THE DAY BEFORE', NAVYINK, 116); rows(x, w, h, READY, n, 200, 96, 56); });
  ready.redraw('r0', 0);
  // cube label card on the stand
  const label = board(14.6, 2.6, -0.2, 3.6, 1.6, 2.0, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5F92'; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#2F5F92'; x.font = 'italic 700 44px Cormorant, Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('[date · part of house]', w / 2, h / 2 + 2); });
  label.redraw('l');
  // curing calendar: blank day grid, ticks, "[days: ask your engineer]"
  const calendar = board(8.2, 2.0, 0.14, 6.0, 5.0, 5.0, (x, w, h, k = 0) => { header(x, w, 'CURING', '#2F5F92'); const gx = 30, gy = 140, cw = (w - 60) / 7, chh = (h - 250) / 3;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const i = r * 7 + c, on = i < k * 21; x.fillStyle = on ? 'rgba(43,179,168,0.2)' : '#EDE3D6'; x.fillRect(gx + c * cw + 4, gy + r * chh + 4, cw - 8, chh - 8);
      if (on) tickAt(x, gx + c * cw + cw / 2, gy + r * chh + chh / 2, 0.8); }
    x.fillStyle = INKG; corm(x, 48); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('[days: ask your engineer]', w / 2, h - 56); });
  calendar.redraw('c0', 0);
  const who = board(15.0, 1.6, 0, 4.6, 2.4, 5.0, (x, w, h, k = 0) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = NAVYINK; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#1B2A3C'; corm(x, 64); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('who waters it?', 40, h / 2); x.strokeStyle = INKG; x.lineWidth = 5; x.strokeRect(w - 110, h / 2 - 30, 60, 60); if (k > 0) tickAt(x, w - 80, h / 2, 1.1); });
  who.redraw('w0', 0);
  const written = board(21.8, 2.0, -0.14, 6.0, 3.0, 5.0, (x, w, h, k = 0) => { header(x, w, 'PROPS · IN WRITING', NAVYINK, 100); x.fillStyle = '#2F5F92'; x.font = 'italic 700 50px Cormorant, Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('[when and in what order:', w / 2, h * 0.52); x.fillText('your engineer]', w / 2, h * 0.76); if (k > 0) { x.strokeStyle = '#2F5F92'; x.lineWidth = 4; x.beginPath(); x.moveTo(w * 0.6, h * 0.92); x.bezierCurveTo(w * 0.68, h * 0.84, w * 0.74, h * 0.98, w * 0.6 + w * 0.3 * clamp(k), h * 0.9); x.stroke(); } });
  written.redraw('x0', 0);
  const CLOSE = ['shuttering and props', 'cover blocks', 'conduits and sleeves', 'no stopping halfway', 'curing plan'];
  const closeList = board(15, 1.2, 0, 6.8, 6.0, 4.0, (x, w, h, n = 0) => { header(x, w, 'SLAB DAY CHECKS', NAVYINK, 116); rows(x, w, h, CLOSE, n, 200, 96, 54); });
  closeList.redraw('k0', 0);

  // ---- five mini markers on the front strip of the slab (prop · cover block · conduit box · cube mould · water pond)
  const mk = []; const mkAt = [[7, 9.6], [11, 9.6], [15, 9.6], [19, 9.6], [23, 9.6]];
  { const g0 = new THREE.Group(); const b0 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.7), baseM); b0.position.y = 0.03; g0.add(b0); const t0 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 10), propM); t0.position.y = 0.86; t0.castShadow = true; g0.add(t0);
    const h0 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.55), baseM); h0.position.y = 1.69; g0.add(h0); mk.push(g0);
    const g1 = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), std('#CFC8BC', { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.2 })); c1.position.y = 0.28; c1.castShadow = true; g1.add(c1); mk.push(g1);
    const g2 = new THREE.Group(); const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.34, 18), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.2 })); c2.position.y = 0.17; c2.castShadow = true; g2.add(c2);
    const p2 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 8, 20, Math.PI), c2.material); p2.position.set(0.5, 0.34, 0); g2.add(p2); mk.push(g2);
    const g3 = new THREE.Group(); const c3 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), std('#3E4756', { metalness: 0.4, roughness: 0.5 })); c3.position.y = 0.31; c3.castShadow = true; g3.add(c3);
    const f3 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.5), std('#8F8B85')); f3.position.y = 0.64; g3.add(f3); mk.push(g3);
    const g4 = new THREE.Group(); const c4 = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.24, 1.0, 2, 0.05), std('#B9B2A6')); c4.position.y = 0.12; c4.castShadow = true; g4.add(c4);
    const w4 = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.76), std('#6FB7E0', { roughness: 0.1, emissive: new THREE.Color('#2E7FB8'), emissiveIntensity: 0.35 })); w4.rotation.x = -Math.PI / 2; w4.position.y = 0.2; g4.add(w4); mk.push(g4); }
  mk.forEach((g, i) => { g.position.copy(P(mkAt[i][0], mkAt[i][1], ZC + 0.004)); add(g); });
  const markers = { at: mkAt.map(([x, y]) => [x, y, ZC + 2.6]), set(p, z = ZC) { mk.forEach((g, i) => { const k = backOut(prog(p, i * 0.15, i * 0.15 + 0.4)); g.visible = k > 0.01; g.scale.setScalar(3.0 * Math.max(0.001, k)); g.position.y = z + 0.004; }); } };
  R(() => markers.set(0));

  // free-camera poses (inside the ground floor, looking up at the underside)
  const freeUnder = { pos: P(15, 7.0, 3.4), look: P(15, 21, 10.2), fov: 58 };
  const cams = {
    wide: { s: 15.5, yaw: -0.42, pitch: 0.95, tx: 1060, ty: 600, fx: 15, fy: 19, fz: 7 },
    top: { s: 24, yaw: -0.2, pitch: 0.82, tx: 1100, ty: 600, fx: 15, fy: 21, fz: ZS },
    front: { s: 22, yaw: -0.15, pitch: 1.28, tx: 1080, ty: 560, fx: 15, fy: 12, fz: 7 },
    corner: { s: 90, yaw: 0.2, pitch: 0.86, tx: 1100, ty: 620, fx: 4.8, fy: 10.2, fz: ZS + 0.2 },
    meshc: { s: 46, yaw: -0.3, pitch: 0.9, tx: 1120, ty: 580, fx: 12, fy: 17, fz: ZS },
    edge: { s: 44, yaw: -0.25, pitch: 1.0, tx: 1120, ty: 600, fx: 10, fy: 11, fz: ZS + 0.5 },
    opening: { s: 40, yaw: 0.25, pitch: 0.9, tx: 1120, ty: 600, fx: 20, fy: 24, fz: ZS },
    yard: { s: 30, yaw: -0.1, pitch: 1.2, tx: 1080, ty: 560, fx: 15, fy: 4, fz: 6 },
    mixer: { s: 44, yaw: -0.35, pitch: 1.15, tx: 1120, ty: 600, fx: 8.5, fy: 3.5, fz: 3.5 } };
  const S = { root, W, Z0, ZS, ZC, ZP, OPEN, cams, freeUnder, shell, underLight, plates, edges, props, level, mesh, covers: coverSet, topBars, chairs: chairSet, planks: plankSet, feet, conduits, sleeves, opening, cut,
    concrete, wave, cracks, mixer, hose, cubes, bubbles, ponds, sacks: sackSet, sun, dip, drawing, plan, ready, label, calendar, who, written, closeList, markers, P,
    reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
