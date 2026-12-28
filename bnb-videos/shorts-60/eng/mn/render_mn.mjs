// node render_mn.mjs <lang_ID dir name> [--stills a,b --out dir]  (needs: python3 -m http.server 8792 from bnb-videos/)
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs'; import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname); const name = process.argv[2]; const dir = path.join(here, name);
const T = JSON.parse(fs.readFileSync(path.join(dir, 'timing.json'), 'utf8')); const args = process.argv.slice(3); const get = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
try { await p.goto(`http://127.0.0.1:${process.env.PORT || 8792}/shorts-60/eng/mn/${name}/index.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  await p.evaluate(async () => { await document.fonts.ready; });
  const shot = async (t, file) => { const d = await p.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', .93); }, t); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
  if (get('--stills')) { const sd = get('--out'); fs.mkdirSync(sd, { recursive: true }); for (const s of get('--stills').split(',')) await shot(+s, path.join(sd, `t${(+s).toFixed(2).padStart(5, '0')}.jpg`)); }
  else { const fd = path.join(dir, 'frames'); fs.mkdirSync(fd, { recursive: true }); const f0 = +(get('--f0') ?? 0), f1 = +(get('--f1') ?? Math.round(T.total * 30)); for (let f = f0; f < f1; f++) await shot(f / 30, path.join(fd, `f${String(f).padStart(5, '0')}.jpg`)); }
} finally { if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n')); await b.close(); }
