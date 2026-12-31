// Y20 cracks kit (How to fix wall cracks — types and causes). A plastered wall section standing on the 30×40 tile: a 24 ft front wall with two short
// return walls, plinth, roof slab on top, a window and a door opening (with real reveals = wall thickness), a concrete column inside the wall (revealed by
// sliding the plaster skin away), and crack decals drawn on canvas textures that grow with p: hairline spider-web, diagonal from the window corner
// (wider at one end), long horizontal under the slab, the vertical column-to-brick joint line, a few fine "new plaster" lines. Plus 3D props: teal filler,
// paint roller + fresh paint band, small sample panels (the three types), a calendar board, cause arrows (3D shaft + head), a sun, a wet patch, a load
// stack on the slab, a tree with roots, a sinking-soil arrow, a mesh strip, a pencil + marks + date, a phone frame (no logo), a checklist board and an
// orange safety helmet ("engineer first"). No crack widths, sizes, costs, product names or numbers anywhere.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like agent.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — decals sit ≥ 0.05 ft proud and use polygonOffset; overlapping boxes are offset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
// seeded jagged polyline through key points (plan units)
function jag(keys, seed, step = 0.35, amp = 0.12) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const out = [keys[0]]; for (let i = 1; i < keys.length; i++) { const [ax, ay] = keys[i - 1], [bx, by] = keys[i]; const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step)); const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, o = k === n ? 0 : r() * amp * 2; out.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } } return out; }

// A crack decal on a vertical face: a transparent plane (w × h ft) whose canvas is redrawn when (p, look) changes. paths: arrays of [u, v] in ft from the
// plane's bottom-left; each path has w0 → w1 widths (px at 100 px/ft) and a start delay d (0..1 of p). Grows along each path with p.
function crackDecal(parent, cx, y, cz, w, h, paths, o = {}) {
  const PX = o.px || 100, cw = Math.min(2048, Math.round(w * PX)), chh = Math.min(2048, Math.round(h * PX)); const sx = cw / w, sy = chh / h;
  const { c, x, t } = canvasTex(cw, chh); const m = new THREE.MeshBasicMaterial(decal({ map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: o.po || -6, polygonOffsetUnits: o.po || -6 }));
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.copy(P(cx, y, cz)); if (o.rotY) me.rotation.y = o.rotY; me.renderOrder = o.ro || 2; parent.add(me);
  const lens = paths.map((pp) => { let L = 0; for (let i = 1; i < pp.pts.length; i++) L += Math.hypot(pp.pts[i][0] - pp.pts[i - 1][0], pp.pts[i][1] - pp.pts[i - 1][1]); return L; });
  let key = '';
  const obj = { mesh: me, set(p, color = o.color || '#2E1D14', alpha = 1, wmul = 1) { p = clamp(p); me.visible = p > 0.002 && alpha > 0.01; if (!me.visible) return; m.opacity = clamp(alpha);
    const k = Math.round(p * 120) + '|' + color + '|' + Math.round(wmul * 50); if (k === key) return; key = k; x.clearRect(0, 0, cw, chh); x.lineCap = 'round'; x.lineJoin = 'round';
    paths.forEach((pp, j) => { const d = pp.d || 0, q = clamp((p - d) / Math.max(0.05, 1 - d)); if (q <= 0) return; const pts = pp.pts, L = lens[j] * q; let acc = 0;
      const halo = o.halo !== false; for (let pass = halo ? 0 : 1; pass < 2; pass++) { acc = 0;
        for (let i = 1; i < pts.length && acc < L; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const sl = Math.hypot(bx - ax, by - ay); const f = Math.min(1, (L - acc) / sl);
          const u = (acc + sl * f * 0.5) / lens[j]; const wpx = ((pp.w0 ?? 4) + ((pp.w1 ?? pp.w0 ?? 4) - (pp.w0 ?? 4)) * u) * wmul;
          x.strokeStyle = pass === 0 ? 'rgba(255,250,240,0.55)' : color; x.lineWidth = pass === 0 ? wpx + 3 : wpx;
          x.beginPath(); x.moveTo(ax * sx, chh - ay * sy); x.lineTo((ax + (bx - ax) * f) * sx, chh - (ay + (by - ay) * f) * sy); x.stroke(); acc += sl; } } });
    t.needsUpdate = true; } };
  obj.set(0); return obj;
}

