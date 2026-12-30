"""Makes each move's sound from out/<code>.json (sfx + pad) and joins it to the picture.  python sound.py P1 X14 ..."""
import json,subprocess,sys,wave
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from scipy.ndimage import minimum_filter1d,uniform_filter1d
SR=48000; rng=np.random.default_rng(7)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def T(d): return np.arange(int(d*SR))/SR
def noise(d): return rng.standard_normal(int(d*SR))
def sweep(d,f0,f1):                       # moving-band noise, made in short overlapping slices
    x=noise(d); n=len(x); k=14; o=np.zeros(n); c=np.linspace(0,1,k); t=np.linspace(0,1,n)
    for i,u in enumerate(c):
        f=f0*(f1/f0)**u; o+=bp(x,f*.7,min(f*1.45,20000))*np.clip(1-abs(t-u)*(k-1),0,1)
    return o
def s_whoosh(): e=T(.62)/.62; return sweep(.62,350,3800)*np.sin(np.pi*e**.75)**2*1.5
def s_air(): e=T(1.3)/1.3; return sweep(1.3,2400,500)*np.sin(np.pi*e**.6)**2*.8
def s_wind(): t=T(7); return bp(noise(7),160,900)*(.6+.4*np.sin(t*1.1))*np.minimum(1,t/1.0)*np.minimum(1,(7-t)/.6)*.22
def s_hit(): t=T(.9); return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*18))/18*2.4))*np.exp(-t*5.2)*1.15+lp(noise(.9),1700)*np.exp(-t*42)*.8
def s_tick(): t=T(.05); return bp(noise(.05),2600,7600)*np.exp(-t*160)*1.3
def s_click(): t=T(.09); return bp(noise(.09),1500,6000)*(np.exp(-t*210)+.6*np.where(t>.045,np.exp(-(t-.045)*260),0))*1.3
def s_type(): t=T(.08); return (bp(noise(.08),900,4800)*np.exp(-t*120)+np.sin(2*np.pi*190*t)*np.exp(-t*90)*.5)*.9
def s_pop(): t=T(.16); return np.sin(2*np.pi*(330*t+900*t*t))*np.exp(-t*30)*np.minimum(1,t/.004)*.85
def s_ding(): t=T(1.6); return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in((1318,.5,3),(2637,.22,5),(3951,.10,8)))*.7
def s_paper(): t=T(.42); return bp(noise(.42),1400,9000)*np.exp(-t*7)*(rng.random(len(t))>.55)*.75
def s_pencil(): t=T(.5); return bp(noise(.5),2200,6400)*(.55+.45*np.sin(2*np.pi*15*t))*np.sin(np.pi*t/.5)*.42
def s_shutter(): t=T(.2); return bp(noise(.2),1200,8000)*(np.exp(-t*130)+np.where(t>.085,np.exp(-(t-.085)*110),0))*1.6
def s_rumble(): t=T(2.6); return (lp(noise(2.6),130)*5+bp(noise(2.6),130,620)*.35)*np.minimum(1,t/.25)*np.clip((2.6-t)/1.5,0,1)*.62
def s_riser(): t=T(.6); return sweep(.6,500,5200)*(t/.6)**2*.9
def pad(fr,d):
    t=T(d); L=np.zeros((2,len(t)))
    for i,f in enumerate(fr):
        for c in(0,1):
            for det in(-.0022,.0019):
                p=2*np.pi*f*(1+det*(1 if c else -1))*t+i; L[c]+=(np.sin(p)+.33*np.sin(2*p)+.13*np.sin(3*p))*(.75+.25*np.sin(t*(.5+.17*i)+i+c))/len(fr)
    return np.array([lp(x,1900) for x in L])*.115
_r=T(1.5); IR=np.array([rng.standard_normal(len(_r))*np.exp(-_r*4.6) for _ in(0,1)]); IR/=np.sqrt((IR**2).sum(1,keepdims=True))
def make(code):
    J=json.load(open(f'out/{code}.json')); n=round(J['dur']*30)/30; N=int(n*SR); fx=np.zeros((2,N+3*SR))
    for i,(t,name,*g) in enumerate(J['sfx']):
        x=globals()['s_'+name]()*(g[0] if g else 1); a=int(max(0,t)*SR); q=.5+.22*np.sin(i*2.4)
        fx[0,a:a+len(x)]+=(x*np.sqrt(1-q)*1.41)[:fx.shape[1]-a]; fx[1,a:a+len(x)]+=(x*np.sqrt(q)*1.41)[:fx.shape[1]-a]
    fx=fx[:,:N]; wet=np.array([fftconvolve(fx[c],IR[c])[:N] for c in(0,1)]); p=pad(J['pad'],n)[:,:N]; y=fx*.8+wet*.16+p; t=np.arange(N)/SR; y*=np.minimum(1,t/.02)*np.clip((n-t-.02)/.35,0,1); y=np.pad(y,((0,0),(0,SR//10)))
    y=np.tanh(y*1.25)/1.25
    wav=f'out/{code}.wav'
    def save(z):
        w=wave.open(wav,'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); v=(np.clip(z.T,-1,1)*8388607).astype('<i4').reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3]; w.writeframes(v.tobytes()); w.close()
    def lufs():
        r=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; k=json.loads(r[r.rindex('{'):r.rindex('}')+1]); return float(k['input_i']),float(k['input_tp'])
    def limit(z,c):                       # look-ahead limiter that also sees peaks between samples
        k=np.abs(resample_poly(z,4,1,axis=1)).max(0).reshape(-1,4).max(1); q=np.minimum(1,c/np.maximum(k,1e-9)); return z*uniform_filter1d(minimum_filter1d(q,481),241)
    g=1.0; c=10**(-4/20)
    for _ in range(9):
        save(limit(y*g,c)); L,P=lufs()
        if abs(L+14.5)<.15: break
        g*=10**((-14.5-L)/20)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{code}_silent.mp4','-i',wav,'-c:v','copy','-c:a','aac','-b:a','256k','-t','%.4f'%n,'-movflags','+faststart',f'out/{code}.mp4'],check=True); print(code,'%.2f s'%n,'loudness %.1f LUFS, peak %.1f dB'%(L,P))
for c in sys.argv[1:]: make(c)
