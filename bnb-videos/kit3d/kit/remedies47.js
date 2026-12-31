// Y47 remedies kit (Vaastu remedies without demolition). Builds on kitchen31.js (imported READ-ONLY: sand plot, compound wall, cut-away house
// shell, the SE kitchen with stove / sink / gas, the compass pedestal) and adds a LIVED-IN house: low partition walls (study, bedroom, bath,
// NW guest room, living), simple 3D furniture (bed + floor direction ring + head arrow, study desk + chair + lamp + screen, a living storage
// cupboard with shelves, a heavy bedroom cupboard, a floor lamp, a WC with a drain pipe), clutter boxes that fly into the cupboard, a curtain at
// an east window (tall wall panel) with a light shaft, a study window shaft, a beam on two columns over the bed, a damp stain, a paint roller
// that recolours a wall, a "structure" wall section that rises with a glowing column + beam, a hammer and a cutter, room floor glows and
// floor labels, 3D signboards (on legs), floating cards, three trays with suggestion cards and a teal padlock, and a 3D checklist board.
// Every set(...) is a pure function of its inputs; call reset() once per frame (it also resets the kitchen31 kit).
//
// Coordinates (as kitchen31.js): plan feet, x across (seen from the road), y depth (0 = road side = NORTH), z above the plot top.
// EAST = the x = 0 side, SOUTH = the back (y = 40), WEST = x = 30. The default camera looks from the front-RIGHT, so it sees the inner faces of
// the east (x = 3) and south (y = 36) walls and every face that points north (−y) or west (+x).
// Headings θ (rotation about the vertical) for furniture whose "front" points plan-north: N 0, E −π/2, S π, W π/2.
// Flicker rule: no coplanar visible surfaces; decals ≥ 0.03 ft proud with polygonOffset; partitions sit a few hundredths below the outer walls.
import * as THREE from 'three';
import { buildKitchen } from './kitchen31.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.8, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B';
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const UNIT = new THREE.BoxGeometry(1, 1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10), CONE = new THREE.ConeGeometry(1, 1, 16);
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(UNIT, m); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); setBox(me, x0, x1, y0, y1, z0, z1); return me; }
function setBox(me, x0, x1, y0, y1, z0, z1) { me.visible = Math.abs(x1 - x0) > 0.005 && Math.abs(z1 - z0) > 0.005 && Math.abs(y1 - y0) > 0.005;
  me.scale.set(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
const flat = (w, h, m, parent, x, y, z) => { const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.rotation.x = -Math.PI / 2; me.position.copy(P(x, y, z)); parent.add(me); return me; };
const Yv = new THREE.Vector3(0, 1, 0);
function between(me, a, b, r) { const A = P(...a), B = P(...b), d = B.clone().sub(A), L = d.length(); me.visible = L > 0.01; if (!me.visible) return;
  me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(Yv, d.normalize()); me.scale.set(r, L, r); }
function pipePool(parent, n = 10, r = 0.12) {
  const m = std('#9AA7B6', { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }); const segs = [], joints = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Mesh(CYL, m); s.castShadow = true; parent.add(s); segs.push(s); const j = new THREE.Mesh(SPH, m); parent.add(j); joints.push(j); }
  return { set(p, pts, color = '#9AA7B6', glow = 0) { segs.forEach((s) => (s.visible = false)); joints.forEach((j) => (j.visible = false)); if (p <= 0.001 || !pts || pts.length < 2) return;
    m.color.set(color); m.emissive.set(color); m.emissiveIntensity = glow;
    for (let i = 0; i < pts.length - 1 && i < n; i++) { between(segs[i], pts[i], pts[i + 1], r); const j = joints[i]; j.visible = true; j.position.copy(P(...pts[i])); j.scale.setScalar(r * 1.15); }
    const jl = joints[Math.min(n - 1, pts.length - 1)]; jl.visible = true; jl.position.copy(P(...pts[pts.length - 1])); jl.scale.setScalar(r * 1.15); } };
}
function arrowPool(parent, n = 8) {
  const list = []; for (let i = 0; i < n; i++) { const m = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false });
    const sh = new THREE.Mesh(CYL, m), hd = new THREE.Mesh(CONE, m); sh.renderOrder = hd.renderOrder = 9; parent.add(sh, hd); list.push({ m, sh, hd }); }
  return { hide() { list.forEach((a) => (a.sh.visible = a.hd.visible = false)); },
    put(i, a, b, color = TEAL, op = 1, r = 0.12) { const A = list[i]; if (!A || op <= 0.01) return; A.m.color.set(color); A.m.opacity = clamp(op);
      const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), hl = Math.min(0.9, L * 0.35), k = (L - hl) / L; const mid = [a[0] + d[0] * k, a[1] + d[1] * k, a[2] + d[2] * k];
      between(A.sh, a, mid, r); A.sh.visible = true; between(A.hd, mid, b, 1); A.hd.scale.set(r * 3, hl, r * 3); A.hd.visible = true; } };
}
function ballPool(parent, n, color, op = 1) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, toneMapped: false, depthWrite: false }); const list = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(SPH, m); b.renderOrder = 9; b.visible = false; parent.add(b); list.push(b); }
  return { m, hide() { list.forEach((b) => (b.visible = false)); }, put(i, p, r) { const b = list[i]; if (!b) return; b.visible = r > 0.005; b.position.copy(P(...p)); b.scale.setScalar(Math.max(0.001, r)); } };
}
// keep a transparent mesh out of the GTAO normal/depth pass (it renders every mesh with an override material; a light shaft or an x-ray wall would
// otherwise get a dark AO cloud): when drawn with a material that isn't its own, its draw range is emptied for that one draw.
function noAO(me, when = () => true) { const own = me.material; me.onBeforeRender = (r, sc, cam, geo, mat) => { if (mat !== own && when()) { me.userData.dr = geo.drawRange.count; geo.setDrawRange(0, 0); } };
  me.onAfterRender = (r, sc, cam, geo) => { if (me.userData.dr !== undefined) { geo.setDrawRange(0, me.userData.dr); me.userData.dr = undefined; } }; }
