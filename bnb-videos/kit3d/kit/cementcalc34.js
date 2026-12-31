// Y34 cement-calculator kit (Cement calculator — how it works). Three "jobs" side by side on the 30×40 tile (back row): a plaster wall with a thin
// plaster skin that grows over its face, a short brick course with one glowing mortar bed joint, and a small slab poured inside formwork. Props for the
// method, all as 3D objects: orange tape lines per job, a translucent wet-volume block rising from each job with a larger dry-volume ghost, a hero glass
// "mix box" with loose 3D grains (dark gaps) that pack down when water pours in (the block shrinks, a dry ghost stays at the old size), a "parts" row of
// cubes (one grey cement cube + sand cubes fading into ghosts: counts left blank; a stone row for concrete; a richer row with fewer sand cubes), a share
// bar that slices into cement / sand (/ stone) with the grey slice glowing, unbranded cement bags (label "CEMENT · weight: on the bag"), a bag pile that
// stacks one by one with a ghost "round up" bag, a torn bag with a grey puff, mortar drops under the wall, a bag hardening on a damp patch, a pallet +
// cover, a thin "+ wastage" layer, a dark-glass SAMPLE quote board and a generic calculator board. NO numbers anywhere: no factors, ratios, thicknesses,
// bag weights, bags-per-area, wastage percentages or prices. Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like brick22.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — skins/joints/decals stand ≥ 0.04 proud (or cut through) with polygonOffset on flat decals.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const BRICKS = ['#B8643E', '#AD5B36', '#C06E46', '#A8583A', '#B5613F'];
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
let SEED = 11; const rnd = () => ((SEED = (SEED * 16807) % 2147483647) / 2147483647);
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s, it = '') => (x.font = `${it} 700 ${s}px Cormorant, Georgia`);

