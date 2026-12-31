// Y14 generic phone-screen + card-face painters (canvas 2D, warm constants; the navy palette remaps them). No real app look, no logos, no icons
// from any platform: plain rounded blocks, a drawn house thumbnail, blank text bars.
const BG = '#1E1A18', PANEL = 'rgba(74,32,12,0.94)', CREAM = '#F4E6D4', SAND = '#E8C9A0', BAR = 'rgba(255,255,255,0.22)', OR = '#EF4B06', TEAL = '#1FA39A', RED = '#D93A2B';
export function houseThumb(x, cx, cy, s = 1, bg = '#F6D3AE') { x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = bg; x.fillRect(-90, -60, 180, 120); x.fillStyle = '#D9A274'; x.fillRect(-90, 25, 180, 35);
  x.fillStyle = CREAM; x.fillRect(-45, -22, 90, 60); x.fillStyle = '#B5714A'; x.fillRect(-52, -30, 104, 10); x.fillStyle = '#7A4A2C'; x.fillRect(-10, 6, 20, 32); x.fillStyle = '#F3C68C'; x.fillRect(-36, -6, 18, 16); x.fillRect(18, -6, 18, 16); x.restore(); }
function bars(x, X, Y, w, n, gap = 30, lw = 12) { x.fillStyle = BAR; for (let i = 0; i < n; i++) { x.beginPath(); x.roundRect(X, Y + i * gap, i === n - 1 ? w * 0.6 : w, lw, lw / 2); x.fill(); } }
export function frame(x, w, h) { x.fillStyle = BG; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.12)'; x.beginPath(); x.roundRect(w / 2 - 60, 22, 120, 16, 8); x.fill(); }
// home: one big post of the house + caption bars
export function home(x, w, h) { frame(x, w, h); x.fillStyle = PANEL; x.beginPath(); x.roundRect(30, 90, w - 60, 560, 26); x.fill(); houseThumb(x, w / 2, 330, 2.3); bars(x, 60, 700, w - 120, 4); }
// profile: built in steps k = 0..4 (avatar+name, bio, contact button, highlights)
export function profile(x, w, h, k, labels = ['listings', 'questions', 'how I work']) { frame(x, w, h);
  if (k > 0) { x.fillStyle = SAND; x.beginPath(); x.arc(110, 170, 62, 0, 7); x.fill(); houseThumb(x, 110, 170, 0.5, SAND); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.roundRect(200, 135, 250, 26, 13); x.fill(); x.fillStyle = BAR; x.beginPath(); x.roundRect(200, 180, 170, 18, 9); x.fill(); }
  if (k > 1) { x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.roundRect(50, 270, w - 100, 20, 10); x.fill(); x.fillStyle = BAR; x.beginPath(); x.roundRect(50, 305, (w - 100) * 0.7, 18, 9); x.fill(); }
  if (k > 2) { x.fillStyle = OR; x.beginPath(); x.roundRect(50, 360, w - 100, 74, 37); x.fill(); x.fillStyle = '#fff'; x.font = '800 34px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CONTACT', w / 2, 398); }
  if (k > 3) labels.forEach((s, i) => { const cx = 110 + i * 160; x.strokeStyle = 'rgba(255,255,255,0.7)'; x.lineWidth = 5; x.beginPath(); x.arc(cx, 540, 52, 0, 7); x.stroke(); x.fillStyle = 'rgba(255,255,255,0.14)'; x.beginPath(); x.arc(cx, 540, 44, 0, 7); x.fill();
    x.fillStyle = '#fff'; x.font = '700 24px Inter, Arial'; x.textAlign = 'center'; x.fillText(s, cx, 625); });
  x.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 6; i++) { x.fillRect(40 + (i % 3) * 157, 690 + Math.floor(i / 3) * 157, 147, 147); } }
// grid: 3×3, first n tiles show generic thumbnails
export function grid(x, w, h, n) { frame(x, w, h); x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.roundRect(40, 80, 260, 26, 13); x.fill();
  for (let i = 0; i < 9; i++) { const X = 30 + (i % 3) * 163, Y = 150 + Math.floor(i / 3) * 163; x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(X, Y, 153, 153); if (i >= n) continue;
    if (i % 3 === 0) { houseThumb(x, X + 76, Y + 76, 0.8); x.fillStyle = 'rgba(255,255,255,0.9)'; x.beginPath(); x.moveTo(X + 66, Y + 60); x.lineTo(X + 94, Y + 76); x.lineTo(X + 66, Y + 92); x.fill(); }
    else if (i % 3 === 1) { x.fillStyle = CREAM; x.fillRect(X, Y, 153, 153); x.strokeStyle = TEAL; x.lineWidth = 7; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(X + 22, Y + 40 + k * 36); x.lineTo(X + 32, Y + 50 + k * 36); x.lineTo(X + 48, Y + 30 + k * 36); x.stroke(); x.fillStyle = '#B9AA98'; x.fillRect(X + 60, Y + 36 + k * 36, 72, 10); } }
    else { x.fillStyle = '#E8D3B0'; x.fillRect(X, Y, 153, 153); x.fillStyle = '#B9A48C'; x.fillRect(X, Y + 66, 153, 18); x.fillRect(X + 66, Y, 18, 153); x.fillStyle = OR; x.beginPath(); x.arc(X + 110, Y + 40, 12, 0, 7); x.fill(); } } }
