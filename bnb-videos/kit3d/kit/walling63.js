// Y63 walling kit (Red brick, fly-ash brick or AAC block · Honest Compare, compare by TYPE, never brands). Everything stands on the lifted 30×40 tile.
// FRONT (y 9.6–10.6): three short wall samples side by side (red clay brick · grey fly-ash brick · pale AAC block), real 3D units (InstancedMesh)
// standing proud of a recessed mortar core, built course by course. AAC has a thin-joint layout and a "thick mortar" mistake layout. Per sample: base glow
// ring, heat tint, plaster coat (grows bottom-up), service channel (cut → filled), top bed (thick mortar · thin adhesive) + a unit settling on it.
// LOOSE UNITS (y 5.6): one unit of each in front (brick-sized · brick-sized · larger block); the AAC one splits to show a face of tiny air pockets.
// Ch1 props: a kiln flame (red), an ash cloud + press plate (fly-ash), a steam-pressure chamber outline with puffs (AAC).
// SCALE (front centre, ch2): platform + dial board WITHOUT numbers (needle only), stacks of each type that drop on in turn.
// RCC FRAME (back, y 27.5–28.5): footings, columns, plinth + top beam, three bays filled with the three wall types (bay 2 has a window + shade),
// load arrows (thinner for the lighter wall), a swap arrow (red), roof slab, cross-breeze arrows, crack at a wall–column joint (red) → mesh strip (teal) → plaster.
// Sun + heat arrows (ch3), rain streaks (ch5), geyser + cabinet on brackets (ch4), a water tray + dipping brick (ch4), a delivery pallet with one chipped unit (ch5).
// Boards: the SAMPLE drawing roll with a blank "[wall type: from your engineer]" box, the closing checklist.
// NO brands, prices, unit sizes, weights, densities, strengths, thermal values, joint or wall thicknesses, curing days or percentages. Every set(...) is pure; reset() per frame.
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22). Root at W(0,0,0); a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — units stand 0.05 proud of the core, decals ≥ 0.04 ft proud + polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#3E8EDB';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const rnd = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const glowMat = (c, k = 0.4) => std(c, { roughness: 0.5, emissive: new THREE.Color(c), emissiveIntensity: k });
// three types: unit length / height (plan ft, exaggerated for reading, NOT to scale), joint, colours
const TYPES = [
  { k: 'red', L: 1.0, H: 0.42, J: 0.085, cols: ['#B8643E', '#AD5B36', '#C06E46', '#A8583A', '#B5613F'], core: '#D3C3A8', rough: 0.9 },
  { k: 'flyash', L: 1.0, H: 0.42, J: 0.07, cols: ['#A3A6A6', '#9DA0A1', '#A7AAA9'], core: '#CFC8BC', rough: 0.7 },
  { k: 'aac', L: 2.0, H: 0.95, J: 0.03, cols: ['#ECE7DC', '#E7E2D6', '#EFEAE0'], core: '#C9C3B8', rough: 0.95 }];
// a bond pattern tile (4 units × 4 courses) for the frame bays
function bondDraw(ti, thick = false) { return (x, w, h) => { const T = TYPES[ti], r = rnd(11 + ti); x.fillStyle = thick ? '#B9B2A6' : T.core; x.fillRect(0, 0, w, h);
  const cw = w / 4, ch = h / 4, j = (thick ? 0.16 : T.J / T.L) * cw * (ti === 2 && !thick ? 1.2 : 1);
  for (let rr = 0; rr < 4; rr++) for (let k = -1; k < 5; k++) { const ox = (rr % 2) * cw / 2; x.fillStyle = T.cols[Math.floor(r() * T.cols.length)]; x.fillRect(k * cw + ox + j / 2, rr * ch + j / 2, cw - j, ch - j);
    if (ti === 2) { x.fillStyle = 'rgba(160,150,135,0.25)'; for (let q = 0; q < 14; q++) x.fillRect(k * cw + ox + r() * cw, rr * ch + r() * ch, 2, 2); } } }; }

