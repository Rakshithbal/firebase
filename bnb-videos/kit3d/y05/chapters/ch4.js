// Y05 chapter 4 — BEDROOMS (S4_1…S4_5).
// SW zone + master bedroom glow ("traditional guidance · often south-west"); close on the master bedroom: road noise fades before it reaches the room,
// air arrows through its windows, a red beam over the bed → the bed shifts clear and the beam goes back to a neutral ghost (teal ✓);
// child bedroom (NW) glows ("often west or north · comfort and safety first"); then the mistake: the "right" corner made dark and airless (red, ✗),
// then bright and airy (teal ✓). Left card list builds: Quiet · Fresh air · Not under a beam.
export default function (env) {
  const { THREE, U, tl, BRAND, HOLD, smooth, house, stage, W, WL, O, ctx, INK, DEEP } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const s1 = tl.start('S4_1'), s2 = tl.start('S4_2'), s3 = tl.start('S4_3'), s4 = tl.start('S4_4'), s5 = tl.start('S4_5');
  const wd = (id, pre, nth = 0) => { const ws = tl.Ls[id].words.filter((x) => x.w.toLowerCase().replace(/[^a-z'-]/g, '').startsWith(pre)); return ws.length ? ws[Math.min(nth, ws.length - 1)].s : tl.start(id); };
  const tSW = wd('S4_1', 'south'), tMain = wd('S4_1', 'main');
  const tQuiet = wd('S4_2', 'quiet'), tNoise = wd('S4_2', 'noise'), tWin = wd('S4_2', 'windows'), tAir = wd('S4_2', 'air'), tBed = tl.word('S4_2', 'bed'), tBeam = wd('S4_2', 'beam');
  const tChild = wd('S4_3', 'children'), tWest = wd('S4_3', 'west'), tComfort = wd('S4_3', 'comfort'), tSafety = wd('S4_3', 'safety');
  const tFit = wd('S4_4', 'fit'), tNot = wd('S4_4', 'not');
  const tRight = wd('S4_5', '"right'), tDark = wd('S4_5', 'dark'), tAirless = wd('S4_5', 'airless'), tGood = wd('S4_5', 'good');
  const RED = '#D93A2B', TEAL = '#2FA39A';

  // ---- camera: aim a framing so a plan point lands on a chosen screen spot (as in Y02)
  function aim(k, pt, sx, sy) { stage.setCam(k); stage.camera.updateMatrixWorld(true); const p = stage.project(WL(...pt)); return Object.assign({}, k, { tx: k.tx - (p[0] - sx), ty: k.ty - (p[1] - sy) }); }
  const A = aim({ s: 14, yaw: -0.85, pitch: 0.82, tx: 960, ty: 560 }, [15, 21, 0], 1180, 600);          // whole plot, house right of the card
  const A2 = aim({ s: 14.6, yaw: -0.9, pitch: 0.82, tx: 960, ty: 560 }, [15, 21, 0], 1180, 600);
  const B = aim({ s: 30, yaw: -0.92, pitch: 0.6, tx: 960, ty: 560 }, [8, 31.5, 0], 1200, 610);          // master bedroom, near top-down
  const B2 = aim({ s: 31.5, yaw: -0.97, pitch: 0.6, tx: 960, ty: 560 }, [8, 31.5, 0], 1200, 610);
  const C = aim({ s: 27, yaw: -1.0, pitch: 0.66, tx: 960, ty: 560 }, [22, 31.5, 0], 1200, 610);         // child bedroom
  const C2 = aim({ s: 28, yaw: -1.04, pitch: 0.66, tx: 960, ty: 560 }, [22, 31.5, 0], 1200, 610);
  const D = aim({ s: 22, yaw: -0.95, pitch: 0.66, tx: 960, ty: 560 }, [15, 31.5, 0], 1190, 620);         // both bedrooms: the "right corner" mistake
  const D2 = aim({ s: 23, yaw: -0.99, pitch: 0.66, tx: 960, ty: 560 }, [15, 31.5, 0], 1190, 620);
  const keys = [HOLD(from + 0.9, A), HOLD(s2 - 0.3, A2), HOLD(s2 + 0.9, B), HOLD(s3 - 0.3, B2), HOLD(s3 + 0.9, C), HOLD(s4 - 0.3, C2), HOLD(s4 + 0.9, D), HOLD(to + 0.5, D2)];

  // ---- the master bed (plan furniture: bed at 7, 32.6 in room 8) — found by position, shifted clear of the beam on "beam"
  const S0 = house.storeys[0]; const bedHome = W(7, 32.6);
  const bed = (S0.furniture.find((f) => f.room === 8 && f.obj.position.distanceTo(bedHome) < 0.6) || {}).obj; const bedPos0 = bed ? bed.position.clone() : null;
  const bedShift = W(7, 34.8).sub(W(7, 32.6));   // 2.2 ft deeper into the room: the bed now starts past the beam line (y 30.5)
  // air arrows through the master bedroom windows (x = 1 wall, y = 38 wall)
  const air = [env.ov.arrow([-3, 31.5, 2.6], [11.5, 31.5, 2.6], TEAL, 0.16), env.ov.arrow([7.5, 42, 2.6], [7.5, 27.5, 2.6], TEAL, 0.16)];

  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (bed) bed.position.copy(bedPos0);
    const on = inWin(t); if (!on) { air.forEach((a) => a.set(0)); return; }
    // zones: SW glows for the main bedroom; NW for the child's room; both soften away
    const sw = smooth(U.prog(t, tSW - 0.2, tSW + 0.5)) * (1 - smooth(U.prog(t, s2 + 0.4, s2 + 1.2)));
    const nw = smooth(U.prog(t, tWest - 0.2, tWest + 0.5)) * (1 - smooth(U.prog(t, tComfort, tComfort + 0.8)));
    env.Z.glow('SW', 0.85 * sw); env.Z.glow('NW', 0.85 * nw);
    env.Z.grid(0.6 * smooth(U.prog(t, from + 0.3, from + 1.0)) * (1 - smooth(U.prog(t, s2, s2 + 0.8))));
    // windows glow on "windows"; walls of the bedrooms pulse on "main" / "children's"
    house.glowWindows(1.2 * U.bump(t, tWin + 0.3, 0.8) + 1.4 * smooth(U.prog(t, tGood - 0.3, tGood + 0.4)) * (1 - U.prog(t, to - 0.8, to)));
    house.glowWalls(0.9 * U.bump(t, tMain + 0.3, 0.6) + 0.9 * U.bump(t, tChild + 0.3, 0.6));
    // air: through the windows on "air", again in the bright version at the end
    const a1 = U.prog(t, tAir - 0.2, tAir + 1.0) * (1 - U.prog(t, s3 - 0.4, s3 + 0.1));
    const a2 = U.prog(t, tGood - 0.2, tGood + 1.0) * (1 - U.prog(t, to - 0.7, to - 0.1));
    air.forEach((a, i) => a.set(Math.max(a1, a2) > 0 ? Math.max(U.prog(t, tAir - 0.2 + i * 0.25, tAir + 1.0 + i * 0.25) * (1 - U.prog(t, s3 - 0.4, s3 + 0.1)), U.prog(t, tGood - 0.2 + i * 0.25, tGood + 1.0 + i * 0.25) * (1 - U.prog(t, to - 0.7, to - 0.1))) : 0));
    // beam: red over the bed on "bed … beam", the bed slides clear, the beam returns to a neutral ghost, then leaves
    const bIn = U.prog(t, tBed - 0.3, tBed + 0.3), bOut = U.prog(t, s3 - 0.6, s3 + 0.1);
    const slide = smooth(U.prog(t, tBeam + 0.8, tBeam + 1.9));
    env.BEAM.set(bIn * (1 - bOut), 1 - slide);
    if (bed) bed.position.copy(bedPos0).addScaledVector(bedShift, slide * (1 - smooth(U.prog(t, to - 1.0, to - 0.2))));
  }

  // ---- 2D
  const scr = env.scr;
  function tag(s, p, a, bg = DEEP, fg = '#fff', size = 32) { if (a > 0) O.tag(s, p[0], p[1], size, fg, bg, a, U.backOut(Math.min(1, a))); }
  function poly(pts, fill, stroke, a, lw = 5) { if (a <= 0) return; const P = pts.map((p) => scr(...p)); ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); P.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore(); }
  const ROOM = (x0, y0, x1, y1, z = 0.5) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
  function dirCard(t, t0, t1, title, sub) { const a = U.prog(t, t0, t0 + 0.4) * (1 - U.prog(t, t1 - 0.4, t1)); if (a <= 0) return; const e = U.easeOut(U.prog(t, t0, t0 + 0.5));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 700, 196, 1);
    O.text('TRADITIONAL GUIDANCE', 110, 346, 22, '#FFB37E', 800, 'left', 1, 'Inter', 5);
    O.text(title, 110, 400, 50, INK, 700, 'left', 1, 'Cormorant'); ctx.fillStyle = BRAND.orange; ctx.fillRect(112, 426, 150 * e, 4);
    O.text(sub, 112, 462, 22, 'rgba(255,236,220,0.85)', 700, 'left', 1, 'Inter', 2); ctx.restore(); }
  // growing list: a good bedroom
  const LIST = [['Quiet', 'AWAY FROM ROAD NOISE', tQuiet], ['Fresh air', 'WINDOWS TO THE OUTSIDE', tAir], ['Not under a beam', 'MOVE THE BED, NOT THE BEAM', tBeam]];
  function listCard(t) { const a = U.prog(t, tQuiet - 0.4, tQuiet) * (1 - U.prog(t, s3 - 0.3, s3 + 0.1)); if (a <= 0) return;
    const n = LIST.filter((x) => t > x[2] - 0.2).length; env.card(70, 300, 620, 96 + 84 * n, a);
    O.text('A GOOD BEDROOM', 110, 346, 22, '#FFB37E', 800, 'left', a, 'Inter', 5);
    LIST.forEach(([s, sub, t0], i) => { const b = a * U.prog(t, t0 - 0.2, t0 + 0.2); if (b <= 0) return; const y = 404 + i * 84;
      ctx.save(); ctx.globalAlpha *= b; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 18, 36, 36, 6); ctx.stroke();
      const k = U.prog(t, t0, t0 + 0.3); ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(118 + 8 * Math.min(1, k * 2), y + 8 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(126 + 14 * (k - 0.5) * 2, y + 8 - 18 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
      O.text(s, 166, y + 2, 40, INK, 700, 'left', b, 'Cormorant'); O.text(sub, 168, y + 34, 18, 'rgba(255,236,220,0.75)', 700, 'left', b, 'Inter', 2); env.ring([128, y], t, t0, TEAL, 6, 40); }); }
  function draw(t) {
    if (!inWin(t)) return;
    env.chapterCard(t, 4, 'Bedrooms', from + 0.4);
    dirCard(t, tSW - 0.3, s2 + 0.2, 'Main bedroom · often south-west', 'CONFIRM WITH YOUR CONSULTANT');
    // SW label on the master bedroom
    const la = U.prog(t, tSW, tSW + 0.3) * (1 - U.prog(t, s2, s2 + 0.4)); if (la > 0) tag('SW · main bedroom', scr(8, 31.5, 3), la, BRAND.orange);
    // master room outline on "main"
    poly(ROOM(1, 25, 15, 38), null, BRAND.orange, U.prog(t, tMain, tMain + 0.3) * (1 - U.prog(t, s2 + 0.2, s2 + 0.8)), 6);
    // road noise: waves leave the road (east, y < 0) and fade out long before they reach the bedroom
    const qa = U.prog(t, tQuiet - 0.5, tQuiet) * (1 - U.prog(t, tWin, tWin + 0.4));
    if (qa > 0) { const c = scr(9, -2.5, 0.6); for (let i = 0; i < 4; i++) { const u = ((t - tQuiet) * 0.55 + i / 4) % 1; if (u < 0) continue;
        const p = scr(9, -2.5 + u * 22, 0.6); const r = 30 + 120 * u; ctx.save(); ctx.globalAlpha *= qa * (1 - u) * 0.8; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p[0], p[1], r, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.restore(); }
      tag('road noise fades out', [c[0], c[1] - 20], U.prog(t, tNoise - 0.2, tNoise + 0.2) * qa, RED);
      tag('✓ quiet back corner', scr(8, 33, 3.5), U.prog(t, tNoise + 0.4, tNoise + 0.8) * qa, TEAL); }
    // air tag
    const aa = U.prog(t, tAir + 0.3, tAir + 0.7) * (1 - U.prog(t, tBed - 0.3, tBed)); tag('fresh air · two windows', scr(4, 36.5, 3), aa, TEAL);
    // beam tags: red ✗ then teal ✓ once the bed has moved
    const ba = U.prog(t, tBeam - 0.1, tBeam + 0.3) * (1 - U.prog(t, tBeam + 1.6, tBeam + 2.0)); tag('✗ bed under a beam', scr(8, 30.5, 7.2), ba, RED);
    const bb = U.prog(t, tBeam + 1.9, tBeam + 2.3) * (1 - U.prog(t, s3 - 0.5, s3)); tag('✓ bed moved clear', scr(8, 34, 5), bb, TEAL);
    env.ring(scr(7, 30.5, 4.9), t, tBeam, RED, 20, 130); env.ring(scr(7, 34.8, 1), t, tBeam + 1.9, TEAL, 20, 120);
    listCard(t);
    // child bedroom
    dirCard(t, tChild - 0.2, s4 + 0.2, "Children's room · often W or N", 'COMFORT AND SAFETY COME FIRST');
    const ca = U.prog(t, tWest, tWest + 0.3) * (1 - U.prog(t, s4 - 0.3, s4 + 0.1)); if (ca > 0) tag('NW · child bedroom', scr(22, 31.5, 3), ca, BRAND.orange);
    poly(ROOM(15, 25, 29, 38), null, BRAND.orange, U.prog(t, tChild, tChild + 0.3) * (1 - U.prog(t, tComfort, tComfort + 0.6)), 6);
    const sa = U.prog(t, tSafety - 0.1, tSafety + 0.3) * (1 - U.prog(t, s4 - 0.3, s4 + 0.1)); tag('✓ comfort · ✓ safety', scr(22, 35, 4), sa, TEAL);
    // the mistake: the "right" corner, dark and airless — then bright and airy
    const fa = U.prog(t, tFit - 0.2, tFit + 0.3) * (1 - U.prog(t, s5 - 0.3, s5 + 0.1));
    if (fa > 0) { const e = U.easeOut(U.prog(t, tFit - 0.2, tFit + 0.4)); ctx.save(); ctx.globalAlpha *= fa; ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 700, 150, 1);
      O.text('Fit the direction', 110, 368, 52, INK, 700, 'left', 1, 'Cormorant'); O.text('TO THE COMFORTS · NOT THE OTHER WAY', 112, 420, 22, '#FFB37E', 800, 'left', 1, 'Inter', 3); ctx.restore(); }
    const dk = U.prog(t, tDark - 0.2, tDark + 0.3) * (1 - U.prog(t, tGood - 0.2, tGood + 0.4));
    poly(ROOM(1, 25, 15, 38, 0.6), 'rgba(28,12,6,0.62)', RED, dk, 6);
    [[1, 29, 1, 34], [4, 38, 11, 38]].forEach(([x0, y0, x1, y1]) => { const p = scr((x0 + x1) / 2, (y0 + y1) / 2, 3); if (dk <= 0) return; ctx.save(); ctx.globalAlpha *= dk; ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p[0] - 20, p[1] - 20); ctx.lineTo(p[0] + 20, p[1] + 20); ctx.moveTo(p[0] + 20, p[1] - 20); ctx.lineTo(p[0] - 20, p[1] + 20); ctx.stroke(); ctx.restore(); });
    tag('"right" corner · dark · airless', scr(8, 37, 9), U.prog(t, tRight, tRight + 0.3) * (1 - U.prog(t, tGood - 0.2, tGood + 0.3)), RED);
    const xa = U.prog(t, tAirless, tAirless + 0.3) * (1 - U.prog(t, tGood - 0.2, tGood + 0.3));
    if (xa > 0) { const c = scr(8, 31.5, 1); ctx.save(); ctx.globalAlpha *= xa; ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; const r = 42 * U.backOut(Math.min(1, xa));
      ctx.beginPath(); ctx.moveTo(c[0] - r, c[1] - r); ctx.lineTo(c[0] + r, c[1] + r); ctx.moveTo(c[0] + r, c[1] - r); ctx.lineTo(c[0] - r, c[1] + r); ctx.stroke(); ctx.restore(); }
    const ga = U.prog(t, tGood, tGood + 0.4) * (1 - U.prog(t, to - 0.5, to));
    poly(ROOM(1, 25, 15, 38, 0.6), 'rgba(255,214,150,0.22)', TEAL, ga, 6);
    if (ga > 0) { const e = U.easeOut(U.prog(t, tGood, tGood + 0.5)); ctx.save(); ctx.globalAlpha *= ga; ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 700, 150, 1);
      O.text('✓ Bright and airy', 110, 368, 52, INK, 700, 'left', 1, 'Cormorant'); O.text('THAT IS A GOOD BEDROOM', 112, 420, 22, '#8FE0D6', 800, 'left', 1, 'Inter', 3); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['bedrooms', 'southwest', 'quiet', 'noise', 'air', 'beam', 'comfort', 'safety', 'dark', 'airless'] };
}
