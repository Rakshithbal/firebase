"""Sound for a wireframe-to-finished film, all made by code. Every time comes from timing.json ("hit", "dur", "ambience": "garden" or "room"), so moving the hit moves the sound."""
import json, sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
T=json.load(open('timing.json')); SR=48000; D=T['dur']; H=T['hit']; Q=H/4.8; GARDEN=T.get('ambience','garden')=='garden'; N=int(D*SR); r=np.random.default_rng(15); t=np.arange(N)/SR
out=np.zeros((N,2)); wet=np.zeros((N,2)); wetW=np.zeros((N,2))
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x,axis=0)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x,axis=0)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x,axis=0)
def put(x,at,g=1.,pan=0.,rev=0.,bus=None):
    i=int(round(at*SR)); 
    if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a),x*np.sin(a)],1)*1.2
    if i<0: x=x[-i:]; i=0
    n=min(len(x),N-i)
    if n<=0: return
    out[i:i+n]+=x[:n]*g
    if rev: (wet if bus is None else bus)[i:i+n]+=x[:n]*g*rev
def env(n,a,d): x=np.arange(n)/SR; return np.minimum(1,x/a)*np.exp(-np.maximum(0,x-a)/d)
def ir(sec,lo,hi,seed): q=np.random.default_rng(seed); n=int(sec*SR); x=q.standard_normal((n,2))*np.exp(-np.arange(n)/SR/(sec/5.5))[:,None]; x=bp(x,lo,hi); return x/np.sqrt((x**2).sum(0))
sm=lambda a,b,x: (lambda u:u*u*(3-2*u))(np.clip((x-a)/(b-a),0,1))
# ---- before the hit: thin, dry, drawn with a pencil. Small ticks as the lines rise, a soft pulse, air as the camera dives
for i in range(44):
    at=.05+2.35*Q*(i/44)**1.15+r.uniform(-.012,.012); f=r.choice([2093,2349,3136,3520,4186]); n=int(.05*SR); x=np.sin(2*np.pi*f*np.arange(n)/SR)*env(n,.0008,.007)+.5*hp(r.standard_normal(n),5000)*env(n,.0004,.003); put(x,at,.050*r.uniform(.5,1),r.uniform(-.75,.75),.35,wetW)
n=int((H+.0)*SR); x=np.arange(n)/SR
pad=sum(np.sin(2*np.pi*f*x+p+.6*np.sin(2*np.pi*.23*x+p)) for f,p in [(73.42,0),(110,1.2),(146.83,2.1),(220,.4)])/4; put(pad*sm(0,.5,x)*(.55+.45*sm(1,4,x)),0,.15,0,.2,wetW)
for k,at in enumerate(np.arange(.0,H-.35,.6)): m=int(.35*SR); y=np.arange(m)/SR; put(np.sin(2*np.pi*(52*y+30*.03*(1-np.exp(-y/.03))))*env(m,.004,.09),at,.30+.03*k)
w=np.stack([bp(r.standard_normal(n),180,900),bp(r.standard_normal(n),180,900)],1); sp=sm(1.7*Q,3.9*Q,x)*(1-.35*sm(4.1*Q,H,x)); put(w*sp[:,None],0,.40,0,.1,wetW)
b=np.stack([bp(r.standard_normal(n),1200,5200),bp(r.standard_normal(n),1200,5200)],1); put(b*(np.exp(-((x-3.98*Q)/.16)**2)*.9)[:,None],0,.38,0,.2,wetW)   # under the porch and through the door
rs=int(1.5*SR); y=np.arange(rs)/SR; f=220*2**(y/1.5*2.0); ris=sum(np.sin(2*np.pi*np.cumsum(f*m)/SR+m) for m in (1,1.5,2.01))/3; nz=hp(r.standard_normal(rs),1800); cut=1-sm(1.40,1.455,y); put((ris*.40+nz*.26)*(y/1.5)**2.6*cut,H-1.5,.42,0,.3,wetW)
# ---- the hit: everything stops for a breath (45 ms), then one deep strike that opens into a warm chord
m=int(3.2*SR); y=np.arange(m)/SR; boom=np.sin(2*np.pi*(41*y+62*.055*(1-np.exp(-y/.055))))*env(m,.002,.62); sub=np.sin(2*np.pi*36.7*y)*env(m,.01,1.1)*.5; kn=lp(r.standard_normal(m),2600)*env(m,.0006,.030); wd=sum(a*np.sin(2*np.pi*f*y)*np.exp(-y/d) for f,a,d in [(147,1,.20),(233,.6,.13),(391,.4,.08),(612,.22,.05)]); put(np.tanh((boom*1.25+sub+kn*.75+wd*.45)*1.25),H,.62,0,.16)
z=np.stack([bp(r.standard_normal(m),500,7000),bp(r.standard_normal(m),500,7000)],1)*(env(m,.012,.34))[:,None]; put(z,H,.24,0,.4)
n=N-int(H*SR); x=np.arange(n)/SR
def tone(f,x,ph): return sum(np.sin(2*np.pi*f*k*x*(1+.0006*np.sin(ph+k))+ph*k)/k**1.7 for k in range(1,7))
for f,g,p in [(73.42,.9,0),(110,.7,-.3),(146.83,.75,.3),(185,.55,-.5),(220,.5,.5),(329.63,.30,-.2),(440,.16,.3)]: y=(tone(f,x,f%3)+tone(f*1.0028,x,f%2+1))*.5; put(y*(1-np.exp(-x/.10))*(.34+.66*np.exp(-x/2.6))*(1-sm(n/SR-1.2,n/SR,x)),H,.105*g,p,.5)
# a few plucked notes, veena-like, unhurried (own phrase)
def pluck(f,d=2.2,br=.5):
    n=int(d*SR); y=np.arange(n)/SR; g=1+.010*np.sin(2*np.pi*5.1*y)*sm(.25,.7,y); ph=2*np.pi*np.cumsum(f*g)/SR; return sum(np.sin(ph*k*(1+.00012*k*k))*np.exp(-y*(1.1+k*br))/k**.95*abs(np.sin(np.pi*k*.21)) for k in range(1,16))*np.minimum(1,y/.002)
