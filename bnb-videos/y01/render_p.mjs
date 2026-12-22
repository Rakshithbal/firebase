// node render.mjs <scene.js> <framesDir> [--from a --to b] [--stills 1,5,9 --out dir]
import { createRequire } from 'module'; const { chromium } = createRequire(process.execPath)('playwright');
import fs from 'fs'; import path from 'path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const [scene, framesDir, ...args] = process.argv.slice(2); const get = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const T = JSON.parse(fs.readFileSync(path.join(dir, 'timing.json'), 'utf8'));
const built = path.join(dir, `_built_${process.pid}.html`);
fs.writeFileSync(built, fs.readFileSync(path.join(dir, process.env.INDEX || 'index.html'), 'utf8').replace('__TIMING__', JSON.stringify(T)).replace('__SCENE__', scene).replace(/src="assets\/([^"]+\.png)"/g, (m, f) => `src="data:image/png;base64,${fs.readFileSync(path.join(dir, 'assets', f)).toString('base64')}"`));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('file://' + built);
await p.evaluate(async () => { await document.fonts.load('700 40px Cormorant'); await document.fonts.load('600 40px Caveat'); await document.fonts.ready;
  await Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => (i.onload = r)))); });
const shot = async (t, file) => { const d = await p.evaluate((t) => { renderAt(t); return document.getElementById('c').toDataURL('image/png'); }, t);
  fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
if (get('--stills')) { const sd = get('--out'); fs.mkdirSync(sd, { recursive: true });
  for (const s of get('--stills').split(',')) await shot(+s, path.join(sd, `t${String(s).padStart(5, '0')}.png`)); }
else { const fps = T.fps, from = +(get('--from') ?? 0), to = +(get('--to') ?? T.total); fs.mkdirSync(framesDir, { recursive: true });
  for (let f = Math.round(from * fps); f < Math.round(to * fps); f++) await shot(f / fps, path.join(framesDir, `f${String(f).padStart(5, '0')}.png`)); }
if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n'));
await b.close(); fs.unlinkSync(built);
