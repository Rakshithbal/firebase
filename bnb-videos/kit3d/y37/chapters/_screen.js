// Y37 (copied from Y26) generic screen + card-face painters (canvas 2D, warm constants; the navy palette remaps them). No real app look, no platform
// icons or logos, no real map: plain rounded blocks, drawn product thumbnails, blank text bars, "₹ —" never a number.
const BG = '#1E1A18', PANEL = 'rgba(74,32,12,0.94)', CREAM = '#F4E6D4', SAND = '#E8C9A0', BAR = 'rgba(255,255,255,0.22)', OR = '#EF4B06', TEAL = '#1FA39A', RED = '#D93A2B';
const rr = (x, X, Y, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
function bars(x, X, Y, w, n, gap = 30, lw = 12, col = BAR) { x.fillStyle = col; for (let i = 0; i < n; i++) { x.beginPath(); x.roundRect(X, Y + i * gap, i === n - 1 ? w * 0.6 : w, lw, lw / 2); x.fill(); } }
const txt = (x, s, X, Y, size, col = '#fff', w = 800, align = 'center', font = 'Inter, Arial') => { x.fillStyle = col; x.font = `${w} ${size}px ${font}`; x.textAlign = align; x.textBaseline = 'middle'; x.fillText(s, X, Y); };
export function frame(x, w, h) { x.fillStyle = BG; x.fillRect(0, 0, w, h); rr(x, w / 2 - 60, 22, 120, 16, 8, 'rgba(255,255,255,0.12)'); }

// small drawn product thumbnails (plain, unbranded)
export function prod(x, kind, cx, cy, s = 1) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  if (kind === 'cement') { for (let i = 0; i < 3; i++) { rr(x, -70 + (i % 2) * 20, 20 - i * 34, 120, 36, 10, i % 2 ? '#D9D2C6' : '#E9E3D8'); x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(-50 + (i % 2) * 20, 32 - i * 34, 80, 8); } }
  if (kind === 'steel') { for (let i = 0; i < 7; i++) { rr(x, -80, -30 + i * 10, 160, 8, 4, i % 2 ? '#8E8780' : '#A8A19A'); } x.fillStyle = OR; x.fillRect(-40, -34, 10, 78); x.fillRect(30, -34, 10, 78); }
  if (kind === 'sand') { x.fillStyle = '#E3B98A'; x.beginPath(); x.moveTo(-85, 45); x.quadraticCurveTo(-20, -60, 10, -50); x.quadraticCurveTo(40, -40, 85, 45); x.fill(); x.fillStyle = '#A9A097'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(-40 + i * 16, 36 - (i % 2) * 8, 9, 0, 7); x.fill(); } }
  if (kind === 'bricks') { for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) rr(x, -84 + c * 56 + (r % 2) * 28 - 14, -46 + r * 24, 52, 20, 3, r % 2 ? '#C77A52' : '#B5653F'); }
  if (kind === 'tiles') { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rr(x, -66 + c * 45, -66 + r * 45, 41, 41, 4, (r + c) % 2 ? '#E8D3B0' : '#D9C3A0'); }
  if (kind === 'paint') { rr(x, -46, -40, 92, 90, 10, '#D98657'); rr(x, -46, -12, 92, 34, 0, 'rgba(255,255,255,0.85)'); rr(x, -52, -50, 104, 14, 6, '#B7ADA3'); x.strokeStyle = '#B7ADA3'; x.lineWidth = 6; x.beginPath(); x.arc(0, -50, 34, Math.PI, 0); x.stroke(); }
  if (kind === 'plumbing') { x.strokeStyle = '#E9E3D8'; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(-80, 30); x.lineTo(10, 30); x.lineTo(10, -40); x.lineTo(70, -40); x.stroke(); x.strokeStyle = '#B7ADA3'; x.lineWidth = 30; x.lineCap = 'butt'; x.beginPath(); x.moveTo(0, 30); x.lineTo(22, 30); x.stroke(); }
  x.restore(); }
