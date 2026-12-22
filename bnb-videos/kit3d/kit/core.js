// BNB 3D kit · core: renderer, studio stage, golden-hour lights, materials, post-processing, camera rig.
// World units are feet. Plan coords (x across the plot front, y toward the back) map to three as X = x - cx, Z = cy - y, Y up.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const BRAND = { orange: '#EF4B06', ink: '#2B2A28', soft: '#7A7064', bg: '#EFE2CC', paper: '#F6EFE3', teal: '#0E6B70' };
// looks: 'golden' (v1 soft cream) and 'vivid' (deeper cream→terracotta, stronger contrast, glowing orange, teal second accent)
export const LOOK = { name: 'golden' };

// ---------- deterministic random ----------
export function rng(seed = 7) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

// ---------- materials (canvas textures, no external files) ----------
function texCanvas(draw, w = 512, h = 512) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const TEX = {
  wood(base = '#CFA77C', seed = 7) { const r = rng(seed); return texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) { const y = row * 32; for (let k = -(row * 97 % 160); k < w; k += 160 + (row % 3) * 30) {
      x.fillStyle = `rgba(${r() > .5 ? '255,240,220' : '90,55,25'},${0.04 + r() * 0.07})`; x.fillRect(k, y, 160, 32); x.strokeStyle = 'rgba(80,50,25,0.25)'; x.strokeRect(k + 0.5, y + 0.5, 160, 32); }
      for (let g = 0; g < 30; g++) { x.strokeStyle = 'rgba(90,60,30,0.06)'; x.beginPath(); x.moveTo(0, y + r() * 32); x.lineTo(w, y + r() * 32); x.stroke(); } } }); },
  tile(base = '#E7E1D6', seed = 3) { const r = rng(seed); return texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(255,255,255,${r() * 0.08})`; x.fillRect(i * 64, j * 64, 64, 64); }
    x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); },
  grass(seed = 5) { const r = rng(seed); return texCanvas((x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#A9C08A'); g.addColorStop(1, '#93AD74'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { x.fillStyle = r() > .5 ? 'rgba(70,100,45,0.18)' : 'rgba(210,230,170,0.16)'; x.fillRect(r() * w, r() * h, 2, 3); } }, 1024, 1024); },
  concrete(base = '#C9C4BB', seed = 9) { const r = rng(seed); return texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 6000; i++) { x.fillStyle = r() > .5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)'; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } }); },
  brick(seed = 11) { const r = rng(seed); return texCanvas((x, w, h) => { x.fillStyle = '#D9D2C6'; x.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) for (let k = (row % 2) * -32; k < w; k += 64) { x.fillStyle = `hsl(${14 + r() * 8},${40 + r() * 15}%,${42 + r() * 10}%)`; x.fillRect(k + 2, row * 32 + 2, 60, 28); } }); },
  plaster(base = '#F7F3EC', seed = 13) { const r = rng(seed); return texCanvas((x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) { x.fillStyle = r() > .5 ? 'rgba(120,100,70,0.025)' : 'rgba(255,255,255,0.05)'; x.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); } }); },
};
export function mat(kind, opt = {}) {
  const std = (c, r = 0.85, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, extra));
  switch (kind) {
    case 'wood': return std('#FFFFFF', 0.55, { map: TEX.wood(opt.color, opt.seed) });
    case 'tile': return std('#FFFFFF', 0.35, { map: TEX.tile(opt.color, opt.seed) });
    case 'grass': return std('#FFFFFF', 0.95, { map: TEX.grass(opt.seed) });
    case 'concrete': return std('#FFFFFF', 0.9, { map: TEX.concrete(opt.color, opt.seed) });
    case 'brick': return std('#FFFFFF', 0.9, { map: TEX.brick(opt.seed) });
    case 'plaster': return std('#FFFFFF', 0.92, { map: TEX.plaster(opt.color, opt.seed) });
    case 'glass': return new THREE.MeshStandardMaterial({ color: '#9CC6E6', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.72, envMapIntensity: 1.6 });
    case 'fabric': return std(opt.color || '#8A969A', 0.98);
    case 'metal': return std(opt.color || '#3D3A36', 0.35, { metalness: 0.6 });
    case 'accent': { const g = opt.glow ?? (LOOK.name === 'vivid' ? 0.28 : 0); return std(LOOK.name === 'vivid' ? '#F2500A' : BRAND.orange, 0.45, g ? { emissive: new THREE.Color(BRAND.orange), emissiveIntensity: g } : {}); }
    case 'teal': return std(BRAND.teal, 0.35, { metalness: 0.15, emissive: new THREE.Color(BRAND.teal), emissiveIntensity: 0.12 });
    default: return std(opt.color || '#EEE8DE', opt.rough ?? 0.85, opt.extra || {});
  }
}
// repeat a material's map to world size (feet per tile ≈ 8)
export function fitMap(m, w, d, ft = 8) { if (m.map) { m.map = m.map.clone(); m.map.repeat.set(w / ft, d / ft); m.map.needsUpdate = true; } return m; }

// ---------- stage ----------
export function createStage({ width = 1920, height = 1080, look = 'vivid', dof = true, ao = true } = {}) {
  const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  gl.setPixelRatio(1); gl.setSize(width, height); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = look === 'vivid' ? 0.9 : look === 'teal' ? 0.92 : look === 'sand' ? 0.95 : 0.95; gl.outputColorSpace = THREE.SRGBColorSpace;
  gl.domElement.style.cssText = 'position:absolute;left:-99999px'; document.body.appendChild(gl.domElement);
  const glc = gl.getContext(), dbg = glc.getExtension('WEBGL_debug_renderer_info'); const gpu = dbg ? glc.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown';

  LOOK.name = look; const vivid = look === 'vivid';
  const scene = new THREE.Scene(); const BG = new THREE.Color(vivid ? '#E9CFAE' : look === 'golden' ? '#EFE2CC' : '#EEF0F2');
  let _vbg = null; const vividBG = () => { if (_vbg) return _vbg; const c = document.createElement('canvas'); c.width = 16; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#F5E6CF'); g.addColorStop(0.55, '#E8C59B'); g.addColorStop(1, '#CF8F60'); x.fillStyle = g; x.fillRect(0, 0, 16, 512); _vbg = new THREE.CanvasTexture(c); _vbg.colorSpace = THREE.SRGBColorSpace; return _vbg; };
  const sand = look === 'sand'; const teal = look === 'teal' || sand; let _tbg = null; const tealBG = () => { if (_tbg) return _tbg; const c = document.createElement('canvas'); c.width = 16; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
    if (sand) { g.addColorStop(0, '#F6D3AE'); g.addColorStop(0.6, '#EDB284'); g.addColorStop(1, '#DC9461'); } else { g.addColorStop(0, '#1F98A2'); g.addColorStop(0.6, '#117A84'); g.addColorStop(1, '#0A5962'); } x.fillStyle = g; x.fillRect(0, 0, 16, 512); _tbg = new THREE.CanvasTexture(c); _tbg.colorSpace = THREE.SRGBColorSpace; return _tbg; };
  if (vivid) scene.background = vividBG();
  else if (teal) scene.background = tealBG();
  else scene.background = BG;
  scene.fog = new THREE.Fog(sand ? new THREE.Color('#EDB488') : teal ? new THREE.Color('#17858F') : BG, teal ? 520 : 420, teal ? 1300 : 900);
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = look === 'teal' ? 0.5 : 0.35;
  const camera = new THREE.PerspectiveCamera(16, width / height, 20, 2000);
  const hemi = sand ? new THREE.HemisphereLight('#FFF3E4', '#8A4A2A', 1.05) : teal ? new THREE.HemisphereLight('#DFFBFF', '#08434B', 1.0) : new THREE.HemisphereLight(look === 'golden' || vivid ? '#FFF4E2' : '#F4F7FA', vivid ? '#A9774F' : '#B9A184', vivid ? 0.85 : 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(sand ? '#FFE6C8' : teal ? '#FFF4E8' : vivid ? '#FFD49A' : look === 'golden' ? '#FFE0B0' : '#FFF6EA', teal ? 2.9 : vivid ? 4.4 : 3.6); sun.position.set(-38, 52, 40);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 170 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = teal ? 14 : 6; scene.add(sun, sun.target);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshStandardMaterial({ color: sand ? '#E3A270' : teal ? '#0F6F79' : vivid ? '#E2BE93' : look === 'golden' ? '#EADBC2' : '#E3E6E8', roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.25; ground.receiveShadow = true; scene.add(ground);

  const composer = new EffectComposer(gl, new THREE.WebGLRenderTarget(width, height, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  let aoPass = null; if (ao) { aoPass = new GTAOPass(scene, camera, width, height); aoPass.updateGtaoMaterial({ radius: 2.2, distanceExponent: 1.4, thickness: 2, scale: 1.2, samples: 12 });
    aoPass.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); aoPass.blendIntensity = vivid ? 1.0 : 0.9; composer.addPass(aoPass); }
  const aoBase = aoPass ? aoPass.blendIntensity : 0;
  // AO is gated off on an empty plot (it shows a dark streak on the bare grass slab); scenes fade it in once walls rise
  const aoGate = { v: 1 }; const setAO = (v) => (aoGate.v = Math.max(0, Math.min(1, v)));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(width / 2, height / 2), 0.2, 0.5, 0.92));
  let tilt = null; if (dof) { const h = new ShaderPass(HorizontalTiltShiftShader), v = new ShaderPass(VerticalTiltShiftShader);
    h.uniforms.h.value = 0.8 / width; v.uniforms.v.value = 0.8 / height; h.uniforms.r.value = v.uniforms.r.value = 0.52; composer.addPass(h); composer.addPass(v); tilt = { h, v }; }
  composer.addPass(new OutputPass());

  // camera rig: s = px per foot at the target, yaw/pitch in the same convention as the 2D engine, tx/ty = screen pos of target
  const rig = { target: new THREE.Vector3(0, 0, 0) };
  function setCam(c) { if (camera.fov !== 16 || camera.near !== 20) { camera.fov = 16; camera.near = 20; } const el = Math.PI / 2 - c.pitch, d = height / (c.s * 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const dx = -Math.sin(c.yaw), dz = Math.cos(c.yaw), tg = c.target || rig.target;
    camera.position.set(tg.x + d * Math.cos(el) * dx, tg.y + d * Math.sin(el), tg.z + d * Math.cos(el) * dz); camera.lookAt(tg);
    camera.setViewOffset(width, height, -((c.tx ?? width / 2) - width / 2), -((c.ty ?? height / 2) - height / 2), width, height); camera.updateProjectionMatrix();
    // ambient occlusion misreads flat ground when looking almost straight down: fade it in as the camera tilts
    if (aoPass) { const k = Math.max(0, Math.min(1, (c.pitch - 0.35) / 0.3)) * aoGate.v; aoPass.enabled = k > 0.02; aoPass.blendIntensity = aoBase * k; }
    if (tilt) { const r = 0.5 + ((c.ty ?? height / 2) - height / 2) / height * -1 * 0.2; tilt.h.uniforms.r.value = tilt.v.uniforms.r.value = r; } }
  // free (drone / FPV) camera: world position + look-at point, wide lens, no view offset
  function setFree({ pos, look, fov = 62, near = 0.3, tx = width / 2, ty = height / 2 }) { camera.fov = fov; camera.near = near; camera.position.copy(pos); camera.lookAt(look);
    camera.setViewOffset(width, height, -(tx - width / 2), -(ty - height / 2), width, height); camera.updateProjectionMatrix();
    if (aoPass) { aoPass.enabled = aoGate.v > 0.02; aoPass.blendIntensity = aoBase * aoGate.v; } if (tilt) tilt.h.uniforms.r.value = tilt.v.uniforms.r.value = 0.5; }
  // the rig's camera position for a pose (used to blend a free path into the rig without a jump)
  function rigPose(c) { const el = Math.PI / 2 - c.pitch, d = height / (c.s * 2 * Math.tan(THREE.MathUtils.degToRad(16 / 2))); const tg = c.target || rig.target;
    return new THREE.Vector3(tg.x + d * Math.cos(el) * -Math.sin(c.yaw), tg.y + d * Math.sin(el), tg.z + d * Math.cos(el) * Math.cos(c.yaw)); }
  // screen projection of a world point
  const project = (v) => { const p = v.clone().project(camera); return [(p.x + 1) * width / 2, (1 - p.y) * height / 2]; };
  // re-apply a look's colours (used after a topic skin such as the Vaastu heritage look)
  function applyLook(name = LOOK.name) { const v = name === 'vivid'; if (v) scene.background = vividBG(); else scene.background = new THREE.Color('#EFE2CC'); scene.fog.color = new THREE.Color(v ? '#E9CFAE' : '#EFE2CC');
    ground.material.color.set(v ? '#E2BE93' : '#EADBC2'); sun.color.set(v ? '#FFD49A' : '#FFE0B0'); sun.intensity = v ? 4.4 : 3.6; hemi.color.set('#FFF4E2'); hemi.groundColor.set(v ? '#A9774F' : '#B9A184'); hemi.intensity = v ? 0.85 : 1.25; }
  function render() { composer.render(); return gl.domElement; }
  return { THREE, gl, gpu, scene, camera, sun, hemi, ground, composer, setCam, setFree, rigPose, project, render, applyLook, setAO, width, height };
}

// ---------- keyframed camera ----------
// keys: [{t, s, yaw, pitch, tx, ty, target?}] — eased between consecutive keys; extra fields are lerped too.
export function camTrack(keys, ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)) {
  return (t) => { if (t <= keys[0].t) return keys[0]; if (t >= keys[keys.length - 1].t) return keys[keys.length - 1];
    let i = 0; while (i < keys.length - 2 && t > keys[i + 1].t) i++; const a = keys[i], b = keys[i + 1], u = ease((t - a.t) / Math.max(1e-6, b.t - a.t)), o = {};
    for (const k in b) { if (k === 't') continue; if (k === 'target') { o.target = a.target && b.target ? a.target.clone().lerp(b.target, u) : b.target; continue; } o[k] = (a[k] ?? b[k]) + ((b[k] - (a[k] ?? b[k])) * u); }
    return o; };
}

// ---------- smooth camera spline ----------
// Monotone cubic (Fritsch–Carlson) per field over non-uniform key times: the camera glides through keys without stopping
// and without overshoot. keys: [{t, s, yaw, pitch, tx, ty}] (all numeric fields interpolated).
export function camSpline(keys) {
  const fields = Object.keys(keys[0]).filter((k) => k !== 't' && typeof keys[0][k] === 'number'), n = keys.length, ts = keys.map((k) => k.t);
  const tan = {}; fields.forEach((f) => { const y = keys.map((k) => k[f]), d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / Math.max(1e-6, ts[i + 1] - ts[i]));
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b; if (h > 9) { const s = 3 / Math.sqrt(h); m[i] = s * a * d[i]; m[i + 1] = s * b * d[i]; } }
    tan[f] = m; });
  return (t) => { if (t <= ts[0]) return { ...keys[0] }; if (t >= ts[n - 1]) return { ...keys[n - 1] }; let i = 0; while (i < n - 2 && t > ts[i + 1]) i++;
    const h = ts[i + 1] - ts[i], u = (t - ts[i]) / h, u2 = u * u, u3 = u2 * u, o = {};
    fields.forEach((f) => { const y0 = keys[i][f], y1 = keys[i + 1][f], m0 = tan[f][i] * h, m1 = tan[f][i + 1] * h;
      o[f] = (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * y1 + (u3 - u2) * m1; }); return o; };
}

// ---------- one-colour world: re-tint every material of a group into a single hue, keeping orange accents ----------
// shades are picked from each material's own brightness, so light walls stay light and dark furniture stays dark.
export function monoSkin(root, { dark = '#073F47', light = '#55C0C6', mint = '#2FB3A6', glass = '#BDF2F2' } = {}) {
  const D = new THREE.Color(dark), Lc = new THREE.Color(light), Mc = new THREE.Color(mint), seen = new Set();
  const avg = (m) => { if (!m.map || !m.map.image) return m.color.clone(); const c = document.createElement('canvas'); c.width = c.height = 8; const x = c.getContext('2d'); x.drawImage(m.map.image, 0, 0, 8, 8);
    const d = x.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } const n = d.length / 4;
    return new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace).multiply(m.color); };
  root.traverse((o) => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (!m || seen.has(m)) return; seen.add(m);
    if (m.transparent) { m.color.set(glass); m.opacity = Math.min(m.opacity, 0.55); return; }
    const c = avg(m), hsl = {}; c.getHSL(hsl, THREE.SRGBColorSpace);
    if (hsl.h * 360 > 4 && hsl.h * 360 < 34 && hsl.s > 0.62 && hsl.l > 0.3 && hsl.l < 0.66) { m.color.set(BRAND.orange); m.map = null; m.roughness = 0.45; m.needsUpdate = true; return; }   // accent stays orange
    const green = hsl.h * 360 > 60 && hsl.h * 360 < 160 && hsl.s > 0.15; const L = Math.pow(Math.min(1, hsl.l * 1.08), 0.85);
    m.color.copy(green ? Mc.clone().lerp(D, 0.35 * (1 - L)) : D.clone().lerp(Lc, L)); m.map = null; m.roughness = 0.55; m.metalness = 0; m.needsUpdate = true; }); });
}
