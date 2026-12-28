// Kit renderer. Serve bnb-videos/ (cloud) or the kit folder (PC) over HTTP, then:
//   node render.mjs <url> --stills 0,1,2 --out dir      (stills: renderAt(n))
//   node render.mjs <url> --from 0 --to 20 --frames dir  (video frames: renderAt(t))
// GPU=1 uses the local Chrome + GPU (PC); otherwise bundled Chromium with SwiftShader (cloud).
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const req = createRequire(process.env.PW_ROOT || '/opt/node22/lib/node_modules/'); let chromium;
try { ({ chromium } = req('playwright')); } catch { ({ chromium } = await import('playwright-core')); }
const [url, ...args] = process.argv.slice(2); const get = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const gpu = process.env.GPU === '1'; const JPG = process.env.JPG === '1';   // JPG=1: q96 JPEG frames (≈5× smaller than PNG) for long renders on a tight disk
const b = await chromium.launch(gpu ? { executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', ...(process.env.HIGH_GPU === '1' ? ['--force_high_performance_gpu'] : [])] }
  : { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) errs.push(m.text()); });
await p.goto(url); await p.waitForFunction(() => window.READY === true, null, { timeout: 180000 }); console.log('GPU:', await p.evaluate(() => window.GPU));
const shot = async (t, file) => { const d = await p.evaluate(([t, jpg]) => { renderAt(t); return document.getElementById('c').toDataURL(jpg ? 'image/jpeg' : 'image/png', jpg ? 0.96 : undefined); }, [t, JPG]); fs.writeFileSync(file, Buffer.from(d.split(',')[1], 'base64')); };
const t0 = Date.now(); let n = 0;
if (get('--stills')) { const sd = get('--out'); fs.mkdirSync(sd, { recursive: true }); for (const s of get('--stills').split(',')) { await shot(+s, path.join(sd, `s${String(s).padStart(6, '0')}.png`)); n++; } }
else { const FR = get('--frames') || 'frames'; fs.mkdirSync(FR, { recursive: true }); const from = +(get('--from') ?? 0), to = +get('--to');
  for (let f = Math.round(from * 30); f < Math.round(to * 30); f++) { await shot(f / 30, path.join(FR, `f${String(f).padStart(5, '0')}.${JPG ? 'jpg' : 'png'}`)); n++; } }
console.log(`${n} frames, ${((Date.now() - t0) / n / 1000).toFixed(2)} s/frame`); if (errs.length) console.error('PAGE ERRORS:\n' + errs.join('\n')); await b.close();
