// Y05 Chapter 3 — Kitchen (S3_1 … S3_7).
// SE zone + kitchen glow with a "traditional guidance · often south-east" card → push into the kitchen → a growing checklist:
// window (morning light patch + smoke out), cross-ventilation (air arrow), stove away from the door (red draft first, stove slides),
// sink near the plumbing line (blue pipe lights up) → pull back, warm morning light in the corner, "good Vaastu + good planning often agree".
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id);
  const RED = '#D93A2B', TEAL = '#1E9C8C', BLUE = '#3B7FC4';

  // ---- beats (seconds, from the voice)
  const B = {
    kitchen: w('S3_1', 'kitchen'), se: st('S3_1') + 3.4, rules: st('S3_2'),
    window: w('S3_3', 'window'), daylight: w('S3_3', 'daylight'), smoke: w('S3_3', 'smoke'),
    cross: st('S3_4'), stove: w('S3_5', 'stove'), door: w('S3_5', 'door'), draft: w('S3_5', 'draft'),
    sink: w('S3_6', 'sink'), plumbing: w('S3_6', 'plumbing'),
    agree: st('S3_7'), same: w('S3_7', 'same'), bright: w('S3_7', 'bright'), morning: w('S3_7', 'morning'),
  };
  const inWin = (t) => t >= from && t < to;

  // ---- 3D props (ride with the house on the lifted tile)
  const flat = (x0, y0, x1, y1, color, z = 0.7) => { const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), mat); m.rotation.x = -Math.PI / 2; m.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 6; m.visible = false; env.house.root.add(m);
    return { m, set(a) { m.visible = a > 0.01; mat.opacity = a; } }; };
  // morning light pooling in from the east window (y = 4, x 3–8) and the south window (x = 1)
  const patchE = flat(3.2, 4.4, 8.0, 8.4, '#FFC060'), patchS = flat(1.4, 6.0, 4.4, 10.0, '#FFD080');
  // smoke leaving through the east window (soft grey arrows)
  const smoke = [[4.4, 9], [6.6, 9.6]].map(([x, y]) => env.ov.arrow([x, y, 3.4], [x - 0.2, 0.6, 4.4], '#9A8F86', 0.14));
  // cross-ventilation: in through the south window, across the kitchen, out through the living-room door
  const cross = env.ov.arrow([-2.2, 8, 2.4], [13.4, 8.6, 2.4], BRAND.orange, 0.18);
  // stove marker (starts next to the door, slides to the far end of the counter) + a red draft arrow through the door
  const stoveG = new THREE.Group(); env.house.root.add(stoveG); stoveG.visible = false;
  const stoveMat = new THREE.MeshStandardMaterial({ color: '#3E2C22', roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0 });
  { const top = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.25, 1.4), stoveMat); top.castShadow = true; stoveG.add(top);
    const flameMat = new THREE.MeshBasicMaterial({ color: '#FF9A2E', toneMapped: false });
    [-0.45, 0.45].forEach((dx) => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 12), flameMat); f.position.set(dx, 0.4, 0); stoveG.add(f); }); }
  const STOVE_A = [8.6, 9.0], STOVE_B = [2.3, 12.4];   // A: right by the door (x = 11, y ≈ 9) · B: far end of the counter along the outer wall
  const draft = env.ov.arrow([14.2, 9, 2.2], [8.9, 9, 2.2], RED, 0.17);
  // plumbing line: sink at the near end of the counter → along the outer wall → out to the drain at the plot edge
  const pipe = env.ov.pipe([[2.3, 6.4, 3.0], [2.3, 6.4, 0.5], [0.4, 6.4, 0.45], [0.4, 3.2, 0.45], [0.4, 0.6, 0.45]], BLUE, 0.2);
  const sinkG = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 1.2), new THREE.MeshStandardMaterial({ color: '#CFE3F2', roughness: 0.3, emissive: new THREE.Color(BLUE), emissiveIntensity: 0 }));
  sinkG.position.copy(env.W(2.3, 6.4, 3.05)); sinkG.visible = false; env.house.root.add(sinkG);

  // ---- camera: frame a plan point at a screen point (solve tx/ty for the lens)
  const aim = (x, y, z, s, yaw, pitch, sx = 1180, sy = 560) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const WHOLE = aim(15, 20, 1, 14.5, -0.78, 0.7, 1120, 560), WHOLE2 = aim(15, 20, 1, 15.2, -0.82, 0.7, 1120, 560);
  const SE = aim(7, 9, 1, 21, -0.86, 0.66, 1200, 560), SE2 = aim(7, 9, 1, 22, -0.9, 0.66, 1200, 560);
  const KIT = aim(6, 9, 1.5, 40, -0.94, 0.62, 1180, 540), KIT2 = aim(6, 9, 1.5, 42, -0.98, 0.62, 1180, 540);
  const KIT3 = aim(5.8, 9.5, 1.5, 41, -1.02, 0.6, 1180, 540), KIT4 = aim(5.8, 9.5, 1.5, 42.5, -1.06, 0.6, 1180, 540);
  const END = aim(8, 11, 1, 18.5, -0.86, 0.68, 1200, 560), END2 = aim(8, 11, 1, 19.5, -0.9, 0.68, 1200, 560);
  const keys = [
    env.HOLD(from + 0.6, WHOLE), env.HOLD(B.kitchen - 0.7, WHOLE2),        // whole plan with the compass ring
    env.HOLD(B.kitchen + 0.6, SE), env.HOLD(B.rules - 0.6, SE2),           // SE corner glows
    env.HOLD(B.rules + 0.7, KIT), env.HOLD(B.stove - 0.9, KIT2),           // into the kitchen: window, smoke, cross-ventilation
    env.HOLD(B.stove + 0.3, KIT3), env.HOLD(B.agree - 0.6, KIT4),          // stove + sink
    env.HOLD(B.agree + 0.8, END), env.HOLD(to + 0.4, END2),                // pull back: warm morning corner
  ];

  return {
    from, to, keys,
    words: ['kitchen', 'south-east', 'window', 'daylight', 'smoke', 'cross-ventilation', 'stove', 'door', 'draft', 'sink', 'plumbing', 'vaastu', 'planning', 'same', 'morning'],
    update(t) {
      const on = inWin(t);
      if (!on) { patchE.set(0); patchS.set(0); smoke.forEach((a) => a.set(0)); cross.set(0); stoveG.visible = false; draft.set(0); pipe.set(0); sinkG.visible = false; return; }
      const out = 1 - U.prog(t, to - 0.6, to);
      // SE zone + the kitchen room glow (zones are reset each frame by the framework)
      const se = U.prog(t, B.kitchen - 0.2, B.kitchen + 0.5) * (1 - 0.55 * U.prog(t, B.rules, B.rules + 0.8)) * out;
      env.Z.glow('SE', se);
      // window: morning light pools in, then lifts again for the closing warm corner
      const lp = Math.max(U.prog(t, B.daylight - 0.2, B.daylight + 0.6) * (1 - U.prog(t, B.agree - 0.8, B.agree)), U.prog(t, B.bright - 0.4, B.bright + 0.6)) * out;
      patchE.set(0.85 * lp * (0.92 + 0.08 * Math.sin(t * 2))); patchS.set(0.7 * lp);
      smoke.forEach((a, i) => a.set(U.prog(t, B.smoke - 0.1 + i * 0.25, B.smoke + 0.7 + i * 0.25) * (1 - U.prog(t, B.stove - 0.6, B.stove))));
      cross.set(U.prog(t, B.cross, B.cross + 1.0) * (1 - U.prog(t, B.stove - 0.4, B.stove + 0.1)));
      // stove: red draft through the door first, then the stove slides to the far end of the counter
      const sv = U.prog(t, B.stove - 0.3, B.stove + 0.1) * out; stoveG.visible = sv > 0.01; stoveG.scale.setScalar(Math.max(0.001, U.backOut(sv)));
      const mv = smooth(U.prog(t, B.draft + 0.4, B.draft + 1.5)); stoveG.position.copy(env.W(U.lerp(STOVE_A[0], STOVE_B[0], mv), U.lerp(STOVE_A[1], STOVE_B[1], mv), 3.15));
      stoveMat.emissiveIntensity = 0.5 * U.bump(t, B.draft + 1.5, 0.5);
      draft.set(U.prog(t, B.door - 0.1, B.door + 0.5) * (1 - U.prog(t, B.draft + 0.9, B.draft + 1.4)));
      // sink + plumbing line
      const sk = U.prog(t, B.sink - 0.2, B.sink + 0.2) * out; sinkG.visible = sk > 0.01; sinkG.scale.setScalar(Math.max(0.001, U.backOut(sk)));
      sinkG.material.emissiveIntensity = 0.5 * U.bump(t, B.plumbing + 0.3, 0.6);
      pipe.set(U.prog(t, B.plumbing - 0.1, B.plumbing + 0.8) * out, 0.45 + 0.35 * U.bump(t, B.plumbing + 0.8, 0.6));
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 3, 'Kitchen', from + 0.4);
      const out = 1 - U.prog(t, to - 0.6, to);
      // direction card: traditional guidance, not a rule
      const da = U.prog(t, B.kitchen + 0.2, B.kitchen + 0.6) * (1 - U.prog(t, B.rules + 0.6, B.rules + 1.0));
      if (da > 0) { env.card(70, 300, 640, 170, da); O.text('TRADITIONAL GUIDANCE', 112, 346, 22, '#FFB37E', 800, 'left', da, 'Inter', 5);
        O.text('often south-east', 110, 400, 60, env.INK, 700, 'left', da, 'Cormorant'); O.text('confirm with your consultant', 112, 446, 22, 'rgba(255,255,255,0.7)', 600, 'left', da, 'Inter', 1);
        const c = env.scr(...env.Z.label('SE'), 1); env.ring(c, t, B.kitchen + 0.1, BRAND.orange, 14, 170);
        const tp = env.scr(6, 9, 4); O.tag('SE', tp[0], tp[1] - 40, 34, '#fff', BRAND.orange, da, U.backOut(da)); }
      // practical checklist, one tick per rule
      const items = [['Window', 'DAYLIGHT + SMOKE OUT', B.window], ['Cross-ventilation', 'IF YOU CAN', B.cross], ['Stove away from the door', 'NO DRAFT ON THE FLAME', B.stove], ['Sink near the plumbing', 'SHORT PIPE RUN', B.sink]];
      const ca = U.prog(t, B.rules + 0.6, B.rules + 1.0) * (1 - U.prog(t, B.agree + 0.6, B.agree + 1.0));
      if (ca > 0) { const n = items.filter(([, , t0]) => t > t0 - 0.25).length;
        env.card(70, 300, 640, 92 + 74 * Math.max(1, n), ca); O.text('PRACTICAL RULES · ANY DIRECTION', 112, 346, 22, '#FFB37E', 800, 'left', ca, 'Inter', 4);
        items.forEach(([s, sub, t0], i) => { const a = ca * U.prog(t, t0 - 0.25, t0 + 0.15); if (a <= 0) return; const y = 400 + i * 74;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 18, 36, 36, 6); ctx.stroke();
          const k = U.prog(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(118 + 8 * Math.min(1, k * 2), y + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(126 + 14 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(s, 166, y - 2, 40, env.INK, 700, 'left', a, 'Cormorant'); O.text(sub, 168, y + 28, 18, '#FFB37E', 800, 'left', a, 'Inter', 3); env.ring([128, y], t, t0, TEAL, 6, 40); }); }
      // tags in the room
      const ta = (t0, t1) => U.prog(t, t0, t0 + 0.3) * (1 - U.prog(t, t1 - 0.3, t1));
      let a = ta(B.daylight, B.cross); if (a > 0) { const p = env.scr(5.5, 4, 4.6); O.tag('morning light', p[0], p[1] - 34, 30, '#fff', BRAND.orange, a, U.backOut(a)); }
      a = ta(B.smoke + 0.2, B.stove - 0.4); if (a > 0) { const p = env.scr(5.2, 1.4, 5.6); O.tag('smoke out', p[0], p[1] - 30, 30, '#fff', env.DEEP, a, U.backOut(a)); }
      a = ta(B.cross + 0.3, B.stove - 0.3); if (a > 0) { const p = env.scr(6, 8.3, 4.2); O.tag('air across', p[0], p[1] - 34, 30, '#fff', BRAND.orange, a, U.backOut(a)); }
      a = ta(B.door, B.draft + 1.2); if (a > 0) { const p = env.scr(11, 9, 4.2); O.tag('✗ draft from the door', p[0] + 20, p[1] - 40, 30, '#fff', RED, a, U.backOut(a)); }
      a = ta(B.draft + 1.4, B.sink - 0.2); if (a > 0) { const p = env.scr(2.3, 12.4, 4.6); O.tag('✓ stove at the far end', p[0], p[1] - 36, 30, '#fff', TEAL, a, U.backOut(a)); }
      a = ta(B.plumbing + 0.2, B.agree + 0.6); if (a > 0) { const p = env.scr(1.2, 5.6, 4.2); O.tag('✓ short pipe run', p[0], p[1] - 36, 30, '#fff', BLUE, a, U.backOut(a)); }
      // closing tag: good Vaastu + good planning often agree
      a = U.prog(t, B.same, B.same + 0.4) * out;
      if (a > 0) { const p = env.scr(6, 9, 5); env.ring(p, t, B.same, TEAL, 14, 160);
        env.card(70, 300, 680, 150, a); O.text('Often the same answer', 110, 362, 58, env.INK, 700, 'left', a, 'Cormorant'); O.text('GOOD VAASTU + GOOD PLANNING', 112, 412, 22, '#7FE3D2', 800, 'left', a, 'Inter', 4);
        const mb = U.prog(t, B.morning, B.morning + 0.4) * out; if (mb > 0) O.tag('bright · airy · morning light', p[0], p[1] - 70, 32, '#fff', TEAL, mb, U.backOut(mb)); }
    },
  };
}
