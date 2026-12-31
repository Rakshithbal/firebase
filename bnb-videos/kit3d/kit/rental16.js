// Y16 rental kit: a generic G+2 building on the 30×40 plot for "30x40 G+2 house plan with rental floors".
// Three stacked floors in cut-away (low front wall, simple rooms: living, two bedrooms, dining, bath, kitchen), each floor its own
// home; per-floor colour coding (owner = orange, rental A = sand, rental B = sky); a dog-leg entry stair along the right side of the
// plot (can slide in from the middle of the building, red → teal), landings with a door to each flat, landing windows, a compound wall
// with a car gate and a small pedestrian gate, a bike strip, a meter board with one meter per home + colour-coded lines to each flat's
// board, roof tanks (one per home) + solar panels, a service shaft with access panels, water lines (shared red → separate teal),
// a column grid (one column can jog sideways), footing pads, 3D SAMPLE boards (soil check, plan, certificate), walking-arrow chevrons.
// No sizes, setbacks, heights or rules are implied: the layout is a generic example. Every set(...) is a pure function; call reset() per frame.
//
// Coordinates: plan feet like house.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two front-facing surfaces share a plane — decals ≥ 0.04 ft proud with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', RED = '#D93A2B', TEAL = '#2BB3A8';
export const FLOOR_COL = ['#EF4B06', '#E6C08A', '#8FC0EA'];      // owner · rental A · rental B
export const FLOOR_NAME = ['ground', 'first', 'second'];
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

