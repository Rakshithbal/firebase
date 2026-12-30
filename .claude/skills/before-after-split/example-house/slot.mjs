// node slot.mjs <command...>  waits until fewer than two headless Chrome renders run on this computer, then runs the command. Looks every 0.5 s.
import { execFile, spawn } from 'child_process'; import { promisify } from 'util'; const x = promisify(execFile);
const q = `(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | ? { $_.CommandLine -match '--headless' -and $_.CommandLine -notmatch '--type=' } | measure).Count`;
const n = async () => +(await x('powershell', ['-NoProfile', '-c', q])).stdout.trim(), nap = (s) => new Promise((r) => setTimeout(r, s * 1000)); let w = Date.now();
for (;;) { if (await n() < 2) { await nap(Math.random() * 0.6); if (await n() < 2) break; } await nap(0.5); }
console.log('slot after', Math.round((Date.now() - w) / 1000), 's'); const [c, ...a] = process.argv.slice(2); spawn(c, a, { stdio: 'inherit' }).on('exit', (e) => process.exit(e ?? 1));