export const CATS = [['cement', 'cement', 'per bag'], ['steel', 'steel', 'per kilo'], ['sand', 'sand + aggregates', 'per load'], ['bricks', 'bricks + blocks', 'per piece'], ['tiles', 'tiles', 'per piece'], ['paint', 'paint', 'per tin'], ['plumbing', 'plumbing', 'per piece']];

// phone: a generic search screen; k result rows appear, 'mine' = 0 not shown, 1 shown at the top (orange)
export function search(x, w, h, k, mine = 0) { frame(x, w, h); rr(x, 30, 80, w - 60, 74, 37, 'rgba(255,255,255,0.14)'); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.arc(78, 117, 15, 0, 7); x.stroke(); x.beginPath(); x.moveTo(89, 128); x.lineTo(100, 139); x.stroke();
  txt(x, 'building materials near me', 120, 118, 28, 'rgba(255,255,255,0.85)', 600, 'left');
  const rows = []; if (mine) rows.push(1); for (let i = 0; i < k; i++) rows.push(0);
  rows.slice(0, 5).forEach((m, i) => { const Y = 190 + i * 160; rr(x, 30, Y, w - 60, 140, 22, m ? 'rgba(239,75,6,0.9)' : 'rgba(255,255,255,0.08)');
    x.fillStyle = m ? '#fff' : '#8FB3DA'; x.beginPath(); x.arc(90, Y + 58, 22, Math.PI, 0); x.lineTo(90, Y + 98); x.closePath(); x.fill();
    rr(x, 140, Y + 34, m ? 280 : 240, 22, 11, m ? '#fff' : 'rgba(255,255,255,0.5)'); bars(x, 140, Y + 76, 300, 2, 28, 12, m ? 'rgba(255,255,255,0.7)' : BAR); }); }
// laptop (1024×640): a plain catalogue page, n category tiles drawn
export function catalogue(x, w, h, n) { x.fillStyle = BG; x.fillRect(0, 0, w, h); rr(x, 0, 0, w, 64, 0, 'rgba(255,255,255,0.08)'); txt(x, 'OUR STOCK', 40, 34, 28, '#fff', 800, 'left'); rr(x, w - 300, 18, 260, 28, 14, BAR);
  CATS.forEach(([k, name], i) => { const X = 30 + (i % 4) * 245, Y = 90 + Math.floor(i / 4) * 270; rr(x, X, Y, 225, 250, 18, 'rgba(255,255,255,0.07)'); if (i >= n) return;
    prod(x, k, X + 112, Y + 95, 0.95); txt(x, name, X + 112, Y + 185, 24, '#fff', 800); rr(x, X + 50, Y + 210, 125, 22, 11, 'rgba(239,75,6,0.85)'); }); }
// phone: generic business profile; built in steps k = 0..5 (map strip + pin, name, location, phone, hours, photos, delivery)
export function profile(x, w, h, k) { frame(x, w, h); rr(x, 30, 70, w - 60, 280, 22, '#E8D3B0'); x.fillStyle = '#C9B49A'; x.fillRect(30, 190, w - 60, 26); x.fillRect(250, 70, 26, 280);
  x.fillStyle = '#D9C3A0'; x.fillRect(70, 100, 120, 60); x.fillRect(320, 240, 140, 70); x.fillStyle = OR; x.beginPath(); x.arc(300, 150, 28, Math.PI, 0); x.lineTo(300, 200); x.closePath(); x.fill();
  rr(x, 40, 380, 300, 30, 15, 'rgba(255,255,255,0.9)'); bars(x, 40, 428, 220, 1, 30, 16);
  ['location', 'phone', 'hours', 'photos', 'delivery areas'].forEach((s, i) => { if (i >= k) return; const Y = 490 + i * 104; rr(x, 30, Y, w - 60, 88, 18, 'rgba(255,255,255,0.08)'); x.fillStyle = TEAL; x.beginPath(); x.arc(72, Y + 44, 14, 0, 7); x.fill();
    txt(x, s, 100, Y + 30, 26, '#fff', 800, 'left'); rr(x, 100, Y + 56, 300, 12, 6, BAR); }); }
