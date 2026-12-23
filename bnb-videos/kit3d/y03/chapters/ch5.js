// Y03 chapter 5 — Common mistakes. A growing list card on the left counts 1–3; each mistake shows in red on one layout
// (framed on the right), then fixes itself in one smooth move:
//   1 long corridor  → layout A: red flat floor strip down the house (top-down), X, shrinks away
//   2 bedroom doors straight into the living space → layout C: the two bedroom doors flash red; orange lobby screens rise in front
//   3 kitchen with no window → layout B: kitchen window missing + red floor tint; window pops back, glows, light + air arrows leave
export default function (env) {
  const { THREE, U, BRAND, tl, houses, ov, O, ctx, HOLD, smooth, XO } = env;
  const RED = '#D93A2B', red = new THREE.Color(RED), orange = new THREE.Color(BRAND.orange);
  const s = (i) => tl.start('S5_' + i);
  const from = s(1) - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const T = { c1: s(2), c2: s(3), b1: s(4), b2: s(5), k1: s(6), k2: s(7), e: s(8) };
  const HA = houses[0], HB = houses[1], HC = houses[2];

  // flat opaque floor plates (transparent overlays get occluded by other transparent meshes)
  const plate = (h, x0, y0, x1, y1, color, emi = 0.45) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.06, y1 - y0),
    new THREE.MeshStandardMaterial({ color, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: emi }));
    m.position.copy(h.W((x0 + x1) / 2, (y0 + y1) / 2, 0.22)); m.visible = false; h.root.add(m); return m; };

  // 1 — long corridor through layout A (centre line, between the left rooms and the stair/toilet side)
  const corr = plate(HA, 5.2, 3.4, 7.4, 28.6, RED, 0.6); corr.position.y += 0.3;   // through the left rooms (x 5..7), clear of the x = 12 wall
  // 2 — layout C: bedroom doors (plan doors 1 and 3, both on y = 17) open straight off the open living space
  const CD = [HC.storeys[0].doors[1], HC.storeys[0].doors[3]];
  const leafOf = (d) => d.pv.children[0];
  const origMats = CD.map((d) => leafOf(d).material);
  const doorMat = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.45, emissive: red.clone(), emissiveIntensity: 0.5 });
  const lobby = [ov[2].block(3.6, 14.6, 8.8, 15.05, 5.2, BRAND.orange), ov[2].block(12.6, 14.6, 17.8, 15.05, 5.2, BRAND.orange)];   // short screen walls = a small lobby
  // 3 — layout B: the kitchen window (plan window 2 at x = 1, y 12.5..16) is missing first
  const KW = HB.storeys[0].windows[2];
  const kTint = plate(HB, 1.4, 11.4, 15.6, 17.1, RED, 0.25);
  const air = [ov[1].arrow([7, 13.4, 3.6], [-5, 13.4, 3.6], BRAND.orange, 0.22), ov[1].arrow([7, 15.2, 3.0], [-5, 15.2, 3.0], '#FFC36B', 0.2)];

  const ITEMS = [['Long corridors', T.c1], ['Doors straight into the living', T.b1], ['Kitchen with no window', T.k1]];
  const FIXED = [T.c2 + 2.4, T.b2 + 0.9, T.k2 + 2.0];

  // camera: list left, the layout being discussed on the right (tx ≥ 1200); slow pushes between layouts
  const M0 = { s: 8.6, yaw: -0.95, pitch: 0.86, tx: 1230, ty: 600, fx: 37, fy: 15 }, M0b = { s: 8.9, yaw: -0.98, pitch: 0.86, tx: 1230, ty: 600, fx: 37, fy: 15 };
  const A1 = { s: 21, yaw: -1.2, pitch: 0.36, tx: 1260, ty: 560, fx: XO[0] + 8, fy: 16 }, A1b = { s: 21.6, yaw: -1.23, pitch: 0.36, tx: 1260, ty: 560, fx: XO[0] + 8, fy: 16 };
  const C2 = { s: 25, yaw: -1.12, pitch: 0.82, tx: 1260, ty: 610, fx: XO[2] + 10, fy: 16 }, C2b = { s: 25.6, yaw: -1.15, pitch: 0.82, tx: 1260, ty: 610, fx: XO[2] + 10, fy: 16 };
  const B3 = { s: 25, yaw: -1.0, pitch: 0.84, tx: 1300, ty: 600, fx: XO[1] + 7, fy: 14 }, B3b = { s: 25.6, yaw: -1.03, pitch: 0.84, tx: 1300, ty: 600, fx: XO[1] + 7, fy: 14 };
  const keys = [HOLD(from + 1.0, M0), HOLD(T.c1 - 0.3, M0b), HOLD(T.c1 + 0.8, A1), HOLD(T.b1 - 0.3, A1b), HOLD(T.b1 + 0.9, C2), HOLD(T.k1 - 0.3, C2b),
    HOLD(T.k1 + 0.9, B3), HOLD(T.e - 0.2, B3b), HOLD(T.e + 1.2, M0), HOLD(to, M0b)];

  return {
    from, to, keys, words: ['corridors', 'corridor', 'doors', 'privacy', 'lobby', 'window', 'paper', 'brick'],
    update(t) {
      const on = inWin(t);
      // 1 corridor: draws in along the house, then shrinks away after the X
      const c = on ? smooth(U.prog(t, T.c1 + 0.1, T.c1 + 0.9)) : 0, cf = smooth(U.prog(t, T.c2 + 1.6, T.c2 + 2.4));
      corr.visible = c > 0.01 && cf < 0.99; corr.scale.z = Math.max(0.001, c * (1 - cf));
      // 2 doors: open into the living space and flash red; lobby screens rise; doors settle back
      const dOn = on && t >= T.b1 && t < T.k1;
      CD.forEach((d, i) => { leafOf(d).material = dOn && t < T.b2 + 0.9 ? doorMat : origMats[i];
        if (dOn) { const op = smooth(U.prog(t, T.b1 + 0.2, T.b1 + 1.0)) * (1 - 0.7 * smooth(U.prog(t, T.b2 + 0.6, T.b2 + 1.6))); d.pv.visible = true; d.pv.rotation.y = d.a0 + (Math.PI / 2) * 0.85 * op; } });
      doorMat.emissiveIntensity = 0.35 + 0.4 * Math.abs(Math.sin(t * 6));
      lobby.forEach((b, i) => b.set(dOn ? U.prog(t, T.b2 + 0.1 + i * 0.2, T.b2 + 0.8 + i * 0.2) : 0));
      // 3 kitchen window: missing (red tint) → pops back, glows, air and light flow out
      const kOn = on && t >= T.k1 - 0.2 && t < T.e + 0.8, wb = U.prog(t, T.k2 + 0.8, T.k2 + 1.5);
      if (kOn) { KW.g.visible = wb > 0.01; KW.g.scale.set(1, Math.max(0.001, U.easeOut(wb)), 1); HB.glowWindows(1.6 * U.bump(t, T.k2 + 1.6, 0.7)); }
      kTint.visible = kOn && wb < 0.99 && t >= T.k1; kTint.material.opacity = 1;
      air.forEach((a, i) => a.set(kOn ? U.prog(t, T.k2 + 1.6 + i * 0.3, T.k2 + 2.6 + i * 0.3) * (1 - U.prog(t, T.e + 0.3, T.e + 0.8)) : 0));
    },
    draw(t) {
      env.chapterCard(t, 5, 'Common mistakes', from + 0.4);
      const tag = (s, p, a, bg = RED) => { if (a > 0.01) O.tag(s, p[0], p[1], 34, '#fff', bg, a, U.backOut(Math.min(1, a))); };
      // on-scene tags (one at a time, beside the thing they name)
      tag('long corridor · floor you only walk through', env.scri(0, 6.3, 31.5, 2), U.prog(t, T.c1 + 0.5, T.c1 + 0.8) * (1 - U.prog(t, T.c2 + 1.4, T.c2 + 1.8)));
      tag('opens straight into the living', env.scri(2, 10, 11.5, 7.5), U.prog(t, T.b1 + 0.8, T.b1 + 1.1) * (1 - U.prog(t, T.b2 - 0.2, T.b2 + 0.1)));
      tag('✓ a short lobby', env.scri(2, 10, 11.5, 7.5), U.prog(t, T.b2 + 0.6, T.b2 + 0.9) * (1 - U.prog(t, T.k1 - 0.6, T.k1 - 0.3)), BRAND.orange);
      tag('no window · hot, smoky, dark', env.scri(1, 8, 14.5, 7), U.prog(t, T.k1 + 0.5, T.k1 + 0.8) * (1 - U.prog(t, T.k2 + 0.6, T.k2 + 0.9)));
      tag('✓ window = light + air', env.scri(1, 8, 14.5, 7), U.prog(t, T.k2 + 1.5, T.k2 + 1.8) * (1 - U.prog(t, T.e + 0.2, T.e + 0.6)), BRAND.orange);
      // big red X on the corridor before it shrinks
      { const xa = U.prog(t, T.c2 + 0.6, T.c2 + 0.9) * (1 - U.prog(t, T.c2 + 1.8, T.c2 + 2.2)); if (xa > 0.01) { const p = env.scri(0, 6.3, 16, 0.5);
        ctx.save(); ctx.globalAlpha *= xa; ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.lineCap = 'round'; const r = 70 * U.backOut(Math.min(1, xa));
        ctx.beginPath(); ctx.moveTo(p[0] - r, p[1] - r); ctx.lineTo(p[0] + r, p[1] + r); ctx.moveTo(p[0] + r, p[1] - r); ctx.lineTo(p[0] - r, p[1] + r); ctx.stroke(); ctx.restore(); } }
      // list card: grows with the items; current one red with a ring, fixed ones ticked orange
      const a = U.prog(t, T.c1 - 0.5, T.c1) * (1 - U.prog(t, to - 0.5, to)); if (a <= 0) return;
      const shown = ITEMS.reduce((n, [, t0]) => n + U.easeOut(U.prog(t, t0 - 0.1, t0 + 0.3)), 0), foot = U.easeOut(U.prog(t, T.e - 0.1, T.e + 0.4));
      const ch = 125 + Math.max(1, shown) * 92 - 32 + foot * 110;
      ctx.save(); ctx.globalAlpha = a; env.card(90, 300, 640, ch, 1);
      O.text('3 MISTAKES THAT WASTE SPACE', 135, 350, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
      ITEMS.forEach(([label, t0], i) => { const ia = U.prog(t, t0 - 0.1, t0 + 0.3); if (ia <= 0) return; const y = 425 + i * 92, cur = t >= t0 && (i === ITEMS.length - 1 ? t < T.e : t < ITEMS[i + 1][1]), done = t > FIXED[i];
        ctx.save(); ctx.globalAlpha = a * ia; ctx.fillStyle = done ? BRAND.orange : cur ? RED : 'rgba(255,255,255,0.25)';
        ctx.beginPath(); ctx.arc(150, y, 17, 0, 7); ctx.fill(); ctx.restore();
        O.text(done ? '✓' : String(i + 1), 150, y + 1, done ? 22 : 20, '#fff', 800, 'center', a * ia, 'Inter');
        O.text(label, 185, y, 42, done ? 'rgba(255,255,255,0.8)' : '#fff', 700, 'left', a * ia, 'Cormorant');
        if (cur && !done) env.ring([150, y], t, t0, RED, 10, 46); });
      if (foot > 0.01) { const y = 425 + 3 * 92 - 10; ctx.save(); ctx.globalAlpha = a * foot; ctx.fillStyle = 'rgba(255,222,190,0.35)'; ctx.fillRect(135, y - 38, 545, 2); ctx.restore();
        O.text('Fix all three on paper', 135, y + 8, 44, '#fff', 700, 'left', a * foot, 'Cormorant');
        O.text('BEFORE THE FIRST BRICK', 135, y + 56, 22, '#FFB37E', 800, 'left', a * foot, 'Inter', 5); }
      ctx.restore();
    },
  };
}
