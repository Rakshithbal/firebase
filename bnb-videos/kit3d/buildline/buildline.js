// BNB Build Line kit · one long white drafting table, a printed build line, a matte white scale model.
// Spec: youtube/BNB_BuildLine_style.md. Verbs: hold · snap · travel · explode · cut · turn · unfold · stack · print.
// World units: model units (the house model is ~6–9 units wide). The table runs along +X; the printed track is at z = 0;
// station i sits at x = X(i) = (i − 1) · spacing. Y is up; the table top is y = 0.
// Self-contained: does not touch kit/core.js (only the stage pattern — composer + GTAO — is copied from it).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export { THREE };
export const PAL = { paper: '#F2EFE9', model: '#F7F6F3', warm: '#CFCBC3', section: '#A9A49C', ink: '#141414', orange: '#EF4B06', red: '#D93A2B', teal: '#1F8A8A' };
export const FONT = { sans: 'Inter', mono: 'Plex' };

// ---------- small maths ----------
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = (x) => 1 - Math.pow(1 - clamp01(x), 3);
export function rng(seed = 7) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const D2R = Math.PI / 180;

// ---------- stage: paper studio, soft key, big soft shadows (VSM), GTAO ----------
export function createStage({ width = 1920, height = 1080 } = {}) {
  const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(1); gl.setSize(width, height);
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.VSMShadowMap;
  gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1.0; gl.outputColorSpace = THREE.SRGBColorSpace; gl.localClippingEnabled = true;
  gl.domElement.style.cssText = 'position:absolute;left:-99999px'; document.body.appendChild(gl.domElement);
  const glc = gl.getContext(), dbg = glc.getExtension('WEBGL_debug_renderer_info'); const gpu = dbg ? glc.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown';

  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.paper); scene.fog = new THREE.Fog(PAL.paper, 80, 300);
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.28;
  const hemi = new THREE.HemisphereLight('#FFFDF9', '#E4DED3', 2.0); scene.add(hemi);
  const key = new THREE.DirectionalLight('#FFF9F0', 1.8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 16; key.shadow.blurSamples = 24; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#F3F5F8', 0.35); scene.add(fill, fill.target);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({ color: '#E9E5DE', roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -6; floor.receiveShadow = true; scene.add(floor);

  const camera = new THREE.PerspectiveCamera(30, width / height, 0.5, 3000);
  const composer = new EffectComposer(gl, new THREE.WebGLRenderTarget(width, height, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, width, height);
  ao.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.5, thickness: 1.0, scale: 1.0, samples: 16 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 }); ao.blendIntensity = 0.95; composer.addPass(ao);
  composer.addPass(new OutputPass());

  const content = new THREE.Group(); scene.add(content);
  const KEYDIR = V(-0.55, 1, 0.42).normalize();
  // light rig follows the subject: shadow box centred on `center`, half-size `extent`
  function light({ center = V(0, 0, 0), extent = 10, keyDir = KEYDIR, keyI = 1.8, hemiI = 2.0, aoRadius = 0.9, softness = 16 } = {}) {
    key.target.position.copy(center); key.position.copy(center).addScaledVector(keyDir, 120); key.intensity = keyI; hemi.intensity = hemiI;
    const c = key.shadow.camera; Object.assign(c, { left: -extent, right: extent, top: extent, bottom: -extent, near: 1, far: 260 }); c.updateProjectionMatrix();
    key.shadow.radius = softness; fill.target.position.copy(center); fill.position.copy(center).add(V(60, 30, 40));
    ao.updateGtaoMaterial({ radius: aoRadius });
  }
  // camera: orbit around target (yaw 0 = from +Z, positive yaw = camera moves to +X), pitch = elevation, screen position of target tx/ty
  function setCam({ target = V(0, 0, 0), yaw = 0, pitch = 25, dist = 30, fov = 30, tx = width / 2, ty = height / 2 }) {
    const el = pitch * D2R, az = yaw * D2R; camera.fov = fov;
    camera.position.set(target.x + dist * Math.cos(el) * Math.sin(az), target.y + dist * Math.sin(el), target.z + dist * Math.cos(el) * Math.cos(az));
    camera.lookAt(target); camera.setViewOffset(width, height, -(tx - width / 2), -(ty - height / 2), width, height); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  }
  const project = (v) => { const p = v.clone().project(camera); return [(p.x + 1) * width / 2, (1 - p.y) * height / 2]; };
  function clear() { while (content.children.length) content.remove(content.children[0]); }
  function fog(near, far) { scene.fog.near = near; scene.fog.far = far; }
  function render() { composer.render(); return gl.domElement; }
  return { THREE, gl, gpu, scene, camera, key, hemi, fill, floor, ao, composer, content, light, setCam, project, clear, fog, render, width, height };
}

