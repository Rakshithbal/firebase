"""Makes the sound for one style from its event list and joins it to the picture.  python sound.py X6 X9 X12 X15"""
import json,subprocess,sys,wave,os,math
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from scipy.ndimage import minimum_filter1d,uniform_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))); SR=48000; rng=np.random.default_rng(11)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x); lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x); hp=lambda x,f:sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
T=lambda d:np.arange(int(d*SR))/SR; noise=lambda d:rng.standard_normal(int(d*SR)); mtof=lambda m:440*2**((m-69)/12)
def sweep(d,f0,f1,k=16):
    x=noise(d); n=len(x); o=np.zeros(n); t=np.linspace(0,1,n)
    for i,u in enumerate(np.linspace(0,1,k)): f=f0*(f1/f0)**u; o+=bp(x,f*.7,min(f*1.45,20000))*np.clip(1-abs(t-u)*(k-1),0,1)
    return o
# ---- single sounds ----
def whoosh(d=.7,a=300,b=3600): e=T(d)/d; return sweep(d,a,b)*np.sin(np.pi*e**.8)**2*1.3
def clack(p=1.): t=T(.09); return (np.sin(2*np.pi*(410*p)*t)*np.exp(-t*85)*.5+bp(noise(.09),1500,5200)*np.exp(-t*190)*1.0+np.sin(2*np.pi*1180*p*t)*np.exp(-t*140)*.22)
def clink(m=88): t=T(.9); f=mtof(m); return sum(a*np.sin(2*np.pi*f*r*t+r)*np.exp(-t*d) for r,a,d in((1,.42,7),(2.71,.26,11),(5.15,.13,17),(8.3,.05,25)))*np.minimum(1,t/.001)*.42
def thud(f=58,d=.7): t=T(d); return np.sin(2*np.pi*(f*t+f*.55*(1-np.exp(-t*22))/22*2))*np.exp(-t*6.5)+lp(noise(d),900)*np.exp(-t*45)*.6
def bell(m,d=3.2): t=T(d); f=mtof(m); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r,a,q in((1,.5,1.5),(2,.28,2.2),(2.99,.14,3.4),(4.2,.08,5),(5.43,.05,7)))*np.minimum(1,t/.002)*.7
def key(p=1.): t=T(.10); return (bp(noise(.10),1100*p,5200)*np.exp(-t*135)*.9+np.sin(2*np.pi*185*p*t)*np.exp(-t*70)*.42)*np.minimum(1,t/.0008)
def click(): t=T(.12); return bp(noise(.12),1700,7000)*(np.exp(-t*230)+.55*np.where(t>.05,np.exp(-(t-.05)*260),0))
def pop(m=72): t=T(.22); return np.sin(2*np.pi*(mtof(m)*t+420*t*t))*np.exp(-t*24)*np.minimum(1,t/.004)*.6
def brush(d=.45): t=T(d); return bp(noise(d),900,5200)*(.55+.45*np.sin(2*np.pi*19*t))*np.sin(np.pi*t/d)**.7*.6
def buzz(d=.35): t=T(d); return (np.sign(np.sin(2*np.pi*100*t))*.3+bp(noise(d),2500,7000)*.6)*(np.sin(2*np.pi*23*t)>.1)*np.exp(-t*5)
def creak(): t=T(.8); return bp(np.sin(2*np.pi*(310+60*np.sin(2*np.pi*1.7*t))*t)+.4*noise(.8),280,1300)*np.sin(np.pi*t/.8)**2*(.5+.5*np.sign(np.sin(2*np.pi*31*t)))*.35
def shimmer(d=2.6,b=74): 
    o=np.zeros(int((d+1.6)*SR)); sc=[0,2,4,7,9,12,14,16,19,21,24]
    for i in range(30): s=bell(b+sc[int(rng.integers(0,11))],1.5)*.20*(1-i/38); a=int((i/30)**1.25*d*SR); o[a:a+len(s)]+=s
    return o
