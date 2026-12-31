// Y30 small-house kit: a NARROW G+1 house front between two taller plain neighbour blocks, on the BNB tile (plan feet, 30×40 tile).
// Own geometry (no shared kit edited): ground floor = parking bay + gate, a stair tower on the right as the one strong vertical,
// a first-floor front as "the real elevation", roof tank behind a parapet. The front can swap between a CLUTTERED version
// (exposed tank, pipes across the face, meter box stuck on, mismatched windows, many material patches, an ornate gate) and a
// CALM version (raised parapet / tank screen, side duct, meter recess, recessed entrance, one projecting frame, fewer larger
// aligned windows, coping band, matched gate), plus climate pieces: a sun arc with low/high rays, vertical fins, a slatted
// screen with air arrows, a recessed stair window, flat vs sloped ledge with a drip edge, a tiny-tile panel, a plinth band with
// road dirt + splash, 3D priority stacks, a plan-now/add-later flip board and a checklist board.
// Coordinates: P(x, y, z) = (x, z, −y) in a root placed at W(0,0,0) (same convention as kit/elevation.js): x across the plot,
// y depth (0 = road side), z height. House x 9..21, front face y 5 (stair tower front y 4.6), ground 1.5, first 11.5, roof 21.5.
// Every set(...) is a pure function of its inputs. No sizes, prices, brands or durability figures anywhere.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { rng } from './core.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const lerp = (a, b, k) => a + (b - a) * k;
const stag = (p, i, n, spread = 0.5) => clamp((p - (i / Math.max(1, n)) * spread) / (1 - spread));
const P = (x, y, z) => new THREE.Vector3(x, z, -y);
const S0 = 0.001;
const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
const glowM = (color, opacity = 0.8) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, toneMapped: false });
const decal = (m, f = -2) => Object.assign(m, { polygonOffset: true, polygonOffsetFactor: f, polygonOffsetUnits: f });
function boxAt(x0, x1, y0, y1, z0, z1, m) { const me = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.001, Math.abs(x1 - x0)), Math.max(0.001, Math.abs(z1 - z0)), Math.max(0.001, Math.abs(y1 - y0))), m);
  me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); me.castShadow = me.receiveShadow = true; return me; }
// place an existing unit box mesh into a plan-space rectangle (for animated boxes)
function fitBox(me, x0, x1, y0, y1, z0, z1) { me.scale.set(Math.max(S0, Math.abs(x1 - x0)), Math.max(S0, Math.abs(z1 - z0)), Math.max(S0, Math.abs(y1 - y0))); me.position.copy(P((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); }
const unitBox = (m) => { const me = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m); me.castShadow = me.receiveShadow = true; return me; };
function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.canvas = c; return t; }
function arrow(color, r = 0.16) { const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, toneMapped: false, depthWrite: false });
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.72, 10), m); sh.position.y = 0.36; const hd = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, 0.28, 14), m); hd.position.y = 0.86; g.add(sh, hd); g.renderOrder = 3; g.userData.m = m; return g; }
// outline of a rectangle on a front plane y (4 thin glowing bars); set(a, grow) grows it from the bottom
function outline(parent, x0, x1, z0, z1, y, color, th = 0.32) { const m = glowM(color, 0.9); const g = new THREE.Group(); g.renderOrder = 4; parent.add(g); g.visible = false;
  const bars = [unitBox(m), unitBox(m), unitBox(m), unitBox(m)]; bars.forEach((b) => { b.castShadow = false; b.receiveShadow = false; g.add(b); });
  return { g, set(a, grow = 1) { g.visible = a > 0.01; if (!g.visible) return; m.opacity = 0.9 * a; const zt = lerp(z0, z1, easeOut(grow));
    fitBox(bars[0], x0 - th, x0, y - 0.2, y, z0, zt); fitBox(bars[1], x1, x1 + th, y - 0.2, y, z0, zt); fitBox(bars[2], x0 - th, x1 + th, y - 0.2, y, z0 - th, z0);
    fitBox(bars[3], x0 - th, x1 + th, y - 0.2, y, zt, zt + th); bars[3].visible = grow > 0.98; } }; }

/** mkBoard(parent, o) — a 3D board on two legs with a canvas face (copied from the Y18 kit pattern). set(p, state, flip). */
function mkBoard(parent, o) {
  const cw = 1024, chh = Math.round(1024 * o.h / o.w); const g = new THREE.Group(); g.position.copy(P(o.x, o.y, 0)); g.rotation.y = o.rot ?? 0.4; parent.add(g); g.visible = false;
  const lift = new THREE.Group(); g.add(lift); const spin = new THREE.Group(); spin.position.y = (o.z0 ?? 1.2) + o.h / 2; lift.add(spin);
  const frameM = std('#1B2B44', { roughness: 0.5 }), legM = std('#2A3B55', { roughness: 0.5, metalness: 0.3 });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(o.w + 0.5, o.h + 0.5, 0.35, 3, 0.15), frameM); slab.castShadow = slab.receiveShadow = true; spin.add(slab);
  [-1, 1].forEach((s) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, (o.z0 ?? 1.2) + 0.4, 8), legM); l.position.set(s * o.w * 0.32, ((o.z0 ?? 1.2) + 0.4) / 2 - 0.2, -0.05); l.castShadow = true; lift.add(l); });
  const mk = (sign) => { const tex = canvasTex(cw, chh, () => {}); const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); decal(m);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h), m); face.position.z = sign * 0.23; if (sign < 0) face.rotation.y = Math.PI; spin.add(face); return { tex, last: null }; };
  const F = mk(1), Bk = o.back ? mk(-1) : null;
  const redraw = (side, fn, state) => { const key = String(state); if (side.last === key) return; side.last = key; const c = side.tex.userData.canvas, x = c.getContext('2d'); x.clearRect(0, 0, cw, chh);
    x.fillStyle = '#F6EEDF'; x.fillRect(0, 0, cw, chh); fn(x, cw, chh, state); side.tex.needsUpdate = true; };
  return { g, spin, pos: P(o.x, o.y, (o.z0 ?? 1.2) + o.h / 2), top: P(o.x, o.y, (o.z0 ?? 1.2) + o.h + 0.4),
    set(p, state = 0, flip = 0) { g.visible = p > 0.005; if (!g.visible) return; const q = easeOut(p); lift.scale.set(1, Math.max(S0, q), 1);
      spin.rotation.y = Math.PI * ease(flip); redraw(F, o.draw, state); if (Bk) redraw(Bk, o.back, state); } };
}

// default front state (CALM). Chapters pass overrides to B.front.set({...}).
export const CALM = { grow: 1, nb: 1, win: 1, fewer: 1, tank: 1, parapet: 1, screen: 0, pipes: 0, pipesSide: 1, duct: 1, meterOn: 1, meter: 1, entry: 1, frame: 1,
  shade: 1, slope: 1, fins: 0, slats: 0, reveal: 0, patches: 0, patchRed: 0, tiles: 0, tilesRed: 0, plinth: 1, dirt: 0, gate: 1, gateStyle: 1, car: 1, red: 0, accent: 1, band: 1,
  glowV: 0, glowVgrow: 1, glowH: 0, glowHgrow: 1, realFront: 0, fixGlow: 0 };