// ---------- textures ----------
function canvasTex(w, h, draw, { repeat = false, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// 45° hatch, seamless: one tile = `period` world units (see worldUV)
export function hatchTex(bg = PAL.section, line = 'rgba(20,20,20,0.42)', n = 6, lw = 3) {
  return canvasTex(256, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = lw; const s = w / n;
    for (let i = -n; i <= 2 * n; i++) { x.beginPath(); x.moveTo(i * s, h); x.lineTo(i * s + h, 0); x.stroke(); } }, { repeat: true });
}
// earth in section: warm stipple + small grains
export function soilTex(seed = 3) {
  const r = rng(seed); return canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#DAD4C9'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(20,20,20,${0.12 + r() * 0.16})`; x.beginPath(); x.arc(r() * w, r() * h, 0.8 + r() * 1.6, 0, 7); x.fill(); }
    for (let i = 0; i < 60; i++) { const cx = r() * w, cy = r() * h, s = 5 + r() * 7; x.strokeStyle = 'rgba(20,20,20,0.28)'; x.lineWidth = 1.4; x.beginPath();
      x.moveTo(cx, cy - s); x.lineTo(cx + s, cy + s * 0.6); x.lineTo(cx - s, cy + s * 0.6); x.closePath(); x.stroke(); } }, { repeat: true });
}
// the paper table top: Swiss grid in ink at ~6%; one tile = 4×4 cells
function gridTex() {
  return canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = PAL.paper; x.fillRect(0, 0, w, h); const c = w / 4;
    x.strokeStyle = 'rgba(20,20,20,0.035)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(i * c + 1, 0); x.lineTo(i * c + 1, h); x.stroke(); x.beginPath(); x.moveTo(0, i * c + 1); x.lineTo(w, i * c + 1); x.stroke(); }
    x.strokeStyle = 'rgba(20,20,20,0.06)'; x.lineWidth = 3; x.beginPath(); x.moveTo(1.5, 0); x.lineTo(1.5, h); x.moveTo(0, 1.5); x.lineTo(w, 1.5); x.stroke(); }, { repeat: true });
}
// UVs in world units so hatches line up across neighbouring boxes (box centred at `c`)
export function worldUV(g, c = V(0, 0, 0), period = 1) {
  const pos = g.attributes.position, uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + c.x, y = pos.getY(i) + c.y, z = pos.getZ(i) + c.z, ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ax > 0.5) uv.setXY(i, z / period, y / period); else if (ay > 0.5) uv.setXY(i, x / period, z / period); else uv.setXY(i, x / period, y / period); }
  uv.needsUpdate = true; return g;
}

// ---------- materials ----------
const std = (color, roughness = 0.85, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness, metalness: 0 }, extra));
export const M = {
  paper: std(PAL.paper, 0.95), edge: std('#E7E3DB', 0.95),
  model: std(PAL.model, 0.72), warm: std(PAL.warm, 0.85), core: std('#D9D5CD', 0.9),
  orange: std(PAL.orange, 0.5), ink: std(PAL.ink, 0.7), grey: std('#8C877F', 0.8),
  tree: std('#F1EEE8', 0.9, { flatShading: true }), treeWarm: std('#E3DED5', 0.9, { flatShading: true }), trunk: std(PAL.warm, 0.9),
};
export function initMaterials() {   // textures need a document; call once after fonts load
  M.section = std('#FFFFFF', 0.9, { map: hatchTex() });
  M.sectionLight = std('#FFFFFF', 0.9, { map: hatchTex('#C2BDB4', 'rgba(20,20,20,0.30)', 4, 2.5) });
  M.soil = std('#FFFFFF', 1, { map: soilTex() });
  M.top = std('#FFFFFF', 0.95, { map: gridTex() });
}

