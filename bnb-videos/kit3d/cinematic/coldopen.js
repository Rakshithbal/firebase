// BNB M01 · cold open (cinematic test, ~10 s). window.renderAt(t), t in [0, 10]. Deterministic: every frame is a pure function of t.
// One material world: the full-scale North Karnataka plot at dawn is built from the Build Line vocabulary (bevelled model blocks,
// faceted low-poly trees, paper pop-ups, printed track, stacked material, a small surveyor's gear) in palette B's true material colours.
// 0–5 s full scale (low dolly, DOF, haze, long shadows) · 5–8.5 s pull-up: a ring spreads from the plot, the ground turns into the
// navy Build Line table, the town folds down into it, the grade goes navy · 8.5–10 s on the table (anim12 framing) + title.
// 1 world unit = 2 m. The plot is the anim12 plot (station 01, x = 1.5). Uses buildline.js + palettes.js read-only.
import { THREE, PAL, M, FONT, GRID, createStage, initMaterials, buildTable, block, span, tree, rock, storey, buildHouse,
  unfoldSheet, stack, printPlane, printLine, flowLine, gear, rng, clamp01, lerp, ease, easeOut } from '../buildline/buildline.js';
import { palKey, setupPalette, stylizeStage, paletteMats } from '../buildline/palettes.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

if (!palKey()) history.replaceState(null, '', location.pathname + '?pal=B');   // palette B is locked for M01
const PP = setupPalette({ PAL, M });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
for (const w of [800, 500]) await document.fonts.load(`${w} 40px ${FONT.sans}`);
for (const w of [500, 600]) await document.fonts.load(`${w} 20px ${FONT.mono}`);
await document.fonts.ready;
const mark = document.getElementById('mark'); if (!mark.complete) await new Promise((r) => (mark.onload = r));
const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP);
const W = 1920, H = 1080;
const main = document.getElementById('c'); const ctx = main.getContext('2d');
const acc = document.createElement('canvas'); acc.width = W; acc.height = H; const axc = acc.getContext('2d');
const rim = S.scene.children.find((o) => o.isDirectionalLight && o !== S.key && o !== S.fill);
const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
const prog = (t, a, d) => clamp01((t - a) / d);
const smooth = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lin = (c) => new THREE.Color(c);
const PLOT = V(1.5, 0, 0);

// ---------------- shared uniforms: the spreading ring (plot → table) ----------------
const U = { uR: { value: -1 }, uC: { value: new THREE.Vector2(PLOT.x, PLOT.z) }, uGrid: { value: 0 }, uTrack: { value: 0.3 },
  uLine: { value: lin('#8FB3DA') }, uEdge: { value: lin('#F4EDE2') } };

