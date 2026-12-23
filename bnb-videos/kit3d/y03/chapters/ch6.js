// Y03 Chapter 6 — A quick example (S6_1 … S6_10). Layout B (side passage) alone on its tile: A and C sink away; the family appears;
// B glows its passage, clears and rebuilds room by room in voice order with one big card per room and a push into each room
// (living → kitchen + dining → grandmother's room + toilet → child's room → loft over the passage); then light pools, air arrows
// and a checklist (light · privacy · no wasted corridor); A and C rise back for the close.
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id);
  const HB = env.houses[1], G = HB.storeys[0], WB = HB.W, XB = env.XO[1];
  const inWin = (t) => t >= from && t < to;

  // ---- beats
  const B = {
    family: st('S6_2') + 0.4, parents: w('S6_2', 'parents'), child: w('S6_2', 'child'), gran: w('S6_2', 'grandmother'),
    optB: w('S6_3', 'option'), passage: w('S6_3', 'passage'),
    living: w('S6_4', 'living'), kitchen: w('S6_5', 'kitchen'), window: w('S6_5', 'window'),
    granRoom: st('S6_6') + 0.15, toilet: w('S6_6', 'toilet'), steps: w('S6_6', 'steps'),
    childRoom: st('S6_7') + 0.15, wardrobe: w('S6_7', 'wardrobe'), study: w('S6_7', 'study'),
    loft: w('S6_8', 'loft'), suitcases: w('S6_8', 'suitcases'),
    light: w('S6_9', 'light'), privacy: w('S6_9', 'privacy'), wasted: w('S6_9', 'wasted'), end: st('S6_10'),
  };
  const TEAR = [B.passage + 1.0, B.passage + 1.7];   // B clears after "the side passage" is named, then rebuilds in voice order
  // plan B order: Living, Kitchen, Bedroom (grandmother), Toilet, Bedroom (child), Passage
  const RT = [B.living, B.kitchen, B.granRoom, B.toilet, B.childRoom, B.kitchen + 0.5];
  const roomP = (t, i) => (t < TEAR[1] + 0.1 ? 1 - U.prog(t, TEAR[0] + i * 0.05, TEAR[1] + i * 0.05) : U.prog(t, RT[i] - 0.05, RT[i] + 0.35));
  function setB(t) {
    const pr = RT.map((_, i) => roomP(t, i));
    G.rooms.forEach((r, i) => r.set(pr[i] ?? 1));
    G.walls.forEach((wl) => wl.set(wl.own < 0 ? 1 : (pr[wl.own] ?? 1)));
    G.furniture.forEach((f) => f.set(t < TEAR[1] + 0.1 ? pr[f.room] : U.prog(t, RT[f.room] + 0.15, RT[f.room] + 0.55)));
    const dp = t < TEAR[1] + 0.1 ? 1 - U.prog(t, TEAR[0], TEAR[1]) : U.prog(t, B.childRoom + 0.6, B.childRoom + 1.1);
    G.doors.forEach((d, i) => d.set(i === 0 ? 1 : dp));
    G.windows.forEach((wn) => wn.set(1));
    if (G.slab) G.slab.visible = true;
  }

  // ---- 3D props on layout B's tile (plan B coords via WB)
  const strip = (x0, y0, x1, y1, color, z = 0.32) => { const mat = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: 0.6, depthWrite: false });
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.12, y1 - y0), mat); m.position.copy(WB((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 3; m.visible = false; HB.root.add(m);
    return { set(p, op = 0.8) { m.visible = p > 0.01; mat.opacity = op * U.clamp(p); } }; };
  const passGlow = strip(16.2, 11.2, 18.8, 23.8, BRAND.orange);
  // light pools: warm soft discs on the floors of each room
  const POOLS = [[7, 6.5, 3.2], [6, 14.3, 2.6], [5.5, 20.8, 2.4], [8, 26.5, 2.8], [14, 20.8, 1.6]];
  const poolMat = new THREE.MeshBasicMaterial({ color: '#FFD9A0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const pools = POOLS.map(([x, y, r]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), poolMat); m.rotation.x = -Math.PI / 2; m.position.copy(WB(x, y, 0.36)); m.renderOrder = 3; m.visible = false; HB.root.add(m); return m; });
  // air arrows through cross-windows (kitchen side window → passage/back door; bedroom side to side)
  const ov = env.ov[1];
  const air = [ov.arrow([-2.5, 14.3, 2.6], [22, 13.2, 2.6], BRAND.orange, 0.16), ov.arrow([-2.5, 20.8, 2.6], [22, 19.6, 2.6], BRAND.orange, 0.16), ov.arrow([6.5, -1.5, 2.6], [6.5, 31.5, 2.6], BRAND.orange, 0.16)];
  // loft box above the passage (suitcases)
  const loftMat = new THREE.MeshStandardMaterial({ color: '#F0A36A', roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.25 });
  const loft = new THREE.Group(); loft.position.copy(WB(17.5, 17.5, 4.6)); HB.root.add(loft); loft.visible = false;
  { const box = new THREE.Mesh(new THREE.BoxGeometry(3, 1.3, 12.6), loftMat); box.position.y = 0.65; box.castShadow = box.receiveShadow = true; loft.add(box);
    const caseMat = new THREE.MeshStandardMaterial({ color: '#7A4A2C', roughness: 0.5 });
    [-3.5, 0, 3.4].forEach((z, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 1.2), caseMat); c.position.set(0, 1.8, z + (i - 1) * 0.3); c.castShadow = true; loft.add(c); }); }

  // ---- camera: whole B → living → kitchen → grandmother + toilet → child's room → loft → whole B → the row again
  const P = (fx, fy, s, yaw, pitch, tx = 1200, ty = 600) => ({ s, yaw, pitch, tx, ty, fx: XB + fx, fy });
  const WHOLE = P(10, 15, 15.5, -0.8, 0.66, 1180, 560), WHOLE2 = P(10, 15, 16, -0.84, 0.66, 1180, 560);
  const LIV = P(9, 7, 30, -0.8, 0.72), LIV2 = P(9, 7, 31, -0.84, 0.72);
  const KIT = P(8.5, 14.3, 30, -0.86, 0.70), KIT2 = P(8.5, 14.3, 31, -0.9, 0.70);
  const GRAN = P(9, 20.8, 29, -0.9, 0.68), GRAN2 = P(9, 20.8, 30, -0.94, 0.68);
  const KID = P(9, 26.5, 29, -0.94, 0.68), KID2 = P(9, 26.5, 30, -0.98, 0.68);
  const LOFT = P(17.5, 17.5, 26, -1.05, 0.62), LOFT2 = P(17.5, 17.5, 27, -1.1, 0.62);
  const SUM = P(10, 15, 15.5, -0.9, 0.6, 1220, 560), SUM2 = P(10, 15, 16, -0.95, 0.6, 1220, 560);
  const ROW = { s: 8.2, yaw: -0.85, pitch: 0.82, tx: 960, ty: 560, fx: 37, fy: 15 };
  const keys = [
    env.HOLD(from + 1.0, WHOLE), env.HOLD(B.living - 0.9, WHOLE2),
    env.HOLD(B.living + 0.3, LIV), env.HOLD(B.kitchen - 0.9, LIV2),
    env.HOLD(B.kitchen + 0.2, KIT), env.HOLD(B.granRoom - 0.8, KIT2),
    env.HOLD(B.granRoom + 0.3, GRAN), env.HOLD(B.childRoom - 0.8, GRAN2),
    env.HOLD(B.childRoom + 0.3, KID), env.HOLD(B.loft - 0.8, KID2),
    env.HOLD(B.loft + 0.3, LOFT), env.HOLD(B.light - 0.9, LOFT2),
    env.HOLD(B.light + 0.3, SUM), env.HOLD(to - 2.3, SUM2),
    env.HOLD(to - 0.7, ROW),
  ];

  // sink A and C away so B stands alone; they rise back before the close
  const sink = (t) => smooth(U.prog(t, from + 0.3, from + 1.6)) * (1 - smooth(U.prog(t, to - 2.3, to - 0.7)));

  return {
    from, to, keys,
    words: ['parents', 'child', 'grandmother', 'passage', 'living', 'kitchen', 'window', 'toilet', 'loft', 'light', 'privacy', 'wasted'],
    update(t) {
      const on = inWin(t); if (on) env.stage.setAO(1 - U.prog(t, from, from + 1.5) * (1 - U.prog(t, to - 1.5, to)));   // the AO pass leaves a dark speck on the open ground in this chapter's framings
      if (!on) { passGlow.set(0); pools.forEach((m) => (m.visible = false)); air.forEach((a) => a.set(0)); loft.visible = false; return; }
      const k = sink(t);
      [0, 2].forEach((i) => { const r = env.tileRoots[i]; r.position.y -= k * 4 * env.FT; r.scale.set(1, Math.max(0.001, 1 - k), 1); r.visible = k < 0.95; });   // flatten into the ground in place
      env.setCity(0.3 * (1 - k * 0.7));
      setB(t);
      // passage glow when option B is named
      passGlow.set(U.prog(t, B.passage - 0.2, B.passage + 0.3) * (1 - U.prog(t, TEAR[0] - 0.2, TEAR[0] + 0.2)), 0.75 + 0.2 * Math.sin(t * 5));
      // side window glows on "window"; doors glow a touch on "privacy"
      HB.glowWindows(1.6 * U.bump(t, B.window + 0.25, 0.5) + 1.2 * U.bump(t, B.light + 0.3, 0.6));
      HB.ground.doorMaterial.emissiveIntensity = 0.25 + 1.6 * U.bump(t, B.privacy + 0.3, 0.6);
      // loft over the passage
      const lp = U.prog(t, B.loft - 0.1, B.loft + 0.4); loft.visible = lp > 0.01; loft.scale.set(1, Math.max(0.001, U.backOut(lp)), 1);
      loftMat.emissiveIntensity = 0.25 + 0.6 * U.bump(t, B.suitcases + 0.2, 0.5);
      // light pools + air
      const lt = U.prog(t, B.light - 0.1, B.light + 0.6) * (1 - U.prog(t, to - 1.0, to - 0.4));
      poolMat.opacity = 0.42 * lt; pools.forEach((m, i) => { m.visible = lt > 0.01; m.scale.setScalar(0.85 + 0.15 * Math.sin(t * 2 + i)); });
      air.forEach((a, i) => a.set(U.prog(t, B.light + 0.3 + i * 0.25, B.light + 1.1 + i * 0.25) * (1 - U.prog(t, to - 1.0, to - 0.4))));
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 6, 'A quick example', from + 0.4);
      // the family: chips with simple round icons (no faces)
      const fam = [['parent', B.parents], ['parent', B.parents + 0.15], ['child', B.child], ['grandmother', B.gran]];
      const fa = U.prog(t, B.family, B.family + 0.4) * (1 - U.prog(t, B.living - 0.6, B.living - 0.2));
      if (fa > 0) { env.card(70, 300, 600, 250, fa); O.text('THE FAMILY', 110, 345, 24, '#FFB37E', 800, 'left', fa, 'Inter', 6);
        fam.forEach(([s, t0], i) => { const a = fa * U.prog(t, t0 - 0.1, t0 + 0.25); if (a <= 0) return; const x = 110 + i * 136, y = 430, sc = U.backOut(U.prog(t, t0 - 0.1, t0 + 0.25));
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + 50, y); ctx.scale(sc, sc); const big = s !== 'child';
          ctx.fillStyle = s === 'grandmother' ? BRAND.orange : '#F6D9BE'; ctx.beginPath(); ctx.arc(0, -22, big ? 15 : 11, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.roundRect(big ? -20 : -15, -4, big ? 40 : 30, big ? 30 : 22, 10); ctx.fill(); ctx.restore();
          O.text(s, x + 50, y + 52, 22, env.INK, 700, 'center', a, 'Inter'); });
        const ob = U.prog(t, B.optB, B.optB + 0.3); if (ob > 0) O.text('→ option B · side passage', 110, 520, 24, '#FFB37E', 800, 'left', fa * ob, 'Inter', 2); }
      // option B tag on the passage
      const pa = U.prog(t, B.passage - 0.1, B.passage + 0.3) * (1 - U.prog(t, TEAR[0] - 0.2, TEAR[0] + 0.2));
      if (pa > 0) { const p = env.scri(1, 17.5, 17.5, 3); O.tag('side passage', p[0] + 60, p[1] - 40, 34, '#fff', BRAND.orange, pa, U.backOut(pa)); }
      // one big card per room with a dashed leader to the room
      [['Living room', 'FACES THE ROAD', [9, 7], B.living, B.kitchen - 0.4],
        ['Kitchen + dining corner', 'WINDOW ONTO THE SIDE SETBACK', [8.5, 14.3], B.kitchen, B.granRoom - 0.4],
        ["Grandmother's room", 'NEXT TO A TOILET · NO STEPS', [8, 20.8], B.granRoom, B.childRoom - 0.4],
        ["Child's room", 'QUIET · WARDROBE · STUDY SHELF', [9, 26.5], B.childRoom, B.loft - 0.4],
        ['Loft over the passage', 'SUITCASES UP HERE', [17.5, 17.5], B.loft, B.light - 0.4]].forEach(([s, sub, [cx, cy], t0, t1]) => {
        const b = env.scri(1, cx, cy, cx > 16 ? 5.5 : 0.4); env.ring(b, t, t0 + 0.05, BRAND.orange, 10, 140);
        const a = U.prog(t, t0 + 0.4, t0 + 0.8) * (1 - U.prog(t, t1 - 0.3, t1)); if (a <= 0) return;
        const e = U.easeOut(a); env.card(70, 300, 680, 150, a); O.text(s, 110, 362, 60, env.INK, 700, 'left', a, 'Cormorant'); O.text(sub, 112, 412, 22, '#FFB37E', 800, 'left', a, 'Inter', 4);
        ctx.save(); ctx.globalAlpha *= a * 0.8; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(750, 375); ctx.lineTo(U.lerp(750, b[0], e), U.lerp(375, b[1], e)); ctx.stroke(); ctx.restore(); });
      // toilet tag on "toilet", "no steps" pulse
      const ta = U.prog(t, B.toilet, B.toilet + 0.3) * (1 - U.prog(t, B.childRoom - 0.4, B.childRoom));
      if (ta > 0) { const p = env.scri(1, 13.5, 20.8, 3); O.tag('toilet next door', p[0] + 30, p[1] - 30, 30, '#fff', env.DEEP, ta, U.backOut(ta)); }
      // checklist: light · privacy · no wasted corridor
      const items = [['Every room has light', B.light], ['Every room has privacy', B.privacy], ['No wasted corridor', B.wasted]];
      const ca = U.prog(t, B.light - 0.2, B.light + 0.2) * (1 - U.prog(t, to - 1.0, to - 0.4));
      if (ca > 0) { env.card(70, 300, 600, 90 + 64 * items.filter(([, t0]) => t > t0 - 0.2).length, ca); O.text('A GOOD SMALL 2BHK', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        items.forEach(([s, t0], i) => { const a = ca * U.prog(t, t0 - 0.2, t0 + 0.2); if (a <= 0) return; const y = 405 + i * 64;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 18, 36, 36, 6); ctx.stroke();
          const k = U.prog(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(118 + 8 * Math.min(1, k * 2), y + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(126 + 14 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 166, y + 2, 40, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y], t, t0, BRAND.orange, 6, 40); }); }
    },
  };
}
