// Y70 canvas painters for the floating 3D cards (G.cards pool from kit/guidance24.js, 640×640 faces on square slabs). All blank: no amounts, rates,
// percentages, timelines, bank names or logos.
import { font, header, paper, ORANGE, TEAL, RED, NAVYC, INKC } from '../../kit/stageloan70.js';

// a short question / note card: band colour + 1–2 big lines + a smaller line
export const ask = (kicker, lines, sub = '', band = NAVYC) => (x, w, h) => { paper(x, w, h); header(x, w, kicker, band, 120, 44);
  font(x, 78, 700, 'C'); x.fillStyle = INKC; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((s, i) => x.fillText(s, w / 2, 280 + i * 92 - (lines.length - 1) * 40));
  if (sub) { font(x, 30, 800); x.fillStyle = band; x.fillText(sub, w / 2, h - 100); } };

// a "watch next" video card (play triangle, no thumbnail of anyone) → the EMI video
export const video = (x, w, h) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = NAVYC; x.fillRect(0, 0, w, 330);
  x.fillStyle = ORANGE; x.beginPath(); x.arc(w / 2, 165, 90, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 28, 120); x.lineTo(w / 2 + 44, 165); x.lineTo(w / 2 - 28, 210); x.closePath(); x.fill();
  font(x, 28, 800); x.fillStyle = '#7C8AA0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SEE ALSO', w / 2, 385);
  font(x, 64, 700, 'C'); x.fillStyle = INKC; x.fillText('Home loan EMI', w / 2, 455); font(x, 46, 700, 'C'); x.fillStyle = '#51607A'; x.fillText('how EMIs work', w / 2, 525); };

// a monthly budget card: rows with blank lines, the "loan interest / EMI" row highlighted teal (no figures)
export const budget = (x, w, h) => { paper(x, w, h); header(x, w, 'MONTHLY BUDGET', TEAL, 120, 46);
  [['rent', '#51607A'], ['loan interest / EMI', '#1F8A80'], ['running the house', '#51607A'], ['buffer', '#51607A']].forEach(([s, c], i) => { const yy = 200 + i * 92;
    if (i === 1) { x.fillStyle = 'rgba(43,179,168,0.16)'; x.fillRect(30, yy - 40, w - 60, 80); } font(x, 44, 700, 'C'); x.fillStyle = c; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 60, yy);
    x.strokeStyle = '#C9BBA8'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(w - 200, yy + 14); x.lineTo(w - 60, yy + 14); x.stroke(); });
  font(x, 22, 800); x.fillStyle = 'rgba(217,58,43,0.6)'; x.textAlign = 'center'; x.fillText('SAMPLE · NO REAL FIGURES', w / 2, h - 34); };
export { ORANGE, TEAL, RED, NAVYC };
