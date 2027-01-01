// Y57 property-buying-checklist kit (Property buying checklist for Hubballi-Dharwad · Paper Trail). The 30×40 tile outline with a sand plot in the
// centre (orange boundary pegs + rope); a front ROAD strip with a street DRAIN channel and a PUDDLE (red → teal); a tall 3D CHECKLIST BOARD on two legs
// (back-left) with five rows "Documents · Site · Approvals · Loan · Red flags", tick boxes that fill teal and small 3D red PENNANTS per row; floating
// 3D document cards (pools: portrait 8, wide 5) with painters (doc, photo, agreement + clause, bubble, flag, token, small); a DOCUMENTS folder and a
// LOAN folder (teal / orange, open or closed); an orange dotted SITE PATH with a walking marker; a NEIGHBOUR WALL block that can edge over the line (red);
// a 3D TAPE MEASURE along the left boundary; an APPROVED LAYOUT PLAN board on an easel + magnifier; a blank APPROVALS STAMP on a pad; a built-house block
// with a ghost plan outline and one extra room (red); a generic BANK counter (no logo, no people); an advocate desk (lamp + stamp, no people).
// Every document says "SAMPLE · NOT A REAL DOCUMENT". No fees, times, numbers, section numbers, names, survey numbers, portals, offices or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the tile top. Pass the W of a 30×40 plot.
// Flicker rule: no two surfaces share a plane — faces ≥ 0.05 ft proud of their bodies with polygonOffset; decals ≥ 0.04 ft up.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { font, sampleMark, blankLine, header, paper, tickMark } from './ec44.js';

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
const lerpC = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(k));

export const ROWS = ['Documents', 'Site', 'Approvals', 'Loan', 'Red flags'];

