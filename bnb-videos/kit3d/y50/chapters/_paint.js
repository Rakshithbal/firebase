// Y50 canvas painters for the floating 3D cards (G.cards pool from kit/guidance24.js). All blank: no amounts, rates, names, portals or logos.
import { font, sampleMark, blankLine, header, paper, ORANGE, TEAL, RED, NAVYC, INKC } from '../../kit/regcharges50.js';

// a short word card (document types: sale / gift / lease)
export const word = (label, band = '#2F5F92') => (x, w, h) => { paper(x, w, h); x.fillStyle = band; x.fillRect(0, 0, w, 150);
  font(x, 54, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DOCUMENT', w / 2, 78);
  font(x, 150, 700, 'C'); x.fillStyle = INKC; x.fillText(label, w / 2, 330); blankLine(x, 120, w - 120, 450); sampleMark(x, w, h, h - 50, 30); };

// SAMPLE sale deed (small)
export const deed = (x, w, h) => { paper(x, w, h); header(x, w, 'SALE DEED', '#4C4A47', 120, 60); [200, 260, 320, 380, 440].forEach((yy, i) => blankLine(x, 60, i % 3 === 2 ? w - 200 : w - 60, yy));
  sampleMark(x, w, h, h - 46, 28); };

// an old receipt "a friend's rate" (grey k: 0..1 washes it out)
export const friend = (gk = 0) => (x, w, h) => { paper(x, w, h, '#CFC5B8'); header(x, w, 'A FRIEND\u2019S RECEIPT', '#6B4A34', 120, 48); font(x, 34, 800); x.fillStyle = '#7A6656'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('YEARS AGO', w / 2, 175);
  [250, 310, 370].forEach((yy, i) => blankLine(x, 60, i % 2 ? w - 180 : w - 60, yy)); font(x, 44, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.fillText('\u20B9', 60, 455); blankLine(x, 110, w - 120, 465);
  sampleMark(x, w, h, h - 46, 26); if (gk > 0) { x.fillStyle = `rgba(120,118,116,${0.7 * gk})`; x.fillRect(0, 0, w, h); x.save(); x.globalAlpha = gk; x.translate(w / 2, h / 2); x.rotate(-0.25); x.strokeStyle = '#E8E2DA'; x.lineWidth = 10; x.strokeRect(-210, -70, 420, 140);
    font(x, 64, 800); x.fillStyle = '#E8E2DA'; x.textAlign = 'center'; x.fillText('OUT OF DATE', 0, 4); x.restore(); } };

// the full list of charges (blank rows, ticks appear one by one: n)
export const list = (n = 0) => (x, w, h) => { paper(x, w, h); header(x, w, 'FULL LIST OF CHARGES', '#2F5F92', 120, 46);
  ['Stamp duty', 'Registration fee', 'Other charges'].forEach((s, i) => { const yy = 200 + i * 95; font(x, 38, 700); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 60, yy); blankLine(x, 380, w - 120, yy + 10);
    if (n > i) { x.save(); x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(w - 95, yy); x.lineTo(w - 75, yy + 20); x.lineTo(w - 40, yy - 22); x.stroke(); x.restore(); } });
  [485, 535].forEach((yy) => blankLine(x, 60, w - 60, yy, '#CFC3B3', 5)); sampleMark(x, w, h, h - 40, 26); };

// payment receipt (blank) with an optional teal PAID ring
export const receipt = (stamp = 0) => (x, w, h) => { paper(x, w, h); header(x, w, 'PAYMENT RECEIPT', '#2F5F92', 110, 46);
  [170, 240, 310, 380].forEach((yy, i) => blankLine(x, 60, i % 2 ? w - 200 : w - 60, yy)); font(x, 44, 700, 'C'); x.fillStyle = '#7A6656'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('\u20B9', 60, 460); blankLine(x, 110, 330, 470);
  if (stamp > 0) { x.save(); x.globalAlpha = stamp; x.translate(w - 150, 470); x.rotate(-0.2); x.strokeStyle = TEAL; x.lineWidth = 9; x.beginPath(); x.arc(0, 0, 72, 0, 7); x.stroke(); font(x, 28, 800); x.fillStyle = TEAL; x.textAlign = 'center'; x.fillText('SAVED', 0, 0); x.restore(); }
  sampleMark(x, w, h, h - 36, 24); };

// "personal account" card (red when blocked)
export const personal = (blk = 0) => (x, w, h) => { x.fillStyle = '#F3E9E4'; x.fillRect(0, 0, w, h); x.fillStyle = blk > 0.5 ? RED : '#7A6656'; x.fillRect(0, 0, w, 150);
  font(x, 52, 800); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PERSONAL', w / 2, 58); x.fillText('ACCOUNT', w / 2, 112);
  font(x, 34, 800); x.fillStyle = '#7A6656'; x.fillText('SOMEONE\u2019S OWN', w / 2, 220); blankLine(x, 90, w - 90, 300); blankLine(x, 90, w - 200, 360);
  if (blk > 0) { x.save(); x.globalAlpha = Math.min(1, blk); x.strokeStyle = RED; x.lineWidth = 26; x.lineCap = 'round'; x.beginPath(); x.moveTo(170, 400); x.lineTo(w - 170, 560); x.moveTo(w - 170, 400); x.lineTo(170, 560); x.stroke(); x.restore(); } };

// bank / home-loan card with a question mark
export const bank = (q = 1) => (x, w, h) => { x.fillStyle = '#F2F5FA'; x.fillRect(0, 0, w, h); x.fillStyle = '#1C3557'; x.fillRect(0, 0, w, 150);
  // a generic bank building glyph (no logo)
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 70, 70); x.lineTo(w / 2, 28); x.lineTo(w / 2 + 70, 70); x.closePath(); x.fill(); for (let i = 0; i < 4; i++) x.fillRect(w / 2 - 58 + i * 36, 78, 16, 40); x.fillRect(w / 2 - 72, 120, 144, 10);
  font(x, 58, 800); x.fillStyle = '#1C3557'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HOME LOAN', w / 2, 225);
  font(x, 30, 800); x.fillStyle = '#7C8AA0'; x.fillText('COVERS THE CHARGES?', w / 2, 290);
  if (q > 0) { x.save(); x.globalAlpha = q; font(x, 230, 700, 'C'); x.fillStyle = ORANGE; x.fillText('?', w / 2, 455); x.restore(); } };

// written estimate (blank rows) with a teal "IN WRITING" stamp (stamp 0..1)
export const estimate = (stamp = 0) => (x, w, h) => { paper(x, w, h); header(x, w, 'WRITTEN ESTIMATE', '#4C4A47', 120, 50);
  ['Price', 'Charges', 'Advocate', 'Drafting', 'Record transfer'].forEach((s, i) => { const yy = 190 + i * 66; font(x, 30, 700); x.fillStyle = INKC; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(s, 60, yy); blankLine(x, 330, w - 60, yy + 8, '#A89886', 5); });
  if (stamp > 0) { const s = 1.6 - 0.6 * Math.min(1, stamp); x.save(); x.globalAlpha = Math.min(1, stamp * 1.5); x.translate(w - 170, h - 130); x.rotate(-0.22); x.scale(s, s); x.strokeStyle = TEAL; x.lineWidth = 9; x.strokeRect(-130, -48, 260, 96);
    font(x, 38, 800); x.fillStyle = TEAL; x.textAlign = 'center'; x.fillText('IN WRITING', 0, 3); x.restore(); }
  sampleMark(x, w, h, h - 34, 24); };
export { ORANGE, TEAL, RED, NAVYC };
