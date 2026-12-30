// draws the same moment twice, once in each view, for register.py
// Needs serve.py running.  node render.mjs --stills 0.3,1.2 --sub 4 --out out/st   |   node render.mjs --from 0 --to 150 --out out/frames
// --sub = exposures blended per frame; 0 = the per-shot count in js/film.js (final quality)
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const C = JSON.parse(fs.readFileSync(new URL('./film.config.json', import.meta.url))), T = JSON.parse(fs.readFileSync(new URL('./timing.json', import.meta.url))); const { chromium } = createRequire(C.kit + '/')('playwright-core');
const A = process.argv.slice(2), g = (k, d) => { const i = A.indexOf(k); return i < 0 ? d : A[i + 1]; };
const b = await chromium.launch({ executablePath: C.chrome, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--force_high_performance_gpu'] });
const p = await b.newPage({ viewport: { width: T.w, height: T.h } }), errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errs.push(m.text()); });
let ok = false; for (let k = 0; k < 2 && !ok; k++) { errs.length = 0; await p.goto(g('--url', `http://127.0.0.1:${C.port}/film.html`)); await p.waitForFunction(() => window.READY === true, null, { timeout: 100000 }).then(() => { ok = true; }, () => {}); }
if (!ok) { console.error('NOT READY', errs.join('\n')); await b.close(); process.exit(1); }
console.log(JSON.stringify(await p.evaluate(() => STATS()))); const out = g('--out', 'out/st'), sub = +g('--sub', 0); fs.mkdirSync(out, { recursive: true });
for (const t of [T.sw.in, T.sw.out].filter(Boolean).map((q) => (q[0] + q[1]) / 2)) for (const f of [0,1]) { const d = await p.evaluate(([t,f]) => { renderAt(t, 8, f); return document.querySelector("canvas").toDataURL("image/png"); }, [t,f]); fs.writeFileSync(`out/reg_${t.toFixed(2)}_${f}.png`, Buffer.from(d.split(",")[1],"base64")); } await b.close();
