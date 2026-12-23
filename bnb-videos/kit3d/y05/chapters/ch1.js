// Y05 Chapter 1 — Why plan Vaastu early (S1_1 … S1_7).
// The four things Vaastu talks about light up in their zones (entrance, kitchen, bedrooms, water) → "the first drawing" card →
// "move the kitchen": a ghost kitchen slides to another corner, the clean drain pipe is replaced by a long red re-route, window + exhaust flash red →
// "move the main door": the door pad jumps, living / parking / stairs flash red with ripple rings → everything settles back clean, teal tick,
// and a "Decide on day one" card fills in on the voice (family wishes · consultant · plot direction · road side).
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const w = (id, word, n) => tl.word(id, word, n), st = (id) => tl.start(id);
  const RED = '#D93A2B', TEAL = '#1FA99A';

  const B = {
    entrance: w('S1_1', 'entrance'), kitchen: w('S1_1', 'kitchen'), bedrooms: w('S1_1', 'bedrooms'), water: w('S1_1', 'water'),
    first: w('S1_2', 'first'), later: w('S1_3', 'changed'), moves: w('S1_3', 'moves'),
    moveK: st('S1_4'), kitch: w('S1_4', 'kitchen'), plumbing: w('S1_4', 'plumbing'), window: w('S1_4', 'window'), exhaust: w('S1_4', 'exhaust'),
    moveD: st('S1_5'), door: w('S1_5', 'door'), living: w('S1_5', 'living'), parking: w('S1_5', 'parking'), stairs: w('S1_5', 'staircase'),
    clean: st('S1_6'), family: w('S1_6', 'family'), day: w('S1_6', 'day'),
    consultant: w('S1_7', 'consultant'), direction: w('S1_7', 'direction'), road: w('S1_7', 'road'),
  };

  // ---- 3D props (ride on the house root, so they sit on the lifted tile)
  const strip = (x0, y0, x1, y1, color, z = 0.32) => { const mat = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: 0.55, depthWrite: false });
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.12, y1 - y0), mat); m.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 3; m.visible = false; env.house.root.add(m);
    return { m, set(p, op = 0.7) { m.visible = p > 0.01; mat.opacity = op * U.clamp(p); } }; };
  // ghost kitchen block (red tint) that slides from the SE corner to the far NW corner
  const ghostMat = new THREE.MeshStandardMaterial({ color: '#F09A82', transparent: true, opacity: 0.0, roughness: 0.5, emissive: new THREE.Color(RED), emissiveIntensity: 0.35 });
  const ghost = new THREE.Mesh(new THREE.BoxGeometry(10, 1.6, 10), ghostMat); ghost.castShadow = true; ghost.visible = false; env.house.root.add(ghost);
  const ghostEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10, 1.6, 10)), new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: 0 })); ghost.add(ghostEdge);
  const K0 = [6, 9], K1 = [22, 31.5];
  // clean drain line from the kitchen sink to the front drain, and the long red re-route from the moved kitchen
  const pipeOK = env.ov.pipe([[3, 9.5, 0.5], [2.2, 6, 0.5], [2.2, 2.2, 0.5], [6, 1.6, 0.5]], TEAL, 0.22);
  const pipeBad = env.ov.pipe([[22, 31.5, 0.5], [22, 26, 0.5], [16, 19.5, 0.5], [9, 15.5, 0.5], [3.5, 11, 0.5], [2.2, 6, 0.5], [2.2, 2.2, 0.5], [6, 1.6, 0.5]], RED, 0.26);
  // main-door pad that jumps from the east (road) wall to the south wall
  const doorPad = strip(-1.6, -0.9, 1.6, 0.9, BRAND.orange, 0.36); doorPad.m.position.copy(env.W(16.5, 3.4, 0.36));
  const D0 = [16.5, 3.4], D1 = [0.2, 19.5];
  const redLiving = strip(11.3, 4.3, 23.7, 13.7, RED), redPark = strip(0.6, 0.3, 29.4, 3.6, RED), redStairs = strip(1.3, 14.3, 6.7, 24.7, RED);
  const tealAll = strip(1.3, 4.3, 28.7, 37.7, TEAL, 0.3);
  // the four things, as warm floor pads in their rooms (zone tiles alone read faintly from this height)
  const fourPads = [[[13.5, 4.3, 19.5, 8.5]], [[1.3, 4.3, 10.7, 13.7]], [[1.3, 25.3, 14.7, 37.7], [15.3, 25.3, 28.7, 37.7]], [[24.3, 0.5, 28.7, 3.4]]].map((rs) => rs.map((rc) => strip(...rc, BRAND.orange)));

  const inWin = (t) => t >= from && t < to;
  const aim = (x, y, z, s, yaw, pitch, sx = 1180, sy = 560) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const WHOLE = aim(15, 20, 1, 14.2, -0.78, 0.68, 1110, 570), WHOLE2 = aim(15, 20, 1, 14.8, -0.82, 0.68, 1110, 570);
  const KIT = aim(11, 14, 1, 18.5, -0.84, 0.62, 1160, 560), KIT2 = aim(11, 14, 1, 19.5, -0.88, 0.62, 1160, 560);
  const DR = aim(13, 14, 1, 17, -0.74, 0.62, 1170, 560), DR2 = aim(13, 14, 1, 17.8, -0.7, 0.62, 1170, 560);
  const END = aim(15, 20, 1, 14.6, -0.8, 0.7, 1200, 570), END2 = aim(15, 20, 1, 15.4, -0.84, 0.7, 1200, 570);
  const keys = [
    env.HOLD(from + 0.6, WHOLE), env.HOLD(B.later + 1.6, WHOLE2),        // whole plot: the four things, the first drawing
    env.HOLD(B.moveK - 0.3, KIT), env.HOLD(B.moveD - 0.9, KIT2),         // push toward the kitchen corner for the kitchen ripple
    env.HOLD(B.moveD + 0.3, DR), env.HOLD(B.clean - 0.8, DR2),           // door ripple: front + living + stairs
    env.HOLD(B.clean + 0.5, END), env.HOLD(to + 0.6, END2),              // clean plan, card on the left
  ];

  const kitchenOut = (t) => smooth(U.prog(t, B.kitch, B.kitch + 1.3)) * (1 - smooth(U.prog(t, B.clean, B.clean + 1.2)));
  const doorOut = (t) => smooth(U.prog(t, B.door - 0.2, B.door + 0.7)) * (1 - smooth(U.prog(t, B.clean, B.clean + 1.2)));

  return {
    from, to, keys,
    words: ['entrance', 'kitchen', 'bedrooms', 'water', 'first', 'drawing', 'plumbing', 'window', 'exhaust', 'door', 'parking', 'staircase', 'day', 'one', 'consultant', 'direction', 'road'],
    update(t) {
      if (!inWin(t)) { ghost.visible = false; pipeOK.set(0); pipeBad.set(0); doorPad.set(0); [redLiving, redPark, redStairs, tealAll].forEach((s) => s.set(0)); fourPads.flat().forEach((s) => s.set(0)); return; }
      // the four things, lit in their traditional zones, then fade before the first-drawing card
      const four = 1 - U.prog(t, B.first + 1.2, B.first + 2.0);
      [['E', B.entrance], ['SE', B.kitchen], ['SW', B.bedrooms], ['NE', B.water]].forEach(([z, t0], i) => { const a = U.prog(t, t0 - 0.1, t0 + 0.35) * four; env.Z.glow(z, a); fourPads[i].forEach((pd) => pd.set(a, 0.55)); });
      // move the kitchen
      const kIn = U.prog(t, B.moveK, B.moveK + 0.5) * (1 - U.prog(t, B.clean + 0.6, B.clean + 1.4)), kx = kitchenOut(t);
      ghost.visible = kIn > 0.01; ghostMat.opacity = 0.78 * kIn; ghostEdge.material.opacity = kIn;
      ghost.position.copy(env.W(U.lerp(K0[0], K1[0], kx), U.lerp(K0[1], K1[1], kx), 0.8 + 1.2 * Math.sin(Math.PI * U.clamp(kx))));
      pipeOK.set(U.prog(t, B.moveK - 0.2, B.moveK + 0.4) * (1 - U.prog(t, B.plumbing - 0.1, B.plumbing + 0.3)) + U.prog(t, B.clean + 0.8, B.clean + 1.6), 0.5);
      pipeBad.set(U.prog(t, B.plumbing - 0.1, B.plumbing + 1.0) * (1 - U.prog(t, B.clean, B.clean + 0.8)), 0.6 + 0.4 * Math.sin(t * 7));
      // move the main door: pad jumps, linked areas flash red
      const dIn = U.prog(t, B.moveD - 0.3, B.moveD + 0.2) * (1 - U.prog(t, B.clean + 0.8, B.clean + 1.4)), dx = doorOut(t);
      doorPad.set(dIn, 0.95); doorPad.m.position.copy(env.W(U.lerp(D0[0], D1[0], dx), U.lerp(D0[1], D1[1], dx), 0.36 + 1.5 * Math.sin(Math.PI * U.clamp(dx))));
      doorPad.m.rotation.y = (Math.PI / 2) * dx;
      const fade = 1 - U.prog(t, B.clean, B.clean + 0.8), pulse = (t0) => U.prog(t, t0 - 0.1, t0 + 0.3) * fade * (0.75 + 0.25 * Math.sin(t * 6));
      redLiving.set(pulse(B.living), 0.62); redPark.set(pulse(B.parking), 0.62); redStairs.set(pulse(B.stairs), 0.62);
      // clean again: a soft teal wash over the plan
      tealAll.set(U.bump(t, B.clean + 1.2, 0.9), 0.32);
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 1, 'Plan it early', from + 0.4);
      // zone tags for the four things
      const four = 1 - U.prog(t, B.first + 1.2, B.first + 2.0);
      [['entrance', 'E', B.entrance], ['kitchen', 'SE', B.kitchen], ['bedrooms', 'SW', B.bedrooms], ['water', 'NE', B.water]].forEach(([s, z, t0]) => {
        const a = U.prog(t, t0, t0 + 0.3) * four; if (a <= 0) return; const [x, y] = env.Z.label(z); const p = env.scr(x, y, 2.5);
        env.ring(p, t, t0, BRAND.orange, 10, 110); O.tag(s, p[0], p[1] - 34, 32, '#fff', BRAND.orange, a, U.backOut(U.prog(t, t0, t0 + 0.35))); });
      // the first drawing card (+ "changed later" line)
      const fa = U.prog(t, B.first - 0.2, B.first + 0.3) * (1 - U.prog(t, B.moveK - 0.2, B.moveK + 0.2));
      if (fa > 0) { env.card(70, 300, 700, 190, fa); O.text('THE FIRST DRAWING', 110, 345, 24, '#FFB37E', 800, 'left', fa, 'Inter', 6);
        O.text('entrance · kitchen · bedrooms · water', 110, 398, 38, env.INK, 700, 'left', fa, 'Cormorant');
        const la = fa * U.prog(t, B.later, B.later + 0.3); O.text('change them later → everything moves', 112, 448, 24, '#FF8A7A', 800, 'left', la, 'Inter', 1); }
      // move-the-kitchen card + red tags
      const ka = U.prog(t, B.moveK, B.moveK + 0.3) * (1 - U.prog(t, B.moveD - 0.3, B.moveD));
      if (ka > 0) { env.card(70, 300, 600, 130, ka); O.text('Move the kitchen…', 110, 360, 56, env.INK, 700, 'left', ka, 'Cormorant'); O.text('PIPES · WINDOW · EXHAUST MOVE TOO', 112, 405, 22, '#FF8A7A', 800, 'left', ka, 'Inter', 3); }
      const kx = kitchenOut(t); if (kx > 0.02) { const p0 = env.scr(K0[0], K0[1], 0.5), p1 = env.scr(K1[0], K1[1], 0.5); env.ring(p0, t, B.kitch + 0.1, RED, 14, 150); env.ring(p1, t, B.kitch + 1.2, RED, 14, 150); }
      [['plumbing re-routed', [13, 18, 1], B.plumbing], ['window', [6, 4, 3], B.window], ['exhaust', [1, 9, 3], B.exhaust]].forEach(([s, pt, t0]) => {
        const a = U.prog(t, t0, t0 + 0.25) * (1 - U.prog(t, B.moveD - 0.3, B.moveD)); if (a <= 0) return; const p = env.scr(...pt); env.ring(p, t, t0, RED, 10, 100);
        const flash = 0.75 + 0.25 * Math.sin(t * 9); O.tag(s, p[0], p[1] - 30, 30, '#fff', RED, a * flash, U.backOut(U.prog(t, t0, t0 + 0.3))); });
      // move-the-door card + tags
      const da = U.prog(t, B.moveD, B.moveD + 0.3) * (1 - U.prog(t, B.clean - 0.2, B.clean + 0.2));
      if (da > 0) { env.card(70, 300, 600, 130, da); O.text('Move the main door…', 110, 360, 56, env.INK, 700, 'left', da, 'Cormorant'); O.text('LIVING · PARKING · STAIRS CHANGE', 112, 405, 22, '#FF8A7A', 800, 'left', da, 'Inter', 3); }
      const dx = doorOut(t); if (dx > 0.02) { env.ring(env.scr(D0[0], D0[1], 0.5), t, B.door, RED, 14, 140); env.ring(env.scr(D1[0], D1[1], 0.5), t, B.door + 0.7, RED, 14, 140); }
      [['living', [17.5, 9, 1], B.living], ['parking', [24, 1.8, 1], B.parking], ['stairs', [4, 19.5, 1], B.stairs]].forEach(([s, pt, t0]) => {
        const a = U.prog(t, t0, t0 + 0.25) * (1 - U.prog(t, B.clean - 0.2, B.clean + 0.2)); if (a <= 0) return; const p = env.scr(...pt); env.ring(p, t, t0, RED, 12, 150);
        O.tag(s, p[0], p[1] - 30, 30, '#fff', RED, a, U.backOut(U.prog(t, t0, t0 + 0.3))); });
      // clean plan: teal tick, then the day-one card fills in on the voice
      const ta = U.prog(t, B.clean + 0.9, B.clean + 1.2) * (1 - U.prog(t, B.clean + 2.6, B.clean + 3.1));
      if (ta > 0) { const c = env.scr(15, 21, 2); const s = U.backOut(U.prog(t, B.clean + 0.9, B.clean + 1.3)); ctx.save(); ctx.globalAlpha *= ta; ctx.translate(c[0], c[1]); ctx.scale(s, s);
        ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(0, 0, 58, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-6, 20); ctx.lineTo(26, -18); ctx.stroke(); ctx.restore(); }
      const ca = U.prog(t, B.day - 0.3, B.day + 0.2) * (1 - U.prog(t, to - 0.5, to));
      if (ca > 0) { const items = [["your family's wishes", B.family], ['consultant in the first meeting', B.consultant], ['plot direction', B.direction], ['road side', B.road]];
        const n = items.filter(([, t0]) => t > t0 - 0.15).length, h = 150 + 56 * Math.max(1, n);
        env.card(70, 280, 640, h, ca); O.text('Decide on day one', 110, 340, 60, env.INK, 700, 'left', ca, 'Cormorant');
        ctx.save(); ctx.globalAlpha *= ca; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 368, 150 * U.easeOut(U.prog(t, B.day, B.day + 0.5)), 4); ctx.restore();
        items.forEach(([s, t0], i) => { const a = ca * U.prog(t, t0 - 0.15, t0 + 0.25); if (a <= 0) return; const y = 418 + i * 56;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 16, 32, 32, 6); ctx.stroke();
          const k = U.prog(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(117, y); ctx.lineTo(117 + 7 * Math.min(1, k * 2), y + 7 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(124 + 13 * (k - 0.5) * 2, y + 7 - 16 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 160, y + 2, 36, env.INK, 700, 'left', a, 'Cormorant'); env.ring([126, y], t, t0, TEAL, 6, 40); }); }
    },
  };
}
