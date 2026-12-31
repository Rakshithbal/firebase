// Y19 entrance kit (Vaastu for the main entrance / door). Self-contained; the compass rose is imported read-only from vaastu.js.
// A raised sand plot (30×40) with a low compound wall and a gate on the road side, a road strip on the tile's front margin, a cut-away single-storey
// house shell (plinth, 7.5 ft walls, two partitions, optional roof slab) whose FRONT wall is built around a door gap that can slide along it and change
// width, plus a SIDE door on the right wall that opens from a small porch. Door pieces: frame, hinged leaf (opens inward), orange marker slab, lamp,
// lock, grille, entrance steps, swing arc. Also: 8 equal side segments drawn on the sand (no labels), a dotted path (polyline of discs), a pole + tree
// across the road, a shoe zone, rain arrows off the step, a corridor partition + dark floor (the "forced door" mistake), a red ✕ "new opening" decal,
// a standing 3D signboard (canvas texture), and a compass rose on a round pedestal beside the tile.
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like agent.js/khata.js — x across (seen from the road), y depth (0 = road side, road at y < 0), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// The framework places the tile top at z = −0.35: the sand slab is −0.35..0, the road −0.35..−0.2.
// Flicker rule: no two visible surfaces share a plane — decals sit ≥ 0.04 ft proud and use polygonOffset.
import * as THREE from 'three';
import { compassRose } from './vaastu.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const UNIT = new THREE.BoxGeometry(1, 1, 1);
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
// local-frame box for wall groups: X along the wall, Y up, Z thickness (outside = +Z)
function lbox(parent, m) { const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function setL(me, x0, x1, y0, y1, z0, z1) { me.visible = Math.abs(x1 - x0) > 0.01 && Math.abs(y1 - y0) > 0.01; me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(y1 - y0)), Math.max(0.001, Math.abs(z1 - z0)));
  me.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); }