// ---------- geometry helpers ----------
const GEO = new Map();
function rbox(w, h, d, r) { const k = [w, h, d, r].map((v) => v.toFixed(3)).join(); if (!GEO.has(k)) GEO.set(k, new RoundedBoxGeometry(w, h, d, 2, r)); return GEO.get(k); }
const shade = (m) => { m.castShadow = m.receiveShadow = true; return m; };
// crisp, slightly bevelled block, positioned by its centre
export function block(w, h, d, mat = M.model, { r = null, at = null } = {}) {
  const rr = r ?? Math.min(0.035, Math.min(w, h, d) * 0.12); const me = shade(new THREE.Mesh(rbox(w, h, d, rr), mat)); if (at) me.position.copy(at); return me;
}
// block spanning min..max (handy for building parts)
export function span(x0, x1, y0, y1, z0, z1, mat = M.model, r) { return block(x1 - x0, y1 - y0, z1 - z0, mat, { r, at: V((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2) }); }

// printed things on the table (ink on paper): flat, receive shadows, never cast
function printMat(color = PAL.ink, opacity = 1) { return new THREE.MeshStandardMaterial({ color, roughness: 0.9, transparent: opacity < 1, opacity, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); }
export function printLine(x0, z0, x1, z1, w = 0.03, color = PAL.ink, opacity = 1, y = 0.002) {
  const len = Math.hypot(x1 - x0, z1 - z0); const me = new THREE.Mesh(new THREE.PlaneGeometry(len, w), printMat(color, opacity));
  me.rotation.order = 'YXZ'; me.rotation.y = -Math.atan2(z1 - z0, x1 - x0); me.rotation.x = -Math.PI / 2; me.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); me.receiveShadow = true; return me;
}
// a canvas printed flat on the table (chart, label, drawing). up: 'back' (text up = −Z) or 'far' (text up = +X)
export function printPlane(w, h, draw, { px = 200, up = 'back', y = 0.003 } = {}) {
  const tex = canvasTex(Math.round(w * px), Math.round(h * px), draw);
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, depthWrite: false }));
  me.rotation.order = 'YXZ'; me.rotation.x = -Math.PI / 2; me.rotation.y = up === 'far' ? -Math.PI / 2 : 0; me.position.y = y; me.receiveShadow = true; return me;
}
export function printText(text, { size = 0.5, weight = 600, font = FONT.mono, color = PAL.ink, spacing = 0.12, up = 'back', align = 'center' } = {}) {
  const px = 220, fs = size * px; const mc = document.createElement('canvas').getContext('2d'); mc.font = `${weight} ${fs}px ${font}`; mc.letterSpacing = `${spacing * fs}px`;
  const w = (mc.measureText(text).width + fs * 0.6) / px, h = size * 1.5;
  const me = printPlane(w, h, (x, W, H) => { x.font = `${weight} ${fs}px ${font}`; x.letterSpacing = `${spacing * fs}px`; x.fillStyle = color; x.textBaseline = 'middle';
    x.textAlign = align === 'left' ? 'left' : 'center'; x.fillText(text, align === 'left' ? fs * 0.3 : W / 2, H / 2 + fs * 0.04); }, { px, up });
  me.userData.w = w; me.userData.h = h; return me;
}

// ---------- the table: paper slab, grid, build-line track, station ticks + numbers on the edge ----------
export function buildTable({ from = 1, to = 45, range = null, spacing = 4, width = 16, thick = 0.8, before = 8, after = 8, edge = 1, numberUp = 'back', active = null, chevrons = true } = {}) {
  const g = new THREE.Group(); const X = (i) => (i - from) * spacing; const [a, b] = range || [from, to];
  const x0 = X(a) - before, x1 = X(b) + after, L = x1 - x0;
  const top = M.top.clone(); top.map = M.top.map.clone(); top.map.repeat.set(L / 4, width / 4); top.map.offset.set(x0 / 4, 0); top.map.needsUpdate = true;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(L, thick, width), [M.edge, M.edge, top, M.edge, M.edge, M.edge]); slab.position.set((x0 + x1) / 2, -thick / 2, 0); slab.receiveShadow = true; g.add(slab);
  // track: two hairline rails + centre dash, station ticks across, chevrons between stations
  const tx0 = Math.max(x0, X(from) - 1.5), tx1 = Math.min(x1, X(to) + 1.5);
  g.add(printLine(tx0, -0.42, tx1, -0.42, 0.035), printLine(tx0, 0.42, tx1, 0.42, 0.035));
  for (let i = Math.max(from, a); i <= Math.min(to, b); i++) {
    const x = X(i), on = i === active;
    g.add(printLine(x, -0.75, x, 0.75, on ? 0.07 : 0.04));
    const ez = edge * (width / 2), dir = -edge;   // tick from the edge inward, number beside it
    g.add(printLine(x, ez + dir * 0.25, x, ez + dir * 1.25, on ? 0.07 : 0.035));
    const t = printText(String(i).padStart(2, '0') + '/', { size: on ? 0.62 : 0.42, weight: on ? 600 : 500, up: numberUp, align: 'left', color: PAL.ink, spacing: 0.04 });
    if (numberUp === 'far') t.position.set(x + 0.15, 0.004, ez + dir * 1.9); else t.position.set(x + 0.12 + t.userData.w / 2, 0.004, ez + dir * 0.95);
    g.add(t);
    if (chevrons && i < Math.min(to, b)) { const cx = x + spacing / 2; g.add(printLine(cx - 0.18, -0.2, cx + 0.06, 0, 0.03), printLine(cx - 0.18, 0.2, cx + 0.06, 0, 0.03)); }
  }
  return { group: g, X, x0, x1, width };
}

