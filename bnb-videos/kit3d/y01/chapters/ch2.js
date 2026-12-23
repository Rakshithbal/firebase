// Chapter 2 — Ground-floor layout (S2_1 … S2_17).
// Bare plot → PUBLIC/PRIVATE zones → rooms rise in order (living, kitchen+dining, bedrooms) → a red corridor appears and is crossed out,
// one short passage glows → the whole tile turns as the road moves (entrance follows) → Vaastu panel. Leaves the house fully built.
export default function (env) {
  const { THREE, U, tl, O, BRAND, smooth } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const w = (id, word) => tl.word(id, word), st = (id) => tl.start(id);
  const RED = '#D93A2B', UP = new THREE.Vector3(0, 1, 0);

  // ---- beats (seconds, from the voice)
  const B = {
    zones: [w('S2_2', 'public') - 0.15, w('S2_2', 'private') + 0.1],
    living: w('S2_3', 'living'), kitchen: w('S2_5', 'kitchen'), bedrooms: w('S2_8', 'bedrooms'),
    corridor: w('S2_10', 'long'), corrX: w('S2_11', 'never'), corrGone: st('S2_12') - 0.2,
    open: w('S2_12', 'open'), passage: tl.wordEnd('S2_12', 'into') + 0.2,
    faces: w('S2_13', 'faces'), east: w('S2_14', 'east'), north: w('S2_14', 'north'), same: w('S2_15', 'same'), back: w('S2_15', 'away'),
    vaastu: w('S2_16', 'vaastu'),
  };
  // rooms in plan order: Living, Stairs, Kitchen, Toilet, Bedroom, Bedroom
  const ROOMS = [B.living, B.bedrooms - 0.25, B.kitchen, B.kitchen + 0.35, B.bedrooms, B.bedrooms + 0.25];
  const beats = { slab: [0, 0.1], shell: [B.living - 0.7, B.living - 0.05], rooms: ROOMS, door: [B.bedrooms + 0.9, B.bedrooms + 1.5], window: [B.bedrooms + 1.1, B.bedrooms + 1.8], landscape: [0, 0.1] };

  // ---- 3D props on the hero tile (they turn with it)
  const zPub = env.ov.zone(1, 1, 19, 15, BRAND.orange), zPriv = env.ov.zone(1, 15, 19, 29, '#6E3418');
  // floor-level strips built here (ov.zone sits under the room floors): the corridor and the real short passage
  const strip = (x0, y0, x1, y1, color, dashed) => { const g = new THREE.Group(); const mat = new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0, roughness: 0.6, emissive: new THREE.Color(color), emissiveIntensity: 0.55, depthWrite: false });
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.12, y1 - y0), mat); m.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, 0.32)); g.add(m);
    let line = null; if (dashed) { const e = new THREE.EdgesGeometry(new THREE.BoxGeometry(x1 - x0, 0.02, y1 - y0)); line = new THREE.LineSegments(e, new THREE.LineDashedMaterial({ color, dashSize: 0.9, gapSize: 0.6, transparent: true, opacity: 0 })); line.computeLineDistances(); line.position.copy(env.W((x0 + x1) / 2, (y0 + y1) / 2, 0.42)); g.add(line); }
    g.visible = false; env.house.root.add(g); return { g, set(p, op = 0.8, sy = 1) { g.visible = p > 0.01; mat.opacity = op * U.clamp(p); if (line) line.material.opacity = U.clamp(p); g.scale.set(1, 1, 1); m.scale.z = Math.max(0.001, sy); } }; };
  const corr = strip(9.3, 3.5, 10.7, 28.5, RED, true);
  const pass = strip(10.2, 13.2, 12.8, 19.8, BRAND.orange, false);
  const passArrows = [env.ov.arrow([11.5, 16.5, 0.7], [7.5, 16.5, 0.7], BRAND.orange, 0.16), env.ov.arrow([11.5, 16.5, 0.7], [15.5, 16.5, 0.7], BRAND.orange, 0.16),
    env.ov.arrow([11.0, 19.0, 0.7], [7.0, 23.0, 0.7], BRAND.orange, 0.16), env.ov.arrow([12.0, 19.0, 0.7], [15.5, 23.0, 0.7], BRAND.orange, 0.16), env.ov.arrow([11.5, 14.0, 0.7], [8.0, 10.0, 0.7], BRAND.orange, 0.16)];
  const road = env.ov.zone(-2.6, -2.9, 22.6, -0.8, '#5E4A3E', 0.06);
  const entry = env.ov.arrow([5.5, -2.4, 0.7], [5.5, 2.2, 0.7], BRAND.orange, 0.22);

  // tile rotation for the "which way your plot faces" beat: 0 → ¼ turn (east) → ½ turn (north) → hold → full turn back home
  const ang = (t) => (Math.PI / 2) * smooth(U.prog(t, B.east - 0.5, B.east + 0.6)) + (Math.PI / 2) * smooth(U.prog(t, B.north + 0.2, B.north + 1.3))
    + Math.PI * smooth(U.prog(t, B.back - 1.6, B.back + 0.9));
  const rp = (x, y, z, t) => env.stage.project(env.W(x, y, z).applyAxisAngle(UP, ang(t)).add(env.LIFT));
  const inWin = (t) => t >= from && t < to;

  // frame a plan point at screen (sx, sy): solve tx/ty for the given lens (view offset shifts the whole image)
  const aim = (x, y, z, s, yaw, pitch, sx = 960, sy = 500) => { env.stage.setCam({ s, yaw, pitch, tx: 960, ty: 540 }); env.stage.camera.updateMatrixWorld(true); const p = env.stage.project(env.WL(x, y, z)); return { s, yaw, pitch, tx: 960 + (sx - p[0]), ty: 540 + (sy - p[1]) }; };
  const LIV = aim(6.5, 8, 1.5, 36, -0.8, 0.72), LIV2 = aim(6.5, 8, 1.5, 37.5, -0.84, 0.72);
  const KIT = aim(5.5, 16.5, 1.5, 38, -0.86, 0.70), KIT2 = aim(5.5, 16.5, 1.5, 39.5, -0.9, 0.70);
  const BED = aim(10, 24.5, 1.5, 31, -0.88, 0.70), BED2 = aim(10, 24.5, 1.5, 32.5, -0.92, 0.70);
  const keys = [
    env.HOLD(from + 1.0, { s: 19, yaw: -0.74, pitch: 0.62, tx: 960, ty: 560 }),        // overhead bare plot: zones
    env.HOLD(B.living - 0.7, { s: 19.5, yaw: -0.76, pitch: 0.64, tx: 960, ty: 560 }),
    env.HOLD(B.living + 0.5, LIV), env.HOLD(B.kitchen - 0.9, LIV2),                    // into the living room
    env.HOLD(B.kitchen + 0.2, KIT), env.HOLD(B.bedrooms - 0.9, KIT2),                  // into the kitchen + dining
    env.HOLD(B.bedrooms + 0.2, BED), env.HOLD(B.corridor - 1.3, BED2),                 // into the bedrooms
    env.HOLD(B.corridor - 0.1, { s: 23, yaw: -0.74, pitch: 0.32, tx: 960, ty: 540 }), // near top-down for the corridor + passage
    env.HOLD(B.faces - 0.6, { s: 23.5, yaw: -0.76, pitch: 0.34, tx: 960, ty: 540 }),
    env.HOLD(B.faces + 0.6, { s: 17.5, yaw: -0.72, pitch: 0.78, tx: 960, ty: 560 }),     // wider for the turn
    env.HOLD(B.vaastu - 0.8, { s: 18, yaw: -0.74, pitch: 0.78, tx: 960, ty: 560 }),
    env.HOLD(B.vaastu + 0.4, { s: 18, yaw: -0.8, pitch: 0.82, tx: 1080, ty: 640 }),   // Vaastu panel above the house
    env.HOLD(to - 0.6, { s: 18.5, yaw: -0.82, pitch: 0.82, tx: 1080, ty: 640 }),
  ];

  return {
    from, to, keys,
    words: ['public', 'private', 'living', 'kitchen', 'bedrooms', 'corridors', 'corridor', 'passage', 'east', 'north', 'vaastu'],
    update(t) {
      const tile = env.house.root.parent;
      const on = inWin(t);
      if (on) env.house.buildIn(t, beats);
      if (tile) tile.rotation.y = on ? ang(t) : 0;
      // zones: strong while "public in front, private at the back", faint while the rooms rise, gone before the corridor
      const zA = on ? U.prog(t, B.zones[0], B.zones[0] + 0.5) * (1 - 0.6 * U.prog(t, B.living, B.living + 0.6)) * (1 - U.prog(t, B.corridor - 1.2, B.corridor - 0.6)) : 0;
      zPub.set(zA, 0.55); zPriv.set(on ? U.prog(t, B.zones[1], B.zones[1] + 0.5) * (1 - 0.6 * U.prog(t, B.living, B.living + 0.6)) * (1 - U.prog(t, B.corridor - 1.2, B.corridor - 0.6)) : 0, 0.7);
      // corridor: rises red, then shrinks away
      const cIn = on ? U.prog(t, B.corridor, B.corridor + 0.5) : 0, cOut = smooth(U.prog(t, B.corrGone - 0.9, B.corrGone));
      corr.set(cIn * (1 - U.prog(t, B.corrGone - 0.2, B.corrGone)), 0.7, U.lerp(1, 0.001, cOut));
      const pA = on ? U.prog(t, B.passage - 0.6, B.passage) * (1 - U.prog(t, B.faces - 0.6, B.faces)) : 0;
      pass.set(pA, 0.8 + 0.15 * Math.sin(t * 4.5), 1);
      passArrows.forEach((a, i) => a.set(on ? U.prog(t, B.passage + 0.2 + i * 0.18, B.passage + 0.7 + i * 0.18) * (1 - U.prog(t, B.faces - 0.6, B.faces)) : 0));
      // road strip + entrance arrow on the turning tile
      const rA = on ? U.prog(t, B.faces - 0.4, B.faces + 0.3) * (1 - U.prog(t, B.vaastu - 0.6, B.vaastu)) : 0;
      road.set(rA, 0.95); entry.set(rA);
      if (on) env.setCity(1 - smooth(U.prog(t, B.faces - 0.5, B.faces + 0.6)) + smooth(U.prog(t, B.vaastu - 0.6, B.vaastu + 0.6)));
      // Vaastu: a small panel, no claims
      if (on && t > B.vaastu - 0.1) { const a = U.prog(t, B.vaastu - 0.1, B.vaastu + 0.35) * (1 - U.prog(t, to - 0.5, to)); env.panel({ big: 'Vaastu', small: 'SEPARATE VIDEO', pos: [10, 15, 19], scale: Math.max(0.0001, U.backOut(a) * 0.8), alpha: a, key: 'vaastu' }); }
    },
    draw(t) {
      const { ctx } = env; if (!inWin(t)) return;
      env.chapterCard(t, 2, 'Ground-floor layout', from + 0.4);
      // PUBLIC / PRIVATE labels on the zones
      const zl = U.prog(t, B.zones[0], B.zones[0] + 0.3) * (1 - U.prog(t, B.living - 0.3, B.living + 0.2));
      if (zl > 0) { const p = env.scr(10, 2.5, 0.5), q = env.scr(10, 27.5, 0.5);
        O.tag('PUBLIC · FRONT', p[0], p[1] + 30, 40, '#fff', BRAND.orange, zl, U.backOut(zl));
        const z2 = U.prog(t, B.zones[1], B.zones[1] + 0.3) * (1 - U.prog(t, B.living - 0.3, B.living + 0.2)); O.tag('PRIVATE · BACK', q[0], q[1] - 30, 40, '#fff', env.DEEP, z2, U.backOut(z2)); }
      // rooms land with rings + labels
      [['Living room', 'FRONT · FACES THE ROAD', 0, B.living, B.kitchen - 0.7], ['Kitchen + dining', 'TOGETHER · BEHIND THE LIVING', 2, B.kitchen, B.bedrooms - 0.7], ['Bedrooms', 'BACK · QUIET', 4, B.bedrooms, B.corridor - 1.4]].forEach(([s, sub, i, t0, t1]) => {
        const [x0, y0, x1, y1] = env.plan.rooms[i].r; const cx = i === 4 ? 10 : (x0 + x1) / 2, cy = (y0 + y1) / 2; const b = env.scr(cx, cy, 0.4);
        env.ring(b, t, t0 + 0.05, BRAND.orange, 10, 140);
        const a = U.prog(t, t0 + 0.6, t0 + 1.0) * (1 - U.prog(t, t1 - 0.4, t1));   // one big label at a time, once the push has landed
        if (a > 0) { const e = U.easeOut(a); env.card(70, 300, 600, 150, a); O.text(s, 110, 362, 64, env.INK, 700, 'left', a, 'Cormorant'); O.text(sub, 112, 412, 24, '#FFB37E', 800, 'left', a, 'Inter', 4);
          ctx.save(); ctx.globalAlpha = a * 0.8; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(670, 375); ctx.lineTo(U.lerp(670, b[0], e), U.lerp(375, b[1], e)); ctx.stroke(); ctx.restore(); } });
      // corridor: big red X, then "one short passage"
      const xa = U.prog(t, B.corrX - 0.1, B.corrX + 0.2) * (1 - U.prog(t, B.corrGone - 0.5, B.corrGone));
      if (xa > 0) { const c = env.scr(10, 16, 1); const r = 70 * U.backOut(xa); ctx.save(); ctx.globalAlpha = xa; ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(217,58,43,0.6)'; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(c[0] - r, c[1] - r); ctx.lineTo(c[0] + r, c[1] + r); ctx.moveTo(c[0] + r, c[1] - r); ctx.lineTo(c[0] - r, c[1] + r); ctx.stroke(); ctx.restore(); }
      const ca = U.prog(t, B.corridor, B.corridor + 0.3) * (1 - U.prog(t, B.corrGone - 0.5, B.corrGone));
      if (ca > 0) { env.card(70, 300, 640, 120, ca); O.text('long corridor', 110, 352, 58, '#FF8A7A', 700, 'left', ca, 'Cormorant'); O.text('= SPACE YOU PAY FOR, NEVER USE', 112, 396, 22, env.INK, 800, 'left', ca, 'Inter', 3); }
      const pa = U.prog(t, B.passage, B.passage + 0.3) * (1 - U.prog(t, B.faces - 0.6, B.faces));
      if (pa > 0) { const c = env.scr(11.5, 16.5, 0.5); env.card(70, 300, 600, 120, pa); O.text('one short passage', 110, 352, 58, env.INK, 700, 'left', pa, 'Cormorant'); O.text('ROOMS OPEN OFF IT', 112, 396, 22, '#FFB37E', 800, 'left', pa, 'Inter', 4);
        const e = U.easeOut(pa); ctx.save(); ctx.globalAlpha = pa * 0.85; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(670, 360); ctx.lineTo(U.lerp(670, c[0], e), U.lerp(360, c[1], e)); ctx.stroke(); ctx.restore(); }
      // ROAD label rides on the turning road strip; entrance follows
      const ra = U.prog(t, B.faces - 0.2, B.faces + 0.3) * (1 - U.prog(t, B.vaastu - 0.6, B.vaastu));
      if (ra > 0) { const p = rp(10, -1.9, 0.6, t); O.tag('ROAD', p[0], p[1] + 56, 38, '#fff', '#3E2A1E', ra, 1);
        const e = rp(5.5, 3, 11, t); O.tag('entrance', e[0], e[1] - 20, 32, '#fff', BRAND.orange, ra * U.prog(t, B.faces + 0.2, B.faces + 0.5), 1);
        // small compass card: which side the road is on
        const side = t < B.east + 0.2 ? '' : t < B.north + 0.6 ? 'ROAD ON THE EAST' : t < B.back - 1.4 ? 'ROAD ON THE NORTH' : '';
        const sa = side ? U.prog(t, side === 'ROAD ON THE EAST' ? B.east + 0.2 : B.north + 0.6, (side === 'ROAD ON THE EAST' ? B.east : B.north) + 0.9) * ra : 0;
        if (sa > 0) { env.card(1460, 820, 400, 86, sa); O.text(side, 1660, 864, 30, env.INK, 800, 'center', sa, 'Inter', 4); } }
      const ia = U.prog(t, B.same, B.same + 0.3) * (1 - U.prog(t, B.back + 1.2, B.back + 1.6));
      if (ia > 0) { env.card(1300, 820, 560, 86, ia); O.text('living → road · bedrooms → away', 1580, 864, 30, env.INK, 700, 'center', ia, 'Inter'); }
    },
  };
}