export const BUSY = Object.assign({}, CALM, { win: 0, fewer: 0, parapet: 0, pipes: 1, pipesSide: 0, duct: 0, meter: 0, entry: 0, frame: 0, shade: 0, slope: 0, patches: 1, plinth: 0,
  gateStyle: 0, accent: 0, band: 0 });

export function buildSmallFront(W) {
  const root = new THREE.Group(); root.position.copy(W(0, 0, 0));
  const FY = 5, SY = 4.6, ZG = 1.5, ZF = 11.5, ZR = 21.5;
  const add = (m, parent = root) => (parent.add(m), m);
  const resets = [];

  // ---- plot: a narrow sand strip (front yard) + side strips, kerb at the road
  const plot = new THREE.Group(); root.add(plot);
  { const pave = std('#E7D3B8', { roughness: 0.95 }), kerb = std('#F1E6D6', { roughness: 0.9 }), road = std('#CDBBA3', { roughness: 1 });
    add(boxAt(0, 30, 0, 40, -1.2, 0, pave), plot); add(boxAt(0.3, 29.7, -2.9, -0.05, -1.2, -0.05, road), plot);
    [[0, 30, 0, 0.3], [0, 0.3, 0, 40], [29.7, 30, 0, 40], [0, 30, 39.7, 40]].forEach(([a, b, c, d]) => add(boxAt(a, b, c, d, 0, 0.3, kerb), plot)); }

  // ---- neighbours: two taller plain grey blocks (no detail), set back so the small front leads
  const nbM = std('#727C8D', { roughness: 0.95 }), nbTop = std('#646E7F', { roughness: 0.95 });
  const nbL = new THREE.Group(), nbR = new THREE.Group(); root.add(nbL, nbR);
  nbL.add(boxAt(0.5, 8.5, 8, 39, 0, 30, nbM)); nbL.add(boxAt(0.5, 8.5, 8, 39, 30, 30.5, nbTop));
  nbR.add(boxAt(21.5, 29.5, 8.5, 39, 0, 26.5, nbM)); nbR.add(boxAt(21.5, 29.5, 8.5, 39, 26.5, 27, nbTop));
  [nbL, nbR].forEach((g) => { g.children.forEach((c) => { c.position.y -= 0; }); });

  // ---- the house
  const house = new THREE.Group(); root.add(house);
  const wallM = std('#F1E4CF', { roughness: 0.88 }), plinthM = std('#D7C2A5', { roughness: 0.95 }), slabM = std('#E8D8BF', { roughness: 0.85 });
  const stairM = std('#F1E4CF', { roughness: 0.85 }); const ACC0 = new THREE.Color('#F1E4CF'), ACC1 = new THREE.Color('#8E7E6E');
  const hb = (a, b, c, d, e, f, m = wallM) => add(boxAt(a, b, c, d, e, f, m), house);
  hb(9, 21, FY, 36, 0, ZG, plinthM);                     // plinth
  hb(9, 9.7, FY, 36, ZG, ZF);                             // left column / side wall
  hb(9.7, 17.4, 20, 36, ZG, ZF);                          // back wall of the parking bay
  hb(9, 17.4, FY, 36, ZF, ZF + 0.8, slabM);               // first-floor slab edge
  hb(9, 17.4, FY, 36, ZF + 0.8, ZR);                      // first-floor wall
  hb(9, 17.4, FY, 36, ZR, ZR + 0.6, slabM);               // roof slab
  hb(9, 9.6, FY + 0.6, 36, ZR + 0.6, ZR + 3.5); hb(9.6, 17.4, 35.4, 36, ZR + 0.6, ZR + 3.5);   // side + rear parapets
  // stair tower (the strong vertical): lower part with the entrance opening, upper part projecting slightly and rising above the parapet
  const ZST = 29.5;
  [boxAt(17.4, 18, FY, 7.7, ZG, ZF, stairM), boxAt(20.4, 21, FY, 7.7, ZG, ZF, stairM), boxAt(17.4, 21, FY, 7.7, 9.2, ZF, stairM), boxAt(17.4, 21, 7.7, 36, ZG, ZF, stairM),
    boxAt(17.4, 21, SY, 36, ZF, ZST, stairM), boxAt(17.3, 21.1, SY - 0.1, 36, ZST, ZST + 0.5, slabM)].forEach((m) => house.add(m));
  // stair tower grooves (vertical lines, visible with the accent colour)
  const grooveTex = canvasTex(256, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(40,30,24,0.35)'; [0.2, 0.8].forEach((u) => x.fillRect(u * w - 3, 0, 6, h)); });
  const grooveM = decal(new THREE.MeshBasicMaterial({ map: grooveTex, transparent: true, opacity: 0, depthWrite: false }));
  const grooves = new THREE.Mesh(new THREE.PlaneGeometry(3.6, ZST - ZF), grooveM); grooves.position.copy(P(19.2, SY - 0.03, (ZF + ZST) / 2)); house.add(grooves);
  // front parapet (raisable) + coping band (the strong horizontal)
  const parM = std('#F1E4CF', { roughness: 0.88 }); const par = unitBox(parM); house.add(par);
  const bandM = std('#E6D5BB', { roughness: 0.8 }); const band = unitBox(bandM); house.add(band);
  // entrance: a door that slides back into the tower (recess), with a small canopy
  const doorM = std('#7A4E33', { roughness: 0.6 }); const door = unitBox(doorM); house.add(door);
  const doorLine = unitBox(std('#5C3824', { roughness: 0.6 })); house.add(doorLine);

  // ---- windows: messy → aligned → fewer/larger (frame + glass boxes proud of the wall face)
  const glassM = std('#5E7A8E', { roughness: 0.18, metalness: 0.35 }), winFrM = std('#33414F', { roughness: 0.5 }), sillM = std('#D8C7AE', { roughness: 0.8 });
  const WINS = [   // [face y, messy rect, aligned rect, fewer rect, hideWhenFewer]
    [FY, [10.1, 11.6, 14.6, 16.4], [10.3, 11.9, 14.0, 19.6], [10.5, 15.9, 14.0, 19.6], false],
    [FY, [12.4, 13.6, 15.8, 18.8], [12.4, 14.0, 14.0, 19.6], [10.7, 15.7, 14.2, 19.4], true],
    [FY, [14.6, 16.6, 13.4, 15.4], [14.5, 16.1, 14.0, 19.6], [10.7, 15.7, 14.2, 19.4], true],
    [SY, [18.5, 19.5, 16.4, 18.0], [18.0, 20.4, 14.0, 19.6], [18.0, 20.4, 14.0, 19.6], false],
    [SY, [18.8, 19.7, 22.6, 24.4], [18.0, 20.4, 22.4, 27.6], [18.0, 20.4, 22.4, 27.6], false],
    [FY, [10.4, 11.4, 6.0, 7.0], [10.4, 11.4, 6.0, 7.0], [10.4, 11.4, 6.0, 7.0], true],   // a stray vent window on the parking column side (messy only)
  ];
  const wins = WINS.map(([fy, a, b, c, hide], i) => { const g = new THREE.Group(); house.add(g); const fr = unitBox(winFrM), gl = unitBox(glassM), sill = unitBox(sillM); [fr, gl, sill].forEach((m) => g.add(m));
    const mull = unitBox(winFrM); g.add(mull); return { g, fr, gl, sill, mull, fy, a, b, c, hide, i }; });
  function setWins(win, fewer, reveal) {
    wins.forEach((w) => { let r = w.a.map((v, k) => lerp(v, w.b[k], ease(win))); r = r.map((v, k) => lerp(v, w.c[k], ease(fewer)));
      let vis = !(w.hide && fewer > 0.97); if (w.i === 5) vis = win < 0.5 && vis; w.g.visible = vis; if (!vis) return;
      if (w.i === 5) { const s = 1 - clamp(win * 2); r = [lerp(10.9, r[0], s), lerp(10.9, r[1], s), lerp(6.5, r[2], s), lerp(6.5, r[3], s)]; }
      const [x0, x1, z0, z1] = r, y = w.fy, dz = w.hide ? 0.03 : 0;   // hidden-when-fewer windows sit a hair deeper so merging never z-fights
      fitBox(w.fr, x0 - 0.22, x1 + 0.22, y - 0.1 + dz, y - 0.02, z0 - 0.22, z1 + 0.22); fitBox(w.gl, x0, x1, y - 0.17 + dz, y - 0.11 + dz, z0, z1);
      fitBox(w.sill, x0 - 0.4, x1 + 0.4, y - 0.45 + dz, y - 0.02, z0 - 0.5, z0 - 0.22); const mw = (x1 - x0) > 3 ? 1 : 0; w.mull.visible = mw > 0; if (mw) fitBox(w.mull, (x0 + x1) / 2 - 0.08, (x0 + x1) / 2 + 0.08, y - 0.2 + dz, y - 0.1, z0, z1); });
    revealG.visible = reveal > 0.01; if (revealG.visible) revealG.scale.set(1, 1, Math.max(S0, easeOut(reveal))); }
  // recessed stair window: a deep reveal around the first-floor stair window (its own shade)
  const revealG = new THREE.Group(); revealG.position.copy(P(0, SY, 0)); house.add(revealG);
  { const m = std('#E9DAC2', { roughness: 0.85 }); const x0 = 18.0, x1 = 20.4, z0 = 14.0, z1 = 19.6, th = 0.45, d = 1.1;
    [[x0 - th, x0 - 0.02, z0 - th, z1 + th - 0.05], [x1 + 0.02, x1 + th, z0 - th, z1 + th - 0.05], [x0 - th, x1 + th, z0 - th, z0 - 0.02], [x0 - th, x1 + th, z1 + 0.25, z1 + th - 0.05]].forEach(([a, b, c, e]) => revealG.add(boxAt(a, b, -d, 0, c, e, m))); }

  // ---- projecting frame round the first-floor window (idea 3); its top member is the deep sunshade over that window
  const frameM = std('#E2CFB2', { roughness: 0.8 }); const frameG = new THREE.Group(); frameG.position.copy(P(0, FY, 0)); house.add(frameG);
  { const x0 = 10.0, x1 = 16.4, z0 = 13.3, z1 = 20.3, th = 0.5, D = 1.8; [[x0 - th, x1 + th, z1, z1 + th + 0.1], [x0 - th, x1 + th, z0 - th, z0], [x0 - th, x0, z0, z1], [x1, x1 + th, z0, z1]].forEach(([a, b, c, e]) => frameG.add(boxAt(a, b, -D, -0.02, c, e, frameM))); }
  // ---- stair-window sunshade: flat ledge (red streak beat) or sloped top + drip edge (teal)
  const shadeG = new THREE.Group(); house.add(shadeG);
  const shadeFlat = boxAt(17.6, 20.8, 2.9, SY - 0.02, 20.1, 20.55, std('#E2CFB2', { roughness: 0.8 })); shadeG.add(shadeFlat);
  const slopeG = new THREE.Group(); shadeG.add(slopeG);
  { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(1.68, 0); sh.lineTo(1.68, 0.3); sh.lineTo(0, 0.75); sh.lineTo(0, 0);   // profile in (outward, up)
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 3.2, bevelEnabled: false }); const me = new THREE.Mesh(geo, std('#E2CFB2', { roughness: 0.8 })); me.castShadow = me.receiveShadow = true;
    // profile x → plan −y (outward), profile y → z, extrude → plan +x
    me.rotation.y = -Math.PI / 2; me.position.copy(P(20.8, SY - 0.02, 20.1)); slopeG.add(me); }
  const dripM = std('#1FA39A', { roughness: 0.6, emissive: new THREE.Color('#1FA39A'), emissiveIntensity: 0.3 }); const drip = boxAt(17.6, 20.8, 2.98, 3.12, 19.86, 20.1, dripM); slopeG.add(drip);
  // canopy over the door (always with the calm front)
  const canopy = boxAt(17.5, 20.9, 3.4, FY - 0.02, 9.2, 9.6, std('#E2CFB2', { roughness: 0.8 })); house.add(canopy);

  // ---- climate: vertical fins + slatted screen in front of the first-floor window, air arrows through the slats
  const finM = std('#8E7E6E', { roughness: 0.7 }); const finG = new THREE.Group(); house.add(finG);
  const FINX = [10.15, 12.2, 14.2, 16.25]; const fins = FINX.map((x) => { const me = boxAt(x - 0.16, x + 0.16, 2.4, FY - 0.04, 13.4, 20.3, finM); finG.add(me); return me; });
  const slatM = std('#9A8676', { roughness: 0.75 }); const slatG = new THREE.Group(); house.add(slatG); const SLX = []; for (let x = 10.75; x < 15.9; x += 0.62) if (FINX.every((f) => Math.abs(f - x) > 0.4)) SLX.push(x);
  const slats = SLX.map((x) => { const me = boxAt(x - 0.12, x + 0.12, 3.5, 3.72, 13.4, 20.3, slatM); slatG.add(me); return me; });
  const airs = [0, 1, 2, 3].map(() => { const a = arrow('#2BB3A8', 0.12); a.rotation.x = -Math.PI / 2; a.scale.setScalar(2.6); house.add(a); a.visible = false; return a; });

  // ---- clutter: roof tank, pipes across the face (→ side duct), meter box on the face (→ recess near the gate)
  const redE = new THREE.Color('#D93A2B');
  const tankM = std('#3B4652', { roughness: 0.55, emissive: redE.clone(), emissiveIntensity: 0 });
  const tank = new THREE.Group(); house.add(tank);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 4.4, 28), tankM); c.position.copy(P(13.4, 8.7, ZR + 0.6 + 2.2)); c.castShadow = true; tank.add(c);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.35, 20), tankM); lid.position.copy(P(13.4, 8.7, ZR + 0.6 + 4.55)); tank.add(lid);
    [[-0.9, 0.9]].forEach(() => { const st = boxAt(11.4, 15.4, 7, 10.4, ZR + 0.6, ZR + 0.9, std('#9A8C7C')); tank.add(st); }); }
  const screenM = std('#9A8676', { roughness: 0.75 }); const tankScreen = new THREE.Group(); house.add(tankScreen);
  for (let x = 11.2; x <= 15.7; x += 0.5) tankScreen.add(boxAt(x - 0.1, x + 0.1, 6.5, 6.75, ZR + 0.6, ZR + 6.4, screenM));
  for (let y = 7.1; y <= 10.9; y += 0.55) { tankScreen.add(boxAt(11.0, 11.25, y - 0.1, y + 0.1, ZR + 0.6, ZR + 6.4, screenM)); tankScreen.add(boxAt(15.75, 16.0, y - 0.1, y + 0.1, ZR + 0.6, ZR + 6.4, screenM)); }
  tankScreen.add(boxAt(10.9, 16.1, 6.4, 11.2, ZR + 6.4, ZR + 6.65, screenM));
  const pipeM = std('#B8B2A8', { roughness: 0.5, emissive: redE.clone(), emissiveIntensity: 0 });
  // pipe paths on the face (plan x,z pairs at y = FY − 0.35); each pipe runs from the roof edge, across the face, down to the ground
  const PIPES = [[[16.6, ZR + 0.3], [12.8, ZR - 1.2], [12.8, ZF + 0.2], [16.8, ZF - 0.6], [16.8, 0.2]], [[11.2, ZR + 0.3], [11.2, ZF + 2.5], [14.2, ZF + 1.4], [14.2, 0.2]]];
  const SIDE = [[[9.7, ZR + 0.3], [9.7, 0.2]], [[9.35, ZR + 0.3], [9.35, 0.2]]];
  const pipeSegs = PIPES.map((path) => path.slice(1).map(() => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1, 10), pipeM); c.castShadow = true; house.add(c); return c; }));
  const UP = new THREE.Vector3(0, 1, 0);
  function setPipes(on, side, red) { pipeM.emissiveIntensity = 0.55 * red; PIPES.forEach((path, pi) => { const sp = SIDE[pi]; const n = path.length;
    const pts = path.map(([x, z], k) => { const tgtX = sp[0][0]; const tz = lerp(sp[0][1], sp[1][1], k / (n - 1)); const q = ease(side); return P(lerp(x, tgtX, q), lerp(FY - 0.35, FY - 0.45, q), lerp(z, tz, q)); });
    pipeSegs[pi].forEach((c, k) => { c.visible = on > 0.01; if (!c.visible) return; const a = pts[k], b = pts[k + 1]; const L = Math.max(0.01, a.distanceTo(b)); c.position.copy(a).add(b).multiplyScalar(0.5);
      c.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); c.scale.set(easeOut(on), L + 0.36, easeOut(on)); }); }); }
  const ductM = std('#D9C7AE', { roughness: 0.85 }); const duct = unitBox(ductM); house.add(duct);
  const meterM = std('#C9CDD2', { roughness: 0.5, emissive: redE.clone(), emissiveIntensity: 0 }); const meter = new THREE.Group(); house.add(meter);
  { const b = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.9, 0.6, 2, 0.08), meterM); b.castShadow = true; meter.add(b); const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 16), std('#33414F')); dial.rotation.x = Math.PI / 2; dial.position.z = 0.33; dial.position.y = 0.25; meter.add(dial); }
  // compound wall with gate openings + pillars; the right pillar has a recess for the meter
  const cwM = std('#E9DAC2', { roughness: 0.9 }); const compound = new THREE.Group(); house.add(compound);
  [[9, 10.6], [16.8, 17.6]].forEach(([a, b]) => compound.add(boxAt(a, b, 0.35, 1.1, 0, 4.8, cwM)));
  // right pillar (20.4..21.2) built around a recess (meter sits inside, front of recess at y 0.35)
  [[20.4, 20.6, 0, 4.8], [21.0, 21.2, 0, 4.8], [20.6, 21.0, 0, 1.6], [20.6, 21.0, 3.7, 4.8]].forEach(([a, b, c, d]) => compound.add(boxAt(a, b, 0.35, 1.1, c, d, cwM)));
  compound.add(boxAt(20.6, 21.0, 0.9, 1.1, 1.6, 3.7, std('#B9A88E')));   // recess back
  // pillar caps
  [[9, 10.6], [16.8, 17.6], [20.4, 21.2]].forEach(([a, b]) => compound.add(boxAt(a - 0.12, b + 0.12, 0.23, 1.22, 4.8, 5.1, slabM)));
  // the left neighbour gap wall stub + right stub (low)
  compound.add(boxAt(8.6, 9, 0.35, 5, 0, 4.2, cwM)); compound.add(boxAt(21.2, 21.4, 0.35, 5, 0, 4.2, cwM));

  // ---- gates: ornate mismatched (red tint) vs matched vertical slats in the tower colour
  const gateA = new THREE.Group(), gateB = new THREE.Group(); house.add(gateA, gateB);
  const gAm = std('#3E7A4F', { roughness: 0.5, metalness: 0.3, emissive: redE.clone(), emissiveIntensity: 0 });
  { [[10.6, 16.8], [17.6, 20.4]].forEach(([a, b]) => { gateA.add(boxAt(a + 0.1, b - 0.1, 0.62, 0.78, 0.4, 0.6, gAm)); gateA.add(boxAt(a + 0.1, b - 0.1, 0.62, 0.78, 3.6, 3.8, gAm)); gateA.add(boxAt(a + 0.1, b - 0.1, 0.62, 0.78, 2.0, 2.15, gAm));
      for (let x = a + 0.4; x < b - 0.2; x += 0.75) { gateA.add(boxAt(x - 0.05, x + 0.05, 0.64, 0.76, 0.4, 4.3, gAm)); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 8), gAm); tip.position.copy(P(x, 0.7, 4.5)); gateA.add(tip); }
      for (let x = a + 0.8; x < b - 0.5; x += 1.5) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 8, 20), gAm); r.position.copy(P(x + 0.37, 0.7, 2.85)); gateA.add(r); } }); }
  const gBm = std('#8E7E6E', { roughness: 0.6, metalness: 0.15 });
  { [[10.6, 16.8], [17.6, 20.4]].forEach(([a, b]) => { for (let x = a + 0.25; x < b - 0.1; x += 0.42) gateB.add(boxAt(x - 0.14, x + 0.14, 0.6, 0.8, 0.3, 4.2, gBm)); gateB.add(boxAt(a + 0.05, b - 0.05, 0.56, 0.84, 4.2, 4.42, gBm)); }); }
  // ---- car block in the parking bay (neutral)
  const car = new THREE.Group(); house.add(car);
  { const body = new THREE.Mesh(new RoundedBoxGeometry(5.6, 2.4, 13, 3, 0.6), std('#5F7B97', { roughness: 0.4, metalness: 0.3 })); body.position.copy(P(13.4, 12.5, ZG + 0.3 + 1.2)); body.castShadow = body.receiveShadow = true; car.add(body);
    const cab = new THREE.Mesh(new RoundedBoxGeometry(4.8, 1.9, 6.6, 3, 0.5), std('#3E4E60', { roughness: 0.2, metalness: 0.4 })); cab.position.copy(P(13.4, 13.4, ZG + 0.3 + 2.4 + 0.8)); cab.castShadow = true; car.add(cab);
    [[11, 8.3], [15.8, 8.3], [11, 16.7], [15.8, 16.7]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.6, 16), std('#2A2F36')); w.rotation.z = Math.PI / 2; w.position.copy(P(x, y, ZG + 0.9)); car.add(w); }); }

  // ---- busy material patches (thin decals, proud of the wall, behind windows)
  const PATCH = [['#6FA3B8', 9.03, 12.0, FY - 0.08, FY - 0.03, ZF + 0.85, ZR - 0.05], ['#D9A441', 9.03, 17.37, FY - 0.08, FY - 0.03, ZR + 0.65, ZR + 3.45], ['#7C9A5B', 12.0, 17.37, FY - 0.08, FY - 0.03, ZF + 0.85, ZF + 2.4],
    ['#A85A8A', 9.03, 17.37, FY - 0.08, FY - 0.03, ZF + 0.03, ZF + 0.77], ['#B79A7C', 17.43, 20.97, SY - 0.08, SY - 0.03, ZF + 0.05, ZF + 2.4], ['#C46B4A', 17.43, 20.97, SY - 0.08, SY - 0.03, 20.6, 22.3]];
  const patchMs = PATCH.map(([c]) => decal(std(c, { roughness: 0.85, emissive: redE.clone(), emissiveIntensity: 0 })));
  const patches = PATCH.map(([c, a, b, y0, y1, z0, z1], i) => { const me = boxAt(a, b, y0, y1, z0, z1, patchMs[i]); house.add(me); me.visible = false; return me; });
  // tiny busy tiles over the first-floor wall
  const tileTex = canvasTex(512, 512, (x, w, h) => { const r = rng(9); x.fillStyle = '#F4EEE4'; x.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 32) for (let i = 0; i < w; i += 32) { x.fillStyle = ['#B5684A', '#5F7E92', '#E9E0D0', '#3F5A6A', '#D9A441', '#8C6A48'][Math.floor(r() * 6)]; x.fillRect(i + 2, j + 2, 28, 28); } });
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping; tileTex.repeat.set(1.1, 0.75);
  const tileM = decal(std('#FFFFFF', { map: tileTex, roughness: 0.7, emissive: redE.clone(), emissiveIntensity: 0 })); const tilesMesh = boxAt(9.03, 17.37, FY - 0.07, FY - 0.02, ZR + 0.65, ZR + 6.2, tileM); house.add(tilesMesh);   // over the raised parapet face (the largest plain surface)
  // ---- plinth band (harder, darker finish on the lower wall near the road) + road dirt + splash
  const plM = decal(std('#554B45', { roughness: 0.6 })); const plinthG = new THREE.Group(); house.add(plinthG);
  [[9, 10.6, 0.29, 0.35, 0, 2.3], [16.8, 17.6, 0.29, 0.35, 0, 2.3], [20.4, 21.2, 0.29, 0.35, 0, 1.55], [8.6, 9, 0.29, 0.35, 0, 2.3], [9, 9.7, FY - 0.1, FY, ZG, ZG + 2.4], [17.4, 18, FY - 0.1, FY, ZG, ZG + 2.4], [20.4, 21, FY - 0.1, FY, ZG, ZG + 2.4], [9, 21, FY - 0.14, FY - 0.0, 0, ZG]]
    .forEach(([a, b, c, d, e, f]) => plinthG.add(boxAt(a, b, c - 0.04, d - 0.0, e, f, plM)));
  const dirtTex = canvasTex(256, 128, (x, w, h) => { const r = rng(14); x.clearRect(0, 0, w, h); for (let k = 0; k < 70; k++) { const cx = r() * w, len = h * (0.2 + r() * 0.8), wd = 2 + r() * 8; const g = x.createLinearGradient(0, h, 0, h - len);
      g.addColorStop(0, 'rgba(92,70,50,0.95)'); g.addColorStop(1, 'rgba(92,70,50,0)'); x.fillStyle = g; x.fillRect(cx, h - len, wd, len); }
    for (let k = 0; k < 60; k++) { x.fillStyle = 'rgba(80,60,42,0.8)'; x.beginPath(); x.arc(r() * w, h - r() * h * 0.6, 1 + r() * 3, 0, 7); x.fill(); } });
  const dirtM = decal(new THREE.MeshBasicMaterial({ map: dirtTex, transparent: true, opacity: 0, depthWrite: false }), -4);
  const dirtG = new THREE.Group(); house.add(dirtG);
  [[9.8, 0.25, 1.6, 2.4], [17.2, 0.25, 0.8, 2.4], [20.8, 0.25, 0.8, 2.0], [9.35, FY - 0.15, 0.7, 2.6], [17.7, FY - 0.15, 0.6, 2.6], [20.7, FY - 0.15, 0.6, 2.6]].forEach(([cx, y, w, h]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), dirtM); m.position.copy(P(cx, y, (cx > 9.5 && y < 1 ? 0 : ZG) + h / 2)); m.renderOrder = 2; dirtG.add(m); });
  const splM = new THREE.MeshBasicMaterial({ color: '#CFE3EE', transparent: true, opacity: 0.85, toneMapped: false, depthWrite: false }); const NS = 50;
  const splash = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 5), splM, NS); splash.frustumCulled = false; house.add(splash); splash.visible = false;
  const sseed = (() => { const r = rng(31); return Array.from({ length: NS }, () => [r(), r(), r()]); })();

  // ---- glows: orange vertical outline on the stair tower, teal horizontal bar at the parapet line, the "real front" outline, teal fix glow
  const glowV = outline(house, 17.4, 21, 0.2, ZST + 0.4, SY - 0.3, '#EF4B06', 0.36);
  const hM = glowM('#2BB3A8', 0.9); const glowHbar = unitBox(hM); glowHbar.castShadow = glowHbar.receiveShadow = false; glowHbar.renderOrder = 4; house.add(glowHbar);
  const realFront = outline(house, 9, 21, ZF, ZR + 3.6, FY - 2.2, '#EF4B06', 0.3);
  const fixM = glowM('#2BB3A8', 0.5); const fixG = new THREE.Group(); house.add(fixG); fixG.renderOrder = 4;

  // ---- sun: a dashed arc over the tile, a glowing sun, rays to the first-floor window (blocked at the fins / screen plane)
  const sunG = new THREE.Group(); root.add(sunG); sunG.visible = false; resets.push(() => (sunG.visible = false));
  const ARC_C = P(15, -8, 14), ARC_R = 34, ARC_H = 0.95;
  const arcPts = []; for (let i = 0; i <= 80; i++) { const a = Math.PI * i / 80; arcPts.push(new THREE.Vector3(ARC_C.x + Math.cos(a) * ARC_R, ARC_C.y + Math.sin(a) * ARC_R * ARC_H, ARC_C.z)); }
  const arcLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), new THREE.LineDashedMaterial({ color: '#FFD08A', dashSize: 1.2, gapSize: 0.8, transparent: true, opacity: 0.8 })); arcLine.computeLineDistances(); sunG.add(arcLine);
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), new THREE.MeshBasicMaterial({ color: '#FFC34D', toneMapped: false, transparent: true })); sunG.add(sunBall);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), new THREE.MeshBasicMaterial({ color: '#FF9A3C', toneMapped: false, transparent: true, opacity: 0.25, depthWrite: false })); sunG.add(halo);
  const rayM = new THREE.MeshBasicMaterial({ color: '#FF7A2E', toneMapped: false, transparent: true, opacity: 0.9, depthWrite: false });
  const NR = 7; const rays = Array.from({ length: NR }, () => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 8), rayM); c.renderOrder = 3; sunG.add(c); return c; });
  const hitM = new THREE.MeshBasicMaterial({ color: '#FFB347', toneMapped: false, transparent: true, opacity: 0.8, depthWrite: false });
  const hits = Array.from({ length: NR }, () => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), hitM); s.renderOrder = 3; sunG.add(s); return s; });
  const RAYT = Array.from({ length: NR }, (_, i) => [10.9 + (i % 4) * 1.55, 14.6 + Math.floor(i / 4) * 2.4 + (i % 2) * 0.9]);
  const sun = { arcLine, ball: sunBall,
    /** u: 0 = east horizon (left), 0.5 = overhead, 1 = west horizon (right); a: alpha; rayA: ray alpha; block 0..1 (rays stop at the plane y = blockY) */
    set(a, u, rayA = 1, block = 0, col = '#FF7A2E', blockY = 2.3, tgt = null) { sunG.visible = a > 0.01; if (!sunG.visible) return; arcLine.material.opacity = 0.8 * a; sunBall.material.opacity = a; halo.material.opacity = 0.25 * a;
      const ang = Math.PI * (1 - u); const sp = new THREE.Vector3(ARC_C.x + Math.cos(ang) * ARC_R, ARC_C.y + Math.sin(ang) * ARC_R * ARC_H, ARC_C.z); sunBall.position.copy(sp); halo.position.copy(sp);
      rayM.color.set(col); rayM.opacity = 0.9 * rayA * a; hitM.opacity = 0.8 * rayA * a * (1 - block);
      rays.forEach((r, i) => { const [tx, tz] = (tgt || RAYT)[i % (tgt || RAYT).length]; const end = P(tx, FY - 0.2, tz); const dir = end.clone().sub(sp).normalize();
        // the plane y = blockY (plan) is world z = −blockY; distance along the ray from the sun
        const tPlane = (-blockY - sp.z) / dir.z; const full = end.distanceTo(sp); const stop = Math.min(full, lerp(full, tPlane, ease(block)));
        const st = sp.clone().addScaledVector(dir, Math.max(2.5, stop - 26)); const en = sp.clone().addScaledVector(dir, stop);
        r.visible = rayA > 0.01; const L = Math.max(0.01, st.distanceTo(en)); r.position.copy(st).add(en).multiplyScalar(0.5); r.quaternion.setFromUnitVectors(UP, dir); r.scale.set(1, L, 1);
        hits[i].visible = rayA > 0.01 && block < 0.9; hits[i].position.copy(en); hits[i].scale.setScalar(0.8 + 0.4 * Math.sin(i * 1.7 + u * 20) ** 2); }); } };

  // ---- 3D boards on the front strip (road side of the tile)
  const title = (x, s, w, y, col = '#0E2440', size = 54) => { x.fillStyle = col; x.font = `800 ${size}px Inter`; x.letterSpacing = '8px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, w / 2, y); x.letterSpacing = '0px'; };
  const BX = 4.6, BY = -1.4;
  const miniFront = (x, cx, cy, s, neat) => { x.save(); x.translate(cx, cy); x.scale(s, s);
    x.fillStyle = '#B9BEC6'; x.fillRect(-190, -40, 70, 300); x.fillRect(120, -10, 70, 270);   // neighbours
    x.fillStyle = '#F1E4CF'; x.fillRect(-115, 40, 165, 220); x.fillStyle = neat ? '#8E7E6E' : '#F1E4CF'; x.fillRect(50, 10, 65, 250); x.strokeStyle = '#0E2440'; x.lineWidth = 4; x.strokeRect(-115, 40, 165, 220); x.strokeRect(50, 10, 65, 250);
    if (neat) { x.fillStyle = '#5E7A8E'; x.fillRect(-95, 80, 120, 75); x.fillRect(65, 80, 35, 75); x.fillStyle = '#2BB3A8'; x.fillRect(-115, 15, 165, 25); x.fillRect(-115, 40, 14, 220); x.fillRect(92, 205, 20, 22); }
    else { x.fillStyle = '#5E7A8E'; [[-100, 90, 30, 30], [-50, 110, 25, 45], [0, 80, 35, 25], [70, 120, 22, 22]].forEach(([a, b, c, d]) => x.fillRect(a, b, c, d)); x.fillStyle = '#3B4652'; x.fillRect(-50, 0, 50, 42);
      x.strokeStyle = '#D93A2B'; x.lineWidth = 7; x.beginPath(); x.moveTo(30, 40); x.lineTo(-20, 70); x.lineTo(-20, 170); x.lineTo(40, 200); x.lineTo(40, 260); x.stroke(); x.fillStyle = '#D93A2B'; x.fillRect(-90, 190, 26, 30);
      x.strokeStyle = '#D93A2B'; x.lineWidth = 6; [[-60, 230], [10, 150]].forEach(([a, b]) => { x.beginPath(); x.moveTo(a - 22, b - 22); x.lineTo(a + 22, b + 22); x.moveTo(a + 22, b - 22); x.lineTo(a - 22, b + 22); x.stroke(); }); }
    x.restore(); };
  const flipBoard = mkBoard(root, { x: 26.0, y: -1.5, w: 7.2, h: 5.6, z0: 1.0, rot: 0.3, draw(x, w, h) { title(x, 'PLANNED WITH THE HOUSE', w, 66, '#1FA39A', 46); miniFront(x, w / 2, 150, 1.45, true); },
    back(x, w, h) { title(x, 'ADDED LATER', w, 66, '#D93A2B', 54); miniFront(x, w / 2, 150, 1.45, false); } });
  const ITEMS = ['fewer pieces', 'one vertical, one horizontal', 'line up windows', 'hide the tank and pipes', 'shade the hot side', 'plinth band'];
  const checkBoard = mkBoard(root, { x: BX, y: BY, w: 11, h: 8.4, rot: 0.38, draw(x, w, h, s) { const n = +s; title(x, 'SMALL FRONT CHECKLIST', w, 66, '#0E2440', 42);
    ITEMS.forEach((it, i) => { const y = 160 + i * 104; x.strokeStyle = '#0E2440'; x.lineWidth = 6; x.strokeRect(110, y - 32, 64, 64);
      if (i < n) { x.strokeStyle = '#EF4B06'; x.lineWidth = 11; x.lineCap = 'round'; x.beginPath(); x.moveTo(122, y); x.lineTo(141, y + 20); x.lineTo(170, y - 24); x.stroke(); }
      x.fillStyle = i < n ? '#0E2440' : '#8A96A6'; x.font = '700 60px Cormorant'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(it, 215, y + 4); }); } });
  const boards = { flip: flipBoard, check: checkBoard }; Object.values(boards).forEach((b) => resets.push(() => (b.g.visible = false)));

  // ---- priority stacks: four 3D stacks on the front strip with a label slab on top (orange number + word); the 4th is faded
  const STK = [['PROTECT', ['#1FA39A', '#2A8C86', '#3BA59C', '#5FB8AE'], 4], ['ONE FEATURE', ['#E2CFB2'], 1], ['HIDE CLUTTER', ['#9A8676', '#B0A090', '#8E7E6E'], 3], ['DECORATION', ['#C9B79C'], 1]];
  const stacks = STK.map(([word, cols, n], i) => { const g = new THREE.Group(); const x = 2.9 + i * 5.7, y = -1.7; g.position.copy(P(x, y, 0)); g.rotation.y = 0.3; root.add(g); g.visible = false; resets.push(() => (g.visible = false));
    const fade = i === 3; const blocks = Array.from({ length: n }, (_, k) => { const m = std(cols[k % cols.length], { roughness: 0.7, transparent: fade, opacity: fade ? 0.45 : 1 }); const b = new THREE.Mesh(new RoundedBoxGeometry(4.0, 1.1, 2.2, 2, 0.15), m); b.position.y = 0.55 + k * 1.2; b.castShadow = !fade; b.receiveShadow = true; g.add(b); return b; });
    const tex = canvasTex(512, 320, (x, w, h) => { x.fillStyle = '#F6EEDF'; x.fillRect(0, 0, w, h); x.fillStyle = fade ? '#B7AFA4' : '#EF4B06'; x.beginPath(); x.arc(92, 112, 76, 0, 7); x.fill();
      x.fillStyle = '#fff'; x.font = '800 104px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 92, 118);
      x.fillStyle = fade ? '#8A96A6' : '#0E2440'; x.textAlign = 'left'; const ws = word.split(' '); x.font = '800 64px Inter';
      if (ws.length > 1) { x.fillText(ws[0], 190, 84); x.fillText(ws[1], 190, 154); } else { x.font = `800 ${word.length > 8 ? 52 : 64}px Inter`; x.fillText(word, 190, 118); }
      x.fillStyle = fade ? '#C9C2B8' : '#EF4B06'; x.fillRect(40, 236, w - 80, 10); });
    const lab = new THREE.Group(); g.add(lab); const slab = new THREE.Mesh(new RoundedBoxGeometry(5.0, 3.1, 0.3, 2, 0.1), std('#1B2B44', { roughness: 0.5 })); slab.castShadow = true; lab.add(slab);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.875), decal(new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: fade, opacity: fade ? 0.6 : 1 }))); face.position.z = 0.17; lab.add(face);
    return { g, blocks, lab, n, top: (p) => P(x, y, 0.2 + n * 1.2 + 2.2), set(p) { g.visible = p > 0.005; if (!g.visible) return; blocks.forEach((b, k) => { const q = easeOut(stag(p, k, n + 1, 0.6)); b.visible = q > 0.01; b.scale.set(1, Math.max(S0, q), 1); b.position.y = (0.55 + k * 1.2) * q + 3 * (1 - q); });
      const q = easeOut(stag(p, n, n + 1, 0.6)); lab.visible = q > 0.01; lab.position.y = n * 1.2 + 1.95; lab.scale.setScalar(Math.max(S0, q)); } }; });

  // ---- master front setter (pure)
  const front = {
    set(o) { const s = Object.assign({}, CALM, o);
      // neighbours + house growth
      nbL.visible = nbR.visible = s.nb > 0.005; nbL.scale.set(1, Math.max(S0, easeOut(s.nb)), 1); nbR.scale.set(1, Math.max(S0, easeOut(stag(s.nb, 1, 2, 0.3))), 1);
      house.visible = s.grow > 0.005; house.scale.set(1, Math.max(S0, easeOut(s.grow)), 1);
      // tower accent + grooves
      stairM.color.copy(ACC0).lerp(ACC1, ease(s.accent)); grooveM.opacity = 0.9 * ease(s.accent); grooves.visible = s.accent > 0.02;
      // parapet: normal top ZR+3.5, raised top ZR+7.0; coping band projects at its top
      const pTop = lerp(ZR + 3.5, ZR + 7.0, ease(s.parapet)); fitBox(par, 9, 17.4, FY, FY + 0.6, ZR + 0.6, pTop);
      band.visible = s.band > 0.01; if (band.visible) fitBox(band, 8.8, lerp(9, 17.6, ease(s.band)), FY - lerp(0.05, 1.3, ease(s.band)), FY + 0.8, pTop - 0.75, pTop + 0.05);
      glowHbar.visible = s.glowH > 0.01; if (glowHbar.visible) { hM.opacity = 0.9 * s.glowH; fitBox(glowHbar, 8.6, lerp(8.6, 17.8, easeOut(s.glowHgrow)), FY - 1.7, FY - 1.4, pTop - 0.2, pTop + 0.35); }
      glowV.set(s.glowV, s.glowVgrow); realFront.set(s.realFront, 1);
      // windows, frame, reveal
      setWins(s.win, s.fewer, s.reveal);
      frameG.visible = s.frame > 0.01; frameG.scale.set(1, 1, Math.max(S0, easeOut(s.frame)));
      // entrance recess
      const dy = lerp(FY + 0.14, 7.45, ease(s.entry)); fitBox(door, 18.02, 20.38, dy, dy + 0.15, ZG, 9.18); fitBox(doorLine, 19.17, 19.23, dy - 0.04, dy, ZG + 0.1, 9.1);
      canopy.visible = s.entry > 0.5;
      // sunshade over the stair window
      shadeG.visible = s.shade > 0.01; shadeG.scale.set(1, 1, Math.max(S0, easeOut(s.shade))); shadeFlat.visible = s.slope < 0.5; slopeG.visible = s.slope >= 0.5; dripM.emissiveIntensity = 0.3 + 0.5 * clamp(s.fixGlow);
      // fins + slats
      finG.visible = s.fins > 0.01; fins.forEach((f, i) => { const q = easeOut(stag(s.fins, i, 4, 0.5)); f.scale.set(1, Math.max(S0, q), 1); f.position.y = (13.4 + 20.3) / 2 - (1 - q) * 3.4; });
      slatG.visible = s.slats > 0.01; slats.forEach((sl, i) => { const q = easeOut(stag(s.slats, i, slats.length, 0.6)); sl.visible = q > 0.01; sl.scale.set(1, Math.max(S0, q), 1); });
      // clutter
      const red = s.red; tankM.emissiveIntensity = 0.5 * red; meterM.emissiveIntensity = 0.55 * red; gAm.emissiveIntensity = 0.35 * red * (1 - s.gateStyle);
      tank.visible = s.tank > 0.01; tank.scale.setScalar(Math.max(S0, easeOut(s.tank)));
      tankScreen.visible = s.screen > 0.01; tankScreen.scale.set(1, Math.max(S0, easeOut(s.screen)), 1);
      setPipes(s.pipes, s.pipesSide, red);
      duct.visible = s.duct > 0.01; if (duct.visible) fitBox(duct, 8.95, 10.05, FY - 1.0, FY - 0.02, 0.1, lerp(0.1, ZR + 0.4, easeOut(s.duct)));
      meter.visible = s.meterOn > 0.01; { const a = P(15.6, FY - 0.32, 6.2), b = P(20.8, 0.62, 2.6); const q = ease(s.meter); meter.position.lerpVectors(a, b, q); meter.position.y += Math.sin(Math.PI * q) * 3; meter.scale.setScalar(Math.max(S0, easeOut(s.meterOn)) * lerp(1, 0.62, q)); meter.rotation.y = 0; }
      // patches (busy materials) + tiles
      patches.forEach((m, i) => { const q = easeOut(stag(s.patches, i, patches.length, 0.5)); m.visible = q > 0.01; m.scale.set(1, Math.max(S0, q), 1); patchMs[i].emissiveIntensity = 0.45 * s.patchRed; });
      tilesMesh.visible = s.tiles > 0.01; tilesMesh.scale.set(Math.max(S0, easeOut(s.tiles)), 1, 1); tileM.emissiveIntensity = 0.4 * s.tilesRed;
      // plinth band + dirt
      plinthG.visible = s.plinth > 0.01; plinthG.children.forEach((c) => c.scale.set(Math.max(S0, easeOut(s.plinth)), 1, 1)); dirtG.visible = s.dirt > 0.01; dirtM.opacity = 0.95 * clamp(s.dirt);
      // gates + car
      gateA.visible = s.gate > 0.01 && s.gateStyle < 0.5; gateB.visible = s.gate > 0.01 && s.gateStyle >= 0.5; [gateA, gateB].forEach((g) => g.scale.set(1, Math.max(S0, easeOut(s.gate)), 1));
      car.visible = s.car > 0.01; car.position.copy(P(0, -14 * (1 - easeOut(s.car)), 0));
    },
    splash(t, a) { splash.visible = a > 0.01; if (!splash.visible) return; splM.opacity = 0.85 * a; const ob = new THREE.Object3D();
      sseed.forEach(([u, v, ph], i) => { const k = (t * 1.6 + ph) % 1; const x = 9.2 + u * 11.8, onTower = v > 0.55; const y = onTower ? FY - 0.4 - k * 0.6 : 0.1 - k * 0.8; const z = (onTower ? ZG : 0) + Math.sin(Math.PI * k) * (0.8 + v * 1.4);
        ob.position.copy(P(x, y, z)); ob.scale.setScalar(1 - k * 0.5); ob.updateMatrix(); splash.setMatrixAt(i, ob.matrix); }); splash.instanceMatrix.needsUpdate = true; },
    air(t, a) { airs.forEach((ar, i) => { const u = (t * 0.5 + i * 0.25) % 1; ar.visible = a > 0.01; ar.position.copy(P(11.2 + i * 1.4, 1.2 + u * 5.5, 15 + (i % 2) * 2.6)); ar.userData.m.opacity = a * Math.sin(Math.PI * u); }); },
  };

  // ---- camera presets (framework key format; plan-feet focus)
  const cams = {
    wide: { s: 25.5, yaw: -0.3, pitch: 1.13, tx: 1170, ty: 580, fx: 15, fy: 6, fz: 14 },
    front: { s: 26, yaw: -0.2, pitch: 1.2, tx: 1180, ty: 560, fx: 15, fy: 5, fz: 14.5 },
    roof: { s: 40, yaw: -0.3, pitch: 1.2, tx: 1180, ty: 560, fx: 13.5, fy: 7, fz: 24 },
    gate: { s: 40, yaw: -0.34, pitch: 1.12, tx: 1180, ty: 560, fx: 15.5, fy: 2, fz: 4 },
    entry: { s: 42, yaw: -0.16, pitch: 1.26, tx: 1180, ty: 600, fx: 18.6, fy: 5, fz: 6 },
    ffwin: { s: 40, yaw: -0.3, pitch: 1.14, tx: 1180, ty: 560, fx: 13.3, fy: 4, fz: 17 },
    stairwin: { s: 42, yaw: -0.52, pitch: 1.12, tx: 1180, ty: 560, fx: 19.2, fy: 4, fz: 17.5 },
    sun: { s: 13.5, yaw: -0.22, pitch: 1.12, tx: 1150, ty: 620, fx: 15, fy: 10, fz: 18 },
    stacks: { s: 36, yaw: -0.2, pitch: 1.14, tx: 1180, ty: 640, fx: 12, fy: -1.7, fz: 3.6 },
    board: { s: 44, yaw: -0.4, pitch: 1.12, tx: 1250, ty: 540, fx: BX, fy: BY, fz: 5.6 },
    plinth: { s: 40, yaw: -0.4, pitch: 1.1, tx: 1180, ty: 600, fx: 15.5, fy: 2.5, fz: 3 },
  };
  const B = { root, house, plot, front, sun, boards, stacks, cams, FY, SY, ZG, ZF, ZR, ZST, BX, BY,
    reset() { resets.forEach((f) => f()); front.splash(0, 0); front.air(0, 0); } };
  B.reset(); front.set({});
  return B;
}
