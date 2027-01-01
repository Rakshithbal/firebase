// Y61 tiles kit (Vitrified vs ceramic tiles — what you're paying for · compare by TYPE, never brands). Everything stands on the lifted 30×40 tile.
// FRONT (y 1–14): two plain tile samples on low plinths (ceramic left, vitrified right), same cream glossy top. Each splits into two halves:
// the front half slides forward and the back half's CUT FACE shows the body (ceramic: thin glaze band over a buff, speckled, porous body ·
// vitrified: a tight dense body; modes 'printed' (thin top layer) and 'through' (colour through the body)). Chip decals on the top (different
// colour vs the same colour underneath). Water drops that soak in (ceramic, blue tint creeping into the cut face) or bead (vitrified).
// Flip tiles (face → back with a ribbed back) with a single drop on each back: one sinks into a wet patch, one stays round.
// BACK (y 16.6–37.4): a small house floor in zones (parking · living · kitchen · bathroom · bedroom · balcony), low walls, zone glows, props:
// footprints + dragged chair + scratch line, bed, counter + oil drop + a wall panel with lighter wall tiles, water puddles, car + scooter outlines,
// a wall tile that slides onto the floor, cracks red and goes back to the wall teal, a coin that taps a floor tile (orange pulse).
// SLIP (front, ch4): two ramps (wet glossy · wet matt) that tilt up, a block slides on the glossy one (red) and holds on the matt one (teal),
// scratch lines on the gloss + a wipe cloth on the matt. BOXES: cartons with BLANK label panels (floor / wall · shade · batch, and
// "[slip resistance · as stated by the maker]"), batch ticks; a face-to-face pair (light gap red → flat teal), an edge chip, a spare stack.
// Boards: blank price cards (opening), the closing checklist.
// NO brands, logos, prices, absorption figures, slip ratings, thicknesses, sizes or grades. Every set(...) is pure; call reset() per frame.
// Coordinates: plan feet, x across (seen from the road), y depth (0 = road side), z height (tile top = ZT = −1.22). Root at W(0,0,0); a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.04 ft proud + polygonOffset; touching boxes offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#3E8EDB';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cORANGE = new THREE.Color(ORANGE), cBLACK = new THREE.Color('#000000');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const rnd = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
// a flat decal plane lying on a horizontal surface (faces up), size w × d, at plan (x, y, z)
function flat(parent, w, d, x, y, z, mat) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.copy(P(x, y, z)); m.renderOrder = 2; parent.add(m); return m; }
const glowMat = (c, k = 0.4) => std(c, { roughness: 0.5, emissive: new THREE.Color(c), emissiveIntensity: k });

