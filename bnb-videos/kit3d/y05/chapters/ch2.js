// Y05 · Chapter 2 — Entrance. Traditional guidance (north/east), but the road decides: the road swings round the plot and the entrance follows it;
// a consultant marks the door on the road side; forcing the entrance away from the road = a long awkward path through the house (red, crossed out).
export default (env) => {
  const { U, tl, O, ctx, BRAND } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const W = (id, w, n) => tl.word(id, w, n);
  const TEAL = '#2AA39A', RED = '#D93A2B';
  const B = {
    north: W('S2_1', 'north'), east: W('S2_1', 'east'), road: W('S2_2', 'road'), south: W('S2_3', 'south'), west: W('S2_3', 'west'), well: W('S2_3', 'perfectly'),
    cons: W('S2_4', 'consultant'), door: W('S2_4', 'door'), approach: W('S2_4', 'approach'),
    force: W('S2_5', 'force'), long: W('S2_5', 'long'), path: W('S2_5', 'path'), house: W('S2_5', 'house'),
    advise: W('S2_6', 'advise'), road2: W('S2_6', 'road'), living: W('S2_6', 'living'),
  };
  // road side over time: east(0) → north(1) → west(2) → south(3) on "south" → back to west(2) on "west"; held there for the consultant + mistake; home to east(4≡0) at the end
  const SIDE = [[from, 0], [B.road + 0.15, 0], [B.road + 1.25, 1], [B.road + 1.45, 1], [B.south - 0.05, 2], [B.south - 0.05, 2], [B.south + 0.05, 2], [B.south + 0.9, 3],
    [B.west + 0.15, 3], [B.west + 1.0, 2], [B.advise - 0.2, 2], [B.advise + 1.6, 3], [B.road2 - 0.3, 3], [B.road2 + 1.0, 4], [to + 1, 4]];
  const sideAt = (t) => { for (let i = 1; i < SIDE.length; i++) { const [t1, v1] = SIDE[i], [t0, v0] = SIDE[i - 1]; if (t <= t1) return t1 <= t0 ? v1 : v0 + (v1 - v0) * U.prog(t, t0, t1); } return 4; };
  // gate point for a continuous side value (midpoint of the plot edge, blended between sides)
  const GATES = [[15, -6.5], [36.5, 20], [15, 46.5], [-6.5, 20]];   // on the road itself, just outside the plot edge
  const gateAt = (s) => { const k0 = Math.floor(s), f = s - k0, e = f * f * (3 - 2 * f); const a = GATES[((k0 % 4) + 4) % 4], b = GATES[(((k0 + 1) % 4) + 4) % 4]; return [U.lerp(a[0], b[0], e), U.lerp(a[1], b[1], e)]; };
  // the mistake: road on the west, entrance forced onto the east wall → a long path through the house (red arrow chain)
  const P = [[15, 45.0, 2.2], [15, 30.0, 2.2], [15, 19.0, 2.2], [16.5, 6.0, 2.2]];
  const red = [0, 1, 2].map((i) => env.ov.arrow(P[i], P[i + 1], RED, 0.32));
  // consultant's door on the west side + its short approach
  const DOOR = [20.5, 38], GATE_W = [20.5, 45];

  const WHOLE = { s: 12.6, yaw: -0.82, pitch: 0.74, tx: 1060, ty: 560 }, WHOLE2 = { s: 13.2, yaw: -0.76, pitch: 0.74, tx: 1060, ty: 560 };
  const HIGH = { s: 12.0, yaw: -0.72, pitch: 0.7, tx: 1000, ty: 560 }, HIGH2 = { s: 12.4, yaw: -0.66, pitch: 0.7, tx: 1000, ty: 560 };
  const WEST = { s: 13.4, yaw: -0.6, pitch: 0.72, tx: 1160, ty: 560 }, WEST2 = { s: 14.0, yaw: -0.56, pitch: 0.72, tx: 1160, ty: 560 };
  const END = { s: 12.8, yaw: -0.72, pitch: 0.74, tx: 1120, ty: 560 }, END2 = { s: 13.3, yaw: -0.76, pitch: 0.76, tx: 1100, ty: 560 };
  const keys = [
    env.HOLD(from + 0.9, WHOLE), env.HOLD(B.road - 0.5, WHOLE2),        // N + E zones, guidance card
    env.HOLD(B.road + 0.6, HIGH), env.HOLD(B.cons - 0.7, HIGH2),         // road swings round all four sides
    env.HOLD(B.cons + 0.4, WEST), env.HOLD(B.advise - 0.8, WEST2),       // consultant's door on the west side, then the forced-entrance mistake
    env.HOLD(B.advise + 0.4, END), env.HOLD(to + 0.3, END2),             // road comes home, "decided together"
  ];

  const card = (lines, a, w = 640) => { if (a <= 0) return; const h = 70 + lines.length * 52; env.card(70, 300, w, h, a);
    lines.forEach(([s, size, col, font, wt, sp], i) => O.text(s, 110, 350 + i * 52, size, col, wt || 700, 'left', a, font || 'Cormorant', sp || 0)); };

  return {
    from, to, keys,
    words: ['entrance', 'north', 'east', 'road', 'decides', 'south', 'west', 'perfectly', 'consultant', 'door', 'approach', 'force', 'awkward', 'path', 'together', 'architect', 'parking', 'living'],
    update(t) {
      const on = inWin(t);
      red.forEach((r, i) => r.set(on ? U.prog(t, B.long - 0.2 + i * 0.35, B.long + 0.5 + i * 0.35) * (1 - U.prog(t, B.advise - 0.4, B.advise + 0.1)) : 0));
      if (!on) return;
      env.RD.setSide(sideAt(t));
      // N + E zones glow softly with the guidance line
      const z = U.prog(t, B.north - 0.2, B.north + 0.4) * (1 - U.prog(t, B.road - 0.2, B.road + 0.4));
      env.Z.glow('N', 0.95 * U.prog(t, B.north - 0.2, B.north + 0.4) * (1 - U.prog(t, B.road - 0.2, B.road + 0.4)));
      env.Z.glow('E', 0.95 * U.prog(t, B.east - 0.2, B.east + 0.4) * (1 - U.prog(t, B.road - 0.2, B.road + 0.4)));
      if (z > 0) env.Z.grid(0.5 * z);
      env.rose.rotate(0.04 * Math.sin((t - from) * 0.35));
      // the forced entrance: the real door on the east glows red during the mistake
      env.house.ground.doorMaterial.emissiveIntensity = 0.25 + 0.6 * U.bump(t, B.force + 0.4, 0.5);
    },
    draw(t) {
      if (!inWin(t)) return;
      env.chapterCard(t, 2, 'Entrance', from + 0.4);
      // guidance card (S2_1)
      const g = U.prog(t, B.north - 0.6, B.north - 0.1) * (1 - U.prog(t, B.road - 0.4, B.road));
      card([['TRADITIONAL GUIDANCE', 24, '#FFB37E', 'Inter', 800, 5], ['Often north or east', 54, env.INK], ['confirm with your consultant', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1]], g);
      if (g > 0) { ['N', 'E'].forEach((n, i) => { const tt = i ? B.east : B.north; const a = g * U.prog(t, tt - 0.2, tt + 0.3); if (a <= 0) return; const p = env.scr(...env.Z.label(n), 1.5); O.tag(n === 'N' ? 'north' : 'east', p[0], p[1], 30, '#fff', BRAND.orange, a, U.backOut(a)); }); }
      // road card while it swings
      const rc = U.prog(t, B.road - 0.1, B.road + 0.3) * (1 - U.prog(t, B.cons - 0.5, B.cons - 0.1));
      card([['YOUR ROAD DECIDES', 24, '#FFB37E', 'Inter', 800, 5], ['The entrance follows', 54, env.INK], ['the side the road is on', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1]], rc);
      // entrance marker following the road (until the consultant beat)
      const em = U.prog(t, B.road - 0.1, B.road + 0.3) * (1 - U.prog(t, B.cons - 0.2, B.cons + 0.2));
      if (em > 0) { const s = sideAt(t), gp = gateAt(s), p = env.scr(gp[0], gp[1], 2.5); env.ring(p, t, B.road + 0.1);
        ctx.save(); ctx.globalAlpha *= em; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(p[0], p[1] + 46, 11, 0, 7); ctx.fill(); ctx.restore();
        O.tag('entrance', p[0], p[1], 32, '#fff', BRAND.orange, em, 1);
        // the sides as the road reaches them
        [[B.south + 0.6, B.west + 0.1, 'south-facing'], [B.west + 0.8, B.cons - 0.2, 'west-facing']].forEach(([a0, a1, s2]) => { const a = U.prog(t, a0, a0 + 0.3) * (1 - U.prog(t, a1 - 0.2, a1)); if (a > 0) O.tag(s2, p[0], p[1] - 62, 28, '#fff', env.DEEP, a, U.backOut(a)); });
        const ok = U.prog(t, B.well - 0.3, B.well + 0.1) * (1 - U.prog(t, B.cons - 0.4, B.cons));
        if (ok > 0) O.tag('✓ works perfectly well', p[0], p[1] + 100, 30, '#fff', TEAL, ok, U.backOut(ok)); }
      // consultant marks the door on that side + a short dashed approach
      const cm = U.prog(t, B.door - 0.3, B.door + 0.2) * (1 - U.prog(t, B.force - 0.4, B.force));
      card([['A CONSULTANT ADVISES', 24, '#FFB37E', 'Inter', 800, 5], ['Where on that side', 54, env.INK], ['the door sits · how you approach it', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1]], U.prog(t, B.cons - 0.1, B.cons + 0.3) * (1 - U.prog(t, B.force - 0.4, B.force)));
      if (cm > 0) { const d = env.scr(DOOR[0], DOOR[1], 0.8), gp = env.scr(GATE_W[0], GATE_W[1], 0.8); const ap = U.prog(t, B.approach - 0.2, B.approach + 0.6);
        ctx.save(); ctx.globalAlpha *= cm; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(gp[0], gp[1]); ctx.lineTo(U.lerp(gp[0], d[0], ap), U.lerp(gp[1], d[1], ap)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(d[0], d[1], 16 * U.backOut(cm), 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
        env.ring(d, t, B.door); O.tag('door here', d[0] + 20, d[1] - 54, 30, '#fff', BRAND.orange, cm, U.backOut(cm)); }
      // the mistake: entrance forced away from the road
      const mk = U.prog(t, B.force - 0.2, B.force + 0.3) * (1 - U.prog(t, B.advise - 0.4, B.advise));
      card([['DON\u2019T FORCE IT', 24, '#FF8A7A', 'Inter', 800, 5], ['Entrance away from the road', 46, env.INK], ['= a long, awkward path through the house', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1]], mk, 680);
      if (mk > 0) { const m = env.scr(15, 22, 1.5); const x = U.prog(t, B.house - 0.1, B.house + 0.35);
        O.tag('✗ long, awkward path', m[0] + 30, m[1] - 70, 30, '#fff', RED, U.prog(t, B.path - 0.2, B.path + 0.2) * mk, 1);
        if (x > 0) { ctx.save(); ctx.globalAlpha *= mk; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; const r = 70;
          ctx.beginPath(); ctx.moveTo(m[0] - r, m[1] - r); ctx.lineTo(m[0] - r + 2 * r * Math.min(1, x * 2), m[1] - r + 2 * r * Math.min(1, x * 2)); ctx.stroke();
          if (x > 0.5) { const k = (x - 0.5) * 2; ctx.beginPath(); ctx.moveTo(m[0] + r, m[1] - r); ctx.lineTo(m[0] + r - 2 * r * k, m[1] - r + 2 * r * k); ctx.stroke(); } ctx.restore(); } }
      // decided together
      const dt = U.prog(t, B.advise - 0.1, B.advise + 0.3) * (1 - U.prog(t, to - 0.6, to - 0.1));
      card([['DECIDED TOGETHER', 24, '#FFB37E', 'Inter', 800, 5], ['Road + direction', 56, env.INK], ['consultant advises · architect fits it to', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1],
        ['the road, the parking and the living room', 22, 'rgba(255,255,255,0.7)', 'Inter', 600, 1]], dt, 680);
      if (dt > 0) { const gp = env.scr(...gateAt(sideAt(t)), 2.5); const a = dt * U.prog(t, B.road2 + 0.9, B.road2 + 1.3); if (a > 0) { O.tag('entrance', gp[0], gp[1], 32, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(gp, t, B.road2 + 1.0); } }
    },
  };
};
