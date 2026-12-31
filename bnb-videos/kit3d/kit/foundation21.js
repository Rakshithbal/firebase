// Y21 foundation kit (Foundation mistakes that weaken a house). A foundation CUT-AWAY on the lifted 30×40 tile: two neighbouring plots as two
// stacked soil blocks (topsoil · middle layer · firm ground) standing on the tile, each with an open pit cut into its road-side face so the footing
// is seen in section. Block A (left): one-floor house, footing + column in pit A (the hero pit). Block B (right): two-floor house, a bigger footing,
// a middle layer that can be a SOFT band (tone → red) or BLACK COTTON soil (black → swells / shrinks, the house tilts, cracks open in its front wall).
// Props (all 3D): base concrete (PCC) in pit A, a steel cage (footing mesh + column bars + ties) that lowers into the pit, teal cover blocks + a teal
// cover shell, rust tint, crack decals, a measuring rod with a blank tag, a rolled drawing board, a ghost floor over house A, a soil-core cylinder,
// sun, water bucket + stream, wet sacks, a calendar board (blank days), a contract board, a backfill mound, an orange engineer helmet, four option
// boards, a teal apron, a down-pipe whose outlet turns away, five mini markers and a checklist board.
// NO depths, sizes, steel sizes, grades, cover sizes, curing days, costs or statistics anywhere. Every set(...) is a pure function; call reset() per frame.
//
// Coordinates: plan feet like cracks20.js — x across (seen from the road), y depth (0 = road side), z height above the plot top (tile top = −1.22).
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes are offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#24201D');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function bar(parent, a, b, r, m) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); me.castShadow = true; parent.add(me); return me; }
// axis-aligned box minus an axis-aligned hole (hole open at the front y0 side and the top): returns up to 4 boxes (below, left, right, behind)
function carved(parent, b, h, m) { const out = []; const [x0, x1, y0, y1, z0, z1] = b; const [hx0, hx1, hy0, hy1, hz0, hz1] = h;
  if (hz1 <= z0 || hz0 >= z1) { out.push(box(parent, x0, x1, y0, y1, z0, z1, m)); return out; }
  if (hz0 > z0) out.push(box(parent, x0, x1, y0, y1, z0, hz0, m));
  const za = Math.max(z0, hz0); out.push(box(parent, x0, hx0, y0, y1, za, z1, m), box(parent, hx1, x1, y0, y1, za, z1, m), box(parent, hx0, hx1, hy1, y1, za, z1, m)); return out; }
function jag(keys, seed, step = 0.35, amp = 0.12) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const out = [keys[0]]; for (let i = 1; i < keys.length; i++) { const [ax, ay] = keys[i - 1], [bx, by] = keys[i]; const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step)); const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, o = k === n ? 0 : r() * amp * 2; out.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } } return out; }
// a crack decal plane (w × h ft); vertical facing the road by default, horizontal with o.flat. Grows along each path with p (as cracks20.js).
function crackDecal(parent, cx, cy, cz, w, h, paths, o = {}) {
  const PX = o.px || 100, cw = Math.min(2048, Math.round(w * PX)), chh = Math.min(2048, Math.round(h * PX)); const sx = cw / w, sy = chh / h;
  const { c, x, t } = canvasTex(cw, chh); const m = new THREE.MeshBasicMaterial(decal({ map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: o.po || -6, polygonOffsetUnits: o.po || -6 }));
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.copy(P(cx, cy, cz)); if (o.flat) me.rotation.x = -Math.PI / 2; me.renderOrder = o.ro || 2; parent.add(me);
  const lens = paths.map((pp) => { let L = 0; for (let i = 1; i < pp.pts.length; i++) L += Math.hypot(pp.pts[i][0] - pp.pts[i - 1][0], pp.pts[i][1] - pp.pts[i - 1][1]); return L; });
  let key = '';
  const obj = { mesh: me, set(p, color = o.color || '#2E1D14', alpha = 1, wmul = 1) { p = clamp(p); me.visible = p > 0.002 && alpha > 0.01; if (!me.visible) return; m.opacity = clamp(alpha);
    const k = Math.round(p * 120) + '|' + color + '|' + Math.round(wmul * 50); if (k === key) return; key = k; x.clearRect(0, 0, cw, chh); x.lineCap = 'round'; x.lineJoin = 'round';
    paths.forEach((pp, j) => { const d = pp.d || 0, q = clamp((p - d) / Math.max(0.05, 1 - d)); if (q <= 0) return; const pts = pp.pts, L = lens[j] * q;
      for (let pass = 0; pass < 2; pass++) { let acc = 0;
        for (let i = 1; i < pts.length && acc < L; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const sl = Math.hypot(bx - ax, by - ay); const f = Math.min(1, (L - acc) / sl);
          const u = (acc + sl * f * 0.5) / lens[j]; const wpx = ((pp.w0 ?? 4) + ((pp.w1 ?? pp.w0 ?? 4) - (pp.w0 ?? 4)) * u) * wmul;
          x.strokeStyle = pass === 0 ? 'rgba(255,250,240,0.5)' : color; x.lineWidth = pass === 0 ? wpx + 3 : wpx;
          x.beginPath(); x.moveTo(ax * sx, chh - ay * sy); x.lineTo((ax + (bx - ax) * f) * sx, chh - (ay + (by - ay) * f) * sy); x.stroke(); acc += sl; } } });
    t.needsUpdate = true; } };
  obj.set(0); return obj;
}

