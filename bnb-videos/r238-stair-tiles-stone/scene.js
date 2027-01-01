const SERIES='HONEST COMPARE';
// ---------- R238 drawings ----------
const TOPIC='STAIR FINISH';
const SLAM = W('L01','ask');
const TILE_F='#9db8c9', TILE_D='#6f8ea4', STONE_F='#b9b2a8', STONE_D='#8d877f', BED='#4c5d70';
const dot3=(x,y,r,f,s,w=4)=>{ ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle=f; ctx.fill(); ctx.strokeStyle=s; ctx.lineWidth=w; ctx.stroke(); ctx.restore(); };
function clipPoly(pts,f){ ctx.save(); ctx.beginPath(); pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p)); ctx.closePath(); ctx.clip(); f(); ctx.restore(); }
function grain(x,y,w,h,seed,n,col='rgba(60,52,44,0.45)'){ const r=rng(seed); ctx.save(); ctx.fillStyle=col; for(let i=0;i<n;i++){ ctx.beginPath(); ctx.ellipse(x+r()*w,y+r()*h,1.5+r()*3.5,1+r()*2,r()*3,0,7); ctx.fill(); } ctx.restore(); }
function veins(x,y,w,h,seed,n,col='rgba(255,255,255,0.55)'){ const r=rng(seed); ctx.save(); ctx.strokeStyle=col; ctx.lineWidth=2.5; for(let i=0;i<n;i++){ const a=x+r()*w,b=y+r()*h; ctx.beginPath(); ctx.moveTo(a,b); ctx.bezierCurveTo(a+40,b-14,a+70,b+18,a+120+r()*60,b-6+r()*14); ctx.stroke(); } ctx.restore(); }
function drop(x,y,s,a=1){ G(a,()=>{ ctx.beginPath(); ctx.moveTo(x,y-s*1.5); ctx.bezierCurveTo(x+s*1.2,y-s*.1,x+s*.9,y+s,x,y+s); ctx.bezierCurveTo(x-s*.9,y+s,x-s*1.2,y-s*.1,x,y-s*1.5); ctx.fillStyle='#8fd0f2'; ctx.fill(); ctx.strokeStyle=C.ground; ctx.lineWidth=3; ctx.stroke(); line([[x-s*.3,y+s*.1],[x-s*.1,y+s*.5]],'#fff',3); }); }
function puddle(x,y,w,h,a=1){ G(a,()=>{ ctx.beginPath(); ctx.ellipse(x,y,w,h,0,0,7); ctx.fillStyle='rgba(143,208,242,0.75)'; ctx.fill(); ctx.strokeStyle='#dff3fd'; ctx.lineWidth=3; ctx.stroke(); line([[x-w*.5,y-h*.25],[x-w*.05,y-h*.45]],'#fff',4); }); }
// shoe, side view, sole on y; toe to the right
function shoe(x,y,s,fl=1){ ctx.save(); ctx.translate(x,y); ctx.scale(s*fl,s); ctx.lineJoin='round'; ctx.beginPath(); ctx.moveTo(-120,-20); ctx.lineTo(-120,-118); ctx.quadraticCurveTo(-96,-132,-64,-120); ctx.quadraticCurveTo(-34,-92,20,-78); ctx.quadraticCurveTo(112,-62,126,-20); ctx.closePath(); ctx.fillStyle='#dfe8f3'; ctx.fill(); ctx.strokeStyle=C.ground; ctx.lineWidth=6; ctx.stroke();
  ctx.beginPath(); ctx.roundRect(-128,-24,262,26,10); ctx.fillStyle='#3a4a5c'; ctx.fill(); ctx.strokeStyle=C.chalk; ctx.lineWidth=4; ctx.stroke(); for(let k=-110;k<120;k+=22) line([[k,-2],[k+8,-2]],C.chalk,5);
  for(const k of [0,1,2]) line([[-44+k*26,-100+k*12],[-22+k*26,-116+k*14]],'#7f93aa',7); line([[-118,-86],[-84,-78]],'#7f93aa',5); ctx.restore(); }
