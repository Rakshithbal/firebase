// BNB Build Line · colour palette switch for the *c test pages (anim34c / anim56c). Read-only use of buildline.js.
// URL: ?pal=A (sunlit model) | B (navy studio) | C (colour-coded). No / unknown pal → the original matte-white look, unchanged.
// Use (order matters):
//   const PP = setupPalette({ PAL, M });            // before createStage / initMaterials / any 2D canvas drawing
//   const S = stylizeStage(createStage(), PP); initMaterials(); const MAT = paletteMats(M, PP);
//   const createOverlay = paletteOverlay(baseCreateOverlay, PP);
// Rule kept in every palette: one BNB-orange idea per frame; red only mistakes, teal only fixes.
import * as THREE from 'three';

// Material colours are true to the material, brightened for a clean illustrated model (user note: "make them colourful,
// use appropriate colours"): clay brick vs grey AAC block, warm grey concrete, rich soil with strata + grass, blue water,
// timber brown, ceramic tile, cream paper. BNB orange #EF4B06 stays the single key idea (slight emissive glow).
export const PALETTES = {
  A: { name: 'A · Sunlit model',
    paper: '#EFD2AE', paper2: '#E6BE8F', edge: '#D2A774', grid: 'rgba(110,62,22,0.075)', gridMajor: 'rgba(110,62,22,0.13)', fog: '#ECCFA8',
    ink: '#1E1A16', label: '#1E1A16',
    model: '#FFF7E8', core: '#E2CFB0', concrete: '#A39D94', concreteLt: '#BDB7AE', brick: '#8E3B27', brickBack: '#74301F', aac: '#D3D0CA', mortar: '#CFC6B8', screed: '#B9B3AA',
    soil: '#9A6A3B', soilDark: '#6A4423', grass: '#6E9F4C', timber: '#93653A', steel: '#5A3B2E', tree: '#6F9C55', treeWarm: '#5E8A47', water: '#2F9FD8', tile: '#B8C6CE', tileLine: 'rgba(255,255,255,0.65)',
    orange: '#EF4B06', orangeGlow: 0.5, budget: ['concrete', 'water', 'timber'],
    light: { hemiSky: '#FFF3E4', hemiGround: '#C29A76', hemiI: 1.55, key: '#FFE4C2', keyI: 2.5, keyDir: [-0.78, 0.66, 0.48], fill: '#C7D8EA', fillI: 0.4, exposure: 1.0, env: 0.22,
      tableAlbedo: '#EED8BC' },
    wash: ['rgba(255,240,215,0)', 'rgba(160,96,40,0.07)'] },
  B: { name: 'B · Navy studio',
    paper: '#0E2440', paper2: '#0B1D35', edge: '#091A2F', grid: 'rgba(143,179,218,0.10)', gridMajor: 'rgba(143,179,218,0.22)', fog: '#0E2440',
    ink: '#EEF3FA', label: '#8FB3DA',
    model: '#F4EDE2', core: '#BDB3A4', concrete: '#B0AAA1', concreteLt: '#C8C3BB', brick: '#9C4630', brickBack: '#7E3826', aac: '#D8D6D1', mortar: '#D2CBBF', screed: '#BFBAB2',
    soil: '#8A5F35', soilDark: '#5C3D20', grass: '#77A957', timber: '#B07B45', steel: '#6A4434', tree: '#7DAE60', treeWarm: '#6A9A50', water: '#4FC3F7', tile: '#C3D0D8', tileLine: 'rgba(255,255,255,0.7)',
    orange: '#EF4B06', orangeGlow: 0.6, budget: ['concrete', 'water', 'timber'],
    light: { hemiSky: '#C9DAEE', hemiGround: '#14304F', hemiI: 1.0, key: '#FFF4E6', keyI: 2.4, keyDir: [-0.55, 1, 0.42], fill: '#8FB3DA', fillI: 0.25, rim: '#9CC4F0', rimI: 2.4, exposure: 1.0, env: 0.1,
      tableAlbedo: '#040E1F' },
    wash: null },
  C: { name: 'C · Colour-coded',
    paper: '#E6F0F5', paper2: '#E6F0F5', edge: '#D3E0E7', grid: 'rgba(30,70,100,0.06)', gridMajor: 'rgba(30,70,100,0.11)', fog: '#E3EDF3',
    ink: '#111111', label: '#111111',
    model: '#FFFDF7', core: '#DCD9D3', concrete: '#ABA69E', concreteLt: '#C4C0B9', brick: '#A3452E', brickBack: '#853824', aac: '#DCDBD7', mortar: '#D3CDC2', screed: '#C0BBB3',
    soil: '#B07E48', soilDark: '#7E5530', grass: '#7DBA5A', timber: '#B9824A', steel: '#5E3E30', tree: '#7DBA5A', treeWarm: '#69A64A', water: '#29B6F6', tile: '#BFD0DA', tileLine: 'rgba(255,255,255,0.8)',
    orange: '#EF4B06', orangeGlow: 0.55, budget: ['concrete', 'water', 'timber'],
    light: { hemiSky: '#FFFFFF', hemiGround: '#DCE6EC', hemiI: 1.7, key: '#FFFAF2', keyI: 1.8, keyDir: [-0.55, 1, 0.42], fill: '#F3F7FA', fillI: 0.35, exposure: 1.0, env: 0.24,
      tableAlbedo: '#E2EDF3' },
    wash: null },
};

