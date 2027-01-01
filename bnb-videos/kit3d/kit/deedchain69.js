// Y69 deed-chain kit (Mother deed and sale deed red flags · Paper Trail). The 30×40 tile outline with a sand plot at the front (orange boundary pegs +
// rope) and a stone SURVEY MARKER with a blank plate that can split in two (red); a translucent red EXTRA STRIP beside the plot (boundary mismatch);
// running back-right from the plot, a CHAIN of six blank 3D DEED CARDS standing on plinths (oldest at the far end), each with FROM / TO name chips
// (placeholder "Owner A…F", never real names), blank area / boundaries lines and a small plot sketch; transfer-type BADGES on the plinth fronts (key =
// sale, sprig = inheritance, split square = partition, ribbon = gift); 3D CHAIN LINKS between plinths (neutral / teal / broken + drooping red); a
// generic SUB-REGISTRAR OFFICE counter block (no logo, no people); an ADVOCATE CHECK DESK (lamp, file trays, stamp, no person); a teal FOLDER; a magnifier;
// a faceless translucent GHOST PAWN ("another claim?"); an orange/teal DOTTED LINE on the ground; floating 3D cards (pools: portrait 6, wide 4) with
// painters (doc, token, ghost, opinion). Every document says "SAMPLE · NOT A REAL DOCUMENT". No fees, years, numbers, section numbers, real names,
// survey numbers, portals, offices or logos.
// Every set(...) is a pure function of its inputs; call reset() once per frame. Canvas faces repaint only when their key changes.
// Coordinates: plan feet — x across (seen from the road), y depth (0 = road side), z height above the tile top. Pass the W of a 30×40 plot.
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
const lerpC = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(k));

// the chain: 6 deeds, oldest (0) at the far back-right, newest (5, the seller's sale deed) just behind the plot
export const N = 6;
export const OWNERS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const KINDS = ['sale', 'inherit', 'partition', 'gift', 'sale', 'sale'];
const KINDTXT = { sale: 'SALE', inherit: 'INHERITANCE', partition: 'PARTITION', gift: 'GIFT' };
const KINDCOL = { sale: '#2F5F92', inherit: '#2F7F6E', partition: '#8A5A2E', gift: '#8C3F6E' };
const SLOT = (i) => { const k = N - 1 - i; return [8.6 + 3.5 * k, 17.6 + 3.7 * k]; };   // plinth centre of deed i
const ROTY = 0.45;   // cards and plinths face the usual front-right camera
const CW = 3.4, CH = CW * 720 / 560, PLH = 1.2;

// small icon painters for the badges (512×512, transparent)
function icon(x, kind, w) { const c = w / 2; x.save(); x.translate(c, c); x.lineCap = 'round'; x.lineJoin = 'round';
  x.fillStyle = '#FBF6EE'; x.beginPath(); x.arc(0, 0, 236, 0, 7); x.fill(); x.strokeStyle = KINDCOL[kind]; x.lineWidth = 22; x.beginPath(); x.arc(0, 0, 222, 0, 7); x.stroke();
  x.strokeStyle = x.fillStyle = KINDCOL[kind]; x.lineWidth = 30;
  if (kind === 'sale') { x.beginPath(); x.arc(-70, 0, 62, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-8, 0); x.lineTo(140, 0); x.moveTo(100, 0); x.lineTo(100, 52); x.moveTo(140, 0); x.lineTo(140, 64); x.stroke(); }
  else if (kind === 'gift') { x.lineWidth = 26; x.beginPath(); x.moveTo(0, -10); x.quadraticCurveTo(-150, -140, -140, -20); x.quadraticCurveTo(-130, 40, 0, -10); x.quadraticCurveTo(130, 40, 140, -20); x.quadraticCurveTo(150, -140, 0, -10); x.stroke();
    x.beginPath(); x.moveTo(-10, 0); x.lineTo(-80, 150); x.moveTo(10, 0); x.lineTo(80, 150); x.stroke(); x.beginPath(); x.arc(0, -8, 28, 0, 7); x.fill(); }
  else if (kind === 'partition') { x.lineWidth = 24; x.strokeRect(-130, -120, 110, 240); x.strokeRect(20, -120, 110, 240); x.setLineDash([18, 18]); x.beginPath(); x.moveTo(0, -150); x.lineTo(0, 150); x.stroke(); x.setLineDash([]); }
  else { x.lineWidth = 24; x.beginPath(); x.moveTo(0, 150); x.lineTo(0, -40); x.moveTo(0, 40); x.lineTo(-100, -50); x.moveTo(0, 20); x.lineTo(100, -70); x.stroke();
    [[0, -90], [-120, -80], [120, -100], [-60, -150], [60, -160]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 38, 0, 7); x.fill(); }); }
  x.restore(); }

