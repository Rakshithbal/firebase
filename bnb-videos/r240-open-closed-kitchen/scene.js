const SERIES='HONEST COMPARE';
// ---------- R240 drawings: STYLE EXPERIMENT, a painted paper cutaway of both kitchens (no grid lines, flat colour, soft shadows) ----------
const TOPIC='KITCHEN';
const SLAM = W('L01','fry');
window.BRK={L05:[5,8]};
const P = { wall:'#f3ead9', wall2:'#e7dac3', hall:'#dfe7e4', cut:'#cdbfa6', slab:'#8d8478', floor:'#c79a68', floor2:'#a97f52', wood:'#b57f4c', woodDk:'#8c5f36', teal:'#3f7d80', tealDk:'#2f6264', steel:'#c8d0d6', steelDk:'#8f9aa3', ink:'#2b2420', sofa:'#4f6f95', sofaDk:'#3b5678', leaf:'#5f8f5a', sky:'#a9d3e6', white:'#fffaf0', sun:'#ffd98a' };
const shade=(f,dx=8,dy=12,b=18,a=.35)=>{ ctx.save(); ctx.shadowColor=`rgba(20,14,8,${a})`; ctx.shadowBlur=b; ctx.shadowOffsetX=dx; ctx.shadowOffsetY=dy; f(); ctx.restore(); };
function rr(x,y,w,h,r,fill,stroke,lw=4){ ctx.beginPath(); ctx.roundRect(x,y,w,h,r); if(fill){ ctx.fillStyle=fill; ctx.fill(); } if(stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=lw; ctx.stroke(); } }
const disc=(x,y,r,f,s,lw=4)=>{ ctx.beginPath(); ctx.arc(x,y,r,0,7); if(f){ ctx.fillStyle=f; ctx.fill(); } if(s){ ctx.strokeStyle=s; ctx.lineWidth=lw; ctx.stroke(); } };
// ---- one house slice, 960 x 420 units: kitchen 0..430, hall 430..960; floor at y 360, ceiling at y 24 ----
const FL=360, DIV=430; let CE=24;   // CE: ceiling line, raised for the single-house scenes
const HI=-100;
function barrow(x0,y,x1,p){ if(p<=0) return; const x=lerp(x0,x1,p), d=Math.sign(x1-x0); line([[x0,y],[x-d*20,y]],C.point,15); poly([[x+d*16,y],[x-d*24,y-26],[x-d*24,y+26]],C.point,null); }
function win(x,y,w,h,lit=1,open=0){ rr(x-10,y-10,w+20,h+20,6,P.white,P.ink,3); box(x,y,w,h,P.sky,null); ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip(); ctx.fillStyle=P.leaf; disc(x+w*.2,y+h+8,w*.32,P.leaf); disc(x+w*.8,y+h+12,w*.38,P.leaf); ctx.restore(); if(open>0){ line([[x+w/2,y],[x+w/2,y+h]],P.ink,2); } else { line([[x+w/2,y],[x+w/2,y+h]],P.white,7); line([[x,y+h/2],[x+w,y+h/2]],P.white,6); } box(x,y,w,h,null,P.ink,3); rr(x-16,y+h+10,w+32,10,3,P.white,P.ink,2.5); }
function pan(x,y,t,fish=true){ // on the stove, rim at y
  rr(x-6,y+18,92,8,3,P.ink); line([[x+78,y+6],[x+124,y-2]],P.ink,9); ctx.beginPath(); ctx.moveTo(x-4,y); ctx.lineTo(x+84,y); ctx.lineTo(x+72,y+18); ctx.lineTo(x+8,y+18); ctx.closePath(); ctx.fillStyle='#3c3a3c'; ctx.fill();
  if(fish){ const j=Math.sin(t*13)*1.5; ctx.save(); ctx.translate(x+38,y-4+j); ctx.fillStyle='#d99a4e'; ctx.strokeStyle=P.ink; ctx.lineWidth=2.5; ctx.beginPath(); ctx.ellipse(0,0,26,9,0,0,7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(24,0); ctx.lineTo(38,-9); ctx.lineTo(38,9); ctx.closePath(); ctx.fill(); ctx.stroke(); disc(-16,-2,2,P.ink); ctx.restore(); } }
function counter(x,w,o={}){ shade(()=>rr(x,250,w,110,4,P.teal),4,6,10,.3); for(let k=0;k<Math.round(w/88);k++){ const W0=w/Math.round(w/88); rr(x+k*W0+6,272,W0-12,80,4,null,P.tealDk,3); rr(x+k*W0+W0/2-12,284,24,6,3,P.steel); } rr(x-8,238,w+16,16,3,P.ink); rr(x-8,236,w+16,10,3,'#5b544e'); }
function stove(x,t,fish){ rr(x,222,120,16,4,P.steel,P.ink,3); for(const k of [0,1]) line([[x+40+k*6,220],[x+44+k*6,214]],'#6db7e8',4); pan(x+16,196,t,fish); }
function dishes(x,a=1){ G(a,()=>{ for(let i=0;i<4;i++) rr(x-i*1.5,228-i*9,66+i*3,9,4,i%2?P.white:'#e4ddd0',P.ink,2.5); rr(x+78,204,36,34,6,P.steel,P.ink,3); ctx.beginPath(); ctx.arc(x+116,220,10,-1.3,1.3); ctx.strokeStyle=P.ink; ctx.lineWidth=4; ctx.stroke(); line([[x+14,190],[x+40,150]],P.steelDk,6); disc(x+42,146,9,P.steelDk); }); }
function sofa(x){ shade(()=>{ rr(x,232,230,92,20,P.sofa); },4,8,12,.3); rr(x+20,276,92,46,10,'#6585ab',P.sofaDk,3); rr(x+118,276,92,46,10,'#6585ab',P.sofaDk,3); rr(x-16,262,36,86,14,P.sofa,P.sofaDk,3); rr(x+210,262,36,86,14,P.sofa,P.sofaDk,3); rr(x+4,320,222,26,6,P.sofaDk); for(const k of [12,206]) rr(x+k,344,12,16,2,P.woodDk); ctx.save(); ctx.translate(x+62,272); ctx.rotate(-.25); rr(-22,-22,44,44,8,P.sun,P.ink,2.5); ctx.restore(); }
function plant(x){ for(const [a,l] of [[-.9,62],[-.45,84],[0,92],[.45,80],[.9,60]]){ ctx.save(); ctx.translate(x,306); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0,-l/2,11,l/2,0,0,7); ctx.fillStyle=P.leaf; ctx.fill(); ctx.restore(); } ctx.beginPath(); ctx.moveTo(x-24,304); ctx.lineTo(x+24,304); ctx.lineTo(x+17,360); ctx.lineTo(x-17,360); ctx.closePath(); ctx.fillStyle='#b8694a'; ctx.fill(); }
function lampC(x,on=1,l=54){ line([[x,CE],[x,CE+l]],P.ink,3); if(on>0) G(on*.55,()=>{ const g=ctx.createRadialGradient(x,CE+l+22,6,x,CE+l+22,120); g.addColorStop(0,'rgba(255,217,138,.95)'); g.addColorStop(1,'rgba(255,217,138,0)'); ctx.fillStyle=g; ctx.fillRect(x-120,CE+2,240,l+150); }); ctx.beginPath(); ctx.moveTo(x-9,CE+l); ctx.lineTo(x+9,CE+l); ctx.lineTo(x+28,CE+l+26); ctx.lineTo(x-28,CE+l+26); ctx.closePath(); ctx.fillStyle=P.tealDk; ctx.fill(); disc(x,CE+l+28,9,on>.3?P.sun:P.white); }
// o: type 'open' | 'closed' | 'slide'; door 0..1 (1 = shut); kwin lit; lamp; dish; t
function slice(x,y,s,o){ const t=o.t; CE=o.hi?HI:24; ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  shade(()=>rr(-22,CE-28,1004,436-CE,6,P.slab),14,20,30,.5); box(0,CE,960,FL-CE,P.hall,null); box(0,CE,DIV,FL-CE,P.wall,null);
  for(let yy=126;yy<238;yy+=28) for(let xx=0;xx<DIV-(o.type==='open'?40:0);xx+=44) box(xx,yy,44,28,(xx/44+yy/28)%2<1?'#eadfc9':'#f6eedf','#d8caae',1.5);
  box(0,FL,960,26,P.floor,null); for(let k=0;k<16;k++) line([[k*64,FL],[k*64,FL+26]],P.floor2,3); box(-22,FL+26,1004,22,P.slab,null);
  // hall
  rr(590,70,120,84,4,P.white,P.ink,3); ctx.beginPath(); ctx.moveTo(600,144); ctx.lineTo(636,98); ctx.lineTo(660,126); ctx.lineTo(678,108); ctx.lineTo(702,144); ctx.closePath(); ctx.fillStyle=P.teal; ctx.fill(); disc(682,88,8,P.sun); sofa(600); plant(914); lampC(770,1,64-CE); rr(484,300,76,10,4,P.wood); for(const k of [492,542]) rr(k,310,8,50,2,P.woodDk);
  // kitchen
  if(o.win!==false) win(70,60,100,92,1,1); if(o.hl>0){ ctx.save(); ctx.globalAlpha*=o.hl; rr(54,44,132,140,10,null,C.point,9); ctx.restore(); }
  lampC(o.hi?352:250,o.lamp==null?1:o.lamp,o.hi?62:50-CE); if(o.hlL>0){ ctx.save(); ctx.globalAlpha*=o.hlL; disc(o.hi?352:250,o.hi?-14:98,52,null,C.point,9); ctx.restore(); }
  rr(330,64,80,58,4,P.wood,P.woodDk,3); rr(367,70,6,46,2,P.woodDk);
  counter(14,o.type==='open'?330:396); stove(196,t,o.fish!==false); if(o.dish) dishes(28,o.dish);
  if(o.type==='open'){ line([[DIV,CE],[DIV,CE+16]],P.cut,16); if(o.stool!==false){ rr(372,278,52,12,5,P.wood); line([[384,290],[378,360]],P.woodDk,7); line([[412,290],[418,360]],P.woodDk,7); } }
  if(o.type==='closed'){ box(DIV-11,CE,22,FL-CE,P.cut,P.ink,3); const d=o.door==null?1:o.door; box(DIV-13,136,26,224,P.white,P.ink,3); if(d>.5) box(DIV-9,142,18,218,P.wood,P.woodDk,3); }
  if(o.type==='slide'){ box(DIV-11,CE,22,90-CE,P.cut,P.ink,3); }
  ctx.restore(); }
