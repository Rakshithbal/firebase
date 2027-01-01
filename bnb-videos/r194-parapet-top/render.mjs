// R194 style experiment: same pure renderAt(t) capture as the Blueprint reels, served over a tiny local HTTP server so three.js can load as a module.
// node render.mjs [--stills 1,5,9 --out dir] [--from 0 --to 26]   frames: JPG q92 into $FRAMES (default frames)
import { createRequire } from 'module'; const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
import fs from 'fs'; import path from 'path'; import http from 'http';
const dir = path.dirname(new URL(import.meta.url).pathname), root = path.join(dir, '..');
const T = JSON.parse(fs.readFileSync(path.join(dir, 'timing_michael.json'), 'utf8')); T.total = +(process.env.TOTAL || T.video_total);
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'brand', f)).toString('base64');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8').replace('__TIMING__', JSON.stringify(T)).replace('__MARK__', b64('bnb_mark_white.png')).replace('__LOGO__', b64('bnb_logo_white.png'));
const TY = { '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff' }, name = path.basename(dir);
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === `/${name}/`) { r.writeHead(200, { 'content-type': 'text/html' }); return r.end(html); }
  const f = path.join(root, path.normalize(u)); if (!f.startsWith(path.resolve(root)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(u === '/favicon.ico' ? 204 : 404); return r.end(); } r.writeHead(200, { 'content-type': TY[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const FR = process.env.FRAMES || 'frames', args = process.argv.slice(2); const get = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
const shot = async (t, file) => { const d = await p.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, t); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
try { await p.goto(`http://127.0.0.1:${srv.address().port}/${name}/`); await p.evaluate(() => Promise.race([window.READY, new Promise((_, j) => setTimeout(() => j('model did not load'), 60000))]));
  if (get('--stills')) { const sd = get('--out') || path.join(dir, 'stills'); fs.mkdirSync(sd, { recursive: true }); for (const s of get('--stills').split(',')) await shot(+s, path.join(sd, `t${(+s).toFixed(2).padStart(5, '0')}.jpg`)); }
  else { const fps = T.fps, from = +(get('--from') ?? 0), to = +(get('--to') ?? T.total); fs.mkdirSync(path.join(dir, FR), { recursive: true }); for (let f = Math.round(from * fps); f < Math.round(to * fps); f++) await shot(f / fps, path.join(dir, FR, `f${String(f).padStart(5, '0')}.jpg`)); }
} finally { if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n')); await b.close(); srv.close(); }
