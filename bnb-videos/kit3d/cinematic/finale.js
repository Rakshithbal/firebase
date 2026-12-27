// BNB M01 · finale (cinematic, 20 s). window.renderAt(t), t in [0, 20]. Deterministic: every frame is a pure function of t.
// 0–12 s: dusk in the same North Karnataka street, built in the Build Line vocabulary (bevelled model blocks, faceted low-poly trees,
// paper pop-up hills, precise-mechanism key), palette B true material colours. Slow dolly to the door; ~4 s an orange key slides out of
// the lock, mono leader label "45 · KEYS"; 7–12 s crane up and back, a ring spreads from the house, the street folds down, the ground
// becomes the navy Build Line table, the house becomes the far-end model at station 45 (anim12 layout), grade goes navy, letterbox opens.
// 12–20 s: BNB end card in navy (white BNB wordmark, thin orange rule, BUILDING BETTER FUTURES, buynbuild.in), gentle fade.
// Uses buildline.js + palettes.js read-only. 1 world unit ≈ 1 m at full scale.
import { THREE, PAL, M, FONT, createStage, initMaterials, buildTable, block, span, tree, rock, storey,
  unfoldSheet, stack, rng, clamp01, lerp, ease, easeOut } from '../buildline/buildline.js';
import { palKey, setupPalette, stylizeStage, paletteMats } from '../buildline/palettes.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

if (!palKey()) history.replaceState(null, '', location.pathname + '?pal=B');   // palette B is locked for M01
const PP = setupPalette({ PAL, M });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (const w of [800, 500]) await document.fonts.load(`${w} 40px ${FONT.sans}`);
for (const w of [500, 600]) await document.fonts.load(`${w} 20px ${FONT.mono}`);
await document.fonts.ready;
const logo = document.getElementById('logo'); if (!logo.complete) await new Promise((r) => (logo.onload = r));
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP);
const W = 1920, H = 1080;
const main = document.getElementById('c'); const ctx = main.getContext('2d');
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const axc = acc.getContext('2d');
const rim = S.scene.children.find((o) => o.isDirectionalLight && o !== S.key && o !== S.fill);
const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
const prog = (t, a, d) => clamp01((t - a) / d);
const smooth = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lin = (c) => new THREE.Color(c);
const NAVY = PP.paper, CHALK = PP.ink, LABEL = PP.label, ORANGE = PP.orange;

// ---------------- the table (anim12 opening layout); the house stands at the far end, station 45 ----------------
const T = buildTable({ from: 1, to: 45, spacing: 3.2, width: 16, before: 16, after: 20, edge: -1, numberUp: 'far', active: 45 });
const HP = V(T.X(45) + 1, 0, 0.4), ROT = -Math.PI / 2 + 0.25;      // house position / turn as in anim12 (front faces −X, toward station 01)

// ---------------- materials of the dusk street ----------------
const C = {
  cream: std('#EADBC0', 0.86), clay: std(PP.brick, 0.85), concrete: MAT.concrete, timber: std('#8C5B33', 0.7), frame: std('#C8C0B2', 0.8),
  teal: std('#1F8A8A', 0.55, { metalness: 0.15 }), dark: std('#1A2233', 0.6), road: std('#4F4C4F', 0.95), verge: std('#7A6A58', 1),
  wire: std('#151A24', 0.8), tank: std('#2E333C', 0.6), chalk: std('#EEF3FA', 0.7),
  wash: [std('#E3D3B4', 0.9), std('#C9D3C0', 0.9), std('#DCC0B4', 0.9), MAT.aac, std('#E6DDCB', 0.9), std('#CDBFA6', 0.9)],
};
const winMat = std('#3A2814', 0.55, { emissive: lin('#FFB25A'), emissiveIntensity: 1.5 });          // warm lit windows (main house)
const winMatN = std('#3A2814', 0.55, { emissive: lin('#FFA850'), emissiveIntensity: 1.6 });         // neighbours
const lampMat = std('#FFE2B0', 0.4, { emissive: lin('#FFD49A'), emissiveIntensity: 3.0 });
const keyMat = std(ORANGE, 0.38, { emissive: lin(ORANGE), emissiveIntensity: 0.9 });
const W0 = { win: 1.5, winN: 1.4, lamp: 2.0 };

