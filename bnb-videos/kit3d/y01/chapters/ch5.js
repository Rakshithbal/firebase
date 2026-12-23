// Y01 chapter 5 — Mistakes to avoid. A counter card on the left names the five mistakes; each appears in red on the house,
// then fixes itself in one smooth move. Camera: one house framing (house right, card left) with small slow pushes per mistake.
export default function (env) {
  const { THREE, U, BRAND, tl, house, ov, O, ctx, HOLD, smooth } = env;
  const RED = '#D93A2B', red = new THREE.Color(RED), orange = new THREE.Color(BRAND.orange);
  const s = (i) => tl.start('S5_' + i);
  const from = s(1) - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const S0 = house.storeys[0];

  // 1 — long corridor: a red floor strip through the house that shrinks away
  const corrMat = new THREE.MeshStandardMaterial({ color: RED, roughness: 0.6, emissive: red.clone(), emissiveIntensity: 0.45 })   /* opaque: transparent overlays elsewhere would occlude it */;
  const corrM = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 25), corrMat); corrM.position.copy(env.W(3.2, 16, 0.22)); corrM.visible = false; house.root.add(corrM);   // flat floor strip, sits on the floors
  // 2 — staircase in the middle: a red stair block mid-house that slides to the side wall
  const stair = ov.block(6.5, 12.5, 11.5, 18.5, 4.5, RED);
  const stairHome = stair.m.position.clone(), stairSide = env.W(15.5, 8, 2.25);
  // 3 — windows on one side: cross-ventilation arrows only once windows exist on two sides
  const air = [ov.arrow([6, -2, 3.2], [6, 32, 3.2], BRAND.orange, 0.22), ov.arrow([15.5, -2, 3.2], [15.5, 32, 3.2], BRAND.orange, 0.22), ov.arrow([-3, 16.5, 3.6], [23, 16.5, 3.6], BRAND.orange, 0.22)];
  // 4 — no plan for the next floor: red ghost storey → normal, with columns designed for it
  const foot = env.plan.foot || [1, 3, 19, 29];
  const ghost = ov.ghostStorey(foot, 10.2);
  const cols = ov.columns([[1, 3], [10, 3], [19, 3], [1, 13], [19, 13], [1, 20], [19, 20], [1, 29], [10, 29], [19, 29]], 10.2, 0.4, BRAND.orange);
  // 5 — doors that clash: two leaves in the passage swing into each other, flash red, then one turns away
  const leafMat = new THREE.MeshStandardMaterial({ color: BRAND.orange, roughness: 0.45, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.2 });
  const DA = S0.doors[3], DB = S0.doors[4];   // toilet door swings into the passage (+δ), bedroom door swings back into the passage (−δ)
  const leafOf = (d) => d.pv.children[0], origMat = leafOf(DA).material;
  const ang = (deg) => (deg * Math.PI) / 180;

  const T = { c1: s(2), c2: s(3), w1: s(4), w2: s(5), f1: s(6), f2: s(7), d1: s(8), d2: s(9), end: s(10) };
  const ITEMS = [['Long corridors', T.c1], ['Stairs in the middle', T.c2], ['Windows on one side', T.w1], ['No plan for the next floor', T.f1], ['Doors that clash', T.d1]];
  const FIXED = [T.c1 + 1.9, T.c2 + 3.0, T.w2 + 0.6, T.f2 + 0.9, T.d2 + 0.9];

  // camera: house right, list left; small slow pushes per mistake and back
  const M = { s: 27.5, yaw: -1.34, pitch: 0.86, tx: 1250, ty: 600 }, Mb = { s: 28, yaw: -1.37, pitch: 0.86, tx: 1250, ty: 600 };
  const P1 = { s: 25, yaw: -1.36, pitch: 0.42, tx: 1250, ty: 560 }, P1b = { s: 25.5, yaw: -1.38, pitch: 0.42, tx: 1250, ty: 560 };   // top-down so the corridor strip shows its full length
  const P3 = { s: 25, yaw: -1.18, pitch: 0.98, tx: 1250, ty: 600 }, P3b = { s: 25.5, yaw: -1.21, pitch: 0.98, tx: 1250, ty: 600 };
  const P4 = { s: 21.5, yaw: -1.3, pitch: 0.84, tx: 1250, ty: 700 }, P4b = { s: 22, yaw: -1.33, pitch: 0.84, tx: 1250, ty: 700 };
  const P5 = { s: 36, yaw: -1.34, pitch: 0.9, tx: 1330, ty: 520 }, P5b = { s: 36.8, yaw: -1.36, pitch: 0.9, tx: 1330, ty: 520 };
  const keys = [HOLD(from + 1.0, M), HOLD(T.c1, Mb), HOLD(T.c1 + 1.0, P1), HOLD(T.c2, P1b), HOLD(T.c2 + 1.0, M), HOLD(T.w1 + 0.1, Mb),
    HOLD(T.w1 + 1.1, P3), HOLD(T.f1 - 0.2, P3b), HOLD(T.f1 + 0.9, P4), HOLD(T.d1 - 0.3, P4b), HOLD(T.d1 + 0.9, P5), HOLD(T.end, P5b), HOLD(T.end + 1.3, M), HOLD(to, Mb)];

  return {
    from, to, keys, words: ['corridors', 'staircase', 'windows', 'floor', 'doors', 'clash', 'every'],
    update(t) {
      const on = inWin(t);
      // neighbours sink while we point at mistakes (they would hide the house from this side), and come back at the end
      if (on) env.setCity(1 - 0.95 * smooth(U.prog(t, from, from + 1.4)));   // stay low into chapter 6 (it keeps the street down for the close)
      // 1 corridor
      const c = on ? smooth(U.prog(t, T.c1 + 0.1, T.c1 + 0.9)) : 0, cf = smooth(U.prog(t, T.c1 + 1.7, T.c1 + 2.5));
      corrM.visible = c > 0.01 && cf < 0.99; corrM.scale.z = Math.max(0.001, c * (1 - cf));   // draws in along the house, then shrinks away
      // 2 stairs: rise red in the middle, slide to the side wall turning orange, then fade into the real stairs
      const st = on ? U.prog(t, T.c2 + 0.2, T.c2 + 0.8) : 0, sl = smooth(U.prog(t, T.c2 + 2.0, T.c2 + 3.2)), sf = U.prog(t, T.c2 + 3.4, T.c2 + 4.0);
      stair.set(st * (1 - sf)); stair.m.position.x = U.lerp(stairHome.x, stairSide.x, sl); stair.m.position.z = U.lerp(stairHome.z, stairSide.z, sl);
      stair.m.material.color.copy(red).lerp(orange, sl); stair.m.material.opacity = 0.85 * (1 - sf);
      // 3 windows: only the front window first; the others pop in, then air flows through
      if (on && t >= T.w1 && t < T.f1) { const wi = U.prog(t, T.w2, T.w2 + 0.6); S0.windows.forEach((w, i) => { if (i === 0) return; w.g.visible = wi > 0.01; w.g.scale.set(1, Math.max(0.001, U.easeOut(wi)), 1); });
        house.glowWindows(1.4 * U.bump(t, T.w2 + 0.5, 0.6)); }
      air.forEach((a, i) => a.set(on && t < T.f1 + 0.4 ? U.prog(t, T.w2 + 0.8 + i * 0.25, T.w2 + 1.8 + i * 0.25) * (1 - U.prog(t, T.f1, T.f1 + 0.4)) : 0));
      // 4 next floor: red ghost storey, then normal with orange columns rising through the house
      const gi = on ? U.prog(t, T.f1 + 0.1, T.f1 + 0.7) * (1 - U.prog(t, T.d1 - 0.4, T.d1)) : 0, ok4 = t > T.f2 + 0.8;
      ghost.set(gi, ok4 ? 0 : 1); ghost.slab.material.color.set(ok4 ? '#FFFFFF' : '#F2A08F');
      cols.set(on ? U.prog(t, T.f2 + 0.8, T.f2 + 2.2) * (1 - U.prog(t, T.d1 - 0.4, T.d1)) : 0);
      // 5 doors: A opens into the passage, B swings into it → clash (red, a small shake) → B turns away, A finishes
      const dv = on && t >= T.d1 - 0.1; leafOf(DA).material = leafOf(DB).material = dv ? leafMat : origMat;
      if (dv) { const a1 = smooth(U.prog(t, T.d1 + 0.1, T.d1 + 1.1)), b1 = smooth(U.prog(t, T.d1 + 0.6, T.d1 + 1.5)), fix = smooth(U.prog(t, T.d2 + 0.4, T.d2 + 1.5));
        const hit = U.bump(t, T.d1 + 1.6, 0.5) * (1 - fix), shake = Math.sin(t * 60) * 0.04 * hit;
        // tips almost meet mid-passage: A at 40°, B at −55° → then A opens fully against the wall, B turns away into the bedroom
        DA.pv.visible = DB.pv.visible = true;
        DA.pv.rotation.y = DA.a0 + ang(5 + 35 * a1 + 50 * fix) + shake; DB.pv.rotation.y = DB.a0 + ang(-5 - 50 * b1 * (1 - fix) + 70 * fix) - shake;
        const clash = t > T.d1 + 1.4 && fix < 0.5; leafMat.color.copy(clash ? red : orange); leafMat.emissive.copy(clash ? red : orange); leafMat.emissiveIntensity = clash ? 0.5 + 0.5 * hit : 0.2; }
    },
    draw(t) {
      env.chapterCard(t, 5, 'Mistakes to avoid', from + 0.4);
      // counter card: the five mistakes as they're named; current one highlighted, fixed ones ticked
      const a = U.prog(t, T.c1 - 0.5, T.c1) * (1 - U.prog(t, to - 0.5, to)); if (a <= 0) return;
      const shown = ITEMS.reduce((n, [, t0]) => n + U.easeOut(U.prog(t, t0 - 0.1, t0 + 0.3)), 0), ch = 125 + Math.max(1, shown) * 92 - 32;   // card grows with the list
      ctx.save(); ctx.globalAlpha = a; env.card(90, 300, 610, ch, 1);
      O.text('5 MISTAKES ON SMALL PLOTS', 135, 350, 24, '#FFB37E', 800, 'left', 1, 'Inter', 5);
      ITEMS.forEach(([label, t0], i) => { const ia = U.prog(t, t0 - 0.1, t0 + 0.3); if (ia <= 0) return; const y = 425 + i * 92, cur = t >= t0 && (i === 4 || t < ITEMS[i + 1][1]), done = t > FIXED[i];
        ctx.save(); ctx.globalAlpha = a * ia * (cur ? 1 : done ? 0.75 : 0.55); ctx.fillStyle = done ? BRAND.orange : cur ? RED : 'rgba(255,255,255,0.25)';
        ctx.beginPath(); ctx.arc(160, y, 26, 0, 7); ctx.fill(); ctx.restore();
        O.text(done ? '✓' : String(i + 1), 160, y + 1, 30, '#FFFFFF', 800, 'center', a * ia, 'Inter');
        O.text(label, 205, y, cur ? 46 : 42, '#FFFFFF', 700, 'left', a * ia * (cur ? 1 : 0.8), 'Cormorant');
        if (cur && !done) env.ring([160, y], t, t0, RED, 10, 60); });
      ctx.restore();
      // 3: red X marks on the walls without windows, before the windows arrive
      const xa = U.prog(t, T.w1 + 0.2, T.w1 + 0.5) * (1 - U.prog(t, T.w2, T.w2 + 0.4));
      if (xa > 0) [[1, 21, 4], [19, 16.5, 4], [10, 29, 4]].forEach((p) => { const [x, y] = env.scr(...p), r = 26; ctx.save(); ctx.globalAlpha = xa; ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore(); });
      // clash burst between the two doors
      env.ring(env.scr(11.4, 17.4, 2.5), t, T.d1 + 1.45, RED, 20, 220); env.ring(env.scr(11.4, 17.4, 2.5), t, T.d1 + 1.6, RED, 10, 140);
      // red flashes when each mistake lands
      [T.c1 + 0.3, T.c2 + 0.3, T.w1 + 0.3, T.f1 + 0.2, T.d1 + 1.5].forEach((tt) => { const b = U.bump(t, tt, 0.12); if (b > 0.01) { ctx.save(); ctx.globalAlpha = 0.08 * b; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1920, 1080); ctx.restore(); } });
    },
  };
}
