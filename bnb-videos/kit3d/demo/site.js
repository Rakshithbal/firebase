// Throwaway check page for kit/site.js: the Y07 construction time-lapse over 0..12 s with a few mistake flashes.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { buildSite } from '../kit/site.js';

const stage = createStage({ look: 'sand' }); const O = createOverlay(document.getElementById('c')); const mark = document.getElementById('mark');
const PW = 30, PD = 40; const W = (x, y, z = 0) => new THREE.Vector3(x - PW / 2, z, PD / 2 - y);
const LIFT = new THREE.Vector3(0, 1.6, 0), WL = (x, y, z = 0) => W(x, y, z).add(LIFT);
const WARM2 = { dark: '#B5714A', light: '#EDBD92', mint: '#BDAE70' };
const city = buildCity(W, { pw: PW, pd: PD }), garden = buildGarden(W, { pw: PW, pd: PD }); stage.scene.add(city.group, garden.group);
city.group.scale.x = -1; garden.group.scale.x = -1; monoSkin(city.group, WARM2); monoSkin(garden.group, WARM2);
// hero tile + light strip (as y03)
const M = 3.2, TH = 2.4, TW = PW + 2 * M, TD = PD + 2 * M;
const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
const tileRoot = new THREE.Group(); tileRoot.position.copy(LIFT); stage.scene.add(tileRoot);
{ const tile = new THREE.Mesh(new RoundedBoxGeometry(TW, TH, TD, 6, 1.4), new THREE.MeshStandardMaterial({ color: '#F2B88A', roughness: 0.5 })); tile.castShadow = tile.receiveShadow = true;
  tile.position.copy(W(PW / 2, PD / 2, 0)).add(new THREE.Vector3(0, -TH / 2 - 1.22, 0)); tileRoot.add(tile);
  const ow = TW - 2.2, od = TD - 2.2, lw = 0.32; const sh = rr(ow, od, 2.2); sh.holes.push(rr(ow - 2 * lw, od - 2 * lw, 2.2 - lw));
  const g = new THREE.ShapeGeometry(sh, 24); const pos = g.attributes.position, col = []; const c1 = new THREE.Color('#FFC044'), c2 = new THREE.Color('#FF3A1C');
  for (let k = 0; k < pos.count; k++) { const q = (pos.getX(k) / ow + 0.5) * 0.6 + (pos.getY(k) / od + 0.5) * 0.4; const c = c1.clone().lerp(c2, q); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const strip = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); strip.rotation.x = -Math.PI / 2;
  strip.position.copy(W(PW / 2, PD / 2, 0)).add(new THREE.Vector3(0, -1.17, 0)); tileRoot.add(strip); }
stage.ground.position.y = LIFT.y - TH - 1.25;
const S = buildSite(W); tileRoot.add(S.root);
const P = U.prog;
const VIEW = { s: 30, yaw: -0.55, pitch: 0.9, tx: 960, ty: 600, target: WL(15, 18, 6) };
const CLOSE = [   // t >= 20: close-up checks
  [{ s: 70, yaw: -0.5, pitch: 0.95, target: WL(7.5, 2.6, 1.2) }, (S) => { S.pit.set(1); S.soil.set(1); }],
  [{ s: 70, yaw: -0.35, pitch: 1.0, target: WL(25.5, 4.5, 3) }, (S) => { S.drawings.set(1); S.sleeve.set(1); S.footings.set(1); }],
  [{ s: 55, yaw: -0.4, pitch: 1.1, target: WL(9, 6, 4) }, (S) => { S.footings.set(1); S.plinth.set(1); S.dpc.set(1); S.damp.set(0.8, 1); }],
  [{ s: 50, yaw: -0.3, pitch: 1.1, target: WL(20, 6, 7) }, (S) => { S.timelapse(0.7); S.services.set(1); S.chase.set(1); }],
  [{ s: 75, yaw: -0.4, pitch: 0.85, target: WL(10.2, 2.8, 1.2) }, (S) => { S.timelapse(0.86); S.tilesLift.set(1); S.paintBubble.set(1); S.floorPool.set(1); }],
  [{ s: 32, yaw: -0.9, pitch: 1.15, target: WL(15, 30, 12) }, (S) => { S.timelapse(0.6); S.stackedBaths.set(0); S.misalignedBaths.set(1); S.slab.set(1); }],
];
window.renderAt = function (t) {
  if (t >= 20) { city.set(1000); garden.set(1000); city.group.scale.y = 0.3; S.reset(); const [v, f] = CLOSE[Math.min(CLOSE.length - 1, Math.floor(t - 20))]; f(S);
    stage.setCam(Object.assign({ tx: 960, ty: 560 }, v)); O.base(stage.render()); O.mark(mark); return; }
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3; S.reset();
  S.timelapse(t / 12);
  S.footings.shrink(4, P(t, 2.2, 2.6) * (1 - P(t, 3.0, 3.3)));
  S.damp.set(P(t, 3.7, 4.3) * (1 - P(t, 4.6, 4.9)), 0);
  S.steel.set(t > 5.2 && t < 6.6 ? 1 : 0); S.curing.set(t, P(t, 6.6, 6.9) * (1 - P(t, 7.1, 7.3)));
  S.chase.set(P(t, 7.3, 7.7) * (1 - P(t, 8.0, 8.3)));
  S.stackedBaths.set(t > 8.2 && t < 9.0 ? 1 : 0);
  S.tilesLift.set(P(t, 9.3, 9.7) * (1 - P(t, 10.2, 10.4))); S.paintBubble.set(P(t, 9.4, 9.8) * (1 - P(t, 10.2, 10.4))); S.floorPool.set(P(t, 9.5, 9.9) * (1 - P(t, 10.2, 10.4)));
  stage.setCam(VIEW);
  O.base(stage.render()); O.mark(mark);
};
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
