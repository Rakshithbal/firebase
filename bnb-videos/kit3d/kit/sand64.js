// Y64 sand kit (River sand or M-sand — what to use where; Honest Compare, sand only). Everything stands on the 30×40 lifted tile:
// two sand heaps (warm river sand, grey M-sand) with small name stakes, a riverbed strip (water flowing past rounded grains), a simple stone-crusher
// outline (hopper, body, screen, wash spray; stones go in, sand-sized grains come out), two magnifier discs (rounded vs angular grains), two mixing
// trays (one mix flows, one holds its shape) and a water jug that tips, two clear jars on stands (sand settles, silt layer on top: thin / thick),
// a hand sieve with falling dust, three job boards (CONCRETE · MASONRY · PLASTER, blank tag "[sand type] from your engineer") with a small slab,
// a brick wall and a plastered panel behind them, three small job heaps on teal rings, red pour arcs (one heap for every job), a plain tipper truck
// (blank name board, no logo) whose bed tips a load, dumped heaps with stones and a root (red), a mud patch (red) and a clean hard base (teal),
// a checklist board. NO brands, prices, grading zones, particle sizes, silt percentages, mix ratios or water amounts anywhere.
// Every set(...) is a pure function of its arguments; call reset() per frame.
//
// Coordinates: plan feet like materials48.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// The root sits at W(0,0,0) dropped by Z0 = −1.22 onto the tile top; full.js projects chips with WL(x, y, z + S.Z0) and aims at fz + S.Z0.
// Flicker rule: no coplanar surfaces — decal faces ≥ 0.05 ft proud with polygonOffset; nested jar layers use different radii and heights.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const fract = (x) => x - Math.floor(x);
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYINK = '#0E2440', PAPER = '#FBF6EE', GREYL = '#9A938A', INKG = '#4C4A47';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
function tickMark(x, cx, cy, s, col) { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 16 * s); x.stroke(); }
function dashLine(x, x0, y, x1, col = '#C9BFB3') { x.strokeStyle = col; x.lineWidth = 4; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); x.setLineDash([]); }
// deterministic pseudo-random
const rnd = (i) => fract(Math.sin(i * 127.1 + 311.7) * 43758.5453);

