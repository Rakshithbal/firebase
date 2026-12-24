// Y09 chapter 8 — Water and the mix. Mixer close-up: the four measured boxes (cement · sand · aggregate · water) land on their words; the extra-water
// bucket pours in red ("easier to pour · weaker"); the fix in teal (measure, no last-minute water); then the lane: a ready-mix truck arrives and its
// delivery ticket is checked against what was ordered (no numbers anywhere). General guidance — [confirm with your engineer].
export default (env) => {
  const { U, tl, O, BRAND, C, ctx } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', INK = env.INK;
  const from = tl.start('S8_1') - 0.4, to = tl.start('S9_1') - 0.4;
  const w = (id, word) => tl.word(id, word);
  const B = {
    cementOnly: w('S8_1', 'cement'), mix: w('S8_2', 'mix'), cement: w('S8_2', 'cement'), sand: w('S8_2', 'sand'), aggregate: w('S8_2', 'aggregate'),
    water: w('S8_2', 'water'), strength: w('S8_2', 'strength'),
    adding: w('S8_3', 'adding'), extra: w('S8_3', 'extra'), pour: w('S8_3', 'pour'), weaker: w('S8_4', 'weaker'),
    follow: w('S8_5', 'follow'), measure: w('S8_5', 'measure'), shovels: w('S8_5', 'shovels'), dont: w('S8_5', 'dont'), last: w('S8_5', 'last'),
    readymix: w('S8_6', 'readymix'), ticket: w('S8_6', 'ticket'), check: w('S8_6', 'check'), matches: w('S8_6', 'matches'), ordered: w('S8_6', 'ordered'),
  };
  const LANE_AT = tl.start('S8_6') - 0.6;
  const P = U.prog, H = env.HOLD;
  const K = (fx, fy, fz, s, yaw, pitch, tx = 1220, ty = 600) => ({ s, yaw, pitch, tx, ty, fx, fy, fz });
  const MIX = K(18.6, 2.6, 1.8, 62, -0.55, 1.0, 1200, 600), MIX2 = K(18.6, 2.6, 1.8, 66, -0.6, 1.0, 1200, 600);
  const BOX = K(20.4, 1.6, 1.2, 82, -0.45, 1.05, 1220, 620), BOX2 = K(20.4, 1.6, 1.2, 86, -0.5, 1.05, 1220, 620);
  const POUR = K(17.6, 2.8, 3.0, 74, -0.5, 1.0, 1200, 560), POUR2 = K(17.6, 2.8, 3.0, 78, -0.56, 1.0, 1200, 560);
  const LANE = K(15, -6, -0.5, 28, -0.4, 0.9, 1200, 600), LANE2 = K(16, -6.5, 0, 31, -0.46, 0.9, 1200, 600);
  const keys = [
    H(from + 0.6, MIX), H(B.mix - 0.6, MIX2),
    H(B.mix + 0.4, BOX), H(B.adding - 0.9, BOX2),            // the four measured boxes
    H(B.adding + 0.3, POUR), H(B.follow - 0.8, POUR2),        // extra water pours in (red)
    H(B.follow + 0.3, MIX), H(LANE_AT - 0.3, MIX2),           // the fix: measured, no extra water
    H(LANE_AT + 1.0, LANE), H(to + 0.6, LANE2),              // ready-mix truck + delivery ticket
  ];
  const inWin = (t) => t >= from && t < to;
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const NAMES = ['cement', 'sand', 'aggregate', 'water'];
  const BOX_T = [B.cement, B.sand, B.aggregate, B.water];
  const badA = (t) => P(t, B.extra - 0.2, B.extra + 0.4) * (1 - P(t, B.follow, B.follow + 0.8));

  function update(t) {
    if (!inWin(t)) return;
    const lane = t >= LANE_AT;
    C.mixer.set(P(t, from, from + 0.6)); C.mixer.spin(t);
    C.measure.set(P(t, B.mix - 0.3, B.mix + 0.4));
    C.extraWater.set(lane ? 0 : P(t, B.extra - 0.3, B.pour + 0.6) * (1 - P(t, B.follow - 0.2, B.follow + 0.8)));
    C.rmc.set(P(t, LANE_AT + 0.2, B.readymix + 1.6)); C.rmc.spin(t);
    C.ticket.set(P(t, B.ticket - 0.2, B.ticket + 0.5));
  }

  function card(x, y, wd, h, a) { env.card(x, y, wd, h, a); }
  function tag(s, p, a, bg, dx = 0, dy = -70, size = 28) { if (a <= 0.01) return; O.tag(s, p[0] + dx, p[1] + dy, size, '#fff', bg, a, U.backOut(Math.min(1, a))); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fade(t), lane = t >= LANE_AT;
    env.chapterCard(t, 8, 'Water and the mix', from + 0.4);
    // left card: what the mix is
    const ca = P(t, B.mix - 0.4, B.mix + 0.1) * (1 - P(t, LANE_AT - 0.6, LANE_AT - 0.1)) * f;
    if (ca > 0.01) {
      const rows = (t > B.follow ? 3 : t > B.extra ? 2 : 1);
      card(70, 300, 640, 150 + rows * 70, ca);
      O.text('THE MIX DECIDES THE STRENGTH', 110, 345, 22, '#FFB37E', 800, 'left', ca, 'Inter', 5);
      O.text('cement · sand · aggregate · water', 110, 400, 38, INK, 700, 'left', ca * P(t, B.mix, B.mix + 0.4), 'Cormorant');
      const r1 = ca * P(t, B.extra - 0.1, B.extra + 0.3);
      if (r1 > 0) { O.text('✗ Extra water', 110, 470, 38, '#FF8A7A', 700, 'left', r1, 'Cormorant'); O.text('EASIER TO POUR · WEAKER CONCRETE', 112, 506, 18, '#FFB37E', 800, 'left', r1, 'Inter', 3); }
      const r2 = ca * P(t, B.follow - 0.1, B.follow + 0.3);
      if (r2 > 0) { O.text('✓ Follow the specified mix', 110, 560, 38, '#7FE0D6', 700, 'left', r2, 'Cormorant');
        O.text('MEASURE · NO LAST-MINUTE WATER', 112, 596, 18, '#FFB37E', 800, 'left', r2 * P(t, B.measure, B.measure + 0.4), 'Inter', 3);
        O.text('[confirm with your engineer]', 112, 626, 16, 'rgba(255,255,255,0.7)', 600, 'left', r2, 'Inter'); }
    }
    // the four boxes: tags on their words
    if (!lane) C.measure.boxes.forEach((b, i) => {
      const t0 = BOX_T[i], a = P(t, t0 - 0.1, t0 + 0.3) * (1 - P(t, B.adding - 0.8, B.adding - 0.3)) * f;
      const p = env.scr(b.pos[0], b.pos[1], 1.4); tag(NAMES[i], p, a, i === 3 ? '#2F7FC0' : env.DEEP, 0, -60 - (i % 2) * 44, 26);
      if (a > 0.01) env.ring(p, t, t0, BRAND.orange, 10, 80);
    });
    // extra water (red)
    const ea = badA(t) * f;
    if (ea > 0.01 && !lane) { const p = env.scr(...C.extraWater.pos); tag('✗ extra water = easier to pour · weaker concrete', p, ea, RED, -60, -80, 28); env.ring(p, t, B.extra, RED, 14, 130); }
    // the fix (teal): boxes pulse, bucket gone
    const fa = P(t, B.measure - 0.2, B.measure + 0.3) * (1 - P(t, LANE_AT - 0.6, LANE_AT - 0.1)) * f;
    if (fa > 0.01) { const p = env.scr(...C.measure.pos); tag(t > B.dont ? '✓ no extra water at the last minute' : "✓ measure · don't guess with shovels", p, fa, TEAL, -40, -110, 28);
      env.ring(p, t, B.measure, TEAL, 16, 150); env.ring(p, t, B.dont, TEAL, 16, 150); }
    // ready-mix: delivery ticket vs order
    const la = P(t, B.ticket - 0.2, B.ticket + 0.3) * f;
    if (la > 0.01) {
      card(70, 300, 620, 300, la);
      O.text('READY-MIX · CHECK THE TICKET', 110, 345, 22, '#FFB37E', 800, 'left', la, 'Inter', 5);
      const cols = [['DELIVERY TICKET', 110], ['ORDERED', 400]];
      cols.forEach(([h, x], i) => { const a = la * P(t, B.ticket + i * 0.6, B.ticket + i * 0.6 + 0.4); if (a <= 0) return;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,248,238,0.96)'; ctx.beginPath(); ctx.roundRect(x, 380, 250, 150, 14); ctx.fill(); ctx.restore();
        O.text(h, x + 20, 412, 18, BRAND.orange, 800, 'left', a, 'Inter', 3);
        O.text('MIX  —— ——', x + 20, 455, 26, env.DEEP, 700, 'left', a, 'Inter'); O.text('QTY  —— ——', x + 20, 498, 26, env.DEEP, 700, 'left', a, 'Inter'); });
      const ma = la * P(t, B.matches - 0.1, B.matches + 0.3);
      if (ma > 0) { O.text('=', 380, 460, 46, INK, 700, 'center', ma, 'Inter'); O.text('✓ matches what was ordered', 110, 570, 34, '#7FE0D6', 700, 'left', ma, 'Cormorant'); env.ring([380, 455], t, B.matches, TEAL, 10, 90); }
      O.text('[confirm with your engineer]', 470, 575, 16, 'rgba(255,255,255,0.7)', 600, 'left', la, 'Inter');
    }
    if (lane) { const ra = P(t, B.readymix - 0.1, B.readymix + 0.4) * (1 - P(t, B.ticket - 0.4, B.ticket)) * f;
      if (ra > 0.01) { const p = env.scr(...C.rmc.pos); tag('ready-mix truck', p, ra, env.DEEP, 0, -60, 28); }
      const ta = P(t, B.ticket, B.ticket + 0.4) * f; if (ta > 0.01) { const p = env.scr(...C.ticket.pos); tag('delivery ticket', p, ta, BRAND.orange, 0, -60, 26); env.ring(p, t, B.ticket + 0.1, BRAND.orange, 10, 90); } }
  }

  return { from, to, keys, update, draw, words: ['cement', 'concrete', 'mix', 'sand', 'aggregate', 'water', 'strength', 'extra', 'easier', 'weaker', 'follow', 'measure', 'shovels', 'readymix', 'ticket', 'matches', 'ordered'] };
};
