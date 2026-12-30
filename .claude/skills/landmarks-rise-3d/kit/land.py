"""Works out the land (heights, colours, trees, boulders) and the camera flight. python land.py -> cache/*.npz"""
import numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__))); os.makedirs('cache',exist_ok=True); os.makedirs('out',exist_ok=True)
from scipy.interpolate import PchipInterpolator as CubicSpline, RegularGridInterpolator
from scipy.ndimage import gaussian_filter1d, gaussian_filter
R=np.random.RandomState(11)
_p=R.permutation(4096); _g=R.rand(4096)*2*np.pi; GX,GY=np.cos(_g),np.sin(_g)
def perlin(x,y,s=0):
    xi=np.floor(x).astype(int); yi=np.floor(y).astype(int); xf=x-xi; yf=y-yi
    f=lambda t:t*t*t*(t*(t*6-15)+10); u,v=f(xf),f(yf)
    def G(a,b): h=_p[(_p[(a+s*57)&4095]+b)&4095]; return GX[h],GY[h]
    def d(a,b): gx,gy=G(xi+a,yi+b); return gx*(xf-a)+gy*(yf-b)
    return 1.5*((d(0,0)*(1-u)+d(1,0)*u)*(1-v)+(d(0,1)*(1-u)+d(1,1)*u)*v)
def fbm(x,y,sc,o=5,s=0):
    t=0;a=1;n=0
    for i in range(o): t=t+a*perlin(x/sc*2**i,y/sc*2**i,s+i); n+=a; a*=.5
    return t/n
def ridged(x,y,sc,o=5,s=0):
    t=0;a=1;n=0
    for i in range(o): t=t+a*(1-np.abs(perlin(x/sc*2**i,y/sc*2**i,s+i))*1.6); n+=a; a*=.48
    return t/n
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
SITE=dict(mirjan=(0,0,24),badami=(742,318,33),hampi=(1250,-60,38),gumbaz=(1850,260,42))
LAKE=(640,290,30.0); RIVZ=30.0
def seg(x,y,pts):
    best=np.full(x.shape,1e9)
    for (ax,ay),(bx,by) in zip(pts,pts[1:]):
        t=np.clip(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1); best=np.minimum(best,np.hypot(x-ax-t*(bx-ax),y-ay-t*(by-ay)))
    return best
