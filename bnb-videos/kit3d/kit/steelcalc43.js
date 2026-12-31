// Y43 steel calculator kit (Steel calculator — how it works). Everything stands on the 30×40 lifted tile (patterns copied from steel23.js, read-only):
// loose generic ribbed TMT bars of three thicknesses (no markings, no logo); a big bar end that opens into a glowing cross-section circle with an orange
// diameter line and a square built on it, then stretches into a one-metre bar segment with a BLANK weight tag; a thin/thick bar pair whose tags swell;
// a SAMPLE bar schedule board (blank rows; rows light, a merged row flashes red, splits teal); a tape measure along a bar; a lap + bend pair with an orange
// glowing extra length; three bundles by thickness with blank weight tags that merge into one stack and split again; a gate, a plain flatbed truck (no
// logo, no driver), a platform scale with a cut sample bar, two blank weight tags (scale / calculator) that settle together; a delivery slip + pen;
// three SAMPLE quote cards with columns of bars and a teal reference rod; a generic "BNB Steel Calculator" card. An orange arc links schedule → scale.
// NO weights per metre, bar sizes, prices, tolerances, truck or bundle sizes: every tag is blank. Every set(...) is pure; call reset() once per frame.
//
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the plot top. Root sits at W(0,0,0); inside, (x, z, −y).
// Flicker rule: no coplanar surfaces — decal faces ≥ 0.05 ft proud with polygonOffset. Canvas colours avoid the exact warm strings navy.js remaps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYINK = '#0E2440', PAPER = '#FBF6EE', GREYL = '#9A938A', INKG = '#4C4A47';
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`);
const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
function tickMark(x, cx, cy, s, col) { x.strokeStyle = col; x.lineWidth = 9 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 14 * s, cy); x.lineTo(cx - 3 * s, cy + 12 * s); x.lineTo(cx + 18 * s, cy - 16 * s); x.stroke(); }
function dash(x, x0, x1, y, col = '#C9BFB3', lw = 4) { x.strokeStyle = col; x.lineWidth = lw; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(x0, y); x.lineTo(x1, y); x.stroke(); x.setLineDash([]); }

// rib texture for bars (generic: diagonal ribs + two longitudinal ribs, no markings)
function ribCanvas(base = '#8E959E', rib = '#C2C8CF', dark = '#5C626A') {
  return canvasTex(128, 64, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.lineCap = 'round'; for (const [u0, u1] of [[4, 60], [68, 124]]) { x.strokeStyle = dark; x.lineWidth = 9; x.beginPath(); x.moveTo(u0, h * 0.75); x.lineTo(u1, h * 0.3); x.stroke(); x.strokeStyle = rib; x.lineWidth = 5; x.beginPath(); x.moveTo(u0, h * 0.7); x.lineTo(u1, h * 0.25); x.stroke(); }
    x.fillStyle = rib; x.fillRect(62, 0, 4, h); x.fillRect(0, 0, 3, h); });
}

export function buildSteelCalc(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const standM = std('#5F6F86', { roughness: 0.6 }), concM = std('#C9C1B4', { roughness: 0.9 });
  const ribs = new Map(); const ribMat = (rep) => { const k = rep.toFixed(2); if (!ribs.has(k)) { const r = ribCanvas(); r.t.wrapS = r.t.wrapT = THREE.RepeatWrapping; r.t.repeat.set(1, rep); ribs.set(k, std('#FFFFFF', { map: r.t, roughness: 0.45, metalness: 0.25 })); } return ribs.get(k); };
  // a single ribbed bar along local x (radius r, length L); rib pitch scales with r so thick bars read as thick
  const barMesh = (r, L) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 18, 1), ribMat(L / (r * 2.2))); m.rotation.z = Math.PI / 2; m.castShadow = true; return m; };

  // ---------------------------------------------------------------- floating 3D tag (thin rounded slab + canvas face ≥ 0.05 proud), optional post
  function tag(w, h, draw, o = {}) {
    const g = add(new THREE.Group()); const inner = new THREE.Group(); g.add(inner);
    const frameM = std(o.frame || '#D6CCBE', { roughness: 0.7, emissive: new THREE.Color('#000000') });
    const back = rbox(inner, w + 0.2, h + 0.2, 0.16, 0.06, frameM); back.position.y = 0;
    const cv = canvasTex(Math.round(w * 120), Math.round(h * 120)); const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }))); face.position.z = 0.08 + 0.05; inner.add(face);
    let post = null; if (o.post) { post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8), standM); post.castShadow = true; g.add(post); }
    let key = null;
    const t = { g, w, h, frameM, redraw(k, ...a) { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...a); cv.t.needsUpdate = true; },
      // a: pop-in, at: plan point of the tag centre, s: extra scale, rotY: turn, postH: post height below the tag centre (0 = none), glow: frame colour 0..1 to col
      set(a, at, s = 1, rotY = 0, postH = 0, glow = 0, col = TEAL) { a = clamp(a); g.visible = a > 0.01; if (!g.visible) return; g.position.copy(P(...at)); g.rotation.y = rotY; inner.scale.setScalar(Math.max(0.001, backOut(a) * s));
        frameM.color.set(o.frame || '#D6CCBE').lerp(new THREE.Color(col), clamp(glow)); frameM.emissive.set(col).multiplyScalar(0.35 * clamp(glow));
        if (post) { post.visible = postH > 0.05; post.scale.y = Math.max(0.001, postH); post.position.y = -postH / 2; } },
      top: (at, s = 1) => [at[0], at[1], at[2] + (h / 2 + 0.4) * s] };
    R(() => t.set(0, [0, 0, 0])); return t; }
  // blank weight tag: small kicker + dashed blank line (+ optional big "?" or kg/t unit chip)
  const blankTag = (label) => (x, w, h, o = {}) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = o.head || NAVYINK; x.fillRect(0, 0, w, h * 0.36);
    x.fillStyle = '#fff'; inter(x, Math.round(h * 0.17)); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(o.label || label, w * 0.07, h * 0.19);
    dash(x, w * 0.08, w * (o.unit ? 0.6 : 0.92), h * 0.7, '#9C9186', 6);
    if (o.unit) { x.fillStyle = INKG; corm(x, Math.round(h * 0.32)); x.textAlign = 'right'; x.fillText(o.unit, w * 0.93, h * 0.68); } };

  // ---------------------------------------------------------------- loose bars of three thicknesses (opening + close)
  const LOOSE = [[0.42, 15, 9.5, 19.5, 0.06], [0.3, 14, 12.5, 22, -0.04], [0.2, 13, 11.5, 17.5, 0.1], [0.42, 15, 19.0, 20.5, -0.05], [0.3, 14, 21.0, 18.0, 0.08], [0.2, 13, 17.0, 23, 0.02]];
  const looseG = add(new THREE.Group()); const looseBars = LOOSE.map(([r, L, x, y, ry]) => { const m = barMesh(r, L); const g = new THREE.Group(); g.add(m); g.position.copy(P(x, y, r)); g.rotation.y = ry; looseG.add(g); return { g, r, x, y }; });
  const loose = { set(a, roll = 1) { a = clamp(a); looseG.visible = a > 0.01; if (!looseG.visible) return; looseBars.forEach((b, i) => { const k = ease(clamp(roll * 1.6 - i * 0.12)); b.g.position.copy(P(b.x - (1 - k) * 18, b.y, b.r)); b.g.children[0].rotation.x = -(1 - k) * 18 / b.r; b.g.scale.setScalar(Math.max(0.001, a)); }); },
    mid: [15, 24, 1.2] };
  R(() => loose.set(0));

  // ---------------------------------------------------------------- SAMPLE bar schedule board (rows: diameter · length · number; blank cells)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise); const tilt = new THREE.Group(); rise.add(tilt);
    if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs + (o.tilt ? h * 0.3 : 0), 0.22), standM); l.position.set(dx, (legs + (o.tilt ? h * 0.3 : 0)) / 2, -0.12 - (o.tilt ? 0.4 : 0)); l.castShadow = true; rise.add(l); });
    tilt.position.y = legs; tilt.rotation.x = -(o.tilt || 0);
    const back = rbox(tilt, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, h / 2, 0.11 + 0.05); tilt.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g, face, tilt, w, h, x, y,
      pt(u, v) { const lp = new THREE.Vector3((u - 0.5) * w, (1 - v) * h, 0.2); tilt.updateWorldMatrix(true, false); const wp = lp.applyMatrix4(tilt.matrixWorld); const rp = root.worldToLocal(wp); return [rp.x, -rp.z, rp.y]; },
      set(p, fold = 0, at = null) { p = clamp(p); g.visible = p > 0.01 && fold < 0.98; if (at) { g.position.copy(P(at[0], at[1], 0)); b.x = at[0]; b.y = at[1]; } const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, (0.4 + 0.6 * Math.min(1, k)) * (1 - ease(fold) * 0.999)); } };
    R(() => b.set(0)); return b; }
  // o: { lit: rows lit (0..4, fractional), merged: 0..1 red merged row, split: 0..1 teal split rows, glow: row index glowing orange (-1) }
  const schedule = board(15, 13, 0, 8.4, 5.6, 1.2, (x, w, h, o = {}) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = NAVYINK; x.fillRect(0, 0, w, 110);
    x.fillStyle = '#fff'; inter(x, 46); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('BAR SCHEDULE · SAMPLE', 36, 58);
    const cols = [[36, 'DIAMETER'], [w * 0.38, 'LENGTH OF ONE BAR'], [w * 0.74, 'NUMBER']]; inter(x, 26); x.fillStyle = GREYL; cols.forEach(([cx, s]) => x.fillText(s, cx, 150));
    const rowY = (i) => 222 + i * 84; const merged = clamp(o.merged || 0), split = clamp(o.split || 0); const nRows = 4;
    for (let i = 0; i < nRows; i++) { let y = rowY(i); const lit = clamp((o.lit || 0) - i);
      if (i >= 2 && (merged > 0 || split > 0)) continue;
      x.fillStyle = lit > 0 ? `rgba(239,75,6,${0.10 + 0.12 * lit})` : '#EFE7DC'; x.beginPath(); x.roundRect(24, y - 34, w - 48, 68, 12); x.fill();
      if (lit > 0) { x.globalAlpha = lit; x.fillStyle = ORANGE; x.fillRect(24, y - 34, 10, 68); x.globalAlpha = 1; }
      cols.forEach(([cx], j) => dash(x, cx + 10, cx + (j === 2 ? w * 0.2 : w * 0.26), y + 4, lit > 0 ? '#C26A3A' : '#B9AEA2', 5)); }
    if (merged > 0 || split > 0) { const y2 = rowY(2), y3 = rowY(3);
      if (split < 0.5) { const a = merged * (1 - split * 2); x.globalAlpha = a; x.fillStyle = 'rgba(217,58,43,0.18)'; x.strokeStyle = RED; x.lineWidth = 6; x.beginPath(); x.roundRect(24, y2 - 34, w - 48, y3 - y2 + 68, 14); x.fill(); x.stroke();
        x.fillStyle = RED; inter(x, 30); x.fillText('TWO DIAMETERS · ONE LINE', 46, (y2 + y3) / 2 - 18); dash(x, 46, w * 0.6, (y2 + y3) / 2 + 22, RED, 5); x.globalAlpha = 1; }
      if (split > 0.5) { const a = (split - 0.5) * 2; x.globalAlpha = a; [y2, y3].forEach((y, k) => { x.fillStyle = 'rgba(43,179,168,0.16)'; x.strokeStyle = TEAL; x.lineWidth = 5; x.beginPath(); x.roundRect(24, y - 34, w - 48, 68, 12); x.fill(); x.stroke();
        cols.forEach(([cx], j) => dash(x, cx + 10, cx + (j === 2 ? w * 0.2 : w * 0.26), y + 4, '#5FA9A2', 5)); x.fillStyle = TEAL; inter(x, 24); x.fillText(k ? 'SIZE B' : 'SIZE A', w - 150, y - 2); }); x.globalAlpha = 1; } }
    x.fillStyle = GREYL; inter(x, 22, 700); x.fillText('FROM YOUR ENGINEER', 36, h - 30); });
  const sched = { b: schedule, rowPt: (i) => schedule.pt(0.5, (222 + i * 84) / (5.6 * 110)), colPt: (j) => schedule.pt([0.2, 0.52, 0.85][j], 150 / (5.6 * 110)),
    set(a, o = {}, at = null) { schedule.set(a, 0, at); const k = 's' + Math.round((o.lit || 0) * 10) + '|' + Math.round((o.merged || 0) * 10) + '|' + Math.round((o.split || 0) * 10); schedule.redraw(k, o); } };

  // ---------------------------------------------------------------- big cross-section bar end (axis along plan y, face toward the road), stretches into a bar
  const SEC = { x: 15, y: 10, z: 3.4, r: 2.3, L: 2.4 };
  const secG = add(new THREE.Group()); const secSpin = new THREE.Group(); secG.add(secSpin);
  const secRib = ribCanvas('#949BA4', '#CDD2D8', '#5C626A'); secRib.t.wrapS = secRib.t.wrapT = THREE.RepeatWrapping; secRib.t.repeat.set(3, 3);
  const secCylM = std('#FFFFFF', { map: secRib.t, roughness: 0.45, metalness: 0.25 });
  const secCyl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true), secCylM); secCyl.rotation.x = Math.PI / 2; secCyl.castShadow = true; secSpin.add(secCyl);
  const secBack = new THREE.Mesh(new THREE.CircleGeometry(1, 48), std('#7E858E')); secBack.rotation.y = Math.PI; secSpin.add(secBack);
  const faceM = std('#FFE7C2', { roughness: 0.5, emissive: new THREE.Color('#FFB36A'), emissiveIntensity: 0.0 }); const secFace = new THREE.Mesh(new THREE.CircleGeometry(1, 64), faceM); secSpin.add(secFace);
  const lineM = new THREE.MeshStandardMaterial(decal({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.7, roughness: 0.4 }));
  const dLine = new THREE.Mesh(new THREE.BoxGeometry(1, 0.1, 0.04), lineM); secSpin.add(dLine);
  const sqM = new THREE.MeshStandardMaterial(decal({ color: ORANGE, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.55, roughness: 0.4, transparent: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const sqEdges = [0, 1, 2, 3].map(() => { const e = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.04), sqM); secSpin.add(e); return e; });
  const sqFillM = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const sqFill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sqFillM); secSpin.add(sqFill);
  const secStand = new THREE.Group(); secG.add(secStand); { const s = rbox(secStand, 2.6, 1.0, 2.6, 0.1, standM); s.position.y = 0.5; const c = rbox(secStand, 3.2, 0.4, 2.2, 0.08, standM); c.position.y = 1.2; }
  const section = { face: () => [SEC.x, SEC.y - SEC.L / 2, SEC.z], lineEnd: () => [SEC.x + SEC.r, SEC.y - SEC.L / 2, SEC.z], top: [SEC.x, SEC.y, SEC.z + SEC.r + 0.5], segEnd: [SEC.x + 7, SEC.y, SEC.z],
    // a: visible, open: face glows (slice), line: diameter line draws 0..1, sq: square builds 0..1, stretch: 0..1 into a 1 m bar segment along x
    set(a, open = 0, line = 0, sq = 0, stretch = 0) { a = clamp(a); secG.visible = a > 0.01; if (!secG.visible) return; secG.position.copy(P(SEC.x, SEC.y, 0)); secG.scale.setScalar(Math.max(0.001, backOut(a)));
      const st = ease(stretch), r = lerp(SEC.r, 0.62, st), L = lerp(SEC.L, 14, st); secSpin.position.y = lerp(SEC.z, 1.6, st); secSpin.rotation.y = lerp(0, Math.PI / 2, st);
      secCyl.scale.set(r, L, r); secBack.scale.setScalar(r); secBack.position.z = -L / 2; secFace.scale.setScalar(r); secFace.position.z = L / 2 + 0.002;
      secCylM.map.repeat.set(3, lerp(3, 14, st)); secStand.visible = st < 0.5; secStand.scale.setScalar(Math.max(0.001, 1 - st * 2));
      faceM.emissiveIntensity = 0.55 * clamp(open) * (1 - st); faceM.color.set('#8E949B').lerp(new THREE.Color('#FFE7C2'), clamp(open));
      const fl = clamp(line) * (1 - clamp(st * 3)), fs = clamp(sq) * (1 - clamp(st * 3));
      dLine.visible = fl > 0.01; dLine.scale.set(Math.max(0.001, 2 * r * fl), 1, 1); dLine.position.set(-r + r * fl, 0, L / 2 + 0.06);
      // the square on the diameter: side 2r, built edge by edge around the circle
      const sd = 2 * r; sqEdges.forEach((e, i) => { const k = clamp(fs * 4 - i); e.visible = k > 0.01; const horiz = i % 2 === 0; e.scale.set(Math.max(0.001, sd * k), 1, 1);
        if (horiz) { const yy = i === 0 ? r : -r; e.rotation.z = 0; e.position.set((i === 0 ? -r + r * k : r - r * k), yy, L / 2 + 0.08); } else { const xx = i === 1 ? r : -r; e.rotation.z = Math.PI / 2; e.position.set(xx, (i === 1 ? r - r * k : -r + r * k), L / 2 + 0.08); } });
      sqFill.visible = fs > 0.75; sqFillM.opacity = 0.18 * clamp((fs - 0.75) * 4); sqFill.scale.set(sd, sd, 1); sqFill.position.z = L / 2 + 0.04; } };
  R(() => section.set(0));
  const segTag = tag(3.2, 1.6, blankTag('KG PER METRE'));

  // ---------------------------------------------------------------- thin vs thick bar pair, each with a blank tag that swells (ch1)
  const TW = [{ r: 0.5, y: 8.5 }, { r: 0.68, y: 12.5 }]; const twinG = add(new THREE.Group());
  const twinBars = TW.map(({ r, y }) => { const g = new THREE.Group(); g.add(barMesh(r, 13)); g.position.copy(P(13.5, y, r + 0.9)); twinG.add(g);
    [-4.5, 4.5].forEach((dx) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 1.6), standM); s.position.set(13.5 + dx, 0.45, -y); s.castShadow = s.receiveShadow = true; twinG.add(s); }); return g; });
  const twinTags = TW.map(() => tag(3.0, 1.5, blankTag('KG / M')));
  const twins = { tagAt: (i, s = 1) => [22.4, TW[i].y, 2.6 + (i ? 0.25 * (s - 1) : 0)],
    set(a, a2 = a, tagA = 0, swell = 0) { twinG.visible = Math.max(a, a2) > 0.01; twinBars[0].visible = a > 0.01; twinBars[1].visible = a2 > 0.01; twinG.children.forEach((c) => { if (!twinBars.includes(c)) c.visible = twinG.visible; });
      twinBars.forEach((g, i) => g.scale.setScalar(Math.max(0.001, backOut(i ? a2 : a))));
      twinTags.forEach((t, i) => { const s = i ? 1 + 0.55 * ease(swell) : 1; t.redraw('t', {}); t.set(tagA * (i ? a2 : a), twins.tagAt(i, s), s, -0.25, 0, i ? ease(swell) : 0, ORANGE); }); } };
  R(() => twins.set(0));

  // ---------------------------------------------------------------- one long bar + tape measure along it (ch2), and lap + bend (ch2)
  const longG = add(new THREE.Group()); { const g = new THREE.Group(); g.add(barMesh(0.42, 16)); g.position.set(15, 0.42 + 0.9, -8.5); longG.add(g);
    [-6, 0, 6].forEach((dx) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 1.4), standM); s.position.set(15 + dx, 0.45, -8.5); s.castShadow = s.receiveShadow = true; longG.add(s); }); }
  const tapeG = add(new THREE.Group()); { const cs = rbox(tapeG, 1.1, 1.1, 0.5, 0.22, std('#2F5F92', { roughness: 0.5 })); cs.position.set(0, 0.55, 0); }
  const tapeC = canvasTex(1024, 48, (x, w, h) => { x.fillStyle = '#F2E6A6'; x.fillRect(0, 0, w, h); x.fillStyle = INKG; for (let i = 0; i < 80; i++) { const xx = i * (w / 80); x.fillRect(xx, 0, 3, i % 5 ? 14 : 28); } });
  const tapeStrip = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.36), new THREE.MeshStandardMaterial(decal({ map: tapeC.t, roughness: 0.6, side: THREE.DoubleSide }))); tapeStrip.rotation.x = -Math.PI / 2; tapeG.add(tapeStrip);
  const longBar = { mid: [15, 8.5, 2.2], end: [23, 8.5, 1.8],
    set(a, tape = 0) { a = clamp(a); longG.visible = a > 0.01; longG.scale.setScalar(Math.max(0.001, a)); tapeG.visible = a > 0.01 && tape > 0.01; if (!tapeG.visible) return;
      const tl = Math.max(0.01, 16 * ease(tape)); tapeG.position.copy(P(6.2, 7.6, 0)); tapeStrip.scale.set(tl, 1, 1); tapeStrip.position.set(0.6 + tl / 2, 0.06, 0); tapeC.t.repeat.set(tl / 16, 1); } };
  R(() => longBar.set(0));
  // lap + bend: bar A straight with an L-bend (hook) at its right end, bar B overlapping bar A's left end; orange glow tubes on the lap and the bend
  const LB = { y: 9, z: 1.6 }; const lapG = add(new THREE.Group());
  const tubeOf = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05), 80, r, 12, false);
  const ptsA = []; { for (let i = 0; i <= 10; i++) ptsA.push(new THREE.Vector3(6 + i * 1.3, LB.z, -LB.y)); const cx = 19, rB = 0.9; for (let i = 1; i <= 6; i++) { const a = (Math.PI / 2) * i / 6; ptsA.push(new THREE.Vector3(cx + Math.sin(a) * rB, LB.z + (1 - Math.cos(a)) * rB, -LB.y)); } for (let i = 1; i <= 4; i++) ptsA.push(new THREE.Vector3(cx + rB, LB.z + rB + i * 0.55, -LB.y)); }
  const barA = new THREE.Mesh(tubeOf(ptsA, 0.3), ribMat(30)); barA.castShadow = true; lapG.add(barA);
  const ptsB = []; for (let i = 0; i <= 8; i++) ptsB.push(new THREE.Vector3(1.0 + i * 1.25, LB.z + 0.02, -LB.y - 0.62)); const barB = new THREE.Mesh(tubeOf(ptsB, 0.3), ribMat(24)); barB.castShadow = true; lapG.add(barB);
  [3, 9, 15].forEach((x) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.6, LB.z - 0.3, 2.0), standM); s.position.set(x, (LB.z - 0.3) / 2, -LB.y - 0.3); s.castShadow = s.receiveShadow = true; lapG.add(s); });
  const glowM = new THREE.MeshBasicMaterial({ color: '#FF7A2A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const lapGlow = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.95, 1.75, 1, 1, 1), glowM); lapGlow.position.set(8.35, LB.z, -LB.y - 0.31); lapG.add(lapGlow);
  const bendGlow = new THREE.Mesh(tubeOf(ptsA.slice(9), 0.46), glowM); lapG.add(bendGlow);
  const lap = { lapPt: [8.35, LB.y, LB.z + 0.8], bendPt: [19.9, LB.y, LB.z + 3.4], set(a, glow = 0) { a = clamp(a); lapG.visible = a > 0.01; if (!lapG.visible) return; lapG.scale.setScalar(Math.max(0.001, backOut(a))); glowM.opacity = 0.6 * clamp(glow); lapGlow.visible = bendGlow.visible = glow > 0.01; } };
  R(() => lap.set(0));

  // ---------------------------------------------------------------- bundles by thickness (InstancedMesh along plan y) + blank weight tags; merge into one stack
  const BL = 9; const BRS = [0.3, 0.22, 0.15]; const BXS = [9, 15, 21], BYS = 21;
  function hexFor(r) { const out = []; const rows = [3, 4, 5, 4, 3]; rows.forEach((n, j) => { for (let i = 0; i < n; i++) out.push([(i - (n - 1) / 2) * r * 2.05, j * r * 1.78 + r]); }); return out; }
  const bundles = BRS.map((r) => { const g = add(new THREE.Group()); const hex = hexFor(r); const geo = new THREE.CylinderGeometry(r, r, BL, 12, 1); geo.rotateX(Math.PI / 2);
    const inst = new THREE.InstancedMesh(geo, ribMat(BL / (r * 2.2)), hex.length); inst.castShadow = inst.receiveShadow = true; g.add(inst); const m4 = new THREE.Matrix4();
    hex.forEach(([hx, hy], i) => { m4.makeTranslation(hx, hy, 0); inst.setMatrixAt(i, m4); }); inst.instanceMatrix.needsUpdate = true;
    const wireM = std('#3E4652', { roughness: 0.5, metalness: 0.3 }); const H = 4 * r * 1.78 + 2 * r; [-BL * 0.3, BL * 0.3].forEach((dz) => { const w = new THREE.Mesh(new THREE.TorusGeometry(r * 5.4, 0.05, 6, 24), wireM); w.position.set(0, H * 0.5, dz); w.scale.set(1.0, 0.95, 1); g.add(w); });
    const tg = tag(2.8, 1.4, blankTag('WEIGHT')); return { g, r, H, tg, x: 0, y: 0, z: 0 }; });
  const totalTag = tag(3.8, 1.8, blankTag('TOTAL'));
  const bundleSet = { X: BXS, Y: BYS, top: (i) => { const b = bundles[i]; return [b.x, b.y, b.z + b.H + 0.2]; }, tagAt: (i) => { const b = bundles[i]; return [b.x, b.y - BL / 2 - 0.4, 1.6]; },
    // a[i]: appear per bundle, merge: 0..1 slide together into one stack, tags: 0..1, totalA: total tag, glow[i]: tag frame colour, opts.x/y overrides
    set(a = [0, 0, 0], merge = 0, tags = 0, totalA = 0, o = {}) { const m = ease(merge); let zAcc = 0;
      bundles.forEach((b, i) => { const ai = clamp(a[i] ?? 0); b.g.visible = ai > 0.01; const x0 = (o.x || BXS)[i], y0 = o.y ?? BYS; const zs = zAcc; zAcc += b.H + 0.05;
        b.x = lerp(x0, 15, m); b.y = y0; b.z = lerp(0, zs, m) + Math.sin(Math.PI * m) * 0.6 * (i ? 1 : 0); if (!b.g.visible) { b.tg.set(0, [0, 0, 0]); return; }
        b.g.position.copy(P(b.x, b.y, b.z)); b.g.scale.setScalar(Math.max(0.001, backOut(ai)));
        const ta = clamp(tags) * ai * (1 - clamp(m * 2.5)); b.tg.redraw('w' + (o.label || ''), { label: o.label }); b.tg.set(ta, [x0, y0 - BL / 2 - 0.6, 1.9 + b.H * 0.4], 1, 0, 0, (o.glow || [])[i] || 0, o.glowCol || TEAL); });
      totalTag.redraw('T'); totalTag.set(clamp(totalA), [15, BYS - BL / 2 + 1.0, zAcc + 1.6], 1.0, 0, 0, o.totalGlow || 0, ORANGE); } };
  R(() => bundleSet.set());

  // ---------------------------------------------------------------- delivery: gate, plain flatbed truck (no logo, no driver), scale + sample bar, two tags, slip + pen
  const gateG = add(new THREE.Group()); { const postM = std('#3E4E66', { roughness: 0.6 }); [[1.2, 19.0], [1.2, 25.4]].forEach(([x, y]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.2, 0.7), postM); p.position.set(x, 2.1, -y); p.castShadow = true; gateG.add(p);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.25, 0.95), std('#C9D6E6')); cap.position.set(x, 4.32, -y); gateG.add(cap); }); }
  const gate = { set(a) { a = clamp(a); gateG.visible = a > 0.01; gateG.scale.set(1, Math.max(0.001, ease(a)), 1); } }; R(() => gate.set(0));
  const truckG = add(new THREE.Group()); { const cabM = std('#C9D6E6', { roughness: 0.55 }), darkM = std('#26303C', { roughness: 0.7 }), bedM = std('#7C8796', { roughness: 0.7 });
    const cab = rbox(truckG, 3.0, 3.4, 4.2, 0.3, cabM); cab.position.set(-5.2, 2.4, 0); const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), std('#5C7FA8', { roughness: 0.2, emissive: new THREE.Color('#2A4A70'), emissiveIntensity: 0.3 }));
    win.position.set(-6.72, 3.2, 0); win.rotation.y = -Math.PI / 2; truckG.add(win);
    [2.12, -2.12].forEach((dz) => { const side = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), std('#5C7FA8', { roughness: 0.2 })); side.position.set(-5.0, 3.2, dz); if (dz < 0) side.rotation.y = Math.PI; truckG.add(side); });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.5, 3.4), darkM); chassis.position.set(0, 0.95, 0); chassis.castShadow = true; truckG.add(chassis);
    const bed = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.35, 4.2), bedM); bed.position.set(1.8, 1.38, 0); bed.castShadow = bed.receiveShadow = true; truckG.add(bed);
    [[-5.2, 1.9], [-5.2, -1.9], [3.6, 1.9], [3.6, -1.9], [5.6, 1.9], [5.6, -1.9]].forEach(([dx, dz]) => { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.6, 20), darkM); wh.rotation.x = Math.PI / 2; wh.position.set(dx, 0.75, dz); wh.castShadow = true; truckG.add(wh); });
    const load = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.2, 8.6, 10, 1).rotateZ(Math.PI / 2), ribMat(20), 20); load.castShadow = true; const m4 = new THREE.Matrix4(); let k = 0;
    [5, 4, 3, 4, 4].forEach((n, j) => { for (let i = 0; i < n && k < 20; i++) { m4.makeTranslation(1.8, 1.75 + j * 0.36, (i - (n - 1) / 2) * 0.42 + (j % 2) * 0.05); load.setMatrixAt(k++, m4); } }); load.count = k; truckG.add(load); }
  const truck = { set(a, drive = 1) { a = clamp(a); truckG.visible = a > 0.01; if (!truckG.visible) return; truckG.position.copy(P(12 - (1 - ease(drive)) * 9, 22.2, 0)); truckG.rotation.y = 0; truckG.scale.setScalar(Math.max(0.001, a < 1 ? ease(a) : 1)); } };
  R(() => truck.set(0));
  const SAMPLE_L = 4.2; const sampleBar = add(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, SAMPLE_L, 16), ribMat(SAMPLE_L / 0.66))); sampleBar.castShadow = true;
  const SC = { x: 18.5, y: 11 }; const scaleG = add(new THREE.Group()); { const base = rbox(scaleG, 4.8, 0.5, 3.6, 0.12, std('#5F6F86', { roughness: 0.5 })); base.position.y = 0.25;
    const plate = rbox(scaleG, 4.5, 0.16, 3.3, 0.05, std('#C9D6E6', { roughness: 0.35, metalness: 0.4 })); plate.position.y = 0.58;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.6, 0.3), standM); post.position.set(0, 1.3, -1.95); post.castShadow = true; scaleG.add(post);
    const head = rbox(scaleG, 2.4, 1.2, 0.5, 0.1, std('#26303C', { roughness: 0.5 })); head.position.set(0, 2.9, -1.95); }
  const dispC = canvasTex(256, 110); const disp = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.8), new THREE.MeshBasicMaterial(decal({ map: dispC.t, toneMapped: false }))); disp.position.set(0, 2.9, -1.95 + 0.25 + 0.05); scaleG.add(disp);
  let dispKey = ''; const drawDisp = (k) => { const kk = String(Math.round(k * 10)); if (kk === dispKey) return; dispKey = kk; const x = dispC.x; x.fillStyle = '#0B1620'; x.fillRect(0, 0, 256, 110);
    x.fillStyle = k > 0.95 ? '#7FDCD2' : '#5E8A86'; for (let i = 0; i < 4; i++) { const on = k * 4 > i; x.globalAlpha = on ? 1 : 0.25; x.fillRect(28 + i * 52, 46, 36, 12); } x.globalAlpha = 1; dispC.t.needsUpdate = true; };
  const sTapeG = tapeG.clone(); add(sTapeG); const sTapeStrip = sTapeG.children[1];
  const weigh = { scalePt: [SC.x, SC.y, 3.6], dispPt: [SC.x, SC.y + 1.95, 3.9], cutPt: [10, 10.5, 1.0],
    // a: visible, tape: 0..1 tape along the bar on the ground, move: 0..1 bar to the scale, read: display fills
    set(a, tape = 0, move = 0, read = 0, cut = 0) { a = clamp(a); const vis = a > 0.01; scaleG.visible = sampleBar.visible = vis; sTapeG.visible = vis && tape > 0.01 && move < 0.5; if (!vis) return;
      scaleG.position.copy(P(SC.x, SC.y, 0)); scaleG.scale.setScalar(Math.max(0.001, backOut(a)));
      const m = ease(move), x0 = 10, y0 = 10.5; const bx = x0 + (SC.x - x0) * m, bz = 0.3 + (0.96 - 0.3) * m + Math.sin(Math.PI * m) * 2.2; sampleBar.position.copy(P(bx - (1 - ease(cut)) * 0.0, y0 + (SC.y - y0) * m, bz)); sampleBar.rotation.set(0, 0, Math.PI / 2);
      sampleBar.scale.set(1, Math.max(0.001, a), 1);
      const tl = Math.max(0.01, SAMPLE_L * ease(tape)); sTapeG.position.copy(P(x0 - SAMPLE_L / 2 - 0.7, y0 - 0.6, 0)); sTapeStrip.scale.set(tl, 1, 1); sTapeStrip.position.set(0.6 + tl / 2, 0.06, 0);
      drawDisp(clamp(read)); } };
  R(() => weigh.set(0));
  const scaleTag = tag(3.4, 1.7, blankTag('ON THE SCALE')), calcTag = tag(3.4, 1.7, blankTag('CALCULATOR'));
  const tags2 = { at: (i, low = 0) => i ? [26, 11.5, 4.6] : [26, 11.5, 6.4 - 2.6 * low + 0.0 * i], set(a, close = 0, low = 0, col = TEAL) { scaleTag.redraw('s'); calcTag.redraw('c');
      calcTag.set(a, [22.4, 11.5, 5.4], 1, -0.3, 0, close, col); scaleTag.set(a, [26.0, 11.5, lerp(7.2, 5.6, ease(close)) - 3.0 * ease(low)], 1, -0.3, 0, Math.max(close, low), low > 0.01 ? RED : col); },
    top: () => [24.2, 11.5, 7.6], lowPt: [26.0, 11.5, 2.9] };
  // delivery slip + pen
  const rowsBoard = (x, y, rotY, title, rows, o = {}) => board(x, y, rotY, o.w || 5.2, o.h || 4.6, 1.0, (cx, w, h, n = 0) => { cx.fillStyle = PAPER; cx.fillRect(0, 0, w, h); cx.fillStyle = o.head || NAVYINK; cx.fillRect(0, 0, w, 104);
    cx.fillStyle = '#fff'; inter(cx, o.ts || 38); cx.textAlign = 'left'; cx.textBaseline = 'middle'; cx.fillText(title, 30, 54);
    rows.forEach((s, i) => { const y = 170 + i * (o.gap || 92); cx.fillStyle = INKG; corm(cx, o.fs || 46); cx.fillText(s, 34, y);
      const on = clamp(n - i); if (on > 0) { cx.globalAlpha = on; tickMark(cx, w - 54, y, 1.3, TEAL); cx.globalAlpha = 1; } });
    if (o.foot) { cx.fillStyle = GREYL; inter(cx, 24, 700); cx.fillText(o.foot, 34, h - 40); } }, o);
  const slip = rowsBoard(7.0, 11, 0.35, 'DELIVERY SLIP · SAMPLE', ['sample weighed', 'diameter matches the bill', 'then sign'], { ts: 32, foot: 'SIGN ONLY AFTER THE CHECK', fs: 44, gap: 88 });
  const penG = add(new THREE.Group()); { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 12), std('#1B4373', { roughness: 0.4 })); body.castShadow = true; penG.add(body);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 12), std('#C9D6E6', { metalness: 0.5, roughness: 0.3 })); tip.position.y = -0.95; tip.rotation.x = Math.PI; penG.add(tip); }
  const pen = { set(a, sign = 0) { a = clamp(a); penG.visible = a > 0.01; if (!penG.visible) return; const p0 = slip.pt(0.78, 0.84), p1 = slip.pt(0.4, 0.84); const s = ease(sign);
      const pp = [p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s - 0.3, p0[2] + 0.9 * (1 - s) + 0.5 + 0.1 * Math.sin(sign * 30)]; penG.position.copy(P(...pp)); penG.rotation.set(0.3, 0, -0.5); penG.scale.setScalar(Math.max(0.001, backOut(a))); } };
  R(() => pen.set(0));

  // ---------------------------------------------------------------- three SAMPLE quote cards + columns of bars by thickness + teal reference rod (ch5)
  const QX = [6.5, 15, 23.5], QY = 17, QUNIT = ['BY WEIGHT', 'BY BAR COUNT', 'BY BUNDLE'];
  const quotes = QX.map((x, qi) => board(x, QY, 0, 6.4, 4.8, 0.9, (cx, w, h, o = {}) => { cx.fillStyle = '#16233A'; cx.fillRect(0, 0, w, h); cx.strokeStyle = 'rgba(200,215,235,0.5)'; cx.lineWidth = 6; cx.strokeRect(6, 6, w - 12, h - 12);
    cx.fillStyle = '#fff'; inter(cx, 40); cx.textAlign = 'left'; cx.textBaseline = 'middle'; cx.fillText('QUOTE ' + 'ABC'[qi], 34, 56); cx.fillStyle = '#FFB37E'; inter(cx, 30); cx.fillText(QUNIT[qi], 34, 106);
    for (let i = 0; i < 3; i++) dash(cx, 34, w - 40, 170 + i * 58, 'rgba(200,215,235,0.55)', 5);
    cx.fillStyle = 'rgba(200,215,235,0.7)'; inter(cx, 20, 800); cx.fillText('SAMPLE · FOR ILLUSTRATION', 34, h - 32);
    if (o.flag) { cx.globalAlpha = o.flag; cx.strokeStyle = ORANGE; cx.lineWidth = 14; cx.strokeRect(10, 10, w - 20, h - 20); cx.globalAlpha = 1; } }, { frame: '#3A4A63' }));
  const CR = [0.24, 0.18, 0.12], H0 = 2.6, AMT = [1, 0.55, 1.45]; const colBars = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1.5, 12, 1).rotateX(Math.PI / 2), ribMat(3), 700);
  colBars.castShadow = true; add(colBars); const colM4 = new THREE.Matrix4(), cq = new THREE.Quaternion(), cs = new THREE.Vector3(), cv3 = new THREE.Vector3();
  const rodM = std(TEAL, { roughness: 0.4, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.6 }); const rod = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 12), rodM)); rod.rotation.z = Math.PI / 2;
  const quoteSet = { colTop: (qi) => [QX[qi], QY - 4.2, H0 * AMT[qi] + 0.6], cardTop: (qi) => [QX[qi], QY, 5.6], rodPt: [26.6, QY - 4.2, H0],
    // a[qi]: cards, conv[qi]: 0..1 columns grow, ref: 0..1 rod draws across, flags[qi]: orange frame
    set(a = [0, 0, 0], conv = [0, 0, 0], ref = 0, flags = [0, 0, 0]) { let n = 0;
      quotes.forEach((q, qi) => { q.set(a[qi]); const f = Math.round((flags[qi] || 0) * 10) / 10; q.redraw('q' + f, { flag: f });
        const k = ease(conv[qi] || 0); if (k <= 0.001) return; CR.forEach((r, ci) => { const H = H0 * AMT[qi] * k, layers = Math.max(0, Math.floor(H / (r * 1.75))); const cxp = QX[qi] + (ci - 1) * 1.75;
          for (let L = 0; L < layers && n < 700; L++) for (let j = 0; j < 3; j++) { cv3.copy(P(cxp + (j - 1) * r * 2.05 + (L % 2) * r * 0.5, QY - 4.2, r + L * r * 1.75)); cs.set(r, r, 1); colM4.compose(cv3, cq, cs); colBars.setMatrixAt(n++, colM4); } }); });
      colBars.count = n; colBars.visible = n > 0; colBars.instanceMatrix.needsUpdate = true;
      const rl = 24 * ease(ref); rod.visible = ref > 0.01; rod.scale.set(1, Math.max(0.01, rl), 1); rod.position.copy(P(3 + rl / 2, QY - 4.2, H0)); } };
  R(() => quoteSet.set());

  // ---------------------------------------------------------------- generic "BNB Steel Calculator" card (inputs + result, all blank)
  const calc = board(24.5, 14, -0.42, 5.4, 5.4, 1.0, (x, w, h, n = 0) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = NAVYINK; x.fillRect(0, 0, w, 116);
    x.fillStyle = ORANGE; x.beginPath(); x.roundRect(30, 30, 56, 56, 12); x.fill(); x.fillStyle = '#fff'; inter(x, 26); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BNB', 58, 59);
    x.textAlign = 'left'; inter(x, 36); x.fillText('STEEL CALCULATOR', 104, 60);
    ['DIAMETER', 'LENGTH', 'NUMBER', 'RESULT'].forEach((s, i) => { const y = 170 + i * 92; x.fillStyle = i === 3 ? 'rgba(43,179,168,0.14)' : '#EFE7DC'; x.beginPath(); x.roundRect(24, y - 36, w - 48, 72, 12); x.fill();
      x.fillStyle = i === 3 ? '#1E7F77' : GREYL; inter(x, 24); x.fillText(s, 44, y); dash(x, w * 0.46, w - 90, y + 6, '#B9AEA2', 5);
      if (clamp(n - i) > 0) { x.globalAlpha = clamp(n - i); tickMark(x, w - 54, y, 1.1, TEAL); x.globalAlpha = 1; } }); });
  const calcObj = { b: calc, top: calc.top, set(a, n = 0) { calc.set(a); calc.redraw('k' + Math.round(n * 4), n); } };

  // ---------------------------------------------------------------- orange arc schedule → scale (opening)
  const arcCurve = new THREE.QuadraticBezierCurve3(P(8.0, 12.2, 7.6), P(13.5, 12.4, 13.5), P(18.5, 12.6, 4.3)); const arcGeo = new THREE.TubeGeometry(arcCurve, 80, 0.14, 10, false);
  const arc = add(new THREE.Mesh(arcGeo, std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.7, roughness: 0.4 }))); const ARCN = arcGeo.index.count;
  const arcObj = { mid: [13.4, 12.4, 10.4], set(p) { p = clamp(p); arc.visible = p > 0.01; arcGeo.setDrawRange(0, Math.floor(ARCN * ease(p) / 60) * 60); } };
  R(() => arcObj.set(0));

  // ---------------------------------------------------------------- cameras (plan focus fx, fy, fz)
  const cams = {
    wide: { s: 22, yaw: -0.35, pitch: 1.05, tx: 1060, ty: 560, fx: 15, fy: 17, fz: 2.5 },
    open: { s: 44, yaw: -0.3, pitch: 1.1, tx: 1060, ty: 560, fx: 14, fy: 15, fz: 3.0 },
    section: { s: 78, yaw: -0.3, pitch: 1.3, tx: 1180, ty: 520, fx: 15, fy: 8.8, fz: 3.4 },
    face: { s: 96, yaw: -0.12, pitch: 1.38, tx: 1180, ty: 520, fx: 15, fy: 8.8, fz: 3.4 },
    segment: { s: 56, yaw: -0.3, pitch: 1.12, tx: 1150, ty: 560, fx: 16, fy: 10, fz: 2.2 },
    twins: { s: 52, yaw: -0.32, pitch: 1.05, tx: 1120, ty: 580, fx: 16, fy: 10.5, fz: 2.0 },
    schedule: { s: 64, yaw: -0.15, pitch: 1.2, tx: 1180, ty: 520, fx: 15, fy: 13, fz: 4.0 },
    tape: { s: 66, yaw: -0.25, pitch: 1.05, tx: 1180, ty: 600, fx: 16, fy: 8.5, fz: 1.6 },
    lap: { s: 62, yaw: -0.25, pitch: 1.05, tx: 1180, ty: 620, fx: 12, fy: 9, fz: 2.2 },
    bundles: { s: 34, yaw: -0.32, pitch: 1.0, tx: 1120, ty: 600, fx: 15, fy: 19, fz: 1.4 },
    stack: { s: 44, yaw: -0.28, pitch: 1.02, tx: 1150, ty: 620, fx: 15, fy: 18, fz: 2.0 },
    gate: { s: 40, yaw: 0.25, pitch: 1.1, tx: 1120, ty: 600, fx: 9, fy: 21, fz: 2.0 },
    weigh: { s: 64, yaw: -0.25, pitch: 1.12, tx: 1150, ty: 640, fx: 15.5, fy: 10.5, fz: 2.0 },
    tags: { s: 70, yaw: -0.3, pitch: 1.12, tx: 1200, ty: 600, fx: 22, fy: 11, fz: 4.0 },
    slip: { s: 72, yaw: 0.35, pitch: 1.18, tx: 1200, ty: 580, fx: 7.5, fy: 11, fz: 3.0 },
    quotes: { s: 42, yaw: -0.22, pitch: 1.08, tx: 1200, ty: 580, fx: 15.5, fy: 15, fz: 2.6 },
    close: { s: 40, yaw: -0.25, pitch: 1.05, tx: 1200, ty: 600, fx: 16.5, fy: 17, fz: 2.4 } };

  const S = { root, W, loose, schedule: sched, section, segTag, twins, longBar, lap, bundles: bundleSet, gate, truck, weigh, tags2, slip, pen, quotes: quoteSet, calc: calcObj, arc: arcObj, cams,
    reset() { resets.forEach((f) => f()); } };
  S.reset();
  return S;
}
