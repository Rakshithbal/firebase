// serve.py must be running.  node render.mjs P1 --stills 1,3 | node render.mjs P1 X14 ... | node render.mjs W7 --part 0,11.8 (seconds, joined later)    (writes out/<code>.mp4 without sound and out/<code>.json)
import fs from 'fs'; import {spawn} from 'child_process'; import {createRequire} from 'module';
const C=JSON.parse(fs.readFileSync(new URL('./kit.json',import.meta.url))); const {chromium}=createRequire(C.kit+'/')('playwright-core');
const A=process.argv.slice(2), si=A.indexOf('--stills'), st=si<0?null:A[si+1].split(',').map(Number), pi=A.indexOf('--part'), part=pi<0?null:A[pi+1].split(',').map(Number), codes=A.filter((a,i)=>!a.startsWith('--')&&!(si>=0&&i===si+1)&&!(pi>=0&&i===pi+1));
const b=await chromium.launch({executablePath:C.chrome,args:['--enable-gpu','--ignore-gpu-blocklist','--use-angle=d3d11','--force_high_performance_gpu']});
fs.mkdirSync('out/stills',{recursive:true});
for(const code of codes){const p=await b.newPage({viewport:{width:1080,height:1920}}),errs=new Set();p.on('pageerror',e=>errs.add(String(e)));p.on('console',m=>{if(m.type()==='error')errs.add(m.text())});
 try{await p.goto(`http://127.0.0.1:${C.port}/kit.html`);await p.waitForFunction(()=>window.READY,null,{timeout:20000});
 const info=await p.evaluate(c=>LOAD(c),code);fs.writeFileSync(`out/${code}.json`,JSON.stringify(info));const t0=Date.now();
 const shot=async t=>Buffer.from((await p.evaluate(t=>FRAME(t),t)).split(',')[1],'base64');
 if(st){for(const t of st)fs.writeFileSync(`out/stills/${code}_${t.toFixed(2)}.jpg`,await shot(t));console.log(code,'stills',((Date.now()-t0)/st.length/1000).toFixed(2),'s each')}
 else{const f0=part?Math.round(part[0]*30):0,n=Math.min(Math.round(info.dur*30),part?Math.round(part[1]*30):1e9),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','15','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',part?`out/${code}_part${f0}.mp4`:`out/${code}_silent.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=f0;i<n;i++){const d=await shot(i/30);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(code,n,'frames',((Date.now()-t0)/1000).toFixed(0),'s')}
 }catch(e){console.log(code,'FAILED',String(e).slice(0,300))} if(errs.size)console.log(code,[...errs].filter(e=>!/404/.test(e)).slice(0,5).join('\n'));await p.close()}
await b.close();