// five-step flight seen from the front and a little above: left half tiles, right half stone
function flight(o={}){ const n=5, RH=58, TH=66, mid=540; const E=i=>({l:80+i*34, r:1000-i*34});
  for(let i=n-1;i>=0;i--){ const y0=(o.base||1330)-i*(RH+TH), a=E(i), b=E(i+1), yr=y0-RH, yt=yr-TH;
    const L=[[a.l,yr],[mid,yr],[mid,yt],[b.l,yt]], R=[[mid,yr],[a.r,yr],[b.r,yt],[mid,yt]];
    poly(L,TILE_F,null); poly(R,STONE_F,null);
    clipPoly(L,()=>{ for(let k=1;k<5;k++){ const xb=lerp(a.l,mid,k/5), xt=lerp(b.l,mid,k/5); line([[xb,yr],[xt,yt]],C.ground2,4); } line([[a.l,yr-TH*.45],[mid,yr-TH*.45]],C.ground2,4); for(let k=0;k<5;k++) for(const q of [.24,.7]) dot3(lerp(a.l,mid,(k+.5)/5)+4,yr-TH*q,6,'#eaf1f7',TILE_D,2); });
    clipPoly(R,()=>{ grain(mid,yt,a.r-mid,TH,i*7+3,120); veins(mid,yt,a.r-mid,TH,i+2,3); });
    poly([[a.l,y0],[mid,y0],[mid,yr],[a.l,yr]],TILE_D,C.chalk,3); for(let k=1;k<5;k++) line([[lerp(a.l,mid,k/5),yr],[lerp(a.l,mid,k/5),y0]],C.ground2,4);
    poly([[mid,y0],[a.r,y0],[a.r,yr],[mid,yr]],STONE_D,C.chalk,3); grain(mid+4,yr+4,a.r-mid-8,RH-8,i*5+1,70);
    poly(L,null,C.chalk,3); poly(R,null,C.chalk,3); ctx.save(); ctx.strokeStyle='#dcd6cc'; ctx.lineWidth=9; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(mid+6,yr); ctx.lineTo(a.r-4,yr); ctx.stroke(); ctx.restore(); }
  line([[mid,(o.base||1330)],[mid,(o.base||1330)-n*(RH+TH)]],C.chalk,7); }
// s1 HOOK: one flight, two finishes, wet. On "ask" the slip tag slams over a skid mark.
S('s1',B[0],B[1],t=>{
  kicker('Before you choose',t,-.4); headline([['Which one |',false],['grips?',true]],t,-.7,118,112,474,'600');
  flight(); outTag('TILES',232,668,eo(prog(t,-.3,.1)),false,30); outTag('STONE',848,668,eo(prog(t,-.3,.1)),false,30);
  for(const [x,y,s] of [[250,1224,15],[420,1100,13],[860,1098,13],[330,976,11],[760,974,12]]) drop(x,y,s);
  const p=eo(prog(t,SLAM-.04,SLAM+.14));
  if(p>0){ for(const k of [0,1,2]) line([[300+k*16,1236-k*12],[780+k*10,1236-k*12]],C.point,10,p); tagBox('WILL IT SLIP?',540,1040,C.point,C.chalk,50,prog(t,SLAM-.04,SLAM+.16)); }
});
// five tile designs, s x s
function swatch(i,x,y,s){ box(x,y,s,s,['#9db8c9','#dfe3e6','#7f98ab','#c7b9a2','#5f7c95'][i],null); clipPoly([[x,y],[x+s,y],[x+s,y+s],[x,y+s]],()=>{ const c=['#eaf1f7','#7f93aa','#dfe8f3','#7d6f5a','#c3d6e6'][i];
  if(i===0) for(const a of [0,1]) for(const b of [0,1]) for(const r of [.3,.42]){ ctx.strokeStyle=c; ctx.lineWidth=5; ctx.beginPath(); ctx.arc(x+a*s,y+b*s,s*r,0,7); ctx.stroke(); }
  if(i===1) for(let k=-3;k<9;k++) line([[x+k*s/5,y],[x+k*s/5-s*.5,y+s]],c,4); if(i===2) for(let k=0;k<4;k++) for(let m=0;m<4;m++) if((k+m)%2) box(x+k*s/4,y+m*s/4,s/4,s/4,c,null);
  if(i===3) for(let k=1;k<5;k++) line([[x,y+k*s/5],[x+s*.3,y+k*s/5-6],[x+s*.7,y+k*s/5+6],[x+s,y+k*s/5]],c,4); if(i===4){ poly([[x+s/2,y+12],[x+s-12,y+s/2],[x+s/2,y+s-12],[x+12,y+s/2]],null,c,6); poly([[x+s/2,y+s*.3],[x+s*.7,y+s/2],[x+s/2,y+s*.7],[x+s*.3,y+s/2]],c,null); } }); box(x,y,s,s,null,C.chalk,4); }
