// Y10 chapter 3 — B-khata. Camera holds on the B document (framed right), slow push.
// S3_1: grey B stamp presses on "deviation"; card "generally: some deviation · not fully approved".
// S3_2: teal "tax collected" chip, amber "approvals?" / "loans?" chips on their words.
// S3_3: "rules + conversion schemes change" with a cycling arrow.
// S3_4: pull back slightly; "check the CURRENT position for THIS property"; neighbour/broker bubbles get crossed out.
// Legal topic: every claim says generally/can; confirm line on screen. No fees, timelines or scheme names.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, K } = env;
  const TEAL = '#1FA39A', AMBER = '#C98A1B', GREYB = '#8A8F96', RED = '#D93A2B', SOFT = '#FFB37E';
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from;
    const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z]/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S3_1'), dev: w('S3_1', 'deviation'), appr: w('S3_1', 'approved'),
    s2: tl.start('S3_2'), tax: w('S3_2', 'tax'), limit: w('S3_2', 'limit'), approvals: w('S3_2', 'approvals'), loans: w('S3_2', 'loans'),
    s3: tl.start('S3_3'), conv: w('S3_3', 'converting'), change: w('S3_3', 'change'),
    s4: tl.start('S3_4'), current: w('S3_4', 'current'), specific: w('S3_4', 'specific'), neigh: w('S3_4', 'neighbour'), broker: w('S3_4', 'broker'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  const C = (o) => Object.assign({}, K.cams.docB, { tx: 1250, ty: 560 }, o);
  const keys = [
    H(from + 0.6, C({ s: 88, yaw: -0.2 })),
    H(B.s3 - 0.3, C({ s: 100, yaw: -0.26 })),
    H(B.s4 + 0.9, C({ s: 72, yaw: -0.3, tx: 1240 })),
    H(to + 0.6, C({ s: 70, yaw: -0.31, tx: 1240 })),
  ];

  function update(t) {
    if (!inWin(t)) return;
    K.stamp.A.set(1);
    K.stamp.B.set(P(t, B.dev - 0.35, B.dev + 0.75));
    const hl = P(t, B.limit - 0.2, B.limit + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.2));
    if (hl > 0) K.docs.B.highlight('area', hl);
  }

  function chip(s, x, y, a, bg, col = '#fff', sc = 1) { if (a <= 0) return 0; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = '700 23px Inter';
    const wd = ctx.measureText(s).width + 34; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(0, -19, wd, 38, 19); ctx.fill();
    ctx.fillStyle = col; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(s, 17, 1); ctx.restore(); return wd; }

  function cross(x, y, r, p, a) { if (p <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const p1 = Math.min(1, p * 2), p2 = Math.max(0, p * 2 - 1);
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * p1, y - r + 2 * r * p1); ctx.stroke();
    if (p2 > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * p2, y - r + 2 * r * p2); ctx.stroke(); }
    ctx.restore(); }

  function bubble(s, x, y, a, sc) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.font = 'italic 600 25px Inter'; const wd = ctx.measureText(s).width + 44;
    ctx.fillStyle = 'rgba(245,238,228,0.95)'; ctx.beginPath(); ctx.roundRect(0, -30, wd, 60, 30); ctx.fill();
    ctx.beginPath(); ctx.moveTo(30, 26); ctx.lineTo(18, 48); ctx.lineTo(52, 28); ctx.fill();
    ctx.fillStyle = '#5A4636'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(s, 22, 1); ctx.restore(); return wd; }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 3, 'B-khata', from + 0.4);

    // tag on the B stamp box once the grey stamp lands
    const sp = env.scr(...K.docs.B.stampAnchor());
    const ta = P(t, B.dev + 0.2, B.dev + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.2)) * f;
    O.tag('B · CAUTION', sp[0], sp[1] - 70, 26, '#fff', GREYB, ta, U.backOut(Math.min(1, ta)));
    env.ring([sp[0], sp[1]], t, B.dev + 0.05, AMBER, 16, 120);

    // S3_1 + S3_2 card (left third)
    const a1 = P(t, B.s1 + 2.4, B.s1 + 2.9) * (1 - P(t, B.s3 - 0.4, B.s3)) * f;
    if (a1 > 0) {
      const x = 70, y = 300, wd = 600, ht = U.lerp(232, 470, U.easeOut(P(t, B.s2 - 0.2, B.s2 + 0.4))); env.card(x, y, wd, ht, a1);
      O.text('B-KHATA · GENERALLY', x + 36, y + 56, 19, SOFT, 800, 'left', a1, 'Inter', 3);
      O.text('A record for property with', x + 36, y + 108, 34, INK, 700, 'left', a1, 'Cormorant');
      let cy = y + 162;
      chip('some deviation from the rules', x + 36, cy, a1 * P(t, B.dev - 0.1, B.dev + 0.3), AMBER); cy += 52;
      chip('or not fully approved', x + 36, cy, a1 * P(t, B.appr - 0.1, B.appr + 0.3), AMBER);
      const a2 = a1 * P(t, B.s2 - 0.1, B.s2 + 0.3);
      if (a2 > 0) {
        ctx.save(); ctx.globalAlpha *= a2; ctx.strokeStyle = 'rgba(255,222,190,0.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 36, y + 248); ctx.lineTo(x + wd - 36, y + 248); ctx.stroke(); ctx.restore();
        chip('✓ local body can collect property tax', x + 36, y + 290, a2 * P(t, B.tax - 0.2, B.tax + 0.2), TEAL);
        O.text('but it can limit things like…', x + 36, y + 352, 24, INK, 600, 'left', a2 * P(t, B.limit - 0.2, B.limit + 0.2), 'Inter');
        const pa = P(t, B.approvals - 0.1, B.approvals + 0.3), pl = P(t, B.loans - 0.1, B.loans + 0.3);
        const w1 = chip('approvals?', x + 36, y + 405, a2 * pa, AMBER, '#fff', U.backOut(Math.min(1, pa)));
        chip('loans?', x + 50 + (w1 || 170), y + 405, a2 * pl, AMBER, '#fff', U.backOut(Math.min(1, pl)));
      }
    }

    // S3_3 card — rules change
    const a3 = P(t, B.s3 - 0.1, B.s3 + 0.4) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.1)) * f;
    if (a3 > 0) {
      const x = 70, y = 320, wd = 600, ht = 300; env.card(x, y, wd, ht, a3);
      O.text('RULES CAN CHANGE', x + 36, y + 56, 19, SOFT, 800, 'left', a3, 'Inter', 3);
      O.text('Rules and schemes for', x + 36, y + 110, 36, INK, 700, 'left', a3, 'Cormorant');
      O.text('converting B-khata', x + 36, y + 154, 36, BRAND.orange, 700, 'left', a3 * P(t, B.conv - 0.1, B.conv + 0.3), 'Cormorant');
      chip('change from time to time', x + 36, y + 222, a3 * P(t, B.change - 0.1, B.change + 0.3), AMBER);
      // small cycling arrow
      const ca = a3 * P(t, B.change - 0.1, B.change + 0.3);
      if (ca > 0) { const cx = x + wd - 80, cyy = y + 150, r = 42, rot = t * 2.2; ctx.save(); ctx.globalAlpha *= ca; ctx.strokeStyle = AMBER; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(cx, cyy, r, rot, rot + Math.PI * 1.5); ctx.stroke();
        const ex = cx + r * Math.cos(rot + Math.PI * 1.5), ey = cyy + r * Math.sin(rot + Math.PI * 1.5), ang = rot + Math.PI * 2;
        ctx.fillStyle = AMBER; ctx.beginPath(); ctx.moveTo(ex + 14 * Math.cos(ang), ey + 14 * Math.sin(ang)); ctx.lineTo(ex - 12 * Math.cos(ang - 1.2), ey - 12 * Math.sin(ang - 1.2)); ctx.lineTo(ex - 12 * Math.cos(ang + 1.2), ey - 12 * Math.sin(ang + 1.2)); ctx.fill(); ctx.restore(); }
    }

    // S3_4 card — check the current position for this property
    const a4 = P(t, B.s4 - 0.1, B.s4 + 0.4) * f;
    if (a4 > 0) {
      const x = 70, y = 300, wd = 600, ht = 230; env.card(x, y, wd, ht, a4);
      O.text('ALWAYS CHECK', x + 36, y + 56, 19, SOFT, 800, 'left', a4, 'Inter', 3);
      O.text('the CURRENT position', x + 36, y + 112, 40, BRAND.orange, 700, 'left', a4 * P(t, B.current - 0.1, B.current + 0.3), 'Cormorant');
      O.text('for THIS specific property', x + 36, y + 166, 36, INK, 700, 'left', a4 * P(t, B.specific - 0.1, B.specific + 0.3), 'Cormorant');
      // hearsay bubbles, crossed out in red, then fade
      const fadeB = 1 - P(t, B.broker + 1.4, B.broker + 2.0);
      const n1 = P(t, B.neigh - 0.15, B.neigh + 0.25), n2 = P(t, B.broker - 0.15, B.broker + 0.25);
      const bw1 = bubble('"a neighbour said…"', x + 20, y + 300, a4 * n1 * fadeB, U.backOut(Math.min(1, n1)));
      const bw2 = bubble('"the broker said…"', x + 20, y + 390, a4 * n2 * fadeB, U.backOut(Math.min(1, n2)));
      cross(x + 20 + (bw1 || 300) / 2, y + 300, 26, P(t, B.neigh + 0.3, B.neigh + 0.7), a4 * fadeB);
      cross(x + 20 + (bw2 || 300) / 2, y + 390, 26, P(t, B.broker + 0.3, B.broker + 0.7), a4 * fadeB);
    }

    // standing confirm line under the cards
    const ac = P(t, B.s1 + 2.6, B.s1 + 3.1) * f;
    if (ac > 0) { ctx.save(); ctx.globalAlpha *= ac * 0.85; ctx.fillStyle = 'rgba(40,18,6,0.78)'; ctx.beginPath(); ctx.roundRect(76, 838, 480, 44, 22); ctx.fill(); ctx.restore(); }
    O.text('[confirm with an advocate / the local body]', 96, 867, 20, '#F3E3CF', 600, 'left', ac, 'Inter');
  }

  return { from, to, keys, update, draw, words: ['khata', 'bkhata', 'deviation', 'approved', 'tax', 'approvals', 'loans', 'rules', 'converting', 'current', 'neighbour', 'broker'] };
};
