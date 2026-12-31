// Y27 leads kit (Dealer Desk): the props for "How to generate real estate leads", used together with kit/agent.js (houses, desk, locality patch, client ring).
// - pins: map pins (cone + ball, no faces) with a teal / orange / dark state, placed over the houses and at new spots on the plot
// - arcs: orange referral TUBES that arc from one point to another (draw on with p), a small "thank you" slab that rides back along each arc
// - shop + trio: a small shop kiosk block and three plain cubes (advocate · engineer · contractor) as referral sources
// - content: a standing local-content board with four generic channel slabs (short video · business profile · community group · printed sheet: plain
//   drawn shapes, no logos) and one orange "one local idea" slab that splits into four copies which slide onto the channel slabs
// - cal: a follow-up calendar block (plinth + back panel) with five date cubes that flip forward (day face → orange "next step" face)
// - tracker: a tracker board with six column chips, blank rows that slide in, a weekly sweep bar, a "source" column highlight, a small 3D padlock
// - loop: a soft orange ground loop around the desk joining the four stations
// - cards: a pool of floating 3D slabs with painted faces (bubbles, list sheets, "guaranteed!" / "confirm first" …) + face(...) painter
// No names, no numbers, no platform names or logos. Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like khata.js / agent.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Flicker rule: no two surfaces share a plane — faces sit ≥ 0.05 ft proud of their bodies and use polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { navyOn } from './navy.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#1FA39A', RED = '#D93A2B';
const SLAB = navyOn() ? '#132B4D' : '#4A200C';
const CREAM = '#F4E6D4', SAND = '#E8C9A0', INKD = '#3A2A20';

function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }
const tex = (w, h, draw) => { const l = liveTex(w, h); l.paint('x', draw); return l.tex; };

// ---------- generic drawn channel icons (no logos): kind 0 short video, 1 business profile, 2 community group, 3 printed sheet
export function channelIcon(x, cx, cy, s, kind, col = INKD) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = col; x.strokeStyle = col; x.lineWidth = 10; x.lineJoin = 'round'; x.lineCap = 'round';
  if (kind === 0) { x.beginPath(); x.roundRect(-80, -55, 160, 110, 22); x.stroke(); x.beginPath(); x.moveTo(-22, -30); x.lineTo(34, 0); x.lineTo(-22, 30); x.closePath(); x.fill(); }
  if (kind === 1) { x.beginPath(); x.moveTo(-80, -20); x.lineTo(-64, -60); x.lineTo(64, -60); x.lineTo(80, -20); x.closePath(); x.stroke(); x.beginPath(); x.rect(-66, -20, 132, 80); x.stroke(); x.fillRect(-16, 14, 32, 46); }
  if (kind === 2) { [[-46, -10], [40, -24], [0, 34]].forEach(([dx, dy], i) => { x.beginPath(); x.roundRect(dx - 46, dy - 28, 92, 56, 22); if (i === 1) x.fill(); else x.stroke(); }); }
  if (kind === 3) { x.beginPath(); x.moveTo(-50, -70); x.lineTo(24, -70); x.lineTo(54, -40); x.lineTo(54, 70); x.lineTo(-50, 70); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(24, -70); x.lineTo(24, -40); x.lineTo(54, -40); x.stroke();
    x.lineWidth = 8; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(-30, -18 + i * 24); x.lineTo(i === 3 ? 6 : 34, -18 + i * 24); x.stroke(); } }
  x.restore(); }
export const CHANNELS = ['short video', 'business profile', 'community group', 'printed sheet'];

