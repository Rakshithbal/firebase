// world.js: sky, sun, ground, neighbourhood, camera and post chain for the house-build reel.
// createWorld(THREE, {w,h}) -> { renderer, scene, camera, setTime(k), setMacro(on, dusk = 0), render(outlineObjects) } + extras (see return).
// Everything is a pure function of (k, macro, camera): seeded random only, fixed AO noise, fixed shadow frame. Units: feet (macro: inches).
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const OUTLINE = '#FF8A1E';
const LAYER = 30; // private camera layer used while drawing the outline mask
const rng = (seed = 7) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

export const NOISE = /* glsl */`
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
const mat2 RT = mat2(.8,.6,-.6,.8);
float fbm(vec2 p, int n){ float a = .5, s = 0., t = 0.; for(int i=0;i<8;i++){ if(i>=n) break; s += a*vn(p); t += a; a *= .5; p = RT*p*2.03 + 17.3; } return s/t; }
`;

// ---------- time of day: monotone cubic keys, smooth and without overshoot ----------
const KEYS = [
  //        elev  az   sunI  sunColour            zenith                 horizon               cloud light           cloud shade           glow  star  amb  expo  fogFar
  { k: 0.00, v: [44, 62, 5.2, 1.00, 0.93, 0.82, 0.030, 0.100, 0.290, 0.250, 0.420, 0.640, 0.98, 0.98, 0.98, 0.40, 0.48, 0.60, 0.00, 0.0, 1.25, 0.98, 900] },
  { k: 0.35, v: [27, 84, 4.9, 1.00, 0.85, 0.66, 0.032, 0.098, 0.275, 0.340, 0.430, 0.560, 1.02, 0.94, 0.84, 0.38, 0.43, 0.54, 0.00, 0.0, 1.35, 1.02, 850] },
  { k: 0.60, v: [12, 128, 4.6, 1.00, 0.71, 0.45, 0.034, 0.090, 0.245, 0.980, 0.520, 0.200, 1.70, 0.80, 0.32, 0.34, 0.20, 0.22, 0.00, 0.0, 1.55, 1.05, 1000] },
  { k: 0.74, v: [3, 164, 0.0, 1.00, 0.42, 0.16, 0.040, 0.062, 0.170, 0.900, 0.330, 0.140, 1.10, 0.36, 0.20, 0.20, 0.10, 0.18, 0.12, 0.0, 1.60, 1.08, 720] },
  { k: 0.85, v: [1, 172, 0.0, 1.00, 0.40, 0.15, 0.013, 0.044, 0.150, 0.190, 0.110, 0.200, 0.15, 0.14, 0.21, 0.040, 0.070, 0.145, 0.50, 0.12, 1.70, 1.05, 700] },
  { k: 1.00, v: [1, 172, 0.0, 1.00, 0.40, 0.15, 0.0026, 0.0095, 0.0330, 0.014, 0.027, 0.060, 0.012, 0.018, 0.034, 0.004, 0.010, 0.026, 1.00, 1.0, 1.70, 1.05, 700] },
];
const TRACKS = (() => { const n = KEYS.length, x = KEYS.map((q) => q.k); return KEYS[0].v.map((_, f) => { const y = KEYS.map((q) => q.v[f]), d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return (k) => { let i = 0; while (i < n - 2 && k > x[i + 1]) i++; const h = x[i + 1] - x[i], u = (k - x[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * y[i + 1] + (u3 - u2) * h * m[i + 1]; }; }); })();
const clamp01 = (x) => Math.max(0, Math.min(1, x)), smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------- outline: mask of the selection (visible part only) -> exact-distance dilate at full resolution, drawn after tone mapping ----------
class FinishPass extends Pass {
  constructor(THREE, scene, camera, w, h, depthTexture) {
    super(); this.THREE = THREE; this.scene = scene; this.camera = camera; this.objs = [];
    this.mask = new THREE.WebGLRenderTarget(w, h, { samples: 4, type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.maskMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, clipping: true, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false,
      uniforms: { tDepth: { value: depthTexture }, res: { value: new THREE.Vector2(w, h) }, nf: { value: new THREE.Vector2(1, 1000) } },
      vertexShader: `#include <common>
        #include <clipping_planes_pars_vertex>
        void main(){
        #include <begin_vertex>
        #include <project_vertex>
        #include <clipping_planes_vertex>
        }`,
      fragmentShader: `#include <clipping_planes_pars_fragment>
        uniform highp sampler2D tDepth; uniform vec2 res, nf;
        float lin(float d){ return nf.x*nf.y / (nf.y - d*(nf.y-nf.x)); }
        void main(){
        #include <clipping_planes_fragment>
        float s = lin(texture2D(tDepth, gl_FragCoord.xy/res).x), z = lin(gl_FragCoord.z);
        gl_FragColor = vec4(z > s + max(.04, s*.004) ? 0. : 1., 1., 0., 1.); } // r: visible part, g: whole silhouette` });
    this.clipMats = new Map();
    this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { tDiffuse: { value: null }, tMask: { value: this.mask.texture }, res: { value: new THREE.Vector2(w, h) }, uOn: { value: 0 }, uW: { value: 3.4 },
        uCol: { value: new THREE.Vector3(255 / 255, 138 / 255, 30 / 255) }, uVig: { value: 0.16 }, uSat: { value: 1.0 }, uCon: { value: 0.16 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse, tMask; uniform vec2 res; uniform float uOn, uW, uVig, uSat, uCon; uniform vec3 uCol;
        float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
        #define MK(q) texture2D(tMask, (vec2(q)+1.)/res).r
        void main(){ vec3 c = clamp(texture2D(tDiffuse, vUv).rgb, 0., 1.);
          c = mix(c, c*c*(3.-2.*c), uCon); float l = dot(c, vec3(.2126,.7152,.0722)); c = clamp(mix(vec3(l), c, uSat), 0., 1.);
          vec2 q = vUv - .5; c *= 1. - uVig*smoothstep(.25,.8,length(q*vec2(.9,1.)));
          if (uOn > 0.) { ivec2 p = ivec2(gl_FragCoord.xy), hi = ivec2(res) - 1; float o = 0.;
            for (int y=-4;y<=4;y++) for (int x=-4;x<=4;x++) { float d = length(vec2(x,y)); if (d > uW+.5) continue;
              o = max(o, MK(clamp(p+ivec2(x,y), ivec2(0), hi)) * clamp(uW + .5 - d, 0., 1.)); }
            o *= 1. - MK(p);
            // something thin (a string, a railing bar) crossing the part must not get its own outline: skip when the part shows on both sides
            if (o > 0. && texelFetch(tMask, p, 0).g > .5) { bool thin = false; for (int k=0;k<4;k++) { ivec2 dr = k==0 ? ivec2(1,0) : k==1 ? ivec2(0,1) : k==2 ? ivec2(1,1) : ivec2(1,-1); bool a = false, b = false;
              for (int j=1;j<=16;j++) { a = a || texelFetch(tMask, clamp(p+dr*j, ivec2(0), hi), 0).r > .5; b = b || texelFetch(tMask, clamp(p-dr*j, ivec2(0), hi), 0).r > .5; } thin = thin || (a && b); } if (thin) o = 0.; }
            c = mix(c, uCol, o*uOn); }
          c += (h(gl_FragCoord.xy) + h(gl_FragCoord.xy + 71.7) - 1.) / 255.; gl_FragColor = vec4(c, 1.); }` });
    this.fsq = new FullScreenQuad(this.mat);
  }
  render(renderer, writeBuffer, readBuffer) {
    const picked = []; const seen = new Set();
    for (const o of this.objs) o && o.traverse((m) => { if (m.isMesh && !m.userData.noOutline && !seen.has(m)) { seen.add(m); picked.push(m); } });
    this.mat.uniforms.uOn.value = picked.length ? 1 : 0;
    if (picked.length) {
      const cam = this.camera, camMask = cam.layers.mask; this.maskMat.uniforms.nf.value.set(cam.near, cam.far);
      const saved = picked.map((m) => [m, m.layers.mask, m.material]);
      for (const m of picked) { const src = Array.isArray(m.material) ? m.material[0] : m.material; let mm = this.maskMat;
        if (src.clippingPlanes && src.clippingPlanes.length) { mm = this.clipMats.get(src); if (!mm) { mm = this.maskMat.clone(); mm.uniforms = this.maskMat.uniforms; this.clipMats.set(src, mm); } mm.clippingPlanes = src.clippingPlanes; mm.clipIntersection = src.clipIntersection; }
        m.layers.enable(LAYER); m.material = mm; }
      cam.layers.set(LAYER); const bg = this.scene.background, ac = renderer.autoClear, cc = renderer.getClearColor(new this.THREE.Color()), ca = renderer.getClearAlpha();
      this.scene.background = null; renderer.autoClear = false; renderer.setRenderTarget(this.mask); renderer.setClearColor(0x000000, 0); renderer.clear();
      renderer.render(this.scene, cam);
      cam.layers.mask = camMask; this.scene.background = bg; renderer.autoClear = ac; renderer.setClearColor(cc, ca);
      for (const [m, l, mt] of saved) { m.layers.mask = l; m.material = mt; }
    }
    this.mat.uniforms.tDiffuse.value = readBuffer.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.fsq.render(renderer);
  }
}

// ---------- AO: same GTAO, but deterministic noise, honours clipping planes, and skips glows (additive or userData.noAO) ----------
function makeAO(THREE, scene, camera, w, h) {
  const R = Math.random, r = rng(4242); Math.random = r; let ao; try { ao = new GTAOPass(scene, camera, w, h); } finally { Math.random = R; }
  const clip = new Map();
  ao.overrideVisibility = () => {}; ao.restoreVisibility = () => {};
  ao.renderOverride = function (renderer, material, target) {
    const swapped = [], hidden = [];
    scene.traverseVisible((o) => { if (o.isPoints || o.isLine || o.isSprite) { hidden.push([o, o.layers.mask]); return; } if (!o.isMesh) return;
      const src = Array.isArray(o.material) ? o.material[0] : o.material;
      if (o.userData.noAO || src.blending === THREE.AdditiveBlending || (src.transparent && src.opacity < 0.05)) { hidden.push([o, o.layers.mask]); return; }
      let mm = material; const cl = src.clippingPlanes && src.clippingPlanes.length, ds = src.side !== THREE.FrontSide;
      const ap = src.userData.aoPatch; if (cl || ds || ap) { mm = clip.get(src); if (!mm) { mm = material.clone(); if (ap) { mm.onBeforeCompile = ap; mm.customProgramCacheKey = () => 'aoPatch'; } clip.set(src, mm); } mm.side = src.side; mm.clippingPlanes = src.clippingPlanes; mm.clipIntersection = src.clipIntersection; }
      swapped.push([o, o.material]); o.material = mm; });
    for (const [o] of hidden) o.layers.mask = 0;
    const cc = renderer.getClearColor(new THREE.Color()), ca = renderer.getClearAlpha(), ac = renderer.autoClear;
    renderer.setRenderTarget(target); renderer.autoClear = false; renderer.setClearColor(0x7777ff, 1); renderer.clear(); renderer.render(scene, camera);
    renderer.autoClear = ac; renderer.setClearColor(cc, ca);
    for (const [o, m] of swapped) o.material = m; for (const [o, l] of hidden) o.layers.mask = l;
  };
  return ao;
}

// ---------- sky ----------
function makeSky(THREE) {
  const V = () => ({ value: new THREE.Vector3() });
  const U = { uSun: V(), uSunCol: V(), uZen: V(), uHor: V(), uCL: V(), uCS: V(), uGnd: V(), uGlow: { value: 0 }, uStar: { value: 0 }, uEnv: { value: 0 }, uMacro: { value: 0 }, uDusk: { value: 0 }, uCT: { value: 0 }, uDisc: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vec4 w = modelMatrix*vec4(position,1.); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vD; uniform vec3 uSun, uSunCol, uZen, uHor, uCL, uCS, uGnd; uniform float uGlow, uStar, uEnv, uMacro, uDusk, uCT, uDisc;
      ${NOISE}
      float cloud(vec2 p){ vec2 w = vec2(fbm(p*1.3+3.1,4), fbm(p*1.3+9.7,4)) - .5; float b = fbm(p*vec2(.95,1.25) + w*.22, 5), m = fbm(p*.40+vec2(14.6,3.), 3), f = fbm(p*vec2(4.6,6.2) + w*.8, 5); return b*.62 + m*.38 + (f-.5)*.13; }
      vec3 sky(vec3 d){ float y = max(d.y, 0.), s = max(dot(d, uSun), 0.);
        vec3 c = mix(uZen, uHor, exp(-y*4.2)); c = mix(c, uHor*1.12, exp(-y*16.)*.6);
        c += uSunCol*(pow(s, 6.)*.05 + pow(s, 60.)*.18); if (uEnv < .5) c += uSunCol*vec3(1.,.72,.42)*(smoothstep(.99965,.99990,s)*uDisc + pow(s,900.)*uDisc*.10);
        float az = atan(d.x, d.z);
        vec3 city = vec3(.080,.040,.018)*(.55 + .35*sin(az*2.+1.1)*sin(az*3.+.4)) ; c += uGlow*(city*2.6*exp(-y*11.) + vec3(.009,.0075,.008)*exp(-y*4.5));
        if (uStar > 0. && uEnv < .5) { vec3 g = d*85., id = floor(g), r = h33(id); vec3 sp = normalize(id + .15 + .7*r); float a = length(cross(d, sp));
          float m = pow(r.x*r.y, 2.2); float st = exp(-a*a/(5.2e-7*(1.+1.2*m)))*step(.42, r.z)*(.06+1.5*m);
          c += uStar*st*mix(vec3(.75,.85,1.2), vec3(1.15,.95,.8), h21(id.xy+id.z))*smoothstep(.02,.28,y); }
        vec2 p = d.xz/(y+.13)*1.75 + vec2(1.3,6.4) + vec2(uCT, uCT*.25); float n = cloud(p), e = smoothstep(.515,.660,n);
        if (e > 0.) { float n2 = cloud(p + uSun.xz*.16 + vec2(0.,.02)); float lit = clamp(.62 + (n-n2)*3.2 - smoothstep(.62,.86,n)*.28, 0., 1.);
          vec3 cc = mix(uCS, uCL, lit) + uSunCol*pow(s, 8.)*.25 + uGlow*vec3(.010,.0065,.0045)*exp(-y*3.); float fade = smoothstep(.015,.16,y); c = mix(c, mix(uHor, cc, .35+.65*fade), e*.88*fade); }
        return c; }
      vec3 bokeh(vec3 d){ // macro backdrop: strongly defocused garden, wall and sky, fixed to the direction
        vec2 p = vec2(atan(d.x, d.z)*2.2, d.y*3.); float n = fbm(p*1.1+5., 3), n2 = fbm(p*1.7+21., 3);
        vec3 green = mix(vec3(.030,.055,.020), vec3(.16,.22,.07), smoothstep(.25,.75,n)); vec3 earth = mix(vec3(.17,.115,.075), vec3(.34,.25,.17), n2);
        vec3 far = mix(green, vec3(.50,.45,.38), smoothstep(.55,.72,n2)*.75);
        vec3 c = mix(earth, far, smoothstep(-.42,-.02,d.y+.12*(n-.5))); c = mix(c, vec3(.52,.68,.88), smoothstep(.10,.52,d.y+.25*(n2-.5)));
        for (int L=0; L<2; L++) { float sc = 2.6 + 1.7*float(L); vec2 g = p*sc + float(L)*7.3, id = floor(g), f = fract(g); for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) { vec2 o = vec2(x,y); vec2 r = vec2(h21(id+o), h21(id+o+31.7));
          float dd = length(o + .2 + .6*r - f), rad = .28 + .26*h21(id+o+5.); float on = step(.62, h21(id+o+77.)); c += on*vec3(.085,.085,.050)*(.4+.6*h21(id+o+9.))*(1.-smoothstep(rad*.35, rad*1.25, dd))*smoothstep(-.25,.02,d.y)*smoothstep(.55,.2,d.y); } }
        if (uDusk > 0.) { // dusk: the same garden in blue half light, a few warm windows far away
          float l = dot(c, vec3(.3,.55,.15)); vec3 q = mix(vec3(l), c, .35)*vec3(.16,.25,.46) + vec3(.010,.018,.042) + vec3(.05,.085,.18)*smoothstep(-.05,.55,d.y);
          vec2 g = p*1.5 + 3.7, id = floor(g), f = fract(g); for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) { vec2 o = vec2(x,y); vec2 r = vec2(h21(id+o+11.), h21(id+o+47.)); float dd = length(o + .2 + .6*r - f), rad = .20 + .14*h21(id+o+6.);
            q += step(.70, h21(id+o+91.))*vec3(.85,.44,.16)*.55*(1.-smoothstep(rad*.7, rad*1.15, dd))*smoothstep(-.30,-.05,d.y)*smoothstep(.40,.15,d.y); }
          c = mix(c, q, uDusk); }
        return c; }
      void main(){ vec3 d = normalize(vD); vec3 c;
        if (uMacro > .5) c = bokeh(d); else { c = sky(d); if (uEnv > .5) c = mix(c, uGnd, smoothstep(.01,-.05,d.y)); else if (d.y < 0.) c = mix(c, uHor, smoothstep(0.,-.02,d.y)); }
        gl_FragColor = vec4(max(c, 0.), 1.); }` });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1900, 48, 32), mat); mesh.frustumCulled = false; mesh.renderOrder = -100; mesh.name = 'sky'; mesh.userData.noAO = true; mesh.userData.noOutline = true;
  return { mesh, U };
}

// ---------- ground: one mesh, regions painted in the shader from world position (nothing to z-fight, nothing to tile) ----------
function makeGround(THREE) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; ${NOISE}
      float gRough = .95; float gH = 0.; float gFoot;
      float band(float d, float w, float aa){ return 1. - smoothstep(w - aa, w + aa, abs(d)); }
      // concrete pavers in running bond; returns joint mask (x) and tile id hash (y)
      vec2 pavers(vec2 p, vec2 sz, float jw){ float row = floor(p.y/sz.y); p.x += mod(row, 2.)*sz.x*.5 ; vec2 id = vec2(floor(p.x/sz.x), row); vec2 f = (fract(p/sz) - .5)*sz; vec2 e = sz*.5 - abs(f);
        vec2 aa = max(fwidth(vW.xz), .004); float jx = (1.-smoothstep(jw-aa.x, jw+aa.x, e.x))*min(1., jw*2.2/aa.x), jy = (1.-smoothstep(jw-aa.y, jw+aa.y, e.y))*min(1., jw*2.2/aa.y); return vec2(max(jx,jy), h21(id+3.)); }
      vec3 groundCol(vec3 w){ vec2 p = w.xz; float px = max(length(dFdx(p)), length(dFdy(p))); gFoot = px;
        float big = fbm(p*.045+2.,4), mid = fbm(p*.33+8.,5), fine = fbm(p*2.6,4), grit = fbm(p*17.,3);
        float df = 1.-smoothstep(.04,.35,px), dg = 1.-smoothstep(.01,.07,px);
        fine = mix(.5, fine, df); grit = mix(.5, grit, dg);
        // bare earth, Karnataka red-brown, trodden and dusty
        vec3 earth = mix(vec3(.205,.118,.070), vec3(.395,.262,.170), smoothstep(.28,.72, mid*.6+big*.4)); earth *= .80 + .40*fine; earth *= .78 + .44*grit; earth = mix(earth, vec3(.46,.36,.26), smoothstep(.56,.76,big)*.45);
        float speck = smoothstep(.70,.80, vn(p*13.))*df; earth = mix(earth, vec3(.40,.33,.25), speck*.20);
        // rough ground beyond the plot: dry grass over the same soil
        float g = smoothstep(.40,.60, fbm(p*.16+31.,5)*.65 + fine*.35); vec3 grass = mix(vec3(.105,.108,.045), vec3(.250,.215,.115), mid)*(.7+.6*fine)*(.75+.5*grit); vec3 wild = mix(mix(earth, vec3(.255,.205,.130), .55), grass, g*.75);
        float wob = (mid-.5)*2.2; float inPlot = smoothstep(.5,-.5, max(abs(w.x)-15.6, max(-w.z-20.6, w.z-24.)) + wob*.5); vec3 c = mix(wild, earth, inPlot); gH = (fine*.05 + grit*.016);
        // pavers: footpath and road, set out from the kerb lines
        float road = step(27., w.z)*step(w.z, 51.), path = step(20.6, w.z)*step(w.z, 26.4) + step(51.6, w.z)*step(w.z, 57.);
        if (road + path > 0.) { vec2 pv = road > 0. ? pavers(p - vec2(0.,27.), vec2(6.,3.), .035) : pavers((p - vec2(.7, w.z > 40. ? 51.6 : 20.6)).yx*vec2(1.,1.), vec2(1.94,1.94), .028);
          float t = pv.y; vec3 con = mix(vec3(.265,.258,.240), vec3(.390,.380,.355), smoothstep(.2,.8, mid*.55+t*.45)); con *= .86+.28*fine; con *= .88+.24*grit; con = mix(con, vec3(.36,.27,.19), smoothstep(.55,.75,fbm(p*.21+50.,5))*.40);
          con *= 1. - .16*smoothstep(.52,.80,fbm(p*.5+90.,5)); con = mix(con, vec3(.055,.050,.043), pv.x*.88); c = con; gRough = .88; gH = (grit*.006 + fine*.006 - pv.x*.03)*1.; }
        return c; }`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = groundCol(vW);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <normal_fragment_maps>', `{ vec3 dx = dFdx(vW), dy = dFdy(vW); float hx = dFdx(gH), hy = dFdy(gH); vec3 nW = vec3(0.,1.,0.); vec3 r1 = cross(dy, nW), r2 = cross(nW, dx); float det = dot(dx, r1);
          vec3 gr = sign(det)*(hx*r1 + hy*r2); vec3 pn = normalize(abs(det)*nW - gr*1.2*(1.-smoothstep(.03,.2,gFoot))); normal = normalize((viewMatrix*vec4(pn,0.)).xyz); }`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3200).rotateX(-Math.PI / 2), m); mesh.receiveShadow = true; mesh.name = 'ground'; return mesh;
}

// ---------- neighbourhood ----------
function makeHood(THREE, glow) {
  const g = new THREE.Group(); g.name = 'hood'; const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const bag = {}; const put = (k, x, y, z, sx, sy, sz, col, ry = 0) => (bag[k] ??= []).push([x, y, z, sx, sy, sz, col, ry]);
  const flush = (k, geo, mat, cast = true) => { const L = bag[k] || []; if (!L.length) return; const im = new THREE.InstancedMesh(geo, mat, L.length); L.forEach(([x, y, z, sx, sy, sz, col, ry], i) => { M4.compose(new THREE.Vector3(x, y, z), Q.setFromAxisAngle(Y, ry), new THREE.Vector3(sx, sy, sz)); im.setMatrixAt(i, M4); im.setColorAt(i, C.set(col)); });
    im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; g.add(im); return im; };
  // kerbs, laid as 3 ft stones (raised, so they sit clear of the ground plane)
  for (const z of [26.7, 51.3]) for (let x = -240; x < 240; x += 3) put('kerb', x + 1.5, -0.2, z, 2.96, 0.62, 0.56, ['#8f8b83', '#9a958c', '#86827a'][Math.abs(x / 3) % 3]);
  // simple two and three storey houses; clear of the plot, of the road and of the camera side
  const r = rng(91);
  const house = (x, z, w, d, fl, col) => { const H = fl * 10.4, band = '#b3aa9b'; put('wall', x, 0, z, w, H, d, col);
    for (let f = 1; f <= fl; f++) put('trim', x, f * 10.4 - 0.5, z, w + 0.9, 0.55, d + 0.9, band);
    put('wall', x, H, z + d / 2 - 0.2, w, 2.6, 0.4, col); put('wall', x, H, z - d / 2 + 0.2, w, 2.6, 0.4, col); put('wall', x - w / 2 + 0.2, H, z, 0.4, 2.6, d - 0.8, col); put('wall', x + w / 2 - 0.2, H, z, 0.4, 2.6, d - 0.8, col);
    put('wall', x - w * 0.2, H, z - d * 0.2, w * 0.34, 8, d * 0.34, col); put('trim', x - w * 0.2, H + 8, z - d * 0.2, w * 0.34 + 1, 0.4, d * 0.34 + 1, band); put('tank', x + w * 0.26, H, z - d * 0.2, 4.2, 4.6, 4.2, '#141414');
    for (let f = 0; f < fl; f++) { const y = f * 10.4 + 3.2; const nx = Math.max(2, Math.round(w / 9)), nz = Math.max(2, Math.round(d / 10));
      for (let i = 0; i < nx; i++) { const px = x + ((i + 0.5) / nx - 0.5) * w; win(px, y, z + d / 2, 4.2, 4.6, 0); put('trim', px, y + 4.9, z + d / 2 + 0.8, 5.4, 0.28, 1.7, band); }
      for (const s of [-1, 1]) for (let i = 0; i < nz; i++) { const pz = z + ((i + 0.5) / nz - 0.5) * d; win(x + s * w / 2, y, pz, 4.0, 4.6, 1); put('trim', x + s * (w / 2 + 0.8), y + 4.9, pz, 1.7, 0.28, 5.2, band); } } };
  const win = (x, y, z, w, h, side) => { const lit = r(); const v = lit > 0.74 ? 0.35 + 0.65 * r() : 0, warm = r(); C.setRGB(v, v * (0.52 + 0.18 * warm), v * (0.18 + 0.24 * warm)); const col = C.clone(); side ? put('win', x, y, z, 0.14, h, w, col) : put('win', x, y, z, w, h, 0.14, col); };
  const cols = ['#c9b48f', '#b7b2a8', '#bd8f6c', '#93a3a4', '#cdc3ac', '#a97f68', '#b9b58f'];
  [[-62, -16, 30, 34, 2], [-104, -10, 32, 36, 3], [-150, -14, 34, 34, 2], [66, -20, 32, 34, 2], [110, -14, 32, 36, 2], [156, -18, 34, 34, 3],
    [-92, -112, 34, 32, 2], [-48, -120, 32, 30, 3], [0, -128, 30, 32, 2], [46, -118, 34, 32, 2], [92, -112, 32, 32, 3], [138, -116, 34, 32, 2], [-136, -112, 34, 30, 2]]
    .forEach(([x, z, w, d, fl], i) => house(x, z, w, d, fl, cols[(i * 3) % cols.length]));
  // hazy skyline ring
  for (let i = 0; i < 190; i++) { const a = r() * Math.PI * 2, R = 380 + r() * 620, x = Math.sin(a) * R, z = Math.cos(a) * R; if (z > -60 && Math.abs(x) < 170) continue; const w = 26 + r() * 40, tall = r() < 0.10 ? 62 + r() * 46 : 20 + r() * 24; put('far', x, 0, z, w, tall, 24 + r() * 30, ['#a39c90', '#b0a796', '#97958f', '#a8947f'][(r() * 4) | 0]); }

  const plaster = new THREE.MeshStandardMaterial({ roughness: 0.93 });
  plaster.onBeforeCompile = (s) => { wpos(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${NOISE}`)
    .replace('#include <color_fragment>', `#include <color_fragment>\n { vec2 q = vec2(vW.x+vW.z, vW.y); float n = fbm(q*.35,4), st = fbm(vec2(q.x*1.6, q.y*.12)+7.,4); diffuseColor.rgb *= (.82+.30*n)*(1.-.09*smoothstep(.52,.8,st)); }`); };
  const far = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  far.onBeforeCompile = (s) => { s.uniforms.uGlowN = glow; wpos(s); s.vertexShader = s.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; varying vec3 vN2;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvN2 = objectNormal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; varying vec3 vN2; uniform float uGlowN; ${NOISE}`)
      .replace('#include <emissivemap_fragment>', `{ if (abs(vN2.y) < .5) { vec2 q = vec2(abs(vN2.x) > .5 ? vW.z : vW.x, vW.y)/vec2(5.5,10.); vec2 id = floor(q), f = fract(q); float wm = step(.22,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.75);
        diffuseColor.rgb *= 1.-.38*wm; float h = h21(id+vN2.xz*13.); totalEmissiveRadiance += uGlowN*wm*step(.80,h)*mix(vec3(1.,.55,.2), vec3(.95,.85,.65), fract(h*37.))*(.25+.75*fract(h*91.)); } }`); };
  const wm = new THREE.MeshStandardMaterial({ roughness: 0.12, metalness: 0.0 });
  wm.onBeforeCompile = (s) => { s.uniforms.uGlowN = glow; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uGlowN;').replace('#include <color_fragment>', 'diffuseColor.rgb = vec3(.030,.038,.045);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor*uGlowN;'); };
  flush('kerb', box, plaster); flush('wall', box, plaster); flush('trim', box, plaster); flush('win', box, wm, false); flush('far', box, far, false);
  flush('tank', new THREE.CylinderGeometry(0.5, 0.5, 1, 20).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ roughness: 0.6 }));
  trees(THREE, g);
  // small stones trodden into the bare plot
  { const n = 620, q = rng(23), im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.95 }), n), e = new THREE.Euler();
    for (let i = 0; i < n; i++) { const x = -21 + q() * 42, z = -27 + q() * 47, s = 0.02 + 0.065 * Math.pow(q(), 3); M4.compose(new THREE.Vector3(x, s * 0.15, z), Q.setFromEuler(e.set(q() * 6, q() * 6, q() * 6)), new THREE.Vector3(s * 1.3, s * 0.8, s)); im.setMatrixAt(i, M4); const c = 0.55 + 0.5 * q(); im.setColorAt(i, C.setRGB(0.40 * c, 0.32 * c, 0.24 * c)); }
    im.receiveShadow = true; im.castShadow = true; im.frustumCulled = false; g.add(im); }
  return g;
}
function wpos(s) { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec4 w4 = vec4(position,1.);\n#ifdef USE_INSTANCING\n w4 = instanceMatrix*w4;\n#endif\n vW = (modelMatrix*w4).xyz; }`); }

