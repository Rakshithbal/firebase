// BNB 3D kit · furniture library. Each item is built around its centre on the floor, width along local X, depth along local Z (feet).
// Use in a plan: { room, type, x, y, w?, d?, rot?, color? }  (x, y = plan centre; rot in degrees).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mat } from './core.js';

const M = {};
const m = (key, make) => (M[key] = M[key] || make());
const fabric = (c) => m('fab' + c, () => mat('fabric', { color: c }));
const solid = (c, r = 0.7) => m('s' + c + r, () => mat('base', { color: c, rough: r }));
const woodM = () => m('wood', () => mat('base', { color: '#8B6A4E', rough: 0.55 }));
const white = () => m('white', () => mat('base', { color: '#F5F2EC', rough: 0.4 }));
const metal = () => m('metal', () => mat('metal', { color: '#3D3A36' }));

function box(w, h, d, material, x = 0, y = 0, z = 0, r = 0.08) {
  const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 3, w / 3, d / 3)), material); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; return b;
}
const T = {
  sofa({ w = 6, d = 2.6, color = '#8A969A' }) { const g = new THREE.Group(), f = fabric(color);
    g.add(box(w, 0.9, d, f), box(w, 1.5, 0.6, f, 0, 0.9, -d / 2 + 0.3), box(0.5, 0.7, d, f, -w / 2 + 0.25, 0.9), box(0.5, 0.7, d, f, w / 2 - 0.25, 0.9));
    for (let k = 0; k < 2; k++) g.add(box(w / 2 - 0.6, 0.35, d - 0.8, fabric('#9AA6AA'), (k - 0.5) * (w / 2 - 0.4), 0.9, 0.2, 0.15)); return g; },
  coffeeTable({ w = 3, d = 1.8 }) { const g = new THREE.Group(); g.add(box(w, 0.15, d, woodM(), 0, 1.0)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.15, 1.0, 0.15, woodM(), a * (w / 2 - 0.2), 0, b * (d / 2 - 0.2), 0.02))); return g; },
  tvUnit({ w = 4.5, d = 1.2 }) { const g = new THREE.Group(); g.add(box(w, 1.4, d, solid('#5E4E42'))); g.add(box(w * 0.75, 2.2, 0.15, solid('#1E1E1E', 0.2), 0, 2.0, 0)); return g; },
  rug({ w = 5, d = 4, color = '#C9B79A' }) { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), fabric(color)); r.position.y = 0.15; r.receiveShadow = true; const g = new THREE.Group(); g.add(r); return g; },
  bed({ w = 5, d = 6.5 }) { const g = new THREE.Group(); g.add(box(w, 1.0, d, woodM()), box(w - 0.2, 0.6, d - 0.3, fabric('#F1ECE3'), 0, 1.0, 0.1, 0.2), box(w, 3.0, 0.4, woodM(), 0, 0, -d / 2 + 0.2));
    g.add(box(w * 0.38, 0.4, 1.2, fabric('#FFFFFF'), -w * 0.22, 1.6, -d / 2 + 1.1, 0.18), box(w * 0.38, 0.4, 1.2, fabric('#FFFFFF'), w * 0.22, 1.6, -d / 2 + 1.1, 0.18), box(w - 0.1, 0.18, d * 0.45, fabric('#C98F6B'), 0, 1.6, d * 0.2, 0.08)); return g; },
  wardrobe({ w = 4, d = 1.8 }) { const g = new THREE.Group(); g.add(box(w, 4.6, d, solid('#BBA78F', 0.6))); g.add(box(0.06, 4.2, 0.06, metal(), 0, 0.2, d / 2)); return g; },
  counter({ w = 6, d = 2 }) { const g = new THREE.Group(); g.add(box(w, 2.6, d, white()), box(w + 0.1, 0.15, d + 0.1, solid('#3E3B38', 0.3), 0, 2.6)); g.add(box(1.4, 0.05, 1.0, metal(), -w / 4, 2.76, 0), box(1.2, 0.05, 1.0, solid('#9AA3A8', 0.2), w / 4, 2.76, 0)); return g; },
  dining({ w = 3.4, d = 2.4 }) { const g = new THREE.Group(); g.add(box(w, 0.15, d, woodM(), 0, 2.3)); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.15, 2.3, 0.15, woodM(), a * (w / 2 - 0.2), 0, b * (d / 2 - 0.2), 0.02)));
    [-1, 1].forEach((s) => [-0.6, 0.6].forEach((o) => { const c = new THREE.Group(); c.add(box(1.1, 1.4, 1.1, fabric('#E2D5C2')), box(1.1, 1.4, 0.15, fabric('#E2D5C2'), 0, 1.4, -0.48)); c.position.set(o * w / 2, 0, s * (d / 2 + 0.7)); c.rotation.y = s > 0 ? Math.PI : 0; g.add(c); })); return g; },
  basin({ w = 1.6, d = 1.4 }) { const g = new THREE.Group(); g.add(box(w, 2.6, d, white()), box(w * 0.7, 0.15, d * 0.6, solid('#DDE6EA', 0.2), 0, 2.6)); return g; },
  wc() { const g = new THREE.Group(); g.add(box(1.2, 1.3, 1.6, white(), 0, 0, 0.2, 0.3), box(1.3, 1.6, 0.6, white(), 0, 0.4, -0.7)); return g; },
  plant({ r = 0.6, h = 1.0 }) { const g = new THREE.Group(); g.add(box(r * 1.2, h * 0.7, r * 1.2, solid('#B77E5B', 0.8), 0, 0, 0, 0.1));
    ['#6F9150', '#7E9E5A', '#5F8244'].forEach((c, i) => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r * (0.8 - i * 0.12), 1), m('leaf' + c, () => mat('base', { color: c, rough: 0.9, extra: { flatShading: true } }))); s.position.set((i - 1) * r * 0.3, h * 0.7 + r * 0.6 + i * 0.2, 0); s.castShadow = true; g.add(s); }); return g; },
  lamp({ h = 4.5 }) { const g = new THREE.Group(); g.add(box(0.1, h, 0.1, metal(), 0, 0, 0, 0.02), box(0.8, 0.1, 0.8, metal())); const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.7, 0.9, 20, 1, true), m('shade', () => mat('base', { color: '#F7E7C8', rough: 0.9, extra: { emissive: new THREE.Color('#FFC77A'), emissiveIntensity: 0.9, side: THREE.DoubleSide } })));
    shade.position.y = h; g.add(shade); const pl = new THREE.PointLight('#FFC98A', 6, 12, 2); pl.position.y = h - 0.2; g.add(pl); return g; },
  car({ w = 5.8, d = 13 }) { const g = new THREE.Group(); g.add(box(w, 1.8, d, solid('#E9E6E0', 0.3), 0, 0.7, 0, 0.5), box(w - 0.6, 1.4, d * 0.5, solid('#9FB4C4', 0.1), 0, 2.5, -0.5, 0.5));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.6, 18), solid('#262626', 0.6)); wh.rotation.z = Math.PI / 2; wh.position.set(a * (w / 2 - 0.2), 0.9, b * (d / 2 - 2.2)); g.add(wh); }); return g; },
  scooter() { const g = new THREE.Group(); g.add(box(0.9, 1.2, 4.2, solid('#4F86C2', 0.4), 0, 0.5, 0, 0.3), box(0.9, 0.35, 1.6, solid('#2C2C2C'), 0, 1.7, 0.4)); return g; },
};
export function makeFurniture(f) { const fn = T[f.type]; if (!fn) { console.warn('unknown furniture', f.type); return null; } const g = fn(f); g.userData.type = f.type; return g; }
export const FURNITURE_TYPES = Object.keys(T);
