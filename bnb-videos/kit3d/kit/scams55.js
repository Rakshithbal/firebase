// Y55 property-scams kit (Common property scams in Hubballi-Dharwad · Paper Trail). The 30×40 tile outline with a sand "plot for sale" in the centre
// (orange boundary pegs + rope); four RED WARNING CASES (plinth + glass box + red lid, a front plate with an icon: document · two pawns · farm · clock)
// that open one per chapter; floating 3D document cards (sale deed + skewed photocopy twin with an edited field, agreements, EC, written declaration,
// conversion order, plan / loan cards, token payment, speech bubbles, "slow down"); faceless ghost pawns (no people); two counter blocks "SUB-REGISTRAR
// OFFICE" and "REVENUE DEPARTMENT" (no people) with teal dotted links; a magnifier; a mini EC rail with a ghost "unregistered agreement" block; a neighbour
// house with a speech-bubble icon; a farm diorama with pegs and a rough road; an approved-layout board on an easel; a big "TODAY ONLY" clock; a token card
// on a spring + a teal padlock; an advocate desk (lamp + stamp), a paper stack, a walking path around the pegs, a bank pipe into an "owner's account" box
// with a sealed red "broker / cash" side pipe, and a receipt folder.
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No fees, times, numbers, section numbers, names, survey numbers, portals, offices or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the plot top. Pass the W of a 30×40 plot.
// Flicker rule: no two surfaces share a plane — faces ≥ 0.05 ft proud of their bodies with polygonOffset; decals ≥ 0.04 ft up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { font, sampleMark, blankLine, header, paper, tickMark, stampMark } from './ec44.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
export const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', NAVYC = '#132B4D', PAPER = '#FBF6EE', INKC = '#2A2420';
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function mbox(parent, w, h, d, m, x = 0, y = 0, z = 0) { const me = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function liveTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  let key = null; return { tex: t, w, h, paint(k, fn) { if (k === key) return; key = k; x.clearRect(0, 0, w, h); x.save(); fn(x, w, h); x.restore(); t.needsUpdate = true; } }; }
const label = (text, bg = NAVYC, fg = '#fff', edge = ORANGE, w = 1024, h = 200, size = 70) => { const lt = liveTex(w, h); lt.paint('l', (x) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = edge; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
  font(x, size, 800); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 4); }); return lt; };

