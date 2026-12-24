// Y08 massing kit: a clean architectural "massing model" of a house on a 30×40 plot, for "house construction cost calculator explained".
// The model answers the calculator inputs: setArea (footprint), setFloors (1..3, continuous), setFinish (basic → premium). It can split into
// 4 cost bands (structure / finishes / services / labour), go ghost-white for "estimate range" moments, and receive add-ons that drop in
// (plot outline, compound wall, sump, borewell, interiors, approval-fee papers). Every set(...) is a pure function of its inputs.
//
// Coordinates: plan feet like house.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0). Inside the root a plan point (x, y, z) is local
// (x, z, −y) — anything a chapter adds under M.root must use that convention (or add to the scene with W/WL).
// Massing centre (15, 20); footprint from 16×20 (area 0) to 26×32 (area 1); floor height 10 ft (slab line on top of each floor).
import * as THREE from 'three';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const UNIT = new THREE.BoxGeometry(1, 1, 1);
function unit(m) { const me = new THREE.Mesh(UNIT, m); me.castShadow = me.receiveShadow = true; return me; }
// place a unit box spanning plan x0..x1, y0..y1, z0..z1
function span(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(0.001, x1 - x0), Math.max(0.001, z1 - z0), Math.max(0.001, y1 - y0)); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = unit(m); span(me, x0, x1, y0, y1, z0, z1); return me; }

export const BAND_COLORS = ['#B7ADA3', '#E9B98A', '#5FA8A0', '#D98657'];   // structure · finishes · services · labour
export const BAND_NAMES = ['Structure', 'Finishes', 'Services', 'Labour'];

