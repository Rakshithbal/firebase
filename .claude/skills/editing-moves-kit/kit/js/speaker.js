// Stand-in presenter, drawn on its own layer so words can sit behind or in front.
// To use a real person: python cutout.py clip.mp4 0 8   then set  REAL.on=true, REAL.n=<number it prints>
import {E,cl,mix,seg,hash,wob,lin,rad,PI,W,H,img} from './core.js';
export const REAL={on:false,n:0,cache:{},async prep(t){if(!this.on)return;const i=Math.min(this.n-1,Math.floor(t*30));if(!this.cache[i]){this.cache={};this.cache[i]=await img(`assets/person/${String(i).padStart(4,'0')}.png`)}this.now=this.cache[i]}};
const limb=(c,a,b,w0,w1,col)=>{const d=Math.atan2(b[1]-a[1],b[0]-a[0])+PI/2,x=Math.cos(d),y=Math.sin(d);c.fillStyle=col;c.beginPath();c.moveTo(a[0]+x*w0,a[1]+y*w0);c.lineTo(b[0]+x*w1,b[1]+y*w1);c.arc(b[0],b[1],w1,d,d+PI,true);c.lineTo(a[0]-x*w0,a[1]-y*w0);c.arc(a[0],a[1],w0,d+PI,d,true);c.fill()};
const hand=(c,x,y,ang,sd,sk,open)=>{c.save();c.translate(x,y);c.rotate(ang);c.scale(1,sd);c.lineCap='round';c.fillStyle=lin(c,0,-40,40,50,sk[0],sk[1]);
 const f=(x0,y0,a,l,w)=>{c.strokeStyle=sk[2];c.lineWidth=w+3;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x0+Math.cos(a)*l*.55,y0+Math.sin(a)*l*.55,x0+Math.cos(a+.18)*l,y0+Math.sin(a+.18)*l);c.stroke();c.strokeStyle=sk[0];c.lineWidth=w;c.stroke()};
 f(18,30,1.05*mix(.6,1,open),46,19);[-.42,-.14,.12,.38].forEach((a,i)=>f(48,-26+i*17,a*open,[50,60,57,44][i],17));c.beginPath();c.ellipse(28,0,40,36,0,0,7);c.fill();c.restore()};
