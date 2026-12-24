// Y07 chapter 1 — Before you start (mistakes 1–2).
// Mistake 1 (S1_1–S1_4): counter 0→1, close on the front-left corner: the test pit digs, the soil strata column rises; "two plots, same street" split card
// with two different strata stacks; fix card line "Ask your engineer · test before the foundation is designed" + [confirm with your engineer].
// Mistake 2 (S1_5–S1_8): counter 1→2, glide to the site table: the drawing unrolls with a 2D "SAMPLE" stamp; red tags loans · authority · resale;
// then the sleeve board rises (yaw −1.2 framing): the drawing pinned where the mason can see it, teal "on site, followed"; S1_8 a red "locked in an office" icon, crossed.
export default function (env) {
  const { U, tl, O, BRAND, S, ctx } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const P = U.prog, RED = '#D93A2B', TEAL = '#1FA39A', INK = env.INK;
  const w = (id, s, n) => tl.word(id, s, n);
  const B = {
    m1: w('S1_1', 'one'), soil: w('S1_2', 'soil'), carry: w('S1_2', 'carry'), two: tl.start('S1_3'), under: w('S1_3', 'underneath'),
    engineer: w('S1_4', 'engineer'), before: w('S1_4', 'before'), follow: w('S1_4', 'follow'),
    m2: w('S1_5', 'two'), drawings: w('S1_5', 'drawings'), loans: w('S1_6', 'loans'), authority: w('S1_6', 'authority'), sell: w('S1_6', 'sell'),
    approved: w('S1_7', 'approved'), structural: w('S1_7', 'structural'), site: w('S1_7', 'site'), followed: w('S1_7', 'followed'),
    locked: w('S1_8', 'locked'), mason: w('S1_8', 'mason'),
  };
  // camera: whole site → pit close-up (pit framed right of the cards) → drawings table → sleeve board from the side → pull back
  const WHOLE = { s: 30, yaw: -0.55, pitch: 0.9, tx: 1150, ty: 600, fx: 15, fy: 18, fz: 6 };
  const PIT = { s: 62, yaw: -0.5, pitch: 0.95, tx: 1180, ty: 610, fx: 7.6, fy: 2.6, fz: 1.0 };
  const TABLE = { s: 66, yaw: -0.35, pitch: 1.0, tx: 1200, ty: 600, fx: 24.6, fy: 3.4, fz: 3.0 };
  const SLEEVE = { s: 62, yaw: 1.0, pitch: 1.02, tx: 1200, ty: 590, fx: 26.8, fy: 5.6, fz: 3.6 };   // the pinned sheet faces −x (into the plot): camera on the −x side (yaw > 0)
  const H = env.HOLD;
  const keys = [
    H(from, WHOLE), H(B.m1 + 0.2, { ...WHOLE, s: 31 }),
    H(B.soil + 0.4, PIT), H(B.two - 0.6, { ...PIT, s: 65 }),
    H(B.two + 0.6, { ...PIT, s: 50, tx: 1260 }), H(B.follow + 0.4, { ...PIT, s: 52, tx: 1260 }),
    H(B.m2 + 1.0, TABLE), H(B.structural - 0.6, { ...TABLE, s: 70 }),
    H(B.site + 0.3, SLEEVE), H(B.locked - 0.7, { ...SLEEVE, s: 66 }),
    H(B.locked + 0.5, { ...WHOLE, s: 33 }), H(to + 0.4, { ...WHOLE, s: 34 }),
  ];
  const fade = (t) => 1 - P(t, to - 0.6, to);

  function card(x, y, wd, h, a) { env.card(x, y, wd, h, a); }
  function mistakeCard(t, n, title, fix, t0, t1, fixT, note) {
    const a = P(t, t0, t0 + 0.4) * (1 - P(t, t1 - 0.4, t1)); if (a <= 0) return;
    const e = U.easeOut(P(t, t0, t0 + 0.5)); ctx.save(); ctx.translate(-40 * (1 - e), 0);
    const f = P(t, fixT, fixT + 0.4); const h = 150 + 92 * f + (note ? 34 * f : 0);
    card(70, 300, 640, h, a);
    ctx.fillStyle = RED; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(116, 342, 9, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    O.text('MISTAKE ' + n, 136, 345, 24, '#FFB37E', 800, 'left', a, 'Inter', 6);
    O.text(title, 110, 400, 50, INK, 700, 'left', a, 'Cormorant');
    if (f > 0) { ctx.save(); ctx.globalAlpha = a * f; ctx.fillStyle = TEAL; ctx.fillRect(110, 438, 300 * U.easeOut(f), 3); ctx.restore();
      O.text('✓ ' + fix[0], 110, 476, 30, '#9FE3D9', 700, 'left', a * f, 'Inter'); if (fix[1]) O.text(fix[1], 140, 512, 24, INK, 600, 'left', a * f, 'Inter');
      if (note) O.text(note, 110, 552, 20, '#FFB37E', 700, 'left', a * f, 'Inter', 1); }
    ctx.restore();
  }
  function tag(s, p, a, bg, size = 30) { if (a <= 0.01) return; O.tag(s, p[0], p[1], size, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  // two strata stacks: same street, different ground
  const STACK_A = [['#B88A5E', 0.25], ['#C9A877', 0.25], ['#9C7350', 0.3], ['#7E6A5A', 0.2]];
  const STACK_B = [['#B88A5E', 0.15], ['#8D6B4F', 0.55], ['#C9A877', 0.1], ['#A8957F', 0.2]];
  function strataCard(t, a) {
    if (a <= 0) return; const x = 70, y = 300, wd = 640, h = 330; card(x, y, wd, h, a);
    O.text('TWO PLOTS · SAME STREET', x + 40, y + 46, 24, '#FFB37E', 800, 'left', a, 'Inter', 6);
    [[STACK_A, 'Plot A', x + 90], [STACK_B, 'Plot B', x + 370]].forEach(([st, lab, sx], k) => {
      const g = U.easeOut(P(t, B.two + 0.2 + k * 0.35, B.two + 0.9 + k * 0.35)); let yy = y + 80; const H2 = 190 * g;
      ctx.save(); ctx.globalAlpha = a; st.forEach(([c, f]) => { ctx.fillStyle = c; ctx.fillRect(sx, yy, 180, H2 * f); yy += H2 * f; }); ctx.strokeStyle = 'rgba(255,230,205,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(sx, y + 80, 180, H2); ctx.restore();
      O.text(lab, sx + 90, y + 300, 28, INK, 700, 'center', a * g, 'Cormorant'); });
    const d = P(t, B.under - 0.1, B.under + 0.4); if (d > 0) { ctx.save(); ctx.globalAlpha = a * d; ctx.fillStyle = BRAND.orange; ctx.font = '700 44px "Cormorant"'; ctx.textAlign = 'center'; ctx.fillText('≠', x + 320, y + 190); ctx.restore(); }
  }
  // drawing locked in an office: a small building outline with a padlock, struck through
  function officeIcon(x, y, a, t) {
    if (a <= 0) return; card(x - 140, y - 120, 280, 250, a);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#F6D9BE'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.strokeRect(x - 70, y - 60, 140, 110); ctx.beginPath(); ctx.moveTo(x - 85, y - 60); ctx.lineTo(x, y - 100); ctx.lineTo(x + 85, y - 60); ctx.stroke();
    ctx.fillStyle = BRAND.orange; ctx.fillRect(x - 22, y - 12, 44, 36); ctx.strokeStyle = BRAND.orange; ctx.beginPath(); ctx.arc(x, y - 14, 14, Math.PI, 0); ctx.stroke();
    const k = U.easeOut(P(t, B.locked + 0.4, B.locked + 0.8)); if (k > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 90, y - 100); ctx.lineTo(x - 90 + 180 * k, y - 100 + 170 * k); ctx.stroke(); }
    ctx.restore(); O.text('locked in an office', x, y + 98, 24, INK, 700, 'center', a, 'Inter');
  }

  return {
    from, to, keys,
    words: ['soil', 'test', 'foundation', 'carry', 'different', 'underneath', 'engineer', 'before', 'approved', 'drawings', 'loans', 'authority', 'sell', 'structural', 'site', 'followed', 'locked', 'mason'],
    update(t) {
      if (!inWin(t)) return;
      env.counter(t < B.m1 ? 0 : t < B.m2 ? 1 : 2, P(t, from, from + 0.5) * fade(t));
      S.pit.set(U.easeInOut(P(t, B.soil - 0.6, B.soil + 1.4)));
      S.soil.set(P(t, B.carry - 0.6, B.carry + 0.8));
      S.drawings.set(U.easeInOut(P(t, B.drawings - 0.2, B.drawings + 1.2)));
      S.sleeve.set(P(t, B.site - 0.5, B.site + 0.4));
    },
    draw(t) {
      if (!inWin(t)) return;
      const f = fade(t);
      env.chapterCard(t, 1, 'Before you start', from + 0.4, 2.6);
      // ---- mistake 1: soil test
      mistakeCard(t, 1, 'Skipping the soil test', ['Ask your engineer', 'test before the foundation is designed'], B.m1 - 0.1, B.two + 0.1, B.engineer, '[confirm with your engineer]');
      strataCard(t, P(t, B.two, B.two + 0.4) * (1 - P(t, B.engineer - 0.5, B.engineer - 0.1)));
      mistakeCard(t, 1, 'Skipping the soil test', ['Ask your engineer', 'test before the foundation is designed'], B.engineer - 0.3, B.m2 - 0.2, B.engineer - 0.3, '[confirm with your engineer]');
      const pa = P(t, B.soil, B.soil + 0.4) * (1 - P(t, B.two - 0.4, B.two)); tag('test pit', env.scr(4.7, 2.7, 1.2), pa * f, env.DEEP);
      const sa = P(t, B.carry, B.carry + 0.4) * (1 - P(t, B.two - 0.4, B.two)); const sp = env.scr(10.5, 2.1, 4.4); tag('what the soil can carry', [sp[0], sp[1] - 30], sa * f, BRAND.orange);
      if (t > B.carry && t < B.carry + 0.7) env.ring(env.scr(10.5, 2.1, 2.5), t, B.carry, BRAND.orange, 12, 120);
      const fa = P(t, B.before, B.before + 0.4) * (1 - P(t, B.m2 - 0.5, B.m2 - 0.1)); tag('✓ test → then design the foundation', [env.scr(7.5, 2.6, 3)[0], env.scr(7.5, 2.6, 3)[1] - 60], fa * f, TEAL);
      // ---- mistake 2: approved drawings
      mistakeCard(t, 2, 'No approved drawings', ['Approve first · drawings on site', 'and followed by the mason'], B.m2 - 0.1, to, B.approved, null);
      const st = P(t, B.drawings + 0.6, B.drawings + 1.0) * (1 - P(t, B.site - 0.5, B.site)); if (st > 0) { const p = env.scr(24.0, 2.7, 3.2);
        ctx.save(); ctx.globalAlpha = st * f; ctx.translate(p[0], p[1] - 10); ctx.rotate(-0.18); const sc = U.lerp(1.4, 1, U.easeOut(P(t, B.drawings + 0.6, B.drawings + 0.95))); ctx.scale(sc, sc);
        ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.strokeRect(-92, -30, 184, 60); ctx.fillStyle = BRAND.orange; ctx.font = '800 38px "Inter"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SAMPLE', 0, 2); ctx.restore(); }
      const risks = [['✗ loans', B.loans, [-230, -150]], ['✗ local authority', B.authority, [-40, -210]], ['✗ resale', B.sell, [190, -150]]];
      const ra = 1 - P(t, B.approved - 0.5, B.approved - 0.1); const c0 = env.scr(24.0, 2.7, 3.2);
      risks.forEach(([s, t0, [dx, dy]]) => { const a = P(t, t0 - 0.05, t0 + 0.3) * ra * f; tag(s, [c0[0] + dx, c0[1] + dy], a, RED); if (a > 0) env.ring([c0[0] + dx, c0[1] + dy], t, t0, RED, 10, 80); });
      const aa = P(t, B.approved, B.approved + 0.4) * (1 - P(t, B.site - 0.6, B.site - 0.2)); tag('✓ approved first', [c0[0], c0[1] - 150], aa * f, TEAL);
      const fo = P(t, B.followed - 0.1, B.followed + 0.3) * (1 - P(t, B.locked - 0.6, B.locked - 0.2)); const sl = env.scr(27.4, 6.1, 5.4);
      tag('✓ on site, followed', [sl[0], sl[1] - 60], fo * f, TEAL); if (t > B.followed && t < B.followed + 0.7) env.ring(env.scr(27.4, 6.1, 3.8), t, B.followed, TEAL, 14, 140);
      const sa2 = P(t, B.site, B.site + 0.4) * (1 - P(t, B.followed - 0.3, B.followed)); tag('where the mason can see it', [sl[0], sl[1] - 60], sa2 * f, env.DEEP);
      // S1_8: the drawing locked in an office doesn't help
      const oa = P(t, B.locked - 0.2, B.locked + 0.3) * f; officeIcon(1480, 380, oa, t);
      const ma = P(t, B.mason - 0.1, B.mason + 0.3) * f; tag('✗ doesn\'t help the mason', [1480, 560], ma, RED);
    },
  };
}