export function buildScams(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- 30×40 outline (orange strip just above the tile)
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const olG = add(new THREE.Group());
  [[15, 0.4, 29.2, 0.22], [15, 39.6, 29.2, 0.22], [0.4, 20, 0.22, 39.2], [29.6, 20, 0.22, 39.2]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), edgeM); m.position.copy(P(x, y, 0.06)); olG.add(m); });
  const outline = { set(p) { olG.visible = p > 0.01; } }; reg(() => outline.set(0));

  // ---- the plot for sale (centre): sand pad + 8 orange pegs + rope
  const PX0 = 10.5, PX1 = 19.5, PY0 = 14.5, PY1 = 25.5;
  const plG = add(new THREE.Group()); const plR = new THREE.Group(); plG.add(plR);
  const padM = std('#EBC79A', { roughness: 0.95 }); const pad = rbox(plR, PX1 - PX0, 0.24, PY1 - PY0, 0.1, padM); pad.position.copy(P((PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.12));
  const pegM = std('#8A6A4A', { roughness: 0.7 }), capM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 }), ropeM = std('#F4EBDD', { roughness: 0.7 });
  const PEGS = [[PX0, PY0], [(PX0 + PX1) / 2, PY0], [PX1, PY0], [PX1, (PY0 + PY1) / 2], [PX1, PY1], [(PX0 + PX1) / 2, PY1], [PX0, PY1], [PX0, (PY0 + PY1) / 2]];
  PEGS.forEach(([x, y]) => { const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.7, 10), pegM); pg.position.copy(P(x, y, 0.85)); pg.castShadow = true; plR.add(pg);
    const cp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), capM); cp.position.copy(P(x, y, 1.78)); plR.add(cp); });
  PEGS.forEach(([x0, y0], i) => { const [x1, y1] = PEGS[(i + 1) % 8]; const len = Math.hypot(x1 - x0, y1 - y0); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 6), ropeM);
    r.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(r); g.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, 1.3)); g.rotation.y = Math.atan2(-(y1 - y0), x1 - x0) * 1; plR.add(g); });
  const plot = { c: [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.3], pegs: PEGS, top: () => [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 3.2],
    set(p, teal = 0) { p = clamp(p); plG.visible = p > 0.01; plR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); capM.color.set(ORANGE).lerp(new THREE.Color(TEAL), clamp(teal)); capM.emissive.copy(capM.color); } };
  reg(() => plot.set(0));

  // ---- walking path around the pegs (orange dots) + a walking marker
  const off = 1.0, pathPts = [[PX0 - off, PY0 - off], [PX1 + off, PY0 - off], [PX1 + off, PY1 + off], [PX0 - off, PY1 + off], [PX0 - off, PY0 - off]];
  const pathM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const pathDots = []; const NP = 64; const perim = 2 * ((PX1 - PX0 + 2 * off) + (PY1 - PY0 + 2 * off));
  const pathAt = (u) => { let d = u * perim; for (let i = 0; i < 4; i++) { const [x0, y0] = pathPts[i], [x1, y1] = pathPts[i + 1]; const L = Math.hypot(x1 - x0, y1 - y0); if (d <= L) return [x0 + (x1 - x0) * d / L, y0 + (y1 - y0) * d / L]; d -= L; } return pathPts[0]; };
  for (let i = 0; i < NP; i++) { const [x, y] = pathAt((i + 0.5) / NP); const d = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 12), pathM)); d.position.copy(P(x, y, 0.1)); pathDots.push(d); }
  const walker = add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.1, 16), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 }))); walker.castShadow = true;
  const path = { at: (u) => [...pathAt(u), 1.4], set(p) { p = clamp(p); pathDots.forEach((d, i) => (d.visible = p > 0.01 && p >= (i + 1) / NP)); walker.visible = p > 0.01 && p < 0.999;
    if (walker.visible) { const [x, y] = pathAt(p); walker.position.copy(P(x, y, 0.65)); } } };
  reg(() => path.set(0));

  // ================= RED WARNING CASES =================
  const CASES = [{ x: 5.5, y: 7.5, name: 'FAKE PAPERS', icon: 'doc' }, { x: 24.5, y: 7.5, name: 'DOUBLE SALE', icon: 'pawns' }, { x: 5.5, y: 32.5, name: 'UNCONVERTED', icon: 'farm' }, { x: 24.5, y: 32.5, name: 'PRESSURE', icon: 'clock' }];
  const CW = 6.6, CH = 1.4, GH = 5.2;
  function drawIcon(x, cx, cy, kind, col) { x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 10; x.lineJoin = 'round'; x.lineCap = 'round';
    if (kind === 'doc') { x.beginPath(); x.moveTo(cx - 34, cy - 46); x.lineTo(cx + 16, cy - 46); x.lineTo(cx + 34, cy - 28); x.lineTo(cx + 34, cy + 46); x.lineTo(cx - 34, cy + 46); x.closePath(); x.stroke(); [-14, 6, 26].forEach((d) => { x.beginPath(); x.moveTo(cx - 18, cy + d); x.lineTo(cx + 18, cy + d); x.stroke(); }); }
    if (kind === 'pawns') [-26, 26].forEach((d) => { x.beginPath(); x.arc(cx + d, cy - 24, 14, 0, 7); x.fill(); x.beginPath(); x.moveTo(cx + d - 14, cy + 40); x.lineTo(cx + d - 6, cy - 4); x.lineTo(cx + d + 6, cy - 4); x.lineTo(cx + d + 14, cy + 40); x.closePath(); x.fill(); });
    if (kind === 'farm') { x.strokeRect(cx - 44, cy - 34, 88, 68); [-18, 0, 18].forEach((d) => { x.beginPath(); x.moveTo(cx - 44, cy + d); x.lineTo(cx + 44, cy + d); x.lineWidth = 4; x.stroke(); }); x.lineWidth = 10; x.beginPath(); x.moveTo(cx - 10, cy - 34); x.lineTo(cx + 6, cy + 34); x.stroke(); }
    if (kind === 'clock') { x.beginPath(); x.arc(cx, cy, 44, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy - 30); x.moveTo(cx, cy); x.lineTo(cx + 22, cy + 8); x.stroke(); }
    x.restore(); }
  const cases = CASES.map((C) => {
    const g = add(new THREE.Group()); g.position.copy(P(C.x, C.y, 0)); const rise = new THREE.Group(); g.add(rise);
    const baseM = std('#7E2620', { roughness: 0.55, emissive: new THREE.Color(RED), emissiveIntensity: 0.12 });
    const base = rbox(rise, CW, CH, CW, 0.14, baseM); base.position.y = CH / 2;
    const plate = liveTex(720, 200); const plateM = new THREE.MeshBasicMaterial(decal({ map: plate.tex, toneMapped: false, transparent: true }));
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(CW - 0.6, (CW - 0.6) * 200 / 720), plateM); pl.position.set(0, CH / 2, CW / 2 + 0.06); rise.add(pl);
    const paintPlate = (st) => plate.paint(st, (x, w, h) => { x.fillStyle = st === 'dim' ? '#5C4A48' : '#A9271D'; x.beginPath(); x.roundRect(0, 0, w, h, 26); x.fill(); drawIcon(x, 110, h / 2, C.icon, '#FFE6DC');
      font(x, 70, 800); x.fillStyle = '#FFF1EA'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(C.name, 200, h / 2 + 4); });
    paintPlate('n');
    const glass = new THREE.Group(); glass.position.y = CH + 0.05; rise.add(glass);
    const gM = new THREE.MeshStandardMaterial({ color: '#FFC2B4', transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide });
    const gb = new THREE.Mesh(new THREE.BoxGeometry(CW - 0.5, GH, CW - 0.5), gM); gb.position.y = GH / 2; glass.add(gb);
    const eM = new THREE.LineBasicMaterial({ color: '#FF8A78', transparent: true, opacity: 0.9 }); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(CW - 0.48, GH, CW - 0.48)), eM); ed.position.y = GH / 2; glass.add(ed);
    const lidP = new THREE.Group(); lidP.position.set(0, CH + 0.05 + GH, -(CW - 0.5) / 2); rise.add(lidP);
    const lidM = std('#B3271C', { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.2 }); const lid = rbox(lidP, CW - 0.2, 0.36, CW - 0.2, 0.1, lidM); lid.position.set(0, 0.2, (CW - 0.5) / 2);
    const cs = { g, pos: [C.x, C.y], name: C.name, top: (dz = 0) => [C.x, C.y, CH + GH + 0.8 + dz], floor: () => [C.x, C.y, CH + 0.6],
      // rise 0..1 (pops up), open 0..1 (lid swings back, glass sinks), o.dim 0..1 (grey, flatter), o.soft 0..1 (only a faint outline), o.pulse 0..1 (red glow)
      set(p, open = 0, o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const k = Math.min(1.06, backOut(p)), dim = clamp(o.dim ?? 0), soft = clamp(o.soft ?? 0);
        rise.scale.set(1, Math.max(0.001, k * (1 - 0.7 * soft)), 1); const op = ease(open);
        glass.scale.y = Math.max(0.02, 1 - 0.97 * op); lidP.position.y = CH + 0.05 + GH * glass.scale.y; lidP.rotation.x = 0; glass.visible = op < 0.98 && soft < 0.6;
        baseM.color.set('#7E2620').lerp(new THREE.Color('#4B4F5C'), dim); baseM.emissiveIntensity = (0.12 + 0.4 * (o.pulse ?? 0)) * (1 - dim); lidM.color.set('#B3271C').lerp(new THREE.Color('#5A5E6A'), dim);
        gM.opacity = 0.16 * (1 - soft); eM.opacity = 0.9 * (1 - 0.75 * soft) * (1 - 0.5 * dim); lid.visible = soft < 0.6; paintPlate(dim > 0.5 ? 'dim' : 'n'); plateM.opacity = 1 - 0.6 * soft; } };
    reg(() => cs.set(0)); return cs; });

  // ================= FLOATING 3D CARDS (pools: portrait 8, wide 6) =================
  const slabM = std(NAVYC, { roughness: 0.45, metalness: 0.1 });
  function makeCard(tw, th) {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt); const AR = th / tw;
    const tx = liveTex(tw, th); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const faceM = new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false })); const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), faceM); face.position.z = 0.115 + 0.04; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { g, paint: (k, fn) => tx.paint(k, fn), at: (u, v, d = 0.3) => toPlan(tilt, (u - 0.5) * curW, (0.5 - v) * curH, d), top: () => toPlan(tilt, 0, curH / 2 + 0.6, 0.2),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = w * AR; if (w !== curW || h !== curH) { slab.scale.set(w + 0.2, h + 0.2, 1); face.scale.set(w, h, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * -1.5)); g.rotation.y = o.rotY ?? 0.3; tilt.rotation.x = o.tilt ?? -0.12; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || NAVYC); faceM.opacity = o.alpha ?? 1; bodyM.transparent = (o.alpha ?? 1) < 0.999; bodyM.opacity = o.alpha ?? 1; } };
    reg(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 8 }, () => makeCard(560, 720));
  const wide = Array.from({ length: 6 }, () => makeCard(760, 420));

  // painters (portrait 560×720, wide 760×420)
  const fieldRow = (x, w, y, name, hl = 0, col = RED) => { font(x, 30, 700); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(name, 44, y); blankLine(x, 220, w - 50, y + 10);
    if (hl > 0) { x.save(); x.globalAlpha = clamp(hl); x.fillStyle = col === RED ? 'rgba(217,58,43,0.2)' : 'rgba(43,179,168,0.2)'; x.fillRect(28, y - 34, w - 56, 66); x.strokeStyle = col; x.lineWidth = 7; x.strokeRect(28, y - 34, w - 56, 66); x.restore(); } };
  const docBase = (x, w, h, title, band, n = 5, y0 = 200) => { paper(x, w, h); header(x, w, title, band, 116, title.length > 14 ? 40 : title.length > 11 ? 46 : 54); for (let i = 0; i < n; i++) blankLine(x, 50, i % 2 ? w - 150 : w - 50, y0 + i * 60); };
  const paint = {
    // sale deed: name / survey no. / boundaries fields; edited = red glow on the survey field; copy = grey photocopy look; stampA = grey stamp ring
    deed: (x, w, h, edited = 0, copy = 0, idTick = 0) => { paper(x, w, h, copy ? '#BDB6AC' : '#D9CDBE'); header(x, w, 'SALE DEED', copy ? '#6E6A66' : '#4C4A47', 116, 56);
      if (copy) { font(x, 24, 800); x.fillStyle = '#8A8178'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PHOTOCOPY', w / 2, 146); }
      fieldRow(x, w, 210, 'Name', 0); fieldRow(x, w, 290, 'Survey no.', edited); fieldRow(x, w, 370, 'Boundaries', 0); blankLine(x, 44, w - 50, 440);
      x.save(); x.strokeStyle = copy ? '#A59D94' : '#8C7D70'; x.lineWidth = 6; x.beginPath(); x.arc(w - 120, h - 150, 56, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(w - 120, h - 150, 42, 0, 7); x.stroke(); x.restore();
      if (copy) { x.fillStyle = 'rgba(120,112,104,0.08)'; for (let i = 0; i < 40; i++) x.fillRect((i * 97) % w, (i * 53) % h, 3, 3); }
      tickMark(x, 120, h - 150, idTick, 1.2); sampleMark(x, w, h, h - 34, 22); },
    agreement: (x, w, h, tag = '', tagCol = ORANGE, clause = 0) => { docBase(x, w, h, 'AGREEMENT', '#5A3F8C', 4, 190);
      if (clause > 0) { const y = 470; x.save(); x.globalAlpha = clamp(clause); x.fillStyle = 'rgba(43,179,168,0.2)'; x.fillRect(28, y - 38, w - 56, 76); x.strokeStyle = TEAL; x.lineWidth = 6; x.strokeRect(28, y - 38, w - 56, 76);
        font(x, 28, 800); x.fillStyle = '#1F6F68'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('IF THE DEAL FALLS THROUGH', w / 2, y); x.restore(); }
      if (tag) { x.fillStyle = tagCol; x.beginPath(); x.roundRect(60, h - 170, w - 120, 70, 35); x.fill(); font(x, 34, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(tag, w / 2, h - 134); }
      sampleMark(x, w, h, h - 34, 22); },
    ec: (x, w, h) => { docBase(x, w, h, 'ENCUMBRANCE CERT.', NAVYC, 0); font(x, 24, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('REGISTERED SALES · LOANS', w / 2, 160);
      for (let i = 0; i < 6; i++) { const y = 220 + i * 66; blankLine(x, 50, 160, y); blankLine(x, 200, w - 60, y); } sampleMark(x, w, h, h - 34, 22); },
    declaration: (x, w, h, tk = 0) => { docBase(x, w, h, 'WRITTEN DECLARATION', '#2F7F6E', 0); font(x, 30, 700); x.fillStyle = '#5A4A3E'; x.textAlign = 'left'; x.textBaseline = 'middle';
      x.fillText('Any earlier agreement?', 44, 200); blankLine(x, 44, w - 50, 260); blankLine(x, 44, w - 150, 320); x.fillText('Signed by the seller', 44, 400); blankLine(x, 44, w - 200, 460); tickMark(x, w - 90, 200, tk, 1.1); sampleMark(x, w, h, h - 34, 22); },
    conversion: (x, w, h, tk = 0) => { docBase(x, w, h, 'CONVERSION ORDER', '#2F7F6E', 6, 190); tickMark(x, w / 2, h - 150, tk, 1.5); sampleMark(x, w, h, h - 34, 22); },
    grey: (x, w, h, title, q = 1) => { docBase(x, w, h, title, '#6E6A66', 5, 190); if (q) { font(x, 130, 700, 'C'); x.fillStyle = 'rgba(217,58,43,0.75)'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h - 170); } sampleMark(x, w, h, h - 34, 22); },
    token: (x, w, h, locked = 0) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); header(x, w, 'TOKEN PAYMENT', locked > 0.5 ? '#2F7F6E' : '#8E2A22', 116, 50);
      font(x, 80, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 60, 270); blankLine(x, 130, w - 60, 290, '#A89886', 8);
      font(x, 34, 800); x.textAlign = 'center'; x.fillStyle = locked > 0.5 ? TEAL : RED; if (locked > 0.5) { x.fillText('AFTER THE', w / 2, 420); x.fillText('PAPERS ARE CHECKED', w / 2, 466); } else { x.fillText('PAY NOW?', w / 2, 440); }
      sampleMark(x, w, h, h - 34, 22); },
    bubble: (x, w, h, text, grey = 0) => { const c = grey ? '#6C6A70' : '#B3271C'; x.fillStyle = c; x.beginPath(); x.roundRect(8, 8, w - 16, h - 110, 60); x.fill(); x.beginPath(); x.moveTo(120, h - 104); x.lineTo(90, h - 20); x.lineTo(210, h - 104); x.fill();
      font(x, text.length > 22 ? 60 : 72, 700, 'C'); x.fillStyle = grey ? '#D8D4D0' : '#FFF4EE'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const ws = text.split(' '); const lines = text.length > 18 ? [ws.slice(0, Math.ceil(ws.length / 2)).join(' '), ws.slice(Math.ceil(ws.length / 2)).join(' ')] : [text]; lines.forEach((s, i) => x.fillText(s, w / 2, (h - 102) / 2 + 8 + (i - (lines.length - 1) / 2) * 74)); },
    slow: (x, w, h) => { x.fillStyle = '#163E45'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = TEAL; x.lineWidth = 14; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 34); x.stroke();
      font(x, 34, 800); x.fillStyle = '#7FE0D6'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SOMETHING FEELS RUSHED?', w / 2, 110); font(x, 120, 700, 'C'); x.fillStyle = '#fff'; x.fillText('slow down', w / 2, 250); },
    papers: (x, w, h) => { docBase(x, w, h, 'FULL SET OF PAPERS', '#2F5F92', 6, 190); sampleMark(x, w, h, h - 34, 22); },
  };

  // ================= FAINT GHOST PAWNS (faceless, no people) =================
  const PST = { ghost: ['#DCE6F2', '#9FC3E8'], red: ['#E0584A', RED], teal: ['#5CC9BE', TEAL], grey: ['#8C919C', '#555'] };
  const pawns = [0, 1].map(() => { const g = add(new THREE.Group());
    const m = new THREE.MeshStandardMaterial({ color: '#DCE6F2', transparent: true, opacity: 0.7, roughness: 0.35, emissive: new THREE.Color('#9FC3E8'), emissiveIntensity: 0.35, depthWrite: false });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.4, 24), m); base.position.y = 0.2; g.add(base);
    const body = new THREE.Mesh(new THREE.LatheGeometry([[0.75, 0], [0.55, 0.3], [0.38, 1.4], [0.3, 2.6], [0.55, 2.75], [0.0, 2.8]].map(([a, b]) => new THREE.Vector2(a, b)), 24), m); body.position.y = 0.4; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 16), m); head.position.y = 3.75; g.add(head);
    const pw = { g, pos: [0, 0, 0], top: () => [pw.pos[0], pw.pos[1], (pw.pos[2] || 0) + 5.2 * (pw.sc || 1)],
      set(p, pos = [15, 20, 0.3], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; pw.pos = pos; pw.sc = o.scale ?? 1; const k = backOut(p);
        g.position.copy(P(pos[0], pos[1], (pos[2] ?? 0.3) + 1.2 * (1 - Math.min(1, k)))); g.scale.setScalar(Math.max(0.001, pw.sc * Math.min(1.05, k)));
        const st = PST[o.state || 'ghost']; m.color.set(st[0]); m.emissive.set(st[1]); m.emissiveIntensity = o.state === 'red' || o.state === 'teal' ? 0.5 : 0.35; m.opacity = 0.72 * (o.alpha ?? 1) * Math.min(1, p * 1.5); } };
    reg(() => { g.visible = false; }); return pw; });

  // ================= COUNTER BLOCKS (no people) =================
  function counter(cx, cy, text, roofCol) { const g = add(new THREE.Group()); g.position.copy(P(cx, cy, 0)); g.rotation.y = 0.0; const r = new THREE.Group(); g.add(r);
    const wallM = std('#E9DECF', { roughness: 0.85 }), roofM = std(roofCol, { roughness: 0.6 }), winM = std('#2B3442', { roughness: 0.4 }), ledgeM = std('#9B6A43', { roughness: 0.6 });
    mbox(r, 4.2, 3.6, 2.8, wallM, 0, 1.8, 0); mbox(r, 4.7, 0.3, 3.2, roofM, 0, 3.75, 0); mbox(r, 2.6, 1.4, 0.1, winM, 0, 2.1, 1.45); mbox(r, 3.2, 0.18, 0.8, ledgeM, 0, 1.35, 1.75);
    const grille = std('#C9D2DE', { roughness: 0.4, metalness: 0.4 }); for (let i = -2; i <= 2; i++) mbox(r, 0.06, 1.4, 0.06, grille, i * 0.5, 2.1, 1.56);
    const lt = label(text, NAVYC, '#fff', roofCol === TEAL ? TEAL : ORANGE, 1024, 200, text.length > 18 ? 62 : 70); const lb = rbox(r, 4.6, 0.95, 0.2, 0.06, std('#20324A')); lb.position.set(0, 4.55, 1.0);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(4.45, 0.87), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 4.55, 1.0 + 0.15); r.add(f);
    const o = { pos: [cx, cy], top: () => [cx, cy, 5.6], window: () => [cx, cy - 1.6, 2.2], set(p) { p = clamp(p); g.visible = p > 0.01; r.scale.set(1, Math.max(0.001, Math.min(1.08, backOut(p))), 1); } };
    reg(() => o.set(0)); return o; }
  const offices = [counter(12.6, 5.0, 'SUB-REGISTRAR OFFICE', '#2F5F92'), counter(18.0, 5.0, 'REVENUE DEPARTMENT', '#2F7F6E')];

  // ---- dotted teal links from a point (the deed card above case 1) to each office window
  const linkM = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true }); const NL = 30;
  function dotted(pts) { const cv = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => P(x, y, z)), false, 'catmullrom', 0.5);
    const dots = Array.from({ length: NL }, (_, i) => { const d = add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), linkM)); d.position.copy(cv.getPoint((i + 0.5) / NL)); return d; });
    const l = { set(p) { p = clamp(p); dots.forEach((d, i) => (d.visible = p >= (i + 1) / NL)); } }; reg(() => l.set(0)); return l; }
  const links = [dotted([[8.0, 6.8, 6.4], [10.2, 5.2, 6.6], [12.2, 3.6, 3.4]]), dotted([[8.0, 6.8, 6.4], [13, 4.6, 7.8], [17.6, 3.6, 3.4]])];

  // ---- magnifier (lens faces +z world = toward the road)
  const mgG = add(new THREE.Group());
  { const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 12, 40), std('#2E3B4E', { roughness: 0.35, metalness: 0.5 })); rim.castShadow = true; mgG.add(rim);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(1.0, 36), new THREE.MeshStandardMaterial({ color: '#BFE6F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false })); mgG.add(gl);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.9, 12), std(TEAL, { roughness: 0.5 })); hd.position.set(0.95, -1.55, 0); hd.rotation.z = 0.55; hd.castShadow = true; mgG.add(hd); }
  const magnifier = { set(p, pos = [10, 14, 5], rotY = 0.2) { p = clamp(p); mgG.visible = p > 0.01; if (!mgG.visible) return; mgG.position.copy(P(pos[0], pos[1], pos[2])); mgG.rotation.set(0, rotY, 0); mgG.scale.setScalar(Math.max(0.001, 1.2 * Math.min(1, backOut(p)))); } };
  reg(() => magnifier.set(0));

  // ---- mini EC rail (beside case 2): bar + five small blocks + a ghost "unregistered agreement" block hovering off the rail
  const rlG = add(new THREE.Group()); rlG.position.copy(P(13.0, 10.0, 8.4)); rlG.rotation.y = 0.08;
  const rlBarM = std('#E9DECF', { roughness: 0.45, metalness: 0.15 }); const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 8.4, 14), rlBarM); bar.rotation.z = Math.PI / 2; bar.position.x = 4.2; rlG.add(bar);
  const rlBlocks = [0.6, 2.2, 3.8, 5.4, 7.0].map((bx, i) => { const m = std(['#2F5F92', '#5A3F8C', '#2F7F6E', '#2F5F92', '#5A3F8C'][i], { roughness: 0.5 }); const b = rbox(rlG, 1.1, 1.2, 0.5, 0.08, m); b.position.set(bx + 0.4, -0.85, 0); return b; });
  const ghM = new THREE.MeshStandardMaterial({ color: '#5A2630', transparent: true, opacity: 0.55, depthWrite: false, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 });
  const ghG = new THREE.Group(); rlG.add(ghG); const ghB = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.8, 0.5, 3, 0.1), ghM); ghG.add(ghB);
  const ghLt = liveTex(640, 360); ghLt.paint('g', (x, w, h) => { x.setLineDash([22, 14]); x.strokeStyle = 'rgba(255,170,155,0.95)'; x.lineWidth = 10; x.strokeRect(14, 14, w - 28, h - 28); x.setLineDash([]);
    font(x, 62, 800); x.fillStyle = '#FFE2DC'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('UNREGISTERED', w / 2, h / 2 - 38); x.fillText('AGREEMENT', w / 2, h / 2 + 44); });
  const ghF = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.7), new THREE.MeshBasicMaterial(decal({ map: ghLt.tex, transparent: true, toneMapped: false, depthWrite: false }))); ghF.position.z = 0.3; ghG.add(ghF);
  const miniRail = { ghostAt: () => toPlan(ghG, 0, 1.3, 0.3), mid: () => toPlan(rlG, 4.2, 0.6, 0),
    set(p, ghost = 0, t = 0) { p = clamp(p); rlG.visible = p > 0.01; if (!rlG.visible) return; const k = ease(p); bar.scale.y = Math.max(0.01, k); bar.position.x = 4.2 * k;
      rlBlocks.forEach((b, i) => { const a = clamp(p * 6 - i - 0.5); b.visible = a > 0.01; b.scale.setScalar(Math.max(0.001, backOut(a))); });
      ghG.visible = ghost > 0.01; ghG.position.set(4.6, -3.2 - 0.25 * Math.sin(t * 1.4), 0.9); ghG.rotation.z = 0.08 * Math.sin(t * 0.9); ghG.scale.setScalar(Math.max(0.001, ease(ghost))); ghM.opacity = 0.55 * ghost; } };
  reg(() => miniRail.set(0));

  // ---- neighbour house with a teal speech-bubble icon (no people)
  const nbG = add(new THREE.Group()); nbG.position.copy(P(27.0, 20.0, 0)); nbG.rotation.y = -0.35; const nbR = new THREE.Group(); nbG.add(nbR);
  { const wm = std('#F4E6D4', { roughness: 0.85 }), tm = std('#C98A5E', { roughness: 0.7 }); mbox(nbR, 3.6, 3.2, 3.6, wm, 0, 1.6, 0); mbox(nbR, 4.0, 0.3, 4.0, tm, 0, 3.35, 0);
    mbox(nbR, 0.9, 1.9, 0.08, std('#7A4A2C'), 0, 0.95, 1.82); mbox(nbR, 0.9, 0.8, 0.08, std('#F3C68C', { emissive: new THREE.Color('#F0B060'), emissiveIntensity: 0.25 }), 1.1, 2.1, 1.82); }
  const bbG = new THREE.Group(); nbG.add(bbG); bbG.position.set(0, 5.2, 0.6);
  { const bm = std(TEAL, { roughness: 0.45, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3 }); rbox(bbG, 2.4, 1.5, 0.5, 0.35, bm); const tail = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.8, 4), bm); tail.position.set(-0.5, -0.95, 0); tail.rotation.z = 0.5; bbG.add(tail);
    const dm = new THREE.MeshBasicMaterial({ color: '#FFFFFF', toneMapped: false }); [-0.6, 0, 0.6].forEach((dx) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), dm); d.position.set(dx, 0, 0.3); bbG.add(d); }); }
  const neighbour = { top: () => toPlan(nbG, 0, 6.6, 0.6), set(p, bubble = 0, t = 0) { p = clamp(p); nbG.visible = p > 0.01; if (!nbG.visible) return; nbR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    bbG.visible = bubble > 0.01; bbG.scale.setScalar(Math.max(0.001, backOut(bubble))); bbG.position.y = 5.2 + 0.15 * Math.sin(t * 2); } };
  reg(() => neighbour.set(0));

  // ---- farm diorama (on case 3's floor once it opens): green patch + furrows + 3×3 pegs + a rough road; outline red (unconverted?) or teal
  const C3 = CASES[2]; const fmG = add(new THREE.Group()); fmG.position.copy(P(C3.x, C3.y, CH + 0.58)); const fmR = new THREE.Group(); fmG.add(fmR);
  { const gm = std('#5E8F3A', { roughness: 0.95 }); const patch = rbox(fmR, 5.6, 0.3, 5.6, 0.08, gm); patch.position.y = 0.15;
    const fm = std('#4A7530', { roughness: 0.95 }); for (let i = 0; i < 7; i++) mbox(fmR, 5.2, 0.08, 0.16, fm, 0, 0.34, -2.4 + i * 0.8);
    const road = mbox(fmR, 1.0, 0.1, 5.7, std('#A88A66', { roughness: 1 }), 0.3, 0.37, 0); road.rotation.y = 0.12;
    const pm = std('#8A6A4A', { roughness: 0.7 }), cm = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 });
    [-1.9, 0, 1.9].forEach((gx) => [-1.9, 0, 1.9].forEach((gz) => { if (gx === 0) return; const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.8, 8), pm); pg.position.set(gx + (gx < 0 ? -0.3 : 0.6), 0.7, gz); fmR.add(pg);
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), cm); c.position.set(gx + (gx < 0 ? -0.3 : 0.6), 1.12, gz); fmR.add(c); })); }
  const fmLineM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.6 }); const fmLine = new THREE.Group(); fmR.add(fmLine);
  [[0, 2.95, 6.1, 0.14], [0, -2.95, 6.1, 0.14], [2.95, 0, 0.14, 6.1], [-2.95, 0, 0.14, 6.1]].forEach(([x, z, w, d]) => mbox(fmLine, w, 0.2, d, fmLineM, x, 0.42, z));
  const farm = { top: () => [C3.x, C3.y, CH + 3.2], set(p, redA = 0, teal = 0, pulse = 0) { p = clamp(p); fmG.visible = p > 0.01; if (!fmG.visible) return; fmR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    fmLine.visible = redA > 0.01 || teal > 0.01; const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(teal)); fmLineM.color.copy(c); fmLineM.emissive.copy(c); fmLineM.emissiveIntensity = 0.4 + 0.5 * pulse; fmLine.scale.set(1, Math.max(0.001, Math.max(redA, teal)), 1); } };
  reg(() => farm.set(0));

  // ---- approved layout plan board on an easel (behind the centre plot, left of case 4)
  const ezG = add(new THREE.Group()); ezG.position.copy(P(13.2, 33.0, 0)); ezG.rotation.y = 0.12; const ezR = new THREE.Group(); ezG.add(ezR);
  { const lm = std('#6B4A34', { roughness: 0.6 }); [[-2.2, 0.12], [2.2, -0.12]].forEach(([dx, rz]) => { const l = mbox(ezR, 0.22, 7.6, 0.22, lm, dx, 3.7, 0.3); l.rotation.z = rz; }); const bl = mbox(ezR, 0.22, 6.4, 0.22, lm, 0, 3.1, -1.2); bl.rotation.x = -0.35; mbox(ezR, 5.2, 0.22, 0.5, lm, 0, 1.6, 0.55); }
  const ezLt = liveTex(760, 600); const ezBack = rbox(ezR, 5.6, 4.5, 0.2, 0.08, std('#D6CCBE')); ezBack.position.set(0, 4.05, 0.62);
  const ezF = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 4.3), new THREE.MeshStandardMaterial(decal({ map: ezLt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: ezLt.tex, emissiveIntensity: 0.15 }))); ezF.position.set(0, 4.05, 0.62 + 0.15); ezR.add(ezF);
  const paintLayout = (hl) => ezLt.paint('L' + Math.round(hl * 10), (x, w, h) => { paper(x, w, h); header(x, w, 'APPROVED LAYOUT PLAN', '#2F7F6E', 96, 44);
    x.fillStyle = '#D8CBB8'; x.fillRect(40, 320, w - 80, 46); x.fillRect(w / 2 - 23, 120, 46, 400);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const bx = 50 + c * 112 + (c >= 3 ? 26 : 0), by = r ? 384 : 134; const on = r === 0 && c === 4 && hl > 0; x.fillStyle = on ? `rgba(43,179,168,${0.25 + 0.5 * hl})` : '#F2EADF'; x.fillRect(bx, by, 94, 170); x.strokeStyle = on ? TEAL : '#A89886'; x.lineWidth = on ? 8 : 4; x.strokeRect(bx, by, 94, 170); }
    sampleMark(x, w, h, h - 30, 22); });
  paintLayout(0);
  const layout = { top: () => toPlan(ezR, 0, 6.9, 0.8), hlAt: () => toPlan(ezR, (50 + 4 * 112 + 26 + 47) / 760 * 5.4 - 2.7, 4.05 + (0.5 - (134 + 85) / 600) * 4.3, 0.9),
    set(p, hl = 0) { p = clamp(p); ezG.visible = p > 0.01; if (!ezG.visible) return; ezR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); paintLayout(clamp(hl)); } };
  reg(() => layout.set(0));

  // ---- "TODAY ONLY" clock (rises out of case 4): post + disc + face + hand + red ring (teal when stopped)
  const C4 = CASES[3]; const ckG = add(new THREE.Group()); ckG.position.copy(P(C4.x, C4.y, CH + 0.58)); ckG.rotation.y = -0.25; const ckR = new THREE.Group(); ckG.add(ckR);
  const ckBodyM = std('#20324A', { roughness: 0.4, metalness: 0.2 }); mbox(ckR, 0.5, 3.4, 0.5, ckBodyM, 0, 1.7, 0); rbox(ckR, 2.2, 0.3, 1.6, 0.08, ckBodyM).position.set(0, 0.15, 0);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.55, 48), ckBodyM); disc.rotation.x = Math.PI / 2; disc.position.set(0, 5.6, 0); disc.castShadow = true; ckR.add(disc);
  const ringM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.6, roughness: 0.4 }); const ring = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.16, 12, 56), ringM); ring.position.set(0, 5.6, 0.2); ckR.add(ring);
  const ckLt = liveTex(600, 600); ckLt.paint('f', (x, w, h) => { x.fillStyle = PAPER; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 4, 0, 7); x.fill();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.strokeStyle = '#2A2420'; x.lineWidth = i % 3 ? 6 : 12; x.beginPath(); x.moveTo(w / 2 + Math.sin(a) * 250, h / 2 - Math.cos(a) * 250); x.lineTo(w / 2 + Math.sin(a) * 280, h / 2 - Math.cos(a) * 280); x.stroke(); }
    font(x, 60, 800); x.fillStyle = RED; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TODAY', w / 2, h / 2 + 100); x.fillText('ONLY', w / 2, h / 2 + 165); });
  const ckF = new THREE.Mesh(new THREE.CircleGeometry(2.45, 48), new THREE.MeshBasicMaterial(decal({ map: ckLt.tex, toneMapped: false }))); ckF.position.set(0, 5.6, 0.28 + 0.05); ckR.add(ckF);
  const handM = std('#2A2420', { roughness: 0.4 }); const hands = [[0.16, 2.0], [0.2, 1.4]].map(([wd, ln]) => { const pv = new THREE.Group(); pv.position.set(0, 5.6, 0.42); ckR.add(pv); const hd = mbox(pv, wd, ln, 0.08, handM, 0, ln / 2 - 0.2, 0); hd.castShadow = false; return pv; });
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), std(ORANGE)); hub.position.set(0, 5.6, 0.48); ckR.add(hub);
  const clock = { face: () => toPlan(ckR, 0, 5.6, 0.5), top: () => toPlan(ckR, 0, 8.6, 0),
    set(p, ang = 0, teal = 0, pulse = 0) { p = clamp(p); ckG.visible = p > 0.01; if (!ckG.visible) return; ckR.scale.setScalar(Math.max(0.001, Math.min(1.06, backOut(p)))); hands[0].rotation.z = -ang; hands[1].rotation.z = -ang / 12 - 1.0;
      const c = new THREE.Color(RED).lerp(new THREE.Color(TEAL), clamp(teal)); ringM.color.copy(c); ringM.emissive.copy(c); ringM.emissiveIntensity = 0.45 + 0.6 * pulse; } };
  reg(() => clock.set(0));

  // ---- token card on a spring (anchored at the clock post, pulling toward the plot) + a teal padlock that holds it
  const spG = add(new THREE.Group()); spG.position.copy(P(21.6, 30.0, 3.4)); spG.rotation.y = Math.atan2(26 - 30.0, 17.5 - 21.6);   // points toward the plot's back-right corner
  class Helix extends THREE.Curve { getPoint(u, v = new THREE.Vector3()) { const a = u * Math.PI * 2 * 9; return v.set(u, 0.35 * Math.cos(a), 0.35 * Math.sin(a)); } }
  const spM = std('#C9D2DE', { roughness: 0.3, metalness: 0.7 }); const spring = new THREE.Mesh(new THREE.TubeGeometry(new Helix(), 240, 0.06, 6, false), spM); spG.add(spring);
  const anchor = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), ckBodyM); spG.add(anchor);
  const tkG = new THREE.Group(); spG.add(tkG); const tkLt = liveTex(560, 720); const tkS = rbox(tkG, 2.5, 3.2, 0.2, 0.08, std(NAVYC, { roughness: 0.45 }));
  const tkF = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 3.04), new THREE.MeshBasicMaterial(decal({ map: tkLt.tex, toneMapped: false }))); tkF.position.z = 0.15; tkG.add(tkF);
  // padlock
  const lkG = new THREE.Group(); tkG.add(lkG); const lkM = std(TEAL, { roughness: 0.4, metalness: 0.2, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.3 });
  rbox(lkG, 1.2, 1.0, 0.5, 0.12, lkM).position.y = 0; const shk = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.1, 10, 22, Math.PI), spM); shk.position.y = 0.5; lkG.add(shk);
  [-0.38, 0.38].forEach((dx) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10), spM); l.position.set(dx, 0.4, 0); lkG.add(l); }); lkG.position.set(0, -1.9, 0.35);
  const token = { card: () => toPlan(tkG, 0, 0, 0.3), lock: () => toPlan(lkG, 0, 0.6, 0.3),
    set(p, stretch = 0, locked = 0, lockA = 0) { p = clamp(p); spG.visible = p > 0.01; if (!spG.visible) return; const L = 1.5 + 3.2 * clamp(stretch) * Math.min(1, p);
      spring.scale.set(L, 1, 1); tkG.position.set(L + 1.3, 0, 0); tkG.rotation.set(0, -spG.rotation.y + 0.3, 0.04 * Math.sin(stretch * 40)); tkG.scale.setScalar(Math.max(0.001, backOut(p)));
      tkLt.paint('t' + (locked > 0.5 ? 1 : 0), (x, w, h) => paint.token(x, w, h, locked)); lkG.visible = lockA > 0.01; lkG.scale.setScalar(Math.max(0.001, backOut(lockA))); shk.position.y = 0.5 + 0.35 * (1 - clamp(locked)); } };
  reg(() => token.set(0));

  // ================= PROTECTION ROW (ch5) =================
  // advocate desk: desk + lamp + stamp (no people)
  const dkG = add(new THREE.Group()); dkG.position.copy(P(11.0, 7.6, 0)); dkG.rotation.y = 0.1; const dkR = new THREE.Group(); dkG.add(dkR);
  { const wm = std('#8A5A3A', { roughness: 0.6 }), mm = std('#2E3B4E', { roughness: 0.4, metalness: 0.4 }); mbox(dkR, 4.2, 0.25, 2.2, wm, 0, 2.5, 0); [[-1.9, -0.9], [1.9, -0.9], [-1.9, 0.9], [1.9, 0.9]].forEach(([x, z]) => mbox(dkR, 0.2, 2.4, 0.2, wm, x, 1.2, z));
    const arm = mbox(dkR, 0.1, 1.5, 0.1, mm, -1.4, 3.35, -0.5); arm.rotation.z = 0.3; mbox(dkR, 0.7, 0.12, 0.7, mm, -1.4, 2.7, -0.5);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.6, 16, 1, true), std(ORANGE, { side: THREE.DoubleSide, emissive: new THREE.Color('#FFB060'), emissiveIntensity: 0.5 })); shade.position.set(-1.0, 4.0, -0.5); shade.rotation.z = -0.5; dkR.add(shade);
    const hdl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.8, 14), std('#20324A')); hdl.position.set(1.2, 3.2, 0.2); dkR.add(hdl); mbox(dkR, 0.9, 0.25, 0.9, std(TEAL), 1.2, 2.75, 0.2);
    const pap = mbox(dkR, 1.4, 0.04, 1.0, std(PAPER), 0.1, 2.66, 0.3); pap.rotation.y = 0.2; }
  const dkLt = label('OWN ADVOCATE', '#163E45', '#fff', TEAL, 900, 200, 80); const dkL = rbox(dkR, 3.6, 0.8, 0.16, 0.06, std('#163E45')); dkL.position.set(0, 1.5, 1.2);
  const dkF = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.75), new THREE.MeshBasicMaterial(decal({ map: dkLt.tex, toneMapped: false }))); dkF.position.set(0, 1.5, 1.2 + 0.13); dkR.add(dkF);
  const desk = { top: () => [11.0, 7.6, 5.2], set(p) { p = clamp(p); dkG.visible = p > 0.01; dkR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => desk.set(0));
  // paper stack
  const psG = add(new THREE.Group()); psG.position.copy(P(15.4, 7.6, 0)); const psR = new THREE.Group(); psG.add(psR);
  for (let i = 0; i < 9; i++) { const s = mbox(psR, 2.2, 0.16, 2.9, std(i % 3 === 2 ? '#E5DCCD' : PAPER, { roughness: 0.9 }), 0.05 * Math.sin(i * 2.1), 0.1 + i * 0.2, 0); s.rotation.y = 0.06 * Math.sin(i * 1.3); }
  const papers = { top: () => [15.4, 7.6, 2.6], set(p) { p = clamp(p); psG.visible = p > 0.01; psR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => papers.set(0));
  // receipt folder
  const rfG = add(new THREE.Group()); rfG.position.copy(P(19.4, 7.6, 0)); rfG.rotation.y = -0.15; const rfR = new THREE.Group(); rfG.add(rfR);
  { const fm = std('#2F7F6E', { roughness: 0.6 }); const back = mbox(rfR, 2.6, 3.2, 0.14, fm, 0, 1.75, -0.2); back.rotation.x = -0.18; mbox(rfR, 2.6, 0.3, 1.2, fm, 0, 0.15, 0.1);
    [0, 1, 2].forEach((i) => { const r = mbox(rfR, 2.1, 2.5, 0.04, std(PAPER), 0.1 * (i - 1), 1.6 + 0.1 * i, -0.05 + 0.14 * i); r.rotation.x = -0.18 + 0.03 * i; });
    const lt = label('RECEIPTS', '#163E45', '#fff', TEAL, 700, 180, 80); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.52), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 0.16, 0.72); rfR.add(f); }
  const receipts = { top: () => [19.4, 7.6, 4.0], set(p) { p = clamp(p); rfG.visible = p > 0.01; rfR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => receipts.set(0));
  // bank → owner's account pipe (right side) + a side pipe "broker / cash" that seals shut in red
  const bkG = add(new THREE.Group()); bkG.position.copy(P(0, 0, 0)); const pipeM = std('#7FD8CF', { roughness: 0.35, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 });
  const bank = new THREE.Group(); bank.position.copy(P(25.0, 25.5, 0)); bkG.add(bank);
  { const wm = std('#E9DECF'), rm = std('#2F5F92'); mbox(bank, 4.4, 3.4, 3.4, wm, 0, 1.7, 0); const roof = new THREE.Mesh(new THREE.ConeGeometry(3.3, 1.4, 4), rm); roof.rotation.y = Math.PI / 4; roof.position.y = 4.1; roof.scale.set(1, 1, 0.78); bank.add(roof);
    [-1.4, -0.47, 0.47, 1.4].forEach((dx) => mbox(bank, 0.3, 2.8, 0.3, std('#F8F2E8'), dx, 1.6, 1.85));
    const lt = label('BANK', NAVYC, '#fff', TEAL, 600, 180, 96); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.66), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 3.0, 2.05); bank.add(f); }
  const acct = new THREE.Group(); acct.position.copy(P(25.0, 15.0, 0)); bkG.add(acct);
  { const am = std('#163E45', { roughness: 0.45 }); rbox(acct, 3.6, 3.0, 2.6, 0.14, am).position.y = 1.5; const lt = liveTex(760, 560); lt.paint('a', (x, w, h) => { x.fillStyle = '#163E45'; x.fillRect(0, 0, w, h); x.strokeStyle = TEAL; x.lineWidth = 14; x.strokeRect(10, 10, w - 20, h - 20);
      font(x, 60, 800); x.fillStyle = '#7FE0D6'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('REGISTERED', w / 2, 150); x.fillText("OWNER'S", w / 2, 240); x.fillText('ACCOUNT', w / 2, 330); blankLine(x, 150, w - 150, 440, '#4F8F8A', 10); });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.43), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 1.5, 1.3 + 0.06); acct.add(f); }
  const mainPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1, 18), pipeM); mainPipe.position.copy(P(25.0, 20.2, 1.4)); mainPipe.rotation.x = Math.PI / 2; bkG.add(mainPipe);
  const flowM = new THREE.MeshBasicMaterial({ color: '#E8FFFC', toneMapped: false }); const flows = Array.from({ length: 5 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), flowM); bkG.add(d); return d; });
  const sideM = std('#9A9A9A', { roughness: 0.4, metalness: 0.3 }); const side = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 2.6, 16), sideM); side.rotation.z = Math.PI / 2; side.position.copy(P(26.6, 20.6, 1.4)); bkG.add(side);
  const sealM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.5 }); const seal = rbox(bkG, 0.5, 1.0, 1.0, 0.1, sealM); seal.position.copy(P(28.0, 20.6, 1.4));
  const sideLt = label('BROKER / CASH', '#5A1E1A', '#FFD8D0', RED, 760, 170, 76); const sideTag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.54), new THREE.MeshBasicMaterial(decal({ map: sideLt.tex, toneMapped: false, transparent: true }))); sideTag.position.copy(P(27.0, 20.4, 3.1)); sideTag.rotation.y = 0; bkG.add(sideTag);
  const bankPipe = { acct: () => [25.0, 15.0, 3.6], bank: () => [25.0, 25.5, 5.2], side: () => [28.0, 20.6, 2.2],
    set(p, flow = 0, sealA = 0, t = 0) { p = clamp(p); bkG.visible = p > 0.01; if (!bkG.visible) return; const k = Math.max(0.001, Math.min(1.06, backOut(p))); bank.scale.set(1, k, 1); acct.scale.set(1, k, 1);
      const L = 8.0 * ease(clamp(p * 1.3 - 0.2)); mainPipe.scale.y = Math.max(0.01, L); mainPipe.visible = L > 0.05; mainPipe.position.copy(P(25.0, 23.7 - L / 2 - 0.3, 1.4));
      side.visible = p > 0.5; sideTag.visible = p > 0.5; seal.visible = sealA > 0.01; seal.scale.setScalar(Math.max(0.001, backOut(sealA))); sideM.color.set('#9A9A9A').lerp(new THREE.Color('#7A3A34'), clamp(sealA));
      flows.forEach((d, i) => { const u = ((t * 0.5 + i / 5) % 1); d.visible = flow > 0.01; d.position.copy(P(25.0, 23.4 - u * 7.6, 1.4)); d.scale.setScalar(Math.max(0.001, flow)); }); } };
  reg(() => bankPipe.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 4 },
    plot: { s: 30, yaw: -0.4, pitch: 1.0, tx: 1160, ty: 600, fx: 15, fy: 20, fz: 3 },
    c1: { s: 44, yaw: -0.3, pitch: 1.05, tx: 1180, ty: 560, fx: 7.5, fy: 7.5, fz: 6 },
    c2: { s: 44, yaw: -0.15, pitch: 1.05, tx: 1180, ty: 560, fx: 22.5, fy: 9, fz: 6 },
    c3: { s: 44, yaw: -0.45, pitch: 1.05, tx: 1180, ty: 560, fx: 8, fy: 32.5, fz: 5 },
    c4: { s: 44, yaw: -0.2, pitch: 1.05, tx: 1180, ty: 560, fx: 22.5, fy: 31.5, fz: 6 },
    offices: { s: 46, yaw: -0.3, pitch: 1.05, tx: 1150, ty: 580, fx: 12, fy: 5.5, fz: 4.5 },
    row: { s: 40, yaw: -0.25, pitch: 1.02, tx: 1120, ty: 600, fx: 16, fy: 8.5, fz: 3 },
    bank: { s: 40, yaw: -0.5, pitch: 1.0, tx: 1150, ty: 580, fx: 25, fy: 20, fz: 3 } };

  const G = { root, W, outline, plot, path, cases, cards, wide, paint, pawns, offices, links, magnifier, miniRail, neighbour, farm, layout, clock, token, desk, papers, receipts, bankPipe, cams,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
