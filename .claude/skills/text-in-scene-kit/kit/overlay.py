"""Finishing pass: light bloom, dark corners, fine grain, and the flat lettering of X9 and X15. Writes out/<code>_silent.mp4
python overlay.py X6|X9|X12|X15 [--still 1.0,3.5]"""
import cv2,numpy as np,subprocess,sys,os,math,json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__)); W_,H_=1080,1920; FPS=30
def font(n,s): return ImageFont.truetype(f'{H}/fonts/{n}.ttf',s)
def cl(x): return max(0.,min(1.,x))
def out(a,b,t,p=3): return 1-(1-cl((t-a)/(b-a)))**p
def ss(a,b,t): x=cl((t-a)/(b-a)); return x*x*(3-2*x)
# ---------- plate (X15): the letters are cut into a height map, then lit, so edges behave like real metal ----------
METAL={'copper':((.70,.335,.155),(.36,.125,.05),(.62,.56,.36),(.105,.032,.012)),'brass':((.74,.55,.24),(.40,.26,.08),(.85,.78,.52),(.10,.06,.015)),'slate':((.20,.225,.25),(.09,.10,.12),(.55,.58,.60),(.82,.84,.84)),'marble':((.86,.84,.80),(.68,.65,.61),(.70,.55,.28),(.16,.13,.10)),'wood':((.46,.26,.13),(.22,.10,.045),(.62,.46,.26),(.07,.028,.012))}
def plate(text,metal='copper',size=84,S=2):
    f=font('CrimsonText-Bold',size*S); x0,y0,x1,y1=f.getbbox(text); cap=f.getbbox('H'); ch=cap[3]-cap[1]; px,py=int(34*S),int(27*S); w,h=x1-x0+2*px,ch+2*py; m=int(26*S)
    big=(w+2*m,h+2*m); body=Image.new('L',big,0); ImageDraw.Draw(body).rounded_rectangle((m,m,m+w,m+h),12*S,fill=255); body=np.asarray(body,np.float32)/255
    ins=Image.new('L',big,0); g=7*S; d=ImageDraw.Draw(ins); d.rounded_rectangle((m+g,m+g,m+w-g,m+h-g),7*S,outline=255,width=int(1.6*S)); ins=np.asarray(ins,np.float32)/255
    L=Image.new('L',big,0); ImageDraw.Draw(L).text((m+px-x0,m+py-cap[1]),text,font=f,fill=255); L=np.asarray(L,np.float32)/255
    B=lambda a,s:cv2.GaussianBlur(a,(0,0),s); rng=np.random.default_rng(5); n1=B(rng.standard_normal(body.shape).astype(np.float32),14*S); n1/=n1.std(); n2=cv2.GaussianBlur(rng.standard_normal(body.shape).astype(np.float32),(0,0),sigmaX=26*S,sigmaY=.6*S); n2/=n2.std(); sp=B(rng.standard_normal(body.shape).astype(np.float32),1.3*S); sp/=sp.std()
    rim=body-cv2.erode(body,np.ones((int(3.2*S)*2+1,)*2)); hgt=B(body,2.2*S)*5*S-B(L,1.0*S)*5.0*S-B(ins,.8*S)*1.6*S+n1*.10*S+sp*.035*S
    gy,gx=np.gradient(hgt); nz=1/np.sqrt(gx*gx+gy*gy+1); nx,ny=-gx*nz,-gy*nz; c0,c1,cr,cd=[np.array(q,np.float32)[None,None] for q in METAL[metal]]
    u=np.linspace(0,1,big[0],dtype=np.float32)[None,:,None]; k=np.clip(.10+.80*u+.17*np.cos(u*9.5)+.05*n1[...,None]+.03*n2[...,None],0,1); col=c0*(1-k)+c1*k; col=col*(1-rim[...,None]*.8)+cr*rim[...,None]*.8; inner=B(L,.5*S)[...,None]; deep=np.clip(B(L,2.2*S),0,1)[...,None]; col=col*(1-inner)+cd*(.65+.6*(1-deep))*inner
    dif=np.clip(-.42*nx-.62*ny+.66*nz,0,None)[...,None]/.66; img=col*(.30+.72*dif); 
    lo=np.clip(np.roll(L,(int(1.5*S),int(1.0*S)),(0,1))-L,0,1)[...,None]; img+=lo*np.array((.62,.45,.32) if metal not in('slate',) else (.05,.05,.06),np.float32)
    a=B(body,.5*S); sh=np.roll(B(body,7*S),int(5*S),0)*.55; return dict(img=img,a=a,sh=sh,nx=nx,ny=ny,L=B(L,.6*S),w=w,h=h,m=m,S=S)
