// Blueprint scenes on the R60 engine: headline() orange italic = the one orange idea; everything else chalk/blue. Never a number.
const BP_SCENES = {
'T08-B': `TOPIC='MONSOON';
S('s1',0,T.total,t=>{
  kicker('Schedule · rainy months',t,-0.4);
  headline([['Rain? |',false],['No problem.',true]],t,-0.7,116,110,476,'600');
  const X=150, Y=760, CW=130, RH=108, ts=w_('start');
  for(let r=0;r<4;r++) for(let c=0;c<6;c++){ const x=X+c*CW, y=Y+r*RH; ctx.strokeStyle=C.chalk3; ctx.lineWidth=2; ctx.strokeRect(x,y,CW-10,RH-10);
    const k=prog(t,-1+((r*6+c)*0.02),-0.6+((r*6+c)*0.02)); if(k>0){ ctx.save(); ctx.globalAlpha*=k; ctx.fillStyle=C.chalk2; ctx.beginPath(); ctx.arc(x+44,y+42,15,0,7); ctx.arc(x+64,y+34,19,0,7); ctx.arc(x+82,y+44,13,0,7); ctx.fill();
      for(let i=0;i<3;i++) line([[x+44+i*16,y+64],[x+38+i*16,y+80]],C.blue,3); ctx.restore(); } }
  const pk=eo(prog(t,ts-0.1,ts+0.35)); if(pk>0){ ctx.save(); ctx.globalAlpha*=pk; ctx.strokeStyle=C.chalk; ctx.lineWidth=6; ctx.strokeRect(X-6,Y-6,CW+2,RH+2); ctx.restore(); outTag('START',X+60,Y-46,pk); }
});`,
'T08-C': `TOPIC='MONSOON';
S('s1',0,T.total,t=>{
  kicker('Section · foundation pit',t,-0.4);
  headline([['Day one: |',false],['a pool.',true]],t,-0.7,116,110,476,'600');
  const g=1, top=lerp(1240,820,eo(prog(t,w_('pit')-0.3,w_('swimming')+0.3)));
  line([[72,780],[250,780],[330,1240],[750,1240],[830,780],[1008,780]],C.chalk,4,g); hatch(72,780,178,24,C.chalk4); hatch(830,780,178,24,C.chalk4);
  if(top<1238){ ctx.save(); ctx.beginPath(); ctx.moveTo(250,780); ctx.lineTo(330,1240); ctx.lineTo(750,1240); ctx.lineTo(830,780); ctx.closePath(); ctx.clip(); ctx.fillStyle='rgba(143,179,218,0.32)'; ctx.fillRect(200,top,700,600);
    const pts=[]; for(let x=200;x<=900;x+=12) pts.push([x,top+Math.sin(x*0.03+t*4)*8]); line(pts,C.blue,3); ctx.restore(); }
  for(let i=0;i<12;i++){ const ph=(t*1.3+i*0.31)%1, x=110+i*80; line([[x,560+ph*170],[x-8,590+ph*170]],C.blue,2.5); }
  callout(745,1180,560,1320,'FOUNDATION PIT',prog(t,w_('foundation'),w_('foundation')+0.3),C.chalk,1);
  const cb=w_('cement'), sk=eo(prog(t,cb,cb+0.8)); if(t>cb-0.2){ ctx.save(); ctx.translate(560,lerp(top-40,top+30,sk)); ctx.rotate(-0.2-sk*0.4); ctx.globalAlpha*=clamp(prog(t,cb-0.2,cb+0.1));
    ctx.strokeStyle=C.chalk; ctx.lineWidth=4; ctx.fillStyle=C.ground2; ctx.beginPath(); ctx.roundRect(-70,-90,140,170,14); ctx.fill(); ctx.stroke(); mono('CEMENT',0,0,22,C.chalk2,'center',1,600); ctx.restore(); }
});`,
'T08-E': `TOPIC='MONSOON';
S('s1',0,T.total,t=>{
  kicker('Monsoon plan',t,-0.4);
  headline([['Rain? |',false],['Plan for it.',true]],t,-0.7,116,110,476,'600');
  const items=[['PROTECT THE PITS','protect'],['KEEP CEMENT + STEEL DRY','keep'],['COVER FRESH CONCRETE','cover'],['PLAN STAGES WITH YOUR ENGINEER','stages']];
  items.forEach(([lab,w],i)=>{ const tc=w_(w), y=800+i*150; const p=i===0?1:eo(prog(t,tc-0.2,tc+0.2)); outTag(lab,560,y,p,false,32); if(t>tc) check(110,y,46,C.chalk,7,prog(t,tc,tc+0.3)); });
});`,
};
if (typeof module !== 'undefined') module.exports = BP_SCENES;
