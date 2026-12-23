// Y06 terrace kit: a single-storey house whose flat ROOF TERRACE is the hero, with a section cut-away that shows the room
// below, the slab in section and the waterproofing build-up. Leak story pieces: ceiling/wall stain, rainwater outlets (block /
// guard), a slab crack (open / seal), the slab-to-parapet joint, a pipe through the roof (collar), ponding water (puddles / full
// test sheet), seepage droplets travelling inside the slab section, drain arrows to the outlets, waterproofing layers (stack /
// peel), dust, plant pots + a water tank (lift onto stands) and a ceiling check glow. Every set(...) is a pure function of its inputs.
//
// Coordinates: plan feet like house.js — x across (left→right from the road), y depth (0 = road side), z height above the plot top.
// Pass the W of a 30×40 plot (world = (x − 15, z, 20 − y)); the root sits at W(0,0,0).
// House: footprint x 3..27, y 5..33; room floor z 0.5; slab bottom z 10, slab top z 10.9 (exaggerated so the section reads);
// parapet 3 ft high, 0.5 thick. Section cut plane: y = YC (default 17): the cut-away removes everything with y < YC.
import * as THREE from 'three';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const stag = (p, i, n, spread = 0.5) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(z1 - z0), Math.abs(y1 - y0)), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }

// damp blotch (dark centre, ragged edge, tide-mark ring) — alpha texture
function blotchTex(seed = 5) { const r = rng(seed); return canvasTex(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * 120, cx = w / 2 + Math.cos(a) * d, cy = h / 2 + Math.sin(a) * d, rr = 60 + r() * 110;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, rr); g.addColorStop(0, 'rgba(92,70,48,0.5)'); g.addColorStop(0.7, 'rgba(110,84,56,0.28)'); g.addColorStop(1, 'rgba(110,84,56,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(96,66,40,0.55)'; x.lineWidth = 7; x.beginPath();
  for (let i = 0; i <= 64; i++) { const a = i / 64 * 6.283, rr = 190 + Math.sin(a * 5 + 1) * 22 + Math.sin(a * 11) * 10; const px = w / 2 + Math.cos(a) * rr, py = h / 2 + Math.sin(a) * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.closePath(); x.stroke(); }); }
