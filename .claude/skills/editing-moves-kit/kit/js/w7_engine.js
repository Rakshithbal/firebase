// Engine for the seven-wonders reel: merged parts that rise in the shader, procedural stone and land, sky, haze, contact shading.
import * as THREE from 'three';
import {W,H,PI,TAU,cl,mix,hash} from './core.js';
export const V=(x,y,z)=>new THREE.Vector3(x,y,z), SS=1.5;
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>hash(a*57.3+b*131.9);return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v)};
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=noise(x,y)*a;x=x*2.03+7.1;y=y*2.03+3.7;a*=.5}return s};
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};

const NOISE=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;
const SKY=`uniform vec3 zen,hor,sunC,cloudC;uniform vec3 sunD;uniform float cloud,uT;
vec3 haze(vec3 d){float s=max(dot(d,sunD),0.);return hor+sunC*(pow(s,6.)*.30+pow(s,40.)*.35);}
vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(haze(d),zen,1.-exp(-y*3.4));float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,900.)*6.+pow(s,60.)*.25);
 if(cloud>0.&&d.y>.005){vec2 q=d.xz/(d.y+.12)*1.15;float n=fb(vec3(q+uT*.012,1.7))*.62+fb(vec3(q*2.7+uT*.02,5.))*.38;float k=smoothstep(.60-cloud*.22,.86-cloud*.12,n);float l=fb(vec3((q+sunD.xz*.16)*1.6,1.7));vec3 cc=mix(cloudC*1.12+sunC*pow(s,8.)*.5,cloudC*.62+zen*.18,smoothstep(.35,.72,l));c=mix(c,cc,k*smoothstep(.0,.16,d.y)*.92);}
 return c;}`;

export const T={value:0};              // seconds since this wonder began
// one material for everything. b=[blockW,blockH,joint strength], n=[noise scale,strength,vertical streaks], land: mix grass and rock by slope
export const mat=(o={})=>{
  const b=o.b||[0,0,0],n=o.n||[.25,.35,0],m=new THREE.MeshStandardMaterial({color:o.c||'#fff',vertexColors:o.vc!==false,roughness:o.rough??.92,metalness:o.metal||0,side:o.side||THREE.FrontSide});
  const vtx=s=>s.replace('#include <common>',`#include <common>\nattribute vec2 aR;uniform float uT;varying vec3 vP;varying vec3 vNo;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   {float u=clamp((uT-aR.x)/.85,0.,1.),q=u-1.;float k=u<=0.?0.:1.+2.0*q*q*q+1.0*q*q;transformed.y-=(1.-k)*aR.y;}
   #ifdef USE_INSTANCING
    vP=(instanceMatrix*vec4(position,1.)).xyz;
   #else
    vP=position;
   #endif`);
  m.onBeforeCompile=s=>{s.uniforms.uT=T;s.uniforms.uB={value:V(...b)};s.uniforms.uN={value:V(...n)};s.uniforms.rock={value:new THREE.Color(o.rock||'#777')};s.uniforms.wet={value:new THREE.Color(o.accent||o.rock||'#777')};
   s.vertexShader=vtx(s.vertexShader).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvNo=normal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vP;varying vec3 vNo;uniform vec3 uB,uN,rock,wet;${NOISE}
    float gH;vec3 gC;
    void detail(){vec3 p=vP,nn=normalize(vNo);gC=vec3(1.);gH=0.;float a=fb(p*uN.x),f=fb(p*uN.x*6.3+3.);gC*=1.+uN.y*(a-.47)*1.5+uN.y*(f-.47)*.9;gH+=f*.10*uN.y;
     if(uB.y>0.){vec2 t=length(nn.xz)>.3?normalize(vec2(-nn.z,nn.x)):vec2(1,0);vec2 q=length(nn.xz)>.3?vec2(dot(p.xz,t),p.y):p.xz;vec2 g=q/vec2(max(uB.x,.01),uB.y);float r=floor(g.y);g.x+=mod(r,2.)*.5;float fw=max(fwidth(q.y)/uB.y,.0001),fd=1.-smoothstep(.22,.75,fw);vec2 e=abs(fract(g)-.5);float w=.035+fw*.7;float j=smoothstep(.5-w,.5,e.y);if(uB.x>0.)j=max(j,smoothstep(.5-w*uB.y/uB.x,.5,e.x));float id=h31(vec3(uB.x>0.?floor(g.x):0.,r,2.));gC*=1.+(id-.5)*uB.z*.55*fd;gC*=1.-j*uB.z*.62*fd;gH-=j*uB.z*.10*fd;}
     if(uN.z>0.){float s=fb(vec3(p.x*.7,p.y*.09,p.z*.7));gC*=1.-uN.z*smoothstep(.45,.75,s)*(1.-abs(nn.y));}}`)
   .replace('#include <color_fragment>',`#include <color_fragment>\ndetail();
    ${o.land?`{float sl=1.-normalize(vNo).y;float e=fb(vP*.09)+.6*(fb(vP*.6)-.5);float k=smoothstep(${o.land[0]},${o.land[1]},sl+(e-.5)*${o.land[2]});vec3 rk=mix(rock,wet,smoothstep(.35,.65,fb(vec3(vP.x*.05,vP.y*.35,vP.z*.05))));diffuseColor.rgb=mix(diffuseColor.rgb,rk,k);}`:''}
    ${o.strata?`{float w=vP.y*.55+fb(vP*.09)*5.;float q=fb(vec3(w*1.3,1.,2.))*.6+fb(vec3(w*5.,3.,vP.x*.02))*.4;diffuseColor.rgb*=mix(vec3(.72,.60,.58),vec3(1.22,1.10,1.02),smoothstep(.3,.65,q));float v=smoothstep(.5,.78,fb(vec3(vP.x*.35,vP.y*.045,vP.z*.35)))*smoothstep(${o.strata[0]},${o.strata[1]},vP.y);diffuseColor.rgb=mix(diffuseColor.rgb,wet,v*.8);}`:''}
    diffuseColor.rgb*=gC;`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),R1=cross(Y,normal),R2=cross(normal,X);float D=dot(X,R1);float hx=dFdx(gH),hy=dFdy(gH);float dd=length(vViewPosition);normal=normalize(abs(D)*normal-sign(D)*(hx*R1+hy*R2)*${(o.bump??1).toFixed(2)}*clamp(1.4-dd/${(o.far||320).toFixed(1)},0.,1.));}`)};
  m.customProgramCacheKey=()=>JSON.stringify([!!o.land,o.land,o.strata,o.bump,o.far]);
  m.dep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});m.dep.onBeforeCompile=s=>{s.uniforms.uT=T;s.vertexShader=vtx(s.vertexShader)};
  return m};