// additive light shaft (window quad → floor quad), as kitchen31's
function shaftMesh(parent) {
  const geo = new THREE.BufferGeometry(); const sv = new Float32Array(24); geo.setAttribute('position', new THREE.BufferAttribute(sv, 3));
  geo.setIndex([0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]); geo.setAttribute('alpha', new THREE.BufferAttribute(new Float32Array([1, 1, 1, 1, 0, 0, 0, 0]), 1));
  const m = new THREE.ShaderMaterial({ uniforms: { op: { value: 0 }, col: { value: new THREE.Color('#FFE6BC') } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: 'attribute float alpha; varying float va; void main(){ va = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float op; uniform vec3 col; varying float va; void main(){ gl_FragColor = vec4(col * op * (0.25 + 0.75 * va), 1.0); }' });
  const me = new THREE.Mesh(geo, m); me.renderOrder = 11; me.frustumCulled = false; parent.add(me); noAO(me);
  const glowTex = tex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.6, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const pm = new THREE.MeshBasicMaterial(decal({ color: '#FFDCA0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, map: glowTex })); const patch = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), pm); patch.rotation.x = -Math.PI / 2; patch.renderOrder = 8; parent.add(patch);
  return { set(a, win, land, col = '#FFE6BC', pz = 1.3) { me.visible = patch.visible = a > 0.01; if (!me.visible) return; m.uniforms.op.value = 0.85 * clamp(a); m.uniforms.col.value.set(col); pm.color.set(col); pm.opacity = 0.75 * clamp(a);
    [...win, ...land].forEach((q, i) => { const v = P(...q); sv[i * 3] = v.x; sv[i * 3 + 1] = v.y; sv[i * 3 + 2] = v.z; }); geo.attributes.position.needsUpdate = true;
    const cx = land.reduce((s, q) => s + q[0], 0) / 4, cy = land.reduce((s, q) => s + q[1], 0) / 4; patch.position.copy(P(cx, cy, pz)); patch.scale.set(4.2, 4.2, 1); } };
}
// board textures (dark navy board, accent bar, kicker + 1–2 lines; text shrinks to fit)
function boardTex(kicker, l1, l2, accent, bg = '#10233D', w = 1024, h = 576) { return tex(w, h, (x) => { x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, w, h, 48); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, w - 20, h - 20, 42); x.stroke();
  x.fillStyle = accent; x.fillRect(80, 92, 10, h - 196); x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = '800 46px Inter, Arial'; x.letterSpacing = '8px'; x.fillText(kicker, 130, 140); x.letterSpacing = '0px';
  let fs = 96; x.font = `700 ${fs}px Cormorant, Georgia`; while (fs > 54 && Math.max(x.measureText(l1).width, l2 ? x.measureText(l2).width : 0) > w - 190) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; }
  x.fillStyle = '#FFFFFF'; x.fillText(l1, 128, l2 ? 270 : 320); if (l2) x.fillText(l2, 128, 390); }); }

export function buildRemedies(W) {
  const KIT = buildKitchen(W); const root = KIT.root; const ZF = KIT.ZF; const resets = [];
  const G = new THREE.Group(); root.add(G);
  const PART = std('#F3E6D2', { roughness: 0.75, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 }), FRAME = std('#6E4128', { roughness: 0.6 });
  const WOOD = std('#B07A4E', { roughness: 0.55 }), WOOD2 = std('#8E5A36', { roughness: 0.55 }), FABRIC = std('#E9DCC8', { roughness: 0.9 }), BLANKET = std('#7FA6C9', { roughness: 0.9 });
  const METAL = std('#4D5C6E', { roughness: 0.45, metalness: 0.4 }), WHITE = std('#FFFFFF', { roughness: 0.35 });

  // ================= partitions (low, cut-away). Each piece sits slightly below the outer walls (no coplanar tops) =================
  const parts = []; const pw = (x0, x1, y0, y1, dz = 0.03) => { const me = box(G, x0, x1, y0, y1, ZF, ZF + 2.2 - dz, PART); parts.push({ me, x0, x1, y0, y1, dz }); return me; };
  // study (x 3.5..12.6, y 14..25): north wall with door gap x 9.4..11.9; west wall in line with the kitchen's west wall
  pw(3.5, 9.4, 14.0, 14.45); pw(11.9, 13.03, 14.0, 14.45, 0.05); pw(12.6, 13.03, 14.45, 24.97, 0.04);
  // NW guest room (x 21..26.5, y 6.5..14) + bath (x 21..26.5, y 14..23): east wall with two door gaps, a wall between them
  pw(21.0, 21.45, 6.5, 9.6); pw(21.0, 21.45, 12.2, 15.6, 0.05); pw(21.0, 21.45, 18.6, 22.97, 0.05); pw(21.45, 26.5, 14.0, 14.45, 0.04);
  // bedroom (x 13..26.5, y 23..35.5): north wall = door gap x 13.4..15.8, STRUCTURE section x 15.8..21 (separate, below), x 21..26.5; a closing piece by the kitchen
  pw(21.0, 26.5, 23.0, 23.45, 0.02); pw(12.6, 13.03, 23.45, 24.97, 0.06); pw(13.03, 13.4, 23.0, 23.45, 0.05);
  const rooms = { h: 2.2, walls(h = 2.2) { rooms.h = h; parts.forEach((q) => setBox(q.me, q.x0, q.x1, q.y0, q.y1, ZF, ZF + h - q.dz)); struct.set(struct.p, struct.xr); },
    glow(a, color = ORANGE) { PART.emissive.set(color); PART.emissiveIntensity = 0.3 * clamp(a); } };
  resets.push(() => { rooms.walls(2.2); rooms.glow(0); });

  // ---- the structure wall section (bedroom north wall x 15.8..21): rises to full height; x-ray shows a column + beam (the load path)
  const SX0 = 15.8, SX1 = 21.0, SY0 = 23.0, SY1 = 23.45, FULL = 7.56;
  const SM = std('#F3E6D2', { roughness: 0.75, transparent: true, opacity: 1, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const swall = box(G, SX0, SX1, SY0, SY1, ZF, ZF + 2.17, SM); noAO(swall, () => SM.opacity < 0.9);
  const LOADM = std('#C9B79C', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
  const scol = box(G, SX1 - 0.75, SX1 - 0.08, SY0 + 0.06, SY1 - 0.06, ZF, ZF + FULL - 0.05, LOADM), sbeam = box(G, SX0 + 0.08, SX1 - 0.08, SY0 + 0.07, SY1 - 0.07, ZF + FULL - 0.75, ZF + FULL - 0.06, LOADM);
  const dashTex = tex(512, 512, (x) => { x.strokeStyle = '#FFFFFF'; x.lineWidth = 22; x.setLineDash([46, 30]); x.strokeRect(20, 20, 472, 472); });
  const dashM = new THREE.MeshBasicMaterial(decal({ map: dashTex, color: RED, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.8), dashM);
  dash.position.copy(P(17.6, SY0 - 0.05, ZF + 4.4)); dash.rotation.y = 0; dash.renderOrder = 7; G.add(dash);
  const struct = { p: 0, xr: 0, pos: [(SX0 + SX1) / 2, SY0, ZF + 3.5],
    // p: 0 = cut-away height, 1 = full height; xr: x-ray (wall goes translucent, column + beam glow orange)
    set(p = 0, xr = 0) { struct.p = p; struct.xr = xr; const h = lerp(rooms.h - 0.01, FULL, ease(p)); setBox(swall, SX0, SX1, SY0, SY1, ZF, ZF + h);
      SM.opacity = lerp(1, 0.45, clamp(xr)); SM.depthWrite = xr < 0.5; swall.renderOrder = xr > 0.5 ? 8 : 0;
      const show = p > 0.6 && xr > 0.01; scol.visible = sbeam.visible = show; LOADM.emissiveIntensity = 0.75 * clamp(xr); LOADM.color.set('#C9B79C').lerp(new THREE.Color(ORANGE), 0.6 * clamp(xr)); },
    glow(a, color = ORANGE) { SM.emissive.set(color); SM.emissiveIntensity = 0.35 * clamp(a); },
    window(a, color = RED) { dash.visible = a > 0.01; dashM.color.set(color); dashM.opacity = clamp(a); } };
  resets.push(() => { struct.set(0, 0); struct.glow(0); struct.window(0); });
  const loadArrows = arrowPool(G, 6);
  resets.push(() => loadArrows.hide());

  // ---- tall east-wall panels with a window hole (living window y 9.5..12.5, study window y 17.2..20.8); their inner faces face the camera
  const WALLM = std('#F6EADA', { roughness: 0.75 }), WF = std('#5C6B7C', { roughness: 0.5, metalness: 0.2 });
  const glassM = new THREE.MeshStandardMaterial({ color: '#BFE3F2', transparent: true, opacity: 0.25, roughness: 0.1, metalness: 0.1, depthWrite: false });
  const WZ0 = ZF + 3.0, WZ1 = ZF + 6.0, PH = ZF + 7.5;
  function tallPanel(y0, y1, wy0, wy1) { const g = new THREE.Group(); G.add(g); const x0 = 2.96, x1 = 3.54;
    box(g, x0, x1, y0, wy0, ZF, PH, WALLM); box(g, x0, x1, wy1, y1, ZF, PH, WALLM); box(g, x0, x1, wy0, wy1, ZF + 2.25, WZ0, WALLM); box(g, x0, x1, wy0, wy1, WZ1, PH, WALLM);
    const fr = 0.16; box(g, x0 - 0.04, x1 + 0.04, wy0 - fr, wy0, WZ0, WZ1, WF); box(g, x0 - 0.04, x1 + 0.04, wy1, wy1 + fr, WZ0, WZ1, WF); box(g, x0 - 0.04, x1 + 0.04, wy0 - fr, wy1 + fr, WZ0 - fr, WZ0, WF); box(g, x0 - 0.04, x1 + 0.04, wy0 - fr, wy1 + fr, WZ1, WZ1 + fr, WF);
    box(g, x0 - 0.02, x1 + 0.02, (wy0 + wy1) / 2 - 0.05, (wy0 + wy1) / 2 + 0.05, WZ0, WZ1, WF);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(wy1 - wy0, WZ1 - WZ0), glassM); gl.rotation.y = Math.PI / 2; gl.position.copy(P(3.25, (wy0 + wy1) / 2, (WZ0 + WZ1) / 2)); g.add(gl);
    // a thin dust film on the glass (cleaned in chapter 2)
    const dm = new THREE.MeshBasicMaterial({ color: '#8C8270', transparent: true, opacity: 0, depthWrite: false }); const dust = new THREE.Mesh(new THREE.PlaneGeometry(wy1 - wy0, WZ1 - WZ0), dm); dust.rotation.y = Math.PI / 2; dust.position.copy(P(3.62, (wy0 + wy1) / 2, (WZ0 + WZ1) / 2)); dust.renderOrder = 6; g.add(dust);
    return { g, dm, wy0, wy1 }; }
  const winL = tallPanel(8.4, 13.6, 9.5, 12.5), winS = tallPanel(16.2, 21.8, 17.2, 20.8);
  const panels = { set(a = 1) { winL.g.visible = winS.g.visible = a > 0.01; winL.g.scale.y = winS.g.scale.y = Math.max(0.001, a); }, dust(a) { winL.dm.opacity = 0.55 * clamp(a); } };
  resets.push(() => { panels.set(1); panels.dust(0); });
  // curtain on the living window: two halves that slide apart (open 0..1)
  const curM = std('#C98F6A', { roughness: 0.9, side: THREE.DoubleSide }); const curA = new THREE.Mesh(UNIT, curM), curB = new THREE.Mesh(UNIT, curM); curA.castShadow = curB.castShadow = true; G.add(curA, curB);
  const rod = box(G, 3.62, 3.72, 9.0, 13.0, WZ1 + 0.35, WZ1 + 0.45, METAL);
  const curtain = { set(open = 0) { const o = ease(open), hw = (12.9 - 9.1) / 2; const wA = lerp(hw, 0.45, o), wB = wA;
    setBox(curA, 3.66, 3.78, 9.1, 9.1 + wA, WZ0 - 0.4, WZ1 + 0.3); setBox(curB, 3.66, 3.78, 12.9 - wB, 12.9, WZ0 - 0.4, WZ1 + 0.3); } };
  resets.push(() => curtain.set(1));
  const shaftL = shaftMesh(G), shaftS = shaftMesh(G);
  const light = { living(a, col) { shaftL.set(a, [[3.4, 9.7, WZ1 - 0.1], [3.4, 12.3, WZ1 - 0.1], [3.4, 12.3, WZ0 + 0.1], [3.4, 9.7, WZ0 + 0.1]], [[9.0, 10.4, ZF + 0.1], [9.0, 13.6, ZF + 0.1], [6.0, 13.3, ZF + 0.1], [6.0, 10.0, ZF + 0.1]], col); },
    study(a, col) { shaftS.set(a, [[3.4, 17.4, WZ1 - 0.1], [3.4, 20.6, WZ1 - 0.1], [3.4, 20.6, WZ0 + 0.1], [3.4, 17.4, WZ0 + 0.1]], [[9.4, 18.4, ZF + 0.1], [9.4, 22.0, ZF + 0.1], [6.2, 21.6, ZF + 0.1], [6.2, 18.0, ZF + 0.1]], col); } };
  resets.push(() => { light.living(0); light.study(0); });

  // ---- room floor glows, a dark-room veil, floor labels
  const RECT = { entrance: [3.6, 13.0, 6.6, 13.9], study: [3.6, 12.5, 14.5, 24.9], bath: [21.5, 26.4, 14.5, 22.9], bedroom: [13.1, 26.4, 23.5, 35.4], guest: [21.5, 26.4, 6.6, 13.9], living: [13.1, 20.9, 14.5, 22.9], ne: [3.6, 8.2, 6.6, 10.6] };
  const rg = {}; Object.entries(RECT).forEach(([k, [x0, x1, y0, y1]]) => { const m = new THREE.MeshBasicMaterial(decal({ color: ORANGE, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    const me = flat(x1 - x0 - 0.3, y1 - y0 - 0.3, m, G, (x0 + x1) / 2, (y0 + y1) / 2, ZF + 0.04 + (k === 'ne' ? 0.012 : 0)); me.renderOrder = 5; rg[k] = { m, me, c: [(x0 + x1) / 2, (y0 + y1) / 2] }; });
  const veilM = new THREE.MeshBasicMaterial(decal({ color: '#0B1526', transparent: true, opacity: 0, depthWrite: false })); const veil = flat(8.7, 10.2, veilM, G, 8.05, 19.7, ZF + 0.055); veil.renderOrder = 6;
  const labelTex = {}; const lab = (s, c = '#FFFFFF') => labelTex[s + c] || (labelTex[s + c] = tex(1024, 256, (x) => { x.fillStyle = 'rgba(16,35,61,0.92)'; x.beginPath(); x.roundRect(8, 8, 1008, 240, 120); x.fill(); x.strokeStyle = c; x.lineWidth = 10; x.beginPath(); x.roundRect(14, 14, 996, 228, 114); x.stroke();
    x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 130px Cormorant, Georgia'; x.fillText(s, 512, 134); }));
  const labels = [0, 1].map(() => { const m = new THREE.MeshBasicMaterial(decal({ map: lab('room'), transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const me = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 2.6), m); me.rotation.x = -Math.PI / 2; me.renderOrder = 9; G.add(me); return { m, me }; });
  const roomsApi = { rect: RECT, centre: (k) => rg[k].c,
    floor(k, a, color = ORANGE, fill = 0.5) { const r = rg[k]; if (!r) return; r.me.visible = a > 0.01; r.m.color.set(color); r.m.opacity = fill * clamp(a); },
    dark(a) { veil.visible = a > 0.01; veilM.opacity = 0.62 * clamp(a); },
    // floor label i: text, colour, plan point, alpha, lift (arcs up while it travels)
    label(i, s, a, x, y, lift = 0, color = '#FFFFFF') { const L = labels[i]; L.me.visible = a > 0.01; L.m.map = lab(s, color); L.m.opacity = clamp(a); L.me.position.copy(P(x, y, ZF + 0.07 + lift)); L.me.scale.setScalar(Math.max(0.001, backOut(a))); } };
  resets.push(() => { Object.keys(rg).forEach((k) => roomsApi.floor(k, 0)); roomsApi.dark(0); labels.forEach((L) => (L.me.visible = false)); });

  // ================= furniture =================
  // generic placed group: front = plan north in local coords; heading θ as in the header
  const placed = (g) => ({ g, x: 0, y: 0, th: 0, place(x, y, th = 0, z = 0) { this.x = x; this.y = y; this.th = th; g.position.copy(P(x, y, z)); g.rotation.y = th; return this; } });
  // ---- bed (head at local north): 4.8 wide × 6.4 long
  const bedG = new THREE.Group(); G.add(bedG); const BW = 4.8, BL = 6.4;
  { box(bedG, -BW / 2, BW / 2, -BL / 2, BL / 2, ZF, ZF + 0.9, WOOD2); box(bedG, -BW / 2 + 0.12, BW / 2 - 0.12, -BL / 2 + 0.3, BL / 2 - 0.12, ZF + 0.9, ZF + 1.55, FABRIC);
    box(bedG, -BW / 2, BW / 2, -BL / 2 - 0.05, -BL / 2 + 0.28, ZF, ZF + 3.1, WOOD); box(bedG, -BW / 2 + 0.14, BW / 2 - 0.14, 0.4, BL / 2 - 0.08, ZF + 1.55, ZF + 1.72, BLANKET);
    [-1, 1].forEach((s) => { const pl = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.35, 0.95), std('#FFF8EC', { roughness: 0.9 })); pl.position.copy(P(s * 1.05, -BL / 2 + 1.0, ZF + 1.75)); pl.castShadow = true; bedG.add(pl); }); }
  const bed = Object.assign(placed(bedG), { glowM: null });
  // ---- floor direction ring around the bed area (8 equal unlabeled segments) + an orange head-side arrow
  const RC = [19.6, 30.8], RZ = ZF + 0.11; const ringSegs = [];
  for (let i = 0; i < 8; i++) { const b = i * Math.PI / 4, th = Math.atan2(-Math.cos(b), -Math.sin(b)), half = Math.PI / 8 - 0.05;
    const m = new THREE.MeshBasicMaterial(decal({ color: '#4E6F98', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    const me = new THREE.Mesh(new THREE.RingGeometry(3.6, 5.2, 16, 1, th - half, 2 * half), m); me.rotation.x = -Math.PI / 2; me.position.copy(P(RC[0], RC[1], RZ)); me.renderOrder = 6; G.add(me); ringSegs.push({ m, me }); }
  const ring = { c: RC, IDX: { N: 0, NE: 1, E: 2, SE: 3, S: 4, SW: 5, W: 6, NW: 7 },
    set(p) { ringSegs.forEach((s, i) => { const k = clamp(p * 9 - i); s.me.visible = k > 0.01; s.m.color.set('#4E6F98'); s.m.opacity = 0.55 * k; s.me.scale.setScalar(Math.max(0.001, lerp(0.6, 1, ease(k)))); }); },
    glow(i, a, color = ORANGE) { const s = ringSegs[i]; if (!s || a <= 0.01) return; s.me.visible = true; s.me.scale.setScalar(1); s.m.color.set(color); s.m.opacity = Math.max(s.m.opacity, 0.9 * clamp(a)); } };
  resets.push(() => ring.set(0));
  const arTex = tex(256, 256, (x) => { x.fillStyle = ORANGE; x.beginPath(); x.moveTo(128, 8); x.lineTo(236, 120); x.lineTo(170, 120); x.lineTo(170, 248); x.lineTo(86, 248); x.lineTo(86, 120); x.lineTo(20, 120); x.closePath(); x.fill(); });
  const arrowFloor = (size) => { const m = new THREE.MeshBasicMaterial(decal({ map: arTex, color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); const me = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); me.rotation.order = 'YXZ'; me.renderOrder = 8; G.add(me);
    return { set(a, x, y, th, z = ZF + 0.14, color = '#FFFFFF') { me.visible = a > 0.01; m.opacity = clamp(a); m.color.set(color); me.position.copy(P(x, y, z)); me.rotation.set(-Math.PI / 2, th, 0); me.scale.setScalar(Math.max(0.001, backOut(a))); } }; };
  const headArrow = arrowFloor(2.4), deskArrow = arrowFloor(1.6);
  resets.push(() => { headArrow.set(0, 0, 0, 0); deskArrow.set(0, 0, 0, 0); });
  // head arrow just beyond the headboard, pointing the head direction
  bed.arrow = (a, color = '#FFFFFF') => { const d = 1.3; headArrow.set(a, bed.x + Math.sin(bed.th) * d, bed.y - Math.cos(bed.th) * d, bed.th + Math.PI, ZF + 2.02, color); };   // floats over the pillows, pointing the head direction (texture-up = (−sinθ, cosθ) in plan, so add π)
  // ---- beam over the bedroom on two columns (y 28.2..28.8)
  const BEAMM = std('#E9D8BF', { roughness: 0.7, emissive: new THREE.Color(RED), emissiveIntensity: 0 }); const BY = 28.5;
  const bcol1 = box(G, 13.08, 13.68, BY - 0.3, BY + 0.3, ZF, ZF + 7.5, BEAMM), bcol2 = box(G, 25.88, 26.47, BY - 0.3, BY + 0.3, ZF, ZF + 7.5, BEAMM), beamM = box(G, 13.08, 26.47, BY - 0.32, BY + 0.32, ZF + 6.85, ZF + 7.5, BEAMM);
  const beam = { y: BY, set(a = 1, red = 0) { [bcol1, bcol2, beamM].forEach((m) => (m.visible = a > 0.01)); BEAMM.color.set('#E9D8BF').lerp(new THREE.Color(RED), 0.75 * clamp(red)); BEAMM.emissiveIntensity = 0.45 * clamp(red); } };
  resets.push(() => beam.set(0));
  // ---- study desk (user faces local north) + chair + lamp + screen
  const deskG = new THREE.Group(); G.add(deskG);
  const SCRM = new THREE.MeshBasicMaterial({ color: '#2B3A4E', toneMapped: false }), LAMPM = std('#FFF6E0', { emissive: new THREE.Color('#FFD98A'), emissiveIntensity: 0, roughness: 0.3 });
  { box(deskG, -2.1, 2.1, -1.95, -0.15, ZF + 2.35, ZF + 2.55, WOOD); [[-1.95, -1.8], [1.95, -1.8], [-1.95, -0.3], [1.95, -0.3]].forEach(([x, y]) => box(deskG, x - 0.1, x + 0.1, y - 0.1, y + 0.1, ZF, ZF + 2.35, WOOD2));
    box(deskG, -0.9, 0.9, -1.55, -1.45, ZF + 2.62, ZF + 3.75, METAL); const sc = box(deskG, -0.83, 0.83, -1.445, -1.42, ZF + 2.7, ZF + 3.68, SCRM, false); sc.material = SCRM; box(deskG, -0.15, 0.15, -1.6, -1.3, ZF + 2.55, ZF + 2.65, METAL);
    box(deskG, 1.2, 1.5, -1.6, -1.3, ZF + 2.55, ZF + 2.63, METAL); box(deskG, 1.31, 1.39, -1.5, -1.42, ZF + 2.63, ZF + 3.7, METAL); const lb = new THREE.Mesh(SPH, LAMPM); lb.scale.setScalar(0.24); lb.position.copy(P(1.35, -1.2, ZF + 3.65)); deskG.add(lb);
    const ch = std('#5E7FA6', { roughness: 0.7 }); box(deskG, -0.85, 0.85, 0.6, 2.2, ZF + 1.45, ZF + 1.65, ch); box(deskG, -0.85, 0.85, 2.05, 2.25, ZF + 1.65, ZF + 3.3, ch); box(deskG, -0.08, 0.08, 1.3, 1.5, ZF, ZF + 1.45, METAL); }
  const deskLight = new THREE.PointLight('#FFD98A', 0, 9, 1.6); deskLight.position.copy(P(1.35, -1.2, ZF + 3.5)); deskG.add(deskLight);
  const desk = Object.assign(placed(deskG), { lamp(a) { LAMPM.emissiveIntensity = 2.0 * clamp(a); deskLight.intensity = 8 * clamp(a); }, screen(a, c = '#2B3A4E') { SCRM.color.set('#2B3A4E').lerp(new THREE.Color(c), clamp(a)); } });
  desk.arrow = (a, color = '#FFFFFF') => { const d = 3.4; deskArrow.set(a, desk.x + Math.sin(desk.th) * d, desk.y - Math.cos(desk.th) * d, desk.th + Math.PI, ZF + 0.14, color); };
  // ---- cupboards: storage (living, open shelves facing west) and heavy (bedroom, closed)
  function cupboard(w, d, h, open) { const g = new THREE.Group(); G.add(g); const m = std('#C99A6B', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    if (open) { box(g, -w / 2, w / 2, d / 2 - 0.12, d / 2, ZF, ZF + h, m); box(g, -w / 2, -w / 2 + 0.12, -d / 2, d / 2 - 0.12, ZF, ZF + h, m); box(g, w / 2 - 0.12, w / 2, -d / 2, d / 2 - 0.12, ZF, ZF + h, m); box(g, -w / 2 + 0.12, w / 2 - 0.12, -d / 2, d / 2 - 0.12, ZF + h - 0.12, ZF + h, m);
      [0, 1, 2].forEach((i) => box(g, -w / 2 + 0.12, w / 2 - 0.12, -d / 2, d / 2 - 0.12, ZF + 0.05 + i * h / 3, ZF + 0.17 + i * h / 3, m)); }
    else { const dt = tex(512, 768, (x) => { x.fillStyle = '#C99A6B'; x.fillRect(0, 0, 512, 768); x.strokeStyle = 'rgba(90,50,25,0.6)'; x.lineWidth = 8; x.strokeRect(14, 14, 236, 740); x.strokeRect(262, 14, 236, 740); x.fillStyle = 'rgba(90,50,25,0.7)'; x.fillRect(226, 330, 10, 90); x.fillRect(276, 330, 10, 90); });
      box(g, -w / 2, w / 2, -d / 2 + 0.05, d / 2, ZF, ZF + h, m); const fm = new THREE.MeshStandardMaterial({ map: dt, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }); const f = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), fm); f.position.copy(P(0, -d / 2 + 0.01, ZF + h / 2)); f.rotation.y = 0; g.add(f); }
    return Object.assign(placed(g), { m, glow(a, c = ORANGE) { m.emissive.set(c); m.emissiveIntensity = 0.35 * clamp(a); } }); }
  const store = cupboard(3.6, 1.6, 5.6, true), heavy = cupboard(4.0, 1.8, 6.2, false);
  // ---- clutter boxes: home positions (entrance + north-east corner) → shelf slots of the storage cupboard
  const BOXC = ['#D9A86C', '#C88E55', '#E2BC86', '#BF8450', '#D49A60', '#E6C390', '#C99358'];
  const HOME = [[4.4, 7.4, 0, 1.3, 0.3], [5.9, 7.6, 0, 1.1, -0.2], [4.6, 9.2, 0, 1.2, 0.5], [5.0, 7.8, 1.3, 0.9, 0.1], [9.6, 7.4, 0, 1.2, 0.6], [11.4, 7.6, 0, 1.0, -0.4], [10.3, 8.4, 1.2, 0.8, 0.2]];
  const clutterG = []; BOXC.forEach((c, i) => { const g = new THREE.Group(); G.add(g); const s = HOME[i][3]; const m = std(c, { roughness: 0.85 }); const b = box(g, -s / 2, s / 2, -s / 2, s / 2, 0, s * 0.85, m);
    const tape = box(g, -0.08, 0.08, -s / 2 - 0.02, s / 2 + 0.02, s * 0.85, s * 0.85 + 0.03, std('#E9D2A8', { roughness: 0.7 }), false); clutterG.push({ g, s }); });
  const clutter = { home: HOME,
    // u: 0 = at home (scattered), 1 = on the shelves; staggered per box
    set(u = 0, a = 1) { const sx = store.x, sy = store.y; clutterG.forEach(({ g, s }, i) => { const k = ease(clamp(u * 1.6 - i * 0.09)); const h = HOME[i];
      const slot = [sx + 0.0, sy + lerp(-1.1, 1.1, (i % 3) / 2), ZF + 0.17 + Math.floor(i / 3) * 5.6 / 3 + 0.02];
      const x = lerp(h[0], slot[0], k), y = lerp(h[1], slot[1], k), z = lerp(ZF + h[2], slot[2], k) + 4.0 * Math.sin(Math.PI * k);
      g.visible = a > 0.01; g.position.copy(P(x, y, z)); g.rotation.y = lerp(h[4], 0, k); const sc = lerp(1, 0.95 / s * 0.9, k); g.scale.setScalar(Math.max(0.001, sc * a)); }); } };
  // ---- floor lamp in the dark corner (living, by the bedroom wall) + a dark corner decal + its warm pool
  const FLM = std('#FFF3D6', { emissive: new THREE.Color('#FFD98A'), emissiveIntensity: 0, roughness: 0.4, side: THREE.DoubleSide }); const LX = 14.2, LY = 22.0;
  box(G, LX - 0.5, LX + 0.5, LY - 0.5, LY + 0.5, ZF, ZF + 0.12, METAL); box(G, LX - 0.06, LX + 0.06, LY - 0.06, LY + 0.06, ZF + 0.12, ZF + 4.6, METAL);
  const shadeL = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.8, 1.0, 20, 1, true), FLM); shadeL.position.copy(P(LX, LY, ZF + 4.9)); G.add(shadeL);
  const lampLight = new THREE.PointLight('#FFD98A', 0, 14, 1.4); lampLight.position.copy(P(LX, LY, ZF + 4.6)); G.add(lampLight);
  const darkTex = tex(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 8, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.55, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); });
  const dcM = new THREE.MeshBasicMaterial(decal({ map: darkTex, color: '#0A1322', transparent: true, opacity: 0, depthWrite: false })); const dcorner = flat(6.5, 6.5, dcM, G, LX + 0.6, LY - 0.3, ZF + 0.06); dcorner.renderOrder = 6;
  const poolM = new THREE.MeshBasicMaterial(decal({ map: darkTex, color: '#FFC870', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); const pool = flat(6, 6, poolM, G, LX + 0.5, LY - 0.4, ZF + 0.065); pool.renderOrder = 7;
  const lamp = { pos: [LX, LY, ZF + 4.9], set(on = 0, dark = 0) { FLM.emissiveIntensity = 1.8 * clamp(on); lampLight.intensity = 14 * clamp(on); poolM.opacity = 0.5 * clamp(on); dcM.opacity = 0.8 * clamp(dark) * (1 - clamp(on)); dcorner.visible = dcM.opacity > 0.01; pool.visible = on > 0.01; } };
  resets.push(() => lamp.set(1, 0));
  // ---- WC in the bath (front faces north) + drain pipe to a wall stub; drips
  const wcG = new THREE.Group(); G.add(wcG); const WCM = std('#FFFFFF', { roughness: 0.35, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  { box(wcG, -0.75, 0.75, 0.3, 1.0, ZF, ZF + 2.4, WCM); const bowl = new THREE.Mesh(CYL, WCM); bowl.scale.set(0.7, 1.25, 0.9); bowl.position.copy(P(0, -0.35, ZF + 0.62)); bowl.castShadow = true; wcG.add(bowl);
    box(wcG, -0.72, 0.72, -1.3, 0.4, ZF + 1.25, ZF + 1.35, WCM); }
  const bathFloor = box(G, 21.55, 26.4, 14.55, 22.9, ZF, ZF + 0.03, std('#9CC0DA', { roughness: 0.5 }), false);
  const wcPipe = pipePool(G, 6, 0.16); const wcDrops = ballPool(G, 8, RED, 0.95); const STUB = [24.3, 22.85, ZF + 0.3];
  const wc = Object.assign(placed(wcG), { home: [24.3, 21.4], glow(a, c = RED) { WCM.emissive.set(c); WCM.emissiveIntensity = 0.35 * clamp(a); },
    pipe(a, color = '#9AA7B6', glow = 0) { if (a <= 0.01) { wcPipe.set(0); return; } const bx = wc.x, by = wc.y + 0.9; wcPipe.set(1, [[bx, by, ZF + 0.35], [bx, lerp(by, STUB[1], 0.5), ZF + 0.32], [STUB[0], lerp(by, STUB[1], 0.5), ZF + 0.3], STUB], color, glow); },
    drips(a, t) { wcDrops.hide(); if (a <= 0.01) return; for (let i = 0; i < 8; i++) { const ph = (t * 0.9 + i / 8) % 1; const u = (i + 0.5) / 8; const px = lerp(wc.x, STUB[0], u > 0.5 ? 1 : 0), py = lerp(wc.y + 0.9, STUB[1], u);
      wcDrops.put(i, [px + 0.1 * Math.sin(i * 2.3), py, ZF + 0.25 - 0.22 * ph], 0.09 * clamp(a) * (1 - ph * 0.6)); } } });
  resets.push(() => { wc.place(24.3, 21.4, 0); wc.glow(0); wc.pipe(1); wc.drips(0, 0); });
  // ---- damp stain on the bath's east wall (inner face, x 21.45 facing west) + a soft new paint colour on the bedroom's south wall (inner face)
  const stainTex = tex(512, 512, (x) => { for (let i = 0; i < 26; i++) { const cx = 256 + 140 * Math.sin(i * 2.7), cy = 330 + 120 * Math.cos(i * 1.9), r = 60 + 50 * ((i * 0.37) % 1); const g = x.createRadialGradient(cx, cy, 4, cx, cy, r); g.addColorStop(0, 'rgba(48,66,88,0.85)'); g.addColorStop(1, 'rgba(48,66,88,0)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); } });
  const stM = new THREE.MeshBasicMaterial(decal({ map: stainTex, transparent: true, opacity: 0, depthWrite: false })); const stain = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.1), stM); stain.rotation.y = Math.PI / 2; stain.position.copy(P(21.49, 16.8, ZF + 1.05)); stain.renderOrder = 6; G.add(stain);
  const PAINT = '#A9C8C0'; const pM = new THREE.MeshStandardMaterial(decal({ color: PAINT, roughness: 0.8 })); const paintQ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), pM); paintQ.renderOrder = 4; G.add(paintQ);
  const rollerG = new THREE.Group(); G.add(rollerG); { const rm = std('#F2EEE6', { roughness: 0.9 }); const r = new THREE.Mesh(CYL, rm); r.scale.set(0.24, 1.9, 0.24); r.position.set(0, 0, 0); r.castShadow = true; rollerG.add(r);
    const pc = new THREE.Mesh(CYL, std(PAINT, { roughness: 0.8 })); pc.scale.set(0.245, 1.6, 0.245); rollerG.add(pc);
    const fr = std('#4D5C6E', { roughness: 0.4, metalness: 0.4 }); [[0, 1.0, 0.0, 0, 1.0, 0.55], [0, 1.0, 0.55, 0, -0.2, 1.2]].forEach(([a, b, c, d, e, f]) => { const s = new THREE.Mesh(CYL, fr); s.castShadow = true; rollerG.add(s); const A = new THREE.Vector3(a, b, c), B = new THREE.Vector3(d, e, f), D = B.clone().sub(A); s.position.copy(A).add(B).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(Yv, D.clone().normalize()); s.scale.set(0.05, D.length(), 0.05); });
    const hd = new THREE.Mesh(CYL, std(ORANGE, { roughness: 0.6 })); hd.position.set(0, -0.2, 1.9); hd.rotation.x = Math.PI / 2; hd.scale.set(0.12, 1.4, 0.12); hd.castShadow = true; rollerG.add(hd); }
  const PX0 = 15.0, PX1 = 23.8, PYW = 35.5 - 0.04;
  const paint = { stain(a) { stain.visible = a > 0.01; stM.opacity = clamp(a); },
    // u: 0..1 progress of the roller along the south wall; a: roller visible
    set(u = 0, a = 0) { const x = lerp(PX0, PX1, clamp(u)); paintQ.visible = u > 0.01; paintQ.scale.set(Math.max(0.001, x - PX0), 2.0, 1); paintQ.position.copy(P((PX0 + x) / 2, PYW, ZF + 1.12)); paintQ.rotation.set(0, 0, 0);
      rollerG.visible = a > 0.01; rollerG.position.copy(P(x, PYW - 0.28, ZF + 1.12 + 0.04 * Math.sin(u * 40))); rollerG.rotation.set(0, 0, 0); rollerG.scale.setScalar(Math.max(0.001, a)); } };
  resets.push(() => { paint.stain(0); paint.set(0, 0); });

  // ---- tools: hammer and cutter (free-placed; red glow when they threaten a wall)
  const TOOLM = std('#6E7C8C', { roughness: 0.35, metalness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0 }), HANDM = std('#A0603A', { roughness: 0.6, emissive: new THREE.Color(RED), emissiveIntensity: 0 });
  const hamG = new THREE.Group(); G.add(hamG); { const h = new THREE.Mesh(CYL, HANDM); h.scale.set(0.14, 2.6, 0.14); h.position.y = 1.3; h.castShadow = true; hamG.add(h); const hd = new THREE.Mesh(UNIT, TOOLM); hd.scale.set(1.3, 0.48, 0.48); hd.position.y = 2.65; hd.castShadow = true; hamG.add(hd); }
  const cutG = new THREE.Group(); G.add(cutG); { const body = new THREE.Mesh(CYL, TOOLM); body.scale.set(0.3, 2.0, 0.3); body.rotation.z = Math.PI / 2; body.castShadow = true; cutG.add(body);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.06, 30), std('#BCC6D0', { roughness: 0.3, metalness: 0.7 })); disc.rotation.x = Math.PI / 2; disc.position.set(1.1, 0, 0.3); cutG.add(disc); const hdl = new THREE.Mesh(CYL, HANDM); hdl.scale.set(0.12, 0.9, 0.12); hdl.position.set(-0.2, 0.5, 0); cutG.add(hdl); }
  const tools = { hammer(a, x, y, z, rotY = 0, tilt = 0, red = 0) { hamG.visible = a > 0.01; hamG.position.copy(P(x, y, z)); hamG.rotation.set(0, rotY, tilt); hamG.scale.setScalar(Math.max(0.001, 1.7 * a)); TOOLM.emissiveIntensity = HANDM.emissiveIntensity = 0.6 * clamp(red); },
    cutter(a, x, y, z, rotY = 0, red = 0) { cutG.visible = a > 0.01; cutG.position.copy(P(x, y, z)); cutG.rotation.set(0, rotY, 0); cutG.scale.setScalar(Math.max(0.001, 1.5 * a)); if (red > 0) TOOLM.emissiveIntensity = Math.max(TOOLM.emissiveIntensity, 0.6 * clamp(red)); } };
  resets.push(() => { tools.hammer(0, 0, 0, 0); tools.cutter(0, 0, 0, 0); });
  const rings = []; for (let i = 0; i < 2; i++) { const m = new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0, toneMapped: false, depthWrite: false }); const me = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 32), m); me.renderOrder = 9; G.add(me); rings.push({ m, me }); }
  const halo = { set(i, a, x, y, z, r = 1, color = TEAL, flatOnFloor = false) { const R = rings[i]; R.me.visible = a > 0.01; R.m.opacity = clamp(a); R.m.color.set(color); R.me.position.copy(P(x, y, z)); R.me.rotation.set(flatOnFloor ? Math.PI / 2 : 0, flatOnFloor ? 0 : Math.PI / 2, 0); R.me.scale.setScalar(Math.max(0.001, r * backOut(a))); } };
  resets.push(() => rings.forEach((R) => (R.me.visible = false)));

  // ================= boards =================
  const TEX = {};
  const BOARDS = { nostruct: ['FOR YOUR CONSULTANT', 'No structural work,', 'please', TEAL], gasfitter: ['THE GAS LINE', 'Trained gas fitter only', 'never do it yourself', TEAL],
    dontbreak: ['STOP', 'Don\u2019t break this wall', 'ask your engineer first', RED, '#3A1416'], mustbreak: ['A RED FLAG', '\u201CMust break now!\u201D', null, RED, '#3A1416'],
    price: ['A RED FLAG', 'An expensive \u201Cfix\u201D', 'sold with fear', RED, '#3A1416'], second: ['PAUSE', 'Second opinion', 'another consultant', TEAL], engineer: ['STRUCTURE', 'Ask your engineer', null, TEAL] };
  const texOf = (k) => TEX[k] || (TEX[k] = boardTex(...BOARDS[k].slice(0, 4), BOARDS[k][4]));
  function mkSign(w, h, legs = true) { const g = new THREE.Group(); G.add(g); const fm = new THREE.MeshBasicMaterial({ map: texOf('nostruct'), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const bm = std('#0E1F36', { roughness: 0.6 }); const lift = legs ? 1.6 : 0; const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.22), bm); slab.position.y = lift + h / 2; slab.castShadow = true; g.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); face.position.set(0, lift + h / 2, 0.16); g.add(face);
    if (legs) [-w / 2 + 0.6, w / 2 - 0.6].forEach((x) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.8, 0.25), METAL); l.position.set(x, 0.9, -0.05); l.castShadow = true; g.add(l); });
    return { g, fm, bm, h, lift }; }
  const signs = [mkSign(6.4, 3.6), mkSign(6.4, 3.6)], cards = [0, 1, 2, 3].map(() => mkSign(5.2, 2.9, false));
  const sign = { set(i, p, kind, x, y, rotY = 0.45, S = 1, z = 0) { const s = signs[i]; s.g.visible = p > 0.01; s.fm.map = texOf(kind); s.bm.color.set(kind === 'dontbreak' ? '#3A1416' : '#0E1F36'); s.g.position.copy(P(x, y, z)); s.g.rotation.y = rotY; s.g.scale.set(S, S * Math.max(0.001, backOut(p)), S); return [x, y, z + S * (1.6 + s.h)]; } };
  const card = { set(i, p, kind, x, y, z, rotY = 0.45, S = 1, t = 0) { const c = cards[i]; c.g.visible = p > 0.01; c.fm.map = texOf(kind); c.bm.color.set(/must|price/.test(kind) ? '#3A1416' : '#0E1F36');
    c.g.position.copy(P(x, y, z + 0.15 * Math.sin(t * 1.7 + i))); c.g.rotation.set(0, rotY, 0.03 * Math.sin(t * 1.3 + i)); c.g.scale.setScalar(Math.max(0.001, S * backOut(p))); } };
  resets.push(() => { signs.forEach((s) => (s.g.visible = false)); cards.forEach((c) => (c.g.visible = false)); });

  // ---- three trays (free · small · engineer) with suggestion cards and a padlock (placed on the living floor)
  const trayTex = (s, c) => tex(512, 128, (x) => { x.fillStyle = '#10233D'; x.beginPath(); x.roundRect(0, 0, 512, 128, 28); x.fill(); x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 84px Cormorant, Georgia'; x.fillText(s, 256, 66); });
  const TRAYS = [['free', ORANGE], ['small', '#8FB3DA'], ['engineer', TEAL]]; const TW = 4.0, TD = 2.8;
  const trays = TRAYS.map(([s, c]) => { const g = new THREE.Group(); G.add(g); const m = std('#2A4466', { roughness: 0.6, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0 });
    box(g, -TW / 2, TW / 2, -TD / 2, TD / 2, 0, 0.12, m); box(g, -TW / 2, TW / 2, -TD / 2, -TD / 2 + 0.14, 0.12, 0.7, m); box(g, -TW / 2, TW / 2, TD / 2 - 0.14, TD / 2, 0.12, 0.7, m); box(g, -TW / 2, -TW / 2 + 0.14, -TD / 2 + 0.14, TD / 2 - 0.14, 0.12, 0.7, m); box(g, TW / 2 - 0.14, TW / 2, -TD / 2 + 0.14, TD / 2 - 0.14, 0.12, 0.7, m);
    const lm = new THREE.MeshBasicMaterial({ map: trayTex(s, c), toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }); const l = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.85), lm); l.position.copy(P(0, -TD / 2 - 0.05, 0.42)); g.add(l);
    return { g, m }; });
  const noteTex = (c) => tex(256, 160, (x) => { x.fillStyle = '#F7F1E6'; x.beginPath(); x.roundRect(0, 0, 256, 160, 16); x.fill(); x.fillStyle = c; x.fillRect(0, 0, 18, 160); x.fillStyle = 'rgba(40,60,90,0.45)'; [44, 80, 116].forEach((y, i) => x.fillRect(42, y, i === 2 ? 120 : 180, 10)); });
  const NT = [noteTex(ORANGE), noteTex('#8FB3DA'), noteTex(TEAL)];
  const notes = []; for (let i = 0; i < 9; i++) { const m = new THREE.MeshStandardMaterial({ map: NT[Math.floor(i / 3)], roughness: 0.8 }); const me = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.95), [std('#E9E1D2'), std('#E9E1D2'), m, std('#E9E1D2'), std('#E9E1D2'), std('#E9E1D2')]); me.castShadow = true; G.add(me); notes.push(me); }
  const lockG = new THREE.Group(); G.add(lockG); { const lm = std(TEAL, { roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }); const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.45), lm); b.position.y = 0.45; b.castShadow = true; lockG.add(b);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 8, 24, Math.PI), std('#BCC6D0', { roughness: 0.3, metalness: 0.7 })); sh.position.y = 0.9; lockG.add(sh); }
  let TPOS = [[8, 10], [12, 10], [16, 10]];
  const trayApi = { pos: () => TPOS,
    set(p, x0 = 8, y = 10, gap = 4.6, z = ZF) { TPOS = [0, 1, 2].map((i) => [x0 + i * gap, y]); trays.forEach((T, i) => { const k = clamp(p * 1.5 - i * 0.25); T.g.visible = k > 0.01; T.g.position.copy(P(TPOS[i][0], TPOS[i][1] + 6 * (1 - ease(k)), z)); }); trayApi.z = z; },
    glow(i, a, c = ORANGE) { trays[i].m.emissive.set(c); trays[i].m.emissiveIntensity = 0.5 * clamp(a); },
    // n notes per tray dropped (each tray holds 3); drop = 0..1 per note
    notes(fill = [0, 0, 0], pop = [1, 1, 1]) { notes.forEach((me, k) => { const i = Math.floor(k / 3), j = k % 3; const u = clamp(fill[i] - j); me.visible = u > 0.01 && pop[i] > 0.01;
      const [tx, ty] = TPOS[i]; const zz = trayApi.z + 0.2 + j * 0.08 + 5 * (1 - ease(u)); me.position.copy(P(tx - 0.6 + j * 0.6, ty + 0.25 * Math.sin(j * 2.1), zz)); me.rotation.set(0, 0.25 * Math.sin(k * 1.7), 0.04 * Math.sin(k)); me.scale.setScalar(Math.max(0.001, pop[i])); }); },
    lock(a) { lockG.visible = a > 0.01; const [tx, ty] = TPOS[2]; lockG.position.copy(P(tx + 1.2, ty - 1.0, trayApi.z + 0.72 + 2 * (1 - ease(a)))); lockG.scale.setScalar(Math.max(0.001, backOut(a))); }, z: ZF };
  resets.push(() => { trayApi.set(0); [0, 1, 2].forEach((i) => trayApi.glow(i, 0)); trayApi.notes([0, 0, 0]); trayApi.lock(0); });

  // ---- 3D checklist board (close)
  const CHECK = ['Practical problems first', 'Clear and bright', 'Move things, not walls', 'No fear-based fixes', 'Engineer for structure'];
  const checkTex = []; const checkFor = (n) => checkTex[n] || (checkTex[n] = tex(1024, 1024, (x) => { x.fillStyle = '#10233D'; x.beginPath(); x.roundRect(0, 0, 1024, 1024, 56); x.fill(); x.strokeStyle = 'rgba(143,179,218,0.6)'; x.lineWidth = 6; x.beginPath(); x.roundRect(10, 10, 1004, 1004, 50); x.stroke();
    x.textBaseline = 'middle'; x.fillStyle = ORANGE; x.font = '800 48px Inter, Arial'; x.letterSpacing = '8px'; x.fillText('REMEDIES CHECKLIST', 90, 120); x.letterSpacing = '0px';
    CHECK.forEach((s, i) => { const y = 260 + i * 158, on = i < n; x.globalAlpha = on ? 1 : 0.28; x.strokeStyle = on ? (i === n - 1 ? ORANGE : TEAL) : '#8FB3DA'; x.lineWidth = 16; x.lineCap = 'round'; x.lineJoin = 'round';
      x.beginPath(); if (on) { x.moveTo(96, y); x.lineTo(124, y + 30); x.lineTo(176, y - 36); } else { x.arc(136, y, 30, 0, 7); } x.stroke(); x.fillStyle = '#FFFFFF'; let fs = 80; x.font = `700 ${fs}px Cormorant, Georgia`; while (x.measureText(s).width > 740) { fs -= 4; x.font = `700 ${fs}px Cormorant, Georgia`; } x.fillText(s, 230, y + 4); x.globalAlpha = 1; }); }));
  const cb = mkSign(6.0, 6.0); const board = { set(p, n = 0, x = 20, y = 3, rotY = 0.45, S = 1.2) { cb.g.visible = p > 0.01; cb.fm.map = checkFor(Math.max(0, Math.min(5, n))); cb.g.position.copy(P(x, y, 0)); cb.g.rotation.y = rotY; cb.g.scale.set(S, S * Math.max(0.001, backOut(p)), S); } };
  resets.push(() => board.set(0));

  // camera presets (camera from the front-right, as kitchen31)
  const cams = Object.assign({}, KIT.cams, {
    house: { s: 19, yaw: -0.5, pitch: 0.9, tx: 1130, ty: 600, fx: 15, fy: 21, fz: 2 },
    bedroom: { s: 36, yaw: -0.55, pitch: 0.82, tx: 1150, ty: 600, fx: 19.5, fy: 29.5, fz: 2 },
    study: { s: 44, yaw: -0.6, pitch: 0.8, tx: 1150, ty: 600, fx: 7.5, fy: 19.5, fz: 2.5 },
    entrance: { s: 36, yaw: -0.5, pitch: 0.85, tx: 1150, ty: 600, fx: 8.5, fy: 10, fz: 1.5 },
    window: { s: 42, yaw: -0.75, pitch: 0.8, tx: 1150, ty: 600, fx: 6.5, fy: 11, fz: 3 },
    bath: { s: 46, yaw: -0.4, pitch: 0.85, tx: 1150, ty: 600, fx: 23.5, fy: 18.5, fz: 1.5 },
    struct: { s: 38, yaw: -0.3, pitch: 0.7, tx: 1150, ty: 560, fx: 18.4, fy: 22.0, fz: 3.6 },
    top: { s: 19, yaw: -0.15, pitch: 0.35, tx: 1150, ty: 560, fx: 15, fy: 21, fz: 1 } });

  const API = Object.assign({}, KIT, { root, ZF, rooms, struct, loadArrows, panels, curtain, light, roomsApi, bed, ring, beam, desk, store, heavy, clutter, lamp, wc, paint, tools, halo, sign, card, trays: trayApi, board, cams, TEAL, RED, ORANGE, PAINT,
    reset() { KIT.reset(); KIT.toilet.set(0); KIT.dining.set(1, 16.6, 10.0); KIT.board.set(0); KIT.sign.set(0); resets.forEach((f) => f());
      bed.place(20, 28.6, 0); desk.place(7.6, 19.6, Math.PI / 2); desk.lamp(0); desk.screen(0); store.place(13.9, 16.8, Math.PI / 2); store.glow(0); heavy.place(14.05, 32.6, Math.PI / 2); heavy.glow(0); clutter.set(0, 1); } });
  API.reset(); return API;
}
