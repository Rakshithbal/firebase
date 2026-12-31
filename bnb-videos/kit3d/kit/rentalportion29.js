// Y29 rental-portion kit: one family home + one small rental home on the same 30×40 plot, for "House plan with a rental portion".
// Three swappable layouts, each a set of 3D homes that build up from the plot (scale-y) and can swap:
//   side  — family house on the left, a small unit attached along the right edge (its own walls, a hairline joint between them),
//   rear  — family house in front, a small unit across the back with a path along the right boundary,
//   gf    — one G+1 building: rental unit on the ground floor, the family on the floor above, its own outside stair at the side.
// Props: compound wall with a closed car gate + a small orange pedestrian gate, a boundary path (decal slab), family verandah + parking with a
// plain car, two meter boxes on a raised pier of the front wall + two lines to each home's board, one roof tank per home + water lines (shared red →
// separate teal), wet blocks that can slide next to the shared wall, a drain line with chambers + septic / sump lids, an access panel that opens,
// facing windows (red) + a slatted privacy screen, a lockable connecting door that swings open, footings + columns (side) and a 2-floor column
// grid (gf), a buildings-lift "cut-away" to show footings, an orange dashed joint, a dashed ghost floor over the unit, dimension bars,
// 3D SAMPLE boards (soil check, approvals with a stamp, certificate, agreement), walking-arrow chevrons.
// Borrowed ideas / code from kit/rental16.js and kit/plan15.js (read-only copies). No sizes, setbacks, rents or rules are implied.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the plot top. Root at W(0,0,0); local (x, z, −y).
// Flicker rule: no two front-facing surfaces share a plane — decals ≥ 0.04 ft proud with polygonOffset. Every set(...) is pure; call reset() per frame.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', RED = '#D93A2B', TEAL = '#2BB3A8', FAM = '#EF4B06', RENT = '#8FC0EA';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
function box(parent, x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }

// ---- board textures (paper colours only)
function boardTex(kind) {
  return tex(1024, 720, (x, w, h) => {
    x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D9CDBE'; x.lineWidth = 10; x.strokeRect(16, 16, w - 32, h - 32);
    x.fillStyle = '#3F4A57'; x.fillRect(16, 16, w - 32, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const T = { soil: ['SOIL CHECK', 'BEFORE THE FOUNDATION IS DESIGNED'], approval: ['PLAN APPROVAL', 'SAMPLE  ·  NOT A REAL APPROVAL'], cert: ['COMPLETION / OCCUPANCY', 'CERTIFICATE  ·  SAMPLE  ·  NOT A REAL DOCUMENT'],
      agree: ['RENTAL AGREEMENT', 'SAMPLE  ·  BLANK  ·  NOT A REAL DOCUMENT'] }[kind];
    x.font = '800 62px Inter, Arial'; x.fillText(T[0], w / 2, 82); x.fillStyle = '#7A6656'; x.font = '700 28px Inter, Arial'; x.fillText(T[1], w / 2, 184);
    const sample = (y = 440) => { x.save(); x.translate(512, y); x.rotate(-0.45); x.fillStyle = 'rgba(217,58,43,0.13)'; x.font = '800 120px Inter, Arial'; x.textAlign = 'center'; x.fillText('SAMPLE', 0, 0); x.restore(); };
    if (kind === 'soil') { const L = ['#C9A27A', '#B38459', '#9C7050', '#86603F']; L.forEach((c, i) => { x.fillStyle = c; x.fillRect(120, 240 + i * 100, 784, 100); });
      x.strokeStyle = '#3F4A57'; x.lineWidth = 12; x.beginPath(); x.moveTo(512, 230); x.lineTo(512, 650); x.stroke(); x.fillStyle = '#EF4B06'; x.beginPath(); x.arc(512, 650, 22, 0, 7); x.fill();
      x.fillStyle = '#FBF6EE'; x.font = '700 30px Inter, Arial'; x.textAlign = 'left'; ['top soil', 'layer', 'layer', 'firm layer'].forEach((s, i) => x.fillText(s, 150, 290 + i * 100)); }
    if (kind === 'approval') { // a plot sketch with two homes (no sizes)
      x.strokeStyle = '#3F4A57'; x.lineWidth = 6; x.setLineDash([18, 12]); x.strokeRect(120, 230, 360, 440); x.setLineDash([]);
      x.fillStyle = 'rgba(239,75,6,0.18)'; x.fillRect(150, 300, 200, 300); x.fillStyle = 'rgba(80,140,200,0.25)'; x.fillRect(360, 400, 90, 200);
      x.lineWidth = 6; x.strokeRect(150, 300, 200, 300); x.strokeRect(360, 400, 90, 200); x.fillStyle = '#3F4A57'; x.font = '800 30px Inter, Arial'; x.fillText('HOME 1', 250, 450); x.save(); x.translate(405, 500); x.rotate(-Math.PI / 2); x.fillText('HOME 2', 0, 0); x.restore();
      x.textAlign = 'left'; for (let i = 0; i < 5; i++) { const y = 270 + i * 74; x.fillStyle = '#B9AA98'; x.fillRect(540, y - 10, 110, 20); x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(670, y + 10); x.lineTo(900, y + 10); x.stroke(); }
      sample(470); }
    if (kind === 'cert') { x.textAlign = 'left'; for (let i = 0; i < 5; i++) { const y = 270 + i * 70; x.fillStyle = '#B9AA98'; x.fillRect(90, y - 10, 150, 20); x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(270, y + 10); x.lineTo(700, y + 10); x.stroke(); }
      x.strokeStyle = '#3F4A57'; x.lineWidth = 8; x.beginPath(); x.arc(840, 420, 86, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(840, 420, 66, 0, 7); x.stroke(); sample(470); }
    if (kind === 'agree') { x.textAlign = 'left'; for (let i = 0; i < 6; i++) { const y = 260 + i * 62; x.strokeStyle = '#9C8C7C'; x.lineWidth = 4; x.beginPath(); x.moveTo(110, y); x.lineTo(i % 2 ? 760 : 910, y); x.stroke(); }
      [[150, 650], [620, 650]].forEach(([a, b]) => { x.strokeStyle = '#3F4A57'; x.lineWidth = 4; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 260, b); x.stroke(); }); sample(450); }
  });
}
function stampTex() { return tex(640, 260, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#1E9C8C'; x.lineWidth = 14; x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 26); x.stroke();
  x.fillStyle = '#1E9C8C'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '800 64px Inter, Arial'; x.fillText('APPROVED AS', w / 2, 92); x.font = '800 78px Inter, Arial'; x.fillText('2 HOMES', w / 2, 178); }); }

