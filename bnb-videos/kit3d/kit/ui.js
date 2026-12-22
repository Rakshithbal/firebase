// BNB 3D kit · 2D overlay drawn on top of the 3D frame: captions, frosted cards, tags, room labels, chapter cards,
// counters, checklists, BNB mark, end card, grain and vignette. All sizes are for a 1920x1080 canvas.
import { BRAND } from './core.js';

export const U = {
  clamp: (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  prog: (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))),
  easeOut: (x) => 1 - Math.pow(1 - x, 3),
  easeInOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  backOut: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  bump: (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2)),
  lerp: (a, b, x) => a + (b - a) * x,
  norm: (s) => s.toLowerCase().replace(/[^a-z0-9']/g, ''),
  win: (t, a, b, f = 0.3) => Math.max(0, Math.min(1, (t - a) / f)) * (1 - Math.max(0, Math.min(1, (t - (b - f)) / f))),
};

export function createOverlay(canvas, { lang = 'en' } = {}) {
  const ctx = canvas.getContext('2d'); const W = canvas.width, Hh = canvas.height;
  const snap = document.createElement('canvas'); snap.width = W / 2; snap.height = Hh / 2; const sx = snap.getContext('2d');
  const grain = document.createElement('canvas'); grain.width = grain.height = 512; { const g = grain.getContext('2d'), id = g.createImageData(512, 512); let r = 11;
    for (let i = 0; i < id.data.length; i += 4) { r = (r * 16807) % 2147483647; id.data[i] = id.data[i + 1] = id.data[i + 2] = r % 256; id.data[i + 3] = 20; } g.putImageData(id, 0, 0); }
  const O = { ctx };

  O.text = (s, x, y, size, color = BRAND.ink, weight = 700, align = 'center', alpha = 1, font = 'Inter', spacing = 0) => {
    if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.font = `${weight} ${size}px "${font}"`; if (spacing) ctx.letterSpacing = spacing + 'px';
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
  O.tag = (s, x, y, size, fg, bg, alpha = 1, scale = 1) => { if (alpha <= 0 || scale <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = `800 ${size}px "Inter"`; const w = ctx.measureText(s).width + size * 1.2, h = size * 1.7; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 2); ctx.restore(); };

  // base frame: 3D image + vignette; call first every frame
  O.base = (img) => { ctx.drawImage(img, 0, 0, W, Hh); const vg = ctx.createRadialGradient(W / 2, Hh * 0.48, Hh * 0.48, W / 2, Hh / 2, Hh * 1.1);
    vg.addColorStop(0, 'rgba(60,40,15,0)'); vg.addColorStop(1, 'rgba(60,40,15,0.22)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, Hh);
    sx.filter = 'blur(10px)'; sx.drawImage(canvas, 0, 0, W / 2, Hh / 2); sx.filter = 'none'; };
  // frosted card with accent bar, serif title + small caps subtitle
  O.card = (x, y, title, sub, a, col = BRAND.orange, w = 560) => { if (a <= 0) return; const e = U.easeOut(U.clamp(a)), X = x - (1 - e) * 40, h = sub ? 128 : 88;
    ctx.save(); ctx.globalAlpha = U.clamp(a * 1.5); ctx.translate(X, y); ctx.shadowColor = 'rgba(60,40,20,0.14)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
    ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.fillStyle = 'rgba(255,255,255,0.01)'; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.clip(); ctx.drawImage(snap, -X, -y, W, Hh); ctx.restore(); ctx.fillStyle = 'rgba(255,252,246,0.66)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(28, sub ? 30 : 28, 4, sub ? 68 : 32, 2); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = U.clamp(a * 1.5); ctx.translate(X, y); O.text(title, 50, sub ? 50 : 44, 42, BRAND.ink, 700, 'left', 1, 'Cormorant');
    if (sub) O.text(sub.toUpperCase(), 52, 94, 19, BRAND.soft, 600, 'left', 1, 'Inter', 2.5); ctx.restore(); };
  // room / object label with a thin leader line from a 3D point (screen coords) up to the label
  O.label = (base, top, s, a, color = BRAND.ink) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(43,42,40,0.6)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(top[0], top[1] + 14); ctx.stroke(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(base[0], base[1], 3.5, 0, 7); ctx.fill();
    ctx.shadowColor = 'rgba(255,250,240,0.95)'; ctx.shadowBlur = 14; O.text(s, top[0], top[1], 44, color, 700, 'center', 1, 'Cormorant'); ctx.restore(); };
  // full-screen chapter card over a blurred frame
  O.chapter = (n, title, kicker, a) => { if (a <= 0) return; const e = U.easeOut(a); ctx.save(); ctx.globalAlpha = a; ctx.drawImage(snap, 0, 0, W, Hh); ctx.fillStyle = 'rgba(243,237,226,0.78)'; ctx.fillRect(0, 0, W, Hh); ctx.restore();
    O.text(String(n).padStart(2, '0'), W / 2, 430 - (1 - e) * 20, 150, BRAND.orange, 700, 'center', a, 'Cormorant'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = BRAND.ink; ctx.fillRect(W / 2 - 60 * e, 525, 120 * e, 2); ctx.restore();
    O.text(title, W / 2, 610 + (1 - e) * 20, 96, BRAND.ink, 700, 'center', a, 'Cormorant'); if (kicker) O.text(kicker.toUpperCase(), W / 2, 700, 20, BRAND.soft, 600, 'center', a, 'Inter', 6); };
  // numbered list (mistakes, steps); items [{t, s}] — the latest is active
  O.counter = (items, t, x = 130, y0 = 300, gap = 96, alpha = 1) => items.forEach((it, i) => { const a = U.prog(t, it.t, it.t + 0.3) * alpha; if (a <= 0) return; const active = i === items.length - 1 || t < items[i + 1].t;
    const y = y0 + i * gap; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = active ? BRAND.orange : 'rgba(43,42,40,0.18)'; ctx.beginPath(); ctx.arc(x + 20, y, 28, 0, 7); ctx.fill(); ctx.restore();
    O.text(String(i + 1), x + 20, y + 1, 30, '#fff', 800, 'center', a); O.text(it.s, x + 70, y, 46, active ? BRAND.ink : BRAND.soft, 700, 'left', a, 'Cormorant'); });
  // checklist with ticks
  O.checklist = (items, t, x, y0, gap = 70, alpha = 1) => items.forEach((it, i) => { const a = U.prog(t, it.t - 0.3, it.t) * alpha; if (a <= 0) return; const y = y0 + i * gap;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = BRAND.ink; ctx.lineWidth = 2.5; ctx.strokeRect(x, y - 20, 40, 40); const k = U.easeOut(U.prog(t, it.t, it.t + 0.3));
    if (k > 0) { ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 6, y); ctx.lineTo(x + 6 + 12 * Math.min(1, k * 2), y + 14 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(x + 18 + 20 * (k - 0.5) * 2, y + 14 - 40 * (k - 0.5) * 2); ctx.stroke(); }
    ctx.restore(); O.text(it.s, x + 64, y, 42, BRAND.ink, 700, 'left', a, 'Cormorant'); });
  // big headline (serif) with optional kicker
  O.headline = (kicker, title, x, y, a, align = 'left') => { if (kicker) O.text(kicker, x, y - 64, 44, BRAND.soft, 700, align, a); O.text(title, x, y, 86, BRAND.ink, 700, align, a, 'Cormorant'); };
  // centred number card (600 sq ft style)
  O.bigNumber = (p, value, unit, a, land = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(p[0], p[1]); ctx.scale(1 + land * 0.1, 1 + land * 0.1);
    ctx.fillStyle = 'rgba(255,252,246,0.92)'; ctx.shadowColor = 'rgba(60,40,20,0.22)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; ctx.beginPath(); ctx.roundRect(-170, -95, 340, 190, 28); ctx.fill(); ctx.shadowColor = 'transparent';
    O.text(String(value), 0, -26, 116, BRAND.orange, 700, 'center', 1, 'Cormorant'); O.text(unit, 0, 66, 28, BRAND.soft, 700, 'center', 1, 'Inter', 6); ctx.restore(); };
  // compare panel (A vs B), each side: {title, lines[]}
  O.compare = (A, Bs, a, y = 300) => { if (a <= 0) return; [A, Bs].forEach((S, i) => { const x = i ? 1010 : 170; O.card(x, y, S.title, S.sub, a, i ? BRAND.ink : BRAND.orange, 740);
    (S.lines || []).forEach((l, k) => O.text('· ' + l, x + 50, y + 180 + k * 56, 34, BRAND.ink, 600, 'left', a)); }); };
  // captions: sentence split into ≤ 7-word chunks, current word bright, key words orange
  O.captions = (T, t, keys = new Set()) => { const l = T.lines.find((l) => t >= l.start - 0.15 && t <= l.end + 0.25); if (!l) return;
    const ch = []; let cur = []; l.words.forEach((w, i) => { cur.push(w); const n = l.words.length - i - 1; if ((cur.length >= 7 && n > 2) || (/[,:;]$/.test(w.w) && cur.length >= 4 && n > 2)) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
    let k = ch.findIndex((c) => t < c[c.length - 1].e + 0.05); if (k < 0) k = ch.length - 1; const words = ch[k], a = U.prog(t, l.start - 0.15, l.start + 0.05) * (1 - U.prog(t, l.end + 0.1, l.end + 0.25)), size = 38, y = 1008;
    ctx.save(); ctx.font = `700 ${size}px "${lang === 'hi' ? 'NotoDeva' : 'Inter'}"`; const sp = size * 0.28, ws = words.map((w) => ctx.measureText(w.w).width), tot = ws.reduce((s, x) => s + x, 0) + sp * (ws.length - 1);
    ctx.globalAlpha = a; ctx.fillStyle = 'rgba(32,30,27,0.62)'; ctx.beginPath(); ctx.roundRect(W / 2 - tot / 2 - 30, y - size * 0.85, tot + 60, size * 1.7, 999); ctx.fill(); let x = W / 2 - tot / 2; ctx.textBaseline = 'middle';
    words.forEach((w, i) => { const on = t >= w.s - 0.04, key = keys.has(U.norm(w.w)), pop = U.bump(t, w.s + 0.05, 0.09); ctx.fillStyle = on ? (key ? BRAND.orange : '#fff') : 'rgba(255,255,255,0.55)';
      ctx.save(); ctx.translate(x + ws[i] / 2, y - pop * 6); ctx.scale(1 + pop * 0.06, 1 + pop * 0.06); ctx.fillText(w.w, -ws[i] / 2, 0); ctx.restore(); x += ws[i] + sp; }); ctx.restore(); };
  O.note = (s, a, color = BRAND.soft) => O.text(s, 60, 74, 24, color, 600, 'left', a);
  O.mark = (img, a = 1) => { if (a <= 0 || !img || !img.complete) return; const h = 64, w = h * img.naturalWidth / img.naturalHeight; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, W - 56 - w, 44, w, h); ctx.restore(); };
  O.endCard = (img, t, start, bg = '#F3EDE2') => { const a = U.prog(t, start - 0.25, start + 0.2); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hh); ctx.restore();
    const s = U.backOut(U.prog(t, start, start + 0.5)); if (s > 0 && img && img.complete) { const h = 300 * s, w = h * img.naturalWidth / img.naturalHeight; ctx.save(); ctx.globalAlpha = a; ctx.drawImage(img, W / 2 - w / 2, 470 - h / 2, w, h); ctx.restore(); }
    O.text('buynbuild.in', W / 2, 700, 40, BRAND.soft, 600, 'center', U.prog(t, start + 0.45, start + 0.8), 'Inter', 4); };
  O.grain = (t) => { const f = Math.floor(t * 30); ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.5; ctx.translate(-((f * 137) % 512), -((f * 241) % 512)); ctx.fillStyle = ctx.createPattern(grain, 'repeat'); ctx.fillRect(0, 0, W + 512, Hh + 512); ctx.restore(); };
  return O;
}

// timing helpers: T = timing.json {lines:[{id,start,end,words:[{w,s,e}]}], endcard, total}
export function timeline(T) { const Ls = {}; T.lines.forEach((l) => (Ls[l.id] = l));
  return { Ls, start: (id) => Ls[id].start, end: (id) => Ls[id].end,
    word: (id, w, nth = 0) => { const ws = Ls[id].words.filter((x) => U.norm(x.w) === w); return ws.length ? ws[Math.min(nth, ws.length - 1)].s : Ls[id].start; },
    wordEnd: (id, w) => { const x = Ls[id].words.find((x) => U.norm(x.w) === w); return x ? x.e : Ls[id].end; } }; }