// side section of a step. o.trim 0..1: edge profile in place; o.kind '' | sharp | broken
function stepSection(x0,x1,nx,yt,yb,bot,o={}){ const tk=o.tk||26, bd=o.bd||16;
  poly([[x0,yb+tk+bd],[nx+tk+bd,yb+tk+bd],[nx+tk+bd,yt+tk+bd],[x1,yt+tk+bd],[x1,bot],[x0,bot]],'#5c6c80',null); const r=rng(21); ctx.fillStyle='rgba(238,243,250,0.42)'; for(let i=0;i<150;i++){ const a=x0+r()*(x1-x0), b=yt+r()*(bot-yt); if(b>yb+tk+bd+8 || (a>nx+tk+bd+8 && b>yt+tk+bd+8)){ ctx.beginPath(); ctx.arc(a,b,2+r()*3,0,7); ctx.fill(); } }
  box(x0,yb+tk,nx+tk-x0,bd,BED,null); box(nx+tk,yt+tk,bd,yb+tk+bd-yt-tk,BED,null); box(nx+tk,yt+tk,x1-nx-tk,bd,BED,null);
  const tl=o.tile||TILE_F; box(x0,yb,nx-x0,tk,tl,C.chalk,4); line([[x0+(nx-x0)*.45,yb],[x0+(nx-x0)*.45,yb+tk]],C.ground,7);
  box(nx,yt+tk,tk,yb-yt,tl,C.chalk,4);
  const j=nx+(x1-nx)*.56; poly([[x1,yt],[x1,yt+tk],[nx,yt+tk],[nx,yt]],tl,C.chalk,4); line([[j,yt],[j,yt+tk]],C.ground,7);
  line([[x0,yb+tk+bd],[nx+tk+bd,yb+tk+bd],[nx+tk+bd,yt+tk+bd],[x1,yt+tk+bd]],C.chalk2,3); }
