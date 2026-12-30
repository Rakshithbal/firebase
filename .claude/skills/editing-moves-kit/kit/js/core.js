// Shared helpers for every move. A move = {dur, draw(ctx,t), sub?(t) motion-blur samples, init?, prep?(t), post?, sfx:[[t,name,gain]], pad:[Hz...]}
export const MOVES={}, W=1080, H=1920, PI=Math.PI, TAU=PI*2;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,k)=>a+(b-a)*k, seg=(t,a,b)=>cl((t-a)/(b-a));
export const E={out:x=>1-(1-x)**3,in:x=>x**3,io:x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back:x=>x<=0?0:1+2.2*(x-1)**3+1.2*(x-1)**2,soft:x=>x*x*(3-2*x),expo:x=>x>=1?1:1-2**(-10*x)};
export const hash=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
export const wob=(t,s=0)=>Math.sin(t*1.3+s)*.5+Math.sin(t*2.1+s*2.7)*.3+Math.sin(t*.7+s*4.1)*.4;
export const mk=(w,h,f)=>{const c=new OffscreenCanvas(w,h);if(f)f(c.getContext('2d'),w,h);return c};
export const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(s.length-1),v));return g};
export const rad=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(s.length-1),v));return g};
export const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
export const at=(c,x,y,rot,s,f,a=1)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.globalAlpha*=a;f(c);c.restore()};
export const txt=(c,s,x,y,o={})=>{c.save();c.font=o.font||'600 60px Poppins';c.textAlign=o.align||'center';c.textBaseline=o.base||'alphabetic';if(o.ls)c.letterSpacing=o.ls+'px';if(o.a!=null)c.globalAlpha*=o.a;if(o.blur>.3)c.filter=`blur(${o.blur}px)`;if(o.stroke){c.lineWidth=o.sw||6;c.lineJoin='round';c.strokeStyle=o.stroke;c.strokeText(s,x,y)}c.fillStyle=o.col||'#fff';c.fillText(s,x,y);c.restore()};
export const tw=(c,s,font,ls=0)=>{c.save();c.font=font;c.letterSpacing=ls+'px';const w=c.measureText(s).width;c.restore();return w};
// words that rise and sharpen one after another
export const words=(c,s,x,y,t,o={})=>{const ws=s.split(' '),f=o.font,sp=tw(c,' ',f)*(o.gap||1),w=ws.map(v=>tw(c,v,f)),tot=w.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let px=o.align==='left'?x:x-tot/2;ws.forEach((v,i)=>{const k=E.out(seg(t,i*(o.each||.14),i*(o.each||.14)+.28));if(k>0)txt(c,v,px,y+(1-k)*(o.rise??30),{...o,align:'left',a:k*(o.a??1),blur:(1-k)*8});px+=w[i]+sp})};
// letters along a circle; bottom:true reads along the underside. mid = angle of the middle letter
export const arc=(c,s,cx,cy,r,mid,o={})=>{c.save();c.font=o.font;const ch=[...s],w=ch.map(v=>c.measureText(v).width+(o.ls||0)),tot=w.reduce((a,b)=>a+b,0),d=o.bottom?-1:1;let a=mid-d*tot/2/r;c.textAlign='center';c.textBaseline=o.base||'alphabetic';ch.forEach((v,i)=>{const m=a+d*w[i]/2/r,k=o.t==null?1:E.out(seg(o.t,i*(o.each||.04),i*(o.each||.04)+.3));if(k>0){c.save();c.translate(cx+Math.cos(m)*r,cy+Math.sin(m)*r);c.rotate(m+d*PI/2);c.globalAlpha*=k;const bl=(1-k)*10+(o.blur||0);if(bl>.4)c.filter=`blur(${bl}px)`;if(o.tall)c.scale(1,o.tall(i,ch.length,k));else c.scale(mix(1.5,1,k),mix(1.5,1,k));c.fillStyle=o.col;c.fillText(v,0,0);c.restore()}a+=d*w[i]/r});c.restore()};
const G=[...Array(6)].map((_,k)=>mk(540,960,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<w*h;i++){const v=hash(i*1.37+k*991)*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}c.putImageData(d,0,0)}));
export const grain=(c,t,a=.07)=>{c.save();c.globalCompositeOperation='overlay';c.globalAlpha=a;c.drawImage(G[Math.floor(t*15)%6],0,0,W,H);c.restore()};
export const vig=(c,a=.5)=>{const g=c.createRadialGradient(W/2,H*.48,H*.3,W/2,H*.5,H*.66);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)};
export const img=async u=>createImageBitmap(await (await fetch(u)).blob());