// collects parts, one mesh per material
export class Parts{constructor(){this.k={}}
 add(key,geo,o={}){const k=this.k[key]||(this.k[key]={p:[],n:[],c:[],r:[],i:[]}),g=geo.clone();if(o.s)g.scale(...(Array.isArray(o.s)?o.s:[o.s,o.s,o.s]));if(o.r){g.rotateX(o.r[0]);g.rotateZ(o.r[2]);g.rotateY(o.r[1])}if(o.p)g.translate(...o.p);if(o.yaw)g.rotateY(o.yaw);if(o.o)g.translate(...o.o);
  if(!g.attributes.normal)g.computeVertexNormals();const P=g.attributes.position,N=g.attributes.normal,b=k.p.length/3,c=new THREE.Color(o.c||'#ffffff');g.computeBoundingBox();const h=o.fix?0:(o.h??(g.boundingBox.max.y-(o.g||0)+2));
  for(let i=0;i<P.count;i++){k.p.push(P.getX(i),P.getY(i),P.getZ(i));k.n.push(N.getX(i),N.getY(i),N.getZ(i));k.c.push(c.r,c.g,c.b);k.r.push(o.d||0,h)}
  if(g.index)for(const i of g.index.array)k.i.push(b+i);else for(let i=0;i<P.count;i++)k.i.push(b+i);return this}
 done(S,mats){for(const key in this.k){const k=this.k[key],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(k.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(k.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(k.c,3));g.setAttribute('aR',new THREE.Float32BufferAttribute(k.r,2));g.setIndex(new THREE.Uint32BufferAttribute(k.i,1));if(!mats[key])throw Error('no material '+key);put(S,g,mats[key])}this.k={}}}
export const put=(S,g,m,sh=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=sh;o.frustumCulled=false;if(m.dep)o.customDepthMaterial=m.dep;S.add(o);return o};
// shapes
export const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d), cyl=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n), sph=(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b), lathe=(pts,n=48)=>new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(...p))).getPoints(pts.length*6),n), latheL=(pts,n=32)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),n);
export const hexa=q=>{const F=[[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],p=[];for(const [a,b,c,d] of F)for(const i of [a,b,c,a,c,d])p.push(...q[i]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();return g}; // 0-3 top ring (counter-clockwise from above), 4-7 the same corners at the bottom
export const frus=(w0,d0,w1,d1,h)=>{const r=(w,d,y)=>[[-w/2,y,d/2],[w/2,y,d/2],[w/2,y,-d/2],[-w/2,y,-d/2]];return hexa([...r(w1,d1,h),...r(w0,d0,0)])};
export const arch=(sh,w,h,kind='round',x=0,y=0)=>{sh.moveTo(x-w/2,y);if(kind==='round'){sh.lineTo(x-w/2,y+h-w/2);sh.absarc(x,y+h-w/2,w/2,PI,0,true)}else if(kind==='point'){const q=h-w*.62;sh.lineTo(x-w/2,y+q);sh.bezierCurveTo(x-w/2,y+q+w*.34,x-w*.22,y+h-w*.10,x,y+h);sh.bezierCurveTo(x+w*.22,y+h-w*.10,x+w/2,y+q+w*.34,x+w/2,y+q)}else{sh.lineTo(x-w/2,y+h);sh.lineTo(x+w/2,y+h)}sh.lineTo(x+w/2,y);sh.lineTo(x-w/2,y);return sh};
export const holed=(w,h,d,hs,seg=9)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.lineTo(-w/2,0);for(const [aw,ah,k,x=0,y=.01] of hs)s.holes.push(arch(new THREE.Path(),aw,ah,k,x,y));return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:seg})};
export const plate=(w,h,k,d=.1)=>new THREE.ExtrudeGeometry(arch(new THREE.Shape(),w,h,k),{depth:d,bevelEnabled:false,curveSegments:9});
export const poly=(pts,d)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})};