// ---------------- the finished house: cream walls, clay plinth + bands, flat roof with parapet, lit windows, timber door ----------------
const house = new THREE.Group(); house.position.copy(HP); house.rotation.y = ROT;
const HW = 9, HD = 7.5, PL = 0.45, H1 = 3.0, DOORX = -1.2;
const win = (c, wd, y0 = 0.9, y1 = 2.15) => ({ x0: c - wd / 2, x1: c + wd / 2, y0, y1 });
M.core.color.set('#4A3A2C');
{ const g = house;
  g.add(span(-HW / 2 - 0.2, HW / 2 + 0.2, 0, PL, -HD / 2 - 0.2, HD / 2 + 0.2, C.clay, 0.03));
  const fr = [{ x0: DOORX - 0.55, x1: DOORX + 0.55, y0: 0, y1: 2.2 }, win(-3.35, 1.1), win(1.9, 1.8)];
  const lf = [win(1.2, 1.3), win(-1.6, 1.0)], rt = [win(0.5, 1.2)], bk = [win(-2, 1), win(2, 1)];
  const gf = storey(HW, HD, H1, { t: 0.22, front: fr, left: lf, right: rt, back: bk, mat: C.cream }); gf.position.y = PL; g.add(gf);
  // lit panes inside every window opening + mullions (precise, model-like)
  const pane = (x, y0, y1, wd, z, ry = 0, side = 'f') => { const p = new THREE.Group(); p.rotation.y = ry;
    p.add(span(x - wd / 2, x + wd / 2, PL + y0, PL + y1, z - 0.02, z + 0.02, winMat, 0.004));
    p.add(span(x - 0.025, x + 0.025, PL + y0, PL + y1, z + 0.02, z + 0.05, C.timber, 0.006), span(x - wd / 2, x + wd / 2, PL + (y0 + y1) / 2 - 0.025, PL + (y0 + y1) / 2 + 0.025, z + 0.02, z + 0.05, C.timber, 0.006));
    p.add(span(x - wd / 2 - 0.15, x + wd / 2 + 0.15, PL + y1 + 0.12, PL + y1 + 0.2, z, z + 0.55, C.concrete, 0.015));      // sunshade (chajja)
    p.add(span(x - wd / 2 - 0.06, x + wd / 2 + 0.06, PL + y0 - 0.07, PL + y0, z, z + 0.12, C.frame, 0.01)); g.add(p); };
  fr.slice(1).forEach((o) => pane((o.x0 + o.x1) / 2, o.y0, o.y1, o.x1 - o.x0, HD / 2 - 0.12));
  lf.forEach((o) => pane((o.x0 + o.x1) / 2, o.y0, o.y1, o.x1 - o.x0, HW / 2 - 0.12, -Math.PI / 2));
  rt.forEach((o) => pane((o.x0 + o.x1) / 2, o.y0, o.y1, o.x1 - o.x0, HW / 2 - 0.12, Math.PI / 2));
  // clay band at lintel level + roof slab + parapet with clay coping
  const RY = PL + H1; g.add(span(-HW / 2 - 0.02, HW / 2 + 0.02, RY - 0.42, RY - 0.3, -HD / 2 - 0.02, HD / 2 + 0.02, C.clay, 0.01));
  g.add(span(-HW / 2 - 0.3, HW / 2 + 0.3, RY, RY + 0.2, -HD / 2 - 0.3, HD / 2 + 0.3, C.concrete, 0.03));
  const pt = 0.16, ph = 0.8, x0 = -HW / 2 - 0.3, x1 = HW / 2 + 0.3, z0 = -HD / 2 - 0.3, z1 = HD / 2 + 0.3, py = RY + 0.2;
  g.add(span(x0, x1, py, py + ph, z1 - pt, z1, C.cream, 0.02), span(x0, x1, py, py + ph, z0, z0 + pt, C.cream, 0.02), span(x0, x0 + pt, py, py + ph, z0, z1, C.cream, 0.02), span(x1 - pt, x1, py, py + ph, z0, z1, C.cream, 0.02));
  g.add(span(x0 - 0.03, x1 + 0.03, py + ph, py + ph + 0.07, z1 - pt - 0.03, z1 + 0.03, C.clay, 0.01), span(x0 - 0.03, x0 + pt + 0.03, py + ph, py + ph + 0.07, z0, z1, C.clay, 0.01), span(x1 - pt - 0.03, x1 + 0.03, py + ph, py + ph + 0.07, z0, z1, C.clay, 0.01));
  // stair room on the roof (back left) with one lit window + a water tank
  const sr = storey(3.4, 3.2, 2.5, { t: 0.2, front: [win(0.4, 0.9, 1.0, 1.9)], mat: C.cream }); sr.position.set(-2.4, py, -1.6); g.add(sr);
  g.add(span(-2.4 - 1.9, -2.4 + 1.9, py + 2.5, py + 2.68, -1.6 - 1.8, -1.6 + 1.8, C.concrete, 0.02));
  g.add(span(-2.0 - 0.45, -2.0 + 0.45, py + 1.0, py + 1.9, -1.6 + 1.6 - 0.04, -1.6 + 1.6, winMat, 0.004));
  const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.9, 16), C.tank); tk.position.set(2.6, py + 0.55, -2.2); tk.castShadow = tk.receiveShadow = true; g.add(tk);
  g.add(span(2.0, 3.2, py, py + 0.12, -2.8, -1.6, C.concrete, 0.02));
  // door: timber leaves with panels, concrete frame, two steps, a porch lamp
  const dz = HD / 2 - 0.12; g.add(span(DOORX - 0.53, DOORX + 0.53, PL, PL + 2.18, dz - 0.05, dz + 0.01, C.timber, 0.01));
  [[-0.27, 0.6], [0.27, 0.6], [-0.27, 1.55], [0.27, 1.55]].forEach(([dx, y]) => g.add(span(DOORX + dx - 0.19, DOORX + dx + 0.19, PL + y - 0.35, PL + y + 0.35, dz + 0.01, dz + 0.035, C.timber, 0.012)));
  g.add(span(DOORX - 0.66, DOORX + 0.66, PL + 2.2, PL + 2.34, dz, HD / 2 + 0.08, C.frame, 0.01), span(DOORX - 0.66, DOORX - 0.55, PL, PL + 2.2, dz, HD / 2 + 0.06, C.frame, 0.01), span(DOORX + 0.55, DOORX + 0.66, PL, PL + 2.2, dz, HD / 2 + 0.06, C.frame, 0.01));
  g.add(span(DOORX - 0.9, DOORX + 0.9, PL + 2.5, PL + 2.6, dz, HD / 2 + 0.75, C.concrete, 0.015));
  g.add(span(DOORX - 0.9, DOORX + 0.9, 0, 0.3, HD / 2 + 0.2, HD / 2 + 0.85, C.concrete, 0.02), span(DOORX - 0.9, DOORX + 0.9, 0.3, PL, HD / 2 + 0.2, HD / 2 + 0.5, C.concrete, 0.02));
  g.add(span(DOORX + 0.85, DOORX + 1.0, PL + 2.0, PL + 2.2, HD / 2 + 0.02, HD / 2 + 0.16, lampMat, 0.01));
}
// the key: precise-mechanism orange key that slides out of the lock (pivot at the keyhole, shaft along local +Z)
const keyPiv = new THREE.Group(); keyPiv.position.set(DOORX + 0.36, PL + 1.05, HD / 2 - 0.08); house.add(keyPiv);
const keyG = new THREE.Group(); keyPiv.add(keyG);
{ const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.44, 12), keyMat); shaft.rotation.x = Math.PI / 2; shaft.position.z = 0.22; keyG.add(shaft);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.035, 16), keyMat); collar.rotation.x = Math.PI / 2; collar.position.z = 0.42; keyG.add(collar);
  const bow = new THREE.Group(); bow.position.z = 0.57; bow.rotation.y = 0.3; keyG.add(bow);        // bow in profile, turned a touch toward the camera
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.042, 12, 36), keyMat); ring.rotation.y = Math.PI / 2; bow.add(ring);
  keyG.traverse((o) => { if (o.isMesh) o.castShadow = true; }); }
const KEYTIP = V(0, 0, 0.57);   // label anchor in keyG space (bow centre)

