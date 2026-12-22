// BNB 3D kit · topic assets for the YouTube series (Y02–Y10 and beyond). Each returns { g, set(p, ...) } and is placed with W(x, y, z).
// No brand names, prices, sizes or rules are baked in: labels are passed in by the video script.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mat, fitMap, BRAND } from './core.js';

const easeOut = (x) => 1 - Math.pow(1 - x, 3), clamp = (x) => Math.max(0, Math.min(1, x));
const backOut = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const rb = (w, h, d, m, r = 0.08) => { const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 3, w / 3, d / 3)), m); b.castShadow = b.receiveShadow = true; return b; };
function labelTex(lines, { w = 512, h = 512, bg = '#F4EFE6', fg = '#2B2A28', font = 'Inter', size = 64, accent } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h);
  if (accent) { x.fillStyle = accent; x.fillRect(0, 0, w, h * 0.12); }
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, i) => { x.font = `${l.weight || 800} ${l.size || size}px "${l.font || font}"`; x.fillStyle = l.color || fg; x.fillText(l.t, w / 2, h * (l.y ?? (0.35 + i * 0.22))); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const pop = (g) => ({ g, set(p) { g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(clamp(p)))); } });

export function topicAssets({ W, root }) {
  const A = {};

  // ---- Y04 elevation: facade elements stuck to the front wall (front = plan y0)
  A.facade = ({ x0, x1, y = 3, h = 10, style = 'fins' }) => { const g = new THREE.Group(), w = x1 - x0, mid = (x0 + x1) / 2;
    const chajja = rb(w * 0.55, 0.3, 2.2, mat('base', { color: '#EDE7DD', rough: 0.6 })); chajja.position.copy(W(mid - w * 0.15, y - 1.1, 7.2)); g.add(chajja);
    const parapet = rb(w + 0.6, 1.6, 0.5, mat('base', { color: '#F2EDE5', rough: 0.8 })); parapet.position.copy(W(mid, y, h + 0.8)); g.add(parapet);
    if (style === 'fins') for (let k = 0; k < 6; k++) { const f = rb(0.25, h * 0.8, 1.2, mat('base', { color: '#8B6A4E', rough: 0.5 })); f.position.copy(W(x0 + w * 0.62 + k * 0.7, y - 0.6, h * 0.42)); g.add(f); }
    if (style === 'cladding') { const c = rb(w * 0.35, h * 0.9, 0.3, fitMap(mat('brick'), w * 0.35, h * 0.9, 6)); c.position.copy(W(x0 + w * 0.78, y - 0.25, h * 0.45)); g.add(c); }
    if (style === 'jaali') { const j = new THREE.Group(); for (let i = 0; i < 6; i++) for (let k = 0; k < 8; k++) { const b = rb(0.45, 0.45, 0.2, mat('base', { color: '#D8CDBB', rough: 0.7 }), 0.05); b.rotation.z = Math.PI / 4; b.position.set(i * 0.7, k * 0.7, 0); j.add(b); }
      j.position.copy(W(x0 + w * 0.6, y - 0.3, 1.5)); g.add(j); }
    if (style === 'balcony') { const s = rb(w * 0.4, 0.35, 3, mat('concrete')); s.position.copy(W(mid, y - 1.5, 10.2)); const rail = rb(w * 0.4, 2.6, 0.12, mat('glass')); rail.position.copy(W(mid, y - 2.9, 11.6)); g.add(s, rail); }
    root.add(g); g.visible = false; return { g, set(p) { g.visible = p > 0.01; g.children.forEach((c, i) => { const e = backOut(clamp(p * 1.6 - i * 0.08)); c.scale.setScalar(Math.max(0.001, e)); }); } }; };
  // sun path arc and rain streaks for facade chapters
  A.sunPath = (r = 32) => { const pts = []; for (let k = 0; k <= 48; k++) { const a = Math.PI * k / 48; pts.push(new THREE.Vector3(-Math.cos(a) * r, Math.sin(a) * r * 0.7, -6)); }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: '#E9A84B', dashSize: 1, gapSize: 0.7, transparent: true })); line.computeLineDistances();
    const sun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 16), new THREE.MeshStandardMaterial({ color: '#FFD08A', emissive: new THREE.Color('#FFB347'), emissiveIntensity: 1.6 })); const g = new THREE.Group(); g.add(line, sun); root.add(g); g.visible = false;
    return { g, set(p, along = 0.5) { g.visible = p > 0.01; line.material.opacity = clamp(p); const a = Math.PI * along; sun.position.set(-Math.cos(a) * r, Math.sin(a) * r * 0.7, -6); } }; };
  A.rain = (area = [0, 0, 20, 30], n = 260) => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#7FA8C9', transparent: true, opacity: 0.6 }); const drops = [];
    for (let i = 0; i < n; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 4), m); d.userData = { x: area[0] + Math.random() * (area[2] - area[0]), y: area[1] + Math.random() * (area[3] - area[1]), o: Math.random() }; g.add(d); drops.push(d); }
    root.add(g); g.visible = false; return { g, set(p, t) { g.visible = p > 0.01; m.opacity = 0.6 * clamp(p); drops.forEach((d) => { const z = 30 - (((t * 0.9 + d.userData.o) % 1) * 30); d.position.copy(W(d.userData.x, d.userData.y, z)); }); } }; };

  // ---- Y05 Vaastu: compass rose disc with N/E/S/W, heritage stone palette, kolam ring
  A.compass = ({ x, y, r = 6, labels = ['N', 'E', 'S', 'W'] }) => { const c = document.createElement('canvas'); c.width = c.height = 1024; const k = c.getContext('2d'), R = 470;
    k.fillStyle = '#E9D9BE'; k.beginPath(); k.arc(512, 512, R, 0, 7); k.fill(); k.strokeStyle = '#8B5A2B'; k.lineWidth = 10; k.stroke(); k.lineWidth = 3; k.beginPath(); k.arc(512, 512, R - 40, 0, 7); k.stroke();
    for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16; k.beginPath(); k.moveTo(512 + Math.cos(a) * (R - 40), 512 + Math.sin(a) * (R - 40)); k.lineTo(512 + Math.cos(a) * (R - (i % 4 ? 70 : 110)), 512 + Math.sin(a) * (R - (i % 4 ? 70 : 110))); k.stroke(); }
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2; k.fillStyle = i % 2 ? '#B9874F' : BRAND.orange; k.beginPath(); k.moveTo(512, 512); k.lineTo(512 + Math.cos(a - 0.12) * 120, 512 + Math.sin(a - 0.12) * 120); k.lineTo(512 + Math.cos(a) * (i % 2 ? 260 : 360), 512 + Math.sin(a) * (i % 2 ? 260 : 360)); k.lineTo(512 + Math.cos(a + 0.12) * 120, 512 + Math.sin(a + 0.12) * 120); k.fill(); }
    k.fillStyle = '#5A3A1E'; k.font = '700 96px "Cormorant"'; k.textAlign = 'center'; k.textBaseline = 'middle'; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], i) => k.fillText(labels[i], 512 + dx * (R - 150), 512 + dy * (R - 150)));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.25, 64), [mat('base', { color: '#C9A877' }), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }), mat('base', { color: '#C9A877' })]);
    disc.castShadow = disc.receiveShadow = true; const g = new THREE.Group(); g.add(disc); g.position.copy(W(x, y, 0.2)); root.add(g); g.visible = false;
    return { g, set(p, spin = 0) { g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(clamp(p)))); disc.rotation.y = spin; } }; };
  A.kolam = ({ x, y, r = 3 }) => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: new THREE.Color('#FFF6E8'), emissiveIntensity: 0.4 });
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const loop = new THREE.Mesh(new THREE.TorusGeometry(r * 0.38, 0.05, 6, 40), m); loop.rotation.x = Math.PI / 2; loop.position.set(Math.cos(a) * r * 0.55, 0.12, Math.sin(a) * r * 0.55); g.add(loop); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 6, 80), m); ring.rotation.x = Math.PI / 2; ring.position.y = 0.12; g.add(ring);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), m); d.position.set(i * r * 0.28, 0.12, j * r * 0.28); g.add(d); }
    g.position.copy(W(x, y)); root.add(g); g.visible = false; return pop(g); };
  // heritage palette: swaps the stage colours to warm laterite / temple stone
  A.resetLook = (stage) => { stage.scene.background = new THREE.Color('#EFE2CC'); stage.scene.fog.color = stage.scene.background; stage.ground.material.color.set('#EADBC2'); stage.sun.color.set('#FFE0B0'); stage.hemi.color.set('#FFF4E2'); };
  A.heritageLook = (stage) => { stage.scene.background = new THREE.Color('#E7D3B5'); stage.scene.fog.color = stage.scene.background; stage.ground.material.color.set('#DCC3A0'); stage.sun.color.set('#FFD29A'); stage.hemi.color.set('#FFEBD0'); };

  // ---- Y06 terrace: sloped roof slab with outlets, crack, waterproof layers, ponding water
  A.terrace = ({ foot = [1, 3, 19, 29], z = 5.6 }) => { const [x0, y0, x1, y1] = foot, w = x1 - x0, d = y1 - y0, g = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.55, d + 0.6), fitMap(mat('concrete'), w, d, 10)); slab.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z)); slab.castShadow = slab.receiveShadow = true; g.add(slab);
    const para = [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].map(([a, b, c, e]) => { const len = Math.hypot(c - a, e - b) + 0.6, m = rb(len, 1.8, 0.4, mat('plaster')); m.position.copy(W((a + c) / 2, (b + e) / 2, z + 1.15)); m.rotation.y = Math.atan2(e - b, c - a); g.add(m); return m; });
    const layers = ['#9AA3A8', '#D8D3CB', '#5C6670', '#C9D7DF'].map((c, i) => { const l = new THREE.Mesh(new THREE.BoxGeometry(w - 0.2, 0.12, d - 0.2), mat('base', { color: c, rough: 0.6 })); l.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z + 0.34 + i * 0.13)); l.receiveShadow = true; g.add(l); return l; });
    const outlets = [[x1 - 1, y1 - 1], [x0 + 1, y1 - 1]].map(([x, y]) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, z + 1.2, 16), mat('base', { color: '#5C6670', rough: 0.5 })); o.position.copy(W(x + 0.8, y + 0.8, (z + 1.2) / 2 - 1.2)); o.castShadow = true; g.add(o); return o; });
    const water = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.3, d - 0.3), new THREE.MeshStandardMaterial({ color: '#79B3DA', transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.1 })); water.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z + 0.9)); g.add(water);
    const crack = new THREE.Line(new THREE.BufferGeometry().setFromPoints([[3, 10], [5, 12], [5.6, 15], [8, 17], [8.6, 20]].map(([x, y]) => W(x0 + x, y0 + y, z + 0.32))), new THREE.LineBasicMaterial({ color: '#2B2A28' })); g.add(crack);
    root.add(g); g.visible = false;
    return { g, slab, layers, water, crack, outlets, set(p) { g.visible = p > 0.01; g.position.y = (1 - easeOut(clamp(p))) * 8; },
      layersUp(k) { layers.forEach((l, i) => { l.visible = k > i * 0.25; l.scale.set(1, 1, 1); }); }, pond(p) { water.visible = p > 0.01; water.scale.set(1, Math.max(0.001, clamp(p)), 1); water.position.y = z + 0.55 + 0.15 * clamp(p); },
      showCrack(p) { crack.visible = p > 0.01; crack.geometry.setDrawRange(0, Math.ceil(5 * clamp(p))); } }; };

  // ---- Y07 construction stages on a site: pit, footings, columns, plinth beam, slab, brick walls
  A.site = ({ foot = [1, 3, 19, 29], grid = [[1, 3], [10, 3], [19, 3], [1, 16], [10, 16], [19, 16], [1, 29], [10, 29], [19, 29]], H = 9 }) => { const [x0, y0, x1, y1] = foot, g = new THREE.Group(), st = {};
    st.pit = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 3), mat('base', { color: '#7A5B3E', rough: 1 })); st.pit.position.copy(W(x0 + 4, y0 + 4, 0.06)); g.add(st.pit);
    st.footings = new THREE.Group(); grid.forEach(([x, y]) => { const f = rb(2.4, 0.9, 2.4, mat('concrete')); f.position.copy(W(x, y, 0.45)); st.footings.add(f); }); g.add(st.footings);
    st.columns = new THREE.Group(); grid.forEach(([x, y]) => { const c = rb(0.9, H, 0.9, mat('concrete')); c.position.copy(W(x, y, H / 2)); st.columns.add(c); }); g.add(st.columns);
    st.plinth = new THREE.Group(); [[x0, y0, x1, y0], [x0, y1, x1, y1], [x0, y0, x0, y1], [x1, y0, x1, y1], [x0, (y0 + y1) / 2, x1, (y0 + y1) / 2]].forEach(([a, b, c, e]) => { const len = Math.hypot(c - a, e - b) + 0.9, m = rb(len, 0.9, 0.9, mat('concrete')); m.position.copy(W((a + c) / 2, (b + e) / 2, 1.3)); m.rotation.y = Math.atan2(e - b, c - a); st.plinth.add(m); }); g.add(st.plinth);
    st.slab = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 1, 0.5, y1 - y0 + 1), fitMap(mat('concrete'), x1 - x0, y1 - y0, 10)); st.slab.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, H + 0.25)); st.slab.castShadow = st.slab.receiveShadow = true; g.add(st.slab);
    st.bricks = new THREE.Group(); [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].forEach(([a, b, c, e]) => { const len = Math.hypot(c - a, e - b), m = new THREE.Mesh(new THREE.BoxGeometry(len, H - 1.6, 0.5), fitMap(mat('brick'), len, H, 6)); m.position.copy(W((a + c) / 2, (b + e) / 2, 1.8 + (H - 1.6) / 2)); m.rotation.y = Math.atan2(e - b, c - a); m.castShadow = m.receiveShadow = true; st.bricks.add(m); }); g.add(st.bricks);
    root.add(g); Object.values(st).forEach((o) => (o.visible = false));
    const grow = (o, p) => { o.visible = p > 0.01; o.scale.set(1, Math.max(0.001, easeOut(clamp(p))), 1); };
    return { g, st, set(stage) { // stage 0..6: pit, footings, columns, plinth, slab, bricks
      st.pit.visible = stage > 0.01; grow(st.footings, stage - 1); grow(st.columns, stage - 2); grow(st.plinth, stage - 3); st.slab.visible = stage > 4.01; st.slab.position.y = H + 0.25 + (1 - easeOut(clamp(stage - 4))) * 6; grow(st.bricks, stage - 5); } }; };

  // ---- Y08 calculator: house volume that grows with inputs (area / floors)
  A.massing = ({ x0 = 1, y0 = 3, x1 = 19, y1 = 29, floorH = 10, color = '#F4EEE5' }) => { const g = new THREE.Group(), blocks = [];
    for (let k = 0; k < 4; k++) { const b = rb(x1 - x0, floorH - 0.4, y1 - y0, mat('base', { color, rough: 0.8 }), 0.25); b.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, k * floorH + floorH / 2)); g.add(b); blocks.push(b);
      const band = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + 0.1, 0.4, y1 - y0 + 0.1), mat('base', { color: '#D9CFBF' })); band.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, k * floorH + floorH - 0.2)); g.add(band); blocks.push(band); }
    root.add(g); return { g, set(floors, scale = 1) { blocks.forEach((b, i) => { const k = Math.floor(i / 2); b.visible = k < Math.ceil(floors); const f = clamp(floors - k); b.scale.set(scale, Math.max(0.001, f), scale); }); } }; };

  // ---- Y09 cement: unbranded bags labelled by type, pallet, stack, date stamp, mixer
  A.cementBag = ({ x, y, z = 0, type = 'OPC', note = '', rot = 0 }) => { const tex = labelTex([{ t: type, size: 150, y: 0.42, color: '#2B2A28' }, { t: note, size: 46, y: 0.7, weight: 600, color: '#7A7064' }], { w: 512, h: 512, bg: '#EDE6D8', accent: BRAND.orange });
    const side = mat('base', { color: '#E3DACA', rough: 0.9 }), face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
    const bag = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.9, 1.8, 4, 0.3), [side, side, face, side, side, side]); bag.castShadow = bag.receiveShadow = true; bag.position.y = 0.45;
    const g = new THREE.Group(); g.add(bag); g.position.copy(W(x, y, z)); g.rotation.y = rot; root.add(g); g.visible = false; return pop(g); };
  A.pallet = ({ x, y }) => { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const p = rb(0.5, 0.2, 4, mat('base', { color: '#B48A5E', rough: 0.8 }), 0.03); p.position.set(-1.6 + k * 0.8, 0.5, 0); g.add(p); } [-1.5, 0, 1.5].forEach((z) => { const b = rb(4, 0.4, 0.5, mat('base', { color: '#9C7650' }), 0.03); b.position.set(0, 0.2, z); g.add(b); });
    g.position.copy(W(x, y)); root.add(g); g.visible = false; return pop(g); };
  A.mixer = ({ x, y }) => { const g = new THREE.Group(); const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.8, 3, 24), mat('accent')); drum.rotation.z = Math.PI / 3; drum.position.y = 3; drum.castShadow = true;
    const stand = rb(0.3, 2.4, 0.3, mat('metal')); stand.position.y = 1.2; const base = rb(3, 0.3, 2, mat('metal')); g.add(drum, stand, base); g.position.copy(W(x, y)); root.add(g); g.visible = false; return { ...pop(g), spin(t) { drum.rotation.y = t * 3; } }; };

  // ---- Y10 khata: sample document card standing on the plot, rubber stamp, boundary pegs
  A.document = ({ x, y, z = 0, title = 'SAMPLE', lines = [], tilt = -0.25, w = 5.6, h = 7.6 }) => { const tex = labelTex([{ t: title, size: 62, y: 0.12, color: '#2B2A28' }, ...lines.map((l, i) => ({ t: l, size: 30, weight: 500, y: 0.28 + i * 0.09, color: '#5A544C' })), { t: 'SAMPLE · NOT A REAL DOCUMENT', size: 26, weight: 700, y: 0.93, color: BRAND.orange }], { w: 600, h: 800, bg: '#FBF8F1' });
    const card = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), [mat('base', { color: '#EEE7DA' }), mat('base', { color: '#EEE7DA' }), mat('base', { color: '#EEE7DA' }), mat('base', { color: '#EEE7DA' }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), mat('base', { color: '#EEE7DA' })]);
    card.castShadow = true; card.position.y = h / 2 + 0.3; card.rotation.x = tilt; const g = new THREE.Group(); g.add(card); g.position.copy(W(x, y, z)); root.add(g); g.visible = false;
    return { g, card, set(p, lift = 0) { g.visible = p > 0.01; g.position.y = z + (1 - easeOut(clamp(p))) * 6 + lift; card.rotation.y = (1 - easeOut(clamp(p))) * 0.6; } }; };
  A.stamp = ({ x, y, z = 0, text = 'A', color = BRAND.orange }) => { const tex = labelTex([{ t: text, size: 220, y: 0.52, color }], { w: 512, h: 512, bg: 'rgba(0,0,0,0)' });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.06, 48), [mat('base', { color }), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.7 }), mat('base', { color })]);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.08, 8, 64), mat('base', { color })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.05; const g = new THREE.Group(); g.add(disc, ring); g.position.copy(W(x, y, z)); root.add(g); g.visible = false;
    return { g, set(p) { g.visible = p > 0.01; const e = clamp(p); g.scale.setScalar(L2(e)); } }; };
  const L2 = (e) => Math.max(0.001, 1.6 - 0.6 * easeOut(e));
  A.pegs = (pts, color = BRAND.orange) => { const g = new THREE.Group(); pts.forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2, 10), mat('base', { color })); p.position.copy(W(x, y, 1)); p.castShadow = true; g.add(p); }); root.add(g); g.visible = false; return pop(g); };

  return A;
}
