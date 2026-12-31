// Y31 kitchen kit (Vaastu for the kitchen). Self-contained; the compass rose is imported read-only from vaastu.js.
// A sand plot (30×40) with a low compound wall, a single-storey cut-away house (plinth, outer walls of variable height, a main door on the
// road side, a roof slab that lifts away), and a KITCHEN block that slides between corners. The kitchen is a full cut-away room: tall
// exterior walls (east + south) with a window, an exhaust fan box and a second (closable) window; low interior walls with a door gap; an
// L-shaped counter, a stove block with flames + a pot, a sink with a tap + drip, a gas cylinder with a valve ring and a gas line, a drain pipe to
// an outside chamber, a morning light shaft, a curtain, a light bar above the platform, a pendant ceiling light with its counter shadow, a
// socket block, a direction ring of 8 unlabeled segments on the floor and an orange cooking-direction arrow.
// Also: corner footprints, a toilet room, a dining set, a screen wall, a dotted sightline, a ghost upper floor with a toilet + kitchen block
// (stacking), a plan-level pipe (long / short drain), 3D signboards and a compass rose on a pedestal beside the tile.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like entrance19.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Compass: the ROAD SIDE (y = 0) is NORTH, so EAST = the x = 0 side, SOUTH = the back (y = 40), WEST = x = 30. The south-east corner of the
// house is back-left (seen from the road), north-west is front-right, north-east is front-left.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// The framework places the tile top at z = −0.35: the sand slab is −0.35..0.
// Kitchen-local coordinates (kitchen.*): lx from the kitchen's EAST wall (0) to its west wall (10), ly from its NORTH wall (0) to its south wall (11).
// Flicker rule: no two visible surfaces share a plane — decals sit ≥ 0.03 ft proud and use polygonOffset; overlapping walls are inflated 0.03 ft.
import * as THREE from 'three';
import { compassRose } from './vaastu.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const UNIT = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 14), SPH = new THREE.SphereGeometry(1, 12, 8), CONE = new THREE.ConeGeometry(1, 1, 14);
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(UNIT, m); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.visible = Math.abs(x1 - x0) > 0.005 && Math.abs(z1 - z0) > 0.005 && Math.abs(y1 - y0) > 0.005;
  me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
const flat = (w, h, m, parent, x, y, z) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.rotation.x = -Math.PI / 2; me.position.copy(P(x, y, z)); parent.add(me); return me; };
const Y = new THREE.Vector3(0, 1, 0);
// orient a unit cylinder / cone between two points (plan coords → local P)
function between(me, a, b, r) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); me.visible = L > 0.01; if (!me.visible) return;
  me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(Y, d.normalize()); me.scale.set(r, L, r); }

// a polyline pipe made of cylinder segments + joint spheres, revealed by p (0..1) along its length
function pipePool(parent, n = 24, r = 0.12) {
  const m = std('#9AA7B6', { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0, transparent: true });
  const segs = [], joints = []; for (let i = 0; i < n; i++) { const s = new THREE.Mesh(CYL, m); s.castShadow = true; parent.add(s); segs.push(s); const j = new THREE.Mesh(SPH, m); parent.add(j); joints.push(j); }
  const api = { m, xr: 0, xray(a) { api.xr = a; m.depthTest = a < 0.5; m.opacity = a > 0.5 ? 0.92 : 1; segs.concat(joints).forEach((o) => (o.renderOrder = a > 0.5 ? 12 : 0)); },
    set(p, pts, color = '#9AA7B6', glow = 0, rr = r) {
    segs.forEach((s) => (s.visible = false)); joints.forEach((j) => (j.visible = false)); if (p <= 0.001 || !pts || pts.length < 2) return;
    m.color.set(color); m.emissive.set(color); m.emissiveIntensity = glow; api.xray(api.xr);
    const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
    let left = tot * clamp(p); for (let i = 0; i < L.length && i < n; i++) { if (left <= 0) break; const u = Math.min(1, left / L[i]); const a = pts[i], b = pts[i + 1];
      const e = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; between(segs[i], a, e, rr); const j = joints[i]; j.visible = true; j.position.copy(P(...a)); j.scale.setScalar(rr * 1.15); left -= L[i];
      if (u < 1 || i === L.length - 1) { const j2 = joints[i + 1] || joints[i]; j2.visible = true; j2.position.copy(P(...e)); j2.scale.setScalar(rr * 1.15); } } } };
  return api;
}
// arrows (shaft + head) between two points
function arrowPool(parent, n = 12) {
  const list = []; for (let i = 0; i < n; i++) { const m = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    const sh = new THREE.Mesh(CYL, m), hd = new THREE.Mesh(CONE, m); sh.renderOrder = hd.renderOrder = 9; parent.add(sh, hd); list.push({ m, sh, hd }); }
  return { hide() { list.forEach((a) => (a.sh.visible = a.hd.visible = false)); },
    put(i, a, b, color = TEAL, op = 1, r = 0.11) { const A = list[i]; if (!A || op <= 0.01) return; A.m.color.set(color); A.m.opacity = clamp(op);
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), hl = Math.min(0.9, L * 0.35), k = (L - hl) / L; const mid = [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];
      between(A.sh, a, mid, r); A.sh.visible = true; between(A.hd, mid, b, 1); A.hd.scale.set(r * 3, hl, r * 3); A.hd.visible = true; } };
}
// small sphere pool (drops, steam, smoke)
function ballPool(parent, n, color, op = 1) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, toneMapped: false, depthWrite: false }); const list = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(SPH, m); b.renderOrder = 9; b.visible = false; parent.add(b); list.push(b); }
  return { m, list, hide() { list.forEach((b) => (b.visible = false)); }, put(i, p, r) { const b = list[i]; if (!b) return; b.visible = r > 0.005; b.position.copy(P(...p)); b.scale.setScalar(Math.max(0.001, r)); } };
}