// orange smoke: puffs rise from the pan, then follow path(i,u). amount a
function smoke(pts,n,t,t0,a,r0=12,r1=40,sp=.42){ if(a<=0) return; for(let i=0;i<n;i++){ const u=((t*sp+i/n)%1); const age=(t-t0)*sp; if(age<u) continue; const k=u*(pts.length-1), j=Math.min(pts.length-2,Math.floor(k)), f=k-j; const x=lerp(pts[j][0],pts[j+1][0],f)+Math.sin(i*2.4+t*1.7)*8, y=lerp(pts[j][1],pts[j+1][1],f)+Math.cos(i*1.9+t*1.3)*8; G(a*.62*Math.min(1,u*6)*(1-Math.pow(u,3)*.85),()=>disc(x,y,lerp(r0,r1,Math.sqrt(u)),C.point)); } }
const pathFrom=(x,y,s,pts)=>pts.map(([a,b])=>[x+a*s,y+b*s]);
const SM_OPEN=[[250,196],[262,100],[250,10],[330,-52],[470,-62],[620,-44],[760,0],[850,70]], SM_CLOSED=[[250,196],[246,140],[216,84],[170,92],[118,108],[66,96]], SM_RISE=[[250,196],[262,110],[240,10],[210,-52],[120,-56]];
function label(s,x,y,p,size=30){ tagBox(s,x,y,P.white,P.ink,size,p); }
// s1 HOOK: both homes, one above the other. On "fry" the smoke bursts out of both pans.
S('s1',B[0],B[1],t=>{
  kicker('Before you freeze the plan',t,-.4); headline([['Where will |',false],['the smoke go?',true]],t,-.7,112,106,474,'600');
  const X=132, s=.945, Y1=630, Y2=1000; slice(X,Y1,s*.84+.05,{type:'open',t}); slice(X,Y2,s*.84+.05,{type:'closed',t}); const k=s*.84+.05, p=eo(prog(t,SLAM-.04,SLAM+.16));
  const a=eo(prog(t,SLAM-.05,SLAM+.2)); if(a>0) for(const Y of [Y1,Y2]) for(let i=0;i<7;i++){ const an=-Math.PI/2+(i-3)*.42, r=a*(64+(i%3)*18); G(.85,()=>disc(X+250*k+Math.cos(an)*r,Y+170*k+Math.sin(an)*r*.8-a*18,lerp(8,30+(i%2)*8,a),C.point)); }
  label('OPEN',880,Y1+40,1,28); label('CLOSED',864,Y2+40,1,28);
  if(p>0) tagBox('FISH DAY',720,Y1+226,C.point,C.chalk,54,prog(t,SLAM-.04,SLAM+.16)); });
