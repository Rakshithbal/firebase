"""Put the sounds of every look under the voice and join them to the picture.
  python3 sound.py voice.wav film.mp4        voice may be any sound or video file. Use - when there is no voice.
Needs silent.mp4 and sfx.json from `node render.cjs film`. Add your own sounds in extra.json: [{"t":1.2,"i":"click-snap-firm","k":"soft","pan":0.3}]
Strengths k: hero hit mid soft tiny bed. The voice always wins: effects step back while someone speaks."""
import json,os,subprocess,sys,wave
import numpy as np
from scipy.signal import butter,sosfiltfilt,sosfilt,fftconvolve,resample_poly
from scipy.ndimage import minimum_filter1d,uniform_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))) if len(sys.argv)<2 else None
HERE=os.path.dirname(os.path.abspath(__file__)); VO=sys.argv[1] if len(sys.argv)>1 else '-'; OUT=sys.argv[2] if len(sys.argv)>2 else os.path.join(HERE,'film.mp4'); SR=48000; rng=np.random.default_rng(3)
J=json.load(open(f'{HERE}/sfx.json')); D=J['frames']/30; N=int(D*SR); Q=J['sfx']+(json.load(open(f'{HERE}/extra.json')) if os.path.exists(f'{HERE}/extra.json') else []); LIB=json.load(open(f'{HERE}/sounds/sounds.json'))
T=dict(hero=-11,hit=-15,mid=-20,soft=-25,tiny=-29,bed=-30)                # loudest 50 ms, dB. A voice sits near -14
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).T.astype(float)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x); rms=lambda x,s:np.sqrt(np.maximum(uniform_filter1d(x**2,int(s*SR)),0)); cache={}
def snd(i):
    if i not in cache: x=load(f'{HERE}/sounds/{i}.flac'); cache[i]=x/rms(np.sqrt((x**2).mean(0)),.05).max(); 
    return cache[i],LIB[i]
V=np.zeros((2,N)) if VO=='-' else load(VO); V=np.pad(V,((0,0),(0,max(0,N-V.shape[1]))))[:,:N]; dry,wet=np.zeros((2,N+4*SR)),np.zeros((2,N+4*SR))
for c in Q:
    x,hit=snd(c['i']); r=c.get('rate',1)
    if r!=1: p=np.linspace(0,x.shape[1]-1,int(x.shape[1]/r)); x=np.array([np.interp(p,np.arange(x.shape[1]),y) for y in x]); hit/=r
    s=int(round((c['t']-(hit if c.get('align',True) else 0))*SR)); x=x*10**((T[c['k']]+c.get('db',0))/20); cut=c.get('cut')
    if cut and x.shape[1]>cut*SR: n=int(cut*SR); x=x[:,:n].copy(); f=min(n,int((.18 if cut>.3 else .05)*SR)); x[:,-f:]*=np.cos(np.linspace(0,np.pi/2,f))**2
    if s<0: x=x[:,-s:].copy(); f=min(96,x.shape[1]); x[:,:f]*=np.linspace(0,1,f); s=0
    if s>=N: continue
    th=(c.get('pan',0)*.8+1)*np.pi/4; x=np.array([x[0]*np.cos(th),x[1]*np.sin(th)])*1.414; e=min(x.shape[1],dry.shape[1]-s); dry[:,s:s+e]+=x[:,:e]; wet[:,s:s+e]+=x[:,:e]*c.get('room',.12)
t=np.arange(int(1.9*SR))/SR; ir=np.array([bp(rng.standard_normal(len(t)),220,6500)*np.exp(-t*3.9)*np.minimum(1,t/.012) for _ in(0,1)]); ir/=np.sqrt((ir**2).sum(1,keepdims=True)); pre=int(.022*SR)
fx=(dry+1.15*np.pad(np.array([fftconvolve(wet[k],ir[k])[:dry.shape[1]] for k in(0,1)]),((0,0),(pre,0)))[:,:dry.shape[1]])[:,:N]
env=rms(bp(V.mean(0),250,4500),.03)[::48]; o=np.zeros(len(env)); z=0                     # follow the voice: quick to step back, slow to return
for i,v in enumerate(env): k=np.exp(-1/8) if v>z else np.exp(-1/160); z=k*z+(1-k)*v; o[i]=z
k=np.clip(np.interp(np.arange(N),np.arange(len(o))*48,o)/.11,0,1); sp=np.array([sosfiltfilt(butter(2,[700,4200],'band',fs=SR,output='sos'),c) for c in fx]); fx=(fx-sp)*(1-.28*k)+sp*(1-.64*k)
y=V+fx; y*=np.clip((D-np.arange(N)/SR)/.3,0,1); wav=f'{HERE}/mix.wav'
def save(z): w=wave.open(wav,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(z.T,-1,1)*32767).astype('<i2').tobytes()); w.close()
def lufs(): s=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(s[s.rindex('{'):s.rindex('}')+1]); return float(j['input_i']),float(j['input_tp'])
def lim(z,c=10**(-1.5/20)): p=np.abs(resample_poly(z,4,1,axis=1)).max(0).reshape(-1,4).max(1); g=np.minimum(1,c/np.maximum(p,1e-9)); return z*uniform_filter1d(minimum_filter1d(g,481),241)
g=1
for _ in range(6):
    save(lim(y*g)); L,P=lufs()
    if abs(L+14)<.2: break
    g*=10**((-14-L)/20)
print(f'{len(Q)} sounds, {len(set(c["i"] for c in Q))} different. {L:.1f} LUFS, peak {P:.1f} dB')
if VO!='-':
    v,f=bp(V.mean(0),300,4000),bp(fx.mean(0),300,4000); w=SR//4; e=lambda x,i:10*np.log10((x[i*w:(i+1)*w]**2).mean()+1e-12); R=[(round(e(v,i)-e(f,i),1),i/4) for i in range(N//w) if e(v,i)>-27]; lo=sorted(R)[:6]; print('voice over effects: usual %.0f dB. Closest (dB, second):'%np.median([x[0] for x in R]),lo); print('Under 4 dB: make that sound softer or move it off the word.') if lo and lo[0][0]<4 else None
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{HERE}/silent.mp4','-i',wav,'-c:v','copy','-c:a','aac','-b:a','320k','-movflags','+faststart',OUT],check=True); print('film:',OUT)
