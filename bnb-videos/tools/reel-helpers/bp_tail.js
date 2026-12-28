// ---------- background, chrome, captions, brand ----------
const GR = (()=>{ const out=[]; const r=rng(99); for(let k=0;k<6;k++){ const c=document.createElement('canvas'); c.width=540; c.height=960; const g=c.getContext('2d'); const im=g.createImageData(540,960);
  for(let i=0;i<im.data.length;i+=4){ const v=128+(r()-0.5)*90; im.data[i]=im.data[i+1]=im.data[i+2]=v; im.data[i+3]=255; } g.putImageData(im,0,0); out.push(c);} return out; })();
function bg(t){
  ctx.fillStyle=C.ground; ctx.fillRect(0,0,1080,1920);
  const lift=ctx.createRadialGradient(540,905,80,540,905,760); lift.addColorStop(0,'rgba(30,70,120,0.35)'); lift.addColorStop(1,'rgba(30,70,120,0)'); ctx.fillStyle=lift; ctx.fillRect(0,0,1080,1920);
  const d=(t*4)%24; ctx.lineWidth=1;
  for(let x=72-96*3+d;x<1080;x+=24){ ctx.strokeStyle=(Math.round((x-72-d)/24)%4===0)?'rgba(238,243,250,0.055)':'rgba(238,243,250,0.026)'; ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,1920); ctx.stroke(); }
  for(let y=-96+d;y<1920;y+=24){ ctx.strokeStyle=(Math.round((y-d)/24)%4===0)?'rgba(238,243,250,0.055)':'rgba(238,243,250,0.026)'; ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(1080,y); ctx.stroke(); }
}
function vignetteGrain(t){
  const v=ctx.createRadialGradient(540,900,500,540,900,1250); v.addColorStop(0,'rgba(6,22,42,0)'); v.addColorStop(1,'rgba(6,22,42,0.75)'); ctx.fillStyle=v; ctx.fillRect(0,0,1080,1920);
  const k=Math.floor(t*15)%GR.length; ctx.save(); ctx.globalCompositeOperation='soft-light'; ctx.globalAlpha=0.07; ctx.drawImage(GR[k],0,0,1080,1920); ctx.restore();
}
const END0 = VOICE_END + 0.2;
function chrome(t){
  const a=1-prog(t,END0-0.25,END0); if(a<=0) return;
  mono('HONEST COMPARE',72,296,22,C.chalk,'left',a,600);
  const w=monoW('HONEST COMPARE',22,600);
  mono('·  '+TOPIC,72+w+12,296,22,C.blue,'left',a,500);
  const n=SC.length, x0=640, x1=1008, gap=6, sw=(x1-x0-gap*(n-1))/n;
  for(let i=0;i<n;i++){ const s=SC[i]; const f=clamp((t-s.a)/(s.b-s.a)); ctx.save(); ctx.globalAlpha=a; ctx.fillStyle=C.chalk4; ctx.fillRect(x0+i*(sw+gap),286,sw,4); ctx.fillStyle=C.chalk2; ctx.fillRect(x0+i*(sw+gap),286,sw*f,4); ctx.restore(); }
  const mw=90, mh=mw*IMG_MARK.height/IMG_MARK.width; ctx.save(); ctx.globalAlpha=0.85*a; ctx.drawImage(IMG_MARK,900,150,mw,mh); ctx.restore();
}
// captions: sentence chunks, Inter 44/56, unspoken muted -> spoken chalk, band y ~1420-1530
const CH=(()=>{ const out=[];
  for(const l of T.lines){ let cur=[]; l.words.forEach((w,i)=>{ cur.push(w); const end=i===l.words.length-1; if(end || (cur.length>=4 && /[,.:?\u0964]$/.test(w.w)) || cur.length>=(T.lang==='hi'?18:11)){ out.push(cur); cur=[]; } }); }
  return out.map((ch,i)=>({ch, s:ch[0].s-0.1, e:(i+1<out.length? Math.min(ch[ch.length-1].e+0.5, out[i+1][0].s-0.1) : ch[ch.length-1].e+0.6)})); })();
function captions(t){
  if(t>=END0) return;
  const c=CH.find(c=>t>=c.s && t<c.e); if(!c) return;
  const a=(c.s<=0?1:eo(prog(t,c.s,c.s+0.15)))*(1-prog(t,c.e-0.12,c.e))*(1-prog(t,END0-0.2,END0));
  ctx.save(); ctx.font=`500 44px ${SANS}`; ctx.letterSpacing='-0.5px'; const sp=ctx.measureText(' ').width+2;
  const ws=c.ch.map(w=>({w:w.w,s:w.s,wd:ctx.measureText(w.w).width})); const lines=[[]]; let x=0;
  for(const o of ws){ if(x>0 && x+o.wd>880){ lines.push([]); x=0; } lines[lines.length-1].push(o); x+=o.wd+sp; }
  const y0 = lines.length===1? 1490 : 1462;
  lines.forEach((ln,i)=>{ const lw=ln.reduce((s,o)=>s+o.wd,0)+sp*(ln.length-1); let xx=540-lw/2;
    for(const o of ln){ ctx.globalAlpha=a; ctx.fillStyle= t>=o.s? C.chalk : C.capMuted; ctx.fillText(o.w,xx,y0+i*56); xx+=o.wd+sp; } });
  ctx.restore();
}
// end card: the navy ground goes fully opaque first, then the logo (its own line is the one tagline)
function brand(t){
  const g0=prog(t,END0,END0+0.25); if(g0<=0) return;
  ctx.save(); ctx.globalAlpha=g0; ctx.fillStyle=C.ground; ctx.fillRect(0,0,1080,1920); ctx.restore();
  const u=eo(prog(t,END0+0.3,END0+0.9)); if(u<=0) return;
  const w=600*lerp(.94,1,u), h=w*IMG_LOGO.height/IMG_LOGO.width; ctx.save(); ctx.globalAlpha=u; ctx.drawImage(IMG_LOGO,540-w/2,860-h/2+(1-u)*16,w,h); ctx.restore();
}
// scene changes are sequential: the outgoing scene fades out in [b-FADE, b], the next fades in over [a, a+FADE]; no overlap
const FADE=0.22;
window.renderAt = function(t){
  ctx.save();
  const sh = (t>=SLAM+0.02 && t<SLAM+0.14) ? [[0,0],[9,-6],[-8,5],[4,3]][Math.floor((t-SLAM-0.02)*30)+1]||[0,0] : [0,0];
  bg(t); ctx.translate(sh[0],sh[1]);
  for(const s of SC){ if(t<s.a || t>=s.b) continue; let a=1; if(s.id!=='s1') a=eo(prog(t,s.a,s.a+FADE)); if(s.id!==SC[SC.length-1].id) a=Math.min(a,1-prog(t,s.b-FADE,s.b));
    if(a<=0) continue; ctx.save(); ctx.globalAlpha=a; s.draw(t); ctx.restore(); }
  ctx.restore();
  chrome(t); captions(t); vignetteGrain(t); brand(t);
};
</script></body></html>
