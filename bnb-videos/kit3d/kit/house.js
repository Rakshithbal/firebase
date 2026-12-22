// BNB 3D kit · house builder. Builds a plot + one or more floors from a plan object and exposes animation handles.
// Plan format (feet): { plot:[w,d], foot:[x0,y0,x1,y1], wallH, rooms:[{n, r:[x0,y0,x1,y1], floor:'wood'|'tile'|'stone'|'concrete', color?, stairs?}],
//   walls:[[x0,y0,x1,y1, ownerRoom|-1]], doors:[[hx,hy,len,angle]], windows:[[x0,y0,x1,y1]], furniture:[{room, type, x, y, w?, d?, rot?}],
//   trees:[[x,y,r,h]], hedge:[[x0,y0,x1,y1]], storeys?: number }
// Every animatable part has a .set(p) where p is 0..1. The video's beat script decides when.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mat, fitMap, BRAND } from './core.js';
import { makeFurniture } from './furniture.js';

const easeOut = (x) => 1 - Math.pow(1 - x, 3);
const backOut = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const clamp = (x) => Math.max(0, Math.min(1, x));

export function buildHouse(plan, opt = {}) {
  const [PW, PD] = plan.plot; const cx = PW / 2, cy = PD / 2;
  const W = (x, y, z = 0) => new THREE.Vector3(x - cx, z, cy - y);
  const H = plan.wallH ?? 5.2, TH = plan.wallT ?? 0.55, storeyH = opt.storeyH ?? 10;
  const root = new THREE.Group(); const parts = { W, root, H, TH };

  // ---- plot slab with grass top, soil sides and a stone kerb
  const plot = new THREE.Group(); root.add(plot); parts.plot = plot;
  const soil = mat('base', { color: '#B49B7D', rough: 0.95 });
  const grass = fitMap(mat('grass'), PW, PD, 24);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(PW, 1.2, PD), [soil, soil, grass, soil, soil, soil]); slab.position.y = -0.6; slab.receiveShadow = slab.castShadow = true; plot.add(slab);
  const kerbM = mat('base', { color: '#E6DFD2', rough: 0.8 });
  [[cx, 0.2, PW, 0.4], [cx, PD - 0.2, PW, 0.4], [0.2, cy, 0.4, PD], [PW - 0.2, cy, 0.4, PD]].forEach(([x, y, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, d), kerbM); m.position.copy(W(x, y, 0.09)); m.receiveShadow = true; plot.add(m); });
  parts.slab = { set(p) { const s = Math.max(0.001, backOut(clamp(p))); plot.scale.set(1, s, 1); plot.visible = p > 0.01; } };

  // ---- one storey (ground floor = level 0). Upper storeys reuse the same plan unless plan.upper is given.
  function storey(level, P) {
    const g = new THREE.Group(); g.position.y = level * storeyH; root.add(g); const S = { group: g, rooms: [], walls: [], doors: [], windows: [], furniture: [] };
    if (level > 0) { const [x0, y0, x1, y1] = P.foot || plan.foot; const sl = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 + TH, 0.5, y1 - y0 + TH), fitMap(mat('concrete'), x1 - x0, y1 - y0, 10));
      sl.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, -0.25)); sl.castShadow = sl.receiveShadow = true; g.add(sl); S.slab = sl; }
    // floors
    P.rooms.forEach((r, i) => { const [x0, y0, x1, y1] = r.r, w = x1 - x0, d = y1 - y0;
      const kind = r.floor || (r.stairs ? 'stone' : 'wood');
      const m = kind === 'stone' ? mat('base', { color: '#CFCAC2', rough: 0.7 }) : fitMap(mat(kind, { color: r.color, seed: 3 + i }), w, d);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), m); mesh.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, 0.06)); mesh.receiveShadow = true; g.add(mesh);
      const room = { mesh, r, i, set(p) { mesh.visible = p > 0.01; mesh.position.y = 0.06 + (1 - easeOut(clamp(p))) * 3; if (room.stairs) { room.stairs.visible = mesh.visible; room.stairs.position.y = mesh.position.y - 0.06; } } };
      if (r.stairs) { const st = new THREE.Group(); const n = 8, vertical = d >= w; for (let k = 0; k < n; k++) {
          const tread = new THREE.Mesh(new THREE.BoxGeometry(vertical ? w - 1.6 : 1, 0.4 * (k + 1), vertical ? 1 : d - 1.6), mat('base', { color: k % 2 ? '#C9C5BD' : '#BDB8AF', rough: 0.7 }));
          tread.position.copy(vertical ? W((x0 + x1) / 2, y0 + 1.5 + k, 0.2 * (k + 1)) : W(x0 + 1.5 + k, (y0 + y1) / 2, 0.2 * (k + 1))); tread.castShadow = tread.receiveShadow = true; st.add(tread); }
        // handrail
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, vertical ? n + 0.5 : 0.12), mat('metal')); rail.position.copy(W(vertical ? x0 + 0.6 : 0, (vertical ? y0 + 1 + n / 2 : 0), 0)); if (vertical) { rail.position.y = 2.6 + 1.6; rail.rotation.x = -Math.atan2(0.4 * n, n); st.add(rail); }
        g.add(st); room.stairs = st; room.hi = (on) => st.children.forEach((c) => { if (c.material.emissive) { c.material = c.material.clone(); c.material.emissive = new THREE.Color(BRAND.orange); c.material.emissiveIntensity = on; } }); }
      S.rooms.push(room); });
    // walls: plaster body + skirting + dark cap; the cap can glow orange
    const wallM = mat('plaster'), capM = mat('base', { color: '#4A4540', rough: 0.6, extra: { emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0 } }), skirtM = mat('base', { color: '#D8D0C2', rough: 0.6 });
    S.capMaterial = capM;
    (P.walls).forEach(([x0, y0, x1, y1, own]) => { const len = Math.hypot(x1 - x0, y1 - y0) + TH, wg = new THREE.Group();
      const body = new THREE.Mesh(new RoundedBoxGeometry(len, 1, TH, 2, 0.06), wallM); body.position.y = 0.5; body.castShadow = body.receiveShadow = true;
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(len - 0.05, 0.35, TH + 0.06), skirtM); skirt.position.y = 0.175; skirt.receiveShadow = true;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.01, 0.12, TH + 0.01), capM); cap.castShadow = true;
      wg.add(body, skirt, cap); wg.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2)); wg.rotation.y = Math.atan2(y1 - y0, x1 - x0); g.add(wg);
      S.walls.push({ g: wg, own, set(p) { const h = Math.max(0.001, H * easeOut(clamp(p))); wg.visible = p > 0.01; body.scale.y = h; body.position.y = h / 2; cap.position.y = h + 0.06; skirt.visible = h > 0.4; } }); });
    // windows with frame, mullion and sill
    const glassM = mat('glass'), frameM = mat('base', { color: '#3D3A36', rough: 0.45 }), sillM = mat('base', { color: '#E9E2D6', rough: 0.6 });
    S.glassMaterial = glassM;
    (P.windows || []).forEach(([x0, y0, x1, y1]) => { const len = Math.hypot(x1 - x0, y1 - y0), wg = new THREE.Group();
      const glass = new THREE.Mesh(new THREE.BoxGeometry(len, 2.6, TH + 0.06), glassM); glass.position.y = 3.1;
      const fb = new THREE.Mesh(new THREE.BoxGeometry(len + 0.25, 0.16, TH + 0.12), frameM); fb.position.y = 1.78; const ft = fb.clone(); ft.position.y = 4.42;
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, TH + 0.1), frameM); mul.position.y = 3.1;
      const sill = new THREE.Mesh(new THREE.BoxGeometry(len + 0.6, 0.12, TH + 0.6), sillM); sill.position.y = 1.64; sill.castShadow = true;
      wg.add(glass, fb, ft, mul, sill); wg.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2)); wg.rotation.y = Math.atan2(y1 - y0, x1 - x0); g.add(wg);
      S.windows.push({ g: wg, set(p) { const e = easeOut(clamp(p)); wg.visible = p > 0.01; wg.scale.set(1, Math.max(0.001, e), 1); } }); });
    // doors on hinges, with frame and handle
    const doorM = mat('accent');
    S.doorMaterial = doorM;
    (P.doors || []).forEach(([hx, hy, len, a0]) => { const pv = new THREE.Group(), leaf = new THREE.Mesh(new RoundedBoxGeometry(len, 4.6, 0.15, 2, 0.04), doorM); leaf.position.set(len / 2, 2.3, 0); leaf.castShadow = true;
      const handle = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat('metal', { color: '#C9B48A' })); handle.position.set(len - 0.35, 2.4, 0.15); pv.add(leaf, handle);
      pv.position.copy(W(hx, hy)); g.add(pv); S.doors.push({ pv, a0, set(p) { const e = easeOut(clamp(p)); pv.visible = p > 0.01; pv.rotation.y = a0 + Math.PI / 2 * 0.75 * e; } }); });
    // furniture
    (P.furniture || []).forEach((f) => { const obj = makeFurniture(f); if (!obj) return; obj.position.copy(W(f.x, f.y)); obj.rotation.y = (f.rot || 0) * Math.PI / 180; g.add(obj);
      S.furniture.push({ obj, room: f.room, set(p) { obj.visible = p > 0.01; obj.scale.setScalar(Math.max(0.001, backOut(clamp(p)))); } }); });
    return S;
  }
  parts.storeys = [storey(0, plan)];
  for (let k = 1; k < (plan.storeys || 1); k++) parts.storeys.push(storey(k, plan.upper && plan.upper[k - 1] ? plan.upper[k - 1] : plan));
  parts.ground = parts.storeys[0];

  // ---- landscape
  const leafM = ['#6F9150', '#7E9E5A', '#5F8244'].map((c) => mat('base', { color: c, rough: 0.9, extra: { flatShading: true } })), trunkM = mat('base', { color: '#6B5340', rough: 0.9 });
  function tree(x, y, r, h, k = 0) { const g = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.12, h, 8), trunkM); tr.position.y = h / 2; tr.castShadow = true; g.add(tr);
    [[0, 0, 0, 1], [-0.5, -0.2, 0.2, 0.72], [0.5, -0.15, -0.1, 0.75], [0.05, 0.35, -0.4, 0.7], [0, 0.55, 0.2, 0.6]].forEach(([dx, dy, dz, s], i) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), leafM[(i + k) % 3]); m.position.set(dx * r, h + r * 0.5 + dy * r, dz * r); m.castShadow = m.receiveShadow = true; g.add(m); });
    g.position.copy(W(x, y)); root.add(g); return { g, set(p) { const a = backOut(clamp(p)); g.visible = p > 0.01; g.scale.setScalar(Math.max(0.001, a)); } }; }
  parts.trees = (plan.trees || []).map(([x, y, r, h], i) => tree(x, y, r, h, i));
  parts.hedge = []; (plan.hedge || []).forEach(([x0, y0, x1, y1]) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.85)); for (let k = 0; k < n; k++) parts.hedge.push(tree(x0 + (x1 - x0) * k / (n - 1), y0 + (y1 - y0) * k / (n - 1), 0.5, 0.15, k)); });
  parts.tree = tree;

  // ---- helpers for common beats
  parts.buildIn = (t, beats) => { // beats: {slab:[a,b], shell:[a,b], rooms:[t0..], door:[a,b], window:[a,b], landscape:[a,b]}
    const pg = (a, b) => clamp((t - a) / (b - a));
    if (beats.slab) parts.slab.set(pg(...beats.slab));
    parts.storeys.forEach((S, k) => { const off = (beats.storeyDelay || 0) * k;
      S.rooms.forEach((r, i) => r.set(beats.rooms ? pg(beats.rooms[i] + off - 0.05, beats.rooms[i] + off + 0.3) : 1));
      S.walls.forEach((w) => w.set(w.own < 0 ? (beats.shell ? pg(beats.shell[0] + off, beats.shell[1] + off) : 1) : (beats.rooms ? pg(beats.rooms[w.own] + off, beats.rooms[w.own] + off + 0.55) : 1)));
      S.furniture.forEach((f) => f.set(beats.rooms ? pg(beats.rooms[f.room] + off + 0.15, beats.rooms[f.room] + off + 0.55) : 1));
      S.doors.forEach((d, i) => d.set(beats.door ? pg(beats.door[0] + off + i * 0.05, beats.door[1] + off + i * 0.05) : 1));
      S.windows.forEach((w, i) => w.set(beats.window ? pg(beats.window[0] + off + i * 0.04, beats.window[1] + off + i * 0.04) : 1));
      if (S.slab) S.slab.visible = !beats.rooms || t > beats.rooms[0] + off - 0.2; });
    const L = beats.landscape || [0.4, 1.4]; parts.trees.forEach((tr, i) => tr.set(pg(L[0] + i * 0.12, L[1] + i * 0.12))); parts.hedge.forEach((h, i) => h.set(pg(L[0] + 0.5 + i * 0.04, L[1] + 0.5 + i * 0.04)));
  };
  parts.glowWalls = (v) => parts.storeys.forEach((S) => (S.capMaterial.emissiveIntensity = v));
  parts.glowWindows = (v) => parts.storeys.forEach((S) => { S.glassMaterial.emissive = new THREE.Color(BRAND.orange); S.glassMaterial.emissiveIntensity = v; });
  parts.roomCentre = (i, z = 0, level = 0) => { const [x0, y0, x1, y1] = parts.storeys[level].rooms[i].r.r; return W((x0 + x1) / 2, (y0 + y1) / 2, z + level * storeyH); };
  return parts;
}