const lines=L=>{const o=[];for(const [a,b,s] of L){const n=Math.max(1,Math.round((b-a)/s));for(let i=0;i<n;i++)o.push(a+(b-a)*i/n)}o.push(L[L.length-1][1]);return o};
// land: h(x,z) final height, h0 the height before the terraces rise, col(x,z,y,ny,color)
export const land=(S,h,X,Z,m,col,h0,delay)=>{const xs=lines(X),zs=lines(Z),nx=xs.length,nz=zs.length,p=new Float32Array(nx*nz*3),r=new Float32Array(nx*nz*2),c=new Float32Array(nx*nz*3),ix=[];
 for(let j=0,k=0;j<nz;j++)for(let i=0;i<nx;i++,k++){const x=xs[i],z=zs[j],y=h(x,z);p[k*3]=x;p[k*3+1]=y;p[k*3+2]=z;if(h0){r[k*2]=delay(x,z);r[k*2+1]=y-h0(x,z)}if(i&&j){const a=k-nx-1,b=k-nx,d=k-1;ix.push(a,d,b,b,d,k)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(new THREE.Uint32BufferAttribute(ix,1));g.computeVertexNormals();const n=g.attributes.normal,q=new THREE.Color();for(let k=0;k<nx*nz;k++){col(p[k*3],p[k*3+2],p[k*3+1],n.getY(k),q);c[k*3]=q.r;c[k*3+1]=q.g;c[k*3+2]=q.b}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('aR',new THREE.BufferAttribute(r,2));return put(S,g,m)};
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),EU=new THREE.Euler();
export const many=(S,g,m,L)=>{if(!L.length)return;const o=new THREE.InstancedMesh(g,m,L.length),c=new THREE.Color();if(!g.attributes.color){g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3))}if(!g.attributes.aR)g.setAttribute('aR',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));L.forEach((a,i)=>{M4.compose(V(a.x,a.y,a.z),Q.setFromEuler(EU.set(a.rx||0,a.ry||0,a.rz||0)),V(a.sx??a.s,a.sy??a.s,a.sz??a.s));o.setMatrixAt(i,M4);o.setColorAt(i,c.set(a.c||'#fff').multiplyScalar(a.l??1))});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;if(m.dep)o.customDepthMaterial=m.dep;S.add(o);return o};
export const blob=(d=2,amp=.55,fr=1.9)=>{const g=new THREE.IcosahedronGeometry(1,d),v=g.attributes.position,q=(x,y,z)=>noise(x*fr+z*1.3+9,y*fr+z*.9+4);for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i),z=v.getZ(i),s=1-amp/2+q(x,y,z)*amp;v.setXYZ(i,x*s,y*s,z*s)}
 // smooth normals across shared points
 const n=new Float32Array(v.count*3),mp={};g.computeVertexNormals();for(let i=0;i<v.count;i++){const k=[v.getX(i),v.getY(i),v.getZ(i)].map(a=>a.toFixed(3)).join();(mp[k]=mp[k]||[]).push(i)}for(const k in mp){let a=0,b=0,c=0;for(const i of mp[k]){a+=g.attributes.normal.getX(i);b+=g.attributes.normal.getY(i);c+=g.attributes.normal.getZ(i)}const l=Math.hypot(a,b,c)||1;for(const i of mp[k]){n[i*3]=a/l;n[i*3+1]=b/l;n[i*3+2]=c/l}}g.setAttribute('normal',new THREE.BufferAttribute(n,3));return g};
