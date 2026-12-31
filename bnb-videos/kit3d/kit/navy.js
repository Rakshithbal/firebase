// Navy studio palette for the warm-tile Y videos (Y11+): the colours of M01 (buildline/palettes.js, palette "B · Navy studio").
// Default ON; add ?pal=warm to the page URL to get the original warm tile look back.
// 1) remaps the warm 2D overlay colours (dark-brown glass cards, peach kickers, brown chips, vignette, caption band, end card) on every canvas;
// 2) re-skins the 3D stage: navy background/fog/ground, navy tile with a cool light strip, cool key + blue rim light, navy-toned neighbours.
// Cream houses, paper documents, orange accents (one idea), red mistakes and teal fixes stay as they are.
import * as THREE from 'three';

export const NAVY = { paper: '#0E2440', paper2: '#0B1D35', edge: '#091A2F', ink: '#EEF3FA', label: '#8FB3DA', orange: '#EF4B06', teal: '#2BB3A8', tile: '#15325A', tileSide: '#102A4C' };
export const navyOn = () => (new URLSearchParams(location.search).get('pal') || '').toLowerCase() !== 'warm';

const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgbaH = (h, a) => { const [r, g, b] = hex2rgb(h); return `rgba(${r},${g},${b},${a})`; };
// warm → navy colour map (exact strings used by the Y10–Y13 frameworks and chapters)
const HEX = { '#FFB37E': '#8FB3DA', '#E9DED3': '#C9D6E6', '#A8532C': '#2F5F92', '#5A2A12': '#1B4373', '#7D7770': '#4A5F7A', '#FFE3CC': '#C9DAEE', '#FFD9B8': '#C9DAEE',
  '#1FA39A': '#2BB3A8', '#2FA39A': '#2BB3A8', '#1E9C8C': '#2BB3A8', '#FFF6EC': '#EEF3FA', '#F3E3CF': '#0E2440', '#A79C92': '#8FA3BC', '#9FE3D6': '#7FDCD2', '#FF8A7A': '#FF8A7A' };
const RGBA = [[/^rgba\(74,32,12,([\d.]+)\)$/, (a) => rgbaH('#0B1D35', Math.min(1, +a + 0.04))], [/^rgba\(255,222,190,([\d.]+)\)$/, (a) => rgbaH('#8FB3DA', +a * 0.8)],
  [/^rgba\(90,40,15,([\d.]+)\)$/, (a) => rgbaH('#8FB3DA', a)], [/^rgba\(60,25,8,([\d.]+)\)$/, (a) => rgbaH('#030B18', +a * 1.3)], [/^rgba\(60,40,15,([\d.]+)\)$/, (a) => rgbaH('#030B18', +a * 1.3)],
  [/^rgba\(32,30,27,([\d.]+)\)$/, (a) => rgbaH('#06101E', Math.min(1, +a + 0.1))], [/^rgba\(40,15,5,([\d.]+)\)$/, (a) => rgbaH('#02060E', a)], [/^rgba\(0,40,45,([\d.]+)\)$/, (a) => rgbaH('#02060E', a)]];
function installRemap() {
  if (window.__navyRemap) return; window.__navyRemap = true;
  const map = (v) => { if (typeof v !== 'string') return v; const s = v.replace(/\s+/g, ''); const u = s.toUpperCase(); if (HEX[u]) return HEX[u];
    for (const [re, f] of RGBA) { const m = s.match(re); if (m) return f(m[1]); } return v; };
  const cs = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, c) { return cs.call(this, o, map(c)); };
  for (const k of ['fillStyle', 'strokeStyle', 'shadowColor']) { const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k);
    Object.defineProperty(CanvasRenderingContext2D.prototype, k, { configurable: true, get: d.get, set(v) { d.set.call(this, map(v)); } }); }
}
// call FIRST (before any canvas texture is drawn) so documents/labels drawn later pick up the remap too
export function navyEarly() { if (navyOn()) installRemap(); return navyOn(); }

export function applyNavy({ stage, tileRoot, city, garden, monoSkin }) {
  if (!navyOn()) return false;
  installRemap();
  const bg = new THREE.Color(NAVY.paper); stage.scene.background = bg; stage.scene.fog.color = new THREE.Color(NAVY.paper); stage.ground.material.color.set(NAVY.edge);
  stage.hemi.color.set('#C9DAEE'); stage.hemi.groundColor.set('#14304F'); stage.hemi.intensity = 1.05; stage.sun.color.set('#FFF4E6'); stage.sun.intensity = 2.7;
  stage.gl.toneMappingExposure = 1.0; stage.scene.environmentIntensity = 0.12;
  if (!stage.__rim) { const rim = new THREE.DirectionalLight('#9CC4F0', 1.6); rim.position.set(40, 30, -60); stage.scene.add(rim, rim.target); stage.__rim = rim; }
  // tile + its light strip
  tileRoot.traverse((o) => { if (!o.isMesh) return; const m = o.material;
    if (m && m.color && m.color.getHexString().toUpperCase() === 'F2B88A') { m.color.set(NAVY.tile); m.roughness = 0.55; }
    if (m && m.vertexColors && o.geometry.attributes.color) { const pos = o.geometry.attributes.position, col = o.geometry.attributes.color; const c1 = new THREE.Color('#9CC4F0'), c2 = new THREE.Color('#2BB3A8');
      let w = 1; pos.array.forEach(() => {}); let minX = Infinity, maxX = -Infinity; for (let k = 0; k < pos.count; k++) { minX = Math.min(minX, pos.getX(k)); maxX = Math.max(maxX, pos.getX(k)); } w = maxX - minX || 1;
      for (let k = 0; k < pos.count; k++) { const c = c1.clone().lerp(c2, (pos.getX(k) - minX) / w); col.setXYZ(k, c.r, c.g, c.b); } col.needsUpdate = true; } });
  // neighbours and garden: navy-toned blocks, muted green
  if (monoSkin) { monoSkin(city.group, { dark: '#0D2342', light: '#3C5C84', mint: '#4E7A60' }); monoSkin(garden.group, { dark: '#16345A', light: '#4F6F96', mint: '#5E8A50' }); }
  return true;
}