// ---------- card face painter (512×512, warm constants → navy remap)
export function face(x, w, h, { kicker = '', title = '', sub = '', accent = ORANGE, kind = 'text', strike = 0, icon = -1, size = 92 }) {
  x.fillStyle = 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'bubble') { x.fillStyle = CREAM; x.beginPath(); x.roundRect(60, 90, w - 120, 230, 40); x.fill(); x.beginPath(); x.moveTo(120, 310); x.lineTo(110, 380); x.lineTo(190, 316); x.fill();
    x.fillStyle = '#B9AA98'; [0, 1, 2].forEach((i) => { x.beginPath(); x.roundRect(100, 140 + i * 56, i === 2 ? 180 : 312, 24, 12); x.fill(); }); }
  if (kind === 'list') { for (let k = 0; k < 3; k++) { x.fillStyle = k === 2 ? CREAM : '#D9CDBE'; x.save(); x.translate(w / 2 + (k - 1) * 14, 220 - (k - 1) * 12); x.rotate((k - 1) * 0.06); x.fillRect(-140, -120, 280, 240); x.restore(); }
    x.fillStyle = '#B9AA98'; for (let i = 0; i < 6; i++) x.fillRect(w / 2 - 100, 140 + i * 30, i % 2 ? 150 : 200, 12); }
  if (kind === 'icon') { channelIcon(x, w / 2, 200, 1.25, icon, '#FFFFFF'); }
  if (kicker) { x.fillStyle = '#FFB37E'; x.font = '800 40px Inter, Arial'; x.letterSpacing = '4px'; x.fillText(kicker.toUpperCase(), w / 2, kind === 'text' ? 110 : 420); x.letterSpacing = '0px'; }
  if (title) { x.fillStyle = '#fff'; x.font = `700 ${size}px Cormorant, Georgia`; const L = title.split('\n'); const y0 = kind === 'text' ? (kicker ? 255 : 230) : 440; L.forEach((s, i) => x.fillText(s, w / 2, y0 + i * size * 1.05 - (L.length - 1) * size * 0.52)); }
  if (sub) { x.fillStyle = accent; x.beginPath(); x.roundRect(60, h - 120, w - 120, 76, 38); x.fill(); x.fillStyle = '#fff'; x.font = '800 36px Inter, Arial'; x.fillText(sub, w / 2, h - 81); }
  if (strike > 0) { x.strokeStyle = RED; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(50, h / 2 + 40); x.lineTo(50 + (w - 100) * strike, h / 2 + 40 - 80 * strike); x.stroke(); }
}