// ---------------- materials of the full-scale world (palette B, true material colours) ----------------
const C = {
  dark: std('#1C2B40', 0.9), paper: std('#F4EDE2', 0.88), chalk: std('#EEF3FA', 0.7), road: std('#77726C', 0.95), roadEdge: std('#9A948B', 0.95),
  wash: [MAT.model, std('#E3D3B4', 0.92), std('#CFD8C6', 0.92), std('#DDBDB2', 0.92), MAT.aac, MAT.brick, std('#D9CBB0', 0.92)],
  tank: std('#3A3F47', 0.6), peg: std(PP.timber, 0.7), wire: std('#2A2F38', 0.8),
};
// soil texture for the ground (palette soil with grains + faint clods), sampled in world space by the ground shader
function soilCanvasTex() { const r = rng(41); const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = PP.soil; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '70,44,22' : '170,120,76'},${0.06 + r() * 0.08})`; x.beginPath(); x.ellipse(r() * 512, r() * 512, 8 + r() * 30, 5 + r() * 18, r() * 3, 0, 7); x.fill(); }
  for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '60,38,18' : '200,150,100'},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16; return t; }

// ground: soil, the build-line track printed faintly across it, the table grid fading in, and the ring wipe that reveals the real table
function groundMat() {
  const m = std('#FFFFFF', 1, { map: soilCanvasTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = `varying vec3 vWP; uniform float uR; uniform vec2 uC; uniform float uGrid; uniform float uTrack; uniform vec3 uLine; uniform vec3 uEdge;
      float hl(float c, float w) { float d = abs(fract(c + 0.5) - 0.5); float f = fwidth(c); return 1.0 - smoothstep(w, w + f * 1.5, d); }
      float band(float d, float w) { float f = fwidth(d); return 1.0 - smoothstep(w, w + f * 1.5, abs(d)); }\n` + sh.fragmentShader.replace('#include <map_fragment>', `
      vec4 sc = texture2D(map, vWP.xz / 7.0) * 0.6 + texture2D(map, vWP.xz / 23.0 + 0.37) * 0.4; diffuseColor.rgb *= sc.rgb;
      float g = max(hl(vWP.x, 0.012), hl(vWP.z, 0.012)) * 0.16 + max(hl(vWP.x / 4.0, 0.004), hl(vWP.z / 4.0, 0.004)) * 0.2;
      diffuseColor.rgb = mix(diffuseColor.rgb, uLine * 0.55, g * uGrid);
      float tr = max(band(abs(vWP.z) - 0.42, 0.02), band(abs(vWP.z) - 0.42, 0.02));
      float tk = hl((vWP.x - 1.5) / 3.2 + 0.5, 0.008) * step(abs(vWP.z), 0.75);
      diffuseColor.rgb = mix(diffuseColor.rgb, uEdge, max(tr, tk) * uTrack * step(vWP.x, 160.0) * step(-14.0, vWP.x));
      if (uR > 0.0) { float d = length(vWP.xz - uC); diffuseColor.a *= smoothstep(uR * 0.72, uR, d); }`); };
  return m;
}
const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), groundMat()); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.003; ground.receiveShadow = true; ground.renderOrder = 1;

// sky dome: pre-dawn blue → warm horizon, sun glow; mixes to navy for the table
const SKY = { uSun: { value: V(0.91, 0.15, -0.41).normalize() }, uNavy: { value: 0 }, uTop: { value: lin('#16284A') }, uMid: { value: lin('#5D6E96') },
  uHor: { value: lin('#E9A574') }, uGlow: { value: lin('#FFD7A0') }, uNv: { value: lin(PP.paper) } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ uniforms: SKY, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `varying vec3 vD; uniform vec3 uSun, uTop, uMid, uHor, uGlow, uNv; uniform float uNavy;
    void main(){ float h = vD.y; vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.16, h)); c = mix(c, uTop, smoothstep(0.12, 0.6, h));
      float s = max(dot(vD, uSun), 0.0); float az = max(dot(normalize(vD.xz), normalize(uSun.xz)), 0.0);
      c += uGlow * (pow(s, 6.0) * 0.55 + pow(s, 60.0) * 1.2 + pow(s, 1200.0) * 6.0) ; c = mix(c, uHor * 1.05, pow(az, 3.0) * (1.0 - smoothstep(0.0, 0.25, h)) * 0.5);
      c = mix(c, uHor * 0.85, 1.0 - smoothstep(-0.05, 0.02, h));
      gl_FragColor = vec4(mix(c, uNv, uNavy), 1.0); }` }));
sky.renderOrder = -1; sky.frustumCulled = false;

// ---------------- builders: the town in Build Line vocabulary ----------------
const town = new THREE.Group(); const sinkers = [];   // {obj, d}: folds down into the table when the ring passes
const addSink = (obj, pad = 0) => { town.add(obj); const p = obj.position; sinkers.push({ obj, d: Math.hypot(p.x - PLOT.x, p.z - PLOT.z) + pad }); return obj; };
const R = rng(2027);
// a 1–2 storey flat-roofed house with parapet, sunshades, a water tank; front faces +Z (rot turns it)
function house({ w = 4.5, d = 5.5, fl = 1, wash = 0, tank = true, stair = false, seed = 1 }) {
  const r = rng(seed * 13 + 5); const g = new THREE.Group(); const wm = C.wash[wash % C.wash.length]; const FH = 1.5, PL = 0.22;
  g.add(span(-w / 2 - 0.1, w / 2 + 0.1, 0, PL, -d / 2 - 0.1, d / 2 + 0.1, MAT.concrete, 0.03));
  for (let f = 0; f < fl; f++) { const y0 = PL + f * (FH + 0.12);
    g.add(span(-w / 2, w / 2, y0, y0 + FH, -d / 2, d / 2, wm, 0.03));
    g.add(span(-w / 2 - 0.12, w / 2 + 0.12, y0 + FH, y0 + FH + 0.12, -d / 2 - 0.12, d / 2 + 0.12, MAT.concrete, 0.025));
    const nw = w > 5 ? 3 : 2; for (let i = 0; i < nw; i++) { const cx = -w / 2 + (i + 0.5) * w / nw + (f === 0 && i === 0 ? -0.15 : 0);
      if (f === 0 && i === 0) { g.add(span(cx - 0.32, cx + 0.32, y0, y0 + 1.05, d / 2 - 0.04, d / 2 + 0.02, MAT.budget[2], 0.015)); g.add(span(cx - 0.45, cx + 0.45, y0 + 1.12, y0 + 1.17, d / 2, d / 2 + 0.3, MAT.model, 0.012)); continue; }
      g.add(span(cx - 0.36, cx + 0.36, y0 + 0.45, y0 + 1.1, d / 2 - 0.04, d / 2 + 0.015, C.dark, 0.012));
      g.add(span(cx - 0.5, cx + 0.5, y0 + 1.16, y0 + 1.21, d / 2, d / 2 + 0.32, MAT.model, 0.012)); }
    g.add(span(w / 2 - 0.04, w / 2 + 0.015, y0 + 0.45, y0 + 1.1, -0.4, 0.4, C.dark, 0.012)); }
  const top = PL + fl * (FH + 0.12); const pt = 0.08, ph = 0.42;
  g.add(span(-w / 2 - 0.12, w / 2 + 0.12, top, top + ph, d / 2 + 0.12 - pt, d / 2 + 0.12, MAT.model, 0.02), span(-w / 2 - 0.12, w / 2 + 0.12, top, top + ph, -d / 2 - 0.12, -d / 2 - 0.12 + pt, MAT.model, 0.02),
    span(-w / 2 - 0.12, -w / 2 - 0.12 + pt, top, top + ph, -d / 2 - 0.12, d / 2 + 0.12, MAT.model, 0.02), span(w / 2 + 0.12 - pt, w / 2 + 0.12, top, top + ph, -d / 2 - 0.12, d / 2 + 0.12, MAT.model, 0.02));
  if (stair) g.add(span(-w / 2 + 0.2, -w / 2 + 1.5, top, top + 1.2, -d / 2 + 0.2, -d / 2 + 1.6, wm, 0.03));
  if (tank) { const tk = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.55, 14), C.tank); tk.position.set(w / 2 - 0.7, top + (stair ? 0.2 : 0) + 0.4, -d / 2 + 0.8); tk.castShadow = tk.receiveShadow = true; g.add(tk);
    g.add(span(w / 2 - 1.1, w / 2 - 0.3, top, top + 0.12 + (stair ? 0.2 : 0), -d / 2 + 0.4, -d / 2 + 1.2, MAT.concrete, 0.02)); }
  // low compound wall in front with a gate gap
  const cz = d / 2 + 1.1; g.add(span(-w / 2 - 0.2, -0.5, 0, 0.42, cz - 0.06, cz + 0.06, MAT.model, 0.02), span(0.7, w / 2 + 0.2, 0, 0.42, cz - 0.06, cz + 0.06, MAT.model, 0.02));
  return g;
}
// coconut palm: curved segmented trunk, faceted drooping fronds
function coconut(seed = 1, h = 5) {
  const r = rng(seed * 7 + 3); const g = new THREE.Group(); const lean = (r() - 0.5) * 0.5, lz = (r() - 0.5) * 0.4; const n = 6; let p = V(0, 0, 0);
  for (let i = 0; i < n; i++) { const u = (i + 1) / n; const q = V(lean * h * u * u, h * u, lz * h * u * u); const seg = q.clone().sub(p);
    const cy = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, seg.length(), 6), M.trunk); cy.position.copy(p).add(q).multiplyScalar(0.5);
    cy.quaternion.setFromUnitVectors(V(0, 1, 0), seg.clone().normalize()); cy.castShadow = cy.receiveShadow = true; g.add(cy); p = q; }
  for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2 + r(); const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 2.0, 4), k % 2 ? M.tree : M.treeWarm);
    f.scale.set(1, 1, 0.25); const pv = new THREE.Group(); pv.position.copy(p); pv.rotation.y = a; f.rotation.z = -1.95 - r() * 0.35; f.position.set(0.9, -0.25, 0); pv.add(f); f.castShadow = true; g.add(pv); }
  const nut = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), M.treeWarm); nut.position.copy(p).add(V(0, -0.15, 0)); g.add(nut); return g;
}
// concrete electric pole with a cross arm
function pole() { const g = new THREE.Group(); g.add(span(-0.07, 0.07, 0, 4.6, -0.07, 0.07, MAT.concrete, 0.02), span(-0.05, 0.05, 4.2, 4.3, -0.65, 0.65, MAT.concrete, 0.015));
  [-0.55, 0, 0.55].forEach((z) => g.add(span(-0.04, 0.04, 4.3, 4.42, z - 0.04, z + 0.04, MAT.model, 0.01))); return g; }
// paper hills: cut-paper silhouettes standing in layers (mesa tops of the Deccan), facing −X
function paperHill(seed, width, height, color) {
  const r = rng(seed); const s = new THREE.Shape(); s.moveTo(-width / 2, -2); let x = -width / 2; const pts = [];
  while (x < width / 2) { x += width * (0.04 + r() * 0.08); const flat = r() < 0.7; pts.push([Math.min(x, width / 2), height * (flat ? 0.8 + r() * 0.2 : 0.45 + r() * 0.25)]); }
  pts.forEach(([px, py], i) => { if (i % 3 === 0) s.lineTo(px - width * 0.02, py); s.lineTo(px, py); });
  s.lineTo(width / 2, -2); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: true, bevelSize: 0.15, bevelThickness: 0.15, bevelSegments: 1 });
  const me = new THREE.Mesh(geo, std(color, 0.95)); me.rotation.y = -Math.PI / 2; me.receiveShadow = true; me.castShadow = true; return me;
}

// ---- the plot (station 01): soil slab, folded-paper pegs + string, pop-up sign, gear on a survey peg, material waiting on site ----
const plot = new THREE.Group(); plot.position.copy(PLOT);
const slab = new THREE.Group(); slab.add(span(-3.2, 3.2, 0, 1, -2.6, 2.6, MAT.soilSide, 0.02)); plot.add(slab);
const pegMat = std(PP.timber, 0.6, { emissive: new THREE.Color(PP.orange), emissiveIntensity: 0 });
const pegs = new THREE.Group(); plot.add(pegs);
const corners = [[-3, -2.4], [3, -2.4], [3, 2.4], [-3, 2.4]];
corners.forEach(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 0, z);
  p.add(block(0.07, 0.36, 0.07, pegMat, { r: 0.012, at: V(0, 0.18, 0) }));
  // folded paper marker: a small tent card on top of the peg
  [-1, 1].forEach((s) => { const card = block(0.2, 0.13, 0.008, C.paper, { r: 0.003 }); card.position.set(0, 0.42, s * 0.03); card.rotation.x = s * 0.42; p.add(card); });
  pegs.add(p); });
const strings = new THREE.Group(); plot.add(strings);
for (let i = 0; i < 4; i++) { const [x0, z0] = corners[i], [x1, z1] = corners[(i + 1) % 4]; const len = Math.hypot(x1 - x0, z1 - z0);
  const s = new THREE.Mesh(new THREE.BoxGeometry(len, 0.012, 0.012), C.chalk); s.position.set((x0 + x1) / 2, 0.3, (z0 + z1) / 2); s.rotation.y = -Math.atan2(z1 - z0, x1 - x0); s.castShadow = true; strings.add(s); }
const neem = tree(5, 3.6); neem.position.set(-2.3, 0, -1.7); plot.add(neem);
const r1 = rock(4, 0.22); r1.position.set(0.9, 0, 1.3); plot.add(r1);
// surveyor's peg with a slowly turning gear + tiny orange needle (precise mechanism)
const survey = new THREE.Group(); survey.position.set(3.0, 0, 2.4); plot.add(survey);
survey.add(block(0.06, 0.62, 0.06, pegMat, { r: 0.01, at: V(0, 0.31, 0) }));
const gr = gear({ r: 0.16, teeth: 12, thick: 0.035, hole: 0.03, mat: MAT.model }); gr.rotation.x = -Math.PI / 2; const gearPiv = new THREE.Group(); gearPiv.position.y = 0.64; gearPiv.add(gr); survey.add(gearPiv);
const needle = block(0.2, 0.012, 0.025, M.orange, { r: 0.004 }); needle.position.y = 0.69; survey.add(needle);
// pop-up signboard with no text (paper card standing at the plot front)
const sign = unfoldSheet({ w: 1.1, h: 0.75, angle: 82, base: 0.35, px: 120, draw: (x, w, h) => { x.fillStyle = '#F4EDE2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(21,21,21,0.25)'; x.lineWidth = 3; x.strokeRect(10, 10, w - 20, h - 20);
  x.fillStyle = 'rgba(21,21,21,0.14)'; x.fillRect(24, 30, w * 0.5, 10); x.fillRect(24, 52, w * 0.7, 6); x.fillRect(24, 66, w * 0.6, 6); } });
const signG = new THREE.Group(); signG.add(sign); signG.position.set(PLOT.x - 2.0, 0, 3.05); signG.rotation.y = -0.55; signG.scale.setScalar(0.75);
// material waiting on site: stacked brick blocks, AAC, a sand heap (just outside the string line, back right)
const site = new THREE.Group(); site.position.set(PLOT.x + 4.4, 0, -1.4);
[[0, 0, 4, MAT.brick], [0.62, 0.1, 3, MAT.brick], [0.25, 0.7, 2, MAT.aac]].forEach(([x, z, n, m]) => { const s = stack({ n, w: 0.5, d: 0.36, unit: 0.15, gap: 0.015, mat: m }); s.position.set(x, 0, z); site.add(s); });
{ const heap = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), std('#C9A46E', 1, { flatShading: true })); heap.scale.set(1.2, 0.5, 1); heap.position.set(1.4, 0, 0.6); heap.castShadow = heap.receiveShadow = true; site.add(heap); }
addSink(site); addSink(signG);
// north pennant: paper triangle on a stake
const north = new THREE.Group(); north.position.set(PLOT.x + 3.6, 0, -3.3);
north.add(block(0.04, 0.9, 0.04, MAT.model, { r: 0.008, at: V(0, 0.45, 0) }));
{ const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.42, 0.11), new THREE.Vector2(0, 0.22)]); const f = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: false }), C.paper);
  f.position.set(0.02, 0.66, 0); f.rotation.y = Math.PI / 2 + 0.5; f.castShadow = true; north.add(f); }
addSink(north);

// ---- road, poles + wires, neighbours, trees, hills ----
const ROADZ = [3.7, 7.5];
for (let x = -60; x < 170; x += 10) { const seg = new THREE.Group(); seg.position.set(x + 5, 0, 0);
  seg.add(span(-5, 5, 0, 0.035, ROADZ[0], ROADZ[1], C.road, 0.015), span(-5, 5, 0, 0.05, ROADZ[0] - 0.25, ROADZ[0], C.roadEdge, 0.02));
  for (let k = -4; k < 5; k += 2) seg.add(printLine(k - 0.6, 5.6, k + 0.6, 5.6, 0.09, '#EEF3FA', 0.55, 0.04));
  addSink(seg); }
const poleXs = []; for (let x = -38; x < 150; x += 17) poleXs.push(x);
poleXs.forEach((x) => { const p = pole(); p.position.set(x, 0, 8.1); addSink(p); });
const wires = new THREE.Group(); wires.position.set(0, 0, 0);
for (let i = 0; i < poleXs.length - 1; i++) [-0.55, 0, 0.55].forEach((dz) => { const a = V(poleXs[i], 4.4, 8.1 + dz), b = V(poleXs[i + 1], 4.4, 8.1 + dz); const m = a.clone().lerp(b, 0.5).add(V(0, -0.55, 0));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 16, 0.012, 4), C.wire); const gg = new THREE.Group(); gg.position.set((a.x + b.x) / 2, 0, 8.1); tube.position.set(-(a.x + b.x) / 2, 0, -8.1); gg.add(tube); addSink(gg); });
// neighbour lots: north side of the road (z < 3.4), back row, across the road. Our plot (x −1.7..4.7) stays empty.
const lots = [];
for (let x = -46; x < 120; x += 0) { const w = 4.2 + R() * 1.8; const cx = x + w / 2 + 0.4; x += w + 0.8; if (cx > -3.6 && cx < 12.5) continue; if (R() < 0.12) continue; lots.push({ x: cx, z: 0.2, w, rot: 0, row: 0 }); }
for (let x = -40; x < 110; x += 0) { const w = 4.5 + R() * 2; const cx = x + w / 2; x += w + 1.6 + R() * 2; if (R() < 0.3 || (cx > 5 && cx < 26)) continue; lots.push({ x: cx, z: -8.2 - R() * 1.5, w, rot: 0, row: 1 }); }
for (let x = -40; x < 120; x += 0) { const w = 4.4 + R() * 1.8; const cx = x + w / 2; x += w + 0.9; if (R() < 0.15) continue; lots.push({ x: cx, z: 11.8, w, rot: Math.PI, row: 2 }); }
lots.forEach((l, i) => { const d = 4.2 + R() * 1.6; const fl = R() < 0.4 ? 2 : 1;
  const h = house({ w: l.w, d, fl, wash: Math.floor(R() * 7), tank: R() < 0.8, stair: fl === 1 && R() < 0.5, seed: i + 3 }); h.position.set(l.x, 0, l.z - (l.row === 0 ? d / 2 - 2.0 : 0)); h.rotation.y = l.rot; addSink(h); });
// trees: neem (faceted round) and coconut palms among the houses
[[8.6, 2.6, 'c', 5.5], [12.5, -4.8, 'n', 3.8], [-9, -5.4, 'c', 6], [19, 2.8, 'n', 3], [27, 2.9, 'c', 5], [-15, 2.6, 'n', 3.4], [33, -5, 'c', 6.2],
  [6.6, -5.6, 'c', 5.8], [-2.6, -6, 'n', 4], [44, 2.7, 'n', 3.6], [52, -4.6, 'c', 5.6], [15, 10, 'n', 3.4], [60, 2.8, 'c', 5], [24, 10.2, 'c', 5.4], [70, -5.5, 'n', 4]]
  .forEach(([x, z, k, h], i) => { const t = k === 'n' ? tree(i * 3 + 11, h) : coconut(i + 1, h); t.position.set(x, 0, z); addSink(t); });
// distant layered paper hills (warm haze colours, lighter with depth)
[[95, 140, 9, '#6E6470', -30], [140, 220, 14, '#857788', 10], [200, 300, 20, '#9C8C98', -40], [270, 420, 26, '#B29C9E', 20]].forEach(([x, w, h, c, z], i) => {
  const m = paperHill(70 + i * 5, w, h, c); const g = new THREE.Group(); g.position.set(x, 0, z); g.add(m); addSink(g, 20); });
// the sun's path: a thin dashed orange flow line rising out of the glow (paper-mechanism touch)
const sunPath = flowLine([V(150, 21, -68), V(150, 34, -50), V(150, 46, -26), V(150, 54, 2), V(150, 57, 30)], { color: PP.orange, width: 0.34, dash: 1.6, gap: 1.1, normal: V(-1, 0, 0), opacity: 0.85 });
sunPath.children.forEach((c) => { c.material.fog = false; c.material.transparent = true; });

// ---------------- the navy table (anim12 opening layout) + station models that grow in as the ring passes ----------------
const T = buildTable({ from: 1, to: 45, spacing: 3.2, width: 16, before: 16, after: 20, edge: -1, numberUp: 'far', active: 1 });
const stations = []; const growIn = (obj) => { const p = obj.position; stations.push({ obj, d: Math.hypot(p.x - PLOT.x, p.z - PLOT.z) }); T.group.add(obj); return obj; };
const miniDoc = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(21,21,21,0.8)'; x.fillRect(w * 0.12, h * 0.1, w * 0.5, h * 0.05); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(21,21,21,0.2)'; x.fillRect(w * 0.12, h * (0.24 + i * 0.07), w * (0.76 - (i % 3) * 0.1), h * 0.022); } };
[-0.8, 0, 0.8].forEach((dx, i) => { const s = unfoldSheet({ w: 0.62, h: 0.9, angle: [90, 80, 64][i], base: 0.35, draw: miniDoc, px: 200 }); s.position.set(T.X(4) + dx, 0, 0.1); growIn(s); });
[5, 4, 3, 2].forEach((n, i) => { const s = stack({ n, w: 0.42, d: 0.42, unit: 0.2, gap: 0.02, mat: [MAT.budget[0], MAT.budget[1], MAT.budget[2], MAT.brick][i] }); s.position.set(T.X(9) - 0.75 + i * 0.5, 0, 0); growIn(s); });
{ const g = new THREE.Group(); g.position.set(T.X(12), 0, 0); [[-1, -1.2], [1, -1.2], [1, 1.2], [-1, 1.2]].forEach(([dx, dz]) => g.add(block(0.08, 0.5, 0.08, MAT.model, { r: 0.012, at: V(dx, 0.25, dz) }))); growIn(g); }
[3, 2, 3].forEach((n, i) => { const s = stack({ n, w: 0.55, d: 0.55, unit: 0.24, gap: 0.02, mat: i === 1 ? MAT.aac : MAT.brick }); s.position.set(T.X(17) - 0.5 + i * 0.62, 0, -0.9 + (i % 2) * 0.5); growIn(s); });
function frameMini(stage) { const g = new THREE.Group(); const w = 6, d = 5;
  if (stage === 1) { g.add(span(-3.6, 3.6, 0, 0.15, -3, 3, MAT.soilSide, 0.04)); [-2.6, 0, 2.6].forEach((x) => [-2, 2].forEach((z) => g.add(span(x - 0.55, x + 0.55, 0.15, 0.5, z - 0.55, z + 0.55, MAT.concrete, 0.04)))); }
  else { g.add(span(-w / 2 - 0.25, w / 2 + 0.25, 0, 0.35, -d / 2 - 0.25, d / 2 + 0.25, MAT.concrete, 0.03));
    const cols = () => [-2.85, 0, 2.85].forEach((x) => [-2.35, 2.35].forEach((z) => g.add(span(x - 0.18, x + 0.18, 0.35, 2.7, z - 0.18, z + 0.18, MAT.concrete, 0.03))));
    if (stage === 2) cols();
    if (stage === 3) { const s = storey(w, d, 1.2, { mat: MAT.brick }); s.position.y = 0.35; g.add(s); cols(); }
    if (stage === 4) { const s = storey(w, d, 2.3, { mat: MAT.brick, front: [{ x0: -0.5, x1: 0.4, y0: 0, y1: 1.9 }, { x0: -2.3, x1: -1.3, y0: 0.8, y1: 1.9 }, { x0: 1.2, x1: 2.4, y0: 0.8, y1: 1.9 }] });
      s.position.y = 0.35; g.add(s, span(-w / 2 - 0.3, w / 2 + 0.3, 2.65, 2.87, -d / 2 - 0.3, d / 2 + 0.3, MAT.concrete, 0.03)); } }
  return g; }
[[21, 1], [25, 2], [28, 3], [33, 4], [38, 4]].forEach(([st, k]) => { const m = frameMini(k); m.scale.setScalar(0.42); m.position.set(T.X(st), 0, 0); m.rotation.y = -Math.PI / 2; growIn(m); });
{ const h = buildHouse({ s: 1.7 }); h.position.set(T.X(45) + 1, 0, 0.4); h.rotation.y = -Math.PI / 2 + 0.25; growIn(h); }
[[3, -3.5, 4.2, 2.2], [7, 4.8, 3.8, 1.8], [9, -1, -5.6, 1.6]].forEach(([s, dx, dz, hh]) => { const t = tree(s, hh); t.position.set(T.X(45) + dx, 0, dz); growIn(t); });
[[13, 36, 4.5, 1.3], [19, 26, -5.2, 1.2], [17, 17, -4.8, 1.1]].forEach(([s, st, z, hh]) => { const t = tree(s, hh, s === 17 ? { kind: 'cone' } : {}); t.position.set(T.X(st), 0, z); growIn(t); });

S.content.add(T.group, ground, plot, town, sky, sunPath);
S.floor.material.color.set(PP.edge);

// ---------------- post: depth of field + grade (split-tone, desaturate, navy tint, vignette) ----------------
const bokeh = new BokehPass(S.scene, S.camera, { focus: 6, aperture: 0.0005, maxblur: 0.006 });
S.composer.insertPass(bokeh, 2);
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uSat: { value: 1 }, uNavy: { value: 0 }, uNv: { value: new THREE.Vector3(0.055, 0.14, 0.25) }, uSplit: { value: 1 }, uVig: { value: 0.35 }, uCon: { value: 1.0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uSat, uNavy, uSplit, uVig, uCon; uniform vec3 uNv; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSat); c = (c - 0.5) * uCon + 0.5;
      c += uSplit * (mix(vec3(-0.012, 0.004, 0.03), vec3(0.03, 0.012, -0.02), smoothstep(0.15, 0.75, l)));
      c = mix(c, uNv + c * vec3(0.55, 0.7, 0.95) * 0.75, uNavy);
      vec2 q = vUv - 0.5; c *= 1.0 - uVig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.8)));
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }` });
S.composer.addPass(grade);