// (x,y) = middle of the head; s = size. o: shirt, hair, talk, handR/handL [x,y] in head units, look. Returns hand positions in page pixels.
export function speaker(c,x,y,s,t,o={}){
 if(REAL.on&&REAL.now){c.drawImage(REAL.now,0,0,W,H);return {R:[x+200*s,y+300*s],L:[x-200*s,y+300*s]}}
 const sk=o.skin||['#c98d63','#a96c46','#8a5536'],sh=o.shirt||['#cf9a2e','#a87418','#7d5410'],hr=o.hair||['#2d221d','#120c0a'];
 const nod=wob(t*1.4,3)*5,tilt=wob(t*.9,1)*.035,br=Math.sin(t*1.9)*3,talk=o.talk===false?0:cl(Math.abs(Math.sin(t*9.3)*Math.sin(t*4.1+1))*1.3-.1);
 const R=o.handR||[150+wob(t*1.5,2)*50,430+wob(t*1.9,5)*56],L=o.handL||[-140+wob(t*1.3,7)*46,470+wob(t*1.7,9)*48];
 c.save();c.translate(x,y);c.scale(s,s);
 // body
 c.save();c.translate(0,br);c.fillStyle=lin(c,-240,150,240,900,sh[0],sh[1],sh[2]);c.beginPath();c.moveTo(-66,142);c.bezierCurveTo(-150,168,-226,186,-246,290);c.lineTo(-252,1100);c.lineTo(252,1100);c.lineTo(246,290);c.bezierCurveTo(226,186,150,168,66,142);c.quadraticCurveTo(0,196,-66,142);c.fill();
 c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=5;c.lineCap='round';for(const [a,b,d,e,f,g] of [[-120,420,-60,470,-20,560],[110,400,70,480,40,520],[-150,620,-60,650,10,720],[160,640,90,680,60,760]]){c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(d,e,f,g);c.stroke()}
 c.fillStyle=lin(c,0,70,0,185,sk[2],sk[1]);c.beginPath();c.moveTo(-50,70);c.lineTo(-58,150);c.quadraticCurveTo(0,206,58,150);c.lineTo(50,70);c.fill();
 c.strokeStyle=sh[1];c.lineWidth=24;c.beginPath();c.moveTo(-72,146);c.quadraticCurveTo(0,216,72,146);c.stroke();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=4;c.beginPath();c.moveTo(-72,139);c.quadraticCurveTo(0,206,72,139);c.stroke();c.restore();
 // head
 c.save();c.translate(0,90+nod*.3);c.rotate(tilt);c.translate(0,-90+nod);
 c.fillStyle=hr[1];c.beginPath();c.ellipse(0,-40,104,98,0,0,7);c.fill();
 c.fillStyle=sk[1];for(const q of [-1,1]){c.beginPath();c.ellipse(q*89,8,16,27,q*.12,0,7);c.fill()}
 c.fillStyle=rad(c,-24,-20,170,sk[0],[.55,sk[0]],[1,sk[1]]);c.beginPath();c.moveTo(-86,-50);c.bezierCurveTo(-92,30,-78,82,-40,112);c.quadraticCurveTo(0,136,40,112);c.bezierCurveTo(78,82,92,30,86,-50);c.bezierCurveTo(70,-120,-70,-120,-86,-50);c.fill();
 c.fillStyle='rgba(60,25,10,.10)';c.beginPath();c.moveTo(86,-40);c.bezierCurveTo(92,30,78,82,40,112);c.quadraticCurveTo(20,126,6,126);c.bezierCurveTo(60,90,62,10,52,-60);c.fill();
 const bk=(t+.9)%2.9<.11?.08:1,lx=(o.look||0)*6+wob(t*.6,4)*2.5;for(const q of [-1,1]){const ex=q*36;c.save();c.translate(ex,-6);c.scale(1,bk);c.fillStyle='#f4ece4';c.beginPath();c.ellipse(0,0,17,10.5,0,0,7);c.fill();c.save();c.clip();c.fillStyle='#2b1a12';c.beginPath();c.arc(lx,0,9,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(lx+3,-3.5,2.7,0,7);c.fill();c.restore();c.strokeStyle='#22130d';c.lineWidth=4.5;c.beginPath();c.ellipse(0,1,18,12,0,PI*1.05,PI*1.95);c.stroke();c.restore();
  c.strokeStyle=hr[1];c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(ex-q*17,-33-talk*3);c.quadraticCurveTo(ex+q*4,-42-talk*5,ex+q*24,-31-talk*2);c.stroke()}
 c.strokeStyle=sk[2];c.lineWidth=5;c.beginPath();c.moveTo(6,6);c.quadraticCurveTo(17,36,2,41);c.quadraticCurveTo(-6,43,-11,38);c.stroke();
 const mo=3+talk*17;c.fillStyle='#4c1a18';c.beginPath();c.ellipse(0,72,25-talk*4,mo,0,0,7);c.fill();if(talk>.25){c.fillStyle='#f6efe8';c.beginPath();c.ellipse(0,72-mo*.55,15,mo*.3,0,0,7);c.fill()}c.strokeStyle='#a2574a';c.lineWidth=5.5;c.beginPath();c.ellipse(0,72,26-talk*4,mo+1,0,0,7);c.stroke();
 // hair
 c.fillStyle=lin(c,-90,-150,80,-20,hr[0],hr[1]);c.beginPath();c.moveTo(-97,-8);c.bezierCurveTo(-122,-80,-92,-158,-14,-160);c.bezierCurveTo(70,-170,122,-104,97,-8);c.bezierCurveTo(92,-34,88,-52,74,-66);c.bezierCurveTo(30,-52,-20,-62,-44,-88);c.bezierCurveTo(-58,-66,-84,-52,-97,-8);c.fill();
 c.strokeStyle='rgba(255,220,190,.10)';c.lineWidth=5;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-60+i*24,-140+Math.abs(i-2.5)*7);c.quadraticCurveTo(-30+i*22,-120,-40+i*26,-84+Math.abs(i-2)*3);c.stroke()}
 c.restore();
 // arms
 const arm=(q,P)=>{const S=[q*205,262+br],dx=P[0]-S[0],dy=P[1]-S[1],d=Math.min(Math.hypot(dx,dy),425),a=Math.atan2(dy,dx),L1=215,L2=212,k=Math.acos(cl((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1))*(cl((P[1]-90)/230)*2-1),el=[S[0]+Math.cos(a-q*k)*L1,S[1]+Math.sin(a-q*k)*L1],an=Math.atan2(P[1]-el[1],P[0]-el[0]);
  limb(c,S,el,54,46,lin(c,S[0]-50,S[1],S[0]+50,S[1]+60,sh[0],sh[1]));hand(c,P[0]-Math.cos(an)*12,P[1]-Math.sin(an)*12,an,q>0?-1:1,sk,1);limb(c,el,P,47,32,lin(c,el[0],el[1]-50,el[0],el[1]+50,sh[0],sh[1]));c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=6;c.beginPath();const px=Math.cos(an+PI/2)*31,py=Math.sin(an+PI/2)*31,wx=P[0]-Math.cos(an)*4,wy=P[1]-Math.sin(an)*4;c.moveTo(wx-px,wy-py);c.lineTo(wx+px,wy+py);c.stroke();return an};
 const aL=arm(-1,L),aR=arm(1,R);c.restore();
 return {R:[x+(R[0]+Math.cos(aR)*50)*s,y+(R[1]+Math.sin(aR)*50)*s],L:[x+(L[0]+Math.cos(aL)*50)*s,y+(L[1]+Math.sin(aL)*50)*s]}}