def gleam(P,k):       # a soft band of light that crosses the plate; it also catches the cut edges
    if not 0<k<1: return P['img']
    hh,ww=P['a'].shape; X,Y=np.meshgrid(np.arange(ww,dtype=np.float32),np.arange(hh,dtype=np.float32)); c=-.15*ww+1.3*ww*k; d=(X+Y*.45-c+P['nx']*70*P['S'])/(.085*ww); return P['img']+(np.exp(-d*d)*(.42-.25*P['L']))[...,None]*np.array((1,.80,.55),np.float32)
def paste(F,col,a,x,y,op=1.):
    h,w=a.shape[:2]; X0,Y0=max(0,x),max(0,y); X1,Y1=min(W_,x+w),min(H_,y+h)
    if X1<=X0 or Y1<=Y0 or op<=0: return
    s=(slice(Y0-y,Y1-y),slice(X0-x,X1-x)); A=(a[s]*op)[...,None]; q=F[Y0:Y1,X0:X1]; q*=1-A; q+=(col[s] if getattr(col,'ndim',0)==3 else np.asarray(col,np.float32))*A
def text(s,fnt,size,S=1,pad=20):
    f=font(fnt,size); b=f.getbbox(s); im=Image.new('L',(b[2]-b[0]+2*pad,int(size*1.62)+2*pad),0); ImageDraw.Draw(im).text((pad-b[0],pad),s,font=f,fill=255); return np.asarray(im,np.float32)/255
_c={}
def C(k,fn):
    if k not in _c: _c[k]=fn()
    return _c[k]
def plate_card(F,t,t0,t1,small,words,metal='copper',x=68,y=232,size=94):
    """small white line first, plate a moment later, gleam, then both fade"""
    if not t0<=t<t1: return
    f=1-ss(t1-.22,t1,t); a=C(('s',small),lambda:text(small,'CrimsonText-Bold',60)); e=out(t0,t0+.28,t); cut=a.copy(); yy=int((1-e)*46); cut=np.roll(cut,yy,0); cut[:yy]=0; cut[int(20+60*1.12):]=0
    shd=cv2.GaussianBlur(cut,(0,0),7); paste(F,(0,0,0),np.clip(shd*1.1,0,1),x-20,y-20+4,.55*f); paste(F,(.985,.975,.95),cut,x-20,y-20,f)
    P=C(('p',words,metal,size),lambda:plate(words,metal,size)); t2=t0+.14; 
    if t<t2: return
    k=cl((t-t2)/.34); sc=1-.13*(1-k)**3*math.cos(k*5); op=ss(0,.35,k)*f; g=gleam(P,(t-t0-.62)/.62) if k>=1 else P['img']; S=P['S']; w,h=int(P['a'].shape[1]*sc/S),int(P['a'].shape[0]*sc/S); rs=lambda a:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
    m=P['m']*sc/S; X=int(round(x-m)); Y=int(round(y+76-m+P['h']/S*(1-sc)/2)); paste(F,(0,0,0),rs(P['sh']),X,Y,op); paste(F,rs(g),rs(P['a']),X,Y,op)