// compound wall + open teal gate in front of the door
const yard = new THREE.Group(); yard.position.copy(HP); yard.rotation.y = ROT;
{ const cz = HD / 2 + 3.2, gx0 = DOORX - 1.9, gx1 = DOORX + 1.5, ex = HW / 2 + 1.2;
  yard.add(span(-ex, gx0 - 0.25, 0, 1.0, cz - 0.11, cz + 0.11, C.cream, 0.02), span(gx1 + 0.25, ex, 0, 1.0, cz - 0.11, cz + 0.11, C.cream, 0.02));
  yard.add(span(-ex, gx0 - 0.25, 1.0, 1.06, cz - 0.14, cz + 0.14, C.clay, 0.01), span(gx1 + 0.25, ex, 1.0, 1.06, cz - 0.14, cz + 0.14, C.clay, 0.01));
  [gx0 - 0.25, gx1 + 0.25].forEach((x) => { yard.add(span(x - 0.25, x + 0.25, 0, 1.45, cz - 0.25, cz + 0.25, C.cream, 0.03), span(x - 0.3, x + 0.3, 1.45, 1.55, cz - 0.3, cz + 0.3, C.clay, 0.02)); });
  [-ex, ex].forEach((x) => yard.add(span(x - 0.11, x + 0.11, 0, 1.0, -HD / 2 - 1, cz, C.cream, 0.02)));
  // gate leaves swung inward (vertical teal bars in a frame)
  const leaf = (hinge, dir, ang) => { const p = new THREE.Group(); p.position.set(hinge, 0, cz); p.rotation.y = dir * ang; const L = (gx1 - gx0) / 2;
    const a0 = Math.min(0, dir * L), a1 = Math.max(0, dir * L);
    p.add(span(a0, a1, 0.12, 0.18, -0.03, 0.03, C.teal, 0.01), span(a0, a1, 1.12, 1.18, -0.03, 0.03, C.teal, 0.01));
    for (let i = 0; i <= 7; i++) { const x = dir * (0.04 + i * (L - 0.08) / 7); p.add(span(x - 0.022, x + 0.022, 0.12, 1.22, -0.022, 0.022, C.teal, 0.006)); }
    yard.add(p); };
  leaf(gx0, 1, -1.15); leaf(gx1, -1, 1.15);
  yard.add(span(DOORX - 0.8, DOORX + 0.8, 0, 0.04, HD / 2 + 0.85, cz, C.concrete, 0.01));        // path to the door
}

// ---------------- the street: road, poles + wires, a streetlight, neighbours, neem + coconut, paper hills ----------------
const sinkers = [], shrinkers = [], stations = [];
const dist = (p) => Math.hypot(p.x - HP.x, p.z - HP.z);
const addSink = (obj, pad = 0) => { sinkers.push({ obj, d: dist(obj.position) + pad }); return obj; };
const street = new THREE.Group();
const RX = [HP.x - 21, HP.x - 13];
for (let z = -90; z < 90; z += 10) { const seg = new THREE.Group(); seg.position.set((RX[0] + RX[1]) / 2, 0, z + 5);
  seg.add(span(-4, 4, 0, 0.04, -5, 5, C.road, 0.015), span(4, 4.35, 0, 0.07, -5, 5, C.verge, 0.02), span(-4.35, -4, 0, 0.07, -5, 5, C.verge, 0.02));
  for (let k = -4; k < 5; k += 2.5) seg.add(span(-0.06, 0.06, 0.04, 0.045, k - 0.6, k + 0.6, C.chalk, 0.01));
  street.add(seg); addSink(seg); }
function pole(lamp = false) { const g = new THREE.Group(); g.add(span(-0.09, 0.09, 0, 8.2, -0.09, 0.09, MAT.concrete, 0.02), span(-0.06, 0.06, 7.6, 7.72, -0.9, 0.9, MAT.concrete, 0.015));
  [-0.75, 0, 0.75].forEach((z) => g.add(span(-0.05, 0.05, 7.72, 7.86, z - 0.05, z + 0.05, MAT.model, 0.01)));
  if (lamp) { g.add(span(-1.4, 0, 6.6, 6.68, -0.05, 0.05, MAT.concrete, 0.01), span(-1.6, -1.1, 6.45, 6.6, -0.16, 0.16, C.dark, 0.02), span(-1.55, -1.15, 6.42, 6.45, -0.12, 0.12, lampMat, 0.005)); }
  return g; }
const PX = HP.x - 11.6, poleZ = [-45, -27, -9, 9, 27, 45];
poleZ.forEach((z, i) => { const p = pole(i === 3); p.position.set(PX, 0, HP.z + z); street.add(p); addSink(p); });
for (let i = 0; i < poleZ.length - 1; i++) [-0.75, 0, 0.75].forEach((dz) => { const a = V(PX, 7.8, HP.z + poleZ[i] + dz), b = V(PX, 7.8, HP.z + poleZ[i + 1] + dz);
  const m = a.clone().lerp(b, 0.5).add(V(0, -0.8, 0)); const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 20, 0.018, 4), C.wire);
  const gg = new THREE.Group(); gg.position.set(PX, 0, (a.z + b.z) / 2); tube.position.set(-PX, 0, -(a.z + b.z) / 2); gg.add(tube); street.add(gg); addSink(gg); });
// a neighbour house: flat roof, parapet, a lit or dark window or two, a water tank; front faces local +Z
function nHouse({ w = 7, d = 7, fl = 1, wash = 0, seed = 1 }) { const r = rng(seed * 13 + 5); const g = new THREE.Group(); const wm = C.wash[wash % C.wash.length]; const FH = 3.0;
  g.add(span(-w / 2 - 0.15, w / 2 + 0.15, 0, 0.4, -d / 2 - 0.15, d / 2 + 0.15, MAT.concrete, 0.03));
  for (let f = 0; f < fl; f++) { const y0 = 0.4 + f * (FH + 0.2); g.add(span(-w / 2, w / 2, y0, y0 + FH, -d / 2, d / 2, wm, 0.03), span(-w / 2 - 0.2, w / 2 + 0.2, y0 + FH, y0 + FH + 0.2, -d / 2 - 0.2, d / 2 + 0.2, MAT.concrete, 0.025));
    const n = w > 7.5 ? 3 : 2; for (let i = 0; i < n; i++) { const cx = -w / 2 + (i + 0.5) * w / n; const lit = r() < 0.55;
      if (f === 0 && i === 0) { g.add(span(cx - 0.5, cx + 0.5, y0, y0 + 2.1, d / 2 - 0.04, d / 2 + 0.02, C.timber, 0.012)); continue; }
      g.add(span(cx - 0.6, cx + 0.6, y0 + 0.9, y0 + 2.1, d / 2 - 0.04, d / 2 + 0.02, lit ? winMatN : C.dark, 0.01), span(cx - 0.75, cx + 0.75, y0 + 2.2, y0 + 2.28, d / 2, d / 2 + 0.5, MAT.concrete, 0.01)); } }
  const top = 0.4 + fl * (FH + 0.2), pt = 0.14, ph = 0.7;
  g.add(span(-w / 2 - 0.2, w / 2 + 0.2, top, top + ph, d / 2 + 0.2 - pt, d / 2 + 0.2, wm, 0.02), span(-w / 2 - 0.2, w / 2 + 0.2, top, top + ph, -d / 2 - 0.2, -d / 2 - 0.2 + pt, wm, 0.02),
    span(-w / 2 - 0.2, -w / 2 - 0.2 + pt, top, top + ph, -d / 2 - 0.2, d / 2 + 0.2, wm, 0.02), span(w / 2 + 0.2 - pt, w / 2 + 0.2, top, top + ph, -d / 2 - 0.2, d / 2 + 0.2, wm, 0.02));
  if (r() < 0.75) { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.9, 14), C.tank); tk.position.set(w / 2 - 1.1, top + 0.55, -d / 2 + 1.2); tk.castShadow = tk.receiveShadow = true; g.add(tk); }
  g.add(span(-w / 2 - 0.5, -0.8, 0, 0.9, d / 2 + 2.4, d / 2 + 2.6, MAT.model, 0.02), span(0.8, w / 2 + 0.5, 0, 0.9, d / 2 + 2.4, d / 2 + 2.6, MAT.model, 0.02));
  return g; }