// ---- board textures (paper colours only; no remapped warm strings)
function boardTex(kind) {
  return tex(1024, 720, (x, w, h) => {
    x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(16, 16, w - 32, h - 32);
    x.fillStyle = '#3F4A57'; x.fillRect(16, 16, w - 32, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const T = { soil: ['SOIL CHECK', 'BEFORE THE STRUCTURAL DESIGN'], plan: ['SAMPLE PLAN', 'SAMPLE  ·  NOT A REAL APPROVAL'], cert: ['COMPLETION / OCCUPANCY', 'CERTIFICATE  ·  SAMPLE  ·  NOT A REAL DOCUMENT'] }[kind];
    x.font = '800 66px Inter, Arial'; x.fillText(T[0], w / 2, 82); x.fillStyle = '#7A6656'; x.font = '700 28px Inter, Arial'; x.fillText(T[1], w / 2, 184);
    if (kind === 'soil') { const L = ['#C9A27A', '#B38459', '#9C7050', '#86603F']; L.forEach((c, i) => { x.fillStyle = c; x.fillRect(120, 240 + i * 100, 784, 100); });
      x.strokeStyle = '#3F4A57'; x.lineWidth = 12; x.beginPath(); x.moveTo(512, 230); x.lineTo(512, 650); x.stroke(); x.fillStyle = '#EF4B06'; x.beginPath(); x.arc(512, 650, 22, 0, 7); x.fill();
      x.fillStyle = '#FBF6EE'; x.font = '700 30px Inter, Arial'; x.textAlign = 'left'; ['top soil', 'layer', 'layer', 'firm layer'].forEach((s, i) => x.fillText(s, 150, 290 + i * 100)); }
    if (kind === 'plan') { ['G', '1', '2'].forEach((s, i) => { const x0 = 90 + i * 300; x.strokeStyle = '#3F4A57'; x.lineWidth = 8; x.strokeRect(x0, 250, 240, 330);
        x.lineWidth = 4; x.beginPath(); x.moveTo(x0, 400); x.lineTo(x0 + 240, 400); x.moveTo(x0 + 120, 250); x.lineTo(x0 + 120, 400); x.moveTo(x0 + 160, 400); x.lineTo(x0 + 160, 580); x.stroke();
        x.fillStyle = '#9C8C7C'; x.fillRect(x0 + 250, 250, 24, 150); x.fillStyle = '#3F4A57'; x.font = '800 44px Inter, Arial'; x.textAlign = 'center'; x.fillText(s, x0 + 120, 630); x.font = '700 24px Inter, Arial'; x.fillText('HOME', x0 + 60, 490); });
      x.save(); x.translate(512, 420); x.rotate(-0.5); x.fillStyle = 'rgba(217,58,43,0.14)'; x.font = '800 120px Inter, Arial'; x.fillText('SAMPLE', 0, 0); x.restore(); }
    if (kind === 'cert') { x.textAlign = 'left'; for (let i = 0; i < 5; i++) { const y = 270 + i * 70; x.fillStyle = '#B9AA98'; x.fillRect(90, y - 10, 150, 20); x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(270, y + 10); x.lineTo(700, y + 10); x.stroke(); }
      x.strokeStyle = '#3F4A57'; x.lineWidth = 8; x.beginPath(); x.arc(840, 420, 86, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(840, 420, 66, 0, 7); x.stroke();
      x.save(); x.translate(512, 470); x.rotate(-0.45); x.fillStyle = 'rgba(217,58,43,0.14)'; x.font = '800 120px Inter, Arial'; x.textAlign = 'center'; x.fillText('SAMPLE', 0, 0); x.restore(); }
  });
}

export function buildRental(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = [];
  const PL = 1.2, FH = 10, BX0 = 1.5, BX1 = 23.8, BY0 = 8, BY1 = 35, RT = PL + 3 * FH;
  const zb = (k) => PL + k * FH;
  const wallM = std('#F1E6D6', { roughness: 0.9 }), slabM = std('#D8CBB9', { roughness: 0.75 }), plinthM = std('#CDBFAE', { roughness: 0.9 });
  const glassM = std('#F3C68C', decal({ roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 }));
  const fixM = std('#FAF7F2', { roughness: 0.45 }), woodM = std('#9A6A48', { roughness: 0.7 }), fabM = std('#C98A5C', { roughness: 0.95 }), softM = std('#EFE3D2', { roughness: 0.95 }), counterM = std('#7E756C', { roughness: 0.5 });
  const ghostMats = [wallM, slabM, plinthM, glassM, fixM, woodM, fabM, softM, counterM];

  // ---- plinth
  const plinth = box(root, BX0 - 0.4, BX1 + 0.4, BY0 - 0.4, BY1 + 0.4, 0, PL, plinthM);

  // ---- three floors (g = position / drop / separation; r = content)
  const floors = [0, 1, 2].map((k) => {
    const g = add(new THREE.Group()); const r = new THREE.Group(); g.add(r);
    const plateM = std('#EDE2D2', { roughness: 0.85 }), bandM = std('#D8CBB9', { roughness: 0.6 }), doorM = std('#7A4A2C', { roughness: 0.6 }), dbM = std('#9AA4B0', { roughness: 0.5 });
    const own = [plateM, bandM, doorM, dbM]; ghostMats.push(plateM, bandM, doorM, dbM);
    const S = FH - 0.6;
    box(r, BX0 + 0.5, BX1 - 0.5, BY0 + 0.5, BY1 - 0.5, 0, 0.3, plateM);
    box(r, BX0, BX1, BY1 - 0.5, BY1, 0, S, wallM);                       // back wall
    box(r, BX0, BX0 + 0.5, BY0, BY1 - 0.5, 0, S, wallM);                 // left wall
    box(r, BX1 - 0.5, BX1, BY0, 8.6, 0, S, wallM);                       // right wall (door gap 8.6..10.2)
    box(r, BX1 - 0.5, BX1, 10.2, BY1 - 0.5, 0, S, wallM);
    box(r, BX1 - 0.5, BX1, 8.6, 10.2, 7.25, S, wallM);                   // lintel
    const door = box(r, BX1 - 0.04, BX1 + 0.09, 8.7, 10.1, 0.3, 7.15, doorM);
    box(r, BX1 + 0.09, BX1 + 0.22, 8.5, 10.3, 7.15, 7.45, woodM);
    // low front wall (cut-away); the ground floor has the owner's front door gap
    if (k === 0) { box(r, BX0 + 0.5, 15.8, BY0, BY0 + 0.5, 0, 2.6, wallM); box(r, 18.4, BX1 - 0.5, BY0, BY0 + 0.5, 0, 2.6, wallM); }
    else box(r, BX0 + 0.5, BX1 - 0.5, BY0, BY0 + 0.5, 0, 2.6, wallM);
    // low partitions
    const pt = (x0, x1, y0, y1) => box(r, x0, x1, y0, y1, 0.3, 2.4, wallM);
    pt(10.85, 11.15, BY0 + 0.5, 14); pt(10.85, 11.15, 16.5, 26); pt(10.85, 11.15, 28.5, BY1 - 0.5);
    pt(BX0 + 0.5, 6, 20.15, 20.45); pt(8, 10.85, 20.15, 20.45); pt(11.15, 17.5, 20.15, 20.45);
    pt(17.35, 17.65, 20.45, 23); pt(17.35, 17.65, 25.2, BY1 - 0.5); pt(17.65, BX1 - 0.5, 26.6, 26.9);
    // DB stub + the flat's own board (faces +x, toward the living room)
    box(r, 10.85, 11.25, 9.0, 11.2, 0.3, 6.4, wallM); const db = box(r, 11.25, 11.55, 9.5, 10.7, 3.9, 5.5, dbM);
    // living (front right): sofa against the partition, coffee table
    box(r, 13, 19, 17.7, 19.4, 0.3, 1.5, fabM); box(r, 13, 19, 19.4, 19.95, 0.3, 3.2, fabM); box(r, 14.8, 17.2, 14.2, 15.8, 0.3, 1.3, woodM);
    // bedrooms (left): bed frame + mattress + headboard
    [[13.6, 19.9], [26.2, 32.5]].forEach(([y0, y1]) => { box(r, 3, 8.6, y0, y1, 0.3, 1.5, woodM); box(r, 3.15, 8.45, y0 + 0.15, y1 - 0.6, 1.5, 1.95, softM); box(r, 3, 8.6, y1 - 0.45, y1, 1.5, 3.7, woodM); });
    // dining
    box(r, 12.5, 16, 25, 29, 2.3, 2.6, woodM); [[12.8, 25.3], [15.7, 25.3], [12.8, 28.7], [15.7, 28.7]].forEach(([x, y]) => box(r, x - 0.12, x + 0.12, y - 0.12, y + 0.12, 0.3, 2.3, woodM));
    // bath (back right, next to the shaft): WC, basin, shower tray
    box(r, 21.6, 22.9, 21.1, 22.5, 0.3, 1.6, fixM); box(r, 18.2, 19.6, 21.0, 22.0, 2.0, 2.6, fixM); box(r, 18.7, 19.1, 21.3, 21.7, 0.3, 2.0, fixM); box(r, 19.9, 23.2, 24.4, 26.4, 0.3, 0.5, fixM);
    // kitchen (back right): L counter
    box(r, 21.3, 23.25, 27.0, 34.45, 0.3, 3.0, counterM); box(r, 17.7, 21.3, 32.5, 34.45, 0.3, 3.0, counterM); box(r, 21.2, 23.28, 26.95, 34.48, 3.0, 3.18, fixM); box(r, 17.65, 21.2, 32.45, 34.48, 3.0, 3.18, fixM);
    // windows (outer faces, proud)
    [[4, 9], [14, 19]].forEach(([a, b]) => box(r, a, b, BY1, BY1 + 0.07, 3, 6.6, glassM));
    [[12, 17], [26, 31]].forEach(([a, b]) => box(r, BX0 - 0.07, BX0, a, b, 3, 6.6, glassM));
    box(r, BX1, BX1 + 0.07, 29, 32.5, 3, 6.6, glassM);
    // slab + colour band
    box(r, BX0 - 0.3, BX1 + 0.3, BY0 - 0.3, BY1 + 0.3, S, FH, slabM); box(r, BX0 - 0.44, BX1 + 0.44, BY0 - 0.44, BY1 + 0.44, S + 0.1, FH - 0.16, bandM);
    const base = { plate: plateM.color.clone(), band: bandM.color.clone(), door: doorM.color.clone(), db: dbM.color.clone() };
    const F = { g, r, k, door, own,
      centre: [12.7, 21.5, zb(k) + 5], doorPt: [BX1 + 0.2, 9.4, zb(k) + 4], dbPt: [11.6, 10.1, zb(k) + 4.7],
      set(p, sep = 0) { p = clamp(p); g.visible = p > 0.01; const e = p >= 1 ? 1 : backOut(p); g.position.copy(P(0, 0, zb(k) + sep + 16 * (1 - e))); },
      tint(col, a = 1) { a = clamp(a); const c = new THREE.Color(col); plateM.color.copy(base.plate).lerp(c, 0.5 * a); bandM.color.copy(base.band).lerp(c, a);
        bandM.emissive.copy(c); bandM.emissiveIntensity = 0.35 * a; plateM.emissive.copy(c); plateM.emissiveIntensity = 0.06 * a; },
      doorGlow(col, a = 1) { a = clamp(a); const c = new THREE.Color(col); doorM.color.copy(base.door).lerp(c, a); doorM.emissive.copy(c); doorM.emissiveIntensity = 0.45 * a; },
      dbGlow(col, a = 1) { a = clamp(a); const c = new THREE.Color(col); dbM.color.copy(base.db).lerp(c, a); dbM.emissive.copy(c); dbM.emissiveIntensity = 0.5 * a; },
      clear() { plateM.color.copy(base.plate); bandM.color.copy(base.band); doorM.color.copy(base.door); dbM.color.copy(base.db); own.forEach((m) => { m.emissiveIntensity = 0; }); } };
    resets.push(() => { F.set(1); F.clear(); });
    return F;
  });
  const stack = (p, sep = 0) => floors.forEach((f, k) => f.set(prog(p, k * 0.29, k * 0.29 + 0.42), sep * k));

  // ---- roof (rides on the top floor): parapet, tank platform + one tank per home, solar panels
  const roof = new THREE.Group(); floors[2].g.add(roof); const RZ = FH;
  [[BX0 - 0.3, BX1 + 0.3, BY0 - 0.3, BY0 + 0.05], [BX0 - 0.3, BX1 + 0.3, BY1 - 0.05, BY1 + 0.3], [BX0 - 0.3, BX0 + 0.05, BY0 + 0.05, BY1 - 0.05], [BX1 - 0.05, BX1 + 0.3, BY0 + 0.05, BY1 - 0.05]]
    .forEach(([a, b, c, d]) => box(roof, a, b, c, d, RZ, RZ + 2.4, wallM));
  const tankG = new THREE.Group(); roof.add(tankG); box(tankG, 3, 13.6, 29, 34, RZ, RZ + 1.0, slabM);
  const TX = [4.8, 8.3, 11.8], TY = 31.5;
  const tanks = TX.map((x) => { const m = std('#E9E4DA', { roughness: 0.6 }); ghostMats.push(m); const c = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3.8, 28), m); c.position.copy(P(x, TY, RZ + 1.0 + 1.9)); c.castShadow = c.receiveShadow = true; tankG.add(c);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.3, 18), std('#4A5563')); lid.position.copy(P(x, TY, RZ + 1.0 + 3.8 + 0.15)); tankG.add(lid); return { c, m }; });
  const solarG = new THREE.Group(); roof.add(solarG); const panelM = std('#21456E', { roughness: 0.25, metalness: 0.35 }), frameM = std('#AEB8C4', { roughness: 0.5, metalness: 0.4 });
  [24.6, 29.4].forEach((y) => { const row = new THREE.Group(); row.position.copy(P(18.6, y, RZ + 1.6)); solarG.add(row);
    const pnl = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.16, 3.2), panelM); pnl.rotation.x = -0.36; pnl.castShadow = true; row.add(pnl);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.12, 3.4), frameM); edge.rotation.x = -0.36; edge.position.y = -0.1; row.add(edge);
    [-3.5, 3.5].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.6, 0.2), frameM); leg.position.set(dx, -0.8, 0.9); row.add(leg); const l2 = leg.clone(); l2.scale.y = 0.4; l2.position.set(dx, -1.3, -0.9); row.add(l2); }); });
  const dropIn = (g, p) => { p = clamp(p); g.visible = p > 0.01; const e = p >= 1 ? 1 : backOut(p); g.position.y = 9 * (1 - e); };
  const roofItems = { tanks: { set(p) { dropIn(tankG, p); }, tint(a, cols = FLOOR_COL) { tanks.forEach(({ m }, i) => { m.color.set('#E9E4DA').lerp(new THREE.Color(cols[i]), clamp(a)); }); }, pos: TX.map((x) => [x, TY, RT + 5]) },
    solar: { set(p) { dropIn(solarG, p); }, pos: [18.6, 27, RT + 3] } };
  resets.push(() => { roofItems.tanks.set(0); roofItems.tanks.tint(0); roofItems.solar.set(0); });

  // ---- entry stair along the right side (dog-leg: flight A up +y, mid landing, flight B back to the next floor's landing)
  const stairM = std('#E8DCCB', { roughness: 0.8, emissive: new THREE.Color(0), emissiveIntensity: 0 }), railM = std('#4A5563', { roughness: 0.4, metalness: 0.4 });
  const stairG = add(new THREE.Group()); const SX0 = 24.3, SX1 = 28.9, LY0 = 7.6, LY1 = 10.6, MY0 = 18, MY1 = 20.3, NS = 8, SD = (MY0 - LY1) / NS, SH = 5 / NS;
  for (let k = 0; k <= 2; k++) { const z = zb(k);
    box(stairG, SX0, SX1, LY0, LY1, k === 0 ? 0 : z - 0.45, z + 0.3, stairM);
    box(stairG, SX1 - 0.14, SX1, LY0, LY1, z + 0.3, z + 3.3, railM);
    if (k === 2) break;
    for (let i = 0; i < NS; i++) { const top = z + 0.3 + (i + 1) * SH; box(stairG, SX0 + 0.1, 26.5, LY1 + i * SD, LY1 + (i + 1) * SD, top - 1.0, top, stairM); }
    box(stairG, SX0, SX1, MY0, MY1, z + 4.6, z + 5.3, stairM); box(stairG, SX1 - 0.14, SX1, MY0, MY1, z + 5.3, z + 8.3, railM);
    for (let i = 0; i < NS; i++) { const top = z + 5.3 + (i + 1) * SH; box(stairG, 26.7, SX1 - 0.1, MY0 - (i + 1) * SD, MY0 - i * SD, top - 1.0, top, stairM); } }
  const towerG = new THREE.Group(); stairG.add(towerG);
  box(towerG, SX0, SX1 + 0.3, MY1, MY1 + 0.45, 0, RT, wallM);
  box(towerG, SX1 - 0.05, SX1 + 0.3, LY0 - 0.3, LY0, 0, RT, wallM);
  const winM = std('#4F7096', decal({ roughness: 0.25, emissive: new THREE.Color('#FFD27A'), emissiveIntensity: 0 }));
  const wins = [0, 1].map((k) => box(towerG, 25.2, 28.0, MY1 - 0.07, MY1, zb(k) + 6.3, zb(k) + 9.3, winM));
  const stair = { g: stairG,
    set(p) { p = clamp(p); stairG.visible = p > 0.01; stairG.scale.y = Math.max(0.001, ease(p)); },
    mid(m) { m = clamp(m); stairG.position.x = -14.2 * (1 - ease(m)); towerG.visible = m > 0.97; },
    tint(col, a = 1) { a = clamp(a); stairM.color.set('#E8DCCB').lerp(new THREE.Color(col), a); stairM.emissive.set(col); stairM.emissiveIntensity = 0.28 * a; },
    windows(a) { winM.emissiveIntensity = 1.4 * clamp(a); winM.color.set('#4F7096').lerp(new THREE.Color('#FFE6B8'), clamp(a)); },
    landing: [0, 1, 2].map((k) => [26.6, 9.1, zb(k) + 0.6]), midLanding: [0, 1].map((k) => [26.6, 19.1, zb(k) + 5.6]), winPt: [0, 1].map((k) => [26.6, MY1, zb(k) + 7.8]), foot: [26.6, 7.6, 1.5] };
  resets.push(() => { stair.set(1); stair.mid(1); stair.tint('#E8DCCB', 0); stair.windows(0); });

  // ---- compound wall, car gate, small pedestrian gate
  const cwM = std('#E2D6C6', { roughness: 0.9 }), gateM = std('#3E4B5B', { roughness: 0.45, metalness: 0.5 });
  const cwall = new THREE.Group(); root.add(cwall); const CH = 3.4;
  [[0, 2.2], [12.6, 24.3], [28.7, 30]].forEach(([a, b]) => box(cwall, a, b, 0, 0.5, 0, CH, cwM));
  box(cwall, 0, 0.5, 0.5, 39.5, 0, CH, cwM); box(cwall, 29.5, 30, 0.5, 39.5, 0, CH, cwM); box(cwall, 0, 30, 39.5, 40, 0, CH, cwM);
  [[2.2, 7.4], [7.4, 12.6]].forEach(([a, b]) => { box(cwall, a + 0.1, b - 0.1, 0.17, 0.33, 0.3, 4.0, gateM); });
  const pedG = new THREE.Group(); pedG.position.copy(P(24.4, 0.25, 0)); cwall.add(pedG);
  box(pedG, 0.1, 4.2, -0.08, 0.08, 0.3, 4.0, std('#EF4B06', { roughness: 0.5, metalness: 0.3 }));
  const gate = { set(p) { cwall.visible = clamp(p) > 0.01; cwall.scale.y = Math.max(0.001, ease(p)); }, open(a) { pedG.rotation.y = -1.35 * ease(a); }, ped: [26.5, 0.3, 4.6], car: [7.4, 0.3, 4.6] };
  resets.push(() => { gate.set(1); gate.open(0); });

  // ---- bike strip (dashed outline decal + three simple bikes)
  const bikeG = add(new THREE.Group()); const lineM = new THREE.MeshBasicMaterial(decal({ color: TEAL, toneMapped: false }));
  for (let i = 0; i < 9; i++) { const x0 = 13.4 + i * 0.9; box(bikeG, x0, x0 + 0.5, 1.5, 1.65, 0.04, 0.1, lineM); box(bikeG, x0, x0 + 0.5, 5.55, 5.7, 0.04, 0.1, lineM); }
  for (let i = 0; i < 4; i++) { const y0 = 1.5 + i * 1.08; box(bikeG, 13.3, 13.45, y0, y0 + 0.6, 0.04, 0.1, lineM); box(bikeG, 21.5, 21.65, y0, y0 + 0.6, 0.04, 0.1, lineM); }
  const tyreM = std('#2B2F36', { roughness: 0.8 }), frameBM = std('#C9D3DE', { roughness: 0.4, metalness: 0.4 });
  const bikes = [15, 17.5, 20].map((x, i) => { const g = new THREE.Group(); g.position.copy(P(x, 3.6, 0)); bikeG.add(g);
    [-1.25, 1.25].forEach((dz) => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.13, 10, 26), tyreM); w.rotation.y = Math.PI / 2; w.position.set(0, 0.9, dz); w.castShadow = true; g.add(w); });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 2.5), frameBM); bar.position.set(0, 1.5, 0); bar.rotation.x = 0.12; g.add(bar);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.9), std('#2B2F36')); seat.position.set(0, 2.05, 0.4); g.add(seat);
    const hb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.12), frameBM); hb.position.set(0, 2.25, -1.1); g.add(hb);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), frameBM); fork.position.set(0, 1.55, -1.15); g.add(fork); return g; });
  const bikeStrip = { set(p) { p = clamp(p); bikeG.visible = p > 0.01; bikes.forEach((b, i) => { const k = backOut(prog(p, 0.25 + i * 0.2, 0.55 + i * 0.2)); b.visible = k > 0.01; b.scale.setScalar(Math.max(0.001, k)); }); }, pos: [17.5, 3.6, 2.6] };
  resets.push(() => bikeStrip.set(0));

  // ---- meter board (front, near the entrance): one meter per home, a strip in the floor colour
  const meterG = add(new THREE.Group()); const MX = [21.25, 22.15, 23.05];
  [20.75, 23.55].forEach((x) => box(meterG, x - 0.12, x + 0.12, 6.6, 6.84, 0, 5.4, railM));
  box(meterG, 20.6, 23.7, 6.56, 6.86, 1.6, 5.2, std('#D7DEE6', { roughness: 0.6 }));
  const meterMs = MX.map((x, i) => { const m = std('#F4F1EA', { roughness: 0.5 }); box(meterG, x - 0.36, x + 0.36, 6.34, 6.6, 2.4, 3.9, m);
    const s = std(FLOOR_COL[i], { roughness: 0.5, emissive: new THREE.Color(FLOOR_COL[i]), emissiveIntensity: 0 }); box(meterG, x - 0.36, x + 0.36, 6.3, 6.6, 3.95, 4.35, s); return s; });
  const meters = { set(p) { p = clamp(p); meterG.visible = p > 0.01; meterG.scale.y = Math.max(0.001, backOut(p)); }, glow(a) { meterMs.forEach((m) => { m.emissiveIntensity = 0.6 * clamp(a); }); }, pos: [22.15, 6.4, 3.6] };
  resets.push(() => { meters.set(0); meters.glow(0); });

  // ---- lines (tubes drawn progressively)
  const poly = (pts) => { const cp = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cp.add(new THREE.LineCurve3(P(...pts[i - 1]), P(...pts[i]))); return cp; };
  function tube(pts, color, r = 0.13, glow = 0.5) { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: new THREE.Color(color), emissiveIntensity: glow });
    const geo = new THREE.TubeGeometry(poly(pts), Math.max(40, pts.length * 30), r, 8, false); const me = add(new THREE.Mesh(geo, m)); me.castShadow = true; const n = geo.index.count;
    return { me, m, set(p) { p = clamp(p); me.visible = p > 0.005; geo.setDrawRange(0, Math.floor(n * p / 6) * 6); }, color(c) { m.color.set(c); m.emissive.set(c); } }; }
  const elec = [0, 1, 2].map((k) => { const xr = 21.7 + 0.42 * k, zl = zb(k) + 5.1, mx = MX[k];
    return tube([[mx, 6.42, 4.35], [mx, 6.42, 5.7], [xr, 7.45, 5.7], [xr, 7.45, zl], [xr, 9.4 + 0.25 * k, zl], [11.7, 9.4 + 0.25 * k, zl], [11.7, 10.1, zb(k) + 4.9]], FLOOR_COL[k], 0.12, 0.45); });
  const elecLines = { set(p) { elec.forEach((e, k) => e.set(prog(p, k * 0.12, 0.76 + k * 0.12))); } };
  resets.push(() => elecLines.set(0));
  // shaft outside the right wall (reachable from the side passage), translucent so its pipes read; access panels at each floor
  const shaftM = new THREE.MeshStandardMaterial({ color: '#BFD7E6', roughness: 0.3, transparent: true, opacity: 0.32, depthWrite: false, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  const shaftG = add(new THREE.Group()); const shaftBox = box(shaftG, 23.86, 25.3, 21.6, 25.6, PL, RT + 0.6, shaftM); shaftBox.castShadow = false;
  [[23.86, 25.36, 21.5, 21.66], [23.86, 25.36, 25.54, 25.7]].forEach(([a, b, c, d]) => box(shaftG, a, b, c, d, PL, RT + 0.6, std('#C9C0B4')));
  const accessM = std(ORANGE, decal({ roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }));
  [0, 1, 2].forEach((k) => box(shaftG, 25.3, 25.38, 22.1, 25.1, zb(k) + 2.2, zb(k) + 6.4, accessM));
  const shaft = { set(p) { p = clamp(p); shaftG.visible = p > 0.01; shaftG.scale.y = Math.max(0.001, ease(p)); }, glow(a) { shaftM.emissiveIntensity = 0.5 * clamp(a); shaftM.opacity = 0.32 + 0.2 * clamp(a); }, panels(a) { accessM.emissiveIntensity = 0.7 * clamp(a); accessM.color.set('#B9C2CC').lerp(new THREE.Color(ORANGE), clamp(a)); },
    pos: [24.6, 23.6, RT * 0.5], panel: [0, 1, 2].map((k) => [25.4, 23.6, zb(k) + 4.3]) };
  resets.push(() => { shaft.set(1); shaft.glow(0); shaft.panels(0); });
  // water: three separate lines (tank → roof → shaft → that floor's bath) and the one shared line they replace
  const water = [0, 1, 2].map((k) => { const x = TX[k], px = 24.25 + 0.42 * k, zl = zb(k) + 6.6;
    return tube([[x, TY - 1.5, RT + 1.6], [x, 27.6 - 0.6 * k, RT + 1.6], [x, 27.6 - 0.6 * k, RT + 0.5], [px, 27.6 - 0.6 * k, RT + 0.5], [px, 23.6, RT + 0.5], [px, 23.6, zl], [22.9, 23.6, zl]], TEAL, 0.14, 0.4); });
  const shared = [tube([[TX[1], TY - 1.5, RT + 1.6], [TX[1], 27, RT + 1.6], [TX[1], 27, RT + 0.5], [24.6, 27, RT + 0.5], [24.6, 23.6, RT + 0.5], [24.6, 23.6, PL + 6.6], [22.9, 23.6, PL + 6.6]], RED, 0.2, 0.5),
    ...[1, 2].map((k) => tube([[24.6, 23.6, zb(k) + 6.6], [22.9, 23.6, zb(k) + 6.6]], RED, 0.15, 0.5))];
  const waterLines = { set(p) { water.forEach((w, k) => w.set(prog(p, k * 0.1, 0.8 + k * 0.1))); }, shared(p) { shared[0].set(p); shared[1].set(prog(p, 0.75, 1)); shared[2].set(prog(p, 0.55, 0.8)); } };
  resets.push(() => { waterLines.set(0); waterLines.shared(0); });

  // ---- column grid (per-floor segments), footing pads, beams; one second-floor column can jog sideways
  const colM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 }), jogM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.4 });
  const colG = add(new THREE.Group()); const CXS = [1.75, 12.6, 23.55], CYS = [8.25, 20.3, 34.75];
  const pads = [], segs = [], beams = []; let jogSeg = null;
  CXS.forEach((x) => CYS.forEach((y) => { pads.push(box(colG, x - 1.3, x + 1.3, y - 1.3, y + 1.3, 0.1, 0.7, colM));
    for (let k = 0; k < 3; k++) { const s = box(colG, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 0, 1, k === 2 && x === 12.6 && y === 20.3 ? jogM : colM); s.userData = { x, y, k }; segs.push(s); if (s.material === jogM) jogSeg = s; } }));
  for (let k = 0; k < 3; k++) { const z = zb(k) + FH - 0.75; CYS.forEach((y) => beams.push(box(colG, CXS[0], CXS[2], y - 0.32, y + 0.32, z - 0.5, z, colM))); CXS.forEach((x) => beams.push(box(colG, x - 0.32, x + 0.32, CYS[0], CYS[2], z - 0.55, z - 0.05, colM))); }
  const cols = {
    set(p) { p = clamp(p); colG.visible = p > 0.01; pads.forEach((m) => { m.visible = p > 0.01; m.scale.y = Math.max(0.001, ease(prog(p, 0, 0.15))); m.position.y = 0.1 + 0.3 * ease(prog(p, 0, 0.15)); });
      const H = RT - 0.6; segs.forEach((s) => { const { x, y, k } = s.userData; const z0 = k === 0 ? 0.4 : zb(k) - 0.6, z1 = zb(k + 1) - 0.6; const top = Math.min(z1, 0.4 + (H - 0.4) * ease(prog(p, 0.1, 0.85)));
        s.visible = top > z0 + 0.02; if (!s.visible) return; s.scale.y = top - z0; s.position.y = (z0 + top) / 2; });
      beams.forEach((b, i) => { const k = Math.floor(i / 6); b.visible = prog(p, 0.3 + k * 0.2, 0.5 + k * 0.2) > 0.02; }); },
    jog(j, col = RED) { const { x, y } = jogSeg.userData; jogSeg.position.x = x + 3.4 * ease(j); jogM.color.set(col); jogM.emissive.set(col); jogSeg.material = j > 0.001 || col !== RED ? jogM : colM; },
    jogFix(a) { if (a > 0) { jogM.color.set(TEAL); jogM.emissive.set(TEAL); jogSeg.material = jogM; } },
    jogPt: [12.6, 20.3, zb(2) + 5], pads: CXS.map((x) => [x, 8.25, 0.8]) };
  resets.push(() => { cols.set(0); jogSeg.position.x = 12.6; jogSeg.material = colM; });

  // ---- ghost: building translucent (structure / services views)
  ghostMats.forEach((m) => { m.transparent = true; });   // always in the transparent pass, so ghosting never needs a shader rebuild
  const ghost = { set(a) { const g = ease(a); ghostMats.forEach((m) => { m.opacity = 1 - 0.8 * g; m.depthWrite = g < 0.05; }); } };
  resets.push(() => ghost.set(0));

  // ---- 3D SAMPLE boards (rounded slab + paper face, on two legs, turned a little toward the camera)
  function board(kind, x, y, w, h, rot = 0.35) { const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rot;
    const legM = std('#4A5563', { roughness: 0.5 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 0.9), legM); l.position.set(dx, 1.7, 0.1); l.castShadow = true; g.add(l); });
    const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); tilt.position.y = 3.0; tilt.rotation.x = -0.12; rise.add(tilt);
    const body = new THREE.Mesh(new RoundedBoxGeometry(w + 0.4, h + 0.4, 0.32, 4, 0.14), std('#C9D2DC', { roughness: 0.6 })); body.position.set(0, h / 2, -0.1); body.castShadow = true; tilt.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: boardTex(kind), roughness: 0.85 }))); face.position.set(0, h / 2, 0.1); tilt.add(face);
    const b = { top: [x, y, h + 3.8], centre: [x, y, 3.0 + h / 2], set(p) { p = clamp(p); g.visible = p > 0.01; const k = p >= 1 ? 1 : backOut(p); rise.position.y = -h * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.3 + 0.7 * Math.min(1.1, k)); } };
    resets.push(() => b.set(0)); return b; }
  const boards = { soil: board('soil', 6.2, 3.6, 7.2, 5.0), plan: board('plan', 8.8, 3.8, 10.4, 7.3), cert: board('cert', 19.2, 4.2, 8.0, 5.6, 0.3) };
  // soil core sample beside the soil board (stacked layers)
  const coreG = add(new THREE.Group()); coreG.position.copy(P(11.6, 4.2, 0)); ['#86603F', '#9C7050', '#B38459', '#C9A27A'].forEach((c, i) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 20), std(c, { roughness: 0.95 })); s.position.y = 0.45 + i * 0.92; s.castShadow = true; coreG.add(s); });
  const core = { set(p) { p = clamp(p); coreG.visible = p > 0.01; coreG.scale.set(1, Math.max(0.001, backOut(p)), 1); } };
  resets.push(() => core.set(0));

  // ---- walking arrows (chevrons along a path)
  const coneGeo = new THREE.ConeGeometry(0.62, 1.4, 12); coneGeo.rotateX(Math.PI / 2); const Z = new THREE.Vector3(0, 0, 1);
  function walker(pts, N = 18) { const curve = new THREE.CatmullRomCurve3(pts.map((p) => P(...p)), false, 'centripetal'); const m = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true });
    const ms = Array.from({ length: N }, () => add(new THREE.Mesh(coneGeo, m)));
    const w = { curve, at(u) { const p = curve.getPointAt(clamp(u)); return [p.x, -p.z, p.y]; },
      set(a, phase = 0, color = ORANGE, reveal = 1) { a = clamp(a); m.color.set(color); m.opacity = a; ms.forEach((me, i) => { const u = (((i / N) + phase) % 1 + 1) % 1; const vis = a > 0.01 && u <= reveal; me.visible = vis; if (!vis) return;
        me.position.copy(curve.getPointAt(u)); me.quaternion.setFromUnitVectors(Z, curve.getTangentAt(u).normalize()); }); } };
    resets.push(() => w.set(0)); return w; }
  const S = (k) => zb(k) + 0.95;
  const walkSide = walker([[26.5, -2.5, 0.6], [26.5, 4.5, 0.6], [26.6, 8.4, S(0)], [25.4, 10.8, S(0)], [25.4, 17.8, S(0) + 5], [26.6, 19.2, S(0) + 5], [27.8, 17.8, S(0) + 5], [27.8, 10.8, S(1)], [26.6, 9.0, S(1)],
    [25.4, 10.8, S(1)], [25.4, 17.8, S(1) + 5], [26.6, 19.2, S(1) + 5], [27.8, 17.8, S(1) + 5], [27.8, 10.8, S(2)], [26.2, 9.0, S(2)], [24.2, 9.4, S(2)]], 30);
  const walkMid = walker([[17.1, -2.5, 0.6], [17.1, 5, 0.6], [17.1, 9.2, S(0)], [15.5, 13.5, S(0)], [11.15, 10.6, S(0)], [11.15, 17.8, S(0) + 5], [12.3, 19.2, S(0) + 5], [13.6, 17.8, S(0) + 5], [13.6, 10.8, S(1)]], 16);

  const cams = {
    wide: { s: 12.5, yaw: -0.55, pitch: 0.94, tx: 1000, ty: 600, fx: 15, fy: 19, fz: 11 },
    hero: { s: 11.5, yaw: -0.62, pitch: 0.9, tx: 1060, ty: 560, fx: 15, fy: 20, fz: 15 },
    floors: { s: 10.4, yaw: -0.5, pitch: 0.86, tx: 1150, ty: 540, fx: 14, fy: 21, fz: 21 },
    front: { s: 13.5, yaw: -0.45, pitch: 0.95, tx: 1180, ty: 600, fx: 19, fy: 7, fz: 6 },
    stair: { s: 12, yaw: -0.8, pitch: 0.86, tx: 1180, ty: 560, fx: 24.5, fy: 14, fz: 15 },
    struct: { s: 12.5, yaw: -0.4, pitch: 0.86, tx: 1080, ty: 560, fx: 13, fy: 21, fz: 14 },
    roof: { s: 22, yaw: -0.5, pitch: 1.02, tx: 1150, ty: 620, fx: 12.5, fy: 28, fz: 32 },
    meters: { s: 26, yaw: -0.3, pitch: 0.9, tx: 1200, ty: 560, fx: 21.5, fy: 7, fz: 4 },
    shaft: { s: 11.5, yaw: -0.98, pitch: 0.86, tx: 1150, ty: 560, fx: 24, fy: 24, fz: 16 },
    yard: { s: 19, yaw: -0.35, pitch: 0.92, tx: 1200, ty: 540, fx: 7.5, fy: 3.5, fz: 6 } };

  const R = { root, W, PL, FH, RT, zb, floors, stack, roof: roofItems, stair, gate, bikes: bikeStrip, meters, elec: elecLines, shaft, water: waterLines, cols, ghost, boards, core,
    walkSide, walkMid, cams, FLOOR_COL, FLOOR_NAME, plinth, reset() { resets.forEach((f) => f()); } };
  R.reset();
  return R;
}