function trees(THREE, g) {
  const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  leafMat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);'); };
  const barkMat = new THREE.MeshStandardMaterial({ color: '#4a3a2b', roughness: 0.95 });
  const canopy = (seed, n) => { const r = rng(seed), P = [], N = [], K = [], v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), o = new THREE.Vector3(0, 13, 0);
    const blobs = []; for (let i = 0; i < 9; i++) { const t = r() * 6.283, q = i ? 3 + r() * 3.6 : 0; blobs.push([Math.cos(t) * q, 13 + (r() - 0.35) * 6.5, Math.sin(t) * q, 2.7 + r() * 2.1]); }
    for (let i = 0; i < n; i++) { const B = blobs[(r() * blobs.length) | 0]; do v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); while (v.lengthSq() > 1 || v.lengthSq() < 0.05); const depth = v.length(); v.normalize(); const rad = B[3] * (0.72 + 0.32 * depth);
      c.set(B[0] + v.x * rad, B[1] + v.y * rad * 0.86, B[2] + v.z * rad); a.set(r() - 0.5, r() - 0.5, r() - 0.5).cross(v).normalize(); b.crossVectors(a, v).addScaledVector(v, (r() - 0.5) * 1.3).normalize(); const L = 0.26 + r() * 0.30, W = L * 0.5;
      const nn = v.clone().multiplyScalar(0.75).add(c.clone().sub(o).normalize().multiplyScalar(0.6)).normalize(); const hgt = (c.y - 7) / 12, sh = (0.35 + 0.65 * depth) * (0.55 + 0.5 * hgt), t = r(), col = [(0.085 + 0.085 * t) * sh, (0.150 + 0.080 * t) * sh, (0.030 + 0.025 * t) * sh];
      const p = [[a, -L], [b, W], [a, L], [b, -W]].map(([d, s]) => c.clone().addScaledVector(d, s)); for (const i3 of [0, 1, 2, 0, 2, 3]) { P.push(p[i3].x, p[i3].y, p[i3].z); N.push(nn.x, nn.y, nn.z); K.push(...col); } }
    for (const B of blobs) { const s = new THREE.IcosahedronGeometry(B[3] * 0.80, 2).getAttribute('position'); for (let i = 0; i < s.count; i++) { v.fromBufferAttribute(s, i); const q = 1 + 0.10 * Math.sin(v.x * 5.1) * Math.sin(v.y * 4.3 + 1) * Math.sin(v.z * 4.7), dn = 0.5 + 0.5 * v.y / B[3]; P.push(B[0] + v.x * q, B[1] + v.y * q * 0.86, B[2] + v.z * q); v.normalize(); N.push(v.x, v.y, v.z); K.push(0.045 + 0.030 * dn, 0.072 + 0.045 * dn, 0.018 + 0.008 * dn); } }
    return geo(P, N, K); };
  const geo = (P, N, K) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); return q; };
  const palm = () => { const r = rng(55), P = [], N = [], K = []; for (let f = 0; f < 17; f++) { const az = f * 2.399 + r() * 0.2, up = 0.95 - (f / 17) * 1.25, ca = Math.cos(az), sa = Math.sin(az); let x = 0, y = 26; const L = 9.5, n = 15; let ang = up;
      for (let i = 0; i < n; i++) { const s = L / n, nx = x + Math.cos(ang) * s, ny = y + Math.sin(ang) * s; ang -= 0.105; const t = i / n, len = 2.3 * Math.sin(Math.PI * (0.12 + 0.86 * t)) + 0.15;
        for (const sd of [-1, 1]) { const q = [[x, y, 0], [nx, ny, 0], [nx + s * 0.9, ny - len * 0.55, sd * len]]; const sh = 0.6 + 0.6 * r(); for (const [u, v, w] of q) { P.push(u * ca - w * sa, v, u * sa + w * ca); N.push(ca * 0.25, 0.95, sa * 0.25); K.push(0.120 * sh, 0.165 * sh, 0.045 * sh); } }
        x = nx; y = ny; } } return geo(P, N, K); };
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
  const plant = (gm, tr, list) => { const a = new THREE.InstancedMesh(gm, leafMat, list.length), b = new THREE.InstancedMesh(tr, barkMat, list.length); list.forEach(([x, z, s, ry], i) => { M.compose(new THREE.Vector3(x, 0, z), Q.setFromAxisAngle(Y, ry), new THREE.Vector3(s, s, s)); a.setMatrixAt(i, M); b.setMatrixAt(i, M); }); a.userData.noAO = true; for (const o of [a, b]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); } };
  const trunk = new THREE.CylinderGeometry(0.32, 0.62, 11, 9).translate(0, 5.5, 0), ptr = new THREE.CylinderGeometry(0.34, 0.6, 26, 9).translate(0, 13, 0);
  plant(canopy(11, 2900), trunk, [[-40, -46, 1.1, 0.3], [30, -56, 1.2, 2.1], [84, -50, 1.05, 4.0], [-84, 12, 0.9, 1.1], [134, 8, 1.0, 5.1], [-118, -56, 1.3, 0.9], [-170, 6, 1.2, 0.2], [180, -52, 1.3, 2.7]]);
  plant(canopy(37, 2900), trunk, [[-14, -62, 1.25, 1.0], [58, -52, 0.95, 3.0], [-66, -48, 1.15, 5.0], [88, 6, 0.95, 0.4], [-128, 14, 1.0, 2.2], [112, -54, 1.2, 1.6], [180, 10, 1.1, 0.6]]);
  plant(palm(), ptr, [[-31, -40, 1.0, 0], [14, -60, 1.12, 1.3], [44, -46, 0.95, 2.2], [-86, -40, 1.15, 0.7], [134, -44, 1.1, 1.9], [-52, -64, 1.2, 2.9]]);
}