const R = rng(2045);
// same side as our house (fronts face the road, −X), the back row, and the far side of the road
[-30, -16, 16, 29, 43, -44].forEach((dz, i) => { const fl = i % 3 === 1 ? 2 : 1; const h = nHouse({ w: 7 + R() * 2, d: 7 + R() * 1.5, fl, wash: i, seed: i + 2 });
  h.position.set(HP.x + 0.8 + R() * 1.5, 0, HP.z + dz); h.rotation.y = -Math.PI / 2; street.add(h); addSink(h); });
[-22, -8, 8, 24, 38].forEach((dz, i) => { const h = nHouse({ w: 8, d: 7, fl: 1 + (i % 2), wash: i + 3, seed: i + 20 }); h.position.set(HP.x + 17 + R() * 2, 0, HP.z + dz); h.rotation.y = -Math.PI / 2; street.add(h); addSink(h); });
[-36, -20, 18, 34].forEach((dz, i) => { const h = nHouse({ w: 7.5, d: 7, fl: 1 + ((i + 1) % 2), wash: i + 1, seed: i + 40 }); h.position.set(RX[0] - 9, 0, HP.z + dz); h.rotation.y = Math.PI / 2; street.add(h); addSink(h); });
// coconut palm: curved segmented trunk, faceted drooping fronds
function coconut(seed = 1, h = 8) { const r = rng(seed * 7 + 3); const g = new THREE.Group(); const lean = (r() - 0.5) * 0.5, lz = (r() - 0.5) * 0.4; const n = 7; let p = V(0, 0, 0);
  for (let i = 0; i < n; i++) { const u = (i + 1) / n; const q = V(lean * h * u * u, h * u, lz * h * u * u); const seg = q.clone().sub(p);
    const cy = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, seg.length(), 6), M.trunk); cy.position.copy(p).add(q).multiplyScalar(0.5);
    cy.quaternion.setFromUnitVectors(V(0, 1, 0), seg.clone().normalize()); cy.castShadow = cy.receiveShadow = true; g.add(cy); p = q; }
  for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + r(); const f = new THREE.Mesh(new THREE.ConeGeometry(0.38, 3.6, 4), k % 2 ? M.tree : M.treeWarm);
    f.scale.set(1, 1, 0.25); const pv = new THREE.Group(); pv.position.copy(p); pv.rotation.y = a; f.rotation.z = -1.95 - r() * 0.35; f.position.set(1.6, -0.45, 0); pv.add(f); f.castShadow = true; g.add(pv); }
  return g; }
[[HP.x - 7.5, HP.z - 9, 9.5], [HP.x - 24, HP.z + 4, 8.5], [HP.x + 9, HP.z + 9.5, 10], [HP.x - 25, HP.z - 14, 9], [HP.x + 12, HP.z - 22, 9.5], [HP.x - 9, HP.z + 21, 8.8]]
  .forEach(([x, z, h], i) => { const c = coconut(i + 1, h); c.position.set(x, 0, z); street.add(c); addSink(c); });
// neem trees near the house: they shrink into the model trees of station 45 (anim12 positions) instead of folding away
[[3, HP.x + 5.5, HP.z - 7.5, 7.5, 3.5, 4.2, 2.2], [7, HP.x + 6.5, HP.z + 6.5, 6.5, 4.8, 3.8, 1.8], [9, HP.x - 3, HP.z - 9.5, 6, -1, -5.6, 1.6]]
  .forEach(([s, x, z, h, mx, mz, mh]) => { const t = tree(s, h); t.position.set(x, 0, z); street.add(t); shrinkers.push({ obj: t, a: V(x, 0, z), b: V(T.X(45) + mx, 0, mz), s: mh / h }); });
// paper pop-up hills: layered cut-paper silhouettes (Deccan mesas) facing −X, lighter with distance (aerial perspective)
function paperHill(seed, width, height, color) { const r = rng(seed); const s = new THREE.Shape(); s.moveTo(-width / 2, -2); let x = -width / 2; const pts = [];
  while (x < width / 2) { x += width * (0.035 + r() * 0.07); const flat = r() < 0.65; pts.push([Math.min(x, width / 2), height * (flat ? 0.78 + r() * 0.22 : 0.42 + r() * 0.25)]); }
  pts.forEach(([px, py], i) => { if (i % 3 === 0) s.lineTo(px - width * 0.02, py); s.lineTo(px, py); }); s.lineTo(width / 2, -2); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.8, bevelEnabled: true, bevelSize: 0.25, bevelThickness: 0.25, bevelSegments: 1 });
  const mat = new THREE.MeshBasicMaterial({ color, fog: false }); const me = new THREE.Mesh(geo, mat); me.rotation.y = -Math.PI / 2; return me; }
const hills = [[HP.x + 70, 260, 4.5, '#2A2550', 20], [HP.x + 120, 360, 9, '#3B3266', -40], [HP.x + 190, 480, 16, '#54447A', 30], [HP.x + 280, 640, 26, '#74598C', -20]].map(([x, w, h, c, z], i) => {
  const g = new THREE.Group(); g.position.set(x, 0, HP.z + z); g.add(paperHill(81 + i * 7, w, h, c));
  // pale paper edge along the top (cut edge catching the horizon light)
  const e = paperHill(81 + i * 7, w, h, lin(c).lerp(lin('#F2B58C'), 0.28 - i * 0.04)); e.position.set(1.2, h * 0.035, 0); e.scale.set(1, 1, 0.3); g.add(e); street.add(g); addSink(g, 30); return g; });

// ---------------- ground: dusk earth that turns into the navy table (ring wipe from the house + grid fade) ----------------
const U = { uR: { value: -1 }, uC: { value: new THREE.Vector2(HP.x, HP.z) }, uGrid: { value: 0 }, uLine: { value: lin(LABEL) } };
function soilTex() { const r = rng(41); const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#8A6A4C'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 240; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '70,48,30' : '170,130,92'},${0.06 + r() * 0.08})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 8 + r() * 30, 5 + r() * 18, r() * 3, 0, 7); x.fill(); }
  for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '60,40,24' : '200,160,120'},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; }
