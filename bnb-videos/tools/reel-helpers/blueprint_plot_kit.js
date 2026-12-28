// ---------- plot-to-plan kit: plot outline, setback hatch, rooms, sun/air, car, scale bar (no dimensions anywhere) ----------
function plotOutline(x,y,w,h,a=1){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; ctx.strokeStyle=C.chalk2; ctx.lineWidth=3; ctx.setLineDash([16,10]); ctx.strokeRect(x,y,w,h); ctx.setLineDash([]); ctx.restore(); }
function setback(x,y,w,h,m,a=1,col='rgba(239,75,6,0.5)'){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; ctx.beginPath(); ctx.rect(x,y,w,h); ctx.rect(x+m,y+m,w-2*m,h-2*m); ctx.clip('evenodd');
  ctx.strokeStyle=col; ctx.lineWidth=3; ctx.beginPath(); for(let k=-h;k<w+h;k+=18){ ctx.moveTo(x+k,y+h); ctx.lineTo(x+k+h,y); } ctx.stroke(); ctx.restore(); }
// rooms: [label, x, y, w, h, hot]  hot 0..1 fills orange
function rooms(list,a=1,lab=1){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a;
  for(const [n,x,y,w,h,hot] of list){ ctx.fillStyle=C.ground2; ctx.fillRect(x,y,w,h); if(hot>0){ ctx.fillStyle=`rgba(239,75,6,${0.55*hot})`; ctx.fillRect(x,y,w,h); } hatch(x,y,w,h,'rgba(238,243,250,0.05)',22,1); }
  ctx.strokeStyle=C.chalk; ctx.lineWidth=4; for(const [n,x,y,w,h] of list) ctx.strokeRect(x,y,w,h);
  if(lab) for(const [n,x,y,w,h] of list) if(n) mono(n,x+w/2,y+h/2+8,n.length>8?17:20,C.chalk2,'center',lab,600);
  ctx.restore(); }
function stairs(x,y,w,h,a=1,col=C.chalk){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; ctx.strokeStyle=col; ctx.lineWidth=2.5; const n=8; for(let i=1;i<n;i++){ ctx.beginPath(); ctx.moveTo(x,y+i*h/n); ctx.lineTo(x+w,y+i*h/n); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x+w/2,y+h-10); ctx.lineTo(x+w/2,y+14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x+w/2-10,y+26); ctx.lineTo(x+w/2,y+12); ctx.lineTo(x+w/2+10,y+26); ctx.stroke(); ctx.restore(); }
function sun(cx,cy,r,a=1){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; ctx.strokeStyle=C.chalk; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(cx,cy,r,0,7); ctx.stroke();
  for(let k=0;k<8;k++){ const an=k*Math.PI/4; ctx.beginPath(); ctx.moveTo(cx+Math.cos(an)*r*1.4,cy+Math.sin(an)*r*1.4); ctx.lineTo(cx+Math.cos(an)*r*1.9,cy+Math.sin(an)*r*1.9); ctx.stroke(); } ctx.restore(); }
function wind(x,y,len,a=1,t=0){ if(a<=0) return; for(let i=0;i<3;i++){ const yy=y+i*30, ph=(t*0.8+i*0.3)%1; const pts=[]; for(let k=0;k<=12;k++){ const u=k/12; pts.push([x+u*len, yy+6*Math.sin(u*9+t*4+i)]); } line(pts,C.blue,3,a*1); } }
function car(cx,cy,s,a=1){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; ctx.translate(cx,cy); ctx.scale(s,s); ctx.strokeStyle=C.chalk; ctx.lineWidth=4/s; ctx.fillStyle=C.ground2;
  ctx.beginPath(); ctx.roundRect(-50,-90,100,180,24); ctx.fill(); ctx.stroke(); ctx.strokeRect(-36,-50,72,40); ctx.strokeRect(-36,30,72,30); ctx.restore(); }
function scaleBar(x,y,w,a=1){ if(a<=0) return; ctx.save(); ctx.globalAlpha*=a; for(let i=0;i<4;i++){ ctx.fillStyle=i%2?C.ground:C.chalk; ctx.fillRect(x+i*w/4,y,w/4,12); } ctx.strokeStyle=C.chalk; ctx.lineWidth=2; ctx.strokeRect(x,y,w,12); ctx.restore(); mono('SCALE',x+w/2,y+46,20,C.chalk2,'center',a,600); }
function bookmarkSave(t,t0,word){ const ts=W('L07','save'), p=eo(prog(t,ts-0.1,ts+0.35));
  if(p>0){ ctx.save(); ctx.translate(540,1040); ctx.scale(lerp(.7,1,p),lerp(.7,1,p)); ctx.globalAlpha*=p; ctx.beginPath(); ctx.moveTo(-60,-90); ctx.lineTo(60,-90); ctx.lineTo(60,90); ctx.lineTo(0,50); ctx.lineTo(-60,90); ctx.closePath(); ctx.fillStyle=C.point; ctx.fill(); ctx.restore(); }
  txt('Education only. Check with your architect and local authority.',72,1262,`400 26px ${SANS}`,C.chalk2,'left',0,eo(prog(t,t0,t0+0.4))); }
const SC=[]; const S=(id,a,b,draw)=>SC.push({id,a,b,draw});
const st = id => LINE(id).start;
const VOICE_END = LINE('L07').end;
const B = [0, st('L02')-0.25, st('L03')-0.25, st('L04')-0.25, st('L05')-0.25, st('L06')-0.25, st('L07')-0.25, T.total];