// ---------- organic things: softly faceted low poly ----------
export function tree(seed = 1, h = 1.6, { kind = 'round', mat = M.tree } = {}) {
  const r = rng(seed * 31 + 7); const g = new THREE.Group();
  const trunk = shade(new THREE.Mesh(new THREE.CylinderGeometry(h * 0.025, h * 0.04, h * 0.45, 6), M.trunk)); trunk.position.y = h * 0.225; g.add(trunk);
  if (kind === 'cone') { const c = shade(new THREE.Mesh(new THREE.ConeGeometry(h * 0.26, h * 0.75, 7), mat)); c.position.y = h * 0.62; c.rotation.y = r() * 3; g.add(c); }
  else { const n = 1 + Math.floor(r() * 2.2); for (let k = 0; k < n; k++) { const s = h * (0.24 + r() * 0.1); const c = shade(new THREE.Mesh(new THREE.IcosahedronGeometry(s, 0), mat));
    c.position.set((r() - 0.5) * h * 0.25, h * (0.62 + k * 0.16), (r() - 0.5) * h * 0.25); c.rotation.set(r() * 3, r() * 3, r() * 3); c.scale.set(1, 1.12, 1); g.add(c); } }
  return g;
}
export function rock(seed = 1, s = 0.3, mat = M.treeWarm) { const r = rng(seed); const m = shade(new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), mat)); m.scale.set(1, 0.55 + r() * 0.2, 0.8 + r() * 0.3); m.rotation.y = r() * 3; m.position.y = s * 0.35; return m; }

// ---------- the white house model ----------
// wall along local X from −len/2..len/2, thickness t (centred on z = 0), height h, with openings [{x0, x1, y0, y1}]
export function wallWithOpenings(len, h, t, openings = [], mat = M.model) {
  const g = new THREE.Group(); const ops = openings.slice().sort((a, b) => a.x0 - b.x0); let x = -len / 2;
  for (const o of ops) { if (o.x0 > x) g.add(span(x, o.x0, 0, h, -t / 2, t / 2, mat, 0.012)); if (o.y0 > 0) g.add(span(o.x0, o.x1, 0, o.y0, -t / 2, t / 2, mat, 0.012));
    if (o.y1 < h) g.add(span(o.x0, o.x1, o.y1, h, -t / 2, t / 2, mat, 0.012)); x = o.x1; }
  if (x < len / 2) g.add(span(x, len / 2, 0, h, -t / 2, t / 2, mat, 0.012)); return g;
}
// one storey box: four walls with openings + recessed warm core so windows read as shadowed recesses
export function storey(w, d, h, { t = 0.16, front = [], back = [], left = [], right = [], mat = M.model } = {}) {
  const g = new THREE.Group();
  const f = wallWithOpenings(w, h, t, front, mat); f.position.z = d / 2 - t / 2; g.add(f);
  const b = wallWithOpenings(w, h, t, back, mat); b.position.z = -d / 2 + t / 2; b.rotation.y = Math.PI; g.add(b);
  const l = wallWithOpenings(d - 2 * t, h, t, left, mat); l.position.x = -w / 2 + t / 2; l.rotation.y = -Math.PI / 2; g.add(l);
  const r = wallWithOpenings(d - 2 * t, h, t, right, mat); r.position.x = w / 2 - t / 2; r.rotation.y = Math.PI / 2; g.add(r);
  const core = block(w - 2 * t - 0.02, h - 0.02, d - 2 * t - 0.02, M.core, { r: 0.01, at: V(0, h / 2, 0) }); g.add(core);
  return g;
}
const win = (c, wdt, y0 = 0.8, y1 = 1.9) => ({ x0: c - wdt / 2, x1: c + wdt / 2, y0, y1 });
export function buildHouse({ w = 6, d = 5, s = 1, door = true } = {}) {
  const g = new THREE.Group(); const H1 = 2.3, SL = 0.22, P = 0.35;
  g.add(span(-w / 2 - 0.25, w / 2 + 0.25, 0, P, -d / 2 - 0.25, d / 2 + 0.25, M.warm, 0.03));
  const gf = storey(w, d, H1, { front: [...(door ? [{ x0: -0.55, x1: 0.35, y0: 0, y1: 1.95 }] : []), win(-w * 0.3, 1.0), win(w * 0.3, 1.2)], back: [win(-1.2, 0.9), win(1.2, 0.9)], left: [win(0, 1.1)], right: [win(-0.6, 0.9), win(1.0, 0.6, 1.2, 1.9)] });
  gf.position.y = P; g.add(gf);
  g.add(span(-w / 2 - 0.3, w / 2 + 0.3, P + H1, P + H1 + SL, -d / 2 - 0.3, d / 2 + 0.3, M.model, 0.03));
  // first floor set back to the left/back, terrace in front-right with a parapet
  const w2 = w * 0.6, d2 = d * 0.72, ox = -w / 2 + w2 / 2, oz = -d / 2 + d2 / 2, y2 = P + H1 + SL;
  const ff = storey(w2, d2, 2.1, { front: [win(-0.4, 1.4)], left: [win(0, 1.0)], back: [win(0, 1.0)], right: [{ x0: -0.2, x1: 0.6, y0: 0, y1: 1.8 }] }); ff.position.set(ox, y2, oz); g.add(ff);
  g.add(span(ox - w2 / 2 - 0.25, ox + w2 / 2 + 0.25, y2 + 2.1, y2 + 2.1 + 0.18, oz - d2 / 2 - 0.25, oz + d2 / 2 + 0.25, M.model, 0.03));
  const pt = 0.1, ph = 0.55; // terrace parapet around the open part of the slab
  g.add(span(-w / 2 - 0.3, w / 2 + 0.3, y2, y2 + ph, d / 2 + 0.3 - pt, d / 2 + 0.3, M.model, 0.02));
  g.add(span(w / 2 + 0.3 - pt, w / 2 + 0.3, y2, y2 + ph, -d / 2 - 0.3, d / 2 + 0.3, M.model, 0.02));
  g.add(span(-w / 2 - 0.3, -w / 2 - 0.3 + pt, y2, y2 + ph, oz + d2 / 2, d / 2 + 0.3, M.model, 0.02));
  // roof parapet
  const ry = y2 + 2.28, rx0 = ox - w2 / 2 - 0.25, rx1 = ox + w2 / 2 + 0.25, rz0 = oz - d2 / 2 - 0.25, rz1 = oz + d2 / 2 + 0.25;
  g.add(span(rx0, rx1, ry, ry + 0.3, rz1 - 0.08, rz1, M.model, 0.02), span(rx0, rx1, ry, ry + 0.3, rz0, rz0 + 0.08, M.model, 0.02), span(rx0, rx0 + 0.08, ry, ry + 0.3, rz0, rz1, M.model, 0.02), span(rx1 - 0.08, rx1, ry, ry + 0.3, rz0, rz1, M.model, 0.02));
  // steps to the door
  if (door) { g.add(span(-0.75, 0.55, 0, 0.12, d / 2 + 0.25, d / 2 + 0.75, M.warm, 0.02), span(-0.75, 0.55, 0.12, 0.24, d / 2 + 0.25, d / 2 + 0.5, M.warm, 0.02)); }
  g.scale.setScalar(s); return g;
}