// phone: chat. s = 1 incoming, 2 + ready answer (teal), 3 + questions, 4 + quote card
export function chat(x, w, h, s) { frame(x, w, h); x.fillStyle = 'rgba(255,255,255,0.1)'; x.fillRect(0, 60, w, 80); x.fillStyle = SAND; x.beginPath(); x.arc(80, 100, 26, 0, 7); x.fill(); rr(x, 125, 90, 160, 20, 10, BAR);
  const bub = (X, Y, wd, ht, col) => rr(x, X, Y, wd, ht, 26, col);
  if (s >= 1) { bub(30, 170, 380, 110, 'rgba(255,255,255,0.16)'); txt(x, 'do you have stock?', 54, 205, 26, '#fff', 700, 'left'); bars(x, 54, 236, 240, 1, 30, 12); }
  if (s >= 2) { bub(w - 410, 310, 380, 110, TEAL); txt(x, 'yes \u00B7 in stock', w - 386, 345, 26, '#fff', 800, 'left'); bars(x, w - 386, 376, 300, 1, 30, 12, 'rgba(255,255,255,0.6)'); }
  if (s >= 3) ['building what?', 'how much?'].forEach((q, i) => { bub(w - 330, 450 + i * 92, 300, 74, 'rgba(255,255,255,0.14)'); txt(x, q, w - 180, 487 + i * 92, 28, '#fff', 700); });
  if (s >= 4) { rr(x, 40, 660, w - 80, 330, 22, CREAM); txt(x, 'QUOTE \u00B7 SAMPLE', 70, 700, 26, '#5A2A12', 800, 'left'); for (let i = 0; i < 4; i++) { rr(x, 70, 745 + i * 52, 230, 14, 7, '#C9B49A'); txt(x, '\u20B9 \u2014', w - 70, 752 + i * 52, 28, OR, 800, 'right'); } } }
// phone: a delivery notification at the top over the chat
export function onTheWay(x, w, h) { chat(x, w, h, 4); rr(x, 24, 150, w - 48, 120, 24, OR); txt(x, 'truck on the way', 60, 195, 32, '#fff', 800, 'left'); rr(x, 60, 228, 260, 14, 7, 'rgba(255,255,255,0.7)'); }