def height(x,y):
    M={}
    wx=x+38*fbm(x,y,240,3,40); wy=y+38*fbm(x,y,240,3,44)
    s=x+250-75*fbm(y,y*0+3.3,330,3,9)-22*fbm(x,y,60,4,12)
    h=-16+27*ss(-120,45,s)+22*ss(150,900,s)+5*fbm(x,y,160,5,20)*ss(-20,120,s)
    # Western Ghats between coast and plateau, and hills that close the valley on both sides
    gh=ss(120,260,x)*(1-ss(470,600,x)); side=ss(230,620,np.abs(y-90))*ss(-60,220,s)
    rg=ridged(wx,wy,310,5,60)
    h+=gh*.40*np.tanh(np.clip(rg-.30,0,1)/.40)*135+side*.42*np.tanh(np.clip(rg-.25,0,1)/.42)*(105+45*fbm(x,y,700,2,70))
    # flatten each site
    def flat(cx,cy,z,r0,r1):
        nonlocal h
        d=np.hypot(x-cx,y-cy)+14*fbm(x,y,70,3,80); k=1-ss(r0,r1,d); h=h*(1-k)+(z+.6*fbm(x,y,30,3,81))*k; return k
    M['mir']=flat(0,0,24,92,150)
    # tidal river south of the fort
    d=seg(wx,wy,[(-420,-190),(-120,-175),(60,-190),(210,-300),(260,-520),(420,-760)]); k=1-ss(24,72,d); h=h*(1-k)+(-7)*k; M['creek']=k
    # Badami: lake basin, red cliffs on three sides
    cx,cy,lz=LAKE; dx,dy=x-cx,y-cy; r=np.hypot(dx,dy*1.15); th=np.arctan2(dy,dx)
    near=1-ss(330,480,r); h=h*(1-near)+(lz+6+3*fbm(x,y,90,4,83))*near
    e=r-(150+20*np.cos(th*2+.5)+30*fbm(x,y,95,4,30)); crack=9*ridged(x,y,34,3,31)
    op=np.cos(th-np.radians(277)); ang=1-ss(-.38,-.02,op+.16*fbm(x,y,120,3,33))
    cl=(ss(0,9,e+crack-5)*.52+ss(24,33,e+crack-5+7*fbm(x,y,40,3,34))*.48)*ang*(1-ss(230,330,r))
    M['cliff']=cl; h+=cl*(62+16*fbm(x,y,140,4,35)); h+=ang*ss(-26,4,e)*(1-ss(0,8,e))*7*(.5+fbm(x,y,14,3,36))
    lk=1-ss(82,116,r+12*fbm(x,y,60,3,37)); h=h*(1-lk)+(lz-6)*lk; M['lake']=lk
    kx,ky,_=SITE['badami']; q=1-ss(40,58,np.hypot(x-kx,(y-ky)*1.0)); h=h*(1-q)+(lz+3)*q
    # Hampi: flat temple town, river behind, granite hills
    hz=ss(980,1090,x)*(1-ss(1500,1640,x))*(1-ss(520,700,np.abs(y+60))); M['hampi']=hz
    h=h*(1-hz)+(38+3*fbm(x,y,130,4,50))*hz
    dk=np.hypot(x-1250,(y+60)); hb=np.clip(fbm(wx,wy,150,4,52)+.12,0,1)*2.0*hz*ss(95,190,dk); 
    rv=seg(wx,wy,[(960,330),(1150,120),(1290,95),(1420,170),(1560,120),(1700,-200)]); 
    hb*=ss(45,110,rv)*ss(55,130,seg(x,y,[(985,-60),(1085,-150),(1165,-215),(1330,-170)])); h+=hb*70; M['bould']=np.clip(hb*1.6,0,1)
    h=np.where(dk<230,np.maximum(h,33.5),h); k=(1-ss(26,52,rv))*ss(930,1010,x)*(1-ss(1560,1640,x)); h=h*(1-k)+(RIVZ-5)*k; M['riv']=k; M['rivd']=rv
    # open plain
    pl=ss(1560,1720,x)*(1-ss(330,620,np.abs(y-230))); h=h*(1-pl)+(42+2.5*fbm(x,y,260,3,55))*pl; M['plain']=pl
    kg=1-ss(95,140,np.maximum(np.abs(x-1850),np.abs(y-260))); h=h*(1-kg)+42*kg; M['garden']=kg
    M['s']=s; M['gh']=gh; return h,M
def colour(x,y,h,M,slope):
    c=lambda *v:np.array(v,float); mix=lambda a,b,k:a*(1-k[...,None])+b*k[...,None]
    n=fbm(x,y,45,4,90); n2=fbm(x,y,210,4,95); one=np.ones(x.shape+(3,))
    wet=mix(one*c(.050,.088,.020),one*c(.105,.135,.034),ss(-.35,.35,n)); dry=mix(one*c(.21,.165,.070),one*c(.125,.135,.045),ss(-.25,.35,n+n2)); 
    inland=ss(330,760,x+90*n2); a=mix(wet,dry,inland)
    # fields on the plain
    u=(x*.92+y*.39)/52; v=(-x*.39+y*.92)/34; iu=np.floor(u+.25*np.sin(np.floor(v)*2.1)); iv=np.floor(v); hsh=np.mod(np.sin(iu*127.1+iv*311.7)*43758.5,1)
    pal=np.array([[.29,.21,.075],[.11,.155,.035],[.17,.105,.055],[.22,.20,.06],[.075,.125,.030],[.15,.10,.06]]); fc=pal[(hsh*6).astype(int)%6]; a=mix(a,fc,M['plain']*.9*ss(1610,1720,x))
    a=mix(a,one*c(.098,.135,.040),M['garden']); a=mix(a,one*c(.24,.165,.095),M['hampi']*.62*ss(-.2,.3,n+.15))
    soil=one*c(.20,.095,.045); a=mix(a,soil,ss(.36,.62,slope)*.75*(1-inland*.4)*(1-M['cliff']))
    red=mix(one*c(.34,.135,.060),one*c(.42,.225,.115),ss(-.3,.3,fbm(x,y*1+h*4,26,3,97))); rk=np.clip(ss(.55,1.0,slope)*np.maximum(ss(.02,.2,M['cliff']),0)*1.0,0,1); a=mix(a,red,rk)
    gran=one*c(.33,.235,.155); g=M['bould']*ss(.1,.5,slope+.3*n+.25); a=mix(a,gran,g)
    beach=(1-ss(1.6,4.2,h))*(1-ss(250,500,x)); a=mix(a,one*c(.44,.34,.215),beach); mud=np.maximum((1-ss(30.3,32.5,h))*ss(480,560,x)*(1-ss(1650,1750,x)),0); a=mix(a,one*c(.23,.155,.09),mud*.8)
    rock=np.clip(rk+g+ss(.75,1.1,slope),0,1); return a,rock