const groundMat = std('#FFFFFF', 1, { map: soilTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
groundMat.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
  sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = `varying vec3 vWP; uniform float uR; uniform vec2 uC; uniform float uGrid; uniform vec3 uLine;
    float hl(float c, float w) { float d = abs(fract(c + 0.5) - 0.5); float f = fwidth(c); return 1.0 - smoothstep(w, w + f * 1.5, d); }\n` + sh.fragmentShader.replace('#include <map_fragment>', `
    vec4 sc = texture2D(map, vWP.xz / 9.0) * 0.6 + texture2D(map, vWP.xz / 29.0 + 0.37) * 0.4; diffuseColor.rgb *= sc.rgb;
    float g = max(hl(vWP.x, 0.012), hl(vWP.z, 0.012)) * 0.18 + max(hl(vWP.x / 4.0, 0.004), hl(vWP.z / 4.0, 0.004)) * 0.24;
    diffuseColor.rgb = mix(diffuseColor.rgb, uLine * 0.6, g * uGrid);
    if (uR > 0.0) { float d = length(vWP.xz - uC); diffuseColor.a *= smoothstep(uR * 0.7, uR, d); }`); };
const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.004; ground.receiveShadow = true; ground.renderOrder = 1;

// sky dome: deep blue-violet zenith → violet → warm horizon glow just after sunset; mixes to navy for the table
const SUN = V(0.96, 0.035, 0.28).normalize();
const SKY = { uSun: { value: SUN.clone() }, uNavy: { value: 0 }, uTop: { value: lin('#0F1236') }, uMid: { value: lin('#3A2D66') },
  uHor: { value: lin('#E8875A') }, uGlow: { value: lin('#FFC27E') }, uNv: { value: lin(NAVY) } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ uniforms: SKY, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec3 vD; uniform vec3 uSun, uTop, uMid, uHor, uGlow, uNv; uniform float uNavy;
    void main(){ float h = vD.y; float az = max(dot(normalize(vD.xz), normalize(uSun.xz)), 0.0);
      vec3 hor = mix(mix(uMid, uHor, 0.55), uHor, pow(az, 2.0));
      vec3 c = mix(hor, uMid, smoothstep(0.0, 0.2 + 0.1 * az, h)); c = mix(c, uTop, smoothstep(0.16, 0.62, h));
      float s = max(dot(vD, uSun), 0.0); c += uGlow * (pow(s, 5.0) * 0.35 + pow(s, 40.0) * 0.5);
      c = mix(c, hor * 0.8, 1.0 - smoothstep(-0.04, 0.015, h));
      gl_FragColor = vec4(mix(c, uNv, uNavy), 1.0); }` }));
sky.renderOrder = -1; sky.frustumCulled = false;

// ---------------- the navy table + station models that grow in as the ring passes (anim12 layout, true materials) ----------------
const timber = std(PP.timber, 0.7), sand = std('#C9A46E', 1, { flatShading: true });
const growIn = (obj) => { stations.push({ obj, d: dist(obj.position), s0: obj.scale.x }); T.group.add(obj); return obj; };
const miniDoc = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(21,21,21,0.8)'; x.fillRect(w * 0.12, h * 0.1, w * 0.5, h * 0.05); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(21,21,21,0.2)'; x.fillRect(w * 0.12, h * (0.24 + i * 0.07), w * (0.76 - (i % 3) * 0.1), h * 0.022); } };
{ const g = new THREE.Group(); g.position.set(T.X(1) + 1.5, 0, 0); g.add(span(-3.2, 3.2, 0, 0.12, -2.6, 2.6, MAT.soilSide, 0.04), span(-3.0, 3.0, 0.12, 0.16, -2.4, 2.4, MAT.grass, 0.02));
  [[-3, -2.4], [3, -2.4], [3, 2.4], [-3, 2.4]].forEach(([px, pz]) => g.add(block(0.09, 0.42, 0.09, timber, { r: 0.015, at: V(px, 0.37, pz) }))); const t1 = tree(2, 1.7); t1.position.set(-2.2, 0.16, -1.6); g.add(t1); growIn(g); }
[-0.8, 0, 0.8].forEach((dx, i) => { const s = unfoldSheet({ w: 0.62, h: 0.9, angle: [90, 80, 64][i], base: 0.35, draw: miniDoc, px: 200 }); s.position.set(T.X(4) + dx, 0, 0.1); growIn(s); });
[5, 4, 3, 2].forEach((n, i) => { const s = stack({ n, w: 0.42, d: 0.42, unit: 0.2, gap: 0.02, mat: [MAT.budget[0], MAT.budget[1], MAT.budget[2], MAT.brick][i] }); s.position.set(T.X(9) - 0.75 + i * 0.5, 0, 0); growIn(s); });
{ const g = new THREE.Group(); g.position.set(T.X(12), 0, 0); [[-1, -1.2], [1, -1.2], [1, 1.2], [-1, 1.2]].forEach(([dx, dz]) => g.add(block(0.08, 0.5, 0.08, timber, { r: 0.012, at: V(dx, 0.25, dz) }))); growIn(g); }
[3, 2, 3].forEach((n, i) => { const s = stack({ n, w: 0.55, d: 0.55, unit: 0.24, gap: 0.02, mat: i === 1 ? MAT.aac : MAT.brick }); s.position.set(T.X(17) - 0.5 + i * 0.62, 0, -0.9 + (i % 2) * 0.5); growIn(s); });
{ const heap = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), sand); heap.scale.set(1.2, 0.55, 1); heap.position.set(T.X(17) + 0.4, 0, 1.2); heap.castShadow = heap.receiveShadow = true; growIn(heap); }
function frameMini(stage) { const g = new THREE.Group(); const w = 6, d = 5;
  if (stage === 1) { g.add(span(-3.6, 3.6, 0, 0.15, -3, 3, MAT.soilSide, 0.04)); [-2.6, 0, 2.6].forEach((x) => [-2, 2].forEach((z) => g.add(span(x - 0.55, x + 0.55, 0.15, 0.5, z - 0.55, z + 0.55, MAT.concrete, 0.04)))); }
  else { g.add(span(-w / 2 - 0.25, w / 2 + 0.25, 0, 0.35, -d / 2 - 0.25, d / 2 + 0.25, MAT.plinthBase, 0.03));
    const cols = () => [-2.85, 0, 2.85].forEach((x) => [-2.35, 2.35].forEach((z) => g.add(span(x - 0.18, x + 0.18, 0.35, 2.7, z - 0.18, z + 0.18, MAT.concrete, 0.03))));
    if (stage === 2) cols();
    if (stage === 3) { const s = storey(w, d, 1.2, { mat: MAT.brick }); s.position.y = 0.35; g.add(s); cols(); }
    if (stage === 4) { const s = storey(w, d, 2.3, { mat: MAT.brick, front: [{ x0: -0.5, x1: 0.4, y0: 0, y1: 1.9 }, { x0: -2.3, x1: -1.3, y0: 0.8, y1: 1.9 }, { x0: 1.2, x1: 2.4, y0: 0.8, y1: 1.9 }] });
      s.position.y = 0.35; g.add(s, span(-w / 2 - 0.3, w / 2 + 0.3, 2.65, 2.87, -d / 2 - 0.3, d / 2 + 0.3, MAT.slab, 0.03)); } }
  return g; }
[[21, 1], [25, 2], [28, 3], [33, 4], [38, 4]].forEach(([st, k]) => { const m = frameMini(k); m.scale.setScalar(0.42); m.position.set(T.X(st), 0, 0); m.rotation.y = -Math.PI / 2; growIn(m); });
[[13, 36, 4.5, 1.3], [19, 26, -5.2, 1.2], [17, 17, -4.8, 1.1]].forEach(([s, st, z, hh]) => { const t = tree(s, hh, s === 17 ? { kind: 'cone' } : {}); t.position.set(T.X(st), 0, z); growIn(t); });

// ---------------- lights: window spill, porch lamp, streetlight (constant count; intensities per frame) ----------------
const pts = [];
const addPoint = (local, color, i0, parent = house) => { const l = new THREE.PointLight(color, i0, 0, 2); l.position.copy(local); parent.add(l); pts.push({ l, i0 }); return l; };
addPoint(V(-3.35, PL + 1.2, HD / 2 + 2.4), '#FFB062', 3); addPoint(V(1.9, PL + 1.2, HD / 2 + 2.4), '#FFB062', 3.5);
addPoint(V(-HW / 2 - 2.4, PL + 1.2, 0), '#FFB062', 3); addPoint(V(DOORX + 0.6, PL + 2.3, HD / 2 + 1.4), '#FFC27A', 2.2);
const streetLamp = addPoint(V(PX - 1.35, 6.3, HP.z + 9), '#FFC78A', 70, S.scene);

S.content.add(T.group, ground, house, yard, street, sky);

// ---------------- post: bloom (glow of key, windows, lamps) + grade (dusk split-tone → navy) ----------------
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.35, 0.35, 0.92); S.composer.insertPass(bloom, 2);
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uSat: { value: 1 }, uNavy: { value: 0 }, uNv: { value: new THREE.Vector3(0.055, 0.14, 0.25) }, uSplit: { value: 1 }, uVig: { value: 0.4 }, uCon: { value: 1.0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uSat, uNavy, uSplit, uVig, uCon; uniform vec3 uNv; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat); c = (c - 0.5) * uCon + 0.5;
      c += uSplit * mix(vec3(-0.01, -0.004, 0.035), vec3(0.035, 0.012, -0.022), smoothstep(0.12, 0.7, l));
      c = mix(c, uNv + c * vec3(0.55, 0.7, 0.95) * 0.75, uNavy);
      vec2 q = vUv - 0.5; c *= 1.0 - uVig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.8)));
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }` });
S.composer.addPass(grade);

