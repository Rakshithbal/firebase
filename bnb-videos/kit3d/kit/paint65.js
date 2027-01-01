// Y65 paint kit (Paint types explained — emulsion, distemper and exterior paint · compare by TYPE, never brands). Everything stands on the lifted 30×40 tile.
// FRONT (y 2–14): a WALL SECTION that fans apart in 3D like a sandwich (plaster slab → primer film → putty layer → two top-coat films), a second
// stack with the primer missing that turns blotchy and peels (red), a side lamp raking light across the top coat (rough → smooth), two blank
// quote boards (layers listed vs only a paint name), three GENERIC paint tins (blank labels with only the type word: distemper · emulsion ·
// exterior) that roll in / tip / pour, a finish dial (matt → soft sheen), a wipe-test board with two sample patches + a damp cloth.
// BACK (y 19–32): a small house with its front wall cut away: three rooms (store room · children's room · bathroom), a lifting roof slab with a
// parapet, an EXTERIOR FACE on the right end wall (x = 23, faces +x) with a window, sunshade and ledge: left half streaks / algae / flakes (red),
// right half clean and sealed (teal), a hairline crack that glows and gets filled, a roller, water beads with orange rings, a rain cloud + rain
// streaks, a sun on an arc. Damp (ch5): a patch on the store-room wall, 3D bubbles, the wall turns translucent, water arrows from four sources
// (pipe · terrace · ledge · ground), sealed teal. Boards: calendar strip (dry · rains, no months), quote card, new-plaster card, checklist.
// NO brands, logos, prices, coverage figures, coat counts as rules, drying / curing times or durability years. Every set(...) is pure; reset() per frame.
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
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const rnd = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const glowMat = (c, k = 0.6) => std(c, { roughness: 0.5, emissive: new THREE.Color(c), emissiveIntensity: k });
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
// NOTE: texture colours avoid the exact warm hexes that navy.js remaps (#FFB37E, #F3E3CF, #A8532C, #5A2A12 …).

