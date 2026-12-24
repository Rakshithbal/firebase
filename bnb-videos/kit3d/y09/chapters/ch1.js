// Y09 chapter 1 — Cement types. Hero camera on the three unbranded bags (OPC · PPC · PSC), slow pushes.
// Each bag spins when named and a compare column builds across the top (qualitative chips only, no numbers).
// S1_7: a "GRADE ——" tag rings each bag's label. S1_8: engineer card "type + grade: structure · mix · weather · site" + confirm line.
// No brand names, no rankings, no numbers.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from;
    const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z]/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S1_1'), opc: tl.start('S1_2'), faster: w('S1_2', 'faster'), quick: w('S1_3', 'quickly'),
    ppc: tl.start('S1_4'), blended: w('S1_4', 'blended'), slow: w('S1_5', 'slowly'), durab: w('S1_5', 'durability'), easier: w('S1_5', 'easier'),
    psc: tl.start('S1_6'), slag: w('S1_6', 'slag'), another: w('S1_6', 'another'),
    grades: tl.start('S1_7'), eng: tl.start('S1_8'), structure: w('S1_8', 'structure'), mix: w('S1_8', 'mix'), weather: w('S1_8', 'weather'), site: w('S1_8', 'site'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  const hero = C.cams.hero;
  const K = (o) => Object.assign({}, hero, { tx: 960, ty: 800 }, o);
  const keys = [
    H(from + 0.9, K({ s: 128, yaw: -0.22 })), H(B.ppc - 0.4, K({ s: 136, yaw: -0.28 })),
    H(B.psc + 0.2, K({ s: 142, yaw: -0.34 })), H(B.eng - 0.3, K({ s: 150, yaw: -0.38 })),
    H(B.eng + 0.9, K({ s: 140, yaw: -0.3 })), H(to + 0.6, K({ s: 136, yaw: -0.26 })),
  ];
  const TYPES = ['OPC', 'PPC', 'PSC'];
  const NAMED = { OPC: B.opc, PPC: B.ppc, PSC: B.psc };

  function update(t) {
    if (!inWin(t)) return;
    TYPES.forEach((ty, i) => { const b = C.bags[ty];
      b.set(P(t, from + 0.2 + i * 0.25, from + 1.1 + i * 0.25));
      const n = NAMED[ty]; b.spin(env.smooth(P(t, n, n + 1.3)) + 0.04 * Math.sin(t * 0.8 + i)); });
  }

  // ---- 2D helpers
  function chip(s, x, y, a, bg, col = '#fff') { if (a <= 0) return 0; ctx.save(); ctx.globalAlpha *= a; ctx.font = '700 21px Inter';
    const wd = ctx.measureText(s).width + 30; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x, y - 17, wd, 34, 17); ctx.fill();
    ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(s, x + 15, y + 1); ctx.restore(); return wd; }
  const COL = { OPC: '#A9A39B', PPC: '#D9C3A0', PSC: '#9AA7B3' };
  const CARDS = {
    OPC: { name: 'Ordinary Portland cement', chips: [['faster early strength', B.faster, BRAND.orange]], note: ['useful when work must move quickly', B.quick] },
    PPC: { name: 'Portland pozzolana cement', chips: [['blended (e.g. fly ash)', B.blended, '#7A5A3A'], ['slower at first', B.slow, '#7A5A3A'], ['durability · workability', B.durab, TEAL]], note: ['often chosen for durability, easier to work', B.easier] },
    PSC: { name: 'Portland slag cement', chips: [['blended with slag', B.slag, '#4E6276'], ['another durability option', B.another, TEAL]], note: null },
  };

  function column(ty, i, t, dim) {
    const t0 = NAMED[ty]; const a = P(t, t0 - 0.1, t0 + 0.4) * dim; if (a <= 0) return;
    const x = 90 + i * 590, y = 118, wd = 560, ht = 350; const e = U.easeOut(P(t, t0 - 0.1, t0 + 0.5));
    ctx.save(); ctx.translate(0, -24 * (1 - e)); env.card(x, y, wd, ht, a);
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = COL[ty]; ctx.beginPath(); ctx.roundRect(x + 28, y + 28, 14, 58, 7); ctx.fill(); ctx.restore();
    O.text(ty, x + 58, y + 64, 58, INK, 700, 'left', a, 'Cormorant');
    O.text(CARDS[ty].name.toUpperCase(), x + 30, y + 112, 17, SOFT, 800, 'left', a, 'Inter', 3);
    let cy = y + 162; CARDS[ty].chips.forEach(([s, tc, bg]) => { const ca = a * P(t, tc - 0.1, tc + 0.3); chip(s, x + 30, cy, ca, bg); if (ca > 0) cy += 48; });
    const nt = CARDS[ty].note; if (nt) { const na = a * P(t, nt[1] - 0.1, nt[1] + 0.4); O.text(nt[0], x + 30, cy + 12, 23, INK, 600, 'left', na * 0.92, 'Inter'); }
    ctx.restore();
    // leader from the column to its bag + ring when named
    const bp = env.scr(...C.bags[ty].pos); const la = a * P(t, t0 + 0.3, t0 + 0.8) * (t < B.grades - 0.3 ? 1 : 1 - P(t, B.grades - 0.3, B.grades));
    if (la > 0) { ctx.save(); ctx.globalAlpha *= la * 0.7; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 2.5; ctx.setLineDash([7, 7]);
      ctx.beginPath(); ctx.moveTo(x + wd / 2, y + ht); ctx.lineTo(bp[0], bp[1] - 70); ctx.stroke(); ctx.restore(); }
    env.ring([bp[0], bp[1] - 20], t, t0 + 0.05, BRAND.orange, 20, 150);
  }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 1, 'Cement types', from + 0.4);
    // compare columns (dim when the engineer card takes over)
    const dim = f * (1 - 0.75 * P(t, B.eng - 0.3, B.eng + 0.3));
    TYPES.forEach((ty, i) => column(ty, i, t, dim));
    // S1_7 — a "GRADE ——" tag on each bag's label, staggered
    TYPES.forEach((ty, i) => { const g0 = B.grades + 0.35 + i * 0.35; const ga = P(t, g0, g0 + 0.3) * (1 - P(t, B.eng + 1.2, B.eng + 1.8)) * f; if (ga <= 0) return;
      const bp = env.scr(C.bags[ty].pos[0], C.bags[ty].pos[1], 1.2); O.tag('GRADE ——', bp[0], bp[1] + 150, 26, '#fff', env.DEEP, ga, U.backOut(Math.min(1, ga)));
      env.ring([bp[0], bp[1]], t, g0, BRAND.orange, 16, 110); });
    // S1_8 — engineer card, centred over the dimmed columns
    const ea = P(t, B.eng - 0.1, B.eng + 0.4) * f;
    if (ea > 0) { const x = 460, y = 150, wd = 1000, ht = 250; const e = U.easeOut(P(t, B.eng - 0.1, B.eng + 0.5));
      ctx.save(); ctx.translate(0, 20 * (1 - e)); env.card(x, y, wd, ht, ea);
      // hard-hat icon
      ctx.save(); ctx.globalAlpha *= ea; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(x + 80, y + 92, 34, Math.PI, 0); ctx.fill(); ctx.fillRect(x + 36, y + 90, 88, 10); ctx.restore();
      O.text('YOUR ENGINEER CHOOSES', x + 150, y + 64, 20, SOFT, 800, 'left', ea, 'Inter', 4);
      O.text('Type + grade', x + 150, y + 112, 52, INK, 700, 'left', ea, 'Cormorant');
      let cx = x + 46; [['structure', B.structure], ['mix', B.mix], ['weather', B.weather], ['site', B.site]].forEach(([s, tc]) => {
        const ca = ea * P(t, tc - 0.1, tc + 0.3); const wd2 = chip(s, cx, y + 172, ca, TEAL); cx += (wd2 || 0) + 14; });
      O.text('[confirm with your engineer]', x + 46, y + 226, 18, SOFT, 600, 'left', ea * 0.85, 'Inter');
      ctx.restore(); }
  }

  return { from, to, keys, update, draw, words: ['opc', 'faster', 'quickly', 'ppc', 'blended', 'slowly', 'durability', 'psc', 'slag', 'grades', 'engineer', 'structure', 'mix', 'weather', 'site'] };
};
