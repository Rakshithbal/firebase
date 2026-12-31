// Y22 brick kit (Brick calculator — how it works). A brick wall on the 30×40 tile, built from real 3D brick units (InstancedMesh) that drop in course
// by course on a recessed mortar core; a window and a door are real openings (their bricks are a separate instanced set that can be shown "uncut" in red
// or fall away), a concrete column + lintels inside the wall ("no bricks here"), an area glow on the wall face (with the openings cut out of it), orange
// tape lines along length / height, a thin partition vs thick outer wall pair, one hero brick that lifts out with three tape edges and a thin translucent
// mortar shell, per-brick shells over the wall, a delivery truck (no logo) with a tailgate, loose bricks tumbling, a broken-brick wastage pile, a cut brick
// at the wall end, an order stack with extra "wastage" layers, pallets that group into batches, a huge pile that spreads, a calculator input board and an
// order board with batch slots. No brick sizes, joint sizes, wastage percentages, bricks-per-area figures or truck sizes anywhere — fields read "[you enter]".
// Every set(...) is a pure function of its inputs; call reset() once per frame.
//
// Coordinates: plan feet like cracks20.js — x across (seen from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two surfaces share a plane — bricks stand 0.04 proud of the mortar core, decals ≥ 0.05 proud with polygonOffset.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const BRICKS = ['#B8643E', '#AD5B36', '#C06E46', '#A8583A', '#B5613F'];
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
let SEED = 7; const rnd = () => ((SEED = (SEED * 16807) % 2147483647) / 2147483647);

