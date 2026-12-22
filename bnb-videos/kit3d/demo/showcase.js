// Kit showcase: renderAt(n) draws shot n, one per topic asset, to check the kit. Not a video.
import * as THREE from 'three';
import { createStage, BRAND } from '../kit/core.js';
import { buildHouse, overlays } from '../kit/house.js';
import { topicAssets } from '../kit/assets.js';
import { createOverlay } from '../kit/ui.js';

const LOOKQ = new URLSearchParams(location.search).get('look') || 'golden'; const stage = createStage({ look: LOOKQ });
const O = createOverlay(document.getElementById('c')); const mark = document.getElementById('mark');
const plan1 = await (await fetch('../plans/20x30_2bhk.json')).json(), plan2 = await (await fetch('../plans/30x40_duplex.json')).json();
const SHOTS = [];
function shot(title, sub, build) { SHOTS.push({ title, sub, build }); }
let current = null;
function reset() { if (current) stage.scene.remove(current); current = new THREE.Group(); stage.scene.add(current); return current; }

shot('Y01 · 20×30 house', 'plan kit + furniture + landscape', () => { const g = reset(); const h = buildHouse(plan1); g.add(h.root); h.buildIn(99, {}); stage.setCam({ s: 19, yaw: -0.97, pitch: 0.92, tx: 1080, ty: 520 }); return h; });
shot('Y02 · 30×40 duplex', 'two storeys, upper floor lifted', () => { const g = reset(); const h = buildHouse(plan2, { storeyH: 9 }); g.add(h.root); h.buildIn(99, {}); h.storeys[1].group.position.y = 15;
  stage.setCam({ s: 10.5, yaw: -0.85, pitch: 0.95, tx: 1080, ty: 600 }); return h; });
shot('Y04 · elevation ideas', 'facade fins, chajja, parapet + sun path', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); p.wallH = 10; p.furniture = []; const h = buildHouse(p); g.add(h.root); h.buildIn(99, {});
  const A = topicAssets(h); const f = A.facade({ x0: 1, x1: 19, y: 3, h: 10, style: 'fins' }); f.set(1); const s = A.sunPath(); s.set(1, 0.3); stage.setCam({ s: 17, yaw: -0.35, pitch: 1.2, tx: 1060, ty: 640 }); return h; });
shot('Y05 · Vaastu basics', 'heritage palette, compass rose, kolam', () => { const g = reset(); const h = buildHouse(plan1); g.add(h.root); h.buildIn(99, {}); const A = topicAssets(h); A.heritageLook(stage);
  A.compass({ x: -9, y: 15, r: 6 }).set(1); A.kolam({ x: 10, y: 1.5, r: 1.3 }).set(1); stage.setCam({ s: 15, yaw: -0.97, pitch: 0.95, tx: 1120, ty: 540 }); return h; });
shot('Y06 · leaking terrace', 'roof slab cut-away, layers, outlets, ponding', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); const h = buildHouse(p); g.add(h.root); h.buildIn(99, {}); const A = topicAssets(h);
  const tr = A.terrace({}); tr.set(1); tr.pond(0.7); tr.showCrack(1); stage.setCam({ s: 19, yaw: -0.9, pitch: 0.85, tx: 1080, ty: 600 }); return h; });
shot('Y07 · construction mistakes', 'site stages: footings → columns → slab → bricks', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); p.rooms = []; p.walls = []; p.doors = []; p.windows = []; p.furniture = []; const h = buildHouse(p); g.add(h.root); h.buildIn(99, {});
  const A = topicAssets(h); const s = A.site({}); s.set(4.6); stage.setCam({ s: 17, yaw: -0.85, pitch: 0.95, tx: 1080, ty: 560 }); return h; });
shot('Y08 · cost calculator', 'massing grows with floors', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); p.rooms = []; p.walls = []; p.doors = []; p.windows = []; p.furniture = []; const h = buildHouse(p); g.add(h.root); h.buildIn(99, {});
  const A = topicAssets(h); A.massing({}).set(2.6); stage.setCam({ s: 13, yaw: -0.85, pitch: 1.0, tx: 1180, ty: 640 }); return h; });
shot('Y09 · cement by type', 'unbranded bags, pallet, mixer', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); p.rooms = []; p.walls = []; p.doors = []; p.windows = []; p.furniture = []; const h = buildHouse(p); g.add(h.root); h.buildIn(99, {});
  const A = topicAssets(h); A.pallet({ x: 7, y: 12 }).set(1); [['OPC', 0], ['PPC', 1], ['PSC', 2]].forEach(([t, i]) => A.cementBag({ x: 5.4 + i * 1.9, y: 12, z: 0.7, type: t, note: 'by type, not brand', rot: (i - 1) * 0.08 }).set(1));
  A.cementBag({ x: 7, y: 12, z: 1.6, type: 'OPC' }).set(1); A.mixer({ x: 14, y: 20 }).set(1); stage.setCam({ s: 34, yaw: -0.6, pitch: 0.8, tx: 1100, ty: 560, target: h.W(9, 14, 0) }); return h; });
shot('Y10 · khata A vs B', 'sample documents, stamp, boundary pegs', () => { const g = reset(); const p = JSON.parse(JSON.stringify(plan1)); p.rooms = []; p.walls = []; p.doors = []; p.windows = []; p.furniture = []; const h = buildHouse(p); g.add(h.root); h.buildIn(99, {});
  const A = topicAssets(h); A.pegs([[0, 0], [20, 0], [20, 30], [0, 30]]).set(1); A.document({ x: 6, y: 14, title: 'KHATA · A', lines: ['Property ID ———', 'Owner ———', 'Ward ———'] }).set(1); A.document({ x: 14, y: 16, title: 'KHATA · B', lines: ['Property ID ———', 'Owner ———', 'Ward ———'] }).set(1);
  A.stamp({ x: 9.5, y: 10, z: 0.1, text: 'A' }).set(1); stage.setCam({ s: 22, yaw: -0.5, pitch: 0.95, tx: 1060, ty: 600 }); return h; });

window.SHOTS = SHOTS.length;
window.renderAt = (n) => { const S = SHOTS[n]; topicAssets({ W: () => new THREE.Vector3(), root: new THREE.Group() }).resetLook(stage); const h = S.build(); const img = stage.render(); O.base(img);
  O.card(120, 140, S.title, S.sub, 1, BRAND.orange, 640); O.mark(mark); O.grain(n); };
await document.fonts.load('700 40px Cormorant'); await document.fonts.ready; window.READY = true; window.GPU = stage.gpu;
