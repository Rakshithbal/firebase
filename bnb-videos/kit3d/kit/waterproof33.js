// Y33 waterproofing kit (Waterproofing mistakes that cause leaks). A two-level CUT-AWAY house being built on the lifted 30×40 tile:
// the ground-floor room below (front wall cut away) and, on its roof slab, an open TERRACE (left, parapets + an outlet spout) beside a
// BATHROOM floor (right, back wall with a door frame, side wall, a low front kerb, a floor trap and a pipe through the floor).
// Both floors are stacked layers in their own tilt groups: rough screed (crack + hole decals) → waterproof coat (rolls on, blisters, curls)
// → tiles (slide in). Props (all 3D): dust particles, a roller, red corner / parapet-joint glow lines, a wall crack, a teal fillet + reinforcing
// strip, teal upturn bands, pipe collar + trap rings (red → teal), puddles, ponding water with a level post, a teal patch, damp stains on the
// room's back wall + falling red drips, jugs with streams, blank tins / a roll / a mixing bucket, a sun, a red spark, two coat sample blocks,
// footprints, a tile stack, boards (WAIT, dated photo, bill, WARRANTY · SAMPLE, checklist), 3D arrows and five mini markers.
// NO brands, coverage rates, coat thicknesses, cure / waiting times, slope figures, upturn heights or test durations anywhere.
// Every set(...) is a pure function; call reset() once per frame.
//
// Coordinates: plan feet like foundation21.js — x across (seen from the road), y depth (0 = road side), z height (0 = room floor, tile top = −1.22).
// Pass the W of a 30×40 plot; the root sits at W(0,0,0); inside the root a plan point is (x, z, −y).
// Flicker rule: no two visible surfaces share a plane — decals ≥ 0.03 ft proud + polygonOffset; stacked layers are offset by a few hundredths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const backOut = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const prog = (t, a, b) => clamp((t - a) / (b - a));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const decal = (o = {}) => Object.assign({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o);
const ORANGE = '#EF4B06', TEAL = '#2BB3A8', RED = '#D93A2B', WATER = '#6FB8E6';
const cRED = new THREE.Color(RED), cTEAL = new THREE.Color(TEAL), cBLACK = new THREE.Color('#000000');
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw && draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, x, t }; };
function box(parent, x0, x1, y0, y1, z0, z1, m, shadow = true) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.01, Math.abs(x1 - x0)), Math.max(0.01, Math.abs(z1 - z0)), Math.max(0.01, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = shadow; me.receiveShadow = true; parent.add(me); return me; }
function rbox(parent, w, h, d, r, m) { const me = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); me.castShadow = me.receiveShadow = true; parent.add(me); return me; }
function jag(keys, seed, step = 0.35, amp = 0.12) { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5);
  const out = [keys[0]]; for (let i = 1; i < keys.length; i++) { const [ax, ay] = keys[i - 1], [bx, by] = keys[i]; const L = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(L / step)); const nx = -(by - ay) / L, ny = (bx - ax) / L;
    for (let k = 1; k <= n; k++) { const u = k / n, o = k === n ? 0 : r() * amp * 2; out.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } } return out; }
// a crack decal plane (w × h ft), vertical facing the road by default, horizontal with o.flat. Grows along each path with p.
function crackDecal(parent, cx, cy, cz, w, h, paths, o = {}) {
  const PX = o.px || 100, cw = Math.min(2048, Math.round(w * PX)), chh = Math.min(2048, Math.round(h * PX)); const sx = cw / w, sy = chh / h;
  const { c, x, t } = canvasTex(cw, chh); const m = new THREE.MeshBasicMaterial(decal({ map: t, transparent: true, depthWrite: false, toneMapped: false, polygonOffsetFactor: o.po || -6, polygonOffsetUnits: o.po || -6 }));
  const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); me.position.copy(P(cx, cy, cz)); if (o.flat) me.rotation.x = -Math.PI / 2; me.renderOrder = o.ro || 2; parent.add(me);
  const lens = paths.map((pp) => { let L = 0; for (let i = 1; i < pp.pts.length; i++) L += Math.hypot(pp.pts[i][0] - pp.pts[i - 1][0], pp.pts[i][1] - pp.pts[i - 1][1]); return L; });
  let key = '';
  const obj = { mesh: me, set(p, color = o.color || '#2E1D14', alpha = 1) { p = clamp(p); me.visible = p > 0.002 && alpha > 0.01; if (!me.visible) return; m.opacity = clamp(alpha);
    const k = Math.round(p * 120) + '|' + color; if (k === key) return; key = k; x.clearRect(0, 0, cw, chh); x.lineCap = 'round'; x.lineJoin = 'round';
    paths.forEach((pp, j) => { const d = pp.d || 0, q = clamp((p - d) / Math.max(0.05, 1 - d)); if (q <= 0) return; const pts = pp.pts, L = lens[j] * q;
      for (let pass = 0; pass < 2; pass++) { let acc = 0;
        for (let i = 1; i < pts.length && acc < L; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const sl = Math.hypot(bx - ax, by - ay); const f = Math.min(1, (L - acc) / sl);
          const u = (acc + sl * f * 0.5) / lens[j]; const wpx = ((pp.w0 ?? 4) + ((pp.w1 ?? pp.w0 ?? 4) - (pp.w0 ?? 4)) * u);
          x.strokeStyle = pass === 0 ? 'rgba(255,250,240,0.5)' : color; x.lineWidth = pass === 0 ? wpx + 3 : wpx;
          x.beginPath(); x.moveTo(ax * sx, chh - ay * sy); x.lineTo((ax + (bx - ax) * f) * sx, chh - (ay + (by - ay) * f) * sy); x.stroke(); acc += sl; } } });
    t.needsUpdate = true; } };
  obj.set(0); return obj;
}