export function buildKitchen(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => { root.add(o); return o; };
  const resets = [];
  const SAND = std('#E6C89E', { roughness: 0.95 }), CREAM = std('#F3E6D2', { roughness: 0.75 }), CREAM2 = std('#E9D8BF', { roughness: 0.8 }), FLOOR = std('#F7EEE2', { roughness: 0.6 });
  const PLINTH = std('#D9C3A3', { roughness: 0.85 }), FRAME = std('#6E4128', { roughness: 0.6 }), WOOD = std('#A0603A', { roughness: 0.55 });
  const METAL = std('#4D5C6E', { roughness: 0.45, metalness: 0.4 }), STEEL = std('#BCC6D0', { roughness: 0.3, metalness: 0.6 }), KERB = std('#C9C2B6', { roughness: 0.8 });

  // ---- sand plot + low compound wall with an open gate gap (front, x 8.5..12.5)
  box(root, 0, 30, 0, 40, -0.35, 0, SAND, false);
  const CWH = 1.6, CWT = 0.5;
  box(root, 0, CWT, 0, 40, -0.05, CWH, CREAM2); box(root, 30 - CWT, 30, 0, 40, -0.05, CWH, CREAM2); box(root, CWT, 30 - CWT, 40 - CWT, 40, -0.05, CWH, CREAM2);
  box(root, CWT, 8.0, 0, CWT, -0.05, CWH, CREAM2); box(root, 13.0, 30 - CWT, 0, CWT, -0.05, CWH, CREAM2);
  box(root, 7.4, 8.0, -0.1, CWT + 0.1, -0.05, CWH + 0.45, CREAM); box(root, 13.0, 13.6, -0.1, CWT + 0.1, -0.05, CWH + 0.45, CREAM);
  box(root, 8.6, 12.4, 0.6, 5.9, -0.35, 0.04, KERB, false);   // path from the gate to the steps

  // ---- house shell: plinth x 3..27, y 6..36; outer walls of variable height (cut-away), main door gap on the north (road) wall
  const ZF = 1.2, T = 0.5, HX0 = 3, HX1 = 27, HY0 = 6, HY1 = 36, DOORX = 10.3, DW = 3.0;
  box(root, HX0, HX1, HY0, HY1, 0, ZF - 0.02, PLINTH); const floor = box(root, HX0 + 0.05, HX1 - 0.05, HY0 + 0.05, HY1 - 0.05, ZF - 0.02, ZF, FLOOR); floor.castShadow = false;
  const wN1 = box(root, 0, 1, 0, 1, 0, 1, CREAM), wN2 = box(root, 0, 1, 0, 1, 0, 1, CREAM), wNt = box(root, 0, 1, 0, 1, 0, 1, CREAM), wS = box(root, 0, 1, 0, 1, 0, 1, CREAM), wE = box(root, 0, 1, 0, 1, 0, 1, CREAM), wW = box(root, 0, 1, 0, 1, 0, 1, CREAM);
  const dpA = box(root, 0, 1, 0, 1, 0, 1, FRAME), dpB = box(root, 0, 1, 0, 1, 0, 1, FRAME);
  const leafG = new THREE.Group(); add(leafG); const leaf = new THREE.Mesh(UNIT, WOOD); leaf.castShadow = true; leafG.add(leaf);
  const step1 = box(root, DOORX - DW / 2 - 0.6, DOORX + DW / 2 + 0.6, 4.4, 5.99, 0, 0.6, std('#E3D3BC')), step2 = box(root, DOORX - DW / 2 - 0.3, DOORX + DW / 2 + 0.3, 5.2, 5.99, 0.6, ZF - 0.03, std('#E3D3BC'));
  const house = { h: 2.2, ZF, DOORX, dx: DOORX, door: [DOORX, HY0 + T / 2],
    setDoor(x = DOORX) { house.dx = x; house.door = [x, HY0 + T / 2]; setBox(step1, x - DW / 2 - 0.6, x + DW / 2 + 0.6, 4.4, 5.99, 0, 0.6); setBox(step2, x - DW / 2 - 0.3, x + DW / 2 + 0.3, 5.2, 5.99, 0.6, ZF - 0.03); house.walls(house.h); },
    walls(h = 2.2) { house.h = h; const z0 = ZF, z1 = ZF + h, a = house.dx - DW / 2, b = house.dx + DW / 2, DH = 6.8;
      setBox(wN1, HX0, a, HY0, HY0 + T, z0, z1); setBox(wN2, b, HX1, HY0, HY0 + T, z0, z1); setBox(wNt, a, b, HY0, HY0 + T, ZF + DH, Math.max(ZF + DH, z1));
      setBox(wS, HX0, HX1, HY1 - T, HY1, z0, z1); setBox(wE, HX0, HX0 + T, HY0 + T, HY1 - T, z0, z1); setBox(wW, HX1 - T, HX1, HY0 + T, HY1 - T, z0, z1);
      const fh = Math.min(DH, h + 0.25); setBox(dpA, a, a + 0.25, HY0 - 0.04, HY0 + T + 0.04, z0, z0 + fh); setBox(dpB, b - 0.25, b, HY0 - 0.04, HY0 + T + 0.04, z0, z0 + fh);
      leafG.position.copy(P(a + 0.28, HY0 + T / 2, ZF)); leaf.scale.set(DW - 0.58, Math.max(0.001, Math.min(DH - 0.1, h - 0.05)), 0.16); leaf.position.set((DW - 0.58) / 2, leaf.scale.y / 2, 0); },
    open(a) { leafG.rotation.y = -clamp(a) * 1.5; } };
  resets.push(() => { house.h = 2.2; house.setDoor(DOORX); house.open(0.85); });
  // roof slab (lifts away in the opening)
  const roof = box(root, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, 0, 1, CREAM2);
  const roofApi = { set(p) { const e = ease(p); setBox(roof, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, ZF + 7.52 + 8 * (1 - e), ZF + 8.12 + 8 * (1 - e)); roof.visible = p > 0.01; } };
  resets.push(() => roofApi.set(0));

  // ---- corner footprints on the house floor (outline + soft fill), for the placement beats
  const CORNERS = { SE: [3, 25], NE: [3, 6], NW: [17, 6], SW: [17, 25], MID: [9.5, 14.5] };
  const KW = 10, KD = 11;
  const marks = {}; Object.entries(CORNERS).forEach(([k, [x0, y0]]) => { const g = new THREE.Group(); add(g);
    const fm = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const f = flat(KW - 0.8, KD - 0.8, fm, g, x0 + KW / 2, y0 + KD / 2, ZF + 0.035); f.renderOrder = 5;
    const lm = new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, toneMapped: false }); const q = 0.4;
    const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([P(x0 + q, y0 + q, ZF + 0.05), P(x0 + KW - q, y0 + q, ZF + 0.05), P(x0 + KW - q, y0 + KD - q, ZF + 0.05), P(x0 + q, y0 + KD - q, ZF + 0.05)]), lm); l.renderOrder = 6; g.add(l);
    marks[k] = { g, fm, lm, c: [x0 + KW / 2, y0 + KD / 2] }; });
  const corners = { pos: CORNERS, centre: (k) => marks[k].c,
    mark(k, a, color = ORANGE, fill = 0.55) { const m = marks[k]; if (!m) return; m.g.visible = a > 0.01; m.fm.color.set(color); m.fm.opacity = fill * clamp(a); m.lm.color.set(color === ORANGE ? '#FFD2B8' : color); m.lm.opacity = clamp(a); } };
  resets.push(() => Object.keys(marks).forEach((k) => corners.mark(k, 0)));

  // ---- toilet room (south-west corner, back-right): low walls, blue tile floor, a WC
  const toilet = new THREE.Group(); add(toilet); const TX0 = 20, TX1 = 27, TY0 = 28, TY1 = 36, TL = 2.8;
  { const tm = std('#EAF0F4', { roughness: 0.6 }); const tf = std('#9CC0DA', { roughness: 0.5 });
    box(toilet, TX0 + 0.3, TX1 - 0.5, TY0 + 0.3, TY1 - 0.5, ZF, ZF + 0.05, tf, false);
    box(toilet, TX0, TX0 + 0.4, TY0, TY1 + 0.03, ZF, ZF + TL, tm); box(toilet, TX0 + 0.4, TX0 + 2.2, TY0, TY0 + 0.4, ZF, ZF + TL, tm); box(toilet, TX0 + 4.6, TX1 + 0.03, TY0, TY0 + 0.4, ZF, ZF + TL, tm);
    box(toilet, TX1 - 0.53, TX1 + 0.03, TY0 + 0.4, TY1 + 0.03, ZF, ZF + TL + 0.06, tm); box(toilet, TX0 + 0.4, TX1 - 0.53, TY1 - 0.53, TY1 + 0.03, ZF, ZF + TL + 0.06, tm);
    const wc = std('#FFFFFF', { roughness: 0.35 }); box(toilet, 24.0, 25.6, 33.4, 35.4, ZF + 0.05, ZF + 1.4, wc); const bowl = new THREE.Mesh(CYL, wc); bowl.position.copy(P(24.8, 32.5, ZF + 0.75)); bowl.scale.set(0.75, 1.4, 0.95); bowl.castShadow = true; toilet.add(bowl); }
  const toiletApi = { c: [(TX0 + TX1) / 2, (TY0 + TY1) / 2], set(p) { toilet.visible = p > 0.01; toilet.scale.set(1, Math.max(0.001, ease(p)), 1); } };
  resets.push(() => toiletApi.set(1));

  // ---- dining set (table + 4 stools + rug), movable
  const dining = new THREE.Group(); add(dining);
  { const rugM = new THREE.MeshBasicMaterial(decal({ color: '#D8B48A', transparent: true, opacity: 0.85, depthWrite: false })); const rug = flat(7.2, 6.0, rugM, dining, 0, 0, ZF + 0.065); rug.renderOrder = 4;
    const tw = std('#B07A4E', { roughness: 0.55 }); box(dining, -2.2, 2.2, -1.4, 1.4, ZF + 2.3, ZF + 2.55, tw); [[-1.9, -1.1], [1.9, -1.1], [-1.9, 1.1], [1.9, 1.1]].forEach(([x, y]) => box(dining, x - 0.15, x + 0.15, y - 0.15, y + 0.15, ZF, ZF + 2.3, tw));
    const sm = std('#E3C9A2', { roughness: 0.7 }); [[-1.1, -2.1], [1.1, -2.1], [-1.1, 2.1], [1.1, 2.1]].forEach(([x, y]) => box(dining, x - 0.55, x + 0.55, y - 0.45, y + 0.45, ZF, ZF + 1.5, sm)); }
  const diningApi = { x: 18, y: 21, set(p, x = 18, y = 21) { dining.visible = p > 0.01; diningApi.x = x; diningApi.y = y; dining.position.copy(P(x, y, 0)); dining.scale.set(1, Math.max(0.001, backOut(p)), 1); },
    glow: null };
  resets.push(() => diningApi.set(1, 18, 21));

  // ---- screen wall (blocks the sightline from the main door), dotted sightline
  const SCM = std('#F3E6D2', { roughness: 0.75, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const scr = box(root, 0, 1, 0, 1, 0, 1, SCM);
  const screen = { pos: [DOORX, 11.2], set(p, x = DOORX, y = 11.2, w = 4.4, glow = 0) { screen.pos = [x, y]; setBox(scr, x - w / 2, x + w / 2, y - 0.2, y + 0.2, ZF, ZF + 2.8 * Math.max(0.003, ease(p))); scr.visible = p > 0.01; SCM.emissiveIntensity = 0.5 * clamp(glow); } };
  resets.push(() => screen.set(0));
  const dotM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, toneMapped: false, depthWrite: false }); const dots = []; const dotG = new THREE.CylinderGeometry(0.28, 0.28, 0.05, 16);
  for (let i = 0; i < 60; i++) { const d = add(new THREE.Mesh(dotG, dotM)); d.renderOrder = 7; dots.push(d); }
  const sight = { set(p, pts, color = ORANGE, a = 1, gap = 0.9) { dots.forEach((d) => (d.visible = false)); if (p <= 0.001 || !pts || pts.length < 2) return; dotM.color.set(color); dotM.opacity = clamp(a);
    const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
    const n = Math.min(dots.length, Math.floor(tot / gap) + 1), show = tot * clamp(p);
    for (let k = 0; k < n; k++) { const s = k * gap; if (s > show) break; let r = s, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const u = L[i] ? Math.min(1, r / L[i]) : 0;
      const A = pts[i], B = pts[i + 1]; const d = dots[k]; d.visible = true; d.position.copy(P(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 0.05)); d.scale.setScalar(Math.max(0.001, backOut(clamp((show - s) / 1.2)))); } } };
  resets.push(() => sight.set(0));

  // ---- plan-level pipe (the long red drain / the short teal drain) + an outside inspection chamber
  const planPipe = pipePool(root, 16, 0.22), planPipe2 = pipePool(root, 16, 0.22);
  const chamber = box(root, 0, 1, 0, 1, 0, 1, std('#8E99A6', { roughness: 0.7 }));
  const drains = { set: (p, pts, color = RED, glow = 0.6) => planPipe.set(p, pts, color, glow), set2: (p, pts, color = TEAL, glow = 0.6) => planPipe2.set(p, pts, color, glow),
    chamber(a, x = 1.4, y = 30) { setBox(chamber, x - 0.8, x + 0.8, y - 0.8, y + 0.8, -0.3, 0.25 * Math.max(0.01, ease(a))); chamber.visible = a > 0.01; } };
  resets.push(() => { planPipe.set(0); planPipe2.set(0); drains.chamber(0); });

  // ================= THE KITCHEN (group K, origin at its north-east inner corner in plan: x = kx, y = ky) =================
  const K = new THREE.Group(); add(K);
  const KH = 7.56, KL = 2.8, CT = ZF + 2.95;   // tall wall height, low wall height, counter top
  const KWALL = std('#F6EADA', { roughness: 0.75, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const tileTex = tex(512, 512, (x) => { x.fillStyle = '#EFE4D2'; x.fillRect(0, 0, 512, 512); x.strokeStyle = 'rgba(150,120,90,0.35)'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); } });
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping; tileTex.repeat.set(1.2, 1.3);
  box(K, 0.45, KW - 0.35, 0.35, KD - 0.45, ZF, ZF + 0.05, std('#EFE4D2', { map: tileTex, roughness: 0.55 }), false);
  // tall walls (east + south) in a group that can squash to the low height ("block" mode for plan views)
  const tall = new THREE.Group(); tall.position.copy(P(0, 0, ZF)); K.add(tall); const tz = (z) => z - ZF;   // tall-group local: z measured from the floor
  const tb = (x0, x1, y0, y1, z0, z1, m = KWALL) => box(tall, x0, x1, y0, y1, tz(z0), tz(z1), m);
  const WIN1 = { y0: 3.5, y1: 5.9, z0: ZF + 4.0, z1: ZF + 6.4 }, WIN2 = { x0: 4.0, x1: 6.6, z0: ZF + 4.0, z1: ZF + 6.4 };
  // east wall (lx −0.03..0.53) with the window hole
  tb(-0.03, 0.53, -0.03, WIN1.y0, ZF, ZF + KH); tb(-0.03, 0.53, WIN1.y1, KD + 0.03, ZF, ZF + KH); tb(-0.03, 0.53, WIN1.y0, WIN1.y1, ZF, WIN1.z0); tb(-0.03, 0.53, WIN1.y0, WIN1.y1, WIN1.z1, ZF + KH);
  // south wall (ly 10.47..11.03) with the second window hole (filled until it opens)
  tb(0.53, WIN2.x0, KD - 0.53, KD + 0.03, ZF, ZF + KH); tb(WIN2.x1, KW + 0.03, KD - 0.53, KD + 0.03, ZF, ZF + KH); tb(WIN2.x0, WIN2.x1, KD - 0.53, KD + 0.03, ZF, WIN2.z0); tb(WIN2.x0, WIN2.x1, KD - 0.53, KD + 0.03, WIN2.z1, ZF + KH);
  const fill2 = tb(WIN2.x0, WIN2.x1, KD - 0.5, KD, WIN2.z0, WIN2.z1);
  // window frames + glass
  const WF = std('#5C6B7C', { roughness: 0.5, metalness: 0.2 }); const glassM = new THREE.MeshStandardMaterial({ color: '#BFE3F2', transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.1, depthWrite: false });
  const frameAround = (vertical, a0, a1, z0, z1, c, thick) => { const fr = 0.16; if (vertical === 'E') { tb(-0.06, 0.6, a0 - fr, a0, z0, z1, WF); tb(-0.06, 0.6, a1, a1 + fr, z0, z1, WF); tb(-0.06, 0.6, a0 - fr, a1 + fr, z0 - fr, z0, WF); tb(-0.06, 0.6, a0 - fr, a1 + fr, z1, z1 + fr, WF);
      tb(-0.06, 0.6, (a0 + a1) / 2 - 0.05, (a0 + a1) / 2 + 0.05, z0, z1, WF); const g = new THREE.Mesh(new THREE.PlaneGeometry(a1 - a0, z1 - z0), glassM); g.rotation.y = Math.PI / 2; g.position.copy(P(0.25, (a0 + a1) / 2, tz((z0 + z1) / 2))); tall.add(g); return g; }
    const g0 = []; g0.push(tb(a0 - fr, a0, KD - 0.56, KD + 0.06, z0, z1, WF), tb(a1, a1 + fr, KD - 0.56, KD + 0.06, z0, z1, WF), tb(a0 - fr, a1 + fr, KD - 0.56, KD + 0.06, z0 - fr, z0, WF), tb(a0 - fr, a1 + fr, KD - 0.56, KD + 0.06, z1, z1 + fr, WF));
    const g = new THREE.Mesh(new THREE.PlaneGeometry(a1 - a0, z1 - z0), glassM); g.position.copy(P((a0 + a1) / 2, KD - 0.25, tz((z0 + z1) / 2))); tall.add(g); g0.push(g); return g0; };
  frameAround('E', WIN1.y0, WIN1.y1, WIN1.z0, WIN1.z1); const win2parts = frameAround('S', WIN2.x0, WIN2.x1, WIN2.z0, WIN2.z1);
  // low interior walls: west (lx 9.6..10.03) and north (ly −0.03..0.43) with the kitchen door gap (centre doorC, width 2.6)
  const wWest = box(K, KW - 0.43, KW + 0.03, 0.43, KD - 0.53, ZF, ZF + KL, KWALL);
  const wNa = box(K, 0, 1, 0, 1, 0, 1, KWALL), wNb = box(K, 0, 1, 0, 1, 0, 1, KWALL); const kdA = box(K, 0, 1, 0, 1, 0, 1, FRAME), kdB = box(K, 0, 1, 0, 1, 0, 1, FRAME);
  const kdoor = { c: 7.3, w: 2.6, set(c = 7.3, w = 2.6) { kdoor.c = c; kdoor.w = w; const a = c - w / 2, b = c + w / 2; setBox(wNa, -0.03, a, -0.03, 0.43, ZF, ZF + KL); setBox(wNb, b, KW + 0.03, -0.03, 0.43, ZF, ZF + KL);
    setBox(kdA, a, a + 0.18, -0.07, 0.47, ZF, ZF + KL + 0.08); setBox(kdB, b - 0.18, b, -0.07, 0.47, ZF, ZF + KL + 0.08); } };
  // glow overlay on the kitchen floor (placement beats)
  const kgM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const kglow = flat(KW - 0.9, KD - 0.9, kgM, K, KW / 2, KD / 2, ZF + 0.075); kglow.renderOrder = 6;

  // ---- counter: L along the east wall (lx 0.53..2.7) and the south wall (ly 8.3..10.47)
  const cabTex = tex(512, 256, (x) => { x.fillStyle = '#C99A6B'; x.fillRect(0, 0, 512, 256); x.strokeStyle = 'rgba(90,50,25,0.55)'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { x.strokeRect(10 + i * 125, 22, 113, 214); x.fillStyle = 'rgba(90,50,25,0.6)'; x.fillRect(52 + i * 125, 40, 30, 7); } });
  const CAB = std('#C99A6B', { map: cabTex, roughness: 0.6 }), TOP = std('#AEB6C0', { roughness: 0.35, metalness: 0.05, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  box(K, 0.53, 2.65, 0.55, KD - 0.53, ZF + 0.05, CT - 0.25, CAB); box(K, 2.65, 7.6, 8.4, KD - 0.53, ZF + 0.05, CT - 0.25, CAB);
  box(K, 0.53, 2.9, 0.45, KD - 0.53, CT - 0.25, CT, TOP); box(K, 2.9, 7.8, 8.2, KD - 0.53, CT - 0.25, CT, TOP);
  // clear counter stretch highlight (teal decal on the top between sink and stove)
  const strM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const stretch = flat(1, 1, strM, K, 1.7, 4, CT + 0.03); stretch.renderOrder = 6;
  // counter shadow under a single ceiling light (dark ellipse) and the light bar above the platform
  const shTex = tex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,0.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const shM = new THREE.MeshBasicMaterial(decal({ map: shTex, color: '#1A1020', transparent: true, opacity: 0, depthWrite: false })); const shadowSpot = flat(2.1, 3.0, shM, K, 1.75, 4.4, CT + 0.05); shadowSpot.renderOrder = 7;
  const barM = new THREE.MeshStandardMaterial({ color: '#FFF4DC', emissive: new THREE.Color('#FFE7B0'), emissiveIntensity: 0, roughness: 0.4 }); const bar = box(K, 0.53, 0.78, 0.9, 9.2, CT + 0.55, CT + 0.72, barM);
  const barGlowM = new THREE.MeshBasicMaterial(decal({ color: '#FFE2A6', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, map: shTex.clone() }));
  const barGlow = flat(2.2, 8.8, barGlowM, K, 1.75, 5.05, CT + 0.07); barGlow.renderOrder = 8;
  // pendant ceiling light on a beam from the south wall
  const beam = box(K, 4.6, 5.0, 4.6, KD - 0.53, ZF + KH - 0.45, ZF + KH - 0.15, KWALL); const cord = box(K, 4.77, 4.83, 5.0, 5.06, ZF + 6.3, ZF + KH - 0.45, METAL);
  const bulbM = new THREE.MeshStandardMaterial({ color: '#FFF6E0', emissive: new THREE.Color('#FFE2A6'), emissiveIntensity: 0, roughness: 0.3 }); const shade = new THREE.Mesh(CONE, std('#E9D8BF')); shade.scale.set(0.7, 0.55, 0.7); shade.position.copy(P(4.8, 5.03, ZF + 6.3)); K.add(shade);
  const bulb = new THREE.Mesh(SPH, bulbM); bulb.scale.setScalar(0.28); bulb.position.copy(P(4.8, 5.03, ZF + 5.95)); K.add(bulb);
  const pend = { set(on, light = 0) { [beam, cord, shade, bulb].forEach((m) => (m.visible = on > 0.01)); bulbM.emissiveIntensity = 2.0 * clamp(light); } };
  // socket block (south wall above the south counter)
  const sockTex = tex(256, 128, (x) => { x.fillStyle = '#FFFFFF'; x.beginPath(); x.roundRect(4, 4, 248, 120, 16); x.fill(); x.fillStyle = '#3A4654'; [64, 192].forEach((c) => { x.beginPath(); x.arc(c - 16, 54, 9, 0, 7); x.arc(c + 16, 54, 9, 0, 7); x.fill(); x.beginPath(); x.arc(c, 84, 10, 0, 7); x.fill(); }); });
  const sockM = new THREE.MeshStandardMaterial({ map: sockTex, emissive: new THREE.Color(TEAL), emissiveIntensity: 0, roughness: 0.5 }); const sock = box(K, 6.6, 7.6, KD - 0.66, KD - 0.5, CT + 0.45, CT + 0.95, sockM);
  const socket = { pos: [7.1, KD - 0.7, CT + 0.7], glow(a, c = TEAL) { sockM.emissive.set(c); sockM.emissiveIntensity = 0.9 * clamp(a); } };

  // ---- stove block (2 burners, flames, a pot). Placed by a path parameter along the L, or explicitly.
  const stoveG = new THREE.Group(); K.add(stoveG);
  { box(stoveG, -0.65, 0.65, -0.85, 0.85, 0, 0.26, std('#2E3540', { roughness: 0.35, metalness: 0.5 })); box(stoveG, -0.6, 0.6, -0.8, 0.8, 0.26, 0.3, std('#1E242C', { roughness: 0.2, metalness: 0.4 }));
    box(stoveG, 0.62, 0.7, -0.6, 0.6, 0.06, 0.2, STEEL); }
  const flameM = new THREE.MeshBasicMaterial({ color: '#FF8A2A', transparent: true, opacity: 0.95, toneMapped: false, depthWrite: false }), flameM2 = new THREE.MeshBasicMaterial({ color: '#FFD873', transparent: true, opacity: 0.95, toneMapped: false, depthWrite: false });
  const flames = []; [[-0.05, -0.42], [-0.05, 0.42]].forEach(([x, y]) => { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 6, 20), STEEL); ring.rotation.x = Math.PI / 2; ring.position.copy(P(x, y, 0.32)); stoveG.add(ring);
    const f1 = new THREE.Mesh(CONE, flameM), f2 = new THREE.Mesh(CONE, flameM2); f1.position.copy(P(x, y, 0.45)); f2.position.copy(P(x, y, 0.42)); f1.renderOrder = f2.renderOrder = 10; stoveG.add(f1, f2); flames.push([f1, f2]); });
  const pot = new THREE.Group(); stoveG.add(pot); { const pm = std('#9EAAB6', { roughness: 0.3, metalness: 0.6 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.55, 20), pm); c.position.copy(P(-0.05, 0.42, 0.62)); c.castShadow = true; pot.add(c);
    const h = new THREE.Mesh(UNIT, METAL); h.scale.set(0.1, 0.06, 0.6); h.position.copy(P(-0.05, -0.05, 0.75)); pot.add(h); }
  const STOVE_E = (ly) => [1.65, ly, -Math.PI / 2 * 0];   // on the east leg: centre lx 1.65, faces west (cook stands west of it, facing east)
  const stove = { lx: 1.65, ly: 7.0, rot: 0,
    // u along the counter: 0..1 = east leg from ly 1.4 to ly 8.4; 1..2 = round the corner onto the south leg (lx 3.4 .. 6.6)
    at(u) { if (u <= 1) return [1.65, lerp(1.4, 8.4, u), 0]; const v = clamp(u - 1); const k = ease(clamp(v * 1.6)); return [lerp(1.65, lerp(3.6, 6.6, clamp((v - 0.35) / 0.65)), k), lerp(8.4, 9.35, k), lerp(0, -Math.PI / 2, k)]; },
    place(lx, ly, rot = 0) { stove.lx = lx; stove.ly = ly; stove.rot = rot; stoveG.position.copy(P(lx, ly, CT)); stoveG.rotation.y = rot; },
    set(u) { const [x, y, r] = stove.at(u); stove.place(x, y, r); },
    flame(a, t = 0) { flames.forEach(([f1, f2], i) => { const fl = 1 + 0.12 * Math.sin(t * 23 + i * 2) + 0.08 * Math.sin(t * 37 + i); const s = clamp(a); f1.visible = f2.visible = s > 0.01; f1.scale.set(0.22 * s, 0.55 * s * fl, 0.22 * s); f2.scale.set(0.12 * s, 0.32 * s * fl, 0.12 * s); f1.position.y = 0.3 + 0.27 * s * fl; f2.position.y = 0.3 + 0.16 * s * fl; }); },
    pot(a) { pot.visible = a > 0.01; pot.scale.setScalar(Math.max(0.001, backOut(a))); },
    world(dz = 0.6) { return [stove.lx, stove.ly, CT + dz]; } };
  // ---- sink (on the east leg) with a tap and a drip
  const sinkG = new THREE.Group(); K.add(sinkG);
  { box(sinkG, -0.75, 0.75, -0.95, 0.95, 0, 0.05, STEEL, false); box(sinkG, -0.6, 0.6, -0.8, 0.8, 0.05, 0.07, std('#7C8A99', { roughness: 0.25, metalness: 0.5 }), false);
    const tp = new THREE.Mesh(CYL, STEEL); tp.scale.set(0.07, 0.9, 0.07); tp.position.copy(P(-0.92, 0, 0.45)); sinkG.add(tp); const sp = new THREE.Mesh(CYL, STEEL); sp.scale.set(0.06, 0.6, 0.06); sp.rotation.z = Math.PI / 2; sp.position.copy(P(-0.65, 0, 0.88)); sinkG.add(sp); }
  const dripM = new THREE.MeshBasicMaterial({ color: '#8FD3F5', transparent: true, opacity: 0.95, toneMapped: false }); const drip = new THREE.Mesh(SPH, dripM); drip.renderOrder = 9; sinkG.add(drip);
  const sink = { lx: 1.65, ly: 2.3, place(ly, lx = 1.65) { sink.ly = ly; sink.lx = lx; sinkG.position.copy(P(lx, ly, CT)); },
    drip(ph) { drip.visible = ph > 0 && ph < 1; if (!drip.visible) return; drip.position.copy(P(-0.37, 0, 0.8 - 0.75 * ph * ph)); drip.scale.setScalar(0.07 * (ph < 0.15 ? ph / 0.15 : 1)); },
    world(dz = 0.4) { return [sink.lx, sink.ly, CT + dz]; } };
  // ---- gas cylinder (standing in the south-west corner of the kitchen) + valve ring + gas line + vent grille
  const CYLX = 8.6, CYLY = 9.5; const cylM = std('#B9C7D6', { roughness: 0.4, metalness: 0.25, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const gasCyl = new THREE.Group(); K.add(gasCyl); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.0, 22), cylM); b.position.copy(P(0, 0, 0.4 + 1.0)); b.castShadow = true; gasCyl.add(b);
    const tp = new THREE.Mesh(new THREE.SphereGeometry(0.55, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), cylM); tp.position.copy(P(0, 0, 2.4)); gasCyl.add(tp); const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 22), METAL); ft.position.copy(P(0, 0, 0.2)); gasCyl.add(ft);
    const v = new THREE.Mesh(CYL, METAL); v.scale.set(0.12, 0.35, 0.12); v.position.copy(P(0, 0, 3.0)); gasCyl.add(v); }
  gasCyl.position.copy(P(CYLX, CYLY, ZF + 0.05));
  const valveM = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const valve = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 30), valveM); valve.rotation.x = Math.PI / 2; valve.position.copy(P(CYLX, CYLY, ZF + 3.15)); valve.renderOrder = 9; K.add(valve);
  const gasLine = pipePool(K, 8, 0.07); const GASPTS = () => [[CYLX, CYLY, ZF + 3.2], [CYLX, KD - 0.68, ZF + 3.55], [0.72, KD - 0.68, ZF + 3.55], [0.72, stove.ly + 0.9, ZF + 3.55], [0.72, stove.ly + 0.9, CT + 0.15]];
  const ventTex = tex(256, 160, (x) => { x.fillStyle = '#5C6B7C'; x.beginPath(); x.roundRect(0, 0, 256, 160, 14); x.fill(); x.fillStyle = '#1E2A36'; for (let i = 0; i < 6; i++) x.fillRect(20, 16 + i * 23, 216, 12); });
  const ventM = new THREE.MeshBasicMaterial(decal({ map: ventTex, transparent: true, opacity: 1, toneMapped: false })); const vent = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), ventM); vent.position.copy(P(CYLX, KD - 0.58, ZF + 4.2)); vent.renderOrder = 6; K.add(vent);
  const gas = { pos: [CYLX, CYLY, ZF + 3.0], cylGlow(a, c = ORANGE) { cylM.emissive.set(c); cylM.emissiveIntensity = 0.5 * clamp(a); }, valve(a) { valve.visible = a > 0.01; valveM.opacity = clamp(a); valve.scale.setScalar(Math.max(0.001, backOut(a))); },
    line(p = 1, glow = 0, c = '#C9A65A') { gasLine.set(p, GASPTS(), c, glow); } };
  // ---- drain from the sink: down outside the east wall to a chamber on the sand
  const drainK = pipePool(K, 6, 0.16); const drainChamber = box(K, -2.6, -1.2, 1.6, 3.0, -0.3, 0.3, std('#8E99A6', { roughness: 0.7 }));
  const drainPts = () => [[1.65, sink.ly, CT - 0.2], [1.65, sink.ly, ZF - 0.35], [-1.9, sink.ly, ZF - 0.35], [-1.9, sink.ly, 0.3]];
  // xray: drawn through the floor / walls (the pipe runs below the floor) when highlighted
  const drain = { set(p = 1, glow = 0, c = '#8E99A6', xray = 0) { drainK.xr = xray; drainK.set(p, drainPts(), c, glow); drainChamber.visible = p > 0.01; } };
  // ---- platform glow (counter top emissive) for the "fixed" beat
  const platform = { glow(a, c = ORANGE) { TOP.color.set('#AEB6C0').lerp(new THREE.Color(c), 0.8 * clamp(a)); TOP.emissive.set(c); TOP.emissiveIntensity = 0.35 * clamp(a); } };
  // ---- exhaust fan box on the east wall above the stove + ducts (red: into an inner shaft; teal: straight out)
  const exG = new THREE.Group(); tall.add(exG); const EXY = 7.0, EXZ = ZF + 5.6;
  const exM = std('#DCE3EA', { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  box(exG, -0.35, 0.85, EXY - 0.75, EXY + 0.75, tz(EXZ - 0.7), tz(EXZ + 0.7), exM);
  const fanTex = tex(256, 256, (x) => { x.fillStyle = '#2B3642'; x.beginPath(); x.arc(128, 128, 118, 0, 7); x.fill(); x.strokeStyle = '#9FB0C2'; x.lineWidth = 8; for (let r = 40; r < 120; r += 26) { x.beginPath(); x.arc(128, 128, r, 0, 7); x.stroke(); } });
  const fanFace = new THREE.Mesh(new THREE.CircleGeometry(0.6, 32), new THREE.MeshBasicMaterial(decal({ map: fanTex, toneMapped: false }))); fanFace.rotation.y = Math.PI / 2; fanFace.position.copy(P(0.88, EXY, tz(EXZ))); exG.add(fanFace);
  const blades = new THREE.Group(); blades.position.copy(P(0.93, EXY, tz(EXZ))); exG.add(blades); [0, 1, 2].forEach((i) => { const b = new THREE.Mesh(UNIT, std('#E9EEF3')); b.scale.set(0.03, 0.16, 0.95); b.rotation.x = i * Math.PI / 3; blades.add(b); });
  const ductM = std('#B7C2CD', { roughness: 0.45, metalness: 0.3, emissive: new THREE.Color(RED), emissiveIntensity: 0 }), ductOM = std('#B7C2CD', { roughness: 0.45, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const ductIn = new THREE.Group(); tall.add(ductIn); box(ductIn, 0.85, 8.4, EXY - 0.35, EXY + 0.35, tz(ZF + 6.5), tz(ZF + 7.1), ductM); const shaft = box(ductIn, 8.4, 9.6, 5.9, 8.1, tz(ZF + 3.2), tz(ZF + KH - 0.02), std('#9AA3AD', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0 }));
  box(ductIn, 0.6, 0.86, EXY - 0.35, EXY + 0.35, tz(EXZ + 0.5), tz(ZF + 7.1), ductM);
  const ductOut = new THREE.Group(); tall.add(ductOut); box(ductOut, -1.6, -0.3, EXY - 0.4, EXY + 0.4, tz(EXZ - 0.4), tz(EXZ + 0.4), ductOM); box(ductOut, -1.9, -1.55, EXY - 0.6, EXY + 0.6, tz(EXZ - 0.6), tz(EXZ + 0.6), ductOM);
  const smoke = ballPool(K, 18, '#7E838C', 0.6), steam = ballPool(K, 14, '#AFC0D2', 0.75);
  const exhaust = { pos: [0.5, EXY, EXZ], set(a = 1, t = 0, spin = 0) { exG.visible = a > 0.01; blades.rotation.x = spin * t * 9; exM.emissiveIntensity = 0; },
    glow(a) { exM.emissiveIntensity = 0.6 * clamp(a); },
    ductIn(a, glow = 0) { ductIn.visible = a > 0.01; ductIn.scale.set(Math.max(0.001, ease(a)), 1, 1); ductM.color.set('#B7C2CD').lerp(new THREE.Color(RED), 0.85 * clamp(glow)); ductM.emissiveIntensity = 0.25 * clamp(glow); shaft.material.color.set('#9AA3AD').lerp(new THREE.Color('#B8473C'), 0.8 * clamp(glow)); shaft.material.emissiveIntensity = 0.15 * clamp(glow); },
    ductOut(a, glow = 0) { ductOut.visible = a > 0.01; ductOut.scale.set(1, Math.max(0.001, ease(a)), 1); ductOM.color.set('#B7C2CD').lerp(new THREE.Color(TEAL), 0.6 * clamp(glow)); ductOM.emissiveIntensity = 0.3 * clamp(glow); },
    // steam from the pot towards the fan (and out when the duct leads outside); smoke pooling by the inner shaft
    steam(a, t, out = 1) { steam.hide(); if (a <= 0.01) return; steam.m.opacity = 0.75 * clamp(a); const s0 = [stove.lx - 0.05, stove.ly + 0.42, CT + 1.0], e = [0.9, EXY, EXZ], o = [-2.4, EXY, EXZ + 0.4];
      for (let i = 0; i < 14; i++) { const ph = (t * 0.45 + i / 14) % 1; let p; if (ph < 0.7 || out < 0.5) { const u = Math.min(1, ph / 0.7); p = [lerp(s0[0], e[0], u * u), lerp(s0[1], e[1], u), lerp(s0[2], e[2], Math.sqrt(u)) + 0.25 * Math.sin(i * 1.7 + t * 2)]; if (ph >= 0.7) p = e; }
        else { const u = (ph - 0.7) / 0.3; p = [lerp(e[0], o[0], u), e[1], lerp(e[2], o[2], u)]; } steam.put(i, p, (0.18 + 0.1 * (i % 3)) * (ph < 0.08 ? ph / 0.08 : 1) * (ph > 0.9 && out > 0.5 ? (1 - ph) / 0.1 : 1)); } },
    smoke(a, t) { smoke.hide(); if (a <= 0.01) return; smoke.m.opacity = 0.55 * clamp(a); for (let i = 0; i < 18; i++) { const r = 0.6 + 1.6 * ((i * 0.37) % 1), ang = i * 2.1 + t * 0.3; smoke.put(i, [8.0 + Math.cos(ang) * r * 0.9, 7.0 + Math.sin(ang) * r, ZF + 5.4 + 1.6 * ((i * 0.53) % 1) + 0.2 * Math.sin(t + i)], (0.35 + 0.25 * ((i * 0.71) % 1)) * clamp(a * 1.5)); } } };
  // ---- window 2 open/close
  const window2 = { set(open) { setBox(fill2, WIN2.x0, WIN2.x1, KD - 0.5, KD, tz(WIN2.z0), tz(lerp(WIN2.z1, WIN2.z0 + 0.01, ease(open)))); fill2.visible = open < 0.99; win2parts.forEach((m) => (m.visible = open > 0.01)); } };
  // ---- curtain beside the east window (near the stove), flutters when wind blows
  const curM = std('#F2E2C8', { roughness: 0.9, side: THREE.DoubleSide, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const curG = new THREE.Group(); tall.add(curG);
  const curtainMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.9, 6, 10), curM); curtainMesh.rotation.y = Math.PI / 2; curtainMesh.position.set(0, -1.45, 0); curG.add(curtainMesh); curG.position.copy(P(0.7, 6.25, tz(WIN1.z1 + 0.15)));
  const cbase = curtainMesh.geometry.attributes.position.array.slice();
  const curtain = { pos: [0.75, 6.3, WIN1.z0], set(a, t = 0, wind = 0, red = 0) { curG.visible = a > 0.01; curG.scale.set(1, Math.max(0.001, a), 1); curM.emissiveIntensity = 0.55 * clamp(red);
    const pa = curtainMesh.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const x = cbase[i * 3], y = cbase[i * 3 + 1]; const k = (1.45 - y) / 2.9; pa.setZ(i, wind * k * k * (0.9 + 0.35 * Math.sin(t * 7 + x * 3 + y * 2))); } pa.needsUpdate = true; } };
  // ---- morning light shaft through the east window (additive frustum) + warm patch where it lands
  const shaftGeo = new THREE.BufferGeometry(); const sv = new Float32Array(8 * 3); shaftGeo.setAttribute('position', new THREE.BufferAttribute(sv, 3));
  shaftGeo.setIndex([0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]);
  const shaftA = new Float32Array([1, 1, 1, 1, 0, 0, 0, 0]); shaftGeo.setAttribute('alpha', new THREE.BufferAttribute(shaftA, 1));
  const shaftM = new THREE.ShaderMaterial({ uniforms: { op: { value: 0 }, col: { value: new THREE.Color('#FFE6BC') } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: 'attribute float alpha; varying float va; void main(){ va = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float op; uniform vec3 col; varying float va; void main(){ gl_FragColor = vec4(col * op * (0.25 + 0.75 * va), 1.0); }' });
  const shaftMesh = new THREE.Mesh(shaftGeo, shaftM); shaftMesh.renderOrder = 11; shaftMesh.frustumCulled = false; K.add(shaftMesh);
  const patchM = new THREE.MeshBasicMaterial(decal({ color: '#FFDCA0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, map: shTex })); const patch = flat(1, 1, patchM, K, 4, 4, ZF + 0.095); patch.renderOrder = 8;
  const lightShaft = { set(a, sweep = 0) { shaftMesh.visible = patch.visible = a > 0.01; shaftM.uniforms.op.value = 0.6 * clamp(a); patchM.opacity = 0.8 * clamp(a);
    const w0 = [[0.3, WIN1.y0 + 0.1, WIN1.z1 - 0.1], [0.3, WIN1.y1 - 0.1, WIN1.z1 - 0.1], [0.3, WIN1.y1 - 0.1, WIN1.z0 + 0.1], [0.3, WIN1.y0 + 0.1, WIN1.z0 + 0.1]];
    const dy = lerp(-1.6, 2.2, sweep), land = [[5.6, WIN1.y0 + dy, ZF + 0.12], [5.6, WIN1.y1 + dy + 0.6, ZF + 0.12], [3.3, WIN1.y1 + dy + 0.4, ZF + 0.12], [3.3, WIN1.y0 + dy - 0.2, ZF + 0.12]];
    [...w0, ...land].forEach((q, i) => { const v = P(...q); sv[i * 3] = v.x; sv[i * 3 + 1] = v.y; sv[i * 3 + 2] = v.z; }); shaftGeo.attributes.position.needsUpdate = true;
    patch.position.copy(P(4.45, (WIN1.y0 + WIN1.y1) / 2 + dy + 0.2, ZF + 0.095)); patch.scale.set(3.4, 3.4, 1); } };
  // ---- direction ring (8 equal segments, never labelled) on the kitchen floor; bearing i·45° clockwise from north (north = −ly, east = −lx)
  const RC = [5.4, 5.0], RZ = ZF + 0.12; const ringSegs = [];
  for (let i = 0; i < 8; i++) { const b = i * Math.PI / 4, th = Math.atan2(-Math.cos(b), -Math.sin(b)), half = Math.PI / 8 - 0.05;
    const m = new THREE.MeshBasicMaterial(decal({ color: '#FFF8EE', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    const me = new THREE.Mesh(new THREE.RingGeometry(1.3, 3.1, 16, 1, th - half, 2 * half), m); me.rotation.x = -Math.PI / 2; me.position.copy(P(RC[0], RC[1], RZ)); me.renderOrder = 6; K.add(me); ringSegs.push({ m, me, b }); }
  const ringRim = new THREE.Mesh(new THREE.RingGeometry(3.18, 3.28, 64), new THREE.MeshBasicMaterial(decal({ color: '#2E4A70', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }))); ringRim.rotation.x = -Math.PI / 2; ringRim.position.copy(P(RC[0], RC[1], RZ + 0.005)); ringRim.renderOrder = 6; K.add(ringRim);
  const dring = { c: RC, IDX: { N: 0, NE: 1, E: 2, SE: 3, S: 4, SW: 5, W: 6, NW: 7 },
    set(p, split = 1) { ringRim.visible = p > 0.01; ringRim.material.opacity = 0.8 * clamp(p); ringSegs.forEach((s, i) => { const k = clamp(p * 9 - i); s.me.visible = k > 0.01; s.m.color.set('#4E6F98'); s.m.opacity = 0.5 * k * clamp(split); s.me.scale.setScalar(Math.max(0.001, lerp(0.6, 1, ease(k)))); }); },
    glow(i, a, color = ORANGE) { const s = ringSegs[i]; if (!s || a <= 0.01) return; s.me.visible = true; s.me.scale.setScalar(1); s.m.color.set(color); s.m.opacity = Math.max(s.m.opacity, 0.9 * clamp(a)); } };
  // ---- cooking-direction arrow on the floor in front of the stove (points from the cook towards the stove)
  const arTex = tex(256, 256, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(128, 8); x.lineTo(236, 120); x.lineTo(170, 120); x.lineTo(170, 248); x.lineTo(86, 248); x.lineTo(86, 120); x.lineTo(20, 120); x.closePath(); x.fill(); });
  const arM = new THREE.MeshBasicMaterial(decal({ map: arTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const arrowMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), arM); arrowMesh.rotation.order = 'YXZ'; arrowMesh.renderOrder = 8; K.add(arrowMesh);
  const cookArrow = { set(a, lx, ly, dirAngle) { arrowMesh.visible = a > 0.01; arM.opacity = clamp(a); arrowMesh.position.copy(P(lx, ly, ZF + 0.15)); arrowMesh.rotation.set(-Math.PI / 2, dirAngle, 0); arrowMesh.scale.setScalar(Math.max(0.001, backOut(a))); },
    // place in front of the stove: the cook stands 2.3 ft from the stove on the room side
    atStove(a) { const r = stove.rot; const fx = Math.cos(r), fy = Math.sin(r);   // stove's "room side" in plan: rot 0 → +lx (west); rot −π/2 → −ly (north)
      const lx = stove.lx + fx * 2.6, ly = stove.ly + fy * 2.6; cookArrow.set(a, lx, ly, Math.atan2(fx, -fy)); } };   // the arrow points from the cook to the stove
  // ---- flow arrows, water drops (inside the kitchen)
  const arrows = arrowPool(K, 12); const drops = ballPool(K, 10, '#8FD3F5', 0.95);
  const fillLight = new THREE.PointLight('#FFE8CC', 22, 20, 1.4); fillLight.position.copy(P(5.5, 5.5, ZF + 6.5)); K.add(fillLight);   // soft fill inside the cut-away room (no shadows)
  const kitchen = { g: K, KW, KD, CT, kx: 3, ky: 25, door: kdoor, stove, sink, gas, drain, platform, exhaust, window2, curtain, lightShaft, ring: dring, arrow: cookArrow, arrows, drops, socket, pend, WIN1, WIN2,
    bar(a) { barM.emissiveIntensity = 2.2 * clamp(a); barGlowM.opacity = 0.55 * clamp(a); }, shadow(a) { shM.opacity = 0.85 * clamp(a); }, fill(a) { fillLight.intensity = 22 * a; }, stretch(a, y0 = 3.3, y1 = 6.0) { stretch.visible = a > 0.01; strM.opacity = 0.55 * clamp(a); stretch.scale.set(2.0, Math.max(0.01, y1 - y0), 1); stretch.position.copy(P(1.72, (y0 + y1) / 2, CT + 0.03)); },
    // move the kitchen so its north-east inner corner sits at plan (x, y); corners: 'SE' | 'NE' | 'NW' | 'MID'
    at(x, y) { kitchen.kx = x; kitchen.ky = y; K.position.copy(P(x, y, 0)); },
    corner(k) { const c = CORNERS[k]; kitchen.at(c[0], c[1]); },
    toPlan(lx, ly, z = 0) { return [kitchen.kx + lx, kitchen.ky + ly, z]; },
    walls(h) { const s = clamp((h - KL) / (KH - KL)); tall.scale.y = Math.max(0.001, lerp(KL / KH, 1, s)); exG.visible = exG.visible && s > 0.6; curG.visible = curG.visible && s > 0.6; },
    glow(a, color = ORANGE) { kglow.visible = a > 0.01; kgM.color.set(color); kgM.opacity = 0.5 * clamp(a); KWALL.emissive.set(color); KWALL.emissiveIntensity = 0.32 * clamp(a); },
    set(p) { K.visible = p > 0.01; } };
  resets.push(() => { kitchen.set(1); kitchen.corner('SE'); kdoor.set(7.3, 2.6); stove.place(1.65, 7.0, 0); stove.flame(0); stove.pot(0); sink.place(2.3); sink.drip(-1); gas.cylGlow(0); gas.valve(0); gas.line(1);
    drain.set(1); platform.glow(0); exhaust.set(1); exhaust.ductIn(0); exhaust.ductOut(0); exhaust.steam(0); exhaust.smoke(0); window2.set(0); curtain.set(0); lightShaft.set(0); dring.set(0); cookArrow.set(0, 0, 0, 0);
    arrows.hide(); drops.hide(); socket.glow(0); fillLight.intensity = 22; pend.set(0); kitchen.bar(0); kitchen.shadow(0); kitchen.stretch(0); kitchen.glow(0); tall.scale.y = 1; });

  // ---- ghost upper floor: a translucent slab + an upper toilet + an upper kitchen block; stacking columns
  const ghost = new THREE.Group(); add(ghost); const GZ = ZF + 8.6;
  const gslabM = new THREE.MeshBasicMaterial({ color: '#CFE3F5', transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }); const gslab = box(ghost, HX0, HX1, HY0, HY1, GZ - 0.3, GZ, gslabM, false); gslab.renderOrder = 3;
  const gedge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(HX1 - HX0, 0.3, HY1 - HY0)), new THREE.LineBasicMaterial({ color: '#E8F2FF', transparent: true, opacity: 0.8, toneMapped: false })); gedge.position.copy(P((HX0 + HX1) / 2, (HY0 + HY1) / 2, GZ - 0.15)); ghost.add(gedge);
  const upT = new THREE.Group(), upK = new THREE.Group(); ghost.add(upT, upK);
  const blk = (g, w, d, color) => { const m = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.85, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: 0.15 }); const me = box(g, -w / 2, w / 2, -d / 2, d / 2, GZ + 0.02, GZ + 2.6, m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 2.58, d)), new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.9, toneMapped: false })); e.position.copy(P(0, 0, GZ + 1.31)); g.add(e); return { me, m, e }; };
  const bT = blk(upT, 7, 8, '#8FBCE0'), bK = blk(upK, 10, 11, '#F0D9B5');
  const stackM = new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), stackM2 = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
  const stackA = new THREE.Mesh(CYL, stackM), stackB = new THREE.Mesh(CYL, stackM2), stackC = new THREE.Mesh(CYL, stackM2); [stackA, stackB, stackC].forEach((s) => { s.renderOrder = 9; ghost.add(s); });
  const T_SE = [6.5, 32], K_SE = [8, 30.5], T_SW = [23.5, 32], K_NW = [22, 11.5];
  const upper = { set(p, u = 0) { ghost.visible = p > 0.01; const e = ease(p); ghost.position.y = 6 * (1 - e); [gslabM].forEach((m) => (m.opacity = 0.16 * clamp(p))); gedge.material.opacity = 0.8 * clamp(p); [bT, bK].forEach((b) => { b.m.opacity = 0.85 * clamp(p); b.e.material.opacity = 0.9 * clamp(p); });
      const k = ease(u); upT.position.copy(P(lerp(T_SE[0], T_SW[0], k), lerp(T_SE[1], T_SW[1], k), 0)); upK.position.copy(P(lerp(K_NW[0], K_SE[0], k), lerp(K_NW[1], K_SE[1], k), 0)); },
    stack(red, teal) { const z0 = ZF + 0.3, z1 = GZ + 2.4; stackA.visible = red > 0.01; stackM.opacity = 0.75 * clamp(red); between(stackA, [7.0, 31.0, z0], [7.0, 31.0, z1], 0.35);
      stackB.visible = stackC.visible = teal > 0.01; stackM2.opacity = 0.75 * clamp(teal); between(stackB, [8.0, 30.5, z0], [8.0, 30.5, z1], 0.35); between(stackC, [23.5, 32, z0], [23.5, 32, z1], 0.35); },
    topT: () => [upT.position.x, -upT.position.z, GZ + 2.7], topK: () => [upK.position.x, -upK.position.z, GZ + 2.7] };
  resets.push(() => { upper.set(0); upper.stack(0, 0); });

  // ---- standing signboards (thin rounded slab on two legs; canvas face ≥ 0.05 ft proud)
  function signTex(kicker, l1, l2, accent) { return tex(1024, 576, (x) => { x.fillStyle = '#10233D'; x.beginPath(); x.roundRect(0, 0, 1024, 576, 48); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 556, 42); x.stroke();
    x.fillStyle = accent; x.fillRect(80, 92, 10, 380); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = accent; x.font = '800 46px Inter, Arial'; x.letterSpacing = '8px'; x.fillText(kicker, 130, 140); x.letterSpacing = '0px';
    let fs = 92; x.font = `700 ${fs}px Cormorant, Georgia`; while (fs > 56 && Math.max(x.measureText(l1).width, l2 ? x.measureText(l2).width : 0) > 840) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; }   // fit inside the board
    x.fillStyle = '#FFFFFF'; x.fillText(l1, 128, 270); if (l2) x.fillText(l2, 128, 390); }); }
  const CHECK = ['The preferred part', 'Window and exhaust', 'Stove and sink apart', 'Cylinder safe', 'Ask your consultant'];
  const checkTex = []; const checkFor = (n) => { if (checkTex[n]) return checkTex[n]; checkTex[n] = tex(1024, 1024, (x) => { x.fillStyle = '#10233D'; x.beginPath(); x.roundRect(0, 0, 1024, 1024, 56); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 1004, 50); x.stroke();
    x.textBaseline = 'middle'; x.fillStyle = ORANGE; x.font = '800 48px Inter, Arial'; x.letterSpacing = '8px'; x.fillText('KITCHEN CHECKLIST', 90, 120); x.letterSpacing = '0px';
    CHECK.forEach((s, i) => { const y = 260 + i * 158, on = i < n; x.globalAlpha = on ? 1 : 0.28; x.strokeStyle = on ? (i === n - 1 ? ORANGE : TEAL) : '#8FB3DA'; x.lineWidth = 16; x.lineCap = 'round'; x.lineJoin = 'round';
      x.beginPath(); if (on) { x.moveTo(96, y); x.lineTo(124, y + 30); x.lineTo(176, y - 36); } else { x.arc(136, y, 30, 0, 7); } x.stroke(); x.fillStyle = '#FFFFFF'; x.font = '700 84px Cormorant, Georgia'; x.fillText(s, 230, y + 4); x.globalAlpha = 1; }); }); return checkTex[n]; };
  const SIGNS = { consultant: signTex('EVERY FLOOR', 'Show your consultant', 'the full plan', ORANGE), remedies: signTex('ALREADY LIVING THERE?', 'Our remedies video', 'no breaking needed', TEAL),
    supplier: signTex('THE CYLINDER', 'Ask your gas supplier', 'and your architect', TEAL), options: signTex('EACH OPTION', 'Consultant suggests', 'architect and engineer check', ORANGE) };
  const mkSign = (w, h) => { const g = new THREE.Group(); add(g); const fm = new THREE.MeshBasicMaterial({ map: SIGNS.consultant, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const bm = std('#0E1F36', { roughness: 0.6 }); const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.22), bm); slab.position.y = 1.6 + h / 2; slab.castShadow = true; g.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); face.position.set(0, 1.6 + h / 2, 0.17); g.add(face);
    [-w / 2 + 0.6, w / 2 - 0.6].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.8, 0.25), METAL); l.position.set(x, 0.9, -0.05); l.castShadow = true; g.add(l); }); return { g, fm, h }; };
  const s1 = mkSign(6.4, 3.6), s2 = mkSign(6.0, 6.0);
  const sign = { set(p, kind = 'consultant', x = 20, y = 2.5, rotY = -0.3, S = 1.6) { s1.g.visible = p > 0.01; s1.fm.map = SIGNS[kind] || SIGNS.consultant; s1.g.position.copy(P(x, y, 0)); s1.g.rotation.y = rotY; s1.g.scale.set(S, S * Math.max(0.001, backOut(p)), S); sign.pos = [x, y, S * (1.6 + 1.8)]; }, pos: [20, 2.5, 5] };
  const board = { set(p, n = 0, x = 20, y = 2.5, rotY = -0.3, S = 1.4) { s2.g.visible = p > 0.01; s2.fm.map = checkFor(Math.max(0, Math.min(5, n))); s2.g.position.copy(P(x, y, 0)); s2.g.rotation.y = rotY; s2.g.scale.set(S, S * Math.max(0.001, backOut(p)), S); board.pos = [x, y, S * (1.6 + 3)]; }, pos: [20, 2.5, 6] };
  resets.push(() => { sign.set(0); board.set(0); });

  // ---- compass rose on a round pedestal beside the tile (left side). Road side = NORTH → north angle −π/2.
  const ped = new THREE.Group(); add(ped); const CX = -11.6, CY = 9;
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 2.4, 64), std('#F2B88A', { roughness: 0.5 })); cyl.position.y = -1.2 - 0.35; cyl.castShadow = cyl.receiveShadow = true; ped.add(cyl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: '#9CC4F0', toneMapped: false })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.33; ped.add(rim); }
  const rose = compassRose((x, y, z) => new THREE.Vector3(0, z, 0), [0, 0], 5.6, { letterR: 0.72, letterSize: 0.36 }); rose.g.position.set(0, -0.3, 0); ped.add(rose.g);
  ped.position.copy(P(CX, CY, 0)); const NORTH = -Math.PI / 2;
  const compass = { pos: [CX, CY, 0.5], NORTH, set(p) { ped.visible = p > 0.01; const e = ease(p); ped.position.copy(P(CX, CY, -9 * (1 - e))); rose.set(clamp(p * 1.4 - 0.3)); }, north(spin = 0) { rose.setNorth(NORTH); rose.rotate(spin); } };
  resets.push(() => { compass.set(1); compass.north(0); });

  const cams = {
    wide: { s: 15, yaw: -0.5, pitch: 0.95, tx: 1060, ty: 600, fx: 12, fy: 18, fz: 2 },
    house: { s: 21, yaw: -0.45, pitch: 0.9, tx: 1150, ty: 600, fx: 15, fy: 21, fz: 2 },
    top: { s: 21, yaw: -0.2, pitch: 0.5, tx: 1150, ty: 560, fx: 15, fy: 21, fz: 1 },
    kitchen: { s: 44, yaw: -0.55, pitch: 0.78, tx: 1180, ty: 580, fx: 6.5, fy: 30.5, fz: 3 },
    counter: { s: 62, yaw: -0.85, pitch: 0.62, tx: 1180, ty: 600, fx: 4.6, fy: 30.0, fz: 4 },
    window: { s: 58, yaw: -1.05, pitch: 1.0, tx: 1150, ty: 560, fx: 4.0, fy: 30.0, fz: 5.2 },
    compass: { s: 22, yaw: -0.4, pitch: 0.95, tx: 1100, ty: 600, fx: -4, fy: 12, fz: 1 },
    ghost: { s: 15.5, yaw: -0.55, pitch: 0.92, tx: 1120, ty: 640, fx: 15, fy: 22, fz: 7 } };

  const KIT = { root, W, ZF, house, roof: roofApi, corners, toilet: toiletApi, dining: diningApi, screen, sight, drains, kitchen, upper, sign, board, compass, cams, TEAL, RED, ORANGE,
    reset() { resets.forEach((f) => f()); } };
  KIT.reset(); return KIT;
}
