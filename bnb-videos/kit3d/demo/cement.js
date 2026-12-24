// Throwaway check page for kit/cement.js (Y09): unbranded bags by type, storage, mixer, trucks, register — over 0..12 s on the Y07 site.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { buildSite } from '../kit/site.js';
import { buildCement } from '../kit/cement.js';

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
const C = buildCement(W); tileRoot.add(C.root);
const P = U.prog;
const cam = (k) => ({ s: k.s, yaw: k.yaw, pitch: k.pitch, tx: 960, ty: 560, target: WL(k.fx, k.fy, k.fz) });
const OVER = { s: 26, yaw: -0.55, pitch: 0.9, tx: 960, ty: 600, target: WL(14, 10, 3) };
window.renderAt = function (t) {
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3; S.reset(); S.timelapse(0.6); C.reset();
  let view = OVER;
  if (t < 3.5) { ['OPC', 'PPC', 'PSC'].forEach((k, i) => { C.bags[k].set(P(t, 0.1 + i * 0.25, 0.8 + i * 0.25)); C.bags[k].spin(0.5 * P(t, 1.2, 2.0));
      const to = [[3.5, 6.5, 0.6], [15, 6.4, 6], [26.5, 6.5, 12]][i]; C.bags[k].fly(P(t, 2.2 + i * 0.2, 3.3 + i * 0.05), to, 6); });
    view = t < 2.1 ? cam(C.cams.hero) : OVER; }
  else if (t < 5.5) { C.pallet.set(P(t, 3.5, 3.9)); C.stack.set(P(t, 3.8, 4.9), 20); C.cover.set(P(t, 4.9, 5.4), 20); view = cam(C.cams.yard); }
  else if (t < 6.5) { C.pallet.set(1); C.stack.set(1, 20); C.ground.set(P(t, 5.5, 5.9)); C.tooHigh.set(0); view = cam(C.cams.yard); if (t > 6.0) { C.ground.set(0); C.tooHigh.set(P(t, 6.0, 6.4)); } }
  else if (t < 8) { C.pallet.set(1); C.stack.set(1, 20); C.fifo.set(P(t, 6.5, 7.2)); C.lumpy.set(P(t, 7.0, 7.4), 1); C.torn.set(P(t, 7.2, 7.6)); view = cam(C.cams.yard); }
  else if (t < 10) { C.mixer.set(P(t, 8, 8.4)); C.mixer.spin(t); C.measure.set(P(t, 8.3, 9)); C.extraWater.set(P(t, 9.0, 9.8)); C.register.set(P(t, 8.5, 9)); view = cam(C.cams.mixer); }
  else { C.truck.set(P(t, 10, 10.9)); C.truck.unload(P(t, 10.9, 11.8)); C.rmc.set(P(t, 10.2, 11.2)); C.rmc.spin(t); C.ticket.set(P(t, 11.2, 11.6)); view = cam(C.cams.lane); }
  stage.setCam(view); O.base(stage.render()); O.mark(mark);
};
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