export function buildSand(W, opts = {}) {
  const Z0 = opts.z0 ?? -1.22;
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); root.position.y += Z0; const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const standM = std('#5F6F86', { roughness: 0.6 }), metalM = std('#46505E', { roughness: 0.45, metalness: 0.35 }), woodM = std('#B08860', { roughness: 0.85 });
  const machM = std('#8C98A8', { roughness: 0.6, metalness: 0.15 }), machD = std('#3E4856', { roughness: 0.6, metalness: 0.2 });
  const toPlan = (obj, lx = 0, ly = 0, lz = 0) => { obj.updateWorldMatrix(true, false); const wp = new THREE.Vector3(lx, ly, lz).applyMatrix4(obj.matrixWorld); const rp = root.worldToLocal(wp); return [rp.x, -rp.z, rp.y]; };

  // ---------------------------------------------------------------- sand textures (warm rounded river sand · grey angular M-sand · fine plaster sand)
  const grainTex = (base, specks, n = 1800, ang = false) => { const cv = canvasTex(256, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
      for (let i = 0; i < n; i++) { x.fillStyle = specks[i % specks.length]; const px = rnd(i) * w, py = rnd(i + 999) * h, s = 1.2 + rnd(i + 77) * 2.2;
        if (ang) { x.beginPath(); x.moveTo(px, py - s); x.lineTo(px + s, py + s * 0.6); x.lineTo(px - s * 0.8, py + s * 0.4); x.fill(); } else { x.beginPath(); x.arc(px, py, s * 0.7, 0, 7); x.fill(); } } });
    cv.t.wrapS = cv.t.wrapT = THREE.RepeatWrapping; cv.t.repeat.set(3, 2); return cv; };
  const riverTex = grainTex('#D8AE74', ['rgba(150,104,58,0.35)', 'rgba(255,236,200,0.38)', 'rgba(188,132,80,0.3)']);
  const msandTex = grainTex('#A8A39B', ['rgba(80,78,76,0.38)', 'rgba(228,226,220,0.4)', 'rgba(120,112,100,0.35)'], 2200, true);
  const fineTex = grainTex('#E6D3B0', ['rgba(170,150,120,0.22)', 'rgba(255,250,236,0.35)'], 1400);

  // ---------------------------------------------------------------- heap (lathe): set(a, x, y, z, squash, tone red, spread)
  function heap(r, h, tex, o = {}) { const pts = []; for (let i = 0; i <= 18; i++) { const u = i / 18; pts.push(new THREE.Vector2(r * (1 - u) + 0.001, h * Math.pow(Math.sin(u * Math.PI / 2), 0.8))); }
    const m = std('#FFFFFF', { map: tex.t, roughness: 0.95, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const me = add(new THREE.Mesh(new THREE.LatheGeometry(pts, 44), m)); me.castShadow = me.receiveShadow = true;
    const H = { me, m, r, h, x: 0, y: 0, z: 0, sy: 1, top: () => [H.x, H.y, H.z + h * H.sy + 0.4], side: () => [H.x + r * 0.7, H.y - r * 0.5, H.z + h * 0.35],
      set(a, x, y, z = 0, sy = 1, tone = 0, glowCol = RED) { a = clamp(a); me.visible = a > 0.01; if (!me.visible) return; H.x = x; H.y = y; H.z = z; H.sy = sy;
        me.position.copy(P(x, y, z)); const k = a < 1 ? backOut(a) : 1, wide = 1 + (1 - sy) * 0.45; me.scale.set(Math.max(0.001, k * wide), Math.max(0.001, k * sy), Math.max(0.001, k * wide));
        m.color.set('#FFFFFF'); m.emissive.set(glowCol); m.emissiveIntensity = 0.45 * clamp(tone); } };
    R(() => H.set(0)); return H; }
  const heapR = heap(3.4, 2.8, riverTex), heapM = heap(3.4, 2.8, msandTex);
  const dump1 = heap(2.9, 2.2, msandTex), dump2 = heap(2.9, 2.2, msandTex);
  const jobHeaps = [heap(1.5, 1.2, msandTex), heap(1.5, 1.2, riverTex), heap(1.5, 1.2, fineTex)];

  // teal ring under a heap (fix) — a flat torus, well above the tile
  function ringMark(rad, col = TEAL) { const me = add(new THREE.Mesh(new THREE.TorusGeometry(rad, 0.12, 8, 48), std(col, { emissive: new THREE.Color(col), emissiveIntensity: 0.6, roughness: 0.4 }))); me.rotation.x = -Math.PI / 2;
    const o = { set(a, x, y, z = 0.14) { a = clamp(a); me.visible = a > 0.01; if (!me.visible) return; me.position.copy(P(x, y, z)); me.scale.setScalar(Math.max(0.001, backOut(a))); } }; R(() => o.set(0)); return o; }
  const jobRings = [ringMark(1.85), ringMark(1.85), ringMark(1.85)];

  // ---------------------------------------------------------------- 3D boards (thin rounded slab + canvas face ≥ 0.05 proud), rise with set(p)
  function board(w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); rise.add(tilt);
    if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const L = legs; const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, L, 0.22), standM); l.position.set(dx, L / 2, -0.12); l.castShadow = true; rise.add(l); });
    tilt.position.y = legs; tilt.rotation.x = -(o.tilt || 0);
    const frameM = std(o.frame || '#D6CCBE', { roughness: 0.7, emissive: new THREE.Color('#000000') }); const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, frameM); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { redraw, g, face, tilt, w, h, legs, x: 0, y: 0, frameM,
      top: () => toPlan(tilt, 0, h + 0.5, 0), mid: () => toPlan(tilt, 0, h / 2, 0.2), pt(u, v) { return toPlan(tilt, (u - 0.5) * w, (1 - v) * h, 0.2); },
      set(p, x, y, rot = 0, glow = 0, glowCol = RED, z = 0) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; b.x = x; b.y = y; g.position.copy(P(x, y, z)); g.rotation.y = rot; const k = backOut(p);
        rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); frameM.emissive.set(glowCol); frameM.emissiveIntensity = 0.7 * clamp(glow); g.updateWorldMatrix(true, true); } };
    R(() => b.set(0)); return b; }
  const head = (x, w, title, col = NAVYINK, size = 40, hh = 104) => { x.fillStyle = PAPER; x.fillRect(0, 0, x.canvas.width, x.canvas.height); x.fillStyle = col; x.fillRect(0, 0, w, hh); x.fillStyle = '#fff'; inter(x, size); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(title, 30, hh / 2 + 2); };

  // name stakes in front of the heaps
  const stake = (label, col) => { const b = board(3.2, 0.95, 0.55, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = col; x.fillRect(0, 0, 22, h); x.fillRect(w - 22, 0, 22, h);
      inter(x, 50); x.fillStyle = NAVYINK; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, w / 2, h / 2 + 3); }); b.redraw('s'); return b; };
  const stakeR = stake('RIVER SAND', '#C98D4E'), stakeM = stake('M-SAND', '#7D8590');

  // ---------------------------------------------------------------- riverbed strip: water flowing past rounded grains (texture offset by t)
  const rvW = 13, rvD = 4.2;
  const riverCv = canvasTex(1024, Math.round(1024 * rvD / rvW), (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#C9A874'); g.addColorStop(0.16, '#4F7EA8'); g.addColorStop(0.5, '#3F6F9C'); g.addColorStop(0.84, '#4F7EA8'); g.addColorStop(1, '#C9A874'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(214,236,252,0.7)'; x.lineWidth = 5; x.lineCap = 'round'; for (let i = 0; i < 26; i++) { const y = h * (0.24 + 0.52 * rnd(i + 5)), x0 = rnd(i + 50) * w, L = 60 + rnd(i + 9) * 120; x.beginPath(); x.moveTo(x0, y); x.quadraticCurveTo(x0 + L / 2, y - 6, x0 + L, y); x.stroke(); } });
  riverCv.t.wrapS = THREE.RepeatWrapping;
  const riverG = add(new THREE.Group()); { const bed = rbox(riverG, rvW + 0.6, 0.2, rvD + 0.6, 0.08, std('#B9996A', { roughness: 0.95 })); bed.position.y = 0.1;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(rvW, rvD), new THREE.MeshStandardMaterial(decal({ map: riverCv.t, roughness: 0.15, metalness: 0.1, emissive: new THREE.Color('#1D4E7A'), emissiveIntensity: 0.25 })));
    water.rotation.x = -Math.PI / 2; water.position.y = 0.26; riverG.add(water); }
  const pebGeo = new THREE.SphereGeometry(0.22, 14, 10); const pebM = std('#D9B88A', { roughness: 0.5 }); const NPEB = 16;
  const pebs = new THREE.InstancedMesh(pebGeo, pebM, NPEB); pebs.castShadow = true; riverG.add(pebs);
  pebs.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NPEB * 3).fill(1), 3); { const cs = ['#E2C08E', '#C99E6A', '#EBD2A8', '#B88D5E']; for (let i = 0; i < NPEB; i++) pebs.setColorAt(i, new THREE.Color(cs[i % 4])); }
  const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), sv = new THREE.Vector3(), tv = new THREE.Vector3(), eu = new THREE.Euler();
  const river = { x: 0, y: 0, pt: () => [river.x, river.y, 0.6],
    set(a, x, y, t = 0) { a = clamp(a); riverG.visible = a > 0.01; if (!riverG.visible) return; river.x = x; river.y = y; riverG.position.copy(P(x, y, 0)); riverG.scale.set(Math.max(0.001, ease(a)), 1, 1);
      riverCv.t.offset.x = -t * 0.06;
      for (let i = 0; i < NPEB; i++) { const u = fract(t * 0.05 + i / NPEB), px = (u - 0.5) * (rvW - 0.8), pz = (rnd(i + 3) - 0.5) * (rvD - 1.2); eu.set(0, rnd(i) * 6, -u * 30); q0.setFromEuler(eu);
        const s = 0.8 + rnd(i + 11) * 0.7; tv.set(px, 0.3, pz); m4.compose(tv, q0, sv.set(s * 1.25, s * 0.75, s)); pebs.setMatrixAt(i, m4); } pebs.instanceMatrix.needsUpdate = true; } };
  R(() => river.set(0));

  // ---------------------------------------------------------------- stone crusher outline (simple shapes, no real machine): hopper → body → screen → grains; wash spray
  const crG = add(new THREE.Group()); const crusher = { x: 0, y: 0 };
  { const body = rbox(crG, 3.0, 2.4, 2.6, 0.15, machM); body.position.set(0, 1.5, 0); const base = rbox(crG, 3.6, 0.3, 3.0, 0.06, machD); base.position.set(0, 0.15, 0);
    const hop = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 0.8, 1.6, 4, 1, true), std('#6F7C8D', { roughness: 0.6, side: THREE.DoubleSide })); hop.rotation.y = Math.PI / 4; hop.position.set(0, 3.5, 0); hop.castShadow = true; crG.add(hop);
    // jaw hint: two dark plates inside the hopper mouth
    [-0.35, 0.35].forEach((dx) => { const j = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.2, 1.6), machD); j.position.set(dx, 3.2, 0); j.rotation.z = dx > 0 ? 0.25 : -0.25; crG.add(j); });
    const chute = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 1.4), machD); chute.position.set(2.0, 0.95, 0); chute.rotation.z = -0.35; chute.castShadow = true; crG.add(chute); }
  // screen: a tilted mesh deck on legs (grid texture), grains slide down it
  const gridCv = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#5B6675'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C4CCD6'; x.lineWidth = 3; for (let i = 0; i <= w; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j <= h; j += 16) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); } });
  const scrG = new THREE.Group(); crG.add(scrG); scrG.position.set(4.6, 0, 0);
  { const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 2.0), new THREE.MeshStandardMaterial({ map: gridCv.t, roughness: 0.6, metalness: 0.2 })); deck.position.set(0, 1.0, 0); deck.rotation.z = -0.28; deck.castShadow = true; scrG.add(deck);
    [[-1.5, 1.4], [1.5, 0.55]].forEach(([dx, hh]) => [-0.9, 0.9].forEach((dz) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, hh, 0.14), machD); l.position.set(dx, hh / 2, dz); scrG.add(l); }));
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 8), std('#8FB3DA', { roughness: 0.3 })); bar.rotation.x = Math.PI / 2; bar.position.set(0, 2.6, 0); scrG.add(bar);
    [-0.9, 0.9].forEach((dz) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.7, 0.1), machD); p.position.set(0, 1.75, dz); scrG.add(p); }); }
  const NDROP = 18; const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 6, 5), std('#9CC4F0', { emissive: new THREE.Color('#5C8FC8'), emissiveIntensity: 0.6, roughness: 0.2 }), NDROP); scrG.add(drops);
  const rockGeo = new THREE.DodecahedronGeometry(0.42, 0); const rockM = std('#8A8F96', { roughness: 0.75, flatShading: true }); const NROCK = 3;
  const rocks = new THREE.InstancedMesh(rockGeo, rockM, NROCK); rocks.castShadow = true; crG.add(rocks);
  const NGR = 14; const grains = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.13, 0), std('#B2ACA2', { roughness: 0.7, flatShading: true }), NGR); grains.castShadow = true; crG.add(grains);
  const crHeap = heap(1.3, 0.9, msandTex);
  Object.assign(crusher, { hopPt: () => [crusher.x, crusher.y, 4.6], scrPt: () => [crusher.x + 4.6, crusher.y, 2.6], outPt: () => [crusher.x + 7.0, crusher.y, 1.2],
    // run: machine working (stones drop, grains slide, spray); spray: wash spray alpha; out: output heap size
    set(a, x, y, t = 0, run = 1, spray = 1, out = 1) { a = clamp(a); crG.visible = a > 0.01; if (!crG.visible) { crHeap.set(0); return; } crusher.x = x; crusher.y = y; crG.position.copy(P(x, y, 0)); crG.scale.setScalar(Math.max(0.001, backOut(a)));
      const shake = run * 0.04 * Math.sin(t * 40); crG.children[0].position.x = shake;
      for (let i = 0; i < NROCK; i++) { const u = fract(t * 0.45 + i / NROCK); const vis = run > 0.05; const z = 6.4 - 3.4 * ease(u); eu.set(u * 3 + i, u * 2, i); q0.setFromEuler(eu); tv.set((rnd(i) - 0.5) * 0.6, z, (rnd(i + 4) - 0.5) * 0.6);
        const s = vis ? (1 - Math.max(0, u - 0.8) / 0.2) * (0.8 + rnd(i + 8) * 0.5) : 0.001; m4.compose(tv, q0, sv.setScalar(Math.max(0.001, s))); rocks.setMatrixAt(i, m4); } rocks.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < NGR; i++) { const u = fract(t * 0.35 + i / NGR); // from the chute (x≈2.4) down the screen to the output heap (x≈7.0)
        const gx = 2.4 + u * 4.8, gy = u < 0.5 ? 1.6 - u * 0.6 : 1.3 - (u - 0.5) * 2.0; eu.set(u * 9 + i, i, u * 7); q0.setFromEuler(eu); tv.set(gx, Math.max(0.2, gy), (rnd(i + 2) - 0.5) * 1.4);
        m4.compose(tv, q0, sv.setScalar(run > 0.05 ? 1 + rnd(i) * 0.6 : 0.001)); grains.setMatrixAt(i, m4); } grains.instanceMatrix.needsUpdate = true;
      drops.visible = spray > 0.02; for (let i = 0; i < NDROP; i++) { const u = fract(t * 1.3 + i / NDROP); tv.set((rnd(i) - 0.5) * 2.6, 2.5 - u * 1.2, (rnd(i + 6) - 0.5) * 1.6); m4.compose(tv, q0.identity(), sv.setScalar(Math.max(0.001, spray))); drops.setMatrixAt(i, m4); } drops.instanceMatrix.needsUpdate = true;
      crHeap.set(clamp(out) * a, x + 7.2, y, 0); } });
  R(() => crusher.set(0));

  // ---------------------------------------------------------------- magnifier discs: rounded grains vs angular grains (upright, facing the road)
  const magCanvas = (ang) => canvasTex(512, 512, (x, w, h) => { x.save(); x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 2, 0, 7); x.clip();
    x.fillStyle = ang ? '#5E6168' : '#7A5634'; x.fillRect(0, 0, w, h);
    const cols = ang ? ['#C9C6BF', '#A7A39C', '#8E8A84', '#DCD9D2', '#B7B1A6'] : ['#E7C48F', '#D6A86C', '#F0D6AA', '#C99460', '#E0B47C'];
    for (let i = 0; i < 46; i++) { const cx = rnd(i + 1) * w, cy = rnd(i + 91) * h, r = 30 + rnd(i + 41) * 26; x.fillStyle = cols[i % cols.length];
      x.save(); x.translate(cx, cy); x.rotate(rnd(i + 7) * 6.28); x.beginPath();
      if (ang) { const n = 4 + (i % 3); for (let k = 0; k < n; k++) { const aa = k / n * 6.283 + rnd(i * 7 + k) * 0.8, rr = r * (0.55 + rnd(i * 13 + k) * 0.6); x.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } x.closePath(); x.fill();
        x.strokeStyle = 'rgba(40,40,44,0.55)'; x.lineWidth = 3; x.stroke(); x.fillStyle = 'rgba(255,255,255,0.28)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(r * 0.5, -r * 0.3); x.lineTo(r * 0.1, -r * 0.5); x.fill(); }
      else { x.ellipse(0, 0, r, r * (0.72 + rnd(i + 3) * 0.2), 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(90,60,30,0.4)'; x.lineWidth = 3; x.stroke();
        const g = x.createRadialGradient(-r * 0.35, -r * 0.3, 2, -r * 0.35, -r * 0.3, r * 0.6); g.addColorStop(0, 'rgba(255,250,235,0.7)'); g.addColorStop(1, 'rgba(255,250,235,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, r, r * 0.8, 0, 0, 7); x.fill(); }
      x.restore(); }
    x.restore(); });
  function magnifier(ang) { const g = add(new THREE.Group()); const inner = new THREE.Group(); g.add(inner); const RM = 1.9;
    const cv = magCanvas(ang); const disc = new THREE.Mesh(new THREE.CircleGeometry(RM, 48), new THREE.MeshStandardMaterial({ map: cv.t, roughness: 0.35, emissive: new THREE.Color('#ffffff'), emissiveMap: cv.t, emissiveIntensity: 0.35 })); inner.add(disc);
    const backD = new THREE.Mesh(new THREE.CircleGeometry(RM, 48), std('#26303C')); backD.rotation.y = Math.PI; backD.position.z = -0.06; inner.add(backD);
    const ringM = std('#2E3846', { roughness: 0.35, metalness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(RM + 0.08, 0.17, 12, 56), ringM); ring.castShadow = true; inner.add(ring);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(RM, 48), new THREE.MeshStandardMaterial({ color: '#E8F2FA', transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.3, depthWrite: false })); glass.position.z = 0.09; inner.add(glass);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 2.0, 12), std('#2E3846', { roughness: 0.4, metalness: 0.4 })); handle.position.set(RM * 0.78 + 0.6, -RM * 0.78 - 0.6, 0); handle.rotation.z = Math.PI / 4; handle.castShadow = true; inner.add(handle);
    const o = { x: 0, y: 0, z: 0, top: () => [o.x, o.y, o.z + RM + 0.5], set(a, x, y, z = 4.5, rot = 0, glow = 0) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; o.x = x; o.y = y; o.z = z;
        g.position.copy(P(x, y, z)); g.rotation.y = rot; inner.scale.setScalar(Math.max(0.001, backOut(a))); ringM.emissiveIntensity = 0.8 * clamp(glow); } };
    R(() => o.set(0)); return o; }
  const magR = magnifier(false), magM = magnifier(true);

  // ---------------------------------------------------------------- mixing trays: a mix that flows (flat) or holds its shape (tall); red flash; water jug
  function tray() { const g = add(new THREE.Group()); const TW = 3.8, TD = 2.8, TH = 0.55, th = 0.1; const tm = std('#4A5563', { roughness: 0.5, metalness: 0.3 });
    const bot = new THREE.Mesh(new THREE.BoxGeometry(TW, th, TD), tm); bot.position.y = th / 2; bot.receiveShadow = true; g.add(bot);
    [[0, TD / 2 - th / 2, TW, th], [0, -TD / 2 + th / 2, TW, th]].forEach(([dx, dz, w, d]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(w, TH, d), tm); s.position.set(dx, TH / 2, dz); s.castShadow = true; g.add(s); });
    [[TW / 2 - th / 2, 0], [-TW / 2 + th / 2, 0]].forEach(([dx, dz]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(th, TH, TD - 2 * th - 0.02), tm); s.position.set(dx, TH / 2, dz); s.castShadow = true; g.add(s); });
    const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push(new THREE.Vector2(1.0 * (1 - u) + 0.001, 1.0 * Math.pow(Math.sin(u * Math.PI / 2), 0.9))); }
    const mixM = std('#8E887F', { roughness: 0.9, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const mix = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), mixM); mix.castShadow = mix.receiveShadow = true; mix.position.y = th + 0.01; g.add(mix);
    const waterM = new THREE.MeshStandardMaterial({ color: '#6E9CC8', transparent: true, opacity: 0, roughness: 0.05, metalness: 0.2, depthWrite: false }); const wpl = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.3, TD - 0.3), waterM); wpl.rotation.x = -Math.PI / 2; wpl.position.y = th + 0.3; g.add(wpl);
    const o = { x: 0, y: 0, top: () => [o.x, o.y, 2.3],
      // flow: 0 holds its shape (tall mound) … 1 flows (low and wide); red: flash; wet: water film on top
      set(a, x, y, flow = 0, red = 0, wet = 0, rot = 0) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; o.x = x; o.y = y; g.position.copy(P(x, y, 0)); g.rotation.y = rot; g.scale.setScalar(Math.max(0.001, 1.3 * backOut(a)));
        const f = clamp(flow); mix.scale.set(1.05 + 0.6 * f, 1.15 - 0.85 * f, 0.85 + 0.35 * f); mixM.emissiveIntensity = 0.6 * clamp(red); mixM.color.set('#8E887F').lerp(new THREE.Color('#6F6A64'), clamp(wet) * 0.6);
        waterM.opacity = 0.55 * clamp(wet); wpl.visible = wet > 0.01; } };
    R(() => o.set(0)); return o; }
  const trayR = tray(), trayM = tray();
  const jugG = add(new THREE.Group()); const jugPiv = new THREE.Group(); jugG.add(jugPiv);
  { const jm = std('#6F8FB0', { roughness: 0.4, metalness: 0.2 }); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 1.5, 20), jm); body.position.set(0, 0.75, 0); body.castShadow = true; jugPiv.add(body);
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.8, 10), jm); sp.position.set(0.7, 1.25, 0); sp.rotation.z = -1.0; jugPiv.add(sp);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.08, 8, 16, Math.PI), jm); hd.position.set(-0.6, 0.85, 0); hd.rotation.z = Math.PI / 2; jugPiv.add(hd); }
  const streamM = new THREE.MeshStandardMaterial({ color: '#8FB8E0', transparent: true, opacity: 0.8, roughness: 0.1, emissive: new THREE.Color('#4F7EA8'), emissiveIntensity: 0.3 });
  const jugStream = add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 1, 8), streamM));
  const jug = { x: 0, y: 0, top: () => [jug.x, jug.y, 3.6],
    set(a, x, y, z = 1.8, tip = 0) { a = clamp(a); jugG.visible = a > 0.01; jugStream.visible = false; if (!jugG.visible) return; jug.x = x; jug.y = y; jugG.position.copy(P(x, y, z)); jugG.scale.setScalar(Math.max(0.001, backOut(a)));
      jugPiv.rotation.z = -1.6 * ease(tip); if (tip > 0.6) { jugG.updateWorldMatrix(true, true); const sp = toPlan(jugPiv, 0.95, 1.1, 0); const len = Math.max(0.1, sp[2] - 0.4); jugStream.visible = true; jugStream.scale.set(1, len, 1); jugStream.position.copy(P(sp[0] + 0.05, sp[1], sp[2] - len / 2)); } } };
  R(() => jug.set(0));

  // ---------------------------------------------------------------- clear jar on a stand: pour, water, shake, settle; sand layer + silt layer (thin / thick), highlight band
  function jar() { const g = add(new THREE.Group()); const shake = new THREE.Group(); g.add(shake); const JR = 0.95, JH = 3.0, SB = 0.7;   // stand height SB
    const stand = rbox(g, 2.8, SB, 2.4, 0.08, woodM); stand.position.y = SB / 2;
    const glassM = new THREE.MeshStandardMaterial({ color: '#DCEAF4', transparent: true, opacity: 0.2, roughness: 0.04, metalness: 0.25, depthWrite: false, side: THREE.DoubleSide });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(JR, JR, JH, 40, 1, true), glassM); glass.position.y = SB + JH / 2 + 0.02; glass.renderOrder = 4; shake.add(glass);
    const gb = new THREE.Mesh(new THREE.CylinderGeometry(JR, JR, 0.1, 40), new THREE.MeshStandardMaterial({ color: '#CFE0EC', transparent: true, opacity: 0.5, roughness: 0.1 })); gb.position.y = SB + 0.07; shake.add(gb);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(JR, 0.05, 8, 40), std('#EEF6FC', { roughness: 0.2 })); rim.rotation.x = Math.PI / 2; rim.position.y = SB + JH + 0.02; shake.add(rim);
    const cyl = (r, col, o = {}) => { const m = std(col, Object.assign({ roughness: 0.9 }, o)); const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 36), m); shake.add(me); return { me, m }; };
    const sand = cyl(JR - 0.05, '#FFFFFF', { map: msandTex.t }); const silt = cyl(JR - 0.06, '#8F7F6A', { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const water = cyl(JR - 0.09, '#7FA9CF', { transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false }); water.me.renderOrder = 3;
    const band = new THREE.Mesh(new THREE.TorusGeometry(JR + 0.1, 0.07, 8, 48), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.9 })); band.rotation.x = Math.PI / 2; shake.add(band);
    const band2 = band.clone(); band2.material = band.material; shake.add(band2);
    const pour = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 1, 8), std('#C9C2B6', { roughness: 0.9, transparent: true, opacity: 0.85 })); g.add(pour);
    const o = { x: 0, y: 0, SB, JH, siltPt: () => [o.x + JR + 0.2, o.y, o.siltZ || SB + 1], top: () => [o.x, o.y, SB + JH + 0.6], sandPt: () => [o.x + JR + 0.2, o.y, SB + 0.5],
      // fill: sand poured 0..1 · wat: water 0..1 · shk: shaking 0..1 · settle: 0 cloudy … 1 clear layers · silt: top-layer thickness 0..1 · hl: band alpha · red: band red
      set(a, x, y, s = {}) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; o.x = x; o.y = y; g.position.copy(P(x, y, 0)); g.scale.setScalar(Math.max(0.001, backOut(a)));
        const t = s.t || 0, shk = clamp(s.shk || 0), fill = clamp(s.fill ?? 1), wat = clamp(s.wat ?? 1), settle = clamp(s.settle ?? 1), siltK = clamp(s.silt ?? 0.3);
        shake.rotation.z = shk * 0.18 * Math.sin(t * 26); shake.position.y = shk * 0.12 * Math.abs(Math.sin(t * 26));
        const z0 = SB + 0.13, hs = 0.95 * ease(fill) * (0.55 + 0.45 * settle) + 0.001; sand.me.visible = fill > 0.01; sand.me.scale.y = hs; sand.me.position.y = z0 + hs / 2;
        const ht = 0.06 + 0.5 * siltK; const hsl = ht * settle; silt.me.visible = settle > 0.05 && fill > 0.5; silt.me.scale.y = Math.max(0.001, hsl); silt.me.position.y = z0 + hs + 0.012 + hsl / 2;
        const hw = (JH - 0.5) * ease(wat) + 0.001; water.me.visible = wat > 0.01; water.me.scale.y = hw; water.me.position.y = z0 + 0.005 + hw / 2;
        water.m.color.set('#7FA9CF').lerp(new THREE.Color('#A08A6A'), (1 - settle) * 0.9); water.m.opacity = 0.35 + 0.45 * (1 - settle) * wat;
        const red = clamp(s.red || 0), hl = clamp(s.hl || 0); silt.m.emissive.set(red > 0.5 ? RED : ORANGE); silt.m.emissiveIntensity = 0.55 * Math.max(hl, red);
        band.visible = band2.visible = Math.max(hl, red) > 0.02 && silt.me.visible; band.material.color.set(red > 0.5 ? RED : ORANGE); band.material.emissive.set(red > 0.5 ? RED : ORANGE);
        band.position.y = z0 + hs + 0.012; band2.position.y = z0 + hs + 0.012 + hsl; band.scale.setScalar(Math.max(0.001, Math.max(hl, red))); band2.scale.copy(band.scale);
        o.siltZ = z0 + hs + hsl / 2 + shake.position.y;
        pour.visible = fill > 0.02 && fill < 0.98; if (pour.visible) { pour.scale.set(1, 2.4, 1); pour.position.set(0, SB + JH + 0.4 - 1.2 + 0.6, 0); } } };
    R(() => o.set(0)); return o; }
  const jarA = jar(), jarB = jar();

  // ---------------------------------------------------------------- hand sieve over a heap: ring + mesh, gentle shake, fine dust falling and puffing
  const svG = add(new THREE.Group()); const svIn = new THREE.Group(); svG.add(svIn);
  { const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.4, 40, 1, true), std('#B08860', { roughness: 0.8, side: THREE.DoubleSide })); ring.castShadow = true; svIn.add(ring);
    const meshCv = canvasTex(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#4A5563'; x.lineWidth = 3; for (let i = 0; i <= w; i += 12) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } });
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(1.58, 40), new THREE.MeshStandardMaterial({ map: meshCv.t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.5 })); mesh.rotation.x = -Math.PI / 2; mesh.position.y = -0.1; svIn.add(mesh);
    const lump = new THREE.Mesh(new THREE.SphereGeometry(1.0, 20, 10, 0, 6.283, 0, Math.PI / 2), std('#FFFFFF', { map: msandTex.t, roughness: 0.95 })); lump.scale.set(1.2, 0.35, 1.2); lump.position.y = -0.08; svIn.add(lump); }
  const NDUST = 40; const dustM = new THREE.MeshStandardMaterial({ color: '#CFC8BC', transparent: true, opacity: 0.6, roughness: 1, depthWrite: false }); const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 5), dustM, NDUST); add(dust);
  const sieve = { x: 0, y: 0, z: 0, pt: () => [sieve.x, sieve.y, sieve.z + 0.6], dustPt: () => [sieve.x + 1.6, sieve.y, sieve.z - 1.0],
    set(a, x, y, z = 4.2, t = 0, dk = 0, floor = 2.6) { a = clamp(a); svG.visible = a > 0.01; dust.visible = false; if (!svG.visible) return; sieve.x = x; sieve.y = y; sieve.z = z;
      svG.position.copy(P(x + 0.25 * Math.sin(t * 9) * a, y, z)); svG.rotation.set(0.12 * Math.sin(t * 9), 0, 0.15); svIn.scale.setScalar(Math.max(0.001, backOut(a)));
      if (dk > 0.01) { dust.visible = true; dustM.opacity = 0.65 * clamp(dk);
        for (let i = 0; i < NDUST; i++) { const u = fract(t * 0.7 + i / NDUST), r0 = rnd(i) * 1.4, an = rnd(i + 17) * 6.283, drop = u * (z - floor), puff = Math.max(0, u - 0.6) * 4;
          tv.copy(P(x + Math.cos(an) * (r0 + puff * 0.9), y + Math.sin(an) * (r0 + puff * 0.9), z - 0.3 - drop)); m4.compose(tv, q0.identity(), sv.setScalar(Math.max(0.001, (0.6 + rnd(i + 5)) * (1 + puff * 1.3)))); dust.setMatrixAt(i, m4); } dust.instanceMatrix.needsUpdate = true; } } };
  R(() => sieve.set(0));

  // ---------------------------------------------------------------- job boards + the build behind each (slab · brick wall · plastered panel)
  const JOBS = ['CONCRETE', 'MASONRY', 'PLASTER'], JOBCOL = ['#3F4650', '#8A3B22', '#2F5F92'];
  const jobBoards = JOBS.map((name, i) => board(5.4, 3.4, 0.35, (x, w, h, tag = 0, state = 0) => { head(x, w, name, JOBCOL[i], 52, 110);
    x.globalAlpha = 0.35 + 0.65 * clamp(tag); x.fillStyle = state === 'ok' ? '#E4F5F2' : '#F1EBE2'; x.beginPath(); x.roundRect(28, 138, w - 56, h - 166, 18); x.fill();
    x.strokeStyle = state === 'ok' ? TEAL : '#C9BFB3'; x.lineWidth = 5; x.setLineDash([14, 10]); x.stroke(); x.setLineDash([]);
    corm(x, 72); x.fillStyle = state === 'ok' ? '#127A72' : INKG; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('[sand type]', w / 2, h * 0.55);
    inter(x, 24, 700); x.fillStyle = GREYL; x.fillText('FROM YOUR ENGINEER', w / 2, h * 0.55 + 58); x.globalAlpha = 1;
    if (state === 'ok') tickMark(x, w - 60, 56, 1.3, '#FFFFFF'); }));
  const slabG = add(new THREE.Group()); { const s = rbox(slabG, 4.2, 0.55, 3.0, 0.06, std('#B9B4AC', { roughness: 0.9 })); s.position.y = 1.35;
    [[-1.7, -1.1], [1.7, -1.1], [-1.7, 1.1], [1.7, 1.1]].forEach(([dx, dz]) => { const c = rbox(slabG, 0.5, 1.1, 0.5, 0.04, std('#C4BFB6')); c.position.set(dx, 0.55, dz); });
    for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), metalM); r.position.set(-1.6 + i * 0.8, 1.85, -1.3); slabG.add(r); } }
  const BRK = { l: 0.62, h: 0.22, d: 0.36 }; const brickGeo = new RoundedBoxGeometry(BRK.l, BRK.h, BRK.d, 1, 0.03); const NB = 6 * 7;
  const wallInst = new THREE.InstancedMesh(brickGeo, std('#B5553A', { roughness: 0.85 }), NB); wallInst.castShadow = wallInst.receiveShadow = true; const wallG = add(new THREE.Group()); wallG.add(wallInst);
  { let i = 0; for (let c = 0; c < 7; c++) for (let k = 0; k < 6; k++) { const off = c % 2 ? BRK.l / 2 : 0; tv.set(-1.7 + off + k * (BRK.l + 0.05), BRK.h / 2 + c * (BRK.h + 0.05), 0); m4.compose(tv, q0.identity(), sv.set(1, 1, 1)); wallInst.setMatrixAt(i++, m4); } }
  const mortarBed = rbox(wallG, 4.4, 0.1, 0.5, 0.03, std('#A49C90')); mortarBed.position.y = 0.05; wallInst.position.y = 0.12;
  const plasG = add(new THREE.Group()); { const core = rbox(plasG, 4.0, 2.2, 0.45, 0.04, std('#B5553A', { roughness: 0.85 })); core.position.y = 1.1;
    const pcv = canvasTex(256, 160, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#EFE7DA'); g.addColorStop(1, '#E2D8C8'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 6; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(40 + i * 48, 90, 50, 3.6, 5.6); x.stroke(); } });
    const coat = new THREE.Mesh(new RoundedBoxGeometry(3.7, 2.0, 0.12, 2, 0.04), std('#FFFFFF', { map: pcv.t, roughness: 0.6 })); coat.position.set(-0.05, 1.12, 0.3); coat.castShadow = true; plasG.add(coat); }
  const builds = [slabG, wallG, plasG].map((g) => { const o = { set(a, x, y) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; g.position.copy(P(x, y, 0)); g.scale.set(1.35, Math.max(0.001, 1.6 * backOut(a)), 1.35); } }; R(() => o.set(0)); return o; });
  // red pour arcs: one heap → every job (tube grows along its length)
  function arc(col = RED) { const m = new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 0.7, roughness: 0.5, transparent: true, opacity: 0.9 }); let me = null, key = '';
    const o = { set(a, p0, p1, k = 1, h = 4) { a = clamp(a); if (me) me.visible = a > 0.01 && k > 0.01; if (a <= 0.01 || k <= 0.01) return; const kk = p0.join() + p1.join() + h;
        if (kk !== key) { key = kk; if (me) { root.remove(me); me.geometry.dispose(); } const A = P(...p0), B = P(...p1), C = A.clone().lerp(B, 0.5); C.y += h; me = add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, C, B), 40, 0.13, 8, false), m)); }
        me.visible = true; m.opacity = 0.9 * a; me.geometry.setDrawRange(0, Math.floor(me.geometry.index.count * clamp(k) / 6) * 6); } };
    R(() => { if (me) me.visible = false; }); return o; }
  const arcs = [arc(), arc(), arc()];

  // ---------------------------------------------------------------- plain tipper truck (no logo, blank name board), along plan x, cab at −x; the bed tips its load
  const truckG = add(new THREE.Group()); const bedPiv = new THREE.Group(); const loadM = std('#FFFFFF', { map: msandTex.t, roughness: 0.95 }); let loadMesh;
  const nameCv = canvasTex(440, 110, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = '#C9BFB3'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); inter(x, 28, 800); x.fillStyle = GREYL; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('SAND', 26, h / 2); dashLine(x, 130, h / 2 + 4, w - 30, INKG); });
  { const cabM = std('#C9D6E6', { roughness: 0.55 }), darkM = std('#26303C', { roughness: 0.7 }), bedM = std('#7C8796', { roughness: 0.7 });
    const cab = rbox(truckG, 3.0, 3.4, 4.2, 0.3, cabM); cab.position.set(-5.2, 2.4, 0); const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), std('#5C7FA8', { roughness: 0.2, emissive: new THREE.Color('#2A4A70'), emissiveIntensity: 0.3 }));
    win.position.set(-6.72, 3.2, 0); win.rotation.y = -Math.PI / 2; truckG.add(win);
    [2.12, -2.12].forEach((dz) => { const sd = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), std('#5C7FA8', { roughness: 0.2 })); sd.position.set(-5.0, 3.2, dz); if (dz < 0) sd.rotation.y = Math.PI; truckG.add(sd); });
    // blank name board on the cab roof (faces the road side)
    const nb = rbox(truckG, 3.2, 0.9, 0.16, 0.05, std('#D6CCBE')); nb.position.set(-5.2, 4.65, 0); const nf = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.75), new THREE.MeshStandardMaterial(decal({ map: nameCv.t, roughness: 0.8 }))); nf.position.set(-5.2, 4.65, 0.14); truckG.add(nf);
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.5, 3.4), darkM); chassis.position.set(0, 0.95, 0); chassis.castShadow = true; truckG.add(chassis);
    bedPiv.position.set(6.3, 1.25, 0); truckG.add(bedPiv);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.3, 4.2), bedM); bed.position.set(-4.5, 0.15, 0); bed.castShadow = bed.receiveShadow = true; bedPiv.add(bed);
    [[-4.5, 2.05, 9.0, 0.12], [-4.5, -2.05, 9.0, 0.12]].forEach(([x, z, w, d]) => { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 1.0, d), bedM); r.position.set(x, 0.8, z); r.castShadow = true; bedPiv.add(r); });
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.3, 4.2), bedM); fr.position.set(-8.95, 0.95, 0); bedPiv.add(fr);
    const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push(new THREE.Vector2(1.9 * (1 - u) + 0.001, 1.5 * Math.pow(Math.sin(u * Math.PI / 2), 0.8))); }
    loadMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), loadM); loadMesh.scale.set(2.2, 1, 1.0); loadMesh.position.set(-4.5, 0.3, 0); loadMesh.castShadow = true; bedPiv.add(loadMesh);
    [[-5.2, 1.9], [-5.2, -1.9], [3.6, 1.9], [3.6, -1.9], [5.6, 1.9], [5.6, -1.9]].forEach(([dx, dz]) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 20), darkM); wh.rotation.x = Math.PI / 2; wh.position.set(dx, 0.75, dz); wh.castShadow = true; truckG.add(wh); }); }
  const truck = { x: 0, y: 0, bedPt: () => [truck.x + 1.8, truck.y, 3.6], cabPt: () => [truck.x - 5.2, truck.y, 5.4], rearPt: () => [truck.x + 8.6, truck.y, 1.0],
    // drive 0→1 rolls in from −x; tip 0..1 raises the bed; load 0..1 sand left on the bed; leave 0→1 drives off to +x
    set(a, x, y, drive = 1, tip = 0, load = 1, leave = 0) { a = clamp(a); truckG.visible = a > 0.01; if (!truckG.visible) return; const dx = -(1 - ease(drive)) * 34 - ease(leave) * 40;   // rolls in from −x and reverses back out the same way truck.x = x + dx; truck.y = y;
      truckG.position.copy(P(truck.x, y, 0)); bedPiv.rotation.z = -0.62 * ease(tip); loadMesh.visible = load > 0.02; loadMesh.scale.set(2.2 * Math.max(0.001, load), Math.max(0.001, load), Math.max(0.001, 0.6 + 0.4 * load)); loadMesh.position.x = -4.5 + (1 - load) * 3.2; } };
  R(() => truck.set(0));
  // stones + a root on a dumped heap (red)
  const junkG = add(new THREE.Group()); const junkM = std('#8F8A84', { roughness: 0.7, flatShading: true, emissive: new THREE.Color(RED), emissiveIntensity: 0.55 });
  const surf = (d) => 2.2 * Math.pow(Math.sin(Math.max(0, 1 - d / 2.9) * Math.PI / 2), 0.8);   // dump heap surface height at radius d
  [[0.9, 1.0, 0.55], [-1.1, 0.8, 0.48], [0.3, -0.5, 0.42], [1.6, 0.2, 0.45], [-0.4, 1.6, 0.4]].forEach(([dx, dy, s]) => { const r = new THREE.Mesh(rockGeo, junkM); r.scale.setScalar(s / 0.42); r.position.set(dx, surf(Math.hypot(dx, dy)) + s * 0.35, dy); r.castShadow = true; junkG.add(r); });
  { const rootM = std('#6B4A2E', { roughness: 0.8, emissive: new THREE.Color(RED), emissiveIntensity: 0.5 }); const c = new THREE.CatmullRomCurve3([[-2.0, 1.6], [-1.3, 1.9], [-0.6, 1.5], [0.1, 1.9], [0.7, 1.4]].map(([a, b]) => new THREE.Vector3(a, surf(Math.hypot(a, b)) + 0.12, b)));
    const rt = new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.13, 6, false), rootM); rt.castShadow = true; junkG.add(rt); }
  const junk = { set(a, x, y) { a = clamp(a); junkG.visible = a > 0.01; if (!junkG.visible) return; junkG.position.copy(P(x, y, 0)); junkG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => junk.set(0));

  // ---------------------------------------------------------------- ground: mud patch (red ring) and a clean hard base (teal edge)
  const blob = (x, w, h, c0, c1) => { x.save(); x.scale(1, h / w); const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, c0); g.addColorStop(0.82, c1); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = w / 2 * (0.93 + 0.07 * Math.sin(a * 5 + 1) * Math.cos(a * 3)); x.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } x.fill(); x.restore(); };
  const mudCv = canvasTex(512, 384, (x, w, h) => { blob(x, w, h, 'rgba(70,52,40,0.97)', 'rgba(84,64,50,0.9)'); x.fillStyle = 'rgba(150,180,210,0.4)'; for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(50 + (i * 83) % 410, 30 + (i * 57) % (h - 60), 36, 11, i, 0, 7); x.fill(); }
    x.strokeStyle = RED; x.lineWidth = 10; x.setLineDash([26, 16]); x.beginPath(); x.ellipse(w / 2, h / 2, w / 2 - 14, h / 2 - 14, 0, 0, 7); x.stroke(); x.setLineDash([]); });
  const mudM = new THREE.MeshStandardMaterial(decal({ map: mudCv.t, transparent: true, roughness: 0.5, depthWrite: false })); const mudMe = add(new THREE.Mesh(new THREE.PlaneGeometry(9.5, 7.1), mudM)); mudMe.rotation.x = -Math.PI / 2; mudMe.renderOrder = 2;
  const mud = { set(a, x, y) { a = clamp(a); mudMe.visible = a > 0.01; if (!mudMe.visible) return; mudM.opacity = a; mudMe.position.copy(P(x, y, 0.07)); } }; R(() => mud.set(0));
  const baseG = add(new THREE.Group()); { const s = rbox(baseG, 8.4, 0.26, 6.6, 0.05, std('#BDB6AA', { roughness: 0.9 })); s.position.y = 0.13;
    const edge = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.06, 6.7), std(TEAL, { emissive: new THREE.Color(TEAL), emissiveIntensity: 0.5 })); edge.position.y = 0.06; baseG.add(edge); }
  const base = { TOP: 0.26, set(a, x, y) { a = clamp(a); baseG.visible = a > 0.01; if (!baseG.visible) return; baseG.position.copy(P(x, y, 0)); baseG.scale.set(1, Math.max(0.001, ease(a)), 1); } }; R(() => base.set(0));
  // a drain line (grey channel) near the edge, for "away from drains"
  const drainG = add(new THREE.Group()); { const ch = rbox(drainG, 0.9, 0.32, 14, 0.05, std('#7F8790', { roughness: 0.8 })); ch.position.y = 0.16; const wl = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 13.6), std('#4F6F96', { roughness: 0.2, emissive: new THREE.Color('#2A4A70'), emissiveIntensity: 0.3 })); wl.position.y = 0.34; drainG.add(wl); }
  const drain = { pt: () => [drain.x, drain.y, 0.8], set(a, x, y) { a = clamp(a); drainG.visible = a > 0.01; if (!drainG.visible) return; drain.x = x; drain.y = y; drainG.position.copy(P(x, y, 0)); drainG.scale.set(1, 1, Math.max(0.001, ease(a))); } }; R(() => drain.set(0));

  // ---------------------------------------------------------------- checklist board (close)
  const checklist = board(9.4, 6.8, 0.6, (x, W2, H2, n = 0) => { head(x, W2, 'BEFORE THE SAND GOES IN', NAVYINK, 52, 120);
    ['where it comes from', 'grain shape', 'a jar check', 'the sand for each job', 'every load'].forEach((s, i) => { const y = 200 + i * 112; x.fillStyle = INKG; corm(x, 72); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 40, y);
      const tk = clamp(n - i); if (tk > 0) { x.globalAlpha = tk; tickMark(x, W2 - 70, y, 1.8, TEAL); x.globalAlpha = 1; } }); });

  // ---------------------------------------------------------------- layout + cameras
  const LAY = { heapR: [9, 13], heapM: [21, 13], jar: [15, 6.5], river: [9, 23], crusher: [18.5, 23.5] };
  const cams = {
    wide: { s: 21, yaw: -0.35, pitch: 1.05, tx: 1080, ty: 600, fx: 15, fy: 15, fz: 2.0 },
    heaps: { s: 34, yaw: -0.3, pitch: 1.08, tx: 1130, ty: 620, fx: 15, fy: 13, fz: 2.0 },
    heapR: { s: 52, yaw: -0.3, pitch: 1.1, tx: 1180, ty: 600, fx: 9, fy: 14, fz: 2.4 },
    heapM: { s: 52, yaw: -0.25, pitch: 1.1, tx: 1180, ty: 600, fx: 21, fy: 14, fz: 2.4 },
    source: { s: 30, yaw: -0.3, pitch: 1.05, tx: 1150, ty: 600, fx: 15, fy: 20, fz: 2.0 },
    jar: { s: 66, yaw: -0.2, pitch: 1.12, tx: 1200, ty: 560, fx: 15, fy: 6.5, fz: 2.2 },
    trays: { s: 42, yaw: -0.25, pitch: 1.1, tx: 1160, ty: 600, fx: 15, fy: 8, fz: 1.5 },
    jobs: { s: 32, yaw: -0.25, pitch: 1.08, tx: 1130, ty: 600, fx: 15, fy: 24, fz: 2.4 },
    truck: { s: 30, yaw: -0.3, pitch: 1.08, tx: 1120, ty: 620, fx: 17, fy: 12, fz: 2.0 },
    summary: { s: 30, yaw: -0.3, pitch: 1.06, tx: 1130, ty: 620, fx: 15, fy: 18, fz: 2.5 } };

  const S = { root, W, Z0, LAY, cams, heapR, heapM, dump1, dump2, jobHeaps, jobRings, stakeR, stakeM, river, crusher, crHeap, magR, magM, trayR, trayM, jug, jarA, jarB, sieve,
    jobBoards, builds, arcs, truck, junk, mud, base, drain, checklist,
    // the two heaps with their stakes
    heaps(a = 1, x0 = LAY.heapR, x1 = LAY.heapM) { heapR.set(a, ...x0); heapM.set(a, ...x1); stakeR.set(a, x0[0], x0[1] - 4.4); stakeM.set(a, x1[0], x1[1] - 4.4); },
    reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