// card faces (512×512)
export function face(x, w, h, { kicker = '', title = '', sub = '', accent = OR, kind = 'text', strike = 0, prodKind = '', unit = '', label = '', rows = [], k = 9, flip = '' }) {
  x.fillStyle = 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'prod') { rr(x, 50, 40, w - 100, 210, 24, 'rgba(255,255,255,0.08)'); prod(x, prodKind, w / 2, 146, 1.4); txt(x, label, w / 2, 292, label.length > 12 ? 46 : 58, '#fff', 800);
    txt(x, 'type \u00B7 size', 140, 345, 26, '#FFB37E', 700); rr(x, 230, 338, 200, 14, 7, BAR); }
  if (kind === 'profile') { rr(x, 40, 40, w - 80, 120, 18, '#E8D3B0'); x.fillStyle = '#C9B49A'; x.fillRect(40, 92, w - 80, 16); x.fillRect(300, 40, 16, 120); x.fillStyle = OR; x.beginPath(); x.arc(200, 82, 18, Math.PI, 0); x.lineTo(200, 116); x.closePath(); x.fill();
    rows.forEach((s, i) => { if (i >= k) return; const Y = 196 + i * 58; x.fillStyle = TEAL; x.beginPath(); x.arc(70, Y, 11, 0, 7); x.fill(); txt(x, s, 96, Y, 30, '#fff', 800, 'left'); rr(x, 300, Y - 6, 150, 12, 6, BAR); }); }
  if (kind === 'bubble') { rr(x, 40, 70, w - 80, 300, 60, accent); x.fillStyle = accent; x.beginPath(); x.moveTo(110, 360); x.lineTo(90, 450); x.lineTo(190, 360); x.fill();
    if (kicker) txt(x, kicker.toUpperCase(), w / 2, 150, 36, 'rgba(255,255,255,0.9)', 800); if (title) { const L = title.split('\n'), fs = Math.max(...L.map((s) => s.length)) > 11 ? 74 : 92; L.forEach((s, i) => txt(x, s, w / 2, (kicker ? 250 : 222) + i * fs * 0.95 - (L.length - 1) * fs * 0.47, fs, '#fff', 700, 'center', 'Cormorant, Georgia')); } else bars(x, 90, 200, w - 180, 3, 44, 18, 'rgba(255,255,255,0.6)'); }
  if (kind === 'review') { for (let i = 0; i < 5; i++) { x.fillStyle = '#FFB37E'; x.beginPath(); const cx = 116 + i * 70, cy = 120; for (let j = 0; j < 10; j++) { const r = j % 2 ? 13 : 30, a = -Math.PI / 2 + j * Math.PI / 5; x.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.fill(); }
    txt(x, title || 'review', w / 2, 220, 56, '#fff', 700, 'center', 'Cormorant, Georgia'); bars(x, 90, 280, w - 180, 2, 36, 14); }
  if (kind === 'quote' || kind === 'note') { rr(x, 50, 50, w - 100, h - 100, 22, CREAM); txt(x, kind === 'quote' ? 'QUOTE \u00B7 SAMPLE' : 'DELIVERY NOTE \u00B7 SAMPLE', w / 2, 100, 30, '#5A2A12', 800);
    (kind === 'quote' ? ['item', 'qty', 'delivery', 'total'] : ['quantity checked', 'condition checked', 'signed']).forEach((s, i) => { const Y = 170 + i * 66; txt(x, s, 90, Y, 30, '#5A2A12', 700, 'left');
      if (kind === 'quote') txt(x, '\u20B9 \u2014', w - 90, Y, 32, OR, 800, 'right'); else if (i < k) { x.strokeStyle = TEAL; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(w - 130, Y); x.lineTo(w - 115, Y + 14); x.lineTo(w - 88, Y - 14); x.stroke(); } }); }
  if (kind === 'cal') { rr(x, 70, 50, w - 140, 300, 18, CREAM); rr(x, 70, 50, w - 140, 60, 0, 'rgba(74,32,12,1)'); txt(x, 'DATE', w / 2, 82, 30, '#fff', 800);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) rr(x, 98 + c * 66, 132 + r * 66, 54, 54, 8, r === 1 && c === 2 ? OR : '#D9CDBE'); }
  if (kind === 'text') { if (kicker) { x.fillStyle = '#FFB37E'; x.font = '800 40px Inter, Arial'; x.letterSpacing = '4px'; x.fillText(kicker.toUpperCase(), w / 2, 110); x.letterSpacing = '0px'; }
    x.fillStyle = '#fff'; x.font = '700 92px Cormorant, Georgia'; const L = title.split('\n'); L.forEach((s, i) => x.fillText(s, w / 2, (kicker ? 250 : 220) + i * 96 - (L.length - 1) * 48)); }
  if (sub) { const col = typeof accent === 'string' ? accent : OR; rr(x, 60, h - 130, w - 120, 76, 38, col); txt(x, sub, w / 2, h - 91, sub.length > 18 ? 30 : 36, '#fff', 800); }
  if (strike > 0) { x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(50, h / 2 + 30); x.lineTo(50 + (w - 100) * strike, h / 2 - 30 * (2 * strike - 1)); x.stroke(); }
}