// ---------------- timeline ----------------
const ringR = (t) => { const u = prog(t, 5.7, 2.9); return u <= 0 ? -1 : 1.5 * Math.pow(400, u); };
const A0 = { t: V(2.6, 0.6, -1.4), yaw: -63, pitch: 3.0, dist: 11.5, fov: 32 }, A1 = { t: V(3.6, 0.6, -1.9), yaw: -51, pitch: 2.6, dist: 10.6, fov: 31 };
const E = { t: V(24, 0, -4), yaw: -90, pitch: 10.5, dist: 48, fov: 29, tx: 1180, ty: 480 };
function camAt(t) {
  const s = t / 5; const At = A0.t.clone().lerp(A1.t, s), yawA = lerp(A0.yaw, A1.yaw, s), pA = lerp(A0.pitch, A1.pitch, s), dA = lerp(A0.dist, A1.dist, s), fA = lerp(A0.fov, A1.fov, s);
  const w = smooth(prog(t, 4.4, 5.4)); const w2 = Math.pow(w, 2.0);
  const target = At.clone().lerp(PLOT.clone().add(V(1.5, 0, -0.5)), Math.sin(Math.PI * Math.min(w, 0.5)) * (1 - w2)).lerp(E.t, w2);
  return { target, yaw: lerp(yawA, E.yaw, w), pitch: lerp(pA, E.pitch, w) + 24 * Math.pow(Math.sin(Math.PI * w), 1.6) * (1 - 0.25 * w), dist: Math.exp(lerp(Math.log(dA), Math.log(E.dist), w)),
    fov: lerp(fA, E.fov, w), tx: lerp(960, E.tx, w), ty: lerp(540, E.ty, w), w };
}
let CAM = null;
function setCam(c, jx = 0, jy = 0) { const cam = S.camera, el = c.pitch * Math.PI / 180, az = c.yaw * Math.PI / 180;
  cam.fov = c.fov; cam.near = Math.max(0.03, c.dist * 0.006); cam.far = 2000;
  cam.position.set(c.target.x + c.dist * Math.cos(el) * Math.sin(az), c.target.y + c.dist * Math.sin(el), c.target.z + c.dist * Math.cos(el) * Math.cos(az));
  cam.lookAt(c.target); cam.setViewOffset(W, H, -(c.tx - W / 2) + jx, -(c.ty - H / 2) + jy, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
const sunDir = V(0.91, 0.15, -0.41).normalize(), tabDir = V(-0.55, 1, 0.42).normalize();
const cA = { key: lin('#FFB27A'), hemiS: lin('#8DA3CC'), hemiG: lin('#6B4A3A'), fog: lin('#B49A96') }, cB = { key: lin(PP.light.key), hemiS: lin(PP.light.hemiSky), hemiG: lin(PP.light.hemiGround), fog: lin(PP.fog) };

function sceneAt(t) {
  CAM = camAt(t); setCam(CAM);
  const k = smooth(prog(t, 5.4, 3.0));            // world → studio
  const Rr = ringR(t); U.uR.value = Rr; U.uGrid.value = smooth(prog(t, 5.0, 1.4)); U.uTrack.value = lerp(0.22, 0.6, smooth(prog(t, 4.5, 1.5)));
  // town folds down as the ring passes (outward from the plot)
  sinkers.forEach(({ obj, d }) => { const u = Rr < 0 ? 0 : clamp01((Rr - d * 0.8) / (0.35 * d + 2)); obj.visible = u < 1; obj.scale.y = Math.max(0.001, 1 - ease(u)); });
  T.group.visible = Rr > 0;
  stations.forEach(({ obj, d }) => { if (!obj.userData.s0) obj.userData.s0 = obj.scale.x; const u = Rr < 0 ? 0 : clamp01((Rr - d * 0.9) / (0.3 * d + 3)); obj.visible = u > 0; obj.scale.setScalar(Math.max(0.001, obj.userData.s0 * easeOut(u))); });
  // the real plot becomes the model: slab rises, pegs turn orange and grow a touch, the string turns chalk
  const pk = smooth(prog(t, 5.6, 1.8)); slab.scale.y = lerp(0.06, 0.16, pk); slab.position.y = 0;
  pegMat.color.copy(lin(PP.timber)).lerp(lin(PP.orange), pk); pegMat.emissiveIntensity = PP.orangeGlow * pk;
  pegs.children.forEach((p) => { p.position.y = slab.scale.y; p.scale.setScalar(lerp(1, 1.5, pk)); }); strings.position.y = slab.scale.y - 0.02 + 0.12 * pk;
  survey.position.y = slab.scale.y; [neem, r1].forEach((o) => (o.position.y = slab.scale.y));
  survey.visible = pk < 0.98; survey.scale.setScalar(1 - ease(pk));
  gearPiv.rotation.y = t * 0.35; needle.rotation.y = 0.6 + Math.sin(t * 0.8) * 0.25;
  sunPath.visible = t < 6.6; sunPath.children.forEach((c) => (c.material.opacity = 0.85 * (1 - smooth(prog(t, 5.0, 1.4)))));
  // light: low dawn sun → navy studio key + rim
  const kd = sunDir.clone().lerp(tabDir, k).normalize(); const center = PLOT.clone().lerp(V(70, 0, 0), k);
  S.light({ center, extent: lerp(34, 92, k), softness: lerp(6, 8, k), aoRadius: lerp(0.5, 1.4, k) });
  S.key.position.copy(center).addScaledVector(kd, 160); S.key.target.position.copy(center); S.key.intensity = lerp(3.6, PP.light.keyI * 1.4, k); S.key.color.copy(cA.key).lerp(cB.key, k);
  S.key.shadow.camera.far = 400; S.key.shadow.camera.updateProjectionMatrix();
  S.hemi.color.copy(cA.hemiS).lerp(cB.hemiS, k); S.hemi.groundColor.copy(cA.hemiG).lerp(cB.hemiG, k); S.hemi.intensity = lerp(0.9, 0.95, k); S.fill.intensity = lerp(0.0, 0.25, k);
  if (rim) rim.intensity = lerp(0.25, 2.4, k);
  S.scene.environmentIntensity = lerp(0.15, 0.1, k);
  S.scene.fog.color.copy(cA.fog).lerp(cB.fog, k); S.scene.fog.near = lerp(12, 160, k); S.scene.fog.far = lerp(230, 700, k);
  S.scene.background.copy(cB.fog);
  sky.position.copy(S.camera.position); SKY.uNavy.value = smooth(prog(t, 5.6, 2.2)); sky.visible = SKY.uNavy.value < 0.999;
  // DOF: focus on the plot's near string; opens up during the pull
  const fp = V(PLOT.x + 1.2, 0.3, 2.0); bokeh.uniforms.focus.value = S.camera.position.distanceTo(fp); bokeh.uniforms.aperture.value = 0.00055 * (1 - smooth(prog(t, 4.8, 2.0)));
  bokeh.uniforms.maxblur.value = 0.006; bokeh.enabled = bokeh.uniforms.aperture.value > 1e-6;
  bokeh.uniforms.nearClip.value = S.camera.near; bokeh.uniforms.farClip.value = S.camera.far;
  // grade: warm split tone → desaturated navy → clean palette B
  const bell = smooth(prog(t, 5.6, 1.2)) * (1 - smooth(prog(t, 7.9, 1.0)));
  grade.uniforms.uSat.value = lerp(lerp(1.06, 1.0, k), 0.38, bell); grade.uniforms.uNavy.value = 0.42 * bell; grade.uniforms.uSplit.value = 1 - k;
  grade.uniforms.uVig.value = lerp(0.42, 0.22, k); grade.uniforms.uCon.value = lerp(1.06, 1.0, k);
}

// ---------------- 2D: light shafts, dust motes, labels, letterbox, title, chrome ----------------
const mono = (w, s) => `${w} ${s}px ${FONT.mono}`, sans = (w, s) => `${w} ${s}px ${FONT.sans}`;
const motes = (() => { const r = rng(99); return Array.from({ length: 90 }, () => ({ p: V(-1 + r() * 9, 0.15 + r() * 1.8, -2.5 + r() * 6), ph: r() * 6.28, sp: 0.1 + r() * 0.25, s: 0.6 + r() * 1.4 })); })();
const proj = (v) => { const p = v.clone().project(S.camera); return { x: (p.x + 1) * W / 2, y: (1 - p.y) * H / 2, z: p.z, ok: p.z < 1 && p.z > -1 }; };
function atmosphere(t) {
  const a = 1 - smooth(prog(t, 5.0, 1.6)); if (a <= 0) return;
  const sp = proj(S.camera.position.clone().addScaledVector(sunDir, 500));
  if (sp.ok) { ctx.save(); ctx.globalCompositeOperation = 'screen';
    const r = rng(7); for (let i = 0; i < 7; i++) { const ang = Math.PI * (0.62 + r() * 0.5) + Math.sin(t * 0.2 + i) * 0.015, len = 1400 + r() * 700, wd = 0.03 + r() * 0.05;
      const g = ctx.createLinearGradient(sp.x, sp.y, sp.x + Math.cos(ang) * len, sp.y + Math.sin(ang) * len); g.addColorStop(0, `rgba(255,205,150,${0.10 * a})`); g.addColorStop(1, 'rgba(255,205,150,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x + Math.cos(ang - wd) * len, sp.y + Math.sin(ang - wd) * len); ctx.lineTo(sp.x + Math.cos(ang + wd) * len, sp.y + Math.sin(ang + wd) * len); ctx.closePath(); ctx.fill(); }
    const gl = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 420); gl.addColorStop(0, `rgba(255,214,160,${0.30 * a})`); gl.addColorStop(1, 'rgba(255,214,160,0)'); ctx.fillStyle = gl; ctx.fillRect(sp.x - 420, sp.y - 420, 840, 840);
    ctx.restore(); }
  // dust motes: 3D points drifting, drawn soft (bigger + fainter when out of focus)
  const focus = bokeh.uniforms.focus.value; ctx.save(); ctx.globalCompositeOperation = 'screen';
  motes.forEach((m) => { const p = m.p.clone().add(V(Math.sin(t * m.sp + m.ph) * 0.15 + t * 0.05, Math.sin(t * m.sp * 1.3 + m.ph * 2) * 0.08, Math.cos(t * m.sp + m.ph) * 0.12));
    const q = proj(p); if (!q.ok || q.x < -50 || q.x > W + 50 || q.y < -50 || q.y > H + 50) return; const d = S.camera.position.distanceTo(p); const blur = Math.min(14, Math.abs(d - focus) * 2.2);
    const rad = (m.s * 14 / d) + blur, al = a * 0.55 / (1 + blur * 0.35); const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad); g.addColorStop(0, `rgba(255,226,190,${al})`); g.addColorStop(1, 'rgba(255,226,190,0)');
    ctx.fillStyle = g; ctx.fillRect(q.x - rad, q.y - rad, rad * 2, rad * 2); });
  ctx.restore();
}
function txt(s, x, y, { f = mono(500, 16), color = '#EEF3FA', align = 'left', spacing = 0, alpha = 1, base = 'alphabetic', shadow = 0 } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.font = f; ctx.letterSpacing = spacing + 'px'; ctx.textAlign = align; ctx.textBaseline = base;
  if (shadow) { ctx.shadowColor = 'rgba(8,16,30,0.55)'; ctx.shadowBlur = shadow; } ctx.fillStyle = color; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; }
// Swiss/manual leader labels on key objects during the full-scale part
const LABELS = [{ at: 1.0, p: V(PLOT.x + 0.4, 0.35, -0.4), dx: 90, dy: -150, text: 'PLOT', sub: '12 × 9.6 M · STATION 01' }, { at: 1.6, p: V(PLOT.x + 13, 0.04, 4.4), dx: 60, dy: -70, text: 'ROAD', sub: '8 M · EAST' },
  { at: 2.2, p: V(PLOT.x + 3.6, 0.9, -3.3), dx: 70, dy: -120, text: 'N · NORTH' }];
function labels(t) { const out = 1 - smooth(prog(t, 4.4, 0.8)); if (out <= 0) return;
  LABELS.forEach((l) => { const a = smooth(prog(t, l.at, 0.6)) * out; if (a <= 0) return; const q = proj(l.p); if (!q.ok) return;
    const side = l.side || 1, ex = q.x + l.dx, ey = q.y + l.dy + 8 * (1 - a);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(238,243,250,0.9)'; ctx.fillStyle = '#EEF3FA'; ctx.lineWidth = 1.3; ctx.shadowColor = 'rgba(8,16,30,0.5)'; ctx.shadowBlur = 6;
    ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(ex, ey); ctx.lineTo(ex + side * 26, ey); ctx.stroke(); ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 7); ctx.fill(); ctx.restore();
    txt(l.text, ex + side * 36, ey + 1, { f: mono(600, 17), spacing: 2.6, align: side > 0 ? 'left' : 'right', base: 'middle', alpha: a, shadow: 8 });
    if (l.sub) txt(l.sub, ex + side * 36, ey + 24, { f: mono(500, 12), spacing: 1.8, align: side > 0 ? 'left' : 'right', base: 'middle', alpha: a * 0.75, color: '#C9D8EA', shadow: 6 }); }); }
function letterbox(t) { const bar = 138 * (1 - smooth(prog(t, 7.8, 1.4))); if (bar < 0.5) return; ctx.fillStyle = '#050B14'; ctx.fillRect(0, 0, W, bar); ctx.fillRect(0, H - bar, W, bar);
  const a = smooth(prog(t, 0.6, 0.8)) * (1 - smooth(prog(t, 4.2, 0.7))); if (a > 0) { txt('NORTH KARNATAKA  ·  DAWN', W / 2, H - bar + 76, { f: mono(500, 15), spacing: 5, align: 'center', alpha: a * 0.78, color: '#C9D8EA' });
    ctx.save(); ctx.globalAlpha = a * 0.4; ctx.fillStyle = '#C9D8EA'; ctx.fillRect(W / 2 - 230, H - bar + 52, 460 * a, 1); ctx.restore(); } }
function chrome(t) { const x = GRID.m, rv = (at, d = 0.5) => smooth(prog(t, at, d));
  let a = rv(8.5, 1.0); if (a <= 0) return;
  { const g = ctx.createLinearGradient(0, 0, 880, 0); g.addColorStop(0, `rgba(14,36,64,${0.7 * a})`); g.addColorStop(0.65, `rgba(14,36,64,${0.3 * a})`); g.addColorStop(1, 'rgba(14,36,64,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 880, H); }
  a = rv(8.55); txt('M01 · HOW TO BUILD A HOUSE IN KARNATAKA', x, 78 + 8 * (1 - a), { f: mono(500, 15), spacing: 2.6, color: '#8FB3DA', alpha: a });
  a = rv(8.65); const nw = txt('01/', x - 4, 196 + 8 * (1 - a), { f: mono(600, 92), spacing: -3, alpha: a });
  ['THE WHOLE', 'JOURNEY'].forEach((s, i) => txt(s, x + nw + 18, 158 + i * 26 + 8 * (1 - a), { f: mono(500, 19), spacing: 2.4, alpha: a }));
  a = rv(8.75, 0.6); ctx.save(); ctx.fillStyle = 'rgba(238,243,250,0.5)'; ctx.fillRect(x, 232, GRID.w4 * a, 1.25); ctx.restore();
  const size = 100, f = sans(800, size), sp = -size * 0.035, y = 232 + 30 + size * 0.82; let cx = x;
  [['From', 0], ['plot', 0], ['to', 0], ['keys.', 1]].forEach(([w, hot], i) => { const ee = rv(8.85 + i * 0.12, 0.45); if (i === 3 && cx + 200 > x + GRID.w4 + 20) { /* wrap */ }
    const lineBreak = i === 3; const xx = lineBreak ? x : cx, yy = lineBreak ? y + size * 0.98 : y;
    const ww = txt(w, xx, yy + 8 * (1 - ee), { f, spacing: sp, color: hot ? PP.orange : '#EEF3FA', alpha: ee }); if (hot) { ctx.save(); ctx.globalAlpha = ee * 0.35; ctx.shadowColor = PP.orange; ctx.shadowBlur = 24; ctx.font = f; ctx.letterSpacing = sp + 'px'; ctx.fillStyle = PP.orange; ctx.fillText(w, xx, yy); ctx.restore(); }
    cx += ww + size * 0.24; });
  a = rv(9.0, 0.6); const mh = 46, mw = mh * mark.naturalWidth / mark.naturalHeight; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(mark, W - GRID.m - mw, 52, mw, mh); ctx.restore(); }
let grainPat = null;
function grain(t) { if (!grainPat) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), id = x.createImageData(256, 256); let r = 17;
    for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = r % 256; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 10; } x.putImageData(id, 0, 0); grainPat = ctx.createPattern(c, 'repeat'); }
  const o = Math.floor(t * 30) * 37 % 256; ctx.save(); ctx.translate(-o, -(o * 3 % 256)); ctx.fillStyle = grainPat; ctx.fillRect(o, o * 3 % 256, W, H); ctx.restore(); }

// ---------------- render: jittered sub-frame AA (as y09/full.js) ----------------
const JIT = [[0, 0], [0.5, 0.25], [-0.25, 0.5], [0.25, -0.5]];
window.renderAt = (t) => {
  t = Math.max(0, Math.min(10, +t || 0)); sceneAt(t);
  for (let i = 0; i < JIT.length; i++) { setCam(CAM, JIT[i][0], JIT[i][1]); const img = S.render(); axc.globalAlpha = 1 / (i + 1); axc.drawImage(img, 0, 0); }
  axc.globalAlpha = 1; setCam(CAM);
  ctx.globalAlpha = 1; ctx.drawImage(acc, 0, 0);
  atmosphere(t); labels(t); chrome(t); letterbox(t); grain(t);
};
window.READY = true; window.GPU = S.gpu;