export function buildPaint(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o, parent = root) => (parent.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22;

  // speckled plaster
  const plasterDraw = (x, w, h, base = '#C4B8A6', seed = 3) => { const r = rnd(seed); x.fillStyle = base; x.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 90; i++) { x.fillStyle = i % 3 ? 'rgba(120,105,85,0.22)' : 'rgba(250,245,235,0.3)'; x.fillRect(r() * w, r() * h, 2 + r() * 2, 2 + r() * 2); } };
  const bumpsDraw = (x, w, h, k, seed = 5) => { if (k <= 0) return; const r = rnd(seed); for (let i = 0; i < 260; i++) { const px = r() * w, py = r() * h, rr = 3 + r() * 7;
      x.fillStyle = `rgba(60,45,30,${0.5 * k})`; x.beginPath(); x.ellipse(px + rr * 0.7, py + rr * 0.3, rr, rr * 0.7, 0, 0, 7); x.fill();
      x.fillStyle = `rgba(255,250,240,${0.55 * k})`; x.beginPath(); x.ellipse(px - rr * 0.4, py - rr * 0.2, rr * 0.8, rr * 0.55, 0, 0, 7); x.fill(); } };

  // =============== LAYER STACKS (front)
  // layer i: [name, thickness, colour, opacity]; the wall section faces the road (−y); fan moves layers toward the camera (−y) and a little right (+x)
  const LAY = [['plaster', 0.55, '#BDB09C', 1], ['primer', 0.12, '#F6F4EF', 0.92], ['putty', 0.2, '#ECE6DA', 1], ['top coat', 0.1, '#EFD9BC', 1], ['top coat', 0.1, '#EAD0AE', 1]];
  const LW = 5.2, LH = 4.6;
  function stack(cx, cy, bad) {
    const g = add(new THREE.Group()); g.position.copy(P(cx, cy, ZT + 0.004)); const base = box(g, -LW / 2 - 0.5, LW / 2 + 0.5, -0.9, 2.2, 0, 0.35, std('#5F6F86', { roughness: 0.7 }));
    const layers = LAY.map(([name, th, col, op], i) => { const lg = add(new THREE.Group(), g);
      let cv = null, m;
      if (i === 0) { cv = canvasTex(520, 460, (x, w, h) => plasterDraw(x, w, h)); m = std('#FFFFFF', { map: cv.t, roughness: 0.95 }); }
      else if (i >= 3) { cv = canvasTex(520, 460); m = std('#FFFFFF', { map: cv.t, roughness: i === 4 ? 0.55 : 0.7, emissive: new THREE.Color('#000') }); }
      else m = std(col, { roughness: 0.6, transparent: op < 1, opacity: op, emissive: new THREE.Color('#000') });
      const edge = std(col, { roughness: 0.8, emissive: new THREE.Color('#000') });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(LW, LH, th), [edge, edge, edge, edge, m, edge]); mesh.castShadow = true; mesh.receiveShadow = true; lg.add(mesh);
      const visible = !(bad && i === 1);
      return { lg, mesh, m, edge, cv, th, name, visible, key: null }; });
    // peel flakes (bad stack): small curled slabs in front of the top coat
    const flakeM = std('#EAD0AE', { roughness: 0.7, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
    const r = rnd(bad ? 17 : 23); const flakes = []; for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.5 + r() * 0.6, 0.4 + r() * 0.5, 0.05), flakeM); f.castShadow = true; g.add(f); f.userData = { x: (r() - 0.5) * (LW - 1), z: 0.8 + r() * (LH - 1.4), rot: r() * 2 - 1, fall: 0.6 + r() * 1.4 }; flakes.push(f); }
    const drawTop = (L, o) => { const k = [Math.round((o.blotch || 0) * 10), Math.round((o.rough || 0) * 10), Math.round((o.peel || 0) * 10)].join('|'); if (k === L.key) return; L.key = k;
      const x = L.cv.x, w = 520, h = 460; x.fillStyle = L === layers[4] ? '#EAD0AE' : '#EFD9BC'; x.fillRect(0, 0, w, h);
      const rr = rnd(41); if (o.blotch > 0) { for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(${i % 2 ? '150,120,90' : '240,232,220'},${0.55 * o.blotch})`; x.beginPath(); x.ellipse(rr() * w, rr() * h, 30 + rr() * 60, 20 + rr() * 45, rr() * 3, 0, 7); x.fill(); } }
      bumpsDraw(x, w, h, o.rough || 0);
      if (o.peel > 0) { const r2 = rnd(77); for (let i = 0; i < 7; i++) { const px = r2() * w, py = r2() * h, s = (20 + r2() * 40) * o.peel; x.fillStyle = '#BDB09C'; x.beginPath(); x.moveTo(px, py - s); x.lineTo(px + s, py - s * 0.2); x.lineTo(px + s * 0.5, py + s); x.lineTo(px - s * 0.8, py + s * 0.4); x.closePath(); x.fill(); x.strokeStyle = RED; x.lineWidth = 5; x.stroke(); } }
      L.cv.t.needsUpdate = true; };
    const st = { g, layers, top: (i) => { const L = layers[i]; const p = L.lg.position; return [cx + p.x, cy - p.z, ZT + 0.35 + LH + 0.35]; },
      face: (i) => { const L = layers[i]; const p = L.lg.position; return [cx + p.x, cy - p.z - L.th / 2 - 0.1, ZT + 0.35 + LH * 0.55]; },
      set(o = {}) { const v = o.show ?? 0; g.visible = v > 0.01; if (!g.visible) return; g.position.y = ZT + 0.004 - 6 * (1 - (v < 1 ? ease(v) : 1)); g.scale.setScalar(Math.max(0.001, 0.6 + 0.4 * ease(v)));
        const fan = ease(o.fan || 0); let acc = 0; const n = o.n ?? 5;
        layers.forEach((L, i) => { const on = L.visible && i < n; L.lg.visible = on; if (!on) return; const vis = layers.filter((q, j) => q.visible && j < i).length;
          const zBase = acc; acc += L.th + 0.02; L.lg.position.set(vis * 0.42 * fan, 0.35 + LH / 2 + 0.02, zBase + L.th / 2 + vis * 1.15 * fan);   // world +z = plan −y (toward the road)
          const hi = (o.hi || {})[i] || 0; L.edge.emissive.set(ORANGE); L.edge.emissiveIntensity = 0.7 * hi; if (i < 3) { L.m.emissive.set(ORANGE); L.m.emissiveIntensity = 0.1 * hi; }
          if (i >= 3) { drawTop(L, o); const gl = o.glow || 0; L.m.emissive.set(o.glowCol || TEAL); L.m.emissiveIntensity = 0.3 * gl; } });
        const pl = o.peel || 0; flakes.forEach((f, i) => { f.visible = pl > 0.05; if (!f.visible) return; const u = f.userData, k = clamp(pl * 1.6 - i * 0.06); const front = layers[4].lg.position.z + 0.2;
          f.position.set(u.x + layers[4].lg.position.x, 0.35 + u.z - u.fall * 2.2 * ease(clamp(k * 1.3 - 0.3)), front + 0.9 * k); f.rotation.set(u.rot * k, u.rot * 0.5 * k, u.rot * 1.2 * k); flakeM.emissiveIntensity = 0.55 * pl; }); } };
    R(() => st.set({})); return st; }
  const stackA = stack(7.5, 9.5, false), stackB = stack(17, 9.5, true);
  // side lamp (raking light) next to stack A
  const lamp = add(new THREE.Group()); lamp.position.copy(P(1.8, 7.2, ZT + 0.004));
  { const m = std('#5F6F86', { roughness: 0.5 }); box(lamp, -0.15, 0.15, -0.15, 0.15, 0, 3.2, m); const head = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 0.9, 20), m); head.rotation.z = Math.PI / 2; head.position.set(0.5, 3.4, 0); head.castShadow = true; lamp.add(head); }
  const beamM = new THREE.MeshBasicMaterial({ color: '#FFF1CF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 6.5, 24, 1, true), beamM); beam.rotation.z = Math.PI / 2; beam.position.set(4.1, 3.2, 0.3); lamp.add(beam);
  const lampApi = { set(a = 0, x = 1.8, y = 7.2) { lamp.visible = a > 0.01; beamM.opacity = 0.16 * clamp(a); lamp.position.copy(P(x, y, ZT + 0.004)); } }; R(() => lampApi.set(0));

  // =============== BOARDS (3D slabs with a canvas face) — face toward −y (road) unless rot given
  function board(x, y, w, h, legs, draw, rot = 0) { const g = add(new THREE.Group()); g.position.copy(P(x, y, ZT)); g.rotation.y = rot; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.set(0, legs + h / 2, 0.16); rise.add(face);
    let key = null; const redraw = (k, ...a) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...a); cv.t.needsUpdate = true; };
    const b = { g, top: [x, y, ZT + legs + h + 0.6], mid: [x, y, ZT + legs + h / 2], redraw, set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(1, Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const head = (x, w, s, bg = '#0E2440') => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, 9999); x.fillStyle = bg; x.fillRect(0, 0, w, 116); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, 60); };
  const tickAt = (x, X, Y, on, col = '#2BB3A8') => { x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(X, Y - 26, 52, 52); if (on > 0) { x.save(); x.globalAlpha = clamp(on); x.strokeStyle = col; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(X + 8, Y); x.lineTo(X + 21, Y + 15); x.lineTo(X + 47, Y - 20); x.stroke(); x.restore(); } };
  // quote A: lists the layers · quote B: only a paint name
  const QA = ['wall prep', 'primer', 'putty (inside)', 'top coat'];
  const quoteA = board(8.6, 7.6, 6.2, 5.6, 0.7, (x, w, h, n = 0) => { head(x, w, 'QUOTE A'); QA.forEach((s, i) => { const y = 200 + i * 92; tickAt(x, 50, y, clamp(n - i)); x.fillStyle = '#1B2A3C'; corm(x, 58); x.textAlign = 'left'; x.fillText(s, 130, y + 2); });
    x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(50, h - 70, w - 100, 30, 10); x.fill(); });
  const quoteB = board(17.4, 7.6, 6.2, 5.6, 0.7, (x, w, h, red = 0) => { head(x, w, 'QUOTE B'); x.fillStyle = '#1B2A3C'; corm(x, 58); x.textAlign = 'left'; x.fillText('paint', 60, 210);
    x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(230, 188, w - 300, 40, 12); x.fill(); [300, 380, 460].forEach((y) => { x.strokeStyle = '#C9C0B3'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(60, y); x.lineTo(w - 60, y); x.stroke(); x.setLineDash([]); });
    if (red > 0) { x.save(); x.globalAlpha = clamp(red); x.fillStyle = RED; inter(x, 34); x.textAlign = 'center'; x.fillText('LAYERS?', w / 2, 390); x.restore(); } });
  quoteA.redraw('a0', 0); quoteB.redraw('b0', 0);

  // =============== PAINT TINS (generic: blank label panel with only the type word)
  const tinBodyM = std('#C9CED6', { metalness: 0.55, roughness: 0.35 }), rimM = std('#AEB5BF', { metalness: 0.6, roughness: 0.3 });
  const TIN = [['distemper', '#E9E2D4'], ['emulsion', '#EFD9BC'], ['exterior', '#DCE7EC']];
  const tins = TIN.map(([word, paintCol], i) => { const g = add(new THREE.Group()); const inner = add(new THREE.Group(), g);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.2, 32), tinBodyM); body.position.y = 1.1; body.castShadow = body.receiveShadow = true; inner.add(body);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 10, 36), rimM); rim.rotation.x = Math.PI / 2; rim.position.y = 2.2; inner.add(rim);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 0.08, 32), rimM); lid.position.y = 2.24; inner.add(lid);
    const lc = canvasTex(900, 200, (x, w, h) => { x.fillStyle = '#F7F3EA'; x.fillRect(0, 0, w, h); x.fillStyle = paintCol; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26);
      x.fillStyle = '#1B2A3C'; inter(x, 50); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word.toUpperCase(), 0, h / 2 + 2); x.fillText(word.toUpperCase(), w, h / 2 + 2); });   // u = 0 faces +z (the road)
    const label = new THREE.Mesh(new THREE.CylinderGeometry(1.045, 1.045, 1.2, 40, 1, true), new THREE.MeshStandardMaterial(decal({ map: lc.t, roughness: 0.7 }))); label.position.y = 1.1; inner.add(label);
    // pour stream (when tipped)
    const streamM = std(paintCol, { roughness: 0.35 }); const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.25, 1, 12), streamM); stream.castShadow = true; g.add(stream);
    const ringM = glowMat(ORANGE, 0.9); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.08, 8, 40), ringM); ring.rotation.x = Math.PI / 2; ring.position.y = 0.1; g.add(ring);
    const xM = glowMat(RED, 0.9); const xg = add(new THREE.Group(), g); [1, -1].forEach((s) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 0.3), xM); b.rotation.z = s * Math.PI / 4; xg.add(b); });
    const home = [18.8 + i * 3.0, 5.6];
    const tin = { g, word, home, at: () => [g.position.x, -g.position.z, g.position.y + 2.9],
      set(o = {}) { const v = o.show || 0; g.visible = v > 0.01; if (!g.visible) return; const roll = 1 - ease(clamp(v));
        const px = o.x ?? home[0], py = o.y ?? home[1], pz = o.z ?? ZT + 0.004; g.position.copy(P(px - 9 * roll, py, pz)); inner.rotation.set(0, 0, 0);
        inner.position.set(0, 0.5 * Math.abs(Math.sin(roll * 9)) * roll, 0); inner.rotation.y = roll * 6;
        const tip = ease(o.tip || 0); if (tip > 0) { inner.rotation.x = -1.9 * tip; inner.position.y = 1.2 * tip; }
        const s = o.scale ?? 1; g.scale.setScalar(s);
        const pr = clamp(o.pour || 0); stream.visible = pr > 0.02 && tip > 0.5; const len = o.pourLen ?? 3; stream.scale.set(1, Math.max(0.01, len * pr), 1); stream.position.set(0, 0.5 - len * pr / 2, -2.1 * tip);
        ring.visible = (o.ring || 0) > 0.01; ringM.emissiveIntensity = 0.9 * clamp(o.ring || 0); ring.scale.setScalar(0.9 + 0.1 * Math.sin((o.t || 0) * 5));
        xg.visible = (o.cross || 0) > 0.01; xg.scale.setScalar(Math.max(0.001, backOut(o.cross || 0))); xg.position.set(0, 3.8, 0); } };
    R(() => tin.set({})); return tin; });

  // =============== FINISH DIAL + WIPE-TEST BOARD (front, ch3)
  const dial = add(new THREE.Group()); dial.position.copy(P(6.2, 7.6, ZT + 0.004));
  const dialC = canvasTex(700, 420, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill();
    const cx = w / 2, cy = h - 60; for (let i = 0; i <= 20; i++) { const a = Math.PI + Math.PI * i / 20; const r0 = i % 5 ? 250 : 230; x.strokeStyle = '#8A8F99'; x.lineWidth = i % 5 ? 3 : 6; x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * 280, cy + Math.sin(a) * 280); x.stroke(); }
    const g = x.createLinearGradient(cx - 300, 0, cx + 300, 0); g.addColorStop(0, 'rgba(150,140,125,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0.95)'); x.strokeStyle = g; x.lineWidth = 26; x.beginPath(); x.arc(cx, cy, 310, Math.PI, 2 * Math.PI); x.stroke();
    x.fillStyle = '#1B2A3C'; inter(x, 40); x.textAlign = 'left'; x.fillText('MATT', 24, h - 24); x.textAlign = 'right'; x.fillText('SOFT SHEEN', w - 24, h - 24); });
  { const m = std('#5F6F86', { roughness: 0.6 }); box(dial, -0.2, 0.2, -0.2, 0.2, 0, 2.2, m); const back = rbox(dial, 7.3, 4.5, 0.24, 0.1, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, 4.35, 0);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(7, 4.2), new THREE.MeshStandardMaterial(decal({ map: dialC.t, roughness: 0.8 }))); face.position.set(0, 4.35, 0.17); dial.add(face); }
  const needle = add(new THREE.Group(), dial); needle.position.set(0, 4.35 - 2.1 + 0.6, 0.3); { const n = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 0.08), glowMat(ORANGE, 0.7)); n.position.y = 1.3; needle.add(n); const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 20), std('#1B2A3C')); hub.rotation.x = Math.PI / 2; needle.add(hub); }
  const dialApi = { at: [6.2, 7.6, ZT + 7.2], set(o = {}) { const v = o.show || 0; dial.visible = v > 0.01; if (!dial.visible) return; dial.scale.setScalar(Math.max(0.001, backOut(v))); needle.rotation.z = Math.PI / 2 - Math.PI * ease(o.turn || 0) * 0.92 - 0.04 * 0; needle.rotation.z = (Math.PI / 2 - 0.12) - (Math.PI - 0.24) * ease(o.turn || 0); } };
  R(() => dialApi.set({}));
  // sample board: two patches (left: matt / distemper · right: sheen / emulsion) as thin proud slabs; bumps as low domes; a cloth
  const sb = add(new THREE.Group()); sb.position.copy(P(15.2, 10.2, ZT + 0.004));
  { const m = std('#5F6F86', { roughness: 0.6 }); [-2.6, 2.6].forEach((dx) => box(sb, dx - 0.12, dx + 0.12, -0.12, 0.12, 0, 1.2, m)); const back = rbox(sb, 8.2, 4.4, 0.24, 0.1, std('#D6CCBE', { roughness: 0.7 })); back.position.set(0, 3.4, 0); }
  const patchC = [0, 1].map((k) => canvasTex(360, 380)); const patchKey = [null, null];
  const patchDraw = (k, o) => { const key = [o.kind || 'fin', Math.round((o.smudge || 0) * 10), Math.round((o.hold || 0) * 10)].join('|'); if (key === patchKey[k]) return; patchKey[k] = key;
    const x = patchC[k].x, w = 360, h = 380; if (o.kind === 'test' && k === 0) { x.fillStyle = '#E9E2D4'; x.fillRect(0, 0, w, h); const r = rnd(8); for (let i = 0; i < 1400; i++) { x.fillStyle = i % 2 ? 'rgba(200,190,175,0.5)' : 'rgba(255,255,255,0.6)'; x.fillRect(r() * w, r() * h, 2, 2); } }
    else { x.fillStyle = '#EFD9BC'; x.fillRect(0, 0, w, h); if (k === 1 && o.kind !== 'test') { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.5)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); } }
    if ((o.smudge || 0) > 0 && k === 0) { x.save(); x.globalAlpha = clamp(o.smudge); x.fillStyle = 'rgba(200,180,150,0.9)'; x.beginPath(); x.ellipse(w / 2, h * 0.52, w * 0.42, h * 0.11, -0.12, 0, 7); x.fill(); x.strokeStyle = RED; x.lineWidth = 7; x.stroke(); x.restore(); }
    if ((o.hold || 0) > 0 && k === 1) { x.save(); x.globalAlpha = clamp(o.hold); x.strokeStyle = TEAL; x.lineWidth = 9; x.strokeRect(10, 10, w - 20, h - 20); x.restore(); }
    x.fillStyle = '#1B2A3C'; inter(x, 30); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(14,36,64,0.85)'; x.fillRect(0, h - 56, w, 56); x.fillStyle = '#fff';
    x.fillText(o.kind === 'test' ? (k ? 'EMULSION' : 'DISTEMPER') : (k ? 'SOFT SHEEN' : 'MATT'), w / 2, h - 28); patchC[k].t.needsUpdate = true; };
  const patchM = [0, 1].map((k) => std('#FFFFFF', { map: patchC[k].t, roughness: k ? 0.18 : 0.95, metalness: k ? 0.05 : 0 }));
  const patches = [-1.95, 1.95].map((dx, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 0.1), [std('#DDD3C4'), std('#DDD3C4'), std('#DDD3C4'), std('#DDD3C4'), patchM[k], std('#DDD3C4')]); m.position.set(dx, 3.45, 0.18); m.castShadow = true; sb.add(m); return m; });
  // bumps: small domes on both patches (hidden on matt by low shading, catch light on sheen)
  const bumpG = [[], []]; { const r = rnd(12); for (let k = 0; k < 2; k++) for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.11 + r() * 0.08, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), k ? std('#EFD9BC', { roughness: 0.12, metalness: 0.08 }) : std('#E6CFB0', { roughness: 1 }));
    d.rotation.x = Math.PI / 2; d.userData.k = k; d.position.set((k ? 1.95 : -1.95) + (r() - 0.5) * 2.8, 3.45 + (r() - 0.2) * 2.6, 0.23); sb.add(d); bumpG[k].push(d); } }
  const sbApi = { at: [15.2, 10.2, ZT + 6.2], patchAt: (k) => [15.2 + (k ? 1.95 : -1.95), 10.0, ZT + 3.6],
    set(o = {}) { const v = o.show || 0; sb.visible = v > 0.01; if (!sb.visible) return; sb.scale.setScalar(Math.max(0.001, backOut(v))); patchDraw(0, o); patchDraw(1, o);
      patchM[1].roughness = o.kind === 'test' ? 0.5 : 0.18; bumpG.forEach((a) => a.forEach((d) => { d.visible = o.kind !== 'test' && (o.bumps || 0) > 0.01; const b = Math.max(0.01, clamp(o.bumps || 0)); d.scale.set(b, d.userData.k ? b : 0.3 * b, b); })); } };
  R(() => sbApi.set({}));

  // damp cloth (shared): a soft rounded slab placed anywhere, with a smudge tint
  const clothM = std('#CFE7E4', { roughness: 0.95, emissive: new THREE.Color('#000') }); const cloth = rbox(root, 1.4, 1.0, 0.3, 0.14, clothM);
  const clothSm = new THREE.Mesh(new THREE.CircleGeometry(0.35, 20), new THREE.MeshBasicMaterial(decal({ color: '#C9A77C', transparent: true, opacity: 0, depthWrite: false }))); clothSm.position.z = 0.17; cloth.add(clothSm);
  const clothApi = { set(o = {}) { const a = o.a || 0; cloth.visible = a > 0.01; if (!cloth.visible) return; cloth.position.copy(P(o.x, o.y, o.z)); cloth.rotation.set(0, o.rot || 0, 0.15 * Math.sin((o.t || 0) * 6)); cloth.scale.setScalar(Math.max(0.01, backOut(a)));
    clothSm.material.opacity = 0.9 * clamp(o.smudge || 0); clothSm.scale.setScalar(0.5 + clamp(o.smudge || 0)); } };
  R(() => clothApi.set({}));

  // =============== HOUSE (back): three rooms, front wall cut away, lifting roof with parapet, exterior face on the right end (x = 23)
  const HX0 = 4, HX1 = 23, HY0 = 19, HY1 = 32, WT = 0.4, ZF = ZT + 0.4, H = 8;
  box(root, HX0 - 0.3, HX1 + 0.3, HY0 - 0.3, HY1 + 0.3, ZT + 0.004, ZF, std('#9C927F', { roughness: 0.9 }));
  const floorM = std('#D8CCB6', { roughness: 0.7 }); box(root, HX0 + 0.02, HX1 - 0.02, HY0 + 0.02, HY1 - WT - 0.02, ZF + 0.004, ZF + 0.08, floorM);
  const creamM = std('#EFE2CC', { roughness: 0.85 }), cutM = std('#B9AC97', { roughness: 0.95 });
  // left outer wall + partitions (their cut front edges read as sections)
  box(root, HX0, HX0 + WT, HY0, HY1, ZF + 0.004, ZF + H, creamM);
  const PX = [9.6, 16.4]; PX.forEach((px) => box(root, px - 0.15, px + 0.15, HY0 + 0.6, HY1 - WT - 0.01, ZF + 0.09, ZF + H, creamM));
  const ROOMS = [{ k: 'store', x0: HX0 + WT, x1: PX[0] - 0.15 }, { k: 'child', x0: PX[0] + 0.15, x1: PX[1] - 0.15 }, { k: 'bath', x0: PX[1] + 0.15, x1: HX1 - WT }];
  // back walls: one per room (the hero paint surfaces), a canvas face on the inner side (faces −y)
  const roomWall = ROOMS.map((rm, i) => { const w = rm.x1 - rm.x0; const cv = canvasTex(Math.round(w * 70), Math.round(H * 70)); const faceM = std('#FFFFFF', { map: cv.t, roughness: 0.85, transparent: true, opacity: 1, emissive: new THREE.Color('#000') });
    const sideM = std('#EFE2CC', { roughness: 0.85, transparent: true, opacity: 1 }); const backM = std('#EFE2CC', { roughness: 0.85, transparent: true, opacity: 1 });
    const mesh = box(root, rm.x0 + 0.01, rm.x1 - 0.01, HY1 - WT, HY1, ZF + 0.09, ZF + H, [sideM, sideM, sideM, sideM, backM, faceM]);
    // BoxGeometry material order: +x, −x, +y(top), −y(bottom), +z (world +z = plan −y, the inner face toward the road), −z
    mesh.material = [sideM, sideM, sideM, sideM, faceM, backM];
    return Object.assign(rm, { cv, faceM, sideM, backM, mesh, w, key: null, c: [(rm.x0 + rm.x1) / 2, HY1 - WT - 0.05, ZF + H / 2] }); });
  // right end wall (exterior face on its outer side, +x)
  const extC = canvasTex(Math.round((HY1 - HY0) * 70), Math.round(H * 70)); const extM = std('#FFFFFF', { map: extC.t, roughness: 0.8, emissive: new THREE.Color('#000') });
  { const m = box(root, HX1 - WT, HX1, HY0, HY1, ZF + 0.004, ZF + H, creamM); m.material = [extM, creamM, creamM, creamM, creamM, creamM]; }
  // room props: store shelves + boxes · children's room switch plate + toy blocks · bathroom tile band + basin
  const shelfM = std('#8A6A4A', { roughness: 0.7 }); [1.6, 3.6].forEach((z) => box(root, HX0 + WT + 0.3, 7.2, HY1 - WT - 1.2, HY1 - WT - 0.05, ZF + z, ZF + z + 0.15, shelfM));
  const boxM = std('#C89B6A', { roughness: 0.9 }); [[4.9, 0.15, 0.9], [6.1, 0.15, 0.7], [5.2, 2.1, 0.8]].forEach(([x, z, s]) => box(root, x, x + s, HY1 - WT - 1.0, HY1 - WT - 0.2, ZF + 0.1 + z, ZF + 0.1 + z + s * 0.9, boxM));
  const switchM = std('#F8F6F2', { roughness: 0.4 }); const switchPlate = box(root, 14.3, 15.1, HY1 - WT - 0.12, HY1 - WT - 0.02, ZF + 3.0, ZF + 4.1, switchM);
  [[11, '#5F7FA6'], [11.9, '#C7553A'], [11.45, '#E0B24A']].forEach(([x, c], i) => box(root, x, x + 0.8, 24, 24.8, ZF + 0.1 + (i === 2 ? 0.8 : 0), ZF + 0.9 + (i === 2 ? 0.8 : 0), std(c, { roughness: 0.6 })));
  const basin = add(new THREE.Group()); basin.position.copy(P(19.7, HY1 - WT - 0.9, ZF + 2.6)); { const m = std('#F4F4F2', { roughness: 0.3 }); const b = rbox(basin, 2.2, 0.6, 1.5, 0.2, m); box(basin, -0.2, 0.2, -0.2, 0.2, -2.5, -0.3, m); const tap = box(basin, -0.08, 0.08, 0.5, 0.65, 0.3, 0.9, std('#AEB5BF', { metalness: 0.6, roughness: 0.3 })); }
  // roof slab + parapet (lifts up for the interior views)
  const roof = add(new THREE.Group()); const slabM = std('#DCCFB9', { roughness: 0.85 });
  box(roof, HX0 - 0.2, HX1 + 0.2, HY0 - 0.2, HY1 + 0.2, 0, 0.45, slabM);
  const parM = std('#EFE2CC', { roughness: 0.85 }); box(roof, HX0 - 0.2, HX1 + 0.2, HY0 - 0.2, HY0 + 0.15, 0.46, 1.6, parM); box(roof, HX0 - 0.2, HX1 + 0.2, HY1 - 0.15, HY1 + 0.2, 0.46, 1.6, parM);
  box(roof, HX0 - 0.2, HX0 + 0.15, HY0 + 0.16, HY1 - 0.16, 0.46, 1.6, parM); box(roof, HX1 - 0.15, HX1 + 0.2, HY0 + 0.16, HY1 - 0.16, 0.46, 1.6, parM);
  const roofApi = { set(o = {}) { const l = ease(o.lift || 0); roof.position.y = ZF + H + 0.02 + 7 * l; roof.visible = (o.hide || 0) < 0.99; } }; R(() => roofApi.set({}));
  // window, sunshade, ledge on the exterior face (right half of the face: y 26.6–29.6)
  const WY0 = 26.6, WY1 = 29.6, WZ0 = ZF + 2.6, WZ1 = ZF + 5.6;
  const frameM = std('#5F6F86', { roughness: 0.5 }), glassM = std('#9CC4F0', { roughness: 0.15, metalness: 0.1, emissive: new THREE.Color('#1E3A5F'), emissiveIntensity: 0.3 });
  box(root, HX1 + 0.01, HX1 + 0.14, WY0, WY1, WZ0, WZ1, frameM); box(root, HX1 + 0.15, HX1 + 0.19, WY0 + 0.2, WY1 - 0.2, WZ0 + 0.2, WZ1 - 0.2, glassM);
  box(root, HX1 + 0.2, HX1 + 0.24, (WY0 + WY1) / 2 - 0.06, (WY0 + WY1) / 2 + 0.06, WZ0 + 0.2, WZ1 - 0.2, frameM);
  const ledge = box(root, HX1 + 0.01, HX1 + 0.75, WY0 - 0.3, WY1 + 0.3, WZ0 - 0.3, WZ0 - 0.04, std('#D6CCBE'));
  const shade = box(root, HX1 + 0.01, HX1 + 1.9, WY0 - 0.7, WY1 + 0.7, WZ1 + 0.45, WZ1 + 0.75, std('#D6CCBE'));
  const SPOTS = { parapet: [HX1 + 0.05, 24, ZF + H + 2.25], sunshade: [HX1 + 1.1, (WY0 + WY1) / 2, WZ1 + 0.8], ledge: [HX1 + 0.45, (WY0 + WY1) / 2, WZ0 - 0.02] };
  // exterior face canvas: road-side half (y < 25.5) bad, back half good (window) · a hairline crack on the good half near the back corner
  const EXT_W = extC.c.width, EXT_H = extC.c.height; let extKey = null;
  // canvas u: 0 at y = HY1 (seen from +x, the left of the picture is the back, y = 32) → 1 at y = HY0. v: 0 top.
  const yToU = (y) => (y - HY0) / (HY1 - HY0), zToV = (z) => 1 - (z - ZF) / H;
  const extDraw = (o) => { const key = ['bad', 'streak', 'algae', 'flake', 'good', 'crack', 'fill', 'roll', 'clean', 'hiBad'].map((k) => Math.round((o[k] || 0) * 12)).join('|'); if (key === extKey) return; extKey = key;
    const x = extC.x, w = EXT_W, h = EXT_H, split = yToU(25.5) * w;
    // Seen from +x (camera on the right, looking −x): canvas u = 0 at the road side (y = 19, picture left) → 1 at the back (y = 32, picture right).
    x.fillStyle = '#EFE2CC'; x.fillRect(0, 0, w, h); const r = rnd(9); for (let i = 0; i < 1800; i++) { x.fillStyle = i % 2 ? 'rgba(200,185,160,0.25)' : 'rgba(255,255,250,0.3)'; x.fillRect(r() * w, r() * h, 2, 2); }
    // BAD half = picture left (road side, y 19–25.5): interior paint used outside · GOOD half = picture right (y 25.5–32, with the window)
    const bx0 = 0, bw = split;
    if (o.streak > 0) { const r2 = rnd(21); for (let i = 0; i < 26; i++) { const sx = bx0 + 10 + r2() * (bw - 20), len = h * (0.25 + r2() * 0.55) * o.streak; const g = x.createLinearGradient(0, 0, 0, len); g.addColorStop(0, 'rgba(90,85,78,0.55)'); g.addColorStop(1, 'rgba(90,85,78,0)'); x.fillStyle = g; x.fillRect(sx, 0, 6 + r2() * 10, len); } }
    if (o.algae > 0) { const r3 = rnd(33); for (let i = 0; i < 34; i++) { const top = i % 3 === 0; const ax = bx0 + r3() * bw, ay = top ? r3() * h * 0.2 : h * (0.7 + r3() * 0.3); x.fillStyle = `rgba(${i % 2 ? '38,70,44' : '30,32,30'},${0.75 * o.algae})`; x.beginPath(); x.ellipse(ax, ay, (14 + r3() * 40) * o.algae, (10 + r3() * 24) * o.algae, r3() * 3, 0, 7); x.fill(); } }
    if (o.flake > 0) { const r4 = rnd(55); for (let i = 0; i < 9; i++) { const fx = bx0 + 30 + r4() * (bw - 60), fy = h * (0.25 + r4() * 0.5), s = (18 + r4() * 30) * o.flake; x.fillStyle = '#B9AC97'; x.beginPath(); x.moveTo(fx, fy - s); x.lineTo(fx + s * 1.2, fy - s * 0.3); x.lineTo(fx + s * 0.4, fy + s); x.lineTo(fx - s, fy + s * 0.3); x.closePath(); x.fill(); x.strokeStyle = RED; x.lineWidth = 4; x.stroke(); } }
    if (o.hiBad > 0) { x.save(); x.globalAlpha = clamp(o.hiBad); x.strokeStyle = RED; x.lineWidth = 10; x.strokeRect(bx0 + 8, 8, bw - 16, h - 16); x.restore(); }
    if (o.good > 0) { x.save(); x.globalAlpha = clamp(o.good); const g = x.createLinearGradient(split, 0, w, h); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(split, 0, w - split, h);
      x.strokeStyle = TEAL; x.lineWidth = 10; x.strokeRect(split + 8, 8, w - split - 16, h - 16); x.restore(); }
    // clean (after the fix, whole face): cover the bad half
    if (o.clean > 0) { x.save(); x.globalAlpha = clamp(o.clean); x.fillStyle = '#EFE2CC'; x.fillRect(bx0, 0, bw, h); x.restore(); }
    // hairline crack on the good half, below the window (u for y ≈ 30.6 … 31.4), then filled, then a roller swath
    const cpts = [[yToU(30.9), zToV(ZF + 7.2)], [yToU(30.5), zToV(ZF + 6.0)], [yToU(31.1), zToV(ZF + 4.8)], [yToU(30.4), zToV(ZF + 3.5)], [yToU(31.0), zToV(ZF + 2.2)], [yToU(30.6), zToV(ZF + 1.0)]];
    if (o.crack > 0) { x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; const f = clamp(o.fill || 0); x.strokeStyle = f > 0.5 ? '#D9CDB8' : (o.crack > 0.5 ? ORANGE : '#6E6252'); x.lineWidth = f > 0.5 ? 18 : (o.crack > 0.5 ? 10 : 6); x.beginPath(); cpts.forEach(([u, v], i) => (i ? x.lineTo(u * w, v * h) : x.moveTo(u * w, v * h))); x.stroke(); x.restore(); }
    if (o.roll > 0) { x.save(); x.fillStyle = 'rgba(244,236,222,0.97)'; const u0 = yToU(30.1) * w, u1 = yToU(31.9) * w; x.fillRect(u0, 0, u1 - u0, h * clamp(o.roll)); x.restore(); }
    extC.t.needsUpdate = true; };
  const extApi = { set(o = {}) { extDraw(o); extM.emissive.set(TEAL); extM.emissiveIntensity = 0; }, crackAt: [HX1 + 0.1, 30.8, ZF + 5.2], badAt: [HX1 + 0.1, 21.8, ZF + 4.6], goodAt: [HX1 + 0.1, 28.2, ZF + 7.2], mid: [HX1, 25.5, ZF + 4] };
  R(() => extApi.set({}));
  // roller (3D) that passes down over the crack
  const roller = add(new THREE.Group()); { const m = std('#5F6F86', { roughness: 0.5 }); const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.6, 20), std('#F4ECDE', { roughness: 0.9 })); cyl.rotation.x = Math.PI / 2; roller.add(cyl);
    const arm = box(roller, 0.35, 0.5, -0.06, 0.06, -0.1, 1.2, m); const handle = box(roller, 0.42, 0.58, -0.08, 0.08, 1.2, 3.4, std('#C7553A', { roughness: 0.6 })); cyl.castShadow = true; }
  const rollerApi = { set(o = {}) { const a = o.a || 0; roller.visible = a > 0.01; if (!roller.visible) return; const u = clamp(o.u || 0); roller.position.copy(P(HX1 + 0.42, 30.8, ZF + H - 0.6 - (H - 1.6) * u)); roller.scale.setScalar(Math.max(0.01, backOut(a))); } };
  R(() => rollerApi.set({}));
  // water beads on the three spots + orange rings
  const beadM = std(WATER, { roughness: 0.06, metalness: 0.1, emissive: new THREE.Color('#1E5FA0'), emissiveIntensity: 0.4 });
  const spotRingM = glowMat(ORANGE, 0.9);
  const spotObjs = Object.entries(SPOTS).map(([k, p], j) => { const g = add(new THREE.Group()); g.position.copy(P(...p)); const r = rnd(60 + j); const beads = [];
    for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16 + r() * 0.1, 14, 10), beadM); b.scale.y = 0.6; b.position.set((r() - 0.5) * 0.5, 0.05, (r() - 0.5) * 2.2); g.add(b); beads.push(b); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.07, 8, 40), spotRingM); ring.rotation.x = Math.PI / 2; ring.position.y = 0.06; ring.scale.set(0.55, 1.15, 1); g.add(ring);
    return { k, g, beads, ring, at: p }; });
  const spotsApi = { at: SPOTS, set(o = {}) { spotObjs.forEach((s) => { const b = clamp((o.beads || {})[s.k] || 0), rg = clamp((o.rings || {})[s.k] || 0); s.g.visible = b > 0.01 || rg > 0.01; s.beads.forEach((q) => { q.visible = b > 0.01; q.scale.set(b, 0.6 * b, b); }); s.ring.visible = rg > 0.01; });
    spotRingM.emissiveIntensity = 0.9; } };
  R(() => spotsApi.set({}));
  // rain cloud + rain streaks + sun on an arc (weather over the exterior face)
  const cloud = add(new THREE.Group()); { const m = std('#8E9AAB', { roughness: 1 }); [[0, 0, 0, 1.8], [1.8, 0.3, -0.4, 1.4], [-1.7, 0.2, 0.3, 1.5], [0.6, 0.9, 1.2, 1.3], [-0.6, 0.7, -1.4, 1.2], [2.6, -0.1, 1.2, 1.0]].forEach(([a, b, c, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m); s.position.set(a, b, c); s.scale.y = 0.7; s.castShadow = true; cloud.add(s); }); }
  const rainM = new THREE.MeshBasicMaterial({ color: '#BFD9F2', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const rainG = add(new THREE.Group()); const drops = []; { const r = rnd(99); for (let i = 0; i < 70; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.05), rainM); d.userData = { x: HX1 + 0.6 + r() * 4.2, y: HY0 + 0.5 + r() * (HY1 - HY0 - 1), o: r() }; rainG.add(d); drops.push(d); } }
  const sunM = new THREE.MeshBasicMaterial({ color: '#FFC04A', toneMapped: false }); const sun = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 16), sunM); root.add(sun);
  const weather = { set(o = {}) { const c = o.cloud || 0; cloud.visible = c > 0.01; cloud.position.copy(P(HX1 + 3.2 + (o.cloudDx || 0), 25.5 + (o.cloudDy || 0), ZF + H + 7.5)); cloud.scale.setScalar(Math.max(0.01, backOut(c)));
      const rn = o.rain || 0; rainG.visible = rn > 0.01; rainM.opacity = 0.75 * clamp(rn); const top = ZF + H + 6, rng = H + 6; drops.forEach((d) => { const u = d.userData; const z = top - ((((o.t || 0) * 1.4 + u.o) % 1) * rng); d.position.copy(P(u.x + (o.cloudDx || 0) * 0.3, u.y, z)); });
      const s = o.sun || 0; sun.visible = s > 0.01; const a = Math.PI * (0.15 + 0.7 * (o.sunArc ?? 0.5)); sun.position.copy(P(HX1 + 5 + 7 * Math.cos(a) * 0.4, 25.5 - 9 * Math.cos(a), ZF + H + 3 + 6 * Math.sin(a))); sun.scale.setScalar(Math.max(0.01, backOut(s))); } };
  R(() => weather.set({}));

  // =============== ROOM WALL PAINTER (one canvas per room back wall)
  // o: { paint: 0..1 (settles from the top), kind: 'dist'|'emul'|'raw'|'damp'|'bath', dull, smudge, marks, clean, damp, over, dry, fresh, hi (orange frame), red, teal }
  const PAINT = { dist: '#E9E2D4', emul: '#EFD9BC', bath: '#DCE7EC', raw: '#C4B8A6' };
  function wallDraw(rm, o) { const key = ['paint', 'dull', 'smudge', 'marks', 'clean', 'damp', 'over', 'dry', 'fresh', 'hi', 'red', 'teal', 'sheen', 'tiles'].map((k) => Math.round((o[k] || 0) * 12)).join('|') + (o.kind || ''); if (key === rm.key) return; rm.key = key;
    const x = rm.cv.x, w = rm.cv.c.width, h = rm.cv.c.height; plasterDraw(x, w, h, '#C4B8A6', 7 + rm.w);
    const col = PAINT[o.kind] || PAINT.emul; const ph = h * clamp(o.paint || 0);
    if (ph > 0) { x.fillStyle = col; x.fillRect(0, 0, w, ph); if (o.kind === 'dist') { const r = rnd(4); for (let i = 0; i < w * ph / 60; i++) { x.fillStyle = i % 2 ? 'rgba(210,200,185,0.55)' : 'rgba(255,255,255,0.55)'; x.fillRect(r() * w, r() * ph, 2, 2); } }
      if (o.kind === 'emul' || o.kind === 'bath') { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, ph); }
      if (ph < h - 2) { x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, ph - 3, w, 6); } }
    if ((o.tiles || 0) > 0) { const th = h * 0.42; x.fillStyle = '#F4F4F2'; x.fillRect(0, h - th, w, th); x.strokeStyle = '#C9D2D8'; x.lineWidth = 4; const s = w / 7; for (let i = 0; i <= 7; i++) { x.beginPath(); x.moveTo(i * s, h - th); x.lineTo(i * s, h); x.stroke(); } for (let j = 0; j * s <= th; j++) { x.beginPath(); x.moveTo(0, h - th + j * s); x.lineTo(w, h - th + j * s); x.stroke(); } }
    if ((o.dull || 0) > 0) { const r = rnd(14); for (let i = 0; i < 22; i++) { x.fillStyle = `rgba(${i % 2 ? '150,140,125' : '175,165,150'},${0.5 * o.dull})`; x.beginPath(); x.ellipse(r() * w, r() * h * 0.9, 30 + r() * 60, 24 + r() * 50, r() * 3, 0, 7); x.fill(); } }
    if ((o.smudge || 0) > 0) { const sw = w * 0.7 * clamp(o.smudge); x.fillStyle = 'rgba(196,184,166,0.9)'; x.beginPath(); x.ellipse(w * 0.15 + sw / 2, h * 0.45, sw / 2, h * 0.06, -0.05, 0, 7); x.fill(); if (o.red > 0) { x.save(); x.globalAlpha = clamp(o.red); x.strokeStyle = RED; x.lineWidth = 7; x.stroke(); x.restore(); } }
    if ((o.marks || 0) > 0) { const k = clamp(o.marks) * (1 - clamp(o.clean || 0)); const r = rnd(31); const sx = w * 0.72, sy = h * 0.55; for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(80,60,45,${0.6 * k})`; x.beginPath(); x.ellipse(sx + (r() - 0.5) * 160, sy + (r() - 0.5) * 160, 8 + r() * 14, 6 + r() * 9, r() * 3, 0, 7); x.fill(); }
      if ((o.clean || 0) > 0.5) { x.save(); x.globalAlpha = clamp((o.clean - 0.5) * 2); x.strokeStyle = TEAL; x.lineWidth = 8; x.beginPath(); x.arc(sx, sy, 130, 0, 7); x.stroke(); x.restore(); } }
    if ((o.damp || 0) > 0) { const k = clamp(o.damp) * (1 - 0.85 * clamp(o.dry || 0)); const cx = w * 0.45, cy = h * 0.3; const g = x.createRadialGradient(cx, cy, 10, cx, cy, w * 0.36); g.addColorStop(0, `rgba(95,85,70,${0.8 * k})`); g.addColorStop(0.75, `rgba(120,105,85,${0.55 * k})`); g.addColorStop(1, 'rgba(120,105,85,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, w * 0.36, h * 0.24, 0, 0, 7); x.fill();
      x.strokeStyle = `rgba(110,90,60,${0.8 * k})`; x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; const rr = 1 + 0.08 * Math.sin(a * 7); const px = cx + Math.cos(a) * w * 0.33 * rr, py = cy + Math.sin(a) * h * 0.21 * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
    if ((o.over || 0) > 0) { x.save(); x.globalAlpha = 0.92 * clamp(o.over); x.fillStyle = col; x.beginPath(); x.ellipse(w * 0.45, h * 0.3, w * 0.4, h * 0.27, 0, 0, 7); x.fill(); x.restore(); }
    if ((o.fresh || 0) > 0) { x.fillStyle = col; x.fillRect(0, 0, w, h * clamp(o.fresh)); }
    if ((o.hi || 0) > 0) { x.save(); x.globalAlpha = clamp(o.hi); x.strokeStyle = ORANGE; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); x.restore(); }
    if ((o.teal || 0) > 0) { x.save(); x.globalAlpha = clamp(o.teal); x.strokeStyle = TEAL; x.lineWidth = 12; x.strokeRect(8, 8, w - 16, h - 16); x.restore(); }
    rm.cv.t.needsUpdate = true; }
  const walls = { list: roomWall, at: (k) => roomWall.find((r) => r.k === k).c,
    set(vals = {}) { roomWall.forEach((rm) => { const o = vals[rm.k] || { kind: 'raw' }; wallDraw(rm, o); const tr = clamp(o.see || 0); [rm.faceM, rm.sideM, rm.backM].forEach((m) => { m.opacity = 1 - 0.78 * tr; m.depthWrite = tr < 0.05; }); rm.faceM.emissive.set(TEAL); rm.faceM.emissiveIntensity = 0.18 * clamp(o.glow || 0); }); } };
  R(() => walls.set({}));
  // 3D bubbles on the store-room wall (damp, ch5)
  const bubM = std('#E9E2D4', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const bubbles = []; { const r = rnd(71); const rm = ROOMS[0];
    for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.16 + r() * 0.16, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), bubM); b.rotation.x = Math.PI / 2; const a = r() * 7, rr = Math.sqrt(r());
      b.position.copy(P(rm.x0 + (rm.x1 - rm.x0) * 0.45 + Math.cos(a) * rr * 1.7, HY1 - WT - 0.03, ZF + 0.09 + H * 0.7 + Math.sin(a) * rr * 1.4)); root.add(b); bubbles.push(b); } }
  const bubApi = { set(o = {}) { const k = clamp(o.a || 0); bubbles.forEach((b, i) => { const v = clamp(k * 1.5 - i * 0.03); b.visible = v > 0.01; b.scale.setScalar(Math.max(0.01, backOut(v))); }); bubM.emissiveIntensity = 0.35 * clamp(o.red || 0); } };
  R(() => bubApi.set({}));
  // water arrows behind the store-room wall: from four sources to the patch
  const PATCH = [ROOMS[0].x0 + (ROOMS[0].x1 - ROOMS[0].x0) * 0.45, HY1 - WT / 2, ZF + H * 0.7];
  function arrow(r) { const g = add(new THREE.Group()); const m = glowMat(WATER, 0.6); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), m); const headM = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 14), m); g.add(shaft, headM);
    return { g, m, set(a, b, k) { g.visible = k > 0.01; if (!g.visible) return; const A = P(...a), B = P(...b); const D = B.clone().sub(A); const L = D.length() * clamp(k); const dir = D.clone().normalize(); const end = A.clone().add(dir.clone().multiplyScalar(L));
      shaft.scale.set(1, Math.max(0.01, L - r * 5), 1); shaft.position.copy(A.clone().add(dir.clone().multiplyScalar((L - r * 5) / 2))); shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      headM.position.copy(end.clone().sub(dir.clone().multiplyScalar(r * 3))); headM.quaternion.copy(shaft.quaternion); } }; }
  const SRC = { pipe: [8.8, HY1 + 0.9, ZF + 6.8], terrace: [6.2, HY1 - 0.2, ZF + H + 0.9], ledge: [4.0 - 0.4, HY1 + 0.9, ZF + 5.6], ground: [6.6, HY1 + 0.5, ZF - 0.3] };
  // the pipe (behind the wall) and a back-wall ledge as small props
  const pipe = box(root, 8.65, 8.95, HY1 + 0.6, HY1 + 0.9, ZF + 0.1, ZF + H + 0.4, std('#8E9AAB', { roughness: 0.5 })); const bledge = box(root, 4.6, 7.6, HY1 + 0.01, HY1 + 0.7, ZF + 5.5, ZF + 5.75, std('#D6CCBE'));
  const arrows = Object.fromEntries(Object.keys(SRC).map((k) => [k, arrow(0.13)]));
  const sealM = glowMat(TEAL, 0.9); const seals = Object.fromEntries(Object.entries(SRC).map(([k, p]) => { const s = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 8, 30), sealM); s.position.copy(P(...p)); root.add(s); return [k, s]; }));
  const dampApi = { patch: PATCH, src: SRC, set(o = {}) { Object.entries(arrows).forEach(([k, a]) => { a.set(SRC[k], [PATCH[0], PATCH[1] + 0.3, PATCH[2]], clamp((o.arrows || {})[k] || 0)); const sealed = clamp(o.sealed || 0); a.m.color.set(sealed > 0.5 ? TEAL : WATER); a.m.emissive.set(sealed > 0.5 ? TEAL : WATER); });
      Object.entries(seals).forEach(([k, s]) => { const v = clamp((o.seal || {})[k] || 0); s.visible = v > 0.01; s.scale.setScalar(Math.max(0.01, backOut(v))); s.lookAt(s.position.clone().add(new THREE.Vector3(0, 0, 1))); }); } };
  R(() => dampApi.set({}));

  // =============== BOARDS (ch4–ch6)
  // calendar strip: 12 blank cells; a dry stretch shaded teal, a rainy stretch greyed with small cloud marks (no month names, no dates)
  const calendar = board(27.2, 12.6, 8.4, 4.8, 0.9, (x, w, h, k = 0) => { head(x, w, 'WHEN TO PAINT'); const cw = (w - 80) / 12; for (let i = 0; i < 12; i++) { const X = 40 + i * cw, Y = 150; const rainy = i >= 5 && i <= 8, dry = i >= 1 && i <= 4;
      x.fillStyle = rainy ? 'rgba(120,130,145,0.55)' : dry && k > 0 ? `rgba(43,179,168,${0.55 * clamp(k)})` : '#EDE6DA'; x.fillRect(X + 4, Y, cw - 8, h - Y - 110); x.strokeStyle = '#C9C0B3'; x.lineWidth = 3; x.strokeRect(X + 4, Y, cw - 8, h - Y - 110);
      if (rainy) { x.fillStyle = '#5E6B7D'; x.beginPath(); x.arc(X + cw / 2 - 10, Y + 70, 16, 0, 7); x.arc(X + cw / 2 + 10, Y + 66, 20, 0, 7); x.fill(); x.strokeStyle = '#5E6B7D'; x.lineWidth = 4; for (let d = 0; d < 3; d++) { x.beginPath(); x.moveTo(X + cw / 2 - 14 + d * 14, Y + 100); x.lineTo(X + cw / 2 - 20 + d * 14, Y + 124); x.stroke(); } } }
    x.textAlign = 'center'; inter(x, 44); x.fillStyle = '#1F7F77'; x.fillText('DRY', 40 + 2.5 * cw + cw / 2, h - 58); x.fillStyle = '#5E6B7D'; x.fillText('RAINS', 40 + 6.5 * cw + cw / 2, h - 58); }, Math.PI / 2);
  calendar.redraw('c0', 0);
  const QL = ['paint type', 'primer', 'number of coats'];
  const quoteC = board(27.2, 35.0, 6.4, 5.0, 0.9, (x, w, h, n = 0) => { head(x, w, 'WRITTEN IN THE QUOTE'); QL.forEach((s, i) => { const y = 200 + i * 100; tickAt(x, 46, y, clamp(n - i)); x.fillStyle = '#1B2A3C'; corm(x, 56); x.textAlign = 'left'; x.fillText(s, 120, y + 2);
      x.fillStyle = '#D9D0C3'; x.beginPath(); x.roundRect(120 + x.measureText(s).width + 20, y - 14, Math.max(40, w - (160 + x.measureText(s).width + 20)), 30, 10); x.fill(); }); }, Math.PI / 2);
  quoteC.redraw('q0', 0);
  const plasterCard = board(12.8, 14.2, 6.4, 3.6, 0.8, (x, w, h, k = 0) => { head(x, w, 'NEW PLASTER'); x.fillStyle = '#1B2A3C'; corm(x, 64); x.textAlign = 'center'; x.fillText('ask before the final coat', w / 2, 230);
    x.fillStyle = '#D9D0C3'; [0, 1, 2, 3, 4, 5, 6].forEach((i) => { x.fillRect(70 + i * ((w - 140) / 7) + 6, 290, (w - 140) / 7 - 12, 60); }); });
  plasterCard.redraw('p0', 0);
  const CHECK = ['layers first', 'distemper: low-touch', 'emulsion: rooms in use', 'exterior paint outside', 'fix damp before paint'];
  const checklist = board(16.8, 9.5, 7.8, 6.2, 0.7, (x, w, h, n = 0) => { head(x, w, 'BEFORE YOU PAINT'); CHECK.forEach((s, i) => { const y = 200 + i * 92; tickAt(x, 50, y, clamp(n - i)); x.fillStyle = clamp(n - i) > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 56); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });
  checklist.redraw('k0', 0);

  const cams = {
    wide: { s: 15.5, yaw: -0.4, pitch: 1.02, tx: 1060, ty: 600, fx: 15, fy: 20, fz: 1.5 },
    stack: { s: 62, yaw: -0.5, pitch: 1.16, tx: 1150, ty: 600, fx: 9.5, fy: 8.5, fz: 1.6 },
    stackB: { s: 60, yaw: -0.35, pitch: 1.14, tx: 1100, ty: 600, fx: 12.8, fy: 9, fz: 1.6 },
    quotes: { s: 56, yaw: -0.12, pitch: 1.18, tx: 1120, ty: 560, fx: 13, fy: 7.6, fz: 3.6 },
    house: { s: 30, yaw: -0.18, pitch: 1.12, tx: 1100, ty: 600, fx: 13.5, fy: 25, fz: 4 },
    store: { s: 62, yaw: 0.02, pitch: 1.22, tx: 1060, ty: 560, fx: 6.9, fy: 28, fz: 3.4 },
    child: { s: 62, yaw: -0.02, pitch: 1.22, tx: 1060, ty: 560, fx: 13, fy: 28, fz: 3.4 },
    bath: { s: 62, yaw: -0.05, pitch: 1.22, tx: 1060, ty: 560, fx: 19.7, fy: 28, fz: 3.4 },
    tins: { s: 62, yaw: -0.2, pitch: 1.15, tx: 1000, ty: 620, fx: 21.8, fy: 5.6, fz: 1.0 },
    dial: { s: 60, yaw: -0.15, pitch: 1.2, tx: 1150, ty: 540, fx: 6.2, fy: 7.6, fz: 3.2 },
    test: { s: 66, yaw: -0.1, pitch: 1.22, tx: 1150, ty: 560, fx: 15.2, fy: 10.2, fz: 2.4 },
    ext: { s: 34, yaw: -1.3, pitch: 1.14, tx: 1120, ty: 600, fx: 23, fy: 25.5, fz: 5 },
    extClose: { s: 74, yaw: -1.3, pitch: 1.2, tx: 1150, ty: 560, fx: 23, fy: 30.2, fz: 4.4 },
    board: { s: 66, yaw: -0.08, pitch: 1.2, tx: 1200, ty: 520, fx: 13.5, fy: 9.5, fz: 3.2 } };

  const F = { root, W, stackA, stackB, lamp: lampApi, quoteA, quoteB, tins, dial: dialApi, sb: sbApi, cloth: clothApi, walls, roof: roofApi, ext: extApi, roller: rollerApi, spots: spotsApi, weather, bubbles: bubApi, damp: dampApi,
    calendar, quoteC, plasterCard, checklist, cams, at: { ZT, ZF, H, HX0, HX1, HY0, HY1, WT, ROOMS, LH }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
