// Shared shader text: noise, evening sky, sun. Used by the picture and by the light baker, so both see the same evening.
import { SCENE as S } from './scene.js';
export const SUN = (() => { const a = S.sun.az * Math.PI / 180, e = S.sun.el * Math.PI / 180; return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)]; })(), v3 = (v) => `vec3(${v.map((x) => x.toFixed(5)).join(',')})`;
export const COMMON = /* glsl */`
const vec3 SUND = vec3(${SUN.map((v) => v.toFixed(6)).join(',')}); const vec3 SUNC = ${v3(S.sun.col)}; const vec3 RMIN = ${v3(S.room.min)}, RMAX = ${v3(S.room.max)}, PRB = ${v3(S.probe)}; const float OUTZ = ${S.outZ.toFixed(4)}; // beyond OUTZ (smaller z) is outdoors
float h1(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p,int n){ float a=.5,s=0.,t=0.; for(int i=0;i<n;i++){ s+=a*vn(p); t+=a; a*=.5; p=p.yzx*2.03+17.3; } return s/t; }
vec3 skyCol(vec3 d, float disc){ float y=max(d.y,0.), s=max(dot(d,SUND),0.); vec3 c=mix(vec3(.085,.150,.330),vec3(.62,.34,.21),exp(-y*4.2)); c=mix(c,vec3(1.25,.56,.20),exp(-y*7.)*(.35+.65*pow(s,2.)));
  c+=vec3(1.5,.66,.20)*(pow(s,5.)*.34+pow(s,40.)*.7*disc); if(disc>0.) c+=vec3(26.,16.,7.)*smoothstep(.99955,.99985,s);
  vec2 p=d.xz/(y+.16); float n=fbm(vec3(p*vec2(.9,1.9)+3.7,1.),5), e=smoothstep(.50,.72,n)*smoothstep(.02,.2,y); c=mix(c,mix(vec3(.34,.20,.24),vec3(1.7,.72,.34),clamp(.45+(n-.6)*-2.2+pow(s,3.)*.6,0.,1.)),e*.75);
  if(d.y<0.) c=mix(c,vec3(.20,.17,.10),smoothstep(0.,-.04,d.y)); return c; }
`;