// s2 L02: designs on top, section of one step below; the edge gets its finish
S('s2',B[1],B[2],t=>{ const a=eo(prog(t,B[1],B[1]+.25)), tm=W('L02','many'), te=W('L02','edge'), tf=W('L02','finish');
  kicker('Tiles on a step, cut open',t,B[1]+.1); headline([['Many designs. |',false],['Many edges.',true]],t,B[1]+.12,98,98);
  for(let i=0;i<5;i++){ const p=eo(at(t,tm+i*.09,.3)); G(a*lerp(.3,1,p),()=>swatch(i,72+i*190,652+(1-p)*14,176)); }
  G(a,()=>{ stepSection(60,1020,392,972,1220,1346); mono('CONCRETE STEP',700,1240,24,C.chalk,'center',1,600);
    const e=eo(at(t,te)), f=eo(at(t,tf));
    G(e,()=>{ ctx.save(); ctx.strokeStyle=C.point; ctx.lineWidth=9; ctx.beginPath(); ctx.arc(394,984,lerp(110,74,e),0,7); ctx.stroke(); ctx.restore(); });
    G(f,()=>{ ctx.save(); ctx.beginPath(); ctx.moveTo(470,966); ctx.lineTo(404,966); ctx.quadraticCurveTo(376,966,376,994); ctx.lineTo(376,1052); ctx.lineTo(390,1052); ctx.lineTo(390,1004); ctx.quadraticCurveTo(390,980,412,980); ctx.lineTo(470,980); ctx.closePath(); ctx.fillStyle=C.point; ctx.fill(); ctx.strokeStyle=C.chalk; ctx.lineWidth=3; ctx.stroke(); ctx.restore(); });
    tagBox(f>.3?'EDGE FINISHED':'THIS EDGE',206,906,C.point,C.chalk,26,prog(t,te-.1,te+.2)); lab('TILE',920,956,24); });
});
// s3 L03: two close-ups of a bad edge
function footprint(x,y,s,col){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(-30,70); ctx.bezierCurveTo(-44,20,-30,0,-38,-30); ctx.bezierCurveTo(-46,-74,34,-86,40,-34); ctx.bezierCurveTo(44,10,22,26,26,66); ctx.bezierCurveTo(26,104,-22,106,-30,70); ctx.fill(); for(const [a,b,r] of [[-32,-88,15],[-8,-98,11],[12,-94,10],[28,-84,9],[42,-70,8]]){ ctx.beginPath(); ctx.arc(a,b,r,0,7); ctx.fill(); } ctx.restore(); }
S('s3',B[2],B[3],t=>{ const a=eo(prog(t,B[2],B[2]+.25)), ts=W('L03','sharp'), tb=W('L03','broken'), th=W('L03','hurt');
  kicker('Look at the edge up close',t,B[2]+.1); headline([['Sharp or broken? |',false],['Fix it.',true]],t,B[2]+.12,98,98);
  const panel=(x,name,w0,kind)=>{ const p=eo(at(t,w0)); G(a*lerp(.35,1,p),()=>{ box(x,660,456,470,C.ground2,C.chalk,4); clipPoly([[x,660],[x+456,660],[x+456,1130],[x,1130]],()=>{ const nx=x+150, yt=800, tk=70;
      poly([[nx+tk+26,yt+tk+26],[x+460,yt+tk+26],[x+460,1140],[nx+tk+26,1140]],'#5c6c80',null); const r=rng(8); ctx.fillStyle='rgba(238,243,250,0.42)'; for(let i=0;i<46;i++){ ctx.beginPath(); ctx.arc(nx+110+r()*230,yt+110+r()*220,2+r()*4,0,7); ctx.fill(); }
      box(nx+tk,yt+tk,26,400,BED,null); box(nx+tk,yt+tk,400,26,BED,null); box(nx,yt+tk,tk,400,TILE_F,C.chalk,5);
      const top= kind==='sharp'? [[nx-46,yt],[x+470,yt],[x+470,yt+tk],[nx-46,yt+tk]] : [[nx+66,yt],[x+470,yt],[x+470,yt+tk],[nx+4,yt+tk],[nx+22,yt+50],[nx+12,yt+40],[nx+44,yt+28],[nx+38,yt+14]];
      poly(top,TILE_F,C.chalk,5); poly(kind==='sharp'?[[nx-46,yt],[x+470,yt],[x+470,yt+13],[nx-46,yt+13]]:[[nx+66,yt],[x+470,yt],[x+470,yt+13],[nx+56,yt+13]],'#eaf1f7',null);
      if(kind!=='sharp') for(const [u,v,s] of [[-40,300,15],[-76,314,10],[-12,318,9]]) poly([[nx+u,yt+v],[nx+u+s*1.6,yt+v-s*.4],[nx+u+s,yt+v+s]],TILE_F,C.chalk,2);
      const q=eo(prog(t,w0,w0+.35)); ctx.globalAlpha*=q; if(kind==='sharp'){ line([[nx-46,yt],[nx-46,yt+tk]],C.point,13); dot3(nx-46,yt+2,11,C.point,C.point); dot3(nx-46,yt+tk-2,11,C.point,C.point); } else line([[nx+66,yt],[nx+38,yt+14],[nx+44,yt+28],[nx+12,yt+40],[nx+22,yt+50],[nx+4,yt+tk]],C.point,11); });
    mono(name,x+228,712,32,C.chalk,'center',1,600); }); };
  panel(66,'SHARP',ts,'sharp'); panel(558,'BROKEN',tb,'broken');
  const h=eo(at(t,th)); G(a*lerp(.25,1,h),()=>{ footprint(330,1252,.82,'#c9d3de'); }); tagBox('CAN HURT A FOOT',640,1246,C.point,C.chalk,36,prog(t,th-.1,th+.2));
  if(h>0) for(const [x,y,d] of [[262,1186,-1],[240,1230,-1],[250,1276,-1]]) line([[x,y],[x-34,y-10]],C.point,8,h);
});
// one long stone tread, drawn in oblique view with its rounded front edge
function slab(x,y,w,d,h,o={}){ const k=d*.55, top=[[x,y],[x+w,y],[x+w+k,y-d],[x+k,y-d]]; poly(top,o.pol?'#cfc9bf':STONE_F,null); clipPoly(top,()=>{ grain(x,y-d,w+k,d,o.seed||4,w*.5); veins(x,y-d,w+k,d,3,8); if(o.pol>0) for(const m of [.16,.42,.72]){ const X=x+w*m; ctx.globalAlpha=.65*o.pol; poly([[X,y],[X+46,y],[X+46+k,y-d],[X+k,y-d]],'#ffffff',null); poly([[X+66,y],[X+80,y],[X+80+k,y-d],[X+66+k,y-d]],'#ffffff',null); ctx.globalAlpha=1; } });
  const g=ctx.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#e6e0d6'); g.addColorStop(.45,STONE_F); g.addColorStop(1,'#6e6962'); ctx.save(); ctx.beginPath(); ctx.roundRect(x-h*.1,y-h*.12,w+h*.1,h*1.12,[h*.5,0,0,h*.5]); ctx.fillStyle=g; ctx.fill(); ctx.restore(); poly([[x+w,y-h*.12],[x+w,y+h],[x+w+k,y+h-d],[x+w+k,y-d]],STONE_D,C.chalk,4); grain(x+10,y+4,w-20,h-8,6,w*.16);
  line([[x,y-h*.1],[x+k,y-d],[x+w+k,y-d],[x+w,y-h*.1]],C.chalk,4); line([[x+h*.3,y+h],[x+w,y+h]],C.chalk,4); ctx.save(); ctx.strokeStyle=C.chalk; ctx.lineWidth=4; ctx.beginPath(); ctx.roundRect(x-h*.1,y-h*.12,h,h*1.12,[h*.5,0,0,h*.5]); ctx.save(); ctx.clip(); ctx.restore(); ctx.restore(); }
