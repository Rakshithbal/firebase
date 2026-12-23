// Y03 part 0 — OPENING (0 – ~28.4 s). Three plots drop in side by side while the street pops up; houses A, B, C build at once;
// "done badly" — layout A dims, a red corridor strip runs through it ("dark · stuffy"); "done well" — B and C brighten, windows glow
// ("open · bright · calm"); title "2BHK · Small Plots" with agenda chips.
export default function (env) {
  const { U, tl, FT, BRAND, HOLD, smooth, houses, tileRoots, LIFT, O, ctx, INK, DEEP, stage } = env;
  const w = (id, word) => tl.word(id, word);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tBad = w('L2', 'badly'), tCorr = w('L2', 'corridor'), tDark = w('L2', 'dark'), tWell = w('L3', 'well'), tOpen = w('L3', 'open'), tBright = w('L3', 'bright');
  const TITLE = L4 - 0.1, TOUT = to - 0.5;
  const chipsT = [['what it needs', w('L4', 'needs')], ['three layouts', w('L4', 'three')], ['storage', w('L4', 'storage')], ['light + air', w('L4', 'light')], ['3 mistakes', w('L4', 'mistakes')]];

  // camera: wide row → glide to layout A (done badly) → glide to B/C (done well) → title framing over the row
  const R = { s: 6.6, yaw: -0.62, pitch: 0.98, tx: 960, ty: 560, fx: 37, fy: 15 }, R2 = { s: 7.0, yaw: -0.66, pitch: 0.98, tx: 960, ty: 565, fx: 37, fy: 15 };
  const A = { s: 17, yaw: -0.74, pitch: 0.78, tx: 1100, ty: 600, fx: 10, fy: 16 }, A2 = { s: 17.8, yaw: -0.78, pitch: 0.78, tx: 1100, ty: 600, fx: 10, fy: 16 };
  const G = { s: 13, yaw: -0.86, pitch: 0.88, tx: 1150, ty: 600, fx: 50, fy: 15 }, G2 = { s: 13.6, yaw: -0.9, pitch: 0.88, tx: 1150, ty: 600, fx: 50, fy: 15 };
  const E = { s: 7.4, yaw: -0.98, pitch: 0.96, tx: 960, ty: 420, fx: 37, fy: 15 }, E2 = { s: 7.7, yaw: -0.8, pitch: 0.96, tx: 960, ty: 420, fx: 37, fy: 15 };
  const keys = [HOLD(0, R), HOLD(3.4, R2), HOLD(tBad + 0.6, A), HOLD(L3 - 0.4, A2), HOLD(tOpen + 0.3, G), HOLD(L4 - 0.5, G2), HOLD(L4 + 0.9, E), HOLD(to + 0.2, E2)];

  // fast build: shell then rooms for all three at once, slightly staggered per layout
  const nRooms = houses.map((h) => h.storeys[0].rooms.length);

  // red corridor strip through layout A (a thin flat block on the floor), built once, hidden outside its beat
  const THREE = env.THREE;
  const corr = new THREE.Mesh(new THREE.BoxGeometry(2.2 * FT, 0.25 * FT, 24 * FT), new THREE.MeshStandardMaterial({ color: '#D93A2B', emissive: new THREE.Color('#D93A2B'), emissiveIntensity: 0.9, roughness: 0.6 }));
  corr.position.copy(env.WLi(0, 10.5, 16, 1.0)); corr.visible = false; stage.scene.add(corr);

  function update(t) {
    if (t < from || t >= to + 0.3) { corr.visible = false; return; }
    // tiles drop in staggered (A, B, C) and settle with a small overshoot
    tileRoots.forEach((r, i) => { const d = U.prog(t, 0.4 + i * 0.25, 1.1 + i * 0.25); r.visible = d > 0.001; r.position.copy(r.userData.offset).add(LIFT).add(new THREE.Vector3(0, (1 - U.backOut(d)) * 14 * FT, 0)); r.scale.setScalar(U.lerp(0.85, 1, U.easeOut(d))); });
    // houses A, B, C build at once on L1
    houses.forEach((h, i) => { const o = i * 0.12; const n = nRooms[i];
      h.buildIn(t, { slab: [0.9 + o, 1.4 + o], shell: [1.5 + o, 2.0 + o], rooms: Array.from({ length: 8 }, (_, k) => 2.0 + o + Math.min(k, n - 1) * 0.16), door: [3.0 + o, 3.4 + o], window: [3.1 + o, 3.5 + o], landscape: [1.0 + o, 1.6 + o] }); });
    stage.setAO(U.prog(t, 1.6, 2.4));
    // done badly: dim the scene, red corridor through A, walls of A glow red-orange
    const bad = smooth(U.prog(t, tBad - 0.2, tBad + 0.6)) * (1 - smooth(U.prog(t, tWell - 0.4, tWell + 0.2)));
    stage.sun.intensity *= 1 - 0.45 * bad; stage.hemi.intensity *= 1 - 0.35 * bad;
    const cv = U.prog(t, tCorr - 0.1, tCorr + 0.4) * (1 - U.prog(t, tWell - 0.4, tWell));
    corr.visible = cv > 0.01; corr.scale.set(1, 1, Math.max(0.001, U.easeOut(cv)));
    houses[0].glowWalls(1.6 * U.bump(t, tDark + 0.2, 0.6));
    // done well: bright, windows of B and C glow warm
    const good = smooth(U.prog(t, tWell - 0.1, tWell + 0.6)) * (1 - smooth(U.prog(t, L4 - 0.3, L4 + 0.3)));
    stage.sun.intensity *= 1 + 0.15 * good;
    houses[1].glowWindows(1.3 * good * (0.8 + 0.2 * U.bump(t, tBright, 0.4))); houses[2].glowWindows(1.3 * good * (0.8 + 0.2 * U.bump(t, tBright, 0.4)));
    // glass panels: "dark · stuffy" over A, then "open · bright · calm" over B/C
    const p1 = U.prog(t, tDark - 0.3, tDark + 0.1) * (1 - U.prog(t, tWell - 0.5, tWell - 0.1));
    if (p1 > 0.01) env.panel({ big: 'dark', small: 'STUFFY · CRAMPED', color: '#FF8A6A', pos: [10, 20, 20], scale: U.backOut(p1) * 1.3, key: 'bad' });
    const p2 = U.prog(t, tOpen - 0.2, tOpen + 0.2) * (1 - U.prog(t, L4 - 0.4, L4));
    if (p2 > 0.01) env.panel({ big: 'open', small: 'BRIGHT · CALM', color: '#FFD9C2', pos: [50, 26, 30], scale: U.backOut(p2) * 1.2, key: 'good' });
  }

  function draw(t) {
    // small A / B / C letter tags under each plot while they build (they come back in chapter 2)
    const la = U.prog(t, 2.2, 2.6) * (1 - U.prog(t, tBad - 0.3, tBad));
    if (la > 0) ['A', 'B', 'C'].forEach((s, i) => { const p = env.scri(i, 10, -2.5, 0); O.tag(s, p[0], p[1], 40, '#fff', DEEP, la, U.backOut(la)); });
    // "done badly" / "done well" cards on the left
    const ca = U.prog(t, tBad - 0.1, tBad + 0.3) * (1 - U.prog(t, tWell - 0.4, tWell - 0.1));
    if (ca > 0) { env.card(70, 300, 560, 150, ca); ctx.save(); ctx.globalAlpha *= ca; O.text('DONE BADLY', 110, 345, 26, '#FF8A6A', 800, 'left', 1, 'Inter', 6); O.text('a corridor with doors', 110, 405, 48, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
    const cb = U.prog(t, tWell, tWell + 0.35) * (1 - U.prog(t, L4 - 0.5, L4 - 0.1));
    if (cb > 0) { env.card(70, 300, 560, 150, cb); ctx.save(); ctx.globalAlpha *= cb; O.text('DONE WELL', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text('same plot, feels bigger', 110, 405, 48, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
    // title + agenda chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(430, 712, 1060, 180, 1); env.slam('2BHK · Small Plots', 960, 805, 130, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 320 * e, 862, 640 * e, 7); ctx.restore();
      chipsT.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, 470 + i * 245, 925, 30, '#fff', i === 1 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['corridor', 'dark', 'stuffy', 'open', 'bright', 'calm', 'layouts', 'storage', 'mistakes'] };
}