def metalhit(): t=T(1.1); return sum(a*np.sin(2*np.pi*f*t+f)*np.exp(-t*q) for f,a,q in((233,.4,6),(611,.3,7),(987,.22,9),(1571,.16,12),(2683,.09,16)))*.75+thud(70,1.1)*.45
def ring_(): t=T(1.8); return bp(noise(1.8),900,5000)*np.exp(-t*4)*.10+bell(81,1.8)*.5
def pluck(m,d=1.6): t=T(d); f=mtof(m); return sum((.55**k)*np.sin(2*np.pi*f*(k+1)*t*(1+.0004*k*k))*np.exp(-t*(2.2+1.5*k)) for k in range(6))*np.minimum(1,t/.003)*.42
def bass(m,d=.6): t=T(d); f=mtof(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t))*np.exp(-t*4.2)*np.minimum(1,t/.006)*.62
def kick(): t=T(.32); return np.sin(2*np.pi*(50*t+70*(1-np.exp(-t*34))/34*1.0))*np.exp(-t*12)*.95
def hat(): t=T(.06); return hp(noise(.06),7500)*np.exp(-t*95)*.22
def rim(): t=T(.09); return (np.sin(2*np.pi*1720*t)*.35+bp(noise(.09),1200,4500)*.8)*np.exp(-t*85)*.42
# ---- long beds ----
def fadeio(x,a,b): n=x.shape[-1]; t=np.arange(n)/SR; return x*np.clip(t/a,0,1)*np.clip((n/SR-t)/b,0,1)
def room(d): return lp(bp(noise(d),90,1400),900)*.10
def belt(d,rate): t=T(d); ph=2*np.pi*np.cumsum(np.interp(t,*rate))/SR; return (bp(noise(d),180,900)*(.6+.4*np.sin(ph*3))*.17+np.sin(ph*9)*.02)*np.interp(t,rate[0],np.clip(np.array(rate[1])/3,0,1)*.7+.0)
def wind(d): t=T(d); return bp(noise(d),170,850)*(.55+.45*np.sin(t*1.3+.5))*.22
def pourbed(d): return (bp(noise(d),1800,9500)*.22+bp(noise(d),500,1500)*.07)
def firebed(d): 
    x=lp(noise(d),190)*1.5*(.75+.25*lp(noise(d),4)*8)+bp(noise(d),250,900)*.12
    for _ in range(int(d*15)): a=int(rng.uniform(0,d-.03)*SR); s=hp(noise(.012),1500)*np.exp(-T(.012)*400)*rng.uniform(.2,1.); x[a:a+len(s)]+=s
    return x*.42
def birds(d):
    x=np.zeros(int(d*SR))
    for a in(.5,.68,1.55,1.72,1.9,2.6):
        if a+.13<d: t=T(.12); f=rng.uniform(3100,4300); s=np.sin(2*np.pi*(f*t+rng.uniform(-5000,7000)*t*t))*np.sin(np.pi*t/.12)**2*.055; i=int(a*SR); x[i:i+len(s)]+=s
    return x
def pad(ch,d,cut=1500):
    t=T(d); o=np.zeros((2,len(t)))
    for i,m in enumerate(ch):
        for c in(0,1):
            for q in(-.0024,.0021): p=2*np.pi*mtof(m)*(1+q*(1 if c else -1))*t+i*1.7; o[c]+=(np.sin(p)+.4*np.sin(2*p)+.2*np.sin(3*p)+.1*np.sin(4*p))*(.78+.22*np.sin(t*(.6+.13*i)+i+c))/len(ch)
    return np.array([lp(x,cut) for x in o])*.17
