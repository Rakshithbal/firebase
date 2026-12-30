// Needs serve.py running.  node render.mjs --stills 0.3,1.2 --sub 4 --out out/st   |   node render.mjs --from 0 --to 150 --out out/frames
// --sub = exposures blended per frame; 0 = the per-shot count in js/film.js (final quality)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const C = JSON.parse(fs.readFileSync(new URL('./film.config.json', import.meta.url))), T = JSON.parse(fs.readFileSync(new URL('./timing.json', import.meta.url))); const { chromium } = createRequire(C.kit + '/')('playwright-core');
const A = process.argv.slice(2), g = (k, d) => { const i = A.indexOf(k); return i < 0 ? d : A[i + 1]; };
const b = await chromium.launch({ executablePath: C.chrome, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: T.w, height: T.h } }), errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0,400)); });
let ok = false; for (let k = 0; k < 2 && !ok; k++) { errs.length = 0; await p.goto(g('--url', `http://127.0.0.1:${C.port}/film.html`)); await p.waitForFunction(() => window.READY === true, null, { timeout: 100000 }).then(() => { ok = true; }, () => {}); }
if (!ok) { console.error('NOT READY', errs.join('\n')); await b.close(); process.exit(1); }
console.log(JSON.stringify(await p.evaluate(() => STATS()))); const out = g('--out', 'out/st'), sub = +g('--sub', 0); fs.mkdirSync(out, { recursive: true });
const job = g('--stills') ? g('--stills').split(',').map((t) => [+t, `s${(+t).toFixed(2)}.png`]) : Array.from({ length: g('--to') - g('--from', 0) }, (_, i) => [(+g('--from', 0) + i) / T.fps, `f${String(+g('--from', 0) + i).padStart(4, '0')}.png`]);
const dbg = g('--dbg', '').split(',').filter(Boolean); if (dbg.length) { for (const k of dbg) { await p.evaluate((k) => DBG(+k), k); const d = await p.evaluate((t) => { renderAt(t, 1, 'final'); return document.querySelector('canvas').toDataURL('image/png'); }, job[0][0]); fs.writeFileSync(path.join(out, `d${k}.png`), Buffer.from(d.split(',')[1], 'base64')); } await b.close(); process.exit(0); }
const t0 = Date.now(); for (const [t, f] of job) { const d = await p.evaluate(([t, s, v]) => { renderAt(t, s, v); return document.querySelector('canvas').toDataURL('image/png'); }, [t, sub, g('--view', 'mix')]); fs.writeFileSync(path.join(out, f), Buffer.from(d.split(',')[1], 'base64')); }
console.log(`${job.length} frames, ${((Date.now() - t0) / job.length / 1000).toFixed(2)} s/frame`); if (errs.length) console.error('PAGE MESSAGES:\n' + [...new Set(errs)].slice(0, 12).join('\n')); await b.close();
