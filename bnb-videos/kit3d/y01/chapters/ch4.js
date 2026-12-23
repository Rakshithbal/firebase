// Y01 chapter 4 — Parking and stairs (S4_1 … S4_15). House fully built throughout.
// Beats: scooter rolls into the front strip (fits) → car outline slides in and overruns the front wall (harder) → tape measure + "Measure / your car"
// → stair space glows along the right side wall → ghost first floor appears → no stair space = red ghost ("breaking walls") → stair core back on the side
// → "own entry" arrow up the stair side → columns rise for the future floor + "Day one" panel.
export default function (env) {
  const { THREE, U, tl, W, BRAND, ov, O, ctx, smooth } = env;
  const S = (id) => tl.start(id);
  const from = S('S4_1') - 0.4, to = S('S5_1') - 0.4;
  const t2 = S('S4_2'), t3 = S('S4_3'), t4 = S('S4_4'), t5 = S('S4_5'), t6 = S('S4_6'), t7 = S('S4_7'), t8 = S('S4_8'), t9 = S('S4_9'),
    t10 = S('S4_10'), t11 = S('S4_11'), t12 = S('S4_12'), t13 = S('S4_13'), t14 = S('S4_14'), t15 = S('S4_15');
  const RED = '#D93A2B';

  // ---- props live in the street-level scene: they roll from the road (z -0.5) up onto the lifted tile (z +1.6)
  const lift = (y) => U.lerp(-0.5, 1.6, smooth(U.prog(y, -5.2, -3.4)));
  const scooter = env.makeFurniture({ type: 'scooter' }); env.mono(scooter); scooter.visible = false; env.stage.scene.add(scooter);
  scooter.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  const car = env.makeFurniture({ type: 'car' }); car.visible = false; env.stage.scene.add(car);
  const carMats = [], carLines = [];
  car.traverse((m) => { if (!m.isMesh) return; m.material = m.material.clone(); m.material.transparent = true; m.material.depthWrite = false; m.material.color.set('#EDB08A'); carMats.push(m.material);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), new THREE.LineBasicMaterial({ color: BRAND.orange, transparent: true, toneMapped: false })); m.add(e); carLines.push(e.material); });

  // ---- stairs, ghost floor, entry arrow, columns (3D overlays on the hero tile)
  const stairZone = ov.zone(12, 3, 19, 13, BRAND.orange, 0.12);
  const stairCore = ov.block(12.2, 3.2, 18.8, 12.8, 10.2, BRAND.orange); stairCore.m.material.opacity = 0.32; stairCore.m.material.depthWrite = false;
  const ghost = ov.ghostStorey([1, 3, 19, 29], 10);
  const entry = ov.arrow([16.5, -3.5, 0.6], [16.5, 8.5, 10.4], BRAND.orange, 0.22);
  const cols = ov.columns([[1, 3], [10, 3], [19, 3], [1, 16], [19, 16], [1, 29], [10, 29], [19, 29]], 10.4, 0.5);
  cols.g.children.forEach((c) => { c.material.emissive = new THREE.Color(BRAND.orange); c.material.emissiveIntensity = 0.35; });

  const out = (t) => 1 - U.prog(t, to - 0.6, to);          // everything fades as the chapter hands over
  const live = (t) => t >= from - 0.05 && t < to + 0.05;

  function update(t) {
    const on = live(t), fo = out(t);
    if (on) env.setCity(0.3);
    // scooter: rolls in on "a bike fits easily", stays to the end of the chapter
    const sp = U.prog(t, t3 - 0.1, t3 + 1.0); scooter.visible = on && sp > 0;
    if (scooter.visible) { const y = U.lerp(-13, 1.4, U.easeOut(sp)); scooter.position.copy(W(3.2, y, lift(y))); scooter.scale.setScalar(Math.max(0.001, fo)); }
    // car outline: slides in on "a car is harder", runs past the front wall, flashes red, leaves on "then the staircase"
    const cp = U.prog(t, t4 - 0.15, t4 + 1.3), cg = 1 - U.prog(t, t8 - 0.2, t8 + 0.5); car.visible = on && cp > 0 && cg > 0;
    if (car.visible) { const y = U.lerp(-24, -2.6, U.easeOut(cp)); car.position.copy(W(8.6, y, lift(y - 6.5))); const a = Math.min(1, cp * 3) * cg * fo;
      const red = U.bump(t, t4 + 1.15, 0.35) + 0.6 * U.bump(t, t5 + 1.6, 0.3);
      carMats.forEach((m) => (m.opacity = 0.7 * a)); carLines.forEach((m) => { m.opacity = a; m.color.set(red > 0.3 ? RED : BRAND.orange); }); }
    // stair space: glows on "then the staircase"; the core rises on "plan the stairs now"; disappears on "no space kept", returns on "put the stairs along one side wall"
    const zoneP = U.prog(t, t8, t8 + 0.5) * fo; stairZone.set(on ? zoneP : 0, 0.5 + 0.25 * U.bump(t, t12 + 0.6, 0.5));
    const coreUp = U.prog(t, t9 + 1.6, t9 + 2.6), coreGone = U.prog(t, t11 + 0.2, t11 + 0.8), coreBack = U.prog(t, t12 + 0.3, t12 + 1.3);
    stairCore.set(on ? Math.max(0, coreUp * (1 - coreGone) + coreBack) * fo : 0);
    // ghost first floor: fades in on "add a floor later"; edges red while there is no stair space
    const gp = U.prog(t, t10, t10 + 1.1) * fo; ghost.set(on ? gp : 0, coreGone * (1 - coreBack));
    // own entry: arrow up the stair side; windows glow on "don't block light"
    entry.set(on ? U.prog(t, t13 + 0.3, t13 + 1.3) * fo : 0);
    if (on) env.house.glowWindows(1.3 * U.bump(t, tl.word('S4_13', 'light') + 0.2, 0.6));
    // columns rise for the future floor
    cols.set(on ? U.prog(t, t14 + 0.2, t14 + 1.2) * fo : 0);
  }

  function draw(t) {
    const fo = out(t);
    env.chapterCard(t, 4, 'Parking and stairs', from + 0.4);
    // bike fits
    const b = U.prog(t, t3 + 0.9, t3 + 1.2) * (1 - U.prog(t, t4 - 0.3, t4)); if (b > 0) { const p = env.scr(3.2, 1.4, 3.4); O.tag('✓ fits', p[0], p[1] - 40, 38, '#fff', env.DEEP, b, U.backOut(b)); env.ring(env.scr(3.2, 1.4, 1), t, t3 + 1.0); }
    // car is harder
    const h = U.prog(t, t4 + 1.1, t4 + 1.4) * (1 - U.prog(t, t5 - 0.2, t5 + 0.1)); if (h > 0) { const p = env.scr(8.6, -2.6, 5.5); O.tag('harder', p[0], p[1] - 30, 38, '#fff', RED, h, U.backOut(h)); }
    // tape measure along the car's side (no numbers)
    const m = U.prog(t, t5 + 0.2, t5 + 1.4) * (1 - U.prog(t, t8 - 0.5, t8)); if (m > 0) {
      const a = env.scr(12.0, -9.2, 0.4), z = env.scr(12.0, 3.9, 0.4), e = U.easeOut(m), bx = U.lerp(a[0], z[0], e), by = U.lerp(a[1], z[1], e);
      ctx.save(); ctx.globalAlpha = Math.min(1, m * 3) * fo; ctx.lineCap = 'round'; ctx.strokeStyle = '#FFC044'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(bx, by); ctx.stroke();
      ctx.strokeStyle = '#5A2A12'; ctx.lineWidth = 2; const n = 26, dx = (z[0] - a[0]) / n, dy = (z[1] - a[1]) / n, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
      for (let i = 0; i <= n * e; i++) { const k = i % 4 === 0 ? 9 : 5; ctx.beginPath(); ctx.moveTo(a[0] + dx * i, a[1] + dy * i); ctx.lineTo(a[0] + dx * i + nx * k, a[1] + dy * i + ny * k); ctx.stroke(); }
      ctx.fillStyle = '#5A2A12'; ctx.beginPath(); ctx.roundRect(a[0] - 26, a[1] - 22, 52, 44, 10); ctx.fill(); ctx.restore(); }
    // stairs: label on the side wall, red "breaking walls" when the space is missing
    const sl = U.prog(t, t8 + 0.3, t8 + 0.6) * (1 - U.prog(t, t10 - 0.3, t10)); if (sl > 0) { const p = env.scr(15.5, 8, 6.5); O.tag('stairs', p[0], p[1], 38, '#fff', env.DEEP, sl, U.backOut(sl)); }
    const bw = U.prog(t, t11 + 1.5, t11 + 1.8) * (1 - U.prog(t, t12 - 0.2, t12 + 0.1)); if (bw > 0) { const p = env.scr(10, 16, 13); O.tag('✗ breaking walls later', p[0], p[1], 38, '#fff', RED, bw, U.backOut(bw)); }
    const sw = U.prog(t, t12 + 1.1, t12 + 1.4) * (1 - U.prog(t, t13 - 0.2, t13 + 0.1)); if (sw > 0) { const p = env.scr(15.5, 8, 12); O.tag('✓ along one side wall', p[0], p[1], 38, '#fff', env.DEEP, sw, U.backOut(sw)); }
    const en = U.prog(t, t13 + 1.2, t13 + 1.5) * (1 - U.prog(t, t14 - 0.2, t14 + 0.1)); if (en > 0) { const p = env.scr(16.5, 8.5, 12.4); O.tag('own entry', p[0], p[1] - 20, 38, '#fff', BRAND.orange, en, U.backOut(en)); }
    const cl = U.prog(t, t14 + 1.0, t14 + 1.3) * (1 - U.prog(t, t15 - 0.3, t15)); if (cl > 0) { const p = env.scr(1, 3, 11.5); O.tag('columns', p[0], p[1] - 20, 38, '#fff', env.DEEP, cl, U.backOut(cl)); }
    // big glass cards in empty screen space (left while the house sits right, right while the stairs sit left)
    const big = (x, y, title, sub, a, col = env.INK, w = 600) => { if (a <= 0) return; const e = U.easeOut(Math.min(1, a)); ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.translate(0, 24 * (1 - e));
      env.card(x, y, w, 210, 1); O.text(title, x + 46, y + 92, 96, col, 700, 'left', 1, 'Cormorant'); ctx.fillStyle = BRAND.orange; ctx.fillRect(x + 48, y + 138, 90, 4);
      O.text(sub, x + 48, y + 172, 26, 'rgba(255,236,215,0.9)', 800, 'left', 1, 'Inter', 6); ctx.restore(); };
    const win = (a0, a1, b0, b1) => U.prog(t, a0, a1) * (1 - U.prog(t, b0, b1));
    big(70, 300, 'Fits?', 'SETBACK · GATE · CAR', win(t5, t5 + 0.35, t6 - 0.4, t6 - 0.1) * fo);
    big(70, 300, 'Measure', t < t7 ? 'YOUR CAR' : "DON'T GUESS", win(t6 - 0.1, t6 + 0.25, t8 - 0.5, t8 - 0.2) * fo, '#FFD9C2');
    big(1250, 130, 'Plan now', 'THE STAIRS', win(t9, t9 + 0.35, t10 - 0.4, t10 - 0.1) * fo);
    big(70, 300, 'Day one', 'DESIGN FOR THE NEXT FLOOR', win(t15 - 0.1, t15 + 0.3, to - 0.6, to), env.INK, 680);
    env.flash(t, t4 + 1.15, 0.06); env.flash(t, t11 + 0.5, 0.06);
  }

  // ---- camera: held framings joined by slow pushes
  const H = env.HOLD;
  const PARK = { s: 21, yaw: -0.72, pitch: 0.84, tx: 960, ty: 520 }, PARK2 = { s: 21.6, yaw: -0.74, pitch: 0.84, tx: 960, ty: 520 };
  const FRONT = { s: 29, yaw: -0.66, pitch: 0.84, tx: 1260, ty: 430 }, FRONT2 = { s: 29.8, yaw: -0.69, pitch: 0.84, tx: 1260, ty: 430 };
  const STAIR = { s: 26, yaw: -1.1, pitch: 0.9, tx: 800, ty: 640 }, STAIR2 = { s: 26.8, yaw: -1.14, pitch: 0.9, tx: 800, ty: 640 };
  const GHOST = { s: 18.5, yaw: -1.0, pitch: 0.84, tx: 960, ty: 720 }, GHOST2 = { s: 19.2, yaw: -1.06, pitch: 0.84, tx: 960, ty: 720 };
  const ENTRY = { s: 21, yaw: -1.0, pitch: 0.94, tx: 1000, ty: 680 }, ENTRY2 = { s: 21.6, yaw: -1.04, pitch: 0.94, tx: 1000, ty: 680 };
  const COLS = { s: 19.5, yaw: -0.86, pitch: 0.9, tx: 960, ty: 700 }, COLS2 = { s: 20.2, yaw: -0.82, pitch: 0.9, tx: 960, ty: 700 };
  const keys = [H(from + 1.0, PARK), H(t2 - 0.1, PARK2), H(t3 - 0.1, FRONT), H(t8 - 0.4, FRONT2), H(t8 + 0.9, STAIR), H(t10 - 0.3, STAIR2),
    H(t10 + 0.9, GHOST), H(t13 - 0.2, GHOST2), H(t13 + 0.9, ENTRY), H(t14 - 0.2, ENTRY2), H(t14 + 1.0, COLS), H(to - 0.1, COLS2)];

  return { from, to, keys, update, draw, words: ['parking', 'staircase', 'bike', 'car', 'measure', 'stairs', 'floor', 'entry', 'columns', 'foundation'] };
}