export function buildBrick(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const mortarM = std('#D9CCB6', { roughness: 0.95 }), concM = std('#BDB4A6', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const brickTex = canvasTex(512, 256, (x) => { x.fillStyle = '#DCCBB2'; x.fillRect(0, 0, 512, 256); for (let r = 0; r < 8; r++) for (let k = -1; k < 5; k++) { const ox = (r % 2) * 64;
    x.fillStyle = BRICKS[(r * 7 + k * 3 + 16) % 5]; x.fillRect(k * 128 + ox + 5, r * 32 + 4, 118, 25); } }).t;
  brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
  const texM = (rx, ry, color = '#FFFFFF') => { const t = brickTex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return std(color, { map: t, roughness: 0.9 }); };

  // ---- wall layout (plan feet). Face at y = YF (road side), back at YB. Plinth z 0..ZB; courses of CH from ZB; cells of CL along x.
  const X0 = 4, X1 = 26, YF = 20, TH = 0.9, YB = YF + TH, ZB = 0.6, CH = 0.5, CL = 1.0, NC = 18, ZT = ZB + NC * CH;
  const WIN = { x0: 7, x1: 11, z0: ZB + 6 * CH, z1: ZB + 13 * CH }, DOOR = { x0: 17, x1: 20, z0: ZB, z1: ZB + 13 * CH }, COL = { x0: 13.5, x1: 14.5 };
  const LIN = [{ x0: WIN.x0 - 0.5, x1: WIN.x1 + 0.5 }, { x0: DOOR.x0 - 0.5, x1: DOOR.x1 + 0.5 }], LZ0 = WIN.z1, LZ1 = WIN.z1 + CH;
  const wallG = add(new THREE.Group());
  box(wallG, X0 - 0.7, X1 + 0.7, YF - 1.2, YB + 0.8, 0, ZB, plinthM);
  // brick pieces per course: running bond; cut at column, lintels; window / door pieces go to the "open" set
  const pieces = [], openPieces = [];
  for (let c = 0; c < NC; c++) { const z0 = ZB + c * CH, zc = z0 + CH / 2, off = (c % 2) * CL / 2;
    for (let a = X0 - off; a < X1; a += CL) { let lo = Math.max(X0, a), hi = Math.min(X1, a + CL); if (hi - lo < 0.2) continue;
      // concrete cuts: column always; lintel band
      const cuts = [COL]; if (zc > LZ0 && zc < LZ1) cuts.push(...LIN);
      let segs = [[lo, hi]]; cuts.forEach((k) => { segs = segs.flatMap(([s, e]) => (e <= k.x0 || s >= k.x1) ? [[s, e]] : [[s, Math.min(e, k.x0)], [Math.max(s, k.x1), e]].filter(([u, v]) => v - u > 0.18)); });
      segs.forEach(([s, e]) => { const inWin = zc > WIN.z0 && zc < WIN.z1 && s >= WIN.x0 - 0.01 && e <= WIN.x1 + 0.01, inDoor = zc < DOOR.z1 && s >= DOOR.x0 - 0.01 && e <= DOOR.x1 + 0.01;
        // split pieces that straddle an opening edge
        let ss = [[s, e]]; [WIN, DOOR].forEach((O) => { if (zc > O.z0 && zc < O.z1) ss = ss.flatMap(([u, v]) => { const r = []; const pts = [u, ...[O.x0, O.x1].filter((q) => q > u + 0.15 && q < v - 0.15), v]; for (let i = 1; i < pts.length; i++) r.push([pts[i - 1], pts[i]]); return r; }); });
        ss.forEach(([u, v]) => { const m = (u + v) / 2; const op = (zc > WIN.z0 && zc < WIN.z1 && m > WIN.x0 && m < WIN.x1) || (zc < DOOR.z1 && m > DOOR.x0 && m < DOOR.x1);
          (op ? openPieces : pieces).push({ c, x0: u, x1: v, z0, col: BRICKS[Math.floor(rnd() * 5)] }); }); void inWin; void inDoor; }); } }
  const brickGeo = new RoundedBoxGeometry(1, 1, 1, 2, 0.04);
  function bset(list, depth = TH, yFace = YF, mat) {
    const m = mat || std('#FFFFFF', { roughness: 0.88 }); const im = new THREE.InstancedMesh(brickGeo, m, list.length); im.castShadow = im.receiveShadow = true; wallG.add(im);
    const base = list.map((p) => new THREE.Color(p.col)), tmp = new THREE.Color(), mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    let key = '';
    return { im, list, count: list.length,
      // build: 0..1 over the courses; drop: ft each course falls from; tint: [color, k]; scale: per-piece shrink (cut away); fill: 0..1 fraction of pieces shown (in list order)
      set(build = 1, o = {}) { const tint = o.tint || null, tk = clamp(o.tk ?? 0), gone = clamp(o.gone ?? 0), fill = o.fill ?? 1, lift = o.lift || 0;
        const k = [Math.round(build * 400), tint, Math.round(tk * 60), Math.round(gone * 80), Math.round(fill * 300), Math.round(lift * 50)].join('|'); if (k === key) return; key = k;
        const n = NC * clamp(build); im.visible = build > 0.001 && gone < 0.999;
        list.forEach((p, i) => { const qq = clamp(n - p.c) * (i < fill * list.length ? 1 : 0); const sc = qq > 0 ? (1 - ease(gone)) : 0;
          const L = p.x1 - p.x0 - 0.05, H = CH - 0.06; s.set(Math.max(0.001, L * sc), Math.max(0.001, H * sc), Math.max(0.001, depth * sc));
          v.copy(P((p.x0 + p.x1) / 2, yFace + depth / 2, p.z0 + CH / 2 + (1 - easeOut(qq)) * 2.6 + lift + gone * -0.6)); mtx.compose(v, q, s); im.setMatrixAt(i, mtx);
          tmp.copy(base[i]); if (tint && tk > 0) tmp.lerp(new THREE.Color(tint), tk); im.setColorAt(i, tmp); });
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; } };
  }
  const bricks = bset(pieces), openBricks = bset(openPieces);
  // mortar core behind the brick faces (0.04 recessed front and back), clipped to the built height
  const coreRects = [], openRects = [];
  const rect = (x0, x1, z0, z1, list = coreRects, m = mortarM, y0 = YF + 0.04, y1 = YB - 0.04) => { const me = box(wallG, x0, x1, y0, y1, 0, 1, m); list.push({ me, x0, x1, z0, z1, y0, y1 }); };
  rect(X0 + 0.03, WIN.x0, ZB, ZT); rect(WIN.x1, COL.x0, ZB, ZT); rect(WIN.x0, WIN.x1, ZB, WIN.z0); rect(WIN.x0, WIN.x1, WIN.z1, ZT);
  rect(COL.x1, DOOR.x0, ZB, ZT); rect(DOOR.x1, X1 - 0.03, ZB, ZT); rect(DOOR.x0, DOOR.x1, DOOR.z1, ZT);
  // openings: their mortar is part of the "open" set; window/door frames sit inside the reveal
  const winCore = { x0: WIN.x0, x1: WIN.x1, z0: WIN.z0, z1: WIN.z1 }, doorCore = { x0: DOOR.x0, x1: DOOR.x1, z0: DOOR.z0, z1: DOOR.z1 };
  // concrete column + lintels (stand 0.03 proud of the bricks so faces never share a plane)
  const concG = []; const conc = (x0, x1, z0, z1) => { const me = box(wallG, x0, x1, YF - 0.03, YB + 0.03, 0, 1, concM.clone()); concG.push({ me, x0, x1, z0, z1 }); };
  conc(COL.x0 + 0.02, COL.x1 - 0.02, ZB, ZT); LIN.forEach((l) => conc(l.x0 + 0.02, l.x1 - 0.02, LZ0 + 0.02, LZ1 - 0.02));
  // frames (appear when the openings are cut)
  const frameM = std('#8A5A3A', { roughness: 0.6 }), glassM = std('#9CC4F0', { roughness: 0.25, emissive: new THREE.Color('#3A6EA8'), emissiveIntensity: 0.25 });
  const framesG = new THREE.Group(); wallG.add(framesG); const fr = (x0, x1, z0, z1) => box(framesG, x0, x1, YF + 0.3, YF + 0.55, z0, z1, frameM);
  fr(WIN.x0 + 0.06, WIN.x1 - 0.06, WIN.z0 + 0.03, WIN.z0 + 0.26); fr(WIN.x0 + 0.06, WIN.x1 - 0.06, WIN.z1 - 0.26, WIN.z1 - 0.03); fr(WIN.x0 + 0.06, WIN.x0 + 0.29, WIN.z0 + 0.03, WIN.z1 - 0.03); fr(WIN.x1 - 0.29, WIN.x1 - 0.06, WIN.z0 + 0.03, WIN.z1 - 0.03);
  box(framesG, WIN.x0 + 0.3, WIN.x1 - 0.3, YF + 0.4, YF + 0.46, WIN.z0 + 0.27, WIN.z1 - 0.27, glassM, false);
  fr(DOOR.x0 + 0.06, DOOR.x0 + 0.29, ZB + 0.01, DOOR.z1 - 0.03); fr(DOOR.x1 - 0.29, DOOR.x1 - 0.06, ZB + 0.01, DOOR.z1 - 0.03); fr(DOOR.x0 + 0.06, DOOR.x1 - 0.06, DOOR.z1 - 0.26, DOOR.z1 - 0.03);
  box(framesG, DOOR.x0 + 0.32, DOOR.x1 - 0.32, YF + 0.36, YF + 0.5, ZB + 0.02, DOOR.z1 - 0.28, std('#A8744E', { roughness: 0.6 }));
  const openCoreM = mortarM.clone(); const openCore = [winCore, doorCore].map((o) => { const me = box(wallG, o.x0 + 0.03, o.x1 - 0.03, YF + 0.04, YB - 0.04, 0, 1, openCoreM); return Object.assign({ me }, o); });
  const clipZ = (r, hb) => { const top = Math.min(r.z1, hb); const on = top > r.z0 + 0.01; r.me.visible = on; if (!on) return; r.me.scale.y = top - r.z0; r.me.position.y = (r.z0 + top) / 2; };
  coreRects.forEach((r) => { r.me.geometry = new THREE.BoxGeometry(r.x1 - r.x0, 1, r.y1 - r.y0); });
  const concBase = new THREE.Color('#BDB4A6');
  const wall = { X0, X1, YF, YB, ZB, ZT, WIN, DOOR, COL, TH,
    // build 0..1 (courses), cut 0..1 (opening bricks fall away; 0 = still bricked up), o: { tint, tk, openTint, openTk, conc (grey highlight 0..1) }
    set(build = 1, cut = 1, o = {}) { const hb = ZB + NC * CH * clamp(build) + 0.001; wallG.visible = build > 0.001;
      bricks.set(build, { tint: o.tint, tk: o.tk, fill: o.fill }); openBricks.set(build, { tint: o.openTint || o.tint, tk: o.openTint ? o.openTk : o.tk, gone: cut });
      coreRects.forEach((r) => clipZ(r, hb)); openCore.forEach((r) => { clipZ(r, hb); if (cut > 0.5) r.me.visible = false; });
      concG.forEach((r) => { clipZ(r, hb); r.me.material.color.copy(concBase).lerp(new THREE.Color('#E9E4DA'), clamp(o.conc || 0)); r.me.material.emissive = r.me.material.emissive || new THREE.Color(); r.me.material.emissive.set('#FFFFFF'); r.me.material.emissiveIntensity = 0.25 * clamp(o.conc || 0); });
      framesG.visible = cut > 0.6 && build > 0.75; framesG.scale.setScalar(1); } };
  R(() => wall.set(1, 1));

  // ---- opening blocks: glowing translucent boxes that lift out of the openings and float aside (toward the camera, then sideways)
  const glowM = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 0.55, transparent: true, opacity: 0.7, roughness: 0.4, depthWrite: false });
  const openBlocks = [WIN, DOOR].map((O, i) => { const g = add(new THREE.Group()); const m = glowM(ORANGE); const me = new THREE.Mesh(new THREE.BoxGeometry(O.x1 - O.x0 - 0.1, O.z1 - O.z0 - 0.1, TH + 0.2), m); me.renderOrder = 4; g.add(me);
    const ed = new THREE.LineSegments(new THREE.EdgesGeometry(me.geometry), new THREE.LineBasicMaterial({ color: '#FFE3CC', transparent: true })); g.add(ed);
    const home = [(O.x0 + O.x1) / 2, YF + TH / 2, (O.z0 + O.z1) / 2], aside = i === 0 ? [(O.x0 + O.x1) / 2 - 1.5, YF - 6, (O.z0 + O.z1) / 2 + 1.0] : [(O.x0 + O.x1) / 2 + 2.5, YF - 6, (O.z0 + O.z1) / 2 + 0.6];
    return { home, aside, g, m, ed, set(a, lift = 0, color = ORANGE) { a = clamp(a); g.visible = a > 0.01; m.opacity = 0.7 * a; ed.material.opacity = a; m.color.set(color); m.emissive.set(color);
      const k = ease(lift); g.position.copy(P(home[0] + (aside[0] - home[0]) * k, home[1] + (aside[1] - home[1]) * k, home[2] + (aside[2] - home[2]) * k + Math.sin(Math.PI * k) * 1.2)); g.rotation.y = 0.25 * k * (i ? -1 : 1); },
      get at() { const v = g.position; return [v.x, -v.z, v.y]; } }; });
  R(() => openBlocks.forEach((b) => b.set(0)));

  // ---- area glow on the wall face (canvas: soft orange, openings optionally cut out)
  const GW = X1 - X0, GH = ZT - ZB; const glowC = canvasTex(1100, Math.round(1100 * GH / GW));
  const areaM = new THREE.MeshBasicMaterial(decal({ map: glowC.t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  const areaMesh = add(new THREE.Mesh(new THREE.PlaneGeometry(GW, GH), areaM)); areaMesh.position.copy(P((X0 + X1) / 2, YF - 0.09, (ZB + ZT) / 2)); areaMesh.renderOrder = 3;
  let areaKey = '';
  const area = { set(a, holes = 0, color = ORANGE) { a = clamp(a); areaMesh.visible = a > 0.01; areaM.opacity = a; const k = Math.round(holes * 30) + color; if (k === areaKey) return; areaKey = k;
    const { x, c } = glowC; const sx = c.width / GW, sy = c.height / GH; x.clearRect(0, 0, c.width, c.height); x.fillStyle = color; x.globalAlpha = 0.42; x.fillRect(0, 0, c.width, c.height);
    x.globalAlpha = 1; x.strokeStyle = color; x.lineWidth = 10; x.strokeRect(5, 5, c.width - 10, c.height - 10);
    const h = clamp(holes); if (h > 0) [WIN, DOOR].forEach((O) => { const rx = (O.x0 - X0) * sx, ry = c.height - (O.z1 - ZB) * sy, rw = (O.x1 - O.x0) * sx, rh = (O.z1 - O.z0) * sy;
      x.save(); x.globalCompositeOperation = 'destination-out'; x.globalAlpha = h; x.fillRect(rx, ry, rw, rh); x.restore(); x.save(); x.globalAlpha = h; x.setLineDash([18, 12]); x.lineWidth = 6; x.strokeStyle = '#FFFFFF'; x.strokeRect(rx, ry, rw, rh); x.restore(); });
    glowC.t.needsUpdate = true; } };
  R(() => area.set(0));

  // ---- tape lines (3D orange bars with end posts) that grow with p
  const tapeM = std(ORANGE, { roughness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.4 });
  function tape(a, b, w = 0.16) { const g = add(new THREE.Group()); const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); d.normalize();
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), tapeM); bar.castShadow = true; g.add(bar); const e0 = new THREE.Mesh(new THREE.BoxGeometry(w * 2.6, w * 0.8, w * 2.6), tapeM), e1 = e0.clone(); g.add(e0, e1);
    g.position.copy(A); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const o = { a, b, mid: a.map((v, i) => (v + b[i]) / 2), set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, L * ease(p)); bar.scale.y = l; bar.position.y = l / 2; e1.position.y = l; } };
    R(() => o.set(0)); return o; }
  const tapes = { length: tape([X0, YF - 1.6, 0.12], [X1, YF - 1.6, 0.12]), height: tape([X0 - 1.0, YF - 0.3, ZB], [X0 - 1.0, YF - 0.3, ZT]) };

  // ---- partition vs outer wall: two short brick-textured wall pieces that slide in on the left front (thin, thick)
  const twinG = add(new THREE.Group()); const twin = [];
  [[0.5, 0], [1.6, 1]].forEach(([d, i]) => { const g = new THREE.Group(); twinG.add(g); const L = 4.2, H = 4.0; const m = texM(L / 4, H / 2);
    const me = rbox(g, L, H, d, 0.04, m); me.position.set(0, H / 2, 0); const capM = std('#D9CCB6'); const cap = new THREE.Mesh(new THREE.BoxGeometry(L - 0.1, 0.04, d - 0.06), capM); cap.position.set(0, H + 0.02, 0); g.add(cap);
    twin.push({ g, d, top: [0, 0, H + 0.8] }); });
  const twins = { set(a, b) { a = clamp(a); b = clamp(b); twin[0].g.visible = a > 0.01; twin[1].g.visible = b > 0.01;
    twin[0].g.position.copy(P(7.5, 12, 0)); twin[0].g.scale.setScalar(Math.max(0.001, backOut(a))); twin[1].g.position.copy(P(7.5 + 5.6 - 4 * (1 - ease(b)), 12, 0)); twin[1].g.scale.setScalar(Math.max(0.001, ease(b)));
    twin[0].top = [7.5, 12, 4.8]; twin[1].top = [13.1, 12, 4.8]; } };
  R(() => twins.set(0, 0));

  // ---- hero brick (big): lifts out of the wall, turns; three tape edges; thin translucent mortar shell
  const HL = 4.0, HH = 1.6, HD = 1.9;
  const heroG = add(new THREE.Group()); const heroIn = new THREE.Group(); heroG.add(heroIn);
  const heroM = std('#B8643E', { roughness: 0.85 }); const heroB = rbox(heroIn, HL, HH, HD, 0.08, heroM);
  { const fM = std('#A1522F', { roughness: 0.9 }); const frog = new THREE.Mesh(new THREE.BoxGeometry(HL * 0.5, 0.05, HD * 0.45), fM); frog.position.y = HH / 2 + 0.01; heroIn.add(frog); }
  const shellM = new THREE.MeshStandardMaterial({ color: '#F3E6D0', transparent: true, opacity: 0.0, roughness: 0.9, depthWrite: false }); const J = 0.32;
  const shell = new THREE.Mesh(new THREE.BoxGeometry(HL + J, HH + J, HD + J), shellM); shell.renderOrder = 4; heroIn.add(shell);
  const shellEd = new THREE.LineSegments(new THREE.EdgesGeometry(shell.geometry), new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0 })); heroIn.add(shellEd);
  const htape = (len, axis) => { const g = new THREE.Group(); heroIn.add(g); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1, 0.1), tapeM); g.add(bar); const e0 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.26), tapeM), e1 = e0.clone(); g.add(e0, e1);
    if (axis === 'x') { g.rotation.z = -Math.PI / 2; g.position.set(-HL / 2, -HH / 2 - 0.05, HD / 2 + 0.35); } if (axis === 'y') { g.position.set(-HL / 2 - 0.35, -HH / 2, HD / 2 + 0.05); } if (axis === 'z') { g.rotation.x = Math.PI / 2; g.position.set(HL / 2 + 0.35, -HH / 2 - 0.05, -HD / 2); }
    return { set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, len * ease(p)); bar.scale.y = l; bar.position.y = l / 2; e1.position.y = l; } }; };
  const heroTapes = [htape(HL, 'x'), htape(HH, 'y'), htape(HD, 'z')];
  const HOME = [22.5, YF + TH / 2, ZB + 12 * CH + CH / 2], SPOT = [15, 12.5, 3.6];
  const hero = { spot: SPOT, top: [SPOT[0], SPOT[1], SPOT[2] + 2.4],
    // lift 0..1 from the wall to the spot (scale 1/4 → 1), spin (radians), tapes [3], shell 0..1, a = visibility
    set(a, lift = 1, spin = 0, o = {}) { a = clamp(a); heroG.visible = a > 0.01 && lift > 0.001; const k = ease(lift);
      const p = HOME.map((v, i) => v + (SPOT[i] - v) * k); p[2] += Math.sin(Math.PI * k) * 2.0; heroG.position.copy(P(...p)); const sc = (0.25 + 0.75 * k) * Math.max(0.001, a); heroG.scale.setScalar(sc);
      heroIn.rotation.set(0.12 * k, spin, 0); const t = o.tapes || [0, 0, 0]; heroTapes.forEach((h, i) => h.set(t[i]));
      const s = clamp(o.shell || 0); shell.visible = s > 0.01; shellM.opacity = 0.42 * s; shell.scale.setScalar(Math.max(0.001, (HL + J * s) / (HL + J))); shellEd.material.opacity = s; shellEd.scale.copy(shell.scale);
      heroM.color.set(o.color || '#B8643E'); } };
  R(() => hero.set(0));
  // per-brick shells over the wall (translucent cream boxes per cell, fill in course order)
  const shellGeo = new THREE.BoxGeometry(1, 1, 1); const wShellM = new THREE.MeshStandardMaterial({ color: '#F6EAD6', transparent: true, opacity: 0.35, roughness: 0.9, depthWrite: false, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.12 });
  const wShell = new THREE.InstancedMesh(shellGeo, wShellM, pieces.length); wShell.renderOrder = 4; wallG.add(wShell);
  { const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(); pieces.forEach((p, i) => { mtx.compose(P((p.x0 + p.x1) / 2, YF + TH / 2, p.z0 + CH / 2), q, new THREE.Vector3(p.x1 - p.x0 + 0.02, CH + 0.02, TH + 0.12)); wShell.setMatrixAt(i, mtx); }); }
  const shells = { set(p) { p = clamp(p); wShell.visible = p > 0.005; wShell.count = Math.round(pieces.length * p); } };
  R(() => shells.set(0));

  // ---- truck (generic, no logo): cab at +x, bed with a brick load, tailgate at −x end (hinged at the bottom)
  const truckG = add(new THREE.Group()); const cabM = std('#E8DCC8', { roughness: 0.55 }), bedM = std('#6E7F96', { roughness: 0.7 }), tyreM = std('#2A2E36', { roughness: 0.9 }), glassT = std('#2F4A6A', { roughness: 0.2, metalness: 0.3 });
  { const cab = rbox(truckG, 2.8, 2.9, 3.2, 0.3, cabM); cab.position.set(3.3, 2.15, 0); const ws = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.1, 2.7), glassT); ws.position.set(4.72, 2.85, 0); truckG.add(ws);
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.45, 2.6), bedM); chassis.position.set(0.1, 0.95, 0); chassis.castShadow = true; truckG.add(chassis);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.2, 3.2), bedM); floor.position.set(-1.3, 1.28, 0); floor.castShadow = true; truckG.add(floor);
    [-1, 1].forEach((sz) => { const sd = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.8, 0.12), bedM); sd.position.set(-1.3, 1.78, sz * 1.56); sd.castShadow = true; truckG.add(sd); });
    const fw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 3.2), bedM); fw.position.set(1.84, 1.98, 0); truckG.add(fw);
    [[3.4, 1], [3.4, -1], [-0.6, 1], [-0.6, -1], [-2.6, 1], [-2.6, -1]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.45, 20), tyreM); w.rotation.x = Math.PI / 2; w.position.set(x, 0.62, z * 1.38); w.castShadow = true; truckG.add(w); }); }
  const gatePivot = new THREE.Group(); gatePivot.position.set(-4.4, 1.38, 0); truckG.add(gatePivot); const gate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 3.2), bedM); gate.position.set(0, 0.4, 0); gate.castShadow = true; gatePivot.add(gate);
  const loadG = new THREE.Group(); truckG.add(loadG); { const m = texM(1.2, 1.0); const ld = rbox(loadG, 5.4, 1.5, 2.8, 0.06, m); ld.position.set(-1.35, 2.13, 0); }
  const truck = { at: [8, 5, 3], tail: [3.6, 5, 1.6],
    // a = pop, x = position of the truck centre along x (plan), gate 0..1 open, load 0..1
    set(a, x = 9.5, gate = 0, load = 1) { a = clamp(a); truckG.visible = a > 0.01; truckG.position.copy(P(x, 5, 0)); truckG.scale.setScalar(Math.max(0.001, backOut(a)));
      gatePivot.rotation.z = (Math.PI / 2) * 0.95 * ease(gate); loadG.visible = load > 0.01; loadG.scale.set(1, Math.max(0.001, load), 1); loadG.position.y = 0; truck.at = [x - 1, 5, 4.2]; truck.tail = [x - 4.5, 5, 1.6]; } };
  R(() => truck.set(0));

  // ---- loose bricks that tumble off the tailgate; 3 of them crack into halves on landing
  const looseM = std('#B5613F', { roughness: 0.85 }); const LB = [[1.0, 0.45, 0.5]];
  const loose = [0, 1, 2, 3, 4].map((i) => { const g = add(new THREE.Group()); const whole = rbox(g, ...LB[0], 0.04, looseM); const halves = [0, 1].map((h) => { const me = rbox(g, 0.48, 0.45, 0.5, 0.04, looseM); me.visible = false; return me; });
    const land = [1.2 + (i % 3) * 0.7, 6.4 - Math.floor(i / 3) * 0.9 + (i % 2) * 0.3, 0.23]; return { g, whole, halves, land, breaks: i % 2 === 0 }; });
  const tumble = { set(p, x = 9.5) { const a = [x - 4.6, 5, 1.6]; loose.forEach((b, i) => { const q = prog(p, i * 0.12, i * 0.12 + 0.45); b.g.visible = q > 0.001; if (!b.g.visible) return; const k = easeOut(q);
      const pos = a.map((v, j) => v + (b.land[j] - v) * k); pos[2] += Math.sin(Math.PI * k) * 1.4; b.g.position.copy(P(...pos)); b.g.rotation.set(k * 3.5 * (i % 2 ? 1 : -1), k * 1.3, k * 2.1);
      const broke = b.breaks && q >= 0.98; if (q >= 0.98) b.g.rotation.set(0, i * 0.7, 0); b.whole.visible = !broke; b.halves.forEach((h, j) => { h.visible = broke; h.position.set((j ? 0.36 : -0.36), 0, j ? 0.12 : -0.05); h.rotation.y = j ? 0.5 : -0.3; }); }); } };
  R(() => tumble.set(0));
  // ---- the broken-brick wastage pile (irregular chunks)
  const pileG = add(new THREE.Group()); pileG.position.copy(P(2.2, 8.8, 0)); const chunkM = [std('#B5613F', { roughness: 0.9 }), std('#A8583A', { roughness: 0.9 }), std('#C27450', { roughness: 0.9 })];
  SEED = 31; const chunks = []; for (let i = 0; i < 22; i++) { const r = Math.sqrt(rnd()) * 1.5, an = rnd() * Math.PI * 2; const s = [0.3 + rnd() * 0.5, 0.2 + rnd() * 0.25, 0.25 + rnd() * 0.3];
    const me = new THREE.Mesh(new THREE.BoxGeometry(...s), chunkM[i % 3]); me.castShadow = me.receiveShadow = true; const h = Math.max(0, 0.9 - r * 0.55);
    me.position.set(Math.cos(an) * r, s[1] / 2 + h * rnd(), Math.sin(an) * r * 0.8); me.rotation.set(rnd() * 0.6, rnd() * 3, rnd() * 0.6); pileG.add(me); chunks.push(me); }
  const pile = { at: [2.2, 8.8, 1.2], set(p) { p = clamp(p); pileG.visible = p > 0.01; chunks.forEach((c, i) => { const k = backOut(prog(p, i / chunks.length * 0.7, i / chunks.length * 0.7 + 0.3)); c.visible = k > 0.01; c.scale.setScalar(Math.max(0.001, k)); }); } };
  R(() => pile.set(0));
  // ---- a cut brick at the wall's right end (top course): a half brick with an orange cut face + the offcut lying on the plinth
  const cutG = add(new THREE.Group()); { const half = rbox(cutG, 0.5, CH - 0.06, TH, 0.03, std('#B5613F')); half.position.set(0, 0, 0);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(TH - 0.04, CH - 0.1), new THREE.MeshBasicMaterial(decal({ color: ORANGE, toneMapped: false }))); face.rotation.y = -Math.PI / 2; face.position.set(-0.26, 0, 0); cutG.add(face); }
  const offG = add(new THREE.Group()); { const off = rbox(offG, 0.45, CH - 0.06, TH, 0.03, std('#B5613F')); off.position.set(0, 0, 0); }
  const cut = { at: [X1 + 0.3, YF, ZT + 0.6], set(a) { a = clamp(a); cutG.visible = offG.visible = a > 0.01; cutG.position.copy(P(X1 + 0.28, YF + TH / 2, ZT + CH / 2 + (1 - ease(a)) * 1.5)); cutG.scale.setScalar(Math.max(0.001, a));
    const k = ease(prog(a, 0.4, 1)); offG.position.copy(P(X1 + 0.9 + 0.8 * k, YF - 0.6 - 0.4 * k, ZB + CH / 2 + (1 - k) * (ZT - ZB))); offG.rotation.set(0, k * 0.8, k * 1.6); offG.scale.setScalar(Math.max(0.001, a)); } };
  R(() => cut.set(0));

  // ---- pallets: slatted base + brick cube (brick texture). Used for the order stack (ch4) and the batches (ch5)
  const slatM = std('#B9925E', { roughness: 0.85 });
  function pallet(parent, w = 2.4, h = 1.8) { const g = new THREE.Group(); parent.add(g); [-0.8, 0, 0.8].forEach((dz) => { const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 0.42), slatM); s.position.set(0, 0.11, dz * w / 2.4); s.castShadow = true; g.add(s); });
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, w), slatM); top.position.y = 0.27; top.castShadow = true; g.add(top);
    const cube = rbox(g, w - 0.12, h, w - 0.12, 0.05, texM(w / 2.4, h / 0.9)); cube.position.y = 0.32 + h / 2 + 0.002; return { g, cube, h }; }
  // order stack (ch4): one pallet + a thin orange "wastage" layer + a red second layer
  const orderG = add(new THREE.Group()); orderG.position.copy(P(21.5, 9.5, 0)); const order0 = pallet(orderG, 3.0, 2.0);
  const layer = (color) => { const me = rbox(orderG, 2.88, 0.42, 2.88, 0.04, texM(1.2, 0.47, color)); me.material.emissive = new THREE.Color(color); me.material.emissiveIntensity = 0.35; return me; };
  const ex1 = layer('#FF9A5C'), ex2 = layer('#E0533F');
  const orderStack = { top: [21.5, 9.5, 3.6], set(a, e1 = 0, e2 = 0, e2away = 0) { a = clamp(a); orderG.visible = a > 0.01; orderG.scale.setScalar(Math.max(0.001, backOut(a)));
    const y1 = 0.32 + 2.0 + 0.215; ex1.visible = e1 > 0.01; ex1.position.y = y1 + (1 - ease(e1)) * 2.5; ex1.scale.setScalar(Math.max(0.001, clamp(e1 * 1.5)));
    const y2 = y1 + 0.44, k = ease(e2away); ex2.visible = e2 > 0.01 && k < 0.99; ex2.position.set(k * 3.5, y2 + (1 - ease(e2)) * 2.5 + k * 3, 0); ex2.rotation.z = -0.4 * k; ex2.scale.setScalar(Math.max(0.001, clamp(e2 * 1.5) * (1 - k * 0.6)));
    orderStack.top = [21.5, 9.5, 3.4 + (e1 > 0.5 ? 0.45 : 0) + (e2 > 0.5 && k < 0.5 ? 0.45 : 0)]; } };
  R(() => orderStack.set(0));
  // batches (ch5): six pallets in a row that group into three batches (pairs pull apart)
  const palG = add(new THREE.Group()); const pals = [0, 1, 2, 3, 4, 5].map(() => pallet(palG, 2.4, 1.7));
  const PALX = (i, split) => 7.2 + i * 2.75 + Math.floor(i / 2) * 1.6 * ease(split);
  const pallets = { at: (i, split = 0) => [PALX(i, split), 10.5, 2.6], set(n, split = 0, tint = null, tk = 0) {
    pals.forEach((p, i) => { const k = backOut(clamp(n - i)); p.g.visible = k > 0.01; p.g.position.copy(P(PALX(i, split), 10.5, 0)); p.g.scale.setScalar(Math.max(0.001, k));
      p.cube.material.color.set('#FFFFFF'); if (tint) p.cube.material.color.lerp(new THREE.Color(tint), clamp(tk)); }); } };
  R(() => pallets.set(0));
  // the huge single pile (red) that spreads across the site
  const bigG = add(new THREE.Group()); bigG.position.copy(P(15, 10, 0)); SEED = 77; const bigM = std('#C0603E', { roughness: 0.85 }); const NB = 90;
  const bigIM = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 0.45, 0.5, 2, 0.04), bigM, NB); bigIM.castShadow = true; bigG.add(bigIM);
  // a mound: layers of bricks on shrinking discs (bottom layer widest), so it reads as one heap, not a ring
  const LAY = [26, 20, 16, 12, 8, 5, 3]; const layerOf = []; LAY.forEach((n, L) => { for (let j = 0; j < n; j++) layerOf.push(L); });
  const bigA = [], bigB = []; for (let i = 0; i < NB; i++) { const L = layerOf[i] ?? 0, rL = 3.6 * (1 - L / 7.2), r = Math.sqrt(rnd()) * rL, an = rnd() * Math.PI * 2;
    bigA.push([Math.cos(an) * r, L * 0.44 + 0.23, Math.sin(an) * r * 0.8, rnd() * 3, (rnd() - 0.5) * 0.3]); const r2 = 2 + rnd() * 9, a2 = an + (rnd() - 0.5) * 0.6; bigB.push([Math.cos(a2) * r2 * 1.1, 0.12, Math.sin(a2) * r2 * 0.55, rnd() * 6, Math.PI / 2 * (rnd() > 0.6 ? 1 : 0)]); }
  let bigKey = ''; const bigTmp = new THREE.Matrix4(), bq = new THREE.Quaternion(), be = new THREE.Euler(), bs = new THREE.Vector3(1, 1, 1), bv = new THREE.Vector3();
  const bigPile = { at: [15, 10, 4.2], set(a, spread = 0, color = RED, tk = 0.6) { a = clamp(a); bigG.visible = a > 0.01; if (!bigG.visible) return; const k = Math.round(a * 50) + '|' + Math.round(spread * 120) + color + tk; if (k === bigKey) return; bigKey = k;
    bigM.color.set('#B5613F').lerp(new THREE.Color(color), tk); const s = ease(spread);
    for (let i = 0; i < NB; i++) { const A = bigA[i], B = bigB[i], q = backOut(prog(a, (i / NB) * 0.6, (i / NB) * 0.6 + 0.4)); const pos = [0, 1, 2].map((j) => A[j] + (B[j] - A[j]) * s);
      bv.set(pos[0], pos[1] + Math.sin(Math.PI * s) * 0.8 * (A[1] / 3.2), pos[2]); be.set(A[4] + (B[4] - A[4]) * s, A[3] + (B[3] - A[3]) * s, 0); bq.setFromEuler(be); bs.setScalar(Math.max(0.001, q)); bigTmp.compose(bv, bq, bs); bigIM.setMatrixAt(i, bigTmp); }
    bigIM.instanceMatrix.needsUpdate = true; } };
  R(() => bigPile.set(0));

  // ---- 3D boards: a thin rounded slab with a canvas face (≥ 0.05 proud, polygonOffset); rises with set(p)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, 0)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 120), Math.round(h * 120)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const b = { top: [x, y, legs + h + 0.6], mid: [x, y, legs + h / 2], redraw, g,
      set(p) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.y = Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  // calculator input board: fields with blank "[you enter]" boxes; active = index highlighted orange; done = count ticked teal; total row stays blank
  const FIELDS = ['LENGTH', 'HEIGHT', 'THICKNESS', 'OPENINGS', 'BRICK SIZE', 'JOINT', 'WASTAGE'];
  const calc = board(25.2, 12.5, 0.32, 5.4, 6.6, 1.0, (x, w, h, active = -1, done = 0, total = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 130);
    x.fillStyle = ORANGE; inter(x, 46); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('BNB', 34, 66); x.fillStyle = '#fff'; inter(x, 40); x.fillText('BRICK CALCULATOR', 150, 66);
    FIELDS.forEach((s, i) => { const y = 190 + i * 74; const on = i === active, ok = i < done; x.fillStyle = on ? ORANGE : ok ? '#1F8F86' : '#4C4A47'; inter(x, 30); x.textAlign = 'left'; x.fillText(s, 34, y);
      x.fillStyle = on ? 'rgba(239,75,6,0.12)' : '#EFE6D8'; x.strokeStyle = on ? ORANGE : ok ? '#2BB3A8' : '#B9AE9E'; x.lineWidth = on ? 6 : 3; x.beginPath(); x.roundRect(318, y - 28, 290, 56, 10); x.fill(); x.stroke();
      x.fillStyle = on ? '#B23A05' : '#8C8478'; x.font = 'italic 700 34px Cormorant, Georgia'; x.textAlign = 'center'; x.fillText('you enter', 463, y + 2);
      if (ok) { x.strokeStyle = '#2BB3A8'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(570, y); x.lineTo(582, y + 12); x.lineTo(600, y - 14); x.stroke(); } });
    const ty = h - 64; x.fillStyle = total > 0.5 ? '#1F8F86' : '#0E2440'; x.beginPath(); x.roundRect(24, ty - 40, w - 48, 80, 14); x.fill(); x.fillStyle = '#fff'; inter(x, 32); x.textAlign = 'left'; x.fillText('TOTAL BRICKS', 50, ty);
    x.textAlign = 'right'; corm(x, 46); x.fillText(total > 0.5 ? 'calculated' : '\u2014', w - 50, ty + 2); });
  calc.FIELDS = FIELDS;
  // order board with batch slots: each slot fills (a pallet icon + teal tick) with k
  const SLOTS = ['GROUND FLOOR WALLS', 'NEXT FLOOR WALLS', 'THE REST'];
  const orderBoard = board(25.4, 12.8, 0.32, 5.0, 4.6, 1.0, (x, w, h, k = 0) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E2440'; x.fillRect(0, 0, w, 120);
    x.fillStyle = '#fff'; inter(x, 42); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('ORDER IN BATCHES', 34, 62);
    SLOTS.forEach((s, i) => { const y = 190 + i * 128, on = clamp(k - i); x.fillStyle = on > 0 ? 'rgba(43,179,168,0.16)' : '#EFE6D8'; x.strokeStyle = on > 0 ? '#2BB3A8' : '#B9AE9E'; x.lineWidth = 4; x.beginPath(); x.roundRect(28, y - 48, w - 56, 100, 14); x.fill(); x.stroke();
      if (on > 0) { x.globalAlpha = on; for (let j = 0; j < 2; j++) { x.fillStyle = '#B8643E'; x.fillRect(52 + j * 72, y - 30, 60, 44); x.fillStyle = '#B9925E'; x.fillRect(48 + j * 72, y + 16, 68, 10); }
        x.strokeStyle = '#2BB3A8'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(w - 96, y); x.lineTo(w - 82, y + 14); x.lineTo(w - 58, y - 16); x.stroke(); x.globalAlpha = 1; }
      x.fillStyle = on > 0 ? '#1B2A3C' : '#8C8478'; inter(x, 30); x.textAlign = 'left'; x.fillText(s, 204, y + 2); }); });
  orderBoard.SLOTS = SLOTS;

  const cams = {
    wide: { s: 26, yaw: -0.38, pitch: 1.04, tx: 960, ty: 600, fx: 15, fy: 16, fz: 4 },
    front: { s: 44, yaw: -0.15, pitch: 1.2, tx: 1220, ty: 560, fx: 15, fy: YF, fz: 5.2 },
    left: { s: 60, yaw: -0.4, pitch: 1.18, tx: 1180, ty: 560, fx: 9, fy: YF, fz: 4.6 },
    edge: { s: 62, yaw: 0.95, pitch: 1.15, tx: 1150, ty: 560, fx: 5, fy: YF, fz: 4.6 },
    twins: { s: 62, yaw: -0.3, pitch: 1.12, tx: 1200, ty: 600, fx: 10.3, fy: 12, fz: 2.4 },
    window: { s: 64, yaw: -0.3, pitch: 1.2, tx: 1180, ty: 560, fx: 11, fy: YF, fz: 5.2 },
    hero: { s: 96, yaw: -0.35, pitch: 1.16, tx: 1180, ty: 560, fx: 15, fy: 12.5, fz: 3.6 },
    calc: { s: 76, yaw: -0.36, pitch: 1.1, tx: 1220, ty: 540, fx: 25.2, fy: 12.5, fz: 4.4 },
    truck: { s: 52, yaw: -0.55, pitch: 0.98, tx: 1180, ty: 600, fx: 6, fy: 6.5, fz: 1.8 },
    corner: { s: 70, yaw: 0.5, pitch: 1.12, tx: 1180, ty: 560, fx: 25, fy: YF, fz: 8.5 },
    order: { s: 62, yaw: 0.25, pitch: 1.12, tx: 1180, ty: 600, fx: 21.5, fy: 9.5, fz: 2.4 },
    pallets: { s: 38, yaw: -0.2, pitch: 1.1, tx: 1100, ty: 620, fx: 14, fy: 11, fz: 2 },
    board: { s: 70, yaw: -0.36, pitch: 1.1, tx: 1240, ty: 560, fx: 25.4, fy: 12.8, fz: 3.4 },
    pile: { s: 42, yaw: -0.25, pitch: 1.0, tx: 1100, ty: 620, fx: 15, fy: 10, fz: 1.5 } };

  const C = { root, W, wall, bricks, openBricks, openBlocks, area, tapes, twins, hero, shells, truck, tumble, pile, cut, orderStack, pallets, bigPile, calc, orderBoard, cams,
    at: { X0, X1, YF, YB, ZB, ZT, WIN, DOOR, COL, LIN, LZ0, LZ1, TH },
    reset() { resets.forEach((f) => f()); } };
  C.reset();
  return C;
}