X15=[('sand',0,3.2,'IT STARTS AS','LOOSE SAND'),('fire',3.2,6.4,'HEATED TO ABOUT','1,500 °C'),('glass',6.4,9.6,'AND IT BECOMES','CLEAR GLASS')]
# ---------- comment box (X9) ----------
WORD='BLOOM'; ACC=(1.0,.70,.33); INK=(.965,.955,.94); T_H2,T_BOX,T_TYPE,T_SEND=2.35,2.85,3.95,5.35
def rise(F,t,t0,parts,y,size=92,fade=None):
    """one centred line made of coloured parts, sliding up out of a hidden edge"""
    if t<t0 or (fade and t>fade+.2): return
    op=1-(ss(fade,fade+.18,t) if fade else 0); im=[C((s,size),lambda s=s:text(s,'Poppins-SemiBold',size,pad=0)) for s,_ in parts]; f=font('Poppins-SemiBold',size); wd=[f.getlength(s) for s,_ in parts]; x=(W_-sum(wd))/2; dy=int((1-out(t0,t0+.42,t,4))*size*1.15)
    for (s,c),a,w in zip(parts,im,wd): b=np.roll(a,dy,0); b[:dy]=0; paste(F,c,b,int(x)+f.getbbox(s)[0],y,op); x+=w
def pill(w,h):
    S=3; im=Image.new('L',(w*S,h*S),0); ImageDraw.Draw(im).rounded_rectangle((0,0,w*S-1,h*S-1),h*S//2,fill=255); return cv2.resize(np.asarray(im,np.float32)/255,(w,h),interpolation=cv2.INTER_AREA)
def ring(F,cx,cy,r,th,op):
    if op<=0: return
    x0,x1,y0,y1=[int(max(0,min(l,v))) for v,l in((cx-r-9,W_),(cx+r+9,W_),(cy-r-9,H_),(cy+r+9,H_))]; Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32); d=np.abs(np.hypot(X-cx,Y-cy)-r); a=np.clip(th/2+.5-d,0,1)*op; q=F[y0:y1,x0:x1]; q*=1-a[...,None]; q+=a[...,None]*np.array(ACC,np.float32)
def ui(F,t):
    rise(F,t,.12,[('One small seed.',INK)],300,fade=T_H2-.2); rise(F,t,.75,[('A whole ',INK),('garden.',ACC)],412,fade=T_H2-.2)
    rise(F,t,T_H2,[('Comment ',INK),(WORD,ACC)],300); rise(F,t,T_H2+.10,[('for the planting guide.',INK)],420,size=70)
    if t<T_BOX: return
    k=out(T_BOX,T_BOX+.42,t,4); op=ss(T_BOX,T_BOX+.25,t); w,h=760,124; x=int((W_-w)/2+(1-k)*170); y=556; press=math.exp(-((t-T_SEND)/.07)**2); g=cv2.GaussianBlur(np.pad(C('pill',lambda:pill(w,h)),70),(0,0),24) if 'pg' not in _c else _c['pg']; _c['pg']=g
    paste(F,ACC,g,x-70,y-70,op*(.13+.35*math.exp(-max(0,t-T_SEND)*2.5)*(t>=T_SEND))); a=_c['pill']; paste(F,(.42,.30,.16),a,x,y,op); paste(F,(.085,.112,.145),C('pi',lambda:pill(w-4,h-4)),x+2,y+2,op)
    bx,by=x+w-62,y+62; r=int(43*(1-.14*press)); paste(F,ACC,C(('c',r),lambda:pill(2*r,2*r)),bx-r,by-r,op); im=C('arr',lambda:(lambda i:(ImageDraw.Draw(i).line([(66,150),(120,96),(174,150)],fill=255,width=21,joint='curve'),cv2.resize(np.asarray(i,np.float32)/255,(80,80),interpolation=cv2.INTER_AREA))[1])(Image.new('L',(240,240),0))); paste(F,(.10,.08,.06),im,bx-40,by-41,op)
    n=0 if t<T_TYPE else min(len(WORD),1+sum(t>=q for q in KEYS[1:])); s=WORD[:n]; f=font('Poppins-SemiBold',56); 
    if s: paste(F,INK,C(('w',s),lambda:text(s,'Poppins-SemiBold',56,pad=0)),x+50+f.getbbox(s)[0],y+20,op)
    typing=T_TYPE<=t<KEYS[-1]+.12; 
    if typing or (t*1.9)%1<.55: cx=int(x+54+f.getlength(s)); paste(F,ACC,np.ones((62,4),np.float32),cx,y+31,op)
    for d in(0,.10): u=(t-T_SEND-d)/.75; ring(F,bx,by,48+300*out(0,1,u,2.4),4.5*(1-cl(u))+1,(1-cl(u))**1.3*(.95 if d==0 else .45)*(u>0))