export function buildCracks(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  // ---- materials (3D colours chosen for the navy stage: cream plaster, sand concrete, warm brick; orange / teal / red accents)
  const plasterM = std('#F1E4D0', { roughness: 0.9 }), skinM = std('#EFE0CA', { roughness: 0.92 }), concM = std('#BDB4A6', { roughness: 0.85 }), slabM = std('#D9CDBB', { roughness: 0.85 });
  const plinthM = std('#C9A887', { roughness: 0.9 }), frameM = std('#8A5A3A', { roughness: 0.6 }), glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 });
  const brickTex = canvasTex(512, 512, (x) => { x.fillStyle = '#E6CDB0'; x.fillRect(0, 0, 512, 512); for (let r = 0; r < 16; r++) for (let k = -1; k < 5; k++) { const ox = (r % 2) * 64;
    x.fillStyle = ['#B8643E', '#AD5B36', '#C06E46', '#A8583A'][(r * 7 + k * 3 + 16) % 4]; x.fillRect(k * 128 + ox + 4, r * 32 + 4, 120, 24); } }).t;
  brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping; brickTex.repeat.set(1.25, 2.5); const brickM = std('#FFFFFF', { map: brickTex, roughness: 0.9 });

  // ---- wall geometry (plan feet). Front wall x 3..27 at y 19.6..20.6 (plaster skin 19.6..19.75), returns back to y 26; plinth z 0..0.6; wall to z 10.6; slab 10.6..11.4
  const X0 = 3, X1 = 27, YF = 19.6, YS = 19.75, YB = 20.6, ZB = 0.6, ZT = 10.6, ZS = 11.4, YR = 26;
  const WIN = { x0: 5.5, x1: 9.5, z0: 4.2, z1: 8.0 }, DOOR = { x0: 22, x1: 25, z1: 7.6 }, COL = { x0: 18.2, x1: 19.6 }, JZ = { x0: 16.6, x1: 21.6 };
  const wallG = add(new THREE.Group());
  box(wallG, X0 - 0.6, X1 + 0.6, YF - 0.9, YR + 0.6, 0, ZB, plinthM);                     // plinth / floor
  // core (behind the skin): split around the openings; the joint zone core is brick + the concrete column
  const core = (x0, x1, z0, z1, m = plasterM) => box(wallG, x0, x1, YS + 0.002, YB, z0, z1, m);
  core(X0, WIN.x0, ZB, ZT); core(WIN.x1, JZ.x0, ZB, ZT); core(WIN.x0, WIN.x1, ZB, WIN.z0); core(WIN.x0, WIN.x1, WIN.z1, ZT);
  core(JZ.x0, COL.x0, ZB, ZT, brickM); core(COL.x0, COL.x1, ZB, ZT, concM); core(COL.x1, JZ.x1, ZB, ZT, brickM);
  core(JZ.x1, DOOR.x0, ZB, ZT); core(DOOR.x1, X1, ZB, ZT); core(DOOR.x0, DOOR.x1, DOOR.z1, ZT);
  // plaster skin (front 0.15 ft) — same split; the joint-zone piece slides down (reveal) with joint.reveal(p)
  const skin = (x0, x1, z0, z1) => box(wallG, x0, x1, YF, YS, z0, z1, skinM);
  skin(X0, WIN.x0, ZB, ZT); skin(WIN.x1, JZ.x0, ZB, ZT); skin(WIN.x0, WIN.x1, ZB, WIN.z0); skin(WIN.x0, WIN.x1, WIN.z1, ZT); skin(JZ.x1, DOOR.x0, ZB, ZT); skin(DOOR.x1, X1, ZB, ZT); skin(DOOR.x0, DOOR.x1, DOOR.z1, ZT);
  const jointSkinG = new THREE.Group(); wallG.add(jointSkinG); box(jointSkinG, JZ.x0 + 0.004, JZ.x1 - 0.004, YF + 0.004, YS, ZB, ZT, skinM);
  // returns + slab
  box(wallG, X0 - 0.002, X0 + 1.0, YB + 0.002, YR, ZB, ZT, plasterM); box(wallG, X1 - 1.0, X1 + 0.002, YB + 0.002, YR, ZB, ZT, plasterM);
  box(wallG, X0 - 0.5, X1 + 0.5, YF - 0.25, YR + 0.5, ZT + 0.003, ZS, slabM);
  // window: frame (inside the reveal, set back), glass, sill; door: frame + leaf (leaf can tilt: "sticking")
  const fr = (x0, x1, z0, z1) => box(wallG, x0, x1, 20.0, 20.25, z0, z1, frameM);
  fr(WIN.x0, WIN.x1, WIN.z0, WIN.z0 + 0.25); fr(WIN.x0, WIN.x1, WIN.z1 - 0.25, WIN.z1); fr(WIN.x0, WIN.x0 + 0.25, WIN.z0, WIN.z1); fr(WIN.x1 - 0.25, WIN.x1, WIN.z0, WIN.z1); fr((WIN.x0 + WIN.x1) / 2 - 0.1, (WIN.x0 + WIN.x1) / 2 + 0.1, WIN.z0, WIN.z1);
  box(wallG, WIN.x0 + 0.25, WIN.x1 - 0.25, 20.1, 20.16, WIN.z0 + 0.25, WIN.z1 - 0.25, glassM, false);
  box(wallG, WIN.x0 - 0.3, WIN.x1 + 0.3, YF - 0.35, YS + 0.3, WIN.z0 - 0.22, WIN.z0 + 0.003, slabM);
  fr(DOOR.x0, DOOR.x0 + 0.25, ZB, DOOR.z1); fr(DOOR.x1 - 0.25, DOOR.x1, ZB, DOOR.z1); fr(DOOR.x0, DOOR.x1, DOOR.z1 - 0.25, DOOR.z1);
  const leafPivot = new THREE.Group(); leafPivot.position.copy(P(DOOR.x0 + 0.25, 20.12, ZB + 0.05)); wallG.add(leafPivot);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(DOOR.x1 - DOOR.x0 - 0.55, DOOR.z1 - ZB - 0.35, 0.16), std('#A8744E', { roughness: 0.6 })); leaf.position.set((DOOR.x1 - DOOR.x0 - 0.55) / 2, (DOOR.z1 - ZB - 0.35) / 2, 0); leaf.castShadow = true; leafPivot.add(leaf);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), std('#D9B87A', { metalness: 0.5, roughness: 0.35 })); knob.position.set(DOOR.x1 - DOOR.x0 - 1.0, 3.2, 0.16); leafPivot.add(knob);
  const door = { center: [(DOOR.x0 + DOOR.x1) / 2, YF, 4], tilt(a) { leafPivot.rotation.z = -0.05 * clamp(a); } }; R(() => door.tilt(0));
  // the wall group can rise (opening)
  const wall = { set(p) { p = clamp(p); wallG.visible = p > 0.01; wallG.scale.set(1, Math.max(0.001, ease(p)), 1); } }; R(() => wall.set(1));

  // ---- crack decals on the front face (y = YF − 0.06)
  const YD = YF - 0.06;
  // hairline spider-web centred at (13.2, 5.6) on a 3.2 × 3.2 panel
  const webPaths = (() => { const c = [1.6, 1.6], arms = [[3.05, 2.2], [2.9, 0.4], [0.2, 2.8], [0.25, 0.5], [1.7, 3.1], [1.2, 0.1]]; const ps = arms.map((a, i) => ({ pts: jag([c, [(c[0] + a[0]) / 2 + 0.1 * (i % 2 ? 1 : -1), (c[1] + a[1]) / 2], a], 11 + i * 7, 0.18, 0.07), w0: 4.5, w1: 2, d: i * 0.06 }));
    ps.push({ pts: jag([[2.2, 2.0], [2.6, 1.3], [2.2, 0.9]], 91, 0.15, 0.05), w0: 2.5, w1: 1.5, d: 0.45 }, { pts: jag([[0.9, 2.2], [0.6, 1.5], [1.0, 0.9]], 97, 0.15, 0.05), w0: 2.5, w1: 1.5, d: 0.5 }); return ps; })();
  const hairline = crackDecal(root, 13.2, YD, 5.6, 3.2, 3.2, webPaths); const HAIR = [13.2, YF, 5.6];
  const hairFill = crackDecal(root, 13.2, YD - 0.015, 5.6, 3.2, 3.2, webPaths.map((q) => Object.assign({}, q, { w0: (q.w0 || 4) + 5, w1: (q.w1 || 4) + 5 })), { po: -8, ro: 3, halo: false });
  // diagonal from the window's top-right corner, wider at the start
  const diagPts = jag([[0.05, 0.05], [1.4, 0.9], [2.6, 1.55], [3.5, 2.15]], 23, 0.22, 0.09);
  const diagonal = crackDecal(root, WIN.x1 + 1.8, YD, WIN.z1 + 1.1, 3.6, 2.2, [{ pts: diagPts, w0: 11, w1: 3 }, { pts: jag([[1.4, 0.9], [1.9, 0.6], [2.3, 0.55]], 29, 0.15, 0.05), w0: 3, w1: 1.5, d: 0.5 }]);
  const DIAG = { a: [WIN.x1 + 0.05, YF, WIN.z1 + 0.05], b: [WIN.x1 + 3.5, YF, WIN.z1 + 2.15], mid: [WIN.x1 + 1.6, YF, WIN.z1 + 1.0] };
  // the "past the mark" extension (drawn in orange in ch5) — continues the diagonal beyond its end
  const diagExt = crackDecal(root, WIN.x1 + 4.05, YD - 0.01, WIN.z1 + 2.45, 1.4, 1.0, [{ pts: jag([[0.15, 0.05], [0.7, 0.45], [1.3, 0.8]], 41, 0.15, 0.06), w0: 5, w1: 2.5 }], { po: -8, ro: 3 });
  // horizontal under the slab, long
  const horizontal = crackDecal(root, 10.5, YD, ZT - 1.1, 14.6, 0.6, [{ pts: jag([[0.1, 0.32], [4, 0.28], [8, 0.36], [11.5, 0.27], [14.5, 0.31]], 53, 0.3, 0.06), w0: 10, w1: 7 }], { px: 100 });
  // vertical joint line where the brick meets the column (left face of the column) — straight
  const joint = crackDecal(root, COL.x0, YD, (ZB + ZT) / 2, 0.6, ZT - ZB, [{ pts: jag([[0.3, 0.1], [0.3, ZT - ZB - 0.1]], 61, 0.4, 0.025), w0: 5, w1: 5 }]);
  // a few fine "new plaster" lines spread on the left wall
  const fine = crackDecal(root, 4.6, YD, 2.6, 1.8, 3.2, [{ pts: jag([[0.4, 0.3], [0.7, 1.4], [0.5, 2.6]], 71, 0.2, 0.05), w0: 2.5, w1: 1.5 }, { pts: jag([[1.2, 2.9], [1.5, 2.2]], 73, 0.15, 0.04), w0: 2, w1: 1.5, d: 0.3 }]);
  const fine2 = crackDecal(root, 15.6, YD, 2.2, 1.6, 2.4, [{ pts: jag([[0.2, 0.2], [0.8, 1.0], [1.4, 1.3]], 79, 0.2, 0.05), w0: 2.5, w1: 1.5 }]);
  const fine3 = crackDecal(root, 26.0, YD, 6.2, 1.4, 2.6, [{ pts: jag([[0.6, 0.2], [0.4, 1.3], [0.8, 2.4]], 83, 0.2, 0.05), w0: 2.5, w1: 1.5 }]);
  const newLines = { set(p, a = 1) { fine.set(prog(p, 0, 0.5), undefined, a); fine2.set(prog(p, 0.25, 0.75), undefined, a); fine3.set(prog(p, 0.5, 1), undefined, a); } };
  // a "filled then came back" crack (the horizontal piece left of the joint reused as a separate short decal): teal fill, then red return
  const backPaths = [{ pts: jag([[0.1, 0.5], [1.2, 0.62], [2.4, 0.45], [3.4, 0.55]], 101, 0.2, 0.06), w0: 6, w1: 4 }];
  const backFill = crackDecal(root, 14.0, YD - 0.01, 2.0, 3.6, 1.0, backPaths.map((q) => Object.assign({}, q, { w0: 14, w1: 12 })), { po: -7, halo: false });
  const backRed = crackDecal(root, 14.0, YD - 0.03, 2.0, 3.6, 1.0, backPaths.map((q) => Object.assign({}, q, { w0: 10, w1: 8 })), { po: -9, ro: 4 });
  const comeback = { at: [14.0, YF, 2.0], set(fill, red) { backFill.set(fill, '#D8E9E4', 1); backRed.set(red, RED); } };
  R(() => { hairline.set(0); hairFill.set(0); diagonal.set(0); diagExt.set(0); horizontal.set(0); joint.set(0); newLines.set(0); comeback.set(0, 0); });

  // ---- fresh paint band (rolls up over the hairline) + paint roller
  const paintC = canvasTex(256, 256, (x) => { const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(250,244,232,0.98)'); g.addColorStop(0.5, 'rgba(255,250,240,1)'); g.addColorStop(1, 'rgba(250,244,232,0.98)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const paintM = new THREE.MeshStandardMaterial(decal({ map: paintC.t, roughness: 0.55, transparent: true, polygonOffsetFactor: -10, polygonOffsetUnits: -10 }));
  const paint = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), paintM)); paint.renderOrder = 5;
  const rollerG = add(new THREE.Group()); { const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.4, 20), std('#F6EFE4', { roughness: 0.95 })); rm.rotation.z = Math.PI / 2; rm.castShadow = true; rollerG.add(rm);
    const hm = std('#4A6E9A', { roughness: 0.5 }); const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.05), hm); yoke.position.set(1.75, 0, 0.5); rollerG.add(yoke); const ax = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.08), hm); ax.position.set(1.75, 0, 0); rollerG.add(ax);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 3.2, 12), hm); h.position.set(1.75, -1.5, 1.05); h.rotation.x = 0.25; h.castShadow = true; rollerG.add(h); }
  const roller = { pos: () => { const v = rollerG.position; return [v.x, -v.z, v.y]; },
    set(a, z = 5, x = 13.2) { a = clamp(a); rollerG.visible = a > 0.01; rollerG.position.copy(P(x, YF - 0.4, z)); rollerG.scale.setScalar(Math.max(0.001, backOut(a))); rollerG.children[0].rotation.x = z * 1.6; },
    paint(p, x = 13.2, z0 = 3.7, w = 3.6) { p = clamp(p); paint.visible = p > 0.01; const h = Math.max(0.01, 3.9 * p); paint.scale.set(w, h, 1); paint.position.copy(P(x, YF - 0.08, z0 + h / 2)); } };
  R(() => { roller.set(0); roller.paint(0); });
  // teal filler knife (a flat blade on a handle) that runs over the web while the teal fill draws
  const knifeG = add(new THREE.Group()); { const bl = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.05), std('#C9D6E6', { metalness: 0.6, roughness: 0.3 })); knifeG.add(bl);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.4, 0.24), std(TEAL, { roughness: 0.5 })); hd.position.set(0.15, -0.95, 0.25); hd.rotation.x = 0.4; hd.castShadow = true; knifeG.add(hd); }
  const filler = { set(p, a = 1) { p = clamp(p); hairFill.set(p, TEAL, a); const k = clamp(a) * (p > 0.001 && p < 0.999 ? 1 : 0); knifeG.visible = k > 0.01;
    const u = p; knifeG.position.copy(P(12.0 + 2.4 * u, YF - 0.2, 4.6 + 2.0 * Math.sin(u * Math.PI * 2.0) * 0.5 + u)); knifeG.rotation.z = 0.3; } };
  R(() => filler.set(0, 0));

  // ---- 3D boards: a thin rounded slab with a canvas face (≥ 0.05 proud, polygonOffset); rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g,
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
  // calendar board ("wait before final paint") — a day grid with no numbers
  const calendar = board(24.5, 12, -0.3, 6.0, 5.4, 1.0, (x, w, h, k = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#2F5F92'; x.fillRect(0, 0, w, 120);
    x.fillStyle = '#fff'; inter(x, 50); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CALENDAR', w / 2, 62); [w * 0.3, w * 0.7].forEach((rx) => { x.fillStyle = '#C9D6E6'; x.fillRect(rx - 8, -10, 16, 50); });
    const gx = 34, gy = 150, cw = (w - 68) / 7, chh = (h - 260) / 5; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const i = r * 7 + c, on = i < k * 35;
      x.fillStyle = on ? 'rgba(239,75,6,0.18)' : '#EDE3D6'; x.fillRect(gx + c * cw + 4, gy + r * chh + 4, cw - 8, chh - 8); if (on) { x.strokeStyle = '#EF4B06'; x.lineWidth = 5; x.beginPath(); x.moveTo(gx + c * cw + 14, gy + r * chh + 14); x.lineTo(gx + (c + 1) * cw - 14, gy + (r + 1) * chh - 14); x.stroke(); } }
    x.fillStyle = '#4C4A47'; inter(x, 34); x.fillText('WAIT BEFORE FINAL PAINT', w / 2, h - 52); });
  // checklist board (ch5): six call-an-engineer signs, ticks appear with n
  const CHECK = ['diagonal', 'horizontal', 'getting wider', 'right through the wall', 'keeps coming back', 'doors jam · floor sinks'];
  const checklist = board(5.5, 9.5, 0.35, 5.6, 5.4, 1.0, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 120);
    x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('CALL AN ENGINEER IF', 34, 62);
    CHECK.forEach((s, i) => { const y = 180 + i * 78; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(36, y - 24, 48, 48); const on = clamp(n - i);
      if (on > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(44, y); x.lineTo(56, y + 14); x.lineTo(80, y - 18); x.stroke(); }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; x.font = '700 50px Cormorant, Georgia'; x.fillText(s, 110, y + 2); }); });
  // three small sample panels (hairline · diagonal · horizontal) on easels at the front
  const sampleDraw = (kind) => (x, w, h) => { x.fillStyle = '#F1E4D0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2E1D14'; x.lineCap = 'round'; x.lineJoin = 'round';
    const L = (pts, lw) => { x.lineWidth = lw; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a * w, b * h) : x.moveTo(a * w, b * h))); x.stroke(); };
    if (kind === 0) { const c = [0.5, 0.48]; [[0.12, 0.2], [0.9, 0.25], [0.15, 0.85], [0.85, 0.8], [0.55, 0.1]].forEach((a, i) => L([c, [(c[0] + a[0]) / 2 + (i % 2 ? 0.04 : -0.04), (c[1] + a[1]) / 2], a], 3)); }
    if (kind === 1) { x.fillStyle = '#9CC4F0'; x.fillRect(0.08 * w, 0.55 * h, 0.3 * w, 0.32 * h); x.strokeStyle = '#8A5A3A'; x.lineWidth = 8; x.strokeRect(0.08 * w, 0.55 * h, 0.3 * w, 0.32 * h); x.strokeStyle = '#2E1D14';
      L([[0.38, 0.55], [0.5, 0.45], [0.58, 0.38], [0.7, 0.3], [0.78, 0.2], [0.9, 0.12]], 9); }
    if (kind === 2) { x.fillStyle = '#D9CDBB'; x.fillRect(0, 0, w, 0.16 * h); L([[0.05, 0.3], [0.25, 0.28], [0.45, 0.32], [0.65, 0.27], [0.85, 0.31], [0.97, 0.29]], 8); }
    x.strokeStyle = 'rgba(0,0,0,0.15)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); };
  const samples = [0, 1, 2].map((k) => board(9 + k * 6, 8.5, (1 - k) * 0.12, 3.6, 3.0, 1.6, sampleDraw(k), { frame: '#C9BBA8' }));
  samples.forEach((s, k) => s.redraw('s' + k));
  // engineer: an orange safety helmet that drops onto a small stand + an "ENGINEER FIRST" board
  const helmetG = add(new THREE.Group()); { const hm = std(ORANGE, { roughness: 0.35, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12 }); const S = 1.5, hz = 1.3;
    const hat = new THREE.Group(); hat.position.y = hz; hat.scale.setScalar(S); helmetG.add(hat);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.scale.set(1, 0.82, 1.15); dome.position.y = 0.06; dome.castShadow = true; hat.add(dome);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.07, 40), hm); brim.scale.set(1, 1, 1.18); brim.position.set(0, 0.04, 0.14); brim.castShadow = true; hat.add(brim);
    const peak = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.06, 32, 1, false, -Math.PI / 2, Math.PI), hm); peak.scale.set(1, 1, 0.7); peak.position.set(0, 0.05, 1.05); hat.add(peak);
    const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 32, Math.PI), hm); ridge.rotation.y = Math.PI / 2; ridge.scale.set(1, 0.85, 1.12); ridge.position.y = 0.06; hat.add(ridge);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.15, hz, 24), std('#5F6F86', { roughness: 0.6 })); ped.position.y = hz / 2; ped.castShadow = ped.receiveShadow = true; helmetG.add(ped); }
  const helmet = { top: [15, 11, 3.6], set(p, x = 15, y = 11) { p = clamp(p); helmetG.visible = p > 0.01; const k = ease(p); helmetG.position.copy(P(x, y, (1 - k) * 6)); helmetG.rotation.y = -0.3 + (1 - k) * 2.2; helmet.top = [x, y, 3.6]; } };
  R(() => helmet.set(0));

  // ---- 3D arrows (shaft + head), oriented from a → b (plan points); grow with p
  const arrowGeoS = new THREE.CylinderGeometry(0.16, 0.16, 1, 14), arrowGeoH = new THREE.ConeGeometry(0.42, 0.9, 18);
  function arrow(a, b, color = ORANGE) { const m = std(color, { roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.35 }); const g = add(new THREE.Group());
    const s = new THREE.Mesh(arrowGeoS, m), hd = new THREE.Mesh(arrowGeoH, m); s.castShadow = hd.castShadow = true; g.add(s, hd);
    const A = P(...a), B = P(...b), dir = B.clone().sub(A), L = dir.length(); dir.normalize(); g.position.copy(A); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const base = new THREE.Color(color), dim = new THREE.Color('#5F7EA6');
    const o = { a, b, tone(k) { m.color.copy(dim).lerp(base, clamp(k)); m.emissive.copy(dim).lerp(base, clamp(k)); }, set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, (L - 0.85) * ease(p)); s.scale.set(1, l, 1); s.position.y = l / 2; hd.position.y = l + 0.42; hd.scale.setScalar(Math.max(0.001, backOut(p))); } };
    R(() => { o.set(0); o.tone(1); }); return o; }
  // cause arrows (ch4) and pressure arrows (ch3)
  const causes = {
    curing: arrow([13.2, 13.5, 9.2], [13.2, YF - 0.4, 6.6]),
    heat: arrow([4.5, 13, 13.5], [5.2, YF - 0.5, 9.4]),
    joint: arrow([COL.x0 - 1.2, 14.5, 7.8], [COL.x0, YF - 0.4, 6.2]),
    damp: arrow([8.0, 13.5, 0.9], [8.6, YF - 0.5, 1.6]),
    soil: arrow([16, 17.4, 2.2], [16, 18.8, -1.4]),
    load: arrow([22.5, 23, 17.5], [22.5, 23, ZS + 2.3]),
    roots: arrow([28.6, 15.2, 0.7], [26.6, 18.2, 0.5]) };
  const pressure = [arrow([7, 13.2, 2.2], [7, YF - 0.4, 2.2], RED), arrow([13, 13.2, 2.2], [13, YF - 0.4, 2.2], RED), arrow([10, 21, ZS + 4.4], [10, 21, ZS + 0.4], RED), arrow([16, 21, ZS + 4.4], [16, 21, ZS + 0.4], RED)];
  const stuck = arrow([DOOR.x1 + 2.2, YF - 1.6, 5.2], [DOOR.x1 - 0.4, YF - 0.6, 5.2], RED);
  // sun (emissive sphere + ray cones), wet patch, load stack on the slab, tree + roots
  const sunG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FFC044', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), sm));
    for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 8), sm); const a = i / 10 * Math.PI * 2; c.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0); c.rotation.z = a - Math.PI / 2; sunG.add(c); } }
  const sun = { pos: [3.6, 13, 15.2], set(p) { p = clamp(p); sunG.visible = p > 0.01; sunG.position.copy(P(3.6, 13, 15.2)); sunG.scale.setScalar(Math.max(0.001, backOut(p))); sunG.rotation.z = p * 0.6; } }; R(() => sun.set(0));
  const wetC = canvasTex(512, 256, (x) => { const g = x.createRadialGradient(256, 256, 20, 256, 256, 250); g.addColorStop(0, 'rgba(70,95,120,0.75)'); g.addColorStop(0.7, 'rgba(90,110,130,0.45)'); g.addColorStop(1, 'rgba(90,110,130,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 256); });
  const wetM = new THREE.MeshBasicMaterial(decal({ map: wetC.t, transparent: true, depthWrite: false, opacity: 0, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  const wet = add(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), wetM)); wet.position.copy(P(8.6, YF - 0.055, ZB + 1.05));
  const damp = { at: [8.6, YF, 1.6], set(a) { wet.visible = a > 0.01; wetM.opacity = clamp(a); } }; R(() => damp.set(0));
  const loadG = add(new THREE.Group()); const loadBoxes = [[0, 0, 0], [1.9, 0.2, 0], [0.9, 0.1, 1.2], [0.2, 1.4, 0], [1.6, 1.5, 0.0]].map(([dx, dy, dz], i) => { const m = new THREE.Mesh(new RoundedBoxGeometry(1.7, 1.2, 1.2, 3, 0.1), std(['#8FA3BC', '#7C92AE', '#9DB0C6'][i % 3], { roughness: 0.7 })); m.position.set(dx, dz + 0.6, -dy); m.castShadow = true; loadG.add(m); return m; });
  const load = { top: [22.5, 23, ZS + 3], set(p) { p = clamp(p); loadG.position.copy(P(21.6, 22.3, ZS + 0.004)); loadBoxes.forEach((m, i) => { const k = backOut(prog(p, i * 0.15, i * 0.15 + 0.4)); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.001, k)); }); } }; R(() => load.set(0));
  const treeG = add(new THREE.Group()); treeG.position.copy(P(28.8, 13.5, 0)); { const tm = std('#6B4A34', { roughness: 0.9 }); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 6, 12), tm); tr.position.y = 3; tr.castShadow = true; treeG.add(tr);
    const lm = std('#5E8A50', { roughness: 0.85 }); [[0, 7.2, 0, 2.4], [1.1, 6.4, 0.5, 1.6], [-1.0, 6.6, -0.4, 1.7], [0.2, 8.4, 0.2, 1.5]].forEach(([dx, dy, dz, r]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lm); s.position.set(dx, dy, dz); s.castShadow = true; treeG.add(s); }); }
  const rootM = std('#7A5236', { roughness: 0.9 }); const rootMeshes = [[[0, 0], [-1.6, -2.2], [-2.3, -4.6]], [[0, 0], [-0.6, -2.6], [-0.9, -5.2]], [[0, 0], [-2.4, -1.0], [-3.6, -2.6]]].map((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([dx, dy]) => new THREE.Vector3(dx, 0.08, -dy)).map((v) => v.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0))); const me = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.13, 6, false), rootM); me.castShadow = true; treeG.add(me); return me; });
  const tree = { top: [28.8, 13.5, 9.5], roots: [26.8, 17, 0.4], set(p, r = 0) { p = clamp(p); treeG.visible = p > 0.01; treeG.scale.setScalar(Math.max(0.001, backOut(p))); rootMeshes.forEach((m) => { m.visible = r > 0.01; m.scale.set(1, 1, Math.max(0.001, clamp(r))); }); } };
  R(() => tree.set(0, 0));

  // ---- column joint: skin slides down (reveal), teal mesh strip, fresh plaster comes back
  const meshC = canvasTex(256, 512, (x) => { x.clearRect(0, 0, 256, 512); x.strokeStyle = 'rgba(43,179,168,0.95)'; x.lineWidth = 5; for (let i = -512; i < 512; i += 34) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 512, 512); x.stroke(); x.beginPath(); x.moveTo(i + 512, 0); x.lineTo(i, 512); x.stroke(); }
    x.strokeStyle = 'rgba(43,179,168,1)'; x.lineWidth = 10; x.strokeRect(5, 5, 246, 502); });
  const meshM = new THREE.MeshBasicMaterial(decal({ map: meshC.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const meshStrip = add(new THREE.Mesh(new THREE.PlaneGeometry(2.4, ZT - ZB - 0.4), meshM)); meshStrip.renderOrder = 3;
  const jointObj = { at: [COL.x0, YF, 5.6], col: [(COL.x0 + COL.x1) / 2, YF, 5.6],
    line(p, color, a = 1) { joint.set(p, color, a); },
    reveal(p) { p = clamp(p); const k = ease(p); jointSkinG.visible = k < 0.995; jointSkinG.position.set(0, -(ZT - ZB) * k, 0.35 * Math.sin(Math.PI * Math.min(1, k * 1.4))); },
    mesh(p, a = 1) { p = clamp(p); meshStrip.visible = p > 0.01 && a > 0.01; meshM.opacity = clamp(a); const h = (ZT - ZB - 0.4) * ease(p); meshStrip.scale.set(1, Math.max(0.001, h / (ZT - ZB - 0.4)), 1); meshStrip.position.copy(P(COL.x0, YS - 0.07 - (1 - 0) * 0.0, ZB + 0.2 + h / 2)); } };
  // when the skin is back (reveal 0) the mesh must sit in front of the skin face, slightly transparent ("under the plaster" shown as a ghost)
  jointObj.meshFront = (a) => { meshStrip.position.z = -(YF - 0.07); meshM.opacity = clamp(a); };
  R(() => { jointObj.reveal(0); jointObj.mesh(0); });

  // ---- pencil + marks + date (on the diagonal's two ends) and a phone frame (no logo)
  const pencilG = add(new THREE.Group()); { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 6), std('#E8D9A8', { roughness: 0.6 })); body.castShadow = true; pencilG.add(body);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.35, 6), std('#E9C9A0')); cone.position.y = -1.27; cone.rotation.x = Math.PI; pencilG.add(cone); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 6), std('#2E2A28')); tip.position.y = -1.43; tip.rotation.x = Math.PI; pencilG.add(tip);
    const end = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.25, 6), std('#C9D6E6', { metalness: 0.5, roughness: 0.4 })); end.position.y = 1.2; pencilG.add(end); }
  const pencil = { set(a, at = DIAG.a) { a = clamp(a); pencilG.visible = a > 0.01; pencilG.position.copy(P(at[0] + 0.4, YF - 0.6, at[2] + 1.5)); pencilG.rotation.set(-0.4, 0, -0.45); pencilG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => pencil.set(0));
  const markPaths = (ax, az) => [{ pts: [[ax - 0.35, az + 0.3], [ax + 0.35, az - 0.3]], w0: 4, w1: 4 }];
  // marks drawn on a decal panel spanning both ends (plane origin at window corner − 1)
  const MX = DIAG.a[0] - 1, MZ = DIAG.a[2] - 1, mw = 6, mh = 4.2;
  const markA = crackDecal(root, MX + mw / 2, YD - 0.02, MZ + mh / 2, mw, mh, markPaths(DIAG.a[0] - MX, DIAG.a[2] - MZ), { po: -10, ro: 4, halo: false });
  const markB = crackDecal(root, MX + mw / 2, YD - 0.025, MZ + mh / 2, mw, mh, markPaths(DIAG.b[0] - MX, DIAG.b[2] - MZ), { po: -10, ro: 4, halo: false });
  const dateC = canvasTex(320, 110, (x) => { x.clearRect(0, 0, 320, 110); x.fillStyle = 'rgba(40,40,50,1)'; x.font = 'italic 700 80px Cormorant, Georgia'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('dd / mm', 10, 58); });
  const dateM = new THREE.MeshBasicMaterial(decal({ map: dateC.t, transparent: true, depthWrite: false, opacity: 0, polygonOffsetFactor: -10, polygonOffsetUnits: -10 }));
  const dateA = add(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.75), dateM)); dateA.position.copy(P(DIAG.a[0] + 1.3, YD - 0.03, DIAG.a[2] - 0.5)); const dateB = add(new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.75), dateM)); dateB.position.copy(P(DIAG.b[0] + 0.55, YD - 0.03, DIAG.b[2] + 0.55));
  const marks = { a: DIAG.a, b: DIAG.b, set(pa, pb, date) { markA.set(pa, '#3A3F4A'); markB.set(pb, '#3A3F4A'); dateA.visible = dateB.visible = date > 0.01; dateM.opacity = clamp(date); },
    ext(p) { diagExt.set(p, ORANGE); }, extAt: [DIAG.b[0] + 0.9, YF, DIAG.b[2] + 0.5] };
  R(() => marks.set(0, 0, 0));
  const phoneG = add(new THREE.Group()); const phoneScr = canvasTex(360, 720, (x) => { x.fillStyle = '#10161F'; x.fillRect(0, 0, 360, 720); x.fillStyle = '#EFE0CA'; x.fillRect(16, 80, 328, 520);
    x.strokeStyle = '#2E1D14'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 470); x.lineTo(110, 420); x.lineTo(150, 400); x.lineTo(210, 350); x.lineTo(260, 315); x.lineTo(310, 270); x.stroke();
    x.strokeStyle = '#3A3F4A'; x.lineWidth = 5; [[40, 470], [310, 270]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 22, b + 20); x.lineTo(a + 22, b - 20); x.stroke(); });
    x.strokeStyle = '#fff'; x.lineWidth = 6; [[40, 110, 1, 1], [320, 110, -1, 1], [40, 570, 1, -1], [320, 570, -1, -1]].forEach(([a, b, sx, sy]) => { x.beginPath(); x.moveTo(a, b + sy * 40); x.lineTo(a, b); x.lineTo(a + sx * 40, b); x.stroke(); });
    x.fillStyle = '#fff'; x.beginPath(); x.arc(180, 660, 34, 0, 7); x.fill(); x.strokeStyle = '#10161F'; x.lineWidth = 6; x.beginPath(); x.arc(180, 660, 26, 0, 7); x.stroke(); });
  { const body = rbox(phoneG, 2.0, 4.0, 0.22, 0.2, std('#1B2433', { roughness: 0.4, metalness: 0.2 })); body.position.set(0, 0, 0);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.6), new THREE.MeshBasicMaterial(decal({ map: phoneScr.t, toneMapped: false }))); sc.position.z = 0.11 + 0.05; phoneG.add(sc); }
  const phone = { set(a, flash = 0) { a = clamp(a); phoneG.visible = a > 0.01; const k = backOut(a); phoneG.position.copy(P(DIAG.mid[0] + 0.2, YF - 3.2, DIAG.mid[2] - 0.2)); phoneG.rotation.set(-0.05, 0.12, 0.05); phoneG.scale.setScalar(Math.max(0.001, k));
    phoneG.children[1].material.color.setScalar(1 + 0.6 * clamp(flash)); }, pos: [DIAG.mid[0] + 0.2, YF - 3.2, DIAG.mid[2] + 2.2] };
  R(() => phone.set(0));

  const cams = {
    wide: { s: 17, yaw: -0.42, pitch: 1.02, tx: 960, ty: 600, fx: 15, fy: 21, fz: 4.5 },
    front: { s: 36, yaw: -0.18, pitch: 1.22, tx: 1060, ty: 560, fx: 15, fy: YF, fz: 5.5 },
    hair: { s: 92, yaw: -0.28, pitch: 1.25, tx: 1180, ty: 520, fx: 13.2, fy: YF, fz: 5.6 },
    window: { s: 64, yaw: -0.32, pitch: 1.2, tx: 1180, ty: 540, fx: 10.6, fy: YF, fz: 8.3 },
    door: { s: 58, yaw: 0.35, pitch: 1.2, tx: 1180, ty: 560, fx: 23.6, fy: YF, fz: 4.4 },
    slab: { s: 40, yaw: -0.3, pitch: 1.12, tx: 1120, ty: 560, fx: 11, fy: YF, fz: 8.6 },
    joint: { s: 70, yaw: -0.4, pitch: 1.2, tx: 1180, ty: 560, fx: 18.6, fy: YF, fz: 5.6 },
    samples: { s: 44, yaw: -0.2, pitch: 1.16, tx: 960, ty: 520, fx: 15, fy: 8.5, fz: 3.2 },
    calendar: { s: 88, yaw: 0.3, pitch: 1.16, tx: 1240, ty: 540, fx: 24.5, fy: 12, fz: 3.8 },
    checklist: { s: 100, yaw: -0.38, pitch: 1.2, tx: 1220, ty: 540, fx: 5.5, fy: 9.5, fz: 3.8 },
    causes: { s: 23, yaw: -0.5, pitch: 1.05, tx: 1100, ty: 620, fx: 16, fy: 18, fz: 6 } };

  const C = { root, W, wall, door, hairline, filler, roller, diagonal, horizontal, joint: jointObj, newLines, comeback, calendar, checklist, samples, helmet,
    causes, pressure, stuck, sun, damp, load, tree, pencil, marks, phone, cams, at: { HAIR, DIAG, YF, ZT, ZS, WIN, DOOR, COL },
    reset() { resets.forEach((f) => f()); } };
  C.reset();
  return C;
}