export function buildWalling(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22;
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);

  // =============== WALL SAMPLES (front)
  const SX = [6.6, 15, 23.4], YW = 10, TH = 1.0, WW = 6.4, HH = 4.6, ZB = ZT + 0.5;
  const unitGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.03);
  const samples = SX.map((cx, ti) => {
    const T = TYPES[ti], g = add(new THREE.Group()); const rise = add(new THREE.Group(), g);
    box(g, cx - WW / 2 - 0.5, cx + WW / 2 + 0.5, YW - 0.9, YW + TH + 0.7, ZT + 0.004, ZB, std('#B7A58A', { roughness: 0.9 }));
    const ringM = glowMat(ORANGE, 0.9), rg = add(new THREE.Group(), g); const e = 0.16, x0 = cx - WW / 2 - 0.5, x1 = cx + WW / 2 + 0.5, y0 = YW - 0.9, y1 = YW + TH + 0.7;
    box(rg, x0, x1, y0, y0 + e, ZB - 0.02, ZB + 0.08, ringM, false); box(rg, x0, x1, y1 - e, y1, ZB - 0.02, ZB + 0.08, ringM, false);
    box(rg, x0, x0 + e, y0 + e + 0.01, y1 - e - 0.01, ZB - 0.02, ZB + 0.08, ringM, false); box(rg, x1 - e, x1, y0 + e + 0.01, y1 - e - 0.01, ZB - 0.02, ZB + 0.08, ringM, false);
    // layouts: 0 = normal joints, 1 = thick mortar (AAC mistake only)
    const layouts = [T.J, 0.16].slice(0, ti === 2 ? 2 : 1).map((J, li) => {
      const lg = add(new THREE.Group(), rise); const coreM = std(li ? '#A9A296' : T.core, { roughness: 0.95 });
      const list = []; const r = rnd(31 + ti * 7 + li); const ph = T.H + J, nC = Math.floor(HH / ph), CT = nC * ph - J / 2 - 0.01;
      const core = box(lg, cx - WW / 2 + 0.02, cx + WW / 2 - 0.02, YW + 0.05, YW + TH - 0.05, ZB + 0.004, ZB + CT, coreM);
      for (let c = 0; c < nC; c++) { const z0 = ZB + J / 2 + c * ph, off = (c % 2) * (T.L + J) / 2;
        for (let a = cx - WW / 2 - off; a < cx + WW / 2; a += T.L + J) { const lo = Math.max(cx - WW / 2 + J / 2, a + J / 2), hi = Math.min(cx + WW / 2 - J / 2, a + T.L + J / 2); if (hi - lo < 0.2) continue; list.push({ c, lo, hi, z0 }); } }
      const um = std('#FFFFFF', { roughness: T.rough, emissive: new THREE.Color('#000000') }); const im = new THREE.InstancedMesh(unitGeo, um, list.length); im.castShadow = im.receiveShadow = true;
      const mm = new THREE.Matrix4(), col = new THREE.Color();
      list.forEach((u, i) => { mm.compose(P((u.lo + u.hi) / 2, YW + TH / 2, u.z0 + T.H / 2), new THREE.Quaternion(), new THREE.Vector3(u.hi - u.lo, T.H, TH)); im.setMatrixAt(i, mm); im.setColorAt(i, col.set(T.cols[Math.floor(r() * T.cols.length)])); });
      lg.add(im); return { lg, core, im, um, n: list.length, nC, CT, topZ: ZB + nC * ph - J / 2 };
    });
    // plaster coat on the front face (grows bottom-up)
    const plM = std('#EFE6D6', { roughness: 0.95, emissive: new THREE.Color('#000000') }); const plaster = box(g, cx - WW / 2 + 0.05, cx + WW / 2 - 0.05, YW - 0.14, YW - 0.06, ZB + 0.01, ZB + HH, plM);
    // service channel: vertical down from the top, then across (dark groove → filled)
    const chM = std('#3A322C', { roughness: 0.9, emissive: new THREE.Color('#000000') }); const chG = add(new THREE.Group(), g);
    const chV = box(chG, -0.14, 0.14, 0, 0.1, -1, 0, chM, false); const chH = box(chG, 0, 1, 0, 0.1, -0.14, 0.14, chM, false);
    const CVX = cx + 1.2, CTOP = ZB + HH, CMID = ZB + HH * 0.42;
    // top bed: thick mortar (red) / thin adhesive (aac), + a unit that settles on it
    const bedM = std(ti === 2 ? '#D9DDD6' : '#9C958A', { roughness: 0.95, emissive: new THREE.Color('#000000') }); const bed = box(g, 0, 1, YW + 0.06, YW + TH - 0.06, 0, 1, bedM, false);
    const topU = new THREE.Mesh(unitGeo, std(T.cols[0], { roughness: T.rough, emissive: new THREE.Color('#000000') })); topU.castShadow = true; g.add(topU);
    const s = { g, ti, top: [cx, YW, ZB + HH + 0.7], face: (u = 0, v = 0.5) => [cx + u * WW / 2, YW - 0.2, ZB + v * HH], base: [cx, YW - 0.9, ZB],
      set(o = {}) { const v = o.show ?? 0; g.visible = v > 0.01; if (!g.visible) return; g.position.y = -3 * (1 - (v < 1 ? backOut(v) : 1));
        const thick = ti === 2 && (o.thick || 0) > 0.5; layouts.forEach((L, li) => { L.lg.visible = li === (thick ? 1 : 0); });
        const L = layouts[thick ? 1 : 0], b = o.build ?? 1; L.im.count = Math.round(L.n * clamp(b)); L.core.scale.y = Math.max(0.001, clamp(b)); L.core.position.y = ZB + 0.004 + (L.CT - 0.004) * clamp(b) / 2;
        L.core.visible = b > 0.01;
        const hi = o.hi || 0; rg.visible = hi > 0.01; const hc = o.hiCol || ORANGE; ringM.color.set(hc); ringM.emissive.set(hc); ringM.emissiveIntensity = 0.9 * hi;
        const heat = clamp(o.heat || 0), flash = clamp(o.flash || 0); L.um.emissive.set(flash > 0 ? RED : '#FF7A2A'); L.um.emissiveIntensity = Math.max(0.3 * heat, 0.65 * flash);
        const pl = clamp(o.plaster || 0); plaster.visible = pl > 0.01; plaster.scale.y = Math.max(0.001, pl); plaster.position.y = ZB + 0.01 + (HH - 0.01) * pl / 2; plM.emissive.set(TEAL); plM.emissiveIntensity = 0.25 * clamp(o.plasterGlow || 0);
        const cu = clamp(o.chan || 0), fi = clamp(o.fill || 0); chG.visible = cu > 0.01; const cv = clamp(cu * 1.6), chh = clamp(cu * 1.6 - 0.6);
        chV.scale.set(1, Math.max(0.001, cv * (CTOP - CMID)), 1); chV.position.copy(P(CVX, YW - 0.04, CTOP - cv * (CTOP - CMID) / 2));
        chH.visible = chh > 0.01; chH.scale.set(Math.max(0.001, chh * 2.4), 1, 1); chH.position.copy(P(CVX - chh * 2.4 / 2, YW - 0.04, CMID));
        chM.color.set(fi > 0.5 ? '#C9C2B6' : '#3A322C'); chM.emissive.set(TEAL); chM.emissiveIntensity = 0.5 * fi * (fi > 0.5 ? 1 : 0);
        const bd = clamp(o.bed || 0); bed.visible = bd > 0.01; const bh = ti === 2 ? 0.08 : 0.3; bed.scale.set(Math.max(0.001, bd * (WW - 0.4)), bh, 1); bed.position.copy(P(cx - WW / 2 + 0.2 + bd * (WW - 0.4) / 2, YW + TH / 2, L.topZ + bh / 2 + 0.01));
        bedM.emissive.set(TEAL); bedM.emissiveIntensity = ti === 2 ? 0.35 * clamp(o.bedGlow || 0) : 0;
        const tu = o.unit || 0; topU.visible = tu > 0.01; if (topU.visible) { const ux = cx - WW / 2 + 0.3 + T.L * 0.6; topU.scale.set(T.L * 1.15, T.H, TH);
          topU.position.copy(P(ux, YW + TH / 2, L.topZ + bh + T.H / 2 + 0.02 + 3 * (1 - ease(tu)))); topU.material.emissive.set(TEAL); topU.material.emissiveIntensity = 0.45 * clamp(o.unitGlow || 0); } } };
    R(() => s.set({})); return s; });

  // =============== LOOSE UNITS (in front), 1.5× for reading
  const UY = 5.6, US = 1.5;
  const pocketC = canvasTex(400, 200, (x, w, h) => { const r = rnd(77); x.fillStyle = '#EEE9DE'; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { const rr = 1.5 + r() * 5.5; x.fillStyle = `rgba(${120 + r() * 40},${112 + r() * 40},${100 + r() * 30},0.85)`; x.beginPath(); x.ellipse(r() * w, r() * h, rr, rr * (0.7 + r() * 0.3), 0, 0, 7); x.fill(); } });
  const loose = SX.map((cx, ti) => { const T = TYPES[ti], g = add(new THREE.Group()); const ux = cx, l = T.L * US, hgt = T.H * US, d = 0.5 * US * (ti === 2 ? 1.6 : 1);
    box(g, cx - 2, cx + 2, UY - 1.4, UY + 1.4, ZT + 0.004, ZT + 0.3, std('#A8967C', { roughness: 0.9 }));
    const m = std(T.cols[0], { roughness: T.rough, emissive: new THREE.Color('#000000') });
    const backH = new THREE.Group(), frontH = new THREE.Group(); g.add(backH, frontH);
    if (ti === 2) { const pm = std('#FFFFFF', { map: pocketC.t, roughness: 0.95 }); const bm = box(backH, ux - l / 2, ux + l / 2, UY, UY + d / 2, ZT + 0.31, ZT + 0.31 + hgt, [m, m, m, m, pm, m]);
      box(frontH, ux - l / 2, ux + l / 2, UY - d / 2, UY - 0.01, ZT + 0.31, ZT + 0.31 + hgt, m); void bm; }
    else box(backH, ux - l / 2, ux + l / 2, UY - d / 2, UY + d / 2, ZT + 0.31, ZT + 0.31 + hgt, m);
    const u = { g, top: [ux, UY, ZT + 0.31 + hgt + 0.3], mid: [ux, UY - d / 2, ZT + 0.31 + hgt / 2],
      set(o = {}) { const v = o.show || 0; g.visible = v > 0.01; if (!g.visible) return; const k = v < 1 ? backOut(v) : 1; g.position.y = 4 * (1 - Math.min(1, k)); m.emissive.set(o.glowCol || ORANGE); m.emissiveIntensity = 0.5 * clamp(o.glow || 0);
        const sp = ease(o.split || 0); frontH.position.set(0, 0, 2.2 * sp); frontH.visible = sp < 0.97; } };
    R(() => u.set({})); return u; });
  // ch1 props: kiln flame, ash cloud + press plate, steam chamber
  const flameG = add(new THREE.Group()); flameG.position.copy(P(SX[0] + 2.6, UY + 0.2, ZT + 0.3));
  const flames = [['#FF5A1A', 0.55, 1.9, 0], ['#FF9A2A', 0.38, 1.4, 0.15], ['#FFD25A', 0.22, 0.9, 0.3]].map(([c, r, h, dx]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 18), new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.92 })); m.position.set(dx, h / 2, 0.05 * dx); flameG.add(m); return m; });
  box(flameG, -0.9, 0.9, -0.5, 0.5, -0.02, 0.18, std('#4A3A30'));
  const ashG = add(new THREE.Group()); const ashR = rnd(5); const puffs = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.35 + ashR() * 0.3, 14, 10), new THREE.MeshStandardMaterial({ color: '#8E9092', transparent: true, opacity: 0.7, roughness: 1 })); m.userData.o = [ashR() * 2 - 1, ashR() * 2 - 1, ashR()]; ashG.add(m); return m; });
  const press = add(new THREE.Group()); box(press, -1.3, 1.3, -0.9, 0.9, 0, 0.25, std('#4F5A66', { roughness: 0.5, metalness: 0.3 })); box(press, -0.15, 0.15, -0.15, 0.15, 0.25, 3, std('#5F6F86', { roughness: 0.5, metalness: 0.3 }));
  const steamG = add(new THREE.Group()); steamG.position.copy(P(SX[2], UY + 2.2, ZT + 1.6));
  const chamberM = new THREE.MeshStandardMaterial({ color: '#BFD3E0', transparent: true, opacity: 0.45, roughness: 0.3, depthWrite: false, side: THREE.DoubleSide });
  { const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 5.2, 32, 1, true), chamberM); cyl.rotation.z = Math.PI / 2; steamG.add(cyl);
    const ringM = std('#5F6F86', { roughness: 0.5, metalness: 0.3 }); [-2.6, -0.9, 0.9, 2.6].forEach((x) => { const t = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.08, 8, 40), ringM); t.rotation.y = Math.PI / 2; t.position.x = x; steamG.add(t); }); }
  const steam = Array.from({ length: 6 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.6, toneMapped: false })); m.userData.i = i; steamG.add(m); return m; });
  const makers = { set(o = {}) { const t = o.t || 0;
      const f = clamp(o.flame || 0); flameG.visible = f > 0.01; flames.forEach((m, i) => { m.scale.set(f, Math.max(0.01, f * (1 + 0.12 * Math.sin(t * 11 + i * 2))), f); });
      const a = clamp(o.ash || 0); ashG.visible = a > 0.01; puffs.forEach((m) => { const [ox, oy, oz] = m.userData.o; m.position.copy(P(SX[1] + 2.4 + ox * 0.9, UY + 0.4 + oy * 0.6, ZT + 1.2 + oz * 1.4 + 0.3 * Math.sin(t * 1.3 + ox * 3))); m.material.opacity = 0.7 * a; m.scale.setScalar(0.5 + 0.5 * a); });
      const pr = o.press || 0; press.visible = pr > 0.01; press.position.copy(P(SX[1], UY, ZT + 0.31 + 0.63 + 0.03 + 2.4 * (1 - ease(pr))));
      const s2 = clamp(o.steam || 0); steamG.visible = s2 > 0.01; steamG.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * s2)); chamberM.opacity = 0.45 * s2;
      steam.forEach((m) => { const ph = ((t * 0.5 + m.userData.i / 6) % 1); m.position.set(-2 + m.userData.i * 0.8, 1.4 + ph * 2.2, 0); m.material.opacity = 0.6 * s2 * (1 - ph); m.scale.setScalar(0.6 + ph); }); } };
  R(() => makers.set({}));

  // =============== SCALE (front centre)
  const SCX = 15, SCY = 4.4;
  const scaleG = add(new THREE.Group()); const metM = std('#5F6F86', { roughness: 0.45, metalness: 0.35 });
  box(scaleG, SCX - 3, SCX + 3, SCY - 2.2, SCY + 2.2, ZT + 0.004, ZT + 0.6, metM); box(scaleG, SCX - 2.7, SCX + 2.7, SCY - 1.9, SCY + 1.9, ZT + 0.6, ZT + 0.8, std('#C9CED4', { roughness: 0.35, metalness: 0.4 }));
  box(scaleG, SCX - 0.2, SCX + 0.2, SCY + 2.0, SCY + 2.4, ZT + 0.6, ZT + 4.2, metM);
  const dialC = canvasTex(600, 420, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1B2A3C'; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
    const cx = w / 2, cy = h - 80, r = 230; x.lineWidth = 14; x.lineCap = 'round'; const g = x.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, '#2BB3A8'); g.addColorStop(1, '#EF4B06'); x.strokeStyle = g; x.beginPath(); x.arc(cx, cy, r, Math.PI * 1.08, Math.PI * 1.92); x.stroke();
    x.strokeStyle = '#1B2A3C'; x.lineWidth = 5; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.08 + 0.84 * i / 10); x.beginPath(); x.moveTo(cx + Math.cos(a) * (r - 30), cy + Math.sin(a) * (r - 30)); x.lineTo(cx + Math.cos(a) * (r - (i % 5 ? 52 : 66)), cy + Math.sin(a) * (r - (i % 5 ? 52 : 66))); x.stroke(); }
    x.fillStyle = '#1B2A3C'; inter(x, 30); x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillText('LIGHTER', 36, h - 36); x.textAlign = 'right'; x.fillText('HEAVIER', w - 36, h - 36); });
  const dialG = add(new THREE.Group(), scaleG); dialG.position.copy(P(SCX, SCY + 2.05, ZT + 5.6));
  rbox(dialG, 5.2, 3.7, 0.22, 0.08, std('#D6CCBE', { roughness: 0.7 })); const dface = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 3.5), new THREE.MeshStandardMaterial(decal({ map: dialC.t, roughness: 0.8 }))); dface.position.z = 0.13; dialG.add(dface);
  const needle = new THREE.Group(); needle.position.set(0, -3.5 / 2 + 80 / 420 * 3.5, 0.2); dialG.add(needle);
  { const nm = glowMat('#1B2A3C', 0.1); const n = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.75, 0.05), nm); n.position.y = 0.875; needle.add(n); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 20), std(ORANGE)); hub.rotation.x = Math.PI / 2; needle.add(hub); }
  // stacks: brick-type = 3 × 2 × 2 units; AAC = one larger block of about the same outside size
  const stacks = [0, 1, 2].map((ti) => { const T = TYPES[ti], g = add(new THREE.Group(), scaleG); const m = std(T.cols[0], { roughness: T.rough });
    if (ti === 2) box(g, -1.6, 1.6, -0.85, 0.85, 0, 1.75, m); else for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) box(g, -1.6 + a * 1.07 + 0.02, -1.6 + (a + 1) * 1.07 - 0.02, -0.85 + b * 0.85 + 0.02, -0.85 + (b + 1) * 0.85 - 0.02, c * 0.88 + 0.01, (c + 1) * 0.88 - 0.01, std(T.cols[(a + b + c) % T.cols.length], { roughness: T.rough }));
    return g; });
  const scale = { needleAt: [SCX, SCY + 2.0, ZT + 6.4], plate: [SCX, SCY, ZT + 0.8], set(o = {}) { const v = o.show || 0; scaleG.visible = v > 0.01; if (!scaleG.visible) return; scaleG.scale.setScalar(Math.max(0.001, v < 1 ? backOut(v) : 1));
      stacks.forEach((g, i) => { const k = (o.stacks || [0, 0, 0])[i] || 0; g.visible = k > 0.01 && k < 1.99; const drop = clamp(k), off = clamp(k - 1);
        g.position.copy(P(SCX + 8 * ease(off), SCY, ZT + 0.82 + 5 * (1 - ease(drop)))); g.rotation.y = 0; });
      needle.rotation.z = 0.4 * Math.PI * (1 - 2 * clamp(o.needle || 0)); } };
  R(() => scale.set({}));

  // =============== RCC FRAME (back)
  const FY = 28, CXS = [3, 11, 19, 27], FZ0 = ZT + 0.004, ZPB = ZT + 1.2, ZTB0 = ZT + 6.2, ZTB1 = ZT + 7;
  const frameG = add(new THREE.Group()); const frameRise = add(new THREE.Group(), frameG); const concM = std('#BDB4A6', { roughness: 0.85, emissive: new THREE.Color('#000000') });
  CXS.forEach((x) => { box(frameRise, x - 1.2, x + 1.2, FY - 1.2, FY + 1.2, FZ0, ZT + 0.4, concM); box(frameRise, x - 0.55, x + 0.55, FY - 0.55, FY + 0.55, ZT + 0.4 + 0.004, ZTB1 + 0.02, concM); });
  box(frameRise, 2.45 - 0.2, 27.55 + 0.2, FY - 0.45, FY + 0.45, ZT + 0.42, ZPB, concM); box(frameRise, 2.45 - 0.2, 27.55 + 0.2, FY - 0.45, FY + 0.45, ZTB0, ZTB1 - 0.03, concM);
  const bayTex = [0, 1, 2].map((ti) => canvasTex(512, 512, bondDraw(ti)));
  const bayTexRed = canvasTex(512, 512, bondDraw(0));
  const WIN = { x0: 13.7, x1: 16.3, z0: ZT + 2.9, z1: ZT + 4.9 };
  const bays = [0, 1, 2].map((ti) => { const T = TYPES[ti], bx0 = CXS[ti] + 0.57, bx1 = CXS[ti + 1] - 0.57, g = add(new THREE.Group(), frameRise);
    const mk = (tex) => { const t = tex.t.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
    const sideM = std(T.core, { roughness: 0.9 });
    const piece = (x0, x1, z0, z1, tex) => { const t = mk(tex); t.repeat.set((x1 - x0) / (4 * (T.L + T.J)), (z1 - z0) / (4 * (T.H + T.J))); t.offset.set((x0 - bx0) / (4 * (T.L + T.J)), (z0 - ZPB) / (4 * (T.H + T.J)));
      const fm = std('#FFFFFF', { map: t, roughness: T.rough, emissive: new THREE.Color('#000000') }); const me = box(g, x0, x1, FY - 0.35, FY + 0.35, z0, z1, [sideM, sideM, sideM, sideM, fm, fm]); return fm; };
    const ps = [], psRed = []; const Z0 = ZPB + 0.01, Z1 = ZTB0 - 0.01;
    const rects = ti === 1 ? [[bx0, WIN.x0, Z0, Z1], [WIN.x1, bx1, Z0, Z1], [WIN.x0, WIN.x1, Z0, WIN.z0], [WIN.x0, WIN.x1, WIN.z1, Z1]] : [[bx0, bx1, Z0, Z1]];
    const main = add(new THREE.Group(), g), alt = add(new THREE.Group(), g);
    rects.forEach((r) => { const gg = g; ps.push(piece(...r, bayTex[ti])); }); main.add(...g.children.filter((c) => c.isMesh));
    let altMat = null; if (ti === 2) { const t = mk(bayTexRed); t.repeat.set((bx1 - bx0) / (4 * 1.085), (Z1 - Z0) / (4 * 0.505)); altMat = std('#FFFFFF', { map: t, roughness: 0.9, emissive: new THREE.Color('#000000') }); box(alt, bx0, bx1, FY - 0.35, FY + 0.35, Z0, Z1, [sideM, sideM, sideM, sideM, altMat, altMat]); }
    return { g, main, alt, ps, altMat, bx0, bx1, mid: [(bx0 + bx1) / 2, FY - 0.4, (Z0 + Z1) / 2], top: [(bx0 + bx1) / 2, FY, ZTB1 + 0.6] }; });
  // window shade (chajja) over bay 2 window
  const shadeM = std('#E9DCC6', { roughness: 0.8, emissive: new THREE.Color('#000000') }); const shade = box(frameRise, WIN.x0 - 0.5, WIN.x1 + 0.5, FY - 1.6, FY - 0.36, WIN.z1 + 0.15, WIN.z1 + 0.4, shadeM);
  const roofM = std('#E9DCC6', { roughness: 0.85, emissive: new THREE.Color('#000000') }); const roof = box(frameRise, 1.6, 28.4, FY - 3.2, FY + 1.6, ZTB1 + 0.004, ZTB1 + 0.55, roofM);
  // load arrows (per bay, in front of the wall) + footing arrows
  const arrowMat = glowMat(ORANGE, 0.7);
  const mkArrow = (r, len, mat = arrowMat) => { const g = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 14), mat); sh.position.y = len / 2; const hd = new THREE.Mesh(new THREE.ConeGeometry(r * 2.4, r * 4, 18), mat); hd.position.y = len + r * 2; g.add(sh, hd); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return g; };
  const loadArrows = [0, 1, 2].map((ti) => { const a = mkArrow(ti === 2 ? 0.08 : 0.2, 2.6); a.rotation.z = Math.PI; frameRise.add(a); return a; });
  const footArrows = CXS.map((x) => { const a = mkArrow(0.14, 1.2); a.rotation.z = Math.PI; frameRise.add(a); a.userData.x = x; return a; });
  // swap arrow (curved, red) above bay 3
  const swapM = glowMat(RED, 0.8); const swapG = add(new THREE.Group(), frameRise); { const tor = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.14, 10, 40, Math.PI * 1.4), swapM); swapG.add(tor); const hd = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.7, 16), swapM); hd.position.set(1.6, 0, 0); hd.rotation.z = 0; swapG.add(hd); }
  swapG.position.copy(P(23, FY - 1.4, ZTB1 + 2.4));
  // cross-breeze: teal arrows through the bay-2 window (front → back)
  const breezeM = glowMat(TEAL, 0.8); const breeze = [0, 1, 2, 3].map(() => { const a = mkArrow(0.09, 1.1, breezeM); a.rotation.x = -Math.PI / 2; frameRise.add(a); return a; });
  // crack at bay-1 / column joint, mesh strip, plaster over
  const crackC = canvasTex(96, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = RED; x.lineWidth = 12; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); const r = rnd(9); x.moveTo(w / 2, 8); for (let y = 40; y < h; y += 34) x.lineTo(w / 2 + (r() - 0.5) * 30, y); x.stroke(); });
  const crackM = new THREE.MeshBasicMaterial(decal({ map: crackC.t, transparent: true, depthWrite: false, toneMapped: false })); const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.9, ZTB0 - ZPB - 0.3), crackM);
  crack.position.copy(P(CXS[1] - 0.95, FY - 0.35 - 0.045, (ZTB0 + ZPB) / 2)); crack.renderOrder = 2; frameRise.add(crack);
  const meshC = canvasTex(128, 512, (x, w, h) => { x.fillStyle = 'rgba(43,179,168,0.35)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(43,179,168,0.95)'; x.lineWidth = 4; for (let i = -h; i < h; i += 26) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i + w); x.stroke(); x.beginPath(); x.moveTo(w, i); x.lineTo(0, i + w); x.stroke(); } });
  const meshM = new THREE.MeshStandardMaterial(decal({ map: meshC.t, transparent: true, depthWrite: false, roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.35 }));
  const meshS = new THREE.Mesh(new THREE.PlaneGeometry(2.0, ZTB0 - ZPB - 0.2), meshM); meshS.position.copy(P(CXS[1], FY - 0.62, (ZTB0 + ZPB) / 2)); meshS.renderOrder = 3; frameRise.add(meshS);
  const fplM = std('#EFE6D6', { roughness: 0.95 }); const fPlaster = box(frameRise, CXS[0] + 0.6, CXS[1] + 1.2, FY - 0.74, FY - 0.66, ZPB, ZTB0, fplM);
  const frame = { bays, crackAt: [CXS[1] - 0.72, FY - 0.5, (ZTB0 + ZPB) / 2 + 0.6], winAt: [15, FY - 0.5, WIN.z1], roofAt: [15, FY - 1, ZTB1 + 0.6], footAt: (i) => [CXS[i], FY - 1.2, ZT + 0.4], colAt: (i) => [CXS[i], FY - 0.6, ZT + 4],
    set(o = {}) { const v = o.show || 0; frameG.visible = v > 0.01; if (!frameG.visible) return; const t = o.t || 0;
      const fr = clamp(o.rise ?? 1); const fs = 0.02 + 0.98 * ease(fr); frameRise.scale.y = fs; frameRise.position.y = ZT * (1 - fs); frameG.position.y = -2 * (1 - ease(v));
      const fill = o.walls || [1, 1, 1]; bays.forEach((b, i) => { const k = clamp(fill[i] ?? 1); b.g.visible = k > 0.01; b.g.scale.y = Math.max(0.001, ease(k)); b.g.position.y = ZPB * (1 - ease(k));
        const hi = (o.hi || [0, 0, 0])[i] || 0; b.ps.forEach((m) => { m.emissive.set(o.hiCol || ORANGE); m.emissiveIntensity = 0.35 * hi; }); });
      const sw = clamp(o.swap || 0); swapG.visible = sw > 0.01; swapG.scale.setScalar(Math.max(0.001, backOut(sw))); swapG.rotation.z = -t * 1.2;
      const alt = sw > 0.45; bays[2].main.visible = !alt; bays[2].alt.visible = alt; if (bays[2].altMat) { bays[2].altMat.emissive.set(RED); bays[2].altMat.emissiveIntensity = 0.45 * (alt ? 1 : 0); }
      const la = clamp(o.load || 0); loadArrows.forEach((a, i) => { a.visible = la > 0.01; const ph = (t * 0.5 + i * 0.2) % 1; a.position.copy(P(bays[i].mid[0], FY - 0.9, ZTB0 - 0.4 - 1.0 * ph)); a.scale.setScalar(Math.max(0.001, la)); });
      const fa = clamp(o.foot || 0); footArrows.forEach((a, i) => { a.visible = fa > 0.01; a.position.copy(P(a.userData.x, FY - 1.6, ZT + 2.0 - 0.4 * ((t * 0.6 + i * 0.25) % 1))); a.scale.setScalar(Math.max(0.001, fa)); });
      arrowMat.emissiveIntensity = 0.7;
      const rf = clamp(o.roof || 0); roof.visible = rf > 0.01; roof.scale.y = Math.max(0.001, rf); roofM.emissive.set(ORANGE); roofM.emissiveIntensity = 0.3 * clamp(o.roofGlow || 0);
      const sh = clamp(o.shade ?? 0); shade.visible = sh > 0.01; shade.scale.x = Math.max(0.001, sh); shadeM.emissive.set(ORANGE); shadeM.emissiveIntensity = 0.35 * clamp(o.shadeGlow || 0);
      const bz = clamp(o.breeze || 0); breeze.forEach((a, i) => { a.visible = bz > 0.01; const ph = (t * 0.45 + i / 4) % 1; a.position.copy(P(15 + (i % 2 ? 0.5 : -0.5), FY - 6 + 12 * ph, (WIN.z0 + WIN.z1) / 2 + (i < 2 ? 0.3 : -0.3))); a.scale.setScalar(Math.max(0.001, bz * Math.sin(Math.PI * ph) * 1.4)); });
      const ck = clamp(o.crack || 0); crack.visible = ck > 0.01; crack.scale.y = Math.max(0.001, ck); crack.position.y = ZTB0 - 0.15 - (ZTB0 - ZPB - 0.3) * ck / 2;
      const ms = clamp(o.mesh || 0); meshS.visible = ms > 0.01; meshS.scale.y = Math.max(0.001, ms); meshS.position.y = ZPB + 0.1 + (ZTB0 - ZPB - 0.2) * ms / 2;
      const fp = clamp(o.plaster || 0); fPlaster.visible = fp > 0.01; fPlaster.scale.y = Math.max(0.001, fp); fPlaster.position.y = ZPB + (ZTB0 - ZPB) * fp / 2; } };
  R(() => frame.set({}));

  // =============== SUN + HEAT ARROWS
  const sunG = add(new THREE.Group()); const sunM = new THREE.MeshBasicMaterial({ color: '#FFC24A', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 28, 20), sunM));
  const haloM = new THREE.MeshBasicMaterial({ color: '#FFB03A', transparent: true, opacity: 0.25, toneMapped: false, depthWrite: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(2.0, 28, 20), haloM));
  const heatM = glowMat(ORANGE, 0.9); heatM.transparent = true;
  const heat = SX.map((cx, ti) => [0, 1].map((k) => { const a = mkArrow(0.2, 2.0, heatM.clone()); a.rotation.x = -Math.PI / 2; root.add(a); a.userData = { cx, ti, k }; return a; }));
  const dusk = SX.map((cx) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: '#FF8A3A', transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); m.scale.set(WW * 0.55, HH * 0.55, 0.9); m.position.copy(P(cx, YW + TH + 0.9, ZB + HH / 2)); root.add(m); return m; });
  const sun = { at: () => [sunG.position.x, -sunG.position.z, sunG.position.y], set(o = {}) { const v = o.show || 0; sunG.visible = v > 0.01; const a = o.arc ?? 0.5; sunG.position.copy(P(5 + 20 * a, 2, ZT + 7.5 + 3 * Math.sin(Math.PI * a))); sunG.scale.setScalar(Math.max(0.001, backOut(v)));
      sunM.color.set(o.low ? '#FF7A3A' : '#FFC24A');
      const h = o.heat || [0, 0, 0], t = o.t || 0; heat.forEach((pair, ti) => pair.forEach((a) => { const k = clamp(h[ti] || 0); a.visible = k > 0.01; if (!a.visible) return; const ph = (t * 0.42 + a.userData.k * 0.5 + ti * 0.13) % 1;
        const stop = ti === 2 ? 0.35 : 1.0; const yy = YW - 3.2 + (3.2 + stop + (ti === 2 ? 0 : TH + 0.6)) * ph; a.position.copy(P(a.userData.cx + (a.userData.k ? 1.2 : -1.2), yy, ZB + HH * (a.userData.k ? 0.62 : 0.38)));
        const fade = ti === 2 ? clamp((1 - ph) * 2.2) : clamp((1 - ph) * 5); a.scale.setScalar(Math.max(0.001, k * (ti === 2 ? 1 - 0.5 * ph : 1))); a.children.forEach((m) => { m.material.opacity = fade; }); }));
      const dk = o.dusk || 0; dusk.forEach((m, i) => { m.visible = i === 0 && dk > 0.01; m.material.opacity = 0.35 * dk; }); } };
  R(() => sun.set({}));

  // =============== RAIN (front of samples)
  const rainM = new THREE.MeshBasicMaterial({ color: '#9CC8F0', transparent: true, opacity: 0.75, toneMapped: false, depthWrite: false }); const rainR = rnd(21);
  const drops = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), rainM); m.rotation.x = 0.25; m.userData = { x: 2.5 + rainR() * 25, y: YW - 0.6 - rainR() * 2.5, p: rainR() }; root.add(m); return m; });
  const rain = { set(o = {}) { const a = clamp(o.a || 0), t = o.t || 0; drops.forEach((m) => { m.visible = a > 0.01; if (!m.visible) return; const ph = (t * 1.6 + m.userData.p) % 1; m.position.copy(P(m.userData.x, m.userData.y + ph * 0.6, ZB + HH + 2 - ph * (HH + 2))); }); rainM.opacity = 0.75 * a; } };
  R(() => rain.set({}));

  // =============== FIXINGS: geyser + cabinet on brackets (middle wall front face)
  const fixG = add(new THREE.Group()); const brM = std('#4F5A66', { roughness: 0.5, metalness: 0.3 }); const outM = new THREE.MeshBasicMaterial({ color: ORANGE, side: THREE.BackSide, toneMapped: false });
  const gey = new THREE.Group(); fixG.add(gey); { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 2.0, 28), std('#F4EFE6', { roughness: 0.4 })); c.castShadow = true; gey.add(c); const o = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.1, 28), outM); gey.add(o);
    [0.6, -0.6].forEach((y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.7), brM); b.position.set(0, y, 0.55); gey.add(b); }); }
  gey.position.copy(P(SX[1] - 1.5, YW - 0.9, ZB + 2.9));
  const cab = new THREE.Group(); fixG.add(cab); { const c = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.5, 0.9), std('#C9A77E', { roughness: 0.6 })); c.castShadow = true; cab.add(c); const o = new THREE.Mesh(new THREE.BoxGeometry(2.52, 1.62, 1.0), outM); cab.add(o);
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.3, 0.04), std('#7A5A3A')); d.position.set(0, 0, 0.47); cab.add(d); [-0.9, 0.9].forEach((x) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.5), brM); b.position.set(x, -0.9, 0.2); cab.add(b); }); }
  cab.position.copy(P(SX[1] + 1.4, YW - 0.6, ZB + 3.6));
  const fixings = { geyAt: [SX[1] - 1.5, YW - 0.9, ZB + 2.9], cabAt: [SX[1] + 1.4, YW - 0.6, ZB + 3.6], set(o = {}) { const gv = clamp(o.geyser || 0), cv = clamp(o.cabinet || 0); gey.visible = gv > 0.01; gey.scale.setScalar(Math.max(0.001, backOut(gv))); cab.visible = cv > 0.01; cab.scale.setScalar(Math.max(0.001, backOut(cv))); outM.color.set(o.teal ? TEAL : ORANGE); } };
  R(() => fixings.set({}));

  // =============== WATER TRAY + dipping brick (left of the red wall)
  const trayG = add(new THREE.Group()); const TX = 1.6, TY = 6.6; box(trayG, TX - 1.1, TX + 1.1, TY - 0.8, TY + 0.8, ZT + 0.004, ZT + 0.12, std('#5F6F86', { roughness: 0.5 }));
  [[TX - 1.1, TX - 0.98, TY - 0.8, TY + 0.8], [TX + 0.98, TX + 1.1, TY - 0.8, TY + 0.8], [TX - 0.98, TX + 0.98, TY - 0.8, TY - 0.68], [TX - 0.98, TX + 0.98, TY + 0.68, TY + 0.8]].forEach((r) => box(trayG, ...r, ZT + 0.12, ZT + 0.7, std('#5F6F86', { roughness: 0.5 })));
  const waterM = std(WATER, { roughness: 0.1, transparent: true, opacity: 0.8, emissive: new THREE.Color('#1E5FA0'), emissiveIntensity: 0.3 }); box(trayG, TX - 0.97, TX + 0.97, TY - 0.67, TY + 0.67, ZT + 0.13, ZT + 0.55, waterM, false);
  const dipB = new THREE.Mesh(unitGeo, std(TYPES[0].cols[0], { roughness: 0.9, emissive: new THREE.Color('#1E5FA0') })); dipB.scale.set(1.0 * US, 0.42 * US, 0.5 * US); dipB.castShadow = true; trayG.add(dipB);
  const tray = { at: [TX, TY, ZT + 1.2], set(o = {}) { const v = o.show || 0; trayG.visible = v > 0.01; if (!trayG.visible) return; trayG.scale.setScalar(Math.max(0.001, v < 1 ? backOut(v) : 1)); const d = o.dip || 0;
      const down = Math.sin(Math.PI * clamp(d)); dipB.position.copy(P(TX, TY, ZT + 2.4 - 2.0 * down)); dipB.material.emissiveIntensity = 0.5 * clamp(d * 1.5) * (d > 0.5 ? 1 : 0); } };
  R(() => tray.set({}));

  // =============== DELIVERY PALLET (front centre, ch5)
  const palG = add(new THREE.Group()); const palCX = 15, palCY = 4.6; const woodM = std('#9A6A42', { roughness: 0.8 });
  for (let i = 0; i < 5; i++) box(palG, palCX - 3 + i * 1.3, palCX - 3 + i * 1.3 + 1.0, palCY - 2, palCY + 2, ZT + 0.2, ZT + 0.34, woodM);
  [-1.6, 0, 1.6].forEach((dy) => box(palG, palCX - 3, palCX + 2.9, palCY + dy - 0.2, palCY + dy + 0.2, ZT + 0.004, ZT + 0.2, woodM));
  const palUnits = []; { let i = 0; for (let c = 0; c < 2; c++) for (let b = 0; b < 3; b++) for (let a = 0; a < 4; a++) { const m = std(TYPES[0].cols[(i + c) % 5], { roughness: 0.9, emissive: new THREE.Color('#000000') });
    const x0 = palCX - 2.9 + a * 1.45, y0 = palCY - 1.9 + b * 1.27, z0 = ZT + 0.36 + c * 0.66; const me = box(palG, x0 + 0.02, x0 + 1.4, y0 + 0.02, y0 + 1.22, z0 + 0.01, z0 + 0.64, m); palUnits.push({ me, m, at: [x0 + 0.7, y0 + 0.6, z0 + 0.64] }); i++; } }
  const CHIP = 12 + 1; const chipU = palUnits[CHIP]; const chipCut = box(palG, 0, 0.55, 0, 0.5, 0, 0.32, std('#7A3A22', { roughness: 0.95 }), false);
  { const [x, y, z] = chipU.at; chipCut.position.copy(P(x + 0.5, y - 0.38, z - 0.1)); chipCut.rotation.y = 0.5; }
  const pallet = { chipAt: chipU.at, at: [palCX, palCY, ZT + 2], set(o = {}) { const v = o.show || 0; palG.visible = v > 0.01; if (!palG.visible) return; palG.position.y = 5 * (1 - ease(v));
      const f = clamp(o.flag || 0), tk = clamp(o.tick || 0); palUnits.forEach((u, i) => { const bad = i === CHIP; u.m.emissive.set(bad ? RED : TEAL); u.m.emissiveIntensity = bad ? 0.6 * f : 0.28 * tk; });
      chipU.me.position.y = chipU.at[2] - 0.32 + 0.4 * f; chipU.me.rotation.z = 0.12 * f; chipCut.visible = true; } };
  R(() => pallet.set({}));

  // =============== BOARDS: SAMPLE drawing roll, closing checklist
  function board(x, y, w, h, legs, draw) { const g = add(new THREE.Group()); g.position.copy(P(x, y, ZT)); const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, legs + h / 2, 0.16); rise.add(face);
    let key = null; const redraw = (k, ...a) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...a); cv.t.needsUpdate = true; };
    const b = { g, top: [x, y, ZT + legs + h + 0.6], mid: [x, y, ZT + legs + h / 2], redraw, set(p, roll = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.scale.set(Math.max(0.001, Math.min(1, k)), 1, 1);
        face.scale.y = Math.max(0.001, clamp(roll)); face.position.y = legs + h - h * clamp(roll) / 2; } };
    R(() => b.set(0)); return b; }
  const drawing = board(24.5, 4.6, 6.4, 4.6, 0.8, (x, w, h, g = 0) => { x.fillStyle = '#EAF1F7'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(30,70,120,0.25)'; x.lineWidth = 2; for (let i = 0; i < w; i += 28) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 28) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
    x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 96); x.fillStyle = '#fff'; inter(x, 40); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE · STRUCTURAL DRAWING', w / 2, 50);
    x.strokeStyle = '#1B3A5C'; x.lineWidth = 6; x.strokeRect(50, 150, 200, 180); [[50, 240, 250, 240], [150, 150, 150, 330]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
    x.fillStyle = '#1B3A5C'; [[50, 150], [250, 150], [50, 330], [250, 330], [150, 150], [150, 330], [50, 240], [250, 240]].forEach(([a, b]) => x.fillRect(a - 12, b - 12, 24, 24));
    const bx = 300, by = 130, bw = w - bx - 30, bh = 210; x.fillStyle = `rgba(43,179,168,${0.12 + 0.25 * g})`; x.fillRect(bx, by, bw, bh); x.strokeStyle = g > 0 ? `rgba(43,179,168,${0.5 + 0.5 * g})` : '#5A6A7C'; x.lineWidth = 8; x.setLineDash([18, 12]); x.strokeRect(bx, by, bw, bh); x.setLineDash([]);
    x.fillStyle = '#1B2A3C'; inter(x, 34); x.fillText('WALL TYPE', bx + bw / 2, by + 56); corm(x, 48); x.fillText('[ from your engineer ]', bx + bw / 2, by + 136); });
  drawing.redraw('d0', 0);
  const CHECK = ['what it\'s made of', 'weight on the structure', 'heat', 'how it\'s laid', 'plaster and cracks'];
  const checklist = board(15, 4.4, 7.6, 6.2, 0.7, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 116); x.fillStyle = '#fff'; inter(x, 42); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BEFORE YOU PICK A WALL', w / 2, 60);
    CHECK.forEach((s, i) => { const y = 200 + i * 96; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(50, y - 26, 52, 52); const on = clamp(n - i);
      if (on > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(58, y); x.lineTo(71, y + 15); x.lineTo(97, y - 20); x.stroke(); }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 58); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });
  checklist.redraw('c0', 0);

  const cams = {
    wide: { s: 15.5, yaw: -0.36, pitch: 1.0, tx: 1060, ty: 600, fx: 15, fy: 17, fz: 0 },
    samples: { s: 34, yaw: -0.16, pitch: 1.1, tx: 1060, ty: 590, fx: 15, fy: 9, fz: 1.4 },
    units: { s: 46, yaw: -0.1, pitch: 1.18, tx: 1080, ty: 600, fx: 15, fy: 6.5, fz: 0.2 },
    s0: { s: 62, yaw: -0.3, pitch: 1.12, tx: 1160, ty: 580, fx: SX[0], fy: 8.5, fz: 1.0 },
    s1: { s: 62, yaw: -0.2, pitch: 1.12, tx: 1160, ty: 580, fx: SX[1], fy: 8.5, fz: 1.0 },
    s2: { s: 62, yaw: -0.1, pitch: 1.12, tx: 1160, ty: 580, fx: SX[2], fy: 8.5, fz: 1.0 },
    scale: { s: 50, yaw: -0.12, pitch: 1.14, tx: 1160, ty: 560, fx: 15, fy: 5, fz: 2.8 },
    frame: { s: 26, yaw: -0.26, pitch: 1.02, tx: 1120, ty: 600, fx: 15, fy: 27, fz: 2.4 },
    joint: { s: 60, yaw: -0.3, pitch: 1.08, tx: 1180, ty: 560, fx: 10, fy: 27, fz: 2.4 },
    drawing: { s: 62, yaw: 0.05, pitch: 1.16, tx: 1200, ty: 520, fx: 24.5, fy: 4.6, fz: 2.6 },
    pallet: { s: 60, yaw: -0.2, pitch: 1.2, tx: 1180, ty: 600, fx: 15, fy: 4.6, fz: 0.6 },
    board: { s: 62, yaw: -0.05, pitch: 1.18, tx: 1220, ty: 520, fx: 15, fy: 4.4, fz: 2.8 },
    sky: { s: 20, yaw: -0.3, pitch: 0.92, tx: 1080, ty: 640, fx: 15, fy: 12, fz: 3 } };

  const F = { root, W, samples, loose, makers, scale, frame, sun, rain, fixings, tray, pallet, drawing, checklist, cams, at: { ZT, ZB, HH, YW, SX, UY, FY, CXS }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
