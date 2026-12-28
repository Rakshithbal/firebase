// node render_page.mjs <scene_dir> [--stills 0.1,2 --out dir] [--frames dir]
// Generic renderer for engine scene pages: inlines timing.json + white BNB mark/logo, waits for window.READY/ready, calls window.renderAt(t).
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs'; import path from 'path';
const dir = path.resolve(process.argv[2]); const args = process.argv.slice(3); const get = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const T = JSON.parse(fs.readFileSync(path.join(dir, 'timing.json'), 'utf8'));
const brandDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'brand');
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(brandDir, f)).toString('base64');
const built = path.join(dir, `_built_${process.pid}.html`);
fs.writeFileSync(built, fs.readFileSync(path.join(dir, 'index.html'), 'utf8').replace('__TIMING__', JSON.stringify(T)).replace('__MARK__', b64(process.env.MARK || 'bnb_mark_white.png')).replace('__LOGO__', b64(process.env.LOGO || 'bnb_logo_white.png')));
const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
try {
  await p.goto('file://' + built); await p.evaluate(async () => { await document.fonts.ready; await (window.READY || window.ready); });
  const shot = async (t, file) => { const d = await p.evaluate(t => { window.renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', .92); }, t); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
  if (get('--stills')) { const sd = get('--out'); fs.mkdirSync(sd, { recursive: true }); for (const s of get('--stills').split(',')) await shot(+s, path.join(sd, `t${(+s).toFixed(2).padStart(5, '0')}.jpg`)); }
  else { const fd = path.join(dir, get('--frames') || 'frames'); fs.mkdirSync(fd, { recursive: true }); for (let f = 0; f < Math.round(T.total * 30); f++) await shot(f / 30, path.join(fd, `f${String(f).padStart(5, '0')}.jpg`)); }
} finally { if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n')); await br.close(); fs.unlinkSync(built); }