def grid(x0,x1,y0,y1,d):
    xs=np.arange(x0,x1+d/2,d); ys=np.arange(y0,y1+d/2,d); X,Y=np.meshgrid(xs,ys); H,M=height(X,Y); gy,gx=np.gradient(H,d); return xs,ys,X,Y,H,M,np.hypot(gx,gy)
# ---------- flight ----------
FPS=30; DUR=40.0
def flight(H):
    K=[(-1.5,(-880,-22,24),(-150,-280,36)),(0,(-775,-45,26),(-110,-250,36)),(3.4,(-560,-95,40),(-30,-100,32)),(5.5,(-300,-140,72),(0,-6,25)),(7.4,(-196,-164,78),(2,-2,25)),(9.2,(-150,-184,75),(4,0,26)),(11.0,(-108,-196,74),(8,2,26)),
       (13.1,(190,-50,158),(530,180,60)),(15.0,(520,168,82),(726,306,48)),(16.8,(594,200,62),(738,316,48)),(18.4,(618,204,57),(741,318,49)),(20.2,(642,205,55),(744,319,49)),
       (22.6,(890,20,160),(1180,-70,66)),(24.3,(1080,-146,86),(1244,-60,64)),(25.9,(1118,-184,71),(1250,-58,65)),(27.4,(1140,-199,65),(1251,-57,65)),(29.0,(1164,-208,62),(1253,-56,65)),
       (31.3,(1490,-40,160),(1770,195,68)),(32.9,(1672,88,96),(1845,254,66)),(34.4,(1704,86,82),(1850,260,67)),(36.0,(1712,104,84),(1851,260,67)),(38.0,(1630,205,132),(1875,250,74)),(40.0,(1540,360,174),(1900,230,92)),(41.5,(1480,430,192),(1900,217,98))]
    t=np.array([k[0] for k in K]); P=CubicSpline(t,[k[1] for k in K]); Q=CubicSpline(t,[k[2] for k in K]); n=int(DUR*FPS)
    T=np.clip((np.arange(-40,n+40))/FPS,t[0],t[-1]); p,q=P(T),Q(T); p=gaussian_filter1d(p,15,axis=0)[40:-40]; q=gaussian_filter1d(q,13,axis=0)[40:-40]
    tt=np.arange(n)/FPS   # a breath of drift so it feels carried, not computed
    p+=np.stack([.5*np.sin(tt*.9),.5*np.sin(tt*.73+1),.35*np.sin(tt*1.1+2)],1)
    g=np.array([H(np.array([[b,a]]))[0] for a,b in p[:,:2]]); print('least height over ground',(p[:,2]-np.maximum(g,0)).min().round(1),'speed max m/s',(np.linalg.norm(np.diff(p,axis=0),axis=1).max()*FPS).round(1))
    d=q-p; yaw=np.unwrap(np.arctan2(d[:,1],d[:,0])); pit=np.arctan2(d[:,2],np.hypot(d[:,0],d[:,1])); print('turn max deg/s',np.degrees(np.abs(np.diff(yaw)).max()*FPS).round(1),'tilt max',np.degrees(np.abs(np.diff(pit)).max()*FPS).round(1))
    roll=-gaussian_filter1d(np.gradient(yaw)*FPS,14)*.13
    return p,q,roll