export const leaf=()=>mat({n:[1.1,1.25,0],bump:9,rough:1,far:500});
export const people=(S,L,rise)=>{const m=mat({n:[1,.1,0]}),tops=['#e8e2d6','#a8543f','#3f5a78','#c99a4a','#54545a','#7a8c5a','#c9c3ba','#7d4a58','#f0ece2','#5f7f95'],legs=['#2e3440','#4a4238','#6b6455','#262629','#53607a'],skin=['#8a5f45','#a97a5a','#6b4632','#c79a78'];
 const join=l=>{const p=[],n=[];for(const g of l){const q=g.toNonIndexed();p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g},cp=(r,l,x,y,z,rx=0,rz=0)=>{const g=new THREE.CapsuleGeometry(r,l,4,8);g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);return g};
 const leg=join([cp(.085,.70,-.10,.44,.07,.17),cp(.085,.70,.10,.44,-.07,-.17)]),tor=new THREE.CapsuleGeometry(.16,.36,5,10);tor.scale(1.12,1,.78);tor.translate(0,1.16,0);const top=join([tor,cp(.052,.50,-.245,1.12,.02,-.10,-.13),cp(.052,.50,.245,1.12,-.02,.12,.13)]),hd=sph(.115,10,8);hd.scale(.9,1.12,1);hd.translate(0,1.60,0);const hr=sph(.125,10,6);hr.scale(.93,.95,1.03);hr.translate(0,1.645,-.025);if(rise)for(const g of [leg,top,hd,hr])g.setAttribute('aR',new THREE.Float32BufferAttribute(Array(g.attributes.position.count).fill(rise).flat(),2)); // rise=[delay, depth] when they stand on something that rises

 const at=(a,i,c)=>({x:a[0],y:a[1],z:a[2],s:.94+hash(i+.31)*.14,ry:hash(i+.7)*TAU,c});many(S,leg,m,L.map((a,i)=>at(a,i,legs[i*3%5])));many(S,top,m,L.map((a,i)=>at(a,i,tops[i*7%10])));many(S,hd,m,L.map((a,i)=>at(a,i,skin[i*5%4])));many(S,hr,m,L.map((a,i)=>at(a,i,i%6===4?'#8c8782':'#1d1613')))};
// smooth surface from a distance function (naive surface nets)
export const nets=(f,[x0,y0,z0],[x1,y1,z1],s)=>{const nx=Math.ceil((x1-x0)/s)+1,ny=Math.ceil((y1-y0)/s)+1,nz=Math.ceil((z1-z0)/s)+1,D=new Float32Array(nx*ny*nz),id=new Int32Array(nx*ny*nz).fill(-1),I=(i,j,k)=>i+nx*(j+ny*k),P=[],ix=[];
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)D[I(i,j,k)]=f(x0+i*s,y0+j*s,z0+k*s);
 const C=[...Array(8)].map((_,q)=>[q&1,q>>1&1,q>>2]),Eg=[];for(let a=0;a<8;a++)for(const b of [1,2,4])if(!(a&b))Eg.push([a,a|b]);
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;for(let q=0;q<8;q++)if(D[I(i+C[q][0],j+C[q][1],k+C[q][2])]<0)m|=1<<q;if(!m||m===255)continue;let x=0,y=0,z=0,n=0;for(const [a,b] of Eg)if((m>>a&1)!==(m>>b&1)){const A=C[a],B=C[b],da=D[I(i+A[0],j+A[1],k+A[2])],db=D[I(i+B[0],j+B[1],k+B[2])],t=da/(da-db);x+=A[0]+(B[0]-A[0])*t;y+=A[1]+(B[1]-A[1])*t;z+=A[2]+(B[2]-A[2])*t;n++}id[I(i,j,k)]=P.length/3;P.push(x0+(i+x/n)*s,y0+(j+y/n)*s,z0+(k+z/n)*s)}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=D[I(i,j,k)]<0;if(a!==D[I(i+1,j,k)]<0)quad(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],a);if(a!==D[I(i,j+1,k)]<0)quad(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],a);if(a!==D[I(i,j,k+1)]<0)quad(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],a)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(new THREE.Uint32BufferAttribute(ix,1));g.computeVertexNormals();return g};

