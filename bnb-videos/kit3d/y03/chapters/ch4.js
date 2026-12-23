// Y03 chapter 4 — Light and ventilation (S4_1…S4_7).
// Sunlight pools through windows on all three layouts; cross-ventilation arrows through C's opposite windows;
// an open light shaft in the middle of A; kitchen and toilet vents glow and breathe out. Cards top-left, houses framed right.
export default function (env) {
  const { THREE, U, tl, HOLD, WLi, PLANS, O, ctx, INK, BRAND, smooth } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const t2 = tl.start('S4_2'), t3 = tl.start('S4_3'), t4 = tl.start('S4_4'), t5 = tl.start('S4_5'), t6 = tl.start('S4_6'), t7 = tl.start('S4_7');
  const inWin = (t) => t >= from && t < to;
  const fadeOut = (t) => 1 - U.prog(t, to - 0.6, to);
  const group = new THREE.Group(); group.visible = false; env.stage.scene.add(group);

  // ---- warm light pools: a soft gradient patch on the floor inside each window (one per window, all three layouts)
  const poolTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(255,200,90,1)'); g.addColorStop(0.5, 'rgba(255,170,60,0.75)'); g.addColorStop(1, 'rgba(255,150,40,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const pools = [];   // { m, i (layout), k (order) }
  PLANS.forEach((p, i) => (p.windows || []).forEach(([x0, y0, x1, y1], k) => {
    let cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w, d; const len = Math.hypot(x1 - x0, y1 - y0) + 2.5, depth = 6.5;
    if (x0 === x1) { cx += x0 < 10 ? depth / 2 : -depth / 2; w = depth; d = len; } else { cy += y0 < 15 ? depth / 2 : -depth / 2; w = len; d = depth; }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w * env.FT, d * env.FT), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.copy(WLi(i, cx, cy, 0.42)); m.renderOrder = 3; group.add(m); pools.push({ m, i, k });
  }));

  // ---- cross-ventilation arrows through layout C's opposite windows (living and kitchen/dining bands)
  const arrows = [env.ov[2].arrow([-2.5, 7, 3], [22.5, 7, 3], BRAND.orange, 0.22), env.ov[2].arrow([-2.5, 14.5, 3], [22.5, 14.5, 3], BRAND.orange, 0.22)];
  // a gentle return arrow in layout B (side windows → passage back door) reads as "air keeps moving"
  arrows.push(env.ov[1].arrow([-2.5, 20, 3], [22, 20, 3], BRAND.orange, 0.18));

  // ---- open light shaft in the middle of layout A (over the kitchen, which has no front/back wall)
  const shaft = new THREE.Group(); group.add(shaft);
  const SX = 5.5, SY = 16.5, SW = 3.2;
  const beamMat = new THREE.MeshBasicMaterial({ color: '#FFC46A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(SW * env.FT, 14 * env.FT, SW * env.FT), beamMat); beam.position.copy(WLi(0, SX, SY, 7)); shaft.add(beam);
  const frameMat = new THREE.MeshStandardMaterial({ color: '#F2500A', roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 1.2 });
  [[0, -SW / 2, SW + 0.5, 0.35], [0, SW / 2, SW + 0.5, 0.35], [-SW / 2, 0, 0.35, SW + 0.5], [SW / 2, 0, 0.35, SW + 0.5]].forEach(([dx, dy, w, d]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w * env.FT, 0.35 * env.FT, d * env.FT), frameMat); b.position.copy(WLi(0, SX + dx, SY + dy, 6.2)); shaft.add(b); });
  const shaftPool = new THREE.Mesh(new THREE.PlaneGeometry(7 * env.FT, 7 * env.FT), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  shaftPool.rotation.x = -Math.PI / 2; shaftPool.position.copy(WLi(0, SX, SY, 0.44)); shaftPool.renderOrder = 3; shaft.add(shaftPool);

  // ---- kitchen + toilet vents: small orange louvre boxes on outer walls (or roof cowls for inner toilets), with puffs rising
  const ventMat = new THREE.MeshStandardMaterial({ color: '#F2500A', roughness: 0.45, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.3 });
  const VENTS = [   // [layout, x, y, z, kind]  side = wall vent, roof = cowl above an inner room
    [0, 0.7, 18.6, 4.4, 'side'], [0, 19.3, 14.2, 4.4, 'side'],
    [1, 0.7, 11.6, 4.4, 'side'], [1, 13.5, 20.7, 5.6, 'roof'],
    [2, 0.7, 16.3, 4.4, 'side'], [2, 10.5, 19.8, 5.6, 'roof']];
  const vents = VENTS.map(([i, x, y, z, kind]) => { const g = new THREE.Group(); g.position.copy(WLi(i, x, y, z));
    const box = new THREE.Mesh(kind === 'roof' ? new THREE.CylinderGeometry(1.0 * env.FT, 1.3 * env.FT, 2.0 * env.FT, 14) : new THREE.BoxGeometry(1.0 * env.FT, 2.0 * env.FT, 2.6 * env.FT), ventMat);
    box.castShadow = true; g.add(box);
    const puffs = [0, 1, 2].map(() => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.6 * env.FT, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFF1E0', transparent: true, opacity: 0, depthWrite: false })); g.add(p); return p; });
    group.add(g); return { g, box, puffs, kind, x }; });

  // ---- 2D card helper (top-left, slides in)
  function info(t, title, sub, t0, t1) { const a = U.prog(t, t0, t0 + 0.35) * (1 - U.prog(t, t1 - 0.35, t1)); if (a <= 0) return; const e = U.easeOut(U.prog(t, t0, t0 + 0.5));
    ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 680, 150, a);
    O.text(title, 110, 355, 56, INK, 700, 'left', a, 'Cormorant'); O.text(sub, 110, 410, 23, '#FFB37E', 800, 'left', a, 'Inter', 5);
    ctx.globalAlpha = a; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 380, 90 * e, 4); ctx.restore(); }

  const K = { s: 8.2, yaw: -0.85, pitch: 0.74, tx: 1150, ty: 560, fx: 37, fy: 15 };
  const keys = [
    HOLD(from + 1.0, K), HOLD(t2 - 0.2, Object.assign({}, K, { s: 8.6, pitch: 0.66 })),          // whole row: every room gets a window
    HOLD(t2 + 1.0, { s: 9.2, yaw: -0.85, pitch: 0.6, tx: 1150, ty: 560, fx: 37, fy: 15 }), HOLD(t3 - 0.1, { s: 9.6, yaw: -0.86, pitch: 0.6, tx: 1150, ty: 560, fx: 37, fy: 15 }),
    HOLD(t3 + 1.1, { s: 17, yaw: -0.85, pitch: 0.6, tx: 1220, ty: 560, fx: 64, fy: 12 }), HOLD(t4 - 0.1, { s: 17.6, yaw: -0.87, pitch: 0.6, tx: 1220, ty: 560, fx: 64, fy: 12 }),   // C: cross-ventilation
    HOLD(t4 + 1.3, { s: 23, yaw: -0.85, pitch: 0.62, tx: 1220, ty: 600, fx: SX, fy: SY }), HOLD(t5 - 0.1, { s: 24, yaw: -0.88, pitch: 0.62, tx: 1220, ty: 600, fx: SX, fy: SY }),   // A: light shaft
    HOLD(t5 + 1.1, { s: 9, yaw: -0.85, pitch: 0.68, tx: 1150, ty: 560, fx: 37, fy: 15 }), HOLD(t6 - 0.1, { s: 9.3, yaw: -0.86, pitch: 0.68, tx: 1150, ty: 560, fx: 37, fy: 15 }),   // light walls: whole row
    HOLD(t6 + 1.0, { s: 13.5, yaw: -0.85, pitch: 0.7, tx: 1260, ty: 580, fx: 37, fy: 16 }), HOLD(to + 0.3, { s: 14, yaw: -0.87, pitch: 0.7, tx: 1260, ty: 580, fx: 37, fy: 16 })];   // vents

  function update(t) {
    const on = inWin(t); group.visible = on; arrows.forEach((a) => a.set(0)); if (!on) return;
    const fo = fadeOut(t);
    // sunlight: windows glow warm from S4_2, pools fade in one by one (left → right across the row)
    const sun = U.prog(t, t2 - 0.2, t2 + 1.4) * fo;
    env.houses.forEach((h) => h.glowWindows(0.9 * sun + 0.6 * U.bump(t, t2 + 0.6, 0.4) * fo));
    pools.forEach(({ m, i, k }) => { const s0 = t2 + 0.1 + i * 0.35 + k * 0.08; m.material.opacity = 0.9 * U.prog(t, s0, s0 + 0.6) * fo * (1 + 0.25 * U.bump(t, t5 + 0.3, 1.2)); });
    // cross-ventilation (C): arrows draw through, then pulse
    arrows[0].set(U.prog(t, t3 + 0.9, t3 + 1.9) * fo); arrows[1].set(U.prog(t, t3 + 1.5, t3 + 2.5) * fo); arrows[2].set(U.prog(t, t3 + 3.0, t3 + 4.0) * fo * (1 - U.prog(t, t4, t4 + 0.6)));
    // light shaft (A): frame pops, beam pours down, pool brightens
    const so = U.prog(t, t4 + 0.6, t4 + 1.6) * fo; shaft.visible = so > 0.01;
    shaft.children.forEach((c) => { if (c.geometry && c.geometry.type === 'BoxGeometry' && c !== beam) c.scale.setScalar(Math.max(0.001, U.backOut(U.prog(t, t4 + 0.6, t4 + 1.1)))); });
    beam.scale.y = Math.max(0.001, U.easeOut(U.prog(t, t4 + 1.0, t4 + 2.0))); beam.position.copy(WLi(0, SX, SY, 7 * beam.scale.y)); beamMat.opacity = 0.5 * so * (0.88 + 0.12 * Math.sin(t * 2.2));
    shaftPool.material.opacity = 0.95 * U.prog(t, t4 + 1.6, t4 + 2.4) * fo;
    // light-coloured walls: a soft lift in ambient light
    env.stage.hemi.intensity *= 1 + 0.25 * U.prog(t, t5, t5 + 0.8) * (1 - U.prog(t, t6 - 0.2, t6 + 0.4));
    // vents: pop on S4_6, glow + puffs rise on S4_7
    vents.forEach((v, n) => { const p = U.prog(t, t6 + 0.2 + n * 0.12, t6 + 0.6 + n * 0.12) * fo; v.g.visible = p > 0.01; v.g.scale.setScalar(Math.max(0.001, U.backOut(U.prog(t, t6 + 0.2 + n * 0.12, t6 + 0.6 + n * 0.12))));
      ventMat.emissiveIntensity = 0.5 + 1.8 * U.prog(t, t7 - 0.1, t7 + 0.4) * (0.7 + 0.3 * Math.sin(t * 5));
      v.puffs.forEach((pf, j) => { const ph = ((t - t7) * 0.7 + j / 3) % 1; const live = t > t7 ? 1 : 0; const out = v.kind === 'roof' ? 0 : (v.x < 10 ? -1 : 1);
        pf.position.set(out * ph * 2.6 * env.FT, (1.0 + ph * 4.0) * env.FT, 0); pf.scale.setScalar(0.6 + ph * 1.2); pf.material.opacity = live * 0.8 * Math.sin(ph * Math.PI) * fo; }); });
  }

  function draw(t) {
    env.chapterCard(t, 4, 'Light and ventilation', from + 0.4);
    info(t, 'A window in every room', 'TO THE OUTSIDE · DAYLIGHT FIRST', t2, t3 - 0.1);
    info(t, 'Windows on opposite sides', 'AIR MOVES THROUGH · C · OPEN CORE', t3 + 0.2, t4 - 0.1);
    info(t, 'Open shaft in the middle', 'LIGHT FOR INNER ROOMS', t4 + 0.3, t5 - 0.1);
    info(t, 'Light walls and floors', 'ROOMS FEEL BIGGER', t5 + 0.1, t6 - 0.1);
    info(t, 'Kitchen + toilets', 'A WINDOW OR AN EXHAUST', t6 + 0.1, to - 0.1);
    // small layout tags when looking at one layout
    const tag = (s, i, x, y, a) => { if (a <= 0) return; const p = env.scri(i, x, y, 6.5); O.tag(s, p[0], p[1], 30, '#fff', 'rgba(74,32,12,0.9)', a, 1); };
    tag('C · open core', 2, 10, 2, U.prog(t, t3 + 1.0, t3 + 1.4) * (1 - U.prog(t, t4 - 0.3, t4)));
    tag('A · light shaft', 0, SX, SY - 4.5, U.prog(t, t4 + 1.4, t4 + 1.8) * (1 - U.prog(t, t5 - 0.3, t5)));
  }

  return { from, to, keys, update, draw, words: ['light', 'air', 'window', 'opposite', 'shaft', 'daylight', 'kitchen', 'toilets', 'exhaust'] };
}
