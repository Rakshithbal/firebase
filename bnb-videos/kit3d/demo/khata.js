// Throwaway check page for kit/khata.js (Y10): plot, pegs, docs, highlights, stamps, stack, lock over 0..12 s.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { buildKhata } from '../kit/khata.js';

const stage = createStage({ look: 'sand' }); stage.sun.shadow.bias = -0.0008; stage.sun.shadow.normalBias = 0.05; const O = createOverlay(document.getElementById('c')); const mark = document.getElementById('mark');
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

const K = buildKhata(W); tileRoot.add(K.root);
const P = U.prog;
const axc = O.ctx || null;
const camAt = (c) => ({ s: c.s, yaw: c.yaw, pitch: c.pitch, tx: c.tx, ty: c.ty, target: WL(c.fx, c.fy, c.fz) });
function camFor(t) { const C = K.cams; return t < 2.6 ? C.plot : t < 4 ? C.docs : t < 5.8 ? C.docA : t < 7 ? C.docB : t < 8.2 ? C.docs : t < 10.2 ? C.stack : C.lock; }
function sceneAt(t) {
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3; K.reset();
  K.plot.set(P(t, 0, 1.4)); K.pegs.set(P(t, 0.2, 2.4));
  K.docs.A.set(P(t, 2.4, 3.2)); K.docs.B.set(P(t, 2.7, 3.5));
  K.fields.forEach((f, i) => K.docs.A.highlight(f, P(t, 4 + i * 0.3, 4.3 + i * 0.3) * (1 - P(t, 5.4, 5.7))));
  K.stamp.A.set(P(t, 5.0, 6.0)); K.stamp.B.set(P(t, 6.2, 7.2));
  K.stack.set(P(t, 8.4, 10), 6);
  K.lock.set(P(t, 10.3, 10.9)); K.lock.open(P(t, 11.2, 11.9));
  stage.setCam(camAt(camFor(t)));
}
window.renderAt = function (t) {
  sceneAt(t);
  O.base(stage.render()); O.mark(mark);
};
window.__anchors = () => ({ A_owner: K.docs.A.fieldAnchor('owner'), A_area: K.docs.A.fieldAnchor('area'), A_stamp: K.docs.A.stampAnchor(), A_top: K.docs.A.topAnchor(), B_stamp: K.docs.B.stampAnchor(), stackTop: K.stack.top(5), lock: K.lock.pos });
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
