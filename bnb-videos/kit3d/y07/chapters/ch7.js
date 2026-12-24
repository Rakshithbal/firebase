// Y07 chapter 7 — Your site checklist. A daily-routine card grows on the left (5 habits, in sync with S7_2..S7_6); the site steps through the
// matching stages: 1 drawings in a clear sleeve on site (sleeve close-up) → 2 engineer check before the pour (formwork + slab steel, engineer card
// with a teal tick over the grid) → 3 dated photos of what gets hidden (phone frame snaps the steel, then the pipes) → 4 a site diary
// ("done today · paid today") → 5 a payment bar that only moves after a teal check. S7_7: pull back to the finished house. House framed right.
export default (env) => {
  const { U, tl, O, ctx, S, BRAND, INK } = env;
  const TEAL = '#1FA39A';
  const from = tl.start('S7_1') - 0.4, to = tl.start('S8_1') - 0.4;
  const prog = U.prog, smooth = env.smooth;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const st = (id) => tl.start(id);
  const B = {
    sleeve: w('S7_2', 'sleeve'), drawings: w('S7_2', 'drawings'), h1: st('S7_2'),
    h2: st('S7_3'), engineer: w('S7_3', 'engineer'), steel: w('S7_3', 'steel'),
    h3: st('S7_4'), photos: w('S7_4', 'photos'), hid: w('S7_4', 'steel'), pipes: w('S7_4', 'pipes'),
    h4: st('S7_5'), notebook: w('S7_5', 'notebook'), paid: w('S7_5', 'paid'),
    h5: st('S7_6'), payment: w('S7_6', 'payment'), checked: w('S7_6', 'checked'),
    h6: st('S7_7'), minutes: w('S7_7', 'minutes'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - prog(t, to - 0.6, to);
  // construction stage (timelapse u) per habit, glided between beats
  const U_AT = [[from, 1], [B.h1 - 0.8, 0.2], [B.h2 - 0.6, 0.51], [B.pipes - 0.5, 0.51], [B.pipes + 0.4, 0.7], [B.h4 - 0.4, 0.8], [B.h5 - 0.4, 0.9], [B.h6 - 0.2, 1]];
  function siteU(t) { let u = U_AT[0][1]; for (let i = 1; i < U_AT.length; i++) { const [t1, u1] = U_AT[i], [t0] = U_AT[i - 1]; if (t >= t1 - 1.2) u = u + (u1 - u) * smooth(prog(t, t1 - 1.2, t1)); } return u; }

  const H = env.HOLD;
  const WHOLE = { s: 30, yaw: -0.55, pitch: 0.9, tx: 1200, ty: 600, fx: 15, fy: 18, fz: 6 }, WHOLE2 = Object.assign({}, WHOLE, { s: 31.5, yaw: -0.6 });
  const SLV = { s: 62, yaw: -1.15, pitch: 1.0, tx: 1260, ty: 560, fx: 27.4, fy: 6.1, fz: 3.8 }, SLV2 = Object.assign({}, SLV, { s: 66, yaw: -1.2 });
  const SLAB = { s: 34, yaw: -0.55, pitch: 0.85, tx: 1230, ty: 640, fx: 15, fy: 20, fz: 12.7 }, SLAB2 = Object.assign({}, SLAB, { s: 36, yaw: -0.6 });
  const PIPE = { s: 46, yaw: -0.3, pitch: 1.05, tx: 1180, ty: 600, fx: 22, fy: 6, fz: 7 }, PIPE2 = Object.assign({}, PIPE, { s: 48, yaw: -0.36 });
  const END = { s: 28, yaw: -0.6, pitch: 0.92, tx: 1230, ty: 610, fx: 15, fy: 18, fz: 9 }, END2 = Object.assign({}, END, { s: 29.5, yaw: -0.68 });
  const keys = [
    H(from + 0.6, WHOLE), H(B.h1 - 0.6, WHOLE2),
    H(B.h1 + 0.6, SLV), H(B.h2 - 0.7, SLV2),
    H(B.h2 + 0.5, SLAB), H(B.pipes - 0.8, SLAB2),
    H(B.pipes + 0.4, PIPE), H(B.h4 - 0.6, PIPE2),
    H(B.h4 + 0.5, WHOLE), H(B.h6 - 0.4, WHOLE2),
    H(B.h6 + 0.6, END), H(to + 0.6, END2),
  ];
  const ITEMS = [
    ['Drawings on site, in a sleeve', 'WHERE THE MASON CAN SEE THEM', B.h1 + 0.3],
    ['Engineer check before every pour', 'STEEL + FORMWORK', B.engineer],
    ['Dated photos of what gets hidden', 'STEEL · PIPES · WATERPROOFING', B.photos],
    ['A site diary', 'DONE TODAY · PAID TODAY', B.notebook],
    ['Pay only after a check', 'NO CHECK, NO PAYMENT', B.payment],
  ];

  function update(t) {
    if (!inWin(t)) return;
    S.timelapse(siteU(t));
    if (t > B.h1 - 1 && t < B.h2) S.sleeve.set(1);
    if (t > B.h2 - 0.6 && t < B.pipes - 0.2) { S.formwork.set(1); S.steel.set(1, 1, 1); }
  }
  function tag(s, p, a, bg) { if (a <= 0.01) return; O.tag(s, p[0], p[1], 30, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function tick(x, y, r, a, col = TEAL) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    const k = Math.min(1, a * 1.4); ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    ctx.moveTo(x - r * 0.45, y); ctx.lineTo(x - r * 0.1, y + r * 0.35 * k); if (k > 0.5) ctx.lineTo(x - r * 0.1 + r * 0.6 * (k - 0.5) * 2, y + r * 0.35 - r * 0.75 * (k - 0.5) * 2); ctx.stroke(); ctx.restore(); }
  function hardHat(x, y, s, a) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = BRAND.orange;
    ctx.beginPath(); ctx.arc(0, 4, 22, Math.PI, 0); ctx.fill(); ctx.fillRect(-30, 2, 60, 7); ctx.fillStyle = '#FFE1C2'; ctx.fillRect(-3, -18, 6, 20); ctx.restore(); }
  function phone(x, y, a, flash, label) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const W2 = 250, H2 = 440;
    ctx.fillStyle = 'rgba(30,18,12,0.92)'; ctx.beginPath(); ctx.roundRect(x - W2 / 2, y - H2 / 2, W2, H2, 34); ctx.fill();
    ctx.strokeStyle = 'rgba(255,230,205,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - W2 / 2 + 14, y - H2 / 2 + 40, W2 - 28, H2 - 120, 14); ctx.stroke();
    // viewfinder corners
    ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; const vx = x - W2 / 2 + 34, vy = y - H2 / 2 + 60, vw = W2 - 68, vh = H2 - 160, c = 26;
    [[vx, vy, 1, 1], [vx + vw, vy, -1, 1], [vx, vy + vh, 1, -1], [vx + vw, vy + vh, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px, py + sy * c); ctx.lineTo(px, py); ctx.lineTo(px + sx * c, py); ctx.stroke(); });
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y + H2 / 2 - 42, 22, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(30,18,12,0.92)'; ctx.beginPath(); ctx.arc(x, y + H2 / 2 - 42, 15, 0, 7); ctx.fill();
    if (label) { ctx.fillStyle = 'rgba(239,75,6,0.95)'; ctx.beginPath(); ctx.roundRect(x - 64, y - H2 / 2 + 70, 128, 38, 10); ctx.fill(); O.text(label, x, y - H2 / 2 + 90, 22, '#fff', 800, 'center', 1, 'Inter', 3); }
    if (flash > 0) { ctx.globalAlpha = a * flash * 0.85; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(x - W2 / 2 + 14, y - H2 / 2 + 40, W2 - 28, H2 - 120, 14); ctx.fill(); }
    ctx.restore(); }
  function diary(x, y, a, t) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const W2 = 360, H2 = 300;
    ctx.fillStyle = '#F7EBDA'; ctx.strokeStyle = '#5A2A12'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, W2, H2, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BRAND.orange; ctx.fillRect(x, y, 26, H2); ctx.fillStyle = '#5A2A12'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x + 13, y + 30 + i * 48, 5, 0, 7); ctx.fill(); }
    O.text('SITE DIARY', x + 56, y + 40, 22, '#5A2A12', 800, 'left', 1, 'Inter', 4);
    ctx.strokeStyle = 'rgba(90,42,18,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 56, y + 92 + i * 50); ctx.lineTo(x + W2 - 26, y + 92 + i * 50); ctx.stroke(); }
    const r1 = prog(t, B.notebook + 0.2, B.notebook + 0.7), r2 = prog(t, B.paid - 0.1, B.paid + 0.4);
    if (r1 > 0) { O.text('Done today', x + 60, y + 128, 30, '#3A2416', 700, 'left', r1, 'Cormorant'); tick(x + W2 - 50, y + 122, 16, r1); }
    if (r2 > 0) { O.text('Paid today', x + 60, y + 178, 30, '#3A2416', 700, 'left', r2, 'Cormorant'); tick(x + W2 - 50, y + 172, 16, r2); }
    ctx.restore(); }
  function payBar(x, y, a, t) { if (a <= 0) return; const W2 = 640, n = 5, gap = 10, sw = (W2 - gap * (n - 1)) / n;
    env.card(x - 30, y - 70, W2 + 60, 160, a); O.text('PAYMENT', x, y - 36, 22, '#FFB37E', 800, 'left', a, 'Inter', 5);
    // stage i: check pops, then its segment fills (after the check)
    const t0 = B.payment - 0.3, step = Math.max(0.55, (B.h6 - 0.8 - t0) / n);
    for (let i = 0; i < n; i++) { const tc = t0 + i * step, sx = x + i * (sw + gap);
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,230,205,0.18)'; ctx.beginPath(); ctx.roundRect(sx, y, sw, 26, 8); ctx.fill();
      const fill = prog(t, tc + 0.25, tc + 0.6); if (fill > 0) { ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.roundRect(sx, y, sw * fill, 26, 8); ctx.fill(); }
      ctx.restore(); tick(sx + sw / 2, y + 56, 13, a * prog(t, tc - 0.05, tc + 0.25)); }
  }

  function draw(t) {
    if (!inWin(t)) return; const f = fo(t);
    env.chapterCard(t, 7, 'Your site checklist', from + 0.4);
    // routine card (left), grows with each habit; current habit in orange
    const ca = prog(t, B.h1 - 0.6, B.h1 - 0.2) * (1 - prog(t, B.h6 + 2.4, B.h6 + 2.9));
    if (ca > 0) { const n = ITEMS.filter(([, , t0]) => t > t0 - 0.3).length; const x = 70, y = 300, h = 92 + 68 * Math.max(1, n);
      env.card(x, y, 660, h, ca); O.text('EVERY DAY ON SITE', x + 40, y + 48, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
      ITEMS.forEach(([s, sub, t0], i) => { const a = ca * prog(t, t0 - 0.3, t0 + 0.1); if (a <= 0) return; const yy = y + 100 + i * 68;
        const cur = i === n - 1 && t < B.h6 - 0.2;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = cur ? BRAND.orange : 'rgba(255,230,205,0.35)'; ctx.beginPath(); ctx.arc(x + 58, yy - 8, 15, 0, 7); ctx.fill(); ctx.restore();
        O.text(String(i + 1), x + 58, yy - 7, 20, '#fff', 800, 'center', a, 'Inter');
        O.text(s, x + 92, yy - 10, 36, INK, 700, 'left', a, 'Cormorant'); O.text(sub, x + 94, yy + 18, 15, '#FFB37E', 800, 'left', a, 'Inter', 3); }); }
    // 1 sleeve tag
    const s1 = prog(t, B.h1 + 0.6, B.h1 + 1.0) * (1 - prog(t, B.h2 - 0.8, B.h2 - 0.4));
    if (s1 > 0) { const p = env.scr(27.4, 6.1, 4.6); tag('drawings in a clear sleeve', [p[0] - 40, p[1] - 120], s1, BRAND.orange); env.ring(p, t, B.sleeve, BRAND.orange, 14, 140); }
    // 2 engineer card over the slab steel
    const s2 = prog(t, B.engineer - 0.1, B.engineer + 0.3) * (1 - prog(t, B.h3 + 1.0, B.h3 + 1.4));
    if (s2 > 0) { const p = env.scr(15, 20, 13.2); const x = p[0] - 170, y = p[1] - 230;
      env.card(x, y, 340, 120, s2); hardHat(x + 56, y + 62, 1, s2); O.text('ENGINEER', x + 104, y + 42, 18, '#FFB37E', 800, 'left', s2, 'Inter', 4);
      O.text('Steel + formwork', x + 104, y + 78, 32, INK, 700, 'left', s2, 'Cormorant'); tick(x + 340 - 4, y + 4, 26, s2 * prog(t, B.steel, B.steel + 0.4)); env.ring(p, t, B.steel, TEAL, 16, 150); }
    // 3 phone: snaps the steel, then the pipes
    const s3 = prog(t, B.photos - 0.2, B.photos + 0.2) * (1 - prog(t, B.h4 - 0.3, B.h4 + 0.1));
    if (s3 > 0) { const second = t > B.pipes; const fl = second ? U.bump(t, B.pipes + 0.45, 0.12) : U.bump(t, B.hid + 0.1, 0.12);
      phone(1640, 470, s3, fl, second ? 'DAY 41' : 'DAY 23');
      O.text(second ? 'pipes, before plaster' : 'steel, before the pour', 1640, 730, 26, INK, 800, 'center', s3, 'Inter'); }
    // 4 site diary
    const s4 = prog(t, B.notebook - 0.3, B.notebook + 0.1) * (1 - prog(t, B.h5 - 0.2, B.h5 + 0.2));
    diary(1430, 320, s4, t);
    // 5 payment bar: a segment moves only after its teal check
    const s5 = prog(t, B.payment - 0.6, B.payment - 0.2) * (1 - prog(t, B.h6 + 1.6, B.h6 + 2.0));
    payBar(1140, 820 - 58, s5, t);
    // closing line
    const s6 = prog(t, B.minutes - 0.2, B.minutes + 0.3) * f;
    if (s6 > 0) { env.card(70, 300, 660, 150, s6); O.text('A few minutes a day', 110, 362, 56, INK, 700, 'left', s6, 'Cormorant');
      O.text('PROTECTS YOUR BIGGEST INVESTMENT', 112, 410, 18, '#FFB37E', 800, 'left', s6, 'Inter', 4); }
  }
  return { from, to, keys, update, draw, words: ['routine', 'drawings', 'sleeve', 'engineer', 'steel', 'photos', 'hidden', 'pipes', 'notebook', 'paid', 'payment', 'checked', 'minutes', 'investment'] };
};
