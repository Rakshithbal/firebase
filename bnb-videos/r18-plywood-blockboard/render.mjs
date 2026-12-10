// R18 frame capture.  Needs an HTTP server on the bnb-videos root (three.js ES modules):
//   python3 -m http.server 8788 --bind 127.0.0.1   (run from bnb-videos/)
// node render.mjs --from 0 --to 36.0            -> frames/f00000.jpg ...
// node render.mjs --stills 1,5,9 --out stills    -> stills/t01.00.jpg ...
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs'; import path from 'path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const T = JSON.parse(fs.readFileSync(path.join(dir, 'timing_michael.json'), 'utf8'));
const PORT = process.env.PORT || 8788, FR = path.join(dir, process.env.FRAMES || 'frames');
const args = process.argv.slice(2); const get = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
let code = 0;
try {
  await p.goto(`http://127.0.0.1:${PORT}/r18-plywood-blockboard/index.html`);
  await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const shot = async (t, file) => { const d = await p.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t);
    fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
  if (get('--stills')) { const sd = path.resolve(dir, get('--out') || 'stills'); fs.mkdirSync(sd, { recursive: true });
    for (const s of get('--stills').split(',')) await shot(+s, path.join(sd, `t${(+s).toFixed(2).padStart(5, '0')}.jpg`)); }
  else { const fps = T.fps, from = +(get('--from') ?? 0), to = +(get('--to') ?? (T.video_total ?? T.total)); fs.mkdirSync(FR, { recursive: true });
    for (let f = Math.round(from * fps); f < Math.round(to * fps); f++) await shot(f / fps, path.join(FR, `f${String(f).padStart(5, '0')}.jpg`)); }
} catch (e) { console.error(e); code = 1; }
finally {
  if (errs.length) { console.error('PAGE ERRORS:\n' + errs.join('\n')); code = 1; }
  await b.close();
}
process.exit(code);