# ---- the four films ----
def X6():
    D=10.; n=26; END=7.4; k=1.55; f=lambda x:.32*x+.68*x**k; g=np.linspace(0,END,8000); c=n*np.array([f(x/END) for x in g]); E=[]; W=.52
    for i in range(1,n+1):
        t=float(np.interp(i,c,g)); up=i/n; E+=[(t,clack(1+.02*(i%3)),.55,.12),(t+.02,clink(83+[0,4,7,12,7,4][i%6]+(5 if i>18 else 0)),.20+.10*up,-.25 if i%2 else .25)]
        if i%10==6: E+=[(t+.03,clack(.7),.5,-.1)]
    E+=[(1.32,whoosh(1.0,260,3000),.62,0),(6.35,sweep(1.05,400,6500)*(T(1.05)/1.05)**2.2,.55,0),(END,thud(52,1.),1.0,0),(END,bell(72),.55,-.1),(END,bell(79),.42,.2),(END+.02,bell(84),.34,.3),(7.75,whoosh(.45,500,2500),.4,0),(8.16,metalhit(),.35,0),(8.2,bell(76,2.),.34,-.2),(8.2,bell(88,2.),.18,.2)]
    st=60/104; prog=[48,45,41,43]; 
    for b in range(int(D/st)):
        t=b*st
        if t>END-.05: break
        r=prog[(b//4)%4]; E+=[(t,kick(),.34 if b%2==0 else .0,0),(t,rim(),.20 if b%2 else 0,.2),(t+st/2,hat(),.5,-.3),(t,hat(),.3,.3),(t,bass(r-0),.34 if b%2==0 else .20,0)]; E+=[(t+st*q,pluck(r+12+o),.18,(-1)**j*.3) for j,(q,o) in enumerate(((0,4),(.5,7),(.75,11 if b%4==2 else 12)))]
    rate=(np.linspace(0,D,50),[ (n/END*(.32+.68*k*(x/END)**(k-1)) if x<END else n/END*1.37*math.exp(-(x-END)*8)) for x in np.linspace(0,D,50)])
    return D,E,[(0,room(D),1),(0,belt(D,rate),1.1)],[(0,pad([48,55,64,67],END+.1),.5),(END,fadeio(pad([48,55,60,64,67,72],D-END),.05,.9),1.0)]
def X9():
    D=9.5; E=[(.12,whoosh(.4,600,2600),.22,0),(.75,whoosh(.4,600,2600),.22,0),(2.35,whoosh(.45,500,3000),.34,0),(2.85,whoosh(.5,2400,500),.36,.35),(3.2,pop(67),.22,0)]
    for i,t in enumerate((3.95,4.10,4.27,4.40,4.58)): E+=[(t,key([1,1.1,.94,1.05,.98][i]),.80,-.15+.07*i)]
    E+=[(4.62,sweep(.7,500,6000)*(T(.7)/.7)**2,.30,0),(5.33,click(),.95,.3),(5.36,pop(76),.5,.3),(5.38,thud(50,1.),.85,0),(5.40,whoosh(1.3,240,2600),.55,0),(5.45,shimmer(2.8,69),.62,0)]+[(5.40+.05*j,bell(m,3.6),.34,-.3+.2*j) for j,m in enumerate((57,64,69,73))]+[(.3+.62*j,pluck(m,2.),.17,(-1)**j*.35) for j,m in enumerate((69,76,73,71,69,64,68,71))]
    return D,E,[],[(0,fadeio(pad([45,52,61,64],2.45),.6,.3),.75),(2.2,fadeio(pad([42,49,57,64],3.3),.3,.25),.8),(5.35,fadeio(pad([45,52,57,61,64,69],4.15,2400),.06,1.3),1.25)]
def X12():
    D=10.5; st=.375*60/60; E=[]
    for t,w in((.05,.45),(.60,.36)): E+=[(t,brush(w),.40,-.4),(t+w,thud(64,.5),.42,-.3)]
    E+=[(1.42,whoosh(.35,2500,500),.4,.3),(1.75,metalhit(),.62,.35),(1.95,creak(),.4,.35),(1.86,buzz(.34),.42,.35),(2.13,bell(69,2.),.26,.3),(3.05,whoosh(.8,280,3600),.75,.1),(3.74,brush(.3),.5,.1),(3.78,whoosh(.4,900,2200),.25,.2)]
    for i in range(6): t=4.35+i*.13; E+=[(t,thud(60+i*4,.45),.52,-.35+.14*i),(t,clack(.6+.05*i),.35,-.35+.14*i),(5.20+i*.075,bell([69,71,73,76,78,81][i],2.4),.24,-.35+.14*i),(5.20+i*.075,click(),.25,0)]
    E+=[(6.05,whoosh(.9,3200,260),.75,0),(6.95,brush(.5),.42,0),(7.45,thud(62,.5),.4,0),(7.5,brush(.4),.42,0),(7.9,thud(46,1.2),1.0,0),(7.9,bell(57,3.),.30,0),(7.9,bell(69,3.),.28,.2)]
    ch=[(45,(57,60,64,67)),(41,(57,60,65,69)),(48,(55,60,64,67)),(43,(55,59,62,67))]; b=.5
    for i in range(int(8.0/b)):
        t=i*b; r,c=ch[(i//4)%4]; E+=[(t,bass(r-0 if i%4 else r,.6),.38 if i%4 in(0,3) else .16,0),(t,rim(),.16 if i%2 else 0,.2),(t+b/2,hat(),.45,-.2)]+[(t+j*b/2,pluck(c[(i*2+j)%4]+12,1.4),.17,(-1)**j*.35) for j in(0,1)]+([(t,kick(),.32,0)] if i%2==0 else [])
    return D,E,[(0,wind(D),.75)],[(i*2.,fadeio(pad(c+(r,),2.3 if i<3 else 2.2),.12,.3),.7) for i,(r,c) in enumerate(ch)]+[(8.,fadeio(pad((45,52,57,60,64,69),2.5,2200),.1,1.4),1.1)]
def X15():
    D=9.6; E=[]
    for n,(a,l) in enumerate(((0.,.12),(3.2,.22),(6.4,.22))):
        t=a+l; E+=[(t,whoosh(.35,700,2600),.24,-.3),(t+.15,metalhit(),.34,-.3),(t+.14,thud(66,.6),.62,-.15),(t+.68,ring_(),.30,-.1)]
        if a: E+=[(a-.32,whoosh(.6,300,3400),.50,0),(a,thud(48,1.),.62,0)]
    E+=[(6.42+j*.09,bell(m,3.),.24,-.3+.2*j) for j,m in enumerate((74,78,81,86))]+[(7.6,clink(93),.30,.2),(8.35,clink(98),.18,.3)]+[(t,pluck(m,2.4),.24,(-1)**i*.3) for i,(t,m) in enumerate(((.6,50),(1.2,57),(1.8,62),(2.4,65),(3.8,46),(4.4,53),(5.0,58),(5.6,62),(7.0,62),(7.6,66),(8.2,69)))]
    return D,E,[(0,fadeio(pourbed(3.3),.25,.15),.34),(3.1,fadeio(firebed(3.45),.12,.2),.85),(6.35,fadeio(birds(3.2),.1,.4),1.3),(6.35,fadeio(room(3.2),.2,.4),.8)],[(0,fadeio(pad((38,50,57,62,65),3.4),.4,.3),.85),(3.1,fadeio(pad((34,46,53,58,62),3.5),.25,.3),.95),(6.35,fadeio(pad((38,50,57,62,66,69),3.25,2300),.15,1.2),1.15)]
_r=T(1.8); IR=np.array([hp(rng.standard_normal(len(_r))*np.exp(-_r*3.6),180) for _ in(0,1)]); IR/=np.sqrt((IR**2).sum(1,keepdims=True))
def make(code):
    D,E,beds,pads=globals()[code](); N=int(D*SR); fx=np.zeros((2,N+5*SR)); mu=np.zeros((2,N+5*SR))
    for t,x,g,p in E: a=int(max(0,t)*SR); m=min(len(x),fx.shape[1]-a); fx[0,a:a+m]+=x[:m]*g*math.sqrt((1-p)/2)*1.41; fx[1,a:a+m]+=x[:m]*g*math.sqrt((1+p)/2)*1.41
    dry=np.zeros_like(fx)
    for t,x,g in beds: a=int(t*SR); s=int(.011*SR); dry[0,a:a+len(x)]+=x*g; dry[1,a+s:a+s+len(x)]+=x*g
    for t,x,g in pads: a=int(t*SR); mu[:,a:a+x.shape[1]]+=x*g
    wet=np.array([fftconvolve(fx[c]+.5*mu[c],IR[c])[:N] for c in(0,1)]); y=(fx*.8+dry*.8+mu)[:,:N]+wet*.17; t=np.arange(N)/SR; y*=np.clip(t/.015,0,1)*np.clip((D-t-.03)/.45,0,1); y=np.array([hp(q,32) for q in y]); y/=np.abs(y).max(); y=np.tanh(y*1.5)/1.5; wav=f'out/{code}.wav'
    def save(z): w=wave.open(wav,'wb'); w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR); v=(np.clip(z.T,-1,1)*8388607).astype('<i4').reshape(-1,1).view(np.uint8).reshape(-1,4)[:,:3]; w.writeframes(v.tobytes()); w.close()
    def lufs(): r=subprocess.run(['ffmpeg','-hide_banner','-i',wav,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; k=json.loads(r[r.rindex('{'):r.rindex('}')+1]); return float(k['input_i']),float(k['input_tp'])
    def lim(z,c): k=np.abs(resample_poly(z,4,1,axis=1)).max(0).reshape(-1,4).max(1); q=np.minimum(1,c/np.maximum(k,1e-9)); return z*uniform_filter1d(minimum_filter1d(q,481),241)
    g=1.
    for _ in range(8):
        save(lim(y*g,10**(-3.5/20))); L,P=lufs()
        if abs(L+14.5)<.15: break
        g*=10**((-14.5-L)/20)
    if os.path.exists(f'out/{code}_silent.mp4'): subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{code}_silent.mp4','-i',wav,'-c:v','copy','-c:a','aac','-b:a','256k','-t','%.4f'%D,'-movflags','+faststart',f'out/{code}.mp4'],check=True)
    print(code,f'{D:.2f} s, {L:.1f} LUFS, peak {P:.1f} dB')
if __name__=='__main__':
    for c in sys.argv[1:]: make(c)