// ---------- verbs ----------
// SNAP: drop from above and click home with a short settle (no cartoon bounce). Stores the home position on first use.
export function snap(obj, u, { drop = 1.2, settle = 0.035 } = {}) {
  if (!obj.userData.home) obj.userData.home = obj.position.clone(); const h = obj.userData.home; u = clamp01(u);
  const land = 0.82; const y = u < land ? drop * (1 - easeOut(u / land)) : -settle * Math.sin(Math.PI * (u - land) / (1 - land));
  obj.position.set(h.x, h.y + y, h.z); return obj;
}
// TRAVEL: ride the printed track; s is a fractional station number
export function travel(obj, table, s, { z = 0, y = 0 } = {}) { obj.position.set(table.X(s), y, z); return obj; }
// EXPLODE: lift parts apart along one axis (index × gap × u)
export function explode(parts, { axis = 'y', gap = 0.6, u = 1, base = 0 } = {}) {
  parts.forEach((p, i) => { if (!p.userData.home) p.userData.home = p.position.clone(); p.position.copy(p.userData.home); p.position[axis] += (base + i * gap) * ease(u); }); return parts;
}
// ghost gap guides between exploded parts (thin dashed vertical lines at given xz corners)
export function ghostGuides(corners, y0, y1, { color = PAL.ink, opacity = 0.35 } = {}) {
  const g = new THREE.Group(); const m = new THREE.LineDashedMaterial({ color, dashSize: 0.08, gapSize: 0.07, transparent: true, opacity });
  corners.forEach(([x, z]) => { const geo = new THREE.BufferGeometry().setFromPoints([V(x, y0, z), V(x, y1, z)]); const l = new THREE.Line(geo, m); l.computeLineDistances(); g.add(l); }); return g;
}
// CUT: a section box. Boxes are trimmed at the plane and their cap face gets the hatched section material
// (exact cap, no stencil). Anything else in the group is clipped by a real clipping plane.
export function secBox(min, max, mat = M.model, capMat = null) { const me = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat); me.userData.aabb = { min, max, mat, capMat }; return me; }
export function cut(group, { axis = 'z', at = 0, keep = -1, capMat = null, period = 0.9 } = {}) {
  const ai = 'xyz'.indexOf(axis); const nrm = V(0, 0, 0); nrm.setComponent(ai, keep < 0 ? -1 : 1); const plane = new THREE.Plane(nrm, keep < 0 ? at : -at);
  const kill = [];
  group.traverse((o) => { if (!o.isMesh) return; const a = o.userData.aabb;
    if (!a) { const ms = Array.isArray(o.material) ? o.material : [o.material]; const cl = ms.map((m) => { const c = m.clone(); c.clippingPlanes = [plane]; c.clipShadows = true; c.side = THREE.DoubleSide; return c; }); o.material = Array.isArray(o.material) ? cl : cl[0]; return; }
    const lo = a.min.slice(), hi = a.max.slice(); let capped = false;
    if (keep < 0) { if (lo[ai] >= at) { kill.push(o); return; } if (hi[ai] >= at) { hi[ai] = at; capped = true; } }
    else { if (hi[ai] <= at) { kill.push(o); return; } if (lo[ai] <= at) { lo[ai] = at; capped = true; } }
    const w = hi[0] - lo[0], h = hi[1] - lo[1], d = hi[2] - lo[2], c = V((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2);
    o.geometry = worldUV(new THREE.BoxGeometry(w, h, d), c, period); o.position.copy(c);
    const mats = Array(6).fill(a.mat); if (capped) mats[ai * 2 + (keep < 0 ? 0 : 1)] = a.capMat || capMat || M.section; o.material = mats; o.castShadow = o.receiveShadow = true; });
  kill.forEach((o) => o.parent.remove(o)); return plane;
}
// TURN: flow lines (dashed strip along a path, optional arrow heads) and small gears
export function flowLine(points, { color = PAL.orange, width = 0.04, dash = 0.16, gap = 0.1, normal = V(0, 0, 1), arrows = 0, opacity = 1, stopBar = 0 } = {}) {
  const g = new THREE.Group(); const curve = new THREE.CatmullRomCurve3(points); const L = curve.getLength(); const m = new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, side: THREE.DoubleSide });
  const strip = (a, b) => { const p0 = curve.getPointAt(a), p1 = curve.getPointAt(b); const dir = p1.clone().sub(p0); const len = dir.length(); if (len < 1e-4) return;
    const me = new THREE.Mesh(new THREE.PlaneGeometry(len, width), m); me.position.copy(p0).add(p1).multiplyScalar(0.5);
    const xA = dir.normalize(), zA = normal.clone().normalize(), yA = zA.clone().cross(xA).normalize(); me.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); g.add(me); };
  for (let s = 0; s < L; s += dash + gap) { const a = s / L, b = Math.min(1, (s + dash) / L); const steps = 3; for (let k = 0; k < steps; k++) strip(a + (b - a) * k / steps, a + (b - a) * (k + 1) / steps); }
  for (let k = 1; k <= arrows; k++) { const u = k / (arrows + 1); const p = curve.getPointAt(u), tg = curve.getTangentAt(u); const side = normal.clone().cross(tg).normalize(); const s = width * 3.2;
    const sh = new THREE.Shape([new THREE.Vector2(0, s), new THREE.Vector2(-s * 0.8, -s * 0.5), new THREE.Vector2(s * 0.8, -s * 0.5)]); const me = new THREE.Mesh(new THREE.ShapeGeometry(sh), m);
    me.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side.clone().negate(), tg, normal.clone().normalize())); me.position.copy(p).addScaledVector(normal, 0.002); g.add(me); }
  if (stopBar) { const p = curve.getPointAt(1), tg = curve.getTangentAt(1); const side = normal.clone().cross(tg).normalize(); const me = new THREE.Mesh(new THREE.PlaneGeometry(stopBar, width * 1.2), m);
    me.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, tg, normal.clone().normalize())); me.position.copy(p); g.add(me); }
  return g;
}
export function gear({ r = 0.5, teeth = 10, thick = 0.12, hole = 0.15, mat = M.orange } = {}) {
  const s = new THREE.Shape(); const n = teeth * 4; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, k = i % 4, rr = k === 1 || k === 2 ? r : r * 0.8; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  const hp = new THREE.Path(); hp.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(hp);
  const me = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 }), mat)); return me;
}
// UNFOLD: a paper sheet hinged on the table along X at z = 0; angle 0 = lying flat toward −Z, 90 = standing up facing +Z.
// Includes the flat base card in front and a crease shadow strip along the hinge.
export function unfoldSheet({ w = 2.1, h = 3, angle = 90, draw = null, base = 1.2, px = 280 } = {}) {
  const g = new THREE.Group(); const pivot = new THREE.Group(); g.add(pivot);
  const paper = std('#FBFAF7', 0.9);
  const back = shade(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.025), paper)); back.position.set(0, h / 2, -0.013); pivot.add(back);
  if (draw) { const tex = canvasTex(Math.round(w * px), Math.round(h * px), draw); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1 }));
    face.position.set(0, h / 2, 0.0015); face.receiveShadow = true; pivot.add(face); }
  pivot.rotation.x = -(Math.PI / 2 - angle * D2R); pivot.position.y = 0.02;
  if (base > 0) { const b = shade(new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, base), paper)); b.position.set(0, 0.01, base / 2); g.add(b);
    g.add(printLine(-w / 2, 0.02, w / 2, 0.02, 0.012, PAL.ink, 0.25, 0.022)); }
  // crease shadow: soft dark gradient on the table just behind the hinge, fading with the open angle
  const cs = printPlane(w * 1.04, 0.5, (x, W, H) => { const gr = x.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, 'rgba(40,32,24,0.32)'); gr.addColorStop(1, 'rgba(40,32,24,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); }, { px: 60 });
  cs.position.set(0, 0.004, -0.25); cs.material.opacity = Math.sin(angle * D2R) * 0.9; g.add(cs);
  g.userData.pivot = pivot; g.userData.h = h; g.userData.w = w; return g;
}
// world point on an unfolded sheet face: u, v in 0..1 (v from the hinge)
export function sheetPoint(sheet, u, v, off = 0.03) { sheet.updateMatrixWorld(true); return sheet.userData.pivot.localToWorld(V((u - 0.5) * sheet.userData.w, v * sheet.userData.h, off)); }
// STACK: white blocks rising into a column (n whole blocks + optional partial `rise` for the next one landing)
export function stack({ n = 4, w = 0.9, d = 0.9, unit = 0.36, gap = 0.035, mat = M.model, landing = null } = {}) {
  const g = new THREE.Group(); for (let i = 0; i < n; i++) g.add(block(w, unit, d, mat, { r: 0.03, at: V(0, unit / 2 + i * (unit + gap), 0) }));
  if (landing != null) { const b = block(w, unit, d, mat, { r: 0.03, at: V(0, unit / 2 + n * (unit + gap), 0) }); snap(b, landing, { drop: 1.1 }); g.add(b); }
  g.userData.top = n * (unit + gap); return g;
}
// PRINT: flat chart on the table — see printPlane; drawChart helpers live with the scene that uses them.

// ---------- 2D overlay (Swiss + manual) ----------
// 12-column grid: margins 96, gutter 24 → col 122. Text block = left 4 columns.
export const GRID = { m: 96, g: 24, c: 122, col: (i) => 96 + i * (122 + 24), w4: 4 * 122 + 3 * 24 };
export function createOverlay(canvas) {
  const ctx = canvas.getContext('2d'); const W = canvas.width, H = canvas.height; const O = { ctx };
  const font = (w, s, f = FONT.sans) => `${w} ${s}px ${f}`;
  O.base = (img) => { ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
    // a breath of paper at the left so the text column always sits on calm paper
    const g = ctx.createLinearGradient(0, 0, 760, 0); g.addColorStop(0, 'rgba(242,239,233,0.55)'); g.addColorStop(0.7, 'rgba(242,239,233,0.25)'); g.addColorStop(1, 'rgba(242,239,233,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 760, H); };
  O.text = (s, x, y, { f = font(500, 16, FONT.mono), color = PAL.ink, align = 'left', spacing = 0, halo = 0, base = 'alphabetic', alpha = 1 } = {}) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.font = f; ctx.letterSpacing = spacing + 'px'; ctx.textAlign = align; ctx.textBaseline = base;
    if (halo) { ctx.lineJoin = 'round'; ctx.strokeStyle = O.halo || 'rgba(242,239,233,0.92)'; ctx.lineWidth = halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = color; ctx.fillText(s, x, y); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  O.measure = (s, f, spacing = 0) => { ctx.save(); ctx.font = f; ctx.letterSpacing = spacing + 'px'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // headline: Inter 800, tight, sentence case; *word* = orange. Greedy wrap to maxW.
  O.headline = (src, x, y, { size = 88, maxW = GRID.w4 + 20, lh = 0.98 } = {}) => {
    const f = font(800, size), sp = -size * 0.035; const words = src.split(' ').map((w) => ({ t: w.replace(/\*/g, ''), hot: /\*/.test(w) }));
    const lines = [[]]; let lw = 0; const space = O.measure(' ', f, sp);
    for (const w of words) { const ww = O.measure(w.t, f, sp); if (lines[lines.length - 1].length && lw + space + ww > maxW) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += (lw ? space : 0) + ww; }
    lines.forEach((ln, i) => { let cx = x; ln.forEach((w) => { cx += O.text(w.t, cx, y + i * size * lh, { f, spacing: sp, color: w.hot ? PAL.orange : PAL.ink }) + space; }); });
    return y + (lines.length - 1) * size * lh; };
  O.wrap = (s, x, y, maxW, f, lh, color = PAL.ink, spacing = 0) => { const words = s.split(' '); let line = '', yy = y;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (O.measure(t, f, spacing) > maxW && line) { O.text(line, x, yy, { f, color, spacing }); line = w; yy += lh; } else line = t; }
    if (line) O.text(line, x, yy, { f, color, spacing }); return yy; };
  O.hair = (x0, y0, x1, y1, a = 0.28, w = 1) => { ctx.save(); ctx.strokeStyle = `rgba(20,20,20,${a})`; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); };
  // the text column: rail, station number + segment title, headline, deck, verb line
  O.chrome = ({ rail, station, title, headline, deck, verbs, size = 88 }) => {
    const x = GRID.m; const mono = (w, s) => font(w, s, FONT.mono);
    O.text(rail, x, 78, { f: mono(500, 15), spacing: 2.6, color: 'rgba(20,20,20,0.62)' });
    const nw = O.text(station + '/', x - 4, 196, { f: mono(600, 92), spacing: -3 });
    title.split('\n').forEach((t, i) => O.text(t, x + nw + 18, 158 + i * 26, { f: mono(500, 19), spacing: 2.4 }));
    O.hair(x, 232, x + GRID.w4, 232, 0.5, 1.25);
    const yEnd = O.headline(headline, x, 232 + 30 + size * 0.82, { size });
    let y = yEnd + 62; if (deck) y = O.wrap(deck, x, y, GRID.w4 - 30, font(400, 25), 35, 'rgba(20,20,20,0.72)') + 54;
    if (verbs) { O.text('VERB', x, y, { f: mono(500, 14), spacing: 2.4, color: 'rgba(20,20,20,0.5)' }); let cx = x + 64;
      verbs.forEach((v, i) => { const lead = i === 0; const vw = O.measure(v, mono(600, 14), 2.4) + 22; ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; if (lead) { ctx.fillStyle = PAL.ink; ctx.fillRect(cx, y - 19, vw, 28); } else ctx.strokeRect(cx + 0.5, y - 18.5, vw - 1, 27); ctx.restore();
        O.text(v, cx + 11, y, { f: mono(600, 14), spacing: 2.4, color: lead ? PAL.paper : PAL.ink }); cx += vw + 10; }); }
  };
  // bottom band: hairline, FIG caption (left), station progress (right), sample caption line
  O.band = ({ fig, figText, station, total = 45, caption, hot = [] }) => {
    const y = 934; O.hair(GRID.m, y, W - GRID.m, y, 0.42, 1);
    const fw = O.text(fig, GRID.m, y + 30, { f: font(600, 15, FONT.mono), spacing: 2.2 }); O.text('·  ' + figText, GRID.m + fw + 12, y + 30, { f: font(400, 18), color: 'rgba(20,20,20,0.72)' });
    // station progress: 45 ticks, current one tall
    const x1 = W - GRID.m, tw = 7, x0 = x1 - total * tw; for (let i = 1; i <= total; i++) { const xx = x0 + (i - 1) * tw + 3; const on = i === station, done = i < station; O.hair(xx, y + (on ? 14 : 22), xx, y + 36, on ? 1 : done ? 0.55 : 0.18, on ? 2.5 : 1.25); }
    O.text(`STATION ${String(station).padStart(2, '0')} / ${total}`, x0 - 18, y + 33, { f: font(500, 14, FONT.mono), spacing: 2.2, align: 'right', color: 'rgba(20,20,20,0.65)' });
    // caption: centred, Inter 500, one or two key words in ink-bold
    const f = font(500, 34), fb = font(700, 34); const words = caption.split(' '); const sp = O.measure(' ', f); let tot = 0;
    const ws = words.map((w) => { const b = hot.includes(w.replace(/[.,]/g, '')); const ww = O.measure(w, b ? fb : f); tot += ww; return { w, b, ww }; }); tot += sp * (words.length - 1);
    let cx = W / 2 - tot / 2; ws.forEach((o) => { O.text(o.w, cx, 1030, { f: o.b ? fb : f, color: o.b ? PAL.ink : 'rgba(20,20,20,0.78)' }); cx += o.ww + sp; });
  };
  // leader label: dot at the 3D anchor, thin ink line to an elbow, Plex Mono caps. num → manual callout circle.
  O.leader = (p, to, text, { num = null, side = null, hot = false, sub = null, color = PAL.ink } = {}) => {
    const dir = side ?? (to[0] >= p[0] ? 1 : -1); ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(to[0], to[1]); ctx.lineTo(to[0] + dir * 26, to[1]); ctx.stroke();
    ctx.beginPath(); ctx.arc(p[0], p[1], 4.2, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(242,239,233,0.9)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    let tx = to[0] + dir * 36; const f = font(500, O.labelSize || 16, FONT.mono);
    if (num != null) { const cx = tx + dir * 14; ctx.save(); ctx.beginPath(); ctx.arc(cx, to[1], 14, 0, 7); if (hot) { ctx.fillStyle = PAL.orange; ctx.fill(); } else { ctx.fillStyle = PAL.paper; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke(); } ctx.restore();
      O.text(String(num), cx, to[1] + 0.5, { f: font(600, 15, FONT.mono), align: 'center', base: 'middle', color: hot ? '#FFFFFF' : PAL.ink }); tx += dir * 38; }
    O.text(text, tx, to[1] + 0.5, { f, spacing: 1.9, align: dir > 0 ? 'left' : 'right', base: 'middle', halo: 6, color });
    if (sub) O.text(sub, tx, to[1] + (O.labelSize ? O.labelSize + 8 : 22), { f: font(500, O.subSize || 12, FONT.mono), spacing: 1.6, align: dir > 0 ? 'left' : 'right', base: 'middle', halo: 5, color: 'rgba(20,20,20,0.55)' });
  };
  O.mark = (img) => { const h = 46, w = h * img.naturalWidth / img.naturalHeight; ctx.drawImage(img, W - GRID.m - w, 52, w, h); };
  O.grain = () => { if (!O._g) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), id = x.createImageData(256, 256); let r = 17;
      for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; const v = r % 256; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 9; } x.putImageData(id, 0, 0); O._g = ctx.createPattern(c, 'repeat'); }
    ctx.save(); ctx.fillStyle = O._g; ctx.fillRect(0, 0, W, H); ctx.restore(); };
  return O;
}