export function buildMassing(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const CX = 15, CY = 20, FH = 10, SLAB = 0.55;
  const WALL0 = new THREE.Color('#ECE6DC'), WALL1 = new THREE.Color('#F7E6CF'), WIN0 = new THREE.Color('#3B4044'), WIN1 = new THREE.Color('#2C4656');
  const wallMat = std('#ECE6DC', { roughness: 0.92 }), slabMat = std('#CFC6BA', { roughness: 0.7 }), winMat = std('#3B4044', { roughness: 0.35, metalness: 0.2 });
  const accentMat = std('#9B6A43', { roughness: 0.6 }), glassMat = new THREE.MeshStandardMaterial({ color: '#BFE3EA', roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0, depthWrite: false });
  const plinthMat = std('#D8CFC3', { roughness: 0.9 });
  const allMats = [wallMat, slabMat, winMat, accentMat, plinthMat];
  allMats.forEach((m) => { m.userData.base = m.color.clone(); m.transparent = true; });
  const massing = new THREE.Group(); root.add(massing);
  const plinth = unit(plinthMat); massing.add(plinth);
  // three floors: body, slab line, window bands (front, back, two sides)
  const floors = [0, 1, 2].map(() => { const g = new THREE.Group(); const body = unit(wallMat), slab = unit(slabMat);
    const wins = [0, 1, 2, 3, 4, 5].map(() => unit(winMat)); g.add(body, slab, ...wins); massing.add(g); return { g, body, slab, wins }; });
  const accent = unit(accentMat); massing.add(accent);
  const door = unit(winMat); massing.add(door);
  const railGlass = unit(glassMat); const railTop = unit(std('#2E2E2E', { roughness: 0.4, metalness: 0.5 })); railTop.material.transparent = true; massing.add(railGlass, railTop);
  const balcony = unit(slabMat); massing.add(balcony);

  // cost bands (shown by split)
  const bands = BAND_COLORS.map((c) => { const m = std(c, { roughness: 0.75 }); m.userData.base = m.color.clone(); m.transparent = true; const me = unit(m); me.visible = false; root.add(me); return me; });

  let A = 0.6, F = 2, Q = 0, SP = 0, GH = 0;
  const dims = () => ({ w: lerp(16, 26, ease(A)), d: lerp(20, 32, ease(A)) });
  const floorH = (k) => (k === 0 ? 1 : ease(clamp(F - k)));
  const height = () => 1.2 + FH * (1 + floorH(1) + floorH(2));
  function apply() {
    const { w, d } = dims(); const x0 = CX - w / 2, x1 = CX + w / 2, y0 = CY - d / 2, y1 = CY + d / 2;
    span(plinth, x0 - 0.4, x1 + 0.4, y0 - 0.4, y1 + 0.4, 0, 1.2);
    let z = 1.2;
    floors.forEach((f, k) => { const h = floorH(k); f.g.visible = h > 0.002; if (!f.g.visible) return; const top = z + FH * h;
      span(f.body, x0, x1, y0, y1, z, Math.max(z + 0.01, top - SLAB * h)); span(f.slab, x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35, top - SLAB * h, top);
      const wz0 = z + FH * h * 0.32, wz1 = z + FH * h * 0.62, t = 0.12;
      // front: two bands (leave the entrance bay at the left of the ground floor), back: one, sides: one each
      span(f.wins[0], x0 + w * 0.42, x1 - w * 0.08, y0 - t, y0, wz0, wz1);
      span(f.wins[1], x0 + w * 0.08, x0 + w * (k === 0 ? 0.08 : 0.34), y0 - t, y0, wz0, wz1); f.wins[1].visible = k > 0;
      span(f.wins[2], x0 + w * 0.12, x1 - w * 0.12, y1, y1 + t, wz0, wz1);
      span(f.wins[3], x0 - t, x0, y0 + d * 0.15, y1 - d * 0.15, wz0, wz1);
      span(f.wins[4], x1, x1 + t, y0 + d * 0.15, y1 - d * 0.15, wz0, wz1);
      span(f.wins[5], x0 + w * 0.5, x0 + w * 0.5 + 0.08, y0 - t - 0.02, y0 - 0.02, wz0, wz1);   // mullion
      z = top; });
    // entrance: door + premium accent panel; balcony + glass rail on the first floor
    span(door, x0 + w * 0.12, x0 + w * 0.3, y0 - 0.14, y0, 1.2, 8.4);
    const qa = ease(Q); accent.visible = qa > 0.01; span(accent, x0 + w * 0.06, x0 + w * 0.36, y0 - 0.3, y0 - 0.1, 1.2, 1.2 + (FH - 0.4) * qa);
    const f1 = floorH(1); const bOn = f1 > 0.3; balcony.visible = railGlass.visible = railTop.visible = bOn;
    if (bOn) { const bz = 1.2 + FH; span(balcony, x0 + w * 0.42, x1 - w * 0.08, y0 - 3, y0, bz - SLAB, bz);
      span(railGlass, x0 + w * 0.42, x1 - w * 0.08, y0 - 3.05, y0 - 2.95, bz, bz + 3.4 * f1); span(railTop, x0 + w * 0.42, x1 - w * 0.08, y0 - 3.08, y0 - 2.92, bz + 3.4 * f1, bz + 3.4 * f1 + 0.12); }
    glassMat.opacity = 0.45 * qa * (1 - GH); railTop.material.opacity = (0.2 + 0.8 * qa) * (1 - 0.7 * GH);
    // finish: warmer walls, richer windows
    wallMat.color.copy(WALL0).lerp(WALL1, qa); winMat.color.copy(WIN0).lerp(WIN1, qa); winMat.emissive = winMat.emissive || new THREE.Color(0); winMat.emissive.set('#1B3A48'); winMat.emissiveIntensity = 0.25 * qa;
    wallMat.userData.base = wallMat.color.clone(); winMat.userData.base = winMat.color.clone();
    // split into four cost bands: bands start coincident with the massing, then separate a little and take their colours
    const sp = ease(SP); const H = height(), bh = (H - 1.2) / 4;
    bands.forEach((b, i) => { b.visible = SP > 0.001; if (!b.visible) return; const gap = 1.6 * sp; const bz0 = 1.2 + i * bh + i * gap;
      span(b, x0 - 0.3 * sp, x1 + 0.3 * sp, y0 - 0.3 * sp, y1 + 0.3 * sp, bz0, bz0 + bh - 0.25 * sp);
      b.material.color.copy(wallMat.color).lerp(b.material.userData.base, sp); b.material.opacity = 1 - 0.65 * GH; });
    massing.visible = SP < 0.06;
    // ghost: everything translucent white
    const g = ease(GH);
    allMats.forEach((m) => { if (m === wallMat || m === winMat) { /* base already updated */ } m.opacity = 1 - 0.68 * g; m.depthWrite = g < 0.05; m.color.copy(m.userData.base).lerp(new THREE.Color('#FFFFFF'), 0.75 * g); });
    bands.forEach((b) => { b.material.depthWrite = g < 0.05; });
  }

  // ---- add-ons: each drops in from above with a small bounce
  function dropper(build, at) { const outer = new THREE.Group(); build(outer); outer.visible = false; root.add(outer);
    return { g: outer, pos: at, set(p) { outer.visible = p > 0.01; const e = backOut(clamp(p / 0.85)); outer.position.y = 14 * (1 - e); outer.scale.setScalar(0.85 + 0.15 * clamp(p * 1.4)); } }; }
  const lineMat = new THREE.MeshBasicMaterial({ color: '#EF4B06', toneMapped: false });
  const plotTag = dropper((g) => { const t = 0.22, z0 = 0.05, z1 = 0.12;
    [[0.3, 29.7, 0.3, 0.3 + t], [0.3, 29.7, 39.7 - t, 39.7], [0.3, 0.3 + t, 0.3, 39.7], [29.7 - t, 29.7, 0.3, 39.7]].forEach(([a, b, c, d]) => g.add(boxAt(a, b, c, d, z0, z1, lineMat)));
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.2, 18), std('#EF4B06', { roughness: 0.5 })); pin.rotation.x = Math.PI; pin.position.copy(P(3, 37, 1.3)); pin.castShadow = true; g.add(pin);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 14), std('#EF4B06', { roughness: 0.5 })); head.position.copy(P(3, 37, 2.6)); head.castShadow = true; g.add(head); }, [3, 37, 3]);
  const wallM = std('#E2D6C6', { roughness: 0.9 }), capM = std('#CDBFAE');
  const wall = dropper((g) => { const t = 0.5, h = 4; const segs = [[0, 12, 0, t], [18, 30, 0, t], [0, 30, 40 - t, 40], [0, t, 0, 40], [30 - t, 30, 0, 40]];
    segs.forEach(([a, b, c, d]) => { g.add(boxAt(a, b, c, d, 0, h, wallM)); g.add(boxAt(a - 0.08, b + 0.08, c - 0.08, d + 0.08, h, h + 0.25, capM)); });
    [[11.6, 12.4], [17.6, 18.4]].forEach(([a, b]) => g.add(boxAt(a, b, -0.1, 0.7, 0, 5, capM))); }, [24, 0.3, 4.4]);
  const sump = dropper((g) => { g.add(boxAt(24.8, 28.2, 1.0, 3.6, 0, 0.18, std('#9C948A', { roughness: 0.8 })));
    g.add(boxAt(24.6, 28.4, 0.8, 1.0, 0, 0.26, lineMat)); g.add(boxAt(24.6, 28.4, 3.6, 3.8, 0, 0.26, lineMat)); g.add(boxAt(24.6, 24.8, 0.8, 3.8, 0, 0.26, lineMat)); g.add(boxAt(28.2, 28.4, 0.8, 3.8, 0, 0.26, lineMat));
    const ghost = new THREE.MeshStandardMaterial({ color: '#7FB8D6', transparent: true, opacity: 0.35, depthWrite: false }); g.add(boxAt(24.9, 28.1, 1.1, 3.5, -4.2, -0.05, ghost)); }, [26.5, 2.3, 0.3]);
  const borewell = dropper((g) => { const pm = std('#5E6E78', { roughness: 0.4, metalness: 0.5 });
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 2.6, 16), pm); pipe.position.copy(P(3, 2.3, 1.3)); pipe.castShadow = true; g.add(pipe);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), std('#EF4B06', { roughness: 0.5 })); cap.position.copy(P(3, 2.3, 2.7)); g.add(cap);
    g.add(boxAt(2, 4, 1.3, 3.3, 0, 0.15, std('#B5AA9C'))); }, [3, 2.3, 3]);
  const interiors = dropper((g) => { const fab = std('#C98A5C', { roughness: 0.9 }), wood = std('#8C6040', { roughness: 0.7 }), soft = std('#EFE3D2', { roughness: 0.95 });
    g.add(boxAt(5.4, 8.6, 0.8, 2.2, 0, 1.0, fab)); g.add(boxAt(5.4, 8.6, 0.8, 1.2, 1.0, 2.1, fab));                                 // sofa
    g.add(boxAt(9.0, 11.2, 0.7, 3.3, 0, 0.9, wood)); g.add(boxAt(9.1, 11.1, 0.8, 3.2, 0.9, 1.25, soft)); g.add(boxAt(9.0, 11.2, 3.0, 3.3, 0.9, 2.4, wood));   // bed
    g.add(boxAt(6.2, 7.8, 2.5, 3.5, 0, 1.4, wood)); }, [8.3, 2, 2.6]);                                                          // side table
  const fees = dropper((g) => { const wood = std('#8C6040', { roughness: 0.7 });
    g.add(boxAt(19.2, 22.2, 0.6, 2.2, 2.3, 2.5, wood)); [[19.4, 0.8], [22.0, 0.8], [19.4, 2.0], [22.0, 2.0]].forEach(([x, y]) => g.add(boxAt(x - 0.1, x + 0.1, y - 0.1, y + 0.1, 0, 2.3, wood)));
    const paper = std('#FAF7F0', { roughness: 0.95 }); for (let i = 0; i < 5; i++) { const m = boxAt(19.7, 21.5, 0.9, 2.0, 2.5 + i * 0.07, 2.56 + i * 0.07, paper); m.rotation.y = (i % 2 ? 0.06 : -0.04); g.add(m); }
    const stamp = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.12, 14), std('#EF4B06')); stamp.position.copy(P(21.8, 1.9, 2.62)); g.add(stamp); }, [20.7, 1.4, 3.2]);

  const split = { set(p) { SP = clamp(p); apply(); }, color: (i) => BAND_COLORS[i], name: (i) => BAND_NAMES[i],
    bandCentre(i) { const { w, d } = dims(); const H = height(), bh = (H - 1.2) / 4, sp = ease(SP); return [CX + w / 2, CY - d / 2, 1.2 + i * bh + i * 1.6 * sp + bh / 2]; } };
  const ghost = { set(p) { GH = clamp(p); apply(); } };
  const api = {
    root, W, centre: [CX, CY], levels: { plinth: 1.2, floor: FH, slab: SLAB }, BAND_COLORS, BAND_NAMES,
    setArea(a) { A = clamp(a); apply(); }, setFloors(f) { F = Math.max(1, Math.min(3, f)); apply(); }, setFinish(q) { Q = clamp(q); apply(); },
    split, ghost, plotTag, wall, sump, borewell, interiors, fees,
    footprint() { const { w, d } = dims(); return [CX - w / 2, CY - d / 2, CX + w / 2, CY + d / 2]; },
    height, topCentre() { return [CX, CY, height()]; },
    reset() { A = 0.6; F = 2; Q = 0; SP = 0; GH = 0; [plotTag, wall, sump, borewell, interiors, fees].forEach((x) => x.set(0)); apply(); },
  };
  api.reset();
  return api;
}