export function buildFoundation(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, ZG = 6, ZB = -1.5, L1 = 2.4, L2 = 4.8;   // tile top · ground top · block bottom (inside the tile) · layer boundaries
  const A = { x0: 1, x1: 14.2 }, B = { x0: 15.8, x1: 29 }, Y0 = 4, Y1 = 32;
  const HA = [3, 10.5, Y0 - 0.1, 10, 0, ZG + 1], HB = [18.5, 26.5, Y0 - 0.1, 10, 0, ZG + 1];   // pits (open at the road face and the top)

  // ---- soil materials (+ textures: loose dots for the middle band, stones for firm ground)
  const dots = (bg, dot, n, r0, r1, seed) => { const tx = canvasTex(512, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) { x.fillStyle = dot[i % dot.length]; x.beginPath(); x.ellipse(r() * w, r() * h, r0 + r() * (r1 - r0), (r0 + r() * (r1 - r0)) * 0.7, r() * 3, 0, 7); x.fill(); } }).t;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 1); return tx; };
  const firmM = std('#FFFFFF', { map: dots('#7A5636', ['#5E412A', '#8E6A48', '#4F3826'], 160, 3, 9, 7), roughness: 0.95 });
  const midA_M = std('#FFFFFF', { map: dots('#9A7046', ['#86603C', '#AD8458'], 220, 2, 5, 11), roughness: 0.95 });
  const bandBase = new THREE.Color('#C9A46E'); const bandM = std('#C9A46E', { map: dots('#FFFFFF', ['#D8D0C4', '#BDB2A2', '#E9E2D8'], 380, 1.5, 4, 13), roughness: 1 });
  const sandTop = std('#E2C79C', { roughness: 0.95 }); const topSide = std('#A67A4E', { roughness: 0.95 });
  const topMats = [topSide, topSide, sandTop, topSide, topSide, topSide];   // BoxGeometry groups: +x −x +y(top) −y +z −z

  const blocksG = add(new THREE.Group()); const blockRise = new THREE.Group(); blockRise.position.y = ZB; blocksG.add(blockRise); const inner = new THREE.Group(); inner.position.y = -ZB; blockRise.add(inner);
  const layerSet = (X, H, midM, upG) => { const firm = carved(inner, [X.x0, X.x1, Y0, Y1, ZB, L1], H, firmM); const mid = carved(upG.mid, [X.x0, X.x1, Y0, Y1, L1 + 0.002, L2], H, midM);
    const top = carved(upG.top, [X.x0, X.x1, Y0, Y1, L2 + 0.002, ZG], H, topMats); return { firm, mid, top }; };
  const AG = { mid: inner, top: inner }; layerSet(A, HA, midA_M, AG);
  // block B: the middle band can swell (scale about its base) and lift the topsoil + house above it
  const bMid = new THREE.Group(); bMid.position.y = L1; const bMidIn = new THREE.Group(); bMidIn.position.y = -L1; bMid.add(bMidIn); inner.add(bMid);
  const bTop = new THREE.Group(); inner.add(bTop);
  layerSet(B, HB, bandM, { mid: bMidIn, top: bTop });
  // "old pit / loose fill" pocket in the band (on the pit's back wall)
  const pocketM = std('#D9C29A', { roughness: 1 }); const pocket = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), pocketM); pocket.scale.set(1.5, 0.75, 0.35); pocket.position.copy(P(24.6, 10.02, 3.6)); bMidIn.add(pocket);
  const blocks = { set(p) { p = clamp(p); blocksG.visible = p > 0.01; blockRise.scale.y = Math.max(0.001, ease(p)); } }; R(() => blocks.set(1));
  let swellK = 0;
  const band = { mid: [22.5, Y0, (L1 + L2) / 2], midA: [7, Y0, (L1 + L2) / 2],
    set(tone = 0, black = 0, swell = 0, pocketA = 0) { const c = bandBase.clone().lerp(cRED, clamp(tone) * 0.75).lerp(cBLACK, clamp(black)); bandM.color.copy(c);
      bandM.map.offset.x = 0; bandM.emissive.copy(cRED).multiplyScalar(0.18 * clamp(tone) * (1 - clamp(black)));
      swellK = swell; const k = 1 + 0.3 * swell; bMid.scale.y = k; bTop.position.y = (L2 - L1) * (k - 1); hBSwell.position.y = bTop.position.y; pocket.visible = pocketA > 0.01; pocketM.color.set('#D9C29A').lerp(cRED, 0.6 * clamp(tone)); pocket.scale.set(1.5 * Math.max(0.001, pocketA), 0.75 * Math.max(0.001, pocketA), 0.35); } };
  R(() => band.set(0, 0, 0, 0));

  // ---- houses (cream, toy-like) on top of the blocks
  const creamM = std('#F1E4D0', { roughness: 0.9 }), slabM = std('#D9CDBB', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 }), frameM = std('#8A5A3A', { roughness: 0.6 });
  function house(x0, x1, y0, y1, floors) { const g = new THREE.Group(); const H = 8.6; const zt = ZG + 0.6 + floors * H;
    box(g, x0 - 0.2, x1 + 0.2, y0 - 0.2, y1 + 0.2, ZG + 0.004, ZG + 0.6, plinthM); box(g, x0, x1, y0, y1, ZG + 0.6, zt, creamM);
    for (let f = 0; f < floors; f++) { const zf = ZG + 0.6 + f * H; box(g, x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35, zf + H - 0.6, zf + H, slabM);
      const nw = Math.max(1, Math.round((x1 - x0) / 5.5)); for (let i = 0; i < nw; i++) { const cx = x0 + (i + 0.5) * (x1 - x0) / nw; if (f === 0 && i === nw - 1) continue;
        box(g, cx - 1.5, cx + 1.5, y0 - 0.12, y0 - 0.02, zf + 2.4, zf + 5.6, frameM); box(g, cx - 1.25, cx + 1.25, y0 - 0.18, y0 - 0.1, zf + 2.65, zf + 5.35, glassM, false); } }
    box(g, x1 - 3.6, x1 - 1.0, y0 - 0.12, y0 - 0.02, ZG + 0.6, ZG + 7.0, frameM); box(g, x1 - 3.35, x1 - 1.25, y0 - 0.2, y0 - 0.1, ZG + 0.6, ZG + 6.75, std('#A8744E', { roughness: 0.6 }));
    box(g, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, zt, zt + 1.0, creamM);   // parapet
    return { g, top: [(x0 + x1) / 2, y0, zt + 1.4], zt }; }
  const hA = house(2.2, 13.0, 11.6, 27.5, 1), hB = house(17.0, 27.8, 11.6, 27.5, 2);
  // houses scale / lift about the ground top (ZG): outer group at ZG, inner at −ZG
  const hAG = add(new THREE.Group()); const hAIn = new THREE.Group(); hAIn.position.y = -ZG; hAG.add(hAIn); hAIn.add(hA.g);
  // house B: swell group (follows the band) → riser (scale / lift about ZG) → pivot at its left base edge (tilt lifts its right side)
  const hBSwell = add(new THREE.Group()); const hBRise = new THREE.Group(); hBSwell.add(hBRise); const hBRIn = new THREE.Group(); hBRIn.position.y = -ZG; hBRise.add(hBRIn);
  const hBPiv = new THREE.Group(); hBPiv.position.copy(P(16.8, 0, ZG)); hBRIn.add(hBPiv); const hBIn = new THREE.Group(); hBIn.position.copy(P(-16.8, 0, -ZG)); hBPiv.add(hBIn); hBIn.add(hB.g);
  // ghost upper floor over house A (future floor): translucent fill + edges
  const ghostG = add(new THREE.Group()); const gBox = new THREE.BoxGeometry(10.8, 8.6, 15.9); const ghostFill = new THREE.Mesh(gBox, new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.12, depthWrite: false }));
  const ghostEdge = new THREE.LineSegments(new THREE.EdgesGeometry(gBox), new THREE.LineDashedMaterial({ color: '#FFB37E', dashSize: 0.7, gapSize: 0.45, transparent: true })); ghostEdge.computeLineDistances();
  ghostG.add(ghostFill, ghostEdge); ghostG.position.copy(P(7.6, 19.55, hA.zt + 1.1 + 4.3));
  const houses = { A: hA.top, B: hB.top,
    set(a = 1, b = 1, liftA = 0, liftB = 0) { hAG.visible = a > 0.01; hAG.scale.set(1, Math.max(0.001, ease(a)), 1); hAG.position.y = ZG + liftA;
      hBRise.visible = b > 0.01; hBRise.scale.set(1, Math.max(0.001, ease(b)), 1); hBRise.position.y = ZG + liftB; },
    tiltB(k) { hBPiv.rotation.z = 0.05 * k; },
    ghost(a) { ghostG.visible = a > 0.01; ghostFill.material.opacity = 0.14 * clamp(a); ghostEdge.material.opacity = clamp(a); ghostG.scale.set(1, Math.max(0.001, ease(a)), 1); } };
  // house scale about its base: put the house groups' origin at ZG
  R(() => { houses.set(1, 1, 0, 0); houses.tiltB(0); houses.ghost(0); });
  // cracks in house B's front wall (black-soil movement): diagonal from the ground window corner + a step crack near the right base
  const YD = 11.6 - 0.25;
  const wcA = crackDecal(hBIn, 23.25, YD, ZG + 7.7, 4.4, 3.2, [{ pts: jag([[0.15, 0.1], [1.3, 0.8], [2.4, 1.5], [3.6, 2.2]], 23, 0.22, 0.09), w0: 16, w1: 5 }, { pts: jag([[1.3, 0.9], [1.9, 0.6], [2.5, 0.5]], 29, 0.15, 0.05), w0: 3, w1: 1.5, d: 0.5 }]);
  const wcB = crackDecal(hBIn, 18.6, YD, ZG + 1.85, 2.6, 2.4, [{ pts: jag([[0.2, 0.1], [0.8, 0.8], [1.5, 1.4], [2.3, 2.1]], 31, 0.2, 0.08), w0: 14, w1: 5 }]);
  const wallCracks = { a: [22.8, 11.6, ZG + 7.6], b: [18.6, 11.6, ZG + 1.9], set(p, wmul = 1) { wcA.set(prog(p, 0, 0.7), RED, 1, wmul); wcB.set(prog(p, 0.3, 1), RED, 1, wmul); } };
  R(() => wallCracks.set(0));

  // ---- pit A: base concrete, footing (pad + step) and column; the footing group scales about its centre (shrink = red, back = teal)
  const FA = { x0: 4.25, x1: 9.25, y0: 4.8, y1: 9.2, z0: 0.27, z1: 1.3 }, FAc = [(FA.x0 + FA.x1) / 2, (FA.y0 + FA.y1) / 2];
  const pccM = std('#B8B2A8', { roughness: 0.95 }); const pccG = add(new THREE.Group()); box(pccG, 3.6, 9.9, 4.4, 9.6, 0.004, 0.25, pccM);
  const concBase = new THREE.Color('#BDB4A6'), concWet = new THREE.Color('#9C9488'), concPale = new THREE.Color('#ECE7DE');
  const footM = std('#BDB4A6', { roughness: 0.85, transparent: true }), colM = std('#C4BBAE', { roughness: 0.85 });
  const footAG = add(new THREE.Group()); footAG.position.copy(P(FAc[0], FAc[1], FA.z0)); const footAIn = new THREE.Group(); footAIn.position.copy(P(-FAc[0], -FAc[1], -FA.z0)); footAG.add(footAIn);
  box(footAIn, FA.x0, FA.x1, FA.y0, FA.y1, FA.z0, FA.z1, footM); box(footAIn, 5.3, 8.2, 5.8, 8.2, FA.z1 + 0.003, 1.8, footM);
  const colAG = add(new THREE.Group()); box(colAG, 6.15, 7.35, 6.4, 7.6, 1.803, ZG + 2.2, colM);
  const footA = { c: [FAc[0], FA.y0, 1.0], top: [FAc[0], FAc[1], 1.85], front: [FAc[0], FA.y0, 0.8],
    set(p = 1, size = 1, tone = null, k = 0, alpha = 1) { p = clamp(p); footAG.visible = p > 0.01 && alpha > 0.01; const s = Math.max(0.001, size); footAG.scale.set(s, Math.max(0.001, ease(p)) * (0.75 + 0.25 * s), s);
      const c = concBase.clone(); if (tone) c.lerp(tone === 'red' ? cRED : tone === 'teal' ? cTEAL : cORANGE, clamp(k) * 0.8); footM.color.copy(c);
      footM.emissive.copy(tone ? (tone === 'red' ? cRED : tone === 'teal' ? cTEAL : cORANGE) : cBLACK).multiplyScalar(tone ? 0.3 * clamp(k) : 0);
      footM.opacity = clamp(alpha); footM.depthWrite = alpha > 0.98; },
    wet(w = 0, pale = 0) { const c = concBase.clone().lerp(concWet, clamp(w)).lerp(concPale, clamp(pale)); footM.color.copy(c); colM.color.copy(c); } };
  const column = { set(p) { p = clamp(p); colAG.visible = p > 0.01; colAG.scale.set(1, Math.max(0.001, p), 1); colAG.position.y = 1.8 * (1 - Math.max(0.001, p)); } };
  const pcc = { set(p) { p = clamp(p); pccG.visible = p > 0.01; pccG.scale.set(1, Math.max(0.001, p), 1); } };
  R(() => { footA.set(1); footA.wet(0, 0); colM.color.copy(concBase); column.set(1); pcc.set(1); });
  // cracks on the footing: front face (rusting steel) and fine shrinkage cracks on the top (poor curing)
  const fcFront = crackDecal(footAIn, FAc[0] + 0.3, FA.y0 - 0.05, (FA.z0 + FA.z1) / 2, 3.0, 1.0, [{ pts: jag([[0.2, 0.1], [0.9, 0.45], [1.7, 0.6], [2.7, 0.9]], 41, 0.15, 0.06), w0: 7, w1: 3 }], { po: -8 });
  const topPaths = [[[0.3, 0.4], [1.3, 0.9], [2.2, 0.7], [3.1, 1.2]], [[4.6, 0.3], [3.9, 1.1], [3.4, 1.9]], [[0.5, 3.9], [1.2, 3.2], [2.1, 3.6]], [[4.7, 3.4], [3.9, 3.0], [3.2, 3.8]], [[2.5, 0.2], [2.4, 0.6]]]
    .map((k, i) => ({ pts: jag(k, 51 + i * 6, 0.18, 0.07), w0: 8, w1: 3, d: i * 0.12 }));
  const fcTop = crackDecal(footAIn, FAc[0], FAc[1], FA.z1 + 0.045, 5.0, 4.4, topPaths, { flat: true, po: -8 });
  const footCracks = { set(front = 0, top = 0) { fcFront.set(front, RED); fcTop.set(top, RED); } }; R(() => footCracks.set(0, 0));

  // ---- pit B footing (bigger: the two-floor house) + a teal ghost "deeper to firm ground" option
  const footBM = std('#BDB4A6', { roughness: 0.85 }); const footBG = add(new THREE.Group());
  box(footBG, 19.4, 25.6, 4.6, 9.4, 0.27, 1.6, footBM); box(footBG, 20.8, 24.2, 5.6, 8.4, 1.603, 2.15, footBM); box(footBG, 21.9, 23.1, 6.4, 7.6, 2.153, ZG + 2.2, std('#C4BBAE'));
  box(footBG, 18.9, 26.1, 4.3, 9.7, 0.004, 0.25, pccM);
  const footB = { c: [22.5, 4.6, 1.0], set(p) { p = clamp(p); footBG.visible = p > 0.01; footBG.scale.set(1, Math.max(0.001, p), 1); } }; R(() => footB.set(1));

  // ---- steel cage for pit A: footing mesh + 4 column bars (with L legs) + ties. drop (0 = high above, 1 = landed), lift = sits on cover blocks
  const steelBase = new THREE.Color('#9A9590'), rust = new THREE.Color('#A8442A');
  const steelM = std('#9A9590', { roughness: 0.45, metalness: 0.55 }), meshBarM = std('#9A9590', { roughness: 0.45, metalness: 0.55 }), anchorM = std('#9A9590', { roughness: 0.45, metalness: 0.55 });
  const cageG = add(new THREE.Group()); const r = 0.075, zm = 0.25 + r;
  for (let i = 0; i < 7; i++) { const y = 5.15 + i * (8.85 - 5.15) / 6; bar(cageG, [4.6, y, zm], [8.9, y, zm], r, meshBarM); }
  for (let i = 0; i < 8; i++) { const x = 4.6 + i * (8.9 - 4.6) / 7; bar(cageG, [x, 5.15, zm + 2 * r], [x, 8.85, zm + 2 * r], r, meshBarM); }
  const CB = [[6.35, 6.6], [7.15, 6.6], [6.35, 7.4], [7.15, 7.4]];
  CB.forEach(([x, y]) => { const dx = x < 6.75 ? -1 : 1, dy = y < 7 ? -1 : 1; bar(cageG, [x, y, zm + 4 * r], [x, y, 2.1], r, anchorM); bar(cageG, [x, y, zm + 4 * r], [x + dx * 0.9, y + dy * 0.9, zm + 4 * r], r, anchorM);
    bar(cageG, [x, y, 2.1], [x, y, ZG + 3.0], r, steelM); });
  for (let k = 0; k < 9; k++) { const z = 1.2 + k * 0.85; [[6.3, 6.55, 7.2, 6.55], [7.2, 6.55, 7.2, 7.45], [7.2, 7.45, 6.3, 7.45], [6.3, 7.45, 6.3, 6.55]].forEach(([a, b, c, d]) => bar(cageG, [a, b, z], [c, d, z], 0.04, steelM)); }
  const cage = { at: [6.75, 7, 0.6], top: [6.75, 7, ZG + 3.2], anchor: [6.75, 7, 0.8],
    set(p = 1, drop = 1, lift = 0, rustK = 0, red = 0, glow = 0) { p = clamp(p); cageG.visible = p > 0.01; cageG.position.y = (1 - ease(drop)) * 9 + 0.32 * ease(lift);
      const cm = steelBase.clone().lerp(rust, clamp(rustK)); meshBarM.color.copy(cm); meshBarM.emissive.copy(cRED).multiplyScalar(0.45 * clamp(red));
      steelM.color.copy(steelBase); anchorM.color.copy(steelBase).lerp(cORANGE, clamp(glow) * 0.7); anchorM.emissive.copy(cORANGE).multiplyScalar(0.6 * clamp(glow)); } };
  R(() => cage.set(0));
  // cover blocks (teal cubes) — slide in under / beside the cage; cover shell = translucent teal footing outline (the concrete that will wrap the steel)
  const coverM = std(TEAL, { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }); const coverG = add(new THREE.Group());
  const CBL = [[5.0, 5.6], [7.0, 5.6], [8.5, 5.6], [5.0, 8.4], [7.0, 8.4], [8.5, 8.4], [5.0, 7.0], [8.5, 7.0]].map(([x, y]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.32, 0.34), coverM); m.castShadow = true; coverG.add(m); return { m, x, y }; });
  const SIDE = [[4.45, 7.0, 0], [9.05, 7.0, 0], [6.75, 4.95, 1], [6.75, 9.05, 1]].map(([x, y, rot]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.34, 0.34), coverM); if (rot) m.rotation.y = Math.PI / 2; m.castShadow = true; coverG.add(m); return { m, x, y }; });
  const covers = { set(p) { p = clamp(p); coverG.visible = p > 0.01; CBL.forEach((b, i) => { const k = ease(prog(p, i * 0.05, 0.6 + i * 0.05)); const ox = b.x < 6.75 ? -3 : 3; b.m.position.copy(P(b.x + ox * (1 - k), b.y, 0.25 + 0.16 + 0.004)); b.m.visible = k > 0.01; });
    SIDE.forEach((b, i) => { const k = ease(prog(p, 0.4 + i * 0.08, 0.9 + i * 0.03)); b.m.position.copy(P(b.x + (b.x < 6 ? -2 : b.x > 7.5 ? 2 : 0) * (1 - k), b.y + (b.y < 6 ? -2 : b.y > 8 ? 2 : 0) * (1 - k), 0.9)); b.m.visible = k > 0.01; }); } };
  R(() => covers.set(0));
  const shellGeo = new THREE.BoxGeometry(FA.x1 - FA.x0, FA.z1 - FA.z0, FA.y1 - FA.y0); const shellG = add(new THREE.Group()); shellG.position.copy(P(FAc[0], FAc[1], (FA.z0 + FA.z1) / 2));
  const shellFill = new THREE.Mesh(shellGeo, new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.16, depthWrite: false })); const shellEdge = new THREE.LineSegments(new THREE.EdgesGeometry(shellGeo), new THREE.LineBasicMaterial({ color: '#7FDCD2', transparent: true }));
  shellG.add(shellFill, shellEdge); shellFill.renderOrder = 3;
  const shell = { set(a) { shellG.visible = a > 0.01; shellFill.material.opacity = 0.2 * clamp(a); shellEdge.material.opacity = clamp(a); } }; R(() => shell.set(0));

  // ---- measuring rod (navy/cream bands, no numbers) + a blank tag "[from your drawing]"
  const rodTex = canvasTex(32, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#2F5F92' : '#F4EEE4'; x.fillRect(0, i * h / 8, w, h / 8); } }).t;
  const rodG = add(new THREE.Group()); { const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 8, 12), std('#FFFFFF', { map: rodTex, roughness: 0.5 })); rm.position.y = 4; rm.castShadow = true; rodG.add(rm);
    const tagC = canvasTex(400, 160, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5F92'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
      x.fillStyle = '#2F5F92'; x.font = 'italic 700 58px Cormorant, Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('[from your drawing]', w / 2, h / 2 + 2); });
    const tag = rbox(rodG, 3.9, 1.5, 0.12, 0.04, std('#D6CCBE')); tag.position.set(2.15, 7.2, 0); const tf = new THREE.Mesh(new THREE.PlaneGeometry(3.7, 1.36), new THREE.MeshStandardMaterial(decal({ map: tagC.t, roughness: 0.8 }))); tf.position.set(2.15, 7.2, 0.06 + 0.04); rodG.add(tf); }
  const rod = { tag: [5.2, 4.2, 7.6], set(p, tagA = 1) { p = clamp(p); rodG.visible = p > 0.01; rodG.position.copy(P(3.6, 4.3, 0.02 + (1 - ease(p)) * 8)); rodG.children[1].visible = rodG.children[2].visible = tagA > 0.01; } };
  R(() => rod.set(0));

  // ---- 3D boards standing on the tile in front of the blocks (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? ZT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? ZT; const b = { top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw, g,
      set(p, ux = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  const header = (x, w, s, col = '#0E2440', hgt = 110) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 4000, 4000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
  // rolled drawing: a generic footing section (blue lines, blank dimension tags) — unrolls with set(p, ux)
  const drawing = board(13.4, 0.4, -0.18, 6.4, 4.6, 0.9, (x, w, h) => { x.fillStyle = '#EEF4FA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#2F5D8A'; x.lineWidth = 4; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#2F5D8A'; inter(x, 34); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('FOOTING · AS DRAWN', 40, 56);
    x.lineWidth = 6; x.strokeRect(w * 0.2, h * 0.62, w * 0.6, h * 0.16); x.strokeRect(w * 0.32, h * 0.52, w * 0.36, h * 0.1); x.strokeRect(w * 0.45, h * 0.2, w * 0.1, h * 0.32);
    x.lineWidth = 3; x.setLineDash([12, 8]); x.beginPath(); x.moveTo(w * 0.08, h * 0.5); x.lineTo(w * 0.92, h * 0.5); x.stroke(); x.setLineDash([]);
    const dim = (x0, y0, x1, y1) => { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); [[x0, y0], [x1, y1]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); }); };
    dim(w * 0.2, h * 0.86, w * 0.8, h * 0.86); dim(w * 0.88, h * 0.5, w * 0.88, h * 0.78);
    x.fillStyle = '#EEF4FA'; x.fillRect(w * 0.44, h * 0.86 - 18, w * 0.12, 36); x.fillRect(w * 0.88 - 22, h * 0.64 - 16, 44, 32); x.fillStyle = '#2F5D8A'; corm(x, 34); x.textAlign = 'center'; x.fillText('—', w * 0.5, h * 0.86); x.fillText('—', w * 0.88, h * 0.64); });
  drawing.redraw('d');
  // calendar: blank day grid, a tick per day (k 0..1), "[days: ask your engineer]"
  const calendar = board(15.2, 0.4, 0.0, 5.6, 4.6, 0.9, (x, w, h, k = 0) => { header(x, w, 'CURING', '#2F5F92'); const gx = 30, gy = 140, cw = (w - 60) / 7, chh = (h - 240) / 3;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const i = r * 7 + c, on = i < k * 21; x.fillStyle = on ? 'rgba(43,179,168,0.2)' : '#EDE3D6'; x.fillRect(gx + c * cw + 4, gy + r * chh + 4, cw - 8, chh - 8);
      if (on) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 7; x.lineCap = 'round'; const cx = gx + c * cw + cw / 2, cy = gy + r * chh + chh / 2; x.beginPath(); x.moveTo(cx - 14, cy); x.lineTo(cx - 4, cy + 11); x.lineTo(cx + 16, cy - 13); x.stroke(); } }
    x.fillStyle = '#4C4A47'; corm(x, 46); x.textAlign = 'center'; x.fillText('[days: ask your engineer]', w / 2, h - 50); });
  // contract: three lines, the last "curing: who?" gets a teal tick
  const contract = board(21.4, 0.9, 0.12, 5.0, 4.2, 0.9, (x, w, h, k = 0) => { header(x, w, 'CONTRACT', '#0E2440');
    const rows = [['method', 1], ['days: as agreed', 1], ['curing: who?', 2]]; rows.forEach(([s, kind], i) => { const y = 170 + i * 92; x.fillStyle = '#9A938A'; x.fillRect(40, y + 26, w - 80, 3);
      x.fillStyle = kind === 2 ? '#1B2A3C' : '#6E6A64'; corm(x, 48); x.textAlign = 'left'; x.fillText(s, 50, y); if (kind === 2) { x.strokeStyle = '#4C4A47'; x.lineWidth = 4; x.strokeRect(w - 110, y - 26, 52, 52);
        if (k > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(w - 100, y); x.lineTo(w - 88, y + 14); x.lineTo(w - 64, y - 18 * clamp(k * 1.2)); x.stroke(); } } });
    x.fillStyle = '#8A847C'; inter(x, 26, 700); x.textAlign = 'center'; x.fillText('agree with your engineer', w / 2, h - 34); });
  // checklist (close): five checks, ticks with n
  const CHECK = ['soil test', 'build to the drawing', 'cover blocks', 'curing', 'black soil plan'];
  const checklist = board(15, -0.6, 0, 6.6, 5.6, 0.7, (x, w, h, n = 0) => { header(x, w, 'BEFORE YOUR HOUSE GOES UP', '#0E2440', 116);
    CHECK.forEach((s, i) => { const y = 190 + i * 88; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(46, y - 26, 52, 52); const on = clamp(n - i);
      if (on > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(55, y); x.lineTo(68, y + 15); x.lineTo(94, y - 20); x.stroke(); }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 58); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });
  // four black-soil options (teal icons, no sizes)
  const OPT = ['deeper footing', 'another foundation type', 'replace some soil', 'apron + drains'];
  const optIcon = (i) => (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#E6F5F3'; x.fillRect(0, 0, w, h * 0.72); const T2 = '#2BB3A8', BK = '#3A332E', SO = '#C9A46E';
    x.fillStyle = SO; x.fillRect(0, h * 0.18, w, h * 0.16); x.fillStyle = BK; x.fillRect(0, h * 0.34, w, h * 0.18); x.fillStyle = '#7A5636'; x.fillRect(0, h * 0.52, w, h * 0.2);
    x.fillStyle = T2; x.strokeStyle = T2; x.lineWidth = 8;
    if (i === 0) { x.fillRect(w * 0.46, h * 0.06, w * 0.08, h * 0.5); x.fillRect(w * 0.32, h * 0.56, w * 0.36, h * 0.1); }
    if (i === 1) { [0.3, 0.5, 0.7].forEach((u) => x.fillRect(w * u - 8, h * 0.12, 16, h * 0.58)); x.fillRect(w * 0.22, h * 0.08, w * 0.56, h * 0.07); }
    if (i === 2) { x.fillStyle = 'rgba(43,179,168,0.85)'; x.fillRect(w * 0.18, h * 0.34, w * 0.64, h * 0.18); x.fillStyle = '#fff'; [0.3, 0.5, 0.7].forEach((u) => { x.beginPath(); x.arc(w * u, h * 0.43, 7, 0, 7); x.fill(); }); }
    if (i === 3) { x.beginPath(); x.moveTo(w * 0.15, h * 0.12); x.lineTo(w * 0.45, h * 0.18); x.stroke(); x.fillRect(w * 0.08, 0, w * 0.08, h * 0.18); x.beginPath(); x.moveTo(w * 0.55, h * 0.12); x.lineTo(w * 0.88, h * 0.12); x.stroke();
      x.beginPath(); x.moveTo(w * 0.9, h * 0.12); x.lineTo(w * 0.8, h * 0.06); x.lineTo(w * 0.8, h * 0.18); x.closePath(); x.fill(); }
    x.fillStyle = '#1B2A3C'; let fs = 50; corm(x, fs); while (x.measureText(OPT[i]).width > w - 30 && fs > 28) corm(x, (fs -= 2)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(OPT[i], w / 2, h * 0.86); };
  const options = OPT.map((s, i) => { const b = board(15.6 + i * 4.3, -0.3 + (i % 2) * 0.5, 0, 3.8, 3.0, 1.2, optIcon(i), { frame: '#BFE3DE' }); b.redraw('o' + i); return b; });

  // ---- soil core (three segments matching block B's layers) rising out of the tile in front of block B; light(n) lights segments teal one by one
  const coreG = add(new THREE.Group()); const coreSegs = [[ZB, L1, '#7A5636'], [L1, L2, '#C9A46E'], [L2, ZG, '#A67A4E']].map(([z0, z1, col]) => {
    const m = std(col, { roughness: 0.9 }); const me = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, z1 - z0 - 0.04, 24), m); me.position.copy(P(0, 0, (z0 + z1) / 2)); me.castShadow = true; coreG.add(me);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 32), new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false })); ring.rotation.x = Math.PI / 2; ring.position.copy(P(0, 0, z1 - 0.02)); coreG.add(ring);
    return { m, ring, base: new THREE.Color(col), mid: (z0 + z1) / 2 }; });
  const core = { x: 30.8, y: 2.2, seg: (i) => [30.8, 2.2, coreSegs[i].mid], set(p, light = 0, soft = 0) { p = clamp(p); coreG.visible = p > 0.01; coreG.position.copy(P(30.8, 2.2, -9 * (1 - ease(p))));
    coreSegs.forEach((s, i) => { const k = clamp(light - i); s.m.color.copy(s.base); if (i === 1) s.m.color.lerp(cRED, 0.6 * clamp(soft)); s.m.emissive.copy(cTEAL).multiplyScalar(0.35 * k); s.ring.visible = k > 0.05; s.ring.scale.setScalar(Math.max(0.001, backOut(k))); }); } };
  R(() => core.set(0));

  // ---- sun, bucket + water, wet sacks, backfill mound, helmet
  const sunG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FFB347', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), sm));
    for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.7, 8), sm); const a = i / 10 * Math.PI * 2; c.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0); c.rotation.z = a - Math.PI / 2; sunG.add(c); } }
  const sun = { pos: [2.6, 2.5, 10.0], set(p) { p = clamp(p); sunG.visible = p > 0.01; sunG.position.copy(P(2.6, 2.5, 10.0)); sunG.scale.setScalar(Math.max(0.001, backOut(p))); sunG.rotation.z = p * 0.6; } }; R(() => sun.set(0));
  const bucketM = std('#8FA3BC', { roughness: 0.4, metalness: 0.5 }); const bucketPiv = add(new THREE.Group()); const bucketG = new THREE.Group(); bucketPiv.add(bucketG);
  { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.65, 1.5, 24, 1, true), Object.assign(bucketM.clone(), { side: THREE.DoubleSide })); body.position.set(0.75, 0.75, 0); body.castShadow = true; bucketG.add(body);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.65, 24), bucketM); bot.rotation.x = -Math.PI / 2; bot.position.set(0.75, 0.02, 0); bucketG.add(bot);
    const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.78, 24), std('#5FA8D8', { roughness: 0.15, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.3 })); wtr.rotation.x = -Math.PI / 2; wtr.position.set(0.75, 1.25, 0); bucketG.add(wtr);
    const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.04, 6, 24, Math.PI), bucketM); hdl.position.set(0.75, 1.5, 0); bucketG.add(hdl); }
  bucketPiv.position.copy(P(10.6, 7.6, ZG + 0.004));   // pivot at the pit-side bottom edge; tipping rotates the bucket over the pit
  const waterM = new THREE.MeshStandardMaterial({ color: '#7EC3EC', roughness: 0.1, transparent: true, opacity: 0.75, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.35, depthWrite: false });
  const streamCurve = new THREE.QuadraticBezierCurve3(P(9.2, 7.6, ZG + 0.45), P(8.2, 7.4, ZG - 0.6), P(7.7, 7.2, 1.9)); const stream = add(new THREE.Mesh(new THREE.TubeGeometry(streamCurve, 30, 0.14, 8, false), waterM));
  const sheenM = new THREE.MeshBasicMaterial(decal({ color: '#9ED4F2', transparent: true, opacity: 0, depthWrite: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); const sheen = add(new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.2), sheenM)); sheen.rotation.x = -Math.PI / 2; sheen.position.copy(P(FAc[0], FAc[1], FA.z1 + 0.05));
  const bucket = { at: [11.4, 7.6, ZG + 1.8], set(p, tip = 0, flow = 0) { p = clamp(p); bucketPiv.visible = p > 0.01; bucketPiv.scale.setScalar(Math.max(0.001, backOut(p))); bucketPiv.rotation.z = 0; bucketG.rotation.z = 1.2 * ease(tip);
    stream.visible = flow > 0.01; stream.scale.setScalar(1); waterM.opacity = 0.75 * clamp(flow); sheen.visible = flow > 0.01; sheenM.opacity = 0.45 * clamp(flow); } };
  R(() => bucket.set(0));
  const sackM = std('#B89A6A', { roughness: 1 }), sackWet = new THREE.Color('#6F8A7E'), sackDry = new THREE.Color('#B89A6A');
  const sacks = [[5.4, 5.3, 0.04], [8.1, 5.3, -0.04], [6.75, 8.7, 0.02]].map(([x, y, rz], i) => { const g = add(new THREE.Group()); const top = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.1, 1.0, 2, 0.04), sackM); top.castShadow = true; g.add(top);
    const hang = new THREE.Mesh(new RoundedBoxGeometry(2.2, 0.75, 0.1, 2, 0.04), sackM); hang.position.set(0, -0.36, i === 2 ? -0.56 : 0.56); g.add(hang); g.rotation.y = rz; return { g, x, y }; });
  const sackSet = { set(p, wet = 1) { p = clamp(p); sackM.color.copy(sackDry).lerp(sackWet, clamp(wet)); sackM.emissive.copy(cTEAL).multiplyScalar(0.12 * clamp(wet));
    sacks.forEach((s, i) => { const k = ease(prog(p, i * 0.2, 0.6 + i * 0.2)); s.g.visible = k > 0.01; const z = 1.36 + 0.06 + (1 - k) * 4; s.g.position.copy(P(s.x, s.y, z)); }); } };
  R(() => sackSet.set(0));
  const moundM = std('#8E6A48', { roughness: 1 }); const mound = add(new THREE.Mesh(new THREE.SphereGeometry(1.3, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), moundM)); mound.castShadow = true; mound.position.copy(P(12.3, 9.2, ZG + 0.004));
  const backfill = { at: [12.3, 9.2, ZG + 1.6], set(p) { p = clamp(p); mound.visible = p > 0.01; mound.scale.set(1.0 * backOut(p), 0.75 * Math.max(0.001, backOut(p)), 1.0 * backOut(p)); } }; R(() => backfill.set(0));
  const helmetG = add(new THREE.Group()); { const hm = std(ORANGE, { roughness: 0.35, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.12 }); const S = 1.2, hz = 1.0;
    const hat = new THREE.Group(); hat.position.y = hz; hat.scale.setScalar(S); helmetG.add(hat);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.scale.set(1, 0.82, 1.15); dome.position.y = 0.06; dome.castShadow = true; hat.add(dome);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.22, 0.07, 40), hm); brim.scale.set(1, 1, 1.18); brim.position.set(0, 0.04, 0.14); brim.castShadow = true; hat.add(brim);
    const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.07, 8, 32, Math.PI), hm); ridge.rotation.y = Math.PI / 2; ridge.scale.set(1, 0.85, 1.12); ridge.position.y = 0.06; hat.add(ridge);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.95, hz, 24), std('#5F6F86', { roughness: 0.6 })); ped.position.y = hz / 2; ped.castShadow = ped.receiveShadow = true; helmetG.add(ped); }
  const helmet = { top: [12, 1.5, ZT + 3.0], set(p, x = 12, y = 1.5, z = ZT) { p = clamp(p); helmetG.visible = p > 0.01; const k = ease(p); helmetG.position.copy(P(x, y, z + (1 - k) * 6)); helmetG.rotation.y = -0.3 + (1 - k) * 2.2; helmet.top = [x, y, z + 3.0]; } };
  R(() => helmet.set(0));

  // ---- 3D arrows (shaft + head) a → b
  const arrowGeoS = new THREE.CylinderGeometry(0.14, 0.14, 1, 14), arrowGeoH = new THREE.ConeGeometry(0.38, 0.8, 18);
  function arrow(a, b, color = ORANGE) { const m = std(color, { roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.35 }); const g = add(new THREE.Group());
    const s = new THREE.Mesh(arrowGeoS, m), hd = new THREE.Mesh(arrowGeoH, m); s.castShadow = hd.castShadow = true; g.add(s, hd);
    const A2 = P(...a), B2 = P(...b), dir = B2.clone().sub(A2), L = dir.length(); dir.normalize(); g.position.copy(A2); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const o = { a, b, set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, (L - 0.75) * ease(p)); s.scale.set(1, l, 1); s.position.y = l / 2; hd.position.y = l + 0.38; hd.scale.setScalar(Math.max(0.001, backOut(p))); } };
    R(() => o.set(0)); return o; }
  const arrows = { backfill: arrow([12.3, 9.2, ZG + 1.6], [9.6, 7.8, 2.6], RED), swellUp: arrow([27.2, 2.6, 2.6], [27.2, 2.6, 5.6], RED), shrinkDown: arrow([27.2, 2.6, 5.6], [27.2, 2.6, 2.6], RED) };

  // ---- teal apron around house B + down-pipe whose outlet turns away from the foundation
  const apronM = std('#7FCBC2', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.15 }); const apronG = add(new THREE.Group());
  { const f = box(apronG, 16.6, 28.2, 10.2, 11.4, ZG + 0.004, ZG + 0.28, apronM); f.rotation.x = -0.06; const s = box(apronG, 28.0, 28.9, 11.4, 27.8, ZG + 0.004, ZG + 0.28, apronM); s.rotation.z = -0.06; }
  const apron = { at: [22.4, 10.8, ZG + 0.3], set(p) { p = clamp(p); apronG.visible = p > 0.01; apronG.scale.set(1, Math.max(0.001, p), 1); apronG.position.y = 0; } }; R(() => apron.set(0));
  const pipeM = std('#C9D6E6', { roughness: 0.45 }); const pipeG = add(new THREE.Group()); bar(pipeG, [28.25, 11.15, ZG + 17.4], [28.25, 11.15, ZG + 0.9], 0.26, pipeM);
  const outPiv = new THREE.Group(); outPiv.position.copy(P(28.25, 11.15, ZG + 0.9)); pipeG.add(outPiv); const outTilt = new THREE.Group(); outTilt.rotation.z = -0.12; outPiv.add(outTilt);
  { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 3.2, 12), pipeM); o.rotation.z = -Math.PI / 2; o.position.set(1.6, 0, 0); o.castShadow = true; outTilt.add(o); }
  const splashM = new THREE.MeshStandardMaterial({ color: '#7EC3EC', roughness: 0.1, transparent: true, opacity: 0.7, depthWrite: false, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.35 });
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 1.4, 10), splashM); pipeG.add(jet);
  const drain = { at: [28.25, 11.15, ZG + 1.4], out: [31.2, 11.15, ZG + 0.5], set(p, turn = 0, flow = 0) { p = clamp(p); pipeG.visible = p > 0.01; const phi = -Math.PI * (1 - ease(turn)); outPiv.rotation.y = phi;
    // outlet: along the wall (water dumped at the foundation) when unturned → swings out past the block edge (water carried away) when turned
    const c = Math.cos(-0.12) * 3.2, tip = P(28.25, 11.15, ZG + 0.9).add(new THREE.Vector3(c * Math.cos(phi), 3.2 * Math.sin(-0.12), -c * Math.sin(phi)));
    jet.visible = flow > 0.01; splashM.opacity = 0.7 * clamp(flow); jet.position.copy(tip).add(new THREE.Vector3(0, -0.75, 0)); drain.tip = [tip.x, -tip.z, tip.y]; } };
  R(() => drain.set(0));

  // ---- five mini markers in front of the blocks (soil core · rod · cage · bucket · dark soil slab)
  const mk = []; const mkAt = [[5.0, 1.2], [10.0, 1.2], [15.0, 1.2], [20.0, 1.2], [25.0, 1.2]];
  { const g0 = new THREE.Group(); [['#7A5636', 0.6], ['#C9A46E', 0.6], ['#A67A4E', 0.35]].reduce((z, [c, h]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, h - 0.02, 20), std(c)); m.position.y = z + h / 2; m.castShadow = true; g0.add(m); return z + h; }, 0); mk.push(g0);
    const g1 = new THREE.Group(); const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.2, 10), std('#FFFFFF', { map: rodTex })); rm.position.y = 1.1; rm.castShadow = true; g1.add(rm); const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.12, 16), std('#5F6F86')); bs.position.y = 0.06; g1.add(bs); mk.push(g1);
    const g2 = new THREE.Group(); const sm = std('#9A9590', { roughness: 0.45, metalness: 0.55 }); for (let i = 0; i < 4; i++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), sm); a.rotation.z = Math.PI / 2; a.position.set(0, 0.15, -0.45 + i * 0.3); g2.add(a); const b2 = a.clone(); b2.rotation.set(Math.PI / 2, 0, 0); b2.position.set(-0.45 + i * 0.3, 0.22, 0); g2.add(b2); }
    [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].forEach(([x, z]) => { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 6), sm); v.position.set(x, 1.1, z); g2.add(v); });
    [[0.7, 0.4], [-0.6, -0.3]].forEach(([x, z]) => { const cb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.18), coverM); cb.position.set(x * 0.5, 0.07, z * 0.5); g2.add(cb); }); mk.push(g2);
    const g3 = new THREE.Group(); const b3 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.9, 20), bucketM); b3.position.y = 0.45; b3.castShadow = true; g3.add(b3); const w3 = new THREE.Mesh(new THREE.CircleGeometry(0.46, 20), std('#5FA8D8', { emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.3 })); w3.rotation.x = -Math.PI / 2; w3.position.y = 0.8; g3.add(w3); mk.push(g3);
    const g4 = new THREE.Group(); const s4 = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.6, 1.1, 3, 0.08), std('#2E2824', { roughness: 1 })); s4.position.y = 0.3; s4.castShadow = true; g4.add(s4);
    const c4 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.04), std('#D93A2B', { emissive: new THREE.Color(RED), emissiveIntensity: 0.4 })); c4.position.set(0.1, 0.61, 0); c4.rotation.y = 0.5; g4.add(c4); mk.push(g4); }
  mk.forEach((g, i) => { g.position.copy(P(mkAt[i][0], mkAt[i][1], ZT + 0.004)); g.scale.setScalar(2.0); add(g); });
  const markers = { at: mkAt.map(([x, y]) => [x, y, ZT + 3.6]), each(ks) { mk.forEach((g, i) => { const k = backOut(clamp(ks[i] || 0)); g.visible = k > 0.01; g.scale.setScalar(2.0 * Math.max(0.001, k)); }); }, set(p) { mk.forEach((g, i) => { const k = backOut(prog(p, i * 0.15, i * 0.15 + 0.4)); g.visible = k > 0.01; g.scale.setScalar(2.0 * Math.max(0.001, k)); }); } };
  R(() => markers.set(0));

  const cams = {
    wide: { s: 14.5, yaw: -0.38, pitch: 1.0, tx: 1060, ty: 610, fx: 15, fy: 15, fz: 6 },
    front: { s: 28, yaw: -0.12, pitch: 1.2, tx: 1080, ty: 560, fx: 15, fy: 4, fz: 3 },
    houses: { s: 19, yaw: -0.3, pitch: 1.1, tx: 1080, ty: 600, fx: 15, fy: 13, fz: 9 },
    pitA: { s: 58, yaw: -0.3, pitch: 1.05, tx: 1160, ty: 560, fx: 6.7, fy: 6.8, fz: 1.6 },
    pitAc: { s: 84, yaw: -0.25, pitch: 1.02, tx: 1180, ty: 560, fx: 6.7, fy: 6.8, fz: 1.2 },
    blockA: { s: 38, yaw: -0.25, pitch: 1.16, tx: 1160, ty: 600, fx: 7.6, fy: 5, fz: 4 },
    blockB: { s: 38, yaw: 0.25, pitch: 1.16, tx: 1160, ty: 600, fx: 23, fy: 5, fz: 3.5 },
    houseB: { s: 26, yaw: 0.32, pitch: 1.12, tx: 1160, ty: 600, fx: 23, fy: 9, fz: 9 },
    core: { s: 50, yaw: 0.4, pitch: 1.15, tx: 1180, ty: 560, fx: 28.5, fy: 3.5, fz: 2.8 },
    markers: { s: 40, yaw: -0.08, pitch: 1.2, tx: 960, ty: 600, fx: 15, fy: 1.5, fz: 0.3 },
    boards: { s: 44, yaw: 0.05, pitch: 1.18, tx: 1180, ty: 540, fx: 17.5, fy: 1, fz: 2 },
    options: { s: 54, yaw: 0.12, pitch: 1.12, tx: 1150, ty: 560, fx: 22.1, fy: 0, fz: 1.6 },
    checklist: { s: 60, yaw: -0.1, pitch: 1.18, tx: 1180, ty: 540, fx: 15, fy: -0.6, fz: 2.8 } };

  const F = { root, W, blocks, band, houses, wallCracks, footA, column, pcc, footCracks, footB, cage, covers, shell, rod, drawing, calendar, contract, checklist, options, core, sun, bucket, sacks: sackSet,
    backfill, helmet, arrows, apron, drain, markers, cams, at: { ZT, ZG, L1, L2, FA, A, B, Y0 }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
