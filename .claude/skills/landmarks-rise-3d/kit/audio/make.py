"""Original score and sound for the Karnataka film, made in code (40 s). Two field recordings of birds come from the local sound folder."""
import numpy as np,soundfile as sf,subprocess,re,os
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from scipy.ndimage import maximum_filter1d,uniform_filter1d
import json; os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); PL=[(p['rise'],p['done'],p['hit']) for p in json.load(open('film.json',encoding='utf8'))['places'].values()]
SR=48000; D=40.0; N=int(SR*D); T=np.arange(N)/SR; R=np.random.default_rng(8)
bq=lambda k,f,s,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),s,axis=0)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mus=np.zeros((N,2)); fx=np.zeros((N,2)); send=np.zeros((N,2))
def put(b,s,t,g=1,pan=0,rv=0):
    i=int(t*SR); 
    if i<0: s=s[-i:]; i=0
    s=s[:max(0,N-i)]; st=np.stack([s*np.cos((pan+1)*np.pi/4),s*np.sin((pan+1)*np.pi/4)],1)*g if s.ndim==1 else s*g; b[i:i+len(st)]+=st; send[i:i+len(st)]+=st*rv
hz=lambda m:440*2**((m-69)/12)
def strings(m,d,bright=1.0,att=1.2):   # a small section: many slightly different bows
    n=int((d+1.6)*SR); t=np.arange(n)/SR; o=np.zeros((n,2))
    for k in range(7):
        f=hz(m)*(1+R.normal(0,.0022)); vib=1+.0032*np.sin(2*np.pi*R.uniform(4.6,5.8)*t+R.uniform(0,6))*ss(.3,1.4,t); ph=2*np.pi*np.cumsum(f*vib)/SR+R.uniform(0,6); s=sum(np.sin(ph*h)/h**1.12*(h*f<9000) for h in range(1,15)); p=R.uniform(-.8,.8); o+=np.stack([s*np.cos((p+1)*np.pi/4),s*np.sin((p+1)*np.pi/4)],1)
    e=ss(0,att,t)*(1-ss(d,d+1.5,t)); return bq('low',min(9000,(900+hz(m)*3.2)*bright),o,2)*e[:,None]/7
def pluck(m,d=4.5,dark=.5):   # tanpura / veena string
    f=hz(m); n=int(d*SR); p=SR/f; L=int(p); x=R.uniform(-1,1,L); x=np.convolve(x,np.ones(3)/3,'same'); out=np.zeros(n); buf=x.copy(); g=.9985 if f<200 else .9965
    k=0
    while k<n: m_=min(L,n-k); out[k:k+m_]=buf[:m_]; nb=(buf*(1-.5*dark)+np.roll(buf,1)*.5*dark)*g; buf=nb; k+=L
    out=np.interp(np.arange(n)*(L/p),np.arange(n),out); t=np.arange(n)/SR; buzz=np.tanh(out*3)*.22*np.exp(-t/1.2); return (out+bq('high',900,buzz))*(1-ss(d-.6,d,t))
def flute(notes,t0):    # (start, length, midi) with slides, breath
    a=t0+notes[0][0]; b=t0+notes[-1][0]+notes[-1][1]+.5; n=int((b-a)*SR); t=np.arange(n)/SR+a-t0; m=np.zeros(n); e=np.zeros(n)
    for i,(s,l,p) in enumerate(notes):
        k=t>=s; pv=notes[i-1][2] if i else p-1.0; m=np.where(k,pv+(p-pv)*ss(0,.11,t-s),m); e=np.maximum(e,ss(0,.12,t-s)*(1-ss(l-.10,l+.22,t-s))*(.82+.18*np.sin(np.pi*np.clip((t-s)/l,0,1))))
    vib=.22*np.sin(2*np.pi*5.1*t)*uniform_filter1d(e,int(.5*SR)); ph=2*np.pi*np.cumsum(hz(m+vib))/SR; s=np.sin(ph)+.34*np.sin(2*ph)+.13*np.sin(3*ph)+.04*np.sin(4*ph); br=bq('band',[1500,6500],R.normal(size=n))*.13; return (s+br)*e
def drum(f=62,d=1.6,snap=.4,drop=1.7):
    n=int(d*SR); t=np.arange(n)/SR; ph=2*np.pi*np.cumsum(f*(1+drop*np.exp(-t/.028)))/SR; return np.sin(ph)*np.exp(-t/(d*.24))+snap*bq('band',[180,2600],R.normal(size=n))*np.exp(-t/.022)
