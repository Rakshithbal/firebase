// Y07 chapter 9 — If a mistake has already happened. The site rewinds to the slab-steel stage and a time-lapse creeps on;
// on "don't let work carry on" it PAUSES: red STOP banner + a red ring on bars missing from the steel grid. "Take dated photos":
// a phone frame snaps the problem (flash, date stamp). "Call your engineer… written fix": an engineer card with a written-fix
// note (SAMPLE). "Easy early · almost impossible later": a slab-pour preview sweeps over the steel and would bury it (red), then
// pulls back. "Fixing it now…": teal check, the time-lapse resumes and runs to the finished house by the end of the window.
// Steps card on the left: Stop · Photograph · Call your engineer · Written fix first. House framed right.
export default (env) => {
  const { U, tl, O, ctx, S, BRAND, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A';
  const from = tl.start('S9_1') - 0.4, to = tl.start('S10_1') - 0.4;
  const prog = U.prog, smooth = env.smooth;
  const w = (id, word, fb) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return fb ?? from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    hide: w('S9_2', 'hide'), carry: w('S9_2', 'carry'), stop: tl.start('S9_3'), photos: w('S9_4', 'photos'), take: tl.start('S9_4'),
    engineer: w('S9_5', 'engineer'), written: w('S9_5', 'written'), easy: w('S9_6', 'easy'), impossible: w('S9_6', 'impossible'), buried: w('S9_6', 'buried'),
    now: tl.start('S9_7'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - prog(t, to - 0.6, to);
  // construction progress: rewind from the finished house to formwork, creep on to the steel grid, pause, then resume to the end
  const U0 = 0.44, UP = 0.515;
  function siteU(t) {
    if (t < from + 1.3) return U.lerp(1, U0, smooth(prog(t, from, from + 1.3)));                 // quick rewind
    if (t < B.carry) return U.lerp(U0, UP, prog(t, from + 1.3, B.carry));                          // time-lapse creeping on
    if (t < B.now + 0.5) return UP;                                                                // paused on the problem
    return U.lerp(UP, 1, smooth(prog(t, B.now + 0.5, to - 0.3)));                                  // resumes to the finished house
  }
  const PROB = [9, 15, 12.75];   // plan point on the slab steel grid where bars are missing
  const H = env.HOLD;
  const WIDE = { s: 30, yaw: -0.55, pitch: 0.9, tx: 1180, ty: 600, fx: 15, fy: 18, fz: 6 }, WIDE2 = Object.assign({}, WIDE, { s: 31.5, yaw: -0.6 });
  const STEEL = { s: 46, yaw: -0.5, pitch: 0.82, tx: 1220, ty: 560, fx: 11, fy: 17, fz: 12.5 }, STEEL2 = Object.assign({}, STEEL, { s: 48, yaw: -0.55 });
  const END = { s: 29, yaw: -0.6, pitch: 0.92, tx: 1180, ty: 600, fx: 15, fy: 18, fz: 8 };
  const keys = [
    H(from + 0.5, WIDE), H(B.hide - 0.8, WIDE2),
    H(B.hide + 0.4, STEEL), H(B.now - 0.2, STEEL2),
    H(B.now + 1.1, WIDE2), H(to + 0.6, END),
  ];
  const STEPS = [['Stop that part of the work', 'DON\'T BUILD OVER IT', B.stop], ['Take dated photos', 'BEFORE ANYTHING IS COVERED', B.take],
    ['Call your engineer', 'EXPLAIN WHAT HAPPENED', B.engineer], ['Written fix first', 'BEFORE THE NEXT STAGE', B.written]];

  function update(t) {
    if (!inWin(t)) return;
    S.timelapse(siteU(t));
    // slab-pour preview: sweeps over the steel and would bury the problem, then pulls back
    const pour = smooth(prog(t, B.impossible - 0.4, B.buried + 0.2)) * (1 - smooth(prog(t, B.buried + 1.4, B.now - 0.1)));
    if (pour > 0.01) S.slab.set(0.75 * pour);
  }

  function tag(s, p, a, bg, size = 30) { if (a <= 0.01) return; O.tag(s, p[0], p[1], size, '#fff', bg, a, U.backOut(Math.min(1, a))); }

  function phone(x, y, a, t) {   // simple 2D phone frame with a viewfinder and a date stamp
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const s = 0.9 + 0.1 * U.backOut(a); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(30,18,12,0.92)'; ctx.beginPath(); ctx.roundRect(-95, -165, 190, 330, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(255,222,190,0.6)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; const c = 30; [[-70, -125, 1, 1], [70, -125, -1, 1], [-70, 105, 1, -1], [70, 105, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px, py + sy * c); ctx.lineTo(px, py); ctx.lineTo(px + sx * c, py); ctx.stroke(); });
    ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -10, 34, 0, 7); ctx.stroke();
    O.text('24 · 12 · 2026', 0, 82, 20, '#FFB37E', 800, 'center', 1, 'Inter', 2);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 140, 14, 0, 7); ctx.fill(); ctx.restore(); }

  function engineerCard(x, y, a) {   // engineer icon + a written-fix note with a SAMPLE stamp
    if (a <= 0.01) return; const e = U.easeOut(a); ctx.save(); ctx.globalAlpha *= a; ctx.translate(40 * (1 - e), 0);
    env.card(x, y, 560, 220, 1);
    ctx.strokeStyle = '#FFB37E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + 70, y + 92, 26, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 38, y + 92); ctx.lineTo(x + 102, y + 92); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 70, y + 118, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    O.text('Engineer', x + 120, y + 70, 40, INK, 700, 'left', 1, 'Cormorant'); O.text('WRITTEN FIX · BEFORE NEXT STAGE', x + 122, y + 106, 18, '#FFB37E', 800, 'left', 1, 'Inter', 3);
    const np = prog(a, 0.35, 1);   // the note slides out of the card
    if (np > 0) { ctx.save(); ctx.globalAlpha *= np; const nx = x + 120, ny = y + 128; ctx.fillStyle = '#F6EEE2'; ctx.beginPath(); ctx.roundRect(nx, ny, 300, 74, 8); ctx.fill();
      ctx.strokeStyle = 'rgba(90,40,15,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(nx + 18, ny + 22 + i * 18); ctx.lineTo(nx + 18 + (i === 2 ? 120 : 200), ny + 22 + i * 18); ctx.stroke(); }
      ctx.save(); ctx.translate(nx + 238, ny + 40); ctx.rotate(-0.18); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(-48, -16, 96, 32); O.text('SAMPLE', 0, 1, 20, RED, 800, 'center', 1, 'Inter', 3); ctx.restore(); ctx.restore(); }
    ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return; const f = fo(t);
    env.chapterCard(t, 9, 'If it already happened', from + 0.4);
    // steps card (left), below the chapter card
    const n = STEPS.filter(([, , t0]) => t > t0 - 0.2).length;
    const ca = prog(t, B.stop - 0.4, B.stop) * f;
    if (ca > 0 && n > 0) { env.card(70, 300, 600, 96 + 66 * n + (t > B.written ? 34 : 0), ca); O.text('IF A MISTAKE HAS HAPPENED', 110, 345, 22, '#FFB37E', 800, 'left', ca, 'Inter', 5);
      STEPS.forEach(([s, sub, t0], i) => { const a = ca * prog(t, t0 - 0.2, t0 + 0.2); if (a <= 0) return; const y = 400 + i * 66, cur = t > t0 - 0.2 && (i === STEPS.length - 1 || t < STEPS[i + 1][2] - 0.2);
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = cur ? BRAND.orange : 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(126, y, 16, 0, 7); ctx.fill(); ctx.restore();
        O.text(String(i + 1), 126, y + 1, 20, '#fff', 800, 'center', a, 'Inter'); O.text(s, 160, y - 4, 36, INK, 700, 'left', a * (cur ? 1 : 0.75), 'Cormorant'); O.text(sub, 162, y + 22, 15, '#FFB37E', 800, 'left', a * 0.9, 'Inter', 3);
        env.ring([126, y], t, t0, BRAND.orange, 6, 44); });
      if (t > B.written) O.text('[confirm with your engineer]', 110, 400 + 66 * n + 6, 18, 'rgba(255,230,210,0.75)', 600, 'left', ca * prog(t, B.written, B.written + 0.4), 'Inter'); }
    // STOP banner + red ring on the problem (paused time-lapse)
    const p = env.scr(...PROB);
    const sa = prog(t, B.carry - 0.2, B.carry + 0.2) * (1 - prog(t, B.take + 0.1, B.take + 0.5));
    if (sa > 0) { const e = U.backOut(Math.min(1, sa)); ctx.save(); ctx.globalAlpha *= sa; ctx.translate(960 + 260, 150); ctx.scale(e, e);
      ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-250, -42, 500, 84, 16); ctx.fill(); O.text('STOP · WORK PAUSED', 0, 2, 34, '#fff', 800, 'center', 1, 'Inter', 4); ctx.restore(); }
    const ra = prog(t, B.hide - 0.1, B.hide + 0.3) * (1 - prog(t, B.easy - 0.4, B.easy)) * f;
    if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.arc(p[0], p[1], 70, 0, 7); ctx.stroke(); ctx.restore();
      tag('✗ bars missing vs the drawing', [p[0] + 30, p[1] - 110], ra * (1 - 0.85 * prog(t, B.take - 0.2, B.take + 0.2) * (1 - prog(t, B.engineer - 0.5, B.engineer - 0.1))), RED); env.ring(p, t, B.hide, RED, 20, 150); }
    // phone snaps a dated photo
    const pa = prog(t, B.take - 0.2, B.take + 0.3) * (1 - prog(t, B.engineer - 0.5, B.engineer - 0.1));
    if (pa > 0) { phone(Math.min(1660, p[0] + 330), Math.min(700, Math.max(380, p[1] + 120)), pa, t); env.flash(t, B.photos, 0.35); }
    // engineer card with the written fix
    const ea = prog(t, B.engineer - 0.2, B.engineer + 0.5) * (1 - prog(t, B.easy - 0.5, B.easy - 0.1));
    engineerCard(1240, 600, ea);
    // slab pour would bury it
    const ba = prog(t, B.impossible - 0.2, B.impossible + 0.3) * (1 - prog(t, B.now - 0.5, B.now - 0.1));
    if (ba > 0) { tag('easy early', [p[0] - 60, p[1] - 200], prog(t, B.easy - 0.1, B.easy + 0.3) * (1 - prog(t, B.now - 0.5, B.now - 0.1)), TEAL);
      tag('✗ buried under concrete = almost impossible later', [p[0] + 40, p[1] - 130], ba, RED); }
    else { const ea2 = prog(t, B.easy - 0.1, B.easy + 0.3) * (1 - prog(t, B.now - 0.5, B.now - 0.1)); if (ea2 > 0) tag('easy early', [p[0] - 60, p[1] - 200], ea2, TEAL); }
    // fixing it now: teal check, time-lapse resumes
    const ka = prog(t, B.now - 0.1, B.now + 0.3) * f;
    if (ka > 0) { const e = U.backOut(Math.min(1, ka)); ctx.save(); ctx.globalAlpha *= ka; ctx.translate(1220, 230); ctx.scale(e, e);
      ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-5, 18); ctx.lineTo(22, -14); ctx.stroke(); ctx.restore();
      tag('fixed now · work resumes', [1220, 310], ka, TEAL); }
  }
  return { from, to, keys, update, draw, words: ['hide', 'stop', 'photos', 'engineer', 'written', 'fix', 'early', 'impossible', 'buried', 'cheaper'] };
};