export function buildDeedChain(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const R = []; const reg = (f) => R.push(f);
  const toPlan = (obj, lx, ly, lz) => { const v = new THREE.Vector3(lx, ly, lz); obj.updateMatrixWorld(true); obj.localToWorld(v); root.worldToLocal(v); return [+v.x.toFixed(2), +(-v.z).toFixed(2), +v.y.toFixed(2)]; };

  // ---- 30×40 outline (orange strip just above the tile)
  const edgeM = std(ORANGE, { emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.25 });
  const olG = add(new THREE.Group());
  [[15, 0.4, 29.2, 0.22], [15, 39.6, 29.2, 0.22], [0.4, 20, 0.22, 39.2], [29.6, 20, 0.22, 39.2]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), edgeM); m.position.copy(P(x, y, 0.06)); olG.add(m); });
  const outline = { set(p) { olG.visible = p > 0.01; } }; reg(() => outline.set(0));

  // ---- the plot (front): sand pad + 8 orange pegs + rope
  const PX0 = 4.5, PX1 = 16.5, PY0 = 3, PY1 = 13;
  const plG = add(new THREE.Group()); const plR = new THREE.Group(); plG.add(plR);
  const pad = rbox(plR, PX1 - PX0, 0.24, PY1 - PY0, 0.1, std('#EBC79A', { roughness: 0.95 })); pad.position.copy(P((PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.12));
  const pegM = std('#8A6A4A', { roughness: 0.7 }), capM = std(ORANGE, { roughness: 0.5, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.3 }), ropeM = std('#F4EBDD', { roughness: 0.7 });
  const PEGS = [[PX0, PY0], [(PX0 + PX1) / 2, PY0], [PX1, PY0], [PX1, (PY0 + PY1) / 2], [PX1, PY1], [(PX0 + PX1) / 2, PY1], [PX0, PY1], [PX0, (PY0 + PY1) / 2]];
  PEGS.forEach(([x, y]) => { const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.7, 10), pegM); pg.position.copy(P(x, y, 0.85)); pg.castShadow = true; plR.add(pg);
    const cp = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), capM); cp.position.copy(P(x, y, 1.78)); plR.add(cp); });
  PEGS.forEach(([x0, y0], i) => { const [x1, y1] = PEGS[(i + 1) % 8]; const len = Math.hypot(x1 - x0, y1 - y0); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 6), ropeM);
    r.rotation.z = Math.PI / 2; const g = new THREE.Group(); g.add(r); g.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, 1.3)); g.rotation.y = Math.atan2(-(y1 - y0), x1 - x0); plR.add(g); });
  const plot = { c: [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 0.3], box: [PX0, PY0, PX1, PY1], top: () => [(PX0 + PX1) / 2, (PY0 + PY1) / 2, 2.6], edgeR: () => [PX1 + 1.4, (PY0 + PY1) / 2, 1.2],
    set(p, teal = 0) { p = clamp(p); plG.visible = p > 0.01; plR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); capM.color.copy(lerpC(ORANGE, TEAL, teal)); capM.emissive.copy(capM.color); } };
  reg(() => plot.set(0));

  // ---- extra strip beside the plot (boundary mismatch): translucent red slab just above the pad, along the right edge
  const exM = new THREE.MeshStandardMaterial(decal({ color: '#E8796C', transparent: true, opacity: 0.55, roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0.5, depthWrite: false }));
  const exR = new THREE.Group(); exR.position.copy(P(PX1 - 0.3, (PY0 + PY1) / 2, 0.34)); add(exR); const exB = mbox(exR, 1, 0.08, PY1 - PY0 + 0.4, exM); exB.castShadow = false;
  const exEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 0.1, PY1 - PY0 + 0.4)), new THREE.LineBasicMaterial({ color: '#FF8A7A' })); exR.add(exEdge);
  const extra = { at: () => [PX1 + 1.4, (PY0 + PY1) / 2, 0.8], set(p, pulse = 0) { p = clamp(p); exR.visible = p > 0.01; if (!exR.visible) return; const wd = 0.05 + 2.8 * ease(p); exR.scale.set(wd, 1, 1); exR.position.copy(P(PX1 - 0.3 + wd / 2, (PY0 + PY1) / 2, 0.34)); exM.emissiveIntensity = 0.35 + 0.4 * pulse; } };
  reg(() => extra.set(0));

  // ---- survey marker: stone post at the front-right of the plot with a blank plate (two halves that can split apart, red)
  const smG = add(new THREE.Group()); smG.position.copy(P(PX0 - 1.9, PY0 + 1.6, 0)); smG.rotation.y = ROTY; smG.scale.setScalar(1.5); const smR = new THREE.Group(); smG.add(smR);
  rbox(smR, 1.1, 2.0, 1.1, 0.12, std('#B9B1A5', { roughness: 0.9 })).position.y = 1.0; rbox(smR, 1.3, 0.2, 1.3, 0.06, std('#9A9286', { roughness: 0.9 })).position.y = 2.05;
  const plM = [0, 1].map(() => std('#F4EBDD', { roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0 })); const halves = plM.map((m, i) => { const h = rbox(smR, 0.42, 0.62, 0.08, 0.03, m); h.position.set(i ? 0.22 : -0.22, 1.3, 0.61); return h; });
  const marker = { top: () => toPlan(smR, 0, 2.6, 0.2), plate: () => toPlan(smR, 0, 1.3, 0.8), set(p, split = 0) { p = clamp(p); smG.visible = p > 0.01; if (!smG.visible) return; smR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    const s = ease(split); halves.forEach((h, i) => { const sg = i ? 1 : -1; h.position.set(sg * (0.22 + 0.55 * s), 1.3 + 0.5 * s, 0.61 + 0.25 * s); h.rotation.z = sg * -0.35 * s; plM[i].color.copy(lerpC('#F4EBDD', '#F2B2A8', s)); plM[i].emissiveIntensity = 0.5 * s; }); } };
  reg(() => marker.set(0));

  // ================= THE CHAIN: plinths + badges + deed cards =================
  const plinthM = std('#EFE3D1', { roughness: 0.8 }), plinthTop = std('#D8C7B0', { roughness: 0.7 });
  const slabM = std(NAVYC, { roughness: 0.45, metalness: 0.1 });
  const deeds = [];
  for (let i = 0; i < N; i++) {
    const [sx, sy] = SLOT(i); const pg = add(new THREE.Group()); pg.position.copy(P(sx, sy, 0)); pg.rotation.y = ROTY;
    rbox(pg, 3.0, PLH, 1.5, 0.1, plinthM).position.y = PLH / 2; mbox(pg, 3.1, 0.1, 1.6, plinthTop, 0, PLH + 0.05, 0);
    const bdg = liveTex(512, 512); const bdgFace = new THREE.Mesh(new THREE.CircleGeometry(0.42, 36), new THREE.MeshBasicMaterial(decal({ map: bdg.tex, transparent: true, toneMapped: false })));
    bdgFace.position.set(0, PLH / 2, 0.75 + 0.05); pg.add(bdgFace); const bdgBack = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.06, 32), std('#20324A')); bdgBack.rotation.x = Math.PI / 2; bdgBack.position.set(0, PLH / 2, 0.76); pg.add(bdgBack);
    // card
    const cg = add(new THREE.Group()); const tilt = new THREE.Group(); cg.add(tilt);
    const tx = liveTex(560, 720); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(CW + 0.2, CH + 0.2, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), new THREE.MeshBasicMaterial(decal({ map: tx.tex, toneMapped: false }))); face.position.z = 0.115 + 0.04; tilt.add(face);
    const glowM = new THREE.MeshBasicMaterial({ color: TEAL, toneMapped: false, transparent: true, opacity: 0.9 }); const glow = new THREE.Mesh(new RoundedBoxGeometry(CW + 0.7, CH + 0.7, 0.06, 3, 0.1), glowM); glow.position.z = -0.2; tilt.add(glow);
    const d = { i, base: [sx, sy], kind: KINDS[i],
      at: (u, v, dd = 0.3) => toPlan(tilt, (u - 0.5) * CW, (0.5 - v) * CH, dd), top: () => toPlan(tilt, 0, CH / 2 + 0.5, 0.2), plinth: () => [sx, sy, PLH + 0.2],
      plinthSet(p, badge = 0) { p = clamp(p); pg.visible = p > 0.01; if (!pg.visible) return; pg.scale.set(1, Math.max(0.001, Math.min(1.05, backOut(p))), 1);
        bdgFace.visible = bdgBack.visible = badge > 0.01; const bs = Math.max(0.001, backOut(clamp(badge))); bdgFace.scale.setScalar(bs); bdgBack.scale.set(bs, 1, bs); bdg.paint(KINDS[i], (x, w) => icon(x, KINDS[i], w)); },
      // st: {from, to, fromHL, toHL (0 none, 1 teal, 2 red), fromOff (px shift), big (0..1 plot sketch grows, red strip), kind (show type), dim}
      set(p, st = {}, o = {}) { p = clamp(p); cg.visible = p > 0.01; if (!cg.visible) return;
        const s = { from: st.from ?? 'Owner ' + OWNERS[i], to: st.to ?? (i === N - 1 ? 'Seller' : 'Owner ' + OWNERS[i + 1]), fh: st.fromHL || 0, th: st.toHL || 0, off: Math.round(st.fromOff || 0), big: Math.round(clamp(st.big || 0) * 10) / 10, kind: st.kind ?? 1, ghost: st.ghost || '' };
        tx.paint(JSON.stringify(s), (x, w, h) => paintDeed(x, w, h, s, KINDS[i]));
        const k = backOut(p); const pos = o.pos || [sx, sy, PLH + 0.12 + CH / 2 + 0.1 + (o.lift || 0)];
        cg.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * (o.drop ?? -1.2))); cg.rotation.y = o.rotY ?? ROTY; tilt.rotation.x = o.tilt ?? -0.04; tilt.rotation.z = o.roll ?? 0;
        cg.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k))));
        const g = o.glow || 0; glow.visible = g > 0.01; if (glow.visible) { glowM.color.set(o.glowCol || TEAL); glowM.opacity = 0.9 * clamp(g); }
        bodyM.color.set(o.color || NAVYC); const al = o.alpha ?? 1; face.material.transparent = al < 0.999; face.material.opacity = al; bodyM.transparent = al < 0.999; bodyM.opacity = al; } };
    reg(() => { d.plinthSet(0); cg.visible = false; });
    deeds.push(d);
  }
  function paintDeed(x, w, h, s, kind) {
    paper(x, w, h); header(x, w, 'DEED \u00B7 SAMPLE', s.ghost ? '#8C7D70' : '#163E45', 104, 46);
    if (s.kind) { font(x, 30, 800); x.fillStyle = KINDCOL[kind]; x.textAlign = 'center'; x.textBaseline = 'middle'; x.letterSpacing = '6px'; x.fillText(KINDTXT[kind], w / 2, 146); x.letterSpacing = '0px'; }
    const row = (lab, txt, y, hl, off = 0) => { font(x, 26, 800); x.fillStyle = '#8C7D70'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(lab, 44, y - 52);
      const col = hl === 1 ? TEAL : hl === 2 ? RED : '#A89886'; x.fillStyle = hl === 1 ? 'rgba(43,179,168,0.18)' : hl === 2 ? 'rgba(217,58,43,0.16)' : '#F1E8DB'; x.beginPath(); x.roundRect(40 + off, y - 34, w - 80, 76, 16); x.fill();
      x.strokeStyle = col; x.lineWidth = hl ? 8 : 4; x.stroke(); font(x, 54, 700, 'C'); x.fillStyle = hl === 2 ? '#A3271C' : INKC; x.textAlign = 'center'; x.fillText(txt, w / 2 + off, y + 6); };
    row('FROM', s.from, 250, s.fh, s.off); row('TO', s.to, 390, s.th);
    font(x, 24, 800); x.fillStyle = '#8C7D70'; x.textAlign = 'left'; x.fillText('AREA', 44, 476); blankLine(x, 150, w - 44, 480, '#D4C6B4', 5); x.fillText('BOUNDARIES', 44, 526); blankLine(x, 230, w - 44, 530, '#D4C6B4', 5);
    // plot sketch (grows when big > 0, with a red extra strip)
    const bw = 150, bh = 92, cx = w / 2, cy = 612; x.fillStyle = '#EBC79A'; x.fillRect(cx - bw / 2, cy - bh / 2, bw, bh); x.strokeStyle = ORANGE; x.lineWidth = 5; x.strokeRect(cx - bw / 2, cy - bh / 2, bw, bh);
    if (s.big > 0) { const ex = 70 * s.big; x.fillStyle = 'rgba(217,58,43,0.45)'; x.fillRect(cx + bw / 2, cy - bh / 2, ex, bh); x.strokeStyle = RED; x.lineWidth = 6; x.strokeRect(cx + bw / 2, cy - bh / 2, ex, bh); }
    sampleMark(x, w, h, h - 30, 21); }

  // ---- chain links between consecutive plinths (segment j joins deed j and j+1): two halves of torus links; state 0 neutral, 1 teal, 2 red-broken (droop)
  const linkGeo = new THREE.TorusGeometry(0.2, 0.055, 8, 18);
  const segs = [];
  for (let j = 0; j < N - 1; j++) {
    const [ax, ay] = SLOT(j), [bx, by] = SLOT(j + 1); const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L; const inset = 1.45, half = (L - 2 * inset) / 2;
    const m = std('#CFC6B8', { roughness: 0.35, metalness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0 });
    const halvesG = [0, 1].map((hI) => { const piv = add(new THREE.Group()); const sg = hI ? -1 : 1; const ex = hI ? bx - ux * inset : ax + ux * inset, ey = hI ? by - uy * inset : ay + uy * inset;
      piv.position.copy(P(ex, ey, PLH * 0.75)); piv.rotation.y = Math.atan2(sg * uy, sg * ux); const n = Math.max(2, Math.round(half / 0.32));
      for (let k = 0; k < n; k++) { const lk = new THREE.Mesh(linkGeo, m); lk.castShadow = true; lk.position.x = 0.16 + k * (half / n); lk.scale.set(1.3, 1, 1); lk.rotation.x = k % 2 ? Math.PI / 2 : 0; piv.add(lk); } return piv; });
    const base = halvesG.map((h) => h.rotation.y);
    const sgmt = { mid: () => [(ax + bx) / 2, (ay + by) / 2, PLH * 0.75 + 0.4], set(p, st = 0, k = 1) { p = clamp(p); halvesG.forEach((h, hI) => { h.visible = p > 0.01; h.scale.set(Math.max(0.001, p), 1, 1);
      const br = st === 2 ? ease(k) : 0; h.rotation.set(0, base[hI], 0); h.rotateZ(-1.05 * br); });
      const c = st === 1 ? lerpC('#CFC6B8', TEAL, k) : st === 2 ? lerpC('#CFC6B8', RED, k) : new THREE.Color('#CFC6B8'); m.color.copy(c); m.emissive.copy(c); m.emissiveIntensity = st ? 0.55 * k : 0; } };
    reg(() => sgmt.set(0)); segs.push(sgmt);
  }

  // ---- dotted line on the ground between two plan points (pool of 40 dots)
  const dotM = new THREE.MeshBasicMaterial({ color: ORANGE, toneMapped: false }); const dots = Array.from({ length: 40 }, () => add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), dotM)));
  const dotLine = { set(p, a = [0, 0], b = [1, 1], col = ORANGE, z = 0.1) { p = clamp(p); dotM.color.set(col); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.min(40, Math.max(2, Math.round(L / 0.7)));
    dots.forEach((d, i) => { d.visible = i < n && p >= (i + 1) / n; if (d.visible) { const u = (i + 0.5) / n; d.position.copy(P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z)); } }); } };
  reg(() => dotLine.set(0));

  // ---- sub-registrar office counter (front-right; generic, no logo, no people)
  const ofG = add(new THREE.Group()); ofG.position.copy(P(25.2, 9.0, 0)); ofG.rotation.y = -0.1; const ofR = new THREE.Group(); ofG.add(ofR);
  { const wm = std('#E9DECF', { roughness: 0.85 }), rm = std('#2F5F92', { roughness: 0.6 }), winM = std('#2B3442', { roughness: 0.4 }), ledgeM = std('#9B6A43', { roughness: 0.6 });
    mbox(ofR, 5.0, 3.6, 3.4, wm, 0, 1.8, 0); mbox(ofR, 5.5, 0.3, 3.8, rm, 0, 3.75, 0); mbox(ofR, 3.0, 1.4, 0.1, winM, 0, 2.1, 1.75); mbox(ofR, 3.6, 0.18, 0.9, ledgeM, 0, 1.3, 2.1);
    const grille = std('#C9D2DE', { roughness: 0.4, metalness: 0.4 }); for (let i = -2; i <= 2; i++) mbox(ofR, 0.06, 1.4, 0.06, grille, i * 0.58, 2.1, 1.86);
    [-2.2, 2.2].forEach((dx) => mbox(ofR, 0.34, 3.4, 0.34, std('#F8F2E8'), dx, 1.7, 1.9));
    const lt = label('SUB-REGISTRAR OFFICE', NAVYC, '#fff', TEAL, 1200, 200, 74); const lb = rbox(ofR, 5.0, 0.9, 0.2, 0.06, std('#20324A')); lb.position.set(0, 4.55, 1.2);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(4.85, 0.8), new THREE.MeshBasicMaterial(decal({ map: lt.tex, toneMapped: false }))); f.position.set(0, 4.55, 1.2 + 0.15); ofR.add(f); }
  const ofLampM = std('#4A4F5A', { emissive: new THREE.Color(TEAL), emissiveIntensity: 0 }); const ofLamp = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), ofLampM); ofLamp.position.set(0, 3.2, 1.85); ofR.add(ofLamp);
  const office = { top: () => toPlan(ofR, 0, 5.6, 1.2), door: () => [24.6, 6.4, 0.1], set(p, lamp = 0) { p = clamp(p); ofG.visible = p > 0.01; if (!ofG.visible) return; ofR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1);
    ofLampM.color.copy(lerpC('#4A4F5A', '#7FE0D6', lamp)); ofLampM.emissiveIntensity = 0.8 * clamp(lamp); } };
  reg(() => office.set(0));

  // ---- advocate check desk (back-left): desk + lamp + two file trays + stamp, nameplate; no people
  const dkG = add(new THREE.Group()); dkG.position.copy(P(5.2, 30.5, 0)); dkG.rotation.y = ROTY; const dkR = new THREE.Group(); dkG.add(dkR);
  { const wm = std('#8A5A3A', { roughness: 0.6 }), mm = std('#2E3B4E', { roughness: 0.4, metalness: 0.4 }); mbox(dkR, 5.0, 0.25, 2.6, wm, 0, 2.5, 0); [[-2.3, -1.1], [2.3, -1.1], [-2.3, 1.1], [2.3, 1.1]].forEach(([x, z]) => mbox(dkR, 0.2, 2.4, 0.2, wm, x, 1.2, z));
    const arm = mbox(dkR, 0.1, 1.5, 0.1, mm, -1.9, 3.35, -0.7); arm.rotation.z = 0.3; mbox(dkR, 0.7, 0.12, 0.7, mm, -1.9, 2.7, -0.7);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.6, 16, 1, true), std(ORANGE, { side: THREE.DoubleSide, emissive: new THREE.Color('#FFB060'), emissiveIntensity: 0.5 })); shade.position.set(-1.5, 4.0, -0.7); shade.rotation.z = -0.5; dkR.add(shade);
    const trayM = std('#2F5F92', { roughness: 0.5 }), pap = std(PAPER, { roughness: 0.9 }); [0, 1].forEach((k) => { const y = 2.66 + k * 0.42; mbox(dkR, 1.3, 0.06, 1.0, trayM, 1.5, y, -0.6); mbox(dkR, 1.3, 0.3, 0.06, trayM, 1.5, y + 0.15, -0.1); mbox(dkR, 1.1, 0.05, 0.8, pap, 1.5, y + 0.07, -0.6); });
    const hd2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.7, 14), std('#20324A')); hd2.position.set(2.0, 3.05, 0.6); dkR.add(hd2); mbox(dkR, 0.8, 0.22, 0.8, std(TEAL), 2.0, 2.74, 0.6); }
  const dkLt = label('YOUR ADVOCATE', '#163E45', '#fff', TEAL, 900, 200, 76); const dkL = rbox(dkR, 3.6, 0.8, 0.16, 0.06, std('#163E45')); dkL.position.set(0, 1.5, 1.35);
  const dkF = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.75), new THREE.MeshBasicMaterial(decal({ map: dkLt.tex, toneMapped: false }))); dkF.position.set(0, 1.5, 1.35 + 0.13); dkR.add(dkF);
  const desk = { top: () => toPlan(dkR, 0, 5.2, 0), surface: () => toPlan(dkR, -0.3, 2.66, 0.3), set(p) { p = clamp(p); dkG.visible = p > 0.01; dkR.scale.set(1, Math.max(0.001, Math.min(1.06, backOut(p))), 1); } }; reg(() => desk.set(0));

  // ---- teal folder (open/closed) with paper stack
  const foG = add(new THREE.Group()); const foR = new THREE.Group(); foG.add(foR);
  const fm = std(TEAL, { roughness: 0.6 }); mbox(foR, 3.0, 0.14, 2.3, fm, 0, 0.07, 0);
  const papersG = new THREE.Group(); foR.add(papersG); [0, 1, 2, 3, 4].forEach((i) => { const s = mbox(papersG, 2.6, 0.05, 2.0, std(i % 2 ? '#EFE6D8' : PAPER, { roughness: 0.9 }), 0.03 * (i - 2), 0.17 + 0.07 * i, 0.02 * i); s.rotation.y = 0.03 * (i - 2); });
  const hinge = new THREE.Group(); hinge.position.set(0, 0.2, -1.15); foR.add(hinge); mbox(hinge, 3.0, 0.14, 2.3, fm, 0, 0.07, 1.15);
  const foLt = label('TITLE PAPERS', '#163E45', '#fff', TEAL, 900, 200, 72); const foF = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.53), new THREE.MeshBasicMaterial(decal({ map: foLt.tex, toneMapped: false }))); foF.rotation.x = -Math.PI / 2; foF.position.set(0, 0.15 + 0.03, 1.45); hinge.add(foF);
  const folder = { pos: [0, 0, 0], top: () => [folder.pos[0], folder.pos[1], folder.pos[2] + 1.4],
    set(p, pos = [15, 20, 0.3], open = 0, rotY = ROTY, fill = 1) { p = clamp(p); foG.visible = p > 0.01; if (!foG.visible) return; folder.pos = pos; foG.position.copy(P(pos[0], pos[1], pos[2])); foG.rotation.set(0, rotY, 0);
      foG.scale.setScalar(Math.max(0.001, 1.25 * Math.min(1.05, backOut(p)))); hinge.rotation.x = -2.6 * ease(open); papersG.visible = fill > 0.01; papersG.scale.set(1, Math.max(0.01, fill), 1); } };
  reg(() => folder.set(0));

  // ---- magnifier (lens faces +z world = toward the road)
  const mgG = add(new THREE.Group());
  { const rim = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.11, 12, 40), std('#2E3B4E', { roughness: 0.35, metalness: 0.5 })); rim.castShadow = true; mgG.add(rim);
    const gl = new THREE.Mesh(new THREE.CircleGeometry(0.8, 36), new THREE.MeshStandardMaterial({ color: '#BFE6F2', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, depthWrite: false })); mgG.add(gl);
    const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.6, 12), std(TEAL, { roughness: 0.5 })); hd.position.set(0.8, -1.3, 0); hd.rotation.z = 0.55; hd.castShadow = true; mgG.add(hd); }
  const magnifier = { set(p, pos = [10, 14, 5], rotY = ROTY) { p = clamp(p); mgG.visible = p > 0.01; if (!mgG.visible) return; mgG.position.copy(P(pos[0], pos[1], pos[2])); mgG.rotation.set(-0.5, rotY, 0); mgG.scale.setScalar(Math.max(0.001, Math.min(1, backOut(p)))); } };
  reg(() => magnifier.set(0));

  // ---- ghost pawn (faceless, translucent red): "another claim?"
  const gpM = new THREE.MeshStandardMaterial({ color: '#F08A7E', transparent: true, opacity: 0.5, roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.45, depthWrite: false });
  const prof = [[0, 0], [0.9, 0], [0.9, 0.2], [0.6, 0.35], [0.38, 1.4], [0.6, 1.55], [0.6, 1.7], [0.32, 1.8], [0.55, 2.2], [0.5, 2.6], [0.3, 2.85], [0, 2.92]].map(([a, b]) => new THREE.Vector2(a, b));
  const gp = add(new THREE.Mesh(new THREE.LatheGeometry(prof, 28), gpM));
  const pawn = { set(p, pos = [0, 0, 0], flick = 1) { p = clamp(p); gp.visible = p > 0.01; if (!gp.visible) return; gp.position.copy(P(pos[0], pos[1], pos[2])); gp.scale.setScalar(Math.max(0.001, 1.2 * backOut(p))); gpM.opacity = 0.5 * flick; } };
  reg(() => pawn.set(0));

  // ================= FLOATING 3D CARDS (pools: portrait 6, wide 4) =================
  function makeCard(tw, th) {
    const g = add(new THREE.Group()); const tilt = new THREE.Group(); g.add(tilt); const AR = th / tw;
    const tx = liveTex(tw, th); const bodyM = slabM.clone();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(1, 1, 0.22, 4, 0.08), bodyM); slab.castShadow = true; tilt.add(slab);
    const faceM = new THREE.MeshBasicMaterial(decal({ map: tx.tex, transparent: true, toneMapped: false })); const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), faceM); face.position.z = 0.115 + 0.04; tilt.add(face);
    let curW = 1, curH = 1;
    const c = { g, paint: (k, fn) => tx.paint(k, fn), at: (u, v, d = 0.3) => toPlan(tilt, (u - 0.5) * curW, (0.5 - v) * curH, d), top: () => toPlan(tilt, 0, curH / 2 + 0.5, 0.2),
      set(p, pos = [0, 0, 0], o = {}) { p = clamp(p); g.visible = p > 0.01; if (!g.visible) return; const w = o.w ?? 4, h = w * AR; if (w !== curW || h !== curH) { slab.scale.set(w + 0.2, h + 0.2, 1); face.scale.set(w, h, 1); curW = w; curH = h; }
        const k = backOut(p); g.position.copy(P(pos[0], pos[1], pos[2] + (1 - Math.min(1, k)) * (o.drop ?? -1.5))); g.rotation.y = o.rotY ?? ROTY; tilt.rotation.x = o.tilt ?? -0.12; tilt.rotation.z = o.roll ?? 0;
        g.scale.setScalar(Math.max(0.001, (o.scale ?? 1) * (0.6 + 0.4 * Math.min(1, k)))); bodyM.color.set(o.color || NAVYC); const al = o.alpha ?? 1; faceM.opacity = al; bodyM.transparent = al < 0.999; bodyM.opacity = al; } };
    reg(() => { g.visible = false; });
    return c;
  }
  const cards = Array.from({ length: 6 }, () => makeCard(560, 720));
  const wide = Array.from({ length: 4 }, () => makeCard(760, 420));
  const paint = {
    // generic blank document: title band, blank lines, optional teal tick
    doc: (x, w, h, title, band = '#2F5F92', tk = 0) => { paper(x, w, h); header(x, w, title, band, 116, title.length > 14 ? 40 : title.length > 10 ? 48 : 56); for (let i = 0; i < 6; i++) blankLine(x, 50, i % 2 ? w - 150 : w - 50, 200 + i * 60);
      tickMark(x, w / 2, h - 160, tk, 1.5); sampleMark(x, w, h, h - 34, 22); },
    // wide: short message card (dark, coloured edge): one or two lines
    msg: (x, w, h, l1, l2 = '', col = TEAL) => { x.fillStyle = '#12303A'; x.beginPath(); x.roundRect(0, 0, w, h, 36); x.fill(); x.strokeStyle = col; x.lineWidth = 12; x.beginPath(); x.roundRect(6, 6, w - 12, h - 12, 32); x.stroke();
      font(x, l2 ? 66 : 74, 700, 'C'); x.fillStyle = '#FFFFFF'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(l1, w / 2, l2 ? 150 : h / 2 + 4); if (l2) { x.fillStyle = col === RED ? '#FFB3A8' : '#7FE0D6'; x.fillText(l2, w / 2, 260); } },
    // wide: ghost question card (grey, dashed)
    ghost: (x, w, h, text) => { x.fillStyle = 'rgba(240,236,230,0.92)'; x.beginPath(); x.roundRect(0, 0, w, h, 36); x.fill(); x.setLineDash([26, 18]); x.strokeStyle = RED; x.lineWidth = 10; x.beginPath(); x.roundRect(10, 10, w - 20, h - 20, 30); x.stroke(); x.setLineDash([]);
      font(x, 96, 700, 'C'); x.fillStyle = '#8E2A22'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 6); },
    // portrait: token card, locked (red lock) or unlocked (teal)
    token: (x, w, h, ok = 0) => { paper(x, w, h); header(x, w, 'TOKEN', ok > 0.5 ? '#2F7F6E' : '#8E2A22', 116, 56);
      font(x, 80, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 60, 250); blankLine(x, 130, w - 60, 270, '#A89886', 8);
      const c = ok > 0.5 ? TEAL : '#B3271C'; x.strokeStyle = c; x.fillStyle = c; x.lineWidth = 22; x.beginPath(); if (ok > 0.5) x.arc(w / 2 + 70, 390, 62, Math.PI, 0); else x.arc(w / 2, 390, 62, Math.PI, 0); x.stroke(); x.beginPath(); x.roundRect(w / 2 - 95, 390, 190, 150, 18); x.fill();
      font(x, 32, 800); x.textAlign = 'center'; x.fillStyle = c; x.fillText(ok > 0.5 ? 'AFTER THE CHECK' : 'NOT YET', w / 2, 600); sampleMark(x, w, h, h - 34, 22); },
    // portrait: written opinion (sealed with a teal stamp)
    opinion: (x, w, h, seal = 0) => { paper(x, w, h); header(x, w, 'WRITTEN OPINION', '#163E45', 116, 44); for (let i = 0; i < 5; i++) blankLine(x, 50, i % 2 ? w - 150 : w - 50, 190 + i * 56); stampMark(x, w / 2, 540, seal, 'ADVOCATE CHECK', TEAL, 110); sampleMark(x, w, h, h - 34, 22); },
  };

  const cams = {
    wide: { s: 15.5, yaw: -0.5, pitch: 0.95, tx: 960, ty: 600, fx: 15, fy: 20, fz: 3 },
    plot: { s: 30, yaw: -0.45, pitch: 1.0, tx: 1150, ty: 600, fx: 11, fy: 10, fz: 2 },
    seller: { s: 52, yaw: -0.45, pitch: 0.92, tx: 1150, ty: 560, fx: 8.6, fy: 17.6, fz: 3.4 },
    chain: { s: 22, yaw: -0.45, pitch: 0.9, tx: 1120, ty: 560, fx: 17.5, fy: 26.5, fz: 3 },
    far: { s: 46, yaw: -0.45, pitch: 0.9, tx: 1150, ty: 560, fx: 24, fy: 35, fz: 3.4 },
    gap: { s: 44, yaw: -0.45, pitch: 0.92, tx: 1150, ty: 580, fx: 17.3, fy: 26.8, fz: 3 },
    office: { s: 38, yaw: -0.4, pitch: 0.98, tx: 1150, ty: 600, fx: 22, fy: 10, fz: 3 },
    desk: { s: 44, yaw: -0.4, pitch: 0.98, tx: 1150, ty: 580, fx: 5.5, fy: 30, fz: 3.5 },
    marker: { s: 44, yaw: -0.45, pitch: 0.98, tx: 1150, ty: 600, fx: 5, fy: 6, fz: 1.8 } };

  const G = { root, W, outline, plot, extra, marker, deeds, segs, dotLine, office, desk, folder, magnifier, pawn, cards, wide, paint, cams, SLOT, N, CH, PLH,
    reset() { R.forEach((f) => f()); } };
  G.reset();
  return G;
}