// ---- Y37 additions ------------------------------------------------------------------------------------------------
// phone: a generic product listing. o.badge 0/1 leaves a round slot top-right (the 3D shield sits over it), o.k chips shown (type, size, unit)
export function listing(x, w, h, o = {}) { frame(x, w, h); const kind = o.prod || 'cement';
  rr(x, 30, 70, w - 60, 420, 26, 'rgba(255,255,255,0.08)'); prod(x, kind, w / 2, 280, 2.1);
  x.strokeStyle = o.badge ? 'rgba(31,163,154,0.9)' : 'rgba(255,255,255,0.25)'; x.lineWidth = 6; x.setLineDash(o.badge ? [] : [14, 12]); x.beginPath(); x.arc(w - 92, 132, 46, 0, 7); x.stroke(); x.setLineDash([]);
  txt(x, o.title || 'cement', 40, 540, 46, '#fff', 800, 'left'); rr(x, 40, 584, 300, 18, 9, BAR);
  ['type', 'size', 'per bag'].forEach((s, i) => { if (i >= (o.k ?? 3)) return; const X = 40 + i * 160; rr(x, X, 630, 146, 56, 28, i === 2 ? 'rgba(239,75,6,0.9)' : 'rgba(255,255,255,0.16)'); txt(x, s, X + 73, 659, 26, '#fff', 800); });
  txt(x, '\u20B9 \u2014', 40, 745, 52, OR, 800, 'left'); rr(x, 40, 790, 380, 14, 7, BAR);
  rr(x, 30, 850, w - 60, 1, 0, 'rgba(255,255,255,0.2)'); x.fillStyle = SAND; x.beginPath(); x.arc(80, 920, 30, 0, 7); x.fill(); rr(x, 130, 900, 220, 18, 9, 'rgba(255,255,255,0.6)'); rr(x, 130, 932, 160, 12, 6, BAR);
  if (o.badge) txt(x, 'verified seller', 360, 912, 24, TEAL, 800, 'left'); rr(x, 30, 980, w - 60, 70, 35, 'rgba(255,255,255,0.12)'); }
// phone: verification code screen (dots, never digits); s = 0 waiting, 1 entered + tick
export function code(x, w, h, s) { frame(x, w, h); txt(x, 'VERIFY YOUR NUMBER', w / 2, 190, 32, '#fff', 800); bars(x, 90, 250, w - 180, 2, 34, 14);
  for (let i = 0; i < 6; i++) { const X = 45 + i * 77; rr(x, X, 400, 66, 92, 14, 'rgba(255,255,255,0.12)'); if (s) { x.fillStyle = '#fff'; x.beginPath(); x.arc(X + 33, 446, 11, 0, 7); x.fill(); } }
  if (s) { x.fillStyle = TEAL; x.beginPath(); x.arc(w / 2, 650, 70, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 16; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(w / 2 - 32, 652); x.lineTo(w / 2 - 8, 678); x.lineTo(w / 2 + 34, 624); x.stroke(); txt(x, 'number checked', w / 2, 770, 30, '#fff', 800); } }
// card faces (512×512) — a SAMPLE document: title, blank lines, optional name line (o.name, o.nameCol), diagonal SAMPLE watermark
export function doc(x, w, h, o = {}) { rr(x, 0, 0, w, h, 34, CREAM); x.strokeStyle = 'rgba(90,42,18,0.25)'; x.lineWidth = 5; x.beginPath(); x.roundRect(3, 3, w - 6, h - 6, 32); x.stroke();
  x.save(); x.translate(w / 2, h / 2 + 40); x.rotate(-0.42); x.fillStyle = 'rgba(217,58,43,0.16)'; x.font = '800 104px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SAMPLE', 0, 0); x.restore();
  const L = (o.title || '').split('\n'); L.forEach((s, i) => txt(x, s, w / 2, 74 + i * 58 - (L.length - 1) * 8, 52, '#5A2A12', 800));
  const y0 = L.length > 1 ? 196 : 150;
  if (o.name) { txt(x, 'NAME', 50, y0 + 6, 24, 'rgba(90,42,18,0.6)', 800, 'left'); rr(x, 40, y0 + 28, w - 80, 66, 14, o.nameCol ? o.nameCol + '33' : 'rgba(90,42,18,0.08)'); txt(x, o.name, 60, y0 + 62, 40, o.nameCol || '#5A2A12', 800, 'left'); }
  const yb = o.name ? y0 + 130 : y0 + 10; for (let i = 0; i < (o.name ? 3 : 5); i++) rr(x, 50, yb + i * 46, i % 3 === 2 ? 240 : w - 100, 14, 7, '#D9C3A0');
  if (o.date) { rr(x, 40, h - 104, w - 80, 64, 32, o.date === 'updated' ? TEAL : 'rgba(90,42,18,0.12)'); txt(x, o.date === 'updated' ? '\u2713 details updated' : 'details: old', w / 2, h - 72, 30, o.date === 'updated' ? '#fff' : '#5A2A12', 800); }
  if (o.strike > 0) { x.strokeStyle = RED; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(50, h / 2 + 40); x.lineTo(50 + (w - 100) * o.strike, h / 2 + 40 - 80 * o.strike); x.stroke(); } }