function gridTex() { return canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#EFE6D6'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(120,96,70,0.55)'; x.lineWidth = 3;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * w / 8, 0); x.lineTo(i * w / 8, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 8); x.lineTo(w, i * h / 8); x.stroke(); } }); }

export function buildTerrace(W, opts = {}) {
  const YC = opts.cut ?? 17, X0 = 3, X1 = 27, Y0 = 5, Y1 = 33, ZF = 0.5, ZB = 10, ZT = 10.9, PH = 3, PT = 0.5;
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const WALL = opts.wall ?? '#F4EBDD';
  const wallM = std(WALL, { roughness: 0.9 }), concM = std('#A89584', { roughness: 0.95 }), topM = std('#D9C6AA', { roughness: 0.92 }), floorM = std('#D9B48A', { roughness: 0.7 });
  const frameM = std('#3E2C22', { roughness: 0.6 }), glassM = std('#9FB8BE', { roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.55 });
  // slab: top face = terrace finish, other faces = concrete (so the section reads)
  const slabMats = (fade) => { const c = fade ? concM.clone() : concM, t = fade ? topM.clone() : topM; return [c, c, t, c, c, c]; };
  const part = (x0, x1, y0, y1, z0, z1, m) => boxAt(x0, x1, y0, y1, z0, z1, m);

  // ---- permanent (back) part: y >= YC
  const back = new THREE.Group(); root.add(back);
  back.add(part(X0 - 0.4, X1 + 0.4, Y0 - 0.4, Y1 + 0.4, -0.05, ZF, std('#E9DCC6')));                      // plinth (full length — it stays)
  back.add(part(X0 + 0.5, X1 - 0.5, YC, Y1 - 0.5, ZF, ZF + 0.08, floorM));                               // room floor (back half)
  back.add(part(X0, X0 + 0.5, YC, Y1, ZF, ZB, wallM)); back.add(part(X1 - 0.5, X1, YC, Y1, ZF, ZB, wallM)); back.add(part(X0, X1, Y1 - 0.5, Y1, ZF, ZB, wallM));
  const slabBack = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, ZT - ZB, Y1 - YC), slabMats(false)); slabBack.position.copy(P((X0 + X1) / 2, (YC + Y1) / 2, (ZB + ZT) / 2));
  slabBack.castShadow = slabBack.receiveShadow = true; back.add(slabBack);
  back.add(part(X0, X0 + PT, YC, Y1, ZT, ZT + PH, wallM)); back.add(part(X1 - PT, X1, YC, Y1, ZT, ZT + PH, wallM)); back.add(part(X0, X1, Y1 - PT, Y1, ZT, ZT + PH, wallM));
  // a window on the right (+x) side wall and furniture in the room
  back.add(part(X1 - 0.05, X1 + 0.08, 22, 27, 3.2, 7.6, frameM)); back.add(part(X1 + 0.04, X1 + 0.1, 22.3, 26.7, 3.5, 7.3, glassM));
  back.add(part(8, 15, 29.6, 32.3, ZF + 0.08, ZF + 1.6, std('#8C6A55', { roughness: 0.8 }))); back.add(part(8, 15, 31.6, 32.4, ZF + 1.6, ZF + 3.0, std('#8C6A55')));   // sofa
  back.add(part(10, 13.5, 24.5, 27, ZF + 0.08, ZF + 0.25, std('#C9A27C'))); back.add(part(10.2, 13.3, 24.7, 26.8, ZF + 1.2, ZF + 1.45, std('#6B4A35'))); // rug + table top
  [[10.4, 24.9], [13.1, 24.9], [10.4, 26.6], [13.1, 26.6]].forEach(([x, y]) => back.add(part(x - 0.1, x + 0.1, y - 0.1, y + 0.1, ZF + 0.25, ZF + 1.2, std('#6B4A35'))));
  back.add(part(19, 24, 32.2, 32.5, ZF + 3, ZF + 6.5, std('#CFC2AE')));                                    // wall art panel

  // ---- removable (front) part: y < YC — fades/lifts away for the cut-away
  const frontMats = []; const fm = (m) => { const c = m.clone(); c.transparent = true; frontMats.push(c); return c; };
  const front = new THREE.Group(); root.add(front);
  front.add(part(X0 + 0.5, X1 - 0.5, Y0 + 0.5, YC, ZF, ZF + 0.08, floorM));                               // floor stays visible (shared material, not faded)
  const fW = fm(wallM), fFrame = fm(frameM), fGlass = fm(glassM); const fSlab = slabMats(true).map((m, i) => { m.transparent = true; frontMats.push(m); return m; });
  const lift = new THREE.Group(); front.add(lift);
  lift.add(part(X0, X0 + 0.5, Y0, YC, ZF, ZB, fW)); lift.add(part(X1 - 0.5, X1, Y0, YC, ZF, ZB, fW));
  lift.add(part(X0, 9, Y0, Y0 + 0.5, ZF, ZB, fW)); lift.add(part(13, X1, Y0, Y0 + 0.5, ZF, ZB, fW)); lift.add(part(9, 13, Y0, Y0 + 0.5, 8, ZB, fW));   // front wall with a door gap
  lift.add(part(9.1, 12.9, Y0 - 0.05, Y0 + 0.05, ZF, 8, fm(std('#7A5238', { roughness: 0.6 }))));                                                // door
  lift.add(part(16, 23, Y0 - 0.08, Y0 + 0.02, 3.4, 7.4, fFrame)); lift.add(part(16.3, 22.7, Y0 - 0.12, Y0 - 0.06, 3.7, 7.1, fGlass));               // window
  const slabFront = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, ZT - ZB, YC - Y0), fSlab); slabFront.position.copy(P((X0 + X1) / 2, (Y0 + YC) / 2, (ZB + ZT) / 2)); slabFront.castShadow = true; lift.add(slabFront);
  lift.add(part(X0, X0 + PT, Y0, YC, ZT, ZT + PH, fW)); lift.add(part(X1 - PT, X1, Y0, YC, ZT, ZT + PH, fW)); lift.add(part(X0, X1, Y0, Y0 + PT, ZT, ZT + PH, fW));
  const frontMeshes = []; lift.traverse((o) => o.isMesh && frontMeshes.push(o));
  const cutaway = { p: 0, set(p) { p = clamp(p); cutaway.p = p; const e = ease(p); lift.position.set(0, 14 * e, 0); frontMats.forEach((m) => { m.opacity = 1 - clamp(p * 1.25); m.depthWrite = p < 0.05; });
    lift.visible = p < 0.99; frontMeshes.forEach((o) => (o.castShadow = p < 0.05)); } };
  cutaway.set(0);
  // where the terrace surface ends in the current state (the front edge moves back when cut)
  const terraceY0 = () => (cutaway.p > 0.5 ? YC : Y0 + PT);

  // ---- stain: ceiling underside + the inside face of the left wall (camera sees it through the cut) + wet band in the slab section
  const bt = blotchTex(5), bt2 = blotchTex(9);
  const stainMat = new THREE.MeshBasicMaterial({ map: bt, transparent: true, depthWrite: false, opacity: 0 }), stainMat2 = new THREE.MeshBasicMaterial({ map: bt2, transparent: true, depthWrite: false, opacity: 0 });
  const stainCeil = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), stainMat); stainCeil.rotation.x = Math.PI / 2; stainCeil.position.copy(P(7, YC + 4, ZB - 0.02)); root.add(stainCeil);
  const stainWall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), stainMat2); stainWall.position.copy(P(9.5, Y1 - 0.52, ZB - 3.6)); root.add(stainWall);   // back wall, inside face (faces the cut)
  const wetBand = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#5E4632', transparent: true, opacity: 0, depthWrite: false }));
  wetBand.position.copy(P(7.5, YC - 0.03, ZB + 0.28)); root.add(wetBand);
  const flakes = []; { const r = rng(21); for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.55 + r() * 0.4, 0.4 + r() * 0.3), std('#F7EFE2', { side: THREE.DoubleSide }));
    f.userData = { x: 6.5 + r() * 6, z: ZB - 2.8 - r() * 2.4, a: 0.4 + r() * 0.8 }; root.add(f); flakes.push(f); } }
  const stain = { set(p) { p = clamp(p); const e = easeOut(p); stainMat.opacity = stainMat2.opacity = 0.95 * clamp(p * 2);
      stainCeil.scale.set(2 + 7 * e, 2 + 6 * e, 1); stainWall.scale.set(1.5 + 6 * e, 1.2 + 3.4 * e, 1); stainCeil.visible = stainWall.visible = p > 0.01;
      wetBand.visible = p > 0.01; wetBand.material.opacity = 0.55 * clamp(p * 1.5); wetBand.scale.set(3 + 7 * e, 0.5, 1);
      flakes.forEach((f, i) => { const k = stag(p, i, flakes.length, 0.6); f.visible = k > 0.02; const u = f.userData; f.position.copy(P(u.x, Y1 - 0.56 - 0.35 * k * u.a, u.z));
        f.rotation.set(-0.9 * k * u.a, 0.3 * u.a, 0); f.scale.setScalar(Math.max(0.01, k)); }); } };
  stain.set(0);

  // ---- outlets: back parapet (x 8, 22) + right parapet (y 27); grate, leaves (block), dome guard
  const OUT = [[8, Y1 - PT, 'b'], [22, Y1 - PT, 'b'], [X1 - PT, 26, 'r']];
  const leafMs = ['#8A7A3A', '#A0662E', '#6F7A3A'].map((c) => std(c, { roughness: 0.8 })); const guardM = std('#5A4A3E', { metalness: 0.5, roughness: 0.4, wireframe: true });
  const outlets = { pos: OUT.map(([x, y]) => [x, y]), items: OUT.map(([x, y, side], i) => { const g = new THREE.Group(); g.position.copy(P(x, y, ZT)); if (side === 'r') g.rotation.y = -Math.PI / 2; root.add(g);
      const hole = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.3), std('#2B211B')); hole.position.set(0, 0.45, -0.1); g.add(hole);
      for (let k = -2; k <= 2; k++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.8, 0.06), std('#7C6B5C', { metalness: 0.4, roughness: 0.4 })); bar.position.set(k * 0.26, 0.45, 0.07); g.add(bar); }
      const sump = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), std('#CDBDA6')); sump.rotation.x = -Math.PI / 2; sump.position.set(0, 0.012, 0.75); g.add(sump);
      const pipeOut = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, ZT, 16), std('#D8CCBB')); pipeOut.position.set(0, -ZT / 2, -0.85); g.add(pipeOut);   // downpipe behind the wall
      const leaves = new THREE.Group(); g.add(leaves); const r = rng(40 + i);
      for (let k = 0; k < 9; k++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.22 + r() * 0.12, 8, 6), leafMs[k % 3]); l.scale.set(1.3, 0.35, 0.9); l.position.set((r() - 0.5) * 1.6, 0.1 + r() * 0.35, 0.25 + r() * 0.9); l.rotation.y = r() * 3; leaves.add(l); }
      const guard = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), guardM); guard.position.set(0, 0.02, 0.6); g.add(guard);
      return { g, leaves, guard }; }),
    block(p) { outlets.items.forEach((o, i) => { const k = easeOut(stag(clamp(p), i, 3, 0.4)); o.leaves.visible = k > 0.01; o.leaves.scale.setScalar(Math.max(0.01, k)); }); },
    guard(p) { outlets.items.forEach((o, i) => { const k = easeOut(stag(clamp(p), i, 3, 0.4)); o.guard.visible = k > 0.01; o.guard.scale.setScalar(Math.max(0.01, k)); }); },
    set(p) { outlets.items.forEach((o) => (o.g.visible = p > 0.01)); } };
  outlets.block(0); outlets.guard(0);

  // ---- crack: jagged line on the slab top from the cut edge back, plus a wedge down into the section face
  const CR = [[18, YC + 0.02], [18.5, YC + 1.6], [17.8, YC + 3.2], [18.7, YC + 4.9], [18.1, YC + 6.6], [18.9, YC + 8.2]];
  const crackM = new THREE.MeshBasicMaterial({ color: '#3A2A20' }), sealM = std('#EF4B06', { emissive: new THREE.Color('#EF4B06'), emissiveIntensity: 0.55, roughness: 0.5 });
  const segs = CR.slice(1).map((b, i) => { const a = CR[i]; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, L), crackM); m.position.copy(P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ZT + 0.01)); m.rotation.y = Math.atan2(dx, dy); root.add(m);
    const s = new THREE.Mesh(new THREE.BoxGeometry(1, 0.06, L), sealM); s.position.copy(P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ZT + 0.03)); s.rotation.y = Math.atan2(dx, dy); root.add(s); return { m, s }; });
  const wedgeShape = new THREE.Shape(); wedgeShape.moveTo(-0.5, 0); wedgeShape.lineTo(0.5, 0); wedgeShape.lineTo(0, -1); wedgeShape.closePath();
  const wedge = new THREE.Mesh(new THREE.ShapeGeometry(wedgeShape), crackM); wedge.position.copy(P(18, YC - 0.02, ZT)); root.add(wedge);
  const wedgeSeal = new THREE.Mesh(new THREE.ShapeGeometry(wedgeShape), sealM); wedgeSeal.position.copy(P(18, YC - 0.03, ZT)); root.add(wedgeSeal);
  let crackP = 0, crackA = 0.5, sealP = 0;
  const crackUpd = () => { const w = 0.08 + 0.42 * crackA; segs.forEach((g, i) => { const k = clamp(crackP * segs.length - i); g.m.visible = k > 0.01; g.m.scale.set(w, 1, Math.max(0.01, k));
      const ks = clamp(sealP * segs.length - i); g.s.visible = ks > 0.01 && crackP > 0.01; g.s.scale.set(Math.max(0.16, w + 0.1), 1, Math.max(0.01, ks)); });
    wedge.visible = crackP > 0.01; wedge.scale.set(Math.max(0.01, w * 1.4), 0.62 * clamp(crackP * 2), 1); wedgeSeal.visible = sealP > 0.01 && crackP > 0.01; wedgeSeal.scale.set(Math.max(0.01, (w * 1.4 + 0.1) * easeOut(sealP)), 0.62 * easeOut(sealP), 1); };
  const crack = { pts: CR, set(p) { crackP = clamp(p); crackUpd(); }, open(a) { crackA = clamp(a); crackUpd(); }, seal(p) { sealP = clamp(p); crackUpd(); } };
  crack.set(0);

  // ---- slab-to-parapet joint: glowing line along the inner base of the parapet (back U), drawn on
  const jointM = new THREE.MeshBasicMaterial({ color: '#FF7A2E', toneMapped: false });
  const JP = [[X0 + PT, YC], [X0 + PT, Y1 - PT], [X1 - PT, Y1 - PT], [X1 - PT, YC]]; const jSegs = JP.slice(1).map((b, i) => { const a = JP[i]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1), jointM); root.add(m); return { a, b, L, m }; });
  const totalJ = jSegs.reduce((s, g) => s + g.L, 0);
  const parapetJoint = { set(p) { let d = clamp(p) * totalJ; jSegs.forEach((g) => { const k = clamp(d / g.L); d -= g.L; g.m.visible = k > 0.01; const ax = g.a[0], ay = g.a[1], bx = ax + (g.b[0] - ax) * k, by = ay + (g.b[1] - ay) * k;
      g.m.position.copy(P((ax + bx) / 2, (ay + by) / 2, ZT + 0.08)); g.m.scale.set(1, 1, Math.max(0.01, g.L * k)); g.m.rotation.y = Math.atan2(g.b[0] - ax, g.b[1] - ay); }); } };
  parapetJoint.set(0);

  // ---- pipe through the roof + sealed collar
  const PIPE = [12, 27]; const pipeG = new THREE.Group(); pipeG.position.copy(P(PIPE[0], PIPE[1], ZT)); root.add(pipeG);
  const pipeM = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 3.2, 20), std('#D3C7B6', { roughness: 0.5 })); pipeM.position.y = 1.6 - 0.9; pipeM.castShadow = true; pipeG.add(pipeM);
  const capM = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 20), std('#B4A795')); capM.position.y = 2.36; pipeG.add(capM);
  const collarM = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.16, 12, 28), sealM); collarM.rotation.x = Math.PI / 2; collarM.position.y = 0.12; pipeG.add(collarM);
  const pipe = { pos: PIPE, set(p) { pipeG.visible = p > 0.01; pipeG.scale.set(1, Math.max(0.01, easeOut(p)), 1); }, collar(p) { collarM.visible = p > 0.01; collarM.scale.setScalar(Math.max(0.01, easeOut(p))); } };
  pipe.set(1); pipe.collar(0);

  // ---- ponding water: puddles (low spots) or a full sheet (ponding test); in section the sheet shows its depth at the cut
  const waterM = std('#4FA9CC', { roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.72, depthWrite: false, emissive: new THREE.Color('#1F6F8E'), emissiveIntensity: 0.25 });
  const PUD = [[17.5, YC + 3, 3.2, 2.2], [11, 24.5, 2.6, 1.7], [21.5, 29.5, 2.2, 1.5], [7.5, 30.5, 1.8, 1.3]];
  const puddles = PUD.map(([x, y, rx, ry]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), waterM); m.rotation.x = -Math.PI / 2; m.scale.set(rx, ry, 1); m.position.copy(P(x, y, ZT + 0.03)); root.add(m); return m; });
  const sheet = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), waterM); root.add(sheet);
  const ponding = { set(level, area = 'puddles') { level = clamp(level); const full = area === 'full';
      puddles.forEach((m, i) => { const k = easeOut(stag(level, i, puddles.length, 0.4)); m.visible = !full && k > 0.01; m.scale.set(PUD[i][2] * Math.max(0.05, k), PUD[i][3] * Math.max(0.05, k), 1); });
      sheet.visible = full && level > 0.01; const y0 = terraceY0(), y1 = Y1 - PT, h = 0.02 + 0.55 * level; sheet.scale.set(X1 - X0 - 2 * PT - 0.04, h, y1 - y0 - 0.02); sheet.position.copy(P((X0 + X1) / 2, (y0 + y1) / 2, ZT + h / 2 + 0.01)); } };
  ponding.set(0);

  // ---- seepage inside the slab section (y = YC face): crack → along the slab → down at the wall into the stain
  const SEEP = [[18, ZT - 0.05], [17.6, ZB + 0.45], [13, ZB + 0.4], [8, ZB + 0.32], [7, ZB + 0.25], [6.8, ZB - 1.4]].map(([x, z]) => P(x, YC - 0.08, z));
  const seepCurve = new THREE.CatmullRomCurve3(SEEP, false, 'catmullrom', 0.2);
  const seepLine = new THREE.Mesh(new THREE.TubeGeometry(seepCurve, 80, 0.05, 6, false), new THREE.MeshBasicMaterial({ color: '#3E9CC4', transparent: true, opacity: 0 })); root.add(seepLine);
  const dropM = new THREE.MeshBasicMaterial({ color: '#5BC0E8', toneMapped: false }); const drops = Array.from({ length: 9 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), dropM); root.add(d); return d; });
  const seep = { set(t, a) { a = clamp(a); seepLine.visible = a > 0.01; seepLine.material.opacity = 0.55 * a; drops.forEach((d, i) => { const u = ((t * 0.22 + i / drops.length) % 1 + 1) % 1; d.visible = a > 0.01;
      d.position.copy(seepCurve.getPointAt(u)); d.scale.setScalar(Math.max(0.01, a * (0.7 + 0.5 * Math.sin(u * Math.PI)))); }); } };
  seep.set(0, 0);

  // ---- drain flow: chevrons sliding over the terrace toward the outlets
  const flowM = new THREE.MeshBasicMaterial({ color: '#21A99A', toneMapped: false, transparent: true });
  const chev = new THREE.Shape(); chev.moveTo(-0.45, -0.3); chev.lineTo(0, 0.25); chev.lineTo(0.45, -0.3); chev.lineTo(0.45, -0.05); chev.lineTo(0, 0.5); chev.lineTo(-0.45, -0.05); chev.closePath();
  const chevG = new THREE.ShapeGeometry(chev); const LANES = [[[12, YC + 2], [8, Y1 - 1.6]], [[17, YC + 3], [22, Y1 - 1.6]], [[23, YC + 1.5], [X1 - 1.4, 26]], [[6, YC + 3], [8, Y1 - 1.6]], [[20, 23], [22, Y1 - 1.6]]];
  const chevs = []; LANES.forEach(([a, b], li) => { for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(chevG, flowM); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 1; root.add(m); chevs.push({ m, a, b, k, li }); } });
  const drainFlow = { set(t, a) { a = clamp(a); flowM.opacity = 0.9 * a; chevs.forEach((c) => { const u = ((t * 0.35 + c.k / 4 + c.li * 0.13) % 1 + 1) % 1; c.m.visible = a > 0.01;
      c.m.position.copy(P(c.a[0] + (c.b[0] - c.a[0]) * u, c.a[1] + (c.b[1] - c.a[1]) * u, ZT + 0.09)); c.m.scale.setScalar(Math.max(0.01, a * Math.sin(Math.PI * u) * 1.8)); }); } };
  drainFlow.set(0, 0);

  // ---- waterproofing layers (cut-away region y ≥ YC): primer, base coat, reinforcement mesh, top coat — strata visible at the cut
  const LT = 0.13, LY0 = YC, LY1 = Y1 - PT, LX0 = X0 + PT, LX1 = X1 - PT;
  const layerMats = [std('#CBB89C', { roughness: 0.9 }), std('#9C8E7E', { roughness: 0.85 }), std('#F1E8D9', { map: gridTex(), roughness: 0.8 }), std('#F6F2EA', { roughness: 0.35 })];
  layerMats[2].map.wrapS = layerMats[2].map.wrapT = THREE.RepeatWrapping; layerMats[2].map.repeat.set(6, 4);
  const FLAP = 6;   // front flap length (y YC..YC+FLAP) that peels for the top layers
  const layerItems = layerMats.map((m, i) => { const g = new THREE.Group(); root.add(g); const z0 = ZT + i * LT;
    const rest = boxAt(LX0, LX1, LY0 + FLAP, LY1, z0, z0 + LT, m); g.add(rest);
    const pivot = new THREE.Group(); pivot.position.copy(P(LX0, LY0 + FLAP, z0)); g.add(pivot);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(LX1 - LX0, LT, FLAP), m); flap.position.set((LX1 - LX0) / 2, LT / 2, FLAP / 2); flap.castShadow = true; pivot.add(flap);
    return { g, pivot, z0, m, base: m.color.clone() }; });
  let layP = 0, peelP = 0, peelRed = 1;
  const RED = new THREE.Color('#D93A2B');
  const layUpd = () => { layerItems.forEach((L, i) => { const k = easeOut(stag(layP, i, layerItems.length, 0.7)); L.g.visible = k > 0.01; L.g.position.set(0, 3 * (1 - k), 0); L.g.scale.set(1, Math.max(0.01, k), 1);
      const peel = i >= 2 ? ease(peelP) * (i === 3 ? 1 : 0.75) : 0; L.pivot.rotation.x = 0.55 * peel; L.m.color.copy(L.base).lerp(RED, i >= 2 ? 0.75 * peelRed * clamp(peelP * 1.5) : 0); }); };
  const layers = { thickness: LT * 4, set(p) { layP = clamp(p); layUpd(); }, peel(p, red = 1) { peelP = clamp(p); peelRed = red; layUpd(); } };
  layers.set(0);

  // ---- dust specks on the slab top
  const dustM = new THREE.MeshBasicMaterial({ color: '#9A8A78', transparent: true, opacity: 0.85 }); const dr = rng(33);
  const dust = new THREE.InstancedMesh(new THREE.CircleGeometry(0.09, 6), dustM, 420); const dm = new THREE.Matrix4(), dq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const dustPts = Array.from({ length: 420 }, () => [LX0 + dr() * (LX1 - LX0), LY0 + dr() * (LY1 - LY0), 0.5 + dr() * 1.6]); root.add(dust);
  const dustObj = { set(p) { p = clamp(p); dust.visible = p > 0.01; dustPts.forEach(([x, y, s], i) => { const k = clamp(p * 1.3 - (i / dustPts.length) * 0.3); dm.compose(P(x, y, ZT + 0.025), dq, new THREE.Vector3(s * k, s * k, 1)); dust.setMatrixAt(i, dm); }); dust.instanceMatrix.needsUpdate = true; } };
  dustObj.set(0);

  // ---- plant pots + small water tank on the terrace, liftable onto stands
  const potItems = [[7, 30.5, 'pot'], [9.3, 30.8, 'pot'], [24.5, 22.5, 'pot'], [21.5, 30.3, 'tank']].map(([x, y, kind], i) => { const g = new THREE.Group(); g.position.copy(P(x, y, ZT)); root.add(g);
    const body = new THREE.Group(); g.add(body);
    if (kind === 'pot') { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 1.1, 20), std('#B86A42', { roughness: 0.8 })); pot.position.y = 0.55; pot.castShadow = true; body.add(pot);
      const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), std('#9AA05A', { flatShading: true })); pl.position.y = 1.65; pl.scale.set(1, 0.9, 1); pl.castShadow = true; body.add(pl); }
    else { const tk = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.6, 28), std('#E2DED6', { roughness: 0.6 })); tk.position.y = 1.3; tk.castShadow = true; body.add(tk);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.15, 20), std('#BDB5A8')); lid.position.y = 2.66; body.add(lid); }
    const stand = new THREE.Group(); g.add(stand); const R = kind === 'pot' ? 0.6 : 1.3, H = kind === 'pot' ? 0.9 : 1.0;
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, H, 0.14), std('#4B3A2E', { metalness: 0.3 })); leg.position.set(a * R * 0.75, H / 2, b * R * 0.75); stand.add(leg); });
    const top = new THREE.Mesh(new THREE.BoxGeometry(R * 1.8, 0.1, R * 1.8), std('#4B3A2E', { metalness: 0.3 })); top.position.y = H; stand.add(top); return { g, body, stand, H }; });
  const pots = { set(p) { potItems.forEach((o, i) => { const k = easeOut(stag(clamp(p), i, potItems.length, 0.4)); o.g.visible = k > 0.01; o.g.scale.setScalar(Math.max(0.01, k)); }); },
    lift(p) { potItems.forEach((o) => { const k = ease(p); o.body.position.y = o.H * k + 0.05 * k; o.stand.visible = k > 0.01; o.stand.scale.set(1, Math.max(0.01, k), 1); }); } };
  pots.set(0); pots.lift(0);

  // ---- ceiling check: a soft glow where the stain was (teal = dry / ok, red = still damp)
  const chkM = new THREE.MeshBasicMaterial({ color: '#21A99A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const chkWall = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 4.4), chkM); chkWall.position.copy(P(9.5, Y1 - 0.54, ZB - 3.6)); root.add(chkWall);
  const chkCeil = new THREE.Mesh(new THREE.PlaneGeometry(9, 8), chkM); chkCeil.rotation.x = Math.PI / 2; chkCeil.position.copy(P(7.5, YC + 4, ZB - 0.03)); root.add(chkCeil);
  const ceilingCheck = { set(p, ok = true) { p = clamp(p); chkM.color.set(ok ? '#21A99A' : '#D93A2B'); chkM.opacity = 0.42 * p; chkWall.visible = chkCeil.visible = p > 0.01; } };
  ceilingCheck.set(0);

  const reset = () => { cutaway.set(0); stain.set(0); outlets.block(0); outlets.guard(0); crack.set(0); crack.open(0.5); crack.seal(0); parapetJoint.set(0); pipe.set(1); pipe.collar(0);
    ponding.set(0); seep.set(0, 0); drainFlow.set(0, 0); layers.set(0); layers.peel(0); dustObj.set(0); pots.set(0); pots.lift(0); ceilingCheck.set(0); };

  return { root, W, YC, levels: { floor: ZF, slabBottom: ZB, slabTop: ZT, parapetTop: ZT + PH }, foot: [X0, Y0, X1, Y1],
    cutaway, stain, outlets, crack, parapetJoint, pipe, ponding, seep, drainFlow, layers, dust: dustObj, pots, ceilingCheck, reset,
    stainAt: [9.5, Y1 - 0.5, ZB - 3.6], crackAt: [18, YC + 3, ZT] };
}