export function buildChecklist(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- 30×40 outline (orange strip just above the tile)
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const olG = add(new THREE.Group());
  [[15, 0.4, 29.2, 0.22], [15, 39.6, 29.2, 0.22], [0.4, 20, 0.22, 39.2], [29.6, 20, 0.22, 39.2]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), edgeM); m.position.copy(P(x, y, 0.06)); olG.add(m); });
  const outline = { set(p) { olG.visible = p > 0.01; } }; reg(() => outline.set(0));

  // ---- road strip (front) + street drain channel + puddle
  const rdG = add(new THREE.Group()); const rdR = new THREE.Group(); rdG.add(rdR);
  { const am = std('#5E6068', { roughness: 0.95 }); const road = rbox(rdR, 28.2, 0.16, 3.8, 0.06, am); road.position.copy(P(15, 2.9, 0.1));
    const lm = std('#F4EBDD', { roughness: 0.7 }); for (let i = 0; i < 7; i++) mbox(rdR, 2.0, 0.04, 0.22, lm, ...P(2.6 + i * 4.1, 2.9, 0.2).toArray());
    const rim = std('#BDB5A8', { roughness: 0.85 }), dark = std('#2E3440', { roughness: 0.6 });
    mbox(rdR, 28.2, 0.5, 0.26, rim, ...P(15, 5.0, 0.25).toArray()); mbox(rdR, 28.2, 0.5, 0.26, rim, ...P(15, 6.2, 0.25).toArray()); mbox(rdR, 28.2, 0.12, 0.96, dark, ...P(15, 5.6, 0.08).toArray()); }
  const road = { top: () => [15, 2.9, 0.8], drain: () => [22, 5.6, 0.8], set(p) { p = clamp(p); rdG.visible = p > 0.01; rdR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => road.set(0));
  const pdM = new THREE.MeshStandardMaterial(decal({ color: '#6FA6C8', roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.85, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 }));
  const pd = add(new THREE.Mesh(new THREE.CircleGeometry(1, 40), pdM)); pd.rotation.x = -Math.PI / 2; pd.position.copy(P(16.5, 9.0, 0.06));
  const pdRingM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.6 }); const pdRing = add(new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 8, 48), pdRingM)); pdRing.rotation.x = -Math.PI / 2; pdRing.position.copy(P(16.5, 9.0, 0.1));
  const puddle = { at: () => [16.5, 9.0, 0.5], set(spread = 0, teal = 0) { const s = clamp(spread); pd.visible = pdRing.visible = s > 0.01; if (!pd.visible) return; const r = 0.3 + 2.0 * ease(s) * (1 - 0.55 * clamp(teal));
    pd.scale.setScalar(r); pdRing.scale.setScalar(r + 0.08); const c = lerpC(RED, TEAL, teal); pdRingM.color.copy(c); pdRingM.emissive.copy(c); pdM.emissive.copy(c); pdM.opacity = 0.85 * (1 - 0.5 * clamp(teal)); } };
  reg(() => puddle.set(0));

  // ---- the plot (centre): sand pad + 8 orange pegs + rope
  const PX0 = 9, PX1 = 21, PY0 = 11, PY1 = 26;
  const plG = add(new THREE.Group()); const plR = new THREE.Group(); plG.add(plR);
  const pad = rbox(plR, PX1 - PX0, 0.24, PY1 - PY0, 0.1, std('#EBC79A', { roughness: 0.95 })); pad.position.copy(P((PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.12));
  const pegM = std('#8A6A4A', { roughness: 0.7 }), capM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 }), ropeM = std('#F4EBDD', { roughness: 0.7 });
  const PEGS = [[PX0, PY0], [(PX0 + PX1) / 2, PY0], [PX1, PY0], [PX1, (PY0 + PY1) / 2], [PX1, PY1], [(PX0 + PX1) / 2, PY1], [PX0, PY1], [PX0, (PY0 + PY1) / 2]];
  PEGS.forEach(([x, y]) => { const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.7, 10), pegM); pg.position.copy(P(x, y, 0.85)); pg.castShadow = true; plR.add(pg);
    const cp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), capM); cp.position.copy(P(x, y, 1.78)); plR.add(cp); });
  PEGS.forEach(([x0, y0], i) => { const [x1, y1] = PEGS[(i + 1) % 8]; const len = Math.hypot(x1 - x0, y1 - y0); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 6), ropeM);
    r.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(r); g.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, 1.3)); g.rotation.y = Math.atan2(-(y1 - y0), x1 - x0); plR.add(g); });
  const plot = { c: [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.3], box: [PX0, PY0, PX1, PY1], pegs: PEGS, top: () => [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 3.2],
    set(p, teal = 0) { p = clamp(p); plG.visible = p > 0.01; plR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); capM.color.copy(lerpC(ORANGE, TEAL, teal)); capM.emissive.copy(capM.color); } };
  reg(() => plot.set(0));

  // ---- site path: orange dots from the road → drain/puddle → into the plot → along the left boundary pegs; walking marker
  const PATH = [[15, 2.4], [15, 7.6], [11.2, 10.0], [8.2, 13.0], [8.2, 24.5]];
  const segL = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), pathLen = segL.reduce((a, b) => a + b, 0);
  const pathAt = (u) => { let d = clamp(u) * pathLen; for (let i = 0; i < segL.length; i++) { if (d <= segL[i]) { const k = d / segL[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k]; } d -= segL[i]; } return PATH[PATH.length - 1]; };
  const stopU = (i) => PATH.slice(1, i + 1).reduce((a, _, j) => a + segL[j], 0) / pathLen;   // u at PATH[i]
  const pathM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const NP = 56; const pathDots = [];
  for (let i = 0; i < NP; i++) { const [x, y] = pathAt((i + 0.5) / NP); const onRoad = y < 7; const d = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 12), pathM)); d.position.copy(P(x, y, onRoad ? (y < 4.9 ? 0.24 : 0.56) : (y > 10.9 && x > 8.9 ? 0.3 : 0.08))); pathDots.push(d); }
  const walker = add(new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.1, 16), std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 }))); walker.castShadow = true;
  const path = { at: (u) => [...pathAt(u), 1.4], stopU, set(p, hideWalker = 0) { p = clamp(p); pathDots.forEach((d, i) => (d.visible = p > 0.01 && p >= (i + 1) / NP)); walker.visible = p > 0.01 && !hideWalker;
    if (walker.visible) { const [x, y] = pathAt(p); walker.position.copy(P(x, y, 0.9)); } } };
  reg(() => path.set(0));

  // ---- neighbour wall (left of the plot): cream block; `over` slides it into the plot and turns it red
  const nwG = add(new THREE.Group()); const nwR = new THREE.Group(); nwG.add(nwR);
  const nwM = std('#F1E2CE', { roughness: 0.85 }), nwCapM = std('#C98A5E', { roughness: 0.7, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  mbox(nwR, 0.9, 2.4, 13.0, nwM, 0, 1.2, 0); mbox(nwR, 1.1, 0.22, 13.2, nwCapM, 0, 2.5, 0);
  const nwHouse = std('#F4E6D4', { roughness: 0.85 }); mbox(nwR, 3.2, 2.8, 4.2, nwHouse, -3.0, 1.4, 2.5); mbox(nwR, 3.6, 0.3, 4.6, std('#C98A5E'), -3.0, 2.95, 2.5);
  const neighbourWall = { top: () => [nwG.position.x, -nwG.position.z + 3, 3.4], set(p, over = 0) { p = clamp(p); nwG.visible = p > 0.01; if (!nwG.visible) return; nwR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    const o = ease(over); nwG.position.copy(P(6.6 + 2.2 * o, 19.5, 0)); nwM.color.copy(lerpC('#F1E2CE', '#E8A89E', o)); nwCapM.color.copy(lerpC('#C98A5E', RED, o)); nwCapM.emissiveIntensity = 0.5 * o; } };
  reg(() => neighbourWall.set(0));

  // ---- tape measure along the left boundary (case at the front-left peg, yellow-orange strip extends toward the back)
  const tpG = add(new THREE.Group()); tpG.position.copy(P(PX0 + 0.55, PY0 - 0.2, 0.25));
  const tpCase = rbox(tpG, 1.1, 1.1, 0.6, 0.18, std('#F2B705', { roughness: 0.5 })); tpCase.position.set(0, 0.55, 0); tpCase.rotation.y = Math.PI / 2;
  const tpDot = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 16), std('#2A2420')); tpDot.rotation.z = Math.PI / 2; tpDot.position.set(0.34, 0.55, 0); tpG.add(tpDot);
  const tpStripM = std('#F7D048', { roughness: 0.45, emissive: new THREE.Color('#F7D048'), emissiveIntensity: 0.15 }); const tpStrip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 1), tpStripM); tpG.add(tpStrip);
  const tpTicks = new THREE.Group(); tpG.add(tpTicks); const tkM = std('#2A2420'); for (let i = 0; i < 30; i++) mbox(tpTicks, 0.2, 0.02, 0.05, tkM, 0.05, 0.135, -0.6 - i * 0.5);
  const tape = { end: (e) => [PX0 + 0.55, PY0 - 0.2 + 0.6 + 14.6 * ease(e), 0.8], set(p, ext = 0) { p = clamp(p); tpG.visible = p > 0.01; if (!tpG.visible) return; tpG.scale.setScalar(Math.max(0.001, Math.min(1.05, backOut(p))));
    const L = 0.05 + 14.6 * ease(ext); tpStrip.scale.z = L; tpStrip.position.set(0, 0.1, -0.5 - L / 2); tpTicks.children.forEach((c, i) => (c.visible = 0.6 + i * 0.5 < L)); } };
  reg(() => tape.set(0));

  // ================= CHECKLIST BOARD (back-left) =================
  const bdG = add(new THREE.Group()); bdG.position.copy(P(25.0, 32.6, 0)); bdG.rotation.y = 0.22; const bdR = new THREE.Group(); bdG.add(bdR);
  const BW = 6.6, BH = 8.6, BZ = 2.2;
  { const lm = std('#2E3B4E', { roughness: 0.4, metalness: 0.4 }); [-BW / 2 + 0.6, BW / 2 - 0.6].forEach((dx) => { mbox(bdR, 0.26, BZ + 0.6, 0.26, lm, dx, (BZ + 0.6) / 2, -0.15); rbox(bdR, 1.2, 0.2, 1.4, 0.06, lm).position.set(dx, 0.1, -0.15); }); }
  const bdBody = rbox(bdR, BW + 0.3, BH + 0.3, 0.3, 0.12, std(NAVYC, { roughness: 0.45, metalness: 0.1 })); bdBody.position.set(0, BZ + BH / 2, 0);
  const bdLt = liveTex(700, 920); const bdFM = new THREE.MeshStandardMaterial(decal({ map: bdLt.tex, roughness: 0.7, emissive: new THREE.Color('#FFFFFF'), emissiveMap: bdLt.tex, emissiveIntensity: 0.28 }));
  const bdF = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), bdFM); bdF.position.set(0, BZ + BH / 2, 0.15 + 0.05); bdR.add(bdF);
  const ROWY = (i) => 250 + i * 136;   // canvas y of row i
  const paintBoard = (st) => bdLt.paint(JSON.stringify(st), (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D9CDBE'; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = '#163E45'; x.fillRect(0, 0, w, 150); font(x, 30, 800); x.fillStyle = '#7FE0D6'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BEFORE ANY TOKEN', w / 2, 48);
    font(x, 62, 800); x.fillStyle = '#FFFFFF'; x.fillText('MY CHECKLIST', w / 2, 104);
    ROWS.forEach((name, i) => { const y = ROWY(i), sh = clamp(st.show[i]); if (sh <= 0.01) return; x.save(); x.globalAlpha = sh;
      const tk = clamp(st.tick[i]), fl = clamp(st.flag[i]), hl = clamp(st.hl[i]);
      if (hl > 0.01) { x.save(); x.globalAlpha = sh * hl; x.fillStyle = 'rgba(239,75,6,0.14)'; x.fillRect(24, y - 58, w - 48, 116); x.restore(); }
      x.fillStyle = tk > 0.5 ? 'rgba(43,179,168,0.22)' : '#FFFFFF'; x.fillRect(60, y - 40, 80, 80); x.strokeStyle = fl > 0.5 ? RED : tk > 0.01 ? TEAL : '#8C7D70'; x.lineWidth = 9; x.strokeRect(60, y - 40, 80, 80);
      tickMark(x, 100, y, tk, 1.15);
      font(x, 66, 700, 'C'); x.fillStyle = fl > 0.5 ? RED : INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(name, 180, y + 4);
      if (i < 4) blankLine(x, 60, w - 60, y + 66, '#E4D9CA', 3); x.restore(); });
    sampleMark(x, w, h, h - 36, 22); });
  // red pennants at the right edge of each row
  const penM = std(RED, { roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.4, side: THREE.DoubleSide }), poleM = std('#E9DECF', { roughness: 0.4, metalness: 0.3 });
  const penShape = new THREE.Shape(); penShape.moveTo(0, 0); penShape.lineTo(1.2, -0.35); penShape.lineTo(0, -0.7); penShape.closePath();
  const pennants = ROWS.map((_, i) => { const g = new THREE.Group(); bdR.add(g); const ly = BZ + BH / 2 + (0.5 - ROWY(i) / 920) * BH; g.position.set(BW / 2 - 0.5, ly - 0.55, 0.5);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 8), poleM); pole.position.y = 0.8; g.add(pole);
    const fl = new THREE.Mesh(new THREE.ExtrudeGeometry(penShape, { depth: 0.05, bevelEnabled: false }), penM); fl.position.set(0.04, 1.55, 0); g.add(fl); return { g, fl }; });
  const board = { row: (i, u = 0.12) => toPlan(bdR, (u - 0.5) * BW, BZ + BH / 2 + (0.5 - ROWY(i) / 920) * BH, 0.3), top: () => toPlan(bdR, 0, BZ + BH + 0.9, 0.2), mid: () => toPlan(bdR, 0, BZ + BH / 2, 0.2),
    set(p, st = {}, t = 0) { p = clamp(p); bdG.visible = p > 0.01; if (!bdG.visible) return; bdR.scale.set(1, Math.max(0.001, Math.min(1.05, backOut(p))), 1);
      const s = { show: st.show || [1, 1, 1, 1, 1], tick: st.tick || [0, 0, 0, 0, 0], flag: st.flag || [0, 0, 0, 0, 0], hl: st.hl || [0, 0, 0, 0, 0] };
      const q = (a) => a.map((v) => Math.round(clamp(v) * 10) / 10); paintBoard({ show: q(s.show), tick: q(s.tick), flag: s.flag.map((v) => (v > 0.5 ? 1 : 0)), hl: q(s.hl) });
      bdR.rotation.z = (st.shake || 0) * 0.025 * Math.sin(t * 38);
      pennants.forEach((pn, i) => { const a = clamp(s.flag[i]); pn.g.visible = a > 0.01; pn.g.scale.setScalar(Math.max(0.001, backOut(a))); pn.fl.rotation.y = 0.25 * Math.sin(t * 5 + i); }); } };
  reg(() => board.set(0));

  // ================= FLOATING 3D CARDS (pools: portrait 8, wide 5) =================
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
  const wide = Array.from({ length: 5 }, () => makeCard(760, 420));

  // painters (portrait 560×720, wide 760×420)
  const docBase = (x, w, h, title, band, n = 5, y0 = 200) => { paper(x, w, h); header(x, w, title, band, 116, title.length > 16 ? 36 : title.length > 13 ? 42 : title.length > 10 ? 48 : 54); for (let i = 0; i < n; i++) blankLine(x, 50, i % 2 ? w - 150 : w - 50, y0 + i * 60); };
  const paint = {
    // generic blank document: title band, blank lines, optional teal tick / red "?"
    doc: (x, w, h, title, band = '#2F5F92', tk = 0, q = 0) => { docBase(x, w, h, title, band, 6, 200); tickMark(x, w / 2, h - 160, tk, 1.5);
      if (q > 0) { x.save(); x.globalAlpha = clamp(q); font(x, 130, 700, 'C'); x.fillStyle = 'rgba(217,58,43,0.8)'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h - 170); x.restore(); } sampleMark(x, w, h, h - 34, 22); },
    // wide: a dated site photo (simple plot sketch + DATED stamp; no real date)
    photo: (x, w, h) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h); x.fillStyle = '#9CC3D8'; x.fillRect(24, 24, w - 48, h - 120); x.fillStyle = '#E6C594'; x.beginPath(); x.moveTo(24, h - 96); x.lineTo(24, 230); x.lineTo(w - 24, 190); x.lineTo(w - 24, h - 96); x.fill();
      x.fillStyle = '#8A6A4A'; [120, 300, 480, 640].forEach((px2, i) => x.fillRect(px2, 200 - i * 8, 10, 60)); x.fillStyle = ORANGE; [120, 300, 480, 640].forEach((px2, i) => { x.beginPath(); x.arc(px2 + 5, 196 - i * 8, 11, 0, 7); x.fill(); });
      x.fillStyle = 'rgba(239,75,6,0.92)'; x.beginPath(); x.roundRect(w - 250, 40, 210, 60, 14); x.fill(); font(x, 30, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DATED', w - 145, 72);
      font(x, 34, 800); x.fillStyle = INKC; x.fillText('SITE PHOTO', w / 2, h - 50); },
    // agreement with an optional highlighted clause line
    agreement: (x, w, h, clause = 0) => { docBase(x, w, h, 'SALE AGREEMENT', '#5A3F8C', 4, 190);
      if (clause > 0) { const y = 480; x.save(); x.globalAlpha = clamp(clause); x.fillStyle = 'rgba(43,179,168,0.2)'; x.fillRect(28, y - 46, w - 56, 92); x.strokeStyle = TEAL; x.lineWidth = 6; x.strokeRect(28, y - 46, w - 56, 92);
        font(x, 27, 800); x.fillStyle = '#1F6F68'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('IF THE LOAN', w / 2, y - 16); x.fillText("ISN'T APPROVED…", w / 2, y + 18); x.restore(); }
      sampleMark(x, w, h, h - 34, 22); },
    bubble: (x, w, h, text, grey = 1) => { const c = grey ? '#6C6A70' : '#B3271C'; x.fillStyle = c; x.beginPath(); x.roundRect(8, 8, w - 16, h - 110, 60); x.fill(); x.beginPath(); x.moveTo(120, h - 104); x.lineTo(90, h - 20); x.lineTo(210, h - 104); x.fill();
      font(x, 70, 700, 'C'); x.fillStyle = grey ? '#E4E0DC' : '#FFF4EE'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, (h - 102) / 2 + 8); },
    // wide red-flag card: flag icon + two short lines
    flag: (x, w, h, l1, l2 = '') => { x.fillStyle = '#5A1E1A'; x.beginPath(); x.roundRect(0, 0, w, h, 36); x.fill(); x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 32); x.stroke();
      x.fillStyle = '#E9DECF'; x.fillRect(70, 90, 10, 240); x.fillStyle = RED; x.beginPath(); x.moveTo(80, 92); x.lineTo(200, 140); x.lineTo(80, 188); x.fill();
      font(x, 50, 800); x.fillStyle = '#FFE2DC'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(l1, 250, l2 ? 170 : 210); if (l2) x.fillText(l2, 250, 250); },
    token: (x, w, h, ok = 0) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); header(x, w, 'TOKEN', ok > 0.5 ? '#2F7F6E' : '#8E2A22', 116, 56);
      font(x, 80, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 60, 270); blankLine(x, 130, w - 60, 290, '#A89886', 8);
      font(x, 34, 800); x.textAlign = 'center'; x.fillStyle = ok > 0.5 ? TEAL : '#8E2A22'; if (ok > 0.5) { x.fillText('AFTER THE BANK', w / 2, 420); x.fillText('SAYS YES', w / 2, 466); } else { x.fillText('WAIT', w / 2, 440); }
      sampleMark(x, w, h, h - 34, 22); },
    // wide small doc (ID / income / statements)
    small: (x, w, h, title, band = '#2F5F92') => { paper(x, w, h); x.fillStyle = band; x.fillRect(0, 0, 150, h); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.arc(75, h / 2 - 30, 34, 0, 7); x.fill(); x.fillRect(35, h / 2 + 20, 80, 50);
      font(x, title.length > 11 ? 44 : 54, 800); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(title, 190, 110); blankLine(x, 190, w - 50, 200); blankLine(x, 190, w - 150, 260); sampleMark(x, w, h, h - 40, 20); },
  };

  // ================= FOLDERS (documents: teal; loan: orange) =================
  function folder(text, col) { const g = add(new THREE.Group()); const r = new THREE.Group(); g.add(r);
    const fm = std(col, { roughness: 0.6 }); const back = mbox(r, 3.0, 0.14, 2.3, fm, 0, 0.07, 0);
    const papersG = new THREE.Group(); r.add(papersG); [0, 1, 2, 3].forEach((i) => { const s = mbox(papersG, 2.6, 0.05, 2.0, std(i % 2 ? '#EFE6D8' : PAPER, { roughness: 0.9 }), 0.03 * (i - 1.5), 0.17 + 0.07 * i, 0.02 * i); s.rotation.y = 0.03 * (i - 1.5); });
    const hinge = new THREE.Group(); hinge.position.set(0, 0.2, -1.15); r.add(hinge); const front = mbox(hinge, 3.0, 0.14, 2.3, fm, 0, 0.07, 1.15);
    const lt = label(text, '#163E45', '#fff', col, 900, 200, text.length > 10 ? 66 : 80); const f = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.53), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.rotation.x = -Math.PI / 2; f.position.set(0, 0.15 + 0.03, 1.45); hinge.add(f);
    const o = { pos: [0, 0, 0], top: () => [o.pos[0], o.pos[1], o.pos[2] + 1.6],
      set(p, pos = [15, 20, 0.3], open = 0, rotY = 0.2, fill = 1) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; o.pos = pos; g.position.copy(P(pos[0], pos[1], pos[2])); g.rotation.set(0, rotY, 0);
        g.scale.setScalar(Math.max(0.001, 1.25 * Math.min(1.05, backOut(p)))); hinge.rotation.x = -2.6 * ease(open); papersG.visible = fill > 0.01; papersG.scale.set(1, Math.max(0.01, fill), 1); } };
    reg(() => o.set(0)); return o; }
  const docFolder = folder('DOCUMENTS', TEAL), loanFolder = folder('LOAN PAPERS', ORANGE);

  // ---- magnifier (lens faces +z world = toward the road)
  const mgG = add(new THREE.Group());
  { const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 12, 40), std('#2E3B4E', { roughness: 0.35, metalness: 0.5 })); rim.castShadow = true; mgG.add(rim);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(1.0, 36), new THREE.MeshStandardMaterial({ color: '#BFE6F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false })); mgG.add(gl);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.9, 12), std(TEAL, { roughness: 0.5 })); hd.position.set(0.95, -1.55, 0); hd.rotation.z = 0.55; hd.castShadow = true; mgG.add(hd); }
  const magnifier = { set(p, pos = [10, 14, 5], rotY = 0.2) { p = clamp(p); mgG.visible = p > 0.01; if (!mgG.visible) return; mgG.position.copy(P(pos[0], pos[1], pos[2])); mgG.rotation.set(0, rotY, 0); mgG.scale.setScalar(Math.max(0.001, 1.1 * Math.min(1, backOut(p)))); } };
  reg(() => magnifier.set(0));

  // ---- approved layout plan board on an easel (behind the plot)
  const ezG = add(new THREE.Group()); ezG.position.copy(P(14.6, 32.2, 0)); ezG.rotation.y = 0.14; const ezR = new THREE.Group(); ezG.add(ezR);
  { const lm = std('#6B4A34', { roughness: 0.6 }); [[-2.2, 0.12], [2.2, -0.12]].forEach(([dx, rz]) => { const l = mbox(ezR, 0.22, 7.6, 0.22, lm, dx, 3.7, 0.3); l.rotation.z = rz; }); const bl = mbox(ezR, 0.22, 6.4, 0.22, lm, 0, 3.1, -1.2); bl.rotation.x = -0.35; mbox(ezR, 5.2, 0.22, 0.5, lm, 0, 1.6, 0.55); }
  const ezLt = liveTex(760, 600); const ezBack = rbox(ezR, 5.6, 4.5, 0.2, 0.08, std('#D6CCBE')); ezBack.position.set(0, 4.05, 0.62);
  const ezF = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 4.3), new THREE.MeshStandardMaterial(decal({ map: ezLt.tex, roughness: 0.8, emissive: new THREE.Color('#FFFFFF'), emissiveMap: ezLt.tex, emissiveIntensity: 0.18 }))); ezF.position.set(0, 4.05, 0.62 + 0.15); ezR.add(ezF);
  const HLC = 4;   // highlighted plot column (top row)
  const paintLayout = (hl, road) => ezLt.paint('L' + Math.round(hl * 10) + '_' + Math.round(road * 10), (x, w, h) => { paper(x, w, h); header(x, w, 'APPROVED LAYOUT PLAN', '#2F7F6E', 96, 44);
    x.fillStyle = road > 0.01 ? `rgba(239,75,6,${0.25 + 0.5 * road})` : '#D8CBB8'; x.fillRect(40, 320, w - 80, 46); x.fillStyle = '#D8CBB8'; x.fillRect(w / 2 - 23, 120, 46, 400);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const bx = 50 + c * 112 + (c >= 3 ? 26 : 0), by = r ? 384 : 134; const on = r === 0 && c === HLC && hl > 0; x.fillStyle = on ? `rgba(43,179,168,${0.25 + 0.5 * hl})` : '#F2EADF'; x.fillRect(bx, by, 94, 170); x.strokeStyle = on ? TEAL : '#A89886'; x.lineWidth = on ? 8 : 4; x.strokeRect(bx, by, 94, 170); }
    sampleMark(x, w, h, h - 30, 22); });
  paintLayout(0, 0);
  const layout = { top: () => toPlan(ezR, 0, 6.9, 0.8), hlAt: () => toPlan(ezR, (50 + HLC * 112 + 26 + 47) / 760 * 5.4 - 2.7, 4.05 + (0.5 - (134 + 85) / 600) * 4.3, 0.9), roadAt: () => toPlan(ezR, -1.2, 4.05 + (0.5 - 343 / 600) * 4.3, 0.9),
    lens: () => { const v = toPlan(ezR, (50 + HLC * 112 + 26 + 47) / 760 * 5.4 - 2.7, 4.05 + (0.5 - (134 + 85) / 600) * 4.3, 1.6); return v; },
    set(p, hl = 0, road = 0) { p = clamp(p); ezG.visible = p > 0.01; if (!ezG.visible) return; ezR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); paintLayout(clamp(hl), clamp(road)); } };
  reg(() => layout.set(0));

  // ---- blank approvals stamp on a pad (right of the easel): base + blank card + stamp head that presses down; teal imprint after the press
  const stG = add(new THREE.Group()); stG.position.copy(P(19.8, 29.6, 0)); stG.rotation.y = -0.1; const stR = new THREE.Group(); stG.add(stR);
  rbox(stR, 3.4, 1.4, 2.8, 0.1, std('#2E3B4E', { roughness: 0.5 })).position.y = 0.7;
  const stLt = liveTex(512, 420); const stPaper = mbox(stR, 2.6, 0.06, 2.1, std(PAPER, { roughness: 0.9 }), 0, 1.43, 0);
  const stFace = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.0), new THREE.MeshBasicMaterial(decal({ map: stLt.tex, toneMapped: false, transparent: true }))); stFace.rotation.x = -Math.PI / 2; stFace.position.set(0, 1.5, 0); stR.add(stFace);
  const paintStamp = (k) => stLt.paint('s' + Math.round(k * 8), (x, w, h) => { x.clearRect(0, 0, w, h); blankLine(x, 50, w - 50, 70, '#C9BCAB', 8); blankLine(x, 50, w - 160, 120, '#C9BCAB', 8);
    if (k > 0) { x.save(); x.globalAlpha = clamp(k); x.strokeStyle = TEAL; x.lineWidth = 14; x.beginPath(); x.arc(w / 2, 265, 100, 0, 7); x.stroke(); x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 265, 78, 0, 7); x.stroke(); tickMark(x, w / 2 - 6, 272, 1, 1.4); x.restore(); } });
  const stHead = new THREE.Group(); stR.add(stHead); rbox(stHead, 1.8, 0.5, 1.4, 0.1, std(TEAL, { roughness: 0.4 })).position.y = 0.25; const hdl = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 1.6, 16), std('#20324A', { roughness: 0.4 })); hdl.position.y = 1.3; stHead.add(hdl);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), std('#20324A', { roughness: 0.4 })); knob.position.y = 2.2; stHead.add(knob);
  const stamp = { top: () => [19.8, 29.6, 5.2], set(p, press = 0) { p = clamp(p); stG.visible = p > 0.01; if (!stG.visible) return; stR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    const down = Math.sin(Math.PI * clamp(press)); const done = press >= 0.5 ? 1 : 0; stHead.position.set(0, 1.5 + 2.2 * (1 - down), 0); paintStamp(done); } };
  reg(() => stamp.set(0));

  // ---- built house on the plot + ghost plan outline + extra room (red)
  const bhG = add(new THREE.Group()); const bhR = new THREE.Group(); bhG.add(bhR); bhG.position.copy(P(15, 18.5, 0.24));
  const bhWall = std('#F4E6D4', { roughness: 0.85 }); mbox(bhR, 7.0, 3.0, 7.0, bhWall, 0, 1.5, 0); mbox(bhR, 7.5, 0.3, 7.5, std('#C98A5E', { roughness: 0.7 }), 0, 3.15, 0);
  mbox(bhR, 1.0, 2.0, 0.08, std('#7A4A2C'), -1.5, 1.0, 3.54); mbox(bhR, 1.3, 0.9, 0.08, std('#2B3442', { roughness: 0.4 }), 1.6, 1.8, 3.54);
  const exM = std('#E89A8E', { roughness: 0.7, emissive: new THREE.Color(RED), emissiveIntensity: 0.35 }); const exG = new THREE.Group(); bhR.add(exG); mbox(exG, 2.6, 2.6, 3.6, exM, 0, 1.3, 0); exG.position.set(4.9, 0, 1.2);
  const ghM = new THREE.LineBasicMaterial({ color: '#7FE0D6', transparent: true, opacity: 0.95 }); const gh = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(7.3, 3.4, 7.3)), ghM); gh.position.set(0, 1.7, 0); bhR.add(gh);
  const ghFillM = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.2, depthWrite: false }); const ghFill = new THREE.Mesh(new THREE.BoxGeometry(7.3, 3.4, 7.3), ghFillM); ghFill.position.copy(gh.position); bhR.add(ghFill);
  const builtHouse = { top: () => [15, 18.5, 4.4], extra: () => [19.9, 17.3, 3.2],
    set(p, ghost = 0, extra = 0, pulse = 0) { p = clamp(p); bhG.visible = p > 0.01; if (!bhG.visible) return; bhR.scale.set(1, Math.max(0.001, Math.min(1.05, backOut(p))), 1);
      gh.visible = ghFill.visible = ghost > 0.01; ghM.opacity = 0.95 * clamp(ghost); ghFillM.opacity = 0.2 * clamp(ghost); exG.visible = extra > 0.01; exG.scale.set(1, Math.max(0.001, backOut(extra)), 1); exM.emissiveIntensity = 0.3 + 0.5 * pulse; } };
  reg(() => builtHouse.set(0));

  // ---- generic bank counter (right side; no logo, no people)
  const bkG = add(new THREE.Group()); bkG.position.copy(P(25.6, 17.5, 0)); bkG.rotation.y = -0.15; const bkR = new THREE.Group(); bkG.add(bkR);
  { const wm = std('#E9DECF', { roughness: 0.85 }), rm = std('#2F5F92', { roughness: 0.6 }), winM = std('#2B3442', { roughness: 0.4 }), ledgeM = std('#9B6A43', { roughness: 0.6 });
    mbox(bkR, 4.6, 3.8, 3.2, wm, 0, 1.9, 0); mbox(bkR, 5.1, 0.3, 3.6, rm, 0, 3.95, 0); mbox(bkR, 2.8, 1.5, 0.1, winM, 0, 2.2, 1.65); mbox(bkR, 3.4, 0.18, 0.9, ledgeM, 0, 1.4, 2.0);
    const grille = std('#C9D2DE', { roughness: 0.4, metalness: 0.4 }); for (let i = -2; i <= 2; i++) mbox(bkR, 0.06, 1.5, 0.06, grille, i * 0.55, 2.2, 1.76);
    [-2.0, 2.0].forEach((dx) => mbox(bkR, 0.34, 3.6, 0.34, std('#F8F2E8'), dx, 1.8, 1.8));
    const lt = label('BANK', NAVYC, '#fff', TEAL, 700, 200, 100); const lb = rbox(bkR, 3.2, 0.95, 0.2, 0.06, std('#20324A')); lb.position.set(0, 4.75, 1.2);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 0.87), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 4.75, 1.2 + 0.15); bkR.add(f); }
  const lampM = [0, 1].map(() => std('#4A4F5A', { emissive: new THREE.Color(TEAL), emissiveIntensity: 0 })); const lamps = lampM.map((m, i) => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), m); s.position.set(i ? 1.0 : -1.0, 3.35, 1.75); bkR.add(s); return s; });
  const bank = { top: () => toPlan(bkR, 0, 5.8, 1.2), lamp: (i) => toPlan(bkR, i ? 1.0 : -1.0, 3.35, 1.9), ledge: () => toPlan(bkR, 0, 1.6, 2.2),
    set(p, l0 = 0, l1 = 0) { p = clamp(p); bkG.visible = p > 0.01; if (!bkG.visible) return; bkR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
      [l0, l1].forEach((v, i) => { lampM[i].color.copy(lerpC('#4A4F5A', '#7FE0D6', v)); lampM[i].emissiveIntensity = 0.8 * clamp(v); }); } };
  reg(() => bank.set(0));

  // ---- advocate desk: desk + lamp + stamp (no people), back-right
  const dkG = add(new THREE.Group()); dkG.position.copy(P(5.6, 33.0, 0)); dkG.rotation.y = 0.3; const dkR = new THREE.Group(); dkG.add(dkR);
  { const wm = std('#8A5A3A', { roughness: 0.6 }), mm = std('#2E3B4E', { roughness: 0.4, metalness: 0.4 }); mbox(dkR, 4.2, 0.25, 2.2, wm, 0, 2.5, 0); [[-1.9, -0.9], [1.9, -0.9], [-1.9, 0.9], [1.9, 0.9]].forEach(([x, z]) => mbox(dkR, 0.2, 2.4, 0.2, wm, x, 1.2, z));
    const arm = mbox(dkR, 0.1, 1.5, 0.1, mm, -1.4, 3.35, -0.5); arm.rotation.z = 0.3; mbox(dkR, 0.7, 0.12, 0.7, mm, -1.4, 2.7, -0.5);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.6, 16, 1, true), std(ORANGE, { side: THREE.DoubleSide, emissive: new THREE.Color('#FFB060'), emissiveIntensity: 0.5 })); shade.position.set(-1.0, 4.0, -0.5); shade.rotation.z = -0.5; dkR.add(shade);
    const hd2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.8, 14), std('#20324A')); hd2.position.set(1.4, 3.2, -0.5); dkR.add(hd2); mbox(dkR, 0.9, 0.25, 0.9, std(TEAL), 1.4, 2.75, -0.5); }
  const dkLt = label('YOUR ADVOCATE', '#163E45', '#fff', TEAL, 900, 200, 76); const dkL = rbox(dkR, 3.6, 0.8, 0.16, 0.06, std('#163E45')); dkL.position.set(0, 1.5, 1.2);
  const dkF = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.75), new THREE.MeshBasicMaterial(decal({ map: dkLt.tex, toneMapped: false }))); dkF.position.set(0, 1.5, 1.2 + 0.13); dkR.add(dkF);
  const desk = { top: () => [5.6, 33.0, 5.2], surface: () => [5.4, 32.9, 2.72], set(p) { p = clamp(p); dkG.visible = p > 0.01; dkR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => desk.set(0));

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 4 },
    plot: { s: 30, yaw: -0.4, pitch: 1.0, tx: 1160, ty: 600, fx: 15, fy: 18.5, fz: 3 },
    board: { s: 44, yaw: -0.25, pitch: 0.95, tx: 1160, ty: 560, fx: 25, fy: 32.6, fz: 6.5 },
    desk: { s: 44, yaw: -0.35, pitch: 1.0, tx: 1150, ty: 580, fx: 6, fy: 31, fz: 4 },
    road: { s: 40, yaw: -0.45, pitch: 1.0, tx: 1150, ty: 600, fx: 15, fy: 7, fz: 1 },
    boundary: { s: 38, yaw: -0.7, pitch: 1.0, tx: 1150, ty: 600, fx: 9, fy: 18.5, fz: 1.5 },
    easel: { s: 48, yaw: -0.25, pitch: 0.98, tx: 1150, ty: 560, fx: 16.5, fy: 32, fz: 4.5 },
    bank: { s: 44, yaw: -0.45, pitch: 1.0, tx: 1120, ty: 580, fx: 24, fy: 18.5, fz: 3.5 } };

  const G = { root, W, outline, road, puddle, plot, path, neighbourWall, tape, board, cards, wide, paint, docFolder, loanFolder, magnifier, layout, stamp, builtHouse, bank, desk, cams, ROWS,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
