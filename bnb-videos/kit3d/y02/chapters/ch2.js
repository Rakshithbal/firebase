// Y02 Chapter 2 — Ground floor (S2_1 … S2_12).
// The first floor floats up out of frame; the ground floor rebuilds room by room with a zoom + one big card per room
// (living; kitchen + dining with a "family flow" loop; downstairs bedroom + toilet) → a red corridor strip appears top-down and
// shrinks away, the real door-to-door connections glow → front setback with scooter and a dashed car outline + "measure your car".
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id);
  const RED = '#D93A2B';
  const G = env.house.storeys[0];

  // ---- beats (seconds, from the voice)
  const B = {
    lift: st('S2_1') + 0.1,
    living: w('S2_2', 'living'), kitchen: w('S2_4', 'kitchen'), dining: w('S2_4', 'dining'), flow: w('S2_5', 'open'),
    bedroom: w('S2_6', 'bedroom'), toilet: w('S2_7', 'toilet'),
    corridor: w('S2_8', 'long'), corrGone: st('S2_10') + 1.2, direct: w('S2_9', 'directly'), passage: w('S2_9', 'passage'),
    front: st('S2_11'), gate: w('S2_11', 'gate'), parking: w('S2_11', 'parking'), measure: w('S2_12', 'measure'), car: w('S2_12', 'car'),
  };
  // plan order: Living, Stairs, Kitchen, Dining, Bedroom, Toilet
  const RT = [B.living, B.living + 0.35, B.kitchen, B.dining, B.bedroom, B.toilet];
  const TEAR = [B.lift + 0.1, B.lift + 0.9];   // the old interior sinks away under cover of the lift

  // ground storey progress per room: tear-down, then rebuild in voice order
  const roomP = (t, i) => (t < TEAR[1] + 0.15 ? 1 - U.prog(t, TEAR[0] + i * 0.05, TEAR[1] + i * 0.05) : U.prog(t, RT[i] - 0.05, RT[i] + 0.35));
  function setGround(t) {
    const pr = RT.map((_, i) => roomP(t, i));
    G.rooms.forEach((r, i) => r.set(pr[i]));
    G.walls.forEach((wl) => wl.set(wl.own < 0 ? 1 : pr[wl.own]));
    G.furniture.forEach((f) => f.set(t < TEAR[1] + 0.15 ? pr[f.room] : U.prog(t, RT[f.room] + 0.15, RT[f.room] + 0.55)));
    const dp = t < TEAR[1] + 0.15 ? 1 - U.prog(t, TEAR[0], TEAR[1]) : U.prog(t, B.toilet + 0.3, B.toilet + 0.8);
    G.doors.forEach((d, i) => d.set(i === 0 ? 1 : dp));
    G.windows.forEach((wn) => wn.set(1));
    if (G.slab) G.slab.visible = true;
  }

  // ---- 3D props (on the lifted hero tile)
  const strip = (x0, y0, x1, y1, color, dashed) => { const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: 0.55, depthWrite: false });
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.12, y1 - y0), mat); m.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, 0.32)); g.add(m);
    let line = null; if (dashed) { const e = new THREE.EdgesGeometry(new THREE.BoxGeometry(x1 - x0, 0.02, y1 - y0)); line = new THREE.LineSegments(e, new THREE.LineDashedMaterial({ color, dashSize: 0.9, gapSize: 0.6, transparent: true, opacity: 0 })); line.computeLineDistances(); line.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, 0.42)); g.add(line); }
    g.visible = false; env.house.root.add(g); return { g, set(p, op = 0.8, sy = 1) { g.visible = p > 0.01; mat.opacity = op * U.clamp(p); if (line) line.material.opacity = U.clamp(p); m.scale.z = Math.max(0.001, sy); } }; };
  const corr = strip(14.2, 5.6, 15.8, 36.4, RED, true);
  // "rooms connect directly": glowing pads in the real doorways + short arrows through them
  const DOORS = [[7, 18, 0], [8, 27, 0], [16, 31, 1], [17, 8, 1]];   // living→kitchen, kitchen→bedroom, bedroom→toilet, living→stairs
  const pads = DOORS.map(([x, y, v]) => strip(v ? x - 0.6 : x - 1.6, v ? y - 1.6 : y - 0.6, v ? x + 0.6 : x + 1.6, v ? y + 1.6 : y + 0.6, BRAND.orange, false));
  const thru = DOORS.map(([x, y, v]) => (v ? env.ov.arrow([x - 2.4, y, 0.8], [x + 2.4, y, 0.8], BRAND.orange, 0.16) : env.ov.arrow([x, y - 2.4, 0.8], [x, y + 2.4, 0.8], BRAND.orange, 0.16)));
  // family flow loop through the shared rooms (living → dining → kitchen → back), drawn as a glowing tube
  const flow = env.ov.pipe([[7, 9, 1.0], [13, 14, 1.0], [21, 17, 1.0], [21, 23, 1.0], [10, 23, 1.0], [6, 19.5, 1.0], [6.5, 12, 1.0], [8.5, 8.5, 1.0]], BRAND.orange, 0.2);
  // front strip: scooter + dashed car outline (translucent, orange edges)
  const scooter = env.makeFurniture({ type: 'scooter' }); scooter.scale.setScalar(1.3); scooter.rotation.y = Math.PI / 2; scooter.position.copy(env.W(5, 2.4, 0)); scooter.visible = false; env.house.root.add(scooter);
  env.mono(scooter);
  const car = env.makeFurniture({ type: 'car' }); car.rotation.y = Math.PI / 2; car.position.copy(env.W(20.5, 2.2, 0)); car.visible = false;
  const carMat = new THREE.MeshStandardMaterial({ color: '#F6C9A0', transparent: true, opacity: 0.5, roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.18, depthWrite: false });
  const edgeMat = new THREE.LineDashedMaterial({ color: BRAND.orange, dashSize: 0.5, gapSize: 0.35, transparent: true, opacity: 0.95 });
  car.traverse((m) => { if (!m.isMesh) return; m.material = carMat; m.castShadow = false; const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), edgeMat); e.computeLineDistances(); m.add(e); });
  env.house.root.add(car);
  const frontZone = strip(0.4, 0.3, 29.6, 4.7, BRAND.orange, true);

  const inWin = (t) => t >= from && t < to;

  // frame a plan point at screen (sx, sy): solve tx/ty for the lens (view offset shifts the image)
  const aim = (x, y, z, s, yaw, pitch, sx = 1180, sy = 560) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const WHOLE = aim(15, 20, 1, 14.5, -0.78, 0.66, 1060, 560), WHOLE2 = aim(15, 20, 1, 15, -0.8, 0.66, 1060, 560);
  const LIV = aim(9.5, 11.5, 1.5, 27, -0.8, 0.72), LIV2 = aim(9.5, 11.5, 1.5, 28, -0.84, 0.72);
  const KIT = aim(15, 20, 1.5, 24, -0.86, 0.70), KIT2 = aim(15, 20, 1.5, 25, -0.9, 0.70);
  const BED = aim(15, 32, 1.5, 25, -0.88, 0.70), BED2 = aim(15, 32, 1.5, 26, -0.92, 0.70);
  const TOP = aim(15, 20.5, 0.5, 16.5, -0.76, 0.32, 1080, 545), TOP2 = aim(15, 20.5, 0.5, 17, -0.78, 0.34, 1080, 545);
  const FR = aim(15, 2, 1, 24, -0.74, 0.86, 1140, 600), FR2 = aim(15, 2, 1, 25, -0.78, 0.86, 1140, 600);
  const keys = [
    env.HOLD(from + 1.0, WHOLE), env.HOLD(B.living - 0.8, WHOLE2),                   // whole ground floor, first floor floating away
    env.HOLD(B.living + 0.4, LIV), env.HOLD(B.kitchen - 0.9, LIV2),                  // into the living room
    env.HOLD(B.kitchen + 0.2, KIT), env.HOLD(B.bedroom - 0.9, KIT2),                 // kitchen + dining
    env.HOLD(B.bedroom + 0.2, BED), env.HOLD(B.corridor - 1.0, BED2),                // downstairs bedroom + toilet
    env.HOLD(B.corridor + 0.1, TOP), env.HOLD(B.front - 0.8, TOP2),                  // top-down: corridor, then connections
    env.HOLD(B.front + 0.4, FR), env.HOLD(to + 0.6, FR2),                            // front setback: gate, scooter, car
  ];

  return {
    from, to, keys,
    words: ['living', 'kitchen', 'dining', 'bedroom', 'toilet', 'corridors', 'corridor', 'passage', 'directly', 'measure'],
    update(t) {
      const on = inWin(t);
      if (!on) { corr.set(0); pads.forEach((p) => p.set(0)); thru.forEach((a) => a.set(0)); flow.set(0); frontZone.set(0); scooter.visible = false; car.visible = false; return; }
      // first floor floats up and away, then waits above the frame for chapter 3
      const lift = smooth(U.prog(t, B.lift, B.lift + 1.4));
      env.upper.group.position.y = env.upperY0 + lift * 34 * env.FT; env.upper.group.visible = lift < 0.98;
      setGround(t);
      env.setCity(0.3 + 0.7 * (1 - smooth(U.prog(t, from, from + 1.2))));
      // family flow loop (one open space)
      const fl = U.prog(t, B.flow - 0.3, B.flow + 1.6) * (1 - U.prog(t, B.bedroom - 0.8, B.bedroom - 0.3));
      flow.set(fl, 0.9 + 0.5 * Math.sin(t * 4));
      // corridor: appears red, then shrinks along its length
      const cIn = U.prog(t, B.corridor, B.corridor + 0.5), cOut = smooth(U.prog(t, B.corrGone - 1.0, B.corrGone));
      corr.set(cIn * (1 - U.prog(t, B.corrGone - 0.15, B.corrGone)), 0.75, U.lerp(1, 0.001, cOut));
      // connections glow through the real doorways
      pads.forEach((p, i) => p.set(U.prog(t, B.direct + i * 0.2, B.direct + 0.4 + i * 0.2) * (1 - U.prog(t, B.front - 0.6, B.front)), 0.85 + 0.15 * Math.sin(t * 5 + i), 1));
      thru.forEach((a, i) => a.set(U.prog(t, B.direct + 0.2 + i * 0.2, B.direct + 0.7 + i * 0.2) * (1 - U.prog(t, B.front - 0.6, B.front))));
      // front setback: zone, scooter, dashed car outline
      frontZone.set(U.prog(t, B.front, B.front + 0.5) * (1 - U.prog(t, to - 0.5, to)), 0.35);
      const sp = U.prog(t, B.parking - 0.6, B.parking - 0.2); scooter.visible = sp > 0.01 && t < to - 0.3; scooter.scale.setScalar(1.3 * Math.max(0.001, U.backOut(sp)));
      const cp = U.prog(t, B.parking, B.parking + 0.6); car.visible = cp > 0.01 && t < to - 0.3; car.position.copy(env.W(20.5 + 14 * (1 - smooth(cp)), 2.2 - 6 * (1 - smooth(cp)), 0));
      carMat.opacity = 0.5 * cp; edgeMat.opacity = 0.95 * cp; carMat.emissiveIntensity = 0.18 + 0.5 * U.bump(t, B.measure + 0.2, 0.5);
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 2, 'Ground floor', from + 0.4);
      // rooms: ring on landing + one big card at a time with a dashed leader to the room
      [['Living room', 'FRONT · FACING THE ROAD', [9.5, 11.5], B.living, B.kitchen - 0.6],
        ['Kitchen + dining', 'TOGETHER · ONE OPEN SPACE', [15, 20], B.kitchen, B.bedroom - 0.6],
        ['Bedroom + toilet', 'DOWNSTAIRS · FOR PARENTS OR ELDERS', [15, 32], B.bedroom, B.corridor - 0.8]].forEach(([s, sub, [cx, cy], t0, t1]) => {
        const b = env.scr(cx, cy, 0.4); env.ring(b, t, t0 + 0.05, BRAND.orange, 10, 140);
        const a = U.prog(t, t0 + 0.5, t0 + 0.9) * (1 - U.prog(t, t1 - 0.4, t1)); if (a <= 0) return;
        const e = U.easeOut(a); env.card(70, 300, 640, 150, a); O.text(s, 110, 362, 64, env.INK, 700, 'left', a, 'Cormorant'); O.text(sub, 112, 412, 22, '#FFB37E', 800, 'left', a, 'Inter', 4);
        ctx.save(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(710, 375); ctx.lineTo(U.lerp(710, b[0], e), U.lerp(375, b[1], e)); ctx.stroke(); ctx.restore(); });
      // family flow tag
      const fa = U.prog(t, B.flow + 0.2, B.flow + 0.6) * (1 - U.prog(t, B.bedroom - 0.9, B.bedroom - 0.4));
      if (fa > 0) { const p = env.scr(21, 23, 3); O.tag('family flow', p[0] + 40, p[1] - 40, 34, '#fff', BRAND.orange, fa, U.backOut(fa)); }
      // corridor card + big X
      const ca = U.prog(t, B.corridor, B.corridor + 0.3) * (1 - U.prog(t, B.corrGone - 0.4, B.corrGone));
      if (ca > 0) { env.card(70, 300, 660, 120, ca); O.text('long corridor', 110, 352, 58, '#FF8A7A', 700, 'left', ca, 'Cormorant'); O.text('= SPACE YOU PAY FOR, NEVER USE', 112, 396, 22, env.INK, 800, 'left', ca, 'Inter', 3); }
      const xa = U.prog(t, st('S2_10') + 0.3, st('S2_10') + 0.6) * (1 - U.prog(t, B.corrGone - 0.4, B.corrGone));
      if (xa > 0) { const c = env.scr(15, 21, 1); const r = 80 * U.backOut(xa); ctx.save(); ctx.globalAlpha = xa; ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(217,58,43,0.6)'; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(c[0] - r, c[1] - r); ctx.lineTo(c[0] + r, c[1] + r); ctx.moveTo(c[0] + r, c[1] - r); ctx.lineTo(c[0] - r, c[1] + r); ctx.stroke(); ctx.restore(); }
      // connections card
      const pa = U.prog(t, B.direct, B.direct + 0.3) * (1 - U.prog(t, B.front - 0.6, B.front));
      if (pa > 0) { env.card(1210, 300, 640, 120, pa); O.text('rooms open into each other', 1250, 352, 50, env.INK, 700, 'left', pa, 'Cormorant'); O.text('OR ONE SHORT PASSAGE', 1252, 396, 22, '#FFB37E', 800, 'left', pa, 'Inter', 4); }
      // front setback: gate + parking, then measure
      const ga = U.prog(t, B.front + 0.3, B.front + 0.7) * (1 - U.prog(t, B.measure - 0.4, B.measure));
      if (ga > 0) { env.card(70, 300, 600, 120, ga); O.text('keep the front clear', 110, 352, 54, env.INK, 700, 'left', ga, 'Cormorant'); O.text('GATE · PARKING', 112, 396, 22, '#FFB37E', 800, 'left', ga, 'Inter', 4); }
      const ma = U.prog(t, B.measure, B.measure + 0.35) * (1 - U.prog(t, to - 0.5, to));
      if (ma > 0) { env.card(70, 300, 600, 150, ma); O.text('Measure your car', 110, 362, 62, env.INK, 700, 'left', ma, 'Cormorant'); O.text("DON'T ASSUME IT FITS", 112, 412, 22, '#FFB37E', 800, 'left', ma, 'Inter', 4);
        const c = env.scr(20.5, 2.2, 3); env.ring(c, t, B.car, BRAND.orange, 20, 160); }
      const sa = U.prog(t, B.parking - 0.2, B.parking + 0.2) * (1 - U.prog(t, to - 0.5, to));
      if (sa > 0) { const p = env.scr(5, 2.4, 4.5); O.tag('bike', p[0], p[1] - 30, 32, '#fff', env.DEEP, sa, U.backOut(sa)); }
    },
  };
}