export function buildWaterproof(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0)); const add = (o) => (root.add(o), o);
  const resets = []; const R = (f) => resets.push(f);
  const ZT = -1.22, ZW = 8.4, ZS = 9.2, ZF = 9.5, ZC = 9.56, ZTI = 9.72;   // tile top · ground walls top · slab top · screed top · coat top · tile top
  const X0 = 3, X1 = 27, Y0 = 16, Y1 = 30, XP = 15.3;   // building footprint, partition between terrace and bathroom
  const TA = { x0: 3.7, x1: 14.6, y0: 16.7, y1: 29.3 }, BA = { x0: 15.4, x1: 26.3, y0: 16.3, y1: 29.3 };   // terrace / bathroom floor areas

  // ---- shell: plinth, room floor, ground walls (front cut away), slab, parapets, bathroom walls + door frame
  const creamM = std('#F1E4D0', { roughness: 0.9 }), cutM = std('#D9C7AE', { roughness: 0.9 }), slabM = std('#CFC6B8', { roughness: 0.85 }), plinthM = std('#C9A887', { roughness: 0.9 });
  const roomFloorM = std('#E8D9C2', { roughness: 0.8 }), frameM = std('#8A5A3A', { roughness: 0.6 });
  const shell = add(new THREE.Group());
  box(shell, X0 - 0.2, X1 + 0.2, Y0 - 0.2, Y1 + 0.2, ZT + 0.004, 0, plinthM);
  box(shell, X0 + 0.6, X1 - 0.6, Y0 + 0.1, Y1 - 0.62, 0.004, 0.1, roomFloorM);
  box(shell, X0, X1, Y1 - 0.6, Y1, 0.004, ZW, creamM); box(shell, X0, X0 + 0.6, Y0, Y1 - 0.603, 0.004, ZW, creamM); box(shell, X1 - 0.6, X1, Y0, Y1 - 0.603, 0.004, ZW, creamM);
  box(shell, X0, X1, Y0, Y1, ZW + 0.004, ZS, slabM);
  // a rug + a low cabinet in the room below (reads as a finished room under the work)
  box(shell, 8, 14, 19, 24, 0.104, 0.16, std('#B98A6A', { roughness: 1 })); box(shell, 14.6, 18.4, 27.6, 29.3, 0.104, 2.4, std('#A8C0D0', { roughness: 0.7 }));
  // terrace parapets (front one low) + partition, bathroom walls (back with a door opening, right side)
  box(shell, X0, X0 + 0.6, Y0, Y1, ZS + 0.004, 12, creamM); box(shell, X0 + 0.603, XP - 0.6, Y1 - 0.6, Y1, ZS + 0.004, 12, creamM);
  box(shell, X0 + 0.603, XP - 0.6, Y0, Y0 + 0.6, ZS + 0.004, 10.8, creamM); box(shell, XP - 0.6, XP, Y0, Y1, ZS + 0.004, 12, cutM);
  const ZB = 16, DX0 = 17.2, DX1 = 19.8, DZ = 15;
  box(shell, XP + 0.003, DX0, Y1 - 0.6, Y1, ZS + 0.004, ZB, creamM); box(shell, DX1, X1, Y1 - 0.6, Y1, ZS + 0.004, ZB, creamM); box(shell, DX0 + 0.003, DX1 - 0.003, Y1 - 0.6, Y1, DZ, ZB, creamM);
  box(shell, X1 - 0.6, X1, Y0, Y1 - 0.603, ZS + 0.004, ZB, creamM);
  box(shell, DX0 - 0.18, DX0 + 0.02, Y1 - 0.72, Y1 - 0.5, ZF + 0.004, DZ + 0.15, frameM); box(shell, DX1 - 0.02, DX1 + 0.18, Y1 - 0.72, Y1 - 0.5, ZF + 0.004, DZ + 0.15, frameM);
  box(shell, DX0 - 0.18, DX1 + 0.18, Y1 - 0.72, Y1 - 0.5, DZ + 0.004, DZ + 0.2, frameM);
  // bathroom front kerb (holds the ponding water) + terrace outlet spout through the front parapet (front-left corner)
  const kerbM = std('#C4BBAE', { roughness: 0.85 }); box(shell, BA.x0, BA.x1, Y0 + 0.02, BA.y0 - 0.01, ZS + 0.004, ZF + 0.5, kerbM);
  const spoutM = std('#9FB0C2', { roughness: 0.45, metalness: 0.3 }); box(shell, 4.4, 5.4, Y0 - 1.3, Y0 + 0.75, ZS + 0.15, ZS + 0.55, spoutM);
  const outlet = [4.9, Y0 - 1.0, ZS + 0.6];

  // ---- floor stacks in tilt groups (pivot at the floor centre, on the slab top)
  function tiltGroup(A) { const cx = (A.x0 + A.x1) / 2, cy = (A.y0 + A.y1) / 2; const g = add(new THREE.Group()); g.position.copy(P(cx, cy, ZS)); const inn = new THREE.Group(); inn.position.copy(P(-cx, -cy, -ZS)); g.add(inn);
    return { g, inn, c: [cx, cy], tilt(ax = 0, az = 0) { g.rotation.x = ax; g.rotation.z = az; } }; }
  const TF = tiltGroup(TA), BF = tiltGroup(BA);
  const screedTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#B3AA9C'; x.fillRect(0, 0, w, h); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) { x.fillStyle = ['#9E9586', '#C2BAAD', '#A79E90', '#8F877A'][i % 4]; x.globalAlpha = 0.6; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 3.5, 0, 7); x.fill(); } x.globalAlpha = 1; }).t;
  screedTex.wrapS = screedTex.wrapT = THREE.RepeatWrapping; screedTex.repeat.set(2, 2);
  const screedM = std('#FFFFFF', { map: screedTex, roughness: 1 });
  box(TF.inn, TA.x0, TA.x1, TA.y0, TA.y1, ZS + 0.006, ZF, screedM); box(BF.inn, BA.x0, BA.x1, BA.y0, BA.y1, ZS + 0.006, ZF, screedM);
  // crack + hole on the terrace screed (red when found, teal when repaired)
  const crack = crackDecal(TF.inn, 8.4, 23.2, ZF + 0.035, 6, 4.4, [{ pts: jag([[0.3, 0.6], [1.6, 1.5], [3.0, 1.9], [4.4, 3.0], [5.6, 3.6]], 61, 0.22, 0.1), w0: 12, w1: 5 }, { pts: jag([[3.0, 1.9], [3.6, 1.0], [4.4, 0.5]], 67, 0.2, 0.07), w0: 6, w1: 3, d: 0.4 }], { flat: true });
  const holeM = std('#5E564C', { roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); const hole = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), holeM); hole.rotation.x = -Math.PI / 2; hole.position.copy(P(12.2, 19.6, ZF + 0.03)); TF.inn.add(hole);
  const patchTM = std(TEAL, { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }); const holePatch = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.06, 20), patchTM); holePatch.position.copy(P(12.2, 19.6, ZF + 0.03)); TF.inn.add(holePatch);
  const surface = { crackAt: [10.4, 24.5, ZF], holeAt: [12.2, 19.6, ZF], set(crackP = 0, holeA = 0, repair = 0) { crack.set(crackP, repair > 0.5 ? TEAL : (crackP > 0 ? '#3A2A1E' : RED)); hole.visible = holeA > 0.01 && repair < 0.99;
      holePatch.visible = repair > 0.01; holePatch.scale.setScalar(Math.max(0.001, backOut(repair))); }, red(k) { crack.set(1, k > 0.5 ? RED : '#3A2A1E'); } };
  R(() => surface.set(0, 0, 0));
  // waterproof coat: main sheet + a front strip that can curl up; rolls on from the left (terrace); blisters (red domes)
  const coatBase = new THREE.Color('#B4C6D6');
  function coat(G, A, curlable) { const g = new THREE.Group(); g.position.copy(P(A.x0, 0, 0)); G.inn.add(g); const inn = new THREE.Group(); inn.position.copy(P(-A.x0, 0, 0)); g.add(inn);
    const m = std('#B4C6D6', { roughness: 0.55, emissive: new THREE.Color('#000000') }); const yS = curlable ? A.y0 + 1.0 : A.y0 + 0.04;
    box(inn, A.x0 + 0.04, A.x1 - 0.04, yS, A.y1 - 0.04, ZF + 0.006, ZC, m);
    let piv = null; if (curlable) { piv = new THREE.Group(); piv.position.copy(P(0, yS - 0.005, ZF + 0.006)); inn.add(piv); const s2 = new THREE.Group(); s2.position.copy(P(0, -(yS - 0.005), -(ZF + 0.006))); piv.add(s2);
      box(s2, A.x0 + 0.04, A.x1 - 0.04, A.y0 + 0.04, yS - 0.01, ZF + 0.006, ZC, m); }
    return { g, m, set(p = 1, tone = null, k = 0, curl = 0) { p = clamp(p); g.visible = p > 0.005; g.scale.x = Math.max(0.001, p); const c = coatBase.clone(); if (tone) c.lerp(tone === 'red' ? cRED : cTEAL, 0.65 * clamp(k));
      m.color.copy(c); m.emissive.copy(tone ? (tone === 'red' ? cRED : cTEAL) : cBLACK).multiplyScalar(tone ? 0.25 * clamp(k) : 0); if (piv) piv.rotation.x = -0.75 * ease(curl); } }; }
  const coatT = coat(TF, TA, true), coatB = coat(BF, BA, false);
  const blisterM = std(RED, { roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.3 }); const blisters = [[6, 21.5, 0.7], [9.5, 25.6, 0.9], [12.6, 22.4, 0.6], [7.8, 27.4, 0.55], [11.2, 18.6, 0.65]].map(([x, y, r]) => {
    const me = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), blisterM); me.position.copy(P(x, y, ZC - 0.02)); me.castShadow = true; TF.inn.add(me); return me; });
  const blister = { at: [9.5, 25.6, ZC + 0.6], set(p) { blisters.forEach((b, i) => { const k = backOut(prog(p, i * 0.12, i * 0.12 + 0.5)); b.visible = k > 0.01; b.scale.set(Math.max(0.001, k), Math.max(0.001, k) * 0.55, Math.max(0.001, k)); }); } };
  R(() => { coatT.set(0); coatB.set(0); blister.set(0); });
  // roller (rolls the coat on, terrace, along x)
  const rollerG = add(new THREE.Group()); { const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 3.2, 18), std('#E9E2D6', { roughness: 0.9 })); rm.rotation.x = Math.PI / 2; rm.castShadow = true; rollerG.add(rm);
    const hm = std('#5F6F86', { roughness: 0.5 }); const h1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 8), hm); h1.position.set(-1.2, 2.0, 0); h1.rotation.z = 0.55; rollerG.add(h1); }
  const roller = { set(p, a = 1) { rollerG.visible = a > 0.01 && p > 0.001 && p < 0.999; rollerG.position.copy(P(TA.x0 + 0.4 + (TA.x1 - TA.x0 - 0.8) * p, 22.8, ZC + 0.36)); rollerG.children[0].rotation.y = p * 20; } };
  R(() => roller.set(0, 0));
  // dust particles over both floors (instanced); set(a, t, away): drift + lift away and shrink
  const NDU = 110, dustM = std('#A68A66', { roughness: 1 }); const dust = new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 6, 4), dustM, NDU); dust.castShadow = false; add(dust);
  const DU = []; { let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < NDU; i++) { const A = i < 70 ? TA : BA; DU.push([A.x0 + r() * (A.x1 - A.x0), A.y0 + r() * (A.y1 - A.y0), 0.1 + r() * 0.9, r() * 6.28, 0.6 + r() * 0.8]); } }
  const dm = new THREE.Matrix4(), dq = new THREE.Quaternion(), dsv = new THREE.Vector3();
  const dustO = { at: [7, 20, ZF + 1.2], set(a, t = 0, away = 0, zone = null) { dust.visible = a > 0.01; if (!dust.visible) return; const sc = Math.max(0.001, clamp(a) * (1 - ease(away)));
      DU.forEach(([x, y, h, ph, sp], i) => { const zk = zone === 'B' ? (i >= 70 ? 1 : 0.001) : zone === 'T' ? (i < 70 ? 1 : 0.001) : 1; const z = ZF + h + 0.18 * Math.sin(t * sp + ph) + 6 * ease(away) * (0.5 + h); dsv.setScalar(sc * zk * (0.6 + 0.6 * h)); dm.compose(P(x + 0.3 * Math.sin(t * 0.7 * sp + ph), y, z), dq, dsv); dust.setMatrixAt(i, dm); });
      dust.instanceMatrix.needsUpdate = true; } };
  R(() => dustO.set(0));

  // ---- edges: corner glow (bathroom floor-wall), parapet joint glow (terrace), wall crack, fillet + reinforcing strip, upturn bands, pipe + trap + rings
  const glowM = () => std(RED, { roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.6, transparent: true });
  const cornerGlowG = add(new THREE.Group()); const cgm = glowM(); box(cornerGlowG, BA.x0 + 0.05, BA.x1 - 0.05, Y1 - 0.78, Y1 - 0.62, ZF + 0.004, ZF + 0.16, cgm, false); box(cornerGlowG, X1 - 0.78, X1 - 0.62, BA.y0 + 0.05, Y1 - 0.79, ZF + 0.004, ZF + 0.16, cgm, false);
  const jointGlowG = add(new THREE.Group()); const jgm = glowM(); box(jointGlowG, TA.x0 + 0.05, TA.x1 - 0.05, Y1 - 0.78, Y1 - 0.62, ZF + 0.004, ZF + 0.16, jgm, false); box(jointGlowG, X0 + 0.62, X0 + 0.78, TA.y0 + 0.05, Y1 - 0.79, ZF + 0.004, ZF + 0.16, jgm, false);
  const wallCrack = crackDecal(shell, 22.4, Y1 - 0.64, ZF + 0.55, 7, 1.1, [{ pts: jag([[0.2, 0.15], [1.8, 0.3], [3.4, 0.2], [5.0, 0.35], [6.8, 0.2]], 71, 0.25, 0.08), w0: 9, w1: 4 }]);
  const edges = { corner: [23.5, Y1 - 0.7, ZF + 0.2], joint: [9, Y1 - 0.7, ZF + 0.2], set(corner = 0, joint = 0, crackP = 0) { cornerGlowG.visible = corner > 0.01; cgm.opacity = clamp(corner); jointGlowG.visible = joint > 0.01; jgm.opacity = clamp(joint); wallCrack.set(crackP, RED); } };
  R(() => edges.set(0, 0, 0));
  const tealM = std(TEAL, { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.25 }), stripM = std('#8FE0D6', { roughness: 0.7, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.15 });
  // fillet: quarter-round along the back wall base of the bathroom (slides in from the right); strip: a slightly bigger quarter shell over it
  // cove (fillet) cross-section: material in the floor-wall corner with a concave face; extruded along x. Shape x → toward the room (−y), shape y → up.
  const qGeo = (r, L) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(r, 0); sh.absarc(r, r, r, -Math.PI / 2, Math.PI, true); sh.lineTo(0, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, curveSegments: 14 }); g.rotateY(-Math.PI / 2); g.translate(L / 2, 0, 0); return g; };
  const filletG = add(new THREE.Group()); const fil = new THREE.Mesh(qGeo(0.62, BA.x1 - BA.x0 - 0.2), tealM); fil.castShadow = true; filletG.add(fil);
  const stripMesh = new THREE.Mesh(qGeo(0.78, BA.x1 - BA.x0 - 0.4), stripM); stripMesh.position.y = 0.002; filletG.add(stripMesh);
  const fillet = { at: [21, Y1 - 1.2, ZF + 0.5], set(p, strip = 0) { p = clamp(p); filletG.visible = p > 0.01; filletG.position.copy(P((BA.x0 + BA.x1) / 2 + 12 * (1 - ease(p)), Y1 - 0.61, ZF + 0.004)); stripMesh.visible = strip > 0.01; stripMesh.scale.set(Math.max(0.001, clamp(strip)), 1, 1); } };
  R(() => fillet.set(0, 0));
  // upturn bands (teal, rise up the bathroom back + right walls; height has no number) + a blank tag board on the wall
  const upG = add(new THREE.Group()); const UPH = 3.0; const upM = std(TEAL, { roughness: 0.6, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.2, transparent: true, opacity: 0.9 });
  const upBack = [box(upG, XP + 0.05, DX0 - 0.2, Y1 - 0.64, Y1 - 0.61, 0, 1, upM, false), box(upG, DX1 + 0.2, X1 - 0.65, Y1 - 0.64, Y1 - 0.61, 0, 1, upM, false), box(upG, X1 - 0.64, X1 - 0.61, BA.y0 + 0.1, Y1 - 0.66, 0, 1, upM, false)];
  upBack.forEach((m) => { m.geometry.translate(0, 0.5, 0); m.position.y = ZF; m.material = upM; m.renderOrder = 2; });
  upM.polygonOffset = true; upM.polygonOffsetFactor = -3; upM.polygonOffsetUnits = -3;
  const upturn = { top: [23.5, Y1 - 0.6, ZF + UPH], set(p) { p = clamp(p); upG.visible = p > 0.01; upBack.forEach((m) => { m.scale.y = Math.max(0.001, UPH * ease(p)); }); } };
  R(() => upturn.set(0));
  const pipeM = std('#C9D6E6', { roughness: 0.45 }); const pipe = add(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.2, 16), pipeM)); pipe.position.copy(P(24.3, 25.8, ZS + 1.6)); pipe.castShadow = true;
  const trapM = std('#8E9AA8', { roughness: 0.4, metalness: 0.5 }); const trapG = new THREE.Group(); BF.inn.add(trapG); box(trapG, 20.25, 21.45, 18.6, 19.8, ZF - 0.02, ZF + 0.07, trapM);
  for (let i = 0; i < 4; i++) box(trapG, 20.4 + i * 0.28, 20.5 + i * 0.28, 18.75, 19.65, ZF + 0.07, ZF + 0.1, std('#4E5864'), false);
  const ringMat = () => std(RED, { roughness: 0.4, emissive: new THREE.Color(RED), emissiveIntensity: 0.45 });
  const collarM = ringMat(), trapRM = ringMat(); const collar = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.13, 10, 28), collarM); collar.rotation.x = -Math.PI / 2; collar.position.copy(P(24.3, 25.8, ZC + 0.04)); BF.inn.add(collar);
  const trapRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.12, 8, 4), trapRM); trapRing.rotation.x = -Math.PI / 2; trapRing.rotation.z = Math.PI / 4; trapRing.position.copy(P(20.85, 19.2, ZC + 0.05)); BF.inn.add(trapRing);
  const tone = (m, k, fix) => { const c = (fix ? cTEAL : cRED); m.color.copy(c); m.emissive.copy(c).multiplyScalar(0.45); };
  const openings = { pipe: [24.3, 25.8, ZS + 3.4], trap: [20.85, 19.2, ZF + 0.2],
    set(pipeA = 0, trapA = 0, fix = 0) { collar.visible = pipeA > 0.01; collar.scale.setScalar(Math.max(0.001, backOut(pipeA))); trapRing.visible = trapA > 0.01; trapRing.scale.setScalar(Math.max(0.001, backOut(trapA)));
      tone(collarM, 1, fix > 0.5); tone(trapRM, 1, fix > 0.5); } };
  R(() => openings.set(0, 0, 0));

  // ---- water: puddles (in the tilt groups), ponding water + level post, teal patch, jugs + streams
  const waterM = () => new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.08, transparent: true, opacity: 0.78, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.3, depthWrite: false });
  const pudTM = waterM(), pudBM = waterM(); const pudT = new THREE.Mesh(new THREE.CircleGeometry(1, 32), pudTM); pudT.rotation.x = -Math.PI / 2; pudT.position.copy(P(12.6, 27.0, ZC + 0.05)); pudT.renderOrder = 3; TF.inn.add(pudT);
  const pudB = new THREE.Mesh(new THREE.CircleGeometry(1, 32), pudBM); pudB.rotation.x = -Math.PI / 2; pudB.position.copy(P(18.5, 27.8, ZC + 0.05)); pudB.renderOrder = 3; BF.inn.add(pudB);
  const puddles = { T: [12.6, 27, ZC], B: [18.5, 27.8, ZC], set(t = 0, b = 0) { pudT.visible = t > 0.01; pudT.scale.set(Math.max(0.001, 2.6 * ease(t)), Math.max(0.001, 1.8 * ease(t)), 1);
      pudB.visible = b > 0.01; pudB.scale.set(Math.max(0.001, 2.2 * ease(b)), Math.max(0.001, 1.2 * ease(b)), 1); } };
  R(() => puddles.set(0, 0));
  const pondM = waterM(); pondM.opacity = 0.55; const pond = new THREE.Mesh(new THREE.BoxGeometry(BA.x1 - BA.x0 - 0.2, 1, BA.y1 - BA.y0 - 0.2), pondM); pond.geometry.translate(0, 0.5, 0); pond.renderOrder = 3;
  pond.position.copy(P((BA.x0 + BA.x1) / 2, (BA.y0 + BA.y1) / 2, ZC + 0.012)); BF.inn.add(pond);
  const postG = new THREE.Group(); BF.inn.add(postG); box(postG, 25.3, 25.5, 17.2, 17.4, ZC + 0.01, ZC + 1.2, std('#5F6F86', { roughness: 0.5 })); const markM = std(ORANGE, { roughness: 0.4, emissive: new THREE.Color(ORANGE), emissiveIntensity: 0.45 });
  const mark = box(postG, 25.2, 25.6, 17.1, 17.5, ZC + 0.39, ZC + 0.47, markM, false); const gapM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.5 }); const gapBar = box(postG, 25.52, 25.62, 17.15, 17.45, 0, 1, gapM, false); gapBar.geometry.translate(0, -0.5, 0);
  const PH = 0.42;
  const ponding = { post: [25.4, 17.3, ZC + 1.3], set(fill = 0, post = 0, drop = 0) { pond.visible = fill > 0.01; const h = PH * ease(fill) * (1 - 0.4 * clamp(drop)); pond.scale.y = Math.max(0.001, h);
      postG.visible = post > 0.01; postG.scale.setScalar(1); mark.visible = post > 0.3; gapBar.visible = drop > 0.02; gapBar.position.y = ZC + 0.43; gapBar.scale.y = Math.max(0.001, PH * 0.4 * clamp(drop)); } };
  R(() => ponding.set(0, 0, 0));
  const bPatch = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.15, 0.05, 24), patchTM); bPatch.position.copy(P(22.4, 27.9, ZC + 0.03)); BF.inn.add(bPatch);
  const patch = { at: [22.4, 27.9, ZC], set(p) { bPatch.visible = p > 0.01; bPatch.scale.setScalar(Math.max(0.001, backOut(p))); } }; R(() => patch.set(0));
  // jug: a pitcher that tips and pours a stream to a target point
  function jug(x, y, z, tx, ty, tz) { const g = add(new THREE.Group()); g.position.copy(P(x, y, z)); const tip = new THREE.Group(); g.add(tip); const jm = std('#E7EEF4', { roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 1.2, 18), jm); body.position.y = 0.6; body.castShadow = true; tip.add(body);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.45, 10), jm); sp.position.set(0.5, 1.12, 0); sp.rotation.z = -1.1; tip.add(sp);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 14, Math.PI), jm); hd.position.set(-0.5, 0.65, 0); hd.rotation.z = Math.PI / 2; tip.add(hd);
    const wm = waterM(); const from = P(x + 0.75, y, z + 1.0), to = P(tx, ty, tz); const curve = new THREE.QuadraticBezierCurve3(from, from.clone().add(new THREE.Vector3(0.5, -0.1, 0)).lerp(to, 0.25), to);
    const st = add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.09, 8, false), wm)); st.renderOrder = 3;
    const o = { at: [x, y, z + 1.6], set(p = 0, tipK = 0, flow = 0) { p = clamp(p); g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, backOut(p))); tip.rotation.z = -1.25 * ease(tipK); st.visible = flow > 0.01 && p > 0.5; wm.opacity = 0.78 * clamp(flow); } };
    R(() => o.set(0)); return o; }
  const jugBath = jug(22.6, 27.0, ZC + 0.01, 23.6, 26.6, ZC + 0.05);

  // ---- room below: damp stains on the back wall (grow down from the ceiling) + falling red drips + a splash on the floor
  const stainTex = canvasTex(256, 512, (x, w, h) => { let s = 17; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) { const cx = w * (0.25 + r() * 0.5), cy = h * (0.02 + r() * 0.75), rr = 30 + r() * 70; const g = x.createRadialGradient(cx, cy, 0, cx, cy, rr); g.addColorStop(0, 'rgba(92,44,28,0.85)'); g.addColorStop(0.6, 'rgba(110,58,38,0.45)'); g.addColorStop(1, 'rgba(110,58,38,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); } }).t;
  const stains = [11, 21.5].map((sx) => { const piv = add(new THREE.Group()); piv.position.copy(P(sx, Y1 - 0.64, ZW - 0.02)); const m = new THREE.MeshStandardMaterial(decal({ map: stainTex, transparent: true, depthWrite: false, roughness: 1 }));
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 6.5), m); pl.position.y = -3.25; pl.renderOrder = 2; piv.add(pl); return { piv, m }; });
  const dropM = std(RED, { roughness: 0.3, emissive: new THREE.Color(RED), emissiveIntensity: 0.45 }); const dropGeo = new THREE.SphereGeometry(0.24, 10, 8);
  const DRS = [[11, 24], [21.5, 24]].map(([x, y]) => ({ x, y, d: [0, 1, 2].map(() => { const me = new THREE.Mesh(dropGeo, dropM); add(me); return me; }),
    spl: (() => { const s = new THREE.Mesh(new THREE.CircleGeometry(1, 24), Object.assign(waterM(), { color: new THREE.Color('#C9584A') })); s.rotation.x = -Math.PI / 2; s.position.copy(P(x, y, 0.135)); s.renderOrder = 3; add(s); return s; })() }));
  const below = { drip: [[11, 24, 4], [21.5, 24, 4]], set(stainA = 0, stainB = 0, dripA = 0, dripB = 0, t = 0) { [stainA, stainB].forEach((k, i) => { const s = stains[i]; s.piv.visible = k > 0.01; s.piv.scale.y = Math.max(0.001, ease(k)); s.m.opacity = clamp(k * 1.5); });
      [dripA, dripB].forEach((k, i) => { const S = DRS[i]; S.d.forEach((me, j) => { const ph = ((t * 0.9 + j / 3) % 1); me.visible = k > 0.05; const z = ZW - 0.2 - (ZW - 0.3) * ph * ph; me.position.copy(P(S.x + 0.3 * j - 0.3, S.y, z)); me.scale.set(1, 1.5, 1); });
        S.spl.visible = k > 0.01; S.spl.scale.setScalar(Math.max(0.001, 1.1 * ease(k))); }); } };
  R(() => below.set(0, 0, 0, 0, 0));

  // ---- tiles (slide in from the back over each floor)
  const tileTex = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#9C9184'; x.fillRect(0, 0, w, h); const n = 4, c = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? '#EDE4D6' : '#E3D8C6'; x.fillRect(i * c + 4, j * c + 4, c - 8, c - 8); } }).t;
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
  function tileSheet(G, A) { const g = new THREE.Group(); g.position.copy(P(0, A.y1, 0)); G.inn.add(g); const inn = new THREE.Group(); inn.position.copy(P(0, -A.y1, 0)); g.add(inn); const t = tileTex.clone(); t.needsUpdate = true; t.repeat.set((A.x1 - A.x0) / 8, (A.y1 - A.y0) / 8);
    const m = std('#FFFFFF', { map: t, roughness: 0.45 }); box(inn, A.x0 + 0.06, A.x1 - 0.06, A.y0 + 0.06, A.y1 - 0.06, ZC + 0.008, ZTI, m); return g; }
  const tilesT = tileSheet(TF, TA), tilesB = tileSheet(BF, BA);
  const tiles = { set(a = 0, b = 0) { tilesT.visible = a > 0.01; tilesT.scale.z = Math.max(0.001, ease(a)); tilesB.visible = b > 0.01; tilesB.scale.z = Math.max(0.001, ease(b)); } };
  R(() => tiles.set(0, 0));
  // tile stack waiting (front right, on the tile) — a WAIT board stands beside it
  const stackG = add(new THREE.Group()); for (let i = 0; i < 7; i++) { const t = new THREE.Mesh(new RoundedBoxGeometry(2.0, 0.16, 2.0, 2, 0.03), std(i % 2 ? '#EDE4D6' : '#E3D8C6', { roughness: 0.5 })); t.position.set(0.04 * (i % 3), 0.08 + i * 0.172, 0.03 * (i % 2)); t.castShadow = true; stackG.add(t); }
  const tileStack = { at: [24.6, 12.2, ZT + 1.6], set(p) { p = clamp(p); stackG.visible = p > 0.01; stackG.position.copy(P(24.6, 12.2, ZT + 0.004)); stackG.scale.setScalar(Math.max(0.001, backOut(p))); } }; R(() => tileStack.set(0));

  // ---- products: blank tins + roll, a mixing bucket, a sun over the terrace, a tin on the terrace, two pouring tins, a red spark, a jug, footprints, coat samples
  const tinM = std('#E9E2D6', { roughness: 0.45, metalness: 0.25 }), bandM = std('#7F93AA', { roughness: 0.6 }), lidM = std('#B8BEC6', { roughness: 0.35, metalness: 0.6 });
  function tinMesh(r = 0.8, h = 1.6) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), tinM); b.position.y = h / 2; b.castShadow = true; g.add(b);
    const bd = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.03, r + 0.03, h * 0.4, 24, 1, true), bandM); bd.position.y = h * 0.5; g.add(bd);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.05, r + 0.05, 0.1, 24), lidM); l.position.y = h + 0.05; g.add(l); return g; }
  const tinsG = add(new THREE.Group()); const tinList = [[4.6, 9.2], [6.6, 9.6], [8.6, 9.2]].map(([x, y]) => { const g = tinMesh(); g.position.copy(P(x, y, ZT + 0.004)); tinsG.add(g); return g; });
  { const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.4, 20), std('#8FA3B8', { roughness: 0.8 })); roll.rotation.x = Math.PI / 2; roll.position.copy(P(11, 9.4, ZT + 0.56)); roll.castShadow = true; tinsG.add(roll);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.42, 12), std('#5B4A3A')); core.rotation.x = Math.PI / 2; core.position.copy(roll.position); tinsG.add(core); }
  const tins = { at: [7, 9.4, ZT + 2.2], set(p) { p = clamp(p); tinsG.visible = p > 0.01; tinsG.children.forEach((c, i) => { const k = backOut(prog(p, i * 0.1, i * 0.1 + 0.6)); c.visible = k > 0.01; c.scale.setScalar(Math.max(0.001, k)); }); } };
  R(() => tins.set(0));
  const bucketM = std('#8FA3BC', { roughness: 0.4, metalness: 0.4, side: THREE.DoubleSide }); const bucketG = add(new THREE.Group());
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.85, 1.6, 24, 1, true), bucketM); b.position.y = 0.8; b.castShadow = true; bucketG.add(b); const bt = new THREE.Mesh(new THREE.CircleGeometry(0.85, 24), bucketM); bt.rotation.x = -Math.PI / 2; bt.position.y = 0.02; bucketG.add(bt);
    const mix = new THREE.Mesh(new THREE.CircleGeometry(1.02, 24), std('#9FB2C4', { roughness: 0.6 })); mix.rotation.x = -Math.PI / 2; mix.position.y = 1.3; bucketG.add(mix); }
  bucketG.position.copy(P(16, 9.2, ZT + 0.004));
  const bucket = { at: [16, 9.2, ZT + 2.4], top: [16, 9.2, ZT + 1.4], set(p) { p = clamp(p); bucketG.visible = p > 0.01; bucketG.scale.setScalar(Math.max(0.001, backOut(p))); } }; R(() => bucket.set(0));
  // two tins that lift and tip into the bucket from both sides
  const pourTins = [-1, 1].map((sd) => { const piv = add(new THREE.Group()); const g = tinMesh(0.6, 1.2); g.position.set(sd * 0.6, 0, 0); piv.add(g); const wm = waterM(); wm.color.set(sd < 0 ? '#B4C6D6' : '#D6C49A'); wm.emissive.set('#000000');
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.2, 8), wm); add(st); return { piv, sd, st, wm }; });
  const pour = { set(p = 0, tip = 0, flow = 0) { pourTins.forEach(({ piv, sd, st, wm }) => { piv.visible = p > 0.01; piv.position.copy(P(16 + sd * 1.3, 9.2, ZT + 1.9 + 0.8 * ease(p))); piv.rotation.set(0, 0, sd * 1.25 * ease(tip));
      piv.scale.setScalar(Math.max(0.001, backOut(p))); st.visible = flow > 0.01; wm.opacity = 0.85 * clamp(flow); st.position.copy(P(16 + sd * 0.75, 9.2, ZT + 2.0)); st.rotation.set(0, 0, -sd * 0.4); }); } };
  R(() => pour.set(0));
  // red spark at the meeting line in the bucket
  const sparkG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FF5A3C', toneMapped: false }); for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.9, 6), sm); const a = i / 8 * Math.PI * 2; c.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0); c.rotation.z = a - Math.PI / 2; sparkG.add(c); }
    sparkG.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), sm)); }
  const spark = { at: [16, 9.2, ZT + 2.2], set(p, t = 0) { sparkG.visible = p > 0.01; sparkG.position.copy(P(16, 9.2, ZT + 2.0)); sparkG.scale.setScalar(Math.max(0.001, backOut(p) * (1 + 0.12 * Math.sin(t * 14)))); sparkG.rotation.z = t * 2; } };
  R(() => spark.set(0));
  const jugMix = jug(18.2, 9.4, ZT + 1.8, 16.4, 9.2, ZT + 1.4);
  const extraGlowM = std(RED, { emissive: new THREE.Color(RED), emissiveIntensity: 0.6, transparent: true }); const extraRing = add(new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.09, 8, 32), extraGlowM)); extraRing.rotation.x = -Math.PI / 2; extraRing.position.copy(P(16, 9.2, ZT + 1.64));
  const extra = { set(a) { extraRing.visible = a > 0.01; extraGlowM.opacity = clamp(a); } }; R(() => extra.set(0));
  // sun over the terrace + a tin standing on the open terrace (glows red)
  const sunG = add(new THREE.Group()); { const sm = new THREE.MeshBasicMaterial({ color: '#FF9A3C', toneMapped: false }); sunG.add(new THREE.Mesh(new THREE.SphereGeometry(1.2, 24, 16), sm));
    for (let i = 0; i < 10; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.8, 8), sm); const a = i / 10 * Math.PI * 2; c.position.set(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0); c.rotation.z = a - Math.PI / 2; sunG.add(c); } }
  const sun = { at: [6.5, 22, 19], set(p, t = 0) { p = clamp(p); sunG.visible = p > 0.01; sunG.position.copy(P(6.5, 22, 19)); sunG.scale.setScalar(Math.max(0.001, backOut(p))); sunG.rotation.z = t * 0.3; } }; R(() => sun.set(0));
  const tTin = tinMesh(); add(tTin); const tTinGlow = add(new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.1, 8, 32), glowM())); tTinGlow.rotation.x = -Math.PI / 2;
  const terraceTin = { at: [10.5, 22, ZF + 2.6], set(p, red = 0) { p = clamp(p); tTin.visible = p > 0.01; tTin.position.copy(P(10.5, 22, ZF + 0.004 + (1 - ease(p)) * 6)); tTinGlow.visible = red > 0.01 && p > 0.9; tTinGlow.position.copy(P(10.5, 22, ZF + 0.1)); tTinGlow.material.opacity = clamp(red); } };
  R(() => terraceTin.set(0));
  // footprints on the terrace coat (shoe-sole ovals, red)
  const fpTex = canvasTex(1024, 512, (x, w, h) => { x.fillStyle = 'rgba(217,58,43,0.85)'; for (let i = 0; i < 7; i++) { const cx = 80 + i * 130, cy = h / 2 + (i % 2 ? 60 : -60); x.save(); x.translate(cx, cy); x.rotate(-0.2);
    x.beginPath(); x.ellipse(0, -14, 34, 22, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(-4, 30, 24, 17, 0, 0, 7); x.fill(); x.restore(); } }).t;
  const fpM = new THREE.MeshBasicMaterial(decal({ map: fpTex, transparent: true, depthWrite: false, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); const fp = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), fpM); fp.rotation.x = -Math.PI / 2; fp.position.copy(P(9.2, 21, ZC + 0.035)); fp.renderOrder = 3; TF.inn.add(fp);
  const footprints = { at: [9.2, 21, ZC], set(p) { fp.visible = p > 0.01; fpM.opacity = 1; fpTex.offset.x = 0; fp.scale.x = Math.max(0.001, clamp(p)); fp.position.x = 5.2 + 4 * clamp(p); } };
  R(() => footprints.set(0));
  // coat samples on the tile: A = one thick coat that cracks (red) · B = thin coats stacking (teal)
  const sampG = add(new THREE.Group()); const baseM = std('#B3AA9C', { roughness: 1 });
  const sA = new THREE.Group(), sB = new THREE.Group(); sampG.add(sA, sB); sA.position.copy(P(21.5, 9.4, ZT + 0.004)); sB.position.copy(P(26, 9.4, ZT + 0.004));
  [sA, sB].forEach((g) => { const b = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.6, 2.6, 2, 0.06), baseM); b.position.y = 0.3; b.castShadow = true; g.add(b); });
  const thickM = std('#B4C6D6', { roughness: 0.55 }); const thick = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.7, 2.4), thickM); thick.position.y = 0.6 + 0.35 + 0.004; thick.castShadow = true; sA.add(thick);
  const thickCrack = crackDecal(sA, 0, -1.2 - 0.045, 0, 3.2, 0.7, [{ pts: jag([[0.2, 0.6], [0.9, 0.3], [1.6, 0.5], [2.4, 0.2], [3.0, 0.5]], 81, 0.18, 0.08), w0: 9, w1: 4 }]); thickCrack.mesh.position.set(0, 0.95, 1.2 + 0.045);
  const topCrack = crackDecal(sA, 0, 0, 0, 3.2, 2.4, [{ pts: jag([[0.3, 0.4], [1.2, 1.1], [2.0, 1.0], [2.9, 2.0]], 83, 0.2, 0.09), w0: 10, w1: 4 }, { pts: jag([[1.2, 1.1], [1.0, 2.1]], 85, 0.2, 0.08), w0: 6, w1: 3, d: 0.3 }], { flat: true }); topCrack.mesh.position.set(0, 1.3 + 0.04, 0);
  const thinLayers = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(3.2 - i * 0.1, 0.2, 2.4 - i * 0.1), std(i === 2 ? '#7FD3C9' : '#A9D9D2', { roughness: 0.5, emissive: new THREE.Color(TEAL), emissiveIntensity: 0.12 })); m.position.y = 0.6 + 0.1 + i * 0.204 + 0.004; m.castShadow = true; sB.add(m); return m; });
  const samples = { A: [21.5, 9.4, ZT + 2.0], B: [26, 9.4, ZT + 1.6], set(p = 0, thickA = 0, crackP = 0, thinN = 0) { p = clamp(p); sampG.visible = p > 0.01; sampG.scale.setScalar(Math.max(0.001, backOut(p)));
      thick.visible = thickA > 0.01; thick.scale.y = Math.max(0.001, ease(thickA)); thick.position.y = 0.604 + 0.35 * ease(thickA); thickCrack.set(crackP, RED); topCrack.set(crackP, RED); thickM.emissive.copy(cRED).multiplyScalar(0.2 * clamp(crackP));
      thinLayers.forEach((m, i) => { const k = clamp(thinN - i); m.visible = k > 0.01; m.scale.y = Math.max(0.001, ease(k)); m.position.y = 0.604 + 0.204 * i + 0.1 * ease(k); }); } };
  R(() => samples.set(0));

  // ---- 3D boards standing on the tile (thin rounded slab + canvas face ≥ 0.05 proud, polygonOffset)
  function board(x, y, rotY, w, h, legs, draw, o = {}) {
    const g = add(new THREE.Group()); g.position.copy(P(x, y, o.z ?? ZT)); g.rotation.y = rotY; const rise = new THREE.Group(); g.add(rise);
    const legM = std('#5F6F86', { roughness: 0.6 }); if (legs) [-w * 0.32, w * 0.32].forEach((dx) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, legs, 0.22), legM); l.position.set(dx, legs / 2, -0.12); l.castShadow = true; rise.add(l); });
    const back = rbox(rise, w + 0.3, h + 0.3, 0.22, 0.08, std(o.frame || '#D6CCBE', { roughness: 0.7 })); back.position.set(0, legs + h / 2, 0);
    const cv = canvasTex(Math.round(w * 110), Math.round(h * 110)); const faceM = new THREE.MeshStandardMaterial(decal({ map: cv.t, roughness: 0.8 }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), faceM); face.position.set(0, legs + h / 2, 0.11 + 0.05); rise.add(face);
    let key = null; const redraw = (k, ...args) => { if (k === key) return; key = k; cv.x.clearRect(0, 0, cv.c.width, cv.c.height); draw(cv.x, cv.c.width, cv.c.height, ...args); cv.t.needsUpdate = true; };
    const zb = o.z ?? ZT; const b = { top: [x, y, zb + legs + h + 0.6], mid: [x, y, zb + legs + h / 2], redraw, g,
      set(p, ux = 1) { p = clamp(p); g.visible = p > 0.01; const k = backOut(p); rise.position.y = -(legs + h) * 1.05 * (1 - Math.min(1, k)); rise.scale.set(Math.max(0.02, clamp(ux)), Math.max(0.001, 0.4 + 0.6 * Math.min(1, k)), 1); } };
    R(() => b.set(0)); return b; }
  const inter = (x, s, w = 800) => (x.font = `${w} ${s}px Inter, Arial`); const corm = (x, s) => (x.font = `700 ${s}px Cormorant, Georgia`);
  const header = (x, w, s, col = '#0E2440', hgt = 110) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, 4000, 4000); x.fillStyle = col; x.fillRect(0, 0, w, hgt); x.fillStyle = '#fff'; inter(x, 44); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, hgt / 2 + 2); };
  const tickAt = (x, cx, cy, s = 1, col = '#2BB3A8') => { x.strokeStyle = col; x.lineWidth = 10 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 16 * s, cy); x.lineTo(cx - 4 * s, cy + 14 * s); x.lineTo(cx + 20 * s, cy - 18 * s); x.stroke(); };
  const waitB = board(20.6, 12.6, -0.1, 3.4, 1.9, 1.0, (x, w, h) => { x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); x.fillStyle = ORANGE; x.fillRect(0, 0, 18, h); x.fillStyle = '#1B2A3C'; inter(x, 92, 900); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('WAIT', w / 2 + 8, h * 0.42);
    x.fillStyle = '#6E6A64'; corm(x, 40); x.fillText('tiles after the test', w / 2 + 8, h * 0.78); }, { frame: '#F0C9A8' });
  waitB.redraw('w');
  // dated photo card (a phone-like slab): a photo of the floor under water + a blank date line
  const photoB = board(9.6, 12.4, 0.12, 3.6, 5.4, 0.9, (x, w, h, k = 0) => { x.fillStyle = '#1C2635'; x.fillRect(0, 0, w, h); x.fillStyle = '#0F1520'; x.fillRect(w * 0.38, 18, w * 0.24, 14);
    const px0 = 26, py0 = 60, pw = w - 52, ph = h * 0.56; x.fillStyle = '#D9CDBB'; x.fillRect(px0, py0, pw, ph); x.fillStyle = '#B4C6D6'; x.fillRect(px0 + 20, py0 + ph * 0.35, pw - 40, ph * 0.55);
    x.fillStyle = 'rgba(111,184,230,0.75)'; x.fillRect(px0 + 20, py0 + ph * 0.45, pw - 40, ph * 0.45); x.fillStyle = ORANGE; x.fillRect(pw - 6, py0 + ph * 0.42, 22, 10);
    x.fillStyle = '#FFFFFF'; inter(x, 30, 800); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('PONDING TEST', 30, py0 + ph + 50);
    x.fillStyle = '#AFC0D2'; inter(x, 26, 700); x.fillText('DATE  __ / __ / ____', 30, py0 + ph + 100); x.fillText('level marked · below checked', 30, py0 + ph + 145); if (k > 0) tickAt(x, w - 56, py0 + ph + 52, 1.1 * clamp(k)); }, { frame: '#2C3A4E' });
  // bill + warranty (products)
  const billB = board(9.2, 3.2, 0.1, 3.6, 4.4, 0.9, (x, w, h) => { header(x, w, 'BILL', '#2F5F92'); [['product', '______'], ['quantity', '______'], ['date', '__ / __']].forEach(([a, b], i) => { const y = 180 + i * 80; x.fillStyle = '#6E6A64'; corm(x, 42); x.textAlign = 'left'; x.fillText(a, 34, y); x.textAlign = 'right'; x.fillText(b, w - 34, y); x.fillStyle = '#D6CCBE'; x.fillRect(34, y + 26, w - 68, 3); });
    x.fillStyle = '#8A847C'; inter(x, 24, 700); x.textAlign = 'center'; x.fillText('keep with the empty tins', w / 2, h - 40); });
  billB.redraw('b');
  const warrantyB = board(14.4, 3.0, -0.06, 4.4, 4.4, 0.9, (x, w, h) => { header(x, w, 'WARRANTY · SAMPLE', '#1F7F78'); [['what is covered', 1], ['for which area', 1], ['how long', 1], ['who to call', 1]].forEach(([a], i) => { const y = 175 + i * 66; x.fillStyle = '#1B2A3C'; corm(x, 40); x.textAlign = 'left'; x.fillText(a, 40, y); x.fillStyle = '#D6CCBE'; x.fillRect(w * 0.55, y + 14, w * 0.38, 3); });
    x.fillStyle = '#8A847C'; inter(x, 24, 700); x.textAlign = 'center'; x.fillText('in writing', w / 2, h - 36); }, { frame: '#BFE3DE' });
  warrantyB.redraw('wr');
  // checklist (close)
  const CHECK = ['clean surface', 'corners first', 'slope to drain', 'test before tiles', 'right product, right way'];
  const checklist = board(15, 5.2, 0, 7.0, 5.8, 0.7, (x, w, h, n = 0) => { header(x, w, 'BEFORE THE TILES GO DOWN', '#0E2440', 116);
    CHECK.forEach((s, i) => { const y = 190 + i * 92; x.strokeStyle = '#4C4A47'; x.lineWidth = 5; x.strokeRect(46, y - 26, 52, 52); const on = clamp(n - i);
      if (on > 0) tickAt(x, 72, y, 1.05); x.fillStyle = on > 0 ? '#1B2A3C' : '#9A938A'; corm(x, 58); x.textAlign = 'left'; x.fillText(s, 130, y + 2); }); });

  // ---- 3D arrows (shaft + head) a → b
  const arrowGeoS = new THREE.CylinderGeometry(0.12, 0.12, 1, 14), arrowGeoH = new THREE.ConeGeometry(0.34, 0.7, 18);
  function arrow(a, b, color = ORANGE, parent = root) { const m = std(color, { roughness: 0.4, emissive: new THREE.Color(color), emissiveIntensity: 0.4 }); const g = new THREE.Group(); parent.add(g);
    const s = new THREE.Mesh(arrowGeoS, m), hd = new THREE.Mesh(arrowGeoH, m); s.castShadow = hd.castShadow = true; g.add(s, hd);
    const A2 = P(...a), B2 = P(...b), dir = B2.clone().sub(A2), L = dir.length(); dir.normalize(); g.position.copy(A2); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const o = { a, b, set(p) { p = clamp(p); g.visible = p > 0.01; const l = Math.max(0.01, (L - 0.65) * ease(p)); s.scale.set(1, l, 1); s.position.y = l / 2; hd.position.y = l + 0.34; hd.scale.setScalar(Math.max(0.001, backOut(p))); } };
    R(() => o.set(0)); return o; }
  const arrows = { under: arrow([9.0, 13.6, ZC + 0.25], [9.0, 18.6, ZC - 0.02], '#4FA3E0'),
    tWrong: arrow([7, 20, ZC + 0.3], [12.2, 26.2, ZC + 0.2], RED, TF.inn), bWrong: arrow([20.85, 20.4, ZC + 0.3], [18.5, 29.9, ZC + 0.2], RED, BF.inn),
    tFix: arrow([12.6, 27, ZC + 0.3], [5.4, 17.6, ZC + 0.2], TEAL, TF.inn), tFix2: arrow([5.4, 27.5, ZC + 0.3], [5.0, 18.0, ZC + 0.2], TEAL, TF.inn),
    bFix: arrow([23.2, 26.6, ZC + 0.3], [21.3, 20.0, ZC + 0.2], TEAL, BF.inn), bFix2: arrow([17.4, 27.4, ZC + 0.3], [20.2, 20.0, ZC + 0.2], TEAL, BF.inn),
    outlet: arrow([4.9, 15.6, ZS + 0.5], [4.9, 13.2, ZS - 1.2], TEAL) };

  // ---- five mini markers in front (dust cloud · corner with fillet · tilted level · water drop · tin)
  const mk = []; const mkAt = [[5.0, 5.5], [10.0, 5.5], [15.0, 5.5], [20.0, 5.5], [25.0, 5.5]];
  { const g0 = new THREE.Group(); const sl = new THREE.Mesh(new RoundedBoxGeometry(1.4, 0.2, 1.0, 2, 0.04), screedM); sl.position.y = 0.1; g0.add(sl); let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.07 + r() * 0.06, 6, 4), dustM); d.position.set((r() - 0.5) * 1.2, 0.35 + r() * 0.7, (r() - 0.5) * 0.8); g0.add(d); } mk.push(g0);
    const g1 = new THREE.Group(); const fl = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 1.0), slabM); fl.position.y = 0.1; g1.add(fl); const wl = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.2), creamM); wl.position.set(0, 0.8, -0.4); g1.add(wl);
      const f1 = new THREE.Mesh(qGeo(0.4, 1.3), tealM); f1.position.set(0, 0.2, -0.3); g1.add(f1); mk.push(g1);
    const g2 = new THREE.Group(); const lv = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.3, 0.35, 2, 0.06), std(ORANGE, { roughness: 0.5 })); lv.position.y = 0.45; lv.rotation.z = 0.18; g2.add(lv);
      const bub = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.38), std('#CDEB8E', { emissive: new THREE.Color('#7FBF3A'), emissiveIntensity: 0.3 })); bub.position.set(0.05, 0.5, 0); bub.rotation.z = 0.18; g2.add(bub);
      const bs = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.3, 10), std('#5F6F86')); bs.position.y = 0.15; g2.add(bs); mk.push(g2);
    const g3 = new THREE.Group(); const dr = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), std(WATER, { roughness: 0.1, emissive: new THREE.Color('#2E6EA8'), emissiveIntensity: 0.35 })); dr.position.y = 0.55; g3.add(dr);
      const dt = new THREE.Mesh(new THREE.ConeGeometry(0.43, 0.7, 20), dr.material); dt.position.y = 1.1; g3.add(dt); mk.push(g3);
    const g4 = tinMesh(0.5, 1.0); mk.push(g4); }
  mk.forEach((g, i) => { g.position.copy(P(mkAt[i][0], mkAt[i][1], ZT + 0.004)); g.scale.setScalar(2.0); add(g); });
  const markers = { at: mkAt.map(([x, y]) => [x, y, ZT + 3.4]), each(ks) { mk.forEach((g, i) => { const k = backOut(clamp(ks[i] || 0)); g.visible = k > 0.01; g.scale.setScalar(2.0 * Math.max(0.001, k)); }); } };
  R(() => markers.each([]));

  const cams = {
    wide: { s: 15, yaw: -0.32, pitch: 1.04, tx: 1060, ty: 600, fx: 15, fy: 18, fz: 6 },
    top: { z: 1.4, s: 27, yaw: -0.12, pitch: 0.92, tx: 1080, ty: 600, fx: 15, fy: 23, fz: 9.5 },
    terrace: { z: 1.45, s: 42, yaw: -0.25, pitch: 0.92, tx: 1160, ty: 600, fx: 9.2, fy: 23, fz: 9.6 },
    bath: { z: 1.45, s: 42, yaw: 0.12, pitch: 0.92, tx: 1160, ty: 600, fx: 20.8, fy: 23, fz: 10 },
    corner: { z: 1.4, s: 62, yaw: 0.05, pitch: 0.95, tx: 1180, ty: 560, fx: 21.6, fy: 27.6, fz: 10.6 },
    room: { z: 1.45, s: 34, yaw: -0.08, pitch: 1.28, tx: 1120, ty: 560, fx: 15, fy: 22, fz: 5.4 },
    props: { z: 1.6, s: 36, yaw: -0.06, pitch: 0.98, tx: 1120, ty: 600, fx: 15, fy: 8.5, fz: 0.6 },
    front: { z: 1.35, s: 30, yaw: -0.15, pitch: 1.12, tx: 1100, ty: 600, fx: 15, fy: 12, fz: 3 },
    markers: { s: 40, yaw: -0.04, pitch: 1.18, tx: 960, ty: 600, fx: 15, fy: 5.5, fz: 0.4 },
    checklist: { s: 62, yaw: -0.08, pitch: 1.15, tx: 1180, ty: 540, fx: 15, fy: 5.2, fz: 2.6 } };

  const F = { root, W, TF, BF, surface, coatT, coatB, blister, roller, dust: dustO, edges, fillet, upturn, openings, puddles, ponding, patch, jugBath, below, tiles, tileStack,
    tins, bucket, pour, spark, jugMix, extra, sun, terraceTin, footprints, samples, waitB, photoB, billB, warrantyB, checklist, arrows, markers, outlet, cams,
    at: { ZT, ZW, ZS, ZF, ZC, ZTI, TA, BA }, reset() { resets.forEach((f) => f()); } };
  F.reset();
  return F;
}