KEYS=[3.95,4.10,4.27,4.40,4.58]
# ---------- finish ----------
def bloom(F,k,th=.62):
    s=cv2.resize(F,(W_//4,H_//4),interpolation=cv2.INTER_AREA); m=s.max(2,keepdims=True); b=s*np.clip((m-th)/(1-th),0,1)**1.4; o=sum(cv2.GaussianBlur(b,(0,0),q)*w for q,w in((4,.42),(13,.34),(38,.34))); o=cv2.resize(o,(W_,H_),interpolation=cv2.INTER_LINEAR)*k; return 1-(1-F)*(1-np.clip(o,0,1))
Y_,X_=np.mgrid[0:H_,0:W_].astype(np.float32); VG=1-.30*np.clip((((X_-540)/540)**2*.42+((Y_-960)/960)**2*.58)-.28,0,1)[...,None]
GR=[(lambda n:(cv2.GaussianBlur(n,(0,0),.7)*.0105)[...,None])(np.random.default_rng(i).standard_normal((H_,W_)).astype(np.float32)) for i in range(8)]
CFG={'X6':(300,.50),'X12':(315,.75),'X15':(288,.38),'X9':(285,.95)}
def src(code,f):
    if code=='X15':
        for n,a,b,*_ in X15:
            if f<round(b*FPS): return f'{H}/out/x15_{n}/f{f-round(a*FPS):04d}.png'
    return f'{H}/out/{code.lower()}/f{f:04d}.png'
def load(p):
    im=cv2.imread(p); assert im is not None,p
    if im.shape[0]!=H_: im=cv2.resize(im,(W_,H_),interpolation=cv2.INTER_CUBIC)
    return im[:,:,::-1].astype(np.float32)/255
def frame(code,f):
    t=f/FPS; F=load(src(code,f))
    if code=='X9':
        bg=np.array((.030,.045,.066),np.float32)*(1.15-.75*np.clip(np.hypot((X_-540)/900,(Y_-300)/1500),0,1))[...,None]; pw=1+1.3*math.exp(-max(0,t-T_SEND)*1.9)*(t>=T_SEND); gl=np.exp(-((X_-540)**2/2/330**2+(Y_-1130)**2/2/380**2))[...,None]*np.array((.115,.030,.034),np.float32)*pw; F=1-(1-F)*(1-bg-gl)
    F=bloom(F,CFG[code][1])
    if code=='X15':      # quick dip of light between shots
        for n,a,b,*_ in X15[1:]: F=F+np.array((1,.72,.42),np.float32)*.55*math.exp(-abs(f-round(a*FPS))/1.6)*(abs(f-round(a*FPS))<6)
    F=F*VG+GR[f%8]
    if code=='X15': [plate_card(F,t,a+(.12 if a==0 else .22),b-.05 if b<9 else 99,s,w) for n,a,b,s,w in X15]
    if code=='X9': ui(F,t)
    return (np.clip(F,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    code=sys.argv[1]; n=CFG[code][0]; cv2.setNumThreads(2)
    if '--still' in sys.argv:
        for s in sys.argv[sys.argv.index('--still')+1].split(','): f=round(float(s)*FPS); cv2.imwrite(f'{H}/out/{code}_{f:04d}.png',frame(code,f)[:,:,::-1])
        sys.exit()
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-crf','15','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',f'{H}/out/{code}_silent.mp4'],stdin=subprocess.PIPE)
    frame(code,n-1); frame(code,min(n-1,110))
    with ThreadPoolExecutor(5) as ex:
        for i in range(0,n,20): [ff.stdin.write(x.tobytes()) for x in ex.map(lambda f:frame(code,f),range(i,min(n,i+20)))]
    ff.stdin.close(); ff.wait(); print(code,n,'frames written')