// card face — a photo of the shop front (drawn, generic, no sign text but "MATERIALS")
export function shopPhoto(x, w, h) { rr(x, 0, 0, w, h, 34, '#F4E6D4'); rr(x, 30, 30, w - 60, h - 120, 20, '#9CC3D9'); x.fillStyle = '#E3D2B8'; x.fillRect(30, 300, w - 60, h - 390);
  rr(x, 70, 150, w - 140, 260, 8, '#E9DCC8'); rr(x, 90, 170, w - 180, 54, 6, '#EF4B06'); txt(x, 'MATERIALS', w / 2, 198, 34, '#fff', 800); rr(x, 110, 250, 130, 160, 4, '#5A3A28'); rr(x, 270, 250, 130, 110, 4, '#7FA8C0');
  for (let i = 0; i < 3; i++) rr(x, 300 + i * 30, 380 - i * 12, 26, 30, 3, '#D9D2C6'); txt(x, 'SHOP FRONT \u00B7 PHOTO', w / 2, h - 50, 30, '#5A2A12', 800); }
// card face — a listing card (bigger than a catalogue tile): photo, title, chips (k), price line "₹ —", o.badge leaves a slot
export function listCard(x, w, h, o = {}) { x.fillStyle = 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = o.edge || 'rgba(255,222,190,0.5)'; x.lineWidth = o.edge ? 12 : 6; x.stroke();
  rr(x, 36, 36, w - 72, 220, 22, 'rgba(255,255,255,0.08)'); prod(x, o.prod || 'cement', w / 2, 146, 1.45);
  if (o.tag) { rr(x, 52, 50, 250, 56, 28, o.tagCol || RED); txt(x, o.tag, 177, 79, 26, '#fff', 800); }
  txt(x, o.title || 'cement', 44, 296, 44, '#fff', 800, 'left');
  ['type', 'size', o.unit || 'per bag'].forEach((s, i) => { if (i >= (o.k ?? 3)) return; const X = 40 + i * 146; rr(x, X, 334, 134, 50, 25, i === 2 ? 'rgba(239,75,6,0.9)' : 'rgba(255,255,255,0.16)'); txt(x, s, X + 67, 360, 24, '#fff', 800); });
  if (o.k === undefined || o.k > 0) { txt(x, '\u20B9 \u2014', 44, 430, 46, OR, 800, 'left'); rr(x, 170, 424, 200, 14, 7, BAR); }
  if (!o.noSlot) { x.strokeStyle = o.badge ? 'rgba(31,163,154,0.9)' : 'rgba(255,255,255,0.3)'; x.lineWidth = 6; x.setLineDash(o.badge ? [] : [12, 10]); x.beginPath(); x.arc(w - 82, 82, 34, 0, 7); x.stroke(); x.setLineDash([]); } }
// strip face (1024×320): "included / not included" or a long label
export function incl(x, w, h, k = 2) { x.fillStyle = 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  txt(x, 'PRICE \u20B9 \u2014', 60, 70, 40, OR, 800, 'left'); rr(x, 360, 62, 300, 16, 8, BAR);
  if (k >= 1) { rr(x, 40, 130, 450, 150, 26, 'rgba(31,163,154,0.9)'); txt(x, '\u2713 included', 265, 175, 40, '#fff', 800); bars(x, 90, 215, 350, 2, 30, 12, 'rgba(255,255,255,0.6)'); }
  if (k >= 2) { rr(x, 534, 130, 450, 150, 26, 'rgba(255,255,255,0.12)'); txt(x, 'not included', 759, 175, 40, '#fff', 800); bars(x, 584, 215, 350, 2, 30, 12); } }
export function stripText(x, w, h, kicker, title, col) { x.fillStyle = col || 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  if (kicker) txt(x, kicker.toUpperCase(), w / 2, 90, 40, '#FFB37E', 800); txt(x, title, w / 2, kicker ? 200 : 165, 96, '#fff', 700, 'center', 'Cormorant, Georgia'); }