// ---------------- camera ----------------
house.updateMatrixWorld(true);
const keyWorld = () => { keyG.updateMatrixWorld(true); return keyG.localToWorld(KEYTIP.clone()); };
const K0 = keyPiv.localToWorld(V(0, 0, 0.2));                    // a stable point at the lock (camera aim)
const A0 = { t: K0.clone().add(V(0, 0.9, 0)), yaw: -93, pitch: 6.5, dist: 25, fov: 30, tx: 960, ty: 560 };
const A1 = { t: K0.clone().add(V(0, 0.15, 0)), yaw: -95, pitch: 3.6, dist: 7.2, fov: 29, tx: 860, ty: 560 };
const E = { t: V(112, 0, -0.5), yaw: -90, pitch: 15, dist: 64, fov: 25, tx: 960, ty: 490 };
function camAt(t) {
  const d = smooth(prog(t, 0, 7.4)) * 0.85 + prog(t, 0, 7.4) * 0.15;      // slow, constant-feeling dolly with a soft start
  const At = A0.t.clone().lerp(A1.t, d), yawA = lerp(A0.yaw, A1.yaw, d), pA = lerp(A0.pitch, A1.pitch, d), dA = Math.exp(lerp(Math.log(A0.dist), Math.log(A1.dist), d)), fA = lerp(A0.fov, A1.fov, d);
  const tyA = lerp(A0.ty, A1.ty, d), txA = lerp(A0.tx, A1.tx, d);
  const w = smooth(prog(t, 7.0, 5.0)); const w2 = smooth(prog(t, 8.2, 3.8));
  return { target: At.clone().lerp(E.t, w2), yaw: lerp(yawA, E.yaw, w), pitch: lerp(pA, E.pitch, w) + 20 * Math.pow(Math.sin(Math.PI * w), 1.5) * (1 - 0.3 * w),
    dist: Math.exp(lerp(Math.log(dA), Math.log(E.dist), w)), fov: lerp(fA, E.fov, w), tx: lerp(txA, E.tx, w), ty: lerp(tyA, E.ty, w) };
}
let CAM = null;
function setCam(c, jx = 0, jy = 0) { const cam = S.camera, el = c.pitch * Math.PI / 180, az = c.yaw * Math.PI / 180;
  cam.fov = c.fov; cam.near = Math.max(0.05, c.dist * 0.006); cam.far = 2400;
  cam.position.set(c.target.x + c.dist * Math.cos(el) * Math.sin(az), c.target.y + c.dist * Math.sin(el), c.target.z + c.dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(c.target); cam.setViewOffset(W, H, -(c.tx - W / 2) + jx, -(c.ty - H / 2) + jy, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }

// ---------------- timeline ----------------
const ringR = (t) => { const u = prog(t, 7.7, 3.4); return u <= 0 ? -1 : 9 * Math.pow(30, u); };
const tabDir = V(...PP.light.keyDir).normalize();
const cD = { key: lin('#FF9C6C'), hemiS: lin('#5C5A9E'), hemiG: lin('#3A2C36'), fog: lin('#4C3F70'), fill: lin('#8E9BD8') };
const cB = { key: lin(PP.light.key), hemiS: lin(PP.light.hemiSky), hemiG: lin(PP.light.hemiGround), fog: lin(PP.fog), fill: lin(PP.light.fill) };
function sceneAt(t) {
  CAM = camAt(t); setCam(CAM);
  const k = smooth(prog(t, 7.6, 3.6));                    // dusk world → navy studio
  const Rr = ringR(t); U.uR.value = Rr; U.uGrid.value = smooth(prog(t, 7.2, 1.4));
  sinkers.forEach(({ obj, d }) => { const u = Rr < 0 ? 0 : clamp01((Rr - d * 0.75) / (0.35 * d + 3)); obj.visible = u < 1; obj.scale.y = Math.max(0.001, 1 - ease(u)); });
  { const u = Rr < 0 ? 0 : clamp01((Rr - 6) / 5); yard.visible = u < 1; yard.scale.y = Math.max(0.001, 1 - ease(u)); }
  shrinkers.forEach(({ obj, a, b, s }) => { const u = smooth(prog(t, 8.0, 2.6)); obj.position.copy(a).lerp(b, u); obj.scale.setScalar(lerp(1, s, u)); });
  T.group.visible = Rr > 0;
  stations.forEach(({ obj, d, s0 }) => { const u = Rr < 0 ? 0 : clamp01((Rr - d * 0.9) / (0.3 * d + 3)); obj.visible = u > 0; obj.scale.setScalar(Math.max(0.001, s0 * easeOut(u))); });
  // the house settles into the far-end model: a touch smaller, lights out, plinth stays
  house.scale.setScalar(lerp(1, 0.86, smooth(prog(t, 8.2, 3.0))));
  const lights = 1 - smooth(prog(t, 8.6, 2.2));
  winMat.emissiveIntensity = W0.win * lerp(0.12, 1, lights); winMatN.emissiveIntensity = W0.winN * lights; lampMat.emissiveIntensity = W0.lamp * lights;
  pts.forEach(({ l, i0 }) => (l.intensity = i0 * lights));
  // the key slides out of the lock at ~4 s, glows, then settles to the palette's slight glow
  const ku = easeOut(prog(t, 4.0, 0.7)); keyG.visible = ku > 0.001; const KS = 1.7; keyG.scale.set(KS * lerp(0.6, 1, ku), KS * lerp(0.6, 1, ku), KS * Math.max(0.001, ku));
  keyMat.emissiveIntensity = lerp(PP.orangeGlow, 1.15, Math.exp(-Math.pow((t - 4.7) / 0.55, 2))) * (ku > 0 ? 1 : 0) + 0.25 * (1 - k);
  // light: low after-sunset key from behind the house → navy studio key + rim
  const kd = SUN.clone().setY(0.16).normalize().lerp(tabDir, k).normalize(); const center = HP.clone().lerp(V(84, 0, 0), k);
  S.light({ center, extent: lerp(34, 80, k), softness: lerp(10, 8, k), aoRadius: lerp(0.7, 1.4, k) });
  S.key.position.copy(center).addScaledVector(kd, 180); S.key.target.position.copy(center); S.key.intensity = lerp(1.1, PP.light.keyI * 1.3, k); S.key.color.copy(cD.key).lerp(cB.key, k);
  S.key.shadow.camera.far = 420; S.key.shadow.camera.updateProjectionMatrix();
  S.hemi.color.copy(cD.hemiS).lerp(cB.hemiS, k); S.hemi.groundColor.copy(cD.hemiG).lerp(cB.hemiG, k); S.hemi.intensity = lerp(1.25, PP.light.hemiI, k);
  S.fill.color.copy(cD.fill).lerp(cB.fill, k); S.fill.intensity = lerp(0.55, PP.light.fillI, k); S.fill.position.copy(center).add(V(-70, 35, -25)); S.fill.target.position.copy(center);
  if (rim) rim.intensity = lerp(0.0, PP.light.rimI, k);
  S.scene.environmentIntensity = lerp(0.12, PP.light.env, k);
  S.scene.fog.color.copy(cD.fog).lerp(cB.fog, k); S.scene.fog.near = lerp(35, 170, k); S.scene.fog.far = lerp(340, 720, k);
  S.scene.background.copy(cB.fog);
  sky.position.copy(S.camera.position); SKY.uNavy.value = smooth(prog(t, 8.0, 2.8)); sky.visible = SKY.uNavy.value < 0.999;
  hills.forEach((g) => g.children.forEach((m) => { m.material.transparent = true; m.material.opacity = 1 - smooth(prog(t, 8.4, 2.0)); }));
  const bell = smooth(prog(t, 7.8, 1.4)) * (1 - smooth(prog(t, 10.0, 1.6)));
  grade.uniforms.uSat.value = lerp(lerp(1.04, 1.0, k), 0.45, bell); grade.uniforms.uNavy.value = 0.4 * bell; grade.uniforms.uSplit.value = 1 - k;
  grade.uniforms.uVig.value = lerp(0.45, 0.22, k); grade.uniforms.uCon.value = lerp(1.05, 1.0, k);
  bloom.strength = lerp(0.38, 0.22, k);
}

// ---------------- 2D: haze, key glow, label, letterbox, end card, grain ----------------
const mono = (w, s) => `${w} ${s}px ${FONT.mono}`;
const proj = (v) => { const p = v.clone().project(S.camera); return { x: (p.x + 1) * W / 2, y: (1 - p.y) * H / 2, ok: p.z < 1 && p.z > -1 }; };
function txt(s, x, y, { f = mono(500, 16), color = CHALK, align = 'left', spacing = 0, alpha = 1, base = 'alphabetic', shadow = 0, sc = 'rgba(8,16,30,0.55)' } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = f; ctx.letterSpacing = spacing + 'px'; ctx.textAlign = align; ctx.textBaseline = base;
  if (shadow) { ctx.shadowColor = sc; ctx.shadowBlur = shadow; } ctx.fillStyle = color; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; }
function haze(t) { const a = 1 - smooth(prog(t, 7.6, 2.0)); if (a <= 0) return;
  const f = V(Math.sin(CAM.yaw * Math.PI / 180), 0, Math.cos(CAM.yaw * Math.PI / 180)).negate(); const hp = proj(S.camera.position.clone().addScaledVector(f, 600)); if (!hp.ok) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, hp.y - 160, 0, hp.y + 90);
  g.addColorStop(0, 'rgba(120,90,150,0)'); g.addColorStop(0.62, `rgba(232,150,110,${0.16 * a})`); g.addColorStop(1, 'rgba(120,90,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, hp.y - 160, W, 250); ctx.restore(); }
function keyGlow(t) { if (!keyG.visible) return; const a = smooth(prog(t, 4.0, 0.6)) * (1 - smooth(prog(t, 9.0, 1.5))); if (a <= 0) return; const q = proj(keyWorld()); if (!q.ok) return;
  const pulse = 1 + 0.6 * Math.exp(-Math.pow((t - 4.7) / 0.5, 2)); const r = 90 * pulse * Math.min(1.4, 8 / Math.max(2, S.camera.position.distanceTo(keyWorld())));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 2.2); g.addColorStop(0, `rgba(239,75,6,${0.38 * a})`); g.addColorStop(1, 'rgba(239,75,6,0)');
  ctx.fillStyle = g; ctx.fillRect(q.x - r * 2.2, q.y - r * 2.2, r * 4.4, r * 4.4); ctx.restore(); }
function keyLabel(t) { const a = smooth(prog(t, 4.5, 0.5)) * (1 - smooth(prog(t, 7.6, 0.6))); if (a <= 0) return; const q = proj(keyWorld()); if (!q.ok) return;
  const ex = q.x + 150, ey = q.y - 150 + 8 * (1 - a), dir = 1;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = CHALK; ctx.fillStyle = CHALK; ctx.lineWidth = 1.3; ctx.shadowColor = 'rgba(8,16,30,0.5)'; ctx.shadowBlur = 6;
  const draw = smooth(prog(t, 4.5, 0.4)); ctx.beginPath(); ctx.moveTo(q.x, q.y); const mx = lerp(q.x, ex, draw), my = lerp(q.y, ey, draw); ctx.lineTo(mx, my); if (draw >= 1) ctx.lineTo(ex + dir * 30, ey); ctx.stroke();
  ctx.beginPath(); ctx.arc(q.x, q.y, 4.2, 0, 7); ctx.fill(); ctx.restore();
  const ta = a * smooth(prog(t, 4.75, 0.4)); txt('45 · KEYS', ex + dir * 42, ey + 1, { f: mono(600, 22), spacing: 3.2, base: 'middle', alpha: ta, shadow: 10, sc: 'rgba(6,12,24,0.8)' });
  txt('STATION 45 · HANDOVER', ex + dir * 42, ey + 30, { f: mono(500, 13), spacing: 2.2, base: 'middle', alpha: ta * 0.8, color: CHALK, shadow: 10, sc: 'rgba(6,12,24,0.85)' }); }
const BAR = Math.round((H - W / 2.39) / 2);   // 2.39:1 → 138 px bars
function letterbox(t) { const bar = BAR * (1 - smooth(prog(t, 8.6, 3.0))); if (bar < 0.5) return; ctx.fillStyle = '#050B14'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar);
  const a = smooth(prog(t, 0.6, 0.9)) * (1 - smooth(prog(t, 3.4, 0.7))); if (a > 0) { txt('NORTH KARNATAKA  ·  DUSK', W / 2, H - bar + 76, { f: mono(500, 15), spacing: 5, align: 'center', alpha: a * 0.78, color: '#C9D8EA' });
    ctx.save(); ctx.globalAlpha = a * 0.4; ctx.fillStyle = '#C9D8EA'; ctx.fillRect(W / 2 - 230, H - bar + 52, 460 * a, 1); ctx.restore(); } }
// end card: navy, faint table grid, white logo centred, thin orange rule, mono line, url; everything fades in gently and out at the end
let gridCard = null;
function cardGrid() { if (gridCard) return gridCard; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  x.fillStyle = NAVY; x.fillRect(0, 0, W, H); const s = 48, ox = (W / 2) % s, oy = (H / 2) % s;
  for (let gx = ox; gx < W; gx += s) { const major = Math.round((gx - W / 2) / s) % 4 === 0; x.fillStyle = major ? 'rgba(143,179,218,0.085)' : 'rgba(143,179,218,0.04)'; x.fillRect(Math.round(gx), 0, 1, H); }
  for (let gy = oy; gy < H; gy += s) { const major = Math.round((gy - H / 2) / s) % 4 === 0; x.fillStyle = major ? 'rgba(143,179,218,0.085)' : 'rgba(143,179,218,0.04)'; x.fillRect(0, Math.round(gy), W, 1); }
  const v = x.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(14,36,64,0)'); v.addColorStop(1, 'rgba(5,11,20,0.7)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
  return (gridCard = c); }
function endCard(t) { const inA = smooth(prog(t, 11.7, 0.9)); if (inA <= 0) return; const out = 1 - smooth(prog(t, 18.9, 1.1));
  ctx.save(); ctx.globalAlpha = inA; ctx.drawImage(cardGrid(), 0, 0); ctx.restore();
  const rv = (at, d = 0.9) => smooth(prog(t, at, d)) * out;
  let a = rv(12.5, 1.1); const lw = 470, lh = lw * logo.naturalHeight / logo.naturalWidth, ly = 450 - lh / 2 + 10 * (1 - a);
  if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.drawImage(logo, W / 2 - lw / 2, ly, lw, lh); ctx.restore(); }
  a = rv(13.3, 0.9); if (a > 0) { const rw = 260 * smooth(prog(t, 13.3, 1.0)); ctx.save(); ctx.globalAlpha = out; ctx.shadowColor = ORANGE; ctx.shadowBlur = 14; ctx.fillStyle = ORANGE; ctx.fillRect(W / 2 - rw / 2, 612, rw, 2.5); ctx.restore(); }
  a = rv(13.9); if (a > 0) txt('BUILDING BETTER FUTURES', W / 2 + 4, 676 + 8 * (1 - a), { f: mono(600, 24), spacing: 9, align: 'center', alpha: a, color: CHALK });
  a = rv(14.5); if (a > 0) txt('buynbuild.in', W / 2, 730 + 8 * (1 - a), { f: mono(500, 19), spacing: 3, align: 'center', alpha: a, color: LABEL });
  const fo = smooth(prog(t, 19.2, 0.8)); if (fo > 0) { ctx.save(); ctx.globalAlpha = fo * 0.85; ctx.fillStyle = '#050B14'; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
let grainPat = null;
function grain(t) { if (!grainPat) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), id = x.createImageData(256, 256); let r = 17;
    for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = r % 256; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 10; } x.putImageData(id, 0, 0); grainPat = ctx.createPattern(c, 'repeat'); }
  const o = Math.floor(t * 30) * 37 % 256; ctx.save(); ctx.translate(-o, -(o * 3 % 256)); ctx.fillStyle = grainPat; ctx.fillRect(o, o * 3 % 256, W, H); ctx.restore(); }

// ---------------- render: jittered sub-frame AA ----------------
const JIT = [[0, 0], [0.5, 0.25], [-0.25, 0.5], [0.25, -0.5]];
window.renderAt = (tt) => {
  const t = Math.max(0, Math.min(20, +tt || 0)); ctx.globalAlpha = 1;
  if (t < 12.6) { sceneAt(t);
    for (let i = 0; i < JIT.length; i++) { setCam(CAM, JIT[i][0], JIT[i][1]); const img = S.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
    axc.globalAlpha = 1; setCam(CAM); ctx.drawImage(acc, 0, 0);
    haze(t); keyGlow(t); keyLabel(t); letterbox(t);
  } else { ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, H); }
  endCard(t); grain(t);
};
window.READY = true; window.GPU = S.gpu;