// ---- an unbranded cement bag (lying: x 2.2 wide, y 1.3 deep, z 0.5 high; label on top). Generic text only: "CEMENT" + "weight: on the bag".
let labelT = null;
function bagLabel() { if (labelT) return labelT; labelT = canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#B9B2A8'; x.fillRect(0, 0, w, h); SEED = 5;
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(255,255,255,${0.05 + rnd() * 0.06})`; x.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 12, 1); }
  x.fillStyle = 'rgba(255,255,255,0.94)'; x.beginPath(); x.roundRect(26, 22, w - 52, h - 44, 22); x.fill(); x.fillStyle = '#3E4A5C'; x.beginPath(); x.roundRect(26, 22, w - 52, 96, [22, 22, 0, 0]); x.fill();
  x.fillStyle = '#fff'; inter(x, 58); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CEMENT', w / 2, 72);
  x.fillStyle = '#5B534C'; inter(x, 30, 700); x.fillText('WEIGHT', w / 2, 168); x.strokeStyle = '#8C8478'; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.roundRect(110, 196, w - 220, 70, 12); x.stroke(); x.setLineDash([]);
  x.fillStyle = '#8C8478'; corm(x, 40, 'italic'); x.fillText('on the bag', w / 2, 233); }).t; return labelT; }
function bagMesh(o = {}) { const g = new THREE.Group(); const sack = std(o.color || '#B9B2A8', { roughness: 0.95, transparent: !!o.ghost, opacity: o.ghost ? 0.4 : 1, depthWrite: !o.ghost });
  const W = 2.2, H = 0.5, D = 1.3; const body = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 4, 0.2), sack); body.castShadow = !o.ghost; body.receiveShadow = true; body.position.y = H / 2; g.add(body);
  let lab = null; if (!o.ghost) { lab = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.94), new THREE.MeshStandardMaterial(decal({ map: bagLabel(), roughness: 0.8 }))); lab.rotation.x = -Math.PI / 2; lab.position.set(0, H + 0.035, 0); g.add(lab); }
  else { const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true, opacity: 0.9 })); ed.position.y = H / 2; g.add(ed); g.userData.ed = ed; }
  g.userData.sack = sack; g.userData.body = body; g.userData.lab = lab; return g; }

export function buildCementCalc(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const mortarM = std('#D9CCB6', { roughness: 0.95 }), plinthM = std('#C9A887', { roughness: 0.9 }), plasterM = std('#F1E6D4', { roughness: 0.92 }), concM = std('#BDB6AA', { roughness: 0.85 });
  const brickTex = canvasTex(512, 256, (x) => { x.fillStyle = '#DCCBB2'; x.fillRect(0, 0, 512, 256); for (let r = 0; r < 8; r++) for (let k = -1; k < 5; k++) { const ox = (r % 2) * 64;
    x.fillStyle = BRICKS[(r * 7 + k * 3 + 16) % 5]; x.fillRect(k * 128 + ox + 5, r * 32 + 4, 118, 25); } }).t;
  brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
  const YF = 22, TH = 0.9, YB = YF + TH;

  // ---- JOB 1: plaster wall (x 2.5–9.5): brick-textured core on a plinth; a cream plaster skin grows up over its face (cuts into the core: no shared plane)
  const PW0 = 2.5, PW1 = 9.5, PZB = 0.5, PZT = 6.0;
  const plasterG = add(new THREE.Group());
  box(plasterG, PW0 - 0.4, PW1 + 0.4, YF - 0.6, YB + 0.5, 0, PZB, plinthM);
  { const t = brickTex.clone(); t.needsUpdate = true; t.repeat.set((PW1 - PW0) / 4, (PZT - PZB) / 2); box(plasterG, PW0, PW1, YF, YB, PZB, PZT, std('#FFFFFF', { map: t, roughness: 0.9 })); }
  const skin = box(plasterG, PW0 + 0.06, PW1 - 0.06, YF - 0.16, YF + 0.05, PZB + 0.04, PZT - 0.05, plasterM);
  const skinTop = PZT - 0.05, skinBot = PZB + 0.04;
  const plaster = { top: [6, YF - 0.3, PZT + 1.2], mid: [6, YF - 0.3, 3.2],
    set(p = 1) { p = clamp(p); skin.visible = p > 0.005; const h = Math.max(0.001, (skinTop - skinBot) * p); skin.scale.y = h / (skinTop - skinBot); skin.position.y = skinBot + h / 2; } };
  R(() => plaster.set(1));

  // ---- JOB 2: brick course (x 11.5–18.5): plinth, recessed mortar core, bricks (instanced) that drop in course by course; one glowing bed joint
  const BX0 = 11.5, BX1 = 18.5, BZB = 0.5, CH = 0.55, NC = 4, CL = 1.1, BZT = BZB + NC * CH;
  const brickG = add(new THREE.Group());
  box(brickG, BX0 - 0.4, BX1 + 0.4, YF - 0.6, YB + 0.5, 0, BZB, plinthM);
  const core = box(brickG, BX0 + 0.04, BX1 - 0.04, YF + 0.05, YB - 0.05, BZB, BZT - 0.03, mortarM);
  const pieces = []; SEED = 23;
  for (let c = 0; c < NC; c++) { const off = (c % 2) * CL / 2; for (let a = BX0 - off; a < BX1; a += CL) { const lo = Math.max(BX0, a), hi = Math.min(BX1, a + CL); if (hi - lo < 0.25) continue; pieces.push({ c, x0: lo, x1: hi, col: BRICKS[Math.floor(rnd() * 5)] }); } }
  const brickIM = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, 0.04), std('#FFFFFF', { roughness: 0.88 }), pieces.length); brickIM.castShadow = brickIM.receiveShadow = true; brickG.add(brickIM);
  const bcol = pieces.map((p) => new THREE.Color(p.col)); let brickKey = '';
  const mtx = new THREE.Matrix4(), qI = new THREE.Quaternion(), sv = new THREE.Vector3(), vv = new THREE.Vector3();
  const JZ = BZB + 2 * CH;   // the glowing bed joint between course 2 and 3
  const jointM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.0, roughness: 0.5 });
  const jointMe = box(brickG, BX0 + 0.08, BX1 - 0.08, YF - 0.06, YF + 0.4, JZ - 0.025, JZ + 0.025, jointM, false);
  const course = { top: [15, YF - 0.3, BZT + 1.0], joint: [15, YF - 0.2, JZ],
    // build 0..1 over the courses; glow 0..1 on the joint (orange) ; color override
    set(build = 1, glow = 0, color = ORANGE) { const k = Math.round(build * 300) + ''; const n = NC * clamp(build); core.visible = build > 0.001;
      core.scale.y = Math.max(0.001, Math.min(1, n / NC)); core.position.y = BZB + (BZT - 0.03 - BZB) * core.scale.y / 2;
      if (k !== brickKey) { brickKey = k; pieces.forEach((p, i) => { const q = clamp(n - p.c), sc = q > 0 ? 1 : 0; sv.set(Math.max(0.001, (p.x1 - p.x0 - 0.07) * sc), Math.max(0.001, (CH - 0.08) * sc), Math.max(0.001, TH * sc));
        vv.copy(P((p.x0 + p.x1) / 2, YF + TH / 2, BZB + p.c * CH + CH / 2 + (1 - easeOut(q)) * 2.2)); mtx.compose(vv, qI, sv); brickIM.setMatrixAt(i, mtx); brickIM.setColorAt(i, bcol[i]); });
        brickIM.instanceMatrix.needsUpdate = true; if (brickIM.instanceColor) brickIM.instanceColor.needsUpdate = true; }
      const g = clamp(glow); jointMe.visible = n > 2.05; jointM.color.set('#D9CCB6').lerp(new THREE.Color(color), g); jointM.emissive.set(color); jointM.emissiveIntensity = 0.7 * g; } };
  R(() => course.set(1, 0));

  // ---- JOB 3: slab (x 20.5–27.5, y 18.5–24.5): timber formwork boards; concrete fills inside (top stays below the board tops)
  const SX0 = 20.5, SX1 = 27.5, SY0 = 18.5, SY1 = 24.5, SZT = 1.1;
  const slabG = add(new THREE.Group()); const formM = std('#A8774E', { roughness: 0.75 });
  box(slabG, SX0 - 0.2, SX1 + 0.2, SY0 - 0.2, SY0, 0, SZT, formM); box(slabG, SX0 - 0.2, SX1 + 0.2, SY1, SY1 + 0.2, 0, SZT, formM);
  box(slabG, SX0 - 0.2, SX0, SY0 + 0.01, SY1 - 0.01, 0, SZT - 0.02, formM); box(slabG, SX1, SX1 + 0.2, SY0 + 0.01, SY1 - 0.01, 0, SZT - 0.02, formM);
  const concMe = box(slabG, SX0 + 0.02, SX1 - 0.02, SY0 + 0.02, SY1 - 0.02, 0, 0.95, concM.clone());
  const rebarM = std('#5E6670', { roughness: 0.5, metalness: 0.4 }); const rebarG = new THREE.Group(); slabG.add(rebarG);
  for (let i = 0; i < 6; i++) { const x = SX0 + 0.7 + i * 1.12; box(rebarG, x - 0.05, x + 0.05, SY0 + 0.3, SY1 - 0.3, 0.42, 0.52, rebarM); }
  for (let i = 0; i < 5; i++) { const y = SY0 + 0.7 + i * 1.15; box(rebarG, SX0 + 0.3, SX1 - 0.3, y - 0.05, y + 0.05, 0.53, 0.63, rebarM); }
  const slab = { top: [24, 21.5, 2.4], front: [24, SY0 - 0.3, 1.2],
    set(fill = 1, set_ = 1) { fill = clamp(fill); concMe.visible = fill > 0.005; const h = Math.max(0.001, 0.95 * fill); concMe.scale.y = h / 0.95; concMe.position.y = h / 2;
      concMe.material.color.set('#8E8A84').lerp(new THREE.Color('#C9C3B8'), clamp(set_)); rebarG.visible = fill < 0.75; } };
  R(() => slab.set(1, 1));

  // ---- one bag dropping in front of each job (opening)
  const jobBagAt = [[6, 17.6], [15, 17.6], [24, 15.8]]; const jobBags = jobBagAt.map(([x, y], i) => { const g = add(bagMesh()); g.position.copy(P(x, y, 0)); g.rotation.y = (i - 1) * 0.12; return g; });
  const bags3 = { at: (i) => [jobBagAt[i][0], jobBagAt[i][1], 1.2], set(p) { jobBags.forEach((g, i) => { const q = prog(p, i * 0.22, i * 0.22 + 0.5); g.visible = q > 0.001; g.position.y = (1 - easeOut(q)) * 4.5; g.scale.setScalar(Math.max(0.001, q > 0.95 ? 1 + 0.06 * Math.sin((q - 0.95) * 60) * (1 - q) * 20 : 1)); }); } };
  R(() => bags3.set(0));

  // ---- tape lines (orange bars with end posts) that grow with p
  const tapeM = std(ORANGE, { roughness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 });
  function tape(a, b, w = 0.14) { const g = add(new THREE.Group()); const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); d.normalize();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), tapeM); bar.castShadow = true; g.add(bar); const e0 = new THREE.Mesh(new THREE.BoxGeometry(w * 2.6, w * 0.8, w * 2.6), tapeM), e1 = e0.clone(); g.add(e0, e1);
    g.position.copy(A); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const o = { a, b, mid: a.map((v, i) => (v + b[i]) / 2), set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, L * ease(p)); bar.scale.y = l; bar.position.y = l / 2; e1.position.y = l; } };
    R(() => o.set(0)); return o; }
  const tapes = { pLen: tape([PW0, YF - 1.0, 0.1], [PW1, YF - 1.0, 0.1]), pHgt: tape([PW0 - 0.7, YF - 0.3, PZB], [PW0 - 0.7, YF - 0.3, PZT]), pThk: tape([PW1 + 0.5, YF - 0.16, PZT + 0.25], [PW1 + 0.5, YF + 0.05, PZT + 0.25], 0.1),
    bLen: tape([BX0, YF - 1.0, 0.1], [BX1, YF - 1.0, 0.1]), bHgt: tape([BX1 + 0.7, YF - 0.3, BZB], [BX1 + 0.7, YF - 0.3, BZT]),
    sLen: tape([SX0, SY0 - 0.9, 0.1], [SX1, SY0 - 0.9, 0.1]), sWid: tape([SX1 + 0.9, SY0, 0.1], [SX1 + 0.9, SY1, 0.1]), sDep: tape([SX1 + 0.5, SY0 - 0.5, 0], [SX1 + 0.5, SY0 - 0.5, 0.95]) };

  // ---- wet-volume blocks rising from each job + a larger dry-volume ghost around each (no factor shown)
  const glowM = (c, op = 0.55) => new THREE.MeshStandardMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 0.5, transparent: true, opacity: op, roughness: 0.4, depthWrite: false });
  const VOL = [{ c: [6, YF - 0.6], s: [6.4, 1.0, 4.4] }, { c: [15, YF - 0.6], s: [6.4, 1.3, 2.0] }, { c: [24, 21.5], s: [6.0, 5.0, 0.9] }];
  const vols = VOL.map((v) => { const g = add(new THREE.Group()); const wm = glowM(ORANGE, 0.5); const wet = new THREE.Mesh(new THREE.BoxGeometry(v.s[0], v.s[2], v.s[1]), wm); wet.renderOrder = 4; g.add(wet);
    const we = new THREE.LineSegments(new THREE.EdgesGeometry(wet.geometry), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true })); g.add(we);
    const dm = glowM(TEAL, 0.16); const dry = new THREE.Mesh(new THREE.BoxGeometry(v.s[0] * 1.14, v.s[2] * 1.3, v.s[1] * 1.3), dm); dry.renderOrder = 3; g.add(dry);
    const de = new THREE.LineSegments(new THREE.EdgesGeometry(dry.geometry), new THREE.LineDashedMaterial({ color: '#7FE6DC', transparent: true, dashSize: 0.3, gapSize: 0.2 })); de.computeLineDistances(); g.add(de);
    return { g, wet, we, wm, dry, de, dm, v }; });
  const volumes = { at: (i) => [VOL[i].c[0], VOL[i].c[1] - 4.8, VOL[i].s[2] * 1.3 + 2.6],
    // a 0..1 visibility, rise 0..1 (from the job up into the air), dry 0..1 (ghost grows)
    set(a, rise = 1, dry = 0) { a = clamp(a); vols.forEach((o, i) => { const q = clamp(a * 1.6 - i * 0.3); o.g.visible = q > 0.01; if (!o.g.visible) return; const k = ease(rise);
      o.g.position.copy(P(o.v.c[0], o.v.c[1] - 4.8 * k, o.v.s[2] / 2 + 0.6 + 1.6 * k)); o.wm.opacity = 0.5 * q; o.we.material.opacity = q; o.g.scale.setScalar(Math.max(0.001, 0.4 + 0.6 * easeOut(q)));
      const d = clamp(dry); o.dry.visible = o.de.visible = d > 0.01; o.dm.opacity = 0.16 * d; o.de.material.opacity = d; o.dry.scale.setScalar(Math.max(0.001, 0.88 + 0.12 * easeOut(d))); o.de.scale.copy(o.dry.scale); }); } };
  R(() => volumes.set(0));

  // ---- hero mix box (front centre): a glass box with loose grains + dark gaps; water pours in, grains pack down, the box shrinks; dry ghost stays
  const MX = 15, MY = 10.5, MS = 4.2, MH = 4.2, MH2 = 3.1;
  const mixG = add(new THREE.Group()); mixG.position.copy(P(MX, MY, 0));
  const baseM = std('#24344C', { roughness: 0.7 }); const mbase = rbox(mixG, MS + 0.6, 0.3, MS + 0.6, 0.08, baseM); mbase.position.y = 0.15;
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(MS - 0.1, MH - 0.1, 0.08), std('#16202E', { roughness: 0.9 })); backPanel.position.set(0, 0.3 + MH / 2, -MS / 2 + 0.12); mixG.add(backPanel);
  const NG = 216, grains = []; SEED = 41; { const n = 6; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const cem = rnd() < 0.22;
    grains.push({ l: [(i + 0.5) / n - 0.5 + (rnd() - 0.5) * 0.05, (k + 0.5) / n + (rnd() - 0.5) * 0.05, (j + 0.5) / n - 0.5 + (rnd() - 0.5) * 0.05], cem, r: cem ? 0.13 : 0.19 + rnd() * 0.04,
      j: [(rnd() - 0.5) * 0.04, (rnd() - 0.5) * 0.02, (rnd() - 0.5) * 0.04] }); } }
  const grainIM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), std('#FFFFFF', { roughness: 0.9, flatShading: true }), NG); grainIM.castShadow = true; grainIM.receiveShadow = true; mixG.add(grainIM);
  grains.forEach((g, i) => grainIM.setColorAt(i, new THREE.Color(g.cem ? '#8F9296' : ['#D8B98A', '#CFAE7C', '#E2C597'][i % 3])));
  const waterM = new THREE.MeshStandardMaterial({ color: '#4FA3D9', transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false, emissive: new THREE.Color('#2A6EA8'), emissiveIntensity: 0.25 });
  const water = new THREE.Mesh(new THREE.BoxGeometry(MS - 0.2, 1, MS - 0.2), waterM); water.renderOrder = 5; mixG.add(water);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1, 16), waterM); stream.renderOrder = 5; mixG.add(stream);
  const glassM = new THREE.MeshStandardMaterial({ color: '#CFE6F5', transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false }); const glass = new THREE.Mesh(new THREE.BoxGeometry(MS, 1, MS), glassM); glass.renderOrder = 6; mixG.add(glass);
  const glassE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(MS, 1, MS)), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true })); mixG.add(glassE);
  const ghostE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(MS + 0.5, MH + 0.5, MS + 0.5)), new THREE.LineDashedMaterial({ color: '#7FE6DC', transparent: true, dashSize: 0.3, gapSize: 0.18 })); ghostE.computeLineDistances(); mixG.add(ghostE);
  const ghostM = glowM(TEAL, 0.1); const ghost = new THREE.Mesh(new THREE.BoxGeometry(MS + 0.5, MH + 0.5, MS + 0.5), ghostM); ghost.renderOrder = 2; mixG.add(ghost);
  let mixKey = '';
  const mixBox = { at: [MX, MY, 0.3], top: [MX, MY, MH + 1.2], ghostTop: [MX + MS / 2, MY, MH + 0.9],
    // a = pop, pack 0..1 (loose → packed: grains lower and closer, box shrinks), water 0..1 (fill level), pour 0..1 (stream on), ghost 0..1 (dry ghost)
    set(a, pack = 0, wat = 0, pour = 0, gh = 0) { a = clamp(a); mixG.visible = a > 0.01; if (!mixG.visible) return; mixG.scale.setScalar(Math.max(0.001, backOut(a)));
      const pk = ease(pack), h = MH + (MH2 - MH) * pk; const k = Math.round(pk * 200) + '';
      if (k !== mixKey) { mixKey = k; grains.forEach((g, i) => { const sp = 1 - 0.18 * pk; const x = (g.l[0] + g.j[0]) * (MS - 0.6) * sp, z = (g.l[2] + g.j[2]) * (MS - 0.6) * sp, y = 0.3 + (g.l[1] + g.j[1]) * (h - 0.3);
        sv.setScalar(g.r * (1 + 0.5 * pk)); vv.set(x, y, z); mtx.compose(vv, qI, sv); grainIM.setMatrixAt(i, mtx); }); grainIM.instanceMatrix.needsUpdate = true; if (grainIM.instanceColor) grainIM.instanceColor.needsUpdate = true; }
      glass.scale.y = h; glass.position.y = 0.3 + h / 2; glassE.scale.y = h; glassE.position.y = glass.position.y; backPanel.scale.y = (h - 0.1) / (MH - 0.1); backPanel.position.y = 0.3 + h / 2;
      const wl = clamp(wat) * (h - 0.1); water.visible = wl > 0.02; water.scale.y = Math.max(0.001, wl); water.position.y = 0.32 + wl / 2;
      const pr = clamp(pour); stream.visible = pr > 0.08; stream.scale.y = Math.max(0.001, 3.2 * pr); stream.position.set(0, 0.3 + h + 3.6 - 1.6 * pr, 0);
      const gg = clamp(gh); ghostE.visible = ghost.visible = gg > 0.01; ghostE.material.opacity = gg; ghostM.opacity = 0.1 * gg; const gs = 0.85 + 0.15 * easeOut(gg); ghostE.scale.setScalar(gs); ghost.scale.setScalar(gs);
      ghostE.position.y = ghost.position.y = 0.3 + (MH + 0.5) * gs / 2 - 0.2; mixBox.top = [MX, MY, 0.3 + h + 1.0]; } };
  R(() => mixBox.set(0));

  // ---- parts rows: one grey cement cube + sand cubes (2 solid, then ghosts fading: "so many parts"); a stone row (concrete); a richer row (fewer sand)
  const CS = 1.35, cubeGeo = new RoundedBoxGeometry(CS, CS, CS, 3, 0.1);
  const cemM = std('#8F9399', { roughness: 0.8 }), sandM = std('#D8B98A', { roughness: 0.95 }), stoneM = std('#6F7C8C', { roughness: 0.7, flatShading: true });
  function partRow(y, mat, n, ghosts, withCement, x0) { const g = add(new THREE.Group()); const cubes = [];
    for (let i = 0; i < n + ghosts; i++) { const gh = i >= n; const m = gh ? new THREE.MeshStandardMaterial({ color: mat.color, transparent: true, opacity: 0.32 - (i - n) * 0.12, depthWrite: false, roughness: 0.9 }) : mat;
      const me = new THREE.Mesh(cubeGeo, m); me.castShadow = !gh; me.receiveShadow = true; g.add(me); const e = gh ? new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(CS, CS, CS)), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true, opacity: 0.5 - (i - n) * 0.18 })) : null; if (e) g.add(e);
      cubes.push({ me, e, x: x0 + (withCement ? 1 : 0) * (CS + 0.45) + i * (CS + 0.3) }); }
    let cem = null; if (withCement) { cem = new THREE.Mesh(cubeGeo, cemM.clone()); cem.castShadow = cem.receiveShadow = true; g.add(cem); }
    return { g, cubes, cem, y, x0, set(p, glow = 0) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return;
      if (cem) { const k = backOut(prog(p, 0, 0.35)); cem.visible = k > 0.01; cem.scale.setScalar(Math.max(0.001, k)); cem.position.copy(P(x0, y, CS / 2)); cem.material.emissive = cem.material.emissive || new THREE.Color(); cem.material.emissive.set(ORANGE); cem.material.emissiveIntensity = 0.8 * clamp(glow); cem.material.color.set('#8F9399').lerp(new THREE.Color(ORANGE), 0.7 * clamp(glow)); }
      cubes.forEach((c, i) => { const k = backOut(prog(p, 0.12 + i * 0.12, 0.42 + i * 0.12)); c.me.visible = k > 0.01; c.me.scale.setScalar(Math.max(0.001, k)); c.me.position.copy(P(c.x, y, CS / 2)); if (c.e) { c.e.visible = c.me.visible; c.e.scale.copy(c.me.scale); c.e.position.copy(c.me.position); } }); } };
  }
  const RX = 8.2; const parts = { sand: partRow(10.5, sandM, 2, 3, true, RX), stone: partRow(12.6, stoneM, 2, 3, false, RX), rich: partRow(12.8, sandM, 1, 1, true, 16.2) };
  parts.at = { richCement: [16.2, 12.8, CS + 0.6], cement: [RX, 10.5, CS + 0.6], sandEnd: [RX + CS + 0.45 + 4 * (CS + 0.3), 10.5, CS + 0.6], stone: [RX + CS + 0.45 + 2 * (CS + 0.3), 12.6, CS + 0.6], row: [RX + 4.5, 10.5, CS + 0.8] };
  R(() => { parts.sand.set(0); parts.stone.set(0); parts.rich.set(0); });

  // ---- share bar: the dry volume as one long block that slices into cement / sand (/ stone); the grey slice glows; rich = thicker grey slice
  const shareG = add(new THREE.Group()); const SB = { x0: 9.0, x1: 21.0, y: 8.0, h: 1.6, d: 1.6 };
  const segM = [cemM.clone(), sandM, stoneM]; const segs = segM.map((m) => { const me = rbox(shareG, 1, SB.h, SB.d, 0.08, m); return me; });
  const share = { at: { cement: [SB.x0 + 1, SB.y, SB.h + 0.9], mid: [(SB.x0 + SB.x1) / 2, SB.y, SB.h + 0.9] },
    // a pop, split 0..1 (gaps open), glow 0..1 (cement slice orange), rich 0..1 (cement share bigger), stone 0..1 (stone slice present)
    set(a, split = 0, glow = 0, rich = 0, stone = 0) { a = clamp(a); shareG.visible = a > 0.01; if (!shareG.visible) return; const L = (SB.x1 - SB.x0) * easeOut(a);
      const fc = 0.16 + 0.14 * ease(rich), fst = 0.34 * ease(stone), fs = 1 - fc - fst; const gap = 0.5 * ease(split), Lc = L - 2 * gap; let x = SB.x0;
      [[0, fc], [1, fs], [2, fst]].forEach(([i, f]) => { const me = segs[i], l = Math.max(0.001, Lc * f); me.visible = f > 0.01; me.scale.set(l, 1, 1); me.position.copy(P(x + l / 2, SB.y, SB.h / 2 + (i === 0 ? 0.5 * ease(split) : 0))); x += l + gap; });
      share.at.cement = [SB.x0 + Lc * fc / 2, SB.y, SB.h + 1.0 + 0.5 * ease(split)]; segs[0].material.emissive.set(ORANGE); segs[0].material.emissiveIntensity = 0.9 * clamp(glow); segs[0].material.color.set('#8F9399').lerp(new THREE.Color(ORANGE), 0.7 * clamp(glow)); } };
  R(() => share.set(0));

  // ---- bag pile (front centre): bags stack one by one (3 per layer, layers turn 90°); a ghost "round up" bag on top that fills; pallet + cover; + wastage layer
  const pileG = add(new THREE.Group()); const PX = 15, PY = 9.8; pileG.position.copy(P(PX, PY, 0)); const lift = new THREE.Group(); pileG.add(lift);
  // 12 bags, 4 per layer (2 along x × 2 along y), alternate layers nudged so the joints don't line up
  const NB = 12, pileBags = []; for (let i = 0; i < NB; i++) { const L = Math.floor(i / 4), j = i % 4; const b = bagMesh(); lift.add(b);
    b.userData.home = [((j % 2) - 0.5) * 2.28 + (L % 2 ? 0.12 : -0.12), (Math.floor(j / 2) - 0.5) * 1.36, L * 0.5]; b.rotation.y = (L % 2 ? 0.03 : -0.03) * (j % 2 ? 1 : -1); pileBags.push(b); }
  const ghostBag = bagMesh({ ghost: true, color: '#E6E0D6' }); lift.add(ghostBag); const ghostFull = bagMesh(); lift.add(ghostFull);
  const palletG = new THREE.Group(); pileG.add(palletG); const slatM = std('#B9925E', { roughness: 0.85 });
  [-1.1, 0, 1.1].forEach((dz) => { const s = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.22, 0.5), slatM); s.position.set(0, 0.11, dz); s.castShadow = true; palletG.add(s); });
  { const top = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.12, 3.1), slatM); top.position.y = 0.28; top.castShadow = true; palletG.add(top); }
  const coverM = std('#1E8F86', { roughness: 0.75, transparent: true, opacity: 0.92 }); const cover = new THREE.Mesh(new RoundedBoxGeometry(4.9, 1.9, 3.0, 4, 0.35), coverM); cover.castShadow = true; pileG.add(cover);
  const extraM = glowM(ORANGE, 0.7); const extra = new THREE.Mesh(new RoundedBoxGeometry(4.5, 0.3, 2.7, 3, 0.1), extraM); extra.renderOrder = 4; lift.add(extra);
  const bagPile = { top: [PX, PY, 2.6], slot: [PX, PY, 2.6],
    // n bags shown (fractional = dropping), ghost 0..1 (ghost bag visible), full 0..1 (ghost → full), pallet 0..1 (lift onto pallet), cover 0..1, extra 0..1, tint [color,k] for all bags
    set(n = 0, o = {}) { const vis = n > 0.001 || (o.ghost || 0) > 0.01; pileG.visible = vis; if (!vis) return;
      pileBags.forEach((b, i) => { const q = clamp(n - i); b.visible = q > 0.001; if (!b.visible) return; const h = b.userData.home; b.position.copy(P(h[0], h[1], h[2] + (1 - easeOut(q)) * 3.0));
        b.userData.sack.color.set('#B9B2A8'); if (o.tint) b.userData.sack.color.lerp(new THREE.Color(o.tint), clamp(o.tk || 0)); });
      const top = Math.ceil(Math.min(NB, n) / 4) * 0.5; const gq = clamp(o.ghost || 0), fq = clamp(o.full || 0);
      const slot = Math.min(NB - 1, Math.floor(n + 1e-6)), sh = pileBags[slot].userData.home, srot = 0;
      ghostBag.visible = gq > 0.01 && fq < 0.99; ghostBag.position.copy(P(sh[0], sh[1], sh[2] + (1 - easeOut(gq)) * 1.2)); ghostBag.rotation.y = srot; ghostBag.scale.set(1, Math.max(0.05, 0.45 + 0.55 * fq), 1);
      ghostBag.userData.sack.opacity = 0.35 * gq * (1 - fq); ghostBag.userData.ed.material.opacity = 0.9 * gq * (1 - fq);
      ghostFull.visible = fq > 0.01; ghostFull.position.copy(P(sh[0], sh[1], sh[2])); ghostFull.rotation.y = srot; ghostFull.scale.set(1, Math.max(0.05, 0.45 + 0.55 * fq), 1); ghostFull.userData.sack.color.set('#B9B2A8').lerp(new THREE.Color(ORANGE), 0.45 * Math.sin(Math.PI * fq));
      const pl = ease(o.pallet || 0); palletG.visible = pl > 0.01; palletG.scale.setScalar(Math.max(0.001, pl)); lift.position.y = 0.34 * pl;
      const cv = clamp(o.cover || 0); cover.visible = cv > 0.01; const ch = Math.max(top, 0.5) + 0.25; cover.scale.set(1.05, Math.max(0.05, (ch + 0.2) / 1.9), 1.05); cover.position.y = 0.34 * pl + (ch + 0.2) / 2 - 0.05 + (1 - easeOut(cv)) * 3.5; coverM.opacity = 0.92 * cv;
      const ex = clamp(o.extra || 0); extra.visible = ex > 0.01; extra.position.copy(P(0, 0, top + 0.15 + (1 - easeOut(ex)) * 1.5)); extraM.opacity = 0.7 * ex;
      bagPile.top = [PX, PY, 0.34 * pl + top + 1.2 + (ex > 0.5 ? 0.4 : 0)]; bagPile.slot = [PX + sh[0], PY + sh[1], sh[2] + 1.0]; } };
  R(() => bagPile.set(0));

  // ---- hero bag (big, upright, close-up): the label reads "CEMENT / weight: on the bag" (no number)
  const heroG = add(new THREE.Group()); { const b = bagMesh(); b.rotation.x = Math.PI / 2; b.position.set(0, 0.67, 0.25); heroG.add(b); heroG.userData.bag = b; }
  const HBX = 21.5, HBY = 8.6; const heroBag = { top: [HBX, HBY, 3.3], label: [HBX, HBY - 0.6, 1.6], set(a, spin = 0) { a = clamp(a); heroG.visible = a > 0.01; heroG.position.copy(P(HBX, HBY, 0)); heroG.scale.setScalar(Math.max(0.001, 1.9 * backOut(a))); heroG.rotation.y = spin; } };
  R(() => heroBag.set(0));

  // ---- wastage props: torn bag + grey puff (left), mortar drops under the plaster wall, a damp patch with a bag hardening (right)
  const tornG = add(new THREE.Group()); tornG.position.copy(P(8.5, 11, 0)); const halves = [0, 1].map((i) => { const g = new THREE.Group(); tornG.add(g); const s = std('#B9B2A8', { roughness: 0.95 });
    const me = new THREE.Mesh(new RoundedBoxGeometry(1.05, 0.5, 1.3, 3, 0.18), s); me.position.set(i ? 0.55 : -0.55, 0.25, 0); me.castShadow = true; g.add(me); return g; });
  const heapM = std('#9A9DA2', { roughness: 1 }); const heap = new THREE.Mesh(new THREE.SphereGeometry(0.8, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), heapM); heap.scale.set(1, 0.35, 0.8); heap.castShadow = true; tornG.add(heap);
  const puffM = new THREE.MeshStandardMaterial({ color: '#E4E6EA', transparent: true, opacity: 0.8, roughness: 1, depthWrite: false }); SEED = 61;
  const puffs = Array.from({ length: 14 }, () => { const me = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), puffM.clone()); me.renderOrder = 4; tornG.add(me); return { me, d: [(rnd() - 0.5) * 2.6, 0.5 + rnd() * 1.6, (rnd() - 0.5) * 2.0], s: 0.6 + rnd() * 0.9 }; });
  const torn = { at: [8.5, 11, 1.6], set(a, split = 0) { a = clamp(a); tornG.visible = a > 0.01; if (!tornG.visible) return; tornG.scale.setScalar(Math.max(0.001, 1.35 * backOut(a))); const k = easeOut(split);
    halves.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * 0.5 * k; g.position.x = (i ? 1 : -1) * 0.35 * k; }); heap.visible = k > 0.05; heap.scale.set(Math.max(0.01, k), 0.35 * Math.max(0.01, k), 0.8 * Math.max(0.01, k));
    puffs.forEach((p) => { const q = prog(split, 0.05, 1); p.me.visible = q > 0.01 && q < 0.99; p.me.position.set(p.d[0] * easeOut(q), 0.4 + p.d[1] * easeOut(q), p.d[2] * easeOut(q)); p.me.scale.setScalar(Math.max(0.001, p.s * (0.6 + 1.2 * q))); p.me.material.opacity = 0.85 * (1 - q * q); }); } };
  R(() => torn.set(0));
  const dropM = std('#E8DCC6', { roughness: 0.95 }); SEED = 71; const drops = Array.from({ length: 7 }, (_, i) => { const me = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), dropM); me.castShadow = true; add(me);
    return { me, x: 3.4 + i * 0.95 + (rnd() - 0.5) * 0.4, z0: 1.6 + rnd() * 3.6, y1: YF - 1.0 - rnd() * 1.2, t0: i * 0.1 }; });
  const mortarDrops = { at: [6, YF - 1.6, 0.6], set(p) { drops.forEach((d) => { const q = prog(p, d.t0, d.t0 + 0.4); d.me.visible = q > 0.001; if (!d.me.visible) return; const k = q * q;
    d.me.position.copy(P(d.x, YF - 0.3 + (d.y1 - (YF - 0.3)) * q, d.z0 + (0.08 - d.z0) * k)); const sq = q >= 0.999 ? 1 : 0; d.me.scale.set(1 + 0.8 * sq, 1 - 0.6 * sq, 1 + 0.8 * sq); }); } };
  R(() => mortarDrops.set(0));
  const dampG = add(new THREE.Group()); dampG.position.copy(P(21.5, 11, 0));
  const dampC = canvasTex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 20, 128, 128, 126); g.addColorStop(0, 'rgba(2,8,18,0.95)'); g.addColorStop(0.62, 'rgba(4,14,30,0.9)'); g.addColorStop(0.8, 'rgba(90,140,200,0.3)'); g.addColorStop(0.9, 'rgba(60,110,170,0.14)'); g.addColorStop(1, 'rgba(14,40,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const dampM = new THREE.MeshBasicMaterial(decal({ map: dampC.t, transparent: true, depthWrite: false })); const damp = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.8), dampM); damp.rotation.x = -Math.PI / 2; damp.position.y = 0.04; dampG.add(damp);
  const dampBag = bagMesh(); dampBag.position.y = 0.02; dampBag.rotation.y = -0.2; dampG.add(dampBag);
  const crackC = canvasTex(256, 160, (x) => { x.strokeStyle = '#3A1410'; x.lineWidth = 5; x.lineCap = 'round'; [[[30, 80], [80, 60], [120, 95], [170, 70], [228, 88]], [[120, 95], [135, 140]], [[80, 60], [70, 20]]].forEach((l) => { x.beginPath(); l.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); }); });
  const crackM = new THREE.MeshBasicMaterial(decal({ map: crackC.t, transparent: true, depthWrite: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 })); const crack = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), crackM); crack.rotation.x = -Math.PI / 2; crack.position.y = 0.5 + 0.06; dampBag.add(crack);
  const dampSet = { at: [21.5, 11, 1.6], set(a, hard = 0) { a = clamp(a); dampG.visible = a > 0.01; if (!dampG.visible) return; dampM.opacity = a; dampBag.visible = a > 0.3; dampBag.scale.setScalar(Math.max(0.001, backOut(prog(a, 0.3, 1))));
    const h = clamp(hard); dampBag.userData.sack.color.set('#B9B2A8').lerp(new THREE.Color('#6E5A55'), 0.7 * h).lerp(new THREE.Color(RED), 0.35 * h); dampBag.userData.body.scale.set(1, 1 - 0.12 * h, 1); crack.visible = h > 0.05; crackM.opacity = h; dampBag.userData.lab.visible = h < 0.5; } };
  R(() => dampSet.set(0));

  // ---- 3D boards: a thin rounded slab with a canvas face (≥ 0.05 proud, polygonOffset); rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 120), Math.round(h * 120)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: cv.t, emissiveIntensity: o.glow ?? 0.15 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g,
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    R(() => b.set(0)); return b; }
  const tickAt = (x, cx, cy, s = 1, col = TEAL) => { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 2 * s, cy + 12 * s); x.lineTo(cx + 20 * s, cy - 16 * s); x.stroke(); };
  // calculator board: JOB (plaster · mortar · concrete chips), SIZE, MIX RATIO, BAG WEIGHT, WASTAGE — every value "you enter"; result row blank → "calculated"
  const FIELDS = ['SIZE', 'MIX RATIO', 'BAG WEIGHT', 'WASTAGE'];
  const calc = board(25.6, 12.2, -0.36, 5.4, 6.2, 1.0, (x, w, h, job = -1, active = -1, done = 0, total = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 130);
    x.fillStyle = ORANGE; inter(x, 46); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('BNB', 34, 66); x.fillStyle = '#fff'; inter(x, 38); x.fillText('CEMENT CALCULATOR', 150, 66);
    x.fillStyle = active === 0 ? ORANGE : done > 0 ? '#1F8F86' : '#4C4A47'; inter(x, 30); x.fillText('JOB', 34, 192);
    ['PLASTER', 'MORTAR', 'CONCRETE'].forEach((s, i) => { const bx = 128 + i * 172, on = i === job; x.fillStyle = on ? ORANGE : '#EFE6D8'; x.strokeStyle = on ? ORANGE : '#B9AE9E'; x.lineWidth = 3; x.beginPath(); x.roundRect(bx, 164, 160, 56, 28); x.fill(); x.stroke();
      x.fillStyle = on ? '#fff' : '#6B645B'; inter(x, 22); x.textAlign = 'center'; x.fillText(s, bx + 80, 193); x.textAlign = 'left'; });
    FIELDS.forEach((s, i) => { const y = 280 + i * 84, on = i + 1 === active, ok = i + 1 < done; x.fillStyle = on ? ORANGE : ok ? '#1F8F86' : '#4C4A47'; inter(x, 28); x.textAlign = 'left'; x.fillText(s, 34, y);
      x.fillStyle = on ? 'rgba(239,75,6,0.12)' : '#EFE6D8'; x.strokeStyle = on ? ORANGE : ok ? TEAL : '#B9AE9E'; x.lineWidth = on ? 6 : 3; x.beginPath(); x.roundRect(318, y - 28, 290, 56, 10); x.fill(); x.stroke();
      x.fillStyle = on ? '#B23A05' : '#8C8478'; corm(x, 34, 'italic'); x.textAlign = 'center'; x.fillText('you enter', 463, y + 2); if (ok) tickAt(x, 580, y); });
    const ty = h - 64; x.fillStyle = total > 0.5 ? '#1F8F86' : '#0E2440'; x.beginPath(); x.roundRect(24, ty - 40, w - 48, 80, 14); x.fill(); x.fillStyle = '#fff'; inter(x, 30); x.textAlign = 'left'; x.fillText('CEMENT BAGS', 50, ty);
    x.textAlign = 'right'; corm(x, 46); x.fillText(total > 0.5 ? 'calculated' : '\u2014', w - 50, ty + 2); });
  // SAMPLE quote board (dark glass): split 0 → one vague red line; split 1 → three teal lines; res 0..1 calculator results slide in; flag 0..1 on line 2 ("ask how")
  const quote = board(15, 12.4, 0, 8.4, 5.2, 0.9, (x, w, h, split = 0, res = 0, flag = 0) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#14294A'); g.addColorStop(1, '#0B1A30'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,222,190,0.45)'; x.lineWidth = 4; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = '#FFB37E'; inter(x, 30); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('SAMPLE QUOTE  \u00B7  FOR ILLUSTRATION', 44, 64);
    x.fillStyle = 'rgba(255,255,255,0.2)'; x.fillRect(44, 104, w - 88, 3);
    x.fillStyle = 'rgba(255,255,255,0.55)'; inter(x, 22, 700); x.fillText('ITEM', 60, 146); x.textAlign = 'right'; x.fillText('QTY', w - 380, 146); x.fillText('CALCULATOR', w - 60, 146); x.textAlign = 'left';
    const rows = split < 0.5 ? [['Cement \u2014 as required', RED]] : [['Cement \u00B7 plaster', TEAL], ['Cement \u00B7 masonry', TEAL], ['Cement \u00B7 concrete', TEAL]];
    const a = split < 0.5 ? 1 - split * 2 : split * 2 - 1;
    rows.forEach(([s, c], i) => { const y = 222 + i * 104; x.globalAlpha = a; x.fillStyle = c === RED ? 'rgba(217,58,43,0.22)' : 'rgba(43,179,168,0.16)'; x.strokeStyle = c; x.lineWidth = 4; x.beginPath(); x.roundRect(40, y - 40, w - 80, 80, 14); x.fill(); x.stroke();
      x.fillStyle = '#fff'; corm(x, 50); x.fillText(s, 66, y + 2); x.fillStyle = 'rgba(255,255,255,0.6)'; x.textAlign = 'right'; corm(x, 46); x.fillText('\u2014', w - 380, y + 2); x.textAlign = 'left';
      if (split >= 0.5) { const r = clamp(res * 3 - i * 0.6); if (r > 0) { x.globalAlpha = a * r; const off = (1 - easeOut(r)) * 120; const fl = i === 1 && flag > 0.05;
        x.fillStyle = fl ? ORANGE : 'rgba(255,255,255,0.12)'; x.beginPath(); x.roundRect(w - 330 + off, y - 30, 270, 60, 30); x.fill(); x.fillStyle = '#fff'; inter(x, 24); x.textAlign = 'center';
        x.fillText(fl ? 'ASK HOW' : 'COMPARE', w - 195 + off, y + 1); x.textAlign = 'left'; if (!fl) tickAt(x, w - 98 + off, y, 0.7, '#7FE6DC'); } }
      x.globalAlpha = 1; });
  }, { frame: '#2A3B55', glow: 0.35 });

  const cams = {
    wide: { s: 24, yaw: -0.3, pitch: 1.05, tx: 960, ty: 600, fx: 15, fy: 17, fz: 3 },
    jobs: { s: 44, yaw: -0.22, pitch: 1.12, tx: 1060, ty: 560, fx: 15, fy: 21, fz: 2.6 },
    plaster: { s: 66, yaw: -0.35, pitch: 1.18, tx: 1200, ty: 560, fx: 6, fy: YF, fz: 3.2 },
    course: { s: 72, yaw: -0.25, pitch: 1.12, tx: 1200, ty: 600, fx: 15, fy: YF, fz: 1.6 },
    slab: { s: 62, yaw: 0.35, pitch: 0.95, tx: 1180, ty: 620, fx: 24, fy: 21.5, fz: 0.8 },
    vols: { s: 40, yaw: -0.2, pitch: 1.22, tx: 1120, ty: 620, fx: 15, fy: 20, fz: 4.6 },
    mix: { s: 92, yaw: -0.3, pitch: 1.2, tx: 1200, ty: 580, fx: MX, fy: MY, fz: 2.3 },
    mixIn: { s: 124, yaw: -0.15, pitch: 1.24, tx: 1180, ty: 600, fx: MX, fy: MY, fz: 2.5 },
    parts: { s: 62, yaw: -0.3, pitch: 1.05, tx: 1180, ty: 620, fx: 13.5, fy: 11, fz: 1.0 },
    share: { s: 50, yaw: -0.2, pitch: 1.12, tx: 1180, ty: 620, fx: 15, fy: 9, fz: 1.0 },
    pile: { s: 96, yaw: -0.4, pitch: 1.12, tx: 1200, ty: 600, fx: PX, fy: PY, fz: 1.2 },
    hero: { s: 96, yaw: -0.1, pitch: 1.3, tx: 1200, ty: 560, fx: 21.5, fy: 8.6, fz: 1.4 },
    waste: { s: 40, yaw: -0.25, pitch: 1.08, tx: 1100, ty: 620, fx: 15, fy: 13, fz: 1.6 },
    torn: { s: 125, yaw: -0.35, pitch: 1.1, tx: 1200, ty: 620, fx: 8.5, fy: 11, fz: 1.0 },
    damp: { s: 125, yaw: 0.3, pitch: 1.1, tx: 1180, ty: 620, fx: 21.5, fy: 11, fz: 0.8 },
    quote: { s: 72, yaw: -0.12, pitch: 1.34, tx: 1180, ty: 520, fx: 15, fy: 12.4, fz: 3.5 },
    calc: { s: 76, yaw: 0.3, pitch: 1.3, tx: 1220, ty: 540, fx: 25.6, fy: 12.2, fz: 4.0 } };

  const C = { root, W, plaster, course, slab, bags3, tapes, volumes, mixBox, parts, share, bagPile, heroBag, torn, mortarDrops, damp: dampSet, calc, quote, cams,
    at: { YF, PW0, PW1, PZT, BX0, BX1, BZT, JZ, SX0, SX1, SY0, SY1, MX, MY, PX, PY },
    reset() { resets.forEach((f) => f()); } };
  C.reset();
  return C;
}