export function buildRentalPortion(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const ghostMats = []; const H0 = 8.4, H = H0, HR = 7.6, PL = 0.0, SLAB = 0.55;
  const wallM = std('#F3E9DA', { roughness: 0.9 }), wallU = std('#EACB9E', { roughness: 0.9 }), wallR = std('#EADFCF', { roughness: 0.9 }), slabM = std('#D8CBB9', { roughness: 0.75 });
  const fixM = std('#FAF7F2', { roughness: 0.45 }), woodM = std('#9A6A48', { roughness: 0.7 }), fabM = std('#C98A5C', { roughness: 0.95 }), softM = std('#EFE3D2', { roughness: 0.95 }), counterM = std('#7E756C', { roughness: 0.5 });
  ghostMats.push(wallM, wallU, wallR, slabM, fixM, woodM, fabM, softM, counterM);
  const glassBase = '#F3C68C';

  // ---------- a home: floor, walls with door openings, proud windows, roof slab + band + parapet (+ tank), furniture via callback
  function home(parent, o) {
    const H = o.h || H0;
    const g = new THREE.Group(); parent.add(g); const body = new THREE.Group(); g.add(body);
    const { x0, x1, y0, y1 } = o, T = 0.5, z0 = o.z0 || 0, wm = o.wall || wallM;
    const plateM = std('#EDE2D2', { roughness: 0.85 }), bandM = std('#D8CBB9', { roughness: 0.6 }), doorM = std('#7A4A2C', { roughness: 0.6 }), dbM = std('#9AA4B0', { roughness: 0.5 });
    ghostMats.push(plateM, bandM, doorM, dbM);
    box(body, x0 + T, x1 - T, y0 + T, y1 - T, 0, 0.3, plateM);
    const ops = { front: [], back: [], left: [], right: [] }; (o.doors || []).forEach((d) => ops[d.side].push(d));
    const doors = {};
    ['front', 'back', 'left', 'right'].forEach((side) => { const along = side === 'front' || side === 'back';
      const s0 = along ? x0 : y0 + T, s1 = along ? x1 : y1 - T; const ya = side === 'front' ? y0 : y1 - T, xa = side === 'left' ? x0 : x1 - T;
      const seg = (a, b, za, zb) => { if (b - a < 0.02) return; if (along) box(body, a, b, ya, ya + T, za, zb, wm); else box(body, xa, xa + T, a, b, za, zb, wm); };
      let cur = s0; ops[side].sort((p, q) => p.a - q.a).forEach((d) => { seg(cur, d.a, 0, H); seg(d.a, d.b, 7.1, H); cur = d.b;
        // door leaf on a hinge pivot at d.a
        const piv = new THREE.Group(); body.add(piv); const len = d.b - d.a - 0.1; const m = d.mat || doorM;
        if (along) { piv.position.copy(P(d.a + 0.05, ya + T / 2, 0.3)); const leaf = new THREE.Mesh(new THREE.BoxGeometry(len, 6.75, 0.16), m); leaf.position.set(len / 2, 3.375, 0); leaf.castShadow = true; piv.add(leaf); }
        else { piv.position.copy(P(xa + T / 2, d.a + 0.05, 0.3)); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6.75, len), m); leaf.position.set(0, 3.375, -len / 2); leaf.castShadow = true; piv.add(leaf); }
        doors[d.name || side] = { piv, pt: along ? [(d.a + d.b) / 2, ya + (side === 'front' ? -0.3 : T + 0.3), z0 + 4] : [xa + (side === 'left' ? -0.3 : T + 0.3), (d.a + d.b) / 2, z0 + 4] }; });
      seg(cur, s1, 0, H); });
    const wins = {};
    (o.windows || []).forEach((wd, i) => { const m = std(glassBase, decal({ roughness: 0.3, emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.15 })); ghostMats.push(m); const za = wd.z0 ?? 3, zb = wd.z1 ?? 6.4;
      const me = wd.side === 'front' ? box(body, wd.a, wd.b, y0 - 0.07, y0, za, zb, m) : wd.side === 'back' ? box(body, wd.a, wd.b, y1, y1 + 0.07, za, zb, m)
        : wd.side === 'left' ? box(body, x0 - 0.07, x0, wd.a, wd.b, za, zb, m) : box(body, x1, x1 + 0.07, wd.a, wd.b, za, zb, m);
      me.castShadow = false; wins[wd.name || i] = { me, m, wd }; });
    // the home's own distribution board (inside, on the front wall)
    if (o.db) box(body, o.db[0] - 0.6, o.db[0] + 0.6, y0 + T, y0 + T + 0.28, 3.9, 5.5, dbM);
    if (o.furn) o.furn((a, b, c, d, e, f, m) => box(body, a, b, c, d, e, f, m), body);
    // roof
    const roofG = new THREE.Group(); body.add(roofG); const roofMats = [slabM, bandM];
    box(roofG, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, H, H + SLAB, slabM); box(roofG, x0 - 0.44, x1 + 0.44, y0 - 0.44, y1 + 0.44, H + 0.12, H + SLAB - 0.14, bandM);
    if (o.parapet !== false) [[x0 - 0.3, x1 + 0.3, y0 - 0.3, y0 + 0.05], [x0 - 0.3, x1 + 0.3, y1 - 0.05, y1 + 0.3], [x0 - 0.3, x0 + 0.05, y0 + 0.05, y1 - 0.05], [x1 - 0.05, x1 + 0.3, y0 + 0.05, y1 - 0.05]]
      .forEach(([a, b, c, d]) => box(roofG, a, b, c, d, H + SLAB, H + SLAB + 1.4, wm));
    let tank = null;
    if (o.tank) { const tm = std('#E9E4DA', { roughness: 0.6, emissive: new THREE.Color(0), emissiveIntensity: 0 }); ghostMats.push(tm);
      box(roofG, o.tank[0] - 1.7, o.tank[0] + 1.7, o.tank[1] - 1.7, o.tank[1] + 1.7, H + SLAB, H + SLAB + 0.6, slabM);
      const c = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 3.2, 28), tm); c.position.copy(P(o.tank[0], o.tank[1], H + SLAB + 0.6 + 1.6)); c.castShadow = true; roofG.add(c);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.26, 18), std('#4A5563')); lid.position.copy(P(o.tank[0], o.tank[1], H + SLAB + 0.6 + 3.33)); roofG.add(lid);
      tank = { m: tm, pt: [o.tank[0], o.tank[1], z0 + H + SLAB + 4.8] }; }
    const base = { plate: plateM.color.clone(), band: bandM.color.clone(), door: doorM.color.clone(), db: dbM.color.clone() };
    let lift = 0;
    const Hm = { g, body, roofG, doors, wins, tank, x0, x1, y0, y1, z0, H, centre: [(x0 + x1) / 2, (y0 + y1) / 2, z0 + H / 2], top: [(x0 + x1) / 2, (y0 + y1) / 2, z0 + H + 2],
      set(p) { p = clamp(p); g.visible = p > 0.01; body.scale.y = Math.max(0.001, p >= 1 ? 1 : ease(p)); g.position.y = z0 + lift; },
      lift(v) { lift = v; g.position.y = z0 + lift; },
      shift(dx) { g.position.x = dx; },
      open(a) { a = clamp(a); const e = ease(a); roofG.visible = a < 0.98; roofG.position.y = 7 * e; roofMats.forEach((m) => { m.transparent = true; m.opacity = 1 - e; m.depthWrite = e < 0.05; }); },
      tint(col, a = 1) { a = clamp(a); const c = new THREE.Color(col); plateM.color.copy(base.plate).lerp(c, 0.45 * a); bandM.color.copy(base.band).lerp(c, a); bandM.emissive.copy(c); bandM.emissiveIntensity = 0.35 * a; plateM.emissive.copy(c); plateM.emissiveIntensity = 0.06 * a; },
      doorGlow(col, a = 1, name) { a = clamp(a); const c = new THREE.Color(col); doorM.color.copy(base.door).lerp(c, a); doorM.emissive.copy(c); doorM.emissiveIntensity = 0.45 * a; },
      dbGlow(col, a = 1) { a = clamp(a); const c = new THREE.Color(col); dbM.color.copy(base.db).lerp(c, a); dbM.emissive.copy(c); dbM.emissiveIntensity = 0.55 * a; },
      winGlow(name, col, a = 1) { const w = wins[name]; if (!w) return; a = clamp(a); w.m.color.set(glassBase).lerp(new THREE.Color(col), a); w.m.emissive.set(a > 0 ? col : '#F0B060'); w.m.emissiveIntensity = 0.15 + 0.55 * a; },
      winRaise(name, r) { const w = wins[name]; if (!w) return; r = ease(r); const za = w.wd.z0 ?? 3, zb = w.wd.z1 ?? 6.4; const nz0 = za + (5.9 - za) * r, nz1 = zb + (7.0 - zb) * r; w.me.scale.y = Math.max(0.05, (nz1 - nz0) / (zb - za)); w.me.position.y = (nz0 + nz1) / 2; },
      swing(name, a) { const d = doors[name]; if (d) d.piv.rotation.y = -1.45 * ease(a); },
      tankTint(col, a) { if (tank) { tank.m.color.set('#E9E4DA').lerp(new THREE.Color(col), clamp(a)); tank.m.emissive.set(col); tank.m.emissiveIntensity = 0.25 * clamp(a); } },
      clear() { plateM.color.copy(base.plate); bandM.color.copy(base.band); doorM.color.copy(base.door); dbM.color.copy(base.db); [plateM, bandM, doorM, dbM].forEach((m) => { m.emissiveIntensity = 0; }); } };
    resets.push(() => { Hm.lift(0); Hm.shift(0); Hm.set(1); Hm.open(0); Hm.clear(); Object.keys(wins).forEach((k) => { Hm.winGlow(k, '#F0B060', 0); Hm.winRaise(k, 0); }); Object.keys(doors).forEach((k) => Hm.swing(k, 0)); Hm.tankTint('#E9E4DA', 0); });
    return Hm;
  }

  // ---------- furniture helpers (simple blocks)
  const bed = (b, xa, xb, ya, yb, head = 'back') => { b(xa, xb, ya, yb, 0.3, 1.5, woodM); b(xa + 0.15, xb - 0.15, ya + 0.15, yb - 0.15, 1.5, 1.95, softM); if (head === 'back') b(xa, xb, yb - 0.45, yb, 1.5, 3.6, woodM); else b(xa, xa + 0.45, ya, yb, 1.5, 3.6, woodM); };
  const sofa = (b, xa, xb, ya, yb) => { b(xa, xb, ya, yb, 0.3, 1.5, fabM); b(xa, xb, yb - 0.55, yb, 0.3, 3.1, fabM); };
  const pt = (b, x0, x1, y0, y1) => b(x0, x1, y0, y1, 0.3, 2.4, wallR);   // low partition (reads from above when the roof lifts)

  // ======================= LAYOUT 1: SIDE UNIT =======================
  const sideG = add(new THREE.Group());
  const famS = home(sideG, { x0: 1.5, x1: 19.5, y0: 8, y1: 34, tank: [5.2, 29.5], db: [16.8],
    doors: [{ side: 'front', a: 12.2, b: 15.2, name: 'front' }, { side: 'right', a: 29.4, b: 32.2, name: 'link' }],
    windows: [{ side: 'front', a: 3.5, b: 9.5 }, { side: 'left', a: 13, b: 18 }, { side: 'left', a: 24, b: 30 }, { side: 'back', a: 4, b: 9 }, { side: 'right', a: 11, b: 16 }],
    furn: (b) => { pt(b, 2, 19, 20.6, 20.9); pt(b, 10.2, 10.5, 21, 33.5); pt(b, 13.6, 13.9, 21, 33.5); pt(b, 13.9, 19, 27.1, 27.4);
      sofa(b, 3, 9, 15.6, 17.6); b(4.6, 7.4, 12.2, 14.2, 0.3, 1.3, woodM); bed(b, 3, 8.8, 26.5, 33.2); b(15.2, 18.8, 21.4, 22.8, 0.3, 1.6, fixM); b(14.4, 15.6, 25.2, 26.6, 0.3, 2.4, fixM);
      b(17.4, 19, 27.9, 33.4, 0.3, 3.0, counterM); b(14.3, 17.4, 32, 33.4, 0.3, 3.0, counterM); b(11, 13.2, 24, 28, 2.3, 2.6, woodM); } });
  const rentS = home(sideG, { x0: 19.6, x1: 27.6, y0: 20, y1: 36, tank: [24.2, 32.8], db: [21.6], wall: wallU, h: HR,
    doors: [{ side: 'front', a: 23, b: 25.8, name: 'front' }, { side: 'left', a: 29.4, b: 32.2, name: 'link', mat: std('#6E4630', { roughness: 0.6 }) }],
    windows: [{ side: 'front', a: 20.8, b: 22.4 }, { side: 'right', a: 23, b: 28 }, { side: 'back', a: 24.5, b: 26.8 }],
    furn: (b) => { pt(b, 20.1, 27.1, 26.6, 26.9); bed(b, 24, 27, 21.2, 26, 'back'); } });
  // rental wet block (kitchen counter + bath) that can slide from the far side to the shared wall
  const wetG = new THREE.Group(); rentS.body.add(wetG); const wetPart = (b) => { box(wetG, b[0], b[1], b[2], b[3], b[4], b[5], b[6]); };
  [[20.2, 21.6, 27.4, 31.6, 0.3, 3.0, counterM], [20.15, 21.65, 27.35, 31.65, 3.0, 3.18, fixM], [20.4, 21.7, 33.2, 34.5, 0.3, 1.6, fixM], [20.3, 22.4, 32.2, 32.5, 0.3, 2.4, wallR], [22.1, 22.4, 32.5, 35.5, 0.3, 2.4, wallR]].forEach(wetPart);
  const wetM = std(TEAL, decal({ roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0, transparent: true, opacity: 0 })); const wetZone = box(wetG, 20.15, 22.3, 27.2, 35.4, 0.31, 0.38, wetM); wetZone.castShadow = false;
  const famWetM = std(TEAL, decal({ roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0, transparent: true, opacity: 0 })); const famWet = box(famS.body, 13.95, 18.95, 21, 33.4, 0.31, 0.38, famWetM); famWet.castShadow = false;
  const wet = { slide(a) { wetG.position.x = 4.4 * (1 - ease(a)); }, glow(a) { a = clamp(a); [wetM, famWetM].forEach((m) => { m.opacity = 0.55 * a; m.emissiveIntensity = 0.5 * a; }); }, famPt: [16.4, 27, 3.5], rentPt: [21.2, 31, 3.5] };
  resets.push(() => { wet.slide(1); wet.glow(0); });
  // verandah + parking + car (family front yard)
  const yardG = add(new THREE.Group()); const pavM = std('#D9CBB5', decal({ roughness: 0.9 })), verM = std('#E6D7C2', { roughness: 0.85 });
  const verG = new THREE.Group(); yardG.add(verG); box(verG, 10.4, 17.6, 5.2, 8, 0, 0.6, verM); [[10.7, 5.5], [17.3, 5.5]].forEach(([x, y]) => box(verG, x - 0.22, x + 0.22, y - 0.22, y + 0.22, 0.6, 7.6, wallM)); box(verG, 10.2, 17.8, 5.0, 8.1, 7.6, 8.0, slabM);
  const parkM = std('#CFC2B0', decal({ roughness: 0.9, emissive: new THREE.Color(0), emissiveIntensity: 0 })); box(yardG, 2.4, 10.0, 0.7, 7.6, 0.06, 0.14, parkM);
  const carG = new THREE.Group(); yardG.add(carG); { const bodyM = std('#7C8FA6', { roughness: 0.35, metalness: 0.3 }), glassM = std('#2E3D52', { roughness: 0.2 }), tyreM = std('#2B2F36', { roughness: 0.8 });
    box(carG, 4.2, 8.2, 1.2, 7.2, 0.7, 2.6, bodyM); box(carG, 4.45, 7.95, 2.6, 5.6, 2.6, 4.1, glassM); box(carG, 4.6, 7.8, 2.8, 5.4, 4.1, 4.25, bodyM);
    [[4.1, 2.4], [8.3, 2.4], [4.1, 6.0], [8.3, 6.0]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.5, 18), tyreM); w.rotation.z = Math.PI / 2; w.position.copy(P(x, y, 0.75)); w.castShadow = true; carG.add(w); }); }
  const yard = { set(p) { p = clamp(p); yardG.visible = p > 0.01; yardG.scale.y = Math.max(0.001, ease(p)); }, warn(a) { parkM.emissive.set(RED); parkM.emissiveIntensity = 0.5 * clamp(a); verM.emissive.set(RED); verM.emissiveIntensity = 0.4 * clamp(a); },
    ver: [14, 6.6, 1.2], park: [6.2, 4, 4.5] };
  resets.push(() => { yard.set(1); yard.warn(0); });

  // ======================= LAYOUT 2: REAR UNIT =======================
  const rearG = add(new THREE.Group());
  const famR = home(rearG, { x0: 1.5, x1: 23.4, y0: 8, y1: 25, tank: [5.5, 20.5], db: [16.8],
    doors: [{ side: 'front', a: 12.2, b: 15.2, name: 'front' }],
    windows: [{ side: 'front', a: 3.5, b: 9.5 }, { side: 'back', a: 7.6, b: 12.6, name: 'face' }, { side: 'back', a: 16, b: 20 }, { side: 'left', a: 12, b: 18 }, { side: 'right', a: 11, b: 16 }],
    furn: (b) => { pt(b, 2, 22.9, 17.4, 17.7); pt(b, 12.2, 12.5, 17.7, 24.5); sofa(b, 3, 9, 13.4, 15.4); bed(b, 3, 8.6, 18.6, 24.2); b(17, 22.4, 22.9, 24.4, 0.3, 3, counterM); } });
  const rentR = home(rearG, { x0: 1.5, x1: 28.4, y0: 30.6, y1: 38.9, tank: [7, 35.2], db: [26.2], wall: wallU, h: HR,
    doors: [{ side: 'front', a: 24.4, b: 27.2, name: 'front' }],
    windows: [{ side: 'front', a: 7.6, b: 12.6, name: 'face' }, { side: 'front', a: 16, b: 20 }, { side: 'left', a: 33, b: 36.5 }],
    furn: (b) => { pt(b, 13.6, 13.9, 31.1, 38.4); bed(b, 3, 8.6, 32.4, 38.2); } });
  // slatted privacy screen between the facing windows
  const screenG = new THREE.Group(); rearG.add(screenG); const slatM = std('#B98A5E', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
  for (let i = 0; i < 14; i++) { const x = 6.4 + i * 0.62; box(screenG, x, x + 0.34, 27.6, 27.95, 0, 7.4, slatM); } box(screenG, 6.2, 15.2, 27.55, 28.0, 7.4, 7.7, slatM); box(screenG, 6.2, 15.2, 27.55, 28.0, 0, 0.35, slatM);
  const screen = { set(p) { p = clamp(p); screenG.visible = p > 0.01; screenG.position.x = -8 * (1 - ease(p)); screenG.scale.y = Math.max(0.001, ease(prog(p, 0, 0.6))); }, glow(a) { slatM.emissiveIntensity = 0.35 * clamp(a); }, pt: [10.7, 27.8, 8.6] };
  resets.push(() => { screen.set(0); screen.glow(0); });

  // ======================= LAYOUT 3: GROUND-FLOOR UNIT, FAMILY ABOVE =======================
  const gfG = add(new THREE.Group());
  const rentG = home(gfG, { x0: 1.5, x1: 22.4, y0: 8, y1: 34, parapet: false, db: [6.4], wall: wallU,
    doors: [{ side: 'front', a: 9.4, b: 12.2, name: 'front' }], windows: [{ side: 'front', a: 3, b: 7.6 }, { side: 'front', a: 14.4, b: 20 }, { side: 'left', a: 13, b: 18 }, { side: 'left', a: 25, b: 30 }, { side: 'right', a: 14, b: 19 }],
    furn: (b) => { pt(b, 2, 21.9, 20.6, 20.9); sofa(b, 3, 9, 15.6, 17.6); bed(b, 3, 8.8, 26.5, 33.2); } });
  const famG = home(gfG, { x0: 1.5, x1: 22.4, y0: 8, y1: 34, z0: H + SLAB, tank: [5.5, 29.5], db: [16.4],
    doors: [{ side: 'right', a: 25.8, b: 28.6, name: 'front' }], windows: [{ side: 'front', a: 3, b: 9 }, { side: 'front', a: 13, b: 20 }, { side: 'left', a: 13, b: 18 }, { side: 'left', a: 25, b: 30 }, { side: 'right', a: 13, b: 19 }],
    furn: (b) => { pt(b, 2, 21.9, 20.6, 20.9); sofa(b, 3, 9, 15.6, 17.6); bed(b, 3, 8.8, 26.5, 33.2); } });
  const tankB = new THREE.Group(); famG.roofG.add(tankB); { const tm = std('#E9E4DA', { roughness: 0.6 }); ghostMats.push(tm); const c = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 3.2, 28), tm); c.position.copy(P(10, 29.5, H + SLAB + 0.6 + 1.6)); c.castShadow = true; tankB.add(c); box(tankB, 8.3, 11.7, 27.8, 31.2, H + SLAB, H + SLAB + 0.6, slabM); }
  // outside straight stair along the right side, up to a landing at the family door
  const stairM = std('#E8DCCB', { roughness: 0.8, emissive: new THREE.Color(0), emissiveIntensity: 0 }), railM = std('#4A5563', { roughness: 0.4, metalness: 0.4 });
  const stairG = new THREE.Group(); gfG.add(stairG); const TOPZ = H + SLAB + 0.3, NS = 15, SY0 = 7, SY1 = 25.4, SD = (SY1 - SY0) / NS;
  for (let i = 0; i < NS; i++) { const top = (i + 1) * TOPZ / NS; box(stairG, 23.6, 27.2, SY0 + i * SD, SY0 + (i + 1) * SD, Math.max(0, top - 1.0), top, stairM); }
  box(stairG, 22.5, 27.6, SY1, 29.4, TOPZ - 0.7, TOPZ, stairM); box(stairG, 26.6, 27.4, SY1 + 0.6, 28.8, 0, TOPZ - 0.7, wallM);
  { const len = Math.hypot(SY1 - SY0, TOPZ); const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, len), railM); rail.position.copy(P(27.3, (SY0 + SY1) / 2, TOPZ / 2 + 3)); rail.rotation.x = Math.atan2(TOPZ, SY1 - SY0); stairG.add(rail);
    for (let i = 0; i <= 5; i++) { const y = SY0 + (SY1 - SY0) * i / 5, z = TOPZ * i / 5; box(stairG, 27.22, 27.38, y - 0.08, y + 0.08, z, z + 3, railM); } box(stairG, 27.4, 27.56, SY1, 29.4, TOPZ, TOPZ + 3, railM); }
  const stair = { set(p) { p = clamp(p); stairG.visible = p > 0.01; stairG.scale.y = Math.max(0.001, ease(p)); }, tint(col, a = 1) { a = clamp(a); stairM.color.set('#E8DCCB').lerp(new THREE.Color(col), a); stairM.emissive.set(col); stairM.emissiveIntensity = 0.3 * a; },
    foot: [25.4, 7, 1], top: [25, 27.4, TOPZ + 1], mid: [25.4, 16, TOPZ / 2 + 1.5] };
  resets.push(() => { stair.set(1); stair.tint('#E8DCCB', 0); });

  // ---------- layout switching (scale-y build; one layout at a time, or crossfading)
  const LAY = { side: { g: sideG, homes: [famS, rentS], fam: famS, rent: rentS }, rear: { g: rearG, homes: [famR, rentR], fam: famR, rent: rentR }, gf: { g: gfG, homes: [rentG, famG], fam: famG, rent: rentG } };
  const layout = { set(name, p) { const L = LAY[name]; p = clamp(p); L.g.visible = p > 0.01; L.homes.forEach((h, i) => h.set(prog(p, i * 0.25, 0.75 + i * 0.25))); if (name === 'gf') stair.set(prog(p, 0.4, 1)); if (name === 'side' || name === 'rear') yard.set(p); },
    only(name, p = 1) { Object.keys(LAY).forEach((k) => { if (k !== name) LAY[k].g.visible = false; }); layout.set(name, p); if (name === 'gf') yard.set(0); },
    /** crossfade a → b over u (0..1): a shrinks while b grows */ swap(a, b, u) { Object.keys(LAY).forEach((k) => { if (k !== a && k !== b) LAY[k].g.visible = false; }); layout.set(a, 1 - prog(u, 0, 0.5)); layout.set(b, prog(u, 0.45, 1));
      const ya = (a === 'side' || a === 'rear') ? 1 - prog(u, 0, 0.5) : 0, yb = (b === 'side' || b === 'rear') ? prog(u, 0.45, 1) : 0; yard.set(a !== 'gf' && b !== 'gf' ? 1 : Math.max(ya, yb)); } };
  resets.push(() => { layout.only('side', 1); });

  // ---------- compound wall, closed car gate, small pedestrian gate (orange)
  const cwM = std('#E2D6C6', { roughness: 0.9 }), gateM = std('#3E4B5B', { roughness: 0.45, metalness: 0.5 });
  const cwall = add(new THREE.Group()); const CHT = 3.4;
  [[0, 2], [11, 19.2], [22.8, 23.2], [27.2, 30]].forEach(([a, b]) => box(cwall, a, b, 0, 0.5, 0, CHT, cwM));
  box(cwall, 19.2, 22.8, 0, 0.5, 0, 5.6, cwM);   // raised pier for the meters
  box(cwall, 0, 0.5, 0.5, 39.5, 0, CHT, cwM); box(cwall, 29.5, 30, 0.5, 39.5, 0, CHT, cwM); box(cwall, 0, 30, 39.5, 40, 0, CHT, cwM);
  [[2, 6.5], [6.5, 11]].forEach(([a, b]) => box(cwall, a + 0.1, b - 0.1, 0.17, 0.33, 0.3, 4.0, gateM));
  const pedM = std(ORANGE, { roughness: 0.5, metalness: 0.3, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const pedG = new THREE.Group(); pedG.position.copy(P(23.25, 0.25, 0)); cwall.add(pedG); box(pedG, 0.05, 3.9, -0.08, 0.08, 0.3, 3.9, pedM);
  const gate = { set(p) { cwall.visible = clamp(p) > 0.01; cwall.scale.y = Math.max(0.001, ease(p)); }, open(a) { pedG.rotation.y = -1.3 * ease(a); }, glow(a) { pedM.emissiveIntensity = 0.5 * clamp(a); },
    ped: [25.2, 0.3, 4.6], car: [6.5, 0.3, 4.8] };
  resets.push(() => { gate.set(1); gate.open(0); gate.glow(0); });

  // ---------- boundary path (decal slab) per layout
  const pathM = std('#E4D8C4', decal({ roughness: 0.9, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }));
  const mkPath = (rects) => { const g = add(new THREE.Group()); rects.forEach((r) => box(g, r[0], r[1], r[2], r[3], 0.08, 0.17, pathM)); return g; };
  const paths = { side: mkPath([[23.3, 27.2, 0.55, 19.95]]), rear: mkPath([[24, 28.8, 0.55, 30.55]]), gf: mkPath([[23.4, 27.4, 0.55, 7]]) };
  const path = { set(name, p) { const g = paths[name]; p = clamp(p); g.visible = p > 0.01; g.scale.z = Math.max(0.001, ease(p)); }, glow(a) { pathM.emissiveIntensity = 0.45 * clamp(a); } };
  resets.push(() => { Object.keys(paths).forEach((k) => path.set(k, 0)); path.glow(0); });

  // ---------- meters on the pier (road face) + two lines (family orange, rental sky)
  const meterG = add(new THREE.Group()); box(meterG, 19.5, 22.5, -0.3, 0.0, 1.9, 5.3, std('#D7DEE6', { roughness: 0.6 }));
  const MX = [20.3, 21.7], MCOL = [FAM, RENT];
  const meterMs = MX.map((x, i) => { box(meterG, x - 0.5, x + 0.5, -0.62, -0.3, 2.4, 4.2, std('#F4F1EA', { roughness: 0.5 }));
    const s = std(MCOL[i], { roughness: 0.5, emissive: new THREE.Color(MCOL[i]), emissiveIntensity: 0 }); box(meterG, x - 0.5, x + 0.5, -0.66, -0.3, 4.25, 4.75, s); return s; });
  const meters = { set(p) { p = clamp(p); meterG.visible = p > 0.01; meterG.scale.y = Math.max(0.001, backOut(p)); }, glow(a) { meterMs.forEach((m) => { m.emissiveIntensity = 0.65 * clamp(a); }); }, pos: [21, -0.6, 3.6] };
  resets.push(() => { meters.set(0); meters.glow(0); });
  const poly = (pts) => { const cp = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cp.add(new THREE.LineCurve3(P(...pts[i - 1]), P(...pts[i]))); return cp; };
  function tube(pts, color, r = 0.13, glow = 0.5) { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: new THREE.Color(color), emissiveIntensity: glow });
    const geo = new THREE.TubeGeometry(poly(pts), Math.max(40, pts.length * 30), r, 8, false); const me = add(new THREE.Mesh(geo, m)); me.castShadow = true; const n = geo.index.count;
    const T = { me, m, set(p) { p = clamp(p); me.visible = p > 0.005; geo.setDrawRange(0, Math.floor(n * p / 6) * 6); }, color(c) { m.color.set(c); m.emissive.set(c); } }; resets.push(() => T.set(0)); return T; }
  const elec = [tube([[20.3, 0.6, 5.0], [20.3, 1.2, 5.0], [20.3, 1.2, 0.35], [16.8, 6.2, 0.35], [16.8, 7.6, 0.35], [16.8, 7.6, 4.7], [16.8, 8.4, 4.7]], FAM, 0.13, 0.5),
    tube([[21.7, 0.6, 5.0], [21.7, 1.2, 5.0], [21.7, 1.2, 0.35], [21.7, 19.4, 0.35], [21.6, 19.4, 4.7], [21.6, 20.4, 4.7]], RENT, 0.13, 0.55)];
  const elecLines = { set(p) { elec.forEach((e, k) => e.set(prog(p, k * 0.15, 0.85 + k * 0.15))); } };
  // water: separate teal lines (each tank → its own kitchen), one shared red line (family tank → both)
  const RZ = H + SLAB + 0.9, RZr = HR + SLAB + 0.9;
  const water = [tube([[5.2, 28, RZ], [5.2, 25.5, RZ], [18, 25.5, RZ], [18, 33.6, RZ], [18, 33.6, 3.4]], TEAL, 0.15, 0.4), tube([[24.2, 31.2, RZr], [24.2, 30, RZr], [21, 30, RZr], [21, 30, 3.6]], TEAL, 0.15, 0.4)];
  const shared = tube([[5.2, 28, RZ + 0.1], [5.2, 26.5, RZ + 0.1], [19.55, 26.5, RZ + 0.1], [21, 26.5, RZ + 0.1], [21, 29.2, RZr + 0.1], [21, 29.2, 3.6]], RED, 0.22, 0.55);
  const waterLines = { set(p) { water.forEach((w, k) => w.set(prog(p, k * 0.15, 0.85 + k * 0.15))); }, shared(p) { shared.set(p); } };
  // drain line along the back + chambers + septic / sump lids
  const drainT = tube([[3, 37.4, 0.3], [27, 37.4, 0.3]], TEAL, 0.22, 0.35); const drainTB = tube([[18.2, 34.2, 0.3], [18.2, 37.4, 0.3]], TEAL, 0.16, 0.35), drainTR = tube([[21.2, 36.2, 0.3], [21.2, 37.4, 0.3]], TEAL, 0.16, 0.35);
  const chamberM = std('#9AA4B0', { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const drainG = add(new THREE.Group());
  [[18.2, 37.4], [21.2, 37.4], [10, 37.4]].forEach(([x, y]) => box(drainG, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, 0.5, chamberM));
  const lidM = std('#8E8880', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); box(drainG, 1.2, 6.2, 36.2, 39.2, 0, 0.45, lidM); box(drainG, 25.8, 28.8, 36.6, 39.0, 0, 0.45, lidM);
  const drain = { set(p) { p = clamp(p); drainT.set(ease(p)); drainTB.set(prog(p, 0.5, 1)); drainTR.set(prog(p, 0.5, 1)); drainG.visible = p > 0.01; }, glow(a) { chamberM.emissiveIntensity = 0.5 * clamp(a); lidM.emissiveIntensity = 0.4 * clamp(a); },
    pt: [14, 37.4, 1.2], septic: [3.7, 37.7, 1], sump: [27.3, 37.8, 1] };
  resets.push(() => { drain.set(0); drain.glow(0); });
  // access panel on the rental's outside back wall (rides with the rental home)
  const apM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const apPiv = new THREE.Group(); apPiv.position.copy(P(22.4, 36.06, 0.6)); rentS.body.add(apPiv);
  { const pnl = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 0.1), apM); pnl.position.set(0.9, 1.1, -0.05); pnl.castShadow = true; apPiv.add(pnl); }
  const access = { open(a) { apPiv.rotation.y = 1.3 * ease(a); }, glow(a) { apM.emissiveIntensity = 0.6 * clamp(a); }, pt: [23.3, 36.2, 2] };
  resets.push(() => { access.open(0); access.glow(0); });

  // ---------- connecting door lock (a small padlock on the rental side of the link door)
  const lockG = new THREE.Group(); rentS.body.add(lockG); lockG.position.copy(P(20.25, 31.6, 3.4)); const lockM = std('#C9B27A', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.9), lockM); lockG.add(b); const sh = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.07, 8, 16, Math.PI), lockM); sh.rotation.y = Math.PI / 2; sh.position.y = 0.35; lockG.add(sh); }
  const link = { lock(a) { lockG.visible = a > 0.01; lockG.scale.setScalar(Math.max(0.001, backOut(a))); lockM.emissiveIntensity = 0.3 * clamp(a); }, open(a) { rentS.swing('link', a); }, pt: [20.6, 30.8, 5.2] };
  resets.push(() => { link.lock(0); link.open(0); });

  // ---------- structure: footings + column stubs under the side layout, joint dashes, 2-floor grid (gf), ghost floor, buildings lift
  const colM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 });
  const mkGrid = (xs, ys, top) => { const g = add(new THREE.Group()); const pads = [], cols = [];
    xs.forEach((x) => ys.forEach((y) => { pads.push(box(g, x - 1.2, x + 1.2, y - 1.2, y + 1.2, 0.05, 0.65, colM)); const c = box(g, x - 0.42, x + 0.42, y - 0.42, y + 0.42, 0, 1, colM); c.userData = { top }; cols.push(c); }));
    return { g, set(p) { p = clamp(p); g.visible = p > 0.01; pads.forEach((m) => { m.scale.y = Math.max(0.001, ease(prog(p, 0, 0.25))); m.position.y = 0.05 + 0.3 * ease(prog(p, 0, 0.25)); });
      cols.forEach((c) => { const h = Math.max(0.01, (top - 0.6) * ease(prog(p, 0.2, 1))); c.visible = p > 0.2; c.scale.y = h; c.position.y = 0.6 + h / 2; }); } }; };
  const gridSideF = mkGrid([2, 10.5, 19], [8.5, 21, 33.5], 3.6), gridSideR = mkGrid([20.1, 27.1], [20.5, 28, 35.5], 3.6), gridGF = mkGrid([2, 12, 21.9], [8.5, 21, 33.5], 2 * H + SLAB);
  const jointM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true, opacity: 0 }); const jointG = add(new THREE.Group());
  for (let i = 0; i < 9; i++) { const z = 0.4 + i * 1.0; box(jointG, 19.5, 19.62, 20.4, 35.6, z, z + 0.55, jointM).castShadow = false; }
  const ghostFloorG = add(new THREE.Group()); const gfFillM = new THREE.MeshBasicMaterial({ color: '#BFD7E6', transparent: true, opacity: 0, depthWrite: false });
  { const gx0 = 19.6, gx1 = 27.6, gy0 = 20, gy1 = 36, za = HR + SLAB + 0.05, zb = za + HR; const fill = box(ghostFloorG, gx0, gx1, gy0, gy1, za, zb, gfFillM); fill.castShadow = false;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(gx1 - gx0, zb - za, gy1 - gy0)), new THREE.LineDashedMaterial({ color: ORANGE, dashSize: 0.8, gapSize: 0.5, transparent: true, opacity: 0 }));
    edges.position.copy(P((gx0 + gx1) / 2, (gy0 + gy1) / 2, (za + zb) / 2)); edges.computeLineDistances(); ghostFloorG.add(edges); ghostFloorG.userData.edges = edges; }
  const struct = { side(p) { gridSideF.set(p); gridSideR.set(p); }, shiftR(dx) { gridSideR.g.position.x = dx; jointG.position.x = dx * 0.5; }, gf(p) { gridGF.set(p); }, joint(a) { jointM.opacity = 0.95 * clamp(a); jointG.visible = a > 0.01; },
    ghostFloor(a) { a = clamp(a); ghostFloorG.visible = a > 0.01; gfFillM.opacity = 0.22 * a; ghostFloorG.userData.edges.material.opacity = a; ghostFloorG.position.y = 3 * (1 - ease(a)); },
    jointPt: [19.55, 21, 4.5], ghostPt: [23.6, 28, 2 * HR + SLAB + 1.5] };
  resets.push(() => { struct.shiftR(0); struct.side(0); struct.gf(0); struct.joint(0); struct.ghostFloor(0); });

  // ---------- ghost (all homes translucent)
  ghostMats.forEach((m) => { m.transparent = true; });
  const ghost = { set(a) { const g = ease(a); ghostMats.forEach((m) => { m.opacity = 1 - 0.8 * g; m.depthWrite = g < 0.05; }); } };
  resets.push(() => ghost.set(0));

  // ---------- dimension bars (3D, orange): width across the side unit, length along the rear strip
  const dimM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const cone = new THREE.ConeGeometry(0.85, 1.6, 12);
  function dimBar(a, b, z) { const g = add(new THREE.Group()); const A = P(...a, z), B = P(...b, z), len = A.distanceTo(B); const dir = B.clone().sub(A).normalize();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 1), dimM); g.add(bar); const c1 = new THREE.Mesh(cone, dimM), c2 = new THREE.Mesh(cone, dimM); g.add(c1, c2);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir); const up = new THREE.Vector3(0, 1, 0);
    c1.quaternion.setFromUnitVectors(up, dir.clone().negate()); c2.quaternion.setFromUnitVectors(up, dir); bar.quaternion.copy(q);
    const mid = A.clone().add(B).multiplyScalar(0.5);
    const D = { set(p) { p = clamp(p); g.visible = p > 0.01; const L = Math.max(0.01, (len - 1.2) * ease(p)); bar.scale.z = L; bar.position.copy(mid); c1.position.copy(mid).addScaledVector(dir, -L / 2 - 0.3); c2.position.copy(mid).addScaledVector(dir, L / 2 + 0.3); },
      mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z] }; resets.push(() => D.set(0)); return D; }
  const dims = { width: dimBar([19.6, 18.2], [27.6, 18.2], 1.2), length: dimBar([29.0, 30.6], [29.0, 38.9], 4.0) };

  // ---------- 3D SAMPLE boards (rounded slab + paper face on two legs)
  function board(kind, x, y, w, h, rot = 0.35) { const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rot;
    const legM = std('#4A5563', { roughness: 0.5 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 0.9), legM); l.position.set(dx, 1.7, 0.1); l.castShadow = true; g.add(l); });
    const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); tilt.position.y = 3.0; tilt.rotation.x = -0.12; rise.add(tilt);
    const body = new THREE.Mesh(new RoundedBoxGeometry(w + 0.4, h + 0.4, 0.32, 4, 0.14), std('#C9D2DC', { roughness: 0.6 })); body.position.set(0, h / 2, -0.1); body.castShadow = true; tilt.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: boardTex(kind), roughness: 0.85 }))); face.position.set(0, h / 2, 0.1); tilt.add(face);
    let stamp = null; if (kind === 'approval') { const sm = new THREE.MeshBasicMaterial({ map: stampTex(), transparent: true, toneMapped: false, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 });
      stamp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.42, w * 0.42 * 260 / 640), sm); stamp.position.set(w * 0.22, h * 0.24, 0.16); stamp.rotation.z = 0.12; tilt.add(stamp); }
    const b = { top: [x, y, h + 3.8], centre: [x, y, 3.0 + h / 2], set(p) { p = clamp(p); g.visible = p > 0.01; const k = p >= 1 ? 1 : backOut(p); rise.position.y = -h * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.3 + 0.7 * Math.min(1.1, k)); },
      stamp(a) { if (!stamp) return; a = clamp(a); stamp.visible = a > 0.01; const s = a >= 1 ? 1 : 1.8 - 0.8 * ease(a); stamp.scale.setScalar(s); stamp.material.opacity = Math.min(1, a * 1.6); } };
    resets.push(() => { b.set(0); b.stamp(0); }); return b; }
  const boards = { soil: board('soil', 8.5, -1.9, 7.2, 5.0, 0.3), approval: board('approval', 9.0, -1.9, 10.4, 7.3, 0.3), cert: board('cert', 21.0, -1.9, 8.0, 5.6, 0.25), agree: board('agree', 21.0, -1.9, 8.0, 5.6, 0.25) };
  const coreG = add(new THREE.Group()); coreG.position.copy(P(14, -1.6, 0)); ['#86603F', '#9C7050', '#B38459', '#C9A27A'].forEach((c, i) => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.9, 20), std(c, { roughness: 0.95 })); s.position.y = 0.45 + i * 0.92; s.castShadow = true; coreG.add(s); });
  const core = { set(p) { p = clamp(p); coreG.visible = p > 0.01; coreG.scale.set(1, Math.max(0.001, backOut(p)), 1); } };
  resets.push(() => core.set(0));

  // ---------- walking arrows (chevrons along a path)
  const coneGeo = new THREE.ConeGeometry(0.62, 1.4, 12); coneGeo.rotateX(Math.PI / 2); const Z = new THREE.Vector3(0, 0, 1);
  function walker(pts, N = 18) { const curve = new THREE.CatmullRomCurve3(pts.map((p) => P(...p)), false, 'centripetal'); const m = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true });
    const ms = Array.from({ length: N }, () => add(new THREE.Mesh(coneGeo, m)));
    const w = { curve, at(u) { const p = curve.getPointAt(clamp(u)); return [p.x, -p.z, p.y]; },
      set(a, phase = 0, color = ORANGE, reveal = 1) { a = clamp(a); m.color.set(color); m.opacity = a; ms.forEach((me, i) => { const u = (((i / N) + phase) % 1 + 1) % 1; const vis = a > 0.01 && u <= reveal; me.visible = vis; if (!vis) return;
        me.position.copy(curve.getPointAt(u)); me.quaternion.setFromUnitVectors(Z, curve.getTangentAt(u).normalize()); }); } };
    resets.push(() => w.set(0)); return w; }
  const walks = {
    bad: walker([[6.5, -2.5, 0.8], [6.8, 3.0, 0.8], [11.5, 6.4, 1.4], [16.5, 6.6, 1.4], [20.5, 8.5, 0.8], [24.4, 13, 0.8], [24.4, 19.2, 0.8]], 20),
    side: walker([[25.2, -2.5, 0.8], [25.2, 6, 0.8], [25.2, 13, 0.8], [24.4, 19.2, 0.8]], 14),
    rear: walker([[26.4, -2.5, 0.8], [26.4, 14, 0.8], [26.4, 26, 0.8], [25.8, 30.2, 0.8]], 18),
    gf: walker([[25.4, -2.5, 0.8], [25.4, 6.0, 0.9], [25.4, 16.2, TOPZ / 2 + 0.9], [25.4, 25.4, TOPZ + 0.9], [24.2, 27.2, TOPZ + 0.9], [22.2, 27.2, TOPZ + 0.9]], 18) };

  const cams = {
    wide: { s: 15.5, yaw: -0.55, pitch: 0.94, tx: 1150, ty: 600, fx: 15, fy: 19, fz: 5 },
    hero: { s: 15, yaw: -0.62, pitch: 0.9, tx: 1150, ty: 560, fx: 15, fy: 20, fz: 6 },
    top: { s: 16, yaw: -0.42, pitch: 1.12, tx: 1100, ty: 560, fx: 15, fy: 21, fz: 2 },
    front: { s: 21, yaw: -0.45, pitch: 0.92, tx: 1150, ty: 600, fx: 17, fy: 7, fz: 3 },
    gate: { s: 19, yaw: -0.3, pitch: 0.9, tx: 1200, ty: 600, fx: 21, fy: 7, fz: 2 },
    side: { s: 19, yaw: -0.85, pitch: 0.92, tx: 1250, ty: 560, fx: 22, fy: 22, fz: 4 },
    gap: { s: 24, yaw: 2.9, pitch: 0.72, tx: 1200, ty: 600, fx: 10.5, fy: 27, fz: 3.5 },
    back: { s: 18, yaw: -2.6, pitch: 0.92, tx: 1150, ty: 560, fx: 17, fy: 33, fz: 3 },
    roof: { s: 18, yaw: -0.5, pitch: 1.02, tx: 1150, ty: 520, fx: 14, fy: 27, fz: 9 },
    yard: { s: 22, yaw: -0.35, pitch: 0.92, tx: 1200, ty: 540, fx: 12, fy: 3.5, fz: 5 } };

  const R = { root, W, H, SLAB, TOPZ, LAY, layout, homes: { famS, rentS, famR, rentR, famG, rentG }, wet, yard, screen, stair, gate, path, meters, elec: elecLines, water: waterLines, drain, access, link, struct, ghost, dims, boards, core, walks, cams,
    FAM, RENT, reset() { resets.forEach((f) => f()); } };
  R.reset();
  return R;
}
