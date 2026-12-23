// Throwaway check page for kit/terrace.js: the Y06 leaking-terrace story over 0..12 s.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { buildTerrace } from '../kit/terrace.js';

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
const T = buildTerrace(W); tileRoot.add(T.root);
const P = U.prog, YC = T.YC;
const VIEW_TERRACE = { s: 34, yaw: -0.5, pitch: 0.95, tx: 960, ty: 560, target: WL(15, 23, 10.9) };
const VIEW_CUT = { s: 36, yaw: -0.62, pitch: 1.28, tx: 960, ty: 560, target: WL(14, YC + 3, 7) };
const lerpV = (a, b, k) => ({ s: a.s + (b.s - a.s) * k, yaw: a.yaw + (b.yaw - a.yaw) * k, pitch: a.pitch + (b.pitch - a.pitch) * k, tx: 960, ty: a.ty + (b.ty - a.ty) * k, target: a.target.clone().lerp(b.target, k) });
window.renderAt = function (t) {
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3; T.reset();
  T.stain.set(P(t, 0.1, 1.5) * (1 - 0.0)); T.cutaway.set(P(t, 1.5, 3.0));
  T.crack.set(P(t, 1.6, 2.6)); T.crack.open(t > 6.5 && t < 7.4 ? 0.5 + 0.5 * Math.sin((t - 6.5) * 7) : 0.55); T.seep.set(t, P(t, 2.6, 3.0) * (1 - P(t, 3.8, 4.1)));
  T.outlets.block(P(t, 4.0, 4.4) * (1 - P(t, 5.5, 5.9))); T.ponding.set(P(t, 4.2, 5.2) * (1 - P(t, 5.5, 6.2)), 'puddles'); T.drainFlow.set(t, P(t, 5.6, 5.9) * (1 - P(t, 6.4, 6.6))); T.outlets.guard(P(t, 5.9, 6.3));
  T.crack.seal(P(t, 7.3, 8.0)); T.parapetJoint.set(P(t, 7.0, 7.9) * (1 - P(t, 8.0, 8.3))); T.pipe.collar(P(t, 7.4, 7.9));
  T.dust.set(t > 9.0 ? P(t, 9.0, 9.2) * (1 - P(t, 9.95, 10.1)) : 0); T.layers.set(P(t, 8.1, 9.0)); T.layers.peel(P(t, 9.25, 9.9) * (1 - P(t, 10.0, 10.2)), 1);
  T.ponding.set(t > 10.2 ? P(t, 10.2, 11.0) : (t > 4 ? P(t, 4.2, 5.2) * (1 - P(t, 5.5, 6.2)) : 0), t > 10.2 ? 'full' : 'puddles');
  if (t > 10.2) T.stain.set(1 - P(t, 10.4, 10.9)); T.ceilingCheck.set(P(t, 11.0, 11.4), true);
  T.pots.set(P(t, 11.3, 11.6)); T.pots.lift(P(t, 11.6, 11.9));
  const k = t < 1.5 ? 0 : P(t, 1.5, 3.0);
  const v = (t > 4 && t < 6.8) ? lerpV(VIEW_CUT, VIEW_TERRACE, P(t, 3.8, 4.4) * (1 - P(t, 6.4, 6.9))) : lerpV(VIEW_TERRACE, VIEW_CUT, k);
  stage.setCam(v);
  O.base(stage.render()); O.mark(mark);
};
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
