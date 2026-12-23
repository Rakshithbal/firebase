// Y04 chapter 5 — Budget tips. The front strips back to plain (scattered windows), then only the cheap moves come back:
// shade + proportion first, one feature material on the stair bay only. A dark-glass "budget slider" (no numbers) barely moves.
// S5_6: simple front built well (teal ✓) vs a busy front built badly (red ✗), then the full design returns for chapter 6.
export default function (env) {
  const { U, tl, O, BRAND, H, FEATURES } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const P = U.prog, TEAL = '#1FA39A', RED = '#D93A2B';
  const w = (id, s, n) => tl.word(id, s, n);
  const B = {
    shade: w('S5_2', 'shade'), prop: w('S5_2', 'proportion'), little: w('S5_3', 'little'), change: w('S5_3', 'change'),
    feature: w('S5_4', 'feature'), one: w('S5_4', 'one'), only: w('S5_4', 'only'), simpleK: w('S5_5', 'simple'), mason: w('S5_5', 'mason'),
    simple: w('S5_6', 'simple'), well: w('S5_6', 'well'), expensive: w('S5_6', 'expensive'), complicated: w('S5_6', 'complicated'), badly: w('S5_6', 'badly'),
  };
  const BACK = B.badly + 0.55;   // the full design returns from here, done by to - 0.15
  const FRAME = { s: 24, yaw: -0.42, pitch: 1.12, tx: 1230, ty: 640 };
  const keys = [
    env.HOLD(from, FRAME), env.HOLD(from + 3.2, { ...FRAME, s: 24.6 }),
    env.HOLD(B.feature - 0.2, { ...FRAME, s: 25.6 }), env.HOLD(B.simple - 0.6, { ...FRAME, s: 26.2 }),
    env.HOLD(to - 0.05, { ...FRAME, s: 26.6 }),
  ];
  // slider knob: tiny steps only (cheap moves); never a number on screen
  const knob = (t) => 0.1 + 0.14 * U.easeOut(P(t, B.shade, B.shade + 0.7)) + 0.12 * U.easeOut(P(t, B.feature, B.feature + 0.7));

  return {
    from, to, keys,
    words: ['premium', 'shade', 'proportion', 'little', 'feature', 'one', 'mason', 'simple', 'expensive', 'complicated', 'badly'],
    update(t) {
      if (!inWin(t)) return;
      // the full design strips back to plain at the top of the chapter, then the cheap moves return one by one
      const off = 1 - U.easeInOut(P(t, from, from + 1.0)); const back = U.easeInOut(P(t, BACK, to - 0.15));
      FEATURES.forEach((f) => H[f].set(Math.max(off, back)));
      // proportion: windows scatter as the front strips back, then snap to the grid on "proportion"
      const mis = P(t, from + 0.5, from + 1.6) * (1 - U.easeInOut(P(t, B.prop - 0.1, B.prop + 0.7)));
      H.windows.forEach((x) => x.set(mis));
      // shade first
      H.chajjas.set(Math.max(off, back, P(t, B.shade - 0.05, B.shade + 0.9)));
      // one feature material, on the stair bay only
      H.cladding.set(Math.max(off, back, P(t, B.feature, B.feature + 1.1)));
      // S5_6: the busy front built badly (clutter + streaks + a lifting panel), then away again
      const bad = P(t, B.complicated - 0.15, B.complicated + 0.45) * (1 - P(t, BACK - 0.1, BACK + 0.6));
      H.clutter.set(bad); H.streaks.set(bad * 0.9); H.panelLift.set(bad * 0.8, true);
      env.sun(0.86);   // raking light so the sunshade shadows read on the plain wall
    },
    draw(t) {
      if (!inWin(t)) return; const { ctx } = env;
      env.chapterCard(t, 5, 'Budget tips', from + 0.4);
      // ---- budget slider card (no numbers)
      const ca = P(t, tl.start('S5_2') - 0.3, tl.start('S5_2') + 0.2) * (1 - P(t, B.simple - 0.5, B.simple - 0.1));
      if (ca > 0) {
        const x0 = 70, y0 = 300, cw = 780, ch = 330; env.card(x0, y0, cw, ch, ca);
        O.text('BUDGET', x0 + 40, y0 + 50, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
        O.text('A premium look, a small spend', x0 + 40, y0 + 100, 40, env.INK, 700, 'left', ca, 'Cormorant');
        const bx = x0 + 40, by = y0 + 168, bw = cw - 80;
        ctx.save(); ctx.globalAlpha *= ca;
        ctx.fillStyle = 'rgba(255,222,190,0.18)'; ctx.beginPath(); ctx.roundRect(bx, by - 7, bw, 14, 7); ctx.fill();
        const k = knob(t); const fillG = ctx.createLinearGradient(bx, 0, bx + bw * k, 0); fillG.addColorStop(0, TEAL); fillG.addColorStop(1, BRAND.orange);
        ctx.fillStyle = fillG; ctx.beginPath(); ctx.roundRect(bx, by - 7, Math.max(14, bw * k), 14, 7); ctx.fill();
        ctx.fillStyle = '#FFF6EC'; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(bx + bw * k, by, 15, 0, 7); ctx.fill(); ctx.restore();
        env.ring([bx + bw * knob(t), by], t, B.shade + 0.1, TEAL, 10, 60); env.ring([bx + bw * knob(t), by], t, B.feature + 0.1, BRAND.orange, 10, 60);
        // items, each lands on its word
        const items = [['Shade + proportion', 'SPEND HERE FIRST', B.shade, TEAL], ['Feature material', 'ONLY ONE PART', B.feature, BRAND.orange], ['Simple to build', 'EASY FOR YOUR MASON', B.mason, '#FFB37E']];
        items.forEach(([a, b, t0, c], i) => { const ia = ca * P(t, t0 - 0.1, t0 + 0.3); if (ia <= 0) return; const y = by + 52 + i * 40;
          ctx.save(); ctx.globalAlpha *= ia; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(bx + 8, y - 2, 6, 0, 7); ctx.fill(); ctx.restore();
          O.text(a, bx + 26, y, 28, env.INK, 700, 'left', ia, 'Inter'); O.text(b, bx + 330, y, 20, c, 800, 'left', ia, 'Inter', 3); });
      }
      // ---- tags on the house
      const ta = P(t, B.prop, B.prop + 0.3) * (1 - P(t, B.feature - 0.4, B.feature));
      if (ta > 0) { const p = env.scr(22, 5, 12.2); O.tag('shade + neat grid', p[0] + 150, p[1] - 150, 30, '#fff', TEAL, ta, U.backOut(ta)); }
      const pa = P(t, B.only, B.only + 0.3) * (1 - P(t, B.simple - 0.5, B.simple - 0.1));
      if (pa > 0) { const p = env.scr(5, 5, 14); O.tag('premium look · small spend', p[0] - 40, p[1] + 150, 32, '#fff', BRAND.orange, pa, U.backOut(pa)); env.ring(p, t, B.only, BRAND.orange, 20, 140); }
      // S5_6 comparison: ✓ simple · built well → ✗ complicated · built badly → back
      const ga = P(t, B.simple, B.simple + 0.3) * (1 - P(t, B.complicated - 0.35, B.complicated - 0.1));
      const ra = P(t, B.complicated, B.complicated + 0.3) * (1 - P(t, BACK - 0.1, BACK + 0.3));
      const vx = 300, vy = 460;
      if (ga > 0) { env.card(70, 370, 700, 170, ga); O.text('✓', vx - 170, vy, 80, TEAL, 800, 'center', ga, 'Inter');
        O.text('Simple front', vx - 110, vy - 22, 54, env.INK, 700, 'left', ga, 'Cormorant'); O.text('BUILT WELL · LOOKS EXPENSIVE', vx - 110, vy + 30, 22, '#7FE0D6', 800, 'left', ga, 'Inter', 3); }
      if (ra > 0) { env.card(70, 370, 700, 170, ra); O.text('✗', vx - 170, vy, 80, RED, 800, 'center', ra, 'Inter');
        O.text('Complicated front', vx - 110, vy - 22, 54, env.INK, 700, 'left', ra, 'Cormorant'); O.text('BUILT BADLY · LOOKS CHEAP', vx - 110, vy + 30, 22, '#FF8B7E', 800, 'left', ra, 'Inter', 3);
        const p = env.scr(19, 5, 11); O.tag('too many materials', p[0] + 120, p[1] - 200, 30, '#fff', RED, ra, U.backOut(ra)); env.ring(p, t, B.complicated, RED, 20, 160); }
    },
  };
}
