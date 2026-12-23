// Y03 chapter 2 — Three layout options. Camera glides A → B → C (held framings, 1–1.5 s glides), each layout gets a label card,
// a soft orange path through its rooms, pros (teal chips) / cons (grey chips) on the left, and its key area highlighted:
// A: light shaft into the dark middle kitchen · B: the side passage glows · C: the open core glows. Then all three + "it depends" chips.
export default function (env) {
  const { THREE, U, BRAND, tl, O, HOLD, smooth, houses, XO } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const S = (id) => tl.start(id), Wd = (id, w) => tl.word(id, w);
  const K = { a: S('S2_2'), a3: S('S2_3'), a4: S('S2_4'), a5: S('S2_5'), b: S('S2_6'), b7: S('S2_7'), b8: S('S2_8'), b9: S('S2_9'), b10: S('S2_10'),
    c: S('S2_11'), c12: S('S2_12'), c13: S('S2_13'), c14: S('S2_14'), all: S('S2_15'), dep: S('S2_16') };
  const in_ = (t) => t >= from && t < to;

  // ---- 3D helpers (meshes live inside each house root → they sit on that layout's lifted tile)
  const plate = (i, x0, y0, x1, y1, color, z = 0.32) => { const h = houses[i]; const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.08, y1 - y0),
      new THREE.MeshStandardMaterial({ color, emissive: new THREE.Color(color), emissiveIntensity: 0.6, transparent: true, opacity: 0, roughness: 0.6, depthWrite: false }));
    m.position.copy(h.W((x0 + x1) / 2, (y0 + y1) / 2, z)); m.renderOrder = 3; m.visible = false; h.root.add(m); return m; };
  const setPlate = (m, a, op = 0.8) => { m.visible = a > 0.01; m.material.opacity = op * Math.max(0, Math.min(1, a)); };
  const tube = (i, pts, color = BRAND.orange, r = 0.32) => { const h = houses[i]; const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => h.W(x, y, z)), false, 'centripetal');
    const geo = new THREE.TubeGeometry(curve, 120, r, 10, false); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, emissive: new THREE.Color(color), emissiveIntensity: 0.9, roughness: 0.4 }));
    m.visible = false; h.root.add(m); const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 6, 14), m.material); head.visible = false; h.root.add(head);
    return { m, set(p) { const e = U.easeOut(Math.max(0, Math.min(1, p))); m.visible = head.visible = p > 0.01; const n = Math.floor(geo.index.count * e / 6) * 6; geo.setDrawRange(0, Math.max(6, n));
      const u = Math.max(0.001, Math.min(0.999, e)); head.position.copy(curve.getPointAt(u)); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangentAt(u)); } }; };
  // A: straight-line movement front → back, light shaft into the kitchen
  const pathA = tube(0, [[6, -1, 1.2], [6, 7, 1.2], [6, 16.5, 1.2], [6, 25, 1.2]]);
  const shaft = (() => { const h = houses[0]; const g = new THREE.Group(); g.position.copy(h.W(5.5, 16.5, 0));
    const col = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.6, 16, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#FFE2A8', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    col.position.y = 8; const pool = new THREE.Mesh(new THREE.CircleGeometry(2.7, 32), new THREE.MeshBasicMaterial({ color: '#FFD27A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = 0.4; g.add(col, pool); g.visible = false; h.root.add(g);
    return { set(a) { g.visible = a > 0.01; col.material.opacity = 0.32 * a; pool.material.opacity = 0.75 * a; col.scale.set(1, Math.max(0.01, a), 1); col.position.y = 8 * Math.max(0.01, a); } }; })();
  const darkA = plate(0, 1.2, 13.2, 9.8, 19.8, '#3A2A20', 0.3);   // the middle room "gets dark" before the shaft opens
  // B: the side passage + arrows from it into the rooms + back door
  const passB = plate(1, 16.1, 11.1, 18.9, 23.9, BRAND.orange, 0.75);
  const armsB = [[[17.5, 13, 1.6], [12.5, 14, 1.6]], [[17.5, 20.5, 1.6], [13.5, 20.5, 1.6]], [[17.5, 23, 1.6], [17.5, 26.5, 1.6]], [[17.5, 11.5, 1.6], [17.5, 7.5, 1.6]]].map((p) => tube(1, p, '#F07A3A', 0.3));
  const backB = tube(1, [[17.5, 13, 1], [20.5, 13, 1], [23, 13, 1]], '#0E6B70', 0.26);
  // C: the open core + bedrooms either side + exhaust out of the kitchen window
  const coreC = plate(2, 1.1, 3.1, 18.9, 16.9, BRAND.orange);
  const bedL = plate(2, 1.1, 17.1, 8.9, 28.9, '#B5714A'), bedR = plate(2, 12.1, 17.1, 18.9, 28.9, '#B5714A');
  const exhC = tube(2, [[5, 14.5, 3.5], [2, 14.5, 4.5], [-1.5, 14.5, 6.5]], '#8A7E72', 0.28);
  const pathC = tube(2, [[10, -1, 1.2], [10, 9, 1.2], [6, 14.5, 1.2], [14, 14.5, 1.2]]);

  // ---- camera: held framings, slow glides. fx/fy are row coords.
  const fr = (i, s, fx, fy, extra = {}) => Object.assign({ s, yaw: -0.78, pitch: 0.74, tx: 1230, ty: 600, fx: XO[i] + fx, fy }, extra);
  const ALL = { s: 8.2, yaw: -0.8, pitch: 0.8, tx: 960, ty: 600, fx: 37, fy: 15 }, ALL2 = Object.assign({}, ALL, { s: 8.6, yaw: -0.84 });
  const A = fr(0, 16, 10, 15), A2 = fr(0, 16.6, 10, 15), Ak = fr(0, 27, 6, 16, { pitch: 0.62 }), Ak2 = fr(0, 28, 6, 16.4, { pitch: 0.62 });
  const B = fr(1, 16, 10, 15), B2 = fr(1, 16.6, 10, 15), Bp = fr(1, 25, 15, 17, { pitch: 0.62 }), Bp2 = fr(1, 26, 15.5, 17, { pitch: 0.62 });
  const C = fr(2, 16, 10, 15), C2 = fr(2, 16.6, 10, 15), Ck = fr(2, 24, 6, 13, { pitch: 0.66 }), Ck2 = fr(2, 25, 6, 13.4, { pitch: 0.66 });
  const keys = [HOLD(from + 0.9, ALL), HOLD(K.a - 0.3, ALL2), HOLD(K.a + 1.0, A), HOLD(K.a5, A2), HOLD(K.a5 + 1.1, Ak), HOLD(K.b - 0.4, Ak2),
    HOLD(K.b + 1.0, B), HOLD(K.b9, B2), HOLD(K.b9 + 1.1, Bp), HOLD(K.c - 0.4, Bp2),
    HOLD(K.c + 1.0, C), HOLD(K.c14, C2), HOLD(K.c14 + 1.1, Ck), HOLD(K.all - 0.4, Ck2), HOLD(K.all + 1.2, ALL), HOLD(to + 0.2, ALL2)];

  function update(t) {
    const on = in_(t);
    // A
    const aOn = on && t >= K.a && t < K.b - 0.3 ? 1 : 0;
    pathA.set(aOn * U.prog(t, K.a3, K.a3 + 2.2));
    setPlate(darkA, aOn * U.bump(t, K.a5 + 1.4, 2.6), 0.55);
    shaft.set(aOn * U.prog(t, Wd('S2_5', 'window') - 0.2, Wd('S2_5', 'window') + 1.0) * (1 - U.prog(t, K.b - 0.9, K.b - 0.3)));
    // B
    const bOn = on && t >= K.b && t < K.c - 0.3 ? 1 : 0;
    setPlate(passB, 0); armsB.forEach((a) => a.set(0));   // B's passage glow + arms are drawn as a projected 2D overlay (see draw)
    backB.set(bOn * U.prog(t, Wd('S2_9', 'back'), Wd('S2_9', 'back') + 1.0));
    // C
    const cOn = on && t >= K.c && t < K.all - 0.3 ? 1 : 0;
    setPlate(coreC, cOn * U.prog(t, K.c12, K.c12 + 0.9) * (0.7 + 0.3 * Math.sin(t * 3.5)), 0.7);
    setPlate(bedL, cOn * U.prog(t, Wd('S2_12', 'bedroom'), Wd('S2_12', 'bedroom') + 0.6), 0.55); setPlate(bedR, cOn * U.prog(t, Wd('S2_12', 'side'), Wd('S2_12', 'side') + 0.6), 0.55);
    pathC.set(cOn * U.prog(t, K.c13, K.c13 + 2.0));
    exhC.set(cOn * U.prog(t, Wd('S2_14', 'exhaust') - 0.2, Wd('S2_14', 'exhaust') + 1.0));
    if (on) { houses[0].glowWindows(0); if (t >= K.a5 && t < K.b) houses[0].glowWindows(1.2 * U.prog(t, Wd('S2_5', 'window'), Wd('S2_5', 'window') + 0.6)); }
  }

  // ---- 2D: label card + chips column on the left (house framed right), never overlapping
  const TEAL = '#0E6B70', GREY = '#6E6A64';
  function block(t, t0, t1, letter, name, chips) {
    const a = U.prog(t, t0, t0 + 0.4) * (1 - U.prog(t, t1 - 0.4, t1)); if (a <= 0) return;
    const e = U.easeOut(U.prog(t, t0, t0 + 0.5)); env.ctx.save(); env.ctx.globalAlpha *= a; env.ctx.translate(-30 * (1 - e), 0);
    const shown = chips.filter((c) => t >= c.t - 0.1); const h = 150 + shown.length * 64;
    env.card(70, 290, 620, h, 1);
    O.text('OPTION ' + letter, 110, 335, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6); O.text(name, 110, 392, 58, env.INK, 700, 'left', 1, 'Cormorant');
    env.ctx.fillStyle = BRAND.orange; env.ctx.fillRect(110, 420, 120 * e, 4);
    shown.forEach((c, i) => { const p = U.prog(t, c.t - 0.1, c.t + 0.2); const y = 470 + i * 64; const pro = c.pro;
      O.tag((pro ? '✓ ' : '✗ ') + c.s, 110 + O_W(c.s) / 2, y, 32, '#fff', pro ? TEAL : GREY, p, U.backOut(p)); });
    env.ctx.restore(); }
  const O_W = (s) => (s.length + 2) * 15.5 + 30;   // approx chip width so chips align left at x 110
  // projected overlay for layout B's passage (always visible above the walls' interior)
  function passOverlay(t) {
    if (t < K.b7 || t >= K.c - 0.3) return; const ctx = env.ctx; const a = U.prog(t, K.b7, K.b7 + 0.8) * (1 - U.prog(t, K.c - 0.8, K.c - 0.3)); if (a <= 0) return;
    const P = (x, y) => env.scri(1, x, y, 0.4);
    ctx.save(); ctx.globalAlpha *= a * (0.55 + 0.15 * Math.sin(t * 4)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.9)'; ctx.shadowBlur = 24;
    ctx.beginPath(); [[16.2, 11.2], [18.8, 11.2], [18.8, 23.8], [16.2, 23.8]].forEach(([x, y], i) => { const q = P(x, y); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill(); ctx.restore();
    // arms from the passage into the rooms it serves
    [[[17.5, 13], [12, 14]], [[17.5, 20.5], [13.5, 20.5]], [[17.5, 23.5], [17.5, 26.8]], [[17.5, 11.5], [17.5, 7.2]]].forEach(([p0, p1], i) => {
      const e = U.easeOut(U.prog(t, K.b7 + 1.2 + i * 0.35, K.b7 + 2.0 + i * 0.35)); if (e <= 0) return; const A0 = P(...p0), A1 = P(...p1); const x = U.lerp(A0[0], A1[0], e), y = U.lerp(A0[1], A1[1], e);
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#FF8A3D'; ctx.fillStyle = '#FF8A3D'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(A0[0], A0[1]); ctx.lineTo(x, y); ctx.stroke();
      const ang = Math.atan2(y - A0[1], x - A0[0]); ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * 14, y + Math.sin(ang) * 14); ctx.lineTo(x + Math.cos(ang + 2.4) * 14, y + Math.sin(ang + 2.4) * 14); ctx.lineTo(x + Math.cos(ang - 2.4) * 14, y + Math.sin(ang - 2.4) * 14); ctx.fill(); ctx.restore(); });
    const c = P(17.5, 17.5); O.tag('passage', c[0], c[1] - 40, 30, '#fff', BRAND.orange, a, 1);
  }
  function draw(t) {
    env.chapterCard(t, 2, 'Three layout options', from + 0.4);
    passOverlay(t);
    block(t, K.a, K.b - 0.2, 'A', 'Straight line', [{ s: 'simple to build', t: Wd('S2_4', 'simple'), pro: 1 }, { s: 'good for narrow plots', t: Wd('S2_4', 'narrow'), pro: 1 },
      { s: 'middle rooms get dark', t: Wd('S2_5', 'dark'), pro: 0 }, { s: 'fix: side window or shaft', t: Wd('S2_5', 'shaft'), pro: 1 }]);
    block(t, K.b, K.c - 0.2, 'B', 'Side passage', [{ s: 'bedroom privacy', t: Wd('S2_8', 'privacy'), pro: 1 }, { s: 'back door for utility', t: Wd('S2_9', 'back'), pro: 1 },
      { s: 'passage takes floor space', t: Wd('S2_10', 'space'), pro: 0 }, { s: 'keep it short', t: Wd('S2_10', 'short'), pro: 1 }]);
    block(t, K.c, K.all - 0.2, 'C', 'Open core', [{ s: 'feels the biggest', t: Wd('S2_13', 'biggest'), pro: 1 }, { s: 'family together', t: Wd('S2_13', 'together'), pro: 1 },
      { s: 'less privacy', t: Wd('S2_14', 'privacy'), pro: 0 }, { s: 'smells travel: exhaust + windows', t: Wd('S2_14', 'smells'), pro: 0 }]);
    // layout letters over the three plots while the whole row is on screen
    const la = Math.max(1 - U.prog(t, K.a - 0.4, K.a + 0.2), U.prog(t, K.all + 0.6, K.all + 1.2)) * (t < to - 0.3 ? 1 : 0);
    if (la > 0) ['A · straight line', 'B · side passage', 'C · open core'].forEach((s, i) => { const p = env.scri(i, 10, -2.5, 1); O.tag(s, p[0], p[1] + 30, 30, '#fff', env.DEEP, la, 1); });
    // "it depends on" chips row, top, one per word
    if (t > K.dep - 0.2) { const items = [['plot shape', 'shape'], ['facing', 'faces'], ['road', 'road'], ['your family', 'family']]; const a = 1 - U.prog(t, to - 0.5, to);
      O.text('IT DEPENDS ON', 960, 150, 28, '#5A2A12', 800, 'center', a * U.prog(t, K.dep - 0.2, K.dep + 0.3), 'Inter', 6);
      items.forEach(([s, w], i) => { const p = U.prog(t, Wd('S2_16', w) - 0.1, Wd('S2_16', w) + 0.2); O.tag(s, 600 + i * 240, 215, 36, '#fff', BRAND.orange, p * a, U.backOut(p)); }); }
  }
  return { from, to, keys, update, draw, words: ['straight', 'passage', 'open', 'dark', 'privacy', 'exhaust', 'best'] };
}