// rounded-edge profile (end view)
function nose(x,y,w,h){ ctx.save(); ctx.beginPath(); ctx.moveTo(x+w,y); ctx.lineTo(x+h*.5,y); ctx.arc(x+h*.5,y+h*.5,h*.5,-Math.PI/2,Math.PI/2,true); ctx.lineTo(x+w,y+h); ctx.closePath(); ctx.fillStyle=STONE_F; ctx.fill(); ctx.clip(); grain(x,y,w,h,12,70); ctx.restore(); ctx.save(); ctx.strokeStyle=C.chalk; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(x+w,y); ctx.lineTo(x+h*.5,y); ctx.arc(x+h*.5,y+h*.5,h*.5,-Math.PI/2,Math.PI/2,true); ctx.lineTo(x+w,y+h); ctx.stroke(); ctx.restore(); }
// s4 L04
S('s4',B[3],B[4],t=>{ const a=eo(prog(t,B[3],B[3]+.25)), to=W('L04','long'), tr=W('L04','rounded'), tp=W('L04','polished'), ts=W('L04','slippery');
  kicker('Stone on a step',t,B[3]+.1); headline([['One long piece, |',false],['but watch the shine.',true]],t,B[3]+.12,92,96);
  G(a,()=>{ slab(72,784,842,116,56); const p=eo(at(t,to,.5)); if(p>0){ arrow(500,882,80,882,C.chalk,5,p); arrow(500,882,908,882,C.chalk,5,p); } G(p,()=>outTag('ONE PIECE',494,882,p,false,24));
    const r=eo(at(t,tr)); G(lerp(.3,1,r),()=>{ box(72,950,330,376,C.ground2,C.chalk,4); nose(150,1080,250,96); box(230,1176,170,120,'#5c6c80',C.chalk,3); mono('EDGE, SIDE VIEW',237,1000,21,C.chalk,'center',1,600); ctx.save(); ctx.strokeStyle=C.chalk; ctx.lineWidth=11*r; ctx.beginPath(); ctx.arc(198,1128,48,-Math.PI/2,Math.PI/2,true); ctx.stroke(); ctx.restore(); });
    const q=eo(at(t,tp)), s=eo(at(t,ts)); G(lerp(.25,1,q),()=>{ box(430,950,590,376,C.ground2,C.chalk,4); ctx.save(); ctx.beginPath(); ctx.rect(432,952,586,372); ctx.clip(); slab(470,1226,440,128,40,{pol:q,seed:9}); ctx.restore(); mono('POLISHED',725,1000,26,C.chalk,'center',1,600); puddle(704,1168,120,24,q); });
    if(s>0){ for(const k of [0,1,2]) line([[560+k*22,1190-k*18],[560+k*22+300*s,1190-k*18]],C.point,9); } G(q,()=>{ ctx.save(); ctx.translate(620+250*eio(prog(t,ts-.1,ts+.35)),1180); ctx.rotate(-.16*s); shoe(0,0,.72); ctx.restore(); });
    tagBox('CAN BE SLIPPERY',725,1294,C.point,C.chalk,26,prog(t,ts-.1,ts+.2)); });
});
// s5 L05: wet both samples, rub a shoe, then cut grooves near the edge
S('s5',B[4],B[5],t=>{ const a=eo(prog(t,B[4],B[4]+.25)), tw=W('L05','wet'), tr=W('L05','rub'), tg=W('L05','grooves'), te=W('L05','edge');
  kicker('Try it before you buy',t,B[4]+.1); headline([['Wet it. Rub it. |',false],['Then add grooves.',true]],t,B[4]+.12,96,98);
  const w=eo(at(t,tw,.4)), rb=prog(t,tr-.15,tr+.1), mv=42*Math.sin((t-tr)*9)*rb;
  G(a,()=>{ [[72,'TILE SAMPLE',0],[558,'STONE SAMPLE',1]].forEach(([x,n,i])=>{ box(x,650,450,310,C.ground2,C.chalk,4); mono(n,x+225,698,24,C.chalk,'center',1,600);
      const T=[[x+34,908],[x+346,908],[x+416,808],[x+104,808]]; poly([[x+34,908],[x+346,908],[x+346,934],[x+34,934]],i?STONE_D:TILE_D,C.chalk,3); poly([[x+346,908],[x+346,934],[x+416,834],[x+416,808]],i?'#6e6962':'#56748a',C.chalk,3); poly(T,i?STONE_F:TILE_F,null); clipPoly(T,()=>{ if(i){ grain(x+30,800,400,110,5,170); veins(x+30,800,400,110,2,4); } else for(let k=0;k<6;k++) for(let m=0;m<3;m++) dot3(x+76+k*58+m*22,890-m*32,8,'#eaf1f7',TILE_D,2); }); poly(T,null,C.chalk,4);
      puddle(x+226,864,112,22,w); if(w<1||rb<1) for(const k of [0,1,2]) drop(x+150+k*70,lerp(742,838,(t*1.3+k*.33)%1),11,w*(1-rb)); G(rb,()=>shoe(x+214+mv,874,.74)); });
    const g=eo(at(t,tg,.5)); G(lerp(.28,1,eo(at(t,tg,.3,.25))),()=>{ slab(72,1196,842,170,54,{seed:14});
      if(g>0){ for(const m of [.16,.30,.44]){ const k=170*.55*m, y=1196-170*m; line([[92+k,y],[92+k+806*g,y]],C.ground,15); line([[92+k,y],[92+k+806*g,y]],C.point,9); } } });
    G(eo(at(t,te)),()=>{ line([[300,1250],[300,1292]],C.chalk,4); }); tagBox('GROOVES NEAR THE EDGE',500,1304,C.point,C.chalk,32,prog(t,tg,tg+.3)); });
});
S('s6',B[5],B[6],t=>{ headline([['Save this |',false],['before you choose.',true]],t,B[5]+.1,108,108,470); const a=eo(prog(t,B[5],B[5]+.3));
  G(a*.5,()=>{ ctx.save(); ctx.translate(540,1000); ctx.scale(.86,.86); ctx.translate(-540,-1030); flight(); ctx.restore(); }); bookmark(t,540,1010,1);
  G(a,()=>txt('Education only. Check with your contractor or engineer.',540,1330,`400 28px ${SANS}`,C.chalk2,'center')); });