if __name__=='__main__':
    xs,ys,X,Y,H,M,S=grid(-700,2500,-760,960,2.5); A,rock=colour(X,Y,H,M,S)
    np.savez('cache/near.npz',xs=xs,ys=ys,H=H.astype('f4'),A=A.astype('f4'),rock=rock.astype('f4'),riv=M['riv'].astype('f4'),lake=M['lake'].astype('f4'))
    fx=np.arange(-6000,11001,40.); fy=np.arange(-7000,7001,40.); FX,FY=np.meshgrid(fx,fy); FH,FM=height(FX,FY); gy,gx=np.gradient(FH,40.); FA,fr=colour(FX,FY,FH,FM,np.hypot(gx,gy)*1.5)
    out=np.maximum.reduce([-700-FX,FX-2500,-760-FY,FY-960]); FH=np.where(out<-85,FH-90,np.where(out<0,FH-2.5,FH))+np.where(FM['s']>0,ss(300,3500,out)*260*np.clip(ridged(FX,FY,1500,4,120)-.35,0,1),0)
    np.savez('cache/far.npz',xs=fx,ys=fy,H=FH.astype('f4'),A=FA.astype('f4'),rock=fr.astype('f4'))
    HI=RegularGridInterpolator((ys,xs),H,bounds_error=False,fill_value=0); p,q,roll=flight(HI); np.savez('cache/cam.npz',p=p,q=q,roll=roll)
    # ---------- what grows and lies where ----------
    f=lambda a:RegularGridInterpolator((ys,xs),a,bounds_error=False,fill_value=0); fs,fc,fl,fg,fb,fr_,fp,frd,fgd,fgh=[f(a) for a in(S,M['cliff'],M['lake'],M['s'],M['bould'],M['riv'],M['plain'],M['rivd'],M['garden'],M['gh'])]
    def scat(n): return np.c_[R.uniform(ys[2],ys[-3],n),R.uniform(xs[2],xs[-3],n)]
    def keep_off(q):
        x,y=q[:,1],q[:,0]; k=np.ones(len(q),bool)
        k&=(np.hypot(x/1.12,y)>96)|(np.hypot(x/1.12,y)<0); k&=np.hypot(x-742,y-318)>47; k&=~((np.abs(x-1250)<78)&(np.abs(y+60)<78)); k&=~((np.abs(x-1335)<75)&(np.abs(y+60)<20)); k&=np.maximum(np.abs(x-1850),np.abs(y-260))>100
        return k
    n=400000; q_=scat(n); x,y=q_[:,1],q_[:,0]; h=HI(q_); s=fs(q_); clump=fbm(x,y,75,4,130); inland=ss(330,760,x+60*clump)
    dens=np.where(inland<.5,.30+.95*ss(-.35,.15,clump),.02+.30*ss(.02,.42,clump)); dens=np.where(fc(q_)>.05,.10+.30*ss(-.1,.3,clump),dens); dens=np.where(fp(q_)>.5,.012+.10*ss(.22,.4,clump),dens)
    u=(x*.92+y*.39)/52; v=(-x*.39+y*.92)/34; hedge=(np.abs(v-np.round(v))<.045)&(np.sin(np.floor(u*.7)*3.1+np.round(v)*1.7)>.1); dens=np.where((fp(q_)>.6)&hedge,.55,dens); dens=np.where((frd(q_)<82)&(frd(q_)>48)&(x>1000)&(x<1640),.5,dens)
    ok=(R.rand(n)<dens*.5)&(h>3.4)&(s<.95)&(fl(q_)<.02)&(fr_(q_)<.02)&keep_off(q_)&((x<480)|(x>1650)|(h>32.2)); T=q_[ok]; x,y=T[:,1],T[:,0]; h=HI(T)
    palm=(R.rand(len(T))<.75*(1-ss(4,16,h))*(1-ss(150,320,x)))|((np.abs(y+175)<120)&(x<120)&(R.rand(len(T))<.45)); dry=ss(330,760,x)
    kind=np.where(palm,4+R.randint(0,2,len(T)),np.where(R.rand(len(T))<.35+.35*dry,6+R.randint(0,2,len(T)),R.randint(0,4,len(T)))); sc=np.where(kind<4,R.uniform(.62,1.25,len(T)),np.where(kind<6,R.uniform(.75,1.15,len(T)),R.uniform(.7,1.7,len(T)))); hue=np.clip(R.normal(.30+.40*dry,.18),0,1)
    # trees that carry on past the edge of the detailed land
    n=60000; fxy=np.c_[R.uniform(-1900,2100,n),R.uniform(2505,6500,n)]; cl=fbm(fxy[:,1],fxy[:,0],160,4,130); fxy=fxy[R.rand(n)<.06+.5*ss(.0,.4,cl)]; HF=RegularGridInterpolator((fy,fx),FH,bounds_error=False,fill_value=0); fxy=fxy[np.argsort(fxy[:,1])]
    T=np.vstack([T,fxy]); h=np.r_[h,HF(fxy)]; kind=np.r_[kind,R.randint(0,4,len(fxy))]; sc=np.r_[sc,R.uniform(.8,1.6,len(fxy))]; hue=np.r_[hue,np.clip(R.normal(.6,.18,len(fxy)),0,1)]
    # avenue and corner trees in the Gumbaz garden
    ex=[]; 
    for i in range(9):
        for sx in(-1,1): ex.append((260-46-9*i-6 if 0 else 260-52-8.5*i,1850+sx*17,8+i%2,.9))
    for a in(-82,-66,66,82):
        for b in(-80,-52,-24,4,32,60,84): ex.append((260+b+R.uniform(-3,3),1850+a+R.uniform(-3,3),R.randint(0,4),R.uniform(.7,1.0)))
    ex=np.array(ex); T=np.vstack([T,ex[:,:2]]); h=np.r_[h,HI(ex[:,:2])]; kind=np.r_[kind,ex[:,2]].astype(int); sc=np.r_[sc,ex[:,3]]; hue=np.r_[hue,np.full(len(ex),.35)]
    np.savez('cache/trees.npz',co=np.c_[T[:,1],T[:,0],h-.15].astype('f4'),kind=kind,sc=sc.astype('f4'),hue=hue.astype('f4'),rot=R.uniform(0,6.28,len(T)).astype('f4')); print('trees',len(T),np.bincount(kind))
    n=260000; q_=scat(n); x,y=q_[:,1],q_[:,0]; b=fb(q_); cl=fc(q_); foot=(np.hypot(x-640,y-290)<300)&(cl<.25)&(cl>.004)
    ok=((R.rand(n)<.62*ss(.1,.6,b))|(foot&(R.rand(n)<.3))|((fbm(x,y,60,3,140)>.36)&(x>980)&(x<1600)&(R.rand(n)<.05)))&keep_off(q_)&(fr_(q_)<.6)&(fl(q_)<.35); T=q_[ok]; x=T[:,1]; b=fb(T); sz=np.clip(R.lognormal(.75,.62,len(T)),.8,9)*(1+.7*b)*np.where(x<950,.62,1)
    np.savez('cache/rocks.npz',co=np.c_[x,T[:,0],HI(T)+sz*.22].astype('f4'),kind=R.randint(0,5,len(T)),sc=sz.astype('f4'),rot=R.uniform(0,6.28,(len(T),3)).astype('f4'),red=(x<950).astype('f4')); print('rocks',len(T))
    import cv2
    sh=np.clip(.55+.5*(np.gradient(H,2.5)[1]*-.6+np.gradient(H,2.5)[0]*.4),.15,1.3); im=(np.clip(A*sh[...,None]*3.2,0,1)**.45*255).astype('u1')[...,::-1].copy(); im[(H<0)]=(120,80,30); im[(M['lake']>.45)|(M['riv']>.45)]=(130,95,40)
    for a in p[::6]: cv2.circle(im,(int((a[0]+700)/2.5),int((a[1]+760)/2.5)),3,(255,255,255),-1)
    cv2.imwrite('out/map.png',im[::-1])
