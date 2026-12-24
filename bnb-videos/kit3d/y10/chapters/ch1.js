// Y10 chapter 1 — What a khata is. Close on the SAMPLE doc A (framed right), cards on the left.
// S1_1 "a property record · maintained by the local body" (+ corporation / municipality chips) · S1_2 the fields light up in turn on doc A with tags
// (owner "who is assessed for property tax", property ID, area "size", ward "location") · S1_3/S1_4 split card KHATA = record for tax ≠ TITLE DOCUMENTS = ownership
// · S1_5 chips "banks · authorities · buyers ask for it". General information only: "[confirm with an advocate]". No real names, IDs or numbers.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, K } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E', GREY = '#9A8F86';
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z'-]/g, '') === word); return k ? k.s : L.start; };
  const B = {
    record: w('S1_1', 'record'), local: w('S1_1', 'local'), corp: w('S1_1', 'corporation'), muni: w('S1_1', 'municipality'),
    s2: tl.start('S1_2'), who: w('S1_2', 'who'), tax: w('S1_2', 'tax'), that: w('S1_2', 'that'), size: w('S1_2', 'size'), location: w('S1_2', 'location'),
    s3: tl.start('S1_3'), not: w('S1_3', 'not'), title: w('S1_3', 'title'),
    s4: tl.start('S1_4'), docs: w('S1_4', 'documents'), owner: w('S1_4', 'ownership'),
    s5: tl.start('S1_5'), banks: w('S1_5', 'banks'), auth: w('S1_5', 'authorities'), buyers: w('S1_5', 'buyers'), ask: w('S1_5', 'ask'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // doc A close, framed right; then both docs for the khata ≠ title split
  const A1 = { s: 66, yaw: -0.26, pitch: 1.2, tx: 1130, ty: 560, fx: 9.5, fy: 21.6, fz: 5.2 }, A2 = Object.assign({}, A1, { s: 72, yaw: -0.2 });
  const D1 = { s: 36, yaw: -0.4, pitch: 1.14, tx: 1290, ty: 560, fx: 15, fy: 21.5, fz: 5.4 }, D2 = Object.assign({}, D1, { s: 38, yaw: -0.34 });
  const keys = [H(from + 1.0, A1), H(B.s3 - 0.6, A2), H(B.s3 + 0.7, D1), H(to + 0.6, D2)];

  // fields light up in turn and stay lit until the khata ≠ title beat
  const FIELDS = [['owner', B.who, 'assessed for property tax', 0], ['id', B.that, 'property ID', 1], ['area', B.size, 'size', 2], ['ward', B.location, 'location', 3]];
  const fieldA = (t, t0) => P(t, t0 - 0.1, t0 + 0.35) * (1 - P(t, B.s3 - 0.4, B.s3 + 0.2));

  function update(t) {
    if (!inWin(t)) return;
    FIELDS.forEach(([f, t0]) => K.docs.A.highlight(f, Math.min(1, 1.6 * fieldA(t, t0))));
  }

  function chip(s, x, y, a, bg = env.DEEP, fg = '#fff', size = 26) { if (a <= 0.01) return 0; return O.tag(s, x, y, size, fg, bg, a, U.backOut(Math.min(1, a))); }
  function paper(x, y, s, a, col) {   // a generic 2D paper icon (no real document)
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FBF5EC'; ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 46 * s, y); ctx.lineTo(x + 62 * s, y + 16 * s); ctx.lineTo(x + 62 * s, y + 80 * s); ctx.lineTo(x, y + 80 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col; for (let i = 0; i < 4; i++) ctx.fillRect(x + 10 * s, y + (28 + i * 12) * s, (i === 3 ? 26 : 42) * s, 3 * s); ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 1, 'What a khata is', from + 0.4);

    // S1_1 — a property record, maintained by the local body
    const a1 = P(t, B.record - 0.2, B.record + 0.3) * (1 - P(t, B.s3 - 0.5, B.s3)) * f;
    if (a1 > 0.01) {
      env.card(70, 300, 620, 196, a1);
      O.text('A KHATA IS', 110, 345, 24, SOFT, 800, 'left', a1, 'Inter', 6);
      O.text('A property record', 110, 398, 54, INK, 700, 'left', a1, 'Cormorant');
      O.text('MAINTAINED BY THE LOCAL BODY', 112, 444, 22, SOFT, 800, 'left', a1 * P(t, B.local - 0.2, B.local + 0.3), 'Inter', 4);
      chip('city corporation', 190, 476, a1 * P(t, B.corp - 0.1, B.corp + 0.3), BRAND.orange, '#fff', 22);
      chip('municipality', 410, 476, a1 * P(t, B.muni - 0.1, B.muni + 0.3), BRAND.orange, '#fff', 22);
    }

    // S1_2 — the fields on the sample document, each with a tag and a ring
    const a2 = P(t, B.s2 - 0.3, B.s2 + 0.2) * (1 - P(t, B.s3 - 0.5, B.s3)) * f;
    if (a2 > 0.01) {
      env.card(70, 530, 620, 120, a2);
      O.text('IT SHOWS', 110, 575, 24, SOFT, 800, 'left', a2, 'Inter', 6);
      O.text('Who pays the tax · size · location', 110, 622, 40, INK, 700, 'left', a2, 'Cormorant');
    }
    FIELDS.forEach(([fld, t0, txt, i]) => {
      const a = fieldA(t, t0) * f; if (a <= 0.01) return;
      const p = env.scr(...K.docs.A.fieldAnchor(fld));
      ctx.save(); ctx.globalAlpha *= a * 0.9; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(p[0] + 8, p[1]); ctx.lineTo(p[0] + 70, p[1]); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.font = '800 24px "Inter"'; const half = (ctx.measureText(txt).width + 29) / 2; ctx.restore();
      chip(txt, p[0] + 80 + half, p[1], a, i === 0 ? BRAND.orange : env.DEEP, '#fff', 24);
      env.ring([p[0] + 8, p[1]], t, t0, BRAND.orange, 6, 46);
    });

    // S1_3 / S1_4 — KHATA = record for tax  ≠  TITLE DOCUMENTS = ownership
    const a3 = P(t, B.s3 - 0.2, B.s3 + 0.4) * (1 - P(t, B.s5 - 0.5, B.s5)) * f;
    if (a3 > 0.01) {
      env.card(70, 300, 840, 270, a3);
      O.text("WHAT IT IS — AND ISN'T", 110, 345, 24, SOFT, 800, 'left', a3, 'Inter', 6);
      paper(120, 380, 1.0, a3, BRAND.orange);
      O.text('KHATA', 210, 410, 26, BRAND.orange, 800, 'left', a3, 'Inter', 4);
      O.text('record for tax', 210, 456, 42, INK, 700, 'left', a3, 'Cormorant');
      const ne = P(t, B.not - 0.1, B.not + 0.3);
      O.text('\u2260', 475, 440, 84, BRAND.orange, 700, 'center', a3 * ne, 'Cormorant');
      if (ne > 0) env.ring([475, 425], t, B.not, BRAND.orange, 10, 90);
      const tt = P(t, B.title - 0.1, B.title + 0.35);
      paper(530, 380, 1.0, a3 * tt, TEAL);
      O.text('TITLE DOCUMENTS', 620, 410, 22, TEAL, 800, 'left', a3 * tt, 'Inter', 3);
      O.text('ownership', 620, 456, 42, INK, 700, 'left', a3 * P(t, B.owner - 0.2, B.owner + 0.3), 'Cormorant');
      O.text('a khata is not the same as a title deed', 112, 506, 24, SOFT, 700, 'left', a3 * P(t, B.title, B.title + 0.4), 'Inter', 1);
      O.text('[confirm with an advocate]', 112, 544, 20, GREY, 700, 'left', a3, 'Inter', 1);
    }

    // S1_5 — banks · authorities · buyers ask for it
    const a5 = P(t, B.s5 - 0.2, B.s5 + 0.3) * f;
    if (a5 > 0.01) {
      env.card(70, 300, 680, 220, a5);
      O.text('BUT OFTEN ASKED FOR BY', 110, 345, 24, SOFT, 800, 'left', a5, 'Inter', 6);
      chip('banks', 170, 405, a5 * P(t, B.banks - 0.1, B.banks + 0.3), BRAND.orange, '#fff', 30);
      chip('authorities', 335, 405, a5 * P(t, B.auth - 0.1, B.auth + 0.3), BRAND.orange, '#fff', 30);
      chip('buyers', 520, 405, a5 * P(t, B.buyers - 0.1, B.buyers + 0.3), BRAND.orange, '#fff', 30);
      O.text('as part of the paperwork', 110, 462, 38, INK, 700, 'left', a5 * P(t, B.ask - 0.1, B.ask + 0.4), 'Cormorant');
      O.text('[confirm with an advocate]', 112, 500, 20, GREY, 700, 'left', a5, 'Inter', 1);
    }
  }

  return { from, to, keys, update, draw, words: ['khata', 'record', 'local', 'corporation', 'municipality', 'assessed', 'tax', 'size', 'location', 'not', 'title', 'ownership', 'banks', 'authorities', 'buyers'] };
};