/* ---- picture ---- */
let R,rt,ao,rf,quad,qs,qc,mAO,mOut;
const FS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const VIEW='uniform sampler2D tD;uniform mat4 iP;vec3 vp(vec2 u){float d=texture2D(tD,u).x;vec4 p=iP*vec4(vec3(u,d)*2.-1.,1.);return p.xyz/p.w;}';
export const setup=()=>{if(R)return;R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
 const w=W*SS,h=H*SS;rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4});rt.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);ao=new THREE.WebGLRenderTarget(W,H,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});rf=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:4});
 qs=new THREE.Scene();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
 mAO=new THREE.ShaderMaterial({uniforms:{tD:{value:rt.depthTexture},iP:{value:null},pr:{value:null},rad:{value:4}},vertexShader:FS,fragmentShader:`varying vec2 v;uniform mat4 pr;uniform float rad;${VIEW}
  float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){vec3 p=vp(v);if(texture2D(tD,v).x>=1.){gl_FragColor=vec4(1.);return;}vec2 e=1./vec2(${W}.,${H}.);vec3 a=vp(v+vec2(e.x,0.))-p,b=p-vp(v-vec2(e.x,0.)),c=vp(v+vec2(0.,e.y))-p,d=p-vp(v-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
   float s=0.,r0=ign(gl_FragCoord.xy)*6.2832,j=ign(gl_FragCoord.yx+7.);for(int q=0;q<2;q++){float R_=q==0?rad:rad*.28;vec2 px=R_*vec2(pr[0][0],pr[1][1])*.5/-p.z;for(int i=0;i<14;i++){float f=(float(i)+j)/14.,t=float(i)*2.39996+r0;vec3 w=vp(v+vec2(cos(t),sin(t))*px*f)-p;float l=length(w);s+=max(dot(n,w)/max(l,1e-4)-.09,0.)*smoothstep(R_*1.6,0.,l);}}
   gl_FragColor=vec4(vec3(clamp(1.-s/28.*2.5,0.,1.)),1.);}`});
 mOut=new THREE.ShaderMaterial({uniforms:{tC:{value:rt.texture},tA:{value:ao.texture},tD:{value:rt.depthTexture},iP:{value:null},cw:{value:null},zen:{value:0},hor:{value:0},sunC:{value:0},cloudC:{value:0},sunD:{value:0},cloud:{value:0},uT:T,fog:{value:0},ex:{value:1},puff:{value:0},ps:{value:1},cp:{value:0}},vertexShader:FS,fragmentShader:`varying vec2 v;uniform sampler2D tC,tA;uniform mat4 cw;uniform vec3 fog,cp;uniform float ex,puff,ps;${NOISE}${SKY}${VIEW}
  vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec3 c=texture2D(tC,v).rgb;float dz=texture2D(tD,v).x;vec3 p=vp(v);vec3 d=normalize((cw*vec4(p,0.)).xyz);
   if(dz<1.){float a=0.;vec2 e=1./vec2(${W}.,${H}.);for(int i=-2;i<2;i++)for(int j=-2;j<2;j++)a+=texture2D(tA,v+(vec2(i,j)+.5)*e).r;a/=16.;c*=mix(vec3(.42,.39,.39),vec3(1.),a);
    float l=length(p),y=cp.y+d.y*l,hh=exp(-max(y-fog.z,0.)*fog.y);float hm=exp(-max(cp.y-fog.z,0.)*fog.y);float f=1.-exp(-pow(l*fog.x,1.35)*mix(hh,hm,.35));f=min(f/.93,1.);c=f>.995?haze(d):mix(c,haze(d),max(f,0.));}
   if(puff>0.){vec2 q=(v-.5)*vec2(.5625,1.)*ps;float n=fb(vec3(q*3.,uT*.5+3.))*.65+fb(vec3(q*8.,uT*.7))*.35;float k=smoothstep(1.02-puff*1.25,1.30-puff*1.05,n+.22);vec3 w=mix(cloudC*.80+hor*.12,cloudC*1.22,smoothstep(.3,.65,n));c=mix(c,w,k);}
   c=aces(c*ex);c=pow(c,vec3(1./2.2));float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.10);c=mix(c,c*c*(3.-2.*c),.16);gl_FragColor=vec4(c,1.);}`})};
