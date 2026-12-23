// Throwaway check page for kit/vaastu.js + plans/30x40_y05.json on the warm tile.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createStage, monoSkin } from '../kit/core.js';
import { buildHouse } from '../kit/house.js';
import { buildCity } from '../kit/city.js';
import { buildGarden } from '../kit/garden.js';
import { createOverlay, U } from '../kit/ui.js';
import { compassRose, zones, kolam, road, sump, overheadTank, beam } from '../kit/vaastu.js';

const plan = await (await fetch('../plans/30x40_y05.json')).json();
const stage = createStage({ look: 'sand' }); const O = createOverlay(document.getElementById('c')); const mark = document.getElementById('mark');
const house = buildHouse(plan); const W = house.W; const PW = 30, PD = 40;
const WARM = { dark: '#8E4524', light: '#FFE1C2', mint: '#B3A35E' }, WARM2 = { dark: '#B5714A', light: '#EDBD92', mint: '#BDAE70' };
monoSkin(house.plot, WARM); house.trees.forEach((tr) => monoSkin(tr.g, WARM)); (house.hedge || []).forEach((h) => monoSkin(h.g, WARM));
const city = buildCity(W, { pw: PW, pd: PD }), garden = buildGarden(W, { pw: PW, pd: PD }); stage.scene.add(city.group, garden.group);
city.group.scale.x = -1; garden.group.scale.x = -1; monoSkin(city.group, WARM2); monoSkin(garden.group, WARM2);
const LIFT = new THREE.Vector3(0, 1.6, 0), M = 3.2, TH = 2.4, TW = PW + 2 * M, TD = PD + 2 * M;
const rr = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
const tileRoot = new THREE.Group(); tileRoot.position.copy(LIFT); stage.scene.add(tileRoot); tileRoot.add(house.root);
{ const tile = new THREE.Mesh(new RoundedBoxGeometry(TW, TH, TD, 6, 1.4), new THREE.MeshStandardMaterial({ color: '#F2B88A', roughness: 0.5 })); tile.castShadow = tile.receiveShadow = true;
  tile.position.copy(W(PW / 2, PD / 2, 0)).add(new THREE.Vector3(0, -TH / 2 - 0.02, 0)); tileRoot.add(tile);
  const ow = TW - 2.2, od = TD - 2.2, lw = 0.32; const sh = rr(ow, od, 2.2); sh.holes.push(rr(ow - 2 * lw, od - 2 * lw, 2.2 - lw));
  const g = new THREE.ShapeGeometry(sh, 24); const pos = g.attributes.position, col = []; const c1 = new THREE.Color('#FFC044'), c2 = new THREE.Color('#FF3A1C');
  for (let k = 0; k < pos.count; k++) { const q = (pos.getX(k) / ow + 0.5) * 0.6 + (pos.getY(k) / od + 0.5) * 0.4; const c = c1.clone().lerp(c2, q); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); const strip = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); strip.rotation.x = -Math.PI / 2;
  strip.position.copy(W(PW / 2, PD / 2, 0)).add(new THREE.Vector3(0, 0.03, 0)); tileRoot.add(strip); }
stage.ground.position.y = -TH - 0.03;
// vaastu pieces: plan-level pieces ride on the tile; the big compass lies on the ground around the tile
const rose = compassRose(W, [15, 20], 31, { letterR: 1.0, letterSize: 0.2 }); rose.g.position.y = -0.7; tileRoot.add(rose.g);   // big rose around the tile, just below the tile top
const Z = zones(W, plan.foot); tileRoot.add(Z.g);
const K = kolam(W, [16.5, 1.95], 3.7); tileRoot.add(K.g);
const R = road(W, [PW, PD]); R.g.position.y = -0.1; tileRoot.add(R.g);
const S = sump(W, [26.5, 1.9]); tileRoot.add(S.g);
const T = overheadTank(W, [5, 34], 5.6); tileRoot.add(T.g);
const B = beam(W, 1, 30.5, 15, 30.5, 4.9); tileRoot.add(B.g);
const P = U.prog;
window.renderAt = function (t) {
  city.set(1000); garden.set(1000); city.group.scale.y = 0.3;
  house.buildIn(1000, { slab: [0, 0.1], shell: [0, 0.1], rooms: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], door: [0, 0.1], window: [0, 0.1], landscape: [0, 0.1] });
  K.set(P(t, 0.2, 3.0)); K.setAlpha(1);
  rose.set(P(t, 2.0, 3.0)); rose.setNorth(0); rose.rotate(-1.2 * (1 - U.easeOut(P(t, 2.2, 4.0))));
  Z.reset(); Z.setNorth(0); const zs = ['NE', 'SE', 'SW', 'NW', 'C'];
  if (t > 4 && t < 7.2) { Z.grid(P(t, 4, 4.4) * (1 - P(t, 6.8, 7.2))); zs.forEach((n, i) => Z.glow(n, U.bump(t, 4.3 + i * 0.6, 0.45), i === 4 ? '#2BA39A' : undefined)); }
  R.setSide(4 * U.easeOut(P(t, 7.2, 9.0)) % 4); R.g.visible = t > 6.9;
  S.set(P(t, 9.0, 10.0)); T.set(P(t, 9.4, 10.3)); T.load(P(t, 10.2, 10.8));
  B.set(P(t, 11.0, 11.4), P(t, 11.3, 11.6));
  stage.setCam({ s: t < 3 ? 40 : 17, yaw: -0.78, pitch: 0.82, tx: 960, ty: 560, target: (t < 3 ? W(16.5, 3, 0) : W(15, 20, 0)).add(LIFT) });
  O.base(stage.render()); O.mark(mark);
  // 2D labels on glowing zones
  zs.forEach((n, i) => { const a = U.bump(t, 4.3 + i * 0.6, 0.45); if (a < 0.05) return; const c = Z.label(n); const p = stage.project(W(c[0], c[1], 1).add(LIFT)); O.tag(n, p[0], p[1], 34, '#fff', i === 4 ? '#2BA39A' : '#EF4B06', a, 1); });
};
await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