export function palKey() { const k = (new URLSearchParams(location.search).get('pal') || '').toUpperCase(); return PALETTES[k] ? k : null; }

const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgba = (h, a) => { const [r, g, b] = hex2rgb(h); return `rgba(${r},${g},${b},${a})`; };

// Remap the kit's hard-coded ink / paper colours on every 2D canvas (overlay, printed labels, charts).
// Own textures in this file use rgba(21,21,21,…) etc. so they are never remapped.
function installRemap(P) {
  const map = (v) => {
    if (typeof v !== 'string') return v; const s = v.replace(/\s+/g, '');
    let m = s.match(/^rgba\(20,20,20,([\d.]+)\)$/); if (m) return rgba(P.ink, m[1]);
    m = s.match(/^rgba\(242,239,233,([\d.]+)\)$/); if (m) return rgba(P.paper, m[1]);
    const u = s.toUpperCase(); if (u === '#141414') return P.ink; if (u === '#F2EFE9') return P.paper; return v;
  };
  const cs = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, c) { return cs.call(this, o, map(c)); };
  for (const k of ['fillStyle', 'strokeStyle']) {
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k);
    Object.defineProperty(CanvasRenderingContext2D.prototype, k, { configurable: true, get: d.get, set(v) { d.set.call(this, map(v)); } });
  }
}

export function setupPalette({ PAL, M }) {
  const key = palKey(); if (!key) return null; const P = Object.assign({ key }, PALETTES[key]);
  installRemap(P);
  Object.assign(PAL, { paper: P.paper, ink: P.ink, orange: P.orange });
  M.orange.color.set(P.orange); M.orange.emissive = new THREE.Color(P.orange); M.orange.emissiveIntensity = P.orangeGlow; M.orange.roughness = 0.42; M.orange.toneMapped = false; M.orange.emissiveIntensity = Math.min(P.orangeGlow, 0.3);   // true brand orange: skip tone mapping (it washed orange to salmon under the navy studio light)
  M.edge.color.set(P.edge); M.paper.color.set(P.paper); M.ink.color.set(P.ink);
  M.tree.color.set(P.tree); M.treeWarm.color.set(P.treeWarm); M.trunk.color.set(P.timber);
  return P;
}

function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const std = (color, roughness = 0.85, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness, metalness: 0 }, extra));
function hatch(bg, line, n = 6, lw = 3) { return tex(256, 256, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = line; x.lineWidth = lw; const s = w / n;
  for (let i = -n; i <= 2 * n; i++) { x.beginPath(); x.moveTo(i * s, h); x.lineTo(i * s + h, 0); x.stroke(); } }); }
// soil in section: base colour with darker horizontal strata + grains
function strata(P, seed = 5) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return tex(512, 512, (x, w, h) => { x.fillStyle = P.soil; x.fillRect(0, 0, w, h);
    for (let k = 0; k < 5; k++) { const y = (k + 0.3 + r() * 0.4) * h / 5; x.fillStyle = rgba(P.soilDark, 0.35 + r() * 0.25); x.beginPath(); x.moveTo(0, y);
      for (let i = 0; i <= 8; i++) x.lineTo(i * w / 8, y + Math.sin(i * 1.3 + k) * 6); for (let i = 8; i >= 0; i--) x.lineTo(i * w / 8, y + 16 + r() * 10 + Math.sin(i * 1.1 + k) * 5); x.closePath(); x.fill(); }
    for (let i = 0; i < 700; i++) { x.fillStyle = rgba(P.soilDark, 0.25 + r() * 0.4); x.beginPath(); x.arc(r() * w, r() * h, 0.8 + r() * 1.8, 0, 7); x.fill(); } }); }