// chat: s = 0 none, 1 incoming, 2 incoming + reply, 3 + questions
export function chat(x, w, h, s, ignored = 0) { frame(x, w, h); x.fillStyle = 'rgba(255,255,255,0.1)'; x.fillRect(0, 60, w, 80); x.fillStyle = SAND; x.beginPath(); x.arc(80, 100, 26, 0, 7); x.fill(); x.fillStyle = BAR; x.beginPath(); x.roundRect(125, 90, 160, 20, 10); x.fill();
  const bub = (X, Y, wd, ht, col) => { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, wd, ht, 26); x.fill(); };
  if (s >= 1) { bub(30, 190, 360, 110, 'rgba(255,255,255,0.16)'); bars(x, 54, 216, 300, 2, 32, 14); }
  if (ignored > 0) { x.globalAlpha = ignored; x.fillStyle = RED; x.font = '800 26px Inter, Arial'; x.textAlign = 'left'; x.fillText('SEEN  \u00B7  NO REPLY', 40, 330); x.globalAlpha = 1; }
  if (s >= 2) { bub(w - 400, 360, 370, 110, TEAL); x.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 2; i++) { x.beginPath(); x.roundRect(w - 376, 386 + i * 32, i ? 200 : 320, 14, 7); x.fill(); } }
  if (s >= 3) ['budget?', 'area?', 'timing?'].forEach((q, i) => { bub(w - 260, 500 + i * 96, 230, 76, 'rgba(255,255,255,0.14)'); x.fillStyle = '#fff'; x.font = '700 30px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(q, w - 145, 540 + i * 96); }); }
// card faces (512×512)
export function face(x, w, h, { kicker = '', title = '', sub = '', accent = OR, kind = 'text', strike = 0 }) {
  x.fillStyle = 'rgba(74,32,12,1)'; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill(); x.strokeStyle = 'rgba(255,222,190,0.5)'; x.lineWidth = 6; x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle';
  if (kind === 'walk') { houseThumb(x, w / 2, 210, 2.0); x.fillStyle = 'rgba(255,255,255,0.92)'; x.beginPath(); x.moveTo(w / 2 - 30, 170); x.lineTo(w / 2 + 40, 210); x.lineTo(w / 2 - 30, 250); x.fill(); }
  if (kind === 'check') { x.fillStyle = CREAM; x.beginPath(); x.roundRect(90, 80, w - 180, 260, 18); x.fill(); x.strokeStyle = TEAL; x.lineWidth = 12; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(130, 140 + k * 70); x.lineTo(150, 160 + k * 70); x.lineTo(180, 120 + k * 70); x.stroke(); x.fillStyle = '#B9AA98'; x.fillRect(205, 132 + k * 70, 170, 18); } }
  if (kind === 'map') { x.fillStyle = '#E8D3B0'; x.beginPath(); x.roundRect(70, 70, w - 140, 280, 18); x.fill(); x.fillStyle = '#B9A48C'; x.fillRect(70, 190, w - 140, 30); x.fillRect(240, 70, 30, 280); x.fillStyle = OR; x.beginPath(); x.arc(340, 130, 20, 0, 7); x.fill(); x.fillStyle = '#7A4A2C'; x.fillRect(110, 110, 70, 50); x.fillRect(300, 250, 90, 60); }
  if (kind === 'cal') { x.fillStyle = CREAM; x.beginPath(); x.roundRect(70, 60, w - 140, 300, 18); x.fill(); x.fillStyle = 'rgba(74,32,12,1)'; x.fillRect(70, 60, w - 140, 60);
    for (let i = 0; i < 3; i++) { x.fillStyle = i === accent ? OR : '#D9CDBE'; x.beginPath(); x.roundRect(100 + i * 110, 170, 90, 150, 14); x.fill(); } }
  if (kind === 'text') { if (kicker) { x.fillStyle = '#FFB37E'; x.font = '800 40px Inter, Arial'; x.letterSpacing = '4px'; x.fillText(kicker.toUpperCase(), w / 2, 110); x.letterSpacing = '0px'; }
    x.fillStyle = '#fff'; x.font = '700 96px Cormorant, Georgia'; const L = title.split('\n'); L.forEach((s, i) => x.fillText(s, w / 2, (kicker ? 250 : 220) + i * 100 - (L.length - 1) * 50)); }
  if (sub) { x.fillStyle = typeof accent === 'string' ? accent : OR; x.beginPath(); x.roundRect(60, h - 130, w - 120, 76, 38); x.fill(); x.fillStyle = '#fff'; x.font = '800 36px Inter, Arial'; x.fillText(sub, w / 2, h - 91); }
  if (strike > 0) { x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(50, h / 2 + 30); x.lineTo(50 + (w - 100) * strike, h / 2 - 30 * (2 * strike - 1)); x.stroke(); }
}
