// Y01 chapter 1 — Plot and setbacks (S1_1 … S1_11).
// The house sinks away, setback strips peel in from the front, sides and back, the buildable area glows,
// the engineer's line is drawn around it, and the front strip picks up a gate, a scooter and a ghost car.
export default function (env) {
  const { THREE, U, BRAND, tl, W, house, smooth } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const w = (id, word, n) => tl.word(id, word, n);
  const B = {
    shrink: w('S1_1', 'plot'), front: w('S1_2', 'front'), sides: w('S1_2', 'sides'), back: w('S1_2', 'back'),
    setbacks: w('S1_3', 'setbacks'), light: w('S1_4', 'light'), road: w('S1_4', 'road'), neigh: w('S1_4', "neighbour's"),
    build: w('S1_5', 'build'), smaller: w('S1_5', 'smaller'), rules: w('S1_6', 'rules'), road2: w('S1_6', 'road'),
    mark: w('S1_7', 'mark'), job: w('S1_8', 'second'), frontS: w('S1_8', 'front'), gate: w('S1_9', 'gate'), bike: w('S1_9', 'bike'), car: w('S1_9', 'car'),
  };
  const root = house.root, CX = 10, CY = 15;
  // ---- setback strips that grow from the plot edge inwards (anchored box, scaled along one axis)
  const stripMat = () => new THREE.MeshStandardMaterial({ color: BRAND.orange, transparent: true, opacity: 0, roughness: 0.7, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.35, depthWrite: false });
  function strip(x0, y0, x1, y1, edge) {   // edge: 'y0' | 'x0' | 'x1' | 'y1' = which plot edge it grows from
    const wd = x1 - x0, dp = y1 - y0, g = new THREE.BoxGeometry(wd, 0.08, dp), m = new THREE.Mesh(g, stripMat());
    const holder = new THREE.Group(); root.add(holder); holder.add(m); holder.visible = false;
    // world axes: x → plan x, z → -plan y
    if (edge === 'y0') { g.translate(0, 0, -dp / 2); holder.position.copy(W((x0 + x1) / 2, y0, 0.06)); }
    if (edge === 'y1') { g.translate(0, 0, dp / 2); holder.position.copy(W((x0 + x1) / 2, y1, 0.06)); }
    if (edge === 'x0') { g.translate(wd / 2, 0, 0); holder.position.copy(W(x0, (y0 + y1) / 2, 0.06)); }
    if (edge === 'x1') { g.translate(-wd / 2, 0, 0); holder.position.copy(W(x1, (y0 + y1) / 2, 0.06)); }
    const axis = edge[0] === 'y' ? 'z' : 'x';
    return { m, set(p, op = 0.55, pulse = 0) { holder.visible = p > 0.01; holder.scale.set(1, 1, 1); holder.scale[axis] = Math.max(0.001, U.easeOut(U.clamp(p)));
      m.material.opacity = (op + 0.25 * pulse) * U.clamp(p * 3); m.material.emissiveIntensity = 0.35 + 1.4 * pulse; } };
  }
  const SF = 5, SS = 1.5, SB = 2;   // generic illustration only — real sizes come from the local authority (never shown as numbers)
  const sFront = strip(0, 0, 20, SF, 'y0'), sLeft = strip(0, SF, SS, 30 - SB, 'x0'), sRight = strip(20 - SS, SF, 20, 30 - SB, 'x1'), sBack = strip(0, 30 - SB, 20, 30, 'y1');
  // ---- buildable area: soft fill + glowing outline that "draws" itself (engineer marks it)
  const fill = new THREE.Mesh(new THREE.BoxGeometry(20 - 2 * SS, 0.05, 30 - SF - SB), new THREE.MeshStandardMaterial({ color: '#FFE2B8', transparent: true, opacity: 0, roughness: 0.9, emissive: new THREE.Color('#FFC98A'), emissiveIntensity: 0.3, depthWrite: false }));
  fill.position.copy(W(CX, (SF + 30 - SB) / 2, 0.07)); fill.visible = false; root.add(fill);
  const lineMat = new THREE.MeshBasicMaterial({ color: '#FFE9BE', toneMapped: false, transparent: true });
  const corners = [[SS, SF], [20 - SS, SF], [20 - SS, 30 - SB], [SS, 30 - SB]];
  const edges = corners.map((a, i) => { const b = corners[(i + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const g = new THREE.BoxGeometry(0.5, 0.14, len); g.translate(0, 0, -len / 2); const m = new THREE.Mesh(g, lineMat); m.position.copy(W(a[0], a[1], 0.12));
    const d = W(b[0], b[1], 0).sub(W(a[0], a[1], 0)); m.rotation.y = Math.atan2(-d.x, -d.z); m.visible = false; root.add(m); return { m, len }; });
  const perim = edges.reduce((s, e) => s + e.len, 0);
  function outline(p, glow) { let acc = 0; edges.forEach((e) => { const k = U.clamp((p * perim - acc) / e.len); e.m.visible = k > 0.001; e.m.scale.z = Math.max(0.001, k); acc += e.len; }); lineMat.opacity = 0.6 + 0.4 * glow; }
  // ---- light and air arrows (into the side strips), road and neighbour cues
  const ov = env.ov;
  const arrows = [ov.arrow([-7, 12, 9], [0.8, 12, 1.2], '#FFC76A', 0.22), ov.arrow([27, 18, 9], [19.2, 18, 1.2], '#FFC76A', 0.22), ov.arrow([10, 38, 9], [10, 29.2, 1.2], '#FFC76A', 0.22)];
  // ---- gate (two posts + rails), scooter, ghost car in the front strip
  const gate = new THREE.Group(), leaves = []; { const pm = new THREE.MeshStandardMaterial({ color: '#5E4A3C', roughness: 0.55 }), lm = new THREE.MeshStandardMaterial({ color: '#8A6E58', roughness: 0.5 }), im = new THREE.MeshStandardMaterial({ color: '#C9A887', roughness: 0.6 });
    const post = (x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(1.0, 5.6, 1.0), pm); p.position.copy(W(x, 0.2, 2.8)); p.castShadow = true; gate.add(p);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 1.3), pm); cap.position.copy(W(x, 0.2, 5.75)); gate.add(cap); };
    post(3.9); post(16.1);
    const leaf = (hx, dir) => { const g = new THREE.Group(), L = 5.5; g.position.copy(W(hx, 0.2, 0.3));
      const box = (w, h, d, x, y, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(dir * x, y, 0); b.castShadow = true; g.add(b); };
      box(L, 0.35, 0.35, L / 2, 0.3, lm); box(L, 0.35, 0.35, L / 2, 3.9, lm); box(0.35, 3.95, 0.35, 0.2, 2.1, lm); box(0.35, 3.95, 0.35, L - 0.2, 2.1, lm);
      box(L - 0.7, 2.9, 0.16, L / 2, 2.1, im); gate.add(g); leaves.push({ g, dir }); };
    leaf(4.4, 1); leaf(15.6, -1); }
  root.add(gate); env.mono(gate); gate.visible = false;
  const scooter = env.makeFurniture({ type: 'scooter' }); scooter.position.copy(W(17.6, 2.9, 0)); scooter.rotation.y = 0.25; root.add(scooter); env.mono(scooter); scooter.visible = false;
  const car = env.makeFurniture({ type: 'car' }); car.position.copy(W(9.6, 2.9, 0.02)); car.rotation.y = Math.PI / 2; root.add(car);
  const carEdge = new THREE.LineBasicMaterial({ color: BRAND.orange, transparent: true, opacity: 0, toneMapped: false });
  car.traverse((o) => { if (o.isMesh) { o.material = new THREE.MeshStandardMaterial({ color: '#F6A877', transparent: true, opacity: 0, roughness: 0.5, emissive: new THREE.Color(BRAND.orange), emissiveIntensity: 0.45, depthWrite: false }); o.castShadow = false;
    o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), carEdge)); } }); car.visible = false;
  const popIn = (obj, t0, sc = 1) => { const p = U.prog(t, t0, t0 + 0.45); obj.visible = p > 0.01; obj.scale.setScalar(Math.max(0.001, U.backOut(p)) * sc); };
  let t = 0;

  // ---- camera: held framings, slow pushes (camera rests while the strips move)
  const H = env.HOLD;
  const P1 = { s: 18, yaw: -0.78, pitch: 1.05, tx: 960, ty: 560 }, P1b = { s: 18.8, yaw: -0.82, pitch: 1.05, tx: 960, ty: 560 };       // the shrinking plot, top-down-ish
  const P2 = { s: 21, yaw: -0.92, pitch: 0.98, tx: 1000, ty: 560 }, P2b = { s: 21.6, yaw: -0.96, pitch: 0.98, tx: 1000, ty: 560 };     // strips named; light/air arrows
  const P3 = { s: 19, yaw: -0.70, pitch: 1.06, tx: 1060, ty: 540 }, P3b = { s: 19.8, yaw: -0.74, pitch: 1.06, tx: 1060, ty: 540 };     // buildable area + engineer's line
  const P4 = { s: 28, yaw: -0.45, pitch: 0.98, tx: 900, ty: 330 }, P4b = { s: 29, yaw: -0.49, pitch: 0.98, tx: 900, ty: 330 };         // close on the front strip
  const keys = [H(from + 1.0, P1), H(B.setbacks - 0.9, P1b), H(B.setbacks + 0.3, P2), H(B.build - 0.6, P2b), H(B.build + 0.6, P3), H(B.job - 1.4, P3b), H(B.job - 0.2, P4), H(to - 0.2, P4b)];

  return {
    from, to, keys, words: ['shrinks', 'setbacks', 'smaller', 'engineer', 'gate', 'bike', 'car'],
    update(tt) { t = tt;
      const on = tt >= from - 0.2 && tt < to + 3;   // after `to` chapter 2 rebuilds the rooms (it runs after this module)
      if (on) { // the house sinks away (built-in run in reverse), plot and trees stay
        const tv = 1.6 * (1 - smooth(U.prog(tt, from + 0.1, B.shrink + 0.3)));
        house.buildIn(tv, { slab: [-9, -8], shell: [0, 0.5], rooms: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6], door: [0.6, 0.9], window: [0.7, 1.0], landscape: [-9, -8] });
        env.setCity(1 - 0.6 * smooth(U.prog(tt, B.job - 1.2, B.job - 0.2)) * (1 - smooth(U.prog(tt, to - 0.8, to + 0.4)))); }   // neighbours dip so the front strip is clear
      const live = tt >= from && tt < to; const out = 1 - U.prog(tt, to - 0.5, to);
      const pulseF = U.bump(tt, B.road + 0.2, 0.45) + U.bump(tt, B.road2 + 0.2, 0.45) + 1.2 * U.bump(tt, B.frontS + 0.3, 0.6) + 0.6 * smooth(U.prog(tt, B.job, B.job + 0.6));
      const pulseS = U.bump(tt, B.neigh + 0.25, 0.5);
      if (live) { sFront.set(U.prog(tt, B.front - 0.15, B.front + 0.6) * out, 0.55, Math.min(1, pulseF)); sLeft.set(U.prog(tt, B.sides - 0.1, B.sides + 0.6) * out, 0.55, pulseS);
        sRight.set(U.prog(tt, B.sides + 0.05, B.sides + 0.75) * out, 0.55, pulseS); sBack.set(U.prog(tt, B.back - 0.1, B.back + 0.6) * out, 0.55, 0); }
      else [sFront, sLeft, sRight, sBack].forEach((s) => s.set(0));
      const fa = live ? U.prog(tt, B.build - 0.2, B.build + 0.5) * out : 0; fill.visible = fa > 0.01; fill.material.opacity = 0.45 * fa * (0.75 + 0.25 * Math.sin(tt * 3)); fill.material.emissiveIntensity = 0.3 + 0.5 * U.bump(tt, B.smaller + 0.2, 0.5);
      outline(live ? U.easeOut(U.prog(tt, B.mark - 0.1, B.mark + 1.6)) * (out > 0.02 ? 1 : 0) : 0, U.bump(tt, B.mark + 1.6, 0.5));
      arrows.forEach((a, i) => a.set(live ? U.prog(tt, B.light + i * 0.18, B.light + 0.7 + i * 0.18) * (1 - U.prog(tt, B.build - 0.8, B.build - 0.2)) : 0));
      if (live) { popIn(gate, B.gate - 0.15); popIn(scooter, B.bike - 0.1, 1.4); const ca = U.prog(tt, B.car - 0.1, B.car + 0.4) * out; car.visible = ca > 0.01;
        car.traverse((o) => { if (o.isMesh) o.material.opacity = 0.75 * ca; }); carEdge.opacity = ca;
        const go = smooth(U.prog(tt, B.car - 0.5, B.car + 0.1)); leaves.forEach(({ g, dir }) => (g.rotation.y = -dir * 1.35 * go));   // gate swings open toward the road for the car
        if (out < 1) { gate.scale.multiplyScalar(Math.max(0.001, out)); scooter.scale.multiplyScalar(Math.max(0.001, out)); } }
      else { gate.visible = scooter.visible = car.visible = false; }
      // glass panel: "the plot shrinks" → "setbacks" → "< 20 × 30" → "mark it first"
      if (live) {
        const pk = (a, b) => U.prog(tt, a, a + 0.4) * (1 - U.prog(tt, b - 0.35, b));
        let s = null;
        if (tt < B.front - 0.3) s = { big: 'the plot', small: 'SHRINKS', a: pk(B.shrink - 0.4, B.front - 0.3) };
        else if (tt >= B.setbacks - 0.2 && tt < B.light) s = { big: 'setbacks', small: 'OPEN SPACE YOU LEAVE', a: pk(B.setbacks - 0.2, B.light) };
        else if (tt >= B.smaller - 0.2 && tt < B.rules - 0.3) s = { big: '< 20 × 30', small: 'WHAT YOU CAN BUILD ON', a: pk(B.smaller - 0.2, B.rules - 0.3), color: '#FFD9C2' };
        else if (tt >= B.mark - 0.2 && tt < B.job - 1.4) s = { big: 'mark it first', small: 'BEFORE THE ROOMS', a: pk(B.mark - 0.2, B.job - 1.4) };
        if (s && s.a > 0.01) env.panel({ big: s.big, small: s.small, color: s.color, pos: [10, 16, 19], scale: U.backOut(U.clamp(s.a)), alpha: s.a, key: 'c1' + s.big });
      }
    },
    draw(tt) {
      const { O, ctx, scr } = env;
      env.chapterCard(tt, 1, 'Plot and setbacks', from + 0.4);
      const out = 1 - U.prog(tt, to - 0.5, to);
      // "setback" tags on each strip
      const lEnd = tl.start('S1_4') + (env.T.lines.find((l) => l.id === 'S1_4').end - tl.start('S1_4'));
      const ta = U.prog(tt, lEnd, lEnd + 0.3) * (1 - U.prog(tt, B.build - 0.6, B.build - 0.1));
      if (ta > 0) { const p = scr(10, -1.6, 0.4); O.tag('setbacks', p[0], p[1] + 24, 34, '#fff', BRAND.orange, ta, U.backOut(ta)); }
      // light & air / road / neighbour cues
      const la = U.prog(tt, B.light + 0.1, B.light + 0.4) * (1 - U.prog(tt, B.road - 0.35, B.road - 0.1));
      if (la > 0) { const p = scr(-3, 12, 8); O.tag('light + air', p[0], p[1] - 30, 32, '#4A2410', '#FFE2B8', la, 1); }
      const ra = U.prog(tt, B.road - 0.1, B.road + 0.2) * (1 - U.prog(tt, B.neigh - 0.35, B.neigh - 0.1)); if (ra > 0.02) { const p = scr(10, -3, 0.5); O.tag('off the road', p[0], p[1] + 20, 32, '#fff', '#4A2410', ra, 1); }
      const na = U.prog(tt, B.neigh - 0.1, B.neigh + 0.2) * (1 - U.prog(tt, lEnd - 0.1, lEnd + 0.2)); if (na > 0.02) { const p = scr(19.5, 22, 1); O.tag("off the neighbour's wall", p[0] + 60, p[1], 32, '#fff', '#4A2410', na, 1); }
      // UI card: how much smaller is set by your local authority (S1_6)
      const ca = U.prog(tt, B.rules - 0.6, B.rules - 0.2) * (1 - U.prog(tt, B.mark - 0.6, B.mark - 0.2));
      if (ca > 0) { env.card(70, 650, 700, 190, ca); ctx.save(); ctx.globalAlpha = ca;
        O.text('HOW MUCH SMALLER?', 110, 700, 26, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        O.text('[set by your local authority]', 110, 752, 44, env.INK, 700, 'left', 1, 'Cormorant');
        O.text('and the road in front of your plot', 110, 800, 30, 'rgba(255,236,215,0.85)', 600, 'left', U.prog(tt, B.road2 - 0.2, B.road2 + 0.2), 'Inter'); ctx.restore(); }
      // engineer card while the line draws
      const ea = U.prog(tt, B.mark - 0.3, B.mark + 0.1) * (1 - U.prog(tt, B.job - 1.6, B.job - 1.2));
      if (ea > 0) { env.card(70, 690, 640, 140, ea); ctx.save(); ctx.globalAlpha = ea; O.text('STEP 1', 110, 735, 26, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        O.text('Engineer marks the setbacks', 110, 785, 42, env.INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); }
      // front strip: second job — gate · bike · car
      const fa = U.prog(tt, B.job - 0.2, B.job + 0.3) * out;
      if (fa > 0) { env.card(70, 640, 600, 210, fa); ctx.save(); ctx.globalAlpha = fa;
        O.text('THE FRONT SETBACK', 110, 690, 26, '#FFB37E', 800, 'left', 1, 'Inter', 5); O.text('does a second job', 110, 738, 44, env.INK, 700, 'left', 1, 'Cormorant');
        [['gate', B.gate], ['bike', B.bike], ['car?', B.car]].forEach(([s, t0], i) => { const a = U.prog(tt, t0 - 0.1, t0 + 0.2); O.tag(s, 150 + i * 150, 805, 30, '#fff', i === 2 ? '#8A5A3A' : BRAND.orange, a, U.backOut(a)); });
        ctx.restore(); }
      // keep that in mind → small bookmark
      const ka = U.prog(tt, tl.start('S1_10'), tl.start('S1_10') + 0.3) * out; if (ka > 0) { const p = scr(10, 2.5, 6); env.ring(p, tt, tl.start('S1_10') + 0.05, BRAND.orange, 20, 200); }
    },
  };
}
