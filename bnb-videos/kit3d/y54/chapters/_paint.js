// Y54 canvas painters for the floating 3D cards (G.cards pool from kit/guidance24.js, 640×640 faces on square slabs). All blank: no amounts, rates, EMIs,
// percentages, bank names or logos.
import { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, INKC } from '../../kit/emi54.js';

// repayment schedule: column heads + rows with a shrinking orange (interest) bar and a growing teal (principal) bar. n rows shown (0..8), no numbers
export const schedule = (n = 8) => (x, w, h) => { paper(x, w, h); header(x, w, 'REPAYMENT SCHEDULE', NAVYC, 110, 44);
  font(x, 24, 800); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('MONTH', 40, 150); x.fillStyle = '#C4541A'; x.fillText('INTEREST', 190, 150); x.fillStyle = '#1F8A80'; x.fillText('PRINCIPAL', 400, 150);
  for (let i = 0; i < 8; i++) { const yy = 195 + i * 48; if (i >= n) { blankLine(x, 40, w - 40, yy, '#E3D8C8', 4); continue; } blankLine(x, 40, 140, yy, '#A89886', 6);
    const f = 0.85 - 0.6 * i / 7; x.fillStyle = ORANGE; x.beginPath(); x.roundRect(190, yy - 13, 190 * f, 26, 8); x.fill(); x.fillStyle = TEAL; x.beginPath(); x.roundRect(400, yy - 13, 190 * (1 - f), 26, 8); x.fill(); }
  font(x, 22, 800); x.fillStyle = 'rgba(217,58,43,0.6)'; x.textAlign = 'center'; x.fillText('SAMPLE · NO REAL FIGURES', w / 2, h - 34); };

// an offer card: big tag. kind 'rate' (only the headline rate; red when bad > 0) or 'total' (total repaid + fees; teal when good > 0)
export const offer = (kind, k = 0) => (x, w, h) => { paper(x, w, h); header(x, w, kind === 'rate' ? 'OFFER A' : 'OFFER B', '#4C4A47', 110, 50);
  const col = kind === 'rate' ? (k > 0.5 ? RED : '#7A6656') : (k > 0.5 ? TEAL : '#7A6656');
  x.fillStyle = col; x.beginPath(); x.roundRect(60, 170, w - 120, kind === 'rate' ? 170 : 230, 26); x.fill(); font(x, kind === 'rate' ? 96 : 62, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'rate') x.fillText('RATE', w / 2, 258); else { x.fillText('TOTAL REPAID', w / 2, 240); x.fillText('+ FEES', w / 2, 316); }
  const y0 = kind === 'rate' ? 400 : 450; [0, 1].forEach((i) => blankLine(x, 80, i ? w - 200 : w - 80, y0 + i * 60, '#A89886', 6));
  if (kind === 'rate' && k > 0.5) { font(x, 30, 800); x.fillStyle = RED; x.fillText('ONLY THE HEADLINE?', w / 2, 540); }
  sampleMark(x, w, h, h - 30, 22); };

// a short question card: band colour + 1–2 big lines + a smaller line
export const ask = (kicker, lines, sub = '', band = NAVYC) => (x, w, h) => { paper(x, w, h); header(x, w, kicker, band, 120, 44);
  font(x, 78, 700, 'C'); x.fillStyle = INKC; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((s, i) => x.fillText(s, w / 2, 260 + i * 92 - (lines.length - 1) * 30));
  if (sub) { font(x, 30, 800); x.fillStyle = band; x.fillText(sub, w / 2, h - 110); } };

// a "watch next" video card (play triangle, no thumbnail of anyone)
export const video = (x, w, h) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = NAVYC; x.fillRect(0, 0, w, 330);
  x.fillStyle = ORANGE; x.beginPath(); x.arc(w / 2, 165, 90, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 28, 120); x.lineTo(w / 2 + 44, 165); x.lineTo(w / 2 - 28, 210); x.closePath(); x.fill();
  font(x, 28, 800); x.fillStyle = '#7C8AA0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('WATCH NEXT', w / 2, 385);
  font(x, 60, 700, 'C'); x.fillStyle = INKC; x.fillText('Construction loans', w / 2, 455); font(x, 46, 700, 'C'); x.fillStyle = '#51607A'; x.fillText('how stage payments work', w / 2, 525); };
export { ORANGE, TEAL, RED, NAVYC };
