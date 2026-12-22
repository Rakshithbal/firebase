// Option 2 (three.js) frame capture. Needs an HTTP server on bnb-videos/:  python3 -m http.server 8790 --bind 127.0.0.1
// node render3d.mjs --from 0 --to 20 | --stills 2,9 --out dir
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs'; import path from 'path';
const dir = path.dirname(new URL(import.meta.url).pathname); const PORT = process.env.PORT || 8790;
const args = process.argv.slice(2); const get = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto(`http://127.0.0.1:${PORT}/y01-3d/index.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
const shot = async (t, file) => { const d = await p.evaluate((t) => { renderAt(t); return document.getElementById('c').toDataURL('image/png'); }, t); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
if (get('--stills')) { const sd = path.resolve(dir, get('--out')); fs.mkdirSync(sd, { recursive: true }); for (const s of get('--stills').split(',')) { const t0 = Date.now(); await shot(+s, path.join(sd, `t${(+s).toFixed(2).padStart(5, '0')}.png`)); console.log('frame', s, Date.now() - t0, 'ms'); } }
else { const FR = path.resolve(dir, get('--frames') || 'frames'); fs.mkdirSync(FR, { recursive: true }); const from = +(get('--from') ?? 0), to = +(get('--to') ?? 20);
  for (let f = Math.round(from * 30); f < Math.round(to * 30); f++) await shot(f / 30, path.join(FR, `f${String(f).padStart(5, '0')}.png`)); }
if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n')); await b.close();