export function buildLeads(W, opts = {}) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const slabM = std(SLAB, { roughness: 0.45, metalness: 0.1 });
  const toPlan = (obj, v) => { obj.updateMatrixWorld(true); const p = v.clone(); obj.localToWorld(p); root.updateMatrixWorld(true); root.worldToLocal(p); return [+p.x.toFixed(2), +(-p.z).toFixed(2), +p.y.toFixed(2)]; };

  // ---- pins
  function makePin(s = 1) { const g = add(new THREE.Group()); const m = std('#8C6A52', { roughness: 0.45, emissive: new THREE.Color('#000000') });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.55 * s, 2.0 * s, 18), m); cone.rotation.x = Math.PI; cone.position.y = 1.0 * s; cone.castShadow = true; g.add(cone);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.95 * s, 22, 16), m); ball.position.y = 2.35 * s; ball.castShadow = true; g.add(ball);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.38 * s, 14, 10), std('#FFF4E6')); dot.position.set(0, 2.35 * s, 0.7 * s); g.add(dot);
    const ringM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.1 * s, 1.45 * s, 40), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; g.add(ring);
    let base = [0, 0, 0];
    const o = { at: (dz = 2.4) => [base[0], base[1], base[2] + dz * s], place(x, y, z) { base = [x, y, z]; g.position.copy(P(x, y, z)); return o; },
      set(p, state = 'idle', pulse = -1) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = backOut(p); g.scale.setScalar(Math.max(0.001, Math.min(1.15, k)));
        const c = { idle: '#8C6A52', teal: TEAL, orange: ORANGE, dark: '#3C3734', new: '#C98A5A' }[state] || state; m.color.set(c); m.emissive.set(state === 'dark' || state === 'idle' ? '#000000' : c); m.emissiveIntensity = state === 'dark' || state === 'idle' ? 0 : 0.35;
        ring.visible = pulse >= 0; if (pulse >= 0) { const u = pulse % 1; ringM.color.set(state === 'teal' ? TEAL : ORANGE); ringM.opacity = 0.85 * (1 - u); ring.scale.setScalar(1 + 2.2 * u); } } };
    resets.push(() => { g.visible = false; }); return o; }
  const pins = { A: makePin().place(7, 29, 8.7), B: makePin().place(23, 29, 8.7), N3: makePin(0.8).place(2.6, 19.5, 0) };

  // ---- referral sources: a small shop kiosk (left front) + three plain cubes (advocate · engineer · contractor)
  const shopG = add(new THREE.Group()); shopG.position.copy(P(3.6, 6.2, 0));
  { const bodyM = std('#F1DCC0', { roughness: 0.8 }), awnM = std(ORANGE, { roughness: 0.6 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(4, 3.4, 3), bodyM); b.position.y = 1.7; b.castShadow = b.receiveShadow = true; shopG.add(b);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.3, 3.4), std('#B5714A')); roof.position.y = 3.55; roof.castShadow = true; shopG.add(roof);
    const awn = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 1.3), awnM); awn.position.set(0, 2.75, 2.0); awn.rotation.x = 0.32; awn.castShadow = true; shopG.add(awn);
    const op = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 0.1), std('#5A3A26')); op.position.set(0, 1.55, 1.53); shopG.add(op);
    const ctr = new THREE.Mesh(new THREE.BoxGeometry(3, 0.25, 0.5), std('#B5714A')); ctr.position.set(0, 0.95, 1.75); shopG.add(ctr); }
  const shop = { top: [3.6, 6.2, 4.2], set(p) { p = clamp(p); shopG.visible = p > 0.01; shopG.scale.setScalar(Math.max(0.001, backOut(p))); } };
  resets.push(() => shop.set(0));
  const trioTex = ['advocate', 'engineer', 'contractor'].map((s) => tex(256, 256, (x) => { x.fillStyle = '#F4E6D4'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#C9B7A2'; x.lineWidth = 10; x.strokeRect(8, 8, 240, 240); x.fillStyle = INKD; x.font = '800 34px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 128, 128); }));
  const trio = [0, 1, 2].map((i) => { const g = add(new THREE.Group()); g.position.copy(P(8.2 + i * 2.5, 3.2 + (i % 2) * 0.8, 0));
    const c = new THREE.Mesh(new RoundedBoxGeometry(2, 2, 2, 3, 0.18), std('#E7D2B8', { roughness: 0.7 })); c.position.y = 1; c.castShadow = c.receiveShadow = true; g.add(c);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial(decal({ map: trioTex[i], roughness: 0.8 }))); f.position.set(0, 1, 1.06); g.add(f); g.rotation.y = 0.25; return g; });
  const trioObj = { top: (i) => [8.2 + i * 2.5, 3.2 + (i % 2) * 0.8, 2.3], set(p) { p = clamp(p); trio.forEach((g, i) => { const k = backOut(prog(p, i * 0.15, i * 0.15 + 0.55)); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k)); }); } };
  resets.push(() => trioObj.set(0));

  // ---- referral arcs: orange tubes (draw on with p) + a "thank you" slab riding back from the end to the start
  const thanksTex = tex(256, 160, (x) => { x.fillStyle = CREAM; x.beginPath(); x.roundRect(4, 4, 248, 152, 24); x.fill(); x.fillStyle = ORANGE; x.font = '700 52px Cormorant, Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('thank you', 128, 82); });
  function makeArc(a, b, hgt = 9, color = ORANGE) {
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(a[2], b[2]) + hgt];
    const curve = new THREE.QuadraticBezierCurve3(P(...a), P(...mid), P(...b)); const SEG = 80, RAD = 10;
    const geo = new THREE.TubeGeometry(curve, SEG, 0.3, RAD, false); const m = new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.45 });
    const tube = add(new THREE.Mesh(geo, m)); tube.castShadow = true;
    const head = add(new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), m));
    const tg = add(new THREE.Group()); const ts = new THREE.Mesh(new RoundedBoxGeometry(2.4, 1.5, 0.16, 3, 0.06), std('#E9D8C2', { roughness: 0.6 })); ts.castShadow = true; tg.add(ts);
    const tf = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.42), new THREE.MeshBasicMaterial(decal({ map: thanksTex, toneMapped: false }))); tf.position.z = 0.09; tg.add(tf); tg.rotation.y = 0.4;
    const o = { at: (u) => { const v = curve.getPoint(clamp(u)); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; },
      set(p, thanks = 0, a2 = 1) { p = clamp(p); const n = Math.floor(p * SEG); tube.visible = n > 0 && a2 > 0.01; geo.setDrawRange(0, n * RAD * 6); m.opacity = a2; m.transparent = a2 < 1;
        head.visible = p > 0.01 && p < 0.999; if (head.visible) head.position.copy(curve.getPoint(p));
        thanks = clamp(thanks); tg.visible = thanks > 0.01 && thanks < 0.99; if (tg.visible) { tg.position.copy(curve.getPoint(1 - ease(thanks))).add(new THREE.Vector3(0, 1.1, 0)); tg.scale.setScalar(1.35 * Math.min(1, Math.sin(Math.PI * thanks) * 3)); } } };
    resets.push(() => o.set(0)); return o; }
  const DESK = [15, 15.6, 4.8];   // the agent desk's screen top (agent.js desk at plan (15, 15))
  const arcs = { A1: makeArc(pins.A.at(2.0), pins.B.at(2.0), 6), S1: makeArc(shop.top, DESK, 5), T1: makeArc(trioObj.top(1), DESK, 5), N3: makeArc(pins.N3.at(1.6), DESK, 4) };

  // ---- local-content board (left): frame + backing, four channel slabs, centre idea slab, four orange copies
  const CB = { x: 5.4, y: 13.5, rot: 0.45, w: 10.6, h: 6.6, lift: 1.3 };   // the board's centre slightly left of the desk; IDV = idea slab height on the board
  const cG = add(new THREE.Group()); cG.position.copy(P(CB.x, CB.y, 0)); cG.rotation.y = CB.rot;
  [-4, 4].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, CB.lift + 0.6, 1.3), std('#6B4A34')); leg.position.set(dx, (CB.lift + 0.6) / 2, 0.15); leg.castShadow = true; cG.add(leg); });
  const cRise = new THREE.Group(); cG.add(cRise); const cTilt = new THREE.Group(); cTilt.position.y = CB.lift; cTilt.rotation.x = -0.12; cRise.add(cTilt);
  { const back = new THREE.Mesh(new RoundedBoxGeometry(CB.w, CB.h, 0.3, 4, 0.12), std('#D6C8B6', { roughness: 0.8 })); back.position.set(0, CB.h / 2, -0.15); back.castShadow = back.receiveShadow = true; cTilt.add(back);
    const hdr = new THREE.Mesh(new THREE.PlaneGeometry(CB.w - 0.5, 0.9), new THREE.MeshStandardMaterial(decal({ roughness: 0.8, map: tex(1024, 110, (x) => { x.fillStyle = '#4C4A47'; x.beginPath(); x.roundRect(0, 0, 1024, 110, 20); x.fill(); x.fillStyle = '#fff'; x.font = '800 54px Inter, Arial'; x.letterSpacing = '8px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LOCAL CONTENT', 512, 58); }) })));
    hdr.position.set(0, CB.h - 0.6, 0.02); cTilt.add(hdr); }
  const chanTex = CHANNELS.map((s, i) => tex(384, 384, (x) => { x.fillStyle = CREAM; x.beginPath(); x.roundRect(0, 0, 384, 384, 26); x.fill(); channelIcon(x, 192, 120, 0.95, i); x.fillStyle = INKD; x.font = '800 44px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; s.split(' ').forEach((q, j) => x.fillText(q, 192, 262 + j * 50)); }));
  const SL = [[-3.9, 1.5], [-1.3, 1.5], [1.3, 1.5], [3.9, 1.5]], IDV = 4.3;   // channel slot centres (u, v) in one row; the idea slab sits above them
  const chans = SL.map(([u, v], i) => { const g = new THREE.Group(); g.position.set(u, v, 0.05); cTilt.add(g);
    const s = new THREE.Mesh(new RoundedBoxGeometry(2.45, 2.45, 0.2, 3, 0.07), std('#B9A48C', { roughness: 0.7, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 })); s.position.z = 0.1; s.castShadow = true; g.add(s);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 2.35), new THREE.MeshBasicMaterial(decal({ map: chanTex[i], toneMapped: false, transparent: true }))); f.position.z = 0.26; g.add(f); return { g, m: s.material, f }; });
  const ideaTex = tex(512, 320, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(0, 0, 512, 320, 30); x.fill(); x.fillStyle = '#fff'; x.font = '800 36px Inter, Arial'; x.letterSpacing = '5px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('THIS WEEK', 256, 92); x.letterSpacing = '0px'; x.font = '700 84px Cormorant, Georgia'; x.fillText('one local idea', 256, 200); });
  const chipTex = tex(256, 96, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.roundRect(0, 0, 256, 96, 48); x.fill(); x.fillStyle = '#fff'; x.font = '800 38px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('\u2713 idea', 128, 50); });
  const mkSlab = (w, h, map, parent, d = 0.22) => { const g = new THREE.Group(); parent.add(g); const s = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(0.08, d / 2.2)), std('#B83A06', { roughness: 0.5 })); s.castShadow = true; g.add(s);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.97, h * 0.95), new THREE.MeshBasicMaterial(decal({ map, toneMapped: false, transparent: true }))); f.position.z = d / 2 + 0.03; g.add(f); return g; };
  const idea = mkSlab(3.6, 2.25, ideaTex, cTilt); idea.position.set(0, IDV, 0.5);
  const copies = SL.map(() => mkSlab(1.5, 0.56, chipTex, cTilt, 0.16));
  const content = { top: () => toPlan(cTilt, new THREE.Vector3(0, CB.h + 0.3, 0)), slot: (i) => toPlan(cTilt, new THREE.Vector3(SL[i][0], SL[i][1], 0.5)), ideaAt: () => toPlan(cTilt, new THREE.Vector3(0, IDV, 0.8)),
    // p: board rises; chans: 0..4 channel slabs shown (fractional = growing); ideaP: centre idea in; split: 0..1 copies travel to the slots; lit: highlight slot i; collapse: 4 → 1 (mistake beat)
    set(p, { chans: nc = 4, ideaP = 0, split = 0, lit = -1, collapse = 0, dim = 0 } = {}) { p = clamp(p); cG.visible = p > 0.01; if (!cG.visible) return; const k = backOut(p);
      cRise.position.y = -CB.h * 1.1 * (1 - Math.min(1, k)); cRise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k));
      chans.forEach(({ g, m }, i) => { let s = backOut(clamp(nc - i)); const cl = clamp(collapse); const keep = i === 0;
        const e = ease(cl); s *= keep ? 1 + 0.25 * e : 1 - e; g.position.set(SL[i][0] * (1 - e), SL[i][1], 0.05 + (keep ? 0.3 * e : 0));
        g.visible = s > 0.01; g.scale.setScalar(Math.max(0.001, s)); const on = i === lit ? 1 : 0; m.emissiveIntensity = 0.5 * on; m.color.set(on ? '#F08A50' : dim > 0.5 ? '#6E6A66' : '#B9A48C'); });
      const ia = clamp(ideaP) * (1 - prog(split, 0.6, 1)); idea.visible = ia > 0.01; idea.scale.setScalar(Math.max(0.001, backOut(ia)));
      copies.forEach((c, i) => { const u = ease(prog(split, i * 0.12, i * 0.12 + 0.55)); c.visible = split > 0.01 && u > 0.01; if (!c.visible) return; const [su, sv] = SL[i];
        const ce = ease(clamp(collapse)); c.position.set(su * u * (1 - ce), IDV + (sv - 1.02 - IDV) * u, 0.75 + (0.5 - 0.75) * u + (i === 0 ? 0.3 * ce : 0)); c.scale.setScalar(Math.max(0.001, (0.6 + 0.4 * u) * (i === 0 ? 1 + 0.25 * ce : 1 - ce))); c.visible = c.visible && (i === 0 || ce < 0.99); }); } };
  resets.push(() => { cG.visible = false; });

  // ---- follow-up calendar (front right): plinth + back panel + five date cubes that flip forward
  const CAL = { x: 21.6, y: 5.4, rot: 0.45 };
  const calG = add(new THREE.Group()); calG.position.copy(P(CAL.x, CAL.y, 0)); calG.rotation.y = CAL.rot; const calRise = new THREE.Group(); calG.add(calRise);
  { const pl = new THREE.Mesh(new RoundedBoxGeometry(8.6, 1.2, 3.2, 4, 0.2), std('#1C6E68', { roughness: 0.6 })); pl.position.y = 0.6; pl.castShadow = pl.receiveShadow = true; calRise.add(pl);
    const bp = new THREE.Mesh(new RoundedBoxGeometry(8.6, 3.6, 0.3, 4, 0.12), std('#E9DCCB', { roughness: 0.8 })); bp.position.set(0, 2.9, -1.35); bp.castShadow = true; calRise.add(bp);
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.0), new THREE.MeshStandardMaterial(decal({ roughness: 0.8, map: tex(1024, 140, (x) => { x.fillStyle = '#1C6E68'; x.beginPath(); x.roundRect(0, 0, 1024, 140, 22); x.fill(); x.fillStyle = '#fff'; x.font = '800 62px Inter, Arial'; x.letterSpacing = '10px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FOLLOW-UP', 512, 74); }) })));
    bf.position.set(0, 4.0, -1.18); calRise.add(bf);
    [-3.6, 3.6].forEach((dx) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.9, 12), std('#5A5550', { metalness: 0.4, roughness: 0.4 })); r.position.set(dx, 4.85, -1.35); calRise.add(r); }); }
  const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const dayTex = DAYS.map((d) => tex(256, 256, (x) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#4C4A47'; x.fillRect(0, 0, 256, 70); x.fillStyle = '#fff'; x.font = '800 44px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(d, 128, 38);
    x.fillStyle = '#D9CDBE'; x.beginPath(); x.roundRect(40, 110, 176, 22, 11); x.fill(); x.beginPath(); x.roundRect(40, 160, 120, 22, 11); x.fill(); }));
  const nextTex = tex(256, 256, (x) => { x.fillStyle = ORANGE; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff'; x.font = '800 34px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NEXT STEP', 128, 58);
    x.strokeStyle = '#fff'; x.lineWidth = 18; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(78, 150); x.lineTo(114, 186); x.lineTo(180, 116); x.stroke(); });
  const sideM = std('#E9DCCB', { roughness: 0.8 });
  const cubes = DAYS.map((d, i) => { const g = new THREE.Group(); g.position.set(-3.2 + i * 1.6, 1.2 + 0.72, 0.3); calRise.add(g);
    const frontM = new THREE.MeshStandardMaterial({ map: dayTex[i], roughness: 0.7, emissive: new THREE.Color('#000000') }), topM = new THREE.MeshStandardMaterial({ map: nextTex, roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    const c = new THREE.Mesh(new RoundedBoxGeometry(1.44, 1.44, 1.44, 3, 0.1), [sideM, sideM, sideM, topM, frontM, sideM]); c.castShadow = true; g.add(c); return { g, c, topM }; });
  const cal = { top: () => toPlan(calRise, new THREE.Vector3(0, 5.4, -1.3)), cube: (i) => toPlan(calRise, new THREE.Vector3(-3.2 + i * 1.6, 1.92, 1.1)),
    // flips: array of 0..1 per cube (rotate forward to show the orange NEXT STEP face); lit: glow strength on flipped cubes
    set(p, flips = [], lit = 1) { p = clamp(p); calG.visible = p > 0.01; if (!calG.visible) return; const k = backOut(p); calRise.position.y = -2 * (1 - Math.min(1, k)); calRise.scale.set(1, Math.max(0.001, 0.3 + 0.7 * Math.min(1, k)), 1);
      cubes.forEach(({ g, c, topM }, i) => { const f = ease(flips[i] || 0); g.rotation.x = -f * Math.PI / 2; g.position.y = 1.92 + 0.6 * Math.sin(Math.PI * f); topM.emissiveIntensity = 0.35 * f * clamp(lit); }); } };
  resets.push(() => { calG.visible = false; });

  // ---- tracker board (right, between the calendar and house B): six column chips, rows slide in, sweep bar, source highlight, padlock
  const TR = { x: 24.2, y: 17, rot: 0.45, w: 9.6, h: 7.4, lift: 1.4 };
  const tG = add(new THREE.Group()); tG.position.copy(P(TR.x, TR.y, 0)); tG.rotation.y = TR.rot;
  [-4.1, 4.1].forEach((dx) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, TR.lift + 0.6, 1.3), std('#6B4A34')); leg.position.set(dx, (TR.lift + 0.6) / 2, 0.15); leg.castShadow = true; tG.add(leg); });
  const tRise = new THREE.Group(); tG.add(tRise); const tTilt = new THREE.Group(); tTilt.position.y = TR.lift; tTilt.rotation.x = -0.1; tRise.add(tTilt);
  const COLS = ['want', 'area', 'budget range', 'source', 'last contact', 'next step'];
  { const back = new THREE.Mesh(new RoundedBoxGeometry(TR.w, TR.h, 0.3, 4, 0.12), std('#CDBBA5', { roughness: 0.75 })); back.position.set(0, TR.h / 2, -0.15); back.castShadow = back.receiveShadow = true; tTilt.add(back);
    const hdr = new THREE.Mesh(new THREE.PlaneGeometry(TR.w - 0.4, 1.6), new THREE.MeshBasicMaterial(decal({ toneMapped: false, map: tex(1536, 260, (x) => {
      x.fillStyle = '#F4E6D4'; x.beginPath(); x.roundRect(0, 0, 1536, 260, 24); x.fill(); x.fillStyle = '#4C4A47'; x.font = '800 50px Inter, Arial'; x.letterSpacing = '8px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TRACKER', 768, 60); x.letterSpacing = '0px';
      COLS.forEach((s, i) => { const cx = 128 + i * 256; x.fillStyle = i === 3 ? '#F7D2BC' : '#E2D3C0'; x.beginPath(); x.roundRect(cx - 120, 120, 240, 110, 18); x.fill(); x.fillStyle = INKD; x.font = '800 40px Inter, Arial'; const L = s.split(' '); L.forEach((q, j) => x.fillText(q, cx, 175 + (j - (L.length - 1) / 2) * 42)); }); }) })));
    hdr.position.set(0, TR.h - 0.95, 0.03); tTilt.add(hdr); }
  const rowTex = tex(1536, 160, (x) => { x.fillStyle = '#FBF6EE'; x.beginPath(); x.roundRect(0, 0, 1536, 160, 20); x.fill(); for (let i = 0; i < 6; i++) { const cx = 128 + i * 256; x.fillStyle = '#C9BBA8'; x.beginPath(); x.roundRect(cx - 95, 66, i % 2 ? 150 : 190, 28, 14); x.fill(); if (i) { x.fillStyle = '#E2D6C6'; x.fillRect(cx - 128, 20, 4, 120); } } });
  const NR = 5, RH = 0.95, RY0 = TR.h - 2.3;
  const rows = Array.from({ length: NR }, (_, i) => { const g = new THREE.Group(); tTilt.add(g); const s = new THREE.Mesh(new RoundedBoxGeometry(TR.w - 0.4, RH - 0.14, 0.12, 2, 0.04), std('#E9DCCB')); s.position.z = 0.06; g.add(s);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(TR.w - 0.46, RH - 0.18), new THREE.MeshBasicMaterial(decal({ map: rowTex, toneMapped: false }))); f.position.z = 0.15; g.add(f); return g; });
  const hiM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }));
  const colW = (TR.w - 0.4) / 6; const hi = new THREE.Mesh(new THREE.PlaneGeometry(colW * 0.98, TR.h - 0.5), hiM); hi.position.set(-(TR.w - 0.4) / 2 + colW * 3.5, (TR.h - 0.5) / 2 + 0.1, 0.3); tTilt.add(hi);
  const sweep = new THREE.Mesh(new RoundedBoxGeometry(TR.w + 0.3, 0.14, 0.2, 2, 0.05), new THREE.MeshStandardMaterial({ color: TEAL, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.8 })); tTilt.add(sweep);
  const lockG = new THREE.Group(); tTilt.add(lockG);
  { const lm = std('#C9A060', { metalness: 0.6, roughness: 0.35 }); const body = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.85, 0.4, 3, 0.1), lm); body.castShadow = true; lockG.add(body);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 10, 24, Math.PI), std('#8E8A86', { metalness: 0.7, roughness: 0.3 })); sh.position.y = 0.42; lockG.add(sh);
    const kh = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 12), std('#3A2A20')); kh.rotation.x = Math.PI / 2; kh.position.set(0, -0.05, 0.22); lockG.add(kh); }
  const tracker = { top: () => toPlan(tTilt, new THREE.Vector3(0, TR.h + 0.3, 0)), col: (i, r = 0) => toPlan(tTilt, new THREE.Vector3(-(TR.w - 0.4) / 2 + colW * (i + 0.5), TR.h - 1.25 - r * RH, 0.3)),
    row: (i) => toPlan(tTilt, new THREE.Vector3(0, RY0 - i * RH, 0.3)), lockAt: () => toPlan(tTilt, new THREE.Vector3(TR.w / 2 - 0.2, 0.7, 0.5)),
    // p: board rises; rows: 0..5 rows slid in; sweep: 0..1 bar position (−1 hidden); hiA: source highlight alpha; lock: 0..1 padlock settles
    set(p, { rows: nr = 0, sweep: sw = -1, hiA = 0, lock = 0 } = {}) { p = clamp(p); tG.visible = p > 0.01; if (!tG.visible) return; const k = backOut(p);
      tRise.position.y = -TR.h * 1.1 * (1 - Math.min(1, k)); tRise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k));
      rows.forEach((g, i) => { const u = ease(clamp(nr - i)); g.visible = u > 0.01; g.position.set((1 - u) * (TR.w + 2), RY0 - i * RH, 0); });
      sweep.visible = sw >= 0; if (sw >= 0) sweep.position.set(0, RY0 + 0.45 - clamp(sw) * (NR * RH), 0.32);
      hi.visible = hiA > 0.01; hiM.opacity = 0.32 * clamp(hiA);
      const l = clamp(lock); lockG.visible = l > 0.01; lockG.position.set(TR.w / 2 - 0.7, 0.75 + (1 - backOut(l)) * 2.5, 0.42); lockG.rotation.z = (1 - l) * 0.5; } };
  resets.push(() => { tG.visible = false; });

  // ---- soft orange loop on the ground around the desk (joins the four stations)
  const loopCurve = new THREE.EllipseCurve(15, 15.5, 10.4, 10.4, 0, Math.PI * 2, false, 0); const LP = loopCurve.getPoints(160).map((v) => P(v.x, v.y, 0.18));
  const loopGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(LP, true), 160, 0.14, 8, true); const loopM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true, opacity: 0.9 });
  const loopMesh = add(new THREE.Mesh(loopGeo, loopM));
  const loop = { set(p, a = 0.85) { p = clamp(p); loopMesh.visible = p > 0.01 && a > 0.01; loopGeo.setDrawRange(0, Math.floor(p * 160) * 8 * 6); loopM.opacity = a; } };
  resets.push(() => loop.set(0));

  // ---- locality outline: an orange rounded-rect tube around house A's patch (agent.js draws the faint fill; this makes the edge read on navy)
  const areaPts = []; { const cx = 7, cy = 28.5, hw = 6.6, hd = 7.6, r = 1.6, N = 12;
    const corner = (x, y, a0) => { for (let k = 0; k <= N; k++) { const a = a0 + (k / N) * Math.PI / 2; areaPts.push(P(x + Math.cos(a) * r, y + Math.sin(a) * r, 0.22)); } };
    corner(cx + hw - r, cy + hd - r, 0); corner(cx - hw + r, cy + hd - r, Math.PI / 2); corner(cx - hw + r, cy - hd + r, Math.PI); corner(cx + hw - r, cy - hd + r, Math.PI * 1.5); }
  const areaGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(areaPts, true, 'catmullrom', 0.1), 120, 0.16, 8, true); const areaM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false, transparent: true });
  const areaMesh = add(new THREE.Mesh(areaGeo, areaM));
  const area = { set(p, a = 1) { p = clamp(p); areaMesh.visible = p > 0.01 && a > 0.01; areaGeo.setDrawRange(0, Math.floor(p * 120) * 8 * 6); areaM.opacity = a; } };
  resets.push(() => area.set(0));

  // ---- pool of floating 3D cards (dark glass slab + painted face)
  function makeCard() {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt); const tx = liveTex(512, 512); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const fc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false }))); fc.position.z = 0.115 + 0.03; tilt.add(fc);
    let curW = 1, curH = 1;
    const c = { paint: (k, fn) => tx.paint(k, fn),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = o.h ?? 4; if (w !== curW || h !== curH) { slab.scale.set(w, h, 1); fc.scale.set(w * 0.97, h * 0.97, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.42; tilt.rotation.x = o.tilt ?? -0.1; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || SLAB); bodyM.emissive.set(o.color || '#000000'); bodyM.emissiveIntensity = o.color ? 0.15 : 0; } };
    resets.push(() => { g.visible = false; }); return c; }
  const cards = Array.from({ length: 8 }, makeCard);

  const cams = {
    wide: { s: 18.5, yaw: -0.5, pitch: 0.94, tx: 960, ty: 590, fx: 15, fy: 18, fz: 3 },
    desk: { s: 48, yaw: -0.42, pitch: 0.85, tx: 1150, ty: 620, fx: 15, fy: 15, fz: 4 },
    referral: { s: 24, yaw: -0.45, pitch: 0.88, tx: 1080, ty: 640, fx: 15, fy: 17, fz: 5 },
    houseA: { s: 36, yaw: -0.5, pitch: 0.85, tx: 1150, ty: 640, fx: 9, fy: 27, fz: 5 },
    content: { s: 70, yaw: -0.4, pitch: 0.62, tx: 1150, ty: 560, fx: 5.2, fy: 13.5, fz: 4.6 },
    contentWide: { s: 36, yaw: -0.45, pitch: 0.78, tx: 1150, ty: 600, fx: 7, fy: 16, fz: 5 },
    cal: { s: 72, yaw: -0.45, pitch: 0.62, tx: 1150, ty: 600, fx: 21.6, fy: 5.4, fz: 2.8 },
    calDesk: { s: 38, yaw: -0.5, pitch: 0.8, tx: 1150, ty: 600, fx: 18.5, fy: 10, fz: 4 },
    tracker: { s: 80, yaw: -0.45, pitch: 0.5, tx: 1180, ty: 540, fx: 24.2, fy: 17, fz: 5.6 },
    trackerWide: { s: 38, yaw: -0.45, pitch: 0.72, tx: 1150, ty: 600, fx: 21, fy: 17, fz: 5.5 } };

  const L = { root, desk: DESK, area, pins, shop, trio: trioObj, arcs, content, cal, tracker, loop, cards, cams, reset() { resets.forEach((f) => f()); } };
  L.reset();
  return L;
}
