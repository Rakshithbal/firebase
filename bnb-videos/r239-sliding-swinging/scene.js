const SERIES='HONEST COMPARE';
// ---------- R239 drawings ----------
const TOPIC='WINDOWS';
const SLAM = W('L01','look');
const FRM='#dfe6ee', GLS='rgba(143,200,235,0.34)', SKY='#1d4a72';
const dot3=(x,y,r,f,s,w=4)=>{ ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle=f; ctx.fill(); if(s){ ctx.strokeStyle=s; ctx.lineWidth=w; ctx.stroke(); } ctx.restore(); };
function clipBox(x,y,w,h,f){ ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip(); f(); ctx.restore(); }
function outdoors(x,y,w,h){ box(x,y,w,h,SKY,null); clipBox(x,y,w,h,()=>{ ctx.fillStyle='#3a6a58'; for(const [a,b,r] of [[.1,1,.22],[.34,1.02,.26],[.62,1,.22],[.9,1.02,.28]]){ ctx.beginPath(); ctx.arc(x+a*w,y+b*h,r*w,0,7); ctx.fill(); } ctx.fillStyle='rgba(238,243,250,0.5)'; for(const [a,b] of [[.24,.2],[.7,.3]]){ ctx.beginPath(); ctx.ellipse(x+a*w,y+b*h,w*.11,h*.045,0,0,7); ctx.ellipse(x+(a+.08)*w,y+(b-.03)*h,w*.07,h*.04,0,0,7); ctx.fill(); } }); }
function pane(x,y,w,h,a=1){ G(a,()=>{ box(x,y,w,h,GLS,null); line([[x+w*.22,y+h*.66],[x+w*.6,y+h*.2]],'rgba(255,255,255,.75)',5); line([[x+w*.38,y+h*.72],[x+w*.72,y+h*.3]],'rgba(255,255,255,.5)',4); ctx.save(); ctx.strokeStyle=C.ground; ctx.lineWidth=20; ctx.strokeRect(x+9,y+9,w-18,h-18); ctx.strokeStyle=FRM; ctx.lineWidth=14; ctx.strokeRect(x+9,y+9,w-18,h-18); ctx.restore(); }); }
function surround(x,y,w,h){ box(x-22,y-22,w+44,h+44,'#5b7392',C.chalk,4); box(x-44,y+h+22,w+88,20,'#8b9bb0',C.chalk,4); }
// sliding window: p = how far the right pane has slid over the left one (0..1)
function sliding(x,y,w,h,p,o=0){ surround(x,y,w,h); outdoors(x,y,w,h); const hw=w/2, X=x+hw-(hw-10)*p; if(o>0) G(o,()=>{ box(X+hw+2,y,x+w-X-hw-2,h,'rgba(239,75,6,0.80)',null); });
  pane(x,y,hw+8,h); pane(X,y,hw,h); box(x,y,w,h,null,C.chalk,4); for(const k of [0,1]) line([[x+4,y+h-4-k*8],[x+w-4,y+h-4-k*8]],C.chalk2,2); const c=X+18; box(c-5,y+h*.44,10,h*.14,C.ground,C.chalk,2); }
// swinging window: two shutters hinged at the sides, opening outward and seen in perspective; p = 0 shut .. 1 open
function swinging(x,y,w,h,p,o=0){ surround(x,y,w,h); outdoors(x,y,w,h); if(o>0) G(o,()=>box(x,y,w,h,'rgba(239,75,6,0.80)',null)); const hw=w/2, a=p*1.38, c=Math.cos(a), d=Math.sin(a)*h*.10;
  for(const s of [0,1]){ const hx=s?x+w:x, ex=s? hx-hw*c : hx+hw*c; const q=[[hx,y],[ex,y+d],[ex,y+h-d],[hx,y+h]]; poly(q,GLS,C.ground,18); const m=(u,v)=>[lerp(hx,ex,u),lerp(lerp(y,y+d,u),lerp(y+h,y+h-d,u),v)]; if(c>.3){ line([m(.25,.66),m(.6,.2)],'rgba(255,255,255,.7)',5); line([m(.4,.74),m(.75,.3)],'rgba(255,255,255,.5)',4); } poly(q,null,FRM,13); dot3(lerp(hx,ex,.9),y+h*.52,7,C.ground,C.chalk,2); }
  box(x,y,w,h,null,C.chalk,4); for(const s of [0,1]) for(const v of [.16,.84]) box((s?x+w:x)-7,y+h*v-16,14,32,C.chalk,C.ground,2); }