// ---------- world ----------
export function createWorld(THREE, { w = 1080, h = 1920, shadow = 6144, ao: useAO = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(w, h); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, w / h, 0.3, 4000); camera.position.set(46, 22, 74); camera.lookAt(0, 11, 0); scene.add(camera);
  const env = new THREE.Group(); env.name = 'world'; scene.add(env);
  const sky = makeSky(THREE); scene.add(sky.mesh); const glow = { value: 0 };
  const ground = makeGround(THREE), hood = makeHood(THREE, glow); env.add(ground, hood);
  const fog = new THREE.Fog(0xffffff, 60, 1500); scene.fog = fog;
  const sun = new THREE.DirectionalLight(0xffffff, 5); sun.castShadow = true; sun.shadow.mapSize.set(shadow, shadow); scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xffffff, 0); scene.add(fill, fill.target); // macro only: soft rim, no shadow

  // sky light: a small PMREM of this very sky, rebuilt when the time changes
  const pm = new THREE.PMREMGenerator(renderer), skyScene = new THREE.Scene(); let envRT = null;
  function bakeEnv() { const U = sky.U; U.uEnv.value = 1; skyScene.add(sky.mesh); const old = envRT; envRT = pm.fromScene(skyScene, 0, 1, 4000); scene.add(sky.mesh); U.uEnv.value = 0; scene.environment = envRT.texture; if (old) old.dispose(); }

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(w, h, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  const ao = makeAO(THREE, scene, camera, w, h); ao.updateGtaoMaterial({ radius: 2.4, distanceExponent: 1.5, thickness: 2.2, scale: 1.15, samples: 12 }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 1.2, normalPhi: 3, radius: 8, rings: 2, samples: 12 }); composer.addPass(ao);
  const bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.13, 0.35, 1.0); composer.addPass(bloom);
  composer.addPass(new OutputPass()); const fxaa = new ShaderPass(FXAAShader); fxaa.uniforms.resolution.value.set(1 / w, 1 / h); composer.addPass(fxaa); // AO is not multisampled: this cleans its edges
  const finish = new FinishPass(THREE, scene, camera, w, h, ao.depthTexture); composer.addPass(finish);

  const over = { az: null, el: null, sunI: null, disc: 0, near: 60, far: null }; let K = 0, macro = false, dusk = 0, dirty = true, story = false, storyEnv = null;
  const set3 = (u, a, i, m = 1) => u.value.set(a[i] * m, a[i + 1] * m, a[i + 2] * m);
  function apply() {
    dirty = false; const v = TRACKS.map((f) => f(K)), U = sky.U; if (over.az !== null) { v[1] = over.az; v[0] = over.el; } if (over.sunI !== null) v[2] = over.sunI; U.uDisc.value = over.disc; const rad = Math.PI / 180;
    // the sun fades out before the moon fades in, so one shadow light serves both
    const moon = smooth(0.80, 1.0, K), isMoon = K > 0.77; const el = (isMoon ? 52 : v[0]) * rad, az = (isMoon ? 24 : v[1]) * rad;
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const sunDir = new THREE.Vector3(Math.sin(v[1] * rad) * Math.cos(v[0] * rad), Math.sin(v[0] * rad), Math.cos(v[1] * rad) * Math.cos(v[0] * rad));
    U.uSun.value.copy(sunDir); set3(U.uSunCol, v, 3, v[2] / 5); set3(U.uZen, v, 6); set3(U.uHor, v, 9); set3(U.uCL, v, 12); set3(U.uCS, v, 15); U.uGlow.value = v[18]; U.uStar.value = v[19] * 0.7;
    const gi = v[2] * 0.06; U.uGnd.value.set(0.30 * (gi * v[3] + v[9] * 0.35), 0.235 * (gi * v[4] + v[10] * 0.35), 0.18 * (gi * v[5] + v[11] * 0.35)); U.uMacro.value = macro ? 1 : 0; U.uDusk.value = macro ? dusk : 0;
    env.visible = !story; scene.fog = story ? null : fog; fog.color.setRGB(v[9] * 0.92 + v[18] * 0.012, v[10] * 0.92 + v[18] * 0.007, v[11] * 0.92 + v[18] * 0.004); fog.near = over.near; fog.far = over.far ?? v[22];
    glow.value = smooth(0.62, 0.95, K) * 0.55; renderer.toneMappingExposure = macro ? 0.95 : v[21]; scene.environmentIntensity = macro ? 0.9 : v[20];
    const sc = sun.shadow.camera; U.uMacro.value = story ? 1 : 0;
    if (story) { // the room and the cut wall: 1 unit = 1 foot, light is set per exposure with sunAt()
      sun.intensity = 4.4; sun.color.setRGB(1, 0.86, 0.68); sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 5; sc.far = 80; sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0003;
      fill.color.setRGB(0.62, 0.78, 1); fill.intensity = 0.5; fill.position.set(20, 5, -14); fill.target.position.set(0, 0, 0); renderer.toneMappingExposure = 1; scene.environmentIntensity = 0.80;
      ao.updateGtaoMaterial({ radius: 0.5, thickness: 0.6, scale: 1.15 }); sc.updateProjectionMatrix(); scene.environment = storyEnv ??= roomEnv(); return; }
    if (macro) { // 1 unit = 1 inch: key from the front right, high; cool rim from behind left
      dir.set(0.62, 0.86, 0.60).normalize(); sun.color.setRGB(1, 0.92, 0.80); sun.intensity = 4.6; sun.target.position.set(0, 3, 0); sun.position.copy(dir).multiplyScalar(90).add(sun.target.position);
      sc.left = sc.bottom = -30; sc.right = sc.top = 30; sc.near = 20; sc.far = 160; sun.shadow.normalBias = 0.022; sun.shadow.bias = -0.00012;
      fill.color.setRGB(0.72, 0.84, 1); fill.intensity = 0.9; fill.position.set(-60, 38, -55); fill.target.position.set(0, 3, 0);
      ao.updateGtaoMaterial({ radius: 2.6, thickness: 2.2, scale: 1.25 }); bloom.strength = 0.12;
      if (dusk > 0) { const m = (a, b) => a + (b - a) * dusk; // soft blue window light; the set brings its own warm lamp
        sun.color.setRGB(m(1, 0.36), m(0.92, 0.55), m(0.80, 1)); sun.intensity = m(4.6, 0.85); fill.color.setRGB(m(0.72, 0.42), m(0.84, 0.58), 1); fill.intensity = m(0.9, 0.35); scene.environmentIntensity = m(0.9, 1.1); renderer.toneMappingExposure = m(0.95, 1.0); bloom.strength = m(0.12, 0.22); }
    } else {
      if (isMoon) sun.color.setRGB(0.55, 0.70, 1); else sun.color.setRGB(v[3], v[4], v[5]); sun.intensity = isMoon ? 0.36 * moon : v[2];
      sun.target.position.set(0, 20, -40); sun.position.copy(dir).multiplyScalar(300).add(sun.target.position);
      sc.left = -105; sc.right = 105; sc.top = 105; sc.bottom = -105; sc.near = 60; sc.far = 560; sun.shadow.normalBias = 0.035; sun.shadow.bias = -0.00007;
      fill.intensity = 0; ao.updateGtaoMaterial({ radius: 3.6, thickness: 3.2, scale: 1.45 }); bloom.strength = 0.13 + 0.09 * smooth(0.7, 1, K);
    }
    sc.updateProjectionMatrix(); sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); bakeEnv();
  }
  function roomEnv() { const s = new THREE.Scene(), b = (c, w, h, d, x, y, z, sd = THREE.DoubleSide) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), side: sd })); m.position.set(x, y, z); s.add(m); };
    b([0.20, 0.205, 0.22], 20, 12, 20, 0, 4, 0, THREE.BackSide); b([4.2, 4.9, 5.8], 5, 5, 0.2, -3, 5, 9.7); b([1.5, 1.7, 2.0], 0.2, 7, 7, 9.7, 5, -1); b([0.34, 0.30, 0.25], 18, 0.2, 18, 0, -1.8, 0); return pm.fromScene(s, 0.03, 0.1, 60).texture; }
  const setStory = (on) => { if (on !== story) { story = on; dirty = true; } };
  const sunAt = (d, tx, ty, tz, i) => { sun.target.position.set(tx, ty, tz); sun.position.set(d[0], d[1], d[2]).normalize().multiplyScalar(30).add(sun.target.position); sun.intensity = i; sun.target.updateMatrixWorld(); sun.updateMatrixWorld(); };
  const setTime = (k) => { k = clamp01(k); if (k !== K) { K = k; dirty = true; } };
  const setMacro = (on, d = 0) => { on = !!on; d = on ? clamp01(+d || 0) : 0; if (on !== macro || d !== dusk) { macro = on; dusk = d; dirty = true; } };
  function render(objs = []) { if (dirty) apply(); camera.updateMatrixWorld(); ao.enabled = useAO; finish.objs = Array.isArray(objs) ? objs : objs ? [objs] : [];
    renderer.shadowMap.needsUpdate = true; composer.render(0); return renderer.domElement; }
  composer.renderToScreen = false; composer.passes.length = 0; composer.addPass(new RenderPass(scene, camera)); composer.addPass(ao); // the film camera does bloom and grading once, after blending the exposures
  const setLook = (o) => { let c = false; for (const k in o) if (over[k] !== o[k]) { over[k] = o[k]; c = true; } if (c) dirty = true; };
  const renderHDR = (first) => { if (dirty) apply(); ao.enabled = useAO; renderer.shadowMap.needsUpdate = first; const e = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; composer.render(0); renderer.toneMapping = e; return composer.readBuffer.texture; };
  apply();
  const dbg = renderer.getContext().getExtension('WEBGL_debug_renderer_info');
  return { setLook, renderHDR, setStory, sunAt, touch: () => { if (dirty) apply(); }, env, fill, renderer, scene, camera, setTime, setMacro, render, sun, ground, hood, sky: sky.mesh, skyU: sky.U, composer, ao, bloom, finish, outlineColor: OUTLINE, gpu: dbg ? renderer.getContext().getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '' };
}