export function buildTiles(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22;
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);

  // =============== SAMPLES (front)
  const SX = [9.2, 20.8], SYC = 8.6, SW = 6, SD = 5, TT = 1.8, PZ = ZT + 0.6;    // sample centres, width, depth, (exaggerated) thickness, plinth top
  const TOPC = '#E9DFCF';
  const topM = () => std(TOPC, { roughness: 0.16, metalness: 0.05 });
  // cut-face canvas: kind 0 ceramic, 1 vitrified. opts: glow (glaze band orange glow), soak (blue creeping in), mode ('dense'|'printed'|'through'), pores (highlight)
  function cutDraw(kind) { return (x, w, h, o = {}) => { const r = rnd(kind ? 91 : 37);
    if (kind === 0) { x.fillStyle = '#D6AE7E'; x.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { x.fillStyle = ['#C29563', '#E2BF92', '#B88A5C'][i % 3]; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); x.fill(); }
      for (let i = 0; i < 160; i++) { const px = r() * w, py = h * 0.18 + r() * h * 0.8; x.fillStyle = o.pores ? 'rgba(90,50,25,0.95)' : 'rgba(110,70,40,0.75)'; x.beginPath(); x.ellipse(px, py, 2.5 + r() * 5, 1.6 + r() * 3, r() * 3, 0, 7); x.fill(); }
      if (o.soak > 0) { const d = h * (0.14 + 0.8 * o.soak); const g = x.createLinearGradient(0, 0, 0, d); g.addColorStop(0, 'rgba(62,142,219,0.75)'); g.addColorStop(0.7, 'rgba(62,142,219,0.45)'); g.addColorStop(1, 'rgba(62,142,219,0)'); x.fillStyle = g; x.fillRect(0, 0, w, d); }
      x.fillStyle = TOPC; x.fillRect(0, 0, w, h * 0.13); if (o.glow > 0) { x.strokeStyle = `rgba(239,75,6,${o.glow})`; x.lineWidth = 7; x.strokeRect(3, 3, w - 6, h * 0.13); }
    } else { const mode = o.mode || 'dense'; const body = mode === 'through' ? TOPC : '#9C978F'; x.fillStyle = body; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { x.fillStyle = mode === 'through' ? (i % 2 ? 'rgba(200,188,168,0.5)' : 'rgba(250,244,232,0.5)') : (i % 2 ? 'rgba(130,124,116,0.6)' : 'rgba(185,179,170,0.6)'); x.fillRect(r() * w, r() * h, 1.5, 1.5); }
      if (mode === 'through') { x.strokeStyle = 'rgba(190,170,140,0.5)'; x.lineWidth = 3; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(0, h * (0.2 + k * 0.15)); x.bezierCurveTo(w * 0.3, h * (0.1 + k * 0.17), w * 0.6, h * (0.35 + k * 0.12), w, h * (0.15 + k * 0.16)); x.stroke(); } }
      else { x.fillStyle = TOPC; x.fillRect(0, 0, w, h * (mode === 'printed' ? 0.1 : 0.035)); }
      if (o.glow > 0) { x.strokeStyle = `rgba(43,179,168,${o.glow})`; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }
      if (o.printGlow > 0 && mode === 'printed') { x.strokeStyle = `rgba(239,75,6,${o.printGlow})`; x.lineWidth = 7; x.strokeRect(3, 3, w - 6, h * 0.1); } } }; }
  const chipDraw = (same) => (x, w, h) => { x.clearRect(0, 0, w, h); const pts = [[0.1, 0.5], [0.3, 0.12], [0.62, 0.08], [0.9, 0.35], [0.8, 0.78], [0.45, 0.92], [0.18, 0.8]];
    x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a * w, b * h) : x.moveTo(a * w, b * h))); x.closePath(); x.fillStyle = same ? '#DCD0BC' : '#C9996A'; x.fill(); x.lineWidth = 6; x.strokeStyle = same ? 'rgba(160,145,120,0.8)' : 'rgba(110,60,30,0.9)'; x.stroke();
    if (!same) { for (let i = 0; i < 10; i++) { x.fillStyle = 'rgba(110,70,40,0.8)'; x.beginPath(); x.arc(w * (0.3 + 0.4 * Math.sin(i * 7.1) ** 2), h * (0.3 + 0.4 * Math.cos(i * 3.3) ** 2), 4, 0, 7); x.fill(); } } };
  const samples = SX.map((cx, kind) => {
    const g = add(new THREE.Group()); const plinthM = std('#B7A58A', { roughness: 0.9 });
    box(g, cx - SW / 2 - 0.5, cx + SW / 2 + 0.5, SYC - SD / 2 - 4.4, SYC + SD / 2 + 0.5, ZT + 0.004, PZ, plinthM);
    const cv = canvasTex(720, 144); const cutM = new THREE.MeshStandardMaterial({ map: cv.t, roughness: 0.75 }); let key = null;
    const redraw = (k, o) => { if (k === key) return; key = k; cutDraw(kind)(cv.x, 720, 144, o); cv.t.needsUpdate = true; }; redraw('i', {});
    const bodyM = std(kind ? '#9C978F' : '#D6AE7E'); const tM = topM();
    const mats = [cutM, cutM, tM, bodyM, cutM, cutM];
    const halfD = SD / 2;
    const back = new THREE.Group(); g.add(back); box(back, cx - SW / 2, cx + SW / 2, SYC, SYC + halfD, PZ + 0.004, PZ + TT, mats);
    const front = new THREE.Group(); g.add(front); const FC = P(cx, SYC - halfD / 2, 0); front.position.copy(FC); const frontIn = new THREE.Group(); front.add(frontIn); frontIn.position.copy(FC).multiplyScalar(-1);
    box(frontIn, cx - SW / 2, cx + SW / 2, SYC - halfD, SYC - 0.01, PZ + 0.004, PZ + TT, mats);
    // chip decal on the back half's top, near the cut edge
    const chC = [canvasTex(128, 128, chipDraw(false)), canvasTex(128, 128, chipDraw(true))];
    const chipM = new THREE.MeshBasicMaterial(decal({ map: chC[0].t, transparent: true, depthWrite: false, toneMapped: false }));
    const chip = flat(back, 1.5, 1.2, cx - 1.6, SYC + 0.9, PZ + TT + 0.045, chipM);
    // wet patch on top (ceramic soaks)
    const wetM = new THREE.MeshBasicMaterial(decal({ color: '#6B4A2A', transparent: true, opacity: 0, depthWrite: false }));
    const wet = flat(back, 3.2, 1.9, cx, SYC + 1.25, PZ + TT + 0.05, wetM); wet.geometry = new THREE.CircleGeometry(1, 28); wet.scale.set(1.5, 0.9, 1);
    // three drops
    const dropM = std(WATER, { roughness: 0.08, metalness: 0.1, emissive: new THREE.Color('#1E5FA0'), emissiveIntensity: 0.35 });
    const drops = [[-1.4, 1.0], [0.3, 1.6], [1.6, 0.8]].map(([dx, dy]) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), dropM); d.castShadow = true; back.add(d); d.userData.p = [cx + dx, SYC + dy]; return d; });
    // price card (opening): a small 3D board hovering above
    const pc = canvasTex(360, 220, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 64); x.fillStyle = '#fff'; inter(x, 34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PRICE', w / 2, 34);
      x.fillStyle = '#1B2A3C'; corm(x, 80); x.fillText('₹', 70, 146); x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(120, 128, 200, 36, 12); x.fill(); });
    const priceG = add(new THREE.Group(), g); priceG.position.copy(P(cx, SYC + 0.5, PZ + TT + 3.6));
    const pback = rbox(priceG, 3.5, 2.2, 0.16, 0.06, std('#D6CCBE', { roughness: 0.7 })); const pface = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.0), new THREE.MeshStandardMaterial(decal({ map: pc.t, roughness: 0.8 }))); pface.position.z = 0.13; priceG.add(pface);
    const s = { g, back, front, chip, drops, wet, kind, cut: (z = 0.6) => [cx, SYC + 0.02, PZ + TT * z], top: [cx, SYC + 1.2, PZ + TT + 0.2], chipAt: [cx - 1.6, SYC + 0.9, PZ + TT],
      set(o = {}) { const v = o.show ?? 0; g.visible = v > 0.01; g.position.y = -2.6 * (1 - (v < 1 ? backOut(v) : 1));
        const sp = ease(o.split || 0); front.position.copy(FC).add(P(0, -3.8 * sp, 0)); front.rotation.y = Math.PI * sp; back.position.set(0, 0, 0);
        back.visible = front.visible = !(o.hideHalves);
        const ch = o.chip || 0; chip.visible = ch > 0.01; chipM.map = chC[o.chipSame ? 1 : 0].t; chipM.opacity = clamp(ch * 1.6); chip.scale.setScalar(0.4 + 0.6 * backOut(ch));
        wetM.opacity = 0.55 * clamp(o.wet || 0); wet.visible = (o.wet || 0) > 0.01;
        const dr = o.drops || [0, 0, 0]; drops.forEach((d, i) => { const k = dr[i] || 0; d.visible = k > 0.01; if (!d.visible) return; const fall = clamp(k * 2), sq = clamp(k * 2 - 1);
          const z = PZ + TT + 0.4 + 6 * (1 - ease(fall)); d.position.copy(P(d.userData.p[0], d.userData.p[1], z));
          if (kind === 0) { const f = Math.max(0.02, 1 - sq); d.scale.set(1 + 0.8 * sq, f * 0.9, 1 + 0.8 * sq); d.position.y = PZ + TT + 0.05 + 0.35 * f + 6 * (1 - ease(fall)); d.visible = f > 0.05 || fall < 1; }
          else { d.scale.set(1.05, 0.82, 1.05); d.position.y = PZ + TT + 0.34 + 6 * (1 - ease(fall)); } });
        const pa = o.price || 0; priceG.visible = pa > 0.01; priceG.scale.setScalar(Math.max(0.001, 1.7 * backOut(pa))); priceG.position.y = PZ + TT + 3.6 + 0.3 * Math.sin((o.t || 0) * 2 + kind);
        redraw([o.glow || 0, o.soak || 0, o.mode || 'd', o.pores || 0, o.printGlow || 0].map((v) => (typeof v === 'number' ? Math.round(v * 20) : v)).join('|'), o); } };
    R(() => s.set({})); return s; });

  // flip tiles (face → back, ribbed back) + a single drop on each back
  const backDraw = (kind) => (x, w, h, o = {}) => { x.fillStyle = kind ? '#BDB6AB' : '#CFA473'; x.fillRect(0, 0, w, h); x.strokeStyle = kind ? 'rgba(150,142,130,0.9)' : 'rgba(160,115,70,0.9)'; x.lineWidth = 10;
    for (let i = 1; i < 7; i++) { x.beginPath(); x.moveTo(i * w / 7, 20); x.lineTo(i * w / 7, h - 20); x.stroke(); }
    if (kind === 0 && o.wet > 0) { x.fillStyle = `rgba(70,95,120,${0.6 * o.wet})`; x.beginPath(); x.ellipse(w / 2, h / 2, 40 + 130 * o.wet, 30 + 90 * o.wet, 0, 0, 7); x.fill(); } };
  const flips = SX.map((cx, kind) => { const g = add(new THREE.Group()); g.position.copy(P(cx, SYC + 0.5, PZ + 0.35)); const inner = add(new THREE.Group(), g);
    const cv = canvasTex(600, 500); let key = null; const redraw = (k, o) => { if (k === key) return; key = k; backDraw(kind)(cv.x, 600, 500, o); cv.t.needsUpdate = true; }; redraw('i', {});
    const sideM = std(kind ? '#BFB8AD' : '#D6AE7E'); const bm = new THREE.MeshStandardMaterial({ map: cv.t, roughness: 0.9 });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.6, SD), [sideM, sideM, topM(), bm, sideM, sideM]); slab.castShadow = slab.receiveShadow = true; inner.add(slab);
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), std(WATER, { roughness: 0.06, metalness: 0.1, emissive: new THREE.Color('#1E5FA0'), emissiveIntensity: 0.4 })); drop.castShadow = true; g.add(drop);
    const f = { g, at: [cx, SYC + 0.5, PZ + 1.4], set(o = {}) { const v = o.show ?? 0; g.visible = v > 0.01; if (!g.visible) return; const p = ease(o.flip || 0);
        inner.rotation.x = Math.PI * p; g.position.copy(P(cx, SYC + 0.5, PZ + 0.35 + 3.2 * Math.sin(Math.PI * p)));
        const d = o.drop || 0; drop.visible = d > 0.01; const sink = kind === 0 ? clamp(o.sink || 0) : 0; const fall = clamp(d * 1.4);
        drop.scale.set(1 + 0.6 * sink, Math.max(0.02, (kind ? 0.85 : 0.85 * (1 - sink))), 1 + 0.6 * sink); drop.visible = d > 0.01 && (kind || sink < 0.97);
        drop.position.set(kind ? 0.4 : -0.4, 0.3 + 0.55 * drop.scale.y + 5 * (1 - ease(fall)), 0);
        redraw('w' + Math.round(sink * 20), { wet: sink }); } };
    R(() => f.set({})); return f; });

  // =============== HOUSE FLOOR in zones (back)
  const HB = { x0: 3.6, x1: 26.4, y0: 16.6, y1: 37.4 }, ZF = ZT + 0.5, ZF1 = ZF + 0.12;
  box(root, HB.x0, HB.x1, HB.y0, HB.y1, ZT + 0.004, ZF, std('#C9B89C', { roughness: 0.9 }));
  const gridDraw = (bg, line, n, o = {}) => (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); const cw = w / n; x.strokeStyle = line; x.lineWidth = o.lw || 4; const rows = Math.round(h / cw);
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * cw, 0); x.lineTo(i * cw, h); x.stroke(); } for (let j = 0; j <= rows; j++) { x.beginPath(); x.moveTo(0, j * cw); x.lineTo(w, j * cw); x.stroke(); }
    if (o.dots) { const r = rnd(5); for (let i = 0; i < o.dots; i++) { x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(r() * w, r() * h, 2, 2); } } };
  const ZONES = [
    { k: 'parking', x0: 3.8, x1: 11, y0: 16.8, y1: 26, tex: gridDraw('#A9A49C', '#8D887F', 4, { dots: 900, lw: 6 }), rough: 0.95 },
    { k: 'living', x0: 11.2, x1: 26.2, y0: 16.8, y1: 26, tex: gridDraw('#EDE4D4', '#CFC3AE', 7), rough: 0.25 },
    { k: 'kitchen', x0: 3.8, x1: 11, y0: 26.2, y1: 31.6, tex: gridDraw('#D8D2C8', '#B3AB9E', 5, { dots: 300 }), rough: 0.7 },
    { k: 'bathroom', x0: 3.8, x1: 11, y0: 31.8, y1: 37.2, tex: gridDraw('#B9CBD3', '#8FA3AD', 9, { dots: 500, lw: 5 }), rough: 0.9 },
    { k: 'bedroom', x0: 11.2, x1: 21, y0: 26.2, y1: 37.2, tex: gridDraw('#E8D6BE', '#CDB899', 5), rough: 0.5 },
    { k: 'balcony', x0: 21.2, x1: 26.2, y0: 26.2, y1: 37.2, tex: gridDraw('#C98E6A', '#A8714F', 5, { dots: 400 }), rough: 0.9 }];
  const zones = ZONES.map((z) => { const w = z.x1 - z.x0, d = z.y1 - z.y0; const tx = canvasTex(Math.round(w * 40), Math.round(d * 40), z.tex);
    const topMz = std('#FFFFFF', { map: tx.t, roughness: z.rough, emissive: new THREE.Color('#000000') }); const sideM = std('#BBA98E');
    const g = add(new THREE.Group()); const slab = box(g, z.x0, z.x1, z.y0, z.y1, ZF + 0.004, ZF1, [sideM, sideM, topMz, sideM, sideM, sideM]);
    const ringM = glowMat(ORANGE, 0.9); const rg = add(new THREE.Group(), g); const e = 0.16, zr = ZF1 + 0.05;
    box(rg, z.x0, z.x1, z.y0, z.y0 + e, ZF1 + 0.01, zr + 0.1, ringM, false); box(rg, z.x0, z.x1, z.y1 - e, z.y1, ZF1 + 0.01, zr + 0.1, ringM, false);
    box(rg, z.x0, z.x0 + e, z.y0 + e + 0.01, z.y1 - e - 0.01, ZF1 + 0.01, zr + 0.1, ringM, false); box(rg, z.x1 - e, z.x1, z.y0 + e + 0.01, z.y1 - e - 0.01, ZF1 + 0.01, zr + 0.1, ringM, false);
    return Object.assign(z, { g, topMz, ringM, rg, c: [(z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2, ZF1], w, d }); });
  // low walls (cream), doors left as gaps
  const wallM = std('#F1E4D0', { roughness: 0.9 }), WH = 1.1, WT = 0.22;
  [[11, 11.2, 26.4, 31, 'v'], [11, 11.2, 33.5, 37.4, 'v'], [3.6, 11, 31.6, 31.8], [21, 21.2, 26.2, 30, 'v'], [21, 21.2, 33, 37.2, 'v'], [3.6, 7.5, 26, 26.2], [9.5, 11, 26, 26.2], [11.2, 15, 26, 26.2], [18, 26.2, 26, 26.2],
    [3.6, 21.2, 37.2, 37.45], [3.4, 3.62, 26.2, 37.45], [26.2, 26.42, 17.5, 26.2]].forEach(([x0, x1, y0, y1]) => box(root, x0, x1, y0, y1, ZF1 + 0.004, ZF1 + WH, wallM));
  const ZI = Object.fromEntries(zones.map((z, i) => [z.k, i]));
  const zonesApi = { list: zones, at: (k) => zones[ZI[k]].c, set(vals = {}, col = ORANGE) { zones.forEach((z) => { const v = clamp(vals[z.k] || 0); z.rg.visible = v > 0.01; z.ringM.color.set(col); z.ringM.emissive.set(col); z.ringM.emissiveIntensity = 0.9 * v;
      z.topMz.emissive.set(col); z.topMz.emissiveIntensity = 0.12 * v; z.g.position.y = 0.25 * ease(v); }); },
    fade(k) { zones.forEach((z) => { z.g.visible = true; }); } };
  R(() => zonesApi.set({}));
  const zoneLift = (k) => zones[ZI[k]].g;
  // --- props (children of their zone group so they rise with it)
  // living: footprints decal + chair + sofa + scratch line
  const L = zones[ZI.living];
  const fpC = canvasTex(512, 320, (x, w, h) => { x.clearRect(0, 0, w, h); const foot = (cx, cy, rot, s) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = 'rgba(120,90,60,0.55)'; x.beginPath(); x.ellipse(0, 0, 11 * s, 22 * s, 0, 0, 7); x.fill();
      x.beginPath(); x.ellipse(0, 30 * s, 9 * s, 11 * s, 0, 0, 7); x.fill(); x.restore(); };
    for (let i = 0; i < 7; i++) { foot(40 + i * 66, 120 + (i % 2) * 60, 1.45 + (i % 2 ? 0.15 : -0.1), 1.2); foot(70 + i * 60, 250 - (i % 2) * 40, -1.6, 1.0); } });
  const fpM = new THREE.MeshBasicMaterial(decal({ map: fpC.t, transparent: true, depthWrite: false, toneMapped: false })); const fp = flat(L.g, 9, 5.5, 18.5, 21.5, ZF1 + 0.045, fpM);
  const woodM = std('#8A5A3A', { roughness: 0.6 }), fabM = std('#5F7FA6', { roughness: 0.9 });
  const chair = add(new THREE.Group(), L.g); box(chair, -0.9, 0.9, -0.9, 0.9, 1.3, 1.55, woodM); box(chair, -0.9, 0.9, 0.7, 0.9, 1.55, 3.3, woodM);
  [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]].forEach(([a, b]) => box(chair, a - 0.1, a + 0.1, b - 0.1, b + 0.1, 0.02, 1.3, woodM));
  const sofa = add(new THREE.Group(), L.g); box(sofa, 20, 25.6, 23.6, 25.5, ZF1 + 0.02, ZF1 + 1.3, fabM); box(sofa, 20, 25.6, 24.9, 25.5, ZF1 + 1.3, ZF1 + 2.4, fabM);
  const scC = canvasTex(256, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(217,58,43,0.95)'; x.lineWidth = 5; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(8, 18 + k * 14); x.lineTo(w - 8, 22 + k * 12); x.stroke(); } });
  const scM = new THREE.MeshBasicMaterial(decal({ map: scC.t, transparent: true, depthWrite: false, toneMapped: false })); const scr = flat(L.g, 4, 1, 15.2, 20.2, ZF1 + 0.05, scM);
  // bedroom: bed
  const B = zones[ZI.bedroom]; const bedG = add(new THREE.Group(), B.g); box(bedG, 13, 19, 31, 36.8, ZF1 + 0.02, ZF1 + 1.2, woodM); box(bedG, 13.1, 18.9, 31.1, 36.7, ZF1 + 1.2, ZF1 + 1.7, std('#F3EEE6')); box(bedG, 13.5, 18.5, 35.2, 36.5, ZF1 + 1.7, ZF1 + 2.1, std('#E3D9CB'));
  // kitchen: counter along the left wall + wall panel (lighter wall tiles) + oil drop
  const K = zones[ZI.kitchen]; const counterM = std('#8C8F94', { roughness: 0.5 }); box(K.g, 3.9, 5.6, 26.6, 31.2, ZF1 + 0.02, ZF1 + 2.6, std('#CDBFA8')); box(K.g, 3.85, 5.75, 26.55, 31.25, ZF1 + 2.6, ZF1 + 2.85, counterM);
  const wtC = canvasTex(256, 400, gridDraw('#F4F1EC', '#C9D2D8', 4, { lw: 5 })); const wpM = std('#FFFFFF', { map: wtC.t, roughness: 0.3 });
  const wallPanel = add(new THREE.Group(), K.g); wallPanel.position.copy(P(3.7, 28.9, ZF1 + 2.85)); const wp = box(wallPanel, -0.12, 0.12, -2.3, 2.3, 0, 4.2, [wpM, std('#E8DCC8'), std('#E8DCC8'), std('#E8DCC8'), std('#E8DCC8'), std('#E8DCC8')]);
  const oilM = new THREE.MeshBasicMaterial(decal({ color: '#C98A1A', transparent: true, opacity: 0.85, depthWrite: false })); const oil = flat(K.g, 1, 1, 8.2, 28.4, ZF1 + 0.05, oilM); oil.geometry = new THREE.CircleGeometry(0.8, 24); oil.scale.set(1.3, 0.9, 1);
  // wet areas: puddles
  const pudM = new THREE.MeshBasicMaterial(decal({ color: '#5DA6E8', transparent: true, opacity: 0.7, depthWrite: false, toneMapped: false }));
  const pud = [[zones[ZI.bathroom], 7.2, 34.6, 1.5], [zones[ZI.bathroom], 5.4, 33.2, 0.8], [zones[ZI.balcony], 23.6, 31.5, 1.3], [zones[ZI.balcony], 24.6, 35, 0.9]].map(([z, x, y, r]) => { const m = flat(z.g, 1, 1, x, y, ZF1 + 0.05, pudM); m.geometry = new THREE.CircleGeometry(r, 24); m.scale.set(1.2, 0.85, 1); return m; });
  // balcony railing
  { const Bal = zones[ZI.balcony]; const railM = std('#5F6F86', { roughness: 0.5 }); box(Bal.g, 26.0, 26.15, 26.4, 37, ZF1 + 2.2, ZF1 + 2.35, railM); for (let i = 0; i < 9; i++) box(Bal.g, 26.02, 26.13, 26.8 + i * 1.25, 26.9 + i * 1.25, ZF1 + 0.02, ZF1 + 2.2, railM); }
  // parking: car + scooter (toy outlines)
  const Pk = zones[ZI.parking]; const carM = std('#5F7FA6', { roughness: 0.45 }), tyreM = std('#2A2A2E', { roughness: 0.8 });
  const car = add(new THREE.Group(), Pk.g); box(car, 4.6, 8.6, 17.6, 24.4, ZF1 + 0.55, ZF1 + 1.9, carM); box(car, 4.9, 8.3, 19.2, 22.8, ZF1 + 1.9, ZF1 + 3.0, std('#9CC4F0', { roughness: 0.25 }));
  [[4.5, 18.9], [8.7, 18.9], [4.5, 23.1], [8.7, 23.1]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.5, 18), tyreM); w.rotation.z = Math.PI / 2; w.position.copy(P(x, y, ZF1 + 0.62)); w.castShadow = true; car.add(w); });
  const scoot = add(new THREE.Group(), Pk.g); box(scoot, 9.6, 10.4, 18.4, 21.6, ZF1 + 0.5, ZF1 + 1.3, std('#C7553A', { roughness: 0.5 })); box(scoot, 9.75, 10.25, 18.4, 18.8, ZF1 + 1.3, ZF1 + 2.6, std('#C7553A'));
  [[10, 18.7], [10, 21.3]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 16), tyreM); w.rotation.z = Math.PI / 2; w.position.copy(P(x, y, ZF1 + 0.46)); scoot.add(w); });
  // the wall tile that goes to the floor and back
  const crC = canvasTex(160, 160, (x, w, h) => { x.fillStyle = '#F4F1EC'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C9D2D8'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); });
  const crackDraw = (x, w, h, k) => { x.fillStyle = '#F4F1EC'; x.fillRect(0, 0, w, h); x.strokeStyle = '#C9D2D8'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    if (k > 0) { x.strokeStyle = RED; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); const pts = [[20, 30], [60, 62], [78, 58], [96, 100], [140, 130]]; const n = Math.max(2, Math.round(pts.length * k)); pts.slice(0, n).forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); } };
  let crKey = ''; const wtM = std('#FFFFFF', { map: crC.t, roughness: 0.3, emissive: new THREE.Color('#000000') }), wtEdge = std('#E8E2D8');
  const wt = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 1.8), [wtEdge, wtEdge, wtM, wtEdge, wtEdge, wtEdge]); wt.castShadow = true; root.add(wt);
  const WT_WALL = P(3.95, 28.9, ZF1 + 5.3), WT_FLOOR = P(8.2, 30.1, ZF1 + 0.14);
  const wallTile = { at: () => [wt.position.x, -wt.position.z, wt.position.y], set(o = {}) { const v = o.show || 0; wt.visible = v > 0.01; if (!wt.visible) return; const m = ease(o.move || 0);
      const zLift = 0.25 * ease(o.zone || 0); wt.position.lerpVectors(WT_WALL, WT_FLOOR, m); wt.position.y += 1.6 * Math.sin(Math.PI * m) + zLift; wt.rotation.set(0, 0, -Math.PI / 2 * (1 - m));
      const k = clamp(o.crack || 0), key = Math.round(k * 20) + ''; if (key !== crKey) { crKey = key; crackDraw(crC.x, 160, 160, k); crC.t.needsUpdate = true; }
      const c = k > 0.01 && (o.fixed || 0) < 0.5 ? cRED : cTEAL; wtM.emissive.copy(c); wtM.emissiveIntensity = 0.35 * Math.max(k * (1 - (o.fixed || 0)), o.fixed || 0); } };
  R(() => wallTile.set({}));
  // coin + orange floor tile pulse (living room)
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 28), std('#C9CED6', { metalness: 0.7, roughness: 0.3 })); coin.castShadow = true; L.g.add(coin);
  const pulseM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const pulse = flat(L.g, 2.1, 2.1, 17.2, 21.5, ZF1 + 0.06, pulseM);
  const props = { fp: (a) => { fp.visible = a > 0.01; fpM.opacity = clamp(a); },
    chair: (p) => { chair.position.copy(P(14 + 3.2 * ease(p), 20.2, ZF1 + 0.02)); }, scratch: (a) => { scr.visible = a > 0.01; scM.opacity = clamp(a); scr.scale.set(Math.max(0.01, clamp(a * 1.3)), 1, 1); scr.position.copy(P(14.8 + 1.6 * clamp(a * 1.3), 20.2, ZF1 + 0.05)); },
    oil: (a) => { oil.visible = a > 0.01; oil.scale.set(1.3 * backOut(a), 0.9 * backOut(a), 1); }, water: (a) => pud.forEach((m) => { m.visible = a > 0.01; m.scale.set(1.2 * backOut(a), 0.85 * backOut(a), 1); }),
    wallPanel: (p) => { wallPanel.visible = p > 0.01; wallPanel.scale.set(1, Math.max(0.001, ease(p)), 1); },
    coin(p, pulseA) { coin.visible = p > 0.01; const h = Math.abs(Math.sin(Math.PI * 3 * clamp(p))) * 1.6 * (1 - clamp(p)); coin.position.copy(P(17.2, 21.5, ZF1 + 0.08 + h + 2.5 * (1 - clamp(p * 4)))); coin.rotation.z = 0.5;
      pulse.visible = pulseA > 0.01; pulseM.opacity = 0.75 * clamp(pulseA); },
    coinAt: [17.2, 21.5, ZF1 + 0.5] };
  R(() => { props.fp(0); props.chair(0); props.scratch(0); props.oil(0); props.water(0); props.wallPanel(1); props.coin(0, 0); });

  // =============== SLIP RAMPS (front, ch4)
  const RX = [9.5, 20.5], RY0 = 3.2, RL = 8, RW = 5;
  const matC = canvasTex(256, 400, (x, w, h) => { x.fillStyle = '#D9D1C4'; x.fillRect(0, 0, w, h); const r = rnd(3); for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? 'rgba(120,110,95,0.35)' : 'rgba(255,255,255,0.35)'; x.fillRect(r() * w, r() * h, 2, 2); } });
  const scC2 = canvasTex(256, 400, (x, w, h) => { x.clearRect(0, 0, w, h); const r = rnd(8); x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 2; for (let i = 0; i < 34; i++) { const a = r() * w, b = r() * h, l = 20 + r() * 60, an = r() * 3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(an) * l, b + Math.sin(an) * l); x.stroke(); } });
  const ramps = RX.map((cx, kind) => { const g = add(new THREE.Group()); g.position.copy(P(cx, RY0, ZT + 0.004)); const hinge = add(new THREE.Group(), g);
    const topR = kind === 0 ? std('#EEE6D8', { roughness: 0.06, metalness: 0.12, emissive: new THREE.Color('#000') }) : std('#FFFFFF', { map: matC.t, roughness: 0.95, emissive: new THREE.Color('#000') });
    const sideR = std('#A89880'); const plank = new THREE.Mesh(new THREE.BoxGeometry(RW, 0.35, RL), [sideR, sideR, topR, sideR, sideR, sideR]); plank.position.set(0, 0.175, -RL / 2); plank.castShadow = plank.receiveShadow = true; hinge.add(plank);
    const filmM = new THREE.MeshStandardMaterial(decal({ color: '#7DB8F0', transparent: true, opacity: 0.45, roughness: 0.05, depthWrite: false })); const film = new THREE.Mesh(new THREE.PlaneGeometry(RW - 0.4, RL - 0.4), filmM); film.rotation.x = -Math.PI / 2; film.position.set(0, 0.395, -RL / 2); hinge.add(film);
    const scrM = new THREE.MeshBasicMaterial(decal({ map: scC2.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); const scrm = new THREE.Mesh(new THREE.PlaneGeometry(RW - 0.6, RL - 0.6), scrM); scrm.rotation.x = -Math.PI / 2; scrm.position.set(0, 0.4, -RL / 2); hinge.add(scrm);
    const blk = rbox(hinge, 1.5, 1.0, 1.5, 0.12, std('#5F6F86', { roughness: 0.6 }));
    const cloth = rbox(hinge, 1.8, 0.35, 1.3, 0.15, std('#9FD8D2', { roughness: 0.95 }));
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1, 0.5), std('#6E7E94', { roughness: 0.6 })); post.castShadow = true; g.add(post);
    const r = { g, set(o = {}) { const v = o.show || 0; g.visible = v > 0.01; if (!g.visible) return; g.scale.setScalar(Math.max(0.001, v < 1 ? backOut(v) : 1));
        const th = 0.36 * ease(o.tilt || 0); hinge.rotation.x = th; const hb = (RL - 0.4) * Math.sin(th); post.visible = hb > 0.05; post.scale.y = Math.max(0.01, hb); post.position.set(0, hb / 2, -(RL - 0.4) * Math.cos(th));
        film.visible = (o.wet || 0) > 0.01; filmM.opacity = 0.45 * clamp(o.wet || 0);
        const u = 6.6 - (kind === 0 ? 5.6 * ease(o.slide || 0) : 0); blk.visible = (o.block || 0) > 0.01; blk.position.set(0, 0.35 + 0.5 + 2.5 * (1 - ease(o.block || 0)), -u);
        const fl = clamp(o.flash || 0); topR.emissive.copy(kind === 0 ? cRED : cTEAL); topR.emissiveIntensity = 0.9 * fl;
        scrm.visible = (o.scratch || 0) > 0.01; scrM.opacity = clamp(o.scratch || 0);
        cloth.visible = (o.cloth || 0) > 0.01; cloth.position.set(1.0 * Math.sin((o.t || 0) * 3.2), 0.55, -RL / 2 + 0.8 * Math.cos((o.t || 0) * 1.6)); cloth.scale.setScalar(Math.max(0.01, backOut(o.cloth || 0))); },
      top: () => { const th = hinge.rotation.x; return [cx, RY0 + (RL - 1) * Math.cos(th), ZT + (RL - 1) * Math.sin(th) + 1]; }, mid: [cx, RY0 + RL / 2, ZT + 0.6], low: [cx, RY0 + 1.2, ZT + 1.2] };
    R(() => r.set({})); return r; });

  // =============== TILE BOXES (cartons with blank label panels)
  const labelDraw = (x, w, h, o = {}) => { x.fillStyle = '#F7F1E6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8A6A46'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20);
    const rows = [['FLOOR / WALL', 0], ['SHADE', 1], ['BATCH', 2]]; x.textAlign = 'left'; x.textBaseline = 'middle';
    rows.forEach(([s, i]) => { const y = 80 + i * 110; x.fillStyle = '#1B2A3C'; inter(x, 40); x.fillText(s, 44, y); x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(44, y + 26, w - 190, 30, 10); x.fill();
      x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(w - 110, y - 6, 56, 56); });
    if (o.tick > 0) { const y = 80 + 2 * 110; x.strokeStyle = '#1FA39A'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(w - 100, y + 22); x.lineTo(w - 86, y + 38); x.lineTo(w - 58, y + 4); x.globalAlpha = clamp(o.tick); x.stroke(); x.globalAlpha = 1; }
    if (o.hi > 0) { x.strokeStyle = `rgba(239,75,6,${o.hi})`; x.lineWidth = 10; x.strokeRect(24, 30, w - 48, h - 60); } };
  const slipDraw = (x, w, h, o = {}) => { x.fillStyle = '#F7F1E6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8A6A46'; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = '#1B2A3C'; inter(x, 34); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SLIP RESISTANCE', w / 2, 80); corm(x, 44); x.fillStyle = '#5A4A3A'; x.fillText('[ as stated by the maker ]', w / 2, 150);
    x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(60, 210, w - 120, 36, 12); x.fill(); x.beginPath(); x.roundRect(60, 270, w - 220, 36, 12); x.fill();
    if (o.hi > 0) { x.strokeStyle = `rgba(239,75,6,${o.hi})`; x.lineWidth = 10; x.strokeRect(24, 30, w - 48, h - 60); } };
  const cartonM = std('#C89B6A', { roughness: 0.9 });
  function carton(x0, y0, withSlip) { const g = add(new THREE.Group()); g.position.copy(P(x0, y0, ZT + 0.004)); const inner = add(new THREE.Group(), g);
    const BW = 3.6, BH = 2.6, BD = 3.2; const b = rbox(inner, BW, BH, BD, 0.08, cartonM); b.position.y = BH / 2;
    const lc = canvasTex(440, 400); const lm = new THREE.MeshStandardMaterial(decal({ map: lc.t, roughness: 0.8 })); const lf = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.5, BH - 0.4), lm); lf.position.set(0, BH / 2, BD / 2 + 0.05); inner.add(lf);
    let lk = null; const lre = (o) => { const k = Math.round((o.tick || 0) * 10) + '|' + Math.round((o.hi || 0) * 10); if (k === lk) return; lk = k; labelDraw(lc.x, 440, 400, o); lc.t.needsUpdate = true; };
    let sre = () => {}; if (withSlip) { const sc = canvasTex(440, 360); const sm = new THREE.MeshStandardMaterial(decal({ map: sc.t, roughness: 0.8 })); const sf = new THREE.Mesh(new THREE.PlaneGeometry(BD - 0.5, BH - 0.4), sm); sf.rotation.y = Math.PI / 2; sf.position.set(BW / 2 + 0.05, BH / 2, 0); inner.add(sf);
      let sk = null; sre = (o) => { const k = Math.round((o.hi2 || 0) * 10) + ''; if (k === sk) return; sk = k; slipDraw(sc.x, 440, 360, { hi: o.hi2 || 0 }); sc.t.needsUpdate = true; }; }
    const c = { g, top: [x0, y0, ZT + 3.4], set(o = {}) { const v = o.show || 0; g.visible = v > 0.01; if (!g.visible) return; inner.scale.setScalar(Math.max(0.001, v < 1 ? backOut(v) : 1)); inner.rotation.y = o.rot || 0;
        g.position.copy(P(x0 + (o.dx || 0), y0 + (o.dy || 0), ZT + 0.004)); lre(o); sre(o); } };
    lre({}); sre({}); R(() => c.set({})); return c; }
  const boxes = [carton(15, 4.2, true), carton(6.5, 4.2), carton(10.5, 4.2), carton(14.5, 4.2)];
  // face-to-face pair + spare stack (ch5), right side of the front area
  const pairG = add(new THREE.Group()); pairG.position.copy(P(23, 5.6, ZT + 0.004)); pairG.rotation.y = Math.PI / 2;   // tiles face left/right: the gap reads from the front
  const faceM = std(TOPC, { roughness: 0.18 }), bodyPM = std('#BFB8AD');
  const stand = box(pairG, -2.4, 2.4, -1.2, 1.2, 0, 0.35, std('#7C6C58'));
  const tA = new THREE.Group(), tB = new THREE.Group(); pairG.add(tA, tB);
  [tA, tB].forEach((tg, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 0.24), [bodyPM, bodyPM, bodyPM, bodyPM, i ? faceM : bodyPM, i ? bodyPM : faceM]); m.position.set(0, 2, 0); m.castShadow = true; tg.add(m); });
  const leakM = new THREE.MeshBasicMaterial({ color: '#FFE2B0', transparent: true, opacity: 0, toneMapped: false, side: THREE.DoubleSide, depthWrite: false });
  const leak = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.2), leakM); leak.position.set(0, 2.4, 0); pairG.add(leak);
  const edgeC = canvasTex(96, 96, chipDraw(false)); const edgeM = new THREE.MeshBasicMaterial(decal({ map: edgeC.t, transparent: true, depthWrite: false, toneMapped: false })); const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), edgeM); tA.add(edge); edge.position.set(1.55, 3.55, 0.17);
  const spare = add(new THREE.Group()); for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.2, 2.6), [bodyPM, bodyPM, faceM, bodyPM, bodyPM, bodyPM]); m.position.set(0, 0.12 + i * 0.23, 0); m.castShadow = true; spare.add(m); }
  const pair = { at: [23, 5.6, ZT + 4.6], edgeAt: [23.4, 7.1, ZT + 3.9], spareAt: [27, 11.5, ZT + 1.6],
    set(o = {}) { const v = o.show || 0; pairG.visible = v > 0.01; if (pairG.visible) { pairG.scale.setScalar(Math.max(0.001, v < 1 ? backOut(v) : 1)); const gap = clamp(o.gap || 0); const close = ease(o.close || 0);
        const sep = 0.13 + 2.2 * (1 - close); tA.position.set(0, 0.35, sep); tB.position.set(0, 0.35, -sep); tA.rotation.x = 0.09 * gap * close; tB.rotation.x = -0.09 * gap * close;
        leakM.opacity = 0.9 * gap * close; leakM.color.set(o.teal ? '#BFF3EE' : '#FF6A4A'); leak.visible = leakM.opacity > 0.01; leak.scale.set(1, Math.max(0.01, gap), 1);
        edge.visible = (o.edge || 0) > 0.01; edgeM.opacity = clamp(o.edge || 0); }
      const sp = o.spare || 0; spare.visible = sp > 0.01; spare.position.copy(P(27, 11.5 + 2 * (1 - ease(sp)), ZT + 0.004)); spare.scale.setScalar(Math.max(0.001, backOut(sp))); } };
  R(() => pair.set({}));

  // =============== BOARD: closing checklist (3D slab, canvas face)
  function board(x, y, w, h, legs, draw) { const g = add(new THREE.Group()); g.position.copy(P(x, y, ZT)); const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, legs + h / 2, 0.16); rise.add(face);
    let key = null; const redraw = (k, ...a) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...a); cv.t.needsUpdate = true; };
    const b = { top: [x, y, ZT + legs + h + 0.6], mid: [x, y, ZT + legs + h / 2], redraw, set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(1, Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const CHECK = ['what\'s inside', 'water', 'room by room', 'grip when wet', 'read the box'];
  const checklist = board(15, 6.5, 7.4, 6.0, 0.7, (x, w, h, n = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 116); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BEFORE YOU BUY TILES', w / 2, 60);
    CHECK.forEach((s, i) => { const y = 200 + i * 92; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(50, y - 26, 52, 52); const on = clamp(n - i);
      if (on > 0) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(58, y); x.lineTo(71, y + 15); x.lineTo(97, y - 20); x.stroke(); }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 60); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });
  checklist.redraw('c0', 0);

  const cams = {
    wide: { s: 15.5, yaw: -0.36, pitch: 1.0, tx: 1060, ty: 600, fx: 15, fy: 19, fz: 0 },
    samples: { s: 48, yaw: -0.14, pitch: 1.05, tx: 960, ty: 600, fx: 15, fy: 8, fz: 0.4 },
    cer: { s: 88, yaw: -0.18, pitch: 1.14, tx: 1180, ty: 560, fx: SX[0], fy: SYC - 1.2, fz: PZ + 0.9 },
    vit: { s: 88, yaw: 0.12, pitch: 1.14, tx: 1180, ty: 560, fx: SX[1], fy: SYC - 1.2, fz: PZ + 0.9 },
    house: { s: 24, yaw: -0.3, pitch: 0.92, tx: 1100, ty: 600, fx: 15, fy: 27, fz: 0 },
    zone: { s: 52, yaw: -0.25, pitch: 0.95, tx: 1150, ty: 600, fx: 15, fy: 27, fz: 0.5 },
    ramps: { s: 50, yaw: -0.38, pitch: 1.12, tx: 1120, ty: 600, fx: 15, fy: 6, fz: 1.0 },
    box: { s: 80, yaw: -0.2, pitch: 1.15, tx: 1200, ty: 580, fx: 15, fy: 4.2, fz: 0.2 },
    pair: { s: 96, yaw: -0.3, pitch: 1.16, tx: 1180, ty: 600, fx: 23, fy: 5.6, fz: 2.0 },
    board: { s: 68, yaw: -0.05, pitch: 1.2, tx: 1220, ty: 520, fx: 15, fy: 6.5, fz: 2.8 } };

  const F = { root, W, samples, flips, zones: zonesApi, zoneLift, props, wallTile, ramps, boxes, pair, checklist, cams, at: { ZT, ZF1, SX, SYC, PZ, TT, HB }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