const lc=h=>{const c=new THREE.Color(h);return V(c.r,c.g,c.b)};
export const world=o=>{const S=new THREE.Scene(),u={zen:{value:lc(o.zen).multiplyScalar(o.skyGain||1)},hor:{value:lc(o.hor).multiplyScalar(o.skyGain||1)},sunC:{value:lc(o.sunC)},cloudC:{value:lc(o.cloudC||'#fff')},sunD:{value:V(...o.sun).normalize()},cloud:{value:o.cloud??.6},uT:T};
 const dome=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:`varying vec3 d;${NOISE}${SKY}void main(){vec3 q=normalize(d);gl_FragColor=vec4(q.y<0.?haze(q):sky(q),1.);}`}));dome.renderOrder=-10;dome.frustumCulled=false;S.add(dome);
 S.add(new THREE.HemisphereLight(o.hemi?.[0]||o.zen,o.hemi?.[1]||'#6a5a40',o.hemi?.[2]??2.2));const l=new THREE.DirectionalLight(o.lightC||o.sunC,o.light??4);l.castShadow=true;l.shadow.mapSize.set(4096,4096);const q=o.shadow||80,at=o.at||[0,0,0];Object.assign(l.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:1,far:q*6});l.position.copy(u.sunD.value).multiplyScalar(q*3).add(V(...at));l.target.position.set(...at);l.shadow.bias=-.0004;l.shadow.normalBias=q*.0011;l.shadow.radius=2;S.add(l,l.target);return {S,u,o}};
export const cam=new THREE.PerspectiveCamera(40,W/H,1,6000);
const mc=new THREE.PerspectiveCamera(40,W/H,1,6000);export const refl={t:{value:null}};
export const shoot=(w,pos,look,{fov=40,roll=0,puff=0,ps=1}={})=>{const {S,u,o}=w;cam.fov=fov;cam.near=o.near||1;cam.updateProjectionMatrix();cam.position.copy(pos);cam.lookAt(look);cam.rotateZ(roll);cam.updateMatrixWorld();
 if(w.mirror){mc.copy(cam);mc.position.set(pos.x,-pos.y,pos.z);mc.up.set(0,1,0);mc.lookAt(look.x,-look.y,look.z);mc.updateMatrixWorld();w.hide.forEach(q=>q.visible=false);R.setRenderTarget(rf);R.render(S,mc);w.hide.forEach(q=>q.visible=true);refl.t.value=rf.texture}
 R.setRenderTarget(rt);R.render(S,cam);quad.material=mAO;mAO.uniforms.iP.value=cam.projectionMatrixInverse;mAO.uniforms.pr.value=cam.projectionMatrix;mAO.uniforms.rad.value=o.ao||4;R.setRenderTarget(ao);R.render(qs,qc);
 const m=mOut.uniforms;for(const k of ['zen','hor','sunC','cloudC','sunD','cloud'])m[k].value=u[k].value;m.iP.value=cam.projectionMatrixInverse;m.cw.value=cam.matrixWorld;m.fog.value=V(...o.fog);m.ex.value=o.ex||1;m.puff.value=puff;m.ps.value=ps;m.cp.value=cam.position;quad.material=mOut;R.setRenderTarget(null);R.render(qs,qc);return R.domElement};
export const pool=(S,x0,x1,z0,z1,y=.02)=>{const g=new THREE.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-PI/2);g.translate((x0+x1)/2,y,(z0+z1)/2);const o=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{t:refl.t,uT:T},vertexShader:'varying vec4 q;varying vec3 p;void main(){p=position;q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q;}',fragmentShader:`varying vec4 q;varying vec3 p;uniform sampler2D t;uniform float uT;${NOISE}void main(){vec2 u=q.xy/q.w*.5+.5;u.y=1.-u.y;float a=n3(vec3(p.x*1.4,p.z*.55+uT*.5,uT*.4))-.5,b=n3(vec3(p.x*3.,p.z*1.2-uT*.4,uT*.5+9.))-.5;u+=vec2(a*.0022+b*.0012,a*.006+b*.002);vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*.80+vec3(.004,.010,.012),1.);}`}));o.frustumCulled=false;S.add(o);return o};