for at,f,g,p in [(.62,293.66,.8,-.15),(1.42,369.99,.65,.15),(2.02,440,.8,-.05),(3.12,493.88,.62,.2),(3.62,440,.55,.1),(4.42,369.99,.6,-.2),(5.22,293.66,.85,0),(5.24,146.83,.6,0)]: put(pluck(f),H+at,.150*g,p,.55)
# the room and the garden: evening birds, leaves, the swing's brass creaking once each way
air=np.stack([bp(r.standard_normal(n),250,2600),bp(r.standard_normal(n),250,2600)],1); put(air*(sm(.2,1.5,x)*(.8+.2*np.sin(2*np.pi*.21*x)))[:,None],H,.030)
for at in (np.sort(r.uniform(.9,6.6,15)) if GARDEN else []):
    c=r.uniform(2600,4300); p=r.uniform(-.7,.7); 
    for j in range(r.integers(2,5)): k=int(.09*SR); y=np.arange(k)/SR; f=c*(1+.16*np.sin(np.pi*y/.09*r.uniform(.7,1.4))); put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*y/.09)**2,H+at+j*.13,.022*r.uniform(.4,1),p,.9)
for at in ((1.95,3.6,5.25) if GARDEN else ()): k=int(.4*SR); y=np.arange(k)/SR; f=520+70*np.sin(np.pi*y/.4); put(bp(np.sign(np.sin(2*np.pi*np.cumsum(f/9)/SR))*np.sin(np.pi*y/.4)**2,500,2200),H+at,.028,.12,.7)
R1=ir(2.1,150,7000,3); R0=ir(.5,300,9000,4); out+=np.stack([fftconvolve(wet[:,c],R1[:,c])[:N] for c in (0,1)],1)*.9+np.stack([fftconvolve(wetW[:,c],R0[:,c])[:N] for c in (0,1)],1)*.8
g=np.ones(N); i=int(H*SR); a=int(.050*SR); f=int(.012*SR); g[i-a:i]=0.03; g[i-a-f:i-a]=np.linspace(1,.03,f); out*=g[:,None]; out*=(1-sm(D-.7,D-.02,t))[:,None]; out=hp(out,28)
from subprocess import run,PIPE
def meas(p): e=run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128=peak=true','-f','null','-'],stderr=PIPE,text=True).stderr.split('Summary')[1]; q=lambda k:float(e.split(k)[1].split()[0]); return q('I:'),q('Peak:')
def lim(x,c):  # look-ahead limiter
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    p=np.abs(x).max(1); w=int(.006*SR); G=np.minimum(1,c/np.maximum(maximum_filter1d(p,2*w+1),1e-9)); return x*uniform_filter1d(G,w)[:,None]
k=1.
for _ in range(7): y=lim(out*k,10**(-3.8/20)); wavfile.write('sound.wav',SR,(y*32767).astype(np.int16)); I,P=meas('sound.wav'); k*=10**((-14.5-I)/20)
print('LUFS',I,'true peak',P)
for a,b in [(0,H*.5),(H*.5,H-.06),(H-.05,H),(H,H+.3),(H+.3,H+2.2),(H+2.2,D-.8)]: s=y[int(a*SR):int(b*SR)]; print(f'{a:.2f}-{b:.2f}s rms {20*np.log10(np.sqrt((s**2).mean())+1e-9):.1f} dB')
e=np.abs(y).max(1); j=int((H-.045)*SR); print('strike starts at',(j+np.argmax(e[j:]>.25))/SR)