def tap(f,d=.35,g=.3): n=int(d*SR); t=np.arange(n)/SR; return (np.sin(2*np.pi*f*t*(1+.25*np.exp(-t/.02)))+.5*np.sin(2*np.pi*f*1.52*t)*np.exp(-t/.05))*np.exp(-t/.075)+g*bq('high',1500,R.normal(size=n))*np.exp(-t/.010)
# ---- harmony: D, bright open scale (D E F# A B) ----
CH=[(0,5.3,[38,50,57,62]),(5.2,6.0,[38,50,57,62,66]),(11.0,4.0,[35,47,54,62,66]),(14.8,5.9,[31,43,55,59,62,66]),(20.5,3.6,[33,45,57,61,64]),(23.9,5.6,[35,47,54,62,66,69]),(29.3,3.1,[31,43,55,62,67,71]),(32.3,1.75,[33,45,57,64,69,73]),(34.0,4.2,[26,38,50,57,62,66,69,74]),(38.0,2.2,[26,38,50,57,62,69])]
for i,(t,d,ns) in enumerate(CH):
    for m in ns: put(mus,strings(m,d,1.0+.09*i,1.6 if i==0 else .75),t,(.20 if m>45 else .30)*(.62+.055*i),0,.35)
for t in np.arange(.15,38.5,3.2):      # tanpura under it all
    for k,m in enumerate((45,50,50,38)): put(mus,pluck(m),t+k*.8,.10,(-.35,.2,.35,-.1)[k],.3)
F=[[(1.3,.75,69),(2.05,.35,71),(2.4,1.5,74)],[(0,.7,74),(.7,.35,76),(1.05,.35,74),(1.4,.35,71),(1.75,1.2,69)],[(0,.55,71),(.55,.3,74),(.85,1.0,76),(1.85,.4,74),(2.25,1.0,78)],[(0,.5,78),(.5,.3,81),(.8,.9,78),(1.7,.35,76),(2.05,.35,74),(2.4,1.1,76)]]
for q,t in zip(F,(.6,8.6,17.9,27.0)): put(mus,flute(q,t),t+q[0][0],.125,.12,.75)
hi=[(34.0,.9,74),(34.9,.45,76),(35.35,.45,78),(35.8,1.3,81),(37.1,.5,78),(37.6,1.6,74)]; put(mus,flute([(a-34,b,c) for a,b,c in hi],34),34,.13,-.1,.8)
for t,m in ((6.0,62),(6.4,66),(6.8,69),(7.2,74),(15.6,59),(16.0,62),(16.4,66),(16.8,71),(24.6,62),(25.0,66),(25.4,69),(25.8,74),(32.7,69),(33.0,73),(33.3,76),(33.6,81)): put(mus,pluck(m,2.8,.35),t,.16,R.uniform(-.5,.5),.5)
# ---- drums: a pulse that grows ----
b=.4
for k in range(int(39/b)):
    t=k*b; lv=0 if t<11.2 else .35 if t<14.8 else .5 if t<20.4 else .7 if t<23.9 else .62 if t<29.2 else .85 if t<34 else .75 if t<37 else 0
    if not lv: continue
    p=k%8; h={0:1,3:.7,6:.8}.get(p,0)
    if h: put(mus,drum(78,.8,.25,.8),t,.20*lv*h,-.15,.3)
    if p in(2,4,5,7): put(mus,tap(230 if p!=5 else 310),t,.11*lv,.3,.25)
    if lv>.6: put(mus,tap(420,.2,.6),t+b/2,.045*lv,-.4,.2)
# ---- each place rises: rumble, stones, then a deep hit when the name lands ----
for i,(a,e,hit) in enumerate(PL):
    n=int((e-a+1.2)*SR); t=np.arange(n)/SR; env=ss(0,.5,t)*(1-ss(e-a-.4,e-a+1.1,t)); r=R.normal(size=(n,2)); lowr=bq('low',95,r,4); lowr/=np.abs(lowr).max(); grit=bq('band',[160,900],R.normal(size=(n,2))); grit/=np.abs(grit).max(); am=.65+.35*bq('low',9,R.normal(size=n))/.02*.02; put(fx,lowr*env[:,None]*(.75+.25*np.sin(2*np.pi*7.3*t))[:,None],a,.30); put(fx,grit*env[:,None],a,.085,0,.3)
    for k in range(26+4*i):     # stones locking into place
        q=a+.15+(e-a-.3)*(k+R.random())/(26+4*i); m=int(.16*SR); u=np.arange(m)/SR; f=R.uniform(240,760); s=(np.sin(2*np.pi*f*u)*np.exp(-u/.018)+.7*bq('band',[300,3800],R.normal(size=m))*np.exp(-u/.012)+.8*np.sin(2*np.pi*f*.31*u)*np.exp(-u/.035)); put(fx,s,q,R.uniform(.035,.085),R.uniform(-.8,.8),.35)
    g=(.40,.40,.44,.56)[min(i,3)]; put(fx,drum(44,2.8,.35,1.5),hit,g,0,.55); put(fx,drum(66,1.6,.5,1.2),hit,g*.55,0,.5); m=int(1.9*SR); u=np.arange(m)/SR; sw=bq('band',[500,7500],R.normal(size=(m,2)))*(u/1.9)[:,None]**3; put(fx,sw,hit-1.9,.05,0,.3)
    m=int(3.2*SR); u=np.arange(m)/SR; f0=hz(74 if i!=1 else 71); bell=sum(np.sin(2*np.pi*f0*r_*u)*np.exp(-u/d_)*g_ for r_,d_,g_ in((1,1.1,1),(2.01,.8,.5),(2.98,.55,.35),(4.2,.35,.2),(5.4,.2,.12))); put(fx,bell,hit+.02,.05,.1,.8)
