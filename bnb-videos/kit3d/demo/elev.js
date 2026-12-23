// Throwaway check page for kit/elevation.js: one closed G+1 house on the warm tile, facade ideas building in over 0..12 s.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { buildElevationHouse, sunArc, rain, runoff } from '../kit/elevation.js';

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
const H = buildElevationHouse(W); tileRoot.add(H.root);
const arc = sunArc(WL, [15, 20, 0]); stage.scene.add(arc.g);
const rn = rain(WL); stage.scene.add(rn.mesh);
const roWall = runoff(WL, { x: 18.25, w: 4.5, zTop: 9.8, zBottom: 2.2 }), roDrip = runoff(WL, { x: 12.3, w: 5, zTop: 10.3, zBottom: 1.6, reach: 3.4 }); stage.scene.add(roWall.g, roDrip.g);
const sun0 = stage.sun.intensity, hemi0 = stage.hemi.intensity, bg0 = stage.scene.background, fog0 = stage.scene.fog.color.clone(), NIGHT = new THREE.Color('#2A1A14');
const target = WL(15, 5, 11.5);
const P = U.prog;
window.renderAt = function (t) {
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3; H.reset(); H.paint('#F4EBDD', '#3E2C22');
  H.clutter.set(1 - P(t, 0.6, 1.0));
  const m = P(t, 1.0, 1.4) * (1 - P(t, 1.7, 2.5)); H.windows.forEach((w) => w.set(m));
  H.chajjas.set(P(t, 2.6, 3.5)); H.fins.set(P(t, 3.8, 4.8)); H.cladding.set(P(t, 5.0, 6.0)); H.jaali.set(P(t, 6.4, 7.4)); H.balcony.set(P(t, 7.6, 8.5)); H.parapetDrip.set(P(t, 7.8, 8.6));
  const wet = P(t, 8.7, 9.1) * (1 - P(t, 10.1, 10.5)); rn.set(t, wet); H.streaks.set(P(t, 8.8, 9.4)); H.panelLift.set(P(t, 8.9, 9.4) * (1 - P(t, 10.1, 10.5)));
  roWall.wall.set(t, P(t, 8.8, 9.2) * (1 - P(t, 10.1, 10.4))); roDrip.drip.set(t, P(t, 8.8, 9.2) * (1 - P(t, 10.1, 10.4)));
  const n = P(t, 10.3, 11.2); const L = P(t, 10.7, 11.3); H.lights.wallWash.set(L); H.lights.finUplights.set(L); H.lights.entrance.set(L); if (n > 0.5) H.paint('#F1E5D3', '#4A3326');
  const dir = arc.sun.set(0.74 + 0.08 * Math.min(1, t / 10)); arc.sun.setAlpha(1 - n);
  stage.sun.position.copy(target).addScaledVector(dir, 90); stage.sun.target.position.copy(target); stage.sun.target.updateMatrixWorld();
  stage.sun.intensity = sun0 * (1 - 0.4 * wet) * (1 - 0.97 * n); stage.hemi.intensity = hemi0 * (1 - 0.15 * wet) * (1 - 0.8 * n);
  if (n > 0.01) { stage.scene.background = NIGHT.clone().lerp(new THREE.Color('#EDB284'), 1 - n); } else stage.scene.background = bg0; stage.scene.fog.color.copy(fog0).lerp(NIGHT, n);
  stage.setCam({ s: 25, yaw: -0.42, pitch: 1.12, tx: 960, ty: 640, target });
  O.base(stage.render()); O.mark(mark);
};
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