// ---- overlays drawn in 3D: setback strips, translucent highlight boxes, arrows, ghost storeys, columns
export function overlays(parts) {
  const { W, root } = parts; const o = {};
  o.zone = (x0, y0, x1, y1, color = BRAND.orange, z = 0.08) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.04, y1 - y0), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, roughness: 0.8, emissive: new THREE.Color(color), emissiveIntensity: 0.15 }));
    m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.visible = false; root.add(m); return { m, set(p, op = 0.55) { m.visible = p > 0.01; m.material.opacity = op * clamp(p); } }; };
  o.block = (x0, y0, x1, y1, h, color = BRAND.orange) => { const m = new THREE.Mesh(new RoundedBoxGeometry(x1 - x0, h, y1 - y0, 2, 0.08), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.85, roughness: 0.6 }));
    m.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, h / 2)); m.castShadow = true; m.visible = false; root.add(m); return { m, set(p) { m.visible = p > 0.01; m.scale.set(1, Math.max(0.001, backOut(clamp(p))), 1); m.position.y = h * m.scale.y / 2; } }; };
  o.columns = (pts, h, r = 0.45, color = BRAND.orange) => { const g = new THREE.Group(); pts.forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(r * 2, 1, r * 2), new THREE.MeshStandardMaterial({ color, roughness: 0.5 })); c.position.copy(W(x, y, 0.5)); c.castShadow = true; g.add(c); });
    g.visible = false; root.add(g); return { g, set(p) { g.visible = p > 0.01; const s = Math.max(0.001, h * easeOut(clamp(p))); g.children.forEach((c) => { c.scale.y = s; c.position.y = s / 2; }); } }; };
  o.ghostStorey = (foot, y, color = '#FFFFFF') => { const [x0, y0, x1, y1] = foot, g = new THREE.Group(); const slab = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.4, y1 - y0), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.4, roughness: 0.7 }));
    slab.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, y)); const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(x1 - x0, 5, y1 - y0)), new THREE.LineDashedMaterial({ color: '#2B2A28', dashSize: 0.8, gapSize: 0.6, transparent: true, opacity: 0.6 }));
    edges.computeLineDistances(); edges.position.copy(W((x0 + x1) / 2, (y0 + y1) / 2, y + 2.7)); g.add(slab, edges); g.visible = false; root.add(g);
    return { g, slab, edges, set(p, red = 0) { g.visible = p > 0.01; slab.material.opacity = 0.4 * clamp(p); edges.material.opacity = 0.6 * clamp(p); edges.material.color.set(red > 0.3 ? '#D93A2B' : '#2B2A28'); g.position.y = (1 - easeOut(clamp(p))) * 4; } }; };
  o.arrow = (from, to, color = BRAND.orange, thick = 0.18) => { const a = W(...from), b = W(...to), dir = b.clone().sub(a), len = dir.length(); const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(thick, thick, 1, 10), new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.25 })), head = new THREE.Mesh(new THREE.ConeGeometry(thick * 3, thick * 7, 14), shaft.material);
    g.add(shaft, head); g.position.copy(a); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); g.visible = false; root.add(g);
    return { g, set(p) { const e = easeOut(clamp(p)); g.visible = p > 0.01; const l = Math.max(0.001, (len - thick * 7) * e); shaft.scale.y = l; shaft.position.y = l / 2; head.position.y = l + thick * 3.5; } }; };
  o.pipe = (pts, color = '#3B7FC4', r = 0.16) => { const curve = new THREE.CatmullRomCurve3(pts.map((p) => W(...p)), false, 'catmullrom', 0.01); const geo = new THREE.TubeGeometry(curve, 120, r, 10, false);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.3, emissive: new THREE.Color(color), emissiveIntensity: 0 })); m.castShadow = true; m.visible = false; root.add(m);
    const total = geo.index.count; return { m, set(p, glow = 0) { m.visible = p > 0.01; geo.setDrawRange(0, Math.floor(total * clamp(p) / 6) * 6); m.material.emissiveIntensity = glow; } }; };
  return o;
}
