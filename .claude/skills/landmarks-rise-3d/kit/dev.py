"""Turns the rendered light into the finished look, adds the titles. python dev.py in_dir out_dir [--sheet x.jpg]"""
import cv2,numpy as np,sys,os,glob
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
W,H=1080,1920; FPS=30; NF=1200; FD='fonts/'
import json; HERE=os.path.dirname(os.path.abspath(__file__)); FD=HERE+'/fonts/'
TITLES=[(q['big'],q['small'],q['from'],q['to'],q['y'],q['size']) for q in json.load(open(HERE+'/film.json',encoding='utf8'))['titles']]
SMALL=next(f for f in('C:/Windows/Fonts/seguisb.ttf',FD+'Montserrat-Bold.ttf') if os.path.exists(f))
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def line(txt,font,size,track):
    f=ImageFont.truetype(font,int(size)); xs=[]; x=0
    for c in txt: xs.append(x); x+=f.getlength(c)+track
    return f,xs,x-track
def title(t):
    im=None
    for a,b,t0,t1,y,sz in TITLES:
        if not t0<=t<=t1: continue
        im=np.zeros((H,W),'f4'); k=t-t0; out=float(1-ss(t1-.6,t1,t))
        for txt,font,s,tr,dy,dl,ml in((a,FD+'CormorantGaramond-700.woff',sz,sz*.105,0,0,1),(b,SMALL,31,6.4,sz*.5+84,.55,.96)):
            f,xs,w=line(txt,font,s,tr*1.16)
            if w>W*.86: q=W*.86/w; s=int(s*q); tr*=q
            f,xs,w=line(txt,font,s,tr*(1+.16*(1-np.exp(-(k+.2)*.55))))
            for i,(c,x) in enumerate(zip(txt,xs)):
                e=float(ss(0,.75,k-dl-i*.045))
                if e<=0 or c==' ': continue
                ox=W/2-w/2+x; X=int(np.floor(ox))-int(s*.3); L=Image.new('L',(int(s*1.9),int(s*1.8)),0); ImageDraw.Draw(L).text((ox-X,s*.1),c,255,font=f); g=np.asarray(L,'f4')/255
                if e<.98: g=cv2.GaussianBlur(g,(0,0),.05+5*(1-e))
                g=g*e*ml*out; Y=int(H*y+dy-s*.62); x0=max(0,X); x1=min(W,X+g.shape[1]); im[Y:Y+g.shape[0],x0:x1]=np.maximum(im[Y:Y+g.shape[0],x0:x1],g[:,x0-X:x1-X])
        lw=int(230*ss(.35,1.4,k)); yy=int(H*y+sz*.5+34); im[yy:yy+2,W//2-lw:W//2+lw]=np.maximum(im[yy:yy+2,W//2-lw:W//2+lw],.85*out); d=6
        for q in range(-d,d+1): im[yy+q,W//2-(d-abs(q)):W//2+(d-abs(q))+1]=out*ss(.3,.7,k)
    return im
yy_,xx_=np.mgrid[0:H,0:W].astype('f4'); VG=1-.20*np.clip(((xx_-W/2)/(W/2))**2*.45+((yy_-H/2)/(H/2))**2*.75,0,1.3)**1.6
def tone(x): return np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
def develop(fn,out,f):
    x=cv2.imread(fn,cv2.IMREAD_UNCHANGED)
    if x.shape[0]!=H: x=cv2.resize(x,(W,H),interpolation=cv2.INTER_CUBIC)
    x=np.maximum(x,0); s=cv2.resize(np.minimum(x,6),(W//4,H//4),interpolation=cv2.INTER_AREA); hi=np.maximum(s-.95,0); bl=sum(w*cv2.GaussianBlur(hi,(0,0),q) for w,q in((.26,4),(.18,14),(.15,45))); x=x+cv2.resize(bl,(W,H),interpolation=cv2.INTER_LINEAR)*np.array([.75,.92,1.1],'f4')
    x=x*np.array([.93,1.0,1.05],'f4'); y=tone(x*.98*VG[...,None])**(1/2.2); l=y@np.array([.0722,.7152,.2126],'f4')
    y=l[...,None]+(y-l[...,None])*1.06; y+=((1-l)**3)[...,None]*np.array([.020,.006,-.006],'f4'); c=np.clip(y,0,1); y=y+.05*np.sin((c-.5)*np.pi)*(1-np.abs(2*c-1)); t=f/FPS
    T=title(t)
    if T is not None: sh=cv2.GaussianBlur(T,(0,0),16); y=y*(1-.50*np.clip(sh*1.6,0,1))[...,None]; y=y*(1-T[...,None])+T[...,None]*np.array([.93,.975,1.0],'f4')
    n=np.random.RandomState(f*7+1).normal(0,1,(H,W)).astype('f4'); n=cv2.GaussianBlur(n,(0,0),.7)*1.6; y=y+n[...,None]*.0085*(1-.5*l[...,None])
    y=y*float(ss(-.35,.45,t))*float(1-ss(39.1,39.9,t)); o=(np.clip(y,0,1)*255+.5).astype('u1'); cv2.imwrite(out,o,[cv2.IMWRITE_PNG_COMPRESSION,1]); return o
if __name__=='__main__':
    I,O=sys.argv[1:3]; os.makedirs(O,exist_ok=True); F=sorted(glob.glob(I+'/f????.hdr'))
    P=lambda f:f'{O}/{os.path.basename(f)[:-4]}.png'
    if '--new' in sys.argv: F=[f for f in F if not os.path.exists(P(f))]
    job=lambda f:develop(f,P(f),int(os.path.basename(f)[1:5]))
    if '--sheet' in sys.argv:
        with ThreadPoolExecutor(4) as e: im=list(e.map(job,F))
        im=[cv2.resize(i,(540,960),interpolation=cv2.INTER_AREA) for i in im]; n=min(6,len(im)); im+=[im[0]*0]*(-len(im)%n); cv2.imwrite(sys.argv[sys.argv.index('--sheet')+1],np.vstack([np.hstack(im[i:i+n]) for i in range(0,len(im),n)]),[1,90])
    else:
        with ThreadPoolExecutor(4) as e: list(e.map(lambda f:job(f) is None,F))