export function buildEntrance(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => { root.add(o); return o; };
  const resets = [];
  const SAND = std('#E6C89E', { roughness: 0.95 }), CREAM = std('#F3E6D2', { roughness: 0.75 }), CREAM2 = std('#E9D8BF', { roughness: 0.8 }), FLOOR = std('#F7EEE2', { roughness: 0.6 });
  const PLINTH = std('#D9C3A3', { roughness: 0.85 }), WOOD = std('#A0603A', { roughness: 0.55, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }), FRAME = std('#6E4128', { roughness: 0.6 });
  const METAL = std('#4D5C6E', { roughness: 0.45, metalness: 0.4 }), ROAD = std('#5E6B7B', { roughness: 0.95 }), KERB = std('#C9C2B6', { roughness: 0.8 });

  // ---- sand plot + road + compound wall with a gate
  box(root, 0, 30, 0, 40, -0.35, 0, SAND).castShadow = false;
  const road = box(root, -1.4, 31.4, -12.6, -3.4, -0.35, -0.2, ROAD); road.castShadow = false;
  box(root, -1.4, 31.4, -3.4, -2.9, -0.35, -0.06, KERB); box(root, -1.4, 31.4, -13.1, -12.6, -0.35, -0.06, KERB);
  const dashM = new THREE.MeshBasicMaterial({ color: '#E8EEF5', toneMapped: false }); for (let i = 0; i < 8; i++) { const d = box(root, -0.4 + i * 4.1, 1.8 + i * 4.1, -8.15, -7.85, -0.2, -0.17, dashM); d.castShadow = false; }
  // apron from the road up to the gate (the plot sits 0.2 ft above the road)
  const apron = box(root, 0, 1, -2.9, 0, -0.35, -0.03, KERB);
  const CWH = 1.8, CWT = 0.5;
  box(root, 0, CWT, 0, 40, -0.05, CWH, CREAM2); box(root, 30 - CWT, 30, 0, 40, -0.05, CWH, CREAM2); box(root, CWT, 30 - CWT, 40 - CWT, 40, -0.05, CWH, CREAM2);
  const fwA = box(root, 0, 1, 0, CWT, -0.05, CWH, CREAM2), fwB = box(root, 0, 1, 0, CWT, -0.05, CWH, CREAM2);
  const pierA = box(root, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM), pierB = box(root, 0, 1, -0.1, CWT + 0.1, -0.05, CWH + 0.5, CREAM);
  const gateL = new THREE.Group(), gateR = new THREE.Group(); add(gateL); add(gateR);
  const leafL = lbox(gateL, METAL), leafR = lbox(gateR, METAL);
  const gate = { x: 15, w: 7, open: 0,
    set(gx = 15, open = 0, gw = 7) { gate.x = gx; gate.w = gw; gate.open = open; const a = gx - gw / 2, b = gx + gw / 2;
      setBox(fwA, CWT, a - 0.6, 0, CWT, -0.05, CWH); setBox(fwB, b + 0.6, 30 - CWT, 0, CWT, -0.05, CWH); setBox(pierA, a - 0.6, a, -0.1, CWT + 0.1, -0.05, CWH + 0.5); setBox(pierB, b, b + 0.6, -0.1, CWT + 0.1, -0.05, CWH + 0.5);
      setBox(apron, a - 0.3, b + 0.3, -2.9, -0.02, -0.35, -0.04);
      const lw = gw / 2 - 0.05; gateL.position.copy(P(a + 0.02, CWT / 2, 0)); gateR.position.copy(P(b - 0.02, CWT / 2, 0));
      setL(leafL, 0, lw, 0.15, 2.3, -0.06, 0.06); setL(leafR, -lw, 0, 0.15, 2.3, -0.06, 0.06); gateL.rotation.y = open * 1.3; gateR.rotation.y = -open * 1.3; } };
  resets.push(() => gate.set(15, 0));

  // ---- house shell: plinth 1.2 ft, walls 7.5 ft (cut-away, no roof unless roof.set), foot x 3..25, y 6..34
  const ZF = 1.2, WH = 7.5, T = 0.6, DH = 6.8;
  const plinth = box(root, 3, 25, 6, 34, 0, ZF - 0.02, PLINTH); const floor = box(root, 3.05, 24.95, 6.05, 33.95, ZF - 0.02, ZF, FLOOR); floor.castShadow = false;
  box(root, 3, 3 + T, 6 + T, 34, ZF, ZF + WH, CREAM); box(root, 3 + T, 25 - T, 34 - T, 34, ZF, ZF + WH, CREAM);
  // partitions: living | front room at x 15 (y 6.6..20), cross wall at y 20 with a doorway at x 8..12, a back partition at x 15 (y 20..34)
  const PT = 0.4; box(root, 15 - PT / 2, 15 + PT / 2, 6 + T, 20, ZF, ZF + WH, CREAM2);
  box(root, 3 + T, 8, 20 - PT / 2, 20 + PT / 2, ZF, ZF + WH, CREAM2); box(root, 12, 24.4, 20 - PT / 2, 20 + PT / 2, ZF, ZF + WH, CREAM2); box(root, 15 - PT / 2, 15 + PT / 2, 20 + PT / 2, 34 - T, ZF, ZF + WH, CREAM2);

  // a wall with a door gap. Local frame: X along the wall (0..L), Y up from the floor, Z thickness (0 = outside face, −T = inside face).
  function doorWall(L) {
    const g = new THREE.Group(); const segA = lbox(g, CREAM), segB = lbox(g, CREAM), top = lbox(g, CREAM), fill = lbox(g, CREAM);
    const postA = lbox(g, FRAME), postB = lbox(g, FRAME), lint = lbox(g, FRAME), sill = lbox(g, PLINTH);
    const pivot = new THREE.Group(); g.add(pivot); const leaf = lbox(pivot, WOOD); const lock = lbox(pivot, std('#C9A65A', { roughness: 0.3, metalness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }));
    const markM = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.9, transparent: true, opacity: 0.85, roughness: 0.5 });
    const marker = lbox(g, markM); marker.castShadow = false;
    const lampM = new THREE.MeshStandardMaterial({ color: '#FFF2D6', emissive: new THREE.Color('#FFD58A'), emissiveIntensity: 0 }); const lamp = lbox(g, lampM); const lampArm = lbox(g, METAL);
    const light = new THREE.PointLight('#FFD58A', 0, 16, 1.6); g.add(light);
    const grille = new THREE.Group(); g.add(grille); const bars = []; for (let i = 0; i < 9; i++) bars.push(lbox(grille, METAL)); const gr1 = lbox(grille, METAL), gr2 = lbox(grille, METAL);
    const api = { g, c: 6, w: 3.5, mode: 1,
      set(c = 6, w = 3.5, mode = 1) { api.c = c; api.w = w; api.mode = mode; const a = c - w / 2, b = c + w / 2;
        setL(segA, 0, a, 0, WH, -T, 0); setL(segB, b, L, 0, WH, -T, 0); setL(top, a, b, DH + 0.3, WH, -T, 0);
        const on = mode > 0.5; fill.visible = !on; if (!on) setL(fill, a, b, 0, DH + 0.3, -T, 0);
        [postA, postB, lint, sill, leaf, lock, pivot, lamp, lampArm].forEach((m) => (m.visible = on));
        if (on) { setL(postA, a + 0.01, a + 0.28, 0, DH + 0.3, -T - 0.04, 0.05); setL(postB, b - 0.28, b - 0.01, 0, DH + 0.3, -T - 0.04, 0.05); setL(lint, a + 0.01, b - 0.01, DH, DH + 0.3, -T - 0.04, 0.05);
          setL(sill, a + 0.28, b - 0.28, -0.02, 0.06, -T + 0.02, 0.12);
          pivot.position.set(a + 0.3, 0, -T / 2); const lw = w - 0.62; setL(leaf, 0.02, lw, 0.08, DH - 0.04, -0.08, 0.08); setL(lock, lw - 0.5, lw - 0.25, 3.2, 3.7, 0.08, 0.16);
          setL(lamp, c - 0.25, c + 0.25, DH + 0.7, DH + 1.2, 0.25, 0.6); setL(lampArm, c - 0.08, c + 0.08, DH + 0.85, DH + 1.05, 0.0, 0.3); light.position.set(c, DH + 0.6, 1.6); }
        setL(marker, a + 0.18, b - 0.18, 0.02, DH - 0.1, -T / 2 - 0.14, -T / 2 + 0.14);
        const n = bars.length, gw = w - 0.4; bars.forEach((m, i) => setL(m, a + 0.2 + gw * (i + 0.5) / n - 0.05, a + 0.2 + gw * (i + 0.5) / n + 0.05, 0.1, DH - 0.1, 0.3, 0.4));
        setL(gr1, a + 0.15, b - 0.15, 1.2, 1.32, 0.28, 0.42); setL(gr2, a + 0.15, b - 0.15, DH - 0.6, DH - 0.48, 0.28, 0.42); },
      open(a) { pivot.rotation.y = clamp(a) * 1.55; },
      glow(a, color = ORANGE) { WOOD.emissive.set(color); WOOD.emissiveIntensity = 0.75 * clamp(a); },
      marker(a, color = ORANGE) { marker.visible = a > 0.01; markM.opacity = 0.85 * clamp(a); markM.color.set(color); markM.emissive.set(color); marker.scale.y = Math.max(0.001, (DH - 0.12) * ease(a)); marker.position.y = 0.02 + marker.scale.y / 2; },
      lamp(a) { lampM.emissiveIntensity = 2.2 * clamp(a); light.intensity = 26 * clamp(a); },
      lock(a) { lock.material.emissiveIntensity = 1.2 * clamp(a); },
      grille(a) { grille.visible = a > 0.01; grille.scale.y = Math.max(0.001, ease(a)); } };
    return api;
  }
  // front wall: plan x 3..25 at y 6 (outside face) → local X = plan x − 3
  const front = doorWall(22); front.g.position.copy(P(3, 6, ZF)); add(front.g);
  // right wall: plan x 25 (outside face), running y 6..34 → local X = plan y − 6; rotation maps local X → plan +y, local Z → plan +x
  const side = doorWall(28 - T); side.g.position.copy(P(25, 6 + T, ZF)); side.g.rotation.y = Math.PI / 2; add(side.g);
  // door API in plan terms: front door centre x (plan), width
  const door = { x: 9.75, w: 3.5,
    set(x = 9.75, w = 3.5, on = 1) { door.x = x; door.w = w; front.set(x - 3, w, on); steps.place(x, w, on); swing.place(x, w); },
    open: (a) => front.open(a), glow: (a, c) => front.glow(a, c), marker: (a, c) => front.marker(a, c), lamp: (a) => front.lamp(a), lock: (a) => front.lock(a), grille: (a) => front.grille(a) };
  // entrance steps in front of the front door (two risers up to the plinth) — a teal highlight for the "step / slope" beat
  const STEP = std('#E3D3BC', { roughness: 0.8, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const st1 = box(root, 0, 1, 4.4, 6, 0, 0.6, STEP), st2 = box(root, 0, 1, 5.2, 6, 0.6, ZF - 0.02, STEP);
  const steps = { place(x, w, on = 1) { st1.visible = st2.visible = on > 0.5; setBox(st1, x - w / 2 - 0.7, x + w / 2 + 0.7, 4.4, 5.99, 0, 0.6); setBox(st2, x - w / 2 - 0.4, x + w / 2 + 0.4, 5.2, 5.99, 0.6, ZF - 0.03); },
    glow(a) { STEP.emissiveIntensity = 0.5 * clamp(a); } };
  // door swing arc on the floor just inside
  const swM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  const swingMesh = add(new THREE.Mesh(new THREE.RingGeometry(0.05, 1, 40, 1, 0, Math.PI / 2), swM)); swingMesh.rotation.x = -Math.PI / 2; swingMesh.renderOrder = 6;
  const swing = { place(x, w) { const r = w - 0.62; swingMesh.scale.set(r, r, 1); swingMesh.position.copy(P(x - w / 2 + 0.3, 6 + T / 2, ZF + 0.05)); },
    set(a, color = TEAL) { swingMesh.visible = a > 0.01; swM.opacity = 0.45 * clamp(a); swM.color.set(color); } };
  resets.push(() => { door.set(9.75, 3.5, 1); door.open(0.08); door.glow(0); door.marker(0); door.lamp(0); door.lock(0); door.grille(0); steps.glow(0); swing.set(0); });

  // ---- porch on the right side (opens to the side door) + the side door
  const porch = new THREE.Group(); add(porch);
  { box(porch, 25, 29.2, 10.5, 17.5, 0, ZF - 0.02, PLINTH); box(porch, 25.6, 28.2, 9.7, 10.5, 0, 0.6, STEP);
    [[28.5, 11], [28.5, 17]].forEach(([x, y]) => box(porch, x - 0.3, x + 0.3, y - 0.3, y + 0.3, ZF, ZF + WH + 0.4, CREAM));
    box(porch, 24.9, 29.3, 10.2, 17.8, ZF + WH + 0.4, ZF + WH + 0.9, CREAM2); }
  const porchApi = { set(p) { porch.visible = p > 0.01; const s = Math.max(0.001, backOut(p)); porch.scale.set(1, s, 1); porch.position.y = 0; } };
  resets.push(() => { porchApi.set(0); side.set(14 - 6 - T, 3.5, 0); side.open(0.08); side.grille(0); side.marker(0); side.lamp(0); side.lock(0); });

  // ---- roof slab (finished house)
  const roof = box(root, 2.7, 25.3, 5.7, 34.3, ZF + WH, ZF + WH + 0.6, CREAM2);
  const roofApi = { set(p) { roof.visible = p > 0.01; const e = ease(p); setBox(roof, 2.7, 25.3, 5.7, 34.3, ZF + WH + 0.01 + 6 * (1 - e), ZF + WH + 0.6 + 6 * (1 - e)); } };
  resets.push(() => roofApi.set(0));

  // ---- 8 equal segments along the road-side wall, drawn on the sand (no labels, no counts)
  const segs = []; const SEGN = 8, SX0 = 3, SX1 = 25, SY0 = 1.0, SY1 = 3.9;
  for (let i = 0; i < SEGN; i++) { const x0 = SX0 + (SX1 - SX0) * i / SEGN + 0.12, x1 = SX0 + (SX1 - SX0) * (i + 1) / SEGN - 0.12;
    const m = new THREE.MeshBasicMaterial(decal({ color: '#F6EEE2', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    const me = add(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, SY1 - SY0), m)); me.rotation.x = -Math.PI / 2; me.position.copy(P((x0 + x1) / 2, (SY0 + SY1) / 2, 0.05)); me.renderOrder = 5;
    const em = new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, toneMapped: false });
    const ed = add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([P(x0, SY0, 0.07), P(x1, SY0, 0.07), P(x1, SY1, 0.07), P(x0, SY1, 0.07)]), em)); ed.renderOrder = 6;
    segs.push({ x0, x1, cx: (x0 + x1) / 2, m, me, em, ed }); }
  const segments = { n: SEGN, list: segs, centre: (i) => segs[i].cx,
    set(p) { segs.forEach((s, i) => { const k = clamp(p * (SEGN + 2) - i); s.me.visible = s.ed.visible = k > 0.01; s.m.color.set('#FFF8EE'); s.m.opacity = 0.5 * k; s.em.opacity = k; s.me.scale.set(Math.max(0.001, ease(k)), 1, 1); }); },
    glow(i, a, color = ORANGE) { const s = segs[i]; if (!s || a <= 0.01) return; s.me.visible = s.ed.visible = true; s.me.scale.set(1, 1, 1); s.m.color.set(color); s.m.opacity = Math.max(s.m.opacity, 0.92 * clamp(a)); s.em.opacity = Math.max(s.em.opacity, clamp(a)); } };
  resets.push(() => segments.set(0));

  // ---- dotted path (pool of discs along a 3D polyline of plan points [x, y, z])
  const dotM = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, toneMapped: false, depthWrite: false }); const dots = [];
  const dotG = new THREE.CylinderGeometry(0.32, 0.32, 0.05, 16); for (let i = 0; i < 70; i++) { const d = add(new THREE.Mesh(dotG, dotM)); d.renderOrder = 7; dots.push(d); }
  const dotM2 = dotM.clone(); const dots2 = []; for (let i = 0; i < 70; i++) { const d = add(new THREE.Mesh(dotG, dotM2)); d.renderOrder = 7; dots2.push(d); }
  function runPath(pool, mat, p, pts, color, a = 1, gap = 1.15) {
    pool.forEach((d) => (d.visible = false)); if (p <= 0.001 || !pts || pts.length < 2) return; mat.color.set(color); mat.opacity = clamp(a);
    const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
    const n = Math.min(pool.length, Math.floor(tot / gap) + 1), show = tot * clamp(p);
    for (let k = 0; k < n; k++) { const s = k * gap; if (s > show) break; let r = s, i = 0; while (i < L.length - 1 && r > L[i]) { r -= L[i]; i++; } const u = L[i] ? Math.min(1, r / L[i]) : 0;
      const A = pts[i], B = pts[i + 1]; const d = pool[k]; d.visible = true; d.position.copy(P(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 0.05));
      d.scale.setScalar(Math.max(0.001, backOut(clamp((show - s) / 1.5)))); } }
  // standard route: road → gate → bend → steps → door → inside
  const route = (gx, dx, inside = 9.5, bendY = 1.9) => [[gx, -8, -0.18], [gx, -0.4, -0.18], [gx, 0.6, 0.02], [gx, bendY, 0.02], [dx, bendY, 0.02], [dx, 4.3, 0.02], [dx, 4.7, 0.62], [dx, 5.5, ZF + 0.02], [dx, 6.8, ZF + 0.02], [dx, inside, ZF + 0.02]];
  const path = { route, set: (p, pts, color = ORANGE, a = 1) => runPath(dots, dotM, p, pts, color, a), set2: (p, pts, color = TEAL, a = 1) => runPath(dots2, dotM2, p, pts, color, a) };
  resets.push(() => { path.set(0); path.set2(0); });

  // ---- glow pool at the doorway (soft orange disc on the steps/sand)
  const poolM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  const poolTex = tex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  poolM.map = poolTex; const poolMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), poolM)); poolMesh.rotation.x = -Math.PI / 2; poolMesh.renderOrder = 8;
  const glowPool = { set(a, color = ORANGE, x = null, r = 9) { poolMesh.visible = a > 0.01; poolM.opacity = 0.75 * clamp(a); poolM.color.set(color); poolMesh.scale.set(r, r, 1); poolMesh.position.copy(P(x ?? door.x, 4.6, ZF + 0.08)); } };
  resets.push(() => glowPool.set(0));

  // ---- across the road: a pole and a big tree in front of the door (things families prefer not to face)
  const obst = new THREE.Group(); add(obst); const pole = new THREE.Group(), tree = new THREE.Group(); obst.add(pole, tree);
  { const pm = std('#8E9AAA', { roughness: 0.5 }); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 16, 12), pm); c.position.y = 8; c.castShadow = true; pole.add(c);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.2, 0.2), pm); arm.position.set(0, 15, 0); pole.add(arm);
    const tm = std('#7A5236'), lm = std('#5E8A50', { roughness: 0.9 }); const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 7, 10), tm); tr.position.y = 3.5; tr.castShadow = true; tree.add(tr);
    [[0, 9, 0, 3.6], [-1.8, 7.6, 0.8, 2.6], [1.9, 7.8, -0.6, 2.7], [0.4, 11.2, 0.3, 2.4]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), lm); s.position.set(x, y, z); s.castShadow = true; tree.add(s); }); }
  const obstacles = { set(pole_a, tree_a, x = 9.75) { obst.visible = pole_a > 0.01 || tree_a > 0.01; pole.visible = pole_a > 0.01; tree.visible = tree_a > 0.01;
      pole.position.copy(P(x - 2.2, -11.6, -0.2)); tree.position.copy(P(x + 3.2, -10.8, -0.2)); pole.scale.set(1, Math.max(0.001, ease(pole_a)), 1); tree.scale.setScalar(Math.max(0.001, backOut(tree_a))); } };
  resets.push(() => obstacles.set(0, 0));

  // ---- shoe zone inside the door (floor highlight + a low rack)
  const shoeM = new THREE.MeshBasicMaterial(decal({ color: TEAL, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const shoeMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shoeM)); shoeMesh.rotation.x = -Math.PI / 2; shoeMesh.renderOrder = 6;
  const rack = new THREE.Group(); add(rack); { const rm = std('#C98F5E', { roughness: 0.6 }); box(rack, 0, 3, 0, 1.1, 0, 2.2, rm); const sm = std('#3C4E63'); [0.5, 1.3, 2.1].forEach((x) => box(rack, x - 0.3, x + 0.3, -0.25, 0.05, 2.2, 2.45, sm)); }
  const shoes = { set(a) { a = clamp(a); shoeMesh.visible = rack.visible = a > 0.01; shoeM.opacity = 0.6 * a; const x0 = door.x + door.w / 2 + 0.2; shoeMesh.scale.set(3.6, 3.4, 1); shoeMesh.position.copy(P(x0 + 1.8, 6.6 + 2.0, ZF + 0.05));
      rack.position.copy(P(x0 + 0.3, 8.0, ZF)); rack.scale.set(1, Math.max(0.001, backOut(a)), 1); } };
  resets.push(() => shoes.set(0));

  // ---- rain arrows running off the step (outward, down)
  const rainM = new THREE.MeshBasicMaterial({ color: '#7FC4F0', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const rainG = new THREE.Group(); add(rainG); const rainA = [];
  for (let i = 0; i < 4; i++) { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.4, 8), rainM); sh.rotation.x = Math.PI / 2; const hd = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 12), rainM); hd.rotation.x = Math.PI / 2; hd.position.z = 0.95;
    g.add(sh, hd); g.rotation.x = -0.35; rainG.add(g); rainA.push(g); }
  const rain = { set(a, t = 0) { a = clamp(a); rainG.visible = a > 0.01; rainM.opacity = a; rainA.forEach((g, i) => { const ph = ((t * 0.9 + i * 0.37) % 1); g.position.copy(P(door.x - 1.8 + i * 1.2, 5.6 - ph * 2.6, 1.0 - ph * 0.9)); }); } };
  resets.push(() => rain.set(0));

  // ---- forced-door corridor: partition at x 18.6 (y 6.6..19.8) + dark floor strip; and a bright living-room floor for the fixed version
  const corrWall = box(root, 18.4, 18.8, 6 + T, 19.8, ZF, ZF + WH, CREAM2);
  const darkM = new THREE.MeshBasicMaterial(decal({ color: '#1A0C10', transparent: true, opacity: 0, depthWrite: false })); const dark = add(new THREE.Mesh(new THREE.PlaneGeometry(24.4 - 18.8, 19.8 - 6.6), darkM));
  dark.rotation.x = -Math.PI / 2; dark.position.copy(P((18.8 + 24.4) / 2, (6.6 + 19.8) / 2, ZF + 0.05)); dark.renderOrder = 6;
  const liteM = new THREE.MeshBasicMaterial(decal({ color: '#FFE9C4', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const lite = add(new THREE.Mesh(new THREE.PlaneGeometry(15 - 3.6, 20 - 6.6), liteM));
  lite.rotation.x = -Math.PI / 2; lite.position.copy(P((3.6 + 15) / 2, (6.6 + 20) / 2, ZF + 0.05)); lite.renderOrder = 6;
  const corridor = { set(p, darkA = 1) { corrWall.visible = p > 0.01; setBox(corrWall, 18.4, 18.8, 6 + T, 19.8, ZF, ZF + WH * Math.max(0.002, ease(p))); dark.visible = p > 0.01; darkM.opacity = 0.55 * clamp(p) * darkA; },
    bright(a) { lite.visible = a > 0.01; liteM.opacity = 0.4 * clamp(a); } };
  resets.push(() => { corridor.set(0); corridor.bright(0); });

  // ---- red ✕ over a dashed "new opening" on the right wall's outside face
  const cutTex = tex(512, 640, (x) => { x.clearRect(0, 0, 512, 640); x.strokeStyle = '#FFFFFF'; x.lineWidth = 12; x.setLineDash([34, 22]); x.strokeRect(40, 40, 432, 560); x.setLineDash([]);
    x.strokeStyle = '#D93A2B'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(110, 130); x.lineTo(402, 510); x.moveTo(402, 130); x.lineTo(110, 510); x.stroke(); });
  const cutM = new THREE.MeshBasicMaterial(decal({ map: cutTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  const cut = add(new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.5), cutM)); cut.rotation.y = Math.PI / 2; cut.position.copy(P(25.07, 30.8, ZF + 3.6)); cut.renderOrder = 7;
  const cutApi = { pos: [25.1, 30.8, ZF + 3.6], set(a) { cut.visible = a > 0.01; cutM.opacity = clamp(a); cut.scale.setScalar(Math.max(0.001, backOut(a))); } };
  resets.push(() => cutApi.set(0));

  // ---- standing signboard (thin rounded slab on two legs; canvas face ≥ 0.05 ft proud)
  function signTex(kicker, l1, l2, accent) { return tex(1024, 576, (x) => { x.fillStyle = '#10233D'; x.beginPath(); x.roundRect(0, 0, 1024, 576, 48); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 556, 42); x.stroke();
    x.fillStyle = accent; x.fillRect(80, 92, 10, 380); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = accent; x.font = '800 46px Inter, Arial'; x.letterSpacing = '8px'; x.fillText(kicker, 130, 140); x.letterSpacing = '0px';
    x.fillStyle = '#FFFFFF'; x.font = '700 96px Cormorant, Georgia'; x.fillText(l1, 128, 270); if (l2) x.fillText(l2, 128, 390); }); }
  const SIGNS = { consultant: signTex('ON YOUR PLOT', 'Ask your consultant', 'to mark it', ORANGE), engineer: signTex('NEW OPENING?', 'Engineer first', '', RED), plan: signTex('ANY CHANGE', 'Architect checks', 'the plan', TEAL) };
  const sign = new THREE.Group(); add(sign); const SS = 2.0; const faceM = new THREE.MeshBasicMaterial({ map: SIGNS.consultant, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
  { const bm = std('#0E1F36', { roughness: 0.6 }); const slab = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.6, 0.22), bm); slab.position.y = 3.6; slab.castShadow = true; sign.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(6.3, 3.5), faceM); face.position.set(0, 3.6, 0.17); sign.add(face);
    [-2.4, 2.4].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.0, 0.25), METAL); l.position.set(x, 0.9, -0.05); l.castShadow = true; sign.add(l); }); }
  const signApi = { pos: [20.5, 2.2, 3.6],
    set(p, kind = 'consultant', x = 20.5, y = 2.2, rotY = -0.25) { sign.visible = p > 0.01; faceM.map = SIGNS[kind] || SIGNS.consultant; sign.position.copy(P(x, y, 0)); sign.rotation.y = rotY; signApi.pos = [x, y, 3.6];
      sign.scale.set(SS, SS * Math.max(0.001, backOut(p)), SS); } };
  resets.push(() => signApi.set(0));

  // ---- compass rose on a round pedestal beside the tile (front-left)
  const ped = new THREE.Group(); add(ped); const CX = -11.5, CY = -5;
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 2.4, 64), std('#F2B88A', { roughness: 0.5 })); cyl.position.y = -1.2 - 0.35; cyl.castShadow = cyl.receiveShadow = true; ped.add(cyl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(6.35, 0.12, 8, 96), new THREE.MeshBasicMaterial({ color: '#9CC4F0', toneMapped: false })); rim.rotation.x = Math.PI / 2; rim.position.y = -0.33; ped.add(rim); }
  const rose = compassRose((x, y, z) => new THREE.Vector3(0, z, 0), [0, 0], 5.6, { letterR: 0.72, letterSize: 0.36 }); rose.g.position.set(0, -0.3, 0); ped.add(rose.g);
  ped.position.copy(P(CX, CY, 0));
  // road-side bearing → north angle for the rose: 'E' 0, 'S' π/2, 'W' π, 'N' −π/2
  const ROADN = { E: 0, S: Math.PI / 2, W: Math.PI, N: -Math.PI / 2 };
  const compass = { pos: [CX, CY, 0.5], rose, roadN: ROADN,
    set(p) { ped.visible = p > 0.01; const e = ease(p); ped.position.copy(P(CX, CY, -9 * (1 - e))); rose.set(clamp(p * 1.4 - 0.3)); },
    north(n, spin = 0) { rose.setNorth(n); rose.rotate(spin); } };
  resets.push(() => { compass.set(1); compass.north(0, 0); });

  const cams = {
    wide: { s: 15, yaw: -0.5, pitch: 0.95, tx: 1000, ty: 600, fx: 13, fy: 14, fz: 2 },
    front: { s: 24, yaw: -0.32, pitch: 0.9, tx: 1150, ty: 600, fx: 14, fy: 4, fz: 3 },
    door: { s: 44, yaw: -0.3, pitch: 0.72, tx: 1180, ty: 560, fx: 9.75, fy: 5.5, fz: 4 },
    doorIn: { s: 30, yaw: -0.4, pitch: 0.28, tx: 1150, ty: 600, fx: 11, fy: 8.5, fz: 1.5 },
    top: { s: 19, yaw: -0.22, pitch: 0.58, tx: 1120, ty: 560, fx: 14, fy: 10, fz: 1 },
    compass: { s: 20, yaw: -0.45, pitch: 0.95, tx: 1100, ty: 600, fx: 0, fy: 0, fz: 1 },
    porch: { s: 26, yaw: -0.85, pitch: 0.92, tx: 1150, ty: 620, fx: 23, fy: 9, fz: 3 },
    road: { s: 21, yaw: -0.2, pitch: 0.78, tx: 1150, ty: 560, fx: 12, fy: -2, fz: 3 } };

  const E = { root, W, ZF, gate, door, front, side, steps, swing, porch: porchApi, roof: roofApi, segments, path, glowPool, obstacles, shoes, rain, corridor, cut: cutApi, sign: signApi, compass, cams,
    TEAL, RED, ORANGE, reset() { resets.forEach((f) => f()); } };
  E.reset(); return E;
}