# ---- wind on the flights ----
cz=np.load('cache/cam.npz')['p']; v=np.linalg.norm(np.gradient(cz,axis=0),axis=1)*30; v=np.interp(T,np.arange(len(v))/30,v)/230; w=R.normal(size=(N,2)); wl=bq('band',[120,600],w); wh=bq('band',[600,3200],w); fx+=wl*(v**1.5)[:,None]*.30+wh*(v**2.2)[:,None]*.085; fx+=wl*.012
# ---- sea at the start, birds over the land ----
sea=bq('band',[110,2600],R.normal(size=(N,2))); sw=.45+.55*np.clip(np.sin(2*np.pi*T/5.4-1.2),-.6,1)**2; hs=bq('high',2200,R.normal(size=(N,2)))*np.clip(np.sin(2*np.pi*T/5.4-1.9),0,1)[:,None]**3; near=(1-ss(3.4,7.5,T))+.16*ss(7,8,T)*(1-ss(10.6,12,T)); fx+=(sea*sw[:,None]*.085+hs*.035)*near[:,None]
BIRDS=os.environ.get('BIRDS','../assets/audio/ambience')+'/'
def amb(f,st,t0,t1,g):      # optional bird recordings; the film works without them
    if not os.path.exists(BIRDS+f): print('no bird recording',f,'- left out'); return
    n=int((t1-t0)*SR); x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(st),'-t',str(t1-t0+.1),'-i',BIRDS+f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)[:n].astype(float); x=bq('high',350,x); x/=np.sqrt((x**2).mean())+1e-9; t=np.arange(len(x))/SR; put(fx,x*(ss(0,1.5,t)*(1-ss(t1-t0-1.8,t1-t0,t)))[:,None],t0,g)
amb('india_munnar_valley_morning.mp3',20,4.5,23,.018); amb('india_chennai_museum_grounds.ogg',12,21,40,.014)
# ---- open-air hall ----
n=int(3.4*SR); t=np.arange(n)/SR; ir=R.normal(size=(n,2))*(np.exp(-t/.62)*ss(0,.03,t))[:,None]; ir=bq('low',5200,bq('high',180,ir)); ir/=np.sqrt((ir**2).sum(0)); wet=np.stack([fftconvolve(send[:,c],ir[:,c])[:N] for c in(0,1)],1)
db=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9); print('music %.1f effects %.1f hall %.1f dB'%(db(mus),db(fx),db(wet)))
y=mus*1.0+fx*1.3+wet*.55; y=bq('high',28,y); y*=(ss(0,.5,T)*(1-ss(38.3,39.95,T)))[:,None]
def lufs(z): sf.write('audio/tmp.wav',z,SR,subtype='FLOAT'); o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','audio/tmp.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1]),float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',o)[-1])
def limit(z,c=10**(-2.9/20)): p=np.abs(resample_poly(z,4,1,axis=0)).max(1)[:4*len(z)].reshape(-1,4).max(1); g=np.minimum(1,c/np.maximum(p,1e-9)); w=int(.006*SR); g=-maximum_filter1d(-g,2*w+1); return z*uniform_filter1d(g,w)[:,None]
z=y*.5
for _ in range(5): i,p=lufs(limit(z)); z*=10**((-14.5-i)/20)
raw=np.abs(z).max(); z=limit(z); print('LUFS, peak',lufs(z),'limiter worst dB',round(20*np.log10(raw/np.abs(z).max()),1)); sf.write('audio/film.wav',z,SR,subtype='PCM_24'); os.remove('audio/tmp.wav')
print('level by second',np.round([db(z[int(i*SR):int((i+1)*SR)]) for i in range(40)],0).astype(int).tolist())
F_=np.abs(np.fft.rfft(z.mean(1)))**2; fr=np.fft.rfftfreq(N,1/SR); print('share by band',{k:round(float(F_[(fr>=a)&(fr<b)].sum()/F_.sum()),3) for k,(a,b) in dict(sub=(0,60),bass=(60,200),lowmid=(200,600),mid=(600,2500),high=(2500,20000)).items()})