// s2 L02: open: one wide space, and a line of sight between stove and sofa
S('s2',B[1],B[2],t=>{ const a=eo(prog(t,B[1],B[1]+.25)), tb=W('L02','bigger'), tc=W('L02','alone'), b=eo(at(t,tb,.6,.3)), c=eo(at(t,tc,.5,.35));
  kicker('The open kitchen',t,B[1]+.1); headline([['Feels bigger. |',false],['Not alone.',true]],t,B[1]+.12,104,102);
  G(a,()=>{ const z=1+.035*eio(prog(t,B[1],B[2])); ctx.save(); ctx.translate(540,1000); ctx.scale(z,z); ctx.translate(-540,-1000); slice(74,872,.97,{type:'open',hi:1,t,fish:false}); 
    if(b>0){ const yy=846; barrow(520,yy,112,b); barrow(560,yy,968,b); } ctx.restore();
    tagBox('ONE BIG SPACE',540,706,C.point,C.chalk,34,prog(t,tb-.1,tb+.2));
    if(c>0){ const q=[]; for(let i=0;i<=22;i++) q.push([330+(700-330)*i/22,1044-Math.sin(Math.PI*i/22)*96]); line(q,C.point,10,c,[4,20]); for(const [x,y] of [[330,1044],[700,1044]]) disc(x,y,16*c,C.point,P.white,5); }
    label('COOK',330,1312,eo(at(t,tc,.3,.3)),30); label('FAMILY',772,1312,eo(at(t,tc,.3,.15)),30); });
});
// s3 L03: smoke, smell and noise cross into the hall; the dishes are on show
S('s3',B[2],B[3],t=>{ const a=eo(prog(t,B[2],B[2]+.25)), ts=W('L03','smoke'), tm=W('L03','smell'), tn=W('L03','noise'), th=W('L03','hall'), td=W('L03','tidy');
  kicker('The same open kitchen, frying',t,B[2]+.1); headline([['It all reaches |',false],['the hall.',true]],t,B[2]+.12,104,102); const X=74,Y=872,s=.97;
  G(a,()=>{ slice(X,Y,s,{type:'open',hi:1,t,dish:1}); smoke(pathFrom(X,Y,s,SM_OPEN),30,t,ts-.7,1,16,60,.58);
    const m=eo(at(t,tm)); if(m>0) for(const k of [0,1,2]){ const pts=[]; for(let i=0;i<=16;i++) pts.push([560+k*34+Math.sin(i*.7+t*4+k)*9,1158-i*10]); line(pts,C.point,9,m); }
    const n=eo(at(t,tn)); if(n>0) for(const k of [0,1,2]){ const u=((t*.9+k/3)%1); G(n*(1-u),()=>{ ctx.beginPath(); ctx.arc(330,1080,40+u*260,-.55,.25); ctx.strokeStyle=P.ink; ctx.lineWidth=9; ctx.stroke(); }); }
    label('SMOKE',214,706,eo(at(t,ts)),30); label('SMELL',540,706,m,30); label('NOISE',860,706,n,30);
    const d=eo(at(t,td)); if(d>0){ ctx.save(); ctx.strokeStyle=C.point; ctx.lineWidth=9; ctx.globalAlpha*=d; rr(X+10*s,Y+128*s,150*s,116*s,16,null,C.point,9); ctx.restore(); line([[X+80*s,Y+246*s],[200,1290]],C.point,7,d); tagBox('ALWAYS ON SHOW',254,1312,C.point,C.chalk,30,prog(t,td-.1,td+.2)); } });
});
// s4 L04: closed: smoke stays and leaves by the window; it needs that window and a light
S('s4',B[3],B[4],t=>{ const a=eo(prog(t,B[3],B[3]+.25)), ti=W('L04','inside'), tw=W('L04','window'), tl=W('L04','light'), tk=W('L04','keeps');
  kicker('The closed kitchen, frying',t,B[3]+.1); headline([['Keeps it inside. |',false],['Give it a window.',true]],t,B[3]+.12,100,100); const X=74,Y=872,s=.97, w=eo(at(t,tw)), l=eo(at(t,tl));
  G(a,()=>{ slice(X,Y,s,{type:'closed',hi:1,t,lamp:l,hl:0,hlL:l,win:w>0.02}); if(w<=.02){ G(.9,()=>{ rr(X+60*s,Y+50*s,120*s,112*s,6,null,P.cut,5); ctx.setLineDash([12,10]); rr(X+60*s,Y+50*s,120*s,112*s,6,null,P.ink,4); ctx.setLineDash([]); }); }
    if(w<1) G(1-w,()=>smoke(pathFrom(X,Y,s,SM_RISE),22,t,B[3]-2,1,16,62,.45)); if(w>0){ smoke(pathFrom(X,Y,s,[[250,196],[262,100],[236,20],[176,30],[120,104]]),20,t,B[3]-4,w,13,38,.6); ctx.save(); ctx.globalAlpha*=w; rr(X+54*s,Y+44*s,132*s,140*s,10,null,C.point,9); ctx.restore(); }
    label('HALL STAYS CLEAR',760,706,eo(at(t,ti)),28); tagBox('WINDOW',160,1312,C.point,C.chalk,32,prog(t,tw-.1,tw+.2)); tagBox('LIGHT',380,1312,C.point,C.chalk,32,prog(t,tl-.1,tl+.2)); });
});
// s5 L05: the middle way: a wide opening seen from the hall side, with a sliding door that shuts on "shut"
S('s5',B[4],B[5],t=>{ const a=eo(prog(t,B[4],B[4]+.25)), to=W('L05','wide'), td=W('L05','sliding'), th=W('L05','shut'), sh=eio(prog(t,th-.55,th+.15)), o=eo(at(t,to)), d=eo(at(t,td));
  kicker('The middle way, seen from the hall',t,B[4]+.1); headline([['Open it. |',false],['Or shut it.',true]],t,B[4]+.12,108,104);
  G(a,()=>{ const x=72,y=664,w=936,h=640, ox=150,oy=744,ow=640,oh=476;
    shade(()=>rr(x,y,w,h,8,P.hall),12,18,28,.5); ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip(); box(x,y+h-84,w,84,P.floor,null); for(let k=0;k<12;k++) line([[x+k*86,y+h-84],[x+k*86-30,y+h]],P.floor2,4); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(ox,oy,ow,oh); ctx.clip(); ctx.translate(ox-10,oy-44); ctx.scale(1.5,1.44); box(0,0,460,420,P.wall,null); for(let yy=126;yy<238;yy+=28) for(let xx=0;xx<460;xx+=44) box(xx,yy,44,28,(xx/44+yy/28)%2<1?'#eadfc9':'#f6eedf','#d8caae',1.5); win(60,60,92,86,1,1); lampC(236,1,24); rr(330,64,86,58,4,P.wood,P.woodDk,3); counter(14,420); stove(196,t,true); box(0,FL,460,60,P.floor2,null); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(ox,oy,ow,oh); ctx.clip(); smoke([[ox+370,oy+238],[ox+372,oy+150],[ox+330,oy+70],[ox+230,oy+90],[ox+140,oy+110]],16,t,B[4]-4,1,16,50,.5); ctx.restore();
    ctx.save(); ctx.lineWidth=16; ctx.strokeStyle=o>.3&&sh<.5?C.point:P.white; ctx.strokeRect(ox,oy,ow,oh); ctx.restore(); box(ox,oy-22,w-(ox-x)-24,16,P.steelDk,P.ink,3);
    if(d>0||1){ const DW=ow+12, X0=ox+ow+8, dx=lerp(X0,ox-6,sh); G(lerp(.5,1,d),()=>{ ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip(); ctx.beginPath(); rr(dx,oy-10,DW,oh+12,4,'rgba(169,211,230,0.38)'); ctx.strokeStyle=d>.3?C.point:P.woodDk; ctx.lineWidth=16; ctx.strokeRect(dx+8,oy-2,DW-16,oh-4); for(const k of [1/3,2/3]) line([[dx+DW*k,oy],[dx+DW*k,oy+oh-8]],d>.3?C.point:P.woodDk,9); line([[dx+DW*.1,oy+oh*.62],[dx+DW*.24,oy+oh*.3]],'rgba(255,255,255,.8)',7); rr(dx+24,oy+oh*.48,12,70,6,P.white,P.ink,3); ctx.restore(); }); }
    label('WIDE OPENING',360,oy+oh+44,o*(1-prog(t,td-.15,td+.05)),30); tagBox(sh>.6?'DOOR SHUT':'SLIDING DOOR',sh>.6?470:640,oy+oh+44,C.point,C.chalk,32,prog(t,td-.05,td+.25)); });
});
S('s6',B[5],B[6],t=>{ headline([['Save this before |',false],['you freeze your plan.',true]],t,B[5]+.1,92,98,470); const a=eo(prog(t,B[5],B[5]+.3));
  G(a*.55,()=>{ slice(140,650,.8,{type:'open',t}); slice(140,976,.8,{type:'closed',t}); }); bookmark(t,540,968,1);
  G(a,()=>txt('Education only. General guidance; check with your architect.',540,1350,`400 28px ${SANS}`,C.chalk2,'center')); });