// table top: paper colour, faint grain, Swiss grid (one tile = 4×4 cells)
function tableTex(P) { let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return tex(1024, 1024, (x, w, h) => { x.fillStyle = P.light.tableAlbedo || P.paper; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.012 + r() * 0.02})`; x.fillRect(r() * w, r() * h, 2, 2); }
    const c = w / 4; x.strokeStyle = P.grid; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(i * c + 1, 0); x.lineTo(i * c + 1, h); x.stroke(); x.beginPath(); x.moveTo(0, i * c + 1); x.lineTo(w, i * c + 1); x.stroke(); }
    x.strokeStyle = P.gridMajor; x.lineWidth = 3; x.beginPath(); x.moveTo(1.5, 0); x.lineTo(1.5, h); x.moveTo(0, 1.5); x.lineTo(w, 1.5); x.stroke(); }); }

// Semantic materials for the scenes. Default palette → the kit's own materials, so the original look is untouched.
export function paletteMats(M, P) {
  if (!P) return { model: M.model, core: M.core, concrete: M.model, concreteCut: M.section, pcc: M.warm, pccCut: M.sectionLight, brick: M.model, brickCut: M.sectionLight,
    brickBack: M.core, aac: M.model, grass: null, screed: M.core, mortar: M.core, lintel: M.warm, plinthBase: M.warm, soilSide: M.warm, soilCut: M.soil, slab: M.model, slabCut: M.section, tile: M.model, tray: M.model,
    budget: [M.model, M.model, M.model], chart: ['#B3ADA3', '#C6C0B6', '#D6D1C8'], water: '#857F76', tileLine: (a) => `rgba(20,20,20,${a})`, house: M.model, parapet: M.model, termSlab: M.model };
  const ink2 = 'rgba(21,21,21,0.38)';
  M.top = std('#FFFFFF', 0.95, { map: tableTex(P) });
  M.section = std('#FFFFFF', 0.9, { map: hatch(P.concreteLt, ink2) });
  M.trunk.color.set(P.timber);
  M.sectionLight = std('#FFFFFF', 0.9, { map: hatch(P.brick, 'rgba(21,21,21,0.30)', 4, 2.5) });
  M.soil = std('#FFFFFF', 1, { map: strata(P) });
  const col = { concrete: P.concrete, steel: P.steel, timber: P.timber, water: P.water, brick: P.brick };
  const mats = {
    model: std(P.model, 0.72), core: std(P.core, 0.9), concrete: std(P.concrete, 0.8), concreteCut: M.section, pcc: std(P.concreteLt, 0.85), pccCut: std('#FFFFFF', 0.9, { map: hatch(P.concreteLt, 'rgba(21,21,21,0.30)', 4, 2.5) }),
    brick: std(P.brick, 0.82), brickCut: M.sectionLight, brickBack: std(P.brickBack, 0.9), aac: std(P.aac, 0.9), grass: std(P.grass, 1), screed: std(P.screed, 0.9), mortar: std(P.mortar, 0.9), lintel: std(P.concrete, 0.8), plinthBase: std(P.concrete, 0.8),
    soilSide: std(P.soil, 1), soilCut: M.soil, slab: std(P.concrete, 0.8), slabCut: M.section, tile: std(P.tile, 0.5), tray: std(P.model, 0.75),
    house: std(P.model, 0.72), parapet: std(P.model, 0.72), termSlab: std(P.concrete, 0.8),
    budget: P.budget.map((k) => std(col[k], k === 'steel' ? 0.55 : 0.8, k === 'steel' && P.key !== 'C' ? { metalness: 0.35 } : {})), chart: P.budget.map((k) => col[k]),
    water: P.water, tileLine: (a) => P.tileLine.replace(/[\d.]+\)$/, (Math.min(1, a * 1.4)).toFixed(2) + ')') };
  return mats;
}

// Lights, background, fog per palette (and a rim light for B). Wraps S.light so every frame keeps the palette's rig.
export function stylizeStage(S, P) {
  if (!P) return S; const L = P.light;
  S.scene.background = new THREE.Color(P.fog); S.scene.fog.color = new THREE.Color(P.fog);
  S.hemi.color.set(L.hemiSky); S.hemi.groundColor.set(L.hemiGround); S.key.color.set(L.key); S.fill.color.set(L.fill);
  S.floor.material.color.set(P.edge); S.gl.toneMappingExposure = L.exposure; S.scene.environmentIntensity = L.env;
  let rim = null; if (L.rim) { rim = new THREE.DirectionalLight(L.rim, L.rimI); S.scene.add(rim, rim.target); }
  const base = S.light; const kd = new THREE.Vector3(...L.keyDir).normalize();
  S.light = (o = {}) => { base(Object.assign({}, o, { keyI: L.keyI, hemiI: L.hemiI, keyDir: kd })); S.fill.intensity = L.fillI;
    if (rim) { const c = o.center || new THREE.Vector3(); rim.target.position.copy(c); rim.position.copy(c).add(new THREE.Vector3(30, 22, -70)); } };
  return S;
}

// Overlay: labels in the palette's label colour, a warm light wash for A. Everything else comes through the colour remap.
export function paletteOverlay(createOverlay, P) {
  if (!P) return createOverlay;
  return (canvas) => { const O = createOverlay(canvas); const ctx = O.ctx;
    const lead = O.leader; O.leader = (p, to, text, opts = {}) => lead(p, to, text, Object.assign({ color: P.label }, opts));
    const base = O.base; O.base = (img) => { base(img);
      if (P.wash) { const W = canvas.width, H = canvas.height, g = ctx.createLinearGradient(W * 0.25, 0, W * 0.75, H); g.addColorStop(0, P.wash[0]); g.addColorStop(1, P.wash[1]);
        ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } };
    return O; };
}