function air(x0,y,len,t,col='#8fd0f2',a=1){ G(a,()=>{ const pts=[]; for(let i=0;i<=24;i++) pts.push([x0+len*i/24,y+Math.sin(i*.55-t*5)*9]); line(pts,col,7); const e=pts[24]; poly([[e[0]+22,e[1]],[e[0]-6,e[1]-15],[e[0]-6,e[1]+15]],col,null); }); }
// s1 HOOK: the two windows side by side; on "look" the open part is filled in
S('s1',B[0],B[1],t=>{
  kicker('Before you order',t,-.4); headline([['Half open |',false],['or full?',true]],t,-.7,118,112,474,'600');
  const m=eio(prog(t,.2,1.5)), k=.35+.65*m, p=eo(prog(t,SLAM-.04,SLAM+.16));
  sliding(96,740,390,430,k,p*.9); swinging(594,740,390,430,k,p*.9);
  outTag('SLIDING',291,1262,1,false,30); outTag('SWINGING',789,1262,1,false,30);
  tagBox('HOW MUCH OPENS?',540,690,C.point,C.chalk,40,prog(t,SLAM-.04,SLAM+.16));
});
// wall from above: openings in a brick wall, y = wall band
function wallPlan(y,h,x0,x1,g0,g1){ for(const [a,b] of [[x0,g0],[g1,x1]]){ box(a,y,b-a,h,'#5b7392',C.chalk,4); hatch(a,y,b-a,h,'rgba(238,243,250,0.35)',12,1,2); } }
// s2 L02: sliding, from the front and from above
S('s2',B[1],B[2],t=>{ const a=eo(prog(t,B[1],B[1]+.25)), th=W('L02','half'), ts=W('L02','space');
  kicker('Sliding, front view and from above',t,B[1]+.1); headline([['Opens half, |',false],['takes no space.',true]],t,B[1]+.12,98,98);
  const p=eio(prog(t,W('L02','opens')-.35,th+.2)), o=eo(at(t,th)), s=eo(at(t,ts));
  G(a,()=>{ sliding(250,672,580,330,.06+.94*p,o*.9); tagBox('OPEN HALF',684,838,C.point,C.chalk,30,prog(t,th,th+.3));
    wallPlan(1124,62,60,1020,250,830); mono('OUTSIDE',150,1106,22,C.blue,'center',1,600); mono('ROOM',146,1226,22,C.blue,'center',1,600);
    box(250,1126,580,58,C.ground,C.chalk2,2); const X=lerp(540,262,.06+.94*p); for(const [x,y] of [[256,1134],[X,1160]]){ box(x,y,288,18,'#8fc8eb',C.chalk,3); box(x,y-2,16,22,FRM,C.ground,2); box(x+272,y-2,16,22,FRM,C.ground,2); } line([[250,1155],[830,1155]],C.chalk3,2);
    G(lerp(.45,1,s),()=>{ box(330,1214,420,92,C.ground2,C.chalk,4); mono('TABLE FITS RIGHT HERE',540,1268,22,C.chalk,'center',1,600); }); if(s>0){ check(792,1262,50,C.chalk,11,s); } });
});
// s3 L03: swinging: full air, but the swing needs room
S('s3',B[2],B[3],t=>{ const a=eo(prog(t,B[2],B[2]+.25)), tf=W('L03','fully'), ta=W('L03','air'), tr=W('L03','room'), tw=W('L03','swing');
  kicker('Swinging, front view and from above',t,B[2]+.1); headline([['Opens fully, |',false],['needs room.',true]],t,B[2]+.12,98,98);
  const p=eio(prog(t,W('L03','opens')-.3,tf+.25)), ar=eo(at(t,ta,.5,.35)), r=eo(at(t,tr));
  G(a,()=>{ swinging(330,672,420,262,.08+.92*p); if(ar>0) for(const [y,d] of [[728,0],[802,.7],[876,1.4]]) air(356,y,300*ar,t+d,'#dff3fd',ar);
    const y=1216, h=58, g0=340, g1=740, L=200, th=(.06+.94*p)*1.5; wallPlan(y,h,60,1020,g0,g1); mono('OUTSIDE',150,1190,22,C.blue,'center',1,600); mono('ROOM',146,1322,22,C.blue,'center',1,600); line([[g0,y+10],[g1,y+10]],C.chalk3,2,1,[8,8]); box(g0,y+h-10,g1-g0,10,'#8b9bb0',C.chalk2,2);
    for(const s of [0,1]){ const hx=s?g1:g0, sg=s?-1:1; G(r,()=>{ ctx.beginPath(); ctx.moveTo(hx,y+6); ctx.arc(hx,y+6,L,s?Math.PI:-Math.PI/2+.02,s?Math.PI*1.5:0); ctx.closePath(); ctx.fillStyle='rgba(239,75,6,0.42)'; ctx.fill(); ctx.strokeStyle=C.point; ctx.lineWidth=6; ctx.setLineDash([16,10]); ctx.stroke(); ctx.setLineDash([]); });
      ctx.save(); ctx.translate(hx,y+6); ctx.rotate(-sg*th); box(s?-L:0,-9,L,18,'#8fc8eb',C.chalk,3); box(s?-L:L-16,-11,16,22,FRM,C.ground,2); ctx.restore(); dot3(hx,y+6,11,C.chalk,C.ground,3); }
    tagBox('ROOM TO SWING',540,1160,C.point,C.chalk,30,prog(t,tr,tr+.3));
    if(ar>0) G(ar,()=>{ for(const x of [440,540,640]){ const k=((t*.9+x*.01)%1); arrow(x,1184+k*26,x,1262+k*40,'#8fd0f2',8,1); } }); });
});
// s4 L04: the sill cut across: two tracks, dust and water, then the drain hole lets it out
S('s4',B[3],B[4],t=>{ const a=eo(prog(t,B[3],B[3]+.25)), td=W('L04','dust'), tr=W('L04','rain'), tc=W('L04','drain');
  kicker('The bottom track, cut across',t,B[3]+.1); headline([['Dust and rain |',false],['need a way out.',true]],t,B[3]+.12,96,98);
  const d=eo(at(t,td,.5)), r=eo(at(t,tr,.7)), h=eo(at(t,tc)), out=eio(prog(t,tc+.1,tc+1.3));
  G(a,()=>{ mono('OUTSIDE',150,690,26,C.blue,'center',1,600); mono('ROOM',936,690,26,C.blue,'center',1,600);
    masonry(300,1202,560,148,30); poly([[196,1176],[900,1156],[900,1202],[196,1208]],'#8b9bb0',C.chalk,4); hatch(300,1164,596,38,'rgba(6,22,42,0.3)',12,1,2);
    const X0=330, X1=850, fy=1140, wl=84;                       // sill channel
    const lev=r*(1-.94*out)*54; clipBox(X0+20,960,X1-X0-40,fy-960,()=>{ if(lev>1){ box(X0+20,fy-lev,X1-X0-40,lev,'rgba(99,180,226,0.85)',null); const pts=[]; for(let x=X0+20;x<=X1-20;x+=14) pts.push([x,fy-lev+Math.sin(x*.05+t*6)*3]); line(pts,'#dff3fd',5); } const q=rng(6); G(d,()=>{ for(let i=0;i<70;i++){ ctx.fillStyle=['#c7a877','#a98a5d','#dcc59c'][i%3]; ctx.beginPath(); ctx.arc(X0+26+q()*(X1-X0-52),fy-3-q()*12-(1-d)*120*q(),3+q()*5,0,7); ctx.fill(); } }); });
    poly([[X0,fy-170],[X0+20,fy-170],[X0+20,fy],[X1-20,fy],[X1-20,fy-210],[X1,fy-210],[X1,fy+22],[X0,fy+22]],FRM,C.ground,4);
    for(const x of [X0+150,X0+340]){ box(x-9,fy-wl,18,wl,FRM,C.ground,4); dot3(x,fy-wl,13,FRM,C.ground,4);                            // rail
      box(x-50,712,100,fy-wl-60-712+40,null,null); box(x-15,706,30,fy-wl-92-706,GLS,C.chalk,4); line([[x-5,730],[x-5,960]],'rgba(255,255,255,.7)',4);  // glass
      poly([[x-44,fy-wl-100],[x+44,fy-wl-100],[x+44,fy-wl+26],[x+26,fy-wl+26],[x+26,fy-wl-44],[x-26,fy-wl-44],[x-26,fy-wl+26],[x-44,fy-wl+26]],'#aebccb',C.ground,4); dot3(x,fy-wl-22,20,'#3a4a5c',C.chalk,4); dot3(x,fy-wl-22,6,C.chalk,null); }
    // rain on the outer face
    const q=rng(40); if(r>0) for(let i=0;i<26;i++){ const x=90+q()*220, y=720+((q()+t*1.5)%1)*380; G(r*.9,()=>line([[x,y],[x+9,y+30]],'#8fd0f2',5)); }
    // drain hole low in the outer wall of the channel
    if(h>0){ box(X0-5,fy-30,30,26,C.ink,C.point,6); ctx.save(); ctx.strokeStyle=C.point; ctx.lineWidth=9; ctx.beginPath(); ctx.arc(X0+10,fy-17,lerp(80,46,h),0,7); ctx.globalAlpha*=h; ctx.stroke(); ctx.restore(); }
    if(out>0){ line([[X0+30,fy-16],[X0-14,fy-14],[X0-34,fy+14],[X0-62,fy+44],[190,fy+48],[178,fy+190]],'#63b4e2',15,out); }
    tagBox('DRAIN HOLE',170,1040,C.point,C.chalk,26,prog(t,tc-.1,tc+.2)); G(d,()=>lab('DUST',X0+245,fy-106,22)); G(eo(at(t,W('L04','tracks'))),()=>{ callout(X0+340,fy-wl,898,1010,'TRACK',1,C.chalk,1); }); });
});
// s5 L05: one plan, two windows: open yard on the left, tight passage on the right
S('s5',B[4],B[5],t=>{ const a=eo(prog(t,B[4],B[4]+.25)), tw=W('L05','swinging'), ta=W('L05','air'), ts=W('L05','sliding'), tt=W('L05','tight');
  kicker('One house, from above',t,B[4]+.1); headline([['Choose |',false],['room by room.',true]],t,B[4]+.12,104,102);
  const w=eo(at(t,tw,.5)), s=eo(at(t,ts)), g=eo(at(t,tt));
  G(a,()=>{ const Y=668, H=640, WT=26, L=270, R=830, M=560;
    earth(60,Y,L-60,H,4,.5); mono('OPEN',158,Y+44,24,C.chalk,'center',1,600); mono('YARD',158,Y+78,24,C.chalk,'center',1,600); for(const [x,y,r] of [[120,1180,40],[178,1240,30]]){ dot3(x,y,r,'#3a6a58',C.chalk,3); for(let k=0;k<6;k++) line([[x,y],[x+Math.cos(k)*r*.8,y+Math.sin(k)*r*.8]],C.chalk2,2); }
    hatch(R+WT,Y,98,H,C.chalk4,16); box(R+WT+98,Y,40,H,null,null); masonry(R+WT+98,Y,40,H,26); ctx.save(); ctx.translate(R+WT+58,Y+118); ctx.rotate(-Math.PI/2); mono('NARROW GAP',0,0,22,C.chalk,'center',1,600); ctx.restore();
    const W1=[L,Y+220,WT,200], W2=[R,Y+220,WT,200]; box(L,Y,R+WT-L,H,'rgba(143,179,218,0.12)',null);
    for(const q of [[L,Y,WT,220],[L,Y+420,WT,220],[R,Y,WT,220],[R,Y+420,WT,220],[L,Y,R+WT-L,WT],[L,Y+H-WT,190,WT],[L+290,Y+H-WT,R+WT-L-290,WT],[M-13,Y,WT,440],[M-13,Y+560,WT,80]]){ box(...q,'#5b7392',C.chalk,3); hatch(...q,'rgba(238,243,250,0.35)',11,1,2); }
    mono('BEDROOM',422,Y+120,26,C.chalk,'center',1,600); mono('STUDY',702,Y+120,26,C.chalk,'center',1,600);
    box(330,Y+440,190,120,C.ground2,C.chalk2,3); box(342,Y+452,44,96,null,C.chalk2,2); line([[398,Y+440],[398,Y+560]],C.chalk2,2); box(640,Y+470,150,70,C.ground2,C.chalk2,3); box(690,Y+430,44,34,null,C.chalk2,3);
    // swinging: two leaves opening into the yard
    const col=w>.3?C.point:'#8fc8eb'; box(...W1,C.ground,C.chalk2,2); const th=(.12+.88*w)*1.45; for(const k of [0,1]){ const hy=k?Y+420:Y+220, sg=k?1:-1; if(w>0) G(w*.8,()=>{ ctx.beginPath(); ctx.moveTo(L+6,hy); ctx.arc(L+6,hy,100,k?Math.PI:Math.PI/2,k?Math.PI*1.5:Math.PI); ctx.closePath(); ctx.fillStyle='rgba(239,75,6,0.28)'; ctx.fill(); }); ctx.save(); ctx.translate(L+6,hy); ctx.rotate(sg*-1*th*-1*(k?-1:-1)); ctx.restore(); const an=k? -Math.PI/2-th : Math.PI/2+th; line([[L+6,hy],[L+6+Math.cos(an)*100,hy+Math.sin(an)*100]],C.ground,22); line([[L+6,hy],[L+6+Math.cos(an)*100,hy+Math.sin(an)*100]],col,14); dot3(L+6,hy,9,C.chalk,C.ground,3); }
    const ar=eo(at(t,ta,.5)); if(ar>0) for(const [y,d] of [[Y+276,0],[Y+322,.8],[Y+368,1.6]]) air(226,y,230*ar,t+d,'#8fd0f2',ar);
    // sliding: leaves stay inside the wall
    box(...W2,C.ground,C.chalk2,2); const c2=s>.3?C.point:'#8fc8eb', sl=eio(prog(t,ts,ts+.7))*88; box(R+3,Y+222,9,102,c2,C.chalk,2); box(R+14,Y+318-sl,9,102,c2,C.chalk,2);
    if(g>0) G(g,()=>{ arrow(R+WT+50,Y+300,R+WT+6,Y+300,C.chalk,5); arrow(R+WT+48,Y+300,R+WT+94,Y+300,C.chalk,5); });
    tagBox('SWINGING: AIR',396,Y+H+20,C.point,C.chalk,25,prog(t,tw-.1,tw+.2)); tagBox('SLIDING: TIGHT SPOT',786,Y+H+20,C.point,C.chalk,25,prog(t,ts-.1,ts+.2)); });
});
S('s6',B[5],B[6],t=>{ headline([['Save this before |',false],['you order windows.',true]],t,B[5]+.1,100,104,470); const a=eo(prog(t,B[5],B[5]+.3));
  G(a*.5,()=>{ sliding(110,770,380,400,.8); swinging(590,770,380,400,.9); }); bookmark(t,540,980,1);
  G(a,()=>txt('Education only. Check with your window supplier or engineer.',540,1322,`400 28px ${SANS}`,C.chalk2,'center')); });
